// A day, a photo, a line. The diary of 물수제비 on its own, for one person.
{
const NAME='하루 한 장',$=s=>document.querySelector(s),ICONS={"X":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"Image":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2","ry":"2"}],["circle",{"cx":"9","cy":"9","r":"2"}],["path",{"d":"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]],"RotateCcw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"ChevronLeft":[["path",{"d":"m15 18-6-6 6-6"}]],"ChevronRight":[["path",{"d":"m9 18 6-6-6-6"}]],"Pencil":[["path",{"d":"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}],["path",{"d":"m15 5 4 4"}]],"Camera":[["path",{"d":"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{"cx":"12","cy":"13","r":"3"}]],"LayoutGrid":[["rect",{"width":"7","height":"7","x":"3","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"3","rx":"1"}],["rect",{"width":"7","height":"7","x":"14","y":"14","rx":"1"}],["rect",{"width":"7","height":"7","x":"3","y":"14","rx":"1"}]],"CalendarDays":[["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M3 10h18"}],["path",{"d":"M8 14h.01"}],["path",{"d":"M12 14h.01"}],["path",{"d":"M16 14h.01"}],["path",{"d":"M8 18h.01"}],["path",{"d":"M12 18h.01"}],["path",{"d":"M16 18h.01"}]],"Ellipsis":[["circle",{"cx":"12","cy":"12","r":"1"}],["circle",{"cx":"19","cy":"12","r":"1"}],["circle",{"cx":"5","cy":"12","r":"1"}]],"Maximize":[["path",{"d":"M15 3h6v6"}],["path",{"d":"m21 3-7 7"}],["path",{"d":"m3 21 7-7"}],["path",{"d":"M9 21H3v-6"}]],"Share":[["path",{"d":"M12 2v13"}],["path",{"d":"m16 6-4-4-4 4"}],["path",{"d":"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"}]],"Check":[["path",{"d":"M20 6 9 17l-5-5"}]]},
icon=(n,w=24)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[n].map(([t,a])=>'<'+t+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>',
esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,phone=$('#phone'),body=$('#body'),W=[...'일월화수목금토'],
// `?new` opens an empty diary with a place of its own, so the one with example photos stays as it is.
FRESH=new URLSearchParams(location.search).has('new'),KEY=FRESH?'diary.new.v1':'diary.v1';
$('#day .x').innerHTML=icon('X');$('#cam').innerHTML=icon('Camera',29);
const at=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d},key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
date=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c,12)},plus=(k,n)=>{const d=date(k);d.setDate(d.getDate()+n);return key(d)},today=()=>key(at(0)),img=n=>'img/'+n+'.webp',uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
// Example photos for a little over a year, always the same ones, and none for today.
const CAP={o1:'빵 냄새 못 참지',o2:'노을이 예뻤던 날',o3:'호수 한 바퀴',o5:'이 노래 자꾸 듣게 되네',o6:'볕 좋다',o8:'여기 또 와야지',o9:'오늘 저녁은 내가 쐈다',d1:'한 바퀴 뛰고 왔다',d5:'생각보다 어렵네'},
seed=()=>{const P=['o6','o9','d1','o7','d5','o8','d0','o1','d3','o2','d2','o5','o3','o4','o0'],l=[];let z=11,last=[];const rnd=()=>(z=(z*1103515245+12345)%2147483648)/2147483648;
 for(let n=-430;n<0;n++){const v=rnd(),c=rnd(),h=rnd(),w=rnd();if(n<-7?v>(n<-60?.58:.74):[-2,-5].includes(n))continue;let n9=n>-4?n+3:Math.floor(c*P.length);while(last.includes(P[n9]))n9=(n9+1)%P.length;const s=P[n9];last=[...last,s].slice(-5);
  l.push({id:'h'+n,d:key(at(n)),src:img(s),t:String(8+Math.floor(h*13)).padStart(2,'0')+':'+String(Math.floor(w*60)).padStart(2,'0'),cap:CAP[s]&&(n>-4||c>.45)?CAP[s]:''})}return l};
let S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!S?.photos)S={photos:FRESH?[]:seed()};
// Everything but the pictures is small and is written at once. The pictures are large, and the place for small things holds about 5 MB, so each of them goes to the browser's own database, which has room for thousands.
// Until a picture is known to be there it stays in the small place as well. `kept5` holds those known to be there. In the small place such a picture is only named, as `idb:` and its id.
const kept5=new Map,going5=new Set,isPic5=v=>typeof v==='string'&&v.startsWith('data:'),
slim5=function(k,v){return k==='src'&&isPic5(v)&&kept5.get(this.id)===v?'idb:'+this.id:v},
write5=()=>{try{localStorage.setItem(KEY,JSON.stringify(S,slim5));clearInterval(lost5.t);return true}catch{return false}},
base5=name=>{let p=null;const open=()=>p??=new Promise((ok,no)=>{const q=indexedDB.open(name,1);q.onupgradeneeded=()=>q.result.createObjectStore('photos');q.onerror=()=>no(q.error);q.onsuccess=()=>{const d=q.result;d.onversionchange=()=>{d.close();p=null};d.onclose=()=>{p=null};ok(d)}}).catch(e=>{p=null;throw e}),
 go=async(mode,f)=>{const d=await open();return new Promise((ok,no)=>{const t=d.transaction('photos',mode),x=f(t.objectStore('photos'));t.oncomplete=()=>ok(x?.result);t.onerror=t.onabort=()=>no(t.error)})};
 // A phone may drop the line to the database while the page sleeps, so one failure is tried again on a new line.
 return(mode,f)=>go(mode,f).catch(()=>{p=null;return go(mode,f)})},db5=base5(FRESH?'diary.new':'diary'),
store5=async()=>{
 const l=S.photos.filter(p=>isPic5(p.src)&&kept5.get(p.id)!==p.src&&!going5.has(p.id)),gone=[...kept5.keys()].filter(id=>!S.photos.some(p=>p.id===id));
 for(const id of gone){kept5.delete(id);db5('readwrite',t=>t.delete(id)).catch(()=>{})}
 for(const p of l){going5.add(p.id);const{id,src}=p;let ok=true;try{await db5('readwrite',t=>t.put(src,id));kept5.set(id,src)}catch{ok=false}going5.delete(id);if(!write5()&&S.photos.some(p=>p.id===id))lost5(true);else if(!ok)continue}
 return l.length
},
// Nothing is lost in silence: when neither place takes it, a sheet says so as soon as the screen is free. For a photo it always does; for the rest once a minute is enough.
lost5=pic=>{if(document.querySelector('#pal[open] [data-do=again5]')||!pic&&Date.now()-lost5.at<6e4)return;clearInterval(lost5.t);lost5.t=setInterval(()=>{if(cam||document.querySelector('dialog[open]'))return;clearInterval(lost5.t);lost5.at=Date.now();sheet('<h2 id="palt">저장하지 못했어요</h2><p style="margin-top:6px">이 기기의 저장 공간이 꽉 찼어요.<br>지금 앱을 닫으면 방금 남긴 기록이 사라져요.</p><button class="ok pri" data-do="again5">다시 저장하기</button><button class="del gray" data-do="shutpal">닫기</button>')},400)},
// At the start the pictures are fetched all at once, and those nobody shows any more are cleared away.
load5=async()=>{
 const need=S.photos.filter(p=>p.src?.startsWith('idb:'));try{
  const ids=await db5('readonly',t=>t.getAllKeys()),on=new Set(S.photos.map(p=>p.id));
  if(need.length){const all=await db5('readonly',t=>t.getAll()),at=new Map(ids.map((k,i)=>[k,all[i]]));for(const p of need){const v=at.get(p.id);if(v){p.src=v;kept5.set(p.id,v);mini(v)}}draw()}
  for(const id of ids)if(!on.has(id))db5('readwrite',t=>t.delete(id)).catch(()=>{})
 }catch{if(need.length)setTimeout(load5,1500);return}
 store5()
};
const save=()=>{const ok=write5();store5().then(n=>{if(!ok&&!n&&!going5.size&&!write5())lost5()})},of=k=>S.photos.filter(p=>p.d===k),one=k=>S.photos.find(p=>p.d===k);save();
const days=()=>S.photos.map(p=>p.d).sort(),
clock=p=>p.t||new Date(p.ts).toTimeString().slice(0,5),
// Every photo is framed as an upright 4:5, as wide as the screen. A crop is r, the picture's own shape, x and y its place and z its zoom, all measured in that frame.
A=.8,full1=(r,z=1)=>(r/=A)>1?[r*z,z]:[z,z/r],
// The camera sees more to the left and right than its screen showed, and that is kept for the day opened large.
// `v` is the shape the screen had. This says how far to the right that part lies, with the frame always in it.
near7=p=>{const f=p.v/p.r,s=1/full1(p.r,p.z)[0],l=p.x*(1-s);return f<1?Math.min(l,Math.max(l+s-f,(1-f)/2))/(1-f):.5},
frame9=p=>{const[w,h]=full1(p.r||1,p.z);return'background-image:url(\''+p.src+'\')'+(p.r?';background-size:'+w*100+'% '+h*100+'%;background-position:'+p.x*100+'% '+p.y*100+'%':'')},
// The circle of a day shows the middle of the frame.
round9=(p,src)=>{const[w,h0]=full1(p.r||1,p.z),h=h0/A;return'background-image:url(\''+src+'\')'+(p.r?';background-size:'+w*100+'% '+h*100+'%;background-position:'+p.x*100+'% '+((1-h0)/A*p.y-(1/A-1)/2)/(1-h)*100+'%':'')},
// What to photograph is only murmured: three small things that belong to this hour, other ones every day. a|b is a on weekdays and b at the weekend, a^b is a from March to September and b in the dark months.
WORDS9=[[6,'아침 햇살, 첫 커피, 오늘 입은 옷','출근길 하늘|늦잠 잔 이불, 아침밥, 오늘 신은 신발','창밖 날씨, 가방 속|동네 골목, 아침 인사','버스 창밖|갓 구운 빵, 오늘의 머리, 첫 물 한 잔','아침 식탁, 거울 속 나, 길에 핀 꽃^하얀 입김','이불 속, 양치하는 나, 아침 하늘','손에 든 컵, 걷는 발끝, 오늘의 첫 노래'],
[11,'점심 메뉴, 산책길, 창밖 풍경','밥 먹으러 가는 길, 뜨끈한 국물, 커피','점심 하늘, 맞은편 자리|브런치, 후식 한 입','골목 간판, 밥 한 그릇, 내 그림자','메뉴판, 젓가락 든 손, 햇볕 드는 자리','오늘의 반찬, 동네 고양이, 손에 든 것','줄 서 있는 곳, 빈 그릇, 식후 산책'],
[14,'오후 간식, 내 책상|집 앞 산책, 잠깐의 여유','창가 자리, 마시던 커피, 오늘 본 초록색','책상 위 그대로|방 안 그대로, 기지개, 달콤한 한 입','오후 햇살, 듣던 노래, 손에 든 펜|손에 든 책','지금 앉은 자리, 달콤한 간식, 구름 모양','엘리베이터 거울|가게 유리창, 내 신발, 작은 쇼핑','낮 하늘, 낙서 한 줄, 반쯤 남은 음료'],
[18,'퇴근길|주말 나들이, 저녁노을^저녁 불빛, 오늘의 저녁','집에 가는 길, 가로등, 보글보글 찌개','저녁 장바구니, 요리하는 손, 식탁 위','지하철 창문|영화 보는 자리, 편의점 간식, 집 앞 골목','오늘의 야식, 편한 옷, 켜둔 조명','달 뜬 하늘, 저녁 산책, 따뜻한 국물','하루 끝 한 잔, 보던 영화, 소파 자리'],
[22,'잠옷, 침대 옆, 잠들기 전 풍경','밤하늘, 읽던 책, 머리맡 불빛','이불 속, 충전 중인 폰, 내일 입을 옷','창밖 불빛, 따뜻한 차, 폭신한 베개','자기 전 간식, 조용한 방, 오늘의 양말','오늘의 달, 막 씻은 얼굴, 포근한 이불','불 끈 방, 인형 친구, 오늘의 마지막 장면']],
// The night belongs to the day that it began on, so nothing changes at midnight.
hint9=(t=new Date())=>{const h=t.getHours(),d=new Date(t);if(h<6)d.setDate(d.getDate()-1);const n=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),free=d.getDay()%6===0,m=d.getMonth(),l=(h<6?WORDS9[4]:WORDS9.findLast(w=>h>=w[0])).slice(1);return l[(n+Math.floor(n/7)*3)%7].split(', ').map(w=>{w=w.split('|')[free&&w.includes('|')?1:0];return w.split('^')[w.includes('^')&&(m<2||m>8)?1:0]})},
mut9=()=>{const l=hint9();return l.map((w,i)=>'<span>'+w+(i<2?',':'…')+'</span>').join(' ')},
// The year is said only when it is not this year.
yr4=k=>k.slice(0,4)===today().slice(0,4)?'':k.slice(0,4)+'년 ',md=k=>yr4(k)+ +k.slice(5,7)+'월 '+ +k.slice(8)+'일',
tag=p=>'<div class="tag"><small>'+clock(p)+'</small>'+(p.cap?'<em>'+esc(p.cap)+'</em>':'')+'</div>';
let last0='',same0=false;const wide=(m=mode)=>m==='all'||m==='y';let mode='1',anchor=today(),sel=today(),cam=false,face='environment',stream=null,camTry=0;
const range=(at=anchor)=>mode==='1'?[plus(at,-6),at]:[at.slice(0,8)+'01',key(new Date(+at.slice(0,4),+at.slice(5,7),0,12))],
near=n=>{const[a,b]=range();return n<0?plus(a,-1):plus(b,1)},
// The diary goes from its first photo to today, in the week, the month and the year alike.
first0=()=>[days()[0],today()].filter(Boolean).sort()[0],back0=()=>range()[0]>first0(),ahead=()=>range()[1]<today();
// Circles use small copies of the photos: a full-size one has to be decoded each time it is drawn, which shows as a flicker.
const thumbs={},whole0=[],
mini=(src,n=0)=>{if(!n&&thumbs[src]!==undefined||src.startsWith('idb:'))return;thumbs[src]='';const i=new Image(),again=()=>{if(n<4)setTimeout(()=>mini(src,n+1),500*2**n)};whole0.push(i);
 // A phone may say that a picture is there before it can be drawn, and an empty drawing would be kept as a black one. So it is unpacked first, and a drawing with nothing in it is made again.
 i.onload=async()=>{try{await i.decode?.()}catch{}const k=Math.min(1,240/Math.min(i.width,i.height)),c=document.createElement('canvas'),x=c.getContext('2d');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);x.drawImage(i,0,0,c.width,c.height);
  try{if([.2,.5,.8].every(q=>!x.getImageData(Math.floor(c.width*q),Math.floor(c.height*q),1,1).data[3]))return again();thumbs[src]=c.toDataURL('image/jpeg',.82);if(n)draw()}catch{}};
 i.onerror=again;i.src=n&&src.startsWith('img/')?src+'?t='+n:src};
