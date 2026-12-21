(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const q=new URLSearchParams(location.search);
  // The approved workspace already has its own navigation and service picker.
  const embedded=q.get('embed')==='workspace' && window.parent!==window;
  if(embedded)document.documentElement.dataset.guideLayout='workspace';
  const languageNames=window.flexGuideLanguages.names;
  const normalize=value=>{
    const tag=String(value||'').toLowerCase();
    if(/^zh/.test(tag))return /hant|tw|hk|mo/.test(tag)?'zh-TW':'zh-CN';
    const base=tag.split('-')[0];
    return Object.hasOwn(languageNames,base)?base:null;
  };
  let saved;
  try{saved=localStorage.getItem('flex.language')}catch{}
  const offline=location.protocol==='file:';
  const preferred=offline?'ko':(navigator.languages||[navigator.language]).map(normalize).find(Boolean);
  let locale=normalize(q.get('lang'))||normalize(saved)||preferred||'en';
  const t=(ko,english)=>locale==='ko'?ko:window.flexGuideLanguages.text[english]?.[locale]??english;
  const pick=p=>t(p[0],p[1]);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const services={
    'e-shipping':['E-SHIPPING','주문 한 건이 한국 센터에 입고되어 운송사에 인계되는 과정을 따라가세요.','Follow an order from registration to carrier handover in Korea.'],
    'my-ship':['MY SHIP','한국 쇼핑몰 두 곳에서 직접 산 상품을 한 상자로 받아보세요.','Combine purchases from two Korean stores into one shipment to Paris.'],
    'my-buy':['MY BUY','구매할 상품 링크를 보내고 견적 확인부터 해외 수령까지 따라가세요.','Send a product link, check the quote and follow your purchase abroad.'],
    sourcing:['SOURCING','해외 공급처에 견적을 요청하고 우리 회사 명의로 수입하는 과정을 살펴보세요.','Source goods abroad and import them under your company’s name.'],
    prep:['PREP','아마존 입고 계획에 맞춰 상품 라벨을 준비하고 검수 수량을 확인하세요.','Prepare item labels and verify counts for an Amazon FBA shipment.'],
    recommerce:['RECOMMERCE','회수한 상품의 상태를 확인하고 재판매할 수량을 결정하세요.','Review returned goods and decide which units can go back on sale.'],
    import:['IMPORT','제휴사가 수입하는 상품의 공급 조건과 국내 분할 납품 결과를 확인하세요.','Review supply terms and split deliveries in Korea with a partner importer.']
  };
  const keys=['e-shipping','prep','recommerce','sourcing','import','my-buy','my-ship'];
  let code=keys.includes(q.get('service'))?q.get('service'):keys[0];
  const personal=k=>['my-ship','my-buy'].includes(k);
  const korean=k=>['sourcing','import'].includes(k);
  const title=k=>'FLEX '+services[k][0];
  const blank=k=>({index:0,profile:personal(k)?2:korean(k)?0:1,joined:0,choices:{},done:new Set()});
  const state=Object.fromEntries(keys.map(k=>[k,blank(k)]));
  const curr=()=>state[code];
  const mock=(name,body)=>`<section class="mock"><div class="mock-bar"><span>${esc(name)}</span><small>DEMO</small></div><div class="mock-body">${body}</div></section>`;
  const pairs=rows=>`<dl class="pairs">${rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  const btn=(a,txt,css='')=>`<button class="btn ${css}" data-act="${a}">${esc(txt)}</button>`;
  const option=(a,txt,on)=>`<button class="option" data-act="${a}" aria-pressed="${on}">${esc(txt)}</button>`;
  const field=(id,l,v,attr='')=>`<label>${esc(l)}<input autocomplete="off" id="${id}" value="${esc(v)}" ${attr}></label>`;
  const select=(id,l,options,i)=>`<label>${esc(l)}<select id="${id}">${options.map((x,j)=>`<option ${j===i?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
  function say(txt,success=true){
    const el=$('feedback');el.hidden=!txt;el.className=success?'good':'error';el.textContent=txt;
  }
  function mark(...clear){
    if(clear.length)clear.forEach(k=>curr().done.delete(k));
    else curr().done.add(current().key);
    drawSteps();
  }
  const express=window.createExpressGuide({t,esc,mock,pairs,btn,option,field,select,redraw:()=>render(false),say,mark,active:k=>code==='e-shipping'&&current().key===k});
  const signup={key:'signup',title:['고객 유형과 서비스 선택','Choose an account and service'],path:['홈페이지  ›  회원가입','Home  ›  Sign up'],text:['가입할 고객 유형과 국가를 선택한 다음 이용할 서비스를 고릅니다. 아래에서 예시 계정을 바꿔 보세요.','Choose an account type and country, then select a service. Try switching between the sample profiles.']};
  const verify={key:'verify',title:['이메일 인증과 로그인','Verify email and sign in'],path:['회원가입  ›  계정 정보','Sign up  ›  Account details'],text:['초대받은 이메일로 가입하고 인증 메일의 링크를 누른 뒤 로그인합니다. 여기서는 실제 비밀번호나 이메일을 입력하지 않습니다.','Use the invited email address, follow the verification link and sign in. No real credentials are used here.']};
  const finish={key:'finish',title:['이용 과정 돌아보기','Review the walkthrough'],path:['이용가이드  ›  요약','Guide  ›  Review'],text:['확인한 단계와 더 연습할 단계를 살펴보세요. 원하는 항목을 누르면 해당 화면으로 돌아갑니다.','Review what you have tried. Choose any step to return to that part of the exercise.']};
  const guides=Object.fromEntries(keys.map(k=>[k,[signup,verify,...(k==='e-shipping'?express.steps:window.flexGuideCases[k].map((step,i)=>({...step,key:'case'+i,path:step.sheet}))),finish]]));
  curr().index=Math.min(Math.max(0,(parseInt(q.get('step'),10)||1)-1),guides[code].length-1);
  const current=()=>guides[code][curr().index];
  let playing=false,timer,showAnswer=false;
  const profiles=()=>[t('기업·기관 · 한국','Business · Korea'),t('기업·기관 · 미국','Business · USA'),t('개인 · 프랑스','Individual · France')];
  const eligible=i=>i===0||(i===1&&!korean(code))||(i===2&&personal(code));
  function signUp(){
    const p=curr().profile;
    return mock(t('회원가입','Create an account'),
      `<h3>${t('어떤 계정으로 이용하시나요?','Which profile will you use?')}</h3><div class="options three">${profiles().map((x,i)=>option('profile'+i,x,p===i)).join('')}</div>`+
      pairs([[p===2?t('거주 국가','Country of residence'):t('소재 국가','Business location'),['KR','US','FR'][p]],[t('선택 서비스','Selected service'),title(code)]])+
      (eligible(p)?`<div class="actions">${btn('join',t('이 계정으로 가입 연습','Use this sample account'),'primary')}</div>`:
       `<p class="notice">${korean(code)?t('이 서비스는 한국 소재 기업·기관 계정으로 연습하세요.','Choose a Korea-based business for this service.'):t('개인 계정은 MY SHIP과 MY BUY를 이용할 수 있습니다. 이 서비스에는 기업·기관을 선택하세요.','Individuals can use MY SHIP or MY BUY. Choose a business for this service.')}</p>`));
  }
  function verification(){
    const personalAccount=curr().profile===2;
    const v=showAnswer?3:curr().joined;
    const labels=[t('가입하고 인증 메일 받기','Sign up and get email'),t('인증 링크 열기','Open verification link'),t('로그인하고 운영공간 열기','Sign in to the workspace'),t('✓ 로그인 완료','✓ Signed in')];
    return mock(t('초대 계정 예시','Invited account example'),
      pairs([[personalAccount?t('이름','Name'):t('기업명 · 담당자','Company · contact'),personalAccount?'Alex Demo':'DEMO TRADE · Alex'],[t('초대 이메일','Invitation email'),'alex@example.com']])+
      `<p class="helper">${t('비밀번호는 영문 대·소문자, 숫자, 특수문자를 조합해 12자 이상으로 설정하고 한 번 더 입력합니다. 이용약관과 개인정보 처리 내용을 확인하고 동의합니다.','Use at least 12 characters with upper and lowercase letters, a number and a symbol. Confirm it and review the terms and privacy notice.')}</p>`+
      `<div class="track">${[t('가입','Sign up'),t('이메일 인증','Verify email'),t('로그인','Sign in')].map((x,i)=>`<span class="${v>i?'on':''}">${v>i?'✓ ':''}${x}</span>`).join('')}</div>`+
      (v===3?`<p class="tip">${labels[v]} · ${title(code)}</p>`:`<div class="actions">${btn('verify',labels[v],'primary')}</div>`));
  }
  function decision(step){
    const selected=showAnswer?step.answer:curr().choices[step.key];
    const answers=step.choices.map((choice,i)=>`<button class="choice ${selected===i?(i===step.answer?'right':'wrong'):''}" aria-pressed="${selected===i}" data-act="answer${i}"><span class="num">${String.fromCharCode(65+i)}</span>${esc(pick(choice))}</button>`).join('');
    return mock(pick(step.sheet),pairs(step.rows.map(r=>r.map(pick)))+`<p class="question line">${esc(pick(step.question))}</p><div class="choices">${answers}</div>`);
  }
  function recap(){
    const items=guides[code].slice(0,-1);
    return mock(t('직접 해본 단계','Hands-on steps')+'  '+curr().done.size+' / '+items.length,
      `<div class="choices">${items.map((s,i)=>`<button class="choice ${curr().done.has(s.key)?'right':''}" data-go="${i}"><span class="num">${curr().done.has(s.key)?'✓':i+1}</span>${esc(pick(s.title))}</button>`).join('')}</div>`+
      `<p class="helper">${t('직접 실행하거나 정답을 선택한 항목만 체크됩니다. 자동 시연은 연습 기록에 포함되지 않습니다.','Checks reflect your own actions and correct answers. Auto-play does not mark a step complete.')}</p>`);
  }
  function drawSteps(){
    const steps=guides[code],s=curr();
    $('fraction').textContent=(s.index+1)+' / '+steps.length;
    $('progress').style.width=((s.index+1)*100/steps.length)+'%';
    $('rail').innerHTML=steps.map((item,i)=>`<button data-go="${i}" class="${s.done.has(item.key)?'done':''}" ${s.index===i?'aria-current="step"':''}><span>${s.done.has(item.key)?'✓':String(i+1).padStart(2,'0')}</span>${esc(pick(item.title))}</button>`).join('');
    $('jump').innerHTML=steps.map((item,i)=>`<option value="${i}" ${i===s.index?'selected':''}>${i+1}. ${esc(pick(item.title))}</option>`).join('');
  }
  function drawPlay(){
    $('autoplay').textContent=playing?t('Ⅱ  일시정지','Ⅱ  Pause'):t('▶  자동 시연','▶  Auto-play');
    $('autoplay').setAttribute('aria-pressed',String(playing));
  }
  function pause(){playing=false;clearTimeout(timer);drawPlay()}
  function render(move=true){
    const step=current(),s=curr();
    drawSteps();drawPlay();say('');
    $('actor').textContent=step.staff?t('FLEX 현장','Warehouse'):step.key==='finish'?t('복습','Review'):step.choices?t('고객 사례','Scenario'):t('고객','Customer');
    $('path').textContent=pick(step.path);
    $('lesson').textContent=pick(step.title);
    $('description').textContent=pick(step.text);
    $('prev').disabled=s.index===0;
    $('next').textContent=step.key==='finish'?t('처음으로 ↑','Start ↑'):t('다음 단계  →','Next step  →');
    let body=step.key==='signup'?signUp():step.key==='verify'?verification():step.key==='finish'?recap():step.choices?decision(step):express.render(step.key);
    if(step.key==='signup'&&code==='recommerce')body=`<p class="notice">${t('고객은 담당자와 기준을 협의하고 결과 보고서를 받습니다. 창고 작업은 FLEX가 진행합니다.','Agree on criteria with your contact and review the report. FLEX handles all warehouse actions.')}</p>`+body;
    $('simulation').innerHTML=body;
    if(step.choices){
      const chosen=showAnswer?step.answer:s.choices[step.key];
      if(chosen!=null)say(pick(chosen===step.answer?step.feedback:step.hint),chosen===step.answer);
    }
    try{history.replaceState(null,'','?service='+code+'&lang='+locale+'&step='+(s.index+1)+(embedded?'&embed=workspace':''))}catch{}
    if(move){
      const target=matchMedia('(max-width:800px)').matches?document.querySelector('.desk'):$('tour');
      target.scrollIntoView({block:'start'});
      if(!playing)$('lesson').focus({preventScroll:true});
    }
  }
  function go(idx,auto=false,move=true){
    if(!auto)pause();
    showAnswer=false;
    const s=curr();
    if(idx>0&&!eligible(s.profile)){s.profile=blank(code).profile;s.joined=0}
    s.index=Math.max(0,Math.min(idx,guides[code].length-1));
    render(move);
  }
  function play(){
    if(playing){pause();return}
    if(!eligible(curr().profile)){curr().profile=blank(code).profile;render(false)}
    if(current().key==='finish')go(0);
    playing=true;
    const run=()=>{
      if(!playing)return;
      const step=current();
      if(step.key==='finish'){pause();render();return}
      drawPlay();
      timer=setTimeout(()=>{
        if(!playing)return;
        showAnswer=true;
        const cues={
          signup:t('가입 예시 · {profile} → {service}','Sign-up example · {profile} → {service}').replace('{profile}',profiles()[curr().profile]).replace('{service}',title(code)),
          flight:t('운항일, 도착 국가, MAWB 번호를 대조한 뒤 저장합니다.','Confirm the flight date, country and MAWB before saving.'),
          order:t('주문번호가 같으면 품목별 금액을 합해 주문 한 건으로 등록합니다.','Items sharing an order number are grouped into one order.'),
          manifest:t('주문별 내역과 품목별 내역을 엑셀의 두 시트에서 확인합니다.','Check orders and line items on separate sheets in the draft.'),
          settle:t('기본 청구 건수와 인계 완료 주문 건수가 같습니다.','The base count matches the orders handed over.')
        };
        if(code==='e-shipping')express.preview(step.key);
        render(false);
        if(cues[step.key])say(cues[step.key]);
        timer=setTimeout(()=>{go(curr().index+1,true,false);run()},4400);
      },3600);
    };
    document.querySelector('.desk').scrollIntoView({block:'start'});run();
  }
  function manual(){
    const rows=[
      [t('가입 후 바로 서비스를 이용할 수 있나요?','Can I use the service immediately?'),t('초대된 이메일로 가입하고 이메일 인증을 마치세요. 원하는 서비스가 보이지 않으면 가입한 고객 유형과 국가를 확인하세요. E-SHIPPING은 별도 조건 협의와 이용 승인이 필요합니다.','Sign up with your invited email and verify it. If a service is missing, check your account type and country. E-SHIPPING also requires agreement on terms and approval.')]
    ];
    if(code==='e-shipping'){
      rows.push([t('한 주문에 여러 상품이 있으면 어떻게 등록하나요?','How do I register multiple items in one order?'),t('직접 입력에서는 품목 추가를 누릅니다. 엑셀은 주문번호, 수취인, 배송지와 통화를 동일하게 유지하고 품목마다 한 행씩 입력하세요. 수량과 개당 신고금액, 원산지는 품목별로 구분합니다.','Use Add item. For Excel, keep order number, recipient, address and currency identical across rows. Enter quantity, unit value and origin for each item separately.')],
        [t('입고 라벨과 LAST MILE 송장은 어떻게 다른가요?','How do inbound and last-mile labels differ?'),t('입고 라벨은 한국 센터에서 주문과 실물을 대조할 때 씁니다. LAST MILE 송장은 도착지 배송용으로, 계약상 필요한 경우에만 매칭합니다. 불일치하면 오류 확인에서 주문과 사유를 조회하세요.','Inbound labels identify parcels at the Korean warehouse. Last-mile labels are for destination delivery when required by your agreement. Look up mismatches in Exceptions.')],
        [t('적하목록과 정산서에서 무엇을 확인하나요?','What should I check on the manifest and statement?'),t('BAG 마감 또는 출고 기록이 있는 주문은 적하목록 초안에서 BAG·MAWB와 품목을 대조합니다. 정산서는 계약 단가, 집계 기간, 실제 인계 건수와 추가 작업을 확인하세요.','Once the BAG is closed or the order dispatched, compare BAG, MAWB and items with your draft. Match the billing period, agreed rates, handovers and extra work to the statement.')]);
    }else for(const step of window.flexGuideCases[code])rows.push([pick(step.question),pick(step.choices[step.answer])+' — '+pick(step.feedback)]);
    $('topics').innerHTML=rows.map(([a,b])=>`<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join('');
  }
  function filmInfo(){
    const language=personal(code)?'en':code==='sourcing'||code==='e-shipping'?(locale==='ko'?'ko':'en'):'ko';
    const type=code==='e-shipping'?'origin-flow':'workflow';
    return {src:'FLEX-'+code.toUpperCase()+'-'+type+'-'+language+'.mp4',lang:language==='en'?t('영어','English'):t('한국어','Korean')};
  }
  const serviceNotes = {
  "e-shipping": [
    [
      "운영대행형과 시스템 이용형",
      "Managed operations and software access",
      "운영대행형은 합의한 범위에서 FLEX가 한국 출발지 입고·계측·라벨·분류·포장과 운송사 인계를 맡습니다. 시스템 이용형은 자체 센터와 작업 인력을 보유한 물류사가 직접 운영하는 방식입니다. 별도 도입 상담과 계약을 거치며 권한·연동·이용료는 협의합니다.",
      "With managed operations, FLEX performs agreed origin tasks in Korea, from receiving and measurement through labeling, sorting, packing and carrier handover. With software access, logistics providers run their own facilities with their own staff. A separate consultation and contract cover permissions, integrations and fees."
    ],
    [
      "주문 등록부터 운송사 인계까지",
      "From order entry to carrier handover",
      "직접 등록은 품목 추가, 엑셀 일괄 등록은 같은 주문번호로 품목별 행을 사용하세요. 같은 주문의 수취인·배송지·통화는 동일하게 유지하고 수량·개당 신고금액·원산지는 품목별로 입력합니다. WMS에서 입고 대조, 계측, 라벨 확인, BAG·MAWB 연결, 포장과 운송사 인계를 확인하세요.",
      "Use Add item for manual entry or one Excel row per item under the same order number. Keep the recipient, address and currency consistent. Enter quantity, declared unit value and origin per item. Check receiving, measurement, labels, BAG and MAWB linkage, packing and carrier handover in the WMS."
    ],
    [
      "수출신고 데이터 지원",
      "Export declaration data",
      "수출신고와 항공 적하목록에 필요한 주문·품목·운송 데이터를 준비할 수 있습니다. 신고 제출 주체와 대행 범위는 도입 상담에서 확인하세요.",
      "Prepare order, item and transport data for export declarations and air cargo manifests. Confirm the filing party and scope of assistance during onboarding."
    ]
  ],
  "my-ship": [
    [
      "바로배송·모아배송·보관 후 결정",
      "Direct, consolidated or stored shipping",
      "서비스가 열리고 대시보드에 창고 주소와 사서함 번호가 모두 표시된 뒤 상품을 보내세요. 국내 운송장과 품목을 등록합니다. 바로배송은 한 택배, 모아배송은 여러 택배를 함께 보냅니다. 보관 후 결정은 입고 후 내 보관함에서 신청합니다.",
      "Wait until service is available and both the warehouse address and mailbox number appear before sending goods. Register domestic tracking and item details. Direct shipping sends one parcel, consolidation combines parcels, and you can also decide after storage."
    ],
    [
      "입고·검수·포장",
      "Receiving, inspection and packing",
      "바로배송은 입고와 작업 조건이 맞으면 단건 출고 요청을 준비합니다. 모아배송은 전량 입고·검수가 끝나면 접수됩니다. 원박스 합포장, 개봉 합포장, 단독 재포장과 기본 사진 등 요청한 작업은 주문관리에서 확인하세요.",
      "Direct shipping prepares one shipment once receiving and work conditions are met. Consolidation is queued after all registered parcels arrive and pass inspection. Check the requested packaging and photos in Orders."
    ],
    [
      "창고 작업료와 국제 운임",
      "Warehouse fees and international freight",
      "보관은 45일 무료이며 이후 박스당 하루 $0.90입니다. 원박스 합포장 $1.80, 개봉 합포장·단독 재포장 각 $2.70, 기본 사진 $1.35가 박스당 적용됩니다. 포장·계측 후 운송사와 최종 견적을 확인하세요. UPS 유류할증료 실비는 선결제 견적에 포함됩니다. 도착지에서 별도로 부과되는 관세·세금은 수취인 부담입니다.",
      "Storage is free for 45 days, then $0.90 per box per day. Per box, original-box consolidation is $1.80, unboxed consolidation or individual repacking is $2.70, and basic photos are $1.35. Review carriers and the final quote after packing and measurement. UPS fuel surcharge at cost is included before payment. The recipient pays duties and taxes billed separately at destination."
    ]
  ],
  "my-buy": [
    [
      "구매 요청·견적 승인·결제",
      "Purchase request, quote and payment",
      "한국 상품 링크, 옵션, 수량을 입력합니다. 상품대금·국내배송비·구매대행료 견적을 확인해 승인하세요. 실제 이용 시 FLEX가 결제를 확인한 뒤 구매합니다. 준비 중 안내와 가상 테스트 화면에서는 실제 결제나 발주가 진행되지 않습니다.",
      "Enter the Korean product link, options and quantity. Review and approve the product cost, domestic delivery and service fee. For live orders, FLEX purchases after confirming payment. Preparation and simulation screens do not take payments or place purchases."
    ],
    [
      "MY SHIP 연결과 결합 할인",
      "MY SHIP linking and combined discount",
      "구매 완료 후 국내 운송장이 연결되면 MY SHIP에서 입고와 배송을 확인할 수 있습니다. 표준 구매대행료는 $2.99 + 상품대금의 5.5%입니다. MY BUY 연계 박스가 포함된 배송 견적에는 $1.00 이상 할인 또는 조건에 따른 개봉 합포장비 할인(연계 박스 최대 3개)이 적용됩니다. 실제 할인과 국제 운임은 배송 견적에서 확인하세요.",
      "After purchase, domestic tracking links the parcel to MY SHIP. The standard purchase fee is $2.99 plus 5.5% of the product value. A MY SHIP quote with linked MY BUY boxes includes at least $1.00 off or eligible unboxed consolidation savings for up to three linked boxes. Check the shipping quote for the actual discount and freight."
    ]
  ],
  "sourcing": [
    [
      "기업 소싱부터 발주까지",
      "From business sourcing to purchase order",
      "상품 사양·목표 수량·납기·희망 조건을 전달합니다. 해외 공급처의 단가·최소 주문 수량·납기와 구매대행 범위를 확인한 뒤 발주를 진행합니다. 국내 기업 고객은 자사 명의로 수입에 필요한 서류와 업무 담당자를 사전에 확인하세요.",
      "Share specifications, quantities, timeline and requirements. Agree on supplier pricing, minimum order quantities, lead time and purchasing support before ordering. Korean business customers should confirm documents and responsibilities for importing under their own name."
    ]
  ],
  "prep": [
    [
      "플랫폼 입고 준비와 출고 확인",
      "Platform inbound preparation and dispatch",
      "입고 예정 상품·수량을 등록하고 아마존 등 플랫폼의 입고 계획과 상품 라벨을 전달하세요. 센터는 실입고·검수 수량을 대조하고 합의한 라벨·포장 기준으로 작업합니다. 출고 후 운송사 인계와 작업 내역을 확인하세요.",
      "Register expected products and quantities and provide the platform inbound plan and item labels, such as Amazon FBA labels. The warehouse reconciles counts and follows agreed labeling and packing instructions. Review carrier handover and work records after dispatch."
    ]
  ],
  "import": [
    [
      "제휴 수입과 국내 납품",
      "Partner importing and domestic delivery",
      "상품·수량·국내 납품지·희망 일정을 알려주세요. 제휴 수입업체와 수입자 명의, 필요한 인증·서류, 비용·결제·납품 조건을 견적과 계약에서 확인합니다. 분할 납품은 합의한 일정과 수량별로 대조하세요.",
      "Share goods, quantities, delivery addresses and dates in Korea. Confirm the partner importer of record, certifications, documentation, charges, payment and delivery terms in the quote and contract. Reconcile split deliveries with the agreed dates and quantities."
    ]
  ],
  "recommerce": [
    [
      "반품 검수와 후속 처리",
      "Return inspection and follow-up",
      "반품 예정 수량과 판정 기준을 전달합니다. 실입고 수량과 상품 상태를 확인한 뒤 재입고 가능·재포장 필요·보류로 분류합니다. 보류 사유와 고객 지시를 확인하고 재포장 작업 및 결과를 기록합니다.",
      "Supply expected return quantities and inspection criteria. Reconcile receipt counts and condition, then classify items as restockable, needing repacking or on hold. Review hold reasons and customer instructions before recording repacking results."
    ]
  ]
};
  const serviceNoteHeading = {"ko":"서비스 이용 안내","en":"How the service works","ja":"ご利用案内","zh-CN":"服务使用说明","zh-TW":"服務使用說明","de":"So funktioniert der Service","fr":"Utiliser le service","es":"Cómo funciona el servicio","ru":"Как пользоваться услугой"};
  const localizedServiceNotes = {
    "ja": {
      "e-shipping": [
        [
          "運用代行とシステム利用",
          "運用代行では、合意した範囲でFLEXが韓国の出荷拠点で入庫、計測、ラベル貼付、仕分け、梱包、運送会社への引き渡しを行います。システム利用では、物流会社が自社の拠点とスタッフで作業します。導入には個別の相談と契約が必要です。権限、連携、利用料は個別に協議します。"
        ],
        [
          "注文登録から運送会社への引き渡しまで",
          "手入力では「商品を追加」を選びます。Excelで一括登録する場合は、同じ注文番号で商品ごとに1行ずつ入力します。受取人、配送先、通貨は注文内で統一し、数量、1点あたりの申告価格、原産国は商品ごとに入力してください。WMSで入庫照合、計測、ラベル確認、BAGとMAWBの紐付け、梱包、引き渡しを確認できます。"
        ],
        [
          "輸出申告用データの準備",
          "輸出申告や航空貨物の積荷目録に必要な注文、商品、輸送データを準備できます。申告を提出する主体と代行の範囲は導入相談時にご確認ください。"
        ]
      ],
      "my-ship": [
        [
          "個別発送・まとめ発送・保管後に決定",
          "サービスの利用開始後、ダッシュボードに倉庫住所と専用ボックス番号の両方が表示されてから商品をお送りください。韓国内の追跡番号と商品情報を登録します。個別発送では荷物を1個ずつ、まとめ発送では複数を一緒に送ります。保管後に決める場合は、入庫後に保管一覧から申請します。"
        ],
        [
          "入庫確認・検品・梱包",
          "個別発送は、入庫と作業条件が整い次第、1個口の出荷手続きを準備します。まとめ発送は、すべての荷物の入庫と検品が完了してから受け付けます。元の箱を残す同梱、開梱しての同梱、個別の詰め替え、基本写真などの依頼内容は注文管理で確認できます。"
        ],
        [
          "倉庫作業料と国際送料",
          "保管は45日間無料で、以降は1箱1日あたり0.90米ドルです。元の箱を残す同梱は1箱1.80米ドル、開梱しての同梱と個別の詰め替えは各2.70米ドル、基本写真は1.35米ドルです。梱包・計測後に運送会社と最終見積もりをご確認ください。UPSの燃油サーチャージは実費で前払いの見積もりに含まれます。配送先で別途請求される関税や税金は受取人負担です。"
        ]
      ],
      "my-buy": [
        [
          "購入依頼・見積もり承認・お支払い",
          "韓国商品のリンク、オプション、数量を入力します。商品代、韓国内送料、購入代行手数料を確認して見積もりを承認してください。実際のサービスでは、FLEXが入金確認後に購入します。準備中やシミュレーションの画面では、決済や発注は行われません。"
        ],
        [
          "MY SHIPとの連携と併用割引",
          "購入後、韓国内の追跡番号が登録されると、MY SHIPで入庫と配送状況を確認できます。標準の購入代行手数料は2.99米ドル＋商品代の5.5％です。MY BUY連携の箱が含まれる送料見積もりには、1.00米ドル以上の割引、または条件に応じて開梱しての同梱作業料の割引（連携箱は最大3箱）が適用されます。割引額と国際送料は配送見積もりをご確認ください。"
        ]
      ],
      "sourcing": [
        [
          "法人向け調達から発注まで",
          "商品仕様、希望数量、納期、取引条件をお知らせください。海外仕入先の単価、最低発注数量、納期、購入代行の範囲を確認してから発注します。韓国の法人のお客様は、自社名義で輸入する際の必要書類と担当者を事前にご確認ください。"
        ]
      ],
      "prep": [
        [
          "販売先への入庫準備と出荷確認",
          "入庫予定の商品と数量を登録し、Amazonなどの入庫計画と商品ラベルをお送りください。倉庫で実際の入庫数と検品数を照合し、合意した基準でラベル貼付と梱包を行います。出荷後は運送会社への引き渡しと作業履歴をご確認ください。"
        ]
      ],
      "import": [
        [
          "提携先による輸入と韓国内納品",
          "商品、数量、韓国内の納品先と希望日程をお知らせください。見積もり・契約時に提携輸入業者と輸入者名義、必要な認証と書類、費用、支払い、納品条件を確認します。分納の場合は、合意した日程と数量を照合してください。"
        ]
      ],
      "recommerce": [
        [
          "返品の検品とその後の処理",
          "返品予定数と判定基準をお知らせください。入庫数と商品の状態を確認し、再入庫可、再梱包が必要、保留に分類します。保留理由とお客様からの指示を確認し、再梱包の作業と結果を記録します。"
        ]
      ]
    },
    "zh-CN": {
      "e-shipping": [
        [
          "运营代管与系统使用",
          "运营代管由 FLEX 按约定范围在韩国始发地处理入库、称重测量、贴标、分拣、打包和承运商交接。系统使用由物流企业在自有仓库安排人员操作，需单独咨询并签订合同，账号权限、对接方式和使用费另行商定。"
        ],
        [
          "从订单登记到承运商交接",
          "手动填写时可添加商品。通过 Excel 批量登记时，同一订单号下每种商品占一行，收件人、收货地址和币种保持一致，数量、单件申报价值和原产地按商品填写。可在 WMS 核对入库、测量、标签、BAG 与 MAWB 关联、打包和交接。"
        ],
        [
          "出口申报数据支持",
          "可整理出口申报及航空货运舱单所需的订单、商品和运输数据。请在咨询时确认申报提交方和代办范围。"
        ]
      ],
      "my-ship": [
        [
          "单件直发、合并发货或入库后决定",
          "服务开通且控制台同时显示仓库地址和专属收件编号后，再寄送商品。登记韩国境内运单和商品信息。单件直发适用于一个包裹，合并发货可将多个包裹一起寄出。如需入库后再决定，可在仓储清单中申请。"
        ],
        [
          "入库、验货与打包",
          "满足入库和作业条件后，系统为单件直发准备出库申请。合并发货在所有包裹入库并完成验货后受理。保留原箱合箱、拆箱合箱、单件重新包装和基础拍照等项目可在订单管理中查看。"
        ],
        [
          "仓库作业费与国际运费",
          "仓储前45天免费，此后每箱每天0.90美元。每箱保留原箱合箱1.80美元，拆箱合箱和单件重新包装各2.70美元，基础拍照1.35美元。打包和测量后请确认承运商和最终报价。UPS 燃油附加费按实际成本计入预付报价。目的地另行征收的关税和税费由收件人承担。"
        ]
      ],
      "my-buy": [
        [
          "提交代购、确认报价与付款",
          "填写韩国商品链接、规格选项和数量。核对商品金额、韩国境内运费和代购服务费后批准报价。正式服务中，FLEX 确认收款后才会购买。服务筹备页和模拟页不会实际扣款或下单。"
        ],
        [
          "关联 MY SHIP 与组合优惠",
          "采购完成并关联韩国境内运单后，可在 MY SHIP 查询入库和配送。标准代购费为2.99美元加商品金额的5.5%。含 MY BUY 关联箱的配送报价可享至少1.00美元优惠，或按条件减免拆箱合箱费，最多适用3个关联箱。实际优惠和国际运费以配送报价为准。"
        ]
      ],
      "sourcing": [
        [
          "企业采购寻源与下单",
          "请提供产品规格、目标数量、交期和采购条件。确认海外供应商的单价、最低订购量、交期与代购范围后安排下单。韩国企业客户应提前确认以本公司名义进口所需的文件和经办人。"
        ]
      ],
      "prep": [
        [
          "平台入库准备与发货确认",
          "登记预计入库的商品及数量，并提供亚马逊等平台的入库计划和商品标签。仓库核对实收和验货数量，按约定要求贴标和打包。发货后可核对承运商交接和作业记录。"
        ]
      ],
      "import": [
        [
          "合作方进口与韩国境内交付",
          "请提供商品、数量、韩国境内交货地址和期望日期。在报价和合同阶段，与合作进口商确认进口主体、认证和文件、费用、付款及交货条件。分批交货时请按约定日期和数量核对。"
        ]
      ],
      "recommerce": [
        [
          "退货验货与后续处理",
          "请提供预计退货数量和判定标准。核对实际入库数量并检查商品状态后，分为可重新入库、需重新包装和暂缓处理。确认暂缓原因与客户指示后，记录重新包装工作及结果。"
        ]
      ]
    },
    "zh-TW": {
      "e-shipping": [
        [
          "營運代管與系統使用",
          "營運代管由 FLEX 依約定範圍在韓國出貨端處理入庫、秤重測量、貼標、分揀、包裝及交接給承運商。系統使用是由物流業者安排自有倉庫和人員操作，須另行諮詢及簽約，帳號權限、串接方式和使用費依個別協議確認。"
        ],
        [
          "從訂單登錄到承運商交接",
          "手動登錄時可新增品項。使用 Excel 批次登錄時，同一訂單編號下每個品項各填一列，收件人、地址與幣別須一致，數量、單件申報價值及原產地依品項填寫。可在 WMS 核對入庫、計量、標籤、BAG 與 MAWB 的關聯、包裝和交接。"
        ],
        [
          "出口申報資料協助",
          "可整理出口申報及航空貨物艙單所需的訂單、品項和運輸資料。請於導入諮詢時確認負責申報的單位與代辦範圍。"
        ]
      ],
      "my-ship": [
        [
          "單件直寄、集運或入庫後決定",
          "服務開放且儀表板同時顯示韓國倉庫地址和專屬收件編號後，再寄送商品。請登錄韓國境內運單與品項。單件直寄寄送一件包裹，集運可合寄多件。入庫後再決定時，可從倉儲清單申請。"
        ],
        [
          "入庫、驗貨與包裝",
          "入庫及作業條件齊備後，單件直寄會準備出貨申請。集運則在所有包裹入庫並完成驗貨後受理。保留原箱合箱、拆箱合箱、單件重新包裝及基本拍照等項目，可在訂單管理查看。"
        ],
        [
          "倉儲作業費與國際運費",
          "寄存前45天免費，之後每箱每天0.90美元。每箱保留原箱合箱1.80美元，拆箱合箱及單件重新包裝各2.70美元，基本拍照1.35美元。包裝計量後請確認承運商及最終報價。UPS 燃油附加費按實際成本列入預付報價。目的地另收的關稅及稅費由收件人負擔。"
        ]
      ],
      "my-buy": [
        [
          "申請代購、確認報價及付款",
          "填寫韓國商品連結、規格選項和數量。確認商品款、韓國境內運費及代購服務費後核准報價。正式服務中，FLEX 確認收款後才會採購。籌備或模擬畫面不會實際扣款或下單。"
        ],
        [
          "連結 MY SHIP 與組合優惠",
          "採購完成並連結韓國境內運單後，可在 MY SHIP 查看入庫及配送。標準代購費為2.99美元加商品款的5.5%。含 MY BUY 連結箱的配送報價可享至少1.00美元優惠，或依條件減免拆箱合箱費，最多適用3個連結箱。實際優惠及國際運費以配送報價為準。"
        ]
      ],
      "sourcing": [
        [
          "企業尋源到下單",
          "請提供商品規格、目標數量、交期及採購條件。確認海外供應商的單價、最低訂購量、交期和代購範圍後再下單。韓國企業客戶應先確認以自己公司名義進口所需的文件和經辦人。"
        ]
      ],
      "prep": [
        [
          "平台入庫準備與出貨確認",
          "請登錄預計入庫的商品和數量，並提供亞馬遜等平台的入庫計畫及商品標籤。倉庫核對實收和驗貨數量，按約定要求貼標與包裝。出貨後可確認承運商交接及作業紀錄。"
        ]
      ],
      "import": [
        [
          "合作方進口與韓國境內交貨",
          "請提供商品、數量、韓國境內交貨地址和希望日期。在報價與簽約階段，和合作進口商確認進口人、所需認證和文件、費用、付款及交貨條件。分批交貨時，請核對約定日期與數量。"
        ]
      ],
      "recommerce": [
        [
          "退貨驗收與後續處理",
          "請提供預計退貨數量和判定標準。核對實際入庫量及商品狀態後，分類為可重新入庫、需要重新包裝或暫緩處理。確認暫緩原因和客戶指示後，記錄重新包裝的作業與結果。"
        ]
      ]
    },
    "de": {
      "e-shipping": [
        [
          "Operative Abwicklung und Softwarenutzung",
          "Bei der operativen Abwicklung übernimmt FLEX die vereinbarten Arbeiten am Versandstandort in Korea: Warenannahme, Vermessung, Etikettierung, Sortierung, Verpackung und Übergabe an den Frachtführer. Bei der Softwarenutzung arbeiten Logistikunternehmen mit ihrem eigenen Lager und Personal. Zugriffsrechte, Schnittstellen und Gebühren werden nach einer separaten Beratung vertraglich vereinbart."
        ],
        [
          "Von der Auftragserfassung bis zur Übergabe",
          "Fügen Sie bei manueller Eingabe weitere Artikel hinzu. Erfassen Sie beim Excel-Import pro Artikel eine Zeile mit derselben Auftragsnummer. Empfänger, Lieferadresse und Währung bleiben je Auftrag gleich. Stückzahl, Zollwert pro Stück und Ursprung geben Sie je Artikel an. Im WMS prüfen Sie Wareneingang, Maße, Etiketten, BAG- und MAWB-Zuordnung, Verpackung und Übergabe."
        ],
        [
          "Daten für die Ausfuhranmeldung",
          "Sie können Bestell-, Artikel- und Transportdaten für die Ausfuhranmeldung und das Luftfrachtmanifest vorbereiten. Klären Sie bei der Einführung, wer die Anmeldung einreicht und welche Unterstützung vereinbart wird."
        ]
      ],
      "my-ship": [
        [
          "Einzelversand, Sammelversand oder später entscheiden",
          "Versenden Sie Waren erst, wenn der Dienst verfügbar ist und im Dashboard sowohl die Lageradresse als auch Ihre persönliche Empfangsnummer stehen. Erfassen Sie die koreanische Sendungsnummer und die Artikel. Beim Einzelversand geht ein Paket auf den Weg, beim Sammelversand mehrere zusammen. Wenn Sie später entscheiden möchten, stellen Sie den Antrag nach Wareneingang in der Lagerübersicht."
        ],
        [
          "Wareneingang, Prüfung und Verpackung",
          "Sobald die Ware eingegangen ist und die Arbeitsbedingungen erfüllt sind, wird der Einzelversand vorbereitet. Sammelversand wird angenommen, sobald alle Pakete eingegangen und geprüft sind. In der Auftragsverwaltung sehen Sie die gewählten Leistungen wie Bündelung mit oder ohne Originalkartons, Neuverpackung einzelner Pakete und einfache Fotos."
        ],
        [
          "Lagergebühren und internationale Frachtkosten",
          "Die ersten 45 Lagertage sind kostenlos, danach kostet die Lagerung 0,90 USD pro Karton und Tag. Pro Karton kosten Sammelversand mit Originalkarton 1,80 USD, Sammelversand nach Auspacken und Einzel-Neuverpackung jeweils 2,70 USD sowie einfache Fotos 1,35 USD. Prüfen Sie nach Verpackung und Vermessung den Frachtführer und das endgültige Angebot. Der UPS-Treibstoffzuschlag ist zum tatsächlichen Betrag im Vorauszahlungsangebot enthalten. Gesondert berechnete Zölle und Steuern am Zielort trägt der Empfänger."
        ]
      ],
      "my-buy": [
        [
          "Einkauf anfragen, Angebot annehmen und bezahlen",
          "Geben Sie den Link zum koreanischen Produkt, die Variante und die Menge ein. Prüfen und genehmigen Sie das Angebot mit Warenpreis, Versand innerhalb Koreas und Servicegebühr. Bei regulären Aufträgen kauft FLEX nach bestätigtem Zahlungseingang. In der Vorbereitung und Simulation erfolgt keine Zahlung oder Bestellung."
        ],
        [
          "Verknüpfung mit MY SHIP und Kombirabatt",
          "Sobald der Einkauf abgeschlossen und die koreanische Sendungsnummer verknüpft ist, sehen Sie Wareneingang und Versand in MY SHIP. Die Standardgebühr beträgt 2,99 USD plus 5,5 % des Warenwerts. Versandangebote mit verknüpften MY BUY-Kartons enthalten mindestens 1,00 USD Rabatt oder einen Nachlass für das Zusammenpacken nach dem Auspacken, sofern die Bedingungen erfüllt sind. Der Nachlass gilt für bis zu drei verknüpfte Kartons. Die tatsächlichen Beträge stehen im Versandangebot."
        ]
      ],
      "sourcing": [
        [
          "Unternehmensbeschaffung bis zur Bestellung",
          "Teilen Sie Produktspezifikationen, Zielmenge, gewünschten Liefertermin und Konditionen mit. Prüfen Sie Stückpreis, Mindestbestellmenge und Lieferzeit des ausländischen Anbieters sowie den vereinbarten Einkaufsservice vor der Bestellung. Unternehmen in Korea klären vorab, welche Unterlagen und Zuständigkeiten für die Einfuhr im eigenen Namen erforderlich sind."
        ]
      ],
      "prep": [
        [
          "Plattformgerechte Vorbereitung und Versand",
          "Erfassen Sie die erwarteten Artikel und Mengen und übermitteln Sie den Wareneingangsplan und die Produktetiketten für Amazon oder die jeweilige Plattform. Das Lager gleicht die tatsächlich eingegangenen und geprüften Mengen ab und etikettiert und verpackt nach den vereinbarten Vorgaben. Prüfen Sie nach dem Versand die Übergabe und das Arbeitsprotokoll."
        ]
      ],
      "import": [
        [
          "Einfuhr über einen Partner und Lieferung in Korea",
          "Nennen Sie Ware, Menge, Lieferadressen in Korea und Wunschtermin. Klären Sie bei Angebot und Vertrag mit dem Importpartner, wer als Einführer auftritt, welche Nachweise und Unterlagen nötig sind und welche Kosten, Zahlungs- und Lieferbedingungen gelten. Prüfen Sie Teillieferungen anhand der vereinbarten Termine und Mengen."
        ]
      ],
      "recommerce": [
        [
          "Retourenprüfung und weitere Bearbeitung",
          "Teilen Sie die erwartete Retourenmenge und die Prüfkriterien mit. Nach dem Mengen- und Zustandsabgleich werden Artikel als wiedereinlagerungsfähig, neu zu verpacken oder zurückgestellt eingestuft. Prüfen Sie die Gründe für zurückgestellte Artikel und die Kundenanweisungen und protokollieren Sie die Neuverpackung und das Ergebnis."
        ]
      ]
    },
    "fr": {
      "e-shipping": [
        [
          "Gestion des opérations et accès au logiciel",
          "En gestion déléguée, FLEX réalise en Corée les tâches convenues, de la réception et de la mesure des colis jusqu’à l’étiquetage, au tri, à l’emballage et à la remise au transporteur. Avec l’accès au logiciel, le prestataire logistique opère dans son propre entrepôt avec ses équipes. La mise en place fait l’objet d’une consultation et d’un contrat distincts précisant les droits d’accès, les intégrations et les tarifs."
        ],
        [
          "De la saisie de la commande à la remise au transporteur",
          "En saisie manuelle, ajoutez les articles un par un. Dans Excel, utilisez une ligne par article avec le même numéro de commande. Le destinataire, l’adresse et la devise restent identiques pour la commande. Renseignez la quantité, la valeur déclarée unitaire et l’origine pour chaque article. Dans le WMS, contrôlez la réception, les mesures, les étiquettes, l’association BAG–MAWB, l’emballage et la remise."
        ],
        [
          "Données pour la déclaration d’exportation",
          "Vous pouvez préparer les données de commande, d’article et de transport nécessaires à la déclaration d’exportation et au manifeste de fret aérien. Confirmez lors de la mise en place qui dépose la déclaration et quelles démarches sont prises en charge."
        ]
      ],
      "my-ship": [
        [
          "Envoi individuel, groupage ou choix après réception",
          "Attendez que le service soit disponible et que l’adresse de l’entrepôt et votre numéro de réception personnel apparaissent dans le tableau de bord avant d’envoyer des articles. Enregistrez le suivi du colis en Corée et son contenu. L’envoi individuel concerne un seul colis, le groupage en réunit plusieurs. Vous pouvez aussi faire votre choix depuis l’espace de stockage après réception."
        ],
        [
          "Réception, contrôle et emballage",
          "L’envoi individuel est préparé dès réception et lorsque les conditions de traitement sont réunies. Le groupage est pris en charge une fois tous les colis reçus et contrôlés. Retrouvez dans la gestion des commandes les options choisies, comme le groupage avec ou sans cartons d’origine, le réemballage individuel et les photos de base."
        ],
        [
          "Frais d’entrepôt et de transport international",
          "Le stockage est gratuit pendant 45 jours, puis coûte 0,90 USD par carton et par jour. Par carton, le groupage avec carton d’origine coûte 1,80 USD, le groupage après déballage et le réemballage individuel coûtent chacun 2,70 USD, et les photos de base coûtent 1,35 USD. Après emballage et mesure, vérifiez le transporteur et le devis final. Le supplément carburant UPS est inclus au coût réel dans le devis à régler d’avance. Les droits et taxes facturés séparément à destination sont à la charge du destinataire."
        ]
      ],
      "my-buy": [
        [
          "Demande d’achat, validation du devis et paiement",
          "Indiquez le lien de l’article coréen, les options et la quantité. Vérifiez le prix des articles, la livraison en Corée et les frais de service avant de valider le devis. Pour une commande réelle, FLEX achète après confirmation du paiement. Les écrans de préparation et de simulation ne déclenchent ni paiement ni achat."
        ],
        [
          "Lien avec MY SHIP et remise combinée",
          "Une fois l’achat effectué et le suivi en Corée associé, la réception et l’expédition sont visibles dans MY SHIP. Les frais standard sont de 2,99 USD plus 5,5 % du prix des articles. Un devis d’expédition comprenant des cartons liés à MY BUY donne droit à une remise d’au moins 1,00 USD ou, selon les conditions, à une réduction des frais de groupage après déballage pour trois cartons liés au maximum. Vérifiez la remise et le transport international dans le devis d’expédition."
        ]
      ],
      "sourcing": [
        [
          "De la recherche de fournisseurs à la commande",
          "Indiquez les caractéristiques du produit, la quantité visée, l’échéance et les conditions souhaitées. Vérifiez le prix unitaire, le minimum de commande, les délais et le périmètre du service avant de commander auprès du fournisseur étranger. Les entreprises coréennes vérifient au préalable les documents et responsabilités d’une importation en leur nom."
        ]
      ],
      "prep": [
        [
          "Préparation pour la plateforme et suivi de l’expédition",
          "Enregistrez les produits et quantités attendus, puis transmettez le plan de réception et les étiquettes d’Amazon ou de la plateforme concernée. L’entrepôt rapproche les quantités reçues et contrôlées, puis étiquette et emballe selon les consignes convenues. Après expédition, vérifiez la remise au transporteur et le relevé des opérations."
        ]
      ],
      "import": [
        [
          "Importation par un partenaire et livraison en Corée",
          "Communiquez les articles, les quantités, les adresses de livraison en Corée et les dates souhaitées. Au stade du devis et du contrat, confirmez avec le partenaire qui est l’importateur, les certifications et documents requis, les coûts, le paiement et les modalités de livraison. Pour les livraisons échelonnées, rapprochez dates et quantités des conditions convenues."
        ]
      ],
      "recommerce": [
        [
          "Contrôle des retours et suites à donner",
          "Indiquez les quantités de retour prévues et les critères de contrôle. Après vérification des quantités et de l’état des articles, classez-les en trois catégories : remise en stock possible, réemballage requis ou mise en attente. Vérifiez les motifs de mise en attente et les instructions du client, puis consignez les opérations de réemballage et leurs résultats."
        ]
      ]
    },
    "es": {
      "e-shipping": [
        [
          "Gestión operativa y acceso al software",
          "En la modalidad de gestión operativa, FLEX realiza en Corea las tareas acordadas de recepción, medición, etiquetado, clasificación, embalaje y entrega al transportista. Con el acceso al software, la empresa logística trabaja en sus propias instalaciones y con su personal. Se requiere una consulta y un contrato aparte para acordar permisos, integraciones y tarifas."
        ],
        [
          "Del registro del pedido a la entrega al transportista",
          "En el registro manual, añade los artículos uno por uno. En Excel, usa una fila por artículo con el mismo número de pedido. Mantén el destinatario, la dirección y la moneda en todo el pedido. Indica la cantidad, el valor unitario declarado y el origen de cada artículo. Revisa en el WMS la recepción, las medidas, las etiquetas, la vinculación de BAG y MAWB, el embalaje y la entrega."
        ],
        [
          "Datos para la declaración de exportación",
          "Puedes preparar los datos del pedido, los artículos y el transporte necesarios para la declaración de exportación y el manifiesto de carga aérea. Confirma durante la consulta quién presenta la declaración y qué gestiones se incluyen."
        ]
      ],
      "my-ship": [
        [
          "Envío individual, agrupado o decisión tras la recepción",
          "Espera a que el servicio esté disponible y aparezcan la dirección del almacén y el número de casillero en el panel antes de enviar mercancía. Registra el número de seguimiento en Corea y los artículos. El envío individual comprende un paquete y el agrupado reúne varios. Si prefieres decidir después, solicita el envío desde el inventario una vez recibido el paquete."
        ],
        [
          "Recepción, inspección y embalaje",
          "El envío individual se prepara cuando el paquete se recibe y reúne las condiciones de trabajo. El agrupado se tramita una vez recibidos e inspeccionados todos los paquetes. En Gestión de pedidos puedes consultar la agrupación con o sin las cajas originales, el reembalaje individual y las fotos básicas solicitadas."
        ],
        [
          "Tarifas de almacén y transporte internacional",
          "El almacenamiento es gratuito durante 45 días y luego cuesta 0,90 USD por caja y día. Por caja, la agrupación con caja original cuesta 1,80 USD, la agrupación tras desembalar y el reembalaje individual cuestan 2,70 USD cada uno, y las fotos básicas cuestan 1,35 USD. Tras el embalaje y la medición, revisa el transportista y el presupuesto final. El recargo de combustible de UPS se incluye a coste real en el presupuesto de pago anticipado. Los aranceles e impuestos que se cobren por separado en destino corren a cargo del destinatario."
        ]
      ],
      "my-buy": [
        [
          "Solicitud de compra, aprobación y pago",
          "Introduce el enlace del producto coreano, las opciones y la cantidad. Revisa el precio, el envío dentro de Corea y la comisión antes de aprobar el presupuesto. Para pedidos reales, FLEX compra tras confirmar el pago. Las pantallas de preparación y simulación no realizan cobros ni compras."
        ],
        [
          "Vinculación con MY SHIP y descuento combinado",
          "Después de la compra y de vincular el seguimiento en Corea, puedes ver en MY SHIP la recepción y el envío. La tarifa estándar es de 2,99 USD más el 5,5 % del precio de los productos. Un presupuesto de envío con cajas vinculadas a MY BUY incluye un descuento mínimo de 1,00 USD o, si se cumplen las condiciones, una rebaja en la agrupación tras desembalar hasta tres cajas vinculadas. Consulta el presupuesto de envío para ver el descuento aplicado y el flete internacional."
        ]
      ],
      "sourcing": [
        [
          "Del aprovisionamiento empresarial al pedido",
          "Indica las especificaciones, cantidad prevista, plazo y condiciones deseadas. Revisa el precio unitario, el pedido mínimo, los plazos del proveedor extranjero y el alcance del servicio antes de cursar el pedido. Las empresas coreanas deben comprobar de antemano los documentos y las responsabilidades para importar a su nombre."
        ]
      ],
      "prep": [
        [
          "Preparación para la plataforma y salida",
          "Registra los productos y cantidades previstos y envía el plan de entrada y las etiquetas de Amazon o de la plataforma correspondiente. El almacén coteja las cantidades recibidas e inspeccionadas y etiqueta y embala según lo acordado. Una vez expedido el pedido, revisa la entrega al transportista y el registro de trabajos."
        ]
      ],
      "import": [
        [
          "Importación mediante un socio y entrega en Corea",
          "Indica los productos, cantidades, direcciones de entrega en Corea y fechas deseadas. Al revisar el presupuesto y el contrato, confirma con el socio quién figura como importador, las certificaciones y documentos necesarios, los costes, el pago y las condiciones de entrega. Contrasta las entregas parciales con las fechas y cantidades acordadas."
        ]
      ],
      "recommerce": [
        [
          "Inspección de devoluciones y tratamiento posterior",
          "Indica las cantidades previstas y los criterios de inspección. Tras cotejar las unidades recibidas y su estado, clasifícalas para reincorporación al inventario, reembalaje o tratamiento pendiente. Revisa el motivo de los casos pendientes y las instrucciones del cliente, y registra el trabajo de reembalaje y su resultado."
        ]
      ]
    },
    "ru": {
      "e-shipping": [
        [
          "Операционное сопровождение и доступ к системе",
          "При операционном сопровождении FLEX выполняет в Корее согласованные работы: приёмку, измерение, маркировку, сортировку, упаковку и передачу перевозчику. При доступе к системе логистическая компания использует собственный склад и персонал. Подключение требует отдельной консультации и договора, в котором согласуются права доступа, интеграции и стоимость."
        ],
        [
          "От регистрации заказа до передачи перевозчику",
          "При ручном вводе добавляйте товары отдельными позициями. В Excel указывайте каждую позицию отдельной строкой с тем же номером заказа. Получатель, адрес и валюта должны совпадать в пределах заказа. Количество, заявленную стоимость за единицу и страну происхождения указывайте по каждой позиции. В WMS можно проверить приёмку, измерения, этикетки, привязку BAG и MAWB, упаковку и передачу."
        ],
        [
          "Данные для экспортного декларирования",
          "Можно подготовить данные о заказах, товарах и перевозке для экспортной декларации и авиационного грузового манифеста. На консультации уточните, кто подаёт декларацию и какие действия входят в сопровождение."
        ]
      ],
      "my-ship": [
        [
          "Отдельная отправка, объединение или выбор после приёмки",
          "Отправляйте товары только после открытия сервиса и появления адреса склада и персонального номера получателя в личном кабинете. Зарегистрируйте корейский трек-номер и данные о товарах. Отдельная отправка предназначена для одной посылки, объединение — для нескольких. Если решение отложено, оформите отправку из списка складских остатков после приёмки."
        ],
        [
          "Приёмка, проверка и упаковка",
          "Отдельную отправку готовят после приёмки посылки и выполнения условий обработки. Объединённую отправку принимают в работу после приёмки и проверки всех зарегистрированных посылок. Объединение с сохранением коробок или после распаковки, перепаковку одной посылки и базовые фото можно проверить в управлении заказами."
        ],
        [
          "Складские услуги и международная доставка",
          "Первые 45 дней хранения бесплатны, далее — 0,90 USD за коробку в день. За коробку: объединение с сохранением оригинальной упаковки — 1,80 USD, объединение после распаковки и отдельная перепаковка — по 2,70 USD, базовые фото — 1,35 USD. После упаковки и измерения проверьте перевозчика и окончательный расчёт. Топливная надбавка UPS включается в предложение к предоплате по фактической стоимости. Отдельно начисленные в стране назначения пошлины и налоги оплачивает получатель."
        ]
      ],
      "my-buy": [
        [
          "Заявка на покупку, согласование и оплата",
          "Укажите ссылку на корейский товар, параметры и количество. Перед согласованием проверьте стоимость товара, доставку по Корее и комиссию. Для реальных заказов FLEX приступает к покупке после подтверждения оплаты. Экраны подготовки и учебного режима не принимают платежи и не размещают заказы."
        ],
        [
          "Связь с MY SHIP и скидка",
          "Когда товар куплен и корейский трек-номер привязан, приёмка и доставка отображаются в MY SHIP. Стандартная комиссия — 2,99 USD плюс 5,5 % стоимости товаров. В расчёте доставки с коробками из MY BUY предусмотрена скидка не менее 1,00 USD либо, при соблюдении условий, скидка на объединение после распаковки для не более чем трёх связанных коробок. Фактическую скидку и стоимость международной доставки смотрите в расчёте."
        ]
      ],
      "sourcing": [
        [
          "От подбора поставщика до заказа",
          "Укажите характеристики товара, желаемый объём, срок и условия. До размещения заказа согласуйте цену за единицу, минимальную партию, сроки иностранного поставщика и объём услуг по закупке. Корейским компаниям следует заранее выяснить, какие документы нужны для ввоза от своего имени и кто за них отвечает."
        ]
      ],
      "prep": [
        [
          "Подготовка к приёмке на платформе и отгрузка",
          "Зарегистрируйте ожидаемые товары и количество, передайте план поставки и товарные этикетки Amazon или другой платформы. Склад сверит принятое и проверенное количество и выполнит маркировку и упаковку по согласованным требованиям. После отгрузки проверьте передачу перевозчику и журнал работ."
        ]
      ],
      "import": [
        [
          "Импорт через партнёра и доставка по Корее",
          "Сообщите перечень товаров, количество, адреса доставки в Корее и желаемые даты. На этапе расчёта и договора уточните у партнёра, кто является импортёром, какие документы и сертификаты нужны, а также стоимость, порядок оплаты и условия доставки. Частичные поставки сверяйте с согласованными датами и количеством."
        ]
      ],
      "recommerce": [
        [
          "Проверка возвратов и дальнейшая обработка",
          "Сообщите ожидаемое количество возвратов и критерии проверки. После сверки количества и состояния разделите товары на пригодные к возврату на склад, требующие перепаковки и отложенные. Уточните причины приостановки и указания клиента, затем зафиксируйте работы по перепаковке и их результат."
        ]
      ]
    }
  };
  function drawServiceNotes() {
    let section = $('current-service-guide');
    if (!section) {
      section = document.createElement('section');
      section.id = 'current-service-guide';
      section.setAttribute('aria-labelledby','current-service-guide-heading');
      section.style.cssText = 'margin-block:2rem;padding:clamp(16px,3vw,30px);border:1px solid var(--line);border-radius:12px;background:var(--white)';
      document.querySelector('.practice').before(section);
    }
    const translation = localizedServiceNotes[locale]?.[code];
    const language = translation ? locale : locale === 'ko' ? 'ko' : 'en';
    const rows = translation ?? serviceNotes[code].map(([koTitle, enTitle, koText, enText]) =>
      locale === 'ko' ? [koTitle, koText] : [enTitle, enText]
    );
    const heading = '<h2 id="current-service-guide-heading" style="font-size:1.25rem;margin-bottom:12px">'+esc(serviceNoteHeading[locale] || serviceNoteHeading.en)+'</h2>';
    section.innerHTML = heading + rows.map(([label, text], i) =>
      '<details '+(i===0?'open ':'')+'lang="'+language+'" style="border-top:1px solid var(--line);padding:12px 0"><summary style="font-weight:700">'+esc(label)+'</summary><p style="margin-top:8px;line-height:1.7">'+esc(text)+'</p></details>'
    ).join('');
  }
  function drawPage(){
    document.documentElement.lang=locale;
    document.title=title(code)+' | '+t('이용가이드','User guide')+' | FLEX CENTER';
    const labels={'brand-title':['이용가이드','User guide'],'index-heading':['이용 순서','Walkthrough'],reset:['↻  다시 시작','↻  Restart'],prev:['←  이전','←  Back'],safe:['연습 화면입니다. 실제 가입·주문·결제는 진행되지 않습니다.','Practice only. No real accounts, orders or payments are created.'],'manual-title':['자주 묻는 질문','Frequently asked questions'],top:['맨 위로  ↑','Back to top ↑'],'find-title':['가이드 검색','Search guides'],'reset-title':['이 서비스의 연습을 다시 시작할까요?','Restart this practice session?'],'reset-message':['현재 서비스의 예시 주문과 연습 기록만 초기화됩니다.','Only the sample data and progress for this service will be cleared.'],cancel:['취소','Cancel'],confirm:['다시 시작','Restart']};
    Object.entries(labels).forEach(([id,p])=>$(id).textContent=pick(p));
    $('guide-home').textContent=t('홈','Home');
    $('guide-home').href='/?lang='+locale;
    $('search').querySelector('span').textContent=t('가이드 검색','Search guides');
    $('search').setAttribute('aria-label',t('가이드 검색','Search guides'));
    $('query').placeholder=t('예) 입고 라벨, 정산, 합배송','Try “labels”, “quote” or “delivery”');
    $('jump').setAttribute('aria-label',t('이용 단계 선택','Select a step'));
    $('services').setAttribute('aria-label',t('서비스 선택','Select a service'));
    document.querySelectorAll('.x').forEach(el=>el.setAttribute('aria-label',t('닫기','Close')));
    $('services').innerHTML=keys.map(k=>`<button data-service="${k}" aria-pressed="${k===code}" lang="en">${services[k][0]}</button>`).join('');
    $('name').textContent=title(code);
    $('short').textContent=t(services[code][1],services[code][2]);
    $('film').querySelector('span').textContent=t('서비스 영상 보기','Watch overview')+' · '+filmInfo().lang;
    drawServiceNotes();
    manual();
    render(false);
  }
  function find(){
    const normalize=s=>String(s).toLowerCase().replace(/[\s-]/g,'');
    const keyword=normalize($('query').value);
    const result=[];
    for(const k of (embedded?[code]:[code,...keys.filter(x=>x!==code)])){
      guides[k].forEach((step,i)=>{
        if(step.key==='finish')return;
        const searchText=JSON.stringify(step,(_,v)=>typeof v==='string'?v+' '+t(v,v):v);
        if(keyword&&!normalize(title(k)+' '+searchText).includes(keyword))return;
        result.push(`<button data-result="${k}" data-index="${i}"><span>${esc(pick(step.title))}</span><small>${title(k)} · ${i+1}</small></button>`);
      });
    }
    $('matches').innerHTML=result.join('')||`<p>${t('검색 결과가 없습니다. 다른 단어를 입력해 보세요.','No results. Try another keyword.')}</p>`;
  }
  $('services').onclick=e=>{
    if(embedded)return;
    const target=e.target.closest('[data-service]');if(!target)return;
    pause();showAnswer=false;code=target.dataset.service;drawPage();
    $('services').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  };
  // Keep one language control for the account menu, links and walkthrough.
  document.addEventListener('flex:languagechanged',event=>{
    const next=normalize(event.detail?.locale);
    if(!next||next===locale)return;
    pause();
    locale=next;
    drawPage();
  });
  $('film').onclick=()=>{
    pause();const info=filmInfo(),video=document.querySelector('video');
    $('video-name').textContent=title(code)+' · '+info.lang;
    $('video-note').textContent=t('서비스 흐름을 소개하는 영상입니다. 단계별 연습은 영상을 닫고 진행하세요.','This is an overview. Close the player to practise each step.');
    $('viewer').showModal();video.src=info.src;
    video.play().catch(()=>{$('video-note').textContent=t('재생 버튼을 누르거나 MP4 재생을 지원하는 브라우저에서 열어 주세요.','Open the video in a browser that supports MP4 playback.')});
  };
  $('viewer').onclose=()=>{const v=document.querySelector('video');v.pause();v.removeAttribute('src');v.load()};
  $('top').onclick=()=>window.scrollTo(0,0);
  $('search').onclick=()=>{pause();$('query').value='';find();$('finder').showModal();$('query').focus()};
  $('query').oninput=find;
  $('matches').onclick=e=>{
    const b=e.target.closest('[data-result]');if(!b)return;
    $('finder').close();code=b.dataset.result;drawPage();go(+b.dataset.index);
  };
  $('reset').onclick=()=>{pause();$('restart').showModal()};
  $('confirm').onclick=()=>{
    $('restart').close();state[code]=blank(code);
    if(code==='e-shipping')express.reset();
    go(0);
  };
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  $('tour').addEventListener('click',e=>{
    const jump=e.target.closest('[data-go]');
    if(jump)go(+jump.dataset.go);
  });
  $('jump').onchange=e=>go(+e.target.value);
  $('prev').onclick=()=>go(curr().index-1);
  $('next').onclick=()=>{
    if(current().key==='signup'&&!eligible(curr().profile)){say(t('먼저 이 서비스에 맞는 계정을 선택하세요.','Select an eligible account first.'),false);return}
    go(current().key==='finish'?0:curr().index+1);
  };
  $('autoplay').onclick=play;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  const sim=$('simulation');
  sim.addEventListener('focusin',()=>{if(playing)pause()});
  sim.addEventListener('input',()=>{pause();if(code==='e-shipping'){say('');express.input(current().key)}});
  sim.addEventListener('change',e=>{if(code==='e-shipping')express.change(e.target)});
  sim.addEventListener('click',e=>{
    const button=e.target.closest('[data-act]');if(!button)return;
    pause();showAnswer=false;
    const a=button.dataset.act,s=curr(),step=current();
    if(a.startsWith('profile')){
      s.profile=+a.slice(7);s.joined=0;mark('signup','verify');render(false);
    }else if(a==='join'&&eligible(s.profile)){
      mark();go(1);
    }else if(a==='verify'){
      s.joined=Math.min(3,s.joined+1);if(s.joined===3)mark();
      render(false);
      say([null,t('인증 메일 예시가 도착했습니다.','Your sample email is ready.'),t('이메일 인증이 끝났습니다. 로그인해 보세요.','Email verified. Try signing in.'),t('운영공간에서 선택한 서비스를 확인합니다.','Look for your service in the workspace.')][s.joined]);
    }else if(a.startsWith('answer')&&step.choices){
      const answer=+a.slice(6);
      s.choices[step.key]=answer;
      if(answer===step.answer)mark();else mark(step.key);
      render(false);
      $('feedback').scrollIntoView({block:'nearest'});
    }else if(code==='e-shipping')express.action(a,step.key);
  });
  drawPage();
})();
