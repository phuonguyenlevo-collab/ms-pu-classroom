const IC={restaurant:'ErS1ZU2zAxdemEtmuzp4DU/img/1f354',market:'gxFtytZWy1SkVYPyMNF47S/img/1f6d2',adventure:'PW2XeyM2eDRzWN1AdM7ZMB/img/1f5fa',talk:'JXorr4H2KgUrYR7sbaPEHR/img/1f5bc',frog:'ErS1ZU2zAxdemEtmuzp4DU/img/1f438',princess:'PW2XeyM2eDRzWN1AdM7ZMB/img/1f478',run:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3c3',detective:'starters-world/img/1f575',farm:'aqGT8xj8Ex6bg5ifDD996m/img/1f404',doctor:'starters-world/img/1fa7a',fish:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3a3',bus:'JXorr4H2KgUrYR7sbaPEHR/img/1f68c',fashion:'ErS1ZU2zAxdemEtmuzp4DU/img/1f457',race:'JXorr4H2KgUrYR7sbaPEHR/img/1f3b2',cup:'ErS1ZU2zAxdemEtmuzp4DU/img/1f3c6'};
const ic=(id,x,y,s)=>IMG('../../bai/'+IC[id]+'.svg',x-s/2,y-s/2,s);
const GM=[['restaurant','Nhà hàng','RESTAURANT','#e8453c','shop'],['market','Siêu thị','SUPERMARKET','#3567c9','shop'],['adventure','Cắm trại','ADVENTURE CAMP','#3fb68b','tent'],['talk','Nói theo tranh','PICTURE TALK','#b48cf2','museum'],
 ['frog','Ếch nhảy lá sen','FROG JUMP','#3fb68b','pond'],['princess','Giải cứu công chúa','RESCUE','#ff8fb3','castle'],['run','Chạy vượt ải','RUN & JUMP','#ff8a2b','arch'],['detective','Thám tử','DETECTIVE','#8a5a32','house'],
 ['farm','Nông trại','HAPPY FARM','#e8453c','barn'],['doctor','Bác sĩ nhí','DOCTOR','#5bc0eb','clinic'],['fish','Câu cá','FISHING','#3567c9','dock'],['bus','Hướng dẫn viên','CITY TOUR','#ffd23f','busstop'],
 ['fashion','Tiệm thời trang','FASHION','#ff5d8f','shop'],['race','Đua xúc xắc','DICE RACE','#ff8a2b','tower']];
