const b=document.querySelector('.menu'),n=document.getElementById('nav'),h=document.querySelector('header');
b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
addEventListener('scroll',()=>h.classList.toggle('stuck',scrollY>8),{passive:true});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.head,.card,.step,.more,.split>div,.gal figure,.cta .wrap>*,.strip span,.phero .wrap>*').forEach(el=>{
    const i=[...el.parentNode.children].indexOf(el);
    el.style.animationDelay=Math.min(i,5)*90+'ms';el.classList.add('rv');io.observe(el)});
}
