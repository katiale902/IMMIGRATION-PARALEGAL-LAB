import test from 'node:test';
import assert from 'node:assert/strict';
import {initialState,parseState,saveDraft,markComplete,completeCount,nextTask,setFocus,finishReview,reviewChecks,tasks,MAX_DRAFT,reopenReview} from '../lib/training.ts';
test('new trainee has no invented activity and low focus recommends first mission task',()=>{
  const s=initialState();assert.equal(completeCount(s),0);assert.equal(nextTask(s).id,'facts');assert.equal(s.reviewed,false);
});
test('draft survives serialization; completion needs actual work',()=>{
  let s=initialState();assert.throws(()=>markComplete(s,'facts'));s=saveDraft(s,'facts','Synthetic facts');s=parseState(JSON.stringify(s));assert.equal(s.records.facts.draft,'Synthetic facts');assert.equal(completeCount(s),0);s=markComplete(s,'facts');assert.equal(completeCount(s),1);
  assert.equal(completeCount(saveDraft(s,'facts','edited text')),0);
});
test('focus preference persists and does not fabricate completion',()=>{
  const s=setFocus(initialState(),'high');assert.equal(parseState(JSON.stringify(s)).focus,'high');assert.equal(completeCount(s),0);
});
test('self-review requires all work products and four checks; edits invalidate it',()=>{
  let s=initialState();const checked=reviewChecks.map(()=>true);assert.throws(()=>finishReview(s,checked));
  for(const t of tasks){s=saveDraft(s,t.id,'Fictional work');s=markComplete(s,t.id);}
  assert.throws(()=>finishReview(s,[true]));s=finishReview(s,checked);assert.equal(parseState(JSON.stringify(s)).reviewed,true);
  assert.equal(reopenReview(s).reviewed,false);s=saveDraft(s,'facts','new draft');assert.equal(s.reviewed,false);assert.equal(completeCount(s),3);
});
test('malformed, unknown, oversized and impossible saved states are rejected',()=>{
  assert.throws(()=>parseState('{'));assert.throws(()=>parseState('{}'));assert.throws(()=>saveDraft(initialState(),'unknown','x'));
  assert.throws(()=>saveDraft(initialState(),'facts','x'.repeat(MAX_DRAFT+1)));
  const s=initialState();s.records.facts.complete=true;assert.throws(()=>parseState(JSON.stringify(s)));
});
