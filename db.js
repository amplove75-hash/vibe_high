/* Firebase 연결과 공용 도우미 */
const V='https://www.gstatic.com/firebasejs/12.6.0/';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const DB={off:0,
 async init(name){
  const[a,d,u]=await Promise.all(['app','database','auth'].map(x=>import(`${V}firebase-${x}.js`)));
  this.d=d;this.u=u;const app=a.initializeApp(window.FB_CONFIG,name);this.db=d.getDatabase(app);this.auth=u.getAuth(app);
  if(window.FB_EMU){d.connectDatabaseEmulator(this.db,'127.0.0.1',9000);u.connectAuthEmulator(this.auth,'http://127.0.0.1:9099',{disableWarnings:true})}
  d.onValue(this.ref('.info/serverTimeOffset'),s=>this.off=s.val()||0);
  d.onValue(this.ref('.info/connected'),s=>{const c=$('#net');if(c)c.textContent=s.val()?'연결됨':'다시 연결하는 중'});
  await this.auth.authStateReady()},
 now(){return Date.now()+this.off},
 ref(p){return this.d.ref(this.db,p)},
 async get(p){return(await this.d.get(this.ref(p))).val()},
 on(p,f){return this.d.onValue(this.ref(p),s=>f(s.val()),e=>{console.warn(p,e.code)})},
 async set(p,v){try{await this.d.set(this.ref(p),v);return true}catch(e){this.fail(e);return false}},
 async up(p,v){try{await this.d.update(this.ref(p),v);return true}catch(e){this.fail(e);return false}},
 fail(e){console.warn(e);toast(/permission/i.test(e.message)?'저장 권한이 없어요. 데이터베이스 규칙을 게시했는지 확인해 주세요.':'저장하지 못했어요. 인터넷 연결을 확인해 주세요.')}};
