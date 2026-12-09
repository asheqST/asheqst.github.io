var e=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},t=(e,t,n,r,i,a,o,s,c)=>Math.exp(-(((e-r)/o)**2+((t-i)/s)**2+((n-a)/c)**2)),n=(t,n,r)=>{let i;return i=r>.45?-.6-Math.min(.08,Math.max(0,Math.abs(t)-.3)*.4):r>.12?-.14-(r-.12)/.33*.46:r>-.3?-.14:-.14+e(-.3,-.62,r)*.62,e(0,.1,i-n)};function r(r){let i=r.v.map(e=>e/1e3),a=i.length/3,o=[],s=[],c=Array(a).fill(0),l=[],u=(e,t,n,r,o,s,c,l=[1,-1])=>{for(let u of e===0?[1]:l)for(let l=0;l<a;l++){let a=Math.hypot(i[l*3]-u*e,i[l*3+1]-t,i[l*3+2]-n);if(a>=r)continue;let d=(1-a/r)**2;i[l*3]+=u*o*d,i[l*3+1]+=s*d,i[l*3+2]+=c*d}};u(.5,.74,.12,.34,.035,.03,0),u(0,.93,.78,.26,0,.03,.035),u(.25,-.17,.8,.22,0,0,.022),u(0,.08,.86,.16,0,0,.03),u(0,.3,.98,.16,0,0,.02),u(.36,.3,.72,.26,.012,0,.012),u(0,.6,.9,.2,0,0,-.03),u(0,.68,.9,.12,0,0,-.02),u(.3,1.2,-.2,.4,.035,0,0),u(.21,.6,.8,.12,0,-.006,0,[1]);let d=(e,t,n)=>{let r=Math.abs(e);return n>.7&&t>.44&&t<.57&&r<.26||n>.5&&t>.74&&t<1.02&&r<.27-(t-.74)*.25||n>.8&&t>.68&&t<=.74&&r<.07?3:t>1.4?6:t>1&&n<.5?4:0};for(let e=0;e<r.t.length;e+=3){let[t,n,a]=[r.t[e],r.t[e+1],r.t[e+2]];o.push(t,n,a),s.push(e<r.body?d((i[t*3]+i[n*3]+i[a*3])/3,(i[t*3+1]+i[n*3+1]+i[a*3+1])/3,(i[t*3+2]+i[n*3+2]+i[a*3+2])/3):7)}let f=e=>{let t=new Float32Array(i.length);for(let n=0;n<e.length;n+=3){let[r,a,o]=[e[n]*3,e[n+1]*3,e[n+2]*3],s=i[a]-i[r],c=i[a+1]-i[r+1],l=i[a+2]-i[r+2],u=i[o]-i[r],d=i[o+1]-i[r+1],f=i[o+2]-i[r+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[r,a,o])t[e]+=p,t[e+1]+=m,t[e+2]+=h}for(let e=0;e<t.length;e+=3){let n=Math.hypot(t[e],t[e+1],t[e+2])||1;t[e]/=n,t[e+1]/=n,t[e+2]/=n}return t},p=f(o),m=0;for(let e=0;e<a;e++)i[e*3+2]>i[m*3+2]&&(m=e);if(p[m*3+2]<0){for(let e=0;e<o.length;e+=3)[o[e+1],o[e+2]]=[o[e+2],o[e+1]];p=f(o)}let h=new Map,g=(t,r,a,o,s,l,u)=>{let d=h.get(u);if(d!==void 0)return d;let f=n(t,r,a),p=e(.25,.95,-r),m=Math.max(0,Math.min(1,a/.7)),g=t*.82+a*.57,_=.5+.5*Math.sin(g*15+Math.sin((a*.82-t*.57)*6)*1.6),v=f*(.06+p*(.12+m*.17+Math.max(0,t)*.09)+_*(.02+p*.08)),y=o*.85+.2*p,b=s*.85-.5*p,x=l*.85+.3*m*p,S=Math.hypot(y,b,x)||1,C=i.length/3;return i.push(t+y/S*v,r+b/S*v,a+x/S*v),c.push(f*Math.min(1,v/.2)),h.set(u,C),C};for(let e=0;e<r.body;e+=3){let t=[o[e],o[e+1],o[e+2]];if(!t.some(e=>n(i[e*3],i[e*3+1],i[e*3+2])>.02))continue;let r=t.map(e=>g(i[e*3],i[e*3+1],i[e*3+2],p[e*3],p[e*3+1],p[e*3+2],e)),c=[0,1,2].map(e=>{let n=t[e],r=t[(e+1)%3],o=e=>(i[n*3+e]+i[r*3+e])/2,s=e=>p[n*3+e]+p[r*3+e],c=Math.hypot(s(0),s(1),s(2))||1;return g(o(0),o(1),o(2),s(0)/c,s(1)/c,s(2)/c,a+(n<r?n*8192+r:r*8192+n))});for(let[e,t,n]of[[r[0],c[0],c[2]],[c[0],r[1],c[1]],[c[2],c[1],r[2]],[c[0],c[1],c[2]]])o.push(e,t,n),s.push(1)}let _=(e,t,n,r,a,l)=>{let u=(t[1]-e[1])*(r[2]-e[2])-(t[2]-e[2])*(r[1]-e[1]),d=(t[2]-e[2])*(r[0]-e[0])-(t[0]-e[0])*(r[2]-e[2]),f=(t[0]-e[0])*(r[1]-e[1])-(t[1]-e[1])*(r[0]-e[0]),p=i.length/3;for(let a of u*l[0]+d*l[1]+f*l[2]<0?[e,r,n,t]:[e,t,n,r])i.push(a[0],a[1],a[2]),c.push(0);o.push(p,p+1,p+2,p,p+2,p+3),s.push(a,a)},v=(e,t,n,r,i)=>{let a=r=>{let i=e[r],a=t(r),o=n(r);return[[i[0]+a[0]+o[0],i[1]+a[1]+o[1],i[2]+a[2]+o[2]],[i[0]+a[0]-o[0],i[1]+a[1]-o[1],i[2]+a[2]-o[2]],[i[0]-a[0]-o[0],i[1]-a[1]-o[1],i[2]-a[2]-o[2]],[i[0]-a[0]+o[0],i[1]-a[1]+o[1],i[2]-a[2]+o[2]]]},o=e.length;for(let e=0;e<(i?o:o-1);e++){let i=a(e),s=a((e+1)%o),c=t(e),l=n(e),u=[[0,1,c],[1,2,[-l[0],-l[1],-l[2]]],[2,3,[-c[0],-c[1],-c[2]]],[3,0,l]];for(let[e,t,n]of u)_(i[e],i[t],s[t],s[e],r,n)}},y=Math.abs(r.eyes[0][0]),b=r.eyes[0][1];{let e=y+.03,t=b+.025,n=.205,r=.14,a=e=>.955-.42*Math.max(0,Math.abs(e)-.12)**2,o=[[-.95,-.92],[-.3,-1],[.6,-1.04],[1.1,-1.08],[1.13,-.78],[1.02,-.1],[.9,.5],[.66,.88],[.25,1.02],[-.25,1],[-.62,.82],[-.86,.45],[-.95,-.15]];for(let s of[1,-1]){let u=o.map(([i,o])=>{let c=s*(e+i*n);return[c,t+o*r,a(c)]});v(u,e=>{let[t,n]=o[e],r=Math.hypot(t,n),i=n<-.7?.046:n>.4?.026:.031;return[s*t*i/r,n*i/r,0]},()=>[0,0,.03],2,!0);let d=[s*e,t,a(s*e)-.005];for(let e=0;e<u.length;e++){let t=u[e],n=u[(e+1)%u.length],r=i.length/3;i.push(d[0],d[1],d[2],t[0],t[1],t[2]-.005,n[0],n[1],n[2]-.005),c.push(0,0,0),l.push(r,r+1,r+2)}v([[s*(e+n*1.12),t-r*.9,a(e+n)-.01],[s*.69,t-.1,.3],[s*.715,t-.07,-.12],[s*.7,t+.08,-.26]],e=>[0,e===0?.04:e===1?.036:.026,0],e=>e===0?[0,0,.014]:[s*.013,0,0],2,!1)}v([-1,-.5,0,.5,1].map(i=>[i*(e-n*.95+.004),t-r*.72+(1-i*i)*.012,a(0)+(1-i*i)*.006]),()=>[0,.034,0],()=>[0,0,.024],2,!1)}{let e=[];for(let t=0;t<=36;t++){let n=.62+t/36*(Math.PI*2-1.24),r=.5-.5*Math.cos(n),a=[];for(let e=0;e<=4;e++){let t=e/4,o=.52+t*.2+(1-r)*.05,s=1.3-r*.26;a.push(i.length/3),i.push(Math.sin(n)*o*1.06,s+t*(1.5+r*.14-s),-.26+Math.cos(n)*o*.94),c.push(0)}e.push(a)}let t=o.length;for(let t=0;t<36;t++)for(let n=0;n<4;n++)o.push(e[t][n],e[t+1][n],e[t][n+1],e[t+1][n],e[t+1][n+1],e[t][n+1]),s.push(5,5);let[n,r,a]=[o[t]*3,o[t+1]*3,o[t+2]*3],l=(i[r+1]-i[n+1])*(i[a+2]-i[n+2])-(i[r+2]-i[n+2])*(i[a+1]-i[n+1]),u=(i[r]-i[n])*(i[a+1]-i[n+1])-(i[r+1]-i[n+1])*(i[a]-i[n]);if(l*i[n]+u*(i[n+2]+.26)<0)for(let e=t;e<o.length;e+=3)[o[e+1],o[e+2]]=[o[e+2],o[e+1]]}let x=i.length/3,S=f(o.concat(l)),C=new Float32Array(x).fill(1);{let t=new Float32Array(x),n=new Float32Array(x),r=(e,r)=>{let a=i[r*3]-i[e*3],o=i[r*3+1]-i[e*3+1],s=i[r*3+2]-i[e*3+2],c=Math.hypot(a,o,s)||1;t[e]+=(S[e*3]*a+S[e*3+1]*o+S[e*3+2]*s)/c,n[e]++};for(let e=0;e<o.length;e+=3){let[t,n,i]=[o[e],o[e+1],o[e+2]];r(t,n),r(n,t),r(n,i),r(i,n),r(t,i),r(i,t)}for(let e=0;e<x;e++)C[e]=Math.max(.4,Math.min(1.06,1-(n[e]?t[e]/n[e]:0)*1.9));for(let e=0;e<2;e++){t.fill(0),n.fill(0);for(let e=0;e<o.length;e+=3)for(let[r,i]of[[o[e],o[e+1]],[o[e+1],o[e+2]],[o[e+2],o[e]]])t[r]+=C[i],t[i]+=C[r],n[r]++,n[i]++;for(let e=0;e<x;e++)n[e]&&(C[e]=C[e]*.5+t[e]/n[e]*.5)}for(let t=0;t<a;t++){let n=i[t*3+1];n>.95&&i[t*3+2]>-.25&&(C[t]*=1-.5*e(.95,1.08,n)*(1-e(1.25,1.6,n)))}}let w=new Float32Array(x*12),[T,E,ee,D]=[y,b,r.eyes[0][2],r.eyes[0][3]];for(let n=0;n<a;n++){let r=i[n*3],a=i[n*3+1],o=i[n*3+2],s=e=>a<E+.02?t(r,a,o,e*T,E-.05,ee+.1,.14,.055,.14):0,c=a-.63;w.set([t(r,a,o,.27,-.2,.8,.2,.09,.25),t(r,a,o,-.27,-.2,.8,.2,.09,.25),s(1),s(-1),t(r,a,o,.38,.32,.7,.2,.16,.25),t(r,a,o,-.38,.32,.7,.2,.16,.25),t(r,a,o,.23,.61,.76,.11,.09,.16),t(r,a,o,-.23,.61,.76,.11,.09,.16),a<.615?t(r,a,o,0,.57,.9,.2,.045,.2):0,a>=.615?t(r,a,o,0,.66,.88,.2,.05,.2):0,c>0&&o>.1?Math.min(1,c/.12)*(1-e(.95,1.12,a))*e(.1,.4,o):0,0],n*12)}let O=new Uint8Array(x);for(let e=0;e<a;e++)O[e]=d(i[e*3],i[e*3+1],i[e*3+2]);for(let e=0;e<o.length;e+=3){let t=s[e/3];if(t!==0&&t!==3&&t!==4&&t!==6)for(let n of[o[e],o[e+1],o[e+2]])O[n]=t,t===7&&(w[n*12+4]=(i[n*3]-Math.sign(i[n*3])*T)/D,w[n*12+5]=(i[n*3+1]-E)/D)}for(let e of l)O[e]=2;for(let e=0;e<x;e++)w[e*12+11]=C[e];return{P:i,N:S,W:w,tris:o,regs:s,lens:l,vreg:O,tip:c,count:x,eyeZ:ee,lensX:y+.03,lensY:b+.025}}var i={browL:0,browR:0,knit:0,lid:.97,gazeX:0,gazeY:0,cheek:0,cornerL:.06,cornerR:.03,open:0,press:0,jaw:0,yaw:0,pitch:0,roll:0,wave:0,spark:0},a={dormant:{lid:.1},awakening:{lid:.35,pitch:.05,gazeY:.2,spark:.5},greeting:{browL:.4,browR:.3,cheek:.45,cornerL:.6,cornerR:.46,pitch:-.06,lid:.9},idle:{},listening:{browL:.16,browR:.22,pitch:-.08,lid:.96},thinking:{browL:.3,browR:-.1,knit:.35,gazeX:-.45,gazeY:-.5,press:.5,yaw:-.3,pitch:.04,wave:.6,spark:1},explaining:{browL:.14,browR:.08,cornerL:.2,cornerR:.14,cheek:.12,pitch:-.03},curious:{browL:.5,browR:.08,roll:.07,lid:.96,pitch:-.03,yaw:-.12},amused:{cheek:.6,cornerL:.75,cornerR:.45,browL:.16,browR:.1,lid:.76,roll:.03},acknowledging:{pitch:-.13,cornerL:.24,cornerR:.16,lid:.74,cheek:.12},uncertain:{browL:.34,browR:.24,knit:.75,press:.6,roll:-.06,gazeX:.3,gazeY:.3,cornerL:-.12,cornerR:-.08},farewell:{cheek:.34,cornerL:.42,cornerR:.34,pitch:-.1,lid:.7},dissolving:{lid:.3}},o={neutral:`idle`,greeting:`greeting`,curious:`curious`,thinking:`thinking`,acknowledging:`acknowledging`,explaining:`explaining`,amused:`amused`,uncertain:`uncertain`,farewell:`farewell`};function s(e,t,n,i){let a=(t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)||console.error(e.getShaderInfoLog(r)),r},o=e.createProgram();e.attachShader(o,a(e.VERTEX_SHADER,`#version 300 es
precision highp float;
uniform vec2 u_view;
uniform vec3 u_head;
uniform vec3 u_rot;
uniform vec4 u_brow;
uniform vec4 u_face;
uniform vec4 u_mouth;
uniform vec3 u_gaze;
layout(location=2) in vec3 a_pos;
layout(location=3) in vec3 a_nrm;
layout(location=4) in vec4 a_misc;
layout(location=5) in vec4 a_w0;
layout(location=6) in vec4 a_w1;
layout(location=7) in vec4 a_w2;
out vec4 v_col;
const vec3 SHADOW = vec3(0.27), MID = vec3(0.573, 0.569, 0.557), LIT = vec3(0.816, 0.804, 0.78), HIGH = vec3(0.914, 0.898, 0.871);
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
	float region = a_misc.z;
	bool eye = region > 6.5 && region < 7.5;
	vec3 hp = morph(a_pos, a_w0, eye ? vec4(0.0) : a_w1, a_w2);
	float follow = 1.0 - 0.75 * smoothstep(0.95, 1.5, a_pos.y);
	vec3 rot = u_rot * vec3(follow, follow * follow, follow * follow);
	vec3 wp = turnN(hp - PIVOT, rot) + PIVOT;
	vec3 sn = turnN(a_nrm, rot);
	vec2 at = u_head.xy + wp.xy * u_head.z * 4.2 / (4.2 - wp.z);
	float key = smoothstep(-0.35, 1.0, dot(sn, normalize(KEY)));
	key *= key;
	float fill = max(0.0, dot(sn, normalize(FILL))) * 0.13;
	float rim = pow(max(0.0, 1.0 - abs(sn.z)), 3.0) * 0.16 * smoothstep(-0.3, 0.5, -sn.y);
	float albedo = 1.0;
	if (region > 0.5 && region < 1.5) {
		float strand = 0.5 + 0.5 * sin((a_pos.x * 0.57 - a_pos.z * 0.82) * 46.0 + sin(a_pos.y * 9.0 + a_pos.x * 4.0) * 2.2);
		albedo = 0.24 * (0.45 + 1.1 * strand * strand);
	}
	if (region > 1.5 && region < 2.5) albedo = 0.2;
	if (region > 2.5 && region < 3.5) albedo = 0.78;
	if (region > 4.5 && region < 6.5) albedo = 0.62;
	float tone = (0.06 + key * 0.84 + fill + rim) * a_w2.w * albedo;
	vec3 col = mix(SHADOW * 0.42, SHADOW, smoothstep(0.0, 0.14, tone));
	col = mix(col, MID, smoothstep(0.12, 0.42, tone));
	col = mix(col, LIT, smoothstep(0.4, 0.7, tone));
	col = mix(col, HIGH, smoothstep(0.7, 0.98, tone));
	if (eye) {
		vec2 local = a_w1.xy - u_gaze.xy * 0.2;
		float d = length(local);
		vec3 ball = mix(vec3(0.6, 0.595, 0.58), vec3(0.2, 0.198, 0.195), smoothstep(0.5, 0.44, d));
		ball = mix(ball, vec3(0.34, 0.335, 0.33), smoothstep(0.4, 0.3, d));
		ball = mix(ball, vec3(0.07), smoothstep(0.19, 0.14, d));
		col = ball * (0.55 + key * 0.5) * smoothstep(-1.0, -0.3, a_w1.y);
	}
	gl_Position = vec4(at.x / u_view.x * 2.0 - 1.0, 1.0 - at.y / u_view.y * 2.0, clamp(-wp.z * 0.3, -0.95, 0.95), 1.0);
	v_col = vec4(col, 1.0);
}
`)),e.attachShader(o,a(e.FRAGMENT_SHADER,`#version 300 es
precision mediump float;
in vec4 v_col;
out vec4 o;
void main() { o = v_col; }
`)),e.linkProgram(o);let s=t=>e.getUniformLocation(o,t),c={view:s(`u_view`),head:s(`u_head`),rot:s(`u_rot`),brow:s(`u_brow`),face:s(`u_face`),mouth:s(`u_mouth`),gaze:s(`u_gaze`)},l=r(t),{P:u,N:d,W:f,tris:p}=l,m=new Float32Array(l.count*29);for(let e=0;e<l.count;e++){let t=e*29;m.set([u[e*3],u[e*3+1],u[e*3+2],d[e*3],d[e*3+1],d[e*3+2],0,.5,l.vreg[e],1],t+3);for(let n=0;n<12;n++)m[t+13+n]=f[e*12+n];m[t+25]=1}let h=e.createVertexArray();e.bindVertexArray(h),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,m,e.STATIC_DRAW);let g=0;for(let[t,n]of[[1,3],[2,3],[3,3],[4,4],[5,4],[6,4],[7,4],[8,4]])e.enableVertexAttribArray(t),e.vertexAttribPointer(t,n,e.FLOAT,!1,116,g),g+=n*4;e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint16Array(p),e.STATIC_DRAW),e.bindVertexArray(null);let _=e.createTexture();e.bindTexture(e.TEXTURE_2D,_),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,n,i,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let v=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,v),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,n,i);let y=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,v),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:_,draw:(t,r,a,s,l,u)=>{e.useProgram(o),e.bindFramebuffer(e.FRAMEBUFFER,y),e.viewport(0,0,n,i),e.uniform2f(c.view,n,i),e.uniform3f(c.head,s,l,u),e.uniform3f(c.rot,t.yaw,t.pitch,t.roll),e.uniform4f(c.brow,t.browL,t.browR,t.knit,0),e.uniform4f(c.face,t.cheek,t.cornerL,t.cornerR,t.press),e.uniform4f(c.mouth,t.open,t.jaw,r,a),e.uniform3f(c.gaze,t.gazeX,t.gazeY,0),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.bindVertexArray(h),e.drawElements(e.TRIANGLES,p.length,e.UNSIGNED_SHORT,0),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null)}}}var c=-1.3,l=-1.5,u=160,d=210,f=8,p=.37,m=.92,h=`#version 300 es
precision highp float;
uniform vec2 u_view;
uniform float u_dpr;
uniform float u_time;
uniform float u_act;
uniform vec3 u_globe;
uniform vec2 u_spin;
uniform vec4 u_hover;
uniform vec3 u_head;
uniform vec3 u_grid;
uniform vec4 u_vis;
uniform sampler2D u_tex;
uniform float u_spark;
out vec4 v_col;
out float v_r;
out float v_aa;
const vec3 INK = vec3(0.914, 0.898, 0.871), WARM = vec3(1.0, 0.5, 0.32);
const vec2 LO = vec2(${c}, ${l}), SPAN = vec2(2.6, 3.4);
float hash(uint x) {
	x ^= x >> 16; x *= 0x7feb352du; x ^= x >> 15; x *= 0x846ca68bu; x ^= x >> 16;
	return float(x) / 4294967295.0;
}
float tone(vec2 q) {
	vec2 uv = (q - LO) / SPAN;
	vec4 c = texture(u_tex, vec2(uv.x, 1.0 - uv.y));
	float lum = clamp((max(c.r, max(c.g, c.b)) / max(c.a, 0.001) - 0.09) / 0.84, 0.0, 1.0);
	float fade = (1.0 - smoothstep(0.85, 1.25, length(vec2(q.x / 1.05, (q.y - 0.15) / 1.35)))) * (1.0 - smoothstep(1.15, 1.85, q.y));
	return c.a * (0.12 + 0.88 * lum) * fade * step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
}
void main() {
	uint id = uint(gl_VertexID);
	float fi = float(gl_VertexID);
	float seed = hash(id);
	float t = u_time;

	// Its place on the globe: a crowd, each speck wandering on its own path,
	// the latitudes turning at their own speeds.
	float G = u_grid.z;
	float g = mod(fi, G);
	float gy = 1.0 - (g + 0.5) / G * 2.0;
	float ga = g * 2.399963;
	vec3 ball = vec3(cos(ga) * sqrt(1.0 - gy * gy), gy, sin(ga) * sqrt(1.0 - gy * gy));
	float ph = seed * 6.2832;
	vec3 wander = vec3(sin(t * (0.21 + fract(seed * 7.1) * 0.3) + ph), sin(t * (0.17 + fract(seed * 3.7) * 0.26) + ph * 1.7), cos(t * (0.19 + fract(seed * 5.3) * 0.28) + ph * 2.3));
	vec3 b = normalize(ball + wander * 0.075) * (1.0 + 0.03 * sin(t * 0.6 + ball.y * 3.0) + (fract(seed * 29.0) - 0.5) * 0.05);
	// On a hover the same specks regroup as three tilted orbits.
	float h = u_hover.x;
	if (h > 0.001) {
		float which = floor(fract(seed * 11.3) * 3.0);
		float ang = hash(id ^ 0x5bd1e995u) * 6.2832 + t * (0.35 + which * 0.12) * (which == 1.0 ? -1.0 : 1.0);
		vec3 o = vec3(cos(ang), sin(ang), 0.0) * (0.78 + which * 0.13 + (fract(seed * 41.0) - 0.5) * 0.08);
		float tl = 1.05 * which - 1.05;
		o = vec3(o.x, o.y * cos(1.1), o.y * sin(1.1));
		o = vec3(o.x * cos(tl) + o.z * sin(tl), o.y, o.z * cos(tl) - o.x * sin(tl));
		b = mix(b, o, h * smoothstep(0.0, 1.0, h));
	}
	float sa = u_spin.x + ball.y * ball.y * 0.03 * t;
	float bx = b.x * cos(sa) + b.z * sin(sa);
	float bz0 = b.z * cos(sa) - b.x * sin(sa);
	float by = b.y * cos(u_spin.y) - bz0 * sin(u_spin.y);
	float bz = b.y * sin(u_spin.y) + bz0 * cos(u_spin.y);
	vec2 gs = u_globe.xy + vec2(bx, by) * u_globe.z;
	vec2 away = gs - u_hover.yz;
	gs += normalize(away + 0.001) * exp(-dot(away, away) / (u_globe.z * u_globe.z * 0.09)) * u_globe.z * 0.18 * h;
	float twinkle = 0.78 + 0.22 * sin(t * (0.8 + fract(seed * 13.7) * 1.6) + ph * 3.0);
	float globeA = step(fi, G - 0.5) * (0.1 + (bz + 1.0) * 0.38) * twinkle * u_vis.y;
	float globeD = 2.0 + (bz + 1.0) * 1.2;

	// Its place in the portrait: a cell of a fixed screen, offset row by row.
	float cols = u_grid.x, rows = u_grid.y;
	float row = floor(fi / cols);
	float col = fi - row * cols;
	float pitch = SPAN.x * u_head.z / cols;
	vec2 q = LO + vec2((col + 0.25 + mod(row, 2.0) * 0.5) / cols, (row + 0.5) / rows) * SPAN;
	// Each dot drifts around its place on its own slow path, and reads the
	// picture wherever it is, so the dots move but the portrait does not.
	float f1 = 0.35 + fract(seed * 3.1) * 0.5, f2 = 0.3 + fract(seed * 5.7) * 0.5;
	q += vec2(sin(t * f1 + ph), cos(t * f2 + ph * 1.7)) * DRIFT_ * pitch / u_head.z;
	vec2 hs = u_head.xy + q * u_head.z;
	float v = tone(q) * step(row, rows - 0.5);
	float under = 1.0 - 0.8 * smoothstep(u_vis.z - 30.0, u_vis.z + 150.0, hs.y);
	float headA = step(0.035, v) * u_vis.x * under;
	// A contrast curve, so the light side of the face is not one even field.
	float s = clamp((v - 0.1) / 0.85, 0.0, 1.0);
	// Its size breathes too, around the size the picture asks for.
	float swell = 0.82 + 0.36 * (0.5 + 0.5 * sin(t * (0.5 + fract(seed * 9.3) * 0.7) + ph * 2.0));
	float headD = 2.0 * DOT_ * sqrt(0.05 + 0.95 * s * s * (1.6 - 0.6 * s)) * pitch * swell;

	// The journey between them, each dot on its own schedule and arc.
	float st = seed * 0.45;
	float e = smoothstep(st, st + 0.5, u_act);
	vec2 way = hs - gs;
	vec2 at = mix(gs, hs, e) + vec2(-way.y, way.x) * sin(3.14159 * e) * (fract(seed * 17.3) - 0.5) * 0.22;
	float a = mix(globeA, headA, e);
	float d = mix(globeD, headD, e);
	float spark = step(fract(seed * 7.3 + t * 0.21 - q.y * 0.35), 0.02) * max(u_spark, sin(3.14159 * e) * 0.9) * step(fract(seed * 13.1), 0.5) * step(0.01, e);
	float size = (d + 2.0) * u_dpr;
	gl_PointSize = a < 0.004 ? 0.0 : size;
	gl_Position = a < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(at.x / u_view.x * 2.0 - 1.0, 1.0 - at.y / u_view.y * 2.0, 0.0, 1.0);
	v_col = vec4(mix(INK, WARM, spark) * a, a);
	v_r = 0.5 * d * u_dpr / size;
	v_aa = 0.7 / size;
}
`.replace(`DOT_`,String(p)).replace(`DRIFT_`,`0.2`),g=`#version 300 es
precision mediump float;
in vec4 v_col;
in float v_r;
in float v_aa;
out vec4 o;
void main() {
	float c = 1.0 - smoothstep(v_r - v_aa, v_r + v_aa, length(gl_PointCoord - 0.5));
	if (c < 0.01) discard;
	o = v_col * c;
}
`;function _(e){let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1});if(!t)return!1;let n=innerWidth<760,r=n?1400:2200,c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=new URLSearchParams(location.search),p=l.get(`avatar`),_=l.has(`yaw`)?Number(l.get(`yaw`)):null,v=l.has(`act`)?Number(l.get(`act`)):null,y=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)||console.error(t.getShaderInfoLog(r)),r},b=t.createProgram();if(t.attachShader(b,y(t.VERTEX_SHADER,h)),t.attachShader(b,y(t.FRAGMENT_SHADER,g)),t.linkProgram(b),!t.getProgramParameter(b,t.LINK_STATUS))return console.error(t.getProgramInfoLog(b)),!1;t.useProgram(b);let x=e=>t.getUniformLocation(b,e),S={view:x(`u_view`),dpr:x(`u_dpr`),time:x(`u_time`),act:x(`u_act`),globe:x(`u_globe`),spin:x(`u_spin`),hover:x(`u_hover`),head:x(`u_head`),grid:x(`u_grid`),spark:x(`u_spark`),vis:x(`u_vis`)};t.bindVertexArray(t.createVertexArray()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0);let C=!1,w=null,T=e=>{w=s(t,e,u,d),t.useProgram(b),t.bindTexture(t.TEXTURE_2D,w.tex),C=!0,q()},E=document.querySelector(`[data-orb-anchor]`),ee=E?.parentElement??null,D=document.querySelector(`.chat[data-variant="float"]`),O=D?.querySelector(`.launcher`),te=D?.querySelector(`.panel`),k=D?.querySelector(`.log`),A=D?.querySelector(`[data-avatar-toggle]`),j=!1;try{j=localStorage.getItem(`avatar`)===`off`}catch{}let M=()=>{A&&(A.textContent=j?`Show avatar`:`Hide avatar`)};M();let N=`dormant`,ne=0,re=`idle`,ie=`idle`,P=(e,t=0,n=`idle`)=>{N=e,ne=t?performance.now()+t:0,re=n,q()},F=0,I=0,ae=1,L=!1,oe=0,R=v??0,z=0,se=0,ce=!1,le=0,ue=0,de=.6,fe=[0,0,0],B=0,pe=!1,me=-1e4,he=-1e4,V=0,ge=0,_e=0,ve=-1e9,ye=-1e9,be=1,xe=-1e9,Se=1800,H=0,Ce=-1e9,U={...i},we=0,Te=0,Ee=0,W=0,De=0,Oe=()=>{ae=Math.min(n?2:1.5,devicePixelRatio||1),F=innerWidth,I=innerHeight,e.width=Math.round(F*ae),e.height=Math.round(I*ae),t.viewport(0,0,e.width,e.height)},G=()=>!!D?.classList.contains(`is-open`),ke=()=>C&&!j&&(!!p||!!D&&(L||G()||performance.now()<H)),K=(e,t,n)=>e+(t-e)*n,Ae=n=>{oe=0;let o=R>.001&&R<.999||B>.002&&B<.998;if(V&&n-V<31&&!o){oe=requestAnimationFrame(Ae);return}let s=Math.min(50,V?n-V:16);V=n;let l=ke(),d=E?.getBoundingClientRect(),h=!!(d&&d.bottom>0&&d.top<I&&d.width>0),g=F<760;if(p&&p in a)N=p;else if(!l)N=R>.05?`dissolving`:`dormant`;else if(N===`dormant`||N===`dissolving`)P(G()?`awakening`:`curious`,G()?900:0,`greeting`);else if(ne&&n>ne){let e=re;P(e,e===`greeting`?2600:0)}else ne||(N=G()?ie===`thinking`?`thinking`:document.activeElement?.id===`chat-input`||ie===`listening`?`listening`:`idle`:`curious`);let y=O?.getBoundingClientRect(),x=d&&h?d.left+d.width/2:y?y.left+y.width/2:F-40,T=d&&h?d.top+d.height/2:y?y.top+y.height/2:I-40,D=d&&h?Math.min(d.width,d.height)*.42:4,k=te&&!te.hidden?te.getBoundingClientRect():null,A=ee?.getBoundingClientRect(),j=!!(A&&A.bottom>I*.5&&A.top<I*.4),M=c?0:Math.sin(n*.0011),H=p?I+200:k?k.top+16:y?y.top-8:I,Oe=Math.max(40,(H-72)/2.9),q=g&&!p&&k,J=(p?Math.min(F,I)*.3:q?20:Math.min(Oe,g?Math.max(64,Math.min(F*.24,I*.11)):Math.max(96,Math.min(F*.118,I*.185,200)))*m)*(1+M*.003),Y=p?0:Math.max(0,Math.min(1,scrollY/(I*.7))),X=q?J:J*(1-(g?.62:.48)*Y),je=p?F/2:q?F-24-X*1.2:g?F*(.5+Y*.22):F*.78+Y*(F*.2-J*1.3-12),Me=A&&j?g?A.top+A.height*.2:(Math.max(A.top,64)+Math.min(A.bottom,I))/2:I*.44,Ne=p?I*.44:q?q.top-X*1.5:Math.max(72+X*1.42,Math.min(Me+Y*I,H-X*1.48))+M*1.1;!ce||R<.02?(z=je,se=Ne,ce=!0):(z=K(z,je,.12),se=K(se,Ne,.12)),(!W||Math.abs(J/De-1)>.25)&&(W=Math.round(Math.max(46,Math.min(52,2.6*J/(f*Math.max(.75,Math.min(1.2,J/150)))))),De=J);let Pe=Math.round(3.4/2.6*W/.866);R=v??(c?+!!l:Math.max(0,Math.min(1,R+(l?1:-1)*s*62e-5)));let Fe=L||N!==`idle`||n-ye<7e3;be=K(be,p?1:Fe?.9:.62,.03),c||(de+=s*12e-5*(1-R*.85)),le=K(le,ue,.04);let Ie=a[N],Z=Math.max(0,1-(n-ve)/2600),Q=c?1:Math.min(1,s*.003),Le=+!c,$=e=>Ie[e]??i[e];if(U.browL=K(U.browL,$(`browL`)+Le*.05*Math.sin(n*71e-5),Q),U.browR=K(U.browR,$(`browR`)+Le*.05*Math.sin(n*93e-5+2),Q),U.knit=K(U.knit,$(`knit`),Q),U.cheek=K(U.cheek,$(`cheek`),Q),U.cornerL=K(U.cornerL,$(`cornerL`)+Le*.03*Math.sin(n*53e-5+1),Q),U.cornerR=K(U.cornerR,$(`cornerR`),Q),U.open=K(U.open,$(`open`),Q),U.press=K(U.press,$(`press`),Q),U.jaw=K(U.jaw,$(`jaw`),Q),U.spark=K(U.spark,c?0:$(`spark`),.08),U.roll=K(U.roll,$(`roll`),Q),U.gazeX=K(U.gazeX,Ie.gazeX??ge*.9*Z+Te*1.2,Q*1.5),U.gazeY=K(U.gazeY,Ie.gazeY??_e*.7*Z+Ee*2,Q*1.5),!c&&!p&&n>we){let e=Math.random()<.4;Te=e?0:(Math.random()-.5)*.6,Ee=e?0:(Math.random()-.5)*.14,we=n+2400+Math.random()*4200}let Re=N===`idle`||N===`listening`||N===`curious`?1-Z:0;N===`explaining`&&!c&&n-Ce>2600+Math.sin(n)*600&&(Ce=n);let ze=n-Ce<620?Math.sin((n-Ce)/620*Math.PI)*.06:0;U.yaw=K(U.yaw,_??$(`yaw`)+Le*Math.sin(n*37e-5)*.03+ge*.4*Z+Te*Re,Q*.8),U.pitch=K(U.pitch,$(`pitch`)-ze-_e*.14*Z+Ee*Re+M*.006,Q),!c&&!p&&n>Se&&(xe=n,Se=n+(Math.random()<.18?320:2400+Math.random()*4800)),U.lid=K(U.lid,$(`lid`),Q*2);let Be=e=>{let t=n-xe-e;return t>0&&t<200?1-Math.abs(t/100-1)**1.5:0};if(w&&R>.001){let n=u/2.6;w.draw(U,Math.max(1-U.lid,Be(0)),Math.max(1-U.lid+.03,Be(14)),1.3*n,1.5*n,n),t.useProgram(b),t.viewport(0,0,e.width,e.height)}fe=[x,T,D],B=K(B,pe&&!c?1:0,pe?.07:.05),t.uniform2f(S.view,F,I),t.uniform1f(S.dpr,ae),t.uniform1f(S.time,c?0:n*.001),t.uniform1f(S.act,R),t.uniform3f(S.globe,x,T,D),t.uniform4f(S.hover,B,me,he,0),t.uniform2f(S.spin,de,.35+le),t.uniform3f(S.head,z,se,X),t.uniform3f(S.grid,W,Pe,r),t.uniform1f(S.spark,U.spark),t.uniform4f(S.vis,be*(1-Y*.3),h?g?.55:1:0,H,0),t.clear(t.COLOR_BUFFER_BIT),t.drawArrays(t.POINTS,0,C&&R>.001?Math.max(r,W*Pe):r),!c&&(l||h||R>.001)&&(oe=requestAnimationFrame(Ae))};function q(){V=0,oe||=requestAnimationFrame(Ae)}Oe(),q(),addEventListener(`resize`,()=>{Oe(),q()}),addEventListener(`scroll`,q,{passive:!0}),document.addEventListener(`visibilitychange`,()=>{document.hidden||q()});let J=0,Y=0;addEventListener(`pointermove`,e=>{ue=(e.clientY/innerHeight-.5)*.5,Math.hypot(e.clientX-J,e.clientY-Y)>90&&(J=e.clientX,Y=e.clientY,ge=Math.max(-1,Math.min(1,(e.clientX-z)/(innerWidth*.6))),_e=Math.max(-1,Math.min(1,(e.clientY-se)/(innerHeight*.6))),ve=performance.now()),me=e.clientX,he=e.clientY;let t=e.pointerType===`mouse`&&R<.05&&Math.hypot(e.clientX-fe[0],e.clientY-fe[1])<fe[2]*1.05;(t!==pe||t)&&(pe=t,q())},{passive:!0});let X=()=>{fetch(`/head-mesh.json`).then(e=>e.json()).then(T).catch(e=>console.error(e))};if(D){let e=!1;new MutationObserver(()=>{let t=G();ye=performance.now(),t&&!e&&P(`awakening`,900,`greeting`),!t&&e&&(H=performance.now()+900,P(`farewell`,900,`idle`)),e=t,q()}).observe(D,{attributes:!0,attributeFilter:[`class`]}),k&&new MutationObserver(e=>{for(let t of e)for(let e of t.addedNodes){if(!(e instanceof HTMLElement)||e.classList.contains(`typing`))continue;ye=performance.now();let t=e.textContent??``;if(e.classList.contains(`msg--visitor`))P(`acknowledging`,650);else if(e.classList.contains(`msg--assistant`)){let e=/\b(sorry|not sure|can't answer|cannot answer|don't know|do not know)\b/i.test(t);P(e?`uncertain`:`explaining`,Math.min(5200,900+t.length*20))}}}).observe(k,{childList:!0}),A?.addEventListener(`click`,()=>{j=!j;try{localStorage.setItem(`avatar`,j?`off`:`on`)}catch{}M(),q()}),`requestIdleCallback`in window?requestIdleCallback(X):setTimeout(X,600)}else p&&X();return O?.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&(L=!0,q())}),O?.addEventListener(`pointerleave`,()=>{L=!1,q()}),O?.addEventListener(`focus`,()=>{O.matches(`:focus-visible`)&&(L=!0,q())}),O?.addEventListener(`blur`,()=>{L=!1,q()}),document.addEventListener(`chat:state`,e=>{ie=e.detail.state,ie===`offline`&&P(`uncertain`,2400),q()}),document.addEventListener(`chat:cue`,e=>{let t=o[String(e.detail?.cue).toLowerCase()];t&&P(t,2400)}),!0}var v=document.querySelector(`[data-presence]`);v&&_(v);