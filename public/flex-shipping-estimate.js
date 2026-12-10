(() => {
  const form = document.querySelector('[data-estimate]');
  if (!form) return;

  const countryCodes = (
    'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ ' +
    'CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR ' +
    'GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP ' +
    'KE KG KH KI KM KN KP KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU ' +
    'MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW ' +
    'SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ ' +
    'VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'
  ).split(' ');
  const locale = document.documentElement.lang;
  const regions = new Intl.DisplayNames([locale], { type: 'region' });
  const numbers = new Intl.NumberFormat(locale, { maximumFractionDigits: 10 });
  const destination = form.elements.namedItem('country');
  const fields = ['weight', 'length', 'width', 'height'].map(name => form.elements.namedItem(name));
  const result = form.closest('.fc-estimator').querySelector('.fc-estimate-result');
  const summary = result.querySelector('.fc-estimate-summary');
  const countries = countryCodes.map(code => ({ code, name: regions.of(code) }))
    .sort((left, right) => left.name.localeCompare(right.name, locale));

  for (const { code, name } of countries) {
    destination.add(new Option(name + ' (' + code + ')', code));
  }

  form.addEventListener('input', () => {
    result.hidden = true;
    for (const field of fields) field.setCustomValidity('');
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity() || !countryCodes.includes(destination.value)) return;
    const measurements = fields.map(field => field.valueAsNumber);
    const invalid = measurements.findIndex(value => !Number.isFinite(value) || value <= 0);
    if (invalid !== -1) {
      fields[invalid].setCustomValidity(form.dataset.invalid);
      fields[invalid].reportValidity();
      return;
    }

    const [weight, ...dimensions] = measurements.map(value => numbers.format(value));
    summary.textContent = form.dataset.summary + ' · ' + destination.selectedOptions[0].text +
      ' · ' + weight + ' kg · ' + dimensions.join(' × ') + ' cm';
    result.hidden = false;
    summary.focus();
  });
})();
