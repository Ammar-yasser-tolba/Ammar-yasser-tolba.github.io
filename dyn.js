/* Renders content added from the admin page (data/site.json). Safe: only textContent, http(s) links, img/u images. */
(function(){
var d=document,s=d.currentScript,root=s.src.replace(/dyn\.js(\?.*)?$/,'');
var COLORS=[['#4f46e5','#1e1b4b'],['#0ea5e9','#0c2a4d'],['#10b981','#064e3b'],['#f59e0b','#78350f'],['#ec4899','#500724']];
function el(t,c,x){var e=d.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function bi(e,en,ar){e.textContent=en;e.setAttribute('data-en',en);if(ar){e.setAttribute('data-ar',ar);e.classList.add('dy')}return e}
function okUrl(u){return typeof u==='string'&&/^https?:\/\//i.test(u)}
function okImg(u){return typeof u==='string'&&/^img\/[A-Za-z0-9_\-\/]+\.(webp|jpg|png)$/.test(u)}
function img(src,w,h,alt,lazy){var i=d.createElement('img');i.src=root+src;if(w)i.width=w;if(h)i.height=h;i.alt=alt||'';if(lazy)i.loading='lazy';i.decoding='async';return i}
function applyLang(){var ar=d.documentElement.lang==='ar';Array.prototype.forEach.call(d.querySelectorAll('.dy'),function(e){var v=e.getAttribute(ar?'data-ar':'data-en');if(v)e.textContent=v})}
new MutationObserver(applyLang).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
function colors(id){var n=0;for(var i=0;i<id.length;i++)n+=id.charCodeAt(i);return COLORS[n%COLORS.length]}
function ready(f){d.readyState==='loading'?d.addEventListener('DOMContentLoaded',f):f()}
function shots(list,wrap,w){list.forEach(function(g){if(!okImg(g.img))return;var f=el('figure','rv in gfig dg');f.appendChild(img(g.img,1280,g.h||760,g.caption,true));var c=el('figcaption');bi(c,g.caption||'',g.caption_ar);f.appendChild(c);wrap.appendChild(f)})}
fetch(root+'data/site.json?'+Date.now()).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(D){if(!D)return;ready(function(){run(D)})});
function run(D){
var P=D.projects||[],O=D.overrides||{};
Object.keys(O).forEach(function(id){var o=O[id];
 var card=d.querySelector('a.card[href$="p/'+id+'.html"]');
 if(card){if(o.title){var h=card.querySelector('h3 span,h3');if(h)bi(h,o.title,o.title_ar)}
  if(o.tagline){var p=card.querySelector('.cb p span,.cb p');if(p)bi(p,o.tagline,o.tagline_ar)}
  if(o.hidden)card.style.display='none'}
 if(location.pathname.indexOf('/p/'+id+'.html')>-1){
  var h1=d.querySelector('.dh h1 span,.dh h1');if(o.title&&h1)bi(h1,o.title,o.title_ar);
  var ld=d.querySelector('.dh .lead span,.dh .lead');if(o.tagline&&ld)bi(ld,o.tagline,o.tagline_ar);
  if(o.extraShots&&o.extraShots.length){var sh=d.querySelector('.shots');if(!sh){var sec=el('section','sec'),w=el('div','wrap');sh=el('div','shots');w.appendChild(sh);sec.appendChild(w);var nx=d.querySelector('.dh');nx.parentNode.insertBefore(sec,nx.nextSibling)}shots(o.extraShots,sh)}}
});
var grid=d.querySelector('.grid');
if(grid){var n=grid.querySelectorAll('.card').length;P.forEach(function(p){if(p.hidden||!p.id)return;var c=colors(p.id),a=el('a','card rv in');a.href=root+'project.html?id='+encodeURIComponent(p.id);a.style.setProperty('--c1',c[0]);a.style.setProperty('--c2',c[1]);
 var art=el('div','art');if(okImg(p.cover)){var i=img(p.cover,1280,800,p.title,true);i.className='cover';art.appendChild(i)}a.appendChild(art);
 var cb=el('div','cb');cb.appendChild(el('span','num',('0'+(++n)).slice(-2)));var h=el('h3');bi(h,p.title||'',p.title_ar);cb.appendChild(h);var pp=el('p');bi(pp,p.tagline||'',p.tagline_ar);cb.appendChild(pp);
 var tg=el('div','tags');(p.stack||[]).forEach(function(t){tg.appendChild(el('em','',t))});cb.appendChild(tg);var go=el('span','go');bi(go,'Open project →','افتح المشروع ←');cb.appendChild(go);a.appendChild(cb);grid.appendChild(a)})}
var ct=d.getElementById('contact');
if(ct&&d.body.classList.contains('home'))(D.sections||[]).forEach(function(s){if(!s.title)return;var sec=el('section','sec'+((D.sections.indexOf(s)%2)?' alt':'')),w=el('div','wrap'),e=el('p','eyebrow');bi(e,s.title,s.title_ar);w.appendChild(e);
 if(s.text){var t=el('p','lead');bi(t,s.text,s.text_ar);t.style.whiteSpace='pre-line';w.appendChild(t)}
 if(okImg(s.image)){var im=img(s.image,1280,0,s.title,true);im.style.cssText='max-width:100%;height:auto;border-radius:20px;margin-top:20px';w.appendChild(im)}
 sec.appendChild(w);ct.parentNode.insertBefore(sec,ct)});
var dp=d.getElementById('dp');
if(dp){var id=new URLSearchParams(location.search).get('id'),p=P.filter(function(x){return x.id===id})[0];
 if(!p){dp.appendChild(el('p','lead','Project not found.'));return}
 var c=colors(p.id);d.body.style.setProperty('--c1',c[0]);d.body.style.setProperty('--c2',c[1]);d.title=p.title+' | Ammar Yasser Tolba';
 var dh=el('section','dh'),w=el('div','wrap'),bk=el('a','back');bk.href=root+'index.html#work';bk.textContent='← ';var bs=el('span');bi(bs,'Back to all projects','كل المشاريع');bk.appendChild(bs);w.appendChild(bk);
 var h1=el('h1');bi(h1,p.title,p.title_ar);w.appendChild(h1);var ld=el('p','lead');bi(ld,p.tagline||'',p.tagline_ar);w.appendChild(ld);
 if((p.stack||[]).length){var ms=el('div','metas'),m=el('div','meta'),b=el('b');bi(b,'Stack','التقنيات');m.appendChild(b);m.appendChild(d.createTextNode(p.stack.join(', ')));ms.appendChild(m);w.appendChild(ms)}
 dh.appendChild(w);dp.appendChild(dh);
 if((p.gallery||[]).length){var s1=el('section','sec'),w1=el('div','wrap'),sh=el('div','shots');shots(p.gallery,sh);w1.appendChild(sh);s1.appendChild(w1);dp.appendChild(s1)}
 var s2=el('section','sec alt'),w2=el('div','wrap');
 if(p.desc){var h2=el('h2');bi(h2,'What it is','إيه هو');w2.appendChild(h2);var pd=el('p');bi(pd,p.desc,p.desc_ar);pd.style.whiteSpace='pre-line';w2.appendChild(pd)}
 var cta=el('div','cta');(p.links||[]).forEach(function(l){if(!okUrl(l.url))return;var a=el('a','btn');a.href=l.url;a.target='_blank';a.rel='noopener';bi(a,l.label||'Link',l.label_ar);cta.appendChild(a)});w2.appendChild(cta);s2.appendChild(w2);dp.appendChild(s2)}
applyLang()}
})();
