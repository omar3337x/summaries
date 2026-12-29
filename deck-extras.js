/* إضافات كل صفحة ملخص: فهرس جانبي، وضع ليلي، نسخ لينك السلايد، لايت بوكس للفريم، ستايل طباعة.
 كل حاجة بتتولّد من بيانات السلسلة (series/.json) — مفيش أي اسم سلسلة أو حلقة هنا. */
(function(){
 var SITE='https://omar3337x.github.io/summaries/';
 var sid=window.SERIES_ID, myUrl=location.origin+location.pathname;
 var root=document.documentElement;
 /* v14: صفحة من غير SERIES_ID مش هتعمل زرار قائمة، فمنحجزش له فراغ في شريط التنقل */
 if(!sid) root.classList.add('x-nomenu');

 /* ---------- الوضع الليلي ---------- */
 var saved=null; try{saved=localStorage.getItem('theme');}catch(e){}
function prefersDark(){ return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
function applyTheme(t){ if(t) root.setAttribute('data-theme',t); else root.removeAttribute('data-theme'); }
/* v13: لو مفيش اختيار محفوظ، نمشي على إعداد الجهاز بدل ما نفترض النهاري */
applyTheme(saved || (prefersDark() ? 'dark' : null));
 /* v17: أيقونات inline SVG بدل الإيموجي — مفيش اعتماد على خط إيموجي في الهيدر */
 var ICON={
  sun:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  link:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1"/></svg>',
  check:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
  menu:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
 };
 var tbtn=document.createElement('button');
 tbtn.className='x-fab x-fab-theme'; tbtn.type='button'; tbtn.title='وضع ليلي/نهاري';
 tbtn.innerHTML=(root.getAttribute('data-theme')==='dark')?ICON.sun:ICON.moon;
 tbtn.onclick=function(){
 var cur=root.getAttribute('data-theme');
 var next = cur==='dark' ? 'light' : 'dark';
 applyTheme(next); try{localStorage.setItem('theme',next);}catch(e){}
 tbtn.innerHTML = next==='dark' ? ICON.sun : ICON.moon;
 };
 document.body.appendChild(tbtn);

 /* ---------- نسخ لينك السلايد ---------- */
 var cbtn=document.createElement('button');
 cbtn.className='x-fab x-fab-copy'; cbtn.type='button'; cbtn.title='انسخ لينك السلايد';
 cbtn.innerHTML=ICON.link;
 cbtn.onclick=function(){
 var link=location.origin+location.pathname+location.hash;
 var done=function(){cbtn.innerHTML=ICON.check; setTimeout(function(){cbtn.innerHTML=ICON.link;},1200);};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(done,function(){prompt('انسخ اللينك:',link);});}
 else{prompt('انسخ اللينك:',link);}
 };
 document.body.appendChild(cbtn);

 /* ---------- لايت بوكس للفريم ---------- */
 var lb=document.createElement('div'); lb.className='x-lightbox'; lb.setAttribute('aria-hidden','true');
 lb.innerHTML='<img alt="">';
 function lbClose(){ lb.classList.remove('on'); lb.setAttribute('aria-hidden','true'); }
 lb.onclick=lbClose;
 document.addEventListener('keydown',function(e){ if(e.key==='Escape' && lb.classList.contains('on')) lbClose(); });
 document.body.appendChild(lb);
 document.addEventListener('click',function(e){
 var im=e.target.closest('figure.frame img, figure.frame .shot');
 if(!im) return;
 var img=im.tagName==='IMG'?im:im.querySelector('img');
 if(!img) return;
 lb.querySelector('img').src=img.currentSrc||img.src;
 lb.setAttribute('aria-hidden','false');
 lb.classList.add('on'); e.preventDefault();
 });

 /* ---------- الفهرس الجانبي ---------- */
 if(sid){
 fetch('https://omar3337x.github.io/summaries/series-'+sid+'.json',{cache:'force-cache'})
 .then(function(r){return r.json();})
 .then(function(s){
 var btn=document.createElement('button');
 btn.className='x-fab x-fab-menu'; btn.type='button'; btn.title='حلقات السلسلة'; btn.innerHTML=ICON.menu;
 document.body.appendChild(btn);
 var side=document.createElement('aside'); side.className='x-side';
 var h=document.createElement('div'); h.className='x-side-h';
 h.textContent=s.title||'السلسلة';
 var close=document.createElement('button'); close.type='button'; close.textContent='×'; close.className='x-side-x';
 close.onclick=function(){side.classList.remove('on');};
 h.appendChild(close); side.appendChild(h);
 var ul=document.createElement('ul');
 s.items.forEach(function(it){
 var li=document.createElement('li');
 var a=document.createElement('a');
 a.textContent=it.n+'. '+it.title;
 if(it.url){a.href=it.url;}else{a.className='todo';a.textContent=it.n+'. '+it.title+' (لسه)';}
 if(it.url && it.url.indexOf(location.pathname)!==-1){li.className='cur';}
 li.appendChild(a); ul.appendChild(li);
 });
 side.appendChild(ul);
 var back=document.createElement('a'); back.className='x-side-back'; back.href=SITE; back.textContent='⌂ كل الملخصات';
 side.appendChild(back);
 document.body.appendChild(side);
 btn.onclick=function(){side.classList.toggle('on');};
 })
 .catch(function(){ root.classList.add('x-nomenu'); });
 }
})();

