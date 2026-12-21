/* 학생 화면 */
{let R='',sid='',uid='',nick='',st=null,meta={},studs={},pub={},like={},me={pub:{},work:{},priv:{}},ready=0,offs=[];
let tab='today',sl=0,sa=0,sig='',w=3;const P=p=>`rooms/${R}/${p}`,app=$('#app');
// 저장: 쓰는 대로 0.6초 뒤에 올려요
const q={};let qt;const save=(p,v)=>{q[p]=v;clearTimeout(qt);qt=setTimeout(flush,600);const s=$('#saved');if(s)s.textContent='저장하는 중'};
async function flush(){clearTimeout(qt);const o={...q};for(const k in q)delete q[k];if(!Object.keys(o).length)return;const ok=await DB.up(`rooms/${R}`,o),s=$('#saved');if(s)s.textContent=ok?'저장됨':'저장하지 못했어요';if(!ok)Object.assign(q,{...o,...q})}
addEventListener('pagehide',flush);
const setMe=(area,path,v)=>{const ps=path.split('/');let n=me[area];for(const k of ps.slice(0,-1))n=n[k]??={};n[ps.at(-1)]=v;save(`${area}/${sid}/${path}`,v)};
const game=()=>me.priv.g||G1.fresh(),saveG=g=>{me.priv.g=g;save(`priv/${sid}/g`,JSON.parse(JSON.stringify(g)))};

function join(msg=''){const u=new URLSearchParams(location.search).get('room')||'';let last={};try{last=JSON.parse(sessionStorage.museum||'{}')}catch{}
 app.innerHTML=`<form class="join" id="jf"><h1>다크패턴 박물관</h1>${msg?`<p class="warn" role="alert">${esc(msg)}</p>`:'<p>속이는 화면을 직접 겪고, 만들고, 고쳐요.</p>'}<label>방 번호 6자리<input id="jr" inputmode="numeric" maxlength="6" autocomplete="off" value="${esc(last.R||u)}" required></label><label>닉네임<input id="jn" maxlength="12" autocomplete="off" value="${esc(last.nick||'')}" required></label><p class="m">진짜 이름 대신 닉네임을 써요. 다음 시간에도 같은 닉네임으로 들어와야 기록이 이어져요.</p><button class="b p" id="jb">들어가기</button></form>`;
 $('#jf').onsubmit=e=>{e.preventDefault();enter($('#jr').value.trim(),$('#jn').value.trim())}}
async function enter(r,n){if(!/^\d{6}$/.test(r))return join('방 번호는 숫자 6자리예요.');if(!n)return join('닉네임을 적어 주세요.');const jb=$('#jb');if(jb){jb.disabled=true;jb.textContent='들어가는 중'}
 try{if(!DB.auth.currentUser)await DB.u.signInAnonymously(DB.auth);uid=DB.auth.currentUser.uid;
  meta=await DB.get(`rooms/${r}/meta`);if(!meta){R='';return join('그 번호의 방이 없어요. 번호를 다시 확인해 주세요.')}
  R=r;nick=n;sid=keyOf(n);try{sessionStorage.museum=JSON.stringify({R,nick})}catch{}
  const cur=await DB.get(P('students/'+sid));
  if(!cur){const s=await DB.get(P('state'));if(s?.closed)return join('지금은 새로 들어올 수 없어요. 선생님께 말해 주세요.');await DB.d.set(DB.ref(P('students/'+sid)),{uid,nick,on:true,at:DB.d.serverTimestamp()})}
  else if(cur.uid!==uid){await DB.d.set(DB.ref(P('claim/'+sid)),uid);app.innerHTML=`<div class="join"><h1>${esc(nick)}, 다시 왔군요</h1><p>이 닉네임으로 쓴 기록이 있어서 선생님 화면에서 확인하고 있어요. 잠시만 기다려 주세요.</p><button class="b" id="jx">다른 닉네임으로 들어가기</button></div>`;
   const go=await new Promise(res=>{const off=DB.on(P(`students/${sid}/uid`),v=>{if(v===uid){off();res(1)}});$('#jx').onclick=()=>{off();res(0)}});if(!go){try{delete sessionStorage.museum}catch{}return join()}}
  start()}catch(e){console.warn(e);join(/operation-not-allowed|admin-restricted/.test(e.code||'')?'익명 로그인이 꺼져 있어요. 선생님께 말해 주세요.':/permission/i.test(e.message)?'들어갈 수 없어요. 선생님께 말해 주세요.':'연결하지 못했어요. 잠시 뒤 다시 눌러 주세요.')}}
async function start(){const[a,b,c]=await Promise.all(['pub','work','priv'].map(x=>DB.get(P(`${x}/${sid}`))));me={pub:a||{},work:b||{},priv:c||{}};
 if(me.priv.g)me.priv.g={...G1.fresh(),...me.priv.g,hit:me.priv.g.hit||{}};G1.now=()=>st?.gp||DB.now();ready=1;sig='';
 app.innerHTML=`<section class="pane S app"><div class="bar"><span>${esc(nick)}</span><span class="row"><span id="net">연결됨</span><span id="saved" role="status"></span><a class="b" id="ai" target="_blank" rel="noopener" hidden>AI 열기</a><button class="b" id="big">${big?'글자 보통':'글자 크게'}</button><button class="b" data-out>나가기</button></span></div><div id="spot"></div><nav class="tabs" id="tabs" aria-label="학생 메뉴"></nav><div class="main" id="main"></div><div class="lock" id="lock" role="alert" hidden><h2>잠깐, 선생님을 봐 주세요</h2><p>쓰던 글은 그대로 있어요.</p></div></section>`;
 const me_=DB.ref(P('students/'+sid));
 offs=[DB.on('.info/connected',v=>{if(!v)return;DB.d.onDisconnect(DB.d.child(me_,'on')).set(false);DB.d.update(me_,{uid,nick,on:true,away:document.hidden}).catch(()=>{})}),
  DB.on(P('meta'),v=>{if(!v)return bye('수업 방이 닫혔어요.');meta=v;const u=okUrl(v.aiUrl);$('#ai').hidden=!u;if(u)$('#ai').href=u}),
  DB.on(P('state'),v=>{st={l:0,a:0,follow:true,...v};sync();draw()}),
  DB.on(P('students'),v=>{studs=v||{};if(!studs[sid])return bye('선생님이 내보냈어요. 닉네임을 바꿔 다시 들어와 주세요.');if(studs[sid].uid!==uid)return bye('다른 기기에서 같은 닉네임으로 들어왔어요.');live()}),
  DB.on(P('pub'),v=>{pub=v||{};
   // 선생님이 지운 제보는 내 화면에서도 지워요
   if(me.pub.wall&&!Object.keys(q).length){const w=pub[sid]?.wall||{};let c=0;for(const k in me.pub.wall)if(me.pub.wall[k]&&!w[k]){delete me.pub.wall[k];c=1}if(c&&$('#wform')&&document.activeElement?.id!='wx')$('#wform').innerHTML=G2.form(wd,myWall())}live()}),DB.on(P('like'),v=>{like=v||{};live()})]}
function bye(m){if(!ready)return;ready=0;offs.forEach(f=>f());offs=[];for(const k in q)delete q[k];try{delete sessionStorage.museum}catch{}$('#dlg')?.close();join(m)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();if(ready)DB.up(P('students/'+sid),{away:document.hidden,uid,nick})});
// 선생님이 시작한 게임에 맞추기
function sync(){let g=game();const id=st.gid||0;if(!id)return;if(g.gid!==id){if((st.gp||DB.now())-st.gs<G1.LIMIT*1000){g=G1.fresh(st.gs);g.gid=id;saveG(g)}}else if(!g.end&&!g.solo&&!g.free&&g.t0!==st.gs){g.t0=st.gs;saveG(g)}}
const roundOver=()=>st.gid&&DB.now()-st.gs>=G1.LIMIT*1000,pos=()=>st.follow?[st.l,st.a]:[sl,sa];
const cx=()=>({me,pub,studs,like,st,sid,R,setMe,draw});
const maker=n=>`${n==3?G3.mini(me.pub.brand):''}<div class="row">${WORKS.map(x=>`<button class="b ${n==x[0]?'p':''}" data-w="${x[0]}" aria-pressed="${n==x[0]}">${x[1]}</button>`).join('')}</div><label>AI에게 한 말<textarea rows="3" maxlength="3000" data-f="priv|log/k${n}" placeholder="예: 구독 서비스 소개 페이지를 HTML로 만들어 줘">${esc(me.priv.log?.['k'+n])}</textarea></label><div><button class="b" ${n==3?'data-copy':'data-cc'}="${n}">${n==3?'부탁 문장':'문장과 내 코드 함께'} 복사하기</button></div><label>AI가 준 코드 붙여넣기<textarea rows="6" maxlength="100000" data-f="work|k${n}" spellcheck="false" placeholder="<!DOCTYPE html>부터 끝까지 붙여 넣어요">${esc(me.work['k'+n])}</textarea></label><div class="row"><button class="b p" data-run="${n}">결과 보기</button></div><iframe id="pv" title="내 화면 미리보기" sandbox="allow-scripts"></iframe>${G4.after(n,cx())}`;
const talk=l=>`<div class="two">${[0,1].map(i=>`<button class="pick" data-vote="${l},${i}" aria-pressed="${me.pub.vote?.['k'+l]===i}">${L[l][1][2][4+i]}</button>`).join('')}</div><label>그렇게 생각한 이유<textarea rows="3" maxlength="500" data-f="pub|op/k${l}" placeholder="한두 문장이면 충분해요. 친구들도 볼 수 있어요.">${esc(me.pub.op?.['k'+l])}</textarea></label><div id="talk" style="display:grid;gap:10px"></div>`;
const sheet=l=>(l==0?mineHtml(me.priv.g):l==1?G2.note(G2.norm(me.pub.match),me.priv.note)+G2.mine(me.pub.wall):l==2?G3.mini(me.pub.brand)+((me.priv.log?.k3||'').trim()?`<details class="box"><summary><b>내가 AI에게 보낸 부탁 문장</b></summary><p style="white-space:pre-wrap">${esc(me.priv.log.k3)}</p></details>`:''):G4.sheetTop(l,cx()))+L[l][1][3].slice(4).map((z,i)=>`<label>${z}<textarea rows="3" maxlength="2000" data-f="priv|sh/${l}-${i}">${esc(me.priv.sh?.[l+'-'+i])}</textarea></label>`).join('')+'<p class="m">쓰는 대로 저장되고 선생님만 볼 수 있어요.</p>'+G4.sheetEnd(l);
const mus=()=>st.mus?'<p>작품을 누르면 속이는 화면과 정직한 화면을 비교할 수 있어요.</p><div id="mus"></div>':'<p>아직 준비 중이에요. 선생님이 문을 열면 우리 반 작품을 볼 수 있어요.</p><div id="mus"></div>';
function draw(force){if(!ready||!st)return;const f=st.follow,[l,a]=pos(),t=f?'today':tab,x=L[l][1][a];
 const lk=st.lock||st.one?.[sid];$('#lock').hidden=!lk;[...$('.S').children].forEach(e=>{if(e.id!='lock')e.inert=!!lk});if(lk)$('#dlg')?.close();
 put($('#tabs'),[['today','오늘 수업'],['make','내 작업실'],['talk','토론 광장'],['sheet','내 활동지'],['mus','박물관']].map(z=>`<button data-tab="${z[0]}" ${f&&z[0]!='today'?'disabled':''} ${t==z[0]?'aria-current="page"':''}>${z[1]}</button>`).join(''));
 spot();const s=JSON.stringify([f,l,a,t,w,st.gid,st.gs,st.rec,st.mus,st.m2,st.roles?.[sid]]);if(!force&&s===sig)return live();sig=s;let b='';
 if(t=='today'){if(x[0]=='make')w=l+1;if(l==2&&x[0]=='talk')w=3;b=`${f?'<p class="m">선생님과 함께 이동하는 중이에요.</p>':`<div class="row"><button class="b" data-sl="-1" ${l?'':'disabled'}>이전 차시</button><button class="b" data-sl="1" ${l<7?'':'disabled'}>다음 차시</button></div>`}<p class="m">${l+1}차시 · ${L[l][0]}</p><div class="steps">${L[l][1].map((z,j)=>`<button class="${z[0]}" data-sa="${j}" ${f?'disabled':''} ${j==a?'aria-current="step"':''}>${K[z[0]]}<br>${z[1]}</button>`).join('')}</div><h2>${x[1]}</h2><p class="lead">${x[2]}</p>`+
  (x[0]=='talk'?(l==2?G3.check(me.pub.chk,(me.work.k3||'').trim()):G4.talkTop(l))+talk(l):x[0]=='sheet'?sheet(l):x[0]=='make'?maker(w):l==0&&a==0?G1.view(game(),f&&!roundOver()):l==0?mineHtml(me.priv.g)+(st.rec?recHtml(st.rec):'<div class="box"><h3>먼저 예상해 봐요</h3><p>우리 반이 가장 많이 막힌 곳은 어디일까요? 짝과 이야기하면 선생님이 결과를 공개해요.</p></div>'):l==1&&a==0?G2.match(G2.norm(me.pub.match),msel,st.m2,me.priv.note):l==1?`<div id="wform">${G2.form(wd,myWall())}</div><div id="wall" style="display:grid;gap:12px"></div>`:l==2?G3.brand(me.pub.brand,me.priv.log?.k3):G4.student(l,a,cx()))}
 if(t=='make')b=`<h2>내 작업실</h2><p>세 화면이 차례로 쌓여요.</p>${maker(w)}`;
 if(t=='talk'||t=='sheet'){const n=t=='talk'?2:3;b=`<h2>${n==2?'토론 광장':'내 활동지'}</h2><p>${n==2?'지난 토론도 다시 열어 생각을 보탤 수 있어요.':'8장이 모이면 나의 AI 윤리 노트가 돼요.'}</p>${n==3?'<div><button class="b" data-print>내 활동지 PDF로 저장</button></div>':''}<div class="list">${L.map((z,i)=>`<button class="it" data-jump="${i},${n}"><span><span class="m">${i+1}차시</span> <b>${z[1][n][1]}</b></span><span class="k ${t}">${n==2?(me.pub.vote?.['k'+i]!=null?'투표함':'참여하기'):sh(me.priv,i)+' / 3칸'}</span></button>`).join('')}</div>`}
 if(t=='mus')b=`<h2>박물관</h2>${mus()}`;
 $('#main').innerHTML=b;if($('#pv'))frame($('#pv'),me.work['k'+w]);G4.mount(cx());live()}
