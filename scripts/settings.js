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
  $('downloadTxtSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');if(!data.length){alert('Catalogo vuoto.');return;}const lines=['TUBUK · Catalogo personale',''];data.forEach((item,i)=>{lines.push((i+1)+'. '+(item.titolo||''));Object.entries(item).forEach(([key,value])=>{if(key==='titolo'||value==null||value==='')return;const printable=Array.isArray(value)||typeof value==='object'?JSON.stringify(value):String(value);lines.push('   '+key+': '+printable);});lines.push('');});const blob=new Blob([lines.join('\\n')],{type:'text/plain;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk.txt';a.click();URL.revokeObjectURL(a.href);});
  $('copyCatalogSettings').addEventListener('click',async()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const txt=data.map(x=>[x.titolo||'',x.autore||'',x.anno||'',x.casa||'',x.tipologia||'',x.ID||''].join('\t')).join('\n');try{await navigator.clipboard.writeText(txt);$('settingsFeedback').textContent='Catalogo copiato.';}catch(e){alert('Impossibile copiare il catalogo.');}});
  $('exportJsonSettings').addEventListener('click',()=>{const data=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='tubuk-backup.json';a.click();URL.revokeObjectURL(a.href);});
  $('importFile').addEventListener('change',async e=>{const f=e.target.files[0];if(!f)return;try{const data=JSON.parse(await f.text());if(!Array.isArray(data)||!data.every(x=>x&&typeof x==='object'&&!Array.isArray(x)))throw new Error('Formato non valido');if(!confirm('L’importazione sostituirà il catalogo attuale. Continuare?'))return;localStorage.setItem('catalogatore_data',JSON.stringify(data));$('settingsFeedback').textContent='Backup importato. Torna al catalogo per visualizzarlo.';}catch(err){alert('Backup non valido: '+err.message);}finally{e.target.value='';}});
  function parseTxtCatalog(text){
    const lines=text.replace(/^\uFEFF/,'').replace(/\r/g,'').split('\n');
    const items=[];let current=null;
    const labels={
      'autore / artista':'autore','autore':'autore','anno':'anno',
      'editore / etichetta':'casa','casa editrice':'casa','tipologia':'tipologia','id':'ID'
    };
    for(const line of lines){
      const entry=line.match(/^\s*\d+\.\s*(.*)$/);
      if(entry){if(current)items.push(current);current={titolo:entry[1].trim()};continue;}
      if(!current)continue;
      const field=line.match(/^\s*([^:]+):\s*(.*)$/);
      if(!field)continue;
      const rawKey=field[1].trim();
      const key=labels[rawKey.toLowerCase()]||(/^[a-zA-Z][a-zA-Z0-9_]*$/.test(rawKey)?rawKey:null);
      if(!key)continue;
      const value=field[2].trim();
      if(value==='—'){current[key]='';continue;}
      if(key==='ac'){current[key]=value.toLowerCase()==='true'||value==='1';continue;}
      if((value.startsWith('[')&&value.endsWith(']'))||(value.startsWith('{')&&value.endsWith('}'))){try{current[key]=JSON.parse(value);continue;}catch(e){}}
      current[key]=value;
    }
    if(current)items.push(current);
    if(items.length&&items.some(x=>x.titolo||x.autore||x.ID))return items;
    const rows=lines.map(line=>line.split('\t')).filter(row=>row.length>=5&&row.some(v=>v.trim()));
    if(rows.length)return rows.map(row=>({titolo:row[0].trim(),autore:(row[1]||'').trim(),anno:(row[2]||'').trim(),casa:(row[3]||'').trim(),tipologia:(row[4]||'Altro').trim()||'Altro',ID:(row[5]||'').trim()}));
    throw new Error('Nessun elemento riconosciuto. Usa un TXT esportato da TUBUK o il formato a colonne copiato dal catalogo.');
  }
  $('importTxtFile').addEventListener('change',async e=>{
    const f=e.target.files[0];if(!f)return;
    try{
      const data=parseTxtCatalog(await f.text());
      if(!data.length)throw new Error('Il file non contiene elementi.');
      if(!confirm('Sono stati riconosciuti '+data.length+' elementi. L’importazione sostituirà il catalogo attuale. Continuare?'))return;
      localStorage.setItem('catalogatore_data',JSON.stringify(data));
      $('settingsFeedback').textContent=data.length+' elementi importati dal TXT. Torna al catalogo per visualizzarli.';
    }catch(err){alert('Impossibile importare il TXT: '+err.message);}
    finally{e.target.value='';}
  });
  populate();
})();