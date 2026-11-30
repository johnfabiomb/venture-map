/**
 * A minimal ZIP writer, for handing several invoice PDFs to a mail client as ONE file.
 *
 * Why this exists at all: `mailto:` cannot carry an attachment, so the draft path
 * downloads the PDFs and the owner attaches them by hand. With one invoice that is a
 * single drag. With nine it is nine downloads, a browser "allow multiple downloads?"
 * prompt, and nine chances to miss one — so a batch is zipped into a single file instead.
 *
 * STORED, never deflated. A PDF is already compressed, so deflate would buy a percent or
 * two in exchange for pulling in a compressor; stored entries are a header, the bytes, and
 * a directory, which is small enough to read in full and verify.
 *
 * Deliberately NOT a general-purpose zip library: no zip64 (an invoice batch is megabytes,
 * not gigabytes), no folders, no comments, no encryption.
 */

/** CRC-32 (IEEE 802.3), the checksum every zip entry carries. Table built once. */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

export function crc32(bytes: Uint8Array): number {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

export interface ZipEntry { name: string; bytes: Uint8Array; }

/** MS-DOS packed date/time, which is what a zip header stores. Seconds have 2s precision. */
function dosDateTime(d: Date): { time: number; date: number } {
  return {
    time: (d.getHours() << 11) | (d.getMinutes() << 5) | (Math.floor(d.getSeconds() / 2)),
    date: ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(),
  };
}

/** Little-endian writer over one growing buffer — zip is little-endian throughout. */
class Writer {
  private buf = new Uint8Array(1024);
  private len = 0;
  private fit(n: number): void {
    if (this.len + n <= this.buf.length) return;
    let size = this.buf.length * 2;
    while (size < this.len + n) size *= 2;
    const next = new Uint8Array(size);
    next.set(this.buf.subarray(0, this.len));
    this.buf = next;
  }
  u16(v: number): void { this.fit(2); this.buf[this.len++] = v & 0xFF; this.buf[this.len++] = (v >>> 8) & 0xFF; }
  u32(v: number): void { this.u16(v & 0xFFFF); this.u16((v >>> 16) & 0xFFFF); }
  raw(b: Uint8Array): void { this.fit(b.length); this.buf.set(b, this.len); this.len += b.length; }
  get offset(): number { return this.len; }
  done(): Uint8Array { return this.buf.slice(0, this.len); }
}

/**
 * Build a zip from entries already in memory.
 *
 * Names are written with the UTF-8 flag (bit 11) set, so an invoice number with a
 * non-ASCII character in it is not mojibake on the client's machine.
 */
export function makeZip(entries: ZipEntry[], now = new Date()): Uint8Array {
  const { time, date } = dosDateTime(now);
  const enc = new TextEncoder();
  const w = new Writer();
  const central: Array<{ name: Uint8Array; crc: number; size: number; offset: number }> = [];

  for (const e of entries) {
    const name = enc.encode(e.name);
    const crc = crc32(e.bytes);
    const offset = w.offset;
    w.u32(0x04034B50);          // local file header
    w.u16(20);                  // version needed
    w.u16(0x0800);              // flags: UTF-8 name
    w.u16(0);                   // method: stored
    w.u16(time); w.u16(date);
    w.u32(crc);
    w.u32(e.bytes.length);      // compressed size   (= uncompressed, stored)
    w.u32(e.bytes.length);      // uncompressed size
    w.u16(name.length);
    w.u16(0);                   // no extra field
    w.raw(name);
    w.raw(e.bytes);
    central.push({ name, crc, size: e.bytes.length, offset });
  }

  const cdStart = w.offset;
  for (const c of central) {
    w.u32(0x02014B50);          // central directory header
    w.u16(20);                  // version made by
    w.u16(20);                  // version needed
    w.u16(0x0800);
    w.u16(0);
    w.u16(time); w.u16(date);
    w.u32(c.crc);
    w.u32(c.size); w.u32(c.size);
    w.u16(c.name.length);
    w.u16(0); w.u16(0);         // extra, comment
    w.u16(0);                   // disk number
    w.u16(0); w.u32(0);         // internal / external attributes
    w.u32(c.offset);
    w.raw(c.name);
  }
  const cdSize = w.offset - cdStart;

  w.u32(0x06054B50);            // end of central directory
  w.u16(0); w.u16(0);           // this disk / disk with the directory
  w.u16(central.length); w.u16(central.length);
  w.u32(cdSize); w.u32(cdStart);
  w.u16(0);                     // no archive comment
  return w.done();
}
