import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[DV,VV,RV,NV,AV,UV,CV]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const ie=v=>v&&typeof v=='object',cv=s=>({c:s.charCodeAt(0)-64,r:+s.slice(1)}),DS=Date.UTC(1899,11,30);
const nn=v=>typeof v=='number',bb=v=>typeof v=='boolean',ss=v=>typeof v=='string';
const co=s=>{if(s[0]=="'")return s.slice(1);if(/^-?\d+(\.\d+)?$/.test(s))return+s;if(s=='TRUE'||s=='FALSE')return s=='TRUE';return s;};
const pw=t=>t.split('\n').filter(Boolean).map(l=>{const[d,x]=l.split('\t');return{d,c:d.charCodeAt(0)-64,r:+d.slice(1),x};});
const TR=/\s*(?:(\d+\.?\d*|\.\d+)|"((?:""|[^"])*)"|(\$?[A-Z]\$?[1-9]\d{0,2}(?![\w.]))|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[():,+\-*/^%&=<>]))/y;
function tk(s){const o=[];let a=0;TR.lastIndex=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]!=null?[0,m[2].replaceAll('""','"')]:m[3]?[1,m[3].replaceAll('$','')]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);}return o;}
function pf(s,L){const z=tk(s);let i=0;const is=v=>z[i]?.[0]==3&&z[i][1]==v,bi=(n,o)=>()=>{let a=n(),q;while((q=z[i])&&q[0]==3&&o.includes(q[1])){i++;a={k:0,o:q[1],a,b:n()};}return a;};
const mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
function pr(){const q=z[i++];if(q[0]==0)return{k:1,v:q[1]};if(q[0]==1){const a=cv(q[1]);let n;if(is(':')){i++;const b=pr();n={k:3,c1:mn(a.c,b.c),r1:mn(a.r,b.r),c2:mx(a.c,b.c),r2:mx(a.r,b.r)};}else n={k:2,...a,c1:a.c,r1:a.r,c2:a.c,r2:a.r};L.push(n);return n;}if(q[0]==2){if(is('(')){i++;const a=[];while(!is(')')){a.push(cm());if(is(','))i++;else break;}if(!is(')'))throw 0;i++;return{k:4,n:q[1],a};}return{k:q[1]=='TRUE'||q[1]=='FALSE'?1:5,v:q[1]=='TRUE'};}if(q[0]==3&&q[1]=='('){const x=cm();if(!is(')'))throw 0;i++;return x;}throw 0;}
const pc=()=>{let a;if(is('-')|is('+')){const o=z[i++][1];a={k:6,o,a:pc()};}else a=pr();while(is('%')){i++;a={k:7,a};}return a;};
let cm=pc;for(const o of['^','*/','+-','&','= <> < > <= >='])cm=bi(cm,o);
const t=cm();if(i<z.length)throw 0;return t;}
let at,F,ci;
const dp=f=>{const s=new Set();for(const q of f.R){if(q.k==2){const x=at[q.r*32+q.c];if(x?.g)s.add(x);}else for(const x of F)if(x.c>=q.c1&&x.c<=q.c2&&x.r>=q.r1&&x.r<=q.r2)s.add(x);}return s;};
const vl=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.g)return x.v;if(ci.has(x))throw CV;if(x.v==null)try{x.v=ev(x.a)??0}catch(e){x.v=e}if(ie(x.v))throw x.v;return x.v;};
function ms(cs){at={};for(const cl of cs){const g=cl.x[0]=='=';let L;cl.g=g;cl.a=g?pf(cl.x.slice(1),L=[]):null;cl.R=L;cl.v=g?undefined:co(cl.x);at[cl.r*32+cl.c]=cl;}
F=Object.values(at).filter(x=>x.g);
ci=new Set();for(const f of F){const sn=new Set(),st=[...dp(f)];while(st.length){const w=st.pop();if(w===f){ci.add(f);break;}if(sn.has(w))continue;sn.add(w);st.push(...dp(w));}}
return{valueOf(d){const{c,r}=cv(d);try{return vl(c,r)}catch(e){return e}}};};
const N=v=>{if(nn(v))return v;if(v==null)return 0;if(bb(v))return v?1:0;let s=v.trim(),p=s.at(-1)=='%';if(p)s=s.slice(0,-1).trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))throw VV;return p?+s/100:+s;};
const T=v=>ss(v)?v:v==null?'':bb(v)?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const J=v=>bb(v)?v:v==null?false:nn(v)?v!==0:/^(true|false)$/i.test(v)?/^t/i.test(v):(()=>{throw VV})();
const rk=v=>nn(v)?0:ss(v)?1:2,Z=(v,w)=>v==null?(rk(w)==0?0:rk(w)==1?'':false):v;
const od=(a,b)=>{a=Z(a,b);b=Z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const rc=n=>n.k>1&&n.k<4?n:null;
const cq=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){try{o.push(vl(c,r))}catch(e){o.push(e)}}return o;};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cq(q)){if(ie(v))throw v;if(nn(v))o.push(v);}}else o.push(N(ev(x)));}return o;};
const lk=(v,l,t)=>{let f=-1,k=0;for(const x of l){if(x==null||v==null||ie(x)||ie(v)||rk(x)!=rk(v)){k++;continue;}const o=od(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;k++;}return f;};
const fi=v=>{if(!isFinite(v))throw UV;return v;};
const C=(a,l,h)=>{if(a.length<l||a.length>h)throw VV;},A=(a,i)=>Math.trunc(N(ev(a[i])));
function sd(a,l){C(a,1,2);const t=T(ev(a[0]));const n=a.length==2?A(a,1):1;if(n<0)throw VV;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){C(a,1,1);const n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)throw UV;const d=new Date(DS+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const FN={
SUM:a=>fi(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{const x=ns(a);if(!x.length)throw DV;return fi(x.reduce((s,v)=>s+v,0)/x.length);},
MIN:a=>{const x=ns(a);return x.length?Math.min(...x):0;},
MAX:a=>{const x=ns(a);return x.length?Math.max(...x):0;},
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cq(q))if(nn(v))n++;continue;}try{const v=ev(x);if(nn(v)||bb(v))n++;else if(ss(v)){N(v);n++;}}catch(e){}}return n;},
IF:a=>{C(a,2,3);if(J(ev(a[0])))return ev(a[1]);return a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{C(a,3,4);const v=ev(a[0]);if(v==null)throw AV;const q=rc(a[1]);if(!q)throw VV;const c=A(a,2);const p=a.length==4?J(ev(a[3])):true;if(c<1)throw VV;if(c>q.c2-q.c1+1)throw RV;const k=lk(v,cq({...q,c2:q.c1}),p?1:0);if(k<0)throw AV;return vl(q.c1+c-1,q.r1+k);},
INDEX:a=>{C(a,2,3);const q=rc(a[0]);if(!q)throw VV;let r=A(a,1),c=a.length==3?A(a,2):1;if(a.length==2&&q.r1==q.r2){c=r;r=1;}if(r<1||c<1)throw VV;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)throw RV;return vl(q.c1+c-1,q.r1+r-1);},
MATCH:a=>{C(a,2,3);const v=ev(a[0]);if(v==null)throw AV;const q=rc(a[1]);if(!q)throw VV;if(q.r2>q.r1&&q.c2>q.c1)throw AV;let t=1;if(a.length==3)t=Math.sign(A(a,2));const k=lk(v,cq(q),t);if(k<0)throw AV;return k+1;},
CONCAT:a=>{let o='';for(const x of a){const q=rc(x);for(const v of q?cq(q):[ev(x)]){if(ie(v))throw v;o+=T(v);}}return o;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>{C(a,1,1);return T(ev(a[0])).length;},
DATE:a=>{C(a,3,3);const y=A(a,0),m=A(a,1),d=A(a,2);if(y<1900||y>9999)throw UV;const z=(Date.UTC(y,m-1,d)-DS)/864e5;if(!(z>=61&&z<=2958465))throw UV;return z;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(w){if(w.k==1)return w.v;if(w.k==2)return vl(w.c,w.r);if(w.k==3)throw VV;if(w.k==5)throw NV;if(w.k==6){const v=ev(w.a);return w.o=='+'?v:-N(v)||0;}if(w.k==7)return N(ev(w.a))/100;if(w.k==4)return(FN[w.n]||(()=>{throw NV}))(w.a);const o=w.o,a=ev(w.a);if(o=='&')return T(a)+T(ev(w.b));if('=<>'.includes(o[0])){const c=od(a,ev(w.b));return o=='='?c==0:o=='<>'?c!=0:o[0]=='<'?c<=(o[1]?0:-1):c>=(o[1]?0:1);}const x=N(a),y=N(ev(w.b));if(y==0&&o=='/')throw DV;if(o!='^')return fi(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y);if(x==0&&y<=0)throw y==0?UV:DV;const p=x**y;if(p!=p)throw UV;return fi(p);}
const fm=v=>ie(v)?v.e:bb(v)?(v?'TRUE':'FALSE'):ss(v)?JSON.stringify(v):''+v;
for(const id of fs.readdirSync(I)){const cs=pw(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')),sh=ms(cs);let o='';for(const x of cs)if(x.x[0]=='=')o+=x.d+'\t'+fm(sh.valueOf(x.d))+'\n';fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o);}
