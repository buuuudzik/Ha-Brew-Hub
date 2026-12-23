import {estimate} from './shared/jura-glass.mjs'
import {recipeData} from './shared/jura-recipes.mjs'

export function adjust(order,params,config,draft={}){
  if(!draft.ml && draft.strength==null && !draft.values) return draft.capacity==null?order:{...order,capacity:draft.capacity}
  if(!params.length) return null
  const values={...order.values,...draft.values}
  if(draft.strength!=null) values.strength=draft.strength
  if(draft.ml){
    const model=estimate(params,values,draft.ml,config)
    if(!model?.fit) return null
    Object.assign(values,model.fit)
  }
  const {entity_id,product,...resolved}=recipeData(config.entity,{...order,params},values)
  return {...order,custom:true,values:resolved,capacity:draft.ml || (draft.capacity ?? order.capacity),
    volume:estimate(params,resolved,0,config)?.total ?? null}
}
export const orderKey=o=>JSON.stringify([o.product,o.custom,Object.entries(o.values).sort(),o.person?.trim().toLowerCase() || ''])
export const matches=(o,q)=>!q.trim() || (o.person || '').toLowerCase().includes(q.trim().toLowerCase())

// Compare with the actual rim for overflow. Scale to 90% to leave room for foam.
export function sizeDecision(model,capacity,volume){
  if(!capacity) return 'keep'
  if((model?.total ?? volume)>capacity) return model?.fit?'fit':'blocked'
  if(model?.fit && model.fitted>model.total) return 'ask'
  return 'keep'
}
