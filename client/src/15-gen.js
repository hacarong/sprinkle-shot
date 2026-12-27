
/* ================= 딥 섹터 생성기 ================= */
/* 섹터 하나(구역 6개 + 곁방)를 한 장의 격자로 만든다. 순수 함수: DOM · Three.js에 의존하지 않아 Node에서 검증 가능.
   배치(서→동): [입구 승강장] → 1구역 → 갈림길(북쪽 길 2 · 3구역 / 남쪽 길 2 · 3구역) → 4구역 → 5구역 → 보스 → [출구 승강장]
   구역 사이는 폭 2칸 통로로 이어지고 월드를 바꾸지 않는다. 통로 끝(도착 구역의 서쪽 문)에 격벽문이 하나 있어, 출발 구역을 확보한 뒤 다가가면 열린다.
   곁방(상점 · 보급 · 증강 · 숨은 방)은 구역의 남 · 북 벽에 붙는다. 숨은 방은 문 자리를 막는 가림(hid)이 있고 미니맵에서 가려진다(tag 2).
   승강장은 입구 · 출구 모두 폭 2칸 · 길이 5칸으로 같아, 그 안에서 다음 섹터로 바꿔도 형태가 이어진다.
   o: {types:[모듈 형태…], roof, dens:{crate,barrel,bar}, feat:{pod,vent,sentry,mine,box}, rest:[곁방 종류…], hid:[[진입 방식, 방 종류]…], cut: 지름길 여부, rnd} */
