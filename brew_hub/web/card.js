var ge=globalThis,be=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Me=Symbol(),it=new WeakMap,te=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(be&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=it.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&it.set(t,e))}return e}toString(){return this.cssText}},st=n=>new te(typeof n=="string"?n:n+"",void 0,Me),P=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[s+1],n[0]);return new te(t,n,Me)},at=(n,e)=>{if(be)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),r=ge.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,n.appendChild(i)}},Ne=be?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return st(t)})(n):n;var{is:Rt,defineProperty:Ot,getOwnPropertyDescriptor:qt,getOwnPropertyNames:Bt,getOwnPropertySymbols:Dt,getPrototypeOf:Tt}=Object,ve=globalThis,rt=ve.trustedTypes,Ut=rt?rt.emptyScript:"",Ft=ve.reactiveElementPolyfillSupport,ie=(n,e)=>n,He={toAttribute(n,e){switch(e){case Boolean:n=n?Ut:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},ot=(n,e)=>!Rt(n,e),nt={attribute:!0,type:String,converter:He,reflect:!1,useDefault:!1,hasChanged:ot};Symbol.metadata??=Symbol("metadata"),ve.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=nt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),r=this.getPropertyDescriptor(e,i,t);r!==void 0&&Ot(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){let{get:r,set:s}=qt(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){let l=r?.call(this);s?.call(this,a),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??nt}static _$Ei(){if(this.hasOwnProperty(ie("elementProperties")))return;let e=Tt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ie("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ie("properties"))){let t=this.properties,i=[...Bt(t),...Dt(t)];for(let r of i)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,r]of t)this.elementProperties.set(i,r)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let r=this._$Eu(t,i);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let r of i)t.unshift(Ne(r))}else e!==void 0&&t.push(Ne(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return at(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:He).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let s=i.getPropertyOptions(r),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:He;this._$Em=r;let l=a.fromAttribute(t,s.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(e!==void 0){let a=this.constructor;if(r===!1&&(s=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??ot)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[r,s]of i){let{wrapped:a}=s,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[ie("elementProperties")]=new Map,R[ie("finalized")]=new Map,Ft?.({ReactiveElement:R}),(ve.reactiveElementVersions??=[]).push("2.1.2");var Te=globalThis,lt=n=>n,ye=Te.trustedTypes,ct=ye?ye.createPolicy("lit-html",{createHTML:n=>n}):void 0,ft="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,gt="?"+T,Vt=`<${gt}>`,W=document,ae=()=>W.createComment(""),re=n=>n===null||typeof n!="object"&&typeof n!="function",Ue=Array.isArray,Gt=n=>Ue(n)||typeof n?.[Symbol.iterator]=="function",Le=`[ 	
\f\r]`,se=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,pt=/-->/g,dt=/>/g,V=RegExp(`>|${Le}(?:([^\\s"'>=/]+)(${Le}*=${Le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ut=/'/g,ht=/"/g,bt=/^(?:script|style|textarea|title)$/i,Fe=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),p=Fe(1),j=Fe(2),ai=Fe(3),I=Symbol.for("lit-noChange"),_=Symbol.for("lit-nothing"),mt=new WeakMap,G=W.createTreeWalker(W,129);function vt(n,e){if(!Ue(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ct!==void 0?ct.createHTML(e):e}var Wt=(n,e)=>{let t=n.length-1,i=[],r,s=e===2?"<svg>":e===3?"<math>":"",a=se;for(let l=0;l<t;l++){let o=n[l],h,u,c=-1,f=0;for(;f<o.length&&(a.lastIndex=f,u=a.exec(o),u!==null);)f=a.lastIndex,a===se?u[1]==="!--"?a=pt:u[1]!==void 0?a=dt:u[2]!==void 0?(bt.test(u[2])&&(r=RegExp("</"+u[2],"g")),a=V):u[3]!==void 0&&(a=V):a===V?u[0]===">"?(a=r??se,c=-1):u[1]===void 0?c=-2:(c=a.lastIndex-u[2].length,h=u[1],a=u[3]===void 0?V:u[3]==='"'?ht:ut):a===ht||a===ut?a=V:a===pt||a===dt?a=se:(a=V,r=void 0);let m=a===V&&n[l+1].startsWith("/>")?" ":"";s+=a===se?o+Vt:c>=0?(i.push(h),o.slice(0,c)+ft+o.slice(c)+T+m):o+T+(c===-2?l:m)}return[vt(n,s+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},ne=class n{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0,l=e.length-1,o=this.parts,[h,u]=Wt(e,t);if(this.el=n.createElement(h,i),G.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=G.nextNode())!==null&&o.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let c of r.getAttributeNames())if(c.endsWith(ft)){let f=u[a++],m=r.getAttribute(c).split(T),g=/([.?@])?(.*)/.exec(f);o.push({type:1,index:s,name:g[2],strings:m,ctor:g[1]==="."?Oe:g[1]==="?"?qe:g[1]==="@"?Be:Z}),r.removeAttribute(c)}else c.startsWith(T)&&(o.push({type:6,index:s}),r.removeAttribute(c));if(bt.test(r.tagName)){let c=r.textContent.split(T),f=c.length-1;if(f>0){r.textContent=ye?ye.emptyScript:"";for(let m=0;m<f;m++)r.append(c[m],ae()),G.nextNode(),o.push({type:2,index:++s});r.append(c[f],ae())}}}else if(r.nodeType===8)if(r.data===gt)o.push({type:2,index:s});else{let c=-1;for(;(c=r.data.indexOf(T,c+1))!==-1;)o.push({type:7,index:s}),c+=T.length-1}s++}}static createElement(e,t){let i=W.createElement("template");return i.innerHTML=e,i}};function Q(n,e,t=n,i){if(e===I)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl,s=re(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(n),r._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=r:t._$Cl=r),r!==void 0&&(e=Q(n,r._$AS(n,e.values),r,i)),e}var Re=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??W).importNode(t,!0);G.currentNode=r;let s=G.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new oe(s,s.nextSibling,this,e):o.type===1?h=new o.ctor(s,o.name,o.strings,this,e):o.type===6&&(h=new De(s,this,e)),this._$AV.push(h),o=i[++l]}a!==o?.index&&(s=G.nextNode(),a++)}return G.currentNode=W,r}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},oe=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=_,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),re(e)?e===_||e==null||e===""?(this._$AH!==_&&this._$AR(),this._$AH=_):e!==this._$AH&&e!==I&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Gt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==_&&re(this._$AH)?this._$AA.nextSibling.data=e:this.T(W.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=ne.createElement(vt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new Re(r,this),a=s.u(this.options);s.p(t),this.T(a),this._$AH=s}}_$AC(e){let t=mt.get(e.strings);return t===void 0&&mt.set(e.strings,t=new ne(e)),t}k(e){Ue(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,r=0;for(let s of e)r===t.length?t.push(i=new n(this.O(ae()),this.O(ae()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=lt(e).nextSibling;lt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=_,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=_}_$AI(e,t=this,i,r){let s=this.strings,a=!1;if(s===void 0)e=Q(this,e,t,0),a=!re(e)||e!==this._$AH&&e!==I,a&&(this._$AH=e);else{let l=e,o,h;for(e=s[0],o=0;o<s.length-1;o++)h=Q(this,l[i+o],t,o),h===I&&(h=this._$AH[o]),a||=!re(h)||h!==this._$AH[o],h===_?e=_:e!==_&&(e+=(h??"")+s[o+1]),this._$AH[o]=h}a&&!r&&this.j(e)}j(e){e===_?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Oe=class extends Z{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===_?void 0:e}},qe=class extends Z{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==_)}},Be=class extends Z{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??_)===I)return;let i=this._$AH,r=e===_&&i!==_||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==_&&(i===_||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},De=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}};var It=Te.litHtmlPolyfillSupport;It?.(ne,oe),(Te.litHtmlVersions??=[]).push("3.3.3");var xe=(n,e,t)=>{let i=t?.renderBefore??e,r=i._$litPart$;if(r===void 0){let s=t?.renderBefore??null;i._$litPart$=r=new oe(e.insertBefore(ae(),s),s,void 0,t??{})}return r._$AI(n),r};var Ve=globalThis,N=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=xe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};N._$litElement$=!0,N.finalized=!0,Ve.litElementHydrateSupport?.({LitElement:N});var Kt=Ve.litElementPolyfillSupport;Kt?.({LitElement:N});(Ve.litElementVersions??=[]).push("4.2.2");function H(n,e,{title:t,detail:i,accept:r,decline:s,initial:a,people:l,required:o=!1,icon:h="\u2615"}){let u=document.createElement("dialog");u.className="brew-modal",u.setAttribute("aria-labelledby","dialog-title");let c=a!==void 0;return xe(p`<form>
    <div class="modal-heading"><span aria-hidden="true">${h}</span><strong id="dialog-title">${t}</strong></div>
    ${i?p`<p>${i}</p>`:""}
    ${l?.length?p`<div class="profile-options">
      ${l.map(f=>p`<button type="button" class="mini" @click=${()=>{let m=u.querySelector("input");m.value=f,m.focus()}}>${f}</button>`)}
    </div>`:""}
    ${c?p`<label>${e("person")}<input maxlength="80" autocomplete="off" autofocus .value=${a} ?required=${o}></label>`:""}
    <div class="modal-actions">
      <button type="button" class="dismiss" @click=${()=>u.close()}>${s||e("cancel")}</button>
      <button type="submit" class="accept">${r}</button>
    </div>
  </form>`,u),new Promise(f=>{let m=u.querySelector("input");u.querySelector("form").onsubmit=g=>{if(g.preventDefault(),o&&!m.value.trim()){m.focus();return}u.close("accept")},u.onclose=()=>{u.remove(),f(u.returnValue==="accept"?c?m.value.trim():!0:null)},n.renderRoot.append(u),u.showModal(),m?.select()})}var $e=P`
  dialog.brew-modal{
    box-sizing:border-box;width:min(410px,calc(100vw - 32px));max-width:none;padding:22px;
    font:15px/1.5 system-ui;color:var(--primary-text-color,#38271e);
    background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#d7c6ba);
    border-radius:18px;box-shadow:0 12px 50px #21160f33;overflow-wrap:anywhere
  }
  dialog.brew-modal::backdrop{background:#21160f70;backdrop-filter:blur(3px)}
  .modal-heading,.modal-actions{display:flex;align-items:center;gap:12px}
  .modal-heading strong{font-size:18px;line-height:1.35}
  .modal-heading span{background:var(--active,#b67d4520);border-radius:11px;padding:8px 12px;font-size:20px}
  .brew-modal label,.brew-modal p{display:block;margin:18px 0 0}
  .brew-modal input{display:block;margin:6px 0 0;width:100%;padding:11px;box-sizing:border-box}
  .profile-options{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;max-height:160px;overflow:auto}
  .profile-options .mini{padding:7px 12px;color:var(--coffee,inherit);background:var(--active,#b67d4520);overflow-wrap:anywhere}
  .modal-actions{justify-content:flex-end;margin-top:22px;flex-wrap:wrap}
  .modal-actions button{cursor:pointer;border:1px solid var(--divider-color,#9995);padding:10px 16px;border-radius:10px;font:600 14px system-ui}
  .modal-actions .dismiss{color:inherit;background:transparent}
  .modal-actions .accept{background:var(--accent,#804721);color:var(--on-accent,#fff)}
  .brew-modal :focus-visible{outline:2px solid var(--coffee,#ad6938);outline-offset:2px}
`;function Ge(n){return n.items?.length?n.items.map(e=>e.value).sort((e,t)=>e-t):Array.from({length:Math.floor((n.max-n.min)/n.step)+1},(e,t)=>n.min+t*n.step)}function S(n,e,t,i={}){let r={water_ml:1,bypass_ml:1,milk_s:i.milk_ml_per_s??6,milk_foam_s:i.foam_ml_per_s??8},s=n.filter(b=>Object.hasOwn(r,b.field)).map(b=>({field:b.field,rate:r[b.field],value:e[b.field]??b.default,steps:Ge(b)}));if(!s.length||s.some(b=>b.value==null||!Number.isFinite(b.rate)||b.rate<=0))return null;let a=b=>s.reduce(($,k)=>$+(b[k.field]??k.value)*k.rate,0),l=Math.ceil(a({})),o=Math.floor(t),h={parts:s,total:l,target:o};if(!o||!l)return h;let u=b=>Object.fromEntries(s.map(({field:$,value:k,steps:X})=>{let q=k>0?X.filter(B=>B>0):[0];return[$,q.reduce((B,C)=>Math.abs(C-k*b)<Math.abs(B-k*b)?C:B)]})),c=s.filter(b=>b.value>0);if(!c.length||c.some(b=>!b.steps.some($=>$>0)))return h;let f=Math.max(...c.map(b=>b.steps.find($=>$>0)/b.value)),m=Math.min(...c.map(b=>b.steps.at(-1)/b.value));if(f>m||a(u(f))>o)return h;let g=u(m),x=a(g)<o,Y=x?c.find(b=>b.steps.at(-1)/b.value===m):null;if(!x)for(let b=0;b<32;b++){let $=(f+m)/2;a(u($))<=o?f=$:m=$}let A=x?g:u(f),E=Math.ceil(a(A)),U=c.find(b=>b.field==="water_ml"),w=c.find(b=>b.field==="milk_s");if(x&&w&&U&&A.water_ml===U.steps.at(-1)){let b=w.steps.findLast($=>$>A.milk_s&&a({...A,milk_s:$})<=o);b!=null&&(h.milkFit={...A,milk_s:b},h.milkTotal=Math.ceil(a(h.milkFit)))}return{...h,fit:A,fitted:E,limit:Y}}function we(n,e){let t=n?.limit;return t?e("maxDose")+" \xB7 "+e(t.field)+" "+t.steps.at(-1)+(t.field.endsWith("_s")?" s":" ml")+" \xB7 \u2248 "+n.fitted+" ml":""}function We(n,e,t,i,r){if(!n)return"";let{parts:s,total:a,target:l,fit:o,fitted:h}=n,u=e-a;return p`<div class="glass">
    <div class="measure" aria-live="polite">${t("volume")} <strong>≈ ${a} ml</strong></div>
    <div class="layers" aria-hidden="true">
      ${s.map(c=>p`<span class=${c.field} style=${"width:"+100*c.value*c.rate/Math.max(1,a,e)+"%"}></span>`)}

    </div>
    <small>${s.map((c,f)=>p`${f?" \xB7 ":""}${t(c.field)} ${Math.round(c.value*c.rate)} ml`)}</small>
    <label class="measure">${t("glass")} <input type="number" inputmode="numeric" min="1" step="1"
      placeholder="250" .value=${e?String(e):""}
      @change=${c=>i(c.target.validity.valid&&c.target.value?c.target.valueAsNumber:0)}> ml</label>
    ${e?p`<div class=${a>l?"warn":""} role="status">
      ${u<0?t("overflow"):t("room")} ≈ ${Math.abs(u)} ml</div>
      <small>${t("target")} ${l} ml</small>
      ${n.limit?p`<small class="dose-limit">${we(n,t)}</small>`:""}
      ${n.milkFit?p`<button class="fit milk-fit" type="button" @click=${()=>r(n.milkFit)}>${t("extraMilk")} · ≈ ${n.milkTotal} ml</button>`:""}
      ${o&&h!==a?p`<button class="fit" type="button" @click=${()=>r(o)}>${t("fit")} · ≈ ${h} ml</button>`:o?"":p`<div class="warn">${t("small")}</div>`}`:""}
    ${s.some(c=>c.field.endsWith("_s"))?p`<small>${s.filter(c=>c.field.endsWith("_s")).map(c=>p`${t(c.field)} ≈ ${c.rate} ml/s `)}</small>`:""}
  </div>`}var yt=P`
  .glass{background:#b8814410;border:1px solid #b8814433;padding:12px;border-radius:14px}
  .measure{display:flex;align-items:center;gap:6px}
  .measure strong,.measure input{margin-left:auto}
  .measure input{background:var(--card-background-color,#fff);color:inherit;border:1px solid #8887;border-radius:8px;font:inherit;width:64px;padding:6px}
  label.measure{margin:10px 0}
  .glass small{display:block;opacity:.85;margin-top:5px}
  .layers{height:12px;border-radius:8px;background:#8882;display:flex;overflow:hidden;position:relative;margin:7px 0}
  .water_ml{background:#96532d}.milk_s{background:#dcad71}.milk_foam_s{background:#f5dfb9}.bypass_ml{background:#78abc8}
  .glass .fit{width:100%;margin-top:8px}
  .warn{color:var(--error-color,#b53526);font-weight:600}
`;var xt={strength:"",temperature:"",milk_s:" s",milk_foam_s:" s",water_ml:" ml",bypass_ml:" ml",grinder_ratio:""};function O(n,e,t){return(n?.machines?.find(s=>s.entities?.status===e)?.products?.find(s=>s.name.toLowerCase()===t)?.params??[]).filter(s=>Object.hasOwn(xt,s.field)&&(s.items?.length?s.items.every(a=>Number.isInteger(a.value)):[s.min,s.max,s.step].every(Number.isInteger)&&s.step>0&&s.max>=s.min))}function le(n,e,t){let i={entity_id:n,product:e.product};for(let r of e.params){let s=t[r.field]??r.default;if(s==null)continue;let a=Number(s),l=r.items?.length?r.items.some(o=>o.value===a):a>=r.min&&a<=r.max&&(a-r.min)%r.step===0;if(!Number.isInteger(a)||!l)throw Error("Invalid "+r.field);i[r.field]=a}return i}var $t=n=>p`<svg viewBox="0 0 24 28" aria-hidden="true" class=${n?"filled":""}>
              <g transform="rotate(32 12 14)">
                <ellipse cx="12" cy="14" rx="8" ry="11" stroke-width="1.5"/>
                <path d="M12 3C5 12 19 16 12 25" stroke-width="2" fill="none"/>
              </g>
            </svg>`;function wt(n,e){return p`<span class="bean-summary" aria-label=${e("strength")+" "+n}>
    ${e("strength")} ${Array.from({length:Math.min(20,n)},()=>$t(!0))}
  </span>`}function ke(n,e,t,i,r,s="recipe"){return n.params.map(a=>{let l=e[a.field]??a.default;if(a.field==="strength"){let u=Ge(a);return p`<div class="strength">
        <div>${t(a.field)}</div>
        <div role="radiogroup" aria-label=${t(a.field)} class="beans">
          ${u.map(c=>p`<label class="bean">
            <input type="radio" name=${s+"-strength"} aria-label=${String(c)} value=${c}
              .checked=${l!=null&&c===Number(l)} @change=${()=>r(a.field,c)}>
            ${$t(l!=null&&c<=l)}
          </label>`)}
        </div>
      </div>`}let o=u=>{let c=u.name.toLowerCase();if(["low","normal","high","medium"].includes(c))return t(c);let f="component.jura.entity.select.brew_"+a.field+".state."+u.name,m=i.localize?.(f);return m&&m!==f?m:u.name.replaceAll("_",a.field==="grinder_ratio"?":":" ")};if(a.field==="temperature"&&a.items?.length)return p`<div class="temperature">${t(a.field)}
        <div class="temps" role="radiogroup" aria-label=${t(a.field)}>
          ${a.items.map((u,c)=>{let f=c/Math.max(1,a.items.length-1),m=f<.33?"#3786b4":f<.67?"#c88023":"#d25337";return p`<label class="temp" style=${"--heat:"+m}>
              <input type="radio" name=${s+"-temperature"} value=${u.value}
                .checked=${l!=null&&u.value===Number(l)}
                @change=${()=>r(a.field,u.value)}>
              <svg width="18" height="27" viewBox="0 0 18 30" aria-hidden="true">
                <path d="M5 16V6a4 4 0 0 1 8 0v10a7 7 0 1 1-8 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
                <circle cx="9" cy="22" r="4" fill="currentColor"/>
                <path d=${"M9 22V"+(16-10*f)} stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
              </svg>
              ${o(u)}
            </label>`})}
        </div>
      </div>`;let h=u=>r(a.field,Number(u.target.value));return p`<label class="param">${t(a.field)}
      ${a.items?.length?p`<select @change=${h}>
        ${l==null?p`<option value="" disabled selected>—</option>`:""}
        ${a.items.map(u=>p`<option value=${u.value} .selected=${l!=null&&u.value===Number(l)}>${o(u)}</option>`)}
      </select>`:p`<input type="range" min=${a.min} max=${a.max} step=${a.step}
        .value=${String(l??a.min)} @input=${h}>
        <output>${l==null?"\u2014":l+xt[a.field]}</output>`}
    </label>`})}function K(n){let e=/cold|iced/.test(n),t=e||/latte|milk|macchiato|glass/.test(n),i=/espresso|ristretto|cortado/.test(n)&&!t,r=/water|tea/.test(n),s=/milk|latte|cappu|flat|macchiato|cortado/.test(n),a=/cappu|foam/.test(n),l=t?5:i?20:13,o=t?13:i?15:19,h=l+4,u=a?7:s?5:3,c=/^milk/.test(n)?"#f6e5c7":r?"#98cde2":s?"#ba7846":"#5d301e";return j`<svg viewBox="0 0 64 50" width="56" height="44" aria-hidden="true">
    <ellipse cx="32" cy="44" rx="26" ry="3" fill="#897567" opacity=".28"/>
    ${t?"":j`<path d="M${30+o} ${h+2}q17 -4 10 8q-4 6 -13 5" fill="none" stroke="#ad9481" stroke-width="3"/>`}
    <path d="M${30-o} ${l}H${30+o}L${26+o} 39Q${25+o} 43 ${21+o} 43H${39-o}Q${35-o} 43 ${34-o} 39Z" fill="#f7ede1" stroke="#ac8d74" stroke-width="1.5"/>
    <path d="M${32-o} ${h}H${28+o}L${24+o} 39H${36-o}Z" fill="${c}"/>
    ${s?j`<path d="M${35-o} ${i?34:29}Q30 32 ${25+o} ${i?34:29}L${24+o} 39H${36-o}Z" fill="#f6dbac"/>`:""}
    <path d="M${32-o} ${h}H${28+o}v${u}q${2-o} 3 ${4-2*o} 0Z" fill="${s?"#fff9ee":r?"#c5ecfa":"#db914c"}"/>
    <path d="M${35-o} ${h+1}l3 ${35-h}" stroke="#fff" stroke-width="2" opacity=".48"/>
    ${e?[0,1,2].map(f=>j`<rect x=${22+f*5} y=${f===1?10:17} width="7" height="7" rx="2" fill="#d4f4ff" stroke="#87cfe3"/>`):[0,1].map(f=>j`<path d="M${26+f*7} ${l-2}q3 -3 0 -6" stroke="#b8997f" fill="none" stroke-linecap="round"/>`)}
    ${/double|^2|_2x/.test(n)?j`<text x="47" y="12" fill="currentColor" font-size="12">×2</text>`:""}
  </svg>`}var kt=P`
  .temps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}
  .temp{display:flex;flex:1 0 70px;align-items:center;justify-content:center;flex-direction:column;position:relative;padding:6px 0;gap:2px;border-radius:10px;border:1px solid var(--divider-color,#8886);font-size:13px}
  .temp svg{color:var(--heat)}
  .temp:has(:checked){font-weight:700;background:color-mix(in srgb,var(--heat) 12%,transparent);box-shadow:inset 0 0 0 1px var(--heat)}
  .temp:has(:checked),.temp:hover{border-color:var(--heat)}
  .temp:has(:focus-visible){outline:2px solid var(--primary-color,#2974ab)}
  .bean-summary{display:flex;align-items:center;gap:2px;flex-wrap:wrap;margin-top:8px}
  .bean-summary svg{width:18px;fill:#8f4e27;stroke:#bd834f}
  .bean-summary path{stroke:#f6cb94}
  .beans{display:flex;flex-wrap:wrap}
  .bean{position:relative;display:grid;place-items:center;flex:1 0 24px;height:40px}
  .bean input,.temp input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0}
  .bean svg{width:23px;fill:#ba906222;stroke:#b59273;pointer-events:none}
  .bean .filled{fill:#8f4e27;stroke:#bd834f}
  .bean .filled path{stroke:#f6cb94}
  .bean input:focus-visible+svg{outline:2px solid var(--primary-color,#2974ab);border-radius:5px}
  .bean:hover svg{transform:scale(1.08)}
  .drinks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(78px,100%),1fr));gap:6px;margin:10px 0;grid-auto-rows:98px;max-height:202px;overflow:auto;scrollbar-width:thin}
  .drinks button{background:#a77b5010;color:inherit;font-weight:500;line-height:1.2;font-size:13px;padding:5px 3px;min-height:84px;overflow-wrap:anywhere;overflow:auto}
  .drinks svg{display:block;margin:auto}
  .drinks button[aria-pressed=true]{background:#cf914728;border-color:#bf8046;box-shadow:inset 0 0 0 1px #bf8046}
  .drinks button:hover{border-color:#bf8046}
  .param{display:flex;align-items:center;gap:8px;margin:10px 0}
  .param select{flex:0 1 54%;margin-left:auto;padding:6px}
  .param input{flex:1;min-width:40px;width:0;accent-color:#ad6938}
  .param output{min-width:48px;text-align:right;font-variant-numeric:tabular-nums}
  .recipe{display:flex;align-items:center;gap:6px;margin:12px 0}
  .recipe input{accent-color:#ad6938;width:17px;height:17px}
  .start{margin-left:auto}
`;function ce(n,e,t,i={}){let r=i.ml||(i.capacity??n.capacity),s=Object.hasOwn(i,"cup")?i.cup:n.cup;if((r!==n.capacity||s!==n.cup)&&(n={...n,capacity:r,cup:s?.ml===r?s:null}),!i.ml&&i.strength==null&&!i.values)return n;if(!e.length)return null;let a={...n.values,...i.values};if(i.strength!=null&&(a.strength=i.strength),i.ml){let u=S(e,a,i.ml,t);if(!u?.fit)return null;Object.assign(a,u.fit)}let{entity_id:l,product:o,...h}=le(t.entity,{...n,params:e},a);return{...n,custom:!0,values:h,capacity:r,volume:S(e,h,0,t)?.total??null}}var pe=n=>JSON.stringify([n.product,n.custom,Object.entries(n.values).sort(),n.person?.trim().toLowerCase()||""]),_t=(n,e)=>!e.trim()||(n.person||"").toLowerCase().includes(e.trim().toLowerCase());function zt(n,e,t){return e?(n?.total??t)>e?n?.fit?"fit":"blocked":n?.fit&&(n.milkTotal??n.fitted)>n.total?"ask":"keep":"keep"}async function de(n){if(!n||n.size>2e7||!/^image\/(jpeg|png|webp|heic|avif)$/i.test(n.type))throw Error();let e=await createImageBitmap(n),t=document.createElement("canvas");t.width=t.height=192;let i=Math.min(e.width,e.height);t.getContext("2d").drawImage(e,(e.width-i)/2,(e.height-i)/2,i,i,0,0,192,192),e.close();for(let r of[.84,.65,.45,.25]){let s=t.toDataURL("image/jpeg",r);if(s.length<=24e3)return s}throw Error()}var Qt={confirmQueueCup:"Check cup placement before brewing from the queue|Pytaj o podstawienie kubka przed parzeniem z kolejki|Vor Bezug aus der Warteschlange nach der Tasse fragen|Confirmar la taza antes de preparar desde la cola|V\xE9rifier la tasse avant de pr\xE9parer depuis la file|Verifica la tazza prima di preparare dalla coda|Confirmar a ch\xE1vena antes de preparar a partir da fila",sharedMachine:"All devices using this machine|Na wszystkich urz\u0105dzeniach korzystaj\u0105cych z tego ekspresu|Alle Ger\xE4te f\xFCr diese Maschine|Todos los dispositivos de esta cafetera|Tous les appareils utilisant cette machine|Tutti i dispositivi che usano questa macchina|Todos os dispositivos que usam esta m\xE1quina",cupReady:"Is the cup under the spout and ready?|Czy kubek jest pod wylewk\u0105 i gotowy na nap\xF3j?|Steht die Tasse bereit unter dem Auslauf?|\xBFEst\xE1 la taza lista bajo la salida?|La tasse est-elle pr\xEAte sous le bec verseur ?|La tazza \xE8 pronta sotto l\u2019erogatore?|A ch\xE1vena est\xE1 pronta sob o bico?",suitableCup:"Use a large enough cup|Podstaw odpowiednio du\u017Cy kubek|Eine ausreichend gro\xDFe Tasse verwenden|Usa una taza suficientemente grande|Utilisez une tasse assez grande|Usa una tazza abbastanza grande|Use uma ch\xE1vena suficientemente grande",cupYes:"Yes, brew|Tak, przygotuj|Ja, zubereiten|S\xED, preparar|Oui, pr\xE9parer|S\xEC, prepara|Sim, preparar",nextBrew:"Next brew|Nast\u0119pne parzenie|N\xE4chster Bezug|Pr\xF3xima preparaci\xF3n|Prochaine pr\xE9paration|Prossima erogazione|Pr\xF3xima prepara\xE7\xE3o",noPerson:"No person selected|Bez przypisania|Keine Zuordnung|Sin asignar|Sans attribution|Nessuna persona|Sem atribui\xE7\xE3o",chooseCup:"Choose cup|Wybierz szklank\u0119|Tasse w\xE4hlen|Elegir taza|Choisir une tasse|Scegli la tazza|Escolher ch\xE1vena",removePhoto:"Remove photo|Usu\u0144 zdj\u0119cie|Foto entfernen|Eliminar foto|Supprimer la photo|Elimina foto|Remover foto",keepSize:"Keep size|Zostaw porcj\u0119|Menge behalten|Mantener cantidad|Garder le volume|Mantieni quantit\xE0|Manter dose",recipes:"My recipes|Moje przepisy|Meine Rezepte|Mis recetas|Mes recettes|Le mie ricette|As minhas receitas",saveRecipe:"Save as recipe|Zapisz jako przepis|Als Rezept speichern|Guardar como receta|Enregistrer la recette|Salva come ricetta|Guardar como receita",newRecipe:"New recipe|Nowy przepis|Neues Rezept|Nueva receta|Nouvelle recette|Nuova ricetta|Nova receita",recipeSearch:"Recipe or person|Przepis lub osoba|Rezept oder Person|Receta o persona|Recette ou personne|Ricetta o persona|Receita ou pessoa",recipeHint:"Choose a base drink, customize and save it as a recipe.|Wybierz nap\xF3j bazowy, dostosuj go i zapisz jako przepis.|Getr\xE4nk ausw\xE4hlen, anpassen und als Rezept speichern.|Elige una bebida, personal\xEDzala y gu\xE1rdala como receta.|Choisissez une boisson, adaptez-la et enregistrez la recette.|Scegli una bevanda, personalizzala e salva la ricetta.|Escolha uma bebida, personalize e guarde a receita.",changeDrink:"Change drink|Zmie\u0144 nap\xF3j|Getr\xE4nk wechseln|Cambiar bebida|Changer de boisson|Cambia bevanda|Mudar bebida",single:"Choose single drink|Wybierz pojedyncz\u0105 porcj\u0119|Einzelportion w\xE4hlen|Elegir una porci\xF3n|Choisir une portion|Scegli una porzione|Escolher uma dose",scaled:"Drink resized to fit the cup|Dopasowano porcj\u0119 do szklanki|Menge angepasst|Cantidad adaptada|Volume adapt\xE9|Quantit\xE0 adattata|Quantidade ajustada",fillCup:"Increase all ingredients proportionally?|Powi\u0119kszy\u0107 wszystkie sk\u0142adniki proporcjonalnie?|Alle Zutaten proportional erh\xF6hen?|\xBFAumentar todos los ingredientes proporcionalmente?|Augmenter tous les ingr\xE9dients proportionnellement ?|Aumentare tutti gli ingredienti in proporzione?|Aumentar todos os ingredientes proporcionalmente?",extraMilk:"Top up with milk|Dope\u0142nij mlekiem|Mit Milch auff\xFCllen|Completar con leche|Compl\xE9ter avec du lait|Completa con latte|Completar com leite",maxDose:"Limit per brew|Limit jednego parzenia|Limit pro Bezug|L\xEDmite por preparaci\xF3n|Limite par pr\xE9paration|Limite per erogazione|Limite por prepara\xE7\xE3o",noParams:"Jura reports no editable parameters for this drink.|Jura nie udost\u0119pnia parametr\xF3w do edycji dla tego napoju.|Jura meldet keine einstellbaren Parameter f\xFCr dieses Getr\xE4nk.|Jura no ofrece ajustes para esta bebida.|Jura ne propose aucun r\xE9glage pour cette boisson.|Jura non offre parametri per questa bevanda.|A Jura n\xE3o fornece par\xE2metros para esta bebida.",installing:"Setting up BrewHub\u2026|Konfigurowanie BrewHub\u2026|BrewHub wird eingerichtet\u2026|Configurando BrewHub\u2026|Configuration de BrewHub\u2026|Configurazione di BrewHub\u2026|A configurar o BrewHub\u2026",created:"BrewHub added. Reload to load dashboard cards.|Dodano BrewHub. Od\u015Bwie\u017C stron\u0119, aby wczyta\u0107 karty dashboardu.|BrewHub hinzugef\xFCgt. Seite f\xFCr Karten neu laden.|BrewHub a\xF1adido. Recarga para ver las tarjetas.|BrewHub ajout\xE9. Actualisez pour charger les cartes.|BrewHub aggiunto. Ricarica per le schede.|BrewHub adicionado. Atualize para carregar os cart\xF5es.",checkEntry:"BrewHub already exists. Check its status in HA.|Integracja BrewHub ju\u017C istnieje. Sprawd\u017A jej stan w HA.|BrewHub ist vorhanden. Status in HA pr\xFCfen.|BrewHub ya existe. Comprueba su estado en HA.|BrewHub existe d\xE9j\xE0. V\xE9rifiez son \xE9tat dans HA.|BrewHub esiste gi\xE0. Verifica lo stato in HA.|O BrewHub j\xE1 existe. Verifique o estado no HA.",restart:"Restart HA Core and refresh the browser.|Uruchom ponownie HA Core i od\u015Bwie\u017C przegl\u0105dark\u0119.|HA Core neu starten und Seite neu laden.|Reinicia HA Core y recarga el navegador.|Red\xE9marrez HA Core et actualisez la page.|Riavvia HA Core e aggiorna la pagina.|Reinicie o HA Core e atualize a p\xE1gina.",hide:"Hide|Ukryj|Ausblenden|Ocultar|Masquer|Nascondi|Ocultar",manageCups:"Manage cups|Zarz\u0105dzaj szklankami|Tassen verwalten|Gestionar tazas|G\xE9rer les tasses|Gestisci tazze|Gerir ch\xE1venas",people:"People|Osoby|Personen|Personas|Personnes|Persone|Pessoas",newPerson:"New person|Nowa osoba|Neue Person|Nueva persona|Nouvelle personne|Nuova persona|Nova pessoa",personHint:"Add a person or change the search.|Dodaj osob\u0119 lub zmie\u0144 wyszukiwanie.|Person hinzuf\xFCgen oder Suche \xE4ndern.|A\xF1ade una persona o cambia la b\xFAsqueda.|Ajoutez une personne ou modifiez la recherche.|Aggiungi una persona o cambia la ricerca.|Adicione uma pessoa ou altere a pesquisa.",duplicatePerson:"Person already exists|Ta osoba ju\u017C istnieje|Person existiert bereits|Esa persona ya existe|Cette personne existe d\xE9j\xE0|Persona gi\xE0 presente|A pessoa j\xE1 existe",unlinkPerson:"Drinks will be kept without the name.|Napoje pozostan\u0105 na listach bez przypisanej osoby.|Getr\xE4nke bleiben ohne Namen erhalten.|Las bebidas se conservar\xE1n sin el nombre.|Les boissons seront conserv\xE9es sans nom.|Le bevande resteranno senza nome.|As bebidas ficam sem nome.",person:"Person|Osoba|Person|Persona|Personne|Persona|Pessoa",search:"Find by person|Szukaj po osobie|Nach Person suchen|Buscar por persona|Rechercher par personne|Cerca per persona|Pesquisar por pessoa",photo:"Photo|Zdj\u0119cie|Foto|Foto|Photo|Foto|Foto",photoError:"Invalid photo|B\u0142\u0119dne zdj\u0119cie|Ung\xFCltiges Foto|Foto no v\xE1lida|Photo incorrecte|Foto non valida|Foto inv\xE1lida",settings:"Settings|Ustawienia|Einstellungen|Ajustes|Param\xE8tres|Impostazioni|Defini\xE7\xF5es",admin:"Admin-only widgets|Wid\u017Cety tylko dla administrator\xF3w|Widgets nur f\xFCr Admins|Widgets solo para administradores|Widgets r\xE9serv\xE9s aux administrateurs|Widget solo per amministratori|Widgets s\xF3 para administradores",backup:"Backup|Kopia zapasowa|Sicherung|Copia de seguridad|Sauvegarde|Backup|C\xF3pia de seguran\xE7a",restore:"Replace lists and cups from JSON|Zast\u0105p listy i kubki z pliku JSON|Listen und Tassen aus JSON ersetzen|Reemplazar listas y tazas con JSON|Remplacer listes et tasses par JSON|Sostituisci liste e tazze da JSON|Substituir listas e ch\xE1venas por JSON",denied:"Access denied|Brak uprawnie\u0144|Zugriff verweigert|Acceso denegado|Acc\xE8s refus\xE9|Accesso negato|Acesso negado",conflict:"Lists changed or busy. Retry.|Listy zmienione lub zaj\u0119te. Spr\xF3buj ponownie.|Listen ge\xE4ndert oder belegt. Erneut versuchen.|Listas modificadas u ocupadas. Reintenta.|Listes modifi\xE9es ou occup\xE9es. R\xE9essayez.|Liste modificate o occupate. Riprova.|Listas alteradas ou ocupadas. Tente novamente.",offlineSync:"No connection to BrewHub|Brak po\u0142\u0105czenia z BrewHub|Keine Verbindung zu BrewHub|Sin conexi\xF3n a BrewHub|Connexion \xE0 BrewHub indisponible|Nessuna connessione a BrewHub|Sem liga\xE7\xE3o ao BrewHub",unsaved:"Command sent. Lists not saved!|Polecenie wys\u0142ane. Nie zapisano list!|Gesendet. Listen nicht gespeichert!|Enviado. Listas sin guardar.|Envoy\xE9. Listes non enregistr\xE9es.|Inviato. Liste non salvate.|Enviado. Listas n\xE3o guardadas.",setup:"Restart HA and add the BrewHub integration|Uruchom ponownie HA i dodaj integracj\u0119 BrewHub|HA neu starten und BrewHub hinzuf\xFCgen|Reinicia HA y a\xF1ade BrewHub|Red\xE9marrez HA et ajoutez BrewHub|Riavvia HA e aggiungi BrewHub|Reinicie o HA e adicione BrewHub",duplicate:"Already in favorites|Ju\u017C w ulubionych|Bereits gespeichert|Ya en favoritos|D\xE9j\xE0 dans les favoris|Gi\xE0 nei preferiti|J\xE1 nos favoritos",reset:"Reset|Cofnij|Zur\xFCcksetzen|Restablecer|R\xE9initialiser|Ripristina|Repor"},Ie=(n,e)=>Qt[n]?.split("|")[["en","pl","de","es","fr","it","pt"].indexOf(e)];var At=[["espresso",80,"Espresso"],["glass",200],["mug",250,"Cappuccino"],["latte",350,"Latte"],["travel",400]],Ke=At.map(([n])=>n);function he(n){return typeof n?.name=="string"&&n.name.trim().length>0&&n.name.length<=40&&Number.isSafeInteger(n.ml)&&n.ml>0&&n.ml<=1e4&&Ke.includes(n.icon)}var ue=n=>JSON.stringify([n.name.trim().toLowerCase(),n.ml]);function _e(n,e,t){let i=new Set(n.hiddenPresets||[]),r=n.cups.map((o,h)=>({...o,index:h,key:"saved:"+ue(o)+":"+h})),s=new Set(r.map(ue)),a=[];function l(o,h){s.has(ue(o))||(s.add(ue(o)),a.push({...o,key:h,hidden:i.has(h)}))}for(let[o,h,u]of At)l({icon:o,ml:h,name:u||t(o==="glass"?"tumbler":o)},o);for(let o of e)l(o,"config:"+ue(o));return[...a,...r]}function Qe(n){if(!n)return null;let{name:e,ml:t,icon:i,photo:r}=n;return{name:e,ml:t,icon:i,...r?{photo:r}:{}}}function J(n){let e=n==="mug"||n==="espresso",t={espresso:20,mug:10,glass:14,latte:4,travel:7}[n],i={espresso:8,mug:7,glass:9,latte:12,travel:10}[n],r=e?35:48-i,s=n==="mug"?1:4;return j`<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="19" ry="2.5" fill="#946844" opacity=".23"/>
    ${e?j`<path d="M34 ${t+3}Q47 ${t} 43 ${t+9}Q40 ${t+14} 33 ${t+14}" fill="none" stroke="#ad8059" stroke-width="3"/>`:""}
    <path d="M${i} ${t}H${r}L${r-s} 37Q${r-s} 40 ${r-s-3} 40H${i+s+3}Q${i+s} 40 ${i+s} 37Z"
      stroke="${e?"#a16c43":"#7096a2"}" stroke-width="1.7" fill="${e?"#e7b87f":"#9cd4e655"}"/>
    <path d="M${i+4} ${t+4}L${i+s+4} 34" stroke="white" opacity=".75" stroke-width="2"/>
    ${n==="travel"?j`<rect x="8" y="4" width="32" height="6" rx="2" fill="#594438"/><path d="M12 17H36L34 30H14Z" fill="#bd8353"/>`:""}
    ${e?j`<ellipse cx="21" cy=${t} rx=${(r-i)/2} ry="3" fill="#7d4624" stroke="#f0c992"/>`:""}
  </svg>`}var Ze=class extends N{static properties={save:{attribute:!1},revision:{attribute:!1},loading:{state:!0},catalog:{attribute:!1},manage:{attribute:!1},toggle:{attribute:!1},editing:{state:!0},capacity:{attribute:!1},t:{attribute:!1},saved:{state:!0},draft:{state:!0},error:{state:!0},selected:{state:!0}};choose(e){this.dispatchEvent(new CustomEvent("resize-cup",{detail:e}))}async commit(e=!1){let{index:t,...i}=this.draft;if(i.name=i.name.trim(),!e&&!he(i))return;let r=[...this.saved];e?r.splice(t,1):r[t]=i,await this.save(r,this.base)&&(this.draft=null,!e&&!i.hidden&&!this.manage&&this.choose(this.catalog.find(s=>s.index===t)||i))}render(){let e=this.t,t=this.draft,i=this.manage||this.editing,r=this.catalog.filter(s=>i||!s.hidden);return p`
    ${this.manage?"":p`<button class="edit" aria-pressed=${String(!!this.editing)} @click=${()=>{this.editing=!this.editing}}>⚙ ${e("manageCups")}</button>`}
    <div class="grid" ?data-manage=${i}>
      ${r.map(s=>p`<div>
        <button class="tile" ?disabled=${s.hidden} aria-pressed=${String(this.capacity===s.ml&&this.selected===s.key)}
          @click=${()=>this.choose(s)}>${s.photo?p`<img width="58" height="58" style="border-radius:12px" src=${s.photo} alt="">`:J(s.icon)}
          <span>${s.name}</span><b>${s.ml} ml</b></button>
        ${i?p`<label class="hide">
          <input type="checkbox" role="switch" aria-label=${e("hide")+" "+s.name} .checked=${!!s.hidden} ?disabled=${!!t}
            @change=${a=>{a.target.checked=!!s.hidden,this.toggle(s)}}>${e("hide")}
        </label>`:""}
        ${s.index!=null?p`<button class="edit" @click=${()=>{this.base=this.revision,this.draft={...this.saved[s.index],index:s.index}}}>✎ ${e("edit")}</button>`:""}
      </div>`)}
    </div>
    ${t?p`
      <div class="editor">
        <label>${e("cupName")}<input maxlength="40" .value=${t.name}
          @input=${s=>{this.draft={...this.draft,name:s.target.value}}}></label>
        <label>ml<input type="number" min="1" step="1" inputmode="numeric" .value=${String(t.ml||"")}
          @input=${s=>{this.draft={...this.draft,ml:s.target.valueAsNumber}}}></label>
      </div>
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{if(s.target.files.length){this.loading=!0;try{let a=await de(s.target.files[0]);this.draft&&(this.draft={...this.draft,photo:a}),this.error=!1}catch{this.error=!0}finally{this.loading=!1}}}}></label>
      ${t.photo?p`<img width="64" src=${t.photo} alt=""><button @click=${()=>{this.draft={...t,photo:""}}}>×</button>`:""}
      <div class="icons">${Ke.map(s=>p`<button aria-label=${e(s==="glass"?"tumbler":s)} aria-pressed=${String(t.icon===s)}
        @click=${()=>{this.draft={...this.draft,icon:s}}}>${J(s)}</button>`)}</div>
      <div class="actions">
        <button class="save" ?disabled=${this.loading||!he(t)} @click=${()=>this.commit()}>${e("save")}</button>
        <button @click=${()=>{this.draft=null}}>${e("cancel")}</button>
        ${t.index<this.saved.length?p`<button @click=${async()=>{await H(this,e,{title:e("remove")+" \xB7 "+t.name+"?",accept:e("remove")})&&this.commit(!0)}}>${e("remove")}</button>`:""}
      </div>`:p`<button class="add" @click=${()=>{this.base=this.revision,this.draft={index:this.saved.length,name:"",icon:"glass",ml:this.capacity||250}}}>＋ ${e("addCup")}</button>`}
    ${this.error?p`<small role="alert">${e("photoError")}</small>`:""}`}static styles=[$e,P`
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
  `]};customElements.get("brewhub-jura-cups")||customElements.define("brewhub-jura-cups",Ze);function jt(n,e){return j`<svg class="machine ${n} ${/cold|iced/i.test(e)?"iced":""}" viewBox="0 0 320 210" aria-hidden="true">
    <defs>
      <linearGradient id="steel">
        <stop stop-color="#656d75"/><stop offset=".06" stop-color="#e4ebee"/>
        <stop offset=".18" stop-color="#a8afb7"/><stop offset=".46" stop-color="#f8fafb"/>
        <stop offset=".8" stop-color="#939ca5"/><stop offset=".94" stop-color="#edf0f3"/><stop offset="1" stop-color="#646b71"/>
      </linearGradient>
      <linearGradient id="onyx" x2=".28" y2="1">
        <stop stop-color="#535c66"/><stop offset=".42" stop-color="#212730"/><stop offset="1" stop-color="#080c11"/>
      </linearGradient>
      <linearGradient id="gold">
        <stop stop-color="#815130"/><stop offset=".3" stop-color="#ffd59f"/><stop offset=".7" stop-color="#b7713a"/><stop offset="1" stop-color="#ffdea9"/>
      </linearGradient>
      <radialGradient id="lamp" cy="0" r=".98">
        <stop stop-color="#ffddaa" stop-opacity=".85"/><stop offset="1" stop-color="#e18a42" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="cup"><path d="M131 141H189Q187 175 175 176H145Q133 175 131 141"/></clipPath>
    </defs>
    <ellipse cx="160" cy="196" rx="122" ry="10" fill="#141820" opacity=".17"/>
    <rect x="68" y="12" width="184" height="186" rx="12" fill="url(#onyx)"/>
    <rect x="89" y="8" width="142" height="6" rx="3" fill="url(#steel)"/>
    <rect x="58" y="16" width="204" height="172" rx="13" fill="url(#steel)"/>
    <rect x="64" y="20" width="192" height="162" rx="9" fill="url(#onyx)"/>
    <path d="M81 180V82Q81 70 95 70H225Q239 70 239 82V180" fill="#0c1015"/>
    <path d="M81 180V82L96 95V180M239 180V82L224 95V180" fill="#30353b"/>
    <path d="M78 24H181L128 64H68V34Q68 24 78 24" fill="white" opacity=".045"/>
    <rect x="108" y="25" width="104" height="38" rx="5" fill="#050708" stroke="#616976"/>
    <g class="screen">
      ${[130,160,190].map((t,i)=>j`<g transform="translate(${t} 39)">
        <path d="M6 1Q14 1 11 5Q10 7 6 7" fill="none" stroke="#fae1c0" stroke-width="1.5"/>
        <path d="M-8 0H8L5 10H-5Z" fill="${["#e3aa70","#ffeed6","#ce885c"][i]}"/>
        <ellipse rx="8" ry="2.4" fill="#803f22" stroke="#ffdaa3"/>
        <path d="M-9 12H9" stroke="#a3a9aa"/>
      </g>`)}
      <circle cx="235" cy="44" r="3" fill="${n==="blocked"?"#ffb255":"#82e8cd"}"/>
    </g>
    <path d="M69 68H251" stroke="url(#steel)"/>
    <rect x="90" y="104" width="140" height="79" fill="url(#lamp)" class="light"/>
    <rect x="129" y="71" width="62" height="35" rx="7" fill="url(#steel)"/>
    <rect x="134" y="73" width="52" height="29" rx="4" fill="url(#onyx)"/>
    <text x="160" y="92" fill="#eee" text-anchor="middle" font-family="system-ui" font-size="12" letter-spacing="2">JURA</text>
    <path d="M150 106V115M170 106V115" stroke="url(#steel)" stroke-width="9"/>
    <rect x="59" y="180" width="202" height="13" rx="5" fill="url(#steel)"/>
    <path d="M64 184H256" stroke="#232730" stroke-width="3" stroke-dasharray="4 2"/>
    <ellipse cx="160" cy="179" rx="48" ry="5" fill="url(#steel)"/>
    <g class="pour">
      <path d="M150 115Q150 134 153 170M170 115Q170 134 167 170" stroke="#b66831" stroke-width="3" fill="none"/>
      <path class="drops" d="M150 115V143M170 115V143" stroke="#ffd091" stroke-dasharray="4 14"/>
    </g>
    <path d="M189 145C212 139 204 165 186 164" fill="none" stroke="#eef6ff" stroke-opacity=".8" stroke-width="5"/>
    <path d="M128 139H192Q190 177 175 179H145Q130 177 128 139Z" fill="#e1f3ff" fill-opacity=".29" stroke="#edf6ff" stroke-width="2"/>
    <g clip-path="url(#cup)"><g class="liquid">
      <rect x="130" y="149" width="60" height="32" fill="#522715"/>
      <ellipse cx="160" cy="150" rx="31" ry="4" fill="url(#gold)"/>
    </g></g>
    <path d="M136 144Q137 161 143 169" stroke="white" opacity=".65" stroke-width="3" fill="none"/>
    <ellipse cx="160" cy="139" rx="32" ry="3" stroke="white" fill="none" opacity=".75"/>
    ${[136,158,181].map((t,i)=>j`<path class="steam" style="animation-delay:${-.72*i}s" d="M${t} 137q-5 -5 0 -11t0 -11" fill="none" stroke="#fff9ed" stroke-width="2" stroke-linecap="round"/>`)}
  </svg>`}var St=P`
  .machine{display:block;width:100%;max-width:320px;margin:6px auto 0}
  .machine .pour,.machine .liquid,.machine .steam,.offline .screen,.offline .light{opacity:0}
  .machine .light{opacity:.35}
  .machine.offline .light{opacity:0}
  .busy .light,.busy .pour,.busy .liquid{opacity:1}
  .busy .drops{animation:flow .45s linear infinite}
  .busy .liquid{animation:fill 12s ease-out both}
  .busy .steam{animation:rise 2.2s ease-out infinite}
  .machine.iced .steam{animation:none}
  @keyframes flow{to{stroke-dashoffset:-18}}
  @keyframes fill{from{transform:translateY(30px)}to{transform:translateY(0)}}
  @keyframes rise{0%{opacity:0;transform:translateY(4px)}35%{opacity:.74}100%{opacity:0;transform:translate(4px,-16px)}}
  @media(prefers-reduced-motion:reduce){.busy .drops,.busy .steam,.busy .liquid{animation:none}}
`;var ze={en:"English",pl:"Polski",de:"Deutsch",es:"Espa\xF1ol",fr:"Fran\xE7ais",it:"Italiano",pt:"Portugu\xEAs"},Ct={jura_ready:["Ready","Gotowy","Bereit","Lista","Pr\xEAte","Pronta","Pronta"],jura_busy:["Brewing","Parzenie","Zubereitung","Preparando","Pr\xE9paration","Preparazione","Prepara\xE7\xE3o"],jura_blocked:["Not ready","Niegotowy","Nicht bereit","No disponible","Pas pr\xEAte","Non pronta","Indispon\xEDvel"],jura_offline:["No data","Brak danych","Keine Daten","Sin datos","Aucune donn\xE9e","Nessun dato","Sem dados"],jura_total:["Drinks","Napoje","Getr\xE4nke","Bebidas","Boissons","Bevande","Bebidas"],jura_filter_alert:["Replace filter","Wymie\u0144 filtr","Filter wechseln","Cambiar filtro","Changer le filtre","Sostituire filtro","Trocar filtro"],jura_descale_alert:["Descale","Odkamie\u0144 ekspres","Entkalken","Descalcificar","D\xE9tartrer","Decalcificare","Descalcificar"],jura_cappu_clean_alert:["Clean milk system","Wyczy\u015B\u0107 uk\u0142ad mleczny","Milchsystem reinigen","Limpiar sistema de leche","Nettoyer le circuit de lait","Pulire circuito latte","Limpar sistema de leite"],jura_clean_alert:["Clean machine","Wyczy\u015B\u0107 ekspres","Ger\xE4t reinigen","Limpiar cafetera","Nettoyer la machine","Pulire macchina","Limpar m\xE1quina"],jura_fill_water:["Fill water tank","Dolej wody","Wasser nachf\xFCllen","A\xF1adir agua","Ajouter de l\u2019eau","Aggiungere acqua","Adicionar \xE1gua"],jura_no_beans:["Add beans","Dosyp ziaren","Bohnen nachf\xFCllen","A\xF1adir granos","Ajouter des grains","Aggiungere chicchi","Adicionar gr\xE3os"],jura_empty_grounds:["Empty grounds","Opr\xF3\u017Cnij fusy","Trester leeren","Vaciar posos","Vider le marc","Svuotare fondi","Esvaziar borras"],jura_filter_change:["Filter","Filtr","Filter","Filtro","Filtre","Filtro","Filtro"],jura_cleaning:["Cleaning","Czyszczenie","Reinigung","Limpieza","Nettoyage","Pulizia","Limpeza"],jura_descale:["Descaling","Odkamienianie","Entkalkung","Descalcificaci\xF3n","D\xE9tartrage","Decalcificazione","Descalcifica\xE7\xE3o"],jura_cycles:["Service cycles","Cykle konserwacji","Pflegezyklen","Ciclos de mantenimiento","Cycles d\u2019entretien","Cicli di manutenzione","Ciclos de manuten\xE7\xE3o"],jura_cappu_clean:["Milk cleaning","Czyszczenie uk\u0142adu mlecznego","Milchreinigung","Limpieza de leche","Nettoyage lait","Pulizia latte","Limpeza do leite"],jura_cappu_rinse:["Milk rinse","P\u0142ukanie uk\u0142adu mlecznego","Milchsp\xFClung","Enjuague de leche","Rin\xE7age lait","Risciacquo latte","Enxaguamento do leite"],jura_coffee_rinse:["Coffee rinse","P\u0142ukanie ekspresu","Kaffeesp\xFClung","Enjuague de caf\xE9","Rin\xE7age caf\xE9","Risciacquo caff\xE8","Enxaguamento do caf\xE9"],jura_defaults:["Profile estimate. Saved settings may differ.","Szacunek z profilu. Zapisane ustawienia mog\u0105 si\u0119 r\xF3\u017Cni\u0107.","Profilwert. Gespeicherte Einstellungen k\xF6nnen abweichen.","Estimaci\xF3n del perfil. Los ajustes guardados pueden variar.","Estimation du profil. Les r\xE9glages enregistr\xE9s peuvent diff\xE9rer.","Stima del profilo. Le impostazioni salvate possono variare.","Estimativa do perfil. Os ajustes guardados podem variar."],jura_noVolume:["Volume unavailable","Brak danych o obj\u0119to\u015Bci","Volumen unbekannt","Volumen desconocido","Volume inconnu","Volume sconosciuto","Volume desconhecido"],jura_tumbler:["Glass","Szklanka","Glas","Vaso","Verre","Bicchiere","Copo"],jura_cups:["My cups","Moje szklanki","Meine Tassen","Mis tazas","Mes tasses","Le mie tazze","As minhas ch\xE1venas"],jura_cupName:["Name","Nazwa","Name","Nombre","Nom","Nome","Nome"],jura_addCup:["Add a cup","Dodaj szklank\u0119","Tasse hinzuf\xFCgen","A\xF1adir taza","Ajouter une tasse","Aggiungi tazza","Adicionar ch\xE1vena"],jura_edit:["Edit","Edytuj","Bearbeiten","Editar","Modifier","Modifica","Editar"],jura_save:["Save","Zapisz","Speichern","Guardar","Enregistrer","Salva","Guardar"],jura_cancel:["Cancel","Anuluj","Abbrechen","Cancelar","Annuler","Annulla","Cancelar"],jura_remove:["Delete","Usu\u0144","L\xF6schen","Eliminar","Supprimer","Elimina","Eliminar"],jura_espresso:["Espresso","Fili\u017Canka","Espressotasse","Espresso","Expresso","Espresso","Expresso"],jura_mug:["Mug","Kubek","Becher","Taza","Mug","Tazza","Caneca"],jura_latte:["Tall glass","Wysoka szklanka","Hohes Glas","Vaso alto","Grand verre","Bicchiere alto","Copo alto"],jura_travel:["Travel mug","Kubek termiczny","Thermobecher","Termo","Mug isotherme","Tazza termica","Copo t\xE9rmico"],jura_local:["Saved in this browser","Zapis w tej przegl\u0105darce","In diesem Browser gespeichert","Guardado en este navegador","Enregistr\xE9 dans ce navigateur","Salvato nel browser","Guardado neste navegador"],jura_storageError:["Storage unavailable. Changes are temporary.","Brak dost\u0119pu do pami\u0119ci. Zmiany s\u0105 tymczasowe.","Speicher fehlt. \xC4nderungen sind tempor\xE4r.","Sin almacenamiento. Cambios temporales.","Stockage indisponible. Modifications temporaires.","Memoria non disponibile. Modifiche temporanee.","Sem armazenamento. Altera\xE7\xF5es tempor\xE1rias."],jura_queue:["Queue","Kolejka","Warteschlange","Cola","File d\u2019attente","Coda","Fila"],jura_queueAdd:["Add to queue","Do kolejki","Zur Warteschlange","A\xF1adir a la cola","Ajouter \xE0 la file","Aggiungi alla coda","Adicionar \xE0 fila"],jura_queued:["Added to queue","Dodano do kolejki","Zur Warteschlange hinzugef\xFCgt","A\xF1adido a la cola","Ajout\xE9 \xE0 la file","Aggiunto alla coda","Adicionado \xE0 fila"],jura_nextDrink:["Next in queue","Nast\u0119pny w kolejce","Als N\xE4chstes","Siguiente en la cola","Prochain dans la file","Prossimo in coda","Seguinte na fila"],jura_brewNext:["Brew next","Przygotuj nast\u0119pny","N\xE4chstes zubereiten","Preparar siguiente","Pr\xE9parer le suivant","Prepara il prossimo","Preparar seguinte"],jura_favorites:["Favorites","Ulubione","Favoriten","Favoritos","Favoris","Preferiti","Favoritos"],jura_addFavorite:["Add to favorites","Dodaj do ulubionych","Zu Favoriten hinzuf\xFCgen","A\xF1adir a favoritos","Ajouter aux favoris","Aggiungi ai preferiti","Adicionar aos favoritos"],jura_history:["History","Historia","Verlauf","Historial","Historique","Cronologia","Hist\xF3rico"],jura_historyHint:["Commands accepted by Home Assistant; completion is not verified.","Polecenia przyj\u0119te przez Home Assistant; zako\u0144czenie parzenia nie jest sprawdzane.","Von Home Assistant angenommene Befehle; Abschluss wird nicht gepr\xFCft.","\xD3rdenes aceptadas por Home Assistant; no se verifica su finalizaci\xF3n.","Commandes accept\xE9es par Home Assistant ; leur fin n\u2019est pas v\xE9rifi\xE9e.","Comandi accettati da Home Assistant; il completamento non \xE8 verificato.","Comandos aceites pelo Home Assistant; a conclus\xE3o n\xE3o \xE9 verificada."],jura_emptyList:["No drinks yet","Brak napoj\xF3w","Noch keine Getr\xE4nke","A\xFAn no hay bebidas","Aucune boisson","Nessuna bevanda","Ainda sem bebidas"],jura_listFull:["List is full (100 drinks).","Lista jest pe\u0142na (100 napoj\xF3w).","Liste ist voll (100 Getr\xE4nke).","La lista est\xE1 llena (100 bebidas).","La liste est pleine (100 boissons).","La lista \xE8 piena (100 bevande).","A lista est\xE1 cheia (100 bebidas)."],jura_moveUp:["Move up","Przenie\u015B wy\u017Cej","Nach oben","Subir","Monter","Sposta su","Mover para cima"],jura_moveDown:["Move down","Przenie\u015B ni\u017Cej","Nach unten","Bajar","Descendre","Sposta gi\xF9","Mover para baixo"],jura_savedRecipe:["Machine recipe","Przepis ekspresu","Ger\xE4terezept","Receta de la m\xE1quina","Recette de la machine","Ricetta della macchina","Receita da m\xE1quina"],jura_customRecipe:["Customized","W\u0142asne ustawienia","Angepasst","Personalizado","Personnalis\xE9","Personalizzato","Personalizado"],jura_fitHint:["Choose a drink and enable customization to fit it to the cup.","Wybierz nap\xF3j i w\u0142\u0105cz \u201EDostosuj ten nap\xF3j\u201D, aby dopasowa\u0107 porcj\u0119.","Getr\xE4nk ausw\xE4hlen und Anpassung aktivieren.","Elige una bebida y activa la personalizaci\xF3n.","Choisissez une boisson et activez la personnalisation.","Scegli una bevanda e attiva la personalizzazione.","Escolha uma bebida e ative a personaliza\xE7\xE3o."],jura_stats:["Drink statistics","Statystyki napoj\xF3w","Getr\xE4nkestatistik","Estad\xEDsticas de bebidas","Statistiques des boissons","Statistiche bevande","Estat\xEDsticas de bebidas"],jura_noStats:["No recipe counters available","Brak dost\u0119pnych licznik\xF3w napoj\xF3w","Keine Getr\xE4nkez\xE4hler verf\xFCgbar","Sin contadores disponibles","Aucun compteur disponible","Nessun contatore disponibile","Sem contadores dispon\xEDveis"],jura_coldHint:["No Cold Brew button detected. Jura Connect 1.7.0 cannot select this mode. Use the machine display.","Nie wykryto przycisku Cold Brew. Jura Connect 1.7.0 nie udost\u0119pnia wyboru tego trybu. Wybierz go na ekranie ekspresu.","Keine Cold-Brew-Taste. Jura Connect 1.7.0 bietet diesen Modus nicht an. Am Ger\xE4t w\xE4hlen.","Sin bot\xF3n Cold Brew. Jura Connect 1.7.0 no ofrece este modo. Selecci\xF3nalo en la m\xE1quina.","Pas de bouton Cold Brew. Jura Connect 1.7.0 ne propose pas ce mode. Utilisez l\u2019\xE9cran de la machine.","Pulsante Cold Brew assente. Jura Connect 1.7.0 non offre questa modalit\xE0. Usa il display della macchina.","Sem bot\xE3o Cold Brew. Jura Connect 1.7.0 n\xE3o oferece este modo. Use o ecr\xE3 da m\xE1quina."],jura_volume:["Estimated volume","Obj\u0119to\u015B\u0107 napoju","Gesch\xE4tztes Volumen","Volumen estimado","Volume estim\xE9","Volume stimato","Volume estimado"],jura_glass:["Glass capacity","Pojemno\u015B\u0107 szklanki","Glasgr\xF6\xDFe","Capacidad del vaso","Capacit\xE9 du verre","Capacit\xE0 del bicchiere","Capacidade do copo"],jura_room:["Space left","Pozostanie","Frei","Espacio libre","Espace libre","Spazio libero","Espa\xE7o livre"],jura_overflow:["Over capacity by","Przekroczenie o","Zu viel","Exceso","D\xE9passement","Eccesso","Excesso"],jura_target:["Target","Cel","Ziel","Objetivo","Objectif","Obiettivo","Objetivo"],jura_fit:["Fit to glass","Dopasuj do szklanki","An Glas anpassen","Ajustar al vaso","Adapter au verre","Adatta al bicchiere","Ajustar ao copo"],jura_small:["Use a larger glass","Wybierz wi\u0119ksz\u0105 szklank\u0119","Gr\xF6\xDFeres Glas w\xE4hlen","Usa un vaso mayor","Choisissez un verre plus grand","Usa un bicchiere pi\xF9 grande","Use um copo maior"],jura_custom:["Customize this drink","Dostosuj ten nap\xF3j","Getr\xE4nk anpassen","Personalizar bebida","Personnaliser la boisson","Personalizza bevanda","Personalizar bebida"],jura_strength:["Strength","Moc","St\xE4rke","Intensidad","Intensit\xE9","Intensit\xE0","Intensidade"],jura_water_ml:["Water","Woda","Wasser","Agua","Eau","Acqua","\xC1gua"],jura_milk_s:["Milk","Mleko","Milch","Leche","Lait","Latte","Leite"],jura_milk_foam_s:["Milk foam","Pianka mleczna","Milchschaum","Espuma de leche","Mousse de lait","Schiuma di latte","Espuma de leite"],jura_temperature:["Temperature","Temperatura","Temperatur","Temperatura","Temp\xE9rature","Temperatura","Temperatura"],jura_grinder_ratio:["Grinder ratio","Proporcje m\u0142ynk\xF3w","Mahlwerkverh\xE4ltnis","Proporci\xF3n de molinos","Ratio des moulins","Rapporto macinini","Propor\xE7\xE3o dos moinhos"],jura_bypass_ml:["Extra water","Dodatkowa woda","Zusatzwasser","Agua adicional","Eau suppl\xE9mentaire","Acqua aggiuntiva","\xC1gua extra"],jura_low:["Low","Niska","Niedrig","Baja","Basse","Bassa","Baixa"],jura_medium:["Medium","\u015Arednia","Mittel","Media","Moyenne","Media","M\xE9dia"],jura_normal:["Normal","Normalna","Normal","Normal","Normale","Normale","Normal"],jura_high:["High","Wysoka","Hoch","Alta","Haute","Alta","Alta"],jura_energy_save:["Energy saving","Oszcz\u0119dzanie energii","Energiesparmodus","Ahorro de energ\xEDa","\xC9conomie d\u2019\xE9nergie","Risparmio energetico","Poupan\xE7a de energia"],jura_drink:["Choose a drink","Wybierz nap\xF3j","Getr\xE4nk w\xE4hlen","Elige una bebida","Choisir une boisson","Scegli una bevanda","Escolha uma bebida"],jura_brew:["Brew","Przygotuj","Zubereiten","Preparar","Pr\xE9parer","Prepara","Preparar"],jura_confirm:["Is the cup in place? Start","Czy fili\u017Canka jest pod wylewk\u0105? Uruchomi\u0107","Tasse bereit? Starten","\xBFTaza colocada? Preparar","Tasse en place ? Pr\xE9parer","Tazza pronta? Preparare","Ch\xE1vena no lugar? Preparar"],jura_sent:["Request sent","Wys\u0142ano polecenie","Anfrage gesendet","Solicitud enviada","Demande envoy\xE9e","Richiesta inviata","Pedido enviado"],jura_failed:["Request failed. Check the machine and permissions.","Nie uda\u0142o si\u0119 wys\u0142a\u0107 polecenia. Sprawd\u017A ekspres i uprawnienia.","Fehler. Ger\xE4t und Rechte pr\xFCfen.","Error. Revisa la m\xE1quina y los permisos.","\xC9chec. V\xE9rifiez la machine et les droits.","Errore. Verifica macchina e permessi.","Erro. Verifique a m\xE1quina e as permiss\xF5es."],jura_missing:["No drink buttons found","Nie znaleziono przycisk\xF3w napoj\xF3w","Keine Getr\xE4nketasten gefunden","No hay botones de bebidas","Aucun bouton de boisson","Nessun pulsante bevanda","Sem bot\xF5es de bebidas"]};function Ae(n){let e=n?.toLowerCase().split(/[-_]/)[0];return Object.hasOwn(ze,e)?e:"en"}function Je(n,e){let t=Ct[n],i=typeof t=="string"?Ct[t]:t;return i?.[Object.keys(ze).indexOf(e)]??i?.[0]??n}function Zt(n,e){let t=Ae(e);return Ie(n,t)??Je("jura_"+n,t)}var Et={filter_change:"filter",cleaning:"cleaning",descale:"descaling"},Jt={...Et,cappu_clean:"cappuccino_clean",cappu_rinse:"cappuccino_rinse",coffee_rinse:"coffee_rinse"},fe=n=>n!=null&&!["","unknown","unavailable"].includes(n),Xe=n=>Array.isArray(n)?n:typeof n=="string"?n.split(/,\s*/):[];function Pt(n,e){let{state:t,attributes:i={}}=n?.[e]??{};if(!fe(t)||i.last_poll_success===!1)return{mode:"offline",alerts:[]};let r=e.slice(0,-6),s=c=>n[r+c]?.state,a=(c,f)=>{let m=s(c)??f;return fe(m)&&Number.isFinite(+m)?+m:null},l=new Set([...Xe(i.blocking_alerts),i.brew_blocker,...Xe(i.active_alerts)]);t.endsWith("_alert")&&l.add(t);let o=i.brew_blocker,h=i.brew_ready??(t==="coffee_ready"||l.has("coffee_ready")),u=i.brewing?"busy":h&&!o?"ready":"blocked";return u==="blocked"&&![...l].some(c=>c&&c!=="coffee_ready")&&l.add(t),{mode:u,alerts:[...l].filter(c=>typeof c=="string"&&c&&c!=="coffee_ready"&&c!=="brewing"),model:fe(s("machine_type"))?s("machine_type"):"Z10",progress:i.brewing&&fe(s("brew_progress"))?s("brew_progress"):null,total:a("brew_total"),levels:Object.entries(Et).map(([c,f])=>[c,a(f+"_level",i.percents?.[c])]),cycles:Object.entries(Jt).map(([c,f])=>[c,a(f+"_cycles",i.counters?.[c])]).filter(([,c])=>c!==null)}}function je(n,e){let t=n?.states??{},i=t[e]?.attributes??{},r="button."+e.slice(7,-6)+"brew_",s=n?.entities?.[e]?.device_id,a=Xe(i.blocked_products).map(h=>String(h).toLowerCase()),l=Pt(t,e).mode==="ready"&&i.brew_ready===!0,o=[];for(let h of Object.keys(t)){if(!h.startsWith(r))continue;let u=n.entities?.[h];if(s&&u?.device_id&&s!==u.device_id||u?.platform&&u.platform!=="jura")continue;let c=h.slice(r.length);if(!c||c==="product")continue;let f="component.jura.entity.select.brew_product.state."+c,m=n.localize?.(f),g=m&&m!==f?m:c.split("_").map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ");o.push({id:h,name:g,product:c,enabled:l&&!a.includes(c)&&t[h].state!=="unavailable"})}return o.sort((h,u)=>h.name.localeCompare(u.name))}function Yt(n,e){let t=e.slice(0,-6)+"brew_",i=n?.entities?.[e]?.device_id,r=[];for(let[s,a]of Object.entries(n?.states??{})){if(!s.startsWith(t))continue;let l=s.slice(t.length),o=n.entities?.[s];if(!l||["total","progress"].includes(l)||i&&o?.device_id&&o.device_id!==i||o?.platform&&o.platform!=="jura")continue;let h=a.attributes??{};if(h.unit_of_measurement!=="brews"&&h.state_class!=="total_increasing")continue;let u=Number(a.state);if(!fe(a.state)||!Number.isSafeInteger(u)||u<0)continue;let c="component.jura.entity.select.brew_product.state."+l,f=n.localize?.(c),m=f&&f!==c?f:l.replaceAll("_"," ").replace(/\b\w/g,g=>g.toUpperCase());r.push({product:l,name:m,count:u})}return r.sort((s,a)=>a.count-s.count||s.name.localeCompare(a.name))}var Mt=new Map([["2_espresso","espresso"],["2_espressos","espresso"],["2_espressi","espresso"],["2_coffee","coffee"],["2_coffees","coffee"],["2_cafe_barista","cafe_barista"],["2_barista_lungo","barista_lungo"]]);function me(n,e,t){let i=O(n,e.entity,t),r=S(i,{},0,e);if(r)return r.total;let s=Mt.get(t);if(!s)return null;let a=S(O(n,e.entity,s),{},0,e);return a?2*a.total:null}var z=n=>n?.trim().toLowerCase()||"",Xt=["favorites","recipes","queue","history"],Ye=()=>({people:[],recipes:[],cups:[],queue:[],history:[],favorites:[]}),Se=class extends N{static properties={favoriteFor:{state:!0},recipeDraft:{state:!0},uploading:{state:!0},recipeQuery:{state:!0},picking:{state:!0},editingDrink:{state:!0},profileName:{state:!0},peopleSearch:{state:!0},view:{state:!0},busy:{state:!0},readonly:{state:!0},language:{state:!0},query:{state:!0},person:{state:!0},drafts:{state:!0},adminOnly:{state:!0},capacity:{state:!0},profile:{state:!0},values:{state:!0},custom:{state:!0},hass:{attribute:!1},config:{state:!0},selected:{state:!0},pending:{state:!0},notice:{state:!0},lists:{state:!0},storageError:{state:!0}};static getStubConfig(e){return{entity:Object.keys(e.states).find(t=>/^sensor\..+_status$/.test(t)&&(e.entities?.[t]?.platform==="jura"||e.states[t].attributes?.brew_ready!=null))||"sensor.jura_status"}}setConfig(e){if(!/^sensor\.[a-z0-9_]+_status$/.test(e.entity))throw new Error("Expected sensor.*_status");this.selected="",this.picking=!1,this.recipeDraft=null,this.recipeQuery="",this.notice="";for(let t of["cup_ml","milk_ml_per_s","foam_ml_per_s"])if(e[t]!=null&&(!Number.isFinite(e[t])||e[t]<=0))throw new Error(t);if(e.cups!==void 0&&(!Array.isArray(e.cups)||!e.cups.every(he)))throw Error("Invalid cups");this.cupKey=null,this.capacity=e.cup_ml??0,this.config=e,this.values={},this.custom=!1,this.profile=null,this.source=null,this.lists=Ye(),this.generation={},this.revision=void 0,this.drafts={},this.editingDrink=null,this.query="",this.peopleSearch="",this.profileName="",this.favoriteFor=null,this.person="";try{this.language=localStorage.getItem("brewhub.lang")}catch{}this.storageError=!1}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.sync(),3e3),this.sync()}disconnectedCallback(){clearInterval(this.timer),clearTimeout(this.flash),clearTimeout(this.noticeTimer),super.disconnectedCallback()}rpc(e){return this.hass.callWS({type:"brewhub/library",entity:this.config.entity,revision:this.revision,...e})}async sync(){if(!this.hass?.callWS||!this.config||this.pending||this.syncing)return;let e=this.generation,t=this.revision;this.syncing=!0;try{let i=await this.rpc({});if(e!==this.generation||this.pending||t!==this.revision)return;if(i.version!=="0.1.8")throw{code:"restart"};i.data&&(this.lists=i.data),this.revision=i.revision,this.adminOnly=i.admin,this.busy=i.busy,this.readonly=i.readonly,this.storageError=""}catch(i){if(e!==this.generation)return;this.storageError=i.code==="restart"?"restart":i.code==="denied"?"denied":i.code==="unknown_command"?"setup":"offlineSync",this.lists=Ye(),this.revision=void 0}finally{this.syncing=!1}}async saveLists(e,t={},i=this.revision){if(i==null||this.readonly)return this.notice="denied",!1;let r=this.generation;this.pending=!0;try{let s=await this.rpc({revision:i,data:e,...t});return this.generation!==r?!1:s.conflict?(this.notice="conflict",!1):(this.lists=s.data,this.revision=s.revision,t.admin!=null&&(this.adminOnly=t.admin),this.notice="",!0)}catch(s){return this.notice=s.code==="denied"?"denied":"failed",!1}finally{this.pending=!1,this.sync()}}async picture(e,t,i){let r=this.revision;try{let s=i?await de(i):"";await this.saveLists({...this.lists,[e]:this.lists[e].map(a=>a.uid===t.uid?{...a,photo:s}:a)},{},r)}catch{this.notice="photoError"}}toggleCup(e){if(e.index!=null){let i=this.lists.cups.map((r,s)=>s===e.index?{...r,hidden:!r.hidden}:r);return this.saveLists({...this.lists,cups:i})}let t=new Set(this.lists.hiddenPresets||[]);return e.hidden?t.delete(e.key):t.add(e.key),this.saveLists({...this.lists,hiddenPresets:[...t]})}async sizing(e,t,i,r,s){let a=S(e,t,i,this.config),l=zt(a,i,r);if(l==="ask"){let o=a.milkFit,h=a.milkTotal??a.fitted,u=o?we(a,s)+" \xB7 "+s("milk_s")+" "+a.fit.milk_s+" s \u2192 "+o.milk_s+" s. ":"";l=await H(this,s,{title:s(o?"extraMilk":"fillCup"),detail:u+a.total+" ml \u2192 \u2248 "+h+" ml \xB7 "+s("glass")+" "+i+" ml",accept:s(o?"extraMilk":"fit"),decline:s("keepSize")})?o?"milk":"fit":"keep"}return{action:l,model:a}}async selectCup(e,t,i,r){if(this.capacity=t,this.cupKey=i,!e||!t)return;let s=O(this.profile,this.config.entity,e.product),a=this.custom?this.values:{},{action:l,model:o}=await this.sizing(s,a,t,me(this.profile,this.config,e.product),r);this.selected!==e.id||this.capacity!==t||(l==="fit"||l==="milk"?(this.values={...a,...l==="milk"?o.milkFit:o.fit},this.custom=!0,this.notice="scaled"):this.notice=l==="blocked"?"small":"")}selectDrink(e,t){this.picking=!1,this.selected=e.id,this.notice="",this.custom=!1,this.values={},this.selectCup(e,this.capacity,this.cupKey,t)}async resizeOrder(e,t,i,r,s,a=null){let l=this.revision,o=this.drafts[e.uid]||{},h=o.ml?ce(e,t,this.config,o):null,u={...o,ml:0,capacity:i,cupKey:r,cup:Qe(a)};h&&(u.values=h.values);let{action:c,model:f}=await this.sizing(t,u.values||e.values,i,e.volume,s);if(l!==this.revision){this.notice="conflict";return}c==="milk"?u.values={...u.values,...f.milkFit}:c!=="keep"&&(u.ml=i),this.drafts={...this.drafts,[e.uid]:u}}orderEditor(e,t,i,r,s){let a=e.uid,l=this.drafts[a]||{},o=r?.values??e.values,h=r?.capacity??e.capacity,u=S(i,o,h,this.config),c=m=>{this.drafts={...this.drafts,[a]:{values:{...o,...m},capacity:h,cup:r?.cup??null,cupKey:l.cupKey}}},f=async()=>{let m=this.lists[t].map(g=>g.uid===a?r:g);await this.saveLists({...this.lists,[t]:m})&&(this.drafts={...this.drafts,[a]:{}},this.editingDrink=null)};return p`<div class="order-editor">
      <strong>${e.name} · ${s("custom")}</strong>
      ${ke({...e,params:i},o,s,this.hass,(m,g)=>c({[m]:g}),a)}
      ${We(u,h,s,m=>this.resizeOrder(e,i,m,null,s),c)}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.editingDrink=null,this.drafts={...this.drafts,[a]:{}}}}>${s("cancel")}</button>
        ${t!=="history"?p`<button ?disabled=${!r||!l.values&&!l.ml&&l.strength==null} @click=${f}>${s("save")}</button>`:""}
        <button ?disabled=${!r||!je(this.hass,this.config.entity).some(m=>m.product===e.product&&m.enabled)}
          @click=${()=>this.brewOrder(r,s,t==="queue")}>☕ ${s("brew")}</button>
      </div>
    </div>`}quick(e,t,i,r){let s=O(this.profile,this.config.entity,e.product),a=s.find(g=>g.field==="strength"),l=this.drafts[e.uid]||{},o=g=>{this.drafts={...this.drafts,[e.uid]:g?{...l,...g}:{}}},h=l.strength??l.values?.strength??e.values.strength??a?.default,u;try{u=ce(e,s,this.config,l)}catch{}let c=u?.cup,f=u?.capacity||l.capacity,m=(g,x)=>{g.currentTarget.closest("details").open=!1,this.resizeOrder(e,s,x.ml,x.key,i,x)};return p`<div class="quick">
      ${t==="history"&&s.length?p`<span class="next-brew">${i("nextBrew")}</span>`:""}
      ${a&&this.editingDrink!==e.uid?ke({params:[a]},{strength:h},i,this.hass,(g,x)=>o({strength:x}),"quick-"+e.uid):""}
      ${S(s,l.values||e.values,0,this.config)?p`
        <details class="cup-picker">
          <summary>${c?.photo?p`<img src=${c.photo} alt="">`:J(c?.icon||"glass")}
            ${c?.name||i("chooseCup")}${f?" \xB7 "+f+" ml":""} <span>⌄</span>
          </summary>
          <div class="cup-options">
            ${r.map(g=>p`<button class="mini" aria-pressed=${String(c?.name===g.name&&c?.ml===g.ml)} @click=${x=>m(x,g)}>
              ${g.photo?p`<img src=${g.photo} alt="">`:J(g.icon)} <span>${g.name} · ${g.ml} ml</span></button>`)}
            <label>${i("glass")} <input type="number" placeholder="ml" min="1" max="10000" .value=${String(f||"")}
              @change=${g=>this.resizeOrder(e,s,g.target.validity.valid&&g.target.valueAsNumber||0,null,i)}></label>
          </div>
        </details>`:""}
      ${s.length?p`<button class="mini customize" aria-expanded=${String(this.editingDrink===e.uid)}
        @click=${()=>{this.editingDrink=this.editingDrink===e.uid?null:e.uid}}>✎ ${i("custom")}</button>`:""}
      ${l.values||l.capacity!=null||l.ml||l.strength!=null?p`<button class="mini" @click=${()=>o(null)}>↺ ${i("reset")}</button>
        <strong>${u?u.volume==null?"":"\u2248 "+u.volume+" ml":i("small")}</strong>`:""}
    </div>`}async restore(e,t){let i=this.revision;if(!(!e||!await H(this,t,{title:t("restore")+"?",detail:e.name,accept:t("restore"),icon:"\u2191"})))try{let r=JSON.parse(await e.text());await this.saveLists(r,{},i)}catch{this.notice="failed"}}settings(e){return p`<details .open=${!!this.view}><summary>⚙ ${e("settings")}</summary>
      <select aria-label="Language" @change=${t=>{this.language=t.target.value,localStorage.setItem("brewhub.lang",this.language)}}>
        <option value="">Home Assistant</option>
        ${Object.entries(ze).map(([t,i])=>p`<option value=${t} .selected=${this.language===t}>${i}</option>`)}
      </select>
      <label class="queue-check">
        <input type="checkbox" role="switch" .checked=${!!this.lists?.confirmQueueCup}
          ?disabled=${!this.revision||this.pending||this.readonly||this.busy}
          @change=${t=>{let i=t.target.checked;t.target.checked=!i,this.saveLists({...this.lists,confirmQueueCup:i})}}>
        <span>${e("confirmQueueCup")}<small>${e("sharedMachine")}</small></span>
      </label>
      ${this.hass?.user?.is_admin&&this.revision?p`
        <p><label><input type="checkbox" .checked=${!!this.adminOnly} @change=${t=>{let i=t.target.checked;t.target.checked=!i,this.saveLists(this.lists,{admin:i})}}> ${e("admin")}</label></p>
        <button @click=${()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(this.lists)],{type:"application/json"})),t.download="BrewHub-"+this.config.entity+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}}>↓ ${e("backup")}</button>
        <label class="drop" @dragover=${t=>t.preventDefault()} @drop=${t=>{t.preventDefault(),this.restore(t.dataTransfer.files[0],e)}}>
          ↑ ${e("restore")} <input type="file" accept=".json" @change=${t=>this.restore(t.target.files[0],e)}></label>`:""}
      <pre>type: custom:brewhub-card
entity: ${this.config.entity}

type: custom:brewhub-list
entity: ${this.config.entity}
list: favorites</pre>
    </details>`}snapshot(e){let t=O(this.profile,this.config.entity,e.product),i=!!this.custom;if(i&&!t.length)throw Error("Recipe unavailable");let{entity_id:r,product:s,...a}=i?le(this.config.entity,{...e,params:t},this.values):{},l=i?S(t,a,this.capacity,this.config)?.total??null:me(this.profile,this.config,e.product),o=this.language||Ae(this.hass?.locale?.language||this.hass?.language),h=_e(this.lists,this.config.cups||[],u=>Zt(u,o)).find(u=>u.key===this.cupKey&&u.ml===this.capacity);return{cup:Qe(h),person:this.person.trim(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2),product:e.product,name:e.name,custom:i,values:a,volume:l,capacity:this.capacity||0}}async editPerson(e,t="",i=!1,r=!1){let s=this.revision,a=i?"":await H(this,e,{title:e(t?"edit":"newPerson"),initial:r?"":t||this.peopleSearch,required:!0,accept:e("save"),icon:"\u2659"});if(a==null||i&&!await H(this,e,{title:e("remove")+" \xB7 "+t+"?",detail:e("unlinkPerson"),accept:e("remove"),icon:"\u2659"}))return;if(s!==this.revision){this.notice="conflict";return}let l={...this.lists},o=l.people.find(h=>h!==t&&z(h)===z(a));if(a&&o){r&&(this.person=o),this.profileName=a,this.peopleSearch="",this.notice="duplicatePerson";return}if(l.people=t?l.people.map(h=>h===t?a:h).filter(Boolean):[...l.people,a],t)for(let h of Xt)l[h]=l[h].map(u=>z(u.person)===z(t)?{...u,person:a}:u);await this.saveLists(l,{},s)&&(this.peopleSearch="",this.profileName=a,(r||t&&z(this.person)===z(t))&&(this.person=a))}async openFavorites(e){this.favoriteFor=e,this.notice="",await this.updateComplete,this.renderRoot.querySelector(".favorite-picker").showModal()}favoritePicker(e,t){let i=this.favoriteFor;if(!i)return"";let r=new Set(this.lists.favorites.filter(a=>z(a.person)===z(i)).map(pe)),s=a=>{let l={...a,person:i},o=r.has(pe(l));return p`<button class="mini pick" ?disabled=${o||this.pending} @click=${async()=>{await this.addOrder("favorites",l)&&(this.favoriteFor=null)}}>
        ${a.photo?p`<img alt="" src=${a.photo}>`:a.symbol||K(a.product)}
        <span>${a.name}</span> ${o?"\u2713":"\uFF0B"}
      </button>`};return p`<dialog class="favorite-picker" @cancel=${()=>{this.favoriteFor=null}}>
      <strong>♡ ${e("addFavorite")} · ${i}</strong>
      ${this.notice?p`<p>${e(this.notice)}</p>`:""}
      ${this.lists.recipes.length?p`<h3>${e("recipes")}</h3>
        <div class="pick-grid">${this.lists.recipes.map(s)}</div>`:""}
      <h3>${e("total")}</h3>
      <div class="pick-grid">${t.map(a=>s({product:a.product,name:a.name,custom:!1,values:{},volume:me(this.profile,this.config,a.product),capacity:0}))}</div>
      <div class="order-actions"><button class="mini" @click=${()=>{this.favoriteFor=null}}>${e("cancel")}</button></div>
    </dialog>`}async nameRecipe(e,t=!1){try{this.notice="",this.recipeDraft={...e,edit:t,revision:this.revision},await this.updateComplete,this.renderRoot.querySelector("dialog").showModal()}catch{this.notice="failed"}}recipeDialog(e){let t=this.recipeDraft;if(!t)return"";let i=s=>{this.recipeDraft={...this.recipeDraft,...s}},r=async()=>{if(t.revision!==this.revision){this.notice="conflict";return}let{edit:s,revision:a,...l}=t;l.name=l.name.trim(),(s?await this.saveLists({...this.lists,recipes:this.lists.recipes.map(h=>h.uid===l.uid?l:h)}):await this.addOrder("recipes",l))&&(this.recipeDraft=null,this.recipeQuery="",this.query="",this.dispatchEvent(new CustomEvent("show-recipes")))};return p`<dialog @cancel=${()=>{this.recipeDraft=null}}>
      <strong>${e(t.edit?"edit":"newRecipe")} · ${t.product.replaceAll("_"," ")}</strong>
      <label>${e("cupName")} <input autofocus maxlength="100" .value=${t.name} @input=${s=>i({name:s.target.value})}></label>
      <div class="symbols">
        ${["\u2615","\u{1F95B}","\u{1F9CA}","\u{1F36B}","\u{1F36F}","\u{1F330}","\u{1F33F}","\u{1F319}"].map(s=>p`
          <button class="mini" aria-pressed=${String(t.symbol===s&&!t.photo)} @click=${()=>i({symbol:s,photo:""})}>${s}</button>`)}
        <input aria-label="Emoji" placeholder="Emoji" maxlength="12" .value=${t.symbol||""} @input=${s=>i({symbol:s.target.value,photo:""})}>
      </div>
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{let a=s.target.files[0];if(a){this.uploading=!0;try{let l=await de(a);this.recipeDraft?.uid===t.uid&&i({photo:l})}catch{this.notice="photoError"}finally{this.uploading=!1}}}}></label>
      ${t.photo?p`<img width="96" src=${t.photo} alt="">`:""}
      ${this.notice?p`<small>${e(this.notice)}</small>`:""}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.recipeDraft=null}}>${e("cancel")}</button>
        <button class="save-recipe" ?disabled=${!t.name.trim()||this.pending||this.uploading} @click=${r}>${e("save")}</button>
      </div>
    </dialog>`}async addOrder(e,t){let i={...t,uid:Date.now().toString(36)+Math.random().toString(36).slice(2),created:Date.now()},r=this.lists[e];if(e==="favorites"&&r.some(a=>pe(a)===pe(i)))return this.notice="duplicate",!1;if(e!=="history"&&r.length>=100)return this.notice="listFull",!1;let s=e==="queue"?[...r,i]:[i,...r];return this.saveLists({...this.lists,[e]:s.slice(0,100)})}removeOrder(e,t){this.saveLists({...this.lists,[e]:this.lists[e].filter(i=>i.uid!==t)})}moveOrder(e,t){let i=[...this.lists.queue],r=i.findIndex(a=>a.uid===e),s=r+t;r<0||s<0||s>=i.length||([i[r],i[s]]=[i[s],i[r]],this.saveLists({...this.lists,queue:i}))}async brewOrder(e,t,i=!1){let r=je(this.hass,this.config.entity).find(s=>s.product===e.product);r?.enabled&&await this.brew(r.id,t,e,i)}willUpdate(e){if(!e.has("lists")||!this.config||!this.lists)return;this.person&&this.revision&&!this.storageError&&(this.person=this.lists.people.find(i=>z(i)===z(this.person))||"");let t=new Set(_e(this.lists,this.config.cups||[],i=>i).filter(i=>!i.hidden).map(i=>i.key));this.cupKey&&!t.has(this.cupKey)&&(this.capacity=0,this.cupKey=null);for(let[i,r]of Object.entries(this.drafts))r.cupKey&&!t.has(r.cupKey)&&(this.drafts[i]={...r,ml:0,capacity:0,cupKey:null,cup:null})}updated(){if(this.notice&&this.notice!==this.lastNotice&&(clearTimeout(this.flash),this.flash=setTimeout(()=>{this.notice=""},5500)),this.lastNotice=this.notice,!this.hass?.callWS||!this.config)return;let e=this.hass.connection??this.hass.callWS;if(this.source===e)return;this.source=e,this.sync(),this.profile=null,this.custom=!1,this.values={};let t=this.config.entity;this.hass.callWS({type:"jura/machines"}).then(i=>{if(this.source===e&&this.config.entity===t){let r=i?.machines?.find(s=>s.entities?.status===t);r&&(this.profile={machines:[r]})}}).catch(()=>{})}getCardSize(){return 10}async brew(e,t,i=null,r=!1){if(this.pending||this.readonly||!this.revision||!this.hass?.callService)return;let s=()=>je(this.hass,this.config.entity).find(k=>k.id===e&&k.enabled),a=s();if(!a)return;let l;try{l=i??this.snapshot(a)}catch{this.notice="failed";return}let o=O(this.profile,this.config.entity,a.product),h=l.capacity,u=S(o,l.values,h,this.config),c=u?.total??me(this.profile,this.config,a.product)??l.volume;if(h&&c>h){if(!u?.fit){this.notice="small";return}l=ce(l,o,this.config,{ml:h})}let{custom:f,values:m}=l,g=S(o,m,h,this.config)?.total??c,x=this.revision,Y=[l.name===a.name?"":a.name,l.person,g?"\u2248 "+g+" ml":""].filter(Boolean).join(" \xB7 "),A=r&&this.lists.confirmQueueCup,E=l.cup,U=p`
      ${A?p`<span class="cup-preview">
        ${E?.photo?p`<img src=${E.photo} alt="">`:J(E?.icon||"mug")}
        <strong>${E?E.name+" \xB7 "+E.ml+" ml":t("suitableCup")}</strong>
      </span><strong style="display:block">${l.name}</strong>`:""}
      ${Y}${m.strength!=null?wt(m.strength,t):""}`;if(!await H(this,t,{title:A?t("cupReady"):t("confirm")+" "+l.name+"?",detail:U,accept:t(A?"cupYes":"brew")})||!s())return;if(x!==this.revision){this.notice="conflict";return}clearTimeout(this.noticeTimer),this.pending=!0,this.notice="";let w,b=!1,$=this.generation;try{let k=await this.rpc({reserve:a.product});if(!k.lease){this.notice="conflict";return}if(w=k.lease,this.generation!==$||!s())return;if(f){if(!o.length)throw Error("Recipe unavailable");let C=le(this.config.entity,{...a,params:o},m);await this.hass.callService("jura","brew",C)}else await this.hass.callService("button","press",{entity_id:e});if(b=!0,this.generation!==$)return;let X={...l,created:Date.now(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2)},q=this.lists.queue.filter(C=>!r||C.uid!==l.uid),B={...this.lists,queue:q,history:[X,...this.lists.history].slice(0,100)};if(!await this.saveLists(B,{release:w})){this.notice="unsaved";return}return w=null,i&&(this.editingDrink=null,this.drafts={...this.drafts,[i.uid]:{}}),this.notice="sent",clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>{this.notice==="sent"&&(this.notice="")},3e3),i||(this.selected="",this.values={},this.custom=!1),!0}catch(k){this.notice=b?"unsaved":k.code==="denied"?"denied":"failed"}finally{w&&this.generation===$&&await this.rpc({release:w}).catch(()=>{}),this.pending=!1}}render(){if(!this.config)return;let e=this.language||Ae(this.hass?.locale?.language||this.hass?.language),t=d=>Ie(d,e)??Je("jura_"+(d==="energy_safe"?"energy_save":d),e);if(this.storageError==="denied")return p`<ha-card role="alert">${t("denied")}</ha-card>`;let i=Pt(this.hass?.states,this.config.entity),r=je(this.hass,this.config.entity),s=Yt(this.hass,this.config.entity),a=r.find(d=>d.id===this.selected);a&&(a.params=O(this.profile,this.config.entity,a.product));let l=this.custom&&a?S(a.params,this.values,this.capacity,this.config):null,o=a&&!this.custom?me(this.profile,this.config,a.product):null,h=l||(a&&this.capacity?S(a.params,{},this.capacity,this.config):null),c=!!a&&!!this.capacity&&(l?.total??o)>this.capacity&&!S(a.params,this.custom?this.values:{},this.capacity,this.config)?.fit,f=c&&r.find(d=>d.product===Mt.get(a.product)),m=this.lists??Ye(),g=m.queue[0],x=_e(m,this.config.cups||[],t),Y=x.filter(d=>!d.hidden),A=this.view==="people",E=new Map;if(A){for(let d of m.people){let y=z(d);y.includes(z(this.peopleSearch))&&E.set(y,{name:d,favorites:0})}for(let d of m.favorites){let y=E.get(z(d.person));y&&y.favorites++}}let U=[...E.values()].sort((d,y)=>d.name.localeCompare(y.name,e)),w=E.get(z(this.profileName))??U[0],b=d=>this.view==="recipes"?[d.name,d.product,d.person||""].some(y=>z(y).includes(z(this.recipeQuery))):A?z(d.person)===z(w?.name):_t(d,this.query),$=d=>{!d?.trim()||d.trim().length>80||(this.person=d.trim(),this.profileName=this.person,this.dispatchEvent(new CustomEvent("choose-drink")))},k=d=>r.some(y=>y.product===d.product&&y.enabled),X=d=>p`<span class="order-volume">${K(d.product)}${d.volume==null?"\u2014":`\u2248 ${d.volume} ml`}</span>`,q=(d,y)=>{try{return this.addOrder(d,y)}catch{return this.notice="failed",!1}},B=(d,y)=>y.length?y.map((v,et)=>{if(!b(v))return"";let Ce=O(this.profile,this.config.entity,v.product),M;try{M=ce(v,Ce,this.config,this.drafts[v.uid])}catch{}let tt=v.photo||v.cup?.photo,Lt=()=>H(this,t,{title:t("person"),detail:v.name,people:m.people,initial:v.person||"",accept:t("save"),icon:"\u2659"});return p`<div class="order-row">
      <div class="line">
        <label class="picture" ?inert=${this.readonly} title=${t("photo")}>
          ${tt?p`<img src=${tt} alt=${v.photo?v.name:v.cup.name}>`:v.symbol||K(v.product)}
          ${this.readonly?"":p`<span class="photo-badge" aria-hidden="true">＋</span>`}
          <input type="file" aria-label=${t("photo")} accept="image/*" @change=${F=>{F.target.files[0]&&this.picture(d,v,F.target.files[0]),F.target.value=""}}>
        </label>
        <div class="order-info">
          <strong>${v.name}</strong>
          <div class="order-meta">
            ${v.volume!=null?p`<b>≈ ${v.volume} ml</b>`:""}
            <span>${t(v.custom?"customRecipe":"savedRecipe")}</span>
            ${d==="recipes"?p`<span>${r.find(F=>F.product===v.product)?.name||v.product}</span>`:""}
          </div>
          ${d==="history"?p`<small>${new Date(v.created).toLocaleString(e,{dateStyle:"medium",timeStyle:"short"})}</small>`:""}
        </div>
        <button class="mini order-person" title=${t("person")} ?disabled=${this.readonly} @click=${async()=>{let F=this.revision,Ee=await Lt();Ee==null||Ee.length>80||this.saveLists({...m,[d]:y.map(Pe=>Pe===v?{...Pe,person:Ee.trim()}:Pe)},{},F)}}>${v.person||t("person")} ✎</button>
      </div>
      ${this.readonly?"":this.quick(v,d,t,Y)}
      <div class="order-actions order-tools" ?hidden=${this.readonly}><div class="secondary-actions">
        ${d==="recipes"?p`<button class="mini recipe-name" title=${t("edit")} @click=${()=>this.nameRecipe(v,!0)}>${t("edit")}</button>`:""}
        <button class="mini save-as" title=${t("saveRecipe")} aria-label=${t("saveRecipe")} ?disabled=${!M} @click=${()=>this.nameRecipe(M)}>${t("saveRecipe")}</button>
        ${v.photo?p`<button class="mini" @click=${()=>this.picture(d,v,null)}>${t("removePhoto")}</button>`:""}
        ${d==="queue"?p`
          <button class="mini" title=${t("moveUp")} ?disabled=${!et} @click=${()=>this.moveOrder(v.uid,-1)}>↑</button>
          <button class="mini" title=${t("moveDown")} ?disabled=${et===y.length-1} @click=${()=>this.moveOrder(v.uid,1)}>↓</button>`:""}
        ${d!=="favorites"?p`<button class="mini" title=${t("addFavorite")} ?disabled=${!M} @click=${()=>q("favorites",M)}>♡ ${t("addFavorite")}</button>`:""}
        <button class="mini" title=${t("remove")} @click=${async()=>{d==="recipes"&&!await H(this,t,{title:t("remove")+" \xB7 "+v.name+"?",accept:t("remove"),icon:"\u{1F4D6}"})||this.removeOrder(d,v.uid)}}>${t("remove")}</button>
        </div><div class="repeat-actions">
          <button class="mini enqueue" ?disabled=${!M||this.pending} @click=${async()=>{await q("queue",M)&&(this.notice="queued")}}>＋ ${t("queueAdd")}</button>
          <button class="brew-again" ?disabled=${!M||!k(v)||this.pending||this.busy||this.readonly} @click=${()=>this.brewOrder(M,t,d==="queue")}>☕ ${t("brew")}</button>
        </div>
      </div>
      ${!this.readonly&&this.editingDrink===v.uid&&Ce.length?this.orderEditor(v,d,Ce,M,t):""}
      </div>`}):p`<p class="empty-list">${t("emptyList")}</p>`,C=this.localName==="brewhub-list",D=this.hasAttribute("panel"),L=D?this.view:null,ee=!D||L==="total",Nt=["recipes","people","queue","favorites","history"].includes(L),Ht=d=>A?!!w:D?d===L:!C||!this.config.list||this.config.list===d;return p`<ha-card>
      ${this.storageError&&!D?p`<p role="alert">${t(this.storageError)}</p>`:""}
      ${this.readonly?p`<p role="alert">${t("denied")}</p>`:""}
      <div class="feedback" role="status">${this.notice?t(this.notice):""}</div>
      ${this.recipeDialog(t)}
      ${this.favoritePicker(t,r)}
      <div class="workspace" ?inert=${!this.revision||this.pending||this.busy}>
      <div class="machine-box" ?hidden=${!ee}><header>
        <div><strong>${this.config.title||"Jura "+(i.model??"Z10")}</strong>
          <div class=${i.mode} role="status">● ${t(i.mode)} ${i.progress}</div>
        </div>
        ${i.total!=null?p`<aside><strong>${i.total.toLocaleString(e)}</strong>${t("total")}</aside>`:""}
      </header>
      <div ?hidden=${C}>${jt(i.mode,i.progress)}
      ${g&&!this.readonly&&this.drafts[g.uid]?.capacity==null&&!this.drafts[g.uid]?.values&&!this.drafts[g.uid]?.ml&&this.drafts[g.uid]?.strength==null?p`<div class="next-order"><div><small>${t("nextDrink")}</small><strong>${g.name} ${g.person?"\xB7 "+g.person:""}</strong>${X(g)}<small>${t(g.custom?"customRecipe":"savedRecipe")}</small></div>
        <button ?disabled=${!k(g)||this.pending||!this.hass?.callService} @click=${()=>this.brewOrder(g,t,!0)}><ha-icon icon="mdi:coffee"></ha-icon>${t("brewNext")}</button></div>`:""}
      </div></div>
      <div class="catalog" data-view=${L||""} ?hidden=${C||!ee&&L!=="cups"}>
      ${a&&!this.picking&&!C&&ee?p`
        <div class="chosen-drink">
          ${K(a.product)}<strong>${a.name}</strong>
          <button class="mini change-drink" @click=${async()=>{this.picking=!0,await this.updateComplete,this.renderRoot.querySelector(".drinks [aria-pressed=true]")?.focus({preventScroll:!0})}}>↻ ${t("changeDrink")}</button>
        </div>`:""}
      ${D&&ee&&(!a||this.picking)?p`<h2>${t("drink")}</h2>`:""}
      ${r.length&&!this.readonly?p`
        ${!a||this.picking?p`<div class="drinks" role="group" aria-label=${t("drink")}>
          ${r.map(d=>p`<button aria-pressed=${String(d===a)} ?disabled=${this.pending}
            @click=${()=>{if(d===a){this.picking=!1;return}this.selectDrink(d,t)}}>${K(d.product)}${d.name}</button>`)}
        </div>`:""}
        ${a&&!this.custom?p`<div class="preview" role="status">
          <div class="row">${a.name}<b>${o==null?"\u2014":"\u2248 "+o+" ml"}</b></div>
          <small>${o==null?t("noVolume"):t("defaults")}</small>
          ${o!=null&&this.capacity?p`<div class=${o>this.capacity?"warn":""}>
            ${o>this.capacity?t("overflow"):t("room")} ≈ ${Math.abs(o-this.capacity)} ml</div>`:""}
        </div>`:""}
        ${a?.params.length?p`
          <button class="recipe mini" aria-expanded=${String(this.custom)} ?disabled=${this.pending}
            @click=${()=>{this.custom=!this.custom,this.notice=""}}>✎ ${t("custom")} ${this.custom?"\u25B4":"\u25BE"}</button>
          ${this.custom?ke(a,this.values,t,this.hass,(d,y)=>{this.values={...this.values,[d]:y}}):""}

        `:a?p`<small class="no-profile">${t("noParams")}</small>`:""}
        ${c?p`<section class="size-warning">${t("small")}
          ${f?p`<button @click=${()=>this.selectDrink(f,t)}>${t("single")} · ${f.name}</button>`:""}
        </section>`:""}
        <details class="cups" .open=${L==="cups"||!!l}><summary>${t("cups")}${this.capacity?" \xB7 "+this.capacity+" ml":""}</summary>
          <brewhub-jura-cups .saved=${m.cups} .revision=${this.revision} .save=${(d,y)=>this.saveLists({...m,cups:d},{},y)} .catalog=${x}
            .manage=${L==="cups"} .selected=${this.cupKey} .toggle=${d=>this.toggleCup(d)}
            .capacity=${this.capacity} .t=${t} @resize-cup=${d=>{this.selectCup(a,d.detail.ml,d.detail.key,t)}}></brewhub-jura-cups>

        </details>
        ${We(l,this.capacity,t,d=>this.selectCup(a,d||0,null,t),d=>{this.values={...this.values,...d}})}
        ${!l&&h?.limit?p`<small class="dose-limit">${we(h,t)}</small>`:""}
        ${!l&&h?.milkFit?p`<button class="milk-fit" @click=${()=>{this.custom=!0,this.values={...h.milkFit}}}>${t("extraMilk")} · ≈ ${h.milkTotal} ml</button>`:""}
        <div class="person-field">
          <label for="brew-person">${t("person")}</label>
          <select id="brew-person" @change=${d=>{this.person=d.target.value}}>
            <option value="" .selected=${!this.person}>${t("noPerson")}</option>
            ${[...m.people].sort((d,y)=>d.localeCompare(y,e)).map(d=>p`
              <option value=${d} .selected=${this.person===d}>${d}</option>`)}
          </select>
          <button class="mini add-person" @click=${()=>this.editPerson(t,"",!1,!0)}>＋ ${t("newPerson")}</button>
        </div>
        <div class="row brew-actions"><span>${a?.name??t("drink")}
          ${a&&!a.enabled?" \xB7 "+t("blocked"):""}</span>
          <button class="start" ?disabled=${!a?.enabled||c||this.pending||!this.hass?.callService}
            @click=${()=>this.brew(a.id,t)}><ha-icon icon="mdi:coffee"></ha-icon> ${t("brew")}</button>
          <button ?disabled=${!a||c||this.pending} @click=${async()=>{try{await q("queue",this.snapshot(a))&&(this.notice="queued")}catch{this.notice="failed"}}}><ha-icon icon="mdi:playlist-plus"></ha-icon>${t("queueAdd")}</button>
          <button ?disabled=${!a||c} @click=${()=>{try{q("favorites",this.snapshot(a))}catch{this.notice="failed"}}}>♡ ${t("addFavorite")}</button>
          <button class="create-recipe" ?disabled=${!a||c} @click=${()=>{try{this.nameRecipe(this.snapshot(a))}catch{this.notice="failed"}}}>📖 ${t("saveRecipe")}</button>
        </div>`:this.readonly?"":p`<small>${t("missing")}</small>`}
      </div>
      <div class="order-lists" ?hidden=${D&&!Nt}>
        <datalist id="people">${m.people.map(d=>p`<option value=${d}></option>`)}</datalist>
        ${L==="recipes"?p`
          <div class="people-tools">
            <input type="search" placeholder=${t("recipeSearch")} .value=${this.recipeQuery} @input=${d=>{this.recipeQuery=d.target.value}}>
            <button class="new-recipe" @click=${()=>{this.selected="",this.values={},this.custom=!1,this.person="",this.dispatchEvent(new CustomEvent("choose-drink"))}}>＋ ${t("newRecipe")}</button>
          </div>
          <p>${t("recipeHint")}</p>
        `:A?p`
          <div class="people-tools">
            <input type="search" placeholder=${t("search")} .value=${this.peopleSearch}
              @input=${d=>{this.peopleSearch=d.target.value}}>
            <button @click=${()=>this.editPerson(t)}>＋ ${t("newPerson")}</button>
          </div>
          <div class="profiles">${U.map(d=>p`
            <button aria-pressed=${String(d===w)} @click=${()=>{this.profileName=d.name}}>
              <span>${d.name[0].toUpperCase()}</span>${d.name} · ♡ ${d.favorites}
            </button>`)}</div>
          ${w?p`<div class="people-tools"><strong>${w.name}</strong>
            <div class="order-actions">
            <button class="mini edit-person" @click=${()=>this.editPerson(t,w.name)}>✎ ${t("edit")}</button>
            <button class="mini remove-person" @click=${()=>this.editPerson(t,w.name,!0)}>× ${t("remove")}</button>
            <button class="add-person-favorite" @click=${()=>this.openFavorites(w.name)}>♡ ${t("addFavorite")}</button>
            <button class="choose-for" @click=${()=>$(w.name)}>＋ ${t("drink")}</button></div></div>`:p`<p>${t("personHint")}</p>`}
        `:p`<input type="search" list="people"  placeholder=${t("search")} .value=${this.query} @input=${d=>{this.query=d.target.value}}>`}
        ${(A?["favorites","queue","history"]:["queue","favorites","history","recipes"]).filter(Ht).map(d=>p`
          <details .open=${D||C||!!this.query.trim()}><summary>${{queue:"\u2630",favorites:"\u2661",history:"\u21B6",recipes:"\u{1F4D6}"}[d]} ${t(d)} (${m[d].filter(b).length})</summary>
          ${d==="history"?p`<small class="history-hint">${t("historyHint")}</small>`:""}${m[d].some(b)?B(d,m[d]):p`<p>${t("emptyList")}</p>`}</details>`)}
      </div></div>
      <div class="diagnostics" ?hidden=${C||!ee}>
      ${r.length&&!r.some(d=>/cold_?brew/.test(d.product))?p`
        <details><summary>❄ Cold Brew</summary><p>${t("coldHint")}</p></details>`:""}

      ${i.alerts.length?p`<section>${i.alerts.map(d=>p`<div>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(d)==="jura_"+d?d.replaceAll("_"," "):t(d)}
      </div>`)}</section>`:""}
      ${i.levels?.map(([d,y])=>p`<div class="row">
        ${t(d)}<progress max="100" .value=${y??0} aria-label=${t(d)} ?hidden=${y===null}></progress>
        <b>${y===null?"\u2014":y+"%"}</b></div>`)}
      <details class="stats"><summary>${t("stats")}</summary>
        ${i.total!=null?p`<div class="row">${t("total")}<b>${i.total.toLocaleString(e)}</b></div>`:""}
        ${s.length?s.map(({product:d,name:y,count:v})=>p`<div class="stat">
          ${K(d)}<div><div class="row">${y}<b>${v.toLocaleString(e)}</b></div>
          <progress aria-label=${y} max=${s[0].count||1} .value=${v}></progress></div>
        </div>`):p`<p>${t("noStats")}</p>`}
      </details>
      ${i.cycles?.length?p`<details><summary>${t("cycles")}</summary>
        ${i.cycles.map(([d,y])=>p`<div class="row">${t(d)}<b>${y.toLocaleString(e)}</b></div>`)}
      </details>`:""}
    </div>
    ${C||D&&L!=="settings"?"":this.settings(t)}
    </ha-card>`}static styles=[$e,St,kt,yt,P`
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
  `]};if(!customElements.get("brewhub-card")){customElements.define("brewhub-card",Se),customElements.define("brewhub-list",class extends Se{}),window.customCards??=[];for(let[n,e]of[["brewhub-card","BrewHub \xB7 Jura"],["brewhub-list","BrewHub \xB7 \u2630 \u2661 \u21B6"]])window.customCards.push({type:n,name:e,preview:!1})}export{Se as JuraZ10,Yt as brewStats,me as defaultVolume,je as drinks,Pt as juraState,Zt as panelText};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
