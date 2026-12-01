const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('#menu');toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));toggle.setAttribute('aria-label',open?'Open navigation':'Close navigation');nav.classList.toggle('open',!open)});nav.addEventListener('click',event=>{if(event.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation')}});document.querySelector('#whatsapp').addEventListener('click',()=>{document.querySelector('#whatsapp-note').hidden=false});document.querySelector('#year').textContent=new Date().getFullYear();

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const heroVisual = document.querySelector('.hero-visual');
const heroKicker = document.querySelector('#hero-visual-kicker');
const heroTitle = document.querySelector('#hero-visual-title');
const heroLink = document.querySelector('#hero-visual-link');
const caption = heroVisual.querySelector('.visual-label');
const tabs = [...document.querySelectorAll('.solution-tab')];
const solutions = {
  lubricants: {
    kicker: 'LUBRICANTS FOR EVERY JOURNEY',
    title: ['Performance that', 'keeps Nepal moving.'],
    action: 'Explore lubricants',
    href: '#mobil'
  },
  energy: {
    kicker: 'ENERGY FOR EVERYDAY LIFE',
    title: ['Reliable energy.', 'Ready when it matters.'],
    action: 'Explore energy solutions',
    href: '#eastman'
  }
};

function selectSolution(mode) {
  if (heroVisual.dataset.mode === mode) return;
  const item = solutions[mode];
  heroVisual.dataset.mode = mode;
  heroKicker.textContent = item.kicker;
  heroTitle.replaceChildren(item.title[0], document.createElement('br'), item.title[1]);
  heroLink.firstChild.textContent = item.action + ' ';
  heroLink.href = item.href;
  tabs.forEach(tab => {
    const selected = tab.dataset.solution === mode;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
  if (!reducedMotion.matches && caption.animate) {
    caption.getAnimations().forEach(animation => animation.cancel());
    caption.animate([{ opacity: .45, transform: 'translateY(9px)' }, { opacity: 1, transform: 'none' }],
      { duration: 390, easing: 'cubic-bezier(.22,1,.36,1)' });
  }
}
tabs.forEach(tab => tab.addEventListener('click', () => selectSolution(tab.dataset.solution)));

// Horizontal gestures select a scene. Vertical gestures belong to page scrolling.
let gesture = null;
heroVisual.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest('a')) return;
  gesture = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
  heroVisual.setPointerCapture(event.pointerId);
});
heroVisual.addEventListener('lostpointercapture', () => { gesture = null; });
heroVisual.addEventListener('pointerup', event => {
  if (!gesture || event.pointerId !== gesture.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = null;
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    selectSolution(dx < 0 ? 'energy' : 'lubricants');
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    toggle.click();
    toggle.focus();
  }
});

const progress=document.querySelector('.reading-progress span');let ticking=false;function updateProgress(){const height=document.documentElement.scrollHeight-window.innerHeight;progress.style.transform=`scaleX(${height>0?Math.max(0,Math.min(1,window.scrollY/height)):0})`;document.querySelector('.header').classList.toggle('is-scrolled',window.scrollY>12);ticking=false}window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateProgress);ticking=true}},{passive:true});updateProgress();
const sections=[...document.querySelectorAll('main section[id]')];const navLinks=[...document.querySelectorAll('#menu a[href^="#"]:not(.nav-cta)')];if('IntersectionObserver' in window){const sectionObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){let id=entry.target.id;if(id==='expertise')id='about';if(['mobil','ipol','eastman','volta'].includes(id))id='products';if(id==='partnership'||id==='contact'){navLinks.forEach(link=>{const h=link.getAttribute('href');link.classList.toggle('active',h==='#contact'||h==='#partnership')});}else{navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+id))}}}}},{rootMargin:'-20% 0px -65% 0px',threshold:0});sections.forEach(section=>sectionObserver.observe(section))}

// Entrances and once-only reveals never hide content if scripting is unavailable.
if(!reducedMotion.matches){
  document.documentElement.classList.add('motion-entrance');
  const revealGroups=[
    '.about > div:first-child > .eyebrow','.about > div:first-child > h2','.about-copy > p','.milestones > div',
    '.section-heading .eyebrow','.section-heading h2','.section-heading > p','.bento-card','.brand-grid > a',
    '.product','.partnership .eyebrow','.partnership h2','.partnership p:not(.eyebrow)','.partnership .button',
    '.contact-grid .eyebrow','.contact-grid h2',
    '.contact-grid > div > p:not(.eyebrow)','.contact-card > div','.footer-grid > div','.footer-bottom'
  ];
  if('IntersectionObserver' in window && Element.prototype.animate){
    const targets=[...new Set(revealGroups.flatMap(selector=>[...document.querySelectorAll(selector)]))];
    const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target;observer.unobserve(el);const siblings=[...el.parentElement.children].filter(child=>targets.includes(child));const index=Math.min(siblings.indexOf(el),3);const mobile=window.matchMedia('(max-width: 600px)').matches;const distance=mobile?14:24;el.animate([{opacity:.3,transform:`translateY(${distance}px)`},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:Math.max(0,index)*(mobile?55:85),easing:'cubic-bezier(.22,1,.36,1)'});});},{threshold:.16});targets.forEach(el=>observer.observe(el));window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
  }
}
// Preserve native details/summary semantics and keyboard behavior while animating expansion.
document.querySelectorAll('.bento-card').forEach(details=>{
  const summary=details.querySelector('summary');let animation=null;
  summary.addEventListener('click',event=>{
    if(reducedMotion.matches||!details.animate)return;
    event.preventDefault();if(animation){animation.cancel();animation=null;details.style.height='';details.style.overflow='';}
    const closing=details.open;const from=details.offsetHeight;if(!closing)details.open=true;
    const to=closing?summary.offsetHeight:details.scrollHeight;details.style.overflow='hidden';
    animation=details.animate([{height:from+'px'},{height:to+'px'}],{duration:300,easing:'cubic-bezier(.22,1,.36,1)'});
    animation.onfinish=()=>{if(closing)details.open=false;details.style.height='';details.style.overflow='';animation=null};
    animation.oncancel=()=>{details.style.height='';details.style.overflow=''};
  });
});
