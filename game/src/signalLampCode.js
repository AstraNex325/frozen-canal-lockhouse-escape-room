// signalLampCode: the loft lamp sequence that answers the barge and frees the crank.
export const signalLampCode = {
  sequence: ['amber', 'teal', 'amber', 'white'],
  lampNames: { amber: 'AMBER', teal: 'TEAL', white: 'WHITE', red: 'RED' },
  reward: 'SLUICE CRANK',
};
export function signalLampPress(progress, lamp) {
  const expected = signalLampCode.sequence[progress.length];
  if (lamp !== expected) return { progress: [], correct: false, complete: false };
  const next = [...progress, lamp];
  return { progress: next, correct: true,
    complete: next.length === signalLampCode.sequence.length };
}
export function signalChartRows() {
  return signalLampCode.sequence.map((lamp, i) =>
    `${i + 1}. ${signalLampCode.lampNames[lamp]} LAMP`);
}
