var Z=globalThis,J=Z.ShadowRoot&&(Z.ShadyCSS===void 0||Z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,re=Symbol(),Se=new WeakMap,B=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(J&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Se.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Se.set(t,e))}return e}toString(){return this.cssText}},je=r=>new B(typeof r=="string"?r:r+"",void 0,re),k=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,s,a)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[a+1],r[0]);return new B(t,r,re)},Ee=(r,e)=>{if(J)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=Z.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,r.appendChild(i)}},oe=J?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return je(t)})(r):r;var{is:ot,defineProperty:nt,getOwnPropertyDescriptor:lt,getOwnPropertyNames:ct,getOwnPropertySymbols:dt,getPrototypeOf:ut}=Object,Q=globalThis,ze=Q.trustedTypes,pt=ze?ze.emptyScript:"",ht=Q.reactiveElementPolyfillSupport,q=(r,e)=>r,ne={toAttribute(r,e){switch(e){case Boolean:r=r?pt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Pe=(r,e)=>!ot(r,e),Ce={attribute:!0,type:String,converter:ne,reflect:!1,useDefault:!1,hasChanged:Pe};Symbol.metadata??=Symbol("metadata"),Q.litPropertyMetadata??=new WeakMap;var j=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&nt(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:a}=lt(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:s,set(o){let h=s?.call(this);a?.call(this,o),this.requestUpdate(e,h,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ce}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let e=ut(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let t=this.properties,i=[...ct(t),...dt(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(oe(s))}else e!==void 0&&t.push(oe(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ee(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let a=(i.converter?.toAttribute!==void 0?i.converter:ne).toAttribute(t,i.type);this._$Em=e,a==null?this.removeAttribute(s):this.setAttribute(s,a),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let a=i.getPropertyOptions(s),o=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:ne;this._$Em=s;let h=o.fromAttribute(t,a.type);this[s]=h??this._$Ej?.get(s)??h,this._$Em=null}}requestUpdate(e,t,i,s=!1,a){if(e!==void 0){let o=this.constructor;if(s===!1&&(a=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Pe)(a,t)||i.useDefault&&i.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:a},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),a!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,a]of this._$Ep)this[s]=a;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,a]of i){let{wrapped:o}=a,h=this[s];o!==!0||this._$AL.has(s)||h===void 0||this.C(s,void 0,a,h)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};j.elementStyles=[],j.shadowRootOptions={mode:"open"},j[q("elementProperties")]=new Map,j[q("finalized")]=new Map,ht?.({ReactiveElement:j}),(Q.reactiveElementVersions??=[]).push("2.1.2");var me=globalThis,Me=r=>r,K=me.trustedTypes,Ne=K?K.createPolicy("lit-html",{createHTML:r=>r}):void 0,qe="$lit$",E=`lit$${Math.random().toFixed(9).slice(2)}$`,Te="?"+E,mt=`<${Te}>`,L=document,U=()=>L.createComment(""),D=r=>r===null||typeof r!="object"&&typeof r!="function",fe=Array.isArray,ft=r=>fe(r)||typeof r?.[Symbol.iterator]=="function",le=`[ 	
\f\r]`,T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Le=/-->/g,He=/>/g,M=RegExp(`>|${le}(?:([^\\s"'>=/]+)(${le}*=${le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Oe=/'/g,Re=/"/g,Ue=/^(?:script|style|textarea|title)$/i,ge=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),u=ge(1),w=ge(2),jt=ge(3),H=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),Be=new WeakMap,N=L.createTreeWalker(L,129);function De(r,e){if(!fe(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ne!==void 0?Ne.createHTML(e):e}var gt=(r,e)=>{let t=r.length-1,i=[],s,a=e===2?"<svg>":e===3?"<math>":"",o=T;for(let h=0;h<t;h++){let l=r[h],c,p,n=-1,m=0;for(;m<l.length&&(o.lastIndex=m,p=o.exec(l),p!==null);)m=o.lastIndex,o===T?p[1]==="!--"?o=Le:p[1]!==void 0?o=He:p[2]!==void 0?(Ue.test(p[2])&&(s=RegExp("</"+p[2],"g")),o=M):p[3]!==void 0&&(o=M):o===M?p[0]===">"?(o=s??T,n=-1):p[1]===void 0?n=-2:(n=o.lastIndex-p[2].length,c=p[1],o=p[3]===void 0?M:p[3]==='"'?Re:Oe):o===Re||o===Oe?o=M:o===Le||o===He?o=T:(o=M,s=void 0);let v=o===M&&r[h+1].startsWith("/>")?" ":"";a+=o===T?l+mt:n>=0?(i.push(c),l.slice(0,n)+qe+l.slice(n)+E+v):l+E+(n===-2?h:v)}return[De(r,a+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},V=class r{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let a=0,o=0,h=e.length-1,l=this.parts,[c,p]=gt(e,t);if(this.el=r.createElement(c,i),N.currentNode=this.el.content,t===2||t===3){let n=this.el.content.firstChild;n.replaceWith(...n.childNodes)}for(;(s=N.nextNode())!==null&&l.length<h;){if(s.nodeType===1){if(s.hasAttributes())for(let n of s.getAttributeNames())if(n.endsWith(qe)){let m=p[o++],v=s.getAttribute(n).split(E),f=/([.?@])?(.*)/.exec(m);l.push({type:1,index:a,name:f[2],strings:v,ctor:f[1]==="."?de:f[1]==="?"?ue:f[1]==="@"?pe:R}),s.removeAttribute(n)}else n.startsWith(E)&&(l.push({type:6,index:a}),s.removeAttribute(n));if(Ue.test(s.tagName)){let n=s.textContent.split(E),m=n.length-1;if(m>0){s.textContent=K?K.emptyScript:"";for(let v=0;v<m;v++)s.append(n[v],U()),N.nextNode(),l.push({type:2,index:++a});s.append(n[m],U())}}}else if(s.nodeType===8)if(s.data===Te)l.push({type:2,index:a});else{let n=-1;for(;(n=s.data.indexOf(E,n+1))!==-1;)l.push({type:7,index:a}),n+=E.length-1}a++}}static createElement(e,t){let i=L.createElement("template");return i.innerHTML=e,i}};function O(r,e,t=r,i){if(e===H)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,a=D(e)?void 0:e._$litDirective$;return s?.constructor!==a&&(s?._$AO?.(!1),a===void 0?s=void 0:(s=new a(r),s._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=O(r,s._$AS(r,e.values),s,i)),e}var ce=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??L).importNode(t,!0);N.currentNode=s;let a=N.nextNode(),o=0,h=0,l=i[0];for(;l!==void 0;){if(o===l.index){let c;l.type===2?c=new W(a,a.nextSibling,this,e):l.type===1?c=new l.ctor(a,l.name,l.strings,this,e):l.type===6&&(c=new he(a,this,e)),this._$AV.push(c),l=i[++h]}o!==l?.index&&(a=N.nextNode(),o++)}return N.currentNode=L,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},W=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=O(this,e,t),D(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==H&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ft(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&D(this._$AH)?this._$AA.nextSibling.data=e:this.T(L.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=V.createElement(De(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let a=new ce(s,this),o=a.u(this.options);a.p(t),this.T(o),this._$AH=a}}_$AC(e){let t=Be.get(e.strings);return t===void 0&&Be.set(e.strings,t=new V(e)),t}k(e){fe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let a of e)s===t.length?t.push(i=new r(this.O(U()),this.O(U()),this,this.options)):i=t[s],i._$AI(a),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Me(e).nextSibling;Me(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},R=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,a){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=a,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=$}_$AI(e,t=this,i,s){let a=this.strings,o=!1;if(a===void 0)e=O(this,e,t,0),o=!D(e)||e!==this._$AH&&e!==H,o&&(this._$AH=e);else{let h=e,l,c;for(e=a[0],l=0;l<a.length-1;l++)c=O(this,h[i+l],t,l),c===H&&(c=this._$AH[l]),o||=!D(c)||c!==this._$AH[l],c===$?e=$:e!==$&&(e+=(c??"")+a[l+1]),this._$AH[l]=c}o&&!s&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},de=class extends R{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}},ue=class extends R{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}},pe=class extends R{constructor(e,t,i,s,a){super(e,t,i,s,a),this.type=5}_$AI(e,t=this){if((e=O(this,e,t,0)??$)===H)return;let i=this._$AH,s=e===$&&i!==$||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,a=e!==$&&(i===$||s);s&&this.element.removeEventListener(this.name,this,i),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},he=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){O(this,e)}};var bt=me.litHtmlPolyfillSupport;bt?.(V,W),(me.litHtmlVersions??=[]).push("3.3.3");var Ve=(r,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let a=t?.renderBefore??null;i._$litPart$=s=new W(e.insertBefore(U(),a),a,void 0,t??{})}return s._$AI(r),s};var be=globalThis,A=class extends j{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ve(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return H}};A._$litElement$=!0,A.finalized=!0,be.litElementHydrateSupport?.({LitElement:A});var vt=be.litElementPolyfillSupport;vt?.({LitElement:A});(be.litElementVersions??=[]).push("4.2.2");function F(r){return r.items?.length?r.items.map(e=>e.value).sort((e,t)=>e-t):Array.from({length:Math.floor((r.max-r.min)/r.step)+1},(e,t)=>r.min+t*r.step)}function S(r,e,t,i={}){let s={water_ml:1,bypass_ml:1,milk_s:i.milk_ml_per_s??6,milk_foam_s:i.foam_ml_per_s??8},a=r.filter(f=>Object.hasOwn(s,f.field)).map(f=>({field:f.field,rate:s[f.field],value:e[f.field]??f.default,steps:F(f)}));if(!a.length||a.some(f=>f.value==null||!Number.isFinite(f.rate)||f.rate<=0))return null;let o=f=>a.reduce((y,x)=>y+(f[x.field]??x.value)*x.rate,0),h=Math.ceil(o({})),l=Math.floor(t*.9),c={parts:a,total:h,target:l};if(!l||!h)return c;let p=f=>Object.fromEntries(a.map(({field:y,value:x,steps:d})=>{let g=x>0?d.filter(b=>b>0):[0];return[y,g.reduce((b,C)=>Math.abs(C-x*f)<Math.abs(b-x*f)?C:b)]}));if(o(p(0))>l)return c;let n=0,m=Math.max(1,...a.map(f=>f.value?f.steps.at(-1)/f.value:0));for(let f=0;f<32;f++){let y=(n+m)/2;o(p(y))<=l?n=y:m=y}let v=p(n);return{...c,fit:v,fitted:Math.ceil(o(v))}}function We(r,e,t,i,s){if(!r)return"";let{parts:a,total:o,target:h,fit:l,fitted:c}=r,p=e-o;return u`<div class="glass">
    <div class="measure" aria-live="polite">${t("volume")} <strong>≈ ${o} ml</strong></div>
    <div class="layers" aria-hidden="true">
      ${a.map(n=>u`<span class=${n.field} style=${"width:"+100*n.value*n.rate/Math.max(1,o,e)+"%"}></span>`)}
      ${e?u`<i></i>`:""}
    </div>
    <small>${a.map((n,m)=>u`${m?" \xB7 ":""}${t(n.field)} ${Math.round(n.value*n.rate)} ml`)}</small>
    <label class="measure">${t("glass")} <input type="number" inputmode="numeric" min="1" step="1"
      placeholder="250" .value=${e?String(e):""}
      @input=${n=>i(n.target.validity.valid?n.target.valueAsNumber:0)}> ml</label>
    ${e?u`<div class=${o>h?"warn":""} role="status">
      ${p<0?t("overflow"):t("room")} ≈ ${Math.abs(p)} ml</div>
      <small>${t("target")} ${h} ml</small>
      ${l?u`<button class="fit" type="button" @click=${()=>s(l)}>${t("fit")} · ≈ ${c} ml</button>`:u`<div class="warn">${t("small")}</div>`}`:""}
    ${a.some(n=>n.field.endsWith("_s"))?u`<small>${a.filter(n=>n.field.endsWith("_s")).map(n=>u`${t(n.field)} ≈ ${n.rate} ml/s `)}</small>`:""}
  </div>`}var Fe=k`
  .glass{background:#b8814410;border:1px solid #b8814433;padding:12px;border-radius:14px}
  .measure{display:flex;align-items:center;gap:6px}
  .measure strong,.measure input{margin-left:auto}
  .measure input{background:var(--card-background-color,#fff);color:inherit;border:1px solid #8887;border-radius:8px;font:inherit;width:64px;padding:6px}
  label.measure{margin:10px 0}
  .glass small{display:block;opacity:.85;margin-top:5px}
  .layers{height:12px;border-radius:8px;background:#8882;display:flex;overflow:hidden;position:relative;margin:7px 0}
  .layers i{position:absolute;left:90%;height:100%;border-left:2px solid currentColor}
  .water_ml{background:#96532d}.milk_s{background:#dcad71}.milk_foam_s{background:#f5dfb9}.bypass_ml{background:#78abc8}
  .glass .fit{width:100%;margin-top:8px}
  .warn{color:var(--error-color,#b53526);font-weight:600}
`;var Ge={strength:"",temperature:"",milk_s:" s",milk_foam_s:" s",water_ml:" ml",bypass_ml:" ml",grinder_ratio:""};function z(r,e,t){return(r?.machines?.find(a=>a.entities?.status===e)?.products?.find(a=>a.name.toLowerCase()===t)?.params??[]).filter(a=>Object.hasOwn(Ge,a.field)&&(a.items?.length?a.items.every(o=>Number.isInteger(o.value)):[a.min,a.max,a.step].every(Number.isInteger)&&a.step>0&&a.max>=a.min))}function G(r,e,t){let i={entity_id:r,product:e.product};for(let s of e.params){let a=t[s.field]??s.default;if(a==null)continue;let o=Number(a),h=s.items?.length?s.items.some(l=>l.value===o):o>=s.min&&o<=s.max&&(o-s.min)%s.step===0;if(!Number.isInteger(o)||!h)throw Error("Invalid "+s.field);i[s.field]=o}return i}function Ie(r,e,t,i,s){return r.params.map(a=>{let o=e[a.field]??a.default;if(a.field==="strength"){let c=F(a);return u`<div class="strength">
        <div>${t(a.field)} <b>${o??"\u2014"}</b></div>
        <div role="radiogroup" aria-label=${t(a.field)} class="beans">
          ${c.map(p=>u`<label class="bean">
            <input type="radio" name="strength" aria-label=${String(p)} value=${p}
              .checked=${o!=null&&p===Number(o)} @change=${()=>s(a.field,p)}>
            <svg viewBox="0 0 24 28" aria-hidden="true" class=${o!=null&&p<=o?"filled":""}>
              <g transform="rotate(32 12 14)">
                <ellipse cx="12" cy="14" rx="8" ry="11" stroke-width="1.5"/>
                <path d="M12 3C5 12 19 16 12 25" stroke-width="2" fill="none"/>
              </g>
            </svg>
          </label>`)}
        </div>
      </div>`}let h=c=>{let p=c.name.toLowerCase();if(["low","normal","high","medium"].includes(p))return t(p);let n="component.jura.entity.select.brew_"+a.field+".state."+c.name,m=i.localize?.(n);return m&&m!==n?m:c.name.replaceAll("_",a.field==="grinder_ratio"?":":" ")};if(a.field==="temperature"&&a.items?.length)return u`<div class="temperature">${t(a.field)}
        <div class="temps" role="radiogroup" aria-label=${t(a.field)}>
          ${a.items.map((c,p)=>{let n=p/Math.max(1,a.items.length-1),m=n<.33?"#3786b4":n<.67?"#c88023":"#d25337";return u`<label class="temp" style=${"--heat:"+m}>
              <input type="radio" name="temperature" value=${c.value}
                .checked=${o!=null&&c.value===Number(o)}
                @change=${()=>s(a.field,c.value)}>
              <svg width="18" height="27" viewBox="0 0 18 30" aria-hidden="true">
                <path d="M5 16V6a4 4 0 0 1 8 0v10a7 7 0 1 1-8 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
                <circle cx="9" cy="22" r="4" fill="currentColor"/>
                <path d=${"M9 22V"+(16-10*n)} stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
              </svg>
              ${h(c)}
            </label>`})}
        </div>
      </div>`;let l=c=>s(a.field,Number(c.target.value));return u`<label class="param">${t(a.field)}
      ${a.items?.length?u`<select @change=${l}>
        ${o==null?u`<option value="" disabled selected>—</option>`:""}
        ${a.items.map(c=>u`<option value=${c.value} .selected=${o!=null&&c.value===Number(o)}>${h(c)}</option>`)}
      </select>`:u`<input type="range" min=${a.min} max=${a.max} step=${a.step}
        .value=${String(o??a.min)} @input=${l}>
        <output>${o==null?"\u2014":o+Ge[a.field]}</output>`}
    </label>`})}function Y(r){let e=/cold|iced/.test(r),t=e||/latte|milk|macchiato|glass/.test(r),i=/espresso|ristretto|cortado/.test(r)&&!t,s=/water|tea/.test(r),a=/milk|latte|cappu|flat|macchiato|cortado/.test(r),o=/cappu|foam/.test(r),h=t?5:i?20:13,l=t?13:i?15:19,c=h+4,p=o?7:a?5:3,n=/^milk/.test(r)?"#f6e5c7":s?"#98cde2":a?"#ba7846":"#5d301e";return w`<svg viewBox="0 0 64 50" width="56" height="44" aria-hidden="true">
    <ellipse cx="32" cy="44" rx="26" ry="3" fill="#897567" opacity=".28"/>
    ${t?"":w`<path d="M${30+l} ${c+2}q17 -4 10 8q-4 6 -13 5" fill="none" stroke="#ad9481" stroke-width="3"/>`}
    <path d="M${30-l} ${h}H${30+l}L${26+l} 39Q${25+l} 43 ${21+l} 43H${39-l}Q${35-l} 43 ${34-l} 39Z" fill="#f7ede1" stroke="#ac8d74" stroke-width="1.5"/>
    <path d="M${32-l} ${c}H${28+l}L${24+l} 39H${36-l}Z" fill="${n}"/>
    ${a?w`<path d="M${35-l} ${i?34:29}Q30 32 ${25+l} ${i?34:29}L${24+l} 39H${36-l}Z" fill="#f6dbac"/>`:""}
    <path d="M${32-l} ${c}H${28+l}v${p}q${2-l} 3 ${4-2*l} 0Z" fill="${a?"#fff9ee":s?"#c5ecfa":"#db914c"}"/>
    <path d="M${35-l} ${c+1}l3 ${35-c}" stroke="#fff" stroke-width="2" opacity=".48"/>
    ${e?[0,1,2].map(m=>w`<rect x=${22+m*5} y=${m===1?10:17} width="7" height="7" rx="2" fill="#d4f4ff" stroke="#87cfe3"/>`):[0,1].map(m=>w`<path d="M${26+m*7} ${h-2}q3 -3 0 -6" stroke="#b8997f" fill="none" stroke-linecap="round"/>`)}
    ${/double|^2|_2x/.test(r)?w`<text x="47" y="12" fill="currentColor" font-size="12">×2</text>`:""}
  </svg>`}var Ze=k`
  .temps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}
  .temp{display:flex;flex:1 0 70px;align-items:center;justify-content:center;flex-direction:column;position:relative;padding:6px 0;gap:2px;border-radius:10px;border:1px solid var(--divider-color,#8886);font-size:13px}
  .temp svg{color:var(--heat)}
  .temp:has(:checked){font-weight:700;background:color-mix(in srgb,var(--heat) 12%,transparent);box-shadow:inset 0 0 0 1px var(--heat)}
  .temp:has(:checked),.temp:hover{border-color:var(--heat)}
  .temp:has(:focus-visible){outline:2px solid var(--primary-color,#2974ab)}
  .strength b{float:right;text-align:right}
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
`;function ve(r,e,t,i={}){if(!i.ml&&i.strength==null)return r;let s={...r.values};if(i.strength!=null&&(s.strength=i.strength),i.ml){let l=S(e,s,i.ml,t);if(!l?.fit)return null;Object.assign(s,l.fit)}let{entity_id:a,product:o,...h}=G(t.entity,{...r,params:e},s);return{...r,custom:!0,values:h,capacity:i.ml||r.capacity,volume:S(e,h,0,t)?.total??null}}var ye=r=>JSON.stringify([r.product,r.custom,Object.entries(r.values).sort(),r.person?.trim().toLowerCase()||""]),$e=(r,e)=>!e.trim()||(r.person||"").toLowerCase().includes(e.trim().toLowerCase());async function X(r){if(!r||r.size>2e7||!/^image\/(jpeg|png|webp|heic|avif)$/i.test(r.type))throw Error();let e=await createImageBitmap(r),t=document.createElement("canvas");t.width=t.height=192;let i=Math.min(e.width,e.height);t.getContext("2d").drawImage(e,(e.width-i)/2,(e.height-i)/2,i,i,0,0,192,192),e.close();for(let s of[.84,.65,.45,.25]){let a=t.toDataURL("image/jpeg",s);if(a.length<=24e3)return a}throw Error()}var yt={person:"Person|Osoba|Person|Persona|Personne|Persona|Pessoa",search:"Find by person|Szukaj po osobie|Nach Person suchen|Buscar por persona|Rechercher par personne|Cerca per persona|Pesquisar por pessoa",photo:"Photo|Zdj\u0119cie|Foto|Foto|Photo|Foto|Foto",photoError:"Invalid photo|B\u0142\u0119dne zdj\u0119cie|Ung\xFCltiges Foto|Foto no v\xE1lida|Photo incorrecte|Foto non valida|Foto inv\xE1lida",settings:"Settings|Ustawienia|Einstellungen|Ajustes|Param\xE8tres|Impostazioni|Defini\xE7\xF5es",admin:"Admin-only widgets|Wid\u017Cety tylko dla administrator\xF3w|Widgets nur f\xFCr Admins|Widgets solo para administradores|Widgets r\xE9serv\xE9s aux administrateurs|Widget solo per amministratori|Widgets s\xF3 para administradores",backup:"Backup|Kopia zapasowa|Sicherung|Copia de seguridad|Sauvegarde|Backup|C\xF3pia de seguran\xE7a",restore:"Replace lists and cups from JSON|Zast\u0105p listy i kubki z pliku JSON|Listen und Tassen aus JSON ersetzen|Reemplazar listas y tazas con JSON|Remplacer listes et tasses par JSON|Sostituisci liste e tazze da JSON|Substituir listas e ch\xE1venas por JSON",denied:"Access denied|Brak uprawnie\u0144|Zugriff verweigert|Acceso denegado|Acc\xE8s refus\xE9|Accesso negato|Acesso negado",conflict:"Lists changed or busy. Retry.|Listy zmienione lub zaj\u0119te. Spr\xF3buj ponownie.|Listen ge\xE4ndert oder belegt. Erneut versuchen.|Listas modificadas u ocupadas. Reintenta.|Listes modifi\xE9es ou occup\xE9es. R\xE9essayez.|Liste modificate o occupate. Riprova.|Listas alteradas ou ocupadas. Tente novamente.",offlineSync:"No connection to BrewHub|Brak po\u0142\u0105czenia z BrewHub|Keine Verbindung zu BrewHub|Sin conexi\xF3n a BrewHub|Connexion \xE0 BrewHub indisponible|Nessuna connessione a BrewHub|Sem liga\xE7\xE3o ao BrewHub",unsaved:"Command sent. Lists not saved!|Polecenie wys\u0142ane. Nie zapisano list!|Gesendet. Listen nicht gespeichert!|Enviado. Listas sin guardar.|Envoy\xE9. Listes non enregistr\xE9es.|Inviato. Liste non salvate.|Enviado. Listas n\xE3o guardadas.",setup:"Restart HA and add the BrewHub integration|Uruchom ponownie HA i dodaj integracj\u0119 BrewHub|HA neu starten und BrewHub hinzuf\xFCgen|Reinicia HA y a\xF1ade BrewHub|Red\xE9marrez HA et ajoutez BrewHub|Riavvia HA e aggiungi BrewHub|Reinicie o HA e adicione BrewHub",duplicate:"Already in favorites|Ju\u017C w ulubionych|Bereits gespeichert|Ya en favoritos|D\xE9j\xE0 dans les favoris|Gi\xE0 nei preferiti|J\xE1 nos favoritos",reset:"Reset|Cofnij|Zur\xFCcksetzen|Restablecer|R\xE9initialiser|Ripristina|Repor"},Je=(r,e)=>yt[r]?.split("|")[["en","pl","de","es","fr","it","pt"].indexOf(e)];var Ke=["espresso","mug","glass","latte","travel"];function ee(r){return typeof r?.name=="string"&&r.name.trim().length>0&&r.name.length<=40&&Number.isSafeInteger(r.ml)&&r.ml>0&&r.ml<=1e4&&Ke.includes(r.icon)}function Qe(r){let e=r==="mug"||r==="espresso",t={espresso:20,mug:10,glass:14,latte:4,travel:7}[r],i={espresso:8,mug:7,glass:9,latte:12,travel:10}[r],s=e?35:48-i,a=r==="mug"?1:4;return w`<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="19" ry="2.5" fill="#946844" opacity=".23"/>
    ${e?w`<path d="M34 ${t+3}Q47 ${t} 43 ${t+9}Q40 ${t+14} 33 ${t+14}" fill="none" stroke="#ad8059" stroke-width="3"/>`:""}
    <path d="M${i} ${t}H${s}L${s-a} 37Q${s-a} 40 ${s-a-3} 40H${i+a+3}Q${i+a} 40 ${i+a} 37Z"
      stroke="${e?"#a16c43":"#7096a2"}" stroke-width="1.7" fill="${e?"#e7b87f":"#9cd4e655"}"/>
    <path d="M${i+4} ${t+4}L${i+a+4} 34" stroke="white" opacity=".75" stroke-width="2"/>
    ${r==="travel"?w`<rect x="8" y="4" width="32" height="6" rx="2" fill="#594438"/><path d="M12 17H36L34 30H14Z" fill="#bd8353"/>`:""}
    ${e?w`<ellipse cx="21" cy=${t} rx=${(s-i)/2} ry="3" fill="#7d4624" stroke="#f0c992"/>`:""}
  </svg>`}var we=class extends A{static properties={save:{attribute:!1},revision:{attribute:!1},loading:{state:!0},presets:{attribute:!1},capacity:{attribute:!1},t:{attribute:!1},saved:{state:!0},draft:{state:!0},error:{state:!0},selected:{state:!0}};choose(e){this.selected=e,this.dispatchEvent(new CustomEvent("resize-cup",{detail:e.ml}))}async commit(e=!1){let{index:t,...i}=this.draft;if(i.name=i.name.trim(),!e&&!ee(i))return;let s=[...this.saved];e?s.splice(t,1):s[t]=i,await this.save(s,this.base)&&(this.draft=null,e||this.choose(i))}render(){let e=this.t,t=this.draft,i=s=>u`<button class="tile" aria-pressed=${String(this.capacity===s.ml&&this.selected===s)}
      @click=${()=>this.choose(s)}>${s.photo?u`<img width="58" height="58" style="border-radius:12px" src=${s.photo} alt="">`:Qe(s.icon)}<span>${s.name}</span><b>${s.ml} ml</b></button>`;return u`<div class="grid">
      ${this.presets.map(s=>u`<div>${i(s)}</div>`)}
      ${this.saved.map((s,a)=>u`<div>${i(s)}
        <button class="edit" @click=${()=>{this.base=this.revision,this.draft={...s,index:a}}}>✎ ${e("edit")}</button></div>`)}
    </div>
    ${t?u`
      <div class="editor">
        <label>${e("cupName")}<input maxlength="40" .value=${t.name}
          @input=${s=>{this.draft={...this.draft,name:s.target.value}}}></label>
        <label>ml<input type="number" min="1" step="1" inputmode="numeric" .value=${String(t.ml||"")}
          @input=${s=>{this.draft={...this.draft,ml:s.target.valueAsNumber}}}></label>
      </div>
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{if(s.target.files.length){this.loading=!0;try{let a=await X(s.target.files[0]);this.draft&&(this.draft={...this.draft,photo:a}),this.error=!1}catch{this.error=!0}finally{this.loading=!1}}}}></label>
      ${t.photo?u`<img width="64" src=${t.photo} alt=""><button @click=${()=>{this.draft={...t,photo:""}}}>×</button>`:""}
      <div class="icons">${Ke.map(s=>u`<button aria-label=${e(s==="glass"?"tumbler":s)} aria-pressed=${String(t.icon===s)}
        @click=${()=>{this.draft={...this.draft,icon:s}}}>${Qe(s)}</button>`)}</div>
      <div class="actions">
        <button class="save" ?disabled=${this.loading||!ee(t)} @click=${()=>this.commit()}>${e("save")}</button>
        <button @click=${()=>{this.draft=null}}>${e("cancel")}</button>
        ${t.index<this.saved.length?u`<button @click=${()=>{window.confirm(e("remove")+" "+this.saved[t.index].name+"?")&&this.commit(!0)}}>${e("remove")}</button>`:""}
      </div>`:u`<button class="add" @click=${()=>{this.base=this.revision,this.draft={index:this.saved.length,name:"",icon:"glass",ml:this.capacity||250}}}>＋ ${e("addCup")}</button>`}
    ${this.error?u`<small role="alert">${e("photoError")}</small>`:""}`}static styles=k`
    :host{display:block;margin:10px 0}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(80px,100%),1fr));gap:6px}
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
  `};customElements.get("brewhub-jura-cups")||customElements.define("brewhub-jura-cups",we);function Ye(r,e){return w`<svg class="machine ${r} ${/cold|iced/i.test(e)?"iced":""}" viewBox="0 0 320 210" aria-hidden="true">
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
      ${[130,160,190].map((t,i)=>w`<g transform="translate(${t} 39)">
        <path d="M6 1Q14 1 11 5Q10 7 6 7" fill="none" stroke="#fae1c0" stroke-width="1.5"/>
        <path d="M-8 0H8L5 10H-5Z" fill="${["#e3aa70","#ffeed6","#ce885c"][i]}"/>
        <ellipse rx="8" ry="2.4" fill="#803f22" stroke="#ffdaa3"/>
        <path d="M-9 12H9" stroke="#a3a9aa"/>
      </g>`)}
      <circle cx="235" cy="44" r="3" fill="${r==="blocked"?"#ffb255":"#82e8cd"}"/>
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
    ${[136,158,181].map((t,i)=>w`<path class="steam" style="animation-delay:${-.72*i}s" d="M${t} 137q-5 -5 0 -11t0 -11" fill="none" stroke="#fff9ed" stroke-width="2" stroke-linecap="round"/>`)}
  </svg>`}var Xe=k`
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
`;var te={en:"English",pl:"Polski",de:"Deutsch",es:"Espa\xF1ol",fr:"Fran\xE7ais",it:"Italiano",pt:"Portugu\xEAs"},et={jura_ready:["Ready","Gotowy","Bereit","Lista","Pr\xEAte","Pronta","Pronta"],jura_busy:["Brewing","Parzenie","Zubereitung","Preparando","Pr\xE9paration","Preparazione","Prepara\xE7\xE3o"],jura_blocked:["Not ready","Niegotowy","Nicht bereit","No disponible","Pas pr\xEAte","Non pronta","Indispon\xEDvel"],jura_offline:["No data","Brak danych","Keine Daten","Sin datos","Aucune donn\xE9e","Nessun dato","Sem dados"],jura_total:["Drinks","Napoje","Getr\xE4nke","Bebidas","Boissons","Bevande","Bebidas"],jura_filter_alert:["Replace filter","Wymie\u0144 filtr","Filter wechseln","Cambiar filtro","Changer le filtre","Sostituire filtro","Trocar filtro"],jura_descale_alert:["Descale","Odkamie\u0144 ekspres","Entkalken","Descalcificar","D\xE9tartrer","Decalcificare","Descalcificar"],jura_cappu_clean_alert:["Clean milk system","Wyczy\u015B\u0107 uk\u0142ad mleczny","Milchsystem reinigen","Limpiar sistema de leche","Nettoyer le circuit de lait","Pulire circuito latte","Limpar sistema de leite"],jura_clean_alert:["Clean machine","Wyczy\u015B\u0107 ekspres","Ger\xE4t reinigen","Limpiar cafetera","Nettoyer la machine","Pulire macchina","Limpar m\xE1quina"],jura_fill_water:["Fill water tank","Dolej wody","Wasser nachf\xFCllen","A\xF1adir agua","Ajouter de l\u2019eau","Aggiungere acqua","Adicionar \xE1gua"],jura_no_beans:["Add beans","Dosyp ziaren","Bohnen nachf\xFCllen","A\xF1adir granos","Ajouter des grains","Aggiungere chicchi","Adicionar gr\xE3os"],jura_empty_grounds:["Empty grounds","Opr\xF3\u017Cnij fusy","Trester leeren","Vaciar posos","Vider le marc","Svuotare fondi","Esvaziar borras"],jura_filter_change:["Filter","Filtr","Filter","Filtro","Filtre","Filtro","Filtro"],jura_cleaning:["Cleaning","Czyszczenie","Reinigung","Limpieza","Nettoyage","Pulizia","Limpeza"],jura_descale:["Descaling","Odkamienianie","Entkalkung","Descalcificaci\xF3n","D\xE9tartrage","Decalcificazione","Descalcifica\xE7\xE3o"],jura_cycles:["Service cycles","Cykle konserwacji","Pflegezyklen","Ciclos de mantenimiento","Cycles d\u2019entretien","Cicli di manutenzione","Ciclos de manuten\xE7\xE3o"],jura_cappu_clean:["Milk cleaning","Czyszczenie uk\u0142adu mlecznego","Milchreinigung","Limpieza de leche","Nettoyage lait","Pulizia latte","Limpeza do leite"],jura_cappu_rinse:["Milk rinse","P\u0142ukanie uk\u0142adu mlecznego","Milchsp\xFClung","Enjuague de leche","Rin\xE7age lait","Risciacquo latte","Enxaguamento do leite"],jura_coffee_rinse:["Coffee rinse","P\u0142ukanie ekspresu","Kaffeesp\xFClung","Enjuague de caf\xE9","Rin\xE7age caf\xE9","Risciacquo caff\xE8","Enxaguamento do caf\xE9"],jura_defaults:["Profile estimate. Saved settings may differ.","Szacunek z profilu. Zapisane ustawienia mog\u0105 si\u0119 r\xF3\u017Cni\u0107.","Profilwert. Gespeicherte Einstellungen k\xF6nnen abweichen.","Estimaci\xF3n del perfil. Los ajustes guardados pueden variar.","Estimation du profil. Les r\xE9glages enregistr\xE9s peuvent diff\xE9rer.","Stima del profilo. Le impostazioni salvate possono variare.","Estimativa do perfil. Os ajustes guardados podem variar."],jura_noVolume:["Volume unavailable","Brak danych o obj\u0119to\u015Bci","Volumen unbekannt","Volumen desconocido","Volume inconnu","Volume sconosciuto","Volume desconhecido"],jura_tumbler:["Glass","Szklanka","Glas","Vaso","Verre","Bicchiere","Copo"],jura_cups:["My cups","Moje szklanki","Meine Tassen","Mis tazas","Mes tasses","Le mie tazze","As minhas ch\xE1venas"],jura_cupName:["Name","Nazwa","Name","Nombre","Nom","Nome","Nome"],jura_addCup:["Add a cup","Dodaj szklank\u0119","Tasse hinzuf\xFCgen","A\xF1adir taza","Ajouter une tasse","Aggiungi tazza","Adicionar ch\xE1vena"],jura_edit:["Edit","Edytuj","Bearbeiten","Editar","Modifier","Modifica","Editar"],jura_save:["Save","Zapisz","Speichern","Guardar","Enregistrer","Salva","Guardar"],jura_cancel:["Cancel","Anuluj","Abbrechen","Cancelar","Annuler","Annulla","Cancelar"],jura_remove:["Delete","Usu\u0144","L\xF6schen","Eliminar","Supprimer","Elimina","Eliminar"],jura_espresso:["Espresso","Fili\u017Canka","Espressotasse","Espresso","Expresso","Espresso","Expresso"],jura_mug:["Mug","Kubek","Becher","Taza","Mug","Tazza","Caneca"],jura_latte:["Tall glass","Wysoka szklanka","Hohes Glas","Vaso alto","Grand verre","Bicchiere alto","Copo alto"],jura_travel:["Travel mug","Kubek termiczny","Thermobecher","Termo","Mug isotherme","Tazza termica","Copo t\xE9rmico"],jura_local:["Saved in this browser","Zapis w tej przegl\u0105darce","In diesem Browser gespeichert","Guardado en este navegador","Enregistr\xE9 dans ce navigateur","Salvato nel browser","Guardado neste navegador"],jura_storageError:["Storage unavailable. Changes are temporary.","Brak dost\u0119pu do pami\u0119ci. Zmiany s\u0105 tymczasowe.","Speicher fehlt. \xC4nderungen sind tempor\xE4r.","Sin almacenamiento. Cambios temporales.","Stockage indisponible. Modifications temporaires.","Memoria non disponibile. Modifiche temporanee.","Sem armazenamento. Altera\xE7\xF5es tempor\xE1rias."],jura_queue:["Queue","Kolejka","Warteschlange","Cola","File d\u2019attente","Coda","Fila"],jura_queueAdd:["Add to queue","Do kolejki","Zur Warteschlange","A\xF1adir a la cola","Ajouter \xE0 la file","Aggiungi alla coda","Adicionar \xE0 fila"],jura_queued:["Added to queue","Dodano do kolejki","Zur Warteschlange hinzugef\xFCgt","A\xF1adido a la cola","Ajout\xE9 \xE0 la file","Aggiunto alla coda","Adicionado \xE0 fila"],jura_nextDrink:["Next in queue","Nast\u0119pny w kolejce","Als N\xE4chstes","Siguiente en la cola","Prochain dans la file","Prossimo in coda","Seguinte na fila"],jura_brewNext:["Brew next","Przygotuj nast\u0119pny","N\xE4chstes zubereiten","Preparar siguiente","Pr\xE9parer le suivant","Prepara il prossimo","Preparar seguinte"],jura_favorites:["Favorites","Ulubione","Favoriten","Favoritos","Favoris","Preferiti","Favoritos"],jura_addFavorite:["Add to favorites","Dodaj do ulubionych","Zu Favoriten hinzuf\xFCgen","A\xF1adir a favoritos","Ajouter aux favoris","Aggiungi ai preferiti","Adicionar aos favoritos"],jura_history:["History","Historia","Verlauf","Historial","Historique","Cronologia","Hist\xF3rico"],jura_historyHint:["Commands accepted by Home Assistant; completion is not verified.","Polecenia przyj\u0119te przez Home Assistant; zako\u0144czenie parzenia nie jest sprawdzane.","Von Home Assistant angenommene Befehle; Abschluss wird nicht gepr\xFCft.","\xD3rdenes aceptadas por Home Assistant; no se verifica su finalizaci\xF3n.","Commandes accept\xE9es par Home Assistant ; leur fin n\u2019est pas v\xE9rifi\xE9e.","Comandi accettati da Home Assistant; il completamento non \xE8 verificato.","Comandos aceites pelo Home Assistant; a conclus\xE3o n\xE3o \xE9 verificada."],jura_emptyList:["No drinks yet","Brak napoj\xF3w","Noch keine Getr\xE4nke","A\xFAn no hay bebidas","Aucune boisson","Nessuna bevanda","Ainda sem bebidas"],jura_listFull:["List is full (100 drinks).","Lista jest pe\u0142na (100 napoj\xF3w).","Liste ist voll (100 Getr\xE4nke).","La lista est\xE1 llena (100 bebidas).","La liste est pleine (100 boissons).","La lista \xE8 piena (100 bevande).","A lista est\xE1 cheia (100 bebidas)."],jura_moveUp:["Move up","Przenie\u015B wy\u017Cej","Nach oben","Subir","Monter","Sposta su","Mover para cima"],jura_moveDown:["Move down","Przenie\u015B ni\u017Cej","Nach unten","Bajar","Descendre","Sposta gi\xF9","Mover para baixo"],jura_savedRecipe:["Machine recipe","Przepis ekspresu","Ger\xE4terezept","Receta de la m\xE1quina","Recette de la machine","Ricetta della macchina","Receita da m\xE1quina"],jura_customRecipe:["Customized","W\u0142asne ustawienia","Angepasst","Personalizado","Personnalis\xE9","Personalizzato","Personalizado"],jura_fitHint:["Choose a drink and enable customization to fit it to the cup.","Wybierz nap\xF3j i w\u0142\u0105cz \u201EDostosuj ten nap\xF3j\u201D, aby dopasowa\u0107 porcj\u0119.","Getr\xE4nk ausw\xE4hlen und Anpassung aktivieren.","Elige una bebida y activa la personalizaci\xF3n.","Choisissez une boisson et activez la personnalisation.","Scegli una bevanda e attiva la personalizzazione.","Escolha uma bebida e ative a personaliza\xE7\xE3o."],jura_stats:["Drink statistics","Statystyki napoj\xF3w","Getr\xE4nkestatistik","Estad\xEDsticas de bebidas","Statistiques des boissons","Statistiche bevande","Estat\xEDsticas de bebidas"],jura_noStats:["No recipe counters available","Brak dost\u0119pnych licznik\xF3w napoj\xF3w","Keine Getr\xE4nkez\xE4hler verf\xFCgbar","Sin contadores disponibles","Aucun compteur disponible","Nessun contatore disponibile","Sem contadores dispon\xEDveis"],jura_coldHint:["No Cold Brew button detected. Jura Connect 1.7.0 cannot select this mode. Use the machine display.","Nie wykryto przycisku Cold Brew. Jura Connect 1.7.0 nie udost\u0119pnia wyboru tego trybu. Wybierz go na ekranie ekspresu.","Keine Cold-Brew-Taste. Jura Connect 1.7.0 bietet diesen Modus nicht an. Am Ger\xE4t w\xE4hlen.","Sin bot\xF3n Cold Brew. Jura Connect 1.7.0 no ofrece este modo. Selecci\xF3nalo en la m\xE1quina.","Pas de bouton Cold Brew. Jura Connect 1.7.0 ne propose pas ce mode. Utilisez l\u2019\xE9cran de la machine.","Pulsante Cold Brew assente. Jura Connect 1.7.0 non offre questa modalit\xE0. Usa il display della macchina.","Sem bot\xE3o Cold Brew. Jura Connect 1.7.0 n\xE3o oferece este modo. Use o ecr\xE3 da m\xE1quina."],jura_volume:["Estimated volume","Obj\u0119to\u015B\u0107 napoju","Gesch\xE4tztes Volumen","Volumen estimado","Volume estim\xE9","Volume stimato","Volume estimado"],jura_glass:["Glass capacity","Pojemno\u015B\u0107 szklanki","Glasgr\xF6\xDFe","Capacidad del vaso","Capacit\xE9 du verre","Capacit\xE0 del bicchiere","Capacidade do copo"],jura_room:["Space left","Pozostanie","Frei","Espacio libre","Espace libre","Spazio libero","Espa\xE7o livre"],jura_overflow:["Over capacity by","Przekroczenie o","Zu viel","Exceso","D\xE9passement","Eccesso","Excesso"],jura_target:["Limit with 10% headroom","Limit z zapasem 10%","Limit mit 10 % Reserve","L\xEDmite con margen del 10 %","Limite avec marge de 10 %","Limite con margine del 10%","Limite com margem de 10 %"],jura_fit:["Fit to glass","Dopasuj do szklanki","An Glas anpassen","Ajustar al vaso","Adapter au verre","Adatta al bicchiere","Ajustar ao copo"],jura_small:["Use a larger glass","Wybierz wi\u0119ksz\u0105 szklank\u0119","Gr\xF6\xDFeres Glas w\xE4hlen","Usa un vaso mayor","Choisissez un verre plus grand","Usa un bicchiere pi\xF9 grande","Use um copo maior"],jura_custom:["Customize this drink","Dostosuj ten nap\xF3j","Getr\xE4nk anpassen","Personalizar bebida","Personnaliser la boisson","Personalizza bevanda","Personalizar bebida"],jura_strength:["Strength","Moc","St\xE4rke","Intensidad","Intensit\xE9","Intensit\xE0","Intensidade"],jura_water_ml:["Water","Woda","Wasser","Agua","Eau","Acqua","\xC1gua"],jura_milk_s:["Milk","Mleko","Milch","Leche","Lait","Latte","Leite"],jura_milk_foam_s:["Milk foam","Pianka mleczna","Milchschaum","Espuma de leche","Mousse de lait","Schiuma di latte","Espuma de leite"],jura_temperature:["Temperature","Temperatura","Temperatur","Temperatura","Temp\xE9rature","Temperatura","Temperatura"],jura_grinder_ratio:["Grinder ratio","Proporcje m\u0142ynk\xF3w","Mahlwerkverh\xE4ltnis","Proporci\xF3n de molinos","Ratio des moulins","Rapporto macinini","Propor\xE7\xE3o dos moinhos"],jura_bypass_ml:["Extra water","Dodatkowa woda","Zusatzwasser","Agua adicional","Eau suppl\xE9mentaire","Acqua aggiuntiva","\xC1gua extra"],jura_low:["Low","Niska","Niedrig","Baja","Basse","Bassa","Baixa"],jura_medium:["Medium","\u015Arednia","Mittel","Media","Moyenne","Media","M\xE9dia"],jura_normal:["Normal","Normalna","Normal","Normal","Normale","Normale","Normal"],jura_high:["High","Wysoka","Hoch","Alta","Haute","Alta","Alta"],jura_energy_save:["Energy saving","Oszcz\u0119dzanie energii","Energiesparmodus","Ahorro de energ\xEDa","\xC9conomie d\u2019\xE9nergie","Risparmio energetico","Poupan\xE7a de energia"],jura_drink:["Choose a drink","Wybierz nap\xF3j","Getr\xE4nk w\xE4hlen","Elige una bebida","Choisir une boisson","Scegli una bevanda","Escolha uma bebida"],jura_brew:["Brew","Przygotuj","Zubereiten","Preparar","Pr\xE9parer","Prepara","Preparar"],jura_confirm:["Is the cup in place? Start","Czy fili\u017Canka jest pod wylewk\u0105? Uruchomi\u0107","Tasse bereit? Starten","\xBFTaza colocada? Preparar","Tasse en place ? Pr\xE9parer","Tazza pronta? Preparare","Ch\xE1vena no lugar? Preparar"],jura_sent:["Request sent","Wys\u0142ano polecenie","Anfrage gesendet","Solicitud enviada","Demande envoy\xE9e","Richiesta inviata","Pedido enviado"],jura_failed:["Request failed. Check the machine and permissions.","Nie uda\u0142o si\u0119 wys\u0142a\u0107 polecenia. Sprawd\u017A ekspres i uprawnienia.","Fehler. Ger\xE4t und Rechte pr\xFCfen.","Error. Revisa la m\xE1quina y los permisos.","\xC9chec. V\xE9rifiez la machine et les droits.","Errore. Verifica macchina e permessi.","Erro. Verifique a m\xE1quina e as permiss\xF5es."],jura_missing:["No drink buttons found","Nie znaleziono przycisk\xF3w napoj\xF3w","Keine Getr\xE4nketasten gefunden","No hay botones de bebidas","Aucun bouton de boisson","Nessun pulsante bevanda","Sem bot\xF5es de bebidas"]};function tt(r){let e=r?.toLowerCase().split(/[-_]/)[0];return Object.hasOwn(te,e)?e:"en"}function it(r,e){let t=et[r],i=typeof t=="string"?et[t]:t;return i?.[Object.keys(te).indexOf(e)]??i?.[0]??r}var st={filter_change:"filter",cleaning:"cleaning",descale:"descaling"},$t={...st,cappu_clean:"cappuccino_clean",cappu_rinse:"cappuccino_rinse",coffee_rinse:"coffee_rinse"},I=r=>r!=null&&!["","unknown","unavailable"].includes(r),Ae=r=>Array.isArray(r)?r:typeof r=="string"?r.split(/,\s*/):[];function at(r,e){let{state:t,attributes:i={}}=r?.[e]??{};if(!I(t)||i.last_poll_success===!1)return{mode:"offline",alerts:[]};let s=e.slice(0,-6),a=n=>r[s+n]?.state,o=(n,m)=>{let v=a(n)??m;return I(v)&&Number.isFinite(+v)?+v:null},h=new Set([...Ae(i.blocking_alerts),i.brew_blocker,...Ae(i.active_alerts)]);t.endsWith("_alert")&&h.add(t);let l=i.brew_blocker,c=i.brew_ready??(t==="coffee_ready"||h.has("coffee_ready")),p=i.brewing?"busy":c&&!l?"ready":"blocked";return p==="blocked"&&![...h].some(n=>n&&n!=="coffee_ready")&&h.add(t),{mode:p,alerts:[...h].filter(n=>typeof n=="string"&&n&&n!=="coffee_ready"&&n!=="brewing"),model:I(a("machine_type"))?a("machine_type"):"Z10",progress:i.brewing&&I(a("brew_progress"))?a("brew_progress"):null,total:o("brew_total"),levels:Object.entries(st).map(([n,m])=>[n,o(m+"_level",i.percents?.[n])]),cycles:Object.entries($t).map(([n,m])=>[n,o(m+"_cycles",i.counters?.[n])]).filter(([,n])=>n!==null)}}function xe(r,e){let t=r?.states??{},i=t[e]?.attributes??{},s="button."+e.slice(7,-6)+"brew_",a=r?.entities?.[e]?.device_id,o=Ae(i.blocked_products).map(c=>String(c).toLowerCase()),h=at(t,e).mode==="ready"&&i.brew_ready===!0,l=[];for(let c of Object.keys(t)){if(!c.startsWith(s))continue;let p=r.entities?.[c];if(a&&p?.device_id&&a!==p.device_id||p?.platform&&p.platform!=="jura")continue;let n=c.slice(s.length);if(!n||n==="product")continue;let m="component.jura.entity.select.brew_product.state."+n,v=r.localize?.(m),f=v&&v!==m?v:n.split("_").map(y=>y.charAt(0).toUpperCase()+y.slice(1)).join(" ");l.push({id:c,name:f,product:n,enabled:h&&!o.includes(n)&&t[c].state!=="unavailable"})}return l.sort((c,p)=>c.name.localeCompare(p.name))}function wt(r,e){let t=e.slice(0,-6)+"brew_",i=r?.entities?.[e]?.device_id,s=[];for(let[a,o]of Object.entries(r?.states??{})){if(!a.startsWith(t))continue;let h=a.slice(t.length),l=r.entities?.[a];if(!h||["total","progress"].includes(h)||i&&l?.device_id&&l.device_id!==i||l?.platform&&l.platform!=="jura")continue;let c=o.attributes??{};if(c.unit_of_measurement!=="brews"&&c.state_class!=="total_increasing")continue;let p=Number(o.state);if(!I(o.state)||!Number.isSafeInteger(p)||p<0)continue;let n="component.jura.entity.select.brew_product.state."+h,m=r.localize?.(n),v=m&&m!==n?m:h.replaceAll("_"," ").replace(/\b\w/g,f=>f.toUpperCase());s.push({product:h,name:v,count:p})}return s.sort((a,o)=>o.count-a.count||a.name.localeCompare(o.name))}var xt=new Map([["2_espresso","espresso"],["2_espressos","espresso"],["2_espressi","espresso"],["2_coffee","coffee"],["2_coffees","coffee"],["2_cafe_barista","cafe_barista"],["2_barista_lungo","barista_lungo"]]);function _e(r,e,t){let i=z(r,e.entity,t),s=S(i,{},0,e);if(s)return s.total;let a=xt.get(t);if(!a)return null;let o=S(z(r,e.entity,a),{},0,e);return o?2*o.total:null}var ke=()=>({cups:[],queue:[],history:[],favorites:[]}),ie=class extends A{static properties={busy:{state:!0},readonly:{state:!0},language:{state:!0},query:{state:!0},person:{state:!0},drafts:{state:!0},adminOnly:{state:!0},capacity:{state:!0},profile:{state:!0},values:{state:!0},custom:{state:!0},hass:{attribute:!1},config:{state:!0},selected:{state:!0},pending:{state:!0},notice:{state:!0},lists:{state:!0},storageError:{state:!0}};static getStubConfig(e){return{entity:Object.keys(e.states).find(t=>/^sensor\..+_status$/.test(t)&&(e.entities?.[t]?.platform==="jura"||e.states[t].attributes?.brew_ready!=null))||"sensor.jura_status"}}setConfig(e){if(!/^sensor\.[a-z0-9_]+_status$/.test(e.entity))throw new Error("Expected sensor.*_status");this.selected="",this.notice="";for(let t of["cup_ml","milk_ml_per_s","foam_ml_per_s"])if(e[t]!=null&&(!Number.isFinite(e[t])||e[t]<=0))throw new Error(t);if(e.cups!==void 0&&(!Array.isArray(e.cups)||!e.cups.every(ee)))throw Error("Invalid cups");this.capacity=e.cup_ml??0,this.config=e,this.values={},this.custom=!1,this.profile=null,this.source=null,this.lists=ke(),this.generation={},this.revision=void 0,this.drafts={},this.query="",this.person="";try{this.language=localStorage.getItem("brewhub.lang")}catch{}this.storageError=!1}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.sync(),3e3),this.sync()}disconnectedCallback(){clearInterval(this.timer),clearTimeout(this.flash),clearTimeout(this.noticeTimer),super.disconnectedCallback()}rpc(e){return this.hass.callWS({type:"brewhub/library",entity:this.config.entity,revision:this.revision,...e})}async sync(){if(!this.hass?.callWS||!this.config||this.pending||this.syncing)return;let e=this.generation,t=this.revision;this.syncing=!0;try{let i=await this.rpc({});if(e!==this.generation||this.pending||t!==this.revision)return;if(i.version!=="0.1.0")throw{code:"unknown_command"};i.data&&(this.lists=i.data),this.revision=i.revision,this.adminOnly=i.admin,this.busy=i.busy,this.readonly=i.readonly,this.storageError=""}catch(i){if(e!==this.generation)return;this.storageError=i.code==="denied"?"denied":i.code==="unknown_command"?"setup":"offlineSync",this.lists=ke(),this.revision=void 0}finally{this.syncing=!1}}async saveLists(e,t={},i=this.revision){if(i==null||this.readonly)return this.notice="denied",!1;let s=this.generation;this.pending=!0;try{let a=await this.rpc({revision:i,data:e,...t});return this.generation!==s?!1:a.conflict?(this.notice="conflict",!1):(this.lists=a.data,this.revision=a.revision,t.admin!=null&&(this.adminOnly=t.admin),this.notice="",!0)}catch(a){return this.notice=a.code==="denied"?"denied":"failed",!1}finally{this.pending=!1,this.sync()}}async picture(e,t,i){let s=this.revision;try{let a=i?await X(i):"";await this.saveLists({...this.lists,[e]:this.lists[e].map(o=>o.uid===t.uid?{...o,photo:a}:o)},{},s)}catch{this.notice="photoError"}}quick(e,t,i){let s=z(this.profile,this.config.entity,e.product),a=s.find(n=>n.field==="strength"),o=this.drafts[e.uid]||{},h=n=>{this.drafts={...this.drafts,[e.uid]:n?{...o,...n}:{}}},l=[...this.lists.cups,...this.config.cups||[]],c=o.strength??e.values.strength??a?.default,p;try{p=ve(e,s,this.config,o)}catch{}return u`<div class="quick">
      ${a?u`<label>${i("strength")} <select @change=${n=>h({strength:+n.target.value})}>
        ${F(a).map(n=>u`<option .selected=${c===n} value=${n}>${n}</option>`)}
      </select></label>`:""}
      ${S(s,e.values,0,this.config)?u`
        <label>${i("fit")} <input type="number" placeholder="ml" min="1" max="10000" .value=${String(o.ml||"")}
          @input=${n=>h({ml:n.target.valueAsNumber||0})}></label>
        ${l.map(n=>u`<button class="mini" aria-pressed=${String(n.ml===o.ml)} @click=${()=>h({ml:n.ml})}>
          ${n.photo?u`<img src=${n.photo} alt="">`:"\u2615"} ${n.name} · ${n.ml} ml</button>`)}`:""}
      ${o.ml||o.strength!=null?u`<button class="mini" @click=${()=>h(null)}>↺ ${i("reset")}</button>
        <strong>${p?p.volume==null?"":"\u2248 "+p.volume+" ml":i("small")}</strong>`:""}
    </div>`}async restore(e,t){if(!e||!confirm(t("restore")+"?"))return;let i=this.revision;try{let s=JSON.parse(await e.text());await this.saveLists(s,{},i)}catch{this.notice="failed"}}settings(e){return u`<details><summary>⚙ ${e("settings")}</summary>
      <select aria-label="Language" @change=${t=>{this.language=t.target.value,localStorage.setItem("brewhub.lang",this.language)}}>
        <option value="">Home Assistant</option>
        ${Object.entries(te).map(([t,i])=>u`<option value=${t} .selected=${this.language===t}>${i}</option>`)}
      </select>
      ${this.hass?.user?.is_admin&&this.revision?u`
        <p><label><input type="checkbox" .checked=${!!this.adminOnly} @change=${t=>{let i=t.target.checked;t.target.checked=!i,this.saveLists(this.lists,{admin:i})}}> ${e("admin")}</label></p>
        <button @click=${()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(this.lists)],{type:"application/json"})),t.download="BrewHub-"+this.config.entity+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}}>↓ ${e("backup")}</button>
        <label class="drop" @dragover=${t=>t.preventDefault()} @drop=${t=>{t.preventDefault(),this.restore(t.dataTransfer.files[0],e)}}>
          ↑ ${e("restore")} <input type="file" accept=".json" @change=${t=>this.restore(t.target.files[0],e)}></label>`:""}
      <pre>type: custom:brewhub-card
entity: ${this.config.entity}

type: custom:brewhub-list
entity: ${this.config.entity}
list: favorites</pre>
    </details>`}snapshot(e){let t=z(this.profile,this.config.entity,e.product),i=!!this.custom;if(i&&!t.length)throw Error("Recipe unavailable");let{entity_id:s,product:a,...o}=i?G(this.config.entity,{...e,params:t},this.values):{},h=i?S(t,o,this.capacity,this.config)?.total??null:_e(this.profile,this.config,e.product);return{person:this.person.trim(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2),product:e.product,name:e.name,custom:i,values:o,volume:h,capacity:this.capacity||0}}async addOrder(e,t){let i={...t,uid:Date.now().toString(36)+Math.random().toString(36).slice(2),created:Date.now()},s=this.lists[e];if(e==="favorites"&&s.some(o=>ye(o)===ye(i)))return this.notice="duplicate",!1;if(e!=="history"&&s.length>=100)return this.notice="listFull",!1;let a=e==="queue"?[...s,i]:[i,...s];return this.saveLists({...this.lists,[e]:a.slice(0,100)})}removeOrder(e,t){this.saveLists({...this.lists,[e]:this.lists[e].filter(i=>i.uid!==t)})}moveOrder(e,t){let i=[...this.lists.queue],s=i.findIndex(o=>o.uid===e),a=s+t;s<0||a<0||a>=i.length||([i[s],i[a]]=[i[a],i[s]],this.saveLists({...this.lists,queue:i}))}async brewOrder(e,t,i=!1){let s=xe(this.hass,this.config.entity).find(a=>a.product===e.product);s?.enabled&&await this.brew(s.id,t,e,i)}updated(){if(this.notice&&this.notice!==this.lastNotice&&(clearTimeout(this.flash),this.flash=setTimeout(()=>{this.notice=""},5500)),this.lastNotice=this.notice,!this.hass?.callWS||!this.config)return;let e=this.hass.connection??this.hass.callWS;if(this.source===e)return;this.source=e,this.sync(),this.profile=null,this.custom=!1,this.values={};let t=this.config.entity;this.hass.callWS({type:"jura/machines"}).then(i=>{if(this.source===e&&this.config.entity===t){let s=i?.machines?.find(a=>a.entities?.status===t);s&&(this.profile={machines:[s]})}}).catch(()=>{})}getCardSize(){return 10}async brew(e,t,i=null,s=!1){if(this.pending||this.readonly||!this.revision||!this.hass?.callService)return;let a=()=>xe(this.hass,this.config.entity).find(g=>g.id===e&&g.enabled),o=a();if(!o)return;let h;try{h=i??this.snapshot(o)}catch{this.notice="failed";return}let l=z(this.profile,this.config.entity,o.product),c=i?.custom??this.custom,p=i?.values??this.values,n=i?.capacity??this.capacity,m=c?S(l,p,n,this.config):null,v=c?m?.total:_e(this.profile,this.config,o.product),f=n&&v>n?t("overflow")+" \u2248 "+(v-n)+" ml. ":"";if(!window.confirm(f+t("confirm")+" "+o.name+(h.person?" \xB7 "+h.person:"")+(v?" \xB7 \u2248 "+v+" ml":"")+(p.strength!=null?" \xB7 "+t("strength")+" "+p.strength:"")+"?")||!a())return;clearTimeout(this.noticeTimer),this.pending=!0,this.notice="";let y,x=!1,d=this.generation;try{let g=await this.rpc({reserve:o.product});if(!g.lease){this.notice="conflict";return}if(y=g.lease,this.generation!==d||!a())return;if(c){if(!l.length)throw Error("Recipe unavailable");let _=G(this.config.entity,{...o,params:l},p);await this.hass.callService("jura","brew",_)}else await this.hass.callService("button","press",{entity_id:e});if(x=!0,this.generation!==d)return;let b={...h,created:Date.now(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2)},C=this.lists.queue.filter(_=>!s||_.uid!==h.uid),se={...this.lists,queue:C,history:[b,...this.lists.history].slice(0,100)};if(!await this.saveLists(se,{release:y})){this.notice="unsaved";return}return y=null,this.notice="sent",clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>{this.notice==="sent"&&(this.notice="")},3e3),this.selected="",this.values={},this.custom=!1,!0}catch(g){this.notice=x?"unsaved":g.code==="denied"?"denied":"failed"}finally{y&&this.generation===d&&await this.rpc({release:y}).catch(()=>{}),this.pending=!1}}render(){if(!this.config)return;let e=this.language||tt(this.hass?.locale?.language||this.hass?.language),t=d=>Je(d,e)??it("jura_"+(d==="energy_safe"?"energy_save":d),e);if(this.storageError==="denied")return u`<ha-card role="alert">${t("denied")}</ha-card>`;let i=at(this.hass?.states,this.config.entity),s=xe(this.hass,this.config.entity),a=wt(this.hass,this.config.entity),o=s.find(d=>d.id===this.selected);o&&(o.params=z(this.profile,this.config.entity,o.product));let h=this.custom&&o?S(o.params,this.values,this.capacity,this.config):null,l=o&&!this.custom?_e(this.profile,this.config,o.product):null,c=this.lists??ke(),p=c.queue[0],n=d=>s.some(g=>g.product===d.product&&g.enabled),m=d=>u`<span class="order-volume">${Y(d.product)}${d.volume==null?"\u2014":`\u2248 ${d.volume} ml`}</span>`,v=(d,g)=>{try{return this.addOrder(d,g)}catch{return this.notice="failed",!1}},f=(d,g)=>g.length?g.map((b,C)=>{if(!$e(b,this.query))return"";let se=z(this.profile,this.config.entity,b.product),_;try{_=ve(b,se,this.config,this.drafts[b.uid])}catch{}let rt=()=>prompt(t("person"),b.person||"");return u`<div class="order-row">
      <div class="line">
        <label class="picture" ?inert=${this.readonly} title=${t("photo")}>
          ${b.photo?u`<img src=${b.photo} alt=${b.name}>`:"\u{1F4F7}"}
          <input type="file" aria-label=${t("photo")} accept="image/*" @change=${P=>{P.target.files[0]&&this.picture(d,b,P.target.files[0]),P.target.value=""}}>
        </label>
        <div class="order-info"><strong>${b.name}</strong>${m(b)}
          <small>${t(b.custom?"customRecipe":"savedRecipe")}</small>
          ${d==="history"?u`<small>${new Date(b.created).toLocaleString(e)}</small>`:""}
        </div>
        <button class="mini" ?disabled=${this.readonly} @click=${()=>{let P=rt();P==null||P.length>80||this.saveLists({...c,[d]:g.map(ae=>ae===b?{...ae,person:P.trim()}:ae)})}}>♙ ${b.person||t("person")} ✎</button>
      </div>
      ${this.readonly?"":this.quick(b,d,t)}
      <div class="order-actions" ?hidden=${this.readonly}>
        ${b.photo?u`<button class="mini" @click=${()=>this.picture(d,b,null)}>📷 ×</button>`:""}
        ${d==="queue"?u`
          <button class="mini" title=${t("moveUp")} ?disabled=${!C} @click=${()=>this.moveOrder(b.uid,-1)}>↑</button>
          <button class="mini" title=${t("moveDown")} ?disabled=${C===g.length-1} @click=${()=>this.moveOrder(b.uid,1)}>↓</button>`:u`<button class="mini" title=${t("queueAdd")} ?disabled=${!_} @click=${()=>v("queue",_)}>＋ ☰</button>`}
        ${d!=="favorites"?u`<button class="mini" title=${t("addFavorite")} ?disabled=${!_} @click=${()=>v("favorites",_)}>♡</button>`:""}
        <button class="mini" title=${t("remove")} @click=${()=>this.removeOrder(d,b.uid)}>×</button>
        <button ?disabled=${!_||!n(b)||this.pending||this.busy||this.readonly} @click=${()=>this.brewOrder(_,t,d==="queue")}>☕ ${t("brew")}</button>
      </div></div>`}):u`<p class="empty-list">${t("emptyList")}</p>`,y=this.localName==="brewhub-list",x=d=>!y||!this.config.list||this.config.list===d;return u`<ha-card>
      ${this.storageError?u`<p role="alert">${t(this.storageError)}</p>`:""}
      ${this.readonly?u`<p role="alert">${t("denied")}</p>`:""}
      <div class="feedback" role="status">${this.notice?t(this.notice):""}</div>
      <div ?inert=${!this.revision||this.pending||this.busy}>
      <header>
        <div><strong>${this.config.title||"Jura "+(i.model??"Z10")}</strong>
          <div class=${i.mode} role="status">● ${t(i.mode)} ${i.progress}</div>
        </div>
        ${i.total!=null?u`<aside><strong>${i.total.toLocaleString(e)}</strong>${t("total")}</aside>`:""}
      </header>
      <div ?hidden=${y}>${Ye(i.mode,i.progress)}
      ${p&&!this.readonly&&!this.drafts[p.uid]?.ml&&this.drafts[p.uid]?.strength==null?u`<div class="next-order"><div><small>${t("nextDrink")}</small><strong>${p.name} ${p.person?"\xB7 "+p.person:""}</strong>${m(p)}<small>${t(p.custom?"customRecipe":"savedRecipe")}</small></div>
        <button ?disabled=${!n(p)||this.pending||!this.hass?.callService} @click=${()=>this.brewOrder(p,t,!0)}><ha-icon icon="mdi:coffee"></ha-icon>${t("brewNext")}</button></div>`:""}
      ${s.length&&!this.readonly?u`
        <div class="drinks" role="group" aria-label=${t("drink")}>
          ${s.map(d=>u`<button aria-pressed=${String(d===o)} ?disabled=${this.pending}
            @click=${()=>{d!==o&&(this.selected=d.id,this.notice="",this.custom=!1,this.values={})}}>${Y(d.product)}${d.name}</button>`)}
        </div>
        ${o&&!this.custom?u`<div class="preview" role="status">
          <div class="row">${o.name}<b>${l==null?"\u2014":"\u2248 "+l+" ml"}</b></div>
          <small>${l==null?t("noVolume"):t("defaults")}</small>
          ${l!=null&&this.capacity?u`<div class=${l>this.capacity?"warn":""}>
            ${l>this.capacity?t("overflow"):t("room")} ≈ ${Math.abs(l-this.capacity)} ml</div>`:""}
        </div>`:""}
        ${o?.params.length?u`
          <label class="recipe"><input type="checkbox" .checked=${this.custom} ?disabled=${this.pending}
            @change=${d=>{this.custom=d.target.checked,this.notice=""}}>${t("custom")}</label>
          ${this.custom?Ie(o,this.values,t,this.hass,(d,g)=>{this.values={...this.values,[d]:g}}):""}

        `:""}
        <details class="cups" .open=${!!h}><summary>${t("cups")}${this.capacity?" \xB7 "+this.capacity+" ml":""}</summary>
          <brewhub-jura-cups .saved=${c.cups} .revision=${this.revision} .save=${(d,g)=>this.saveLists({...c,cups:d},{},g)} .presets=${this.config.cups??[]}
            .capacity=${this.capacity} .t=${t} @resize-cup=${d=>{this.capacity=d.detail}}></brewhub-jura-cups>
          ${h?"":u`<small>${t("fitHint")}</small>`}
        </details>
        ${We(h,this.capacity,t,d=>{this.capacity=d||0},d=>{this.values={...this.values,...d}})}
        <label>♙ ${t("person")} <input maxlength="80" list="people" .value=${this.person} @input=${d=>{this.person=d.target.value}}></label>
        <div class="row brew-actions"><span>${o?.name??t("drink")}
          ${o&&!o.enabled?" \xB7 "+t("blocked"):""}</span>
          <button class="start" ?disabled=${!o?.enabled||this.pending||!this.hass?.callService}
            @click=${()=>this.brew(o.id,t)}><ha-icon icon="mdi:coffee"></ha-icon> ${t("brew")}</button>
          <button ?disabled=${!o||this.pending} @click=${async()=>{try{await v("queue",this.snapshot(o))&&(this.notice="queued")}catch{this.notice="failed"}}}><ha-icon icon="mdi:playlist-plus"></ha-icon>${t("queueAdd")}</button>
          <button ?disabled=${!o} @click=${()=>{try{v("favorites",this.snapshot(o))}catch{this.notice="failed"}}}>♡ ${t("addFavorite")}</button>
        </div>`:this.readonly?"":u`<small>${t("missing")}</small>`}
      </div>
      <div class="order-lists">
        <datalist id="people">${[...new Set([...c.favorites,...c.queue,...c.history].map(d=>d.person).filter(Boolean))].map(d=>u`<option value=${d}></option>`)}</datalist>
        <input type="search" list="people" placeholder=${t("search")} .value=${this.query} @input=${d=>{this.query=d.target.value}}>
        ${["queue","favorites","history"].filter(x).map((d,g)=>u`
          <details .open=${y||!!this.query.trim()}><summary>${{queue:"\u2630",favorites:"\u2661",history:"\u21B6"}[d]} ${t(d)} (${c[d].filter(b=>$e(b,this.query)).length})</summary>
          ${d==="history"?u`<small>${t("historyHint")}</small>`:""}${f(d,c[d])}</details>`)}
      </div></div>
      <div ?hidden=${y}>
      ${s.length&&!s.some(d=>/cold_?brew/.test(d.product))?u`
        <details><summary>❄ Cold Brew</summary><p>${t("coldHint")}</p></details>`:""}

      ${i.alerts.length?u`<section>${i.alerts.map(d=>u`<div>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(d)==="jura_"+d?d.replaceAll("_"," "):t(d)}
      </div>`)}</section>`:""}
      ${i.levels?.map(([d,g])=>u`<div class="row">
        ${t(d)}<progress max="100" .value=${g??0} aria-label=${t(d)} ?hidden=${g===null}></progress>
        <b>${g===null?"\u2014":g+"%"}</b></div>`)}
      <details class="stats"><summary>${t("stats")}</summary>
        ${i.total!=null?u`<div class="row">${t("total")}<b>${i.total.toLocaleString(e)}</b></div>`:""}
        ${a.length?a.map(({product:d,name:g,count:b})=>u`<div class="stat">
          ${Y(d)}<div><div class="row">${g}<b>${b.toLocaleString(e)}</b></div>
          <progress aria-label=${g} max=${a[0].count||1} .value=${b}></progress></div>
        </div>`):u`<p>${t("noStats")}</p>`}
      </details>
      ${i.cycles?.length?u`<details><summary>${t("cycles")}</summary>
        ${i.cycles.map(([d,g])=>u`<div class="row">${t(d)}<b>${g.toLocaleString(e)}</b></div>`)}
      </details>`:""}
    </div>
    ${y?"":this.settings(t)}
    </ha-card>`}static styles=[Xe,Ze,Fe,k`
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
    .brew-actions{flex-wrap:wrap}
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
    summary{cursor:pointer}
  `]};if(!customElements.get("brewhub-card")){customElements.define("brewhub-card",ie),customElements.define("brewhub-list",class extends ie{}),window.customCards??=[];for(let[r,e]of[["brewhub-card","BrewHub \xB7 Jura"],["brewhub-list","BrewHub \xB7 \u2630 \u2661 \u21B6"]])window.customCards.push({type:r,name:e,preview:!1})}export{ie as JuraZ10,wt as brewStats,_e as defaultVolume,xe as drinks,at as juraState};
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
