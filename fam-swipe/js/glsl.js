// Everything on screen is painted here. Units are stage pixels, y up, origin at the middle of the object. Colour is linear until the last line.
export const VERT = `#version 300 es
uniform vec4 uQuad; out vec2 vP; void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1); vP=uQuad.xy+k*uQuad.zw; gl_Position=vec4(k*2.-1.,0.,1.); }`;
export const FULL = `#version 300 es
out vec2 vT; void main(){ vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1); vT=k; gl_Position=vec4(k*2.-1.,0.,1.); }`;

const SHARED = `#version 300 es
precision highp float; precision highp int; in vec2 vP; out vec4 o; uniform vec4 uQuad; uniform float uPix, uTime; uniform vec2 uLight;
#define sat(x) clamp(x,0.,1.)
const float PI=3.14159265;
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
float box(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
vec2 boxN(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; vec2 n=min(q.x,q.y)>0.?normalize(q):(q.x>q.y?vec2(1,0):vec2(0,1)); return n*sign(p); }
vec4 over(vec4 a,vec4 b){ return a+b*(1.-a.a); }
float cut(float d){ return sat(.5-d/uPix); }
float slab(vec2 q,vec2 c,vec2 h,float s){ vec2 e=smoothstep(h+s,h-s,abs(q-c)); return e.x*e.y; }
// the room the metal sees: pale ceiling, one long soft box, a window strip, a dark table edge
vec3 studio(vec3 r){ vec2 q=r.xy/(1.+max(r.z,-.35))-uLight;
  float g=.17+.36*smoothstep(-.6,.75,q.y); g+=1.25*slab(q,vec2(-.12,.44),vec2(.55,.10),.07); g+=.75*slab(q,vec2(.60,.02),vec2(.06,.42),.06); g+=.40*slab(q,vec2(-.70,-.06),vec2(.05,.36),.08); g-=.15*slab(q,vec2(0.,-.26),vec2(.9,.10),.07); g+=.22*slab(q,vec2(.1,-.62),vec2(.6,.09),.12);
  return max(g,.015)*mix(vec3(1.05,1.,.94),vec3(.95,.99,1.06),smoothstep(-.5,.6,q.y)); }
vec3 mirror(vec3 n,vec2 p){ vec3 v=normalize(vec3(-p*vec2(.00055,.0016),1.)); return reflect(-v,n); }
// rounded edge: d is the distance outside, b the radius of the edge
vec3 edgeN(vec2 g,float d,float b){ float t=1.-sat(-d/b); return vec3(g*t*.985,sqrt(max(0.,1.-t*t*.97))); }
vec4 shade(float d1,float d2,float k){ float a=.40*smoothstep(7.,-7.,d1)+.24*smoothstep(34.,-26.,d2); return vec4(vec3(.028,.020,.016),1.)*a*k; }
// light raking across brushed metal: slanted bands that slide as the thing turns
float sheen(vec2 p,float wide,float turn){ float s=(p.x+.42*p.y)/wide-turn-uLight.x*1.15; float c=.5+.5*cos(s*2.*PI); float d=.5+.5*cos(s*2.*PI*2.3+1.9); return pow(c,5.)+.35*pow(d,9.); }
vec3 au(float g){ return g<.5?mix(vec3(.085,.030,.004),vec3(.86,.47,.085),smoothstep(0.,.5,g)):mix(vec3(.86,.47,.085),vec3(1.,.90,.62),smoothstep(.5,1.35,g)); }
vec3 molten(float t){ t=sat(t); return mix(vec3(.07,.004,.001),vec3(.95,.24,.016),smoothstep(.08,.42,t))*smoothstep(.03,.2,t)+vec3(.12,.30,.012)*smoothstep(.40,.82,t)+vec3(.05,.36,.17)*smoothstep(.80,1.,t); }
vec3 film(vec3 c){ c=max(c,0.); c=mix(c,.72+.28*(1.-exp(-(c-.72)/.28)),step(.72,c)); return pow(c,vec3(1./2.2)); }
// the X on the FamX card, measured off the card in the Fam app (906 by 498, y down): two bands cross, each arm folded down its middle
vec4 famx(vec2 r,out vec3 fn){ vec2 d=r-vec2(760.,212.); const float w=95.; float u1=dot(d,vec2(.788,-.615)),u2=dot(d,vec2(.788,.615)); float a1=smoothstep(w+1.4,w-1.4,abs(u1)),a2=smoothstep(w+1.4,w-1.4,abs(u2)); float up=step(d.y,0.);
  vec3 b1=up>.5?(u1<0.?vec3(.053,.025,.0066):vec3(.089,.038,.0041)):(u1>0.?vec3(.167,.074,.0134):vec3(.112,.046,.0072));
  vec3 b2=up>.5?(u2>0.?vec3(.208,.109,.020):vec3(.197,.096,.016)):(u2<0.?vec3(.0254,.011,.0033):vec3(.0617,.0191,.002));
  float only1=a1*(1.-a2),only2=a2*(1.-a1),both=a1*a2; vec3 c=b1*only1+b2*only2+vec3(.142,.0567,.0118)*both;
  vec2 f1=vec2(.788,.615)*sign(u1)*.30,f2=vec2(.788,-.615)*sign(u2)*.30; fn=normalize(vec3(f1*only1+f2*only2,1.)); float a=max(a1,a2); return vec4(c/max(a,1e-3),a); }
void put(vec4 c){ vec3 k=c.a>0.?c.rgb/c.a:vec3(0); float g=(hash(gl_FragCoord.xy)-.5)/255.; o=vec4((film(k)+g)*c.a,c.a); }
`;

