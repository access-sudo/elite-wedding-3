const menu=document.querySelector('.menu');menu?.addEventListener('click',()=>document.querySelector('.links').classList.toggle('open'));const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');ob.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>ob.observe(el));// Hero Banner Image Slider
(function(){
  const slider=document.querySelector('#heroSlider');
  if(!slider||slider.style.display==='none'||slider.getAttribute('aria-hidden')==='true')return;
  const slides=slider.querySelectorAll('.hero-slide');
  const dots=slider.querySelectorAll('.slider-dot');
  const prevBtn=slider.querySelector('.slider-arrow.prev');
  const nextBtn=slider.querySelector('.slider-arrow.next');
  if(!slides.length)return;
  let current=Array.from(slides).findIndex(s=>s.classList.contains('active'));
  if(current===-1)current=0;
  let timer=null;
  const INTERVAL=3500;

  function showSlide(index){
    current=(index+slides.length)%slides.length;
    slides.forEach((s,i)=>{
      const active=i===current;
      s.classList.toggle('active',active);
      s.setAttribute('aria-hidden',!active);
    });
    dots.forEach((d,i)=>{
      const active=i===current;
      d.classList.toggle('active',active);
      d.setAttribute('aria-selected',active);
    });
  }

  function startAuto(){
    stopAuto();
    timer=setInterval(()=>{showSlide(current+1);},INTERVAL);
  }

  function stopAuto(){
    if(timer){clearInterval(timer);timer=null;}
  }

  prevBtn?.addEventListener('click',()=>{showSlide(current-1);startAuto();});
  nextBtn?.addEventListener('click',()=>{showSlide(current+1);startAuto();});

  dots.forEach((dot,i)=>{
    dot.addEventListener('click',()=>{showSlide(i);startAuto();});
  });

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){stopAuto();}else{startAuto();}
  });

  let touchStartX=0;
  let touchEndX=0;
  slider.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].screenX;},{passive:true});
  slider.addEventListener('touchend',e=>{
    touchEndX=e.changedTouches[0].screenX;
    const diff=touchEndX-touchStartX;
    if(Math.abs(diff)>40){
      if(diff<0){showSlide(current+1);}else{showSlide(current-1);}
      startAuto();
    }
  },{passive:true});

  startAuto();
})();function submitLead(e){e.preventDefault();let f=e.target,d=new FormData(f);let lines=['New Elite Weddings Enquiry',...Array.from(d.entries()).map(([k,v])=>`${k}: ${v}`)];let msg=encodeURIComponent(lines.join('\n'));let url='https://wa.me/918979406406?text='+msg;document.querySelector('#formNotice').textContent='Your enquiry is ready in WhatsApp. Please press Send there to complete it.';window.open(url,'_blank','noopener');}document.querySelectorAll('form.lead').forEach(f=>f.addEventListener('submit',submitLead));const hotelGrid=document.querySelector('#hotelGrid');if(hotelGrid){let data=JSON.parse(document.querySelector('#hotelData').textContent);let cities=['All',...Object.keys(data)];let box=document.querySelector('#hotelFilters');cities.forEach(city=>{let b=document.createElement('button');b.className='filter'+(city==='All'?' active':'');b.textContent=city;b.onclick=()=>{box.querySelectorAll('button').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(city)};box.appendChild(b)});function render(city){hotelGrid.innerHTML='';Object.entries(data).forEach(([loc,names])=>{if(city!=='All'&&loc!==city)return;names.forEach(name=>{let c=document.createElement('div');c.className='hotel';let h=document.createElement('h3');h.textContent=name;let p=document.createElement('p');p.textContent=loc+' · Wedding venue enquiry';let a=document.createElement('a');a.className='textlink';a.href='https://wa.me/918979406406?text='+encodeURIComponent('Hello Elite Weddings, I would like wedding planning information for '+name+' in '+loc);a.target='_blank';a.textContent='Enquire about this venue →';c.append(h,p,a);hotelGrid.appendChild(c)})})}render('All')}

