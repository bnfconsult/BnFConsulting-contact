// Mesure d'audience : Google Analytics ne se charge qu'après l'accord du visiteur.
// Le choix est gardé 6 mois dans le navigateur et reste modifiable en bas de page.
(function(){
  var ID='G-SS92XFM5CQ',CLE='bnf-cookies',DUREE=182*864e5,en=/^en/.test(document.documentElement.lang),memo=null,charge=false;
  var T=en?{titre:'Cookies',texte:'May we measure visits with Google Analytics, to improve this site?',oui:'Accept',non:'Decline',plus:'Learn more',gerer:'Manage cookies',url:'/en/legal.html#cookies'}
    :{titre:'Cookies',texte:'Pouvons-nous mesurer les visites avec Google Analytics, pour améliorer ce site ?',oui:'Accepter',non:'Refuser',plus:'En savoir plus',gerer:'Gérer les cookies',url:'/mentions-legales.html#cookies'};
  function lire(){
    try{var c=JSON.parse(localStorage.getItem(CLE));if(c&&Date.now()-c.date<DUREE)return c.choix}catch(e){}
    return memo;
  }
  function garder(choix){memo=choix;try{localStorage.setItem(CLE,JSON.stringify({choix:choix,date:Date.now()}))}catch(e){}}
  function mesurer(){
    window['ga-disable-'+ID]=false;
    if(charge)return;
    charge=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());window.gtag('config',ID);
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
  }
  function effacer(){
    window['ga-disable-'+ID]=true;
    var h=location.hostname,domaines=['',h,'.'+h,'.'+h.replace(/^www\./,'')];
    document.cookie.split(';').forEach(function(c){
      var n=c.split('=')[0].trim();
      if(/^_ga/.test(n))domaines.forEach(function(d){document.cookie=n+'=;Max-Age=0;path=/'+(d?';domain='+d:'')});
    });
  }
  function ouvrir(focus){
    var b=document.getElementById('bnf-ck');
    if(!b){
      b=document.createElement('section');b.id='bnf-ck';b.setAttribute('aria-label',T.titre);
      b.innerHTML='<p>'+T.texte+' <a href="'+T.url+'">'+T.plus+'</a></p><div><button type="button" data-c="non">'+T.non+'</button><button type="button" data-c="oui">'+T.oui+'</button></div>';
      b.addEventListener('click',function(e){
        var c=e.target.getAttribute('data-c');if(!c)return;
        garder(c);b.remove();
        if(c==='oui')mesurer();else effacer();
      });
      document.body.appendChild(b);
    }
    if(focus)b.querySelector('button').focus();
  }
  function demarrer(){
    var st=document.createElement('style');
    st.textContent='#bnf-ck{position:fixed;z-index:2147483000;left:50%;bottom:calc(var(--tabs,0px) + 16px);transform:translateX(-50%);box-sizing:border-box;width:min(720px,calc(100vw - 24px));display:flex;align-items:center;gap:14px 24px;padding:16px 18px 16px 22px;border-radius:20px;background:#07131f;color:#fff;border:1px solid rgba(255,255,255,.16);box-shadow:0 16px 44px rgba(0,0,0,.35);font:400 14px/1.5 Montserrat,system-ui,sans-serif;text-align:left}'
      +'#bnf-ck p{flex:1;margin:0;padding:0;font:inherit;color:inherit;max-width:none}#bnf-ck a{color:#7FD6E4;text-decoration:underline;text-underline-offset:3px}'
      +'#bnf-ck div{display:flex;gap:10px;flex:none}#bnf-ck button{all:unset;box-sizing:border-box;cursor:pointer;min-width:112px;min-height:44px;padding:0 18px;border-radius:999px;background:#fff;color:#07131f;font:600 14px/44px Montserrat,system-ui,sans-serif;text-align:center}'
      +'#bnf-ck button:hover{background:#d9f1f5}#bnf-ck button:focus-visible,#bnf-ck a:focus-visible{outline:3px solid #7FD6E4;outline-offset:2px}'
      +'.bnf-ck-lien{cursor:pointer}@media(max-width:620px){#bnf-ck{flex-direction:column;align-items:stretch;padding:16px}#bnf-ck div button{flex:1;min-width:0}}@media print{#bnf-ck{display:none}}';
    document.head.appendChild(st);
    // Lien permanent à côté des mentions légales, pour changer d'avis.
    var l=[].filter.call(document.querySelectorAll('a[href$="mentions-legales.html"],a[href$="/legal.html"]'),function(a){return !a.hreflang});
    l.forEach(function(a){
      var g=a.cloneNode(false);g.textContent=T.gerer;g.href='#cookies';g.classList.add('bnf-ck-lien');g.setAttribute('role','button');
      g.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();ouvrir(true)});
      a.after(document.createTextNode(/flex|grid/.test(getComputedStyle(a.parentNode).display)?' ':' · '),g);
    });
    if(!lire())ouvrir(false);
  }
  if(lire()==='oui')mesurer();else effacer();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',demarrer);else demarrer();
})();
