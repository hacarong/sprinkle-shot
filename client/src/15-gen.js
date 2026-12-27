/* ================= 딥 섹터 생성기 ================= */
/* 섹터 하나(구역 6개 + 곁방)를 한 장의 격자로 만든다. 순수 함수: DOM · Three.js에 의존하지 않아 Node에서 검증 가능.
   진행: [입구 승강장] → 1구역 → 갈림길(A길 2 · 3구역 / B길 2 · 3구역) → 4구역 → 5구역 → 보스 → [출구 승강장]
   배치: 구역 8개를 큰 칸(열 · 행)에 놓는다. 놓는 모양(배치 유형)이 섹터마다 달라, 길이 동쪽으로만 뻗지 않고 북 · 남으로 꺾이거나 돌아 나온다.
         이어진 구역은 큰 칸이 맞닿아 있어, 벽 하나를 사이에 둔 문 · 넓은 셔터 · 몇 칸짜리 목 · 작은 전실로 바로 이어진다(긴 통로 없음).
   모양: 구역은 직사각형이 아니라 팔각 · 원형 · ㄱ자 · T자 · ㄷ자 · Z자 · 십자 · 동굴 윤곽에 기둥 · 회랑 · 발코니 · 단상 · 칸막이를 얹는다.
   문:   격벽문은 도착 구역의 벽에 있고 방향(d: 0 동, 1 남, 3 북)과 폭(w: 2 또는 4칸)을 가진다. 출발 구역을 확보한 뒤 다가가면 열린다.
   곁방(상점 · 보급 · 증강 · 이벤트 · 숨은 방)은 구역의 남 · 북 벽에 붙는다. 숨은 방은 문 자리를 막는 가림(hid)이 있고 미니맵에서 가려진다(tag 2).
   승강장은 입구(서쪽) · 출구(동쪽) 모두 폭 2칸 · 길이 5칸으로 같아, 그 안에서 다음 섹터로 바꿔도 형태가 이어진다.
   o: {types:[내부 구조…], shapes:[윤곽…], tpl: 배치 유형, roof, dens:{crate,barrel,bar}, feat:{pod,vent,sentry,mine,box}, rest:[곁방 종류…], hid:[[진입 방식, 방 종류]…], cut: 지름길 여부, rnd} */
var GEN_L=4,GEN_V=3, /* GEN_V: 생성 규칙 판. 저장한 시드가 같은 배치로 되살아나는지 가리는 데 씀 */
     /* 승강장의 복도 칸 수(문 칸 1을 더해 길이 5칸) */
    /* 배치 유형: 구역 1 · A1 · A2 · B1 · B2 · 4 · 5 · 보스가 놓이는 큰 칸 [열, 행]. 1구역의 서쪽과 보스의 동쪽은 비어 있어야 함 */
    GEN_TPL={ring:[[0,1],[0,0],[1,0],[0,2],[1,2],[1,1],[2,1],[3,1]],hook:[[0,1],[0,0],[1,0],[0,2],[1,2],[1,1],[2,1],[2,0]],
             stair:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[4,1]],step:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[3,0]],
             wind:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[2,2],[3,2]],fork:[[0,1],[0,0],[1,0],[1,1],[2,1],[2,0],[3,0],[4,0]],
             drop:[[0,1],[0,0],[1,0],[1,1],[2,1],[2,0],[3,0],[3,1]]},
    GEN_TPN={ring:'고리형',hook:'갈고리형',stair:'계단형',step:'되돌이형',wind:'굽이형',fork:'갈래형',drop:'낙차형'},
    GEN_LK=[[1,2],[1,4],[2,3],[4,5],[3,6],[5,6],[6,7],[7,8]],
    GEN_SHP=['rect','oct','round','ell','tee','uu','zed','plus','cave'],
    GEN_SHN={rect:'사각',oct:'팔각',round:'원형',ell:'ㄱ자',tee:'T자',uu:'ㄷ자',zed:'Z자',plus:'십자',cave:'동굴'};
