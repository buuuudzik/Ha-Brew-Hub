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
 for(const [ml,k] of [[445,2],[112,.5]]){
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
