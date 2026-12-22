// iceJamPressure: the ice sheet squeezing the grain barge and the dam wall.
export const iceJamPressure = {
  startPressure: 82, safePressure: 38, hullCrushPressure: 96,
  meltPerStoke: 7, sawCutRelief: 16, crackRelief: 55,
};
export function iceJamPressureAfter(pressure, kind) {
  const delta = { stoke: -iceJamPressure.meltPerStoke, saw: -iceJamPressure.sawCutRelief,
    crack: -iceJamPressure.crackRelief, wait: 4 }[kind] ?? 0;
  return Math.max(0, Math.min(110, pressure + delta));
}
export function iceJamBand(pressure) {
  if (pressure >= iceJamPressure.hullCrushPressure) return 'CRUSHING THE BARGE HULL';
  if (pressure >= 70) return 'ICE GROANING AGAINST THE GATES';
  if (pressure >= iceJamPressure.safePressure) return 'ICE SHIFTING, GAPS OPENING';
  return 'ICE LOOSE ENOUGH TO MOVE';
}
export function iceGateCanCrack(pressure, gateArmed, wheelOiled) {
  return Boolean(gateArmed && wheelOiled && pressure > 20);
}
