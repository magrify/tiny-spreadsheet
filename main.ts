import*as fs from'node:fs';const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',H=Math;
const isE=v=>v?.e!==undefined,isN=v=>v===+v,isS=v=>v===(''+v),isB=v=>v===!!v;
const[VE,NA,UE,RE,DE,AE]=['#VALUE!','#N/A','#NUM!','#REF!','#DIV/0!','#NAME?'].map(c=>({e:c}));const CMP={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};const co=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)];};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/gy;let coll,M;
function parse(src){const ts=[...src.matchAll(TR)];let i=0;const op=v=>ts[i]?.[5]===v;
const prim=()=>{const t=ts[i++];if(t[1])return['v',+t[1]];if(t[2])return['v',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const a=co(t[3]),r=op(':');if(r)i++;const b=r?co(ts[i++][3]):a,n=r?['g',H.min(a[0],b[0]),H.min(a[1],b[1]),H.max(a[0],b[0]),H.max(a[1],b[1])]:['r',a[0],a[1],a[0],a[1]];coll[r?1:0].push(n);return n;}
if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const args=[];while(!op(')')){args.push(expr(0));if(!op(','))break;i++;}i++;return['f',w,args];}return['v',w==='TRUE'?true:w==='FALSE'?false:AE];}
const e=expr(0);i++;return e;};
const PR={'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};const expr=z=>{let a;const s=ts[i]?.[5];if('+-'.includes(s)){i++;a=['u',s,expr(6)];}else a=prim();while(op('%')){i++;a=['%',a];}for(;;){const o=ts[i]?.[5],p=PR[o]??(CMP[o]?1:undefined);if(!(p>=z))return a;i++;a=['b',o,a,expr(p+1)];}};return expr(0);}
function ev(n){switch(n[0]){
case'v':return n[1];case'r':return V(n[1],n[2]);case'g':return VE;case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x;}
case'%':{const x=N(ev(n[1]));return isE(x)?x:x/100;}case'f':return F[n[1]]?.(n[2])??AE;
case'b':{const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op==='&'){const s=T(a),t=isE(s)?s:T(b);return isE(t)?t:s+t;}if(CMP[op])return isE(a)?a:isE(b)?b:CMP[op](ord(a,b));const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;const p=op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:op==='/'?(y===0?DE:x/y):null;if(p!==null)return isE(p)?p:fi(p);return x===0?(y===0?UE:y<0?DE:0):(w=>w!==w?UE:fi(w))(H.pow(x,y));}}}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>isN(v)?v:v===null?0:isE(v)?v:isB(v)?v?1:0:(m=>m===null?VE:m[2]==='%'?+m[1]/100:+m[1])(NR.exec(v));
const T=v=>isS(v)?v:v===null?'':isE(v)?v:isB(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));const BL=v=>isB(v)?v:isE(v)?v:v===null?false:isN(v)?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VE)(v.toUpperCase());const rk=v=>isN(v)?0:isS(v)?1:2;
const ord=(a,b)=>{a??=b===null?0:isN(b)?0:isS(b)?'':false;b??=isN(a)?0:isS(a)?'':false;const ra=rk(a),rb=rk(b);return ra!==rb?ra<rb?-1:1:(ra===1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0);};
const V=(c,r)=>(x=>!x?null:!x.ast?x.v:x.v===undefined?(x.v=ev(x.ast)??0):x.v)(M[r*32+c]);const R=n=>'rg'.includes(n[0])?n.slice(1):null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o;};
const NS=args=>{const o=[];for(const a of args){const q=R(a);if(q){for(const v of C(q)){if(isE(v))return v;if(isN(v))o.push(v);}}else{const v=N(ev(a));if(isE(v))return v;o.push(v);}}return o;};const AG=(a,f)=>{const x=NS(a);return isE(x)?x:f(x);};
const LK=(v,list,t)=>{let f=-1,k=0;for(const x of list){if(x!==null&&!isE(x)&&rk(x)===rk(v)){const o=ord(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k;}else if(t)break;}k++;}return f;};
const fi=x=>isFinite(x)?x:UE,cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi,W2=x=>(v=>isE(v)?v:H.trunc(v))(N(ev(x)));const side=(a,l)=>{if(!cnt(a,1,2))return VE;const t=T(ev(a[0]));if(isE(t))return t;const n=a.length<2?1:W2(a[1]);return isE(n)?n:n<0?VE:l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>!cnt(a,1,1)?VE:(n=>isE(n)?n:(n=H.floor(n))<61|n>2958465?UE:(d=>[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k])(new Date((n-25569)*864e5)))(N(ev(a[0])));
const vq=a=>(v=>isE(v)?v:v===null?NA:(q=>q===null?VE:[v,q])(R(a[1])))(ev(a[0]));const MM=(a,g)=>AG(a,x=>!x.length?0:g(...x));
const F={SUM:a=>AG(a,x=>fi(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>AG(a,x=>!x.length?DE:fi(x.reduce((s,y)=>s+y,0)/x.length)),MIN:a=>MM(a,H.min),MAX:a=>MM(a,H.max),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of C(q))n+=isN(v)?1:0;}else{const v=ev(x);if(isN(v)||isB(v)||(isS(v)&&!isE(N(v))))n++;}}return n;},
IF:a=>!cnt(a,2,3)?VE:(c=>isE(c)?c:c?ev(a[1]):a.length>2?ev(a[2]):false)(BL(ev(a[0]))),
VLOOKUP:a=>{if(!cnt(a,3,4))return VE;const z=vq(a);if(isE(z))return z;const[v,q]=z,c=W2(a[2]);if(isE(c))return c;const p=a.length<4||BL(ev(a[3]));if(isE(p))return p;if(c<1)return VE;if(c-q[2]+q[0]>1)return RE;const k=LK(v,C([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?NA:V(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(!cnt(a,2,3))return VE;const q=R(a[0]);if(!q)return VE;let row=W2(a[1]),col=a.length>2?W2(a[2]):1;if(isE(row))return row;if(isE(col))return col;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){col=row;row=1;}return row<1|col<1?VE:row-q[3]+q[1]>1|col-q[2]+q[0]>1?RE:V(q[0]+col-1,q[1]+row-1);},
MATCH:a=>{if(!cnt(a,2,3))return VE;const z=vq(a);if(isE(z))return z;const[v,q]=z;let t=1;if(a.length>2){t=W2(a[2]);if(isE(t))return t;t=H.sign(t);}if(q[1]!==q[3]&&q[0]!==q[2])return NA;const k=LK(v,C(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?C(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),LEN:a=>!cnt(a,1,1)?VE:(t=>isE(t)?t:t.length)(T(ev(a[0]))),
DATE:a=>{if(!cnt(a,3,3))return VE;const p=a.map(W2),w=p.find(isE);if(w)return w;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return p[0]<1900|p[0]>9999||s<61|s>2958465?UE:s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
for(const id of fs.readdirSync(I)){const d=O+'/'+id,e=I+'/'+id;fs.mkdirSync(d,{recursive:true});M=[];const fm=[];
for(const line of fs.readFileSync(e+'/workbook.txt','utf8').split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=co(ref),x={c,r,ref};
if(s[0]==='='){coll=[[],[]];x.ast=parse(s.slice(1));x.nm=coll;fm.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x;}
for(const f of fm){const sn=new Set(),st=[f];while(st.length){const w=st.pop();if(w===f&&sn.has(f)){f.v={e:'#CIRC!'};break;}if(sn.has(w))continue;sn.add(w);for(const s of w.nm[0]){const g=M[s[2]*32+s[1]];if(g?.ast)st.push(g);}for(const q of w.nm[1])for(const g of fm)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])st.push(g);}}
fs.writeFileSync(d+'/values.txt',fm.map(x=>x.ref+'\t'+(v=>isE(v)?v.e:isB(v)?v?'TRUE':'FALSE':isS(v)?JSON.stringify(v):''+v)(V(x.c,x.r))+'\n').join(''));}