// ------------------------------------------------------------------ pay: a card, the machine that takes it, and the ticket it prints
export const PAY = SHARED + `
uniform sampler2D uDots,uArt,uTicket,uFoil,uCoinArt; uniform vec4 uCard; // x, lift, lean, tilt
uniform vec4 uCoin,uCoinL; // the coin in your fingers: where it is on the ticket, how much of it is there, how hard it is pressed; its lean, and its turn
uniform vec4 uGate; // how far the rollers have turned, lamp 0 off 1 reading 2 paid, ticket out, its curl
const float P=8.,MOUTH=-150.,TL=184.; const vec2 ORG=vec2(-118.,-44.),H=vec2(320,56),WIN=vec2(94.,0.),CH=vec2(81,51);
vec3 plastic(vec3 n,vec2 p,float base){ float g=hash(floor(p/uPix))*.5+noise(p*1.7)*.5; vec3 r=mirror(normalize(n+vec3((g-.5)*.05,(noise(p*1.9+9.)-.5)*.05,0.)),p); float f=.034+.55*pow(1.-n.z,3.); return vec3(base)*(.75+.5*n.y+.25*g)+studio(r)*f; }
vec3 steelish(vec3 n,vec2 p){ return studio(mirror(n,p*5.))*vec3(.88,.875,.865)+.02; }
// the wall of discs: each is a magnet, black one side, orange the other
vec3 wall(vec2 p){ vec3 c=vec3(.0048)*(1.+.5*noise(p*.8)); vec2 g=(p-ORG)/P; ivec2 id=ivec2(floor(g)); vec2 l=(fract(g)-.5)*P; if(id.x<0||id.x>52||id.y<0||id.y>10)return c;
  float a=texelFetch(uDots,id,0).r*PI,cs=cos(a),sn=sin(a); const vec2 ax=vec2(.7071,.7071); const float R=3.62; float u=dot(l,ax),v=dot(l,vec2(-ax.y,ax.x)); float hs=hash(vec2(id)),ht=hash(vec2(id)+4.);
  vec2 ls=l+vec2(.2,1.2+1.6*abs(sn)); float ds=length(vec2(dot(ls,ax),dot(ls,vec2(-ax.y,ax.x))/max(abs(cs),.12)))-R; c*=1.-.70*smoothstep(1.2,-1.,ds);
  float w=max(abs(cs),.07); float e=(length(vec2(u,v/w))-R)*max(abs(cs),.35); vec3 dn=normalize(vec3(vec2(-ax.y,ax.x)*sn*sign(cs)*.95+vec2(hs-.5,ht-.5)*.11,abs(cs)+.05)); float rim=smoothstep(1.,.1,-e);
  vec3 r=mirror(normalize(dn+vec3(l*.016,0.)),p); float li=.62+.75*sat(dot(dn,normalize(vec3(-.25-uLight.x,.75+uLight.y,.6))));
  vec3 face=cs<0.?vec3(1.0,.215,.008)*li*(.93+.14*ht)+studio(r)*.055:vec3(.0085)*li+studio(r)*.034; face*=1.-.26*rim; face+=vec3(.05)*smoothstep(.9,.2,abs(e+.9))*sat(dn.y+.35)*step(.5,abs(cs)); float notch=length(l-vec2(R*.72,-R*.72))-.95; face*=1.-.8*cut(notch);
  c=mix(c,face,cut(e)); c=mix(c,vec3(.17),cut(max(abs(v)-.42,abs(u)-R))*smoothstep(.22,.08,abs(cs))); return c; }
// ---- a ten rupee coin, a real disc with a thickness: brass ring, steel centre, a milled edge. traced, so it turns in the light like one
const float CR=14.5,CT=1.2;
mat3 coinM(){ float a=mix(.78,1.06,uCoin.w)+uCoinL.y,r=-.62+uCoinL.z,b=uCoinL.x; float ca=cos(a),sa=sin(a),cr=cos(r),sr=sin(r),cb=cos(b),sb=sin(b);
  mat3 X=mat3(1.,0.,0., 0.,ca,sa, 0.,-sa,ca), Z=mat3(cr,sr,0., -sr,cr,0., 0.,0.,1.), Yb=mat3(cb,0.,-sb, 0.,1.,0., sb,0.,cb); return Z*X*Yb; }
vec3 coinCentre(mat3 M,out float zc){ vec2 at=vec2(uCoin.x+320.+uGate.z-TL,uCoin.y); float u=sat((at.x-320.)/172.); at.y-=uGate.w*u*u*7.; vec3 A=M[2]; vec3 dn=vec3(0.,0.,-1.)-A*(-A.z); vec3 e=normalize(dn+vec3(1e-4,0.,0.))*CR*uCoin.z+A*CT*sign(-A.z)*uCoin.z; // the lowest point of the rim is the one that scrapes
  zc=mix(15.,-e.z+.4,uCoin.w); return vec3(at-e.xy*mix(.55,1.,uCoin.w),zc); }
float coinRelief(vec2 uv,float bias){ vec4 t=texture(uCoinArt,uv,bias); return t.r*.35+t.g*.45+t.b*.20; }
vec4 coinSample(vec2 p,mat3 M,vec3 C,vec3 L){ float R=CR*uCoin.z,T=CT*uCoin.z; mat3 Mt=transpose(M); vec3 o=Mt*vec3(p-C.xy,60.),d=Mt*vec3(0.,0.,-1.); float best=1e9; vec3 n=vec3(0.); int part=-1;
  for(int k=0;k<2;k++){ float zz=k==0?T:-T; if(abs(d.z)>1e-5){ float t=(zz-o.z)/d.z; vec3 h=o+d*t; if(t>0.&&t<best&&dot(h.xy,h.xy)<R*R){ best=t; n=vec3(0.,0.,sign(zz)); part=k; } } }
  float a=dot(d.xy,d.xy),b=dot(o.xy,d.xy),c=dot(o.xy,o.xy)-R*R,q=b*b-a*c; if(a>1e-6&&q>0.){ float t=(-b-sqrt(q))/a; vec3 h=o+d*t; if(t>0.&&t<best&&abs(h.z)<T){ best=t; n=vec3(h.xy/R,0.); part=2; } }
  if(part<0)return vec4(0.); vec3 h=o+d*best; float r=length(h.xy)/R; vec3 brass=vec3(1.,.70,.33),steel=vec3(.84,.85,.88);
  vec3 nl=n,tint; float rough=0.;
  if(part==2){ float ph=atan(h.y,h.x); nl=normalize(n+vec3(-h.y,h.x,0.)/R*sin(ph*96.)*.32); tint=brass*.92; rough=.10; } // the milled edge
  else { float fl=part==0?1.:-1.; vec2 uv=h.xy/(2.*R)*vec2(fl,1.)+.5; float e=1./300.; float hc=coinRelief(uv,-.5); vec2 g=vec2(coinRelief(uv+vec2(e,0.),-.5)-coinRelief(uv-vec2(e,0.),-.5),coinRelief(uv+vec2(0.,e),-.5)-coinRelief(uv-vec2(0.,e),-.5));
    float joint=smoothstep(.035,.0,abs(r-.645)); vec2 rd=h.xy/max(length(h.xy),1e-3); nl=normalize(vec3(-g*7.5*vec2(fl,1.)+rd*joint*.35*sign(r-.645),1.)); nl.z*=n.z;
    tint=r<.645?steel:brass; float raised=smoothstep(.10,.45,hc); rough=mix(.55,.05,raised); tint*=mix(.80,1.06,raised); tint*=1.-.25*joint;
    tint*=.94+.10*noise(h.xy*7.)+.05*noise(h.xy*23.); } // a coin that has been in a few pockets
  vec3 nw=normalize(M*nl); vec3 rf=mirror(nw,(p-C.xy)*9.); vec3 env=studio(rf); vec3 dull=studio(normalize(rf+vec3(0.,.5,1.)))*.55+.18*vec3(.9,.92,.95);
  vec3 col=mix(env,dull,rough)*tint*1.05+tint*.03+vec3(1.,.95,.88)*pow(sat(dot(nw,normalize(L+vec3(0.,0.,1.)))),mix(140.,18.,rough))*mix(1.4,.25,rough);
  col*=.80+.32*sat(dot(nw,L)); return vec4(col,1.); }
vec4 coin(vec2 p,vec3 L){ if(uCoin.z<.01)return vec4(0.); mat3 M=coinM(); float zc; vec3 C=coinCentre(M,zc); vec2 dq=p-C.xy; if(dot(dq,dq)>(CR+3.)*(CR+3.)*uCoin.z*uCoin.z+700.)return vec4(0.);
  // its shadow on the paper, dark and tight when pressed, soft and far when held up
  vec2 so=-L.xy/L.z*zc; vec2 U=M[0].xy*CR*uCoin.z,V=M[1].xy*CR*uCoin.z; vec2 w=p-C.xy-so; float det=U.x*V.y-U.y*V.x; det=abs(det)>1e-3?det:1e-3; vec2 st=vec2(w.x*V.y-w.y*V.x,U.x*w.y-U.y*w.x)/det; float sd=(length(st)-1.)*CR*uCoin.z*.8; float bl=.8+zc*.30;
  vec4 c=vec4(vec3(.02,.018,.015),1.)*smoothstep(bl,-bl,sd)*mix(.20,.46,uCoin.w)*uCoin.z;
  if(dot(dq,dq)<(CR+2.)*(CR+2.)*uCoin.z*uCoin.z){ vec4 s=vec4(0.); for(int i=0;i<4;i++){ vec2 o=(vec2(float(i&1),float(i>>1))-.5)*.5*uPix; s+=coinSample(p+o,M,C,L); } c=over(s*.25,c); }
  return c; }
void main(){ vec2 p=vP; float d=box(p,H,26.); vec4 c=shade(box(p+vec2(0,4),vec2(318,55),26.),box(p+vec2(0,15),vec2(312,52),30.),1.);
  // ---- the ticket, coming out from behind the right end
  if(uGate.z>.5&&p.x>290.){ float u=sat((p.x-320.)/172.); float bow=uGate.w*u*u; vec2 t=vec2(p.x-320.-uGate.z+TL,p.y+bow*7.); float teeth=abs(fract(t.y/5.75)-.5)*5.; 
    #define TIC(q) max(abs((q).y)-46.,(q).x-TL+teeth)
    vec2 ts=t+vec2(2.-3.*u,5.+9.*u); c=over(vec4(vec3(.028,.020,.016),1.)*(.34*smoothstep(3.+9.*u,-3.-6.*u,TIC(ts))),c); float dt=TIC(t);
    if(dt<1.){ vec3 n=normalize(vec3(-uGate.w*u*.55-.10+.06*sin(t.x*.045),.05,1.)); float li=.70+.36*dot(n,normalize(vec3(-.35-uLight.x,.72+uLight.y,.60))); float fib=noise(t*vec2(1.1,.35))*.5+noise(t*2.4)*.5; vec3 pc=vec3(.86,.845,.81)*li*(.95+.07*fib); vec2 tu=vec2(t.x/TL,(t.y+46.)/92.); vec4 a=texture(uTicket,tu); pc*=1.-.93*a.r*(.90+.10*hash(floor(t*3.)));
      vec2 z=t-vec2(97.,-9.); const vec2 Z=vec2(75.,25.); float dz=box(z,Z,4.); if(dz<1.){ pc=mix(pc,pc*vec3(.97,.955,.92),cut(dz)); pc=mix(pc,vec3(1.,.215,.008)*li*.95,a.b*cut(dz)); vec2 fu=(z+Z)/(2.*Z); vec2 q=vec2(.5,0.); 
        #define FO(k) (texture(uFoil,fu+(k)/(2.*Z)).a)
        float f=FO(vec2(0)); vec2 gf=vec2(FO(q.xy)-FO(-q.xy),FO(q.yx)-FO(-q.yx)); vec2 ge=vec2(texture(uTicket,tu+vec2(.45/TL,0.),1.5).g-texture(uTicket,tu-vec2(.45/TL,0.),1.5).g,texture(uTicket,tu+vec2(0.,.45/92.),1.5).g-texture(uTicket,tu-vec2(0.,.45/92.),1.5).g);
        pc*=1.-.45*smoothstep(0.,.6,FO(vec2(-.8,2.2)))*(1.-f); // the foil still there throws a thin shadow on the paper
        float gr=noise(t*3.1)-.5; vec3 fn=normalize(vec3(n.xy*1.3-gf*.9-ge*.75+vec2(gr,noise(t.yx*3.3)-.5)*.05,1.)); vec3 fo=studio(mirror(fn,z*vec2(7.,5.)))*vec3(.70,.71,.73)*.80+vec3(.15,.152,.158)+vec3(.9)*sheen(z*2.2,190.,uGate.w*.5+.2)*.30; fo*=1.-.30*a.g; pc=mix(pc,fo,smoothstep(.25,.7,f)*cut(dz)); }
      pc*=.45+.55*smoothstep(0.,16.,p.x-318.); c=over(vec4(pc,1.)*cut(dt),c); } }
  // ---- the body, with the open tray the card lies in
  if(d<1.){ vec3 n=edgeN(boxN(p,H,26.),d,5.); vec3 b=plastic(n,p,.0095); vec2 tp=p-vec2(-190.,0.); float tr=box(tp,vec2(126.,52.),22.); vec2 tn=boxN(tp,vec2(126.,52.),22.);
    vec3 fl=vec3(.0105)*(.8+.5*noise(p*2.1)+.3*hash(floor(p/uPix))); for(int i=0;i<3;i++){ vec2 q=p-vec2(-246.+float(i)*19.,0.); float ch=max(abs(q.x+abs(q.y)*.85-4.)-2.6,abs(q.y)-12.); float up=max(abs(q.x+abs(q.y+1.1)*.85-4.)-2.6,abs(q.y+1.1)-12.); fl=mix(fl,vec3(.0030),cut(ch)); fl+=vec3(.075)*cut(up)*(1.-cut(ch)); } // moulded arrows, seen once the card has gone in
    fl*=.30+.70*smoothstep(0.,15.,52.-p.y); fl*=.55+.45*smoothstep(0.,9.,p.x+316.); b=mix(b,fl,cut(tr)); b+=vec3(.16)*smoothstep(1.5,.2,abs(tr-.6))*sat(-tn.y)*.6;
    c=over(vec4(b,1.)*cut(d),c); }
  float lip=1.-.80*smoothstep(MOUTH-30.,MOUTH-1.,p.x);
  if(p.x<MOUTH+3.){ // ---- the card
    float ct=cos(uCard.w),st=sin(uCard.w); vec2 q=p-vec2(uCard.x,uCard.y); q=vec2(ct*q.x+st*q.y,-st*q.x+ct*q.y); float cy=cos(uCard.z); q.x/=cy; q*=1.+uCard.y*.0016; float dc=box(q,CH,7.5); 
    c=over(vec4(vec3(.006,.005,.004),1.)*.72*smoothstep(4.+uCard.y*1.1,-3.-uCard.y*.5,box(q+vec2(-1.,3.+uCard.y*1.25),CH,9.))*cut(d),c);
    float th=cut(box(q+vec2(uCard.z*3.,1.5+uCard.y*.10),CH,7.5)); c=over(vec4(vec3(.34,.33,.32)*(.7+.5*studio(vec3(0.,-.4,.9)).g),1.)*th*.999,c);
    if(dc<1.){ vec2 bn=boxN(q,CH,7.5); vec3 n=edgeN(bn,dc,1.9); float in_=smoothstep(-1.4,-2.8,dc); float hair=(noise(vec2(q.x*.035,q.y*3.1))-.5)+.7*(noise(vec2(q.x*.09+7.,q.y*7.3))-.5); n=normalize(vec3(n.xy*.80+vec2(sin(uCard.z)*1.2+uCard.w*.5,hair*.17*in_),n.z));
      vec3 m=studio(mirror(n,q*vec2(2.6,4.)))*vec3(.90,.895,.885)*.98+.02; m=m*.78+vec3(.95,.94,.92)*sheen(q,205.,uCard.z*1.3-.12+uCard.x*.0014)*.66*in_; m*=.93+.16*hair;
      vec2 au_=q/vec2(176.,112.)+.5, e=vec2(.35/176.,.35/112.); vec4 a=texture(uArt,au_); float ay=texture(uArt,au_+vec2(0.,e.y*2.4)).r-texture(uArt,au_-vec2(0.,e.y*2.4)).r; m=mix(m,vec3(.016)+studio(mirror(normalize(vec3(0.,hair*.5,1.)),q*3.))*.05,a.r*.96); m+=vec3(.55)*sat(ay)*(1.-a.r)*.55; // burnt in by a laser, with a lit lower lip
      vec2 k=q-vec2(-47.,1.); float dk=box(k,vec2(16.,12.5),4.); vec3 kn=normalize(vec3(sin(uCard.z)*1.1+.10*sin(k.y*.55)+boxN(k,vec2(16.,12.5),4.)*smoothstep(-2.,0.,dk)*.9,1.)); vec3 gold=studio(mirror(kn,k*6.))*vec3(1.,.69,.28)*1.2+vec3(.05,.03,.008)+vec3(1.,.74,.34)*.16*smoothstep(-12.,12.,k.y+k.x*.4); m*=1.-.5*smoothstep(1.3,.2,abs(dk)); m=mix(m,gold*(1.-.80*a.b),cut(dk));
      c=over(vec4(m,1.)*cut(dc),c); }
    c.rgb*=mix(1.,lip,cut(d));
    // ---- three rubber tyres on a steel axle. the top of a roller runs against the card
    float rx=(p.x-(MOUTH-9.5))/9.; float ya=abs(p.y); if(abs(rx)<1.3&&ya<51.){ float seg=abs(mod(p.y+51.,34.)-17.); float ax=abs(rx)-.36; float nx=clamp(rx/.36,-1.,1.); vec3 an=vec3(nx,0.,sqrt(1.-nx*nx)); c=over(vec4(steelish(an,p)*.42*lip,1.)*cut(ax*9.)*cut(ya-50.),c);
      float ry=seg-11.; c.rgb*=1.-.55*smoothstep(1.25,.7,abs(rx))*smoothstep(3.,-1.,ry); float n0=clamp(rx,-1.,1.); vec3 rn=vec3(n0,0.,sqrt(1.-n0*n0)); float ang=asin(n0)*9.+uGate.x; float rib=sin(ang*2.*PI/4.2); rn=normalize(rn+vec3(cos(ang*2.*PI/4.2)*.50,-.30*smoothstep(-3.,0.,ry)*sign(mod(p.y+51.,34.)-17.)*-1.,0.)); float lit=sat(dot(rn,normalize(vec3(-.35-uLight.x,.55+uLight.y,.76)))); vec3 rc=vec3(.021)*(.25+1.05*lit)*(.40+.60*smoothstep(-.7,.3,rib))+studio(mirror(rn,p*4.))*.085*smoothstep(-.5,.6,rib)+vec3(.07)*pow(lit,14.); rc*=.35+.65*sqrt(max(0.,1.-n0*n0)); rc*=1.-.35*smoothstep(-1.4,0.,ry); c=over(vec4(rc,1.)*cut((abs(rx)-1.)*9.)*cut(ry),c); } }
  // ---- the housing closes over the rest
  float hx=MOUTH-p.x, dh=max(d,hx); if(dh<1.){ vec2 g=hx>d?vec2(-1,0):boxN(p,H,26.); vec3 n=edgeN(g,dh,4.6); vec3 b=plastic(n,p,.0105); vec2 wp=p-WIN; const vec2 WH=vec2(214.,46.); float w=box(wp,WH,14.); vec2 wn=boxN(wp,WH,14.); b=mix(b,plastic(normalize(vec3(-wn*.85,.55)),p,.02)*1.15,smoothstep(1.6,.4,w)*smoothstep(-2.6,-1.4,w));
    if(w<-1.){ vec3 in_=wall(p); in_*=.40+.60*smoothstep(0.,17.,46.-wp.y); in_*=.75+.25*smoothstep(0.,10.,214.-abs(wp.x)); in_+=studio(vec3(p.x*.0016,.22+p.y*.004,1.))*.006; b=mix(b,in_,smoothstep(-1.2,-2.2,w)); }
    // a lamp and two screws
    vec2 lp=p-vec2(-134.,35.); float ll=length(lp)-3.4; vec3 lc=uGate.y<.5?vec3(.012,.012,.011):uGate.y<1.5?vec3(1.,.30,.010):vec3(.035,.62,.12); lc=lc*(.55+.6*sat(1.-dot(lp,lp)/11.))+studio(normalize(vec3(lp*.22,1.)))*.06; b*=1.-.8*smoothstep(1.6,.3,abs(ll-.4)); b=mix(b,lc,cut(ll)); b+=lc*step(.5,uGate.y)*.10*exp(-max(ll,0.)*.55)*step(0.,ll);
    for(int i=0;i<2;i++){ vec2 s=p-vec2(-134.,i==0?-35.:0.); float sl=length(s); if(sl<5.6){ b*=1.-.7*smoothstep(5.6,4.4,sl); float a=float(i)*.5+.35; vec2 h=vec2(cos(a)*s.x+sin(a)*s.y,-sin(a)*s.x+cos(a)*s.y); float hex=max(abs(h.x)*.866+abs(h.y)*.5,abs(h.y))-2.; vec3 sn=normalize(vec3(s/4.6*.9*smoothstep(2.4,4.6,sl)+.05*vec2(sin(sl*9.)),1.)); vec3 sc=steelish(sn,s*6.)*.62; sc=mix(sc,vec3(.008),cut(hex)); b=mix(b,sc,cut(sl-4.5)); } }
    c=over(vec4(b,1.)*cut(dh),c); }
  c=over(coin(p,normalize(vec3(-.35-uLight.x,.72+uLight.y,.60))),c);
  put(c); }`;

