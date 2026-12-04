/* TUBUK · PDF engine
 * Layout A4 verticale, schede complete e impaginazione automatica.
 * Richiede jsPDF.
 */

const PDF_TYPE_COLORS = {
  Libro:[13,13,13], Fumetto:[204,76,76], Rivista:[25,102,25],
  CD:[38,38,115], DVD:[115,115,38], Videocassetta:[38,115,115],
  Musicassetta:[115,38,115], Altro:[64,64,64]
};

const PDF_LABELS = {
  tipologia:'Tipologia', titolo:'Titolo', autore:'Autore / Artista',
  anno:'Anno', casa:'Editore / Etichetta', genere:'Genere', lingua:'Lingua',
  pagine:'Pagine', isbn:'ISBN', numero:'Numero', titoloAlbo:'Titolo albo',
  tracks:'Tracce', durata:'Durata', attori:'Attori', stato:'Stato',
  note:'Note', ID:'ID', ac:'Avanti Cristo'
};

function pdfValue(item,key){
  const value=item[key];
  if(value===null || value===undefined || value==='') return '';
  if(key==='anno') return String(value)+(item.ac?' a.C.':'');
  if(Array.isArray(value)) return value.map(v=>typeof v==='object'?JSON.stringify(v):String(v)).join(', ');
  if(typeof value==='object') return JSON.stringify(value);
  return String(value);
}

function pdfTypeColor(type){
  const base=PDF_TYPE_COLORS[type] || [95,105,125];
  // Tinta molto chiara: colore solo nella cella tipologia, senza sprecare inchiostro.
  return base.map(channel=>Math.round(255-(255-channel)*0.14));
}

function pdfDrawTypeIcon(doc,type,x,y,size,color){
  doc.setDrawColor(...color);
  doc.setFillColor(255,255,255);
  doc.setLineWidth(0.35);
  const cx=x+size/2, cy=y+size/2;
  if(type==='CD' || type==='DVD'){
    doc.circle(cx,cy,size*0.43,'S');
    doc.circle(cx,cy,size*0.12,'S');
    doc.circle(cx,cy,size*0.035,'F');
  } else if(type==='Videocassetta' || type==='Musicassetta'){
    doc.roundedRect(x+size*.08,y+size*.2,size*.84,size*.6,1,1,'S');
    doc.circle(x+size*.34,y+size*.5,size*.12,'S');
    doc.circle(x+size*.66,y+size*.5,size*.12,'S');
    doc.line(x+size*.25,y+size*.2,x+size*.75,y+size*.2);
  } else if(type==='Altro'){
    doc.rect(x+size*.13,y+size*.18,size*.74,size*.65,'S');
    doc.line(x+size*.13,y+size*.38,x+size*.87,y+size*.38);
    doc.line(cx,y+size*.18,cx,y+size*.83);
  } else {
    doc.rect(x+size*.2,y+size*.1,size*.65,size*.8,'S');
    doc.line(x+size*.32,y+size*.1,x+size*.32,y+size*.9);
    doc.line(x+size*.43,y+size*.34,x+size*.74,y+size*.34);
    doc.line(x+size*.43,y+size*.48,x+size*.74,y+size*.48);
    if(type==='Fumetto') doc.line(x+size*.43,y+size*.62,x+size*.74,y+size*.62);
  }
}

