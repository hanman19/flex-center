// Each text pair is [Korean, English]. The answer is the zero-based choice index.
window.flexGuideCases = {
  'my-ship': [
    {
      title: ['한국 배송지 확인', 'Find your Korean address'],
      text: [
        '두 쇼핑몰에서 직접 구매한 상품을 파리에서 받는 예시입니다. MY SHIP이 열리고 대시보드에 내 창고 주소와 사서함 번호가 표시될 때까지 상품을 보내지 마세요.',
        'In this example, you order from two Korean stores for delivery to Paris. Wait until MY SHIP is open and your dashboard shows the warehouse address and your mailbox number before sending anything.'
      ],
      sheet: ['쇼핑몰 배송지 입력', 'Store checkout'],
      rows: [
        [['구매 상품', 'Purchases'], ['노트 2권, 파우치 1개', '2 notebooks, 1 pouch']],
        [['한국 배송지', 'Korean address'], ['FLEX 예시 창고', 'Sample FLEX warehouse']],
        [['내 사서함', 'My mailbox'], ['PF-104281', 'PF-104281']],
        [['최종 수령지', 'Final destination'], ['프랑스 파리', 'Paris, France']]
      ],
      question: ['두 쇼핑몰의 배송지에는 무엇을 입력할까요?', 'Which address goes on both store orders?'],
      choices: [
        ['파리 주소와 사서함 번호', 'Paris address and mailbox number'],
        ['한국 창고 주소와 PF-104281', 'Korean warehouse address and PF-104281']
      ],
      answer: 1,
      feedback: ['사서함 번호로 두 택배를 같은 고객의 주문과 연결할 수 있습니다.', 'The mailbox number helps the warehouse match both parcels to you.'],
      hint: ['판매자가 보낼 첫 번째 도착지를 확인하세요.', 'Check where each store will send its parcel first.']
    },
    {
      title: ['택배 두 건 등록', 'Register both parcels'],
      text: [
        '주문등록에서 국내 운송장별로 택배사, 품목, 수량과 실제 구매 금액을 입력합니다. 두 택배를 함께 받으려면 출고 전에 나머지 택배를 기다릴 수 있는 방식을 선택하세요.',
        'In Order registration, enter the carrier, items, quantities and purchase amounts for each Korean tracking number. Choose a shipping option that lets you wait for both parcels.'
      ],
      sheet: ['국내 배송 내역', 'Korean shipments'],
      rows: [
        [['사서함', 'Mailbox'], ['PF-104281', 'PF-104281']],
        [['택배 A', 'Parcel A'], ['KR-101 · 노트 2권', 'KR-101 · 2 notebooks']],
        [['택배 B', 'Parcel B'], ['KR-102 · 파우치 1개', 'KR-102 · 1 pouch']],
        [['희망 출고', 'Shipping preference'], ['두 건 함께 출고', 'Send together']]
      ],
      question: ['두 건 모두 어떤 방식으로 등록할까요?', 'Which option should you choose for both parcels?'],
      choices: [['모아배송', 'Hold for consolidation'], ['바로배송', 'Ship individually']],
      answer: 0,
      feedback: ['두 건이 입고되면 함께 보낼 택배를 선택할 수 있습니다.', 'Once both arrive, you can select them for a single shipment.'],
      hint: ['바로배송은 한 건씩 출고를 요청할 때 사용합니다.', 'Individual shipping starts a separate dispatch for each parcel.']
    },
    {
      title: ['합배송 요청', 'Request consolidation'],
      text: [
        '주문관리에서 입고된 두 택배를 선택하고 해외 수령지와 연락처를 입력하세요. 개봉 가능 여부를 확인한 후 원하는 포장 방식을 ‘포장·배송 요청 사항’에 적습니다.',
        'In Order management, select both received parcels and enter the overseas address and contact details. Confirm that repacking is available and describe what you want in the packing and shipping notes.'
      ],
      sheet: ['입고 내역', 'Arrivals'],
      rows: [
        [['KR-101', 'KR-101'], ['노트 2권 · 입고', '2 notebooks · received']],
        [['KR-102', 'KR-102'], ['파우치 1개 · 입고', '1 pouch · received']],
        [['포장 조건', 'Packing option'], ['개봉 합포장 가능', 'Repacking available']]
      ],
      question: ['노트와 파우치를 한 박스에 담으려면?', 'How do you get all three items in one box?'],
      choices: [
        ['두 건 선택 후 원박스 유지', 'Select both and keep the original boxes'],
        ['두 건 선택 후 개봉 합포장 요청', 'Select both and request repacking']
      ],
      answer: 1,
      feedback: ['두 건을 선택하고 ‘개봉 후 한 박스에 담아 주세요’라고 적어 합포장·출고를 요청하면 됩니다.', 'Select both parcels, add “Please unpack and combine into one box” and request dispatch.'],
      hint: ['기존 택배 상자를 그대로 유지할지 정하세요.', 'Consider whether the original boxes should stay intact.']
    },
    {
      title: ['배송 견적 확인', 'Check the shipping quote'],
      text: [
        '포장 후 운임과 작업비, 할증료를 비교해 운송사를 선택하세요. 실제 이용 시에는 안내에 따라 외부에서 결제하고 FLEX가 확인하면 결제 완료로 표시됩니다.',
        'After packing, compare shipping, handling and surcharges and select a carrier. For live orders, follow the separate payment instructions and wait for FLEX to confirm payment.'
      ],
      sheet: ['파리행 출고 견적', 'Quote for Paris'],
      rows: [
        [['구성', 'Contents'], ['KR-101 + KR-102', 'KR-101 + KR-102']],
        [['포장 결과', 'Packed shipment'], ['1박스 · 1.2 kg', '1 box · 1.2 kg']],
        [['규격', 'Dimensions'], ['32 × 24 × 12 cm', '32 × 24 × 12 cm']],
        [['비용 항목', 'Charges'], ['국제운임, 개봉 합포장', 'Postage and repacking']]
      ],
      question: ['결제 전에 어떤 내역을 기준으로 삼을까요?', 'Which figures should you use for payment?'],
      choices: [
        ['포장 전 예상 배송비', 'The estimate before packing'],
        ['포장 후 확정된 운임과 작업비', 'Final postage and handling after packing']
      ],
      answer: 1,
      feedback: ['포장 후 계측한 박스와 요청한 작업이 최종 견적에 반영됩니다.', 'The final quote reflects the packed box and the services you requested.'],
      hint: ['두 상자를 합치면서 무게와 크기가 바뀌었습니다.', 'Combining the parcels changed their weight and size.']
    },
    {
      title: ['해외 배송 조회', 'Track overseas delivery'],
      text: [
        '주문관리에서 출고 상태와 국제 운송장을 확인합니다. 수령 후에는 노트 2권과 파우치 1개가 모두 도착했는지 대조하세요.',
        'In Order management, find the dispatch record and international tracking number. On delivery, check for both notebooks and the pouch.'
      ],
      sheet: ['출고 기록', 'Dispatch record'],
      rows: [
        [['국내 운송장', 'Korean tracking'], ['KR-101, KR-102', 'KR-101, KR-102']],
        [['국제 운송장', 'International tracking'], ['INT-FR-713', 'INT-FR-713']],
        [['상태', 'Status'], ['센터 출고 · 해외 운송 중', 'Dispatched · in transit']]
      ],
      question: ['파리까지 추적할 번호는 무엇인가요?', 'Which number tracks the shipment to Paris?'],
      choices: [['INT-FR-713', 'INT-FR-713'], ['KR-101, KR-102', 'KR-101, KR-102']],
      answer: 0,
      feedback: ['국제 운송장으로 파리 도착과 최종 배송 상태를 확인할 수 있습니다.', 'Use the international tracking number to check arrival in Paris and final delivery.'],
      hint: ['국내 운송장 두 건은 한국 창고까지의 기록입니다.', 'Both Korean tracking numbers end at the warehouse.']
    }
  ],

  'my-buy': [
    {
      title: ['구매 요청 작성', 'Request a purchase'],
      text: [
        '한국 쇼핑몰의 모자를 FLEX에 구매 요청하는 예시입니다. MY BUY가 열리면 구매 요청·관리에서 상품 링크와 옵션, 수량을 입력하세요.',
        'Practise requesting caps from a Korean store. Once MY BUY is open, enter the link, options and quantity under Purchase requests.'
      ],
      sheet: ['구매 요청 MB-208', 'Purchase request MB-208'],
      rows: [
        [['상품 링크', 'Product link'], ['shop.example/cap-7', 'shop.example/cap-7']],
        [['색상', 'Colour'], ['네이비', 'Navy']],
        [['사이즈', 'Size'], ['M', 'M']],
        [['수량', 'Quantity'], ['2개', '2 caps']]
      ],
      question: ['링크가 기본 색상인 블랙으로 열립니다. 어떻게 요청할까요?', 'The link opens on black. What should you request?'],
      choices: [
        ['링크와 함께 네이비 M 2개 명시', 'Add “Navy, M, 2 caps” to the request'],
        ['링크의 기본 옵션으로 2개 요청', 'Request two of the default option']
      ],
      answer: 0,
      feedback: ['견적을 받을 때 색상과 사이즈를 대조할 기준이 생겼습니다.', 'You now have the exact colour and size to check against the quote.'],
      hint: ['원하는 색상이 링크에 저장되지 않았습니다.', 'The link does not retain the colour you want.']
    },
    {
      title: ['구매 견적 대조', 'Check the purchase quote'],
      text: [
        '상품값, 한국 내 배송비와 구매대행료를 확인하세요. 품절로 수량이나 옵션이 바뀌면 변경 조건을 확인한 뒤 승인합니다.',
        'Check the item price, shipping within Korea and buying fee. If stock changes, review any substitutions before approving.'
      ],
      sheet: ['MB-208 · 1차 견적', 'MB-208 · First quote'],
      rows: [
        [['요청', 'Requested'], ['네이비 M 2개', 'Navy M × 2']],
        [['구매 가능', 'Available'], ['네이비 M 1개', 'Navy M × 1']],
        [['대체 제안', 'Substitute'], ['블랙 M 1개', 'Black M × 1']]
      ],
      question: ['블랙은 빼고 네이비 한 개만 구매하려면?', 'You only want the one navy cap. What next?'],
      choices: [
        ['대체 색상이 포함된 견적 승인', 'Approve the quote with the substitute'],
        ['네이비 한 개로 수정 견적 요청', 'Request a new quote for one navy cap']
      ],
      answer: 1,
      feedback: ['변경한 수량으로 구매 비용을 다시 확인할 수 있습니다.', 'You can now review the cost for the revised quantity.'],
      hint: ['현재 견적에는 블랙 모자 한 개가 포함됩니다.', 'The current quote includes a black cap.']
    },
    {
      title: ['승인 후 결제', 'Approve and pay'],
      text: [
        '실제 이용 시에는 수정 견적 승인 후 안내에 따라 외부에서 구매 비용을 결제합니다. FLEX는 결제를 확인한 뒤 구매를 진행합니다.',
        'For a live order, approve the revised quote and follow the separate payment instructions. FLEX purchases the item after confirming payment.'
      ],
      sheet: ['MB-208 · 수정 견적', 'MB-208 · Revised quote'],
      rows: [
        [['구매 상품', 'Item'], ['네이비 M 1개', 'Navy M × 1']],
        [['포함 항목', 'Included'], ['상품값, 국내배송비, 구매대행료', 'Item, Korean delivery and buying fee']],
        [['국제운임', 'International postage'], ['포장 후 별도 견적', 'Quoted separately after packing']],
        [['현재 상태', 'Status'], ['승인 완료 · 상품대금 결제 대기', 'Approved · awaiting payment']]
      ],
      question: ['지금 결제할 범위는 어디까지인가요?', 'What does this payment cover?'],
      choices: [
        ['수정 견적에 포함된 구매 비용', 'Purchase costs in the revised quote'],
        ['구매 비용과 해외 예상 운임', 'Purchase costs plus estimated postage abroad']
      ],
      answer: 0,
      feedback: ['이 예시에서는 MY SHIP도 선택했습니다. 포장이 끝나면 국제운임과 창고 작업비를 따로 확인합니다.', 'This example also uses MY SHIP. Check shipping and warehouse fees separately after packing.'],
      hint: ['견적서에서 국제운임을 언제 확정하는지 확인하세요.', 'Check when the quote says international postage will be set.']
    },
    {
      title: ['배송 연결 확인', 'Check the shipping link'],
      text: [
        '해외배송도 원하면 내 정보에서 MY SHIP을 추가하세요. 국내 운송장이 이미 연결돼 있다면 해당 입고 건을 이어서 사용합니다.',
        'For overseas delivery, add MY SHIP to your profile if needed. Use the existing inbound record if the Korean tracking number is already linked.'
      ],
      sheet: ['MB-208 · 구매 결과', 'MB-208 · Purchase details'],
      rows: [
        [['구매 완료', 'Purchased'], ['네이비 M 1개', 'Navy M × 1']],
        [['국내 운송장', 'Korean tracking'], ['KR-208', 'KR-208']],
        [['MY SHIP', 'MY SHIP'], ['KR-208 · 입고 예정 등록', 'KR-208 · inbound record created']]
      ],
      question: ['같은 택배를 어디서 이어서 확인할까요?', 'How should you follow this parcel?'],
      choices: [
        ['KR-208을 새 택배로 등록', 'Register KR-208 as a new parcel'],
        ['MY SHIP 주문관리에서 KR-208 조회', 'Find KR-208 in MY SHIP orders']
      ],
      answer: 1,
      feedback: ['이미 연결된 운송장으로 입고와 출고를 추적하면 중복 등록을 피할 수 있습니다.', 'Tracking the linked parcel keeps all updates on one record.'],
      hint: ['같은 국내 운송장으로 만든 입고 예정 건이 있습니다.', 'An inbound record already exists for this tracking number.']
    },
    {
      title: ['발송과 수령 확인', 'Verify delivery'],
      text: [
        'MY SHIP에서 입고를 확인해 해외 출고를 요청하고 포장 후 확정된 배송비와 결제 방법을 확인합니다. 발송 후 국제 운송장을 조회하고 받은 상품과 구매 내역을 대조하세요.',
        'Once the parcel arrives at MY SHIP, request dispatch and review the final shipping quote and payment instructions after packing. Track the shipment and check the item against your order.'
      ],
      sheet: ['MB-208 · 수령 기록', 'MB-208 · Delivery record'],
      rows: [
        [['구매 확정', 'Confirmed purchase'], ['네이비 M 1개', 'Navy M × 1']],
        [['국제 운송장', 'International tracking'], ['INT-GB-208', 'INT-GB-208']],
        [['수령 상품', 'Received'], ['네이비 S 1개', 'Navy S × 1']]
      ],
      question: ['상품을 받았는데 사이즈가 다릅니다. 어떤 자료로 문의할까요?', 'The size is wrong. What should you send with your enquiry?'],
      choices: [
        ['구매 요청번호, 송장, 사이즈 택 사진', 'Request ID, tracking number and a photo of the size tag'],
        ['쇼핑몰 링크와 현재 옵션 목록', 'The store link and its current options']
      ],
      answer: 0,
      feedback: ['확정된 주문과 실제 받은 상품의 차이를 함께 확인할 수 있습니다.', 'These records show both the agreed size and the size delivered.'],
      hint: ['지금 판매되는 옵션과 실제 받은 상품은 다를 수 있습니다.', 'Current store options may differ from the item you received.']
    }
  ],

  prep: [
    {
      title: ['입고 예정 등록', 'Register an inbound shipment'],
      text: [
        'PREP의 입고 예정 등록에서 목적지 플랫폼, 셀러 SKU, 상품 수량과 도착 예정일을 입력합니다. 이번에는 낱개로 판매하는 파우치 40개를 준비합니다.',
        'In PREP, enter the destination platform, seller SKU, unit count and expected arrival date. This example covers 40 pouches sold individually.'
      ],
      sheet: ['입고 계획 PR-040', 'Inbound plan PR-040'],
      rows: [
        [['플랫폼', 'Platform'], ['Amazon FBA · 미국', 'Amazon FBA · US']],
        [['셀러 SKU', 'Seller SKU'], ['POUCH-NV', 'POUCH-NV']],
        [['발송 구성', 'Inbound cartons'], ['2박스 × 20개', '2 boxes × 20 units']],
        [['작업 요청', 'Services'], ['수량 확인, 상품 라벨 부착', 'Count and label units']]
      ],
      question: ['POUCH-NV의 상품 수량은 얼마인가요?', 'What quantity should you enter for POUCH-NV?'],
      choices: [['2개', '2 units'], ['40개', '40 units']],
      answer: 1,
      feedback: ['박스 두 개에 담긴 상품 40개가 검수와 라벨 작업의 기준입니다.', 'The count and labelling request covers all 40 units in both boxes.'],
      hint: ['상품을 몇 개 단위로 판매하는지 확인하세요.', 'Count the individual units you sell.']
    },
    {
      title: ['상품 라벨 연결', 'Match the product label'],
      text: [
        '이번에는 파우치마다 아마존 상품 바코드(FNSKU)를 새로 부착합니다. ‘새로 부착할 FNSKU’에 번호를 입력하고 아마존 상품 라벨 PDF를 해당 SKU에 첨부하세요.',
        'Each pouch in this shipment needs a new Amazon barcode (FNSKU). Enter the new FNSKU and attach the Amazon label PDF to the correct seller SKU.'
      ],
      sheet: ['PR-040 · 상품 라벨 자료', 'PR-040 · Product labels'],
      rows: [
        [['SKU', 'SKU'], ['POUCH-NV', 'POUCH-NV']],
        [['계획상 FNSKU', 'Required FNSKU'], ['X001NAVY40', 'X001NAVY40']],
        [['파일 A', 'File A'], ['POUCH-NV · X001NAVY40', 'POUCH-NV · X001NAVY40']],
        [['파일 B', 'File B'], ['POUCH-BK · X001BLCK40', 'POUCH-BK · X001BLCK40']]
      ],
      question: ['네이비 상품 40개에 사용할 파일은 무엇인가요?', 'Which file is for the 40 navy pouches?'],
      choices: [['파일 A', 'File A'], ['파일 B', 'File B']],
      answer: 0,
      feedback: ['SKU와 FNSKU가 모두 입고 계획과 일치합니다.', 'Both the seller SKU and FNSKU match the plan.'],
      hint: ['색상별 상품관리 코드와 라벨 번호를 함께 확인하세요.', 'Compare both the colour-specific SKU and label number.']
    },
    {
      title: ['박스에 입고 라벨 부착', 'Label the inbound cartons'],
      text: [
        '입고 예정 등록을 마치면 FLEX 입고 라벨을 출력해 센터로 보내는 박스에 붙입니다. 상품용 라벨과 플랫폼 출고 박스용 라벨을 구분해 보관하세요.',
        'Print the FLEX inbound labels after registration and attach them to the cartons going to FLEX. Keep unit labels and outbound box labels separate.'
      ],
      sheet: ['PR-040 · 센터 발송', 'PR-040 · Shipment to FLEX'],
      rows: [
        [['현재 목적지', 'Next stop'], ['FLEX 센터', 'FLEX warehouse']],
        [['발송 수량', 'Shipment'], ['2박스 · 40개', '2 boxes · 40 units']],
        [['준비한 자료', 'Labels ready'], ['FLEX 입고 라벨, 상품 라벨', 'FLEX inbound and product labels']]
      ],
      question: ['지금 박스 겉면에 필요한 식별 표시는?', 'Which label goes on each carton at this stage?'],
      choices: [['FNSKU 상품 라벨', 'FNSKU unit label'], ['FLEX 입고 라벨', 'FLEX inbound label']],
      answer: 1,
      feedback: ['센터가 도착 박스와 등록한 입고 계획을 연결할 수 있습니다.', 'The receiving team can match the cartons to your inbound plan.'],
      hint: ['센터가 박스를 열기 전에 찾을 수 있어야 하는 번호입니다.', 'The receiving team needs this identifier before opening the box.']
    },
    {
      title: ['검수 차이 확인', 'Resolve a count difference'],
      text: [
        '입고·작업 현황에서 수량 차이를 확인하고 발송 명세와 국내 운송장을 대조하세요. 작업 수량을 바꾸기 전에 센터와 원인을 확인합니다.',
        'Check the intake and work status against your packing list and domestic tracking. Resolve any discrepancy with FLEX before changing the work order.'
      ],
      sheet: ['PR-040 · 첫 검수', 'PR-040 · Initial count'],
      rows: [
        [['등록 수량', 'Expected'], ['40개', '40 units']],
        [['1번 박스', 'Box 1'], ['20개', '20 units']],
        [['2번 박스', 'Box 2'], ['19개', '19 units']]
      ],
      question: ['발송 명세에는 각 20개입니다. 어떤 확인이 필요할까요?', 'Your packing list says 20 per box. What needs checking?'],
      choices: [
        ['2번 박스 재검수 요청', 'Request a recount of box 2'],
        ['39개로 바로 작업 수량 변경', 'Change the work order to 39 immediately']
      ],
      answer: 0,
      feedback: ['재검수에서 2번 박스 안쪽의 누락분 한 개를 찾아 총 40개를 확인했습니다.', 'A recount found the missing pouch inside box 2, bringing the total to 40.'],
      hint: ['어느 박스에서 발송 명세와 차이가 났는지 확인하세요.', 'Find the carton whose count differs from the packing list.']
    },
    {
      title: ['출고·정산 대조', 'Reconcile dispatch and fees'],
      text: [
        '이용 내역·정산에서 요청한 작업과 처리 수량을 확인하세요. 센터 출고 이후에는 플랫폼 입고 계획에서 실제 수령 결과를 확인합니다.',
        'Compare the work performed and quantities with your billing records. After dispatch, check the marketplace shipment plan for receipt.'
      ],
      sheet: ['PR-040 · 작업 완료', 'PR-040 · Work completed'],
      rows: [
        [['라벨 부착', 'Units labelled'], ['40개', '40 units']],
        [['센터 출고', 'Dispatched by FLEX'], ['2박스 · 40개', '2 boxes · 40 units']],
        [['플랫폼 수령', 'Marketplace receipt'], ['확인 대기', 'Pending']]
      ],
      question: ['아마존의 최종 수령 수량은 어디서 확인할까요?', 'Where can you confirm how many units Amazon received?'],
      choices: [
        ['FLEX 라벨 작업 내역', 'FLEX labelling records'],
        ['아마존 입고 계획의 수령 내역', 'Receipts in the Amazon shipment plan']
      ],
      answer: 1,
      feedback: ['센터 출고 40개와 플랫폼의 수령 수량을 따로 대조할 수 있습니다.', 'Compare the marketplace receipt with the 40 units dispatched by FLEX.'],
      hint: ['화물을 마지막으로 받은 곳의 기록을 확인하세요.', 'Use the records of the destination warehouse.']
    }
  ],

  recommerce: [
    {
      title: ['반품 기준 전달', 'Set return criteria'],
      text: [
        '반품 묶음 번호, SKU, 예상 수량과 검수할 항목을 FLEX 담당자에게 전달합니다. 사진이 필요한 부분과 보류 기준도 함께 정하세요.',
        'Give your FLEX contact the return batch ID, SKU, expected count and inspection checklist. Agree on photos and when to put an item on hold.'
      ],
      sheet: ['반품 계획 RT-012', 'Return plan RT-012'],
      rows: [
        [['상품', 'Item'], ['숄더백 BAG-S · 12개', 'BAG-S shoulder bag × 12']],
        [['필수 구성품', 'Required parts'], ['가방 본체, 탈착식 끈', 'Bag and removable strap']],
        [['포장만 훼손', 'Damaged packaging only'], ['재포장', 'Repack']],
        [['구성품 누락', 'Missing part'], ['보류', 'Hold']]
      ],
      question: ['가방 상태가 좋아도 끈이 없으면 어떻게 분류할까요?', 'The bag looks new but has no strap. How should it be classified?'],
      choices: [['보류', 'Hold'], ['재포장', 'Repack']],
      answer: 0,
      feedback: ['구성품이 빠진 상품은 기준에 따라 보류하고 상태를 기록합니다.', 'Under your agreed criteria, the missing strap puts the item on hold.'],
      hint: ['포장과 상품 구성품의 기준을 따로 정했습니다.', 'The plan has separate rules for packaging and missing parts.']
    },
    {
      title: ['도착 내역 대조', 'Match the incoming batch'],
      text: [
        '센터에서 받은 입고 내역을 반품 목록과 대조합니다. 주문과 연결되지 않은 상품은 식별 자료를 추가로 전달해 확인하세요.',
        'Compare the warehouse receipt with your return list. Send the original order details for any item that cannot be matched.'
      ],
      sheet: ['RT-012 · 반품 대조표', 'RT-012 · Receipt check'],
      rows: [
        [['예정 수량', 'Expected'], ['12개', '12 units']],
        [['실물 도착', 'Received'], ['12개', '12 units']],
        [['주문 연결', 'Matched to orders'], ['11개', '11 units']],
        [['미확인 택배', 'Unmatched parcel'], ['KR-012-B', 'KR-012-B']]
      ],
      question: ['남은 한 건을 확인하려면 어떤 자료를 보낼까요?', 'What will help identify the remaining parcel?'],
      choices: [
        ['같은 상품의 판매 페이지', 'The product listing'],
        ['KR-012-B와 연결된 원주문 번호', 'Original order ID linked to KR-012-B']
      ],
      answer: 1,
      feedback: ['원주문과 국내 운송장을 대조해 12건의 반품을 모두 연결했습니다.', 'Matching the parcel to its original order accounts for all 12 returns.'],
      hint: ['여러 반품이 같은 상품 코드를 사용합니다.', 'All the returned bags share one product code.']
    },
    {
      title: ['사진과 판정 검토', 'Review the inspection'],
      text: [
        'FLEX 담당자가 공유한 사진과 검수 결과에서 재입고, 재포장, 보류 수량을 확인합니다. 보류 이유가 불분명하면 해당 상품의 세부 사진을 요청하세요.',
        'Review the photos and counts your FLEX contact shares for restocking, repacking and holds. Ask for a close-up if the reason for a hold is unclear.'
      ],
      sheet: ['RT-012 · 검수 결과', 'RT-012 · Inspection report'],
      rows: [
        [['재입고 가능', 'Ready to restock'], ['8개', '8 units']],
        [['포장만 훼손', 'Packaging damage only'], ['3개', '3 units']],
        [['끈 누락', 'Missing strap'], ['1개', '1 unit']]
      ],
      question: ['재포장 비용을 확인할 수량은 몇 개인가요?', 'How many units need a repacking quote?'],
      choices: [['3개', '3 units'], ['4개', '4 units']],
      answer: 0,
      feedback: ['포장만 훼손된 3개를 재포장하고, 끈이 없는 1개는 보류합니다.', 'Three bags need new packaging. The bag without a strap stays on hold.'],
      hint: ['새 포장으로 해결되는 항목만 세어 보세요.', 'Count only the issues that new packaging will fix.']
    },
    {
      title: ['처리 결과 정리', 'Reconcile the return batch'],
      text: [
        '비용과 일정을 협의한 뒤 실제로 재포장한 수량과 청구 내역을 대조합니다. 판매 채널의 재고 담당자에게 확정 수량을 전달하세요.',
        'Agree on costs and timing, then compare the number of items repacked with the charges. Send the final counts to the person managing stock on your sales channel.'
      ],
      sheet: ['RT-012 · 최종 보고서', 'RT-012 · Final report'],
      rows: [
        [['바로 재입고 가능', 'Ready on inspection'], ['8개', '8 units']],
        [['재포장 후 재입고 가능', 'Ready after repacking'], ['3개', '3 units']],
        [['보류 유지', 'Still on hold'], ['1개', '1 unit']]
      ],
      question: ['재입고 가능한 수량을 어떻게 전달할까요?', 'What should you report to the inventory team?'],
      choices: [
        ['입고된 12개 모두 재입고 가능', 'All 12 ready to restock'],
        ['11개 재입고 가능, 1개 보류', '11 ready to restock, 1 on hold']
      ],
      answer: 1,
      feedback: ['재입고 가능 11개와 보류 1개를 합하면 실제 입고된 12개와 일치합니다.', 'The 11 units ready for stock and one on hold account for all 12 returns.'],
      hint: ['보류 중인 상품은 별도로 집계하세요.', 'Keep the held item in a separate count.']
    }
  ],

  sourcing: [
    {
      title: ['해외 소싱 요청', 'Describe what you need'],
      text: [
        '견적 요청에 상품 링크나 모델명·규격, 구매 국가, 수량과 국내 수령지를 입력합니다. 이번 건은 일본에서 사무용 트레이를 구매해 서울로 들여오는 예시입니다.',
        'Enter a product link or model, specifications, quantity, sourcing country and delivery address in your quote request. Here, you’re ordering document trays from Japan for delivery to Seoul.'
      ],
      sheet: ['소싱 요청 SC-120', 'Sourcing request SC-120'],
      rows: [
        [['모델', 'Model'], ['A4 서류 트레이 T-24', 'T-24 A4 document tray']],
        [['규격', 'Specification'], ['무광 블랙 · 1단', 'Matte black · single tier']],
        [['수량', 'Quantity'], ['120개', '120 units']],
        [['수령지', 'Delivery'], ['서울 마포구 사무실', 'Mapo office, Seoul']]
      ],
      question: ['판매 링크가 없을 때 어떤 자료를 보낼까요?', 'What can you provide without a listing link?'],
      choices: [
        ['카테고리와 수량만 전달', 'Category and quantity only'],
        ['모델명, 규격과 수량 전달', 'Model, specifications and quantity']
      ],
      answer: 1,
      feedback: ['모델명과 규격이 있으면 공급처가 제안한 상품과 대조할 수 있습니다.', 'The model and finish give you a way to verify the supplier’s offer.'],
      hint: ['같은 A4 트레이에도 여러 단수와 색상이 있습니다.', 'A4 trays come in multiple colours and configurations.']
    },
    {
      title: ['수입자 확인', 'Identify the importer'],
      text: [
        '지난 견적 요청에서 SC-120을 열고 수입자와 국내 수령지를 확인하세요. SOURCING은 고객사가 자기 회사 명의로 수입하는 절차입니다.',
        'Open SC-120 under Past quote requests and check the importer and delivery address. With SOURCING, your company imports the goods in its own name.'
      ],
      sheet: ['SC-120 · 거래 조건', 'SC-120 · Trading terms'],
      rows: [
        [['구매 회사', 'Buyer'], ['모아문구', 'Moa Stationery']],
        [['수입자', 'Importer'], ['모아문구', 'Moa Stationery']],
        [['구매대행', 'Purchasing agent'], ['FLEX SOURCING', 'FLEX SOURCING']],
        [['국내 수령지', 'Delivery'], ['서울 마포구 사무실', 'Mapo office, Seoul']]
      ],
      question: ['수입자 자료를 어느 회사 명의로 준비할까요?', 'Whose details belong on the importer documents?'],
      choices: [['모아문구', 'Moa Stationery'], ['FLEX 제휴 수입업체', 'A FLEX import partner']],
      answer: 0,
      feedback: ['견적서에 기재된 수입자와 준비할 회사 정보가 일치합니다.', 'Your company details match the importer listed in the quote.'],
      hint: ['견적서에서 구매대행사와 수입자를 구분하세요.', 'Read the importer and purchasing agent fields separately.']
    },
    {
      title: ['견적과 납기 검토', 'Check the delivery terms'],
      text: [
        '공급처, 상품대금, 대행비, 운송 범위와 납기를 검토합니다. 승인 전에 FLEX 선입금액, 고객사 직접 납부액과 추후 정산액을 구분하세요.',
        'Check the supplier, item cost, fees, freight coverage and lead time. Before approval, identify what you pay FLEX upfront, what you pay directly and what falls due later.'
      ],
      sheet: ['SC-120 · 견적 검토', 'SC-120 · Quote review'],
      rows: [
        [['상품', 'Items'], ['T-24 · 120개', 'T-24 × 120']],
        [['필요한 날짜', 'Required by'], ['5월 15일', '15 May']],
        [['견적상 도착 예정', 'Estimated delivery'], ['5월 19일', '19 May']],
        [['납품 장소', 'Deliver to'], ['서울 사무실', 'Seoul office']]
      ],
      question: ['5월 15일 행사용이라면 승인 전에 무엇을 할까요?', 'The trays are for a 15 May event. What comes before approval?'],
      choices: [
        ['운송 방식과 도착일 재협의', 'Ask for revised transport and timing'],
        ['현재 일정으로 견적 승인', 'Approve the current schedule']
      ],
      answer: 0,
      feedback: ['도착일이 행사일보다 늦어 운송 변경에 따른 비용과 일정을 다시 확인합니다.', 'The estimate misses the event. Check the price and timing of an earlier option.'],
      hint: ['행사일과 견적서의 예상 도착일을 비교하세요.', 'Compare the event date with the delivery estimate.']
    },
    {
      title: ['발주·납품 확인', 'Check the order and receipt'],
      text: [
        '수정 견적을 승인하면 선입금 안내에 따라 입금하고 구매·수입 진행 내역을 확인합니다. 물건을 받으면 수량과 규격을 대조하고 거래 증빙을 보관하세요.',
        'After approving the revised quote, follow the deposit instructions and track the purchase and import updates. Check the delivery against the quote and keep the transaction records.'
      ],
      sheet: ['SC-120 · 수령 명세', 'SC-120 · Delivery note'],
      rows: [
        [['승인한 상품', 'Approved items'], ['T-24 · 120개', 'T-24 × 120']],
        [['납품일', 'Delivered'], ['5월 14일', '14 May']],
        [['실수령', 'Count received'], ['6박스 × 20개', '6 boxes × 20 units']],
        [['검수 결과', 'Inspection'], ['무광 블랙 1단 · 규격 일치', 'Matte black, single tier · match']]
      ],
      question: ['최종 수령 내역은 어떻게 기록할까요?', 'What should the final receipt show?'],
      choices: [
        ['6개 수령, 114개 미도착', '6 received, 114 outstanding'],
        ['120개 수령, 수량·규격 일치', '120 received, quantity and specs match']
      ],
      answer: 1,
      feedback: ['6박스에 담긴 120개가 수정 견적의 품목과 일치합니다. 최종 정산 내역과 증빙도 대조하세요.', 'All 120 units match the revised quote. Reconcile the final charges against your records.'],
      hint: ['상자 수와 상자당 수량을 모두 반영하세요.', 'Multiply the box count by the number of units per box.']
    }
  ],

  import: [
    {
      title: ['국내 납품 요청', 'Request delivery in Korea'],
      text: [
        '견적 요청에 품목과 규격, 수량, 국내 납품처, 희망 납기와 필요한 증빙을 적습니다. 이번에는 제휴사가 수입한 전시용 거치대를 부산에서 받습니다.',
        'Describe the item, specifications, quantity, Korean delivery address, deadline and required documents. Here, an import partner supplies display stands to a buyer in Busan.'
      ],
      sheet: ['납품 요청 IM-060', 'Supply request IM-060'],
      rows: [
        [['품목', 'Product'], ['탁상용 거치대 D-8', 'D-8 tabletop stand']],
        [['규격', 'Specifications'], ['투명 · 높이 18 cm', 'Clear · 18 cm high']],
        [['수량', 'Quantity'], ['60개', '60 units']],
        [['납품 조건', 'Delivery terms'], ['부산 전시장 · 6월 9일까지', 'Busan venue · by 9 June']]
      ],
      question: ['한 번에 30개만 받을 수 있다면 어떤 조건을 추가할까요?', 'The venue can receive only 30 units at a time. What should you add?'],
      choices: [
        ['30개씩 두 번 분할 납품 요청', 'Request two deliveries of 30'],
        ['60개를 한 번에 납품 요청', 'Request a single delivery of 60']
      ],
      answer: 0,
      feedback: ['제휴사가 분할 납품 가능 여부와 추가 비용을 견적에 반영할 수 있습니다.', 'The partner can now check feasibility and quote any extra delivery costs.'],
      hint: ['전시장이 한 번에 받을 수 있는 수량을 확인하세요.', 'Check the receiving limit for each delivery.']
    },
    {
      title: ['공급 조건 확인', 'Check the supplier details'],
      text: [
        '제휴사가 취급 가능 여부를 확인하면 견적서에서 수입자, 국내 공급사와 증빙 발행 주체를 살펴보세요. 필요한 증빙 조건은 계약 전에 확인합니다.',
        'Once the partner confirms availability, check who imports, supplies and issues each document. Clarify documentation before signing.'
      ],
      sheet: ['IM-060 · 공급 구조', 'IM-060 · Supply terms'],
      rows: [
        [['수입자', 'Importer'], ['제휴 수입업체 A', 'Import partner A']],
        [['국내 공급사', 'Korean supplier'], ['공급사 B', 'Supplier B']],
        [['요청 증빙', 'Requested document'], ['세금계산서', 'Tax invoice']],
        [['발행 주체', 'Issuer'], ['확인 중', 'Pending confirmation']]
      ],
      question: ['계약 전에 어떤 정보가 더 필요한가요?', 'Which detail is still missing?'],
      choices: [
        ['제휴 수입업체명', 'Name of the importer'],
        ['세금계산서 발행 주체', 'Who issues the tax invoice']
      ],
      answer: 1,
      feedback: ['요청한 증빙을 누가 발행할지 확인하면 수령 후 담당 업체와 대조할 수 있습니다.', 'Knowing the issuer tells you who to contact about the invoice after delivery.'],
      hint: ['견적서에서 확인 중인 항목을 찾으세요.', 'Look for the field marked pending confirmation.']
    },
    {
      title: ['계약·결제 조건 확인', 'Check contract and payment'],
      text: [
        '견적에 포함된 비용과 별도 비용, 납품 일정과 검수 조건을 확인하세요. 이 예시에서는 대금을 선금과 잔금으로 나눠 지급하기로 했습니다.',
        'Review included and extra costs, delivery dates and acceptance terms. In this example, you and the supplier agreed to split payment into a deposit and a final balance.'
      ],
      sheet: ['IM-060 · 확정 조건', 'IM-060 · Agreed terms'],
      rows: [
        [['납품 일정', 'Deliveries'], ['6월 5일·8일 각 30개', '30 each on 5 and 8 June']],
        [['분할 배송비', 'Split delivery cost'], ['견적에 포함', 'Included in quote']],
        [['증빙 발행', 'Invoice issuer'], ['공급사 B', 'Supplier B']],
        [['결제 약정', 'Payment terms'], ['계약 후 선금, 검수 후 잔금', 'Deposit after signing, balance after inspection']]
      ],
      question: ['이 계약에서 잔금을 확인할 시점은?', 'When is the balance due under this agreement?'],
      choices: [
        ['견적을 받았을 때', 'On receipt of the quote'],
        ['납품 검수가 끝났을 때', 'After inspecting the delivery']
      ],
      answer: 1,
      feedback: ['이 건의 약정에 따라 선금과 잔금의 지급 시점을 구분했습니다.', 'You have identified the separate payment milestones for this agreement.'],
      hint: ['결제 약정에 선금과 잔금이 각각 표시됩니다.', 'Look at the two milestones in the payment terms.']
    },
    {
      title: ['분할 납품 대조', 'Check both deliveries'],
      text: [
        '납품일별 수령 수량을 기록하고 최종 명세와 대조하세요. 부족분이 있으면 해당 차수의 납품서와 사진을 준비해 계약상 통지 기한 안에 전달합니다.',
        'Record each delivery and compare the combined count with your order. Report shortages with the relevant delivery note and photos within the agreed notice period.'
      ],
      sheet: ['IM-060 · 검수표', 'IM-060 · Receiving log'],
      rows: [
        [['계약 수량', 'Contract quantity'], ['60개', '60 units']],
        [['6월 5일', '5 June'], ['30개 수령', '30 received']],
        [['6월 8일', '8 June'], ['28개 수령', '28 received']]
      ],
      question: ['공급사에 어떤 수량 차이를 알려야 할까요?', 'What discrepancy should you report to the supplier?'],
      choices: [
        ['2차 납품에서 2개 부족', '2 units short in the second delivery'],
        ['2차 납품에서 32개 부족', '32 units short in the second delivery']
      ],
      answer: 0,
      feedback: ['총 58개를 받았습니다. 부족한 2개에 대한 처리 결과를 확인한 뒤 잔금과 증빙을 대조하세요.', 'You received 58 units. Confirm how the supplier resolves the two missing units before checking the balance and paperwork.'],
      hint: ['두 번째 납품 예정 수량은 30개입니다.', 'The second delivery was scheduled for 30 units.']
    }
  ]
};
