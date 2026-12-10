export function escapeHtml(text){return String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
export const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
export function icons(){
 if(window.lucide?.createIcons){window.lucide.createIcons();return}
 const p={
 'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
 'search':'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.4-4.4"/>',
 'moon':'<path d="M20.985 12.486A9 9 0 0 1 11.514 3.015a9 9 0 1 0 9.47 9.47"/>',
 'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
 'menu':'<path d="M4 7h16M4 12h16M4 17h16"/>',
 'x':'<path d="M18 6 6 18M6 6l12 12"/>',
 'graduation-cap':'<path d="m2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5M22 10v6"/>',
 'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m16 0v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/><circle cx="9" cy="7" r="4"/>',
 'users-round':'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m1-17a4 4 0 0 1 0 8m4 9v-2a5 5 0 0 0-3-4.58"/>',
 'monitor-play':'<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M8 22h8m-4-4v4m-2-14 5 3-5 3z"/>',
 'book-open':'<path d="M12 7c-3-2-7-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V6c-3-1-7-1-10 1Zm0 0v14"/>',
 'book-open-text':'<path d="M12 7c-3-2-7-2-10-1v14c4-1 8-1 10 1 2-2 6-2 10-1V6c-3-1-7-1-10 1Zm0 0v14M5 10h4m-4 4h4m6-4h4m-4 4h4"/>',
 'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01"/>',
 'layers':'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
 'images':'<rect x="3" y="3" width="15" height="15" rx="2"/><path d="m3 14 4-4 4 4 2-2 5 5M8 7h.01M8 21h12a1 1 0 0 0 1-1V8"/>',
 'bell-ring':'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10M10 22h4M2 5l2-2m18 2-2-2"/>',
 'box':'<path d="m12 2 9 5-9 5-9-5 9-5Zm-9 5v10l9 5 9-5V7M12 12v10"/>',
 'gamepad-2':'<path d="M6 12h4m-2-2v4m7-2h.01M18 10h.01M5 7h14a4 4 0 0 1 4 4v6a3 3 0 0 1-5 2l-3-2H9l-3 2a3 3 0 0 1-5-2v-6a4 4 0 0 1 4-4Z"/>',
 'palette':'<circle cx="12" cy="12" r="9"/><path d="M12 21a3 3 0 0 0 3-3c0-2-2-2-2-4s2-2 4-2h3M7 10h.01M11 7h.01M16 8h.01"/>',
 'clapperboard':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="m3 10 18-4M7 5l3 4m3-4 3 4"/>',
 'pen-tool':'<path d="m12 3 3 3-3 3-3-3 3-3Zm-3 3L4 17l-1 4 4-1L18 10M16 3l5 5-3 3-5-5"/>',
 'clipboard-list':'<rect x="5" y="5" width="14" height="17" rx="2"/><path d="M9 5V3h6v2M9 11h6m-6 4h6"/>',
 'building-2':'<rect x="3" y="2" width="14" height="20" rx="2"/><path d="M17 9h4v13H3M7 6h2m4 0h1M7 10h2m4 0h1M7 14h2m4 0h1M8 22v-4h4v4"/>',
 'bell':'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 10h18c0-2-3-3-3-10M10 22h4"/>',
 'globe':'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c-6 6-6 14 0 20m0-20c6 6 6 14 0 20"/>',
 'monitor':'<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M8 22h8m-4-4v4"/>'
 };
 document.querySelectorAll('i[data-lucide]').forEach(e=>{const n=e.getAttribute('data-lucide');const path=p[n]||'<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>';const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','2');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.innerHTML=path;e.replaceWith(svg)})
}
export function toast(message){const target=document.getElementById('toast');if(!target)return;target.textContent=message;target.classList.add('visible');clearTimeout(toast._timer);toast._timer=setTimeout(()=>target.classList.remove('visible'),3500)}
export async function loadJSON(name){const response=await fetch('assets/data/'+name+'.json');if(!response.ok)throw Error(`${name}: HTTP ${response.status}`);return await response.json()}
export function pageHeading(title,subtitle){return `<section class="page-heading"><div class="shell"><span class="eyebrow">MCT / DIU — STUDENT PROJECT</span><h1>${title}</h1><p>${subtitle}</p></div></section>`}
export function setupTheme(){const b=document.getElementById('theme-toggle');let mode='light';try{mode=localStorage.getItem('mct-theme')||'light'}catch{}document.body.classList.toggle('dark',mode==='dark');const sync=()=>{b.innerHTML=document.body.classList.contains('dark')?'<i data-lucide="sun"></i>':'<i data-lucide="moon"></i>';b.setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to light theme':'Switch to dark theme');icons()};b.addEventListener('click',()=>{document.body.classList.toggle('dark');try{localStorage.setItem('mct-theme',document.body.classList.contains('dark')?'dark':'light')}catch{}sync()});sync()}
export function setupMobileNav(){const t=document.getElementById('mobile-toggle'),n=document.getElementById('mobile-nav');const close=()=>{n.hidden=true;t.setAttribute('aria-expanded','false');t.setAttribute('aria-label','Open menu');t.innerHTML='<i data-lucide="menu"></i>';icons()};t.addEventListener('click',(e)=>{e.stopPropagation();const open=n.hidden;n.hidden=!open;t.setAttribute('aria-expanded',String(open));t.setAttribute('aria-label',open?'Close menu':'Open menu');t.innerHTML=`<i data-lucide="${open?'x':'menu'}"></i>`;icons()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!n.hidden){close();t.focus()}});document.addEventListener('click',e=>{if(!n.hidden&&!n.contains(e.target)&&!t.contains(e.target))close()});window.addEventListener('resize',()=>{if(window.innerWidth>900&&!n.hidden)close()})}
const siteIndex=[['Homepage','index.html','Overview creative technology'],['About the department','about.html','Vision mission department leadership'],['Academic programmes','academics.html','BSc credits semester admission'],['Course Explorer','courses.html','Course code curriculum graphic design animation'],['Faculty directory','faculty.html','Teachers department head professors lecturers'],['Labs and facilities','labs.html','Animation studio game AR VR innovation film'],['Creative showcase','projects.html','Student projects concept VFX game UI UX'],['Research and innovation','research.html','Creative technology experimental work'],['News and events','news.html','Hackathon industry visit'],['Notice board','notices.html','Examination routines defense course offers'],['Admissions','admissions.html','Eligibility fees application'],['Student resources','resources.html','BLC portal course offers'],['Contact','contact.html','Department location email'],['Sources','sources.html','Attribution official citations']];
export function setupSearch(){const modal=document.getElementById('search-overlay'),trigger=document.getElementById('search-toggle'),close=document.getElementById('search-close'),input=document.getElementById('global-search'),results=document.getElementById('search-results');let previousFocus;const hide=()=>{modal.hidden=true;document.body.style.removeProperty('overflow');(previousFocus||trigger).focus()};const show=()=>{previousFocus=document.activeElement;modal.hidden=false;document.body.style.overflow='hidden';input.value='';paint();input.focus()};function paint(){const v=input.value.toLowerCase().trim();const matches=siteIndex.filter(x=>x.join(' ').toLowerCase().includes(v));results.innerHTML=matches.map(x=>`<a class="search-result" href="${x[1]}"><strong>${escapeHtml(x[0])}</strong><span>${escapeHtml(x[2])}</span></a>`).join('')||'<p>No matching pages. Try another word.</p>'}trigger.addEventListener('click',show);close.addEventListener('click',hide);input.addEventListener('input',paint);modal.addEventListener('click',e=>{if(e.target===modal)hide()});modal.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.key==='Tab'){const focusables=[...modal.querySelectorAll('a[href],button,input')].filter(x=>!x.disabled);const first=focusables[0],last=focusables.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}})}

export function setupImageFallbacks(){
 document.addEventListener('error',event=>{
  const img=event.target;
  if(!(img instanceof HTMLImageElement) || img.dataset.fallbackUsed==='1')return;
  if(img.closest('.faculty-portrait'))return; // use accurate portrait initials instead
  img.dataset.fallbackUsed='1';
  const alt=(img.alt||'').toLowerCase();
  if(alt.includes('game')||alt.includes('vr')) img.src='assets/images/lab-vr.svg';
  else if(alt.includes('animation')||alt.includes('3d')) img.src='assets/images/lab-model.svg';
  else if(alt.includes('film')||alt.includes('media')) img.src='assets/images/lab-film.svg';
  else if(alt.includes('visual')||alt.includes('design')||alt.includes('communication')) img.src='assets/images/lab-design.svg';
  else if(alt.includes('campus')||alt.includes('university')) img.src='assets/images/hero-art.svg';
  else img.src='assets/images/lab-design.svg';
 },true)
}