const fs=require('fs');
const IN=process.env.MAKEFUN_INPUT_DIR||process.argv[2]||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||process.argv[3]||'/output';
let ND=0;
const PS=new Uint8Array(71*36),SS=new Uint8Array(71*36),B0=new Uint8Array(71);
function line(n,cl,kn){
const m=cl.length,a=new Int8Array(n),W2=m+1;
let unk=0;for(let i=0;i<n;i++){a[i]=kn[i];if(kn[i]<0)unk++;}
if(!unk){
let run=0,b=0,ok=1;
for(let i=0;i<n;i++){if(kn[i]===1)run++;else if(run){if(b>=m||run!==cl[b]){ok=0;break;}b++;run=0;}}
if(ok){if(run){if(b>=m||run!==cl[b])ok=0;else b++;}if(b!==m)ok=0;}
return{ok:!!ok,a};
}
const P=PS,S=SS,b0=B0;
for(let i=0;i<n;i++)b0[i+1]=b0[i]+(kn[i]===0?1:0);
const bad=(s,e)=>b0[e]-b0[s]>0;
P[0]=1;for(let j=1;j<=m;j++)P[j]=0;
for(let i=1;i<=n;i++)P[i*W2]=(P[(i-1)*W2]&&kn[i-1]!==1)?1:0;
for(let j=1;j<=m;j++){const c=cl[j-1];
for(let i=1;i<=n;i++){let v=0;
if(kn[i-1]!==1&&P[(i-1)*W2+j])v=1;
else{const s=i-c;
if(s>=0&&!bad(s,i)&&(s===0?j===1:(kn[s-1]!==1&&P[(s-1)*W2+j-1])))v=1;}
P[i*W2+j]=v;}}
S[n*W2]=1;for(let j=1;j<=m;j++)S[n*W2+j]=0;
for(let i=n-1;i>=0;i--)S[i*W2]=(S[(i+1)*W2]&&kn[i]!==1)?1:0;
for(let j=1;j<=m;j++){const c=cl[m-j];
for(let i=n-1;i>=0;i--){let v=0;
if(kn[i]!==1&&S[(i+1)*W2+j])v=1;
else{const e=i+c;
if(e<=n&&!bad(i,e)&&(e===n?j===1:(kn[e]!==1&&S[(e+1)*W2+j-1])))v=1;}
S[i*W2+j]=v;}}
if(!P[n*W2+m])return{ok:false};
for(let p=0;p<n;p++){
if(kn[p]>=0)continue;
let ce=0,cf=0;
for(let j=0;j<=m;j++)if(P[p*W2+j]&&S[(p+1)*W2+m-j]){ce=1;break;}
for(let j=0;j<m&&!cf;j++){const c=cl[j];
for(let s=Math.max(0,p-c+1);s<=Math.min(p,n-c);s++){
if(bad(s,s+c))continue;
if(!(s===0?j===0:(kn[s-1]!==1&&P[(s-1)*W2+j])))continue;
const e=s+c;
if(e===n?(m-1-j)===0:(kn[e]!==1&&S[(e+1)*W2+m-1-j])){cf=1;break;}}}
if(!ce&&!cf)return{ok:false};
if(cf&&!ce)a[p]=1;else if(ce&&!cf)a[p]=0;
}
return{ok:true,a};
}
function prop(g,W,H,rows,cols,seed){
ND++;
const rq=[],cq=[],iR=new Uint8Array(H),iC=new Uint8Array(W);
const eR=y=>{if(!iR[y]){rq.push(y);iR[y]=1;}},eC=x=>{if(!iC[x]){cq.push(x);iC[x]=1;}};
if(seed){for(const y of seed[0])eR(y);for(const x of seed[1])eC(x);}
else{for(let y=0;y<H;y++)eR(y);for(let x=0;x<W;x++)eC(x);}
while(rq.length||cq.length){
while(rq.length){const y=rq.pop();iR[y]=0;
const ln=new Int8Array(W);for(let x=0;x<W;x++)ln[x]=g[y*W+x];
const r=line(W,rows[y],ln);if(!r.ok)return false;
for(let x=0;x<W;x++)if(r.a[x]!==-1&&g[y*W+x]===-1){g[y*W+x]=r.a[x];eC(x);}}
while(cq.length){const x=cq.pop();iC[x]=0;
const ln=new Int8Array(H);for(let y=0;y<H;y++)ln[y]=g[y*W+x];
const r=line(H,cols[x],ln);if(!r.ok)return false;
for(let y=0;y<H;y++)if(r.a[y]!==-1&&g[y*W+x]===-1){g[y*W+x]=r.a[y];eR(y);}}
}
return true;
}
function done(g){for(let i=0;i<g.length;i++)if(g[i]<0)return false;return true;}
function pick(g,W,H){
const ru=new Int16Array(H),cu=new Int16Array(W);
for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(g[y*W+x]<0){ru[y]++;cu[x]++;}
let bi=-1,bs=1e9;
for(let i=0;i<g.length;i++)if(g[i]<0){const s=ru[(i/W)|0]+cu[i%W];if(s<bs){bs=s;bi=i;}}
return bi;
}
function enumPlacements(n,cl,kn,cap){
const out=[],cur=new Int8Array(n);
function rec(pos,j){
if(out.length>=cap)return;
if(j===cl.length){
for(let i=pos;i<n;i++)if(kn[i]===1)return;
out.push(cur.slice());return;
}
for(let s=pos;s+cl[j]<=n;s++){
if(out.length>=cap)return;
let ok=1;
for(let k=pos;k<s;k++)if(kn[k]===1){ok=0;break;}
if(!ok)break;
for(let k=s;k<s+cl[j];k++)if(kn[k]===0){ok=0;break;}
if(!ok)continue;
const e=s+cl[j];
if(e<n&&kn[e]===1)continue;
for(let k=s;k<e;k++)cur[k]=1;
rec(e+1,j+1);
for(let k=s;k<e;k++)cur[k]=0;
}
}
rec(0,0);
return out.length>=cap?null:out;
}
function probe(g,W,H,rows,cols,lim){
for(let pass=0;pass<6;pass++){
if(done(g))return 1;
let set=0;
for(let i=0;i<g.length;i++){
if(g[i]>=0)continue;
if(ND>lim)return 0;
const y=(i/W)|0,x=i%W;
let h1=g.slice();h1[i]=1;
const ok1=prop(h1,W,H,rows,cols,[[y],[x]]);
if(ok1&&done(h1)){g.set(h1);return 1;}
let h0=g.slice();h0[i]=0;
const ok0=prop(h0,W,H,rows,cols,[[y],[x]]);
if(ok0&&done(h0)){g.set(h0);return 1;}
if(!ok1&&!ok0)return -1;
if(!ok1){for(let j=0;j<g.length;j++)if(g[j]<0&&h0[j]>=0)set++;g.set(h0);continue;}
if(!ok0){for(let j=0;j<g.length;j++)if(g[j]<0&&h1[j]>=0)set++;g.set(h1);continue;}
const tR=new Set(),tC=new Set();let ch=false;
for(let j=0;j<g.length;j++)if(g[j]<0&&h1[j]>=0&&h1[j]===h0[j]){g[j]=h1[j];tR.add((j/W)|0);tC.add(j%W);set++;ch=true;}
if(ch){if(!prop(g,W,H,rows,cols,[Array.from(tR),Array.from(tC)]))return -1;}
}
if(done(g))return 1;
if(set<Math.max(5,Math.floor(g.length/200)))break;
}
return done(g)?1:-1;
}
function dfs(g,W,H,rows,cols,lim){
if(ND>lim)return 0;
if(done(g))return 1;
const cands=[];
for(let y=0;y<H;y++){let u=0;for(let x=0;x<W;x++)if(g[y*W+x]<0)u++;if(u)cands.push({r:1,i:y,u});}
for(let x=0;x<W;x++){let u=0;for(let y=0;y<H;y++)if(g[y*W+x]<0)u++;if(u)cands.push({r:0,i:x,u});}
if(!cands.length)return 1;
cands.sort((a,b)=>a.u-b.u);
let best=null,bestPls=null,bestKn=null;
for(let k=0;k<cands.length&&k<6;k++){
const c=cands[k],n=c.r?W:H,cl=c.r?rows[c.i]:cols[c.i];
const kn=new Int8Array(n);
for(let i=0;i<n;i++)kn[i]=c.r?g[c.i*W+i]:g[i*W+c.i];
const pls=enumPlacements(n,cl,kn,64);
if(pls&&pls.length>=1&&(!bestPls||pls.length<bestPls.length)){best=c;bestPls=pls;bestKn=kn;if(pls.length<=3)break;}
}
if(bestPls){
const br=best.r,bi=best.i,n=br?W:H,kn=bestKn;
for(const pl of bestPls){
if(ND>lim)return 0;
const h=g.slice(),chR=[],chC=[];
for(let i=0;i<n;i++){
if(br){if(kn[i]<0){h[bi*W+i]=pl[i];chC.push(i);}}
else{if(kn[i]<0){h[i*W+bi]=pl[i];chR.push(i);}}
}
if(!prop(h,W,H,rows,cols,br?[[],chC]:[chR,[]]))continue;
const r=dfs(h,W,H,rows,cols,lim);
if(r===1){g.set(h);return 1;}
if(r===0)return 0;
}
return -1;
}
const c=pick(g,W,H),y=(c/W)|0,x=c%W;
for(const v of[1,0]){
if(ND>lim)return 0;
const h=g.slice();h[c]=v;
if(!prop(h,W,H,rows,cols,[[y],[x]]))continue;
const r=dfs(h,W,H,rows,cols,lim);
if(r===1){g.set(h);return 1;}
if(r===0)return 0;
}
return -1;
}
function solve(p,plim,dlim){
const g=new Int8Array(p.W*p.H).fill(-1);
if(!prop(g,p.W,p.H,p.rows,p.cols,null))return g;
if(done(g))return g;
const pr=probe(g,p.W,p.H,p.rows,p.cols,plim);
if(pr===1)return g;
let unk=0;for(let i=0;i<g.length;i++)if(g[i]<0)unk++;
if(unk>300)return g;
dfs(g,p.W,p.H,p.rows,p.cols,plim+dlim);
return g;
}
function parse(t){
const L=t.trim().split('\n'),cl=l=>l.trim()==='0'?[]:l.trim().split(/\s+/).map(Number);
const[W,H]=L[0].trim().split(/\s+/).map(Number);
return{W,H,rows:L.slice(1,1+H).map(cl),cols:L.slice(1+H,1+H+W).map(cl)};
}
function main(){
const ids=['i001','i002','i003','i004','i005','i006','i007','i008','i009','i010'];
const ps=ids.map(id=>parse(fs.readFileSync(IN+'/'+id+'/puzzle.txt','utf8')));
const tot=ps.reduce((s,p)=>s+p.W*p.H,0);
for(let k=0;k<ps.length;k++){
const p=ps[k],plim=Math.max(8000,Math.floor(200000*p.W*p.H/tot)),dlim=Math.max(3000,Math.floor(50000*p.W*p.H/tot));
ND=0;
const g=solve(p,plim,dlim);
let out='';
for(let y=0;y<p.H;y++){for(let x=0;x<p.W;x++)out+=g[y*p.W+x]===1?'#':'.';out+='\n';}
fs.mkdirSync(OUT+'/'+ids[k],{recursive:true});
fs.writeFileSync(OUT+'/'+ids[k]+'/solution.txt',out);
}
}
main();