/* tòa nhà: gốc (x,y) = giữa chân tường; s = tỉ lệ */
function bld(kind,c,x,y,s,id){let g='';const w=150,h=110;
 const aw=(yy,ww)=>[...Array(6)].map((_,i)=>P(`M${-ww/2+i*ww/6} ${yy} h${ww/6} v18 a${ww/12} ${ww/12} 0 0 1 -${ww/6} 0z`,i%2?'#fff':c,3)).join('');
 const door=(dx=0)=>R(dx-18,-58,36,58,'#8a5a32',8,3.5)+C(dx+10,-28,3,'#ffd23f',2);
 const wins=(xx)=>R(xx-20,-84,40,34,'#9fe0ff',6,3.5)+P(`M${xx} -84 V-50`,undefined,2.5);
 switch(kind){
  case 'shop':g=R(-w/2,-h,w,h,'#fff4df',4)+P(`M${-w/2-10} ${-h} L${-w/2+6} ${-h-34} H${w/2-6} L${w/2+10} ${-h}Z`,c)+aw(-h,w+4)+door(-28)+R(14,-80,48,44,'#9fe0ff',6,3.5)+ic(id,38,-58,34);break;
  case 'tent':g=P(`M${-w/2} 0 L0 ${-h-20} L${w/2} 0Z`,c)+P(`M-26 0 L0 -60 L26 0Z`,'#1f1a17',3)+P(`M0 ${-h-20} V${-h-50} l26 10 -26 10`,'#ffd23f',3)+P(`M${-w/2} 0 L0 ${-h-20} M${w/2} 0 L0 ${-h-20}`,undefined,3)+P(`M-50 -20 L0 ${-h-20} L50 -20`,undefined,2,);break;
  case 'museum':g=P(`M${-w/2-8} ${-h} L0 ${-h-40} L${w/2+8} ${-h}Z`,c)+R(-w/2,-h,w,h,'#fff4df',4)+[-54,-18,18,54].map(xx=>R(xx-8,-h+10,16,h-16,'#fff',3,3)).join('')+R(-w/2-8,-10,w+16,12,'#d9dde3',3,3)+R(-28,-h+16,56,40,c,4,3)+ic(id,0,-h+36,30);break;
  case 'castle':g=R(-55,-h,110,h,c,4)+[-55,-15,25].map(xx=>R(xx,-h-16,30,18,c,2,3)).join('')+R(-w/2-10,-h-30,40,h+30,c,4)+R(w/2-30,-h-30,40,h+30,c,4)+P(`M${-w/2-16} ${-h-30} L${-w/2+10} ${-h-70} L${-w/2+36} ${-h-30}Z`,'#b48cf2')+P(`M${w/2-36} ${-h-30} L${w/2-10} ${-h-70} L${w/2+16} ${-h-30}Z`,'#b48cf2')+P(`M-22 0 V-40 A22 22 0 0 1 22 -40 V0Z`,'#8a5a32',3.5)+P(`M${-w/2+10} ${-h-70} v-24 l18 7 -18 7`,'#ffd23f',3);break;
  case 'arch':g=P(`M${-w/2} 0 V${-h} H${w/2} V0 H${w/2-30} V${-h+40} A${w/2-30} 40 0 0 0 ${-w/2+30} ${-h+40} V0Z`,c)+R(-w/2-6,-h-26,w+12,30,'#fff',6)+T(0,-h-4,'GO!',22,'#e8453c')+[...Array(5)].map((_,i)=>P(`M${-60+i*30} ${-h-26} v-30 l14 6 -14 6`,['#e8453c','#ffd23f','#3fb68b','#5bc0eb','#ff8fb3'][i],2.5)).join('');break;
  case 'house':g=R(-w/2+10,-h+10,w-20,h-10,'#ffe2a8',4)+P(`M${-w/2-6} ${-h+14} L0 ${-h-40} L${w/2+6} ${-h+14}Z`,c)+door(-26)+wins(32)+C(44,-h-10,16,'#d4f1ff',4)+P(`M56 ${-h+2} l14 14`,undefined,6);break;
  case 'barn':g=P(`M${-w/2} 0 V${-h+20} L${-w/2+20} ${-h-10} L0 ${-h-34} L${w/2-20} ${-h-10} L${w/2} ${-h+20} V0Z`,c)+P(`M${-w/2-6} ${-h+22} L${-w/2+18} ${-h-14} L0 ${-h-40} L${w/2-18} ${-h-14} L${w/2+6} ${-h+22}`,'none',8)+R(-30,-70,60,70,'#fff',3,3.5)+P('M-30 -70 L30 0 M30 -70 L-30 0',undefined,3)+R(-16,-h+6,32,26,'#fff',3,3);break;
  case 'clinic':g=R(-w/2,-h,w,h,'#fff',4)+R(-w/2-6,-h-14,w+12,18,c,4)+R(-14,-h+12,28,40,'#e8453c',3,3)+R(-26,-h+24,52,16,'#e8453c',3,3)+door(0)+wins(-48)+wins(48);break;
  case 'busstop':g=R(-w/2,-h+30,12,h-30,'#9aa3ad',3,3)+R(w/2-12,-h+30,12,h-30,'#9aa3ad',3,3)+R(-w/2-10,-h+18,w+20,20,c,6)+R(-50,-46,100,12,'#8a5a32',4,3)+C(w/2+20,-h+10,18,'#fff',3.5)+T(w/2+20,-h+17,'B',20,'#3567c9');break;
  case 'tower':g=R(-40,-h-20,80,h+20,c,6)+[[-24,-h+2],[8,-h+30],[-20,-50]].map(([a,b])=>R(a,b,26,26,'#fff',5,3)+C(a+13,b+13,3.5,K,0)).join('')+P(`M-50 ${-h-20} H50 L40 ${-h-44} H-40Z`,'#fff')+door(0);break;
  case 'pond':g=E(0,-24,w/2+10,40,'#5bc0eb')+E(-30,-30,20,9,'#3fb68b',3)+E(26,-18,18,8,'#3fb68b',3)+E(40,-38,14,6,'#3fb68b',3);break;
  case 'dock':g=E(0,-24,w/2+10,40,'#5bc0eb')+R(-70,-44,80,16,'#c9743b',3,3)+R(-60,-28,8,26,'#8a5a32',2,3)+R(-10,-28,8,26,'#8a5a32',2,3)+P('M20 -40 q30 -10 40 10',undefined,2)+C(60,-28,5,'#e8453c',2.5);break;}
 if(kind==='pond'||kind==='dock')g+=ic(id,0,-30,46);else if(!['shop','museum'].includes(kind))g+=`<g>${C(w/2-4,-h-4,22,'#fff',3.5)}${ic(id,w/2-4,-h-4,30)}</g>`;
 return`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="4" rx="${w/2+14}" ry="10" fill="rgba(0,0,0,.12)"/>${g}</g>`}
/* nhãn tên trạm */
const tag=(x,y,n,vn,en,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-112,0,224,52,'#fff',14,3.5)}${C(-88,26,18,c,3)}${T(-88,33,n,18,'#fff')}${T(12,24,vn,17,K,'middle',900)}${T(12,43,en,12,c,'middle',800)}</g>`;
const tree=(x,y,s=1,c='#4cc27a')=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-8,-30,16,32,'#8a5a32',3,3)}${C(0,-52,30,c,3.5)}${C(-18,-38,18,c,3.5)}${C(18,-38,18,c,3.5)}</g>`;
const pine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-6,-16,12,18,'#8a5a32',3,3)}${P('M-28 -14 L0 -70 L28 -14Z','#2f9e6a',3.5)}${P('M-22 -40 L0 -86 L22 -40Z','#3fb68b',3.5)}</g>`;
const flowers=(x,y,c='#ff8fb3')=>[0,1,2,3,4].map(i=>E(x+Math.cos(i*1.26)*8,y+Math.sin(i*1.26)*8,6,6,c,2.2)).join('')+C(x,y,4,'#ffd23f',2);
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${E(0,0,60,22,'#fff',3.5)}${E(-30,-12,30,20,'#fff',3.5)}${E(20,-18,34,24,'#fff',3.5)}${E(0,2,58,18,'#fff',0)}</g>`;
const me=(x,y,h)=>IMG(GZ.url({hair:'pig',hairC:'#1f1a17',top:'stripe',topC:'#fff',top2:'#e8453c',bottom:'skirt',pantsC:'#3567c9',shoe:'#ff8fb3',face:'happy',acc:['clip']},'full'),x-h*.29,y-h,h*.58,h);
const title=(t,sub)=>R(30,24,420,92,'#fff',20,4.5)+T(240,70,t,40,'#e8453c')+T(240,100,sub,17,K,'middle',800);
const out=(id,s)=>document.getElementById(id).insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1600 900" width="1600" height="900">${s}</svg>`);

