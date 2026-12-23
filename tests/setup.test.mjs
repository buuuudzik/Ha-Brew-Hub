import test from 'node:test'
import assert from 'node:assert/strict'
import {configureBrewHub} from '../brew_hub/web/setup.mjs'

const form={type:'form',handler:'brewhub',step_id:'user',flow_id:'one',data_schema:[]}
function setup(responses,admin=true){
  const calls=[]
  const result=configureBrewHub({user:{is_admin:admin},callApi:async(...args)=>{
    calls.push(args)
    const next=responses.shift()
    if(next instanceof Error) throw next
    return next
  }})
  return {calls,result}
}
test('first run completes only the empty BrewHub config flow',async()=>{
 const {calls,result}=setup([[],form,{type:'create_entry'}])
 assert.equal(await result,'created')
 assert.deepEqual(calls,[
   ['GET','config/config_entries/entry?domain=brewhub'],
   ['POST','config/config_entries/flow',{handler:'brewhub'}],
   ['POST','config/config_entries/flow/one',{}]
 ])
})
test('existing and disabled entries are left alone',async()=>{
 for(const disabled_by of [null,'user']){
   const {calls,result}=setup([[{domain:'brewhub',disabled_by}]])
   assert.equal(await result,disabled_by?'checkEntry':'existing')
   assert.equal(calls.length,1)
 }
})
test('no unauthorized or unexpected submissions',async()=>{
 const normal=setup([],false)
 assert.equal(await normal.result,'manual')
 assert.equal(normal.calls.length,0)
 const changed=setup([[],{...form,data_schema:[{name:'option'}]}])
 assert.equal(await changed.result,'manual')
 assert.equal(changed.calls.length,2)
 assert.equal(await setup([[],new Error('Invalid handler specified')]).result,'restart')
})
