(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var A=1,C=0;
function wf(){var t=+$('wf-t').value;$('wf-tv').textContent=(t<0?'−':'')+Math.abs(t);var need=(10-t)*[1.3,.75,.45][A]+(C===1?6:0);need=Math.max(0,need);var wet=C===2;
 var tier=need<8?0:need<16?1:need<26?2:need<38?3:4;var down=['No insulation needed','600 fill down, light','700 fill down, mid weight','800 fill down, heavy','850+ fill down, expedition'][tier],syn=['Light fleece','60 g/m² synthetic','100 g/m² synthetic','133 g/m² synthetic','200 g/m² synthetic parka'][tier];
 $('wf-r').textContent=wet?syn:down;$('wf-s').textContent=['Insulated vest or fleece','Light quilted jacket','Mid weight puffer','Hooded heavyweight puffer','Expedition parka with box baffles'][tier];$('wf-w').style.width=(15+tier*21)+'%';$('wf-j').setAttribute('fill',['#6FA8CA','#3D7EA6','#2A6A93','#F77F00','#C0392B'][tier]);
 var g='';for(var i=0;i<[2,3,5,7,9][tier];i++){var y=60+i*(150/[2,3,5,7,9][tier]);g+='<path d="M54 '+y.toFixed(0)+'h92"/>';}$('wf-b').innerHTML=g;
 $('wf-l').innerHTML=[['Insulation',wet?'Synthetic (stays warm when damp)':'Down (warmest for weight)'],['Alternative',wet?'Treated down with a waterproof shell':syn],['Shell',C===1?'Windproof face fabric essential':wet?'Water resistant or add a shell':'Light ripstop is fine'],['Tip',A===2?'Wear a lighter layer while moving, add the puffer at stops':'Put the jacket on before you get cold']].map(function(r){return '<li><span>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('wf-t')){$('wf-t').addEventListener('input',wf);grp('wf-a',function(v){A=+v;},wf);grp('wf-c',function(v){C=+v;},wf);wf();}
var E=1;
function ly(){var h=+$('ly-h').value,t=+$('ly-t').value;$('ly-hv').textContent=h;$('ly-tv').textContent=(t<0?'−':'')+Math.abs(t);
 var L=[['1','Base layer',t<-10?'Midweight merino top and leggings':'Lightweight merino or synthetic top','Wear','#6FA8CA'],['2','Mid layer',t<-15?'Grid fleece plus a light synthetic jacket':'Grid fleece or wool jumper','Wear','#3D7EA6']];
 if(E===0||t<-5)L.push(['3','Insulation',t<-15?'Heavy hooded puffer':'Mid weight puffer',E===0?'Wear':'Pack for stops','#F77F00']);L.push(['4','Shell','Windproof, waterproof jacket and trousers',E===2?'Wear on descents':'Wear or pack','#14213D']);
 var sp=[['+','Spare gloves','Second pair for when the first get damp'],['+','Warm hat and neck gaiter','Most heat is lost from exposed skin'],['+','Spare socks','Dry feet stay warm']];if(h>=5)sp.push(['+','Flask and snacks','Warm drink and food every couple of hours']);if(h>=7)sp.push(['+','Emergency layer','A spare insulated layer or bothy bag']);
 $('ly-s').innerHTML=L.map(function(x,i){return '<div style="--c:'+x[4]+';animation-delay:'+(i*80)+'ms"><i>'+x[0]+'</i><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div><em>'+x[3]+'</em></div>';}).join('')+sp.map(function(x,i){return '<div class="sp" style="--c:#55627A;animation-delay:'+((L.length+i)*80)+'ms"><i>'+x[0]+'</i><div><b>'+x[1]+'</b><span>'+x[2]+'</span></div><em>Carry</em></div>';}).join('');}
if($('ly-h')){$('ly-h').addEventListener('input',ly);$('ly-t').addEventListener('input',ly);grp('ly-e',function(v){E=+v;},ly);ly();}
})();
