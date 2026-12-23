import {html,render,css} from 'lit'

export function ask(host,t,{title,detail,accept,decline,initial,people,required=false,icon='☕'}){
  const dialog=document.createElement('dialog')
  dialog.className='brew-modal'
  dialog.setAttribute('aria-labelledby','dialog-title')
  const editing=initial!==undefined
  render(html`<form>
    <div class="modal-heading"><span aria-hidden="true">${icon}</span><strong id="dialog-title">${title}</strong></div>
    ${detail?html`<p>${detail}</p>`:''}
    ${people?.length?html`<div class="profile-options">
      ${people.map(name=>html`<button type="button" class="mini" @click=${()=>{
        const field=dialog.querySelector('input')
        field.value=name
        field.focus()
      }}>${name}</button>`)}
    </div>`:''}
    ${editing?html`<label>${t('person')}<input maxlength="80" autocomplete="off" autofocus .value=${initial} ?required=${required}></label>`:''}
    <div class="modal-actions">
      <button type="button" class="dismiss" @click=${()=>dialog.close()}>${decline || t('cancel')}</button>
      <button type="submit" class="accept">${accept}</button>
    </div>
  </form>`,dialog)
  return new Promise(resolve=>{
    const input=dialog.querySelector('input')
    dialog.querySelector('form').onsubmit=event=>{
      event.preventDefault()
      if(required && !input.value.trim()){input.focus();return}
      dialog.close('accept')
    }
    dialog.onclose=()=>{
      dialog.remove()
      resolve(dialog.returnValue==='accept'?(editing?input.value.trim():true):null)
    }
    host.renderRoot.append(dialog)
    dialog.showModal()
    input?.select()
  })
}

export const modalStyles=css`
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
`
