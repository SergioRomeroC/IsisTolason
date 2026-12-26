const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;

const $=id=>document.getElementById(id);
const azar=(a,b)=>a+Math.random()*(b-a);

const img=(f,n)=>`<img src="img/${f}.jpg" alt="${n}">`;
$('ramo').innerHTML=img('orquidea','Orquídea')+img('lirio','Lirio oriental')+img('astromelia','Astromelia')+img('matthiola','Matthiola');
[['Lirio oriental','lirio','Como este lirio, llenas de aroma cualquier lugar donde estás.'],
 ['Orquídea','orquidea','Eres única. No hay dos como tú y no quiero buscarlas.'],
 ['Astromelia','astromelia','Por cada día que te quedas a mi lado, mi cariño echa otra flor.'],
 ['Matthiola','matthiola','Muchas flores pequeñas en un tallo, como todos los detalles tuyos que me encantan.']].forEach(([n,f,t])=>{
 const b=document.createElement('button');b.className='flor';b.innerHTML=img(f,n)+`<span>${n}</span>`;
 b.onclick=e=>{document.querySelectorAll('.flor').forEach(x=>x.classList.remove('on'));b.classList.add('on');$('msgFlor').textContent=t;corazon(e)};
 $('jardin').appendChild(b)});

const versos=['Somos dos miradas que se buscan hasta en un cuarto lleno de gente.','Somos esas raíces que se enredan y ya no quieren soltarse.','Somos las marcas del camino, y aun así quiero seguir recorriéndolo contigo.','Somos un desorden bonito que no cambiaría por nada.','Somos calor en los días fríos y calma cuando algo falla.','Somos tú y yo, Isis. Y eso es mi parte favorita.'];
let v=0,reloj=null;
versos.forEach(()=>$('puntos').appendChild(document.createElement('i')));
function ver(){$('verso').textContent=versos[v];[...$('puntos').children].forEach((d,i)=>d.className=i===v?'on':'')}
function sigue(){$('verso').style.opacity=0;setTimeout(()=>{v=(v+1)%versos.length;ver();$('verso').style.opacity=1},400)}
function parar(){clearInterval(reloj);reloj=null;$('auto').textContent='▶ Pasar solo'}
$('sig').onclick=()=>{parar();sigue()};
$('auto').onclick=()=>{if(reloj)return parar();reloj=setInterval(sigue,7000);$('auto').textContent='❚❚ Pausar'};
ver();

const razones=['Tu forma de reír me arregla el día.','Contigo hasta el silencio se siente bien.','La ternura con la que cuidas a Nanami.','Cómo se te ilumina la cara cuando hablas de lo que te gusta.','Porque eres tú, y eso basta.'];
let comidos=0;
razones.forEach((r,i)=>{const b=document.createElement('button');b.className='sushi';b.setAttribute('aria-label','Pieza de sushi '+(i+1));b.innerHTML='<img src="img/sushi.jpg" alt="">';
 b.onclick=e=>{if(!b.classList.contains('comido')){b.classList.add('comido');comidos++}$('msgSushi').textContent=r+(comidos===5?' (Y tengo muchas razones más.)':` · ${comidos} de 5`);corazon(e)};
 $('barra').appendChild(b)});

function corazon(e){const r=e.currentTarget.getBoundingClientRect();const c=document.createElement('span');c.className='cor';c.textContent='💜';c.style.left=(e.clientX||r.left+r.width/2)-12+'px';c.style.top=(e.clientY||r.top+r.height/2)-20+'px';document.body.appendChild(c);setTimeout(()=>c.remove(),1400)}
const guau=['¡Guau! (Traducción: te quieren mucho)','Nanami pide otra caricia.','Nanami aprueba esta relación.','¡Guau guau! (Alguien pensó mucho en ti hoy)'];
let g=0;
$('nanami').onclick=e=>{$('msgPerro').textContent=guau[g++%guau.length];corazon(e)};
$('abrir').onclick=()=>{$('carta').hidden=false;$('abrir').hidden=true;$('carta').scrollIntoView({block:'center'})};
const NS='http://www.w3.org/2000/svg';
const pts=[[150,85],[205,40],[265,75],[250,160],[150,250],[50,160],[35,75],[95,40]];
let paso=0;
pts.forEach(([x,y],i)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','punto');g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label','Estrella '+(i+1));
 g.innerHTML=`<circle cx="${x}" cy="${y}" r="8"/><circle cx="${x}" cy="${y}" r="20" style="fill:transparent"/><text x="${x+11}" y="${y-9}">${i+1}</text>`;
 const toca=()=>{if(i!==paso)return;paso++;g.classList.add('on');$('trazo').setAttribute('d','M'+pts.slice(0,paso).join('L')+(paso===8?'Z':''));$('msgCielo').textContent=paso===8?'Un corazón. Así se ve el cielo cuando pienso en ti.':'Sigue con la '+(paso+1)+'…';if(paso===8)$('trazo').style.fill='#9b5de555'};
 g.onclick=toca;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toca()}};$('mapa').appendChild(g)});