// ------------------------------------------------------------------ freeze: ruby metal, and the ice that grows on it
export const ICE = SHARED + `
uniform sampler2D uAsk,uAsk2,uTold,uFern,uRime,uHeat; uniform vec4 uCube,uFlame; uniform mat3 uRot; uniform float uSwap,uOnly,uSolid,uChip,uHide,uWet,uCubeMelt; // uHeat: what the flame has done, 0 ice, 1 water, 2 dry // uOnly: the ice by itself, for the shards
const vec2 H=vec2(320,56);
float bar(vec2 p){ return box(p,H,26.); }
vec4 ask(vec2 p){ return texture(uAsk,p/vec2(640,112)+.5); } vec4 told(vec2 p){ return texture(uTold,p/vec2(640,112)+.5); }
vec3 ruby(vec2 p,float flat_){ float d=bar(p); vec3 n=edgeN(boxN(p,H,26.),d,4.5); float e=step(d,-4.5); vec3 r=mirror(n,p); r.y+=.30*sin(p.x*.0062+.8);
  // the FamX card: soft black, and the big X across the right, each arm folded and lit like the real card
  vec3 fn; vec4 x=famx(vec2(760.,212.)+vec2(p.x-205.,-p.y)/.40,fn); float fl=noise(p*2.3)*.5+noise(p*5.1)*.5; vec3 L=normalize(vec3(-.35-uLight.x,.72+uLight.y,.60));
  vec3 c=vec3(.0080)*(.85+.4*n.y)*(.94+.12*fl); vec3 xn=normalize(fn+vec3(n.xy,0.)); vec3 xc=x.rgb*(.78+.42*dot(xn,L))+studio(mirror(xn,p))*x.rgb*.55+vec3(1.,.8,.5)*sheen(p,330.,.28)*.035; c=mix(c,xc,x.a);
  c+=studio(normalize(r))*vec3(.95,.97,1.)*.040*(1.-.5*x.a); c+=vec3(.9,.92,.95)*pow(sat(1.-n.z),1.5)*.07;
  vec2 k=p-vec2(uChip,0.); float dk=box(k,vec2(27,21),7.); if(dk<1.){ float g=1e3; g=min(g,abs(abs(k.y)-7.)); g=min(g,abs(box(k,vec2(11,21.5),5.))); if(abs(k.x)<10.)g=min(g,abs(box(k,vec2(10.5,12),5.))); vec3 kn=edgeN(boxN(k,vec2(27,21),7.),dk,1.6); kn.xy+=vec2(.05*k.x/27.,.10*sin(k.y*.3)); vec3 m=studio(mirror(normalize(kn),k*5.))*vec3(1.,.70,.30)*1.15+vec3(.30,.185,.055)+vec3(1.,.74,.34)*.30*smoothstep(-21.,21.,k.y); m*=1.-.70*smoothstep(1.0,.3,g); c=mix(c,m,cut(dk)); }
  return c; }
float lab(vec2 p){ return mix(texture(uAsk2,p/vec2(640,112)+.5).r,ask(p).r,smoothstep(uSwap+10.,uSwap-10.,p.x)); } // Card unfrozen, then Freeze card again behind a wipe
vec3 card(vec2 p,float fl,float hide){ vec3 c=ruby(p,fl); return mix(c,vec3(.86,.83,.80),lab(p)*(1.-hide)); }
#define FE(q) texture(uFern,(q)/vec2(640,112)+.5).a
#define RI(q) texture(uRime,(q)/vec2(640,112)+.5).g
#define HT(q) texture(uHeat,((q)-vec2(-330.,-124.))/vec2(660.,190.)).r
// icicles along the lower edge, ringed like real ones
float drips(vec2 p,float grow){ float best=1e3; for(int i=-1;i<2;i++){ float id=floor(p.x/19.)+float(i); float h=hash(vec2(id,3.)); float x=(id+.5+(h-.5)*.7)*19.; if(abs(x)>288.)continue; float L=(5.+12.*h+44.*h*h*h*h)*grow*RI(vec2(x,-49.))*(1.-smoothstep(.04,.7,max(HT(vec2(x,-62.)),HT(vec2(x,-46.))))); float k=-54.-p.y; float t=sat(k/max(L,.01)); float w=(3.6+4.6*h)*smoothstep(0.,7.,L)*(1.-.86*pow(t,.60))*(1.+.085*sin(k*.62+h*40.)*smoothstep(0.,8.,k)); x+=1.1*sin(k*.07+h*20.)*t; best=min(best,max(length(vec2(p.x-x,max(0.,k-L)))-w,k-L-w)); } return max(best,p.y+50.); }
float cubeD(vec3 q){ q=uRot*q; float m=uCube.z; q+=.9*m*vec3(sin(q.y*.11+1.),sin(q.z*.12),sin(q.x*.10+2.)); vec3 a=abs(q)-vec3(27.5-5.*m-6.*uCubeMelt); return length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-8.5-2.5*m-2.5*uCubeMelt; }
vec3 cubeN(vec3 q){ vec2 z=vec2(.35,0); return normalize(vec3(cubeD(q+z.xyy)-cubeD(q-z.xyy),cubeD(q+z.yxy)-cubeD(q-z.yxy),cubeD(q+z.yyx)-cubeD(q-z.yyx))); }
float lump(vec2 p){ return noise(p*.050+7.)*.6+noise(p*.13+2.)*.4; }
// hoar: tiny plates, each facing its own way
vec3 hoar(vec2 p){ p/=2.3; vec2 i=floor(p),f=fract(p),id=vec2(0.); float a=9.,b=9.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(x,y),h=vec2(hash(i+g),hash(i+g+17.)); float d=length(g+h-f); if(d<a){ b=a; a=d; id=i+g; } else if(d<b)b=d; } return vec3(hash(id+3.)-.5,hash(id+8.)-.5,b-a); }
// how thick the ice is at a point: it builds where the frost has grown, bulges past the rim, thins where the flame has been, and FROZEN is cut almost through it
float iceH(vec2 q){ float g=smoothstep(.06,.9,RI(q)); g*=1.-smoothstep(.20,.92,HT(q)+.24*(noise(q*.085)-.5)); float lq=lump(q); float io=bar(q)-(1.+6.2*lq)*g; float body=g*(9.+8.*lq); float w=smoothstep(.25,.75,told(q).r); return max(0.,body*sqrt(sat(-io/10.))*(1.-.80*w)); }
// what you would see on the card at a point: metal, or the frost on it
vec3 seen(vec2 h){ if(bar(h)>0.)return vec3(.80,.80,.79); float lens=mix(1.,smoothstep(-6.,5.,box(h-uCube.xy,vec2(31.),9.)),sat(uSolid*4.)); float hm=1.-smoothstep(.2,.9,HT(h)); float uf=FE(h)*lens*hm,ur=RI(h)*lens*hm; return mix(card(h,1.,smoothstep(uHide-14.,uHide-44.,h.x)),vec3(.80,.89,.96),sat(max(uf*.9,ur*.8))*(1.-.8*smoothstep(.25,.75,told(h).r))); }
// what the flame leaves: a thin film, and beads that bend the metal under them
vec4 bead(vec2 p,float cell,float keep,float r0,float r1,float salt){ vec2 P=p/cell,i=floor(P),f=fract(P); float best=9.,br=1.; vec2 bc=vec2(0.); for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(x,y); if(hash(i+g+salt)>keep)continue; float r=r0+(r1-r0)*pow(hash(i+g+9.7+salt),2.); vec2 c=g+.25+.5*vec2(hash(i+g+.3+salt),hash(i+g+5.1+salt)); float k=length(f-c)/r; if(k<best){ best=k; br=r; bc=c; } } return vec4((f-bc)/br,best,br*cell); }
vec4 drop(vec2 p,vec4 b,float hide){ float k=b.z,rr=b.w; if(k>=1.)return vec4(0.); vec2 q=b.xy; float z=sqrt(max(0.,1.-k*k)); vec3 n=normalize(vec3(q*.9,z+.06)); vec3 L=normalize(vec3(-.35-uLight.x,.72+uLight.y,.60));
  vec3 under=card(p-n.xy*rr*.35,0.,hide)*1.06; float top=smoothstep(.55,1.,k)*sat(q.y*1.4+.2),low=smoothstep(.45,.95,k)*sat(-q.y*1.3-.1);
  vec3 col=under*(1.-.42*top)+under*.55*low+studio(mirror(n,p))*(.03+.7*pow(1.-z,3.))+vec3(1.)*pow(sat(dot(n,normalize(L+vec3(0.,0.,1.)))),70.)*2.6;
  return vec4(col,1.)*sat((1.-k)*rr/uPix*.9); }
vec4 wet(vec2 p,float w,float d,float hide){ float on=smoothstep(.25,.5,w)*cut(d+1.); vec4 big=bead(p,15.,.28,.20,.40,3.1),small=bead(p,5.,.42,.14,.34,7.7);
  vec3 fn=normalize(vec3((noise(p*.06)-.5)*.3,(noise(p*.06+4.)-.5)*.3,1.)); vec4 fm=vec4(card(p,0.,hide)*.84+studio(mirror(fn,p))*.15,1.)*smoothstep(.0,.5,w)*.42*cut(d);
  vec4 c=over(drop(p,small,hide)*on,fm); if(big.z<1.)c=over(drop(p,big,hide)*on,c); return c; }
void main(){ vec2 p=vP; float d=bar(p); vec4 c=vec4(0); vec3 L=normalize(vec3(-.35-uLight.x,.72+uLight.y,.60));
  vec2 uv=p/vec2(640,112)+.5; vec4 rm=texture(uRime,uv); float fern=texture(uFern,uv).a; vec4 tw=told(p); float word=smoothstep(.25,.75,tw.r); float grown=smoothstep(.2,.95,rm.g);
  float mt=HT(p),jit=.24*(noise(p*.085)-.5)+.08*(noise(p*.55)-.5); float gone=smoothstep(.20,.92,mt+jit),soak=smoothstep(.02,.30,mt+jit*.5)*(1.-gone),water=smoothstep(.22,.62,mt+jit*.6)*(1.-smoothstep(1.2,1.92,mt+jit*.6)); grown*=1.-gone; // flame: frost goes grey and wet, then water, then dry metal
  float iceOut=d-(1.+6.2*lump(p))*grown; float rime=rm.g*step(iceOut,0.); float dr=drips(p,uSolid);
  if(uOnly<.5){ c=shade(box(p+vec2(0,4),vec2(318,55),26.),box(p+vec2(0,15),vec2(312,52),30.),1.); float ds=drips(p+vec2(-2.,5.),uSolid); c=over(vec4(vec3(.05,.07,.09),1.)*.20*smoothstep(3.,-4.,ds)*step(.1,uSolid),c);
    vec3 base=card(p,0.,smoothstep(uHide-14.,uHide-44.,p.x)); vec2 cs=p-uCube.xy;
    // breath on the metal near the cold thing: a grey bloom of droplets too small to see
    float fog=uWet*smoothstep(112.,34.,length(cs*vec2(1.,1.15)))*(1.-sat(rm.g*2.)); float bead=noise(p*1.5)*noise(p*.8+5.); base=mix(base,base*.55+vec3(.24,.235,.235),fog*(.16+.62*bead));
    base*=1.-.62*smoothstep(22.,-18.,box(cs-vec2(4.,-9.),vec2(34),12.))*(1.-.6*uSolid); base+=vec3(1.,.66,.36)*.22*exp(-dot(cs-vec2(17.,-30.),cs-vec2(17.,-30.))/150.)*step(uSolid,.5)+vec3(1.,.70,.42)*.16*exp(-pow(length(cs-vec2(9.,-25.))-13.,2.)/7.)*step(uSolid,.5); // light the cube throws through itself
    base*=1.-.30*FE(p+vec2(-1.1,2.1))*(1.-fern)*(1.-gone)*(1.-smoothstep(.2,.6,rm.g)); c=over(vec4(max(base,0.),1.)*cut(d),c); }
  // ---- the ice. a real slab with a thickness: it bends the card under it, goes blue where deep, holds a white cloud, bubbles and cracks, and wears hoarfrost at the rim
  float H0=iceH(p); vec2 e1=vec2(1.1,0.); vec2 hg=vec2(iceH(p+e1.xy)-H0,iceH(p+e1.yx)-H0)/1.1; vec2 rip=vec2(fbm(p*.045+3.),fbm(p*.045+11.))-.47; vec3 ho=hoar(p+2.*noise(p*.5));
  float front=fern*(1.-smoothstep(.30,.90,rm.g))*.5; // fresh crystals only where the ice is still coming
  float fz=(smoothstep(-8.,0.,iceOut)*.85+smoothstep(.58,.82,fbm(p*.035+5.))*.55+front)*(1.-soak)*(1.-gone); fz=sat(fz)*smoothstep(.02,.16,ho.z);
  vec3 n=normalize(vec3(-hg*.95+rip*.20*grown+ho.xy*.35*fz,1.)); float cov=cut(iceOut)*(1.-gone)*smoothstep(.02,.22,max(rm.g,fern*.8)); float glaze=cov;
  vec3 rf=refract(vec3(0,0,-1),n,1./1.31); vec2 sh=rf.xy/max(-rf.z,.25); vec2 q0=p+sh*H0*1.7; float hd=smoothstep(uHide-14.,uHide-44.,q0.x);
  vec3 under=uOnly>.5?vec3(.50,.62,.72):bar(q0)<0.?card(q0,0.,hd):vec3(.92,.92,.91); under*=exp(-H0*vec3(.022,.009,.0045)); under+=vec3(.05,.09,.13)*(1.-exp(-H0*.05));
  float dens=H0*.006; for(int i=0;i<3;i++){ float z=H0*(float(i)+.5)/3.; vec2 q=p+sh*z*1.7; float f=fbm(q*.030+vec2(z*.11,0.))*.8+noise(q*.10+z*.2)*.2; dens+=smoothstep(.38,.78,f)*(.30+.70*smoothstep(2.,10.,z))*H0*.025; } dens*=1.-.75*soak;
  float li=.62+.45*dot(n,L); vec3 col=mix(under,vec3(.84,.91,.97)*li,1.-exp(-dens));
  for(int i=0;i<3;i++){ float fi=float(i); float z=H0*(.25+.28*fi); vec2 q=(p+sh*z*1.7)/(3.6+2.4*fi)+fi*17.3; vec2 bi=floor(q),bf=fract(q)-.5; if(hash(bi+fi*7.)>.80&&H0>2.&&noise(p*.018+fi*3.1)>.55){ vec2 o=(vec2(hash(bi+3.),hash(bi+5.))-.5)*.45; float r=.09+.15*hash(bi+7.); vec2 bq=(bf-o)/r; bq.y*=1.-.35*hash(bi+9.); float k=length(bq); if(k<1.){ float ring=smoothstep(.55,.98,k)*smoothstep(1.,.92,k); col=mix(col,col*.55+vec3(.04,.07,.10),.55*(1.-ring)); col+=vec3(.78,.88,.96)*ring*.65; col+=vec3(1.)*smoothstep(.30,.0,length(bq-vec2(-.35,.38)))*.9; } } } // air caught as it froze: clear inside, silver at the rim
  { vec2 q=(p+sh*H0*.9)*.021; vec2 i=floor(q),f=fract(q); float a=9.,b=9.; vec2 ia=vec2(0.),ib=vec2(0.); for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(x,y); vec2 c=g+vec2(hash(i+g),hash(i+g+11.)); float dd=length(c-f); if(dd<a){ b=a; ib=ia; a=dd; ia=i+g; } else if(dd<b){ b=dd; ib=i+g; } }
    float crack=smoothstep(.045,.0,b-a)*step(.88,hash(ia+ib))*smoothstep(7.,12.,H0)*(1.-soak); vec3 cn=normalize(vec3(hash(ia+ib+2.)-.5,hash(ia+ib+4.)-.5,.6)); col+=(vec3(.80,.90,.98)*.20+studio(reflect(vec3(0,0,-1),cn))*.30)*crack; } // a few cracks deep inside, each a flat sheet that catches the room
  vec3 hc=vec3(.90,.95,1.)*(.70+.40*dot(normalize(vec3(ho.xy*1.6,1.)),L)); float glint=pow(sat(dot(normalize(vec3(ho.xy*2.2,1.)),normalize(vec3(-uLight*2.6+vec2(.10,-.05),1.)))),420.)*smoothstep(.04,.2,ho.z); col=mix(col,hc,fz*.92); col+=glint*2.4*fz;
  col=mix(col,col*.72+vec3(.10,.12,.14),soak*.6);
  vec3 sp=studio(mirror(n,p)); float F=.04+.80*pow(1.-n.z,4.); col=col*(1.-F*.5)+sp*(F*1.1+.045)+vec3(1.)*pow(sat(dot(n,normalize(L+vec3(0.,0.,1.)))),220.)*1.6*(1.-fz);
  col+=vec3(.75,.88,1.)*.45*smoothstep(1.8,.2,abs(iceOut+2.))*sat(n.y+.25); // the rounded rim of the slab catches the window
  float al=uOnly>.5?sat(.28+(1.-exp(-dens))+fz+F*.6):1.;
  vec4 ice=vec4(col*al,al)*cov;
  { float fr=smoothstep(.06,.2,mt+jit)*(1.-smoothstep(.24,.55,mt+jit))*cut(iceOut+2.)*step(.05,rm.g+fern); vec3 fn=normalize(vec3(-6.*vec2(HT(p+vec2(2,0))-HT(p-vec2(2,0)),HT(p+vec2(0,2))-HT(p-vec2(0,2))),1.)); ice=over(vec4(studio(mirror(fn,p))*vec3(.9,.97,1.)*.95+.06,1.)*fr*.32,ice); } // the wet line where ice meets water
  if(dr<1.&&uSolid>.01){ vec2 q=vec2(.5,0.); vec2 dg=vec2(drips(p+q.xy,uSolid)-drips(p-q.xy,uSolid),drips(p+q.yx,uSolid)-drips(p-q.yx,uSolid)); float k=sat(1.+dr/5.); vec3 dn=normalize(vec3(dg*k*1.25,.35+.9*(1.-k))); vec3 s2=studio(mirror(dn,p)); vec3 dc=mix(vec3(.80,.90,.95),vec3(.20,.38,.52),pow(k,2.6)*.85); dc=mix(dc,vec3(.86,.94,.98),.5*noise(p*vec2(.5,.16))); dc=dc*(.75+.3*dn.y)+pow(s2,vec3(1.6))*(.30+.5*k); ice=over(ice,vec4(dc,1.)*.93*cut(dr)); }
  if(uOnly<.5&&uWet>.01){ float wt=smoothstep(uCube.x+8.,uCube.x-12.,p.x+5.*noise(vec2(p.y*.12,2.)))*smoothstep(uCube.x-190.,uCube.x-40.,p.x)*smoothstep(-3.,-7.,d)*smoothstep(46.,34.,abs(p.y)+9.*noise(vec2(p.x*.05,4.)))*(1.-sat(fern*1.2+rm.g*1.4))*uWet; vec3 wn=normalize(vec3((noise(p*vec2(.05,.13))-.5)*.75,(noise(p*vec2(.06,.16)+9.)-.5)*.75,1.)); c.rgb=mix(c.rgb,c.rgb*.70+pow(studio(mirror(wn,p)),vec3(1.4))*.26,wt); }
  c=over(ice,c);
  if(uOnly<.5&&water>.004&&d<1.)c=over(wet(p,water,d,smoothstep(uHide-14.,uHide-44.,p.x)),c);
  { vec2 fl=p-uFlame.xy; float fw=uFlame.z/(1.+dot(fl,fl)/1450.); c.rgb+=vec3(1.,.48,.14)*fw*(.08+.60*cov+.30*water)*c.a; } // frost lit by the flame glows warm
  // ---- the cube. light goes in, bends, crosses cloud, cracks and bubbles, and bends again on the way out
  vec2 k=p-uCube.xy; if(uOnly<.5&&dot(k,k)<3700.&&uCube.w>.01){ vec3 ro=vec3(k/uCube.w,64.); float t=0.,s=0.,mn=1e3,tm=0.; for(int i=0;i<48;i++){ s=cubeD(ro-vec3(0,0,t)); if(s<mn){ mn=s; tm=t; } if(s<.02||t>120.)break; t+=s*.9; }
    float a=sat(1.-(mn-.02)/uPix); if(a>0.){ vec3 q=ro-vec3(0,0,tm); vec3 cn=cubeN(q); vec3 lq=uRot*q; cn=normalize(cn+.085*vec3(fbm(lq.xy*.10+3.)-.47,fbm(lq.yz*.10)-.47,0.));
      vec3 rf=refract(vec3(0,0,-1),cn,1./1.31); vec3 e=q-cn*.6; float len=0.; for(int i=0;i<22;i++){ float m=-cubeD(e); if(m<.05)break; e+=rf*m; len+=m; } vec3 en=-cubeN(e); vec3 ot=refract(rf,en,1.31); bool tir=dot(ot,ot)<.1; vec3 bounce=reflect(rf,en); if(tir)ot=bounce; vec3 under; if(ot.z<-.08){ vec2 hit=p+(e.xy-q.xy)+ot.xy/-ot.z*max(e.z+37.,0.); under=seen(uCube.xy+(hit-uCube.xy)*(.96+.30*uSolid)); } else under=studio(ot)*vec3(.80,.90,.97)*.9+.08;
      if(tir)under=mix(under,studio(bounce*vec3(1,1,-1))*vec3(.82,.92,1.),.35);
      under*=exp(-len*mix(vec3(.0065,.0022,.0012),vec3(.0016,.0012,.0010),uSolid)); // long paths go blue
      float cloud=0.,sil=0.; vec3 cr=vec3(0.); for(int i=0;i<7;i++){ vec3 x=uRot*(q+rf*len*(float(i)+.5)/7.); float core=smoothstep(25.,5.,length(x*vec3(1.,1.15,1.))); cloud+=core*smoothstep(.40,.72,fbm(x.xy*.085+x.z*.05+2.)+.10*core); vec2 b=vec2(atan(x.y,x.x)*8.9127,length(x)*.17+hash(vec2(floor(atan(x.y,x.x)*8.9127),float(i)))); vec2 bi=floor(b),bo=fract(b)-.5; float br=.10+.22*hash(bi+3.+float(i)); float bd=length(bo*vec2(2.2,.62)); sil+=smoothstep(br,br*.45,bd)*(.30+1.1*smoothstep(-.02,.16,bo.x))*step(.74,hash(bi+1.+float(i)*3.))*smoothstep(5.,13.,length(x))*smoothstep(30.,24.,length(x.xy)); }
      vec3 li0=uRot*q,ld=uRot*rf; for(int i=0;i<5;i++){ float fi=float(i); vec3 pn=normalize(vec3(hash(vec2(fi,1.))-.5,hash(vec2(fi,2.))-.5,(hash(vec2(fi,3.))-.5)*.8)); float pd=(hash(vec2(fi,4.))-.5)*30.; float tt=(pd-dot(li0,pn))/dot(ld,pn); if(tt>0.&&tt<len){ vec3 x=li0+ld*tt; x+=pn*2.*noise(x.xy*.2); float sh=fbm(x.yz*.10+x.x*.08+fi*9.); float patch_=smoothstep(.46,.66,sh)*smoothstep(27.,14.,length(x)); float edge=smoothstep(.035,.0,abs(sh-.52))*smoothstep(27.,16.,length(x)); vec3 ss=studio(reflect(vec3(0,0,-1),normalize(pn*sign(pn.z+.001)+.25*vec3(noise(x.xy*.5)-.5)))); cr+=ss*patch_*.42*vec3(.9,.97,1.)+edge*vec3(.55,.62,.66)*.13; } }
      float f0=.022+.978*pow(1.-cn.z,5.); vec3 m=mix(under,vec3(.80,.90,.97),sat(cloud*.115))+cr+vec3(.75,.85,.9)*min(sil,1.)*.28; vec3 rl=studio(reflect(vec3(0,0,-1),cn)); f0=min(f0,.72); m=m*(1.-f0)+rl*(f0+.045)+pow(rl,vec3(3.))*.10; m+=vec3(.50,.74,.92)*.34*pow(1.-cn.z,1.6); m*=1.-.45*smoothstep(1.4,0.,-mn)*smoothstep(.5,-.5,cn.y); float sk=pow(sat(dot(cn,normalize(L+vec3(0.,0.,.35)))),150.); m+=sk*1.4; { vec2 fl=p-uFlame.xy; m+=vec3(1.,.5,.16)*uFlame.z*.45/(1.+dot(fl,fl)/1600.); } m+=pow(rl,vec3(4.))*.3*uCubeMelt; float fz=uSolid*.16*(.5+.5*fbm(lq.xy*.2)); m=mix(m,vec3(.80,.90,.97)*(.6+.5*dot(cn,L)),fz); c=over(vec4(m,1.)*a,c); } }
  put(c); }`;

