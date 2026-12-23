import {ask,modalStyles} from './shared/dialog.mjs'
import {adjust,orderKey,matches,sizeDecision} from './quick.mjs'
import {thumbnail} from './photo.mjs'
import {extra} from './extra.mjs'
import {cupIcon} from './shared/jura-cups.mjs'
import {validCup,cupCatalog,cupSnapshot} from './cups.mjs'
import {estimate,glass,glassStyles,limitText} from './shared/jura-glass.mjs'
import {recipeParams,recipeData,controls,strengthSummary,cup,recipeStyles} from './shared/jura-recipes.mjs'
import {juraArt,machineStyles} from './shared/jura-art.mjs'
import {LitElement, html, css} from 'lit'
import {languages,resolveLanguage, translate} from './locale.mjs'

export function panelText(key,language){
  const lang=resolveLanguage(language)
  return extra(key,lang) ?? translate('jura_'+key,lang)
}

const levels = {filter_change:'filter', cleaning:'cleaning', descale:'descaling'}
const service = {...levels, cappu_clean:'cappuccino_clean', cappu_rinse:'cappuccino_rinse', coffee_rinse:'coffee_rinse'}
const valid = value => value != null && !['','unknown','unavailable'].includes(value)
const list = value => Array.isArray(value) ? value : typeof value==='string' ? value.split(/,\s*/) : []

export function juraState(states, entity) {
  const {state,attributes:a={}} = states?.[entity] ?? {}
  if (!valid(state) || a.last_poll_success===false) return {mode:'offline',alerts:[]}
  const prefix=entity.slice(0,-6)
  const read=key=>states[prefix+key]?.state
  const number=(key,fallback)=>{
    const value=read(key) ?? fallback
    return valid(value) && Number.isFinite(+value) ? +value : null
  }
  const alerts=new Set([...list(a.blocking_alerts),a.brew_blocker,...list(a.active_alerts)])
  if (state.endsWith('_alert')) alerts.add(state)
  const blocked=a.brew_blocker
  const ready=a.brew_ready ?? (state==='coffee_ready' || alerts.has('coffee_ready'))
  const mode=a.brewing ? 'busy' : ready && !blocked ? 'ready' : 'blocked'
  if (mode==='blocked' && ![...alerts].some(x=>x && x!=='coffee_ready')) alerts.add(state)
  return {
    mode, alerts:[...alerts].filter(x=>typeof x==='string' && x && x!=='coffee_ready' && x!=='brewing'),
    model:valid(read('machine_type')) ? read('machine_type') : 'Z10',
    progress:a.brewing && valid(read('brew_progress')) ? read('brew_progress') : null,
    total:number('brew_total'),
    levels:Object.entries(levels).map(([key,id])=>[key,number(id+'_level',a.percents?.[key])]),
    cycles:Object.entries(service).map(([key,id])=>[key,number(id+'_cycles',a.counters?.[key])]).filter(([,n])=>n!==null)
  }
}

// A never-pressed HA button has state "unknown" and is still usable.
export function drinks(hass,entity) {
  const states=hass?.states ?? {}
  const a=states[entity]?.attributes ?? {}
  const prefix='button.'+entity.slice(7,-6)+'brew_'
  const device=hass?.entities?.[entity]?.device_id
  const blocked=list(a.blocked_products).map(x=>String(x).toLowerCase())
  const ready=juraState(states,entity).mode==='ready' && a.brew_ready===true
  const result=[]
  for (const id of Object.keys(states)) {
    if (!id.startsWith(prefix)) continue
    const entry=hass.entities?.[id]
    if (device && entry?.device_id && device!==entry.device_id) continue
    if (entry?.platform && entry.platform!=='jura') continue
    const product=id.slice(prefix.length)
    if (!product || product==='product') continue
    const key='component.jura.entity.select.brew_product.state.'+product
    const label=hass.localize?.(key)
    const name=label && label!==key ? label :
      product.split('_').map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(' ')
    result.push({id,name,product,enabled:ready && !blocked.includes(product) && states[id].state!=='unavailable'})
  }
  return result.sort((a,b)=>a.name.localeCompare(b.name))
}

export function brewStats(hass,entity) {
  const prefix=entity.slice(0,-6)+'brew_'
  const device=hass?.entities?.[entity]?.device_id
  const rows=[]
  for(const [id,sensor] of Object.entries(hass?.states ?? {})){
    if(!id.startsWith(prefix)) continue
    const product=id.slice(prefix.length)
    const entry=hass.entities?.[id]
    if(!product || ['total','progress'].includes(product) || (device && entry?.device_id && entry.device_id!==device)) continue
    if(entry?.platform && entry.platform!=='jura') continue
    const a=sensor.attributes ?? {}
    if(a.unit_of_measurement!=='brews' && a.state_class!=='total_increasing') continue
    const count=Number(sensor.state)
    if(!valid(sensor.state) || !Number.isSafeInteger(count) || count<0) continue
    const key='component.jura.entity.select.brew_product.state.'+product
    const label=hass.localize?.(key)
    const name=label && label!==key ? label : product.replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase())
    rows.push({product,name,count})
  }
  return rows.sort((a,b)=>b.count-a.count || a.name.localeCompare(b.name))
}

// EF545 exposes some twin drinks without volume parameters of their own.
const singles=new Map([
  ['2_espresso','espresso'],['2_espressos','espresso'],['2_espressi','espresso'],
  ['2_coffee','coffee'],['2_coffees','coffee'],['2_cafe_barista','cafe_barista'],
  ['2_barista_lungo','barista_lungo']
])
export function defaultVolume(profile,config,product) {
  const params=recipeParams(profile,config.entity,product)
  const own=estimate(params,{},0,config)
  if(own) return own.total
  const base=singles.get(product)
  if(!base) return null
  const single=estimate(recipeParams(profile,config.entity,base),{},0,config)
  return single ? 2*single.total : null
}

