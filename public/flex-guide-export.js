// Offline E-SHIPPING guide. Generates examples only, without calling the operations API.
(() => {
  'use strict';

  const libPath = new URL('flex-guide-pdf-lib.min.js', document.currentScript.src).href;
  let pdfReady;
  function loadPdf() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (!pdfReady) pdfReady = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = libPath;
      script.onload = () => window.PDFLib ? resolve(window.PDFLib) : script.onerror();
      script.onerror = () => {
        pdfReady = undefined;
        reject(new Error('입고 라벨을 만들 수 없습니다. 브라우저 다운로드 설정을 확인해 주세요.'));
      };
      document.head.appendChild(script);
    });
    return pdfReady;
  }

  function download(bytes, type, filename) {
    const blob = new Blob([bytes], {type});
    const link = document.createElement('a');
    link.download = filename;
    link.href = URL.createObjectURL(blob);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    return blob;
  }

  async function label(order) {
    const {PDFDocument, StandardFonts, rgb} = await loadPdf();
    const pdf = await PDFDocument.create();
    pdf.setTitle('FLEX E-SHIPPING | DEMO inbound label - Do not ship');
    const page = pdf.addPage([288, 420]);
    const regular = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    const ink = rgb(.08,.09,.10), white = rgb(1,1,1), gray = rgb(.32,.35,.38);
    const gold = rgb(.99,.80,.32), pale = rgb(.96,.96,.95);
    // Keep static captions and the generated inbound identifier selectable.
    function write(value, x, y, size, color = ink, font = bold) {
      let text = String(value || '-').replace(/[^ -~]/g, '?');
      while (text.length && font.widthOfTextAtSize(text, size) > 268 - x) text = text.slice(0,-1);
      page.drawText(text, {x, y, size, color, font});
    }
    page.drawRectangle({x:0, y:362, width:288, height:58, color:ink});
    write('FLEX E-SHIPPING', 20, 385, 15, white);
    write('DEMO', 223, 385, 12, gold);
    write('INBOUND LABEL', 20, 331, 10, gray);
    write(order.label, 20, 304, 17);
    write('DESTINATION', 20, 261, 9, gray);
    write(order.country, 20, 227, 27);
    write('CUSTOMER ORDER', 115, 261, 9, gray);
    const reference = String(order.number || '-').replace(/[\r\n\t]/g,' ');
    if (/^[ -~]+$/.test(reference) && bold.widthOfTextAtSize(reference, 13) <= 153) {
      write(reference, 115, 230, 13);
    } else {
      // Local system fonts cover Korean order numbers without an external font request.
      const canvas = document.createElement('canvas');
      canvas.width = 612;
      canvas.height = 172;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#14171a';
      ctx.font = 'bold 42px system-ui, sans-serif';
      const characters = Array.from(reference);
      const lineLength = Math.max(1, Math.ceil(characters.length / 3));
      const lines = ctx.measureText(reference).width <= canvas.width ? [reference] :
        [0,1,2].map(i => characters.slice(i*lineLength,(i+1)*lineLength).join(''));
      lines.forEach((text, i) => ctx.fillText(text, 0, 40 + i * 55, canvas.width));
      const image = await pdf.embedPng(canvas.toDataURL('image/png'));
      page.drawImage(image, {x:115,y:209,width:153,height:43});
    }
    // No machine-readable graphic or real shipping address in the guide.
    page.drawRectangle({x:20, y:98, width:248, height:100, color:pale});
    write('DEMO', 67, 132, 51);
    write('NON-SCANNABLE SAMPLE', 86, 112, 9, gray, regular);
    page.drawRectangle({x:20, y:70, width:248, height:2, color:gold});
    write('DO NOT SHIP', 20, 45, 12);
    write('For the FLEX CENTER walkthrough only.', 20, 27, 10, gray, regular);
    return download(await pdf.save(), 'application/pdf', 'FLEX-DEMO-inbound-label.pdf');
  }

  // Column order matches the operational DraftManifest and OrderItems exports.
  const summaryHeaders = [
    'HubnetLabel','OrderNo','LastMile','Recipient','Country','City','State','ZIP','Item','Qty',
    'DeclaredUSD','WeightG','Bag','MAWB','Status','ActualWeightKG','LengthCM','WidthCM',
    'HeightCM','VolumeWeightKG','ChargeableWeightKG','DeclaredAmount','CurrencyCode'
  ];
  const detailHeaders = [
    'InboundLabel','OrderNo','Item','Quantity','DeclaredUnitValue','DeclaredLineTotal','CurrencyCode','CountryOfOrigin'
  ];
  const fill = argb => ({type:'pattern', pattern:'solid', fgColor:{argb}});
  const rounded = n => Math.round(n * 10000) / 10000;
  const measurement = value => Number(value) > 0 && Number.isFinite(Number(value)) ? Number(value) : null;
  const asText = value => String(value ?? '');

  function demoSheet(book, name, headers, flight) {
    const sheet = book.addWorksheet(name, {
      views:[{state:'frozen', ySplit:2}],
      pageSetup:{orientation:'landscape', fitToPage:true, fitToWidth:1, fitToHeight:0}
    });
    sheet.mergeCells(1,1,1,headers.length);
    sheet.getCell('A1').value = 'DEMO  /  시연용 적하목록 초안 · 신고 및 운송에 사용 불가     ' +
      [flight.date, flight.mawb && 'MAWB ' + flight.mawb].filter(Boolean).join('   ');
    sheet.getCell('A1').font = {bold:true, size:12, color:{argb:'FF362700'}};
    sheet.getCell('A1').fill = fill('FFFFDB75');
    sheet.getCell('A1').alignment = {vertical:'middle', indent:1};
    sheet.getRow(1).height = 32;
    const row = sheet.addRow(headers);
    row.height = 25;
    row.eachCell((cell, index) => {
      cell.fill = fill('FF181B20');
      cell.font = {bold:true, color:{argb:'FFFFFFFF'}};
      cell.alignment = {vertical:'middle', indent:1};
      const header = headers[index-1];
      const column = sheet.getColumn(index);
      column.width = ['Item','InboundLabel','HubnetLabel','Recipient'].includes(header) ? 28 : Math.max(16, header.length+7);
      if (header.endsWith('KG')) column.numFmt = '0.000';
    });
    return sheet;
  }

  async function manifest(orders, flight = {}) {
    if (!orders.length) throw new Error('적하목록에 넣을 시연 주문이 없습니다.');
    const ExcelJS = await window.FlexGuideExcel.load();
    const book = new ExcelJS.Workbook();
    book.creator = 'FLEX CENTER DEMO';
    book.title = 'DEMO · 시연용 적하목록 초안';
    const summary = demoSheet(book, 'DraftManifest', summaryHeaders, flight);
    const details = demoSheet(book, 'OrderItems', detailHeaders, flight);
    for (const o of orders) {
      if (!o.items?.length) throw new Error('시연 주문의 품목을 확인해 주세요.');
      const currency = asText(o.currency).toUpperCase();
      const label = asText(o.label), number = asText(o.number);
      let quantity = 0, total = 0;
      for (const item of o.items) {
        const count = Number(item.quantity), price = Number(item.price);
        if (!Number.isInteger(count) || count < 1 || !Number.isFinite(price) || price < 0)
          throw new Error('시연 주문의 수량과 개당 신고금액을 확인해 주세요.');
        quantity += count;
        total += count * price;
        details.addRow([label,number,asText(item.name),count,price,rounded(count*price),currency,asText(item.origin)]);
      }
      const [weight,length,width,height] = [o.weight,o.length,o.width,o.height].map(measurement);
      const volume = length && width && height ? length*width*height/6000 : null;
      const chargeable = weight && volume ? Math.max(weight, volume) : null;
      const item = asText(o.items[0].name) + (o.items.length > 1 ? ' 외 ' + (o.items.length-1) + '종' : '');
      summary.addRow([
        label, number, asText(o.tracking), asText(o.recipient), asText(o.country), asText(o.city),
        asText(o.region), asText(o.postal), item, quantity, currency === 'USD' ? rounded(total) : null,
        weight ? Math.round(weight*1000) : null, asText(o.bag), asText(flight.mawb),
        o.status === 'DEPARTED' ? 'DEPARTED' : 'BAG_CLOSED', weight, length, width, height,
        volume, chargeable, rounded(total), currency
      ]);
    }
    for (const sheet of [summary, details]) {
      sheet.autoFilter = {from:{row:2,column:1}, to:{row:sheet.rowCount,column:sheet.columnCount}};
      sheet.pageSetup.printTitlesRow = '1:2';
    }
    return download(await book.xlsx.writeBuffer(),
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'FLEX-DEMO-DraftManifest.xlsx');
  }

  window.FlexGuideExport = {label, manifest};
})();