/* طبقة المذاكرة: ملف مستقل، بيتحمّل لوحده */
(function(){var s=document.createElement('script');s.src='https://omar3337x.github.io/summaries/study.js';s.defer=true;document.head.appendChild(s);})();

/* v9 — تجربة موبايل: سحب بالإصبع، شيت الفهرس من تحت، وكمّل من آخر صفحة */
(function(){
 var MOB = window.matchMedia('(max-width:640px)').matches;
 if(!MOB) return;
 function q(s){return document.querySelector(s);}
 function btns(){
 var all=[].slice.call(document.querySelectorAll('.nav .btn'));
 var next=all.filter(function(b){return /التالي/.test(b.textContent);})[0];
 var prev=all.filter(function(b){return /السابق/.test(b.textContent);})[0];
 return {next:next,prev:prev};
 }
 function cur(){
 var m=(location.hash||'').replace('#','');
 var n=parseInt(m,10);
 return isNaN(n)?0:n;
 }
 function go(n){
 if(n<0) n=0;
 location.hash=String(n);
 }
 /* 1) سحب بالإصبع */
 var sx=0, sy=0, tracking=false, startIdx=0;
 /* v15: صفحات كتير عندها هاندلر سحب خاص بيها؛ من غير الحارس ده السحبة الواحدة
    بتنقل سلايدين (هاندلر الصفحة + ده). بنقيس رقم السلايد وقت اللمس ونقارنه وقت الرفع. */
 function idx(){
 var sl=[].slice.call(document.querySelectorAll('.slide'));
 for(var i=0;i<sl.length;i++){ if(sl[i].classList.contains('active')) return i; }
 return -1;
 }
 document.addEventListener('touchstart', function(e){
 if(e.touches.length!==1) return;
 if(!window.matchMedia('(max-width:640px)').matches) return;
 var t=e.touches[0];
 if(t.clientY > window.innerHeight-90) return; /* سيب شريط التنقل */
 /* v14: السحب جوه رسمة بتتسحب أفقيًا أو الدرج أو اللايت بوكس مش تنقّل سلايد */
 if(e.target && e.target.closest && e.target.closest('.x-fig,.x-side,.x-lightbox')) return;
 sx=t.clientX; sy=t.clientY; tracking=true; startIdx=idx();
 }, {passive:true});
 document.addEventListener('touchend', function(e){
 if(!tracking) return; tracking=false;
 if(idx()!==startIdx) return; /* الصفحة نفسها نقلت السلايد — مننقلش تاني */
 var t=e.changedTouches[0];
 var dx=t.clientX-sx, dy=t.clientY-sy;
 if(Math.abs(dx)<55 || Math.abs(dx)<Math.abs(dy)*1.4) return;
 var b=btns();
 if(dx<0){ if(b.next && !b.next.disabled) b.next.click(); }
 else { if(b.prev && !b.prev.disabled) b.prev.click(); }
 }, {passive:true});

 /* 2) شيت الفهرس من تحت */
 var st=document.createElement('style');
 st.textContent='@media (max-width:640px){.x-side{top:auto!important;bottom:0!important;left:0!important;right:0!important;width:100%!important;max-width:100%!important;max-height:72vh;border-radius:18px 18px 0 0;transform:translateY(105%);box-shadow:0 -10px 30px rgba(0,0,0,.22);padding:14px 16px calc(20px + env(safe-area-inset-bottom))}.x-side.on{transform:translateY(0)}.x-side::before{content:"";display:block;width:44px;height:4px;border-radius:99px;background:#d5d7db;margin:0 auto 10px}}';
 document.head.appendChild(st);

 /* 3) كمّل من آخر صفحة */
 var key='slide:'+location.pathname;
 try{
 function restore(){
 var saved=parseInt(localStorage.getItem(key)||'-1',10);
 if(saved>0 && cur()===0){ location.hash=String(saved); }
 }
 restore(); setTimeout(restore,350); setTimeout(restore,1100);
 window.addEventListener('hashchange', function(){
 try{ localStorage.setItem(key, String(cur())); }catch(e){}
 });
 if(cur()>0){ try{ localStorage.setItem(key, String(cur())); }catch(e){} }
 }catch(e){}
})();


