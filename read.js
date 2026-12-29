'use strict';
// يحول نص الكتاب (نسخة الذكاء) إلى حقول. بدون ذكاء، حتى نفس النص يطلع نفس الجواب
const RD=(()=>{
const lat=s=>String(s??'').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-0x660).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-0x6f0);
const nz=s=>lat(s).replace(/[\u064B-\u065F\u0670\u0640\u200e\u200f\u202a-\u202e]/g,'').replace(/[أإآٱ]/g,'ا').replace(/[ىی]/g,'ي').replace(/ک/g,'ك').replace(/ة/g,'ه').replace(/[ \t]+/g,' ');
// بعض النماذج تكتب كلشي بسطر واحد: نرجع الأسطر
const lines=t=>{t=String(t??'');if((t.slice(0,600).match(/\n/g)||[]).length>4)return t;const i=t.search(/تحية طيبة|استناد|السلام عليكم|[إا]شارة/),c=i>40?i:600;return t.slice(0,c).replace(/\s+(?=(?:جمهورية|وزارة|دائرة|مديرية|مستشفى|قطاع|مركز|قسم|شعبة|جامعة|الجامعة|كلية|المعهد|هيئة|مكتب|العدد|التاريخ|[إا]لى\s*\/|م\s*\/|الموضوع|[أا]مر\s*[إاأ]?دار|[أا]مر\s*وزار|Ministry|Iraqi|Republic|Ref|تأسست|Founded)(?=[\s:\/]|$)?)/g,'\n')+'\n'+t.slice(c)};
// الترويسة: كل شي قبل متن الكتاب
const head=t=>{const k=nz(lines(t)),i=k.search(/تحيه طيبه|استناد|السلام عليكم|اشاره ?ال|لاحقا|نويد لكم|نؤيد|بناء ?ا? على|بعد تدقيق|اولا/);return k.slice(0,i>40?i:700)};
const DATE=/(\d{1,4})\s*[\/\\\-.]\s*(\d{1,2})\s*[\/\\\-.]\s*(\d{1,4})/g;
function mk(a,b,c){let y,m=+b,d;if(+a>31){y=+a;d=+c}else if(+c>31){y=+c;d=+a}else return'';if(y<1950||y>2035||!d||d>31)return'';if(m>12&&d<=12)[m,d]=[d,m];if(!m||m>12)return'';const t=new Date(Date.UTC(y,m-1,d));return t.getUTCDate()===d?t.toISOString().slice(0,10):''}
function dates(t){const h=head(t),A=[];for(const m of h.matchAll(DATE)){const v=mk(m[1],m[2],m[3]);if(v)A.push([v,m.index,m[0].length])}const L=[...h.matchAll(/ا?لت?[اا]?ن?ريخ|التاريخ|الناريخ|تاريخ/g)].map(m=>m.index);if(!A.length)return'';if(!L.length)return A[0][0];let b=A[0],bd=1e9;for(const a of A)for(const l of L){const d=a[1]>=l?a[1]-l:(l-a[1]-a[2])+6;if(d<bd){bd=d;b=a}}return bd<60?b[0]:''}
// عدد بأكثر من جزء: الرقم المتسلسل آخر شي، مثل 7/27/9058
const joinN=s=>{const g=s.split(/\s*[\/\\]\s*/).filter(Boolean);return g.length>1&&g[0].length>=g[g.length-1].length&&g[0].length>2?g.reverse().join('/'):g.join('/')};
const main=n=>{const g=String(n).match(/\d+/g)||[];return g.reduce((a,b)=>b.length>=a.length?b:a,'')};
function number(t){let h=head(t).replace(DATE,(x,a,b,c)=>mk(a,b,c)?' # ':x).replace(/(founded|تاسست)\s*19\d\d/gi,' ').replace(/19\d\d\s*(founded|تاسست)/gi,' ').replace(/20\d\d ?م/g,' ');const N='(\\d{1,6}(?:\\s*[\\/\\\\]\\s*\\d{1,6}){0,3})',P=[new RegExp(N+'\\s*\\/\\s*\\n?\\s*العدد'),new RegExp('(?:العدد|العدر|القدد)\\s*[:\\/\\-.؛]*\\s*'+N),new RegExp('العدد\\s*[:\\/\\-.؛]*\\s*(?:ال?ت?اريخ|التاريخ)\\s*[:\\/]*\\s*(?:#\\s*)?'+N),new RegExp('(?:امر\\s*ادار[يى]|امر\\s*وزار[يى]|قرار)\\s*(?:رقم|المرقم)?\\s*[:(\\/]*\\s*'+N),new RegExp(N+'\\s*[:\\/]*\\s*\\n?\\s*(?:العدد)'),new RegExp(N+'\\s*\\n?\\s*(?:امر\\s*ادار[يى]|امر\\s*وزار[يى])')];for(const p of P){const m=h.match(p);if(m&&main(m[1]).length>1)return joinN(m[1])}const L=(h.replace(/(?:ذي العدد|المرقم)\s*\(?\s*\d+/g,' ').match(/(?<![\d\/])\d{3,6}(?![\d\/])/g)||[]).filter(x=>x!=='1920'&&!/^20[12]\d$/.test(x));return L.length===1?L[0]:''}
const ORG=/^(وزاره|دائره|مديريه|مستشف[يى]|قطاع|مركز|جامعه|الجامعه|كليه|المعهد|معهد|هيئه|مكتب|قسم|شعبه|جمعيه|مصرف)/;
function issuer(t){t=lines(t);const k=nz(t).split('\n'),r=t.normalize('NFC').split('\n');let cut=k.findIndex(l=>/^\s*(ال[يى]\s*[\/:]|ال[يى]$|تحيه|م\s*\/|استناد|الموضوع)/.test(l));if(cut<0)cut=12;const L=[];for(let i=0;i<Math.min(cut,16,k.length);i++){const l=k[i].trim();if(ORG.test(l)&&!/\d{3}/.test(l)&&l.length<70)L.push([l,r[i].trim().replace(/[:\/\s]+$/,'')])}if(!L.length)return'';const big=L.filter(x=>!/^(قسم|شعبه|وزاره)/.test(x[0]));return(big.length?big[big.length-1]:L[L.length-1])[1].replace(/[\u200e\u200f\u202a-\u202e\u064B-\u065F]/g,'').replace(/[^\u0621-\u064a\s\/].*$/,'').trim()}
function subject(t){const k=nz(lines(t)),m=k.match(/(?:^|\n)\s*(?:م|الموضوع)\s*\/\s*\n?\s*([^\n]{3,70})/)||k.match(/\/\s*\n?\s*الموضوع\s*\/?\s*\n?\s*([^\n]{3,60})/)||k.match(/([^\n\/]{3,40})\/\s*(?:الموضوع|م)\s*(?:\n|$)/);return m?m[1].replace(/تحيه.*/,'').trim():''}
// النوع والقسم: الموضوع أول، وبعده فعل القرار بالمتن
const KW=[['انفكاك','كتب وظيفية',/انفك/],['مباشرة','كتب وظيفية',/(^|\s|\n|و)(مباشر|باشر)/],['تنسيب','كتب وظيفية',/تنسيب/],['تعيين','كتب وظيفية',/تعيين/],['ترقية','علاوات وترقيات',/ترقي|ترفيع|ترفع/],['علاوة','علاوات وترقيات',/علاو/],['إجازة','كتب وظيفية',/اجازه|منحها? ?اجاز/],['شكر وتقدير','كتب وظيفية',/شكر وتقدير|كتاب شكر|نثمن/],['نقل','كتب وظيفية',/تقرر نقل|نقل (معاون|الموظف|م\.|السيد|خدمات)|م ?\/ ?نقل/],['شهادة','شهادات ودراسة',/شهاده تخرج|وثيقه تخرج|تخرج/]];
const CARD=[['بطاقة وطنية','مستمسكات',/IDIRQ|البطاقه الوطنيه|بطاقه وطنيه/],['جواز سفر','مستمسكات',/P<IRQ|جواز سفر|passport/i],['بطاقة سكن','مستمسكات',/بطاقه سكن|معلومات السكن/],['بطاقة تموينية','مستمسكات',/التموينيه/]];
const STUD=/الطالب|الطلبه|شوون الطلبه|شؤون الطلبه|المرحله الاول|القبول المركزي|تصديق شهاده|وثيقه مدرسيه/;
function kind(t,known){const k=nz(lines(t)),s=nz(subject(t)),pick=x=>x&&(!known||known.includes(x[0]))?x:x?['أمر إداري',x[1]]:null,F=l=>KW.find(x=>x[2].test(l));let r=CARD.find(x=>x[2].test(k.slice(0,900)));if(r)return r;if(/خلاصه خدمه/.test(k.slice(0,900)))return['خلاصة خدمة','علاوات وترقيات'];if(/(^|\n)\W*تعهد/.test(k.slice(0,700)))return['تعهد','كتب وظيفية'];if(STUD.test(k.slice(0,1500))&&!/معاون طبي|الموظف/.test(k))return[/نقل|انتقال/.test(k)?'نقل':/شهاده|وثيقه/.test(s)?'شهادة':'أخرى','شهادات ودراسة'];
if(s){const i=KW.map(x=>[s.search(x[2]),x]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0])[0];if(i)return pick(i[1]);if(/راتب/.test(s))return['أخرى','علاوات وترقيات'];if(/تاييد/.test(s))return['أخرى','كتب وظيفية']}
const b=k.slice(head(t).length),m=b.match(/(تقرر|قررنا|يرجى|تقرير)\s*:?([^]{0,120})/);r=m&&F(m[2]);if(r)return pick(r);r=F(b.slice(0,600));if(r)return pick(r);if(/امر\s*(ادار|وزار)/.test(k.slice(0,900)))return['أمر إداري','كتب وظيفية'];return null}
// كل تواريخ النص، للمقارنة ويا قارئ الأرقام
const allD=t=>{const c={};for(const m of lat(t).matchAll(DATE)){const v=mk(m[1],m[2],m[3]);if(v)c[v]=(c[v]||0)+1}return c};
// يجمع رأي قارئ الأرقام (dg) ونص الذكاء. nOk/dOk: الاثنين متفقين
function fuse(dg,t,h,DG,tes='',W=[1.3,.7]){const ts=[t,h].filter(Boolean),ln=ts.map(number).filter(Boolean),ld=ts.map(dates).filter(Boolean),all=allD(t),out={num:'',date:'',nOk:false,dOk:false};
const D={};for(const[c,v]of dg.date)D[v]=c;const top=Math.max(-99,...Object.values(D));let b=null;for(const v of new Set([...Object.keys(D),...ld])){let s=v in D?D[v]-top:-5;if(ld.includes(v))s+=W[0];else if(all[v])s+=W[1];if(!b||s>b[0])b=[s,v]}
if(b){out.date=b[1];out.dOk=!!dg.date[0]&&dg.date[0][1]===b[1]&&ld.includes(b[1])}
const n=dg.num[0],L=ln[0]||'';if(n&&(n[0]>=1.05||!L||main(L).length<main(n[1]).length)){const p=n[1].split('/');out.num=p.length>1&&p[0].length>=p[p.length-1].length&&p[0].length>2?p.reverse().join('/'):n[1]}else out.num=L;out.nOk=!!n&&!!L&&main(n[1])===main(L);if(out.nOk)out.num=L;
// قارئ مستقل ثاني (tes) شاف نفس اللي بالنص: هذا مطبوع وواضح
const mL=main(L),k=lat(tes||'');if(mL.length>1&&(new RegExp('(^|\\D)'+mL+'(\\D|$)').test(k)||(!tes&&mL.length>2&&new RegExp('(^|[^0-9])'+mL+'([^0-9]|$)').test(t)&&n&&n[2]<.6)))out.num=L;if(ld[0]&&tes&&allD(tes)[ld[0]]&&dates(tes)===ld[0])out.date=ld[0];return out}
return{fuse,lines,lat,nz,head,dates,number,issuer,subject,kind,main,joinN,mk}})();
if(typeof module!=='undefined')module.exports=RD;