const circle=k=>{
 const p=one(k),T=today(),n=+k.slice(8),dot=mode==='m';if(k>T)return'<span class="c f"><b>'+n+'</b></span>';
 return'<button class="c'+(k===T?' t':'')+(p?dot?' r dot':' r st':'')+'" data-do="pick" data-k="'+k+'" aria-pressed="'+(k===sel)+'" aria-label="'+md(k)+(p?', 사진 있음':'')+'">'+(p&&!dot?'<span class="pic" style="'+round9(p,thumbs[p.src]||p.src)+'"></span>':'<b>'+n+'</b>')+'</button>'
};
const panel=at=>{const[a,b]=range(at);let h='<div class="wk">'+(mode==='m'?'<span></span>'.repeat(date(a).getDay()):'');for(let k=a;k<=b;k=plus(k,1))h+=circle(k);return h+'</div>'},
SPAN9={1:['1주','1달'],m:['1달','1년'],y:['1년','1주']};
let ribbon=null;
function top(){
 const T=today(),all=wide(),[a,b]=range(),t=mode==='y'?'1년':all?'모아 보기':sel?md(sel):mode==='m'?yr4(a)+ +a.slice(5,7)+'월':md(a)+' ~ '+(a.slice(5,7)===b.slice(5,7)?+b.slice(8)+'일':md(b));
 let h='<div class="hd"><h1>'+(mode==='all'?t:'<button data-do="step9" aria-label="'+t+', '+SPAN9[mode][0]+' 보기. 누르면 '+SPAN9[mode][1]+' 보기">'+t+'</button>')+'</h1><div class="hr">'+(sel===T||all?'':'<button data-do="now">오늘로</button>')+'<button class="dt" data-do="gal9" aria-label="'+(mode==='all'?'달력으로 돌아가기':'사진 모아 보기')+'">'+icon(mode==='all'?'CalendarDays':'LayoutGrid',22)+'</button></div></div>';
 if(mode!=='1'&&!all)h+='<div class="wk h7" aria-hidden="true">'+W.map((w,i)=>'<span class="h'+(i===date(T).getDay()&&T>=a&&T<=b?' t':'')+'">'+w+'</span>').join('')+'</div><div id="strip" role="group" aria-label="옆으로 밀면 다른 날짜가 나와요"><div id="track"><div inert>'+panel(near(-1))+'</div><div>'+panel(anchor)+'</div><div inert>'+(ahead()?panel(near(1)):'')+'</div></div></div>';
 const box=$('#top>div');if(mode==='1'){if(!ribbon){ribbon=document.createElement('div');ribbon.id='strip';ribbon.className='flow';ribbon.setAttribute('role','group');ribbon.setAttribute('aria-label','옆으로 밀면 다른 날짜가 나와요');ribbon.innerHTML='<div id="flow"></div>'}if(ribbon.parentNode===box)while(box.firstChild!==ribbon)box.firstChild.remove();else box.replaceChildren(ribbon);ribbon.insertAdjacentHTML('beforebegin',h)}else box.innerHTML=h;body.className=mode==='m'?'month':all?'wide9':'';high8();if(mode==='1')flowSet(ix(anchor)-6,true)
}
// The height of a month is that of its own weeks.
function high8(){const h=$('#track')?.children[1].offsetHeight;if(h)$('#strip').style.height=h+'px'}
S.photos.forEach(p=>mini(p.src));
// The week is one long ribbon. It runs as hard as it was thrown, then stops with a day that has a photo at the right end.
const ix=k=>Math.round((date(k)-date(today()))/864e5),dayEl=()=>$('#flow [data-k="'+today()+'"]')||$('#track>:nth-child(2) [data-k="'+today()+'"]');
let fp=-6,fstep=50,run=0,hand=null;
function flowSet(p,fresh){
 const f=$('#flow');if(!f)return;fp=p;
 if(fresh){cancelAnimationFrame(run);run=0;const w=($('#strip').clientWidth-35)/7;if(w>0&&w!==fstep){fstep=w;f.replaceChildren()}f.style.setProperty('--cell',fstep-7+'px')}
 const a=Math.floor(p)-3,b=Math.ceil(p)+9,on=new Set,pr=/aria-pressed="\w+"/;
 for(const e of[...f.children]){const i=+e.dataset.i;if(i<a||i>b||e.dataset.k0!==plus(today(),i)){e.remove();continue}on.add(i);if(fresh){const h=circle(e.dataset.k0);if(h.replace(pr,'')!==e.sig){e.lastChild.outerHTML=h;e.sig=h.replace(pr,'')}else e.lastChild.setAttribute('aria-pressed',e.dataset.k0===sel)}}
 for(let i=a;i<=b;i++)if(!on.has(i)){const k=plus(today(),i),e=document.createElement('div'),h=circle(k);e.className='fd';e.dataset.i=i;e.dataset.k0=k;e.style.left=i*fstep+'px';e.innerHTML='<small'+(i?'':' class="t"')+' aria-hidden="true">'+W[date(k).getDay()]+'</small>'+h;e.sig=h.replace(pr,'');f.insertBefore(e,[...f.children].find(x=>+x.dataset.i>i)||null)}
 if(fresh&&$('#strip').clientWidth)$('#strip').style.height=f.firstElementChild.offsetHeight+'px';
 f.style.transform='translateX('+-p*fstep+'px)'
}
// Where a throw may stop: days with a photo, and today.
function stopAt(R,from,dir){
 const l=[...new Set([...days().map(ix),0])].sort((a,b)=>a-b);let q=l.filter(i=>i<=R).at(-1)??l[0];
 if(dir>0&&q<=from)q=l.find(i=>i>from)??from;if(dir<0&&q>=from)q=l.filter(i=>i<from).at(-1)??from;return q
}
function roll(to,v=0){
 cancelAnimationFrame(run);const p0=fp,D=to-6-p0,done=()=>{run=0;const k=plus(today(),to);hand=null;if(k===anchor&&k===sel)return flowSet(to-6,true),top();sel=anchor=k;draw();soft()};
 if(still||Math.abs(D)*fstep<1)return done();
 const w=-v/fstep,T=w*D>0?Math.min(1500,Math.max(260,3*D/w)):Math.min(700,260+Math.abs(D)*26),t0=performance.now();
 const f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/T));flowSet(to-6-D*(1-q)**3);say7();if(q<1)run=requestAnimationFrame(f);else done()};run=requestAnimationFrame(f)
}
// The ribbon runs from an earlier place to where it now rests.
const slip=p0=>{const to=fp,D=to-p0,T=Math.min(750,300+Math.abs(D)*14),t0=performance.now(),f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/T));flowSet(to-D*(1-q)**3);run=q<1?requestAnimationFrame(f):0};if(still||!D)return;flowSet(p0);run=requestAnimationFrame(f)};
// A redraw puts the ribbon at rest. If it was on its way, it goes on from there.
const on7=p0=>{if(mode==='1'&&!still&&Math.abs(fp-p0)>.01)slip(p0)};
const say7=()=>{const h=$('.hd h1 button');if(h)h.textContent=md(plus(today(),Math.round(fp)+6))};
document.addEventListener('pointerdown',e=>{if(mode!=='1'||cam||page||!e.isPrimary||area(e)!=='strip')return;const moving=!!run;cancelAnimationFrame(run);run=0;hand={x:e.clientX,y:e.clientY,p:fp,go:moving,caught:moving,l:[[performance.now(),e.clientX]]}});
document.addEventListener('pointermove',e=>{
 const p=hand;if(!p||p.end||!e.isPrimary)return;const d=e.clientX-p.x;
 if(!p.go){if(Math.abs(e.clientY-p.y)>12&&Math.abs(d)<12)return hand=null;if(Math.abs(d)<7)return;p.go=true;p.x=e.clientX;return}
 const now=performance.now();p.l.push([now,e.clientX]);while(p.l.length>2&&now-p.l[0][0]>90)p.l.shift();
 let q=p.p-(e.clientX-p.x)/fstep;const lo=ix(first0())-6,hi=-6;if(q<lo)q=lo+(q-lo)*.3;if(q>hi)q=hi+(q-hi)*.3;flowSet(q);say7()
});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{
 const p=hand;if(!p||p.end||!e.isPrimary)return;if(!p.go)return hand=null;p.end=true;eat=performance.now();
 const a=p.l[0],b=p.l.at(-1),v=performance.now()-b[0]>70||b[0]===a[0]?0:(b[1]-a[1])/(b[0]-a[0]),T=Math.min(1400,500+Math.abs(v)*330),was6=ix(anchor),R=Math.round(fp-v*T/3/fstep+6),dir=Math.sign(R-was6);
 if(!dir)return roll(was6);const to=stopAt(R,was6,dir);if(dir<0&&to===was6)toast('여기가 처음이에요');roll(to,v)
});
// In the month, the strip follows the finger, then settles on this month or a neighbour.
let pull=null,gliding=false;
function glide(n,from=0,r=0){
 glide.land=null; if(mode==='1')return roll(stopAt(ix(anchor)+n,ix(anchor),n));const x=$('#track');if(!x||gliding||cam)return;if(n>0&&!ahead()||n<0&&!back0()){if(n<0)toast('여기가 처음이에요');n=0}const w=$('#strip').clientWidth,end=()=>{gliding=false;glide.land=null;if(!n)return;anchor=near(n);settle();draw();soft()};
 gliding=true;if(n)$('#strip').style.height=x.children[n<0?0:2].offsetHeight+'px';if(still||!x.animate){x.style.transform='';return end()}
 const an=x.animate([{transform:'translateX('+from+'px)'},{transform:'translateX('+-n*w+'px)'}],{duration:r?340*Math.min(1.25,Math.max(.55,Math.abs(-n*w-from)/w)):Math.max(170,340*(1-Math.min(.5,Math.abs(from)/w))),easing:'cubic-bezier(.22,.85,.3,1)',fill:'forwards'});let once=false;const fin=()=>{if(once)return;once=true;x.style.transform='';end();if(!n)an.cancel()};an.onfinish=fin;setTimeout(fin,520);
 // Caught before it is there, the month counts as arrived, as a photo does.
 glide.land=()=>{const at=new DOMMatrix(getComputedStyle(x).transform).m41+n*w;once=true;an.cancel();x.style.transform='';end();return Math.max(-w,Math.min(w,at))}
}
// The new day comes up over the old one, which stays under it until then, so the white of the page never shows between two photos.
const soft=()=>{if(same0)return;const c=$('#cards'),was=gone9;gone9=null;
 if(was&&!still&&c.animate){
  const g=document.createElement('div'),kids=[...c.children];g.className='gh9';g.inert=true;g.setAttribute('aria-hidden','true');g.append(...was);g.querySelectorAll('.ex,.tag').forEach(x=>x.remove());c.classList.remove('in');c.append(g);
  // A day without a photo has nothing to cover the old one with, and its words would stand on top of it: there the photo goes first.
  if(!kids.some(x=>x.matches('.photo')||x.querySelector('.photo'))){for(const x of kids)x.animate([{opacity:0},{opacity:1}],{duration:260,delay:130,easing:'ease-out',fill:'backwards'});g.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',fill:'both'});setTimeout(()=>g.remove(),190);return}
  for(const x of kids)x.animate([{opacity:0},{opacity:1}],{duration:300,delay:40,easing:'ease-out',fill:'backwards'});
  g.animate([{opacity:1},{opacity:0}],{duration:140,delay:320,fill:'both'});setTimeout(()=>g.remove(),470);return}
 c.classList.remove('in');void c.offsetWidth;c.classList.add('in')};
// The photo of a card is an image, not a background: only an image can be told to be drawn together with the card, and Safari leaves a background blank for a moment each time it draws one anew.
const im9=(p,sq9)=>{let c='';if(p.r&&sq9){const[w,h]=full1(p.r,p.z);c='inset:auto;object-fit:fill;width:'+w*100+'%;height:'+h*100+'%;left:'+(1-w)*p.x*100+'%;top:'+(1-h)*p.y*100+'%'}else if(p.r)c='object-position:'+(p.v?near7(p):p.x)*100+'% '+p.y*100+'%';return'<img class="im9" alt="" decoding="sync" draggable="false" src="'+p.src+'"'+(c?' style="'+c+'"':'')+'>'},
photoCard=p=>'<div class="card photo pic" data-do="see" data-k="'+p.d+'">'+im9(p,mode==='1')+tag(p)+'<button class="ex big9" data-do="see" data-k="'+p.d+'" aria-label="사진 크게 보기">'+icon('Maximize',20)+'</button><button class="ex own" data-do="own" data-id="'+p.id+'" aria-label="고치기, 내보내기, 지우기">'+icon('Ellipsis',24)+'</button></div>',
dayCards=k=>{const p=one(k);return p?photoCard(p):k===today()?'<button class="card none9" data-do="shoot"><b>오늘의 한 장</b><p>'+mut9()+'</p></button>':'<div class="wt9"><b>사진이 없는 날이에요</b><span>하루쯤 쉬어 가도 괜찮아요</span></div>'};
// A year in one picture. A month opens when pressed.
function year(){
 const T=today(),ys=[];for(let y=+T.slice(0,4);y>=+first0().slice(0,4);y--)ys.push(y);
 return ys.map(y=>{let c=0;const h=[...Array(12)].map((_,m)=>{const a=y+'-'+String(m+1).padStart(2,'0')+'-01',n=new Date(y,m+1,0).getDate();if(key(new Date(y,m,n,12))<first0())return'';let d='<i class="no"></i>'.repeat(date(a).getDay()),got=0;
  for(let i=0;i<n;i++){const k=plus(a,i),p=one(k);if(p)got++;d+='<i class="'+(p?'me':k>T||k<first0()?'la':'')+'"></i>'}c+=got;
  return'<button data-do="mon" data-k="'+a+'" aria-label="'+y+'년 '+(m+1)+'월 열기, 사진 있는 날 '+got+'일"'+(a.slice(0,7)===T.slice(0,7)?' class="nowm"':'')+(a>T?' disabled':'')+'><b>'+(m+1)+'월</b><span>'+d+'</span></button>'}).join('');
  return'<section class="yy"><h2>'+y+'년<small>'+c+'일의 기록</small>'+(c?'<button data-do="poster" data-y="'+y+'" data-c="'+c+'" aria-label="'+y+'년을 이미지로 내보내기">'+icon('Share',21)+'</button>':'')+'</h2><div class="ym">'+h+'</div></section>'}).join('')
}
// The year as a picture to share. It holds the pattern only, never a photo.
let shotImg=null,shotName='';
async function poster(y,n){
 shotImg=null;shotName=y+'년_기록.png';sheet('<h2 id="palt">'+y+'년의 기록</h2><img class="card9" alt="'+y+'년의 기록 이미지"><p class="hintc" id="phint" role="status"></p><button class="ok pri" data-do="cutshare" disabled>공유하기</button><button class="del gray" data-do="cutsave" disabled>이미지 저장</button>');
 const T=today(),c=document.createElement('canvas'),g=c.getContext('2d'),W=1080,H=1920,F='Pretendard,"Apple SD Gothic Neo",sans-serif',col=getComputedStyle(document.documentElement).getPropertyValue('--me').trim();c.width=W;c.height=H;
 try{await Promise.all([800,600,500].map(w=>document.fonts.load(w+' 60px Pretendard',y+'년일월의기록을남겼어요하루한장0123456789')))}catch{}
 g.fillStyle='#fff';g.fillRect(0,0,W,H);const text=(t,x,yy,w,z,col,al='left')=>{g.font=w+' '+z+'px '+F;g.fillStyle=col;g.textAlign=al;g.fillText(t,x,yy)};
 text(y+'년의 기록',90,218,800,78,'#1d2024');text(n+'일을 남겼어요',92,290,500,40,'#66707a');
 const list=[...Array(12)].map((_,m)=>m).filter(m=>key(new Date(y,m+1,0,12))>=first0()),cw=268,gap=48,top=390,rh=list.length>9?332:350;
 list.forEach((m,q)=>{const X=90+q%3*(cw+gap),Y=top+Math.floor(q/3)*rh,a=y+'-'+String(m+1).padStart(2,'0')+'-01',off=date(a).getDay(),days2=new Date(y,m+1,0).getDate(),u=cw/7;text(m+1+'월',X+3,Y,600,30,'#66707a');
  for(let i=0;i<days2;i++){const k=plus(a,i),o=off+i;g.beginPath();g.arc(X+(o%7+.5)*u,Y+38+Math.floor(o/7)*u,u*.43,0,7);g.fillStyle=one(k)?col:k>T||k<first0()?'#f7f9fa':'#eef1f3';g.fill()}});
 text(NAME,990,1800,700,40,'#8995a0','right');const e=$('#pal .card9');if(!e)return;e.src=c.toDataURL('image/png');shotImg=await new Promise(ok=>c.toBlob(ok,'image/png'));for(const b of document.querySelectorAll('#pal .sf button'))b.disabled=false
}
// A day as one 9:16 picture to share. Three frames, three tones; each frame remembers its own tone.
let cutk=null,cutn=0,cutims={};
const FRAMES=[['num','숫자'],['cam','카메라'],['pol','폴라로이드']],TONES=[['c','컬러'],['bw','흑백'],['film','필카']],
cutOn=()=>{const o=S.cut??={};o.d??=true;o.n??=true;o.fr??='num';o.tn??={};o.pc??='w';return o},toneOf=o=>o.tn[o.fr]||'c',
pic1=src=>new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src}),
cutrow=()=>{const o=cutOn(),seg=(a,l,q,v)=>'<div class="sg9" role="radiogroup" aria-label="'+a+'" style="--n:'+l.length+';--i:'+l.findIndex(x=>x[0]===v)+'"><i></i>'+l.map(([k,t])=>'<button role="radio" data-do="cutset" data-q="'+q+'" data-v="'+k+'" aria-checked="'+(k===v)+'">'+t+'</button>').join('')+'</div>',b=(q,t)=>'<button data-do="cutopt" data-q="'+q+'" aria-pressed="'+o[q]+'">'+icon('Check',16)+t+'</button>';
 return seg('프레임',FRAMES,'fr',o.fr)+seg('색감',TONES,'tn',toneOf(o))+'<div class="opt9" role="group" aria-label="이미지에 넣을 것">'+b('d','날짜')+(one(cutk)?.cap?b('n','한마디'):'')+(o.fr==='pol'?'<span class="pc9" role="radiogroup" aria-label="폴라로이드 색">'+[['w','하얀색'],['k','검정색']].map(([k,t])=>'<button role="radio" class="'+k+'" data-do="cutset" data-q="pc" data-v="'+k+'" aria-checked="'+(o.pc===k)+'" aria-label="'+t+' 프레임"></button>').join('')+'</span>':'')+'</div>'},