function buildGridPDF(items,title,colorize,showTypeIcon){
  if(!window.jspdf || !window.jspdf.jsPDF){
    alert('Libreria PDF non caricata. Ricarica la pagina.');
    return null;
  }
  // Supporta anche la vecchia chiamata con un oggetto opzioni.
  if(colorize && typeof colorize==='object'){
    showTypeIcon=colorize.showTypeIcon;
    colorize=colorize.colorize;
  }
  const useColors=colorize!==false;
  const useIcons=showTypeIcon!==false;
  const {jsPDF}=window.jspdf;
  const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
  const pageW=doc.internal.pageSize.getWidth();
  const pageH=doc.internal.pageSize.getHeight();
  const margin=13;
  const contentW=pageW-margin*2;
  const typeW=34;
  const detailX=margin+typeW+5;
  const detailW=contentW-typeW-5;
  const bottom=pageH-15;
  const lineH=4.25;
  const padY=3.2;
  const iconSize=7;
  const date=new Date().toLocaleDateString('it-IT');
  let page=0, y=0;

  function newPage(){
    if(page>0) doc.addPage();
    page++;
    // Testata sobria, senza fondi pieni.
    doc.setFont('helvetica','bold');
    doc.setFontSize(17);
    doc.setTextColor(25,35,55);
    doc.text(String(title||'TUBUK'),margin,17);
    doc.setFont('helvetica','normal');
    doc.setFontSize(8);
    doc.setTextColor(115,123,137);
    doc.text(`CATALOGO PERSONALE  ·  ${items.length} ELEMENTI  ·  ${date}`,margin,22);
    doc.setDrawColor(45,75,125);
    doc.setLineWidth(.55);
    doc.line(margin,26,pageW-margin,26);
    // Intestazione tabella.
    const hy=30, hh=8;
    doc.setFillColor(242,245,249);
    doc.roundedRect(margin,hy,contentW,hh,1.4,1.4,'F');
    doc.setFont('helvetica','bold');
    doc.setFontSize(7.5);
    doc.setTextColor(65,75,92);
    doc.text('TIPOLOGIA',margin+3,hy+5.2);
    doc.text('DETTAGLI',detailX,hy+5.2);
    y=hy+hh;
  }

  function fieldLines(item){
    const excluded=new Set(['tipologia','ac']);
    const preferred=['titolo','autore','anno','casa','genere','lingua','pagine','isbn','numero','titoloAlbo','tracks','durata','attori','stato','note'];
    const keys=[];
    preferred.forEach(k=>{if(Object.prototype.hasOwnProperty.call(item,k))keys.push(k)});
    Object.keys(item).forEach(k=>{if(!excluded.has(k)&&!keys.includes(k))keys.push(k)});
    return keys.filter(k=>!excluded.has(k)).map(key=>({key,label:PDF_LABELS[key]||key,value:pdfValue(item,key)})).filter(x=>x.value.trim()!=='');
  }

  function drawCellBackground(x,top,w,h,fill){
    if(fill) doc.setFillColor(...fill); else doc.setFillColor(255,255,255);
    doc.rect(x,top,w,h,'F');
  }

  newPage();
  items.forEach((item,index)=>{
    const fields=fieldLines(item);
    const prepared=[];
    fields.forEach(field=>{
      doc.setFont('helvetica','bold');doc.setFontSize(7.2);
      const label=field.label+': ';
      const labelW=Math.min(doc.getTextWidth(label),detailW*.38);
      doc.setFont('helvetica','normal');doc.setFontSize(7.2);
      const valueW=detailW-labelW-1;
      const valueLines=doc.splitTextToSize(field.value,Math.max(8,valueW));
      prepared.push({label,valueLines,labelW});
    });
    if(!prepared.length){
      prepared.push({label:'',valueLines:[''],labelW:0});
    }
    const rowHeight=Math.max(15,padY*2+prepared.reduce((sum,p)=>sum+Math.max(1,p.valueLines.length)*lineH+1.1,0));
    const topLimit=pageH-16;
    // Righe molto lunghe possono proseguire su più pagine senza perdere testo.
    let consumed=0;
    let firstSegment=true;
    while(consumed<prepared.length){
      if(y+12>topLimit) newPage();
      const available=topLimit-y-4;
      let segment=[],segmentHeight=padY*2;
      while(consumed<prepared.length){
        const p=prepared[consumed];
        const h=Math.max(1,p.valueLines.length)*lineH+1.1;
        if(segment.length && segmentHeight+h>available) break;
        if(!segment.length && h>available){
          // Spezza anche un singolo campo eccezionalmente lungo su più pagine.
          const maxLines=Math.max(1,Math.floor((available-padY*2-1.1)/lineH));
          segment.push({...p,valueLines:p.valueLines.slice(0,maxLines),continued:true});
          prepared[consumed]={...p,valueLines:p.valueLines.slice(maxLines)};
          segmentHeight+=maxLines*lineH+1.1;
          if(prepared[consumed].valueLines.length===0) consumed++;
          break;
        }
        segment.push(p);segmentHeight+=h;consumed++;
      }
      const segmentH=Math.max(13,segmentHeight);
      const typeColor=useColors?pdfTypeColor(item.tipologia):null;
      drawCellBackground(margin,y,typeW,segmentH,firstSegment?typeColor:null);
      drawCellBackground(margin+typeW,y,contentW-typeW,segmentH,index%2===1?[250,251,253]:[255,255,255]);
      // Separatore e contorno leggero.
      doc.setDrawColor(222,227,234);doc.setLineWidth(.22);
      doc.rect(margin,y,contentW,segmentH,'S');
      doc.line(margin+typeW,y,margin+typeW,y+segmentH);
      // Prima cella: tipologia e icona (se attiva).
      if(firstSegment){
        const type=String(item.tipologia||'Altro');
        doc.setFont('helvetica','bold');doc.setFontSize(7.2);
        doc.setTextColor(45,52,65);
        if(useIcons){
          pdfDrawTypeIcon(doc,type,margin+3,y+3,iconSize,[55,65,80]);
          doc.text(type,margin+3+iconSize+2,y+7.7,{maxWidth:typeW-iconSize-10});
        } else {
          const typeLines=doc.splitTextToSize(type,typeW-6);
          doc.text(typeLines,margin+3,y+6.5);
        }
      } else {
        doc.setFont('helvetica','italic');doc.setFontSize(6.5);doc.setTextColor(125,130,140);
        doc.text(String(item.tipologia||'Altro')+' (continua)',margin+3,y+6);
      }
      // Dettagli: ogni campo viene riportato per intero, con ritorno a capo.
      let ty=y+padY+2.3;
      segment.forEach(p=>{
        if(p.label){
          doc.setFont('helvetica','bold');doc.setFontSize(7.2);doc.setTextColor(65,75,90);
          doc.text(p.label,detailX,ty);
        }
        const valueX=detailX+p.labelW;
        doc.setFont('helvetica','normal');doc.setFontSize(7.2);doc.setTextColor(35,40,48);
        p.valueLines.forEach((line,lineIndex)=>{
          doc.text(String(line),valueX,ty+lineIndex*lineH,{maxWidth:detailW-p.labelW-1});
        });
        ty+=Math.max(1,p.valueLines.length)*lineH+1.1;
      });
      y+=segmentH;
      firstSegment=false;
      if(consumed<prepared.length || y+5>topLimit) newPage();
    }
    y+=2.2;
  });

  // Piè di pagina su tutte le pagine.
  const total=doc.getNumberOfPages();
  for(let p=1;p<=total;p++){
    doc.setPage(p);
    doc.setDrawColor(225,229,235);doc.setLineWidth(.25);
    doc.line(margin,pageH-11,pageW-margin,pageH-11);
    doc.setFont('helvetica','normal');doc.setFontSize(7);doc.setTextColor(135,142,153);
    doc.text('TUBUK  ·  Catalogo personale',margin,pageH-6);
    doc.text(`${p} / ${total}`,pageW-margin,pageH-6,{align:'right'});
  }
  return doc;
}

