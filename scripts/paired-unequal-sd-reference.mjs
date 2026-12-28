// Theoretical paired moments, not observed patient data.
export function pairedSE(n, sx, sy, rho) {
  if (!Number.isInteger(n) || n < 2 || ![sx,sy,rho].every(Number.isFinite) || sx < 0 || sy < 0 || Math.abs(rho)>1) throw new RangeError("Invalid paired moments");
  return Math.sqrt(((sx-sy)**2 + 2*sx*sy*(1-rho))/n);
}
export const transfer = {
 fr: {question:"Avec 25 paires fictives, ET de 12 et 8 mg/L, une corrélation de +1 annule-t-elle l'erreur standard ?", choices:["Oui","Non"], feedback:["Non : les écarts-types diffèrent. Même à +1, ES = |12 − 8| / √25 = 0,8 mg/L.","Exact : la covariance réduit la variance de la différence, mais les écarts-types différents laissent une ES de 0,8 mg/L."]},
 en: {question:"With 25 hypothetical pairs, SDs of 12 and 8 mg/L, does correlation +1 eliminate the standard error?",choices:["Yes","No"],feedback:["No: the SDs differ. Even at +1, SE = |12 − 8| / √25 = 0.8 mg/L.","Correct: covariance reduces difference variance, but unequal SDs leave an SE of 0.8 mg/L."]}
};
