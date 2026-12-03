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
  $('downloadPdfSettings').addEventListener('click',()=>{if(!window.jspdf?.jsPDF){alert('Libreria PDF non caricata.');return;} if(!JSON.parse(localStorage.getItem('catalogatore_data')||'[]').length){alert('Catalogo vuoto.');return;} const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]'); const doc=buildGridPDF(data,'TUBUK',settings.colorize,settings.showTypeIcon); if(doc)doc.save('tubuk.pdf');});
  $('downloadTxtSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');if(!data.length){alert('Catalogo vuoto.');return;}const lines=['TUBUK · Catalogo personale',''];data.forEach((x,i)=>lines.push((i+1)+'. '+(x.titolo||'')+'\n   Autore / Artista: '+(x.autore||'—')+'\n   Anno: '+(x.anno||'—')+'\n   Editore / Etichetta: '+(x.casa||'—')+'\n   Tipologia: '+(x.tipologia||'—')+'\n   ID: '+(x.ID||'—')+'\n'));const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk.txt';a.click();URL.revokeObjectURL(a.href);});
  $('copyCatalogSettings').addEventListener('click',async()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const txt=data.map(x=>[x.titolo||'',x.autore||'',x.anno||'',x.casa||'',x.tipologia||'',x.ID||''].join('\t')).join('\n');try{await navigator.clipboard.writeText(txt);$('settingsFeedback').textContent='Catalogo copiato.';}catch(e){alert('Impossibile copiare il catalogo.');}});
  $('exportJsonSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk-backup.json';a.click();URL.revokeObjectURL(a.href);});
  $('importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data))throw new Error('Formato non valido');localStorage.setItem('catalogatore_data',JSON.stringify(data));$('settingsFeedback').textContent='Backup importato. Torna al catalogo per visualizzarlo.';}catch(err){alert('Backup non valido: '+err.message);}e.target.value='';});
  populate();
})();