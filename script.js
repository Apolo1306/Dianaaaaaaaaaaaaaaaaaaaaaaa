'use strict';
const $=id=>document.getElementById(id), screens=[...document.querySelectorAll('.screen')];
let current='inicio', opening=false, revealed=false;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function resetEnvelope(){opening=false;$('envelope').classList.remove('opening');$('envelope').disabled=false;$('open-letter').disabled=false;$('open-letter').innerHTML='Abrir tu carta <span aria-hidden="true">→</span>';}
function show(id){const next=$(id);if(!next||!screens.includes(next))return;if(id==='felicitacion'&&!revealed)return;for(const s of screens){s.hidden=s!==next;s.classList.remove('enter');}current=id;document.body.style.background=id==='sorpresa'?'#15291c':'#f5eedc';next.classList.add('enter');if(id==='inicio')resetEnvelope();if(id==='carta'){next.querySelectorAll('.letter p').forEach((p,i)=>{p.classList.remove('reveal');p.style.setProperty('--delay',`${i*90}ms`);p.classList.add('reveal');});}const h=next.querySelector('h1,h2');if(h)h.focus({preventScroll:true});window.scrollTo(0,0);}
function openLetter(){if(opening||current!=='inicio')return;opening=true;$('envelope').classList.add('opening');$('envelope').disabled=true;$('open-letter').disabled=true;$('open-letter').textContent='Abriendo tu carta…';setTimeout(()=>show('carta'),reduced()?0:780);}
$('open-letter').addEventListener('click',openLetter);$('envelope').addEventListener('click',openLetter);
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
$('secret-button').addEventListener('click',()=>{revealed=true;$('secret-note').hidden=false;$('secret-note').classList.add('reveal');$('secret-button').setAttribute('aria-expanded','true');$('secret-button').textContent='Mensaje revelado ✧';$('secret-button').disabled=true;$('to-final').hidden=false;});