// ------------------------------------------------------------------ a steel flip lighter, front on. y up, origin where the lid meets the case
export const LIGHTER = SHARED + `
uniform float uTilt,uLid,uElev,uWheel; uniform vec4 uFire; // fire: size 0..1, lean, how fast it is moving
const float K=1.5; // as tall as the card, like a real one beside a real card
#define cut(d) cut((d)*K)
const vec2 C=vec2(0.,-14.),WICK=vec2(5.,22.);
mat2 turn(float a){ float c=cos(a),s=sin(a); return mat2(c,s,-s,c); } // turns a vector anticlockwise by a
float caseD(vec2 q){ return min(box(q-vec2(0.,-21.5),vec2(19.,20.5),5.),box(q-vec2(0.,-3.),vec2(19.,3.),.9)); }
vec2 lidQ(vec2 q){ vec2 h=vec2(19.4,.2); return turn(uLid)*(q-h)+h; } // the lid swings open clockwise about its hinge
float lidD(vec2 r){ return min(box(r-vec2(0.,10.6),vec2(19.,9.4),5.),box(r-vec2(0.,3.),vec2(19.,3.),.9)); }
float chimD(vec2 q){ return box(q-vec2(0.,9.),vec2(15.,9.),1.2); }
vec3 steel(vec2 q,vec3 n,float k){ float br=noise(vec2(q.x*.07,q.y*2.6))*.6+noise(vec2(q.x*.025,q.y*7.3))*.4; n=normalize(n+vec3(0.,(br-.5)*.07,0.)); vec3 r=mirror(n,q*2.2); r.x*=.5; // brushed across: the reflection smears along the grain
  vec3 c=studio(normalize(r))*vec3(.92,.945,.98)*.95+.03; c+=sheen(vec2(q.x*2.,q.y),190.,.15)*.16; return c*(.86+.22*br)*k; }
vec4 flame(vec2 w,vec2 o){ float s=uFire.x; if(s<.01)return vec4(0.); vec2 p=w-o; float h=(37.+4.*noise(vec2(uTime*7.,3.)))*s*(1.-.22*sat(abs(uFire.y)));
  float t=p.y/h; float bend=uFire.y*h*.55*t*t; float wob=(noise(vec2(uTime*11.,t*3.))-.5)*3.2*t*t*s+sin(uTime*23.+t*5.)*.45*t*s; float x=p.x-bend-wob;
  float wid=h*.20*pow(sat(t),.42)*pow(sat(1.-t),.85)*1.9; float foot=length(vec2(x,p.y+.6)*vec2(1.,1.25))-3.4*s;
  float dd=min(abs(x)-wid,foot); float body=smoothstep(.9,-1.4,dd)*step(-6.,p.y);
  float core=smoothstep(.2,-1.,abs(x)-wid*.5)*smoothstep(.07,.32,t)*(1.-smoothstep(.72,1.,t));
  vec3 col=mix(vec3(1.,.30,.05),vec3(1.,.70,.28),smoothstep(.1,.5,t)*(1.-smoothstep(.72,1.,t)))*1.5+vec3(1.,.92,.74)*core*2.4;
  float blue=smoothstep(.33,.0,t)*(1.-core); col=mix(col,vec3(.20,.36,1.)*1.1,blue*.9); float dark=smoothstep(.30,.06,t)*smoothstep(-.5,-.75,(abs(x)-wid)/max(wid,.5));
  float a=body*(.5+.5*smoothstep(0.,.25,t))*(1.-.55*blue)*(1.-.5*dark)*(1.-.65*smoothstep(.78,1.04,t));
  vec2 hc=p-vec2(bend*.5,h*.45); float halo=exp(-dot(hc,hc)/(h*h*.20+1.))*.09*s;
  return vec4(col*a+vec3(1.,.52,.18)*halo,a*.82+halo*.2); }
void main(){ vec2 w=vP/K; vec4 c=vec4(0.); vec2 q=turn(-uTilt)*(w-C)+C; bool open=uLid>.25;
  { vec2 so=vec2(2.+uElev*10.,-(3.+uElev*26.)); vec2 sq=turn(-uTilt)*(w-so-C)+C; float sd=min(caseD(sq),lidD(lidQ(sq))); if(open)sd=min(sd,chimD(sq)); float bl=2.6+uElev*12.; c=over(vec4(vec3(.03,.025,.02),1.)*(.30-.14*uElev)*smoothstep(bl,-bl,sd),c);
    float cs=length((w-vec2(0.,-42.5))*vec2(1.,5.5))/21.; c=over(vec4(vec3(.02),1.)*.34*(1.-sat(uElev*2.))*smoothstep(1.,.15,cs),c); }
  vec2 wk=turn(uTilt)*(WICK-C)+C; float lit=uFire.x;
  if(open){ float dm=chimD(q); if(dm<1.){ vec3 m=steel(q*1.3,edgeN(boxN(q-vec2(0.,9.),vec2(15.,9.),1.2),dm,1.6),.80); vec2 hc=vec2(clamp(floor((q.x+14.)/7.),0.,3.)*7.-10.5,q.y<10.5?5.5:13.); float hd=length(q-hc)-2.1;
      m=mix(m,vec3(.03,.025,.02)+vec3(1.,.45,.12)*lit*.9*smoothstep(2.1,0.,length(q-hc-vec2(0.,-.6))),cut(hd)); m*=1.-.35*smoothstep(1.2,-.4,hd)*(1.-cut(hd)); // holes, and the flame seen through them
      m+=vec3(1.,.55,.2)*lit*.55/(1.+dot(q-WICK,q-WICK)/140.); c=over(vec4(m,1.)*cut(dm),c); }
    float dw=box(q-vec2(5.,19.6),vec2(1.15,2.5),.8); if(dw<1.){ vec3 m=mix(vec3(.42,.38,.31),vec3(.04,.035,.03),smoothstep(19.5,21.8,q.y))*(.75+.5*noise(q*vec2(2.,4.))); m+=vec3(1.,.5,.15)*lit*.8*smoothstep(20.5,22.,q.y); c=over(vec4(m,1.)*cut(dw),c); }
    vec2 wq=q-vec2(-8.,18.5); float wa=atan(wq.y,wq.x),dwh=length(wq)-4.4-.32*sin(wa*26.+uWheel); if(dwh<1.){ vec3 n=normalize(vec3(wq/4.6*.75,.66)); float knurl=.5+.5*sin(wa*26.+uWheel); vec3 m=steel(wq*3.,n,.62)*(.65+.55*knurl); m*=1.-.45*smoothstep(1.6,.2,length(wq)); c=over(vec4(m,1.)*cut(dwh),c); } }
  float dc=caseD(q); if(dc<1.){ vec3 m=steel(q,edgeN(boxN(q-vec2(0.,-21.5),vec2(19.,20.5),5.),dc,4.),1.); m*=1.-.55*smoothstep(-1.6,0.,q.y)*(open?.35:1.)-.18*smoothstep(-36.,-42.,q.y); m+=vec3(1.,.55,.2)*lit*.20*smoothstep(-14.,0.,q.y)*smoothstep(26.,0.,abs(q.x-5.)); c=over(vec4(m,1.)*cut(dc),c); }
  { vec2 r=lidQ(q); float dl=lidD(r); if(dl<1.){ vec2 g=boxN(r-vec2(0.,10.6),vec2(19.,9.4),5.); vec3 n=edgeN(turn(-uLid)*g,dl,4.); vec3 m=steel(r,n,1.); m*=1.-.40*smoothstep(1.4,0.,r.y); c=over(vec4(m,1.)*cut(dl),c); } }
  { vec2 hq=q-vec2(19.7,.2); float dh=box(hq,vec2(1.9,4.2),1.6); if(dh<1.){ vec3 m=steel(hq*4.,normalize(vec3(hq.x/2.,0.,1.)),.9); m*=.85+.3*step(.0,sin(hq.y*1.3)); c=over(vec4(m,1.)*cut(dh),c); } } // hinge
  c=over(flame(w,wk),c); put(c); }`;

