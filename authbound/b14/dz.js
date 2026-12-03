/* one look for every image, b14: ink dither on paper. Each image develops in as you reach it, drifts with scroll,
   and reacts to the pointer before it even arrives: a soft gaussian swell that magnifies and turns to halftone at its heart */
(function(){
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var FS=[
'precision highp float;',
'uniform sampler2D T;uniform vec2 R,I,M,F;uniform float C,K,G,B,L,Z,A,P,S,lo,hi;uniform vec3 c0,c1,c2;uniform vec4 X;',
'float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}',
'float b4(vec2 a){return b2(.5*a)*.25+b2(a);}',
'float b8(vec2 a){return b4(.5*a)*.25+b2(a);}',
'vec2 cover(vec2 q){vec2 uv=q/R;float ra=R.x/R.y,ia=I.x/I.y;vec2 s=(ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.))/1.08;uv=(uv-.5)*s+F+vec2(0.,S);return clamp(uv,0.,1.);}',
'float lum(vec2 q){vec3 c=texture2D(T,cover(q)).rgb;float l=dot(c,vec3(.299,.587,.114));l=clamp((l-lo)/(hi-lo),0.,1.);l=pow(l,G);return clamp((l-.5)*K+.5+B,0.,1.);}',
'void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);',
' float cell=C;vec2 id=floor(q/cell);vec2 ce=(id+.5)*cell;',
' vec2 dv=ce-M;float f=exp(-dot(dv,dv)/(L*L))*A;',          /* soft proximity, no edge */
' vec2 sp=M+dv*(1.-.22*f);',                                   /* gentle magnify under the pointer */
' float l=lum(sp)+.10*f;',
' float t=b8(id);vec3 col=l>t?c1:c0;',
' vec2 iu=cover(sp);bool inX=iu.x>X.x&&iu.y>X.y&&iu.x<X.z&&iu.y<X.w;',
' if(col==c0&&inX)col=c2;',
' float h=smoothstep(.12,.85,f);',
' if(h>b8(id+5.)){float hc=cell*Z;vec2 hid=floor(q/hc);vec2 hce=(hid+.5)*hc;vec2 hv=hce-M;float hl=lum(M+hv*(1.-.22*f))+.10*f;',
'   float r=sqrt(1.-hl)*.72*hc*h;col=length(q-hce)<r?(inX?c2:c0):c1;}',
' float v=(q.y/R.y)*.55+b8(id+11.)*.45;if(v>P*1.02)col=c1;',   /* develops top to bottom through the dither */
' gl_FragColor=vec4(col,1.);}'
].join('\n');
function hex(h){h=h.replace('#','');return [parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]}
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,HOVER=matchMedia('(hover:hover)').matches;
var ALL=[],ptr=null;
function levels(im){try{var c=document.createElement('canvas');c.width=64;c.height=64;var x=c.getContext('2d');x.drawImage(im,0,0,64,64);var D=x.getImageData(0,0,64,64).data,a=[];for(var i=0;i<D.length;i+=4)a.push((.299*D[i]+.587*D[i+1]+.114*D[i+2])/255);a.sort(function(p,q){return p-q});return [a[Math.floor(a.length*.02)],Math.max(a[Math.floor(a.length*.98)],a[Math.floor(a.length*.02)]+.1)]}catch(e){return [0,1]}}
function gen(g){var c=document.createElement('canvas'),x=c.getContext('2d');
  if(g==='ramp'){c.width=200;c.height=250;var gr=x.createLinearGradient(0,0,0,250);gr.addColorStop(0,'#f4f4f4');gr.addColorStop(1,'#bdbdbd');x.fillStyle=gr;x.fillRect(0,0,200,250);return Promise.resolve(c.toDataURL())}
  var t=g.slice(5);return document.fonts.load('500 200px Geist').then(function(){c.width=2400;c.height=520;x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.font='500 200px Geist';var w=x.measureText(t).width;var fs=200*(c.width*.9)/w;x.font='500 '+fs+'px Geist';w=x.measureText(t).width;fs=fs*(c.width*.9)/w;x.font='500 '+fs+'px Geist';var gr=x.createLinearGradient(0,c.height*.05,0,c.height*.95);gr.addColorStop(0,'#000');gr.addColorStop(1,'#d0d0d0');x.fillStyle=gr;x.textBaseline='alphabetic';x.textAlign='center';x.fillText(t,c.width/2,c.height*.86);return c.toDataURL()})}
function mk(el){
  var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');el.prepend(cv);
  var gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false,preserveDrawingBuffer:true});
  if(!gl){el.classList.add('nogl');return}
  function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o}
  var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  var U={};['T','R','I','M','F','C','K','G','B','L','Z','A','P','S','lo','hi','c0','c1','c2','X'].forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
  var d=el.dataset,dpr=Math.min(window.devicePixelRatio||1,2);
  var cell=+(d.cell||2),st={c:cell*6,a:0,ta:0,p:RM?1:0,s:0,m:[-9999,-9999],img:null,vis:false,raf:0,born:RM};
  gl.uniform1f(U.K,+(d.k||1.25));gl.uniform1f(U.G,+(d.g||.78));gl.uniform1f(U.B,+(d.b||.16));
  var hb=(d.hl||'0 0 0 0').split(' ').map(Number);gl.uniform1f(U.Z,+(d.z||4));
  var f=(d.focus||'.5 .5').split(' ');gl.uniform2f(U.F,+f[0],+f[1]);
  gl.uniform4f(U.X,hb[0],hb[1],hb[2],hb[3]);gl.uniform3fv(U.c0,hex(d.c0||'#1E2220'));gl.uniform3fv(U.c1,hex(d.c1||'#FAFAF7'));gl.uniform3fv(U.c2,hex(d.c2||'#5E9E24'));
  if(RM)st.c=cell;
  function size(){var r=el.getBoundingClientRect();var w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(w&&h&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}}
  function draw(){if(!st.img)return;gl.uniform2f(U.R,cv.width,cv.height);gl.uniform1f(U.C,Math.max(1,Math.round(st.c*dpr)));gl.uniform1f(U.L,170*dpr);gl.uniform1f(U.A,st.a);gl.uniform1f(U.P,st.p);gl.uniform1f(U.S,st.s);gl.uniform2f(U.M,st.m[0],st.m[1]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  function loop(){st.raf=0;var go=false;
    if(st.born&&st.p<1){st.p=Math.min(1,st.p+.022);go=true}
    if(st.born&&st.c>cell&&st.p>.35){st.c=Math.max(cell,st.c*.93);go=true}
    var da=st.ta-st.a;if(Math.abs(da)>.004){st.a+=da*.12;go=true}else st.a=st.ta;
    draw();if(go)kick()}
  function kick(){if(!st.raf&&st.vis)st.raf=requestAnimationFrame(loop)}
  var o={el:el,st:st,kick:kick,dpr:dpr,lens:d.lens!=='off'&&HOVER,drift:d.drift!=='off'&&!RM};ALL.push(o);
  var im=new Image();im.onload=function(){var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.uniform2f(U.I,im.naturalWidth,im.naturalHeight);var lv=(d.gen||d.levels==='off')?[0,1]:levels(im);gl.uniform1f(U.lo,lv[0]);gl.uniform1f(U.hi,lv[1]);st.img=im;size();el.classList.add('ready');drift(o);kick()};
  if(d.gen){gen(d.gen).then(function(u){im.src=u})}else im.src=d.src;
  new IntersectionObserver(function(e){st.vis=e[0].isIntersecting;if(st.vis){if(!st.born&&e[0].intersectionRatio>.2)st.born=true;kick()}},{threshold:[0,.2,.4]}).observe(el);
  new ResizeObserver(function(){size();st.vis&&kick()}).observe(el);
}
/* the pointer is felt by every image near it, not only the one under it */
function feel(o){if(!o.lens||!ptr)return;var r=o.el.getBoundingClientRect(),pad=220,st=o.st;
  var x=ptr[0]-r.left,y=ptr[1]-r.top,near=x>-pad&&y>-pad&&x<r.width+pad&&y<r.height+pad;
  st.m=[x*o.dpr,y*o.dpr];st.ta=near?1:0;if(near||st.a>0)o.kick()}
function drift(o){if(!o.drift||!o.st.vis&&o.st.img)return;var r=o.el.getBoundingClientRect(),vh=innerHeight;o.st.s=Math.max(-1,Math.min(1,(r.top+r.height/2-vh/2)/vh))*.035;o.kick()}
if(HOVER){addEventListener('pointermove',function(e){ptr=[e.clientX,e.clientY];ALL.forEach(feel)},{passive:true});
  document.addEventListener('pointerleave',function(){ptr=null;ALL.forEach(function(o){o.st.ta=0;o.kick()})});}
addEventListener('scroll',function(){ALL.forEach(function(o){drift(o);feel(o)})},{passive:true});
window.DZ=function(root){(root||document).querySelectorAll('[data-dz]').forEach(mk)};
})();
