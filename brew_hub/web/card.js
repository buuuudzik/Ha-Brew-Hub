var ge=globalThis,be=ge.ShadowRoot&&(ge.ShadyCSS===void 0||ge.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ee=Symbol(),et=new WeakMap,ee=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Ee)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(be&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=et.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&et.set(t,e))}return e}toString(){return this.cssText}},tt=n=>new ee(typeof n=="string"?n:n+"",void 0,Ee),j=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[s+1],n[0]);return new ee(t,n,Ee)},it=(n,e)=>{if(be)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),r=ge.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,n.appendChild(i)}},Pe=be?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return tt(t)})(n):n;var{is:Mt,defineProperty:Nt,getOwnPropertyDescriptor:Ht,getOwnPropertyNames:Lt,getOwnPropertySymbols:Rt,getPrototypeOf:Ot}=Object,ve=globalThis,st=ve.trustedTypes,Bt=st?st.emptyScript:"",Dt=ve.reactiveElementPolyfillSupport,te=(n,e)=>n,Me={toAttribute(n,e){switch(e){case Boolean:n=n?Bt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},rt=(n,e)=>!Mt(n,e),at={attribute:!0,type:String,converter:Me,reflect:!1,useDefault:!1,hasChanged:rt};Symbol.metadata??=Symbol("metadata"),ve.litPropertyMetadata??=new WeakMap;var O=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=at){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),r=this.getPropertyDescriptor(e,i,t);r!==void 0&&Nt(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){let{get:r,set:s}=Ht(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){let l=r?.call(this);s?.call(this,a),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??at}static _$Ei(){if(this.hasOwnProperty(te("elementProperties")))return;let e=Ot(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(te("properties"))){let t=this.properties,i=[...Lt(t),...Rt(t)];for(let r of i)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,r]of t)this.elementProperties.set(i,r)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let r=this._$Eu(t,i);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let r of i)t.unshift(Pe(r))}else e!==void 0&&t.push(Pe(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return it(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){let s=(i.converter?.toAttribute!==void 0?i.converter:Me).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){let i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let s=i.getPropertyOptions(r),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Me;this._$Em=r;let l=a.fromAttribute(t,s.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(e!==void 0){let a=this.constructor;if(r===!1&&(s=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??rt)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[r,s]of i){let{wrapped:a}=s,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,s,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};O.elementStyles=[],O.shadowRootOptions={mode:"open"},O[te("elementProperties")]=new Map,O[te("finalized")]=new Map,Dt?.({ReactiveElement:O}),(ve.reactiveElementVersions??=[]).push("2.1.2");var De=globalThis,nt=n=>n,ye=De.trustedTypes,ot=ye?ye.createPolicy("lit-html",{createHTML:n=>n}):void 0,ht="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,mt="?"+T,qt=`<${mt}>`,G=document,se=()=>G.createComment(""),ae=n=>n===null||typeof n!="object"&&typeof n!="function",qe=Array.isArray,Tt=n=>qe(n)||typeof n?.[Symbol.iterator]=="function",Ne=`[ 	
\f\r]`,ie=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,lt=/-->/g,ct=/>/g,F=RegExp(`>|${Ne}(?:([^\\s"'>=/]+)(${Ne}*=${Ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),dt=/'/g,pt=/"/g,ft=/^(?:script|style|textarea|title)$/i,Te=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),d=Te(1),_=Te(2),Xt=Te(3),W=Symbol.for("lit-noChange"),k=Symbol.for("lit-nothing"),ut=new WeakMap,V=G.createTreeWalker(G,129);function gt(n,e){if(!qe(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ot!==void 0?ot.createHTML(e):e}var Ut=(n,e)=>{let t=n.length-1,i=[],r,s=e===2?"<svg>":e===3?"<math>":"",a=ie;for(let l=0;l<t;l++){let o=n[l],u,h,c=-1,f=0;for(;f<o.length&&(a.lastIndex=f,h=a.exec(o),h!==null);)f=a.lastIndex,a===ie?h[1]==="!--"?a=lt:h[1]!==void 0?a=ct:h[2]!==void 0?(ft.test(h[2])&&(r=RegExp("</"+h[2],"g")),a=F):h[3]!==void 0&&(a=F):a===F?h[0]===">"?(a=r??ie,c=-1):h[1]===void 0?c=-2:(c=a.lastIndex-h[2].length,u=h[1],a=h[3]===void 0?F:h[3]==='"'?pt:dt):a===pt||a===dt?a=F:a===lt||a===ct?a=ie:(a=F,r=void 0);let m=a===F&&n[l+1].startsWith("/>")?" ":"";s+=a===ie?o+qt:c>=0?(i.push(u),o.slice(0,c)+ht+o.slice(c)+T+m):o+T+(c===-2?l:m)}return[gt(n,s+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},re=class n{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0,l=e.length-1,o=this.parts,[u,h]=Ut(e,t);if(this.el=n.createElement(u,i),V.currentNode=this.el.content,t===2||t===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(r=V.nextNode())!==null&&o.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(let c of r.getAttributeNames())if(c.endsWith(ht)){let f=h[a++],m=r.getAttribute(c).split(T),y=/([.?@])?(.*)/.exec(f);o.push({type:1,index:s,name:y[2],strings:m,ctor:y[1]==="."?Le:y[1]==="?"?Re:y[1]==="@"?Oe:J}),r.removeAttribute(c)}else c.startsWith(T)&&(o.push({type:6,index:s}),r.removeAttribute(c));if(ft.test(r.tagName)){let c=r.textContent.split(T),f=c.length-1;if(f>0){r.textContent=ye?ye.emptyScript:"";for(let m=0;m<f;m++)r.append(c[m],se()),V.nextNode(),o.push({type:2,index:++s});r.append(c[f],se())}}}else if(r.nodeType===8)if(r.data===mt)o.push({type:2,index:s});else{let c=-1;for(;(c=r.data.indexOf(T,c+1))!==-1;)o.push({type:7,index:s}),c+=T.length-1}s++}}static createElement(e,t){let i=G.createElement("template");return i.innerHTML=e,i}};function K(n,e,t=n,i){if(e===W)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl,s=ae(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(n),r._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=r:t._$Cl=r),r!==void 0&&(e=K(n,r._$AS(n,e.values),r,i)),e}var He=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??G).importNode(t,!0);V.currentNode=r;let s=V.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let u;o.type===2?u=new ne(s,s.nextSibling,this,e):o.type===1?u=new o.ctor(s,o.name,o.strings,this,e):o.type===6&&(u=new Be(s,this,e)),this._$AV.push(u),o=i[++l]}a!==o?.index&&(s=V.nextNode(),a++)}return V.currentNode=G,r}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},ne=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=k,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=K(this,e,t),ae(e)?e===k||e==null||e===""?(this._$AH!==k&&this._$AR(),this._$AH=k):e!==this._$AH&&e!==W&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Tt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==k&&ae(this._$AH)?this._$AA.nextSibling.data=e:this.T(G.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=re.createElement(gt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{let s=new He(r,this),a=s.u(this.options);s.p(t),this.T(a),this._$AH=s}}_$AC(e){let t=ut.get(e.strings);return t===void 0&&ut.set(e.strings,t=new re(e)),t}k(e){qe(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,r=0;for(let s of e)r===t.length?t.push(i=new n(this.O(se()),this.O(se()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=nt(e).nextSibling;nt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},J=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=k,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=k}_$AI(e,t=this,i,r){let s=this.strings,a=!1;if(s===void 0)e=K(this,e,t,0),a=!ae(e)||e!==this._$AH&&e!==W,a&&(this._$AH=e);else{let l=e,o,u;for(e=s[0],o=0;o<s.length-1;o++)u=K(this,l[i+o],t,o),u===W&&(u=this._$AH[o]),a||=!ae(u)||u!==this._$AH[o],u===k?e=k:e!==k&&(e+=(u??"")+s[o+1]),this._$AH[o]=u}a&&!r&&this.j(e)}j(e){e===k?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Le=class extends J{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===k?void 0:e}},Re=class extends J{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==k)}},Oe=class extends J{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=K(this,e,t,0)??k)===W)return;let i=this._$AH,r=e===k&&i!==k||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==k&&(i===k||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Be=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){K(this,e)}};var Ft=De.litHtmlPolyfillSupport;Ft?.(re,ne),(De.litHtmlVersions??=[]).push("3.3.3");var $e=(n,e,t)=>{let i=t?.renderBefore??e,r=i._$litPart$;if(r===void 0){let s=t?.renderBefore??null;i._$litPart$=r=new ne(e.insertBefore(se(),s),s,void 0,t??{})}return r._$AI(n),r};var Ue=globalThis,M=class extends O{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$e(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};M._$litElement$=!0,M.finalized=!0,Ue.litElementHydrateSupport?.({LitElement:M});var Vt=Ue.litElementPolyfillSupport;Vt?.({LitElement:M});(Ue.litElementVersions??=[]).push("4.2.2");function N(n,e,{title:t,detail:i,accept:r,decline:s,initial:a,required:l=!1,icon:o="\u2615"}){let u=document.createElement("dialog");u.className="brew-modal",u.setAttribute("aria-labelledby","dialog-title");let h=a!==void 0;return $e(d`<form>
    <div class="modal-heading"><span aria-hidden="true">${o}</span><strong id="dialog-title">${t}</strong></div>
    ${i?d`<p>${i}</p>`:""}
    ${h?d`<label>${e("person")}<input maxlength="80" autocomplete="off" autofocus .value=${a} ?required=${l}></label>`:""}
    <div class="modal-actions">
      <button type="button" class="dismiss" @click=${()=>u.close()}>${s||e("cancel")}</button>
      <button type="submit" class="accept">${r}</button>
    </div>
  </form>`,u),new Promise(c=>{let f=u.querySelector("input");u.querySelector("form").onsubmit=m=>{if(m.preventDefault(),l&&!f.value.trim()){f.focus();return}u.close("accept")},u.onclose=()=>{u.remove(),c(u.returnValue==="accept"?h?f.value.trim():!0:null)},n.renderRoot.append(u),u.showModal(),f?.select()})}var xe=j`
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
  .modal-actions{justify-content:flex-end;margin-top:22px;flex-wrap:wrap}
  .modal-actions button{cursor:pointer;border:1px solid var(--divider-color,#9995);padding:10px 16px;border-radius:10px;font:600 14px system-ui}
  .modal-actions .dismiss{color:inherit;background:transparent}
  .modal-actions .accept{background:var(--accent,#804721);color:var(--on-accent,#fff)}
  .brew-modal :focus-visible{outline:2px solid var(--coffee,#ad6938);outline-offset:2px}
`;function oe(n){return n.items?.length?n.items.map(e=>e.value).sort((e,t)=>e-t):Array.from({length:Math.floor((n.max-n.min)/n.step)+1},(e,t)=>n.min+t*n.step)}function z(n,e,t,i={}){let r={water_ml:1,bypass_ml:1,milk_s:i.milk_ml_per_s??6,milk_foam_s:i.foam_ml_per_s??8},s=n.filter(g=>Object.hasOwn(r,g.field)).map(g=>({field:g.field,rate:r[g.field],value:e[g.field]??g.default,steps:oe(g)}));if(!s.length||s.some(g=>g.value==null||!Number.isFinite(g.rate)||g.rate<=0))return null;let a=g=>s.reduce((w,C)=>w+(g[C.field]??C.value)*C.rate,0),l=Math.ceil(a({})),o=Math.floor(t),u={parts:s,total:l,target:o};if(!o||!l)return u;let h=g=>Object.fromEntries(s.map(({field:w,value:C,steps:D})=>{let I=C>0?D.filter(Z=>Z>0):[0];return[w,I.reduce((Z,E)=>Math.abs(E-C*g)<Math.abs(Z-C*g)?E:Z)]})),c=s.filter(g=>g.value>0);if(!c.length||c.some(g=>!g.steps.some(w=>w>0)))return u;let f=Math.max(...c.map(g=>g.steps.find(w=>w>0)/g.value)),m=Math.min(...c.map(g=>g.steps.at(-1)/g.value));if(f>m||a(h(f))>o)return u;let y=h(m),S=a(y)<o,Y=S?c.find(g=>g.steps.at(-1)/g.value===m):null;if(!S)for(let g=0;g<32;g++){let w=(f+m)/2;a(h(w))<=o?f=w:m=w}let x=S?y:h(f),H=Math.ceil(a(x)),L=c.find(g=>g.field==="water_ml"),$=c.find(g=>g.field==="milk_s");if(S&&$&&L&&x.water_ml===L.steps.at(-1)){let g=$.steps.findLast(w=>w>x.milk_s&&a({...x,milk_s:w})<=o);g!=null&&(u.milkFit={...x,milk_s:g},u.milkTotal=Math.ceil(a(u.milkFit)))}return{...u,fit:x,fitted:H,limit:Y}}function we(n,e){let t=n?.limit;return t?e("maxDose")+" \xB7 "+e(t.field)+" "+t.steps.at(-1)+(t.field.endsWith("_s")?" s":" ml")+" \xB7 \u2248 "+n.fitted+" ml":""}function Fe(n,e,t,i,r){if(!n)return"";let{parts:s,total:a,target:l,fit:o,fitted:u}=n,h=e-a;return d`<div class="glass">
    <div class="measure" aria-live="polite">${t("volume")} <strong>≈ ${a} ml</strong></div>
    <div class="layers" aria-hidden="true">
      ${s.map(c=>d`<span class=${c.field} style=${"width:"+100*c.value*c.rate/Math.max(1,a,e)+"%"}></span>`)}

    </div>
    <small>${s.map((c,f)=>d`${f?" \xB7 ":""}${t(c.field)} ${Math.round(c.value*c.rate)} ml`)}</small>
    <label class="measure">${t("glass")} <input type="number" inputmode="numeric" min="1" step="1"
      placeholder="250" .value=${e?String(e):""}
      @change=${c=>i(c.target.validity.valid&&c.target.value?c.target.valueAsNumber:0)}> ml</label>
    ${e?d`<div class=${a>l?"warn":""} role="status">
      ${h<0?t("overflow"):t("room")} ≈ ${Math.abs(h)} ml</div>
      <small>${t("target")} ${l} ml</small>
      ${n.limit?d`<small class="dose-limit">${we(n,t)}</small>`:""}
      ${n.milkFit?d`<button class="fit milk-fit" type="button" @click=${()=>r(n.milkFit)}>${t("extraMilk")} · ≈ ${n.milkTotal} ml</button>`:""}
      ${o&&u!==a?d`<button class="fit" type="button" @click=${()=>r(o)}>${t("fit")} · ≈ ${u} ml</button>`:o?"":d`<div class="warn">${t("small")}</div>`}`:""}
    ${s.some(c=>c.field.endsWith("_s"))?d`<small>${s.filter(c=>c.field.endsWith("_s")).map(c=>d`${t(c.field)} ≈ ${c.rate} ml/s `)}</small>`:""}
  </div>`}var bt=j`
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
`;var vt={strength:"",temperature:"",milk_s:" s",milk_foam_s:" s",water_ml:" ml",bypass_ml:" ml",grinder_ratio:""};function B(n,e,t){return(n?.machines?.find(s=>s.entities?.status===e)?.products?.find(s=>s.name.toLowerCase()===t)?.params??[]).filter(s=>Object.hasOwn(vt,s.field)&&(s.items?.length?s.items.every(a=>Number.isInteger(a.value)):[s.min,s.max,s.step].every(Number.isInteger)&&s.step>0&&s.max>=s.min))}function le(n,e,t){let i={entity_id:n,product:e.product};for(let r of e.params){let s=t[r.field]??r.default;if(s==null)continue;let a=Number(s),l=r.items?.length?r.items.some(o=>o.value===a):a>=r.min&&a<=r.max&&(a-r.min)%r.step===0;if(!Number.isInteger(a)||!l)throw Error("Invalid "+r.field);i[r.field]=a}return i}function Ve(n,e,t,i,r,s="recipe"){return n.params.map(a=>{let l=e[a.field]??a.default;if(a.field==="strength"){let h=oe(a);return d`<div class="strength">
        <div>${t(a.field)} <b>${l??"\u2014"}</b></div>
        <div role="radiogroup" aria-label=${t(a.field)} class="beans">
          ${h.map(c=>d`<label class="bean">
            <input type="radio" name=${s+"-strength"} aria-label=${String(c)} value=${c}
              .checked=${l!=null&&c===Number(l)} @change=${()=>r(a.field,c)}>
            <svg viewBox="0 0 24 28" aria-hidden="true" class=${l!=null&&c<=l?"filled":""}>
              <g transform="rotate(32 12 14)">
                <ellipse cx="12" cy="14" rx="8" ry="11" stroke-width="1.5"/>
                <path d="M12 3C5 12 19 16 12 25" stroke-width="2" fill="none"/>
              </g>
            </svg>
          </label>`)}
        </div>
      </div>`}let o=h=>{let c=h.name.toLowerCase();if(["low","normal","high","medium"].includes(c))return t(c);let f="component.jura.entity.select.brew_"+a.field+".state."+h.name,m=i.localize?.(f);return m&&m!==f?m:h.name.replaceAll("_",a.field==="grinder_ratio"?":":" ")};if(a.field==="temperature"&&a.items?.length)return d`<div class="temperature">${t(a.field)}
        <div class="temps" role="radiogroup" aria-label=${t(a.field)}>
          ${a.items.map((h,c)=>{let f=c/Math.max(1,a.items.length-1),m=f<.33?"#3786b4":f<.67?"#c88023":"#d25337";return d`<label class="temp" style=${"--heat:"+m}>
              <input type="radio" name=${s+"-temperature"} value=${h.value}
                .checked=${l!=null&&h.value===Number(l)}
                @change=${()=>r(a.field,h.value)}>
              <svg width="18" height="27" viewBox="0 0 18 30" aria-hidden="true">
                <path d="M5 16V6a4 4 0 0 1 8 0v10a7 7 0 1 1-8 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/>
                <circle cx="9" cy="22" r="4" fill="currentColor"/>
                <path d=${"M9 22V"+(16-10*f)} stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
              </svg>
              ${o(h)}
            </label>`})}
        </div>
      </div>`;let u=h=>r(a.field,Number(h.target.value));return d`<label class="param">${t(a.field)}
      ${a.items?.length?d`<select @change=${u}>
        ${l==null?d`<option value="" disabled selected>—</option>`:""}
        ${a.items.map(h=>d`<option value=${h.value} .selected=${l!=null&&h.value===Number(l)}>${o(h)}</option>`)}
      </select>`:d`<input type="range" min=${a.min} max=${a.max} step=${a.step}
        .value=${String(l??a.min)} @input=${u}>
        <output>${l==null?"\u2014":l+vt[a.field]}</output>`}
    </label>`})}function Q(n){let e=/cold|iced/.test(n),t=e||/latte|milk|macchiato|glass/.test(n),i=/espresso|ristretto|cortado/.test(n)&&!t,r=/water|tea/.test(n),s=/milk|latte|cappu|flat|macchiato|cortado/.test(n),a=/cappu|foam/.test(n),l=t?5:i?20:13,o=t?13:i?15:19,u=l+4,h=a?7:s?5:3,c=/^milk/.test(n)?"#f6e5c7":r?"#98cde2":s?"#ba7846":"#5d301e";return _`<svg viewBox="0 0 64 50" width="56" height="44" aria-hidden="true">
    <ellipse cx="32" cy="44" rx="26" ry="3" fill="#897567" opacity=".28"/>
    ${t?"":_`<path d="M${30+o} ${u+2}q17 -4 10 8q-4 6 -13 5" fill="none" stroke="#ad9481" stroke-width="3"/>`}
    <path d="M${30-o} ${l}H${30+o}L${26+o} 39Q${25+o} 43 ${21+o} 43H${39-o}Q${35-o} 43 ${34-o} 39Z" fill="#f7ede1" stroke="#ac8d74" stroke-width="1.5"/>
    <path d="M${32-o} ${u}H${28+o}L${24+o} 39H${36-o}Z" fill="${c}"/>
    ${s?_`<path d="M${35-o} ${i?34:29}Q30 32 ${25+o} ${i?34:29}L${24+o} 39H${36-o}Z" fill="#f6dbac"/>`:""}
    <path d="M${32-o} ${u}H${28+o}v${h}q${2-o} 3 ${4-2*o} 0Z" fill="${s?"#fff9ee":r?"#c5ecfa":"#db914c"}"/>
    <path d="M${35-o} ${u+1}l3 ${35-u}" stroke="#fff" stroke-width="2" opacity=".48"/>
    ${e?[0,1,2].map(f=>_`<rect x=${22+f*5} y=${f===1?10:17} width="7" height="7" rx="2" fill="#d4f4ff" stroke="#87cfe3"/>`):[0,1].map(f=>_`<path d="M${26+f*7} ${l-2}q3 -3 0 -6" stroke="#b8997f" fill="none" stroke-linecap="round"/>`)}
    ${/double|^2|_2x/.test(n)?_`<text x="47" y="12" fill="currentColor" font-size="12">×2</text>`:""}
  </svg>`}var yt=j`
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
`;function ce(n,e,t,i={}){if(!i.ml&&i.strength==null&&!i.values)return i.capacity==null?n:{...n,capacity:i.capacity};if(!e.length)return null;let r={...n.values,...i.values};if(i.strength!=null&&(r.strength=i.strength),i.ml){let o=z(e,r,i.ml,t);if(!o?.fit)return null;Object.assign(r,o.fit)}let{entity_id:s,product:a,...l}=le(t.entity,{...n,params:e},r);return{...n,custom:!0,values:l,capacity:i.ml||(i.capacity??n.capacity),volume:z(e,l,0,t)?.total??null}}var de=n=>JSON.stringify([n.product,n.custom,Object.entries(n.values).sort(),n.person?.trim().toLowerCase()||""]),$t=(n,e)=>!e.trim()||(n.person||"").toLowerCase().includes(e.trim().toLowerCase());function xt(n,e,t){return e?(n?.total??t)>e?n?.fit?"fit":"blocked":n?.fit&&(n.milkTotal??n.fitted)>n.total?"ask":"keep":"keep"}async function pe(n){if(!n||n.size>2e7||!/^image\/(jpeg|png|webp|heic|avif)$/i.test(n.type))throw Error();let e=await createImageBitmap(n),t=document.createElement("canvas");t.width=t.height=192;let i=Math.min(e.width,e.height);t.getContext("2d").drawImage(e,(e.width-i)/2,(e.height-i)/2,i,i,0,0,192,192),e.close();for(let r of[.84,.65,.45,.25]){let s=t.toDataURL("image/jpeg",r);if(s.length<=24e3)return s}throw Error()}var Gt={keepSize:"Keep size|Zostaw porcj\u0119|Menge behalten|Mantener cantidad|Garder le volume|Mantieni quantit\xE0|Manter dose",recipes:"My recipes|Moje przepisy|Meine Rezepte|Mis recetas|Mes recettes|Le mie ricette|As minhas receitas",saveRecipe:"Save as recipe|Zapisz jako przepis|Als Rezept speichern|Guardar como receta|Enregistrer la recette|Salva come ricetta|Guardar como receita",newRecipe:"New recipe|Nowy przepis|Neues Rezept|Nueva receta|Nouvelle recette|Nuova ricetta|Nova receita",recipeSearch:"Recipe or person|Przepis lub osoba|Rezept oder Person|Receta o persona|Recette ou personne|Ricetta o persona|Receita ou pessoa",recipeHint:"Choose a base drink, customize and save it as a recipe.|Wybierz nap\xF3j bazowy, dostosuj go i zapisz jako przepis.|Getr\xE4nk ausw\xE4hlen, anpassen und als Rezept speichern.|Elige una bebida, personal\xEDzala y gu\xE1rdala como receta.|Choisissez une boisson, adaptez-la et enregistrez la recette.|Scegli una bevanda, personalizzala e salva la ricetta.|Escolha uma bebida, personalize e guarde a receita.",changeDrink:"Change drink|Zmie\u0144 nap\xF3j|Getr\xE4nk wechseln|Cambiar bebida|Changer de boisson|Cambia bevanda|Mudar bebida",single:"Choose single drink|Wybierz pojedyncz\u0105 porcj\u0119|Einzelportion w\xE4hlen|Elegir una porci\xF3n|Choisir une portion|Scegli una porzione|Escolher uma dose",scaled:"Drink resized to fit the cup|Dopasowano porcj\u0119 do szklanki|Menge angepasst|Cantidad adaptada|Volume adapt\xE9|Quantit\xE0 adattata|Quantidade ajustada",fillCup:"Increase all ingredients proportionally?|Powi\u0119kszy\u0107 wszystkie sk\u0142adniki proporcjonalnie?|Alle Zutaten proportional erh\xF6hen?|\xBFAumentar todos los ingredientes proporcionalmente?|Augmenter tous les ingr\xE9dients proportionnellement ?|Aumentare tutti gli ingredienti in proporzione?|Aumentar todos os ingredientes proporcionalmente?",extraMilk:"Top up with milk|Dope\u0142nij mlekiem|Mit Milch auff\xFCllen|Completar con leche|Compl\xE9ter avec du lait|Completa con latte|Completar com leite",maxDose:"Limit per brew|Limit jednego parzenia|Limit pro Bezug|L\xEDmite por preparaci\xF3n|Limite par pr\xE9paration|Limite per erogazione|Limite por prepara\xE7\xE3o",noParams:"Jura reports no editable parameters for this drink.|Jura nie udost\u0119pnia parametr\xF3w do edycji dla tego napoju.|Jura meldet keine einstellbaren Parameter f\xFCr dieses Getr\xE4nk.|Jura no ofrece ajustes para esta bebida.|Jura ne propose aucun r\xE9glage pour cette boisson.|Jura non offre parametri per questa bevanda.|A Jura n\xE3o fornece par\xE2metros para esta bebida.",installing:"Setting up BrewHub\u2026|Konfigurowanie BrewHub\u2026|BrewHub wird eingerichtet\u2026|Configurando BrewHub\u2026|Configuration de BrewHub\u2026|Configurazione di BrewHub\u2026|A configurar o BrewHub\u2026",created:"BrewHub added. Reload to load dashboard cards.|Dodano BrewHub. Od\u015Bwie\u017C stron\u0119, aby wczyta\u0107 karty dashboardu.|BrewHub hinzugef\xFCgt. Seite f\xFCr Karten neu laden.|BrewHub a\xF1adido. Recarga para ver las tarjetas.|BrewHub ajout\xE9. Actualisez pour charger les cartes.|BrewHub aggiunto. Ricarica per le schede.|BrewHub adicionado. Atualize para carregar os cart\xF5es.",checkEntry:"BrewHub already exists. Check its status in HA.|Integracja BrewHub ju\u017C istnieje. Sprawd\u017A jej stan w HA.|BrewHub ist vorhanden. Status in HA pr\xFCfen.|BrewHub ya existe. Comprueba su estado en HA.|BrewHub existe d\xE9j\xE0. V\xE9rifiez son \xE9tat dans HA.|BrewHub esiste gi\xE0. Verifica lo stato in HA.|O BrewHub j\xE1 existe. Verifique o estado no HA.",restart:"Restart HA Core and refresh the browser.|Uruchom ponownie HA Core i od\u015Bwie\u017C przegl\u0105dark\u0119.|HA Core neu starten und Seite neu laden.|Reinicia HA Core y recarga el navegador.|Red\xE9marrez HA Core et actualisez la page.|Riavvia HA Core e aggiorna la pagina.|Reinicie o HA Core e atualize a p\xE1gina.",hide:"Hide|Ukryj|Ausblenden|Ocultar|Masquer|Nascondi|Ocultar",manageCups:"Manage cups|Zarz\u0105dzaj szklankami|Tassen verwalten|Gestionar tazas|G\xE9rer les tasses|Gestisci tazze|Gerir ch\xE1venas",people:"People|Osoby|Personen|Personas|Personnes|Persone|Pessoas",newPerson:"New person|Nowa osoba|Neue Person|Nueva persona|Nouvelle personne|Nuova persona|Nova pessoa",personHint:"Add a person or change the search.|Dodaj osob\u0119 lub zmie\u0144 wyszukiwanie.|Person hinzuf\xFCgen oder Suche \xE4ndern.|A\xF1ade una persona o cambia la b\xFAsqueda.|Ajoutez une personne ou modifiez la recherche.|Aggiungi una persona o cambia la ricerca.|Adicione uma pessoa ou altere a pesquisa.",duplicatePerson:"Person already exists|Ta osoba ju\u017C istnieje|Person existiert bereits|Esa persona ya existe|Cette personne existe d\xE9j\xE0|Persona gi\xE0 presente|A pessoa j\xE1 existe",unlinkPerson:"Drinks will be kept without the name.|Napoje pozostan\u0105 na listach bez przypisanej osoby.|Getr\xE4nke bleiben ohne Namen erhalten.|Las bebidas se conservar\xE1n sin el nombre.|Les boissons seront conserv\xE9es sans nom.|Le bevande resteranno senza nome.|As bebidas ficam sem nome.",person:"Person|Osoba|Person|Persona|Personne|Persona|Pessoa",search:"Find by person|Szukaj po osobie|Nach Person suchen|Buscar por persona|Rechercher par personne|Cerca per persona|Pesquisar por pessoa",photo:"Photo|Zdj\u0119cie|Foto|Foto|Photo|Foto|Foto",photoError:"Invalid photo|B\u0142\u0119dne zdj\u0119cie|Ung\xFCltiges Foto|Foto no v\xE1lida|Photo incorrecte|Foto non valida|Foto inv\xE1lida",settings:"Settings|Ustawienia|Einstellungen|Ajustes|Param\xE8tres|Impostazioni|Defini\xE7\xF5es",admin:"Admin-only widgets|Wid\u017Cety tylko dla administrator\xF3w|Widgets nur f\xFCr Admins|Widgets solo para administradores|Widgets r\xE9serv\xE9s aux administrateurs|Widget solo per amministratori|Widgets s\xF3 para administradores",backup:"Backup|Kopia zapasowa|Sicherung|Copia de seguridad|Sauvegarde|Backup|C\xF3pia de seguran\xE7a",restore:"Replace lists and cups from JSON|Zast\u0105p listy i kubki z pliku JSON|Listen und Tassen aus JSON ersetzen|Reemplazar listas y tazas con JSON|Remplacer listes et tasses par JSON|Sostituisci liste e tazze da JSON|Substituir listas e ch\xE1venas por JSON",denied:"Access denied|Brak uprawnie\u0144|Zugriff verweigert|Acceso denegado|Acc\xE8s refus\xE9|Accesso negato|Acesso negado",conflict:"Lists changed or busy. Retry.|Listy zmienione lub zaj\u0119te. Spr\xF3buj ponownie.|Listen ge\xE4ndert oder belegt. Erneut versuchen.|Listas modificadas u ocupadas. Reintenta.|Listes modifi\xE9es ou occup\xE9es. R\xE9essayez.|Liste modificate o occupate. Riprova.|Listas alteradas ou ocupadas. Tente novamente.",offlineSync:"No connection to BrewHub|Brak po\u0142\u0105czenia z BrewHub|Keine Verbindung zu BrewHub|Sin conexi\xF3n a BrewHub|Connexion \xE0 BrewHub indisponible|Nessuna connessione a BrewHub|Sem liga\xE7\xE3o ao BrewHub",unsaved:"Command sent. Lists not saved!|Polecenie wys\u0142ane. Nie zapisano list!|Gesendet. Listen nicht gespeichert!|Enviado. Listas sin guardar.|Envoy\xE9. Listes non enregistr\xE9es.|Inviato. Liste non salvate.|Enviado. Listas n\xE3o guardadas.",setup:"Restart HA and add the BrewHub integration|Uruchom ponownie HA i dodaj integracj\u0119 BrewHub|HA neu starten und BrewHub hinzuf\xFCgen|Reinicia HA y a\xF1ade BrewHub|Red\xE9marrez HA et ajoutez BrewHub|Riavvia HA e aggiungi BrewHub|Reinicie o HA e adicione BrewHub",duplicate:"Already in favorites|Ju\u017C w ulubionych|Bereits gespeichert|Ya en favoritos|D\xE9j\xE0 dans les favoris|Gi\xE0 nei preferiti|J\xE1 nos favoritos",reset:"Reset|Cofnij|Zur\xFCcksetzen|Restablecer|R\xE9initialiser|Ripristina|Repor"},Ge=(n,e)=>Gt[n]?.split("|")[["en","pl","de","es","fr","it","pt"].indexOf(e)];var wt=[["espresso",80,"Espresso"],["glass",200],["mug",250,"Cappuccino"],["latte",350,"Latte"],["travel",400]],We=wt.map(([n])=>n);function he(n){return typeof n?.name=="string"&&n.name.trim().length>0&&n.name.length<=40&&Number.isSafeInteger(n.ml)&&n.ml>0&&n.ml<=1e4&&We.includes(n.icon)}var ue=n=>JSON.stringify([n.name.trim().toLowerCase(),n.ml]);function Ie(n,e,t){let i=new Set(n.hiddenPresets||[]),r=n.cups.map((o,u)=>({...o,index:u,key:"saved:"+ue(o)+":"+u})),s=new Set(r.map(ue)),a=[];function l(o,u){s.has(ue(o))||(s.add(ue(o)),a.push({...o,key:u,hidden:i.has(u)}))}for(let[o,u,h]of wt)l({icon:o,ml:u,name:h||t(o==="glass"?"tumbler":o)},o);for(let o of e)l(o,"config:"+ue(o));return[...a,...r]}function ke(n){let e=n==="mug"||n==="espresso",t={espresso:20,mug:10,glass:14,latte:4,travel:7}[n],i={espresso:8,mug:7,glass:9,latte:12,travel:10}[n],r=e?35:48-i,s=n==="mug"?1:4;return _`<svg viewBox="0 0 48 46" width="46" height="44" aria-hidden="true">
    <ellipse cx="24" cy="41" rx="19" ry="2.5" fill="#946844" opacity=".23"/>
    ${e?_`<path d="M34 ${t+3}Q47 ${t} 43 ${t+9}Q40 ${t+14} 33 ${t+14}" fill="none" stroke="#ad8059" stroke-width="3"/>`:""}
    <path d="M${i} ${t}H${r}L${r-s} 37Q${r-s} 40 ${r-s-3} 40H${i+s+3}Q${i+s} 40 ${i+s} 37Z"
      stroke="${e?"#a16c43":"#7096a2"}" stroke-width="1.7" fill="${e?"#e7b87f":"#9cd4e655"}"/>
    <path d="M${i+4} ${t+4}L${i+s+4} 34" stroke="white" opacity=".75" stroke-width="2"/>
    ${n==="travel"?_`<rect x="8" y="4" width="32" height="6" rx="2" fill="#594438"/><path d="M12 17H36L34 30H14Z" fill="#bd8353"/>`:""}
    ${e?_`<ellipse cx="21" cy=${t} rx=${(r-i)/2} ry="3" fill="#7d4624" stroke="#f0c992"/>`:""}
  </svg>`}var Ze=class extends M{static properties={save:{attribute:!1},revision:{attribute:!1},loading:{state:!0},catalog:{attribute:!1},manage:{attribute:!1},toggle:{attribute:!1},editing:{state:!0},capacity:{attribute:!1},t:{attribute:!1},saved:{state:!0},draft:{state:!0},error:{state:!0},selected:{state:!0}};choose(e){this.dispatchEvent(new CustomEvent("resize-cup",{detail:e}))}async commit(e=!1){let{index:t,...i}=this.draft;if(i.name=i.name.trim(),!e&&!he(i))return;let r=[...this.saved];e?r.splice(t,1):r[t]=i,await this.save(r,this.base)&&(this.draft=null,!e&&!i.hidden&&!this.manage&&this.choose(this.catalog.find(s=>s.index===t)||i))}render(){let e=this.t,t=this.draft,i=this.manage||this.editing,r=this.catalog.filter(s=>i||!s.hidden);return d`
    ${this.manage?"":d`<button class="edit" aria-pressed=${String(!!this.editing)} @click=${()=>{this.editing=!this.editing}}>⚙ ${e("manageCups")}</button>`}
    <div class="grid" ?data-manage=${i}>
      ${r.map(s=>d`<div>
        <button class="tile" ?disabled=${s.hidden} aria-pressed=${String(this.capacity===s.ml&&this.selected===s.key)}
          @click=${()=>this.choose(s)}>${s.photo?d`<img width="58" height="58" style="border-radius:12px" src=${s.photo} alt="">`:ke(s.icon)}
          <span>${s.name}</span><b>${s.ml} ml</b></button>
        ${i?d`<label class="hide">
          <input type="checkbox" role="switch" aria-label=${e("hide")+" "+s.name} .checked=${!!s.hidden} ?disabled=${!!t}
            @change=${a=>{a.target.checked=!!s.hidden,this.toggle(s)}}>${e("hide")}
        </label>`:""}
        ${s.index!=null?d`<button class="edit" @click=${()=>{this.base=this.revision,this.draft={...this.saved[s.index],index:s.index}}}>✎ ${e("edit")}</button>`:""}
      </div>`)}
    </div>
    ${t?d`
      <div class="editor">
        <label>${e("cupName")}<input maxlength="40" .value=${t.name}
          @input=${s=>{this.draft={...this.draft,name:s.target.value}}}></label>
        <label>ml<input type="number" min="1" step="1" inputmode="numeric" .value=${String(t.ml||"")}
          @input=${s=>{this.draft={...this.draft,ml:s.target.valueAsNumber}}}></label>
      </div>
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{if(s.target.files.length){this.loading=!0;try{let a=await pe(s.target.files[0]);this.draft&&(this.draft={...this.draft,photo:a}),this.error=!1}catch{this.error=!0}finally{this.loading=!1}}}}></label>
      ${t.photo?d`<img width="64" src=${t.photo} alt=""><button @click=${()=>{this.draft={...t,photo:""}}}>×</button>`:""}
      <div class="icons">${We.map(s=>d`<button aria-label=${e(s==="glass"?"tumbler":s)} aria-pressed=${String(t.icon===s)}
        @click=${()=>{this.draft={...this.draft,icon:s}}}>${ke(s)}</button>`)}</div>
      <div class="actions">
        <button class="save" ?disabled=${this.loading||!he(t)} @click=${()=>this.commit()}>${e("save")}</button>
        <button @click=${()=>{this.draft=null}}>${e("cancel")}</button>
        ${t.index<this.saved.length?d`<button @click=${async()=>{await N(this,e,{title:e("remove")+" \xB7 "+t.name+"?",accept:e("remove")})&&this.commit(!0)}}>${e("remove")}</button>`:""}
      </div>`:d`<button class="add" @click=${()=>{this.base=this.revision,this.draft={index:this.saved.length,name:"",icon:"glass",ml:this.capacity||250}}}>＋ ${e("addCup")}</button>`}
    ${this.error?d`<small role="alert">${e("photoError")}</small>`:""}`}static styles=[xe,j`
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
  `]};customElements.get("brewhub-jura-cups")||customElements.define("brewhub-jura-cups",Ze);function kt(n,e){return _`<svg class="machine ${n} ${/cold|iced/i.test(e)?"iced":""}" viewBox="0 0 320 210" aria-hidden="true">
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
      ${[130,160,190].map((t,i)=>_`<g transform="translate(${t} 39)">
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
    ${[136,158,181].map((t,i)=>_`<path class="steam" style="animation-delay:${-.72*i}s" d="M${t} 137q-5 -5 0 -11t0 -11" fill="none" stroke="#fff9ed" stroke-width="2" stroke-linecap="round"/>`)}
  </svg>`}var _t=j`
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
`;var _e={en:"English",pl:"Polski",de:"Deutsch",es:"Espa\xF1ol",fr:"Fran\xE7ais",it:"Italiano",pt:"Portugu\xEAs"},At={jura_ready:["Ready","Gotowy","Bereit","Lista","Pr\xEAte","Pronta","Pronta"],jura_busy:["Brewing","Parzenie","Zubereitung","Preparando","Pr\xE9paration","Preparazione","Prepara\xE7\xE3o"],jura_blocked:["Not ready","Niegotowy","Nicht bereit","No disponible","Pas pr\xEAte","Non pronta","Indispon\xEDvel"],jura_offline:["No data","Brak danych","Keine Daten","Sin datos","Aucune donn\xE9e","Nessun dato","Sem dados"],jura_total:["Drinks","Napoje","Getr\xE4nke","Bebidas","Boissons","Bevande","Bebidas"],jura_filter_alert:["Replace filter","Wymie\u0144 filtr","Filter wechseln","Cambiar filtro","Changer le filtre","Sostituire filtro","Trocar filtro"],jura_descale_alert:["Descale","Odkamie\u0144 ekspres","Entkalken","Descalcificar","D\xE9tartrer","Decalcificare","Descalcificar"],jura_cappu_clean_alert:["Clean milk system","Wyczy\u015B\u0107 uk\u0142ad mleczny","Milchsystem reinigen","Limpiar sistema de leche","Nettoyer le circuit de lait","Pulire circuito latte","Limpar sistema de leite"],jura_clean_alert:["Clean machine","Wyczy\u015B\u0107 ekspres","Ger\xE4t reinigen","Limpiar cafetera","Nettoyer la machine","Pulire macchina","Limpar m\xE1quina"],jura_fill_water:["Fill water tank","Dolej wody","Wasser nachf\xFCllen","A\xF1adir agua","Ajouter de l\u2019eau","Aggiungere acqua","Adicionar \xE1gua"],jura_no_beans:["Add beans","Dosyp ziaren","Bohnen nachf\xFCllen","A\xF1adir granos","Ajouter des grains","Aggiungere chicchi","Adicionar gr\xE3os"],jura_empty_grounds:["Empty grounds","Opr\xF3\u017Cnij fusy","Trester leeren","Vaciar posos","Vider le marc","Svuotare fondi","Esvaziar borras"],jura_filter_change:["Filter","Filtr","Filter","Filtro","Filtre","Filtro","Filtro"],jura_cleaning:["Cleaning","Czyszczenie","Reinigung","Limpieza","Nettoyage","Pulizia","Limpeza"],jura_descale:["Descaling","Odkamienianie","Entkalkung","Descalcificaci\xF3n","D\xE9tartrage","Decalcificazione","Descalcifica\xE7\xE3o"],jura_cycles:["Service cycles","Cykle konserwacji","Pflegezyklen","Ciclos de mantenimiento","Cycles d\u2019entretien","Cicli di manutenzione","Ciclos de manuten\xE7\xE3o"],jura_cappu_clean:["Milk cleaning","Czyszczenie uk\u0142adu mlecznego","Milchreinigung","Limpieza de leche","Nettoyage lait","Pulizia latte","Limpeza do leite"],jura_cappu_rinse:["Milk rinse","P\u0142ukanie uk\u0142adu mlecznego","Milchsp\xFClung","Enjuague de leche","Rin\xE7age lait","Risciacquo latte","Enxaguamento do leite"],jura_coffee_rinse:["Coffee rinse","P\u0142ukanie ekspresu","Kaffeesp\xFClung","Enjuague de caf\xE9","Rin\xE7age caf\xE9","Risciacquo caff\xE8","Enxaguamento do caf\xE9"],jura_defaults:["Profile estimate. Saved settings may differ.","Szacunek z profilu. Zapisane ustawienia mog\u0105 si\u0119 r\xF3\u017Cni\u0107.","Profilwert. Gespeicherte Einstellungen k\xF6nnen abweichen.","Estimaci\xF3n del perfil. Los ajustes guardados pueden variar.","Estimation du profil. Les r\xE9glages enregistr\xE9s peuvent diff\xE9rer.","Stima del profilo. Le impostazioni salvate possono variare.","Estimativa do perfil. Os ajustes guardados podem variar."],jura_noVolume:["Volume unavailable","Brak danych o obj\u0119to\u015Bci","Volumen unbekannt","Volumen desconocido","Volume inconnu","Volume sconosciuto","Volume desconhecido"],jura_tumbler:["Glass","Szklanka","Glas","Vaso","Verre","Bicchiere","Copo"],jura_cups:["My cups","Moje szklanki","Meine Tassen","Mis tazas","Mes tasses","Le mie tazze","As minhas ch\xE1venas"],jura_cupName:["Name","Nazwa","Name","Nombre","Nom","Nome","Nome"],jura_addCup:["Add a cup","Dodaj szklank\u0119","Tasse hinzuf\xFCgen","A\xF1adir taza","Ajouter une tasse","Aggiungi tazza","Adicionar ch\xE1vena"],jura_edit:["Edit","Edytuj","Bearbeiten","Editar","Modifier","Modifica","Editar"],jura_save:["Save","Zapisz","Speichern","Guardar","Enregistrer","Salva","Guardar"],jura_cancel:["Cancel","Anuluj","Abbrechen","Cancelar","Annuler","Annulla","Cancelar"],jura_remove:["Delete","Usu\u0144","L\xF6schen","Eliminar","Supprimer","Elimina","Eliminar"],jura_espresso:["Espresso","Fili\u017Canka","Espressotasse","Espresso","Expresso","Espresso","Expresso"],jura_mug:["Mug","Kubek","Becher","Taza","Mug","Tazza","Caneca"],jura_latte:["Tall glass","Wysoka szklanka","Hohes Glas","Vaso alto","Grand verre","Bicchiere alto","Copo alto"],jura_travel:["Travel mug","Kubek termiczny","Thermobecher","Termo","Mug isotherme","Tazza termica","Copo t\xE9rmico"],jura_local:["Saved in this browser","Zapis w tej przegl\u0105darce","In diesem Browser gespeichert","Guardado en este navegador","Enregistr\xE9 dans ce navigateur","Salvato nel browser","Guardado neste navegador"],jura_storageError:["Storage unavailable. Changes are temporary.","Brak dost\u0119pu do pami\u0119ci. Zmiany s\u0105 tymczasowe.","Speicher fehlt. \xC4nderungen sind tempor\xE4r.","Sin almacenamiento. Cambios temporales.","Stockage indisponible. Modifications temporaires.","Memoria non disponibile. Modifiche temporanee.","Sem armazenamento. Altera\xE7\xF5es tempor\xE1rias."],jura_queue:["Queue","Kolejka","Warteschlange","Cola","File d\u2019attente","Coda","Fila"],jura_queueAdd:["Add to queue","Do kolejki","Zur Warteschlange","A\xF1adir a la cola","Ajouter \xE0 la file","Aggiungi alla coda","Adicionar \xE0 fila"],jura_queued:["Added to queue","Dodano do kolejki","Zur Warteschlange hinzugef\xFCgt","A\xF1adido a la cola","Ajout\xE9 \xE0 la file","Aggiunto alla coda","Adicionado \xE0 fila"],jura_nextDrink:["Next in queue","Nast\u0119pny w kolejce","Als N\xE4chstes","Siguiente en la cola","Prochain dans la file","Prossimo in coda","Seguinte na fila"],jura_brewNext:["Brew next","Przygotuj nast\u0119pny","N\xE4chstes zubereiten","Preparar siguiente","Pr\xE9parer le suivant","Prepara il prossimo","Preparar seguinte"],jura_favorites:["Favorites","Ulubione","Favoriten","Favoritos","Favoris","Preferiti","Favoritos"],jura_addFavorite:["Add to favorites","Dodaj do ulubionych","Zu Favoriten hinzuf\xFCgen","A\xF1adir a favoritos","Ajouter aux favoris","Aggiungi ai preferiti","Adicionar aos favoritos"],jura_history:["History","Historia","Verlauf","Historial","Historique","Cronologia","Hist\xF3rico"],jura_historyHint:["Commands accepted by Home Assistant; completion is not verified.","Polecenia przyj\u0119te przez Home Assistant; zako\u0144czenie parzenia nie jest sprawdzane.","Von Home Assistant angenommene Befehle; Abschluss wird nicht gepr\xFCft.","\xD3rdenes aceptadas por Home Assistant; no se verifica su finalizaci\xF3n.","Commandes accept\xE9es par Home Assistant ; leur fin n\u2019est pas v\xE9rifi\xE9e.","Comandi accettati da Home Assistant; il completamento non \xE8 verificato.","Comandos aceites pelo Home Assistant; a conclus\xE3o n\xE3o \xE9 verificada."],jura_emptyList:["No drinks yet","Brak napoj\xF3w","Noch keine Getr\xE4nke","A\xFAn no hay bebidas","Aucune boisson","Nessuna bevanda","Ainda sem bebidas"],jura_listFull:["List is full (100 drinks).","Lista jest pe\u0142na (100 napoj\xF3w).","Liste ist voll (100 Getr\xE4nke).","La lista est\xE1 llena (100 bebidas).","La liste est pleine (100 boissons).","La lista \xE8 piena (100 bevande).","A lista est\xE1 cheia (100 bebidas)."],jura_moveUp:["Move up","Przenie\u015B wy\u017Cej","Nach oben","Subir","Monter","Sposta su","Mover para cima"],jura_moveDown:["Move down","Przenie\u015B ni\u017Cej","Nach unten","Bajar","Descendre","Sposta gi\xF9","Mover para baixo"],jura_savedRecipe:["Machine recipe","Przepis ekspresu","Ger\xE4terezept","Receta de la m\xE1quina","Recette de la machine","Ricetta della macchina","Receita da m\xE1quina"],jura_customRecipe:["Customized","W\u0142asne ustawienia","Angepasst","Personalizado","Personnalis\xE9","Personalizzato","Personalizado"],jura_fitHint:["Choose a drink and enable customization to fit it to the cup.","Wybierz nap\xF3j i w\u0142\u0105cz \u201EDostosuj ten nap\xF3j\u201D, aby dopasowa\u0107 porcj\u0119.","Getr\xE4nk ausw\xE4hlen und Anpassung aktivieren.","Elige una bebida y activa la personalizaci\xF3n.","Choisissez une boisson et activez la personnalisation.","Scegli una bevanda e attiva la personalizzazione.","Escolha uma bebida e ative a personaliza\xE7\xE3o."],jura_stats:["Drink statistics","Statystyki napoj\xF3w","Getr\xE4nkestatistik","Estad\xEDsticas de bebidas","Statistiques des boissons","Statistiche bevande","Estat\xEDsticas de bebidas"],jura_noStats:["No recipe counters available","Brak dost\u0119pnych licznik\xF3w napoj\xF3w","Keine Getr\xE4nkez\xE4hler verf\xFCgbar","Sin contadores disponibles","Aucun compteur disponible","Nessun contatore disponibile","Sem contadores dispon\xEDveis"],jura_coldHint:["No Cold Brew button detected. Jura Connect 1.7.0 cannot select this mode. Use the machine display.","Nie wykryto przycisku Cold Brew. Jura Connect 1.7.0 nie udost\u0119pnia wyboru tego trybu. Wybierz go na ekranie ekspresu.","Keine Cold-Brew-Taste. Jura Connect 1.7.0 bietet diesen Modus nicht an. Am Ger\xE4t w\xE4hlen.","Sin bot\xF3n Cold Brew. Jura Connect 1.7.0 no ofrece este modo. Selecci\xF3nalo en la m\xE1quina.","Pas de bouton Cold Brew. Jura Connect 1.7.0 ne propose pas ce mode. Utilisez l\u2019\xE9cran de la machine.","Pulsante Cold Brew assente. Jura Connect 1.7.0 non offre questa modalit\xE0. Usa il display della macchina.","Sem bot\xE3o Cold Brew. Jura Connect 1.7.0 n\xE3o oferece este modo. Use o ecr\xE3 da m\xE1quina."],jura_volume:["Estimated volume","Obj\u0119to\u015B\u0107 napoju","Gesch\xE4tztes Volumen","Volumen estimado","Volume estim\xE9","Volume stimato","Volume estimado"],jura_glass:["Glass capacity","Pojemno\u015B\u0107 szklanki","Glasgr\xF6\xDFe","Capacidad del vaso","Capacit\xE9 du verre","Capacit\xE0 del bicchiere","Capacidade do copo"],jura_room:["Space left","Pozostanie","Frei","Espacio libre","Espace libre","Spazio libero","Espa\xE7o livre"],jura_overflow:["Over capacity by","Przekroczenie o","Zu viel","Exceso","D\xE9passement","Eccesso","Excesso"],jura_target:["Target","Cel","Ziel","Objetivo","Objectif","Obiettivo","Objetivo"],jura_fit:["Fit to glass","Dopasuj do szklanki","An Glas anpassen","Ajustar al vaso","Adapter au verre","Adatta al bicchiere","Ajustar ao copo"],jura_small:["Use a larger glass","Wybierz wi\u0119ksz\u0105 szklank\u0119","Gr\xF6\xDFeres Glas w\xE4hlen","Usa un vaso mayor","Choisissez un verre plus grand","Usa un bicchiere pi\xF9 grande","Use um copo maior"],jura_custom:["Customize this drink","Dostosuj ten nap\xF3j","Getr\xE4nk anpassen","Personalizar bebida","Personnaliser la boisson","Personalizza bevanda","Personalizar bebida"],jura_strength:["Strength","Moc","St\xE4rke","Intensidad","Intensit\xE9","Intensit\xE0","Intensidade"],jura_water_ml:["Water","Woda","Wasser","Agua","Eau","Acqua","\xC1gua"],jura_milk_s:["Milk","Mleko","Milch","Leche","Lait","Latte","Leite"],jura_milk_foam_s:["Milk foam","Pianka mleczna","Milchschaum","Espuma de leche","Mousse de lait","Schiuma di latte","Espuma de leite"],jura_temperature:["Temperature","Temperatura","Temperatur","Temperatura","Temp\xE9rature","Temperatura","Temperatura"],jura_grinder_ratio:["Grinder ratio","Proporcje m\u0142ynk\xF3w","Mahlwerkverh\xE4ltnis","Proporci\xF3n de molinos","Ratio des moulins","Rapporto macinini","Propor\xE7\xE3o dos moinhos"],jura_bypass_ml:["Extra water","Dodatkowa woda","Zusatzwasser","Agua adicional","Eau suppl\xE9mentaire","Acqua aggiuntiva","\xC1gua extra"],jura_low:["Low","Niska","Niedrig","Baja","Basse","Bassa","Baixa"],jura_medium:["Medium","\u015Arednia","Mittel","Media","Moyenne","Media","M\xE9dia"],jura_normal:["Normal","Normalna","Normal","Normal","Normale","Normale","Normal"],jura_high:["High","Wysoka","Hoch","Alta","Haute","Alta","Alta"],jura_energy_save:["Energy saving","Oszcz\u0119dzanie energii","Energiesparmodus","Ahorro de energ\xEDa","\xC9conomie d\u2019\xE9nergie","Risparmio energetico","Poupan\xE7a de energia"],jura_drink:["Choose a drink","Wybierz nap\xF3j","Getr\xE4nk w\xE4hlen","Elige una bebida","Choisir une boisson","Scegli una bevanda","Escolha uma bebida"],jura_brew:["Brew","Przygotuj","Zubereiten","Preparar","Pr\xE9parer","Prepara","Preparar"],jura_confirm:["Is the cup in place? Start","Czy fili\u017Canka jest pod wylewk\u0105? Uruchomi\u0107","Tasse bereit? Starten","\xBFTaza colocada? Preparar","Tasse en place ? Pr\xE9parer","Tazza pronta? Preparare","Ch\xE1vena no lugar? Preparar"],jura_sent:["Request sent","Wys\u0142ano polecenie","Anfrage gesendet","Solicitud enviada","Demande envoy\xE9e","Richiesta inviata","Pedido enviado"],jura_failed:["Request failed. Check the machine and permissions.","Nie uda\u0142o si\u0119 wys\u0142a\u0107 polecenia. Sprawd\u017A ekspres i uprawnienia.","Fehler. Ger\xE4t und Rechte pr\xFCfen.","Error. Revisa la m\xE1quina y los permisos.","\xC9chec. V\xE9rifiez la machine et les droits.","Errore. Verifica macchina e permessi.","Erro. Verifique a m\xE1quina e as permiss\xF5es."],jura_missing:["No drink buttons found","Nie znaleziono przycisk\xF3w napoj\xF3w","Keine Getr\xE4nketasten gefunden","No hay botones de bebidas","Aucun bouton de boisson","Nessun pulsante bevanda","Sem bot\xF5es de bebidas"]};function Ke(n){let e=n?.toLowerCase().split(/[-_]/)[0];return Object.hasOwn(_e,e)?e:"en"}function Je(n,e){let t=At[n],i=typeof t=="string"?At[t]:t;return i?.[Object.keys(_e).indexOf(e)]??i?.[0]??n}function Vi(n,e){let t=Ke(e);return Ge(n,t)??Je("jura_"+n,t)}var zt={filter_change:"filter",cleaning:"cleaning",descale:"descaling"},Wt={...zt,cappu_clean:"cappuccino_clean",cappu_rinse:"cappuccino_rinse",coffee_rinse:"coffee_rinse"},fe=n=>n!=null&&!["","unknown","unavailable"].includes(n),Ye=n=>Array.isArray(n)?n:typeof n=="string"?n.split(/,\s*/):[];function jt(n,e){let{state:t,attributes:i={}}=n?.[e]??{};if(!fe(t)||i.last_poll_success===!1)return{mode:"offline",alerts:[]};let r=e.slice(0,-6),s=c=>n[r+c]?.state,a=(c,f)=>{let m=s(c)??f;return fe(m)&&Number.isFinite(+m)?+m:null},l=new Set([...Ye(i.blocking_alerts),i.brew_blocker,...Ye(i.active_alerts)]);t.endsWith("_alert")&&l.add(t);let o=i.brew_blocker,u=i.brew_ready??(t==="coffee_ready"||l.has("coffee_ready")),h=i.brewing?"busy":u&&!o?"ready":"blocked";return h==="blocked"&&![...l].some(c=>c&&c!=="coffee_ready")&&l.add(t),{mode:h,alerts:[...l].filter(c=>typeof c=="string"&&c&&c!=="coffee_ready"&&c!=="brewing"),model:fe(s("machine_type"))?s("machine_type"):"Z10",progress:i.brewing&&fe(s("brew_progress"))?s("brew_progress"):null,total:a("brew_total"),levels:Object.entries(zt).map(([c,f])=>[c,a(f+"_level",i.percents?.[c])]),cycles:Object.entries(Wt).map(([c,f])=>[c,a(f+"_cycles",i.counters?.[c])]).filter(([,c])=>c!==null)}}function Ae(n,e){let t=n?.states??{},i=t[e]?.attributes??{},r="button."+e.slice(7,-6)+"brew_",s=n?.entities?.[e]?.device_id,a=Ye(i.blocked_products).map(u=>String(u).toLowerCase()),l=jt(t,e).mode==="ready"&&i.brew_ready===!0,o=[];for(let u of Object.keys(t)){if(!u.startsWith(r))continue;let h=n.entities?.[u];if(s&&h?.device_id&&s!==h.device_id||h?.platform&&h.platform!=="jura")continue;let c=u.slice(r.length);if(!c||c==="product")continue;let f="component.jura.entity.select.brew_product.state."+c,m=n.localize?.(f),y=m&&m!==f?m:c.split("_").map(S=>S.charAt(0).toUpperCase()+S.slice(1)).join(" ");o.push({id:u,name:y,product:c,enabled:l&&!a.includes(c)&&t[u].state!=="unavailable"})}return o.sort((u,h)=>u.name.localeCompare(h.name))}function It(n,e){let t=e.slice(0,-6)+"brew_",i=n?.entities?.[e]?.device_id,r=[];for(let[s,a]of Object.entries(n?.states??{})){if(!s.startsWith(t))continue;let l=s.slice(t.length),o=n.entities?.[s];if(!l||["total","progress"].includes(l)||i&&o?.device_id&&o.device_id!==i||o?.platform&&o.platform!=="jura")continue;let u=a.attributes??{};if(u.unit_of_measurement!=="brews"&&u.state_class!=="total_increasing")continue;let h=Number(a.state);if(!fe(a.state)||!Number.isSafeInteger(h)||h<0)continue;let c="component.jura.entity.select.brew_product.state."+l,f=n.localize?.(c),m=f&&f!==c?f:l.replaceAll("_"," ").replace(/\b\w/g,y=>y.toUpperCase());r.push({product:l,name:m,count:h})}return r.sort((s,a)=>a.count-s.count||s.name.localeCompare(a.name))}var St=new Map([["2_espresso","espresso"],["2_espressos","espresso"],["2_espressi","espresso"],["2_coffee","coffee"],["2_coffees","coffee"],["2_cafe_barista","cafe_barista"],["2_barista_lungo","barista_lungo"]]);function me(n,e,t){let i=B(n,e.entity,t),r=z(i,{},0,e);if(r)return r.total;let s=St.get(t);if(!s)return null;let a=z(B(n,e.entity,s),{},0,e);return a?2*a.total:null}var A=n=>n?.trim().toLowerCase()||"",Zt=["favorites","recipes","queue","history"],Qe=()=>({people:[],recipes:[],cups:[],queue:[],history:[],favorites:[]}),ze=class extends M{static properties={favoriteFor:{state:!0},recipeDraft:{state:!0},uploading:{state:!0},recipeQuery:{state:!0},picking:{state:!0},editingDrink:{state:!0},profileName:{state:!0},peopleSearch:{state:!0},view:{state:!0},busy:{state:!0},readonly:{state:!0},language:{state:!0},query:{state:!0},person:{state:!0},drafts:{state:!0},adminOnly:{state:!0},capacity:{state:!0},profile:{state:!0},values:{state:!0},custom:{state:!0},hass:{attribute:!1},config:{state:!0},selected:{state:!0},pending:{state:!0},notice:{state:!0},lists:{state:!0},storageError:{state:!0}};static getStubConfig(e){return{entity:Object.keys(e.states).find(t=>/^sensor\..+_status$/.test(t)&&(e.entities?.[t]?.platform==="jura"||e.states[t].attributes?.brew_ready!=null))||"sensor.jura_status"}}setConfig(e){if(!/^sensor\.[a-z0-9_]+_status$/.test(e.entity))throw new Error("Expected sensor.*_status");this.selected="",this.picking=!1,this.recipeDraft=null,this.recipeQuery="",this.notice="";for(let t of["cup_ml","milk_ml_per_s","foam_ml_per_s"])if(e[t]!=null&&(!Number.isFinite(e[t])||e[t]<=0))throw new Error(t);if(e.cups!==void 0&&(!Array.isArray(e.cups)||!e.cups.every(he)))throw Error("Invalid cups");this.cupKey=null,this.capacity=e.cup_ml??0,this.config=e,this.values={},this.custom=!1,this.profile=null,this.source=null,this.lists=Qe(),this.generation={},this.revision=void 0,this.drafts={},this.editingDrink=null,this.query="",this.peopleSearch="",this.profileName="",this.favoriteFor=null,this.person="";try{this.language=localStorage.getItem("brewhub.lang")}catch{}this.storageError=!1}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>this.sync(),3e3),this.sync()}disconnectedCallback(){clearInterval(this.timer),clearTimeout(this.flash),clearTimeout(this.noticeTimer),super.disconnectedCallback()}rpc(e){return this.hass.callWS({type:"brewhub/library",entity:this.config.entity,revision:this.revision,...e})}async sync(){if(!this.hass?.callWS||!this.config||this.pending||this.syncing)return;let e=this.generation,t=this.revision;this.syncing=!0;try{let i=await this.rpc({});if(e!==this.generation||this.pending||t!==this.revision)return;if(i.version!=="0.1.5")throw{code:"restart"};i.data&&(this.lists=i.data),this.revision=i.revision,this.adminOnly=i.admin,this.busy=i.busy,this.readonly=i.readonly,this.storageError=""}catch(i){if(e!==this.generation)return;this.storageError=i.code==="restart"?"restart":i.code==="denied"?"denied":i.code==="unknown_command"?"setup":"offlineSync",this.lists=Qe(),this.revision=void 0}finally{this.syncing=!1}}async saveLists(e,t={},i=this.revision){if(i==null||this.readonly)return this.notice="denied",!1;let r=this.generation;this.pending=!0;try{let s=await this.rpc({revision:i,data:e,...t});return this.generation!==r?!1:s.conflict?(this.notice="conflict",!1):(this.lists=s.data,this.revision=s.revision,t.admin!=null&&(this.adminOnly=t.admin),this.notice="",!0)}catch(s){return this.notice=s.code==="denied"?"denied":"failed",!1}finally{this.pending=!1,this.sync()}}async picture(e,t,i){let r=this.revision;try{let s=i?await pe(i):"";await this.saveLists({...this.lists,[e]:this.lists[e].map(a=>a.uid===t.uid?{...a,photo:s}:a)},{},r)}catch{this.notice="photoError"}}toggleCup(e){if(e.index!=null){let i=this.lists.cups.map((r,s)=>s===e.index?{...r,hidden:!r.hidden}:r);return this.saveLists({...this.lists,cups:i})}let t=new Set(this.lists.hiddenPresets||[]);return e.hidden?t.delete(e.key):t.add(e.key),this.saveLists({...this.lists,hiddenPresets:[...t]})}async sizing(e,t,i,r,s){let a=z(e,t,i,this.config),l=xt(a,i,r);if(l==="ask"){let o=a.milkFit,u=a.milkTotal??a.fitted,h=o?we(a,s)+" \xB7 "+s("milk_s")+" "+a.fit.milk_s+" s \u2192 "+o.milk_s+" s. ":"";l=await N(this,s,{title:s(o?"extraMilk":"fillCup"),detail:h+a.total+" ml \u2192 \u2248 "+u+" ml \xB7 "+s("glass")+" "+i+" ml",accept:s(o?"extraMilk":"fit"),decline:s("keepSize")})?o?"milk":"fit":"keep"}return{action:l,model:a}}async selectCup(e,t,i,r){if(this.capacity=t,this.cupKey=i,!e||!t)return;let s=B(this.profile,this.config.entity,e.product),a=this.custom?this.values:{},{action:l,model:o}=await this.sizing(s,a,t,me(this.profile,this.config,e.product),r);this.selected!==e.id||this.capacity!==t||(l==="fit"||l==="milk"?(this.values={...a,...l==="milk"?o.milkFit:o.fit},this.custom=!0,this.notice="scaled"):this.notice=l==="blocked"?"small":"")}selectDrink(e,t){this.picking=!1,this.selected=e.id,this.notice="",this.custom=!1,this.values={},this.selectCup(e,this.capacity,this.cupKey,t)}async resizeOrder(e,t,i,r,s){let a=this.revision,l=this.drafts[e.uid]||{},o=l.ml?ce(e,t,this.config,l):null,u={...l,ml:0,capacity:i,cupKey:r};o&&(u.values=o.values);let{action:h,model:c}=await this.sizing(t,u.values||e.values,i,e.volume,s);if(a!==this.revision){this.notice="conflict";return}h==="milk"?u.values={...u.values,...c.milkFit}:h!=="keep"&&(u.ml=i),this.drafts={...this.drafts,[e.uid]:u}}orderEditor(e,t,i,r,s){let a=e.uid,l=this.drafts[a]||{},o=r?.values??e.values,u=r?.capacity??e.capacity,h=z(i,o,u,this.config),c=m=>{this.drafts={...this.drafts,[a]:{values:{...o,...m},capacity:u}}},f=async()=>{let m=this.lists[t].map(y=>y.uid===a?r:y);await this.saveLists({...this.lists,[t]:m})&&(this.drafts={...this.drafts,[a]:{}},this.editingDrink=null)};return d`<div class="order-editor">
      <strong>${e.name} · ${s("custom")}</strong>
      ${Ve({...e,params:i},o,s,this.hass,(m,y)=>c({[m]:y}),a)}
      ${Fe(h,u,s,m=>this.resizeOrder(e,i,m,null,s),c)}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.editingDrink=null,this.drafts={...this.drafts,[a]:{}}}}>${s("cancel")}</button>
        ${t!=="history"?d`<button ?disabled=${!r||!l.values&&!l.ml&&l.strength==null} @click=${f}>${s("save")}</button>`:""}
        <button ?disabled=${!r||!Ae(this.hass,this.config.entity).some(m=>m.product===e.product&&m.enabled)}
          @click=${()=>this.brewOrder(r,s,t==="queue")}>☕ ${s("brew")}</button>
      </div>
    </div>`}quick(e,t,i,r){let s=B(this.profile,this.config.entity,e.product),a=s.find(c=>c.field==="strength"),l=this.drafts[e.uid]||{},o=c=>{this.drafts={...this.drafts,[e.uid]:c?{...l,...c}:{}}},u=l.strength??l.values?.strength??e.values.strength??a?.default,h;try{h=ce(e,s,this.config,l)}catch{}return d`<div class="quick">
      ${a?d`<label>${i("strength")} <select @change=${c=>o({strength:+c.target.value})}>
        ${oe(a).map(c=>d`<option .selected=${u===c} value=${c}>${c}</option>`)}
      </select></label>`:""}
      ${z(s,l.values||e.values,0,this.config)?d`
        <label>${i("fit")} <input type="number" placeholder="ml" min="1" max="10000" .value=${String(l.ml||l.capacity||"")}
          @change=${c=>this.resizeOrder(e,s,c.target.validity.valid&&c.target.valueAsNumber||0,null,i)}></label>
        ${r.map(c=>d`<button class="mini" aria-pressed=${String(c.key===l.cupKey)} @click=${()=>this.resizeOrder(e,s,c.ml,c.key,i)}>
          ${c.photo?d`<img src=${c.photo} alt="">`:ke(c.icon)} ${c.name} · ${c.ml} ml</button>`)}`:""}
      ${s.length?d`<button class="mini customize" aria-expanded=${String(this.editingDrink===e.uid)}
        @click=${()=>{this.editingDrink=this.editingDrink===e.uid?null:e.uid}}>✎ ${i("custom")}</button>`:""}
      ${l.values||l.capacity!=null||l.ml||l.strength!=null?d`<button class="mini" @click=${()=>o(null)}>↺ ${i("reset")}</button>
        <strong>${h?h.volume==null?"":"\u2248 "+h.volume+" ml":i("small")}</strong>`:""}
    </div>`}async restore(e,t){let i=this.revision;if(!(!e||!await N(this,t,{title:t("restore")+"?",detail:e.name,accept:t("restore"),icon:"\u2191"})))try{let r=JSON.parse(await e.text());await this.saveLists(r,{},i)}catch{this.notice="failed"}}settings(e){return d`<details .open=${!!this.view}><summary>⚙ ${e("settings")}</summary>
      <select aria-label="Language" @change=${t=>{this.language=t.target.value,localStorage.setItem("brewhub.lang",this.language)}}>
        <option value="">Home Assistant</option>
        ${Object.entries(_e).map(([t,i])=>d`<option value=${t} .selected=${this.language===t}>${i}</option>`)}
      </select>
      ${this.hass?.user?.is_admin&&this.revision?d`
        <p><label><input type="checkbox" .checked=${!!this.adminOnly} @change=${t=>{let i=t.target.checked;t.target.checked=!i,this.saveLists(this.lists,{admin:i})}}> ${e("admin")}</label></p>
        <button @click=${()=>{let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([JSON.stringify(this.lists)],{type:"application/json"})),t.download="BrewHub-"+this.config.entity+".json",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}}>↓ ${e("backup")}</button>
        <label class="drop" @dragover=${t=>t.preventDefault()} @drop=${t=>{t.preventDefault(),this.restore(t.dataTransfer.files[0],e)}}>
          ↑ ${e("restore")} <input type="file" accept=".json" @change=${t=>this.restore(t.target.files[0],e)}></label>`:""}
      <pre>type: custom:brewhub-card
entity: ${this.config.entity}

type: custom:brewhub-list
entity: ${this.config.entity}
list: favorites</pre>
    </details>`}snapshot(e){let t=B(this.profile,this.config.entity,e.product),i=!!this.custom;if(i&&!t.length)throw Error("Recipe unavailable");let{entity_id:r,product:s,...a}=i?le(this.config.entity,{...e,params:t},this.values):{},l=i?z(t,a,this.capacity,this.config)?.total??null:me(this.profile,this.config,e.product);return{person:this.person.trim(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2),product:e.product,name:e.name,custom:i,values:a,volume:l,capacity:this.capacity||0}}async editPerson(e,t="",i=!1){let r=this.revision,s=i?"":await N(this,e,{title:e(t?"edit":"newPerson"),initial:t||this.peopleSearch,required:!0,accept:e("save"),icon:"\u2659"});if(s==null||i&&!await N(this,e,{title:e("remove")+" \xB7 "+t+"?",detail:e("unlinkPerson"),accept:e("remove"),icon:"\u2659"}))return;if(r!==this.revision){this.notice="conflict";return}let a={...this.lists};if(s&&a.people.some(l=>l!==t&&A(l)===A(s))){this.profileName=s,this.peopleSearch="",this.notice="duplicatePerson";return}if(a.people=t?a.people.map(l=>l===t?s:l).filter(Boolean):[...a.people,s],t)for(let l of Zt)a[l]=a[l].map(o=>A(o.person)===A(t)?{...o,person:s}:o);await this.saveLists(a,{},r)&&(this.peopleSearch="",this.profileName=s,t&&A(this.person)===A(t)&&(this.person=s))}async openFavorites(e){this.favoriteFor=e,this.notice="",await this.updateComplete,this.renderRoot.querySelector(".favorite-picker").showModal()}favoritePicker(e,t){let i=this.favoriteFor;if(!i)return"";let r=new Set(this.lists.favorites.filter(a=>A(a.person)===A(i)).map(de)),s=a=>{let l={...a,person:i},o=r.has(de(l));return d`<button class="mini pick" ?disabled=${o||this.pending} @click=${async()=>{await this.addOrder("favorites",l)&&(this.favoriteFor=null)}}>
        ${a.photo?d`<img alt="" src=${a.photo}>`:a.symbol||Q(a.product)}
        <span>${a.name}</span> ${o?"\u2713":"\uFF0B"}
      </button>`};return d`<dialog class="favorite-picker" @cancel=${()=>{this.favoriteFor=null}}>
      <strong>♡ ${e("addFavorite")} · ${i}</strong>
      ${this.notice?d`<p>${e(this.notice)}</p>`:""}
      ${this.lists.recipes.length?d`<h3>${e("recipes")}</h3>
        <div class="pick-grid">${this.lists.recipes.map(s)}</div>`:""}
      <h3>${e("total")}</h3>
      <div class="pick-grid">${t.map(a=>s({product:a.product,name:a.name,custom:!1,values:{},volume:me(this.profile,this.config,a.product),capacity:0}))}</div>
      <div class="order-actions"><button class="mini" @click=${()=>{this.favoriteFor=null}}>${e("cancel")}</button></div>
    </dialog>`}async nameRecipe(e,t=!1){try{this.notice="",this.recipeDraft={...e,edit:t,revision:this.revision},await this.updateComplete,this.renderRoot.querySelector("dialog").showModal()}catch{this.notice="failed"}}recipeDialog(e){let t=this.recipeDraft;if(!t)return"";let i=s=>{this.recipeDraft={...this.recipeDraft,...s}},r=async()=>{if(t.revision!==this.revision){this.notice="conflict";return}let{edit:s,revision:a,...l}=t;l.name=l.name.trim(),(s?await this.saveLists({...this.lists,recipes:this.lists.recipes.map(u=>u.uid===l.uid?l:u)}):await this.addOrder("recipes",l))&&(this.recipeDraft=null,this.recipeQuery="",this.query="",this.dispatchEvent(new CustomEvent("show-recipes")))};return d`<dialog @cancel=${()=>{this.recipeDraft=null}}>
      <strong>${e(t.edit?"edit":"newRecipe")} · ${t.product.replaceAll("_"," ")}</strong>
      <label>${e("cupName")} <input autofocus maxlength="100" .value=${t.name} @input=${s=>i({name:s.target.value})}></label>
      <div class="symbols">
        ${["\u2615","\u{1F95B}","\u{1F9CA}","\u{1F36B}","\u{1F36F}","\u{1F330}","\u{1F33F}","\u{1F319}"].map(s=>d`
          <button class="mini" aria-pressed=${String(t.symbol===s&&!t.photo)} @click=${()=>i({symbol:s,photo:""})}>${s}</button>`)}
        <input aria-label="Emoji" placeholder="Emoji" maxlength="12" .value=${t.symbol||""} @input=${s=>i({symbol:s.target.value,photo:""})}>
      </div>
      <label>📷 ${e("photo")} <input type="file" accept="image/*" @change=${async s=>{let a=s.target.files[0];if(a){this.uploading=!0;try{let l=await pe(a);this.recipeDraft?.uid===t.uid&&i({photo:l})}catch{this.notice="photoError"}finally{this.uploading=!1}}}}></label>
      ${t.photo?d`<img width="96" src=${t.photo} alt="">`:""}
      ${this.notice?d`<small>${e(this.notice)}</small>`:""}
      <div class="order-actions">
        <button class="mini" @click=${()=>{this.recipeDraft=null}}>${e("cancel")}</button>
        <button class="save-recipe" ?disabled=${!t.name.trim()||this.pending||this.uploading} @click=${r}>${e("save")}</button>
      </div>
    </dialog>`}async addOrder(e,t){let i={...t,uid:Date.now().toString(36)+Math.random().toString(36).slice(2),created:Date.now()},r=this.lists[e];if(e==="favorites"&&r.some(a=>de(a)===de(i)))return this.notice="duplicate",!1;if(e!=="history"&&r.length>=100)return this.notice="listFull",!1;let s=e==="queue"?[...r,i]:[i,...r];return this.saveLists({...this.lists,[e]:s.slice(0,100)})}removeOrder(e,t){this.saveLists({...this.lists,[e]:this.lists[e].filter(i=>i.uid!==t)})}moveOrder(e,t){let i=[...this.lists.queue],r=i.findIndex(a=>a.uid===e),s=r+t;r<0||s<0||s>=i.length||([i[r],i[s]]=[i[s],i[r]],this.saveLists({...this.lists,queue:i}))}async brewOrder(e,t,i=!1){let r=Ae(this.hass,this.config.entity).find(s=>s.product===e.product);r?.enabled&&await this.brew(r.id,t,e,i)}willUpdate(e){if(!e.has("lists")||!this.config||!this.lists)return;let t=new Set(Ie(this.lists,this.config.cups||[],i=>i).filter(i=>!i.hidden).map(i=>i.key));this.cupKey&&!t.has(this.cupKey)&&(this.capacity=0,this.cupKey=null);for(let[i,r]of Object.entries(this.drafts))r.cupKey&&!t.has(r.cupKey)&&(this.drafts[i]={...r,ml:0,capacity:0,cupKey:null})}updated(){if(this.notice&&this.notice!==this.lastNotice&&(clearTimeout(this.flash),this.flash=setTimeout(()=>{this.notice=""},5500)),this.lastNotice=this.notice,!this.hass?.callWS||!this.config)return;let e=this.hass.connection??this.hass.callWS;if(this.source===e)return;this.source=e,this.sync(),this.profile=null,this.custom=!1,this.values={};let t=this.config.entity;this.hass.callWS({type:"jura/machines"}).then(i=>{if(this.source===e&&this.config.entity===t){let r=i?.machines?.find(s=>s.entities?.status===t);r&&(this.profile={machines:[r]})}}).catch(()=>{})}getCardSize(){return 10}async brew(e,t,i=null,r=!1){if(this.pending||this.readonly||!this.revision||!this.hass?.callService)return;let s=()=>Ae(this.hass,this.config.entity).find($=>$.id===e&&$.enabled),a=s();if(!a)return;let l;try{l=i??this.snapshot(a)}catch{this.notice="failed";return}let o=B(this.profile,this.config.entity,a.product),u=l.capacity,h=z(o,l.values,u,this.config),c=h?.total??me(this.profile,this.config,a.product)??l.volume;if(u&&c>u){if(!h?.fit){this.notice="small";return}l=ce(l,o,this.config,{ml:u})}let{custom:f,values:m}=l,y=z(o,m,u,this.config)?.total??c,S=this.revision,Y=[l.name===a.name?"":a.name,l.person,y?"\u2248 "+y+" ml":"",m.strength!=null?t("strength")+" "+m.strength:""].filter(Boolean).join(" \xB7 ");if(!await N(this,t,{title:t("confirm")+" "+l.name+"?",detail:Y,accept:t("brew")})||!s())return;if(S!==this.revision){this.notice="conflict";return}clearTimeout(this.noticeTimer),this.pending=!0,this.notice="";let x,H=!1,L=this.generation;try{let $=await this.rpc({reserve:a.product});if(!$.lease){this.notice="conflict";return}if(x=$.lease,this.generation!==L||!s())return;if(f){if(!o.length)throw Error("Recipe unavailable");let D=le(this.config.entity,{...a,params:o},m);await this.hass.callService("jura","brew",D)}else await this.hass.callService("button","press",{entity_id:e});if(H=!0,this.generation!==L)return;let g={...l,created:Date.now(),uid:Date.now().toString(36)+Math.random().toString(36).slice(2)},w=this.lists.queue.filter(D=>!r||D.uid!==l.uid),C={...this.lists,queue:w,history:[g,...this.lists.history].slice(0,100)};if(!await this.saveLists(C,{release:x})){this.notice="unsaved";return}return x=null,i&&(this.editingDrink=null,this.drafts={...this.drafts,[i.uid]:{}}),this.notice="sent",clearTimeout(this.noticeTimer),this.noticeTimer=setTimeout(()=>{this.notice==="sent"&&(this.notice="")},3e3),i||(this.selected="",this.values={},this.custom=!1),!0}catch($){this.notice=H?"unsaved":$.code==="denied"?"denied":"failed"}finally{x&&this.generation===L&&await this.rpc({release:x}).catch(()=>{}),this.pending=!1}}render(){if(!this.config)return;let e=this.language||Ke(this.hass?.locale?.language||this.hass?.language),t=p=>Ge(p,e)??Je("jura_"+(p==="energy_safe"?"energy_save":p),e);if(this.storageError==="denied")return d`<ha-card role="alert">${t("denied")}</ha-card>`;let i=jt(this.hass?.states,this.config.entity),r=Ae(this.hass,this.config.entity),s=It(this.hass,this.config.entity),a=r.find(p=>p.id===this.selected);a&&(a.params=B(this.profile,this.config.entity,a.product));let l=this.custom&&a?z(a.params,this.values,this.capacity,this.config):null,o=a&&!this.custom?me(this.profile,this.config,a.product):null,u=l||(a&&this.capacity?z(a.params,{},this.capacity,this.config):null),c=!!a&&!!this.capacity&&(l?.total??o)>this.capacity&&!z(a.params,this.custom?this.values:{},this.capacity,this.config)?.fit,f=c&&r.find(p=>p.product===St.get(a.product)),m=this.lists??Qe(),y=m.queue[0],S=Ie(m,this.config.cups||[],t),Y=S.filter(p=>!p.hidden),x=this.view==="people",H=new Map;if(x){for(let p of m.people){let b=A(p);b.includes(A(this.peopleSearch))&&H.set(b,{name:p,favorites:0})}for(let p of m.favorites){let b=H.get(A(p.person));b&&b.favorites++}}let L=[...H.values()].sort((p,b)=>p.name.localeCompare(b.name,e)),$=H.get(A(this.profileName))??L[0],g=p=>this.view==="recipes"?[p.name,p.product,p.person||""].some(b=>A(b).includes(A(this.recipeQuery))):x?A(p.person)===A($?.name):$t(p,this.query),w=p=>{!p?.trim()||p.trim().length>80||(this.person=p.trim(),this.profileName=this.person,this.dispatchEvent(new CustomEvent("choose-drink")))},C=p=>r.some(b=>b.product===p.product&&b.enabled),D=p=>d`<span class="order-volume">${Q(p.product)}${p.volume==null?"\u2014":`\u2248 ${p.volume} ml`}</span>`,I=(p,b)=>{try{return this.addOrder(p,b)}catch{return this.notice="failed",!1}},Z=(p,b)=>b.length?b.map((v,Xe)=>{if(!g(v))return"";let je=B(this.profile,this.config.entity,v.product),P;try{P=ce(v,je,this.config,this.drafts[v.uid])}catch{}let Pt=()=>N(this,t,{title:t("person"),detail:v.name,initial:v.person||"",accept:t("save"),icon:"\u2659"});return d`<div class="order-row">
      <div class="line">
        <label class="picture" ?inert=${this.readonly} title=${t("photo")}>
          ${v.photo?d`<img src=${v.photo} alt=${v.name}>`:v.symbol||"\u{1F4F7}"}
          <input type="file" aria-label=${t("photo")} accept="image/*" @change=${U=>{U.target.files[0]&&this.picture(p,v,U.target.files[0]),U.target.value=""}}>
        </label>
        <div class="order-info"><strong>${v.name}</strong>${D(v)}
          ${p==="recipes"?d`<small>${r.find(U=>U.product===v.product)?.name||v.product}</small>`:""}
          <small>${t(v.custom?"customRecipe":"savedRecipe")}</small>
          ${p==="history"?d`<small>${new Date(v.created).toLocaleString(e)}</small>`:""}
        </div>
        <button class="mini" ?disabled=${this.readonly} @click=${async()=>{let U=this.revision,Se=await Pt();Se==null||Se.length>80||this.saveLists({...m,[p]:b.map(Ce=>Ce===v?{...Ce,person:Se.trim()}:Ce)},{},U)}}>♙ ${v.person||t("person")} ✎</button>
      </div>
      ${this.readonly?"":this.quick(v,p,t,Y)}
      <div class="order-actions" ?hidden=${this.readonly}>
        ${p==="recipes"?d`<button class="mini recipe-name" title=${t("edit")} @click=${()=>this.nameRecipe(v,!0)}>✎</button>`:""}
        <button class="mini save-as" title=${t("saveRecipe")} aria-label=${t("saveRecipe")} ?disabled=${!P} @click=${()=>this.nameRecipe(P)}>📖＋</button>
        ${v.photo?d`<button class="mini" @click=${()=>this.picture(p,v,null)}>📷 ×</button>`:""}
        ${p==="queue"?d`
          <button class="mini" title=${t("moveUp")} ?disabled=${!Xe} @click=${()=>this.moveOrder(v.uid,-1)}>↑</button>
          <button class="mini" title=${t("moveDown")} ?disabled=${Xe===b.length-1} @click=${()=>this.moveOrder(v.uid,1)}>↓</button>`:d`<button class="mini" title=${t("queueAdd")} ?disabled=${!P} @click=${()=>I("queue",P)}>＋ ☰</button>`}
        ${p!=="favorites"?d`<button class="mini" title=${t("addFavorite")} ?disabled=${!P} @click=${()=>I("favorites",P)}>♡</button>`:""}
        <button class="mini" title=${t("remove")} @click=${async()=>{p==="recipes"&&!await N(this,t,{title:t("remove")+" \xB7 "+v.name+"?",accept:t("remove"),icon:"\u{1F4D6}"})||this.removeOrder(p,v.uid)}}>×</button>
        <button ?disabled=${!P||!C(v)||this.pending||this.busy||this.readonly} @click=${()=>this.brewOrder(P,t,p==="queue")}>☕ ${t("brew")}</button>
      </div>
      ${!this.readonly&&this.editingDrink===v.uid&&je.length?this.orderEditor(v,p,je,P,t):""}
      </div>`}):d`<p class="empty-list">${t("emptyList")}</p>`,E=this.localName==="brewhub-list",q=this.hasAttribute("panel"),R=q?this.view:null,X=!q||R==="total",Ct=["recipes","people","queue","favorites","history"].includes(R),Et=p=>x?!!$:q?p===R:!E||!this.config.list||this.config.list===p;return d`<ha-card>
      ${this.storageError&&!q?d`<p role="alert">${t(this.storageError)}</p>`:""}
      ${this.readonly?d`<p role="alert">${t("denied")}</p>`:""}
      <div class="feedback" role="status">${this.notice?t(this.notice):""}</div>
      ${this.recipeDialog(t)}
      ${this.favoritePicker(t,r)}
      <div class="workspace" ?inert=${!this.revision||this.pending||this.busy}>
      <div class="machine-box" ?hidden=${!X}><header>
        <div><strong>${this.config.title||"Jura "+(i.model??"Z10")}</strong>
          <div class=${i.mode} role="status">● ${t(i.mode)} ${i.progress}</div>
        </div>
        ${i.total!=null?d`<aside><strong>${i.total.toLocaleString(e)}</strong>${t("total")}</aside>`:""}
      </header>
      <div ?hidden=${E}>${kt(i.mode,i.progress)}
      ${y&&!this.readonly&&this.drafts[y.uid]?.capacity==null&&!this.drafts[y.uid]?.values&&!this.drafts[y.uid]?.ml&&this.drafts[y.uid]?.strength==null?d`<div class="next-order"><div><small>${t("nextDrink")}</small><strong>${y.name} ${y.person?"\xB7 "+y.person:""}</strong>${D(y)}<small>${t(y.custom?"customRecipe":"savedRecipe")}</small></div>
        <button ?disabled=${!C(y)||this.pending||!this.hass?.callService} @click=${()=>this.brewOrder(y,t,!0)}><ha-icon icon="mdi:coffee"></ha-icon>${t("brewNext")}</button></div>`:""}
      </div></div>
      <div class="catalog" data-view=${R||""} ?hidden=${E||!X&&R!=="cups"}>
      ${a&&!this.picking&&!E&&X?d`
        <div class="chosen-drink">
          ${Q(a.product)}<strong>${a.name}</strong>
          <button class="mini change-drink" @click=${async()=>{this.picking=!0,await this.updateComplete,this.renderRoot.querySelector(".drinks [aria-pressed=true]")?.focus({preventScroll:!0})}}>↻ ${t("changeDrink")}</button>
        </div>`:""}
      ${q&&X&&(!a||this.picking)?d`<h2>${t("drink")}</h2>`:""}
      ${r.length&&!this.readonly?d`
        ${!a||this.picking?d`<div class="drinks" role="group" aria-label=${t("drink")}>
          ${r.map(p=>d`<button aria-pressed=${String(p===a)} ?disabled=${this.pending}
            @click=${()=>{if(p===a){this.picking=!1;return}this.selectDrink(p,t)}}>${Q(p.product)}${p.name}</button>`)}
        </div>`:""}
        ${a&&!this.custom?d`<div class="preview" role="status">
          <div class="row">${a.name}<b>${o==null?"\u2014":"\u2248 "+o+" ml"}</b></div>
          <small>${o==null?t("noVolume"):t("defaults")}</small>
          ${o!=null&&this.capacity?d`<div class=${o>this.capacity?"warn":""}>
            ${o>this.capacity?t("overflow"):t("room")} ≈ ${Math.abs(o-this.capacity)} ml</div>`:""}
        </div>`:""}
        ${a?.params.length?d`
          <button class="recipe mini" aria-expanded=${String(this.custom)} ?disabled=${this.pending}
            @click=${()=>{this.custom=!this.custom,this.notice=""}}>✎ ${t("custom")} ${this.custom?"\u25B4":"\u25BE"}</button>
          ${this.custom?Ve(a,this.values,t,this.hass,(p,b)=>{this.values={...this.values,[p]:b}}):""}

        `:a?d`<small class="no-profile">${t("noParams")}</small>`:""}
        ${c?d`<section class="size-warning">${t("small")}
          ${f?d`<button @click=${()=>this.selectDrink(f,t)}>${t("single")} · ${f.name}</button>`:""}
        </section>`:""}
        <details class="cups" .open=${R==="cups"||!!l}><summary>${t("cups")}${this.capacity?" \xB7 "+this.capacity+" ml":""}</summary>
          <brewhub-jura-cups .saved=${m.cups} .revision=${this.revision} .save=${(p,b)=>this.saveLists({...m,cups:p},{},b)} .catalog=${S}
            .manage=${R==="cups"} .selected=${this.cupKey} .toggle=${p=>this.toggleCup(p)}
            .capacity=${this.capacity} .t=${t} @resize-cup=${p=>{this.selectCup(a,p.detail.ml,p.detail.key,t)}}></brewhub-jura-cups>

        </details>
        ${Fe(l,this.capacity,t,p=>this.selectCup(a,p||0,null,t),p=>{this.values={...this.values,...p}})}
        ${!l&&u?.limit?d`<small class="dose-limit">${we(u,t)}</small>`:""}
        ${!l&&u?.milkFit?d`<button class="milk-fit" @click=${()=>{this.custom=!0,this.values={...u.milkFit}}}>${t("extraMilk")} · ≈ ${u.milkTotal} ml</button>`:""}
        <label class="person-field">♙ ${t("person")} <input maxlength="80" list="people" .value=${this.person} @input=${p=>{this.person=p.target.value}}></label>
        <div class="row brew-actions"><span>${a?.name??t("drink")}
          ${a&&!a.enabled?" \xB7 "+t("blocked"):""}</span>
          <button class="start" ?disabled=${!a?.enabled||c||this.pending||!this.hass?.callService}
            @click=${()=>this.brew(a.id,t)}><ha-icon icon="mdi:coffee"></ha-icon> ${t("brew")}</button>
          <button ?disabled=${!a||c||this.pending} @click=${async()=>{try{await I("queue",this.snapshot(a))&&(this.notice="queued")}catch{this.notice="failed"}}}><ha-icon icon="mdi:playlist-plus"></ha-icon>${t("queueAdd")}</button>
          <button ?disabled=${!a||c} @click=${()=>{try{I("favorites",this.snapshot(a))}catch{this.notice="failed"}}}>♡ ${t("addFavorite")}</button>
          <button class="create-recipe" ?disabled=${!a||c} @click=${()=>{try{this.nameRecipe(this.snapshot(a))}catch{this.notice="failed"}}}>📖 ${t("saveRecipe")}</button>
        </div>`:this.readonly?"":d`<small>${t("missing")}</small>`}
      </div>
      <div class="order-lists" ?hidden=${q&&!Ct}>
        <datalist id="people">${m.people.map(p=>d`<option value=${p}></option>`)}</datalist>
        ${R==="recipes"?d`
          <div class="people-tools">
            <input type="search" placeholder=${t("recipeSearch")} .value=${this.recipeQuery} @input=${p=>{this.recipeQuery=p.target.value}}>
            <button class="new-recipe" @click=${()=>{this.selected="",this.values={},this.custom=!1,this.person="",this.dispatchEvent(new CustomEvent("choose-drink"))}}>＋ ${t("newRecipe")}</button>
          </div>
          <p>${t("recipeHint")}</p>
        `:x?d`
          <div class="people-tools">
            <input type="search" placeholder=${t("search")} .value=${this.peopleSearch}
              @input=${p=>{this.peopleSearch=p.target.value}}>
            <button @click=${()=>this.editPerson(t)}>＋ ${t("newPerson")}</button>
          </div>
          <div class="profiles">${L.map(p=>d`
            <button aria-pressed=${String(p===$)} @click=${()=>{this.profileName=p.name}}>
              <span>${p.name[0].toUpperCase()}</span>${p.name} · ♡ ${p.favorites}
            </button>`)}</div>
          ${$?d`<div class="people-tools"><strong>${$.name}</strong>
            <div class="order-actions">
            <button class="mini edit-person" @click=${()=>this.editPerson(t,$.name)}>✎ ${t("edit")}</button>
            <button class="mini remove-person" @click=${()=>this.editPerson(t,$.name,!0)}>× ${t("remove")}</button>
            <button class="add-person-favorite" @click=${()=>this.openFavorites($.name)}>♡ ${t("addFavorite")}</button>
            <button class="choose-for" @click=${()=>w($.name)}>＋ ${t("drink")}</button></div></div>`:d`<p>${t("personHint")}</p>`}
        `:d`<input type="search" list="people"  placeholder=${t("search")} .value=${this.query} @input=${p=>{this.query=p.target.value}}>`}
        ${(x?["favorites","queue","history"]:["queue","favorites","history","recipes"]).filter(Et).map(p=>d`
          <details .open=${q||E||!!this.query.trim()}><summary>${{queue:"\u2630",favorites:"\u2661",history:"\u21B6",recipes:"\u{1F4D6}"}[p]} ${t(p)} (${m[p].filter(g).length})</summary>
          ${p==="history"?d`<small>${t("historyHint")}</small>`:""}${m[p].some(g)?Z(p,m[p]):d`<p>${t("emptyList")}</p>`}</details>`)}
      </div></div>
      <div class="diagnostics" ?hidden=${E||!X}>
      ${r.length&&!r.some(p=>/cold_?brew/.test(p.product))?d`
        <details><summary>❄ Cold Brew</summary><p>${t("coldHint")}</p></details>`:""}

      ${i.alerts.length?d`<section>${i.alerts.map(p=>d`<div>
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        ${t(p)==="jura_"+p?p.replaceAll("_"," "):t(p)}
      </div>`)}</section>`:""}
      ${i.levels?.map(([p,b])=>d`<div class="row">
        ${t(p)}<progress max="100" .value=${b??0} aria-label=${t(p)} ?hidden=${b===null}></progress>
        <b>${b===null?"\u2014":b+"%"}</b></div>`)}
      <details class="stats"><summary>${t("stats")}</summary>
        ${i.total!=null?d`<div class="row">${t("total")}<b>${i.total.toLocaleString(e)}</b></div>`:""}
        ${s.length?s.map(({product:p,name:b,count:v})=>d`<div class="stat">
          ${Q(p)}<div><div class="row">${b}<b>${v.toLocaleString(e)}</b></div>
          <progress aria-label=${b} max=${s[0].count||1} .value=${v}></progress></div>
        </div>`):d`<p>${t("noStats")}</p>`}
      </details>
      ${i.cycles?.length?d`<details><summary>${t("cycles")}</summary>
        ${i.cycles.map(([p,b])=>d`<div class="row">${t(p)}<b>${b.toLocaleString(e)}</b></div>`)}
      </details>`:""}
    </div>
    ${E||q&&R!=="settings"?"":this.settings(t)}
    </ha-card>`}static styles=[xe,_t,yt,bt,j`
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
    .person-field input{min-width:0;flex:1;max-width:320px}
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
    :host([panel]) .order-row{display:grid;grid-template-columns:minmax(280px,1fr) minmax(320px,auto);align-items:center;gap:16px 24px;padding:20px 0}
    @media(min-width:951px){
      :host([panel]) .order-row>.quick{grid-column:1/-1;grid-row:2;gap:10px}
      :host([panel]) .order-row>.order-actions{grid-column:2;grid-row:1;gap:8px}
      :host([panel]) .order-row>.line{gap:14px}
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
  `]};if(!customElements.get("brewhub-card")){customElements.define("brewhub-card",ze),customElements.define("brewhub-list",class extends ze{}),window.customCards??=[];for(let[n,e]of[["brewhub-card","BrewHub \xB7 Jura"],["brewhub-list","BrewHub \xB7 \u2630 \u2661 \u21B6"]])window.customCards.push({type:n,name:e,preview:!1})}export{ze as JuraZ10,It as brewStats,me as defaultVolume,Ae as drinks,jt as juraState,Vi as panelText};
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