// ------------------------------------------------------------------ what the flame does to the ice: 0 ice, up to 1 water, up to 2 dry
export const HEAT = `#version 300 es
precision highp float; in vec2 vT; out vec4 o; uniform sampler2D uOld; uniform vec4 uA,uB,uC; // flame from uA.xy to uA.zw, the tip a moment ago at uC.xy; uB: size, strength, all of it, dt
const vec2 LO=vec2(-330.,-124.),SZ=vec2(660.,190.);
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y); }
float seg(vec2 p,vec2 a,vec2 b){ vec2 pa=p-a,ba=b-a; float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-4),0.,1.); return length(pa-ba*h); }
void main(){ vec2 p=LO+vT*SZ,px=1./vec2(textureSize(uOld,0)); float dt=uB.w; float m=texture(uOld,vT).r;
  float d=min(seg(p,uA.xy,uA.zw),seg(p,uC.xy,uA.zw)); m+=uB.y*dt*exp(-d*d/(uB.x*uB.x))*(.8+.4*noise(p*.15));
  m+=uB.z*dt*(.55+.9*noise(p*.03)); if(m>1.)m+=dt*.38; o=vec4(min(m,2.),0.,0.,1.); }`;

// ------------------------------------------------------------------ the cold leaves the card and crosses the page
export const FIELD = SHARED + `
uniform sampler2D uMap; uniform vec2 uSize; uniform float uThaw;
void main(){ vec2 uv=vP/uSize; uv.y=1.-uv.y; 
  #define FM(q) texture(uMap,uv+(q)/uSize*vec2(1.,-1.)).a
  float melt=uThaw*1.6-.55*noise(vP*.035)-.12*noise(vP*.4); float live=1.-smoothstep(0.,.14,melt); float f=FM(vec2(0)); float soft=textureLod(uMap,uv,4.6).a; float softer=textureLod(uMap,uv,6.2).a;
  float keep=smoothstep(uThaw*1.1-.05,uThaw*1.1+.12,f*.55+soft*.9+.02)*live; vec2 g=vec2(FM(vec2(.7,0.))-FM(vec2(-.7,0.)),FM(vec2(0.,.7))-FM(vec2(0.,-.7)))/1.4; vec3 n=normalize(vec3(-g*1.1,1.)); float li=.48+.70*dot(n,normalize(vec3(-.35-uLight.x,.72+uLight.y,.60)));
  float sh=FM(vec2(-1.2,2.2))*(1.-f)*.30; vec3 ic=mix(vec3(.45,.66,.82),vec3(.93,.975,1.),sat(li*1.05-.12)); vec4 c=vec4(vec3(.20,.34,.46),1.)*sh; float haze=sat(soft*.34+softer*.62)*.62; c=over(vec4(vec3(.66,.81,.91),1.)*haze,c); c=over(vec4(ic,1.)*f*.52,c); // the frost on the glass in front stays a breath, so the ice on the card leads 
  vec2 gc=floor(vP*1.1); float sp=step(.992,hash(gc))*smoothstep(.5,.0,length(fract(vP*1.1)-.5)); c.rgb+=sp*f*.5; put(c*keep); }`;

