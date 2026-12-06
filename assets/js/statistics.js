(() => {
  const $=id=>document.getElementById(id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let data=[];
  try {
    const raw=JSON.parse(localStorage.getItem('catalogatore_data')||'[]');
    if(Array.isArray(raw)) data=raw.filter(x=>x&&typeof x==='object'&&!Array.isArray(x));
  } catch(error) {}
  const clean=value=>String(value??'').trim();
  const tally=(key,fallback='Non indicato')=>{
    const counts={};
    data.forEach(item=>{
      let value=clean(item[key])||fallback;
      if(key==='anno' && value) value+=(item.ac?' a.C.':'');
      counts[value]=(counts[value]||0)+1;
    });
    return Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'it'));
  };
  const top=(key)=>tally(key).filter(x=>x[0]!=='Non indicato');
  const percent=n=>data.length?Math.round(n/data.length*100):0;
  const completenessKeys=['titolo','autore','anno','casa','genere','lingua','stato','ID'];
  const completeness=completenessKeys.map(key=>({key,count:data.filter(x=>clean(x[key])).length}));
  const missing=data.reduce((sum,item)=>sum+completenessKeys.filter(k=>!clean(item[k])).length,0);
  const averageCompleteness=data.length?Math.round(completeness.reduce((s,x)=>s+x.count,0)/(data.length*completenessKeys.length)*100):0;
  const yearValues=data.filter(x=>!x.ac).map(x=>parseInt(x.anno,10)).filter(n=>Number.isFinite(n)&&n>0);
  const avgYear=yearValues.length?(yearValues.reduce((a,b)=>a+b,0)/yearValues.length).toFixed(0):'—';
  const minYear=yearValues.length?Math.min(...yearValues):null;
  const maxYear=yearValues.length?Math.max(...yearValues):null;
  const decadeCounts={};
  yearValues.forEach(y=>{const decade=Math.floor(y/10)*10+'–'+(Math.floor(y/10)*10+9);decadeCounts[decade]=(decadeCounts[decade]||0)+1;});
  const decades=Object.entries(decadeCounts).sort((a,b)=>a[0].localeCompare(b[0]));
  const types=tally('tipologia','Altro');
  const authors=top('autore');
  const publishers=top('casa');
  const genres=top('genere');
  const states=top('stato');
  const languages=top('lingua');
  const nightingaleColors=['#000080','#526bba','#8295d0','#b05c78','#d18b52','#4d8b78','#8a6bb1','#b5a044','#477d9b','#a66d52','#6d8790','#927c9c'];
  function nightingale(entries){
    if(!entries.length)return '<div class="statistics-empty">Dati non disponibili.</div>';
    const width=360,height=320,cx=180,cy=150,maxRadius=116;
    const maxValue=Math.max(...entries.map(x=>x[1]),1);
    const step=Math.PI*2/entries.length;
    const sectors=entries.map(([label,count],i)=>{
      const radius=Math.sqrt(count/maxValue)*maxRadius;
      const gap=Math.min(.035,step*.12);
      const start=-Math.PI/2+i*step+gap/2;
      const end=-Math.PI/2+(i+1)*step-gap/2;
      const x1=cx+radius*Math.cos(start),y1=cy+radius*Math.sin(start);
      const x2=cx+radius*Math.cos(end),y2=cy+radius*Math.sin(end);
      let path;
      if(entries.length===1){
        path='M '+cx+' '+(cy-radius)+' A '+radius+' '+radius+' 0 1 1 '+cx+' '+(cy+radius)+' A '+radius+' '+radius+' 0 1 1 '+cx+' '+(cy-radius)+' Z';
      }else{
        path='M '+cx+' '+cy+' L '+x1.toFixed(2)+' '+y1.toFixed(2)+' A '+radius.toFixed(2)+' '+radius.toFixed(2)+' 0 '+(step>Math.PI?1:0)+' 1 '+x2.toFixed(2)+' '+y2.toFixed(2)+' Z';
      }
      return '<path d="'+path+'" fill="'+nightingaleColors[i%nightingaleColors.length]+'" fill-opacity=".88" stroke="var(--bg-secondary)" stroke-width="2"><title>'+esc(label)+': '+count+' ('+percent(count)+'%)</title></path>';
    }).join('');
    const rings=[.25,.5,.75,1].map(f=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+(maxRadius*f)+'" fill="none" stroke="var(--line)" stroke-dasharray="3 4"/>').join('');
    const legend='<div class="nightingale-legend">'+entries.map(([label,count],i)=>'<div class="nightingale-legend-row"><span class="nightingale-swatch" style="background:'+nightingaleColors[i%nightingaleColors.length]+'"></span><span class="nightingale-name" title="'+esc(label)+'">'+esc(label)+'</span><strong>'+count+'</strong><small>'+percent(count)+'%</small></div>').join('')+'</div>';
    return '<div class="nightingale-layout"><div class="nightingale-plot"><svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="Grafico di Nightingale: distribuzione degli elementi per tipologia">'+rings+sectors+'</svg></div>'+legend+'</div><p class="statistics-note">Ogni settore ha la stessa ampiezza; la sua area è proporzionale al numero di elementi della tipologia.</p>';
  }
  const htmlBars=(entries,total=data.length)=>entries.length?'<div class="statistics-bars">'+entries.map(([label,count])=>'<div class="statistics-bar-row"><span class="statistics-bar-label" title="'+esc(label)+'">'+esc(label)+'</span><div class="statistics-bar-track"><i style="width:'+Math.max(1,Math.round(count/Math.max(1,...entries.map(x=>x[1]))*100))+'%"></i></div><span class="statistics-bar-value">'+count+' · '+(total?Math.round(count/total*100):0)+'%</span></div>').join('')+'</div>':'<div class="statistics-empty">Dati non disponibili.</div>';
  const table=(title,entries)=>'<section class="statistics-section"><h3>'+title+'</h3>'+(entries.length?'<div class="statistics-table-wrap"><table class="statistics-table"><thead><tr><th>Valore</th><th>Elementi</th><th>Percentuale</th></tr></thead><tbody>'+entries.slice(0,10).map(([v,n])=>'<tr><td>'+esc(v)+'</td><td>'+n+'</td><td>'+percent(n)+'%</td></tr>').join('')+'</tbody></table></div>':'<div class="statistics-empty">Nessun dato disponibile.</div>')+'</section>';
  function render(){
    if(!data.length){$('statisticsContent').innerHTML='<section class="statistics-section"><div class="statistics-empty">Il catalogo è vuoto. Aggiungi elementi per generare le statistiche.</div></section>'; $('statisticsSubtitle').textContent='Nessun elemento da analizzare.';return;}
    $('statisticsSubtitle').textContent=data.length+' elementi analizzati · aggiornato al '+new Date().toLocaleDateString('it-IT');
    $('statisticsContent').innerHTML=
      '<section class="statistics-kpis">'+
      [[''+data.length,'Elementi complessivi'],[types.length,'Tipologie presenti'],[authors.length,'Autori / artisti distinti'],[averageCompleteness+'%','Completezza media dei dati'],[minYear===null?'—':minYear+'–'+maxYear,'Intervallo cronologico'],[avgYear,'Anno medio (senza a.C.)'],[publishers.length,'Editori / etichette'],[data.filter(x=>clean(x.stato)).length,'Elementi con stato indicato']].map(([v,l])=>'<div class="statistics-kpi"><strong>'+esc(v)+'</strong><span>'+esc(l)+'</span></div>').join('')+
      '</section>'+
      '<section class="statistics-section statistics-nightingale"><h3>Distribuzione per tipologia · Diagramma di Nightingale</h3>'+nightingale(types)+'</section>'+
      '<div class="statistics-grid">'+
      '<section class="statistics-section"><h3>Distribuzione per tipologia</h3>'+htmlBars(types)+'</section>'+
      '<section class="statistics-section"><h3>Distribuzione per stato</h3>'+htmlBars(states)+'</section>'+
      '<section class="statistics-section"><h3>Autori e artisti più presenti</h3>'+htmlBars(authors.slice(0,10))+'</section>'+
      '<section class="statistics-section"><h3>Editori ed etichette più presenti</h3>'+htmlBars(publishers.slice(0,10))+'</section>'+
      '<section class="statistics-section"><h3>Generi più ricorrenti</h3>'+htmlBars(genres.slice(0,10))+'</section>'+
      '<section class="statistics-section"><h3>Lingue</h3>'+htmlBars(languages)+'</section>'+
      '<section class="statistics-section"><h3>Distribuzione per decennio</h3>'+htmlBars(decades)+'</section>'+
      '<section class="statistics-section"><h3>Completezza dei campi</h3>'+htmlBars(completeness.map(x=>[x.key,x.count]))+'</section>'+
      '</div>'+
      table('Riepilogo tipologie',types)+table('Autori / artisti',authors)+table('Editori / etichette',publishers)+
      '<section class="statistics-section"><h3>Qualità dei dati</h3><p>In media ogni elemento ha '+averageCompleteness+'% dei campi principali compilati. Sono presenti '+missing+' campi vuoti sui '+(data.length*completenessKeys.length)+' analizzati.</p><p class="statistics-note">La completezza considera titolo, autore, anno, editore/etichetta, genere, lingua, stato e ID. Le statistiche cronologiche escludono gli anni indicati come a.C.</p></section>';
  }
  function exportXls(){
    if(!data.length){alert('Il catalogo è vuoto.');return;}
    const rows=[['Tipologia','Titolo','Autore / Artista','Anno','Editore / Etichetta','Genere','Lingua','Stato','ID','ISBN','Pagine','Numero','Titolo albo','Note']];
    data.forEach(x=>rows.push(['tipologia','titolo','autore','anno','casa','genere','lingua','stato','ID','isbn','pagine','numero','titoloAlbo','note'].map(k=>k==='anno'?clean(x[k])+(x.ac?' a.C.':''):clean(x[k]))));
    const xmlEscape=value=>String(value??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
    const summaryRows=[['Indicatore','Valore'],['Elementi complessivi',data.length],['Tipologie presenti',types.length],['Autori / artisti distinti',authors.length],['Editori / etichette',publishers.length],['Completezza media',averageCompleteness+'%'],['Anno medio (senza a.C.)',avgYear],['Intervallo cronologico',minYear===null?'—':minYear+'–'+maxYear]];
    const addDistribution=(label,entries)=>{summaryRows.push([label,'Elementi']);entries.forEach(([name,count])=>summaryRows.push([name,count]));};
    addDistribution('Distribuzione per tipologia',types);
    addDistribution('Distribuzione per stato',states);
    addDistribution('Autori / artisti',authors);
    addDistribution('Editori / etichette',publishers);
    addDistribution('Generi',genres);
    addDistribution('Lingue',languages);
    addDistribution('Decenni',decades);
    const sheetXml=(name,values)=>'<Worksheet ss:Name="'+name+'"><Table>'+values.map(row=>'<Row>'+row.map(value=>'<Cell><Data ss:Type="String">'+xmlEscape(value)+'</Data></Cell>').join('')+'</Row>').join('')+'</Table></Worksheet>';
    const xml='<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?>'+
      '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">'+
      sheetXml('Statistiche',summaryRows)+sheetXml('Catalogo',rows)+'</Workbook>';
    const blob=new Blob(['\\ufeff',xml],{type:'application/vnd.ms-excel;charset=utf-8;'});
    const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='tubuk-statistiche.xls';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  function exportPdf(){
    if(!data.length){alert('Il catalogo è vuoto.');return;}
    if(!window.jspdf?.jsPDF){alert('Libreria PDF non caricata.');return;}
    const {jsPDF}=window.jspdf;const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'});
    const w=doc.internal.pageSize.getWidth(),h=doc.internal.pageSize.getHeight(),m=14;
    let y=17;
    const line=(label,value)=>{if(y>h-17){doc.addPage();y=17;}doc.setFont('helvetica','bold');doc.setFontSize(9);doc.text(label,m,y);doc.setFont('helvetica','normal');doc.text(String(value),m+65,y,{maxWidth:w-m*2-65});y+=6;};
    doc.setFont('helvetica','bold');doc.setFontSize(19);doc.text('TUBUK · Statistiche',m,y);y+=7;
    doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(110,110,110);doc.text('Report generato il '+new Date().toLocaleDateString('it-IT')+' · '+data.length+' elementi',m,y);doc.setTextColor(30,30,30);y+=11;
    const section=(title)=>{if(y>h-24){doc.addPage();y=17;}doc.setFont('helvetica','bold');doc.setFontSize(12);doc.text(title,m,y);y+=7;};
    section('Indicatori generali');
    [['Tipologie presenti',types.length],['Autori / artisti distinti',authors.length],['Editori / etichette',publishers.length],['Completezza media',averageCompleteness+'%'],['Anno medio (senza a.C.)',avgYear],['Intervallo cronologico',minYear===null?'—':minYear+'–'+maxYear]].forEach(([a,b])=>line(a,b));
    const pdfTable=(title,entries)=>{section(title);entries.forEach(([a,b])=>line(a,b+' ('+percent(b)+'%)'));y+=3;};
    pdfTable('Distribuzione per tipologia',types);
    pdfTable('Stati',states);
    pdfTable('Autori / artisti più presenti',authors.slice(0,15));
    pdfTable('Editori / etichette più presenti',publishers.slice(0,15));
    pdfTable('Generi',genres.slice(0,15));
    pdfTable('Lingue',languages);
    pdfTable('Distribuzione per decennio',decades);
    section('Completezza dei campi');
    completeness.forEach(x=>line(x.key,x.count+' / '+data.length+' ('+percent(x.count)+'%)'));
    const pages=doc.getNumberOfPages();for(let p=1;p<=pages;p++){doc.setPage(p);doc.setFontSize(7);doc.setTextColor(130,130,130);doc.text('TUBUK · '+p+'/'+pages,w-m,h-7,{align:'right'});}
    doc.save('tubuk-statistiche.pdf');
  }
  $('downloadStatisticsPdf').addEventListener('click',exportPdf);
  $('downloadStatisticsXls').addEventListener('click',exportXls);
  render();
})();