const qf=document.querySelector('#quickLead');qf?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(qf);const message='Hello Elite Weddings, I would like to enquire about wedding planning.\n'+[...data].map(([k,v])=>k+': '+v).join('\n');window.open('https://wa.me/918979406406?text='+encodeURIComponent(message),'_blank','noopener');});

// Deep-link to a selected destination in the hotel directory
window.addEventListener('load',()=>{const params=new URLSearchParams(location.search);const city=params.get('city');if(!city)return;const buttons=[...document.querySelectorAll('#hotelFilters button')];const match=buttons.find(b=>b.textContent.trim().toLowerCase()===city.toLowerCase());if(match){match.click();document.querySelector('#hotelFilters')?.scrollIntoView({behavior:'smooth',block:'start'});}});

// Instant search across the city-filtered wedding venue list.
const venueSearch=document.querySelector('#hotelSearch');
function filterVisibleHotels(){const term=(venueSearch?.value||'').toLowerCase().trim();let count=0;document.querySelectorAll('#hotelGrid .hotel').forEach(card=>{const show=card.textContent.toLowerCase().includes(term);card.style.display=show?'':'none';if(show)count++});const counter=document.querySelector('#hotelCounter');if(counter)counter.textContent=count+' wedding venue entries shown';}
venueSearch?.addEventListener('input',filterVisibleHotels);
const hotelObserver=document.querySelector('#hotelGrid');if(hotelObserver)new MutationObserver(filterVisibleHotels).observe(hotelObserver,{childList:true});
// Preselect wedding destination on enquiry page from a city card.
const destParam=new URLSearchParams(location.search).get('destination');if(destParam){document.querySelectorAll('select').forEach(sel=>{const opt=[...sel.options].find(o=>o.textContent.trim().toLowerCase()===destParam.toLowerCase());if(opt)sel.value=opt.value;});}

(function(){var rows=document.querySelectorAll('.sk-row,.hh-art');if(!rows.length)return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('sk-in');io.unobserve(e.target)}})},{threshold:.25});rows.forEach(function(r){io.observe(r)});document.querySelectorAll('.sk-toggle button').forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.mode==='colour';document.querySelector('.sk-list').classList.toggle('sk-colour',c);document.querySelectorAll('.sk-toggle button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})})})})();
(function(){var sec=document.querySelector('.rv-section');if(!sec)return;var box=sec.querySelector('.rv-slides'),nav=sec.querySelector('.rv-nav'),i=0,t;
function items(){return{sl:box.querySelectorAll('.rv-slide'),bt:nav.querySelectorAll('button')}}
function go(n){var e=items();i=n;e.sl.forEach(function(s,k){s.classList.toggle('on',k===n)});e.bt.forEach(function(b,k){b.classList.toggle('on',k===n)})}
function auto(){clearInterval(t);t=setInterval(function(){go((i+1)%items().sl.length)},9000)}
function bind(){items().bt.forEach(function(b,k){b.addEventListener('click',function(){go(k);auto()})})}
function esc(x){var d=document.createElement('div');d.textContent=x;return d.innerHTML}
bind();auto();
var key=sec.dataset.gKey,pid=sec.dataset.gPlace;if(!key||!pid)return;
fetch('https://places.googleapis.com/v1/places/'+encodeURIComponent(pid)+'?fields=rating,userRatingCount,reviews&key='+encodeURIComponent(key)).then(function(r){return r.json()}).then(function(d){
var rv=(d.reviews||[]).filter(function(r){return r.rating>=4&&r.text&&r.text.text});if(!rv.length)return;
box.innerHTML=rv.map(function(r,k){return '<figure class="rv-slide'+(k?'':' on')+'"><blockquote>'+esc(r.text.text.length>320?r.text.text.slice(0,317)+'…':r.text.text)+'</blockquote><figcaption><i></i><div><b>'+esc(r.authorAttribution.displayName)+'</b><small>'+'★'.repeat(r.rating)+' · '+esc(r.relativePublishTimeDescription||'Google review')+'</small></div></figcaption></figure>'}).join('');
nav.innerHTML=rv.map(function(r,k){return '<button type="button" class="'+(k?'':'on')+'" aria-label="Review '+(k+1)+'">0'+(k+1)+'</button>'}).join('');
var rt=sec.querySelector('.rv-rate b');if(rt&&d.rating)rt.textContent=d.rating.toFixed(1)+' · '+d.userRatingCount+' Google reviews';
bind();go(0);auto()}).catch(function(){})})();
(function(){var t=document.querySelector('#enq-message'),c=document.querySelector('.eq-count');if(t&&c)t.addEventListener('input',function(){c.textContent=t.value.length+' / 500'})})();
(function(){var p=document.querySelector('.process');if(!p)return;p.classList.add('dd-ready');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){p.classList.add('dd-in');io.disconnect()}})},{threshold:.3});io.observe(p)})();