// ------------------------------------------------------------------ gold: a graphite mould and what is poured in it
export const GOLD = SHARED + `
uniform sampler2D uAsk,uTold,uFluid,uGrid,uWave; uniform vec4 uPour; // flood front x, cool 0..1, stamp 0..1, heat of the blob
uniform vec2 uBlob; uniform float uStruck;
const vec2 H=vec2(320,56),T=vec2(303,41); const float SZ=104.;
float flu(vec2 p){ return texture(uFluid,p/vec2(640,SZ)+.5).r; }
float dome(float f){ float k=sat((f-.42)/1.25); return sqrt(1.-(1.-k)*(1.-k)); }
float body(vec2 p){ float g=texture(uFluid,p/vec2(640,SZ)+.5).g; return .20*dome(flu(p))+.62*(1.-exp(-g*g*1.15)); }
vec3 metal(vec3 n,vec2 p,float t){ vec3 c=vec3(0.); if(t<.52){ vec3 s=studio(mirror(n,p)); c=au(s.g*1.10+.015+.50*sheen(p+n.xy*260.,300.,.12)*(1.-.5*t)); } if(t<.03)return c;
  vec2 sp=p*vec2(.013,.030); vec2 w=vec2(noise(sp*1.5+uTime*.20),noise(sp*1.5+7.-uTime*.16))-.5; float fl=noise(sp*2.1+2.4*w+vec2(uTime*.34,0.)); float raft=smoothstep(.46,.78,fbm(sp*1.9+3.4*w+vec2(uTime*.12,3.))); vec3 ln=normalize(n+vec3(w*.62+(fl-.5)*vec2(.40,.75),0.)); vec3 s=studio(mirror(ln,p));
  float T=t*(.95-.13*raft-.40*(1.-n.z)+.16*(fl-.5)); vec3 hot=molten(T)*(.80+.30*s.g)+smoothstep(.35,1.05,s.g)*vec3(1.,.80,.46)*.52; float k=smoothstep(.24,.52,t); return mix(c+molten(t)*.9,hot,k); }
// metal sets in grains, each turned its own way
vec3 grain(vec2 p){ p/=13.; vec2 i=floor(p),f=fract(p),id=vec2(0.); float a=9.,b=9.; for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){ vec2 g=vec2(x,y),h=vec2(hash(i+g),hash(i+g+17.)); float d=length(g+h-f); if(d<a){ b=a; a=d; id=i+g; } else if(d<b)b=d; } return vec3(b-a,hash(id+3.)-.5,hash(id+8.)-.5); }
void main(){ vec2 p=vP; float d=box(p,H,26.); vec4 c=shade(box(p+vec2(0,4),vec2(318,55),26.),box(p+vec2(0,15),vec2(312,52),30.),1.);
  if(d<1.){ float w=box(p,T,12.); vec2 wn=boxN(p,T,12.); vec4 a=texture(uAsk,p/vec2(640,112)+.5),b=texture(uTold,p/vec2(640,112)+.5); vec2 e=vec2(.6,0.);
    #define GB(s,q) texture(s,(q)/vec2(640,112)+.5).g
    vec2 ga=vec2(GB(uAsk,p+e.xy)-GB(uAsk,p-e.xy),GB(uAsk,p+e.yx)-GB(uAsk,p-e.yx))/1.2; vec2 gb=vec2(GB(uTold,p+e.xy)-GB(uTold,p-e.xy),GB(uTold,p+e.yx)-GB(uTold,p-e.yx))/1.2;
    // graphite: soft black, a silver sheen, cutter marks
    vec3 n=edgeN(boxN(p,H,26.),d,5.); float wall=smoothstep(.5,-.5,w)*smoothstep(-9.,-7.5,w); n=normalize(n-vec3(wn*wall*.95,0.)); float inside=step(w,0.); n=normalize(n+vec3(ga*1.9*smoothstep(-4.,-8.,w),0.));
    float gr=noise(p*2.3)*.5+hash(floor(p/uPix))*.5; float cutr=sin(length(p-vec2(0.,-900.))*2.*PI/3.4)*.5+.5; float calm=smoothstep(-5.,-8.,d)*(1.-wall); n=normalize(n+calm*vec3((gr-.5)*.16,(noise(p*2.1+4.)-.5)*.16+(cutr-.5)*.05*(1.-inside),0.));
    vec3 r=mirror(n,p); vec3 m=vec3(.125,.127,.133)*(.80+.45*n.y+.34*gr)+studio(r)*vec3(.95,.97,1.)*(.105+.05*gr)+vec3(.052)*sheen(p,420.,.35)*(1.-inside*.35); float deep=smoothstep(-2.,-12.,w); m*=1.-.36*smoothstep(0.,-9.,w); m*=1.-.45*smoothstep(26.,0.,40.-p.y)*smoothstep(0.,-3.,w); float lip=sat(texture(uAsk,(p+vec2(0.,1.5))/vec2(640,112)+.5).r-a.r); m+=vec3(.30)*lip*smoothstep(-4.,-8.,w); m*=1.-.94*a.r*(.80+.20*smoothstep(1.,.0,texture(uAsk,(p+vec2(0.,2.4))/vec2(640,112)+.5).r))*smoothstep(-4.,-8.,w);
    // light from what is hot, on the mould only
    vec4 gd=texture(uGrid,p/vec2(640,SZ)+.5); float bd=length((p-uBlob)*vec2(1.,1.15)); float heat=uPour.w; m+=vec3(1.,.20,.016)*(.10+1.2*sat(dot(n.xy,normalize(uBlob-p+.01))))*exp(-max(bd-32.,0.)/20.)*heat*.34;
    float fx=p.x-uPour.x+30.*sqrt(max(0.,1.-p.y*p.y/1800.))+2.6*sin(p.y*.085+uTime*6.)+1.4*sin(p.y*.17-uTime*4.3); float flood=smoothstep(0.,1.4,fx)*step(w,0.); float lead=1.-sat(fx/24.); m*=1.-.55*smoothstep(-13.,0.,fx)*step(w,0.)*step(uPour.x,338.);
    // letters, filled from the middle of each stroke outward
    float fill=gd.r, tl=gd.g; float g0=smoothstep(1.-fill*1.05,1.18-fill*1.05,a.g*.55+a.b*.75)*a.r*smoothstep(.02,.12,fill); if(g0>.001){ vec3 ln=normalize(vec3(-ga*(1.5+.6*tl)+.02*vec2(noise(p*.3)-.5),1.)); vec3 lm=metal(ln,p,tl*.92); lm*=.80+.20*smoothstep(.2,.9,a.g); m=mix(m,lm,g0); }
    // the blob
    float f=flu(p); m*=1.-.5*smoothstep(.12,.42,flu(p+vec2(1.,6.)))*(1.-smoothstep(.40,.46,f))*step(w,0.); if(f>.2&&w<1.){ vec2 q=vec2(1.2,0.); vec2 gf=vec2(body(p+q.xy)-body(p-q.xy),body(p+q.yx)-body(p-q.yx))/2.4; vec3 bn=normalize(vec3(-gf*26.,1.)); bn=normalize(bn+.10*vec3(fbm(p*.045+uTime*.5)-.47,fbm(p.yx*.045-uTime*.45)-.47,0.)); vec3 bm=metal(bn,p,heat*(1.0-.10*pow(1.-bn.z,1.2))); m=mix(m,bm,smoothstep(.40,.46,f)*step(w,.5)); }
    // the pour, setting from the walls in, then struck
    if(flood>.001){ float rim=1.-sat(-w/7.); float sol=sat(uPour.y*1.75-.75*smoothstep(0.,-34.,w)-.16*fbm(p*.045)); float tp=mix(1.,0.,sol); float wv=texture(uWave,vec2(p.x/640.+.5,.5)).r, wd=texture(uWave,vec2((p.x+4.)/640.+.5,.5)).r-texture(uWave,vec2((p.x-4.)/640.+.5,.5)).r; float st=uPour.z*smoothstep(-5.,-9.,w);
      vec3 fn=vec3(wn*rim*rim*.75-vec2(1.,-p.y*.016)*lead*lead*1.35,1.); fn.xy+=.17*vec2(fbm(p*.020+uTime*.16*tp)-.47,fbm(p.yx*.020+7.)-.47)*(1.+1.6*tp); fn.x-=wd*.5; fn.xy+=(1.-tp)*vec2(.030,.05)*(noise(vec2(p.x*.018,p.y*.62))+.5*noise(vec2(p.x*.05,p.y*1.5))-.75); vec3 gn=grain(p+5.*vec2(noise(p*.08),noise(p*.08+6.))); float raw=(1.-tp)*(1.-uPour.z); fn.xy=mix(fn.xy,fn.xy*.45+vec2(p.x*.00045,p.y*.0052),uPour.z); fn.xy+=gn.yz*.05*raw; float ridge=smoothstep(2.2,.3,abs(w+6.5)); fn.xy+=wn*sign(w+6.5)*ridge*.55*uPour.z; fn.xy+=gb*3.6*st; vec3 fm=metal(normalize(fn),p,tp*(.97-.34*lead*lead)); float pit=b.r*st; fm*=mix(1.,.95+.05*gn.y,raw); fm=mix(fm,fm*.40*(.85+.3*hash(floor(p/uPix))),pit); { float bx=p.x+.5*p.y-(-460.+1500.*uStruck); fm+=vec3(1.,.84,.50)*exp(-bx*bx/3200.)*.85*st*(1.-pit); } fm*=1.-.30*smoothstep(.0,1.,rim*rim)*(1.-tp); m=mix(m,fm,flood); }
    c=over(vec4(m,1.)*cut(d),c); }
  put(c); }`;

// ------------------------------------------------------------------ the logo, in whatever the bird last carried across it
export const LOGO = SHARED + `
uniform sampler2D uForm,uSdf,uFern,uRime,uAge,uBirdTex; uniform vec4 uFront; uniform float uWas; // x of the front, direction, material before, material after
uniform vec4 uBird; uniform vec4 uWing; uniform vec4 uFlip; // x y scale lift | flap, turn, tilt, squash
uniform float uHop; uniform vec3 uHang[26];
float hang(vec2 p,out float dep){ float best=1e3; dep=0.; for(int i=0;i<26;i++){ vec3 h=uHang[i]; if(h.z<.5||abs(p.x-h.x)>9.)continue; float a=texture(uAge,vec2(h.x/640.+.5,.5)).r, on=step(0.,(uFront.x-h.x)*uFront.y); float gr=uFront.w>1.5&&uFront.w<2.5?on*smoothstep(.3,3.2,a-h.z*.02):uFront.z>1.5&&uFront.z<2.5?1.-on:0.; float L=h.z*gr; if(L<.8)continue; float k=h.y+3.-p.y,t=sat(k/L); float w=(1.9+h.z*.085)*(1.-.88*pow(t,.62))*(1.+.09*sin(k*.75+h.x)*smoothstep(0.,6.,k)); float d=max(max(length(vec2(p.x-h.x-.9*sin(k*.09+h.x)*t,max(0.,k-L)))-w,k-L-w),-k); if(d<best){ best=d; dep=k; } } return best; }
const vec2 SZ=vec2(640,190),FS=vec2(704,236);
float sd(vec2 p){ vec2 h=FS*.5-1.; vec2 c=clamp(p,-h,h); return (.5-texture(uSdf,c/FS+.5).r)*64.+length(p-c); }
vec3 enamel(vec3 n,vec2 p){ vec3 r=mirror(n,p); float F=.05+.75*pow(1.-n.z,2.4); return vec3(.0042,.0040,.0046)*(1.+n.y)+studio(r)*F*.80+vec3(.045)*sheen(p,380.,.30)*smoothstep(.8,1.,n.z); }
vec3 steel(vec3 n,vec2 p){ n=normalize(n+vec3(.17*sin(p.x*2.*PI/2.6)*smoothstep(1.3,.4,uPix)*step(.9,n.z),0.,0.)); return studio(mirror(n,p*1.3))*vec3(.80,.795,.785)+.015+vec3(.95,.94,.92)*sheen(p,210.,.1)*.50*smoothstep(.8,1.,n.z); }
vec3 goldm(vec3 n,vec2 p,float t){ n=normalize(n+.10*vec3(fbm(p*.025)-.47,fbm(p.yx*.025+5.)-.47,0.)); vec3 s=studio(mirror(n,p*1.3)); vec3 c=au(s.g*1.28-.10+.62*sheen(p,240.,.16)*smoothstep(.7,1.,n.z)); return mix(c,molten(t*.95)+vec3(0.,.30,.24)*smoothstep(.72,1.,t)+pow(s,vec3(1.6))*vec3(1.,.8,.5)*.5,smoothstep(.05,.42,t)); }
vec4 mat(int id,vec2 p,vec3 n,float cov,float age,bool old){ 
  if(id<0){ return vec4(0.); }
  if(id==0)return vec4(enamel(n,p),1.)*cov;
  if(id==1){ vec2 ti=floor(p/8.); float ag=old?9.:texture(uAge,vec2((ti.x*8.+4.)/640.+.5,.5)).r-.11*hash(ti); float tw=sat(1.-ag/.24); tw=tw*tw*(3.-2.*tw); vec2 cell=(fract(p/8.)-.5)*8.; float a=tw*PI; float edge=box(cell*vec2(1.,1./max(abs(cos(a)),.08)),vec2(mix(4.1,3.5,step(.001,tw))),1.); vec3 s=steel(normalize(n+vec3(0.,sin(a)*.8,0.)),p); vec3 bk=enamel(n,p); vec3 m=cos(a)<0.?bk:s; return vec4(mix(vec3(.01),m,tw>0.?cut(edge):1.),1.)*cov; }
  if(id==2){ // the letter inside a skin of real ice: the black under it bent and blued, a white cloud, bubbles, a frosted rim
    vec2 uv=p/SZ+.5; vec4 rm=texture(uRime,uv); float fern=texture(uFern,uv).a; float s=sd(p); float g=.40+.60*smoothstep(.05,.8,max(rm.g,fern*.6));
    float th=(5.+5.*noise(p*.05)+3.*fbm(p*.04))*g*sqrt(sat(-s/7.)+.15); vec2 rip=vec2(fbm(p*.05+3.),fbm(p*.05+9.))-.47; vec3 m=normalize(n+vec3(rip*.28*g,0.)); vec3 L=normalize(vec3(-.35,.72,.60));
    vec3 rf=refract(vec3(0,0,-1),m,1./1.31); vec2 sh=rf.xy/max(-rf.z,.25); vec3 under=enamel(normalize(n+vec3(sh*.25,0.)),p+sh*th*2.)*1.5; under*=exp(-th*vec3(.02,.008,.004)); under+=vec3(.07,.12,.17)*(1.-exp(-th*.07));
    float dens=th*.02; for(int i=0;i<3;i++){ float z=th*(float(i)+.5)/3.; vec2 q=p+sh*z*1.7; dens+=smoothstep(.40,.80,fbm(q*.05+z*.12)*.7+fbm(q*.16)*.3)*th*.06; }
    vec3 col=mix(under,vec3(.84,.91,.97)*(.60+.48*dot(m,L)),1.-exp(-dens));
    for(int i=0;i<2;i++){ float fi=float(i); vec2 q=(p+sh*th*(.35+.4*fi)*1.7)/(3.+2.*fi)+fi*11.; vec2 bi=floor(q),bf=fract(q)-.5; if(hash(bi+fi*5.)>.80&&th>2.){ vec2 o=(vec2(hash(bi+3.),hash(bi+5.))-.5)*.45; float r=.10+.15*hash(bi+7.); float k=length((bf-o)/r); if(k<1.){ float ring=smoothstep(.55,.98,k)*smoothstep(1.,.92,k); col=mix(col,col*.5,.5*(1.-ring)); col+=vec3(.78,.88,.96)*ring*.6; col+=smoothstep(.3,.0,length((bf-o)/r-vec2(-.35,.38)))*.8; } } }
    float gr=noise(p*1.3)*.6+noise(p*2.9)*.4; float rim=smoothstep(-6.5,-.5,s+2.5*(noise(p*.35)-.5))*g; col=mix(col,vec3(.92,.96,1.)*(.78+.32*gr),rim*smoothstep(.30,.62,gr+.12)*.92);
    col=mix(col,vec3(.93,.97,1.),fern*(1.-smoothstep(.3,.9,rm.g))*.7);
    float F=.04+.85*pow(1.-m.z,4.); col=col*(1.-F*.5)+studio(mirror(m,p))*(F+.06); col+=pow(sat(dot(m,normalize(L+vec3(0.,0.,1.)))),170.)*1.3;
    return vec4(col,1.)*cov; }
  float t=1.05*exp(-age*1.35); return vec4(goldm(n,p,t),1.)*cov; }
float wingOr(vec2 q,out float bl,out float body){ vec2 hg=vec2(-20.,-9.); float f=uWing.x*.50, c=cos(f),k=sin(f); vec2 w=q-hg; w=vec2(c*w.x+k*w.y,-k*w.x+c*w.y); w.x*=1.+.34*abs(uWing.x); w.y*=1.+.12*abs(uWing.x); w+=hg; vec4 a=texture(uBirdTex,w/116.+.5),b=texture(uBirdTex,q/116.+.5); body=b.b; bl=max(a.g,b.a); return max(a.r,b.b); }
vec2 toBird(vec2 p,vec2 at,float s){ vec2 q=(p-at)/s; float c=cos(uWing.z),k=sin(uWing.z); q=vec2(c*q.x+k*q.y,-k*q.x+c*q.y); q.x/=max(abs(uWing.y),.12)*sign(uWing.y+.0001); q.y/=uWing.w; q.x*=uWing.w; return q; }
void main(){ vec2 p=vP; p.y-=uHop*exp(-pow((p.x-uFlip.x)/90.,2.)); vec4 c=vec4(0); float s=sd(p); float cov=sat(.5-s/uPix); vec2 e=vec2(1.,0.); vec2 g=vec2(sd(p+e.xy)-sd(p-e.xy),sd(p+e.yx)-sd(p-e.yx))/2.; g/=max(length(g),.35); vec3 n=edgeN(g,min(s,-1.3),8.5);
  float age=texture(uAge,vec2(p.x/640.+.5,.5)).r; int A=int(uFront.z),B=int(uFront.w); float wob=(B==3||A==3)?6.*(fbm(vec2(p.y*.06,uTime*1.5))-.5)*2.:0.; float side=(uFront.x-p.x+wob)*uFront.y; float isB=smoothstep(-.8,.8,side);
  float fr=side+8.*(fbm(p*vec2(.045,.08)+3.)-.5)*2.; if(B==2||A==2)isB=smoothstep(-.8,.8,fr); // the ice comes as a clean front with a crystal edge, not a pattern
  float there=mix(A<0?0.:1.,B<0?0.:1.,isB);
  // where there is no letter yet, only its dent in the ground
  if(there<1.){ float up=sd(p+vec2(0.,-3.))-0.; float in_=cov*.16*smoothstep(-9.,1.,sd(p+vec2(0.,4.)))+cov*.05; float lo=(1.-cov)*smoothstep(3.,0.,s)*.5*sat(-g.y); c=vec4(vec3(.03,.025,.02),1.)*in_*(1.-there)+vec4(vec3(1.),1.)*lo*.55*(1.-there); }
  float rise=B>=0&&A<0?sat(age/.16):1.; rise=mix(A<0?rise:1.,1.,step(.5,float(A>=0)));
  c=over(vec4(vec3(.028,.020,.016),1.)*(.42*smoothstep(5.,-6.,sd(p+vec2(0,4.*rise)))+.20*smoothstep(24.,-16.,sd(p+vec2(0,13.*rise))))*there*rise,c);
  if(p.y<30.&&(uFront.w==2.||uFront.z==2.)){ float dp,d1; float hs=hang(p+vec2(-2.,5.),d1); c=over(vec4(vec3(.05,.07,.09),1.)*.17*smoothstep(3.,-3.,hs),c); float h=hang(p,dp); if(h<1.){ vec2 q=vec2(.45,0.); vec2 dg=vec2(hang(p+q.xy,d1)-hang(p-q.xy,d1),0.); float k=sat(1.+h/4.); vec3 dn=normalize(vec3(dg*k*1.3,.35+.9*(1.-k))); vec3 dc=mix(vec3(.80,.90,.95),vec3(.20,.38,.52),pow(k,2.6)*.85); dc=mix(dc,vec3(.86,.94,.98),.45*noise(p*vec2(.6,.18))); dc=dc*.9+pow(studio(mirror(dn,p)),vec3(1.6))*(.30+.5*k); c=over(vec4(dc,1.)*.94*cut(h),c); } }
  if(cov>.001){ vec4 a=mat(A,p,n,cov,uWas,true),b=mat(B,p,n,cov,age,false); c=over(mix(a,b,isB),c); if(B==2||A==2)c.rgb+=vec3(.80,.90,1.)*exp(-fr*fr/7.)*.55*cov; } // a line of fresh frost rides the front
  // the bird
  float lift=uBird.w; { vec2 q=toBird(vP-vec2(0.,-4.-lift*.75),uBird.xy,uBird.z); float bl,bo,sh=0.; float r=(1.5+5.5*sat(lift/30.))/uBird.z; for(int i=0;i<7;i++){ float a=float(i)*2.4; vec2 o=i==0?vec2(0.):vec2(cos(a),sin(a))*r*sqrt(float(i)/6.); wingOr(q+o,bl,bo); sh+=bl; } sh/=7.; c=over(vec4(vec3(.028,.020,.016),1.)*smoothstep(.02,.85,sh)*(.34-.22*sat(lift/30.)),c); }
  { vec2 at=uBird.xy; vec2 q=toBird(vP,at,uBird.z); float bl,bo,b2,x; float w=wingOr(q,bl,bo); if(w>.001){ vec2 z=vec2(.9,0.); float gx=wingOr(q+z.xy,b2,x)*0.+b2; wingOr(q-z.xy,b2,x); gx-=b2; wingOr(q+z.yx,b2,x); float gy=b2; wingOr(q-z.yx,b2,x); gy-=b2; vec3 bn=normalize(vec3(-vec2(gx*sign(uWing.y),gy)*2.4,1.)); float wg=1.-bo; bn=normalize(bn+vec3(0.,-uWing.x*.55*wg,0.)); vec3 r=mirror(bn,p); float li=.62+.55*dot(bn,normalize(vec3(-.3,.7,.6))); vec3 m=vec3(1.,.30,.012)*li*1.12+studio(r)*(.05+.6*pow(1.-bn.z,2.5)); c=over(vec4(m,1.)*w,c); } }
  put(c); }`;

