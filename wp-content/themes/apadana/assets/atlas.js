(()=>{
 const root=document.querySelector('.atlas-explorer');if(!root)return;
 const svg=root.querySelector('svg'),controls=root.querySelector('.atlas-controls'),status=root.querySelector('.atlas-status');
 const cards=[...root.querySelectorAll('.atlas-site')],markers=[...root.querySelectorAll('.atlas-marker')];
 const jumps=[...root.querySelectorAll('[data-atlas-jump]')];
 controls.hidden=false;
 const views={all:'0 0 1200 520',heartland:'440 150 330 240',western:'70 50 470 330',fars:'590 210 145 120'};
 function sizeMarkers(){
   const rect=svg.getBoundingClientRect(),box=svg.viewBox.baseVal;
   if(!rect.width||!rect.height||!box.width)return;
   const scale=Math.max(box.width/rect.width,box.height/rect.height);
   const visible=markers.filter(m=>!m.hasAttribute('hidden')).map(m=>m.querySelector('.atlas-dot'));
   let separation=Infinity;
   visible.forEach((a,i)=>visible.slice(i+1).forEach(b=>{separation=Math.min(separation,Math.hypot(Number(a.getAttribute('cx'))-Number(b.getAttribute('cx')),Number(a.getAttribute('cy'))-Number(b.getAttribute('cy'))));}));
   const radius=Math.min(14*scale,separation/2-1);
   markers.forEach(marker=>{
      const circle=marker.querySelector('.atlas-dot'),label=marker.querySelector('text');
      circle.style.r=`${radius}px`;label.style.fontSize=`${.86*radius}px`;
      label.setAttribute('y',circle.getAttribute('cy'));label.setAttribute('dominant-baseline','central');
   });
 }
 function choose(region){
   const match=el=>region==='all'||(region==='fars'?['persepolis','pasargadae'].includes(el.dataset.site||el.id.replace('site-','')):el.dataset.group===region);
   controls.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.region===region)));
   svg.setAttribute('viewBox',views[region]);
   cards.forEach(el=>el.hidden=!match(el));markers.forEach(el=>{el.toggleAttribute('hidden',!match(el));el.setAttribute('tabindex',match(el)?'0':'-1');});
   jumps.forEach(el=>{el.hidden=!match(markers.find(m=>m.dataset.site===el.dataset.atlasJump));});
   status.textContent=`${cards.filter(c=>!c.hidden).length} sites displayed.`;
   sizeMarkers();
 }
 controls.addEventListener('click',event=>{const button=event.target.closest('button[data-region]');if(button)choose(button.dataset.region);});
 markers.forEach(marker=>marker.addEventListener('click',event=>{const card=document.getElementById('site-'+marker.dataset.site);if(!card)return;markers.forEach(m=>m.classList.toggle('is-active',m===marker));card.focus({preventScroll:true});}));
 sizeMarkers();
 if('ResizeObserver' in window)new ResizeObserver(sizeMarkers).observe(svg);
})();
