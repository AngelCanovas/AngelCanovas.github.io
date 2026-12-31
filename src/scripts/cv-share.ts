import { writeClipboard } from './cv-copy';

/** Share the current CV URL with the Web Share API, falling back to clipboard. */
export function initCvShare(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-share-cv]');
  if (!button) return;
  const status = document.querySelector<HTMLElement>('[data-cv-status]');
  const announce = (text: string | undefined) => {
    if (status && text) status.textContent = text;
  };

  button.addEventListener('click', async () => {
    const url = window.location.href;
    const title = document.title;
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share({ title, url });
        announce(button.dataset.labelShared);
      } else {
        await writeClipboard(url);
        announce(button.dataset.labelLinkCopied);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      try {
        await writeClipboard(url);
        announce(button.dataset.labelLinkCopied);
      } catch {
        announce(button.dataset.labelFailed);
      }
    }

    window.setTimeout(() => {
      if (status) status.textContent = '';
    }, 3000);
  });
}
