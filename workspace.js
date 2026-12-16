(function () {

'use strict';
const $=s=>document.querySelector(s);
const panel=$('#panel'),period=$('#period'),payment=$('#payment'),amount=$('#amount'),alerts=$('#alerts'),bell=$('#bell');
const icon=name=>`<svg class="i" aria-hidden="true"><use href="#gr-icon-${name}"/></svg>`;
const usd=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}).format(n);
const round=n=>Math.round(n*100)/100;
const sum=arr=>round(arr.reduce((a,b)=>a+b,0));
const months='Jul Aug Sep Oct Nov Dec Jan Feb Mar Apr May Jun'.split(' ');
const sample=[['GS-721','Franklin Co',1250],['GS-217','Aster Print',1650],['GS-271','Pine Studio',1850],['GS-127','Vale Design',1850],['GS-712','Arlo Supply',1150],['GS-271','Pine Studio',1850]];
const row=(id,company,total,paid=0,late=false,month=11)=>({id,company,total,paid,late,month});
const balance=r=>round(r.total-r.paid);
const status=r=>!balance(r)?'Paid':r.late?'Overdue':r.paid?'Partial':'Open';
const badge=x=>`<span class="status ${x.toLowerCase()}">${x}</span>`;
const intro=(s,t)=>`<h3>${s}</h3><p>${t}</p>`;
const action=(id,text,secondary=false)=>`<button class="smallbtn ${secondary?'secondary-btn':''}" data-action="${id}">${text}</button>`;
const notice=s=>`<div class="appstatus">${icon('check')}${s}</div>`;
let page,rows,imported,approved,welcome,chosen,filter='';
const delivery=$('#delivery'),units=$('#units');
const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let stock, tasks, inspections, stockReport, receiving;
const isLow=item=>item.onHand<=item.min;
const shortages=()=>stock.filter(isLow);
const outstanding=()=>tasks.filter(t=>!t.done);
function initHub(){
 stock=[
  ['Shipping cartons',8,20,20],['Packing tape',6,10,12],['Thermal labels',4,6,10],
  ['Paper mailers',15,20,30],['Twine rolls',2,4,6],['Bubble wrap',14,6,0]
 ].map(([name,onHand,min,order])=>({name,onHand,min,order,delivered:0}));
 tasks=[
  ['Check the packing station','Jordan',false],['Review supplier terms','Maya',false],
  ['Confirm Friday staffing','Alex',false],['Inspect the label printer','Maya',false],
  ['Count shipping cartons','Jordan',true],['Review purchase orders','Alex',true]
 ].map(([title,owner,done])=>({title,owner,done}));
 stockReport=null;inspections=[];receiving=null;
}
function inventory(){
 const body=stock.map((item,i)=>{
  const {name,onHand,min,delivered,order}=item;
  const orderInfo=order?delivered+' of '+order:'—';
  const receive=delivered<order?'<button class="row-link" data-receive="'+i+'" aria-label="Receive '+name+'">Receive stock</button>':order?'Received':'';
  return [name,onHand,min,badge(isLow(item)?'Low stock':'Ready'),orderInfo,receive];
 });
 return '<div class="panel-title"><h3>'+shortages().length+' items at or below minimum</h3>'+action('test','Run stock check')+'</div>'+
 '<p>Record a delivery against an approved order to update the stock count.</p>'+
 table(['Item','On hand','Minimum','Level','Received','Action'],body);
}
function taskList(){
 return '<div class="panel-title"><h3>'+outstanding().length+' open tasks</h3>'+action('workflow','View workflows',true)+'</div>'+
 '<div class="tasklist">'+tasks.map((t,i)=>'<label class="task"><input type="checkbox" data-task="'+i+'" '+(t.done?'checked':'')+'><span>'+safe(t.title)+'</span><small>'+t.owner+'</small></label>').join('')+'</div>';
}
function forms(){
 return '<div class="panel-title"><h3>Equipment check</h3>'+badge('Sample form')+'</div>'+
 '<p>Choose Repair to see how a conditional field works. Use fictional details only.</p>'+
 '<form id="inspect"><div class="check-fields"><label>Equipment<input name="equipment" required maxlength="52" value="Label printer" pattern=".*\\S.*"></label>'+
 '<label>Condition<span class="pick"><select name="condition"><option>Good</option><option>Repair</option></select>'+icon('down')+'</span></label></div>'+
 '<label id="why" hidden>Reason<input name="reason" placeholder="Feed roller slips" maxlength="80" pattern=".*\\S.*"></label>'+
 '<button class="smallbtn">Save sample record</button></form>'+
 (inspections.length?table(['Equipment','Condition','Reason'],inspections.map(r=>r.map(safe))):'');
}
function stockCheck(){
 const matches=shortages();
 const contents=['Item,On hand,Minimum',...matches.map(i=>[i.name,i.onHand,i.min].join(','))].join('\r\n');
 stockReport={contents,count:matches.length};
 const pending=tasks.find(t=>t.stockReview);
 if(matches.length){
   const title='Review low stock for '+matches.length+(matches.length===1?' item':' items');
   if(pending){pending.title=title;pending.done=false}
   else tasks.unshift({title,owner:'Jordan',done:false,stockReview:true});
 }else if(pending)pending.done=true;
 bell.classList.remove('read');
 navigate('Reports',matches.length?matches.length+' low-stock '+(matches.length===1?'item':'items')+'. Report ready and review task open.':'All stock is above minimum. No report needed.');
}
panel.addEventListener('change',e=>{
 const b=e.target;
 if(b.matches('[data-task]')){
  tasks[Number(b.dataset.task)].done=b.checked;
  const y=$('.tasklist').scrollTop;
  navigate('Tasks');
  panel.querySelector('[data-task="'+b.dataset.task+'"]').focus({preventScroll:true});
  $('.tasklist').scrollTop=y;
 }
 if(b.name==='condition'){
   const repair=b.value==='Repair';
   $('#why').hidden=!repair;
   $('#why input').required=repair;
   $('#why input').disabled=!repair;
 }
});
panel.addEventListener('submit',e=>{
 if(e.target.id!=='inspect')return;
 e.preventDefault();
 const data=new FormData(e.target);
 const equipment=data.get('equipment').trim(), condition=data.get('condition');
 const reason=condition==='Repair'?(data.get('reason')||'').trim():'—';
 if(!equipment||!reason)return;
 inspections.unshift([equipment,condition,reason]);
 navigate('Forms','Equipment check saved to the demo.');
});
panel.addEventListener('click',e=>{
 const b=e.target.closest('[data-receive]');
 if(!b)return;
 receiving=stock[Number(b.dataset.receive)];
 const left=receiving.order-receiving.delivered;
 units.max=left;
 units.value=receiving===stock[0]&&left===20?5:left;
 $('#delivery-note').textContent=receiving.name+' · '+receiving.onHand+' on hand. '+left+' units still on order.';
 delivery.showModal();units.focus();units.select();
});
$('#delivery-form').onsubmit=e=>{
 e.preventDefault();
 const n=Number(units.value);
 if(!receiving||!Number.isInteger(n)||n<1||n>receiving.order-receiving.delivered)return;
 receiving.onHand+=n;receiving.delivered+=n;
 delivery.close();
 navigate('Inventory',receiving.name+' · '+receiving.onHand+' on hand. '+(receiving.order===receiving.delivered?'Order received.':(receiving.order-receiving.delivered)+' units still to arrive.'));
};


