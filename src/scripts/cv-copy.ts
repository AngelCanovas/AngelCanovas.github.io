/**
 * Copy an ATS-friendly or Markdown CV artifact to the clipboard. Each button
 * points to a static build artifact, so the copied text always matches the
 * published CV and no long string is duplicated in the HTML.
 */
export function initCvCopy(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-copy-cv]').forEach((button) => {
    const original = button.textContent?.trim() ?? 'Copy CV';
    button.addEventListener('click', async () => {
      const url = button.dataset.cvUrl;
      const status = document.querySelector<HTMLElement>('[data-cv-status]');
      if (!url) return;

      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const text = await response.text();
        await writeClipboard(text);
        const label = button.dataset.labelCopied ?? original;
        button.textContent = label;
        if (status) status.textContent = label;
      } catch {
        const label = button.dataset.labelFailed ?? original;
        button.textContent = label;
        if (status) status.textContent = label;
      }

      window.setTimeout(() => {
        button.textContent = original;
        if (status) status.textContent = '';
      }, 2500);
    });
  });
}

export async function writeClipboard(text: string): Promise<void> {
  // The deprecated execCommand('copy') fallback was removed: on a secure
  // context (https or localhost) the Clipboard API is the supported path, and
  // when it is unavailable or denied the caller already reports the failure.
  if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
  await navigator.clipboard.writeText(text);
}