let p=0,carga=null;const b=$('pulso');
function pinta(){b.style.setProperty('--p',p);$('msgPulso').textContent=p<100?p+' %':'Más de lo que cabe en este corazón. Te quiero.'}
function inicia(){if(carga||p>=100)return;carga=setInterval(()=>{p=Math.min(100,p+2);pinta();if(p===100)suelta()},50)}
function suelta(){clearInterval(carga);carga=null}
b.onpointerdown=inicia;b.onpointerup=b.onpointerleave=b.onpointercancel=suelta;b.oncontextmenu=e=>e.preventDefault();
b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();inicia()}};b.onkeyup=suelta;

let audio;
[523,587,659,784,880,1047].forEach((hz,i)=>{const t=document.createElement('button');t.className='tecla mc';t.style.background=`hsl(${265+i*9} 70% ${55+i*4}%)`;t.setAttribute('aria-label','Nota '+(i+1));
 t.onclick=e=>{try{audio=audio||new AudioContext();audio.resume();const o=audio.createOscillator(),v=audio.createGain(),n=audio.currentTime;o.frequency.value=hz;v.gain.setValueAtTime(.25,n);v.gain.exponentialRampToValueAtTime(.001,n+1.2);o.connect(v).connect(audio.destination);o.start();o.stop(n+1.2)}catch(x){}corazon(e)};$('teclas').appendChild(t)});

// ---- galaxia ----
const cg=$('galaxia'),x=cg.getContext('2d'),disco=document.createElement('canvas');disco.width=disco.height=1200;
(()=>{const d=disco.getContext('2d');const g=d.createRadialGradient(600,600,0,600,600,420);g.addColorStop(0,'#ffe9ffcc');g.addColorStop(.15,'#b678ee88');g.addColorStop(1,'#3a1d5c00');d.fillStyle=g;d.fillRect(0,0,1200,1200);
 for(let i=0;i<5000;i++){const r=Math.pow(Math.random(),.7)*580,a=(i%4)*Math.PI/2+r*.011+azar(-.35,.35);d.fillStyle=`hsla(${azar(250,320)},90%,${azar(65,95)}%,${azar(.3,1)})`;const t=azar(.6,2.6);d.fillRect(600+Math.cos(a)*r,600+Math.sin(a)*r,t,t)}})();
const fijas=Array.from({length:160},()=>[Math.random(),Math.random(),azar(.6,2.2),azar(0,6)]);
function mide(){cg.width=innerWidth;cg.height=innerHeight}
addEventListener('resize',()=>{mide();if(quieto)cielo(0)});mide();
function cielo(ms){const W=cg.width,H=cg.height,R=Math.max(W,H)*1.3;x.clearRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.scale(1,.75);x.rotate(ms/26000);x.drawImage(disco,-R/2,-R/2,R,R);x.restore();
 x.fillStyle='#fff';fijas.forEach(([a,b,t,f])=>{x.globalAlpha=.35+.65*Math.abs(Math.sin(ms/900+f));x.fillRect(a*W,b*H,t,t)});x.globalAlpha=1;if(!quieto)requestAnimationFrame(cielo)}
cielo(0);if(!quieto)requestAnimationFrame(cielo);

// ---- hilo rojo ----
const L=$('lienzo'),h=L.getContext('2d');h.scale(2,2);
const oval=[[2,0],[0,1.5],[0,4.5],[2,6],[4,4.5],[4,1.5],[2,0]];
const letras={T:[[[0,0],[4,0],[2,0],[2,6]]],E:[[[4,0],[0,0],[0,3],[3,3],[0,3],[0,6],[4,6]]],Q:[oval,[[2.4,4],[4.4,6.4]]],U:[[[0,0],[0,4.5],[1,6],[3,6],[4,4.5],[4,0]]],I:[[[1,0],[3,0],[2,0],[2,6],[1,6],[3,6]]],R:[[[0,6],[0,0],[3,0],[4,1],[4,2],[3,3],[0,3],[2,3],[4,6]]],O:[oval]};
const seg=[];let fin=null;
[['TE',137,120],['QUIERO',37,230]].forEach(([w,x0,y0])=>[...w].forEach((c,i)=>letras[c].forEach(tr=>{const q=tr.map(([a,b])=>[x0+i*50+a*9,y0+b*10]);if(fin)seg.push([fin,q[0],false]);for(let k=1;k<q.length;k++)seg.push([q[k-1],q[k],true]);fin=q[q.length-1]})));
const largo=seg.map(([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1])),total=largo.reduce((a,b)=>a+b),N=700,meta=[];
for(let i=0,k=0,ac=0;i<N;i++){const d=total*i/(N-1);while(k<seg.length-1&&ac+largo[k]<d)ac+=largo[k++];const [a,b,v]=seg[k],t=largo[k]?Math.min(1,(d-ac)/largo[k]):0;meta.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,v])}
let pr=0,morf=0,tira=null,agarre=.5,dx=0,dy=0;
function punto(i){const t=i/(N-1),s=Math.sin(Math.PI*t),e=1-pr,w=Math.exp(-(((t-agarre)/.16)**2))*s;
 const hx=60+240*t+Math.sin(t*44)*70*e*s+dx*w,hy=70+280*t+(Math.cos(t*44)-1)*38*e*s+Math.sin(t*17)*40*e*s+dy*w;
 const m=morf*morf*(3-2*morf);return[hx+(meta[i][0]-hx)*m,hy+(meta[i][1]-hy)*m,meta[i][2]]}
