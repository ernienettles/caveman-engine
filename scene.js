// Render both exposures from identical geometry, then crossfade in CSS.
for (const canvas of document.querySelectorAll('.viewport canvas')) {
  const lit = canvas.classList.contains('exposure');
  const c = canvas.getContext('2d');
  c.translate(66,12);
  c.scale(1.78,1.78);
  const project = ([x,y,z]) => [300+3.15*x-1.65*y,334+x+1.9*y-3.1*z];
  const lamps = [-23,23].map(x => project([x,10,20]));
  function glow([x,y],radius,colors) {
    const g = c.createRadialGradient(x,y,0,x,y,radius);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    c.fillStyle=g;
    c.fillRect(x-radius,y-radius,2*radius,2*radius);
  }
  function face(points,color,light=1) {
    c.beginPath();
    points.forEach((p,i)=>i ? c.lineTo(...project(p)) : c.moveTo(...project(p)));
    c.closePath();
    c.fillStyle=color;
    c.fill();
    c.lineWidth=.8;
    c.strokeStyle='#a6b7ca80';
    c.stroke();
    if (lit && light) {
      c.save();
      c.clip();
      c.globalAlpha=light;
      for (const p of lamps) glow(p,205,['#ffcc76','#ff8b27ac','#ff70113a','#ff720000']);
      c.restore();
    }
  }
  function slab(x,X,y,Y,z,Z,top='#536075',front='#303947',side='#1c232e',light=1) {
    const a=[x,Y,Z], b=[X,Y,Z], d=[X,y,Z];
    face([a,b,[X,Y,z],[x,Y,z]],front,light*.58);
    face([b,d,[X,y,z],[X,Y,z]],side,light*.35);
    face([a,b,d,[x,y,Z]],top,light);
  }
  if (canvas.classList.contains("base")) {
    slab(-54,54,-54,54,-6,0,"#242f3d","#202834","#131922",0);
    continue;
  }
  slab(-54,54,-54,54,-6,0,undefined,undefined,undefined,0);
  slab(-54,54,-54,-18,0,18);
  function pave(y,z) {
    for(let x=-54;x<54;x+=12) {
      const tone=['#485567','#414d60','#394657','#455162'][Math.abs((x*7+y*13)/12)%4|0];
      face([[x,y,z],[x+12,y,z],[x+12,y+12,z],[x,y+12,z]],tone);
    }
  }
  for(let y=-54;y<54;y+=12) pave(y,y<-18?18:0);
  function pier(x,y,r,z,Z) { slab(x-r,x+r,y-r,y+r,z,Z); }
  for(const x of [-23.5,23.5]) {
    pier(x,-28,7,18,21);
    pier(x,-28,6,21,24);
    for(let z=24;z<49;z+=5) pier(x,-28,5.5,z,z+5);
    pier(x,-28,6,49,51);
    pier(x,-28,7,51,53);
  }
  const arc=(r,i,y)=>[r*Math.cos(i*Math.PI/14),y,53+r*Math.sin(i*Math.PI/14)];
  for(let i=0;i<14;i++) {
    const r=i<12?29:18;
    face([arc(r,i,-33.5),arc(r,i+1,-33.5),arc(r,i+1,-22.5),arc(r,i,-22.5)],
      i>=12?'#19202c':i<3?'#323d50':i<9?'#657287':'#515f72',i >= 12 ? .8 : .1);
  }
  for(let i=0;i<14;i++) {
    face([18,29,29,18].map((r,j)=>arc(r,i+(j>=2?1:0),-22.5)),i%2?'#394455':'#424d5f');
  }
  for(let i=6;i>0;i--) {
    const y=18-i*6;
    slab(-17,17,y,y+6,0,i*3,'#67758a');
  }
  if (!lit) continue;
  for(const x of [-23,23]) {
    pier(x,10,6,0,2);
    pier(x,10,4.7,2,12);
    pier(x,10,5.6,12,14);
    pier(x,10,3.7,14,16);
    const glass=lit?'#fff5bb':'#192531';
    slab(x-2.7,x+2.7,7.3,12.7,16,24,glass,glass,glass,0);
    for(const dx of [-2.7,2.7]) pier(x+dx,12.7,.29,16,24);
    pier(x,10,3.8,24,25);
    face([[x-4,14,25],[x+4,14,25],[x,10,29]],'#384355',.12);
    face([[x+4,14,25],[x+4,6,25],[x,10,29]],'#202937',.12);
    if(lit) {
      c.save();
      c.globalCompositeOperation='lighter';
      glow(project([x,10,20]),62,['#ffd370','#ff741339','#ff650000']);
      c.restore();
    }
  }
}