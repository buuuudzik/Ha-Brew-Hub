import {ask,modalStyles} from './dialog.mjs'
import {thumbnail} from '../photo.mjs'
import {html,svg,css,LitElement} from 'lit'

import {shapes,validCup} from '../cups.mjs'

export function cupIcon(shape) {
  const mug=shape==='mug' || shape==='espresso'
  const top={espresso:20,mug:10,glass:14,latte:4,travel:7}[shape]
  const x={espresso:8,mug:7,glass:9,latte:12,travel:10}[shape]
  const end=mug?35:48-x
  const bottom=shape==='mug'?1:4
  return svg`<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="19" ry="2.5" fill="#946844" opacity=".23"/>
    ${mug?svg`<path d="M34 ${top+3}Q47 ${top} 43 ${top+9}Q40 ${top+14} 33 ${top+14}" fill="none" stroke="#ad8059" stroke-width="3"/>`:''}
    <path d="M${x} ${top}H${end}L${end-bottom} 37Q${end-bottom} 40 ${end-bottom-3} 40H${x+bottom+3}Q${x+bottom} 40 ${x+bottom} 37Z"
      stroke="${mug?'#a16c43':'#7096a2'}" stroke-width="1.7" fill="${mug?'#e7b87f':'#9cd4e655'}"/>
    <path d="M${x+4} ${top+4}L${x+bottom+4} 34" stroke="white" opacity=".75" stroke-width="2"/>
    ${shape==='travel'?svg`<rect x="8" y="4" width="32" height="6" rx="2" fill="#594438"/><path d="M12 17H36L34 30H14Z" fill="#bd8353"/>`:''}
    ${mug?svg`<ellipse cx="21" cy=${top} rx=${(end-x)/2} ry="3" fill="#7d4624" stroke="#f0c992"/>`:''}
  </svg>`
}

