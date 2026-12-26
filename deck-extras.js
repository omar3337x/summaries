/* إضافات كل صفحة ملخص: فهرس جانبي، وضع ليلي، نسخ لينك السلايد، لايت بوكس للفريم، ستايل طباعة.
   كل حاجة بتتولّد من بيانات السلسلة (series/<id>.json) — مفيش أي اسم سلسلة أو حلقة هنا. */
(function(){
  var SITE='https://omar3337x.github.io/summaries/';
  var sid=window.SERIES_ID, myUrl=location.origin+location.pathname;
  var root=document.documentElement;

  /* ---------- الوضع الليلي ---------- */
  var saved=null; try{saved=localStorage.getItem('theme');}catch(e){}
  function applyTheme(t){ if(t) root.setAttribute('data-theme',t); else root.removeAttribute('data-theme'); }
  applyTheme(saved);
  var tbtn=document.createElement('button');
  tbtn.className='x-fab x-fab-theme'; tbtn.type='button'; tbtn.title='وضع ليلي/نهاري';
  tbtn.textContent=(root.getAttribute('data-theme')==='dark')?'☀':'🌙';
  tbtn.onclick=function(){
    var cur=root.getAttribute('data-theme');
    var next = cur==='dark' ? 'light' : 'dark';
    applyTheme(next); try{localStorage.setItem('theme',next);}catch(e){}
    tbtn.textContent = next==='dark' ? '☀' : '🌙';
  };
  document.body.appendChild(tbtn);

  /* ---------- نسخ لينك السلايد ---------- */
  var cbtn=document.createElement('button');
  cbtn.className='x-fab x-fab-copy'; cbtn.type='button'; cbtn.title='انسخ لينك السلايد';
  cbtn.textContent='🔗';
  cbtn.onclick=function(){
    var link=location.origin+location.pathname+location.hash;
    var done=function(){cbtn.textContent='✓'; setTimeout(function(){cbtn.textContent='🔗';},1200);};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(link).then(done,function(){prompt('انسخ اللينك:',link);});}
    else{prompt('انسخ اللينك:',link);}
  };
  document.body.appendChild(cbtn);

  /* ---------- لايت بوكس للفريم ---------- */
  var lb=document.createElement('div'); lb.className='x-lightbox'; lb.setAttribute('aria-hidden','true');
  lb.innerHTML='<img alt="">';
  lb.onclick=function(){lb.classList.remove('on');};
  document.body.appendChild(lb);
  document.addEventListener('click',function(e){
    var im=e.target.closest('figure.frame img, figure.frame .shot');
    if(!im) return;
    var img=im.tagName==='IMG'?im:im.querySelector('img');
    if(!img) return;
    lb.querySelector('img').src=img.currentSrc||img.src;
    lb.classList.add('on'); e.preventDefault();
  });

  /* ---------- الفهرس الجانبي ---------- */
  if(sid){
    fetch('https://omar3337x.github.io/summaries/series-'+sid+'.json',{cache:'force-cache'})
      .then(function(r){return r.json();})
      .then(function(s){
        var btn=document.createElement('button');
        btn.className='x-fab x-fab-menu'; btn.type='button'; btn.title='حلقات السلسلة'; btn.textContent='☰';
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
      .catch(function(){});
  }
})();

/* طبقة المذاكرة: ملف مستقل، بيتحمّل لوحده */
(function(){var s=document.createElement('script');s.src='https://omar3337x.github.io/summaries/study.js';s.defer=true;document.head.appendChild(s);})();
