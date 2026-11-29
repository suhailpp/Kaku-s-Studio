/** Shares via the native sheet when available, otherwise copies the link. Returns what happened. */
export async function shareLink(data: { title: string; text?: string; url: string }) {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return 'shared' as const;
    } catch (err) {
      if ((err as DOMException).name === 'AbortError') return 'cancelled' as const;
    }
  }
  try {
    await navigator.clipboard.writeText(data.url);
    return 'copied' as const;
  } catch {
    return 'failed' as const;
  }
}
