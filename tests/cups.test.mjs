import test from 'node:test'
import assert from 'node:assert/strict'
import {cupCatalog} from '../brew_hub/src/cups.mjs'

test('existing installation gets five presets without changing shared cups',()=>{
  const lists={cups:[{name:'Home',ml:275,icon:'mug'}]}
  const all=cupCatalog(lists,[],k=>k)
  assert.deepEqual(all.map(c=>c.ml),[80,200,250,350,400,275])
  assert.equal(new Set(all.map(c=>c.icon)).size,5)
  assert.equal(lists.cups.length,1)
})
test('visibility survives translation, YAML duplicates and saved cup edits',()=>{
  const lists={cups:[{name:'Home',ml:275,icon:'mug',hidden:true}],hiddenPresets:['glass','latte']}
  const all=cupCatalog(lists,[{name:'Latte',ml:350,icon:'latte'}],()=> 'Szklanka')
  assert.deepEqual(all.filter(c=>!c.hidden).map(c=>c.ml),[80,250,400])
  assert.equal(all.length,6)
})
