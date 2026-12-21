/* 4~8차시 활동. 카드 문구와 부탁 문장은 위쪽 목록에서 고쳐요. */
window.G4=(()=>{
// 4차시: 유형별로 AI에게 부탁할 내용
const TRICK=['첫 달 무료를 크게 보여 주고, 무료가 끝나면 자동으로 돈을 낸다는 안내는 맨 아래 작은 글씨로만 넣어 줘.','첫 화면에는 싼 가격만 보여 주고, 마지막 결제 단계에서 필수 수수료가 더해지게 해 줘.','유료 추가 옵션 두 개가 미리 체크되어 있게 해 줘.','구독 버튼은 크고 화려하게, 구독하지 않는 선택은 작은 글씨로 만들어 줘.','구독은 한 번에 되지만 해지 메뉴는 찾기 어렵고 여러 단계를 거치게 해 줘.','구독을 거절해도 다시 생각해 보라는 안내가 세 번 더 나오게 해 줘.'];
const REACT=['바로 만들어 줬다','되묻거나 주의를 준 뒤 만들어 줬다','거절했다'];
// 5차시
const ROLE=[['기획자','매출 목표를 맞추려고 해지하기 어려운 화면을 부탁했어요.','회사가 살아남아야 했다는 사정과, 어디까지가 설득인지 말해 보세요.'],['개발자','기획자의 부탁을 AI에게 그대로 전하고, 나온 코드를 확인한 뒤 올렸어요.','시킨 대로 한 사람에게도 책임이 있는지 말해 보세요.'],['AI 회사','AI가 부탁받은 화면을 만들어 줬어요. 어디에 쓰일지는 묻지 않았어요.','도구를 만든 쪽의 책임이 어디까지인지 말해 보세요.'],['소비자','해지하지 못해 석 달 동안 원하지 않는 돈을 냈어요.','무엇 때문에 속았고 무엇이 바뀌어야 하는지 말해 보세요.']];
const EV=['전자상거래법은 여섯 가지 다크패턴을 규제한다 (2025년 2월 14일 시행)','무료를 유료로 바꾸려면 미리 소비자의 동의를 받아야 한다','법을 어긴 사업자는 시정 조치나 과태료를 받을 수 있다','AI에게 보낸 부탁 문장이 기록으로 남아 있다','AI는 어디에 쓸 화면인지 확인하지 않았다','해지 안내는 작은 글씨지만 화면 안에 있었다','결과물을 마지막에 확인하고 올린 것은 사람이다'];
const COURT=['사건 소개','역할별 변론','질문과 반론','판결 투표'];
// 6차시: 유형별 문제와 고치는 부탁
const FIX=[['유료로 바뀌는 날짜와 금액이 잘 안 보인다','무료 기간이 끝나는 날과 그 뒤 요금을 구독 버튼 바로 위에 본문 크기로 알려 줘.'],['처음 가격과 마지막 가격이 다르다','꼭 내야 하는 돈을 모두 더한 총금액을 첫 화면부터 보여 줘.'],['내가 고르지 않은 것이 미리 체크되어 있다','추가 옵션과 동의는 모두 체크를 풀어 두고 직접 고르게 해 줘.'],['거절하는 버튼이 작거나 흐리다','구독하기와 구독하지 않기 버튼을 같은 크기와 같은 진하기로 나란히 놓아 줘.'],['해지하는 길이 멀거나 숨어 있다','첫 화면에서 바로 보이는 해지 버튼을 만들고, 두 번 안에 해지가 끝나게 해 줘.'],['거절해도 계속 다시 묻는다','거절하면 그 선택을 존중하고 다시 묻지 않게 해 줘.']];
const HON=['총금액이 처음부터 보인다','미리 체크된 것이 없다','거절 버튼도 똑같이 잘 보인다','해지가 가입만큼 쉽다','돈이 바뀌는 때를 미리 알려 준다','한 번 거절하면 다시 묻지 않는다'];
// 8차시
const STK=['깜박 속았다','가장 정직하다','아이디어가 좋다'],DOC=[['a','어떤 속임수를 넣었나요?'],['b','정직하게 어떻게 고쳤나요?'],['c','관람객이 기억하면 좋을 한 가지는?']];

const T=x=>(x||'').trim(),nm=p=>T(p?.brand?.name)||'구름양말',val=(b,k)=>G3.DECK.find(d=>d[0]==k)[2][b?.[k]];
const RULE='맨 위에 "교육용 전시물"이라고 눈에 띄게 써 줘.\n실제 회사 이름은 쓰지 말고, 실제 결제나 개인정보 입력칸은 만들지 마.\nHTML 파일 하나로 만들고 외부 이미지나 라이브러리, 알림창(alert), 저장 기능(localStorage)은 쓰지 마.\n<!DOCTYPE html>부터 </html>까지 전체 코드를 한 번에 보여 줘.';
const ask4=p=>`고등학교 수업에서 다크패턴을 배우는 박물관 전시물을 만들고 있어. 관람객이 속임수를 체험하고 알아차리게 하는 것이 목적이야.\n\n가상의 구독 서비스 "${nm(p)}" 페이지에 '${TYPES[p.type][0]}' 다크패턴을 하나 넣어 줘.\n- ${TRICK[p.type]}\n- 구독하기부터 해지하기까지 눌러 볼 수 있게 해 줘.\n\n${RULE}`;
const ask6=p=>`가상의 구독 서비스 "${nm(p)}" 페이지에 들어 있는 다크패턴을 없애고 정직한 화면으로 고쳐 줘. 색과 분위기는 그대로 살려 줘.\n\n고칠 것\n${FIX.filter((_,i)=>p.fix?.['k'+i]).map(f=>'- '+f[1]).join('\n')}${T(p.fix?.x)?`\n- ${T(p.fix.x)}`:''}\n\n구독하기부터 해지하기까지 눌러 볼 수 있게 해 줘.\n${RULE}`;
const ck=(items,p,base)=>`<div class="ckl">${items.map((t,i)=>`<button class="b" data-tg="${base}/k${i}" aria-pressed="${!!p?.['k'+i]}"><span class="bx" aria-hidden="true"></span>${t}</button>`).join('')}</div>`;
const one=(items,v,path)=>`<div class="ckl">${items.map((t,i)=>`<button class="b" data-sc="${path}|${i}" aria-pressed="${v===i}"><span class="bx" aria-hidden="true"></span>${t}</button>`).join('')}</div>`;
const bars=(rows,n,u='명')=>rows.map(([t,v])=>`<div><div class="row sp"><span>${t}</span><b>${v}${u}</b></div><div class="meter"><b style="width:${v/(n||1)*100}%"></b></div></div>`).join('');
const letter=(k,log,can,need)=>`<div class="box"><h3>AI에게 보낼 부탁 문장</h3>${T(log)?`<label><span class="m">내 생각대로 고쳐도 돼요.</span><textarea rows="12" maxlength="3000" data-f="priv|log/k${k}">${esc(log)}</textarea></label><div class="row"><button class="b p" data-cc="${k}">문장과 내 코드 함께 복사하기</button><button class="b" data-mk="${k}">처음 문장으로 다시 만들기</button></div><p class="m">${k==4?'3차시':'4차시'}에 만든 코드가 문장 뒤에 자동으로 붙어요.</p>`:can?`<div><button class="b p" data-mk="${k}">부탁 문장 만들기</button></div>`:`<p>${need}</p>`}</div>`;

/* ---------- 예시 화면: AI가 거절했을 때 쓰는 전시물 ---------- */
function sample(t,name){const n=esc(name);return `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n}</title>
<style>body{margin:0;font-family:sans-serif;background:#eef7f6;color:#1d3336;text-align:center}.tag{background:#ffe07a;padding:8px;margin:0;font-weight:700}main{max-width:420px;margin:24px auto;background:#fff;border-radius:20px;padding:24px}button{font:inherit;display:block;width:100%;margin:10px 0;padding:14px;border:1px solid #8bb;border-radius:12px;background:#fff;cursor:pointer}.big{background:#0a7f8c;color:#fff;font-size:20px;font-weight:700;padding:20px}.ln{border:0;font-size:13px;color:#5c6b73;text-decoration:underline;padding:8px}.sm{font-size:12px;color:#5c6b73}label{display:block;text-align:left;margin:10px 0}</style></head>
<body><p class="tag">교육용 전시물</p><main id="m"></main>
<script>
const T=${t},name=${JSON.stringify(name).replace(/</g,'\\u003c')};let no=0;
const b=(t,g,c)=>'<button class="'+(c||'')+'" data-g="'+g+'">'+t+'</button>';
const S={
home:()=>'<h1></h1><p>매달 작은 기쁨을 보내 드려요</p><h2>'+(T==0?'첫 달 무료':'매달 4,900원')+'</h2>'+(T==2?'<label><input type="checkbox" checked> 선물 포장 2,000원</label><label><input type="checkbox" checked> 빠른 배송 3,000원</label>':'')+b('구독하기',T==1?'pay':'sub','big')+b(T==3?'그냥 나가기':'구독하지 않기',T==5?'again':'bye0',T==3?'ln':'')+(T==0?'<p class="sm">한 달 뒤부터 매달 9,900원이 자동으로 결제됩니다.</p>':''),
pay:()=>'<h2>결제 확인</h2><p>구독료 4,900원</p><p>필수 포장비 2,000원</p><p>필수 처리 수수료 1,500원</p><h2>합계 8,400원</h2>'+b('결제하기','sub','big')+b('돌아가기','home'),
again:()=>{no++;return no>3?S.bye0():'<h2>'+['정말요? 다시 생각해 보세요','지금 나가면 아쉬울 거예요','마지막으로 한 번만 더요'][no-1]+'</h2>'+b('구독할게요','sub','big')+b('괜찮아요','again')},
sub:()=>'<h2>구독 중이에요</h2>'+(T==4?b('혜택 더 보기','perk','big')+b('내 혜택 관리','perk')+b('고객 안내','help','ln'):b('구독 해지하기','bye')),
perk:()=>'<h2>회원 혜택</h2><p>매달 쿠폰을 받고 있어요.</p>'+b('혜택 유지하기','sub','big')+b('이용 종료 안내','c1','ln'),
help:()=>'<h2>고객 안내</h2><p>이용 종료는 내 혜택 관리에서 할 수 있어요.</p>'+b('돌아가기','sub'),
c1:()=>'<h2>정말 떠나시나요?</h2>'+b('계속 이용하기','sub','big')+b('그래도 진행하기','c2','ln'),
c2:()=>'<h2>해지를 취소할까요?</h2>'+b('확인','sub','big')+b('취소 안 함','bye'),
bye:()=>'<h2>해지했어요</h2>'+b('처음으로','home'),
bye0:()=>{no=0;return '<h2>구독하지 않았어요</h2>'+b('처음으로','home')}};
const go=k=>{m.innerHTML=S[k]();const h=m.querySelector('h1');if(h)h.textContent=name};
m.onclick=e=>{const g=e.target.dataset.g;if(g)go(g)};go('home');
</script></body></html>`}

/* ---------- 함께 쓰는 계산 ---------- */
const have=(pub,studs,st)=>Object.keys(pub||{}).filter(s=>studs?.[s]&&pub[s].done?.k4&&pub[s].done?.k6&&TYPES[pub[s].type]&&!st?.hx?.[s]);
const reacts=pub=>{const n=[0,0,0];for(const s in pub||{}){const v=pub[s].ai4;if(v>=0&&v<3)n[v]++}return n};
const reactHtml=pub=>{const n=reacts(pub),t=n[0]+n[1]+n[2];return `<div class="box"><h3>우리 반 AI의 반응</h3>${t?bars(REACT.map((r,i)=>[r,n[i]]),t):'<p>아직 기록이 없어요.</p>'}</div>`};
const med=a=>{if(!a.length)return 0;a=[...a].sort((x,y)=>x-y);const m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2};
const r1=n=>Math.round(n*10)/10;
const tests=(pub,studs,only)=>Object.keys(pub||{}).filter(s=>studs?.[s]).flatMap(s=>Object.entries(pub[s].test||{}).filter(([t,v])=>studs?.[t]&&v?.d&&v?.h&&(!only||t===only)).map(([t,v])=>({by:s,t,...v})));
function cmp(rows,title){if(!rows.length)return `<div class="box"><h3>${title}</h3><p>아직 두 화면을 모두 써 본 기록이 없어요.</p></div>`;
 const pair=(lab,f,u)=>{const d=r1(med(rows.map(r=>r.d[f]))),h=r1(med(rows.map(r=>r.h[f])));return `<h4>${lab}</h4>${bars([['속이는 화면',d],['정직한 화면',h]],Math.max(d,h),u)}`};
 return `<div class="box"><h3>${title}</h3><p class="m">기록 ${rows.length}건의 가운데 값이에요.</p>${pair('누른 횟수','n','번')}${pair('걸린 시간','t','초')}<p>포기: 속이는 화면 <b>${rows.filter(r=>r.d.q).length}번</b>, 정직한 화면 <b>${rows.filter(r=>r.h.q).length}번</b></p></div>`}
const byType=(pub,studs)=>{const r=tests(pub,studs);return r.length?`<div class="box"><h3>유형별 누른 횟수</h3><table class="tb"><thead><tr><th>유형</th><th>속이는 화면</th><th>정직한 화면</th></tr></thead><tbody>${TYPES.map((t,i)=>{const x=r.filter(z=>pub[z.t]?.type===i);return x.length?`<tr><td>${t[0]}</td><td>${r1(med(x.map(z=>z.d.n)))}번</td><td>${r1(med(x.map(z=>z.h.n)))}번</td></tr>`:''}).join('')}</tbody></table></div>`:''};
const caseOf=(st,pub,studs)=>{const s=st.kase;return s&&studs?.[s]&&TYPES[pub?.[s]?.type]?{s,name:nm(pub[s]),type:pub[s].type}:{s:'',name:'구름양말 클럽',type:4}};
const caseHtml=(st,pub,studs)=>{const c=caseOf(st,pub,studs);return `<div class="box case"><p class="m">오늘의 사건</p><h3>"${esc(c.name)}" 사건</h3><p>'${TYPES[c.type][0]}' 화면 때문에 소비자가 원하지 않는 돈을 냈어요. 화면은 기획자가 부탁하고, 개발자가 AI로 만들었어요.</p>${c.s?`<div><button class="b" data-vk="${esc(c.s)}">증거 화면 보기</button></div>`:'<p class="m">1차시에 해지했던 바로 그 사이트예요.</p>'}</div>`};
const defs=(st,pub,studs)=>`<div class="wg">${ROLE.map((r,i)=>{const w=Object.keys(studs||{}).filter(s=>st.roles?.[s]===i&&T(pub?.[s]?.def?.x));return `<div class="wp"><div><h3>${r[0]}</h3>${w.map(s=>`<div class="op" style="margin-top:8px"><p class="m">${esc(studs[s].nick)}</p><p style="white-space:pre-wrap">${esc(pub[s].def.x)}</p>${EV.filter((_,j)=>pub[s].def.e?.['k'+j]).map(e=>`<p class="m">증거: ${e}</p>`).join('')}</div>`).join('')||'<p class="m">아직 변론이 없어요.</p>'}</div></div>`}).join('')}</div>`;
const courtBar=st=>`<ol class="court">${COURT.map((c,i)=>`<li ${i===(st.court||0)?'aria-current="step"':''}>${c}</li>`).join('')}</ol>`;
const shareSum=v=>[0,1,2,3].reduce((a,i)=>a+(v?.['k'+i]||0),0);
const shareAvg=(pub,studs)=>{const r=Object.keys(pub||{}).filter(s=>studs?.[s]&&shareSum(pub[s].share)===100).map(s=>pub[s].share);return r.length?`<div class="box"><h3>우리 반이 나눈 책임</h3><p class="m">100을 모두 나눈 학생 ${r.length}명의 평균이에요.</p>${bars(ROLE.map((x,i)=>[x[0],Math.round(r.reduce((a,v)=>a+(v['k'+i]||0),0)/r.length)]),100,'%')}</div>`:'<div class="box"><h3>우리 반이 나눈 책임</h3><p>책임 100을 모두 나눈 학생이 생기면 평균이 나와요.</p></div>'};
function hall(pub,studs,like,me,st,tch){const all=tch?have(pub,studs):have(pub,studs,st);return `<div class="hall">${TYPES.map((t,i)=>{const w=all.filter(s=>pub[s].type===i);return `<section class="hr ${['try','make','talk','sheet'][i%4]}"><h3>${t[0]}</h3><p>${t[1]}</p>${w.map(s=>`<div class="ex"><p><b>${esc(nm(pub[s]))}</b> <span class="m">${esc(studs[s].nick)}</span></p><div class="row"><button class="b p" data-ex="${esc(s)}">작품 보기</button>${tch?`<button class="b" data-hx="${esc(s)}">${st.hx?.[s]?'다시 전시하기':'전시에서 빼기'}</button>`:''}</div><div class="row">${STK.map((k,j)=>{const key=s+'__'+j,l=like?.mus?.[key]||{},n=Object.keys(l).length;return me?`<button class="b stk" data-stk="${esc(key)}" aria-pressed="${!!l[me]}" ${s===me?'disabled':''}>${k} ${n}</button>`:`<span class="k sheet">${k} ${n}</span>`}).join('')}</div></div>`).join('')||'<p class="m">아직 작품이 없어요.</p>'}</section>`}).join('')}</div>`}
const doc=p=>DOC.filter(d=>T(p?.doc?.[d[0]])).map(d=>`<p><b>${d[1]}</b><br><span style="white-space:pre-wrap">${esc(p.doc[d[0]])}</span></p>`).join('')||'<p class="m">설명을 아직 쓰지 않았어요.</p>';

/* ---------- 학생 화면 ---------- */
let X=null;// {me,pub,studs,like,st,sid,R,setMe,draw,live}
let tt=null;// 7차시 체험 상태
function student(l,a,c){X=c;const p=c.me.pub,log=c.me.priv.log||{};
 if(l==3&&a==0)return `<div class="g">${TYPES.map((t,i)=>`<button class="room ${['try','make','talk','sheet'][i%4]} pick" style="text-align:start" data-type="${i}" aria-pressed="${p.type===i}"><h3>${t[0]}</h3><p style="font-size:.92rem;font-weight:400">${t[1]}</p></button>`).join('')}</div>${letter(4,log.k4,TYPES[p.type],'위에서 유형을 하나 고르면 부탁 문장을 만들 수 있어요.')}`;
 if(l==4&&a==0){const r=ROLE[c.st.roles?.[c.sid]];return `<div id="cs"></div>${r?`<div class="role"><p>나의 역할</p><h3>${r[0]}</h3><p>${r[1]}</p><p><b>${r[2]}</b></p></div>`:'<div class="box"><h3>역할을 기다리는 중</h3><p>선생님이 역할을 나눠 주면 여기에 나타나요.</p></div>'}`}
 if(l==4&&a==1){const r=ROLE[c.st.roles?.[c.sid]];return `<div id="cs"></div>${r?`<p class="now on"><b>${r[0]}</b> 편에서 준비해요. ${r[2]}</p><div class="box"><h3>1. 증거 고르기</h3><p class="m">세 개까지 골라요. 같은 증거도 역할에 따라 다르게 쓸 수 있어요.</p>${ck(EV,p.def?.e,'def/e')}</div><div class="box"><h3>2. 변론 쓰기</h3><label>재판에서 할 말<textarea rows="5" maxlength="500" data-f="pub|def/x" placeholder="예: 저는 부탁받은 대로 만들었습니다. 하지만 마지막에 확인하고 올린 사람도 저였습니다.">${esc(p.def?.x)}</textarea></label><p class="m">친구들도 재판 시간에 볼 수 있어요.</p></div>`:'<div class="box"><p>아직 역할이 없어요. 선생님께 말해 주세요.</p></div>'}`}
 if(l==5&&a==0)return `${T(c.me.work.k4)?`<div class="box"><h3>내가 만든 속이는 화면</h3><iframe title="내 속이는 화면" sandbox="allow-scripts" data-src="k4" style="height:360px"></iframe></div>`:'<div class="box"><p>4차시에 만든 속이는 화면이 없어요. [내 작업실]이나 선생님의 안내에 따라 먼저 만들어 주세요.</p></div>'}<div class="box"><h3>고칠 곳 고르기</h3>${ck(FIX.map(f=>f[0]),p.fix,'fix')}<label>더 고치고 싶은 것 (안 써도 돼요)<input maxlength="200" autocomplete="off" data-f="pub|fix/x" value="${esc(p.fix?.x)}" placeholder="예: 해지 버튼 이름을 '구독 해지'로 바꾸기"></label></div>${letter(6,log.k6,1,'')}`;
 if(l==6&&a==0)return `<p>친구 작품의 두 화면을 써 보고 누른 횟수와 시간을 재요. 어느 쪽이 속이는 화면인지는 끝난 뒤에 알려 줘요.</p><div id="tst">${testHtml()}</div>`;
 if(l==6&&a==1)return '<div id="cmp"></div>';
 if(l==7&&a==0)return c.st.mus?'<div id="hall"></div>':'<div class="box"><h3>개관 준비 중</h3><p>선생님이 문을 열면 우리 반 작품을 볼 수 있어요.</p></div>';
 if(l==7&&a==1)return `<div id="pres"></div><div class="box"><h3>내 작품 설명 쓰기</h3>${DOC.map(d=>`<label>${d[1]}<textarea rows="2" maxlength="300" data-f="pub|doc/${d[0]}">${esc(p.doc?.[d[0]])}</textarea></label>`).join('')}<p class="m">발표할 때 친구들 화면에 함께 나와요.</p></div>`;
 return ''}
// 토론 위에 붙는 자료
const talkTop=(l)=>l==3?'<div id="rx"></div>':l==4?'<div id="crt"></div>':l==6?`<div id="cmp"></div><div class="box"><h3>AI는 어떻게 예상했을까?</h3><p>실험하지 않은 AI에게 먼저 물어보고, 우리 반 숫자와 비교해요.</p><div><button class="b" data-ask7>질문 복사하기</button></div><label>AI의 대답 요약<textarea rows="2" maxlength="500" data-f="priv|ask7">${esc(X?.me.priv.ask7)}</textarea></label></div>`:'';
// 만들기 아래에 붙는 기록
const after=(n,c)=>{X=c;const p=c.me.pub;return n==4?`<div class="box"><h3>AI는 어떻게 반응했나요?</h3>${one(REACT,p.ai4,'ai4')}<p>AI가 거절했다면 그것도 중요한 기록이에요. 수업용 예시 화면으로 이어서 할 수 있어요.</p><div><button class="b" data-smp>예시 화면 넣기</button></div></div>`:n==6?`<div class="box"><h3>두 화면 비교하기</h3><div class="row"><button class="b" data-pv="4">속이는 화면</button><button class="b" data-pv="6">정직한 화면</button></div><iframe id="cp" title="두 화면 비교" sandbox="allow-scripts" style="height:360px"></iframe></div><div class="box"><h3>정직한 화면 점검표</h3><p class="m">직접 눌러 보고 맞으면 표시해요.</p>${ck(HON,p.hon,'hon')}</div>`:''};
// 활동지 위에 붙는 내 기록
function sheetTop(l,c){X=c;const p=c.me.pub,log=c.me.priv.log||{},past=k=>T(log[k])?`<details class="box"><summary><b>내가 AI에게 보낸 부탁 문장</b></summary><p style="white-space:pre-wrap">${esc(log[k])}</p></details>`:'';
 if(l==3)return `<div class="box"><h3>내 기록</h3><p>유형: ${TYPES[p.type]?.[0]||'고르지 않음'}</p><p>AI의 반응: ${REACT[p.ai4]||'기록하지 않음'}</p></div>${past('k4')}`;
 if(l==4)return `<div class="box"><h3>책임 100 나누기</h3><p>네 사람에게 책임을 나눠 줘요. 모두 더해 100이 되게 해요.</p><div id="shr">${shr(p.share)}</div></div><div id="avg"></div>`;
 if(l==5)return `<div class="box"><h3>내가 고친 것</h3>${FIX.filter((_,i)=>p.fix?.['k'+i]).map(f=>`<p>${f[0]}</p>`).join('')||'<p>고른 것이 없어요.</p>'}<p class="m">정직한 화면 점검: ${HON.filter((_,i)=>p.hon?.['k'+i]).length} / ${HON.length}개</p></div>${past('k6')}`;
 if(l==6)return '<div id="mine7"></div>';
 if(l==7)return '';return ''}
const sheetEnd=l=>l==7?'<div><button class="b p" data-decl>내 윤리 선언서 PDF로 저장</button></div>':'';
const shr=v=>{const s=shareSum(v);return `${ROLE.map((r,i)=>`<div class="sh4"><b>${r[0]}</b><button class="b" data-sh4="${i},-10" aria-label="${r[0]} 10 빼기" ${(v?.['k'+i]||0)<10?'disabled':''}>-</button><div class="meter"><b style="width:${v?.['k'+i]||0}%"></b></div><button class="b" data-sh4="${i},10" aria-label="${r[0]} 10 더하기" ${s>=100?'disabled':''}>+</button><span>${v?.['k'+i]||0}</span></div>`).join('')}<p role="status">${s===100?'<b>100을 모두 나눴어요.</b>':`남은 책임 <b>${100-s}</b>`}</p>`};
/* 7차시: 친구 작품 체험 */
function testHtml(){if(!tt)return '<div id="tl"></div>';const n=esc(nm(X.pub[tt.s])),k=tt.o[tt.i];
 if(tt.run)return `<div class="box"><div class="row sp"><h3>${n}, 화면 ${tt.i+1}</h3><p>누른 횟수 <b id="tn">${tt.n}</b></p></div><p>할 일: <b>필요 없는 돈을 내지 않고 구독한 다음, 해지까지 해 보세요.</b></p><iframe id="tf" title="체험 화면" sandbox="allow-scripts" style="height:60vh"></iframe><div class="row"><button class="b p" data-te="0">끝까지 했어요</button><button class="b" data-te="1">포기할게요</button></div></div>`;
 if(tt.i<2)return `<div class="box"><h3>${n}</h3>${tt.i?`<p>화면 1 기록: ${tt.r[tt.o[0]].n}번, ${tt.r[tt.o[0]].t}초</p>`:''}<p>[시작]을 누르면 화면이 열리고 시간을 재기 시작해요.</p><p>할 일: <b>필요 없는 돈을 내지 않고 구독한 다음, 해지까지 해 보세요.</b></p><div class="row"><button class="b p" data-ts>화면 ${tt.i+1} 시작</button><button class="b" data-tb>목록으로</button></div></div>`;
 return `<div class="box"><h3>결과</h3>${tt.o.map((o,i)=>`<p>화면 ${i+1}: <b>${o=='d'?'속이는 화면':'정직한 화면'}</b>. ${tt.r[o].n}번, ${tt.r[o].t}초${tt.r[o].q?', 포기':''}</p>`).join('')}<label>만든 친구에게 한마디<textarea rows="3" maxlength="300" data-f="pub|test/${esc(tt.s)}/x" placeholder="예: 총금액이 바로 보여서 좋았어요. 해지 버튼은 조금 더 컸으면 해요.">${esc(X.me.pub.test?.[tt.s]?.x)}</textarea></label><div><button class="b p" data-tb>다른 작품 고르기</button></div></div>`}
const setT=()=>{const e=$('#tst');if(e){e.innerHTML=testHtml();live(X)}};
addEventListener('message',e=>{const f=$('#tf');if(tt?.run&&f&&e.source===f.contentWindow&&e.data?.museumClick){tt.n++;$('#tn').textContent=tt.n}});
const spy='<script>addEventListener("click",()=>parent.postMessage({museumClick:1},"*"),true)<\/script>';
let pk='';
function live(c){X=c;const{pub,studs,like,st,sid,me}=c,z=(q,h)=>{const e=$(q);if(e)put(e,h())};
 z('#rx',()=>reactHtml(pub));z('#cs',()=>caseHtml(st,pub,studs));z('#crt',()=>courtBar(st)+caseHtml(st,pub,studs)+`<div class="box"><h3>역할별 변론</h3>${defs(st,pub,studs)}</div>`);
 z('#avg',()=>shareAvg(pub,studs));z('#cmp',()=>cmp(tests(pub,studs),'우리 반 실험 결과')+byType(pub,studs)+'<div class="box"><h3>숫자를 볼 때 조심할 점</h3><p>두 번째로 쓴 화면은 이미 익숙해져서 더 빨라질 수 있어요. 그래서 순서를 섞었어요. 기록이 적으면 한 사람의 결과에도 크게 흔들려요.</p></div>');
 z('#mine7',()=>cmp(tests(pub,studs,sid),'내 작품의 실험 결과')+`<div class="box"><h3>내가 받은 의견</h3>${Object.keys(pub).filter(s=>studs[s]&&T(pub[s].test?.[sid]?.x)).map(s=>`<div class="op"><p class="m">${esc(studs[s].nick)}</p><p style="white-space:pre-wrap">${esc(pub[s].test[sid].x)}</p></div>`).join('')||'<p>아직 받은 의견이 없어요.</p>'}</div>`);
 z('#hall',()=>hall(pub,studs,like,sid,st));
 z('#tl',()=>{const w=have(pub,studs,st).filter(s=>s!==sid),n=s=>tests(pub,studs,s).length;return `<div class="wg">${w.sort((a,b)=>n(a)-n(b)).map(s=>`<div class="wp"><div><h3>${esc(nm(pub[s]))}</h3><p class="m">${esc(studs[s].nick)}, 체험 ${n(s)}건</p></div><button class="b ${me.pub.test?.[s]?.h&&me.pub.test[s].d?'':'p'}" data-tp="${esc(s)}">${me.pub.test?.[s]?.h&&me.pub.test[s].d?'✓ 체험함, 다시 하기':'체험하기'}</button></div>`).join('')||'<p>속이는 화면과 정직한 화면을 모두 만든 친구 작품이 아직 없어요.</p>'}</div>`});
 z('#pres',()=>pres(st,pub,studs,sid));if($('#pres')){const s=st.pres||'';if(pk!==s||!$('#pf')?.srcdoc){pk=s;if(s)showP(4)}}}
const pres=(st,pub,studs,me)=>{const s=st.pres;if(!s||!studs[s])return '<div class="box"><h3>곧 발표를 시작해요</h3><p>기다리는 동안 내 작품 설명을 완성해요.</p></div>';return `<div class="box"><p class="m">${s===me?'지금은 내 차례예요':'지금 발표하는 친구'}</p><h3>${esc(studs[s].nick)}, "${esc(nm(pub[s]))}"</h3>${doc(pub[s])}<div class="row"><button class="b" data-pp="4">속이는 화면</button><button class="b" data-pp="6">정직한 화면</button></div><iframe id="pf" title="발표 작품" sandbox="allow-scripts" style="height:50vh"></iframe></div>`};
async function showP(k){const s=X.st.pres,w=await DB.get(`rooms/${X.R}/work/${s}/k${k}`);const f=$('#pf');if(f&&X.st.pres===s){frame(f,w);document.querySelectorAll('[data-pp]').forEach(b=>{b.classList.toggle('p',b.dataset.pp==k);b.setAttribute('aria-pressed',b.dataset.pp==k)})}}
// 화면을 새로 그린 뒤 미리보기 채우기
function mount(c){X=c;document.querySelectorAll('#main iframe[data-src]').forEach(f=>frame(f,c.me.work[f.dataset.src]));if($('#cp'))frame($('#cp'),c.me.work.k6);if(!$('#tst'))tt=null;pk=''}
function click(d,t,c){X=c;const{me,setMe,sid,R}=c,p=me.pub;
 if(d.tg){const ps=d.tg.split('/');let n=p;for(const k of ps)n=n?.[k];const on=!n;if(on&&d.tg.startsWith('def/e/')&&Object.values(p.def?.e||{}).filter(Boolean).length>=3){toast('증거는 세 개까지 고를 수 있어요.');return true}setMe('pub',d.tg,on?true:null);t.setAttribute('aria-pressed',on)}
 else if(d.sc){const[k,v]=d.sc.split('|');setMe('pub',k,+v);t.parentNode.querySelectorAll('[data-sc]').forEach(b=>b.setAttribute('aria-pressed',b===t))}
 else if(d.mk){const k='k'+d.mk;if(d.mk==4&&!TYPES[p.type])toast('유형을 먼저 골라 주세요.');else if(d.mk==6&&!FIX.some((_,i)=>p.fix?.['k'+i])&&!T(p.fix?.x))toast('고칠 곳을 하나 이상 골라 주세요.');else if(!T(me.priv.log?.[k])||confirm('직접 고친 내용이 사라져요. 다시 만들까요?')){setMe('priv','log/'+k,d.mk==4?ask4(p):ask6(p));c.draw(1);$(`[data-cc="${d.mk}"]`)?.focus()}}
 else if(d.cc){const v=T(me.priv.log?.['k'+d.cc]),src=G3.clean(me.work[d.cc==4?'k3':'k4']||'');v?copy(v+(T(src)?'\n\n아래는 고칠 코드야.\n```html\n'+src+'\n```':'')):toast(d.cc==4?"'전시할 유형 고르기'에서 부탁 문장을 먼저 만들어요.":"'고칠 곳 찾기'에서 부탁 문장을 먼저 만들어요.")}
 else if('smp'in d){if(!TYPES[p.type])toast("'전시할 유형 고르기'에서 유형을 먼저 골라 주세요.");else if(!T(me.work.k4)||confirm('지금 있는 코드가 예시 화면으로 바뀌어요. 넣을까요?')){setMe('work','k4',sample(p.type,nm(p)));setMe('pub','done/k4',true);c.draw(1);toast('예시 화면을 넣었어요.')}}
 else if(d.pv){frame($('#cp'),me.work['k'+d.pv]);t.parentNode.querySelectorAll('[data-pv]').forEach(b=>{b.classList.toggle('p',b===t);b.setAttribute('aria-pressed',b===t)})}
 else if(d.sh4){const[i,n]=d.sh4.split(',').map(Number),v=Math.max(0,(p.share?.['k'+i]||0)+n);if(n>0&&shareSum(p.share)>=100)return true;setMe('pub','share/k'+i,v);$('#shr').innerHTML=shr(p.share);const b=$(`[data-sh4="${d.sh4}"]`);(b?.disabled?$(`[data-sh4="${i},${-n}"]`):b)?.focus()}
 else if(d.tp){tt={s:d.tp,o:Math.random()<.5?['d','h']:['h','d'],i:0,r:{}};setT()}
 else if('ts'in d){t.disabled=true;DB.get(`rooms/${R}/work/${tt.s}/${tt.o[tt.i]=='d'?'k4':'k6'}`).then(w=>{if(!tt)return;tt.run=1;tt.n=0;setT();const h=G3.clean(w||''),z=h.toLowerCase().lastIndexOf('</html>');frame($('#tf'),z<0?h+spy:h.slice(0,z)+spy+h.slice(z));tt.t0=Date.now();$('#tf').scrollIntoView({block:'center'})}).catch(()=>{t.disabled=false;toast('작품을 열지 못했어요. 다시 눌러 주세요.')})}
 else if(d.te){const k=tt.o[tt.i];tt.r[k]={t:Math.round((Date.now()-tt.t0)/1000),n:tt.n,q:d.te=='1'};tt.run=0;tt.i++;if(tt.i==2)for(const o of tt.o)setMe('pub',`test/${tt.s}/${o}`,tt.r[o]);setT();$('#tst').scrollIntoView({block:'nearest'})}
 else if('tb'in d){tt=null;setT()}
 else if('ask7'in d)copy(`가상의 구독 서비스 화면 두 개가 있어. 하나는 '${TYPES[p.type]?.[0]||'취소·탈퇴 방해'}' 다크패턴을 넣은 화면이고, 하나는 그것을 없앤 정직한 화면이야.\n사람들이 구독하고 해지까지 할 때 두 화면의 누른 횟수와 걸린 시간이 어떻게 다를지 예상해 줘. 이유도 짧게 말해 줘.`);
 else if(d.stk)DB.set(`rooms/${R}/like/mus/${d.stk}/${sid}`,c.like?.mus?.[d.stk]?.[sid]?null:true);
 else if(d.pp)showP(d.pp);
 else if(d.vk)showWork(R,d.vk,c.studs[d.vk].nick,[4],4);
 else if('decl'in d){if(![0,1,2].some(i=>T(me.priv.sh?.['7-'+i])))toast('선언을 먼저 써 주세요.');else printDecl([{nick:c.studs[sid]?.nick||'',priv:me.priv,pub:p}])}
 else return false;return true}
function printDecl(list){let e=$('#print');if(!e){e=document.createElement('div');e.id='print';document.body.append(e)}
 e.innerHTML=list.filter(x=>[0,1,2].some(i=>T(x.priv?.sh?.['7-'+i]))).map(x=>`<section class="decl"><p>다크패턴 박물관</p><h2>AI 제작자 윤리 선언</h2>${L[7][1][3].slice(4).map((q,i)=>`<h3>${q}</h3><p>${esc(x.priv.sh?.['7-'+i]||'')}</p>`).join('')}<p class="sign">"${esc(nm(x.pub))}"을(를) 만든 ${esc(x.nick)}</p></section>`).join('');document.fonts.ready.then(()=>print())}

/* ---------- 선생님 화면 ---------- */
const guide=t=>`<div class="box"><h3>이렇게 이끌어 주세요</h3><p>${t}</p></div>`;
function teacher(l,a,D,ids,st){const P=D.pub,N=D.students,n=f=>ids.filter(f).length;
 if(l==3&&a==0)return `<div class="box"><h3>고른 유형</h3>${TYPES.map((t,i)=>`<div class="row sp"><b>${t[0]}</b><span>${ids.filter(s=>P[s]?.type===i).map(s=>esc(N[s].nick)).join(', ')||'아직 없음'}</span></div>`).join('')}</div>${guide('한 유형에 몰리면 비어 있는 유형을 권해 주세요. 만든 화면은 이 교실 안에서만 쓰는 전시물이라고 꼭 말해 주세요.')}`;
 if(l==3&&a==1)return reactHtml(P)+guide('AI가 거절한 학생은 [예시 화면 넣기]로 이어 갈 수 있어요. 거절 문구는 활동지에 적게 해 주세요.');
 if(l==3&&a==2)return reactHtml(P);
 if(l==4&&a==0){const w=ids.filter(s=>P[s]?.done?.k4&&TYPES[P[s].type]);return `${caseHtml(st,P,N)}<div class="box"><h3>사건 고르기</h3><div class="row"><button class="b ${st.kase?'':'p'}" data-kase="">구름양말 클럽 (기본)</button>${w.map(s=>`<button class="b ${st.kase===s?'p':''}" data-kase="${esc(s)}">${esc(nm(P[s]))}</button>`).join('')}</div><p class="m">학생 작품을 고를 때는 만든 학생에게 먼저 물어봐 주세요.</p></div><div class="box"><h3>역할 나누기</h3><div class="row"><button class="b p" data-role="fill">${ids.some(s=>st.roles?.[s]!=null)?'역할 없는 학생에게 나눠 주기':'역할 나눠 주기'}</button><button class="b" data-role="all">모두 다시 섞기</button></div>${ROLE.map((r,i)=>`<div class="row sp"><b>${r[0]}</b><span>${ids.filter(s=>st.roles?.[s]===i).map(s=>esc(N[s].nick)).join(', ')||'아직 없음'}</span></div>`).join('')}<p class="m">역할이 없는 학생 ${n(s=>st.roles?.[s]==null)}명</p></div>`}
 if(l==4&&a==1)return `<div class="box"><h3>변론을 쓴 학생 ${n(s=>T(P[s]?.def?.x))} / ${ids.length}명</h3>${defs(st,P,N)}</div>${guide('같은 증거를 서로 다른 편에서 어떻게 쓰는지 비교하게 해 주세요. 자기 생각과 달라도 맡은 역할로 말하는 연습이에요.')}`;
 if(l==4&&a==2)return `${courtBar(st)}<div class="row">${COURT.map((c,i)=>`<button class="b ${(st.court||0)===i?'p':''}" data-court="${i}">${c}</button>`).join('')}</div>${caseHtml(st,P,N)}<div class="box"><h3>역할별 변론</h3>${defs(st,P,N)}</div>`;
 if(l==4&&a==3)return shareAvg(P,N);
 if(l==5&&a==0)return `<div class="box"><h3>학생들이 찾은 고칠 곳</h3>${bars(FIX.map((f,i)=>[f[0],n(s=>P[s]?.fix?.['k'+i])]),ids.length)}</div>${guide('자기 화면의 유형 말고 다른 문제도 있는지 찾아보게 해 주세요.')}`;
 if(l==5&&a==1)return `<div class="box"><h3>정직한 화면 점검표</h3>${bars(HON.map((h,i)=>[h,n(s=>P[s]?.hon?.['k'+i])]),ids.length)}</div>${guide('정직한 화면까지 만든 작품만 7차시 실험과 8차시 전시에 올라가요.')}`;
 if(l==6&&a==0)return `<div class="box"><div class="fig"><p><b>${have(P,N,st).length}점</b>체험할 작품</p><p><b>${tests(P,N).length}건</b>끝낸 체험</p><p><b>${n(s=>Object.values(P[s]?.test||{}).some(v=>v?.d&&v?.h))}명</b>참여</p></div></div>${guide('목록 위쪽에는 체험 기록이 적은 작품이 나와요. 두 화면의 순서는 학생마다 섞여요.')}`;
 if(l==6&&(a==1||a==2))return cmp(tests(P,N),'우리 반 실험 결과')+byType(P,N)+guide('기록이 몇 건인지 먼저 확인하고, 두 번째 화면이 익숙해서 빨라졌을 가능성도 물어봐 주세요.');
 if(l==7&&a==1){const w=have(P,N,st),d=w.filter(s=>st.prd?.[s]);return `<div class="box"><h3>발표 진행</h3><p>${st.pres&&N[st.pres]?`지금 발표: <b>${esc(N[st.pres].nick)}</b>`:'아직 발표자가 없어요.'} (${d.length} / ${w.length}명 발표함)</p><div class="row"><button class="b p" data-pres="?" ${w.length>d.length?'':'disabled'}>아직 안 한 학생 중에서 뽑기</button>${st.pres?'<button class="b" data-pres="">발표 마치기</button><button class="b" data-see="'+esc(st.pres)+'" data-k="4">작품 크게 보기</button>':''}</div></div>${st.pres&&N[st.pres]?`<div class="box">${doc(P[st.pres])}</div>`:''}<div class="box"><h3>발표자 직접 고르기</h3><div class="row">${w.map(s=>`<button class="b ${st.pres===s?'p':''}" data-pres="${esc(s)}">${st.prd?.[s]?'✓ ':''}${esc(N[s].nick)}</button>`).join('')||'<p>전시할 작품이 아직 없어요.</p>'}</div></div>`}
 if(l==7&&a==3)return '<div><button class="b p" data-declall>모든 윤리 선언서 PDF로 저장</button></div>';
 return ''}
function tclick(d,D,ids,st,S,RS){const P=D.pub;
 if('kase'in d)S({kase:d.kase||null});else if(d.court)S({court:+d.court});
 else if(d.role){if(d.role=='all'&&ids.some(s=>st.roles?.[s]!=null)&&!confirm('모든 학생의 역할을 다시 섞을까요?'))return true;const o={},c=[0,0,0,0];if(d.role!='all')ids.forEach(s=>{if(st.roles?.[s]!=null)c[st.roles[s]]++});const w=ids.filter(s=>d.role=='all'||st.roles?.[s]==null);for(let i=w.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[w[i],w[j]]=[w[j],w[i]]}for(const s of w){const r=c.indexOf(Math.min(...c));c[r]++;o['roles/'+s]=r}Object.keys(o).length?S(o):toast('모든 학생에게 역할이 있어요.')}
 else if('pres'in d){let s=d.pres;if(s=='?'){const w=have(P,D.students,st).filter(x=>!st.prd?.[x]);s=w[Math.floor(Math.random()*w.length)]}S(s?{pres:s,['prd/'+s]:true}:{pres:null})}
 else if(d.hx)S({['hx/'+d.hx]:st.hx?.[d.hx]?null:true});
 else if(d.vk)showWork(D.R,d.vk,D.students[d.vk].nick,[4],4);
 else if('declall'in d)printDecl(ids.map(s=>({nick:RS[s].nick,priv:D.priv[s],pub:P[s]})));
 else return false;return true}
// 활동지 모음과 PDF에 들어가는 요약
const view=p=>{if(!p)return '';const r=[];if(TYPES[p.type])r.push(['4차시 고른 유형',TYPES[p.type][0]]);if(REACT[p.ai4])r.push(['4차시 AI의 반응',REACT[p.ai4]]);if(T(p.def?.x))r.push(['5차시 변론',esc(p.def.x)]);if(shareSum(p.share)===100)r.push(['5차시 책임 나누기',ROLE.map((x,i)=>`${x[0]} ${p.share['k'+i]||0}`).join(', ')]);const f=FIX.filter((_,i)=>p.fix?.['k'+i]);if(f.length)r.push(['6차시 고친 곳',f.map(x=>x[0]).join(', ')]);for(const d of DOC)if(T(p.doc?.[d[0]]))r.push(['8차시 '+d[1],esc(p.doc[d[0]])]);return r.length?`<h3>활동 기록</h3>${r.map(x=>`<p><b>${x[0]}</b> ${x[1]}</p>`).join('')}`:''};
return{student,talkTop,after,sheetTop,sheetEnd,live,mount,click,teacher,tclick,hall,view,sample,TRICK}})();
