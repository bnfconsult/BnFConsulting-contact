// The ridge is traced in the coordinates of the original 4:3 photograph.
// It hides the distant light while preserving the original image as the fallback.
window.bnfAtmosphere = function(canvas) {
  const ctx=canvas.getContext('2d',{alpha:true})
  if(!ctx)return null
  const ridge=[[0,750],[133,750],[166,714],[203,678],[244,645],[272,626],[306,610],[357,574],[414,543],[450,524],[481,506],[500,492],[518,489],[534,465],[558,459],[575,451],[587,435],[606,419],[616,398],[634,398],[650,394],[663,387],[676,392],[692,376],[714,367],[733,360],[747,345],[773,333],[789,313],[805,298],[840,273],[854,266],[877,250],[888,246],[896,227],[920,209],[932,191],[954,180],[970,157],[1000,158]]
  let seed=127
  const random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
  const sparks=Array.from({length:520},()=>[random(),random(),random(),random(),random()])
  const stars=Array.from({length:265},()=>[random(),random(),random(),random()])
  const tau=Math.PI*2
  let w,h,ratio,small,mobileY,mobileR,scaleM,shiftX,shiftY,mask,light,grain,spread
  const texture=(size,colors)=>{
    const sheet=document.createElement('canvas')
    sheet.width=sheet.height=size
    const c=sheet.getContext('2d'),r=size/2,g=c.createRadialGradient(r,r,0,r,r,r)
    colors.forEach(([at,color])=>g.addColorStop(at,color))
    c.fillStyle=g;c.fillRect(0,0,size,size)
    return sheet
  }
  light=texture(196,[[0,'#fff'],[.04,'#baefff'],[.11,'#53daffd9'],[.28,'#159df17f'],[.66,'#0064fe29'],[1,'#0055ed00']])
  grain=texture(32,[[0,'#fff'],[.2,'#d7faff'],[.45,'#68deff80'],[1,'#229fff00']])
  spread=texture(512,[[0,'#006fff00'],[.44,'#0860cf0d'],[.63,'#008bf650'],[.696,'#00a4ff90'],[.716,'#7aeaffd0'],[.738,'#009bff8a'],[.79,'#0074e342'],[1,'#002be000']])
  let key=''
  function resize(){
    const copyTop=document.querySelector('.heroContent')?.offsetTop
    const k=[canvas.clientWidth,canvas.clientHeight,copyTop].join()
    if(!canvas.clientWidth)return // ecran masque
    if(k===key)return // la barre d'adresse du telephone se replie : rien a redessiner
    key=k
    w=canvas.clientWidth;h=canvas.clientHeight
    small=w<=680;ratio=Math.min(devicePixelRatio||1,small?1.5:1.35,1900/w)
    if(small){
      // Telephone : la photo est cadree pour que la crete passe au milieu de l'anneau,
      // comme sur grand ecran. L'anneau tient entre la barre et le titre.
      const header=document.querySelector('.bar').offsetHeight
      const copy=document.querySelector('.heroContent')
      const band=Math.max(120,copy.offsetTop-header)
      mobileR=Math.max(50,Math.min(w*.25,band*.46))
      mobileY=header+band*.54
      scaleM=Math.max(mobileR/150,w*.00142,mobileY/350)
      shiftX=w*.64-738*scaleM;shiftY=mobileY-358*scaleM
      const st=canvas.closest('.panorama').style
      st.setProperty('--mx',shiftX+'px');st.setProperty('--my',shiftY+'px')
      st.setProperty('--mw',1000*scaleM+'px');st.setProperty('--mh',750*scaleM+'px')
    }
    canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    const s=small?scaleM:Math.max(w/1000,h/750),dx=small?shiftX:(w-s*1000)*.5,dy=small?shiftY:(h-s*750)*.2
    mask=new Path2D()
    mask.moveTo(0,0)
    for(const [x,y] of ridge)mask.lineTo(dx+x*s,dy+y*s)
    mask.lineTo(w,0);mask.closePath()
  }
  function glow(tex,x,y,r,alpha=1,ry=r){
    ctx.globalAlpha=Math.min(1,Math.max(0,alpha))
    ctx.drawImage(tex,x-r,y-ry,r*2,ry*2)
  }
  function draw(time,mx,my,scroll,still){
    const t=time*.001
    const open=still?1:1-Math.pow(1-Math.min(1,t/1.65),4)
    const r=(small?mobileR:Math.min(w*.199,h*.286))*(1+.013*Math.sin(t*1.39)+scroll*.17)
    const cx=w*(small?.64:.742)+mx*r*.066
    const cy=(small?mobileY:h*.478)+my*r*.05-scroll*r*.33
    ctx.clearRect(0,0,w,h)
    ctx.globalCompositeOperation='lighter'
    ctx.save()
    ctx.clip(mask)
    glow(spread,cx,cy,r*1.396,.65*open)
    const angle=Math.PI*.64
    const sweep=tau*open
    const arc=(width,color,radius)=>{
      ctx.beginPath();ctx.arc(cx,cy,radius,angle,angle+sweep)
      ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
    }
    ctx.lineCap='round'
    ctx.globalAlpha=.92
    arc(12,'#148bff36',r);arc(6,'#32cfff77',r);arc(2.35,'#ebffff',r)
    arc(.8,'#6be8ffac',r*1.032);arc(.65,'#abe9ffa1',r*.968)
    // Project the streams onto slightly different orbital planes.
    for(let i=0;i<14;i++){
      const phase=t*(i%2?.52:-.39)+i*2.39
      ctx.beginPath()
      for(let j=0;j<=138;j++){
        const a=angle+j/138*sweep
        const local=Math.sin(3*a+phase)*.018+Math.cos(5*a-phase)*.012
        const rr=r*(1+local+(i-7)*.006)
        const x=rr*Math.cos(a),y=rr*Math.sin(a)
        const z=1+Math.sin(phase*.92+a)*.031
        const px=cx+x*z,py=cy+y/z
        j?ctx.lineTo(px,py):ctx.moveTo(px,py)
      }
      ctx.strokeStyle=i%3?'#3eaaff51':'#80faff66';ctx.lineWidth=.65;ctx.stroke()
    }
    for(const [u,v,s,k,z] of sparks){
      const theta=u*tau+t*(.12+v*.45)
      const rr=r*(1+(k-.5)*(.02+.39*s*s)+.018*Math.sin(theta*4+t))
      const x=cx+Math.cos(theta)*rr,y=cy+Math.sin(theta)*rr
      glow(grain,x,y,.5+z*z*2.8,open*(.52+.45*Math.sin(6*t*v+20*k)))
    }
    for(let n=0;n<3;n++){
      const a=angle+Math.min(sweep,(t*.61+2.72+n*2.1)%tau)
      const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r
      const power=n===0?1:.52
      glow(light,x,y,r*.33,power)
      glow(light,x,y,r*.53,power*.85,r*.012)
      glow(light,x,y,r*.011,power*.5,r*.14)
    }
    ctx.restore()
    glow(light,cx-r*.79,cy+r*.54,r*.52,.24*open)
    // Near and distant motes move at different speeds in response to the pointer.
    for(const [x,y,s,k] of stars){
      const px=((x*w+t*(3+s*10)+Math.sin(y*18+t*.5)*7+mx*27*s+w)%w)
      const py=((y*h-t*(2+6*k)+my*20*s+h*99)%h)
      const alpha=(.2+.65*s)*(.68+.3*Math.cos(t*2.8+x*56))*(px<w*.47?.35:1)
      glow(grain,px,py,.55+k*k*2.15,alpha)
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
  }
  resize()
  return {resize,draw}
}

;
(() => {
  'use strict'
  const $ = s => document.querySelector(s)
  const en = document.documentElement.lang.startsWith('en')
  const toggle = $('#toggle'), nav = $('#nav')
  const event = name => document.dispatchEvent(new CustomEvent('bnf:conversion',{detail:{name,language:en?'en':'fr'}}))
  const closeNav = () => {
    toggle.setAttribute('aria-expanded','false')
    nav.classList.remove('open')
  }
  toggle.addEventListener('click',()=>{
    if(nav.classList.contains('open')) return closeNav()
    toggle.setAttribute('aria-expanded','true')
    nav.classList.add('open')
  })
  document.addEventListener('click',e=>{
    if(!e.target.closest('.dchead')||e.target.closest('#nav a')) closeNav()
    if(e.target.closest('[data-event="calendar"]')) event('calendar_click')
  })
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape') return
    if(nav.classList.contains('open')){closeNav();toggle.focus()}
  })
  matchMedia('(max-width:960px)').addEventListener('change',closeNav)
  const film=$('#film')
  if(film){
    const player=film.querySelector('video')
    $('[data-film]').onclick=()=>{film.showModal();player.play().catch(()=>{})}
    film.querySelector('button').onclick=()=>film.close()
    film.onclick=e=>{if(e.target===film)film.close()}
    film.onclose=()=>{player.pause();player.currentTime=0}
  }
})()

