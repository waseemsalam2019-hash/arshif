'use strict';
// مشترك بين اللابتوب والموبايل
// ---------- صورة العدد والتاريخ مكبرة والاحتمالات ----------
function hints(c,dg,x={}){const k=c.width/1200,out={},cut=(x0,y0,x1,y1)=>{x0=Math.max(0,x0*k);y0=Math.max(0,y0*k);x1=Math.min(c.width,x1*k);y1=Math.min(c.height,y1*k);const w=x1-x0,h=y1-y0;if(w<20||h<10)return'';const s=Math.min(2,620/w),o=document.createElement('canvas');o.width=Math.round(w*s);o.height=Math.round(h*s);const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,x0,y0,w,h,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.88)};
const L=dg&&dg.L||{},box=(r,l)=>{let a=1e9,b=1e9,e=0,f=0;for(const q of r){a=Math.min(a,q.x);b=Math.min(b,q.y);e=Math.max(e,q.x);f=Math.max(f,q.y)}if(l&&Math.abs(l.y+14-(b+f)/2)<70&&l.x>a){e=Math.max(e,l.x+70)}return cut(a-38,b-42,e+38,f+42)},far=()=>cut(0,0,1200,Math.min(420,c.height/k));
const top=dg&&dg.num&&dg.num[0],num=new Set;if(x.num)num.add(x.num);if(top){for(const n of dg.num.slice(0,2))num.add(n[1]);const r=top[3],s=r.map(q=>q.d===10?'/':String(q.d));r.forEach((q,i)=>{if(q.d>9)return;q.v.slice(0,10).map((v,d)=>[v,d]).sort((a,b)=>b[0]-a[0]).slice(1,3).forEach(([v,d])=>{if(v>.12*q.m){const z=[...s];z[i]=String(d);num.add(z.join('').replace(/^\/+|\/+$/g,''))}})})}
out.Number={img:top?box(top[3],L.N||L.O):L.N?cut(L.N.x-420,L.N.y-45,L.N.x+80,L.N.y+75):far(),alts:[...num].filter(Boolean).slice(0,6)};
const D=L.D,dt=new Set;if(x.date)dt.add(x.date);for(const q of (dg&&dg.date||[]).slice(0,5))if(q[0]>dg.date[0][0]-5)dt.add(q[1]);out.Date={img:D?cut(D.x-430,D.y-42,D.x+85,D.y+70):far(),alts:[...dt].filter(Boolean).slice(0,5)};const w=(o,f,v,m)=>{const L=(v||[]).filter(Boolean).map(m);if(f)o.lv=conf(m(f),L)};w(out.Number,x.num,x.nv,v=>RD.main(RD.lat(v)));w(out.Date,x.date,x.dv,v=>v);return out}
// كل قارئ مستقل يصوت. g: اثنين متفقين، r: قارئ يكول غير شي، y: قارئ واحد بس شافه
const conf=(v,L)=>{const n=L.filter(q=>q===v).length;return n>1?'g':L.length>n?'r':'y'},LV={g:'قارئين متفقين',r:'القارئين مختلفين، راجعه أول',y:'قراه قارئ واحد، راجعه'};
const iso2=v=>v.split('-').reverse().join('/');
function putHints(root,h){if(!h)return;for(const f of['Number','Date']){const q=h[f],i=root.querySelector(`[name=${f}]`);if(!q||!q.img||!i)continue;const l=i.closest('.f,.fl');let e=root.querySelector(`.hint[data-h=${f}]`);if(!e){e=document.createElement('div');e.className='hint';e.dataset.h=f;const w=document.createElement('div');w.className='hw';l.replaceWith(w);w.append(l,e)}
const dr=()=>{e.innerHTML=`${q.lv?`<span class="lv ${q.lv}">${LV[q.lv]}</span>`:''}<img src="${q.img}" alt="${f==='Date'?'صورة التاريخ من الكتاب':'صورة العدد من الكتاب'}">${q.alts.length?`<div class="alts" role="group" aria-label="${f==='Date'?'احتمالات التاريخ':'احتمالات العدد'}">${q.alts.map(v=>`<button type="button" data-v="${esc(v)}" aria-pressed="${i.value===v}"><bdi dir="ltr">${esc(f==='Date'?iso2(v):v)}</bdi></button>`).join('')}</div>`:''}`};dr();
e.onclick=x=>{const b=x.target.closest('[data-v]');if(!b)return;x.preventDefault();i.value=b.dataset.v;i.dispatchEvent(new Event('input',{bubbles:true}));l.classList.remove('need','sug');dr()};i.addEventListener('input',dr)}}
// ---------- سطر جاهز ----------
const lineOf=d=>[/أمر/.test(d.Type+d.Title)?'الأمر الإداري':'كتاب',d.Issuer,d.Number&&'ذي العدد '+d.Number,d.Date&&'في '+iso2(d.Date)].filter(Boolean).join(' ');
// ---------- ربط الكتب ----------
// كل عدد وتاريخ مذكورين جوة نص الكتاب
const CITE=/(?:المرقم[هة]?|ذي العدد|ذو العدد|بالعدد|العدد|رقم|ادار[يى]|وزار[يى]|كتاب\S*|كتب\S*|امر\S*)[^\d\n]{0,14}?\(?\s*(\d{1,6}(?:\s*\/\s*\d{1,6}){0,3})\s*\)?\s*(?:والمورخ|المورخ|المورخه)?\s*(?:في|بتاريخ)\s*\(?\s*(\d{1,4}\s*\/\s*\d{1,2}\s*\/\s*\d{1,4})/g;
let citeC=new Map;function cites(d){const t=(d.Notes||'')+'\n'+(d.Text||''),k=d.Id+t.length+d.Number;if(citeC.has(k))return citeC.get(k);const out=[],own=RD.main(RD.lat(d.Number||''));for(const m of RD.nz(t).matchAll(CITE)){const p=m[2].split(/\s*\/\s*/),v=RD.mk(p[0],p[1],p[2]),n=RD.main(m[1]);if(!v||!n||n===own||(d.Date&&v>d.Date)||out.some(o=>o.n===n&&o.v===v))continue;out.push({n,v,raw:RD.joinN(m[1])})}citeC.set(k,out);return out}
const oneOff=(a,b)=>a.length===b.length&&a.length>2&&[...a].filter((c,i)=>c!==b[i]).length===1;
function findCite(c,me){const L=live().filter(d=>d.Id!==me&&d.Number),N=d=>RD.main(RD.lat(d.Number));const a=L.filter(d=>N(d)===c.n&&d.Date===c.v);if(a.length)return[a,1];const b=L.filter(d=>(N(d)===c.n&&c.n.length>1&&d.Date&&d.Date.slice(0,4)===c.v.slice(0,4))||(d.Date===c.v&&oneOff(N(d),c.n)));return[b,0]}
function linksOf(d){const to=[],miss=[],used=new Set;for(const c of cites(d)){const[l,s]=findCite(c,d.Id);if(l.length)l.slice(0,2).forEach(x=>{if(!used.has(x.Id)){used.add(x.Id);to.push([x,s])}});else miss.push(c)}const from=live().filter(x=>x.Id!==d.Id&&!used.has(x.Id)&&d.Number&&cites(x).some(c=>findCite(c,x.Id)[0].some(y=>y.Id===d.Id)));return{to,miss:miss.slice(0,6),from}}
// ph: نسخة الموبايل، بدون زر المتابعة
function linkBox(d,ph){const{to,miss,from}=linksOf(d);if(!to.length&&!miss.length&&!from.length)return'';const b=(x,s)=>`<button class="lnk" data-a="open" data-id="${x.Id}"><b>${esc(x.Title)}</b><span class="mut sm">${esc(x.Number)} · ${fd(x.Date)}${s?'':' · محتمل'}</span></button>`;
return `<div class="links">${to.length?`<h4>يذكر هاي الكتب</h4>${to.map(([x,s])=>b(x,s)).join('')}`:''}${from.length?`<h4>مذكور بهاي الكتب</h4>${from.map(x=>b(x,1)).join('')}`:''}${miss.length?`<h4>يذكرها وما لگيتها بالأرشيف</h4>${miss.map(c=>{const it=db.Items.some(i=>RD.main(RD.lat(i.Number||''))===c.n);return `<div class="lnk miss"><span><b>العدد <bdi dir="ltr">${esc(c.raw)}</bdi></b><span class="mut sm">${fd(c.v)}</span></span>${it?'<span class="tag">بالمتابعة</span>':ph?'':`<button data-a="citeadd" data-id="${d.Id}" data-n="${esc(c.raw)}" data-v="${c.v}">ضيفه للمتابعة</button>`}</div>`}).join('')}`:''}</div>`}


// ---------- علامة على النسخة ----------
// تنكتب على الصورة نفسها، مايلة ومكررة، حتى ما تنقص أو تنمسح. النص جوة يبقى مقروء
function stamp(c,t){const x=c.getContext('2d'),W=c.width,H=c.height,m=Math.min(W,H);x.save();let s=Math.max(12,Math.round(m*.062));x.direction='rtl';x.textAlign='center';x.textBaseline='middle';const F=()=>x.font=`700 ${s}px "Segoe UI",Tahoma,"SF Arabic","Noto Sans Arabic",sans-serif`;F();const D=Math.hypot(W,H);while(x.measureText(t).width>D*.8&&s>9){s--;F()}
const w=x.measureText(t).width+s*3,h=Math.max(s*3.4,m*.3);x.translate(W/2,H/2);x.rotate(-Math.atan2(H,W)*.8);x.lineWidth=Math.max(1,s*.09);let r=0;for(let y=0;y<=D/2+h;y+=h,r++)for(const q of y?[y,-y]:[0])for(let z=(r%2)*w/2;z<=D/2+w;z+=w)for(const p of z?[z,-z]:[0]){x.strokeStyle='rgba(255,255,255,.42)';x.strokeText(t,p,q);x.fillStyle='rgba(176,32,38,.34)';x.fillText(t,p,q)}x.restore();return c}
const stampT=v=>{v=String(v||'').replace(/\s+/g,' ').trim().slice(0,70);if(!v)return'';const d=new Date,p=n=>String(n).padStart(2,'0');return `${/^(نسخة|لغرض|لأغراض)/.test(v)?v:'لغرض '+v}${/فقط/.test(v)?'':' فقط'} · \u200e${p(d.getDate())}/${p(d.getMonth()+1)}/${d.getFullYear()}`};

// ---------- البحث بالمعنى ----------
const SX=(()=>{
const nz=s=>norm(s).replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064a0-9a-z\s\/]/g,' ');
// يشيل ال التعريف والضمائر: «مباشرتي» و«المباشرة» و«مباشرة» نفس الجذر
const stem=w=>{let s=w;for(const p of['وبال','وال','بال','كال','فال','لل','ال'])if(s.startsWith(p)&&s.length-p.length>2){s=s.slice(p.length);break}if(s===w&&/^[وبل]/.test(s)&&s.length>5)s=s.slice(1);for(const p of['تها','ته','تي','تك','تنا','هم','ها','نا','ات','ون','ين','يه','ه','ي','ت'])if(s.endsWith(p)&&s.length-p.length>2){s=s.slice(0,-p.length);break}return s};
// كل فكرة وشلون الناس تحجيها، وأنواع الوثائق اللي تقابلها
const I=[[/اجازه?\s*(ال)?سو[قگ]|سياق|اسوق|رخصه/,['إجازة سوق']],[/رجوع|رجعت|رجعه|عودت|عدت |داومت|(بدي|بدا|بديت|ابدي)\S*\s+(ال)?(دوام|شغل|عمل)|باشر|مباشر|التحق|التحاق/,['مباشرة']],[/انفك|انفكاك|فك ارتباط|ترك(ت)?\s+(ال)?(دوام|شغل|عمل|مركز|وظيف)|طلعت من (ال)?(مركز|دوام|دائره|مستشفى)|غادر/,['انفكاك']],[/ترقي|ترفيع|ترفع|درج[هت]|صعد/,['ترقية']],[/علاو|زياده (ال)?راتب|راتب/,['علاوة']],[/شكر|تكريم|كرمو|ثناء|مدح/,['شكر وتقدير']],[/نقل|انتقل|انتقال|حول(و|ون)ي/,['نقل']],[/تنسيب|نسب(و|ون)ي|تكليف/,['تنسيب']],[/تعيين|تعين|توظف|اول وظيف|(ا)?ستلمت وظيف/,['تعيين']],[/تثبيت|ثبتوني|ملاك/,['تثبيت']],[/اجازه? (دراسي|دراسه)|تفرغ|اكمال دراس/,['إجازة دراسية']],[/اجاز|عطل[هت]|امومه|ولاده|وضع حمل|ما بعد الوضع|مرضي/,['إجازة']],[/سنوي[هت]|تسجيل (ال)?سيار/,['سنوية سيارة']],[/موحد|بطاق[هت]\s+(ال)?وطني|احوال مدني|هويه (ال)?احوال/,['بطاقة وطنية']],[/جواز|باسبور|سفر/,['جواز سفر']],[/سكن|عنوان (ال)?بيت/,['بطاقة سكن']],[/تموين|حصه/,['بطاقة تموينية']],[/شهاد|تخرج|دبلوم|بكلوريوس|وثيقه (ال)?(مدرس|دراس|تخرج)/,['شهادة']],[/خلاص|خدمتي|مده (ال)?خدم|سنين (ال)?خدم/,['خلاصة خدمة']],[/براء[هت]|ذمه/,['براءة ذمة']],[/زواج/,['عقد زواج']],[/تاييد|يويد|نويد/,['تأييد']],[/استثناء/,['استثناء']],[/تعهد/,['تعهد']],[/هوي[هت]/,['هوية','بطاقة وطنية']],[/صور[هت]\s+شخصي/,['صورة شخصية']]];
let ST0;const ST={has:w=>(ST0=ST0||new Set('شوكت متى شنو شني وين اين رقم عدد كتاب كتب كتابي مال مالت مالتي مالي اريد عندي عند كم شكد شكم هل هو هي هذا هاي ذاك من الى على في عن ويا الي الى اللي التي الذي كل اخر احدث اول اقدم كان چان جان صار صارت انطيني دزلي طلعلي جيب جيبلي تاريخ تاريخه بتاريخ سنه عام شهر او لو يا ما ماكو اكو قبل بعد مو لا اي بيه بيها وشنو وشوكت ومتى الجهه جهه منو كتابي الكتاب الكتب امر الامر اداري الاداري وثيقه وثائق عدده عددها رقمه رقمها رقمهن ليش شلون كلها كلهن'.split(' ').map(x=>norm(x)))).has(w)};
function parse(q,E){let k=' '+nz(q)+' ';const o={who:[],types:new Set,years:[],nums:[],words:[],order:/ (اخر|احدث|اجدد|الاخير\S*) /.test(k)?'new':/ (اول|اقدم) /.test(k)?'old':'',count:/ (كم|شكد|شكم|عددهن|عدد كتب|جم) /.test(k)};
for(const e of E||[]){const n=nz(e.Name).trim(),a=k.split(/\s+/);if(e.Kind==='car'?n.split(' ').some(w=>w.length>3&&k.includes(' '+w)||w==='كورولا'&&/كرولا|كورلا/.test(k)):a.some(w=>w===n||w==='ل'+n||w==='ب'+n||w==='و'+n)){o.who.push(e.Id);k=k.replace(new RegExp('(\\s)[لبو]?'+n+'(?=\\s)','g'),' ')}}
k=k.replace(/\d{1,2}\s*\/\s*\d{1,2}\s*\/\s*\d{4}/g,m=>{const[a,b,c]=m.split('/').map(x=>+x);o.date=`${c}-${String(b).padStart(2,'0')}-${String(a).padStart(2,'0')}`;return' '}).replace(/(عدد|العدد|رقم|المرقم)\s+(\d+)/g,(m,a,b)=>{o.nums.push(b);return' '}).replace(/\d+/g,m=>{if(/^(19[5-9]|20[0-4])\d$/.test(m))o.years.push(m);else if(m.length>1)o.nums.push(m);return' '});
for(const[r,t]of I){const m=k.match(r);if(m){t.forEach(x=>o.types.add(x));k=k.replace(new RegExp('\\S*(?:'+r.source+')\\S*','g'),' ')}}
o.words=[...new Set(k.split(/\s+/).filter(w=>w.length>2&&!ST.has(w)).map(stem))];return o}
let C=new Map;const toks=d=>{const k=d.Id+'|'+(d.Text||'').length+'|'+d.Title+d.Notes+d.Issuer+(d.Case||'')+JSON.stringify(d.X||'');let v=C.get(k);if(!v){if(C.size>4000)C=new Map;const T=s=>new Set(nz(s).split(/\s+/).filter(w=>w.length>2).map(stem));v={a:T([d.Title,d.Notes,d.Issuer,d.Case,d.Type,d.Section,...Object.values(d.X||{})].join(' ')),b:T(d.Text||'')};C.set(k,v)}return v};
// قريب بحرف واحد: غلطة كتابة أو غلطة قراءة
const nr=(a,b)=>{if(a===b)return true;if(a.length<4||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)};
const has=(S,w)=>{if(S.has(w))return 1;for(const x of S)if(x.length>3&&w.length>3&&(x.startsWith(w)||w.startsWith(x)))return .8;for(const x of S)if(nr(w,x))return .6;return 0};
function find(q,L,E){const o=typeof q==='string'?parse(q,E):q,R=[],n=o.types.size||o.nums.length||o.years.length||o.date;if(!n&&!o.words.length&&!o.who.length)return{o,l:[]};
for(const d of L){if(o.who.length&&!o.who.includes(d.Ent))continue;if(o.years.length&&!o.years.includes((d.Date||'').slice(0,4)))continue;let s=0,must=0;const t=toks(d);
if(o.date){if(d.Date===o.date)s+=8;else continue}if(o.nums.length){const m=nz(d.Number||''),h=o.nums.some(x=>new RegExp('(^|\\D)'+x+'(\\D|$)').test(m)),g=!h&&o.nums.some(x=>new RegExp('(^|\\D)'+x+'(\\D|$)').test(norm(d.Text||'')));if(h)s+=12;else if(g)s+=4;else continue}
if(o.types.size){if(o.types.has(d.Type)){s+=6;must=1}else{const ty=[...o.types].some(x=>nz(x).split(' ').every(w=>has(t.a,stem(w))===1));if(ty){s+=4;must=1}}}
let w=0;for(const x of o.words){const a=has(t.a,x),b=a?0:has(t.b,x);if(a||b)w++;s+=a*3+b*1.2}
if(o.types.size&&!must&&w<Math.max(1,o.words.length))continue;if(!o.types.size&&o.words.length&&w<Math.ceil(o.words.length*.6))continue;if(o.types.size&&o.words.length&&!w)s-=2;if(d.Old)s-=1.5;R.push([s,d])}
const D=o.order==='old'?(a,b)=>(a[1].Date||'9').localeCompare(b[1].Date||'9'):(a,b)=>(b[1].Date||'').localeCompare(a[1].Date||''),top=Math.max(0,...R.map(r=>r[0]));
return{o,l:R.filter(r=>r[0]>=top*.45).sort((a,b)=>o.order?D(a,b):b[0]-a[0]||D(a,b)).map(r=>r[1])}}
return{parse,find,stem,nz}})();