// Redrawing the row keeps the sliding pill's old place for a moment, so that it slides to the new one.
cutsync=()=>{const e=$('#pal .ct9');if(!e)return;const old=[...e.querySelectorAll('.sg9')].map(x=>x.style.getPropertyValue('--i')),at=document.activeElement?.closest?.('.ct9 button'),q=at&&'[data-q="'+at.dataset.q+'"]'+(at.dataset.v?'[data-v="'+at.dataset.v+'"]':'');e.innerHTML=cutrow();const n=[...e.querySelectorAll('.sg9')],to=n.map(x=>x.style.getPropertyValue('--i'));n.forEach((x,i)=>x.style.setProperty('--i',old[i]));e.offsetWidth;n.forEach((x,i)=>x.style.setProperty('--i',to[i]));if(q)e.querySelector(q)?.focus({preventScroll:true})},
cutset=(q,v)=>{const o=cutOn();if(q==='tn')o.tn[o.fr]=v;else o[q]=v;save();cutsync();cutmsg('');cutdraw()};
function cut(k){
 const pal=$('#pal');cutk=k;cutims={};shotName=k+'.jpg';sheet('<h2 id="palt">이미지로 내보내기</h2><img class="card9 cut9" alt="'+md(k)+' 기록 이미지" draggable="false"><div class="ct9">'+cutrow()+'</div><p class="hintc" id="phint" role="status"></p><button class="ok pri" data-do="cutshare" disabled>공유하기</button><button class="del gray" data-do="cutsave" disabled>이미지 저장</button>');
 // A sideways swipe on the picture goes to the next frame.
 const im=$('#pal .cut9');let p=null;im.onpointerdown=e=>{p=[e.clientX,e.clientY]};im.onpointercancel=()=>{p=null};im.onpointerup=e=>{if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];p=null;if(Math.abs(x)<36||Math.abs(x)<Math.abs(y))return;const n=FRAMES.findIndex(f=>f[0]===cutOn().fr)+(x<0?1:-1);if(FRAMES[n])cutset('fr',FRAMES[n][0])};
 cutdraw()
}
// Digits drawn from Anton (SIL Open Font License), each 100 high: [width, outline].
const NUM={"0":[52.9,"M26.5 100.9Q13.8 100.9 6.9 93.8Q0 86.7 0 73.4V28.3Q0 14.2 6.6 6.7Q13.1 -0.9 26.5 -0.9Q39.9 -0.9 46.4 6.7Q52.9 14.2 52.9 28.3V73.4Q52.9 86.7 46.1 93.8Q39.2 100.9 26.5 100.9ZM26.5 82.5Q28.8 82.5 30.1 80.4Q31.4 78.3 31.4 75.7V26.3Q31.4 22.8 30.6 20.2Q29.9 17.5 26.5 17.5Q23.1 17.5 22.3 20.2Q21.5 22.8 21.5 26.3V75.7Q21.5 78.3 22.9 80.4Q24.2 82.5 26.5 82.5Z"],"1":[33.6,"M12.4 100V23Q10.3 25.4 6.8 26.9Q3.2 28.4 0 28.4V12.5Q3 12 6.5 10.5Q9.9 9 12.9 6.4Q15.9 3.7 17.5 0H33.6V100Z"],"2":[52.8,"M0.2 100V95.2Q0.2 87.8 2.5 81.9Q4.8 75.9 8.5 70.8Q12.1 65.8 16.1 60.9Q20 56.1 23.6 51.1Q27.1 46.1 29.4 40.2Q31.6 34.3 31.6 27Q31.6 23.5 30.6 20.9Q29.5 18.4 26.2 18.4Q21.2 18.4 21.2 27.3V39.5H0.2Q0.2 38.2 0.1 36.6Q0 34.9 0 33.4Q0 22.6 2.3 15.1Q4.5 7.6 10.3 3.6Q16.1 -0.3 26.5 -0.3Q39 -0.3 45.9 6.6Q52.8 13.6 52.8 26.6Q52.8 35.4 50.5 42Q48.2 48.6 44.5 54Q40.7 59.5 36.2 64.8Q33 68.7 30.1 72.6Q27.1 76.6 24.8 81.1H52.1V100Z"],"3":[52.4,"M25.3 101.1Q12 101.1 6 94.2Q0 87.2 0 73.1V62.6H20.5V73.1Q20.5 77.1 21.5 79.9Q22.5 82.6 26 82.6Q29.5 82.6 30.4 79.6Q31.4 76.7 31.4 69.9V67.4Q31.4 62.2 29.7 58.4Q27.9 54.5 22.9 54.5Q22.3 54.5 21.8 54.5Q21.3 54.6 21 54.6V36.7Q26.1 36.7 28.8 34.4Q31.6 32.1 31.6 26.7Q31.6 18.2 26.7 18.2Q23.5 18.2 22.4 20.7Q21.3 23.2 21.3 27V30H0.6Q0.6 29.3 0.5 28.3Q0.5 27.4 0.5 26.5Q0.5 12.7 6.9 6.3Q13.3 -0.1 26.6 -0.1Q52.1 -0.1 52.1 26.5Q52.1 33.8 50.1 38.6Q48.2 43.4 42.8 45.4Q47 47.4 49.1 50.6Q51.1 53.8 51.7 58.5Q52.4 63.2 52.4 69.9Q52.4 84.9 46.1 93Q39.8 101.1 25.3 101.1Z"],"4":[55.4,"M29.6 100.1V84.2H0V68.6L18.9 0H50V67.5H55.4V84.2H50V100.1ZM17.8 67.5H29.6V17.1Z"],"5":[52.9,"M26.1 101.4Q14.6 101.4 7.3 95.7Q0 90 0 78.2V63.3H20.8V71.9Q20.8 74.6 21.1 77.1Q21.4 79.6 22.5 81.1Q23.7 82.7 26.1 82.7Q29.4 82.7 30.4 80.6Q31.4 78.4 31.4 75V55.3Q31.4 52.9 31.1 50.5Q30.8 48.1 29.7 46.5Q28.6 44.9 26.2 44.9Q20.6 44.9 20.6 53.2H2.2V0H49.9V18.7H21.2V32.8Q22.7 31 25.2 29.6Q27.7 28.2 31.1 28.2Q37.9 28.2 42.2 30.8Q46.5 33.4 48.8 38.1Q51.1 42.8 52 48.9Q52.9 55 52.9 62.1Q52.9 71.1 51.9 78.3Q51 85.6 48.2 90.7Q45.5 95.9 40.2 98.7Q34.9 101.4 26.1 101.4Z"],"6":[53.0,"M27 100.9Q16.6 100.9 10.7 97.4Q4.8 93.8 2.4 86.7Q0 79.5 0 68.8V41.8Q0 31.4 0.9 23.5Q1.8 15.5 4.5 10.1Q7.3 4.7 12.8 1.9Q18.3 -0.9 27.5 -0.9Q33.8 -0.9 39.3 1.3Q44.7 3.5 48.1 7.9Q51.4 12.2 51.4 18.7V29.5H32.2V27.5Q32.2 25 31.9 22.5Q31.7 20 30.7 18.3Q29.6 16.7 27.2 16.7Q23.9 16.7 22.5 18.5Q21.2 20.4 21.2 23.9V43.9Q22.7 41.2 25.5 39.6Q28.3 38 32.4 38Q40.7 38 45.2 41.3Q49.6 44.6 51.3 51.2Q53 57.8 53 67.7Q53 77.7 50.6 85.2Q48.2 92.6 42.4 96.8Q36.7 100.9 27 100.9ZM26.2 82.5Q29.8 82.5 30.4 79.5Q31.1 76.5 31.1 71.9V63.8Q31.1 55.7 26.5 55.7Q21.2 55.7 21.2 62.7V75.1Q21.2 82.5 26.2 82.5Z"],"7":[50.4,"M4.3 99.9Q5.2 86 8.2 73.8Q11.2 61.7 15.1 51.2Q19 40.7 22.7 32L28.2 18.5H0V0H50.4V10.9Q50.4 16.9 48.4 23.1Q46.5 29.2 43.2 36.6Q36.2 52.6 32 68.5Q27.8 84.3 26.9 99.9Z"],"8":[52.2,"M26.1 101.1Q12 101.1 6 93Q0 85 0 70.2V63.5Q0 55.9 1.8 51.2Q3.6 46.5 8.5 44Q3.9 42.1 2 37.7Q0.1 33.3 0.1 26.8V24.2Q0.1 10.9 6.7 4.9Q13.4 -1.2 26.1 -1.2Q39.2 -1.2 45.7 5Q52.1 11.2 52.1 25Q52.1 32.2 50.4 37.1Q48.7 42 43.7 44.1Q49.1 46.9 50.7 51.4Q52.2 55.9 52.2 63.5V70.2Q52.2 85 46.2 93Q40.2 101.1 26.1 101.1ZM26.1 35.6Q31.4 35.6 31.4 26.1Q31.4 22.9 30.3 20Q29.2 17.2 26.1 17.2Q23.1 17.2 21.9 20Q20.8 22.9 20.8 26.1Q20.8 35.6 26.1 35.6ZM26.1 81.3Q31.6 81.3 31.6 72.5V63.4Q31.6 58.8 30.4 56.3Q29.1 53.7 26.1 53.7Q23 53.7 21.9 56.3Q20.7 58.8 20.7 63.4V72.5Q20.7 81.3 26.1 81.3Z"],"9":[53.0,"M25.5 100.9Q19.2 100.9 13.7 98.7Q8.3 96.5 4.9 92.2Q1.6 87.8 1.6 81.3V70.5H20.8V72.6Q20.8 75.1 21.1 77.6Q21.4 80.1 22.4 81.7Q23.5 83.4 25.8 83.4Q29.2 83.4 30.5 81.5Q31.8 79.7 31.8 76.2V56.2Q30.4 58.8 27.5 60.4Q24.7 62.1 20.6 62.1Q12.4 62.1 7.9 58.7Q3.4 55.4 1.7 48.8Q0 42.2 0 32.4Q0 22.4 2.4 14.9Q4.9 7.4 10.6 3.3Q16.3 -0.9 26.1 -0.9Q36.5 -0.9 42.4 2.7Q48.2 6.2 50.6 13.4Q53 20.5 53 31.2V58.3Q53 68.7 52.2 76.6Q51.3 84.6 48.5 89.9Q45.7 95.3 40.2 98.1Q34.7 100.9 25.5 100.9ZM26.5 44.4Q31.8 44.4 31.8 37.3V24.9Q31.8 17.5 26.8 17.5Q23.3 17.5 22.6 20.5Q21.9 23.5 21.9 28.2V36.2Q21.9 44.4 26.5 44.4Z"]};
// Thin camera digits, as lines in a 50 by 100 box.
const THIN={0:'M8 0H42L50 8V92L42 100H8L0 92V8Z',1:'M14 14L32 0V100',2:'M0 16V8L8 0H42L50 8V38L0 92V100H50',3:'M0 8L8 0H42L50 8V40L42 48H16M42 48L50 56V92L42 100H8L0 92',4:'M38 100V0L0 68V74H50',5:'M48 0H4V44H40L50 54V92L42 100H8L0 92',6:'M46 0H10L0 10V92L8 100H42L50 92V52L42 44H0',7:'M0 0H50V10L18 100',8:'M8 0H42L50 8V40L42 48H8L0 40V8ZM8 48L0 56V92L8 100H42L50 92V56L42 48',9:'M50 56H8L0 48V8L8 0H42L50 8V90L40 100H6'};
let grain9=null;
// Tones are worked out pixel by pixel, because Safari's canvas has no filters.
function toned(p,im,w,h,tone){
 const key9=[p.id,p.x,p.y,p.z,w,h,tone].join();if(cutims[key9])return cutims[key9];
 const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:tone!=='c'});c.width=w;c.height=h;g.fillStyle='#8b959f';g.fillRect(0,0,w,h);
 if(im){const q=Math.max(w/im.width,h/im.height)*(p.r&&p.z||1),iw=im.width*q,ih=im.height*q;g.imageSmoothingQuality='high';g.drawImage(im,(w-iw)*(p.x??.5),(h-ih)*(p.y??.5),iw,ih)}
 if(tone!=='c'){
  if(!grain9){grain9=new Int8Array(65536);let z=7;for(let i=0;i<65536;i++){z=(z*1103515245+12345)%2147483648;grain9[i]=(z/2147483648+((z>>9)%1000)/1000-1)*12}}
  const cv=(f)=>Uint8ClampedArray.from({length:256},(_,i)=>f(i/255)*255),sc=v=>v*v*(3-2*v),B=cv(v=>.025+.955*(v*.45+sc(v)*.55)),R1=cv(v=>.075+.90*(v*.62+sc(v)*.38)+.015),G1=cv(v=>.07+.88*(v*.65+sc(v)*.35)),B1=cv(v=>.10+.74*(v*.8+sc(v)*.2)),d=g.getImageData(0,0,w,h),a=d.data,bw=tone==='bw';
  for(let y=0,i=0;y<h;y++){const vy=(y/h-.5)*2;for(let x=0;x<w;x++,i+=4){const vx=(x/w-.5)*2,v=1-(bw?.1:.17)*Math.max(0,vx*vx+vy*vy-.45),n=grain9[((y*7919^(y>>3)*104729)+x*(1+(y&3)*2))&65535],l=a[i]*.3+a[i+1]*.59+a[i+2]*.11;
   if(bw)a[i]=a[i+1]=a[i+2]=B[l|0]*v+n;else{const s9=.84;a[i]=R1[(l+(a[i]-l)*s9)|0]*v+n+4;a[i+1]=G1[Math.max(0,Math.min(255,(l+(a[i+1]-l)*s9)|0))]*v+n;a[i+2]=B1[Math.max(0,Math.min(255,(l+(a[i+2]-l)*s9)|0))]*v+n}}}
  g.putImageData(d,0,0);
  if(!bw){g.globalCompositeOperation='screen';const q=g.createLinearGradient(w,0,w*.7,h*.25);q.addColorStop(0,'rgba(255,120,50,.34)');q.addColorStop(1,'rgba(255,120,50,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}
 }
 return cutims[key9]=c
}
async function cutdraw(){
 const me1=++cutn,k=cutk,p=one(k),o={...cutOn()},tone=toneOf(o),W=1080,H=1920,c=document.createElement('canvas'),g=c.getContext('2d'),F='Pretendard,"Apple SD Gothic Neo",sans-serif',cap=o.n&&p.cap||'',time=clock(p),
 WD=['SUN','MON','TUE','WED','THU','FRI','SAT'][date(k).getDay()],MO='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[+k.slice(5,7)-1];
 shotImg=null;for(const b of document.querySelectorAll('#pal .sf button'))b.disabled=true;c.width=W;c.height=H;
 const[im]=await Promise.all([cutims.raw??=pic1(p.src),...[800,700,600,500].map(w=>document.fonts.load(w+' 60px Pretendard','ABCDEFGHIJKLMNOPQRSTUVWXYZ. 0123456789하루한장'+cap).catch(()=>{}))]);if(me1!==cutn)return;
 const sp=v=>{try{g.letterSpacing=v+'px'}catch{}},put=(t,x,y,w,z,ls=0,al='center')=>{g.font=w+' '+z+'px '+F;sp(z*ls);g.textAlign=al;g.fillText(t,x+(al==='center'?z*ls/2:al==='right'?z*ls:0),y)},
 shade=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,'rgba(12,18,26,'+a+')');q.addColorStop(1,'rgba(12,18,26,'+b+')');g.fillStyle=q;g.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))},glow=()=>{g.fillStyle='#fff';g.strokeStyle='#fff';g.shadowColor='rgba(12,18,26,.34)';g.shadowBlur=34;g.shadowOffsetY=6},
 photo=(x,y,w,h)=>g.drawImage(toned(p,im,w,h,tone),x,y),
 // A line as wide as it may be, in two rows at most.
 words=(t,x,y,max,w,z,lh,al)=>{g.font=w+' '+z+'px '+F;sp(z*-.03);const rows=[''];for(const q of t.split(' ')){const n=(rows.at(-1)+' '+q).trim();if(rows.at(-1)&&g.measureText(n).width>max)rows.push(q);else rows[rows.length-1]=n}rows.forEach((r,i)=>put(r,x,y+(i-(al==='up'?rows.length-1:0))*lh,w,z,-.03,al==='up'?'left':al));return rows.length};
 ({num(){
  // The day of the month, very large, over the photo.
  photo(0,0,W,H);shade(0,420,.45,0);shade(H-760,H,0,.66);glow();if(o.d){const ds=[...String(+k.slice(8))],hh=330,q=hh/100,gap=5;let x=70;const top=H-(cap?330:190)-hh,all=new Path2D();for(const d of ds){all.addPath(new Path2D(NUM[d][1]),new DOMMatrix([q,0,0,q,x,top]));x+=(NUM[d][0]+gap)*q}g.fill(all);put(MO+' '+k.slice(0,4),74,top-44,700,48,.04,'left')}
  if(cap)words(cap,74,H-190,W-150,600,58,76,'up')
 },cam(){
  // As seen through a camera: a focus mark, the time it was taken, the date below it.
  photo(0,0,W,H);shade(0,380,.34,0);shade(H-720,H,0,.62);glow();g.shadowBlur=22;g.lineCap='round';g.lineJoin='round';
  const cy=H*.44,a=170,b=110,l=36;g.lineWidth=5;g.beginPath();for(const[sx,sy]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(W/2+sx*a,cy+sy*(b-l));g.lineTo(W/2+sx*a,cy+sy*b);g.lineTo(W/2+sx*(a-l),cy+sy*b)}g.stroke();
  const base=H-(cap?300:210)-(o.d?64:0),q=1.5;let x=70;for(const ch of time){if(ch===':'){for(const y of[.3,.7]){g.beginPath();g.arc(x+18,base-100*q*(1-y),8,0,7);g.fill()}x+=66;continue}g.save();g.translate(x,base-100*q);g.scale(q,q);g.lineWidth=5;g.stroke(new Path2D(THIN[ch]));g.restore();x+=106}
  if(o.d)put(WD+'   '+MO+' '+ +k.slice(8)+'   '+k.slice(0,4),70,base+80,500,42,.1,'left');if(cap)words(cap,70,H-170,W-140,600,50,66,'up')
 },pol(){
  // A print on a table, with the line written below the photo.
  const white=o.pc==='w',w=888,x=(W-w)/2,ph=w-96,h=ph*1.25,foot=cap||o.d?270:96,y=(H-h-48-foot)/2;g.fillStyle=white?'#e9eaec':'#2b2d31';g.fillRect(0,0,W,H);
  g.save();g.shadowColor='rgba(12,18,26,.28)';g.shadowBlur=60;g.shadowOffsetY=26;g.fillStyle=white?'#fdfcfa':'#0c0c0d';g.fillRect(x,y,w,h+48+foot);g.restore();photo(x+48,y+48,ph,h);g.fillStyle=white?'#24262a':'#fff';
  const X=x+54,Y=y+48+h;if(cap)words(cap,X,Y+92,ph-12,600,50,62,'left');if(o.d)put(k.replaceAll('-','. '),cap?x+w-54:X,Y+foot-44,500,36,.04,cap?'right':'left')
 }})[o.fr]();
 const e=$('#pal .cut9');if(!e)return;const u=c.toDataURL('image/jpeg',.92),blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.92));if(me1!==cutn||!$('#pal .cut9'))return;e.src=u;shotImg=blob;for(const b of document.querySelectorAll('#pal .sf button'))b.disabled=false
}
const cutmsg=t=>{const e=$('#phint');if(e)e.textContent=t},
cutkeep=(ok='이미지를 저장했어요')=>{if(!shotImg)return;const a=document.createElement('a');a.href=URL.createObjectURL(shotImg);a.download=shotName;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);cutmsg(ok)},
cutsend=async()=>{if(!shotImg)return;const f=new File([shotImg],shotName,{type:shotImg.type});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}}cutkeep('여기선 공유 창이 안 열려서 이미지로 저장했어요')};
let gone9=null,keep9=false,end7=null;
// The chosen day stands in a box of its own, .here, and the days beside it in boxes just like it, .side. A day that is swiped in only trades one name for the other and stays where it was drawn.
const here9=c=>c.querySelector(':scope>.here')||c,kids9=c=>[...here9(c).children].filter(x=>!x.matches('.side,.gh9,.here'));
function cards(){
 const box=$('#cards');if(flow9)flow9.land();
 if(wide()){last0='';same0=false;gone9=null;box.m9=mode;}
 if(mode==='y'){box.innerHTML=year();return}
 if(wide()&&!days().length){box.innerHTML='<div class="no9">'+icon('LayoutGrid',40)+'<p>아직 모인 사진이 없어요</p><button data-do="shoot">오늘의 한 장 남기기</button></div>';return}
 if(wide()){const m={};days().reverse().forEach(k=>(m[k.slice(0,7)]??=[]).push(k));
  box.innerHTML='<div>'+Object.keys(m).map(x=>'<h2 class="mh">'+(x.slice(0,4)===today().slice(0,4)?'':x.slice(0,4)+'년 ')+ +x.slice(5)+'월</h2><div class="tiles">'+m[x].map(k=>'<button data-do="see" data-k="'+k+'" aria-label="'+md(k)+' 사진 보기">'+'<span class="pic" style="'+frame9(one(k))+'"></span>'+'<b>'+ +k.slice(8)+'일</b></button>').join('')+'</div>').join('')+'</div>';return}
 // The same card as on the day before, such as an empty day ahead, stays where it is instead of coming in again.
 const h=sel?dayCards(sel):'',here=box.querySelector(':scope>.here'),sides=[...box.querySelectorAll(':scope>.side')],keep=keep9;let in9=null;keep9=false;
 same0=h===last0&&!!here&&(!sides.length||keep&&here.k9===sel);if(!same0){
  // A day swiped in is already drawn beside the old one, so it stays just as it is: drawn again, or moved elsewhere in the page, its photo would be blank for a moment. Caught on the way, the days around it stay too.
  in9=sides.find(x=>x.k9===sel&&x.h9===h);const kids=kids9(box);gone9=in9||!kids.length||box.m9!==mode?null:kids;
  if(in9){if(keep&&here){here.className='side';here.inert=true}for(const x of[...box.children])if(x!==in9&&!(keep&&x.matches('.side')))x.remove();in9.className='here';in9.inert=false;in9.style.left=''}
  else box.innerHTML='<div class="here">'+h+'</div>'}
 const on9=here9(box);on9.k9=sel;on9.h9=h;box.m9=mode;last0=h;
 // Beside the old day it was already given its size.
 if(keep||in9&&$('#app').scrollHeight<=$('#app').clientHeight)box.lim??=on9.lim;else fitAll();
}
// Between the calendar and the gallery the photo of the chosen day goes from the one place to the other, and the page around it changes meanwhile. Without such a photo in sight the pages only fade.
// The photos already on the screen leave with the old page, so none of them is drawn anew.
const OUT7='cubic-bezier(.22,.85,.3,1)',T7=340,
// The frame that shows a day's photo in the calendar, and the one in the gallery if it is in sight.
card7=()=>here9($('#cards')).querySelector(':scope>.photo'),
tile7=(k,b=body)=>{const e=k&&b.querySelector('.tiles button[data-k="'+k+'"]'),q=e&&at8(e),o=P0();return q&&q.t+q.h>o.top+70&&q.t<o.top+o.height-90?e:null},
pane7=e=>e&&at8(e),
turn7=f=>{
 end7?.();const c=$('#cards'),app=$('#app');if(still||!app.animate)return f();
 flow9?.land();$('.gh9')?.remove();const was=mode,top=app.scrollTop,big=was==='1'?card7():null,kids=[...c.childNodes];c.classList.remove('in');c.replaceChildren();last0='';
 const old=body.cloneNode(true),g=document.createElement('div'),l=[],go=(e,k,o)=>l.push(e.animate(k,{duration:T7,easing:OUT7,fill:'both',...o}));old.querySelector('#cards').append(...kids);g.className='sn9 pg7';g.inert=true;g.setAttribute('aria-hidden','true');g.append(old);
 f();app.after(g);if(was==='1'&&ribbon&&!ribbon.isConnected)old.querySelector('#strip')?.replaceWith(ribbon);g.scrollTop=top;
 const to=mode==='1'?card7():null,a=to?pane7(tile7(sel,old)):big?pane7(tile7(sel)):null,
 // Lays the page so that its card stands over the tile, cut to the tile's own shape.
 lay=e=>{const h=e.closest('.here'),x=at8(h),y=at8(e),z=Math.max(a.w/y.w,a.h/y.h),R=parseFloat(getComputedStyle(e.querySelector('.photo')||e).borderTopLeftRadius)||0;h.style.transformOrigin='0 0';
  return[h,'translate('+(a.x-x.l-(y.x-x.l)*z)+'px,'+(a.y-x.t-(y.y-x.t)*z)+'px) scale('+z+')','inset('+Math.max(0,(y.h-a.h/z)/2)+'px '+Math.max(0,(y.w-a.w/z)/2)+'px round '+12/z+'px)','inset(0px 0px round '+R+'px)']};
 if(a&&to){const[h,m,c0,c1]=lay(to);go(h,[{transform:m},{transform:'none'}]);go(to,[{clipPath:c0},{clipPath:c1}]);go(g,[{opacity:1},{opacity:0}],{duration:170,easing:'ease-out'})}
 else if(a){const[h,m,c0,c1]=lay(big);go(h,[{transform:'none'},{transform:m}]);go(big,[{clipPath:c1},{clipPath:c0}]);go(g,[{backgroundColor:'#fff'},{backgroundColor:'#fff0'}],{duration:190,easing:'ease-out'});for(const e of[old.querySelector('#top'),...[...h.children].filter(e=>!e.contains(big)),...big.querySelectorAll('.tag,.ex')].filter(e=>+getComputedStyle(e).opacity))go(e,[{opacity:1},{opacity:0}],{duration:130,easing:'ease-out'});go(big,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],{easing:'linear'})}
 else go(g,[{opacity:1},{opacity:0}],{duration:240,easing:'ease-out'});
 const t=setTimeout(()=>end7?.(),T7+20);end7=()=>{end7=null;clearTimeout(t);l.forEach(x=>x.cancel());if(to)here9(c).style.transformOrigin='';g.remove()}
};
// On a short screen the photo gives up a little of its size, so that the day never has to scroll.
const room9=box=>{const e=box.querySelector(':scope>.photo,:scope>.none9');if(!e||mode!=='1')return;e.style.setProperty('--ph','100%');const c=$('#cards'),a=$('#app'),W=c.clientWidth;if(!W||!c.offsetHeight)return;
 const room=box.lim??=c.offsetHeight-Math.max(0,a.scrollHeight-a.clientHeight),w=Math.floor(Math.min(W,Math.max(W*.56,room*A)));if(w<W)e.style.setProperty('--ph',w+'px')},
