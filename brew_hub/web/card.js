var re=globalThis,oe=re.ShadowRoot&&(re.ShadyCSS===void 0||re.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,fe=Symbol(),Ue=new WeakMap,F=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==fe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(oe&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Ue.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Ue.set(t,e))}return e}toString(){return this.cssText}},De=r=>new F(typeof r=="string"?r:r+"",void 0,fe),A=(r,...e)=>{let t=r.length===1?r[0]:e.reduce((i,a,s)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+r[s+1],r[0]);return new F(t,r,fe)},Ve=(r,e)=>{if(oe)r.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),a=re.litNonce;a!==void 0&&i.setAttribute("nonce",a),i.textContent=t.cssText,r.appendChild(i)}},ge=oe?r=>r:r=>r instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return De(t)})(r):r;var{is:wt,defineProperty:_t,getOwnPropertyDescriptor:kt,getOwnPropertyNames:At,getOwnPropertySymbols:St,getPrototypeOf:jt}=Object,ne=globalThis,Ge=ne.trustedTypes,zt=Ge?Ge.emptyScript:"",Et=ne.reactiveElementPolyfillSupport,W=(r,e)=>r,be={toAttribute(r,e){switch(e){case Boolean:r=r?zt:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,e){let t=r;switch(e){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},We=(r,e)=>!wt(r,e),Fe={attribute:!0,type:String,converter:be,reflect:!1,useDefault:!1,hasChanged:We};Symbol.metadata??=Symbol("metadata"),ne.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Fe){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),a=this.getPropertyDescriptor(e,i,t);a!==void 0&&_t(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){let{get:a,set:s}=kt(this.prototype,e)??{get(){return this[t]},set(o){this[t]=o}};return{get:a,set(o){let u=a?.call(this);s?.call(this,o),this.requestUpdate(e,u,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Fe}static _$Ei(){if(this.hasOwnProperty(W("elementProperties")))return;let e=jt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(W("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(W("properties"))){let t=this.properties,i=[...At(t),...St(t)];for(let a of i)this.createProperty(a,t[a])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,a]of t)this.elementProperties.set(i,a)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let a=this._$Eu(t,i);a!==void 0&&this._$Eh.set(a,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let a of i)t.unshift(ge(a))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ve(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(a!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:be).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,a=i._$Eh.get(e);if(a!==void 0&&this._$Em!==a){let s=i.getPropertyOptions(a),o=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:be;this._$Em=a;let u=o.fromAttribute(t,s.type);this[a]=u??this._$Ej?.get(a)??u,this._$Em=null}}requestUpdate(e,t,i,a=!1,s){if(e!==void 0){let o=this.constructor;if(a===!1&&(s=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??We)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:s},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??t??this[e]),s!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),a===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[a,s]of this._$Ep)this[a]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[a,s]of i){let{wrapped:o}=s,u=this[a];o!==!0||this._$AL.has(a)||u===void 0||this.C(a,void 0,s,u)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[W("elementProperties")]=new Map,C[W("finalized")]=new Map,Et?.({ReactiveElement:C}),(ne.reactiveElementVersions??=[]).push("2.1.2");var ke=globalThis,Ie=r=>r,le=ke.trustedTypes,Ke=le?le.createPolicy("lit-html",{createHTML:r=>r}):void 0,et="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,tt="?"+M,Ct=`<${tt}>`,T=document,K=()=>T.createComment(""),Z=r=>r===null||typeof r!="object"&&typeof r!="function",Ae=Array.isArray,Pt=r=>Ae(r)||typeof r?.[Symbol.iterator]=="function",ve=`[ 	
\f\r]`,I=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ze=/-->/g,Je=/>/g,q=RegExp(`>|${ve}(?:([^\\s"'>=/]+)(${ve}*=${ve}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qe=/'/g,Ye=/"/g,it=/^(?:script|style|textarea|title)$/i,Se=r=>(e,...t)=>({_$litType$:r,strings:e,values:t}),p=Se(1),x=Se(2),Vt=Se(3),U=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),Xe=new WeakMap,B=T.createTreeWalker(T,129);function st(r,e){if(!Ae(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ke!==void 0?Ke.createHTML(e):e}var Nt=(r,e)=>{let t=r.length-1,i=[],a,s=e===2?"<svg>":e===3?"<math>":"",o=I;for(let u=0;u<t;u++){let n=r[u],d,h,l=-1,m=0;for(;m<n.length&&(o.lastIndex=m,h=o.exec(n),h!==null);)m=o.lastIndex,o===I?h[1]==="!--"?o=Ze:h[1]!==void 0?o=Je:h[2]!==void 0?(it.test(h[2])&&(a=RegExp("</"+h[2],"g")),o=q):h[3]!==void 0&&(o=q):o===q?h[0]===">"?(o=a??I,l=-1):h[1]===void 0?l=-2:(l=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?q:h[3]==='"'?Ye:Qe):o===Ye||o===Qe?o=q:o===Ze||o===Je?o=I:(o=q,a=void 0);let g=o===q&&r[u+1].startsWith("/>")?" ":"";s+=o===I?n+Ct:l>=0?(i.push(d),n.slice(0,l)+et+n.slice(l)+M+g):n+M+(l===-2?u:g)}return[st(r,s+(r[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},J=class r{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let s=0,o=0,u=e.length-1,n=this.parts,[d,h]=Nt(e,t);if(this.el=r.createElement(d,i),B.currentNode=this.el.content,t===2||t===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(a=B.nextNode())!==null&&n.length<u;){if(a.nodeType===1){if(a.hasAttributes())for(let l of a.getAttributeNames())if(l.endsWith(et)){let m=h[o++],g=a.getAttribute(l).split(M),f=/([.?@])?(.*)/.exec(m);n.push({type:1,index:s,name:f[2],strings:g,ctor:f[1]==="."?$e:f[1]==="?"?xe:f[1]==="@"?we:G}),a.removeAttribute(l)}else l.startsWith(M)&&(n.push({type:6,index:s}),a.removeAttribute(l));if(it.test(a.tagName)){let l=a.textContent.split(M),m=l.length-1;if(m>0){a.textContent=le?le.emptyScript:"";for(let g=0;g<m;g++)a.append(l[g],K()),B.nextNode(),n.push({type:2,index:++s});a.append(l[m],K())}}}else if(a.nodeType===8)if(a.data===tt)n.push({type:2,index:s});else{let l=-1;for(;(l=a.data.indexOf(M,l+1))!==-1;)n.push({type:7,index:s}),l+=M.length-1}s++}}static createElement(e,t){let i=T.createElement("template");return i.innerHTML=e,i}};function V(r,e,t=r,i){if(e===U)return e;let a=i!==void 0?t._$Co?.[i]:t._$Cl,s=Z(e)?void 0:e._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(r),a._$AT(r,t,i)),i!==void 0?(t._$Co??=[])[i]=a:t._$Cl=a),a!==void 0&&(e=V(r,a._$AS(r,e.values),a,i)),e}var ye=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??T).importNode(t,!0);B.currentNode=a;let s=B.nextNode(),o=0,u=0,n=i[0];for(;n!==void 0;){if(o===n.index){let d;n.type===2?d=new Q(s,s.nextSibling,this,e):n.type===1?d=new n.ctor(s,n.name,n.strings,this,e):n.type===6&&(d=new _e(s,this,e)),this._$AV.push(d),n=i[++u]}o!==n?.index&&(s=B.nextNode(),o++)}return B.currentNode=T,a}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},Q=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=V(this,e,t),Z(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==U&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Pt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&Z(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,a=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=J.createElement(st(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{let s=new ye(a,this),o=s.u(this.options);s.p(t),this.T(o),this._$AH=s}}_$AC(e){let t=Xe.get(e.strings);return t===void 0&&Xe.set(e.strings,t=new J(e)),t}k(e){Ae(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,a=0;for(let s of e)a===t.length?t.push(i=new r(this.O(K()),this.O(K()),this,this.options)):i=t[a],i._$AI(s),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=Ie(e).nextSibling;Ie(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},G=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,s){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=$}_$AI(e,t=this,i,a){let s=this.strings,o=!1;if(s===void 0)e=V(this,e,t,0),o=!Z(e)||e!==this._$AH&&e!==U,o&&(this._$AH=e);else{let u=e,n,d;for(e=s[0],n=0;n<s.length-1;n++)d=V(this,u[i+n],t,n),d===U&&(d=this._$AH[n]),o||=!Z(d)||d!==this._$AH[n],d===$?e=$:e!==$&&(e+=(d??"")+s[n+1]),this._$AH[n]=d}o&&!a&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},$e=class extends G{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}},xe=class extends G{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}},we=class extends G{constructor(e,t,i,a,s){super(e,t,i,a,s),this.type=5}_$AI(e,t=this){if((e=V(this,e,t,0)??$)===U)return;let i=this._$AH,a=e===$&&i!==$||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==$&&(i===$||a);a&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_e=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){V(this,e)}};var Mt=ke.litHtmlPolyfillSupport;Mt?.(J,Q),(ke.litHtmlVersions??=[]).push("3.3.3");var at=(r,e,t)=>{let i=t?.renderBefore??e,a=i._$litPart$;if(a===void 0){let s=t?.renderBefore??null;i._$litPart$=a=new Q(e.insertBefore(K(),s),s,void 0,t??{})}return a._$AI(r),a};var je=globalThis,S=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=at(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return U}};S._$litElement$=!0,S.finalized=!0,je.litElementHydrateSupport?.({LitElement:S});var Lt=je.litElementPolyfillSupport;Lt?.({LitElement:S});(je.litElementVersions??=[]).push("4.2.2");function Y(r){return r.items?.length?r.items.map(e=>e.value).sort((e,t)=>e-t):Array.from({length:Math.floor((r.max-r.min)/r.step)+1},(e,t)=>r.min+t*r.step)}function j(r,e,t,i={}){let a={water_ml:1,bypass_ml:1,milk_s:i.milk_ml_per_s??6,milk_foam_s:i.foam_ml_per_s??8},s=r.filter(f=>Object.hasOwn(a,f.field)).map(f=>({field:f.field,rate:a[f.field],value:e[f.field]??f.default,steps:Y(f)}));if(!s.length||s.some(f=>f.value==null||!Number.isFinite(f.rate)||f.rate<=0))return null;let o=f=>s.reduce((y,w)=>y+(f[w.field]??w.value)*w.rate,0),u=Math.ceil(o({})),n=Math.floor(t*.9),d={parts:s,total:u,target:n};if(!n||!u)return d;let h=f=>Object.fromEntries(s.map(({field:y,value:w,steps:k})=>{let _=w>0?k.filter(z=>z>0):[0];return[y,_.reduce((z,H)=>Math.abs(H-w*f)<Math.abs(z-w*f)?H:z)]}));if(o(h(0))>n)return d;let l=0,m=Math.max(1,...s.map(f=>f.value?f.steps.at(-1)/f.value:0));for(let f=0;f<32;f++){let y=(l+m)/2;o(h(y))<=n?l=y:m=y}let g=h(l);return{...d,fit:g,fitted:Math.ceil(o(g))}}function rt(r,e,t,i,a){if(!r)return"";let{parts:s,total:o,target:u,fit:n,fitted:d}=r,h=e-o;return p`<div class="glass">
    <div class="measure" aria-live="polite">${t("volume")} <strong>≈ ${o} ml</strong></div>
    <div class="layers" aria-hidden="true">
      ${s.map(l=>p`<span class=${l.field} style=${"width:"+100*l.value*l.rate/Math.max(1,o,e)+"%"}></span>`)}
      ${e?p`<i></i>`:""}
    </div>
    <small>${s.map((l,m)=>p`${m?" \xB7 ":""}${t(l.field)} ${Math.round(l.value*l.rate)} ml`)}</small>
    <label class="measure">${t("glass")} <input type="number" inputmode="numeric" min="1" step="1"
      placeholder="250" .value=${e?String(e):""}
      @input=${l=>i(l.target.validity.valid?l.target.valueAsNumber:0)}> ml</label>
    ${e?p`<div class=${o>u?"warn":""} role="status">
      ${h<0?t("overflow"):t("room")} ≈ ${Math.abs(h)} ml</div>
      <small>${t("target")} ${u} ml</small>
      ${n?p`<button class="fit" type="button" @click=${()=>a(n)}>${t("fit")} · ≈ ${d} ml</button>`:p`<div class="warn">${t("small")}</div>`}`:""}
    ${s.some(l=>l.field.endsWith("_s"))?p`<small>${s.filter(l=>l.field.endsWith("_s")).map(l=>p`${t(l.field)} ≈ ${l.rate} ml/s `)}</small>`:""}
  </div>`}var ot=A`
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
`;var nt={strength:"",temperature:"",milk_s:" s",milk_foam_s:" s",water_ml:" ml",bypass_ml:" ml",grinder_ratio:""};function L(r,e,t){return(r?.machines?.find(s=>s.entities?.status===e)?.products?.find(s=>s.name.toLowerCase()===t)?.params??[]).filter(s=>Object.hasOwn(nt,s.field)&&(s.items?.length?s.items.every(o=>Number.isInteger(o.value)):[s.min,s.max,s.step].every(Number.isInteger)&&s.step>0&&s.max>=s.min))}function X(r,e,t){let i={entity_id:r,product:e.product};for(let a of e.params){let s=t[a.field]??a.default;if(s==null)continue;let o=Number(s),u=a.items?.length?a.items.some(n=>n.value===o):o>=a.min&&o<=a.max&&(o-a.min)%a.step===0;if(!Number.isInteger(o)||!u)throw Error("Invalid "+a.field);i[a.field]=o}return i}function lt(r,e,t,i,a){return r.params.map(s=>{let o=e[s.field]??s.default;if(s.field==="strength"){let d=Y(s);return p`<div class="strength">
        <div>${t(s.field)} <b>${o??"\u2014"}</b></div>
        <div role="radiogroup" aria-label=${t(s.field)} class="beans">
          ${d.map(h=>p`<label class="bean">
            <input type="radio" name="strength" aria-label=${String(h)} value=${h}
              .checked=${o!=null&&h===Number(o)} @change=${()=>a(s.field,h)}>
            <svg viewBox="0 0 24 28" aria-hidden="true" class=${o!=null&&h<=o?"filled":""}>
              <g transform="rotate(32 12 14)">
                <ellipse cx="12" cy="14" rx="8" ry="11" stroke-width="1.5"/>
                <path d="M12 3C5 12 19 16 12 25" stroke-width="2" fill="none"/>
              </g>
            </svg>
          </label>`)}
        </div>
      </div>`}let u=d=>{let h=d.name.toLowerCase();if(["low","normal","high","medium"].includes(h))return t(h);let l="component.jura.entity.select.brew_"+s.field+".state."+d.name,m=i.localize?.(l);return m&&m!==l?m:d.name.replaceAll("_",s.field==="grinder_ratio"?":":" ")};if(s.field==="temperature"&&s.items?.length)return p`<div class="temperature">${t(s.field)}
        <div class="temps" role="radiogroup" aria-label=${t(s.field)}>
          ${s.items.map((d,h)=>{let l=h/Math.max(1,s.items.length-1),m=l<.33?"#3786b4":l<.67?"#c88023":"#d25337";return p`<label class="temp" style=${"--heat:"+m}>
              <input type="radio" name="temperature" value=${d.value}
                .checked=${o!=null&&d.value===Number(o)}
                @change=${()=>a(s.field,d.value)}>
              <svg width="18" height="27" viewBox="0 0 18 30" aria-hidden="true">
                <path d="M5 16V6a4 4 0 0 1 8 0v10a7 7 0 1 1-8 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
                <circle cx="9" cy="22" r="4" fill="currentColor"/>
                <path d=${"M9 22V"+(16-10*l)} stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
              </svg>
              ${u(d)}
            </label>`})}
        </div>
      </div>`;let n=d=>a(s.field,Number(d.target.value));return p`<label class="param">${t(s.field)}
      ${s.items?.length?p`<select @change=${n}>
        ${o==null?p`<option value="" disabled selected>—</option>`:""}
        ${s.items.map(d=>p`<option value=${d.value} .selected=${o!=null&&d.value===Number(o)}>${u(d)}</option>`)}
      </select>`:p`<input type="range" min=${s.min} max=${s.max} step=${s.step}
        .value=${String(o??s.min)} @input=${n}>
        <output>${o==null?"\u2014":o+nt[s.field]}</output>`}
    </label>`})}function ce(r){let e=/cold|iced/.test(r),t=e||/latte|milk|macchiato|glass/.test(r),i=/espresso|ristretto|cortado/.test(r)&&!t,a=/water|tea/.test(r),s=/milk|latte|cappu|flat|macchiato|cortado/.test(r),o=/cappu|foam/.test(r),u=t?5:i?20:13,n=t?13:i?15:19,d=u+4,h=o?7:s?5:3,l=/^milk/.test(r)?"#f6e5c7":a?"#98cde2":s?"#ba7846":"#5d301e";return x`<svg viewBox="0 0 64 50" width="56" height="44" aria-hidden="true">
    <ellipse cx="32" cy="44" rx="26" ry="3" fill="#897567" opacity=".28"/>
    ${t?"":x`<path d="M${30+n} ${d+2}q17 -4 10 8q-4 6 -13 5" fill="none" stroke="#ad9481" stroke-width="3"/>`}
    <path d="M${30-n} ${u}H${30+n}L${26+n} 39Q${25+n} 43 ${21+n} 43H${39-n}Q${35-n} 43 ${34-n} 39Z" fill="#f7ede1" stroke="#ac8d74" stroke-width="1.5"/>
    <path d="M${32-n} ${d}H${28+n}L${24+n} 39H${36-n}Z" fill="${l}"/>
    ${s?x`<path d="M${35-n} ${i?34:29}Q30 32 ${25+n} ${i?34:29}L${24+n} 39H${36-n}Z" fill="#f6dbac"/>`:""}
    <path d="M${32-n} ${d}H${28+n}v${h}q${2-n} 3 ${4-2*n} 0Z" fill="${s?"#fff9ee":a?"#c5ecfa":"#db914c"}"/>
    <path d="M${35-n} ${d+1}l3 ${35-d}" stroke="#fff" stroke-width="2" opacity=".48"/>
    ${e?[0,1,2].map(m=>x`<rect x=${22+m*5} y=${m===1?10:17} width="7" height="7" rx="2" fill="#d4f4ff" stroke="#87cfe3"/>`):[0,1].map(m=>x`<path d="M${26+m*7} ${u-2}q3 -3 0 -6" stroke="#b8997f" fill="none" stroke-linecap="round"/>`)}
    ${/double|^2|_2x/.test(r)?x`<text x="47" y="12" fill="currentColor" font-size="12">×2</text>`:""}
  </svg>`}var ct=A`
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
`;function ze(r,e,t,i={}){if(!i.ml&&i.strength==null)return r;let a={...r.values};if(i.strength!=null&&(a.strength=i.strength),i.ml){let n=j(e,a,i.ml,t);if(!n?.fit)return null;Object.assign(a,n.fit)}let{entity_id:s,product:o,...u}=X(t.entity,{...r,params:e},a);return{...r,custom:!0,values:u,capacity:i.ml||r.capacity,volume:j(e,u,0,t)?.total??null}}var Ee=r=>JSON.stringify([r.product,r.custom,Object.entries(r.values).sort(),r.person?.trim().toLowerCase()||""]),dt=(r,e)=>!e.trim()||(r.person||"").toLowerCase().includes(e.trim().toLowerCase());async function de(r){if(!r||r.size>2e7||!/^image\/(jpeg|png|webp|heic|avif)$/i.test(r.type))throw Error();let e=await createImageBitmap(r),t=document.createElement("canvas");t.width=t.height=192;let i=Math.min(e.width,e.height);t.getContext("2d").drawImage(e,(e.width-i)/2,(e.height-i)/2,i,i,0,0,192,192),e.close();for(let a of[.84,.65,.45,.25]){let s=t.toDataURL("image/jpeg",a);if(s.length<=24e3)return s}throw Error()}var Ht={restart:"Restart HA Core and refresh the browser.|Uruchom ponownie HA Core i od\u015Bwie\u017C przegl\u0105dark\u0119.|HA Core neu starten und Seite neu laden.|Reinicia HA Core y recarga el navegador.|Red\xE9marrez HA Core et actualisez la page.|Riavvia HA Core e aggiorna la pagina.|Reinicie o HA Core e atualize a p\xE1gina.",hide:"Hide|Ukryj|Ausblenden|Ocultar|Masquer|Nascondi|Ocultar",manageCups:"Manage cups|Zarz\u0105dzaj szklankami|Tassen verwalten|Gestionar tazas|G\xE9rer les tasses|Gestisci tazze|Gerir ch\xE1venas",people:"People|Osoby|Personen|Personas|Personnes|Persone|Pessoas",newPerson:"New person|Nowa osoba|Neue Person|Nueva persona|Nouvelle personne|Nuova persona|Nova pessoa",personHint:"Save a drink with a name to show it here.|Zapisz nap\xF3j z imieniem, aby osoba pojawi\u0142a si\u0119 tutaj.|Ein Getr\xE4nk mit Namen speichern, um die Person hier zu sehen.|Guarda una bebida con nombre para ver la persona aqu\xED.|Enregistrez une boisson avec un pr\xE9nom pour voir la personne ici.|Salva una bevanda con un nome per vedere la persona qui.|Guarde uma bebida com nome para ver a pessoa aqui.",person:"Person|Osoba|Person|Persona|Personne|Persona|Pessoa",search:"Find by person|Szukaj po osobie|Nach Person suchen|Buscar por persona|Rechercher par personne|Cerca per persona|Pesquisar por pessoa",photo:"Photo|Zdj\u0119cie|Foto|Foto|Photo|Foto|Foto",photoError:"Invalid photo|B\u0142\u0119dne zdj\u0119cie|Ung\xFCltiges Foto|Foto no v\xE1lida|Photo incorrecte|Foto non valida|Foto inv\xE1lida",settings:"Settings|Ustawienia|Einstellungen|Ajustes|Param\xE8tres|Impostazioni|Defini\xE7\xF5es",admin:"Admin-only widgets|Wid\u017Cety tylko dla administrator\xF3w|Widgets nur f\xFCr Admins|Widgets solo para administradores|Widgets r\xE9serv\xE9s aux administrateurs|Widget solo per amministratori|Widgets s\xF3 para administradores",backup:"Backup|Kopia zapasowa|Sicherung|Copia de seguridad|Sauvegarde|Backup|C\xF3pia de seguran\xE7a",restore:"Replace lists and cups from JSON|Zast\u0105p listy i kubki z pliku JSON|Listen und Tassen aus JSON ersetzen|Reemplazar listas y tazas con JSON|Remplacer listes et tasses par JSON|Sostituisci liste e tazze da JSON|Substituir listas e ch\xE1venas por JSON",denied:"Access denied|Brak uprawnie\u0144|Zugriff verweigert|Acceso denegado|Acc\xE8s refus\xE9|Accesso negato|Acesso negado",conflict:"Lists changed or busy. Retry.|Listy zmienione lub zaj\u0119te. Spr\xF3buj ponownie.|Listen ge\xE4ndert oder belegt. Erneut versuchen.|Listas modificadas u ocupadas. Reintenta.|Listes modifi\xE9es ou occup\xE9es. R\xE9essayez.|Liste modificate o occupate. Riprova.|Listas alteradas ou ocupadas. Tente novamente.",offlineSync:"No connection to BrewHub|Brak po\u0142\u0105czenia z BrewHub|Keine Verbindung zu BrewHub|Sin conexi\xF3n a BrewHub|Connexion \xE0 BrewHub indisponible|Nessuna connessione a BrewHub|Sem liga\xE7\xE3o ao BrewHub",unsaved:"Command sent. Lists not saved!|Polecenie wys\u0142ane. Nie zapisano list!|Gesendet. Listen nicht gespeichert!|Enviado. Listas sin guardar.|Envoy\xE9. Listes non enregistr\xE9es.|Inviato. Liste non salvate.|Enviado. Listas n\xE3o guardadas.",setup:"Restart HA and add the BrewHub integration|Uruchom ponownie HA i dodaj integracj\u0119 BrewHub|HA neu starten und BrewHub hinzuf\xFCgen|Reinicia HA y a\xF1ade BrewHub|Red\xE9marrez HA et ajoutez BrewHub|Riavvia HA e aggiungi BrewHub|Reinicie o HA e adicione BrewHub",duplicate:"Already in favorites|Ju\u017C w ulubionych|Bereits gespeichert|Ya en favoritos|D\xE9j\xE0 dans les favoris|Gi\xE0 nei preferiti|J\xE1 nos favoritos",reset:"Reset|Cofnij|Zur\xFCcksetzen|Restablecer|R\xE9initialiser|Ripristina|Repor"},Ce=(r,e)=>Ht[r]?.split("|")[["en","pl","de","es","fr","it","pt"].indexOf(e)];var pt=[["espresso",80,"Espresso"],["glass",200],["mug",250,"Cappuccino"],["latte",350,"Latte"],["travel",400]],Pe=pt.map(([r])=>r);function te(r){return typeof r?.name=="string"&&r.name.trim().length>0&&r.name.length<=40&&Number.isSafeInteger(r.ml)&&r.ml>0&&r.ml<=1e4&&Pe.includes(r.icon)}var ee=r=>JSON.stringify([r.name.trim().toLowerCase(),r.ml]);function Ne(r,e,t){let i=new Set(r.hiddenPresets||[]),a=r.cups.map((n,d)=>({...n,index:d,key:"saved:"+ee(n)+":"+d})),s=new Set(a.map(ee)),o=[];function u(n,d){s.has(ee(n))||(s.add(ee(n)),o.push({...n,key:d,hidden:i.has(d)}))}for(let[n,d,h]of pt)u({icon:n,ml:d,name:h||t(n==="glass"?"tumbler":n)},n);for(let n of e)u(n,"config:"+ee(n));return[...o,...a]}function pe(r){let e=r==="mug"||r==="espresso",t={espresso:20,mug:10,glass:14,latte:4,travel:7}[r],i={espresso:8,mug:7,glass:9,latte:12,travel:10}[r],a=e?35:48-i,s=r==="mug"?1:4;return x`<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="19" ry="2.5" fill="#946844" opacity=".23"/>
    ${e?x`<path d="M34 ${t+3}Q47 ${t} 43 ${t+9}Q40 ${t+14} 33 ${t+14}" fill="none" stroke="#ad8059" stroke-width="3"/>`:""}
    <path d="M${i} ${t}H${a}L${a-s} 37Q${a-s} 40 ${a-s-3} 40H${i+s+3}Q${i+s} 40 ${i+s} 37Z"
      stroke="${e?"#a16c43":"#7096a2"}" stroke-width="1.7" fill="${e?"#e7b87f":"#9cd4e655"}"/>
    <path d="M${i+4} ${t+4}L${i+s+4} 34" stroke="white" opacity=".75" stroke-width="2"/>
    ${r==="travel"?x`<rect x="8" y="4" width="32" height="6" rx="2" fill="#594438"/><path d="M12 17H36L34 30H14Z" fill="#bd8353"/>`:""}
    ${e?x`<ellipse cx="21" cy=${t} rx=${(a-i)/2} ry="3" fill="#7d4624" stroke="#f0c992"/>`:""}
  </svg>`}var Me=class extends S{static properties={save:{attribute:!1},revision:{attribute:!1},loading:{state:!0},catalog:{attribute:!1},manage:{attribute:!1},toggle:{attribute:!1},editing:{state:!0},capacity:{attribute:!1},t:{attribute:!1},saved:{state:!0},draft:{state:!0},error:{state:!0},selected:{state:!0}};choose(e){this.dispatchEvent(new CustomEvent("resize-cup",{detail:e}))}async commit(e=!1){let{index:t,...i}=this.draft;if(i.name=i.name.trim(),!e&&!te(i))return;let a=[...this.saved];e?a.splice(t,1):a[t]=i,await this.save(a,this.base)&&(this.draft=null,!e&&!i.hidden&&!this.manage&&this.choose(this.catalog.find(s=>s.index===t)||i))}render(){let e=this.t,t=this.draft,i=this.manage||this.editing,a=this.catalog.filter(s=>i||!s.hidden);return p`
    ${this.manage?"":p`<button class="edit" aria-pressed=${String(!!this.editing)} @click=${()=>{this.editing=!this.editing}}>⚙ ${e("manageCups")}</button>`}
    <div class="grid" ?data-manage=${i}>
      ${a.map(s=>p`<div>
        <button class="tile" ?disabled=${s.hidden} aria-pressed=${String(this.capacity===s.ml&&this.selected===s.key)}
          @click=${()=>this.choose(s)}>${s.photo?p`<img width="58" height="58" style="border-radius:12px" src=${s.photo} alt="">`:pe(s.icon)}
          <span>${s.name}</span><b>${s.ml} ml</b></button>
        ${i?p`<label class="hide">
          <input type="checkbox" role="switch" aria-label=${e("hide")+" "+s.name} .checked=${!!s.hidden} ?disabled=${!!t}
            @change=${o=>{o.target.checked=!!s.hidden,this.toggle(s)}}>${e("hide")}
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
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{if(s.target.files.length){this.loading=!0;try{let o=await de(s.target.files[0]);this.draft&&(this.draft={...this.draft,photo:o}),this.error=!1}catch{this.error=!0}finally{this.loading=!1}}}}></label>
      ${t.photo?p`<img width="64" src=${t.photo} alt=""><button @click=${()=>{this.draft={...t,photo:""}}}>×</button>`:""}
      <div class="icons">${Pe.map(s=>p`<button aria-label=${e(s==="glass"?"tumbler":s)} aria-pressed=${String(t.icon===s)}
        @click=${()=>{this.draft={...this.draft,icon:s}}}>${pe(s)}</button>`)}</div>
      <div class="actions">
        <button class="save" ?disabled=${this.loading||!te(t)} @click=${()=>this.commit()}>${e("save")}</button>
        <button @click=${()=>{this.draft=null}}>${e("cancel")}</button>
        ${t.index<this.saved.length?p`<button @click=${()=>{window.confirm(e("remove")+" "+this.saved[t.index].name+"?")&&this.commit(!0)}}>${e("remove")}</button>`:""}
      </div>`:p`<button class="add" @click=${()=>{this.base=this.revision,this.draft={index:this.saved.length,name:"",icon:"glass",ml:this.capacity||250}}}>＋ ${e("addCup")}</button>`}
    ${this.error?p`<small role="alert">${e("photoError")}</small>`:""}`}static styles=A`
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
  `};customElements.get("brewhub-jura-cups")||customElements.define("brewhub-jura-cups",Me);function ut(r,e){return x`<svg class="machine ${r} ${/cold|iced/i.test(e)?"iced":""}" viewBox="0 0 320 210" aria-hidden="true">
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
      ${[130,160,190].map((t,i)=>x`<g transform="translate(${t} 39)">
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
    ${[136,158,181].map((t,i)=>x`<path class="steam" style="animation-delay:${-.72*i}s" d="M${t} 137q-5 -5 0 -11t0 -11" fill="none" stroke="#fff9ed" stroke-width="2" stroke-linecap="round"/>`)}
  </svg>`}var ht=A`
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
`;var ue={en:"English",pl:"Polski",de:"Deutsch",es:"Espa\xF1ol",fr:"Fran\xE7ais",it:"Italiano",pt:"Portugu\xEAs"},mt={jura_ready:["Ready","Gotowy","Bereit","Lista","Pr\xEAte","Pronta","Pronta"],jura_busy:["Brewing","Parzenie","Zubereitung","Preparando","Pr\xE9paration","Preparazione","Prepara\xE7\xE3o"],jura_blocked:["Not ready","Niegotowy","Nicht bereit","No disponible","Pas pr\xEAte","Non pronta","Indispon\xEDvel"],jura_offline:["No data","Brak danych","Keine Daten","Sin datos","Aucune donn\xE9e","Nessun dato","Sem dados"],jura_total:["Drinks","Napoje","Getr\xE4nke","Bebidas","Boissons","Bevande","Bebidas"],jura_filter_alert:["Replace filter","Wymie\u0144 filtr","Filter wechseln","Cambiar filtro","Changer le filtre","Sostituire filtro","Trocar filtro"],jura_descale_alert:["Descale","Odkamie\u0144 ekspres","Entkalken","Descalcificar","D\xE9tartrer","Decalcificare","Descalcificar"],jura_cappu_clean_alert:["Clean milk system","Wyczy\u015B\u0107 uk\u0142ad mleczny","Milchsystem reinigen","Limpiar sistema de leche","Nettoyer le circuit de lait","Pulire circuito latte","Limpar sistema de leite"],jura_clean_alert:["Clean machine","Wyczy\u015B\u0107 ekspres","Ger\xE4t reinigen","Limpiar cafetera","Nettoyer la machine","Pulire macchina","Limpar m\xE1quina"],jura_fill_water:["Fill water tank","Dolej wody","Wasser nachf\xFCllen","A\xF1adir agua","Ajouter de l\u2019eau","Aggiungere acqua","Adicionar \xE1gua"],jura_no_beans:["Add beans","Dosyp ziaren","Bohnen nachf\xFCllen","A\xF1adir granos","Ajouter des grains","Aggiungere chicchi","Adicionar gr\xE3os"],jura_empty_grounds:["Empty grounds","Opr\xF3\u017Cnij fusy","Trester leeren","Vaciar posos","Vider le marc","Svuotare fondi","Esvaziar borras"],jura_filter_change:["Filter","Filtr","Filter","Filtro","Filtre","Filtro","Filtro"],jura_cleaning:["Cleaning","Czyszczenie","Reinigung","Limpieza","Nettoyage","Pulizia","Limpeza"],jura_descale:["Descaling","Odkamienianie","Entkalkung","Descalcificaci\xF3n","D\xE9tartrage","Decalcificazione","Descalcifica\xE7\xE3o"],jura_cycles:["Service cycles","Cykle konserwacji","Pflegezyklen","Ciclos de mantenimiento","Cycles d\u2019entretien","Cicli di manutenzione","Ciclos de manuten\xE7\xE3o"],jura_cappu_clean:["Milk cleaning","Czyszczenie uk\u0142adu mlecznego","Milchreinigung","Limpieza de leche","Nettoyage lait","Pulizia latte","Limpeza do leite"],jura_cappu_rinse:["Milk rinse","P\u0142ukanie uk\u0142adu mlecznego","Milchsp\xFClung","Enjuague de leche","Rin\xE7age lait","Risciacquo latte","Enxaguamento do leite"],jura_coffee_rinse:["Coffee rinse","P\u0142ukanie ekspresu","Kaffeesp\xFClung","Enjuague de caf\xE9","Rin\xE7age caf\xE9","Risciacquo caff\xE8","Enxaguamento do caf\xE9"],jura_defaults:["Profile estimate. Saved settings may differ.","Szacunek z profilu. Zapisane ustawienia mog\u0105 si\u0119 r\xF3\u017Cni\u0107.","Profilwert. Gespeicherte Einstellungen k\xF6nnen abweichen.","Estimaci\xF3n del perfil. Los ajustes guardados pueden variar.","Estimation du profil. Les r\xE9glages enregistr\xE9s peuvent diff\xE9rer.","Stima del profilo. Le impostazioni salvate possono variare.","Estimativa do perfil. Os ajustes guardados podem variar."],jura_noVolume:["Volume unavailable","Brak danych o obj\u0119to\u015Bci","Volumen unbekannt","Volumen desconocido","Volume inconnu","Volume sconosciuto","Volume desconhecido"],jura_tumbler:["Glass","Szklanka","Glas","Vaso","Verre","Bicchiere","Copo"],jura_cups:["My cups","Moje szklanki","Meine Tassen","Mis tazas","Mes tasses","Le mie tazze","As minhas ch\xE1venas"],jura_cupName:["Name","Nazwa","Name","Nombre","Nom","Nome","Nome"],jura_addCup:["Add a cup","Dodaj szklank\u0119","Tasse hinzuf\xFCgen","A\xF1adir taza","Ajouter une tasse","Aggiungi tazza","Adicionar ch\xE1vena"],jura_edit:["Edit","Edytuj","Bearbeiten","Editar","Modifier","Modifica","Editar"],jura_save:["Save","Zapisz","Speichern","Guardar","Enregistrer","Salva","Guardar"],jura_cancel:["Cancel","Anuluj","Abbrechen","Cancelar","Annuler","Annulla","Cancelar"],jura_remove:["Delete","Usu\u0144","L\xF6schen","Eliminar","Supprimer","Elimina","Eliminar"],jura_espresso:["Espresso","Fili\u017Canka","Espressotasse","Espresso","Expresso","Espresso","Expresso"],jura_mug:["Mug","Kubek","Becher","Taza","Mug","Tazza","Caneca"],jura_latte:["Tall glass","Wysoka szklanka","Hohes Glas","Vaso alto","Grand verre","Bicchiere alto","Copo alto"],jura_travel:["Travel mug","Kubek termiczny","Thermobecher","Termo","Mug isotherme","Tazza termica","Copo t\xE9rmico"],jura_local:["Saved in this browser","Zapis w tej przegl\u0105darce","In diesem Browser gespeichert","Guardado en este navegador","Enregistr\xE9 dans ce navigateur","Salvato nel browser","Guardado neste navegador"],jura_storageError:["Storage unavailable. Changes are temporary.","Brak dost\u0119pu do pami\u0119ci. Zmiany s\u0105 tymczasowe.","Speicher fehlt. \xC4nderungen sind tempor\xE4r.","Sin almacenamiento. Cambios temporales.","Stockage indisponible. Modifications temporaires.","Memoria non disponibile. Modifiche temporanee.","Sem armazenamento. Altera\xE7\xF5es tempor\xE1rias."],jura_queue:["Queue","Kolejka","Warteschlange","Cola","File d\u2019attente","Coda","Fila"],jura_queueAdd:["Add to queue","Do kolejki","Zur Warteschlange","A\xF1adir a la cola","Ajouter \xE0 la file","Aggiungi alla coda","Adicionar \xE0 fila"],jura_queued:["Added to queue","Dodano do kolejki","Zur Warteschlange hinzugef\xFCgt","A\xF1adido a la cola","Ajout\xE9 \xE0 la file","Aggiunto alla coda","Adicionado \xE0 fila"],jura_nextDrink:["Next in queue","Nast\u0119pny w kolejce","Als N\xE4chstes","Siguiente en la cola","Prochain dans la file","Prossimo in coda","Seguinte na fila"],jura_brewNext:["Brew next","Przygotuj nast\u0119pny","N\xE4chstes zubereiten","Preparar siguiente","Pr\xE9parer le suivant","Prepara il prossimo","Preparar seguinte"],jura_favorites:["Favorites","Ulubione","Favoriten","Favoritos","Favoris","Preferiti","Favoritos"],jura_addFavorite:["Add to favorites","Dodaj do ulubionych","Zu Favoriten hinzuf\xFCgen","A\xF1adir a favoritos","Ajouter aux favoris","Aggiungi ai preferiti","Adicionar aos favoritos"],jura_history:["History","Historia","Verlauf","Historial","Historique","Cronologia","Hist\xF3rico"],jura_historyHint:["Commands accepted by Home Assistant; completion is not verified.","Polecenia przyj\u0119te przez Home Assistant; zako\u0144czenie parzenia nie jest sprawdzane.","Von Home Assistant angenommene Befehle; Abschluss wird nicht gepr\xFCft.","\xD3rdenes aceptadas por Home Assistant; no se verifica su finalizaci\xF3n.","Commandes accept\xE9es par Home Assistant ; leur fin n\u2019est pas v\xE9rifi\xE9e.","Comandi accettati da Home Assistant; il completamento non \xE8 verificato.","Comandos aceites pelo Home Assistant; a conclus\xE3o n\xE3o \xE9 verificada."],jura_emptyList:["No drinks yet","Brak napoj\xF3w","Noch keine Getr\xE4nke","A\xFAn no hay bebidas","Aucune boisson","Nessuna bevanda","Ainda sem bebidas"],jura_listFull:["List is full (100 drinks).","Lista jest pe\u0142na (100 napoj\xF3w).","Liste ist voll (100 Getr\xE4nke).","La lista est\xE1 llena (100 bebidas).","La liste est pleine (100 boissons).","La lista \xE8 piena (100 bevande).","A lista est\xE1 cheia (100 bebidas)."],jura_moveUp:["Move up","Przenie\u015B wy\u017Cej","Nach oben","Subir","Monter","Sposta su","Mover para cima"],jura_moveDown:["Move down","Przenie\u015B ni\u017Cej","Nach unten","Bajar","Descendre","Sposta gi\xF9","Mover para baixo"],jura_savedRecipe:["Machine recipe","Przepis ekspresu","Ger\xE4terezept","Receta de la m\xE1quina","Recette de la machine","Ricetta della macchina","Receita da m\xE1quina"],jura_customRecipe:["Customized","W\u0142asne ustawienia","Angepasst","Personalizado","Personnalis\xE9","Personalizzato","Personalizado"],jura_fitHint:["Choose a drink and enable customization to fit it to the cup.","Wybierz nap\xF3j i w\u0142\u0105cz \u201EDostosuj ten nap\xF3j\u201D, aby dopasowa\u0107 porcj\u0119.","Getr\xE4nk ausw\xE4hlen und Anpassung aktivieren.","Elige una bebida y activa la personalizaci\xF3n.","Choisissez une boisson et activez la personnalisation.","Scegli una bevanda e attiva la personalizzazione.","Escolha uma bebida e ative a personaliza\xE7\xE3o."],jura_stats:["Drink statistics","Statystyki napoj\xF3w","Getr\xE4nkestatistik","Estad\xEDsticas de bebidas","Statistiques des boissons","Statistiche bevande","Estat\xEDsticas de bebidas"],jura_noStats:["No recipe counters available","Brak dost\u0119pnych licznik\xF3w napoj\xF3w","Keine Getr\xE4nkez\xE4hler verf\xFCgbar","Sin contadores disponibles","Aucun compteur disponible","Nessun contatore disponibile","Sem contadores dispon\xEDveis"],jura_coldHint:["No Cold Brew button detected. Jura Connect 1.7.0 cannot select this mode. Use the machine display.","Nie wykryto przycisku Cold Brew. Jura Connect 1.7.0 nie udost\u0119pnia wyboru tego trybu. Wybierz go na ekranie ekspresu.","Keine Cold-Brew-Taste. Jura Connect 1.7.0 bietet diesen Modus nicht an. Am Ger\xE4t w\xE4hlen.","Sin bot\xF3n Cold Brew. Jura Connect 1.7.0 no ofrece este modo. Selecci\xF3nalo en la m\xE1quina.","Pas de bouton Cold Brew. Jura Connect 1.7.0 ne propose pas ce mode. Utilisez l\u2019\xE9cran de la machine.","Pulsante Cold Brew assente. Jura Connect 1.7.0 non offre questa modalit\xE0. Usa il display della macchina.","Sem bot\xE3o Cold Brew. Jura Connect 1.7.0 n\xE3o oferece este modo. Use o ecr\xE3 da m\xE1quina."],jura_volume:["Estimated volume","Obj\u0119to\u015B\u0107 napoju","Gesch\xE4tztes Volumen","Volumen estimado","Volume estim\xE9","Volume stimato","Volume estimado"],jura_glass:["Glass capacity","Pojemno\u015B\u0107 szklanki","Glasgr\xF6\xDFe","Capacidad del vaso","Capacit\xE9 du verre","Capacit\xE0 del bicchiere","Capacidade do copo"],jura_room:["Space left","Pozostanie","Frei","Espacio libre","Espace libre","Spazio libero","Espa\xE7o livre"],jura_overflow:["Over capacity by","Przekroczenie o","Zu viel","Exceso","D\xE9passement","Eccesso","Excesso"],jura_target:["Limit with 10% headroom","Limit z zapasem 10%","Limit mit 10 % Reserve","L\xEDmite con margen del 10 %","Limite avec marge de 10 %","Limite con margine del 10%","Limite com margem de 10 %"],jura_fit:["Fit to glass","Dopasuj do szklanki","An Glas anpassen","Ajustar al vaso","Adapter au verre","Adatta al bicchiere","Ajustar ao copo"],jura_small:["Use a larger glass","Wybierz wi\u0119ksz\u0105 szklank\u0119","Gr\xF6\xDFeres Glas w\xE4hlen","Usa un vaso mayor","Choisissez un verre plus grand","Usa un bicchiere pi\xF9 grande","Use um copo maior"],jura_custom:["Customize this drink","Dostosuj ten nap\xF3j","Getr\xE4nk anpassen","Personalizar bebida","Personnaliser la boisson","Personalizza bevanda","Personalizar bebida"],jura_strength:["Strength","Moc","St\xE4rke","Intensidad","Intensit\xE9","Intensit\xE0","Intensidade"],jura_water_ml:["Water","Woda","Wasser","Agua","Eau","Acqua","\xC1gua"],jura_milk_s:["Milk","Mleko","Milch","Leche","Lait","Latte","Leite"],jura_milk_foam_s:["Milk foam","Pianka mleczna","Milchschaum","Espuma de leche","Mousse de lait","Schiuma di latte","Espuma de leite"],jura_temperature:["Temperature","Temperatura","Temperatur","Temperatura","Temp\xE9rature","Temperatura","Temperatura"],jura_grinder_ratio:["Grinder ratio","Proporcje m\u0142ynk\xF3w","Mahlwerkverh\xE4ltnis","Proporci\xF3n de molinos","Ratio des moulins","Rapporto macinini","Propor\xE7\xE3o dos moinhos"],jura_bypass_ml:["Extra water","Dodatkowa woda","Zusatzwasser","Agua adicional","Eau suppl\xE9mentaire","Acqua aggiuntiva","\xC1gua extra"],jura_low:["Low","Niska","Niedrig","Baja","Basse","Bassa","Baixa"],jura_medium:["Medium","\u015Arednia","Mittel","Media","Moyenne","Media","M\xE9dia"],jura_normal:["Normal","Normalna","Normal","Normal","Normale","Normale","Normal"],jura_high:["High","Wysoka","Hoch","Alta","Haute","Alta","Alta"],jura_energy_save:["Energy saving","Oszcz\u0119dzanie energii","Energiesparmodus","Ahorro de energ\xEDa","\xC9conomie d\u2019\xE9nergie","Risparmio energetico","Poupan\xE7a de energia"],jura_drink:["Choose a drink","Wybierz nap\xF3j","Getr\xE4nk w\xE4hlen","Elige una bebida","Choisir une boisson","Scegli una bevanda","Escolha uma bebida"],jura_brew:["Brew","Przygotuj","Zubereiten","Preparar","Pr\xE9parer","Prepara","Preparar"],jura_confirm:["Is the cup in place? Start","Czy fili\u017Canka jest pod wylewk\u0105? Uruchomi\u0107","Tasse bereit? Starten","\xBFTaza colocada? Preparar","Tasse en place ? Pr\xE9parer","Tazza pronta? Preparare","Ch\xE1vena no lugar? Preparar"],jura_sent:["Request sent","Wys\u0142ano polecenie","Anfrage gesendet","Solicitud enviada","Demande envoy\xE9e","Richiesta inviata","Pedido enviado"],jura_failed:["Request failed. Check the machine and permissions.","Nie uda\u0142o si\u0119 wys\u0142a\u0107 polecenia. Sprawd\u017A ekspres i uprawnienia.","Fehler. Ger\xE4t und Rechte pr\xFCfen.","Error. Revisa la m\xE1quina y los permisos.","\xC9chec. V\xE9rifiez la machine et les droits.","Errore. Verifica macchina e permessi.","Erro. Verifique a m\xE1quina e as permiss\xF5es."],jura_missing:["No drink buttons found","Nie znaleziono przycisk\xF3w napoj\xF3w","Keine Getr\xE4nketasten gefunden","No hay botones de bebidas","Aucun bouton de boisson","Nessun pulsante bevanda","Sem bot\xF5es de bebidas"]};function Le(r){let e=r?.toLowerCase().split(/[-_]/)[0];return Object.hasOwn(ue,e)?e:"en"}function He(r,e){let t=mt[r],i=typeof t=="string"?mt[t]:t;return i?.[Object.keys(ue).indexOf(e)]??i?.[0]??r}function Ci(r,e){let t=Le(e);return Ce(r,t)??He("jura_"+r,t)}var ft={filter_change:"filter",cleaning:"cleaning",descale:"descaling"},Ot={...ft,cappu_clean:"cappuccino_clean",cappu_rinse:"cappuccino_rinse",coffee_rinse:"coffee_rinse"},ie=r=>r!=null&&!["","unknown","unavailable"].includes(r),Be=r=>Array.isArray(r)?r:typeof r=="string"?r.split(/,\s*/):[];function gt(r,e){let{state:t,attributes:i={}}=r?.[e]??{};if(!ie(t)||i.last_poll_success===!1)return{mode:"offline",alerts:[]};let a=e.slice(0,-6),s=l=>r[a+l]?.state,o=(l,m)=>{let g=s(l)??m;return ie(g)&&Number.isFinite(+g)?+g:null},u=new Set([...Be(i.blocking_alerts),i.brew_blocker,...Be(i.active_alerts)]);t.endsWith("_alert")&&u.add(t);let n=i.brew_blocker,d=i.brew_ready??(t==="coffee_ready"||u.has("coffee_ready")),h=i.brewing?"busy":d&&!n?"ready":"blocked";return h==="blocked"&&![...u].some(l=>l&&l!=="coffee_ready")&&u.add(t),{mode:h,alerts:[...u].filter(l=>typeof l=="string"&&l&&l!=="coffee_ready"&&l!=="brewing"),model:ie(s("machine_type"))?s("machine_type"):"Z10",progress:i.brewing&&ie(s("brew_progress"))?s("brew_progress"):null,total:o("brew_total"),levels:Object.entries(ft).map(([l,m])=>[l,o(m+"_level",i.percents?.[l])]),cycles:Object.entries(Ot).map(([l,m])=>[l,o(m+"_cycles",i.counters?.[l])]).filter(([,l])=>l!==null)}}function Oe(r,e){let t=r?.states??{},i=t[e]?.attributes??{},a="button."+e.slice(7,-6)+"brew_",s=r?.entities?.[e]?.device_id,o=Be(i.blocked_products).map(d=>String(d).toLowerCase()),u=gt(t,e).mode==="ready"&&i.brew_ready===!0,n=[];for(let d of Object.keys(t)){if(!d.startsWith(a))continue;let h=r.entities?.[d];if(s&&h?.device_id&&s!==h.device_id||h?.platform&&h.platform!=="jura")continue;let l=d.slice(a.length);if(!l||l==="product")continue;let m="component.jura.entity.select.brew_product.state."+l,g=r.localize?.(m),f=g&&g!==m?g:l.split("_").map(y=>y.charAt(0).toUpperCase()+y.slice(1)).join(" ");n.push({id:d,name:f,product:l,enabled:u&&!o.includes(l)&&t[d].state!=="unavailable"})}return n.sort((d,h)=>d.name.localeCompare(h.name))}function Rt(r,e){let t=e.slice(0,-6)+"brew_",i=r?.entities?.[e]?.device_id,a=[];for(let[s,o]of Object.entries(r?.states??{})){if(!s.startsWith(t))continue;let u=s.slice(t.length),n=r.entities?.[s];if(!u||["total","progress"].includes(u)||i&&n?.device_id&&n.device_id!==i||n?.platform&&n.platform!=="jura")continue;let d=o.attributes??{};if(d.unit_of_measurement!=="brews"&&d.state_class!=="total_increasing")continue;let h=Number(o.state);if(!ie(o.state)||!Number.isSafeInteger(h)||h<0)continue;let l="component.jura.entity.select.brew_product.state."+u,m=r.localize?.(l),g=m&&m!==l?m:u.replaceAll("_"," ").replace(/\b\w/g,f=>f.toUpperCase());a.push({product:u,name:g,count:h})}return a.sort((s,o)=>o.count-s.count||s.name.localeCompare(o.name))}var qt=new Map([["2_espresso","espresso"],["2_espressos","espresso"],["2_espressi","espresso"],["2_coffee","coffee"],["2_coffees","coffee"],["2_cafe_barista","cafe_barista"],["2_barista_lungo","barista_lungo"]]);function Re(r,e,t){let i=L(r,e.entity,t),a=j(i,{},0,e);if(a)return a.total;let s=qt.get(t);if(!s)return null;let o=j(L(r,e.entity,s),{},0,e);return o?2*o.total:null}var qe=()=>({cups:[],queue:[],history:[],favorites:[]}),he=class extends S{static properties={profileName:{state:!0},peopleSearch:{state:!0},view:{state:!0},busy:{state:!0},readonly:{state:!0},language:{state:!0},query:{state:!0},person:{state:!0},drafts:{state:!0},adminOnly:{state:!0},capacity:{state:!0},profile:{state:!0},values:{state:!0},custom:{state:!0},hass:{attribute:!1},config:{state:!0},selected:{state:!0},pending:{state:!0},notice:{state:!0},lists:{state:!0},storageError:{state:!0}};static getStubConfig(e){return{entity:Object.keys(e.states).find(t=>/^sensor\..+_status$/.test(t)&&(e.entities?.[t]?.platform==="jura"||e.states[t].attributes?.brew_ready!=null))||"sensor.jura_status"}}setConfig(e){if(!/^sensor\.[a-z0-9_]+_status$/.test(e.entity))throw new Error("Expected sensor.*_status");this.selected="",this.notice="";for(let t of["cup_ml","milk_ml_per_s","foam_ml_per_s"])if(e[t]!=null&&(!Number.isFinite(e[t])||e[t]<=0))throw new Error(t);if(e.cups!==void 0&&(!Array.isArray(e.cups)||!e.cups.every(te)))throw Error("Invalid cups");this.cupKey=null,this.capacity=e.cup_ml??0,this.config=e,this.values={},this.custom=!1,this.profile=null,this.source=null,this.lists=qe(),this.generation={},this.revision=void 0,this.drafts={},this.query="",this.peopleSearch="",this.profileName="",this.person="";try{this.language=localStorage.getItem("brewhub.lang")}catch{}this.storageError=!1}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.sync(),3e3),this.sync()}disconnectedCallback(){clearInterval(this.timer),clearTimeout(this.flash),clearTimeout(this.noticeTimer),super.disconnectedCallback()}rpc(e){return this.hass.callWS({type:"brewhub/library",entity:this.config.entity,revision:this.revision,...e})}async sync(){if(!this.hass?.callWS||!this.config||this.pending||this.syncing)return;let e=this.generation,t=this.revision;this.syncing=!0;try{let i=await this.rpc({});if(e!==this.generation||this.pending||t!==this.revision)return;if(i.version!=="0.1.2")throw{code:"restart"};i.data&&(this.lists=i.data),this.revision=i.revision,this.adminOnly=i.admin,this.busy=i.busy,this.readonly=i.readonly,this.storageError=""}catch(i){if(e!==this.generation)return;this.storageError=i.code==="restart"?"restart":i.code==="denied"?"denied":i.code==="unknown_command"?"setup":"offlineSync",this.lists=qe(),this.revision=void 0}finally{this.syncing=!1}}async saveLists(e,t={},i=this.revision){if(i==null||this.readonly)return this.notice="denied",!1;let a=this.generation;this.pending=!0;try{let s=await this.rpc({revision:i,data:e,...t});return this.generation!==a?!1:s.conflict?(this.notice="conflict",!1):(this.lists=s.data,this.revision=s.revision,t.admin!=null&&(this.adminOnly=t.admin),this.notice="",!0)}catch(s){return this.notice=s.code==="denied"?"denied":"failed",!1}finally{this.pending=!1,this.sync()}}async picture(e,t,i){let a=this.revision;try{let s=i?await de(i):"";await this.saveLists({...this.lists,[e]:this.lists[e].map(o=>o.uid===t.uid?{...o,photo:s}:o)},{},a)}catch{this.notice="photoError"}}toggleCup(e){if(e.index!=null){let i=this.lists.cups.map((a,s)=>s===e.index?{...a,hidden:!a.hidden}:a);return this.saveLists({...this.lists,cups:i})}let t=new Set(this.lists.hiddenPresets||[]);return e.hidden?t.delete(e.key):t.add(e.key),this.saveLists({...this.lists,hiddenPresets:[...t]})}quick(e,t,i,a){let s=L(this.profile,this.config.entity,e.product),o=s.find(l=>l.field==="strength"),u=this.drafts[e.uid]||{},n=l=>{this.drafts={...this.drafts,[e.uid]:l?{...u,...l}:{}}},d=u.strength??e.values.strength??o?.default,h;try{h=ze(e,s,this.config,u)}catch{}return p`<div class="quick">
      ${o?p`<label>${i("strength")} <select @change=${l=>n({strength:+l.target.value})}>
        ${Y(o).map(l=>p`<option .selected=${d===l} value=${l}>${l}</option>`)}
      </select></label>`:""}
      ${j(s,e.values,0,this.config)?p`
        <label>${i("fit")} <input type="number" placeholder="ml" min="1" max="10000" .value=${String(u.ml||"")}
          @input=${l=>n({ml:l.target.valueAsNumber||0,cupKey:null})}></label>
        ${a.map(l=>p`<button class="mini" aria-pressed=${String(l.key===u.cupKey)} @click=${()=>n({ml:l.ml,cupKey:l.key})}>
          ${l.photo?p`<img src=${l.photo} alt="">`:pe(l.icon)} ${l.name} · ${l.ml} ml</button>`)}`:""}
      ${u.ml||u.strength!=null?p`<button class="mini" @click=${()=>n(null)}>↺ ${i("reset")}</button>
        <strong>${h?h.volume==null?"":"\u2248 "+h.volume+" ml":i("small")}</strong>`:""}
    </div>`}async restore(e,t){if(!e||!confirm(t("restore")+"?"))return;let i=this.revision;try{let a=JSON.parse(await e.text());await this.saveLists(a,{},i)}catch{this.notice="failed"}}settings(e){return p`<details .open=${!!this.view}><summary>⚙ ${e("settings")}</summary>
      <select aria-label="Language" @change=${t=>{this.language=t.target.value,localStorage.setItem("brewhub.lang",this.language)}}>
        <option value="">Home Assistant</option>
        ${Object.entries(ue).map(([t,i])=>p`<option value=${t} .selected=${this.language===t}>${i}</option>`)}
      </select>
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
    </details>`}snapshot(e){let t=L(this.profile,this.config.entity,e.product),i=!!this.custom;if(i&&!t.length)throw Error("Recipe unavailable");let{entity_id:a,product:s,...o}=i?X(this.config.entity,{...e,params:t},this.values):{},u=i?j(t,o,this.capacity,this.config)?.total??null:Re(this.profile,this.config,e.product);return{person:this.person.trim(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2),product:e.product,name:e.name,custom:i,values:o,volume:u,capacity:this.capacity||0}}async addOrder(e,t){let i={...t,uid:Date.now().toString(36)+Math.random().toString(36).slice(2),created:Date.now()},a=this.lists[e];if(e==="favorites"&&a.some(o=>Ee(o)===Ee(i)))return this.notice="duplicate",!1;if(e!=="history"&&a.length>=100)return this.notice="listFull",!1;let s=e==="queue"?[...a,i]:[i,...a];return this.saveLists({...this.lists,[e]:s.slice(0,100)})}removeOrder(e,t){this.saveLists({...this.lists,[e]:this.lists[e].filter(i=>i.uid!==t)})}moveOrder(e,t){let i=[...this.lists.queue],a=i.findIndex(o=>o.uid===e),s=a+t;a<0||s<0||s>=i.length||([i[a],i[s]]=[i[s],i[a]],this.saveLists({...this.lists,queue:i}))}async brewOrder(e,t,i=!1){let a=Oe(this.hass,this.config.entity).find(s=>s.product===e.product);a?.enabled&&await this.brew(a.id,t,e,i)}willUpdate(e){if(!e.has("lists")||!this.config||!this.lists)return;let t=new Set(Ne(this.lists,this.config.cups||[],i=>i).filter(i=>!i.hidden).map(i=>i.key));this.cupKey&&!t.has(this.cupKey)&&(this.capacity=0,this.cupKey=null);for(let[i,a]of Object.entries(this.drafts))a.cupKey&&!t.has(a.cupKey)&&(this.drafts[i]={strength:a.strength})}updated(){if(this.notice&&this.notice!==this.lastNotice&&(clearTimeout(this.flash),this.flash=setTimeout(()=>{this.notice=""},5500)),this.lastNotice=this.notice,!this.hass?.callWS||!this.config)return;let e=this.hass.connection??this.hass.callWS;if(this.source===e)return;this.source=e,this.sync(),this.profile=null,this.custom=!1,this.values={};let t=this.config.entity;this.hass.callWS({type:"jura/machines"}).then(i=>{if(this.source===e&&this.config.entity===t){let a=i?.machines?.find(s=>s.entities?.status===t);a&&(this.profile={machines:[a]})}}).catch(()=>{})}getCardSize(){return 10}async brew(e,t,i=null,a=!1){if(this.pending||this.readonly||!this.revision||!this.hass?.callService)return;let s=()=>Oe(this.hass,this.config.entity).find(_=>_.id===e&&_.enabled),o=s();if(!o)return;let u;try{u=i??this.snapshot(o)}catch{this.notice="failed";return}let n=L(this.profile,this.config.entity,o.product),d=i?.custom??this.custom,h=i?.values??this.values,l=i?.capacity??this.capacity,m=d?j(n,h,l,this.config):null,g=d?m?.total:Re(this.profile,this.config,o.product),f=l&&g>l?t("overflow")+" \u2248 "+(g-l)+" ml. ":"";if(!window.confirm(f+t("confirm")+" "+o.name+(u.person?" \xB7 "+u.person:"")+(g?" \xB7 \u2248 "+g+" ml":"")+(h.strength!=null?" \xB7 "+t("strength")+" "+h.strength:"")+"?")||!s())return;clearTimeout(this.noticeTimer),this.pending=!0,this.notice="";let y,w=!1,k=this.generation;try{let _=await this.rpc({reserve:o.product});if(!_.lease){this.notice="conflict";return}if(y=_.lease,this.generation!==k||!s())return;if(d){if(!n.length)throw Error("Recipe unavailable");let P=X(this.config.entity,{...o,params:n},h);await this.hass.callService("jura","brew",P)}else await this.hass.callService("button","press",{entity_id:e});if(w=!0,this.generation!==k)return;let z={...u,created:Date.now(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2)},H=this.lists.queue.filter(P=>!a||P.uid!==u.uid),se={...this.lists,queue:H,history:[z,...this.lists.history].slice(0,100)};if(!await this.saveLists(se,{release:y})){this.notice="unsaved";return}return y=null,this.notice="sent",clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>{this.notice==="sent"&&(this.notice="")},3e3),this.selected="",this.values={},this.custom=!1,!0}catch(_){this.notice=w?"unsaved":_.code==="denied"?"denied":"failed"}finally{y&&this.generation===k&&await this.rpc({release:y}).catch(()=>{}),this.pending=!1}}render(){if(!this.config)return;let e=this.language||Le(this.hass?.locale?.language||this.hass?.language),t=c=>Ce(c,e)??He("jura_"+(c==="energy_safe"?"energy_save":c),e);if(this.storageError==="denied")return p`<ha-card role="alert">${t("denied")}</ha-card>`;let i=gt(this.hass?.states,this.config.entity),a=Oe(this.hass,this.config.entity),s=Rt(this.hass,this.config.entity),o=a.find(c=>c.id===this.selected);o&&(o.params=L(this.profile,this.config.entity,o.product));let u=this.custom&&o?j(o.params,this.values,this.capacity,this.config):null,n=o&&!this.custom?Re(this.profile,this.config,o.product):null,d=this.lists??qe(),h=d.queue[0],l=Ne(d,this.config.cups||[],t),m=l.filter(c=>!c.hidden),g=this.view==="people",f=c=>c?.trim().toLowerCase()||"",y=new Map;if(g)for(let c of["favorites","queue","history"])for(let v of d[c]){let b=f(v.person);!b||!b.includes(f(this.peopleSearch))||(y.has(b)||y.set(b,{name:v.person.trim(),favorites:0}),c==="favorites"&&y.get(b).favorites++)}let w=[...y.values()].sort((c,v)=>c.name.localeCompare(v.name,e)),k=y.get(f(this.profileName))??w[0],_=c=>g?f(c.person)===f(k?.name):dt(c,this.query),z=c=>{!c?.trim()||c.trim().length>80||(this.person=c.trim(),this.profileName=this.person,this.dispatchEvent(new CustomEvent("choose-drink")))},H=c=>a.some(v=>v.product===c.product&&v.enabled),se=c=>p`<span class="order-volume">${ce(c.product)}${c.volume==null?"\u2014":`\u2248 ${c.volume} ml`}</span>`,P=(c,v)=>{try{return this.addOrder(c,v)}catch{return this.notice="failed",!1}},bt=(c,v)=>v.length?v.map((b,Te)=>{if(!_(b))return"";let $t=L(this.profile,this.config.entity,b.product),O;try{O=ze(b,$t,this.config,this.drafts[b.uid])}catch{}let xt=()=>prompt(t("person"),b.person||"");return p`<div class="order-row">
      <div class="line">
        <label class="picture" ?inert=${this.readonly} title=${t("photo")}>
          ${b.photo?p`<img src=${b.photo} alt=${b.name}>`:"\u{1F4F7}"}
          <input type="file" aria-label=${t("photo")} accept="image/*" @change=${R=>{R.target.files[0]&&this.picture(c,b,R.target.files[0]),R.target.value=""}}>
        </label>
        <div class="order-info"><strong>${b.name}</strong>${se(b)}
          <small>${t(b.custom?"customRecipe":"savedRecipe")}</small>
          ${c==="history"?p`<small>${new Date(b.created).toLocaleString(e)}</small>`:""}
        </div>
        <button class="mini" ?disabled=${this.readonly} @click=${()=>{let R=xt();R==null||R.length>80||this.saveLists({...d,[c]:v.map(me=>me===b?{...me,person:R.trim()}:me)})}}>♙ ${b.person||t("person")} ✎</button>
      </div>
      ${this.readonly?"":this.quick(b,c,t,m)}
      <div class="order-actions" ?hidden=${this.readonly}>
        ${b.photo?p`<button class="mini" @click=${()=>this.picture(c,b,null)}>📷 ×</button>`:""}
        ${c==="queue"?p`
          <button class="mini" title=${t("moveUp")} ?disabled=${!Te} @click=${()=>this.moveOrder(b.uid,-1)}>↑</button>
          <button class="mini" title=${t("moveDown")} ?disabled=${Te===v.length-1} @click=${()=>this.moveOrder(b.uid,1)}>↓</button>`:p`<button class="mini" title=${t("queueAdd")} ?disabled=${!O} @click=${()=>P("queue",O)}>＋ ☰</button>`}
        ${c!=="favorites"?p`<button class="mini" title=${t("addFavorite")} ?disabled=${!O} @click=${()=>P("favorites",O)}>♡</button>`:""}
        <button class="mini" title=${t("remove")} @click=${()=>this.removeOrder(c,b.uid)}>×</button>
        <button ?disabled=${!O||!H(b)||this.pending||this.busy||this.readonly} @click=${()=>this.brewOrder(O,t,c==="queue")}>☕ ${t("brew")}</button>
      </div></div>`}):p`<p class="empty-list">${t("emptyList")}</p>`,D=this.localName==="brewhub-list",N=this.hasAttribute("panel"),E=N?this.view:null,ae=!N||E==="total",vt=["people","queue","favorites","history"].includes(E),yt=c=>g?!!k:N?c===E:!D||!this.config.list||this.config.list===c;return p`<ha-card>
      ${this.storageError&&!N?p`<p role="alert">${t(this.storageError)}</p>`:""}
      ${this.readonly?p`<p role="alert">${t("denied")}</p>`:""}
      <div class="feedback" role="status">${this.notice?t(this.notice):""}</div>
      <div class="workspace" ?inert=${!this.revision||this.pending||this.busy}>
      <div class="machine-box" ?hidden=${!ae}><header>
        <div><strong>${this.config.title||"Jura "+(i.model??"Z10")}</strong>
          <div class=${i.mode} role="status">● ${t(i.mode)} ${i.progress}</div>
        </div>
        ${i.total!=null?p`<aside><strong>${i.total.toLocaleString(e)}</strong>${t("total")}</aside>`:""}
      </header>
      <div ?hidden=${D}>${ut(i.mode,i.progress)}
      ${h&&!this.readonly&&!this.drafts[h.uid]?.ml&&this.drafts[h.uid]?.strength==null?p`<div class="next-order"><div><small>${t("nextDrink")}</small><strong>${h.name} ${h.person?"\xB7 "+h.person:""}</strong>${se(h)}<small>${t(h.custom?"customRecipe":"savedRecipe")}</small></div>
        <button ?disabled=${!H(h)||this.pending||!this.hass?.callService} @click=${()=>this.brewOrder(h,t,!0)}><ha-icon icon="mdi:coffee"></ha-icon>${t("brewNext")}</button></div>`:""}
      </div></div>
      <div class="catalog" data-view=${E||""} ?hidden=${D||!ae&&E!=="cups"}>
      ${N&&ae?p`<h2>${t("drink")}</h2>`:""}
      ${a.length&&!this.readonly?p`
        <div class="drinks" role="group" aria-label=${t("drink")}>
          ${a.map(c=>p`<button aria-pressed=${String(c===o)} ?disabled=${this.pending}
            @click=${()=>{c!==o&&(this.selected=c.id,this.notice="",this.custom=!1,this.values={})}}>${ce(c.product)}${c.name}</button>`)}
        </div>
        ${o&&!this.custom?p`<div class="preview" role="status">
          <div class="row">${o.name}<b>${n==null?"\u2014":"\u2248 "+n+" ml"}</b></div>
          <small>${n==null?t("noVolume"):t("defaults")}</small>
          ${n!=null&&this.capacity?p`<div class=${n>this.capacity?"warn":""}>
            ${n>this.capacity?t("overflow"):t("room")} ≈ ${Math.abs(n-this.capacity)} ml</div>`:""}
        </div>`:""}
        ${o?.params.length?p`
          <label class="recipe"><input type="checkbox" .checked=${this.custom} ?disabled=${this.pending}
            @change=${c=>{this.custom=c.target.checked,this.notice=""}}>${t("custom")}</label>
          ${this.custom?lt(o,this.values,t,this.hass,(c,v)=>{this.values={...this.values,[c]:v}}):""}

        `:""}
        <details class="cups" .open=${E==="cups"||!!u}><summary>${t("cups")}${this.capacity?" \xB7 "+this.capacity+" ml":""}</summary>
          <brewhub-jura-cups .saved=${d.cups} .revision=${this.revision} .save=${(c,v)=>this.saveLists({...d,cups:c},{},v)} .catalog=${l}
            .manage=${E==="cups"} .selected=${this.cupKey} .toggle=${c=>this.toggleCup(c)}
            .capacity=${this.capacity} .t=${t} @resize-cup=${c=>{this.capacity=c.detail.ml,this.cupKey=c.detail.key}}></brewhub-jura-cups>
          ${!u&&E!=="cups"?p`<small>${t("fitHint")}</small>`:""}
        </details>
        ${rt(u,this.capacity,t,c=>{this.capacity=c||0,this.cupKey=null},c=>{this.values={...this.values,...c}})}
        <label>♙ ${t("person")} <input maxlength="80" list="people" .value=${this.person} @input=${c=>{this.person=c.target.value}}></label>
        <div class="row brew-actions"><span>${o?.name??t("drink")}
          ${o&&!o.enabled?" \xB7 "+t("blocked"):""}</span>
          <button class="start" ?disabled=${!o?.enabled||this.pending||!this.hass?.callService}
            @click=${()=>this.brew(o.id,t)}><ha-icon icon="mdi:coffee"></ha-icon> ${t("brew")}</button>
          <button ?disabled=${!o||this.pending} @click=${async()=>{try{await P("queue",this.snapshot(o))&&(this.notice="queued")}catch{this.notice="failed"}}}><ha-icon icon="mdi:playlist-plus"></ha-icon>${t("queueAdd")}</button>
          <button ?disabled=${!o} @click=${()=>{try{P("favorites",this.snapshot(o))}catch{this.notice="failed"}}}>♡ ${t("addFavorite")}</button>
        </div>`:this.readonly?"":p`<small>${t("missing")}</small>`}
      </div>
      <div class="order-lists" ?hidden=${N&&!vt}>
        <datalist id="people">${[...new Set([...d.favorites,...d.queue,...d.history].map(c=>c.person).filter(Boolean))].map(c=>p`<option value=${c}></option>`)}</datalist>
        ${g?p`
          <div class="people-tools">
            <input type="search" placeholder=${t("search")} .value=${this.peopleSearch}
              @input=${c=>{this.peopleSearch=c.target.value}}>
            <button @click=${()=>z(prompt(t("newPerson"),this.peopleSearch))}>＋ ${t("newPerson")}</button>
          </div>
          <div class="profiles">${w.map(c=>p`
            <button aria-pressed=${String(c===k)} @click=${()=>{this.profileName=c.name}}>
              <span>${c.name[0].toUpperCase()}</span>${c.name} · ♡ ${c.favorites}
            </button>`)}</div>
          ${k?p`<div class="people-tools"><strong>${k.name}</strong>
            <button @click=${()=>z(k.name)}>＋ ${t("drink")}</button></div>`:p`<p>${t("personHint")}</p>`}
        `:p`<input type="search" list="people"  placeholder=${t("search")} .value=${this.query} @input=${c=>{this.query=c.target.value}}>`}
        ${(g?["favorites","queue","history"]:["queue","favorites","history"]).filter(yt).map(c=>p`
          <details .open=${N||D||!!this.query.trim()}><summary>${{queue:"\u2630",favorites:"\u2661",history:"\u21B6"}[c]} ${t(c)} (${d[c].filter(_).length})</summary>
          ${c==="history"?p`<small>${t("historyHint")}</small>`:""}${d[c].some(_)?bt(c,d[c]):p`<p>${t("emptyList")}</p>`}</details>`)}
      </div></div>
      <div class="diagnostics" ?hidden=${D||!ae}>
      ${a.length&&!a.some(c=>/cold_?brew/.test(c.product))?p`
        <details><summary>❄ Cold Brew</summary><p>${t("coldHint")}</p></details>`:""}

      ${i.alerts.length?p`<section>${i.alerts.map(c=>p`<div>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(c)==="jura_"+c?c.replaceAll("_"," "):t(c)}
      </div>`)}</section>`:""}
      ${i.levels?.map(([c,v])=>p`<div class="row">
        ${t(c)}<progress max="100" .value=${v??0} aria-label=${t(c)} ?hidden=${v===null}></progress>
        <b>${v===null?"\u2014":v+"%"}</b></div>`)}
      <details class="stats"><summary>${t("stats")}</summary>
        ${i.total!=null?p`<div class="row">${t("total")}<b>${i.total.toLocaleString(e)}</b></div>`:""}
        ${s.length?s.map(({product:c,name:v,count:b})=>p`<div class="stat">
          ${ce(c)}<div><div class="row">${v}<b>${b.toLocaleString(e)}</b></div>
          <progress aria-label=${v} max=${s[0].count||1} .value=${b}></progress></div>
        </div>`):p`<p>${t("noStats")}</p>`}
      </details>
      ${i.cycles?.length?p`<details><summary>${t("cycles")}</summary>
        ${i.cycles.map(([c,v])=>p`<div class="row">${t(c)}<b>${v.toLocaleString(e)}</b></div>`)}
      </details>`:""}
    </div>
    ${D||N&&E!=="settings"?"":this.settings(t)}
    </ha-card>`}static styles=[ht,ct,ot,A`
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
    :host([panel]) button:not(.mini):not(.drinks button):not(.profiles button):not(:disabled){background:var(--accent);color:light-dark(#fff,#321c0f)}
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
    :host([panel]) .order-row{display:grid;grid-template-columns:minmax(220px,1fr) minmax(260px,1.4fr) auto;align-items:center;gap:18px}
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
  `]};if(!customElements.get("brewhub-card")){customElements.define("brewhub-card",he),customElements.define("brewhub-list",class extends he{}),window.customCards??=[];for(let[r,e]of[["brewhub-card","BrewHub \xB7 Jura"],["brewhub-list","BrewHub \xB7 \u2630 \u2661 \u21B6"]])window.customCards.push({type:r,name:e,preview:!1})}export{he as JuraZ10,Rt as brewStats,Re as defaultVolume,Oe as drinks,gt as juraState,Ci as panelText};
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
