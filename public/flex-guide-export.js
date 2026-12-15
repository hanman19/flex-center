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
    const {PDFDocument, StandardFonts, rgb, pushGraphicsState, popGraphicsState, setCharacterSpacing} = await loadPdf();
    const pdf = await PDFDocument.create();
    pdf.setTitle('FLEX E-SHIPPING | DEMO inbound label - Do not ship');
    const page = pdf.addPage([288, 420]);
    const regular = await pdf.embedFont(StandardFonts.Helvetica);
    const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
    const ink = rgb(0,0,0);
    const width = page.getWidth(), margin = 18, right = width-margin;
    const measure = (value,size) => bold.widthOfTextAtSize(value,size);
    const fit = (value,max,space) => Math.min(max, space/measure(value,1));
    function text(value, x, y, size, align = 'left', spacing = 0, font = bold) {
      const span = font.widthOfTextAtSize(value,size) + (value.length-1)*spacing;
      const left = align === 'left' ? x : align === 'center' ? x-span/2 : x-span;
      page.pushOperators(pushGraphicsState(),setCharacterSpacing(spacing));
      page.drawText(value, {x:left, y, size, font, color:ink});
      page.pushOperators(popGraphicsState());
    }
    const rule = (y, thickness) => page.drawLine({start:{x:margin,y},end:{x:right,y},thickness,color:ink});

    text('FLEX', margin, 378, 32);
    text('CENTER', margin, 359, 16, 'left', (measure('FLEX',32)-measure('CENTER',16))/5);
    text('E-SHIPPING', right, 382, 11, 'right', 1.4);
    text('INBOUND LABEL', right, 359, 16, 'right');
    rule(339, 3);
    text('DESTINATION', width/2, 312, 10, 'center', 1.8);
    text(order.country, width/2, 224, 98, 'center');
    if (order.country === 'US') text('UNITED STATES', width/2, 198, 17, 'center');
    rule(178, 1);
    text('ORDER NO.', margin, 152, 10);
    const reference = String(order.number || '-').replace(/[\r\n\t]/g,' ');
    if (/^[ -~]+$/.test(reference)) {
      const lines = Math.min(3, Math.ceil(measure(reference,11)/188));
      const length = Math.ceil(reference.length/lines);
      const parts = Array.from({length:lines},(_,i)=>reference.slice(i*length,(i+1)*length));
      const size = Math.min(...parts.map(part=>fit(part,lines===1?16:10,188)));
      parts.forEach((part,i)=>text(part,right,155-size*.35+((lines-1)/2-i)*12,size,'right'));
    } else {
      // Local system fonts cover Korean order numbers without an external font request.
      const canvas = document.createElement('canvas');
      canvas.width = 736;
      canvas.height = 136;
      const ctx = canvas.getContext('2d');
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      const fonts = '"Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", system-ui, sans-serif';
      ctx.font = 'bold 40px ' + fonts;
      const characters = Array.from(reference);
      const rows = Math.max(1, Math.min(3, Math.ceil(ctx.measureText(reference).width / (canvas.width-8))));
      ctx.font = 'bold ' + [0,52,46,38][rows] + 'px ' + fonts;
      const lineLength = Math.ceil(characters.length / rows);
      for (let i=0; i<rows; i++) {
        const line = characters.slice(i*lineLength,(i+1)*lineLength).join('');
        ctx.fillText(line, canvas.width-4, canvas.height*(i+.5)/rows, canvas.width-8);
      }
      const image = await pdf.embedPng(canvas.toDataURL('image/png'));
      page.drawImage(image, {x:86,y:137,width:184,height:34});
    }
    // Replace the live barcode with a non-scannable warning in the walkthrough.
    page.drawRectangle({x:19, y:55, width:250, height:74, borderColor:ink, borderWidth:2});
    text('DEMO', width/2, 88, 40, 'center');
    text('NON-SCANNABLE SAMPLE   /   DO NOT SHIP', width/2, 68, 10, 'center', 0, regular);
    text(order.label, width/2, 23, fit(order.label,18,width-2*margin), 'center');
    return download(await pdf.save(), 'application/pdf', 'FLEX-DEMO-inbound-label.pdf');
  }

  // Column order matches the operational DraftManifest and OrderItems exports.
  const summaryHeaders = [
    'InboundLabel','OrderNo','LastMile','Recipient','Country','City','State','ZIP','Item','Qty',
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
      column.width = ['Item','InboundLabel','Recipient'].includes(header) ? 28 : Math.max(16, header.length+7);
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
