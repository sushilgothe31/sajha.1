import { Buffer } from 'buffer';

if (typeof window !== 'undefined') {
  (window as any).global = window;
  (window as any).Buffer = Buffer;

  try {
    const nativeFetch = window.fetch;
    if (nativeFetch) {
      let _fetch = nativeFetch;
      Object.defineProperty(window, 'fetch', {
        configurable: true,
        enumerable: true,
        get() {
          return _fetch;
        },
        set(val) {
          _fetch = val;
        },
      });
    }
  } catch (e) {
    console.warn('Polyfill fetch patch warning:', e);
  }
}
