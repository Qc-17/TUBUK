/* Cataloghoo PDF utilities
 * Separated from index.html. Requires jsPDF and the app globals declared by index.html.
 */

// Colori RGB per PDF (scuro su bianco)
const PDF_COLORS = {
    Libro:[13,13,13],Fumetto:[204,76,76],Rivista:[25,102,25],
    CD:[38,38,115],DVD:[115,115,38],Videocassetta:[38,115,115],
    Musicassetta:[115,38,115],Altro:[64,64,64]
};

// Colonne griglia PDF: { key, label }
// Raccoglie l'unione di tutti i campi usati nel catalogo
function buildPdfColumns(items) {
    // Ordine fisso delle colonne principali
    const ORDER = ['titolo','autore','anno','casa','tipologia','genere','lingua','pagine','isbn',
                   'numero','titoloAlbo','tracks','durata','attori','stato','note'];
    const seen = new Set();
    items.forEach(item => {
        const fs = TIPO_FIELDS[item.tipologia] || TIPO_FIELDS.Altro;
        fs.forEach(f => { if(f.key !== 'numeri') seen.add(f.key); });
    });
    seen.add('tipologia');
    // Costruisci label map
    const labelMap = { tipologia:'Tipologia', titolo:'Titolo', autore:'Autore / Artista',
        anno:'Anno', casa:'Editore / Etichetta', genere:'Genere', lingua:'Lingua',
        pagine:'Pagine', isbn:'ISBN', numero:'N°', titoloAlbo:'Titolo albo',
        tracks:'Tracce', durata:'Durata', attori:'Attori', stato:'Stato', note:'Note' };
    return ORDER.filter(k => seen.has(k)).map(k => ({ key:k, label: labelMap[k]||k }));
}


