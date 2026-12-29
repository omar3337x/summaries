/* طبقة المذاكرة: دفتر الأخطاء، الإتقان بالموضوع، pretest قبل الملخص، و«اشرحها بكلامك».
   كل حاجة من صفحة الملخص نفسها + data.js + localStorage. مفيش أي اسم ملخص أو سلسلة مكتوب هنا. */
(function(){
  var SITE='https://omar3337x.github.io/summaries/', KEY='study.v1';
  var DPATH=location.pathname, DTITLE=(document.title||'').split('·')[0].trim();
  function rd(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}}
  function wr(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function pathOf(u){try{return new URL(u,location.href).pathname;}catch(e){return u;}}
  function qText(q){return (q.querySelector('.q-text')||q).textContent.replace(/^\s*\d+\s*/,'').trim();}
  var S=rd(); S.a=S.a||[]; S.seen=S.seen||{}; S.note=S.note||{};

  var st=document.createElement('style');
  st.textContent='.x-fab-study{bottom:222px;left:12px}'+
  '.x-panel{position:fixed;inset:0;z-index:85;background:rgba(8,10,12,.45);display:none}'+
  '.x-panel.on{display:block}'+
  '.x-panel-b{background:#fff;width:100%;max-height:88vh;overflow:auto;border-radius:16px 16px 0 0;padding:16px 16px 28px;font-size:13.5px;position:absolute;bottom:0;left:0;right:0;box-shadow:0 -6px 24px rgba(0,0,0,.2)}'+
  '.x-panel-top{display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:15px;margin-bottom:4px}'+
  '.x-panel-x{border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#6c7480}'+
  '.x-panel-b h4{font-size:14px;margin:16px 0 8px;color:#0f766e}'+
  '.x-sum{font-size:12.5px;color:#6c7480;margin:0 0 4px}'+
  '.x-mast{margin-bottom:9px}'+
  '.x-mast-t{display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:3px;color:#31363d}'+
  '.x-mast-bar{height:7px;background:#eee;border-radius:4px;overflow:hidden}'+
  '.x-mast-bar i{display:block;height:100%;background:#0f766e;border-radius:4px}'+
  '.x-empty{color:#6c7480;margin:6px 0}'+
  '.x-err{border:1px solid #e3e4e8;border-radius:10px;padding:9px 10px;margin-bottom:8px;background:#fafafa}'+
  '.x-err a{font-size:12px;color:#0f766e;font-weight:700;text-decoration:none}'+
  '.x-err-q{margin:4px 0;font-weight:600;line-height:1.5}'+
  '.x-err-a{margin:0;font-size:12.5px;color:#0b6b31}'+
  '.x-err-w{margin:4px 0 0;font-size:12.5px;color:#6c7480;line-height:1.5}'+
  '.x-btn{display:inline-block;margin-top:6px;background:#0f766e;color:#fff;border:0;border-radius:9px;padding:9px 14px;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none;font-family:inherit}'+
  '.x-btn2{background:#f0efec;color:#14161a;margin-inline-start:8px}'+
  '.x-explain{border:1px solid #e3e4e8;border-radius:12px;padding:12px;margin:14px 0;background:#fbfaf8}'+
  '.x-explain h4{margin:0 0 4px;font-size:14px;color:#0f766e}'+
  '.x-explain p{margin:0 0 8px;font-size:12.5px;color:#6c7480}'+
  '.x-explain textarea{width:100%;border:1px solid #e3e4e8;border-radius:9px;padding:9px;font-family:inherit;font-size:13.5px;line-height:1.6;resize:vertical}'+
  '.x-row{display:flex;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap}'+
  '.x-msg{font-size:12.5px;color:#0b6b31}'+
  '.x-ov{position:fixed;inset:0;z-index:95;background:rgba(10,12,15,.7);display:flex;align-items:center;justify-content:center;padding:14px;transition:opacity .25s}'+
  '.x-ov.out{opacity:0}'+
  '.x-ov-b{background:#fff;border-radius:14px;padding:16px;max-width:520px;width:100%;max-height:88vh;overflow:auto}'+
  '.x-ov-b h3{margin:0 0 4px;font-size:17px}'+
  '.x-ov-n{margin:0 0 12px;font-size:12.5px;color:#6c7480}'+
  '.x-ov-q{margin-bottom:12px;border-bottom:1px solid #eee;padding-bottom:10px}'+
  '.x-ov-q p{margin:0 0 7px;font-size:14px;line-height:1.55}'+
  '.x-ov-o{display:block;width:100%;text-align:right;margin-bottom:6px;background:#f7f6f3;border:1px solid #e3e4e8;border-radius:9px;padding:8px 10px;font-size:13px;cursor:pointer;font-family:inherit;color:#14161a}'+
  '.x-ov-o.sel{opacity:.55}.x-ov-o.picked{opacity:1;border-color:#0f766e;background:#e6f2f0;font-weight:700}'+
  '.x-ov-go{width:100%;text-align:center;margin-top:4px}.x-ov-go[disabled]{opacity:.45;cursor:not-allowed}'+
  '.x-hit{outline:2px solid #a85a06;outline-offset:6px;border-radius:10px}'+
  'html[data-theme="dark"] .x-panel-b{background:#15181d;color:#e8eaed}'+
  'html[data-theme="dark"] .x-err{background:#1b1f25;border-color:#2b313a}'+
  'html[data-theme="dark"] .x-explain{background:#1b1f25;border-color:#2b313a}'+
  'html[data-theme="dark"] .x-ov-b{background:#15181d;color:#e8eaed}'+
  'html[data-theme="dark"] .x-ov-o{background:#1b1f25;border-color:#2b313a;color:#e8eaed}'+
  'html[data-theme="dark"] .x-explain textarea{background:#0f1115;border-color:#2b313a;color:#e8eaed}';
  document.head.appendChild(st);

  /* تسجيل كل إجابة: بنحفظ نص السؤال والإجابة الصح وقت الإجابة، فمفيش حاجة محتاجة تحميل بعدين */
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.opt'):null; if(!btn)return;
    var q=btn.closest('.q'); if(!q)return;
    var all=[].slice.call(document.querySelectorAll('.q')), qi=all.indexOf(q); if(qi<0)return;
    var opts=[].slice.call(q.querySelectorAll('.opt')), k=opts.indexOf(btn); if(k<0)return;
    var a=parseInt(q.getAttribute('data-answer'),10);
    S.a.push({p:DPATH,t:DTITLE,q:qText(q),ok:k===a?1:0,ca:(opts[a]||{}).textContent?opts[a].textContent.trim():'',
              why:q.getAttribute('data-why')||'',n:qi,ts:Date.now()});
    if(S.a.length>900)S.a=S.a.slice(-900);
    wr(S);
  });

  var pbtn=document.createElement('button');
  pbtn.className='x-fab x-fab-study'; pbtn.type='button'; pbtn.title='دفتر الأخطاء والإتقان'; pbtn.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C10.6 5.2 8.6 4.6 6.2 4.6H4v13.2h2.2c2.4 0 4.4.6 5.8 1.9 1.4-1.3 3.4-1.9 5.8-1.9H20V4.6h-2.2c-2.4 0-4.4.6-5.8 1.9z"/><path d="M12 6.5v13.2"/></svg>';
  document.body.appendChild(pbtn);
  var panel=document.createElement('div'); panel.className='x-panel'; panel.setAttribute('aria-hidden','true');
  panel.innerHTML='<div class="x-panel-b"></div>';
  document.body.appendChild(panel);
  panel.onclick=function(e){ if(e.target===panel) panel.classList.remove('on'); };
  pbtn.onclick=function(){ panel.classList.add('on'); render(); };

  var TAGS=null;
  var RULES=[["helpdesk",["help desk","helpdesk"]],["roadmap",["roadmap"]],["windows",["windows","ويندوز"]],["network",["network","شبك","dns","dhcp"]],["security",["security","أمن","cyber"]],["career",["cv","interview","إنترفيو","راتب"]],["accounting",["acc","accounting","محاسب"]],["inventory",["inv","inventory","مخزون"]],["purchases",["pur","purchase","شراء"]],["sales",["sale","مبيعات"]],["manufacturing",["mrp","manufactur","تصنيع"]],["finance",["finance","مالي"]],["odoo",["odoo","أودو"]]];
  function derive(it){
    var s=((it.title||"")+" "+(it.extra||"")).toLowerCase(), out=[];
    RULES.forEach(function(r){ if(r[1].some(function(k){return s.indexOf(k)>-1;}) && out.indexOf(r[0])<0) out.push(r[0]); });
    return out.slice(0,4);
  }
  function loadTags(cb){
    if(TAGS){cb(TAGS);return;}
    fetch(SITE+'data.js',{cache:'force-cache'}).then(function(r){return r.text();}).then(function(t){
      var map={}, d=JSON.parse(t.slice(t.indexOf('{')).replace(/;\s*$/,''));
      (d.groups||[]).forEach(function(g){(g.items||[]).forEach(function(it){
        if(it.url){map[pathOf(it.url)]={tags:(it.tags&&it.tags.length)?it.tags:derive(it)};}
      });});
      TAGS=map; cb(map);
    }).catch(function(){TAGS={};cb(TAGS);});
  }

  function render(){
    var body=panel.querySelector('.x-panel-b'), h='';
    var tagTot={},tagOk={},hTot=0,hOk=0,seen={},errs=[];
    S.a.forEach(function(x){
      hTot++; if(x.ok)hOk++;
      var tg=(TAGS&&TAGS[x.p]&&TAGS[x.p].tags&&TAGS[x.p].tags.length)?TAGS[x.p].tags:['عام'];
      tg.forEach(function(t){tagTot[t]=(tagTot[t]||0)+1; if(x.ok)tagOk[t]=(tagOk[t]||0)+1;});
    });
    S.a.slice().reverse().forEach(function(x){var k=x.p+'#'+x.n; if(seen[k])return; seen[k]=1; if(!x.ok)errs.push(x);});
    h+='<div class="x-panel-top"><b>مذاكرتك</b><button type="button" class="x-panel-x" aria-label="إغلاق">×</button></div>';
    h+='<p class="x-sum">جاوبت '+hTot+' سؤال، صح '+hOk+' ('+(hTot?Math.round(100*hOk/hTot):0)+'%) · غلط '+errs.length+'</p>';
    h+='<h4>إتقانك بالموضوع</h4>';
    var tags=Object.keys(tagTot).sort(function(a,c){return tagTot[c]-tagTot[a];});
    if(!tags.length) h+='<p class="x-empty">لسه مجاوبتش أسئلة. خلّص كويز أي ملخص وهتلاقي هنا إتقانك بالموضوع.</p>';
    tags.forEach(function(t){
      var pct=Math.round(100*tagOk[t]/tagTot[t]);
      h+='<div class="x-mast"><div class="x-mast-t"><span>'+esc(t)+'</span><span dir="ltr">'+pct+'% · '+tagOk[t]+'/'+tagTot[t]+'</span></div><div class="x-mast-bar"><i style="width:'+pct+'%"></i></div></div>';
    });
    h+='<h4>راجع أخطاءك</h4>';
    if(!errs.length) h+='<p class="x-empty">مفيش أخطاء مسجّلة. 👌</p>';
    errs.slice(0,40).forEach(function(x){
      h+='<div class="x-err"><a href="'+esc(x.p)+'?e='+x.n+'">'+esc(x.t)+'</a>'+
         '<p class="x-err-q">'+esc(x.q)+'</p>'+
         (x.ca?'<p class="x-err-a">الصح: '+esc(x.ca)+'</p>':'')+
         (x.why?'<p class="x-err-w">'+esc(x.why)+'</p>':'')+'</div>';
    });
    h+='<div class="x-row"><a class="x-btn" href="'+SITE+'interview.html?d='+encodeURIComponent(DPATH)+'">🎤 بطاقة إنترفيو للملخص ده</a>'+
       '<a class="x-btn x-btn2" href="'+SITE+'">⌂ كل الملخصات</a></div>';
    body.innerHTML=h;
    body.querySelector('.x-panel-x').onclick=function(){panel.classList.remove('on');};
    loadTags(function(){ if(TAGS && !panel.getAttribute('data-tagged')){ panel.setAttribute('data-tagged','1'); render(); } });
  }

  /* Pretest: 3 أسئلة تخمين قبل ما تبدأ — مش بتتحسب */
  function pretest(){
    var qs=[].slice.call(document.querySelectorAll('.q'));
    if(qs.length<3) return;
    var idx=qs.map(function(_,i){return i;});
    for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=idx[i];idx[i]=idx[j];idx[j]=tmp;}
    var pick=idx.slice(0,3), n=0;
    var ov=document.createElement('div'); ov.className='x-ov';
    var box=document.createElement('div'); box.className='x-ov-b';
    var html='<h3>قبل ما تبدأ: خمّن</h3><p class="x-ov-n">3 أسئلة من غير تصحيح ومش بتتحسب. الغرض تعرف انت داخل تعرف إيه.</p>';
    pick.forEach(function(qi,ix){
      var q=qs[qi], opts=[].slice.call(q.querySelectorAll('.opt'));
      html+='<div class="x-ov-q" data-qi="'+qi+'"><p><b>'+(ix+1)+'.</b> '+esc(qText(q))+'</p>';
      opts.forEach(function(o,k){html+='<button type="button" class="x-ov-o" data-k="'+k+'">'+esc(o.textContent.trim())+'</button>';});
      html+='</div>';
    });
    html+='<button type="button" class="x-btn x-ov-go" disabled>يلا نبدأ ←</button>';
    box.innerHTML=html; ov.appendChild(box); document.body.appendChild(ov);
    box.addEventListener('click',function(e){
      var o=e.target.closest('.x-ov-o');
      if(o){
        var w=o.closest('.x-ov-q'); if(w.getAttribute('data-done'))return;
        w.setAttribute('data-done','1');
        [].slice.call(w.querySelectorAll('.x-ov-o')).forEach(function(x){x.classList.add('sel');});
        o.classList.add('picked'); n++;
        if(n===pick.length) box.querySelector('.x-ov-go').disabled=false;
      }
      var go=e.target.closest('.x-ov-go');
      if(go && !go.disabled){
        S.seen['pre:'+DPATH]=1; wr(S);
        ov.classList.add('out'); setTimeout(function(){ov.remove();},260);
      }
    });
  }

  /* «اشرحها بكلامك» + الوصول لسؤال معيّن (?e=N) */
  var quiz=document.getElementById('quiz');
  if(quiz && !document.querySelector('.x-explain')){
    var box=document.createElement('div'); box.className='x-explain';
    box.innerHTML='<h4>اشرحها بكلامك</h4><p>اكتب الفكرة الأساسية في 2–3 سطور من غير ما تبص للملخص. ده أقوى اختبار فهم.</p>'+
      '<textarea rows="3" placeholder="الفكرة في سطور…"></textarea>'+
      '<div class="x-row"><button type="button" class="x-btn x-save">احفظ</button><span class="x-msg"></span></div>';
    quiz.parentNode.insertBefore(box,quiz.nextSibling);
    var ta=box.querySelector('textarea'), msg=box.querySelector('.x-msg');
    ta.value=S.note[DPATH]||'';
    box.querySelector('.x-save').onclick=function(){
      S.note[DPATH]=ta.value; wr(S);
      msg.textContent='اتحفظ ✓'; setTimeout(function(){msg.textContent='';},1600);
    };
  }
  var em=/[?&]e=(\d+)/.exec(location.search);
  if(em){
    var qq=[].slice.call(document.querySelectorAll('.q'))[parseInt(em[1],10)];
    if(qq){ qq.classList.add('x-hit'); setTimeout(function(){qq.scrollIntoView({block:'center'});},350); }
  }
  if(!S.seen['pre:'+DPATH]) pretest();
})();
