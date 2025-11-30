const ui=document.getElementById('ui');
const out=document.getElementById('out');
ui.innerHTML='<label>Count <input id="n" type="range" min="1" max="40" value="8"/></label><button id="gen">Generate</button><button id="copy">Copy</button>';
let last='';
function gen(){const n=+document.getElementById('n').value;last=Array.from({length:n},()=>crypto.randomUUID()).join('\n');out.textContent=last;}
ui.onclick=async(e)=>{if(e.target.id==='gen')gen();if(e.target.id==='copy'&&last){await navigator.clipboard?.writeText(last)}};gen();