// ---------- القوائم المحفوظة ----------
const dLeft=e=>Math.round((Date.parse(e)-Date.parse(new Date().toISOString().slice(0,10)))/864e5);
const stOk=(d,s)=>({valid:()=>d.Expiry&&!d.Old&&dLeft(d.Expiry)>=0,soon:()=>d.Expiry&&!d.Old&&dLeft(d.Expiry)>=0&&dLeft(d.Expiry)<=90,exp:()=>d.Expiry&&!d.Old&&dLeft(d.Expiry)<0,old:()=>d.Old,noold:()=>!d.Old,nodate:()=>!d.Date,multi:()=>d.Pages.length>1,notes:()=>!!d.Notes,fav:()=>!!d.Fav,recent:()=>Date.now()-Date.parse(d.Created)<30*864e5}[s]||(()=>true))();
const xval=(d,id)=>d['x:'+id]??(d.X||{})[id]??'';
const FV={who:d=>d.Ent,sec:d=>d.Section,type:d=>d.Type,year:d=>(d.Date||'').slice(0,4),cs:d=>d.Case,iss:d=>d.Issuer};
const fkeys=F=>[...Object.keys(FV),...Object.keys(F).filter(k=>k.startsWith('x_'))],fget=(k,d)=>FV[k]?FV[k](d):xval(d,k.slice(2));
const fok=(F,d,skip)=>fkeys(F).every(k=>k===skip||!F[k]||fget(k,d)===F[k])&&(skip==='st'||!F.st||stOk(d,F.st))&&(!F.from||(d.Date&&d.Date>=F.from))&&(!F.to||(d.Date&&d.Date<=F.to));
const vF=v=>{try{return JSON.parse(v.F||'{}')}catch{return{}}};

// ---------- رزمة أوراق: وين يبدي كل كتاب ----------
function starts(P){const o=[0];P.forEach((t,i)=>{if(!i||String(t||'').trim().length<40)return;const h=RD.head(t),L=h.split('\n').slice(0,16).map(x=>x.trim());let s=0;if(L.filter(x=>/^(جمهوري|وزار|دائر|مديري|قطاع|مركز|مستشف|جامع|الجامع|كلي|معهد|المعهد)/.test(x)).length>1)s++;if(/العدد|امر\s*(ادار|وزار)/.test(h))s++;if(/التاريخ/.test(h))s++;if(/(^|\n)\s*ال[يى]\s*[\/:]/.test(h))s++;if(/تحيه طيبه/.test(RD.nz(t).slice(0,700)))s++;if(/(^|\n)\s*(م|الموضوع)\s*\//.test(h))s++;if(s>2)o.push(i)});return o}
