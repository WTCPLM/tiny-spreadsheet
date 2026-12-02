const fs=require("node:fs"),M=Math;
const[ED,EV,ER,EN,EA,EU,EC]="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(" ");
let DP,CS,CC,MM;
const F=c=>({e:c}),X=v=>v!==null&&typeof v=="object",NT=/^[+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?%?$/i,
N=v=>{if(typeof v!="string")return typeof v=="number"?v:v===null?0:typeof v=="boolean"?+v:v;const t=v.trim();return NT.test(t)?parseFloat(t)/(t.endsWith("%")?100:1):F(EV)},
T=v=>typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":X(v)?v:""+ +v.toPrecision(15),
B=v=>{if(typeof v!="string")return typeof v=="boolean"?v:typeof v=="number"?v!==0:v===null?false:v;const u=v.toUpperCase();return u=="TRUE"||u=="FALSE"?u=="TRUE":F(EV)},
rk=v=>typeof v=="number"?0:typeof v=="string"?1:2,
cp=(a,b)=>{const x=rk(a)-rk(b);if(x)return x<0?-1:1;if(typeof a=="string"){a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}if(typeof a=="boolean")return a==b?0:a?1:-1;return a<b?-1:a>b?1:0},
DF=[0,"",false],RP=/^(\$?)([A-Za-z])(\$?)(\d+)$/,
parse=s=>{const A=s.match(/"([^"]|"")*"|\d+\.?\d*|\.\d+|[A-Za-z$][\w$]*|<>|<=|>=|\S/g)||[];let p=0;DP=[];
const LV=["= <> < > <= >=","&","+ -","* /","^"],
rf=t=>{const m=RP.exec(t);return m?[(m[2].charCodeAt(0)&31)-1,+m[4]]:null},
lv=n=>{if(n==5)return sg();let l=lv(n+1);while(A[p]&&LV[n].includes(A[p]))l=[A[p++],n==0,l,lv(n+1)];return l},
sg=()=>{let x=A[p]=="-"?(p++,["-",0,0,sg()]):A[p]=="+"?(p++,sg()):pr();
while(A[p]=="%"){p++;x=["/",0,x,100]}return x},
pr=()=>{const t=A[p++];if(!t)return[];
const c=t[0];
if(c=='"')return t.slice(1,-1).replace(/""/g,'"');
if(c>="0"&&c<="9"||c==".")return parseFloat(t);
if(c=="("){const e=lv(0);A[p]==")"&&p++;return e}
if(!/[A-Za-z$]/.test(c))return[];
const m=rf(t);
if(m){DP.push(m[0]+","+m[1]);
if(A[p]==":"){p++;const m2=rf(A[p++]);if(!m2)return[];
const a=M.min(m[0],m2[0]),b=M.min(m[1],m2[1]),d=M.max(m[0],m2[0]),e=M.max(m[1],m2[1]);
for(let r=b;r<=e;r++)for(let q=a;q<=d;q++)DP.push(q+","+r);
return[a,b,d,e]}
return[m[0],m[1],m[0],m[1]]}
const u=t.toUpperCase();
if(A[p]=="("){p++;const G=[];if(A[p]!=")"){G.push(lv(0));while(A[p]==",")p++,G.push(lv(0))}A[p]==")"&&p++;return[u,G]}
return u=="TRUE"?true:u=="FALSE"?false:[]};
return lv(0)},
cv=(c,r)=>{const k=c+","+r,e=CS[k];return!e?null:!e.a?e.l:CC[k]?F(EC):k in MM?MM[k]:MM[k]=ev(e.a)},
ev=n=>typeof n!="object"?n:!n.length?F(EN):typeof n[0]=="number"?n[0]==n[2]&&n[1]==n[3]?cv(n[0],n[1]):F(EV):n.length==2?eC(n):eB(n),
eB=n=>{const l=ev(n[2]);if(X(l))return l;const r=ev(n[3]);if(X(r))return r;
if(n[0]=="&")return T(l)+T(r);
if(n[1]){let a=l,b=r;
if(a===null)a=b===null?0:DF[rk(b)];if(b===null)b=DF[rk(a)];
const c=cp(a,b);return n[0]=="="?c==0:n[0]=="<>"?c!=0:n[0]=="<"?c<0:n[0]==">"?c>0:n[0]=="<="?c<=0:c>=0}
const a=N(l);if(X(a))return a;const b=N(r);if(X(b))return b;
const o=[a+b,a-b,a*b,a/b,M.pow(a,b)]["+-*/^".indexOf(n[0])];
if(n[0]=="/"&&b==0)return F(ED);
if(n[0]=="^"&&a==0&&(b==0||b<0))return b==0?F(EU):F(ED);
return isFinite(o)?o:F(EU)},
RF=n=>typeof n[0]=="number",
co=n=>{const[a,b,c,d]=n,o=[];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)o.push(cv(q,r));return o},
sc=(v,L,ty)=>{let f=-1;for(let i=0;i<L.length;i++){const w=L[i];if(w===null||X(w)||typeof w!=typeof v)continue;const c=cp(w,v);if(ty==0){if(c==0)return i}else if(c*ty>0)break;else f=i}return f},
flat=A=>{const o=[];for(const a of A)if(RF(a))for(const v of co(a))o.push([v,1]);else o.push([ev(a),0]);return o},
LK=A=>{const v=ev(A[0]);return X(v)?v:v===null?F(EA):!RF(A[1])?F(EV):v},
d2s=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t/864e5+25569},
s2d=s=>new Date((s-25569)*864e5).toISOString().slice(0,10).split("-").map(Number),
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(" "),
MN="11111232211113111",MX="99999343392213111",
eC=n=>{const A=n[1],fi=FN.indexOf(n[0]),G=A.length;
if(fi<0)return F(EN);
if(G<MN[fi]||G>(MX[fi]=="9"?99:MX[fi]))return F(EV);
const iA=a=>{const w=N(ev(a));return X(w)?w:M.trunc(w)},
g=f=>{const ns=[];
for(const[v,g]of flat(A)){if(X(v))return v;
if(g)typeof v=="number"&&ns.push(v);else{const m=N(v);if(X(m))return m;ns.push(m)}}
if(f==2)return ns.length?M.min(...ns):0;
if(f==3)return ns.length?M.max(...ns):0;
const s=ns.reduce((p,q)=>p+q,0);if(!isFinite(s))return F(EU);
return f==0?s:ns.length?s/ns.length:F(ED)},
h=f=>{const v=ev(A[0]);if(X(v))return v;const s=T(v);
let c=G==2?iA(A[1]):1;if(X(c))return c;
if(c<0)return F(EV);return f==10?s.slice(0,c):s.slice(M.max(0,s.length-c))},
j=f=>{const nv=N(ev(A[0]));if(X(nv))return nv;const s=M.floor(nv);
if(s<61||s>2958465)return F(EU);return s2d(s)[f-14]},
H=[g,g,g,g,()=>{let c=0;
for(const[v,g]of flat(A)){if(X(v))continue;
if(g?typeof v=="number":v!==null&&(typeof v!="string"||!X(N(v))))c++}
return c},
()=>{const c=ev(A[0]);if(X(c))return c;const b=B(c);if(X(b))return b;return b?ev(A[1]):G==3?ev(A[2]):false},
()=>{const v=LK(A);if(X(v))return v;
const col=iA(A[2]);if(X(col))return col;
let ap=G<4||B(ev(A[3]));if(X(ap))return ap;
const[a,b,c,d]=A[1];if(col<1)return F(EV);if(col>c-a+1)return F(ER);
const i=sc(v,co([a,b,a,d]),ap?1:0);return i<0?F(EA):cv(a+col-1,b+i)},
()=>{if(!RF(A[0]))return F(EV);
const[a,b,c,d]=A[0],h=d-b+1,w=c-a+1,rn=iA(A[1]);if(X(rn))return rn;
let row=rn,col=1;
if(G==3){col=iA(A[2]);if(X(col))return col}else if(h==1&&w>1){row=1;col=rn}
if(row<1||col<1)return F(EV);if(row>h||col>w)return F(ER);return cv(a+col-1,b+row-1)},
()=>{const v=LK(A);if(X(v))return v;
let ty=1;
if(G==3){const tn=iA(A[2]);if(X(tn))return tn;ty=tn>0?1:tn<0?-1:0}
const[a,b,c,d]=A[1];if(d-b>0&&c-a>0)return F(EA);
const i=sc(v,co(A[1]),ty);return i<0?F(EA):i+1},
()=>{let o="";for(const[v]of flat(A)){if(X(v))return v;o+=T(v)}return o},
h,h,
()=>{const v=ev(A[0]);if(X(v))return v;return T(v).length},
()=>{const P=A.map(iA);for(const x of P)if(X(x))return x;
if(P[0]<1900||P[0]>9999)return F(EU);const s=d2s(P[0],P[1],P[2]);return s<61||s>2958465?F(EU):s},
j,j,j];
return H[fi](fi)},
fmt=v=>X(v)?v.e:v===null?"0":typeof v=="number"?""+v:typeof v=="boolean"?v?"TRUE":"FALSE":JSON.stringify(v),
run=tx=>{CS={};MM={};
for(const ln of tx.split("\n")){const tb=ln.indexOf("\t");if(tb<1)continue;
const ref=ln.slice(0,tb),ct=ln.slice(tb+1),c=ref.charCodeAt(0)-65,r=+ref.slice(1);
CS[c+","+r]=ct[0]=="="?{a:parse(ct.slice(1)),f:ref,c,r,d:[...DP]}:ct[0]=="'"?{l:ct.slice(1)}:ct=="TRUE"||ct=="FALSE"?{l:ct=="TRUE"}:/^-?\d+(\.\d+)?$/.test(ct)?{l:parseFloat(ct)}:{l:ct}}
CC={};
for(const k in CS){const ce=CS[k];if(!ce.a)continue;
const sn={},st=[k];
while(st.length){const x=st.pop();if(sn[x])continue;sn[x]=1;
for(const d of CS[x].d){if(d==k)CC[k]=1;const e=CS[d];if(e&&e.a)st.push(d)}}}
const L=[];
for(const k in CS){const ce=CS[k];if(ce.a)L.push(ce.f+"\t"+fmt(cv(ce.c,ce.r)))}
return L.length?L.join("\n")+"\n":""};
const IN=process.env.MAKEFUN_INPUT_DIR||"/input",OU=process.env.MAKEFUN_OUTPUT_DIR||"/output";
for(const id of fs.readdirSync(IN)){
let tx;try{tx=fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8")}catch{continue}
fs.mkdirSync(OU+"/"+id,{recursive:true});
fs.writeFileSync(OU+"/"+id+"/values.txt",run(tx))}
