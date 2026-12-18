import { sortFramePathsNumerically } from './watchSequence';

export interface LoadedFrameSequence {
  urls: string[];
  frames: (HTMLImageElement | null)[];
  missingReason?: string;
}

const MAX_CONCURRENT_IMAGE_LOADS = 6;

/**
 * Fetches /frames/manifest.json (generated from the attached animated WebP)
 * and returns the numerically sorted list of real frame URLs.
 */
export async function discoverUploadedFrameUrls(): Promise<string[]> {
  try {
    const manifestRes = await fetch('/frames/manifest.json', { cache: 'no-cache' });
    if (manifestRes.ok) {
      const contentType = manifestRes.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        const list = (await manifestRes.json()) as unknown;
        if (Array.isArray(list) && list.length > 0) {
          const paths = list
            .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
            .map((name) => (name.startsWith('/') ? name : `/frames/${name}`));
          return sortFramePathsNumerically(paths);
        }
      }
    }
  } catch {
    // Fall through to missing state if manifest is unavailable
  }
  return [];
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load frame: ${src}`));
    img.src = src;
  });
}

/**
 * Finds the nearest loaded frame index when a user scrubs rapidly before all
 * frames finish downloading, preventing any blank canvas flashes.
 */
export function findNearestLoadedFrame(
  frames: readonly (HTMLImageElement | null)[],
  targetIndex: number
): HTMLImageElement | null {
  if (frames.length === 0) return null;
  const clamped = Math.max(0, Math.min(frames.length - 1, targetIndex));
  const exact = frames[clamped];
  if (exact && exact.naturalWidth > 0) return exact;

  for (let dist = 1; dist < frames.length; dist++) {
    const before = clamped - dist;
    if (before >= 0) {
      const img = frames[before];
      if (img && img.naturalWidth > 0) return img;
    }
    const after = clamped + dist;
    if (after < frames.length) {
      const img = frames[after];
      if (img && img.naturalWidth > 0) return img;
    }
  }
  return null;
}

export interface ProgressiveLoaderCallbacks {
  onDiscovered: (totalFrames: number, urls: string[]) => void;
  onFirstFrame: (firstImage: HTMLImageElement, totalFrames: number) => void;
  onFrameLoaded: (index: number, img: HTMLImageElement, loadedCount: number, totalFrames: number) => void;
  onProgress: (percent: number, loadedCount: number, totalFrames: number) => void;
  onMissing: (reason: string) => void;
}

/**
 * Progressively loads the actual extracted WebP frames from public/frames/ in
 * two phases:
 * 1. Priority phase: loads frame 0 (assembled watch), final frame (exploded watch),
 *    and evenly-spaced keyframes so scrubbing feels responsive immediately.
 * 2. Fill phase: loads every remaining frame in bounded concurrent batches of 6
 *    to respect memory and bandwidth limits while achieving full 180-frame fidelity.
 */
export async function loadWatchFramesProgressively(
  callbacks: ProgressiveLoaderCallbacks,
  isCancelled: () => boolean
): Promise<void> {
  const urls = await discoverUploadedFrameUrls();
  if (isCancelled()) return;

  if (urls.length === 0) {
    callbacks.onMissing(
      'No watch animation frames were found in public/frames/manifest.json. Ensure the extracted WebP frame sequence is present in public/frames/.'
    );
    callbacks.onProgress(100, 0, 0);
    return;
  }

  const total = urls.length;
  callbacks.onDiscovered(total, urls);

  let loadedCount = 0;
  const loadedSet = new Set<number>();

  // Priority order: Frame 0 first, final frame second, then stride keyframes, then all remaining frames
  const orderedIndices: number[] = [0];
  if (total > 1) orderedIndices.push(total - 1);

  const stride = Math.max(2, Math.round(total / 12));
  for (let i = stride; i < total - 1; i += stride) {
    orderedIndices.push(i);
  }
  const prioritySet = new Set(orderedIndices);
  for (let i = 1; i < total - 1; i++) {
    if (!prioritySet.has(i)) {
      orderedIndices.push(i);
    }
  }

  // Load Frame 0 immediately so the real watch paints on first load
  try {
    const firstImg = await loadImageElement(urls[0]);
    if (isCancelled()) return;
    loadedSet.add(0);
    loadedCount += 1;
    callbacks.onFirstFrame(firstImg, total);
    callbacks.onFrameLoaded(0, firstImg, loadedCount, total);
    callbacks.onProgress(Math.round((loadedCount / total) * 100), loadedCount, total);
  } catch {
    // Continue attempting remaining frames even if one fails
  }

  const remaining = orderedIndices.filter((idx) => !loadedSet.has(idx));

  for (let start = 0; start < remaining.length; start += MAX_CONCURRENT_IMAGE_LOADS) {
    if (isCancelled()) return;
    const batch = remaining.slice(start, start + MAX_CONCURRENT_IMAGE_LOADS);
    await Promise.all(
      batch.map(async (frameIndex) => {
        try {
          const img = await loadImageElement(urls[frameIndex]);
          if (isCancelled()) return;
          loadedSet.add(frameIndex);
          loadedCount += 1;
          callbacks.onFrameLoaded(frameIndex, img, loadedCount, total);
          callbacks.onProgress(Math.round((loadedCount / total) * 100), loadedCount, total);
        } catch {
          loadedCount += 1;
          callbacks.onProgress(Math.round((loadedCount / total) * 100), loadedCount, total);
        }
      })
    );
  }
}
