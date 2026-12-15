// A self-contained US route exercise. State is kept for this page only.
window.createExpressGuide = ({t,esc,mock,pairs,btn,option,field,select,redraw,say,mark,active}) => {
  const list = [
    ['quote','견적 문의와 이용 승인','Request a quote','서비스 소개  ›  도입문의','Service page  ›  Service inquiry',
     '목적지와 월 물량, 맡길 작업을 정리합니다. 견적과 작업 범위를 합의한 뒤 이용 승인을 받아야 주문을 등록할 수 있습니다.',
     'Describe the route, volume and work you need. Agree on a quote and wait for service approval before placing orders.'],
    ['flight','MAWB 등록/관리','Register a MAWB','운영공간  ›  MAWB 등록/관리','Workspace  ›  MAWB',
     '항공 운송을 맡은 파트너에게 받은 주 항공화물운송장 번호를 운항일과 국가별로 등록합니다. 이 예시에서는 미국행 항공편을 사용합니다.',
     'Enter the master air waybill number supplied by your freight partner, with its flight date and destination country. This example uses a US flight.'],
    ['order','주문 등록','Register orders','운영공간  ›  주문 등록','Workspace  ›  Orders',
     '상품이 여러 종류면 한 주문에 품목을 추가하세요. 신고금액은 개당 금액에 수량을 곱해 합산합니다. 엑셀에서는 같은 주문번호를 각 품목 행에 반복합니다.',
     'Add a line per item. We sum unit value × quantity for the whole order. In Excel, repeat the same order number on every item row.'],
    ['label','입고 라벨 출력·부착','Print and attach labels','주문관리  ›  주문 상세','Orders  ›  Order details',
     '주문번호와 입고 라벨 번호를 대조한 후 라벨을 출력해 해당 포장 겉면에 부착합니다. 판매자에게 전달할 때도 주문별 라벨을 구분하세요.',
     'Match each order with its inbound label. Print it and attach it to the correct parcel, or send the matching label to your supplier.'],
    ['receive','입고 확인과 계측','Check receipt and weight','대시보드  ›  배송 조회','Dashboard  ›  Tracking',
     '센터에서 라벨을 스캔하고 무게와 크기를 잽니다. 고객은 입고 라벨 번호로 진행 상태와 계측 결과를 조회합니다.',
     'The warehouse scans the parcel, weighs it and measures its dimensions. Use the inbound label number to track the result.'],
    ['bag','라벨 확인과 BAG 마감','Check labels and BAG closure','오류 확인  ›  주문 상세','Exceptions  ›  Order details',
     '도착지 배송 라벨이 필요한 경우 입고 라벨과 일치해야 합니다. 센터가 화물을 운송 단위(BAG)로 묶고 마감한 뒤 등록된 MAWB에 연결합니다.',
     'If needed, the last-mile label must match the inbound label. FLEX groups parcels into a shipping unit (BAG), closes it and links it to the registered MAWB.'],
    ['manifest','적하목록 초안','Draft manifest','운영공간  ›  주문관리','Workspace  ›  Orders',
     'BAG 마감 또는 출고 기록이 있는 주문의 적하목록 초안을 받습니다. 주문번호, BAG 번호, MAWB와 품목별 신고 내역을 확인하세요. 통관용 확정 서류와 구분하세요.',
     'Download the draft after BAG closure or dispatch. Verify order, BAG, MAWB and declared items. This is a working copy, not a final customs document.'],
    ['pickup','픽업 인계 확인','Confirm handover','대시보드  ›  출고 기록','Dashboard  ›  Dispatch records',
     '포장이 끝나도 운송사가 픽업하기 전에는 인계 대기 상태입니다. 지정 차량에 넘긴 이력을 확인하세요. 이후 해외 배송은 담당 운송사에 확인합니다.',
     'Packed parcels await collection. Check the handover record, then contact the designated carrier for onward tracking.'],
    ['settle','정산 내역 대조','Reconcile the statement','고객 보관 자료  ›  계약 견적서','Your records  ›  Agreed quote',
     '받은 정산서의 대상 기간과 완료 건수를 인계 기록에 맞춰 봅니다. 추가 작업은 합의한 단가와 실제 작업 내역을 대조하세요.',
     'Compare the statement period and completed handovers with your records. Check extra work against the agreed rates and activity log.']
  ];
  const steps = list.map(([key,ko,en,path,ep,desc,ed])=>({key,title:[ko,en],path:[path,ep],text:[desc,ed],staff:['receive','bag','pickup'].includes(key)}));
  const presets=()=>[1,2].map((n,i)=>({number:'DEMO-100'+n,country:'US',currency:'USD',items:[{name:'Cotton cap',quantity:1,price:18,origin:'KR'},...(i?[{name:'Canvas pouch',quantity:2,price:6,origin:'KR'}]:[])]}));
  const createOrder=(row,i)=>({...row,label:'FLEX019AF91BC43D'+String(i+1).padStart(4,'0'),recipient:'Alex Demo',city:'Los Angeles',region:'CA',postal:'90001',bag:'DMUS01',tracking:'',weight:1.4,length:30,width:20,height:12});
  const state=()=>{
    const orders=presets().map(createOrder);
    return {orders:[orders[1]],draft:structuredClone(orders[1]),index:0,excel:false,flight:{mawb:'123-12345675',date:'2027-01-12'},monthly:1200,partner:0,work:0,quote:0,last:true,mismatch:false,closed:false,received:0,picked:false,settled:false,attached:[],batch:false};
  };
  let s=state();
  const current=()=>s.orders[s.index];
  const total=o=>Number(o.items.reduce((a,item)=>a+item.quantity*item.price,0).toFixed(2));
  const count=o=>o.items.reduce((a,item)=>a+Number(item.quantity),0);
  const value=o=>o.currency+' '+total(o).toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:2});
  const actions=body=>`<div class="actions">${body}</div>`;
  const note=msg=>`<p class="notice">${msg}</p>`;
  const radios=(a,b,id,val)=>`<div class="options">${option(id+'0',a,!val)}${option(id+'1',b,!!val)}</div>`;
  const orderList=()=>s.orders.length===1?'':select('which',t('조회할 주문','Choose an order'),s.orders.map(o=>o.number),s.index);
  const summary=o=>pairs([[t('주문번호','Order'),o.number],[t('품목 / 수량','Lines / units'),o.items.length+' / '+count(o)],[t('신고금액 합계','Declared value'),value(o)],[t('수취인 · 국가','Recipient · country'),o.recipient+' · '+o.country]]);
  const progress=(n)=>`<div class="track">${[t('주문 등록','Registered'),t('입고','Received'),t('계측','Measured'),t('BAG 마감','BAG closed'),t('인계','Handover')].map((v,i)=>`<span class="${i<=n?'on':''}">${v}</span>`).join('')}</div>`;
  const manifestOrders=()=>s.orders.map((o,i)=>({...o,tracking:s.last?'LM-DEMO-'+(1001+i):'',status:s.picked?'DEPARTED':'BAG_CLOSED'}));
  const showQuote=()=>mock(t('FLEX E-SHIPPING 도입문의','Service inquiry'),note(t('시연 화면에서는 문의가 전송되지 않습니다. 예시 조건으로 협의와 승인 과정을 연습합니다.','Practice only. Inquiries are not sent.'))+
    pairs([[t('기업명 · 담당자','Company · contact'),'DEMO TRADE · Alex'],[t('연락처','Email'),'alex@example.com']])+
    `<div class="fields three">${field('dest',t('목적지','Destination'),'US · Los Angeles','readonly')}${field('monthly',t('예상 월 물량 (건)','Parcels per month'),s.monthly,'type="number" min="1" max="9999999"')}${select('partner',t('한국 파트너','Korean partner'),[t('있음','Yes'),t('없음','No'),t('협의 중','In discussion')],s.partner)}</div>`+
    select('work',t('요청 작업','Requested work'),[t('입고 · 계측 · 라벨 교체 · 포장 · 인계','Receive, measure, relabel, pack and hand over'),t('입고 · 계측 · 포장 · 인계','Receive, measure, pack and hand over')],s.work)+
    (s.quote?`<p class="tip">${t('협의 예시','Example terms')} · ${esc(s.monthly)} ${t('건/월, 지정 차량에 인계. 작업 범위, 단가, 정산 주기를 함께 확인합니다.','parcels/month, handover to the designated vehicle. Verify scope, rates and billing cycle.')}</p>`:'')+
    actions(btn('quote',t('견적 문의 미리보기','Preview inquiry'),s.quote?'':'primary')+(s.quote===1?btn('approve',t('협의·승인 결과 보기','See sample approval'),'primary'):s.quote===2?`<strong>✓ ${t('이용 승인 예시','Approval example')}</strong>`:'')));
  function showOrder(){
    const d=s.draft;
    const tabs=radios(t('직접 입력','Manual entry'),t('엑셀 대량 등록','Excel import'),'mode',s.excel);
    if(s.excel)return mock(t('주문 등록','Orders'),tabs+
      `<p>${t('주문 입력 시트의 3개 행을 불러오세요. DEMO-1001은 한 품목, DEMO-1002는 두 품목입니다.','Use the three rows on the 주문 입력 sheet. DEMO-1001 has one item line and DEMO-1002 has two.')}</p>`+
      actions(`<a class="btn" href="flex-guide-FLEX-E-SHIPPING-DEMO.xlsx" download>↓ ${t('연습용 엑셀 양식','Sample workbook')}</a>`+btn('preset',t('샘플 바로 불러오기','Use sample orders'),'primary'))+
      `<label>${t('연습용 파일만 선택 · 미국행 .xlsx, 5 MB 이하','Demo files only · US orders, .xlsx, up to 5 MB')}<input id="upload" type="file" accept=".xlsx"></label>`+
      (s.batch?`<h3>${s.orders.length} ${t('건 불러옴','orders loaded')}</h3>`+orderList()+summary(current()):'')+
      note(t('고객 정보가 있는 파일은 사용하지 마세요. 이 연습에서는 수취인과 주소를 예시 값으로 표시합니다.','Never use real customer data. Recipient and address information is replaced with sample details.')));
    const items=d.items.map((it,i)=>`<div class="item">
      ${field('name'+i,t('영문 상품명','Item name')+' '+(i+1),it.name,'maxlength="70"')}
      ${field('quantity'+i,t('수량','Qty'),it.quantity,'type="number" min="1" max="1000000"')}
      ${field('price'+i,t('개당 금액','Unit value'),it.price,'type="number" min="0" step=".01"')}
      ${field('origin'+i,t('원산지','Origin'),it.origin,'maxlength="2"')}
      <button class="btn" data-act="remove${i}" aria-label="${t('품목 삭제','Remove line')} ${i+1}" ${d.items.length===1?'disabled':''}>×</button></div>`).join('');
    return mock(t('미국행 주문 예시','Sample US order'),tabs+
      `<div class="fields">${field('number',t('주문번호','Order number'),d.number,'maxlength="40"')}${select('currency',t('신고 통화','Currency'),['USD','JPY','KRW','EUR'],['USD','JPY','KRW','EUR'].indexOf(d.currency))}</div>`+
      `<p class="tip">Alex Demo · 100 Demo St, Los Angeles, CA 90001, US</p><div class="items">${items}</div>`+
      `<div class="row">${btn('add',t('＋ 품목 추가','＋ Add item'))}<strong class="amount" id="total">${value(d)}</strong></div>`+
      actions(btn('saveOrder',t('예시 주문 등록','Register sample order'),'primary'))+
      `<p class="helper">${t('주문당 최대 25개 품목 · 예시 값을 바꾼 뒤 등록하면 다음 단계에 반영됩니다.','Up to 25 lines per order. Register your changes to use them in the next steps.')}</p>`);
  }
  function render(key){
    if(s.mismatch&&['manifest','pickup','settle'].includes(key))return mock(t('라벨 확인 필요','Label check required'),note(t('라벨 불일치로 보류 중인 사례입니다. 라벨 확인과 BAG 마감 단계에서 정정 결과를 확인하세요.','This example is on hold. Resolve the mismatch in the BAG closure step first.'))+'<div class="actions"><button class="btn primary" data-go="7">'+t('라벨 확인으로 이동','Check labels')+'</button></div>');
    const o=current(),f=s.flight,tagged=s.attached.includes(o.label);
    switch(key){
      case 'quote':return showQuote();
      case 'flight':return mock(t('항공편 정보','Flight information'),
        `<div class="fields three">${field('date',t('운항일','Flight date'),f.date,'type="date"')}${field('country',t('국가 코드','Country code'),'US','readonly')}${field('mawb','MAWB #',f.mawb,'maxlength="12" inputmode="numeric"')}</div>`+
        `<p class="tip">${t('시연 번호 123-12345675 · 주문과 별도로 등록할 수 있습니다.','Sample number 123-12345675. You can register it separately from orders.')}</p>`+actions(btn('saveFlight',t('예시 MAWB 저장','Save sample MAWB'),'primary')));
      case 'order':return showOrder();
      case 'label':return mock(t('입고 라벨','Inbound label'),orderList()+summary(o)+
        `<div class="stub"><div class="row"><div><div class="kicker">FLEX CENTER  /  DEMO</div><h3>${esc(o.label)}</h3><strong>US · ${esc(o.number)}</strong></div><span class="parcel ${tagged?'tagged':''}"></span></div></div>`+
        actions(btn('pdf',t('↓ 시연용 라벨 PDF','↓ Sample label PDF'))+btn('attach',tagged?t('✓ 부착 완료','✓ Label attached'):t('상자에 라벨 붙이기','Attach to parcel'),'primary'))+
        note(t('시연용 라벨은 실제 입고에 사용할 수 없습니다.','These demo labels cannot be used for live shipments.')));
      case 'receive':return mock(t('배송 조회','Shipment tracking'),orderList()+progress(s.received)+
        pairs([[t('입고 라벨','Inbound label'),o.label],[t('현재 상태','Current status'),[t('입고 대기','Awaiting receipt'),t('계측 대기','Awaiting measurement'),t('계측 완료','Measured')][s.received]],[t('실중량 · 규격','Gross weight · dimensions'),s.received===2?'1.4 kg · 30 × 20 × 12 cm':'—'],[t('부피중량 (÷ 6,000)','Dimensional weight (÷ 6,000)'),s.received===2?'1.2 kg':'—']])+
        actions(btn('scan',[t('입고 스캔 결과 보기','View receipt scan'),t('계측 결과 보기','View measurements'),t('다시 보기','Replay')][s.received],'primary')));
      case 'bag':return mock(t('현장 처리 결과','Warehouse events'),radios(t('라벨 교체 필요','Replace label'),t('교체 없이 적입','No replacement'),'route',!s.last)+progress(s.closed?3:2)+
        pairs([[t('입고 라벨','Inbound label'),o.label],['LAST MILE',s.last?(s.mismatch?'LM-DEMO-9999':'LM-DEMO-'+(1001+s.index)):'—'],['BAG',s.closed?o.bag:'—'],['MAWB',s.closed?f.mawb:'—']])+
        (s.mismatch?note(t('라벨 불일치로 적입 보류. 고객은 오류 확인에서 해당 주문과 파트너 송장을 대조하고 담당자에게 정정을 요청합니다.','Loading paused. The labels do not match. Check the affected order and partner tracking number, then request a correction.')):'')+
        actions((s.last?btn('error',s.mismatch?t('정정 후 재확인','Check after correction'):t('불일치 사례 보기','Try a mismatch')):'')+btn('closeBag',s.closed?t('✓ 마감 · 연결 완료','✓ Closed and linked'):t('마감 결과 보기','View closure'),'primary')));
      case 'manifest':return mock(t('적하목록 초안 · 미국행','Draft manifest · US'),
        orderList()+summary(o)+pairs([['BAG',o.bag],['MAWB',f.mawb]])+
        actions(btn('xlsx',t('↓ 초안 엑셀 받기','↓ Download draft')+' ('+s.orders.length+')','primary'))+
        `<p class="helper">${t('선택한 주문은 미리보기용입니다. 파일에는 이 연습의 모든 주문과 품목이 담깁니다.','The selection previews one order. The workbook includes every order and item in this exercise.')}</p>`);
      case 'pickup':return mock(t('출고 이력','Dispatch history'),progress(s.picked?4:3)+pairs([['MAWB',f.mawb],[t('운항일','Flight date'),f.date],[t('주문 건수','Order count'),s.orders.length],[t('현재 상태','Status'),s.picked?t('픽업 차량 인계 완료','Handed to carrier'):t('포장 완료 · 픽업 대기','Packed · awaiting pickup')]])+
        actions(btn('handover',s.picked?t('✓ 인계 확인','✓ Handover verified'):t('픽업 후 이력 확인','View handover record'),'primary')));
      case 'settle':return mock(t('정산서 대조 예시','Sample statement check'),
        note(t('관리자 정산 화면은 고객에게 제공되지 않습니다. 아래는 인계 건당 청구 계약을 가정한 대조 연습입니다.','Billing tools are for staff. This sample agreement charges per completed order handed over.'))+
        pairs([[t('인계 완료 주문','Orders handed over'),s.orders.length],[t('상품 수량','Total units'),s.orders.reduce((n,o)=>n+count(o),0)],['BAG',o.bag],['MAWB',f.mawb]])+
        field('bill',t('정산서와 대조할 기본 청구 건수','Base count to match on the statement'),s.settled?s.orders.length:'','type="number" min="0" inputmode="numeric"')+
        actions(btn('check',t('대조하기','Compare'),'primary')));
    }
  }
  const val=id=>document.getElementById(id).value.trim();
  const index=id=>document.getElementById(id).selectedIndex;
  const ok=msg=>{mark();redraw();say(msg)};
  const fail=msg=>say(msg,false);
  function register(rows,batch){
    if(!rows.length)return fail(t('불러올 주문이 없습니다.','No orders found.'));
    s.orders=rows.map(createOrder);s.index=0;s.batch=batch;s.attached=[];s.received=0;
    s.mismatch=s.closed=s.picked=s.settled=false;
    mark('label','receive','bag','manifest','pickup','settle');
    ok(t('주문 {count}건을 준비했습니다. 입고 라벨 단계에서 확인하세요.','{count} orders ready. Check them in the inbound label step.').replace('{count}',rows.length));
  }
  function collect(){
    const d=s.draft;
    d.number=val('number');d.currency=val('currency');
    d.items.forEach((it,i)=>{
      for(const k of ['name','price','quantity','origin'])it[k]=val(k+i);
      it.origin=it.origin.toUpperCase();
    });
  }
  async function change(el){
    if(el.id==='which'){s.index=el.selectedIndex;redraw();return}
    if(el.id==='upload'&&el.files[0]){
      const saved=s;
      say(t('파일 확인 중…','Checking file…'));
      try{
        const rows=await window.FlexGuideExcel.read(el.files[0]);
        if(saved===s&&active('order')&&s.excel&&el.isConnected)register(rows,true);
      }catch(err){
        if(el.isConnected){fail(t(err.message,'Check the uploaded sample file. Use the correct template, US addresses and valid item values.'));el.value=''}
      }
    }
  }
  function input(key){
    if(key==='order'&&!s.excel){
      collect();document.getElementById('total').textContent=value(s.draft);
    }
    if(key==='quote'){
      s.monthly=val('monthly');s.partner=index('partner');s.work=index('work');s.quote=0;
      mark('quote');
      document.querySelector('[data-act="approve"]')?.remove();
      document.querySelector('#simulation .tip')?.remove();
      document.querySelector('#simulation .actions strong')?.remove();
    }
  }
  async function action(a,key){
    switch(a){
      case 'quote':
        if(!/^[1-9]\d{0,6}$/.test(val('monthly')))return fail(t('월 물량을 1 이상 정수로 입력하세요.','Enter a positive monthly volume.'));
        s.quote=1;s.last=!s.work;s.closed=s.mismatch=false;redraw();return;
      case 'approve':
        s.quote=2;return ok(t('승인 예시를 확인했습니다. 다음 단계에서 운송 정보를 등록합니다.','Sample approval reviewed. Next, enter the flight information.'));
      case 'saveFlight':{
        const mawb=val('mawb').replace(/^(\d{3})(\d{8})$/,'$1-$2');
        if(!/^\d{3}-\d{8}$/.test(mawb)||!val('date'))return fail(t('운항일과 11자리 MAWB 번호를 확인하세요.','Check the flight date and the 11-digit MAWB.'));
        s.flight={mawb,date:val('date')};return ok(t('미국행 항공편에 저장했습니다.','Saved for the US flight.'));
      }
      case 'mode0':case 'mode1':s.excel=a==='mode1';redraw();return;
      case 'preset':register(presets(),true);return;
      case 'add':
        if(s.draft.items.length>=25)return fail(t('한 주문에 최대 25개 품목입니다.','Maximum 25 lines per order.'));
        s.draft.items.push({name:'Notebook',price:5,quantity:1,origin:'KR'});redraw();
        document.getElementById('name'+(s.draft.items.length-1)).focus();return;
      case 'saveOrder':{
        collect();
        const d=s.draft;
        if(!d.number||d.items.some(it=>!it.name||!/^[1-9]\d*$/.test(it.quantity)||!/^\d+(\.\d{1,2})?$/.test(it.price)||!/^[A-Z]{2}$/.test(it.origin))||count(d)>1e6||total(d)>1e8)return fail(t('주문번호, 상품명, 수량(양의 정수), 개당 금액(소수 두 자리 이내), 원산지 두 글자를 확인하세요.','Check the order number, item names, positive quantities, unit values (up to two decimals) and two-letter origins.'));
        const row=structuredClone(d);
        row.items.forEach(it=>{it.price=+it.price;it.quantity=+it.quantity});
        register([row],false);return;
      }
      case 'pdf':case 'xlsx':{
        const saved=s;
        try{
          if(a==='pdf')await window.FlexGuideExport.label(current());
          else await window.FlexGuideExport.manifest(manifestOrders(),s.flight);
          if(active(key)&&saved===s){
            if(a==='xlsx')mark();
            say(t('시연 파일을 만들었습니다. 브라우저의 다운로드 목록에서 확인하세요.','Demo file created. Check your browser downloads.'));
          }
        }catch(err){if(active(key)&&saved===s)fail(t('파일을 만들지 못했습니다. 브라우저 다운로드 설정을 확인한 뒤 다시 시도하세요.','Download failed. Check your browser settings and try again.'))}
        return;
      }
      case 'attach':
        if(!s.attached.includes(current().label))s.attached.push(current().label);
        if(s.attached.length<s.orders.length){redraw();say(t('다른 주문도 선택해서 라벨을 붙여 보세요.','Select the other orders and attach their labels.'));return}
        return ok(t('모든 상자에 라벨을 붙였습니다. 센터에 보내면 입고 이력을 확인할 수 있습니다.','All parcels labeled. After shipping to FLEX, check receipt events.'));
      case 'scan':s.received=(s.received+1)%3;if(s.received===2)return ok(t('계측 결과가 반영됐습니다. 부피중량은 이 예시의 환산 기준입니다.','Measurement recorded. The volume divisor is for this example.'));redraw();return;
      case 'route1':case 'route0':s.last=a==='route0';s.mismatch=s.closed=s.picked=s.settled=false;mark('bag','manifest','pickup','settle');redraw();return;
      case 'error':s.mismatch=!s.mismatch;s.closed=s.picked=s.settled=false;mark('bag','manifest','pickup','settle');redraw();return;
      case 'closeBag':
        if(s.mismatch)return fail(t('라벨이 일치해야 마감할 수 있습니다. 정정 후 재확인을 눌러 보세요.','Fix the mismatch before closing. Select Check after correction.'));
        s.closed=true;return ok(t('마감된 BAG이 등록된 MAWB에 연결됐습니다.','The closed BAG is linked to your MAWB.'));
      case 'handover':s.picked=true;return ok(t('운송사 인계를 확인했습니다. 최종 수취인 배송과 구분하세요.','Carrier handover confirmed. This is distinct from final delivery.'));
      case 'check':
        if(Number(val('bill'))!==s.orders.length)return fail(t('상품 개수나 BAG 개수가 아닌 인계 완료 주문 건수를 입력하세요.','Use the count of orders handed over, not units or BAGs.'));
        s.settled=true;return ok(t('기본 청구 건수가 일치합니다. 차이가 있다면 주문번호와 인계 기록을 첨부해 담당자에게 확인하세요.','Base count matched. To resolve discrepancies, share order numbers and handover records with your contact.'));
      default:
        if(/^remove\d+$/.test(a)&&s.draft.items.length>1){s.draft.items.splice(+a.slice(6),1);redraw()}
    }
  }
  function preview(key){
    if(key==='quote')s.quote=2;
    if(key==='label')s.attached=s.orders.map(o=>o.label);
    if(key==='receive')s.received=2;
    if(['bag','manifest','pickup','settle'].includes(key)){s.mismatch=false;s.closed=true}
    if(key==='pickup')s.picked=true;
    if(key==='settle')s.settled=true;
  }
  return {steps,action,render,change,input,preview,reset:()=>{s=state()}};
};
