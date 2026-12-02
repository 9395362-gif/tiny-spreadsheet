import*as F from'node:fs';
let I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',
TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,
{min,max,floor:fl,trunc:tr,sign:sg,pow}=Math,
at=s=>[s.charCodeAt(0)-64,+s.slice(1)],
_n=v=>typeof v=='number',_s=v=>typeof v=='string',_b=v=>typeof v=='boolean',
[V,A,U,D,E,M,K]=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(e=>({e})),
parse=s=>{
let ts=[],m,i=0;TOK.lastIndex=0;
while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))ts.push(m);
let op=v=>ts[i]?.[5]==v,bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a},
prim=()=>{
let t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){let[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[min(p[0],q[0]),min(p[1],q[1]),max(p[0],q[0]),max(p[1],q[1])],p==q]}
if(t[4]){let w=t[4].toUpperCase(),a=[];if(!op('('))return['l',w=='TRUE'?!0:w=='FALSE'?!1:M];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
let e=cmp();i++;return e;
},
un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim(),
pct=()=>{let a=un();for(;op('%');i++)a=['n','%',a];return a},
cmp='^|* /|+ -|&|= <> < > <= >='.split('|').reduce((f,o)=>bin(f,o.split(' ')),pct);
return cmp();
},
days=(y,m,d)=>{y-=m<3;let e=fl(y/400),o=y-e*400;return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-719469},
civil=z=>{z+=719468;let e=fl(z/146097),d=z-e*146097,y=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),q=d-(365*y+fl(y/4)-fl(y/100)),p=fl((5*q+2)/153),m=p+(p<10?3:-9);return[y+e*400+(m<3),m,q-fl((153*p+2)/5)+1]},
EP=days(1899,12,30),okD=s=>s>=61&&s<=2958465,
wb=tx=>{
let C=new Map(),fs=[];
for(let l of tx.split('\n')){
if(!l)continue;
let[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]=='=')x.ast=parse(s.slice(1)),fs.push(x);
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(r*32+c,x);
}
let wk=(n,o)=>{let[k,a,b,c]=n;if(k=='g')if(b){let g=C.get(a[1]*32+a[0]);g?.ast&&o.add(g)}else for(let g of fs)g.c>=a[0]&&g.c<=a[2]&&g.r>=a[1]&&g.r<=a[3]&&o.add(g);else k=='b'?(wk(b,o),wk(c,o)):k=='n'?wk(b,o):k=='f'&&b.map(x=>wk(x,o))};
fs.map(f=>wk(f.ast,f.d=new Set()));
let ti=1,st=[],tj=v=>{v.i=v.l=ti++;st.push(v);v.o=1;for(let w of v.d)!w.i?(tj(w),v.l=min(v.l,w.l)):w.o&&(v.l=min(v.l,w.i));if(v.l==v.i){let p=[],w;do{w=st.pop();w.o=0;p.push(w)}while(w!=v);if(p.length>1||v.d.has(v))p.map(x=>x.v=K)}};
fs.map(f=>!f.i&&tj(f));
let G=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!('v'in x))x.v=ev(x.ast)??0;return x.v},
fin=x=>isFinite(x)?x:U,
N=v=>_n(v)?v:v==null?0:v.e?v:_b(v)?+v:(v=NRE.exec(v))?v[2]?+v[1]/100:+v[1]:V,
S=v=>_s(v)?v:v==null?'':v.e?v:_b(v)?v?'TRUE':'FALSE':v?''+ +v.toPrecision(15):'0',
B=v=>_b(v)?v:v==null?!1:v.e?v:_n(v)?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V,
Z=n=>(n=N(ev(n)),n.e?n:tr(n)),rk=v=>_n(v)?0:_s(v)?1:2,
cv=(a,b)=>{if(a==null&&b==null)return 0;a??=[0,'',!1][rk(b)];b??=[0,'',!1][rk(a)];let p=rk(a),q=rk(b);if(p!=q)return p-q;if(p==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:+(a>b)},
Q=n=>n[0]=='g'?n[1]:null,
all=([c1,r1,c2,r2])=>{let o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(G(c,r));return o},
nums=a=>{let o=[];for(let x of a){let q=Q(x);if(q){for(let v of all(q)){if(v?.e)return v;_n(v)&&o.push(v)}}else{let v=N(ev(x));if(v.e)return v;o.push(v)}}return o},
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x.e||typeof x!=typeof v)continue;let o=cv(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
X=(a,l,h=l)=>a.length<l||a.length>h,
side=(a,lf)=>{if(X(a,1,2))return V;let t=S(ev(a[0]));if(t.e)return t;let n=a.length>1?Z(a[1]):1;return n.e?n:n<0?V:lf?t.slice(0,n):n?t.slice(-n):''},
part=(a,k)=>{if(X(a,1))return V;let n=N(ev(a[0]));if(n.e)return n;n=fl(n);return okD(n)?civil(n+EP)[k]:U},
agg=(a,f)=>{let x=nums(a);return x.e?x:f(x)},sum=x=>x.reduce((s,y)=>s+y,0),ext=(x,h)=>x.length?x.reduce((m,y)=>(h?y>m:y<m)?y:m):0,
FN={
SUM:a=>agg(a,x=>fin(sum(x))),AVERAGE:a=>agg(a,x=>x.length?fin(sum(x)/x.length):D),
MIN:a=>agg(a,x=>ext(x)),MAX:a=>agg(a,x=>ext(x,1)),
COUNT:a=>{let n=0;for(let x of a){let q=Q(x);if(q)for(let v of all(q))_n(v)&&n++;else{let v=ev(x);(_n(v)||_b(v)||(_s(v)&&!N(v).e))&&n++}}return n},
IF:a=>{if(X(a,2,3))return V;let c=B(ev(a[0]));return c.e?c:c?ev(a[1]):a.length>2?ev(a[2]):!1},
VLOOKUP:a=>{if(X(a,3,4))return V;let v=ev(a[0]);if(v?.e)return v;if(v==null)return A;let q=Q(a[1]);if(!q)return V;let[c1,r1,c2,r2]=q,c=Z(a[2]);if(c.e)return c;let p=a.length>3?B(ev(a[3])):!0;if(p.e)return p;if(c<1)return V;if(c>c2-c1+1)return E;let k=lk(v,all([c1,r1,c1,r2]),p?1:0);return k<0?A:G(c1+c-1,r1+k)},
INDEX:a=>{if(X(a,2,3))return V;let q=Q(a[0]);if(!q)return V;let[c1,r1,c2,r2]=q,r=Z(a[1]),c=1;if(r.e)return r;if(a.length>2){c=Z(a[2]);if(c.e)return c}else if(r1==r2&&c2>c1)[r,c]=[1,r];if(r<1||c<1)return V;return r>r2-r1+1||c>c2-c1+1?E:G(c1+c-1,r1+r-1)},
MATCH:a=>{if(X(a,2,3))return V;let v=ev(a[0]);if(v?.e)return v;if(v==null)return A;let q=Q(a[1]);if(!q)return V;let t=1;if(a.length>2){t=Z(a[2]);if(t.e)return t;t=sg(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let k=lk(v,all(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=Q(x);for(let v of q?all(q):[ev(x)]){let t=S(v);if(t.e)return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a),
LEN:a=>{if(X(a,1))return V;let t=S(ev(a[0]));return t.e?t:t.length},
DATE:a=>{if(X(a,3))return V;let p=a.map(Z),e=p.find(v=>v.e);if(e)return e;let[y,m,d]=p;if(y<1900||y>9999)return U;let t=y*12+m-1,Y=fl(t/12),s=days(Y,t-Y*12+1,1)+d-1-EP;return okD(s)?s:U},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
},
ev=n=>{
let[k,a,b,c]=n;
if(k=='l')return a;
if(k=='g')return b?G(a[0],a[1]):V;
if(k=='n'){let v=ev(b);if(a=='+')return v;let x=N(v);return x.e?x:a=='%'?x/100:x?-x:0}
if(k=='f')return Object.hasOwn(FN,a)?FN[a](b):M;
let l=ev(b),r=ev(c);
if(a=='&'){let s=S(l),t=S(r);return s.e?s:t.e?t:s+t}
if('=<>'.includes(a[0])){if(l?.e||r?.e)return l?.e?l:r;let o=cv(l,r);return a=='='?!o:a=='<>'?!!o:a=='<'?o<0:a=='>'?o>0:a=='<='?o<=0:o>=0}
let x=N(l),y=N(r);
return x.e?x:y.e?y:a=='+'?fin(x+y):a=='-'?fin(x-y):a=='*'?fin(x*y):a=='/'?y?fin(x/y):D:!x&&!y?U:!x&&y<0?D:fin(pow(x,y));
},
fmt=v=>v.e?v.e:_b(v)?v?'TRUE':'FALSE':_s(v)?JSON.stringify(v):''+(v||0);
return fs.map(x=>`${x.ref}\t${fmt(G(x.c,x.r))}\n`).join('');
};
for(let id of F.readdirSync(I).sort()){
F.mkdirSync(`${O}/${id}`,{recursive:!0});
F.writeFileSync(`${O}/${id}/values.txt`,wb(F.readFileSync(`${I}/${id}/workbook.txt`,'utf8')));
}
