// @ts-nocheck
// Parcours du site = les 6 PARTIES du plan (voir programme.js).
// Chaque chapitre porte `track: "section-A"` (etc.) dans son frontmatter, et
// `programItem: "A-3"` pour se rattacher à l'item correspondant du plan.
import { sections } from './programme.js';

export const tracks = sections.map((s) => ({
  id: `section-${s.id}`,
  label: `Partie ${s.roman}`,
  title: s.titre,
  tagline: s.tagline,
  accent: s.accent,
  status: 'available'
}));

export function trackById(id) {
  return tracks.find((t) => t.id === id);
}

/**
 * Regroupe une liste de chapitres (ordonnée) par parcours (champ `track`).
 * @param {{track?:string}[]} chapters
 * @returns {Record<string, any[]>}
 */
export function chaptersByTrack(chapters) {
  /** @type {Record<string, any[]>} */
  const grouped = {};
  for (const t of tracks) grouped[t.id] = [];
  for (const c of chapters) {
    const id = grouped[c.track] ? c.track : tracks[0].id;
    grouped[id].push(c);
  }
  return grouped;
}

const englishTracks={
 'section-F':['Foundations','Variability, sampling and inference.'],
 'section-A':['Proportions','Proportions and categorical comparisons.'],
 'section-B':['Means and variances','Mean contrasts, dispersion and study designs.'],
 'section-C':['Correlation and regression','Association, prediction and adjustment.'],
 'section-D':['Nonparametric methods','Rank-based estimands and assumptions.'],
 'section-E':['Test selection and assumptions','Design, estimands, diagnostics and power.'],
 'section-G':['Clinical epidemiology','Risk, diagnosis, bias, survival and regression.']
};
export function localizedTracks(lang){return tracks.map(t=>lang==='en'?{...t,label:'Part '+t.id.slice(-1),title:englishTracks[t.id]?.[0]??t.title,tagline:englishTracks[t.id]?.[1]??t.tagline}:t);}
export function localizedTrack(id,lang){return localizedTracks(lang).find(t=>t.id===id);}
