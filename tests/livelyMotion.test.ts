import { describe, expect, it } from 'vitest';
import { livelyPose } from '../components/avatar/livelyMotion';

const film = (phase: 'idle' | 'speaking', reduced = false) =>
  Array.from({ length: 20 * 24 }, (_, frame) => livelyPose(phase, frame / 24, null, reduced));
const span = (values: number[]) => Math.max(...values) - Math.min(...values);

describe('lively presenter motion', () => {
  it('moves both hands widely while speaking and rests when idle', () => {
    for (const side of ['left', 'right'] as const) {
      expect(span(film('speaking').map(pose => pose[side].out))).toBeGreaterThan(0.9);
      expect(span(film('speaking').map(pose => pose[side].lift))).toBeGreaterThan(0.6);
      expect(span(film('idle').map(pose => pose[side].out))).toBeLessThan(0.05);
    }
  });

  it('never jumps between gestures', () => {
    const frames = film('speaking');
    for (const side of ['left', 'right'] as const) {
      const steps = frames.slice(1).map((pose, i) => Math.abs(pose[side].out - frames[i][side].out));
      expect(Math.max(...steps)).toBeLessThan(0.16);
    }
  });

  it('raises a hand to wave, then lowers it', () => {
    expect(livelyPose('idle', 1, 1.2, false).right.out).toBeGreaterThan(1);
    expect(livelyPose('idle', 1, 2.5, false).right.out).toBeLessThan(0.2);
  });

  it('keeps movements small when the visitor prefers reduced motion', () => {
    expect(span(film('speaking', true).map(pose => pose.right.out))).toBeLessThan(0.5);
  });
});