class JuraCups extends LitElement {
  static properties={save:{attribute:false},revision:{attribute:false},loading:{state:true},catalog:{attribute:false},manage:{attribute:false},toggle:{attribute:false},editing:{state:true},capacity:{attribute:false},
    t:{attribute:false},saved:{state:true},draft:{state:true},error:{state:true},selected:{state:true}}
  choose(c){
    this.dispatchEvent(new CustomEvent('resize-cup',{detail:c}))
  }
  async commit(remove=false){
    const {index,...c}=this.draft
    c.name=c.name.trim()
    if(!remove && !validCup(c)) return
    const next=[...this.saved]
    if(remove) next.splice(index,1)
    else next[index]=c
    if(!await this.save(next,this.base)) return
    this.draft=null
    if(!remove && !c.hidden && !this.manage) this.choose(this.catalog.find(item=>item.index===index) || c)
  }
  render(){
    const t=this.t,d=this.draft
    const managing=this.manage || this.editing
    const entries=this.catalog.filter(c=>managing || !c.hidden)
    return html`
    ${!this.manage?html`<button class="edit" aria-pressed=${String(!!this.editing)} @click=${()=>{this.editing=!this.editing}}>⚙ ${t('manageCups')}</button>`:''}
    <div class="grid" ?data-manage=${managing}>
      ${entries.map(c=>html`<div>
        <button class="tile" ?disabled=${c.hidden} aria-pressed=${String(this.capacity===c.ml && this.selected===c.key)}
          @click=${()=>this.choose(c)}>${c.photo?html`<img width="58" height="58" style="border-radius:12px" src=${c.photo} alt="">`:cupIcon(c.icon)}
          <span>${c.name}</span><b>${c.ml} ml</b></button>
        ${managing?html`<label class="hide">
          <input type="checkbox" role="switch" aria-label=${t('hide')+' '+c.name} .checked=${!!c.hidden} ?disabled=${!!d}
            @change=${e=>{e.target.checked=!!c.hidden;this.toggle(c)}}>${t('hide')}
        </label>`:''}
        ${c.index!=null?html`<button class="edit" @click=${()=>{this.base=this.revision;this.draft={...this.saved[c.index],index:c.index}}}>✎ ${t('edit')}</button>`:''}
      </div>`)}
    </div>
    ${!d ? html`<button class="add" @click=${()=>{
      this.base=this.revision;this.draft={index:this.saved.length,name:'',icon:'glass',ml:this.capacity || 250}
    }}>＋ ${t('addCup')}</button>` : html`
      <div class="editor">
        <label>${t('cupName')}<input maxlength="40" .value=${d.name}
          @input=${e=>{this.draft={...this.draft,name:e.target.value}}}></label>
        <label>ml<input type="number" min="1" step="1" inputmode="numeric" .value=${String(d.ml || '')}
          @input=${e=>{this.draft={...this.draft,ml:e.target.valueAsNumber}}}></label>
      </div>
      <label>📷 ${t('photo')} <input type="file" accept="image/*" @change=${async e=>{
        if(!e.target.files.length) return
        this.loading=true
        try{
          const photo=await thumbnail(e.target.files[0])
          if(this.draft) this.draft={...this.draft,photo}
          this.error=false
        } catch {this.error=true} finally {this.loading=false}
      }}></label>
      ${d.photo?html`<img width="64" src=${d.photo} alt=""><button @click=${()=>{this.draft={...d,photo:''}}}>×</button>`:''}
      <div class="icons">${shapes.map(shape=>html`<button aria-label=${t(shape==='glass'?'tumbler':shape)} aria-pressed=${String(d.icon===shape)}
        @click=${()=>{this.draft={...this.draft,icon:shape}}}>${cupIcon(shape)}</button>`)}</div>
      <div class="actions">
        <button class="save" ?disabled=${this.loading || !validCup(d)} @click=${()=>this.commit()}>${t('save')}</button>
        <button @click=${()=>{this.draft=null}}>${t('cancel')}</button>
        ${d.index<this.saved.length?html`<button @click=${async()=>{if(await ask(this,t,{title:t('remove')+' · '+d.name+'?',accept:t('remove')})) this.commit(true)}}>${t('remove')}</button>`:''}
      </div>`}
    ${this.error?html`<small role="alert">${t('photoError')}</small>`:''}`
  }
  static styles=[modalStyles,css`
    :host{display:block;margin:10px 0}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(80px,100%),1fr));gap:6px}
    .grid[data-manage]{grid-template-columns:repeat(auto-fill,minmax(min(144px,100%),1fr));gap:12px}
    .grid[data-manage]>div{border:1px solid var(--divider-color,#9995);padding:10px;border-radius:12px}
    .grid[data-manage] .tile{min-height:130px;flex:none;gap:4px;background:var(--bg,transparent)}
    .hide{display:flex;align-items:center;justify-content:center;gap:8px;margin:12px 0 4px;cursor:pointer;font-size:13px;flex:none}
    .hide input{appearance:none;cursor:pointer;margin:0;width:34px;height:20px;padding:2px;border-radius:20px;background:#8888;border:0}
    .hide input:checked{background:var(--coffee,#804721)}
    .hide input:before{content:'';display:block;width:16px;height:16px;border-radius:50%;background:white}
    .hide input:checked:before{transform:translateX(14px)}
    .grid>div{display:flex;flex-direction:column}
    button,input{color:inherit;background:transparent;font:inherit;border:1px solid #9996;border-radius:10px;padding:7px;min-width:0}
    button{cursor:pointer;font-size:13px}
    button:hover{border-color:#b67d45}
    button[aria-pressed=true]{background:#cf914728;border-color:#bf8046;box-shadow:inset 0 0 0 1px #bf8046}
    button:disabled{opacity:.5}
    .tile{display:grid;justify-items:center;align-content:center;flex:1;overflow-wrap:anywhere;padding:4px}
    svg{max-width:100%}
    .edit{border:0;font-size:12px}
    .editor,.icons,.actions{display:flex;gap:5px;margin:8px 0}
    .actions{flex-wrap:wrap}
    label{min-width:0;flex:2}
    label+label{flex:1}
    input{box-sizing:border-box;width:100%;display:block}
    .add{width:100%;margin-top:5px}
    .icons button{flex:1;padding:2px}
    .save{background:#804721;color:white}
  ` ]
}
if(!customElements.get('brewhub-jura-cups')) customElements.define('brewhub-jura-cups',JuraCups)
