export interface ContainRect {
  dx: number;
  dy: number;
  dw: number;
  dh: number;
}

export interface WatchLayerState {
  progress: number;
  casebackOffset: number;
  rotorOffset: number;
  rotorAngle: number;
  bridgesOffset: number;
  gearTrainOffset: number;
  mainWheelAngle: number;
  escapeWheelAngle: number;
  balanceOffset: number;
  balanceOscillation: number;
  dialOffset: number;
  handsOffset: number;
  minuteHandAngle: number;
  secondHandAngle: number;
  caseMiddleOffset: number;
  bezelOffset: number;
  crystalOffset: number;
  axisLineOpacity: number;
  caliberGlow: number;
}

/**
 * Extracts the numeric frame order from filenames such as
 * "0001.webp", "frame_12.png", "3.jpg", or "/frames/frame-0045.png"
 * and sorts an array of paths in true ascending numerical order.
 */
export function sortFramePathsNumerically(paths: readonly string[]): string[] {
  const extractNumber = (filePath: string): number => {
    const fileName = filePath.split('/').pop() ?? filePath;
    const match = fileName.match(/(\d+)/g);
    if (!match || match.length === 0) {
      return Number.MAX_SAFE_INTEGER;
    }
    return Number.parseInt(match[match.length - 1], 10);
  };

  return [...paths].sort((a, b) => {
    const numA = extractNumber(a);
    const numB = extractNumber(b);
    if (numA !== numB) {
      return numA - numB;
    }
    return a.localeCompare(b);
  });
}

/**
 * Maps normalized scroll progress [0, 1] to a valid zero-based frame index.
 */
export function progressToFrameIndex(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  return Math.round(clamped * (totalFrames - 1));
}

/**
 * Computes aspect-ratio-preserving "contain" coordinates for drawing
 * a source image/canvas inside a target canvas viewport without distortion.
 */
export function computeContainRect(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
  paddingRatio = 0
): ContainRect {
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetWidth <= 0 || targetHeight <= 0) {
    return { dx: 0, dy: 0, dw: 0, dh: 0 };
  }

  const safePadding = Math.max(0, Math.min(0.4, paddingRatio));
  const availWidth = targetWidth * (1 - safePadding * 2);
  const availHeight = targetHeight * (1 - safePadding * 2);

  const sourceAspect = sourceWidth / sourceHeight;
  const targetAspect = availWidth / availHeight;

  let dw: number;
  let dh: number;

  if (sourceAspect > targetAspect) {
    dw = availWidth;
    dh = availWidth / sourceAspect;
  } else {
    dh = availHeight;
    dw = availHeight * sourceAspect;
  }

  const dx = (targetWidth - dw) / 2;
  const dy = (targetHeight - dh) / 2;

  return { dx, dy, dw, dh };
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Computes deterministic mechanical exploded-view kinematics for any scroll progress [0, 1].
 * At progress = 0: completely assembled timepiece (zero axial offsets).
 * At progress = 1: full 9-layer exploded Swiss mechanical movement.
 */
export function getWatchExplodeState(rawProgress: number): WatchLayerState {
  const p = Math.max(0, Math.min(1, Number.isFinite(rawProgress) ? rawProgress : 0));
  const explodeCurve = easeInOutCubic(p);
  const earlyReveal = easeOutCubic(Math.min(1, p * 1.35));

  return {
    progress: p,
    casebackOffset: -explodeCurve * 1.0 || 0,
    rotorOffset: -explodeCurve * 0.76 || 0,
    rotorAngle: explodeCurve * Math.PI * 1.35,
    bridgesOffset: -explodeCurve * 0.5 || 0,
    gearTrainOffset: -explodeCurve * 0.25 || 0,
    mainWheelAngle: p * Math.PI * 2.5,
    escapeWheelAngle: -p * Math.PI * 6.0,
    balanceOffset: 0,
    balanceOscillation: Math.sin(p * Math.PI * 8) * 0.35,
    dialOffset: explodeCurve * 0.27,
    handsOffset: explodeCurve * 0.52,
    minuteHandAngle: -0.45 + p * 0.65,
    secondHandAngle: 0.9 + p * Math.PI * 1.6,
    caseMiddleOffset: explodeCurve * 0.74,
    bezelOffset: explodeCurve * 0.96,
    crystalOffset: explodeCurve * 1.16,
    axisLineOpacity: Math.max(0, Math.min(1, (p - 0.08) / 0.35)),
    caliberGlow: 0.18 + earlyReveal * 0.62,
  };
}
