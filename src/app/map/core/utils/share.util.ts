/**
 * Opens the phone's share sheet with a short message and a link (WhatsApp, Instagram, Messages...).
 * Without one (most computers), copies the message and the link instead.
 */
export async function shareLink(d: { title: string; text: string; url: string }): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (navigator.share) {
    try {
      await navigator.share(d);
      return 'shared';
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return 'cancelled';
    }
  }
  try {
    await navigator.clipboard.writeText(`${d.text} ${d.url}`);
    return 'copied';
  } catch {
    return 'failed';
  }
}
