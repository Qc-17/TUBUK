// ─── CAMPI PER TIPOLOGIA ──────────────────────────────────────
const TIPO_FIELDS = {
    Libro:[
        {key:'titolo',label:'Titolo',type:'text',required:true},
        {key:'autore',label:'Autore',type:'text',required:true},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Casa editrice',type:'text',required:false},
        {key:'isbn',label:'ISBN',type:'text',required:false,hint:'10 o 13 cifre'},
        {key:'genere',label:'Genere',type:'text',required:false},
        {key:'pagine',label:'Pagine',type:'numero',required:false},
        {key:'lingua',label:'Lingua',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    Fumetto:[
        {key:'titolo',label:'Titolo serie',type:'text',required:true},
        {key:'autore',label:'Autore',type:'text',required:true},
        {key:'numeri',label:'Numeri posseduti (batch)',type:'numeri',required:false,
            hint:'Inserisci più numeri per creare tanti albi in batch.\nEsempi:\n• 1-15,17-19  →  crea 17 albi (dal 1 al 15, poi 17,18,19)\n• 1,3,5,7  →  crea 4 albi\n\n⚠ Se compili questo campo, "Numero albo" e "Titolo albo" vengono ignorati.'},
        {key:'numero',label:'Numero albo',type:'numero',required:false,hint:'Per inserire un singolo albo (es. 5).'},
        {key:'titoloAlbo',label:'Titolo albo',type:'text',required:false},
        {key:'anno',label:'Anno pubblicazione',type:'anno',required:false},
        {key:'casa',label:'Casa editrice',type:'text',required:false},
        {key:'genere',label:'Genere',type:'text',required:false},
        {key:'lingua',label:'Lingua originale',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    Rivista:[
        {key:'titolo',label:'Nome rivista',type:'text',required:true},
        {key:'autore',label:'Autore / Redazione',type:'text',required:false},
        {key:'numeri',label:'Numeri posseduti (batch)',type:'numeri',required:false,
            hint:'Inserisci più numeri per creare tanti numeri in batch.\nEsempi:\n• 1-15,17-19  →  crea 17 numeri\n• 1,3,5,7  →  crea 4 numeri\n\n⚠ Se compili questo campo, "Numero" e "Titolo numero" vengono ignorati.'},
        {key:'numero',label:'Numero',type:'numero',required:false},
        {key:'titoloAlbo',label:'Titolo numero',type:'text',required:false},
        {key:'anno',label:'Anno pubblicazione',type:'anno',required:false},
        {key:'casa',label:'Casa editrice',type:'text',required:false},
        {key:'genere',label:'Genere / Tema',type:'text',required:false},
        {key:'lingua',label:'Lingua',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    CD:[
        {key:'titolo',label:'Album',type:'text',required:true},
        {key:'autore',label:'Artista',type:'text',required:true},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Etichetta discografica',type:'text',required:false},
        {key:'genere',label:'Genere musicale',type:'text',required:false},
        {key:'tracks',label:'Numero tracce',type:'numero',required:false},
        {key:'durata',label:'Durata (min)',type:'numero',required:false},
        {key:'lingua',label:'Lingua',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    DVD:[
        {key:'titolo',label:'Titolo',type:'text',required:true},
        {key:'autore',label:'Regista',type:'text',required:true},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Studio / Distributore',type:'text',required:false},
        {key:'genere',label:'Genere',type:'text',required:false},
        {key:'durata',label:'Durata (min)',type:'numero',required:false},
        {key:'lingua',label:'Lingua originale',type:'text',required:false},
        {key:'attori',label:'Attori principali',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    Videocassetta:[
        {key:'titolo',label:'Titolo',type:'text',required:true},
        {key:'autore',label:'Regista',type:'text',required:true},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Studio / Distributore',type:'text',required:false},
        {key:'genere',label:'Genere',type:'text',required:false},
        {key:'durata',label:'Durata (min)',type:'numero',required:false},
        {key:'lingua',label:'Lingua originale',type:'text',required:false},
        {key:'attori',label:'Attori principali',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    Musicassetta:[
        {key:'titolo',label:'Album',type:'text',required:true},
        {key:'autore',label:'Artista',type:'text',required:true},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Etichetta discografica',type:'text',required:false},
        {key:'genere',label:'Genere musicale',type:'text',required:false},
        {key:'tracks',label:'Numero tracce',type:'numero',required:false},
        {key:'durata',label:'Durata (min)',type:'numero',required:false},
        {key:'lingua',label:'Lingua',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ],
    Altro:[
        {key:'titolo',label:'Titolo',type:'text',required:true},
        {key:'autore',label:'Autore / Creatore',type:'text',required:false},
        {key:'anno',label:'Anno',type:'anno',required:false},
        {key:'casa',label:'Editore / Produttore',type:'text',required:false},
        {key:'genere',label:'Genere / Tipo',type:'text',required:false},
        {key:'lingua',label:'Lingua',type:'text',required:false},
        {key:'stato',label:'Stato',type:'select',required:false,options:['','Nuovo','Ottimo','Buono','Discreto','Consumato']},
        {key:'note',label:'Note',type:'textarea',required:false},
    ]
};


// ─── STATE ────────────────────────────────────────────────────
let catalog   = [];
let settings  = { orderField:'titolo', orderType:'alfabetico', colorize:true, showTypeIcon:true, viewMode:'strip', theme:'light', groupBy:true };
let userProfile = { username:'TUBUK' };
let currentItem  = null;
let editingItem  = null;
let filterActive = false;
let groupOpenState = {};
let selectionMode = false;
let selectedItems = new Set();
let longPressTimer = null;

// Open TUBUK state
let ocCatalog = [];
let ocCatalogOwner = '';

// ─── PAGE SWITCH ──────────────────────────────────────────────
function switchPage(page) {
    ['catalog','open'].forEach(name =>
        document.getElementById('page'+name.charAt(0).toUpperCase()+name.slice(1)).classList.toggle('active', page===name)
    );
    document.getElementById('mainTitle').textContent = page==='open' ? 'Open TUBUK' : 'TUBUK';
}

// ─── ID a 14 CIFRE ────────────────────────────────────────────
function generateID(){
    const rand = n => String(Math.floor(Math.random()*Math.pow(10,n))).padStart(n,'0');
    const now  = new Date();
    const YY   = String(now.getFullYear()).slice(-2);
    const DDD  = String(Math.floor((now - new Date(now.getFullYear(),0,0))/86400000)).padStart(3,'0');
    const HH   = String(now.getHours()).padStart(2,'0');
    const SS   = String(now.getSeconds()).padStart(2,'0');
    return rand(2)+YY+rand(1)+DDD+rand(2)+HH+SS;
}

// ─── VALIDAZIONE NUMERI ───────────────────────────────────────
function validateNumeri(str){
    if(!str||!str.trim()) return true;
    const parts = str.split(',').map(s=>s.trim()).filter(Boolean);
    if(!parts.length) return true;
    for(const p of parts){
        if(p.includes('-')){
            const sides = p.split('-').map(s=>s.trim());
            if(sides.length!==2) return false;
            const a=Number(sides[0]), b=Number(sides[1]);
            if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>b) return false;
        } else {
            const n = Number(p);
            if(!Number.isInteger(n)||n<1) return false;
        }
    }
    return true;
}
function countNumeri(str){
    if(!str||!str.trim()) return 0;
    let tot=0;
    str.split(',').map(s=>s.trim()).filter(Boolean).forEach(p=>{
        if(p.includes('-')){const [a,b]=p.split('-').map(s=>Number(s.trim())); tot+=(b-a+1);}
        else { tot+=1; }
    });
    return tot;
}
function parseNumeriString(str){
    const result = [];
    str.split(',').map(s=>s.trim()).filter(Boolean).forEach(p=>{
        if(p.includes('-')){const [a,b]=p.split('-').map(s=>Number(s.trim())); for(let i=a;i<=b;i++) result.push(i);}
        else { result.push(Number(p)); }
    });
    return result;
}

// ─── TITOLO DISPLAY ───────────────────────────────────────────
function getDisplayTitolo(item){
    let t = item.titolo || '';
    if((item.tipologia==='Fumetto'||item.tipologia==='Rivista') && item.numero){
        t = `${item.titolo} #${item.numero}`;
        if(item.titoloAlbo) t += ` - ${item.titoloAlbo}`;
    }
    return t;
}

// ─── TEMA ─────────────────────────────────────────────────────
function setTheme(mode){
    settings.theme = mode === 'dark' ? 'dark' : 'light';
    document.body.classList.toggle('dark-theme', settings.theme === 'dark');
    document.body.classList.toggle('light-theme', settings.theme === 'light');
    const light = document.getElementById('lightThemeOption');
    const dark = document.getElementById('darkThemeOption');
    if(light) light.classList.toggle('active', settings.theme === 'light');
    if(dark) dark.classList.toggle('active', settings.theme === 'dark');
    const toggle = document.getElementById('btnTheme');
    if(toggle){ toggle.textContent = settings.theme === 'dark' ? '☀' : '☾'; toggle.setAttribute('aria-label', settings.theme === 'dark' ? 'Attiva tema chiaro' : 'Attiva tema scuro'); }
    saveSettings();
}
function toggleTheme(){ setTheme(settings.theme === 'dark' ? 'light' : 'dark'); }

// ─── PERSISTENZA ──────────────────────────────────────────────
function loadData(){
    try {
        const s = localStorage.getItem('catalogatore_settings');
        if(s) settings = {...settings, ...JSON.parse(s)};
        if(!['strip','grid','detail'].includes(settings.viewMode)) settings.viewMode='strip';
        if(typeof settings.showTypeIcon !== 'boolean') settings.showTypeIcon=true;
        const c = localStorage.getItem('catalogatore_data');
        if(c) catalog = JSON.parse(c);
    } catch(e){ console.error(e); }
    setTheme(settings.theme === 'dark' ? 'dark' : 'light');
    refreshTable();
}
function saveData(){ localStorage.setItem('catalogatore_data', JSON.stringify(catalog)); saveSettings(); }
function saveSettings(){ localStorage.setItem('catalogatore_settings', JSON.stringify(settings)); }
// ─── UTILITÀ ──────────────────────────────────────────────────
function openModal(id){ document.getElementById(id).classList.add('active'); }
function closeModal(id){ document.getElementById(id).classList.remove('active'); if(id==='editModal') editingItem=null; }
window.onclick = e => {
    if(e.target.classList.contains('modal')){
        if(e.target.id==='scannerModal') closeScanner();
        else e.target.classList.remove('active');
    }
};

// ─── ORDINAMENTO ──────────────────────────────────────────────
function sortCatalog(arr){
    const f=settings.orderField, rev=settings.orderType==='antialfabetico';
    return arr.slice().sort((a,b)=>{
        let va=(a[f]||'').toString().toLowerCase(), vb=(b[f]||'').toString().toLowerCase();
        if(f==='anno'){va=parseInt(va)||0; vb=parseInt(vb)||0;}
        return va<vb?(rev?1:-1):va>vb?(rev?-1:1):0;
    });
}

// ─── CHIAVE DI RAGGRUPPAMENTO ─────────────────────────────────
function getGroupKey(item){
    const t = item.tipologia;
    if(t==='Libro')         return item.autore||'—';
    if(t==='Fumetto')       return item.titolo||'—';
    if(t==='Rivista')       return item.titolo||'—';
    if(t==='CD'||t==='Musicassetta') return item.autore||'—';
    if(t==='DVD'||t==='Videocassetta') return item.autore||'—';
    return item.titolo||'—';
}

// ─── TABELLA ──────────────────────────────────────────────────
function refreshTable(items){
    const container = document.getElementById('catalogContainer');
    container.innerHTML = '';
    const data = items || sortCatalog(catalog);
    container.classList.toggle('catalog-grid', settings.viewMode === 'grid');
    container.classList.toggle('catalog-strip', settings.viewMode === 'strip');
    container.classList.toggle('catalog-detail', settings.viewMode === 'detail');

    if(!data.length){
        document.getElementById('tableHeader').style.display='none';
        const hasItems = catalog.length > 0;
        container.innerHTML = hasItems ? `
            <div class="empty-state compact-empty">
                <div class="empty-illustration" aria-hidden="true">
                    <svg viewBox="0 0 220 150" role="img"><path class="empty-ground" d="M32 126h156"/><path class="empty-box" d="M70 54h80v72H70z"/><path class="empty-box-top" d="m70 54 40-24 40 24-40 24z"/><path class="empty-flap" d="m70 54 40 24v48M150 54l-40 24"/><circle class="empty-search" cx="153" cy="48" r="17"/><path class="empty-search-handle" d="m165 60 12 12"/><path class="empty-spark" d="M48 38v10m-5-5h10M181 98v8m-4-4h8"/></svg>
                </div>
                <h3>Nessun risultato trovato</h3><p>Prova a cambiare i filtri o i criteri di ricerca.</p>
            </div>` : `
            <div class="empty-state">
                <div class="empty-illustration" aria-hidden="true">
                    <svg viewBox="0 0 240 180" role="img">
                        <ellipse class="empty-shadow" cx="120" cy="153" rx="66" ry="8"/>
                        <path class="empty-shelf" d="M45 145h150"/>
                        <g class="empty-books"><path d="M67 83q0-5 5-5h23v66H72q-5 0-5-5z"/><path d="M98 68h25v76H98z"/><path d="M128 88h28v56h-28z"/></g>
                        <path class="empty-book-lines" d="M74 91h14m-14 8h14m-14 8h14m17-26h9m-9 9h9m-9 9h9m21-2h14m-14 9h14"/>
                        <path class="empty-plant" d="M177 145v-30m0 12q-19-3-17-20 17 1 17 20m0-7q1-19 17-22 2 17-17 22"/>
                        <path class="empty-sparkle" d="M47 48v12m-6-6h12M181 40v10m-5-5h10"/>
                        <circle class="empty-dot" cx="58" cy="119" r="3"/><circle class="empty-dot" cx="190" cy="82" r="3"/>
                    </svg>
                </div>
                <span class="empty-eyebrow">SI PARTE DA QUI</span>
                <h3>La tua collezione è una pagina bianca.</h3>
                <p>Per ora è tutta da scrivere. Aggiungi il primo elemento e comincia a darle forma.</p>
                <button class="empty-cta" onclick="openAddModal()">＋ Aggiungi il primo elemento</button>
            </div>`;
        return;
    }

    if(!settings.groupBy){
        document.getElementById('tableHeader').style.display = 'none';
        data.forEach(item => container.appendChild(makeRow(item)));
        return;
    }

    document.getElementById('tableHeader').style.display='none';

    const groups = {};
    const groupOrder = [];
    data.forEach(item=>{
        const gk = item.tipologia + ':::' + getGroupKey(item);
        if(!groups[gk]){ groups[gk]=[]; groupOrder.push(gk); }
        groups[gk].push(item);
    });

    groupOrder.forEach(gk=>{
        const [tipo, nome] = gk.split(':::');
        const members = groups[gk];

        if(members.length === 1){
            container.appendChild(makeRow(members[0]));
            return;
        }

        const isOpen = groupOpenState[gk] !== false;
        const header = document.createElement('div');
        header.className = 'group-header ' + (settings.colorize ? 'tipo-'+tipo.toLowerCase() : 'no-color');
        header.innerHTML =
            `<span class="group-arrow ${isOpen?'open':''}">▶</span>` +
            `<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nome}</span>` +
            `<span class="group-tipo-badge">${tipo}</span>` +
            `<span class="group-badge">${members.length} elem.</span>`;
        header.onclick = ()=>{ groupOpenState[gk] = !groupOpenState[gk]; refreshTable(items); };
        container.appendChild(header);

        if(isOpen){
            const wrap = document.createElement('div');
            wrap.className = 'group-children';
            wrap.style.paddingLeft = '12px';
            members.forEach(item => wrap.appendChild(makeRow(item)));
            container.appendChild(wrap);
        }
    });
}

function getTypeIcon(tipo){
    const icons = {
        Libro:'bi-book', Fumetto:'bi-book-half', Rivista:'bi-journal-richtext',
        CD:'bi-disc', DVD:'bi-film', Videocassetta:'bi-camera-reels',
        Musicassetta:'bi-music-note-beamed', Altro:'bi-collection'
    };
    return icons[tipo] || 'bi-box';
}

function createIdBarcode(value){
    const patterns={
        '0':'111221211','1':'211211112','2':'112211112','3':'212211111',
        '4':'111221112','5':'211221111','6':'112221111','7':'111211212',
        '8':'211211211','9':'112211211','-':'121111212','.':'221111211',
        ' ':'112121211','
    const row = document.createElement('div');
    const gridMode = settings.viewMode === 'grid';
    const detailMode = settings.viewMode === 'detail';
    const tipoClass = settings.colorize && item.tipologia ? 'tipo-'+item.tipologia.toLowerCase() : 'no-color';
    row.className = 'catalog-row ' + tipoClass +
        (gridMode ? ' catalog-card' : detailMode ? ' catalog-detail-row' : ' catalog-strip-row');
    if(selectedItems.has(item.ID)) row.classList.add('selected');

    const title = getDisplayTitolo(item);
    const icon = settings.showTypeIcon !== false
        ? `<i class="bi ${getTypeIcon(item.tipologia)} type-icon" aria-hidden="true"></i>`
        : '';

    if(gridMode){
        row.innerHTML = `${icon}<span class="catalog-card-title"></span><span class="selection-checkbox"></span>`;
        row.querySelector('.catalog-card-title').textContent = title;
    } else {
        const fields = TIPO_FIELDS[item.tipologia] || TIPO_FIELDS.Altro;
        // Striscia: soltanto titolo + secondo campo principale della tipologia.
        // Per Rivista e Altro, dove il creatore è facoltativo, si usa comunque autore se presente.
        const secondaryField = detailMode
            ? null
            : (fields.find(field => field.key !== 'titolo' && field.required) ||
               fields.find(field => field.key === 'autore'));
        const values = detailMode
            ? fields.filter(field => field.key !== 'numeri' && field.key !== 'titolo')
                .map(field => {
                    let value = item[field.key];
                    if(value === null || value === undefined || value === '') return null;
                    if(field.key === 'anno' && item.ac) value += ' a.C.';
                    if(Array.isArray(value)) value = value.join(', ');
                    else if(typeof value === 'object') value = JSON.stringify(value);
                    return { label:field.label, value:String(value) };
                }).filter(Boolean)
            : (secondaryField && item[secondaryField.key] !== null &&
               item[secondaryField.key] !== undefined && item[secondaryField.key] !== ''
                ? [{ label:secondaryField.label, value:String(item[secondaryField.key]) }]
                : []);

        const titleLine = document.createElement('div');
        titleLine.className = detailMode ? 'detail-card-heading' : 'strip-title';
        const titleText = document.createElement('span');
        titleText.className = 'row-title-text';
        titleText.textContent = title;
        titleLine.appendChild(titleText);

        if(detailMode){
            const type = document.createElement('span');
            type.className = 'detail-type';
            type.textContent = item.tipologia || 'Altro';
            titleLine.appendChild(type);
        }

        const fieldsWrap = document.createElement('div');
        fieldsWrap.className = detailMode ? 'catalog-detail-fields' : 'strip-fields';
        const allValues = detailMode
            ? [{label:'ID',value:String(item.ID || '—')}, ...values]
            : values;

        allValues.forEach(field => {
            const cell = document.createElement('div');
            cell.className = detailMode ? 'detail-field' : 'strip-field';
            const label = document.createElement('span');
            label.className = 'catalog-field-label';
            label.textContent = field.label;
            const value = document.createElement('span');
            value.className = 'catalog-field-value';
            value.textContent = field.value;
            cell.append(label,value);
            fieldsWrap.appendChild(cell);
        });

        if(icon){
            const iconHolder = document.createElement('span');
            iconHolder.innerHTML = icon;
            row.appendChild(iconHolder.firstElementChild);
        }
        row.append(titleLine,fieldsWrap);
        if(detailMode && item.ID){
            const barcode=document.createElement('div');
            barcode.className='detail-barcode-wrap';
            barcode.innerHTML=createIdBarcode(item.ID);
            if(barcode.innerHTML) row.appendChild(barcode);
        }
        const selection = document.createElement('span');
        selection.className = 'selection-checkbox';
        row.appendChild(selection);
    }

    row.addEventListener('touchstart', ()=>{
        longPressTimer = setTimeout(()=>{ if(!selectionMode){ enterSelectionMode(); toggleSelection(item.ID); } }, 500);
    });
    row.addEventListener('touchend', ()=> clearTimeout(longPressTimer));
    row.addEventListener('touchmove', ()=> clearTimeout(longPressTimer));
    row.onclick = (e)=>{
        e.stopPropagation();
        if(selectionMode){ toggleSelection(item.ID); }
        else if(!detailMode){ showDetail(item); }
    };
    return row;
}

// ─── DETTAGLI ─────────────────────────────────────────────────
function showDetail(item){
    currentItem=item;
    const fields=TIPO_FIELDS[item.tipologia]||TIPO_FIELDS.Altro;
    let html=`<div class="detail-row"><strong>ID:</strong><span>${item.ID}</span></div>`;
    fields.forEach(f=>{
        if(f.key==='numeri') return;
        let v=item[f.key]||'';
        if(f.key==='anno'&&item.ac) v+=' a.C.';
        if(v||f.required) html+=`<div class="detail-row"><strong>${f.label}:</strong><span>${v}</span></div>`;
    });
    document.getElementById('detailInfo').innerHTML=html;
    openModal('detailModal');
}
function deleteCurrentItem(){
    if(!currentItem) return;
    if(confirm('Eliminare questo elemento?')){ catalog=catalog.filter(i=>i.ID!==currentItem.ID); saveData(); refreshTable(); closeModal('detailModal'); }
}
function editCurrentItem(){ editingItem=currentItem; closeModal('detailModal'); openAddModal(); }

// ─── FORM DINAMICA ────────────────────────────────────────────
function rebuildForm(){
    const tipo=document.getElementById('inputTipologia').value;
    const fields=TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    const container=document.getElementById('dynamicFields');
    container.innerHTML='';

    // Pulsante scansiona barcode (solo per Libro)
    if(tipo==='Libro'){
        container.innerHTML+=`<button type="button" class="scan-trigger-btn" onclick="openScanner()">📷 Scansiona barcode ISBN</button>
        <div id="bookFetchStatus" style="font-size:11.5px;color:var(--text-secondary);margin:-6px 0 10px;text-align:center;min-height:16px"></div>`;
    }

    let optOpen=false;
    fields.forEach(f=>{
        if(!f.required&&!optOpen){
            optOpen=true;
            container.innerHTML+=`<div class="optional-section"><div class="section-label">Campi opzionali</div>`;
        }
        if(f.type==='anno'){
            container.innerHTML+=`<div class="fg"><label>${f.label}</label>
                <input type="text" id="field_anno" inputmode="numeric" maxlength="10" value="${editingItem?editingItem.anno||'':''}"></div>
                <div class="fg"><div class="checkbox-row">
                <input type="checkbox" id="field_ac" ${editingItem&&editingItem.ac?'checked':''}><label for="field_ac" style="margin:0">a.C.</label></div></div>`;
            return;
        }
        if(f.type==='numeri'){
            if(editingItem) return;
            container.innerHTML+=`<div class="fg"><label>${f.label}</label>
                <input type="text" id="field_numeri" placeholder="Es. 1-15,17-19" value="">
                <div class="hint" style="white-space:pre-line">${f.hint}</div>
                <div class="hint" id="numeri_count" style="color:var(--accent);margin-top:4px"></div>
            </div>`;
            return;
        }
        let inp='';
        if(f.type==='numero') inp=`<input type="text" id="field_${f.key}" inputmode="numeric" value="${editingItem?editingItem[f.key]||'':''}">`;
        else if(f.type==='select') inp=`<select id="field_${f.key}">${(f.options||[]).map(o=>`<option${editingItem&&editingItem[f.key]===o?' selected':''}>${o}</option>`).join('')}</select>`;
        else if(f.type==='textarea') inp=`<textarea id="field_${f.key}">${editingItem?editingItem[f.key]||'':''}</textarea>`;
        else inp=`<input type="text" id="field_${f.key}" value="${editingItem?(editingItem[f.key]||'').replace(/"/g,'&quot;'):''}" ${f.required?'required':''}>`;
        const fetchBtn = (f.key==='isbn' && tipo==='Libro') ?
            `<button type="button" class="isbn-fetch-btn" onclick="fetchByIsbnField()" title="Cerca info libro">🔍 Cerca</button>` : '';
        container.innerHTML+=`<div class="fg"><label>${f.label}${f.required?' *':''}${fetchBtn}</label>${inp}${f.hint&&f.type!=='numeri'?`<div class="hint">${f.hint}</div>`:''}</div>`;
    });
    if(optOpen) container.innerHTML+='</div>';

    const annoEl=document.getElementById('field_anno');
    if(annoEl) annoEl.oninput=function(){ this.value=this.value.replace(/[^0-9?~]/g,''); };
    fields.filter(f=>f.type==='numero').forEach(f=>{
        const el=document.getElementById('field_'+f.key);
        if(el) el.oninput=function(){ this.value=this.value.replace(/[^0-9]/g,''); };
    });
    const numeriEl = document.getElementById('field_numeri');
    if(numeriEl){
        const updateCount = ()=>{
            const v = numeriEl.value.trim();
            const cEl = document.getElementById('numeri_count');
            if(!v){ cEl.textContent=''; numeriEl.classList.remove('input-error'); return; }
            if(validateNumeri(v)){
                numeriEl.classList.remove('input-error');
                const n = countNumeri(v);
                cEl.style.color='var(--accent)';
                cEl.textContent = `✅ Verranno creati ${n} albi`;
            } else {
                numeriEl.classList.add('input-error');
                cEl.style.color='var(--danger)';
                cEl.textContent = '⚠ formato non valido';
            }
        };
        numeriEl.oninput = updateCount;
        updateCount();
    }

    // Autocomplete dai dati esistenti
    attachAllAutocompletes();
}
function openAddModal(){
    document.getElementById('modalTitle').textContent=editingItem?'Modifica elemento':'Aggiungi elemento';
    document.getElementById('inputTipologia').value=editingItem?editingItem.tipologia||'Libro':'Libro';
    rebuildForm();
    openModal('editModal');
}
document.getElementById('editForm').onsubmit=function(e){
    e.preventDefault();
    const tipo=document.getElementById('inputTipologia').value;
    const fields=TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    const titoloEl=document.getElementById('field_titolo');
    if(!titoloEl||!titoloEl.value.trim()){ alert('Il titolo non può essere vuoto.'); return; }
    const annoEl=document.getElementById('field_anno');
    if(annoEl&&annoEl.value.trim()&&!/^[0-9?~]*$/.test(annoEl.value.trim())){ alert('Anno non valido.'); return; }
    if(annoEl&&annoEl.value.trim()==='666') openModal('easterEggModal');

    const numeriEl = document.getElementById('field_numeri');
    const numeriValue = numeriEl ? numeriEl.value.trim() : '';
    if((tipo==='Fumetto'||tipo==='Rivista') && !editingItem && numeriValue && !validateNumeri(numeriValue)){
        alert('Formato numeri batch non valido.\nUsa: 1-15,17-19'); return;
    }

    const isBatch = (tipo==='Fumetto'||tipo==='Rivista') && numeriValue && !editingItem;
    if(isBatch){
        const numeriList = parseNumeriString(numeriValue);
        const titoloSerie = titoloEl.value.trim();
        const baseAnno = annoEl ? annoEl.value.trim() : '';
        const baseAc = document.getElementById('field_ac')?.checked || false;
        const baseData = { tipologia:tipo };
        fields.forEach(f=>{
            if(['titolo','numeri','numero','titoloAlbo','anno'].includes(f.key)) return;
            const el=document.getElementById('field_'+f.key);
            if(el) baseData[f.key]=el.value.trim();
        });
        numeriList.forEach(num => {
            catalog.push({ ID:generateID(), ...baseData, titolo:titoloSerie, numero:num, titoloAlbo:'', anno:baseAnno, ac:baseAc });
        });
        alert(`Creati ${numeriList.length} albi per "${titoloSerie}".`);
    } else {
        const item={ ID:editingItem?editingItem.ID:generateID(), tipologia:tipo };
        fields.forEach(f=>{
            if(f.key==='anno'||f.key==='numeri') return;
            const el=document.getElementById('field_'+f.key);
            if(el) item[f.key]=el.value.trim();
        });
        if(annoEl) item.anno=annoEl.value.trim();
        const acEl=document.getElementById('field_ac');
        item.ac=acEl?acEl.checked:false;
        if(editingItem){ const idx=catalog.findIndex(i=>i.ID===editingItem.ID); if(idx!==-1) catalog[idx]=item; editingItem=null; }
        else catalog.push(item);
    }
    saveData(); refreshTable(); closeModal('editModal');
};

// ─── IMPOSTAZIONI ─────────────────────────────────────────────
function openSettingsModal(){ window.location.href = 'settings.html'; }
function updateSettingsUI(){
    if(!document.getElementById('orderField')) return;
    setTheme(settings.theme === 'dark' ? 'dark' : 'light');
    document.getElementById('orderField').value=settings.orderField;
    document.getElementById('orderType').value=settings.orderType;
    document.getElementById('colorizeSwitch').checked=settings.colorize;
    document.getElementById('typeIconSwitch').checked=settings.showTypeIcon !== false;
    document.getElementById('viewModeSelect').value=settings.viewMode || 'strip';
    document.getElementById('groupSwitch').checked=settings.groupBy;
}
function applySettings(){
    settings.orderField=document.getElementById('orderField').value;
    settings.orderType=document.getElementById('orderType').value;
    settings.colorize=document.getElementById('colorizeSwitch').checked;
    settings.showTypeIcon=document.getElementById('typeIconSwitch').checked;
    settings.viewMode=document.getElementById('viewModeSelect').value;
    settings.groupBy=document.getElementById('groupSwitch').checked;
    saveSettings(); refreshTable(); switchPage('catalog');
}

// ─── FILTRO ───────────────────────────────────────────────────
function openFilterModal(){ document.getElementById('filterValue').value=''; openModal('filterModal'); }
function applyFilter(){
    const crit=document.getElementById('filterCriteria').value;
    const val=document.getElementById('filterValue').value.trim().toLowerCase();
    if(val){
        const key=crit==='ID'?'ID':crit.toLowerCase();
        refreshTable(sortCatalog(catalog.filter(i=>(i[key]||'').toString().toLowerCase().includes(val))));
        filterActive=true;
    } else { refreshTable(); filterActive=false; }
    closeModal('filterModal');
}
function resetFilter(){ refreshTable(); filterActive=false; }

// ─── COPIA ────────────────────────────────────────────────────
function copyCatalog(){
    let t='';
    sortCatalog(catalog).forEach(i=>{ t+=[i.titolo||'',i.autore||'',(i.anno||'')+(i.ac?' a.C.':''),i.casa||'',i.tipologia||'',i.ID].join('\t')+'\n'; });
    navigator.clipboard.writeText(t).then(()=>alert('Catalogo copiato!')).catch(e=>alert('Errore: '+e));
}

function downloadTXT(){
    if(!catalog.length){ alert('Catalogo vuoto.'); return; }

    const labelMap = {
        tipologia:'Tipologia', titolo:'Titolo', autore:'Autore / Artista',
        anno:'Anno', casa:'Editore / Etichetta', genere:'Genere', lingua:'Lingua',
        pagine:'Pagine', isbn:'ISBN', numero:'N°', titoloAlbo:'Titolo albo',
        tracks:'Tracce', durata:'Durata', attori:'Attori', stato:'Stato', note:'Note'
    };

    const nome = 'TUBUK';
    const data  = new Date().toLocaleDateString('it-IT',{day:'2-digit',month:'long',year:'numeric'});
    const LINE  = '═'.repeat(60);
    const line  = '─'.repeat(60);

    let txt = `${LINE}\n`;
    txt += `  ${nome}\n`;
    txt += `  Esportato il ${data} — ${catalog.length} element${catalog.length===1?'o':'i'}\n`;
    txt += `${LINE}\n\n`;

    // Raggruppa per tipologia
    const gruppi = {};
    sortCatalog(catalog).forEach(item => {
        const t = item.tipologia || 'Altro';
        if(!gruppi[t]) gruppi[t] = [];
        gruppi[t].push(item);
    });

    const tipoOrder = ['Libro','Fumetto','Rivista','Film','Serie TV','Musica','Videogioco','Altro'];
    const tipiSorted = [...new Set([...tipoOrder, ...Object.keys(gruppi)])].filter(t => gruppi[t]);

    tipiSorted.forEach(tipo => {
        const items = gruppi[tipo];
        txt += `${LINE}\n`;
        txt += `  ▶ ${tipo.toUpperCase()}  (${items.length})\n`;
        txt += `${LINE}\n\n`;

        items.forEach((item, idx) => {
            const fields = TIPO_FIELDS[item.tipologia] || TIPO_FIELDS.Altro;
            const titolo = item.titolo || '(senza titolo)';
            const num    = String(idx+1).padStart(3,' ');

            txt += `${num}. ${titolo}\n`;

            // Stampa ogni campo non vuoto (escludi titolo già stampato e numeri/ID)
            fields.forEach(f => {
                if(f.key==='titolo'||f.key==='numeri') return;
                const val = (item[f.key]||'').toString().trim();
                if(!val) return;
                const label = (labelMap[f.key]||f.label).padEnd(20,' ');
                // Anno con eventuale a.C.
                const display = (f.key==='anno' && item.ac) ? val+' a.C.' : val;
                txt += `     ${label} ${display}\n`;
            });

            txt += '\n';
        });
    });

    txt += `${LINE}\n`;
    txt += `  Fine catalogo\n`;
    txt += `${LINE}\n`;

    const blob = new Blob([txt], { type:'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cataloghoo.txt';
    a.click();
    URL.revokeObjectURL(a.href);
}


function exportJSON(){
    if(!catalog.length){ alert('Catalogo vuoto.'); return; }
    try {
        const payload = { format:'cataloghoo', version:1, exportedAt:new Date().toISOString(), catalog };
        const blob = new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download='cataloghoo.json';
        a.click();
        URL.revokeObjectURL(a.href);
    } catch(e){ alert('Errore durante l’esportazione: '+e.message); }
}
function importJSON(event){
    const file=event.target.files[0]; if(!file) return;
    const reader=new FileReader();
    reader.onload=e=>{
        try {
            const data=JSON.parse(e.target.result);
            const items=Array.isArray(data) ? data : data.catalog;
            if(!Array.isArray(items)) throw new Error('Struttura JSON non riconosciuta.');
            if(!items.every(item=>item && typeof item==='object' && !Array.isArray(item))) throw new Error('Il catalogo contiene elementi non validi.');
            if(!confirm(`Importare ${items.length} elementi? Il catalogo attuale verrà sostituito.`)) return;
            catalog=items;
            saveData(); refreshTable();
            alert('Catalogo importato correttamente!');
        } catch(err){ alert('File JSON non valido: '+err.message); }
        finally { event.target.value=''; }
    };
    reader.readAsText(file);
}

// ─── SELEZIONE MULTIPLA// ─── SELEZIONE MULTIPLA ───────────────────────────────────────
function enterSelectionMode(){
    selectionMode=true;
    document.getElementById('catalogContainer').classList.add('selection-mode');
    document.getElementById('selectionBar').classList.add('active');
    updateSelectionUI();
}
function exitSelectionMode(){
    selectionMode=false; selectedItems.clear();
    document.getElementById('catalogContainer').classList.remove('selection-mode');
    document.getElementById('selectionBar').classList.remove('active');
    refreshTable();
}
function toggleSelection(itemId){
    selectedItems.has(itemId) ? selectedItems.delete(itemId) : selectedItems.add(itemId);
    updateSelectionUI(); refreshTable();
}
function selectAll(){ catalog.forEach(i=>selectedItems.add(i.ID)); updateSelectionUI(); refreshTable(); }
function deselectAll(){ exitSelectionMode(); }
function deleteSelected(){
    if(selectedItems.size===0){ alert('Nessun elemento selezionato.'); return; }
    if(confirm(`Eliminare ${selectedItems.size} elementi selezionati?`)){
        catalog=catalog.filter(i=>!selectedItems.has(i.ID));
        saveData(); exitSelectionMode();
    }
}
function updateSelectionUI(){
    document.getElementById('selectionCount').textContent = `${selectedItems.size} selezionat${selectedItems.size===1?'o':'i'}`;
}
window.addEventListener('keydown', e=>{ if(e.key==='Escape'&&selectionMode) exitSelectionMode(); });

// ═══════════════════════════════════════════════════════════════
// ─── OPEN TUBUK ──────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════

function ocHandleDrop(e){
    e.preventDefault();
    document.getElementById('uploadArea').classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if(files.length) ocLoadFile(files[0]);
}
function ocHandleFile(e){
    if(e.target.files.length) ocLoadFile(e.target.files[0]);
    e.target.value='';
}
function ocLoadFile(file){
    if(!file.name.toLowerCase().endsWith('.json')){ alert('File non valido. Seleziona un file .json'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const data=JSON.parse(ev.target.result);
            const items=Array.isArray(data) ? data : data.catalog;
            if(!Array.isArray(items) || !items.every(item=>item && typeof item==='object' && !Array.isArray(item))) {
                throw new Error('Struttura JSON non riconosciuta.');
            }
            ocCatalog=items;
            ocCatalogOwner='';
            ocDisplayCatalog();
        } catch(e){ alert('File JSON non valido: '+e.message); }
    };
    reader.readAsText(file);
}
function ocDisplayCatalog(){
    document.getElementById('uploadArea').style.display='none';
    document.getElementById('ocStats').style.display='flex';
    document.getElementById('ocPdfBtn').disabled=false;
    document.getElementById('ocStatTotal').textContent=ocCatalog.length;
    document.getElementById('ocStatTypes').textContent=new Set(ocCatalog.map(i=>i.tipologia)).size;
    document.getElementById('ocStatOwner').textContent=ocCatalogOwner||'';

    const container=document.getElementById('ocCatalogContainer');
    container.innerHTML='';
    ocCatalog.forEach(item=>{
        const row=document.createElement('div');
        row.className='catalog-row tipo-'+(item.tipologia||'altro').toLowerCase();
        const anno=(item.anno||'')+(item.ac?' a.C.':'');
        row.innerHTML=`<div>${getDisplayTitolo(item)}</div><div>${item.autore||''}</div><div>${anno}</div><div>${item.casa||''}</div><div>${item.tipologia||''}</div>`;
        row.onclick=()=>ocShowDetail(item);
        container.appendChild(row);
    });
}
function ocShowDetail(item){
    const fields = TIPO_FIELDS[item.tipologia]||TIPO_FIELDS.Altro;
    let html=`<div class="detail-row"><strong>ID:</strong><span>${item.ID}</span></div>`;
    fields.forEach(f=>{
        let v=item[f.key]||'';
        if(f.key==='anno'&&item.ac) v+=' a.C.';
        if(v) html+=`<div class="detail-row"><strong>${f.label}:</strong><span>${v}</span></div>`;
    });
    document.getElementById('ocDetailInfo').innerHTML=html;
    openModal('ocDetailModal');
}
// ─── AUTOCOMPLETE ─────────────────────────────────────────────
// Campi dove l'autocomplete non ha senso
const AC_SKIP = new Set(['isbn','pagine','anno','numero','numeri','tracks','durata','note','ac']);

function getCatalogValues(key){
    const seen = new Set();
    catalog.forEach(item => {
        const v = (item[key]||'').trim();
        if(!v) return;
        // alcuni campi hanno valori multipli separati da virgola (autori, genere…)
        v.split(',').map(s=>s.trim()).filter(Boolean).forEach(s => seen.add(s));
    });
    return [...seen].sort((a,b)=>a.localeCompare(b,'it'));
}

function attachAutocomplete(input, key){
    if(AC_SKIP.has(key)) return;

    // Wrappa l'input in .ac-wrap se non già wrappato
    const parent = input.parentElement;
    if(!parent.classList.contains('ac-wrap')){
        const wrap = document.createElement('div');
        wrap.className = 'ac-wrap';
        parent.insertBefore(wrap, input);
        wrap.appendChild(input);
    }

    let dropdown = null;
    let activeIdx = -1;

    function closeDropdown(){
        if(dropdown){ dropdown.remove(); dropdown=null; activeIdx=-1; }
    }

    function buildDropdown(matches, query){
        closeDropdown();
        if(!matches.length) return;
        dropdown = document.createElement('div');
        dropdown.className = 'ac-dropdown';
        matches.forEach((val, i) => {
            const item = document.createElement('div');
            item.className = 'ac-item';
            // evidenzia la parte digitata
            const idx = val.toLowerCase().indexOf(query.toLowerCase());
            if(idx !== -1){
                item.innerHTML = escHtml(val.slice(0,idx)) +
                    '<em>' + escHtml(val.slice(idx, idx+query.length)) + '</em>' +
                    escHtml(val.slice(idx+query.length));
            } else {
                item.textContent = val;
            }
            item.addEventListener('mousedown', e=>{
                e.preventDefault();
                input.value = val;
                closeDropdown();
                input.dispatchEvent(new Event('input'));
            });
            dropdown.appendChild(item);
        });
        input.parentElement.appendChild(dropdown);
    }

    function updateActive(newIdx){
        if(!dropdown) return;
        const items = dropdown.querySelectorAll('.ac-item');
        if(activeIdx>=0 && items[activeIdx]) items[activeIdx].classList.remove('active');
        activeIdx = Math.max(-1, Math.min(items.length-1, newIdx));
        if(activeIdx>=0 && items[activeIdx]){
            items[activeIdx].classList.add('active');
            items[activeIdx].scrollIntoView({block:'nearest'});
        }
    }

    input.addEventListener('input', ()=>{
        const q = input.value.trim();
        if(!q){ closeDropdown(); return; }
        const all = getCatalogValues(key);
        const matches = all.filter(v => v.toLowerCase().includes(q.toLowerCase()) && v.toLowerCase() !== q.toLowerCase());
        buildDropdown(matches.slice(0,10), q);
        activeIdx = -1;
    });

    input.addEventListener('keydown', e=>{
        if(!dropdown) return;
        const items = dropdown.querySelectorAll('.ac-item');
        if(e.key==='ArrowDown'){ e.preventDefault(); updateActive(activeIdx+1); }
        else if(e.key==='ArrowUp'){ e.preventDefault(); updateActive(activeIdx-1); }
        else if(e.key==='Enter' && activeIdx>=0){
            e.preventDefault();
            input.value = items[activeIdx].textContent;
            closeDropdown();
        } else if(e.key==='Escape'){ closeDropdown(); }
    });

    input.addEventListener('blur', ()=> setTimeout(closeDropdown, 150));
}

function escHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function attachAllAutocompletes(){
    const tipo = document.getElementById('inputTipologia').value;
    const fields = TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    fields.forEach(f=>{
        if(AC_SKIP.has(f.key)) return;
        if(f.type==='select'||f.type==='textarea'||f.type==='numeri') return;
        const el = document.getElementById('field_'+f.key);
        if(el) attachAutocomplete(el, f.key);
    });
}

// ─── BARCODE SCANNER + OPEN LIBRARY ──────────────────────────
let html5QrScanner = null;

function openScanner(){
    openModal('scannerModal');
    document.getElementById('scannerStatus').textContent = 'Avvio fotocamera…';
    document.getElementById('scannerStatus').className = 'scanner-status';

    // Breve ritardo per assicurarsi che il modal sia visibile prima dell'init
    setTimeout(()=>{
        html5QrScanner = new Html5Qrcode('scannerReader');
        const config = { fps:10, qrbox:{width:240, height:100}, formatsToSupport:[
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
        ]};
        html5QrScanner.start(
            { facingMode:'environment' },
            config,
            (decodedText)=>{ onBarcodeScanned(decodedText); },
            ()=>{}
        ).then(()=>{
            document.getElementById('scannerStatus').textContent = '📷 Punta il barcode del libro…';
        }).catch(err=>{
            document.getElementById('scannerStatus').textContent = '⚠ Impossibile accedere alla fotocamera.';
            document.getElementById('scannerStatus').className = 'scanner-status err';
            console.error(err);
        });
    }, 200);
}

function closeScanner(){
    if(html5QrScanner){
        html5QrScanner.stop().catch(()=>{}).finally(()=>{
            html5QrScanner.clear();
            html5QrScanner = null;
        });
    }
    closeModal('scannerModal');
}

function onBarcodeScanned(raw){
    // Estrai ISBN (EAN-13 che inizia per 978/979, o altri formati)
    let isbn = raw.replace(/[^0-9X]/gi,'');
    if(isbn.length < 8){ return; } // troppo corto, ignora

    setBookFetchStatus('<span class="book-fetch-spinner"></span> ISBN rilevato: '+isbn+' — recupero info…');
    closeScanner();
    fetchBookByISBN(isbn);
}

function fetchByIsbnField(){
    const isbnEl = document.getElementById('field_isbn');
    if(!isbnEl) return;
    const isbn = isbnEl.value.trim().replace(/[^0-9X]/gi,'');
    if(!isbn){ alert('Inserisci prima un ISBN.'); return; }
    setBookFetchStatus('<span class="book-fetch-spinner"></span> Ricerca in corso…');
    fetchBookByISBN(isbn);
}

function setBookFetchStatus(html){
    const el = document.getElementById('bookFetchStatus');
    if(el) el.innerHTML = html;
}

async function fetchBookByISBN(isbn){
    try {
        // Prova prima l'endpoint /api/books (dati ricchi)
        const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`;
        const res = await fetch(url);
        if(!res.ok) throw new Error('HTTP '+res.status);
        const json = await res.json();
        const key = `ISBN:${isbn}`;
        if(json[key]){
            fillFormFromBook(json[key], isbn);
            setBookFetchStatus('✅ Dati trovati e compilati automaticamente.');
        } else {
            // Fallback: endpoint /search.json
            const res2 = await fetch(`https://openlibrary.org/search.json?isbn=${isbn}&fields=title,author_name,first_publish_year,publisher,number_of_pages_median,language,subject&limit=1`);
            const j2 = await res2.json();
            if(j2.docs && j2.docs.length){
                fillFormFromSearch(j2.docs[0], isbn);
                setBookFetchStatus('✅ Dati trovati e compilati automaticamente.');
            } else {
                setBookFetchStatus('⚠ Nessun libro trovato per questo ISBN.');
            }
        }
    } catch(e){
        console.error(e);
        setBookFetchStatus('⚠ Errore durante la ricerca: '+e.message);
    }
}

function fillFormFromBook(data, isbn){
    // titolo
    setField('field_titolo', data.title||'');
    // autori
    if(data.authors && data.authors.length){
        const autori = data.authors.map(a=>a.name).join(', ');
        setField('field_autore', autori);
    }
    // anno
    if(data.publish_date){
        const m = (data.publish_date+'').match(/\d{4}/);
        if(m) setField('field_anno', m[0]);
    }
    // casa editrice
    if(data.publishers && data.publishers.length){
        setField('field_casa', data.publishers.map(p=>p.name||p).join(', '));
    }
    // pagine
    if(data.number_of_pages) setField('field_pagine', String(data.number_of_pages));
    // lingua
    if(data.languages && data.languages.length){
        const langMap = {ita:'Italiano',eng:'Inglese',fra:'Francese',deu:'Tedesco',spa:'Spagnolo',por:'Portoghese'};
        const langKey = (data.languages[0].key||'').replace('/languages/','');
        setField('field_lingua', langMap[langKey]||langKey);
    }
    // genere/soggetti
    if(data.subjects && data.subjects.length){
        const genere = data.subjects.slice(0,3).map(s=>s.name||s).join(', ');
        setField('field_genere', genere);
    }
    // isbn
    setField('field_isbn', isbn);
}

function fillFormFromSearch(doc, isbn){
    setField('field_titolo', doc.title||'');
    if(doc.author_name && doc.author_name.length) setField('field_autore', doc.author_name.join(', '));
    if(doc.first_publish_year) setField('field_anno', String(doc.first_publish_year));
    if(doc.publisher && doc.publisher.length) setField('field_casa', doc.publisher[0]);
    if(doc.number_of_pages_median) setField('field_pagine', String(doc.number_of_pages_median));
    if(doc.language && doc.language.length){
        const langMap = {ita:'Italiano',eng:'Inglese',fra:'Francese',deu:'Tedesco',spa:'Spagnolo'};
        setField('field_lingua', langMap[doc.language[0]]||doc.language[0]);
    }
    setField('field_isbn', isbn);
}

function setField(id, value){
    const el = document.getElementById(id);
    if(el && value) el.value = value;
}

// ─── INIT ─────────────────────────────────────────────────────
loadData();
if(new URLSearchParams(window.location.search).get('open')==='1') switchPage('open');
:'121212111','/':'121211121','+':'121112121',
        '%':'111212121','*':'121121211'
    };
    const text=String(value||'').toUpperCase();
    if(!text || [...text].some(ch=>!patterns[ch])) return '';
    const encoded='*'+text+'*';
    const narrow=1,wide=2.4,barHeight=34;
    let x=5, bars='';
    for(const ch of encoded){
        const pattern=patterns[ch];
        for(let i=0;i<pattern.length;i++){
            const width=pattern[i]==='2'?wide:narrow;
            if(i%2===0) bars+=`<rect x="${x}" y="2" width="${width}" height="${barHeight}" />`;
            x+=width;
        }
        x+=narrow;
    }
    const width=x+5;
    return `<div class="detail-id-barcode" aria-label="Codice a barre ID ${text}"><svg viewBox="0 0 ${width} 52" role="img" aria-label="Barcode Code 39"><g fill="currentColor">${bars}</g><text x="${width/2}" y="49" text-anchor="middle" fill="currentColor" font-size="8" font-family="monospace" letter-spacing="1">${text}</text></svg></div>`;
}

function makeRow(item){
    const row = document.createElement('div');
    const gridMode = settings.viewMode === 'grid';
    const detailMode = settings.viewMode === 'detail';
    const tipoClass = settings.colorize && item.tipologia ? 'tipo-'+item.tipologia.toLowerCase() : 'no-color';
    row.className = 'catalog-row ' + tipoClass +
        (gridMode ? ' catalog-card' : detailMode ? ' catalog-detail-row' : ' catalog-strip-row');
    if(selectedItems.has(item.ID)) row.classList.add('selected');

    const title = getDisplayTitolo(item);
    const icon = settings.showTypeIcon !== false
        ? `<i class="bi ${getTypeIcon(item.tipologia)} type-icon" aria-hidden="true"></i>`
        : '';

    if(gridMode){
        row.innerHTML = `${icon}<span class="catalog-card-title"></span><span class="selection-checkbox"></span>`;
        row.querySelector('.catalog-card-title').textContent = title;
    } else {
        const fields = TIPO_FIELDS[item.tipologia] || TIPO_FIELDS.Altro;
        // Striscia: soltanto titolo + secondo campo principale della tipologia.
        // Per Rivista e Altro, dove il creatore è facoltativo, si usa comunque autore se presente.
        const secondaryField = detailMode
            ? null
            : (fields.find(field => field.key !== 'titolo' && field.required) ||
               fields.find(field => field.key === 'autore'));
        const values = detailMode
            ? fields.filter(field => field.key !== 'numeri' && field.key !== 'titolo')
                .map(field => {
                    let value = item[field.key];
                    if(value === null || value === undefined || value === '') return null;
                    if(field.key === 'anno' && item.ac) value += ' a.C.';
                    if(Array.isArray(value)) value = value.join(', ');
                    else if(typeof value === 'object') value = JSON.stringify(value);
                    return { label:field.label, value:String(value) };
                }).filter(Boolean)
            : (secondaryField && item[secondaryField.key] !== null &&
               item[secondaryField.key] !== undefined && item[secondaryField.key] !== ''
                ? [{ label:secondaryField.label, value:String(item[secondaryField.key]) }]
                : []);

        const titleLine = document.createElement('div');
        titleLine.className = detailMode ? 'detail-card-heading' : 'strip-title';
        const titleText = document.createElement('span');
        titleText.className = 'row-title-text';
        titleText.textContent = title;
        titleLine.appendChild(titleText);

        if(detailMode){
            const type = document.createElement('span');
            type.className = 'detail-type';
            type.textContent = item.tipologia || 'Altro';
            titleLine.appendChild(type);
        }

        const fieldsWrap = document.createElement('div');
        fieldsWrap.className = detailMode ? 'catalog-detail-fields' : 'strip-fields';
        const allValues = detailMode
            ? [{label:'ID',value:String(item.ID || '—')}, ...values]
            : values;

        allValues.forEach(field => {
            const cell = document.createElement('div');
            cell.className = detailMode ? 'detail-field' : 'strip-field';
            const label = document.createElement('span');
            label.className = 'catalog-field-label';
            label.textContent = field.label;
            const value = document.createElement('span');
            value.className = 'catalog-field-value';
            value.textContent = field.value;
            cell.append(label,value);
            fieldsWrap.appendChild(cell);
        });

        if(icon){
            const iconHolder = document.createElement('span');
            iconHolder.innerHTML = icon;
            row.appendChild(iconHolder.firstElementChild);
        }
        row.append(titleLine,fieldsWrap);
        const selection = document.createElement('span');
        selection.className = 'selection-checkbox';
        row.appendChild(selection);
    }

    row.addEventListener('touchstart', ()=>{
        longPressTimer = setTimeout(()=>{ if(!selectionMode){ enterSelectionMode(); toggleSelection(item.ID); } }, 500);
    });
    row.addEventListener('touchend', ()=> clearTimeout(longPressTimer));
    row.addEventListener('touchmove', ()=> clearTimeout(longPressTimer));
    row.onclick = (e)=>{
        e.stopPropagation();
        if(selectionMode){ toggleSelection(item.ID); }
        else if(!detailMode){ showDetail(item); }
    };
    return row;
}

// ─── DETTAGLI ─────────────────────────────────────────────────
function showDetail(item){
    currentItem=item;
    const fields=TIPO_FIELDS[item.tipologia]||TIPO_FIELDS.Altro;
    let html=`<div class="detail-row"><strong>ID:</strong><span>${item.ID}</span></div>`;
    fields.forEach(f=>{
        if(f.key==='numeri') return;
        let v=item[f.key]||'';
        if(f.key==='anno'&&item.ac) v+=' a.C.';
        if(v||f.required) html+=`<div class="detail-row"><strong>${f.label}:</strong><span>${v}</span></div>`;
    });
    document.getElementById('detailInfo').innerHTML=html;
    openModal('detailModal');
}
function deleteCurrentItem(){
    if(!currentItem) return;
    if(confirm('Eliminare questo elemento?')){ catalog=catalog.filter(i=>i.ID!==currentItem.ID); saveData(); refreshTable(); closeModal('detailModal'); }
}
function editCurrentItem(){ editingItem=currentItem; closeModal('detailModal'); openAddModal(); }

// ─── FORM DINAMICA ────────────────────────────────────────────
function rebuildForm(){
    const tipo=document.getElementById('inputTipologia').value;
    const fields=TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    const container=document.getElementById('dynamicFields');
    container.innerHTML='';

    // Pulsante scansiona barcode (solo per Libro)
    if(tipo==='Libro'){
        container.innerHTML+=`<button type="button" class="scan-trigger-btn" onclick="openScanner()">📷 Scansiona barcode ISBN</button>
        <div id="bookFetchStatus" style="font-size:11.5px;color:var(--text-secondary);margin:-6px 0 10px;text-align:center;min-height:16px"></div>`;
    }

    let optOpen=false;
    fields.forEach(f=>{
        if(!f.required&&!optOpen){
            optOpen=true;
            container.innerHTML+=`<div class="optional-section"><div class="section-label">Campi opzionali</div>`;
        }
        if(f.type==='anno'){
            container.innerHTML+=`<div class="fg"><label>${f.label}</label>
                <input type="text" id="field_anno" inputmode="numeric" maxlength="10" value="${editingItem?editingItem.anno||'':''}"></div>
                <div class="fg"><div class="checkbox-row">
                <input type="checkbox" id="field_ac" ${editingItem&&editingItem.ac?'checked':''}><label for="field_ac" style="margin:0">a.C.</label></div></div>`;
            return;
        }
        if(f.type==='numeri'){
            if(editingItem) return;
            container.innerHTML+=`<div class="fg"><label>${f.label}</label>
                <input type="text" id="field_numeri" placeholder="Es. 1-15,17-19" value="">
                <div class="hint" style="white-space:pre-line">${f.hint}</div>
                <div class="hint" id="numeri_count" style="color:var(--accent);margin-top:4px"></div>
            </div>`;
            return;
        }
        let inp='';
        if(f.type==='numero') inp=`<input type="text" id="field_${f.key}" inputmode="numeric" value="${editingItem?editingItem[f.key]||'':''}">`;
        else if(f.type==='select') inp=`<select id="field_${f.key}">${(f.options||[]).map(o=>`<option${editingItem&&editingItem[f.key]===o?' selected':''}>${o}</option>`).join('')}</select>`;
        else if(f.type==='textarea') inp=`<textarea id="field_${f.key}">${editingItem?editingItem[f.key]||'':''}</textarea>`;
        else inp=`<input type="text" id="field_${f.key}" value="${editingItem?(editingItem[f.key]||'').replace(/"/g,'&quot;'):''}" ${f.required?'required':''}>`;
        const fetchBtn = (f.key==='isbn' && tipo==='Libro') ?
            `<button type="button" class="isbn-fetch-btn" onclick="fetchByIsbnField()" title="Cerca info libro">🔍 Cerca</button>` : '';
        container.innerHTML+=`<div class="fg"><label>${f.label}${f.required?' *':''}${fetchBtn}</label>${inp}${f.hint&&f.type!=='numeri'?`<div class="hint">${f.hint}</div>`:''}</div>`;
    });
    if(optOpen) container.innerHTML+='</div>';

    const annoEl=document.getElementById('field_anno');
    if(annoEl) annoEl.oninput=function(){ this.value=this.value.replace(/[^0-9?~]/g,''); };
    fields.filter(f=>f.type==='numero').forEach(f=>{
        const el=document.getElementById('field_'+f.key);
        if(el) el.oninput=function(){ this.value=this.value.replace(/[^0-9]/g,''); };
    });
    const numeriEl = document.getElementById('field_numeri');
    if(numeriEl){
        const updateCount = ()=>{
            const v = numeriEl.value.trim();
            const cEl = document.getElementById('numeri_count');
            if(!v){ cEl.textContent=''; numeriEl.classList.remove('input-error'); return; }
            if(validateNumeri(v)){
                numeriEl.classList.remove('input-error');
                const n = countNumeri(v);
                cEl.style.color='var(--accent)';
                cEl.textContent = `✅ Verranno creati ${n} albi`;
            } else {
                numeriEl.classList.add('input-error');
                cEl.style.color='var(--danger)';
                cEl.textContent = '⚠ formato non valido';
            }
        };
        numeriEl.oninput = updateCount;
        updateCount();
    }

    // Autocomplete dai dati esistenti
    attachAllAutocompletes();
}
function openAddModal(){
    document.getElementById('modalTitle').textContent=editingItem?'Modifica elemento':'Aggiungi elemento';
    document.getElementById('inputTipologia').value=editingItem?editingItem.tipologia||'Libro':'Libro';
    rebuildForm();
    openModal('editModal');
}
document.getElementById('editForm').onsubmit=function(e){
    e.preventDefault();
    const tipo=document.getElementById('inputTipologia').value;
    const fields=TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    const titoloEl=document.getElementById('field_titolo');
    if(!titoloEl||!titoloEl.value.trim()){ alert('Il titolo non può essere vuoto.'); return; }
    const annoEl=document.getElementById('field_anno');
    if(annoEl&&annoEl.value.trim()&&!/^[0-9?~]*$/.test(annoEl.value.trim())){ alert('Anno non valido.'); return; }
    if(annoEl&&annoEl.value.trim()==='666') openModal('easterEggModal');

    const numeriEl = document.getElementById('field_numeri');
    const numeriValue = numeriEl ? numeriEl.value.trim() : '';
    if((tipo==='Fumetto'||tipo==='Rivista') && !editingItem && numeriValue && !validateNumeri(numeriValue)){
        alert('Formato numeri batch non valido.\nUsa: 1-15,17-19'); return;
    }

    const isBatch = (tipo==='Fumetto'||tipo==='Rivista') && numeriValue && !editingItem;
    if(isBatch){
        const numeriList = parseNumeriString(numeriValue);
        const titoloSerie = titoloEl.value.trim();
        const baseAnno = annoEl ? annoEl.value.trim() : '';
        const baseAc = document.getElementById('field_ac')?.checked || false;
        const baseData = { tipologia:tipo };
        fields.forEach(f=>{
            if(['titolo','numeri','numero','titoloAlbo','anno'].includes(f.key)) return;
            const el=document.getElementById('field_'+f.key);
            if(el) baseData[f.key]=el.value.trim();
        });
        numeriList.forEach(num => {
            catalog.push({ ID:generateID(), ...baseData, titolo:titoloSerie, numero:num, titoloAlbo:'', anno:baseAnno, ac:baseAc });
        });
        alert(`Creati ${numeriList.length} albi per "${titoloSerie}".`);
    } else {
        const item={ ID:editingItem?editingItem.ID:generateID(), tipologia:tipo };
        fields.forEach(f=>{
            if(f.key==='anno'||f.key==='numeri') return;
            const el=document.getElementById('field_'+f.key);
            if(el) item[f.key]=el.value.trim();
        });
        if(annoEl) item.anno=annoEl.value.trim();
        const acEl=document.getElementById('field_ac');
        item.ac=acEl?acEl.checked:false;
        if(editingItem){ const idx=catalog.findIndex(i=>i.ID===editingItem.ID); if(idx!==-1) catalog[idx]=item; editingItem=null; }
        else catalog.push(item);
    }
    saveData(); refreshTable(); closeModal('editModal');
};

// ─── IMPOSTAZIONI ─────────────────────────────────────────────
function openSettingsModal(){ window.location.href = 'settings.html'; }
function updateSettingsUI(){
    if(!document.getElementById('orderField')) return;
    setTheme(settings.theme === 'dark' ? 'dark' : 'light');
    document.getElementById('orderField').value=settings.orderField;
    document.getElementById('orderType').value=settings.orderType;
    document.getElementById('colorizeSwitch').checked=settings.colorize;
    document.getElementById('typeIconSwitch').checked=settings.showTypeIcon !== false;
    document.getElementById('viewModeSelect').value=settings.viewMode || 'strip';
    document.getElementById('groupSwitch').checked=settings.groupBy;
}
function applySettings(){
    settings.orderField=document.getElementById('orderField').value;
    settings.orderType=document.getElementById('orderType').value;
    settings.colorize=document.getElementById('colorizeSwitch').checked;
    settings.showTypeIcon=document.getElementById('typeIconSwitch').checked;
    settings.viewMode=document.getElementById('viewModeSelect').value;
    settings.groupBy=document.getElementById('groupSwitch').checked;
    saveSettings(); refreshTable(); switchPage('catalog');
}

// ─── FILTRO ───────────────────────────────────────────────────
function openFilterModal(){ document.getElementById('filterValue').value=''; openModal('filterModal'); }
function applyFilter(){
    const crit=document.getElementById('filterCriteria').value;
    const val=document.getElementById('filterValue').value.trim().toLowerCase();
    if(val){
        const key=crit==='ID'?'ID':crit.toLowerCase();
        refreshTable(sortCatalog(catalog.filter(i=>(i[key]||'').toString().toLowerCase().includes(val))));
        filterActive=true;
    } else { refreshTable(); filterActive=false; }
    closeModal('filterModal');
}
function resetFilter(){ refreshTable(); filterActive=false; }

// ─── COPIA ────────────────────────────────────────────────────
function copyCatalog(){
    let t='';
    sortCatalog(catalog).forEach(i=>{ t+=[i.titolo||'',i.autore||'',(i.anno||'')+(i.ac?' a.C.':''),i.casa||'',i.tipologia||'',i.ID].join('\t')+'\n'; });
    navigator.clipboard.writeText(t).then(()=>alert('Catalogo copiato!')).catch(e=>alert('Errore: '+e));
}

function downloadTXT(){
    if(!catalog.length){ alert('Catalogo vuoto.'); return; }

    const labelMap = {
        tipologia:'Tipologia', titolo:'Titolo', autore:'Autore / Artista',
        anno:'Anno', casa:'Editore / Etichetta', genere:'Genere', lingua:'Lingua',
        pagine:'Pagine', isbn:'ISBN', numero:'N°', titoloAlbo:'Titolo albo',
        tracks:'Tracce', durata:'Durata', attori:'Attori', stato:'Stato', note:'Note'
    };

    const nome = 'TUBUK';
    const data  = new Date().toLocaleDateString('it-IT',{day:'2-digit',month:'long',year:'numeric'});
    const LINE  = '═'.repeat(60);
    const line  = '─'.repeat(60);

    let txt = `${LINE}\n`;
    txt += `  ${nome}\n`;
    txt += `  Esportato il ${data} — ${catalog.length} element${catalog.length===1?'o':'i'}\n`;
    txt += `${LINE}\n\n`;

    // Raggruppa per tipologia
    const gruppi = {};
    sortCatalog(catalog).forEach(item => {
        const t = item.tipologia || 'Altro';
        if(!gruppi[t]) gruppi[t] = [];
        gruppi[t].push(item);
    });

    const tipoOrder = ['Libro','Fumetto','Rivista','Film','Serie TV','Musica','Videogioco','Altro'];
    const tipiSorted = [...new Set([...tipoOrder, ...Object.keys(gruppi)])].filter(t => gruppi[t]);

    tipiSorted.forEach(tipo => {
        const items = gruppi[tipo];
        txt += `${LINE}\n`;
        txt += `  ▶ ${tipo.toUpperCase()}  (${items.length})\n`;
        txt += `${LINE}\n\n`;

        items.forEach((item, idx) => {
            const fields = TIPO_FIELDS[item.tipologia] || TIPO_FIELDS.Altro;
            const titolo = item.titolo || '(senza titolo)';
            const num    = String(idx+1).padStart(3,' ');

            txt += `${num}. ${titolo}\n`;

            // Stampa ogni campo non vuoto (escludi titolo già stampato e numeri/ID)
            fields.forEach(f => {
                if(f.key==='titolo'||f.key==='numeri') return;
                const val = (item[f.key]||'').toString().trim();
                if(!val) return;
                const label = (labelMap[f.key]||f.label).padEnd(20,' ');
                // Anno con eventuale a.C.
                const display = (f.key==='anno' && item.ac) ? val+' a.C.' : val;
                txt += `     ${label} ${display}\n`;
            });

            txt += '\n';
        });
    });

    txt += `${LINE}\n`;
    txt += `  Fine catalogo\n`;
    txt += `${LINE}\n`;

    const blob = new Blob([txt], { type:'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'cataloghoo.txt';
    a.click();
    URL.revokeObjectURL(a.href);
}


function exportJSON(){
    if(!catalog.length){ alert('Catalogo vuoto.'); return; }
    try {
        const payload = { format:'cataloghoo', version:1, exportedAt:new Date().toISOString(), catalog };
        const blob = new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download='cataloghoo.json';
        a.click();
        URL.revokeObjectURL(a.href);
    } catch(e){ alert('Errore durante l’esportazione: '+e.message); }
}
function importJSON(event){
    const file=event.target.files[0]; if(!file) return;
    const reader=new FileReader();
    reader.onload=e=>{
        try {
            const data=JSON.parse(e.target.result);
            const items=Array.isArray(data) ? data : data.catalog;
            if(!Array.isArray(items)) throw new Error('Struttura JSON non riconosciuta.');
            if(!items.every(item=>item && typeof item==='object' && !Array.isArray(item))) throw new Error('Il catalogo contiene elementi non validi.');
            if(!confirm(`Importare ${items.length} elementi? Il catalogo attuale verrà sostituito.`)) return;
            catalog=items;
            saveData(); refreshTable();
            alert('Catalogo importato correttamente!');
        } catch(err){ alert('File JSON non valido: '+err.message); }
        finally { event.target.value=''; }
    };
    reader.readAsText(file);
}

// ─── SELEZIONE MULTIPLA// ─── SELEZIONE MULTIPLA ───────────────────────────────────────
function enterSelectionMode(){
    selectionMode=true;
    document.getElementById('catalogContainer').classList.add('selection-mode');
    document.getElementById('selectionBar').classList.add('active');
    updateSelectionUI();
}
function exitSelectionMode(){
    selectionMode=false; selectedItems.clear();
    document.getElementById('catalogContainer').classList.remove('selection-mode');
    document.getElementById('selectionBar').classList.remove('active');
    refreshTable();
}
function toggleSelection(itemId){
    selectedItems.has(itemId) ? selectedItems.delete(itemId) : selectedItems.add(itemId);
    updateSelectionUI(); refreshTable();
}
function selectAll(){ catalog.forEach(i=>selectedItems.add(i.ID)); updateSelectionUI(); refreshTable(); }
function deselectAll(){ exitSelectionMode(); }
function deleteSelected(){
    if(selectedItems.size===0){ alert('Nessun elemento selezionato.'); return; }
    if(confirm(`Eliminare ${selectedItems.size} elementi selezionati?`)){
        catalog=catalog.filter(i=>!selectedItems.has(i.ID));
        saveData(); exitSelectionMode();
    }
}
function updateSelectionUI(){
    document.getElementById('selectionCount').textContent = `${selectedItems.size} selezionat${selectedItems.size===1?'o':'i'}`;
}
window.addEventListener('keydown', e=>{ if(e.key==='Escape'&&selectionMode) exitSelectionMode(); });

// ═══════════════════════════════════════════════════════════════
// ─── OPEN TUBUK ──────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════

function ocHandleDrop(e){
    e.preventDefault();
    document.getElementById('uploadArea').classList.remove('drag-over');
    const files = e.dataTransfer.files;
    if(files.length) ocLoadFile(files[0]);
}
function ocHandleFile(e){
    if(e.target.files.length) ocLoadFile(e.target.files[0]);
    e.target.value='';
}
function ocLoadFile(file){
    if(!file.name.toLowerCase().endsWith('.json')){ alert('File non valido. Seleziona un file .json'); return; }
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const data=JSON.parse(ev.target.result);
            const items=Array.isArray(data) ? data : data.catalog;
            if(!Array.isArray(items) || !items.every(item=>item && typeof item==='object' && !Array.isArray(item))) {
                throw new Error('Struttura JSON non riconosciuta.');
            }
            ocCatalog=items;
            ocCatalogOwner='';
            ocDisplayCatalog();
        } catch(e){ alert('File JSON non valido: '+e.message); }
    };
    reader.readAsText(file);
}
function ocDisplayCatalog(){
    document.getElementById('uploadArea').style.display='none';
    document.getElementById('ocStats').style.display='flex';
    document.getElementById('ocPdfBtn').disabled=false;
    document.getElementById('ocStatTotal').textContent=ocCatalog.length;
    document.getElementById('ocStatTypes').textContent=new Set(ocCatalog.map(i=>i.tipologia)).size;
    document.getElementById('ocStatOwner').textContent=ocCatalogOwner||'';

    const container=document.getElementById('ocCatalogContainer');
    container.innerHTML='';
    ocCatalog.forEach(item=>{
        const row=document.createElement('div');
        row.className='catalog-row tipo-'+(item.tipologia||'altro').toLowerCase();
        const anno=(item.anno||'')+(item.ac?' a.C.':'');
        row.innerHTML=`<div>${getDisplayTitolo(item)}</div><div>${item.autore||''}</div><div>${anno}</div><div>${item.casa||''}</div><div>${item.tipologia||''}</div>`;
        row.onclick=()=>ocShowDetail(item);
        container.appendChild(row);
    });
}
function ocShowDetail(item){
    const fields = TIPO_FIELDS[item.tipologia]||TIPO_FIELDS.Altro;
    let html=`<div class="detail-row"><strong>ID:</strong><span>${item.ID}</span></div>`;
    fields.forEach(f=>{
        let v=item[f.key]||'';
        if(f.key==='anno'&&item.ac) v+=' a.C.';
        if(v) html+=`<div class="detail-row"><strong>${f.label}:</strong><span>${v}</span></div>`;
    });
    document.getElementById('ocDetailInfo').innerHTML=html;
    openModal('ocDetailModal');
}
// ─── AUTOCOMPLETE ─────────────────────────────────────────────
// Campi dove l'autocomplete non ha senso
const AC_SKIP = new Set(['isbn','pagine','anno','numero','numeri','tracks','durata','note','ac']);

function getCatalogValues(key){
    const seen = new Set();
    catalog.forEach(item => {
        const v = (item[key]||'').trim();
        if(!v) return;
        // alcuni campi hanno valori multipli separati da virgola (autori, genere…)
        v.split(',').map(s=>s.trim()).filter(Boolean).forEach(s => seen.add(s));
    });
    return [...seen].sort((a,b)=>a.localeCompare(b,'it'));
}

function attachAutocomplete(input, key){
    if(AC_SKIP.has(key)) return;

    // Wrappa l'input in .ac-wrap se non già wrappato
    const parent = input.parentElement;
    if(!parent.classList.contains('ac-wrap')){
        const wrap = document.createElement('div');
        wrap.className = 'ac-wrap';
        parent.insertBefore(wrap, input);
        wrap.appendChild(input);
    }

    let dropdown = null;
    let activeIdx = -1;

    function closeDropdown(){
        if(dropdown){ dropdown.remove(); dropdown=null; activeIdx=-1; }
    }

    function buildDropdown(matches, query){
        closeDropdown();
        if(!matches.length) return;
        dropdown = document.createElement('div');
        dropdown.className = 'ac-dropdown';
        matches.forEach((val, i) => {
            const item = document.createElement('div');
            item.className = 'ac-item';
            // evidenzia la parte digitata
            const idx = val.toLowerCase().indexOf(query.toLowerCase());
            if(idx !== -1){
                item.innerHTML = escHtml(val.slice(0,idx)) +
                    '<em>' + escHtml(val.slice(idx, idx+query.length)) + '</em>' +
                    escHtml(val.slice(idx+query.length));
            } else {
                item.textContent = val;
            }
            item.addEventListener('mousedown', e=>{
                e.preventDefault();
                input.value = val;
                closeDropdown();
                input.dispatchEvent(new Event('input'));
            });
            dropdown.appendChild(item);
        });
        input.parentElement.appendChild(dropdown);
    }

    function updateActive(newIdx){
        if(!dropdown) return;
        const items = dropdown.querySelectorAll('.ac-item');
        if(activeIdx>=0 && items[activeIdx]) items[activeIdx].classList.remove('active');
        activeIdx = Math.max(-1, Math.min(items.length-1, newIdx));
        if(activeIdx>=0 && items[activeIdx]){
            items[activeIdx].classList.add('active');
            items[activeIdx].scrollIntoView({block:'nearest'});
        }
    }

    input.addEventListener('input', ()=>{
        const q = input.value.trim();
        if(!q){ closeDropdown(); return; }
        const all = getCatalogValues(key);
        const matches = all.filter(v => v.toLowerCase().includes(q.toLowerCase()) && v.toLowerCase() !== q.toLowerCase());
        buildDropdown(matches.slice(0,10), q);
        activeIdx = -1;
    });

    input.addEventListener('keydown', e=>{
        if(!dropdown) return;
        const items = dropdown.querySelectorAll('.ac-item');
        if(e.key==='ArrowDown'){ e.preventDefault(); updateActive(activeIdx+1); }
        else if(e.key==='ArrowUp'){ e.preventDefault(); updateActive(activeIdx-1); }
        else if(e.key==='Enter' && activeIdx>=0){
            e.preventDefault();
            input.value = items[activeIdx].textContent;
            closeDropdown();
        } else if(e.key==='Escape'){ closeDropdown(); }
    });

    input.addEventListener('blur', ()=> setTimeout(closeDropdown, 150));
}

function escHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function attachAllAutocompletes(){
    const tipo = document.getElementById('inputTipologia').value;
    const fields = TIPO_FIELDS[tipo]||TIPO_FIELDS.Altro;
    fields.forEach(f=>{
        if(AC_SKIP.has(f.key)) return;
        if(f.type==='select'||f.type==='textarea'||f.type==='numeri') return;
        const el = document.getElementById('field_'+f.key);
        if(el) attachAutocomplete(el, f.key);
    });
}

// ─── BARCODE SCANNER + OPEN LIBRARY ──────────────────────────
let html5QrScanner = null;

function openScanner(){
    openModal('scannerModal');
    document.getElementById('scannerStatus').textContent = 'Avvio fotocamera…';
    document.getElementById('scannerStatus').className = 'scanner-status';

    // Breve ritardo per assicurarsi che il modal sia visibile prima dell'init
    setTimeout(()=>{
        html5QrScanner = new Html5Qrcode('scannerReader');
        const config = { fps:10, qrbox:{width:240, height:100}, formatsToSupport:[
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
        ]};
        html5QrScanner.start(
            { facingMode:'environment' },
            config,
            (decodedText)=>{ onBarcodeScanned(decodedText); },
            ()=>{}
        ).then(()=>{
            document.getElementById('scannerStatus').textContent = '📷 Punta il barcode del libro…';
        }).catch(err=>{
            document.getElementById('scannerStatus').textContent = '⚠ Impossibile accedere alla fotocamera.';
            document.getElementById('scannerStatus').className = 'scanner-status err';
            console.error(err);
        });
    }, 200);
}

function closeScanner(){
    if(html5QrScanner){
        html5QrScanner.stop().catch(()=>{}).finally(()=>{
            html5QrScanner.clear();
            html5QrScanner = null;
        });
    }
    closeModal('scannerModal');
}

function onBarcodeScanned(raw){
    // Estrai ISBN (EAN-13 che inizia per 978/979, o altri formati)
    let isbn = raw.replace(/[^0-9X]/gi,'');
    if(isbn.length < 8){ return; } // troppo corto, ignora

    setBookFetchStatus('<span class="book-fetch-spinner"></span> ISBN rilevato: '+isbn+' — recupero info…');
    closeScanner();
    fetchBookByISBN(isbn);
}

function fetchByIsbnField(){
    const isbnEl = document.getElementById('field_isbn');
    if(!isbnEl) return;
    const isbn = isbnEl.value.trim().replace(/[^0-9X]/gi,'');
    if(!isbn){ alert('Inserisci prima un ISBN.'); return; }
    setBookFetchStatus('<span class="book-fetch-spinner"></span> Ricerca in corso…');
    fetchBookByISBN(isbn);
}

function setBookFetchStatus(html){
    const el = document.getElementById('bookFetchStatus');
    if(el) el.innerHTML = html;
}

async function fetchBookByISBN(isbn){
    try {
        // Prova prima l'endpoint /api/books (dati ricchi)
        const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`;
        const res = await fetch(url);
        if(!res.ok) throw new Error('HTTP '+res.status);
        const json = await res.json();
        const key = `ISBN:${isbn}`;
        if(json[key]){
            fillFormFromBook(json[key], isbn);
            setBookFetchStatus('✅ Dati trovati e compilati automaticamente.');
        } else {
            // Fallback: endpoint /search.json
            const res2 = await fetch(`https://openlibrary.org/search.json?isbn=${isbn}&fields=title,author_name,first_publish_year,publisher,number_of_pages_median,language,subject&limit=1`);
            const j2 = await res2.json();
            if(j2.docs && j2.docs.length){
                fillFormFromSearch(j2.docs[0], isbn);
                setBookFetchStatus('✅ Dati trovati e compilati automaticamente.');
            } else {
                setBookFetchStatus('⚠ Nessun libro trovato per questo ISBN.');
            }
        }
    } catch(e){
        console.error(e);
        setBookFetchStatus('⚠ Errore durante la ricerca: '+e.message);
    }
}

function fillFormFromBook(data, isbn){
    // titolo
    setField('field_titolo', data.title||'');
    // autori
    if(data.authors && data.authors.length){
        const autori = data.authors.map(a=>a.name).join(', ');
        setField('field_autore', autori);
    }
    // anno
    if(data.publish_date){
        const m = (data.publish_date+'').match(/\d{4}/);
        if(m) setField('field_anno', m[0]);
    }
    // casa editrice
    if(data.publishers && data.publishers.length){
        setField('field_casa', data.publishers.map(p=>p.name||p).join(', '));
    }
    // pagine
    if(data.number_of_pages) setField('field_pagine', String(data.number_of_pages));
    // lingua
    if(data.languages && data.languages.length){
        const langMap = {ita:'Italiano',eng:'Inglese',fra:'Francese',deu:'Tedesco',spa:'Spagnolo',por:'Portoghese'};
        const langKey = (data.languages[0].key||'').replace('/languages/','');
        setField('field_lingua', langMap[langKey]||langKey);
    }
    // genere/soggetti
    if(data.subjects && data.subjects.length){
        const genere = data.subjects.slice(0,3).map(s=>s.name||s).join(', ');
        setField('field_genere', genere);
    }
    // isbn
    setField('field_isbn', isbn);
}

function fillFormFromSearch(doc, isbn){
    setField('field_titolo', doc.title||'');
    if(doc.author_name && doc.author_name.length) setField('field_autore', doc.author_name.join(', '));
    if(doc.first_publish_year) setField('field_anno', String(doc.first_publish_year));
    if(doc.publisher && doc.publisher.length) setField('field_casa', doc.publisher[0]);
    if(doc.number_of_pages_median) setField('field_pagine', String(doc.number_of_pages_median));
    if(doc.language && doc.language.length){
        const langMap = {ita:'Italiano',eng:'Inglese',fra:'Francese',deu:'Tedesco',spa:'Spagnolo'};
        setField('field_lingua', langMap[doc.language[0]]||doc.language[0]);
    }
    setField('field_isbn', isbn);
}

function setField(id, value){
    const el = document.getElementById(id);
    if(el && value) el.value = value;
}

// ─── INIT ─────────────────────────────────────────────────────
loadData();
if(new URLSearchParams(window.location.search).get('open')==='1') switchPage('open');
