import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/lib/components/WisconsinInvestigation.svelte',import.meta.url),'utf8');
for(const fragment of ['décrit le classement sur 569 cas','describes ranking in 569 cases','decisionProjection(p,.01,run.cost).ppv','cohorte indépendante','independent cohort']) assert.ok(s.includes(fragment),fragment);
