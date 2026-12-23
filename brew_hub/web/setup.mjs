// Only the Ingress panel starts setup, using the current HA administrator's session.
export async function configureBrewHub(hass){
  if(!hass?.user?.is_admin || !hass.callApi) return 'manual'
  const root='config/config_entries'
  try{
    const entries=await hass.callApi('GET',root+'/entry?domain=brewhub')
    const entry=entries.find(item=>item.domain==='brewhub')
    if(entry) return entry.disabled_by || entry.state==='setup_error'?'checkEntry':'existing'

    const flow=await hass.callApi('POST',root+'/flow',{handler:'brewhub'})
    if(flow.type==='abort' && flow.reason==='already_configured') return 'existing'
    if(flow.type==='create_entry') return 'created'
    // Only complete BrewHub's known, empty first-run form.
    if(flow.type!=='form' || flow.handler!=='brewhub' || flow.step_id!=='user' ||
       !flow.flow_id || !Array.isArray(flow.data_schema) || flow.data_schema.length ||
       Object.keys(flow.errors || {}).length) return 'manual'
    const result=await hass.callApi('POST',root+'/flow/'+encodeURIComponent(flow.flow_id),{})
    if(result.type==='create_entry') return 'created'
    if(result.type==='abort' && result.reason==='already_configured') return 'existing'
  }catch(error){
    if(error?.status_code===404 || error?.status===404 || error?.message==='Invalid handler specified') return 'restart'
  }
  return 'manual'
}