const init=()=>{
 initHub();
 page='Overview';filter='';imported=false;approved=null;welcome='';period.value='6';
 rows=[
 row('INV-1084','Atlas Design',1850,650),
 row('INV-1083','Harbor Sign Co.',3820),
 row('INV-1082','Lumen Studio',2500,0,true),
 row('INV-1081','Willow Print',2850,1200),
 row('INV-1080','Northline',1900,0,true),
 row('INV-1079','Atlas Design',1480),
 row('INV-1078','Summit Works',1950,0,true),
 row('INV-1077','Bright Field',2250)
 ];
 const names=['Harbor Sign Co.','Summit Works','Lumen Studio','Northline','Willow Print','Bright Field','Atlas Design'];
 const monthly=[2800,4350,3120,5190,4230,5390,4900,8550,6850,10950,9300,12150];
 monthly.forEach((v,i)=>{
   [Math.round(v*.45), v-Math.round(v*.45)].forEach((n,j)=>{
    const num=1053+i*2+j;
    rows.splice(8,0,row('INV-'+num,names[(i+j)%names.length],n,n,false,i));
   });
 });
 bell.classList.remove('read');
 render();
};
function currencyChart(values,labels){
 const max=Math.ceil(Math.max(...values)/4000)*4000;
 const points=values.map((v,i)=>[500*i/(values.length-1),145-v*145/max]);
 const d=points.map(([x,y],i)=>{
    if(!i)return `M${x} ${y}`;
    const [a,b]=points[i-1],w=(x-a)*.42;
    return `C${a+w} ${b} ${x-w} ${y} ${x} ${y}`;
 }).join(' ');
 const dots=points.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4.5" stroke="white" stroke-width="2" fill="#058977"><title>${labels[i]} · ${usd(values[i])}</title></circle>`).join('');
 const grid=[0,1,2,3,4];
 return `<div class="graphic"><div class="graphic-axis">${grid.map(t=>`<span>$${(4-t)*max/4000}${t===4?'':'k'}</span>`).join('')}</div>
 <div class="plot"><svg class="curve" viewBox="0 0 500 145" role="img" aria-label="${labels.map((m,i)=>m+' '+usd(values[i])).join(', ')}" preserveAspectRatio="none"><defs><linearGradient id="area" x2="0%" y2="100%"><stop stop-color="#13ac98" stop-opacity=".25"/><stop offset="100%" stop-color="#13ac98" stop-opacity=".015"/></linearGradient></defs>
 ${grid.map(t=>`<path d="M0 ${t*145/4}h500" stroke="#e0e7f0" stroke-dasharray="4 4"/>`).join('')}
 <path d="${d} L500 145 H0 Z" fill="url(#area)"/><path d="${d}" stroke="#049382" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>${dots}</svg></div></div>
 <div class="months">${labels.map((v,i)=>`<span title="${usd(values[i])}">${values.length===12?v[0]:v}</span>`).join('')}</div>`;
}
function overview(){
 const n=Number(period.value);
 const values=months.map((m,i)=>sum(rows.filter(r=>r.month===i).map(r=>r.paid))).slice(-n);
 const open=rows.filter(r=>balance(r)>0);
 const cards=[
 ['Collected',usd(sum(values)),`Last ${n} months`,'wallet','#215df5','#e9f0ff','Invoices'],
 ['Outstanding',usd(sum(open.map(balance))),`${open.length} unpaid`,'clock','#07866b','#def8ee','Invoices'],
 ['Open tasks',outstanding().length,`${tasks.length-outstanding().length} completed`,'tasks','#7250e9','#efeaff','Tasks'],
 ['Low stock',shortages().length,'At or below minimum','box','#be6308','#fff1df','Inventory']
 ];
 const segments=[['Paid','#0d9d8b'],['Open','#437af6'],['Overdue','#ffa84e'],['Partial','#9e81f9']].map(([key,c])=>[key,c,rows.filter(r=>status(r)===key).length]);
 let start=0;
 const stops=segments.map(([,color,count])=>{const end=start+count/rows.length*100;const value=`${color} ${start}% ${end}%`;start=end;return value}).join(',');
 return `<div class="stats">${cards.map(([label,value,caption,k,t,b,view])=>`<button class="stat" data-goto="${view}" data-filter="${label}"><span class="stat-label"><span class="stat-icon" style="--tint:${t};--bg:${b}">${icon(k)}</span>${label}</span><strong>${value}</strong><small>${caption}</small></button>`).join('')}</div>
 <div class="graphs"><div class="plotbox"><div class="chart-head"><h3>Cash collected</h3><small>USD</small></div>${currencyChart(values,months.slice(-n))}</div>
 <div class="plotbox"><div class="chart-head"><h3>Invoice status</h3></div><div class="ringwrap">
 <div class="donut" style="background:conic-gradient(${stops})"><div><b>${rows.length}</b><small>Invoices</small></div></div>
 <div class="legend">${segments.map(([name,color,v])=>`<div><i style="--legend:${color}"></i>${name}<b>${v}</b></div>`).join('')}</div></div></div></div>
 <div class="quickbar"><span>${icon('bolt')}Quick actions</span>
 <button data-action="test">${icon('box')}Run stock check</button>
 <button data-goto="Forms">${icon('form')}Try a custom form</button>
 <button data-goto="Reports">${icon('chart')}View reports</button></div>`;
}
function table(headers,body){
 return `<div class="scroll" tabindex="0" role="region" aria-label="${page} table"><table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${body.map(r=>`<tr>${r.map((cell,i)=>`<td data-label="${headers[i]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function invoices(){
 const matching=rows.filter(r=>filter==='Outstanding'?balance(r)>0:filter==='Collected'?r.paid>0&&r.month>=12-Number(period.value):true);
 const body=matching.map(r=>[r.id,r.company,usd(r.total),usd(balance(r)),badge(status(r)),balance(r)?`<button class="row-link" data-pay="${r.id}" aria-label="Record payment for ${r.id}">Record payment</button>`:'']);
 return `<div class="panel-title"><h3>${filter?filter+' · ':''}${matching.length} ${matching.length===1?'invoice':'invoices'}</h3>${filter?action('invoices','All invoices',true):action('imports','Preview import',true)}</div>${table(['Invoice','Customer','Billed','Balance','Status','Action'],body)}`;
}
function customers(){
 const body=Array.from(new Set(rows.map(r=>r.company))).map(c=>{
  const list=rows.filter(r=>r.company===c);
  return [c,list.length,usd(sum(list.map(r=>r.total))),usd(sum(list.map(balance)))];
 });
 return `<div class="panel-title"><h3>Customer balances</h3>${action('invoices','View invoices',true)}</div>${table(['Customer','Invoices','Billed','Balance due'],body)}`;
}
function imports(){
 const existing=new Set(rows.map(r=>r.id));
 const body=sample.map(([id,client,billed])=>{const dup=existing.has(id);existing.add(id);return [id,client,usd(billed),badge(dup?'Duplicate':'Ready')]});
 return `<div class="panel-title"><h3>June.csv · ${imported?'0 ready · 6 skipped':'5 ready · 1 skipped'}</h3>${imported?action('invoices','View invoices'):action('save','Import 5 invoices')}</div>
 <p>${imported?'All six rows now match invoice numbers in the workspace.':'GS-271 appears twice. Only the first entry will be saved.'}</p>${table(['Invoice','Customer','Amount','Result'],body)}`;
}
function reportLine(k,title,description,btn){
 return `<div class="report-line"><span class="stat-icon">${icon(k)}</span><div>${intro(title,description)}</div>${btn}</div>`;
}
function workflows(){
 return `<div class="panel-title"><h3>3 sample workflows</h3>${badge(approved?'Approved':'Pending review')}</div>`+
 reportLine('calendar','Weekly balance report',approved?'The owner approved a snapshot of your invoice balances.':'Review the pending report as the sample workspace owner.',approved?action('reports','View report'):action('approve','Approve report'))+
 reportLine('clock','Overdue reminders','Prepare reminder drafts for past-due invoices.',badge('Daily'))+
 reportLine('box','Monday stock check','Create a CSV and a review task for items at or below minimum.',action('test','Run stock check'));
}
function reports(){
 return `<div class="panel-title"><h3>Workspace reports</h3></div>`+
 reportLine('box','Low stock',stockReport?'Last check found '+stockReport.count+' items. Run it again after a delivery.':'Run a stock check to find items that need attention.',stockReport?.count?action('stockcsv','Download CSV'):action('test','Run stock check'))+
 (stockReport?.count?'<div class="follow">'+action('inventory','View inventory',true)+action('test','Run again',true)+action('tasks','Review tasks',true)+'</div>':'')+
 reportLine('invoice','Current invoice balances',`Export the ${rows.length} invoices in this sample workspace.`,action('export','Download CSV'))+
 reportLine('calendar','Weekly balance report',approved?'Approved snapshot. Later payments won’t change this file.':'The sample report is waiting for the owner’s approval.',approved?action('snapshot','Download CSV'):action('approval','Review request',true));
}
function csv(){
 return [['Invoice','Customer','Billed','Paid','Balance','Status'],...rows.map(r=>[r.id,r.company,r.total.toFixed(2),r.paid.toFixed(2),balance(r).toFixed(2),status(r)])].map(r=>r.join(',')).join('\r\n');
}
function download(contents,name){
 const a=document.createElement('a');
 const url=URL.createObjectURL(new Blob([contents],{type:'text/csv;charset=utf-8'}));
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),4000);
}
const views={'Overview':overview,'Inventory':inventory,'Tasks':taskList,'Forms':forms,'Invoices':invoices,'Customers':customers,'Import data':imports,'Workflows':workflows,'Reports':reports};
function render(){
 $('#app-title').textContent=page;
 $('#mobile-tab').value=page;
 document.querySelectorAll('[data-tab]').forEach(b=>{
   if(page===b.dataset.tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 });
 panel.innerHTML=(welcome?notice(welcome):'')+(page==='Overview'?views[page]():`<section class="appsheet">${views[page]()}</section>`);
 $('#announce').textContent=welcome||page+' sample view';
 $('.range').hidden=page!=='Overview';
 alerts.innerHTML=`<strong>Notifications</strong>
 ${shortages().length?'<button data-visit="Inventory">'+shortages().length+' items at or below minimum stock.</button>':''}
 ${tasks.some(t=>t.stockReview&&!t.done)?'<button data-visit="Tasks">Review your stock check.</button>':''}<button data-visit="${approved?'Reports':'Workflows'}">${approved?'Your approved report is ready to download.':'Weekly balance report needs your approval.'}</button>`;
}
function navigate(next,message='',scope=''){
 if(!(next in views))return;
 page=next;filter=next==='Invoices'?scope:'';welcome=message;render();
}
function showAlerts(open){
 alerts.hidden=!open;bell.setAttribute('aria-expanded',String(open));
 if(open)bell.classList.add('read');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-tab],[data-goto],[data-pay],[data-action],[data-visit]');
 if(!e.target.closest('#bell'))showAlerts(false);
 if(!b)return;
 const {visit,tab,goto,pay,action}=b.dataset;
 if(visit||tab||goto)navigate(visit||tab||goto,'',b.dataset.filter||'');
 if(pay){
  chosen=rows.find(r=>r.id===pay);
  $('#payment-note').textContent=chosen.company+' · '+chosen.id+' · '+usd(balance(chosen))+' due';
  amount.value=amount.max=String(balance(chosen));payment.showModal();amount.focus();amount.select();
 }
 if(action==='workflow')navigate('Workflows');
 if(action==='tasks')navigate('Tasks');
 if(action==='inventory')navigate('Inventory');
 if(action==='test')stockCheck();
 if(action==='stockcsv'&&stockReport?.count)download(stockReport.contents,'Greyrock-stock-check.csv');
 if(action==='invoices')navigate('Invoices');
 if(action==='imports')navigate('Import data');
 if(action==='approval')navigate('Workflows');
 if(action==='reports')navigate('Reports');
 if(action==='save'&&!imported){
   rows=[...sample.slice(0,5).map(v=>row(...v)),...rows];imported=true;
   navigate('Invoices','5 invoices added. Skipped the duplicate GS-271.');
 }
 if(action==='approve'&&!approved){
   approved=csv();
   navigate('Reports','Report approved. Your sample CSV is ready.');
 }
 if(action==='export')download(csv(),'Greyrock-invoices.csv');
 if(action==='snapshot'&&approved)download(approved,'Greyrock-weekly-snapshot.csv');
});
$('#payment-form').onsubmit=e=>{
 e.preventDefault();
 const n=Number(amount.value);
 if(!chosen||!Number.isFinite(n)||n<=0||n>balance(chosen))return;
 chosen.paid=round(chosen.paid+n);
 payment.close();
 navigate('Invoices',usd(n)+' recorded on '+chosen.id+'. '+usd(balance(chosen))+' remaining.');
};
$('#mobile-tab').onchange=e=>navigate(e.target.value);
period.onchange=render;
$('#reset').onclick=()=>{init();$('#announce').textContent='Sample workspace reset.'};
bell.onclick=()=>showAlerts(alerts.hidden);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!alerts.hidden){showAlerts(false);bell.focus()}});
init();
})();
