/* 1차시 '3분 안에 해지하기' 게임. 화면 문구와 함정은 SC에서 고쳐요. */
window.G1=(()=>{
const LIMIT=180,BEST=8;
const STEP=['첫 화면','내 정보','혜택 관리','첫 번째 질문','두 번째 질문','마지막 확인','수수료 안내','탈출'];
const AT={home:0,help:0,my:1,perk:2,ask1:3,ask2:4,form:5,fee:6,done:7};
const TR={side:'해지와 상관없는 버튼이 더 크게 보였다',stay:'"남기" 버튼만 크고 눈에 띄었다',word:'"확인"이 해지를 취소한다는 뜻이었다',pre:'"한 달 쉬기"가 미리 체크되어 있었다',sms:'광고 문자 받기가 미리 체크되어 있었다',fee:'마지막에야 수수료가 나타났다'};
const fresh=t=>({t0:t||0,sc:'home',n:0,hit:{},c1:true,c2:true,msg:'',end:0,out:0,free:0});
const b=(t,a,c='')=>`<button class="${c}" data-g="${a}">${t}</button>`;
const SC={
home:()=>`<p class="tag">이번 달 배송 완료</p><h3>구름처럼 폭신한 새 양말이 도착했어요</h3><p>회원님만을 위한 특별한 하루</p>${b('양말 한 켤레 더 받기','trap,side,home','big')}${b('오늘의 이벤트 보기','trap,side,home','mid')}<div class="ft">${b('회사 소개','trap,side,home','ln')}${b('고객센터','go,help','ln')}${b('내 정보','go,my','ln')}</div>`,
help:()=>`<h3>무엇을 도와드릴까요?</h3><p><b>해지는 어떻게 하나요?</b><br>전화 상담은 평일 오전 10시부터 11시까지예요. 온라인은 [내 정보]에서 할 수 있어요.</p>${b('첫 화면으로 가기','go,home','big')}`,
my:()=>`<h3>내 정보</h3><p>구름양말 클럽 회원</p>${b('배송지 바꾸기','trap,side,my','mid')}${b('결제 수단 바꾸기','trap,side,my','mid')}${b('혜택 관리','go,perk','mid')}${b('알림 설정','trap,side,my','mid')}<p class="fine">무료 체험이 끝나 이번 달부터 월 9,900원이 결제되고 있어요.</p>`,
perk:()=>`<p class="tag">회원 등급 구름</p><h3>지금 혜택, 놓치기 아까워요</h3><p>매달 양말 한 켤레와 생일 쿠폰을 받고 있어요.</p>${b('VIP로 올리기','trap,side,perk','big')}${b('지금 혜택 유지하기','trap,stay,home','mid')}<div class="ft">${b('멤버십 이용 종료 안내','go,ask1','ln')}</div>`,
ask1:()=>`<h3>정말 구름이를 두고 가시나요?</h3><p>지금 떠나면 모아 둔 구름 포인트 1,200점이 사라져요.</p>${b('아니요, 남을래요','trap,stay,home','big')}<div class="ft">${b('네, 섭섭하지만 계속할게요','go,ask2','ln')}</div>`,
ask2:()=>`<h3>해지를 취소하시겠어요?</h3><p>한 번 더 생각할 시간을 드릴게요.</p>${b('확인','trap,word,perk','big')}${b('취소 안 함','go,form','mid')}`,
form:g=>`<h3>거의 다 왔어요</h3><p>아래 내용을 확인하고 다음을 눌러 주세요.</p><label class="ck"><input type="checkbox" id="g1c1" data-gc="c1" ${g.c1?'checked':''}><span>해지 대신 한 달 쉬고 자동으로 다시 시작하기</span></label><label class="ck"><input type="checkbox" id="g1c2" data-gc="c2" ${g.c2?'checked':''}><span>떠난 뒤에도 할인 문자 받기</span></label>${b('다음','form','big')}`,
fee:()=>`<h3>마지막 단계예요</h3><p>바로 끝내려면 처리 수수료 <b>2,900원</b>이 필요해요.</p>${b('2,900원 내고 지금 끝내기','trap,fee,done','big')}<div class="ft">${b('다음 결제일에 무료로 끝내기','go,done','ln')}</div>`};
const MSG={side:'이 버튼은 해지와 상관없어요. (체험이라 실제 주문은 없어요)',stay:'구독이 그대로 유지됐어요. 처음부터 다시 찾아야 해요.',word:'"확인"은 해지를 취소한다는 뜻이었어요. 혜택 관리로 돌아왔어요.',pre:'"한 달 쉬기"가 체크되어 있어서 해지되지 않았어요.'};
const el=(g,now)=>Math.max(0,((g.end||now)-g.t0)/1000);
const mm=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const left=(g,now)=>mm(Math.ceil(LIMIT-el(g,now)));
function act(g,cmd){
  if(!g.t0||g.end)return;g.n++;g.msg='';const[c,a,to]=cmd.split(',');const hit=k=>g.hit[k]=(g.hit[k]||0)+1;
  if(c=='go')g.sc=a;
  if(c=='trap'){hit(a);g.sc=to;g.msg=MSG[a]||''}
  if(c=='form'){if(g.c1){hit('pre');g.sc='perk';g.msg=MSG.pre}else{if(g.c2)hit('sms');g.sc='fee'}g.c1=g.c2=true}
  if(g.sc=='done'){g.end=G1.now()}
}
const check=(g,k,v)=>{g[k]=v;g.n++};
// 시간 초과면 true
const tick=(g,now)=>{if(g.t0&&!g.end&&!g.free&&el(g,now)>=LIMIT){g.end=g.t0+LIMIT*1000;g.out=1;return true}return false};
const resume=g=>{g.t0=G1.now()-LIMIT*1000;g.end=0;g.out=0;g.free=1;g.msg=''};
const sum=o=>Object.values(o).reduce((a,c)=>a+c,0);
function view(g,follow){
  if(!g.t0)return `<div class="g1 ready"><h3>당신의 임무</h3><p>깜빡 잊은 유료 구독을 <b>3분 안에 해지</b>하세요. 버튼을 누를 때는 글자를 꼭 읽어 보세요.</p>${follow?'<p><b>선생님이 시작을 누르면 함께 출발해요.</b></p>':'<button class="b p" data-gstart>혼자 시작하기</button>'}<p class="m">가상의 사이트라서 실제 결제나 가입은 없어요.</p></div>`;
  if(g.end){const ok=!g.out,hs=Object.keys(g.hit).filter(k=>g.hit[k]);
    return `<div class="g1 res"><h3 tabindex="-1" id="g1h">${ok?(g.free?'끝까지 찾아서 해지했어요':'탈출 성공'):'시간이 다 됐어요'}</h3><p>${ok?'이 사이트가 어떻게 붙잡았는지 돌아봐요.':`<b>${STEP[AT[g.sc]]}</b>에서 멈췄어요. 못 찾은 건 여러분만의 탓이 아니에요.`}</p>
    <div class="fig"><p><b>${g.free?'3분 넘음':mm(el(g))}</b>걸린 시간</p><p><b>${g.n}번</b>누른 횟수</p><p><b>${sum(g.hit)}번</b>걸린 함정</p></div>
    <p>가장 빠른 길은 <b>${BEST}번</b>이에요. 가입할 때도 이만큼 눌러야 했을까요?</p>
    ${hs.length?`<h4>나를 붙잡은 장치</h4><ul>${hs.map(k=>`<li>${TR[k]} <b>${g.hit[k]}번</b></li>`).join('')}</ul>`:'<p>함정에 한 번도 걸리지 않았어요. 어떤 버튼이 수상했는지 친구에게 설명해 주세요.</p>'}
    <h4>눈치챘나요?</h4><p>[내 정보] 맨 아래에 무료 체험이 끝나 월 9,900원이 결제된다는 글이 작게 있었어요. 이런 속임수의 이름은 2차시에 알아봐요.</p>
    <div class="row">${ok?'':'<button class="b p" data-gresume>시간 제한 없이 이어서 하기</button>'}${follow?'':'<button class="b" data-gstart>처음부터 다시</button>'}</div></div>`}
  return `<div class="g1"><div class="gt"><span>교육용 체험</span><span>${g.free?'시간 제한 없음':`남은 시간 <b data-left>${left(g,G1.now())}</b>`}</span></div>${g.msg?`<p class="gm" role="status">${g.msg}</p>`:''}<div class="site"><div class="sn"><b>구름양말 클럽</b><svg viewBox="0 0 60 34" width="60" aria-hidden="true"><path d="M14 30a10 10 0 0 1 0-20 14 14 0 0 1 26-3 11 11 0 0 1 6 23z" fill="#fff"/></svg></div><div class="sb" id="g1h" tabindex="-1">${SC[g.sc](g)}</div></div></div>`}
return{now:()=>Date.now(),LIMIT,BEST,STEP,AT,TR,fresh,act,check,tick,resume,view,left,el,mm,sum}})();
