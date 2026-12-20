const navToggle=document.querySelector('.nav-toggle');
const nav=document.querySelector('#site-nav');
navToggle?.addEventListener('click',()=>{const open=navToggle.getAttribute('aria-expanded')!=='true';navToggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open)});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('is-open');navToggle?.setAttribute('aria-expanded','false')}));
const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.work-card')];
filters.forEach(button=>button.addEventListener('click',()=>{const selected=button.dataset.filter;filters.forEach(item=>{const active=item===button;item.classList.toggle('is-active',active);item.setAttribute('aria-pressed',String(active))});cards.forEach(card=>{card.hidden=selected!=='todos'&&card.dataset.category!==selected})}));
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.service-card,.work-card,.process-steps article,.atelier-strip>div').forEach(item=>{item.classList.add('reveal');observer.observe(item)})}
