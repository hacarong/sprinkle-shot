
/* ================= 무한 맵 생성기 ================= */
/* 모듈(방)을 이어 붙여 한 구역을 만든다. 순수 함수: DOM · Three.js에 의존하지 않아 Node에서 검증 가능.
   배치: [입구 연결 통로] → 주 모듈 1~3개(서→동) → [출구 연결 통로]. 주 모듈의 남·북 문에는 숨은 방이나 두 번째 출구 방이 붙는다.
   연결 통로는 입구·출구 모두 폭 2칸 · 길이 5칸으로 같아, 통로 안에서 다음 구역으로 바꿔도 형태가 이어진다.
   o: {depth, kind, exits:[다음 구역 종류…], types:[모듈 형태…], plain, roof, hidden, dens:{crate,barrel,bar}, feat:{pod,vent,sentry,box}, rnd} */
var GEN_L=4; /* 연결 통로의 복도 칸 수(문 칸 1을 더해 길이 5칸) */
function genZone(o){
  var R=o.rnd||Math.random,W=62,H=50,L=GEN_L,G,own,tag,t0,res=null;
  function ri(a,b){return a+Math.floor(R()*(b-a+1))}
  function pick(a){return a[Math.floor(R()*a.length)]}
  /* 모듈: 테두리 벽을 포함한 w×h 격자. 형태마다 내부 구조가 다름 */
  function mkMod(tp,w,h){
    var c=[],x,z,k,m={tp:tp,w:w,h:h,c:c,sp:[]},mx=w>>1,mz=h>>1;
    for(z=0;z<h;z++){c[z]=[];for(x=0;x<w;x++)c[z][x]=x===0||z===0||x===w-1||z===h-1?'#':'.'}
    if(tp==='hall'){if(!o.plain&&w>=9&&h>=9)for(z=3;z<h-3;z+=3)for(x=3;x<w-3;x+=3)if(R()<.75)c[z][x]='#'}      /* 기둥 홀 */
    else if(tp==='ring'){for(z=3;z<h-3;z++)for(x=3;x<w-3;x++)c[z][x]='#'}                                        /* 중앙 블록을 도는 회랑 */
    else if(tp==='cross'){var cw=(w-2)/3|0,ch=(h-2)/3|0;m.cw=cw;m.ch=ch;                                         /* 십자형 */
      for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)if((x<=cw||x>=w-1-cw)&&(z<=ch||z>=h-1-ch))c[z][x]='#'}
    else if(tp==='bal'){c[1][2]='>';c[1][3]='>';for(x=4;x<w-1;x++)c[1][x]='U';for(x=5;x<w-2;x+=2)m.sp.push([x,1,3])}  /* 북쪽 발코니 */
    else if(tp==='pit'){c[mz][mx-3]='>';c[mz][mx-2]='>';for(z=mz-1;z<=mz+1;z++)for(x=mx-1;x<=mx+1;x++)c[z][x]='U';m.sp.push([mx,mz,3])} /* 중앙 단상 */
    else if(tp==='cells'){for(x=4;x<w-4;x+=4){k=ri(1,h-4);for(z=1;z<h-1;z++)if(z!==k&&z!==k+1)c[z][x]='#'}}       /* 칸막이 방 */
    return m;
  }
  function rows(m){var a=m.tp==='cross'?1+m.ch:2,b=m.tp==='cross'?m.h-3-m.ch:m.h-4;return [a,Math.max(a,b)]}
  function cols(m){var a=m.tp==='cross'?1+m.cw:2,b=m.tp==='cross'?m.w-3-m.cw:m.w-4;return [a,Math.max(a,b)]}
  function attempt(){
    var x,z,q,i;G=[];own=new Uint8Array(W*H);tag=new Uint8Array(W*H);for(z=0;z<H;z++){G[z]=[];for(x=0;x<W;x++)G[z][x]='#'}
    var ez=ri(18,H-22),mods=[],cx=L+1,dz=ez,kd=o.kind,
        n=kd==='boss'?1:kd==='fight'||kd==='elite'?(o.depth>2&&R()<.55?2:1)+(o.depth>6&&R()<.3?1:0):1,
        types=o.types||['hall'],objs=[],gates=[],exits=[],spawn=[],crates=[],barrels=[],bars=[],keep={},dn=o.dens||{},ft=o.feat||{};
    function free(ox,oz,w,h){if(ox<1||oz<1||ox+w>W-1||oz+h>H-1)return false;for(var z=oz;z<oz+h;z++)for(var x=ox;x<ox+w;x++)if(own[z*W+x])return false;return true}
    function stamp(m,ox,oz,id){m.ox=ox;m.oz=oz;for(var z=0;z<m.h;z++)for(var x=0;x<m.w;x++){G[oz+z][ox+x]=m.c[z][x];own[(oz+z)*W+ox+x]=id}}
    function carve(x,z,t){G[z][x]='.';if(t)tag[z*W+x]=t}
    function near(x,z){for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)keep[(x+a)+'_'+(z+b)]=1} /* 문 주변은 비워 둠 */
    /* 입구 연결 통로 */
    for(x=1;x<=L;x++)for(q=0;q<2;q++){carve(x,ez+q,1);own[(ez+q)*W+x]=250}
    /* 주 모듈 사슬 */
    for(i=0;i<n;i++){
      var tp=pick(types),sz=kd==='boss'?[15,13]:o.size?[o.size[0],o.size[1]]:[ri(9,13),ri(7,11)],m,rr,dr;
      if(tp==='pit'){sz[0]=Math.max(11,sz[0]);sz[1]=Math.max(7,sz[1])}if(tp==='ring'){sz[0]=Math.max(9,sz[0]);sz[1]=Math.max(9,sz[1])}
      if(tp==='cross'){sz[0]=Math.max(11,sz[0]);sz[1]=Math.max(11,sz[1])}if(tp==='cells')sz[0]=Math.max(13,sz[0]);
      if(sz[0]%2===0)sz[0]++;if(sz[1]%2===0)sz[1]++;
      m=mkMod(tp,sz[0],sz[1]);rr=rows(m);dr=ri(rr[0],rr[1]);
      if(!free(cx,dz-dr,m.w,m.h))return null;
      stamp(m,cx,dz-dr,i+1);carve(cx,dz,i?0:1);carve(cx,dz+1,i?0:1);near(cx+1,dz);near(cx+1,dz+1);
      m.ed=ri(rr[0],rr[1]);dz=m.oz+m.ed;carve(cx+m.w-1,dz,0);carve(cx+m.w-1,dz+1,0);near(cx+m.w-2,dz);near(cx+m.w-2,dz+1);cx+=m.w;mods.push(m)}
    gates.push({id:'in',x:L+2,z:ez});
    /* 출구 연결 통로: (xe,z)의 문 칸에서 동쪽으로 */
    function exitAt(xe,z,kind){
      var x,q;if(xe+L+1>W-2)return false;for(x=xe+1;x<=xe+L;x++)for(q=0;q<2;q++)if(own[(z+q)*W+x])return false;
      for(x=xe;x<=xe+L;x++)for(q=0;q<2;q++){carve(x,z+q,1);own[(z+q)*W+x]=251}
      gates.push({id:'out',n:exits.length,x:xe,z:z});exits.push({x:xe,z:z,kind:kind});return true}
    if(!exitAt(cx-1,dz,o.exits&&o.exits[0]||'fight'))return null;
    /* 곁방: 숨은 방(균열 벽 뒤) 또는 두 번째 출구가 있는 방 */
    function side(mi,hidden,exKind){
      var m=mods[mi],cr=cols(m),t,ns,dc,sm,sdc,ox,oz,bz,sz2,er,x,z;
      for(t=0;t<14;t++){ns=m.tp==='bal'||R()<.5?1:-1;dc=ri(cr[0],cr[1]);sm=mkMod('hall',pick([5,7]),pick([5,7]));sdc=ri(1,sm.w-3);
        ox=m.ox+dc-sdc;oz=ns>0?m.oz+m.h:m.oz-sm.h;if(!free(ox,oz,sm.w,sm.h))continue;
        if(m.c[ns>0?m.h-2:1][dc]!=='.'||m.c[ns>0?m.h-2:1][dc+1]!=='.')continue;
        stamp(sm,ox,oz,20+mi);er=ri(1,sm.h-3);
        if(exKind&&!exitAt(ox+sm.w-1,oz+er,exKind)){for(z=oz;z<oz+sm.h;z++)for(x=ox;x<ox+sm.w;x++){G[z][x]='#';own[z*W+x]=0}continue}
        bz=ns>0?m.oz+m.h-1:m.oz;sz2=ns>0?oz:oz+sm.h-1;
        carve(m.ox+dc,bz,0);carve(m.ox+dc+1,bz,0);carve(ox+sdc,sz2,0);carve(ox+sdc+1,sz2,0);near(m.ox+dc,bz+(ns>0?-1:1));near(m.ox+dc+1,bz+(ns>0?-1:1));
        if(hidden){for(z=oz;z<oz+sm.h;z++)for(x=ox;x<ox+sm.w;x++)if(G[z][x]!=='#')tag[z*W+x]=2;
          objs.push({k:'crack',x:m.ox+dc,z:bz});objs.push({k:'cache',x:ox+(sm.w>>1),z:oz+(sm.h>>1)})}
        else if(exKind){near(ox+sdc,sz2+(ns>0?1:-1));near(ox+sm.w-2,oz+er);sm.side=1;mods.push(sm)}
        return sm}
      return null}
    if(o.exits&&o.exits[1])side(mods.length-1,false,o.exits[1]);
    var nm=n; /* 주 모듈 수(곁방 제외) */
    if(o.hidden)side(ri(0,nm-1),true,null);
    /* 적 출현 칸 · 소품 · 기믹 */
    var cells=[],gx=L+2;
    for(i=0;i<mods.length;i++){var md=mods[i];
      for(z=1;z<md.h-1;z++)for(x=1;x<md.w-1;x++){var wx=md.ox+x,wz=md.oz+z;if(G[wz][wx]!=='.'||keep[wx+'_'+wz])continue;cells.push([wx,wz,i]);
        if(Math.abs(wx-gx)+Math.abs(wz-ez)>5)spawn.push([wx,wz,0])}
      for(q=0;q<md.sp.length;q++)spawn.push([md.ox+md.sp[q][0],md.oz+md.sp[q][1],md.sp[q][2]])}
    if(!spawn.length)return null;
    function take(){return cells.length?cells.splice(Math.floor(R()*cells.length),1)[0]:null}
    var c2,mid=mods[0],mxc=mid.ox+(mid.w>>1),mzc=mid.oz+(mid.h>>1);
    if(kd==='shop'){for(x=mid.ox+2;x<mid.ox+mid.w-2;x+=2)objs.push({k:'stall',x:x,z:mid.oz+1})}
    else if(kd==='supply'){[[1,1],[mid.w-2,1],[1,mid.h-2],[mid.w-2,mid.h-2],[mid.w>>1,1]].forEach(function(p,n){var px=mid.ox+p[0],pz=mid.oz+p[1];if(G[pz][px]==='.'&&!keep[px+'_'+pz])objs.push({k:n===4?'lock':'box',x:px,z:pz})})}
    else if(kd==='perk'){objs.push({k:'perk',x:mxc,z:mzc})}
    else{
      for(q=0;q<cells.length;q++){c2=cells[q];var rv=R();
        if(rv<(dn.crate||0)){crates.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1,R()<.3?2.4:1.2]);if(R()<.3)crates.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1,1.2])}
        else if(rv<(dn.crate||0)+(dn.barrel||0))barrels.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1]);
        else if(rv<(dn.crate||0)+(dn.barrel||0)+(dn.bar||0)){ /* 방벽: 옆줄로 돌아갈 수 있는 곳에만 */
          var ax=R()<.5?'x':'z',ux=ax==='x'?1:0,uz=1-ux,okb=true,s;
          for(s=-1;s<2;s++)if(G[c2[1]+ux*s]===undefined||G[c2[1]+ux*s][c2[0]+uz*s]!=='.'||G[c2[1]+uz+ux*s][c2[0]+ux+uz*s]!=='.')okb=false;
          if(okb)bars.push([c2[0],c2[1],ax])}}
      for(q=0;q<(ft.pod||0);q++){c2=take();if(c2)objs.push({k:'pod',x:c2[0],z:c2[1]})}
      for(q=0;q<(ft.sentry||0);q++){c2=take();if(c2)objs.push({k:'sentry',x:c2[0],z:c2[1]})}
      for(q=0;q<(ft.vent||0);q++){c2=take();if(c2)objs.push({k:'vent',x:c2[0],z:c2[1]})}
      for(q=0;q<(ft.mine||0);q++){c2=take();if(c2&&Math.abs(c2[0]-gx)+Math.abs(c2[1]-ez)>6)objs.push({k:'mine',x:c2[0],z:c2[1]})}
      if(R()<(ft.box||0)){c2=take();if(c2)objs.push({k:'box',x:c2[0],z:c2[1]})}
    }
    /* 입구 엄폐: 전투 구역은 문에서 두세 칸 안쪽 양옆에 낮은 상자를 보장 → 들어서자마자 몸을 숨길 곳이 있음 */
    if((kd==='fight'||kd==='elite'||kd==='boss')&&!o.plain){var m0=mods[0],ex0=m0.ox,ec=0;
      [[2,-1,1],[2,2,-1],[3,-1,1],[3,2,-1],[4,0,1],[4,1,-1]].forEach(function(p){var wx=ex0+p[0],wz=ez+p[1];
        if(ec<2&&G[wz]&&G[wz][wx]==='.'&&!keep[wx+'_'+wz]&&!objs.some(function(ob){return ob.x===wx&&ob.z===wz})){crates.push([wx,wz,-1,p[2],1.2]);ec++}})}
    /* 사용한 영역만 잘라 내고 좌표를 옮김 */
    var x0=W,z0=H,x1=0,z1=0;for(z=0;z<H;z++)for(x=0;x<W;x++)if(G[z][x]!=='#'){if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
    x0--;z0--;x1++;z1++;var w2=x1-x0+1,h2=z1-z0+1,grid=[],tg=new Uint8Array(w2*h2),ceil=o.roof?new Float32Array(w2*h2):null;
    for(z=0;z<h2;z++){grid.push(G[z+z0].slice(x0,x1+1).join(''));for(x=0;x<w2;x++){tg[z*w2+x]=tag[(z+z0)*W+x+x0];if(ceil)ceil[z*w2+x]=tg[z*w2+x]===1?3.4:6}}
    function sh2(a){a[0]-=x0;a[1]-=z0;return a}function sho(p){p.x-=x0;p.z-=z0;return p}
    return {gen:1,id:'infinite',kind:kd,grid:grid,tag:tg,ceil:ceil,crates:crates.map(sh2),barrels:barrels.map(sh2),bars:bars.map(sh2),spawn:spawn.map(sh2),
      pads:[],ports:[],marks:[],start:[2-x0,ez-z0],entry:{x:1-x0,z:ez-z0},len:L+1,gates:gates.map(sho),exits:exits.map(sho),objs:objs.map(sho),
      center:[mxc-x0,mzc-z0],nmod:nm};
  }
  for(t0=0;t0<60&&!res;t0++)res=attempt();
  return res;
}
/* 생성 결과 검증: 입구에서 모든 출구 · 출현 칸 · 기믹까지 지상으로 이어지는지(경사로는 벽으로 간주) */
function genCheck(d){
  var w=d.grid[0].length,h=d.grid.length,seen=new Uint8Array(w*h),q=[[d.start[0],d.start[1]]],i=0,c,k,nx,nz,bad=[],D=[[1,0],[-1,0],[0,1],[0,-1]],blk={};
  d.grid.forEach(function(r,z){if(r.length!==w)bad.push('row '+z)});
  d.bars.forEach(function(b){var a=b[1]*w+b[0],e=b[2]==='x'?a+1:a+w;blk[a+'_'+e]=blk[e+'_'+a]=1});
  function fl(x,z){var t=d.grid[z]&&d.grid[z][x];return t==='.'||t==='U'}
  if(!fl(q[0][0],q[0][1]))bad.push('start');else seen[q[0][1]*w+q[0][0]]=1;
  while(i<q.length){c=q[i++];for(k=0;k<4;k++){nx=c[0]+D[k][0];nz=c[1]+D[k][1];if(fl(nx,nz)&&!seen[nz*w+nx]&&!blk[(c[1]*w+c[0])+'_'+(nz*w+nx)]){seen[nz*w+nx]=1;q.push([nx,nz])}}}
  d.exits.forEach(function(e,n){if(!seen[e.z*w+e.x+d.len-1])bad.push('exit '+n)});
  d.spawn.forEach(function(s,n){if(s[2]===0&&!seen[s[1]*w+s[0]])bad.push('spawn '+n)});
  d.objs.forEach(function(o,n){if(!seen[o.z*w+o.x])bad.push('obj '+n+' '+o.k)});
  d.crates.concat(d.barrels).forEach(function(a,n){if(d.grid[a[1]][a[0]]!=='.')bad.push('prop '+n)});
  return bad;
}