// ------------------------------------------------------------------ small passes
export const BLIT = `#version 300 es
precision highp float; in vec2 vT; uniform sampler2D uT; out vec4 o; void main(){ o=texture(uT,vT); }`;
// soft rime that thickens between the ferns
export const RIME = `#version 300 es
precision highp float; in vec2 vT; uniform sampler2D uOld,uFern; uniform vec4 uK; uniform vec2 uGone; uniform float uAll; out vec4 o; // dt, width, height, pace | thawed from, direction
void main(){ vec2 e=1./uK.yz; vec4 a=texture(uOld,vT); float f=0.,b=0.; for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){ vec2 q=vec2(i,j)*e; f+=texture(uFern,vT+q*1.2).a; b+=texture(uOld,vT+q*1.6).g; } f/=9.; b/=9.; float g=a.g; g+=(max(b,f*1.35)*1.04+.02*step(.02,b)-g)*(1.-exp(-uK.x*uK.w)); g+=uAll*uK.x*(.35+g); g=clamp(g,0.,1.); float x=(vT.x-.5)*640.; if(uGone.y!=0.){ float t=smoothstep(-16.,4.,(x-uGone.x)*uGone.y); g*=1.-t; } o=vec4(f,g,0.,1.); }`;
// gold in the letters: let in where the blob passes, creeps along the stroke while it is hot, cools
export const SEEP = `#version 300 es
precision highp float; in vec2 vT; uniform sampler2D uOld,uFluid,uAsk; uniform vec4 uK; out vec4 o; // dt, drained from x, reheat, _
void main(){ vec2 e=vec2(1./640.,1./104.); vec2 a=texture(uOld,vT).rg; vec2 p=(vT-.5)*vec2(640,104); float m=step(.35,texture(uAsk,p/vec2(640,112)+.5).r); vec2 s=vec2(0.); float w=0.; for(int i=0;i<4;i++){ vec2 d=vec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0); vec2 q=vT+d*e; float k=step(.35,texture(uAsk,((q-.5)*vec2(640,104))/vec2(640,112)+.5).r); s+=texture(uOld,q).rg*k; w+=k; } if(w>0.)s/=w; float f=texture(uFluid,vT).r, on=smoothstep(.45,.8,f); float F=a.r,T=a.g; F+=on*uK.x*16.; F+=(max(s.r,F)-F)*.42*smoothstep(.25,.7,max(T,s.g)); T=max(T,on); T+=(s.g-T)*.22; T*=exp(-uK.x*.95); T=max(T,uK.z*F); if(p.x>uK.y){ F-=uK.x*9.*smoothstep(0.,26.,p.x-uK.y); } o=vec4(clamp(F,0.,1.)*m,clamp(T,0.,1.)*m,0.,1.); }`;
export const DROP_V = `#version 300 es
in vec3 aP; uniform vec2 uS; out float vA; void main(){ gl_Position=vec4(aP.xy/vec2(320.,52.),0.,1.); gl_PointSize=uS.x; vA=aP.z*uS.y; }`;
export const DROP_F = `#version 300 es
precision highp float; in float vA; out vec4 o; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=dot(q,q); if(r>1.)discard; float k=1.-r, t=max(0.,1.-r*3.2); o=vec4(vA*t*t*t,vA*k*k*.135,0.,1.); }`;
export const SHARD_V = `#version 300 es
in vec3 aP; in vec4 aE; uniform vec4 uAt; uniform mat3 uR; uniform vec2 uC; uniform vec4 uView; uniform float uK; out vec2 vQ; out float vE; out vec3 vN; flat out float vS; // aE: which way the face looks, distance to the rim
void main(){ vec3 q=uR*vec3(aP.xy-uC,aP.z)*uK; float z=uAt.z+q.z; float s=900./(900.-min(z,700.)); vec2 w=uAt.xy+q.xy*s; vQ=aP.xy; vE=aE.w; vN=uR*aE.xyz; vS=abs(aE.z)<.5?1.:0.; gl_Position=vN.z*900.-dot(vN,q)>0.?vec4(w*uView.xy+uView.zw,0.,1.):vec4(2.,2.,2.,1.); }`;
export const SHARD_F = SHARED.replace('in vec2 vP;', 'in vec2 vQ; in float vE; in vec3 vN; flat in float vS;') + `
uniform sampler2D uIce,uWhole; uniform vec4 uBox; uniform float uShadow,uA,uEdge,uFree; void main(){ vec2 uv=(vQ-uBox.xy)/uBox.zw; vec4 c=texture(uIce,uv); if(c.a<.004)discard; if(uShadow>0.){ o=vec4(vec3(.16,.13,.12),1.)*uShadow; return; } vec3 L=normalize(vec3(-.35,.72,.60));
  if(vS>.5){ vec3 n=vN; vec3 k=mix(vec3(.40,.62,.78),c.rgb/max(c.a,.01),.22)*max(.62,.55+.55*dot(n,L))+pow(studio(reflect(vec3(0,0,-1),n)),vec3(3.))*.75+vec3(.30,.34,.36)*smoothstep(.75,1.,vE)+.10*(noise(vec2(vQ.x+vQ.y,vE*3.)*.6)-.5); o=vec4(clamp(k,0.,1.),1.)*.93*uFree*smoothstep(.0,.34,c.a)*uA; return; }
  float a=max(c.a*.82,.30); vec3 n=vN; vec3 s=studio(reflect(vec3(0,0,-1),n)); vec3 k=c.rgb/max(c.a,.01); k=mix(vec3(.56,.72,.84),k,smoothstep(.25,.85,c.a)); k+=pow(s,vec3(6.))*.55*uFree; vec4 w=texture(uWhole,uv); k=mix(w.rgb/max(w.a,.01),k,uFree); a=mix(1.,a,uFree); vec3 s0=studio(vec3(0.,0.,1.)); float edge=smoothstep(mix(1.15,2.2,uFree),.25,vE)*uEdge; k=k*clamp(1.+.55*(s.g-s0.g),.55,1.4)+(pow(s,vec3(.6))-pow(s0,vec3(.6)))*.16+edge*vec3(.26,.31,.34); o=mix(w+vec4(edge*vec3(.26,.31,.34),0.)*w.a,vec4(clamp(k,0.,1.),1.)*mix(a,1.,edge*.7),uFree)*max(smoothstep(.0,.34,c.a),step(box(vQ,vec2(319.,55.),26.),0.)*(1.-uFree))*uA; o.rgb=min(o.rgb,vec3(o.a)); }`;
// small loose things: cold mist, ice dust, flakes of foil, sparks
export const BIT_V = `#version 300 es
in vec4 aP; in vec4 aE; uniform vec4 uView; uniform float uS; out float vA; flat out vec4 vK; void main(){ gl_Position=vec4(aP.x*uView.x+uView.z,-aP.y*uView.y+uView.w,0.,1.); gl_PointSize=aP.z*uS; vA=aP.w; vK=aE; }`;
export const BIT_F = SHARED.replace('in vec2 vP;', 'in float vA; flat in vec4 vK;') + `
void main(){ vec2 q=gl_PointCoord*2.-1.; q.y=-q.y; int k=int(vK.x+.5); if(k==0){ float r=length(q); float m=fbm(q*1.7+vK.z*31.+vec2(0.,vK.y*.35)); float a=sat(1.-r); a=a*a*(3.-2.*a)*smoothstep(.22,.72,m+.18*(1.-r))*vA; o=vec4(mix(vec3(.85,.915,.96),vec3(.97,.94,.90),vK.w),1.)*a; return; }
  float c=cos(vK.y),s=sin(vK.y); q=vec2(c*q.x+s*q.y,-s*q.x+c*q.y); float turn=cos(vK.y*2.3+vK.z*20.);
  if(k==1){ float e=max(abs(q.x)*1.1+abs(q.y)*.6,abs(q.y))-.72; float a=smoothstep(.12,-.12,e)*vA; float f=.62+.38*abs(turn)+.35*step(.93,abs(turn)); o=vec4(min(vec3(.80,.91,.98)*f,1.),1.)*a; return; }
  if(k==2){ q.y+=.35*sin(q.x*2.6+vK.z*9.); float e=max(abs(q.x)-.86,abs(q.y)/max(abs(turn),.16)-.42); float a=smoothstep(.10,-.10,e)*vA; float f=.34+.62*pow(abs(turn),1.5)-.10*q.y; o=vec4(vec3(f,f*1.005,f*1.02),1.)*a; return; }
  if(k==4){ vec2 w=gl_PointCoord*2.-1.; w.y=-w.y; float r=length(w); if(r>1.)discard; float z=sqrt(1.-r*r); float e=pow(1.-z,1.6); float hi=smoothstep(.34,.12,length(w-vec2(-.34,.42))); float lo=smoothstep(.9,.2,length(w-vec2(.22,-.42))); vec3 m=mix(vec3(.62,.74,.82),vec3(.18,.30,.40),e)+lo*.30+hi*.7; float a=(.30+.62*e+hi*.8)*smoothstep(1.,.86,r)*vA; o=vec4(min(m,1.),1.)*sat(a); return; }
  float r=length(q); float a=smoothstep(1.,.2,r)*vA; o=vec4(film(molten(vK.w)*1.3),1.)*a; }`;

