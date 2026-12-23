import test from 'node:test'
import assert from 'node:assert/strict'
import {adjust,orderKey,matches} from '../brew_hub/src/quick.mjs'

const params=[
 {field:'strength',min:1,max:10,step:1,default:5},
 {field:'water_ml',min:5,max:300,step:5,default:60},
 {field:'milk_s',min:1,max:40,step:1,default:10},
 {field:'milk_foam_s',min:1,max:40,step:1,default:10},
 {field:'temperature',items:[{value:1},{value:2}],default:1}
]
const order={product:'latte',person:'Łucja',custom:true,values:{strength:7,temperature:2},capacity:240}
test('scaling preserves ratios, strength and temperature',()=>{
 for(const [ml,k] of [[400,2],[100,.5],[300,1.5]]){
   const next=adjust(order,params,{}, {ml})
   assert.equal(next.volume,200*k)
   assert.deepEqual(next.values,{strength:7,temperature:2,water_ml:60*k,milk_s:10*k,milk_foam_s:10*k})
 }
 assert.equal(adjust(order,params,{}, {ml:10}),null)
})
test('quick strength is local and validated',()=>{
 const next=adjust(order,params,{}, {strength:9})
 assert.equal(next.values.strength,9)
 assert.equal(order.values.strength,7)
 assert.throws(()=>adjust(order,params,{}, {strength:12}))
 assert.equal(adjust(order,params,{}),order)
})
test('identical drinks can belong to different people',()=>{
 assert.ok(matches(order,'  ŁUC '))
 assert.ok(!matches(order,'Adam'))
 assert.notEqual(orderKey(order),orderKey({...order,person:'Jan'}))
})

import {sizeDecision} from '../brew_hub/src/quick.mjs'
import {estimate} from '../brew_hub/src/shared/jura-glass.mjs'
test('overflow shrinks automatically, larger cup asks, impossible portions stop',()=>{
 const unexpected=()=>assert.fail('unexpected prompt')
 assert.equal(sizeDecision(estimate(params,{},112),112,200,unexpected),'fit')
 assert.equal(sizeDecision(estimate(params,{},200),200,200,unexpected),'keep')
 assert.equal(sizeDecision(estimate(params,{},445),445,200),'ask')
 assert.equal(sizeDecision(null,80,440,unexpected),'blocked')
 assert.equal(sizeDecision(estimate(params,{},10),10,200,unexpected),'blocked')
})
test('the first pump at its maximum limits all ingredients',()=>{
 const model=estimate(params,{},2000)
 assert.deepEqual(model.fit,{water_ml:240,milk_s:40,milk_foam_s:40})
})

const capped=[
 {field:'water_ml',min:15,max:80,step:5,default:80},
 {field:'milk_foam_s',min:0,max:45,step:1,default:3},
 {field:'milk_s',min:0,max:45,step:1,default:6}
]
test('300 ml cup: milk is a separate choice after water reaches its maximum',()=>{
 const model=estimate(capped,{},300)
 assert.equal(model.target,300)
 assert.equal(model.total,140)
 assert.equal(model.fitted,140)
 assert.equal(model.limit.field,'water_ml')
 assert.equal(sizeDecision(model,300,140),'ask')
 assert.deepEqual(model.milkFit,{water_ml:80,milk_foam_s:3,milk_s:32})
 assert.equal(model.milkTotal,296)
 assert.equal(estimate(capped,model.milkFit,300).milkFit,undefined)
 assert.equal(estimate(capped,{},300,{milk_ml_per_s:7}).milkTotal,300)
})
test('milk top-up respects the recipe, minimums and supported steps',()=>{
 assert.equal(estimate(capped,{milk_s:0},300).milkFit,undefined)
 assert.equal(estimate(capped.slice(0,2),{},300).milkFit,undefined)
 assert.equal(estimate(capped,{},80).milkFit,undefined)
 assert.equal(estimate(capped,{},500).milkFit.milk_s,45)
 assert.equal(estimate(capped,{water_ml:40},190).milkFit,undefined)
})
