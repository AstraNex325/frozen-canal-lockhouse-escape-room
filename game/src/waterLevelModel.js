// waterLevelModel: the rising chamber water that prices every action the keeper takes.
export const waterLevelModel = {
  startLevel: 34, floodLevel: 100, marketStallLevel: 78,
  risePerMajorAction: 3, risePerStoke: 2, drainPerSluiceTurn: 9,
};
export function waterLevelAfterAction(level, kind) {
  const rise = kind === 'stoke' ? waterLevelModel.risePerStoke
    : kind === 'sluice' ? -waterLevelModel.drainPerSluiceTurn
    : waterLevelModel.risePerMajorAction;
  return Math.max(0, Math.min(112, level + rise));
}
export function waterLevelBand(level) {
  if (level >= waterLevelModel.floodLevel) return 'OVER THE LOCKHOUSE FLOOR';
  if (level >= waterLevelModel.marketStallLevel) return 'AT THE MARKET STALLS';
  if (level >= 58) return 'LAPPING THE GATE WALKWAY';
  return 'BELOW THE WALKWAY BOARDS';
}
export function marketBasinFloodRisk(level, sluiceOpenedFast) {
  return sluiceOpenedFast ? 100 : Math.round(Math.max(0, level - 55) * 1.6);
}
