(function(){
  var de=document.documentElement; de.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAV=[]; try{NAV=JSON.parse(document.getElementById('nav-data').textContent)}catch(e){}

  /* mobile drawer */
  var drawer=document.getElementById('drawer'), burger=document.getElementById('burger');
  var bg=function(){return document.querySelectorAll('.site-header,#main,.foot,.wa-float,.notice-bar,.mbar,.skip')};
  function setDrawer(o){ if(!drawer)return; bg().forEach(function(n){n.toggleAttribute('inert',o)}); drawer.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); document.body.classList.toggle('lock',o); drawer.toggleAttribute('inert',!o); if(o){var c=drawer.querySelector('.close'); if(c)c.focus();} else burger.focus(); }
  if(drawer){ drawer.toggleAttribute('inert',true);
    burger.addEventListener('click',function(){setDrawer(true)});
    drawer.querySelector('.close').addEventListener('click',function(){setDrawer(false)});
    drawer.addEventListener('click',function(e){ if(e.target.closest('a'))setDrawer(false); });
    drawer.querySelectorAll('.acc-row>button').forEach(function(b){
      b.addEventListener('click',function(){
        var p=document.getElementById(b.getAttribute('aria-controls')); var o=b.getAttribute('aria-expanded')!=='true';
        b.setAttribute('aria-expanded',o); p.classList.toggle('open',o);
        p.querySelectorAll('a').forEach(function(a){a.tabIndex=o?0:-1});
      });
    });
    drawer.querySelectorAll('.acc-panel a').forEach(function(a){a.tabIndex=-1});
  }
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    if(drawer&&drawer.classList.contains('open'))setDrawer(false);
    var s=document.getElementById('suggest'); if(s)s.hidden=true;
    var f=document.activeElement, li=f&&f.closest&&f.closest('.catnav li');
    if(li&&f.closest('.mega')){ li.querySelector(':scope>a').focus(); }
  });

  /* if the category rail cannot fit on one line (fonts, zoom, narrow desktop), fall back to the menu drawer */
  var fitRail=function(){ de.classList.remove('rail-off'); var nav=document.querySelector('.catnav'), u=nav&&nav.querySelector('ul'); if(u&&getComputedStyle(nav).display!=='none'&&u.scrollWidth>u.clientWidth+1)de.classList.add('rail-off'); };
  var rt=0; fitRail(); addEventListener('resize',function(){cancelAnimationFrame(rt);rt=requestAnimationFrame(fitRail)}); if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitRail);

  /* header shadow once the page scrolls */
  var hd=document.querySelector('.site-header');
  if(hd){ var sc=function(){var on=hd.classList.contains('scrolled');if(!on&&scrollY>80)hd.classList.add('scrolled');else if(on&&scrollY<10)hd.classList.remove('scrolled');}; addEventListener('scroll',sc,{passive:true}); sc(); }

  /* search across categories and subcategories (no product data is invented) */
  var q=document.getElementById('q'), box=document.getElementById('suggest');
  if(q&&box){
    var idx=[]; NAV.forEach(function(c){ idx.push({n:c.name,u:c.url,t:'Category'}); c.subs.forEach(function(s){ idx.push({n:s.name,u:s.url,t:c.name}); }); });
    var wa=q.dataset.wa;
    var render=function(){
      var v=q.value.trim().toLowerCase(); if(v.length<2){box.hidden=true;return;}
      var m=idx.filter(function(i){return i.n.toLowerCase().indexOf(v)>-1}).slice(0,8);
      box.innerHTML='';
      if(!m.length){ var a=document.createElement('a'); a.href=wa+encodeURIComponent('Hello Sawe Sports Solutions, do you have '+q.value.trim()+' in stock?'); a.target='_blank'; a.rel='noopener'; var sp=document.createElement('span'); sp.textContent='Not listed? Ask us about “'+q.value.trim()+'” on WhatsApp'; a.appendChild(sp); box.appendChild(a); }
      m.forEach(function(i){ var a=document.createElement('a'); a.href=i.u; var s=document.createElement('span'); s.textContent=i.n; var t=document.createElement('small'); t.textContent=i.t; a.appendChild(s); a.appendChild(t); box.appendChild(a); });
      box.hidden=false;
    };
    q.addEventListener('input',render); q.addEventListener('focus',render);
    q.form.addEventListener('submit',function(e){ e.preventDefault(); var f=box.querySelector('a'); if(!f)return; if(f.target==='_blank') window.open(f.href,'_blank','noopener'); else location.href=f.getAttribute('href'); });
    document.addEventListener('click',function(e){ if(!e.target.closest('.search'))box.hidden=true; });
  }

  /* scroll reveal: one calm entrance, once */
  var rv=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('in'); io.unobserve(en.target);} })},{rootMargin:'0px 0px -8% 0px',threshold:.05});
    rv.forEach(function(el){io.observe(el)});
    setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},4000);
  } else rv.forEach(function(el){el.classList.add('in')});

  /* v3: staggered reveals and image fade-ins */
  var rv2=[].slice.call(document.querySelectorAll('.subcard,.svc,.dcard,.steps li,.shot,.tile:not(.px),.sec-head,.info,.mapcard,.rev'));
  rv2.forEach(function(el,i){var sib=el.parentNode?[].indexOf.call(el.parentNode.children,el):0;el.classList.add('rv2');el.dataset.d=Math.min(sib%4,3)*70;});
  if('IntersectionObserver' in window && !reduce){
    var io2=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.style.transitionDelay=t.dataset.d+'ms';t.classList.add('in');io2.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},900);}})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
    rv2.forEach(function(el){io2.observe(el)});
  } else rv2.forEach(function(el){el.classList.add('in')});
  [].forEach.call(document.querySelectorAll('.thumb img,.shot img'),function(im){var ok=function(){im.classList.add('ld')};if(im.complete)ok();else{im.addEventListener('load',ok);im.addEventListener('error',ok);}});


  /* v4: hero wallpaper fade, order buttons, lightbox, reviews */
  var WA='https://wa.me/254726079996?text=';
  [].forEach.call(document.querySelectorAll('.hero,.cat-hero,.about-hero'),function(h){var d=document.createElement('div');d.className='hero-bg'+(h.classList.contains('hero')?'':' soft');d.setAttribute('aria-hidden','true');h.insertBefore(d,h.firstChild);});
  var heroEl=document.querySelector('.hero,.cat-hero,.about-hero'),bgEl=heroEl&&heroEl.querySelector('.hero-bg');
  if(bgEl&&!reduce){var bt=false,fade=function(){bt=false;var h=heroEl.offsetHeight||600;bgEl.style.setProperty('--bgo',Math.max(0,1-scrollY/(h*.75)).toFixed(3));};addEventListener('scroll',function(){if(!bt){bt=true;requestAnimationFrame(fade);}},{passive:true});fade();}
  var nameOf=function(im){var a=im.getAttribute('alt');if(a)return a;var c=im.closest('.subcard');return c?c.querySelector('h2').textContent:'this item';};
  var orderUrl=function(n){return WA+encodeURIComponent('Hello Sawe Sports Solutions, I would like to order: '+n+'. Please share the price and delivery options.');};
  [].forEach.call(document.querySelectorAll('.shot'),function(sh){var im=sh.querySelector('img');if(!im)return;var n=nameOf(im);var c=document.createElement('div');c.className='cap';c.textContent=n;var a=document.createElement('a');a.className='btn btn-wa shot-order';a.href=orderUrl(n);a.target='_blank';a.rel='noopener';a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-wa"/></svg> Order now';sh.appendChild(c);sh.appendChild(a);});
  [].forEach.call(document.querySelectorAll('.tile'),function(t){var sp=t.querySelector('span'),n=sp?sp.textContent.replace(/^(\S+\s?)/,function(x){return x}):'this item';var sm=t.querySelector('small');var nm=sp?(sm?sp.textContent.slice(sm.textContent.length):sp.textContent):'';var label=(sm?sm.textContent+' - ':'')+nm;var w=document.createElement('div');w.className='tilewrap';t.parentNode.insertBefore(w,t);w.appendChild(t);var a=document.createElement('a');a.className='btn btn-wa tile-order';a.href=orderUrl(label);a.target='_blank';a.rel='noopener';a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-wa"/></svg> Order now';w.appendChild(a);});
  var items=[].slice.call(document.querySelectorAll('.thumb:has(img),.shot')),lb=document.getElementById('lb'),cur=0,lastF=null;
  items.forEach(function(it,i){it.tabIndex=0;it.setAttribute('role','button');it.setAttribute('aria-label','View '+nameOf(it.querySelector('img'))+' larger');it.addEventListener('click',function(e){if(e.target.closest('.shot-order'))return;e.preventDefault();open(i);});it.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.target.closest('.shot-order')){e.preventDefault();open(i);}});});
  var lbImg=lb.querySelector('.lb-stage img');
  function show(i){cur=(i+items.length)%items.length;var im=items[cur].querySelector('img'),n=nameOf(im);lbImg.src=im.currentSrc||im.src;lbImg.alt=n;lb.querySelector('.lb-cap').textContent=n;lb.querySelector('.lb-count').textContent=(cur+1)+' / '+items.length;lb.querySelector('.btn').href=orderUrl(n);}
  function open(i){lastF=document.activeElement;show(i);lb.classList.add('open');document.body.classList.add('lock');[].forEach.call(document.querySelectorAll('.site-header,#main,.foot,.mbar,.wa-float,.notice-bar'),function(n){n.setAttribute('inert','')});lb.querySelector('.lb-x').focus();}
  function close(){lb.classList.remove('open');document.body.classList.remove('lock');[].forEach.call(document.querySelectorAll('.site-header,#main,.foot,.mbar,.wa-float,.notice-bar'),function(n){n.removeAttribute('inert')});if(lastF)lastF.focus();}
  if(items.length){lb.querySelector('.lb-x').addEventListener('click',close);lb.querySelector('.lb-prev').addEventListener('click',function(){show(cur-1)});lb.querySelector('.lb-next').addEventListener('click',function(){show(cur+1)});lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-stage'))close();});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);});
    var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1));});}
  /* reviews: paste real customer feedback here, e.g. {t:'Fast delivery to Nakuru, boots fit perfectly.',n:'Name',p:'Town'} */
  var REVIEWS=[
    {n:'James M.',tag:'Sportswear',t:'Excellent quality and a great shopping experience. The sportswear looks amazing, feels comfortable, and is perfect for my training sessions.'},
    {n:'Brian K.',tag:'Football',t:'I was looking for reliable football equipment, and this store has a great selection. The products are exactly what players need for training and match days.'},
    {n:'Ann W.',tag:'Fitness',t:'A convenient place to shop for fitness essentials. I love having different options to choose from, whether I am working out at home or at the gym.'},
    {n:'David O.',tag:'Sports equipment',t:'The variety of sports equipment makes it easier to find what you need in one place. A promising choice for anyone serious about sports and fitness.'}
  ];
  var rb=document.querySelector('.reviews');if(rb&&REVIEWS.length){REVIEWS.slice().reverse().forEach(function(r){var f=document.createElement('figure');f.className='rev';var top=document.createElement('div');top.className='rev-top';var av=document.createElement('span');av.className='rev-av';av.setAttribute('aria-hidden','true');av.textContent=r.n.split(' ').map(function(w){return w.charAt(0)}).join('').slice(0,2).toUpperCase();var who=document.createElement('div');var nm=document.createElement('b');nm.textContent=r.n;var st=document.createElement('span');st.className='rev-stars';st.setAttribute('role','img');st.setAttribute('aria-label','5 out of 5 stars');st.textContent='\u2605\u2605\u2605\u2605\u2605';who.appendChild(nm);who.appendChild(st);top.appendChild(av);top.appendChild(who);var tg=document.createElement('span');tg.className='rev-tag';tg.textContent=r.tag;var q=document.createElement('blockquote');q.textContent=r.t;f.appendChild(top);f.appendChild(tg);f.appendChild(q);rb.insertBefore(f,rb.firstChild);});}

  /* transform-only parallax. Scroll: layers inside [data-parallax] drift by depth. Pointer (hero, mouse only): a few px of lateral drift. */
  var secs=[].slice.call(document.querySelectorAll('[data-parallax]'));
  if(secs.length && !reduce){
    var vis=new Set(), ticking=false, mx=0;
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){ e.isIntersecting?vis.add(e.target):vis.delete(e.target); }); frame();},{rootMargin:'20% 0px'});
    secs.forEach(function(s){vio.observe(s)});
    var paint=function(){
      ticking=false; var vh=innerHeight, k=innerWidth<700?.55:1;
      vis.forEach(function(s){
        var r=s.getBoundingClientRect(), off=Math.max(-vh*.7,Math.min(vh*.7,r.top+r.height/2-vh/2));
        s.querySelectorAll('[data-depth]').forEach(function(l){
          var d=parseFloat(l.dataset.depth);
          l.style.setProperty('--py',(-off*d*k).toFixed(1)+'px');
          if(l.dataset.pointer) l.style.setProperty('--mx',(mx*d*-60).toFixed(1)+'px');
        });
      });
    };
    var frame=function(){ if(!ticking){ticking=true;requestAnimationFrame(paint);} };
    addEventListener('scroll',frame,{passive:true}); addEventListener('resize',frame);
    var hero=document.querySelector('.hero');
    if(hero && window.matchMedia('(pointer:fine)').matches){
      hero.addEventListener('pointermove',function(e){ var r=hero.getBoundingClientRect(); mx=(e.clientX-r.left)/r.width-.5; frame(); });
    }
    frame();
  }

  /* cookie notice: this site sets no cookies; remembers the dismissal locally */
  var nb=document.getElementById('notice-bar');
  if(nb){
    var seen=false; try{seen=localStorage.getItem('sawe-notice')==='1'}catch(e){}
    if(!seen){ nb.hidden=false; setTimeout(function(){nb.classList.add('show')},3500);
      nb.querySelector('button').addEventListener('click',function(){ nb.classList.remove('show'); try{localStorage.setItem('sawe-notice','1')}catch(e){} setTimeout(function(){nb.hidden=true},320); }); }
  }

  /* map loads only when asked (self-hosted build), so no Google cookies are set before a choice */
  var mb=document.getElementById('load-map');
  if(mb){ mb.addEventListener('click',function(){ var f=document.createElement('iframe'); f.src=mb.dataset.src; f.title='Map showing Sawe Sports Solutions in Nakuru'; f.loading='lazy'; f.referrerPolicy='no-referrer-when-downgrade'; f.allowFullscreen=true; mb.closest('.mapwrap').querySelector('.mapcard').appendChild(f); mb.closest('.map-cta').hidden=true; }); }
})();
