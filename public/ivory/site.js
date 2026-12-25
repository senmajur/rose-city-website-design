(() => {
const el=id=>document.getElementById(id);const categories=['Pet supplies','Vitamins & supplements','Cosmetics & skincare','Fragrances','Grocery','Household goods','Electronics','Tools','OTC healthcare']


const modal=el('modal')
function openPanel(html){el('content').innerHTML=html;modal.showModal();modal.scrollTop=0}
el('close').onclick=()=>modal.close()
function inquiry(i){if(modal.open)modal.close();el('category').selectedIndex=i+1;el('reason').selectedIndex=0;el('reason').onchange();el('intro').scrollIntoView({block:'center'});el('brand').focus({preventScroll:true})}
categories.forEach((name,i)=>{document.querySelector('[data-cat="'+i+'"]').onclick=()=>inquiry(i);el('category').add(new Option(name))})

el('menu').onclick=()=>el('menu').setAttribute('aria-expanded',el('links').classList.toggle('open'))
el('links').onclick=()=>{el('links').classList.remove('open');el('menu').setAttribute('aria-expanded','false')}
el('reason').onchange=()=>el('note').placeholder=el('reason').selectedIndex===4?'Event, booth number and preferred meeting times':'Tell us about your products and account requirements.'
function draft(){let subject=[el('reason').value,el('category').value,el('brand').value.trim()].filter(Boolean).join(' | ');return [subject,'Hello Rose City buying team,\n\n'+subject+'\n\n'+el('note').value.trim()]}
el('intro').onsubmit=e=>{e.preventDefault();let [s,b]=draft();el('feedback').textContent='Finish and send in your email app. If it did not open, copy your message and email us directly.';location.href='mailto:info@rosecitydistributiongroup.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b)}
el('copy').onclick=async()=>{let message=draft()[1];try{await navigator.clipboard.writeText(message);el('feedback').textContent='Message copied. Send it to info@rosecitydistributiongroup.com.'}catch{openPanel('<h2 id=title>Your message</h2><textarea rows=9 id=manual></textarea>');el('manual').style.color='#111';el('manual').value=message;el('manual').select()}}


;

(()=>{
const bar=document.querySelector('header'),sections=[...document.querySelectorAll('main section')],links=[...bar.querySelectorAll('a[href^="#"]')]
let busy=false,active=''
function sync(){
 busy=false
 const y=Math.max(0,scrollY),range=Math.max(1,document.documentElement.scrollHeight-innerHeight)
 const id=y>=range-2?'contact':sections.filter(s=>s.getBoundingClientRect().top<=Math.max(75,Math.min(230,innerHeight*.28))).pop()?.id||'home'
 if(id!==active){active=id;for(const link of links){if(link.hash==='#'+id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}}
 bar.classList.toggle('compact',y>26)
 bar.style.setProperty('--read',Math.min(1,y/range))
}
function schedule(){if(!busy){busy=true;requestAnimationFrame(sync)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('pageshow',schedule);sync()
if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.querySelector('main'))
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const watch=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){watch.unobserve(e.target);if(e.boundingClientRect.top>innerHeight*.55){e.target.classList.add('arriving');e.target.addEventListener('animationend',()=>e.target.classList.remove('arriving'),{once:true})}}},{threshold:0})
document.querySelectorAll('.lead,.tiles article,#categories>div,#warehouse>*,#distribution>*,.principles article,#partners>div,.faq,#contact>*').forEach(n=>watch.observe(n))
}
function closeNav(){el('links').classList.remove('open');el('menu').setAttribute('aria-expanded','false')}
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))closeNav()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&el('links').classList.contains('open')){closeNav();el('menu').focus()}})
})()

;

const hints=['Which products would you like us to review?','Who is your Canadian distributor and how can we reach them?','Tell us about your range, case sizes and Canadian territory requirements.','Which products would you like us to review for online retail?','Event name, booth number and preferred meeting times']
el('reason').onchange=()=>{el('note').placeholder=hints[el('reason').selectedIndex];el('feedback').textContent=''}
el('intro').oninput=()=>el('feedback').textContent=''
document.querySelectorAll('[data-reason]').forEach(b=>b.onclick=()=>{
el('reason').selectedIndex=Number(b.dataset.reason);el('reason').onchange()
el('intro').scrollIntoView({block:'center'})
el('brand').focus({preventScroll:true})
})

})()