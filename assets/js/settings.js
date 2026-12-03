(() => {
  const KEY='catalogatore_settings';
  const DEFAULTS={orderField:'titolo',orderType:'alfabetico',colorize:true,showTypeIcon:true,viewMode:'strip',theme:'light',groupBy:true};
  let settings={...DEFAULTS};
  try { settings={...DEFAULTS,...JSON.parse(localStorage.getItem(KEY)||'{}')}; } catch(e) {}
  const $=id=>document.getElementById(id);
  const BASE_FIELDS=[
    {key:'titolo',label:'Titolo',type:'text'},
    {key:'autore',label:'Autore / Artista',type:'text'},
    {key:'anno',label:'Anno',type:'anno'},
    {key:'casa',label:'Editore / Etichetta',type:'text'},
    {key:'isbn',label:'ISBN',type:'text'},
    {key:'genere',label:'Genere',type:'text'},
    {key:'pagine',label:'Pagine',type:'numero'},
    {key:'lingua',label:'Lingua',type:'text'},
    {key:'stato',label:'Stato',type:'select',options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
    {key:'note',label:'Note',type:'textarea'},
    {key:'numero',label:'Numero',type:'numero'},
    {key:'titoloAlbo',label:'Titolo albo',type:'text'},
    {key:'tracks',label:'Numero tracce',type:'numero'},
    {key:'durata',label:'Durata (min)',type:'numero'},
    {key:'attori',label:'Attori principali',type:'text'}
  ];
  const TYPE_ICONS=['bi-box','bi-book','bi-book-half','bi-journal-richtext','bi-newspaper','bi-disc','bi-music-note-beamed','bi-film','bi-camera-reels','bi-controller','bi-collection','bi-archive','bi-bookmark-star','bi-star','bi-heart','bi-puzzle','bi-globe','bi-palette','bi-tools','bi-laptop','bi-phone','bi-car-front','bi-bicycle','bi-flower1','bi-cup-hot','bi-bag','bi-tag','bi-folder','bi-gift','bi-building'];
  let typeWizard=null;
  const escHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function renderCustomTypes(){
    const host=$('customTypesList'); if(!host)return;
    const types=settings.customTypes||[];
    host.innerHTML=types.length?types.map(t=>'<span class="custom-type-chip"><i class="bi '+escHtml(t.icon||'bi-box')+'"></i>'+escHtml(t.name)+'</span>').join(''):'<span class="hint">Nessuna tipologia personalizzata.</span>';
  }
  function typeStepFrame(step,title,description,content){
    return '<div class="type-wizard-step">Passaggio '+(step+1)+' di 7</div><h3 class="type-wizard-title">'+title+'</h3><p class="type-wizard-description">'+description+'</p>'+content;
  }
  function renderTypeWizard(){
    const s=typeWizard, body=$('typeWizardBody');
    let content='';
    if(s.step===0){
      content=typeStepFrame(0,'Come si chiamerà?','Scegli un nome breve e riconoscibile per la nuova tipologia.','<div class="fg"><label for="newTypeName">Nome del tipo</label><input id="newTypeName" maxlength="32" placeholder="Es. Vinile, Videogioco, Modellino" value="'+escHtml(s.name)+'"></div>');
    } else if(s.step===1){
      content=typeStepFrame(1,'Scegli i campi','Puoi riutilizzare i campi già presenti nelle altre tipologie. Il titolo resta sempre incluso.','<div>'+BASE_FIELDS.map(f=>'<label class="type-wizard-field"><input type="checkbox" name="typeExistingField" value="'+f.key+'" '+(s.fields.some(x=>x.key===f.key)?'checked':'')+' '+(f.key==='titolo'?'disabled':'')+'><span>'+escHtml(f.label)+'</span><small>'+escHtml(f.type)+'</small></label>').join('')+'</div>');
    } else if(s.step===2){
      content=typeStepFrame(2,'Aggiungiamo altri campi?','Puoi definire campi che non esistono ancora nelle tipologie standard.','<div class="btn-row"><button type="button" class="btn-secondary" id="typeAddFieldsNo">No, continua</button><button type="button" class="btn-primary" id="typeAddFieldsYes">Sì, aggiungi campi</button></div>');
    } else if(s.step===3){
      content=typeStepFrame(3,'Crea i nuovi campi','Inserisci i nomi dei campi aggiuntivi. Potrai rinominarli nel passaggio successivo.','<div class="type-wizard-inline"><input id="newFieldLabel" maxlength="40" placeholder="Es. Formato, Materiale, Provenienza"><button type="button" class="btn-secondary" id="addNewField">Aggiungi</button></div><div>'+s.fields.filter(f=>f.custom).map(f=>'<label class="type-wizard-field"><span>'+escHtml(f.label)+'</span><button type="button" class="type-wizard-remove" data-remove-field="'+escHtml(f.key)+'" aria-label="Rimuovi campo">×</button></label>').join('')+'</div>');
    } else if(s.step===4){
      content=typeStepFrame(4,'Rinomina i campi','Adatta le etichette al significato che avranno nella nuova tipologia.','<div>'+s.fields.map((f,i)=>'<div class="fg"><label for="renameField'+i+'">'+escHtml(f.key)+'</label><input id="renameField'+i+'" data-rename-index="'+i+'" maxlength="40" value="'+escHtml(f.label)+'"></div>').join('')+'</div>');
    } else if(s.step===5){
      content=typeStepFrame(5,'Quali campi sono obbligatori?','I campi selezionati dovranno essere compilati quando aggiungi un elemento.','<div>'+s.fields.map((f,i)=>'<label class="type-wizard-field"><input type="checkbox" data-required-index="'+i+'" '+(f.required?'checked':'')+' '+(f.key==='titolo'?'disabled checked':'')+'><span>'+escHtml(f.label)+'</span>'+(f.key==='titolo'?'<small>sempre obbligatorio</small>':'')+'</label>').join('')+'</div>');
    } else {
      content=typeStepFrame(6,'Scegli un’icona','Seleziona un’icona Bootstrap da associare alla tipologia.','<div class="type-icon-grid">'+TYPE_ICONS.map((icon,i)=>'<div class="type-icon-option"><input type="radio" name="typeIcon" id="typeIcon'+i+'" value="'+icon+'" '+(s.icon===icon?'checked':'')+'><label for="typeIcon'+i+'"><i class="bi '+icon+'"></i><span>'+icon.replace('bi-','')+'</span></label></div>').join('')+'</div>');
    }
    body.innerHTML=content;
    $('typeWizardBack').hidden=s.step===0;
    $('typeWizardNext').hidden=s.step===2;
    $('typeWizardNext').textContent=s.step===6?'Crea tipologia':'Avanti';
    if(s.step===2){
      $('typeAddFieldsNo').onclick=()=>{s.skippedAdding=true;s.step=4;renderTypeWizard();};
      $('typeAddFieldsYes').onclick=()=>{s.skippedAdding=false;s.step=3;renderTypeWizard();};
    }
    if(s.step===3){
      $('addNewField').onclick=()=>{
        const label=$('newFieldLabel').value.trim();
        if(!label){alert('Inserisci il nome del campo.');return;}
        const key='custom_'+label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
        if(s.fields.some(f=>f.key===key||f.label.toLowerCase()===label.toLowerCase())){alert('Questo campo è già presente.');return;}
        s.fields.push({key,label,type:'text',custom:true,required:false});
        renderTypeWizard();
      };
      body.querySelectorAll('[data-remove-field]').forEach(btn=>btn.onclick=()=>{s.fields=s.fields.filter(f=>f.key!==btn.dataset.removeField);renderTypeWizard();});
    }
  }
  function openTypeWizard(){
    typeWizard={step:0,name:'',fields:[{...BASE_FIELDS[0],required:true}],icon:'bi-box',skippedAdding:false};
    $('typeWizardModal').classList.add('active');
    renderTypeWizard();
  }
  function closeTypeWizard(){
    $('typeWizardModal').classList.remove('active');typeWizard=null;
  }
  function advanceTypeWizard(){
    const s=typeWizard;
    if(s.step===0){
      const name=$('newTypeName').value.trim();
      if(!name){alert('Inserisci il nome della tipologia.');return;}
      if(['Libro','Fumetto','Rivista','CD','DVD','Videocassetta','Musicassetta','Altro'].some(x=>x.toLowerCase()===name.toLowerCase())||(settings.customTypes||[]).some(x=>x.name.toLowerCase()===name.toLowerCase())){alert('Esiste già una tipologia con questo nome.');return;}
      s.name=name;s.step=1;
    } else if(s.step===1){
      const chosen=Array.from(document.querySelectorAll('[name="typeExistingField"]:checked')).map(el=>el.value);
      s.fields=BASE_FIELDS.filter(f=>chosen.includes(f.key)||f.key==='titolo').map(f=>({...f,required:f.key==='titolo'}));
      s.step=2;
    } else if(s.step===3){
      if(!s.fields.some(f=>f.custom)){alert('Aggiungi almeno un campo oppure torna indietro e scegli “No”.');return;}
      s.step=4;
    } else if(s.step===4){
      s.fields.forEach((f,i)=>{const el=$('renameField'+i);if(el)f.label=el.value.trim()||f.label;});
      s.step=5;
    } else if(s.step===5){
      s.fields.forEach((f,i)=>{const el=document.querySelector('[data-required-index="'+i+'"]');f.required=f.key==='titolo'?true:!!el?.checked;});
      s.step=6;
    } else if(s.step===6){
      const selected=document.querySelector('[name="typeIcon"]:checked');
      if(!selected){alert('Scegli un’icona.');return;}
      s.icon=selected.value;
      settings.customTypes=settings.customTypes||[];
      settings.customTypes.push({name:s.name,icon:s.icon,fields:s.fields.map(f=>({...f}))});
      save();renderCustomTypes();closeTypeWizard();
      $('settingsFeedback').textContent='Tipologia «'+s.name+'» creata. La troverai nel menu quando aggiungi un elemento.';
      return;
    }
    renderTypeWizard();
  }
  $('addCustomTypeButton').addEventListener('click',openTypeWizard);
  $('typeWizardCancel').addEventListener('click',closeTypeWizard);
  $('typeWizardBack').addEventListener('click',()=>{if(typeWizard&&typeWizard.step>0){typeWizard.step=(typeWizard.step===4&&typeWizard.skippedAdding)?2:typeWizard.step-1;renderTypeWizard();}});
  $('typeWizardNext').addEventListener('click',advanceTypeWizard);
  renderCustomTypes();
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