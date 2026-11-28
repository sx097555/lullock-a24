// The Firefly Dial: a slow forest-firefly bedtime puzzle. One session, one puzzle:
// turn the rings, settle them, watch the wood grow darker and quieter,
// and close with a short breathing cue. No score, no timer, no fail state.
export const TITLE = 'The Firefly Dial';
export const TAGLINE = 'Turn the brass dials until every firefly rests on its tick.';
export const MECHANIC = 'dial';
export const RING_COUNT = 3;
export const MARKS_PER_RING = [8, 10, 12];
export const TOLERANCE = 0.09;
export const PALETTE = {
  skyTop: '#16233a', skyBot: '#070d18', ring: '#5a7396',
  mark: '#ffcf7d', glow: '#ffbf55', text: '#dfe9f5', leaf: '#7d94b5',
};
export const PAD_BASE = [103.83, 155.56];
export const BREATH = { inhale: 6, exhale: 6, cycles: 3 };
export const STEP = 1 / 60;
