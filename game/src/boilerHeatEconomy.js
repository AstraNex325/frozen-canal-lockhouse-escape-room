// boilerHeatEconomy: coal is scarce, so every degree of melt is bought and counted.
export const boilerHeatEconomy = {
  coalInBoilerRoom: 4, heatPerCoal: 24, heatNeededForSlowMelt: 54,
  heatLostPerMajorAction: 2, maxHeat: 100,
};
export function boilerHeatAfterStoke(heat, coalLeft) {
  if (coalLeft <= 0) return { heat, coalLeft, stoked: false };
  return { heat: Math.min(boilerHeatEconomy.maxHeat, heat + boilerHeatEconomy.heatPerCoal),
    coalLeft: coalLeft - 1, stoked: true };
}
export function boilerHeatBand(heat) {
  if (heat >= boilerHeatEconomy.heatNeededForSlowMelt) return 'HOT ENOUGH FOR A SLOW MELT';
  if (heat >= 30) return 'STEAM PIPES TICKING';
  if (heat > 0) return 'EMBERS ONLY';
  return 'BOILER COLD';
}
export function coalEconomyVerdict(coalLeft, heat) {
  return coalLeft === 0 && heat < boilerHeatEconomy.heatNeededForSlowMelt
    ? 'NO COAL LEFT: THE SLOW MELT IS GONE' : 'COAL STILL BUYS A CHOICE';
}
