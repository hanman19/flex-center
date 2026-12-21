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
  function drawServiceNotes() {
    let section = $('current-service-guide');
    if (!section) {
      section = document.createElement('section');
      section.id = 'current-service-guide';
      section.setAttribute('aria-labelledby','current-service-guide-heading');
      section.style.cssText = 'margin-block:2rem;padding:clamp(16px,3vw,30px);border:1px solid var(--line);border-radius:12px;background:var(--white)';
      document.querySelector('.practice').before(section);
    }
    const language = locale === 'ko' ? 'ko' : 'en';
    const heading = '<h2 id="current-service-guide-heading" style="font-size:1.25rem;margin-bottom:12px">'+esc(serviceNoteHeading[locale] || serviceNoteHeading.en)+'</h2>';
    section.innerHTML = heading + serviceNotes[code].map(([koTitle,enTitle,koText,enText],i) =>
      '<details '+(i===0?'open ':'')+'lang="'+language+'" style="border-top:1px solid var(--line);padding:12px 0"><summary style="font-weight:700">'+esc(pick([koTitle,enTitle]))+'</summary><p style="margin-top:8px;line-height:1.7">'+esc(pick([koText,enText]))+'</p></details>'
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
