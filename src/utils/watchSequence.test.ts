import test from 'node:test';
import assert from 'node:assert/strict';
import {
  sortFramePathsNumerically,
  progressToFrameIndex,
  computeContainRect,
  getWatchExplodeState,
} from './watchSequence';

test('sortFramePathsNumerically orders numbered frames numerically rather than lexicographically', () => {
  const unsorted = [
    '/frames/frame_10.webp',
    '/frames/frame_2.webp',
    '/frames/frame_1.webp',
    '/frames/frame_100.webp',
    '/frames/frame_20.webp',
  ];
  assert.deepEqual(sortFramePathsNumerically(unsorted), [
    '/frames/frame_1.webp',
    '/frames/frame_2.webp',
    '/frames/frame_10.webp',
    '/frames/frame_20.webp',
    '/frames/frame_100.webp',
  ]);
});

test('progressToFrameIndex maps normalized progress to clamped sequential frame indices', () => {
  assert.equal(progressToFrameIndex(0, 72), 0);
  assert.equal(progressToFrameIndex(1, 72), 71);
  assert.equal(progressToFrameIndex(0.5, 72), 36);
  assert.equal(progressToFrameIndex(-0.5, 72), 0);
  assert.equal(progressToFrameIndex(1.8, 72), 71);
  assert.equal(progressToFrameIndex(Number.NaN, 72), 0);
});

test('computeContainRect preserves source aspect ratio inside landscape and portrait targets', () => {
  const landscape = computeContainRect(1600, 900, 1440, 900);
  assert.equal(Math.round((landscape.dw / landscape.dh) * 100), 178);
  assert.equal(landscape.dw, 1440);
  assert.ok(landscape.dy > 0);

  const portrait = computeContainRect(1600, 900, 390, 844);
  assert.equal(portrait.dw, 390);
  assert.equal(Math.round((portrait.dw / portrait.dh) * 100), 178);
  assert.ok(portrait.dy > 200);
});

test('getWatchExplodeState starts fully assembled at 0 and fully exploded at 1', () => {
  const start = getWatchExplodeState(0);
  assert.equal(start.casebackOffset, 0);
  assert.equal(start.rotorOffset, 0);
  assert.equal(start.dialOffset, 0);
  assert.equal(start.crystalOffset, 0);
  assert.equal(start.axisLineOpacity, 0);

  const end = getWatchExplodeState(1);
  assert.ok(end.casebackOffset < -0.9);
  assert.ok(end.crystalOffset > 1.1);
  assert.equal(end.axisLineOpacity, 1);
  assert.ok(end.dialOffset < end.handsOffset);
  assert.ok(end.handsOffset < end.bezelOffset);
  assert.ok(end.bezelOffset < end.crystalOffset);
});