// ─── PDF A GRIGLIA ────────────────────────────────────────────
// colonne = proprietà, righe = elementi
function buildGridPDF(items, title, colorize) {
    if(!window.jspdf || !window.jspdf.jsPDF){ alert('Libreria PDF non caricata. Ricarica la pagina.'); return; }
    const {jsPDF} = window.jspdf;

    const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
    const pw = doc.internal.pageSize.width;
    const ph = doc.internal.pageSize.height;

    // ── Intestazione documento
    doc.setFontSize(16);
    doc.setTextColor(30,30,30);
    doc.text(title, pw/2, 14, {align:'center'});
    doc.setFontSize(8);
    doc.setTextColor(120,120,120);
    doc.text(`${userProfile.username||'Utente'}  ·  ${items.length} elementi  ·  ${new Date().toLocaleDateString('it-IT')}`, pw/2, 20, {align:'center'});

    // ── Calcola colonne basate sui dati reali
    const cols = buildPdfColumns(items);

    // ── Intestazione tabella
    const HEAD_H = 8;
    const ROW_H  = 7;
    const MARGIN = 10;
    const tableW = pw - MARGIN*2;
    const startY = 25;

    // Larghezze colonne (in mm) — proporzionali
    const colWidths = {
        titolo:    tableW * 0.18,
        autore:    tableW * 0.13,
        anno:      tableW * 0.055,
        casa:      tableW * 0.10,
        tipologia: tableW * 0.08,
        genere:    tableW * 0.08,
        lingua:    tableW * 0.06,
        pagine:    tableW * 0.045,
        isbn:      tableW * 0.07,
        numero:    tableW * 0.04,
        titoloAlbo:tableW * 0.10,
        tracks:    tableW * 0.04,
        durata:    tableW * 0.045,
        attori:    tableW * 0.09,
        stato:     tableW * 0.055,
        note:      tableW * 0.09,
    };

    // Calcola larghezze effettive per le colonne presenti e normalizzale
    let totalW = 0;
    const widths = cols.map(c => { const w = colWidths[c.key] || tableW*0.07; totalW += w; return w; });
    const scale = tableW / totalW;
    const finalWidths = widths.map(w => w * scale);

    let y = startY;

    // ── Riga intestazione
    doc.setFillColor(37,99,235); // accent blue
    doc.rect(MARGIN, y, tableW, HEAD_H, 'F');
    doc.setTextColor(255,255,255);
    doc.setFontSize(6.5);
    doc.setFont('helvetica','bold');
    let x = MARGIN;
    cols.forEach((col, i) => {
        const w = finalWidths[i];
        const txt = doc.splitTextToSize(col.label, w - 2);
        doc.text(txt[0], x + 1.5, y + 5.2);
        x += w;
    });

    y += HEAD_H;

    // ── Righe dati
    doc.setFontSize(6);
    doc.setFont('helvetica','normal');

    items.forEach((item, idx) => {
        if(y + ROW_H > ph - 10){
            doc.addPage();
            y = 15;
            // ripeti header
            doc.setFillColor(37,99,235);
            doc.rect(MARGIN, y, tableW, HEAD_H, 'F');
            doc.setTextColor(255,255,255);
            doc.setFontSize(6.5);
            doc.setFont('helvetica','bold');
            let hx = MARGIN;
            cols.forEach((col, i) => {
                doc.text(col.label, hx + 1.5, y + 5.2);
                hx += finalWidths[i];
            });
            y += HEAD_H;
            doc.setFontSize(6);
            doc.setFont('helvetica','normal');
        }

        // Colore riga
        let bgR=255, bgG=255, bgB=255, fgR=30, fgG=30, fgB=30;
        if(colorize && item.tipologia && PDF_COLORS[item.tipologia]){
            [bgR,bgG,bgB] = PDF_COLORS[item.tipologia];
            fgR=255; fgG=255; fgB=255;
        } else {
            // righe alternate chiaro/leggermente grigio
            if(idx % 2 === 0){ bgR=248; bgG=248; bgB=248; }
        }
        doc.setFillColor(bgR, bgG, bgB);
        doc.rect(MARGIN, y, tableW, ROW_H, 'F');

        // Linea separatore
        doc.setDrawColor(220,220,220);
        doc.line(MARGIN, y + ROW_H, MARGIN + tableW, y + ROW_H);

        doc.setTextColor(fgR, fgG, fgB);

        let rx = MARGIN;
        cols.forEach((col, i) => {
            const w = finalWidths[i];
            let val = '';
            if(col.key === 'titolo') {
                val = getDisplayTitolo(item);
            } else if(col.key === 'anno') {
                val = (item.anno||'') + (item.ac?' a.C.':'');
            } else {
                val = String(item[col.key]||'');
            }
            // Tronca il testo se troppo lungo
            const maxChars = Math.floor(w / 1.6);
            if(val.length > maxChars) val = val.substring(0, maxChars-1) + '…';
            doc.text(val, rx + 1.5, y + 4.6);
            rx += w;
        });

        // Separatori colonne verticali (sottili)
        doc.setDrawColor(200,200,200);
        let lx = MARGIN;
        finalWidths.forEach(w => {
            lx += w;
            doc.line(lx, y, lx, y + ROW_H);
        });

        y += ROW_H;
    });

    // Bordo esterno tabella
    doc.setDrawColor(37,99,235);
    doc.rect(MARGIN, startY, tableW, y - startY, 'S');

    // Numeri pagina
    const totalPages = doc.getNumberOfPages();
    for(let i=1; i<=totalPages; i++){
        doc.setPage(i);
        doc.setFontSize(7);
        doc.setTextColor(150);
        doc.text(`${i} / ${totalPages}`, pw/2, ph-5, {align:'center'});
    }

    return doc;
}

function downloadPDF(){
    if(!catalog.length){ alert('Catalogo vuoto.'); return; }
    try {
        const items = sortCatalog(catalog);
        const doc = buildGridPDF(items, 'CATALOGHOO', settings.colorize);
        if(doc) doc.save('cataloghoo.pdf');
    } catch(err){ alert('Errore PDF:\n'+err.message); }
}

function downloadOpenPDF(){
    if(!ocCatalog.length){ alert('Catalogo vuoto'); return; }
    try {
        const items = ocCatalog.slice().sort((a,b)=>(a.titolo||'').localeCompare(b.titolo||''));
        const doc = buildGridPDF(items, 'CATALOGHOO — Open', true);
        if(doc) doc.save('cataloghoo-open.pdf');
    } catch(e){ alert('Errore: '+e.message); }
}
