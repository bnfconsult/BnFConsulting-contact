// Onglets du bas et ecrans de l'accueil. Sans JavaScript, la page reste entiere.
(function(){
  var html=document.documentElement,head=document.querySelector('.dchead'),petit=matchMedia('(max-width:960px)');
  var en=html.lang.slice(0,2)==='en',wait=0;
  function plein(){wait=0;if(head)head.classList.toggle('plein',scrollY>8||(html.dataset.vue&&html.dataset.vue!=='accueil'))}
  addEventListener('scroll',function(){if(!wait){wait=1;requestAnimationFrame(plein)}},{passive:true});
  if(html.dataset.vue){
    var tabs=[].slice.call(document.querySelectorAll('.onglets a'));
    var segs=[].slice.call(document.querySelectorAll('.seg button'));
    var seg=function(nom){segs.forEach(function(b){var on=b.dataset.seg===nom;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on})};
    var aller=function(hash,carte){
      var id=decodeURIComponent((hash||'').slice(1)),vue=window.bnfVue(hash),avant=html.dataset.vue;
      html.dataset.vue=vue;
      tabs.forEach(function(a){a.dataset.onglet===vue?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
      if(id==='tarifs'||id==='formules')id='autres';
      if(vue==='services'&&id!=='autres')seg(id==='nouveau-app'?'app':'services');
      if(carte){var d=document.getElementById('carte-'+carte);if(d)d.open=true}
      var el=id&&document.getElementById(id),y=0;
      if(el&&el.getClientRects().length&&id!=='top')y=el.getBoundingClientRect().top+scrollY-64;
      scrollTo({top:y,behavior:'instant'});
      if(avant!==vue)dispatchEvent(new Event('resize'));
      avance();
      plein();
    };
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]');
      if(!a||!petit.matches||e.metaKey||e.ctrlKey||a.target)return;
      var u=new URL(a.href);
      if(u.origin!==location.origin||u.pathname!==location.pathname||(!u.hash&&!a.dataset.onglet))return;
      e.preventDefault();
      if(u.hash!==location.hash)history.pushState(null,'',u.pathname+u.hash);
      aller(u.hash,a.dataset.ouvre);
    });
    addEventListener('popstate',function(){if(petit.matches)aller(location.hash)});
    // Telephones : ils s'ouvrent en eventail au fil du defilement.
    var calme=matchMedia('(prefers-reduced-motion: reduce)').matches,att=0;
    var scenes=[].slice.call(document.querySelectorAll('.scene')),note=document.querySelector('.encart .nv-stage');
    var avance=function(){att=0;if(!petit.matches||html.dataset.vue!=='services')return;
      scenes.forEach(function(s,i){var r=s.getBoundingClientRect();if(!r.height)return;
        var pin=r.height-s.firstElementChild.offsetHeight,avant=i?innerHeight*.45:(s.offsetTop-64),p=calme?1:(avant+64-r.top)/(avant+pin*.75);
        s.style.setProperty('--p',Math.min(1,Math.max(0,p)).toFixed(3))});
      if(note){var n=note.getBoundingClientRect();note.style.setProperty('--p',calme?1:Math.min(1,Math.max(0,(innerHeight-n.top)/(innerHeight*.8))).toFixed(3))}
    };
    addEventListener('scroll',function(){if(!att){att=1;requestAnimationFrame(avance)}},{passive:true});addEventListener('resize',avance);
    document.querySelectorAll('.tel [data-pl]').forEach(function(p){
      var sl=[].slice.call(p.querySelectorAll('.sl')),i=-1,t=0,vu=false;
      function montre(el){p.querySelectorAll('.on').forEach(function(x){x.classList.remove('on')});el.classList.add('on')}
      function suite(){i=(i+1)%sl.length;montre(sl[i]);clearTimeout(t);t=vu?setTimeout(suite,2800):0}
      if(calme){suite();return}
      new IntersectionObserver(function(es){es.forEach(function(e){vu=e.isIntersecting;clearTimeout(t);t=0;if(!vu)return;if(i<0){montre(p.querySelector('.in'));t=setTimeout(suite,2200)}else t=setTimeout(suite,1200)})},{threshold:.35}).observe(p);
    });
    segs.forEach(function(b,i){
      b.addEventListener('click',function(){seg(b.dataset.seg);scrollTo({top:0,behavior:'instant'});avance();history.replaceState(null,'',b.dataset.seg==='app'?'#nouveau-app':'#services')});
      b.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){var n=segs[1-i];n.click();n.focus()}});
    });
    if(petit.matches&&location.hash){aller(location.hash);addEventListener('load',function(){if(scrollY<5||html.dataset.vue!=='accueil')aller(location.hash)})}
  }
  // Formulaires : envoi sans quitter la page, avec confirmation.
  document.querySelectorAll('form[data-envoi]').forEach(function(f){
    var b=f.querySelector('[type=submit]'),m=f.querySelector('[role=status]');
    f.addEventListener('submit',function(e){
      e.preventDefault();b.disabled=true;m.textContent=en?'Sending…':'Envoi en cours…';
      fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
        if(!r.ok)throw 0;f.reset();m.textContent=en?'Thank you, your message has been sent.':'Merci, votre message est bien envoyé.';
      }).catch(function(){m.textContent=en?'Your message could not be sent. Call us on +33 6 68 14 79 15.':"L'envoi n'a pas marché. Appelez-nous au 06 68 14 79 15."}).then(function(){b.disabled=false});
    });
  });
  plein();
})();
