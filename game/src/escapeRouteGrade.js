// escapeRouteGrade: the debrief grade stamped in the keeper's log at dawn.
export const escapeRouteGrade = {
  routes: ['GATE WALKWAY TO THE MARKET STEPS', 'SIGNAL LOFT ROOF LADDER',
    'BARGE DECK TO THE FAR BANK'],
  gradeBands: [[90, 'S'], [75, 'A'], [58, 'B'], [40, 'C'], [0, 'F']],
};
export function escapeRouteScore(state) {
  let score = 100;
  score -= Math.max(0, state.water - 40) * 0.5;
  score -= (100 - state.hull) * 0.35;
  score -= state.actionsTaken * 0.8;
  if (state.ending === 'market-saved') score += 12;
  if (state.ending === 'barge-saved-market-flooded') score -= 18;
  if (state.ending === 'dam-wall-failure' || state.ending === 'lockhouse-flooded') score = 12;
  return Math.max(0, Math.min(100, Math.round(score)));
}
export function escapeRouteGradeLetter(state) {
  const score = escapeRouteScore(state);
  return escapeRouteGrade.gradeBands.find(([floor]) => score >= floor)[1];
}
export function escapeDebriefLines(state) {
  return [
    `ENDING: ${state.ending ?? 'STILL LOCKED IN'}`,
    `WATER ${state.water} · ICE PRESSURE ${state.icePressure} · HULL ${state.hull}`,
    `COAL LEFT ${state.coalLeft} · BOILER HEAT ${state.heat} · ACTIONS ${state.actionsTaken}`,
    `ESCAPE ROUTE GRADE: ${escapeRouteGradeLetter(state)} (${escapeRouteScore(state)}/100)`,
  ];
}