const personKey=name=>name?.trim().toLowerCase() || ''
const drinkLists=['favorites','recipes','queue','history']
const emptyLists=()=>({people:[],recipes:[],cups:[],queue:[],history:[],favorites:[]})
export class JuraZ10 extends LitElement {
  static properties={favoriteFor:{state:true},recipeDraft:{state:true},uploading:{state:true},recipeQuery:{state:true},picking:{state:true},editingDrink:{state:true},profileName:{state:true},peopleSearch:{state:true},view:{state:true},busy:{state:true},readonly:{state:true},language:{state:true},query:{state:true},person:{state:true},drafts:{state:true},adminOnly:{state:true},capacity:{state:true},profile:{state:true},values:{state:true},custom:{state:true},hass:{attribute:false},config:{state:true},selected:{state:true},pending:{state:true},notice:{state:true},lists:{state:true},storageError:{state:true}}
  static getStubConfig(hass){
    return {entity:Object.keys(hass.states).find(id=>/^sensor\..+_status$/.test(id) &&
      (hass.entities?.[id]?.platform==='jura' || hass.states[id].attributes?.brew_ready!=null)) || 'sensor.jura_status'}
  }
  setConfig(config) {
    if (!/^sensor\.[a-z0-9_]+_status$/.test(config.entity)) throw new Error('Expected sensor.*_status')
    this.selected=''
    this.picking=false
    this.recipeDraft=null
    this.recipeQuery=''
    this.notice=''
    for(const key of ['cup_ml','milk_ml_per_s','foam_ml_per_s']) {
      if(config[key]!=null && (!Number.isFinite(config[key]) || config[key]<=0)) throw new Error(key)
    }
    if(config.cups!==undefined && (!Array.isArray(config.cups) || !config.cups.every(validCup))) throw Error('Invalid cups')
    this.cupKey=null
    this.capacity=config.cup_ml ?? 0
    this.config=config
    this.values={}
    this.custom=false
    this.profile=null
    this.source=null
    this.lists=emptyLists()
    this.generation={}
    this.revision=undefined
    this.drafts={}
    this.editingDrink=null
    this.query=''
    this.peopleSearch=''
    this.profileName=''
    this.favoriteFor=null
    this.person=''
    try{this.language=localStorage.getItem('brewhub.lang')}catch{}
    this.storageError=false
  }
  connectedCallback(){
    super.connectedCallback()
    this.timer=setInterval(()=>this.sync(),3000)
    this.sync()
  }
  disconnectedCallback(){
    clearInterval(this.timer)
    clearTimeout(this.flash)
    clearTimeout(this.noticeTimer)
    super.disconnectedCallback()
  }
  rpc(args){
    return this.hass.callWS({type:'brewhub/library',entity:this.config.entity,revision:this.revision,...args})
  }
  async sync(){
    if(!this.hass?.callWS || !this.config || this.pending || this.syncing) return
    const generation=this.generation, revision=this.revision
    this.syncing=true
    try{
      const response=await this.rpc({})
      if(generation!==this.generation || this.pending || revision!==this.revision) return
      if(response.version!=='0.1.8') throw {code:'restart'}
      if(response.data) this.lists=response.data
      this.revision=response.revision
      this.adminOnly=response.admin
      this.busy=response.busy
      this.readonly=response.readonly
      this.storageError=''
    }catch(e){
      if(generation!==this.generation) return
      this.storageError=e.code==='restart'?'restart':e.code==='denied'?'denied':e.code==='unknown_command'?'setup':'offlineSync'
      this.lists=emptyLists()
      this.revision=undefined
    }finally{this.syncing=false}
  }
  async saveLists(data,extra={},revision=this.revision){
    if(revision==null || this.readonly){this.notice='denied';return false}
    const generation=this.generation
    this.pending=true
    try{
      const result=await this.rpc({revision,data,...extra})
      if(this.generation!==generation) return false
      if(result.conflict){this.notice='conflict';return false}
      this.lists=result.data
      this.revision=result.revision
      if(extra.admin!=null) this.adminOnly=extra.admin
      this.notice=''
      return true
    }catch(e){this.notice=e.code==='denied'?'denied':'failed';return false}
    finally{this.pending=false;this.sync()}
  }
  async picture(list,order,file){
    const revision=this.revision
    try{
      const photo=file?await thumbnail(file):''
      await this.saveLists({...this.lists,[list]:this.lists[list].map(o=>o.uid===order.uid?{...o,photo}:o)}, {}, revision)
    }catch{this.notice='photoError'}
  }
  toggleCup(c){
    if(c.index!=null){
      const cups=this.lists.cups.map((item,i)=>i===c.index?{...item,hidden:!item.hidden}:item)
      return this.saveLists({...this.lists,cups})
    }
    const hidden=new Set(this.lists.hiddenPresets || [])
    if(c.hidden) hidden.delete(c.key)
    else hidden.add(c.key)
    return this.saveLists({...this.lists,hiddenPresets:[...hidden]})
  }
  async sizing(params,values,capacity,volume,t){
    const model=estimate(params,values,capacity,this.config)
    let action=sizeDecision(model,capacity,volume)
    if(action==='ask'){
      const milk=model.milkFit
      const amount=model.milkTotal ?? model.fitted
      const extra=milk?limitText(model,t)+' · '+t('milk_s')+' '+model.fit.milk_s+' s → '+milk.milk_s+' s. ':''
      const grow=await ask(this,t,{
        title:t(milk?'extraMilk':'fillCup'),
        detail:extra+model.total+' ml → ≈ '+amount+' ml · '+t('glass')+' '+capacity+' ml',
        accept:t(milk?'extraMilk':'fit'),decline:t('keepSize')
      })
      action=grow?(milk?'milk':'fit'):'keep'
    }
    return {action,model}
  }
  async selectCup(drink,capacity,key,t){
    this.capacity=capacity
    this.cupKey=key
    if(!drink || !capacity) return
    const params=recipeParams(this.profile,this.config.entity,drink.product)
    const values=this.custom?this.values:{}
    const {action,model}=await this.sizing(params,values,capacity,defaultVolume(this.profile,this.config,drink.product),t)
    if(this.selected!==drink.id || this.capacity!==capacity) return
    if(action==='fit' || action==='milk'){
      this.values={...values,...(action==='milk'?model.milkFit:model.fit)}
      this.custom=true
      this.notice='scaled'
    }else this.notice=action==='blocked'?'small':''
  }
  selectDrink(drink,t){
    this.picking=false
    this.selected=drink.id
    this.notice=''
    this.custom=false
    this.values={}
    this.selectCup(drink,this.capacity,this.cupKey,t)
  }
  async resizeOrder(order,params,ml,cupKey,t,selectedCup=null){
    const revision=this.revision
    const draft=this.drafts[order.uid] || {}
    const previous=draft.ml?adjust(order,params,this.config,draft):null
    const base={...draft,ml:0,capacity:ml,cupKey,cup:cupSnapshot(selectedCup)}
    if(previous) base.values=previous.values
    const {action,model}=await this.sizing(params,base.values || order.values,ml,order.volume,t)
    if(revision!==this.revision){this.notice='conflict';return}
    if(action==='milk') base.values={...base.values,...model.milkFit}
    else if(action!=='keep') base.ml=ml
    this.drafts={...this.drafts,[order.uid]:base}
  }
  orderEditor(order,list,params,ready,t){
    const uid=order.uid
    const draft=this.drafts[uid] || {}
    const values=ready?.values ?? order.values
    const capacity=ready?.capacity ?? order.capacity
    const model=estimate(params,values,capacity,this.config)
    const change=fields=>{
      this.drafts={...this.drafts,[uid]:{values:{...values,...fields},capacity,cup:ready?.cup ?? null,cupKey:draft.cupKey}}
    }
    const save=async()=>{
      const rows=this.lists[list].map(item=>item.uid===uid?ready:item)
      if(await this.saveLists({...this.lists,[list]:rows})){
        this.drafts={...this.drafts,[uid]:{}}
        this.editingDrink=null
      }
    }
    return html`<div class="order-editor">
      <strong>${order.name} · ${t('custom')}</strong>
      ${controls({...order,params},values,t,this.hass,(field,value)=>change({[field]:value}),uid)}
      ${glass(model,capacity,t,ml=>this.resizeOrder(order,params,ml,null,t),change)}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.editingDrink=null;this.drafts={...this.drafts,[uid]:{}}}}>${t('cancel')}</button>
        ${list!=='history'?html`<button ?disabled=${!ready || !draft.values && !draft.ml && draft.strength==null} @click=${save}>${t('save')}</button>`:''}
        <button ?disabled=${!ready || !drinks(this.hass,this.config.entity).some(d=>d.product===order.product && d.enabled)}
          @click=${()=>this.brewOrder(ready,t,list==='queue')}>☕ ${t('brew')}</button>
      </div>
    </div>`
  }
  quick(order,list,t,cups){
    const params=recipeParams(this.profile,this.config.entity,order.product)
    const strength=params.find(p=>p.field==='strength')
    const draft=this.drafts[order.uid] || {}
    const change=fields=>{this.drafts={...this.drafts,[order.uid]:fields?{...draft,...fields}:{}}}
    const value=draft.strength ?? draft.values?.strength ?? order.values.strength ?? strength?.default
    let preview
    try{preview=adjust(order,params,this.config,draft)}catch{}
    const selected=preview?.cup
    const cap=preview?.capacity || draft.capacity
    const choose=(e,c)=>{
      e.currentTarget.closest('details').open=false
      this.resizeOrder(order,params,c.ml,c.key,t,c)
    }
    return html`<div class="quick">
      ${list==='history' && params.length?html`<span class="next-brew">${t('nextBrew')}</span>`:''}
      ${strength && this.editingDrink!==order.uid?controls({params:[strength]},{strength:value},t,this.hass,
        (_,n)=>change({strength:n}),'quick-'+order.uid):''}
      ${estimate(params,draft.values || order.values,0,this.config)?html`
        <details class="cup-picker">
          <summary>${selected?.photo?html`<img src=${selected.photo} alt="">`:cupIcon(selected?.icon || 'glass')}
            ${selected?.name || t('chooseCup')}${cap?' · '+cap+' ml':''} <span>⌄</span>
          </summary>
          <div class="cup-options">
            ${cups.map(c=>html`<button class="mini" aria-pressed=${String(selected?.name===c.name && selected?.ml===c.ml)} @click=${e=>choose(e,c)}>
              ${c.photo?html`<img src=${c.photo} alt="">`:cupIcon(c.icon)} <span>${c.name} · ${c.ml} ml</span></button>`)}
            <label>${t('glass')} <input type="number" placeholder="ml" min="1" max="10000" .value=${String(cap || '')}
              @change=${e=>this.resizeOrder(order,params,e.target.validity.valid?e.target.valueAsNumber || 0:0,null,t)}></label>
          </div>
        </details>`:''}
      ${params.length?html`<button class="mini customize" aria-expanded=${String(this.editingDrink===order.uid)}
        @click=${()=>{this.editingDrink=this.editingDrink===order.uid?null:order.uid}}>✎ ${t('custom')}</button>`:''}
      ${draft.values || draft.capacity!=null || draft.ml || draft.strength!=null?html`<button class="mini" @click=${()=>change(null)}>↺ ${t('reset')}</button>
        <strong>${preview?(preview.volume==null?'':'≈ '+preview.volume+' ml'):t('small')}</strong>`:''}
    </div>`
  }
  async restore(file,t){
    const revision=this.revision
    if(!file || !await ask(this,t,{title:t('restore')+'?',detail:file.name,accept:t('restore'),icon:'↑'})) return
    try{
      const data=JSON.parse(await file.text())
      await this.saveLists(data,{},revision)
    }catch{this.notice='failed'}
  }
  settings(t){
    return html`<details .open=${!!this.view}><summary>⚙ ${t('settings')}</summary>
      <select aria-label="Language" @change=${e=>{this.language=e.target.value;localStorage.setItem('brewhub.lang',this.language)}}>
        <option value="">Home Assistant</option>
        ${Object.entries(languages).map(([code,name])=>html`<option value=${code} .selected=${this.language===code}>${name}</option>`)}
      </select>
      <label class="queue-check">
        <input type="checkbox" role="switch" .checked=${!!this.lists?.confirmQueueCup}
          ?disabled=${!this.revision || this.pending || this.readonly || this.busy}
          @change=${e=>{
            const confirmQueueCup=e.target.checked
            e.target.checked=!confirmQueueCup
            this.saveLists({...this.lists,confirmQueueCup})
          }}>
        <span>${t('confirmQueueCup')}<small>${t('sharedMachine')}</small></span>
      </label>
      ${this.hass?.user?.is_admin && this.revision?html`
        <p><label><input type="checkbox" .checked=${!!this.adminOnly} @change=${e=>{
          const admin=e.target.checked;e.target.checked=!admin;this.saveLists(this.lists,{admin})
        }}> ${t('admin')}</label></p>
        <button @click=${()=>{
          const a=document.createElement('a')
          a.href=URL.createObjectURL(new Blob([JSON.stringify(this.lists)],{type:'application/json'}))
          a.download='BrewHub-'+this.config.entity+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
        }}>↓ ${t('backup')}</button>
        <label class="drop" @dragover=${e=>e.preventDefault()} @drop=${e=>{e.preventDefault();this.restore(e.dataTransfer.files[0],t)}}>
          ↑ ${t('restore')} <input type="file" accept=".json" @change=${e=>this.restore(e.target.files[0],t)}></label>`:''}
      <pre>type: custom:brewhub-card
entity: ${this.config.entity}

type: custom:brewhub-list
entity: ${this.config.entity}
list: favorites</pre>
    </details>`
  }
  snapshot(drink){
    const params=recipeParams(this.profile,this.config.entity,drink.product)
    const custom=!!this.custom
    if(custom && !params.length) throw Error('Recipe unavailable')
    const {entity_id,product,...values}=custom ? recipeData(this.config.entity,{...drink,params},this.values) : {}
    const volume=custom ? estimate(params,values,this.capacity,this.config)?.total ?? null : defaultVolume(this.profile,this.config,drink.product)
    const lang=this.language || resolveLanguage(this.hass?.locale?.language || this.hass?.language)
    const selected=cupCatalog(this.lists,this.config.cups || [],key=>panelText(key,lang)).find(c=>c.key===this.cupKey && c.ml===this.capacity)
    return {cup:cupSnapshot(selected),person:this.person.trim(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2),product:drink.product,name:drink.name,custom,values,volume,capacity:this.capacity || 0}
  }
  async editPerson(t,original='',remove=false,forDrink=false){
    const revision=this.revision
    const name=remove?'':await ask(this,t,{
      title:t(original?'edit':'newPerson'),initial:forDrink?'':original || this.peopleSearch,
      required:true,accept:t('save'),icon:'♙'
    })
    if(name==null) return
    if(remove && !await ask(this,t,{title:t('remove')+' · '+original+'?',detail:t('unlinkPerson'),accept:t('remove'),icon:'♙'})) return
    if(revision!==this.revision){this.notice='conflict';return}
    const data={...this.lists}
    const existing=data.people.find(p=>p!==original && personKey(p)===personKey(name))
    if(name && existing){
      if(forDrink) this.person=existing
      this.profileName=name
      this.peopleSearch=''
      this.notice='duplicatePerson'
      return
    }
    data.people=original?data.people.map(p=>p===original?name:p).filter(Boolean):[...data.people,name]
    if(original){
      for(const key of drinkLists){
        data[key]=data[key].map(o=>personKey(o.person)===personKey(original)?{...o,person:name}:o)
      }
    }
    if(await this.saveLists(data,{},revision)){
      this.peopleSearch=''
      this.profileName=name
      if(forDrink || (original && personKey(this.person)===personKey(original))) this.person=name
    }
  }
  async openFavorites(name){
    this.favoriteFor=name
    this.notice=''
    await this.updateComplete
    this.renderRoot.querySelector('.favorite-picker').showModal()
  }
  favoritePicker(t,choices){
    const name=this.favoriteFor
    if(!name) return ''
    const selected=new Set(this.lists.favorites.filter(item=>personKey(item.person)===personKey(name)).map(orderKey))
    const option=order=>{
      const copy={...order,person:name}
      const saved=selected.has(orderKey(copy))
      return html`<button class="mini pick" ?disabled=${saved || this.pending} @click=${async()=>{
        if(await this.addOrder('favorites',copy)) this.favoriteFor=null
      }}>
        ${order.photo?html`<img alt="" src=${order.photo}>`:order.symbol || cup(order.product)}
        <span>${order.name}</span> ${saved?'✓':'＋'}
      </button>`
    }
    return html`<dialog class="favorite-picker" @cancel=${()=>{this.favoriteFor=null}}>
      <strong>♡ ${t('addFavorite')} · ${name}</strong>
      ${this.notice?html`<p>${t(this.notice)}</p>`:''}
      ${this.lists.recipes.length?html`<h3>${t('recipes')}</h3>
        <div class="pick-grid">${this.lists.recipes.map(option)}</div>`:''}
      <h3>${t('total')}</h3>
      <div class="pick-grid">${choices.map(d=>option({product:d.product,name:d.name,custom:false,values:{},
        volume:defaultVolume(this.profile,this.config,d.product),capacity:0}))}</div>
      <div class="order-actions"><button class="mini" @click=${()=>{this.favoriteFor=null}}>${t('cancel')}</button></div>
    </dialog>`
  }
  async nameRecipe(source,edit=false){
    try{
      this.notice=''
      this.recipeDraft={...source,edit,revision:this.revision}
      await this.updateComplete
      this.renderRoot.querySelector('dialog').showModal()
    }catch{this.notice='failed'}
  }
  recipeDialog(t){
    const d=this.recipeDraft
    if(!d) return ''
    const patch=fields=>{this.recipeDraft={...this.recipeDraft,...fields}}
    const submit=async()=>{
      if(d.revision!==this.revision){this.notice='conflict';return}
      const {edit,revision,...recipe}=d
      recipe.name=recipe.name.trim()
      const saved=edit?await this.saveLists({...this.lists,recipes:this.lists.recipes.map(r=>r.uid===recipe.uid?recipe:r)}):
        await this.addOrder('recipes',recipe)
      if(!saved) return
      this.recipeDraft=null
      this.recipeQuery=''
      this.query=''
      this.dispatchEvent(new CustomEvent('show-recipes'))
    }
    return html`<dialog @cancel=${()=>{this.recipeDraft=null}}>
      <strong>${t(d.edit?'edit':'newRecipe')} · ${d.product.replaceAll('_',' ')}</strong>
      <label>${t('cupName')} <input autofocus maxlength="100" .value=${d.name} @input=${e=>patch({name:e.target.value})}></label>
      <div class="symbols">
        ${['☕','🥛','🧊','🍫','🍯','🌰','🌿','🌙'].map(symbol=>html`
          <button class="mini" aria-pressed=${String(d.symbol===symbol && !d.photo)} @click=${()=>patch({symbol,photo:''})}>${symbol}</button>`)}
        <input aria-label="Emoji" placeholder="Emoji" maxlength="12" .value=${d.symbol || ''} @input=${e=>patch({symbol:e.target.value,photo:''})}>
      </div>
      <label>📷 ${t('photo')} <input type="file" accept="image/*" @change=${async e=>{
        const file=e.target.files[0]
        if(!file) return
        this.uploading=true
        try{
          const photo=await thumbnail(file)
          if(this.recipeDraft?.uid===d.uid) patch({photo})
        }catch{this.notice='photoError'}finally{this.uploading=false}
      }}></label>
      ${d.photo?html`<img width="96" src=${d.photo} alt="">`:''}
      ${this.notice?html`<small>${t(this.notice)}</small>`:''}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.recipeDraft=null}}>${t('cancel')}</button>
        <button class="save-recipe" ?disabled=${!d.name.trim() || this.pending || this.uploading} @click=${submit}>${t('save')}</button>
      </div>
    </dialog>`
  }
  async addOrder(list,order){
    const copy={...order,uid:Date.now().toString(36)+Math.random().toString(36).slice(2),created:Date.now()}
    const current=this.lists[list]
    if(list==='favorites' && current.some(item=>orderKey(item)===orderKey(copy))){this.notice='duplicate';return false}
    if(list!=='history' && current.length>=100){this.notice='listFull';return false}
    const next=list==='queue' ? [...current,copy] : [copy,...current]
    return this.saveLists({...this.lists,[list]:next.slice(0,100)})
  }
  removeOrder(list,uid){
    this.saveLists({...this.lists,[list]:this.lists[list].filter(order=>order.uid!==uid)})
  }
  moveOrder(uid,offset){
    const queue=[...this.lists.queue],index=queue.findIndex(order=>order.uid===uid),target=index+offset
    if(index<0 || target<0 || target>=queue.length) return
    ;[queue[index],queue[target]]=[queue[target],queue[index]]
    this.saveLists({...this.lists,queue})
  }
  async brewOrder(order,t,queued=false){
    const drink=drinks(this.hass,this.config.entity).find(item=>item.product===order.product)
    if(!drink?.enabled) return
    await this.brew(drink.id,t,order,queued)
  }
  willUpdate(changed){
    if(!changed.has('lists') || !this.config || !this.lists) return
    if(this.person && this.revision && !this.storageError){
      this.person=this.lists.people.find(p=>personKey(p)===personKey(this.person)) || ''
    }
    const keys=new Set(cupCatalog(this.lists,this.config.cups || [],k=>k).filter(c=>!c.hidden).map(c=>c.key))
    if(this.cupKey && !keys.has(this.cupKey)){
      this.capacity=0
      this.cupKey=null
    }
    for(const [uid,draft] of Object.entries(this.drafts)){
      if(draft.cupKey && !keys.has(draft.cupKey)) this.drafts[uid]={...draft,ml:0,capacity:0,cupKey:null,cup:null}
    }
  }
  updated(){
    if(this.notice && this.notice!==this.lastNotice){
      clearTimeout(this.flash)
      this.flash=setTimeout(()=>{this.notice=''},5500)
    }
    this.lastNotice=this.notice
    if(!this.hass?.callWS || !this.config) return
    const source=this.hass.connection ?? this.hass.callWS
    if(this.source===source) return
    this.source=source
    this.sync()
    this.profile=null
    this.custom=false
    this.values={}
    const entity=this.config.entity
    this.hass.callWS({type:'jura/machines'}).then(result=>{
      if(this.source===source && this.config.entity===entity) {
        const machine=result?.machines?.find(m=>m.entities?.status===entity)
        if(machine) this.profile={machines:[machine]}
      }
    }).catch(()=>{ /* Keep the saved-recipe buttons on older integrations. */ })
  }
  getCardSize(){return 10}
  async brew(id,t,order=null,queued=false) {
    if (this.pending || this.readonly || !this.revision || !this.hass?.callService) return
    const current=()=>drinks(this.hass,this.config.entity).find(d=>d.id===id && d.enabled)
    const drink=current()
    if(!drink) return
    let prepared
    try {prepared=order ?? this.snapshot(drink)} catch {this.notice='failed';return}
    const params=recipeParams(this.profile,this.config.entity,drink.product)
    const capacity=prepared.capacity
    const model=estimate(params,prepared.values,capacity,this.config)
    const volume=model?.total ?? defaultVolume(this.profile,this.config,drink.product) ?? prepared.volume
    if(capacity && volume>capacity){
      if(!model?.fit){this.notice='small';return}
      prepared=adjust(prepared,params,this.config,{ml:capacity})
    }
    const {custom,values}=prepared
    const total=estimate(params,values,capacity,this.config)?.total ?? volume
    const revision=this.revision
    const description=[prepared.name===drink.name?'':drink.name,prepared.person,
      total?'≈ '+total+' ml':''].filter(Boolean).join(' · ')
    const checkCup=queued && this.lists.confirmQueueCup
    const vessel=prepared.cup
    const detail=html`
      ${checkCup?html`<span class="cup-preview">
        ${vessel?.photo?html`<img src=${vessel.photo} alt="">`:cupIcon(vessel?.icon || 'mug')}
        <strong>${vessel?vessel.name+' · '+vessel.ml+' ml':t('suitableCup')}</strong>
      </span><strong style="display:block">${prepared.name}</strong>`:''}
      ${description}${values.strength!=null?strengthSummary(values.strength,t):''}`
    if(!await ask(this,t,{
      title:checkCup?t('cupReady'):t('confirm')+' '+prepared.name+'?',
      detail,accept:t(checkCup?'cupYes':'brew')
    }) || !current()) return
    if(revision!==this.revision){this.notice='conflict';return}
    clearTimeout(this.noticeTimer)
    this.pending=true
    this.notice=''
    let lease,sent=false
    const generation=this.generation
    try {
      const result=await this.rpc({reserve:drink.product})
      if(!result.lease){this.notice='conflict';return}
      lease=result.lease
      if(this.generation!==generation || !current()) return
      if(custom) {
        if(!params.length) throw Error('Recipe unavailable')
        const payload=recipeData(this.config.entity,{...drink,params},values)
        await this.hass.callService('jura','brew',payload)
      } else {
        await this.hass.callService('button','press',{entity_id:id})
      }
      sent=true
      if(this.generation!==generation) return
      const copy={...prepared,created:Date.now(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2)}
      const queue=this.lists.queue.filter(o=>!queued || o.uid!==prepared.uid)
      const data={...this.lists,queue,history:[copy,...this.lists.history].slice(0,100)}
      if(!await this.saveLists(data,{release:lease})){this.notice='unsaved';return}
      lease=null
      if(order){
        this.editingDrink=null
        this.drafts={...this.drafts,[order.uid]:{}}
      }
      this.notice='sent'
      clearTimeout(this.noticeTimer)
      this.noticeTimer=setTimeout(()=>{if (this.notice==='sent') this.notice=''},3000)
      if(!order){
        this.selected=''
        this.values={}
        this.custom=false
      }
      return true
    } catch(e) {
      this.notice=sent?'unsaved':e.code==='denied'?'denied':'failed'
    } finally {
      if(lease && this.generation===generation) await this.rpc({release:lease}).catch(()=>{})
      this.pending=false
    }
  }
  render(){
    if (!this.config) return
    const lang=this.language || resolveLanguage(this.hass?.locale?.language || this.hass?.language)
    const t=key=>extra(key,lang) ?? translate('jura_'+(key==='energy_safe'?'energy_save':key),lang)
    if(this.storageError==='denied') return html`<ha-card role="alert">${t('denied')}</ha-card>`
    const data=juraState(this.hass?.states,this.config.entity)
    const choices=drinks(this.hass,this.config.entity)
    const stats=brewStats(this.hass,this.config.entity)
    const chosen=choices.find(d=>d.id===this.selected)
    if(chosen) chosen.params=recipeParams(this.profile,this.config.entity,chosen.product)
    const model=this.custom && chosen ? estimate(chosen.params,this.values,this.capacity,this.config) : null
    const preview=chosen && !this.custom ? defaultVolume(this.profile,this.config,chosen.product) : null
    const sizingModel=model || (chosen && this.capacity?estimate(chosen.params,{},this.capacity,this.config):null)
    const overflow=!!chosen && !!this.capacity && (model?.total ?? preview)>this.capacity
    const blockedSize=overflow && !estimate(chosen.params,this.custom?this.values:{},this.capacity,this.config)?.fit
    const single=blockedSize && choices.find(d=>d.product===singles.get(chosen.product))
    const lists=this.lists ?? emptyLists(),next=lists.queue[0]
    const catalog=cupCatalog(lists,this.config.cups || [],t)
    const visibleCups=catalog.filter(c=>!c.hidden)
    const peopleView=this.view==='people'
    const people=new Map()
    if(peopleView){
      for(const name of lists.people){
        const key=personKey(name)
        if(key.includes(personKey(this.peopleSearch))) people.set(key,{name,favorites:0})
      }
      for(const order of lists.favorites){
        const item=people.get(personKey(order.person))
        if(item) item.favorites++
      }
    }
    const names=[...people.values()].sort((a,b)=>a.name.localeCompare(b.name,lang))
    const active=people.get(personKey(this.profileName)) ?? names[0]
    const include=order=>this.view==='recipes'?
      [order.name,order.product,order.person || ''].some(text=>personKey(text).includes(personKey(this.recipeQuery))):peopleView?personKey(order.person)===personKey(active?.name):matches(order,this.query)
    const chooseFor=name=>{
      if(!name?.trim() || name.trim().length>80) return
      this.person=name.trim()
      this.profileName=this.person
      this.dispatchEvent(new CustomEvent('choose-drink'))
    }
    const available=order=>choices.some(item=>item.product===order.product && item.enabled)
    const volume=order=>html`<span class="order-volume">${cup(order.product)}${order.volume==null?'—':`≈ ${order.volume} ml`}</span>`
    const add=(list,order)=>{try {return this.addOrder(list,order)} catch {this.notice='failed';return false}}
    const listRows=(list,items)=>items.length ? items.map((order,index)=>{
      if(!include(order)) return ''
      const params=recipeParams(this.profile,this.config.entity,order.product)
      let ready
      try{ready=adjust(order,params,this.config,this.drafts[order.uid])}catch{}
      const image=order.photo || order.cup?.photo
      const who=()=>ask(this,t,{title:t('person'),detail:order.name,people:lists.people,initial:order.person || '',accept:t('save'),icon:'♙'})
      return html`<div class="order-row">
      <div class="line">
        <label class="picture" ?inert=${this.readonly} title=${t('photo')}>
          ${image?html`<img src=${image} alt=${order.photo?order.name:order.cup.name}>`:order.symbol || cup(order.product)}
          ${this.readonly?'':html`<span class="photo-badge" aria-hidden="true">＋</span>`}
          <input type="file" aria-label=${t('photo')} accept="image/*" @change=${e=>{
            if(e.target.files[0]) this.picture(list,order,e.target.files[0]);e.target.value=''
          }}>
        </label>
        <div class="order-info">
          <strong>${order.name}</strong>
          <div class="order-meta">
            ${order.volume!=null?html`<b>≈ ${order.volume} ml</b>`:''}
            <span>${t(order.custom?'customRecipe':'savedRecipe')}</span>
            ${list==='recipes'?html`<span>${choices.find(d=>d.product===order.product)?.name || order.product}</span>`:''}
          </div>
          ${list==='history'?html`<small>${new Date(order.created).toLocaleString(lang,{dateStyle:'medium',timeStyle:'short'})}</small>`:''}
        </div>
        <button class="mini order-person" title=${t('person')} ?disabled=${this.readonly} @click=${async()=>{
          const revision=this.revision
          const person=await who()
          if(person==null || person.length>80) return
          this.saveLists({...lists,[list]:items.map(o=>o===order?{...o,person:person.trim()}:o)}, {}, revision)
        }}>${order.person || t('person')} ✎</button>
      </div>
      ${this.readonly?'':this.quick(order,list,t,visibleCups)}
      <div class="order-actions order-tools" ?hidden=${this.readonly}><div class="secondary-actions">
        ${list==='recipes'?html`<button class="mini recipe-name" title=${t('edit')} @click=${()=>this.nameRecipe(order,true)}>${t('edit')}</button>`:''}
        <button class="mini save-as" title=${t('saveRecipe')} aria-label=${t('saveRecipe')} ?disabled=${!ready} @click=${()=>this.nameRecipe(ready)}>${t('saveRecipe')}</button>
        ${order.photo?html`<button class="mini" @click=${()=>this.picture(list,order,null)}>${t('removePhoto')}</button>`:''}
        ${list==='queue'?html`
          <button class="mini" title=${t('moveUp')} ?disabled=${!index} @click=${()=>this.moveOrder(order.uid,-1)}>↑</button>
          <button class="mini" title=${t('moveDown')} ?disabled=${index===items.length-1} @click=${()=>this.moveOrder(order.uid,1)}>↓</button>`:''}
        ${list!=='favorites'?html`<button class="mini" title=${t('addFavorite')} ?disabled=${!ready} @click=${()=>add('favorites',ready)}>♡ ${t('addFavorite')}</button>`:''}
        <button class="mini" title=${t('remove')} @click=${async()=>{
          if(list==='recipes' && !await ask(this,t,{title:t('remove')+' · '+order.name+'?',accept:t('remove'),icon:'📖'})) return
          this.removeOrder(list,order.uid)
        }}>${t('remove')}</button>
        </div><div class="repeat-actions">
          <button class="mini enqueue" ?disabled=${!ready || this.pending} @click=${async()=>{
            if(await add('queue',ready)) this.notice='queued'
          }}>＋ ${t('queueAdd')}</button>
          <button class="brew-again" ?disabled=${!ready || !available(order) || this.pending || this.busy || this.readonly} @click=${()=>this.brewOrder(ready,t,list==='queue')}>☕ ${t('brew')}</button>
        </div>
      </div>
      ${!this.readonly && this.editingDrink===order.uid && params.length?this.orderEditor(order,list,params,ready,t):''}
      </div>`
    }):html`<p class="empty-list">${t('emptyList')}</p>`
    const compact=this.localName==='brewhub-list'
    const panel=this.hasAttribute('panel')
    const view=panel?this.view:null
    const menu=!panel || view==='total'
    const listView=['recipes','people','queue','favorites','history'].includes(view)
    const show=key=>peopleView?!!active:panel?key===view:!compact || !this.config.list || this.config.list===key
    return html`<ha-card>
      ${this.storageError && !panel?html`<p role="alert">${t(this.storageError)}</p>`:''}
      ${this.readonly?html`<p role="alert">${t('denied')}</p>`:''}
      <div class="feedback" role="status">${this.notice?t(this.notice):''}</div>
      ${this.recipeDialog(t)}
      ${this.favoritePicker(t,choices)}
      <div class="workspace" ?inert=${!this.revision || this.pending || this.busy}>
      <div class="machine-box" ?hidden=${!menu}><header>
        <div><strong>${this.config.title || 'Jura '+(data.model ?? 'Z10')}</strong>
          <div class=${data.mode} role="status">● ${t(data.mode)} ${data.progress}</div>
        </div>
        ${data.total!=null ? html`<aside><strong>${data.total.toLocaleString(lang)}</strong>${t('total')}</aside>` : ''}
      </header>
      <div ?hidden=${compact}>${juraArt(data.mode,data.progress)}
      ${next && !this.readonly && this.drafts[next.uid]?.capacity==null && !this.drafts[next.uid]?.values && !this.drafts[next.uid]?.ml && this.drafts[next.uid]?.strength==null ? html`<div class="next-order"><div><small>${t('nextDrink')}</small><strong>${next.name} ${next.person?'· '+next.person:''}</strong>${volume(next)}<small>${t(next.custom?'customRecipe':'savedRecipe')}</small></div>
        <button ?disabled=${!available(next) || this.pending || !this.hass?.callService} @click=${()=>this.brewOrder(next,t,true)}><ha-icon icon="mdi:coffee"></ha-icon>${t('brewNext')}</button></div>`:''}
      </div></div>
      <div class="catalog" data-view=${view || ''} ?hidden=${compact || (!menu && view!=='cups')}>
      ${chosen && !this.picking && !compact && menu?html`
        <div class="chosen-drink">
          ${cup(chosen.product)}<strong>${chosen.name}</strong>
          <button class="mini change-drink" @click=${async()=>{
            this.picking=true
            await this.updateComplete
            this.renderRoot.querySelector('.drinks [aria-pressed=true]')?.focus({preventScroll:true})
          }}>↻ ${t('changeDrink')}</button>
        </div>`:''}
      ${panel && menu && (!chosen || this.picking)?html`<h2>${t('drink')}</h2>`:''}
      ${choices.length && !this.readonly ? html`
        ${!chosen || this.picking?html`<div class="drinks" role="group" aria-label=${t('drink')}>
          ${choices.map(d=>html`<button aria-pressed=${String(d===chosen)} ?disabled=${this.pending}
            @click=${()=>{
              if(d===chosen){this.picking=false;return}
              this.selectDrink(d,t)
            }}>${cup(d.product)}${d.name}</button>`)}
        </div>`:''}
        ${chosen && !this.custom ? html`<div class="preview" role="status">
          <div class="row">${chosen.name}<b>${preview==null?'—':'≈ '+preview+' ml'}</b></div>
          <small>${preview==null?t('noVolume'):t('defaults')}</small>
          ${preview!=null && this.capacity ? html`<div class=${preview>this.capacity?'warn':''}>
            ${preview>this.capacity?t('overflow'):t('room')} ≈ ${Math.abs(preview-this.capacity)} ml</div>`:''}
        </div>` : ''}
        ${chosen?.params.length ? html`
          <button class="recipe mini" aria-expanded=${String(this.custom)} ?disabled=${this.pending}
            @click=${()=>{this.custom=!this.custom;this.notice=''}}>✎ ${t('custom')} ${this.custom?'▴':'▾'}</button>
          ${this.custom ? controls(chosen,this.values,t,this.hass,(field,value)=>{
            this.values={...this.values,[field]:value}
          }) : ''}

        ` : chosen?html`<small class="no-profile">${t('noParams')}</small>`:''}
        ${blockedSize?html`<section class="size-warning">${t('small')}
          ${single?html`<button @click=${()=>this.selectDrink(single,t)}>${t('single')} · ${single.name}</button>`:''}
        </section>`:''}
        <details class="cups" .open=${view==='cups' || !!model}><summary>${t('cups')}${this.capacity?' · '+this.capacity+' ml':''}</summary>
          <brewhub-jura-cups .saved=${lists.cups} .revision=${this.revision} .save=${(cups,revision)=>this.saveLists({...lists,cups},{},revision)} .catalog=${catalog}
            .manage=${view==='cups'} .selected=${this.cupKey} .toggle=${c=>this.toggleCup(c)}
            .capacity=${this.capacity} .t=${t} @resize-cup=${e=>{this.selectCup(chosen,e.detail.ml,e.detail.key,t)}}></brewhub-jura-cups>

        </details>
        ${glass(model,this.capacity,t,n=>this.selectCup(chosen,n || 0,null,t),fit=>{this.values={...this.values,...fit}})}
        ${!model && sizingModel?.limit?html`<small class="dose-limit">${limitText(sizingModel,t)}</small>`:''}
        ${!model && sizingModel?.milkFit?html`<button class="milk-fit" @click=${()=>{
          this.custom=true
          this.values={...sizingModel.milkFit}
        }}>${t('extraMilk')} · ≈ ${sizingModel.milkTotal} ml</button>`:''}
        <div class="person-field">
          <label for="brew-person">${t('person')}</label>
          <select id="brew-person" @change=${e=>{this.person=e.target.value}}>
            <option value="" .selected=${!this.person}>${t('noPerson')}</option>
            ${[...lists.people].sort((a,b)=>a.localeCompare(b,lang)).map(name=>html`
              <option value=${name} .selected=${this.person===name}>${name}</option>`)}
          </select>
          <button class="mini add-person" @click=${()=>this.editPerson(t,'',false,true)}>＋ ${t('newPerson')}</button>
        </div>
        <div class="row brew-actions"><span>${chosen?.name ?? t('drink')}
          ${chosen && !chosen.enabled ? ' · '+t('blocked') : ''}</span>
          <button class="start" ?disabled=${!chosen?.enabled || blockedSize || this.pending || !this.hass?.callService}
            @click=${()=>this.brew(chosen.id,t)}><ha-icon icon="mdi:coffee"></ha-icon> ${t('brew')}</button>
          <button ?disabled=${!chosen || blockedSize || this.pending} @click=${async()=>{try {if(await add('queue',this.snapshot(chosen))) this.notice='queued'} catch {this.notice='failed'}}}><ha-icon icon="mdi:playlist-plus"></ha-icon>${t('queueAdd')}</button>
          <button ?disabled=${!chosen || blockedSize} @click=${()=>{try{add('favorites',this.snapshot(chosen))}catch{this.notice='failed'}}}>♡ ${t('addFavorite')}</button>
          <button class="create-recipe" ?disabled=${!chosen || blockedSize} @click=${()=>{
            try{this.nameRecipe(this.snapshot(chosen))}catch{this.notice='failed'}
          }}>📖 ${t('saveRecipe')}</button>
        </div>` : this.readonly?'':html`<small>${t('missing')}</small>`}
      </div>
      <div class="order-lists" ?hidden=${panel && !listView}>
        <datalist id="people">${lists.people.map(name=>html`<option value=${name}></option>`)}</datalist>
        ${view==='recipes'?html`
          <div class="people-tools">
            <input type="search" placeholder=${t('recipeSearch')} .value=${this.recipeQuery} @input=${e=>{this.recipeQuery=e.target.value}}>
            <button class="new-recipe" @click=${()=>{
              this.selected='';this.values={};this.custom=false;this.person=''
              this.dispatchEvent(new CustomEvent('choose-drink'))
            }}>＋ ${t('newRecipe')}</button>
          </div>
          <p>${t('recipeHint')}</p>
        `:peopleView?html`
          <div class="people-tools">
            <input type="search" placeholder=${t('search')} .value=${this.peopleSearch}
              @input=${e=>{this.peopleSearch=e.target.value}}>
            <button @click=${()=>this.editPerson(t)}>＋ ${t('newPerson')}</button>
          </div>
          <div class="profiles">${names.map(item=>html`
            <button aria-pressed=${String(item===active)} @click=${()=>{this.profileName=item.name}}>
              <span>${item.name[0].toUpperCase()}</span>${item.name} · ♡ ${item.favorites}
            </button>`)}</div>
          ${active?html`<div class="people-tools"><strong>${active.name}</strong>
            <div class="order-actions">
            <button class="mini edit-person" @click=${()=>this.editPerson(t,active.name)}>✎ ${t('edit')}</button>
            <button class="mini remove-person" @click=${()=>this.editPerson(t,active.name,true)}>× ${t('remove')}</button>
            <button class="add-person-favorite" @click=${()=>this.openFavorites(active.name)}>♡ ${t('addFavorite')}</button>
            <button class="choose-for" @click=${()=>chooseFor(active.name)}>＋ ${t('drink')}</button></div></div>`:html`<p>${t('personHint')}</p>`}
        `:html`<input type="search" list="people"  placeholder=${t('search')} .value=${this.query} @input=${e=>{this.query=e.target.value}}>`}
        ${(peopleView?['favorites','queue','history']:['queue','favorites','history','recipes']).filter(show).map(key=>html`
          <details .open=${panel || compact || !!this.query.trim()}><summary>${({queue:'☰',favorites:'♡',history:'↶',recipes:'📖'})[key]} ${t(key)} (${lists[key].filter(include).length})</summary>
          ${key==='history'?html`<small class="history-hint">${t('historyHint')}</small>`:''}${lists[key].some(include)?listRows(key,lists[key]):html`<p>${t('emptyList')}</p>`}</details>`)}
      </div></div>
      <div class="diagnostics" ?hidden=${compact || !menu}>
      ${choices.length && !choices.some(d=>/cold_?brew/.test(d.product)) ? html`
        <details><summary>❄ Cold Brew</summary><p>${t('coldHint')}</p></details>`:''}

      ${data.alerts.length ? html`<section>${data.alerts.map(key=>html`<div>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(key)==='jura_'+key ? key.replaceAll('_',' ') : t(key)}
      </div>`)}</section>` : ''}
      ${data.levels?.map(([key,value])=>html`<div class="row">
        ${t(key)}<progress max="100" .value=${value ?? 0} aria-label=${t(key)} ?hidden=${value===null}></progress>
        <b>${value===null?'—':value+'%'}</b></div>`)}
      <details class="stats"><summary>${t('stats')}</summary>
        ${data.total!=null ? html`<div class="row">${t('total')}<b>${data.total.toLocaleString(lang)}</b></div>`:''}
        ${stats.length ? stats.map(({product,name,count})=>html`<div class="stat">
          ${cup(product)}<div><div class="row">${name}<b>${count.toLocaleString(lang)}</b></div>
          <progress aria-label=${name} max=${stats[0].count || 1} .value=${count}></progress></div>
        </div>`) : html`<p>${t('noStats')}</p>`}
      </details>
      ${data.cycles?.length ? html`<details><summary>${t('cycles')}</summary>
        ${data.cycles.map(([key,n])=>html`<div class="row">${t(key)}<b>${n.toLocaleString(lang)}</b></div>`)}
      </details>` : ''}
    </div>
    ${compact || (panel && view!=='settings')?'':this.settings(t)}
    </ha-card>`
  }
  static styles=[modalStyles,machineStyles,recipeStyles,glassStyles,css`
    ha-card{display:block;padding:18px;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color,#302823);border-radius:var(--ha-card-border-radius,16px);font:14px/1.5 system-ui;overflow-wrap:anywhere}
    select,button{padding:10px;border-radius:10px;font:inherit;border:1px solid var(--divider-color,#8886)}
    select{min-width:0;flex:1;background:var(--card-background-color,#fff);color:inherit}
    button{background:#804721;color:white;cursor:pointer;font-weight:600}
    button ha-icon{--mdc-icon-size:18px}
    button:disabled{opacity:.5;cursor:default}
    header,.row{display:flex;align-items:center;gap:12px}
    strong{display:block;font-size:18px}
    aside,b{margin-left:auto;text-align:right;font-variant-numeric:tabular-nums}
    .ready{color:var(--success-color,#16835d)}
    .busy{color:var(--primary-color,#2974ab)}
    section{margin-top:14px;padding:10px 12px;background:#e998171a;border-radius:10px;line-height:1.9}
    section ha-icon{--mdc-icon-size:18px;color:var(--warning-color,#bb7313);margin-right:5px}
    .row{margin-top:10px}
    progress{flex:1;min-width:24px;width:0;height:10px;accent-color:#b67d45}
    b{min-width:42px}
    details{border-top:1px solid var(--divider-color,#8883);margin-top:14px;padding-top:10px}
    .preview{padding:9px 12px;border-radius:10px;background:#b8814414}
    .preview .row{margin:0;font-size:16px}
    .stat{display:flex;align-items:center;gap:8px;margin-top:8px}
    .stat svg{width:38px;flex-shrink:0}
    .stat>div{flex:1}
    .stat .row{margin:0}
    .stat progress{display:block;width:100%}
    .cups{margin-bottom:10px}
    .next-order{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0;padding:12px;border:1px solid #b67d45;border-radius:8px;background:#b8814414}
    .next-order small{display:block;color:var(--secondary-text-color,#777)}
    .next-order strong{font-size:16px}
    .next-order button,.brew-actions button{display:inline-flex;align-items:center;justify-content:center;gap:5px}
    .person-field{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:18px 0}
    .person-field select{min-width:min(140px,100%);flex:1;max-width:320px}
    .person-field label{font-weight:600}
    .person-field .add-person{padding:10px 14px;color:var(--coffee,inherit);font-weight:600}
    .glass{margin-block:16px}
    .brew-actions{flex-wrap:wrap;gap:10px}
    .brew-actions button{margin:0;flex:1 1 136px}
    .brew-actions span{flex-basis:100%}
    .strength,.temperature{margin-block:16px}
    .order-actions{row-gap:10px}
    .order-lists summary{display:flex;align-items:center;gap:5px;font-weight:600}
    .order-lists summary ha-icon,.order-volume ha-icon{--mdc-icon-size:19px}
    .order-volume svg{width:30px;height:24px;flex:none}
    ha-icon:not(:defined){display:inline-flex;align-items:center;justify-content:center;min-width:18px;font-size:16px;line-height:1}
    ha-icon[icon="mdi:coffee"]:not(:defined)::before{content:'☕'}
    ha-icon[icon="mdi:playlist-plus"]:not(:defined)::before{content:'+'}
    ha-icon[icon="mdi:playlist-play"]:not(:defined)::before{content:'☰'}
    ha-icon[icon="mdi:heart-outline"]:not(:defined)::before,ha-icon[icon="mdi:heart-plus-outline"]:not(:defined)::before{content:'♡'}
    ha-icon[icon="mdi:history"]:not(:defined)::before{content:'↶'}
    ha-icon[icon="mdi:arrow-up"]:not(:defined)::before{content:'↑'}
    ha-icon[icon="mdi:arrow-down"]:not(:defined)::before{content:'↓'}
    ha-icon[icon="mdi:delete-outline"]:not(:defined)::before{content:'×'}
    .order-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-bottom:1px solid var(--divider-color,#8883)}
    .order-info{min-width:0}.order-info strong{font-size:14px}.order-info small{display:block;color:var(--secondary-text-color,#777)}
    .order-volume{display:inline-flex;align-items:center;gap:4px;font-variant-numeric:tabular-nums}
    .order-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:3px}
    .order-actions .icon-action{display:grid;place-items:center;min-width:36px;height:36px;padding:6px;border-radius:6px;background:transparent;color:inherit}
    .empty-list{color:var(--secondary-text-color,#777);font-size:13px}
    @media(max-width:360px){.next-order{align-items:flex-start;flex-direction:column}.order-row{align-items:flex-start;flex-direction:column}}
    .line,.quick{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%}
    .order-row{flex-direction:column;align-items:stretch;padding:14px 0}
    .order-info{flex:1}
    .order-actions{gap:6px}
    .mini,.quick select,input,.picture{color:inherit;background:#be8b5210;border:1px solid #aa805644;border-radius:10px;padding:8px;font:inherit;max-width:100%;box-sizing:border-box}
    .mini[aria-pressed=true]{border-color:#b67d45;background:#be8b5233}
    .quick input{width:80px}
    dialog{border:1px solid var(--divider-color,#aaa);border-radius:16px;padding:22px;max-width:min(420px,80vw);color:inherit;background:var(--card-background-color,#fff)}
    dialog::backdrop{background:#21160f70}
    dialog label,dialog label input{display:block;width:100%;margin:12px 0}
    dialog.favorite-picker{width:min(580px,86vw);max-width:86vw;max-height:80vh;box-sizing:border-box}
    .pick-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;margin-bottom:20px}
    .pick-grid .pick{display:flex;align-items:center;text-align:left;gap:8px;min-height:60px}
    .pick span{flex:1;min-width:0;overflow-wrap:anywhere}
    .pick img,.pick svg{width:38px;height:38px;border-radius:8px}
    .symbols{display:flex;gap:6px;flex-wrap:wrap}
    .symbols input{width:90px}
    .picture{overflow-wrap:anywhere}
    .brew-actions span:empty{display:none}
    .dose-limit{display:block;color:var(--coffee,#a4642a);font-weight:600;margin:10px 0}
    .milk-fit{display:block;margin:12px 0;width:100%}
    .size-warning button{display:block;margin-top:12px}
    .chosen-drink{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 12px}
    .chosen-drink strong{flex:1;min-width:80px}
    .chosen-drink .change-drink{margin-left:auto;font-weight:600;cursor:pointer}
    .order-editor{grid-column:1/-1;width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid var(--divider-color,#8885);border-radius:12px}
    .order-editor .order-actions{margin-top:12px}
    .recipe.mini,.customize{background:var(--active,#b67d4520);font-weight:600;justify-content:center}
    .recipe.mini{width:100%;padding:12px}
    .no-profile{display:block;margin:10px 0}
    .quick svg{vertical-align:middle;width:28px;height:28px}
    .quick img{width:32px;height:32px;vertical-align:middle;border-radius:7px}
    .picture{position:relative;display:grid;place-items:center;width:60px;height:60px;overflow:hidden;padding:0;font-size:22px}
    .picture img{width:100%;height:100%}
    .picture input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%;height:100%}
    .drop{display:block;border:1px dashed;padding:14px;margin:12px 0}
    .feedback:not(:empty),[role=alert]{padding:10px;background:#d69e4133;border-radius:10px}
    pre{white-space:pre-wrap}
    [hidden]{display:none!important}
    .order-lists{margin-top:16px}
    input[type=search]{width:100%;padding:11px 14px}
    .feedback:not(:empty){position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:var(--card-background-color,#fff);z-index:5;box-shadow:0 4px 18px #0003;pointer-events:none}
    :host([panel]) ha-card{
      display:grid;grid-template-columns:minmax(275px,29%) minmax(0,1fr);
      grid-template-rows:auto auto 1fr;gap:16px;align-items:start;background:none;padding:0;font:1rem/1.5 system-ui
    }
    :host([panel]) .workspace{display:contents}
    :host([panel]) :is(.machine-box,.catalog,.diagnostics,.order-lists,ha-card>details){
      background:var(--paper);border:1px solid var(--line);border-radius:14px;
      padding:clamp(16px,1.7vw,24px);min-width:0;margin:0
    }
    :host([panel]) .machine-box{grid-column:1;grid-row:1}
    :host([panel]) .diagnostics{grid-column:1;grid-row:2}
    :host([panel]) .catalog{grid-column:2;grid-row:1/4}
    :host([panel]) :is(.order-lists,ha-card>details,.catalog[data-view=cups],[role=alert]){grid-column:1/-1;grid-row:auto}
    :host([panel]) .catalog[data-view=cups]>:not(.cups){display:none}
    :host([panel]) .catalog[data-view=cups] .cups{margin:0;border:0;padding:0}
    :host([panel]) h2,:host([panel]) ha-card>details>summary,:host([panel]) .order-lists summary,
    :host([panel]) .catalog[data-view=cups] summary{font-size:1.16rem;font-weight:700;margin:0 0 14px}
    :host([panel]) .drinks{max-height:none;overflow:visible;grid-template-columns:repeat(auto-fill,minmax(min(108px,100%),1fr));gap:10px;grid-auto-rows:minmax(112px,auto)}
    :host([panel]) .drinks button{font-size:.92rem;padding:10px 6px;background:var(--bg);border-color:var(--line);overflow:visible}
    :host([panel]) .drinks button:is(:hover,[aria-pressed=true]){background:var(--active);border-color:var(--coffee);box-shadow:none}
    :host([panel]) button:not(.mini):not(.dismiss):not(.drinks button):not(.profiles button):not(:disabled){background:var(--accent);color:light-dark(#fff,#321c0f)}
    :host([panel]) .next-order small{color:var(--soft)}
    :host([panel]) .next-order{flex-wrap:wrap;background:var(--active);border-color:var(--line);margin-bottom:0}
    :host([panel]) .next-order button{width:100%}
    :host([panel]) .brew-actions button:disabled{background:var(--active);color:var(--soft);opacity:1}
    :host([panel]) .brew-actions{margin-top:18px;gap:10px}
    :host([panel]) .diagnostics details:first-child{margin-top:0;border:0;padding:0}
    :host([panel]) .order-lists input[type=search]{max-width:440px}
    .people-tools,.profiles{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
    .people-tools{justify-content:space-between}
    .profiles{margin:20px 0}
    :host([panel]) .profiles button[aria-pressed]{display:flex;align-items:center;gap:10px;background:var(--bg);color:var(--ink);padding:10px 16px}
    :host([panel]) .profiles button[aria-pressed=true]{background:var(--active);border-color:var(--coffee)}
    .profiles span{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--coffee);color:var(--paper)}
    :host([panel]) :focus-visible{outline:2px solid var(--coffee);outline-offset:3px}
    :host([panel]) .feedback:empty{display:none}
    .order-row{margin-top:14px;padding:16px;border:1px solid var(--divider-color,#9994);border-radius:14px;gap:16px}
    .order-info strong{font-size:17px;line-height:1.3}
    .order-info small,.history-hint{color:var(--secondary-text-color,#777)}
    .history-hint{display:block;line-height:1.5;margin:6px 0 16px}
    .order-meta{display:flex;align-items:center;gap:4px 10px;flex-wrap:wrap;font-size:13px;margin:4px 0}
    .order-meta b{margin:0;text-align:left;color:var(--coffee,inherit)}
    .order-meta span{color:var(--secondary-text-color,#777)}
    .picture{flex:none;width:68px;height:68px;border-radius:12px}
    .picture img{object-fit:cover}
    .photo-badge{position:absolute;bottom:2px;right:2px;color:var(--on-accent,#fff);background:var(--accent,#804721);border-radius:50%;font:600 14px/19px system-ui;width:19px;text-align:center;pointer-events:none}
    .picture:focus-within{outline:2px solid currentColor}
    .line{gap:12px}
    .order-person{font-size:13px;font-weight:600;background:var(--active,#b67d4520);color:var(--coffee,inherit);padding:7px 11px}
    .quick{gap:10px 14px;min-width:0}
    .queue-check{display:flex;align-items:center;gap:12px;margin:18px 0;padding:14px;border:1px solid var(--divider-color,#9995);border-radius:12px;cursor:pointer}
    .queue-check input{width:20px;height:20px;flex:none;accent-color:var(--coffee,#804721)}
    .queue-check small{display:block;margin-top:4px;color:var(--secondary-text-color,#777)}
    .cup-preview{display:grid;justify-items:center;gap:10px;text-align:center;background:var(--active,#b67d4515);border-radius:14px;margin-bottom:16px;padding:14px}
    .cup-preview img,.cup-preview svg{width:min(164px,45vw,26vh);height:min(164px,45vw,26vh);object-fit:contain;border-radius:12px}
    .cup-preview strong{font-size:17px}
    .next-brew{font-size:13px;font-weight:600;color:var(--secondary-text-color,#777)}
    .quick:empty{display:none}
    .cup-options label{display:flex;align-items:center;gap:8px;font-size:14px}
    .quick .strength{display:flex;align-items:center;gap:8px;margin:0;font-size:14px;max-width:100%;flex-wrap:wrap}
    .quick .beans{flex:1 1 240px;min-width:0}
    .quick .bean svg{width:20px}
    .repeat-actions{display:flex;flex-wrap:wrap;gap:10px;flex:auto;align-items:center}
    .repeat-actions .enqueue{min-height:44px;flex:1;font-weight:650}
    .quick .customize{font-size:13px;padding:9px 12px}
    .quick .cup-picker{margin:0;padding:0;border:0;min-width:0;max-width:100%}
    :host([panel]) .order-lists .cup-picker summary,.cup-picker summary{
      margin:0;padding:6px 11px;display:flex;align-items:center;gap:8px;border:1px solid var(--divider-color,#9995);
      border-radius:10px;font-size:14px;line-height:1.35;font-weight:500;list-style:none
    }
    .cup-picker summary::-webkit-details-marker{display:none}
    .cup-picker summary span{margin-left:auto}
    .cup-picker summary svg,.cup-picker summary img{height:26px;width:26px;flex:none}
    .cup-picker[open]{flex-basis:100%}
    .cup-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(158px,100%),1fr));gap:8px;margin-top:10px}
    .cup-options .mini{display:flex;align-items:center;gap:8px;font-size:13px;text-align:left}
    .cup-options img,.cup-options svg{flex:none}
    .cup-options label{grid-column:1/-1;flex-wrap:wrap;padding-top:4px}
    .order-tools{align-items:center;justify-content:space-between;gap:12px}
    .secondary-actions{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap}
    .secondary-actions .mini{background:none;border-color:transparent;padding:5px 6px;font-size:13px;font-weight:550;color:var(--coffee,inherit)}
    .secondary-actions .mini:hover{background:var(--active,#b67d4520)}
    .secondary-actions .mini:last-child{color:var(--danger,#b14b37)}
    .brew-again{min-height:44px;flex:1;white-space:nowrap}
    @media(min-width:951px){
      :host([panel]) .order-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:16px 22px;padding:20px}
      :host([panel]) .order-tools{display:contents}
      :host([panel]) .order-row>.line{grid-column:1;grid-row:1;gap:16px;justify-content:flex-start}
      :host([panel]) .order-info{flex:0 1 auto}
      :host([panel]) .repeat-actions{grid-column:2;grid-row:1}
      :host([panel]) .quick{grid-column:1/-1}
      :host([panel]) .secondary-actions{grid-column:1/-1;border-top:1px solid var(--line);padding-top:10px}
      :host([panel]) .secondary-actions .mini:last-child{margin-left:auto}
    }
    @media(max-width:950px){
      .next-brew{flex-basis:100%}
      .order-row{padding:12px}
      .order-tools{flex-direction:column-reverse;align-items:stretch}
      .secondary-actions{justify-content:flex-start;gap:4px}
      .picture{width:54px;height:54px}
      .order-info{min-width:min(116px,100%)}
    }
    :host([panel]) progress{accent-color:var(--coffee)}
    @media(max-width:950px){
      :host([panel]) .order-row{display:flex}
      :host([panel]) .drinks{grid-template-columns:repeat(auto-fill,minmax(91px,1fr))}
    }
    @media(max-width:760px){
      :host([panel]) ha-card{display:flex;flex-direction:column;align-items:stretch;gap:12px}
      :host([panel]) .machine{max-height:135px}
      :host([panel]) .drinks{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;grid-auto-rows:minmax(95px,auto)}
      :host([panel]) .drinks button{font-size:.84rem}
      :host([panel]) .order-row{align-items:stretch}
    }
    summary{cursor:pointer}
  `]
}
if(!customElements.get('brewhub-card')){
customElements.define('brewhub-card',JuraZ10)
customElements.define('brewhub-list',class extends JuraZ10 {})
window.customCards ??= []
for(const [type,name] of [['brewhub-card','BrewHub · Jura'],['brewhub-list','BrewHub · ☰ ♡ ↶']]){
  window.customCards.push({type,name,preview:false})
}
}