var GEN_L=4; /* 승강장의 복도 칸 수(문 칸 1을 더해 길이 5칸) */
function genSector(o){
  var R=o.rnd||Math.random,W=184,H=112,L=GEN_L,G,own,tag,t0,res=null;
  function ri(a,b){return a+Math.floor(R()*(b-a+1))}
  function pick(a){return a[Math.floor(R()*a.length)]}
  function cl(v,a,b){return v<a?a:v>b?b:v}
  /* 모듈: 테두리 벽을 포함한 w×h 격자. 형태마다 내부 구조가 다름 */
  function mkMod(tp,w,h,plain){
    var c=[],x,z,k,m={tp:tp,w:w,h:h,c:c,sp:[]},mx=w>>1,mz=h>>1;
    for(z=0;z<h;z++){c[z]=[];for(x=0;x<w;x++)c[z][x]=x===0||z===0||x===w-1||z===h-1?'#':'.'}
    if(tp==='hall'){if(!plain&&w>=9&&h>=9)for(z=3;z<h-3;z+=3)for(x=3;x<w-3;x+=3)if(R()<.75)c[z][x]='#'}      /* 기둥 홀 */
    else if(tp==='ring'){for(z=3;z<h-3;z++)for(x=3;x<w-3;x++)c[z][x]='#'}                                    /* 중앙 블록을 도는 회랑 */
    else if(tp==='cross'){var cw=(w-2)/3|0,ch=(h-2)/3|0;m.cw=cw;m.ch=ch;                                     /* 십자형 */
      for(z=1;z<h-1;z++)for(x=1;x<w-1;x++)if((x<=cw||x>=w-1-cw)&&(z<=ch||z>=h-1-ch))c[z][x]='#'}
    else if(tp==='bal'){c[1][2]='>';c[1][3]='>';for(x=4;x<w-1;x++)c[1][x]='U';for(x=5;x<w-2;x+=2)m.sp.push([x,1,3])}  /* 북쪽 발코니 */
    else if(tp==='pit'){c[mz][mx-3]='>';c[mz][mx-2]='>';for(z=mz-1;z<=mz+1;z++)for(x=mx-1;x<=mx+1;x++)c[z][x]='U';m.sp.push([mx,mz,3])} /* 중앙 단상 */
    else if(tp==='cells'){for(x=4;x<w-4;x+=4){k=ri(1,h-4);for(z=1;z<h-1;z++)if(z!==k&&z!==k+1)c[z][x]='#'}}   /* 칸막이 방 */
    return m;
  }
  function rows(m){var a=m.tp==='cross'?1+m.ch:2,b=m.tp==='cross'?m.h-3-m.ch:m.h-4;return [a,Math.max(a,b)]}
  function cols(m){var a=m.tp==='cross'?1+m.cw:2,b=m.tp==='cross'?m.w-3-m.cw:m.w-4;return [a,Math.max(a,b)]}
  function attempt(){
    var x,z,q,i;G=[];own=new Uint8Array(W*H);tag=new Uint8Array(W*H);for(z=0;z<H;z++){G[z]=[];for(x=0;x<W;x++)G[z][x]='#'}
    var mid=H>>1,LG=ri(15,17),types=o.types||['hall'],two=types.filter(function(t){return t!=='cross'}),dn=o.dens||{},ft=o.feat||{},
        objs=[],gates=[],exits=[],crates=[],barrels=[],bars=[],keep={},stages=[],rooms=[],links=[],spawn=[],el=R()<.5?1:2;
    if(!two.length)two=['hall'];
    function free(ox,oz,w,h){if(ox<1||oz<1||ox+w>W-1||oz+h>H-1)return false;for(var z=oz;z<oz+h;z++)for(var x=ox;x<ox+w;x++)if(own[z*W+x])return false;return true}
    function stamp(m,ox,oz,id){m.ox=ox;m.oz=oz;for(var z=0;z<m.h;z++)for(var x=0;x<m.w;x++){G[oz+z][ox+x]=m.c[z][x];own[(oz+z)*W+ox+x]=id}}
    function carve(x,z,t,id){G[z][x]='.';if(t)tag[z*W+x]=t;if(id)own[z*W+x]=id}
    function near(x,z){for(var a=-1;a<2;a++)for(var b=-1;b<2;b++)keep[(x+a)+'_'+(z+b)]=1} /* 문 주변은 비워 둠 */
    function stg(col,lane,kind,nin,nout,nm){var s={id:stages.length+1,col:col,lane:lane,kind:kind,nin:nin||1,nout:nout||1,nm:nm||1,pre:[],nxt:[],mods:[],ins:[],outs:[]};stages.push(s);return s}
    /* 구역 놓기: 서쪽 문 줄을 dz에 맞추거나(곧은 통로), 가운데 줄을 zc에 맞춤(꺾인 통로). 모듈이 둘이면 동쪽으로 이어 붙임 */
    function place(s,ox,op){
      var cx=ox,dz=0,i,m,rr,dr,oz,tp,sz,ed,tl=s.kind==='boss'?['hall']:s.nin>1||s.nout>1?two:types,zc=op.zc;
      for(i=0;i<s.nm;i++){
        tp=pick(tl);sz=s.kind==='boss'?[17,15]:[ri(13,17),ri(11,15)];
        if(tp==='cells')sz[0]=Math.max(13,sz[0]);if(sz[0]%2===0)sz[0]++;if(sz[1]%2===0)sz[1]++;
        m=mkMod(tp,sz[0],sz[1]);rr=rows(m);
        if(i===0){
          if(s.nin>1){m.wd=[ri(rr[0],rr[0]+1),ri(rr[1]-1,rr[1])];if(m.wd[1]-m.wd[0]<3)return false;oz=zc-(m.h>>1)}
          else if(op.dz!=null){dr=zc!=null?cl(op.dz-(zc-(m.h>>1)),rr[0],rr[1]):ri(rr[0],rr[1]);oz=op.dz-dr;m.wd=[dr]}
          else{oz=zc-(m.h>>1);m.wd=[ri(rr[0],rr[1])]}
        }else{dr=ri(rr[0],rr[1]);oz=dz-dr}
        if(!free(cx,oz,m.w,m.h))return false;stamp(m,cx,oz,s.id);
        if(i===0)m.wd.forEach(function(r){carve(cx,oz+r,0,s.id);carve(cx,oz+r+1,0,s.id);near(cx+1,oz+r);near(cx+1,oz+r+1);s.ins.push({x:cx,z:oz+r})});
        else{carve(cx,dz,0,s.id);carve(cx,dz+1,0,s.id);near(cx+1,dz);near(cx+1,dz+1)}
        if(i<s.nm-1){dz=oz+ri(rr[0],rr[1]);carve(cx+m.w-1,dz,0,s.id);carve(cx+m.w-1,dz+1,0,s.id);near(cx+m.w-2,dz);near(cx+m.w-2,dz+1)}
        else{ed=s.nout>1?[ri(rr[0],rr[0]+1),ri(rr[1]-1,rr[1])]:[zc!=null&&s.lane?cl(zc-oz+ri(-1,1),rr[0],rr[1]):ri(rr[0],rr[1])];if(s.nout>1&&ed[1]-ed[0]<3)return false;
          ed.forEach(function(r){carve(cx+m.w-1,oz+r,0,s.id);carve(cx+m.w-1,oz+r+1,0,s.id);near(cx+m.w-2,oz+r);near(cx+m.w-2,oz+r+1);s.outs.push({x:cx+m.w-1,z:oz+r})})}
        cx+=m.w;s.mods.push(m)}
      s.xe=cx-1;return true}
    /* 통로: 동쪽 문 a에서 서쪽 문 b까지. 줄이 다르면 b 앞 세 칸에서 꺾어 내려감. dir: 꺾이는 방향(-1 북, 1 남, 0 아무 쪽) */
    function corr(a,b,id,dir){
      var xv=b.x-3,c=[],x,z,q,za=Math.min(a.z,b.z),zb=Math.max(a.z,b.z)+1;
      if(a.z===b.z)for(x=a.x+1;x<b.x;x++)c.push([x,a.z],[x,a.z+1]);
      else{if(xv<a.x+2||dir&&(b.z-a.z)*dir<0)return false;
        for(x=a.x+1;x<=xv+1;x++)c.push([x,a.z],[x,a.z+1]);for(z=za;z<=zb;z++)c.push([xv,z],[xv+1,z]);for(x=xv;x<b.x;x++)c.push([x,b.z],[x,b.z+1])}
      for(q=0;q<c.length;q++)if(own[c[q][1]*W+c[q][0]]&&own[c[q][1]*W+c[q][0]]!==id)return false;
      for(q=0;q<c.length;q++)carve(c[q][0],c[q][1],1,id);return true}
    function link(a,b,k,id,dir){
      if(!corr(a.outs[a.nout>1?k:0],b.ins[b.nin>1?k:0],id,dir))return false;
      a.nxt.push(b.id);b.pre.push(a.id);gates.push({id:'lnk',st:b.id,src:a.id,x:b.ins[b.nin>1?k:0].x+1,z:b.ins[b.nin>1?k:0].z});links.push({a:a.id,b:b.id,g:gates.length-1});return true}
    var s1=stg(0,0,'fight',1,2,R()<.4?2:1),a1=stg(1,1,'fight'),a2=stg(2,1,el===1?'elite':'fight'),b1=stg(1,2,'fight'),b2=stg(2,2,el===2?'elite':'fight'),
        s4=stg(3,0,'fight',2,1,R()<.4?2:1),s5=stg(4,0,R()<.5?'elite':'fight',1,1,R()<.35?2:1),s6=stg(5,0,'boss'),ez=mid,gx;
    /* 입구 승강장 */
    for(x=1;x<=L;x++)for(q=0;q<2;q++)carve(x,ez+q,1,250);
    if(!place(s1,L+1,{dz:ez}))return null;gates.push({id:'in',st:1,src:0,x:L+2,z:ez});
    gx=s1.xe+6;
    if(!place(a1,gx,{zc:mid-LG})||!place(b1,gx,{zc:mid+LG})||!link(s1,a1,0,201,-1)||!link(s1,b1,1,202,1))return null;
    if(!place(a2,a1.xe+4,{dz:a1.outs[0].z,zc:mid-LG})||!link(a1,a2,0,203,0)||!place(b2,b1.xe+4,{dz:b1.outs[0].z,zc:mid+LG})||!link(b1,b2,0,204,0))return null;
    if(!place(s4,Math.max(a2.xe,b2.xe)+6,{zc:mid+ri(-1,1)})||!link(a2,s4,0,205,1)||!link(b2,s4,1,206,-1))return null;
    if(!place(s5,s4.xe+4,{dz:s4.outs[0].z})||!link(s4,s5,0,207,0)||!place(s6,s5.xe+4,{dz:s5.outs[0].z})||!link(s5,s6,0,208,0))return null;
    /* 출구 승강장: 보스 구역의 동쪽 문에서 동쪽으로 */
    var xe=s6.xe,zx=s6.outs[0].z;if(xe+L+1>W-2)return null;
    for(x=xe+1;x<=xe+L;x++)for(q=0;q<2;q++)if(own[(zx+q)*W+x])return null;
    for(x=xe;x<=xe+L;x++)for(q=0;q<2;q++)carve(x,zx+q,1,251);
    gates.push({id:'out',n:0,st:s6.id,x:xe,z:zx});exits.push({x:xe,z:zx,kind:'next'});
    /* 곁방: 구역의 남 · 북 벽에 붙음. hid가 있으면 문 자리를 가림으로 막고 방 전체를 미니맵에서 가림 */
    function side(s,kind,hid,w,h){
      var t,m,cr,ns,dc,sm,sdc,ox,oz,bz,sz2,rid=100+rooms.length,r,x,z;
      for(t=0;t<18;t++){m=pick(s.mods);cr=cols(m);ns=m.tp==='bal'?1:s.lane===1?(R()<.7?-1:1):s.lane===2?(R()<.7?1:-1):R()<.5?1:-1;dc=ri(cr[0],cr[1]);
        sm=mkMod('hall',w||pick([7,9]),h||pick([5,7]),true);sdc=ri(1,sm.w-3);ox=m.ox+dc-sdc;oz=ns>0?m.oz+m.h:m.oz-sm.h;if(!free(ox,oz,sm.w,sm.h))continue;
        if(m.c[ns>0?m.h-2:1][dc]!=='.'||m.c[ns>0?m.h-2:1][dc+1]!=='.'||keep[(m.ox+dc)+'_'+(ns>0?m.oz+m.h-2:m.oz+1)])continue;
        stamp(sm,ox,oz,rid);bz=ns>0?m.oz+m.h-1:m.oz;sz2=ns>0?oz:oz+sm.h-1;
        carve(m.ox+dc,bz,0,rid);carve(m.ox+dc+1,bz,0,rid);carve(ox+sdc,sz2,0,rid);carve(ox+sdc+1,sz2,0,rid);
        near(m.ox+dc,bz+(ns>0?-1:1));near(m.ox+dc+1,bz+(ns>0?-1:1));near(ox+sdc,sz2+(ns>0?1:-1));near(ox+sdc+1,sz2+(ns>0?1:-1));
        if(hid){for(z=oz;z<oz+sm.h;z++)for(x=ox;x<ox+sm.w;x++)if(G[z][x]!=='#')tag[z*W+x]=2;tag[bz*W+m.ox+dc]=tag[bz*W+m.ox+dc+1]=2;
          objs.push({k:'hid',e:hid,x:m.ox+dc,z:bz,ns:ns,room:rid,st:s.id})}
        r={id:rid,kind:kind,st:s.id,hid:hid||null,x0:ox,z0:oz,x1:ox+sm.w-1,z1:oz+sm.h-1,ns:ns,door:{x:m.ox+dc,z:bz},far:ns>0?oz+sm.h-2:oz+1,cx:ox+(sm.w>>1),cz:oz+(sm.h>>1)};rooms.push(r);return r}
      return null}
    /* 지름길: 북쪽 길과 남쪽 길의 첫 구역을 잇는 숨은 통로. 양 끝이 가림으로 막혀 있음 */
    if(o.cut){var c0=Math.max(a1.mods[0].ox,b1.mods[0].ox)+2,c1=Math.min(a1.mods[0].ox+a1.mods[0].w,b1.mods[0].ox+b1.mods[0].w)-4,ma=a1.mods[0],mb=b1.mods[0],okc=c1>=c0,zt=ma.oz+ma.h-1,zb=mb.oz,cxk;
      if(okc){cxk=ri(c0,c1);if(ma.c[ma.h-2][cxk-ma.ox]!=='.'||ma.c[ma.h-2][cxk+1-ma.ox]!=='.'||mb.c[1][cxk-mb.ox]!=='.'||mb.c[1][cxk+1-mb.ox]!=='.')okc=false;
        for(z=zt+1;okc&&z<zb;z++)for(q=0;q<2;q++)if(own[z*W+cxk+q])okc=false}
      if(okc){for(z=zt;z<=zb;z++)for(q=0;q<2;q++){carve(cxk+q,z,2,99);tag[z*W+cxk+q]=2}
        near(cxk,zt-1);near(cxk+1,zt-1);near(cxk,zb+1);near(cxk+1,zb+1);
        objs.push({k:'hid',e:'crack',x:cxk,z:zt,ns:1,room:99,st:a1.id,cut:b1.id},{k:'hid',e:'crack',x:cxk,z:zb,ns:-1,room:99,st:b1.id,cut:a1.id});
        rooms.push({id:99,kind:'h_cut',st:a1.id,hid:'crack',x0:cxk,z0:zt,x1:cxk+1,z1:zb,ns:1,door:{x:cxk,z:zt},far:zb,cx:cxk,cz:(zt+zb)>>1})}}
    var cmb=[s1,a1,b1,a2,b2,s4,s5],rk=o.rest||['supply','shop','perk'],hd=o.hid||[],r0;
    rk.forEach(function(k,n){var s=k==='supply'?pick([a2,b2,s4]):k==='shop'?pick([s4,s5,a1,b1]):pick(cmb);r0=side(s,k,null,k==='shop'?13:11,7)||side(pick(cmb),k,null,k==='shop'?13:11,7);
      if(!r0)return;
      if(k==='shop')for(x=r0.x0+2;x<r0.x1-1;x+=2)objs.push({k:'stall',x:x,z:r0.far,r:r0.ns>0?1:0,room:r0.id});
      else if(k==='supply')[[r0.x0+1,r0.far],[r0.x1-1,r0.far],[r0.x0+1,r0.far+(r0.ns>0?-2:2)],[r0.x1-1,r0.far+(r0.ns>0?-2:2)],[r0.cx,r0.far]].forEach(function(p,n2){if(G[p[1]][p[0]]==='.'&&!keep[p[0]+'_'+p[1]])objs.push({k:n2===4?'lock':'box',x:p[0],z:p[1],room:r0.id})});
      else objs.push({k:k==='event'?'evt':'perk',x:r0.cx,z:r0.cz,room:r0.id})});
    hd.forEach(function(h){var s,big=h[1]==='h_smug'||h[1]==='h_amb',t;r0=null;for(t=0;t<4&&!r0;t++){s=pick(cmb);r0=side(s,h[1],h[0],big?9:0,big?7:0)}if(!r0)return;
      objs.push(h[1]==='h_smug'?{k:'stall',x:r0.cx,z:r0.far,r:r0.ns>0?1:0,room:r0.id,smug:1}:{k:'cache',t:h[1],x:r0.cx,z:r0.cz,room:r0.id,st:s.id})});
    /* 적 출현 칸 · 소품 · 기믹: 구역마다 */
    var bad=false;
    stages.forEach(function(s){
      var cells=[],sp=[],m0=s.mods[0],gxs=s.ins[0].x+1,gzs=s.ins[0].z,c2,rv,bx=m0.ox+(m0.w>>1),bz2=m0.oz+(m0.h>>1),bd=1e9,j;
      s.mods.forEach(function(md){for(var z=1;z<md.h-1;z++)for(var x=1;x<md.w-1;x++){var wx=md.ox+x,wz=md.oz+z,far=true;if(G[wz][wx]!=='.'||keep[wx+'_'+wz])continue;cells.push([wx,wz]);
          for(j=0;j<s.ins.length;j++)if(Math.abs(wx-s.ins[j].x-1)+Math.abs(wz-s.ins[j].z)<=5)far=false;if(far)sp.push([wx,wz,0])}
        md.sp.forEach(function(p){sp.push([md.ox+p[0],md.oz+p[1],p[2]])})});
      if(sp.length<6){bad=true;return}
      /* 가운데: 모듈 중심에서 가장 가까운 바닥 칸(회랑형은 중심이 벽) */
      cells.forEach(function(c){var d=Math.abs(c[0]-bx)+Math.abs(c[1]-bz2);if(d<bd){bd=d;s.center=[c[0],c[1]]}});
      s.spawn=sp;s.start=[gxs,gzs];sp.forEach(function(p){spawn.push(p)});
      /* 장치 자리: 사방이 트이고 문과 가운데에서 떨어진 칸. 목표물 · 함정 · 이벤트 소품용으로 비워 둠 */
      s.slots=[];
      if(s.kind!=='boss')for(var lv=0;lv<3&&s.slots.length<2;lv++){ /* 좁은 모듈에서는 조건을 낮춰 두 자리 이상 확보 */
        var cand=cells.filter(function(c){var dx,dz,n4=0;if(Math.abs(c[0]-s.center[0])+Math.abs(c[1]-s.center[1])<2)return false;
          for(j=0;j<s.ins.length;j++)if(Math.abs(c[0]-s.ins[j].x-1)+Math.abs(c[1]-s.ins[j].z)<(lv?5:7))return false;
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
      s.ins.forEach(function(d){var ec=0;[[2,-1,1],[2,2,-1],[3,-1,1],[3,2,-1],[4,0,1],[4,1,-1]].forEach(function(p){var wx=d.x+p[0],wz=d.z+p[1];
        if(ec<2&&G[wz]&&G[wz][wx]==='.'&&!keep[wx+'_'+wz]&&!objs.some(function(ob){return ob.x===wx&&ob.z===wz})){crates.push([wx,wz,-1,p[2],1.2]);ec++}})});
    });
    if(bad)return null;
    /* 사용한 영역만 잘라 내고 좌표를 옮김 */
    var x0=W,z0=H,x1=0,z1=0;for(z=0;z<H;z++)for(x=0;x<W;x++)if(G[z][x]!=='#'){if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}
    x0--;z0--;x1++;z1++;var w2=x1-x0+1,h2=z1-z0+1,grid=[],tg=new Uint8Array(w2*h2),ow=new Uint8Array(w2*h2),ceil=o.roof?new Float32Array(w2*h2):null;
    for(z=0;z<h2;z++){grid.push(G[z+z0].slice(x0,x1+1).join(''));for(x=0;x<w2;x++){tg[z*w2+x]=tag[(z+z0)*W+x+x0];ow[z*w2+x]=own[(z+z0)*W+x+x0];if(ceil)ceil[z*w2+x]=tg[z*w2+x]===1?3.4:6}}
    function sh2(a){a[0]-=x0;a[1]-=z0;return a}function sho(p){p.x-=x0;p.z-=z0;return p}
    crates.forEach(sh2);barrels.forEach(sh2);bars.forEach(sh2);spawn.forEach(sh2);stages.forEach(function(s){s.slots.forEach(sh2)});gates.forEach(sho);exits.forEach(sho);objs.forEach(sho);
    rooms.forEach(function(r){r.x0-=x0;r.x1-=x0;r.z0-=z0;r.z1-=z0;r.cx-=x0;r.cz-=z0;r.far-=z0;sho(r.door)});
    var out=stages.map(function(s){var bx0=1e9,bz0=1e9,bx1=0,bz1=0;s.mods.forEach(function(m){bx0=Math.min(bx0,m.ox);bz0=Math.min(bz0,m.oz);bx1=Math.max(bx1,m.ox+m.w-1);bz1=Math.max(bz1,m.oz+m.h-1)});
      return {id:s.id,col:s.col,lane:s.lane,kind:s.kind,nmod:s.nm,pre:s.pre,nxt:s.nxt,x0:bx0-x0,z0:bz0-z0,x1:bx1-x0,z1:bz1-z0,spawn:s.spawn,center:[s.center[0]-x0,s.center[1]-z0],start:[s.start[0]-x0,s.start[1]-z0],slots:s.slots,
        ins:s.ins.map(function(d){return {x:d.x-x0,z:d.z-z0}}),outs:s.outs.map(function(d){return {x:d.x-x0,z:d.z-z0}})}});
    return {gen:1,id:'infinite',kind:'sector',grid:grid,tag:tg,own:ow,ceil:ceil,crates:crates,barrels:barrels,bars:bars,spawn:spawn,
      pads:[],ports:[],marks:[],start:[2-x0,ez-z0],entry:{x:1-x0,z:ez-z0},len:L+1,gates:gates,exits:exits,objs:objs,stages:out,rooms:rooms,links:links,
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
  d.gates.forEach(function(g,n){if(!fl(g.x,g.z)||!fl(g.x,g.z+1)||!fl(g.x-1,g.z))bad.push('gate '+n)});
  d.rooms.forEach(function(r){if(!seen[r.cz*w+r.cx])bad.push('room '+r.id+' '+r.kind)});
  d.objs.forEach(function(o,n){if(!seen[o.z*w+o.x])bad.push('obj '+n+' '+o.k)});
  return bad;
}
