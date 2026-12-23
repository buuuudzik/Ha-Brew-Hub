const defaults=[
  ['espresso',80,'Espresso'],
  ['glass',200],
  ['mug',250,'Cappuccino'],
  ['latte',350,'Latte'],
  ['travel',400]
]

export const shapes=defaults.map(([icon])=>icon)
export function validCup(c) {
  return typeof c?.name==='string' && c.name.trim().length>0 && c.name.length<=40 &&
    Number.isSafeInteger(c.ml) && c.ml>0 && c.ml<=10000 && shapes.includes(c.icon)
}

const signature=c=>JSON.stringify([c.name.trim().toLowerCase(),c.ml])

// Stable identifiers keep preset visibility independent of the UI language.
export function cupCatalog(lists,configured,t){
  const hidden=new Set(lists.hiddenPresets || [])
  const saved=lists.cups.map((c,index)=>({...c,index,key:'saved:'+signature(c)+':'+index}))
  const seen=new Set(saved.map(signature))
  const presets=[]
  function add(c,key){
    if(seen.has(signature(c))) return
    seen.add(signature(c))
    presets.push({...c,key,hidden:hidden.has(key)})
  }
  for(const [icon,ml,label] of defaults){
    add({icon,ml,name:label || t(icon==='glass'?'tumbler':icon)},icon)
  }
  for(const c of configured) add(c,'config:'+signature(c))
  return [...presets,...saved]
}

// Keep the actual choice, including the image at the time of brewing.
// Several cups may have the same capacity.
export function cupSnapshot(cup){
  if(!cup) return null
  const {name,ml,icon,photo}=cup
  return {name,ml,icon,...(photo?{photo}:{})}
}
