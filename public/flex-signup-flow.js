'use strict';
const t=value=>window.flexSignupText?.(value)||value;
const form=document.querySelector('#signup'),country=document.querySelector('#country'),services=document.querySelector('#services');
let step=0;
const countries=new Intl.DisplayNames([document.documentElement.lang||'ko'],{type:'region'});
const regions=[];for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){const code=String.fromCharCode(a,b),name=countries.of(code);if(name!==code&&!['ZZ','XA','XB','EU','UN','EZ'].includes(code))regions.push([code,name]);}
regions.sort((a,b)=>a[0]==='KR'?-1:b[0]==='KR'?1:a[1].localeCompare(b[1],'ko'));
for(const [code,name] of regions){const option=document.createElement('option');option.value=code;option.textContent=name;country.append(option);}
const catalog={shipping:['FLEX E-SHIPPING','한국 출발지 수출 물류 현장 운영'],prep:['FLEX PREP','플랫폼 입고 전 검수·라벨·포장'],recommerce:['FLEX RECOMMERCE','반품 검수·재상품화'],sourcing:['FLEX SOURCING','해외 상품 소싱·고객사 명의 수입'],import:['FLEX IMPORT','제휴 수입업체를 통한 국내 납품'],myship:['FLEX MY SHIP','한국에서 받은 상품의 해외 배송'],mybuy:['FLEX MY BUY','한국 상품 구매대행']};
function business(){return form.elements.kind.value==='business';}
function available(){return business()?(country.value==='KR'?['shipping','prep','recommerce','sourcing','import','myship','mybuy']:['shipping','prep','recommerce','myship','mybuy']):['myship','mybuy'];}
function typeNote(){document.querySelector('#type-note').textContent=`${country.selectedOptions[0].textContent} · ${t(business()?'기업·기관':'개인')} — ${t('여러 개를 선택할 수 있습니다.')}`;}
function renderServices(){services.replaceChildren();for(const code of available()){const label=document.createElement('label');label.className='service';const input=document.createElement('input');input.type='checkbox';input.name='service';input.value=code;const text=document.createElement('span'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=catalog[code][0];small.textContent=catalog[code][1];text.append(strong,small);label.append(input,text);services.append(label);}document.querySelector('#later').checked=false;typeNote();}
function selected(){return [...form.querySelectorAll('[name="service"]:checked')].map(x=>x.value);}
function summary(){const dl=document.querySelector('#summary');dl.replaceChildren();for(const [key,value] of [['고객 유형',`${t(business()?'기업·기관':'개인')} · ${country.selectedOptions[0].textContent}`],['관심 서비스',selected().map(x=>catalog[x][0]).join(', ')||'가입 후 선택']]){const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;dl.append(dt,dd);}document.querySelector('#company-field').hidden=!business();form.elements.company.required=business();document.querySelector('#name-label').textContent=business()?'담당자 이름':'이름';}
function show(next){step=next;document.querySelectorAll('[data-step]').forEach(x=>{const active=Number(x.dataset.step)===step;x.hidden=!active;x.querySelectorAll('input,select').forEach(y=>y.disabled=!active);});document.querySelectorAll('.steps li').forEach((x,i)=>x.classList.toggle('active',i===step));document.querySelector('#back').hidden=step===0;document.querySelector('#next').textContent=['서비스 선택하기 →','계정 정보 입력하기 →','가입 후 과정 살펴보기 →'][step];document.querySelector('#error').textContent='';document.querySelector(`[data-step="${step}"] h2`).focus();}
form.addEventListener('submit',e=>{e.preventDefault();if(step===0){renderServices();show(1);}else if(step===1){if(!selected().length&&!document.querySelector('#later').checked){document.querySelector('#error').textContent='서비스를 선택하거나 가입 후 선택에 체크해 주세요.';return;}summary();show(2);}else{document.querySelector('#followup').textContent=business()?'이메일 인증 후 기업 정보와 서비스별 운영 조건을 입력합니다. 운영대행 서비스는 상담·조건 확인·이용 승인을 거쳐 시작합니다.':'이메일 인증 후 선택한 서비스에 필요한 배송·구매 정보를 입력합니다. 서비스별 이용 조건 확인 후 신청합니다.';document.querySelector('#complete').showModal();}});
document.querySelector('#back').onclick=()=>show(step-1);
form.querySelectorAll('[name="kind"]').forEach(x=>x.onchange=()=>{const label=country.parentElement;label.firstChild.textContent=business()?'기업·기관 소재 국가':'거주 국가';document.querySelector('#country-hint').textContent=business()?'사업자 소재 국가를 기준으로 선택해 주세요.':'실제 거주 국가를 기준으로 선택해 주세요.';});
document.querySelector('#later').onchange=e=>{if(e.target.checked)services.querySelectorAll('input').forEach(x=>x.checked=false);};
services.onchange=()=>document.querySelector('#later').checked=false;
show(0);
window.addEventListener('flexlanguagechange',()=>{if(step===1)typeNote();if(step===2)summary();});
