(function(){var d=document,q=function(s){return Array.prototype.slice.call(d.querySelectorAll(s))};

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});q('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
if(location.hash==='#shot'){q('.rv').forEach(function(e){e.classList.add('in')});q('img[loading]').forEach(function(i){i.loading='eager'})}
var pb=d.getElementById('pb'),t=0;addEventListener('scroll',function(){if(t)return;t=requestAnimationFrame(function(){t=0;var mx=d.documentElement.scrollHeight-innerHeight;pb.style.transform='scaleX('+(mx>0?scrollY/mx:0)+')'})},{passive:true});
var nv=d.getElementById('nv');d.getElementById('mb').onclick=function(){nv.classList.toggle('open')};nv.onclick=function(){nv.classList.remove('open')};
var ar=false,btn=d.getElementById('lang'),els=q('[data-ar]');els.forEach(function(el){el.setAttribute('data-en',el.innerHTML)});
function setL(a){ar=a;d.documentElement.lang=a?'ar':'en';d.documentElement.dir=a?'rtl':'ltr';btn.textContent=a?'English':'عربي';els.forEach(function(el){el.innerHTML=el.getAttribute(a?'data-ar':'data-en')});try{localStorage.setItem('lang',a?'ar':'en')}catch(e){}}
btn.onclick=function(){setL(!ar)};var sv;try{sv=localStorage.getItem('lang')}catch(e){}
if(sv?sv==='ar':(navigator.language||'').slice(0,2)==='ar')setL(true)})();

(function(){var d=document,b=d.getElementById('theme');b.onclick=function(){var t=d.documentElement.dataset.theme==='dark'?'light':'dark';d.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
Array.prototype.slice.call(d.querySelectorAll('.card')).forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})})})();