// 친구들 소식만 바꾸고, 내가 쓰는 칸은 건드리지 않아요
function live(){if(!ready||!st)return;const[l]=pos();G4.live(cx());if($('#brands'))put($('#brands'),G3.list(pub,studs));if($('#wall'))put($('#wall'),G2.wall(pub,studs,like,wf,sid));if($('#talk')){const v=me.pub.vote?.['k'+l]!=null;put($('#talk'),v?`<div class="box"><h3>우리 반 투표</h3>${tallyHtml(pub,l)}</div><div class="box"><h3>친구들의 이유</h3>${opsHtml(pub,studs,like,l,sid)}</div>`:'<p class="m">투표하면 친구들의 생각이 보여요.</p>')}
 if($('#mus'))put($('#mus'),st.mus?G4.hall(pub,studs,like,sid,st):roomsHtml(pub,studs,0))}
let spk='';let msel=null,wd={x:'',c:null,t:null},wf=null;const myWall=()=>Object.values(me.pub.wall||{}).filter(p=>p?.x).length;async function spot(){const s=st.spot,k=s?s.s+s.k+s.at:'';if(k===spk)return;spk=k;const el=$('#spot');if(!s){el.innerHTML='';return}
 el.innerHTML=`<p class="say">${esc(s.nick)}의 ${WORKS.find(x=>x[0]==s.k)?.[1]||'작품'}을 함께 보고 있어요.</p><div class="main"><iframe title="함께 보는 작품" sandbox="allow-scripts" style="height:55vh"></iframe></div>`;const c=await DB.get(P(`work/${s.s}/k${s.k}`));if(spk===k)frame(el.querySelector('iframe'),c)}
