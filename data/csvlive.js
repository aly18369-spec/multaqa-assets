/*CSVLIVE1: الجداول بتتقرا من Google Sheets (CSV) — كاش ٥ دقايق ونسخة احتياطية جوّه الموقع*/
(function(){
 var KEY='mj-csv-v1';
 function parseCSV(t){
  var rows=[],row=[],cur='',q=false;
  for(var i=0;i<t.length;i++){var c=t[i];
   if(q){ if(c==='"'){ if(t[i+1]==='"'){cur+='"';i++;} else q=false; } else cur+=c; }
   else{ if(c==='"')q=true; else if(c===','){row.push(cur);cur='';} else if(c==='\n'){row.push(cur);rows.push(row);row=[];cur='';} else if(c!=='\r')cur+=c; }
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row);}
  return rows;
 }
 function load(kind,cb){
  try{var c=JSON.parse(localStorage.getItem(KEY)||'{}')[kind];if(c&&(Date.now()-c.at)<300000){cb(c.rows);return}}catch(e){}
  fetch('data/sheet/'+kind+'.json').then(function(r){return r.ok?r.json():null}).then(function(rows){
   if(!rows)return cb(null);
   try{var all=JSON.parse(localStorage.getItem(KEY)||'{}');all[kind]={at:Date.now(),rows:rows};localStorage.setItem(KEY,JSON.stringify(all))}catch(e){}
   cb(rows);
  }).catch(function(){cb(null)});
 }
 function apply(kind,rows){
  if(!rows||rows.length<2)return false;
  var h=rows[0],out=[];
  for(var i=1;i<rows.length;i++){var r=rows[i];if(!r||!r[1])continue;
   var o={d0:r[1],d1:r[2]};
   if(kind==='hamsa'){o.text=r[3]||'';o.source=r[4]||'';}
   else if(kind==='tadabbur'){if(String(r[8]||'').trim()!=='نعم')continue;o.page=r[0]||'';o.surah=r[1]||'';o.juz=r[2]||'';o.num=r[3]||'';o.ayah=r[4]||'';o.waqfa=r[5]||'';o.question=r[6]||'';o.source=r[7]||'';}/*TDSHEET1*/
   else if(kind==='pages'){o.b=r[3]||'';o.alt=r[4]||'';o.a=r[5]||'';o.i=i-1;}
   else if(kind==='clips'){o.title=r[3]||'';o.scholar=r[4]||'';o.url=r[5]||'';o.channel=r[4]||'';}
   else if(kind==='nasheed'){o.date=r[1];o.end=r[2];o.title=r[3]||'';o.by=r[4]||'';o.url=r[5]||'';}
   out.push(o);
  }
  if(kind==='clips'){var M={};out.forEach(function(x){M[x.d0]={id:((x.url||'').split('v=')[1]||''),title:x.title,scholar:x.scholar,channel:x.channel,url:x.url};});window.__CLIPS=M;return true;}
  if(kind==='nasheed'){var N={};out.forEach(function(x){N[x.d0]={date:x.d0,end:x.end,title:x.title,by:x.by,url:x.url,ch:x.by};});window.__NS365=N;window.__NS365OK=1;return true;}
  window.__SCH=window.__SCH||{};window.__SCH[kind]=out;if(kind==='tadabbur'){window.__TDSHEET=1;window.__TDSH=out;window.__TD_BANK=out;window.__TDBOK=1;try{setTimeout(function(){try{if(typeof route==='function')route(true);window.dispatchEvent(new HashChangeEvent('hashchange'))}catch(e){}},0)}catch(e){}try{if(typeof route==='function')route(true)}catch(e){}}return true;/*TDFLAG1*/
 }
 var done=0,changed=false;
 ['nasheed','clips','hamsa','tadabbur','pages'].forEach(function(k){
  load(k,function(rows){ if(apply(k,rows))changed=true; if(++done===5&&changed){try{if(typeof route==='function')route(true)}catch(e){}} });
 });
})();
