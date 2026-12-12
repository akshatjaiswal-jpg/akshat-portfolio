const glow=document.querySelector('.cursor-glow');
window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'});
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>{const nav=document.querySelector('.nav nav');const open=nav.style.display==='flex';nav.style.display=open?'none':'flex';nav.style.flexDirection='column';nav.style.position='absolute';nav.style.top='65px';nav.style.right='5vw';nav.style.padding='22px';nav.style.background='#f1f0eb';nav.style.border='1px solid #ddd';nav.style.alignItems='flex-start';nav.style.gap='18px'});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const nav=document.querySelector('.nav nav');if(innerWidth<=700)nav.style.display='none'}));
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.project,.service,.section-head,.about h2').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(24px)';el.style.transition='opacity .7s ease,transform .7s ease';reveal.observe(el)});
const style=document.createElement('style');style.textContent='.visible{opacity:1!important;transform:translateY(0)!important}';document.head.append(style);