;
(() => {
  'use strict'
  const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
  const html=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const compact=matchMedia('(max-width:960px)')
  const pause=one('.motionSwitch'),hero=one('.hero'),film=one('#film')
  const en=html.lang.startsWith('en')
  const clamp=(n,min=0,max=1)=>Math.min(max,Math.max(min,n))
  const progress=null,scenes=all('.landscape')
  const thumbs=all('[data-scene-index]')
  const visible=new Set(), ambient=all('video[data-ambient]')
  let manual=false,stopped=reduce.matches,heroVisible=true,scene=0
  let frame=0,last=0,elapsed=0,x=0,y=0,tx=0,ty=0,parallax=0,scheduled=false
  const atmosphere=hero&&window.bnfAtmosphere?.(one('.corona'))
  const isStill=()=>stopped||document.hidden||film?.open
  // Only decorative clips are managed here. A visitor's film controls always take priority.
  function syncVideo(v) {
    const eligible=!isStill()&&visible.has(v)&&v.getClientRects().length&&v.closest(".current")
    if(!eligible){
      if(!v.paused)v.pause()
      return
    }
    if(!v.hasAttribute('src')){
      v.muted=true;v.defaultMuted=true;v.src=v.dataset.clip
    }
    if(v.paused)v.play().catch(()=>{ /* The poster remains visible if playback is blocked. */ })
  }
  function syncAll(){ambient.forEach(syncVideo)}
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      const el=entry.target
      if(el===hero){heroVisible=entry.isIntersecting;animateIfNeeded()}
      else if(el.matches('video')){entry.isIntersecting?visible.add(el):visible.delete(el);syncVideo(el)}
      else el.classList.toggle('motion-away',!entry.isIntersecting)
    }
  })
  for(const v of ambient){
    observer.observe(v)
  }
  all('.end').forEach(el=>observer.observe(el))
  function animateIfNeeded(){
    if(!atmosphere)return
    if(isStill()||!heroVisible||scene!==0){
      cancelAnimationFrame(frame);frame=0;last=0
      if(stopped)atmosphere.draw(elapsed,0,0,0,true)
    }else if(!frame)frame=requestAnimationFrame(animate)
  }
  function animate(now){
    const delta=last?Math.min(54,now-last):34
    if(delta>=1000/36){
      last=now;elapsed+=delta
      x+=(tx-x)*.095;y+=(ty-y)*.095
      atmosphere.draw(elapsed,x,y,compact.matches?0:parallax,false)
    }
    frame=requestAnimationFrame(animate)
  }
  const near=new Set(),cards=all('.dc .hero,.dc .end')
  const seen=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?near.add(e.target):near.delete(e.target));pause.classList.toggle('off',!near.size)},{threshold:.25})
  cards.forEach(c=>seen.observe(c))
  if(hero){
    observer.observe(hero)
    hero.addEventListener('pointermove',e=>{
      if(!stopped&&e.pointerType!=='touch'){
        tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1
      }
    },{passive:true})
    hero.addEventListener('pointerleave',()=>{tx=ty=0})
    const updateFilm=()=>{syncAll();animateIfNeeded()}
    new MutationObserver(updateFilm).observe(film,{attributes:true,attributeFilter:['open']})
    const choose=i=>{
      if(i===scene)return
      scene=i
      hero.dataset.scene=String(i)
      thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
      scenes.forEach((el,j)=>el.classList.toggle('current',j===i))
      if(!stopped){
        const shot=scenes[i]
        shot.getAnimations().filter(a=>a.id==='exposure').forEach(a=>a.cancel())
        shot.animate([{clipPath:'circle(0% at 75% 48%)',filter:'brightness(1.7)'},{clipPath:'circle(130% at 75% 48%)',filter:'brightness(1)'}],{id:'exposure',duration:1130,easing:'cubic-bezier(.18,.7,.15,1)'})
        if(scene===0)elapsed=0
      }
      animateIfNeeded();syncAll()
    }
    thumbs.forEach((button,i)=>{
      button.onclick=()=>choose(i)
      button.addEventListener('keydown',e=>{
        if(!['ArrowLeft','ArrowRight'].includes(e.key))return
        e.preventDefault()
        const next=(scene+(e.key==='ArrowRight'?1:-1)+thumbs.length)%thumbs.length
        choose(next);thumbs[next].focus()
      })
    })
  }
  const reveals=all('.end h2')
  const appear=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries)if(isIntersecting){
      target.classList.remove('await-view')
      if(!stopped)target.classList.add('entered')
      appear.unobserve(target)
    }
  },{rootMargin:'0px 0px -3% 0px',threshold:0})
  for(const el of reveals){
    if(stopped||el.getBoundingClientRect().top<innerHeight*.86)continue
    el.classList.add('await-view');appear.observe(el)
  }
  function updateScroll(){
    scheduled=false
    const height=innerHeight,top=scrollY
    if(hero){
      parallax=clamp(top/hero.offsetHeight)
      if(parallax<1||stopped){
        const motion=stopped||compact.matches?0:parallax // telephone : le decor defile avec la page, sans a-coups
        one('.panorama').style.transform='translate3d(0,'+motion*16+'%,0) scale('+(1+.13*motion)+')'
        one('.heroContent').style.transform='translate3d(0,'+motion*9+'%,0)'
        one('.heroContent').style.opacity=motion?String(1-clamp((motion-.18)*1.62)):''
      }
    }
  }
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}}
  const resized=()=>{atmosphere?.resize();schedule();animateIfNeeded();syncAll()}
  window.addEventListener('resize',resized,{passive:true})
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('pageshow',resized)
  document.fonts?.ready.then(resized)
  document.addEventListener('visibilitychange',()=>{syncAll();animateIfNeeded()})
  function refreshMotion(){
    stopped=manual||reduce.matches
    html.classList.toggle('paused',stopped)
    const name=stopped?(en?'Resume motion':'Relancer les animations'):(en?'Pause motion':'Mettre les animations en pause')
    pause.setAttribute('aria-label',name);pause.title=name
    if(stopped){
      html.classList.add('settled')
      elapsed=Math.max(elapsed,1800)
      for(const el of reveals){el.classList.remove('await-view','entered');appear.unobserve(el)}
      for(const el of scenes)el.getAnimations().filter(anim=>anim.id==='exposure').forEach(anim=>anim.cancel())
    }
    updateScroll();syncAll();animateIfNeeded()
  }
  pause.onclick=()=>{manual=!manual;refreshMotion()}
  reduce.addEventListener('change',refreshMotion)
  html.classList.add('js-motion')
  refreshMotion()
})()

