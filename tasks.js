let D={t:[],n:[],l:[],e:[],c:'#0b9e96',city:{name:'تهران',lat:35.69,lon:51.39},se:'google'};
try{Object.assign(D,JSON.parse(localStorage.hamyar||'{}'))}catch(e){}
if(!D.seed){[['گوگل','google.com'],['یوتیوب','youtube.com'],['تلگرام','web.telegram.org'],['اینستاگرام','instagram.com'],['دیجی‌کالا','digikala.com'],['ویکی‌پدیا','fa.wikipedia.org']].forEach(([name,h])=>{if(!D.l.some(l=>l.url.includes(h)))D.l.push({name,url:'https://'+h})});D.seed=1}
const save=()=>{try{localStorage.hamyar=JSON.stringify(D)}catch(e){alert('حافظه پر است')}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const add=(d,i)=>{const x=new Date(d);x.setDate(x.getDate()+i);return x};
const today=()=>iso(new Date());
const addTask=(x,d='',p=1,r=0)=>D.t.push({id:Date.now()+Math.random(),x,d,p,r});
const taskList=a=>a.map(t=>`<div class="card row"><input type="checkbox" data-a="chk" data-i="${+t.id}" ${t.done?'checked':''}><span class="g ${t.done?'done':''}">${+t.p==2?'❗ ':''}${esc(t.x)} <small>${esc(t.d)}</small></span><button data-a="del" data-k="t" data-i="${+t.id}">حذف</button></div>`).join('')||'<div class="card">کاری نیست.</div>';
function summary(){const o=D.t.filter(t=>!t.done),late=o.filter(t=>t.d&&t.d<today()),now=o.filter(t=>t.d==today());
return `${o.length} کار باز، ${now.length} برای امروز، ${late.length} عقب‌افتاده، ${D.t.length-o.length} انجام‌شده.\n`+[...late,...now,...o.filter(t=>+t.p==2&&!late.includes(t)&&!now.includes(t))].map(t=>'• '+t.x).join('\n')}
function ask(q){const m=q.match(/^(?:اضافه کن|کار جدید|یادم بنداز)[:\s]+(.+)/);
if(m){let x=m[1],d='';[['پس‌فردا',2],['فردا',1],['امروز',0]].some(([w,i])=>x.includes(w)&&(d=iso(add(new Date(),i)),x=x.replace(w,'').trim(),true));addTask(x,d);return `«${x}» اضافه شد.`}
if(/خلاصه|کارها|امروز/.test(q))return summary();
return 'بنویسید: «اضافه کن خرید نان فردا» یا «خلاصه کارها». می‌توانید فایل متنی هم بدهید.'}
function readFile(f){return f.text().then(s=>{const a=s.split('\n').map(x=>x.replace(/^\s*([-*•]|\d+[.)]|\[ ?\])\s*/,'').trim()).filter(Boolean).slice(0,50);a.forEach(x=>addTask(x));return `${a.length} خط به‌عنوان کار اضافه شد:\n`+a.slice(0,8).map(x=>'• '+x).join('\n')})}
