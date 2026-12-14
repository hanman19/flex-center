// Local rehearsal only. The demo and the manifest exporter share one lazy copy of ExcelJS.
(() => {
  'use strict';
  const library = new URL('flex-guide-exceljs.min.js', document.currentScript.src).href;
  let pending;
  function load() {
    if (window.ExcelJS?.Workbook) return Promise.resolve(window.ExcelJS);
    if (!pending) {
      pending = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = library;
        script.onerror = () => reject(new Error('엑셀 도구를 불러오지 못했습니다. 가이드 폴더를 확인해 주세요.'));
        script.onload = () => window.ExcelJS?.Workbook ? resolve(window.ExcelJS) : script.onerror();
        document.head.append(script);
      }).catch(error => { pending = undefined; throw error; });
    }
    return pending;
  }

  function requireValue(ok, message) {
    if (!ok) throw new Error(message);
  }

  async function read(file) {
    requireValue(file && /\.xlsx$/i.test(file.name) && file.size > 0 && file.size <= 5 * 1024 * 1024,
      '5MB 이하의 .xlsx 파일을 선택해 주세요.');
    const Excel = await load();
    const book = new Excel.Workbook();
    try {
      await book.xlsx.load(await file.arrayBuffer());
    } catch {
      throw new Error('엑셀 파일을 열 수 없습니다. 예시 파일을 다시 받아 주세요.');
    }
    const sheet = book.getWorksheet('주문 입력') || book.worksheets[0];
    requireValue(sheet && sheet.rowCount && sheet.rowCount <= 2001 && sheet.columnCount <= 60,
      '주문 입력 시트는 제목을 제외하고 2,000행까지 가능합니다.');
    const headers = new Map();
    sheet.getRow(1).eachCell((cell, col) => {
      const name = cell.text.trim();
      if (!name) return;
      requireValue(!headers.has(name), '첫 행에 같은 열 제목이 중복돼 있습니다.');
      headers.set(name, col);
    });
    const required = ['고객주문번호','수취인','주소1','도시','주','우편번호','품명','수량','개당 신고금액','통화3CODE','국가','원산지 2CODE'];
    const missing = required.find(key => !headers.has(key));
    requireValue(!missing, '첫 행에 ‘' + missing + '’ 열이 필요합니다.');
    requireValue(!headers.has('신고금액') && !headers.has('신고금액USD'), '새 양식의 개당 신고금액 열을 사용해 주세요.');
    const shared = ['수취인','주소1','도시','주','우편번호','통화3CODE','국가','주소2','전화번호'];
    const regions = new Intl.DisplayNames(['en'], {type: 'region', fallback: 'none'});
    const currencies = Intl.supportedValuesOf?.('currency');
    const groups = new Map();
    for (let index = 2; index <= sheet.rowCount; index++) {
      const row = sheet.getRow(index);
      if (!row.hasValues) continue;
      const check = (ok, reason) => requireValue(ok, index + '행 · ' + reason);
      function field(key, limit = 250) {
        if (!headers.has(key)) return '';
        const cell = row.getCell(headers.get(key));
        check(cell.value == null || ['number','string'].includes(typeof cell.value), key + '은 문자나 숫자로 입력해 주세요.');
        const value = cell.text.trim();
        check(value.length <= limit, key + '은 ' + limit + '자까지 가능합니다.');
        return value;
      }
      const number = field('고객주문번호', 80);
      check(number, '품목마다 고객주문번호를 입력해 주세요.');
      check(!/^(WMS-|SAMPLE-00[12]$)/i.test(number), '예약된 주문번호입니다. 다른 번호를 입력해 주세요.');
      const data = shared.map(key => field(key, key === '전화번호' ? 60 : 250));
      const currency = data[5] = data[5].toUpperCase();
      const country = data[6] = data[6].toUpperCase();
      if (!groups.has(number)) {
        const blank = data.slice(0, 7).findIndex(value => !value);
        check(blank < 0, '주문 첫 행에 ‘' + shared[blank] + '’ 값을 입력해 주세요.');
        check(country === 'US', '이 시연에서는 배송 국가를 US로 입력해 주세요.');
        check(/^[A-Z]{3}$/.test(currency) && (!currencies || currencies.includes(currency)), '통화는 USD와 같은 세 글자 코드로 입력해 주세요.');
        groups.set(number, {data, order: {number, country, currency, items: []}, units: 0, total: 0});
      }
      const group = groups.get(number);
      check(data.every((v, i) => !v || group.data[i] === v), '배송 정보나 통화가 같은 주문의 첫 행과 다릅니다.');
      const name = field('품명', 120);
      const origin = field('원산지 2CODE').toUpperCase();
      const count = field('수량');
      const value = field('개당 신고금액');
      const quantity = Number(count);
      const price = Number(value);
      check(name, '품명을 입력해 주세요.');
      check(/^[A-Z]{2}$/.test(origin) && origin !== 'ZZ' && regions.of(origin), '원산지는 KR과 같은 두 글자 국가 코드로 입력해 주세요.');
      check(/^\d+$/.test(count) && quantity > 0 && quantity + group.units <= 1e6, '수량은 양의 정수이며 주문당 최대 100만 개입니다.');
      check(/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) && price * quantity + group.total <= 1e8, '개당 신고금액은 0 이상이며 주문 총액은 1억 이하여야 합니다.');
      check(group.order.items.length < 25, '한 주문에 품목은 최대 25종까지 가능합니다.');
      group.units += quantity;
      group.total += quantity * price;
      group.order.items.push({name, quantity, price, origin});
    }
    requireValue(groups.size, '주문 입력 시트에 예시 주문을 입력해 주세요.');
    // Return only the fields needed to run the guide. No recipient data leaves this function.
    return Array.from(groups.values(), group => group.order);
  }
  window.FlexGuideExcel = Object.freeze({load, read});
})();
