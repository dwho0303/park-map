{
const P=[
["주엽공원","주엽동 118",19614,37.6702,126.7618,{wc:1},"주엽역 바로 앞 공원. 화장실은 주엽역 쪽에 있어요."],
["강선공원","주엽동 78",34384,37.6728,126.7552,{wc:1},"강선마을 단지 사이를 잇는 산책 공원."],
["일산문화공원","주엽동 77 · 일산동 1379",40784,37.6752,126.7590,{fo:1,wc:1},"일산서구청 옆 큰 광장 공원. 분수대가 있어요."],
["후동공원","일산동 1400",19195,37.6800,126.7655,{wa:1,fo:1,wc:1},"일산역 가까운 동네 공원."],
["성저공원","대화동 2104",50350,37.6728,126.7405,{st:1,wc:1},"도서관 옆 넓은 공원. 야외무대가 있어요."],
["대화공원","대화동 2201",16685,37.6778,126.7445,{wc:1},"대화역 북쪽 동네 공원."],
["장촌공원","대화동 2241",16575,37.6805,126.7490,{fo:1,wc:1},"분수대가 있는 아파트 단지 옆 공원."],
["대화레포츠공원","대화동 2314 외",45798,37.6710,126.7372,{pl:1,wa:1,wc:1},"게이트볼장 등 운동시설이 모인 공원."],
["고양피크닉시민공원","대화동 2337",18125,37.6688,126.7330,{pl:1,wa:3,st:1,wc:1},"돗자리 펴고 쉬기 좋은 피크닉 공원."],
["농업체험공원","대화동 2316",29812,37.6722,126.7335,{wa:3,wc:1},"텃밭과 농업 체험 공간이 있는 공원."],
["고양생태공원","대화동 2330",55712,37.6675,126.7362,{wa:1,fo:1,wc:1},"습지와 숲길을 걷는 생태공원."],
["국제전시장공원","대화동 2604",42416,37.6660,126.7480,{pl:1,fo:1,wc:1},"킨텍스 제1전시장 옆 공원."],
["킨텍스중앙공원","대화동 2600-1 일원",30211,37.6672,126.7432,{},"킨텍스 앞 중앙 녹지."],
["킨텍스온누리공원","대화동 2721",17287,37.6640,126.7525,{fo:1},"킨텍스 지구 아파트 사이 공원."],
["킨텍스체육공원","대화동 2708",25374,37.6622,126.7495,{fo:1},"킨텍스 지구의 체육 공원."],
["킨텍스수변공원","대화동 2725",12483,37.6608,126.7540,{},"물길을 따라 걷는 수변 공원."],
["송포공원","대화동 1495-1",8968,37.6838,126.7385,{pl:1,wa:1},"놀이터가 있는 작은 동네 공원."],
["호미걸이공원","대화동 1653-6",10289,37.6862,126.7438,{pl:1,fo:1,st:1},"놀이터와 분수, 야외무대가 있는 공원."],
["가좌공원","가좌동 1098",50155,37.6948,126.7385,{pl:1,wa:2,wc:1},"배드민턴장과 게이트볼장이 있는 큰 공원."],
["탄현공원","탄현동 1472 외 (입구 탄현동 92-29)",87879,37.6925,126.7745,{pl:2,wa:2,wc:1,pk:1},"일산서구에서 가장 큰 근린공원. 황룡산 아래 유아숲체험장, 실내배드민턴장, 작은 축구장, 무료 주차장이 있어요. 금연·금주 공원."],
["숯고개공원","탄현동 1580",10025,37.6955,126.7680,{pl:1,wc:1},"탄현 아파트 단지 옆 놀이터 공원."],
["한뫼공원","일산동 1558",27167,37.6878,126.7665,{st:1,wc:1},"야외무대가 있는 일산동 공원."],
["덕이공원","덕이동 산145-1 일원",45701,37.6990,126.7565,{pl:1,wa:6,fo:1,wc:1},"숲이 있는 덕이동 공원. 음수대가 많아요."],
["한산공원","덕이동 산131-7 일원",18852,37.7022,126.7522,{wc:1},"덕이동 산자락 공원."]
].map(([n,a,m,la,lo,f,d],i)=>({i,n,a,m,la,lo,f,d}));

const F={pl:"놀이터",wc:"화장실",fo:"분수대",wa:"음수대",st:"야외무대",pk:"주차장"};
// 시설 아이콘 (24x24)
const I={
pl:'<path d="M4 21V7h4v14M4 9h4M6 7l12 12" stroke="#2e8b4e" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M8 7l10 12h3" stroke="#ff6a3d" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
wc:'<circle cx="8" cy="5" r="2.2" fill="#2f6fbf"/><path d="M5.5 9h5v6H9.5v6h-3v-6H5.5z" fill="#2f6fbf"/><circle cx="16" cy="5" r="2.2" fill="#e0517a"/><path d="M16 8.5l3.5 7.5h-2v5h-3v-5h-2z" fill="#e0517a"/>',
fo:'<path d="M12 13c0-5-4-7-6-7M12 13c0-5 4-7 6-7M12 13V4" stroke="#3aa6d8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 15h18l-2 6H5z" fill="#2e8b4e"/>',
wa:'<path d="M5 6h9a3 3 0 013 3v2h-3V9H5z" fill="#6b7d74"/><rect x="7" y="3" width="4" height="3" rx="1" fill="#6b7d74"/><path d="M15.5 14c0 0-2 2.6-2 4a2 2 0 004 0c0-1.4-2-4-2-4z" fill="#3aa6d8"/>',
st:'<path d="M3 20h18v-4H3z" fill="#7a5132"/><path d="M4 16V7c3 2 13 2 16 0v9" fill="none" stroke="#ff6a3d" stroke-width="2"/><circle cx="12" cy="11" r="2" fill="#ffc94a"/>',
pk:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#2f6fbf"/><path d="M9 17V7h4a3 3 0 010 6H9" stroke="#fff" stroke-width="2.4" fill="none"/>'};
const ic=(k,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${I[k]}</svg>`;
const L=[["대화역",37.6763,126.7473],["주엽역",37.6700,126.7612],["정발산역",37.6597,126.7733],["탄현역",37.6946,126.7613],["일산역",37.6823,126.7697],["풍산역",37.6720,126.7860],["킨텍스",37.6687,126.7440]];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let fav=store.get("ilsan-fav",[]),memos=store.get("ilsan-memo",{}),on=new Set(),sel=null,open_=null;
const X=lo=>(lo-GEO.minx)*GEO.k*GEO.S+GEO.pad, Y=la=>(GEO.maxy-la)*GEO.S+GEO.pad;
const home={x:555,y:10,w:530,h:530};let vb={...home};

// 작은 난수
const rnd=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0)>>>0)/4294967296;
// 공원 그림 장면
function scene(p,W=320,H=180){
  const r=rnd(p.i*977+13),sky=["#bfe6f5","#ffe1b8","#d6ecff","#ffd9cf","#e3f1d0"][p.i%5],hill=["#9fd38a","#8cc97a","#a9d98f"][p.i%3];
  let s=`<rect width="${W}" height="${H}" fill="${sky}"/><circle cx="${W*.82}" cy="${H*.22}" r="${H*.11}" fill="#ffc94a"/>`;
  s+=`<path d="M0 ${H*.62}Q${W*.25} ${H*.42} ${W*.5} ${H*.58}T${W} ${H*.5}V${H}H0z" fill="${hill}"/><path d="M0 ${H*.75}Q${W*.4} ${H*.62} ${W} ${H*.72}V${H}H0z" fill="#6fb85e"/>`;
  s+=`<path d="M${W*.1} ${H}Q${W*.45} ${H*.78} ${W*.62} ${H*.7}" stroke="#efe3c2" stroke-width="${H*.07}" fill="none" stroke-linecap="round"/>`;
  const n=Math.min(11,3+Math.round(p.m/9000));
  const tr=[];for(let k=0;k<n;k++)tr.push([r()*W,H*.55+r()*H*.3,H*(.07+r()*.07)]);
  tr.sort((a,b)=>a[1]-b[1]);
  for(const[x,y,z]of tr){const c=["#2e8b4e","#3fa862","#267a43","#4cb36d"][Math.floor(r()*4)];s+=`<rect x="${x-z*.12}" y="${y-z*.2}" width="${z*.24}" height="${z*.9}" fill="#7a5132"/><circle cx="${x}" cy="${y-z*.5}" r="${z}" fill="${c}"/><circle cx="${x-z*.3}" cy="${y-z*.75}" r="${z*.35}" fill="#ffffff22"/>`}
  if(p.f.fo)s+=`<g transform="translate(${W*.42} ${H*.66})"><ellipse rx="${H*.16}" ry="${H*.05}" cy="${H*.12}" fill="#3aa6d8"/><path d="M0 ${H*.1}V-${H*.08}M0 -${H*.06}C-${H*.06} -${H*.12} -${H*.12} -${H*.02} -${H*.13} ${H*.08}M0 -${H*.06}C${H*.06} -${H*.12} ${H*.12} -${H*.02} ${H*.13} ${H*.08}" stroke="#bfe9ff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  if(p.f.pl)s+=`<g transform="translate(${W*.68} ${H*.6})" stroke-linecap="round"><path d="M0 ${H*.22}V0h${H*.12}V${H*.22}" stroke="#2f6fbf" stroke-width="4" fill="none"/><path d="M${H*.12} 0L${H*.38} ${H*.22}" stroke="#ff6a3d" stroke-width="6"/></g>`;
  if(p.f.st)s+=`<g transform="translate(${W*.12} ${H*.56})"><rect width="${H*.34}" height="${H*.1}" y="${H*.14}" fill="#7a5132"/><path d="M0 ${H*.14}V0Q${H*.17} ${H*.07} ${H*.34} 0V${H*.14}" fill="#ff6a3d"/></g>`;
  if(p.f.pk)s+=`<g transform="translate(${W*.04} ${H*.78})"><rect width="${H*.16}" height="${H*.16}" rx="4" fill="#2f6fbf"/><text x="${H*.08}" y="${H*.125}" font-size="${H*.12}" font-weight="700" text-anchor="middle" fill="#fff">P</text></g>`;
  return `<svg class="sc" viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>`;
}

function match(p){const q=$("#q").value.trim();if(q&&!(p.n+p.a).includes(q))return false;for(const k of on)if(!p.f[k])return false;return true}

function drawMap(){
  if(K){kDraw();return}
  const vis=new Set(P.filter(match).map(p=>p.i)),z=vb.w/530;
  let s=`<rect x="-500" y="-500" width="2500" height="2000" class="do"/>`;
  s+=GEO.d.map(([n,w,d])=>`<path d="${d}" class="${w?"dw":"do"}" stroke-width="${1.5*z}"/>`).join("");
  s+=GEO.d.filter(d=>d[1]).map(([n,w,d,c])=>`<text x="${c[0]}" y="${c[1]}" font-size="${13*z}" class="dl" text-anchor="middle" font-weight="700" letter-spacing="2">${n}</text>`).join("");
  // 지하철 3호선 · 경의중앙선
  const ln=(a,c,w)=>`<polyline points="${a.map(n=>{const l=L.find(x=>x[0]==n);return X(l[2])+","+Y(l[1])}).join(" ")}" fill="none" stroke="${c}" stroke-width="${w*z}" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=ln(["대화역","주엽역","정발산역"],"#ef7c1c",5)+ln(["탄현역","일산역","풍산역"],"#77c4a3",5);
  s+=L.map(([n,la,lo])=>`<circle cx="${X(lo)}" cy="${Y(la)}" r="${5*z}" fill="#fff" stroke="#555" stroke-width="${2*z}"/><text x="${X(lo)+8*z}" y="${Y(la)+14*z}" font-size="${11*z}" fill="var(--mut)" font-weight="500">${n}</text>`).join("");
  s+=P.map(p=>{const v=vis.has(p.i),r=(9+Math.sqrt(p.m)/22)*Math.sqrt(z),x=X(p.lo),y=Y(p.la),on_=sel===p.i;
    return `<g class="pin${on_?" sel":""}" data-i="${p.i}" style="opacity:${v?1:.15}" role="button" aria-label="${esc(p.n)}"><circle class="ring" cx="${x}" cy="${y-r*.4}" r="${r*1.9}" fill="#ff6a3d33" stroke="#ff6a3d" stroke-width="${2*z}"/>
    <ellipse cx="${x}" cy="${y+r*.55}" rx="${r*1.1}" ry="${r*.3}" fill="#0002"/>
    <rect x="${x-r*.12}" y="${y-r*.2}" width="${r*.24}" height="${r*.75}" fill="#7a5132"/>
    <circle cx="${x-r*.55}" cy="${y-r*.25}" r="${r*.6}" fill="${on_?"#ff8a5c":"#3fa862"}"/><circle cx="${x+r*.55}" cy="${y-r*.25}" r="${r*.6}" fill="${on_?"#ff8a5c":"#3fa862"}"/><circle cx="${x}" cy="${y-r*.75}" r="${r*.75}" fill="${on_?"#ff6a3d":"#2e8b4e"}" stroke="#fff" stroke-width="${1.2*z}"/>
    ${v&&(z<.75||p.m>40000||on_)?`<text x="${x}" y="${y+r+12*z}" font-size="${11.5*z}" text-anchor="middle" font-weight="700" fill="var(--ink)" stroke="var(--bg)" stroke-width="${3*z}" paint-order="stroke">${esc(p.n.replace(/공원$/,""))}</text>`:""}</g>`}).join("");
  const m=$("#map");m.innerHTML=s;m.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
}
function drawCards(){
  const vis=P.filter(match).sort((a,b)=>fav.includes(b.i)-fav.includes(a.i)||b.m-a.m);
  $("#count").textContent=`공원 ${vis.length}곳`;
  $("#cards").innerHTML=vis.map(p=>`<button class="pc${sel===p.i?" sel":""}" data-i="${p.i}" id="c${p.i}">${scene(p)}<span class="t"><h3>${esc(p.n)}${fav.includes(p.i)?' <span class="fav">★</span>':""}</h3><span class="m">${esc(p.a.split(" ")[0])} · ${(p.m/10000).toFixed(1)}만㎡</span><span class="ics">${Object.keys(p.f).map(k=>`<i title="${F[k]}">${ic(k)}</i>`).join("")||'<span class="m">산책로 위주</span>'}</span></span></button>`).join("")||'<p class="empty">조건에 맞는 공원이 없어요. 필터를 줄여 보세요.</p>';
}
function chips(){$("#chips").innerHTML=Object.keys(F).map(k=>`<button data-k="${k}" aria-pressed="${on.has(k)}">${ic(k)}${F[k]}</button>`).join("")}
function all(){drawMap();drawCards()}
function focusPark(i,scroll){sel=i;drawMap();if(K&&scroll!==null&&P[i].ll)K.map.panTo(P[i].ll);document.querySelectorAll(".pc").forEach(c=>c.classList.toggle("sel",+c.dataset.i===i));if(scroll)document.getElementById("c"+i)?.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}

const nav=(site,q)=>site=="n"?"https://map.naver.com/p/search/"+encodeURIComponent(q):"https://map.kakao.com/link/search/"+encodeURIComponent(q);
function openP(i){
  const p=P[i];open_=i;focusPark(i,false);
  const mine=memos[i]||[];
  $("#pane").innerHTML=`<div class="hero">${scene(p,640,320)}<h2 id="pt">${esc(p.n)}</h2><button class="x" id="cl" aria-label="닫기">×</button></div>
  <div class="body">
  <div class="meta">고양시 일산서구 ${esc(p.a)} · ${p.m.toLocaleString()}㎡</div>
  <p>${esc(p.d)}</p>
  <div class="row"><a class="btn pri" href="${nav("n","고양 "+p.n)}" target="_blank" rel="noopener">네이버지도 길찾기</a><a class="btn" href="${nav("k","고양 "+p.n)}" target="_blank" rel="noopener">카카오맵</a><button class="btn" id="fv">${fav.includes(i)?"★ 즐겨찾기 해제":"☆ 즐겨찾기"}</button></div>
  <h4>공원 시설</h4>
  ${Object.keys(p.f).length?`<div class="fac">${Object.entries(p.f).map(([k,v])=>`<div>${ic(k,40)}${F[k]}<b>${v}곳</b></div>`).join("")}</div>`:'<p class="meta">시청 자료에 등록된 편의시설이 없어요. 산책로 위주의 공원이에요.</p>'}
  <h4>주변 맛집</h4>
  <div class="foodbox">${K?`<div class="tabs"><button class="btn food" data-cat="FD6">음식점</button><button class="btn" data-cat="CE7">카페</button></div><ol id="near"><li class="meta">주변 가게를 찾는 중…</li></ol>`:`<p>지도앱에서 지금 영업 중인 주변 맛집을 바로 찾아 줘요.</p>`}
  <div class="row" style="margin-top:0"><a class="btn food" href="${nav("n",p.n+" 일산 맛집")}" target="_blank" rel="noopener">네이버 맛집</a><a class="btn" href="${nav("k",p.n+" 일산 맛집")}" target="_blank" rel="noopener">카카오 맛집</a><a class="btn" href="${nav("n",p.n+" 일산 카페")}" target="_blank" rel="noopener">주변 카페</a></div>
  <form class="memo" id="mf"><input id="mi" maxlength="60" placeholder="내가 가 본 맛집 메모" aria-label="맛집 메모"><button class="btn food">추가</button></form>
  <ul id="mine">${mine.map((m,j)=>`<li><span>${esc(m)}</span><button data-j="${j}">지우기</button></li>`).join("")}</ul></div>
  <p class="src">시설 정보: <a href="https://www.goyang.go.kr/www/www03/www03_9/www03_9_3.jsp" target="_blank" rel="noopener">고양시청 근린공원현황</a>. 그림은 시설을 바탕으로 그린 일러스트예요. 메모와 즐겨찾기는 이 기기에만 저장돼요.</p></div>`;
  $("#sheet").classList.add("on");$("#sheet").setAttribute("aria-hidden","false");$("#cl").focus();if(K)near(p,"FD6");
}
let closeP=function(){$("#sheet").classList.remove("on");$("#sheet").setAttribute("aria-hidden","true");open_=null;drawCards();focusPark(sel,false)}


// ───── 카카오맵 (config.js에 키가 있을 때) ─────
let K=null;
const KEY=(window.CONFIG||{}).KAKAO_KEY||"";
function kDraw(){
  const vis=new Set(P.filter(match).map(p=>p.i));
  for(const p of P){if(!p.ov)continue;const el=p.ov.getContent();el.style.display=vis.has(p.i)?"":"none";el.classList.toggle("sel",sel===p.i)}
}
function kPin(p){
  const el=document.createElement("button");el.className="kpin";el.type="button";el.setAttribute("aria-label",p.n);
  const r=Math.round(16+Math.sqrt(p.m)/14);
  el.innerHTML=`<svg width="${r*2}" height="${r*2}" viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="37" rx="11" ry="3" fill="#0004"/><rect x="18.5" y="22" width="3" height="13" fill="#7a5132"/><circle cx="12" cy="22" r="8" class="a"/><circle cx="28" cy="22" r="8" class="a"/><circle cx="20" cy="14" r="11" class="b" stroke="#fff" stroke-width="2"/></svg><span>${esc(p.n.replace(/공원$/,""))}</span>`;
  el.addEventListener("click",()=>{sel===p.i?openP(p.i):focusPark(p.i,true)});
  return el;
}
const geoCache=store.get("ilsan-geo2",{});
function locate(p,geo){
  return new Promise(res=>{
    const done=(la,lo)=>{p.la=la;p.lo=lo;p.ll=new kakao.maps.LatLng(la,lo);res()};
    if(geoCache[p.n])return done(...geoCache[p.n]);
    const ad="경기 고양시 일산서구 "+p.a.replace(/ 외.*| 일원.*| ·.*| \(.*/,"");
    geo.addressSearch(ad,(r,st)=>{if(st===kakao.maps.services.Status.OK&&r[0]){geoCache[p.n]=[+r[0].y,+r[0].x];store.set("ilsan-geo2",geoCache);done(+r[0].y,+r[0].x)}else done(p.la,p.lo)});
  });
}
let nearMk=[];
function near(p,cat){
  const ol=$("#near");if(!ol)return;ol.innerHTML='<li class="meta">주변 가게를 찾는 중…</li>';
  nearMk.forEach(m=>m.setMap(null));nearMk=[];
  new kakao.maps.services.Places().categorySearch(cat,(r,st)=>{
    if(open_!==p.i)return;
    if(st!==kakao.maps.services.Status.OK||!r.length){ol.innerHTML='<li class="meta">반경 800m 안에서 찾지 못했어요. 아래 버튼으로 넓게 찾아보세요.</li>';return}
    ol.innerHTML=r.slice(0,12).map(x=>`<li><a href="${esc(x.place_url)}" target="_blank" rel="noopener"><b>${esc(x.place_name)}</b><span>${esc((x.category_name||"").split(" > ").slice(-1)[0])} · ${x.distance}m</span></a></li>`).join("");
    r.slice(0,12).forEach(x=>{const m=new kakao.maps.CustomOverlay({position:new kakao.maps.LatLng(+x.y,+x.x),content:`<div class="kfood" title="${esc(x.place_name)}"></div>`,yAnchor:.5});m.setMap(K.map);nearMk.push(m)});
  },{location:p.ll,radius:800,sort:kakao.maps.services.SortBy.DISTANCE});
}
function kInit(){
  $("#map").style.display="none";document.querySelector(".zoom").style.display="none";
  const box=document.createElement("div");box.id="kmap";$("#mw").prepend(box);
  const map=new kakao.maps.Map(box,{center:new kakao.maps.LatLng(37.678,126.752),level:6,mapTypeId:kakao.maps.MapTypeId.HYBRID});
  K={map};
  const tg=document.createElement("div");tg.className="mtype";tg.innerHTML='<button data-t="HYBRID" aria-pressed="true">위성</button><button data-t="ROADMAP" aria-pressed="false">일반</button>';
  tg.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;map.setMapTypeId(kakao.maps.MapTypeId[b.dataset.t]);tg.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  $("#mw").append(tg);
  map.addControl(new kakao.maps.ZoomControl(),kakao.maps.ControlPosition.RIGHT);
  $(".legend").textContent="나무 크기 = 공원 넓이";
  const geo=new kakao.maps.services.Geocoder();
  Promise.all(P.map(p=>locate(p,geo))).then(()=>{
    for(const p of P){p.ov=new kakao.maps.CustomOverlay({position:p.ll,content:kPin(p),yAnchor:.85,clickable:true});p.ov.setMap(map)}
    kDraw();
  });
}
const _close=closeP;closeP=function(){nearMk.forEach(m=>m.setMap(null));nearMk=[];_close()};

// 지도 이동/확대
const map=$("#map");
function zoom(f,cx=vb.x+vb.w/2,cy=vb.y+vb.h/2){const w=Math.max(120,Math.min(900,vb.w*f)),h=w*vb.h/vb.w,k=w/vb.w;vb={x:cx-(cx-vb.x)*k,y:cy-(cy-vb.y)*k,w,h};drawMap()}
function pt(e){const r=map.getBoundingClientRect(),s=Math.max(vb.w/r.width,vb.h/r.height);return{x:vb.x+vb.w/2+(e.clientX-r.left-r.width/2)*s,y:vb.y+vb.h/2+(e.clientY-r.top-r.height/2)*s,s}}
map.addEventListener("wheel",e=>{e.preventDefault();const p=pt(e);zoom(e.deltaY>0?1.15:1/1.15,p.x,p.y)},{passive:false});
const ptrs=new Map();let moved=0,pd=0;
map.addEventListener("pointerdown",e=>{ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=0;map.setPointerCapture(e.pointerId);map.classList.add("drag")});
map.addEventListener("pointermove",e=>{if(!ptrs.has(e.pointerId))return;const o=ptrs.get(e.pointerId),n={x:e.clientX,y:e.clientY};ptrs.set(e.pointerId,n);
  if(ptrs.size==2){const[a,b]=[...ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pd){const c=pt({clientX:(a.x+b.x)/2,clientY:(a.y+b.y)/2});zoom(pd/d,c.x,c.y)}pd=d;moved=9;return}
  const s=pt(e).s,dx=n.x-o.x,dy=n.y-o.y;moved+=Math.abs(dx)+Math.abs(dy);vb.x-=dx*s;vb.y-=dy*s;map.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`)});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pd=0;if(!ptrs.size)map.classList.remove("drag")};
