// Tiny Spreadsheet, make.fun SPEC v1
import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
class E{constructor(e){this.e=e}}
const[DV,VA,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>new E(c));
const isE=v=>v instanceof E,U=undefined,S='string',N='number',B='boolean';
class R{constructor(a,b,c,d){this.c1=Math.min(a,c);this.r1=Math.min(b,d);this.c2=Math.max(a,c);this.r2=Math.max(b,d)}}
const key=(c,r)=>c*1e3+r;
const keys=g=>{const k=[];for(let r=g.r1;r<=g.r2;r++)for(let c=g.c1;c<=g.c2;c++)k.push(key(c,r));return k};
const CMP=['=','<>','<','>','<=','>='];
function parse(src){
let T=[...src.matchAll(/\s*(\d+(?:\.\d+)?|"(?:[^"]|"")*"|[$\w]+|[<>]=|<>|\S)/g)].map(m=>m[1]),i=0;
const pk=()=>T[i],nx=()=>T[i++];
const lvl=(o,s)=>()=>{let a=s();while(o.includes(pk()))a=['o',nx(),a,s()];return a};
const ref=t=>{const m=/^\$?([A-Z])\$?(\d+)$/.exec(t);return m&&[m[1].charCodeAt(0)-64,+m[2]]};
const prim=()=>{const t=nx();
if(t=='('){const e=cmp();nx();return e}
if(t[0]=='"')return['s',t.slice(1,-1).replace(/""/g,'"')];
if(/^\d/.test(t))return['n',+t];
if(pk()=='('){nx();const a=[];if(pk()==')')nx();else do a.push(cmp());while(nx()==',');return['f',t.toUpperCase(),a]}
const p=ref(t);
if(p){if(pk()==':'){nx();const q=ref(nx());return['g',new R(p[0],p[1],q[0],q[1])]}return['r',new R(...p,...p)]}
return/^(TRUE|FALSE)$/i.test(t)?['b',t.toUpperCase()=='TRUE']:['e',NM]};
const un=()=>pk()=='-'||pk()=='+'?['u',nx(),un()]:prim();
const pct=()=>{let a=un();while(pk()=='%'){nx();a=['p',a]}return a};
const cmp=lvl(CMP,lvl(['&'],lvl(['+','-'],lvl(['*','/'],lvl(['^'],pct)))));
return cmp()}
const num=v=>{if(typeof v==N||isE(v))return v;if(typeof v==B)return+v;if(v===U)return 0;
const t=v.trim();return/^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?%?$/i.test(t)?t.endsWith('%')?t.slice(0,-1)/100:+t:VA};
const txt=v=>typeof v==S||isE(v)?v:v===U?'':typeof v==N?String(Number(v.toPrecision(15))):v?'TRUE':'FALSE';
const bool=v=>{if(typeof v==B||isE(v))return v;if(typeof v==N)return v!=0;if(v===U)return!1;
const u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:VA};
const int=v=>(v=num(v),isE(v)?v:Math.trunc(v));
const ty=v=>typeof v==N?0:typeof v==S?1:2;
const cp=(a,b)=>{if(a===U&&b===U)return 0;if(a===U)a=[0,'',!1][ty(b)];if(b===U)b=[0,'',!1][ty(a)];
const x=ty(a),y=ty(b);if(x!=y)return x-y;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const AR={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
for(const f of['SUM','AVERAGE','MIN','MAX','COUNT','CONCAT'])AR[f]=[0,1e9];
const D0=Date.UTC(1899,11,30),ok=s=>s>=61&&s<=2958465;
function solve(text){
const C={},A={},V={},out=[];
for(const l of text.split('\n')){const t=l.indexOf('\t');if(t<0)continue;
const ref=l.slice(0,t),s=l.slice(t+1),k=key(ref.charCodeAt(0)-64,+ref.slice(1));
if(s[0]=='='){A[k]=parse(s.slice(1));out.push([ref,k])}
else C[k]=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s}
const val=k=>k in A?k in V?V[k]:V[k]=V1(A[k]):C[k];
const ev=n=>{const t=n[0];let x;
if(t=='r')return val(key(n[1].c1,n[1].r1));
if(t=='u'){x=V1(n[2]);if(n[1]=='+')return x;x=num(x);return isE(x)?x:-x||0}
if(t=='p'){x=num(V1(n[1]));return isE(x)?x:x/100}
if(t=='o')return op(n[1],n[2],n[3]);
if(t=='f')return call(n[1],n[2]);
return n[1]};
const V1=n=>{const v=ev(n);return v instanceof R?VA:v};
const op=(o,l,r)=>{let a=V1(l),b;if(isE(a))return a;
if(o=='&'||CMP.includes(o)){b=V1(r);if(isE(b))return b;
if(o=='&')return txt(a)+txt(b);const d=cp(a,b);
return o=='='?!d:o=='<>'?!!d:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}
a=num(a);if(isE(a))return a;b=num(V1(r));if(isE(b))return b;
const x=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?b?a/b:DV:a==0?b==0?NU:b<0?DV:0:Math.pow(a,b);
return isE(x)||isFinite(x)?x:NU};
const rect=n=>n[0]=='r'||n[0]=='g'?n[1]:null;
const look=(v,ks,t)=>{let f=-1;const y=ty(v);
for(let i=0;i<ks.length;i++){const c=val(ks[i]);if(c===U||isE(c)||ty(c)!=y)continue;
const d=cp(c,v);if(!t){if(!d)return i}else if(d*t>0)break;else f=i}
return f};
const call=(f,a)=>{const n=AR[f];if(!n)return NM;if(a.length<n[0]||a.length>n[1])return VA;
let x,y,z,g,s='',c=0,L=[],h,w;const A1=()=>V1(a[0]);
if(f=='COUNT'){for(const e of a){g=rect(e);
if(g){for(const k of keys(g))if(typeof val(k)==N)c++}
else{x=V1(e);if(typeof x==N||typeof x==B||typeof x==S&&!isE(num(x)))c++}}return c}
if(f=='CONCAT'){for(const e of a){g=rect(e);for(const v of g?keys(g).map(val):[V1(e)]){x=txt(v);if(isE(x))return x;s+=x}}return s}
if(f=='SUM'||f=='AVERAGE'||f=='MIN'||f=='MAX'){
for(const e of a){g=rect(e);
if(g){for(const k of keys(g)){x=val(k);if(isE(x))return x;if(typeof x==N)L.push(x)}}
else{x=num(V1(e));if(isE(x))return x;L.push(x)}}
if(f=='MIN')return L.length?Math.min(...L):0;
if(f=='MAX')return L.length?Math.max(...L):0;
for(const v of L)c+=v;
return!isFinite(c)?NU:f=='SUM'?c:L.length?c/L.length:DV}
if(f=='IF'){x=bool(A1());return isE(x)?x:x?ev(a[1]):a[2]?ev(a[2]):!1}
if(f=='VLOOKUP'||f=='MATCH'){x=A1();if(isE(x))return x;if(x===U)return NA;
g=rect(a[1]);if(!g)return VA;
if(f=='MATCH'){y=a[2]?int(V1(a[2])):1;if(isE(y))return y;
if(g.r2>g.r1&&g.c2>g.c1)return NA;z=look(x,keys(g),Math.sign(y));return z<0?NA:z+1}
y=int(V1(a[2]));if(isE(y))return y;
z=a[3]?bool(V1(a[3])):!0;if(isE(z))return z;
if(y<1)return VA;if(y>g.c2-g.c1+1)return RF;
z=look(x,keys(new R(g.c1,g.r1,g.c1,g.r2)),z?1:0);
return z<0?NA:val(key(g.c1+y-1,g.r1+z))}
if(f=='INDEX'){g=rect(a[0]);if(!g)return VA;
h=g.r2-g.r1+1;w=g.c2-g.c1+1;x=int(V1(a[1]));if(isE(x))return x;
if(a[2]){y=int(V1(a[2]));if(isE(y))return y}else if(h==1&&w>1)y=x,x=1;else y=1;
return x<1||y<1?VA:x>h||y>w?RF:val(key(g.c1+y-1,g.r1+x-1))}
if(f=='LEFT'||f=='RIGHT'){x=txt(A1());if(isE(x))return x;
y=a[1]?int(V1(a[1])):1;if(isE(y))return y;if(y<0)return VA;
return f=='LEFT'?x.slice(0,y):x.slice(Math.max(0,x.length-y))}
if(f=='LEN'){x=txt(A1());return isE(x)?x:x.length}
if(f=='DATE'){for(const e of a){x=int(V1(e));if(isE(x))return x;L.push(x)}
[x,y,z]=L;if(x<1900||x>9999)return NU;
s=(Date.UTC(x,y-1,z)-D0)/864e5;return ok(s)?s:NU}
x=num(A1());if(isE(x))return x;x=Math.floor(x);if(!ok(x))return NU;
const d=new Date(D0+x*864e5);
return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()};
const F=Object.keys(A).map(Number),dep={};
for(const k of F){const rs=[],walk=n=>n instanceof R?rs.push(n):Array.isArray(n)&&n.forEach(walk);walk(A[k]);
dep[k]=F.filter(f=>{const c=f/1e3|0,r=f%1e3;return rs.some(g=>c>=g.c1&&c<=g.c2&&r>=g.r1&&r<=g.r2)})}
for(const k of F){const seen=new Set,st=[...dep[k]];
while(st.length){const u=st.pop();if(u==k){V[k]=CI;break}if(!seen.has(u)){seen.add(u);st.push(...dep[u])}}}
return out.map(([ref,k])=>{let v;try{v=val(k)}catch{v=VA}
return ref+'\t'+(v===U?'0':isE(v)?v.e:typeof v==B?v?'TRUE':'FALSE':typeof v==S?JSON.stringify(v):String(v||0))+'\n'}).join('')}
for(const id of readdirSync(I).sort()){
const t=readFileSync(`${I}/${id}/workbook.txt`,'utf8');
mkdirSync(`${O}/${id}`,{recursive:true});writeFileSync(`${O}/${id}/values.txt`,solve(t))}
