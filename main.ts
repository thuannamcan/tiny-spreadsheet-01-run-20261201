import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output';
const Q=c=>({e:c}),V=Q('#VALUE!'),U=Q('#NUM!'),NA=Q('#N/A'),D0=Q('#DIV/0!'),RF=Q('#REF!'),NM=Q('#NAME?'),EP=Date.UTC(1899,11,30);
const X=v=>v&&typeof v=='object'&&typeof v.e=='string';
const R=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(\.\d+)?)|("([^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(:\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const C=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){
const t=[];let a=0;T.lastIndex=0;
while(a<src.length){const m=T.exec(src);if(!m)break;a=T.lastIndex;
const j=m[1]!==undefined||m[3]!==undefined?0:m[5]!==undefined?1:m[7]!==undefined?2:3;
t.push([j,j===0?(m[1]!==undefined?+m[1]:m[3].slice(1,-1).replaceAll('""','"')):j===1?m[5].replaceAll('$',''):j===2?m[7].toUpperCase():m[8]]);}
let i=0;const o=v=>t[i]?.[0]===3&&t[i][1]===v,ex=v=>{if(!o(v))throw 0;i++;};
const b=(n,s)=>()=>{let x=n();while(t[i]?.[0]===3&&s.includes(t[i][1])){x=[5,t[i++][1],x,n()];}return x;};
function pr(){const u=t[i++];if(!u)throw 0;
if(u[0]===0)return u;
if(u[0]===1){const p=u[1].split(':'),a=C(p[0]);if(p.length<2)return[7,a[0],a[1]];const c=C(p[1]);return[8,Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])];}
if(u[0]===2){if(o('(')){i++;const g=[];if(!o(')')){g.push(cm());while(o(',')){i++;g.push(cm());}}ex(')');return[4,u[1],g];}return u[1]==='TRUE'?[0,true]:u[1]==='FALSE'?[0,false]:[9,u[1]];}
if(u[1]==='('){const e=cm();ex(')');return e;}throw 0;}
const pc=()=>{let x=o('-')||o('+')?[10,t[i++][1],pc()]:pr();while(o('%')){i++;x=[11,x];}return x;};
const pw=b(pc,'^'),md=b(pw,'*/'),sm=b(md,'+-'),cc=b(sm,'&'),cm=b(cc,'=<><><=>=');
const y=cm();if(i<t.length)throw 0;return y;}
function N(t,s,g){if(t[0]===7)return s.push(t);if(t[0]===8)return g.push(t);for(const a of t[0]===5?[t[2],t[3]]:t[0]===10?[t[2]]:t[0]===11?[t[1]]:t[0]===4?t[2]:[])N(a,s,g);}
const Y=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
function evW(text){
const at={};
for(const l of text.split('\n')){if(!l)continue;const b=l.indexOf('\t'),c=l.charCodeAt(0)-64,r=+l.slice(1,b),x=l.slice(b+1),f=x.startsWith('=');at[r*32+c]={f:l.slice(0,b),c,r,x,o:f,a:f?P(x.slice(1)):null,v:f?undefined:Y(x)};}
const fs=Object.values(at).filter(z=>z.o);
for(const f of fs){const s=[],g=[];N(f.a,s,g);const u=new Set();
for(const q of s){const h=at[q[2]*32+q[1]];if(h&&h.o)u.add(h);}
for(const q of g)for(const h of fs)if(h.c>=q[1]&&h.c<=q[3]&&h.r>=q[2]&&h.r<=q[4])u.add(h);
f.d=[...u];}
const ci=new Set();
for(const f of fs){const sn=new Set([f]);const go=v=>v.d.some(w=>w===f||!sn.has(w)&&sn.add(w)&&go(w));if(go(f))ci.add(f);}
const fn=x=>Number.isFinite(x)?x:U;
const cv=(c,r)=>{const z=at[r*32+c];if(!z)return null;if(!z.o)return z.v;if(ci.has(z))return Q('#CIRC!');if(z.v===undefined)z.v=ev(z.a)??0;return z.v;};
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;const m=R.exec(v);return m===null?V:m[4]==='%'?+m[1]/100:+m[1];};
const tx=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tb=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v;
const od=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return Math.sign(a-b);};
const st=(a,b)=>a!==null&&b!==null&&!X(a)&&!X(b)&&typeof a===typeof b;
const rc=n=>n[0]===8?[n[1],n[2],n[3],n[4]]:n[0]===7?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nm=a=>{const o=[];for(const z of a){const q=rc(z);if(q!==null){for(const v of co(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tn(ev(z));if(X(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const wh=v=>X(v)?v:Math.trunc(v),W=z=>wh(tn(ev(z)));
const G=(a,f)=>{const x=nm(a);return X(x)?x:f(x);},S=x=>x.reduce((s,v)=>s+v,0);
function sd(a,l){const t=tx(ev(a[0]));if(X(t))return t;const n=a.length===2?W(a[1]):1;if(X(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n);}
function pt(a,k){const n=W(a[0]);if(X(n))return n;if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const F={
SUM:a=>G(a,x=>fn(S(x))),
AVERAGE:a=>G(a,x=>x.length?fn(S(x)/x.length):D0),
MIN:a=>G(a,x=>x.length?Math.min(...x):0),
MAX:a=>G(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const z of a){const q=rc(z);if(q!==null){for(const v of co(q))if(typeof v=='number')n++;continue;}const v=ev(z);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&R.test(v)))n++;}return n;},
IF:a=>{const c=tb(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;const c=W(a[2]);if(X(c))return c;const p=a.length===4?tb(ev(a[3])):true;if(X(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return RF;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let r=W(a[1]);if(X(r))return r;let c=1;if(a.length===3){c=W(a[2]);if(X(c))return c;}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return RF;return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(X(v))return v;if(v===null)return NA;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=W(a[2]);if(X(t))return t;t=Math.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=lk(v,co(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const z of a){const q=rc(z);for(const v of q!==null?co(q):[ev(z)]){const t=tx(v);if(X(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{const t=tx(ev(a[0]));return X(t)?t:t.length;},
DATE:a=>{const y=W(a[0]),m=W(a[1]),d=W(a[2]),e=[y,m,d].find(X);if(e)return e;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:U;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const AR={IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11'};
function ev(n){switch(n[0]){
case 0:return n[1];case 7:return cv(n[1],n[2]);case 8:return V;case 9:return NM;
case 10:{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return X(x)?x:x?-x:0;}
case 11:{const x=tn(ev(n[1]));return X(x)?x:x/100;}
case 4:{const g=AR[n[1]];if(g&&(n[2].length<g[0]||n[2].length>g[1]))return V;return(F[n[1]]||(_=>NM))(n[2]);}
case 5:return bn(n[1],ev(n[2]),ev(n[3]));}throw 0;}
function bn(op,a,b){if(op==='&'){const s=tx(a);if(X(s))return s;const t=tx(b);return X(t)?t:s+t;}
if('+-*/^'.includes(op)){const x=tn(a);if(X(x))return x;const y=tn(b);if(X(y))return y;
if(op==='+')return fn(x+y);if(op==='-')return fn(x-y);if(op==='*')return fn(x*y);
if(op==='/')return y===0?D0:fn(x/y);
if(x===0)return y===0?U:y<0?D0:0;
const p=Math.pow(x,y);return Number.isNaN(p)?U:fn(p);}
if(X(a))return a;if(X(b))return b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':v+'';
return fs.map(z=>[z.f,fm(cv(z.c,z.r))]);}
for(const id of fs.readdirSync(I).sort()){const o=evW(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o.map(([r,v])=>r+'\t'+v+'\n').join(''));}