fitAll=()=>{const c=$('#cards');if(c){const e=here9(c);delete e.lim;room9(e);c.lim=e.lim}};
new ResizeObserver(()=>{if(!page)fitAll()}).observe($('#app'));
// The whole page takes a swipe, margins included: the week above the strip's lower edge, the photos below it.
const area=e=>{if(!e.target.closest?.('#body')||wide())return'';const b=$('#strip')?.getBoundingClientRect();return b&&e.clientY<b.bottom?'strip':'cards'};
// Swiping the photos goes only to the days with a photo, and today.
const beside=(n,from=sel)=>{if(!from)return null;const T=today(),l=days().filter(k=>n<0?k<from:k>from&&k<T);return n<0?l.at(-1)||null:l[0]||(from<T?T:null)};
// A hard throw of the photo in the week runs on over several days, only those with a photo, six at most, and today is always a stop. How far it goes comes from the speed, as for the days above it.
const FAR9=6,path9=(n,from=sel)=>{const l=[],T=today();for(let k=from;l.length<FAR9;){if(n>0&&k>=T)break;k=beside(n,k);if(!k)break;l.push(k);if(k===T)break}return l},
seen9=new Set,ahead9=()=>{for(const n of[-1,1])for(const k of path9(n))for(const p of of(k))if(!seen9.has(p.src)){seen9.add(p.src);new Image().src=p.src}},
// Puts the days of the list, each with its place counted from the chosen one, beside it. One that stands there already is only given its place.
beside9=(c,l)=>{const old=[...c.querySelectorAll(':scope>.side')],on=l.map(([k,j])=>{const h=dayCards(k);let e=old.find(x=>x.k9===k&&x.h9===h);if(!e){e=document.createElement('div');e.className='side';e.inert=true;e.innerHTML=h;e.h9=h;e.k9=k;e.lim=c.lim;c.append(e);room9(e)}e.style.left='calc('+j*100+'% + '+j*36+'px)';return e});for(const x of old)if(!on.includes(x))x.remove()};
let flow9=null;
// The speed of a throw, in px per ms. It goes by the screen's own clock, since the page may be late in hearing of a move, takes every point the screen gives, leaves out the moment the finger rests before it sets off, and lays one line through the rest, so that a single shaky point decides nothing.
const mark9=(p,e)=>{const l=e.getCoalescedEvents?.()||[];for(const q of l.length?l:[e])if(!p.l.length||q.timeStamp>=p.l.at(-1)[0])p.l.push([q.timeStamp,q.clientX]);while(p.l.length>2&&e.timeStamp-p.l[0][0]>100)p.l.shift()},
speed9=(p,t)=>{let l=p.l;if(l.length<2||t-l.at(-1)[0]>70)return 0;let i=0;while(i<l.length-2&&Math.abs(l[i+1][1]-l[0][1])<5)i++;l=l.slice(i);const n=l.length,a=l.reduce((s,q)=>s+q[0],0)/n,b=l.reduce((s,q)=>s+q[1],0)/n;let x=0,y=0;for(const q of l){x+=(q[0]-a)*(q[1]-b);y+=(q[0]-a)**2}return y<16?0:x/y},
// The speeds at which a throw takes a second photo, a third, and so on, on a phone 390 wide. A short flick takes one photo however quick it is: only a finger that has gone LONG9 of the width throws further.
// One flick right after another is someone going photo by photo, quicker each time, so there a throw has to be harder still.
LONG9=.3,far9=(v,w,d,again)=>Math.abs(d)<w*LONG9?1:1+[2.4,2.8,3.3,3.9,4.6].filter(x=>Math.abs(v)*390/w>=x*(again?1.35:1)).length;
// The days above move along with the photos, and the ring and the title name the day in the middle.
const stream9=(p,l,v,dir)=>{
 const c=$('#cards'),W=c.clientWidth+36,all=[sel,...l],n=l.length,ks=range(),end=l[n-1],out=end<ks[0]||end>ks[1],f0=fp,f1=(out?ix(end):ix(anchor))-6,i0=ix(sel),span=ix(end)-i0,x0=p.s||0,D=-dir*n*W-x0,T=Math.min(1200,Math.max(420,2.2*Math.abs(D/v))),t0=performance.now();
 cancelAnimationFrame(run);run=0;beside9(c,l.map((k,i)=>[k,dir*(i+1)]));
 const o=flow9={x:x0,id:0,out,way:-dir,at(x){o.x=x;c.style.transform='translateX('+x+'px)';const u=Math.min(n,Math.max(0,-dir*x/W)),a=Math.floor(u),b=Math.min(n,a+1),d=ix(all[a])+(ix(all[b])-ix(all[a]))*(u-a);if(f1!==f0)flowSet(f0+(f1-f0)*(d-i0)/span);const k=all[Math.round(u)];if(k!==o.k){o.k=k;const h=$('.hd h1 button');if(h)h.textContent=md(k);$('#flow')?.querySelectorAll('.c').forEach(e=>e.setAttribute('aria-pressed',e.dataset.k===k))}},
  // The day nearest the middle becomes the chosen one; what is left of the way to it is given back.
  land(keep){cancelAnimationFrame(o.id);flow9=null;page=null;const u=Math.min(n,Math.max(0,-dir*o.x/W)),j=Math.round(u),k=all[j],p7=fp;c.style.transform='';if(!j&&!keep)c.querySelectorAll(':scope>.side').forEach(x=>x.remove());sel=k;if(out)anchor=k;keep9=!!keep;draw();on7(p7);return o.x+dir*j*W}};
 const f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/T));o.at(x0+D*(1-(1-q)**2.2));if(q<1&&(1-q)**2.2*Math.abs(D)>.4)o.id=requestAnimationFrame(f);else{o.at(x0+D);o.land();$('#app').scrollTo({top:0,behavior:'smooth'})}};o.id=requestAnimationFrame(f)
};
let t9=0;const tell9=t=>{$('.tst9')?.remove();clearTimeout(t9);const e=document.createElement('div');e.className='tst9';e.setAttribute('role','status');e.textContent=t;$('#pal').append(e);e.offsetWidth;e.classList.add('on');t9=setTimeout(()=>{e.classList.remove('on');setTimeout(()=>e.remove(),260)},2200)};
let tt=0;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)};
let page=null;
const sides9=(p,c)=>{p.go=true;p.to=[beside(-1),beside(1)];
 c.classList.remove('in');$('.gh9')?.remove();const l=p.to.flatMap((k,i)=>k?[[k,i?1:-1]]:[]),r=p.r||0,more=(Math.abs(r)>c.clientWidth*.6||r*p.way>0)&&path9(r>0?-1:1)[1];if(more)l.push([more,r>0?-2:2]);beside9(c,l);if(mode==='1'&&!still)ahead9()};
