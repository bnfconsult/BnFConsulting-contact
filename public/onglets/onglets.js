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
    // Telephones et notification : une seule ouverture, a l'arrivee dans l'ecran.
    var entree=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vu');entree.unobserve(e.target)}})},{threshold:.25});
    document.querySelectorAll('.scene,.fe,.encart .nv-stage').forEach(function(s){entree.observe(s)});
    // Frame Events : les ecrans glissent tant que le telephone est visible.
    document.querySelectorAll('.fe').forEach(function(f){
      var pas=[].slice.call(f.querySelectorAll('.fe-pas button')),i=0,t=0;
      var va=function(n){i=n;f.style.setProperty('--i',n);pas.forEach(function(b,j){b.setAttribute('aria-pressed',j===n)})};
      var joue=function(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){va((i+1)%pas.length)},2800)};
      pas.forEach(function(b,j){b.addEventListener('click',function(){va(j);joue()})});
      new IntersectionObserver(function(es){es[es.length-1].isIntersecting?joue():clearInterval(t)},{threshold:.3}).observe(f);
    });
    segs.forEach(function(b,i){
      b.addEventListener('click',function(){seg(b.dataset.seg);scrollTo({top:0,behavior:'instant'});history.replaceState(null,'',b.dataset.seg==='app'?'#nouveau-app':'#services')});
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
