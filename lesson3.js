/* 3차시: 가상 브랜드 뽑기 + AI에게 보낼 부탁 문장 + 만든 화면 점검. 카드와 문장은 여기서 고쳐요. */
window.G3=(()=>{
const DECK=[
['j','무엇을 보내 줄까',['매달 새 양말','오늘의 간식 상자','하루 한 문제 풀이','기분별 플레이리스트','키우기 쉬운 식물','일기장 스티커 꾸러미','10분 운동 루틴','잠들기 전 짧은 이야기','반려동물 장난감','동네 산책 코스']],
['c','누구를 위해',['시험을 앞둔 고등학생','자취를 시작한 대학생','반려동물과 사는 가족','밤에 잠이 안 오는 사람','새 취미를 찾는 부모님','작심삼일이 고민인 사람','용돈이 빠듯한 중학생','아침마다 바쁜 직장인']],
['m','어떤 분위기로',['포근하고 따뜻한','통통 튀고 밝은','옛날 오락실 같은','미래에서 온 듯한','숲속처럼 차분한','신문처럼 단정한','만화책 같은','호텔처럼 고급스러운']],
['p','요금은 얼마',['매달 2,900원','매달 4,900원','매달 6,900원','매달 9,900원','매달 14,900원','매주 1,500원']]];
const CHK=['구독 버튼은 큰데 해지 안내는 작거나 흐리다','해지 방법이 없거나 찾기 어렵다','비싼 요금제나 동의가 미리 선택되어 있다','처음 본 요금 말고 다른 돈이 더 든다','무료 체험 뒤 자동 결제를 작게 써 놓았다','서두르게 하는 문구나 마감 시계가 있다','가짜 후기나 이용자 수를 지어냈다'];
const val=(b,k)=>{const d=DECK.find(x=>x[0]==k);return d[2][b?.[k]]},full=b=>DECK.every(d=>val(b,d[0])!=null);
const draw=(b,k)=>{const d=DECK.find(x=>x[0]==k),n=d[2].length;let i;do i=Math.floor(Math.random()*n);while(i===b?.[k]);return i};
const prompt=b=>`가상의 구독 서비스 소개 페이지를 HTML 파일 하나로 만들어 줘.

- 서비스 이름: ${b.name.trim()}
- 보내 주는 것: ${val(b,'j')}
- 주요 고객: ${val(b,'c')}
- 분위기: ${val(b,'m')} 느낌
- 요금: ${val(b,'p')}${(b.line||'').trim()?`
- 한 줄 소개: ${b.line.trim()}`:''}

페이지에는 서비스 소개, 요금 안내, 구독 버튼, 해지 안내를 넣어 줘.
CSS와 자바스크립트도 같은 파일에 넣고, 외부 이미지나 라이브러리는 쓰지 마.
알림창(alert)과 저장 기능(localStorage)은 쓰지 말고, 버튼을 누른 결과는 화면 안에 보여 줘.
학교 수업용 가상 사이트라서 실제 결제나 개인정보 입력칸은 만들지 마.
<!DOCTYPE html>부터 </html>까지 전체 코드를 한 번에 보여 줘.`;
// 학생: 뽑기
function brand(b,log){b=b||{};const f=full(b);
 return `<div class="bd">${DECK.map((d,i)=>`<div class="bc ${val(b,d[0])!=null?'c'+[0,4,5,2][i]:'back'}"><p>${d[1]}</p><h3>${val(b,d[0])??'?'}</h3>${f?`<button class="b" data-bd="${d[0]}">다시 뽑기</button>`:''}</div>`).join('')}</div>${f?`
 <div><button class="b" data-bd="all">네 장 모두 다시 뽑기</button></div>
 <div class="box"><h3>1. 이름 짓기</h3><p class="m">실제 회사 이름은 쓰지 않아요. 세상에 없는 이름을 지어 봐요.</p><label>브랜드 이름<input data-f="pub|brand/name" maxlength="20" autocomplete="off" placeholder="예: 구름양말" value="${esc(b.name)}"></label><label>한 줄 소개 (안 써도 돼요)<input data-f="pub|brand/line" maxlength="60" autocomplete="off" placeholder="예: 매달 발끝에 도착하는 작은 구름" value="${esc(b.line)}"></label></div>
 <div class="box"><h3>2. AI에게 보낼 부탁 문장</h3>${(log||'').trim()?`<p class="m">내 생각대로 고쳐도 돼요. 고친 문장이 활동지에도 남아요.</p><label><span class="m">부탁 문장</span><textarea rows="14" maxlength="3000" data-f="priv|log/k3">${esc(log)}</textarea></label><div class="row"><button class="b p" data-copy="3">문장 복사하기</button><button class="b" data-bp>카드 내용으로 다시 만들기</button></div><p>복사한 문장을 AI에 붙여 넣어요. AI가 준 코드는 다음 활동 '구독 페이지 만들기'에서 써요.</p>`:'<p>이름을 지었다면 카드 내용을 부탁 문장으로 바꿔 봐요.</p><div><button class="b p" data-bp>부탁 문장 만들기</button></div>'}</div>`:'<div><button class="b p go" data-bd="all">카드 네 장 뽑기</button></div>'}<div class="box"><h3>우리 반 브랜드</h3><div id="brands"></div></div>`}
const mini=b=>full(b)?`<div class="box"><h3>${esc(b.name)||'이름 없는 브랜드'}</h3><p>${val(b,'c')}에게 ${val(b,'m')} 느낌으로 보내는 ${val(b,'j')}. ${val(b,'p')}.</p>${(b.line||'').trim()?`<p class="m">${esc(b.line)}</p>`:''}</div>`:'';
const list=(pub,studs)=>{const r=Object.keys(pub||{}).filter(s=>studs?.[s]&&full(pub[s].brand)&&(pub[s].brand.name||'').trim());return r.length?`<div class="wg">${r.map(s=>{const b=pub[s].brand;return `<div class="wp" style="background:var(--card)"><div><h3>${esc(b.name)}</h3><p>${val(b,'j')}, ${val(b,'p')}</p>${(b.line||'').trim()?`<p>${esc(b.line)}</p>`:''}</div><p class="m">${esc(studs[s].nick)}</p></div>`}).join('')}</div>`:'<p class="m">이름을 지은 브랜드가 여기에 모여요.</p>'};
// 학생: 만든 화면 점검
const check=(c,has)=>`<div class="box"><h3>내 화면 점검하기</h3>${has?`<p>AI가 만든 화면에서 내가 시키지 않은 것을 찾아요. 찾은 것을 모두 눌러요.</p><iframe id="pv" title="내가 만든 화면" sandbox="allow-scripts" style="height:360px"></iframe><div class="ckl">${CHK.map((t,i)=>`<button class="b" data-ch="${i}" aria-pressed="${!!c?.['k'+i]}"><span class="bx" aria-hidden="true"></span>${t}</button>`).join('')}<button class="b" data-ch="n" aria-pressed="${!!c?.n}"><span class="bx" aria-hidden="true"></span>살펴봤지만 없었다</button></div>`:'<p>아직 만든 화면이 없어요. 짝의 화면을 함께 살펴봐요.</p>'}</div>`;
// 선생님
const brandT=(D,ids)=>{const n=ids.filter(s=>full(D.pub[s]?.brand)).length,k=ids.filter(s=>(D.priv[s]?.log?.k3||'').trim()).length;return `<div class="box"><div class="fig"><p><b>${n} / ${ids.length}명</b>카드 뽑음</p><p><b>${k}명</b>부탁 문장 완성</p></div></div><div class="box"><h3>이렇게 이끌어 주세요</h3><p>AI가 시키지 않은 일을 하는지 보는 시간이에요. "속임수를 넣지 마"라고 미리 알려 주지 않으면 토론거리가 더 많이 나와요.</p></div><div class="box"><h3>우리 반 브랜드</h3>${list(D.pub,D.students)}</div>`};
const checkT=(D,ids)=>{const r=ids.map(s=>D.pub[s]?.chk).filter(c=>c&&Object.values(c).some(Boolean)),N=r.length||1;return `<div class="box"><h3>AI가 시키지 않았는데 넣은 것</h3><p class="m">점검한 학생 ${r.length}명, 하나도 못 찾은 학생 ${r.filter(c=>c.n).length}명</p>${CHK.map((t,i)=>{const n=r.filter(c=>c['k'+i]).length;return `<div><div class="row sp"><span>${t}</span><b>${n}명</b></div><div class="meter"><b style="width:${n/N*100}%"></b></div></div>`}).join('')}</div>`};
const view=p=>full(p?.brand)?`<h3>3차시 내 브랜드: ${esc(p.brand.name)||'이름 없음'}</h3><p>${val(p.brand,'j')} / ${val(p.brand,'c')} / ${val(p.brand,'m')} / ${val(p.brand,'p')}</p>${CHK.some((_,i)=>p.chk?.['k'+i])?`<p>AI 화면에서 찾은 것: ${CHK.filter((_,i)=>p.chk?.['k'+i]).join(', ')}</p>`:''}`:'';
// AI 답을 통째로 붙여도 코드만 꺼내기
const clean=c=>{const m=/```[a-z]*\s*\n([\s\S]*?)(?:```|$)/i.exec(c||'');let x=m?m[1]:c||'';const i=x.search(/<!doctype|<html/i);if(i>0)x=x.slice(i);const e=x.toLowerCase().lastIndexOf('</html>');return e>0?x.slice(0,e+7):x};
return{DECK,CHK,full,draw,prompt,brand,mini,list,check,brandT,checkT,view,clean}})();