// ------------------------------------------------------------------ the ticket, torn free: it flies to the middle, turns over once, and lands
export const SLIP = SHARED + `
uniform sampler2D uTicket,uFoil; uniform vec4 uS,uS2,uS3,uS4,uS5,uS6,uS7; uniform sampler2D uScene; // centre, scale, spin | height, flutter, sheen, turn | bow, veil | tilt toward you
const float TL=184.,TX=14.,EYE=1500.;

// Fam 3.0 holographic foil: gold to pink to blue, it follows the tilt
vec3 holo(float x){ x=fract(x)*3.; const vec3 G=vec3(1.,.80,.16),K=vec3(1.,.26,.50),B=vec3(.36,.56,1.);
  return x<1.?mix(G,K,smoothstep(0.,1.,x)):x<2.?mix(K,B,smoothstep(1.,2.,x)):mix(B,G,smoothstep(2.,3.,x)); }

// the sunrise: shafts of orange and gold light turn slowly behind the ticket, like an unlock in a game
vec2 rot2(vec2 v,float a){ float c=cos(a),s=sin(a); return vec2(c*v.x-s*v.y,s*v.x+c*v.y); }
vec3 sunrise(vec2 p,out float I){ vec2 d=p-uS.xy; float r=length(d)/(uS.z*92.); vec2 u=d/max(length(d),1e-3); float T=uS7.y, A=uS7.x;
  float fine=pow(noise(rot2(u,T*.21)*9.5),6.)*3.2;            // thin bright shafts, turning one way
  float wide=pow(noise(rot2(u,-T*.12)*2.7+7.),2.6)*1.5;        // broad soft beams, turning the other way
  float mid=pow(noise(rot2(u,T*.07)*5.3+3.),4.)*1.9;
  float breathe=.86+.14*sin(T*1.25);
  float reach=.25+3.4*A; float along=smoothstep(reach,reach*.35,r)*smoothstep(.04,.40,r);
  float core=exp(-r*r*2.4)*.75, flash=exp(-T*3.)*step(0.,T)*.7;
  I=((fine+wide+mid)*breathe*along*exp(-r*.42)+core+flash*exp(-r*1.))*A;
  vec3 col=mix(vec3(1.,.95,.82),vec3(1.,.72,.24),sat(r*1.2));
  col=mix(col,vec3(1.,.42,.06),sat(r*.6-.2));
  return col; }
float rag(float y){ return 1.4*noise(vec2(y*.42,3.))+.8*noise(vec2(y*1.6,7.))+.45*noise(vec2(y*4.8,1.)); } // where the paper gave
float slipD(vec2 t){ float teeth=abs(fract(t.y/5.75)-.5)*5.; return max(abs(t.y)-46.,max(t.x-TL+teeth,TX+rag(t.y)-t.x)); }
mat3 sheetM(){ float a=uS4.x,b=uS3.z+uS4.y,r=uS.w; float ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b),cr=cos(r),sr=sin(r);
  mat3 X=mat3(1.,0.,0., 0.,ca,sa, 0.,-sa,ca), Y=mat3(cb,0.,-sb, 0.,1.,0., sb,0.,cb), Z=mat3(cr,sr,0., -sr,cr,0., 0.,0.,1.); return Z*Y*X; }
// where a ray meets the sheet, in the ticket's own units
vec2 hit(vec3 o,vec3 d,mat3 M,vec3 C,out float z){ vec3 N=M[2]; float dn=dot(d,N); float t=abs(dn)>1e-4?dot(C-o,N)/dn:-1.; if(t<0.)t=1e6; vec3 X=o+d*t; vec3 l=transpose(M)*(X-C)/uS.z; z=X.z; vec2 q=l.xy; q.y+=uS3.x*pow(sat((q.x+85.)/170.),2.)*7.; return q+vec2((TX+TL)*.5,0.); }
void main(){ vec2 p=vP; vec4 c=vec4(0.); mat3 M=sheetM(); vec3 N=M[2]; vec3 C=vec3(uS.xy,0.); vec3 L=normalize(vec3(-.35-uLight.x,.72+uLight.y,.60));
  { float z; vec2 ts=hit(vec3(p,-uS2.x),L,M,C,z); float ds=slipD(ts)*uS.z; float bl=3.+uS2.x*.55; c=vec4(vec3(.10,.05,.01),1.)*(.34-.0016*uS2.x)*smoothstep(bl,-bl,ds); } // the shadow it throws on the page below
  vec3 eye=vec3(0.,0.,EYE); float z; vec2 t=hit(eye,normalize(vec3(p,0.)-eye),M,C,z); float d=slipD(t); float fw=max(fwidth(d),1e-3); float al=sat(.5-d/fw);
  float te=t.x-(TX+rag(t.y)); float fuzz=smoothstep(1.2,0.,-te)*step(.62,noise(vec2(t.y*11.,0.)))*step(abs(t.y),45.)*step(-1.2,te); al=max(al,fuzz*.85*step(d,1.2+fw)); // fibres stand off the torn edge
  if(al>0.){ bool back=dot(N,normalize(eye-vec3(p,0.)))<0.; float ph=t.x*.05-uTime*13.; float cx=(t.x-(TX+TL)*.5)/((TL-TX)*.5); vec3 n=normalize(N+M*vec3(.45*uS2.y*cos(ph)+.30*cx*abs(cx),.04*uS3.x-.12*(t.y/46.),0.)); /* the sheet is gently curved, so light rolls across it */ if(back)n=-n;
    float li=.66+.40*dot(n,L); float fib=noise(t*vec2(1.1,.35))*.5+noise(t*2.4)*.5; vec3 pc=vec3(.86,.845,.81)*li*(.95+.07*fib);
    vec3 sp=studio(mirror(n,p*.35));
    if(!back){ vec2 tu=vec2(t.x/TL,(t.y+46.)/92.); vec4 a=texture(uTicket,tu); pc*=1.-.93*a.r*(.90+.10*hash(floor(t*3.)));
      vec2 zq=t-vec2(97.,-9.); const vec2 Z=vec2(75.,25.); float dz=box(zq,Z,4.); if(dz<1.){ float cz=smoothstep(.5,-.5,dz); pc=mix(pc,pc*vec3(.97,.955,.92),cz);
        // the 25 is stamped in orange foil: it holds its colour and catches the light as the ticket turns
        float gr=noise(t*6.)*.5+noise(t*13.)*.5; vec2 ex=vec2(.5/TL,0.),ey=vec2(0.,.5/92.); float hx=texture(uTicket,tu+ex).b-texture(uTicket,tu-ex).b, hy=texture(uTicket,tu+ey).b-texture(uTicket,tu-ey).b;
        vec3 nb=normalize(n+M*vec3(-hx,-hy,0.)*1.9); // the letters are pressed up out of the paper
        float ph=dot(t,vec2(.006,.011))+1.7*(uS4.y-uS4.x)+.35*dot(nb.xy,vec2(1.,.6))+.10*sin(uTime*.7)+uS2.z*.6;
        float spec=pow(sat(dot(nb,normalize(L+vec3(0.,0.,1.)))),26.); float gr2=.5+.5*sin(dot(t,vec2(2.6,1.3))*3.1+ph*26.);
        vec3 ink=vec3(.018,.017,.016)*(.80+.30*li)+vec3(1.)*spec*.16; // plain black print, a little gloss
        float bx=(t.x-TX)/(TL-TX)+.30*(t.y/46.);
        float on=sat(length(uS4.xy)*6.+uS4.z*2.5), band=exp(-pow((bx-(.5+2.8*(uS4.y-.6*uS4.x)))/.17,2.))*on+exp(-pow((bx-uS2.z)/.15,2.))*step(-.7,uS2.z); // the shine only lives where the light catches it: when you turn it, and once as it lands
        vec3 foil=mix(ink,holo(ph+bx*.9)*(.80+.45*spec)+vec3(1.)*spec*.55,sat(band));
        pc=mix(pc,foil,sat(a.b*1.45)*cz); float f=texture(uFoil,(zq+Z)/(2.*Z)).a; vec3 fo=sp*vec3(.70,.71,.73)*.80+vec3(.15,.152,.158); pc=mix(pc,fo,smoothstep(.25,.7,f)*cz); }
      float sh=(t.x+t.y*.55)/TL-uS2.z; pc+=vec3(1.,.97,.92)*exp(-sh*sh*40.)*.16*(1.-.6*a.b); } // one slow pass of light when it lands
    else pc*=1.-.07*texture(uTicket,vec2(t.x/TL,(t.y+46.)/92.)).r; // the print shows faintly through the back
    if(te<2.4){ float fb=smoothstep(2.4,0.,te)*(.55+.45*noise(vec2(t.y*7.,te*3.))); pc=mix(pc,vec3(.97,.965,.94)*(li+.06),fb*.8); } // torn paper is whiter inside
    pc+=sp*.035+vec3(1.)*pow(sat(dot(n,normalize(L+vec3(0.,0.,1.)))),40.)*.06; // thermal paper has a faint gloss
    c=over(vec4(pc,1.)*al,c); }
  put(c); vec4 sc=texture(uScene,gl_FragCoord.xy/(uS6.xy*uS6.z)); vec3 bg=(sc.rgb+vec3(.973,.973,.969)*(1.-sc.a)); float vg=sat(length((gl_FragCoord.xy/(uS6.xy*uS6.z)-.5)*vec2(1.6,1.))); bg=mix(bg,bg*vec3(.98,.80,.60)*(1.-.30*vg*vg)+vec3(.04,.012,0.),uS3.y); // the room behind goes soft and takes on the warm light
  float I; vec3 sl=sunrise(p,I); bg=1.-(1.-bg)*exp(-sl*I*1.25); /* light adds like film, so gold stays gold and never turns lemon */ o+=vec4(bg,1.)*uS3.y*(1.-o.a); }`; // a veil of the page itself behind it, so the ticket has the stage

// ------------------------------------------------------------------ confetti: two-sided paper, foil and streamers, each a strip that can twist, in 3D
export const CONF_V = `#version 300 es
layout(location=0) in vec4 aP; layout(location=1) in vec4 aR; layout(location=2) in vec4 aE; uniform vec4 uView; out vec3 vN; out vec2 vU; out vec2 vW; flat out float vK;
mat3 rot(vec3 a){ vec3 c=cos(a),s=sin(a); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
void main(){ int i=gl_VertexID; float u=float(i>>1)/15.,v=float(i&1); float th=(u-.5)*aE.z*6.2832;
  vec3 lp=vec3((u-.5)*aE.x,(v-.5)*aE.y*cos(th),(v-.5)*aE.y*sin(th)); lp.z+=sin(u*3.1416)*aE.w; vec3 ln=normalize(vec3(-cos(u*3.1416)*3.1416/aE.x*aE.w*0.,-sin(th),cos(th)));
  mat3 R=rot(aR.xyz); vec3 w=R*lp*aP.w+aP.xyz; vN=R*ln; vU=vec2(u,v); vW=w.xy; vK=aR.w; gl_Position=vec4(w.x*uView.x+uView.z,w.y*uView.y+uView.w,0.,1.); }`;
export const CONF_F = SHARED.replace('in vec2 vP;', 'in vec3 vN; in vec2 vU; in vec2 vW; flat in float vK;') + `
void main(){ int kind=int(mod(vK,4.)+.5),col=int(vK/4.); vec2 q=vU*2.-1.; if(kind==1&&dot(q,q)>1.)discard;
  float ex=fwidth(vU.x)*1.2,ey=fwidth(vU.y)*1.2; float a=kind==1?smoothstep(1.,1.-max(ex,ey)*2.,length(q)):smoothstep(0.,ex,min(vU.x,1.-vU.x))*smoothstep(0.,ey,min(vU.y,1.-vU.y));
  vec3 n=normalize(vN); bool face=n.z>=0.; if(!face)n=-n; vec3 L=normalize(vec3(-.35-uLight.x,.72+uLight.y,.60)); float wr=noise(vW*1.7+vK)*.5+noise(vW*4.1)*.5; n=normalize(n+vec3((wr-.5)*.25,0.,0.));
  vec3 base; bool metal=false; if(col==0)base=vec3(1.,.215,.008); else if(col==1)base=vec3(.014,.013,.012); else if(col==2)base=vec3(.82,.81,.78); else if(col==3){ base=vec3(.90,.91,.93); metal=true; } else { base=vec3(1.,.68,.28); metal=true; }
  vec3 c; if(metal){ vec3 r=mirror(n,vW*3.); c=studio(r)*base*1.15+base*.05+vec3(1.,.96,.9)*pow(sat(dot(n,normalize(L+vec3(0.,0.,1.)))),60.)*1.6; }
  else { float dif=.42+.62*abs(dot(n,L)); c=base*dif*(face?1.:.86)+studio(mirror(n,vW))*.05+vec3(1.)*pow(sat(dot(n,normalize(L+vec3(0.,0.,1.)))),24.)*.10; }
  put(vec4(c,1.)*a); }`;

export const BLUR = `#version 300 es
precision highp float; uniform sampler2D uT; uniform vec2 uD; in vec2 vT; out vec4 o;
void main(){ const float w[5]=float[](.227,.194,.121,.054,.016); vec4 s=texture(uT,vT)*w[0]; for(int i=1;i<5;i++){ s+=(texture(uT,vT+uD*float(i))+texture(uT,vT-uD*float(i)))*w[i]; } o=s; }`;