// A press on anything else is still that press. The photos wait while the finger is down, so that what is under it is not drawn anew, and come to rest as it does its work.
document.addEventListener('pointerdown',e=>{if(flow9&&e.isPrimary&&area(e)!=='cards'){cancelAnimationFrame(flow9.id);flow9.wait=true}},true);
document.addEventListener('click',()=>{if(flow9&&performance.now()-eat>=60)flow9.land()},true);
for(const t of['pointerup','pointercancel'])document.addEventListener(t,()=>{const o=flow9;if(o?.wait)setTimeout(()=>{if(flow9!==o)return;const r=o.land();$('#cards').animate?.([{transform:'translateX('+r+'px)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.22,.85,.3,1)'})},90)});
document.addEventListener('pointerdown',e=>{
 // A finger on the running photos stops them, and may drag or throw them on from there. So it is with a single photo on its way to its place: it counts as arrived, and no swipe is lost, however quickly one follows another.
 if(e.isPrimary&&area(e)==='cards'){const o=flow9||page?.end&&page.land&&page;
  if(o){const c=$('#cards'),way=o.way,run9=!!flow9,r=o.land(true);if(run9||Math.abs(r)>=8){page={x:e.clientX-r,y:e.clientY,d:r,s:r,r,way,one:!run9,t:performance.now(),go:true,l:[[e.timeStamp,e.clientX]]};sides9(page,c);c.style.transform='translateX('+r+'px)';return}c.querySelectorAll(':scope>.side').forEach(x=>x.remove())}
  // A first finger down while another seems to be: the page never heard of that one leaving.
  else if(page&&!page.end){const c=$('#cards');page=null;c.style.transform='';c.querySelectorAll(':scope>.side').forEach(x=>x.remove())}}
 if(cam||gliding||hand||wide()||!sel||page||!e.isPrimary||area(e)!=='cards')return;page={x:e.clientX,y:e.clientY,d:0,t:performance.now(),go:false,l:[[e.timeStamp,e.clientX]]}});
const drag9=e=>{
 const p=page;if(!p||p.end||!e.isPrimary)return;let d=e.clientX-p.x;const c=$('#cards');
 if(!p.go){const y9=Math.abs(e.clientY-p.y);if(y9>12&&y9>Math.abs(d)*1.2)return page=null;if(Math.abs(d)<9){mark9(p,e);return}p.x+=Math.sign(d)*9;d=e.clientX-p.x;sides9(p,c)}
 mark9(p,e);p.d=d;p.s=p.to[d<0?1:0]?d:d*.25;c.style.transform='translateX('+p.s+'px)'
};
document.addEventListener('pointermove',drag9);
for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{
 const p=page;if(!p||p.end||!e.isPrimary)return;
 // A flick so short that the screen told of no move in between is still a flick.
 if(!p.go&&t==='pointerup'&&Math.abs(e.clientX-p.x)>20)drag9(e);
 if(!page)return;if(!p.go)return page=null;p.end=true;eat=performance.now();
 const c=$('#cards'),w=c.clientWidth+36,v9=speed9(p,e.timeStamp),r=p.r||0,far=p.d-r,
 // Thrown on from the way: the same way again, it goes one past the photo that was coming; the other way, to the one on that side.
 on=!!r&&Math.abs(v9)>.28&&Math.abs(far)>20&&v9*far>0,step=!on?1:far*p.way>0?r*p.way>0?2:1:r*far>0?1:0,n=(on?far:p.d)<0?1:-1,k=p.to[n>0?1:0],
 // Far enough or fast enough takes the photo over. A flick back the other way takes it back, however far it had gone.
 back=Math.abs(v9)>.35&&v9*p.d<0,go=t==='pointerup'&&!!k&&(on?step>0:!back&&(r?Math.abs(far)>24&&far*p.d>0:Math.abs(p.d)>w*.26||Math.abs(v9)>.28&&Math.abs(p.d)>20)),long=far9(v9,w,far,p.one)+step-1,
 take=keep=>{const[a,b]=range(),out=k<a||k>b,p7=fp;sel=k;if(out)anchor=k;keep9=!!keep;draw();on7(p7);if(out&&!still&&mode!=='1')$('#track')?.animate([{opacity:.2},{opacity:1}],320)},
 fin=()=>{if(page!==p)return;page=null;c.style.transform='';if(go){take();$('#app').scrollTo({top:0,behavior:still?'auto':'smooth'})}else c.querySelectorAll('.side').forEach(x=>x.remove())};
 if(t==='pointerup'&&n<0&&(on?far:p.d)>40&&!p.to[0])toast('여기가 처음이에요');
 if(go&&mode==='1'&&!still&&long>1&&(on||v9*p.d>0)){const l=path9(n).slice(0,long);if(l.length>1)return stream9(p,l,step>1?Math.max(2,Math.abs(v9)):v9,n)}
 if(still||!c.animate)return fin();const x0=p.s||0,x1=go?-n*w:0,a=c.animate([{transform:'translateX('+x0+'px)'},{transform:'translateX('+x1+'px)'}],{duration:r?320*Math.min(1.25,Math.max(.55,Math.abs(x1-x0)/w)):Math.max(170,320*(1-Math.min(.5,Math.abs(p.d)/w))),easing:'cubic-bezier(.22,.85,.3,1)',fill:'forwards'}),end=()=>{fin();a.cancel()};a.onfinish=end;setTimeout(()=>page===p&&end(),480);
 // Caught before it is there: it gives back what is left of the way.
 p.way=Math.sign(x1-x0);p.land=()=>{const x=new DOMMatrix(getComputedStyle(c).transform).m41;page=null;a.cancel();c.style.transform='';if(go)take(true);return x-x1}
});
// A sheet rises from below and goes back down. A new sheet asked for on the way down takes its place instead.
// A second sheet can come up over the first. The first stays in view behind it, just as it was, and is there again when the second goes.
{const p=$('#pal'),u=$('#pal2'),shut1=p.close.bind(p),keep=(a,b)=>{for(const q of['.sb','.cr9','.jrail']){const x=a.querySelector(q),y=b.querySelector(q);if(x&&y){y.scrollTop=x.scrollTop;y.scrollLeft=x.scrollLeft}}},
 bare=()=>u.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
// One rule for all: what is asked, written or chosen and then leads back comes up over the sheet it was asked from, and closing it always brings that sheet back just as it was left. What leads elsewhere takes the sheet's place.
// No more than two are ever seen. A third hides the lowest one until it is its turn again. With `back` the sheet below is drawn anew instead.
const st=[];
// The sheet below keeps its place and its size.
let SET=null;const step5=()=>[{transform:'none'},{transform:'none'}];
p.over=(f,back)=>{const lower=u.open?{kids:[...u.childNodes],top:u.querySelector('.sb')?.scrollTop||0,SET}:null;st.push({kids:[...p.children],back,lower});u.replaceChildren(...[...p.children].map(e=>e.cloneNode(true)));bare();if(!lower)u.showModal();keep(p,u);u.set?.cancel();p.hop=(p.hop||0)+1;p.classList.remove('noa');shut1();f();
 // Closed and opened within one frame, it would stand there at once: its rise is started over by hand.
 if(p.open&&!p.classList.contains('noa')){p.classList.add('noa');p.offsetWidth;p.classList.remove('noa')}SET=step5();if(!still&&u.animate)u.set=u.animate(SET,{duration:380,easing:'cubic-bezier(.2,.9,.25,1)',fill:'forwards'})};
// Forgets the sheet right below, so that closing leads to the one under it.
p.skip=()=>st.pop();
p.under=h=>{if(!u.open)return;const y=u.querySelector('.sb')?.scrollTop||0;u.innerHTML=h;dress(u);bare();u.querySelector('.sb').scrollTop=y};
const done=()=>{p.out=null;p.classList.remove('out');shut1();if(p.solo){st.length=0;return void(p.solo=false)}const e=st.pop();if(!e)return;const m=parseFloat(getComputedStyle(u).marginBottom);if(e.back){p.innerHTML='';e.back()}else{p.replaceChildren(...e.kids);p.classList.add('noa');p.showModal();$('#palt')?.focus({preventScroll:true})}keep(u,p);
 // The keyboard may still be on its way down: the sheet goes on from where its picture stood.
 const n=parseFloat(getComputedStyle(p).marginBottom);if(!still&&p.animate&&Math.abs(m-n)>1)p.animate([{marginBottom:m+'px'},{marginBottom:n+'px'}],{duration:220,easing:'cubic-bezier(.25,.95,.3,1)'});u.set?.cancel();if(!e.lower){u.close();u.replaceChildren();return}u.replaceChildren(...e.lower.kids);const b=u.querySelector('.sb');if(b)b.scrollTop=e.lower.top;SET=e.lower.SET;if(!still&&u.animate)u.set=u.animate(SET,{duration:1,fill:'forwards'})};
// Both go down together when what was asked is done.
p.away=()=>{if(u.open){u.set?.cancel();const go=()=>{u.close();u.classList.remove('out');u.replaceChildren()};if(still||!u.animate)go();else u.classList.add('out'),u.animate([...SET.slice(1),{transform:'translateY(100%)'}],{duration:240,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'}).onfinish=a=>{go();a.target.cancel()};p.solo=true}p.close()};
p.close=()=>{if(!p.open||p.out)return;if(still||!p.animate)return done();p.classList.add('out');const a=p.out=p.animate([{transform:'none'},{transform:'translateY(100%)'}],{duration:240,easing:'cubic-bezier(.5,0,.8,.4)',fill:'forwards'});
 if(u.open&&u.set&&!p.solo){u.set.cancel();u.set=u.animate([...SET].reverse(),{duration:230,easing:'ease-out',fill:'forwards'})}a.onfinish=()=>{done();a.cancel()}};
p.hard=()=>{st.length=0;p.solo=false;if(p.out){p.out.onfinish=null;p.out.cancel();p.out=null}p.classList.remove('out');if(p.open)shut1();if(u.open){u.set?.cancel();u.close()}u.replaceChildren();p.replaceChildren()};
p.addEventListener('cancel',e=>{e.preventDefault();p.close()})}
const dress=(p=$('#pal'))=>{const kids=[...p.children],at=kids.findIndex(e=>e.matches('.ok')),box=(c,l)=>{const d=document.createElement('div');d.className=c;d.append(...l);return d},n=at<0?kids.length:at,h=box('sh',kids.slice(0,1));h.insertAdjacentHTML('beforeend','<button class="sx" data-do="shutpal" aria-label="닫기">'+icon('X',24)+'</button>');if(p.out){p.out.onfinish=null;p.out.cancel();p.out=null;p.classList.remove('out')}p.replaceChildren(h,box('sb',kids.slice(1,n)),...(at<0?[]:[box('sf',[...kids.slice(at+1),kids[at]])]))};
// How a sheet stood when it opened. Closing one with something written or chosen in it, and not saved, is asked about first.
const SAVES=['savecap'],sig8=()=>[...$('#pal').querySelectorAll('.sb input,.sb textarea,.sb [aria-checked=true],.sb .pk9 [aria-pressed=true]')].map(e=>e.matches('[type=checkbox]')?e.checked:e.value||e.dataset.k||e.dataset.v||e.dataset.id||'').join('\u0001');
$('#pal').ask=f=>$('#pal').over(f);
$('#pal').lose=()=>{const p=$('#pal'),h=p.querySelector('.sh');if(p.sure||!h)return'';return SAVES.includes(p.querySelector('.sf .ok')?.dataset.do)&&h.sig0!==undefined&&sig8()!==h.sig0?'쓰던 내용이 있어요':''};
const sheet=(h,calm)=>{$('#pal').innerHTML=h.replace('<h2 id="palt"','<h2 id="palt" tabindex="-1" autofocus');dress();if(!$('#pal').open){$('#pal').classList.toggle('noa',!!calm);$('#pal').showModal()}$('#palt').focus({preventScroll:true});$('#pal .sb').scrollTop=0;$('#pal .sh').sig0=sig8()};
{const p=$('#pal'),go=p.close;p.close=()=>{const q=p.open&&!p.out&&p.lose();if(!q)return go();p.ask(()=>sheet('<h2 id="palt">'+q+'</h2><p style="margin-top:6px">지금 닫으면 저장되지 않아요.</p><button class="ok pri" data-do="shutpal">계속 쓰기</button><button class="del" data-do="leave9">저장 안 하고 닫기</button>'))}}
const draw=()=>{top();cards()};

// Step 1 fills the screen with the camera. A sample view stands in where a live one is not allowed.
let draft=null;
const stop=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null},fake=()=>one(today())?'o7':'d2',
shut=()=>{stop();camTry++;cam=false;$('#shot').classList.remove('on');$('#shot').inert=true;$('#app').inert=false};
async function live(){
 const my=++camTry,box=()=>$('#shot .lensbox');stop();try{sessionStorage.setItem('week.cam',Date.now())}catch{}
 let s=null;try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1920},height:{ideal:1440}},audio:false})}catch{}
 try{sessionStorage.removeItem('week.cam')}catch{}
 if(my!==camTry||!cam||!box()){s?.getTracks().forEach(t=>t.stop());return}
 $('#shot .demo')?.remove();if(!s){box().innerHTML='<div class="fake" style="background-image:url('+img(fake())+')"></div>';$('#shot').insertAdjacentHTML('beforeend','<div class="demo">여기선 카메라 대신 예시 화면이에요</div>');return}
 stream=s;const v=document.createElement('video');v.muted=v.autoplay=true;v.setAttribute('playsinline','');v.srcObject=s;box().replaceChildren(v);box().classList.toggle('flip',face==='user');v.play().catch(()=>{});$('#turn').hidden=false
}
function shoot(b){
 draft=null;cam=true;sel=anchor=today();if(wide())mode='1';draw();
 $('#shot').innerHTML='<div class="lensbox"></div>'+'<button class="r50 x" data-do="cancel" aria-label="그만두기">'+icon('X')+'</button><div class="ctl"><label class="b r50">'+icon('Image')+'<input type="file" id="file" accept="image/*" aria-label="앨범에서 고르기"></label><button class="shut" data-do="snap" aria-label="찍기"></button><button class="r50" id="turn" data-do="turn" aria-label="앞뒤 카메라 바꾸기" hidden>'+icon('RotateCcw')+'</button></div>';
 $('#shot').inert=false;$('#app').inert=true;$('#shot').classList.add('on');live()
}
// All photos share about 5 MB in the browser, so none is longer than 1080, about a quarter lighter than 1280 and a touch softer only in tiny lettering, and one with its sides kept is pressed a little harder.
function shrink(src,w,h,flip,r=w/h,q=.8){const cw=Math.min(w,h*r),ch=cw/r,k=Math.min(1,1080/Math.max(cw,ch)),c=document.createElement('canvas');c.width=Math.round(cw*k);c.height=Math.round(ch*k);const g=c.getContext('2d');if(flip){g.translate(c.width,0);g.scale(-1,1)}g.drawImage(src,(w-cw)/2,(h-ch)/2,cw,ch,0,0,c.width,c.height);return[c.toDataURL('image/jpeg',q),r,c]}
// Step 2: place it in the frame, then write on it if wanted. The words and the hint stand where they will stand on the day.
function edit(film){
 const box=$('#shot'),d=draft,mine=!!one(today()),olds=document.createElement('div');fly8?.();stop();camTry++;
 olds.className='olds9';olds.inert=true;olds.append(...[...box.children].filter(e=>!film||!e.matches('.lensbox')));olds.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 box.innerHTML='<div id="edit"'+(film?' class="fst8"':'')+'><div class="blu9"></div><header><button data-do="retake" aria-label="다시 찍기">'+icon('ChevronLeft',24)+'</button><h2 tabindex="-1">'+(mine?'이렇게 바꿀까요?':'이렇게 남길까요?')+'</h2><button data-do="cancel" aria-label="그만두기">'+icon('X',22)+'</button></header><div class="eb"><div class="stg9"><canvas class="bak9" aria-hidden="true"></canvas><div class="pap9"></div><p class="bye9" role="status"></p><div id="crop" role="group" aria-label="사진 틀. 끌어서 옮기고 두 손가락으로 키워요"><div class="pho9"><i></i><b></b></div><div class="wr9"><div class="nm8">'+new Date().toTimeString().slice(0,5)+'</div><div class="cp9"><span class="mr9" aria-hidden="true"></span><textarea id="say" rows="1" enterkeyhint="done" autocomplete="off" aria-label="오늘의 한마디" placeholder="예) 오늘 저녁은 내가 쐈다">'+esc(d.cap)+'</textarea><button class="ad9" data-do="say9">'+icon('Pencil',16)+'한마디</button><button class="edt9" data-do="say9" aria-label="한마디 고치기"></button></div></div></div><div class="cb9"><span role="status"></span><button data-do="said9">완료</button></div></div></div><div class="ef"><button class="ok2" data-do="send">'+(mine?'이 사진으로 바꾸기':'오늘의 한 장 남기기')+'</button></div></div>';
 const u='url("'+d.src+'")';for(const x of['.blu9','.pho9>i'])$('#edit '+x).style.backgroundImage=u;pose8(film);place();
 $('#edit h2').focus({preventScroll:true});kept8=d.cap;said();const i=new Image();i.src=d.src;const seen=i.decode?i.decode().catch(()=>{}):new Promise(f=>{i.onload=i.onerror=f});seen.then(()=>{if(draft===d)soft8(i)});
 // What the camera showed lies underneath until the photo itself is ready, so nothing blinks between the two.
 if(film){film.el.classList.add('frz9');box.prepend(film.el)}box.append(olds);const c=$('#crop'),e=$('#edit'),on=()=>{if(!e.isConnected)return;olds.classList.add('off');e.classList.remove('fst8');setTimeout(()=>{olds.remove();film?.el.remove()},420);setTimeout(()=>c.classList.add('told'),1300)};
 seen.then(()=>requestAnimationFrame(()=>requestAnimationFrame(on)))
}
// Behind the frame lies the same photo out of focus, and it moves with the one in the frame as one picture. Past its edges it goes on as in a mirror, so an edge never comes into view.
// It is softened once, small, and from then on only moved.
const soft8=i=>{const c=$('#edit .bak9'),q=$('#crop');if(!c||!i.naturalWidth)return;const R=draft.r||1,w=Math.round(Math.sqrt(31e3*R)),h=Math.round(w/R),t=document.createElement('canvas');t.width=w;t.height=h;const g=t.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(i,0,0,w,h);
 try{const m=g.getImageData(0,0,w,h),k=Math.max(1,Math.round(9*w/(full1(R,draft.z)[0]*q.clientWidth)));let a=new Float32Array(m.data),b=new Float32Array(a.length);
  const run=(n,step,lines,jump)=>{for(let l=0;l<lines;l++)for(let ch=0;ch<3;ch++){const o=l*jump+ch,at=j=>a[o+(j<0?-j-1:j>=n?2*n-1-j:j)*step];let sum=0;for(let j=-k;j<=k;j++)sum+=at(j);for(let j=0;j<n;j++){b[o+j*step]=sum/(2*k+1);sum+=at(j+k+1)-at(j-k)}}[a,b]=[b,a]};
  for(let n=0;n<3;n++){run(w,4,h,w*4);run(h,w*4,w,4)}for(let n=0;n<a.length;n++)if(n%4<3)m.data[n]=a[n];g.putImageData(m,0,0)}catch{}
 c.width=w*3;c.height=h*3;const o=c.getContext('2d');for(let y=0;y<3;y++)for(let x=0;x<3;x++){o.setTransform(x%2?1:-1,0,0,y%2?1:-1,x%2?x*w:(x+1)*w,y%2?y*h:(y+1)*h);o.drawImage(t,0,0)}
 c.w8=w;c.h8=h;place();c.classList.add('on')};
