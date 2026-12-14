
const SEL={lock:[false,false],rolling:false,going:false};
SFX.tick=(p=1)=>{const a=ac();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.setValueAtTime(1500*p,t);o.frequency.exponentialRampToValueAtTime(700*p,t+.035);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g).connect(SB(a));o.start(t);o.stop(t+.06);};
function selHint(){$('start').querySelector('.hint').innerHTML='<kbd>M</kbd> 切换模式<br><kbd>Enter</kbd> 开战';
 for(const i of [0,1]){const p=$('sp'+i);let k=p.querySelector('.keys');if(!k){k=document.createElement('div');k.className='keys';p.appendChild(k);}
  k.innerHTML=i===0?'<kbd>A</kbd><kbd>S</kbd> 换人　<kbd>W</kbd> 确认'+(cpuMode?'':'　<kbd>Q</kbd> 重选'):(cpuMode?'':'<kbd>K</kbd><kbd>L</kbd> 换人　<kbd>P</kbd> 确认　<kbd>O</kbd> 重选');}}
function selReset(){SEL.lock=[false,false];SEL.rolling=false;SEL.going=false;for(const i of [0,1]){$('sp'+i).classList.remove('lock','wait','roll');$('lk'+i).classList.remove('on');}
 $('sg1').querySelectorAll('.chip').forEach(c=>c.classList.remove('cur1'));if(cpuMode){$('sp1').classList.add('wait');$('sp1').querySelector('.pname').textContent='？？？';}selHint();}
function lockSide(i){SEL.lock[i]=true;const p=$('sp'+i);p.classList.remove('lock','wait','roll');void p.offsetWidth;p.classList.add('lock');const l=$('lk'+i);l.classList.remove('on');void l.offsetWidth;l.classList.add('on');SFX.hit(.7);SFX.whoosh(1.6);}
function unlockSide(i){if(SEL.rolling||SEL.going)return;SEL.lock[i]=false;$('sp'+i).classList.remove('lock');$('lk'+i).classList.remove('on');SFX.whoosh(.8);}
function cpuRoll(done){SEL.rolling=true;const p=$('sp1'),chips=[...$('sg1').querySelectorAll('.chip')];p.classList.remove('wait');p.classList.add('roll');
 const pool=CH.map((c,k)=>k).filter(k=>k!==F[0].ci);const fin=pool[Math.random()*pool.length|0];
 Promise.race([Promise.all(pool.map(k=>loadImg(CH[k].id+'_idle'))),new Promise(r=>setTimeout(r,1500))]).then(()=>{
 const T=2100,steps=[];let t=0;while(t<T){const u=t/T;const d=45+340*u*u*u;steps.push(d);t+=d;}
 let cur=F[1].ci,n=0;const jump=()=>{if(!$('start')||$('start').classList.contains('off'))return;n++;let k;
  if(n>=steps.length){k=fin;}else{do{k=pool[Math.random()*pool.length|0]}while(k===cur&&pool.length>1);}
  cur=k;F[1].ci=k;setChar(F[1]);selUI();p.querySelector('.pname').textContent=n>=steps.length?CH[k].name:'？？？';
  chips.forEach(c=>c.classList.toggle('cur1',+c.dataset.k===k&&n<steps.length));SFX.tick(n>=steps.length?.6:1);
  if(n>=steps.length){SEL.rolling=false;lockSide(1);setTimeout(done,650);return;}setTimeout(jump,steps[n]);};jump();});}
function vsShow(done){const v=$('vsx'),cs=F.map(f=>ch(f));v.innerHTML=cs.map((c,i)=>`<div class="side ${i?'r':'l'}" style="--c:${c.c}"><img src="${IMG[c.id+'_win'].complete&&IMG[c.id+'_win'].naturalWidth?IMG[c.id+'_win'].src:IMG[c.id+'_idle'].src}"><div class="tg">${c.tag}</div><div class="nm">${c.name}</div></div>`).join('')+'<div class="v">VS</div><div class="fl"></div>';
 v.className='on';setTimeout(()=>SFX.gong(),560);setTimeout(()=>{v.classList.add('out');setTimeout(()=>{v.className='';v.innerHTML='';done();},340);},2300);}
function goSel(){if(SEL.going||SEL.rolling)return;SEL.going=true;ac();
 const fin=()=>{Promise.race([Promise.all(F.map(f=>loadImg(ch(f).id+'_win'))),new Promise(r=>setTimeout(r,800))]).then(()=>vsShow(()=>{SEL.going=false;startMatch();}));};
 if(!SEL.lock[0])lockSide(0);
 if(cpuMode){if(SEL.lock[1])setTimeout(fin,300);else setTimeout(()=>cpuRoll(fin),450);}
 else{if(!SEL.lock[1])lockSide(1);setTimeout(fin,650);}}
function selKey(k){if(SEL.going||SEL.rolling){return;}
 if(k==='enter'){goSel();return;}
 const L={a:-1,s:1},Rr={k:-1,l:1};
 if(k in L&&!SEL.lock[0]){pick(0,F[0].ci+L[k]);return;}
 if(k==='w'){if(!SEL.lock[0]){lockSide(0);if(cpuMode||SEL.lock[1])goSel();}return;}
 if(k==='q'){unlockSide(0);return;}
 if(cpuMode)return;
 if(k in Rr&&!SEL.lock[1]){pick(1,F[1].ci+Rr[k]);return;}
 if(k==='p'){if(!SEL.lock[1]){lockSide(1);if(SEL.lock[0])goSel();}return;}
 if(k==='o'){unlockSide(1);return;}}
window.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('#start .chip');if(!c)return;const i=+c.dataset.p;
 if(SEL.going||SEL.rolling||SEL.lock[i]||(cpuMode&&i===1)){e.stopImmediatePropagation();}},true);
(()=>{const d=document.createElement('div');d.id='vsx';$('stage').appendChild(d);
 const _sm=setMode;setMode=function(m){_sm(m);selReset();if(!cpuMode&&F[1].ci===F[0].ci){}selUI();if(cpuMode)$('sp1').querySelector('.pname').textContent='？？？';};
 const _ui=selUI;selUI=function(){_ui();if(cpuMode&&!SEL.lock[1]&&!SEL.rolling)$('sp1').querySelector('.pname').textContent='？？？';};
 const st=$('start');new MutationObserver(()=>{if(!st.classList.contains('off'))selReset();}).observe(st,{attributes:true,attributeFilter:['class']});
 selReset();})();