app.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||t.disabled||!ready)return;const d=t.dataset,n=s=>s.split(',').map(Number);
 if(G4.click(d,t,cx()))return;
 if(d.g){const g=game();G1.act(g,d.g);saveG(g);draw(1);$('#g1h')?.focus({preventScroll:true});$('.g1')?.scrollIntoView({block:'nearest'})}
 else if('gstart'in d){const g=G1.fresh(DB.now());g.solo=1;g.gid=st.gid||0;saveG(g);draw(1)}
 else if('gresume'in d){const g=game();G1.resume(g);saveG(g);draw(1)}
 else if(d.tab){tab=d.tab;draw()}else if(d.sl){sl+=+d.sl;sa=0;draw()}else if(d.sa){sa=+d.sa;draw()}else if(d.jump){[sl,sa]=n(d.jump);tab='today';draw()}
 else if(d.w){if(st.follow||tab=='today'){const m=pos()[0]+1;if(+d.w!==m)toast(`이 시간에는 ${WORKS.find(x=>x[0]==m)[1]}을 만들어요.`)}else{w=+d.w;draw()}}
 else if(d.run){const c=(me.work['k'+d.run]||'').trim();frame($('#pv'),c);if(!c)toast('AI가 준 코드를 먼저 붙여 넣어요.');else if(!/<\w+/.test(c))toast('HTML 코드가 아닌 것 같아요. AI 답에서 코드 부분을 복사해 주세요.');else if(!/<\/html>/i.test(c))toast('코드가 끝까지 복사되지 않은 것 같아요. </html>까지 있는지 확인해요.')}
 else if(d.bd){const b=me.pub.brand||{};for(const k of d.bd=='all'?G3.DECK.map(x=>x[0]):[d.bd])setMe('pub','brand/'+k,G3.draw(b,k));draw(1);$(`[data-bd="${d.bd}"]`)?.focus({preventScroll:true})}
 else if('bp'in d){const b=me.pub.brand||{};if(!(b.name||'').trim()){toast('브랜드 이름을 먼저 지어 주세요.');return $('[data-f="pub|brand/name"]')?.focus()}if((me.priv.log?.k3||'').trim()&&!confirm('직접 고친 내용이 사라져요. 카드 내용으로 다시 만들까요?'))return;setMe('priv','log/k3',G3.prompt(b));draw(1);$('[data-copy]')?.focus()}
 else if(d.copy){const v=(me.priv.log?.['k'+d.copy]||'').trim();v?copy(v):toast('부탁 문장을 먼저 써 주세요.')}
 else if(d.ch){const c=me.pub.chk||{},k=d.ch=='n'?'n':'k'+d.ch,on=!c[k];if(on)for(const o in c)if(c[o]&&(k=='n'?o!='n':o=='n'))setMe('pub','chk/'+o,null);setMe('pub','chk/'+k,on?true:null);document.querySelectorAll('[data-ch]').forEach(b=>b.setAttribute('aria-pressed',!!me.pub.chk[b.dataset.ch=='n'?'n':'k'+b.dataset.ch]))}
 else if(d.vote){const[l,i]=n(d.vote);setMe('pub','vote/k'+l,i);(pub[sid]??={}).vote={...me.pub.vote};document.querySelectorAll('[data-vote]').forEach(b=>b.setAttribute('aria-pressed',b===t));live()}
 else if(d.type){const ch=me.pub.type!=null&&me.pub.type!==+d.type;setMe('pub','type',+d.type);draw(1);$(`[data-type="${d.type}"]`)?.focus({preventScroll:true});if(ch&&(me.priv.log?.k4||'').trim())toast('유형을 바꿨어요. 부탁 문장도 다시 만들어 주세요.')}
 else if(d.like){const p=`like/k${d.like}/${d.s}/${sid}`;DB.set(P(p),like?.['k'+d.like]?.[d.s]?.[sid]?null:true)}
 else if(d.ex)showWork(R,d.ex,studs[d.ex].nick,[4,6],4);
 else if(d.mn){msel=+d.mn;draw(1);$(`[data-mn="${msel}"]`)?.focus({preventScroll:true})}
 else if(d.ms){const m=G2.norm(me.pub.match),i=+d.ms;if(msel==null&&G2.wrongs(m).includes(i)){m.a['k'+i]=null}else if(msel==null){if(m.a['k'+i]!=null){msel=m.a['k'+i];m.a['k'+i]=null}else return toast('먼저 위에서 속임수 이름을 골라요.')}else{G2.place(m,i,msel);msel=null}setMe('pub','match',m);draw(1);$(`[data-ms="${i}"]`)?.focus({preventScroll:true})}
 else if('mc'in d){const m=G2.norm(me.pub.match);G2.check(m);setMe('pub','match',m);msel=null;draw(1);if(m.done)toast('여섯 쌍을 모두 맞췄어요.');const r=$('#mres')||$('#main h2');r.scrollIntoView({block:'center'});r.focus({preventScroll:true})}
 else if(d.nc){setMe('priv','note/c',+d.nc);draw(1);$(`[data-nc="${d.nc}"]`)?.focus({preventScroll:true})}
 else if('mretry'in d||'mreset'in d){const m=G2.norm(me.pub.match);'mretry'in d?G2.retry(m):G2.reset(m);msel=null;setMe('pub','match',m);draw(1);$('.names')?.scrollIntoView({block:'center'});$('[data-mn]:enabled')?.focus({preventScroll:true})}
 else if(d.wc||d.wt){if(d.wc)wd.c=+d.wc;else wd.t=+d.wt;$('#wform').innerHTML=G2.form(wd,myWall());$(`#wform [data-${d.wc?'wc':'wt'}="${d.wc||d.wt}"]`)?.focus({preventScroll:true})}
 else if(d.wf){wf=d.wf=='all'?null:+d.wf;live()}
 else if('wp'in d){const x=wd.x.trim();if(wd.c==null)return toast('어디서 봤는지 골라 주세요.');if(x.length<5)return toast('어떤 화면이었는지 조금 더 적어 주세요.');if(wd.t==null)return toast('어떤 유형 같은지 골라 주세요.');if(myWall()>=G2.MAX)return;const id='p'+Math.round(DB.now());setMe('pub','wall/'+id,{x,c:wd.c,t:wd.t,at:DB.now()});(pub[sid]??={}).wall={...me.pub.wall};wd={x:'',c:null,t:null};wf=null;$('#wform').innerHTML=G2.form(wd,myWall());live();toast('벽에 올렸어요.')}
 else if(d.wl)DB.set(P(`like/wall/${d.wl}/${sid}`),like?.wall?.[d.wl]?.[sid]?null:true);
 else if(d.wd){if(d.s!==sid)return;setMe('pub','wall/'+d.wd,null);(pub[sid]??={}).wall={...me.pub.wall};if($('#wform'))$('#wform').innerHTML=G2.form(wd,myWall());live()}
 else if('print'in d)printSheets([{nick,priv:me.priv,pub:me.pub}]);
 else if('out'in d){flush().then(()=>DB.up(P('students/'+sid),{on:false,uid,nick})).then(()=>bye(''))}});