// How it lies at first is also the smallest it gets.
// Where the photo lies at first: just as large and just where it was in the camera. One from the album stands in the middle.
let min8=1;
const pose8=film=>{const d=draft,o=$('#shot').getBoundingClientRect(),q=$('#crop').getBoundingClientRect(),S0=q.width,T0=q.height,v=film?.box,mid=(a,b)=>Math.min(1,Math.max(0,b>.5?a/b:.5));
 if(v){const w=Math.max(d.r*v.height,v.width),h=w/d.r;d.z=Math.min(4,d.r>A?h/T0:w/S0);d.x=mid(q.left-o.left-v.left-(v.width-w)/2,w-S0);d.y=mid(q.top-o.top-v.top-(v.height-h)/2,h-T0);const b=$('#edit .blu9').style;b.inset='auto';b.left=v.left+'px';b.top=v.top+'px';b.width=v.width+'px';b.height=v.height+'px'}
 else{d.x=d.y=.5;d.z=1}min8=Math.max(1,d.z)};
// The line written on a photo stays when the photo is taken again.
let cap8='';
const take=(src,ratio,film)=>{draft={src,r:ratio,x:.5,y:.5,z:1,cap:cap8};cap8='';edit(film)};
const fingers=new Map();let grip=null;
const hands=()=>{const a=[...fingers.values()];return{x:a.reduce((t,p)=>t+p.x,0)/a.length,y:a.reduce((t,p)=>t+p.y,0)/a.length,d:a[1]?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0}},
place=()=>{const a=$('#edit .pho9>i');if(!a)return;const d=draft,[w,h]=full1(d.r||1,d.z||1);a.style.backgroundSize=w*100+'% '+h*100+'%';a.style.backgroundPosition=d.x*100+'% '+d.y*100+'%';const c=$('#edit .bak9');if(c.w8){const S0=$('#crop').clientWidth,T0=$('#crop').clientHeight,W0=w*S0,H0=h*T0;c.style.transform='translate('+(-d.x*(W0-S0)-W0)+'px,'+(-d.y*(H0-T0)-H0)+'px) scale('+W0/c.w8+','+H0/c.h8+')'}};
function nudge(dx,dy,z){const S0=$('#crop').clientWidth,d=draft,T0=$('#crop').clientHeight,W=q=>S0*full1(d.r,q)[0],H=q=>T0*full1(d.r,q)[1],z2=Math.min(4,Math.max(min8,z)),c=v=>Math.min(1,Math.max(0,v));
 // Zoom about the middle, then move by what the fingers moved.
 const ox=d.x*(W(d.z)-S0),oy=d.y*(H(d.z)-T0),k=z2/d.z,nx=(ox+S0/2)*k-S0/2-dx,ny=(oy+T0/2)*k-T0/2-dy;d.z=z2;const sx=W(z2)-S0,sy=H(z2)-T0;d.x=sx>.5?c(nx/sx):.5;d.y=sy>.5?c(ny/sy):.5;place()}
// The photo is held anywhere on the page, in the frame or outside it. While words are being written a press outside them only ends the writing.
document.addEventListener('pointerdown',e=>{const c=e.target.closest?.('#edit')&&!e.target.closest('button,label,textarea,.cb9')&&$('#crop');if(!c||fly8)return;if(c.matches('.ty9')){e.preventDefault();return $('#say').blur()}try{e.target.setPointerCapture(e.pointerId)}catch{}fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});grip=hands();c.classList.add('mv','told')});
document.addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId)||!draft)return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const h=hands();nudge(h.x-grip.x,h.y-grip.y,draft.z*(grip.d&&h.d?h.d/grip.d:1));grip=h});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{if(!fingers.delete(e.pointerId))return;if(fingers.size)grip=hands();else $('#crop')?.classList.remove('mv')});
document.addEventListener('wheel',e=>{const c=e.target.closest?.('#edit')&&$('#crop');if(c&&!fly8&&!c.matches('.ty9')){e.preventDefault();c.classList.add('told');nudge(0,0,draft.z*Math.exp(-e.deltaY/400))}},{passive:false});
// Words on the photo: 30 letters. The limit is kept by hand, as for the name of a plan.
const MAX8=20;let kept8='',full8=0;
const said=()=>{const t=$('#say'),c=$('#crop');if(!t)return;c.classList.toggle('has9',!!t.value);const l=[...(window.Intl?.Segmenter?new Intl.Segmenter('ko').segment(t.value):t.value)].map(q=>q.segment??q),z=l.pop()||'';t.previousElementSibling.innerHTML=esc(l.join(''))+'<span class="lst9">'+esc(z)+'\u200b'+icon('Pencil',15)+'</span>';if(!full8)$('.cb9 span').textContent=t.value.length+'/'+MAX8},
say8=t=>{const v=t.value.replace(/\s*\n\s*/g,' '),old=kept8.length>=MAX8,at=t.selectionStart;let n=v;
 if(v.length>MAX8&&!(old&&v.length<=kept8.length)){n=old?kept8:v.slice(0,MAX8).replace(/[\uD800-\uDBFF]$/,'');clearTimeout(full8);const e=$('.cb9 span');e.textContent=MAX8+'자까지 쓸 수 있어요';e.classList.add('full');full8=setTimeout(()=>{full8=0;$('.cb9 span')?.classList.remove('full');said()},1600);navigator.vibrate?.(18)}
 if(n!==t.value){const k=Math.min(n.length,Math.max(0,at-(old?t.value.length-n.length:0)));t.value=n;t.setSelectionRange(k,k)}kept8=draft.cap=n;said()},