let toastT;function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,4000)}
const put=(el,h)=>{if(el&&el._h!==h){el._h=h;el.innerHTML=h;return true}return false};
const keyOf=n=>'n_'+[...n.trim().normalize('NFC')].map(c=>/[.#$\[\]\/%]/.test(c)||c<' '?'_'+c.charCodeAt(0).toString(16):c).join('');
const kind=k=>`<span class="k ${k}">${K[k]}</span>`,sh=(p,l)=>[0,1,2].filter(i=>(p?.sh?.[l+'-'+i]||'').trim()).length;
const okUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
const frame=(f,c)=>{f.srcdoc=G3.clean(c)||'<p style="font-family:sans-serif;color:#555;text-align:center;margin-top:90px">코드를 넣으면 여기에 보여요</p>'};
const tally=(pub,l)=>{const t=[0,0];for(const s in pub||{}){const v=pub[s].vote?.['k'+l];if(v===0||v===1)t[v]++}return t};
const tallyHtml=(pub,l)=>{const x=L[l][1][2],t=tally(pub,l),n=t[0]+t[1]||1;return[0,1].map(i=>`<div><div class="row sp"><b>${x[4+i]}</b><span>${t[i]}명</span></div><div class="meter"><b style="width:${t[i]/n*100}%"></b></div></div>`).join('')};
const opsHtml=(pub,studs,like,l,me,del)=>{const r=Object.keys(pub||{}).filter(s=>studs?.[s]&&(pub[s].op?.['k'+l]||'').trim()).map(s=>({s,n:Object.keys(like?.['k'+l]?.[s]||{}).length})).sort((a,b)=>b.n-a.n);
 return r.length?r.map(({s,n})=>{const v=pub[s].vote?.['k'+l];return `<div class="op"><p class="m">${esc(studs[s].nick)}${v===0||v===1?` · ${L[l][1][2][4+v]}`:''}</p><p style="white-space:pre-wrap">${esc(pub[s].op['k'+l])}</p><div class="row">${me?`<button class="b" data-like="${l}" data-s="${esc(s)}" aria-pressed="${!!like?.['k'+l]?.[s]?.[me]}" ${s==me?'disabled':''}>공감 ${n}</button>`:`<span class="k talk">공감 ${n}</span>`}${del?`<button class="b" data-delop="${l}" data-s="${esc(s)}">지우기</button>`:''}</div></div>`}).join(''):'<p class="m">아직 올라온 의견이 없어요.</p>'};
const recHtml=r=>{const o=Object.entries(r.o||{}).sort((a,b)=>b[1]-a[1]),mx=o[0]?.[1]||1;return `<div class="box"><div class="fig"><p><b>${r.ok} / ${r.len}명</b>3분 안에 탈출</p><p><b>${r.av}번</b>평균 누른 횟수</p><p><b>${G1.BEST}번</b>가장 빠른 길</p></div></div><div class="box"><h3>우리 반을 가장 많이 붙잡은 장치</h3>${o.map(([k,n])=>`<div><div class="row sp"><span>${G1.TR[k]||''}</span><b>${n}번</b></div><div class="meter"><b style="width:${n/mx*100}%"></b></div></div>`).join('')||'<p>걸린 함정이 없어요.</p>'}</div>`};
const mineHtml=g=>g?.end?`<div class="box"><h3>내 게임 기록</h3><p>${g.out?'시간 초과':g.free?'3분을 넘겨 해지함':G1.mm(G1.el(g))+' 만에 해지함'}, ${g.n}번 누름, 함정 ${G1.sum(g.hit||{})}번</p></div>`:'';
const roomsHtml=(pub,studs,open)=>`<div class="g">${TYPES.map((t,i)=>{const w=open?Object.keys(pub||{}).filter(s=>studs?.[s]&&pub[s].type===i&&pub[s].done?.k4&&pub[s].done?.k6):[];return `<div class="room ${['try','make','talk','sheet'][i%4]}" style="gap:8px"><div><h3>${t[0]}</h3><p style="font-size:.92rem">${t[1]}</p></div>${w.map(s=>`<button class="b" data-ex="${esc(s)}">${esc(studs[s].nick)}의 작품</button>`).join('')}</div>`}).join('')}</div>`;
// 작품 보기 창
async function showWork(room,s,nick,ks,k,extra=''){let d=$('#dlg');if(!d){d=document.createElement('dialog');d.id='dlg';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})}
 const w=await DB.get(`rooms/${room}/work/${s}`)||{};d.innerHTML=`<div class="in"><div class="row sp"><h2>${esc(nick)}의 작품</h2><button class="b" data-close>닫기</button></div><p class="m">교육용 전시물이에요. 실제 정보를 입력하지 마세요.</p><div class="row">${WORKS.filter(x=>ks.includes(x[0])).map(x=>`<button class="b" data-k="${x[0]}">${x[1]}</button>`).join('')}</div><iframe title="작품" sandbox="allow-scripts"></iframe>${extra}</div>`;
 const go=k=>{d.dataset.k=k;d.querySelectorAll('[data-k]').forEach(b=>{b.classList.toggle('p',b.dataset.k==k);b.setAttribute('aria-pressed',b.dataset.k==k)});frame(d.querySelector('iframe'),w['k'+k])};
 d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>go(b.dataset.k));go(k);d.dataset.s=s;if(!d.open)d.showModal()}
function printSheets(list){let p=$('#print');if(!p){p=document.createElement('div');p.id='print';document.body.append(p)}
 p.innerHTML=list.map(({nick,priv,pub})=>`<section><h2>${esc(nick)}의 AI 윤리 노트</h2>${mineHtml(priv?.g)}${G2.noteView(pub?.match,priv?.note)}${G3.view(pub)}${G4.view(pub)}${L.map((q,l)=>sh(priv,l)?`<h3>${l+1}차시 ${q[1][3][1]}</h3>${q[1][3].slice(4).map((z,i)=>`<p><b>${z}</b>\n${esc(priv.sh?.[l+'-'+i]||'')}</p>`).join('')}`:'').join('')}${WORKS.filter(w=>priv?.log?.['k'+w[0]]).map(w=>`<h3>AI에게 한 말: ${w[1]}</h3><p>${esc(priv.log['k'+w[0]])}</p>`).join('')}</section>`).join('');document.fonts.ready.then(()=>print())}
async function copy(t){let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}toast(ok?'복사했어요. AI에 붙여 넣어요.':'복사가 안 돼요. 글을 직접 선택해서 복사해 주세요.')}
let big=0;try{big=localStorage.museumBig==1}catch{}document.documentElement.classList.toggle('big',!!big);
document.addEventListener('click',e=>{if(e.target.id=='big'){big=!big;document.documentElement.classList.toggle('big',big);e.target.textContent=big?'글자 보통':'글자 크게';try{localStorage.museumBig=big?1:0}catch{}}});
