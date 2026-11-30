/** One Tasty Text sound source per document, shared by inline audio and video previews. */
const active = new WeakMap<Document, HTMLMediaElement>();
export function claimPlayback(media: HTMLMediaElement) {
  const previous = active.get(media.ownerDocument);
  if (previous && previous !== media) previous.pause();
  active.set(media.ownerDocument, media);
}
export function releasePlayback(media: HTMLMediaElement) {
  if (active.get(media.ownerDocument) === media) active.delete(media.ownerDocument);
}
export function clipBounds(duration: number, start = 0, end?: number) {
  if (!Number.isFinite(duration) || duration <= 0 || !Number.isFinite(start) || start < 0 || start >= duration) return null;
  const stop = end === undefined ? duration : Math.min(end, duration);
  return Number.isFinite(stop) && stop > start ? { start, end: stop } : null;
}
