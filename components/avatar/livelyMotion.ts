/**
 * Big, readable hand gestures for a presenter-style Kiwi (`lively` avatars).
 *
 * `left` / `right` are the viewer's left and right. Every arm has: `out` (raise
 * sideways), `fwd` (raise to the front), `bend` (forearm up and outward), `lift`
 * (forearm up to the front) and `wrist`. All values are radians.
 */
interface Arm { out: number; fwd: number; bend: number; lift: number; wrist: number }
interface Gesture { left: Arm; right: Arm; turn: number; tilt: number; lean: number }

const arm = (out: number, fwd: number, bend: number, lift: number, wrist = 0): Arm => ({ out, fwd, bend, lift, wrist });
const REST = arm(0.12, 0.05, 0, 0.2);

const OPEN: Gesture = { left: arm(0.5, 0.25, 0.35, 0.95, 0.2), right: arm(0.5, 0.25, 0.35, 0.95, 0.2), turn: 0, tilt: 0.03, lean: 0 };
const EXPLAIN_RIGHT: Gesture = { left: REST, right: arm(0.6, 0.35, 0.9, 0.8, 0.25), turn: 0.12, tilt: 0.05, lean: 0.05 };
const EXPLAIN_LEFT: Gesture = { left: arm(0.6, 0.35, 0.9, 0.8, 0.25), right: REST, turn: -0.12, tilt: -0.05, lean: -0.05 };
const POINT_LEFT: Gesture = { left: arm(1.35, 0.3, 0.1, 0.1), right: arm(0.3, 0.1, 0, 0.7), turn: -0.22, tilt: -0.03, lean: -0.06 };
const POINT_RIGHT: Gesture = { left: arm(0.3, 0.1, 0, 0.7), right: arm(1.35, 0.3, 0.1, 0.1), turn: 0.22, tilt: 0.03, lean: 0.06 };
const BIG: Gesture = { left: arm(1.05, 0.2, 0.75, 0.2, 0.2), right: arm(1.05, 0.2, 0.75, 0.2, 0.2), turn: 0, tilt: 0, lean: 0 };
const WAVE: Gesture = { left: REST, right: arm(1.15, 0.15, 1.35, 0.1), turn: 0.05, tilt: 0.09, lean: 0.03 };
const THINK: Gesture = { left: REST, right: arm(0.25, 0.55, -0.35, 1.75), turn: -0.1, tilt: 0.12, lean: 0.02 };
const LISTEN: Gesture = { left: REST, right: REST, turn: 0, tilt: 0.09, lean: 0.03 };
const IDLE: Gesture = { left: REST, right: REST, turn: 0, tilt: 0, lean: 0 };

const SPEECH = [OPEN, EXPLAIN_RIGHT, POINT_LEFT, BIG, EXPLAIN_LEFT, OPEN, POINT_RIGHT, EXPLAIN_LEFT, BIG, EXPLAIN_RIGHT];
export const BEAT_SECONDS = 1.7;
const MOVE_SECONDS = 0.6;
const WAVE_SECONDS = 2.4;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixArm = (a: Arm, b: Arm, t: number): Arm => arm(
  mix(a.out, b.out, t), mix(a.fwd, b.fwd, t), mix(a.bend, b.bend, t), mix(a.lift, b.lift, t), mix(a.wrist, b.wrist, t),
);
const mixGesture = (a: Gesture, b: Gesture, t: number): Gesture => ({
  left: mixArm(a.left, b.left, t), right: mixArm(a.right, b.right, t),
  turn: mix(a.turn, b.turn, t), tilt: mix(a.tilt, b.tilt, t), lean: mix(a.lean, b.lean, t),
});
const ease = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); };

const speechGesture = (time: number): Gesture => {
  const beat = Math.floor(time / BEAT_SECONDS);
  const at = (index: number) => SPEECH[((index % SPEECH.length) + SPEECH.length) % SPEECH.length];
  return mixGesture(at(beat - 1), at(beat), ease((time - beat * BEAT_SECONDS) / MOVE_SECONDS));
};

export type LivelyPhase = 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking';

/** Timing never depends on loudness, so noise cannot make Kiwi twitch. */
export function livelyPose(phase: LivelyPhase, time: number, waveAge: number | null, reduced: boolean) {
  let pose = phase === 'speaking' ? speechGesture(time)
    : phase === 'thinking' ? THINK
      : phase === 'listening' ? LISTEN : IDLE;
  // Small continuous movement on top, so a held gesture still looks alive.
  const beat = phase === 'speaking' ? 1 : 0.3;
  let flap = 0.12 * beat * Math.sin(time * 5.2);
  if (waveAge !== null && waveAge >= 0 && waveAge < WAVE_SECONDS) {
    const strength = Math.min(ease(waveAge / 0.4), ease((WAVE_SECONDS - waveAge) / 0.5));
    pose = mixGesture(pose, WAVE, strength);
    flap = mix(flap, 0.42 * Math.sin(waveAge * 9), strength);
  }
  const scale = reduced ? 0.35 : 1;
  const finish = (value: Arm, sign: number): Arm => arm(
    value.out * scale,
    value.fwd * scale,
    (value.bend + (value.bend > 1 ? flap : 0)) * scale,
    (value.lift + 0.1 * beat * Math.sin(time * 3.4 + sign)) * scale,
    (value.wrist + flap * sign) * scale,
  );
  return {
    left: finish(pose.left, -1),
    right: finish(pose.right, 1),
    turn: (pose.turn + 0.05 * Math.sin(time * 0.6)) * scale,
    tilt: (pose.tilt + 0.02 * Math.sin(time * 0.9)) * scale,
    nod: (phase === 'speaking' ? 0.06 * Math.sin(time * 2.6) : 0.025 * Math.sin(time * 1.1)) * scale,
    lean: (pose.lean + 0.02 * Math.sin(time * 0.8)) * scale,
    bob: (phase === 'speaking' ? 0.03 * Math.sin(time * 2.6) : 0.015 * Math.sin(time * 1.4)) * scale,
  };
}
