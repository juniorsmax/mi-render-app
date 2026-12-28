import{C as g,S,_,l as w,p as i,s as a,t as o}from"./geometry-C8x0jsjk.js";import{F as s,M as c,c as l,g as u,h as d,i as f,m as h,o as m,p}from"./model-CB4bIHfK.js";import{a as e,n as t,o as n,s as ee}from"./finishes-yZsE4p40.js";import{At as y,Cr as te,Ct as b,Jn as ne,Kn as x,Kt as L,L as re,Ln as C,N as ie,Rt as ae,T,Tr as r,Tt as oe,U,Un as D,X,Y,Yn as se,ar as ce,at as le,bt as ue,c as de,et as A,jr as j,lt,m as tt,mr as nt,nr as rt,o as M,or as it,ot as at,p as N,st as ot,tr as st,u as ct,v,wr as F,wt as I,z}from"./three.core-BY9L7rMw.js";import{i as R,r as et}from"./points-B9TjuDwi.js";import{P,S as ut,_ as dt,c as en,h as tn,i as nn,n as rn,r as an,x as on}from"./library-DMeW_fIf.js";import{t as sn}from"./routes-Bwkkuy88.js";import{i as cn,r as ln}from"./three.module-BH7FZvpj.js";var un=new Map;function dn(e,t,n,r,i){if(un.has(e))return un.get(e);let a=document.createElement(`canvas`);a.width=t,a.height=n,r(a.getContext(`2d`),t,n);let o=new N(a);return o.wrapS=o.wrapT=C,o.repeat.set(1/i[0],1/i[1]),o.colorSpace=D,o.anisotropy=8,un.set(e,o),o}var B=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},er=(e,t)=>dn(e,1024,1024,(e,n,r)=>{let i=r/8;for(let r=0;r<8;r++){let a=-B(r+3)*500;for(let o=0;a<n;o++){let n=420+B(r*13+o)*180;e.fillStyle=t[Math.floor(B(r*7+o*3)*t.length)],e.fillRect(a,r*i,n,i),e.globalAlpha=.07,e.strokeStyle=`#3b2413`;for(let t=0;t<9;t++){let s=r*i+B(r*31+o*17+t)*i;e.beginPath(),e.moveTo(a,s),e.bezierCurveTo(a+n*.3,s+5,a+n*.6,s-5,a+n,s+2),e.stroke()}e.globalAlpha=.35,e.fillStyle=`#4a2f1b`,e.fillRect(a+n-1.5,r*i,1.5,i),a+=n}e.globalAlpha=.35,e.fillStyle=`#4a2f1b`,e.fillRect(0,r*i,n,1.5),e.globalAlpha=1}},[2.4,1.12]),tr=(e,t,n,r,i)=>dn(e,512,512,(e,i)=>{e.fillStyle=n,e.fillRect(0,0,i,i);let a=i/r;for(let n=0;n<r;n++)for(let i=0;i<r;i++)e.fillStyle=t[Math.floor(B(n*9+i*5+r)*t.length)],e.fillRect(n*a+1.5,i*a+1.5,a-3,a-3)},[i,i]),nr={oak:{label:t.oak,make:()=>er(`oak`,[`#cbb08e`,`#c3a681`,`#d2b999`,`#bb9d78`])},walnut:{label:t.walnut,make:()=>er(`walnut`,[`#8a5f41`,`#7d5438`,`#96694a`,`#74492f`])},tile:{label:t.tile,make:()=>tr(`tile`,[`#d9dddd`,`#d3d8d8`,`#dee1e1`],`#b4babb`,2,1.2)},dark:{label:t.dark,make:()=>tr(`dark`,[`#5d6469`,`#646b70`,`#575e63`],`#474d51`,2,1.2)},concrete:{label:t.concrete,make:()=>dn(`concrete`,512,512,(e,t)=>{e.fillStyle=`#b9b6b0`,e.fillRect(0,0,t,t);for(let n=0;n<700;n++)e.globalAlpha=.03,e.fillStyle=n%2?`#fff`:`#555`,e.beginPath(),e.arc(B(n)*t,B(n+999)*t,10+B(n+5)*50,0,7),e.fill();e.globalAlpha=1},[3,3])}},rr={white:{label:e.white,color:n.white},sand:{label:e.sand,color:n.sand},sage:{label:e.sage,color:n.sage},mist:{label:e.mist,color:n.mist},terra:{label:e.terra,color:n.terra},tilew:{label:e.tilew,make:()=>tr(`tilew`,[`#f4f5f4`,`#eff1f0`,`#f7f8f7`],`#cdd2d2`,4,.8)},tileg:{label:e.tileg,make:()=>tr(`tileg`,[`#7fa08c`,`#769783`,`#88a995`,`#6f907c`],`#d8ddd8`,4,.6)},brick:{label:e.brick,make:()=>dn(`brick`,512,512,(e,t)=>{e.fillStyle=`#c9bfb4`,e.fillRect(0,0,t,t);let n=t/8,r=t/2;for(let t=0;t<8;t++)for(let i=-1;i<2;i++)e.fillStyle=[`#a65f46`,`#b06a4f`,`#9a563f`,`#ab6349`][Math.floor(B(t*7+i*3+11)*4)],e.fillRect(i*r+(t%2?r/2:0)+4,t*n+4,r-8,n-8)},[.52,.56])},wood:{label:e.wood,make:()=>er(`oakw`,[`#cbb08e`,`#c3a681`,`#d2b999`])}},ir=new F;function V(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ir.copy(t),ir[r]=0,ir.normalize();let l=.5*o/(o+s),u=1-ir.angleTo(e)/c;return Math.sign(ir[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ar=class e extends de{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,h=u.length/6,m=new F,p=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/h)){case 0:m.set(1,0,0),f[a+0]=V(m,c,`z`,`y`,i,n),f[a+1]=1-V(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-V(m,c,`z`,`y`,i,n),f[a+1]=1-V(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-V(m,c,`x`,`z`,i,e),f[a+1]=V(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-V(m,c,`x`,`z`,i,e),f[a+1]=1-V(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-V(m,c,`x`,`y`,i,e),f[a+1]=1-V(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=V(m,c,`x`,`y`,i,e),f[a+1]=1-V(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},or=new Map,H=(e,t={})=>{let n=e+JSON.stringify(t);return or.has(n)||or.set(n,new y({color:e,roughness:.75,metalness:0,...t})),or.get(n)},sr=`#ad8c69`,cr=`#8b9aa3`,E=`#f3f4f4`,lr=`#c3c8cb`,ur=`#23292e`,dr=`#e9e5dd`;function W(e,t,n,r,i,a,o,s,c=.02){let l=Math.min(c,t/2.2,n/2.2,r/2.2),u=new I(l>.004?new ar(t,n,r,2,l):new de(t,n,r),s);return u.position.set(i,a,o),u.castShadow=u.receiveShadow=!0,e.add(u),u}function G(e,t,n,r,i,a,o,s,c=0){let l=new I(new T(t,n,r,28),s);return l.position.set(i,a,o),l.rotation.x=c,l.castShadow=l.receiveShadow=!0,e.add(l),l}var ei={bed(e,t,n,r){let i=Math.max(.35,Math.min(n,.6));W(e,t,i*.5,r,0,i*.25,0,H(sr)),W(e,t-.04,i*.5,r-.06,0,i*.75,.01,H(E),.06),W(e,t+.01,.06,r*.62,0,i+.01,r*.18,H(cr),.03),W(e,t,.95,.06,0,.475,-r/2+.03,H(sr));let a=t>1.1?2:1,o=(t-.2)/a;for(let n=0;n<a;n++)W(e,o-.06,.13,.36,-t/2+.1+o*(n+.5),i+.06,-r/2+.3,H(dr),.06)},sofa(e,t,n,r){let i=t>1.7?3:2,a=(t-.32)/i,o=H(cr);W(e,t,.24,r,0,.18,0,o,.04),W(e,t-.32,n-.3,.22,0,.3+(n-.3)/2,-r/2+.11,o,.07);for(let n of[-1,1])W(e,.16,.56,r,n*(t/2-.08),.33,0,o,.06);for(let n=0;n<i;n++)W(e,a-.02,.17,r-.26,-t/2+.16+a*(n+.5),.39,.12,H(`#97a5ad`),.05)},chair(e,t,n,r){let i=.035,a=H(sr);W(e,t,.04,r,0,.45,0,H(`#d8d2c6`),.02),W(e,t,.32,.03,0,n-.17,-r/2+.02,a);for(let o of[-1,1])W(e,i,n-.02,i,o*(t/2-i),n/2,-r/2+i/2+.01,a,0),W(e,i,.44,i,o*(t/2-i),.22,r/2-i,a,0)},table(e,t,n,r){let i=H(sr);W(e,t,.035,r,0,n-.018,0,i,.012);for(let a of[-1,1])for(let o of[-1,1])W(e,.05,n-.035,.05,a*(t/2-.05),(n-.035)/2,o*(r/2-.05),i,0)},storage(e,t,n,r){let i=H(n>1.3?`#e6e3dc`:`#dcd8cf`),a=Math.max(1,Math.round(t/.5));W(e,t,n,r,0,n/2,0,i,.008);for(let i=0;i<a;i++)W(e,t/a-.008,n-.09,.012,-t/2+t/a*(i+.5),n/2+.03,r/2+.004,H(`#efece6`),0),W(e,.012,Math.min(.2,n*.3),.014,-t/2+t/a*(i+1)-.05,n>1.3?1.05:n-.2,r/2+.016,H(lr),0);n>.8&&n<1&&W(e,t,.03,r+.02,0,n+.005,.01,H(`#5b6166`,{roughness:.4}),0)},television(e,t,n){W(e,t,n,.045,0,n/2,0,H(ur,{roughness:.25}),.008),W(e,t-.03,n-.03,.004,0,n/2,.024,H(`#0c1116`,{roughness:.12}),0)},refrigerator(e,t,n,r){W(e,t,n,r,0,n/2,0,H(lr,{roughness:.35,metalness:.5}),.012),W(e,t,.008,.006,0,n*.4,r/2+.001,H(ur),0);for(let i of[n*.3,n*.6])W(e,.018,.3,.025,-t/2+.06,i,r/2+.02,H(`#8f969a`,{metalness:.6,roughness:.3}),0)},stove(e,t,n,r){W(e,t,n,r,0,n/2,0,H(`#e2e4e4`),.006),W(e,t,.012,r,0,n+.012,0,H(`#15191c`,{roughness:.1}),0);for(let i of[-1,1])for(let a of[-1,1])G(e,.075,.075,.003,i*t*.23,n+.02,a*r*.22,H(`#3a4147`));W(e,t-.08,n*.5,.01,0,n*.42,r/2+.004,H(`#1d2226`,{roughness:.15}),0)},oven(e,t,n,r){W(e,t,n,r,0,n/2,0,H(lr),.006),W(e,t-.08,n*.6,.01,0,n*.42,r/2+.004,H(`#1d2226`,{roughness:.15}),0)},dishwasher(e,t,n,r){W(e,t,n,r,0,n/2,0,H(E),.01),W(e,t,.09,.012,0,n-.06,r/2+.004,H(`#cfd4d6`),0)},washerDryer(e,t,n,r){W(e,t,n,r,0,n/2,0,H(E),.015),G(e,.19,.19,.02,0,n*.47,r/2+.005,H(`#b9c0c4`),Math.PI/2),G(e,.145,.145,.024,0,n*.47,r/2+.008,H(`#2d3840`,{roughness:.1}),Math.PI/2)},sink(e,t,n,r){W(e,t,n-.1,r-.02,0,(n-.1)/2,-.01,H(`#dcd8cf`),.006),W(e,t+.01,.1,r,0,n-.05,0,H(E,{roughness:.25}),.02),G(e,1,.8,.02,0,n+.001,.02,H(`#ccd3d6`,{roughness:.2})).scale.set(t*.32,1,r*.3),G(e,.012,.012,.18,0,n+.09,-r/2+.05,H(lr,{metalness:.8,roughness:.2}))},toilet(e,t,n,r){let i=H(E,{roughness:.2});W(e,t,n,.17,0,n/2,-r/2+.085,i,.03),G(e,1,.7,.4,0,.2,.08,i).scale.set(t/2-.01,1,r/2-.09),G(e,1,1,.03,0,.415,.08,H(`#fbfbfb`,{roughness:.15})).scale.set(t/2,1,r/2-.08)},bathtub(e,t,n,r){let i=H(E,{roughness:.2});W(e,t,n*.35,r,0,n*.175,0,i);for(let a of[-1,1])W(e,t,n,.06,0,n/2,a*(r/2-.03),i,.02),W(e,.06,n,r,a*(t/2-.03),n/2,0,i,.02)},shower(e,t,n,r){W(e,t,.04,r,0,.02,0,H(E,{roughness:.3}),.01),W(e,.012,1.9,r,t/2,.97,0,H(`#bcd8e3`,{transparent:!0,opacity:.28,roughness:.05}),0)},split(e,t,n,r){W(e,t,n,r,0,n/2,0,H(`#fbfbfb`,{roughness:.3}),.05),W(e,t-.08,.035,.03,0,.045,r/2-.03,H(`#5b6368`),.005)},duct(e,t,n,r){W(e,t,n,r,0,n/2,0,H(`#aeb6ba`,{metalness:.45,roughness:.4}),.005)},outdoor(e,t,n,r){W(e,t,n,r,0,n/2,0,H(`#e8e9e6`),.02),G(e,n*.4,n*.4,.012,-t/8,n/2,r/2+.004,H(`#4a5257`),Math.PI/2)},boiler(e,t,n,r){let i=Math.min(t,r)/2;G(e,i,i,n,0,n/2,0,H(E,{roughness:.3}))},stairs(e,t,n,r){let i=Math.max(3,Math.round(r/.27));for(let a=0;a<i;a++)W(e,t,n/i*(a+1),r/i,0,n/i*(a+1)/2,r/2-r/i*(a+.5),H(`#cbc4b8`),0)},column(e,t,n,r){W(e,t,n,r,0,n/2,0,H(`#dedcd7`),0)}};function ti(e){let t=new U;return(ei[e.category]??((e,t,n,r)=>W(e,t,n,r,0,n/2,0,H(`#c9c4ba`))))(t,e.w,e.h,e.d),t.position.set(e.x,e.y??0,e.z),t.rotation.y=-e.rot,t.userData={type:`object`,id:e.id},t}var ni=new F(0,1,0),ri=(e,t)=>new F(e[0],t,e[1]),K=null;function ii(){if(K)return K;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=4,e.height=32;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,32);return n.addColorStop(0,`#6d6d6d`),n.addColorStop(.5,`#ffffff`),n.addColorStop(1,`#6d6d6d`),t.fillStyle=n,t.fillRect(0,0,4,32),K=new N(e),K.wrapS=K.wrapT=C,K.colorSpace=D,K.anisotropy=4,K}var ai={elec:{rough:.7,rib:!0},datos:{rough:.7,rib:!0},camaras:{rough:.7,rib:!0},control:{rough:.7,rib:!0},agua:{rough:.35},desague:{rough:.45},aire:{rough:.3,metal:.75},suelo:{rough:.5},clima:{rough:.45}},oi={"n-supply":[.4,.17,.03],"n-return":[.6,.03,.3]};function si(e,t,{thick:n=1,only:r=null}={}){let i=new U,a=[];i.name=`nets`;for(let e of t)for(let t of e.runs??[]){if(r&&r!==`${e.net}:${t.key}`)continue;let o=Math.max(.004,t.d/2e3*(t.d>90?1+(n-1)*.15:n)),s=[],c=ai[e.net],l=(t.off??0)*(n>1?1.35:1),u=e=>[e[0]+l,e[1]+l],d=e=>t.ys?.[e]??[t.y,t.y],f=(e,n)=>{let r=e.distanceTo(n);if(r<.01)return;let i=new T(o,o,r,t.d>90?20:10,1,!0),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setY(e,a.getY(e)*Math.max(1,Math.round(r/.012)));i.applyQuaternion(new L().setFromUnitVectors(ni,n.clone().sub(e).normalize()));let c=e.clone().lerp(n,.5);i.translate(c.x,c.y,c.z),s.push(i)},h=(e,n)=>{let r=e.distanceTo(n),i=new de(t.rect[0],t.rect[1],r+t.rect[0]);i.rotateY(Math.atan2(n.x-e.x,n.z-e.z));let a=e.clone().lerp(n,.5);i.translate(a.x,a.y,a.z),s.push(i)},m=(e,t=1.12)=>{let n=new rt(o*t,10,8);n.translate(e.x,e.y,e.z),s.push(n)};for(let[e,[n,r]]of t.segs.entries()){let[i,a]=d(e),o=ri(u(n),i),s=ri(u(r),a);t.rect?h(o,s):(f(o,s),m(o),m(s))}for(let[e,n,r]of t.drops){let t=ri(u(e),n),i=ri(u(e),r);f(t,i),m(t),m(i,1.05)}if(!s.length)continue;let p=P(s);s.forEach(e=>e.dispose());let g=new y({color:t.color??e.color,roughness:c.rough,metalness:t.rect?.55:c.metal??0,emissive:t.color??e.color,emissiveIntensity:.12,...c.rib?{map:ii()}:{}}),S=new I(p,g);if(S.castShadow=!1,S.userData={type:`run`,net:e.net,key:t.key,name:t.name,info:t.info},i.add(S),a.push(S),t.wrap){let e=s.length&&P(t.segs.map(([e,t],n)=>{let[r,i]=d(n),a=ri(u(e),r),s=ri(u(t),i),c=a.distanceTo(s),l=new T(o*1.75,o*1.75,Math.max(.01,c),12,1,!0);l.applyQuaternion(new L().setFromUnitVectors(ni,s.clone().sub(a).normalize()));let f=a.lerp(s,.5);return l.translate(f.x,f.y,f.z),l}));if(e){let t=new I(e,new y({color:`#5a6168`,transparent:!0,opacity:.35,roughness:.95,depthWrite:!1}));i.add(t)}}}let o=t.find(e=>e.net===`elec`);if(o&&!r)for(let t of e.objects.filter(e=>e.category===`n-switch`))ci(i,[t.x,o.z+.02,t.z],[.14,.1,.05],`#e7e3d8`,t.rot);for(let n of t)for(let t of e.objects)if(et(t)&&R(t.category).net===n.net){let e=R(t.category),r=e.y===`top`,o=rn[t.category],s=e.root&&n.net!==`desague`&&!o,c=-Math.sin(t.rot||0),l=Math.cos(t.rot||0),u=o?.03:0,d=ci(i,[t.x-c*u,(t.y??.3)+(r?.015:0),t.z-l*u],o?[o[1]+.02,o[2]+.02,.03]:oi[t.category]??(r?[.09,.03,.09]:s?[.3,.34,.09]:[.085,.085,.05]),n.color,t.rot);d.userData={type:`point`,id:t.id},a.push(d)}return i.userData.pick=a,i}function ci(e,t,n,r,i=0){let a=new I(new de(...n),new y({color:r,roughness:.55}));return a.position.set(...t),a.rotation.y=-i,e.add(a),a}cn.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new te(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},ln.line={uniforms:nt.merge([cn.common,cn.fog,cn.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var li=class extends x{constructor(e){super({type:`LineMaterial`,uniforms:nt.clone(ln.line.uniforms),vertexShader:ln.line.vertexShader,fragmentShader:ln.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},ui=new M,di=new F,ea=class extends Y{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new z([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new z([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new X(t,6,1);return this.setAttribute(`instanceStart`,new A(n,3,0)),this.setAttribute(`instanceEnd`,new A(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new X(t,6,1);return this.setAttribute(`instanceColorStart`,new A(n,3,0)),this.setAttribute(`instanceColorEnd`,new A(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new j(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new M);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ui.setFromBufferAttribute(t),this.boundingBox.union(ui))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new st),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)di.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(di)),di.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(di));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}},ta=new r,na=new F,ra=new F,q=new r,J=new r,k=new r,ia=new F,aa=new b,O=new at,oa=new F,sa=new M,ca=new st,Z=new r,Q,la;function ua(e,t,n){return Z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Z.multiplyScalar(1/Z.w),Z.x=la/n.width,Z.y=la/n.height,Z.applyMatrix4(e.projectionMatrixInverse),Z.multiplyScalar(1/Z.w),Math.abs(Math.max(Z.x,Z.y))}var da=class extends I{constructor(e=new ea,t=new li({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)na.fromBufferAttribute(t,e),ra.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+na.distanceTo(ra);let i=new X(r,2,1);return e.setAttribute(`instanceDistanceStart`,new A(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new A(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;la=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),ca.copy(o.boundingSphere).applyMatrix4(a),c=n?la*.5:ua(r,Math.max(r.near,ca.distanceToPoint(Q.origin)),s.resolution),ca.radius+=c,Q.intersectsSphere(ca)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),sa.copy(o.boundingBox).applyMatrix4(a),l=n?la*.5:ua(r,Math.max(r.near,sa.distanceToPoint(Q.origin)),s.resolution),sa.expandByScalar(l),Q.intersectsBox(sa)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){O.start.fromBufferAttribute(i,r),O.end.fromBufferAttribute(a,r),O.applyMatrix4(n);let o=new F,s=new F;Q.distanceSqToSegment(O.start,O.end,s,o),s.distanceTo(o)<la*.5&&t.push({point:s,pointOnLine:o,distance:Q.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Q.at(1,k),k.w=1,k.applyMatrix4(t.matrixWorldInverse),k.applyMatrix4(r),k.multiplyScalar(1/k.w),k.x*=i.x/2,k.y*=i.y/2,k.z=0,ia.copy(k),aa.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(q.fromBufferAttribute(s,t),J.fromBufferAttribute(c,t),q.w=1,J.w=1,q.applyMatrix4(aa),J.applyMatrix4(aa),q.z>u&&J.z>u)continue;if(q.z>u){let e=q.z-J.z,t=(q.z-u)/e;q.lerp(J,t)}else if(J.z>u){let e=J.z-q.z,t=(J.z-u)/e;J.lerp(q,t)}q.applyMatrix4(r),J.applyMatrix4(r),q.multiplyScalar(1/q.w),J.multiplyScalar(1/J.w),q.x*=i.x/2,q.y*=i.y/2,J.x*=i.x/2,J.y*=i.y/2,O.start.copy(q),O.start.z=0,O.end.copy(J),O.end.z=0;let o=O.closestPointToPointParameter(ia,!0);O.at(o,oa);let l=ue.lerp(q.z,J.z,o),d=l>=-1&&l<=1,f=ia.distanceTo(oa)<la*.5;if(d&&f){O.start.fromBufferAttribute(s,t),O.end.fromBufferAttribute(c,t),O.start.applyMatrix4(a),O.end.applyMatrix4(a);let r=new F,i=new F;Q.distanceSqToSegment(O.start,O.end,i,r),n.push({point:i,pointOnLine:r,distance:Q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(ta),this.material.uniforms.resolution.value.set(ta.z,ta.w))}},$={bg:`#0a1220`,line:`#4fe3ff`,wall:`#1d6f8f`,floor:`#0d1c2b`,soft:`#2a7f9c`,thing:`#37b6d8`,hole:`#4fd0ee`,grid:`#1b3a52`,glass:.12,cap:.3,dark:!0,glow:!0,all:!0,prices:`net`},eo={neon:$,blue:{bg:`#123f7c`,line:`#ffffff`,wall:`#5f93d6`,floor:`#17498c`,soft:`#a9c8f0`,thing:`#7ea8dd`,hole:`#d5e5fa`,grid:`#2c5fa3`,glass:.1,cap:.4,width:.8,dark:!0,all:!0,prices:null},tech:{bg:`#f4f6f8`,line:`#6d7c88`,wall:`#a9b7c2`,floor:`#ffffff`,soft:`#b4bfc8`,thing:`#cdd5db`,hole:`#93a1ac`,grid:`#dbe2e7`,glass:.12,cap:.4,width:.75,all:!0,prices:`net`},heat:{bg:`#f7f5f2`,line:`#8a7a70`,wall:`#cfc4bc`,floor:`#ffffff`,soft:`#b3a79f`,thing:null,hole:null,grid:`#e6dfd8`,glass:.3,cap:.9,cut:.9,width:.7,all:!1,prices:`room`}},to={elec:`#c98500`,agua:`#1f6fd6`,desague:`#8a5a2b`,aire:`#0f9b7a`,clima:`#0b93c4`,datos:`#7650d8`,camaras:`#cf2f75`,control:`#6b8f12`,suelo:`#d94a1e`},no={elec:`#ffd24a`,agua:`#7fd4ff`,desague:`#ffb27a`,aire:`#8dffd0`,clima:`#d3f3ff`,datos:`#d7c2ff`,camaras:`#ff9cc7`,control:`#d6ff7a`,suelo:`#ff9b7a`},ro=(e,t)=>(t===`neon`?oo:t===`blue`?no:to)[e],io=[`#fdebd0`,`#f9c88b`,`#f29b54`,`#dd6530`,`#a93a1c`];function ao(e){let t=Math.max(0,Math.min(1,e))*(io.length-1),n=Math.min(io.length-2,Math.floor(t));return new v(io[n]).lerp(new v(io[n+1]),t-n).getStyle()}var oo={elec:`#ffc21a`,agua:`#3f9bff`,desague:`#c98a56`,aire:`#2fe0b8`,clima:`#5fd8ff`,datos:`#a98bff`,camaras:`#ff5fa2`,control:`#b6f03a`,suelo:`#ff6a3d`},so={"#8a63c9":`#b78cff`,"#c9743a":`#ff9a4d`,"#4d8f6b":`#6fe0a0`},co={value:0},lo=(e,t,n,r)=>{let i=new ea;i.setPositions(e);let a=new da(i,new li({color:t,linewidth:n,transparent:!0,opacity:r,depthWrite:!1,toneMapped:!1}));return a.raycast=()=>{},a};function uo(e,t=$.line,n=1,r=!0){let i=new U;if(!e.length)return i;let a=new Float32Array(e);if(!r){let e=lo(a,t,1.5*n,.95);return e.renderOrder=3,i.add(e),i}let o=lo(a,t,5*n,.1),s=lo(a,t,1.2*n,.8);return o.renderOrder=2,s.renderOrder=3,i.add(o,s),i}function es(e,t,n,r=25){let i=new ie(e,r),a=i.attributes.position,o=new F;for(let e=0;e<a.count;e++)o.fromBufferAttribute(a,e),t&&o.applyMatrix4(t),n.push(o.x,o.y,o.z);return i.dispose(),n}var ts=(e=$.wall,t=.13)=>new oe({color:e,transparent:!0,opacity:t,depthWrite:!1,side:2,toneMapped:!1});function ns(e,t,n,r,i=.62){return new x({transparent:!0,depthWrite:!r,side:r?2:0,toneMapped:!1,uniforms:{color:{value:new v(e)},root:{value:t},dir:{value:n},t:co,base:{value:r?.34:.82},dim:{value:1},soft:{value:i}},vertexShader:`varying vec3 w; varying vec3 n; varying vec3 e; void main(){ vec4 p = modelMatrix * vec4(position, 1.0); w = (vec4(position, 1.0)).xyz; n = normalize(mat3(modelMatrix) * normal); e = normalize(cameraPosition - p.xyz); gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`uniform vec3 color; uniform vec3 root; uniform float dir; uniform float t; uniform float base; uniform float dim; uniform float soft; varying vec3 w; varying vec3 n; varying vec3 e;
      void main(){ float d = abs(w.x - root.x) + abs(w.y - root.y) + abs(w.z - root.z), f = fract(d / 1.7 - t * 0.55 * dir); f = dir > 0.0 ? f : 1.0 - f;
        float pulse = smoothstep(0.55, 0.97, f) * (1.0 - smoothstep(0.97, 1.0, f)), rim = pow(1.0 - abs(dot(n, e)), 2.0);
        gl_FragColor = vec4(mix(color * 0.78, vec3(1.0), pulse * soft + rim * 0.12) * dim, base + pulse * 0.4 + rim * 0.18);
        #include <colorspace_fragment>
      }`})}var rs={elec:`n-panel`,agua:`n-water`,desague:`n-stack`,aire:`n-shunt`,datos:`n-rtr`,camaras:`n-nvr`,control:`n-hub`,suelo:`n-manifold`};function is(e,t,n,r=`neon`){let i=[];if(!eo[r].glow)return function(e,t,n,r){let i=eo[r],a=[];for(let o of e.children){let e=o.userData;if(e.type===`run`){let t=n.find(t=>t.net===e.net).runs.find(t=>t.key===e.key),s=e.net===`agua`&&/caliente/i.test(t.name),c=t.rect?t.back?i.dark?`#c9a8ff`:`#7650d8`:ro(`clima`,r):s?i.dark?`#ff8a7a`:`#d3322a`:ro(e.net,r);o.material=new y({color:c,roughness:.6,emissive:c,emissiveIntensity:.12,transparent:!!t.rect,opacity:t.rect?.62:1,depthWrite:!t.rect}),o.material.userData.o=o.material.opacity,t.rect&&es(o.geometry,null,a)}else if(e.type===`point`){let n=t.objects.find(t=>t.id===e.id);o.material=new oe({color:ro(n?os(n.category):`datos`,r),toneMapped:!1})}else o.visible=!1}if(a.length){let t=uo(a,i.line,.7,!1);t.userData.flat=!0,e.add(t)}}(e,t,n,r);for(let r of e.children){let e=r.userData;if(e.type===`run`){let a=n.find(t=>t.net===e.net).runs.find(t=>t.key===e.key),o=so[a.color]??([`agua`,`elec`,`datos`].includes(e.net)&&a.color?new v(a.color).offsetHSL(0,.15,.16).getStyle():a.color?new v(a.color).offsetHSL(0,.2,.18).getStyle():oo[e.net]),s=t.objects.find(t=>t.category===rs[e.net])??t.objects.find(e=>e.category===`duct`||e.category===`outdoor`),c=s?new F(s.x,s.y??0,s.z):new F,l=e.net===`desague`||a.back||e.net===`aire`||a.kind===`agua`;r.material=ns(a.rect?a.back?`#a77bff`:oo.clima:e.net===`agua`?/caliente/i.test(a.name)?`#ff5a4d`:oo.agua:o,c,l?-1:1,!!a.rect,a.rect?.45:a.d>60?.26:.62),r.renderOrder=a.rect?4:5,a.rect&&es(r.geometry,null,i)}else if(e.type===`point`){let n=t.objects.find(t=>t.id===e.id);r.material=new oe({color:oo[n&&os(n.category)]??$.line,toneMapped:!1}),r.renderOrder=6}else r.visible=!1}if(i.length){let t=uo(i,`#c9f4ff`,.7);t.userData.flat=!0,e.add(t)}}var as={panel:`elec`,light:`elec`,switch:`elec`,socket:`elec`,socket5:`elec`,power:`elec`,wash:`elec`,ac:`elec`,heat:`elec`,dry:`elec`,smoke:`elec`,water:`agua`,stack:`desague`,shunt:`aire`,extract:`aire`,intake:`aire`,hood:`aire`,supply:`clima`,return:`clima`,thermo:`clima`,manifold:`suelo`,nvr:`camaras`,cam:`camaras`,pir:`camaras`,contact:`camaras`,siren:`camaras`,keypad:`camaras`,hub:`control`,pres:`control`,win:`control`,acgate:`control`,relay:`control`,meter:`control`,off:`control`,plug:`control`},os=e=>as[e.slice(2)]??`datos`;function ss(e,t=$.thing,n=.62,r=!0,i=$.soft){let a=[];e.updateMatrixWorld(!0);let o=e.matrixWorld.clone().invert(),s=new b,c=[];e.traverse(e=>{e.isMesh&&c.push(e)});for(let e of c)e.material=ts(r?i:t,r?.1:.07),s.multiplyMatrices(o,e.matrixWorld),e.geometry.attributes.position.count<4e3&&es(e.geometry,s,a,32),e.castShadow=e.receiveShadow=!1;return uo(a,t,n,r)}function cs({outline:e,net3d:t},n){let r=eo[n],i=new U,a=[];for(let t of e)t.forEach((e,n)=>{let r=t[(n+1)%t.length];a.push(e[0],0,e[1],r[0],0,r[1])});return i.add(uo(a,r.soft,.7,!!r.glow)),t&&(t.traverse(e=>{e.userData.type===`point`&&(e.visible=!1),e.isMesh&&e.material?.uniforms?.base?(e.material=e.material.clone(),e.material.uniforms.t=co,e.material.uniforms.dim.value=.62,e.material.uniforms.base.value*=.6):e.isMesh&&e.material?.emissive&&(e.material=e.material.clone(),e.material.transparent=!0,e.material.opacity=.5),e.userData={ghost:!0}}),i.add(t)),i}var ls=e=>e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length];return Math.abs((t[0]-r[0])*(i[1]-t[1])-(t[1]-r[1])*(i[0]-t[0]))>.02});function us(e,t=$.grid){let n=[],r=Math.ceil(e);for(let e=-r;e<=r;e+=1)n.push(e,0,-r,e,0,r,-r,0,e,r,0,e);let i=new lt(new ct().setAttribute(`position`,new z(n,3)),new ot({color:t,transparent:!0,opacity:t===$.grid?.35:.7,toneMapped:!1}));return i.raycast=()=>{},i}function ds({title:e,text:t,light:n=!1,color:r=n?`#1a2229`:$.line}){let i=document.createElement(`canvas`),a=i.getContext(`2d`),o=`600 34px Inter, Arial, sans-serif`,s=`800 46px Inter, Arial, sans-serif`;a.font=o;let c=a.measureText(e).width;a.font=s;let l=t?a.measureText(t).width:0;i.width=Math.ceil(Math.max(c,l))+56,i.height=t?124:72,a.fillStyle=n?`rgba(255,255,255,.96)`:`rgba(7,18,30,.9)`,a.strokeStyle=r,a.lineWidth=3,a.beginPath(),a.roundRect(3,3,i.width-6,i.height-6,18),a.fill(),a.stroke(),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=n?`#1a2229`:`#eaf7ff`,a.font=o,a.fillText(e,i.width/2,36),t&&(a.fillStyle=r,a.font=s,a.fillText(t,i.width/2,85));let u=new N(i);u.colorSpace=D;let d=new ce(new it({map:u,depthTest:!1,sizeAttenuation:!1,toneMapped:!1}));return d.userData={k:i.width/i.height,tall:t?1:.58},d.renderOrder=20,d}var ec=class{constructor(){this.group=new U,this.list=[]}set(e){this.clear();for(let t of e){let e=ds({...t,light:this.light}),n=new le(new ct().setAttribute(`position`,new z(new Float32Array(6),3)),new ot({color:t.color??(this.light?`#5d6a75`:$.line),transparent:!0,opacity:.7,depthTest:!1,toneMapped:!1}));n.renderOrder=19,n.frustumCulled=!1,this.group.add(n,e),this.list.push({s:e,l:n,at:new F(...t.at),room:t.room})}}clear(){for(let{s:e,l:t}of this.list)e.material.map.dispose(),e.material.dispose(),t.geometry.dispose(),t.material.dispose();this.group.clear(),this.list=[]}layout(e,t,n,{top:r=.1,bottom:i=.2,inside:a=!1}={}){let o=t/n<.7?.05:.064,s=Math.tan(e.fov*Math.PI/360),c=[],l=new F,u=this.list.map(t=>(l.copy(t.at).project(e),{t,x:l.x,y:l.y,z:l.z})).sort((e,t)=>e.y-t.y);for(let t of u){let{s:n,l:u,at:d}=t.t,f=o*n.userData.tall,h=f*n.userData.k/e.aspect,m=t.z>1||Math.abs(t.x)>1.15||t.y<-1.2||t.y>1.2;if(n.visible=u.visible=!m,m)continue;let p=Math.max(-1+h+.02,Math.min(1-h-.02,t.x)),g=Math.max(t.y+f+(a?.02:.1),-1+i*2+f),S=0,_=()=>c.find(e=>Math.abs(e.x-p)<e.w+h+.012&&Math.abs(e.y-g)<e.h+f+.012);for(let e=_();e&&S<30;e=_(),S++)g=e.y+e.h+f+.014;if(g+f>1-r*2){n.visible=u.visible=!1;continue}c.push({x:p,y:g,w:h,h:f}),n.scale.set(f*n.userData.k*s*2,f*s*2,1).multiplyScalar(1),n.position.set(p,g,t.z).unproject(e);let ee=u.geometry.attributes.position,y=l.set(p,g-f,t.z).unproject(e);ee.setXYZ(0,d.x,d.y,d.z),ee.setXYZ(1,y.x,y.y,y.z),ee.needsUpdate=!0}}},tc=e=>{let t=e=>e.map(([e,t])=>new te(e,-t)),n=e=>e.length>1&&e[0][0]===e[e.length-1][0]&&e[0][1]===e[e.length-1][1]?e.slice(0,-1):e,r=new ne(t(n(e[0])));return r.holes=e.slice(1).map(e=>new ae(t(n(e)))),r},nc=e=>e.rotateX(-Math.PI/2);function rc(e,{cut:t=1/0,wallColor:n=`#f4f3f0`,ceiling:r=!1,furniture:a=!0,style:c=`normal`,nets:u=null,models:g=!0,thick:S=1,only:_=null,tower:te=null,every:b=!1,heat:ne=null}={}){let x=c===`xray`,L=c===`lines`,C=eo[c]??null,ae=c===`white`,T=[];C&&(g=!1);let w=new U,D=Math.max(2,...(l(e).rooms.length?l(e):e).rooms.map(e=>e.height)),X=Math.min(D,t,!r&&C?.cut||1/0),Y=new y({name:`pared`,color:n,roughness:.92}),ce=new y({name:`corte`,color:`#39434b`,roughness:.9});if(x)for(let e of[Y,ce])Object.assign(e,{transparent:!0,opacity:.16,depthWrite:!1,color:new v(`#5b7f95`)});if(L)for(let e of[Y,ce])Object.assign(e,{color:new v(`#ffffff`),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});C&&(Y=ts(C.wall,C.glass),ce=ts(C.line,C.cap));let le=r?[Y,Y]:[ce,Y],ue=[],A=new Set,j=new Set,nt=e=>{if(L)return new y({color:`#fff`});if(C)return new oe({color:ne?.[e.id]??C.floor,transparent:!0,opacity:C.dark?.72:.94,toneMapped:!1});if(dt(e.floor)){j.add(e.floor);let t=ut(e.floor,`suelo:${e.floor}`);if(t)return t;A.add(e.floor)}let t=nr[e.floor]?e.floor:ee(e.name);return new y({name:`suelo:${t}`,map:nr[t].make(),roughness:.7})},rt=new U;rt.name=`floors`;for(let t of e.rooms){let e=nc(new se(tc([t.points]))),n=new I(e,nt(t));if(n.receiveShadow=!0,n.userData={type:`floor`,id:t.id},t.air&&(n.position.y=t.air.base),rt.add(n),ue.push(n),r&&!C&&!t.air){let e=new I(nc(new se(tc([t.points]))),new y({name:`techo`,color:`#fbfaf8`,roughness:1,side:2}));e.position.y=t.height,e.castShadow=!0,rt.add(e),ue.push(e)}}for(let t of e.openings){if(t.kind===`window`)continue;let n=d(e,t),r=n&&p(e,t);if(!r)continue;let i=new I(nc(new se(tc([n]))),nt(r.room));i.position.y=-.003,i.receiveShadow=!0,i.userData={type:`floor`,id:r.room.id},rt.add(i),ue.push(i)}w.add(rt);let M=(e,t,n,r=le)=>{if(n-t<.005)return;let i=new re(tc(e),{depth:n-t,bevelEnabled:!1}),a=new I(nc(i),r);a.position.y=t,a.castShadow=a.receiveShadow=!x&&!L&&!C,C&&(a.updateMatrix(),es(i,a.matrix,T,20)),(L||x)&&a.add(new lt(new ie(i,20),new ot({color:L?`#1a2229`:`#3d6379`}))),a.userData={type:`wall`},w.add(a),ue.push(a)};for(let t of s(e))M(t,0,X);let it=f(e),at=r||b;for(let e of it.own)M([e.quad],e.base,e.low||at?e.top:Math.min(e.top,X),e.low?[Y,Y]:le);if(at)for(let e of it.joint)e.top>X&&M([e.quad],X,e.top,[Y,Y]);if(!x&&!L&&!C)for(let t of e.rooms){if(t.air)continue;dt(t.wall)&&j.add(t.wall);let n=dt(t.wall)?ut(t.wall,`pared:${t.wall}`):null;dt(t.wall)&&!n&&A.add(t.wall),(n||rr[t.wall])&&w.add(uc(e,t,Math.min(X,t.height),n))}if(r&&!x&&!C)for(let t of m(e))M([t[0]],D+.004,D+.1);let N=new y({name:`marco`,color:`#fdfdfc`,roughness:.45}),st=new y({name:`hoja`,color:`#e9e3d8`,roughness:.6}),ct=new y({name:`vidrio`,color:`#a9cfe0`,transparent:!0,opacity:.32,roughness:.05,metalness:.1,depthWrite:!1}),z=new U;z.name=`huecos`,w.add(z);for(let t of e.openings){let n=p(e,t);if(!n)continue;let r={type:`opening`,id:t.id},a=t.sill+t.height;for(let n of h(e,t))t.sill>.01&&M(n,0,Math.min(t.sill,X),[Y,Y]),a<X-.01&&M(n,a,X);let s=-Math.atan2(n.u[1],n.u[0]),c=(e,t,r)=>{let a=o(o(n.c,i(n.u,e)),i(n.n,t));return new F(a[0],r,a[1])},l=(e,t,n,i,a,o=!0)=>{let c=new I(new de(e,t,n),a);return c.position.copy(i),c.rotation.y=s,c.castShadow=o,c.receiveShadow=o,c.userData=r,z.add(c),c},u=Math.min(a,X)-t.sill;if(u<.03)continue;let d=-n.depth/2;if(t.model&&t.kind!==`opening`&&g&&!L&&a<=X){j.add(t.model);let e=nn(t.model,{w:t.width,h:t.height},!0);if(e){e.position.copy(c(0,d,t.sill)),e.rotation.y=Math.atan2(n.n[0],n.n[1]),e.userData=r,z.add(e);continue}A.add(t.model)}if(t.kind===`window`){l(t.width,.05,.07,c(0,d,t.sill+.025),N),a<=X&&l(t.width,.05,.07,c(0,d,a-.025),N);for(let e of t.width>.9?[-1,0,1]:[-1,1])l(.05,u,.07,c(e*(t.width/2-.025),d,t.sill+u/2),N);l(t.width-.02,u,.012,c(0,d,t.sill+u/2),ct,!1)}else if(t.kind===`door`){let e=.045,i=n.depth+.024;for(let n of[-1,1])l(e,u,i,c(n*(t.width/2-e/2),d,u/2),N);a<=X&&l(t.width,e,i,c(0,d,a-e/2),N);let o=t.hinge?1:-1,f=t.swing?-1:1,h=t.width-2*e,m=new U;m.position.copy(c(o*(t.width/2-e),t.swing?-n.depth:0,0)),m.rotation.y=s;let p=new U;m.add(p);let g=new I(new de(h,u-.04,.035),st);if(g.position.set(-o*h/2,u/2,0),g.castShadow=g.receiveShadow=!0,p.add(g),u>1.1)for(let e of[-1,1]){let t=new I(new de(.11,.018,.02),new y({color:`#8d9499`,metalness:.7,roughness:.3}));t.position.set(-o*(h-.09),1.02,e*.04),p.add(t)}p.rotation.y=o*f*1.35,m.userData=r,z.add(m)}}let R=new U;R.name=`furniture`,R.visible=a;for(let t of e.objects){let n=g&&!L?oc(e,t):null,r=n&&lc(n,t);if(n){j.add(n);for(let e of tn(t.finish))j.add(e),on(e)||A.add(e)}if(n&&!r&&A.add(n),r)R.add(r);else if(et(t))g&&!L&&sc[t.category]&&R.add(cc(t));else{let e=ti(t);e.userData={...e.userData,type:`object`,id:t.id},R.add(e)}}w.add(R),!C&&!u?.some(e=>e.net===`clima`)&&w.add(function(e){let t=new U,n=new y({color:`#c9743a`,metalness:.55,roughness:.35});for(let r of sn(e)){let i=e.objects.find(e=>e.id===r.id),a=e.objects.find(e=>e.id===r.outId),o=(i.y??2.1)+.08,s=r.points.map(([e,t])=>new F(e,o,t));s.push(s.at(-1).clone().setY((a.y??0)+.3));for(let e=1;e<s.length;e++){let r=s[e].distanceTo(s[e-1]);if(r<.01)continue;let i=new I(new tt(.022,r,4,10),n);i.position.copy(s[e]).lerp(s[e-1],.5),i.quaternion.setFromUnitVectors(new F(0,1,0),s[e].clone().sub(s[e-1]).normalize()),t.add(i)}}return t}(e));let P=u?.length?si(e,u,{thick:S,only:_}):null;if(P&&w.add(P),C){let t=!!C.glow;if(w.add(uo(T,C.line,C.width??1,t)),C.thing||(R.visible=!1,z.visible=!1),C.hole&&z.children.length&&w.add(ss(z,C.hole,.6*(C.width??1),t)),C.thing&&R.children.length){let e=ss(R,C.thing,.62*(C.width??1),t);e.name=`cantos`,e.visible=a,w.add(e)}P&&is(P,e,u,c)}else ae&&function(e,t){let n=new y({color:`#f3f2ef`,roughness:.95}),r=t?new y({color:`#f3f2ef`,roughness:.95,transparent:!0,opacity:.42,depthWrite:!1}):n,i=new y({color:`#bcb8b0`,roughness:.95,...t?{transparent:!0,opacity:.75}:{}}),a=[];e.traverse(e=>{!e.isMesh||t&&e.parent===t||(e.userData.type===`wall`?(a.push([e,new ie(e.geometry,25)]),e.material=Array.isArray(e.material)?[i,r]:r,t&&(e.castShadow=!1)):e.material=[e.material].flat().some(e=>e.transparent&&e.opacity<.7)?new y({color:`#dfe6ea`,transparent:!0,opacity:.35,depthWrite:!1}):n)});let o=new ot({color:`#a9a59d`});for(let[e,t]of a)e.add(new lt(t,o))}(w,P);return te?.length>1&&!r&&w.add(ac(te,{plan:e,nets:u,n3:P},{style:c,neon:C,thick:S,furniture:a,models:g,want:A,used:j,every:b})),{root:w,pick:ue,height:D,furniture:R,holes:z,want:[...A],used:[...j],netPick:P?.userData.pick??[]}}var ic=e=>new b().makeRotationY(-(e.turn||0)).setPosition(e.x||0,0,e.z||0);function ac(e,t,{style:n,neon:r,thick:i,furniture:a,models:o,want:s,used:c,every:l}){let u=new U,d=ic(e.find(e=>e.now)).invert(),f=e.map(e=>({...e,m:d.clone().multiply(ic(e)).multiply(new b().makeTranslation(0,e.y,0)),outline:m(e.plan).map(e=>e[0]),nets:e.nets??[]})),h=new Map;u.name=`plantas`;for(let e of f){if(e.now||!r&&!l&&e.y>0)continue;let d;if(r){let r=e.plan===t.plan?t.n3?.clone(!0):e.nets.length?si(e.plan,e.nets,{thick:i}):null;r&&e.plan!==t.plan&&is(r,e.plan,e.nets,n),d=cs({outline:e.outline,net3d:r},n)}else if(h.has(e.id))d=h.get(e.id).clone(!0);else{let t=rc(e.plan,{style:n,furniture:a,models:o,thick:i,nets:e.nets.length?e.nets:null});for(let e of t.want)s.add(e);for(let e of t.used)c.add(e);d=t.root,h.set(e.id,d)}d.applyMatrix4(e.m),u.add(d)}return r&&u.add(function(e,t){let n=eo[t],r=new U,i=[],a=new F,o=(e,t,n,r)=>a.set(t,r,n).applyMatrix4(e.m).clone();for(let a=1;a<e.length;a++){let s=e[a-1],c=e[a];for(let e of ls(s.outline[0]??[])){let t=o(s,e[0],e[1],0);i.push(t.x,t.y,t.z,t.x,t.y+(c.y-s.y),t.z)}for(let e of s.nets){if(![`agua`,`desague`,`elec`,`aire`,`datos`].includes(e.net)||!c.nets.some(t=>t.net===e.net))continue;let i=s.plan.objects.find(t=>t.category===rs[e.net]),a=c.plan.objects.find(t=>t.category===rs[e.net]);if(!i||!a)continue;let l=o(s,i.x,i.z,i.y??1),u=o(c,a.x,a.z,a.y??1),d={desague:.06,aire:.09,agua:.03}[e.net]??.025,f=new F(u.x,l.y,u.z),h=n.glow?ns(oo[e.net],l,e.net===`desague`?-1:1,!1):new y({color:ro(e.net,t),roughness:.6});for(let[e,t]of[[l,f],[f,u]]){let n=e.distanceTo(t);if(n<.02)continue;let i=new I(new T(d,d,n,14,1,!0).applyQuaternion(new L().setFromUnitVectors(new F(0,1,0),t.clone().sub(e).normalize())).translate((e.x+t.x)/2,(e.y+t.y)/2,(e.z+t.z)/2),h);i.renderOrder=5,r.add(i)}}}return i.length&&r.add(uo(i,n.soft,.6,!!n.glow)),r}(f,n)),u.traverse(e=>{e.raycast=()=>{}}),u}function oc(e,t){return et(t)?rn[t.category]?t.model??rn[t.category][0]:null:t.model===`none`?null:t.model??an(t,e.rooms.find(e=>_([t.x,t.z],e.points))?.name??``)}var sc={"n-light":[.17,.045,`#fffdf6`,.9],"n-smoke":[.055,.04,`#f4f4f2`,0],"n-ap":[.1,.035,`#f7f8f8`,0],"n-extract":[.07,.02,`#eef0f0`,0]};function cc(e){let[t,n,r,i]=sc[e.category],a=new I(new T(t,t*.93,n,36),new y({color:r,roughness:.5,emissive:`#fff3d6`,emissiveIntensity:i}));return a.position.set(e.x,(e.y??2.5)-n/2,e.z),a.userData={type:`object`,id:e.id},a}function lc(e,t){let n=et(t)&&t.model&&en(t.model),r=et(t)&&(n?[t.model,n.x,n.y,n.z]:rn[t.category]),i=nn(e,r?{w:r[1],h:r[2],d:r[3]}:t);if(!i)return null;let a=r&&R(t.category).y===`top`,o=r&&!a?.034:0,s=r?a?t.y-r[2]:(t.y??.3)-r[2]/2:t.y??0,c=[-Math.sin(t.rot||0),Math.cos(t.rot||0)];return r&&!a?i.position.set(t.x-c[0]*o+c[0]*r[3]/2,s,t.z-c[1]*o+c[1]*r[3]/2):i.position.set(t.x,s,t.z),i.rotation.y=-(t.rot||0),i.userData={type:`object`,id:t.id},i}function uc(e,t,n,r){let i=rr[t.wall],o=new U,s=r??new y(i.color?{name:`pared:${t.wall}`,color:i.color,roughness:.92}:{name:`pared:${t.wall}`,map:i.make(),roughness:/tile/.test(t.wall)?.35:.85});return t.points.forEach((r,i)=>{let[l,d]=c(t,i),f=a(l,d),h=g(S(d,l)),m=w(l,d),p=new ne([[0,0],[f,0],[f,n],[0,n]].map(e=>new te(...e)));for(let r of u(e,t,i)){let e=r.opening,t=Math.max(.002,r.pos-e.width/2),i=Math.min(f-.002,r.pos+e.width/2),a=Math.max(.002,e.sill),o=Math.min(n-.002,e.sill+e.height);i-t>.02&&o-a>.02&&p.holes.push(new ae([[t,a],[t,o],[i,o],[i,a]].map(e=>new te(...e))))}let _=new I(new se(p),s);_.applyMatrix4(new b().makeBasis(new F(h[0],0,h[1]),new F(0,1,0),new F(m[0],0,m[1])).setPosition(l[0]+m[0]*.004,0,l[1]+m[1]*.004)),_.receiveShadow=!0,o.add(_)}),o}function dc(e){e.traverse(e=>{(e.isMesh||e.isLineSegments)&&!e.userData.shared&&e.geometry.dispose(),(e.isLineSegments2||e.material?.isShaderMaterial)&&e.material.dispose()})}export{ec as a,us as c,nr as d,rr as f,eo as i,ao as l,dc as n,co as o,oc as r,uo as s,rc as t,ro as u};