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
  const managedApplicationNotes = {
  "ko": [
    "현장 운영대행 신청",
    "현장 운영대행은 FLEX가 운영대행 요금표를 게시한 뒤 신청할 수 있습니다."
  ],
  "en": [
    "Applying for managed operations",
    "You can apply for managed operations once FLEX publishes its managed operations rates."
  ],
  "ja": [
    "現場運営代行のお申し込み",
    "現場運営代行は、FLEXが代行料金表を公開した後にお申し込みいただけます。"
  ],
  "zh-CN": [
    "申请现场运营代办",
    "FLEX 公布现场运营代办价目表后，您即可申请该服务。"
  ],
  "zh-TW": [
    "申請現場營運代管",
    "FLEX 公布現場營運代管價目表後，您即可申請此服務。"
  ],
  "de": [
    "Operative Abwicklung beantragen",
    "Sie können die operative Abwicklung beantragen, sobald FLEX die zugehörige Preisliste veröffentlicht hat."
  ],
  "fr": [
    "Demander la prise en charge des opérations",
    "Vous pouvez demander la prise en charge des opérations sur site dès que FLEX publie les tarifs de ce service."
  ],
  "es": [
    "Solicitar la gestión de operaciones",
    "Puedes solicitar la gestión de operaciones en almacén cuando FLEX publique las tarifas del servicio."
  ],
  "ru": [
    "Заявка на складское обслуживание",
    "Вы сможете подать заявку на складское обслуживание после того, как FLEX опубликует тарифы на эту услугу."
  ]
};
  const rentalUsageNotes = {
  "ko": [
    "시스템 대여 월 사용량",
    "시스템 대여 월 사용량은 한국시간 기준 출고 완료 건수로 집계합니다. 사용 건수는 고객 대시보드에서 확인할 수 있습니다. 시스템 대여의 잔여 건수와 초과요금은 FLEX가 요금제를 지정한 뒤 고객 대시보드에 표시됩니다."
  ],
  "en": [
    "Monthly WMS rental usage",
    "Monthly WMS rental usage counts shipments marked as dispatched, using Korea Standard Time (KST). You can check the number of shipments used in the customer dashboard. Your remaining shipment allowance and any overage charges appear in the customer dashboard once FLEX assigns your WMS rental plan."
  ],
  "ja": [
    "WMSレンタルの月間利用件数",
    "WMSレンタルの月間利用件数は、韓国標準時（KST）で出荷が完了した荷物を集計します。利用済み件数、残り件数、超過料金はお客様のダッシュボードで確認できます。 利用済み件数はダッシュボードで確認できます。 残りの出荷可能件数と超過料金は、FLEXがWMSレンタルプランを設定した後にダッシュボードに表示されます。"
  ],
  "zh-CN": [
    "WMS 租用月度用量",
    "WMS 租用的月度用量按韩国标准时间（KST）统计已完成出库的货件数。您可在客户控制台查看已用件数、剩余件数和超额费用。 您可在客户控制台查看已用件数。 FLEX 为您设置 WMS 租用方案后，客户控制台将显示剩余可用件数和超额费用。"
  ],
  "zh-TW": [
    "WMS 租用每月用量",
    "WMS 租用的每月用量以韓國標準時間（KST）統計已完成出貨的貨件數。您可在客戶儀表板查看已使用件數、剩餘件數和超額費用。 您可以在客戶儀表板查看已使用件數。 FLEX 為您設定 WMS 租用方案後，客戶儀表板會顯示剩餘可用件數和超額費用。"
  ],
  "de": [
    "Monatliche Nutzung der WMS-Miete",
    "Für die monatliche Nutzung der WMS-Miete zählen Sendungen mit abgeschlossenem Versand. Maßgeblich ist die koreanische Standardzeit (KST). Im Kunden-Dashboard sehen Sie, wie viele Sendungen Sie bereits genutzt haben. Sobald FLEX Ihnen einen WMS-Miettarif zuweist, sehen Sie im Kunden-Dashboard Ihr verbleibendes Sendungskontingent und etwaige Mehrkosten."
  ],
  "fr": [
    "Utilisation mensuelle du WMS",
    "L’utilisation mensuelle du WMS correspond au nombre d’envois dont l’expédition est terminée, selon l’heure normale de Corée (KST). Le tableau de bord client affiche le nombre d’envois utilisés. Une fois votre formule de location du WMS attribuée par FLEX, le tableau de bord client affiche le nombre d’envois restants et les éventuels frais de dépassement."
  ],
  "es": [
    "Uso mensual del WMS",
    "El uso mensual del WMS se calcula según el número de envíos marcados como despachados, en horario estándar de Corea (KST). Puedes consultar los envíos utilizados en el panel de cliente. Cuando FLEX te asigne un plan de alquiler del WMS, verás en tu panel cuántos envíos te quedan y si hay cargos por exceso."
  ],
  "ru": [
    "Ежемесячное использование WMS",
    "Ежемесячное использование WMS рассчитывается по числу отправлений, отгрузка которых завершена, по корейскому стандартному времени (KST). В личном кабинете видно, сколько отправлений уже учтено. После того как FLEX назначит тариф аренды WMS, в личном кабинете будут видны остаток лимита отправлений и доплата за его превышение."
  ]
};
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
  const domesticIndividual={'ko':'개인 · 한국','en':'Individual · Korea','ja':'個人 · 韓国','zh-CN':'个人 · 韩国','zh-TW':'個人 · 韓國','de':'Privat · Korea','fr':'Particulier · Corée','es':'Particular · Corea','ru':'Частное лицо · Корея'};
  const profiles=()=>[t('기업·기관 · 한국','Business · Korea'),t('기업·기관 · 미국','Business · USA'),t('개인 · 프랑스','Individual · France'),domesticIndividual[locale]??domesticIndividual.en];
  const eligible=i=>i===0||(i===1&&!korean(code))||(i===2&&personal(code))||(i===3&&(personal(code)||code==='sourcing'));
  function signUp(){
    const p=curr().profile;
    return mock(t('회원가입','Create an account'),
      `<h3>${t('어떤 계정으로 이용하시나요?','Which profile will you use?')}</h3><div class="options" style="grid-template-columns:repeat(2,minmax(0,1fr))">${profiles().map((x,i)=>option('profile'+i,x,p===i)).join('')}</div>`+
      pairs([[p>=2?t('거주 국가','Country of residence'):t('소재 국가','Business location'),['KR','US','FR','KR'][p]],[t('선택 서비스','Selected service'),title(code)]])+
      (eligible(p)?`<div class="actions">${btn('join',t('이 계정으로 가입 연습','Use this sample account'),'primary')}</div>`:
       `<p class="notice">${t('먼저 이 서비스에 맞는 계정을 선택하세요.','Select an eligible account first.')}</p>`));
  }
  function verification(){
    const personalAccount=curr().profile>=2;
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
    $('path').textContent=step.key==='flight'?'E-SHIPPING WMS  ›  '+pick(step.title):pick(step.path);
    $('lesson').textContent=pick(step.title);
    $('description').textContent=pick(step.text);
    $('prev').disabled=s.index===0;
    $('next').textContent=step.key==='finish'?t('처음으로 ↑','Start ↑'):t('다음 단계  →','Next step  →');
    let body=step.key==='signup'?signUp():step.key==='verify'?verification():step.key==='finish'?recap():step.choices?decision(step):express.render(step.key);
    if(code==='e-shipping'&&step.key==='verify'&&s.joined===3){
      const [label,text]=visibleServiceNotes()[0];
      body+='<div class="notice" style="margin-top:12px"><strong>'+esc(label)+'</strong><p>'+esc(text)+'</p></div>';
    }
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
        [t('적하목록과 정산서에서 무엇을 확인하나요?','What should I check on the manifest and statement?'),(t('BAG 마감 또는 출고 기록이 있는 주문은 적하목록 초안에서 BAG·MAWB와 품목을 대조합니다. 정산서는 계약 단가, 집계 기간, 실제 인계 건수와 추가 작업을 확인하세요.','Once the BAG is closed or the order dispatched, compare BAG, MAWB and items with your draft. Match the billing period, agreed rates, handovers and extra work to the statement.')+' '+(rentalUsageNotes[locale]??rentalUsageNotes.en)[1])]);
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
      "이용승인과 두 가지 운영 방식",
      "Approval and operating models",
      "국내·해외 기업은 이용승인 신청에서 현장 운영대행 또는 시스템 대여를 선택하세요. 운영대행은 계약 범위의 한국 현장 작업을 FLEX가 맡습니다. 대여는 승인 후 자사 인력이 자사 화물의 입고·중량 계측·라벨·국가별 분류를 처리합니다.",
      "Businesses in Korea and abroad choose managed operations or WMS rental when applying. FLEX handles agreed origin operations in Korea for managed customers. After rental approval, your team handles receiving, weighing, labeling and destination sorting for your own shipments."
    ],
    [
      "MAWB·수출 서류와 현장 작업",
      "MAWB, export documents and warehouse tasks",
      "승인 후 E-SHIPPING WMS에서 MAWB 등록·관리와 수출신고·운송 서류 준비를 할 수 있습니다. 기관으로 실제 전송하는 기능은 아직 연결되지 않았습니다. 현장 작업 메뉴는 시스템 대여 고객에게 표시됩니다. 주문에 품목이 여러 개면 직접 등록에서 품목을 추가하거나 엑셀에서 같은 주문번호로 품목별 한 줄씩 입력하세요.",
      "After approval, use E-SHIPPING WMS to manage MAWB and prepare export and transport documents. Direct submission to authorities is not connected yet. Warehouse tasks are available to rental customers. Add line items manually or use one Excel row per item with the same order number."
    ],
    [
      "화이트라벨과 하위 고객사 관리",
      "White-label portals and client management",
      "화이트라벨은 이용승인 신청 때 선택하거나, 승인 후 WMS의 화이트라벨 전용 포털 메뉴에서 별도로 요청할 수 있습니다. FLEX가 포털을 개설하고 관리자를 지정하면 그 계정에 하위 고객사 관리가 표시됩니다. 초대받은 하위 고객사는 전용 포털에서 자기 주문과 서류를 확인합니다.",
      "Request a white-label portal with your application or later from WMS. Client management opens for the account FLEX assigns as administrator after creating the portal. Invited clients use it to register and track their own orders and documents."
    ]
  ],
  "my-ship": [
    [
      "한국에서 산 상품 등록",
      "Register goods bought in Korea",
      "한국 창고 주소와 사서함 번호가 대시보드에 나온 뒤 판매처 배송지로 사용하세요. 주문등록에서 국내 운송장과 품목을 직접 입력하거나 주문 캡처에서 읽어온 내용을 확인해 등록합니다. 바로배송은 한 택배를 별도로 보내고, 모아배송은 여러 택배를 묶어 보냅니다. 보관 후 결정은 입고 뒤 내 보관함에서 신청하세요.",
      "Wait for the Korean warehouse address and your mailbox number to appear. Enter domestic tracking and products manually or review the details read from an order screenshot. Choose direct shipping for one parcel, consolidation for several parcels, or request shipping from My storage after arrival."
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
      "한국 상품 구매 요청",
      "Request a purchase from Korea",
      "한국 상품 링크·옵션·수량을 제출하고 상품대금, 국내배송비, 구매대행료가 포함된 견적을 확인하세요. 실제 이용 시 FLEX가 결제를 확인한 뒤 구매합니다. 해외배송이 필요하면 내 정보에서 MY SHIP도 선택하세요. 구매 후 국내 운송장이 등록되면 MY SHIP에 연결해 입고와 해외배송을 진행할 수 있습니다.",
      "Submit a Korean product link, options and quantity, then review the quote for the item, local delivery and purchase service. FLEX purchases after payment is confirmed for live orders. Enable MY SHIP in your profile for international delivery. Once domestic tracking is entered, the purchase can move to MY SHIP for receiving and overseas delivery."
    ],
    [
      "구매대행료 차감과 결합 할인",
      "Purchase fee credit and combined-service discount",
      "한 주문의 상품값이 $150 이상이고 MY SHIP으로 해외배송하면, 기본 구매대행료 $1.45 또는 개봉 검수료 $2.90을 배송 견적에서 차감합니다. 정밀검수는 $4.90 그대로입니다. 지정 운송사에 인계하는 주문도 구매대행료 차감 대상에서 제외됩니다. 구매대행료 차감액은 MY SHIP 견적에서 결합 할인과 별도 항목으로 표시됩니다. 결합 할인은 연계 박스 최대 3개의 개봉 합포장비 면제 또는 배송비 $1 할인 조건을 따릅니다.",
      "If your order contains at least $150 in merchandise and ships overseas with MY SHIP, we deduct the $1.45 Basic or $2.90 unboxing inspection fee from your shipping quote. Detailed inspection remains $4.90. Orders handed over to a carrier you choose receive no purchase fee credit. The MY SHIP quote shows the purchase fee credit separately from the combined-service discount. The latter covers unboxed consolidation for up to three eligible linked boxes or $1 off shipping, depending on the shipment."
    ]
  ],
  "sourcing": [
    [
      "해외 상품 소싱·구매 견적",
      "Quote for sourcing or buying overseas goods",
      "국내 기업과 국내 개인은 운영공간에서 견적을 요청할 수 있습니다. 상품 링크가 있으면 주소와 수량을, 찾고 싶은 상품이면 모델·규격과 참고 자료를 보내세요. 국내 기업은 자사 명의 수입 조건을, 개인은 개인 구매와 수령 조건을 견적에서 확인합니다.",
      "Businesses and individuals in Korea can request quotes in the workspace. Send a product link and quantity, or share the model, specifications and references for a product you want sourced. Business customers review import terms under their own name. Individuals review the terms for personal purchase and delivery."
    ],
    [
      "견적 확인·승인·변경",
      "Review, approve and update a quote",
      "상품 링크로 견적을 요청하거나 링크 없이 모델명과 규격으로 상품을 찾아달라고 요청할 수 있습니다. 견적 요청 상세에서 총예상비용, FLEX 선입금, 직접 납부, 추후 정산 항목을 확인하고 최신 견적을 승인하세요. 견적서는 인쇄하거나 PDF로 저장할 수 있고, 추가 비용은 변경 요청에서 확인하고 승인할 수 있습니다.",
      "Request a quote with a product link, or ask FLEX to find a product by model and specifications. Open the quote request to check the estimated total, any upfront payment to FLEX, direct payments and amounts due later. Approve the latest quote and print it or save it as a PDF. Review and approve additional costs in the change request."
    ]
  ],
  "prep": [
    [
      "엑셀 등록·라벨·정산",
      "Excel upload, labels and billing",
      "입고 예정 등록에서 상품을 직접 입력하거나 플랫폼별 엑셀 양식을 내려받아 업로드할 수 있습니다. 등록 후 FLEX 입고 박스 라벨을 출력하고, 필요한 상품 라벨 PDF는 SKU별로 첨부하세요. 입고·작업 현황에서 진행을, 이용 내역·정산에서 실제 완료 수량과 예상 작업비를 확인하세요.",
      "Enter products manually or download and upload the Excel template for your platform. After registering inbound goods, print the FLEX receiving label for each box and attach any required product label PDFs by SKU. Check progress in Receiving and work status, and completed quantities and estimated charges in Usage and billing."
    ]
  ],
  "import": [
    [
      "견적 승인과 국내 납품 현황",
      "Quote approval and delivery progress in Korea",
      "운영공간에서 품목·수량과 국내 납품 장소·희망 일정을 적어 견적을 요청하세요. 표시된 견적을 승인하기 전에 수입자, 국내 공급 주체, 포함 비용과 납품 조건을 확인하세요. 승인 후에는 작업 목록에서 담당자가 기록한 수입·납품 진행과 완료 내역을 확인할 수 있습니다.",
      "Request a quote in the workspace with the items, quantities, delivery location in Korea and preferred dates. Before approving the quote, confirm the importer of record, domestic supplier, included costs and delivery terms. After approval, check the work list for import and delivery updates and completion details recorded by your FLEX contact."
    ]
  ],
  "recommerce": [
    [
      "반품 검수 결과를 받는 방법",
      "How you receive return inspection results",
      "FLEX가 반품을 입고하고 상태·수량과 검수 사진을 기록한 뒤 재입고 가능, 재포장 필요, 보류로 분류합니다. 고객은 담당자를 통해 검수 결과와 후속 작업을 확인합니다. 검수 완료 수량과 실제 재포장 수량이 작업비 기준이며, 판매채널 재고 반영은 별도로 협의합니다. 현재 반품 WMS는 FLEX 운영팀이 사용합니다.",
      "FLEX receives returns, records quantities, condition and inspection photos, and classifies goods as ready to restock, requiring repacking, or on hold. Ask your FLEX contact for results and next steps. Charges are based on units inspected and units actually repacked. Updating stock on your sales channel is arranged separately. The returns workspace is operated by FLEX staff."
    ]
  ]
};
  const serviceNoteHeading = {"ko":"서비스 이용 안내","en":"How the service works","ja":"ご利用案内","zh-CN":"服务使用说明","zh-TW":"服務使用說明","de":"So funktioniert der Service","fr":"Utiliser le service","es":"Cómo funciona el servicio","ru":"Как пользоваться услугой"};
  const localizedServiceNotes = {
  "ja": {
    "e-shipping": [
      [
        "利用承認と運用方式",
        "国内外の企業は利用申請時に現場運用代行またはWMSレンタルを選びます。代行ではFLEXが契約範囲内の韓国での作業を担当します。レンタル承認後は自社の荷物の入庫、計量、ラベル、仕分けを自社で行います。"
      ],
      [
        "MAWB・輸出書類と現場作業",
        "承認後はE-SHIPPING WMSでMAWBを管理し、輸出・輸送書類を作成できます。官公庁への直接送信は未接続です。現場作業はレンタル利用者に表示されます。複数商品は個別に追加するか、Excelで同じ注文番号の行に商品ごとに分けて入力します。"
      ],
      [
        "ホワイトラベルと配下顧客管理",
        "ホワイトラベルは利用申請時または承認後にWMSから申請できます。FLEXが開設した後、指定管理者に顧客管理が表示されます。招待された顧客は専用ポータルで自社の注文と書類を管理します。"
      ]
    ],
    "my-ship": [
      [
        "韓国で購入した商品の登録",
        "倉庫住所と専用ボックス番号が表示されたら、購入先の配送先に指定します。韓国内の追跡番号と商品を手入力するか、注文画面の画像から読み取った情報を確認して登録します。個別発送、まとめ発送、入庫後に保管一覧からの発送申請が選べます。"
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
        "韓国商品の購入依頼",
        "韓国商品のリンク、選択肢、数量を送り、商品代・韓国内送料・代行料の見積もりを確認します。実取引では入金確認後にFLEXが購入します。海外配送にはプロフィールでMY SHIPも選びます。韓国内追跡番号の登録後、MY SHIPで入庫と配送に進めます。"
      ],
      [
        "購入代行手数料の割引と併用特典",
        "1件の商品代が150米ドル以上でMY SHIPの海外配送を利用すると、基本手数料の1.45米ドルまたは開封検品付きの2.90米ドルを送料見積もりから差し引きます。 詳細検品は4.90米ドルのままです。指定の配送業者に引き渡す注文も手数料割引の対象外です。 MY SHIPの見積もりでは、購入代行手数料の割引と併用特典を別々に表示します。併用特典では、条件に応じて連携箱3箱までの開梱・同梱作業料の免除、または送料1米ドルの割引が適用されます。"
      ]
    ],
    "sourcing": [
      [
        "海外商品の調達・購入見積もり",
        "韓国の企業・個人は運用画面から見積もりを依頼できます。商品リンクと数量、または探したい品の型番・仕様・参考資料を送ります。企業は自社名義の輸入条件、個人は購入・受け取り条件を確認します。"
      ],
      [
        "見積もりの確認・承認・変更",
        "商品リンクで見積もりを依頼するか、型番と仕様を伝えて商品を探すよう依頼できます。見積もり依頼の詳細で概算総額、FLEXへの前払い、直接支払い、後日精算を確認し、最新の見積もりを承認してください。印刷やPDF保存もでき、追加費用は変更依頼で確認・承認できます。"
      ]
    ],
    "prep": [
      [
        "Excel取込・ラベル・精算",
        "入庫予定では商品を直接入力するか、プラットフォーム別のExcelひな形をダウンロードしてアップロードできます。登録後、FLEX入庫用ラベルを箱ごとに印刷し、必要な商品ラベルPDFをSKU別に添付してください。入庫・作業状況で進捗を確認し、利用履歴・精算で完了数量と概算作業費を確認できます。"
      ]
    ],
    "import": [
      [
        "見積もりの承認と韓国内納品の進捗",
        "運用画面で品目・数量、韓国内の納品先と希望日程を入力し、見積もりを依頼します。承認前に輸入者名義、韓国内の供給元、費用の内訳と納品条件をご確認ください。承認後は作業一覧で、担当者が記録した輸入・納品の進捗と完了内容を確認できます。"
      ]
    ],
    "recommerce": [
      [
        "返品検品結果の受け取り方",
        "FLEXが返品を受け付け、商品の状態・数量と検品写真を記録し、再入庫可・再梱包が必要・保留に分類します。結果と今後の対応はFLEX担当者にご確認ください。作業料は検品済みの数量と実際に再梱包した数量に基づきます。販売チャネルの在庫反映は別途ご相談ください。 返品WMSはFLEXの運用スタッフが使用します。"
      ]
    ]
  },
  "zh-CN": {
    "e-shipping": [
      [
        "使用审批与运营模式",
        "韩国及海外企业可在申请时选择现场运营代办或WMS租用。代办由FLEX按约定处理韩国始发地作业。租用获批后，可自行处理本公司货物的收货、称重、标签和按目的国分拣。"
      ],
      [
        "MAWB、出口文件与现场作业",
        "获批后可在E-SHIPPING WMS管理MAWB并准备出口及运输文件。尚未接入向主管机构直接申报。现场作业菜单仅供租用客户。多件商品可逐项添加，或在Excel中使用相同订单号、每种商品一行。"
      ],
      [
        "白标门户与下级客户管理",
        "可在使用申请时或获批后从WMS单独申请白标门户。FLEX开通并指定管理员后，该账号才显示下级客户管理。受邀客户在专属门户登记并查看自己的订单和文件。"
      ]
    ],
    "my-ship": [
      [
        "登记在韩国购买的商品",
        "显示韩国仓库地址和专属邮箱号后，将其设为卖家配送地址。手动填写韩国国内运单号和商品，或核对订单截图识别的信息后登记。可选择单件直发、合箱发货，或入库后从我的仓储申请。"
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
        "申请代购韩国商品",
        "提交韩国商品链接、规格和数量，确认商品、韩国境内运费及代购服务报价。正式订单在确认付款后由FLEX购买。需要国际配送时，在个人资料中启用MY SHIP；登记韩国国内运单后可转入MY SHIP入库并安排海外配送。"
      ],
      [
        "代购费抵扣与联用优惠",
        "单笔商品金额满150美元且通过 MY SHIP 寄往海外时，基础代购费1.45美元或含开箱验货的代购费2.90美元将从运费报价中抵扣。 精细验货仍为4.90美元。订单交给您指定的承运商时，也不抵扣代购费。 MY SHIP 报价会分别显示代购费抵扣和联用优惠。根据包裹情况，联用优惠可减免最多3个关联箱的拆箱合箱费，或减免1美元运费。"
      ]
    ],
    "sourcing": [
      [
        "海外商品寻源与采购报价",
        "韩国企业与个人可在工作区申请报价。有商品链接时填写链接及数量；需要寻源时提交型号、规格和资料。企业确认以本公司名义进口的条件，个人确认个人购买与收货条件。"
      ],
      [
        "查看、批准与修改报价",
        "可凭商品链接申请报价，也可仅提供型号和规格，请 FLEX 查找商品。在报价申请详情中查看预计总费用、向 FLEX 预付的款项、直接支付项及后续结算项，并批准最新版本。报价可打印或保存为 PDF；如有额外费用，可在变更申请中查看和批准。"
      ]
    ],
    "prep": [
      [
        "Excel 导入、标签与结算",
        "可手动填写商品，也可下载并上传相应平台的 Excel 模板。登记后请为每个箱子打印 FLEX 入库标签，并按 SKU 附上所需的商品标签 PDF。在入库与作业页面查看进度，在使用与结算页面查看实际完成数量和预计作业费。"
      ]
    ],
    "import": [
      [
        "批准报价与查看韩国境内交货进度",
        "在工作区填写品项、数量、韩国境内交货地点和期望日期，申请报价。批准前请确认进口商、韩国境内供货方、报价所含费用及交货条件。批准后，可在作业列表中查看对接人员登记的进口、交货进度和完成记录。"
      ]
    ],
    "recommerce": [
      [
        "如何获取退货验货结果",
        "FLEX 接收入库退件，记录商品状况、数量和验货照片，并标记为可重新入库、需重新包装或暂缓处理。请向 FLEX 对接人员查询结果及后续安排。作业费按照已验货数量和实际重新包装数量计算。销售平台库存更新需另行协商。 退货工作区由 FLEX 运营人员使用。"
      ]
    ]
  },
  "zh-TW": {
    "e-shipping": [
      [
        "使用審核與營運模式",
        "韓國及海外企業可在申請時選擇現場營運代辦或WMS租用。代辦由FLEX按約定處理韓國出發地作業。租用獲准後，可自行處理自家貨物的入庫、稱重、標籤和按目的國分揀。"
      ],
      [
        "MAWB、出口文件與現場作業",
        "獲准後可在E-SHIPPING WMS管理MAWB及準備出口、運輸文件。尚未連線至主管機關直接申報。現場作業選單僅供租用客戶。多項商品可逐項新增，或在Excel以同一訂單編號分列輸入。"
      ],
      [
        "白標入口與下游客戶管理",
        "可於使用申請時或核准後從WMS另行申請白標入口。FLEX開設並指定管理員後，該帳號才會看到下游客戶管理。受邀客戶在專屬入口登記並查看自己的訂單及文件。"
      ]
    ],
    "my-ship": [
      [
        "登錄在韓國購買的商品",
        "顯示韓國倉庫地址及專屬信箱編號後，將其設為賣家寄送地址。可手動填寫韓國國內運單與品項，或核對訂單截圖辨識的資料後登錄。可選單箱直寄、合箱寄送，或入庫後從我的儲存空間申請。"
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
        "申請代購韓國商品",
        "提交韓國商品連結、選項及數量，確認商品、韓國境內運費與代購報價。實際訂單經付款確認後由FLEX購買。需要海外寄送時，也請在個人資料啟用MY SHIP，登錄韓國國內運單後即可接續入庫與海外配送。"
      ],
      [
        "代購費折抵與搭配優惠",
        "單筆商品金額滿150美元且使用 MY SHIP 寄往海外時，基本代購費1.45美元或含開箱驗貨的代購費2.90美元將從運費報價中折抵。 精細驗貨仍為4.90美元。訂單交給您指定的承運商時，也不折抵代購費。 MY SHIP 報價會分別顯示代購費折抵和搭配優惠。依包裹情況，搭配優惠可減免最多3個連結箱的拆箱合箱費，或折抵1美元運費。"
      ]
    ],
    "sourcing": [
      [
        "海外商品尋源與採購報價",
        "韓國企業與個人可在工作區申請報價。已有商品連結時填寫連結與數量；需要尋源時可提供型號、規格及參考資料。企業確認以自家名義進口的條件，個人則確認購買與收貨條件。"
      ],
      [
        "查看、核准與變更報價",
        "可提供商品連結申請報價，或提供型號與規格請 FLEX 尋找商品。在報價申請明細中查看預估總費用、向 FLEX 預付的款項、直接支付項目及後續結算項目，並核准最新版本。報價可列印或儲存為 PDF；額外費用可在變更申請中查看並核准。"
      ]
    ],
    "prep": [
      [
        "Excel 匯入、標籤與結算",
        "可直接填寫商品，也可下載並上傳對應平台的 Excel 範本。登錄後請為每個箱子列印 FLEX 入庫標籤，並依 SKU 附上所需的商品標籤 PDF。在入庫與作業頁面查看進度，在使用與結算頁面查詢實際完成數量與預估作業費。"
      ]
    ],
    "import": [
      [
        "核准報價與查看韓國境內交貨進度",
        "在工作區填寫品項、數量、韓國境內交貨地點與期望日期，以申請報價。核准前請確認進口商、韓國境內供貨方、報價包含的費用與交貨條件。核准後可在作業清單查看聯絡窗口記錄的進口、交貨進度與完成資訊。"
      ]
    ],
    "recommerce": [
      [
        "如何取得退貨驗貨結果",
        "FLEX 接收退件，記錄商品狀況、數量及驗貨照片，並分類為可重新入庫、需重新包裝或暫緩處理。請向 FLEX 聯絡窗口查詢結果與後續安排。作業費依已驗貨及實際重新包裝的件數計算。銷售通路庫存更新另行協商。 退貨工作區由 FLEX 營運人員使用。"
      ]
    ]
  },
  "de": {
    "e-shipping": [
      [
        "Freigabe und Betriebsmodelle",
        "Unternehmen in Korea und im Ausland wählen bei der Anmeldung Lagerbetrieb durch FLEX oder WMS-Miete. FLEX übernimmt die vereinbarten Arbeiten in Korea. Nach Freigabe kann Ihr Team eigene Sendungen annehmen, wiegen, etikettieren und nach Zielland sortieren."
      ],
      [
        "MAWB, Exportdokumente und Lagerarbeit",
        "Nach der Freigabe verwalten Sie MAWB und erstellen Export- und Transportdokumente im WMS. Die direkte Übermittlung an Behörden ist noch nicht verfügbar. Lagerfunktionen sind Mietkunden vorbehalten. Erfassen Sie Artikel einzeln oder in Excel je Zeile unter derselben Auftragsnummer."
      ],
      [
        "White-Label-Portal und Kundenverwaltung",
        "Das White-Label-Portal können Sie bei der Anmeldung oder später im WMS beantragen. Erst nach Einrichtung und Zuweisung durch FLEX sieht der Administrator die Kundenverwaltung. Eingeladene Kunden verwalten dort ihre eigenen Aufträge und Dokumente."
      ]
    ],
    "my-ship": [
      [
        "In Korea gekaufte Waren erfassen",
        "Nutzen Sie die koreanische Lageradresse und Ihre Postfachnummer, sobald beide angezeigt werden. Geben Sie die Inlandssendungsnummer und Artikel ein oder prüfen Sie die aus einem Bestell-Screenshot gelesenen Daten. Wählen Sie Einzelversand, Sammelversand oder entscheiden Sie nach der Einlagerung."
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
        "Kauf in Korea beauftragen",
        "Senden Sie Link, Variante und Menge und prüfen Sie das Angebot für Ware, Inlandsversand und Einkaufsservice. Bei echten Aufträgen kauft FLEX nach Zahlungseingang. Aktivieren Sie für den Auslandsversand MY SHIP im Profil, damit die Bestellung nach Erfassung der Inlandssendungsnummer übernommen werden kann."
      ],
      [
        "Gutschrift der Kaufservicegebühr und Kombirabatt",
        "Ab 150 USD Warenwert pro Bestellung ziehen wir bei Auslandsversand mit MY SHIP die Basisgebühr von 1,45 USD oder die Gebühr für die Auspackkontrolle von 2,90 USD vom Versandangebot ab. Die Detailprüfung kostet weiterhin 4,90 USD. Bei Übergabe an einen von Ihnen gewählten Versanddienstleister entfällt die Gutschrift. Im MY SHIP-Angebot werden die Gutschrift und der Kombirabatt getrennt ausgewiesen. Je nach Sendung ist das Zusammenpacken nach dem Auspacken für bis zu drei verknüpfte Kartons kostenlos oder der Versand wird um 1 USD günstiger."
      ]
    ],
    "sourcing": [
      [
        "Angebot für Beschaffung oder Kauf im Ausland",
        "Unternehmen und Privatpersonen in Korea können im Arbeitsbereich ein Angebot anfordern. Senden Sie Produktlink und Menge oder Modell, Spezifikationen und Referenzen. Unternehmen prüfen die Einfuhrbedingungen im eigenen Namen, Privatpersonen die Kauf- und Lieferbedingungen."
      ],
      [
        "Angebot prüfen, freigeben und ändern",
        "Fordern Sie ein Angebot per Produktlink an oder lassen Sie FLEX anhand von Modell und Spezifikationen suchen. Prüfen Sie in der Anfrage die geschätzten Gesamtkosten, Vorauszahlungen an FLEX, direkte Zahlungen und später fällige Beträge. Geben Sie das neueste Angebot frei und drucken Sie es aus oder speichern Sie es als PDF. Zusatzkosten können Sie im Änderungsantrag prüfen und freigeben."
      ]
    ],
    "prep": [
      [
        "Excel-Import, Etiketten und Abrechnung",
        "Erfassen Sie Artikel direkt oder verwenden Sie die Excel-Vorlage Ihrer Plattform. Drucken Sie nach der Anmeldung für jeden Karton ein FLEX-Eingangsetikett und fügen Sie die benötigten Artikeletiketten als PDF je SKU bei. Unter Wareneingang und Bearbeitung sehen Sie den Fortschritt und unter Nutzung und Abrechnung die erledigten Mengen und geschätzten Kosten."
      ]
    ],
    "import": [
      [
        "Angebotsfreigabe und Lieferstatus in Korea",
        "Geben Sie im Arbeitsbereich Artikel, Mengen, Lieferort in Korea und Wunschtermin an. Prüfen Sie vor der Freigabe den eingetragenen Importeur, den Lieferanten in Korea sowie Leistungen, Kosten und Lieferbedingungen. In der Auftragsliste sehen Sie anschließend die von Ihrer Ansprechperson erfassten Fortschritts- und Abschlussmeldungen."
      ]
    ],
    "recommerce": [
      [
        "So erhalten Sie die Prüfergebnisse für Retouren",
        "FLEX nimmt Retouren an, dokumentiert Zustand, Stückzahl und Fotos und stuft die Ware als wieder einlagerbar, neu zu verpacken oder zurückzustellen ein. Ihre FLEX-Ansprechperson teilt Ihnen das Ergebnis und die nächsten Schritte mit. Abgerechnet werden geprüfte und tatsächlich neu verpackte Stücke. Die Bestandsaktualisierung im Vertriebskanal wird separat vereinbart. Das Retouren-WMS wird vom FLEX-Team bedient."
      ]
    ]
  },
  "fr": {
    "e-shipping": [
      [
        "Validation et modes de fonctionnement",
        "Les entreprises en Corée ou à l’étranger choisissent la gestion des opérations ou la location du WMS. FLEX assure les opérations convenues en Corée. Après validation de la location, votre équipe réceptionne, pèse, étiquette et trie ses propres envois par destination."
      ],
      [
        "MAWB, documents d’exportation et opérations",
        "Après validation, gérez le MAWB et préparez les documents d’exportation et de transport dans le WMS. La transmission directe aux autorités n’est pas encore reliée. Les opérations d’entrepôt sont réservées aux locataires. Ajoutez chaque article séparément ou utilisez une ligne Excel par article sous le même numéro de commande."
      ],
      [
        "Portail en marque blanche et gestion des clients",
        "Demandez un portail en marque blanche avec votre dossier ou plus tard dans le WMS. La gestion des clients s’ouvre au compte désigné par FLEX après création du portail. Les clients invités y gèrent leurs propres commandes et documents."
      ]
    ],
    "my-ship": [
      [
        "Enregistrer les achats en Corée",
        "Lorsque l’adresse de l’entrepôt coréen et votre numéro de boîte apparaissent, utilisez-les pour la livraison du vendeur. Saisissez le suivi local et les articles ou vérifiez les données extraites d’une capture de commande. Choisissez l’envoi direct, le regroupement ou l’expédition après stockage."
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
        "Demander un achat en Corée",
        "Envoyez le lien, la variante et la quantité, puis vérifiez le devis de l’achat, de la livraison locale et du service. Pour une commande réelle, FLEX achète après confirmation du paiement. Pour expédier à l’étranger, activez MY SHIP dans votre profil. Après saisie du suivi local, la commande peut y être réceptionnée et expédiée."
      ],
      [
        "Déduction des frais d’achat et remise combinée",
        "À partir de 150 USD de produits par commande expédiée à l’étranger avec MY SHIP, les frais de base (1,45 USD) ou de contrôle au déballage (2,90 USD) sont déduits du devis d’expédition. L’inspection détaillée reste à 4,90 USD. La déduction ne s’applique pas si la commande est remise à un transporteur de votre choix. Le devis MY SHIP affiche séparément la déduction et la remise combinée. Selon l’envoi, cette remise couvre le groupage après déballage de trois cartons liés au maximum ou réduit le transport de 1 USD."
      ]
    ],
    "sourcing": [
      [
        "Devis pour achat ou sourcing à l’étranger",
        "Les entreprises et les particuliers en Corée peuvent demander un devis dans l’espace de travail. Envoyez le lien et la quantité ou indiquez le modèle, les caractéristiques et les références recherchées. Les entreprises vérifient les conditions d’importation à leur nom, les particuliers celles de l’achat et de la livraison."
      ],
      [
        "Consulter, approuver et modifier un devis",
        "Demandez un devis avec un lien produit ou demandez à FLEX de rechercher le produit à partir de son modèle et de ses caractéristiques. Dans le détail de la demande, vérifiez le total estimé, l’acompte à FLEX, les paiements directs et les frais à régler ultérieurement. Approuvez la dernière version, puis imprimez-la ou enregistrez-la en PDF. Consultez et approuvez les frais supplémentaires dans la demande de modification."
      ]
    ],
    "prep": [
      [
        "Import Excel, étiquettes et facturation",
        "Saisissez les produits à la main ou utilisez le modèle Excel de votre plateforme. Après enregistrement, imprimez une étiquette de réception FLEX par carton et joignez les PDF d’étiquettes produit par SKU si nécessaire. Suivez les opérations dans Réception et traitement, puis consultez les quantités traitées et les frais estimés dans Utilisation et facturation."
      ]
    ],
    "import": [
      [
        "Validation du devis et suivi de la livraison en Corée",
        "Dans l’espace de travail, indiquez les articles, les quantités, le lieu de livraison en Corée et les dates souhaitées. Avant de valider le devis, vérifiez l’importateur déclaré, le fournisseur local, les frais inclus et les conditions de livraison. Après validation, retrouvez dans la liste des opérations les mises à jour et le compte rendu de livraison saisis par votre contact."
      ]
    ],
    "recommerce": [
      [
        "Comment recevoir les résultats du contrôle des retours",
        "FLEX réceptionne les retours, enregistre leur état, les quantités et les photos, puis classe les produits à remettre en stock, à réemballer ou à mettre en attente. Votre contact FLEX vous communique les résultats et la suite. Les frais sont calculés selon les unités contrôlées et effectivement réemballées. La mise à jour du stock sur votre canal de vente fait l’objet d’un accord séparé. L’espace de gestion des retours est utilisé par l’équipe FLEX."
      ]
    ]
  },
  "es": {
    "e-shipping": [
      [
        "Aprobación y modalidades",
        "Las empresas de Corea y del extranjero eligen entre delegar las operaciones o alquilar el WMS. FLEX realiza las tareas acordadas en Corea. Tras aprobarse el alquiler, tu equipo recibe, pesa, etiqueta y clasifica sus propios envíos por destino."
      ],
      [
        "MAWB, documentos de exportación y almacén",
        "Tras la aprobación, usa el WMS para gestionar el MAWB y preparar documentos de exportación y transporte. El envío directo a autoridades aún no está conectado. Las operaciones de almacén están disponibles para clientes de alquiler. Añade cada artículo por separado o usa una fila de Excel por artículo con el mismo número de pedido."
      ],
      [
        "Portal de marca blanca y gestión de clientes",
        "Solicita el portal de marca blanca con tu alta o más adelante desde el WMS. FLEX crea el portal y habilita la gestión de clientes para el administrador designado. Los clientes invitados gestionan allí sus propios pedidos y documentos."
      ]
    ],
    "my-ship": [
      [
        "Registrar compras en Corea",
        "Cuando aparezcan la dirección del almacén coreano y tu número de buzón, úsalos como destino del vendedor. Registra el seguimiento nacional y los productos manualmente o revisa lo leído de una captura. Elige envío directo, agrupado o decide después desde tu almacén."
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
        "Solicitar una compra en Corea",
        "Envía el enlace, las opciones y la cantidad. Revisa el presupuesto del producto, el envío local y el servicio de compra. En pedidos reales, FLEX compra tras confirmar el pago. Activa MY SHIP en tu perfil para recibir y enviar el pedido al extranjero cuando se registre el seguimiento nacional."
      ],
      [
        "Descuento de la tarifa de compra y ventaja combinada",
        "Si los productos de un pedido suman al menos 150 USD y lo envías al extranjero con MY SHIP, descontamos del presupuesto de envío la tarifa básica de 1,45 USD o la de inspección al abrir el paquete de 2,90 USD. La inspección detallada sigue costando 4,90 USD. No se descuenta la tarifa de compra si entregamos el pedido al transportista que elijas. El presupuesto de MY SHIP muestra ambos descuentos por separado. Según el envío, la ventaja combinada cubre la agrupación tras desembalar hasta tres cajas vinculadas o descuenta 1 USD del envío."
      ]
    ],
    "sourcing": [
      [
        "Presupuesto de búsqueda o compra en el extranjero",
        "Empresas y particulares en Corea pueden solicitar presupuesto. Envía el enlace y la cantidad o indica el modelo, la especificación y las referencias del producto que buscas. Las empresas revisan las condiciones de importación a su nombre y los particulares las de compra y recepción."
      ],
      [
        "Revisar, aprobar y modificar presupuestos",
        "Solicita un presupuesto con un enlace del producto o pide a FLEX que lo busque por modelo y especificaciones. Revisa el total estimado, el anticipo a FLEX, los pagos directos y los gastos pendientes en el detalle de la solicitud. Aprueba la última versión, imprímela o guárdala como PDF. Puedes revisar y aprobar los costes adicionales en la solicitud de cambio."
      ]
    ],
    "prep": [
      [
        "Importación desde Excel, etiquetas y liquidación",
        "Introduce los productos manualmente o usa la plantilla de Excel de tu plataforma. Tras el registro, imprime una etiqueta de recepción FLEX por caja y adjunta por SKU los PDF de etiquetas que correspondan. Consulta el progreso en Recepción y trabajos, y las cantidades completadas y los cargos estimados en Uso y liquidación."
      ]
    ],
    "import": [
      [
        "Aprobación del presupuesto y seguimiento de la entrega en Corea",
        "Solicita un presupuesto en el área de trabajo con los artículos, las cantidades, el lugar de entrega en Corea y las fechas deseadas. Antes de aprobarlo, confirma quién figura como importador, quién suministra en Corea, los gastos incluidos y las condiciones. Después, consulta en la lista de trabajos el progreso y la finalización que registre tu contacto."
      ]
    ],
    "recommerce": [
      [
        "Cómo recibir los resultados de inspección de devoluciones",
        "FLEX recibe las devoluciones, registra el estado, la cantidad y las fotos y clasifica los artículos para reponerlos, reembalarlos o dejarlos en espera. Tu contacto en FLEX te comunica los resultados y los siguientes pasos. Los cargos se calculan por las unidades revisadas o efectivamente reembaladas. La actualización del inventario en el canal de venta se acuerda aparte. El entorno de gestión de devoluciones lo utiliza el equipo de FLEX."
      ]
    ]
  },
  "ru": {
    "e-shipping": [
      [
        "Одобрение и режимы работы",
        "Компании в Корее и за рубежом при подаче заявки выбирают услуги склада FLEX или аренду WMS. FLEX выполняет оговорённые операции в Корее. После одобрения аренды ваша команда принимает, взвешивает, маркирует и сортирует собственные отправления."
      ],
      [
        "MAWB, экспортные документы и склад",
        "После одобрения в WMS можно вести MAWB и готовить экспортные и транспортные документы. Прямая подача в ведомства пока не подключена. Складские операции доступны арендаторам. Позиции добавляются отдельно, в Excel — по одной строке на позицию под общим номером заказа."
      ],
      [
        "Брендированный портал и управление клиентами",
        "Брендированный портал можно запросить при подаче заявки или позже в WMS. После создания портала FLEX назначает администратора, которому становится доступно управление клиентами. Приглашённые клиенты видят свои заказы и документы."
      ]
    ],
    "my-ship": [
      [
        "Регистрация покупок в Корее",
        "Когда появятся адрес корейского склада и номер ячейки, укажите их продавцу. Введите трек-номер и товары или проверьте данные, извлечённые из снимка заказа. Выберите отдельную отправку, объединение посылок или оформление после поступления на склад."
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
        "Заявка на покупку в Корее",
        "Отправьте ссылку, параметры и количество, затем проверьте расчёт товара, доставки по Корее и услуги покупки. Для реальных заказов FLEX покупает после подтверждения оплаты. Для отправки за рубеж включите MY SHIP в профиле. После добавления корейского трек-номера заказ можно передать в MY SHIP."
      ],
      [
        "Вычет комиссии за выкуп и скидка за совместное использование",
        "При стоимости товаров от 150 долларов США в одном заказе и международной доставке через MY SHIP из расчёта доставки вычитается базовая комиссия (1,45 доллара) или комиссия за проверку после распаковки (2,90 доллара). Детальная проверка по-прежнему стоит 4,90 доллара США. При передаче заказа выбранному вами перевозчику комиссия не вычитается. В расчёте MY SHIP вычет комиссии и скидка за совместное использование указаны отдельно. В зависимости от отправления скидка покрывает объединение после распаковки до трёх связанных коробок или уменьшает стоимость доставки на 1 доллар США."
      ]
    ],
    "sourcing": [
      [
        "Расчёт поиска и покупки товаров за рубежом",
        "Компании и частные лица в Корее могут запросить расчёт в рабочем разделе. Укажите ссылку и количество либо пришлите модель, характеристики и примеры. Компании проверяют условия импорта от своего имени, частные лица — условия личной покупки и доставки."
      ],
      [
        "Просмотр, утверждение и изменение расчёта",
        "Запросите расчёт по ссылке на товар или попросите FLEX подобрать товар по модели и характеристикам. В деталях заявки проверьте общую предварительную стоимость, предоплату FLEX, прямые платежи и суммы к последующей оплате. Утвердите последнюю версию, распечатайте её или сохраните в PDF. Дополнительные расходы можно проверить и утвердить в заявке на изменение."
      ]
    ],
    "prep": [
      [
        "Импорт из Excel, этикетки и расчёт",
        "Введите товары вручную или загрузите таблицу по шаблону вашей площадки. После регистрации распечатайте приёмную этикетку FLEX для каждой коробки и при необходимости приложите PDF товарных этикеток по SKU. Статус работ можно посмотреть в разделе приёмки и обработки, фактическое количество и предварительные расходы — в разделе услуг и расчётов."
      ]
    ],
    "import": [
      [
        "Утверждение расчёта и ход поставки по Корее",
        "Укажите в рабочем разделе товары, количество, место доставки по Корее и желаемые сроки. Перед утверждением уточните, кто указан импортёром и поставщиком в Корее, какие расходы включены и каковы условия поставки. Затем проверяйте в списке работ этапы импорта, доставки и сведения о завершении, которые вносит ваш менеджер."
      ]
    ],
    "recommerce": [
      [
        "Как получить результаты проверки возвратов",
        "FLEX принимает возвраты, фиксирует состояние, количество и фотографии, затем распределяет товары на повторное размещение, переупаковку или ожидание решения. Узнайте результаты и дальнейшие шаги у своего менеджера FLEX. Плата рассчитывается по фактически проверенным и переупакованным единицам. Обновление остатков на торговой площадке согласуется отдельно. Рабочим разделом возвратов пользуется команда FLEX."
      ]
    ]
  }
};
  const recentServiceNotes={
  "ko": {
    "express": [
      "HS 코드 확인과 화물 추적",
      "주문 품목에 HS 코드를 입력하거나, 모르면 FLEX에 확인을 요청할 수 있습니다. 품목명이나 HS 코드가 선적 제한에 해당하면 관리자가 검토합니다. Tracking API를 활성화한 고객은 도착 국가와 입고·계측·분류·BAG·MAWB·운송사 인계 기록을 조회할 수 있습니다."
    ],
    "ship": [
      "선적 보류와 국내 반송",
      "선적 제한 검토 중에는 합포장과 해외 발송이 보류됩니다. 해외 발송 불가 판정을 받으면 주문관리에서 판매처 수거 또는 FLEX 신규 택배 반송을 신청할 수 있습니다. 처리 상태와 반송 운송장은 입고 운송장과 별도로 표시됩니다."
    ],
    "credit": [
      "구매대행료 차감과 결합 할인",
      "한 주문의 상품값이 $150 이상이고 MY SHIP으로 해외배송하면, 기본 구매대행료 $1.45 또는 개봉 검수료 $2.90을 배송 견적에서 차감합니다. 정밀검수는 $4.90 그대로입니다. 지정 운송사에 인계하는 주문도 구매대행료 차감 대상에서 제외됩니다."
    ]
  },
  "en": {
    "express": [
      "HS code review and tracking",
      "Enter an HS code for each item, or ask FLEX to check it. Staff review shipments flagged by an item name or HS code. If Tracking API access is enabled for your account, you can look up the destination country and events for receiving, measurement, sorting, bagging, MAWB and carrier handover."
    ],
    "ship": [
      "Shipping holds and returns within Korea",
      "Consolidation and international dispatch are paused during a shipping restriction review. If your parcel cannot ship overseas, use Orders to request seller pickup or a new domestic return shipment arranged by FLEX. The return status and tracking number are shown separately from inbound tracking."
    ],
    "credit": [
      "Purchase fee credit and combined-service discount",
      "If your order contains at least $150 in merchandise and ships overseas with MY SHIP, we deduct the $1.45 Basic or $2.90 unboxing inspection fee from your shipping quote. Detailed inspection remains $4.90. Orders handed over to a carrier you choose receive no purchase fee credit."
    ]
  },
  "ja": {
    "express": [
      "HSコードの確認と貨物追跡",
      "品目ごとにHSコードを入力できます。不明な場合はFLEXに確認を依頼してください。品名やHSコードが発送制限に該当すると、担当者が確認します。Tracking APIを有効にした顧客は、到着国と入庫・計測・仕分け・袋詰め・MAWB・運送会社への引き渡しの記録を照会できます。"
    ],
    "ship": [
      "発送保留と韓国内での返品",
      "発送制限の確認中は、同梱と海外発送が保留されます。海外発送不可の場合は、注文管理から販売店による集荷、またはFLEX手配の韓国内返品を申請できます。返品状況と追跡番号は、入庫時の追跡番号とは別に表示されます。"
    ],
    "credit": [
      "購入代行手数料の割引と併用特典",
      "1件の商品代が150米ドル以上でMY SHIPの海外配送を利用すると、基本手数料の1.45米ドルまたは開封検品付きの2.90米ドルを送料見積もりから差し引きます。 詳細検品は4.90米ドルのままです。指定の配送業者に引き渡す注文も手数料割引の対象外です。"
    ]
  },
  "zh-CN": {
    "express": [
      "HS 编码核对与货物追踪",
      "可为每件商品填写 HS 编码，不确定时可请 FLEX 核对。商品名称或 HS 编码触发运输限制时，由工作人员审核。已启用 Tracking API 的客户可查询目的国及入库、测量、分拣、装袋、MAWB 和承运商交接记录。"
    ],
    "ship": [
      "发货暂缓与韩国境内退回",
      "运输限制审核期间暂停合箱和国际发货。无法寄往海外的包裹，可在订单管理中申请卖家取件，或由 FLEX 安排新的韩国境内退件。退件进度和运单号与入库运单分开显示。"
    ],
    "credit": [
      "代购费抵扣与联用优惠",
      "单笔商品金额满150美元且通过 MY SHIP 寄往海外时，基础代购费1.45美元或含开箱验货的代购费2.90美元将从运费报价中抵扣。 精细验货仍为4.90美元。订单交给您指定的承运商时，也不抵扣代购费。"
    ]
  },
  "zh-TW": {
    "express": [
      "HS 編碼核對與貨件追蹤",
      "可為每項商品填寫 HS 編碼，不確定時可請 FLEX 核對。品名或 HS 編碼觸發運送限制時，由工作人員審查。已啟用 Tracking API 的客戶可查詢目的國及入庫、量測、分揀、裝袋、MAWB 和承運商交接紀錄。"
    ],
    "ship": [
      "暫緩出貨與韓國境內退回",
      "運送限制審查期間暫停合箱和國際寄送。無法寄往海外的包裹，可在訂單管理中申請賣家取件，或由 FLEX 安排新的韓國境內退件。退件進度及運單編號會和入庫運單分開顯示。"
    ],
    "credit": [
      "代購費折抵與搭配優惠",
      "單筆商品金額滿150美元且使用 MY SHIP 寄往海外時，基本代購費1.45美元或含開箱驗貨的代購費2.90美元將從運費報價中折抵。 精細驗貨仍為4.90美元。訂單交給您指定的承運商時，也不折抵代購費。"
    ]
  },
  "de": {
    "express": [
      "HS-Code-Prüfung und Sendungsverfolgung",
      "Geben Sie je Artikel einen HS-Code an oder bitten Sie FLEX um Prüfung. Bei Hinweisen auf Versandbeschränkungen anhand der Artikelbezeichnung oder des HS-Codes prüft unser Team die Sendung. Mit aktivierter Tracking API können Sie Zielland und Ereignisse von der Annahme über Vermessung, Sortierung, Frachtbeutel und MAWB bis zur Übergabe abfragen."
    ],
    "ship": [
      "Versandstopp und Rücksendung innerhalb Koreas",
      "Während der Prüfung auf Versandbeschränkungen ruhen Zusammenpacken und Auslandsversand. Ist ein Auslandsversand ausgeschlossen, können Sie in der Bestellübersicht die Abholung durch den Händler oder eine von FLEX organisierte Inlandsrücksendung beantragen. Rücksendestatus und Sendungsnummer werden getrennt von der Eingangsnummer angezeigt."
    ],
    "credit": [
      "Gutschrift der Kaufservicegebühr und Kombirabatt",
      "Ab 150 USD Warenwert pro Bestellung ziehen wir bei Auslandsversand mit MY SHIP die Basisgebühr von 1,45 USD oder die Gebühr für die Auspackkontrolle von 2,90 USD vom Versandangebot ab. Die Detailprüfung kostet weiterhin 4,90 USD. Bei Übergabe an einen von Ihnen gewählten Versanddienstleister entfällt die Gutschrift."
    ]
  },
  "fr": {
    "express": [
      "Vérification du code SH et suivi",
      "Saisissez un code SH par article ou demandez à FLEX de le vérifier. Notre équipe examine les envois signalés par le nom de l’article ou son code SH. Si l’API de suivi est activée pour votre compte, vous pouvez consulter le pays de destination et les étapes de réception, de mesure, de tri, de mise en sac, de liaison MAWB et de remise au transporteur."
    ],
    "ship": [
      "Blocage d’expédition et retour en Corée",
      "Le groupage et l’expédition internationale sont suspendus pendant la vérification des restrictions. Si le colis ne peut pas être expédié à l’étranger, demandez dans vos commandes une collecte par le vendeur ou un retour en Corée organisé par FLEX. Le statut et le numéro de retour sont affichés séparément du suivi à l’arrivée."
    ],
    "credit": [
      "Déduction des frais d’achat et remise combinée",
      "À partir de 150 USD de produits par commande expédiée à l’étranger avec MY SHIP, les frais de base (1,45 USD) ou de contrôle au déballage (2,90 USD) sont déduits du devis d’expédition. L’inspection détaillée reste à 4,90 USD. La déduction ne s’applique pas si la commande est remise à un transporteur de votre choix."
    ]
  },
  "es": {
    "express": [
      "Revisión del código SA y seguimiento",
      "Introduce el código SA de cada producto o pídele a FLEX que lo verifique. Nuestro equipo revisa los envíos señalados por el nombre del producto o su código SA. Si tienes activada la API de seguimiento, puedes consultar el país de destino y los eventos de recepción, medición, clasificación, ensacado, enlace con el MAWB y entrega al transportista."
    ],
    "ship": [
      "Envíos retenidos y devoluciones en Corea",
      "La agrupación y el envío internacional se suspenden mientras se revisan las restricciones. Si no se puede enviar el paquete al extranjero, solicita desde Pedidos que lo recoja el vendedor o que FLEX organice una devolución nacional. El estado y el número de seguimiento de la devolución aparecen por separado del seguimiento de entrada."
    ],
    "credit": [
      "Descuento de la tarifa de compra y ventaja combinada",
      "Si los productos de un pedido suman al menos 150 USD y lo envías al extranjero con MY SHIP, descontamos del presupuesto de envío la tarifa básica de 1,45 USD o la de inspección al abrir el paquete de 2,90 USD. La inspección detallada sigue costando 4,90 USD. No se descuenta la tarifa de compra si entregamos el pedido al transportista que elijas."
    ]
  },
  "ru": {
    "express": [
      "Проверка кода ТН ВЭД и отслеживание",
      "Укажите код ТН ВЭД для каждого товара или попросите FLEX его проверить. Сотрудники проверят отправление, если название товара или код указывают на ограничение. При активном доступе к API отслеживания можно узнать страну назначения и увидеть приёмку, обмер, сортировку, упаковку в мешки, привязку MAWB и передачу перевозчику."
    ],
    "ship": [
      "Приостановка отправки и возврат по Корее",
      "На время проверки ограничений объединение посылок и международная отправка приостанавливаются. Если товар нельзя отправить за рубеж, в разделе заказов можно запросить забор продавцом или возврат по Корее через FLEX. Статус и трек-номер возврата показаны отдельно от номера входящей посылки."
    ],
    "credit": [
      "Вычет комиссии за выкуп и скидка за совместное использование",
      "При стоимости товаров от 150 долларов США в одном заказе и международной доставке через MY SHIP из расчёта доставки вычитается базовая комиссия (1,45 доллара) или комиссия за проверку после распаковки (2,90 доллара). Детальная проверка по-прежнему стоит 4,90 доллара США. При передаче заказа выбранному вами перевозчику комиссия не вычитается."
    ]
  }
};
  function visibleServiceNotes(){
    const notes = localizedServiceNotes[locale]?.[code] ?? serviceNotes[code].map(([koTitle,enTitle,koText,enText])=>
      locale==='ko'?[koTitle,koText]:[enTitle,enText]);
    const recent=recentServiceNotes[locale]??recentServiceNotes.en;
    if(code==='my-ship')return [...notes,recent.ship,recent.credit];
    if(code!=='e-shipping')return notes;
    return [notes[0],managedApplicationNotes[locale]??managedApplicationNotes.en,
      rentalUsageNotes[locale]??rentalUsageNotes.en,...notes.slice(1),recent.express];
  }
  function drawServiceNotes() {
    let section = $('current-service-guide');
    if (!section) {
      section = document.createElement('section');
      section.id = 'current-service-guide';
      section.setAttribute('aria-labelledby','current-service-guide-heading');
      section.style.cssText = 'margin-block:2rem;padding:clamp(16px,3vw,30px);border:1px solid var(--line);border-radius:12px;background:var(--white)';
      document.querySelector('.practice').before(section);
    }
    const language = localizedServiceNotes[locale]?.[code] ? locale : locale === 'ko' ? 'ko' : 'en';
    const rows = visibleServiceNotes();
    const heading = '<h2 id="current-service-guide-heading" style="font-size:1.25rem;margin-bottom:12px">'+esc(serviceNoteHeading[locale] || serviceNoteHeading.en)+'</h2>';
    section.innerHTML = heading + rows.map(([label, text], i) =>
      '<details '+(i===0||(code==='my-buy'&&i===1)?'open ':'')+'lang="'+language+'" style="border-top:1px solid var(--line);padding:12px 0"><summary style="font-weight:700">'+esc(label)+'</summary><p style="margin-top:8px;line-height:1.7">'+esc(text)+'</p></details>'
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
  const videoCopy={
    ko:['서비스 영상을 불러오는 중입니다.','영상이 열리지 않았습니다. 새 탭에서 재생해 보세요.','영상의 재생 버튼을 눌러 주세요.','새 탭에서 영상 열기'],
    en:['Loading the service video…','The video could not load. Try opening it in a new tab.','Press play to watch the video.','Open video in a new tab'],
    ja:['サービス動画を読み込んでいます。','動画を読み込めませんでした。新しいタブで開いてください。','再生ボタンを押してください。','動画を新しいタブで開く'],
    'zh-CN':['正在加载服务视频。','无法加载视频，请在新标签页中打开。','请点击播放按钮。','在新标签页中打开视频'],
    'zh-TW':['正在載入服務影片。','無法載入影片，請在新分頁開啟。','請按播放按鈕。','在新分頁開啟影片'],
    de:['Das Servicevideo wird geladen.','Das Video konnte nicht geladen werden. Öffnen Sie es in einem neuen Tab.','Drücken Sie auf Wiedergabe.','Video in neuem Tab öffnen'],
    fr:['Chargement de la vidéo de présentation.','La vidéo n’a pas pu se charger. Ouvrez-la dans un nouvel onglet.','Appuyez sur Lecture pour lancer la vidéo.','Ouvrir la vidéo dans un nouvel onglet'],
    es:['Cargando el vídeo del servicio.','No se pudo cargar el vídeo. Ábrelo en una pestaña nueva.','Pulsa reproducir para ver el vídeo.','Abrir el vídeo en una pestaña nueva'],
    ru:['Загрузка видео о сервисе.','Не удалось загрузить видео. Откройте его в новой вкладке.','Нажмите кнопку воспроизведения.','Открыть видео в новой вкладке'],
  };
  const viewer=$('viewer');
  const video=viewer.querySelector('video');
  let videoAttempt=0;
  $('film').onclick=()=>{
    pause();
    const attempt=++videoAttempt;
    const info=filmInfo();
    const [loading,failed,manual,openInTab]=videoCopy[locale]||videoCopy.en;
    const source=(offline?'':'/')+info.src;
    const message=document.createElement('span');
    message.setAttribute('role','status');
    message.textContent=loading;
    const link=document.createElement('a');
    link.href=source;
    link.target='_blank';
    link.rel='noopener';
    link.textContent=openInTab;
    link.style.textDecoration='underline';
    $('video-name').textContent=title(code)+' · '+info.lang;
    $('video-note').replaceChildren(message,document.createElement('br'),link);
    video.onplaying=()=>{
      message.textContent=t('서비스 흐름을 소개하는 영상입니다. 단계별 연습은 영상을 닫고 진행하세요.','This is an overview. Close the player to practise each step.');
    };
    video.onerror=()=>{message.textContent=failed};
    viewer.showModal();
    video.src=source;
    video.play().catch(error=>{
      if(attempt!==videoAttempt||error.name==='AbortError')return;
      message.textContent=error.name==='NotAllowedError'?manual:failed;
    });
  };
  viewer.onclose=()=>{
    videoAttempt++;
    video.onplaying=null;
    video.onerror=null;
    video.pause();
    video.removeAttribute('src');
    video.load();
  };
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