function genSector(o){
  var R=o.rnd||Math.random,W=0,H=0,L=GEN_L,G,own,tag,t0,res=null,DV=[[1,0],[0,1],[-1,0],[0,-1]];
  function ri(a,b){return a+Math.floor(R()*(b-a+1))}
  function pick(a){return a[Math.floor(R()*a.length)]}
  function cl(v,a,b){return v<a?a:v>b?b:v}
  /* 곁방용 단순 방 */
  function mkMod(tp,w,h){var c=[],x,z;for(z=0;z<h;z++){c[z]=[];for(x=0;x<w;x++)c[z][x]=x===0||z===0||x===w-1||z===h-1?'#':'.'}return {tp:tp,w:w,h:h,c:c,sp:[]}}
  /* 구역 윤곽: 테두리 벽을 포함한 w×h 상자 안에서 열린 칸을 정함 */
  function outline(tp,w,h){
    var c=[],x,z,mx=w>>1,mz=h>>1,a,b,k,n,t,cnt,dx,dz,nw;
    for(z=0;z<h;z++){c[z]=[];for(x=0;x<w;x++)c[z][x]=x===0||z===0||x===w-1||z===h-1?'#':'.'}
    function blk(x0,z0,x1,z1){for(var z=Math.max(1,z0);z<=Math.min(h-2,z1);z++)for(var x=Math.max(1,x0);x<=Math.min(w-2,x1);x++)c[z][x]='#'}
    a=ri(Math.round(w*.3),Math.round(w*.42));b=ri(Math.round(h*.3),Math.round(h*.42));
    if(tp==='oct'){k=ri(3,5);for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)if(Math.min(x-1,w-2-x)+Math.min(z-1,h-2-z)<k)c[z][x]='#'}
    else if(tp==='round'){for(z=1;z<h-1;z++)for(x=1;x<w-1;x++){k=(x-mx)/(mx-.4);n=(z-mz)/(mz-.4);if(k*k+n*n>1)c[z][x]='#'}}
    else if(tp==='ell'){k=ri(0,3);blk(k&1?w-1-a:1,k&2?h-1-b:1,k&1?w-2:a,k&2?h-2:b)}
    else if(tp==='zed'){k=ri(0,1);blk(k?w-1-a:1,1,k?w-2:a,b);blk(k?1:w-1-a,h-1-b,k?a:w-2,h-2)}
    else if(tp==='tee'){k=ri(0,3);
      if(k<2){a=ri(Math.round(w*.22),Math.round(w*.3));b=ri(Math.round(h*.3),Math.round(h*.45));z=k?h-1-b:1;blk(1,z,a,z+b-1);blk(w-1-a,z,w-2,z+b-1)}
      else{b=ri(Math.round(h*.22),Math.round(h*.3));x=k===2?1:w-1-a;blk(x,1,x+a-1,b);blk(x,h-1-b,x+a-1,h-2)}}
    else if(tp==='uu'){k=ri(0,3);
      if(k<2){a=ri(Math.round(w*.25),Math.round(w*.36));b=ri(Math.round(h*.4),Math.round(h*.55));x=mx-(a>>1);blk(x,k?h-1-b:1,x+a-1,k?h-2:b)}
      else{a=ri(Math.round(w*.4),Math.round(w*.55));b=ri(Math.round(h*.25),Math.round(h*.36));z=mz-(b>>1);blk(k===2?1:w-1-a,z,k===2?a:w-2,z+b-1)}}
    else if(tp==='plus'){a=(w-2)/3|0;b=(h-2)/3|0;blk(1,1,a,b);blk(w-1-a,1,w-2,b);blk(1,h-1-b,a,h-2);blk(w-1-a,h-1-b,w-2,h-2)}
    else if(tp==='cave'){ /* 세포 자동자 네 번: 벽이 다섯 이상 둘러싸면 벽 */
      for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)c[z][x]=R()<.38?'#':'.';
      for(t=0;t<4;t++){nw=[];for(z=1;z<h-1;z++)for(x=1;x<w-1;x++){cnt=0;for(dz=-1;dz<2;dz++)for(dx=-1;dx<2;dx++)if(c[z+dz][x+dx]==='#')cnt++;nw.push(cnt>=5?'#':'.')}
        n=0;for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)c[z][x]=nw[n++]}}
    return c;
  }
  /* 가장 큰 바닥 덩어리만 남김. 반환값: 그 넓이 */
  function mainArea(m){
    var c=m.c,w=m.w,h=m.h,id=new Int16Array(w*h),n=0,best=0,bn=0,x,z,q,i,k,cnt,cur,nx,nz;
    for(z=1;z<h-1;z++)for(x=1;x<w-1;x++){if(c[z][x]!=='.'||id[z*w+x])continue;n++;q=[[x,z]];id[z*w+x]=n;i=0;cnt=0;
      while(i<q.length){cur=q[i++];cnt++;for(k=0;k<4;k++){nx=cur[0]+DV[k][0];nz=cur[1]+DV[k][1];if(c[nz][nx]==='.'&&!id[nz*w+nx]){id[nz*w+nx]=n;q.push([nx,nz])}}}
      if(cnt>best){best=cnt;bn=n}}
    for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)if(c[z][x]==='.'&&id[z*w+x]!==bn)c[z][x]='#';
    return best;
  }
  /* 내부 구조: 기둥 · 회랑 · 발코니 · 단상 · 칸막이. need: 문이 필요한 변(발코니가 문을 막지 않게) */
  function deco(m,k,boss,need){
    var c=m.c,w=m.w,h=m.h,mx=w>>1,mz=h>>1,x,z,ok,r,a,b,q,g2;
    function op(x,z){return !!c[z]&&c[z][x]==='.'}
    function open9(x,z){for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)if(!op(x+a,z+b))return false;return true}
    if(k==='bal'){r=[1,h-2].filter(function(z){if(need[z===1?3:1])return false;for(var x=1;x<w-1;x++)if(!op(x,z)||!op(x,z+(z===1?1:-1)))return false;return true});
      if(r.length){z=pick(r);c[z][2]='>';c[z][3]='>';for(x=4;x<w-1;x++)c[z][x]='U';for(x=5;x<w-2;x+=2)m.sp.push([x,z,3]);m.bal=z;m.ramp=[1,z];return}k='hall'}
    if(k==='pit'){ok=true;for(z=mz-2;z<=mz+2;z++)for(x=mx-4;x<=mx+2;x++)if(!op(x,z))ok=false;
      if(ok){c[mz][mx-3]='>';c[mz][mx-2]='>';for(z=mz-1;z<=mz+1;z++)for(x=mx-1;x<=mx+1;x++)c[z][x]='U';m.sp.push([mx,mz,3]);m.ramp=[mx-4,mz];return}k='hall'}
    if(k==='ring'){a=Math.max(2,w/6|0);b=Math.max(1,h/6|0);ok=true;for(q=mz-b-2;q<=mz+b+2;q++)for(g2=mx-a-2;g2<=mx+a+2;g2++)if(!op(g2,q))ok=false;
      if(ok){for(q=mz-b;q<=mz+b;q++)for(g2=mx-a;g2<=mx+a;g2++)c[q][g2]='#';return}k='hall'}
    if(k==='cells'){for(x=4;x<w-4;x+=4){q=ri(2,h-5);for(z=1;z<h-1;z++)if(z!==q&&z!==q+1&&op(x,z)&&(op(x-1,z)||op(x+1,z)))c[z][x]='#'}return}
    q=boss?4:3;for(z=3;z<h-3;z+=q)for(x=3;x<w-3;x+=q)if(open9(x,z)&&R()<(boss?.4:.7))c[z][x]='#';
  }
  /* 문을 낼 수 있는 자리: 변 d(0 동, 1 남, 2 서, 3 북)에서 벽 안쪽 두 줄이 모두 바닥인 곳의 좌표(변을 따라 잰 값) */
  function dslots(m,d){
    var c=m.c,o2=[],i,n=d%2?m.w:m.h,a=d===0?m.w-2:d===2?1:d===1?m.h-2:1,b=d===0?m.w-3:d===2?2:d===1?m.h-3:2;
    for(i=2;i<n-3;i++)if(d%2?c[a][i]==='.'&&c[a][i+1]==='.'&&c[b][i]==='.'&&c[b][i+1]==='.':c[i][a]==='.'&&c[i+1][a]==='.'&&c[i][b]==='.'&&c[i+1][b]==='.')o2.push(i);
    return o2;
  }
  function stageMod(boss,types,shp,need,tw,th){
    var t,tp,w,h,m;
    for(t=0;t<10;t++){tp=boss?pick(['oct','round','rect','plus']):pick(shp);w=boss?21:Math.max(15,tw-2*ri(0,2));h=boss?17:Math.max(13,th-2*ri(0,2));
      if(tp==='round'||tp==='plus'||tp==='cave'){w=Math.max(w,17);h=Math.max(h,15)}
      m={tp:tp,w:w,h:h,c:outline(tp,w,h),sp:[],bal:0};deco(m,boss?'hall':pick(types),boss,need);m.area=mainArea(m);
      if(m.area<(boss?150:95)||m.ramp&&m.c[m.ramp[1]][m.ramp[0]]!=='.')continue;
      if(need.some(function(v,d){return v&&!dslots(m,d).length}))continue;
      return m}
    m={tp:'rect',w:boss?21:17,h:boss?17:15,c:outline('rect',boss?21:17,boss?17:15),sp:[],bal:0};deco(m,'hall',boss,need);m.area=mainArea(m);return m;
  }
  function attempt(){
    var x,z,q,i,k;
    var types=(o.types||['hall']).filter(function(t){return t!=='cross'}),shp=o.shapes&&o.shapes.length?o.shapes:GEN_SHP,dn=o.dens||{},ft=o.feat||{},
        objs=[],gates=[],exits=[],crates=[],barrels=[],bars=[],keep={},stages=[],rooms=[],links=[],spawn=[],el=R()<.5?1:2,
        tpn=o.tpl&&GEN_TPL[o.tpl]?o.tpl:pick(Object.keys(GEN_TPL)),PZ=GEN_TPL[tpn].map(function(c){return [c[0],c[1]]}),nc=0,nr=0,
        kinds=['fight','fight',el===1?'elite':'fight','fight',el===2?'elite':'fight','fight',R()<.5?'elite':'fight','boss'],cols=[0,1,2,1,2,3,4,5],lanes=[0,1,1,2,2,0,0,0];
    if(!types.length)types=['hall'];
    PZ.forEach(function(c){nc=Math.max(nc,c[0]+1);nr=Math.max(nr,c[1]+1)});if(R()<.5)PZ.forEach(function(c){c[1]=nr-1-c[1]}); /* 위아래 뒤집기 */
    /* 구역마다 문이 필요한 변 */
    var need=[];for(i=0;i<8;i++)need.push([0,0,0,0]);need[0][2]=1;need[7][0]=1;
    var LD=GEN_LK.map(function(lk){var a=PZ[lk[0]-1],b=PZ[lk[1]-1],dx=b[0]-a[0],dz=b[1]-a[1],d=dx===1&&!dz?0:dz===1&&!dx?1:dz===-1&&!dx?3:-1;if(d>=0){need[lk[0]-1][d]=1;need[lk[1]-1][(d+2)%4]=1}return d});
    if(LD.indexOf(-1)>=0)return null;
    var tw=[],th=[];for(i=0;i<nc;i++)tw[i]=ri(8,11)*2+1;for(i=0;i<nr;i++)th[i]=ri(7,9)*2+1;
    for(i=0;i<8;i++)stages.push({id:i+1,col:cols[i],lane:lanes[i],kind:kinds[i],pre:[],nxt:[],ins:[],outs:[],m:stageMod(kinds[i]==='boss',types,shp,need[i],tw[PZ[i][0]],th[PZ[i][1]])});
    /* 큰 칸의 크기: 그 열 · 행에서 가장 큰 구역 + 사이 간격(0이면 벽이 맞붙음) */
    var cw=[],rh=[],gx=[],gz=[],cx0=[],rz0=[],m,s;
    for(i=0;i<nc;i++){cw[i]=0;gx[i]=pick([0,0,0,1,2,3])}for(i=0;i<nr;i++){rh[i]=0;gz[i]=pick([0,0,0,1,2,3])}
    stages.forEach(function(s,n){cw[PZ[n][0]]=Math.max(cw[PZ[n][0]],s.m.w);rh[PZ[n][1]]=Math.max(rh[PZ[n][1]],s.m.h)});
    cx0[0]=13;for(i=1;i<nc;i++)cx0[i]=cx0[i-1]+cw[i-1]+gx[i-1];rz0[0]=10;for(i=1;i<nr;i++)rz0[i]=rz0[i-1]+rh[i-1]+gz[i-1];
    W=cx0[nc-1]+cw[nc-1]+14;H=rz0[nr-1]+rh[nr-1]+10;
    G=[];own=new Uint8Array(W*H);tag=new Uint8Array(W*H);for(z=0;z<H;z++){G[z]=[];for(x=0;x<W;x++)G[z][x]='#'}
    function free(ox,oz,w,h){if(ox<1||oz<1||ox+w>W-1||oz+h>H-1)return false;for(var z=oz;z<oz+h;z++)for(var x=ox;x<ox+w;x++)if(own[z*W+x])return false;return true}
    function stamp(m,ox,oz,id){m.ox=ox;m.oz=oz;for(var z=0;z<m.h;z++)for(var x=0;x<m.w;x++){G[oz+z][ox+x]=m.c[z][x];own[(oz+z)*W+ox+x]=id}}
    function carve(x,z,t,id){G[z][x]='.';if(t)tag[z*W+x]=t;if(id)own[z*W+x]=id}
    function near(x,z){for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)keep[(x+a)+'_'+(z+b)]=1} /* 문 주변은 비워 둠 */
    /* 큰 칸 안에서의 자리: 문이 있는 쪽 벽으로 붙임(양쪽에 문이 있으면 아무 쪽) */
    stages.forEach(function(s,n){var m=s.m,c=PZ[n],nd=need[n],sx=cw[c[0]]-m.w,sz=rh[c[1]]-m.h,mx=nd[0]&&!nd[2]?2:nd[2]&&!nd[0]?0:ri(0,2),mz=nd[1]&&!nd[3]?2:nd[3]&&!nd[1]?0:ri(0,2);
      if(n===0)mx=nd[0]?ri(0,2):0;if(n===7)mx=nd[2]?ri(0,2):2;stamp(m,cx0[c[0]]+[0,sx>>1,sx][mx],rz0[c[1]]+[0,sz>>1,sz][mz],s.id)});
    /* 벽에서 안쪽으로 바닥을 만날 때까지 판다(윤곽이 들어간 자리의 문). 변 d의 좌표 p부터 폭 w칸 */
    function reach(s,d,p,w){
      var m=s.m,k,j,x,z,all;
      for(k=1;k<(d%2?m.h:m.w)-2;k++){all=true;
        for(j=0;j<w;j++){x=d===0?m.ox+m.w-1-k:d===2?m.ox+k:p+j;z=d===1?m.oz+m.h-1-k:d===3?m.oz+k:p+j;if(G[z][x]==='U'||G[z][x]==='>')return false;if(G[z][x]!=='.')all=false}
        if(all&&k>1)return true;
        for(j=0;j<w;j++){x=d===0?m.ox+m.w-1-k:d===2?m.ox+k:p+j;z=d===1?m.oz+m.h-1-k:d===3?m.oz+k:p+j;carve(x,z,0,s.id);near(x,z)}}
      return false}
    /* 연결: a의 d쪽 변과 b의 맞은편 변 사이에 문을 냄. 사이 간격만큼 목이 생기고, 4칸 이상이면 전실로 넓힘 */
    function join(a,b,d,id){
      var ma=a.m,mb=b.m,hz=d===0,oa=hz?ma.oz:ma.ox,ob=hz?mb.oz:mb.ox,sa=dslots(ma,d).map(function(v){return oa+v}),sb=dslots(mb,(d+2)%4).map(function(v){return ob+v}),
          lo=Math.max(oa,ob)+2,hi=Math.min(oa+(hz?ma.h:ma.w),ob+(hz?mb.h:mb.w))-4,I,c,p,w=2,wa,wb,t0,t1,t,j,gap,ix,iz,lob=0;
      if(hi<lo)return false;
      I=sa.filter(function(v){return sb.indexOf(v)>=0});
      if(I.length)p=pick(I);else{c=sa.filter(function(v){return v>=lo&&v<=hi});if(c.length)p=pick(c);else{c=sb.filter(function(v){return v>=lo&&v<=hi});p=c.length?pick(c):(lo+hi)>>1}}
      if(I.indexOf(p+1)>=0&&I.indexOf(p+2)>=0&&R()<.4)w=4;
      wa=d===0?ma.ox+ma.w-1:d===1?ma.oz+ma.h-1:ma.oz;wb=d===0?mb.ox:d===1?mb.oz:mb.oz+mb.h-1;t0=Math.min(wa,wb);t1=Math.max(wa,wb);gap=t1-t0-1;if(d===3?wb>=wa:wb<=wa)return false;
      for(t=t0+1;t<t1;t++)for(j=0;j<w;j++)if(own[hz?(p+j)*W+t:t*W+p+j])return false;
      if(gap>=4&&w===2&&R()<.7){lob=1;for(t=t0+2;t<t1-1;t++)for(j=-1;j<3;j++)if(own[hz?(p+j)*W+t:t*W+p+j])lob=0}
      for(t=t0;t<=t1;t++)for(j=0;j<w;j++)carve(hz?t:p+j,hz?p+j:t,1,id);
      if(lob){for(t=t0+2;t<t1-1;t++)for(j=-1;j<3;j++)carve(hz?t:p+j,hz?p+j:t,1,id);t=t0+2;crates.push([hz?t:p-1,hz?p-1:t,1,1,1.2]);t=t1-2;crates.push([hz?t:p+2,hz?p+2:t,-1,-1,1.2])}
      if(!reach(a,d,p,w)||!reach(b,(d+2)%4,p,w))return false;
      ix=hz?wb+1:p;iz=hz?p:d===1?wb+1:wb-1;
      for(j=0;j<w;j++){near(hz?wa-1:p+j,hz?p+j:d===1?wa-1:wa+1);near(hz?ix:p+j,hz?p+j:iz)}
      a.outs.push({x:hz?wa:p,z:hz?p:wa,d:d,w:w});b.ins.push({x:hz?wb:p,z:hz?p:wb,d:d,w:w,ix:ix,iz:iz});
      a.nxt.push(b.id);b.pre.push(a.id);gates.push({id:'lnk',st:b.id,src:a.id,x:ix,z:iz,d:d,w:w});links.push({a:a.id,b:b.id,g:gates.length-1,d:d,w:w,n:gap,lob:lob});return true}
    var s1=stages[0],a1=stages[1],a2=stages[2],b1=stages[3],b2=stages[4],s4=stages[5],s5=stages[6],s6=stages[7],ez,xe,zx,c0;
    /* 입구 승강장: 1구역의 서쪽 벽에서 서쪽으로 */
    c0=dslots(s1.m,2);if(!c0.length)return null;ez=s1.m.oz+pick(c0);x=s1.m.ox;
    for(q=x-L;q<x;q++)for(i=0;i<2;i++){if(own[(ez+i)*W+q])return null;carve(q,ez+i,1,250)}
    carve(x,ez,0,1);carve(x,ez+1,0,1);near(x+1,ez);near(x+1,ez+1);s1.ins.push({x:x,z:ez,d:0,w:2,ix:x+1,iz:ez});gates.push({id:'in',st:1,src:0,x:x+1,z:ez,d:0,w:2});
    for(k=0;k<8;k++)if(!join(stages[GEN_LK[k][0]-1],stages[GEN_LK[k][1]-1],LD[k],201+k))return null;
    /* 출구 승강장: 보스 구역의 동쪽 벽에서 동쪽으로 */
    c0=dslots(s6.m,0);if(!c0.length)return null;zx=s6.m.oz+pick(c0);xe=s6.m.ox+s6.m.w-1;
    for(x=xe+1;x<=xe+L;x++)for(q=0;q<2;q++)if(own[(zx+q)*W+x])return null;
    for(x=xe;x<=xe+L;x++)for(q=0;q<2;q++)carve(x,zx+q,1,251);near(xe-1,zx);near(xe-1,zx+1);
    s6.outs.push({x:xe,z:zx,d:0,w:2});gates.push({id:'out',n:0,st:s6.id,x:xe,z:zx,d:0,w:2});exits.push({x:xe,z:zx,kind:'next'});
    /* 곁방: 구역의 남 · 북 벽에 붙음. hid가 있으면 문 자리를 가림으로 막고 방 전체를 미니맵에서 가림 */
    function side(s,kind,hid,w,h){
      var t,m,cr,ns,dc,sm,sdc,ox,oz,bz,sz2,rid=100+rooms.length,r,x,z;
      for(t=0;t<22;t++){m=s.m;cr=[2,m.w-4];ns=m.bal===1?1:m.bal?-1:R()<.5?1:-1;dc=ri(cr[0],cr[1]);
        sm=mkMod('hall',w||pick([7,9]),h||pick([5,7]));sdc=ri(1,sm.w-3);ox=m.ox+dc-sdc;oz=ns>0?m.oz+m.h:m.oz-sm.h;if(!free(ox,oz,sm.w,sm.h))continue;
        if(G[ns>0?m.oz+m.h-2:m.oz+1][m.ox+dc]!=='.'||G[ns>0?m.oz+m.h-2:m.oz+1][m.ox+dc+1]!=='.'||keep[(m.ox+dc)+'_'+(ns>0?m.oz+m.h-2:m.oz+1)]||keep[(m.ox+dc+1)+'_'+(ns>0?m.oz+m.h-2:m.oz+1)])continue;
        stamp(sm,ox,oz,rid);bz=ns>0?m.oz+m.h-1:m.oz;sz2=ns>0?oz:oz+sm.h-1;
        carve(m.ox+dc,bz,0,rid);carve(m.ox+dc+1,bz,0,rid);carve(ox+sdc,sz2,0,rid);carve(ox+sdc+1,sz2,0,rid);
        near(m.ox+dc,bz+(ns>0?-1:1));near(m.ox+dc+1,bz+(ns>0?-1:1));near(ox+sdc,sz2+(ns>0?1:-1));near(ox+sdc+1,sz2+(ns>0?1:-1));
        if(hid){for(z=oz;z<oz+sm.h;z++)for(x=ox;x<ox+sm.w;x++)if(G[z][x]!=='#')tag[z*W+x]=2;tag[bz*W+m.ox+dc]=tag[bz*W+m.ox+dc+1]=2;
          objs.push({k:'hid',e:hid,x:m.ox+dc,z:bz,ns:ns,room:rid,st:s.id})}
        r={id:rid,kind:kind,st:s.id,hid:hid||null,x0:ox,z0:oz,x1:ox+sm.w-1,z1:oz+sm.h-1,ns:ns,door:{x:m.ox+dc,z:bz},far:ns>0?oz+sm.h-2:oz+1,cx:ox+(sm.w>>1),cz:oz+(sm.h>>1)};rooms.push(r);return r}
      return null}
    /* 지름길: 문으로 이어지지 않은 위아래 이웃 구역을 잇는 숨은 통로. 양 끝이 가림으로 막혀 있음 */
    if(o.cut){var prs=[],ta,tb,ma,mb,c1,okc,zt,zb,cxk;
      for(i=0;i<7;i++)for(q=0;q<7;q++){if(i===q||PZ[i][0]!==PZ[q][0]||PZ[q][1]-PZ[i][1]!==1)continue;if(stages[i].nxt.indexOf(q+1)>=0||stages[q].nxt.indexOf(i+1)>=0)continue;prs.push([stages[i],stages[q]])}
      if(prs.length){k=pick(prs);ta=k[0];tb=k[1];ma=ta.m;mb=tb.m;zt=ma.oz+ma.h-1;zb=mb.oz;c0=Math.max(ma.ox,mb.ox)+2;c1=Math.min(ma.ox+ma.w,mb.ox+mb.w)-4;okc=false;
        for(i=0;i<12&&!okc&&c1>=c0;i++){cxk=ri(c0,c1);okc=G[zt-1][cxk]==='.'&&G[zt-1][cxk+1]==='.'&&G[zb+1][cxk]==='.'&&G[zb+1][cxk+1]==='.'&&!keep[cxk+'_'+(zt-1)]&&!keep[cxk+'_'+(zb+1)];
          for(z=zt+1;okc&&z<zb;z++)for(q=0;q<2;q++)if(own[z*W+cxk+q])okc=false}
        if(okc){for(z=zt;z<=zb;z++)for(q=0;q<2;q++){carve(cxk+q,z,2,99);tag[z*W+cxk+q]=2}
          near(cxk,zt-1);near(cxk+1,zt-1);near(cxk,zb+1);near(cxk+1,zb+1);
          objs.push({k:'hid',e:'crack',x:cxk,z:zt,ns:1,room:99,st:ta.id,cut:tb.id},{k:'hid',e:'crack',x:cxk,z:zb,ns:-1,room:99,st:tb.id,cut:ta.id});
          rooms.push({id:99,kind:'h_cut',st:ta.id,hid:'crack',x0:cxk,z0:zt,x1:cxk+1,z1:zb,ns:1,door:{x:cxk,z:zt},far:zb,cx:cxk,cz:(zt+zb)>>1})}}}
    var cmb=[s1,a1,b1,a2,b2,s4,s5],rk=o.rest||['supply','shop','perk'],hd=o.hid||[],r0;
    function sideAny(s,kind,hid,w,h){var l=cmb.slice(),r=side(s,kind,hid,w,h),t;while(!r&&l.length){t=l.splice(Math.floor(R()*l.length),1)[0];if(t!==s)r=side(t,kind,hid,w,h)}if(!r&&w>9)r=sideAny(s,kind,hid,9,5);return r}
    rk.forEach(function(k,n){var s=k==='supply'?pick([a2,b2,s4]):k==='shop'?pick([s4,s5,a1,b1]):pick(cmb);r0=sideAny(s,k,null,k==='shop'?13:11,7);
      if(!r0)return;
      if(k==='shop')for(x=r0.x0+2;x<r0.x1-1;x+=2)objs.push({k:'stall',x:x,z:r0.far,r:r0.ns>0?1:0,room:r0.id});
      else if(k==='supply')[[r0.x0+1,r0.far],[r0.x1-1,r0.far],[r0.x0+1,r0.far+(r0.ns>0?-2:2)],[r0.x1-1,r0.far+(r0.ns>0?-2:2)],[r0.cx,r0.far]].forEach(function(p,n2){if(G[p[1]][p[0]]==='.'&&!keep[p[0]+'_'+p[1]])objs.push({k:n2===4?'lock':'box',x:p[0],z:p[1],room:r0.id})});
      else objs.push({k:k==='event'?'evt':'perk',x:r0.cx,z:r0.cz,room:r0.id})});
    hd.forEach(function(h){var s,big=h[1]==='h_smug'||h[1]==='h_amb',l=cmb.slice();r0=null;while(!r0&&l.length){s=l.splice(Math.floor(R()*l.length),1)[0];r0=side(s,h[1],h[0],big?9:0,big?7:0)||side(s,h[1],h[0],7,5)}if(!r0)return;
      objs.push(h[1]==='h_smug'?{k:'stall',x:r0.cx,z:r0.far,r:r0.ns>0?1:0,room:r0.id,smug:1}:{k:'cache',t:h[1],x:r0.cx,z:r0.cz,room:r0.id,st:s.id})});
    /* 적 출현 칸 · 소품 · 기믹: 구역마다 */
    var bad=false;
    stages.forEach(function(s){
      var cells=[],sp=[],m0=s.m,gxs=s.ins[0].ix,gzs=s.ins[0].iz,c2,rv,bx=m0.ox+(m0.w>>1),bz2=m0.oz+(m0.h>>1),bd=1e9,j;
      [m0].forEach(function(md){for(var z=1;z<md.h-1;z++)for(var x=1;x<md.w-1;x++){var wx=md.ox+x,wz=md.oz+z,far=true;if(G[wz][wx]!=='.'||own[wz*W+wx]!==s.id||keep[wx+'_'+wz])continue;cells.push([wx,wz]);
          for(j=0;j<s.ins.length;j++)if(Math.abs(wx-s.ins[j].ix)+Math.abs(wz-s.ins[j].iz)<=5)far=false;if(far)sp.push([wx,wz,0])}
        md.sp.forEach(function(p){sp.push([md.ox+p[0],md.oz+p[1],p[2]])})});
      if(sp.length<6){bad=true;return}
      /* 가운데: 모듈 중심에서 가장 가까운 바닥 칸(회랑형은 중심이 벽) */
      cells.forEach(function(c){var d=Math.abs(c[0]-bx)+Math.abs(c[1]-bz2);if(d<bd){bd=d;s.center=[c[0],c[1]]}});
      s.spawn=sp;s.start=[gxs,gzs];sp.forEach(function(p){spawn.push(p)});
      /* 장치 자리: 사방이 트이고 문과 가운데에서 떨어진 칸. 목표물 · 함정 · 이벤트 소품용으로 비워 둠 */
      s.slots=[];
      if(s.kind!=='boss')for(var lv=0;lv<3&&s.slots.length<2;lv++){ /* 좁은 모듈에서는 조건을 낮춰 두 자리 이상 확보 */
        var cand=cells.filter(function(c){var dx,dz,n4=0;if(Math.abs(c[0]-s.center[0])+Math.abs(c[1]-s.center[1])<2)return false;
          for(j=0;j<s.ins.length;j++)if(Math.abs(c[0]-s.ins[j].ix)+Math.abs(c[1]-s.ins[j].iz)<(lv?5:7))return false;
          for(j=0;j<s.outs.length;j++)if(Math.abs(c[0]-s.outs[j].x)+Math.abs(c[1]-s.outs[j].z)<4)return false;
          for(dz=-1;dz<2;dz++)for(dx=-1;dx<2;dx++)if(G[c[1]+dz]&&G[c[1]+dz][c[0]+dx]==='.'){if(!dx||!dz)n4++}else if(!lv)return false;
          return lv===0||n4>=(lv===1?5:4)});
        while(s.slots.length<4&&cand.length){c2=cand.splice(Math.floor(R()*cand.length),1)[0];
          if(s.slots.some(function(o){return Math.abs(o[0]-c2[0])+Math.abs(o[1]-c2[1])<4}))continue;s.slots.push([c2[0],c2[1]]);cells.splice(cells.indexOf(c2),1)}}
      function take(){return cells.length?cells.splice(Math.floor(R()*cells.length),1)[0]:null}
      for(q=0;q<cells.length;q++){c2=cells[q];rv=R();if(c2[0]===s.center[0]&&c2[1]===s.center[1])continue;
        if(rv<(dn.crate||0)){crates.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1,R()<.3?2.4:1.2]);if(R()<.3)crates.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1,1.2])}
        else if(rv<(dn.crate||0)+(dn.barrel||0))barrels.push([c2[0],c2[1],R()<.5?1:-1,R()<.5?1:-1]);
        else if(rv<(dn.crate||0)+(dn.barrel||0)+(dn.bar||0)){ /* 방벽: 옆줄로 돌아갈 수 있는 곳에만 */
          var ax=R()<.5?'x':'z',ux=ax==='x'?1:0,uz=1-ux,okb=true,t;
          for(t=-1;t<2;t++)if(G[c2[1]+ux*t]===undefined||G[c2[1]+ux*t][c2[0]+uz*t]!=='.'||G[c2[1]+uz+ux*t][c2[0]+ux+uz*t]!=='.')okb=false;
          if(okb)bars.push([c2[0],c2[1],ax])}}
      if(s.kind!=='boss'){
        for(q=0;q<(ft.pod||0);q++){c2=take();if(c2&&!(c2[0]===s.center[0]&&c2[1]===s.center[1]))objs.push({k:'pod',x:c2[0],z:c2[1],st:s.id})}
        for(q=0;q<(ft.sentry||0);q++){c2=take();if(c2)objs.push({k:'sentry',x:c2[0],z:c2[1],st:s.id})}
        for(q=0;q<(ft.vent||0);q++){c2=take();if(c2)objs.push({k:'vent',x:c2[0],z:c2[1],st:s.id})}
        for(q=0;q<(ft.mine||0);q++){c2=take();if(c2&&Math.abs(c2[0]-gxs)+Math.abs(c2[1]-gzs)>6)objs.push({k:'mine',x:c2[0],z:c2[1],st:s.id})}
        if(R()<(ft.box||0)){c2=take();if(c2)objs.push({k:'box',x:c2[0],z:c2[1],st:s.id})}}
      /* 입구 엄폐: 문에서 두세 칸 안쪽 양옆에 낮은 상자를 보장 → 들어서자마자 몸을 숨길 곳이 있음 */
      s.ins.forEach(function(d){var ec=0,f=DV[d.d],lx=f[0]?0:1,lz=f[0]?1:0;[[1,-1,1],[1,d.w,-1],[2,-1,1],[2,d.w,-1],[3,0,1],[3,d.w-1,-1]].forEach(function(p){var wx=d.ix+f[0]*p[0]+lx*p[1],wz=d.iz+f[1]*p[0]+lz*p[1];
        if(ec<2&&G[wz]&&G[wz][wx]==='.'&&own[wz*W+wx]===s.id&&!keep[wx+'_'+wz]&&!objs.some(function(ob){return ob.x===wx&&ob.z===wz})){crates.push([wx,wz,f[0]?-f[0]:p[2],f[1]?-f[1]:p[2],1.2]);ec++}})});
    });
    if(bad)return null;
    /* 사용한 영역만 잘라 내고 좌표를 옮김 */
    var x0=W,z0=H,x1=0,z1=0;for(z=0;z<H;z++)for(x=0;x<W;x++)if(G[z][x]!=='#'){if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
    x0--;z0--;x1++;z1++;var w2=x1-x0+1,h2=z1-z0+1,grid=[],tg=new Uint8Array(w2*h2),ow=new Uint8Array(w2*h2),ceil=o.roof?new Float32Array(w2*h2):null;
    for(z=0;z<h2;z++){grid.push(G[z+z0].slice(x0,x1+1).join(''));for(x=0;x<w2;x++){tg[z*w2+x]=tag[(z+z0)*W+x+x0];ow[z*w2+x]=own[(z+z0)*W+x+x0];if(ceil)ceil[z*w2+x]=tg[z*w2+x]===1?3.4:6}}
    function sh2(a){a[0]-=x0;a[1]-=z0;return a}function sho(p){p.x-=x0;p.z-=z0;return p}
    crates.forEach(sh2);barrels.forEach(sh2);bars.forEach(sh2);spawn.forEach(sh2);stages.forEach(function(s){s.slots.forEach(sh2)});gates.forEach(sho);exits.forEach(sho);objs.forEach(sho);
    rooms.forEach(function(r){r.x0-=x0;r.x1-=x0;r.z0-=z0;r.z1-=z0;r.cx-=x0;r.cz-=z0;r.far-=z0;sho(r.door)});
    var out=stages.map(function(s){var m=s.m;
      return {id:s.id,col:s.col,lane:s.lane,kind:s.kind,shape:m.tp,area:m.area,nmod:cl(Math.round(m.area/130),1,3),pre:s.pre,nxt:s.nxt,x0:m.ox-x0,z0:m.oz-z0,x1:m.ox+m.w-1-x0,z1:m.oz+m.h-1-z0,spawn:s.spawn,center:[s.center[0]-x0,s.center[1]-z0],start:[s.start[0]-x0,s.start[1]-z0],slots:s.slots,
        ins:s.ins.map(function(d){return {x:d.x-x0,z:d.z-z0,d:d.d,w:d.w}}),outs:s.outs.map(function(d){return {x:d.x-x0,z:d.z-z0,d:d.d,w:d.w}})}});
    /* 갈림길의 이름: 두 길의 첫 구역이 놓인 방향 */
    var la=out[1],lb=out[3],ldx=(la.x0+la.x1)-(lb.x0+lb.x1),ldz=(la.z0+la.z1)-(lb.z0+lb.z1),lanes=Math.abs(ldz)>=Math.abs(ldx)?(ldz<0?['','북쪽 길','남쪽 길']:['','남쪽 길','북쪽 길']):(ldx<0?['','서쪽 길','동쪽 길']:['','동쪽 길','서쪽 길']);
    return {gen:1,id:'infinite',kind:'sector',grid:grid,tag:tg,own:ow,ceil:ceil,crates:crates,barrels:barrels,bars:bars,spawn:spawn,
      pads:[],ports:[],marks:[],start:[s1.m.ox-L+1-x0,ez-z0],entry:{x:s1.m.ox-L-x0,z:ez-z0},len:L+1,gates:gates,exits:exits,objs:objs,stages:out,rooms:rooms,links:links,tpl:tpn,lanes:lanes,
      center:out[0].center};
  }
  for(t0=0;t0<120&&!res;t0++)res=attempt();
  return res;
}
/* 생성 결과 검증: 입구에서 모든 구역 · 문 · 출구 · 출현 칸 · 기믹 · 곁방까지 지상으로 이어지는지(경사로는 벽으로 간주) */
function secCheck(d){
  var w=d.grid[0].length,h=d.grid.length,seen=new Uint8Array(w*h),q=[[d.start[0],d.start[1]]],i=0,c,k,nx,nz,bad=[],D=[[1,0],[-1,0],[0,1],[0,-1]],blk={};
  d.grid.forEach(function(r,z){if(r.length!==w)bad.push('row '+z)});
  d.bars.forEach(function(b){var a=b[1]*w+b[0],e=b[2]==='x'?a+1:a+w;blk[a+'_'+e]=blk[e+'_'+a]=1});
  function fl(x,z){var t=d.grid[z]&&d.grid[z][x];return t==='.'||t==='U'}
  if(!fl(q[0][0],q[0][1]))bad.push('start');else seen[q[0][1]*w+q[0][0]]=1;
  while(i<q.length){c=q[i++];for(k=0;k<4;k++){nx=c[0]+D[k][0];nz=c[1]+D[k][1];if(fl(nx,nz)&&!seen[nz*w+nx]&&!blk[(c[1]*w+c[0])+'_'+(nz*w+nx)]){seen[nz*w+nx]=1;q.push([nx,nz])}}}
  d.exits.forEach(function(e,n){if(!seen[e.z*w+e.x+d.len-1])bad.push('exit '+n)});
  if(d.stages.length!==8)bad.push('stages '+d.stages.length);
  d.stages.forEach(function(s){
    if(d.own[s.start[1]*w+s.start[0]]!==s.id)bad.push('own '+s.id);
    if(!seen[s.start[1]*w+s.start[0]])bad.push('stage '+s.id);if(!seen[s.center[1]*w+s.center[0]])bad.push('center '+s.id);
    s.spawn.forEach(function(p,n){if(p[2]===0&&!seen[p[1]*w+p[0]])bad.push('spawn '+s.id+'.'+n);if(d.own[p[1]*w+p[0]]!==s.id)bad.push('spawn own '+s.id+'.'+n)});
    s.ins.forEach(function(p,n){if(!seen[p.z*w+p.x])bad.push('in '+s.id+'.'+n)});s.outs.forEach(function(p,n){if(!seen[p.z*w+p.x])bad.push('out '+s.id+'.'+n)})});
  d.gates.forEach(function(g,n){var dd=g.d||0,ww=g.w||2,j,hz=dd===0,bx=dd===0?-1:0,bz=dd===1?-1:dd===3?1:0;for(j=0;j<ww;j++)if(!fl(g.x+(hz?0:j),g.z+(hz?j:0))||!fl(g.x+(hz?0:j)+bx,g.z+(hz?j:0)+bz))bad.push('gate '+n)});
  d.rooms.forEach(function(r){if(!seen[r.cz*w+r.cx])bad.push('room '+r.id+' '+r.kind)});
  d.objs.forEach(function(o,n){if(!seen[o.z*w+o.x])bad.push('obj '+n+' '+o.k)});
  return bad;
}