// The keyboard may cover the photo on a short phone. The page then moves up by just as much as it takes.
lift8=()=>{const e=$('#edit .eb'),v=window.visualViewport;if(!e)return;if(!v||!$('#crop.ty9'))return void(e.style.transform='');const now=new DOMMatrix(getComputedStyle(e).transform).m42,over=$('.cb9').getBoundingClientRect().bottom-now+6-v.offsetTop-v.height;e.style.transform=over>1?'translateY('+-over+'px)':''};
for(const t of['resize','scroll'])window.visualViewport?.addEventListener(t,lift8);
// How far the keyboard reaches up the page, for every sheet at the bottom, those of the island too. The page may have been pushed up by the browser already, so only what is still covered counts.
{const foot=document.body.appendChild(document.createElement('i'));foot.style.cssText='position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden';foot.setAttribute('aria-hidden','true');
const v=visualViewport,h=document.documentElement,over=()=>{const b=foot.getBoundingClientRect().bottom,up=v.scale<1.05&&b-v.height>120,n=up?Math.max(0,Math.round(b-v.offsetTop-v.height)):0;h.classList.toggle('kbd8',up);h.style.setProperty('--kb',n+'px');up?h.style.setProperty('--low8','0px'):h.style.removeProperty('--low8')};
if(v)for(const t of['resize','scroll'])v.addEventListener(t,over)}
document.addEventListener('focusin',e=>{if(e.target.id!=='say')return;$('#crop').classList.add('ty9','told');$('.cb9').classList.add('on');lift8()});
document.addEventListener('focusout',e=>{if(e.target.id!=='say')return;const t=e.target;t.value=kept8=t.value.trim();if(draft)draft.cap=t.value;$('#crop')?.classList.remove('ty9');$('.cb9')?.classList.remove('on');said();lift8()});
// Sending takes a breath: the photo stands alone for 0.7 seconds with a line above it, then goes to its place in the week. It is kept from the first moment, whatever happens on the way.
let fly8=null;
function send(){
 if(!draft||fly8)return;const d=draft,p={id:uid(),d:today(),src:d.src,r:d.r,x:d.x,y:d.y,z:d.z,cap:d.cap.trim(),ts:Date.now()};if(d.v)p.v=d.v;
 fingers.clear();const old=one(today()),empty=!old;if(old)S.photos.splice(S.photos.indexOf(old),1,p);else S.photos.push(p);save();
 const e=$('#edit'),c=$('#crop'),w=$('#crop .wr9'),n0=w.firstChild.getBoundingClientRect().top;let t=0,run8=null,here=false;c.classList.remove('mv');c.classList.add('told');$('.bye9').textContent=old?'이렇게 바꿀게요':'오늘을 남길게요';e.classList.add('goes9');$('#shot').inert=true;$('#toast').classList.remove('on');
 // A hint that is not taken along leaves, and the words settle to where they stand on the day.
 const dn=n0-w.firstChild.getBoundingClientRect().top;if(dn&&!still)w.animate([{transform:'translateY('+dn+'px)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.25,.95,.3,1)'});
 const arrive=()=>{here=true;draft=null;mode='1';sel=anchor=today();draw();$('#app').scrollTop=0},
 end=()=>{fly8=null;clearTimeout(t);run8?.cancel();const s=$('#shot');s.classList.add('cut8');shut();s.replaceChildren();setTimeout(()=>s.classList.remove('cut8'),60)};
 // Leaving halfway still leaves the photo in the week.
 fly8=()=>{end();if(!here)arrive();$('#cards').querySelectorAll('.photo').forEach(x=>x.style.visibility='')};
 t=setTimeout(()=>{
  arrive();const to=$('#cards>.here>.photo');if(!to||still){end();return}
  const a=c.getBoundingClientRect(),b=to.getBoundingClientRect(),cell=dayEl();to.style.visibility='hidden';e.classList.add('done8');
  if(empty&&cell){cell.classList.add('draw9');cell.insertAdjacentHTML('beforeend','<i class="num9" aria-hidden="true">'+ +today().slice(8)+'</i>');setTimeout(()=>{cell.classList.remove('draw9');cell.querySelector('.num9')?.remove()},1300)}
  $('#top').animate([{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,.74,.19,1)',fill:'backwards'});
  c.style.transformOrigin='0 0';run8=c.animate([{transform:'none'},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px) scale('+b.width/a.width+')'}],{duration:560,easing:'cubic-bezier(.22,.74,.19,1)',fill:'forwards'});
  let once=false;const fin=()=>{if(once||fly8===null)return;once=true;to.style.visibility='';to.classList.add('fresh9');setTimeout(()=>to.classList.remove('fresh9'),400);end()};run8.onfinish=fin;setTimeout(fin,760)
 },700)
}
// What can be done with a day: only today's photo can be taken again.
const own=(id,sure)=>{const p=S.photos.find(p=>p.id===id),r=(a,t,x='')=>'<button data-do="'+a+'" data-id="'+id+'" data-k="'+p.d+'"'+x+'><span>'+t+'</span>'+icon('ChevronRight',20)+'</button>';
 sheet(sure?'<h2 id="palt">이 사진을 지울까요?</h2><p style="margin-top:6px">지우면 되돌릴 수 없어요.</p><button class="ok red" data-do="del" data-id="'+id+'">지우기</button><button class="del gray" data-do="shutpal">그대로 두기</button>':'<h2 id="palt">'+md(p.d)+'</h2><div class="rows">'+r('words','한마디 '+(p.cap?'수정하기':'쓰기'))+(p.d===today()?r('again','다시 찍기'):'')+r('cut2','이미지로 내보내기')+r('own2','지우기',' style="color:#d22f3d"')+'</div>')};
function words8(id){
 const p=S.photos.find(p=>p.id===id);sheet('<h2 id="palt">한마디 '+(p.cap?'수정':'쓰기')+'</h2><div class="pf cap8"><div class="tw9"><textarea class="ttl9" id="pt" rows="1" autocomplete="off" enterkeyhint="done" aria-label="오늘의 한마디" placeholder="예) 오늘 저녁은 내가 쐈다">'+esc(p.cap||'')+'</textarea><small id="pf9" role="status"></small></div></div><button class="ok pri" data-do="savecap" data-id="'+id+'">'+(p.cap?'바꾸기':'남기기')+'</button>');
 kept9=$('#pt').value;fit9()
}
// A long name shrinks a little at a time to stay on one line, then wraps. Never below 17px, where iPhones would zoom in or it gets hard to read.
const fit9=()=>{const t=$('#pt');if(t?.tagName==='INPUT'){let z=24;do t.style.fontSize=z+'px';while(t.scrollWidth>t.clientWidth+1&&--z>=20);return}if(t?.tagName!=='TEXTAREA')return;if(/\n/.test(t.value))t.value=t.value.replace(/\s*\n\s*/g,' ');let z=24,h;t.style.lineHeight='31px';do{t.style.fontSize=z+'px';t.style.height='0';h=t.scrollHeight}while(h>70&&--z>=17);if(h>70){t.style.fontSize='17px';t.style.lineHeight='25px';t.style.height='0';h=t.scrollHeight}t.style.height=h+1+'px'};
// 20 letters. One more is not taken: the name trembles for a moment and a small line says why.
// The limit is kept by hand because `maxlength` cuts Korean syllables that are still being put together.
const MAX9=20;let kept9='',quake=0;
const shake9=()=>{const t=$('#pt'),w=t.parentNode,n=$('#pf9');n.textContent=MAX9+'자까지 쓸 수 있어요';w.classList.add('full');clearTimeout(quake);quake=setTimeout(()=>w.classList.remove('full'),1600);navigator.vibrate?.(18);
 if(!still&&t.animate){t.getAnimations().forEach(a=>a instanceof CSSTransition||a.cancel());t.animate([0,-5,5,-4,4,-2.5,2,-1,0].map((x,i)=>({transform:'translateX('+x+'px) rotate('+(i%2?-.25:.25)*(x?1:0)+'deg)'})),{duration:360,easing:'linear'})}};
document.addEventListener('input',e=>{const t=e.target;if(t.id!=='pt')return;
 if(t.value.length>MAX9&&t.value.length>kept9.length){const old=kept9.length>=MAX9,at=Math.min(MAX9,Math.max(0,t.selectionStart-(old?t.value.length-kept9.length:0)));t.value=old?kept9:t.value.slice(0,MAX9);t.setSelectionRange(at,at);shake9()}
 kept9=t.value;fit9();if(!t.value.trim())document.querySelectorAll('.pk9 [aria-pressed=true]').forEach(b=>b.setAttribute('aria-pressed',false))});
const P0=()=>phone.getBoundingClientRect();
document.addEventListener('keydown',e=>{if(/^(Tab|Arrow|Enter$| $)/.test(e.key)&&!e.target.matches?.('input,textarea'))document.documentElement.classList.add('kb')},true);document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('kb'),true);
// A swipe that starts at the very edge would leave the page in Safari, so the page claims it first.
// Claiming it also cancels the tap and the scroll there, so both are handed back by hand.
let edge=null;
document.addEventListener('touchstart',e=>{
 const t=e.touches[0],q=e.target;edge=null;if(e.touches.length>1||!e.cancelable||t.clientX>26&&t.clientX<innerWidth-26||q.closest('input,textarea,label,#edit,.box')||t.clientX>26&&q.closest('.cr9'))return;
 e.preventDefault();let sc=q;while(sc&&!(sc.scrollHeight>sc.clientHeight+1&&/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;
 edge={q,sc,x:t.clientX,y:t.clientY,l:t.clientY,v:0,at:performance.now(),dir:0}
},{passive:false});
document.addEventListener('touchmove',e=>{
 const p=edge,t=e.touches[0];if(!p)return;if(e.cancelable)e.preventDefault();const dx=Math.abs(t.clientX-p.x),dy=Math.abs(t.clientY-p.y);if(!p.dir&&Math.max(dx,dy)>8)p.dir=dy>dx?2:1;
 if(p.dir===2&&p.sc){const d=p.l-t.clientY,n=performance.now();p.sc.scrollTop+=d;p.v=d/Math.max(1,n-p.at);p.at=n}p.l=t.clientY
},{passive:false});
document.addEventListener('touchend',e=>{
 const p=edge;edge=null;if(!p)return;if(!p.dir)return(p.q.closest('button,[data-do]')||p.q).click();
 if(p.dir===2&&p.sc&&performance.now()-p.at<60){let v=p.v*16;const go=()=>{if(Math.abs(v)<.4||edge)return;p.sc.scrollTop+=v;v*=.95;requestAnimationFrame(go)};go()}
});
// A picture that did not come through is asked for again, a few times and ever later, instead of leaving its dark ground.
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG'||!i.isConnected)return;const s=i.getAttribute('src')||'',n=+(i.dataset.try||0);if(!s.startsWith('img/')||n>3)return;i.dataset.try=n+1;setTimeout(()=>{if(i.isConnected)i.src=s.split('?')[0]+'?t='+(n+1)},500*2**n)},true);
// The day viewer draws the day itself with its two neighbours beside it, so it never has to scroll to a place.
let vk=null,vw=null,vk0=null;
// Its photos are images drawn together with the day, for the same reason as on the cards.
const pic5=(p,c,id)=>'<img class="'+c+'" alt="'+(c==='blr'?'':md(p.d)+' 사진')+'" decoding="sync" draggable="false"'+(id?' data-id="'+p.id+'"':'')+' src="'+p.src+'">',
vday=d=>'<div class="ttl">'+md(d)+'</div>'+'<button class="r50 cutb" data-do="cut" data-k="'+d+'" aria-label="이미지로 내보내기">'+icon('Share',21)+'</button>'+of(d).map(p=>'<div class="pic">'+pic5(p,'blr')+pic5(p,'org',!!p.v)+tag(p)+'</div>').join(''),
vnear=n=>{const a=days();return a[a.indexOf(vk)+n]||null};
const lay5=(e,w,h,x,y)=>{const c='inset:auto;object-fit:fill;width:'+w+'px;height:'+h+'px;left:'+x+'px;top:'+y+'px';if(e.s9!==c)e.style.cssText=e.s9=c},mids=()=>{document.querySelectorAll('#days .org[data-id]').forEach(e=>{const p=S.photos.find(p=>p.id===e.dataset.id),W=e.parentNode.clientWidth,H=e.parentNode.clientHeight;if(!p||!W||!H)return;const h=Math.min(H,W/p.v),w=h*p.r;
  lay5(e,w,h,(W-w)*(w>W?near7(p):.5),(H-h)/2)})};
addEventListener('resize',()=>$('#day').open&&mids());
// A day already drawn stays as it is and only changes places.
const turn5=(k,r=0)=>{vk=k;const e=$('#days'),old=[...e.children],l=[[vnear(-1),-1],[k,0],[vnear(1),1]];if(Math.abs(r)>e.clientWidth*.6)l.push(r>0?[vnear(-2),-2]:[vnear(2),2]);
 const on=l.filter(([d])=>d).map(([d,j])=>{const h=vday(d);let x=old.find(x=>x.k9===d&&x.h9===h);if(!x){x=document.createElement('div');x.innerHTML=h;x.k9=d;x.h9=h;e.append(x)}x.inert=!!j;x.style.left=j*100+'%';return x});for(const x of old)if(!on.includes(x))x.remove()};
// Closed on another day than it was opened on, it leads to the week of that day, whatever view it was opened from. Closed on the same day, all is as it was.
// The page behind is drawn before the viewer goes, so the old day is never seen in between.
const leave5=()=>{const k=vk;if(!k||k===vk0||$('#pal').open)return;vk0=k;const[a,b]=range();if(mode!=='1'||k<a||k>b)anchor=k;mode='1';sel=k;calm8();draw();$('#app').scrollTop=0};
// Closing, each photo goes from the viewer to its place on the page, in the calendar or in the gallery, while the dark around it lifts. The page can be used at once.
// Where the whole picture lies, also what is cut away of it.
const real5=(r,n,fit,[x,y])=>{const w=fit==='fill'?r.w:Math[fit==='cover'?'max':'min'](r.w,r.h*n),h=fit==='fill'?r.h:w/n;return{l:r.l+(r.w-w)*x,t:r.t+(r.h-h)*y,w,h}},
img5=e=>{const s=getComputedStyle(e);return real5(at8(e),e.naturalWidth/e.naturalHeight,s.objectFit,s.objectPosition.split(' ').map(v=>parseFloat(v)/100))},
goal5=(p,i,n)=>{
 if(mode==='all'){const b=$('#app .tiles button[data-k="'+p.d+'"]'),e=b?.children[i];return e&&tile7(p.d)?{c:at8(e),q:real5(at8(e),n,'cover',p.r?[p.x,p.y]:[.5,.5]),r:parseFloat(getComputedStyle(b).borderTopLeftRadius)||0}:null}
 const e=here9($('#cards')).querySelector('.photo[data-k="'+p.d+'"]'),m=e&&e.querySelector('.im9'),c=m&&at8(e),o=P0();return m&&c.t<o.top+o.height-90&&c.t+c.h>o.top?{c,q:img5(m),r:parseFloat(getComputedStyle(e).borderTopLeftRadius)||0}:null},
fly5=()=>{
 end7?.();const pane=[...$('#days').children].find(x=>x.k9===vk),ps=of(vk||'');if(still||!pane?.animate||$('#pal').open||mode==='y')return;
 const o=P0(),d=at8($('#day')),l=[...pane.querySelectorAll('.pic')].map((e,i)=>{const m=e.querySelector('.org'),v=at8(e);return m?.naturalWidth&&ps[i]?{m,v,a:img5(m),b:goal5(ps[i],i,m.naturalWidth/m.naturalHeight)}:null}),g=document.createElement('div'),box=document.createElement('div'),dark=document.createElement('div'),an=[],go=(e,k,x)=>an.push(e.animate(k,{duration:T7,easing:OUT7,fill:'both',...x}));
 g.className='fly5';g.inert=true;g.setAttribute('aria-hidden','true');g.style.cssText='left:'+(d.l-o.left)+'px;top:'+(d.t-o.top)+'px;width:'+d.w+'px;height:'+d.h+'px';dark.style.background='#0f2231';box.className='days5';pane.style.left='0';box.append(pane);g.append(dark,box);phone.append(g);
 for(const e of[dark,...pane.querySelectorAll('.ttl,.cutb,.blr,.tag')])go(e,[{opacity:1},{opacity:0}],{duration:e===dark||e.matches('.blr')?220:130,easing:'ease-out'});
 for(const e of pane.querySelectorAll('.pic'))go(e,[{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',pseudoElement:'::after'});
 for(const x of l){if(!x)continue;const{m,v,a,b}=x,ins=(c,q,z,r)=>'inset('+[c.t-q.t,q.l+q.w-c.l-c.w,q.t+q.h-c.t-c.h,c.l-q.l].map(n=>Math.max(0,n)/z+'px').join(' ')+' round '+r/z+'px)';
  m.style.cssText='inset:auto;object-fit:fill;transform-origin:0 0;width:'+a.w+'px;height:'+a.h+'px;left:'+(a.l-v.l)+'px;top:'+(a.t-v.t)+'px';
  if(!b){go(m,[{opacity:1},{opacity:0}],{duration:200,easing:'ease-out'});continue}const z=b.q.w/a.w;
  go(m,[{transform:'none',clipPath:ins(v,a,1,0)},{transform:'translate('+(b.q.l-a.l)+'px,'+(b.q.t-a.t)+'px) scale('+z+','+b.q.h/a.h+')',clipPath:ins(b.c,b.q,z,b.r)}]);go(m,[{opacity:1},{opacity:1,offset:.55},{opacity:0}],{easing:'linear'})}
 const t=setTimeout(()=>end7?.(),T7+20);end7=()=>{end7=null;clearTimeout(t);an.forEach(x=>x.cancel());g.remove()}
},out5=()=>{leave5();fly5()};
$('#day').addEventListener('cancel',out5);$('#day').addEventListener('close',leave5);
function see(k){
 end7?.();vw=null;$('#days').style.transform='';turn5(k);if(!$('#day').open){vk0=k;$('#day').showModal();$('#day').focus()}mids()
}
function vgo(n,from=0,r=0){
 const e=$('#days'),k=n?vnear(n):null,w=e.clientWidth,to=k?-n*w:0,v=vw={end:true},fin=()=>{if(vw!==v)return;vw=null;if(k)see(k);else e.style.transform=''};
 if(still||!e.animate)return fin();const a=e.animate([{transform:'translateX('+from+'px)'},{transform:'translateX('+to+'px)'}],{duration:r?300*Math.min(1.25,Math.max(.55,Math.abs(to-from)/w)):Math.max(160,300*(1-Math.min(.5,Math.abs(from)/w))),easing:'cubic-bezier(.22,.85,.3,1)',fill:'forwards'}),end=()=>{fin();a.cancel()};a.onfinish=end;setTimeout(()=>vw===v&&end(),420);
 // Caught before it is there, the day counts as arrived. What is left of the way is given back.
 v.land=()=>{const x=new DOMMatrix(getComputedStyle(e).transform).m41-to;vw=null;a.cancel();e.style.transform='';turn5(k||vk,x);mids();return Math.max(-w,Math.min(w,x))}
}
// A button pressed while a day is still coming is a press on the button, not a hand on the day.
document.addEventListener('pointerdown',e=>{if(!e.isPrimary||!e.target.closest?.('#day'))return;const r=vw?.land?.()||0;if(vw?.end)return;if(r&&e.target.closest('button')){eat=0;return}$('#days').style.transform='';vw={x:e.clientX,y:e.clientY,d:0,t:performance.now(),go:false};if(Math.abs(r)>=8){Object.assign(vw,{x:e.clientX-r,d:r,s:r,r,go:true});$('#days').style.transform='translateX('+r+'px)'}});
document.addEventListener('pointermove',e=>{const p=vw;if(!p||p.end||!e.isPrimary)return;const d=e.clientX-p.x;if(!p.go){if(Math.abs(d)<9)return;p.go=true;p.x=e.clientX;return}p.d=d;p.s=vnear(d<0?1:-1)?d:d*.25;$('#days').style.transform='translateX('+p.s+'px)'});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,e=>{const p=vw;if(!p||p.end||!e.isPrimary)return;if(!p.go)return vw=null;eat=performance.now();const far=p.d-(p.r||0),v=Math.abs(far)/Math.max(1,eat-p.t),on=v>.35&&Math.abs(far)>24,n=(on?far:p.d)<0?1:-1,go=t==='pointerup'&&vnear(n)&&(on||(p.r?Math.abs(far)>24&&far*p.d>0:Math.abs(p.d)>$('#days').clientWidth*.24));vgo(go?n:0,p.s||0,p.r)});
document.addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n&&$('#day').open&&!vw&&vnear(n))vgo(n)});
const settle=()=>{const[a,b]=range(),T=today(),l=days().filter(k=>k>=a&&k<=b);sel=T>=a&&T<=b?T:l.at(-1)||b};
// Time by two fingers. Pinching in shows more of it, spreading shows less: a week, a month, a year. In the gallery the same two fingers set how many photos stand side by side.
// The view being left is copied and laid on top, the one to come is drawn beneath, and both are moved by one number, t, so that they go wherever the fingers go. Let go early and all is as it was.
let zm=null,back8=null,pn8=null;
const ORD8=['1','m','y'],COLS8=[2,3,5,7],mix8=(a,b,t)=>a+(b-a)*t,ramp8=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a))),at8=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,l:r.left,t:r.top,w:r.width,h:r.height}},
fine8=()=>S.gc9||3,cols8=n=>{body.style.setProperty('--gc',n);body.dataset.gc=n};cols8(fine8());
// Zooms a box about a point that stays where it is.
const about8=(e,r,cx,cy,kx,ky)=>{e.style.transformOrigin='0 0';e.style.transform='translate('+(cx-r.l)*(1-kx)+'px,'+(cy-r.t)*(1-ky)+'px) scale('+kx+','+ky+')'},
// The week slides until the chosen day stands in its own column, and the other weeks of the month unfold above and below it.
weekMonth=(wk,mo,up)=>{
 const q='[data-k="'+sel+'"]',wc=wk.querySelector('#flow '+q),mc=mo.querySelector('#track>:nth-child(2) '+q);if(!wc||!mc)return null;
 const a=at8(wc),b=at8(mc),dx=b.x-a.x,dy=b.y-a.y,ws=wk.querySelector('#strip'),wd=wk.querySelector('#cards'),md=mo.querySelector('#cards'),dc=at8(md).t-at8(wd).t,h7=mo.querySelector('.h7'),
 cells=[...mo.querySelectorAll('#track>:nth-child(2) .c')].map(e=>({e,r:at8(e)})),row=new Set(cells.filter(c=>Math.abs(c.r.y-b.y)<9).map(c=>c.e.dataset.k)),fds=[...ws.querySelectorAll('.fd')].map(e=>({c:e.querySelector('.c'),s:e.querySelector('small'),on:row.has(e.dataset.k0)}));
 return t=>{const p=up?t:1-t,over=1-ramp8(t,.25,.8),under=ramp8(t,0,.12);
  ws.style.transform='translate('+dx*p+'px,'+dy*p+'px)';for(const f of fds){f.s.style.opacity=1-ramp8(p,0,.35);f.c.style.opacity=f.on?up?over:under:1-ramp8(p,0,.5)}
  for(const{e,r}of cells){const on=row.has(e.dataset.k);e.style.transform=on?'translate('+-dx*(1-p)+'px,'+-dy*(1-p)+'px)':'translateY('+(a.y-r.y)*(1-p)+'px) scale('+Math.max(.3,p)+')';e.style.opacity=on?up?under:over:ramp8(p,.1,.75)}
  h7.style.opacity=ramp8(p,.5,1);wd.style.transform='translateY('+dc*p+'px)';md.style.transform='translateY('+-dc*(1-p)+'px)';const top9=1-ramp8(t,.25,.8),low9=ramp8(t,0,.25);wd.style.opacity=up?top9:low9;md.style.opacity=up?low9:top9}
},
// The month's pattern shrinks into its own place in the year, and the other months come into sight around it.
monthYear=(mo,yr,up,k)=>{
 const ends=l=>{const x=l.map(r=>r.x),y=l.map(r=>r.y);return[Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)]},ms=mo.querySelector('#strip'),mb=mo.querySelector('#cards'),yb=yr.querySelector('#cards'),h7=mo.querySelector('.h7'),
 m=ends([...mo.querySelectorAll('#track>:nth-child(2) .c')].map(at8)),ds=[...yr.querySelectorAll('[data-do=mon][data-k="'+k+'"] i:not(.no)')].map(at8),rs=at8(ms),ry=at8(yb),o=P0();
 let sx=3.4,sy=3.4,cx=o.left+o.width/2,cy=o.top+o.height*.35;if(ds.length){const y=ends(ds);sx=(m[1]-m[0])/(y[1]-y[0]);sy=(m[3]-m[2])/(y[3]-y[2]);cx=(m[0]-sx*y[0])/(1-sx);cy=(m[2]-sy*y[2])/(1-sy)}
 const h1=mo.querySelector('.hd h1'),h2=yr.querySelector('.hd h1');
 return t=>{const p=up?t:1-t;about8(yb,ry,cx,cy,sx**(1-p),sy**(1-p));about8(ms,rs,cx,cy,sx**-p,sy**-p);
  ms.style.opacity=up?1-ramp8(t,.3,.85):ramp8(t,0,.15);yb.style.opacity=up?ramp8(t,0,.2):1-ramp8(t,.3,.9);h7.style.opacity=1-ramp8(p,0,.25);mb.style.opacity=1-ramp8(p,0,.22);mb.style.transform='translateY('+90*p+'px)';h1.style.opacity=1-ramp8(p,.1,.5);h2.style.opacity=ramp8(p,.5,.9)}
},
// The photo under the fingers stays there while the rows around it are laid out anew.
grid8=(a,b,ra,rb)=>{const x=a.querySelector('#cards'),y=b.querySelector('#cards'),r=at8(x),q=at8(y),k=rb.w/ra.w,put=(e,box,f,g,z)=>{e.style.transformOrigin='0 0';e.style.transform='translate('+(g.x-box.l-(f.x-box.l)*z)+'px,'+(g.y-box.t-(f.y-box.t)*z)+'px) scale('+z+')'};
 return t=>{const g={x:mix8(ra.x,rb.x,t),y:mix8(ra.y,rb.y,t)};put(x,r,ra,g,k**t);put(y,q,rb,g,k**(t-1));x.style.opacity=1-ramp8(t,.25,.8);y.style.opacity=ramp8(t,0,.15)}},
