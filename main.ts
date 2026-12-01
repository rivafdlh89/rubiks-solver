import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
import{join}from'node:path';
const F='URFDLB',p=s=>[...s].map(c=>parseInt(c,36));
const CP=p('30124567'+'41207563'+'15230467'+'01235674'+'02634157'+'01374526');
const CO=p('00000000'+'20011002'+'12002100'+'00000000'+'01200210'+'00120021');
const EP=p('3012456789ab'+'8123b56749a0'+'0923486715ab'+'0123567489ab'+'01a34597826b'+'012b456a8937');
const EO=p('000000000000'+'000000000000'+'010001001100'+'000000000000'+'000000000000'+'000100010011');
const CF=[8,9,20,6,18,38,0,36,47,2,45,11,29,26,15,27,44,24,33,53,42,35,17,51];
const EF=[5,10,7,19,3,37,1,46,32,16,28,25,30,43,34,52,23,12,21,41,50,39,48,14];
const CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
const PM=[[1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]];
const fr=()=>({cp:[0,1,2,3,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:[0,0,0,0,0,0,0,0,0,0,0,0]});
function mC(s,f){const a=new Array(8),b=new Array(8);for(let i=0;i<8;i++){const t=CP[f*8+i];a[i]=s.cp[t];b[i]=(s.co[t]+CO[f*8+i])%3}s.cp=a;s.co=b}
function mE(s,f){const a=new Array(12),b=new Array(12);for(let i=0;i<12;i++){const t=EP[f*12+i];a[i]=s.ep[t];b[i]=(s.eo[t]+EO[f*12+i])%2}s.ep=a;s.eo=b}
function tn(s,m){const f=(m/3)|0;for(let k=0;k<=m%3;k++){mC(s,f);mE(s,f)}}
function ff(s){
if(typeof s!='string'||!/^[URFDLB]{54}$/.test(s))return null;
for(let i=0;i<6;i++)if(s[9*i+4]!==F[i])return null;
const c=fr(),a=new Set();
for(let i=0;i<8;i++){let o=0;while(o<3&&s[CF[i*3+o]]!=='U'&&s[CF[i*3+o]]!=='D')o++;if(o===3)return null;
const x=s[CF[i*3+((o+1)%3)]],y=s[CF[i*3+((o+2)%3)]];
const j=CC.findIndex(d=>d[0]===s[CF[i*3+o]]&&d[1]===x&&d[2]===y);
if(j<0||a.has(j))return null;a.add(j);c.cp[i]=j;c.co[i]=o}
const b=new Set();
for(let i=0;i<12;i++){const x=s[EF[i*2]],y=s[EF[i*2+1]];
let j=EC.findIndex(d=>d[0]===x&&d[1]===y),o=0;
if(j<0){j=EC.findIndex(d=>d[0]===y&&d[1]===x);o=1}
if(j<0||b.has(j))return null;b.add(j);c.ep[i]=j;c.eo[i]=o}
return c}
const Cn=(n,k)=>{if(n<k)return 0;if(k>n/2)k=n-k;let s=1;for(let i=n,j=1;i!==n-k;i--,j++){s*=i;s/=j}return s};
const fc=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r};
const rL=(a,l,r)=>{const t=a[l];for(let i=l;i<r;i++)a[i]=a[i+1];a[r]=t};
const rR=(a,l,r)=>{const t=a[r];for(let i=r;i>l;i--)a[i]=a[i-1];a[l]=t};
function pI(cn,st,en,fe=false){
const mo=en-st,mB=fc(mo+1),mA=cn?7:11,nm=cn?'cp':'ep',ou=new Array(mo+1).fill(0);
return{
set(cb,ix){for(let i=0;i<=mo;i++)ou[i]=i+st;let b=ix%mB,a=(ix/mB)|0;const pm=cb[nm];
for(let i=0;i<=mA;i++)pm[i]=-1;
for(let j=1;j<=mo;j++){let k=b%(j+1);b=(b/(j+1))|0;while(k>0){rR(ou,0,j);k--}}
let x=mo;
if(fe){for(let j=0;j<=mA;j++){const d=Cn(mA-j,x+1);if(a-d>=0){pm[j]=ou[mo-x];a-=d;x--}}}
else{for(let j=mA;j>=0;j--){const d=Cn(j,x+1);if(a-d>=0){pm[j]=ou[x];a-=d;x--}}}
return cb},
get(cb){const pm=cb[nm];for(let i=0;i<=mo;i++)ou[i]=-1;let a=0,b=0,x=0;
if(fe){for(let j=mA;j>=0;j--){if(st<=pm[j]&&pm[j]<=en){a+=Cn(mA-j,x+1);ou[mo-x]=pm[j];x++}}}
else{for(let j=0;j<=mA;j++){if(st<=pm[j]&&pm[j]<=en){a+=Cn(j,x+1);ou[x]=pm[j];x++}}}
for(let j=mo;j>=0;j--){let k=0;while(ou[j]!==st+j){rL(ou,0,j);k++}b=(j+1)*b+k}
return a*mB+b}}};
const CD={
tw:{set(c,t){let q=0;for(let i=6;i>=0;i--){const o=t%3;t=(t/3)|0;c.co[i]=o;q+=o}c.co[7]=(3-(q%3))%3;return c},
get(c){let v=0;for(let i=0;i<=6;i++)v=3*v+c.co[i];return v}},
fl:{set(c,t){let q=0;for(let i=10;i>=0;i--){const o=t%2;t=(t/2)|0;c.eo[i]=o;q+=o}c.eo[11]=(2-(q%2))%2;return c},
get(c){let v=0;for(let i=0;i<=10;i++)v=2*v+c.eo[i];return v}},
U:pI(true,0,5),D:pI(false,0,5),A:pI(false,0,2),B:pI(false,3,5),S:pI(false,8,11,true)};
const cP=c=>{let s=0;for(let i=7;i>=1;i--)for(let j=i-1;j>=0;j--)if(c.cp[j]>c.cp[i])s++;return s%2};
const M2=[0,1,2,4,7,9,10,11,13,16],I2=new Uint8Array(18);
for(const m of M2)I2[m]=1;
const N1=Array.from({length:7},(_,l)=>{const o=[];for(let f=0;f<6;f++)if(l===6||(f!==l&&f!==l-3))for(let q=0;q<3;q++)o.push(f*3+q);return Int8Array.from(o)});
const N2=Array.from({length:7},(_,l)=>Int8Array.from(M2.filter(m=>l===6||(((m/3)|0)!==l&&((m/3)|0)!==l-3))));
const T={};
function mT(cn,cd,sz){const t=new Int32Array(sz*18),c=fr(),ap=cn?mC:mE;
for(let i=0;i<sz;i++){CD[cd].set(c,i);for(let j=0;j<6;j++){for(let k=0;k<3;k++){ap(c,j);t[i*18+j*3+k]=CD[cd].get(c)}ap(c,j)}}
return t}
function pT(sz,mv,nx){const t=new Uint8Array(sz).fill(255);t[0]=0;let d=1;
for(let q=0;d<sz;q++){for(let i=0;i<sz;i++){if(t[i]!==q)continue;for(const m of mv){const j=nx(i,m);if(t[j]===255){t[j]=q+1;d++}}}}
return t}
const MM=new Map();
const mK=(a,b,c,d)=>(((a*20160+b)*24+c)*2+d);
function bM(){if(MM.size)return;MM.set(0,[]);
let fr=[{a:0,b:0,c:0,d:0,s:[],l:6}];
for(let q=0;q<5;q++){const nx=[];
for(const st of fr){for(const m of N2[st.l]){const a=T.D[st.a*18+m],b=T.U[st.b*18+m],c=T.S[st.c*18+m],d=PM[st.d][m],k=mK(a,b,c,d);
if(!MM.has(k)){const s=st.s.concat(m);MM.set(k,s);nx.push({a,b,c,d,s,l:(m/3)|0})}}}
fr=nx}}
function iM(m){return (m/3|0)*3+(m%3===0?2:m%3===2?0:1)}
function iS(s){const o=[];for(let i=s.length-1;i>=0;i--)o.push(iM(s[i]));return o}
function p2m(a,b,c,d,l,lim){
const mx=lim-5;if(mx<0)return null;
let bs=null,bl=1/0,sp=0,st=false;
const sq=[],d2=(x,y,z,w)=>Math.max(T.Y[(24*x+z)*2+w],T.X[(24*y+z)*2+w]);
(function dfs(x,y,z,w,lf,dp){
if(st)return;if(++sp>200000){st=true;return}
const k=mK(x,y,z,w),t=MM.get(k);
if(t!==undefined){const tt=dp+t.length;if(tt<bl){bl=tt;bs=sq.slice(0,dp).concat(iS(t))}}
if(dp===mx)return;
if(d2(x,y,z,w)>(mx-dp)+5)return;
for(const m of N2[lf]){sq[dp]=m;dfs(T.D[x*18+m],T.U[y*18+m],T.S[z*18+m],PM[w][m],(m/3)|0,dp+1);if(st)return}
})(a,b,c,d,l,0);
return bs}
function iT(){if(T.ok)return;const t0=Date.now();
T.tw=mT(true,'tw',2187);T.fl=mT(false,'fl',2048);T.S=mT(false,'S',11880);
T.U=mT(true,'U',20160);T.D=mT(false,'D',20160);T.A=mT(false,'A',1320);T.B=mT(false,'B',1320);
T.mg=new Int32Array(336*336);
{const a=fr(),b=fr();
for(let x=0;x<336;x++)for(let y=0;y<336;y++){CD.A.set(a,x);CD.B.set(b,y);let v=0;
for(let i=0;i<8;i++){if(a.ep[i]!==-1){if(b.ep[i]!==-1){v=-1;break}b.ep[i]=a.ep[i]}}
T.mg[x*336+y]=v===-1?-1:CD.D.get(b)}}
const al=Array.from({length:18},(_,m)=>m);
T.Tw=pT(495*2187,al,(i,m)=>{const s=i%495,t=(i/495)|0;return T.tw[t*18+m]*495+((T.S[s*24*18+m]/24)|0)});
T.Fl=pT(495*2048,al,(i,m)=>{const s=i%495,t=(i/495)|0;return T.fl[t*18+m]*495+((T.S[s*24*18+m]/24)|0)});
T.X=pT(24*20160*2,M2,(i,m)=>{const d=i%2,s=((i/2)|0)%24,c=((i/2/24)|0);return (T.U[c*18+m]*24+T.S[s*18+m])*2+PM[d][m]});
T.Y=pT(24*20160*2,M2,(i,m)=>{const d=i%2,s=((i/2)|0)%24,c=((i/2/24)|0);return (T.D[c*18+m]*24+T.S[s*18+m])*2+PM[d][m]});
T.ok=true;T.ms=Date.now()-t0;bM()}
function sv(cb,ML,ND){iT();
const f0=CD.fl.get(cb),t0=CD.tw.get(cb),s0=CD.S.get(cb),sl=(s0/24)|0,py=cP(cb),u0=CD.U.get(cb),a0=CD.A.get(cb),b0=CD.B.get(cb);
const ph=new Int8Array(64);let bs=null,bl=ML+1,sp=0,st=false;
const d1=(f,t,s)=>Math.max(T.Fl[495*f+s],T.Tw[495*t+s]);
const d2=(a,b,c,d)=>Math.max(T.Y[(24*a+c)*2+d],T.X[(24*b+c)*2+d]);
function s2(d){let u=u0,g=s0,pr=py,aa=a0,bb=b0;
for(let i=0;i<d;i++){const m=ph[i];u=T.U[u*18+m];g=T.S[g*18+m];pr=PM[pr][m];aa=T.A[aa*18+m];bb=T.B[bb*18+m]}
const df=T.mg[aa*336+bb],ls=d===0?6:(ph[d-1]/3)|0,lm=bl-d-1;
if(lm<0)return;if(d2(df,u,g,pr)>lm)return;
const q=p2m(df,u,g,pr,ls,lm);
if(q){const t=d+q.length;if(t<bl){bs=Array.from(ph.subarray(0,d)).concat(q);bl=t}}}
function p1(dp,tg,f,t,s,ls){
if(++sp>ND){st=true;return}
if(tg===0){if(d1(f,t,s)===0&&(dp===0||!I2[ph[dp-1]]))s2(dp);return}
if(d1(f,t,s)>tg)return;
const nx=N1[ls];
for(let k=0;k<nx.length;k++){const m=nx[k];ph[dp]=m;p1(dp+1,tg-1,T.fl[f*18+m],T.tw[t*18+m],(T.S[s*24*18+m]/24)|0,(m/3)|0);if(st)return}}
for(let d=0;d<bl&&!st;d++)p1(0,d,f0,t0,sl,6);
return bs}
function sm(mv){const o=[];
for(const m of mv){const f=(m/3)|0,q=(m%3)+1;
if(o.length&&((o[o.length-1]/3)|0)===f){const pr=o.pop(),q2=((pr%3)+1+q)%4;if(q2!==0)o.push(f*3+(q2-1))}else o.push(m)}
return o}
const P2='0b0e0h0a0d0g090c0f0t0w0z0s0v0y0r0u0x0k0n0q0j0m0p0i0l0o1215181114171013160205080104070003061f1c191g1d1a1h1e1b';
const P4='1b1e1h1a1d1g191c1f0z0y0x0w0v0u0t0s0r0b0e0h0a0d0g090c0f0k0n0q0j0m0p0i0l0o000102030405060708161310171411181512';
const dP=s=>{const o=new Array(54);for(let i=0;i<54;i++)o[i]=parseInt(s.substr(i*2,2),36);return o};
const AX=[null,{P:dP(P2),CM:'RDFLUB',iv:[4,0,2,1,3,5]},{P:dP(P4),CM:'BDRFUL',iv:[4,2,3,1,5,0]}];
function cj(s,P,CM){const o=new Array(54);for(let q=0;q<54;q++)o[P[q]]=CM[F.indexOf(s[q])];return o.join('')}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
iT();
for(const id of readdirSync(I).sort()){
const s=readFileSync(join(I,id,'cube.txt'),'utf8').trim();
let best=null,bl=99;
for(const ax of AX){
const cs=ax?cj(s,ax.P,ax.CM):s,cb=ff(cs);if(!cb)continue;
const r=sv(cb,Math.min(22,bl-1),22000000);
if(r){const m=ax?r.map(m=>ax.iv[(m/3)|0]*3+(m%3)):r,smv=sm(m);if(smv.length<bl){best=smv;bl=smv.length}}
if(bl<=15)break}
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),(best?best.map(m=>F[(m/3)|0]+(m%3===0?'':m%3===1?'2':"'")).join(' '):'')+'\n')}