let visible=false;new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(L);
function hilo(){requestAnimationFrame(hilo);if(!visible)return;
 if(!tira){dx*=.86;dy*=.86;if(pr>=1&&Math.abs(dx)+Math.abs(dy)<4){morf=quieto?1:Math.min(1,morf+.008);if(morf===1)$('msgHilo').textContent='Te quiero. El mismo hilo, siempre unido.'}}
 h.clearRect(0,0,360,420);h.lineCap='round';h.lineJoin='round';h.shadowColor='#ff3b64';h.shadowBlur=10;
 let a=punto(0);for(let i=1;i<N;i++){const b=punto(i);h.strokeStyle='#ff2f5b';h.globalAlpha=b[2]?1:1-.8*morf;h.lineWidth=b[2]?3.5+2*morf:3.5-2*morf;h.beginPath();h.moveTo(a[0],a[1]);h.lineTo(b[0],b[1]);h.stroke();a=b}
 h.globalAlpha=1-morf;h.shadowBlur=0;h.font='22px VT323';h.textAlign='center';h.fillStyle='#fff';h.fillText('Yo ❤️',60,48);h.fillText('Isis 💜',300,380);h.globalAlpha=1}
hilo();
const pos=e=>{const r=L.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*420/r.height]};
function avanza(n){if(pr>=1)return;pr=Math.min(1,pr+n);$('msgHilo').textContent=pr<1?'Desenredado: '+Math.floor(pr*100)+' %':'¡Desenredado! Ahora suéltalo y mira.'}
L.onpointerdown=e=>{if(morf>0)return;const p=pos(e);let mejor=1e9;for(let i=0;i<N;i+=4){const q=punto(i),d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<mejor){mejor=d;agarre=Math.min(.92,Math.max(.08,i/(N-1)))}}tira=p;dx=dy=0;L.setPointerCapture(e.pointerId)};
L.onpointermove=e=>{if(!tira)return;const p=pos(e),antes=Math.hypot(dx,dy);const nx=p[0]-tira[0],ny=p[1]-tira[1];avanza(Math.hypot(nx-dx,ny-dy)/1800);dx=nx;dy=ny;if(antes<110&&Math.hypot(dx,dy)>=110)$('msgHilo').textContent='¡Se estira, pero no se rompe!'};
L.onpointerup=L.onpointercancel=()=>tira=null;
$('ayuda').onclick=()=>avanza(.25);
$('otra').onclick=()=>{pr=morf=dx=dy=0;$('msgHilo').textContent='El hilo está enredado.'};

// ---- héroe ----
let caida=null;
$('salto').onclick=()=>{const c=$('cae'),red=$('red');
 if(!caida){let y=20;red.style.height='0';$('salto').textContent='¡Atrapar!';$('msgHeroe').textContent='¡Isis está cayendo!';
  caida=setInterval(()=>{y+=3;c.style.top=y+'px';if(y>=200)atrapa('Aunque no alcances a llamarme, yo llego. Nunca te dejo caer.')},30)}
 else atrapa('¡Atrapada! Siempre voy a estar para ti.');
 function atrapa(t){clearInterval(caida);caida=null;red.style.height=(parseInt(c.style.top)+6)+'px';$('msgHeroe').textContent=t;$('salto').textContent='Dejar caer'}};

// ---- 100 cosas ----
const vistas=new Set();
COSAS.forEach((t,i)=>{const b=document.createElement('button');b.className='bloque';b.textContent=i+1;b.setAttribute('aria-label','Cosa número '+(i+1));
 b.onclick=()=>{vistas.add(i);b.classList.add('visto');$('msgCien').textContent=(i+1)+'. '+t;$('cuenta').textContent=vistas.size+' de '+COSAS.length};$('bloques').appendChild(b);
 const li=document.createElement('li');li.textContent=t;$('lista').appendChild(li)});
$('todas').onclick=()=>{$('lista').hidden=!$('lista').hidden;$('todas').textContent=$('lista').hidden?'Ver la lista completa':'Ocultar la lista'};
