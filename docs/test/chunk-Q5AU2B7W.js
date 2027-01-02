import {
  __async,
  __spreadValues
} from "./chunk-2SLMQRIO.js";

// ../map-refresh/repo/node_modules/@jsquash/webp/meta.js
var defaultOptions = {
  quality: 75,
  target_size: 0,
  target_PSNR: 0,
  method: 4,
  sns_strength: 50,
  filter_strength: 60,
  filter_sharpness: 0,
  filter_type: 1,
  partitions: 0,
  segments: 4,
  pass: 1,
  show_compressed: 0,
  preprocessing: 0,
  autofilter: 0,
  partition_limit: 0,
  alpha_compression: 1,
  alpha_filtering: 1,
  alpha_quality: 100,
  lossless: 0,
  exact: 0,
  image_hint: 0,
  emulate_jpeg_size: 0,
  thread_level: 0,
  low_memory: 0,
  near_lossless: 100,
  use_delta_palette: 0,
  use_sharp_yuv: 0
};

// ../map-refresh/repo/node_modules/@jsquash/webp/utils.js
function initEmscriptenModule(moduleFactory, wasmModule, moduleOptionOverrides = {}) {
  let instantiateWasm;
  if (wasmModule) {
    instantiateWasm = (imports, callback) => {
      const instance = new WebAssembly.Instance(wasmModule, imports);
      callback(instance);
      return instance.exports;
    };
  }
  return moduleFactory(__spreadValues({
    // Just to be safe, don't automatically invoke any wasm functions
    noInitialRun: true,
    instantiateWasm
  }, moduleOptionOverrides));
}

// ../map-refresh/repo/node_modules/wasm-feature-detect/dist/esm/index.js
var simd = () => __async(void 0, null, function* () {
  return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
});

// ../map-refresh/repo/node_modules/@jsquash/webp/encode.js
var emscriptenModule;
function init(_0, _1) {
  return __async(this, arguments, function* (module, moduleOptionOverrides) {
    let actualModule = module;
    let actualOptions = moduleOptionOverrides;
    if (arguments.length === 1 && !(module instanceof WebAssembly.Module)) {
      actualModule = void 0;
      actualOptions = module;
    }
    if (yield simd()) {
      const webpEncoder2 = yield import("./chunk-WJUIAIXW.js");
      emscriptenModule = initEmscriptenModule(webpEncoder2.default, actualModule, actualOptions);
      return emscriptenModule;
    }
    const webpEncoder = yield import("./chunk-OE2225JU.js");
    emscriptenModule = initEmscriptenModule(webpEncoder.default, actualModule, actualOptions);
    return emscriptenModule;
  });
}
function encode(_0) {
  return __async(this, arguments, function* (data, options = {}) {
    if (!emscriptenModule) emscriptenModule = init();
    const _options = __spreadValues(__spreadValues({}, defaultOptions), options);
    const module = yield emscriptenModule;
    const result = module.encode(data.data, data.width, data.height, _options);
    if (!result) throw new Error("Encoding error.");
    return result.buffer;
  });
}
export {
  encode as default,
  init
};
//# sourceMappingURL=chunk-Q5AU2B7W.js.map
