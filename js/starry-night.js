/* Interpretación original de La noche estrellada de Van Gogh, dibujada
   geométricamente con JavaScript y convertida a CARACTERES coloreados.
   No hay imágenes de cuadros, fotografías ni servicios externos. */
(function () {
  'use strict';
  var W = 792, H = 528, CELL_X = 5.65, CELL_Y = 8.0;
  function random(seed) { return function () { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }; }
  function createCanvas(w, h) { var canvas = document.createElement('canvas'); canvas.width=w; canvas.height=h; return canvas; }
  function paintArt() {
    var canvas=createCanvas(W,H),c=canvas.getContext('2d'),r=random(27111889);
    var bg=c.createLinearGradient(0,0,0,H); bg.addColorStop(0,'#101d56');bg.addColorStop(.47,'#204a87');bg.addColorStop(.73,'#163b69');bg.addColorStop(1,'#142942');
    c.fillStyle=bg;c.fillRect(0,0,W,H);
    // Cielo con trazos curvados y azules, no una imagen almacenada.
    for(var k=0;k<1800;k++) {
      var x=r()*W,y=r()*H*.75,size=2+r()*22;
      c.strokeStyle=['rgba(78,120,178,.26)','rgba(21,45,123,.37)','rgba(77,156,179,.20)','rgba(193,191,132,.17)'][Math.floor(r()*4)];
      c.lineWidth=1+r()*3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+size*.5,y-3-r()*5,x+size,y-1-r()*2);c.stroke();
    }
    function rings(cx,cy,rad,colA,colB,num,elliptic) {
      for(var i=0;i<num;i++) {
        var rr=rad+(i-num/2)*3.3;
        c.beginPath(); c.ellipse(cx,cy,Math.max(1,rr),Math.max(1,rr*(elliptic||.87)),0,0,Math.PI*2);
        c.strokeStyle=i%3===0?colA:colB;c.lineWidth=2+(i%4)*.6;c.stroke();
      }
    }
    function star(x,y,sz) {
      var grd=c.createRadialGradient(x,y,0,x,y,sz*2.2);grd.addColorStop(0,'rgba(255,251,195,1)');grd.addColorStop(.18,'rgba(251,224,100,.95)');grd.addColorStop(.43,'rgba(239,195,65,.65)');grd.addColorStop(1,'rgba(241,202,67,0)');
      c.fillStyle=grd;c.beginPath();c.arc(x,y,sz*2.2,0,Math.PI*2);c.fill();
      rings(x,y,sz*.72,'rgba(255,232,111,.87)','rgba(83,158,178,.60)',4,.91);
      c.fillStyle='#fff7be';c.beginPath();c.arc(x,y,sz*.33,0,Math.PI*2);c.fill();
      for(var q=0;q<13;q++){var a=q*Math.PI*2/13,rx=x+Math.cos(a)*(sz+4);var ry=y+Math.sin(a)*(sz+4);
        c.strokeStyle=q%2?'rgba(245,225,92,.7)':'rgba(127,191,183,.57)';c.lineWidth=1.3;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx+Math.cos(a)*(5+q%4),ry+Math.sin(a)*(5+q%4));c.stroke();}
    }
    // Característicos remolinos del cielo del cuadro.
    function spiral(cx,cy,a0,rounds,maxR){
      for(var j=0;j<7;j++){
        c.beginPath();var first=true;
        for(var i=0;i<280;i++) {
          var t=i/279,ang=a0+t*rounds*Math.PI*2,rr=8+t*maxR+j*3.6;
          var x=cx+rr*Math.cos(ang),y=cy+rr*.47*Math.sin(ang);
          if(first){c.moveTo(x,y);first=false;}else c.lineTo(x,y);
        }
        c.strokeStyle=j%2?'rgba(252,212,97,.64)':'rgba(91,160,181,.83)'; c.lineWidth=2.2+(j%3);c.stroke();
      }
    }
    spiral(410,195,-.8,1.65,205);
    spiral(210,231,1.8,1.35,112);
    for(var w=0;w<7;w++){
      c.beginPath();c.moveTo(-40,135+w*18);c.bezierCurveTo(190,76+w*26,240,270+w*3,459,201+w*20);
      c.bezierCurveTo(563,171+w*19,647,55+w*24,830,120+w*14);
      c.strokeStyle=w%2?'rgba(224,193,84,.42)':'rgba(104,168,180,.52)';c.lineWidth=2.7+w%2;c.stroke();
    }
    [[85,118,17],[166,80,20],[262,126,23],[378,58,15],[520,111,18],[610,202,17],[695,114,22],[750,250,18],[309,288,13],[80,278,12]].forEach(function (v) {star(v[0],v[1],v[2]);});
    // La luna luminosa en el extremo superior derecho.
    star(689,68,38);
    // Colinas del horizonte.
    c.fillStyle='#162c46';c.beginPath();c.moveTo(0,382);c.bezierCurveTo(142,332,233,391,347,355);c.bezierCurveTo(453,323,514,367,610,339);c.bezierCurveTo(680,316,738,347,792,340);c.lineTo(792,H);c.lineTo(0,H);c.fill();
    for(var hill=0;hill<180;hill++){
      var hx=r()*W,hy=350+r()*115;c.strokeStyle=hill%4===0?'rgba(87,138,155,.26)':'rgba(39,89,117,.42)';c.lineWidth=1+r()*2;
      c.beginPath();c.moveTo(hx,hy);c.lineTo(hx+8+r()*19,hy-3-r()*6);c.stroke();
    }
    // Pueblo azul, tejados cálidos y campanario.
    function house(x,y,w,h,light){
      c.fillStyle='#25344f';c.fillRect(x,y,w,h);c.fillStyle='#0d1d36';c.beginPath();c.moveTo(x-4,y);c.lineTo(x+w/2,y-h*.39);c.lineTo(x+w+4,y);c.closePath();c.fill();
      c.fillStyle=light?'#f9cc67':'#6691a0';c.fillRect(x+w*.28,y+h*.28,Math.max(3,w*.15),Math.max(4,h*.22));
      c.fillRect(x+w*.68,y+h*.30,Math.max(2,w*.11),Math.max(4,h*.18));
    }
    [[24,418,62,52],[96,403,43,59],[145,424,66,52],[253,404,49,64],[324,407,38,54],[395,419,58,51],[476,388,56,72],[557,416,54,54],[635,400,43,71],[698,422,65,48]].forEach(function(v,i){house(v[0],v[1],v[2],v[3],i%2===0);});
    c.fillStyle='#17233a';c.fillRect(369,384,21,92);c.beginPath();c.moveTo(366,383);c.lineTo(379,341);c.lineTo(393,383);c.fill();
    c.strokeStyle='#d4b376';c.lineWidth=2;c.beginPath();c.moveTo(379,340);c.lineTo(379,320);c.moveTo(369,329);c.lineTo(389,329);c.stroke();
    // Ciprés oscuro de primer plano, con pequeñas pinceladas verdes.
    c.fillStyle='#0c2026';c.beginPath();c.moveTo(125,H);c.bezierCurveTo(113,460,131,406,142,346);c.bezierCurveTo(128,308,155,256,154,202);
    c.bezierCurveTo(176,239,170,274,180,314);c.bezierCurveTo(189,352,195,387,180,429);c.bezierCurveTo(193,466,197,500,193,H);c.closePath();c.fill();
    for(var cy=210;cy<H;cy+=3){for(var n=0;n<6;n++){
      var cx=147+(r()-.5)*(cy<310?34:53); c.strokeStyle=['rgba(75,111,67,.68)','rgba(33,65,48,.65)','rgba(118,129,70,.35)'][Math.floor(r()*3)];c.lineWidth=1.3+r()*1.5;
      c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+(r()-.5)*12,cy-7-r()*12);c.stroke();
    }}
    return canvas;
  }
  function ascii(canvas){
    var ink=createCanvas(W,H),i=ink.getContext('2d'),src=canvas.getContext('2d').getImageData(0,0,W,H).data;
    var ncols=Math.floor(W/CELL_X),nrows=Math.floor(H/CELL_Y),glyphs=' .,:;i1tfLCG08@';
    i.clearRect(0,0,W,H);i.textBaseline='top';i.font='bold 9px ui-monospace,Menlo,Consolas,monospace';
    for(var yy=0;yy<nrows;yy++)for(var xx=0;xx<ncols;xx++){
      var px=Math.round((xx+.5)*CELL_X),py=Math.round((yy+.5)*CELL_Y);if(px>=W||py>=H)continue;
      var off=(py*W+px)*4,r=src[off],g=src[off+1],b=src[off+2];
      var lum=(.26*r+.61*g+.13*b)/255;var shade=Math.min(glyphs.length-1,Math.max(1,Math.round(lum*(glyphs.length-1))));
      i.fillStyle='rgb('+r+','+g+','+b+')';i.fillText(glyphs[shade],xx*CELL_X,yy*CELL_Y);
    }
    return ink;
  }
  function mount(root,day,done){
    var host,canvas,drawing=false;
    root.innerHTML='<p class="adv-ascii-note">Una interpretación de <em>La noche estrellada</em> hecha con código y miles de caracteres de colores.</p>'+
      '<div class="adv-starry-host"><canvas aria-label="Interpretación ASCII a color de La noche estrellada, con estrellas, remolinos, un ciprés y un pueblo"></canvas></div>'+
      '<div class="adv-special-actions"><button type="button" class="content-button alt" id="repeatStarry">Dibujar otra vez ↻</button><button type="button" class="content-button" id="saveStarry">Guardar dibujo ↓</button></div>'+
      '<p class="adv-ascii-note">'+window.ADVG.esc(day.note)+'</p>';
    canvas=root.querySelector('canvas');canvas.width=W;canvas.height=H;host=canvas.getContext('2d');
    var source=ascii(paintArt());
    function animate(){if(drawing)return;drawing=true;var start=0,t0=0,duration=3350;
      function frame(ts){if(!canvas.isConnected){drawing=false;return;}if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/duration);
        var rows=Math.floor(H*(1-Math.pow(1-p,1.5)));host.fillStyle='#0a1324';host.fillRect(0,0,W,H);
        if(rows)host.drawImage(source,0,0,W,rows,0,0,W,rows);
        if(p<1) requestAnimationFrame(frame);else {drawing=false;if(!S.read('starryFinished18',false)){S.write('starryFinished18',true);done();}}
      }
      requestAnimationFrame(frame);
    }
    var S=window.ADVStore;
    root.querySelector('#repeatStarry').addEventListener('click',function(){ if(!drawing)animate(); });
    root.querySelector('#saveStarry').addEventListener('click',function(){var a=document.createElement('a');a.href=source.toDataURL('image/png');a.download='noche-estrellada-ascii.png';a.click();});
    animate();
  }
  window.ADVStarry={mount:mount};
})();