app.addEventListener('input',e=>{if(e.target.id=='wx'){wd.x=e.target.value;return}const f=e.target.dataset.f;if(!f)return;const[a,p]=f.split('|'),v=e.target.value;setMe(a,p,v);if(a=='work'){const has=v.trim()?true:null;if(!!me.pub.done?.[p]!==!!has)setMe('pub','done/'+p,has)}});
app.addEventListener('change',e=>{const k=e.target.dataset.gc;if(k){const g=game();G1.check(g,k,e.target.checked);saveG(g)}});
setInterval(()=>{if(!ready||!st||st.gp)return;const g=game();if(!g.t0||g.end)return;if(G1.tick(g,DB.now())){saveG(g);draw(1);return}const x=$('[data-left]');if(x)x.textContent=G1.left(g,DB.now())},500);
DB.init('student').then(()=>{let s={};try{s=JSON.parse(sessionStorage.museum||'{}')}catch{}const u=new URLSearchParams(location.search).get('room');s.R&&s.nick&&(!u||u===s.R)?enter(s.R,s.nick):join()}).catch(e=>{console.warn(e);app.innerHTML='<div class="join"><h1>연결하지 못했어요</h1><p>인터넷 연결을 확인하고 새로고침해 주세요. 학교에서 막혀 있을 수도 있어요.</p></div>'})}