map.addEventListener("pointerup",e=>{up(e);if(moved<8){const g=document.elementsFromPoint(e.clientX,e.clientY).find(el=>el.closest?.("g.pin"))?.closest("g.pin");if(g){const i=+g.dataset.i;sel===i?openP(i):focusPark(i,true)}}});
map.addEventListener("pointercancel",up);
$("#zi").onclick=()=>zoom(1/1.4);$("#zo").onclick=()=>zoom(1.4);$("#zr").onclick=()=>fit();

$("#q").addEventListener("input",all);
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);chips();all()});
$("#cards").addEventListener("click",e=>{const b=e.target.closest(".pc");if(b)openP(+b.dataset.i)});
$("#dim").addEventListener("click",closeP);
addEventListener("keydown",e=>{if(e.key=="Escape"&&open_!==null)closeP()});
$("#pane").addEventListener("click",e=>{
  if(e.target.closest("#cl"))closeP();
  const t=e.target.closest("button[data-cat]");if(t){document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("food",b===t));near(P[open_],t.dataset.cat)}
  if(e.target.id=="fv"){fav=fav.includes(open_)?fav.filter(x=>x!==open_):[...fav,open_];store.set("ilsan-fav",fav);openP(open_)}
  const d=e.target.closest("button[data-j]");if(d){memos[open_].splice(+d.dataset.j,1);store.set("ilsan-memo",memos);openP(open_)}});
