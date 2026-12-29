(() => {
  'use strict';
  const root = document.querySelector('.es-pricing');
  if (!root) return;

  const languages = ['en', 'ja', 'zh-CN', 'zh-TW', 'de', 'fr', 'es', 'ru'];
  const copy = {
    '시스템 대여 요금': ['System rental pricing','システム利用料金','系统租用价格','系統租用價格','Preise für die Systemnutzung','Tarifs de location du logiciel','Precios de uso del sistema','Тарифы на использование системы'],
    '기본': ['Basic','基本','基础','基礎','Basis','Essentiel','Básico','Базовый'],
    '중간': ['Standard','スタンダード','标准','標準','Standard','Standard','Estándar','Стандарт'],
    '확장': ['Scale','拡張','扩展','進階','Erweitert','Étendu','Avanzado','Расширенный'],
    '/ 월': ['/ mo','/ 月','/ 月','/ 月','/ Monat','/ mois','/ mes','/ мес.'],
    '월 포함': ['Included per month','月間利用枠','每月包含','每月包含','Pro Monat inklusive','Inclus par mois','Incluidos al mes','Включено в месяц'],
    '초과 1건당': ['Per extra parcel','超過1個あたり','每件超额费用','每件超額費用','Je weiteres Paket','Par colis supplémentaire','Por paquete adicional','За доп. отправление'],
    '모든 요금은 부가세 별도입니다. 시스템 대여 월 사용량은 한국시간 기준 출고 완료 건수로 집계합니다.': ["Prices exclude VAT. Monthly system rental usage counts shipments marked as dispatched, using Korea Standard Time (KST).","料金は税別です。システムレンタルの月間利用件数は、韓国標準時（KST）で出荷が完了した荷物を集計します。","所有价格均不含增值税。系统租用的月度用量按韩国标准时间（KST）统计已完成出库的货件数。","所有價格均未含營業稅。系統租用的每月用量以韓國標準時間（KST）統計已完成出貨的貨件數。","Alle Preise zzgl. MwSt. Für die monatliche Systemnutzung zählen Sendungen mit abgeschlossenem Versand, berechnet nach koreanischer Standardzeit (KST).","Prix hors TVA. L’utilisation mensuelle du logiciel correspond au nombre d’envois dont l’expédition est terminée, selon l’heure normale de Corée (KST).","Precios sin IVA. El uso mensual del sistema se calcula según el número de envíos marcados como despachados, en horario estándar de Corea (KST).","Цены без НДС. Ежемесячное использование системы рассчитывается по числу отправлений, отгрузка которых завершена, по корейскому стандартному времени (KST)."],
    '현장 운영대행은 FLEX가 운영대행 요금표를 게시한 뒤 신청할 수 있습니다.': ["You can apply for managed operations once FLEX publishes its managed operations rates.","現場運営代行は、FLEXが代行料金表を公開した後にお申し込みいただけます。","FLEX 公布现场运营代办价目表后，您即可申请该服务。","FLEX 公布現場營運代管價目表後，您即可申請此服務。","Sie können die operative Abwicklung beantragen, sobald FLEX die zugehörige Preisliste veröffentlicht hat.","Vous pouvez demander la prise en charge des opérations sur site dès que FLEX publie les tarifs de ce service.","Puedes solicitar la gestión de operaciones en almacén cuando FLEX publique las tarifas del servicio.","Вы сможете подать заявку на складское обслуживание после того, как FLEX опубликует тарифы на эту услугу."],
    '시스템 대여의 잔여 건수와 초과요금은 FLEX가 요금제를 지정한 뒤 고객 대시보드에 표시됩니다.': ["Your remaining shipment allowance and any overage charges appear in the customer dashboard once FLEX assigns your WMS rental plan.","残りの出荷可能件数と超過料金は、FLEXがWMSレンタルプランを設定した後にダッシュボードに表示されます。","FLEX 为您设置 WMS 租用方案后，客户控制台将显示剩余可用件数和超额费用。","FLEX 為您設定 WMS 租用方案後，客戶儀表板會顯示剩餘可用件數和超額費用。","Sobald FLEX Ihnen einen WMS-Miettarif zuweist, sehen Sie im Kunden-Dashboard Ihr verbleibendes Sendungskontingent und etwaige Mehrkosten.","Une fois votre formule de location du WMS attribuée par FLEX, le tableau de bord client affiche le nombre d’envois restants et les éventuels frais de dépassement.","Cuando FLEX te asigne un plan de alquiler del WMS, verás en tu panel cuántos envíos te quedan y si hay cargos por exceso.","После того как FLEX назначит тариф аренды WMS, в личном кабинете будут видны остаток лимита отправлений и доплата за его превышение."],
    '화이트라벨 포털': ['White-label portal','ホワイトラベルポータル','白标门户','白標入口網站','White-Label-Portal','Portail en marque blanche','Portal de marca blanca','Портал под вашим брендом'],
    '선택 옵션': ['Optional','オプション','可选','選購','Optional','En option','Opcional','Дополнительно'],
    '자사 브랜드로 고객을 초대하고 주문을 관리하는 전용 포털입니다.': ['Invite customers and manage orders in a portal under your own brand.','自社ブランドのポータルに顧客を招待し、注文を管理できます。','在以您品牌命名的专属门户中邀请客户并管理订单。','在自有品牌的專屬入口網站邀請客戶及管理訂單。','Laden Sie Kunden ein und verwalten Sie Aufträge in einem Portal unter Ihrer Marke.','Invitez vos clients et gérez leurs commandes sur un portail à votre marque.','Invita a tus clientes y gestiona sus pedidos en un portal con tu marca.','Приглашайте клиентов и управляйте заказами в портале под своим брендом.'],
    '포털당 최초 개설비': ['One-time setup per portal','ポータルごとの初期費用','每个门户一次性开通费','每個入口網站一次性開通費','Einrichtung je Portal','Mise en service par portail','Alta única por portal','Подключение одного портала'],
    '포털당 월 유지비': ['Monthly fee per portal','ポータルごとの月額','每个门户月费','每個入口網站月費','Monatlich je Portal','Abonnement mensuel par portail','Cuota mensual por portal','В месяц за портал'],
    '계산에 포함': ['Include in estimate','試算に含める','纳入估算','納入估算','In Berechnung einbeziehen','Inclure dans l’estimation','Incluir en el cálculo','Учесть в расчёте'],
    '내 월 요금 계산': ['Estimate your monthly bill','月額料金を試算','估算每月费用','估算每月費用','Monatskosten berechnen','Estimez votre facture mensuelle','Calcula tu cuota mensual','Расчёт ежемесячной платы'],
    '초과요금까지 합한 세 요금제의 예상 금액을 확인하세요.': ['Compare all three plans, including overage charges.','超過料金を含めた3プランの金額を比較できます。','比较三个方案的费用，含超额费用。','比較三種方案的費用，含超額費用。','Vergleichen Sie alle drei Tarife inklusive Mehrverbrauch.','Comparez les trois offres, dépassements compris.','Compara los tres planes con los cargos por exceso incluidos.','Сравните три тарифа с учётом превышения лимита.'],
    '월 예상 처리량': ['Estimated parcels per month','月間予定件数','预计每月件数','預計每月件數','Erwartete Pakete pro Monat','Colis prévus par mois','Paquetes previstos al mes','Отправлений в месяц'],
    '건': ['parcels','件','件','件','Pakete','colis','paquetes','отпр.'],
    '요금제': ['Plan','プラン','方案','方案','Tarif','Offre','Plan','Тариф'],
    '초과요금': ['Overage','超過料金','超额费用','超額費用','Mehrkosten','Dépassement','Exceso','Сверх лимита'],
    '월 예상 요금': ['Monthly estimate','月額見込み','预计月费','預計月費','Monatskosten','Estimation mensuelle','Cuota estimada','Плата в месяц'],
    '언제 바꾸면 더 저렴할까요?': ['When does switching cost less?','どの件数でプランを変えるとお得？','何时换方案更划算？','何時換方案更划算？','Wann lohnt sich ein Wechsel?','Quand changer d’offre devient-il avantageux ?','¿Cuándo conviene cambiar de plan?','Когда выгодно сменить тариф?'],
    '초과요금까지 합친 월 요금 기준': ['Based on the monthly total, including overage','超過料金を含めた月額で比較','按含超额费用的月费比较','按含超額費用的月費比較','Monatskosten inklusive Mehrverbrauch','Coût mensuel, dépassement compris','Coste mensual con exceso incluido','По месячной плате с учётом превышения'],
    '기본이 유리': ['Basic costs least','基本がお得','基础最省','基礎最省','Basis am günstigsten','Essentiel est le moins cher','Básico es el más económico','Базовый выгоднее'],
    '중간이 유리': ['Standard costs least','スタンダードがお得','标准最省','標準最省','Standard am günstigsten','Standard est le moins cher','Estándar es el más económico','Стандарт выгоднее'],
    '확장이 유리': ['Scale costs least','拡張がお得','扩展最省','進階最省','Erweitert am günstigsten','Étendu est le moins cher','Avanzado es el más económico','Расширенный выгоднее'],
    '7,799건 이하': ['Up to 7,799','7,799件以下','不超过7,799件','不超過7,799件','Bis 7.799','Jusqu’à 7 799','Hasta 7.799','До 7 799 включительно'],
    '7,801~13,999건': ['7,801–13,999','7,801〜13,999件','7,801–13,999件','7,801–13,999件','7.801–13.999','De 7 801 à 13 999','De 7.801 a 13.999','7 801–13 999'],
    '14,001건 이상': ['14,001 or more','14,001件以上','14,001件及以上','14,001件及以上','Ab 14.001','À partir de 14 001','Desde 14.001','От 14 001'],
    '7,800건은 기본·중간 모두 219,000원, 14,000건은 중간·확장 모두 299,000원입니다. 요금제 변경은 고객 동의 후 적용됩니다.': ['Basic and Standard tie at ₩219,000 for 7,800 parcels. Standard and Scale tie at ₩299,000 for 14,000. We change plans only with your approval.','7,800件では基本とスタンダードがともに219,000ウォン、14,000件ではスタンダードと拡張がともに299,000ウォンです。変更にはお客様の同意が必要です。','7,800件时基础和标准均为219,000韩元；14,000件时标准和扩展均为299,000韩元。变更方案须经您同意。','7,800件時基礎與標準同為219,000韓元；14,000件時標準與進階同為299,000韓元。變更方案前會取得您的同意。','Bei 7.800 Paketen kosten Basis und Standard je 219.000 KRW, bei 14.000 Standard und Erweitert je 299.000 KRW. Wir wechseln den Tarif nur mit Ihrer Zustimmung.','À 7 800 colis, Essentiel et Standard coûtent 219 000 KRW. À 14 000 colis, Standard et Étendu coûtent 299 000 KRW. Tout changement nécessite votre accord.','A 7.800 paquetes, Básico y Estándar cuestan 219.000 KRW. A 14.000, Estándar y Avanzado cuestan 299.000 KRW. Todo cambio requiere tu aprobación.','При 7 800 отправлениях Базовый и Стандарт стоят по 219 000 KRW, при 14 000 Стандарт и Расширенный — по 299 000 KRW. Смена тарифа возможна только с вашего согласия.'],
  };

  const formats = {
    ko: ['{plans} 최저 요금 · 월 {total}', '첫 달 최저 요금 {total} (개설비 {setup} 포함)'],
    en: ['Lowest: {plans} · {total}/mo', 'Lowest first month: {total} (includes {setup} setup)'],
    ja: ['最安：{plans} · 月額 {total}', '初月最安：{total}（初期費用 {setup} 込み）'],
    'zh-CN': ['最低费用：{plans} · {total}/月', '首月最低：{total}（含开通费 {setup}）'],
    'zh-TW': ['最低費用：{plans} · {total}/月', '首月最低：{total}（含開通費 {setup}）'],
    de: ['Am günstigsten: {plans} · {total}/Monat', 'Günstigster erster Monat: {total} (inkl. Einrichtung: {setup})'],
    fr: ['Le moins cher : {plans} · {total}/mois', 'Premier mois au meilleur tarif : {total} (mise en service de {setup} incluse)'],
    es: ['La opción más económica: {plans} · {total}/mes', 'Primer mes más económico: {total} (incluye {setup} de alta)'],
    ru: ['Минимальная цена: {plans} · {total}/мес.', 'Минимум за первый месяц: {total} (с подключением за {setup})'],
  };
  const plans = [
    { name: '기본', fee: 149000, included: 5000, extra: 25 },
    { name: '중간', fee: 219000, included: 10000, extra: 20 },
    { name: '확장', fee: 299000, included: 20000, extra: 15 },
  ];
  const portalFees = { monthly: 99000, setup: 290000 };
  const find = id => root.querySelector(`#esp-${id}`);
  const volume = find('volume');
  const slider = find('slider');
  const portal = find('portal');
  const answer = find('answer');
  const quote = find('quote');
  const firstMonth = find('first-month');
  const presets = [...root.querySelectorAll('[data-volume]')];
  const nodes = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('#esp-quote,#esp-answer,#esp-first-month,[data-volume]')) continue;
    if (node.nodeValue.trim()) nodes.push([node, node.nodeValue.trim()]);
  }

  let locale = 'ko';
  const translated = value => copy[value]?.[languages.indexOf(locale)] || value;
  const money = value => locale === 'ko' ? `${value.toLocaleString('ko-KR')}원` : new Intl.NumberFormat(locale, { style: 'currency', currency: 'KRW' }).format(value);
  const quantity = count => `${count.toLocaleString(locale)}${locale === 'ko' ? '' : ' '}${translated('건')}`;
  const template = (value, fields) => value.replace(/\{(\w+)\}/g, (_, key) => fields[key]);
  const readCount = () => Math.min(Number(volume.max), Math.max(0, Math.trunc(volume.valueAsNumber || 0)));

  function render() {
    const count = readCount();
    const estimates = plans.map(plan => {
      const overage = Math.max(0, count - plan.included) * plan.extra;
      return { name: plan.name, overage, total: plan.fee + overage + (portal.checked ? portalFees.monthly : 0) };
    });
    const minimum = Math.min(...estimates.map(plan => plan.total));
    const winners = estimates.filter(plan => plan.total === minimum);
    slider.value = String(Math.min(count, Number(slider.max)));
    slider.setAttribute('aria-valuetext', quantity(Number(slider.value)));
    presets.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.volume) === count)));
    const joiner = locale === 'ko' ? '·' : ' / ';
    answer.textContent = template(formats[locale][0], { plans: winners.map(plan => translated(plan.name)).join(joiner), total: money(minimum) });
    quote.innerHTML = estimates.map(plan => `<tr${plan.total === minimum ? ' class="winner"' : ''}><th scope="row">${translated(plan.name)}</th><td>${money(plan.overage)}</td><td>${money(plan.total)}</td></tr>`).join('');
    firstMonth.hidden = !portal.checked;
    firstMonth.textContent = template(formats[locale][1], { total: money(minimum + portalFees.setup), setup: money(portalFees.setup) });
  }

  function setLanguage(language) {
    locale = Object.hasOwn(formats, language) ? language : 'en';
    root.lang = locale;
    for (const [node, text] of nodes) {
      if (/^[\d,]+원$/.test(text)) node.nodeValue = money(Number(text.replace(/\D/g, '')));
      else if (/^[\d,]+건$/.test(text)) node.nodeValue = quantity(Number(text.replace(/\D/g, '')));
      else node.nodeValue = translated(text);
    }
    presets.forEach(button => { button.textContent = quantity(Number(button.dataset.volume)); });
    const labels = { plans: '시스템 대여 요금', adjust: '월 예상 처리량', presets: '월 예상 처리량', comparison: '월 예상 요금' };
    for (const node of root.querySelectorAll('[data-price-aria]')) node.setAttribute('aria-label', translated(labels[node.dataset.priceAria]));
    render();
  }

  volume.addEventListener('input', render);
  volume.addEventListener('change', () => { volume.value = String(readCount()); render(); });
  slider.addEventListener('input', () => { volume.value = slider.value; render(); });
  portal.addEventListener('change', render);
  presets.forEach(button => button.addEventListener('click', () => { volume.value = button.dataset.volume; render(); }));
  document.addEventListener('flex:languagechanged', event => setLanguage(event.detail.locale));
  setLanguage(document.documentElement.lang);
})();
