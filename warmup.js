/* تسخين: سؤال من ملخص قديم عند فتح الفهرس + مراجعة الأخطاء. كل حاجة من data.js + localStorage. */
(function(){
  var SITE='https://omar3337x.github.io/summaries/';
  var KEY='study.v1';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function rd(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}}
  function wr(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
  var S=rd(); S.a=S.a||[]; S.seen=S.seen||{};
  var today=new Date().toISOString().slice(0,10);
  if(S.seen['warm:'+today]) return;

  var st=document.createElement('style');
  st.textContent='#warm{margin:14px 16px 0;border:1px solid #e3e4e8;border-radius:14px;background:#f7f6f3;padding:12px 13px;font-size:13.5px}'+
  '.w-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}'+
  '.w-h b{font-size:13px;color:#0f766e}'+
  '.w-x{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#6c7480}'+
  '.w-q{margin:0 0 9px;font-size:14.5px;font-weight:600;line-height:1.55}'+
  '.w-o{display:block;width:100%;text-align:right;margin-bottom:6px;background:#fff;border:1px solid #e3e4e8;border-radius:9px;padding:8px 10px;font:inherit;font-size:13px;cursor:pointer;color:#14161a}'+
  '.w-o.right{background:#e8f6ee;border-color:#9fd9b8;font-weight:700}'+
  '.w-o.wrong{background:#fbeae8;border-color:#e8b4ae}'+
  '.w-why{margin:8px 0 0;font-size:13px;color:#6c7480;line-height:1.6}'+
  '.w-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:9px}'+
  '.w-row a,.w-row button{font-size:12.5px;color:#0f766e;background:none;border:0;cursor:pointer;font-family:inherit;padding:0;text-decoration:none;font-weight:700}'+
  '.w-err{border-top:1px solid #e3e4e8;padding:7px 0;font-size:12.5px}'+
  '.w-err a{color:#0f766e;text-decoration:none;font-weight:700}'+
  '.w-err p{margin:2px 0 0;color:#6c7480}';
  document.head.appendChild(st);

  var D=window.SUMMARIES; if(!D) return;
  var items=[];
  (D.groups||[]).forEach(function(g){(g.items||[]).forEach(function(it){ if(it.url) items.push(it); });});
  if(!items.length) return;
  var studied={}; S.a.forEach(function(x){studied[x.p]=1;});
  var pool=items.filter(function(it){ try{return studied[new URL(it.url).pathname];}catch(e){return false;} });
  if(!pool.length) pool=items;

  function pathOf(u){try{return new URL(u,location.href).pathname;}catch(e){return u;}}
  function parseQ(html){
    var doc=new DOMParser().parseFromString(html,'text/html'), out=[];
    [].slice.call(doc.querySelectorAll('.q')).forEach(function(q){
      var opts=[].slice.call(q.querySelectorAll('.opt')).map(function(o){return o.textContent.trim();});
      var qt=(q.querySelector('.q-text')||q).textContent.replace(/^\s*\d+\s*/,'').trim();
      if(opts.length) out.push({q:qt,opts:opts,a:parseInt(q.getAttribute('data-answer'),10),why:q.getAttribute('data-why')||''});
    });
    return out;
  }

  var seen={}, errs=[];
  S.a.slice().reverse().forEach(function(x){var k=x.p+'#'+x.n; if(seen[k])return; seen[k]=1; if(!x.ok)errs.push(x);});

  var warm=document.createElement('section'); warm.id='warm';
  var header=document.querySelector('header');
  if(header && header.parentNode) header.parentNode.insertBefore(warm, header.nextSibling);
  else document.body.insertBefore(warm, document.body.firstChild);

  function shell(inner){ warm.innerHTML='<div class="w-h"><b>تسخين · سؤال من ملخص قديم</b><button type="button" class="w-x" aria-label="إغلاق">×</button></div>'+inner;
    warm.querySelector('.w-x').onclick=function(){S.seen['warm:'+today]=1;wr(S);warm.remove();}; }

  function showQuestion(it, qs){
    var qi=Math.floor(Math.random()*qs.length), q=qs[qi];
    var h='<p class="w-q">'+esc(q.q)+'</p>';
    q.opts.forEach(function(o,i){h+='<button type="button" class="w-o" data-k="'+i+'">'+esc(o)+'</button>';});
    h+='<p class="w-why" hidden></p><div class="w-row"><a href="'+esc(it.url)+'">افتح الملخص ←</a>'+
       '<button type="button" class="w-more">سؤال تاني</button>'+
       (errs.length?'<button type="button" class="w-errs">📕 راجع أخطاءك ('+errs.length+')</button>':'')+
       '<a href="'+SITE+'interview.html">🎤 بطاقات الإنترفيو</a></div><div class="w-list" hidden></div>';
    shell(h);
    warm.querySelector('.w-more').onclick=function(){ load(); };
    var list=warm.querySelector('.w-list'), eb=warm.querySelector('.w-errs');
    if(eb) eb.onclick=function(){
      if(list.hidden){
        var hh='';
        errs.slice(0,10).forEach(function(x){
          hh+='<div class="w-err"><a href="'+esc(x.p)+'?e='+x.n+'">'+esc(x.t||'ملخص')+'</a><p>'+esc(x.q)+'</p></div>';
        });
        list.innerHTML=hh; list.hidden=false;
      } else list.hidden=true;
    };
    var ob=warm.querySelectorAll('.w-o');
    for(var i=0;i<ob.length;i++){
      ob[i].onclick=(function(btn){
        return function(){
          var k2=parseInt(btn.getAttribute('data-k'),10), ok=k2===q.a;
          var all=warm.querySelectorAll('.w-o');
          for(var j=0;j<all.length;j++){
            all[j].disabled=true;
            if(j===q.a)all[j].classList.add('right');
            else if(j===k2)all[j].classList.add('wrong');
          }
          var w=warm.querySelector('.w-why');
          w.hidden=false; w.textContent=(ok?'صح. ':'مش صح. ')+(q.why||'');
          S.a.push({p:pathOf(it.url),t:it.title,q:q.q,ok:ok?1:0,ca:q.opts[q.a],why:q.why,n:qi,ts:Date.now()});
          wr(S);
        };
      })(ob[i]);
    }
  }

  function load(){
    var it=pool[Math.floor(Math.random()*pool.length)];
    shell('<p class="w-why">بجهّز سؤال…</p>');
    fetch(it.url,{cache:'force-cache'}).then(function(r){return r.text();}).then(function(t){
      var qs=parseQ(t);
      if(!qs.length){ shell('<p class="w-why">الملخص ده لسه مش جاهز. جرّب تاني.</p>'); return; }
      showQuestion(it, qs);
    }).catch(function(){ shell('<p class="w-why">مش قادر أجيب السؤال دلوقتي.</p>'); });
  }
  load();

  var q=document.getElementById('q');
  if(q) q.addEventListener('input',function(){ if(warm.isConnected) warm.style.display=q.value.trim()?'none':''; });
})();
