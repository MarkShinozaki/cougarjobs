export type ShareResult = "shared" | "copied" | "cancelled" | "failed";

/** Native share sheet when available (phones), otherwise copy the link. */
export async function shareLink({ title, url }: { title: string; url: string }): Promise<ShareResult> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({ title, url });
      return "shared";
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return "cancelled";
      // Fall through to copying when the share sheet is unavailable.
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}

export function storyUrl(id: string) {
  return `${window.location.origin}/?story=${encodeURIComponent(id)}`;
}
