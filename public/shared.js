let tag=null,gen=0,busy_=0,queue=Promise.resolve();
const main=$('m');main.style.pointerEvents='none';
const get=async()=>{const r=await fetch('/api/data',{cache:'no-store'});if(!r.ok)throw 0;return r.json()};
const apply=j=>{tag=j.tag;D=j.data||{pr:[],po:[],add:{}};edit=-1;draw();main.style.pointerEvents=''};
get().then(apply).catch(()=>alertMsg('Data tidak bisa dimuat. Muat ulang halaman.'));
save=()=>{const data=JSON.parse(JSON.stringify(D)),g=gen;busy_++;queue=queue.then(async()=>{if(g!=gen)return;const r=await fetch('/api/data',{method:'PUT',body:JSON.stringify({tag,data})});if(r.status==409){gen++;apply(await get());alertMsg('Data baru saja diubah rekan lain. Data terbaru sudah dimuat, ulangi perubahan terakhir Anda.')}else if(!r.ok)throw 0;else tag=(await r.json()).tag}).catch(()=>alertMsg('GAGAL menyimpan. Muat ulang halaman lalu ulangi.')).finally(()=>busy_--)};
const idle=()=>!busy_&&edit<0&&!['Tanya AI','Laporan'].includes(tab)&&![...main.querySelectorAll('input[id^=i_],select[id^=i_]')].some(i=>i.value)&&document.activeElement.tagName!='INPUT';
setInterval(async()=>{if(!idle())return;try{const j=await get();if(j.tag!=tag&&idle())apply(j)}catch(e){}},30000);
window.claude={use:async n=>n=='sample'?async p=>{const r=await fetch('/api/ask',{method:'POST',body:p});if(!r.ok)throw 0;return{text:await r.text()}}:null};