near8=(l,x,y)=>l.map(e=>({e,r:at8(e)})).sort((a,b)=>Math.hypot(a.r.x-x,a.r.y-y)-Math.hypot(b.r.x-x,b.r.y-y))[0];
// dir is 1 for more time or more photos, -1 for less.
function begin8(dir,x,y,k){
 end7?.();
 const app=$('#app'),all=mode==='all',i=(all?COLS8:ORD8).indexOf(all?fine8():mode)+dir,to=(all?COLS8:ORD8)[i];if(!to||zm)return false;
 cancelAnimationFrame(run);run=0;const was={mode,anchor,sel,top:app.scrollTop,gc:fine8()},o=P0(),mine=(sel||anchor).slice(0,7)+'-01';if(mode==='y'&&x===undefined&&$('#app [data-do=mon][data-k="'+mine+'"]'))k??=mine;x??=o.left+o.width/2;y??=o.top+o.height*.4;
 if(mode==='y')k??=near8([...document.querySelectorAll('#app [data-do=mon]')],x,y)?.e.dataset.k;const tile=all&&near8([...document.querySelectorAll('#app .tiles button')],x,y);if(all&&!tile)return false;
 $('.gh9')?.remove();const old=body.cloneNode(true),n9=tile?[...document.querySelectorAll('#app .tiles button')].indexOf(tile.e):0,h9=last0,sheet9=document.createElement('div');sheet9.className='sn9 zm9';sheet9.inert=true;sheet9.setAttribute('aria-hidden','true');sheet9.append(old);app.after(sheet9);
 // The photos already on the screen go up with the leaving view and their copies stay below, since a fresh copy is blank until its photo is read.
 const c9=$('#cards'),o9=old.querySelector('#cards'),copy=[...o9.childNodes];o9.replaceChildren(...c9.childNodes);c9.replaceChildren(...copy);
 sheet9.scrollTop=was.top;c9.classList.remove('in');o9.classList.remove('in');
 let pose=null;body.classList.add('zm9');
 if(all){const n=n9,e=document.querySelectorAll('#app .tiles button')[n];cols8(to);app.scrollTop+=at8(e).y-tile.r.y;pose=grid8(old,body,at8(old.querySelectorAll('.tiles button')[n]),at8(e));sheet9.style.clipPath='inset('+(at8($('#top')).t+at8($('#top')).h-o.top)+'px 0 0)'}
 else{
  if(mode==='y'){if(sel?.slice(0,7)!==k.slice(0,7)){anchor=k;mode=to;settle()}else anchor=sel}
  else if(to==='1'){if(!sel)sel=range()[1];anchor=sel}else if(to==='m'){if(!sel)settle();sel??=anchor;anchor=sel}
  mode=to;draw();if(was.mode==='1'&&ribbon&&!ribbon.isConnected)old.querySelector('#strip')?.replaceWith(ribbon);body.classList.add('zm9');$('#cards').classList.remove('in');app.scrollTop=0;
  if(to==='y'){const m=(sel||anchor).slice(0,7)+'-01',e=$('#app [data-do=mon][data-k="'+m+'"]'),r=e&&at8(e),h=app.clientHeight;if(r&&(r.t+r.h-o.top>h-96||r.t-o.top<64))app.scrollTop=r.y-o.top-h*.42;pose=monthYear(old,body,true,m)}
  else if(was.mode==='y'){sheet9.style.clipPath='inset('+(at8($('.hd')).t+at8($('.hd')).h-o.top)+'px 0 0)';pose=monthYear(body,old,false,k)}
  else{old.querySelector('.hd').style.visibility='hidden';pose=weekMonth(to==='m'?old:body,to==='m'?body:old,to==='m')}
 }
 const clear=()=>{sheet9.remove();body.classList.remove('zm9');[...body.querySelectorAll('[style]'),...ribbon?.isConnected===false?[ribbon,...ribbon.querySelectorAll('[style]')]:[]].forEach(e=>{e.style.transform=e.style.opacity=e.style.transformOrigin=''})};
 zm={t:0,run:0,set(t){zm.t=t;pose?.(t)},end(ok){cancelAnimationFrame(zm.run);zm=null;if(!ok){if(all)cols8(was.gc);else{({mode,anchor,sel}=was);draw();if(!wide()&&last0===h9){$('#cards').replaceChildren(...o9.childNodes);fitAll()}}$('#cards').classList.remove('in')}else if(all){S.gc9=to;save()}clear();if(!ok)app.scrollTop=was.top;if(mode==='1')flowSet(ix(anchor)-6,true)},
  go(to1){const a=zm.t,T=130+300*Math.abs(to1-a),t0=performance.now(),me=zm;me.goal=to1;const f=now=>{if(zm!==me)return;const q=Math.min(1,Math.max(0,(now-t0)/T));me.set(mix8(a,to1,1-(1-q)**3));if(q<1)me.run=requestAnimationFrame(f);else me.end(!!to1)};me.run=requestAnimationFrame(f)}};
 zm.set(0);return true
}
const step8=(dir,k)=>{if(zm||!free8())return;if(!begin8(dir,undefined,undefined,k))return;if(still)zm.end(true);else zm.go(1)},
free8=()=>!flow9&&!cam&&!gliding&&!document.querySelector('dialog[open]'),
// A second finger ends whatever the first had begun.
calm8=()=>{if(flow9)flow9.land();if(page){const c=$('#cards');page=null;c.style.transform='';c.querySelectorAll('.side').forEach(x=>x.remove())}if(pull){pull=null;const x=$('#track');if(x)x.style.transform=''}if(hand||run){hand=null;cancelAnimationFrame(run);run=0;if(mode==='1')flowSet(ix(anchor)-6,true)}},
// How far apart the fingers are is all that counts. Halving the distance, or doubling it, is one whole step; a long pinch can take two.
pinch8=d=>{const g=pn8;if(!g)return;const q=Math.log(d/g.d);
 if(!g.dir){if(Math.abs(q)<.06)return;const n=q<0?1:-1;g.d*=Math.exp(-n*.06);if(!begin8(n,g.x,g.y)){g.d=d;return}g.dir=n;g.v=0;g.at=performance.now();g.t=0}
 const t=-g.dir*Math.log(d/g.d)/.6,now=performance.now();if(t<-.06){zm?.end(false);g.dir=0;g.d=d;return}if(t>=1){zm?.end(true);g.dir=0;g.d=d;return}
 const u=Math.max(0,t);g.v=g.v*.6+.4*(u-g.t)/Math.max(8,now-g.at);g.t=u;g.at=now;if(!still)zm?.set(u);else if(zm)zm.t=u},
drop8=()=>{const g=pn8;pn8=null;eat=performance.now();if(!g?.dir||!zm)return;const ok=zm.t>.4&&g.v>-.0012||g.v>.0012&&zm.t>.06;if(still)zm.end(ok);else zm.go(ok?1:0)};
{const gap=e=>{const[a,b]=e.touches;return Math.max(24,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))},
// A touch keeps reporting to the element it began on, even once the new view has taken that element away. So the two elements are listened to, not the page.
held=[],moves=e=>{if(!pn8||e.touches.length<2)return;if(e.cancelable)e.preventDefault();pinch8(gap(e))},ends=e=>{if(e.touches.length>1)return;for(const x of held.splice(0)){x.removeEventListener('touchmove',moves);x.removeEventListener('touchend',ends);x.removeEventListener('touchcancel',ends)}if(pn8)drop8()};
document.addEventListener('touchstart',e=>{if(e.touches.length!==2||!free8()||!e.target.closest?.('#app'))return;if(e.cancelable)e.preventDefault();if(zm)zm.end(zm.goal===1);calm8();const[a,b]=e.touches;pn8={d:gap(e),dir:0,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2};for(const x of new Set([a.target,b.target])){held.push(x);x.addEventListener('touchmove',moves,{passive:false});x.addEventListener('touchend',ends);x.addEventListener('touchcancel',ends)}},{passive:false});
// Safari would zoom the page itself.
for(const t of['gesturestart','gesturechange'])document.addEventListener(t,e=>{if(e.target.closest?.('#app'))e.preventDefault()},{passive:false});
// Two quick taps are two taps. Safari can still zoom the page on what lies over it, whatever touch-action says, unless the double tap itself is claimed.
document.addEventListener('dblclick',e=>{if(!e.target.closest?.('input,textarea'))e.preventDefault()},{passive:false});
// On a trackpad a pinch arrives as a wheel with Ctrl held; a mouse wheel with Ctrl, and the + and - keys, take one step.
// The wheel alone does the same where there is nothing to scroll: down for more time, up for less. One turn of the hand is one step, however long the wheel runs on.
let wh8={at:0,sum:0,on:false};document.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.target.closest?.('#app')||!free8()||mode==='all')return;const now=performance.now(),a=$('#app'),y=e.deltaY*(e.deltaMode?33:1),down=y>0,fresh=now-wh8.at>240;wh8.at=now;
 const room=down?a.scrollTop+a.clientHeight<a.scrollHeight-2:a.scrollTop>2;if(fresh)wh8={at:now,sum:0,on:Math.abs(y)>Math.abs(e.deltaX)*1.3&&!room&&!(down?mode==='y':mode==='1')};
 if(!wh8.on)return;e.preventDefault();wh8.sum+=y;if(Math.abs(wh8.sum)<36||zm||pn8)return;wh8.on=false;wh8.sum=0;step8(down?1:-1)},{passive:false});
let idle=0,far=100;document.addEventListener('wheel',e=>{if(!e.ctrlKey||!e.target.closest?.('#app')||!free8())return;e.preventDefault();if(Math.abs(e.deltaY)>=50)return step8(e.deltaY>0?1:-1);if(zm&&!pn8)return;if(!pn8){far=100;calm8();pn8={d:far,dir:0,x:e.clientX,y:e.clientY}}far*=Math.exp(-e.deltaY*.012);pinch8(far);clearTimeout(idle);idle=setTimeout(drop8,170)},{passive:false});
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||!/^[-+=_]$/.test(e.key)||e.target.matches?.('input,textarea'))return;step8(/[-_]/.test(e.key)?1:-1)})}
const acts={
 shutpal(){$('#pal').close()},leave9(){const p=$('#pal');p.sure=true;p.away();p.sure=false},async again5(){$('#pal').close();await store5();if(write5())toast('저장했어요');else lost5(true)},
 // The gallery stands apart from the calendar. Coming back, the calendar is just as it was left.
 gal9(){if(zm)return;const a=$('#app');if(mode==='all')turn7(()=>{({mode,anchor,sel}=back8);draw();a.scrollTop=back8.top});else turn7(()=>{back8={mode,anchor,sel,top:a.scrollTop};mode='all';draw();a.scrollTop=0});$('.dt').focus({preventScroll:true})},
 // Without two fingers the title does it: a week, a month, a year, and a week again.
 step9(){if(zm){if(zm.goal!==1||pn8)return;zm.end(true)}const on=()=>$('.hd h1 button')?.focus({preventScroll:true});if(mode!=='y'){step8(1);return on()}
  // From the year all the way back: it passes through the month, so the week is seen coming out of its own place.
  if(!sel||sel.slice(0,4)!==today().slice(0,4)&&!$('#app [data-do=mon][data-k="'+sel.slice(0,7)+'-01"]'))sel=anchor=today();step8(-1);const f=()=>{if(zm)return requestAnimationFrame(f);if(mode==='m'&&!pn8)step8(-1);on()};requestAnimationFrame(f)},
 poster:b=>poster(+b.dataset.y,b.dataset.c),cut(b){cut(b.dataset.k)},cut2(b){const k=b.dataset.k;$('#pal').over(()=>cut(k))},cutopt(b){const o=cutOn();o[b.dataset.q]=!o[b.dataset.q];b.setAttribute('aria-pressed',o[b.dataset.q]);save();cutmsg('');cutdraw()},cutset:b=>cutset(b.dataset.q,b.dataset.v),cutsave:()=>cutkeep(),cutshare:()=>cutsend(),
 mon(b){step8(-1,b.dataset.k)},pick(b){if(sel===b.dataset.k)return;sel=b.dataset.k;draw();soft()},now(){const p=fp;sel=anchor=today();draw();if(mode==='1')slip(p);soft()},
 shoot,own:b=>own(b.dataset.id),own2(b){const i=b.dataset.id;$('#pal').over(()=>own(i,true))},again(){$('#pal').close();shoot()},words(b){const id=b.dataset.id;$('#pal').over(()=>words8(id))},
 savecap(b){const p=S.photos.find(p=>p.id===b.dataset.id);if(p){p.cap=$('#pt').value.trim();save();draw()}$('#pal').away()},
 del(b){S.photos=S.photos.filter(p=>p.id!==b.dataset.id);save();$('#pal').away();draw();soft()},
 say9(){const t=$('#say');t.focus();t.setSelectionRange(t.value.length,t.value.length)},said9(){$('#say').blur()},
 cutout(){$('#pal').close();cap8='';if($('#say'))$('#say').value='';acts.cancel()},
 cancel(){if(fly8)return fly8();if(draft&&$('#say')?.value.trim())return sheet('<h2 id="palt">쓰던 내용이 있어요</h2><p style="margin-top:6px">지금 닫으면 사진과 한마디가 저장되지 않아요.</p><button class="ok pri" data-do="shutpal">계속 쓰기</button><button class="del" data-do="cutout">저장 안 하고 닫기</button>');draft=null;shut();draw();},retake(b){cap8=$('#say')?.value.trim()||'';shoot(b)},send,
 turn(){face=face==='user'?'environment':'user';live()},
 snap(){const b=$('#shot .lensbox'),v=b.querySelector('video'),q=b.getBoundingClientRect();const o=$('#shot').getBoundingClientRect(),at=k=>({left:k.left-o.left,top:k.top-o.top,width:k.width,height:k.height});if(v){if(v.videoWidth){const v7=q.width/q.height,[u,r,el]=shrink(v,v.videoWidth,v.videoHeight,face==='user',Math.max(v7,Math.min(v7*1.34,v.videoWidth/v.videoHeight)),.74);take(u,r,{el,box:at(q)});if(r>v7+.005)draft.v=v7}}else{const f=b.querySelector('.fake');if(f){const n=img(fake());for(const a of f.getAnimations())a.pause();take(n,1,{el:b,box:at(f.getBoundingClientRect()),demo:true})}}},
 see:b=>see(b.dataset.k),shut(){out5();$('#day').close()}
};
document.addEventListener('click',e=>{if(e.target.id==='pal')return e.target.close();const b=e.target.closest('[data-do]');if(!b||b.disabled)return;const p=$('#pal');p.sure=!!b.closest('#pal .sf');try{acts[b.dataset.do]?.(b)}finally{p.sure=false}});
// Only today's photos go up. The day comes from what the camera wrote into the photo, or else from the file's own date.
const shotOn=async f=>{let t='';try{t=new TextDecoder('latin1').decode(await f.slice(0,262144).arrayBuffer())}catch{}const l=[...t.matchAll(/((?:19|20)\d\d):([01]\d):([0-3]\d) [0-2]\d:[0-5]\d:[0-5]\d/g)].map(m=>m[1]+'-'+m[2]+'-'+m[3]).sort();return l[0]||(f.lastModified?key(new Date(f.lastModified)):today())};
document.addEventListener('change',async e=>{if(e.target.id!=='file'||!e.target.files[0])return;const f=e.target.files[0],d=await shotOn(f);if(!cam)return;if(d!==today()){e.target.value='';return toast(md(d)+' 사진이에요. 오늘 찍은 사진만 올려요')}const u=URL.createObjectURL(f),m=new Image();m.onload=()=>{if(cam)take(...shrink(m,m.naturalWidth,m.naturalHeight,false).slice(0,2));URL.revokeObjectURL(u)};m.onerror=()=>{URL.revokeObjectURL(u);$('#shot .demo')?.remove();$('#shot').insertAdjacentHTML('beforeend','<div class="demo" role="alert">이 사진은 열 수 없어요</div>')};m.src=u});
document.addEventListener('input',e=>{if(!draft)return;if(e.target.id==='say')say8(e.target);});document.addEventListener('keydown',e=>{if(['say','pt'].includes(e.target.id)&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur()}if(e.target.closest?.('#strip')&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();glide(e.key==='ArrowLeft'?-1:1)}});
// The hour turns while the page is open or away.
const hour9=()=>{if(!document.hidden)document.querySelectorAll('.none9 p').forEach(e=>{const t=mut9();if(e.innerHTML!==t)e.innerHTML=t})};setInterval(hour9,3e4);document.addEventListener('visibilitychange',hour9);
document.addEventListener('visibilitychange',()=>{if(cam){if(document.hidden)stop();else if(!draft&&!stream&&!$('#shot .fake'))live()}});
document.addEventListener('pointerdown',e=>{if(mode!=='m'||cam||area(e)!=='strip')return;let r=0;
 // The dates under the finger are drawn anew then, so the finger is given to the page, which stays.
 if(gliding){if(!e.isPrimary||!glide.land)return;try{$('#app').setPointerCapture(e.pointerId)}catch{}r=glide.land()}
 pull={x:e.clientX,y:e.clientY,d:0,t:performance.now(),go:false};if(Math.abs(r)>=8){Object.assign(pull,{x:e.clientX-r,d:r,r,go:true});$('#track').style.transform='translateX('+r+'px)'}});
document.addEventListener('pointermove',e=>{if(!pull)return;const d=e.clientX-pull.x;if(!pull.go){if(Math.abs(e.clientY-pull.y)>12&&Math.abs(d)<12)return pull=null;if(Math.abs(d)<7)return;pull.go=true;pull.x=e.clientX;return}pull.d=(d>0?back0():ahead())?d:d*.28;$('#track').style.transform='translateX('+pull.d+'px)'});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,()=>{const p=pull;pull=null;if(!p?.go)return;const far=p.d-(p.r||0),v=far/Math.max(1,performance.now()-p.t),w=$('#strip').clientWidth,on=Math.abs(v)>.35&&Math.abs(far)>24;eat=performance.now();glide(t==='pointerup'&&(on||(p.r?Math.abs(far)>24&&far*p.d>0:Math.abs(p.d)>w*.28))?((on?far:p.d)<0?1:-1):0,p.d,p.r)});
let eat=-999;document.addEventListener('click',e=>{if(performance.now()-eat<60){e.stopPropagation();e.preventDefault()}},true);
{let w=0;const again=()=>{high8();if($('#flow'))flowSet(fp,true)};addEventListener('resize',again);new ResizeObserver(()=>{const n=$('#top').offsetWidth;if(n!==w&&(w=n))again()}).observe($('#top'))}
draw();load5();
// Allowing the camera reloads the page, so go straight back to it.
try{const t=+sessionStorage.getItem('week.cam');sessionStorage.removeItem('week.cam');if(t&&Date.now()-t<9e4)shoot()}catch{}
// In every capsule of choices the white one slides over to what was chosen, also where all of it is drawn anew.
{const all=(l,f)=>{for(const x of l)if(x.nodeType===1){if(x.matches('.sg9'))f(x);else if(x.firstElementChild)x.querySelectorAll('.sg9').forEach(f)}},name=x=>(x.getAttribute('aria-label')||'')+[...x.querySelectorAll('button')].map(b=>b.dataset.do+b.dataset.v).join(),at=x=>+x.style.getPropertyValue('--i')||0;
new MutationObserver(l=>{if(still)return;const was=new Map;for(const m of l)all(m.removedNodes,x=>was.set(name(x),at(x)));if(!was.size)return;
 for(const m of l)all(m.addedNodes,x=>{const o=was.get(name(x)),n=at(x),e=x.querySelector(':scope>i');if(o===undefined||o===n||!x.isConnected||!e?.animate||e.getAnimations().length)return;e.animate([{transform:'translateX('+o*100+'%)'},{transform:'translateX('+n*100+'%)'}],{duration:280,easing:'cubic-bezier(.25,.95,.3,1)'})})}).observe(phone,{childList:true,subtree:true})}
}
