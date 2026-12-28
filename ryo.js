/* kartu Ryo: sentuh/geser = intip versi silver, tap = ganti penuh */
(function(){
  var card=document.querySelector('.photo-card'); if(!card||!card.querySelector('.ryo'))return;
  var img=card.querySelector('img'), alt=new Image();
  var cv=document.createElement('canvas'), x=cv.getContext('2d'), cache=document.createElement('canvas'), o=cache.getContext('2d');
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none';
  card.appendChild(cv); card.style.touchAction='pan-y'; card.style.userSelect='none'; card.style.webkitTapHighlightColor='transparent';
  /* kuas lembut, dibuat sekali */
  var dot=document.createElement('canvas'); dot.width=dot.height=256;
  var g=dot.getContext('2d'), gr=g.createRadialGradient(128,128,0,128,128,128);
  [[0,1],[.2,.95],[.4,.7],[.6,.38],[.8,.12],[1,0]].forEach(function(k){gr.addColorStop(k[0],'rgba(0,0,0,'+k[1]+')')});g.fillStyle=gr;g.fillRect(0,0,256,256);
  var W=0,H=0,d=1,ready=false,run=false,last=0,down=null,held=false,tg={x:0,y:0},a={x:0,y:0},b={x:0,y:0},r=0,full=false,p=0,tap={x:0,y:0};
  alt.onload=function(){ready=false;kick()}; alt.src='img/ryo3-mono.webp';
  function world(w,h){
    o.fillStyle='#0b0b0b';o.fillRect(0,0,w,h);
    o.strokeStyle='#fff';o.lineWidth=3;
    for(var i=1;i<6;i++){o.globalAlpha=1-i*.15;o.beginPath();o.arc(w*.5,h*.4,i*52,0,7);o.stroke()}
    o.globalAlpha=1;o.save();o.translate(w-40,20);o.rotate(Math.PI/2);o.fillStyle='#fff';o.font='900 64px Inter,system-ui,sans-serif';o.textBaseline='middle';o.fillText('MY OSHI',0,0);o.restore();
    if(alt.complete)o.drawImage(alt,img.offsetLeft,img.offsetTop,img.offsetWidth,img.offsetHeight);
  }
  function size(){
    var w=card.offsetWidth,h=card.offsetHeight; d=Math.min(1.5,devicePixelRatio||1);
    if(W!==w||H!==h){W=w;H=h;cv.width=cache.width=Math.round(w*d);cv.height=cache.height=Math.round(h*d);ready=false}
    if(!ready&&w&&h&&alt.complete&&alt.naturalWidth){o.setTransform(d,0,0,d,0,0);world(w,h);ready=true}
  }
  function circle(c,rad){if(rad>1)x.drawImage(dot,c.x-rad,c.y-rad,rad*2,rad*2)}
  function frame(now){
    var dt=Math.min(40,now-last); last=now;
    function ease(ms){return 1-Math.exp(-dt/ms)}
    a.x+=(tg.x-a.x)*ease(28);a.y+=(tg.y-a.y)*ease(28);
    b.x+=(a.x-b.x)*ease(70);b.y+=(a.y-b.y)*ease(70);
    r+=((held?W*.42:0)-r)*ease(held?70:160);
    p=Math.max(0,Math.min(1,p+(full?dt:-dt)/600));
    var e=p*p*(3-2*p);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,cv.width,cv.height);
    if(ready&&(r>1||p>0)){
      x.setTransform(d,0,0,d,0,0);
      circle(tap,e*Math.hypot(W,H)*5);
      /* sudah mono: kuas menghapus, jadi warna asli kelihatan */
      x.globalCompositeOperation=full?'destination-out':'source-over';
      circle(a,r);circle({x:(a.x+b.x)/2,y:(a.y+b.y)/2},r*.85);circle(b,r*.7);
      x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-in';x.drawImage(cache,0,0);
    }
    var moving=held||r>1||(full?p<1:p>0);
    if(moving)requestAnimationFrame(frame);else{run=false;x.globalCompositeOperation='source-over';x.clearRect(0,0,cv.width,cv.height);if(full&&ready)x.drawImage(cache,0,0)}
  }
  function kick(){size();if(!run){run=true;last=performance.now();requestAnimationFrame(frame)}}
  function pos(e){var q=card.getBoundingClientRect();return{x:(e.clientX-q.left)*card.offsetWidth/q.width,y:(e.clientY-q.top)*card.offsetHeight/q.height}}
  card.addEventListener('pointerdown',function(e){down=pos(e)});
  card.addEventListener('pointermove',function(e){
    var q=pos(e); if(!(e.pointerType==='mouse'||down&&Math.hypot(q.x-down.x,q.y-down.y)>6))return;
    if(!held&&r<2){a={x:q.x,y:q.y};b={x:q.x,y:q.y}} tg=q;held=true;kick();
  });
  function end(){down=null;held=false}
  card.addEventListener('pointerup',function(e){var q=pos(e);if(down&&Math.hypot(q.x-down.x,q.y-down.y)<=6){tap=q;full=!full;kick()}end()});
  card.addEventListener('pointercancel',end);card.addEventListener('pointerleave',end);
  addEventListener('resize',kick);
})();
