import test from 'node:test';
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
import {simulate as ecology} from './model.js';

test('same-seed drought controls match until intervention and resources remain bounded', () => {
  const x={seed:312,regrowth:.024,mutation:.36,stress:.75};
  const started = performance.now();
  const experiment=ecology(x), control=ecology({...x,stress:0});
  console.log('Two ecology runs in',Math.round(performance.now()-started),'ms');
  assert.deepEqual(experiment.history.slice(0,75),control.history.slice(0,75));
  assert.notDeepEqual(experiment.history.slice(75,125),control.history.slice(75,125));
  assert(experiment.history.every(r=>r.resource>=0&&r.resource<=1&&r.population>=0));
  assert(experiment.snapshots.every(s=>s.agents.every(([x,y,t])=>x>=0&&x<36&&y>=0&&y<24&&t>=0&&t<=1)));
});
