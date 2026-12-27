import test from "node:test";
import assert from "node:assert/strict";
import {library,evaluate} from "../apps/web/app/exercises.ts";
import {makePool,nextTask,adapt,recommend,restore} from "../apps/web/app/coach.ts";
const pool=makePool(library);
const first={goal:"words",level:1,offset:0,rows:[]};
const outcome=(label,hints=0)=>({outcome:label,mode:"typed",hints,support:[]});
const match=outcome("Matched");
test("only confirmed matches without added help advance the round",()=>{
 for(const label of ["Uncertain","Skipped"]){
   const deferred=outcome(label);
   assert.equal(adapt(first,[match,deferred]).level,1);
   assert.equal(adapt(first,[match,deferred,outcome("Alternative")]).level,2);
   assert.equal(adapt(first,[match,match,deferred]).level,2);
 }
 for(const help of [outcome("Matched",1),{...match,support:["Word options shown"]}]){
   const result=adapt(first,[match,help]);
   assert.equal(result.level,1);
   assert.equal(result.offer,true);
 }
 assert.equal(adapt(first,[match,match,outcome("Partial")]).level,1);
});
test("every reachable path can finish with distinct items and a valid follow-up",()=>{
 function visit(round){
   const task=nextTask(round,pool);
   assert.ok(task && !round.rows.some(r=>r.task.id===task.id));
   assert.equal(evaluate(task,{value:task.answer,mode:"typed"}),"Matched");
   assert.ok(task.choices.some(value=>evaluate(task,{value,mode:"selection"})==="Matched"));
   for(const event of [match,outcome("Matched",1),outcome("Partial"),outcome("Skipped")]){
     const child={...round,rows:[...round.rows,{task,...event}]};
     if(child.rows.length<4)visit(child);
     else{
       const next=recommend(child);
       assert.equal(next.goal,child.goal);
       assert.equal(nextTask({...next,rows:[]},pool).difficulty,next.level);
     }
   }
 }
 for(const goal of Object.keys(pool))for(const level of [1,2])for(let offset=0;offset<20;offset++)visit({...first,goal,level,offset});
});
test("recovery rejects a stale plan and restores a pending decision only once",()=>{
 const active={...first,step:{...match,read:false,heard:false,choicesSeen:false,row:{...match,task:{id:"cup"}}}};
 const saved=()=>JSON.stringify({history:[],active});
 const restored=restore(saved(),pool);
 assert.equal(restored.active.rows.length,0);
 assert.equal(restored.active.step.row.task.answer,"cup");
 active.step.row.task.id="order";
 assert.throws(()=>restore(saved(),pool));
 assert.throws(()=>restore("{",pool));
});
