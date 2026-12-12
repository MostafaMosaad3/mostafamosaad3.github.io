(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// progress bar + nav shadow
const bar=document.createElement('div');bar.className='progress';document.body.prepend(bar);
const nav=document.querySelector('nav');
const onScroll=()=>{const h=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;if(nav)nav.classList.toggle('scrolled',scrollY>10)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
// spotlight cards (glow follows the pointer)
document.querySelectorAll('.card').forEach(c=>{const s=document.createElement('span');s.className='spot';c.appendChild(s);
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')})});
if(reduce)return;
// scroll reveal with stagger
const groups=['.sh','.hl>.card','.cases>.case','.weeks>div','.vids>.vid','.sk>div','.contact','.content>div:first-child','.two>.card'];
document.querySelectorAll(groups.join(',')).forEach(el=>{
 if(el.closest('.hero'))return;el.classList.add('rv');
 const i=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(i,6)*0.07+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// count-up numbers
const count=el=>{const node=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.textContent));if(!node)return;
 const txt=node.textContent,m=txt.match(/[\d,]+/);if(!m)return;const end=+m[0].replace(/,/g,'');if(end<3)return;
 const t0=performance.now(),dur=1200;
 const step=t=>{const p=Math.min((t-t0)/dur,1),v=Math.round(end*(1-Math.pow(1-p,3)));
  node.textContent=txt.replace(m[0],m[0].includes(',')?v.toLocaleString('en-US'):String(v));if(p<1)requestAnimationFrame(step)};
 requestAnimationFrame(step)};
const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){count(e.target);co.unobserve(e.target)}}),{threshold:.6});
document.querySelectorAll('.hl .num').forEach(el=>co.observe(el));
// gentle 3D tilt on the architecture card
const a=document.querySelector('.arch');
if(a&&matchMedia('(pointer:fine)').matches){
 a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  a.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});
 a.addEventListener('pointerleave',()=>a.style.transform='')}
// case-study TOC highlight
const toc=[...document.querySelectorAll('.toc a')];
if(toc.length){const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)toc.forEach(l=>l.classList.toggle('act',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});
 document.querySelectorAll('article section[id]').forEach(s=>so.observe(s))}
})();
