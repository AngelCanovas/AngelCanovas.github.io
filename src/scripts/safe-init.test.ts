import { afterEach, describe, expect, it, vi } from 'vitest';

import { onPage, safeInit } from './safe-init';

describe('safeInit', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('runs the module', () => {
    const init = vi.fn();
    safeInit(init);
    expect(init).toHaveBeenCalledTimes(1);
  });

  it('disposes each page once before mounting the next language', () => {
    vi.stubGlobal('document', new EventTarget());
    const cleanup = vi.fn();
    const init = vi.fn(() => cleanup);
    onPage(init);
    expect(init).toHaveBeenCalledTimes(1);
    for (let swap = 1; swap <= 3; swap++) {
      document.dispatchEvent(new Event('astro:before-swap'));
      expect(cleanup).toHaveBeenCalledTimes(swap);
      document.dispatchEvent(new Event('astro:after-swap'));
      expect(init).toHaveBeenCalledTimes(swap + 1);
    }
  });

  it('swallows the failure so the next module still runs', () => {
    const error = new Error('boom');
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const failing = vi.fn(() => {
      throw error;
    });
    const next = vi.fn();

    expect(() => safeInit(failing)).not.toThrow();
    safeInit(next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(consoleError).toHaveBeenCalledWith('[init]', error);
  });
});
