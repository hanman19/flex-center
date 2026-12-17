(()=>{
  'use strict';
  const root=document.getElementById('business-board');if(!root)return;
  const $=id=>document.getElementById(id);
  const create=$('bi-create'),lookup=$('bi-lookup'),admin=$('bi-admin');
  const categories={service:'서비스 도입 문의',partnership:'제휴·투자 문의',other:'기타 문의'};
  const states={pending:'접수 대기',reviewing:'검토 중',answered:'답변 완료'};
  const categoryUrl={'#service-inquiry':'service','#partnership':'partnership','#investment':'partnership','#other':'other'};
  const serviceLabel=$('bi-service-label'),serviceField=create.elements.service;
  let category=categoryUrl[location.hash]||'service',offset=0,gen=0,enabled=false;
  const day=v=>v?new Date(v).toLocaleString(document.documentElement.lang||'ko',{timeZone:'Asia/Seoul'}):'';
  const element=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};
  const msg=(id,txt,error=false)=>{const el=$(id);el.textContent=txt;el.dataset.error=String(error)};
  function clearAdmin(){gen++;admin.hidden=true;$('bi-rows').replaceChildren();$('bi-admin-detail').replaceChildren();$('bi-count').textContent='';}
  function clearOwn(){$('bi-own-detail').replaceChildren();lookup.elements.password.value='';}
  async function call(action,data={}){
    const res=await fetch('https://app.flexcentersync.com/auth/business-inquiries',{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})});
    const json=await res.json().catch(()=>({}));if(!res.ok)throw Error(json.error||'문의 서버에 연결할 수 없습니다.');return json;
  }
  function detail(row,forAdmin){
    const area=element('div',undefined,'bi-detail');
    area.append(element('h3',row.subject),element('p',row.ref+' · '+categories[row.category]+' · '+states[row.status]),element('p','접수일: '+day(row.created_at)+(row.service?'\n서비스: '+row.service:'')),element('p','회사명: '+(row.company||'-')+'\n작성자: '+row.contact+'\n회신 이메일: '+row.email),element('p',row.body,'bi-detail'));
    area.append(element('h3','관리자 답변'),element('p',row.reply||'아직 답변이 등록되지 않았습니다.'));
    if(row.replied_at)area.append(element('p',day(row.replied_at),'bi-help'));
    if(forAdmin){
      const f=element('form');f.method='post';const l=element('label','처리 상태');const sel=element('select');
      Object.entries(states).forEach(([value,label])=>{let o=element('option',label);o.value=value;sel.append(o)});sel.value=row.status;l.append(sel);
      const r=element('label','답변 내용');const ta=element('textarea');ta.maxLength=12000;ta.value=row.reply;r.append(ta);
      const btn=element('button','저장','bi-primary');btn.type='submit';const note=element('p','','bi-notice');note.setAttribute('role','status');
      f.append(l,r,btn,note);f.addEventListener('submit',async ev=>{ev.preventDefault();btn.disabled=true;const stamp=gen;try{const result=await call('reply',{ref:row.ref,status:sel.value,reply:ta.value});if(stamp!==gen)return;await reload();if(!admin.hidden){$('bi-admin-detail').replaceChildren(detail(result.row,true));}}catch(e){note.textContent=e.message}finally{btn.disabled=false}});area.append(f);
    }
    return area;
  }
  async function reload(){
    const stamp=++gen;admin.hidden=true;$('bi-rows').replaceChildren();$('bi-admin-detail').replaceChildren();
    try{
      const result=await call('list',{category,offset});
      if(stamp!==gen||!result.admin)return;
      admin.hidden=false;const body=$('bi-rows');
      $('bi-count').textContent=categories[category]+': '+result.counts.filter(x=>x.category===category).reduce((a,x)=>a+x.n,0)+'건';
      for(const row of result.rows){
        const tr=element('tr'),td=element('td'),b=element('button',row.subject);b.type='button';td.append(b);
        b.addEventListener('click',async()=>{const turn=gen;try{const current=await call('read',{ref:row.ref});if(turn===gen&&current.admin){$('bi-admin-detail').replaceChildren(detail(current.row,true));}}catch(e){if(turn===gen)$('bi-admin-detail').textContent=e.message;}});
        tr.append(element('td',row.ref),td,element('td',row.service||'-'),element('td',states[row.status]),element('td',day(row.created_at)));body.append(tr);
      }
      if(!result.rows.length){const tr=element('tr'),td=element('td','등록된 문의가 없습니다.');td.colSpan=5;tr.append(td);body.append(tr)}
      $('bi-prev').disabled=offset===0;$('bi-next').disabled=!result.more;
    }catch{if(stamp===gen)clearAdmin()}
  }
  function select(value,updateHash=false){
    category=value;offset=0;
    for(const b of root.querySelectorAll('[data-category]'))b.setAttribute('aria-pressed',String(b.dataset.category===category));
    serviceLabel.hidden=category!=='service';serviceField.required=category==='service';
    if(updateHash)history.replaceState(null,'','#'+({service:'service-inquiry',partnership:'partnership',other:'other'}[category]));
    if(enabled)reload();
  }
  for(const b of root.querySelectorAll('[data-category]'))b.addEventListener('click',()=>select(b.dataset.category,true));
  window.addEventListener('hashchange',()=>select(categoryUrl[location.hash]||'service'));
  create.addEventListener('submit',async ev=>{
    ev.preventDefault();const button=create.querySelector('button[type=submit]');button.disabled=true;msg('bi-create-message','접수 중...');
    const data=Object.fromEntries(new FormData(create));data.category=category;data.consent=create.elements.consent.checked;
    try{const result=await call('create',data);create.reset();msg('bi-create-message','문의가 접수되었습니다.\n접수번호: '+result.ref+'\n이 번호와 설정한 비밀번호를 보관해 주세요.');lookup.elements.ref.value=result.ref;offset=0;reload();}catch(e){msg('bi-create-message',e.message,true)}finally{create.elements.password.value='';button.disabled=false}
  });
  lookup.addEventListener('submit',async ev=>{
    ev.preventDefault();const b=lookup.querySelector('button[type=submit]');b.disabled=true;$('bi-own-detail').replaceChildren();
    const data=Object.fromEntries(new FormData(lookup));msg('bi-lookup-message','조회 중...');
    try{const result=await call('read',data);$('bi-own-detail').replaceChildren(detail(result.row,false));msg('bi-lookup-message','');}catch(e){msg('bi-lookup-message',e.message,true)}finally{lookup.elements.password.value='';b.disabled=false}
  });
  $('bi-reload').addEventListener('click',reload);$('bi-prev').addEventListener('click',()=>{offset=Math.max(0,offset-50);reload()});$('bi-next').addEventListener('click',()=>{offset+=50;reload()});
  window.addEventListener('pagehide',()=>{clearAdmin();clearOwn();create.elements.password.value=''});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearAdmin();clearOwn();create.elements.password.value=''}else reload()});
  enabled=true;select(category);create.querySelector('button[type=submit]').disabled=false;lookup.querySelector('button[type=submit]').disabled=false;
})();
