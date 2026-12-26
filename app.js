const C=window.CONTENT,$=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fig=n=>`<figure><img loading="lazy" src="assets/images/${n}.jpg" alt="ذكرى ${n}"></figure>`;
const page=(h,c='')=>`<section class="page ${c}">${h}</section>`;
// العد التنازلي: يعتمد على وقت السيرفر لو متاح، مش ساعة الموبايل بس
let skew=0;fetch(location.href,{method:'HEAD',cache:'no-store'}).then(r=>{const d=Date.parse(r.headers.get('date'));if(d)skew=d-Date.now()}).catch(()=>{});
const peek=new URLSearchParams(location.search).get('peek')==='kh27';
function tick(){let s=peek?0:Math.max(0,Math.ceil((Date.parse(C.unlockAt)-Date.now()-skew)/1000));
 $('#count').innerHTML=[['Days',86400,1e9],['Hours',3600,24],['Minutes',60,60],['Seconds',1,60]].map(([l,d,m])=>`<div>${String(Math.floor(s/d)%m).padStart(2,'0')}<small>${l}</small></div>`).join('');
 if(!s){clearInterval(timer);$('#gift').disabled=false;$('#count').hidden=true}}
const timer=setInterval(tick,1000);tick();
$('#gift').onclick=()=>{$('#gift').classList.add('open');burst();$('#welcome').hidden=false};
$('#open').onclick=()=>{$('#lock').hidden=true;$('#book').hidden=false;$('#music').hidden=false;scrollTo(0,0)};
let h=page(`<div class="photos cover"><h2 dir="ltr">${esc(C.cover.title)}</h2>${C.cover.photos.map(fig).join('')}</div>${C.recipient?`<p class="hand">${esc(C.recipient)}</p>`:''}`);
h+=C.pages.map(p=>page(`<div class="deco">✦ ❀ ✦</div><div class="photos">${p.photos.map(fig).join('')}</div>${p.badge?`<div class="badge" dir="ltr">${esc(p.badge)}</div>`:''}${p.text?`<p class="text" dir="auto">${esc(p.text)}</p>`:''}${p.date?`<div class="date">${esc(p.date)}</div>`:''}`)).join('');
h+=page(`<div class="tape"><div>${esc(C.song.title)}، ${esc(C.song.artist)}</div><i class="reel"></i><i class="reel"></i><br><button class="btn play">تشغيل / إيقاف</button><br><input id="vol" type="range" min="0" max="1" step=".05" value=".8" aria-label="الصوت"><div id="err"></div></div><p class="text">${esc(C.song.note)}</p>${C.voice?`<audio controls src="${esc(C.voice)}"></audio>`:''}`);
if(C.littleThings.length)h+=page(`<h2 dir="ltr">The Little Things</h2>${C.littleThings.map((t,i)=>`<details><summary>✉ ${i+1}</summary><p class="text">${esc(t)}</p></details>`).join('')}`);
if(C.openWhen.length)h+=page(`<h2 dir="ltr">Open When...</h2>${C.openWhen.map(o=>`<details><summary>✉ ${esc(o.title)}</summary><p class="text">${esc(o.message)}</p></details>`).join('')}`);
h+=page(`<div class="photos">${C.letterPhotos.map(fig).join('')}</div><button class="seal" aria-label="افتح الجواب"><span>✦</span></button><div class="letter" hidden>${C.letter.map((t,i)=>`<p style="transition-delay:${i*1.2}s">${esc(t)}</p>`).join('')}</div>`);
h+=page(`<h2 dir="ltr">Happy New Year 2027.</h2><p class="text">${esc(C.closing)}</p><button class="btn last">One Last Thing</button> <button class="btn again">نقلّب الألبوم من الأول</button> <button class="btn replay">افتح الهدية تاني</button>`);
$('#book').innerHTML=h;
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.05});
document.querySelectorAll('.page').forEach(p=>io.observe(p));
const song=$('#song');song.src=C.song.file;
const toggle=()=>song.paused?song.play().catch(()=>$('#err').textContent='ملف الأغنية لسه مش موجود'):song.pause();
song.onplay=song.onpause=()=>document.body.classList.toggle('playing',!song.paused);
$('#music').onclick=toggle;$('.play').onclick=toggle;$('#vol').oninput=e=>song.volume=e.target.value;
$('.seal').onclick=e=>{const l=$('.letter');l.hidden=false;e.currentTarget.hidden=true;setTimeout(()=>l.classList.add('show'),50)};
$('.again').onclick=()=>scrollTo({top:0,behavior:'smooth'});
$('.replay').onclick=()=>{$('#book').hidden=true;$('#lock').hidden=false;$('#gift').classList.remove('open');$('#welcome').hidden=true;scrollTo(0,0)};
$('.last').onclick=()=>{[0,500,1000,1500].forEach(t=>setTimeout(burst,t))};
$('#book').addEventListener('click',e=>{const i=e.target.closest('figure img');if(i){$('#zoom img').src=i.src;$('#zoom').showModal()}});
$('#zoom').onclick=()=>$('#zoom').close();
// ثلج وشرارات ذهبية
const cv=$('#fx'),g=cv.getContext('2d');let P=[];
const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();onresize=size;
for(let i=0;i<50;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:0,vy:.3+Math.random()*.6,r:1+Math.random()*2,snow:1});
function burst(){const x=innerWidth*(.25+Math.random()*.5),y=innerHeight*(.25+Math.random()*.3);for(let i=0;i<80;i++){const a=Math.random()*7,v=Math.random()*5;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:2,life:90})}}
(function draw(){g.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.snow||p.life-->0);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.snow){if($('#lock').hidden)continue;if(p.y>cv.height)p.y=0}else p.vy+=.05;g.fillStyle=p.snow?'#FAF6EEaa':'#e8c67a';g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}requestAnimationFrame(draw)})();
