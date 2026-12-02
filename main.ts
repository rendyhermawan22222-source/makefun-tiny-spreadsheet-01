import fs from'node:fs';const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
V={e:'#VALUE!'},N={e:'#NUM!'},D={e:'#DIV/0!'},A={e:'#N/A'},R={e:'#REF!'},C={e:'#CIRC!'},M={e:'#NAME?'},
TH=e=>{throw e},isE=v=>v&&typeof v.e=='string',fin=x=>Number.isFinite(x)?x:TH(N),
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
Lx=s=>{const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s))){if(m[1])t.push([0,+m[1]]);
else if(m[2])t.push([1,m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3])t.push(m[6]?[3,m[4].charCodeAt(0)-64,+m[5],m[6].charCodeAt(0)-64,+m[7]]:[2,m[4].charCodeAt(0)-64,+m[5]]);else if(m[8])t.push([4,m[8].toUpperCase()]);else t.push(m[9]);}return t;},
Ps=s=>{const z=Lx(s);let i=0,at=v=>z[i]===v,PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},cl=()=>{if(!at(')'))TH(SyntaxError(')'));i++;},ag=()=>{const a=[];if(!at(')')){do{a.push(P(1));}while(at(',')&&i++);}cl();return a;},U=()=>{let a='+-'.includes(z[i])?[5,z[i++],U()]:pr();while(at('%')){i++;a=[6,a];}return a;},P=m=>{let a=U();while(z[i]&&PR[z[i]]>=m){const o=z[i++];a=[7,o,a,P(PR[o]+1)];}return a;},pr=()=>{const t=z[i++];if(!t)TH(SyntaxError('end'));if(t[0]<2)return[0,t[1]];if(t[0]==2)return[1,t[1],t[2]];if(t[0]==3)return[2,t[1],t[2],t[3],t[4]];
if(t[0]==4){if(at('(')){i++;return[4,t[1],ag()];}
if(t[1]=='TRUE')return[0,true];if(t[1]=='FALSE')return[0,false];return[3,t[1]];}if(t=='('){const e=P(1);cl();return e;}TH(SyntaxError('bad'));},
r=P(1);if(i<z.length)TH(SyntaxError('trail'));return r;},
md=(y,m,d)=>new Date(0).setUTCFullYear(y,m,d),DS=md(1899,11,30),
run=t=>{const Mp=[],od=[];for(const ln of t.split('\n')){if(!ln)continue;const[q,v]=ln.split('\t');const c=q.charCodeAt(0)-64,g=+q.slice(1),f=v[0]=='=';const x={c,r:g,rf:q,f};
if(f){x.ast=Ps(v.slice(1));od.push(x);}
else x.val=v[0]=="'"?v.slice(1):v=='TRUE'||v=='FALSE'?v=='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v;Mp[g*32+c]=x;}
const dep=a=>{const o=[],s=[a];while(s.length){const x=s.pop(),k=x[0];if(k==1||k==2){const q=rc(x);for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){const g=Mp[r*32+c];if(g&&g.f)o.push(g);}}
else s.push(...(k==7?[x[2],x[3]]:k==5?[x[2]]:k==6?[x[1]]:k==4?x[2]:[]));}return o;};
const get=(c,r)=>{const x=Mp[r*32+c];if(!x||!x.f)return x?x.val:null;if(cc.has(x))TH(C);if(x.val==null){try{x.val=ev(x.ast)}catch(e){x.val=isE(e)?e:V}x.val??=0;}if(isE(x.val))TH(x.val);return x.val;},
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>{if(v===+v)return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);if(!m)TH(V);return m[2]=='%'?+m[1]/100:+m[1];},
tt=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15),tb=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:TH(V);},
rk=v=>isE(v)?3:v===+v?0:typeof v=='string'?1:2,z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':false):v,cm2=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;},
rc=a=>a[0]==1?[2,a[1],a[2],a[1],a[2]]:a[0]==2?[2,Math.min(a[1],a[3]),Math.min(a[2],a[4]),Math.max(a[1],a[3]),Math.max(a[2],a[4])]:null,
cf2=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++){try{o.push(get(c,r))}catch(e){o.push(e)}}return o;},
nm=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cf2(q)){if(isE(v))TH(v);if(v===+v)o.push(v);}continue;}o.push(tn(ev(x)));}return o;},
lk=(v,l,t)=>{let f=-1;for(const k in l){const x=l[k];if(x===null||rk(x)!==rk(v))continue;const o=cm2(x,v);if(t==0){if(o==0)return+k;}else if(t==1?o<=0:o>=0)f=+k;else break;}return f;},
W=(a,i)=>Math.trunc(tn(ev(a[i]))),mm=(a,g)=>{const x=nm(a);let m=x.length?x[0]:0;for(const v of x)if(g?v>m:v<m)m=v;return m;},
sd=(a,lf)=>{const t=tt(ev(a[0]));const n=a.length==2?W(a,1):1;if(n<0)TH(V);return lf?t.slice(0,n):n==0?'':t.slice(-n);},
pt=(a,k)=>{const n=Math.floor(tn(ev(a[0])));if(n<61||n>2958465)TH(N);const t=new Date(DS+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k];},
G={SUM(a){return fin(nm(a).reduce((s,v)=>s+v,0));},AVERAGE(a){const x=nm(a);if(!x.length)TH(D);return fin(x.reduce((s,v)=>s+v,0)/x.length);},
MIN(a){return mm(a,0);},MAX(a){return mm(a,1);},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cf2(q))if(v===+v)n++;continue;}try{const v=ev(x);if(typeof v!='object'){tn(v);n++;}}catch(e){}}return n;},
IF(a){const c=tb(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false;},VLOOKUP(a){const v=ev(a[0]);if(v===null)TH(A);const q=rc(a[1]);if(!q)TH(V);const c=W(a,2);const p=a.length==4?tb(ev(a[3])):true;if(c<1)TH(V);if(c>q[3]-q[1]+1)TH(R);
const k=lk(v,cf2([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)TH(A);return get(q[1]+c-1,q[2]+k);},
INDEX(a){const q=rc(a[0]);if(!q)TH(V);let r=W(a,1);let c=1;if(a.length==3)c=W(a,2);
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)TH(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)TH(R);return get(q[1]+c-1,q[2]+r-1);},
MATCH(a){const v=ev(a[0]);if(v===null)TH(A);const q=rc(a[1]);if(!q)TH(V);let t=1;if(a.length==3){t=W(a,2);t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])TH(A);const k=lk(v,cf2(q),t);if(k<0)TH(A);return k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cf2(q):[ev(x)]){if(isE(v))TH(v);s+=tt(v);}}return s;},
LEFT(a){return sd(a,true);},RIGHT(a){return sd(a,false);},LEN(a){return tt(ev(a[0])).length;},
DATE(a){const y=W(a,0),m=W(a,1),d=W(a,2);if(y<1900||y>9999)TH(N);const s=(md(y,m-1,d)-DS)/864e5;if(!(s>=61&&s<=2958465))TH(N);return s;},
YEAR(a){return pt(a,0);},MONTH(a){return pt(a,1);},DAY(a){return pt(a,2);}},
bn2=(o,a,b)=>{const x=ev(a);if(o=='&')return tt(x)+tt(ev(b));
if('+-*/^'.includes(o)){const u=tn(x),y=tn(ev(b));if(o=='+')return fin(u+y);if(o=='-')return fin(u-y);if(o=='*')return fin(u*y);
if(o=='/'){if(y==0)TH(D);return fin(u/y);}if(u==0){if(y==0)TH(N);if(y<0)TH(D);return 0;}const p=Math.pow(u,y);if(Number.isNaN(p))TH(N);return fin(p);}const y=ev(b),k=cm2(x,y);return o=='='?k==0:o=='<>'?k!=0:o=='<'?k<0:o=='>'?k>0:o=='<='?k<=0:k>=0;},
ev=n=>{switch(n[0]){case 0:return n[1];case 1:return get(n[1],n[2]);case 2:TH(V);case 3:TH(M);case 5:{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return x==0?0:-x;}
case 6:{const x=tn(ev(n[1]));return x/100;}case 4:{const f=G[n[1]];if(!f)TH(M);return f(n[2]);}case 7:return bn2(n[1],n[2],n[3]);}},
fm=v=>{if(isE(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return JSON.stringify(v);return v+'';};
const cc=new Set();for(const f of od){const sn=new Set([f]);let h=0;const st=dep(f.ast);while(st.length){const w=st.pop();if(w===f){h=1;break;}if(sn.has(w))continue;sn.add(w);st.push(...dep(w.ast));}if(h)cc.add(f);}
return od.map(c=>{let v;try{v=get(c.c,c.r)}catch(e){v=isE(e)?e:V}return c.rf+'\t'+fm(v)+'\n';}).join('');};
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',run(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