function downloadPDF(){
  if(!catalog.length){alert('Catalogo vuoto.');return;}
  try{
    const items=typeof sortCatalog==='function'?sortCatalog(catalog):catalog.slice();
    const doc=buildGridPDF(items,'TUBUK',settings?.colorize,settings?.showTypeIcon);
    if(doc)doc.save('tubuk.pdf');
  }catch(err){alert('Errore PDF:\\n'+err.message);}
}

function downloadOpenPDF(){
  if(!ocCatalog.length){alert('Catalogo vuoto');return;}
  try{
    const items=ocCatalog.slice().sort((a,b)=>(a.titolo||'').localeCompare(b.titolo||''));
    const doc=buildGridPDF(items,'TUBUK — Open',settings?.colorize,settings?.showTypeIcon);
    if(doc)doc.save('tubuk-open.pdf');
  }catch(err){alert('Errore PDF: '+err.message);}
}


/* PDF sintetico: tabella essenziale con tipologia, titolo, autore e barcode ID. */
function buildCompactPDF(items,title){
  if(!window.jspdf || !window.jspdf.jsPDF){
    alert('Libreria PDF non caricata. Ricarica la pagina.');
    return null;
  }
  const {jsPDF}=window.jspdf;
  const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4',compress:true});
  const pageW=doc.internal.pageSize.getWidth();
  const pageH=doc.internal.pageSize.getHeight();
  const margin=8;
  const widths=[22,63,54,55];
  const xs=[margin,margin+widths[0],margin+widths[0]+widths[1],margin+widths[0]+widths[1]+widths[2]];
  const tableW=widths.reduce((a,b)=>a+b,0);
  const headerH=7;
  const rowMinH=10;
  const barcodePatterns={
    '0':'111221211','1':'211211112','2':'112211112','3':'212211111',
    '4':'111221112','5':'211221111','6':'112221111','7':'111211212',
    '8':'211211211','9':'112211211','-':'121111212','.':'221111211',
    ' ':'112121211','$':'121212111','/':'121211121','+':'121112121',
    '%':'111212121','*':'121121211'
  };
  const narrow=.13, wide=.32, barH=5.8;

  function clean(value){
    if(value===null||value===undefined) return '';
    return String(value).replace(/\s+/g,' ').trim();
  }
  function barcodeWidth(value){
    const encoded='*'+value+'*';
    let total=0;
    for(const ch of encoded){
      const pattern=barcodePatterns[ch];
      if(!pattern) return 0;
      for(const digit of pattern) total+=(digit==='2'?wide:narrow);
      total+=narrow;
    }
    return total;
  }
  function drawBarcode(value,x,top,maxW){
    const encoded='*'+value+'*';
    const total=barcodeWidth(value);
    if(!total || total>maxW) return false;
    let cursor=x+(maxW-total)/2;
    for(const ch of encoded){
      const pattern=barcodePatterns[ch];
      for(let i=0;i<pattern.length;i++){
        const w=pattern[i]==='2'?wide:narrow;
        if(i%2===0) doc.rect(cursor,top,w,barH,'F');
        cursor+=w;
      }
      cursor+=narrow;
    }
    return true;
  }
  function header(page){
    doc.setFont('helvetica','bold');
    doc.setFontSize(13);
    doc.setTextColor(25,35,55);
    doc.text(String(title||'TUBUK'),margin,12);
    doc.setFont('helvetica','normal');
    doc.setFontSize(7);
    doc.setTextColor(110,118,130);
    doc.text('CATALOGO SINTETICO  ·  '+items.length+' ELEMENTI',margin,16.5);
    const top=20;
    doc.setFillColor(238,240,243);
    doc.rect(margin,top,tableW,headerH,'F');
    doc.setFont('helvetica','bold');
    doc.setFontSize(6.7);
    doc.setTextColor(45,52,65);
    ['TIPO','TITOLO','AUTORE / ARTISTA','CODICE ID'].forEach((label,i)=>{
      doc.text(label,xs[i]+2,top+4.7);
    });
    return top+headerH;
  }

  let page=1, y=header(page);
  const bottom=pageH-9;
  const sorted=typeof sortCatalog==='function'?sortCatalog(items):items.slice();
  sorted.forEach((item,index)=>{
    const type=clean(item.tipologia)||'Altro';
    const seriesTitle=clean(item.titolo);
    const issueTitle=clean(item.titoloAlbo);
    const issueNumber=clean(item.numero);
    const author=clean(item.autore);
    const id=clean(item.ID);

    // Mantiene sempre visibile la serie/testata e aggiunge i dati del singolo albo.
    let mainTitle=seriesTitle;
    if((type==='Fumetto' || type==='Rivista') && issueNumber) mainTitle+=' #'+issueNumber;
    if((type==='Fumetto' || type==='Rivista') && issueTitle) mainTitle+=(mainTitle?' - ':'')+issueTitle;

    const author=clean(item.autore);
    const id=clean(item.ID);

    // Per fumetti e riviste il campo "titolo" identifica la serie/testata,
    // mentre "titoloAlbo" e "numero" identificano il singolo fascicolo.
    // Nel PDF sintetico il fascicolo deve essere immediatamente riconoscibile.
    const mainTitle=issueTitle
      ? issueTitle+(issueNumber?' (n. '+issueNumber+')':'')
      : seriesTitle+(issueNumber?' · n. '+issueNumber:'');
    const seriesLine=issueTitle && seriesTitle && seriesTitle!==issueTitle
      ? 'Serie: '+seriesTitle : '';

    doc.setFont('helvetica','normal');
    doc.setFontSize(7);
    const titleLines=doc.splitTextToSize(mainTitle, widths[1]-4);
    const authorLines=doc.splitTextToSize(author, widths[2]-4);
    const textLines=Math.max(1,titleLines.length,authorLines.length);
    const rowH=Math.max(rowMinH, textLines*3.1+3.4);
    if(y+rowH>bottom){
      doc.addPage();
      page++;
      y=header(page);
    }
    if(index%2===1){
      doc.setFillColor(248,249,250);
      doc.rect(margin,y,tableW,rowH,'F');
    }
    doc.setDrawColor(218,222,228);
    doc.setLineWidth(.18);
    doc.line(margin,y+rowH,margin+tableW,y+rowH);
    for(let i=1;i<4;i++) doc.line(xs[i],y,xs[i],y+rowH);

    doc.setFont('helvetica','normal');
    doc.setFontSize(6.8);
    doc.setTextColor(55,62,72);
    doc.text(doc.splitTextToSize(type,widths[0]-4),xs[0]+2,y+4.5);
    doc.setFont('helvetica','bold');
    doc.setFontSize(7);
    doc.setTextColor(30,35,44);
    doc.text(titleLines,xs[1]+2,y+4.5);
    doc.setFont('helvetica','normal');
    doc.setFontSize(7);
    doc.setTextColor(55,62,72);
    doc.text(authorLines,xs[2]+2,y+4.5);

    if(id && drawBarcode(id,xs[3]+2,y+(rowH-barH-1)/2,widths[3]-4)){
      doc.setFont('helvetica','normal');
      doc.setFontSize(5.2);
      doc.setTextColor(75,80,90);
      doc.text(id,xs[3]+widths[3]/2,y+rowH-1.1,{align:'center'});
    } else {
      doc.setFont('helvetica','normal');
      doc.setFontSize(6.3);
      doc.setTextColor(65,72,82);
      doc.text(id||'—',xs[3]+2,y+rowH/2+1);
    }
    y+=rowH;
  });

  const total=doc.getNumberOfPages();
  for(let p=1;p<=total;p++){
    doc.setPage(p);
    doc.setFont('helvetica','normal');
    doc.setFontSize(6);
    doc.setTextColor(145,150,158);
    doc.text(p+' / '+total,pageW-margin,pageH-4,{align:'right'});
  }
  return doc;
}