/* v12: bidi — عزل المصطلحات اللاتينية في HTML فقط (مش جوه SVG: <span> جوه <text> مبيترندرش) */
(function(){
  if(window.__bidiDone) return; window.__bidiDone=1;
  var SVGNS='http://www.w3.org/2000/svg';
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,PRE:1,BDI:1,CODE:1};
  var RUN=/[("\u00ab]?[A-Za-z0-9][A-Za-z0-9 .,:;'\u2019()\[\]\/\-\u2013\u2014_+&#%"]{0,80}/g;
  function fix(t){
    if(!/[A-Za-z]/.test(t)) return t;
    return t.replace(/([A-Za-z0-9)"']) +\u0648([A-Za-z])/g,'$1\u060c $2').replace(RUN,function(m){
      var s=m.replace(/\s+$/,''); if(!/[A-Za-z]/.test(s)) return m;
      return '<bdi dir="ltr">'+s+'</bdi>'+m.slice(s.length);
    });
  }
  function walk(n){
    /* v14: لازم ناخد الجار الجاي قبل ما نستبدل العقدة، وإلا الحلقة بتقف بعد أول عقدة نص */
    for(var c=n.firstChild;c;){
      var next=c.nextSibling;
      if(c.nodeType===3){
        if(/[A-Za-z]/.test(c.nodeValue)){
          var s=document.createElement('span'); s.innerHTML=fix(c.nodeValue);
          c.parentNode.replaceChild(s,c);
        }
      } else if(c.nodeType===1 && !SKIP[c.tagName] && c.namespaceURI!==SVGNS){ walk(c); }
      c=next;
    }
  }
  function run(){ try{ walk(document.querySelector('.app')||document.body); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();

/* v13: لو محتوى الرسمة (SVG) بيخرج عن الـviewBox، وسّع الـviewBox بدل ما النص يطلع بره الشاشة */
(function(){
  var AR = /[\u0600-\u06FF]/;
  function fixBidi(svg){
    var ts=svg.querySelectorAll('text');
    var rects=[].filter.call(svg.querySelectorAll('rect'),function(r){ var w=r.getBBox?r.getBBox().width:0; return w>40; });
    function boxOf(t){
      var bb; try{ bb=t.getBBox(); }catch(e){ return null; }
      var cx=bb.x+bb.width/2, cy=bb.y+bb.height/2, best=null, bestArea=Infinity;
      for(var k=0;k<rects.length;k++){
        var rb; try{ rb=rects[k].getBBox(); }catch(e){ continue; }
        if(cx>=rb.x-2 && cx<=rb.x+rb.width+2 && cy>=rb.y-2 && cy<=rb.y+rb.height+2){
          var ar=rb.width*rb.height;
          if(ar<bestArea){ bestArea=ar; best=rb; }
        }
      }
      return best;
    }
    function otherTextInRight(t, rb){
      for(var k=0;k<ts.length;k++){
        var o=ts[k]; if(o===t) continue;
        var ob; try{ ob=o.getBBox(); }catch(e){ continue; }
        if(!ob.width) continue;
        var ocx=ob.x+ob.width/2;
        if(ocx>rb.x+rb.width*0.55 && ob.y<rb.y+rb.height && ob.y+ob.height>rb.y) return true;
      }
      return false;
    }
    for(var i=0;i<ts.length;i++){
      var t=ts[i], txt=t.textContent||'';
      if(!AR.test(txt)) continue;
      var m=txt.match(/[A-Za-z\u0600-\u06FF]/);
      if(!m || !AR.test(m[0])) continue;   /* لاتيني أو أرقام أولًا: نسيبه زي ما هو */
      var a=getComputedStyle(t).textAnchor;
      var rb=boxOf(t);
      if(!rb) continue;                 /* مفيش صندوق حواليه — مانلمسوش خالص */
      if(a==='middle'){ t.style.direction='rtl'; t.style.unicodeBidi='isolate'; continue; }
      if(a==='end'){                    /* يمين الصندوق أصلًا: نخلي اليمين هو الـstart في RTL */
        t.style.direction='rtl'; t.style.unicodeBidi='isolate'; t.style.textAnchor='start'; continue;
      }
      if(otherTextInRight(t, rb)) continue;   /* فيه ليبل لاتيني على اليمين — مانلمسوش */
      var x=parseFloat(t.getAttribute('x')||'0');
      var pad=x-rb.x;
      if(!(pad>0) || pad>rb.width/2) pad=12;
      t.setAttribute('x', String(Math.round((rb.x+rb.width-pad)*100)/100));
      t.style.direction='rtl';
      t.style.unicodeBidi='isolate';
      t.style.textAnchor='start';   /* RTL: start = حرف النص اليمين */
    }
  }
  function fixSlide(sl){
    var svgs=sl.querySelectorAll('svg');
    var was=sl.style.display;
    if(getComputedStyle(sl).display==='none'){ sl.style.display='block'; }
    for(var i=0;i<svgs.length;i++){
      var s=svgs[i];
      if((s.getAttribute('class')||'').indexOf('ov')>-1) continue;
      if(!s.getAttribute('data-xbidi')){ fixBidi(s); s.setAttribute('data-xbidi','1'); }
      if(s.getAttribute('data-xfix')) continue; /* v14: متلمسش رسمة اتظبطت في المسار التاني */
      var vb0=s.getAttribute('data-vb0');
      if(!vb0){ vb0=s.getAttribute('viewBox')||''; s.setAttribute('data-vb0',vb0); }
      var vb=vb0.split(/[\s,]+/).map(Number);
      if(vb.length!==4||!vb[2]||!vb[3]) continue;
      /* v14: الحدود من النصوص بس. لو حسبناها على كل العناصر بنرفع القص
         عن عناصر معمولة عمدًا بره الـviewBox (خلفيات/أسهم) وده رجرشن */
      var b=null;
      try{
        var ts=s.querySelectorAll('text,tspan');
        for(var j=0;j<ts.length;j++){
          var bb=ts[j].getBBox();
          if(!bb||(!bb.width&&!bb.height)) continue;
          if(!b){ b={x:bb.x,y:bb.y,width:bb.width,height:bb.height}; }
          else{
            var rx=Math.max(b.x+b.width,bb.x+bb.width), ry=Math.max(b.y+b.height,bb.y+bb.height);
            b.x=Math.min(b.x,bb.x); b.y=Math.min(b.y,bb.y);
            b.width=rx-b.x; b.height=ry-b.y;
          }
        }
      }catch(e){ continue; }
      if(!b||!b.width) continue;
      var x0=Math.min(vb[0],Math.floor(b.x)), y0=Math.min(vb[1],Math.floor(b.y));
      var x1=Math.max(vb[0]+vb[2],Math.ceil(b.x+b.width)), y1=Math.max(vb[1]+vb[3],Math.ceil(b.y+b.height));
      var pad=6;
      var nx=x0-pad, ny=y0-pad, nw=(x1-x0)+pad*2, nh=(y1-y0)+pad*2;
      if(Math.abs(nx-vb[0])>1||Math.abs(ny-vb[1])>1||Math.abs(nw-vb[2])>1||Math.abs(nh-vb[3])>1){
        s.setAttribute('viewBox', nx+' '+ny+' '+nw+' '+nh);
      }
    }
    sl.style.display=was;
  }
  function fix(){
    var sls=document.querySelectorAll('.slide');
    for(var k=0;k<sls.length;k++){ try{ fixSlide(sls[k]); }catch(e){} }
  }
  function run(){ try{ fix(); }catch(e){} }
  function later(ms){ setTimeout(run,ms); }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',function(){ later(150); later(900); later(2200); }); }
  else { later(150); later(900); later(2200); }
  if(document.fonts&&document.fonts.ready){ document.fonts.ready.then(function(){ setTimeout(run,60); }); }
  window.addEventListener('hashchange',function(){ setTimeout(run,400); });
})();

/* أرقام أسئلة الكويز: الصفحات القديمة كانت بتطبع حرف n مكان الرقم */
(function(){
  function num(){
    var qs=document.querySelectorAll('.q');
    for(var i=0;i<qs.length;i++){
      var n=qs[i].querySelector('.q-num');
      if(n && n.textContent.trim()!==String(i+1)) n.textContent=String(i+1);
    }
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',num); } else { num(); }
  setTimeout(num,600);
})();

/* v13 — الرسومات على الموبايل: نوسّع الـviewBox لو النص طالع بره،
   ولو أصغر خط في الرسمة بيتعرض أقل من ~9.6px بنكبّر عرض الـsvg جوه حاوية بتتسحب أفقيًا
   بدل ما نصغّر الرسمة لحد ما النص يبقى مش مقروء. كل سلايد بيتظبط أول ما يظهر. */
(function(){
  var MIN_PX = 9.6, MAX_RATIO = 2.4;
  function mobile(){ return window.matchMedia('(max-width:700px)').matches; }
  function fixSvg(svg){
    if(svg.classList.contains('ov')) return;
    if(svg.closest('.shot') || svg.closest('.frame')) return;
    if(svg.getAttribute('data-xfix')) return;
    var wrapEl=svg.closest('.x-fig'); /* v14: اتلفّت قبل كده — نعيد القياس بس، مفيش لف تاني */
    var vb = svg.viewBox && svg.viewBox.baseVal;
    if(!vb || !vb.width) return;
    var box = null;
    /* v14: الحدود من النصوص بس — العناصر التزيينية اللي بره الـviewBox عمدًا
       متخليش السكربت يكبرها (نفس سبب تعديل المسار التاني) */
    [].forEach.call(svg.querySelectorAll('text,tspan'), function(ch){
      if(!ch.getBBox) return;
      var b; try{ b = ch.getBBox(); }catch(e){ return; }
      if(!b || (!b.width && !b.height)) return;
      if(!box) box = {x0:b.x, y0:b.y, x1:b.x+b.width, y1:b.y+b.height};
      else {
        box.x0 = Math.min(box.x0, b.x); box.y0 = Math.min(box.y0, b.y);
        box.x1 = Math.max(box.x1, b.x+b.width); box.y1 = Math.max(box.y1, b.y+b.height);
      }
    });
    if(box){
      var pad = 3;
      var x0 = Math.min(vb.x, box.x0-pad), y0 = Math.min(vb.y, box.y0-pad);
      var x1 = Math.max(vb.x+vb.width, box.x1+pad), y1 = Math.max(vb.y+vb.height, box.y1+pad);
      if((x1-x0) > vb.width+0.6 || (y1-y0) > vb.height+0.6){
        svg.setAttribute('viewBox', [Math.round(x0), Math.round(y0), Math.round(x1-x0), Math.round(y1-y0)].join(' '));
      }
    }
    /* v14: منعلّمش الرسمة كـ"اتظبطت" قبل ما الويب فونت يتحمّل، لأن قياس حجم الخط
       بيختلف قبل/بعد تحميل الخط فتتحسب عرض غلط */
    var fontsReady = !(document.fonts && document.fonts.status !== 'loaded');
    if(fontsReady) svg.setAttribute('data-xfix','1');
    var rect = svg.getBoundingClientRect();
    var ctm = svg.getScreenCTM();
    if(!rect.width || !ctm || !ctm.a) return;
    var minPx = Infinity;
    [].forEach.call(svg.querySelectorAll('text'), function(t){
      var f = parseFloat(getComputedStyle(t).fontSize);
      if(f && f*ctm.a < minPx) minPx = f*ctm.a;
    });
    if(!isFinite(minPx) || minPx <= 0 || minPx >= MIN_PX) return;
    var need = Math.round(rect.width * MIN_PX / minPx);
    var w = Math.min(need, Math.round(rect.width * MAX_RATIO));
    if(w <= rect.width + 2) return;
    if(wrapEl){
      svg.style.width = w + 'px';
      svg.style.maxWidth = 'none';
      svg.style.height = 'auto';
      svg.setAttribute('data-xfix','1');
      return;
    }
    var wrap = document.createElement('div');
    wrap.className = 'x-fig';
    wrap.setAttribute('data-scroll','1');
    svg.parentNode.insertBefore(wrap, svg);
    wrap.appendChild(svg);
    svg.style.width = w + 'px';
    svg.style.maxWidth = 'none';
    svg.style.height = 'auto';
    wrap.scrollLeft = 0;
    if(wrap.scrollWidth > wrap.clientWidth + 4 && !svg.parentNode.parentNode.querySelector('.x-fig-h')){
      var hint = document.createElement('p');
      hint.className = 'x-fig-h';
      hint.textContent = 'اسحب الرسمة أفقيًا ←';
      wrap.parentNode.insertBefore(hint, wrap.nextSibling);
      if(wrap.parentNode.classList) wrap.parentNode.classList.add('x-fighas');
    }
  }
  function fixSlide(slide){
    if(!slide || !mobile()) return;
    [].forEach.call(slide.querySelectorAll('svg'), fixSvg);
  }
  function fixVisible(){
    [].forEach.call(document.querySelectorAll('.slide.active'), fixSlide);
  }
  if(document.readyState === 'complete') setTimeout(fixVisible, 30);
  else window.addEventListener('load', function(){ setTimeout(fixVisible, 30); });
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(function(){ setTimeout(function(){
      [].forEach.call(document.querySelectorAll('.x-fig > svg'), function(s){ s.style.width=''; s.style.maxWidth=''; });
      [].forEach.call(document.querySelectorAll('svg[data-xfix]'), function(s){ s.removeAttribute('data-xfix'); });
      fixVisible();
    }, 80); });
  }
  try{
    var mo = new MutationObserver(function(list){
      list.forEach(function(m){
        if(m.attributeName === 'class' && m.target.classList && m.target.classList.contains('active')){
          setTimeout(function(){ fixSlide(m.target); }, 20);
        }
      });
    });
    [].forEach.call(document.querySelectorAll('.slide'), function(s){ mo.observe(s, {attributes:true, attributeFilter:['class']}); });
  }catch(e){}
})();


/* v15: على الموبايل بننقل أزرار الوضع الليلي/النسخ/المذاكرة جوه الهيدر
   عشان تبقى متاحة من غير ما تطفو فوق النص. على الديسكتوب تفضل زي ما هي. */
(function(){
  var top=document.querySelector('.top-row'); if(!top) return;
  var box=document.createElement('div'); box.className='x-topctl';
  function mob(){ return window.matchMedia('(max-width:640px)').matches; }
  function sync(){
    var btns=[].slice.call(document.querySelectorAll('.x-fab-theme,.x-fab-copy,.x-fab-study'));
    if(!btns.length) return;
    if(mob()){
      if(box.parentNode!==top) top.appendChild(box);
      btns.forEach(function(b){ if(b.parentNode!==box) box.appendChild(b); });
    } else {
      var moved=false;
      btns.forEach(function(b){ if(b.parentNode===box){ document.body.appendChild(b); moved=true; } });
      if(moved && box.parentNode) box.remove();
    }
  }
  sync(); setTimeout(sync,600); setTimeout(sync,1600); setTimeout(sync,3200);
  window.addEventListener('resize',function(){ sync(); });
})();
