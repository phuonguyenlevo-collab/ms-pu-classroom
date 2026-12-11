/* vẽ một cảnh: trả về chuỗi SVG; điểm bấm là <g class="hs" data-h> */
window.drawScene=function(S,opt){opt=opt||{};const A=window.ART;let defs='',body=A.BG[S.bg]();let ci=0;
 S.el.forEach(e=>{let inner='';
  if(e.k==='p')inner=A.person(e.o).svg;
  else if(e.k==='o')inner=A.OBJ[e.n].apply(null,e.a||[]);
  else if(e.k==='e')inner=A.emo(e.e,e.z||80);
  else if(e.k==='z')inner=`<rect x="0" y="0" width="${e.w}" height="${e.h}" fill="#fff" fill-opacity="0.001"/>`;
  let tr=`translate(${e.x} ${e.y})`+(e.r?` rotate(${e.r})`:'')+(e.s&&e.s!==1?` scale(${e.s})`:'');
  let cl='';if(e.clip){const id='c'+S.id+(ci++);defs+=`<clipPath id="${id}"><rect x="${e.clip[0]}" y="${e.clip[1]}" width="${e.clip[2]}" height="${e.clip[3]}"/></clipPath>`;cl=` clip-path="url(#${id})"`}
  const g=`<g transform="${tr}">${inner}</g>`;
  body+=e.hs?`<g class="hs${e.k==='z'?' zone':''}" data-h="${e.hs}"${cl}>${g}</g>`:`<g${cl}>${g}</g>`});
 if(S.bg==='snow')body+=`<g class="flakes">${A.snowf(70)}</g>`;
 if(S.bg==='kitchen')body+=`<g class="fleaves">${A.leaves(10,600,960,130,330)}</g>`;
 return `<svg class="scn" viewBox="0 0 1600 900" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${body}<g class="badges"></g></svg>`};