$("#pane").addEventListener("submit",e=>{e.preventDefault();const v=$("#mi").value.trim();if(!v)return;(memos[open_]=memos[open_]||[]).push(v);store.set("ilsan-memo",memos);openP(open_);$("#mi").focus()});
// 카드를 넘기면 지도 핀도 같이 표시
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting&&e.intersectionRatio>.7&&innerWidth<900)focusPark(+e.target.dataset.i,false)},{root:$("#cards"),threshold:[.7]});
const mo=new MutationObserver(()=>{io.disconnect();document.querySelectorAll(".pc").forEach(c=>io.observe(c))});mo.observe($("#cards"),{childList:true});
// 화면 비율에 맞춰 처음 보이는 범위
const fit=()=>{const r=map.getBoundingClientRect();if(!r.width)return;const a=r.height/r.width,cx=home.x+home.w/2,cy=home.y+home.h/2;let w=home.w,h=w*a;if(h<home.h){h=home.h;w=h/a}vb={x:cx-w/2,y:cy-h/2,w,h};drawMap()};
chips();all();fit();
if(KEY){const sc=document.createElement("script");sc.src="https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&libraries=services&appkey="+encodeURIComponent(KEY);sc.onload=()=>kakao.maps.load(()=>{kInit();all()});sc.onerror=()=>console.warn("카카오맵을 불러오지 못해 그림 지도로 보여요");document.head.append(sc)}
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
}