/* ---- SEO page link strip: seamless sliding rows, injected above the footer on every page ---- */
(function(){
  var SLUGS=['wedding-planners-in-delhi','wedding-companies-in-delhi','wedding-planners-in-agra','wedding-planning-company-in-agra','best-wedding-planners-in-agra','destination-wedding-planners-in-delhi','destination-wedding-planners-in-agra','destination-wedding-planners-in-india','destination-wedding-planner','luxury-wedding-planners-in-delhi','luxury-wedding-planners-in-agra','luxury-wedding-planners-in-india','best-wedding-planners-in-delhi','best-wedding-planners-in-india','best-wedding-planning-company-in-delhi','best-wedding-planning-company-in-agra','top-wedding-planners-in-delhi','top-wedding-planners-in-agra','top-wedding-planners-in-india','professional-wedding-planners-in-delhi','professional-wedding-planners-in-agra','wedding-planning-company-in-delhi','wedding-companies-in-agra','wedding-organisers-in-delhi','wedding-organisers-in-agra','wedding-planners-in-india','wedding-planning-companies-in-india','wedding-management-companies-in-india','wedding-event-company','wedding-services-near-me'];
  function label(s){return s.split('-').map(function(w){return w==='in'?w:w.charAt(0).toUpperCase()+w.slice(1)}).join(' ')}
  function base(){var d=location.pathname.replace(/[^/]*$/,'');return d.replace(/(?:seo%20pages|seo pages|blog|services)\/$/i,'')}
  var ROOT_SLUGS={'wedding-planners-in-agra':1,'best-wedding-planners-in-agra':1,'wedding-planning-company-in-agra':1};
  function card(slug,b){var a=document.createElement('a');a.className='seo-card';a.href=b+(ROOT_SLUGS[slug]?'':'Seo%20Pages/')+slug+'.html';a.textContent=label(slug);return a}
  function build(){
    var b=base(),sec=document.createElement('section');
    sec.className='seo-strip';sec.setAttribute('aria-label','Popular wedding planning searches');
    sec.innerHTML='<div class="wrap seo-strip-head"><span class="eyebrow">Explore</span><h2>Popular Wedding Planning Searches</h2></div><div class="seo-row"><div class="seo-track"></div></div><div class="seo-row rev"><div class="seo-track"></div></div>';
    var tracks=sec.querySelectorAll('.seo-track'),half=Math.ceil(SLUGS.length/2);
    SLUGS.forEach(function(s,i){tracks[i<half?0:1].appendChild(card(s,b))});
    return sec
  }
  function loop(row){
    var t=row.querySelector('.seo-track');
    if(!t||row.classList.contains('seo-dup'))return;
    var kids=[].slice.call(t.children);
    if(!kids.length)return;
    kids.forEach(function(n){var c=n.cloneNode(true);c.setAttribute('aria-hidden','true');c.setAttribute('tabindex','-1');t.appendChild(c)});
    row.classList.add('seo-dup')
  }
  function init(){
    var strip=document.querySelector('.seo-strip');
    if(!strip){
      var ft=document.querySelector('footer.foot');
      if(!ft)return;
      strip=build();
      ft.parentNode.insertBefore(strip,ft)
    }
    [].forEach.call(strip.querySelectorAll('.seo-row'),loop)
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()
})();
