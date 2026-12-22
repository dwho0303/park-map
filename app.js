{
const RG=Object.entries(REGIONS),B=RG.find(([,r])=>r.geo)[1],GEO=B.geo;
const P=RG.flatMap(([k,r])=>r.parks.map(x=>[x,k,r])).map(([[n,a,m,la,lo,f,d,img,tel,x],rk,r],i)=>({i,n,a,m,la,lo,f,d,img,tel,x,rk,rn:r.name,ra:r.addr,kw:r.kw,ex:r.exact}));
let rsel="all";

const F={pl:"놀이터",wc:"화장실",fo:"분수대",wa:"음수대",st:"야외무대",pk:"주차장"};
// 시설 아이콘 (24x24)
const I={
pl:'<path d="M4 21V7h4v14M4 9h4M6 7l12 12" stroke="#2e8b4e" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M8 7l10 12h3" stroke="#e8572a" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
wc:'<circle cx="8" cy="5" r="2.2" fill="#2f6fbf"/><path d="M5.5 9h5v6H9.5v6h-3v-6H5.5z" fill="#2f6fbf"/><circle cx="16" cy="5" r="2.2" fill="#e0517a"/><path d="M16 8.5l3.5 7.5h-2v5h-3v-5h-2z" fill="#e0517a"/>',
fo:'<path d="M12 13c0-5-4-7-6-7M12 13c0-5 4-7 6-7M12 13V4" stroke="#3aa6d8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M3 15h18l-2 6H5z" fill="#2e8b4e"/>',
wa:'<path d="M5 6h9a3 3 0 013 3v2h-3V9H5z" fill="#6b7d74"/><rect x="7" y="3" width="4" height="3" rx="1" fill="#6b7d74"/><path d="M15.5 14c0 0-2 2.6-2 4a2 2 0 004 0c0-1.4-2-4-2-4z" fill="#3aa6d8"/>',
st:'<path d="M3 20h18v-4H3z" fill="#7a5132"/><path d="M4 16V7c3 2 13 2 16 0v9" fill="none" stroke="#e8572a" stroke-width="2"/><circle cx="12" cy="11" r="2" fill="#ffc94a"/>',
pk:'<rect x="3" y="3" width="18" height="18" rx="4" fill="#2f6fbf"/><path d="M9 17V7h4a3 3 0 010 6H9" stroke="#fff" stroke-width="2.4" fill="none"/>'};
const ic=(k,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${I[k].replace(/#(?!fff)[0-9a-f]{6}/g,"currentColor")}</svg>`;
// 버튼용 선 아이콘
const U={
x:'<path d="M6 6l12 12M18 6L6 18"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
star:'<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
route:'<circle cx="6" cy="18.5" r="2.5"/><circle cx="18" cy="5.5" r="2.5"/><path d="M8.5 18.5H15a3.25 3.25 0 000-6.5H9a3.25 3.25 0 010-6.5h6.5"/>'};
const ui=(k,s=20,c="")=>`<svg class="ui ${c}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${U[k]}</svg>`;
const favB=i=>fav.includes(i)?ui("star",18,"fill")+"즐겨찾기 해제":ui("star",18)+"즐겨찾기";
const addB=n=>myc.includes(n)?ui("check",18)+"코스에서 빼기":ui("plus",18)+"코스에 담기";
const L=RG.flatMap(([,r])=>r.stations||[]);
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const NS=(location.pathname.match(/\/(gimpo|seoul)\//)||[,"ilsan"])[1];
let fav=store.get(NS+"-fav",[]),memos=store.get(NS+"-memo",{}),on=new Set(),sel=null,open_=null;
const X=lo=>(lo-GEO.minx)*GEO.k*GEO.S+GEO.pad, Y=la=>(GEO.maxy-la)*GEO.S+GEO.pad;
const home={...B.home};let vb={...home};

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
  if(p.f.pl)s+=`<g transform="translate(${W*.68} ${H*.6})" stroke-linecap="round"><path d="M0 ${H*.22}V0h${H*.12}V${H*.22}" stroke="#2f6fbf" stroke-width="4" fill="none"/><path d="M${H*.12} 0L${H*.38} ${H*.22}" stroke="#e8572a" stroke-width="6"/></g>`;
  if(p.f.st)s+=`<g transform="translate(${W*.12} ${H*.56})"><rect width="${H*.34}" height="${H*.1}" y="${H*.14}" fill="#7a5132"/><path d="M0 ${H*.14}V0Q${H*.17} ${H*.07} ${H*.34} 0V${H*.14}" fill="#e8572a"/></g>`;
  if(p.f.pk)s+=`<g transform="translate(${W*.04} ${H*.78})"><rect width="${H*.16}" height="${H*.16}" rx="4" fill="#2f6fbf"/><text x="${H*.08}" y="${H*.125}" font-size="${H*.12}" font-weight="700" text-anchor="middle" fill="#fff">P</text></g>`;
  return `<svg class="sc" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
}

const pic=(p,W,H)=>p.img?`<img class="sc" src="${esc(p.img)}" alt="${esc(p.n)} 사진" loading="lazy" referrerpolicy="no-referrer" data-i="${p.i}" onerror="__imgf(this)">`:scene(p,W,H);
window.__imgf=el=>{const p=P[+el.dataset.i],th=el.parentNode;if(p)p.img="";if(!p)return el.remove();el.outerHTML=scene(p);if(K&&th)th.id=="sky"?sat(th,p):th.parentNode.seen&&kCard(p)};
function more(p){
  const x=p.x;if(!x)return"";
  const sq=t=>(t||"").replace(/([가-힣]) ([가-힣]) 시 설/g,"$1$2시설").replace(/(^|\s)([가-힣]) ([가-힣])(?= ?:)/g,"$1$2$3");
  const eq=sq(x.equip).split(/\s+(?=[가-힣]+시설\s*:)/).map(t=>t.split(/\s*:\s*/)).filter(a=>a[1]).map(([k,v])=>`<div class="eqg"><b>${esc(k)}</b><span>${esc(v)}</span></div>`).join("");
  return `${x.intro&&x.intro!==p.d?`<h4>공원 소개</h4><p class="long">${esc(x.intro)}</p>`:""}
  ${eq?`<h4>시설 자세히</h4><div class="eq">${eq}</div>`:x.equip?`<h4>시설 자세히</h4><p class="long">${esc(x.equip)}</p>`:""}
  ${x.plants?`<h4>주요 식물</h4><p class="long">${esc(sq(x.plants))}</p>`:""}
  ${x.road?`<details class="more"><summary>오시는 길</summary><p class="long">${esc(x.road)}</p></details>`:""}
  ${x.refer?`<details class="more"><summary>이용할 때 알아 둘 점</summary><p class="long">${esc(x.refer)}</p></details>`:""}
  ${x.open||x.url||x.guide?`<div class="row">${x.open?`<span class="meta">개원 ${esc(x.open)}</span>`:""}${x.url?`<a class="btn" href="${esc(x.url)}" target="_blank" rel="noopener">공원 홈페이지</a>`:""}${x.guide?`<a class="btn" href="${esc(x.guide)}" target="_blank" rel="noopener">공원 안내도</a>`:""}</div>`:""}`;
}
const city=p=>p.rn.split(" ")[0].replace(/시(\(.*)?$/,"")+" ";
const short=p=>p.n.replace(/(근린|도시자연)?공원$/,"");
const ar=p=>p.m?` · ${p.m>=10000?(p.m/10000).toFixed(1)+"만":p.m.toLocaleString()}㎡`:"";
function match(p){if(rsel!="all"&&p.rk!=rsel)return false;const q=$("#q").value.trim();if(q&&!(p.n+p.a).includes(q))return false;for(const k of on)if(!p.f[k])return false;return true}

function drawMap(){
  if(K){kDraw();return}
  const vis=new Set(P.filter(match).map(p=>p.i)),z=vb.w/530;
  let s=`<rect x="-500" y="-500" width="2500" height="2000" class="do"/>`;
  const GD=[...GEO.d,...RG.flatMap(([,r])=>r.geoAdd||[])];
  s+=GD.map(([n,w,d])=>`<path d="${d}" class="${w?"dw":"do"}" stroke-width="${1.5*z}"/>`).join("");
  s+=GD.filter(d=>d[1]).map(([n,w,d,c])=>`<text x="${c[0]}" y="${c[1]}" font-size="${13*z}" class="dl" text-anchor="middle" font-weight="700" letter-spacing="2">${n}</text>`).join("");
  // 지하철 3호선 · 경의중앙선
  const ln=(a,c,w)=>`<polyline points="${a.map(n=>{const l=L.find(x=>x[0]==n);return X(l[2])+","+Y(l[1])}).join(" ")}" fill="none" stroke="${c}" stroke-width="${w*z}" stroke-linecap="round" stroke-linejoin="round"/>`;
  s+=RG.flatMap(([,r])=>r.lines||[]).map(([a,c])=>ln(a,c,5)).join("");
  s+=L.map(([n,la,lo])=>`<circle cx="${X(lo)}" cy="${Y(la)}" r="${5*z}" fill="#fff" stroke="#555" stroke-width="${2*z}"/><text x="${X(lo)+8*z}" y="${Y(la)+14*z}" font-size="${11*z}" fill="var(--mut)" font-weight="500">${n}</text>`).join("");
  const lab=new Set(),bx=[],rOf=p=>(9+Math.sqrt(Math.min(p.m||150000,150000))/22)*Math.sqrt(z);
  for(const p of P.filter(p=>vis.has(p.i)&&(z<.75||p.m>40000||p.i===sel)).sort((a,b)=>(b.i===sel)-(a.i===sel)||(b.m||150000)-(a.m||150000))){
    const x=X(p.lo),y=Y(p.la)+rOf(p)+12*z,w=short(p).length*6.2*z;
    if(bx.some(b=>Math.abs(b.x-x)<b.w+w&&Math.abs(b.y-y)<13*z))continue;
    bx.push({x,y,w});lab.add(p.i)}
  s+=P.map(p=>{const v=vis.has(p.i),r=rOf(p),x=X(p.lo),y=Y(p.la),on_=sel===p.i;
    return `<g class="pin${on_?" sel":""}" data-i="${p.i}" style="opacity:${v?1:.15}" role="button" aria-label="${esc(p.n)}"><circle class="ring" cx="${x}" cy="${y}" r="${r*1.4}" fill="#e8572a33" stroke="#e8572a" stroke-width="${2*z}"/>
    <circle cx="${x}" cy="${y}" r="${r*.8}" fill="${on_?"#e8572a":"#1f7a43"}" fill-opacity=".9" stroke="#fff" stroke-width="${1.5*z}"/></g>`}).join("");
  s+=P.filter(p=>lab.has(p.i)).map(p=>{const x=X(p.lo),y=Y(p.la),r=rOf(p);return `<text pointer-events="none" x="${x}" y="${y+r+12*z}" font-size="${11.5*z}" text-anchor="middle" font-weight="700" fill="var(--ink)" stroke="var(--bg)" stroke-width="${3*z}" paint-order="stroke">${esc(short(p))}</text>`}).join("");
  if(cur&&cur.ps.length>1){s+=`<polyline points="${cur.ps.map(p=>X(p.lo)+","+Y(p.la)).join(" ")}" fill="none" stroke="#e8572a" stroke-width="${4*z}" stroke-dasharray="${8*z} ${5*z}" stroke-linecap="round"/>`+cur.ps.map((p,j)=>`<g><circle cx="${X(p.lo)}" cy="${Y(p.la)}" r="${10*z}" fill="#e8572a" stroke="#fff" stroke-width="${2*z}"/><text x="${X(p.lo)}" y="${Y(p.la)+4*z}" font-size="${11*z}" text-anchor="middle" fill="#fff" font-weight="700">${j+1}</text></g>`).join("")}
  const m=$("#map");m.innerHTML=s;m.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
}
function drawCards(){
  const vis=P.filter(match).sort((a,b)=>fav.includes(b.i)-fav.includes(a.i)||(b.m||150000)-(a.m||150000));
  $("#count").textContent=`공원 ${vis.length}곳`;
  $("#cards").innerHTML=vis.map(p=>`<button class="pc${sel===p.i?" sel":""}" data-i="${p.i}" id="c${p.i}"><span class="th" id="th${p.i}">${pic(p)}</span><span class="t"><h3>${esc(p.n)}${fav.includes(p.i)?' <span class="fav" role="img" aria-label="즐겨찾기">'+ui("star",16,"fill")+'</span>':""}</h3><span class="m">${esc(p.ex?p.rn.replace(/^서울 /,''):p.a.split(" ")[0])}${ar(p)}${p.fc!=null?` · <b class="fc">음식점 ${p.fc}곳</b>`:""}</span><span class="desc">${esc(p.d)}</span><span class="ics">${Object.keys(p.f).map(k=>`<i>${ic(k,18)}${F[k]}</i>`).join("")||'<i class="walk">산책로</i>'}</span></span></button>`).join("")||'<div class="empty"><p>조건에 맞는 공원이 없어요. 필터를 줄여 보세요.</p><button class="btn" id="reset">검색과 필터 지우기</button></div>';
}
// 위성사진: 그림을 먼저 깔고, 움직이지 않는 작은 카카오 지도가 다 그려지면 그 위에 덮음.
// 지도를 못 불러와도 그림이 남아서 빈칸이 생기지 않음. 많이 만들면 무거워서 최근 것만 남김.
const sats=[];
function sat(th,p){
  if(!p.ll)return;
  let m=sats.find(m=>m.p===p&&m.c===th.className);
  if(m)sats.splice(sats.indexOf(m),1);
  else{
    const el=document.createElement("div");el.className="sat";el.inert=true;th.append(el);
    const level=p.m?Math.min(6,Math.max(3,3+Math.round(Math.log2(Math.sqrt(p.m)/150)))):5;
    try{
      const map=new kakao.maps.Map(el,{center:p.ll,level,mapTypeId:kakao.maps.MapTypeId.SKYVIEW,draggable:false,scrollwheel:false,disableDoubleClick:true,disableDoubleClickZoom:true,keyboardShortcuts:false});
      kakao.maps.event.addListener(map,"tilesloaded",()=>el.classList.add("on"));
      m={p,c:th.className,el,map};
    }catch(e){el.remove();return}
  }
  if(m.el.parentNode!==th)th.append(m.el);
  sats.push(m);
  if(sats.length>16)sats.splice(sats.findIndex(m=>!m.el.closest("#sky")),1)[0].el.remove();
}
// 카드가 보일 때 위성사진과 주변 음식점 수를 불러옴
function kCard(p){
  if(!K||!p.ll)return;
  const th=document.getElementById("th"+p.i);
  if(th&&!p.img)sat(th,p);
  if(p.fc==null&&!p.fcBusy){p.fcBusy=1;new kakao.maps.services.Places().categorySearch("FD6",(r,st,pg)=>{p.fc=st===kakao.maps.services.Status.OK?pg.totalCount:0;const m=document.querySelector("#c"+p.i+" .m");if(m&&!m.querySelector(".fc"))m.insertAdjacentHTML("beforeend",` · <b class="fc">음식점 ${p.fc}곳</b>`)},{location:p.ll,radius:500})}
}
function chips(){$("#chips").innerHTML=Object.keys(F).filter(k=>P.some(p=>p.f[k])).map(k=>`<button data-k="${k}" aria-pressed="${on.has(k)}">${ic(k)}${F[k]}</button>`).join("")}
function all(){drawMap();drawCards()}
function focusPark(i,scroll){sel=i;drawMap();if(K&&scroll!==null&&P[i].ll)kPan(P[i]);document.querySelectorAll(".pc").forEach(c=>c.classList.toggle("sel",+c.dataset.i===i));if(scroll)document.getElementById("c"+i)?.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}

const nav=(site,q)=>site=="n"?"https://map.naver.com/p/search/"+encodeURIComponent(q):"https://map.kakao.com/link/search/"+encodeURIComponent(q);
function openP(i){
  const p=P[i],same=open_===i;open_=i;focusPark(i,false);
  const mine=memos[i]||[];
  $("#pane").innerHTML=`<div class="hero"><div class="sky${K&&!p.img?" at":""}" id="sky">${pic(p,640,320)}</div><button class="x" id="cl" aria-label="닫기">${ui("x",22)}</button></div>
  <div class="body">
  <h2 id="pt">${esc(p.n)}</h2>
  <div class="meta">${p.ex?esc(p.a):esc(p.rn)+" "+esc(p.a)}${p.m?" · "+p.m.toLocaleString()+"㎡":""}${p.tel?" · 문의 "+esc(p.tel):""}</div>
  <p class="lead">${esc(p.d)}</p>
  <div class="row acts"><a class="btn pri" href="${nav("n",city(p)+p.n)}" target="_blank" rel="noopener">네이버지도 길찾기</a><a class="btn" href="${nav("k",city(p)+p.n)}" target="_blank" rel="noopener">카카오맵</a><button class="btn" id="addc">${addB(p.n)}</button><button class="btn" id="fv">${favB(i)}</button></div>
  <div class="row pinfo" id="pinfo"></div>
  <h4>공원 시설</h4>
  ${Object.keys(p.f).length?`<div class="fac">${Object.entries(p.f).map(([k,v])=>`<div>${ic(k,28)}<span>${F[k]}</span><b>${v}곳</b></div>`).join("")}</div>`:'<p class="meta">시청 자료에 등록된 편의시설이 없어요. 산책로 위주의 공원이에요.</p>'}
  ${more(p)}
  <h4>주변 맛집</h4>
  <div class="foodbox">${K?`<p class="gnote">${GKEY?`구글 평점 ${MINR}.0 이상, 리뷰 ${MINN}개 이상인 곳만 보여요.`:""}</p><div class="tabs"><button class="btn food" data-cat="FD6">음식점</button><button class="btn" data-cat="CE7">카페</button></div><ol id="near"><li class="meta">주변 가게를 찾는 중…</li></ol>`:`<p>지도앱에서 지금 영업 중인 주변 맛집을 바로 찾아 줘요.</p>`}
  <div class="row" style="margin-top:0"><a class="btn food" href="${nav("n",city(p)+p.n+" 맛집")}" target="_blank" rel="noopener">네이버 맛집</a><a class="btn" href="${nav("k",city(p)+p.n+" 맛집")}" target="_blank" rel="noopener">카카오 맛집</a><a class="btn" href="${nav("n",city(p)+p.n+" 카페")}" target="_blank" rel="noopener">주변 카페</a></div>
  <form class="memo" id="mf"><input id="mi" maxlength="60" placeholder="내가 가 본 맛집 메모" aria-label="맛집 메모"><button class="btn food">추가</button></form>
  <ul id="mine">${mine.map((m,j)=>`<li><span>${esc(m)}</span><button data-j="${j}">지우기</button></li>`).join("")}</ul></div>
  <p class="src">시설 정보: <a href="https://www.goyang.go.kr/www/www03/www03_9/www03_9_3.jsp" target="_blank" rel="noopener">고양시청 근린공원현황</a>. 그림은 시설을 바탕으로 그린 일러스트예요. 메모와 즐겨찾기는 이 기기에만 저장돼요.</p></div>`;
  showSheet(same);if(K){near(p,"FD6");placeInfo(p);if(!p.img)sat($("#sky"),p)}
}
// 시트 열고 닫기: 뒤 화면은 잠그고, 닫으면 눌렀던 곳으로 초점을 돌려줌
let back=null;
const lock=v=>document.querySelectorAll("header,main").forEach(e=>e.inert=v);
function showSheet(keep){
  const s=$("#sheet"),pn=$("#pane");
  if(!s.classList.contains("on"))back=document.activeElement;
  pn.style.transform="";pn.insertAdjacentHTML("afterbegin",'<div class="grab" aria-hidden="true"></div>');
  if(!keep)pn.scrollTop=0;
  s.classList.add("on");s.setAttribute("aria-hidden","false");lock(true);
  $("#cl").focus({preventScroll:true});
}
let closeP=function(){$("#sheet").classList.remove("on");$("#sheet").setAttribute("aria-hidden","true");$("#pane").style.transform="";lock(false);open_=null;if(cur)return drawMap();drawCards();focusPark(sel,false)}


// ───── 카카오맵 (config.js에 키가 있을 때) ─────
let K=null;
const KEY=(window.CONFIG||{}).KAKAO_KEY||"";
function kDraw(){
  const vis=new Set(P.filter(match).map(p=>p.i));
  for(const p of P){if(!p.ov)continue;const el=p.ov.getContent();el.style.display=vis.has(p.i)?"":"none";el.classList.toggle("sel",sel===p.i)}
  kLab(vis);
}
// 이미 화면 안에 보이는 공원이면 지도를 움직이지 않음
function kPan(p){
  const{x,y}=K.map.getProjection().containerPointFromCoords(p.ll),b=$("#kmap"),m=60;
  if(x<m||y<m||x>b.clientWidth-m||y>b.clientHeight-m)K.map.panTo(p.ll);
}
// 큰 공원부터 자리를 잡고, 겹치는 공원은 점으로, 겹치는 이름은 숨김. 확대하면 차례로 나타남
function kLab(vis=new Set(P.filter(match).map(p=>p.i))){
  const pj=K.map.getProjection(),z=parseFloat($("#kmap").style.getPropertyValue("--z"))||1,W=$("#kmap").clientWidth,trees=[],labs=[];
  const hit=(a,l)=>l.some(b=>a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]);
  for(const p of P.filter(p=>p.ov&&vis.has(p.i)).sort((a,b)=>(b.i===sel)-(a.i===sel)||(b.m||150000)-(a.m||150000))){
    const{x,y}=pj.containerPointFromCoords(p.ll),s=Math.max(9,p.pin*z),me=sel===p.i,el=p.ov.getContent();
    const t=[x-s*.4,y-s*.4,x+s*.4,y+s*.4],w=short(p).length*6.5+10,l=[x-w,y+s/2+1,x+w,y+s/2+22];
    const tree=me||!hit(t,trees),lab=tree&&(me||l[0]>0&&l[2]<W&&!hit(l,labs)&&!hit(l,trees)&&!hit(t,labs));
    if(tree)trees.push(t);if(lab)labs.push(l);
    el.classList.toggle("dot",!tree);el.classList.toggle("lab",lab);
    p.ov.setZIndex(me?4:lab?3:tree?2:1);
  }
}
function kPin(p){
  // 크기가 0인 상자를 좌표에 두고 그 안에 핀을 세워서, 핀 크기가 바뀌어도 위치가 어긋나지 않음
  const w=document.createElement("div"),el=document.createElement("button");w.className="kw";el.className="kpin";el.type="button";el.setAttribute("aria-label",p.n);
  p.pin=16+Math.sqrt(Math.min(p.m||150000,150000))/16;w.style.setProperty("--b",p.pin.toFixed(1));
  el.innerHTML=`<span>${esc(short(p))}</span>`;
  el.addEventListener("click",()=>{sel===p.i?openP(p.i):focusPark(p.i,true)});
  w.append(el);return w;
}
const geoCache=store.get("ilsan-geo2",{});
function locate(p,geo){
  return new Promise(res=>{
    // 카카오 검색이 답하지 않아도 6초 뒤에는 대략 위치로 표시
    let end=0;const tm=setTimeout(()=>done(p.la,p.lo),6000);
    const done=(la,lo)=>{if(end)return;end=1;clearTimeout(tm);p.la=la;p.lo=lo;p.ll=new kakao.maps.LatLng(la,lo);res()};
    if(p.ex)return done(p.la,p.lo);
    if(geoCache[p.n])return done(...geoCache[p.n]);
    const ad=p.ra+p.a.replace(/ 외.*| 일원.*| ·.*| \(.*/,"");
    const ok=(y,x)=>{geoCache[p.n]=[+y,+x];store.set("ilsan-geo2",geoCache);done(+y,+x)};
    const byAddr=()=>geo.addressSearch(ad,(r,st)=>{st===kakao.maps.services.Status.OK&&r[0]?ok(r[0].y,r[0].x):done(p.la,p.lo)});
    // 지번이 없는 공원은 장소 이름으로 찾음
    if(p.kw&&!/\d/.test(p.a))new kakao.maps.services.Places().keywordSearch(p.kw+p.n,(r,st)=>{const x=st===kakao.maps.services.Status.OK&&(r.find(v=>/공원|관광|명소|체육/.test(v.category_name||"")&&v.place_name.replace(/\s/g,"").includes(p.n.replace(/\s/g,"").replace(/공원$/,"")))||r[0]);x&&dist(p.la,p.lo,+x.y,+x.x)<8000?ok(x.y,x.x):byAddr()});
    else byAddr();
  });
}
function placeInfo(p){
  const box=$("#pinfo");if(!box)return;
  new kakao.maps.services.Places().keywordSearch(p.n,(r,st)=>{
    if(open_!==p.i)return;
    const x=st===kakao.maps.services.Status.OK&&(r.find(v=>v.place_name.replace(/\s/g,"").includes(p.n.replace(/\s/g,"")))||r[0]);
    if(!x){box.innerHTML="";return}
    box.innerHTML=`<a class="btn" href="${esc(x.place_url)}" target="_blank" rel="noopener">카카오맵에서 사진·리뷰 보기</a>${x.phone?`<span class="meta">문의 ${esc(x.phone)}</span>`:""}${x.road_address_name?`<span class="meta">${esc(x.road_address_name)}</span>`:""}`;
  },{location:p.ll,radius:2000,sort:kakao.maps.services.SortBy.DISTANCE});
}
let nearMk=[];
// 주변 가게: 구글 키가 있으면 구글 평점 4.0 이상만, 없으면 카카오 거리순
const GKEY=(window.CONFIG||{}).GOOGLE_KEY||"",MINR=4,MINN=10;
let gReady=null;
function gLoad(){
  if(!GKEY)return Promise.reject();
  return gReady??=new Promise((ok,no)=>{window.__gok=ok;const sc=document.createElement("script");sc.src="https://maps.googleapis.com/maps/api/js?key="+encodeURIComponent(GKEY)+"&v=weekly&loading=async&libraries=places&language=ko&region=KR&callback=__gok";sc.onerror=no;document.head.append(sc)});
}
const dist=(a,b,c,d)=>Math.round(6371000*2*Math.asin(Math.sqrt(Math.sin((c-a)*Math.PI/360)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin((d-b)*Math.PI/360)**2)));
function showNear(p,list,google){
  const ol=$("#near");if(!ol||open_!==p.i)return;
  nearMk.forEach(m=>m.setMap(null));nearMk=[];
  if(!list.length){ol.innerHTML=`<li class="meta">${google?`반경 800m 안에 평점 ${MINR}.0 이상 가게가 없어요.`:"반경 800m 안에서 찾지 못했어요."} 아래 버튼으로 넓게 찾아보세요.</li>`;return}
  ol.innerHTML=list.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.name)}</b><span>${x.r?`<em class="star">★ ${x.r.toFixed(1)}</em> (${x.n.toLocaleString()}) · `:""}${esc(x.cat||"")}${x.cat?" · ":""}${x.d}m</span></a></li>`).join("")+(google?'<li class="gattr">평점: Google 지도</li>':"");
  if(K)list.forEach(x=>{const m=new kakao.maps.CustomOverlay({position:new kakao.maps.LatLng(x.la,x.lo),content:`<div class="kfood" title="${esc(x.name)}"></div>`,yAnchor:.5});m.setMap(K.map);nearMk.push(m)});
}
function near(p,cat){
  const ol=$("#near");if(!ol)return;ol.innerHTML='<li class="meta">주변 가게를 찾는 중…</li>';
  if(GKEY){
    const ck="gnear:"+p.n+":"+cat,c=store.get(ck,null);
    if(c&&Date.now()-c.t<86400000)return showNear(p,c.l,true);
    gLoad().then(async()=>{
      const{Place,SearchNearbyRankPreference}=await google.maps.importLibrary("places");
      const{places}=await Place.searchNearby({fields:["displayName","rating","userRatingCount","location","googleMapsURI","primaryTypeDisplayName"],locationRestriction:{center:{lat:p.la,lng:p.lo},radius:800},includedPrimaryTypes:cat=="FD6"?["restaurant"]:["cafe"],maxResultCount:20,rankPreference:SearchNearbyRankPreference.POPULARITY,language:"ko",region:"kr"});
      const l=(places||[]).filter(x=>(x.rating||0)>=MINR&&(x.userRatingCount||0)>=MINN).map(x=>({name:x.displayName,r:x.rating,n:x.userRatingCount,cat:x.primaryTypeDisplayName||"",url:x.googleMapsURI,la:x.location.lat(),lo:x.location.lng(),d:dist(p.la,p.lo,x.location.lat(),x.location.lng())})).sort((a,b)=>b.r-a.r||b.n-a.n).slice(0,12);
      store.set(ck,{t:Date.now(),l});showNear(p,l,true);
    }).catch(()=>kNear(p,cat));
    return;
  }
  kNear(p,cat);
}
function kNear(p,cat){
  if(!K)return;
  new kakao.maps.services.Places().categorySearch(cat,(r,st)=>{
    const l=st===kakao.maps.services.Status.OK?r.slice(0,12).map(x=>({name:x.place_name,cat:(x.category_name||"").split(" > ").slice(-1)[0],url:x.place_url,la:+x.y,lo:+x.x,d:+x.distance})):[];
    showNear(p,l,false);
  },{location:p.ll,radius:800,sort:kakao.maps.services.SortBy.DISTANCE});
}
function kInit(){
  $("#map").style.display="none";
  const box=document.createElement("div");box.id="kmap";$("#mw").prepend(box);
  const map=new kakao.maps.Map(box,{center:new kakao.maps.LatLng(...B.center),level:6,mapTypeId:kakao.maps.MapTypeId.HYBRID});
  K={map};
  const tg=document.createElement("div");tg.className="mtype";tg.innerHTML='<button data-t="HYBRID" aria-pressed="true">위성</button><button data-t="ROADMAP" aria-pressed="false">일반</button>';
  tg.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;map.setMapTypeId(kakao.maps.MapTypeId[b.dataset.t]);tg.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
  $("#mw").append(tg);
  const zs=()=>box.style.setProperty("--z",Math.min(2.2,Math.max(.55,1.35**(5-map.getLevel()))).toFixed(2));zs();
  kakao.maps.event.addListener(map,"zoom_changed",()=>{zs();kLab()});kakao.maps.event.addListener(map,"idle",()=>kLab());
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{const c=map.getCenter();map.relayout();map.setCenter(c);sats.forEach(m=>{m.map.relayout();m.map.setCenter(m.p.ll)})},150)});
  $(".legend").textContent="원 크기는 공원 넓이";
  const geo=new kakao.maps.services.Geocoder();
  Promise.all(P.map(p=>locate(p,geo))).then(()=>{
    for(const p of P){p.ov=new kakao.maps.CustomOverlay({position:p.ll,content:kPin(p),xAnchor:0,yAnchor:0,clickable:true});p.ov.setMap(map)}
    kDraw();drawCards();fit();
  });
}
const _close=closeP;closeP=function(){nearMk.forEach(m=>m.setMap(null));nearMk=[];_close();
  const t=back&&back.isConnected?back:back&&document.getElementById(back.id);back=null;t?.focus({preventScroll:true})};
// 손잡이를 아래로 끌거나 튕기면 닫힘
{let g=null;const pn=$("#pane");
pn.addEventListener("pointerdown",e=>{if(g||!e.target.closest(".grab"))return;g={id:e.pointerId,y:e.clientY,t:e.timeStamp,d:0};pn.setPointerCapture(e.pointerId);pn.style.transition="none"});
pn.addEventListener("pointermove",e=>{if(g?.id!==e.pointerId)return;const d=e.clientY-g.y;g.d=d;pn.style.transform=`translateY(${d>0?d:-Math.sqrt(-d)}px)`});
const end=e=>{if(g?.id!==e.pointerId)return;const{d,t}=g,v=d/Math.max(1,e.timeStamp-t);g=null;pn.style.transition="";if(e.type=="pointerup"&&(d>120||d>12&&v>.11))closeP();else pn.style.transform=""};
pn.addEventListener("pointerup",end);pn.addEventListener("pointercancel",end)}


// ───── 코스 ─────
const MODE={walk:{t:"걷기",v:4.5,k:"walk"},bike:{t:"자전거",v:15,k:"bicycle"}};
const byName=n=>P.find(p=>p.n===n);
const CS=RG.flatMap(([,r])=>r.courses||[]).map(c=>({...c,ps:c.p.map(byName).filter(Boolean)}));
let myc=store.get(NS+"-course",[]),mym=store.get(NS+"-cmode","walk"),cur=null,cLine=[];
const legs=ps=>ps.slice(1).map((p,j)=>Math.round(dist(ps[j].la,ps[j].lo,p.la,p.lo)*1.3));
const km=m=>m>=1000?(m/1000).toFixed(1)+"km":m+"m";
const mins=(m,md)=>{const t=Math.round(m/1000/MODE[md].v*60);return t>=60?Math.floor(t/60)+"시간 "+(t%60?t%60+"분":""):t+"분"};
const kRoute=(ps,md)=>"https://map.kakao.com/link/by/"+MODE[md].k+"/"+ps.map(p=>encodeURIComponent(p.n)+","+p.la+","+p.lo).join("/");
function myCourse(){return{n:"내 코스",m:mym,d:"",ps:myc.map(byName).filter(Boolean),mine:1}}
function drawCourse(c){
  cur=c;cLine.forEach(o=>o.setMap(null));cLine=[];
  $("#cchip")?.remove();
  if(c&&c.ps.length){
    const ch=document.createElement("button");ch.id="cchip";ch.className="cchip";ch.innerHTML=`${esc(c.n)} · ${c.ps.length}곳 ${ui("x",16)}`;ch.setAttribute("aria-label","코스 지우기: "+c.n);ch.onclick=()=>drawCourse(null);$("#mw").append(ch);
    if(K){const path=c.ps.map(p=>p.ll||new kakao.maps.LatLng(p.la,p.lo));
      if(path.length>1){const l=new kakao.maps.Polyline({path,strokeWeight:6,strokeColor:"#e8572a",strokeOpacity:.95,strokeStyle:"shortdash"});l.setMap(K.map);cLine.push(l)}
      c.ps.forEach((p,j)=>{const o=new kakao.maps.CustomOverlay({position:path[j],content:`<div class="cnum">${j+1}</div>`,yAnchor:.5,zIndex:5});o.setMap(K.map);cLine.push(o)});
      const b=new kakao.maps.LatLngBounds();path.forEach(x=>b.extend(x));K.map.setBounds(b,60,60,60,60);}
    else{const xs=c.ps.map(p=>X(p.lo)),ys=c.ps.map(p=>Y(p.la)),pd=60;const r=map.getBoundingClientRect(),a=r.height/r.width;let w=Math.max(...xs)-Math.min(...xs)+pd*2,h=Math.max(...ys)-Math.min(...ys)+pd*2;if(h/w>a)w=h/a;else h=w*a;vb={x:(Math.max(...xs)+Math.min(...xs))/2-w/2,y:(Math.max(...ys)+Math.min(...ys))/2-h/2,w,h}}
  }
  drawMap();
}
function sheet(html){$("#pane").innerHTML=html;open_=-1;showSheet()}
function courseList(){
  const mc=myCourse();
  const card=(c,k)=>{const L=legs(c.ps),T=L.reduce((a,b)=>a+b,0);return `<button class="ccard" data-c="${k}"><span class="cm ${c.m}">${MODE[c.m].t}</span><b>${esc(c.n)}</b><span class="meta">${c.ps.length}곳 · 약 ${km(T)} · ${mins(T,c.m)}</span>${c.d?`<span class="cd">${esc(c.d)}</span>`:""}<span class="cst">${c.ps.map(p=>esc(p.n)).join(" → ")}</span></button>`};
  sheet(`<div class="body"><div class="shead"><h2 class="st2" id="pt">공원 코스</h2><button class="x2" id="cl" aria-label="닫기">${ui("x",22)}</button></div>
  <h4>내 코스</h4>${mc.ps.length?card(mc,"my"):`<p class="meta">공원을 눌러 <b>코스에 담기</b>로 가고 싶은 공원을 모아 보세요. 담은 순서를 가까운 순으로 정리하고 거리와 시간을 계산해 드려요.</p>`}
  <h4>추천 코스</h4><div class="clist">${CS.filter(c=>c.ps.length>1).map((c,k)=>card(c,k)).join("")||'<p class="meta">이 지역 추천 코스는 아직 없어요.</p>'}</div>
  <p class="src">거리와 시간은 공원 사이 직선거리에 1.3을 곱한 대략값이에요. 정확한 길은 카카오맵 길찾기로 확인하세요.</p></div>`);
}
function courseView(c){
  drawCourse(c);const L=legs(c.ps),T=L.reduce((a,b)=>a+b,0);
  sheet(`<div class="body"><div class="shead"><button class="btn" id="cback">${ui("back",18)}코스 목록</button><button class="x2" id="cl" aria-label="닫기">${ui("x",22)}</button></div>
  <h2 class="st2" id="pt">${esc(c.n)}</h2><p class="meta">${MODE[c.m].t} · ${c.ps.length}곳 · 약 ${km(T)} · ${mins(T,c.m)}</p>${c.d?`<p>${esc(c.d)}</p>`:""}
  ${c.mine?`<div class="row"><button class="btn ${mym=="walk"?"pri":""}" data-mode="walk">걷기</button><button class="btn ${mym=="bike"?"pri":""}" data-mode="bike">자전거</button><button class="btn" id="csort">가까운 순으로 정리</button><button class="btn" id="cclear">모두 비우기</button></div>`:""}
  <ol class="steps">${c.ps.map((p,j)=>`<li><span class="sn">${j+1}</span><span class="sb"><button class="slink" data-open="${p.i}">${esc(p.n)}</button><span class="meta">${esc(p.ex?p.rn.replace(/^서울 /,""):p.a.split(" ")[0])}${Object.keys(p.f).length?" · "+Object.keys(p.f).map(k=>F[k]).join(", "):""}</span>${c.mine?`<span class="sx"><button data-up="${j}" aria-label="위로" ${j?"":"disabled"}>${ui("up",18)}</button><button data-rm="${j}" aria-label="빼기">빼기</button></span>`:""}</span></li>${j<L.length?`<li class="leg">약 ${km(L[j])} · ${mins(L[j],c.m)} <a href="${kRoute([p,c.ps[j+1]],c.m)}" target="_blank" rel="noopener">길찾기</a></li>`:""}`).join("")}</ol>
  ${c.ps.length>1?`<div class="row"><a class="btn pri" href="${kRoute(c.ps.slice(0,6),c.m)}" target="_blank" rel="noopener">카카오맵으로 전체 길찾기</a></div>${c.ps.length>6?'<p class="meta">카카오맵 길찾기는 6곳까지만 한 번에 열려요. 나머지는 구간별 길찾기를 눌러 주세요.</p>':""}`:""}</div>`);
}
function saveMy(){store.set(NS+"-course",myc);store.set(NS+"-cmode",mym)}
$("#pane").addEventListener("click",e=>{
  const t=e.target.closest("button,[data-open]");if(!t)return;
  if(t.dataset.c!=null){courseView(t.dataset.c=="my"?myCourse():CS.filter(c=>c.ps.length>1)[+t.dataset.c]);return}
  if(t.id=="cback")return courseList();
  if(t.dataset.open!=null)return openP(+t.dataset.open);
  if(t.id=="addc"){const n=P[open_].n;myc=myc.includes(n)?myc.filter(x=>x!==n):[...myc,n];saveMy();t.innerHTML=addB(n);if(cur?.mine)drawCourse(myCourse());return}
  if(t.dataset.mode){mym=t.dataset.mode;saveMy();return courseView(myCourse())}
  if(t.id=="csort"){const ps=myCourse().ps;if(ps.length>2){const o=[ps.shift()];while(ps.length){const l=o[o.length-1];ps.sort((a,b)=>dist(l.la,l.lo,a.la,a.lo)-dist(l.la,l.lo,b.la,b.lo));o.push(ps.shift())}myc=o.map(p=>p.n);saveMy()}return courseView(myCourse())}
  if(t.id=="cclear"){myc=[];saveMy();drawCourse(null);return courseList()}
  if(t.dataset.rm!=null){myc.splice(+t.dataset.rm,1);saveMy();return myc.length?courseView(myCourse()):(drawCourse(null),courseList())}
  if(t.dataset.up!=null){const j=+t.dataset.up;[myc[j-1],myc[j]]=[myc[j],myc[j-1]];saveMy();return courseView(myCourse())}
});
{const b=document.createElement("button");b.className="cbtn";b.id="cbtn";b.innerHTML=ui("route",20)+"코스";b.onclick=courseList;$("#mw").append(b)}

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
const kz=d=>K.map.setLevel(K.map.getLevel()+d,{animate:true});
$("#zi").onclick=()=>K?kz(-1):zoom(1/1.4);$("#zo").onclick=()=>K?kz(1):zoom(1.4);$("#zr").onclick=()=>fit();

$("#q").addEventListener("input",all);
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=b.dataset.k;on.has(k)?on.delete(k):on.add(k);chips();all()});
$("#cards").addEventListener("click",e=>{if(e.target.closest("#reset")){$("#q").value="";on.clear();rsel="all";regions();chips();all();fit();$("#q").focus();return}const b=e.target.closest(".pc");if(b)openP(+b.dataset.i)});
$("#dim").addEventListener("click",closeP);
addEventListener("keydown",e=>{if(e.key=="Escape"&&open_!==null)closeP()});
$("#pane").addEventListener("click",e=>{
  if(e.target.closest("#cl"))closeP();
  const t=e.target.closest("button[data-cat]");if(t){document.querySelectorAll("[data-cat]").forEach(b=>b.classList.toggle("food",b===t));near(P[open_],t.dataset.cat)}
  const fb=e.target.closest("#fv");if(fb){fav=fav.includes(open_)?fav.filter(x=>x!==open_):[...fav,open_];store.set(NS+"-fav",fav);fb.innerHTML=favB(open_)}
  const d=e.target.closest("button[data-j]");if(d){memos[open_].splice(+d.dataset.j,1);store.set(NS+"-memo",memos);openP(open_)}});
$("#pane").addEventListener("submit",e=>{e.preventDefault();const v=$("#mi").value.trim();if(!v)return;(memos[open_]=memos[open_]||[]).push(v);store.set(NS+"-memo",memos);openP(open_);$("#mi").focus()});
// 카드를 넘기면 지도 핀도 같이 표시
const io=new IntersectionObserver(es=>{for(const e of es){const c=e.target;c.seen=e.isIntersecting;if(c.seen)setTimeout(()=>{if(c.seen&&c.isConnected)kCard(P[+c.dataset.i])},180);if(e.isIntersecting&&e.intersectionRatio>.7&&innerWidth<900)focusPark(+e.target.dataset.i,false)}},{root:$("#cards"),threshold:[0,.7]});
const mo=new MutationObserver(()=>{io.disconnect();document.querySelectorAll(".pc").forEach(c=>io.observe(c))});mo.observe($("#cards"),{childList:true});
// 화면 비율에 맞춰 처음 보이는 범위
const fit=()=>{const v=P.filter(match),xs=v.map(p=>X(p.lo)),ys=v.map(p=>Y(p.la));if(v.length){const pd=50;Object.assign(home,{x:Math.min(...xs)-pd,y:Math.min(...ys)-pd,w:Math.max(...xs)-Math.min(...xs)+pd*2,h:Math.max(...ys)-Math.min(...ys)+pd*2})}
  if(K&&v.length){const b=new kakao.maps.LatLngBounds();v.forEach(p=>p.ll&&b.extend(p.ll));if(!b.isEmpty())K.map.setBounds(b,28,28,28,28)}
  const r=map.getBoundingClientRect();if(!r.width)return;const a=r.height/r.width,cx=home.x+home.w/2,cy=home.y+home.h/2;let w=home.w,h=w*a;if(h<home.h){h=home.h;w=h/a}vb={x:cx-w/2,y:cy-h/2,w,h};drawMap()};
function regions(){$("#rg").hidden=RG.length<2;$("#rg").innerHTML=[["all","전체"],...RG.map(([k,r])=>[k,r.short||r.name])].map(([k,n])=>`<button data-r="${k}" aria-pressed="${rsel==k}">${esc(n)} <small>${P.filter(p=>k=="all"||p.rk==k).length}</small></button>`).join("")}
$("#rg").addEventListener("wheel",e=>{const r=e.currentTarget;if(r.scrollWidth>r.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){r.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$("#rg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;rsel=b.dataset.r;$("#rg").classList.remove("open");regions();all();fit()});
// 컴퓨터에서 구가 많으면 두 줄만 보이고 버튼으로 모두 펼침
if(RG.length>9){const b=document.createElement("button");b.className="rgm";const t=()=>{const o=$("#rg").classList.contains("open");b.textContent=o?"접기":`${RG.length}개 지역 모두 보기`;b.setAttribute("aria-expanded",o)};b.onclick=()=>{$("#rg").classList.toggle("open");t()};$("#rg").addEventListener("click",()=>setTimeout(()=>{t();const g=$("#rg"),s=g.querySelector("[aria-pressed=true]");if(s)g.scrollTop=s.offsetTop-g.offsetTop-10},0));$("#rg").after(b);t()}
regions();
// 머리말 그림: 실제 시 경계와 공원 위치
// 브라우저가 예전 index.html을 기억하고 있으면 자리가 없을 수 있어서, 있을 때만 그림
if($("#outline")){const o=$("#outline"),D=[...GEO.d,...RG.flatMap(([,r])=>r.geoAdd||[])].filter(d=>d[1]);
o.innerHTML=D.map(d=>`<path d="${d[2]}"/>`).join("");
const b=o.getBBox(),u=b.width/100;o.setAttribute("viewBox",[b.x-2*u,b.y-2*u,b.width+4*u,b.height+4*u].join(" "));o.setAttribute("preserveAspectRatio","xMaxYMid meet");
o.innerHTML+=P.filter(p=>p.la).map(p=>`<circle cx="${X(p.lo)}" cy="${Y(p.la)}" r="${u*(.7+Math.sqrt(Math.min(p.m||9e4,3e5))/400)}"/>`).join("")}
chips();all();fit();
function kFail(m){const d=document.createElement("div");d.className="kfail";d.innerHTML=`<b>카카오맵을 불러오지 못해 그림 지도로 보여 드려요.</b><details><summary>자세히</summary>${esc(m)}</details>`;$("#mw").append(d)}
if(KEY){const sc=document.createElement("script");sc.src="https://dapi.kakao.com/v2/maps/sdk.js?autoload=false&libraries=services&appkey="+encodeURIComponent(KEY);sc.onload=()=>{try{kakao.maps.load(()=>{try{kInit();all()}catch(e){kFail("카카오맵을 여는 중 오류: "+e.message)}})}catch(e){kFail("카카오맵을 여는 중 오류: "+e.message)}};sc.onerror=()=>kFail("카카오맵 서버가 키를 거절했어요. 카카오 개발자 사이트에서 카카오맵 사용 설정(ON)과 JavaScript SDK 도메인(https://dwho0303.github.io)을 확인해 주세요.");document.head.append(sc)}
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});

// 360도 사진 보기
const ROOT=new URL(".",[...document.scripts].find(s=>/app\.js/.test(s.src)).src).href;
const PV=p=>(window.PANO||{})[p.n]||[];
let pnL;const pnLoad=()=>pnL||(pnL=new Promise((ok,no)=>{const l=document.createElement("link");l.rel="stylesheet";l.href=ROOT+"lib/pannellum.css";document.head.append(l);const s=document.createElement("script");s.src=ROOT+"lib/pannellum.js";s.onload=ok;s.onerror=no;document.head.append(s)}));
let pv=null;
function panoOpen(p,k=0){
  const L=PV(p);if(!L.length)return;
  let o=$("#pv");if(!o){o=document.createElement("div");o.id="pv";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");document.body.append(o)}
  o.innerHTML=`<div id="pvv"></div><div class="pvh"><b>${esc(p.n)}</b>${L[k][1]?`<span>${esc(L[k][1])}</span>`:""}<button class="x" id="pvx" aria-label="360도 사진 닫기">${ui("x",22)}</button></div>${L.length>1?`<div class="pvt">${L.map((x,j)=>`<button data-pk="${j}" class="${j==k?"on":""}">${esc(x[1]||j+1+"번")}</button>`).join("")}</div>`:""}<p class="pvm">손가락이나 마우스로 끌어서 둘러보세요</p>`;
  o.hidden=false;document.body.style.overflow="hidden";
  o.onclick=e=>{if(e.target.closest("#pvx"))return panoClose();const b=e.target.closest("[data-pk]");if(b)panoOpen(p,+b.dataset.pk)};
  pnLoad().then(()=>{pv?.destroy?.();pv=pannellum.viewer("pvv",{type:"equirectangular",panorama:new URL(L[k][0],ROOT).href,autoLoad:true,autoRotate:-2,showFullscreenCtrl:true,compass:false,hfov:100,strings:{loadingLabel:"불러오는 중...",genericWebGLError:"이 기기에서는 360도 사진을 열 수 없어요.",fileAccessError:"사진을 불러오지 못했어요."}})}).catch(()=>{$("#pvv").innerHTML='<p class="pvm">360도 보기 도구를 불러오지 못했어요.</p>'});
  $("#pvx").focus();
}
function panoClose(){pv?.destroy?.();pv=null;const o=$("#pv");if(o){o.hidden=true;o.innerHTML=""}document.body.style.overflow=""}
addEventListener("keydown",e=>{if(e.key=="Escape"&&$("#pv")&&!$("#pv").hidden){e.stopImmediatePropagation();panoClose()}},true);
{const _o=openP;openP=function(i){_o(i);const p=P[i],L=PV(p);if(L.length)$("#pane .hero").insertAdjacentHTML("beforeend",`<button class="pano" id="pano">360° 둘러보기${L.length>1?" · "+L.length+"장":""}</button>`)}}
$("#pane").addEventListener("click",e=>{if(e.target.closest("#pano")&&open_>=0)panoOpen(P[open_])});
{const _d=drawCards;drawCards=function(...a){const r=_d(...a);document.querySelectorAll(".pc").forEach(c=>{if(PV(P[+c.dataset.i]).length&&!c.querySelector(".p360"))c.insertAdjacentHTML("afterbegin",'<span class="p360">360°</span>')});return r};drawCards()}
}
