
function duckSet(){if(!AU.mg||!AC)return;const t=AC.currentTime,v=AU.on.m?AU.VM*(AU.duck>0?.5:1):0;AU.mg.gain.cancelScheduledValues(t);AU.mg.gain.setValueAtTime(AU.mg.gain.value,t);AU.mg.gain.linearRampToValueAtTime(v,t+(AU.duck>0?.12:.45));}
function duckV(a){if(a._dk)return;a._dk=1;AU.duck++;duckSet();const end=()=>duckEnd(a);a.addEventListener('ended',end);a.addEventListener('error',end);a.addEventListener('pause',end);setTimeout(end,6000);}
function duckEnd(a){if(!a._dk||a._dk===2)return;a._dk=2;setTimeout(()=>{AU.duck=Math.max(0,AU.duck-1);duckSet();},300);}
