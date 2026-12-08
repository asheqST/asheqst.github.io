var e=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},t=(e,t,n,r,i,a,o,s,c)=>Math.exp(-(((e-r)/o)**2+((t-i)/s)**2+((n-a)/c)**2)),n=(t,n,r)=>{let i;return i=r>.45?-.6-Math.min(.08,Math.max(0,Math.abs(t)-.3)*.4):r>.12?-.14-(r-.12)/.33*.46:r>-.3?-.14:-.14+e(-.3,-.62,r)*.62,e(0,.1,i-n)};function r(r){let i=r.v.map(e=>e/1e3),a=i.length/3,o=[],s=[],c=Array(a).fill(0),l=[],u=(e,t,n,r,o,s,c,l=[1,-1])=>{for(let u of e===0?[1]:l)for(let l=0;l<a;l++){let a=Math.hypot(i[l*3]-u*e,i[l*3+1]-t,i[l*3+2]-n);if(a>=r)continue;let d=(1-a/r)**2;i[l*3]+=u*o*d,i[l*3+1]+=s*d,i[l*3+2]+=c*d}};u(.5,.74,.12,.34,.035,.03,0),u(0,.93,.78,.26,0,.03,.035),u(.25,-.17,.8,.22,0,0,.022),u(0,.08,.86,.16,0,0,.03),u(0,.3,.98,.16,0,0,.02),u(.36,.3,.72,.26,.012,0,.012),u(0,.6,.9,.2,0,0,-.03),u(0,.68,.9,.12,0,0,-.02),u(.3,1.2,-.2,.4,.035,0,0),u(.21,.6,.8,.12,0,-.006,0,[1]);let d=(e,t,n)=>{let r=Math.abs(e);return n>.7&&t>.44&&t<.57&&r<.26||n>.5&&t>.74&&t<1.02&&r<.27-(t-.74)*.25||n>.8&&t>.68&&t<=.74&&r<.07?3:t>1.4?6:t>1&&n<.5?4:0};for(let e=0;e<r.t.length;e+=3){let[t,n,a]=[r.t[e],r.t[e+1],r.t[e+2]];o.push(t,n,a),s.push(e<r.body?d((i[t*3]+i[n*3]+i[a*3])/3,(i[t*3+1]+i[n*3+1]+i[a*3+1])/3,(i[t*3+2]+i[n*3+2]+i[a*3+2])/3):7)}let f=e=>{let t=new Float32Array(i.length);for(let n=0;n<e.length;n+=3){let[r,a,o]=[e[n]*3,e[n+1]*3,e[n+2]*3],s=i[a]-i[r],c=i[a+1]-i[r+1],l=i[a+2]-i[r+2],u=i[o]-i[r],d=i[o+1]-i[r+1],f=i[o+2]-i[r+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[r,a,o])t[e]+=p,t[e+1]+=m,t[e+2]+=h}for(let e=0;e<t.length;e+=3){let n=Math.hypot(t[e],t[e+1],t[e+2])||1;t[e]/=n,t[e+1]/=n,t[e+2]/=n}return t},p=f(o),m=0;for(let e=0;e<a;e++)i[e*3+2]>i[m*3+2]&&(m=e);if(p[m*3+2]<0){for(let e=0;e<o.length;e+=3)[o[e+1],o[e+2]]=[o[e+2],o[e+1]];p=f(o)}let h=new Map,g=(t,r,a,o,s,l,u)=>{let d=h.get(u);if(d!==void 0)return d;let f=n(t,r,a),p=e(.25,.95,-r),m=Math.max(0,Math.min(1,a/.7)),g=t*.82+a*.57,_=.5+.5*Math.sin(g*15+Math.sin((a*.82-t*.57)*6)*1.6),v=f*(.06+p*(.12+m*.17+Math.max(0,t)*.09)+_*(.02+p*.08)),y=o*.85+.2*p,b=s*.85-.5*p,x=l*.85+.3*m*p,S=Math.hypot(y,b,x)||1,C=i.length/3;return i.push(t+y/S*v,r+b/S*v,a+x/S*v),c.push(f*Math.min(1,v/.2)),h.set(u,C),C};for(let e=0;e<r.body;e+=3){let t=[o[e],o[e+1],o[e+2]];if(!t.some(e=>n(i[e*3],i[e*3+1],i[e*3+2])>.02))continue;let r=t.map(e=>g(i[e*3],i[e*3+1],i[e*3+2],p[e*3],p[e*3+1],p[e*3+2],e)),c=[0,1,2].map(e=>{let n=t[e],r=t[(e+1)%3],o=e=>(i[n*3+e]+i[r*3+e])/2,s=e=>p[n*3+e]+p[r*3+e],c=Math.hypot(s(0),s(1),s(2))||1;return g(o(0),o(1),o(2),s(0)/c,s(1)/c,s(2)/c,a+(n<r?n*8192+r:r*8192+n))});for(let[e,t,n]of[[r[0],c[0],c[2]],[c[0],r[1],c[1]],[c[2],c[1],r[2]],[c[0],c[1],c[2]]])o.push(e,t,n),s.push(1)}let _=(e,t,n,r,a,l)=>{let u=(t[1]-e[1])*(r[2]-e[2])-(t[2]-e[2])*(r[1]-e[1]),d=(t[2]-e[2])*(r[0]-e[0])-(t[0]-e[0])*(r[2]-e[2]),f=(t[0]-e[0])*(r[1]-e[1])-(t[1]-e[1])*(r[0]-e[0]),p=i.length/3;for(let a of u*l[0]+d*l[1]+f*l[2]<0?[e,r,n,t]:[e,t,n,r])i.push(a[0],a[1],a[2]),c.push(0);o.push(p,p+1,p+2,p,p+2,p+3),s.push(a,a)},v=(e,t,n,r,i)=>{let a=r=>{let i=e[r],a=t(r),o=n(r);return[[i[0]+a[0]+o[0],i[1]+a[1]+o[1],i[2]+a[2]+o[2]],[i[0]+a[0]-o[0],i[1]+a[1]-o[1],i[2]+a[2]-o[2]],[i[0]-a[0]-o[0],i[1]-a[1]-o[1],i[2]-a[2]-o[2]],[i[0]-a[0]+o[0],i[1]-a[1]+o[1],i[2]-a[2]+o[2]]]},o=e.length;for(let e=0;e<(i?o:o-1);e++){let i=a(e),s=a((e+1)%o),c=t(e),l=n(e),u=[[0,1,c],[1,2,[-l[0],-l[1],-l[2]]],[2,3,[-c[0],-c[1],-c[2]]],[3,0,l]];for(let[e,t,n]of u)_(i[e],i[t],s[t],s[e],r,n)}},y=Math.abs(r.eyes[0][0]),b=r.eyes[0][1];{let e=y+.03,t=b+.025,n=.205,r=.14,a=e=>.955-.42*Math.max(0,Math.abs(e)-.12)**2,o=[[-.95,-.92],[-.3,-1],[.6,-1.04],[1.1,-1.08],[1.13,-.78],[1.02,-.1],[.9,.5],[.66,.88],[.25,1.02],[-.25,1],[-.62,.82],[-.86,.45],[-.95,-.15]];for(let s of[1,-1]){let u=o.map(([i,o])=>{let c=s*(e+i*n);return[c,t+o*r,a(c)]});v(u,e=>{let[t,n]=o[e],r=Math.hypot(t,n),i=n<-.7?.046:n>.4?.026:.031;return[s*t*i/r,n*i/r,0]},()=>[0,0,.03],2,!0);let d=[s*e,t,a(s*e)-.005];for(let e=0;e<u.length;e++){let t=u[e],n=u[(e+1)%u.length],r=i.length/3;i.push(d[0],d[1],d[2],t[0],t[1],t[2]-.005,n[0],n[1],n[2]-.005),c.push(0,0,0),l.push(r,r+1,r+2)}v([[s*(e+n*1.12),t-r*.9,a(e+n)-.01],[s*.69,t-.1,.3],[s*.715,t-.07,-.12],[s*.7,t+.08,-.26]],e=>[0,e===0?.04:e===1?.036:.026,0],e=>e===0?[0,0,.014]:[s*.013,0,0],2,!1)}v([-1,-.5,0,.5,1].map(i=>[i*(e-n*.95+.004),t-r*.72+(1-i*i)*.012,a(0)+(1-i*i)*.006]),()=>[0,.034,0],()=>[0,0,.024],2,!1)}{let e=[];for(let t=0;t<=36;t++){let n=.62+t/36*(Math.PI*2-1.24),r=.5-.5*Math.cos(n),a=[];for(let e=0;e<=4;e++){let t=e/4,o=.52+t*.2+(1-r)*.05,s=1.3-r*.26;a.push(i.length/3),i.push(Math.sin(n)*o*1.06,s+t*(1.5+r*.14-s),-.26+Math.cos(n)*o*.94),c.push(0)}e.push(a)}let t=o.length;for(let t=0;t<36;t++)for(let n=0;n<4;n++)o.push(e[t][n],e[t+1][n],e[t][n+1],e[t+1][n],e[t+1][n+1],e[t][n+1]),s.push(5,5);let[n,r,a]=[o[t]*3,o[t+1]*3,o[t+2]*3],l=(i[r+1]-i[n+1])*(i[a+2]-i[n+2])-(i[r+2]-i[n+2])*(i[a+1]-i[n+1]),u=(i[r]-i[n])*(i[a+1]-i[n+1])-(i[r+1]-i[n+1])*(i[a]-i[n]);if(l*i[n]+u*(i[n+2]+.26)<0)for(let e=t;e<o.length;e+=3)[o[e+1],o[e+2]]=[o[e+2],o[e+1]]}let x=i.length/3,S=f(o.concat(l)),C=new Float32Array(x).fill(1);{let t=new Float32Array(x),n=new Float32Array(x),r=(e,r)=>{let a=i[r*3]-i[e*3],o=i[r*3+1]-i[e*3+1],s=i[r*3+2]-i[e*3+2],c=Math.hypot(a,o,s)||1;t[e]+=(S[e*3]*a+S[e*3+1]*o+S[e*3+2]*s)/c,n[e]++};for(let e=0;e<o.length;e+=3){let[t,n,i]=[o[e],o[e+1],o[e+2]];r(t,n),r(n,t),r(n,i),r(i,n),r(t,i),r(i,t)}for(let e=0;e<x;e++)C[e]=Math.max(.4,Math.min(1.06,1-(n[e]?t[e]/n[e]:0)*1.9));for(let e=0;e<2;e++){t.fill(0),n.fill(0);for(let e=0;e<o.length;e+=3)for(let[r,i]of[[o[e],o[e+1]],[o[e+1],o[e+2]],[o[e+2],o[e]]])t[r]+=C[i],t[i]+=C[r],n[r]++,n[i]++;for(let e=0;e<x;e++)n[e]&&(C[e]=C[e]*.5+t[e]/n[e]*.5)}for(let t=0;t<a;t++){let n=i[t*3+1];n>.95&&i[t*3+2]>-.25&&(C[t]*=1-.5*e(.95,1.08,n)*(1-e(1.25,1.6,n)))}}let w=new Float32Array(x*12),[T,E,D,O]=[y,b,r.eyes[0][2],r.eyes[0][3]];for(let n=0;n<a;n++){let r=i[n*3],a=i[n*3+1],o=i[n*3+2],s=e=>a<E+.02?t(r,a,o,e*T,E-.05,D+.1,.14,.055,.14):0,c=a-.63;w.set([t(r,a,o,.27,-.2,.8,.2,.09,.25),t(r,a,o,-.27,-.2,.8,.2,.09,.25),s(1),s(-1),t(r,a,o,.38,.32,.7,.2,.16,.25),t(r,a,o,-.38,.32,.7,.2,.16,.25),t(r,a,o,.23,.61,.76,.11,.09,.16),t(r,a,o,-.23,.61,.76,.11,.09,.16),a<.615?t(r,a,o,0,.57,.9,.2,.045,.2):0,a>=.615?t(r,a,o,0,.66,.88,.2,.05,.2):0,c>0&&o>.1?Math.min(1,c/.12)*(1-e(.95,1.12,a))*e(.1,.4,o):0,0],n*12)}let k=new Uint8Array(x);for(let e=0;e<a;e++)k[e]=d(i[e*3],i[e*3+1],i[e*3+2]);for(let e=0;e<o.length;e+=3){let t=s[e/3];if(t!==0&&t!==3&&t!==4&&t!==6)for(let n of[o[e],o[e+1],o[e+2]])k[n]=t,t===7&&(w[n*12+4]=(i[n*3]-Math.sign(i[n*3])*T)/O,w[n*12+5]=(i[n*3+1]-E)/O)}for(let e of l)k[e]=2;for(let e=0;e<x;e++)w[e*12+11]=C[e];return{P:i,N:S,W:w,tris:o,regs:s,lens:l,vreg:k,tip:c,count:x,eyeZ:D,lensX:y+.03,lensY:b+.025}}var i={browL:0,browR:0,knit:0,lid:.97,gazeX:0,gazeY:0,cheek:0,cornerL:.06,cornerR:.03,open:0,press:0,jaw:0,yaw:-.3,pitch:0,roll:0,wave:0,spark:0},a={dormant:{lid:.1},awakening:{lid:.35,pitch:.05,gazeY:.2,spark:.5},greeting:{browL:.4,browR:.3,cheek:.45,cornerL:.6,cornerR:.46,pitch:-.06,yaw:-.1,lid:.9},idle:{},listening:{browL:.16,browR:.22,pitch:-.08,yaw:-.08,lid:.96},thinking:{browL:.3,browR:-.1,knit:.35,gazeX:-.45,gazeY:-.5,press:.5,yaw:-.38,pitch:.04,wave:.6,spark:1},explaining:{browL:.14,browR:.08,cornerL:.2,cornerR:.14,cheek:.12,yaw:-.12,pitch:-.03},curious:{browL:.5,browR:.08,roll:.07,lid:.96,pitch:-.03,yaw:-.16},amused:{cheek:.6,cornerL:.75,cornerR:.45,browL:.16,browR:.1,lid:.76,roll:.03},acknowledging:{pitch:-.13,cornerL:.24,cornerR:.16,lid:.74,cheek:.12,yaw:-.12},uncertain:{browL:.34,browR:.24,knit:.75,press:.6,roll:-.06,gazeX:.3,gazeY:.3,cornerL:-.12,cornerR:-.08},farewell:{cheek:.34,cornerL:.42,cornerR:.34,pitch:-.1,lid:.7,yaw:-.12},dissolving:{lid:.3}},o={neutral:`idle`,greeting:`greeting`,curious:`curious`,thinking:`thinking`,acknowledging:`acknowledging`,explaining:`explaining`,amused:`amused`,uncertain:`uncertain`,farewell:`farewell`};function s(s){let c=s.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!0});if(!c)return!1;let l=innerWidth<760,u=navigator.hardwareConcurrency||4,d=l?9e3:u>=8&&innerWidth>=1200?24e3:15e3,f=matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=new URLSearchParams(location.search),m=p.get(`avatar`),h=p.has(`yaw`)?Number(p.get(`yaw`)):null,g=p.has(`act`)?Number(p.get(`act`)):null,_=!!m&&p.has(`solid`);p.has(`n`)&&(d=Number(p.get(`n`)));let v=Math.min(1,2600/d),y=(e,t)=>{let n=c.createShader(e);return c.shaderSource(n,t),c.compileShader(n),c.getShaderParameter(n,c.COMPILE_STATUS)||console.error(c.getShaderInfoLog(n)),n},b=c.createProgram();if(c.attachShader(b,y(c.VERTEX_SHADER,`#version 300 es
precision highp float;
uniform vec2 u_view;
uniform float u_time;
uniform float u_act;
uniform vec3 u_globe;
uniform vec3 u_head;
uniform vec2 u_spin;
uniform vec4 u_hover;
uniform vec3 u_rot;
uniform vec4 u_brow;
uniform vec4 u_face;
uniform vec4 u_mouth;
uniform vec3 u_gaze;
uniform vec4 u_vis;
uniform float u_mode;
uniform float u_lod;

layout(location=0) in vec3 a_corner;
layout(location=1) in vec3 a_ball;
layout(location=2) in vec3 a_pos;
layout(location=3) in vec3 a_nrm;
layout(location=4) in vec4 a_misc;
layout(location=5) in vec4 a_w0;
layout(location=6) in vec4 a_w1;
layout(location=7) in vec4 a_w2;
layout(location=8) in vec4 a_shape;
layout(location=9) in vec3 a_side;
out vec4 v_col;
out float v_dither;

const vec3 SHADOW = vec3(0.27), MID = vec3(0.573, 0.569, 0.557), LIT = vec3(0.816, 0.804, 0.78), HIGH = vec3(0.914, 0.898, 0.871), WARM = vec3(1.0, 0.5, 0.32);
const vec3 KEY = vec3(-0.46, -0.52, 0.72), FILL = vec3(0.78, 0.1, 0.62);
const vec3 PIVOT = vec3(0.0, 1.12, -0.3);

vec3 turnN(vec3 n, vec3 r) {
	float c = cos(r.x), s = sin(r.x);
	n = vec3(n.x * c + n.z * s, n.y, n.z * c - n.x * s);
	c = cos(r.y); s = sin(r.y);
	n = vec3(n.x, n.y * c - n.z * s, n.y * s + n.z * c);
	c = cos(r.z); s = sin(r.z);
	return vec3(n.x * c - n.y * s, n.x * s + n.y * c, n.z);
}
vec3 turn(vec3 p, vec3 r) { return turnN(p - PIVOT, r) + PIVOT; }
vec3 morph(vec3 p, vec4 w0, vec4 w1, vec4 w2) {
	p.y -= w0.x * u_brow.x * 0.05 + w0.y * u_brow.y * 0.05;
	p.x += (w0.y - w0.x) * u_brow.z * 0.022;
	p.y += (w0.x + w0.y) * u_brow.z * 0.014;
	float lid = w0.z * u_mouth.z + w0.w * u_mouth.w;
	p.y += lid * 0.1;
	p.z += lid * (1.0 - lid) * 0.03;
	p.y -= (w1.x + w1.y) * u_face.x * 0.028;
	p.z += (w1.x + w1.y) * u_face.x * 0.012;
	p.y -= w1.z * u_face.y * 0.04 + w1.w * u_face.z * 0.04;
	p.x += (w1.z * u_face.y - w1.w * u_face.z) * 0.014;
	p.z -= (w1.z * u_face.y + w1.w * u_face.z) * 0.01;
	p.y += w2.y * (u_mouth.x * 0.05 - u_face.w * 0.008) - w2.x * (u_mouth.x * 0.008 - u_face.w * 0.008);
	p.z -= (w2.x + w2.y) * u_face.w * 0.01;
	p.y += w2.z * (u_mouth.y * 0.05 + u_mouth.x * 0.014);
	return p;
}

void main() {
	float seed = a_misc.y, region = a_misc.z;
	bool eye = region > 6.5 && region < 7.5;
	bool field = region > 8.5;
	bool block = u_mode < 0.5;

	float start = a_shape.w + seed * 0.3;
	float p = block ? smoothstep(start, start + 0.45, u_act) : 1.0;
	float e = p * p * (3.0 - 2.0 * p);

	vec3 hp = morph(a_pos, a_w0, eye ? vec4(0.0) : a_w1, a_w2);
	vec3 hn = a_nrm;
	float loose = a_shape.z;
	float roll = (fract(seed * 37.7) - 0.5) * (0.16 + loose * 2.4);
	if (loose > 0.0) {
		float t = u_time;
		hp += vec3(sin(t * 0.5 + seed * 40.0), cos(t * 0.43 + seed * 23.0), sin(t * 0.37 + seed * 11.0)) * 0.03 * loose;
		hp += hn * pow(max(0.0, sin(t * 0.19 + seed * 50.0)), 12.0) * loose * 0.2;
		roll += sin(t * 0.3 + seed * 9.0) * loose * 0.6;
	}
	if (block) hp += hn * sin(hp.y * 5.0 + u_time * 2.6 + hp.x * 2.0) * 0.006 * u_brow.w;
	vec3 ref = abs(hn.y) > 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
	vec3 T = normalize(cross(ref, hn));
	vec3 B = cross(hn, T);
	float cr = cos(roll), sr = sin(roll);
	vec3 T2 = T * cr + B * sr;
	B = B * cr - T * sr;
	T = T2;
	vec3 offset = ((T * a_corner.x * a_shape.x + B * a_corner.y / a_shape.x) * a_misc.x + hn * (a_corner.z + 1.0) * a_shape.y) * u_lod;
	vec3 fn = normalize(T * a_side.x + B * a_side.y + hn * a_side.z);

	float follow = field ? 0.1 : 1.0 - 0.75 * smoothstep(0.95, 1.5, a_pos.y);
	vec3 rot = u_rot * vec3(follow, follow * follow, follow * follow);
	vec3 centre = turn(hp, rot);
	vec3 wp = turn(hp + offset, rot);
	fn = turnN(fn, rot);
	vec3 sn = turnN(hn, rot);
	float persp = 4.2 / (4.2 - centre.z);
	vec2 hs = u_head.xy + centre.xy * u_head.z * persp;
	vec2 onHead = (wp.xy * 4.2 / (4.2 - wp.z) - centre.xy * persp) * u_head.z;

	float ph = seed * 6.2832;
	float t = u_time;
	vec3 wander = vec3(sin(t * (0.21 + fract(seed * 7.1) * 0.3) + ph), sin(t * (0.17 + fract(seed * 3.7) * 0.26) + ph * 1.7), cos(t * (0.19 + fract(seed * 5.3) * 0.28) + ph * 2.3));
	vec3 ball = normalize(a_ball + wander * 0.075) * (1.0 + 0.03 * sin(t * 0.6 + a_ball.y * 3.0) + (fract(seed * 29.0) - 0.5) * 0.05);
	float h = u_hover.x;
	if (h > 0.001) {
		float which = floor(fract(seed * 11.3) * 3.0);
		float ang = fract(sin(seed * 913.7) * 43758.5) * 6.2832 + t * (0.35 + which * 0.12) * (which == 1.0 ? -1.0 : 1.0);
		vec3 o = vec3(cos(ang), sin(ang), 0.0) * (0.78 + which * 0.13 + (fract(seed * 41.0) - 0.5) * 0.08);
		float tl = 1.05 * which - 1.05;
		o = vec3(o.x, o.y * cos(1.1) , o.y * sin(1.1));
		o = vec3(o.x * cos(tl) + o.z * sin(tl), o.y, o.z * cos(tl) - o.x * sin(tl));
		ball = mix(ball, o, h * smoothstep(0.0, 1.0, h));
	}
	float cs = cos(u_spin.x + a_ball.y * a_ball.y * 0.6 * t * 0.05), ss = sin(u_spin.x + a_ball.y * a_ball.y * 0.6 * t * 0.05), ct = cos(u_spin.y), st = sin(u_spin.y);
	float bx = ball.x * cs + ball.z * ss;
	float bz0 = ball.z * cs - ball.x * ss;
	float by = ball.y * ct - bz0 * st;
	float bz = ball.y * st + bz0 * ct;
	vec2 gs = u_globe.xy + vec2(bx, by) * u_globe.z;
	vec2 away = gs - u_hover.yz;
	float near = exp(-dot(away, away) / (u_globe.z * u_globe.z * 0.09));
	gs += normalize(away + 0.001) * near * u_globe.z * 0.18 * h;

	vec2 at = mix(gs, hs, e);
	vec2 way = hs - gs;
	at += vec2(-way.y, way.x) * sin(3.14159 * e) * (seed - 0.5) * 0.22;
	vec2 onGlobe = a_corner.xy * (0.7 + (bz + 1.0) * 0.45);
	if (block) at += mix(onGlobe, onHead, e);

	float occ = eye ? 1.0 : a_w2.w;
	float kd = dot(fn, normalize(KEY));
	float key = smoothstep(-0.35, 1.0, kd);
	key *= key;
	float fill = max(0.0, dot(fn, normalize(FILL))) * 0.13;
	float rim = pow(max(0.0, 1.0 - abs(sn.z)), 3.0) * 0.16 * smoothstep(-0.3, 0.5, -sn.y);
	float albedo = 1.0;
	if (region > 0.5 && region < 1.5) {
		float strand = 0.5 + 0.5 * sin((a_pos.x * 0.57 - a_pos.z * 0.82) * 46.0 + sin(a_pos.y * 9.0 + a_pos.x * 4.0) * 2.2);
		albedo = 0.24 * (0.45 + 1.1 * strand * strand) * (0.7 + fract(seed * 53.1) * 0.6);
	}
	if (region > 1.5 && region < 2.5) albedo = 0.2;
	if (region > 2.5 && region < 3.5) albedo = 0.78;
	if (region > 4.5 && region < 6.5) albedo = 0.62;
	float tone = (0.06 + key * 0.84 + fill + rim) * occ * albedo * (0.94 + fract(seed * 91.7) * 0.12);
	vec3 col = mix(SHADOW * 0.42, SHADOW, smoothstep(0.0, 0.14, tone));
	col = mix(col, MID, smoothstep(0.12, 0.42, tone));
	col = mix(col, LIT, smoothstep(0.4, 0.7, tone));
	col = mix(col, HIGH, smoothstep(0.7, 0.98, tone));
	float alpha = a_misc.w;
	if (eye) {
		vec2 local = a_w1.xy - u_gaze.xy * 0.2;
		float d = length(local);
		vec3 ball = mix(vec3(0.6, 0.595, 0.58), vec3(0.2, 0.198, 0.195), smoothstep(0.5, 0.44, d));
		ball = mix(ball, vec3(0.34, 0.335, 0.33), smoothstep(0.4, 0.3, d));
		ball = mix(ball, vec3(0.07), smoothstep(0.19, 0.14, d));
		col = ball * (0.55 + key * 0.5) * smoothstep(-1.0, -0.3, a_w1.y);
	}
	float under = 1.0 - 0.8 * smoothstep(u_vis.w - 30.0, u_vis.w + 150.0, at.y);
	if (block) {
		float pass = fract(seed * 7.3 + u_time * 0.21 - a_pos.y * 0.35);
		float spark = step(pass, 0.02) * max(u_gaze.z, sin(3.14159 * p) * 0.9) * step(fract(seed * 13.1), 0.5);
		col = mix(col, WARM, spark);
		alpha *= smoothstep(-0.5, -0.1, sn.z + loose) * under;
		float twinkle = 0.78 + 0.22 * sin(t * (0.8 + fract(seed * 13.7) * 1.6) + ph * 3.0);
		float globeAlpha = step(fract(seed * 57.3), u_vis.z) * (0.1 + (bz + 1.0) * 0.38) * twinkle * u_vis.y;
		alpha = mix(globeAlpha, alpha * u_vis.x, e);
		col = mix(HIGH, col, e);
	} else if (u_mode < 1.5) {
		alpha = smoothstep(0.86, 1.0, u_act) * u_vis.x * (1.0 - smoothstep(1.02, 1.5, a_pos.y)) * under;
	}
	float depth = mix(-bz * 0.05, -wp.z * 0.3 + (block ? 0.0 : 0.004), e);
	gl_Position = vec4(at.x / u_view.x * 2.0 - 1.0, 1.0 - at.y / u_view.y * 2.0, clamp(depth, -0.95, 0.95), 1.0);
	v_col = vec4(col * alpha, alpha);
	v_dither = e;
}
`)),c.attachShader(b,y(c.FRAGMENT_SHADER,`#version 300 es
precision mediump float;
in vec4 v_col;
in float v_dither;
uniform float u_cell;
out vec4 o;
float bayer(vec2 p) {
	vec2 q = floor(mod(p, 4.0));
	float a = mod(q.x + q.y * 2.0, 4.0);
	float b = mod(floor(q.x * 0.5) + floor(q.y * 0.5) * 2.0, 4.0);
	vec2 h = floor(mod(p, 2.0));
	float fine = mod(h.x * 2.0 + h.y * 3.0, 4.0);
	return (fine * 4.0 + mod(b * 3.0 + a * 0.0, 4.0) + 0.5) / 16.0;
}
void main() {
	if (v_col.a < 0.004) discard;
	if (v_dither < 0.01) { o = v_col; return; }
	vec3 c = v_col.rgb / v_col.a;
	float lum = max(c.r, max(c.g, c.b));
	float t = bayer(gl_FragCoord.xy / u_cell);
	float lit = step(t, lum * 1.05 - 0.06);
	vec3 tint = c / max(lum, 0.001);
	vec3 d = mix(vec3(0.045, 0.045, 0.048), tint * 0.9, lit);
	float a = v_col.a * mix(1.0, step(t * 0.9, v_col.a), 0.8);
	o = mix(v_col, vec4(d * a, a), v_dither);
}
`)),c.linkProgram(b),!c.getProgramParameter(b,c.LINK_STATUS))return console.error(c.getProgramInfoLog(b)),!1;c.useProgram(b);let x=e=>c.getUniformLocation(b,e),S={view:x(`u_view`),time:x(`u_time`),act:x(`u_act`),globe:x(`u_globe`),head:x(`u_head`),spin:x(`u_spin`),hover:x(`u_hover`),rot:x(`u_rot`),brow:x(`u_brow`),face:x(`u_face`),mouth:x(`u_mouth`),gaze:x(`u_gaze`),vis:x(`u_vis`),mode:x(`u_mode`),lod:x(`u_lod`),cell:x(`u_cell`)},C=new Float32Array(d*29),w=Array.from({length:d},(e,t)=>t);for(let e=d-1;e>0;e--){let t=Math.random()*(e+1)|0;[w[e],w[t]]=[w[t],w[e]]}for(let e=0;e<d;e++){let t=1-w[e]/(d-1)*2,n=Math.sqrt(1-t*t),r=w[e]*2.399963,i=.94+Math.random()*.1,a=e*29;C[a]=Math.cos(r)*n*i,C[a+1]=t*i,C[a+2]=Math.sin(r)*n*i,C[a+5]=1,C[a+10]=Math.random(),C[a+25]=1}let T=[];for(let[e,t]of[[2,1],[2,-1],[0,1],[0,-1],[1,1],[1,-1]]){let[n,r]=[(e+1)%3,(e+2)%3];for(let[i,a]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let o=[0,0,0],s=[0,0,0];o[e]=t,o[n]=i,o[r]=a,s[e]=t,T.push(...o,...s)}}let E=c.createBuffer(),D=c.createBuffer(),O=c.createVertexArray();c.bindVertexArray(O),c.bindBuffer(c.ARRAY_BUFFER,E),c.bufferData(c.ARRAY_BUFFER,new Float32Array(T),c.STATIC_DRAW),c.enableVertexAttribArray(0),c.vertexAttribPointer(0,3,c.FLOAT,!1,24,0),c.enableVertexAttribArray(9),c.vertexAttribPointer(9,3,c.FLOAT,!1,24,12),c.bindBuffer(c.ARRAY_BUFFER,D),c.bufferData(c.ARRAY_BUFFER,C,c.DYNAMIC_DRAW);let k=e=>{let t=0;for(let[n,r]of[[1,3],[2,3],[3,3],[4,4],[5,4],[6,4],[7,4],[8,4]])c.enableVertexAttribArray(n),c.vertexAttribPointer(n,r,c.FLOAT,!1,116,t),c.vertexAttribDivisor(n,e),t+=r*4};k(1);let A=c.createVertexArray(),j=c.createBuffer(),ee=c.createBuffer(),te=0,ne=!1,re=i=>{let a=r(i),{P:o,N:s,W:l,tris:u,regs:f}=a,p=new Float32Array(a.count*29);for(let e=0;e<a.count;e++){let t=e*29;p.set([o[e*3],o[e*3+1],o[e*3+2],s[e*3],s[e*3+1],s[e*3+2],0,.5,a.vreg[e],1],t+3);for(let n=0;n<12;n++)p[t+13+n]=l[e*12+n];p[t+25]=1}c.bindVertexArray(A),c.bindBuffer(c.ARRAY_BUFFER,j),c.bufferData(c.ARRAY_BUFFER,p,c.STATIC_DRAW),k(0),c.bindBuffer(c.ELEMENT_ARRAY_BUFFER,ee),c.bufferData(c.ELEMENT_ARRAY_BUFFER,new Uint16Array(u.concat(a.lens)),c.STATIC_DRAW),te=u.length,c.bindVertexArray(null);let m=u.length/3,h=new Float32Array(m),g=new Float32Array(m*4),_=0;for(let r=0;r<m;r++){let[i,c,l]=[u[r*3]*3,u[r*3+1]*3,u[r*3+2]*3],d=(o[i]+o[c]+o[l])/3,p=(o[i+1]+o[c+1]+o[l+1])/3,m=(o[i+2]+o[c+2]+o[l+2])/3,v=o[c]-o[i],y=o[c+1]-o[i+1],b=o[c+2]-o[i+2],x=o[l]-o[i],S=o[l+1]-o[i+1],C=o[l+2]-o[i+2],w=Math.hypot(y*C-b*S,b*x-v*C,v*S-y*x)/2,T=f[r],E=(a.tip[u[r*3]]+a.tip[u[r*3+1]]+a.tip[u[r*3+2]])/3,D=1,O=1,k=1,A=0,j=.05;if(T===0){let r=s[i]*d+s[i+1]*(p-.1)+s[i+2]*m<-.05,o=(Math.abs(d)-a.lensX)/.205,c=(p-a.lensY)/.14,l=m>.45&&Math.abs((Math.abs(o/(1.04-c*.08))**3+Math.abs(c)**3)**(1/3)-1)<.15;if(n(d,p,m)>.5||r||l)D=0;else{let n=e(.1,-.5,m),r=Math.abs(d),i=Math.min(1,t(r,p,m,.26,.02,.75,.2,.13,.3)+t(r,p,m,0,.3,.9,.16,.2,.25)+t(r,p,m,0,.62,.85,.24,.1,.25));D=1-n*.35+i*2.2,O=1-i*.2,A=n*.12}}else if(T===3)D=1.9,O=.6;else if(T===1){let t=e(0,-.7,m);D=1.4-t*.3,O=.85,A=E**2*.7+t*.2,k=1-t*.25,j=.15}else if(T===2)D=3.6,O=.66,j=.2;else if(T===7)D=m>a.eyeZ?4:0,O=.5,j=.1;else if(T===4){let t=e(1,1.5,p);D=.85-t*.4,k=1-t*.35,A=t*.25,j=.12}else if(T===5){let t=e(1.2,1.72,p);D=.95-t*.35,k=.95-t*.3,A=.06+t*.3,j=.2}else{let e=Math.max(0,Math.min(1,Math.max((Math.abs(d)-.4)/1.15,(p-1.4)/.4)));D=.7*(1-e)**1.5,k=(1-e)**.8,A=.1+e*e*1.3,O=.85-e*.3,j=.25}_+=h[r]=w*D,g.set([O,k,A,j],r*4)}let v=new Float32Array(d*29),y=Math.sqrt(_/(d*.97)),b=0,x=.5,S=0;for(let e=0;e<m&&b<d;e++){if(!h[e])continue;x+=h[e]/_*d*.97;let[t,n,r]=[u[e*3],u[e*3+1],u[e*3+2]],i=f[e];for(;x>=1&&b<d;x--,b++,S++){let a=(.5+S*.7548776662)%1,c=(.5+S*.5698402909)%1;a+c>1&&(a=1-a,c=1-c);let u=1-a-c,d=(e,i,o)=>e[t*i+o]*u+e[n*i+o]*a+e[r*i+o]*c,f=b*29,p=d(s,3,0),m=d(s,3,1),h=d(s,3,2),_=Math.hypot(p,m,h)||1,x=y*.4*g[e*4]*(.8+Math.random()*.4),C=i===3?.004+Math.random()*.006:Math.random()*.007;v.set([d(o,3,0)+p/_*C,d(o,3,1)+m/_*C,d(o,3,2)+h/_*C,p/_,m/_,h/_,x,0,i,g[e*4+1]],f+3);for(let e=0;e<12;e++)v[f+13+e]=d(l,12,e);v[f+25]=i===1?.62+Math.random()*.2:i===2||i===7?1:.85+Math.random()*.4,v[f+26]=x*(i===1?.4:.2+Math.random()*.25),v[f+27]=g[e*4+2],v[f+28]=g[e*4+3]}}for(;b<d;b++){let e=Math.random()*2-1,t=Math.sqrt(1-e*e),n=Math.random()*6.283,r=1.5+Math.random()**2*1.4,i=b*29;v.set([Math.cos(n)*t*r*1.1,.3+e*r*.9,-.3+Math.sin(n)*t*r*.6,0,0,1,.006+Math.random()*.008,0,9,.12+Math.random()*.14],i+3),v[i+24]=1,v[i+25]=1,v[i+26]=.003,v[i+27]=1.3}for(let e=d-1;e>0;e--){let t=Math.random()*(e+1)|0;for(let n=3;n<29;n++){let r=v[e*29+n];v[e*29+n]=v[t*29+n],v[t*29+n]=r}}for(let e=0;e<d;e++)v[e*29]=C[e*29],v[e*29+1]=C[e*29+1],v[e*29+2]=C[e*29+2],v[e*29+10]=C[e*29+10];C.set(v),c.bindBuffer(c.ARRAY_BUFFER,D),c.bufferSubData(c.ARRAY_BUFFER,0,C),ne=!0,Q()},ie=document.querySelector(`[data-orb-anchor]`),ae=ie?.parentElement??null,M=document.querySelector(`.chat[data-variant="float"]`),N=M?.querySelector(`.launcher`),oe=M?.querySelector(`.panel`),P=M?.querySelector(`.log`),F=M?.querySelector(`[data-avatar-toggle]`),I=!1;try{I=localStorage.getItem(`avatar`)===`off`}catch{}let L=()=>{F&&(F.textContent=I?`Show avatar`:`Hide avatar`)};L();let R={...i},z=`dormant`,B=0,se=`idle`,V=`idle`,H=(e,t=0,n=`idle`)=>{z=e,B=t?performance.now()+t:0,se=n,Q()},U=0,W=0,ce=1,G=!1,le=0,K=g??0,q=0,J=0,ue=!1,de=0,fe=0,pe=.6,me=[0,0,0],he=0,ge=!1,_e=-1e4,ve=-1e4,ye=0,be=0,xe=0,Se=-1e9,Ce=-1e9,we=1,Te=-1e9,Ee=1800,Y=0,De=-1e9,Oe=d,ke=0,Ae=0,je=()=>{ce=Math.min(2,devicePixelRatio||1),U=innerWidth,W=innerHeight,s.width=Math.round(U*ce),s.height=Math.round(W*ce),c.viewport(0,0,s.width,s.height)},X=()=>!!M?.classList.contains(`is-open`),Me=()=>ne&&!I&&(!!m||!!M&&(G||X()||performance.now()<Y)),Z=(e,t,n)=>e+(t-e)*n;c.enable(c.BLEND),c.blendFunc(c.ONE,c.ONE_MINUS_SRC_ALPHA),c.depthFunc(c.LEQUAL),c.clearColor(0,0,0,0);let Ne=e=>{le=0;let t=Math.min(50,ye?e-ye:16);ye=e;let n=Me(),r=ie?.getBoundingClientRect(),o=!!(r&&r.bottom>0&&r.top<W&&r.width>0),s=U<760;if(m&&m in a)z=m;else if(!n)z=K>.05?`dissolving`:`dormant`;else if(z===`dormant`||z===`dissolving`)H(X()?`awakening`:`curious`,X()?900:0,`greeting`);else if(B&&e>B){let e=se;H(e,e===`greeting`?2600:0)}else B||(z=X()?V===`thinking`?`thinking`:document.activeElement?.id===`chat-input`||V===`listening`?`listening`:`idle`:`curious`);let l=N?.getBoundingClientRect(),u=r&&o?r.left+r.width/2:l?l.left+l.width/2:U-40,d=r&&o?r.top+r.height/2:l?l.top+l.height/2:W-40,p=r&&o?Math.min(r.width,r.height)*.42:4,y=oe&&!oe.hidden?oe.getBoundingClientRect():null,b=ae?.getBoundingClientRect(),x=!!(b&&b.bottom>W*.5&&b.top<W*.4),C=f?0:Math.sin(e*.0011),w=m?W+200:y?y.top+16:l?l.top-8:W,T=Math.max(40,(w-72)/2.9),E=(m?Math.min(U,W)*.3:Math.min(T,s?Math.max(64,Math.min(U*.24,W*.11)):Math.max(96,Math.min(U*.118,W*.185,200))))*(1+C*.003),D=E*(1-.48*Math.max(0,Math.min(1,m?0:scrollY/(W*.7)))),k=m?0:Math.max(0,Math.min(1,scrollY/(W*.7))),j=m?U/2:s?U*(.5+k*.22):U*.78+k*(U*.2-E*1.3-12),ee=b&&x?s?b.top+b.height*.2:(Math.max(b.top,64)+Math.min(b.bottom,W))/2:W*.44,re=m?W*.44:Math.max(72+D*1.42,Math.min(ee+k*W,w-D*1.48))+C*1.1;!ue||K<.02?(q=j,J=re,ue=!0):(q=Z(q,j,.12),J=Z(J,re,.12)),K=g??(f?+!!n:Math.max(0,Math.min(1,K+(n?1:-1)*t*62e-5)));let M=G||z!==`idle`||e-Ce<7e3;we=Z(we,m?1:M?.9:.62,.03),f||(pe+=t*12e-5*(1-K*.85)),de=Z(de,fe,.04);let P=a[z],F=Math.max(0,1-(e-Se)/2600),I=f?1:.05,L=+!f,Y=e=>P[e]??i[e];R.browL=Z(R.browL,Y(`browL`)+L*.05*Math.sin(e*71e-5),I),R.browR=Z(R.browR,Y(`browR`)+L*.05*Math.sin(e*93e-5+2),I),R.knit=Z(R.knit,Y(`knit`),I),R.cheek=Z(R.cheek,Y(`cheek`),I),R.cornerL=Z(R.cornerL,Y(`cornerL`)+L*.03*Math.sin(e*53e-5+1),I),R.cornerR=Z(R.cornerR,Y(`cornerR`),I),R.open=Z(R.open,Y(`open`),I),R.press=Z(R.press,Y(`press`),I),R.jaw=Z(R.jaw,Y(`jaw`),I),R.wave=Z(R.wave,f?0:Y(`wave`),.04),R.spark=Z(R.spark,f?0:Y(`spark`),.04),R.roll=Z(R.roll,Y(`roll`),I),R.gazeX=Z(R.gazeX,P.gazeX??be*.9*F,I*1.5),R.gazeY=Z(R.gazeY,P.gazeY??xe*.7*F,I*1.5),z===`explaining`&&!f&&e-De>2600+Math.sin(e)*600&&(De=e);let je=e-De<620?Math.sin((e-De)/620*Math.PI)*.06:0,Q=L*Math.sin(e*37e-5)*.035;R.yaw=Z(R.yaw,h??Y(`yaw`)+Q+be*.16*F,I),R.pitch=Z(R.pitch,Y(`pitch`)-je-xe*.06*F+C*.006,I*1.4),!f&&!m&&e>Ee&&(Te=e,Ee=e+(Math.random()<.18?320:2400+Math.random()*4800)),R.lid=Z(R.lid,Y(`lid`),I*2);let Pe=t=>{let n=e-Te-t;return n>0&&n<200?1-Math.abs(n/100-1)**1.5:0},Fe=Math.max(1-R.lid,Pe(0)),$=Math.max(1-R.lid+.03,Pe(14));c.uniform1f(S.cell,Math.max(1,Math.round(ce*(D>150?1.5:1.2)))),c.uniform2f(S.view,U,W),c.uniform1f(S.time,f?0:e*.001),c.uniform1f(S.act,K),c.uniform3f(S.globe,u,d,p),me=[u,d,p],he=Z(he,ge&&!f?1:0,ge?.035:.025),c.uniform4f(S.hover,he,_e,ve,0),c.uniform3f(S.head,q,J,D),c.uniform2f(S.spin,pe,.35+de),c.uniform3f(S.rot,R.yaw,R.pitch,R.roll),c.uniform4f(S.brow,R.browL,R.browR,R.knit,R.wave),c.uniform4f(S.face,R.cheek,R.cornerL,R.cornerR,R.press),c.uniform4f(S.mouth,R.open,R.jaw,Fe,$),c.uniform3f(S.gaze,R.gazeX,R.gazeY,R.spark),c.uniform4f(S.vis,we*(1-k*.3),o?s?.55:1:0,v,w),c.clear(c.COLOR_BUFFER_BIT|c.DEPTH_BUFFER_BIT);let Ie=ne&&K>.86;if(c.enable(c.DEPTH_TEST),c.depthMask(!0),Ie&&(c.uniform1f(S.mode,_?2:1),c.uniform1f(S.lod,1),c.bindVertexArray(A),c.vertexAttrib3f(0,0,0,0),c.vertexAttrib3f(9,0,0,1),c.drawElements(c.TRIANGLES,te,c.UNSIGNED_SHORT,0)),!_){let e=m?1:1-K*(1-Math.max(.3,Math.min(1,(D/165)**1.5)));c.uniform1f(S.mode,0),c.uniform1f(S.lod,1/Math.sqrt(e)),c.bindVertexArray(O),c.drawArraysInstanced(c.TRIANGLES,0,36,Math.round(Oe*e))}n&&K>.9&&!m&&(Ae++,t>24&&ke++,Ae===90&&(ke>30&&Oe>4e3&&(Oe=Math.round(Oe*.65)),Ae=ke=0)),!f&&(n||o||K>.001)&&(le=requestAnimationFrame(Ne))};function Q(){ye=0,le||=requestAnimationFrame(Ne)}je(),Q(),addEventListener(`resize`,()=>{je(),Q()}),addEventListener(`scroll`,Q,{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden||Q()});let Pe=0,Fe=0;addEventListener(`pointermove`,e=>{fe=(e.clientY/innerHeight-.5)*.5,Math.hypot(e.clientX-Pe,e.clientY-Fe)>90&&(Pe=e.clientX,Fe=e.clientY,be=Math.max(-1,Math.min(1,(e.clientX-q)/(innerWidth*.6))),xe=Math.max(-1,Math.min(1,(e.clientY-J)/(innerHeight*.6))),Se=performance.now()),_e=e.clientX,ve=e.clientY;let t=e.pointerType===`mouse`&&K<.05&&Math.hypot(e.clientX-me[0],e.clientY-me[1])<me[2]*1.05;(t!==ge||t)&&(ge=t,Q())},{passive:!0});let $=()=>fetch(`/head-mesh.json`).then(e=>e.json()).then(re).catch(e=>console.error(e));if(M){let e=!1;new MutationObserver(()=>{let t=X();Ce=performance.now(),t&&!e&&H(`awakening`,900,`greeting`),!t&&e&&(Y=performance.now()+900,H(`farewell`,900,`idle`)),e=t,Q()}).observe(M,{attributes:!0,attributeFilter:[`class`]}),P&&new MutationObserver(e=>{for(let t of e)for(let e of t.addedNodes){if(!(e instanceof HTMLElement)||e.classList.contains(`typing`))continue;Ce=performance.now();let t=e.textContent??``;if(e.classList.contains(`msg--visitor`))H(`acknowledging`,650);else if(e.classList.contains(`msg--assistant`)){let e=/\b(sorry|not sure|can't answer|cannot answer|don't know|do not know)\b/i.test(t);H(e?`uncertain`:`explaining`,Math.min(5200,900+t.length*20))}}}).observe(P,{childList:!0}),F?.addEventListener(`click`,()=>{I=!I;try{localStorage.setItem(`avatar`,I?`off`:`on`)}catch{}L(),Q()}),`requestIdleCallback`in window?requestIdleCallback($):setTimeout($,600)}else m&&$();return N?.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&(G=!0,Q())}),N?.addEventListener(`pointerleave`,()=>{G=!1,Q()}),N?.addEventListener(`focus`,()=>{G=!0,Q()}),N?.addEventListener(`blur`,()=>{G=!1,Q()}),document.addEventListener(`chat:state`,e=>{V=e.detail.state,V===`offline`&&H(`uncertain`,2400),Q()}),document.addEventListener(`chat:cue`,e=>{let t=o[String(e.detail?.cue).toLowerCase()];t&&H(t,2400)}),!0}var c=document.querySelector(`[data-presence]`);c&&s(c);