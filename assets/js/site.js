(() => {
'use strict';
document.documentElement.classList.remove('no-js');document.documentElement.classList.add('js');
const cfg=window.SUA_SITE_CONFIG||{};
const $=sel=>document.querySelector(sel);const $$=sel=>Array.from(document.querySelectorAll(sel));
const current=()=>cfg.lang||document.documentElement.lang||'it';
const text=(key)=>((cfg.langData||{})[current()]||{})[key]||key;
const year=$('#currentYear');if(year)year.textContent=String(new Date().getFullYear());
// Accessible language switch. ZIP uses genuine, indexable language documents;
// single-file preview translates text without navigation.
const languageButton=$('#languageButton'),languagePopover=$('#languagePopover');
function closeLang(){if(languagePopover)languagePopover.hidden=true;if(languageButton)languageButton.setAttribute('aria-expanded','false');}
if(languageButton&&languagePopover){languageButton.addEventListener('click',e=>{e.stopPropagation();languagePopover.hidden=!languagePopover.hidden;languageButton.setAttribute('aria-expanded',String(!languagePopover.hidden));});document.addEventListener('click',e=>{if(!e.target.closest('.language'))closeLang();});}
if(cfg.standalone){
  $$('[data-lang]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const code=a.dataset.lang;const d=cfg.langData&&cfg.langData[code];if(!d)return;cfg.lang=code;document.documentElement.lang=code;document.documentElement.dir=code==='ar'?'rtl':'ltr';
    $$('[data-i18n]').forEach(el=>{const val=d[el.dataset.i18n];if(typeof val==='string')el.textContent=val;});
    $$('[data-i18n-alt]').forEach(el=>{if(d[el.dataset.i18nAlt])el.setAttribute('alt',d[el.dataset.i18nAlt]);});
    document.title=d.title;const meta=$('meta[name="description"]');if(meta)meta.content=d.meta;
    if(languageButton){languageButton.innerHTML='<span class="globe" aria-hidden="true">◎</span> '+code.toUpperCase()+' <span class="angle">⌄</span>';languageButton.setAttribute('aria-label',d.lang_label);}
    $$('[data-lang]').forEach(link=>link.classList.toggle('active',link.dataset.lang===code));
    $('#contactName')?.setAttribute('placeholder',d.form_name_ph);$('#contactNote')?.setAttribute('placeholder',d.form_note_ph);
    if($('#formError'))$('#formError').textContent=d.form_error;
    window.scrollTo({top:0,behavior:'smooth'});closeLang();
  }));
}
const menuToggle=$('#menuToggle'),mobileNav=$('#mobileNav');
function setMobile(isOpen){if(!menuToggle||!mobileNav)return;mobileNav.hidden=!isOpen;menuToggle.setAttribute('aria-expanded',String(isOpen));menuToggle.setAttribute('aria-label',isOpen?text('nav_close'):text('nav_open'));}
if(menuToggle){menuToggle.addEventListener('click',()=>setMobile(mobileNav.hidden));$$('#mobileNav a').forEach(a=>a.addEventListener('click',()=>setMobile(false)));}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLang();setMobile(false);closeModal('#videoModal');closeModal('#imageModal');}});
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const ob=new IntersectionObserver(entries=>{entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in-view');ob.unobserve(en.target);}})},{threshold:.08,rootMargin:'0px 0px 30px 0px'});$$('.reveal').forEach(el=>ob.observe(el));}else{$$('.reveal').forEach(el=>el.classList.add('in-view'));}
const track=$('#awardsTrack');$$('[data-slide]').forEach(b=>b.addEventListener('click',()=>{if(!track)return;const card=track.querySelector('.award-card');const dir=Number(b.dataset.slide);const offset=(card?card.getBoundingClientRect().width:280)+18;track.scrollBy({left:offset*dir*(document.dir==='rtl'?-1:1),behavior:'smooth'});}));
let prevFocus=null;const openModal=(sel)=>{const modal=$(sel);if(!modal)return;prevFocus=document.activeElement;modal.hidden=false;document.body.classList.add('modal-open');modal.querySelector('button')?.focus();};
function closeModal(sel){const modal=$(sel);if(!modal||modal.hidden)return;modal.hidden=true;document.body.classList.remove('modal-open');if(sel==='#videoModal'){$('#videoHolder').replaceChildren();}if(prevFocus&&typeof prevFocus.focus==='function')prevFocus.focus();}
$('#videoOpen')?.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/sxVG4PwMKeY?autoplay=1&rel=0';iframe.title='Sua Maestà — Il ristorante, la pizza e la filetteria';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.setAttribute('allowfullscreen','');$('#videoHolder').replaceChildren(iframe);openModal('#videoModal');});
$('#videoClose')?.addEventListener('click',()=>closeModal('#videoModal'));
$('#videoModal')?.addEventListener('click',e=>{if(e.target.id==='videoModal')closeModal('#videoModal');});
$$('[data-lightbox]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const img=a.querySelector('img');if(!img)return;const target=$('#imageBig');target.src=img.dataset.large||a.href;target.alt=img.alt||'Sua Maestà photo';openModal('#imageModal');}));
$('#imageClose')?.addEventListener('click',()=>closeModal('#imageModal'));
$('#imageModal')?.addEventListener('click',e=>{if(e.target.id==='imageModal')closeModal('#imageModal');});
// No storage and no network request until user explicitly opens WhatsApp.
$('#waForm')?.addEventListener('submit',e=>{
 e.preventDefault();const name=$('#contactName').value.trim(),note=$('#contactNote').value.trim(),consent=$('#privacyCheck').checked;
 const err=$('#formError');
 if(!name||!note||!consent){if(err){err.hidden=false;err.textContent=text('form_error');}(!name?$('#contactName'):!note?$('#contactNote'):$('#privacyCheck')).focus();return;}
 if(err)err.hidden=true;
 if(!$('#contactEmail').reportValidity())return;
 const email=$('#contactEmail').value.trim(),dt=$('#contactDate').value,tm=$('#contactTime').value;
 // Use simple labels to keep the pre-composed message readable in any language.
 const lines=['Sua Maestà — WhatsApp','',text('form_name')+': '+name];
 if(email)lines.push('Email: '+email);
 if(dt)lines.push(text('form_date')+': '+dt);
 if(tm)lines.push(text('form_time')+': '+tm);
 lines.push(text('form_note')+': '+note);
 const link='https://wa.me/390669347396?text='+encodeURIComponent(lines.join('\n'));
 // Direct user-triggered navigation, so mobile apps can intercept the wa.me URL.
 window.location.assign(link);
});
// Menu still works with JavaScript disabled, while sticky nav remains accessible.
})();
