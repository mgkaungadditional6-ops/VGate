document.addEventListener('DOMContentLoaded',()=>{
const cursor=document.getElementById('cursor');
if(cursor){
const dot=cursor.querySelector('.cursor-dot');
const ring=cursor.querySelector('.cursor-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function anim(){rx+=(mx-rx)*.15;ry+=(my-ry)*.15;dot.style.left=mx+'px';dot.style.top=my+'px';ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(anim)})();
document.querySelectorAll('a,button').forEach(el=>{
el.addEventListener('mouseenter',()=>{ring.style.width='54px';ring.style.height='54px';ring.style.opacity='.4'});
el.addEventListener('mouseleave',()=>{ring.style.width='36px';ring.style.height='36px';ring.style.opacity='1'});
});
}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.fade-up').forEach(el=>io.observe(el));
const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
let cur='';
sections.forEach(s=>{if(window.scrollY>=s.offsetTop-100)cur=s.id});
navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur));
});
document.querySelectorAll('a[href^="#"]').forEach(a=>{
a.addEventListener('click',e=>{
const t=document.querySelector(a.getAttribute('href'));
if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}
});
});
const form=document.getElementById('contactForm');
if(form)form.addEventListener('submit',e=>{
e.preventDefault();
const btn=form.querySelector('button[type="submit"]');
btn.textContent='Sent ✓';btn.style.opacity='.7';
setTimeout(()=>{btn.textContent='Send Message →';btn.style.opacity='1'},3000);
});
});
