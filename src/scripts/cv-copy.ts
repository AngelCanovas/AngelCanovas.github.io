/**
 * Copy the ATS-friendly plain-text CV to the clipboard. The text file is a
 * static build artifact, so the copy always matches the published CV and no
 * long string is duplicated in the HTML.
 */
export function initCvCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-cv]').forEach((button) => {
    const original = button.textContent?.trim() ?? 'Copy CV';
    button.addEventListener('click', async () => {
      const url = button.dataset.cvUrl;
      const status = document.querySelector<HTMLElement>('[data-copy-status]');
      if (!url) return;

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const text = await response.text();
        await writeClipboard(text);
        button.textContent = button.dataset.labelCopied ?? original;
        if (status) status.textContent = button.dataset.labelCopied ?? '';
      } catch {
        button.textContent = button.dataset.labelFailed ?? original;
        if (status) status.textContent = button.dataset.labelFailed ?? '';
      }

      window.setTimeout(() => {
        button.textContent = original;
        if (status) status.textContent = '';
      }, 2500);
    });
  });
}

async function writeClipboard(text: string): Promise<void> {
  // The deprecated execCommand('copy') fallback was removed: on a secure
  // context (https or localhost) the Clipboard API is the supported path, and
  // when it is unavailable or denied the caller already reports the failure.
  if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
  await navigator.clipboard.writeText(text);
}
