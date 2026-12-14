
const AUDM={"sfx":{"slash":["sfx_slash1","sfx_slash2"],"punch":["sfx_punch1","sfx_punch2","sfx_punch3"],"rock":["sfx_rock1","sfx_rock2"],"dark":["sfx_dark1","sfx_dark2"],"holy":["sfx_holy1","sfx_holy2"],"gong":["sfx_gong1","sfx_gong2"]},"bgm":{"bgm_battle":{"loopStart":0.6,"loopEnd":56.179977324263035},"bgm_select":{"loopStart":0.6,"loopEnd":58.327460317460314},"bgm_win":{}}};
const AU={raw:{},buf:{},pend:{},lastK:{},lastT:{},cur:null,src:null,g:null,started:false,
 on:{m:localStorage.getItem('wa_mus')!=='0',s:localStorage.getItem('wa_sfx')!=='0'},VM:.28,VS:.58,duck:0};
function abus(){const a=ac();if(!a)return null;if(!AU.sg){AU.sg=a.createGain();AU.sg.gain.value=AU.on.s?AU.VS:0;AU.sg.connect(a.destination);AU.mg=a.createGain();AU.mg.gain.value=AU.on.m?AU.VM:0;AU.mg.connect(a.destination);}return a}
function SB(a){abus();return AU.sg||a.destination}
function afetch(n){if(AU.raw[n])return Promise.resolve(AU.raw[n]);if(AU.pend[n])return AU.pend[n];
 const one=k=>fetch(ASRC(n)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>k<2?new Promise(r=>setTimeout(r,900)).then(()=>one(k+1)):null);
 return AU.pend[n]=one(0).then(b=>{delete AU.pend[n];if(b)AU.raw[n]=b;return b})}
function adec(n){if(AU.buf[n])return Promise.resolve(AU.buf[n]);
 return afetch(n).then(b=>{const a=abus();if(!b||!a)return null;return new Promise(res=>{try{const p=a.decodeAudioData(b.slice(0),x=>res(x),()=>res(null));if(p&&p.catch)p.catch(()=>res(null))}catch(e){res(null)}})}).then(x=>{if(x)AU.buf[n]=x;return x})}
const ELS={earth:'rock',dark:'dark',light:'holy'};
function aload(ks){for(const k of ks){if(AUDM.sfx[k])AUDM.sfx[k].forEach(adec);else if(AUDM.bgm[k])afetch(k);}}
function splay(k,vol=1,rate=1,gap=.05){const a=abus();if(!a||!AU.started)return;const now=a.currentTime;if(now-(AU.lastT[k]||-9)<gap)return;
 const ns=AUDM.sfx[k],ok=ns.filter(n=>AU.buf[n]);if(!ok.length){aload([k]);return;}
 let c=ok.length>1?ok.filter(n=>n!==AU.lastK[k]):ok;const n=c[Math.random()*c.length|0];AU.lastK[k]=n;AU.lastT[k]=now;
 const s=a.createBufferSource(),g=a.createGain();s.buffer=AU.buf[n];s.playbackRate.value=rate;g.gain.value=vol;s.connect(g).connect(AU.sg);s.start();}
const rr=(a,b)=>a+Math.random()*(b-a);
SFX.whoosh=(p=1)=>splay('slash',.4+.4*Math.min(p,1.6)/1.6,Math.max(.85,Math.min(1.22,.92+.12*(p-1)))*rr(.97,1.03),.06);
SFX.hit=(h=1)=>splay('punch',.5+.5*h,rr(.95,1.05),.05);
SFX.rock=()=>splay('rock',.95,rr(.97,1.03),.12);
SFX.dark=()=>splay('dark',.9,rr(.97,1.03),.12);
SFX.chime=()=>splay('holy',.75,rr(.98,1.02),.12);
SFX.gong=()=>splay('gong',.8,rr(.98,1.02),.25);
function mWant(){if(document.getElementById('boot'))return null;const k=$('ko');if(k&&k.classList.contains('on')){const z=k.querySelector('.kseal');return z&&z.textContent==='平局'?'':'bgm_win';}
 const st=$('start');if(st&&!st.classList.contains('off'))return 'bgm_select';return 'bgm_battle';}
function mSet(n){if(n===AU.cur)return;const a=abus();if(!a)return;const old=AU.cur,os=AU.src,og=AU.g;AU.cur=n;AU.src=null;AU.g=null;
 if(os){const t=a.currentTime;og.gain.cancelScheduledValues(t);og.gain.setValueAtTime(og.gain.value,t);og.gain.linearRampToValueAtTime(0,t+.8);try{os.stop(t+.85)}catch(e){}}
 setTimeout(()=>{if(old&&old!==AU.cur&&AUDM.bgm[old].loopEnd)delete AU.buf[old];},1000);
 if(!n)return;adec(n).then(b=>{if(AU.cur!==n||!b||AU.src)return;const t=a.currentTime,s=a.createBufferSource(),g=a.createGain(),m=AUDM.bgm[n];s.buffer=b;
  if(m.loopEnd){s.loop=true;s.loopStart=m.loopStart;s.loopEnd=m.loopEnd;}
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+(n==='bgm_win'?.15:1.2));s.connect(g).connect(AU.mg);s.start(t,m.loopEnd?m.loopStart:0);AU.src=s;AU.g=g;});}
let idleT=0;
function aTick(){if(!AU.started)return;const w=mWant();if(w===null)return;mSet(w);
 if(w==='bgm_battle'&&!AU.mb){AU.mb=1;aload(['bgm_battle','gong',...F.map(f=>ELS[ch(f).el]).filter(Boolean)]);setTimeout(()=>aload(['bgm_win','rock','dark','holy']),6000);}
 if(w==='bgm_select'){AU.mb=0;if(++idleT===16)aload(['bgm_battle','gong']);if(idleT===40)aload(['bgm_win','rock','dark','holy']);}}
function aStart(){if(AU.started)return;AU.started=true;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 const a=abus();if(!a)return;try{const b=a.createBuffer(1,1,22050),s=a.createBufferSource();s.buffer=b;s.connect(a.destination);s.start(0)}catch(e){}
 const w=mWant();aload([w&&w!==''?w:'bgm_select','slash','punch']);aTick();}
['pointerdown','touchend','keydown','click'].forEach(t=>document.addEventListener(t,()=>{aStart();const a=ac();if(a&&a.state!=='running')a.resume();},{capture:true,passive:true}));
setInterval(aTick,250);
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden)AC.suspend();else if(AU.started)AC.resume();});
(()=>{const d=document.createElement('div');d.id='aud';d.innerHTML='<b data-k="m" title="配乐">乐</b><b data-k="s" title="音效">音</b>';$('stage').appendChild(d);
 const ui=()=>d.querySelectorAll('b').forEach(b=>b.classList.toggle('off',!AU.on[b.dataset.k]));ui();
 d.addEventListener('pointerdown',e=>{const b=e.target.closest('b');if(!b)return;e.stopPropagation();e.preventDefault();const k=b.dataset.k;AU.on[k]=!AU.on[k];localStorage.setItem(k==='m'?'wa_mus':'wa_sfx',AU.on[k]?'1':'0');ui();
  aStart();const a=abus();if(!a)return;const g=k==='m'?AU.mg:AU.sg,t=a.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(AU.on[k]?(k==='m'?AU.VM:AU.VS):0,t+.25);});})();
