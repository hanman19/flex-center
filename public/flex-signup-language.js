(() => {
 'use strict';
 const choices=[['ko','한국어'],['en','English'],['ja','日本語'],['zh-CN','简体中文'],['zh-TW','繁體中文'],['de','Deutsch'],['fr','Français'],['es','Español'],['ru','Русский']];
 const normalize=v=>{const s=String(v||'').toLowerCase();if(s.startsWith('zh'))return /hant|tw|hk|mo/.test(s)?'zh-TW':'zh-CN';return choices.find(x=>x[0]===s.split('-')[0])?.[0];};
 let saved;try{saved=localStorage.getItem('flex.language');}catch{}
 let lang=normalize(new URL(location.href).searchParams.get('lang'))||normalize(saved)||(navigator.languages||[navigator.language]).map(normalize).find(Boolean)||'en';
 document.documentElement.lang=lang;
 const maps=window.FLEX_SIGNUP_TRANSLATIONS||{},seen=new WeakMap(),attrs=new WeakMap();
 window.flexSignupText=s=>maps[lang]?.[s]||s;
 const nav=document.createElement('nav');nav.className='signup-account';nav.style.cssText='display:flex;align-items:center;gap:18px';
 const label=document.createElement('label');label.setAttribute('translate','no');label.textContent='🌐 ';label.style.cssText='display:flex;align-items:center;gap:7px';
 const select=document.createElement('select');select.setAttribute('aria-label','Language / 언어');select.style.cssText='font:inherit;font-size:13px;padding:8px;border:1px solid #ddd;border-radius:4px;max-width:130px;background:white';
 for(const [value,text] of choices){const opt=document.createElement('option');opt.value=value;opt.textContent=text;select.append(opt);}select.value=lang;label.append(select);
 const header=document.querySelector('header'),home=header.lastElementChild;nav.append(label,home);header.append(nav);
 const exclude=n=>n.parentElement?.closest('script,style,[translate="no"],#country option');
 function updateText(n){if(exclude(n))return;let record=seen.get(n);if(!record||n.nodeValue!==record.last)record={source:n.nodeValue,last:n.nodeValue};const key=record.source.trim(),value=window.flexSignupText(key),next=record.source.replace(key,value);if(n.nodeValue!==next)n.nodeValue=next;record.last=next;seen.set(n,record);}
 function render(){
  const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);while(walker.nextNode())updateText(walker.currentNode);
  for(const el of document.querySelectorAll('[placeholder],[aria-label]')){if(el.closest('[translate="no"]'))continue;const record=attrs.get(el)||{};for(const key of ['placeholder','aria-label'])if(el.hasAttribute(key)){record[key]??=el.getAttribute(key);const text=window.flexSignupText(record[key]);if(el.getAttribute(key)!==text)el.setAttribute(key,text);}attrs.set(el,record);}
  const names=new Intl.DisplayNames([lang],{type:'region'});for(const opt of document.querySelectorAll('#country option[value]')){if(opt.value)opt.textContent=names.of(opt.value);else opt.textContent=window.flexSignupText('국가를 선택하세요');}
  for(const a of document.querySelectorAll('a[href]')){const u=new URL(a.getAttribute('href'),location.href);if(u.hostname==='flex-center.vercel.app'&&!/terms|privacy/.test(u.pathname)){u.searchParams.set('lang',lang);a.href=u.href;}else if(/terms|privacy/.test(u.pathname)){a.hreflang='ko';}}
 }
 let queued=false;const observer=new MutationObserver(mutations=>{if(!mutations.some(m=>m.type==='childList'||m.type==='characterData'&&seen.get(m.target)?.last!==m.target.nodeValue))return;if(!queued){queued=true;queueMicrotask(()=>{queued=false;observer.disconnect();render();observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true});});}});
 select.addEventListener('change',()=>{lang=select.value;document.documentElement.lang=lang;try{localStorage.setItem('flex.language',lang);}catch{}const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u);observer.disconnect();render();window.dispatchEvent(new Event('flexlanguagechange'));render();observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
 render();observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true});
})();
