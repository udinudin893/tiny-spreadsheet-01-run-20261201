import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=x=>({e:x}),e=v=>v?.e!==undefined,f=x=>isFinite(x)?x:E('#NUM!'),k=v=>typeof v=='number'?0:typeof v=='string'?1:2,X=v=>{if(e(v))throw v;return v};
const E0=-2209161600000;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function A(s){let t=[],m,i=0,g=[];T.lastIndex=0;while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);
const o=v=>t[i]&&t[i][5]==v;
const n=(x,y)=>()=>{let a=x();while(t[i]&&y.includes(t[i][5])){let h=t[i++][5];a=['b',h,a,x()]}return a};
const q=()=>{let x=t[i++];
if(x[1])return['n',+x[1]];
if(x[2])return['n',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){let s=x[3].replaceAll('$','').split(':'),a=s[0],b=s[1]||a,u=a.charCodeAt(0)-64,v=+a.slice(1),w=b.charCodeAt(0)-64,z=+b.slice(1),n=!s[1]?['r',u,v]:['R',Math.min(u,w),Math.min(v,z),Math.max(u,w),Math.max(v,z)];g.push(n);return n}
if(x[4]){let w=x[4].toUpperCase();if(o('(')){i++;let a=[];if(!o(')')){a.push(d());for(;o(',');a.push(d()))i++}i++;return['f',w,a]}return w=='TRUE'||w=='FALSE'?['n',w=='TRUE']:['w',w]}
if(x[5]=='('){let a=d();i++;return a}throw 0};
const u=()=>{let a=o('-')||o('+')?['u',t[i++][5],u()]:q();while(o('%')){i++;a=['%',a]}return a};
let d=u;for(let y of['^','*/','+-','&',['=','<>','<','>','<=','>=']])d=n(d,y);
return[d(),g]}
const N=v=>{if(typeof v!='string'){if(e(v))return v;return+v||0}let m=R.exec(v);return m?+m[1]*(m[2]?.01:1):E('#VALUE!')};
const S=v=>{if(typeof v=='string')return v;if(e(v))return v;return v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
const B=v=>{if(typeof v=='string'){let u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??E('#VALUE!')}if(e(v))return v;return v===null?false:!!v};
const J=(a,b)=>{if(a===null)a=[0,'',false][k(b)];if(b===null)b=[0,'',false][k(a)];let r=k(a)-k(b);if(r)return r;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
function W(text){
let M={},F2=[];
for(let ln of text.split('\n')){if(!ln)continue;let[r,s]=ln.split('\t'),c=r.charCodeAt(0)-64,w=+r.slice(1),x={c,w,rf:r};
if(s[0]=='='){[x.a,x.dp]=A(s.slice(1))}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[w*32+c]=x;if(x.a)F2.push(x)}
const Q=n=>n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null;
const RQ=n=>Q(n)||(()=>{throw E('#VALUE!')})();
const dp=x=>{let s=new Set();for(let n of x.dp){let q=Q(n);for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){let y=M[r*32+c];y?.a&&s.add(y)}}return s};
for(let x of F2){let s=[x],q=[...(x.ds||(x.ds=dp(x)))];while(q.length){let y=q.pop();if(y===x){x.cc=1;break}if(!s.includes(y)){s.push(y);q.push(...(y.ds||(y.ds=dp(y))))}}}
const V=(c,r)=>{let x=M[r*32+c];return!x?null:!x.a?x.v:x.cc?E('#CIRC!'):x.v===undefined?x.v=ev(x.a):x.v};
const CL=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const NM=a=>{let o=[];for(let n of a){let q=Q(n);if(q){for(let v of CL(q)){if(e(v))throw v;typeof v=='number'&&o.push(v)}}else o.push(X(N(ev(n))))}return o};
const WH=v=>Math.trunc(X(v));
const LK=(v,l,t)=>{let z=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x===null||e(x)||k(x)!=k(v))continue;let o=J(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return i;z=i}else if(t)break}return z};
const SD=(a,l)=>{let t=X(S(ev(a[0])));let n=a[1]?WH(N(ev(a[1]))):1;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const PT=(a,i)=>{let n=Math.floor(X(N(ev(a[0]))));if(n<61||n>2958465)return E('#NUM!');return+new Date(E0+n*864e5).toISOString().slice(0,10).split('-')[i]};
const AR=(l,h,g)=>a=>a.length<l||a.length>h?E('#VALUE!'):g(a);
const EX=(a,h)=>{let x=NM(a),m=x.length?x[0]:0;for(let y of x)if(h?y>m:y<m)m=y;return m};
const U={
SUM:a=>f(NM(a).reduce((s,y)=>s+y,0)),
AVERAGE:a=>{let x=NM(a);return x.length?f(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!')},
MIN:a=>EX(a,0),MAX:a=>EX(a,1),
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q){for(let v of CL(q))n+=typeof v=='number'}else{let v=ev(x);n+=typeof v=='string'?!e(N(v)):typeof v!='object'}}return n},
IF:AR(2,3,a=>{let c=X(B(ev(a[0])));return c?ev(a[1]):a[2]?ev(a[2]):false}),
VLOOKUP:AR(3,4,a=>{let v=X(ev(a[0]));if(v===null)return E('#N/A');let q=RQ(a[1]);let c=WH(N(ev(a[2])));let p=a[3]?X(B(ev(a[3]))):true;if(c<1||c>q[3]-q[1]+1)return E(c<1?'#VALUE!':'#REF!');let l=LK(v,CL(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(l<0)return E('#N/A');return V(q[1]+c-1,q[2]+l)}),
INDEX:AR(2,3,a=>{let q=RQ(a[0]);let r=WH(N(ev(a[1])));let c=a[2]?WH(N(ev(a[2]))):1;if(!a[2]&&q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(r<1||c<1?'#VALUE!':'#REF!');return V(q[1]+c-1,q[2]+r-1)}),
MATCH:AR(2,3,a=>{let v=X(ev(a[0]));if(v===null)return E('#N/A');let q=RQ(a[1]);let t=a[2]?Math.sign(WH(N(ev(a[2])))):1;if(q[2]!=q[4]&&q[1]!=q[3])return E('#N/A');let l=LK(v,CL(q),t);return l<0?E('#N/A'):l+1}),
CONCAT:a=>{let s='';for(let n of a){let q=Q(n);for(let v of q?CL(q):[ev(n)])s+=X(S(v))}return s},
LEFT:AR(1,2,a=>SD(a,1)),RIGHT:AR(1,2,a=>SD(a,0)),
LEN:AR(1,1,a=>X(S(ev(a[0]))).length),
DATE:AR(3,3,a=>{let[y,m,d]=a.map(n=>WH(N(ev(n))));let s=(new Date(0).setUTCFullYear(y,m-1,d)-E0)/864e5;return y>=1900&&y<=9999&&s>=61&&s<=2958465?s:E('#NUM!')}),
YEAR:AR(1,1,a=>PT(a,0)),MONTH:AR(1,1,a=>PT(a,1)),DAY:AR(1,1,a=>PT(a,2))};
function ev(n){
switch(n[0]){
case'n':return n[1];
case'r':return V(n[1],n[2]);
case'R':return E('#VALUE!');
case'w':return E('#NAME?');
case'u':{if(n[1]=='+')return ev(n[2]);let x=N(ev(n[2]));return e(x)?x:-x||0}
case'%':{let x=N(ev(n[1]));return e(x)?x:x/100}
case'f':{let g=U[n[1]]||(a=>E('#NAME?'));try{return g(n[2])}catch(v){return e(v)?v:E('#VALUE!')}}
case'b':{let o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){let s=S(a),t=e(s)?s:S(b);return e(t)?t:s+t}
if(!'+-*/^&'.includes(o)){if(e(a)||e(b))return e(a)?a:b;let r=J(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
let x=N(a),y=N(b);if(e(x)||e(y))return e(x)?x:y;
if(o=='+'||o=='-'||o=='*')return f(o=='+'?x+y:o=='-'?x-y:x*y);
if(o=='/')return y==0?E('#DIV/0!'):f(x/y);
let p=x==0?(y==0?E('#NUM!'):y<0?E('#DIV/0!'):0):x**y;return e(p)?p:isNaN(p)?E('#NUM!'):f(p)}}}
const FM=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v===null?'0':String(v||0);
return F2.map(x=>x.rf+'\t'+FM(V(x.c,x.w))+'\n').join('')}
for(let id of fs.readdirSync(I).sort()){
let t=fs.readFileSync(I+'/'+id+'/workbook.txt')+'',o='';
try{o=W(t)}catch(_){}
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',o)}
