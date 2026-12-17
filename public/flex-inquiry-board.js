(()=>{
  'use strict';
  const root=document.getElementById('business-board');if(!root)return;
  const $=id=>document.getElementById(id);
  const create=$('bi-create'),lookup=$('bi-lookup'),admin=$('bi-admin');
  const categories={service:'서비스 문의',partnership:'제휴·투자 문의',other:'기타 문의'};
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
  function detail(row,forAdmin,canReply=false){
    const area=element('div',undefined,'bi-detail');
    area.append(element('h3',row.subject),element('p',row.ref+' · '+categories[row.category]+' · '+states[row.status]),element('p','접수일: '+day(row.created_at)+(row.service?'\n서비스: '+row.service:'')),element('p','회사명: '+(row.company||'-')+'\n작성자: '+row.contact+'\n회신 이메일: '+row.email),element('p',row.body,'bi-detail'));
    area.append(element('h3','관리자 답변'),element('p',row.reply||'아직 답변이 등록되지 않았습니다.'));
    if(row.replied_at)area.append(element('p',day(row.replied_at),'bi-help'));
    if(forAdmin){
      const f=element('form');f.method='post';const l=element('label','처리 상태');const sel=element('select');
      Object.entries(states).forEach(([value,label])=>{let o=element('option',label);o.value=value;sel.append(o)});sel.value=row.status;l.append(sel);
      const r=element('label','답변 내용');const ta=element('textarea');ta.maxLength=12000;ta.value=row.reply;r.append(ta);
      const btn=element('button',canReply?'저장':'상태 저장','bi-primary');btn.type='submit';const note=element('p','','bi-notice');note.setAttribute('role','status');
      f.append(l);if(canReply)f.append(r);f.append(btn,note);f.addEventListener('submit',async ev=>{ev.preventDefault();btn.disabled=true;const stamp=gen;try{const result=await call(canReply?'reply':'status',{ref:row.ref,status:sel.value,...(canReply?{reply:ta.value}:{})});if(stamp!==gen)return;await reload();if(!admin.hidden){$('bi-admin-detail').replaceChildren(detail(result.row,true,result.canReply===true));}}catch(e){note.textContent=e.message}finally{btn.disabled=false}});area.append(f);
    }
    return area;
  }
  const sampleUrl='https://app.flexcentersync.com/auth/partnership-test';
  function sampleDetail(sample){
    const area=element('div',undefined,'bi-detail');
    const pst=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).format(new Date(sample.example_at))+' PST';
    area.append(element('h3',sample.subject),element('p','QA · FLEX MY SHIP · '+sample.ref),
      element('p','접수일: '+pst),
      element('p','회사명: '+sample.company+'\n회신 이메일: '+sample.reply_email),element('p',sample.body,'bi-detail'));
    if(sample.qa_reply){
      area.append(element('h3','회신'),element('p',sample.qa_reply,'bi-detail'));
      if(sample.qa_replied_at)area.append(element('p',day(sample.qa_replied_at),'bi-help'));
    }
    if(sample.can_reply!==true)return area;
    const replyButton=element('button','회신','bi-primary');replyButton.type='button';
    const editor=element('form');editor.method='post';editor.hidden=true;
    const label=element('label','회신 내용'),ta=element('textarea');
    ta.required=true;ta.maxLength=12000;ta.value=sample.qa_reply||'';label.append(ta);
    const save=element('button','저장','bi-primary');save.type='submit';
    const note=element('p','','bi-notice');note.setAttribute('role','status');
    editor.append(label,element('p','QA 회신 기록으로 저장됩니다. 이메일은 발송되지 않습니다.','bi-help'),save,note);
    replyButton.addEventListener('click',()=>{editor.hidden=!editor.hidden;if(!editor.hidden)ta.focus();});
    editor.addEventListener('submit',async ev=>{
      ev.preventDefault();save.disabled=true;const turn=gen;
      try{
        const r=await fetch(sampleUrl,{method:'POST',credentials:'include',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({reply:ta.value})});
        if(r.status!==204)throw Error('회신을 저장하지 못했습니다. 관리자 로그인 상태를 확인해 주세요.');
        const refreshed=await fetch(sampleUrl,{credentials:'include',cache:'no-store'});
        if(refreshed.status!==200)throw Error('회신을 다시 조회하지 못했습니다.');
        const next=await refreshed.json();
        if(turn===gen&&!admin.hidden&&area.isConnected){$('bi-admin-detail').replaceChildren(sampleDetail(next));}
      }catch(e){note.textContent=e.message;}finally{save.disabled=false}
    });
    area.append(replyButton,editor);return area;
  }
  async function appendSample(stamp,body,actualCount){
    try{
      const r=await fetch(sampleUrl,{credentials:'include',cache:'no-store'});
      if(r.status!==200)return;
      const sample=await r.json();
      if(stamp!==gen||category!=='service'||admin.hidden||!sample.subject)return;
      const tr=element('tr'),td=element('td'),btn=element('button',sample.subject);
      btn.type='button';btn.addEventListener('click',()=>{$('bi-admin-detail').replaceChildren(sampleDetail(sample))});td.append(btn);
      tr.append(element('td',sample.ref),td,element('td','FLEX MY SHIP'),element('td','QA'),element('td',day(sample.example_at)));body.append(tr);
      $('bi-count').textContent=categories[category]+': '+(actualCount+1)+'건 (QA 포함)';
    }catch{}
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
        b.addEventListener('click',async()=>{const turn=gen;try{const current=await call('read',{ref:row.ref});if(turn===gen&&current.admin){$('bi-admin-detail').replaceChildren(detail(current.row,true,current.canReply===true));}}catch(e){if(turn===gen)$('bi-admin-detail').textContent=e.message;}});
        tr.append(element('td',row.ref),td,element('td',row.service||'-'),element('td',states[row.status]),element('td',day(row.created_at)));body.append(tr);
      }
      if(!result.rows.length){const tr=element('tr'),td=element('td','등록된 문의가 없습니다.');td.colSpan=5;tr.append(td);body.append(tr)}
      $('bi-prev').disabled=offset===0;$('bi-next').disabled=!result.more;
      if(category==='service'&&offset===0)await appendSample(stamp,body,result.counts.filter(x=>x.category===category).reduce((a,x)=>a+x.n,0));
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




