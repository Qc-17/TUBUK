(() => {
  const KEY='catalogatore_settings';
  const DEFAULTS={orderField:'titolo',orderType:'alfabetico',colorize:true,showTypeIcon:true,viewMode:'strip',theme:'light',groupBy:true};
  let settings={...DEFAULTS};
  try { settings={...DEFAULTS,...JSON.parse(localStorage.getItem(KEY)||'{}')}; } catch(e) {}
  const $=id=>document.getElementById(id);
  function save(){ localStorage.setItem(KEY,JSON.stringify(settings)); }
  function theme(mode){
    settings.theme=mode==='dark'?'dark':'light';
    document.body.classList.toggle('dark-theme',settings.theme==='dark');
    document.body.classList.toggle('light-theme',settings.theme==='light');
    $('lightThemeOption').classList.toggle('active',settings.theme==='light');
    $('darkThemeOption').classList.toggle('active',settings.theme==='dark');
    save();
  }
  function renderCatalogInsight(){
    let data=[];
    try {
      const parsed=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');
      if(Array.isArray(parsed)) data=parsed.filter(item=>item&&typeof item==='object');
    } catch(e) {}
    const counts={};
    const creators={};
    data.forEach(item=>{
      const type=item.tipologia||'Altro';
      counts[type]=(counts[type]||0)+1;
      const creator=String(item.autore||'').trim();
      if(creator) creators[creator]=(creators[creator]||0)+1;
    });
    const types=Object.keys(counts);
    const topType=types.sort((a,b)=>counts[b]-counts[a]||a.localeCompare(b))[0];
    const topCreator=Object.entries(creators).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))[0];
    const metrics=$('catalogInsightMetrics');
    const breakdown=$('catalogInsightBreakdown');
    if(!data.length){
      metrics.innerHTML='<div class="insight-empty">Il catalogo è ancora vuoto. Aggiungi il primo elemento per iniziare a vedere le statistiche.</div>';
      breakdown.innerHTML='';
      return;
    }
    const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const metric=(value,label)=>'<div class="insight-metric"><strong>'+escapeHtml(value)+'</strong><span>'+escapeHtml(label)+'</span></div>';
    metrics.innerHTML=
      metric(data.length,'elementi')+
      metric(types.length,'tipologie')+
      metric(topType||'—', 'più presente')+
      metric(topCreator?topCreator[0]:'—','autore / artista più ricorrente');
    const max=Math.max(...Object.values(counts));
    breakdown.innerHTML='<div class="insight-breakdown-title">Composizione della raccolta</div>'+
      Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([type,count])=>
        '<div class="insight-type-row"><span>'+escapeHtml(type)+'</span><div class="insight-track"><i style="width:'+Math.round(count/max*100)+'%"></i></div><b>'+count+'</b></div>'
      ).join('');
  }
  // Render immediato: l'insight resta visibile anche se un controllo successivo fallisce.
  try { renderCatalogInsight(); }
  catch(error) {
    console.error('Insight catalogo:', error);
    $('catalogInsightMetrics').innerHTML='<div class="insight-empty">Impossibile caricare le statistiche del catalogo.</div>';
  }
  function populate(){
    $('orderField').value=settings.orderField;
    $('orderType').value=settings.orderType;
    $('colorizeSwitch').checked=!!settings.colorize;
    $('typeIconSwitch').checked=settings.showTypeIcon!==false;
    $('viewModeSelect').value=settings.viewMode||'strip';
    $('groupSwitch').checked=settings.groupBy!==false;
    theme(settings.theme);
  }
  function collect(){
    settings.orderField=$('orderField').value;
    settings.orderType=$('orderType').value;
    settings.colorize=$('colorizeSwitch').checked;
    settings.showTypeIcon=$('typeIconSwitch').checked;
    settings.viewMode=$('viewModeSelect').value;
    settings.groupBy=$('groupSwitch').checked;
    save();
    $('settingsFeedback').textContent='Impostazioni salvate.';
  }
  $('lightThemeOption').addEventListener('click',()=>theme('light'));
  $('darkThemeOption').addEventListener('click',()=>theme('dark'));
  $('saveSettingsButton').addEventListener('click',collect);
  $('downloadCompactPdfSettings').addEventListener('click',()=>{
    if(!window.jspdf?.jsPDF){alert('Libreria PDF non caricata.');return;}
    const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');
    if(!data.length){alert('Catalogo vuoto.');return;}
    const doc=buildCompactPDF(data,'TUBUK');
    if(doc)doc.save('tubuk-sintetico.pdf');
  });
  $('downloadPdfSettings').addEventListener('click',()=>{if(!window.jspdf?.jsPDF){alert('Libreria PDF non caricata.');return;} if(!JSON.parse(localStorage.getItem('catalogatore_data')||'[]').length){alert('Catalogo vuoto.');return;} const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]'); const doc=buildGridPDF(data,'TUBUK',settings.colorize,settings.showTypeIcon); if(doc)doc.save('tubuk.pdf');});
  $('downloadTxtSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');if(!data.length){alert('Catalogo vuoto.');return;}const lines=['TUBUK · Catalogo personale',''];data.forEach((item,i)=>{lines.push((i+1)+'. '+(item.titolo||''));Object.entries(item).forEach(([key,value])=>{if(key==='titolo'||value==null||value==='')return;const printable=Array.isArray(value)||typeof value==='object'?JSON.stringify(value):String(value);lines.push('   '+key+': '+printable);});lines.push('');});const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk.txt';a.click();URL.revokeObjectURL(a.href);});
  $('copyCatalogSettings').addEventListener('click',async()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const txt=data.map(x=>[x.titolo||'',x.autore||'',x.anno||'',x.casa||'',x.tipologia||'',x.ID||''].join('\t')).join('\n');try{await navigator.clipboard.writeText(txt);$('settingsFeedback').textContent='Catalogo copiato.';}catch(e){alert('Impossibile copiare il catalogo.');}});
  $('exportJsonSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk-backup.json';a.click();URL.revokeObjectURL(a.href);});
  $('importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data)||!data.every(x=>x&&typeof x==='object'&&!Array.isArray(x)))throw new Error('Formato non valido');if(!confirm('L’importazione sostituirà il catalogo attuale. Continuare?'))return;localStorage.setItem('catalogatore_data',JSON.stringify(data));$('settingsFeedback').textContent='Backup importato. Torna al catalogo per visualizzarlo.';}catch(err){alert('Backup non valido: '+err.message);}finally{e.target.value='';}});
  const CIC_MAGIC='5EBAF12E';
  let pendingCicData=null;
  $('importCicFile').addEventListener('change',async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      const raw=await file.text();
      if(!raw.startsWith(CIC_MAGIC))throw new Error('Il file non è un backup .cic valido.');
      pendingCicData=raw;
      $('cicPasswordInput').value='';
      $('cicPasswordModal').classList.add('active');
      $('cicPasswordInput').focus();
    }catch(err){alert('Impossibile aprire il file: '+err.message);}
    finally{e.target.value='';}
  });
  function closeCicModal(){
    $('cicPasswordModal').classList.remove('active');
    $('cicPasswordInput').value='';
    pendingCicData=null;
  }
  $('toggleCicPassword').addEventListener('click',()=>{
    const input=$('cicPasswordInput');input.type=input.type==='password'?'text':'password';
  });
  $('cancelCicImport').addEventListener('click',closeCicModal);
  $('cicPasswordModal').addEventListener('click',e=>{if(e.target===$('cicPasswordModal'))closeCicModal();});
  $('confirmCicImport').addEventListener('click',()=>{
    const password=$('cicPasswordInput').value;
    if(!password){alert('Inserisci la password.');return;}
    try{
      if(!window.CryptoJS)throw new Error('Libreria di decifratura non disponibile.');
      const decrypted=CryptoJS.AES.decrypt(pendingCicData.substring(CIC_MAGIC.length),password).toString(CryptoJS.enc.Utf8);
      if(!decrypted)throw new Error('Password errata o file corrotto.');
      const parsed=JSON.parse(decrypted);
      if(!parsed||!Array.isArray(parsed.catalog)||!parsed.catalog.every(item=>item&&typeof item==='object'&&!Array.isArray(item)))throw new Error('Il backup non contiene un catalogo valido.');
      if(!confirm('Il backup contiene '+parsed.catalog.length+' elementi. L’importazione sostituirà il catalogo attuale. Continuare?'))return;
      localStorage.setItem('catalogatore_data',JSON.stringify(parsed.catalog));
      $('settingsFeedback').textContent=parsed.catalog.length+' elementi importati dal backup .cic. Torna al catalogo per visualizzarli.';
      closeCicModal();
    }catch(err){alert(err.message==='Malformed UTF-8 data'?'Password errata o file corrotto.':'Impossibile importare il backup: '+err.message);}
  });
  populate();
})();