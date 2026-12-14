
function fitOpts(st){const p=$('pp'+st.i);if(!p)return;p.querySelectorAll('.opt.long').forEach(o=>{let sp=o.querySelector('.ot');if(!sp){const t=[...o.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(!t.length)return;sp=document.createElement('span');sp.className='ot';t[0].before(sp);t.forEach(n=>sp.appendChild(n));}
 o.style.fontSize='';const LR=()=>{const g=document.createRange();g.selectNodeContents(sp);const m=new Map();for(const r of g.getClientRects()){if(r.width<1)continue;const k=Math.round(r.top);m.set(k,(m.get(k)||0)+r.width)}return [...m.values()]};const lines=()=>LR().length;const lastShort=()=>{const r=LR().map(w=>({width:w}));return r.length>1&&r[r.length-1].width<r[0].width*.25};
 if(lines()>1&&lastShort()){for(const f of [22,21,20]){o.style.fontSize=f+'px';if(lines()===1)return;}o.style.fontSize='';}});}
{const _r=render;render=function(st){_r(st);try{fitOpts(st)}catch(e){}};}
