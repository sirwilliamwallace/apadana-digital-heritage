(() => {
  'use strict';
  const ns='http://www.w3.org/2000/svg';
  for (const a of document.querySelectorAll('.architecture-hotspot')) a.addEventListener('click', () => {
    const target=document.getElementById(a.hash.slice(1));
    if(target) target.focus({preventScroll:true});
  });
  for (const model of document.querySelectorAll('.architecture-model')) {
    const svg=model.querySelector('[data-model-view]'), controls=model.querySelector('.architecture-controls');
    const cols=Number(model.dataset.cols), rows=Number(model.dataset.rows);
    if (!svg || !controls || !Number.isInteger(cols) || !Number.isInteger(rows) || cols<2 || rows<2) continue;
    let angle=30;
    function draw() {
      const r=angle*Math.PI/180, c=Math.cos(r),s=Math.sin(r);
      const project=([x,y,z])=>[240+1.7*(x*c-y*s),182+.62*(x*s+y*c)-z];
      const point=p=>project(p).map(v=>v.toFixed(1)).join(',');
      const polygon=(pts,fill)=>{const el=document.createElementNS(ns,'polygon');el.setAttribute('points',pts.map(point).join(' '));el.setAttribute('fill',fill);el.setAttribute('stroke','#76552a');el.setAttribute('stroke-width','1');svg.append(el);};
      const box=(x,y,z,w,d,h,base)=>{
        const p=[[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]], t=p.map(([a,b,k])=>[a,b,k+h]);
        const sides=p.map((a,i)=>({i,depth:(project(a)[1]+project(p[(i+1)%4])[1])/2})).sort((a,b)=>a.depth-b.depth);
        for(const {i} of sides.slice(-2)) polygon([p[i],p[(i+1)%4],t[(i+1)%4],t[i]],i%2?'#a88b5d':'#c6ad80');
        polygon(t,base);
      };
      svg.replaceChildren();box(-78,-78,-12,156,156,12,'#dfcba6');
      const pillars=[];
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=-54+i*108/(cols-1),y=-54+j*108/(rows-1);pillars.push({x,y,depth:project([x,y,0])[1]});}
      for(const {x,y} of pillars.sort((a,b)=>a.depth-b.depth)) {box(x-5,y-5,0,10,10,5,'#d8c19b');box(x-3,y-3,5,6,6,60,'#e8d8b9');box(x-5,y-5,65,10,10,6,'#dfcba6');}
      svg.setAttribute('aria-label',`Interpretive model of a ${cols} by ${rows} column grid, rotated ${angle} degrees`);
      controls.querySelector('output').textContent=`Angle: ${angle}°`;
    }
    draw();controls.hidden=false;
    controls.addEventListener('click', e=>{const btn=e.target.closest('button[data-turn]');if(!btn)return;angle=btn.dataset.turn==='reset'?30:(angle+Number(btn.dataset.turn)+360)%360;draw();});
  }
})();
