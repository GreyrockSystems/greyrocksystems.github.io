(function () {

'use strict';
const $=selector=>document.querySelector(selector);
const nav=$('#nav'), menu=$('.mobile-toggle'), product=$('.nav-product'), drop=$('#product-menu');
function showProduct(state) {
  product.setAttribute('aria-expanded', String(state));
  drop.hidden=!state;
}
function showMenu(state) {
  nav.classList.toggle('open',state);
  menu.setAttribute('aria-expanded',String(state));
  if(!state)showProduct(false);
}
product.addEventListener('click',()=>showProduct(drop.hidden));
menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{
 if(!e.target.closest('.menu-wrap')||e.target.closest('a'))showProduct(false);
 if(!e.target.closest('.mast')||e.target.closest('a,[data-contact]'))showMenu(false);
});
document.addEventListener('focusin',e=>{
 if(!e.target.closest('.menu-wrap'))showProduct(false);
 if(!e.target.closest('.mast'))showMenu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(!drop.hidden){showProduct(false);product.focus()}
  else if(nav.classList.contains('open')){showMenu(false);menu.focus()}
 }
});
const contact=$('#contact'),video=$('#video'),player=$('#player');
const films={
 overview:'Restock a supply room',
 imports:'Spot a duplicate invoice',
 invoice:'Turn a job into an invoice'
};
document.querySelectorAll('dialog').forEach(d=>{
 d.querySelector('[data-close]').addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{
  const r=d.getBoundingClientRect();
  if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) d.close();
 });
});
video.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.removeAttribute('poster');player.load()});
document.querySelectorAll('[data-watch]').forEach(b=>b.addEventListener('click',()=>{
 const movie=b.dataset.watch;
 $('#tour-caption').hidden=movie!=='overview';
 $('#video-title').textContent=films[movie];
 const path='assets/'+movie;
 video.classList.toggle('portrait',movie==='invoice');
 player.poster=path+'.webp';
 $('#get-film').href=player.src=path+'.mp4';
 video.showModal();
 player.play().catch(()=>{ /* Leave native controls available when autoplay is restricted. */ });
}));
document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>{
 if(video.open)video.close();
 contact.showModal();
 $('#lead input[name="name"]').focus({preventScroll:true});
}));
$('#copy').onclick=async()=>{
 let ok=false;
 try{await navigator.clipboard.writeText($('.email a').textContent);ok=true}
 catch{
 const range=document.createRange(); range.selectNodeContents($('.email a'));
 const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
 try{ok=document.execCommand('copy')}catch{}
 }
 $('#copy span').textContent=ok?'Copied':'Select & copy';
 setTimeout(()=>{$('#copy span').textContent='Copy email'},2200);
};
$('#lead textarea').addEventListener('input',function(){this.setCustomValidity(this.value.trim()?'':'Please describe a task.')});
})();

(() => {
  const $ = s => document.querySelector(s);
  const {modules, presets} = greyrockCatalog;
  const industry = $('#industry');
  const all = $('#all-modules');
  let last = industry.value;
  const icons = {
    tasks:'tasks', expenses:'wallet', suppliers:'building', inventory:'box',
    orders:'invoice', projects:'folder', contacts:'users', tickets:'mail', employees:'users',
    shifts:'calendar', time:'clock', leave:'calendar', quotes:'edit', contracts:'form',
    assets:'layers', consents:'check', payables:'banknote', sales:'chart'
  };
  function refresh(){
    const preset = presets[industry.value];
    const keys = preset ? preset.modules : Object.keys(modules);
    if(preset) last=industry.value;
    $('#module-type').textContent = preset ? preset.name : 'All modules';
    $('#module-count').textContent = keys.length + (preset?' recommended':' included');
    $('#module-list').innerHTML = keys.map(key=>{
      const module=modules[key];
      return '<div class="mod"><svg class="i" aria-hidden="true"><use href="#gr-icon-'+icons[key]+'"/></svg><div><b>'+module.name+'</b><p>'+module.desc+'</p></div></div>';
    }).join('');
    $('#field-hint').textContent = preset ? 'Suggested custom field • '+preset.field : 'Add fields for your own records.';
    all.textContent = preset ? 'Show all 18 modules' : 'Back to '+presets[last].name;
  }
  industry.addEventListener('change',refresh);
  all.addEventListener('click',()=>{industry.value=industry.value==='all'?last:'all'; refresh()});
  refresh();
})();
