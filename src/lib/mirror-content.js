// @ts-nocheck
import topics from './content/bilingual-basics.json';
import {mirrorHome} from '../../vendor/explain-core/mirror.mjs';
export const layers=[
  {
    "label": [
      "APPRENDRE",
      "LEARN"
    ],
    "title": [
      "Fondations",
      "Foundations"
    ],
    "ids": [
      "design",
      "description"
    ]
  },
  {
    "label": [
      "ANALYSER",
      "ANALYZE"
    ],
    "title": [
      "Méthodes et incertitude",
      "Methods and uncertainty"
    ],
    "ids": [
      "tests",
      "uncertainty",
      "regression"
    ]
  },
  {
    "label": [
      "APPLIQUER",
      "APPLY"
    ],
    "title": [
      "Applications cliniques",
      "Clinical applications"
    ],
    "ids": [
      "survival",
      "diagnostic",
      "power"
    ]
  },
  {
    "label": [
      "CONSULTER",
      "REFERENCE"
    ],
    "title": [
      "Lecture critique",
      "Critical appraisal"
    ],
    "ids": [
      "multiple"
    ]
  }
];
export const tracks=layers.map(({label,title,ids})=>({label,title,items:ids.map(id=>{const x=topics.find(t=>t.id===id);return {id,title:[x.fr[0],x.en[0]],description:[x.fr[1],x.en[1]]};})}));
export const news=[
 {date:'2026-11-29',title:['Comparaisons de moyennes et tests appariés','Mean comparisons and paired tests'],body:['Student, Welch et test t apparié complètent les outils de proportions indépendantes et de McNemar.','Student, Welch and paired t-tests complement independent-proportion and McNemar tools.'],route:'tools/means/'},
 {date:'2026-11-29',title:['Cinq parcours sur des études publiées','Five journeys using published studies'],body:['RECOVERY, survie, Cox, ROC et puissance : interprétation accessible indépendamment.','RECOVERY, survival, Cox, ROC and power: interpretation is independently accessible.'],route:'game/'}
];
export function homeSections(base,lang){
 const html=mirrorHome({base,lang,brand:'Stats',eyebrow:['Biostatistique · médecine & biologie','Biostatistics · medicine & biology'],title:['Comprendre les','Understand'],highlight:['statistiques','statistics'],suffix:['et les appliquer','and apply them'],description:['Choisir une méthode, comprendre ses conditions et interpréter les résultats des études cliniques. Explorez chaque espace indépendamment.','Choose methods, understand assumptions and interpret clinical-study results. Explore each space independently.'],disclaimer:['9 fiches bilingues et 5 parcours ; 45 chapitres détaillés disponibles en français. Usage pédagogique.','9 bilingual primers and 5 journeys; 45 full chapters available in French. Educational use.'],news:news[0],game:{title:['Cinq parcours sur des études publiées','Five journeys using published studies'],description:['RECOVERY, survie, régression de Cox, diagnostic et dimensionnement. Les résultats s’interprètent sans progression imposée.','RECOVERY, survival, Cox regression, diagnostic tests and sample size. Interpret results without mandatory progression.']},tracks});
 const o=html.indexOf('<section class="mirror-objectives"'),m=html.indexOf('<section class="mirror-map"');
 if(o<0||m<o)throw Error('Unsupported Mirror home structure');
 return {intro:html.slice(0,o),objectives:html.slice(o,m),map:html.slice(m)};
}
