const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./SkinEditor-CG65v0fP.js","./Platform-Qhtsxzg0.js","./SkinLibrary-CtGFBLZp.js","./rolldown-runtime-P3Pd_6ND.js","./ModelLibrary-P1LQgFBc.js","./page-Ct8L5rmH.js","./TopNav-C8qbCRrv.js","./avatar-VFAvYKh9.js","./meta-DV8tbeR-.js","./meta-BU4ZDMNg.css","./avatar-DNBakPGi.css","./PlayerProfile-BLGwCWAu.js","./avatarArt-HQd4rzn-.js","./missions-CIzTwLx8.js","./StatCalculator-BQGE9THB.js","./AccountUI-C5GQQP0B.js","./ControlsUI-Bb8J9odD.js","./controls-x3ffD4kN.js","./ControlsUI-FofG9NS_.css","./TopNav-BqqikAnt.css","./page-BN7O1cH4.css","./SkinEditor-BWIR76Ut.css","./RoomUI-DGSHa11O.js","./RankedUI-CKKgvaqu.js","./SocialUI-BlYEXQDk.js","./SocialUI-BSztL7ak.css","./social-BfSTSHc0.css","./InputManager-DrSGloXD.js","./Fighter-R_s0hseR.js","./ProjectileManager-VgOtxOYF.js","./ItemManager-ncdqPv-_.js","./RankedUI-D6XJ9fYO.css","./CharacterPreview-jlMz6ROH.js","./HUD-BZVM-MRx.js","./HUD-DN-3XTtf.css","./lobbyRooms-DiYUW18-.js","./botNames-BND5uWB1.js","./RoomUI-D5LNNQqQ.css","./LobbyUI-Ga_45DbH.js","./MissionsUI-C0XaxcSH.js","./firstTime-DKkoQU64.js","./LobbyUI-CQl6kC5U.css","./ShopUI-DeRKp9gi.js","./shop-D_4b9Z7s.css","./UpgradeUI-Hjgq8FPL.js","./ArenaScene-BR0AMio8.js","./HelpUI-3YZ_e9ch.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var xt=`attached`,ur=1e3,xi=1001,Si=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,N=35840,P=35841,ie=35842,F=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2200,st=2201,ct=2202,I=2300,lt=2301,ut=2302,dt=2303,L=2400,ft=2401,R=2402,z=2500,pt=2501,mt=3200,ht=`srgb`,gt=`srgb-linear`,_t=`linear`,vt=`srgb`,yt=7680,bt=35044,e=35048,St=2e3;function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var wt={};function Tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in wt||(wt[t]=!0,B(...e))}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=1234567,on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:on,RAD2DEG:sn,generateUUID:cn,clamp:H,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(an=e);let t=an+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*on},radToDeg:function(e){return e*sn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new W,vn=new gn,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yn=new G,bn=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xn=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sn(e.r),e.g=Sn(e.g),e.b=Sn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cn(e.r),e.g=Cn(e.g),e.b=Cn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_t:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:vt,toXYZ:bn,fromXYZ:xn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function Sn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wn,Tn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wn===void 0&&(wn=Ct(`canvas`)),wn.width=e.width,wn.height=e.height;let t=wn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sn(t[e]/255)*255):t[e]=Sn(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},En=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tr(r[t].image)):e.push(tr(r[t]))}else e=tr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var nr=class extends er{constructor(e=null){en(`Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.`),super(e),this.isSource=!0}},rr=0,ir=new W,ar=class e extends nn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xi,i=xi,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=cn(),this.name=``,this.source=new er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Si:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Si:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ar.DEFAULT_IMAGE=null,ar.DEFAULT_MAPPING=300,ar.DEFAULT_ANISOTROPY=1;var or=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new or(0,0,e,t),this.scissorTest=!1,this.viewport=new or(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ar({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cr=class extends sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lr=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends ar{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),i=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pr,e,mr)}lookAt(e,t,n){let r=this.elements;return _r.subVectors(e,t),_r.lengthSq()===0&&(_r.z=1),_r.normalize(),hr.crossVectors(n,_r),hr.lengthSq()===0&&(Math.abs(n.z)===1?_r.x+=1e-4:_r.z+=1e-4,_r.normalize(),hr.crossVectors(n,_r)),hr.normalize(),gr.crossVectors(_r,hr),r[0]=hr.x,r[4]=gr.x,r[8]=_r.x,r[1]=hr.y,r[5]=gr.y,r[9]=_r.y,r[2]=hr.z,r[6]=gr.z,r[10]=_r.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),s=dr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fr.copy(this);let c=1/a,l=1/o,u=1/s;return fr.elements[0]*=c,fr.elements[1]*=c,fr.elements[2]*=c,fr.elements[4]*=l,fr.elements[5]*=l,fr.elements[6]*=l,fr.elements[8]*=u,fr.elements[9]*=u,fr.elements[10]*=u,t.setFromRotationMatrix(fr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new W,fr=new q,pr=new W(0,0,0),mr=new W(1,1,1),hr=new W,gr=new W,_r=new W,vr=new q,yr=new gn,br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yr.setFromEuler(this),this.setFromQuaternion(yr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER=`XYZ`;var xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sr=0,Cr=new W,wr=new gn,Tr=new q,Er=new W,ei=new W,ti=new W,ni=new gn,ri=new W(1,0,0),ii=new W(0,1,0),ai=new W(0,0,1),oi={type:`added`},si={type:`removed`},ci={type:`childadded`,child:null},li={type:`childremoved`,child:null},ui=!0,di=!0,fi=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new br,r=new gn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=ui,this.matrixWorldAutoUpdate=di,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(ri,e)}rotateY(e){return this.rotateOnAxis(ii,e)}rotateZ(e){return this.rotateOnAxis(ai,e)}translateOnAxis(e,t){return Cr.copy(e).applyQuaternion(this.quaternion),this.position.add(Cr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ri,e)}translateY(e){return this.translateOnAxis(ii,e)}translateZ(e){return this.translateOnAxis(ai,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Er.copy(e):Er.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(ei,Er,this.up):Tr.lookAt(Er,ei,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),wr.setFromRotationMatrix(Tr),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oi),ci.child=e,this.dispatchEvent(ci),ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,e,ti),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ei,ni,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui}static set DEFAULT_MATRIX_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ui=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){en(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),di=e}};fi.DEFAULT_UP=new W(0,1,0);var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=ln(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=gi[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sn(e.r),this.g=Sn(e.g),this.b=Sn(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return K.workingToColorSpace(bi.copy(this),e),Math.round(H(bi.r*255,0,255))*65536+Math.round(H(bi.g*255,0,255))*256+Math.round(H(bi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ht){K.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi),_i.s===0&&(_i.h=vi.h),vi.s===0&&(vi.h=_i.h);let n=un(_i.h,vi.h,t),r=un(_i.s,vi.s,t),i=un(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new J;J.NAMES=gi;var n=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new J(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},r=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new W,wi=new W,Ti=new W,Ei=new W,ea=new W,ta=new W,na=new W,ra=new W,ia=new W,aa=new W,oa=new or,sa=new or,ca=new or,la=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),!Ta(wa,ma,ha,ga,xa)))return!1;_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return Ta(t,ma,ha,ga,xa)?(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],Ta(t,ma,ha,ga,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new W,new W,new W,new W,new W,new W,new W,new W],fa=new W,pa=new ua,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=[1,0,0,0,1,0,0,0,1];function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new W,eo=new U,to=0,no=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=bt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new ua,so=new W,co=new W,lo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new q,po=new fi,mo=new W,ho=new ua,go=new ua,_o=new W,vo=new W,yo=new W,bo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,ho.min),yo.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(vo.addVectors(ho.min,go.min),yo.addVectors(ho.max,go.max),ho.expandByPoint(vo),ho.expandByPoint(yo)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=bt,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=So(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function So(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Co=new W,wo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix4(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyNormalMatrix(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.transformDirection(e),this.setXYZ(t,Co.x,Co.y,Co.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},To=new W,Eo=new W,es=new G,ts=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=To.subVectors(n,t).cross(Eo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(To),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||es.getNormalMatrix(e),r=this.coplanarPoint(To).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ns=0,rs=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yt,this.stencilZFail=yt,this.stencilZPass=yt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ts().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},is=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},as,os=new W,ss=new W,cs=new W,ls=new U,us=new U,ds=new q,fs=new W,ps=new W,ms=new W,hs=new U,gs=new U,_s=new U,vs=class extends fi{constructor(e=new is){if(super(),this.isSprite=!0,this.type=`Sprite`,as===void 0){as=new bo;let e=new xo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);as.setIndex([0,1,2,0,2,3]),as.setAttribute(`position`,new wo(e,3,0,!1)),as.setAttribute(`uv`,new wo(e,2,3,!1))}this.geometry=as,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ss.setFromMatrixScale(this.matrixWorld),ds.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-cs.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ys(fs.set(-.5,-.5,0),cs,a,ss,r,i),ys(ps.set(.5,-.5,0),cs,a,ss,r,i),ys(ms.set(.5,.5,0),cs,a,ss,r,i),hs.set(0,0),gs.set(1,0),_s.set(1,1);let o=e.ray.intersectTriangle(fs,ps,ms,!1,os);if(o===null&&(ys(ps.set(-.5,.5,0),cs,a,ss,r,i),gs.set(0,1),(o=e.ray.intersectTriangle(fs,ms,ps,!1,os))===null))return;let s=e.ray.origin.distanceTo(os);s<e.near||s>e.far||t.push({distance:s,point:os.clone(),uv:la.getInterpolation(os,fs,ps,ms,hs,gs,_s,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ys(e,t,n,r,i,a){ls.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?us.copy(ls):(us.x=a*ls.x-i*ls.y,us.y=i*ls.x+a*ls.y),e.copy(t),e.x+=us.x,e.y+=us.y,e.applyMatrix4(ds)}var bs=new W,xs=new W,Ss=new W,Cs=new W,ws=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,N=T-M*D,P=E-ne*D,ie=ee-M*k,F=O-ne*k,ae=A-M*j,oe=te-ne*j,se=ae*F-oe*ie,ce=N*oe-P*ae,le=ie*P-F*N;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=re*(se*D+ce*k+le*j);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Es=new q,ec=new ws,tc=new lo,nc=new W,rc=new W,ic=new W,ac=new W,oc=new W,sc=new W,cc=new W,lc=new U,uc=new U,dc=new U,fc=new or,pc=new or,mc=new W,hc=new W,gc=class extends fi{constructor(e=new bo,t=new Ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){pc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fc.fromBufferAttribute(a[e],t),o?pc.addScaledVector(fc,r):pc.addScaledVector(fc.sub(n),r))}n.add(pc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),ec.copy(e.ray).recast(e.near),tc.containsPoint(ec.origin)===!1&&(ec.intersectSphere(tc,nc)===null||ec.origin.distanceToSquared(nc)>(e.far-e.near)**2)||(Es.copy(i).invert(),ec.copy(e.ray).applyMatrix4(Es),(n.boundingBox===null||ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_c(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_c(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_c(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_c(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _c(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rc),e.getVertexAttribute(`position`,c,ic),e.getVertexAttribute(`position`,l,ac);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hc.copy(s),hc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hc);return c<n.near||c>n.far?null:{distance:c,point:hc.clone(),object:e}}(e,t,n,r,rc,ic,ac,mc);if(u){let t=new W;la.getBarycoord(mc,rc,ic,ac,t),i&&(e.getVertexAttribute(`uv`,s,lc),e.getVertexAttribute(`uv`,c,uc),e.getVertexAttribute(`uv`,l,dc),u.uv=new U().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lc),e.getVertexAttribute(`uv1`,c,uc),e.getVertexAttribute(`uv1`,l,dc),u.uv1=new U().addScaledVector(lc,t.x).addScaledVector(uc,t.y).addScaledVector(dc,t.z)),o&&(e.getVertexAttribute(`normal`,s,oc),e.getVertexAttribute(`normal`,c,sc),e.getVertexAttribute(`normal`,l,cc),u.normal=new W().addScaledVector(oc,t.x).addScaledVector(sc,t.y).addScaledVector(cc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};la.getNormal(rc,ic,ac,n.normal),u.face=n,u.barycoord=t}return u}var vc=new or,yc=new or,bc=new or,xc=new or,Sc=new or,Cc=new W,wc=new lo,Tc=new q,Ec=new ws,el=class extends gc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=xt,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ua),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wc.copy(this.boundingSphere),wc.applyMatrix4(r),e.ray.intersectsSphere(wc)!==!1&&(Tc.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(Tc),this.boundingBox===null||Ec.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Sc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Sc),n.x=Sc.x,n.y=Sc.y,n.z=Sc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new or,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yc.fromBufferAttribute(r.attributes.skinIndex,e),bc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vc.copy(t),t.set(0,0,0,0)):(vc.set(t.x,t.y,t.z,1),t.set(0,0,0)),vc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bc.getComponent(e);if(r!==0){let i=yc.getComponent(e);xc.copy(vc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xc,r)}}return t.isVector4&&(t.w=vc.w),t.applyMatrix4(this.bindMatrixInverse)}},tl=class extends fi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},nl=class extends ar{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rl=new q,il=new q,al=class e{constructor(e=[],t=[]){this.uuid=cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:il;rl.multiplyMatrices(i,t[r]),rl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new nl(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new tl),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ol=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sl=new q,cl=new q,ll=[],ul=new ua,dl=new q,fl=new gc,pl=new lo,ml=class extends gc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ol(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),ul.copy(e.boundingBox).applyMatrix4(sl),this.boundingBox.union(ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sl),pl.copy(e.boundingSphere).applyMatrix4(sl),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sl),cl.multiplyMatrices(n,sl),fl.matrixWorld=cl,fl.raycast(e,ll);for(let e=0,n=ll.length;e<n;e++){let n=ll[e];n.instanceId=i,n.object=this,t.push(n)}ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ol(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nl(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hl=new lo,gl=new U(.5,.5),_l=new W,vl=class{constructor(e=new ts,t=new ts,n=new ts,r=new ts,i=new ts,a=new ts){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hl)}intersectsSprite(e){return hl.center.set(0,0,0),hl.radius=.7071067811865476+gl.distanceTo(e.center),hl.applyMatrix4(e.matrixWorld),this.intersectsSphere(hl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_l.x=r.normal.x>0?e.max.x:e.min.x,_l.y=r.normal.y>0?e.max.y:e.min.y,_l.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yl=new q,bl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vl),n[e].setFromProjectionMatrix(yl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xl=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new W,Cl=new W,wl=new q,Tl=new ws,El=new lo,eu=new W,tu=new W,nu=class extends fi{constructor(e=new bo,t=new xl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Sl.fromBufferAttribute(t,e-1),Cl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Sl.distanceTo(Cl);e.setAttribute(`lineDistance`,new ao(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=i,e.ray.intersectsSphere(El)===!1)return;wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ru(this,e,Tl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ru(this,e,Tl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ru(this,e,Tl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ru(this,e,Tl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ru(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Sl.fromBufferAttribute(s,i),Cl.fromBufferAttribute(s,a),n.distanceSqToSegment(Sl,Cl,eu,tu)>r)return;eu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(eu);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var iu=new W,au=new W,ou=class extends nu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)iu.fromBufferAttribute(t,e),au.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+iu.distanceTo(au);e.setAttribute(`lineDistance`,new ao(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},su=class extends nu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},cu=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lu=new q,uu=new ws,du=new lo,fu=new W,pu=class extends fi{constructor(e=new bo,t=new cu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),du.copy(n.boundingSphere),du.applyMatrix4(r),du.radius+=i,e.ray.intersectsSphere(du)===!1)return;lu.copy(r).invert(),uu.copy(e.ray).applyMatrix4(lu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fu.fromBufferAttribute(l,n),mu(fu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fu.fromBufferAttribute(l,a),mu(fu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mu(e,t,n,r,i,a,o){let s=uu.distanceSqToPoint(e);if(s<n){let n=new W;uu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hu=class extends ar{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gu=class extends ar{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_u=class extends ar{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vu=class extends _u{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yu=class extends ar{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bu=class e extends bo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xu=class e extends bo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new ao(o,3)),this.setAttribute(`normal`,new ao(s,3)),this.setAttribute(`uv`,new ao(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Su=class e extends bo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ao(a,3)),this.setAttribute(`normal`,new ao(o,3)),this.setAttribute(`uv`,new ao(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cu=class e extends bo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wu=class e extends Cu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tu=class e extends bo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new ao(i,3)),this.setAttribute(`normal`,new ao(i.slice(),3)),this.setAttribute(`uv`,new ao(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Eu=class e extends Tu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ed=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},td=class extends ed{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nd=class extends td{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function rd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var id=new W,ad=new W,od=new rd,sd=new rd,cd=new rd,ld=class extends ed{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ad.subVectors(n[0],n[1]).add(n[0]),s=ad);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(id.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=id),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),od.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),sd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),cd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(od.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),sd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),cd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(od.calc(o),sd.calc(o),cd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ud(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function dd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function fd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var pd=class extends ed{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fd(e,n.x,r.x,i.x,a.x),fd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},md=class extends ed{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(fd(e,n.x,r.x,i.x,a.x),fd(e,n.y,r.y,i.y,a.y),fd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hd=class extends ed{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gd=class extends ed{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_d=class extends ed{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(dd(e,n.x,r.x,i.x),dd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vd=class extends ed{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(dd(e,n.x,r.x,i.x),dd(e,n.y,r.y,i.y),dd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yd=Object.freeze({__proto__:null,ArcCurve:nd,CatmullRomCurve3:ld,CubicBezierCurve:pd,CubicBezierCurve3:md,EllipseCurve:td,LineCurve:hd,LineCurve3:gd,QuadraticBezierCurve:_d,QuadraticBezierCurve3:vd,SplineCurve:class extends ed{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ud(a,o.x,s.x,c.x,l.x),ud(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}}}),bd=class e extends Tu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xd=class e extends Tu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Sd=class e extends bo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cd=class e extends bo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new ao(s,3)),this.setAttribute(`normal`,new ao(c,3)),this.setAttribute(`uv`,new ao(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wd=class e extends bo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Td=class e extends bo{constructor(e=new vd(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new yd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ed(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(tf(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(tf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ef(e){let t={};for(let n=0;n<e.length;n++){let r=Ed(e[n]);for(let e in r)t[e]=r[e]}return t}function tf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function nf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var rf={clone:Ed,merge:ef},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sf=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ed(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cf=class extends sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lf=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends lf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},df=class extends rs{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new J(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pf=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mf=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function _f(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function vf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var yf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bf=class extends yf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L,endingEnd:L}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case R:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case R:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sf=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cf=class extends yf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ef(n,t,g,y,r);i[p]=wf(x,o,_,b,m)}return i}};function wf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ef(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ep=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hf(t,this.TimeBufferType),this.values=hf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hf(e.times,Array),values:hf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gf(e.settings)&&(n.settings={inTangents:hf(e.settings.inTangents,Array),outTangents:hf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case I:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return I;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gf(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gf(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function np(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ep.prototype.ValueTypeName=``,ep.prototype.TimeBufferType=Float32Array,ep.prototype.ValueBufferType=Float32Array,ep.prototype.DefaultInterpolation=lt;var rp=class extends ep{constructor(e,t,n){super(e,t,n)}};rp.prototype.ValueTypeName=`bool`,rp.prototype.ValueBufferType=Array,rp.prototype.DefaultInterpolation=I,rp.prototype.InterpolantFactoryMethodLinear=void 0,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`color`;var ap=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};ap.prototype.ValueTypeName=`number`;var op=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},sp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}};sp.prototype.ValueTypeName=`quaternion`,sp.prototype.InterpolantFactoryMethodSmooth=void 0;var cp=class extends ep{constructor(e,t,n){super(e,t,n)}};cp.prototype.ValueTypeName=`string`,cp.prototype.ValueBufferType=Array,cp.prototype.DefaultInterpolation=I,cp.prototype.InterpolantFactoryMethodLinear=void 0,cp.prototype.InterpolantFactoryMethodSmooth=void 0;var lp=class extends ep{constructor(e,t,n,r){super(e,t,n,r)}};lp.prototype.ValueTypeName=`vector`;var up=class{constructor(e=``,t=-1,n=[],r=z){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(dp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ep.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=_f(o);o=vf(o,1,c),s=vf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ap(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ap;case`vector`:case`vector2`:case`vector3`:case`vector4`:return lp;case`color`:return ip;case`quaternion`:return sp;case`bool`:case`boolean`:return rp;case`string`:return cp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),gf(e.settings)&&(n.settings={inTangents:hf(e.settings.inTangents,Float32Array),outTangents:hf(e.settings.outTangents,Float32Array)}),n}var fp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var mp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hp=class{constructor(e){this.manager=e===void 0?mp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gp={},_p=class extends Error{constructor(e,t){super(e),this.response=t}},vp=class extends hp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(gp[e]!==void 0){gp[e].push({onLoad:t,onProgress:n,onError:r});return}gp[e]=[],gp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=gp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new _p(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fp.add(`file:${e}`,t);let n=gp[e];delete gp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=gp[e];if(n===void 0)throw this.manager.itemError(e),t;delete gp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yp=new WeakMap,bp=class extends hp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=yp.get(a);e===void 0&&(e=[],yp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ct(`img`);function s(){l(),t&&t(this);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}yp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),fp.remove(`image:${e}`);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}yp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xp=class extends hp{constructor(e){super(e)}load(e,t,n,r){let i=new ar,a=new bp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Sp=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cp=class extends Sp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wp=new q,Tp=new W,Ep=new W,em=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new or(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tp),Ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tm=new W,nm=new gn,rm=new W,im=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tm,nm,rm),rm.x===1&&rm.y===1&&rm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tm,nm,rm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},am=new W,om=new U,sm=new U,cm=class extends im{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){am.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(am.x,am.y).multiplyScalar(-e/am.z),am.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(am.x,am.y).multiplyScalar(-e/am.z)}getViewSize(e,t){return this.getViewBounds(e,om,sm),t.subVectors(sm,om)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lm=class extends em{constructor(){super(new cm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},um=class extends Sp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},dm=class extends em{constructor(){super(new cm(90,1,.5,500)),this.isPointLightShadow=!0}},fm=class extends Sp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new dm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},pm=class extends im{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mm=class extends em{constructor(){super(new pm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hm=class extends Sp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new mm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},_m=class extends bo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vm=new WeakMap,ym=class extends hp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{vm.has(a)===!0?(r&&r(vm.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return fp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),vm.set(s,t),fp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});fp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},bm=-90,xm=1,Sm=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cm(bm,xm,e,t);r.layers=this.layers,this.add(r);let i=new cm(bm,xm,e,t);i.layers=this.layers,this.add(i);let a=new cm(bm,xm,e,t);a.layers=this.layers,this.add(a);let o=new cm(bm,xm,e,t);o.layers=this.layers,this.add(o);let s=new cm(bm,xm,e,t);s.layers=this.layers,this.add(s);let c=new cm(bm,xm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Cm=class extends cm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},wm=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tm.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tm(){this._document.hidden===!1&&this.reset()}var Em=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){gn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;gn.multiplyQuaternionsFlat(e,a,e,t,e,n),gn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=[`__proto__`,`constructor`,`prototype`],ch=class{constructor(e,t,n){let r=n||lh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sh.includes(r)||sh.includes(n.objectIndex)||sh.includes(i)||sh.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lh.Composite=ch,lh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lh.prototype.GetterByBindingType=[lh.prototype._getValue_direct,lh.prototype._getValue_array,lh.prototype._getValue_arrayElement,lh.prototype._getValue_toArray],lh.prototype.SetterByBindingTypeAndVersioning=[[lh.prototype._setValue_direct,lh.prototype._setValue_direct_setNeedsUpdate,lh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_array,lh.prototype._setValue_array_setNeedsUpdate,lh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_arrayElement,lh.prototype._setValue_arrayElement_setNeedsUpdate,lh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_fromArray,lh.prototype._setValue_fromArray_setNeedsUpdate,lh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uh=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:L,endingEnd:L};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=st,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case pt:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case z:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===ct;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=ft,r.endingEnd=ft):(r.endingStart=e?this.zeroSlopeAtStart?ft:L:R,r.endingEnd=t?this.zeroSlopeAtEnd?ft:L:R),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},dh=new Float32Array(1),fh=class extends nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Em(lh.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new xf(new Float32Array(2),new Float32Array(2),1,dh),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?up.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?z:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new uh(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?up.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},ph=new q,mh=class{constructor(e,t,n=0,r=1/0){this.ray=new ws(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(e,t=!0,n=[]){return gh(e,this,n,t),n.sort(hh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gh(e[r],this,n,t);return n.sort(hh),n}};function hh(e,t){return e.distance-t.distance}function gh(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gh(r[e],t,n,!0)}}function _h(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case F:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},bh=class extends cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new bu(5,5,5),i=new sf({name:`CubemapFromEquirect`,uniforms:Ed(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Sm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sm(1,10,null),this._boxMesh=new gc(new bu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sh(e,t,n){return new bh(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:gt,depthBuffer:n})}function Ch(e,t,n){return new sf({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wh(e){return Ch(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Th(e){return Ch(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Eh=256,eg=256,tg=512,ng=class{constructor(e){this._cubeMapGenerator=new xh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),Eh),o=Math.min(2*a,eg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sh(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ch(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),eg),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},rg={basic:{uniforms:ef([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:ef([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:ef([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:ef([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:ef([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:ef([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:ef([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:ef([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:ef([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:ef([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:ef([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:ef([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:ef([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};rg.physical={uniforms:ef([rg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ig={r:0,b:0,g:0},ag=new q,og=new G;og.set(-1,0,0,0,1,0,0,0,1);function sg(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ng(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ig,nf(e)),n.buffers.color.setClear(ig.r,ig.g,ig.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gc(new bu(1,1,1),new sf({name:`BackgroundCubeMaterial`,uniforms:Ed(rg.backgroundCube.uniforms),vertexShader:rg.backgroundCube.vertexShader,fragmentShader:rg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(og),l.material.toneMapped=K.getTransfer(i.colorSpace)!==vt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gc(new Sd(2,2),new sf({name:`BackgroundMaterial`,uniforms:Ed(rg.background.uniforms),vertexShader:rg.background.vertexShader,fragmentShader:rg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==vt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function cg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function lg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ug(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ts,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fg=256,pg=3,mg=20,hg=256,gg=16,_g=3,vg=new W,yg=new J,bg=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=vg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(yg));let h=new Sm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fg,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-pg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ch(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Ch(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/gg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-_g)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(hg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ch(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function xg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new bg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new bh(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Sg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?io:ro)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function wg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function Eg(e,t,n){let r=new WeakMap,i=new or;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new lr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function e_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var t_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function n_(e,t,n,r,i,a){let o=new cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bo;u.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let d=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gc(u,d),p=new pm(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new cr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _u(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=t_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var r_=new ar,i_=new _u(1,1),a_=new vu(1),o_=new lr,s_=new t,c_=new hu,l_=[],u_=[],d_=new Float32Array(16),f_=new Float32Array(9),p_=new Float32Array(4);function m_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=l_[i];if(a===void 0&&(a=new Float32Array(i),l_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function h_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function g_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function __(e,t){let n=u_[t];n===void 0&&(n=new Int32Array(t),u_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function v_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2fv(this.addr,t),g_(n,t)}}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(h_(n,t))return;e.uniform3fv(this.addr,t),g_(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4fv(this.addr,t),g_(n,t)}}function S_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;p_.set(r),e.uniformMatrix2fv(this.addr,!1,p_),g_(n,r)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;f_.set(r),e.uniformMatrix3fv(this.addr,!1,f_),g_(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(h_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),g_(n,t)}else{if(h_(n,r))return;d_.set(r),e.uniformMatrix4fv(this.addr,!1,d_),g_(n,r)}}function T_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function E_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2iv(this.addr,t),g_(n,t)}}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3iv(this.addr,t),g_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4iv(this.addr,t),g_(n,t)}}function n1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function r1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(h_(n,t))return;e.uniform2uiv(this.addr,t),g_(n,t)}}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(h_(n,t))return;e.uniform3uiv(this.addr,t),g_(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(h_(n,t))return;e.uniform4uiv(this.addr,t),g_(n,t)}}function o1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_,n.setTexture2D(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||s_,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_,n.setTextureCube(t||a,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||o_,i)}function d1(e,t){e.uniform1fv(this.addr,t)}function f1(e,t){let n=m_(t,this.size,2);e.uniform2fv(this.addr,n)}function p1(e,t){let n=m_(t,this.size,3);e.uniform3fv(this.addr,n)}function m1(e,t){let n=m_(t,this.size,4);e.uniform4fv(this.addr,n)}function h1(e,t){let n=m_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g1(e,t){let n=m_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _1(e,t){let n=m_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v1(e,t){e.uniform1iv(this.addr,t)}function y1(e,t){e.uniform2iv(this.addr,t)}function b1(e,t){e.uniform3iv(this.addr,t)}function x1(e,t){e.uniform4iv(this.addr,t)}function S1(e,t){e.uniform1uiv(this.addr,t)}function C1(e,t){e.uniform2uiv(this.addr,t)}function w1(e,t){e.uniform3uiv(this.addr,t)}function T1(e,t){e.uniform4uiv(this.addr,t)}function E1(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o1(i_):r_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||s_,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=__(n,i),o;h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?o1(a_):c_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=__(n,i);h_(r,a)||(e.uniform1iv(this.addr,a),g_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||o_,a[e])}var r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return b_;case 35666:return x_;case 35674:return S_;case 35675:return C_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return E_;case 35668:case 35672:return e1;case 35669:case 35673:return t1;case 5125:return n1;case 36294:return r1;case 36295:return i1;case 36296:return a1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}(t.type)}},a0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o0=/(\w+)(\])?(\[|\.)?/g;function s0(e,t){e.seq.push(t),e.map[t.id]=t}function c0(e,t,n){let r=e.name,i=r.length;for(o0.lastIndex=0;;){let a=o0.exec(r),o=o0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s0(n,l===void 0?new r0(s,e,t):new i0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a0(s),s0(n,e)),n=e}}}var l0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d0=37297,f0=0,p0=new G;function m0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g0=new W;function _0(e){return e!==``}function v0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function x0(e){return e.replace(b0,S0)}function S0(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return x0(n)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(e){return e.replace(C0,T0)}function T0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ev={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},tv={302:`ENVMAP_MODE_REFRACTION`},nv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function rv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ev[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:tv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:nv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(_0).join(`
`)).length>0&&(g+=`
`)):(h=[E0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_0).join(`
`),g=[E0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h0[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){K._getMatrix(p0,K.workingColorSpace,e);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case _t:return[t,`LinearTransferOETF`];case vt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(g0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g0.x.toFixed(4)}, ${g0.y.toFixed(4)}, ${g0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_0).join(`
`)),o=x0(o),o=v0(o,n),o=y0(o,n),s=x0(s),s=v0(s,n),s=y0(s,n),o=w0(o),s=w0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=u0(i,i.VERTEX_SHADER,v),x=u0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=m0(i,b,`vertex`),n=m0(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new l0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,d0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var iv=0,av=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ov(e),t.set(e,n)),n}},ov=class{constructor(e){this.id=iv++,this.code=e,this.usedTimes=0}};function sv(e,t,n,r,i,a){let o=new xr,s=new av,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rg[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,F=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,st=!!i.alphaMap,ct=i.alphaTest>0,I=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?dt.length-1:null,envMapSize:P?dt[0].width:null,aoMap:ie,lightMap:F,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:st,alphaTest:ct,alphaHash:I,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:F&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:st&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||st),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rg[t];n=rf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new rv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function cv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function lv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||lv),r.length>1&&r.sort(t||uv),i.length>1&&i.sort(t||uv)}}}function fv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new dv,e.set(t,[i])):n>=r.length?(i=new dv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function pv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new J};break;case`SpotLight`:n={position:new W,direction:new W,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var mv=0;function hv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gv(e){let t=new pv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=mv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _v(e){let t=new gv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _v(e),t.set(n,[a])):r>=i.length?(a=new _v(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,xv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Sv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Cv=new q,wv=new W,Tv=new W;function Ev(e,t,n){let r=new vl,a=new U,o=new U,c=new or,l=new pf,u=new mf,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:yv,fragmentShader:bv}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new bo;y.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new gc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new cr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new _u(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new bh(a.x),p.map.depthTexture=new vu(a.x,h)):(p.map=new cr(a.x,a.y),p.map.depthTexture=new _u(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wv.setFromMatrixPosition(d.matrixWorld),e.position.copy(wv),Tv.copy(e.position),Tv.add(xv[t]),e.up.copy(Sv[t]),e.lookAt(Tv),e.updateMatrixWorld(),n.makeTranslation(-wv.x,-wv.y,-wv.z),Cv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Cv,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new cr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ey(e,t){let n=new function(){let t=!1,n=new or,r=null,i=new or(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new or().fromArray(ne),P=new or().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let F={};F[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),F[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),F[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||F[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ty(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new U,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):Ct(`canvas`)}function w(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_t:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){N(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function N(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ie=0;function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=K.getPrimaries(K.workingColorSpace),r=i.colorSpace===``?null:K.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[ur]:e.REPEAT,[xi]:e.CLAMP_TO_EDGE,[Si]:e.MIRRORED_REPEAT},se={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&en(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=i.colorSpace===``?null:K.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=be(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_h(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_h(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=xe(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):F(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)ye(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(u.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):re(t))}b.clear(),_.clear()}}function ny(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ay=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sf({vertexShader:ry,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gc(new Sd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oy=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new ay,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new U,O=null,k=null,A=new cm;A.viewport=new or;let te=new cm;te.viewport=new or;let j=[A,te],M=new Cm,ne=null,re=null;function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new cr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new _u(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;F(M,i);for(let e=0;e<a.length;e++)F(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new vh;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new cm,o.layers.enable(n),o.viewport=new or,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},sy=new q,cy=new G;cy.set(-1,0,0,0,1,0,0,0,1);function ly(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function uy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fy=null,py=class{constructor(e={}){let{canvas:t=function(){let e=Ct(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,F=null,ae=null,oe=null,se=null;this._outputColorSpace=ht;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new or,me=new or,he=null,ge=new J(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new or(0,0,ve,ye),we=new or(0,0,ve,ye),Te=!1,Ee=new vl,et=new bl,tt=!1,nt=!1,rt=new q,it=new W,at=new or,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let I=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,L,ft,R,z,pt,mt,gt,_t,vt,yt,bt,xt,wt,Et,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),I===null){let t=`webgl2`;if((I=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),V(`WebGLRenderer: `+e.message),e}function cn(){ut=new Sg(I),ut.init(),an=new ny(I,ut),dt=new ug(I,ut,e,an),L=new ey(I,ut),dt.reversedDepthBuffer&&g&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),ft=new Tg(I),R=new cv,z=new ty(I,ut,L,R,dt,an,ft),pt=new xg(P),mt=new yh(I),on=new cg(I,mt),gt=new Cg(I,mt,ft,on),_t=new e_(I,gt,mt,on,ft),tn=new Eg(I,dt,z),wt=new dg(R),vt=new sv(P,pt,ut,dt,on,wt),yt=new ly(P,R),bt=new fv,xt=new vv(ut),en=new sg(P,pt,L,_t,S,c),Et=new Ev(P,_t,dt),sn=new uy(I,ft,dt,L),nn=new lg(I,ut,ft),rn=new wg(I,ut,ft),ft.programs=vt.programs,P.capabilities=dt,P.extensions=ut,P.properties=R,P.renderLists=bt,P.shadowMap=Et,P.state=L,P.info=ft}C!==1009&&(N=new n_(C,t.width,t.height,o,r,i));let H=new oy(P,I);function ln(e){e.preventDefault(),Tt(`WebGLRenderer: Context Lost.`),ie=!0}function un(){Tt(`WebGLRenderer: Context Restored.`),ie=!1;let e=ft.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),ft.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function dn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),R.remove(e)}(t)}function pn(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),tt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){H.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),L.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),L.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){L.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=w.has(t)}if(e){let e=ue.texture.type,t=T.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferuiv(I.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,I.clearBufferiv(I.COLOR,0,D))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),N!==null&&N.dispose(),en.dispose(),bt.dispose(),xt.dispose(),z.dispose(),R.dispose(),pt.dispose(),_t.dispose(),gt.dispose(),on.dispose(),sn.dispose(),vt.dispose(),H.dispose(),H.removeEventListener(`sessionstart`,hn),H.removeEventListener(`sessionend`,U),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ot),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ue===null?P.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:K.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(g=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=R.get(r),x=M.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===xn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Sn(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(L.useProgram(w.program)&&(D=E=T=!0),r.id!==de&&(de=r.id,E=!0),T||fe!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,x.state.sunShadowMap,z),x.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,x.state.directionalShadowMap,z),x.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,x.state.spotShadowMap,z),x.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,x.state.pointShadowMap,z)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,z),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,z),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&tn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(fy===null&&(fy=new nl(dy,16,16,k,_),fy.name=`DFG_LUT`,fy.minFilter=s,fy.magFilter=s,fy.wrapS=xi,fy.wrapT=xi,fy.generateMipmaps=!1,fy.needsUpdate=!0),fy)),E){if(O.setValue(I,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&yt.refreshFogUniforms(A,a),yt.refreshMaterialUniforms(A,r,be,ye,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}l0.upload(I,Cn(b),A,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l0.upload(I,Cn(b),A,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=gt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;on.setup(i,r,c,n,l);let g,v=nn;if(l!==null&&(g=mt.get(l),(v=rn).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ct()),v.setMode(I.LINES)):v.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ct()),i.isLineSegments?v.setMode(I.LINES):i.isLineLoop?v.setMode(I.LINE_LOOP):v.setMode(I.LINE_STRIP)}else i.isPoints?v.setMode(I.POINTS):i.isSprite&&v.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),M=xt.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),nt=this.localClippingEnabled,(tt=wt.init(this.clippingPlanes,nt))===!0&&wt.setGlobalState(this.clippingPlanes,t),F!==null&&Et.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),M=re.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){gn.stop()}function U(){gn.start()}let gn=new vh;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=_t.update(e),a=e.material;a.visible&&j.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,at.z,s,t)}}else a.visible&&j.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),tt===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&L.viewport(pe.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function G(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new cr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(ge),(_e=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),st&&en.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),tt===!0&&wt.setGlobalState(P.clippingPlanes,r),yn(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),P.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=ot);let r=R.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=vt.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,P),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){mn=e,H.setAnimationLoop(e),e===null?gn.stop():gn.start()},H.addEventListener(`sessionstart`,hn),H.addEventListener(`sessionend`,U),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;F!==null&&F.renderStart(e,t);let n=H.enabled===!0&&H.isPresenting===!0,r=N!==null&&(ue===null||n)&&N.begin(P,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera(t),t=H.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,ue),M=xt.get(e,re.length),M.init(t),M.state.textureUnits=z.getTextureUnits(),re.push(M),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,St,t.reversedDepth),nt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,nt),j=bt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,P.sortObjects)}_n(e,t,0,P.sortObjects),j.finish(),F!==null&&F.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(xe,Se),(st=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1)&&en.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&wt.beginShadows();let i=M.state.shadowsArray;if(Et.render(i,e,t),tt===!0&&wt.endShadows(),(r&&N.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)G(n,r,e,i[t]);st&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(j,e,n,n.viewport)}}else r.length>0&&G(n,r,e,t),st&&en.render(e),vn(j,e,t)}ue!==null&&le===0&&(z.updateMultisampleRenderTarget(ue),z.updateRenderTargetMipmap(ue)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),de=-1,fe=null,re.pop(),re.length>0?(M=re[re.length-1],z.setTextureUnits(M.state.textureUnits),tt===!0&&wt.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,F!==null&&F.renderEnd()},this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,L.viewport(pe),L.scissor(me),L.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(pe),L.scissor(me),L.setScissorTest(he),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}de=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,L.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}};new Int32Array(new Float64Array(1).buffer);function my(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function hy(e){let t=new Map,n=new Map,r=e.clone();return gy(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function gy(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)gy(e.children[r],t.children[r],n)}var _y=class extends hp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Cy(e)}),this.register(function(e){return new wy(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new s2(e)}),this.register(function(e){return new c2(e)}),this.register(function(e){return new l2(e)}),this.register(function(e){return new e2(e)}),this.register(function(e){return new t2(e)}),this.register(function(e){return new n2(e)}),this.register(function(e){return new r2(e)}),this.register(function(e){return new Sy(e)}),this.register(function(e){return new i2(e)}),this.register(function(e){return new Ey(e)}),this.register(function(e){return new o2(e)}),this.register(function(e){return new a2(e)}),this.register(function(e){return new by(e)}),this.register(function(e){return new u2(e,Z.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new u2(e,Z.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new d2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=gm.extractUrlBase(e);a=gm.resolveURL(t,this.path)}else a=gm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new vp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===f2){try{a[Z.KHR_BINARY_GLTF]=new h2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new f4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new xy;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new g2(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new _2;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new v2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function vy(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function yy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},by=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],gt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new hm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new fm(s),o.distance=c;break;case`spot`:o=new um(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),o4(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},xy=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return Ts}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],gt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ht))}return Promise.all(r)}},Sy=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cy=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},wy=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},Ty=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ey=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},e2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],gt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ht)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},t2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},n2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],gt),Promise.all(r)}},r2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},i2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],gt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ht)),Promise.all(r)}},a2=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},o2=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return yy(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=yy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},s2=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},c2=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},l2=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},u2=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},d2=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==S2.TRIANGLES&&e.mode!==S2.TRIANGLE_STRIP&&e.mode!==S2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new W,a=new gn,s=new W(1,1,1),c=new ml(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new ol(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new bo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new ol(t.array,t.itemSize,t.normalized))}fi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},f2=`glTF`,p2=12,m2={JSON:0x4e4f534a,BIN:5130562},h2=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,p2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==f2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-p2,i=new DataView(e,p2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===m2.JSON){let r=new Uint8Array(e,p2+a,t);this.content=n.decode(r)}else if(r===m2.BIN){let n=p2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},g2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=e4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=e4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=C2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,gt,n)})})}},_2=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},v2=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},y2=class extends yf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},b2=new gn,x2=class extends y2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return b2.fromArray(i).normalize().toArray(i),i}},S2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},C2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},w2={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},T2={33071:xi,33648:Si,10497:ur},E2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},e4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},t4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},n4={CUBICSPLINE:void 0,LINEAR:lt,STEP:I},r4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function i4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new lf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function a4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function o4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function s4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function c4(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+l4(n.attributes):e.indices+`:`+l4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+l4(e.targets[n]);return t}function l4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function u4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var d4=new q,f4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new xp(this.options.manager):new ym(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return a4(i,a,r),o4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(gm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=E2[r.type],t=C2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new no(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=E2[r.type],o=C2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new xo(f,u/s),t.cache.add(n,c)),p=new wo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new no(f,a,d);if(r.sparse!==void 0){let t=E2.SCALAR,n=C2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new no(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=w2[n.magFilter]||1006,t.minFilter=w2[n.minFilter]||1008,t.wrapS=T2[n.wrapS]||1e3,t.wrapT=T2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ar(e);t.needsUpdate=!0,n(t)}),t.load(gm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),o4(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cu,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new xl,rs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return lf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],gt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ht)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||r4.OPAQUE;if(l===r4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===r4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Ts&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Ts&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Ts){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],gt)}return i.emissiveTexture!==void 0&&a!==Ts&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ht)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),o4(n,i),t.associations.set(n,{materials:e}),i.extensions&&a4(r,n,i),n})}createUniqueName(e){let t=lh.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return p4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=c4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):p4(new bo,o,t),o.mode===S2.TRIANGLE_STRIP?e=e.then(e=>my(e,1)):o.mode===S2.TRIANGLE_FAN&&(e=e.then(e=>my(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?i4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===S2.TRIANGLES||u.mode===S2.TRIANGLE_STRIP||u.mode===S2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new el(l,f):new gc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===S2.LINES)d=new ou(l,f);else if(u.mode===S2.LINE_STRIP)d=new nu(l,f);else if(u.mode===S2.LINE_LOOP)d=new su(l,f);else if(u.mode===S2.POINTS)d=new pu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&s4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),o4(d,i),u.extensions&&a4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&a4(r,c[0],i),c[0];let l=new pi;i.extensions&&a4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new cm(hn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new pm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),o4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new q;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new al(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new up(i,void 0,l);return o4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,d4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new tl:t.length>1?new pi:t.length===1?t[0]:new fi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),o4(o,i),i.extensions&&a4(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new pi;n.name&&(i.name=r.createUniqueName(n.name)),o4(i,n),n.extensions&&a4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(hy(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof rs||e instanceof ar)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(t4[i.path]===t4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),t4[i.path]){case t4.weights:c=ap;break;case t4.rotation:c=sp;break;case t4.translation:case t4.scale:c=lp;break;default:c=n.itemSize===1?ap:lp}let u=r.interpolation===void 0?lt:n4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+t4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=u4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof sp?x2:y2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function p4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=e4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return K.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${K.workingColorSpace}" not supported.`),o4(e,t),function(e,t,n){let r=t.attributes,i=new ua;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=u4(C2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=u4(C2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new lo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var m4=[`hand`,`back`,`feet`],h4={hand:[`Weapon`,`อาวุธ`],back:[`Back`,`หลัง`],feet:[`Feet`,`เท้า`]},g4={hand:[],back:[`air_light`,`air_heavy`],feet:[`dash_light`,`dash_heavy`]},_4=[`food_box`,`lantern`,`flip_flop`,`takraw_ball`,`naga`,`rocket`,`prawn`,`scoop`,`balloon`,`football`,`umbrella`,`puppet`],v4=e=>[...new Set(Object.values(e?.moves??{}).flatMap(e=>[e.projectile?.kind,e.falls]))].filter(e=>_4.includes(e)).map(e=>`acc/shot_${e}`),y4=e=>m4.includes(e?.slot)?e.slot:`hand`,b4=[`B`,`A`,`S`],x4=(e,t,n)=>b4.map(r=>[r,Object.keys(e).filter(i=>!i.startsWith(`_`)&&e[i].tier===r&&y4(e[i])===t&&!n(i)).sort((t,n)=>e[t].price-e[n].price)]).filter(([,e])=>e.length);function S4(e){return e?.accessoryId?[{accessoryId:e.accessoryId,upgradeLevel:e.upgradeLevel??0,sockets:e.sockets??[]},...e.extras??[]]:[]}var C4=e=>S4(e).map(e=>e.accessoryId);function w4(e,t){let n={};for(let r of e)r?.accessoryId&&t?.[r.accessoryId]&&(n[y4(t[r.accessoryId])]??=r);let[r,...i]=m4.map(e=>n[e]).filter(Boolean);return{accessoryId:r?.accessoryId??null,upgradeLevel:r?.upgradeLevel??0,sockets:r?.sockets??[null,null,null],...i.length&&{extras:i}}}function T4(e,t,n){let[r,...i]=[t??[]].flat();for(let t of i){let r=e.accessories?.[t];if(r?.moves?.[n]&&g4[y4(r)].includes(n))return t}return e.accessories?.[r]?.moves?.[n]?r:null}var E4=/^(Shoulder|UpperArm|LowerArm|Hand|Fingers\d|Thumb\d)_[LR]\./,e3=new WeakMap;function t3(e){let t=e?.tracks.find(e=>e.name===`Hips.position`);if(!t)return null;let n=1/0;for(let e=1;e<t.values.length;e+=3)n=Math.min(n,t.values[e]);return n}var n3=(()=>{let e=new Uint8Array(128),t=[[0,.34],[.47,.52],[.6,.8],[.82,1]];for(let n=0;n<128;n++){let r=n/127,i=t[0][1];for(let e=1;e<t.length;e++)i+=(t[e][1]-t[e-1][1])*hn.smoothstep(r,t[e][0]-.012,t[e][0]+.012);e[n]=Math.round(i*255)}let n=new nl(e,128,1,ee);return n.minFilter=n.magFilter=s,n.needsUpdate=!0,n})(),r3=`
uniform vec3 uRimColor; uniform float uRim; uniform vec3 uFlash; uniform float uFlashAmt; uniform vec3 uGain; uniform vec3 uLift;
void main() {`,i3=`
  {
    float rimF = 1.0 - saturate( dot( normalize( vViewPosition ), normalize( normal ) ) );
    rimF = smoothstep( 0.66, 0.76, rimF ) * ( 0.45 + 0.55 * saturate( normal.y + 0.4 ) );
    if ( uGain.x > 1.0 ) {
      // Shaded parts of a fighter turn richer instead of grey (warm skin shadows, deep cloth shadows).
      float dl = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) + 1e-4;
      float sh = 1.0 - smoothstep( 0.55, 1.25, dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) / dl );
      vec3 rich = pow( diffuseColor.rgb / dl, vec3( 0.25 ) );
      outgoingLight *= mix( vec3( 1.0 ), rich / dot( rich, vec3( 0.2126, 0.7152, 0.0722 ) ) * mix( vec3( 1.24, 1.16, 1.34 ), vec3( 1.14, 1.04, 0.98 ), smoothstep( 0.18, 0.45, dl ) ), sh );
      outgoingLight = outgoingLight * uGain + diffuseColor.rgb * uLift;
      // Bright cloth and helmets stay just under the bloom threshold: only rims and real glow may bloom.
      float peak = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
      outgoingLight *= min( 1.0, ( 0.62 + 0.24 * ( 1.0 - exp( - max( 0.0, peak - 0.62 ) * 2.5 ) ) ) / max( peak, 0.62 ) );
    }
    outgoingLight += uRimColor * mix( diffuseColor.rgb * 1.6, vec3( 1.0 ), 0.12 ) * ( rimF * uRim ); // mostly the surface's own colour: hair must not look like plastic
    outgoingLight = mix( outgoingLight, uFlash, uFlashAmt );
  }
  #ifdef OPAQUE
    // One program for solid and for clear: a fighter that turns to glass needs no other one (CharacterModel.setOpacity).
    #undef OPAQUE
    diffuseColor.a = opacity;
  #endif
  #include <opaque_fragment>`,a3=`varying vec3 vInk; varying vec3 vLit; varying vec3 vObj;
`,o3=`
  #include <color_fragment>
  {
    // Dark colours keep their depth under the bright hero light.
    float lum = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
    diffuseColor.rgb *= mix( 0.5, 1.0, smoothstep( 0.0, 0.3, lum ) );
    // Two flat brush tones, slanted like strokes.
    vec3 q = vec3( vObj.x + vObj.y * 0.6, vObj.y - vObj.x * 0.3, vObj.z * 0.8 ) * vec3( 9.0, 26.0, 13.0 );
    float n = sin( q.x + 1.7 * sin( q.z * 0.9 + 1.3 ) ) * sin( q.y + 1.1 * sin( q.x * 1.3 ) ) + 0.5 * sin( q.z * 2.1 + q.y * 0.7 );
    float px = fwidth( n ) + 0.02;
    diffuseColor.rgb *= 1.0 - 0.13 * smoothstep( 0.35 - px, 0.35 + px, n ) + 0.1 * smoothstep( 0.6 - px, 0.6 + px, - n );
    // Painted light on outer edges, ink in the corners and where two colours meet.
    float d = min( vLit.x, min( vLit.y, vLit.z ) );
    float aa = fwidth( d ) + 1e-5;
    diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * 1.35 + 0.05, 0.8 * ( 1.0 - smoothstep( 0.0035 - aa, 0.0035 + aa, d ) ) * min( 1.0, 0.007 / aa ) );
    d = min( vInk.x, min( vInk.y, vInk.z ) ); aa = fwidth( d ) + 1e-5;
    diffuseColor.rgb *= 1.0 - 0.78 * ( 1.0 - smoothstep( 0.0028 - aa, 0.0028 + aa, d ) ) * min( 1.0, 0.0056 / aa );
  }`,s3=new WeakMap;function c3(e){let t=s3.get(e);if(t)return t;t=e.index?e.toNonIndexed():e.clone();let n=t.attributes.position,r=t.attributes.color,i=n.count,a=new Float32Array(i*3).fill(9),o=new Float32Array(i*3).fill(9),s=new Map,c=new Int32Array(i),l=[];for(let e=0;e<i;e++){let t=new W().fromBufferAttribute(n,e);l.push(t);let r=`${Math.round(t.x*5e3)},${Math.round(t.y*5e3)},${Math.round(t.z*5e3)}`;s.has(r)||s.set(r,s.size),c[e]=s.get(r)}let u=new Map,d=[],f=new W,p=new W;for(let e=0;e<i;e+=3){d.push(f.subVectors(l[e+1],l[e]).cross(p.subVectors(l[e+2],l[e])).normalize().clone());for(let t=0;t<3;t++){let n=e+(t+1)%3,r=e+(t+2)%3,i=c[n]<c[r]?`${c[n]}_${c[r]}`:`${c[r]}_${c[n]}`;c[n]!==c[r]&&(u.has(i)?u.get(i).push([e,t,n,r]):u.set(i,[[e,t,n,r]]))}}let m=e=>r?[r.getX(e),r.getY(e),r.getZ(e)]:[1,1,1],h=e=>e[0]*.21+e[1]*.72+e[2]*.07;for(let e of u.values()){if(e.length!==2)continue;let[t,n]=e,r=d[t[0]/3],i=d[n[0]/3],s=r.dot(i),u=f.subVectors(l[n[0]+n[1]],l[t[2]]).dot(r),g=c[t[2]]===c[n[2]]?[n[2],n[3]]:[n[3],n[2]],_=0,v=0;[t[2],t[3]].forEach((e,t)=>{let n=m(e),r=m(g[t]);_=Math.max(_,...n.map((e,t)=>Math.abs(Math.sqrt(Math.abs(e))-Math.sqrt(Math.abs(r[t]))))),v=Math.max(v,Math.min(h(n),h(r)))});let y=null;if(_>.16?y=v>.42?o:a:s<.8&&u>1e-4?y=a:s<.7&&u<-1e-4&&(y=o),y)for(let[t,n,r,i]of e){let e=l[r].distanceTo(l[i]),a=f.subVectors(l[r],l[t+n]).cross(p.subVectors(l[i],l[t+n])).length()/Math.max(e,1e-6);for(let e=0;e<3;e++)y[(t+e)*3+n]=e===n?a:0}}return t.setAttribute(`ink`,new no(a,3)),t.setAttribute(`lit`,new no(o,3)),s3.set(e,t),s3.set(t,t),t}function l3(e){let t=s3.get(e);t&&t!==e&&(t.dispose(),s3.delete(t)),s3.delete(e);for(let t of Object.values(e.userData.shapes??{}))t.dispose();delete e.userData.shapes;for(let n of[e,t]){for(let e of n?.userData.coats?.values()??[])for(let t of e.shapes)t.dispose();n&&delete n.userData.coats}}var u3=`
  #ifdef USE_MAP
    float shade = texture2D( uShade, vMapUv ).r;
    diffuseColor.rgb *= shade > 0.733 ? mix( vec3( 0.733, 0.497, 0.527 ), vec3( 1.0 ), ( shade - 0.733 ) / 0.267 ) : vec3( 0.733, 0.497, 0.527 ) * ( shade / 0.733 );
  #endif`,d3=new nl(new Uint8Array([255]),1,1,ee);d3.needsUpdate=!0;function f3(e,t){let n=e.userData.fx?.uShade;n&&(n.value=t??d3)}var p3=`#include <color_fragment>
  { vec4 coat = texture2D( uCoat, vCoat ); diffuseColor.rgb = diffuseColor.rgb * ( 1.0 - coat.a ) + coat.rgb; }`;function m3(e,t,n){let{fx:r,coat:i=null}=e.userData,a=t?n:null;r&&(t?(r.uCoat??={value:null}).value=t:r.uCoat&&(r.uCoat.value=null),a!==i&&(e.userData.coat=a,e.needsUpdate=!0))}function h3(e,t){delete e.userData.coat,e.userData.body&&(t.uShade={value:d3}),e.userData.isToonFx=!0,e.userData.fx=t;let{paint:n=!1,body:r=!1,emit:i=!1}=e.userData;e.onBeforeCompile=t=>{Object.assign(t.uniforms,e.userData.fx);let{coat:a}=e.userData;a&&(t.vertexShader=`${a===`uv`?``:`attribute vec2 ${a};
`}varying vec2 vCoat;
${t.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vCoat = ${a};`),t.fragmentShader=`uniform sampler2D uCoat; varying vec2 vCoat;
${t.fragmentShader}`),n&&(t.vertexShader=(`attribute vec3 ink; attribute vec3 lit;
`+a3+t.vertexShader).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vInk = ink; vLit = lit; vObj = position;`),t.fragmentShader=a3+t.fragmentShader.replace(`#include <color_fragment>`,o3)),i&&(t.vertexShader=`attribute vec3 emit; varying vec3 vEmit;
${t.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vEmit = emit;`),t.fragmentShader=`varying vec3 vEmit;
${t.fragmentShader}`.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance *= vEmit;`)),r&&(t.vertexShader=`varying float vFace;
`+t.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vFace = step( 0.8, position.y );`),t.fragmentShader=`varying float vFace;
uniform sampler2D uShade;
`+t.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
`+u3).replace(`#include <lights_fragment_begin>`,Y.lights_fragment_begin.replaceAll(`&& receiveShadow`,`&& receiveShadow && vFace < 0.5`))),a&&(t.fragmentShader=t.fragmentShader.replace(`#include <color_fragment>`,p3)),t.fragmentShader=t.fragmentShader.replace(`void main() {`,r3).replace(`#include <opaque_fragment>`,r?i3.replace(`( rimF * uRim )`,`( rimF * uRim * ( 1.0 - 0.65 * vFace ) )`):i3)},e.customProgramCacheKey=()=>(n?`toonpaint`:r?`toonbody`:i?`toonemit`:`toonfx`)+(e.userData.coat??``)}var g3=new W(1.34,1.27,1.18),_3=new W(.13,.115,.105),v3=new W(1,1,1),y3=new W,b3=({rim:e=.35,rimColor:t=0xcfe6ff,flash:n,hero:r=!1}={})=>({uGain:{value:r?g3:v3},uLift:{value:r?_3:y3},uRim:{value:e},uRimColor:{value:new J(t)},uFlash:n?.uFlash??{value:new J(0xffffff)},uFlashAmt:n?.uFlashAmt??{value:0}});function x3(e,t={}){if(/^Fx_/i.test(e.name)){let t=new Ts({name:e.name,map:e.map??null,vertexColors:e.vertexColors??!1,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,fog:!1});return t.userData.glow=!0,t}let n=/^Emis_/i.test(e.name),r=new df({name:e.name,color:e.color??0xffffff,map:e.map??null,gradientMap:n3,alphaMap:e.alphaMap??null,alphaTest:e.alphaTest??0,transparent:e.transparent??!1,opacity:e.opacity??1,side:e.side??0,vertexColors:e.vertexColors??!1,depthWrite:e.depthWrite??!0,forceSinglePass:!0});e.emissive&&(r.emissive.copy(e.emissive),r.emissiveMap=e.emissiveMap??null,r.emissiveIntensity=e.emissiveIntensity??1),n&&(r.userData.glow=!0,r.emissive.getHex()===0&&(r.emissive.copy(e.map?new J(0xffffff):r.color),r.emissiveMap=r.map),r.color.multiplyScalar(.25),r.emissiveIntensity=hn.clamp(r.emissiveIntensity,1,3)*1.15);for(let e of[r.map,r.emissiveMap])e&&(e.anisotropy=8);return r.userData.paint=!!t.paint&&!n,r.userData.body=!!t.body,r.userData.emit=!!e.userData?.emit,h3(r,b3(t)),r}function S3(e,t={}){let n=e.clone();return n.userData={...e.userData},h3(n,b3({rim:e.userData.fx?.uRim.value,...t})),n}function C3(e){if(e.attributes.outlineN)return;e.attributes.normal||e.computeVertexNormals();let t=e.attributes.position,n=e.attributes.normal,r=t.count,i=new Map,a=Array(r);for(let e=0;e<r;e++){let r=`${Math.round(t.getX(e)*5e3)},${Math.round(t.getY(e)*5e3)},${Math.round(t.getZ(e)*5e3)}`;a[e]=r;let o=i.get(r);o||i.set(r,o=[0,0,0]),o[0]+=n.getX(e),o[1]+=n.getY(e),o[2]+=n.getZ(e)}let o=new Float32Array(r*3);for(let e=0;e<r;e++){let t=i.get(a[e]),r=Math.hypot(t[0],t[1],t[2]);r<1e-4&&(t[0]=n.getX(e),t[1]=n.getY(e),t[2]=n.getZ(e),r=1),o[e*3]=t[0]/r,o[e*3+1]=t[1]/r,o[e*3+2]=t[2]/r}e.setAttribute(`outlineN`,new no(o,3))}var w3=`
#include <common>
#include <skinning_pars_vertex>
#include <fog_pars_vertex>
attribute vec3 outlineN;
uniform float uWidth;
void main() {
  vec3 objectNormal = outlineN;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 mvPosition = modelViewMatrix * vec4( transformed, 1.0 );
  vec3 vn = normalize( normalMatrix * objectNormal + vec3( 0.0, 0.0, 1e-5 ) );
  // width grows with distance, so it stays about the same number of pixels
  mvPosition.xyz += vn * uWidth * clamp( - mvPosition.z, 1.5, 26.0 );
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,T3=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4( uColor, 1.0 );
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,E3=new pf;function e6(e){e.castShadow=!0,e.isSkinnedMesh&&![e.material].flat().some(e=>e.alphaTest>0||e.alphaMap||e.alphaToCoverage)&&(e.customDepthMaterial=E3)}var t6=w3.replace(`gl_Position = projectionMatrix * mvPosition;`,`gl_Position = projectionMatrix * mvPosition;
  vec4 back = projectionMatrix * ( mvPosition + vec4( normalize( mvPosition.xyz ) * 0.55, 0.0 ) );
  gl_Position.z = back.z / back.w * gl_Position.w;`),n6=new Map,r6=.00115;function i6(e,t,n,r=!1){let i=`${e}|${t}|${n}|${r}`,a=n6.get(i);return a||(a=new sf({name:r?`Halo`:`Outline`,side:1,fog:!0,toneMapped:!r,vertexShader:r?t6:w3,fragmentShader:T3,uniforms:rf.merge([X.fog,{uWidth:{value:r6*e},uColor:{value:new J(t)}}])}),n6.set(i,a)),a}function a6(e,t,n){let r=[];e.traverse(e=>{e.userData.isOutline&&!e.userData.halo&&r.push(e)});for(let e of r){let r=i6(n,t,!!e.isSkinnedMesh,!0),i=e.isSkinnedMesh?new el(e.geometry,r):new gc(e.geometry,r);e.isSkinnedMesh&&(i.bind(e.skeleton,e.bindMatrix),i.bindMode=e.bindMode),i.name=`Halo`,i.userData.isOutline=i.userData.halo=!0,i.frustumCulled=e.frustumCulled,i.raycast=()=>{},e.add(i)}}function o6(e,t=1,n=724246){C3(e.geometry);let r=i6(t,n,!!e.isSkinnedMesh),i;return e.isSkinnedMesh?((i=new el(e.geometry,r)).bind(e.skeleton,e.bindMatrix),i.bindMode=e.bindMode):i=new gc(e.geometry,r),i.name=`Outline`,i.userData.isOutline=!0,i.frustumCulled=e.frustumCulled,i.raycast=()=>{},e.add(i),e.userData.outline=i,i}var s6={air_heavy:[76,109,126,132,132,125,120,120,120,120,116,107,93,82,76],air_heavy_armed:[76,109,126,132,132,125,120,120,120,120,116,107,93,82,76],air_light:[76,76,76,73,71,71,71,69,72,74,76],air_light_armed:[76,76,76,73,71,71,71,69,72,74,76],backflip_strike:[28,12,8,12,37,133,314,372,406,418,346,176,55,46,28],backstab:[35,31,30,29,29,30,34,18,18,18,18,20,25,34,40,37,35,35],cast:[22,22,22,22,22,24,33,41,41,41,41,42,44,38,33,28,24,22],cast_up:[22,17,13,10,9,8,8,8,9,10,12,19,19,19,19,19,19,19,19,19,18,17,17,18,20,21,21,22],charge:[8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],charge_armed:[8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],counter:[15,15,15,15,20,36,46,47,48,47,43,36,30,24,22],counter_armed:[15,15,15,15,20,36,46,47,48,47,43,36,30,24,22],dash:[27,8,61,84,15,9,56,27],dash_blade:[27,8,61,84,15,9,56,27],dive:[76,112,134,143,146,149,153,149,149,149,149,149,149,149,149,149,149,149],double_jump:[76,198,212,355,412,380,230,95,76,76,76],eat:[22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22],fall:[68,73,76,77,77,76,73,68,59,52,49,49,52,59,68],flurry:[8,30,41,44,44,44,44,44,44,44,44,44,44,44,46,44,44,44,44,44,45,44,44,44,44,44,44,44,44,44,44,43,35,18,8],getup:[25,36,25,36,40,42,53,43,33,26,29,27,26,24,21,20,21,22],grab_slam:[22,22,22,27,45,46,58,73,76,64,47,7,7,7,7,7,7,7,7,8,9,11,13,16,18,20,21,22],gravity_blast:[131,154,170,177,179,182,171,138,138,138,138,138,136,134,130,126,129,131],ground_pound:[8,72,113,131,139,139,139,109,47,47,47,47,48,47,47,44,39,31,21,12,8],ground_pound_armed:[8,72,113,131,139,139,139,109,47,47,47,47,48,47,47,44,39,31,21,12,8],guard:[15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],guard_armed:[15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15],heavy:[22,22,22,22,22,24,33,32,32,32,32,34,38,36,32,27,23,22],heavy_armed:[22,22,22,22,22,24,33,38,37,37,37,39,41,36,32,27,23,22],hit:[22,21,21,21,21,21,22,22,22,22],hover:[101,103,104,106,107,108,108,108,108,107,106,105,103,102,100,98,97,95,94,94,93,94,94,95,96,97,99,101],iai:[8,8,8,18,24,25,24,22,15,14,14,14,16,22,17,13,9,8],idle:[27,31,34,35,33,29,26,27,26,26,26,27,31,34,35,33,29,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27],idle_armor:[8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],idle_blade:[8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8],idle_esper:[131,133,134,136,137,138,139,140,141,141,142,142,142,142,142,142,141,140,140,140,140,140,139,138,137,136,135,133,132,130,129,127,126,124,123,121,120,120,121,121,121,122,123,124,125,126,127,129,130,131],idle_fighter:[26,30,32,33,31,28,26,26,26,26,26,26,30,32,33,31,28,26,26,26,26,26,26],idle_ninja:[28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],idle_spy:[35,35,35,36,36,36,36,37,37,37,37,37,37,36,36,36,36,35,35,35,34,34,33,33,33,33,34,34,34,34,34,34,33,33,33,33,34,34,35],idle_staff:[22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22],iron_backhand:[8,8,8,8,8,8,8,8,8,8,8,7,7,7,8],judo_throw:[35,43,44,46,44,45,33,6,6,6,6,7,11,44,72,48,37,35],jump:[20,47,52,52,53,51,60,70,75,76],knife_jab:[35,31,31,35,32,32,34,33,32,31,35],knockdown:[109,103,83,42,24,38,41,41,37,27,25,25,25,25,25],ko:[22,23,24,25,25,25,23,20,19,17,49,60,72,31,21,25,27,27,25,33,25,25,25,25,25],kunai_slash:[28,27,28,25,34,29,34,28,21,24,28],land:[20,11,8,9,12,16,20,22],launch:[32,55,121,205,262,284,298,295,287,275,199,159,130,107,59,81,142,172,157,184,189],light1:[22,22,22,26,35,33,34,40,33,25,22],light1_armed:[22,22,22,26,35,33,34,40,33,25,22],light2:[22,32,35,29,24,24,23,19,17,20,22],light3:[21,40,43,12,16,18,23,23,21,19,16,11,21,21,22],mental_wave:[131,137,140,141,141,147,163,163,163,160,148,137,132,131,131],overhead_smash:[26,38,47,55,57,61,52,44,44,44,44,44,43,40,36,32,28,26],overhead_smash_armed:[26,38,47,55,57,61,52,44,44,44,44,44,43,40,36,32,28,26],pickup:[22,22,21,21,21,21,21,22,22,22,22],psy_burst:[131,150,168,173,172,160,176,181,182,180,172,159,145,136,131],psy_shock:[131,132,132,131,160,160,158,148,137,132,131],punch_big:[22,16,12,10,8,8,8,11,22,21,20,20,20,21,23,28,35,29,26,23,22],roundhouse:[26,38,43,44,12,18,23,33,32,31,27,21,16,11,28,27,26,26],run:[15,12,30,78,45,20,9,19,54,79,26,15],run_blade:[15,12,30,78,45,20,9,19,54,79,26,15],run_staff:[15,12,30,78,45,20,9,19,54,79,26,15],running_straight:[26,35,40,41,41,47,62,54,62,62,62,66,74,58,41,36,29,26],shadow_kick:[28,37,45,47,65,141,209,209,209,209,171,87,35,22,28],shadow_trip:[35,34,34,34,36,42,69,68,67,63,45,42,38,35,35],shield_bash:[8,8,8,8,8,11,23,19,17,16,15,17,22,32,24,17,10,8],shoot:[22,22,22,22,22,22,22,22,22,22,22],shoulder:[22,15,10,8,8,12,27,44,44,44,44,44,43,41,37,31,25,22],shoulder_tackle:[8,8,8,8,8,13,29,43,42,41,40,40,42,43,35,24,13,8],slam:[22,72,101,112,115,115,116,93,7,7,7,7,7,7,9,11,14,17,19,21,22],slam_armed:[22,72,101,112,115,115,116,93,7,7,7,7,7,7,9,11,14,17,19,21,22],slash1:[8,8,8,17,45,41,41,41,41,34,8],slash2:[44,44,44,44,8,8,8,8,8,7,8],slash3:[8,8,8,34,61,60,47,36,45,48,48,48,48,46,45,40,21,8],slide_kick:[28,8,8,8,8,21,30,30,29,29,30,29,15,17,28],spin_kick:[28,24,22,23,30,30,30,26,25,26,28],staff1:[22,11,8,17,36,36,37,41,33,26,22],staff2:[22,22,22,15,8,8,8,8,13,17,22],staff3:[22,21,23,24,28,32,31,44,45,45,45,43,41,38,33,28,24,22],stun:[8,8,9,9,9,9,9,9,9,9,9,9,8,8,8,8,9,9,9,9,9,9,9,9,9,9,8,8],sweep_kick:[35,28,28,27,28,28,28,28,30,32,35],tele_push:[131,141,146,142,157,157,155,145,136,132,131],throw:[22,21,22,22,23,37,33,33,33,33,38,36,30,24,22],thrust:[8,8,8,8,11,33,36,36,36,37,40,43,43,21,8],thrust_staff:[22,14,10,8,11,33,36,36,36,36,39,38,31,25,22],victory:[8,15,25,36,46,53,57,58,55,49,41,31,20,11,8,8,8,8,8,8,8,8,8,8,8,8,8,8],wave:[8,15,19,21,22,22,33,42,39,39,39,39,40,45,45,40,21,8]},c6={step:.8,all:1.02,glove:1.4,head:1.42,round:.93,hand:1.5,foot:1.32,len:{arm:.76,leg:.64,body:.82},thick:((e,t,n,r,i=1.05)=>({Shoulder:1.12,UpperArm:e,LowerArm:t,UpperLeg:n,LowerLeg:r,Hips:i,Spine:i,Chest:i}))(1.34,1.54,1.18,1.32),eyes:1.38,low:.008},l6={UpperArm:`arm`,LowerArm:`arm`,UpperLeg:`leg`,LowerLeg:`leg`,Spine:`body`,Chest:`body`,Neck:`body`},u6=.07,d6=new q,f6=new W,p6=new W(1,c6.round,1),m6=(e,t,n,r=null)=>({id:e,name:t,nameTh:n,headPart:r,portrait:`ui/portraits/${e}.webp`}),h6={fighter:m6(`fighter`,`Fighter`,`นักสู้`),fighter_girl:m6(`fighter_girl`,`Fighter Girl`,`นักสู้หญิง`),ninja:m6(`ninja`,`Ninja`,`นินจา`,`acc/head_ninja`),armor:m6(`armor`,`Armor`,`เกราะเหล็ก`,`acc/head_armor`),esper:m6(`esper`,`Esper`,`เอสเปอร์`),spy:m6(`spy`,`Spy`,`สายลับ`),mage:m6(`mage`,`Mage`,`จอมเวท`,`acc/hat_wizard`),android:m6(`android`,`Android`,`แอนดรอยด์`)},g6=Object.keys(h6);function _6(e){let t=typeof e==`string`?e.replace(/^preset:/,``):``;return Object.hasOwn(h6,t)?t:null}function v6(e,t){return h6[_6(e)??_6(t)??`fighter`]}var y6={ninja:{name:`Ninja hood`,nameTh:`ผ้าคลุมนินจา`,model:`acc/head_ninja`,hair:`hide`},knight:{name:`Knight helmet`,nameTh:`หมวกอัศวิน`,model:`acc/head_armor`,hair:`hide`},racer:{name:`Racing helmet`,nameTh:`หมวกกันน็อก`,model:`acc/head_racer`,hair:`hide`},wizard:{name:`Wizard hat`,nameTh:`หมวกแม่มด`,model:`acc/hat_wizard`,hair:`press`},ngob:{name:`Ngob`,nameTh:`งอบ`,model:`acc/hat_ngob`,hair:`press`},cap:{name:`Cap`,nameTh:`หมวกแก๊ป`,model:`acc/hat_cap`,hair:`press`},rider:{name:`Open helmet`,nameTh:`หมวกกันน็อกเปิดหน้า`,model:`acc/hat_rider`,hair:`press`},crest:{name:`Crested helmet`,nameTh:`หมวกอัศวินพู่แดง`,model:`acc/hat_knight`,hair:`press`,neck:1},robot:{name:`Robot helmet`,nameTh:`หมวกหุ่นยนต์`,model:`acc/hat_robot`,hair:`press`},shower_cap:{name:`Shower cap`,nameTh:`หมวกอาบน้ำ`,model:`acc/hat_shower_cap`,hair:`press`},head_wrap:{name:`Checked head wrap`,nameTh:`ผ้าขาวม้าโพกหัว`,model:`acc/hat_head_wrap`,hair:`press`},duck:{name:`Duck hat`,nameTh:`หมวกเป็ดเหลือง`,model:`acc/hat_duck`,hair:`press`},fox_ears:{name:`Fox ears`,nameTh:`หูจิ้งจอก`,model:`acc/hat_fox_ears`,hair:`free`},cat_ears:{name:`Cat ears`,nameTh:`หูแมว`,model:`acc/hat_cat_ears`,hair:`free`}},b6=`none`,x6=[`press`,`hide`,`free`],S6=e=>typeof e==`string`&&/^ugc:[\w-]{4,80}$/.test(e),C6=e=>e===`none`||S6(e)||typeof e==`string`&&Object.hasOwn(y6,e)?e:null;function w6(e){let{headPart:t}=v6(e?.skinId,e?.skinBase),n=C6(e?.hat);return S6(n)?{model:n}:n?y6[n]??null:Object.values(y6).find(e=>e.model===t)??null}function T6(e){let t=e?.attach??[];return t.some(e=>e.poses||e.socket===`Socket_Hand_L`)?null:t.find(e=>e.socket===`Socket_Hand_R`)??null}function E6(e){let t=w6(e);return Object.keys(y6).find(e=>y6[e]===t)??null}var eb={soi_brawler:{name:`Soi Brawler`,nameTh:`นักสู้ปากซอย`},shadow_ninja:{name:`Shadow Ninja`,nameTh:`นินจาเงา`},temple_guard:{name:`Temple Guard`,nameTh:`ผู้พิทักษ์วัด`},mind_esper:{name:`Mind Esper`,nameTh:`พลังจิต`},night_spy:{name:`Night Spy`,nameTh:`สายลับราตรี`},win_rider:{name:`Win Rider`,nameTh:`พี่วิน`},street_chef:{name:`Street Chef`,nameTh:`เชฟข้างทาง`},siam_hero:{name:`Siam Hero`,nameTh:`ฮีโร่สยาม`},songkran_splash:{name:`Songkran Splash`,nameTh:`สงกรานต์`},ring_champion:{name:`Ring Champion`,nameTh:`แชมป์มวย`}},tb={top:{name:`Top`,nameTh:`เสื้อ`},bottom:{name:`Bottom`,nameTh:`กางเกง`},shoes:{name:`Shoes`,nameTh:`รองเท้า`}},nb={C:{name:`Regular`,nameTh:`โครงปกติ`},S:{name:`Slim`,nameTh:`โครงผอม`}},rb={spiky:{name:`Spiky`,nameTh:`ตั้งแหลม`,file:`A`},short:{name:`Messy short`,nameTh:`สั้นยุ่ง`,file:`B`},undercut:{name:`Undercut`,nameTh:`ปัดข้าง ไถข้าง`,file:`C`},topknot:{name:`Topknot`,nameTh:`จุก`,file:`D`},fringe:{name:`Straight fringe`,nameTh:`หน้าม้าตรง`,file:`E`},pompadour:{name:`Pompadour`,nameTh:`ปอมปาดัว`,file:`F`},bob:{name:`Bob`,nameTh:`บ๊อบ`,file:`G`},ponytail:{name:`Ponytail`,nameTh:`หางม้า`,file:`H`},buns:{name:`Two buns`,nameTh:`ซาลาเปาคู่`,file:`I`},twintails:{name:`Braids`,nameTh:`เปียคู่`,file:`J`},long:{name:`Long waves`,nameTh:`ยาวลอน`,file:`K`},mohawk:{name:`Mohawk`,nameTh:`โมฮอว์ก`,file:`L`}},ib=[`#8a5230`,`#5b3a2a`,`#34323e`,`#d9a441`,`#c23a34`,`#e07b39`,`#e889ac`,`#9a7be0`,`#4a9ad6`,`#3f8f6b`,`#d8dbe6`,`#7a4a2c`],ab=`none`,ob=(e,t,n,r,i)=>({top:e,bottom:e,shoes:e,frame:t,hair:n,color:r,eyes:i}),sb={fighter:ob(`soi_brawler`,`C`,`short`,`#8a5230`,13),fighter_girl:ob(`ring_champion`,`S`,`ponytail`,`#5b3a2a`,13),ninja:ob(`shadow_ninja`,`C`,`spiky`,`#34323e`,13),armor:ob(`temple_guard`,`C`,`mohawk`,`#7a4a2c`,13),esper:ob(`mind_esper`,`S`,`undercut`,`#d8dbe6`,13),spy:ob(`night_spy`,`C`,`pompadour`,`#2f2c33`,13),mage:ob(`songkran_splash`,`S`,`long`,`#9a7be0`,13),android:ob(`win_rider`,`C`,`fringe`,`#4a9ad6`,13)},cb=(e,t)=>typeof t==`string`&&Object.hasOwn(e,t),lb={top:e=>e===`none`||cb(eb,e),bottom:e=>e===`none`||cb(eb,e),shoes:e=>e===`none`||cb(eb,e),frame:e=>cb(nb,e),hair:e=>e===`none`||cb(rb,e),color:e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e),eyes:e=>Number.isInteger(e)&&e>=1&&e<=13};function ub(e){let t={};if(e&&typeof e==`object`)for(let n of Object.keys(lb))Object.hasOwn(e,n)&&lb[n](e[n])&&(t[n]=e[n]);return Object.keys(t).length?t:null}var db=(e,t)=>e===`gear`?typeof t==`string`&&/^[a-z][a-z0-9_]{1,31}$/.test(t):e===`hair`?cb(rb,t):e===`hat`?cb(y6,t):e===`eyes`?typeof t==`string`&&/^[1-9]\d?$/.test(t)&&+t<=13:cb(tb,e)&&cb(eb,t),fb=[`eyes`,`hair`,`hat`,`gear`];function pb(e){let t=[];if(Array.isArray(e))for(let n of e)db(n?.part,n?.of)&&typeof n.png==`string`&&/^data:image\/(png|webp);base64,[A-Za-z0-9+/]+=*$/.test(n.png)&&!t.some(e=>e.part===n.part&&e.of===n.of)&&t.push({part:n.part,of:n.of,png:n.png});return t.length?t:null}var mb=(e,t,n)=>e?.find(e=>e.part===t&&e.of===n)?.png??null,hb=(e,t)=>({...sb[e]??sb.fighter,...ub(t)});function gb(e){let t=[`body/body_C`,_b(e.eyes),`body/mouth`];e.frame!==`C`&&t.push(`body/body_${e.frame}`),e.hair!==`none`&&t.push(`body/hair_${rb[e.hair].file}`);for(let n of Object.keys(tb))e[n]!==`none`&&t.push(`body/outfit_${e[n]}_${e.frame}`);return{models:[...new Set(t)],pictures:[yb(e.eyes),...bb]}}var _b=e=>e===13?`body/eyes_oval`:`body/eyes`,vb=e=>`models/body/shade/${rb[e]?.file??`none`}.webp`,yb=e=>`models/body/eyes/eyes_${String(e).padStart(2,`0`)}.webp`,bb=[`models/body/mouths/mouths_normal.webp`,`models/body/mouths/mouths_expressions.webp`],Q=180,xb=90,Sb=.6,Cb=Math.PI*2,{min:wb,max:Tb,floor:Eb,hypot:e8,sin:t8,cos:n8,atan2:r8,asin:i8}=Math;function a8(e,t,n){let r=new Float32Array(16200).fill(1/0),i=[0,0,0],a=[0,0,0],o=[0,0,0],s=[0,0,0],c=[];for(let e=0;e<xb;e++)for(let t=0;t<Q;t++){let n=(t+.5)/Q*Cb-Math.PI,r=(e+.5)/xb*Math.PI-Math.PI/2;c.push(t8(n)*n8(r),t8(r),n8(n)*n8(r))}for(let l=0;l<e.length;l+=9){for(let n=0;n<3;n++)a[n]=e[l+n]-t[n],o[n]=e[l+3+n]-t[n]-a[n],s[n]=e[l+6+n]-t[n]-a[n];let u=9,d=-9,f=9,p=-9,m=[];for(let[e,t]of[[0,0],[1,0],[0,1]]){let n=[0,1,2].map(n=>a[n]+o[n]*e+s[n]*t),r=i8(n[1]/(e8(...n)||1));u=wb(u,r),d=Tb(d,r),m.push(r8(n[0],n[2]))}for(let e of m){let t=m[0]+(e-m[0]+3*Math.PI)%Cb-Math.PI;f=wb(f,t),p=Tb(p,t)}let h=p-f>2.2||d>1.35,g=Tb(0,Eb((u+Math.PI/2)/Math.PI*xb)-2),_=h&&d>.9?89:wb(89,Eb((d+Math.PI/2)/Math.PI*xb)+2),v=h?0:Eb((f+Math.PI)/Cb*Q)-1,y=h?179:Eb((p+Math.PI)/Cb*Q)+1,b=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],x=a[0]*b[0]+a[1]*b[1]+a[2]*b[2];for(let e=g;e<=_;e++)for(let t=v;t<=y;t++){let l=(t%Q+Q)%Q,u=e*Q+l;i[0]=c[u*3],i[1]=c[u*3+1],i[2]=c[u*3+2];let d=i[0]*b[0]+i[1]*b[1]+i[2]*b[2];if(d>-1e-12&&d<1e-12)continue;let f=x/d;if(f<n||f>=r[u])continue;let p=i[0]*f-a[0],m=i[1]*f-a[1],h=i[2]*f-a[2],g=o[0]*o[0]+o[1]*o[1]+o[2]*o[2],_=o[0]*s[0]+o[1]*s[1]+o[2]*s[2],v=s[0]*s[0]+s[1]*s[1]+s[2]*s[2],y=p*o[0]+m*o[1]+h*o[2],S=p*s[0]+m*s[1]+h*s[2],C=g*v-_*_;if(!(C>0))continue;let w=(y*v-S*_)/C,T=(S*g-y*_)/C;w<-.01||T<-.01||w+T>1.01||(r[u]=f)}}return r}var o8=(e,t,n,r)=>{let i=(t+Math.PI)/Cb*Q-.5,a=wb(88.999,Tb(0,(n+Math.PI/2)/Math.PI*xb-.5)),o=Eb(i),s=Eb(a),c=i-o,l=a-s,u=(t,n)=>e[n*Q+(t+Q)%Q];return r?(u(o,s)*(1-c)+u(o+1,s)*c)*(1-l)+(u(o,s+1)*(1-c)+u(o+1,s+1)*c)*l:wb(u(o,s),u(o+1,s),u(o,s+1),u(o+1,s+1))},s8=`563 553 533 522 507 487 470 452 425 412 403 416 420 420 421 420 418 417 416,528 526 517 507 490 461 437 410 386 397 402 401 400 404 415 419 419 418 417,510 489 482 475 456 425 397 380 365 368 399 396 382 386 402 416 421 420 419,441 430 437 447 424 398 373 358 356 352 380 394 369 374 393 414 423 424 423,399 401 416 432 414 389 369 354 358 370 373 373 365 374 393 416 428 428 428,405 410 430 440 424 401 382 372 362 366 369 369 378 389 405 425 434 435 435,425 428 443 449 437 421 408 403 393 389 391 397 404 416 428 439 445 446 446,454 457 460 462 460 443 435 429 423 419 417 422 429 439 446 452 454 456 454,481 483 483 482 477 466 457 448 441 437 440 443 446 454 459 461 464 463 463,489 489 488 487 484 477 472 465 458 456 455 459 463 465 470 472 472 472 472,489 489 489 488 486 483 479 474 471 470 470 472 473 477 479 480 480 480 480,486 487 487 487 486 485 483 481 479 478 478 479 480 481 481 481 481 480 480,484 485 485 485 484 484 483 482 481 480 480 480 481 481 481 481 480 480 480,482 482 482 482 482 482 482 482 481 481 481 481 481 481 481 480 480 480 480,481 481 481 481 481 481 481 481 481 481 481 481 481 481 481 481 481 481 481`.split(`,`).map(e=>e.split(` `).map(e=>e/1e3)),c8=(e,t)=>{let n=wb(17.999,Math.abs(e)/Math.PI*18),r=wb(13.999,Tb(0,t/Math.PI*18+5)),i=Eb(n),a=Eb(r),o=n-i,s=r-a;return(s8[a][i]*(1-o)+s8[a][i+1]*o)*(1-s)+(s8[a+1][i]*(1-o)+s8[a+1][i+1]*o)*s},l8=48,u8=e=>((e+Math.PI)/Cb*l8+l8)%l8;function d8(e){let t=e.map((t,n)=>Tb(t,e[(n+1)%l8],e[(n+l8-1)%l8],e[(n+2)%l8],e[(n+l8-2)%l8]));for(let e=0;e<2;e++)t=t.map((e,n)=>(e*2+t[(n+1)%l8]+t[(n+l8-1)%l8])/4);return t}var f8=(e,t)=>{let n=u8(t),r=Eb(n),i=n-r;return e[r%l8]*(1-i)+e[(r+1)%l8]*i};function p8(e,t,n,r,{gap:i=.018,flare:a=.55,most:o=.15,share:s=.7,hang:c=.2,dark:l=null,neck:u=0}={}){let d=a8(t,n,.38*r),f=function(e,t,n){let r=e.map(e=>e-t),i=Cb/Q,a=Math.PI/xb;for(let e=0;e<2;e++)for(let e of[!0,!1])for(let t=0;t<xb;t++){let o=e?89-t:t,s=n8((o+.5)/xb*Math.PI-Math.PI/2);for(let e of[!0,!1])for(let t=0;t<Q*1.2;t++){let c=(e?t:359-t)%Q,l=o*Q+c,u=r[l];u=wb(u,r[o*Q+(e?(c+Q-1)%Q:(c+1)%Q)]+n*i*s),o>0&&(u=wb(u,r[l-Q]+n*a)),o<89&&(u=wb(u,r[l+Q]+n*a)),r[l]=u}}return r}(d,i*r,a*r),p=function(e,t){let n=new Float32Array(Q).fill(1/0);n.brim=new Uint8Array(Q);for(let t=0;t<Q;t++){let r=0;for(let i=86;i>=0;i--){let a=e[i*Q+t];if(a!==1/0){if(r&&a>r*1.12)break;r=a,n[t]=a*t8((i+.5)/xb*Math.PI-Math.PI/2)}}}for(let r=0;r<Q;r++)if(n[r]<1/0)for(let i=0;i<xb;i++){let a=e[i*Q+r],o=(i+.5)/xb*Math.PI-Math.PI/2;a<1/0&&a*n8(o)>t&&(n.brim[r]=1)}return n}(d,.62*r),m=e.attributes.position.array,h=m.length/3,g=new Float32Array(m),_=function(e){if(e.userData.piece)return e.userData.piece;let t=e.attributes.position.array,n=e.index.array,r=t.length/3,i=new Int32Array(r).map((e,t)=>t),a=e=>{for(;i[e]!==e;)e=i[e]=i[i[e]];return e},o=new Map;for(let e=0;e<r;e++){let n=`${t[e*3].toFixed(4)},${t[e*3+1].toFixed(4)},${t[e*3+2].toFixed(4)}`;o.has(n)?i[a(e)]=a(o.get(n)):o.set(n,e)}for(let e=0;e<n.length;e+=3)i[a(n[e+1])]=a(n[e]),i[a(n[e+2])]=a(n[e]);return e.userData.piece=i.map((e,t)=>a(t))}(e),v=new Map,y=new Map,b=new Set,x=new Set,S=(e,t)=>e.set(t,(e.get(t)||0)+1),C=new Float32Array(h),w=new Float32Array(h),T=new Float32Array(h),E=new Float32Array(h),D=new Float32Array(16200).fill(1/0),ee=(e,t)=>wb(89,Tb(0,Eb((t+Math.PI/2)/Math.PI*xb)))*Q+(Eb((e+Math.PI)/Cb*Q)%Q+Q)%Q;for(let e=0;e<h;e++){let t=m[e*3]-n[0],i=w[e]=m[e*3+1]-n[1],a=m[e*3+2]-n[2],s=e8(t,i,a),l=C[e]=r8(t,a),u=i8(i/s),h=_[e];T[e]=e8(t,a),E[e]=p[(Eb((l+Math.PI)/Cb*Q)%Q+Q)%Q],i<E[e]-c*r&&b.add(h),S(v,h),(s-o8(f,l,u,!0)>o*r||s<o8(d,l,u,!0))&&S(y,h)}for(let[e,t]of y)t>s*v.get(e)&&!b.has(e)&&x.add(e);let O=new Float32Array(l8).fill(0),k=new Float32Array(l8),A=new Map;for(let e=0;e<l8;e++){let t=Eb((e+.5)/l8*Q),n=p[t];if(n===1/0){O[e]=1/0;continue}let a=0;for(;a<89&&d[a*Q+t]===1/0;)a++;let o=1/0;for(let e=a;e<xb;e++){let i=d[e*Q+t],a=(e+.5)/xb*Math.PI-Math.PI/2;if(i*t8(a)>n+.1*r)break;i*t8(a)>=n-1e-6&&(o=wb(o,i*n8(a)))}O[e]=Tb(o-i*r,.36*r)}for(let e=0;e<h;e++){let t=_[e],n=E[e];if(!(x.has(t)||n===1/0)&&w[e]<n+.08*r&&w[e]>n-.3*r){let r=Eb(u8(C[e]))%l8,i=T[e]-O[r]-.6*Tb(0,n-w[e]);A.has(t)||A.set(t,new Float32Array(l8));let a=A.get(t);i>a[r]&&(a[r]=i),b.has(t)&&i>k[r]&&(k[r]=i)}}let te=1e-6;for(let e of A.values())for(let t of e)te=Tb(te,t);for(let[e,t]of A)A.set(e,d8(t));let j=d8(k);for(let e=0;e<h;e++)if(!x.has(_[e])){let t=w[e],n=e8(T[e],t),r=ee(C[e],i8(t/n)),i=r%Q;for(let e=-3;e<=3;e++)for(let t=-4;t<=4;t++){let a=Eb(r/Q)+e;if(a>=0&&a<xb){let e=a*Q+(i+t+Q)%Q;n<D[e]&&(D[e]=n)}}}let M=new Uint8Array(h);for(let e=0;e<h;e++){let t=_[e],i=t8(C[e]),a=n8(C[e]),o=E[e],s=T[e],c=w[e];if(x.has(t)){let t=e8(s,c),n=wb(1,wb(D[ee(C[e],i8(c/t))],.46*r)/t);s*=n,c*=n}else if(o<1/0){let n=A.get(t),i=u*wb(1,Tb(0,(Math.abs(C[e])-1.8)/.3)),a=wb(1,Tb(0,(o-c)/((.6-.3*i)*r))),l=b.has(t)?f8(j,C[e]):n?f8(n,C[e]):0;l>0&&(s=Tb(.12*r,s-(l+(b.has(t)?0:.03*r*(1-l/te)))*(1-(.5+.45*i)*a*a*(3-2*a))))}{let t=e8(s,c),n=i8(c/t),i=e8(T[e],w[e]),a=(c8(C[e],n)+.03)*r,o=wb(i,a+.15*Tb(0,i-a)),l=wb(1,Tb(0,(n+1.05)/.2));if(t<o){let e=1+(o/t-1)*l;s*=e,c*=e}}c<o&&c>o-.12*r&&!p.brim[(Eb((C[e]+Math.PI)/Cb*Q)%Q+Q)%Q]&&(s=wb(s,f8(O,C[e])+.9*(o-c))),u&&c<.1*r&&Math.abs(C[e])>.6&&Math.abs(C[e])<1.5&&(s=wb(s,.42*r));let l=e8(s,c),m=i8(c/l),h=o8(f,C[e],m,!0),v=o8(d,C[e],m,!1),y=c<o&&m<0&&v*n8(m)<1.5*f8(O,C[e]);if(l>h&&v<1/0&&!y&&(s*=h/l,c*=h/l),g[e*3]=n[0]+i*s,g[e*3+1]=n[1]+c,g[e*3+2]=n[2]+a*s,!(y&&l>v))for(let t=.03;t<.9&&!M[e];t+=.045){let n=s+t*r,i=c-Sb*t*r,a=e8(n,i);a>o8(d,C[e],i8(i/a),!0)&&(M[e]=1)}}if(u){let e=new Map;for(let t=0;t<h;t++)!M[t]&&g[t*3+1]-n[1]<E[t]&&S(e,_[t]);for(let t=0;t<h;t++)Math.abs(C[t])>1.5&&(e.get(_[t])||0)<.22*v.get(_[t])&&(M[t]=1)}let ne=e.index.array,re=[],N=[];for(let{start:t,count:n,materialIndex:r}of e.groups.length?e.groups:[{start:0,count:ne.length,materialIndex:0}]){let e=re.length;for(let e=t;e<t+n;e+=3){let t=ne[e],n=ne[e+1],r=ne[e+2];M[t]&&M[n]&&M[r]||re.push(t,n,r)}N.push([e,re.length-e,r])}let P=function(e){let t=new bo;for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);return t}(e);if(P.setAttribute(`position`,new no(g,3)),l){let e=new Float32Array(ne.length*3);for(let t=0;t<ne.length;t++)for(let n=0;n<3;n++)e[t*3+n]=m[ne[t]*3+n];let t=a8(e,n,.2*r),i=Math.PI/18,a=[],o=[],s=[],c=new Map,u=(e,n)=>t[ee(e,n)]<1/0,d=(e,t)=>{let s=`${(e+36)%36},${t}`;if(!c.has(s)){let l=e*i-Math.PI,u=t*i,d=(c8(r8(t8(l),n8(l)),u)+.014)*r,f=[t8(l)*n8(u),t8(u),n8(l)*n8(u)];c.set(s,h+c.size),a.push(n[0]+f[0]*d,n[1]+f[1]*d,n[2]+f[2]*d),o.push(...f)}return c.get(s)};for(let e=0;e<36;e++)for(let t=-4;t<7;t++){let n=(e+.5)*i-Math.PI,a=(t+.5)*i,o=p[Eb((n+Math.PI)/Cb*Q)%Q];if(Math.abs(n)<(t<1?1.95:1.2)||o===1/0||c8(n,a)*r*t8(a)>o+.12*r)continue;let c=!0;for(let e of[-.5,0,.5])for(let t of[-.5,0,.5])c&&=u(n+e*i,a+t*i);if(c){let n=d(e,t),r=d(e+1,t),i=d(e+1,t+1),a=d(e,t+1);s.push(n,r,i,n,i,a)}}if(s.length){let e=c.size,t=(t,n)=>{let r=P.attributes[t];if(!r)return;let i=new no(new r.array.constructor((h+e)*r.itemSize),r.itemSize,r.normalized);for(let e=0;e<h;e++)for(let t=0;t<r.itemSize;t++)i.setComponent(e,t,r.getComponent(e,t));for(let t=0;t<e;t++)for(let e=0;e<r.itemSize;e++)i.setComponent(h+t,e,n(t,e));P.setAttribute(t,i)};t(`position`,(e,t)=>a[e*3+t]),t(`normal`,(e,t)=>o[e*3+t]),t(`outlineN`,(e,t)=>-o[e*3+t]),t(`uv`,(e,t)=>l[t]),t(`skinIndex`,()=>0),t(`skinWeight`,(e,t)=>+!t);let n=N[0];re.splice(n[0]+n[1],0,...s);for(let e of N.slice(1))e[0]+=s.length;n[1]+=s.length}}P.setIndex(re),P.clearGroups();for(let e of N)P.addGroup(...e);return P}var m8=2,h8=[233,196,165],g8=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})};function _8(e){let t=g8(512,512);return t.imageSmoothingQuality=`high`,t.drawImage(e,0,0,e.width/2,e.height/4,0,0,512,256),t.getImageData(0,0,512,512).data}function v8(e,t){let n=new Uint8Array(t*t),r=new Int32Array(t*t),i=0;for(let a=0;a<n.length;a++){if(n[a]||e[a*4+3]<60||i===250)continue;let o=0;n[a]=++i,r[o++]=a;for(let a=0;a<o;a++){let s=r[a],c=s%t;for(let a of[c>0?s-1:-1,c<t-1?s+1:-1,s-t,s+t])a>=0&&a<n.length&&!n[a]&&e[a*4+3]>=60&&(n[a]=i,r[o++]=a)}if(o<60){for(let e=0;e<o;e++)n[r[e]]=0;i--}}return n}var y8=class{constructor(e){let{width:t,height:n}=e.image,r=g8(t,n);r.drawImage(e.image,0,0);let i=r.getImageData(0,0,t,n).data;this.W=t/2,this.H=n/4,this.art=r.getImageData(0,0,this.W,this.H).data,r.canvas.width=0,this.tex=new nl(new Uint8Array(i.buffer),t,n,T),Object.assign(this.tex,{colorSpace:e.colorSpace,anisotropy:e.anisotropy,magFilter:s,minFilter:l,generateMipmaps:!0}),this.tex.repeat.copy(e.repeat),this.paper=g8(this.W,this.H)}draw(e){let{W:t,H:n,paper:r}=this;r.clearRect(0,0,t,n),r.globalCompositeOperation=`lighter`,r.globalAlpha=.25;for(let[i,a]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])r.drawImage(e,0,0,e.width,e.height/2,i,a,t,n);return this.tex.needsUpdate=!0,function(e,t,n,r,i,a){let o=!1;for(let s=0;s<a;s++)for(let c=0;c<i;c++){let l=(s*i+c)*4,u=(s*t+c)*4,d=c<m8||s<m8||c>=i-m8||s>=a-m8?0:r[l+3]/255,f=n[l+3]/255*(1-d),p=d+f;d&&(o=!0);for(let t=0;t<3;t++)e[u+t]=p?Math.round((r[l+t]*d+n[l+t]*f)/p):h8[t];e[u+3]=Math.round(p*255)}return o}(this.tex.image.data,t*2,this.art,r.getImageData(0,0,t,n).data,t,n)}dispose(){this.tex.dispose()}},b8=.4012345679,x8=(e,t)=>{let n=null;return e.scene.traverse(e=>{e.isMesh&&(!t||e.name.toLowerCase().startsWith(t))&&(n??=e)}),n},S8=(e,t=[])=>{let n=new bo;n.setIndex(e.index);for(let[r,i]of Object.entries(e.attributes))t.includes(r)||n.setAttribute(r,i);for(let t of e.groups)n.addGroup(t.start,t.count,t.materialIndex);return n},C8=class{constructor(e,t,n,r){let i=x8(e,t),a=i.skeleton.bones.map(e=>e.name),o=n.skeleton.bones,s=a.length===o.length&&a.every((e,t)=>e===o[t].name),c=this.mesh=new el(i.geometry,r(i.material));c.name=t,c.bind(s?n.skeleton:new al(a.map(e=>o.find(t=>t.name===e)),i.skeleton.boneInverses),n.bindMatrix),e6(c),c.receiveShadow=!0,c.frustumCulled=!1,c.userData.toon=!0,this.cover=i.userData.cover??[],this.plain=c.material.map,this.own=null}paint(e){if(!e||!this.plain?.image){this.show(null);return}let{width:t,height:n}=this.plain.image,r=document.createElement(`canvas`),i=r.getContext(`2d`);r.width=t,r.height=n,i.drawImage(this.plain.image,0,0),i.drawImage(e,0,0,t,n);let a=this.plain.clone();a.source=new nr(r),a.needsUpdate=!0,this.show(a),this.own=a}show(e){this.own?.dispose(),this.own=null;let t=this.mesh.material,n=e??this.plain;t.emissiveMap&&t.emissiveMap===t.map&&(t.emissiveMap=n),t.map=n}};async function w8(e,t,n){let r=await e.loadGLB(`models/body/outfit_${t}_C.glb`);return r?x8(r,n)?.material.map?.image??null:null}var T8=class{constructor(e){this.mesh=e,this.full=this.plain=e.geometry,this.quads=[]}use(e){this.full=e,this.hide(this.quads,``)}hide(e,t,n=!1){if(this.quads=e,n)return;let r=this.full.userData.covered??=new Map,i=e.length?r.get(t):this.full;if(!i){let n=new Set(e),a=this.full.index.array,o=[];for(let e=0;e<a.length/3;e++)n.has(e>>1)||o.push(a[e*3],a[e*3+1],a[e*3+2]);(i=S8(this.full)).setIndex(o),r.set(t,i)}this.mesh.geometry=i,this.mesh.userData.outline&&(this.mesh.userData.outline.geometry=i)}},E8=3.6*.55,ex=1.0994,tx=new J().setRGB(.406,.0267,.0337),nx=e=>{let t=new J(e),n=Math.max(t.r,t.g,t.b);return n<.06?t.addScalar((.06-n)*.6):t},rx=6;function ix(e,t,{key:n,tris:r,neck:i},a){let o=e.userData.hatted??=new Map,s=o.get(n);return s||((s=p8(t,r(),[0,1.107407407408,-.03*b8],b8,{dark:a,neck:i})).groups.length===1&&s.clearGroups(),o.set(n,s),o.size>rx&&o.delete(o.keys().next().value)),s}var ax=null,ox={fierce:[2,`calm`,1],rest:[0,`calm`,9],angry:[2,`expressions`,1],hurt:[5,`expressions`,3],happy:[6,`expressions`,6],dizzy:[7,`expressions`,9]},sx=(e=`idle`)=>/^(ko|stun)$/.test(e)?`dizzy`:/^(hit|launch|knockdown)/.test(e)?`hurt`:e===`victory`?`happy`:/^(idle|run|dash|fall|guard|hover|charge|jump|double_jump|land|getup|pickup|eat|cheer)/.test(e)?`normal`:`angry`;async function cx(e,t){let[n,r,i,a,o]=await Promise.all([e.loadGLB(`models/${_b(t)}.glb`),e.loadGLB(`models/body/mouth.glb`),...[yb(t),...bb].map(t=>e.loadPicture(t))]);return!n||!r?null:{make:(e,s)=>new ux([x8(n),x8(r)],{eyes:i,normal:a,expressions:o,calm:function(e){if(ax||!e?.image)return ax;let t=document.createElement(`canvas`),n=t.getContext(`2d`);return t.width=t.height=1024,n.drawImage(e.image,0,0,1024,1024),n.globalCompositeOperation=`source-in`,n.fillStyle=`rgba(120,58,40,.85)`,n.fillRect(0,0,1024,1024),ax=e.clone(),ax.source=new nr(t),ax.needsUpdate=!0,ax}(a)},e,s,t===13)}}function lx(e,t,n){let r=n.userData.faces??=new Map;if(r.has(t))return r.get(t);let i=S8(e),a=e.attributes.position.clone(),o=e.attributes.normal.clone();e.computeBoundingBox();let s=e.boundingBox.getCenter(new W),c=t===`eyes`,l=c?c6.eyes:t===`calm`?.5:1.15,u=new gc(n,new Ts),d=new mh,f=new W,p=new W(0,0,-1),m=[0];if(c)for(let e=1,t=null;e<=40;e++){d.set(f.set(.0726+e*.002,s.y,1),p);let n=d.intersectObject(u)[0]?.point.z??t-.02;e===1&&(t=n),m.push(m[e-1]+Math.hypot(.002,n-t)),t=n}let h=e=>{let t=1;for(;t<m.length-1&&m[t]<e;)t++;return .002*(t-1+Math.min(1,(e-m[t-1])/(m[t]-m[t-1])))};for(let e=0;e<a.count;e++){let t=a.getX(e),n=c?Math.sign(Math.abs(t)<1e-4?0:t)*.066:0,r=c&&n?n*1.1+(Math.abs(t)<.066?(t-n)*1.1:Math.sign(n)*h(Math.abs(t-n)*l)):t*l,i=s.y+(a.getY(e)-s.y)*l-(c?c6.low:0);d.set(f.set(r,i,1),p);let m=d.intersectObject(u)[0],g=m?.face.normal,_=c?.004:0;a.setXYZ(e,r+(g?.x??0)*_,i+(g?.y??0)*_,m?m.point.z+(c?.002+g.z*_:.004):a.getZ(e)),m&&o.setXYZ(e,g.x,g.y,g.z)}return i.setAttribute(`position`,a),i.setAttribute(`normal`,o),r.set(t,i),i}var ux=class{constructor(e,t,n,r,i){this.root=new pi,this.ovals=i,this.tex=Object.fromEntries(Object.entries(t).map(([e,t])=>{let n=t?.clone()??null;return n?.repeat.set(e===`eyes`?.5:.25,.25),[e,n]})),[this.eyes,this.mouth]=e.map(t=>{let a=t===e[0],o=n(t.material,a&&i),s=new gc(t.geometry,o);return s.name=a?`eyes`:`mouth`,t.updateWorldMatrix(!0,!1),t.matrixWorld.decompose(s.position,s.quaternion,s.scale),o.transparent=!0,o.depthWrite=!1,a&&!i&&(o.polygonOffset=!0,o.polygonOffsetFactor=-1.5,o.polygonOffsetUnits=-4),s.frustumCulled=!1,s.renderOrder=1,s.userData.toon=!0,this.root.add(s),a&&i?s.geometry.attributes.normal||s.geometry.computeVertexNormals():(s.geometry=lx(t.geometry,s.name,r),s.name===`mouth`&&(this.open=s.geometry,this.calm=lx(t.geometry,`calm`,r))),s}),this.eyes.material.map=this.tex.eyes,this.plain={tex:this.tex.eyes,mat:this.eyes.material},this.lit=()=>{let t=n(e[0].material,!1);return t.transparent=!0,t.depthWrite=!1,t},this.blink=1+Math.random()*3,this.#e(`rest`,!1)}#e(e,t){this.mood=e;let n=`${e}|${t}`;if(n===this.key)return;this.key=n;let[r,i,a]=ox[e],o=t?4:this.ovals&&e===`fierce`||this.own&&r===2?0:r;this.tex.eyes?.offset.set(o%2/2,Math.floor(o/2)/4),this.tex[i]?.offset.set(a%4/4,Math.floor(a/4)/4),this.mouth.material.map=this.tex[i],this.mouth.geometry=i===`calm`?this.calm:this.open}paint(e,t=!1){if(!t&&e===this.painted)return;let{tex:n,mat:r}=this.plain;this.painted=e,this.live=t&&!!e,!e||!n?.image?(this.sheet?.dispose(),this.sheet=null):this.sheet??=new y8(n);let i=!!this.sheet?.draw(e);this.own=i||this.live,this.tex.eyes=i?this.sheet.tex:n,this.eyes.material=i&&this.ovals?this.shone??=this.lit():r,this.eyes.material.map=this.tex.eyes,this.key=null,this.#e(this.mood,!1)}update(e,t){this.live||(this.blink-=e),this.blink<-.13&&(this.blink=1.8+Math.random()*3.2);let n=sx(t);n===`normal`&&(n=/^(idle|run|dash|guard)/.test(t??``)?`fierce`:`rest`),this.#e(n,/^(fierce|rest)$/.test(n)&&this.blink<0)}dispose(){for(let e of[...Object.values(this.tex),this.plain.tex])e?.dispose();this.sheet?.dispose()}},dx=new W,fx=new W,px=new W,mx=new W,hx=new W,gx=new gn,_x=new gn,vx=1/120,yx=class e{static of(t,n=1/0){let r=[],i=new Map;for(let e of[`Tail`,`BraidL`,`BraidR`])for(let a=1;a<4;a++){let o=t.getObjectByName(e+a),s=t.getObjectByName(e+(a+1));if(!o||!s)break;i.set(o,(i.get(o.parent)??0)+o.position.y),i.get(o)<n&&r.push({b:o,rest:o.quaternion.clone(),tip:s.position.clone(),now:null,old:new W})}return r.length?new e(r):null}constructor(e){this.chain=e,this.left=0}update(e){for(this.left=Math.min(this.left+e,.05),this.chain[0].b.parent.updateWorldMatrix(!0,!1);this.left>vx;this.left-=vx)for(let e of this.chain)this.#e(e)}#e(e){let{b:t}=e;t.quaternion.copy(e.rest),t.updateMatrix(),t.matrixWorld.multiplyMatrices(t.parent.matrixWorld,t.matrix);let n=dx.setFromMatrixPosition(t.matrixWorld),r=fx.copy(e.tip).applyMatrix4(t.matrixWorld),i=r.distanceTo(n);(!e.now||e.now.distanceToSquared(r)>.25)&&(e.now=(e.now??new W).copy(r),e.old.copy(r)),px.copy(e.now),e.now.add(mx.copy(e.now).sub(e.old).multiplyScalar(.93)).add(mx.copy(r).sub(px).multiplyScalar(.03)),e.now.y-=4e-5,e.old.copy(px),e.now.sub(n).setLength(i);let a=mx.copy(r).sub(n),o=e.now.angleTo(a);o>.55&&(e.now.applyAxisAngle(hx.crossVectors(e.now,a).normalize(),o-.55),e.old.copy(e.now).add(n)),e.now.add(n),t.parent.matrixWorld.decompose(hx,gx,px),gx.invert(),t.quaternion.premultiply(_x.setFromUnitVectors(a.normalize().applyQuaternion(gx),hx.copy(e.now).sub(n).normalize().applyQuaternion(gx))),t.updateMatrix(),t.matrixWorld.multiplyMatrices(t.parent.matrixWorld,t.matrix)}},bx={body:.001,hair:.002,cloth:.001},xx={body:72,hair:60,cloth:60},Sx=2e4,Cx=/^[A-Za-z0-9+/]+=*$/,wx=(e,t)=>Object.hasOwn(e,t);function Tx(e){if(e===`body`)return`body`;let[t,n,r,i]=String(e).split(`:`);return i!==void 0||!n?null:t===`hair`?r===void 0&&wx(rb,n)?`hair`:null:wx(tb,t)&&wx(eb,n)&&r!==void 0&&wx(nb,r)?`cloth`:null}function Ex(e,t){let n=hb(e,t);return[`body`,n.hair!==`none`&&`hair:${n.hair}`,...Object.keys(tb).map(e=>n[e]!==`none`&&`${e}:${n[e]}:${n.frame}`)].filter(Boolean)}function e5(e){let t=[],n=e.length/3,r=e=>{for(;e>127;)t.push(e&127|128),e>>=7;t.push(e)},i=t=>!e[t*3]&&!e[t*3+1]&&!e[t*3+2];r(n);for(let a=0;a<n;){let o=a;for(;a<n&&i(a);)a++;if(a===n)break;for(r(a-o),o=a;a<n&&!i(a);)a++;r(a-o);for(let n=o*3;n<a*3;n++)t.push(e[n]&255)}let a=``;for(let e=0;e<t.length;e+=8192)a+=String.fromCharCode(...t.slice(e,e+8192));return btoa(a)}function t5(e,t){if(!Cx.test(e))return null;let n;try{n=atob(e)}catch{return null}let r=0,i=()=>{let e=0;for(let t=0;t<21;t+=7){let i=n.charCodeAt(r++);if(e|=(i&127)<<t,!(i&128))return e}return NaN},a=i();if(!(a>0&&a<=Sx))return null;let o=new Int8Array(a*3);for(let e=0;r<n.length;){e+=i();let s=i();if(!(s>0&&e+s<=a&&r+s*3<=n.length))return null;for(let i=e*3;i<(e+s)*3;i++){let e=n.charCodeAt(r++)<<24>>24;o[i]=Math.max(-t,Math.min(t,e))}e+=s}return o}function n5(e){let t=new Map;if(typeof e!=`string`||e.length>98304||!e.startsWith(`1;`))return t;for(let n of e.slice(2).split(`;`).slice(0,8)){let e=n.indexOf(`=`),r=n.slice(0,e),i=e>0?Tx(r):null,a=i&&!t.has(r)?t5(n.slice(e+1),xx[i]):null;a?.some(e=>e)&&t.set(r,a)}return t}function r5(e,t=[]){let n=e=>e===`body`?0:t.includes(e)?1:2,r=[],i=2;for(let[t,a]of[...e].filter(([e,t])=>Tx(e)&&t.some(e=>e)).sort(([e],[t])=>n(e)-n(t))){let e=`${t}=${e5(a)}`;r.length<8&&i+e.length+1<=98304&&(r.push(e),i+=e.length+1)}return r.sort((e,t)=>e.startsWith(`body=`)?-1:t.startsWith(`body=`)?1:e<t?-1:1),r.length?`1;${r.join(`;`)}`:null}function i5(e,t=null){let n=n5(e);if(t)for(let e of n.keys())t.includes(e)||n.delete(e);return n.size?r5(n):null}var a5={Head:[.056,.036],Neck:[.03,.013],Shoulder:[.04,.022],UpperArm:[.045,.02],LowerArm:[.045,.018],Hand:[.045,.012],UpperLeg:[.035,.026],LowerLeg:[.045,.024],Foot:[.05,.024],Hips:[.036,.028],Spine:[.04,.03],Chest:[.04,.03]},o5=[.026,.005],s5={Hips:.016,Spine:.026,Chest:.016},c5={hair:[.05,.16],cloth:[.1,.26],face:[.05,.1]},l5=new q,u5=new W,d5=new WeakMap,f5=new WeakMap;function p5(e,t,n=new Float32Array(e.n*3)){let{pos:r,tris:i}=e,a=t?r.map((e,n)=>e+t[n]):r;n.fill(0);for(let e=0;e<i.length;e+=3){let t=i[e]*3,r=i[e+1]*3,o=i[e+2]*3,s=a[r]-a[t],c=a[r+1]-a[t+1],l=a[r+2]-a[t+2],u=a[o]-a[t],d=a[o+1]-a[t+1],f=a[o+2]-a[t+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;for(let e of[t,r,o])n[e]+=p,n[e+1]+=m,n[e+2]+=h}for(let e=0;e<n.length;e+=3){let t=Math.hypot(n[e],n[e+1],n[e+2])||1;n[e]/=t,n[e+1]/=t,n[e+2]/=t}return n}function m5(e,t,n){let r=f5.get(t);if(r||f5.set(t,r=new WeakMap),r.has(e))return r.get(e);let[i,a]=c5[n],o=e.pos,s=new Int32Array(t.n*4),c=new Float32Array(t.n*4),l=a,u=new Map,d=(e,t,n)=>Math.floor(e/l)*73856093^Math.floor(t/l)*19349663^Math.floor(n/l)*83492791;for(let t=0;t<e.n;t++){let e=d(o[t*3],o[t*3+1],o[t*3+2]);u.has(e)||u.set(e,[]),u.get(e).push(t)}let f=new Float64Array(4),p=new Int32Array(4),m=new Map,h=(e,t,n)=>{let r=new Set,i=[];for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)for(let s=-1;s<2;s++){let c=(e+a)*73856093^(t+o)*19349663^(n+s)*83492791;if(!r.has(c)){r.add(c);for(let e of u.get(c)??[])i.push(e)}}let a=new Float32Array(i.length*3);return i.forEach((e,t)=>{a[t*3]=o[e*3],a[t*3+1]=o[e*3+1],a[t*3+2]=o[e*3+2]}),{ids:Int32Array.from(i),P:a}};for(let e=0;e<t.n;e++){let n=t.pos[e*3],r=t.pos[e*3+1],o=t.pos[e*3+2],u=Math.floor(n/l),d=Math.floor(r/l),g=Math.floor(o/l),_=`${u},${d},${g}`,v=m.get(_);v||m.set(_,v=h(u,d,g));let{ids:y,P:b}=v;f.fill(1/0);let x=1/0;for(let e=0,t=0;e<y.length;e++,t+=3){let i=b[t]-n,a=b[t+1]-r,s=b[t+2]-o,c=i*i+a*a+s*s;if(c>=x)continue;let l=3;for(;l>0&&f[l-1]>c;)f[l]=f[l-1],p[l]=p[l-1],l--;f[l]=c,p[l]=y[e],x=f[3]}let S=Math.sqrt(f[0]);if(!(S<a))continue;let C=1-hn.smoothstep(S,i,a),w=0;for(let t=0;t<4;t++)f[t]<1/0&&(w+=c[e*4+t]=1/(f[t]+1e-6));for(let t=0;t<4;t++)s[e*4+t]=p[t],c[e*4+t]*=C/w}let g={at:s,how:c};return r.set(e,g),g}var h5=[`position`,`normal`,`outlineN`];function g5(e){for(let t of e.userData.covered?.values()??[])_5(t),t.dispose();_5(e),e.setIndex(null),e.dispose()}function _5(e){for(let t of Object.keys(e.attributes))h5.includes(t)||e.deleteAttribute(t)}function v5(e){if(e.around)return e.around;let t=Array.from({length:e.n},()=>new Set),{tris:n}=e;for(let e=0;e<n.length;e+=3)for(let r=0;r<3;r++){let i=n[e+r],a=n[e+(r+1)%3];i!==a&&(t[i].add(a),t[a].add(i))}let r=new Int32Array(e.n+1),i=[];return t.forEach((e,t)=>{i.push(...e),r[t+1]=i.length}),e.around={from:r,to:Int32Array.from(i)}}var y5=class{constructor(e,t,n,r){Object.assign(this,{key:e,kind:t,parts:n,w:function(e){let t=e[0].geometry,n=d5.get(t);if(n&&n.parts.length===e.length)return n;let r=[],i=[],a={parts:[]};for(let{geometry:t,matrix:n}of e){let e=t.attributes.position,o=new Int32Array(e.count),s=new Map;for(let t=0;t<e.count;t++){let i=`${Math.round(e.getX(t)*5e4)},${Math.round(e.getY(t)*5e4)},${Math.round(e.getZ(t)*5e4)}`;s.has(i)||(s.set(i,r.length/3),u5.fromBufferAttribute(e,t).applyMatrix4(n),r.push(u5.x,u5.y,u5.z)),o[t]=s.get(i)}if(t.index)for(let e of t.index.array)i.push(o[e]);else for(let e of o)i.push(e);a.parts.push({of:o,back:new G().setFromMatrix4(n).invert().elements.slice(),straight:n.equals(l5.identity())})}return Object.assign(a,{n:r.length/3,pos:Float32Array.from(r),tris:Int32Array.from(i)}),a.normal=p5(a,null),d5.set(t,a),a}(n)}),this.names=r,this.own=new Float32Array(this.w.n*3),this.move=new Float32Array(this.w.n*3),this.live=n.map(e=>{let t=function(e){C3(e);let t=new bo;t.setIndex(e.index);for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,h5.includes(n)?new no(Float32Array.from({length:r.count*3},(e,t)=>r.getComponent(Math.floor(t/3),t%3)),3):r);for(let n of e.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.userData.from=e,t}(e.geometry);return e.put(t),t}),this.moved=!1}get limits(){return function(e,t,n){if(e.reach)return e.reach;let r=t.attributes.skinIndex,i=t.attributes.skinWeight,a=e.parts[0].of,o=new Float32Array(e.n).fill(.03),s=new Float32Array(e.n).fill(.02),c=new Uint8Array(e.n);if(r)for(let t=0;t<a.length;t++){let l=0,u=0,d=0,f=0,p=Math.abs(e.normal[a[t]*3+2]);for(let e=0;e<4;e++){let a=i.getComponent(t,e),o=(n[r.getComponent(t,e)]??``).replace(/_[LR]$/,``);if(!a)continue;let[s,c]=a5[o]??o5,m=s5[o];m!==void 0&&(f+=a),l+=a*(m!==void 0&&p>.25?m:s),u+=a*c,d+=a}d&&(o[a[t]]=l/d,s[a[t]]=u/d,c[a[t]]=+(f/d>.5))}return e.reach={out:o,into:s,trunk:c}}(this.w,this.parts[0].geometry,this.names)}},b5=class{constructor(){this.layers=new Map,this.saved=new Map,this.text=null}sync(e){let t=!1;for(let[n,r]of this.layers)e[n]?.id!==r.id&&(this.#t(r),r.live.forEach(g5),this.layers.delete(n),t=!0);for(let[n,r]of Object.entries(e))if(r&&!this.layers.has(n)){let e=new y5(r.key,r.kind,r.parts,r.names);e.id=r.id,this.layers.set(n,e),this.#e(e),t=!0}t&&this.apply()}get body(){return this.layers.get(`body`)}find(e){for(let t of this.layers.values()){let n=t.live.findIndex(t=>t===e||t.attributes.position===e.attributes.position);if(n>=0)return{layer:t,part:n}}return null}set(e){if((e??null)===this.text)return!1;this.text=e??null,this.saved=n5(e);for(let e of this.layers.values())this.#e(e);return this.apply(),!0}read(){for(let e of this.layers.values())this.#t(e);return this.text=r5(this.saved,[...this.layers.values()].map(e=>e.key))}#e(e){e.own.fill(0);let t=this.saved.get(e.key);if(t?.length===e.own.length){for(let n=0;n<t.length;n++)e.own[n]=t[n]*bx[e.kind];this.clamp(e)}}#t(e){if(!Tx(e.key))return;let t=new Int8Array(e.own.length),n=bx[e.kind],r=xx[e.kind],i=!1;for(let a=0;a<t.length;a++)(t[a]=Math.max(-r,Math.min(r,Math.round(e.own[a]/n))))&&(i=!0);i?this.saved.set(e.key,t):this.saved.get(e.key)?.length===t.length&&this.saved.delete(e.key)}#n(e){if(e.kind===`body`)return e.limits.trunk;if(e.kind!==`cloth`||!this.body)return null;let{at:t,how:n}=m5(this.body.w,e.w,e.kind),r=this.body.limits.trunk;return e.trunk??=Uint8Array.from({length:e.w.n},(e,i)=>n[i*4]>0?r[t[i*4]]:0)}#r(e,t){let n=this.#n(e);if(!n||!t.some(e=>e))return;let{from:r,to:i}=v5(e.w),a=new Float32Array(t.length);for(let e=0;e<10;e++){a.set(t);for(let e=0;e<n.length;e++){let o=r[e+1]-r[e];if(n[e]&&o)for(let n=0;n<3;n++){let s=0;for(let t=r[e];t<r[e+1];t++)s+=a[i[t]*3+n];t[e*3+n]=a[e*3+n]*.35+s/o*.65}}}}clamp(e){let t=e.own,n=e.w.normal,r=e.w.pos,i=this.#n(e),a=e.kind===`body`?e.limits:null,o=xx[e.kind]*bx[e.kind];for(let s=0;s<e.w.n;s++){let c=s*3,l=Math.hypot(t[c],t[c+1],t[c+2]);if(l<1e-7)continue;let u=o;if(a){let e=(t[c]*n[c]+t[c+1]*n[c+1]+t[c+2]*n[c+2])/l;u=a.into[s]+(a.out[s]-a.into[s])*(.5+.5*e)}else i?.[s]&&(u=Math.abs(n[c+2])>.25?.012:.025);if(l>u){let e=u/l;t[c]*=e,t[c+1]*=e,t[c+2]*=e}e.kind!==`hair`&&r[c+1]+t[c+1]<0&&(t[c+1]=Math.max(t[c+1],Math.min(0,-r[c+1])))}}carried(e,t=new Float32Array(e.w.n*3)){if(t.fill(0),e.kind===`body`||!this.body)return t;let{at:n,how:r}=m5(this.body.w,e.w,e.kind),i=this.body.move;for(let a=0;a<e.w.n;a++)for(let e=0;e<4;e++){let o=r[a*4+e],s=n[a*4+e]*3;o&&(t[a*3]+=o*i[s],t[a*3+1]+=o*i[s+1],t[a*3+2]+=o*i[s+2])}return t}apply(){let e=[...this.layers.values()].sort((e,t)=>(t.kind===`body`)-(e.kind===`body`));for(let t of e){if(t.kind===`body`)t.move.set(t.own),this.#r(t,t.move);else{let e=t.kind===`cloth`?t.own.slice():t.own;t.kind===`cloth`&&this.#r(t,e),this.carried(t,t.move);for(let n=0;n<e.length;n++)t.move[n]+=e[n]}this.#i(t)}}#i(e){let{w:t,move:n}=e,r=n.some(e=>e),i=e.moved;if(!r&&!i)return;e.moved=r;let a=t.normal,o=r?p5(t,n,e.turned??=new Float32Array(t.n*3)):a;e.live.forEach((r,i)=>{let s=e.parts[i].geometry,{of:c,back:l,straight:u}=t.parts[i],d=r.attributes.position,f=s.attributes.position,p=[`normal`,`outlineN`].map(e=>[r.attributes[e],s.attributes[e]]);for(let e=0;e<c.length;e++){let t=c[e]*3,r=n[t],i=n[t+1],s=n[t+2];u?d.setXYZ(e,f.getX(e)+r,f.getY(e)+i,f.getZ(e)+s):d.setXYZ(e,f.getX(e)+l[0]*r+l[3]*i+l[6]*s,f.getY(e)+l[1]*r+l[4]*i+l[7]*s,f.getZ(e)+l[2]*r+l[5]*i+l[8]*s);let m=a[t],h=a[t+1],g=a[t+2],_=o[t],v=o[t+1],y=o[t+2],b=m*_+h*v+g*y,x=h*y-g*v,S=g*_-m*y,C=m*v-h*_;for(let[t,n]of p){let r=n.getX(e),i=n.getY(e),a=n.getZ(e);if(b>.99999||b<-.98){t.setXYZ(e,r,i,a);continue}let o=(x*r+S*i+C*a)/(1+b);t.setXYZ(e,r*b+S*a-C*i+x*o,i*b+C*r-x*a+S*o,a*b+x*i-S*r+C*o)}}for(let e of h5)r.attributes[e].needsUpdate=!0})}growth(e){let{body:t}=this;if(!t)return null;let n=this.zones??=new Map,r=n.get(e);if(!r||r.w!==t.w){let{of:i}=t.w.parts[0],a=t.parts[0].geometry,o=a.attributes.skinIndex,s=a.attributes.skinWeight,c=e.slice(-2),l=e.startsWith(`Hand`),u=new Set,d=new W;for(let n=0;n<i.length;n++)for(let r=0;r<4;r++){let a=t.names[o.getComponent(n,r)];s.getComponent(n,r)>.5&&(a===e||l&&a.endsWith(c)&&!a5[a.slice(0,-2)])&&u.add(i[n])}for(let e of u)d.add(u5.fromArray(t.w.pos,e*3));d.divideScalar(u.size||1),r={w:t.w,mid:d,on:[...u].filter(n=>e!==`Head`||t.w.pos[n*3+1]>d.y)},n.set(e,r)}let{on:i,mid:a}=r,o=i.map(e=>{let n=e*3,r=t.w.pos[n]-a.x,i=t.w.pos[n+1]-a.y,o=t.w.pos[n+2]-a.z;return Math.hypot(r+t.move[n],i+t.move[n+1],o+t.move[n+2])/(Math.hypot(r,i,o)||1)}).sort((e,t)=>e-t);return{k:Math.min(1.3,Math.max(1,o[Math.floor(o.length*.92)]??1)),mid:a.clone()}}dispose(){for(let e of this.layers.values())e.live.forEach(g5);this.layers.clear()}},x5={titan_glove_l:{s:.76,p:[0,.022,0]},flame_bracer_l:{s:.74,p:[.004,.036,0]},muay_wrap_l:{s:.68,p:[.008,.044,0]},plasma_arm_cannon:{s:.82,p:[0,.02,0]},mecha_drill_arm:{s:.82,p:[0,.02,0]},thunder_boot_l:{s:[.92,.78,1],p:[0,.008,0]},thunder_shin_l:{s:[.78,.92,.8],p:[0,0,0]},...Object.fromEntries([`flip_flop_l`,`flood_boot_l`,`takraw_shoe_l`,`tuktuk_roller_l`,`elephant_boot_l`,`kinnari_boot_l`].map(e=>[e,{s:1,p:[0,.032,0]}])),...Object.fromEntries([`flood_shaft_l`,`takraw_sock_l`,`elephant_shaft_l`,`kinnari_shaft_l`].map(e=>[e,{s:1,p:[0,.042,0]}])),angel_wings:{s:.92,p:[0,-.04,0]},cyber_hoverboard:{s:.92,p:[0,-.03,0]},street_boombox:{s:.86,p:[0,-.03,0]},mongkol:{s:.66,p:[0,.05,0]},hat_cap:{s:.76,p:[0,.06,0]},hat_ngob:{s:.8,p:[0,.015,0]},hat_wizard:{s:.8,p:[0,.005,0]},...Object.fromEntries([`rider`,`knight`,`robot`,`shower_cap`,`head_wrap`,`duck`,`fox_ears`].map(e=>[`hat_${e}`,{s:1}])),hat_cat_ears:{s:.76,p:[0,.02,0]},head_ninja:{s:[.76,.9,.79],p:[0,-.02,0]},head_armor:{s:.74},head_racer:{s:.76}},S5={s:.78,p:[0,.06,0]},C5=(e,t)=>{let n=e.replace(/^.*\//,``).replace(/\.glb$/,``);if(x5[n])return x5[n];if(t===`Socket_Head`)return S5;let r=/_r$/.test(n)?x5[n.replace(/_r$/,`_l`)]:null;return r?{...r,p:r.p&&[-r.p[0],r.p[1],r.p[2]],r:r.r&&[r.r[0],-r.r[1],-r.r[2]]}:null},w5=5e3,T5=.5,E5=[512,1024],e7=.0022,t7={512:5,1024:7};function n7(e){let t=new Map,n=new Int32Array(e.length/3);for(let r=0;r<n.length;r++){let i=`${Math.round(e[r*3]*w5)},${Math.round(e[r*3+1]*w5)},${Math.round(e[r*3+2]*w5)}`,a=t.get(i);a===void 0&&t.set(i,a=t.size),n[r]=a}return n}function r7(e,t=0){let n=n7(e),r=Int32Array.from({length:n.length},(e,t)=>t),i=e=>{for(;r[e]!==e;)e=r[e]=r[r[e]];return e};for(let e=0;e<n.length;e+=3)for(let t of[1,2]){let a=i(n[e]),o=i(n[e+t]);a!==o&&(r[Math.max(a,o)]=Math.min(a,o))}let a=new Map;return Int32Array.from({length:n.length/3},(e,r)=>{let o=i(n[r*3]);return a.has(o)||a.set(o,t+a.size),a.get(o)})}function i7(e){let t=null,n=Math.min(e.length*3,36),r=e.length*3/n;for(let i=-1;i<n;i++){let n=1,a=0;if(i>=0){let t=Math.floor(i*r),o=e[Math.floor(t/3)],s=t%3,c=(s+1)%3,l=o[c*2]-o[s*2],u=o[c*2+1]-o[s*2+1],d=Math.sqrt(l*l+u*u);if(d<1e-6)continue;n=l/d,a=u/d}let o=1/0,s=1/0,c=-1/0,l=-1/0;for(let t of e)for(let e=0;e<6;e+=2){let r=t[e]*n+t[e+1]*a,i=t[e+1]*n-t[e]*a;r<o&&(o=r),r>c&&(c=r),i<s&&(s=i),i>l&&(l=i)}let u=c-o,d=l-s;(!t||u*d<t.w*t.h*.999)&&(t={c:n,s:a,x0:o,y0:s,w:u,h:d})}let{c:i,s:a,x0:o,y0:s,w:c,h:l}=t,u=l>c;for(let t of e)for(let e=0;e<6;e+=2){let n=t[e]*i+t[e+1]*a-o,r=t[e+1]*i-t[e]*a-s;t[e]=u?r:n,t[e+1]=u?n:r}return{place:e,w:u?l:c,h:u?c:l}}function a7(e,t){let[n,r,i,a,o,s]=e,c=(i-n)*(s-r)-(o-n)*(a-r),l=[];if(Math.abs(c)<1e-12)return l;let u=Math.ceil(Math.min(n,i,o)/t-.5),d=Math.floor(Math.max(n,i,o)/t-.5),f=Math.ceil(Math.min(r,a,s)/t-.5),p=Math.floor(Math.max(r,a,s)/t-.5);for(let e=f;e<=p;e++)for(let f=u;f<=d;f++){let u=(f+.5)*t,d=(e+.5)*t,p=((u-n)*(s-r)-(o-n)*(d-r))/c,m=((i-n)*(d-r)-(u-n)*(a-r))/c;p>1e-6&&m>1e-6&&1-p-m>1e-6&&l.push((e+32768)*65536+f+32768)}return l}function o7(e,t,n,r){let i=[[0,0,n]],a=[];for(let o of e){let e=Math.ceil(o.w*t)+r,s=Math.ceil(o.h*t)+r,c=-1,l=n-s+1;for(let t=0;t<i.length&&i[t][0]+e<=n;t++){let n=0,r=e;for(let e=t;r>0&&n<l;e++)i[e][1]>n&&(n=i[e][1]),r-=i[e][2];n<l&&(l=n,c=t)}if(c<0)return null;let u=i[c][0],d=i.slice(0,c);d.push([u,l+s,e]);for(let[t,n,r]of i.slice(c))if(t+r>u+e){let i=Math.max(t,u+e);d.push([i,n,t+r-i])}i=[];for(let e of d){let t=i.at(-1);t&&t[1]===e[1]?t[2]+=e[2]:i.push(e)}a.push([u+r/2,l+r/2])}return a}var s7=()=>(globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1)&&Math.min(screen.width,screen.height)<500,c7=()=>globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1,l7=[`low`,`mid`,`high`],u7={low:{glow:!1,lamps:!1,quality:.8,slowShadows:!0,amount:.5,shake:.6},mid:{glow:!1,lamps:!0,quality:1,slowShadows:!1,amount:.65,shake:.8},high:{glow:!0,lamps:!0,quality:1,slowShadows:!1,amount:1,shake:1}},d7=`soi-smash:effects`,f7=`soi-smash:light-picture`,p7=`soi-smash:effects-most`,m7=2592e5,h7=e=>{try{return localStorage.getItem(e)}catch{return null}},g7=(e,t)=>{try{localStorage.setItem(e,t)}catch{}},_7=(e,t)=>l7.indexOf(e)<l7.indexOf(t)?e:t;function v7(e=Date.now()){if(c7()&&h7(f7)===`1`)return`low`;let[t,n]=(h7(p7)??``).split(`|`),r=e-Number(n);return l7.includes(t)&&r>=0&&r<m7?t:`high`}var y7=()=>{let e=h7(d7),t=v7();return l7.includes(e)?_7(e,t):t},b7=e=>g7(d7,_7(e,v7())),x7=(e,t=Date.now())=>{c7()?g7(f7,`1`):g7(p7,`${_7(e,v7(t))}|${t}`)},S7=()=>y7()===`low`;function C7(e){let t=[];return e.traverse(e=>{e.isMesh&&!e.userData.isOutline&&![e.material].flat().some(e=>e.userData.glow)&&t.push(e)}),t}function w7(e){return e.colorSpace=ht,e.flipY=!1,e.premultiplyAlpha=!0,e.anisotropy=4,e}var T7=e=>typeof e==`string`&&e.startsWith(`preset:`)?e.slice(7):null,E7=e=>({accessoryId:e.accessoryId,upgradeLevel:Number(e.upgradeLevel)||0,sockets:[0,1,2].map(t=>e.sockets?.[t]??null)});function e9(e){let t=e??{},n=t.skinId||t.skin||`preset:fighter`,r=Array.isArray(t.sockets)?t.sockets:[];return{skinId:n,skinBase:t.skinBase||T7(n)||`fighter`,styleId:t.styleId||t.style||`fighter`,accessoryId:(t.accessoryId===void 0?t.accessory:t.accessoryId)||null,upgradeLevel:Number(t.upgradeLevel)||0,sockets:[0,1,2].map(e=>r[e]??null),...t.accessoryId&&t.extras?.some?.(e=>e?.accessoryId)&&{extras:t.extras.filter(e=>e?.accessoryId).slice(0,2).map(E7)},...t.portrait&&{portrait:t.portrait},...t.wear&&{wear:t.wear},...t.hat&&{hat:t.hat},...t.cloth&&{cloth:t.cloth},...t.shape&&{shape:t.shape},...t.weaponLook&&{weaponLook:t.weaponLook}}}var t9=new Set([`idle`,`run`,`dash`,`fall`,`guard`,`hover`,`stun`,`charge`,`victory`]),n9=e=>t9.has(e)||/^(idle|run)_/.test(e),r9={dash:`run`,hover:`fall`,charge:`guard`,victory:`idle`,land:`idle`,counter:`heavy`,punch_big:`heavy`,shoulder:`heavy`,slam:`heavy`,dive:`air_heavy`,grab_slam:`slam`,iai:`light1`,thrust:`light3`,wave:`light2`,flurry:`light3`,cast:`light1`,cast_up:`cast`,throw:`light2`,shoot:`light1`,eat:`pickup`,knockdown:`launch`,getup:`land`,ko:`knockdown`,roundhouse:`light3`,running_straight:`heavy`,overhead_smash:`heavy`,kunai_slash:`light1`,spin_kick:`light2`,backflip_strike:`light3`,slide_kick:`light3`,shadow_kick:`heavy`,iron_backhand:`light1`,shield_bash:`light2`,shoulder_tackle:`shoulder`,ground_pound:`slam`,psy_shock:`cast`,tele_push:`shoot`,psy_burst:`cast`,mental_wave:`wave`,gravity_blast:`cast_up`,knife_jab:`light1`,sweep_kick:`light3`,judo_throw:`throw`,shadow_trip:`light3`,backstab:`heavy`,double_jump:`jump`},i9=[`Socket_Head`,`Socket_Back`,`Socket_Waist`,`Socket_Hand_R`,`Socket_Hand_L`],a9={Socket_Foot_L:[`Foot_L`],Socket_Foot_R:[`Foot_R`],Socket_Shin_L:[`LowerLeg_L`],Socket_Shin_R:[`LowerLeg_R`],Socket_Front:[`Chest`,0,.02,.4]},o9=Math.PI/180,s9={fire:0xff7a22,ice:7329535,lightning:0xffe45c,arcane:0xb27bff,physical:8382975,holy:0xffe7a0,blood:0xff3a4e,sonic:0xff5ce1},c9=({skinId:e,skinBase:t,wear:n=null,hat:r=null,cloth:i=null,shape:a=null})=>({skinId:e,skinBase:t,wear:n,hat:r,cloth:i,shape:a}),l9=e=>(e.includes(`/`)||S6(e)?e:`acc/${e}`).replace(/\.glb$/,``),u9=class{constructor(e,t){this.assets=e,this.root=new pi,this.root.name=`Character`,this.loadout=null,this.bones={},this.sockets={},this.bodyMesh=null,this.skinTexture=null,this.current=null,this.actions=new Map,this._flash={uFlash:{value:new J(0xffffff)},uFlashAmt:{value:0}},this._ownMaterials=new Set,this._gear=[],this._coats=new Map,this._hatId=null,this._outlines=[],this._held=null,this._hideHair=this._hatted=!1,this._hat=null,this._glow=[],this._time=Math.random()*10,this._disposed=!1,this._loadId=0,this.placeholder=!t,this._keys={weapon:``,head:``,hair:``,face:``,frame:`C`,top:``,bottom:``,shoes:``},this._skinId=void 0,this._skinLoad=0,this._edit=null,this.gearActive=!1,this._pose=null,this._parts={},this._paint={},this._hair=this._face=this._swing=this._shaper=null,this.#e(t),this._baseMap=this.material.map,this.skinTexture=this._baseMap,this.play(`idle`,{fade:0}),this.mixer.update(0)}#e(e){let t=this.rig,n=this.currentName,r=this.current?.time??0;if(t){this.mixer.stopAllAction(),this.mixer.uncacheRoot(t);for(let e of this._gear)e.obj.removeFromParent();this._held?.removeFromParent(),this.bodyMesh.skeleton?.dispose(),this.material.dispose(),this._ownMaterials.delete(this.material),this._outlines=this._outlines.filter(e=>e.parent!==this.bodyMesh),t.removeFromParent()}this.bones={},this.sockets={},this.actions=new Map,this.current=null,this.rig=e?hy(e.scene):function(){let e=new pi,t=new df({color:0xf2c9a4,name:`Skin`}),n=new df({color:3811874}),r=(t,n,r,i,a,o=e)=>{let s=new gc(t,n);return s.position.set(r,i,a),o.add(s),s},i=r(new xu(.17,.3,6,16),t,0,.55,0);i.name=`Body`,r(new wd(.27,24,18),t,0,1.05,0);let a=new tl;a.name=`Hair`,a.position.set(0,1.12,-.03),e.add(a),r(new wd(.29,24,12,0,Math.PI*2,0,Math.PI*.5),n,0,0,0,a);for(let e of[-1,1])r(new xu(.075,.2,4,10),t,.1*e,.18,0),r(new wd(.085,14,10),t,.33*e,.6,.05),r(new wd(.03,8,6),n,.1*e,1.05,.26);for(let[t,n]of Object.entries({Socket_Head:[0,1.05,0],Socket_Back:[0,.7,-.17],Socket_Waist:[.17,.5,0],Socket_Hand_R:[-.33,.6,.05],Socket_Hand_L:[.33,.6,.05]})){let r=new fi;r.name=t,r.position.set(...n),e.add(r)}return e}(),this.root.add(this.rig);let i=[];this.rig.traverse(e=>{e.isBone&&(this.bones[e.name]=e),i9.includes(e.name)&&(this.sockets[e.name]=e),e.isMesh&&i.push(e)});for(let e of i9)if(!this.sockets[e]){let t=new fi;t.name=e,this.rig.add(t),this.sockets[e]=t}this.bodyMesh=i.find(e=>e.isSkinnedMesh)??i[0],this.#r();for(let e of i)e.material=this.#n(x3(e.material,{rim:.6,rimColor:0xa9dcff,flash:this._flash,hero:!0,body:!0})),e6(e),e.receiveShadow=!0,e.frustumCulled=!1,e.userData.toon=!0,this._outlines.push(o6(e,1));this.material=this.bodyMesh.material,f3(this.material,this._shade),t&&this.skinTexture!==this._baseMap?this.material.map=this.skinTexture:t&&(this.skinTexture=this._baseMap=this.material.map),this._cover=new T8(this.bodyMesh),this._bind=this.bodyMesh.skeleton?.boneInverses,function(e){e&&(e.boneInverses=e.boneInverses.map((t,n)=>{let r=e.bones[n],i=r.name.replace(/_[LR]$/,``),a=c6.thick[i]??1,o=c6.len[l6[i]]??1;if(a===1&&o===1)return t;f6.set(a,o,a);for(let e of r.children)e.position.multiply(f6);return d6.clone().makeScale(a,o,a).multiply(t)}))}(this.bodyMesh.skeleton),this.rig.scale.setScalar(c6.all);for(let e of`LR`)this.sockets[`Socket_Hand_${e}`].scale.setScalar(1/c6.hand/c6.all);if(this.mixer=new fh(this.rig),this.clips=new Map((e?.animations??[]).map(e=>[e.name,e])),this._standing=t3(this.clips.get(`idle`))??0,this._fists=function(e){let t=e.get(`light1`)??e.get(`idle_blade`),n=[];for(let e of t?.tracks??[]){let t=/^((?:Fingers|Thumb)\d_[LR])\.quaternion$/.exec(e.name);t&&n.push([t[1],new gn().fromArray(e.values,0)])}return n}(this.clips),t){for(let e of this._gear)this.sockets[e.socket]?.add(e.obj);this._held&&this.sockets.Socket_Hand_R.add(this._held),this._hair&&this.#t(this._hair),this._face&&this.#t(this._face.root),this.play(n??`idle`,{fade:0}),this.current&&(this.current.time=r),this.mixer.update(0)}}#t(e){let{bones:t}=this.bodyMesh.skeleton,n=t.indexOf(this.bones.Head);this._bind[n].decompose(e.position,e.quaternion,e.scale),t[n].add(e)}#n(e){return this._ownMaterials.add(e),e}#r(){let e=new W,t=new gn,n=new W,{bones:r,boneInverses:i}=this.bodyMesh.skeleton??{};if(!r)return;for(let[a,[o,s=0,c=0,l=0]]of Object.entries(a9)){if(this.sockets[a])continue;let u=new fi,d=this.bones[o];u.name=a,d&&(i[r.indexOf(d)]?.decompose(e,t,n),u.quaternion.copy(t),u.position.set(s,c,l).applyQuaternion(u.quaternion)),(d??this.rig).add(u),this.sockets[a]=u}let a=new fi;a.name=`Socket_Under`,this.root.children.filter(e=>e.name===a.name).forEach(e=>e.removeFromParent()),this.root.add(a),this.sockets.Socket_Under=a}hasClip(e){return this.clips.has(e)}#i(e){for(let t=e,n=0;t&&n<5;t=r9[t],n++){let e=this.#a(t);if(this.clips.has(e))return e}return this.clips.has(`idle`)?this.#a(`idle`):null}#a(e){let{styles:t,accessories:n}=this.assets.data??{},r=this.loadout,i=n?.[r?.accessoryId],a=i&&!this._held;if((this._held||i?.idleClip)&&this.clips.has(`${e}_armed`))return`${e}_armed`;if(e===`dash`&&(this._held||i?.runClip)&&this.clips.has(`dash_blade`))return`dash_blade`;if(e===`run`||e===i?.runClip)return a&&this.clips.has(i.runClip)?i.runClip:`run`;let o=t?.[r?.styleId]?.idleAnim;if(e!==`idle`&&e!==o&&e!==i?.idleClip)return e;let s=this.clips.has(o)?o:`idle`,c=a&&this.clips.has(i.idleClip)?i.idleClip:null;if(!c)return s;if(s===`idle`)return c;let l=function(e,t){let n=e3.get(e);n||e3.set(e,n=new Map);let r=n.get(t);if(!r){let i=e.duration/t.duration,a=t.tracks.filter(e=>E4.test(e.name)).map(e=>{let t=e.clone();return i!==1&&(t.times=t.times.map(e=>e*i)),t}),o=new Set(a.map(e=>e.name));r=new up(`${e.name}+${t.name}`,e.duration,[...e.tracks.filter(e=>!o.has(e.name)),...a]),n.set(t,r)}return r}(this.clips.get(s),this.clips.get(c));return this.clips.set(l.name,l),l.name}#o(e=.22){this.current&&this.current.loop!==2200&&this.#i(this.currentName)!==this.current.getClip().name&&this.play(this.currentName,{fade:e})}#s(e){let t=e?(t3(e.getClip())??0)-this._standing:0;return t>.05?t:0}get hover(){return this.#s(this.current)}play(e,{loop:t=n9(e),fade:n=.08,duration:r=0,force:i=!1}={}){let a=this.#i(e);if(!a)return null;let o=this.actions.get(a);if(o||((o=this.mixer.clipAction(this.clips.get(a))).setEffectiveWeight(0),this.actions.set(a,o)),n>0&&this.current&&this.current!==o){let e=this.#s(o)>0;e!==this.#s(this.current)>0&&(n=Math.max(n,e?.24:t?.2:.1))}let s=o.getClip().duration;/^run/.test(a)&&(r=(r||s)*c6.step);let c=r>0?s/r:1;if(this.current===o&&t&&!i)return o.timeScale=c,o;if(o.setLoop(t?st:ot,1/0),o.clampWhenFinished=!0,o.reset(),o.timeScale=c,o.play(),n<=0||!this.current||this.current===o){for(let e of this.actions.values())e!==o&&(e.setEffectiveWeight(0),e.stop());o.setEffectiveWeight(1)}else o.setEffectiveWeight(Math.min(o.getEffectiveWeight(),.999));return this._fade=Math.max(.001,n),this.current=o,this.currentName=e,o}#c(e){let t=this.current;if(!t)return;let n=t.weight;if(n>=1)return;let r=Math.min(1,n+e/this._fade);t.setEffectiveWeight(r);let i=0;for(let e of this.actions.values())e!==t&&(i+=e.weight);for(let e of this.actions.values()){if(e===t||e.weight<=0)continue;let n=i>0?e.weight*(1-r)/i:0;n<.001?(e.setEffectiveWeight(0),e.stop()):e.setEffectiveWeight(n)}}async setLoadout(e){let t=++this._loadId,n={...e9(e),headgear:e?.headgear!==!1},r=this.assets.data??{},i=S4(n).flatMap((e,t)=>{let i=r.accessories?.[e.accessoryId],a=e.upgradeLevel,o=a>=3&&i?s9[this.#w(e,i,r)]??s9.physical:null;return(i?.attach??[]).map(r=>({piece:e.accessoryId,socket:r.socket,path:l9(r.model),own:t===0&&r===T6(i)&&S6(n.weaponLook)?this.#S(n.weaponLook):null,poses:r.poses??null,glow:o,level:o&&a}))}),a=i.length?JSON.stringify(i):``,o=a===this._keys.weapon?null:Promise.all(i.map(async e=>e.own&&await this.assets.loadModel(n.weaponLook)||this.assets.loadModel(e.path))),[s,c]=await Promise.all([o,this.#l(n)]);if(t!==this._loadId||this._disposed)return c.drop(),this;if(this.loadout=n,a!==this._keys.weapon&&s){this.#T(e=>e.weapon),this._glow=[],i.forEach((e,t)=>{let n=this.#C(s[t],e.socket,e.piece,e.glow,e.poses,e.path,!!e.own);e.glow&&this._glow.push({mats:n,level:e.level})}),this._keys.weapon=a;let e=this._pose,t=S4(n).map(e=>r.accessories?.[e.accessoryId]);this._hides=new Set(t.flatMap(e=>e?.hides??[])),this._stand=Math.max(0,...t.map(e=>e?.lift??0)),this._pose=void 0,this.setGearPose(e)}let l=this._worn??c9(n);return c.show()?this._worn=c9(n):(Object.assign(n,l),this.#f()),this.#h(),this.#m(),this.#D(),this.#k(),this.#o(this._dressed?.22:0),this._dressed=!0,this}get standing(){return this._stand??0}editBody(e){this._edit=e}get bodyIndex(){return this._cover.full.index.array}get coveredQuads(){return this._cover.quads}get coverMeshes(){let e=Object.values(this._parts).map(e=>e.mesh).filter(e=>e.visible);return this._hair&&!this._hideHair&&this._hair.traverse(t=>{t.isMesh&&!t.userData.isOutline&&t.material.name!==`Scalp`&&e.push(t)}),e}get gearMeshes(){let e=[];for(let t of this._gear)t.obj.visible&&t.obj.traverse(t=>{t.isMesh&&!t.userData.isOutline&&e.push(t)});return e}cloth(e){let t=this._parts[e],n=this._keys[e];return t?{id:n.slice(0,-2),frame:n.slice(-1),mesh:t.mesh,image:t.plain?.image}:null}showCloth(e,t){this._parts[e]?.show(t),this._paint[e]=null}get coatNames(){let e=this.eyesMesh?[`eyes:${this._keys.face}`]:[];this._hair&&!this._hideHair&&e.push(`hair:${this._keys.hair.split(`|`)[0]}`),this._hatId&&this._gear.some(e=>!e.weapon)&&e.push(`hat:${this._hatId}`);for(let t of this._gear)t.weapon&&!e.includes(`gear:${t.weapon}`)&&e.push(`gear:${t.weapon}`);return e.filter(e=>!e.startsWith(`gear:`)||!this._gear.some(t=>t.own&&`gear:${t.weapon}`===e))}pieceOf(e){for(let[t,n]of Object.entries(this._parts))if(n.mesh===e)return t;if(this._face?.eyes===e)return`eyes:${this._keys.face}`;let t=t=>{for(let n=e;n;n=n.parent)if(n===t)return!0;return!1},n=this._gear.find(e=>t(e.obj)),r=n?n.weapon?`gear:${n.weapon}`:`hat:${this._hatId}`:this._hair&&t(this._hair)?`hair:${this._keys.hair.split(`|`)[0]}`:null;return this.coatNames.includes(r)?r:null}coat(e){let[t,n]=e.split(`:`);return t===`eyes`?{meshes:[this._face.eyes],uv:`uv`,size:512,high:.5}:t===`hair`?{meshes:C7(this._hair).filter(e=>e.material.name!==`Scalp`),uv:`uv`,size:1024}:{...function(e){let t=e.flatMap(e=>C7(e).map(t=>({mesh:t,root:e,from:t.geometry.userData.unpainted??t.geometry})));if(!t.length)return{size:512,meshes:[]};let n=t.map(e=>e.from.uuid).join(),r=t[0].from,i=r.userData.coats?.get(n);if(!i){let e=t.map(({from:e})=>e.index?e.toNonIndexed():e),{size:a,uvs:o}=function(e){let t=e.flatMap((e,t)=>function(e){let t=e.length/9,n=n7(e),r=new Float64Array(t*3),i=new Float64Array(t);for(let n=0;n<t;n++){let t=n*9,a=e[t+3]-e[t],o=e[t+4]-e[t+1],s=e[t+5]-e[t+2],c=e[t+6]-e[t],l=e[t+7]-e[t+1],u=e[t+8]-e[t+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.sqrt(d*d+f*f+p*p);i[n]=m,m>0&&(r[n*3]=d/m,r[n*3+1]=f/m,r[n*3+2]=p/m)}let a=new Map,o=(e,t)=>{let r=n[e*3+t],i=n[e*3+(t+1)%3];return r<i?`${r}_${i}`:`${i}_${r}`};for(let e=0;e<t;e++)for(let t=0;t<3;t++){let n=o(e,t);a.has(n)?a.get(n).push(e):a.set(n,[e])}let s=Array.from({length:t},(e,t)=>t).filter(e=>i[e]>1e-10).sort((e,t)=>i[t]-i[e]||e-t),c=new Uint8Array(t),l=[];for(let t of s){if(c[t])continue;let n=r[t*3],s=r[t*3+1],u=r[t*3+2],d=0,f=0,p=0,m=0;for(let n=0;n<3;n++){let r=t*9+n*3,i=t*9+(n+1)%3*3,a=e[i]-e[r],o=e[i+1]-e[r+1],s=e[i+2]-e[r+2],c=Math.sqrt(a*a+o*o+s*s);c>m&&(m=c,d=a/c,f=o/c,p=s/c)}let h=s*p-u*f,g=u*d-n*p,_=n*f-s*d,v=t=>{let n=new Float64Array(6);for(let r=0;r<3;r++){let i=t*9+r*3;n[r*2]=e[i]*d+e[i+1]*f+e[i+2]*p,n[r*2+1]=e[i]*h+e[i+1]*g+e[i+2]*_}return n},y=new Set,b=[],x=[],S=[t],C=new Set(S);for(let e=0;e<S.length;e++){let t=S[e],l=v(t),d=a7(l,.0015);if(!d.some(e=>y.has(e))){for(let e of d)y.add(e);c[t]=1,b.push(t),x.push(l);for(let e=0;e<3;e++)for(let l of a.get(o(t,e)))c[l]||C.has(l)||i[l]<=1e-10||r[l*3]*n+r[l*3+1]*s+r[l*3+2]*u<T5||(C.add(l),S.push(l))}}l.push({tris:b,...i7(x)})}return l}(e).map(e=>({...e,m:t}))),n=t.map((e,t)=>t).sort((e,n)=>t[n].h-t[e].h||t[n].w-t[e].w||e-n).map(e=>t[e]),r=n.reduce((e,t)=>e+t.w*t.h,0),i=e.map(e=>new Float32Array(e.length/9*6));if(!n.length)return{size:E5[0],uvs:i,texel:e7};let a,o,s;for(a of E5){for(o=a/Math.sqrt(r);!(s=o7(n,o,a,t7[a]))&&!((o*=.96)<1););if(s&&1/o<=e7)break}return s||=n.map(()=>[0,0]),n.forEach((e,t)=>e.tris.forEach((n,r)=>{for(let c=0;c<6;c++)i[e.m][n*6+c]=(s[t][c%2]+e.place[r][c]*o)/a})),{size:a,uvs:i,texel:1/o,charts:n.length}}(e.map((e,n)=>{let r=e.attributes.position,i=function(e,t){let n=1;for(let r=e;r&&r!==t;r=r.parent)n*=Math.abs(r.scale.x*r.scale.y*r.scale.z);return Number(Math.cbrt(n).toFixed(3))||1}(t[n].mesh,t[n].root),a=new Float32Array(r.count*3);for(let e=0;e<r.count;e++)a[e*3]=r.getX(e)*i,a[e*3+1]=r.getY(e)*i,a[e*3+2]=r.getZ(e)*i;return a}));i={size:a,shapes:e.map((e,n)=>{let r=new bo;for(let[t,n]of Object.entries(e.attributes))r.setAttribute(t,n);return r.setAttribute(`paintUv`,new no(o[n],2)),r.boundingSphere=t[n].from.boundingSphere,r.boundingBox=t[n].from.boundingBox,r.userData.unpainted=t[n].from,r})},(r.userData.coats??=new Map).set(n,i)}return t.forEach(({mesh:e},t)=>{e.geometry=i.shapes[t]}),{size:i.size,meshes:t.map(e=>e.mesh)}}(this._gear.filter(e=>t===`hat`?!e.weapon:e.weapon===n).map(e=>e.raw)),uv:`paintUv`}}showCoat(e,t){if(this.coatNames.includes(e)){if(e.startsWith(`eyes:`))this._face.paint(t?.image??null,!!this._edit);else{let{meshes:n,uv:r}=this.coat(e);{let e=n,i=r;for(let n of e)for(let e of[n.material].flat())m3(e,t,i)}}}}setBare(e,t=null){this._bare=e,this._keep=t;for(let[n,r]of Object.entries(this._parts))r.mesh.visible=!e||!!t?.has(n);this._face&&(this._face.eyes.visible=!e||!!t?.has(`eyes`),this._face.mouth.visible=!e),this.#A(),this.#D()}async setSkin(e,t=this.loadout?.skinBase,{wear:n=null,hat:r=null,cloth:i=null,shape:a=null}={}){let o={skinId:e,skinBase:t,wear:n,hat:r,cloth:i,shape:a},s=await this.#l({...this.loadout,...o});this._disposed?s.drop():(s.show()&&(this._worn=o,this.loadout={...this.loadout,...o}),this.#k())}async#l(e){let t=++this._skinLoad,n=this.assets,r=e=>n.loadGLB(`models/body/${e}.glb`),i=e.headgear===!1?null:w6(e),a=hb(v6(e.skinId,e.skinBase).id,e.wear),o=i?this.#S(l9(i.model)):``,s=this._keys,c=o!==s.head,l=a.frame,u=Object.keys(tb),d=e.skinId!==this._skinId,f=u.map(t=>mb(e.cloth,t,a[t])),[p,m,h,g,_,v,...y]=await Promise.all([d?n.loadSkin(e.skinId):null,c&&i?n.loadModel(l9(i.model)):null,l===s.frame?null:r(`body_${l}`),a.hair===`none`?null:r(`hair_${rb[a.hair].file}`),cx(n,a.eyes),n.loadShade?.(vb(i?.hair===`hide`?`none`:a.hair))??null,...u.map(e=>a[e]===`none`?null:r(`outfit_${a[e]}_${l}`))]);!this.bodyMesh.skeleton&&!h&&(g=_=null,y=[]);let b=await Promise.all(f.map((e,t)=>e&&(e!==this._paint[u[t]]||`${a[u[t]]}_${l}`!==s[u[t]])?n.loadSkin(e):null)),x=this._edit?[]:await this.#u(e,a),S=()=>{p?.dispose();for(let e of x)this._coats.get(e.name)?.tex!==e.tex&&e.tex.dispose()};return{show:()=>{if(t!==this._skinLoad)return S(),!1;if(d&&(this.setSkinTexture(p??this._baseMap),this._skinId=e.skinId),h&&l!==s.frame){this.#e(h),s.frame=l;for(let e of u)s[e]=``}u.forEach((e,t)=>{let n=y[t]?`${a[e]}_${l}`:``,r=n===s[e];r||(this.#_(e),s[e]=n,n&&this.#g(e,y[t])),!n||this._edit||r&&f[t]===(this._paint[e]??null)||(!f[t]||b[t])&&(this._parts[e].paint(b[t]?.image),this._paint[e]=f[t])}),this.#h(),c&&(this.#T(e=>!e.weapon),m&&this.#C(m,`Socket_Head`,!1,null,null,i.model),s.head=o,this._hatId=m?E6(e):null,this._hat=m?{hair:i.hair,neck:i.neck,...m.userData.own}:null);let n=this._hat?.hair,r=g?`${a.hair}|${a.color}|${n===`press`?s.head:``}`:``;return r!==s.hair&&(this.#y(g,a,n===`press`),s.hair=r),f3(this.material,this._shade=v),String(a.eyes)!==s.face&&(this.#x(_),s.face=String(a.eyes)),this._hideHair=n===`hide`,this._hatted=n===`hide`||n===`press`,this.#A(),this.#p(e.shape??null),this.#D(),this._edit||this.#d(x),this._edit?.(),!0},drop:S}}#u(e,t){if(!e.cloth?.some(e=>fb.includes(e.part)))return[];let n=e.headgear===!1?null:E6(e),r=[[`eyes`,String(t.eyes)],[`hair`,t.hair],[`hat`,n],...S4(e).map(e=>[`gear`,e.accessoryId])];return Promise.all(r.map(async([t,n])=>{let r=n?mb(e.cloth,t,n):null,i=`${t}:${n}`,a=this._coats.get(i);if(!r)return null;if(a?.png===r)return{name:i,...a};let o=await this.assets.loadSkin(r),s=o&&function(e){let t=document.createElement(`canvas`),n=t.getContext(`2d`,{willReadFrequently:!0}),r=S7()?512:1024;t.width=Math.min(r,e.width),t.height=Math.min(r,e.height),n.drawImage(e,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height);for(let e=3;e<i.data.length;e+=4)i.data[e]=i.data[e]>127?255:0;return n.putImageData(i,0,0),w7(new gu(t))}(o.image);return o?.dispose(),s&&{name:i,png:r,tex:s}})).then(e=>e.filter(Boolean))}#d(e){for(let[t,n]of this._coats)e.some(e=>e.tex===n.tex)||(this.showCoat(t,null),n.tex.dispose());this._coats=new Map(e.map(({name:e,png:t,tex:n})=>[e,{png:t,tex:n}])),this.#f()}#f(){if(!this._edit)for(let[e,{tex:t}]of this._coats)this.showCoat(e,t)}enableShape(){return this.#p(this.loadout?.shape??null,!0),this._shaper}#p(e,t=!1){let{bodyMesh:n,_cover:r,_face:i,_hair:a}=this;if(!e&&!t&&!this._shaper||!n.skeleton)return;this._shaper??=new b5;let o=(e,t)=>({geometry:(e=>e.userData.from??e)(e.geometry),matrix:t,put:(e=>t=>{e.geometry=t,e.userData.outline&&(e.userData.outline.geometry=t)})(e)}),s={body:{key:`body`,kind:`body`,id:n.uuid,names:n.skeleton.bones.map(e=>e.name),parts:[{geometry:r.plain,matrix:n.bindMatrix,put:e=>{r.use(e),this.#h()}}]}};for(let[e,t]of Object.entries(this._parts))s[e]={key:`${e}:${this._keys[e].slice(0,-2)}:${this._keys[e].slice(-1)}`,kind:`cloth`,id:t.mesh.uuid,parts:[o(t.mesh,t.mesh.bindMatrix)]};if(a){a.updateWorldMatrix(!0,!0);let e=a.matrixWorld.clone().invert(),t=[];a.traverse(n=>{n.isMesh&&!n.userData.isOutline&&t.push(o(n,n.isSkinnedMesh?n.bindMatrix:n.matrixWorld.clone().premultiply(e)))}),s.hair={key:`${this._hat?.hair===`press`?`hatted`:`hair`}:${this._keys.hair.split(`|`)[0]}`,kind:`hair`,id:a.uuid,parts:t}}if(i){let{eyes:e,mouth:t}=i,n=e=>(e.updateMatrix(),e.matrix.clone()),r=e=>({geometry:i[e],matrix:n(t),put:n=>{t.geometry===i[e]&&(t.geometry=n),i[e]=n}});s.face={key:`face`,kind:`face`,id:i.root.uuid,parts:[{geometry:e.geometry,matrix:n(e),put:t=>{e.geometry=t}},r(`open`),r(`calm`)]}}this._shaper.sync(s),this._shaper.set(e),this.#m()}#m(){let{bones:e,boneInverses:t}=this.bodyMesh.skeleton??{};if(!this._shaper||!e)return;let n=new q;for(let{grow:r,socket:i}of this._gear){if(!r)continue;let a=this.sockets[i],o=e.indexOf(a?.parent),s=o<0?null:this._shaper.growth(a.parent.name);s&&(a.updateMatrix(),s.mid.applyMatrix4(n.copy(a.matrix).invert().multiply(t[o])),r.scale.setScalar(s.k),r.position.copy(s.mid).multiplyScalar(1-s.k))}}#h(){let e=this._edit?null:this._hides,t=Object.entries(this._parts).filter(([t])=>!e?.has(t));if(!this._bare)for(let[t,n]of Object.entries(this._parts))n.mesh.visible=!e?.has(t);this._cover.hide(t.flatMap(([,e])=>e.cover),t.map(([e])=>this._keys[e]).join(`|`),!!this._edit)}#g(e,t){let n=new C8(t,e,this.bodyMesh,e=>this.#n(x3(e,{rim:.5,rimColor:0xa9dcff,flash:this._flash,hero:!0})));this._parts[e]=n,this.bodyMesh.parent.add(n.mesh),this._outlines.push(o6(n.mesh,1))}#_(e){let t=this._parts[e];t&&(delete this._parts[e],this._paint[e]=null,t.show(null),this.#v(t.mesh))}#v(e){e.removeFromParent(),e.traverse(e=>{if(e.isMesh&&(this._outlines=this._outlines.filter(t=>t!==e),!e.userData.isOutline)){e.skeleton&&e.skeleton!==this.bodyMesh.skeleton&&e.skeleton.dispose();for(let t of[].concat(e.material))t.dispose(),this._ownMaterials.delete(t)}})}#y(e,t,n){if(this._hair&&this.#v(this._hair),this._hair=this._swing=null,!e)return;let r=n?{key:this._keys.head,neck:this._hat.neck??0,tris:()=>this.#b()}:null;this._hair=function(e,t,n,r){let i=hy(e.scene),a=nx(t);return i.traverse(e=>{if(!e.isMesh)return;let t=e.material.name===`Scalp`,{hair:i,dark:o}=e.userData,s=e.material;if(e.material=r(s),e.material.color.copy(a).multiplyScalar(t?.55:E8),e.material.userData.fx.uRim.value=t?.2:.25,t)e.renderOrder=.5;else{let t=function(e,t){let n=e.userData.shapes??={};if(n.plain)return n.plain;let r=n.plain=S8(e,[`normal`]),{position:i,normal:a}=e.attributes,o=new Float32Array(i.count*3),s=new Float32Array(i.count*3),c=new W,l=new W;for(let e=0;e<i.count;e++)c.fromBufferAttribute(a,e).toArray(o,e*3),l.fromBufferAttribute(i,e),l.y-=ex,l.z+=.008,l.normalize().multiplyScalar(.8).addScaledVector(c,.2).normalize().toArray(s,e*3);return r.setAttribute(`normal`,new no(s,3)),r.setAttribute(`outlineN`,new no(o,3)),r.clearGroups(),t<e.index.count&&(r.addGroup(0,t,0),r.addGroup(t,e.index.count-t,1)),r}(e.geometry,i);if(t.groups.length>1){let t=r(s);t.name=`HairTie`,t.color.copy(tx),t.userData.fx.uRim.value=.2,e.material=[e.material,t]}e.geometry=n?ix(e.geometry,t,n,o):t}e.frustumCulled=!1,e.userData.toon=!0}),i}(e,t.color,r,e=>this.#n(x3(e,{rim:.25,rimColor:0xa9dcff,flash:this._flash,hero:!0}))),this._hair.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.material.name!==`Scalp`&&(e6(e),this._outlines.push(o6(e,.85,2757131)))}),this.#t(this._hair),this._swing=yx.of(this._hair,r?1.1:1/0)}#b(){let{bones:e}=this.bodyMesh.skeleton,t=e.indexOf(this.bones.Head),{obj:n,grow:r}=this._gear.find(e=>e.socket===`Socket_Head`&&!e.weapon);return r&&(r.scale.setScalar(1),r.position.set(0,0,0)),this.root.updateMatrixWorld(!0),function(e,t){let n=[],r=new W,i=new q;return e.updateWorldMatrix(!0,!0),e.traverse(e=>{if(!e.isMesh||e.userData.isOutline)return;let a=e.geometry.attributes.position,o=e.geometry.index;i.copy(t).multiply(e.matrixWorld);for(let t=0,s=(o?o.count:a.count)-3*(e.userData.soft||0);t<s;t++)r.fromBufferAttribute(a,o?o.getX(t):t).applyMatrix4(i),n.push(r.x,r.y,r.z)}),new Float32Array(n)}(n,e[t].matrixWorld.clone().multiply(this._bind[t]).invert())}#x(e){this._face&&(this.#v(this._face.root),this._face.dispose()),this._face=e?.make((e,t)=>this.#n(t?new Ts({name:e.name,toneMapped:!1}):x3(e,{rim:0,flash:this._flash,hero:!0})),this._cover.plain)??null,this._face&&this.#t(this._face.root)}#S(e){return this.assets.modelKey?.(e)??e}#C(e,t,n,r,i=null,a=``,o=S6(a)){let s=e,c=C5(a,t),l=new pi;c&&(c.s&&(Array.isArray(c.s)?e.scale.set(...c.s):e.scale.setScalar(c.s)),c.p&&e.position.set(...c.p),c.r&&e.rotation.set(...c.r.map(e=>e*o9))),c&&/^Socket_Hand/.test(t)&&e.scale.multiplyScalar(c6.glove);let u=null;(/^Socket_(Head|Foot|Shin)/.test(t)||c&&/^Socket_Hand/.test(t))&&(u=new pi,u.name=e.name,u.add(e),e=u),l.add(e),l.userData.model=a;let d=new Map,f=e=>{if(!e.userData.isToonFx)return e;let t=d.get(e);return t||(t=S3(e,{flash:this._flash,hero:!0,rim:r?.8:.5,rimColor:r??0xa9dcff}),this.#n(t),d.set(e,t)),t};e.traverse(e=>{e.isMesh&&!e.userData.isOutline&&(e.material=Array.isArray(e.material)?e.material.map(f):f(e.material),e6(e),e.frustumCulled=!1)}),e=l,this.sockets[t]?.add(e);let p=[...d.values()],m=[];return e.traverse(e=>{let t=/^(Flap_L|Flap_R|SpinX|SpinY|SpinZ|Float)/.exec(e.name);t&&m.push({o:e,kind:t[1],y:e.position.y})}),this._gear.push({obj:e,raw:s,own:o,grow:u,mats:p,socket:t,weapon:n,poses:i,movers:m,pace:0,time:0}),p}#w(e,t,n){for(let t of e.sockets){let e=t&&n.shop?.runes?.[t];if(e?.element)return e.element}return t.element??`physical`}#T(e=()=>!0){this._gear=this._gear.filter(t=>{if(!e(t))return!0;t.obj.removeFromParent();for(let e of t.mats)e.dispose(),this._ownMaterials.delete(e);return!1})}setSkinTexture(e){let t=this.skinTexture;t&&t!==e&&t!==this._baseMap&&this._ownSkin===t&&!t.userData.shared&&t.dispose(),this._ownSkin=e&&!e.isCanvasTexture?e:null,this.skinTexture=e;let n=!!this.material.map;this.material.map=e,e&&this.material.color.set(0xffffff),n!==!!e&&(this.material.needsUpdate=!0)}holdItem(e){this._held&&this._held!==e&&this._held.removeFromParent(),this._held=e??null,e&&(e.visible=!0,this.sockets.Socket_Hand_R.add(e)),this.#D(),this.#o()}setGearPose(e){if(this._pose!==void 0&&(e??null)===this._pose)return;this._pose=e??null;let t=0;for(let n of this._gear){if(!n.poses)continue;let r=e?n.poses[e]:null;(this.sockets[r?.socket]??this.sockets[n.socket]).add(n.obj),n.obj.position.set(...r?.pos??[0,0,0]);let[i,a,o]=r?.rot??[0,0,0];n.obj.rotation.set(i*o9,a*o9,o*o9),t=Math.max(t,r?.lift??0)}this.rig.position.y=t+(this._stand??0)}#E(e){for(let t of this._gear){t.pace+=((t.weapon&&this.gearActive===t.weapon?1:0)-t.pace)*Math.min(1,e*8);let n=t.pace,r=t.time+=e*(1+n*4);for(let{o:i,kind:a,y:o}of t.movers){if(a===`Float`){i.position.y=o+Math.sin(r*2)*.012;continue}if(a.startsWith(`Spin`)){i.rotation[a[4].toLowerCase()]+=e*(1.5+n*26);continue}let t=a===`Flap_L`?1:-1;i.rotation.z=t*(Math.sin(r*2.4)*(.09+n*.32)+n*.12),i.rotation.y=t*(.1+Math.sin(r*2.4-.9)*(.06+n*.2))}}}#D(){let e=this._gear.some(e=>e.weapon&&e.socket===`Socket_Hand_L`);for(let t of this._gear)t.weapon&&t.socket===`Socket_Hand_R`&&(t.obj.visible=!this._held||e);for(let e of this._gear)e.weapon&&e.socket===`Socket_Head`&&(e.obj.visible=!this._hatted);if(this._edit)for(let e of this._gear)this._bare&&!this._keep?.has(e.weapon?`gear`:`hat`)?e.obj.visible=!1:e.weapon&&/Hand_R|Head$/.test(e.socket)||(e.obj.visible=!0)}setFlash(e,t){e!=null&&this._flash.uFlash.value.set(e),this._flash.uFlashAmt.value=t}setOpacity(e){this._solid=e,this.#O()}setVeil(e){e!==(this._veil??1)&&(this._veil=e,this.#O())}#O(){let e=(this._solid??1)*(this._veil??1);if(e===this._opacity)return;this._opacity=e;let t=e<.999;for(let n of this._ownMaterials){n.userData.baseTransparent===void 0&&(n.userData.baseTransparent=n.transparent);let r=t||n.userData.baseTransparent;n.transparent!==r&&(n.transparent=r,n.userData.isToonFx||(n.needsUpdate=!0)),n.opacity=e}this.#k()}get eyesMesh(){return this._face?.plain.tex?.image?this._face.eyes:null}get eyePicture(){return this._face.plain.tex.image}get faceTextures(){return Object.values(this._face?.tex??{}).filter(e=>e?.image)}#k(){let e=(this._opacity??1)>.6;for(let t of this._outlines)t.visible=e;for(let t of this._gear)t.obj.traverse(t=>{t.userData.isOutline&&(t.visible=e)})}update(e){this._time+=e,this.#c(e),this.mixer.update(e),this.#E(e),this.#j(),function(e,t){let n=c6.len.leg,r=e.Hips;if(!r)return;let i=r.userData.size??={from:new W,to:new W(NaN)};r.position.equals(i.to)&&r.position.copy(i.from),i.from.copy(r.position),r.position.multiplyScalar(n).y+=u6*(c6.foot-n)+function(e){let t=0,n=0;for(let r of e.values()){let e=r.enabled?r.weight:0,i=r.getClip(),a=s6[i.name.split(`+`)[0]];if(e<=0||(n+=e,!a))continue;let o=Math.min(1,r.time/i.duration)*(a.length-1),s=Math.floor(o);t+=e*(a[s]+((a[s+1]??a[s])-a[s])*(o-s))}return n?t/n/1e3:0}(t),i.to.copy(r.position),e.Head?.scale.setScalar(c6.head).multiply(p6);for(let t of`LR`)e[`Hand_${t}`]?.scale.setScalar(c6.hand),e[`Foot_${t}`]?.scale.setScalar(c6.foot)}(this.bones,this.actions),this._face?.update(e,this.currentName,this._opacity),this._swing&&this._hair.visible&&this._swing.update(e);for(let{mats:e,level:t}of this._glow){let n=.5+.5*Math.sin(this._time*3.2),r=.35+.28*(t-2);for(let t of e)t.userData.fx.uRim.value=r*(.75+.5*n)}}#A(){this._hair&&(this._hair.visible=!this._hideHair&&(!this._bare||!!this._keep?.has(`hair`)))}#j(){let e={R:!!this._held,L:!1};for(let t of this._gear)t.weapon&&t.obj.visible&&(t.obj.parent===this.sockets.Socket_Hand_R&&(e.R=!0),t.obj.parent===this.sockets.Socket_Hand_L&&(e.L=!0));for(let[t,n]of this._fists)e[t.at(-1)]&&this.bones[t]?.quaternion.copy(n)}dispose(){this._disposed=!0,this._loadId++,this.mixer.stopAllAction(),this.mixer.uncacheRoot(this.rig),this.holdItem(null),this.#T();for(let e of this._ownMaterials)e.dispose();this._ownMaterials.clear();for(let{tex:e}of this._coats.values())e.dispose();this._coats.clear(),this._ownSkin&&this._ownSkin!==this._baseMap&&!this._ownSkin.userData.shared&&this._ownSkin.dispose(),this._face?.dispose();for(let e of[`top`,`bottom`,`shoes`])this.#_(e);this._hair&&this.#v(this._hair),this._shaper?.dispose(),this.bodyMesh.skeleton?.dispose(),this.root.removeFromParent()}},d9=.6,f9=1.25,p9=e=>({kb:(e?.force??0)*d9,kbUp:(e?.upward??0)*f9,launch:(e?.force??0)>=5}),m9={light:{type:`melee`,clip:`light1`,hitstun:.37,hitbox:{x:0,y:.75,z:.78,r:.62},lunge:.42,guardDmg:1,vfx:{slash:`sweep`,scale:.72,y:.8,tilt:.15},sfx:`swing`},finisher:{type:`melee`,clip:`light3`,hitstun:.5,hitbox:{x:0,y:.8,z:.85,r:.7},lunge:.6,guardDmg:1.2,vfx:{slash:`rising`,scale:.85,y:.8,tilt:0},sfx:`swing`},dash_light:{type:`dash`,clip:`light3`,hitstun:.45,hitbox:{x:0,y:.6,z:.75,r:.65},lunge:2,guardDmg:1,vfx:{slash:`sweep`,scale:.8,y:.5,tilt:0},sfx:`swing`},heavy:{type:`melee`,clip:`heavy`,hitstun:.6,hitbox:{x:0,y:.8,z:1.05,r:.82},lunge:1,guardDmg:1.3,vfx:{slash:`sweep`,scale:1.05,y:.85,tilt:-.2},sfx:`swing_heavy`}},h9=[`light1`,`light2`,`light3`],g9=[`light1`,`light2`,`light3`,`heavy`,`dash_light`,`dash_heavy`,`air_light`,`air_heavy`,`counter`,`aim_light`,`aim_heavy`,`special`];function _9(e,t,n,r){let i=e.fx??{},a=e.timing;return{name:e.name,startup:a.startup,active:a.active,recovery:a.recovery,dmg:e.baseDmg,mp:0,scale:`STR`,superArmor:0,element:`physical`,...p9(e.knockback),...t,exact:!0,fallbackClip:n,...r,...i,hitbox:{...t.hitbox,...i.hitbox},vfx:{...t.vfx,...i.vfx}}}var v9=(e,t)=>typeof t==`string`&&!t.startsWith(`_`)&&Object.hasOwn(e.styles,t)?t:`fighter`,y9=new WeakMap;function b9(e,t,n){let r=y9.get(e);r||y9.set(e,r=new Map);let i=v9(e,t),a=[n??[]].flat(),o=`${i}|${a.join(`+`)}`,s=r.get(o);if(!s){let t={};for(let n of g9){let r=T4(e,a,n);r&&(t[n]=e.accessories[r].moves[n])}let n=function(e,t){let n=e.styles[t]??{},r=n.moves??{},i={},a=Array.isArray(r.light)?r.light:[];return a.forEach((e,t)=>{let n=t===a.length-1;i[`light${t+1}`]=_9(e,n?m9.finisher:m9.light,n?`light3`:h9[t]??`light1`)}),r.dashLight&&(i.dash_light=_9(r.dashLight,m9.dash_light,`light3`)),r.unarmedHeavy&&(i.heavy=_9(r.unarmedHeavy,m9.heavy,`heavy`,n.passive?.id===`super_armor`?{startupArmor:1}:null)),{moves:i,lights:a.length}}(e,i),c={...e.styles._base?.moves},l=0;for(;t[`light${l+1}`];)l++;let u=l>0;if(u||(l=n.lights),!l)for(;c[`light${l+1}`];)l++;for(let e=l+1;e<=9;e++)delete c[`light${e}`],u&&delete n.moves[`light${e}`];r.set(o,s={moves:{...c,...n.moves,...t},lights:l})}return s}var x9=(e,t,n,r)=>{let{moves:i}=b9(e,t,n);return Object.hasOwn(i,r)?i[r]:null},S9=(e,t,n)=>x9(e,t,null,n),C9=(e,t,n)=>b9(e,t,n).lights,w9=(e,t,n)=>g9.filter(r=>x9(e,t,n,r)),T9=13,E9=22,eS=2,tS=3,nS={yaowarat:{kind:`crackers`,th:`ประทัดยักษ์`,tip:`ออกจากแนวประทัด`,warn:1.6,length:3.8},banthat_thong:{kind:`bombs`,th:`เฮลิคอปเตอร์ทิ้งระเบิด`,tip:`หนีออกข้างแนวบิน`,warn:1.8,length:4.6},centralworld:{kind:`laser`,th:`เลเซอร์จากจอยักษ์`,tip:`กระโดดข้ามลำแสง`,warn:1.8,length:6.6},floating_market:{kind:`wave`,th:`คลื่นเรือหางยาว`,tip:`กระโดดข้ามคลื่น`,warn:2,length:5.4},temple_fair:{kind:`fireworks`,th:`พลุตกใส่เวที`,tip:`ออกจากวงแดง`,warn:1.5,length:4.2},khlong_toei_port:{kind:`container`,th:`เครนทำตู้หล่น`,tip:`หนีออกจากเงา`,warn:2,length:9.2},skytrain_platform:{kind:`wind`,th:`ลมรถไฟขบวนด่วน`,tip:`วิ่งสวนลม`,warn:2.5,length:6},kite_field:{kind:`kite`,th:`ว่าวยักษ์โฉบ`,tip:`หลบออกจากแถบแดง`,warn:1.5,length:4.2},shophouse_roof:{kind:`shock`,th:`ไฟรั่วลงแอ่งน้ำ`,tip:`ออกจากแอ่งน้ำ`,warn:1.5,length:4}},rS={x:2.1,z:.95,h:1.7,hp:45,stands:8},iS={speed:7.2,from:-9.8,reach:.55,height:.65},aS={x:0,z:-8,y:.5,wide:1.25,first:[1.8,3.9],back:[4.4,6.2],reach:.3,height:.65},oS={speed:10,from:-10,reach:1.2,height:1.35,hold:.45},sS={from:2.5,to:5.5},cS=[[-6,-4.7],[5.15,.56],[5.6,-5],[-5.3,3.6]],lS={r:1.5,until:3.5,height:.35},uS={height:.7,fall:.74,step:.32,gap:3.3},dS=[[0,2.4],[0,-2.6],[-1.5,4.2],[2.9,-4.9],[2.9,.6],[-2.9,-.6]],fS={crackers:{dmg:7,kb:4,kbUp:7,launch:!0,element:`fire`,source:`aoe`},bombs:{dmg:14,kb:9,kbUp:7,launch:!0,element:`fire`,source:`aoe`},laser:{dmg:9,kb:5,kbUp:6,launch:!0,element:`lightning`,source:`projectile`},wave:{dmg:6,kb:13,kbUp:1.5,hitstun:.45,element:`physical`,source:`aoe`},fireworks:{dmg:12,kb:5,kbUp:9,launch:!0,element:`fire`,source:`aoe`},container:{dmg:22,kb:9,kbUp:6,launch:!0,element:`physical`,source:`aoe`},kite:{dmg:10,kb:11,kbUp:4,launch:!0,element:`physical`,source:`projectile`},shock:{dmg:8,kb:0,kbUp:0,hitstun:.6,element:`lightning`,source:`aoe`,status:{electrocute:{time:.6}}}},pS=(e,t,n)=>e<t?t:e>n?n:e,mS={crackers(e){let t=e()<.5?1:-1,n=(e()-.5)*6,r=(e()-.5)*.4;return{dir:t,blasts:Array.from({length:10},(e,i)=>{let a=t*(-7.9+i*1.755);return{x:a,z:pS(n+r*a+(i%2?.5:-.5),-6,6),r:1.15,at:1.6+i*.16}})}},bombs(e){let t=e()<.5?1:-1,n=(e()-.5)*6,r=(e()-.5)*.5;return{dir:t,mid:n,slope:r,blasts:Array.from({length:5},(e,i)=>{let a=t*(i-2)*uS.gap;return{x:a,z:n+r*a,r:1.5,at:1.8+i*uS.step}})}},fireworks(e){let t=[];for(let n=0;t.length<5;n++){let r=(e()*2-1)*7.2,i=(e()*2-1)*5.2;n<60&&t.some(e=>Math.hypot(e.x-r,e.z-i)<3.3)||t.push({x:r,z:i,r:1.5,at:1.5+t.length*.42})}return{blasts:t}},wave:e=>({dir:e()<.5?1:-1}),laser:e=>({dir:e()<.5?1:-1}),wind:()=>({}),container(e){let[t,n]=dS[Math.floor(e()*dS.length)];return{x:t,z:n,look:Math.floor(e()*3)}},kite(e){let t=(e()*2-1)*4.6,n=pS(t+(e()*2-1)*5,-4.6,4.6);return{dir:e()<.5?1:-1,z0:t,z1:n}},shock(e){let t=Math.floor(e()*4);return{on:[t,(t+1+Math.floor(e()*3))%4].map(e=>({x:cS[e][0],z:cS[e][1]}))}}};function hS(e,t,n=120){let r=nS[e];if(!r)return[];let i=function(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}(t),a=[];for(let e=0;;e++){let t=T9+e*E9+(i()*2-1)*eS;if(t+r.length>n-tS)return a;a.push({n:e,at:t,...mS[r.kind](i)})}}var gS=(e,t)=>e.dir*(iS.from+iS.speed*(t-2)),_S=(e,t)=>{let n=oS.from+oS.speed*(t-1.5);return{x:e.dir*n,z:e.z0+(e.z1-e.z0)*(n+9)/18}},vS=(e,t)=>{let n=e.dir*(-2*uS.gap+uS.gap/uS.step*(t-(1.8-uS.fall)));return{x:n,z:e.mid+e.slope*n}};function yS(e,t){for(let[[n,r],i]of[[aS.first,1],[aS.back,-1]])if(t>=n&&t<=r)return e.dir*i*aS.wide*(2*(t-n)/(r-n)-1);return null}var bS=(e,t)=>e<sS.from||e>sS.to?0:Math.min(1,(e-sS.from)/.35,(sS.to-e)/.3)*(1.4+2.2*pS((3-t)/9,0,1));function xS(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=rS.x+n-Math.abs(r),o=rS.z+n-Math.abs(i);return a<=0||o<=0?null:a<o?{x:r<0?-1:1,z:0,gap:a}:{x:0,z:i<0?-1:1,gap:o}}var SS=class{constructor(e,{stage:t,seed:n=1,enabled:r=!0,seconds:i=120,real:a=!0}={}){this.ctx=e,this.def=r?nS[t]??null:null,this.seconds=i,this.real=a,this.plan=this.def?hS(t,n,i):[],this.wear=0,this.n=-1,this.#e()}#e(){this.done=new Set,this.struck=new Set,this.carried=[],this.swings=new Map}get now(){let e=this.seconds-this.ctx.timeLeft;for(let t of this.plan)if(e>=t.at&&e<t.at+this.def.length)return{e:t,t:e-t.at};return null}standing(e){return this.def.kind===`container`&&e>=this.def.warn&&e<rS.stands&&this.wear<rS.hp}update(e){if(!this.def||this.ctx.phase!==`fight`)return;let t=this.now;if(!t)return;let{e:n,t:r}=t,{kind:i}=this.def;n.n!==this.n&&(this.n=n.n,this.real&&(this.wear=0),this.#e()),i===`wind`&&this.#t(r,e),this.standing(r)&&this.#n(n,e),this.real&&this.#r(i,n,r,e)}#t(e,t){for(let n of this.ctx.fighters){if(!n.alive||n.position.y<-.05||!this.ctx.physics.isOverFloor(n.position.x,n.position.z))continue;let r=n.state===`guard`?.4:n.state===`down`||n.state===`getup`?.5:n.onGround?1:1.15;n.position.z-=bS(e,n.position.z)*r*t}}#n(e,t){for(let n of this.ctx.fighters){let r=n.position;if(!n.alive||r.y>rS.h||r.y<-.05)continue;let i=xS(e,r,n.radius??.38);if(!i)continue;let a=r.y>.8?Math.min(i.gap,14*t):i.gap;r.x+=i.x*a,r.z+=i.z*a,n.velocity.x*i.x+n.velocity.z*i.z<0&&(i.x?n.velocity.x=0:n.velocity.z=0)}}#r(e,t,n,r){let{fighters:i}=this.ctx,a=n+r;if(t.blasts)t.blasts.forEach((e,t)=>{if(!(a<e.at||this.done.has(t))){this.done.add(t);for(let t of i.filter(t=>CS(t,e,e.r)&&t.position.y<e.r+.3))this.#a(t,wS(t,e))}});else if(e===`container`){if(a>=this.def.warn&&!this.done.has(0)){this.done.add(0);for(let e of i)e.alive&&e.position.y<rS.h&&e.position.y>-.5&&xS(t,e.position,.3)&&this.#a(e,wS(e,t))}this.standing(n)&&this.#s(t)}else if(e===`wave`){let e=gS(t,n);for(let r of i)n>=this.def.warn&&Math.abs(r.position.x-e)<iS.reach&&r.position.y<iS.height&&this.#i(r,0,{x:t.dir,z:0})}else if(e===`laser`){let e=yS(t,n),r=yS(t,a)??e;if(e===null)return;let o=n<aS.back[0]?0:1,s=Math.sign(r-e)||1;for(let t of i){let n=t.position.x-aS.x,i=t.position.z-aS.z,a=Math.atan2(n,i),c=Math.hypot(n,i),l=(a-e)*(a-r)<=0,u=Math.abs(Math.sin(a-e))*c;t.position.y<aS.height&&(l||u<Math.min(aS.reach+(t.radius??.38),c*.13)&&Math.abs(a-e)<1.5)&&this.#i(t,o,{x:Math.cos(e)*s,z:-Math.sin(e)*s})}}else if(e===`kite`)this.#o(t,n,r);else if(e===`shock`&&n>=this.def.warn&&n<lS.until)for(let e of t.on)for(let t of i)CS(t,e,lS.r-.2)&&t.position.y<lS.height&&this.#i(t,0,{x:0,z:0})}#i(e,t,n){let r=`${t}:${e.index}`;if(!e.alive||e.position.y<-.5||this.struck.has(r))return null;let i=this.#a(e,n);return i!==`immune`&&this.struck.add(r),i}#a(e,t){let{position:n}=e;return e.takeHit({attacker:null,scale:`STR`,slot:null,guardDmg:1,unblockable:!1,...fS[this.def.kind],dir:t,point:{x:n.x,y:n.y+.7,z:n.z}})}#o(e,t,n){if(t<1.5)return;let r=_S(e,t),i=Math.hypot(18,e.z1-e.z0),a={x:e.dir*18/i,z:(e.z1-e.z0)/i};for(let e of this.ctx.fighters)e.position.y>oS.height||Math.hypot(e.position.x-r.x,e.position.z-r.z)>oS.reach+.3||this.#i(e,0,a)===`hit`&&e.alive&&e.state===`launch`&&this.carried.push({f:e,left:oS.hold});for(let e of this.carried){if(e.left<=0)continue;e.left-=n;let{f:t}=e;if(!t.alive||t.state!==`launch`){e.left=0;continue}let r=e.left>0?oS.speed:oS.speed*.6;t.velocity.x=a.x*r,t.velocity.z=a.z*r,t.velocity.y=e.left>0?pS((.7-t.position.y)*6,-3,3):3}}#s(e){for(let t of this.ctx.fighters){let n=t.exec;if(!t.alive||!n?.active){this.swings.delete(t);continue}let r=this.swings.get(t);if(r&&r.move===n.move&&n.t>=r.t){if(r.t=n.t,r.hit)continue}else this.swings.set(t,{move:n.move,t:n.t,hit:!1});if(n.t<n.strikeAt||n.t>(n.activeEnd??n.strikeAt+.2))continue;let i={x:t.position.x+Math.sin(t.facing),z:t.position.z+Math.cos(t.facing)};t.position.y>rS.h||!xS(e,i,.3)||(this.swings.get(t).hit=!0,this.wear+=n.move.dmg??8)}for(let t of this.ctx.projectiles?.list??[])t.position.y<rS.h&&xS(e,t.position,t.radius??0)&&(this.wear+=(t.dmg??0)*.5,t.travelled=t.range)}advice(e){let t=this.def&&this.ctx.phase===`fight`?this.now:null;if(!t)return null;let{e:n,t:r}=t,i=e.position,{kind:a,warn:o}=this.def;if(n.blasts){for(let t of n.blasts)if(r<t.at&&t.at-r<1.5&&CS(e,t,t.r+.35))return a===`fireworks`?wS(e,t):{x:0,z:i.z>=t.z?t.z>4?-1:1:t.z<-4?1:-1};return null}if(a===`container`){let e=r<o&&xS(n,i,.7);return e?{x:e.x,z:e.z}:null}if(a===`shock`){let t=r<lS.until&&n.on.find(t=>CS(e,t,lS.r+.3));return t?wS(e,t):null}if(a===`wind`)return r>o-.4&&r<sS.to&&i.z<-2?{x:0,z:1,wind:!0}:null;if(a===`wave`){let e=(i.x*n.dir-gS(n,r)*n.dir)/iS.speed;return e>0&&e<.3?{x:0,z:0,jump:!0}:null}if(a===`laser`){let e=yS(n,r),t=yS(n,r+.24);if(e===null||t===null)return null;let a=Math.atan2(i.x-aS.x,i.z-aS.z);return(a-e)*(a-t)<=0?{x:0,z:0,jump:!0}:null}if(a===`kite`){let e=i.x*n.dir,t=n.z0+(n.z1-n.z0)*(e+9)/18;return(e-oS.from)/oS.speed+1.5-r>0&&Math.abs(i.z-t)<oS.reach+.6?{x:0,z:i.z>=t?t>4?-1:1:t<-4?1:-1}:null}return null}};function CS(e,t,n){return e.alive&&e.position.y>-.5&&Math.hypot(e.position.x-t.x,e.position.z-t.z)<n+(e.radius??.38)*.5}function wS(e,t){let n=e.position.x-t.x,r=e.position.z-t.z,i=Math.hypot(n,r);return i>.1?{x:n/i,z:r/i}:{x:0,z:1}}var TS=new Set([`fire`,`arcane`,`blood`,`holy`]),ES=[`impact_physical`,`impact_lightning`,`burst_arcane`],eC=[`lightning_sweep`,`burst_fire`,`impact_fire`],tC=[`burst_fire`,`impact_fire`],nC={crackers:[`cracker`],bombs:[`helicopter`,`rotor`,`items/time_bomb`],laser:[`laser_head`],wave:[`longtail`],fireworks:[`rocket`],container:[`container_0`,`container_1`,`container_2`],wind:[`train`],kite:[`kite_big`],shock:[]},rC=e=>(nC[nS[e]?.kind]??[]).map(e=>e.includes(`/`)?e:`hazards/${e}`);function iC(e,t,{items:n=!0,hazards:r=!1}={}){let i=new Set([...ES,...n?eC:[],...r?tC:[]]),a=e=>{i.add(`impact_${e}`),TS.has(e)?i.add(`burst_${e}`):e!==`physical`&&e!==`sonic`&&i.add(`burst_fire`)};for(let n of t){let t=e9(n),r=C4(t),o=S4(t).flatMap(e=>e.sockets).map(t=>t&&e.shop?.runes?.[t]).find(Boolean)?.element??null;o&&a(o);for(let n of g9)for(let s of[x9(e,t.styleId,r,n),S9(e,t.styleId,n)]){if(!s)continue;let e=s.fixedElement||n===`counter`?n===`counter`?`lightning`:s.element:o??s.element??`physical`;a(e),s.vfx?.slash&&i.add(`${e}_${s.vfx.slash}`)}}return[...i].sort()}function aC(e){let t=e.replace(/^\/?(models\/)?/,``).replace(/\.glb$/,``);return t.includes(`/`)?t:`acc/${t}`}var oC=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),sC=e=>e.isMesh&&!e.isSkinnedMesh&&!e.children.length&&!Array.isArray(e.material)&&/^Emis_/i.test(e.material.name)&&!e.material.map&&!e.material.emissiveMap&&!e.material.transparent&&!e.material.alphaTest&&e.geometry.attributes.normal&&(e.updateMatrix(),e.matrix.equals(new q)),cC={"audio/air/banthat_thong.mp3":`eoKTK`,"audio/air/centralworld.mp3":`Fh4Av`,"audio/air/floating_market.mp3":`QbBPf`,"audio/air/khlong_toei_port.mp3":`03Hg5`,"audio/air/kite_field.mp3":`We002`,"audio/air/shophouse_roof.mp3":`FJmWo`,"audio/air/skytrain_platform.mp3":`CpiMz`,"audio/air/temple_fair.mp3":`GwIUP`,"audio/air/yaowarat.mp3":`BpoRK`,"audio/music/fight_china.mp3":`Jw_Ir`,"audio/music/fight_city.mp3":`hhCsf`,"audio/music/fight_fair.mp3":`QSYmI`,"audio/music/fight_kite.mp3":`Oo3Tx`,"audio/music/fight_port.mp3":`ijLvh`,"audio/music/fight_rail.mp3":`BzzZ8`,"audio/music/fight_river.mp3":`ZKn5i`,"audio/music/fight_roof.mp3":`MHKIu`,"audio/music/fight_street.mp3":`dF2Rl`,"audio/music/lobby.mp3":`jWxDh`,"audio/music/lose.mp3":`EWt9n`,"audio/music/win.mp3":`1eSmH`,"audio/sfx/block.mp3":`g5sbl`,"audio/sfx/boat.mp3":`eRbWQ`,"audio/sfx/buy.mp3":`YQe1w`,"audio/sfx/charge.mp3":`5k431`,"audio/sfx/cheer.mp3":`q7-lz`,"audio/sfx/chop.mp3":`eCb9I`,"audio/sfx/clang.mp3":`ZQ7ua`,"audio/sfx/counter.mp3":`cU6LC`,"audio/sfx/cracker.mp3":`4AkcD`,"audio/sfx/dash.mp3":`lFbyg`,"audio/sfx/eat.mp3":`b5WAz`,"audio/sfx/enhance_fail.mp3":`3XbNm`,"audio/sfx/enhance_success.mp3":`J_KMw`,"audio/sfx/explode.mp3":`rAW2b`,"audio/sfx/fight.mp3":`jTGdh`,"audio/sfx/fire.mp3":`KZJXa`,"audio/sfx/guard_break.mp3":`zFWRs`,"audio/sfx/hit.mp3":`3rA4G`,"audio/sfx/hit_heavy.mp3":`u2SqJ`,"audio/sfx/ice.mp3":`6y0ff`,"audio/sfx/jump.mp3":`AB2lV`,"audio/sfx/ko.mp3":`RUD5d`,"audio/sfx/land.mp3":`Q31b4`,"audio/sfx/laser.mp3":`XTNbP`,"audio/sfx/level_up.mp3":`dlkzA`,"audio/sfx/lightning.mp3":`CfjdW`,"audio/sfx/magic.mp3":`o8ORD`,"audio/sfx/pickup.mp3":`ej2L4`,"audio/sfx/ringout.mp3":`5ftbO`,"audio/sfx/siren.mp3":`_Txxl`,"audio/sfx/swing.mp3":`1EISr`,"audio/sfx/swing_heavy.mp3":`PUpF5`,"audio/sfx/swoop.mp3":`MBUpt`,"audio/sfx/throw.mp3":`vGMYh`,"audio/sfx/thud.mp3":`WvbXU`,"audio/sfx/train.mp3":`I6nvQ`,"audio/sfx/w_angel.mp3":`wqOYc`,"audio/sfx/w_angel_b.mp3":`jWgcg`,"audio/sfx/w_angel_s.mp3":`qBwN_`,"audio/sfx/w_board.mp3":`4pHgt`,"audio/sfx/w_board_b.mp3":`sZFV1`,"audio/sfx/w_board_s.mp3":`aYhsY`,"audio/sfx/w_boombox.mp3":`s797i`,"audio/sfx/w_boombox_b.mp3":`9GYyY`,"audio/sfx/w_boombox_s.mp3":`4S201`,"audio/sfx/w_drill.mp3":`CJ9yp`,"audio/sfx/w_drill_b.mp3":`nM9o2`,"audio/sfx/w_drill_s.mp3":`Z2Rwh`,"audio/sfx/w_ele.mp3":`3PZJf`,"audio/sfx/w_ele_b.mp3":`nVslj`,"audio/sfx/w_ele_s.mp3":`adpY-`,"audio/sfx/w_flame.mp3":`2V03w`,"audio/sfx/w_flame_b.mp3":`l4O9H`,"audio/sfx/w_flame_s.mp3":`R56DD`,"audio/sfx/w_flip.mp3":`K8hRv`,"audio/sfx/w_flip_b.mp3":`y7J7O`,"audio/sfx/w_flip_s.mp3":`pEUQH`,"audio/sfx/w_flood.mp3":`rwYyM`,"audio/sfx/w_flood_b.mp3":`HG09D`,"audio/sfx/w_flood_s.mp3":`EgMH4`,"audio/sfx/w_frost.mp3":`OkOae`,"audio/sfx/w_frost_b.mp3":`Wy--u`,"audio/sfx/w_frost_s.mp3":`ksWZu`,"audio/sfx/w_katana.mp3":`6IVRH`,"audio/sfx/w_katana_b.mp3":`6JUas`,"audio/sfx/w_katana_l.mp3":`yI6Yz`,"audio/sfx/w_katana_s.mp3":`Rwp08`,"audio/sfx/w_kin.mp3":`vVoIT`,"audio/sfx/w_kin_b.mp3":`1isnk`,"audio/sfx/w_kin_s.mp3":`1kfR8`,"audio/sfx/w_kite.mp3":`F_GOG`,"audio/sfx/w_kite_b.mp3":`RLUjJ`,"audio/sfx/w_kite_s.mp3":`B2hig`,"audio/sfx/w_lantern.mp3":`JgUss`,"audio/sfx/w_lantern_s.mp3":`dPnsx`,"audio/sfx/w_muay.mp3":`AQKPK`,"audio/sfx/w_muay_s.mp3":`B96ib`,"audio/sfx/w_naga.mp3":`ue-_7`,"audio/sfx/w_naga_b.mp3":`YpijC`,"audio/sfx/w_naga_s.mp3":`6l20Z`,"audio/sfx/w_pestle.mp3":`-ClwD`,"audio/sfx/w_pestle_b.mp3":`OOBj-`,"audio/sfx/w_pestle_s.mp3":`PWuy2`,"audio/sfx/w_plasma.mp3":`YX2n6`,"audio/sfx/w_plasma_b.mp3":`BnM9R`,"audio/sfx/w_plasma_s.mp3":`0tsQX`,"audio/sfx/w_rider.mp3":`xBZAt`,"audio/sfx/w_rider_b.mp3":`zneDX`,"audio/sfx/w_rider_s.mp3":`gt1Th`,"audio/sfx/w_rider_t.mp3":`vi9_t`,"audio/sfx/w_scythe.mp3":`B93VA`,"audio/sfx/w_scythe_b.mp3":`x9YWQ`,"audio/sfx/w_scythe_s.mp3":`dD6d6`,"audio/sfx/w_staff.mp3":`Rxl8l`,"audio/sfx/w_staff_b.mp3":`7oKbs`,"audio/sfx/w_staff_s.mp3":`SUlQG`,"audio/sfx/w_takraw.mp3":`ZNZj1`,"audio/sfx/w_takraw_s.mp3":`7FduK`,"audio/sfx/w_thunder.mp3":`7DLbH`,"audio/sfx/w_thunder_b.mp3":`wbFhr`,"audio/sfx/w_thunder_s.mp3":`TpYh1`,"audio/sfx/w_titan.mp3":`0_Eku`,"audio/sfx/w_titan_s.mp3":`Hyo5O`,"audio/sfx/w_tuk.mp3":`FtZNr`,"audio/sfx/w_tuk_b.mp3":`lxLLt`,"audio/sfx/w_tuk_s.mp3":`DSUyi`,"audio/sfx/wave.mp3":`3_qKE`,"audio/sfx/whistle.mp3":`S5fH7`,"data/accessories.json":`ACOrO`,"data/items.json":`pZ-Tw`,"data/shop_runes.json":`k5iV8`,"data/styles.json":`uPSC7`,"models/acc/angel_wings.glb":`yezYx`,"models/acc/arcane_staff.glb":`gzRPw`,"models/acc/balloon_bunch.glb":`cRCm8`,"models/acc/bang_fai_rack.glb":`7yBzN`,"models/acc/betta_tail.glb":`8iGld`,"models/acc/bo_sang_umbrella.glb":`WLLJy`,"models/acc/chula_kite.glb":`t_NTL`,"models/acc/cleat_l.glb":`MoA1T`,"models/acc/cleat_r.glb":`rkhS8`,"models/acc/cleat_sock_l.glb":`6ClsG`,"models/acc/cleat_sock_r.glb":`rvNoQ`,"models/acc/coconut_broom.glb":`BYEhQ`,"models/acc/coconut_ice_cream.glb":`zK5CA`,"models/acc/cyber_hoverboard.glb":`7lSvu`,"models/acc/electric_phin.glb":`5zeA1`,"models/acc/elephant_boot_l.glb":`wNEbu`,"models/acc/elephant_boot_r.glb":`cayK7`,"models/acc/elephant_shaft_l.glb":`Hx5hp`,"models/acc/elephant_shaft_r.glb":`qe-s4`,"models/acc/flame_bracer_l.glb":`fjUfp`,"models/acc/flame_bracer_r.glb":`ebfay`,"models/acc/flip_flop_l.glb":`6fdGB`,"models/acc/flip_flop_r.glb":`pCQTL`,"models/acc/flood_boot_l.glb":`-M1mu`,"models/acc/flood_boot_r.glb":`86vcs`,"models/acc/flood_shaft_l.glb":`NyEMi`,"models/acc/flood_shaft_r.glb":`xygmN`,"models/acc/frost_claymore.glb":`a_cmM`,"models/acc/giant_club.glb":`8GGfw`,"models/acc/hanuman_trident.glb":`RQBbT`,"models/acc/hat_cap.glb":`8tSR2`,"models/acc/hat_cat_ears.glb":`fT3S3`,"models/acc/hat_duck.glb":`YzK4F`,"models/acc/hat_fox_ears.glb":`1c6tv`,"models/acc/hat_head_wrap.glb":`YRxWz`,"models/acc/hat_knight.glb":`p23Gt`,"models/acc/hat_ngob.glb":`jUAA8`,"models/acc/hat_rider.glb":`JHVix`,"models/acc/hat_robot.glb":`9h21c`,"models/acc/hat_shower_cap.glb":`Snicl`,"models/acc/hat_wizard.glb":`v7O_0`,"models/acc/head_armor.glb":`dThEW`,"models/acc/head_ninja.glb":`3Vpqt`,"models/acc/head_racer.glb":`d8ZqF`,"models/acc/ice_cuff_l.glb":`dzm4v`,"models/acc/ice_cuff_r.glb":`_6AhJ`,"models/acc/ice_skate_l.glb":`YaOZT`,"models/acc/ice_skate_r.glb":`XzCgM`,"models/acc/katana_blade.glb":`digjc`,"models/acc/katana_sheath.glb":`8bkn0`,"models/acc/kinnari_boot_l.glb":`waI4J`,"models/acc/kinnari_boot_r.glb":`iO0Mi`,"models/acc/kinnari_shaft_l.glb":`jJkO3`,"models/acc/kinnari_shaft_r.glb":`eyMOR`,"models/acc/lion_paw_l.glb":`bfMoG`,"models/acc/lion_paw_r.glb":`8-7lF`,"models/acc/lion_shaft_l.glb":`ZPAiw`,"models/acc/lion_shaft_r.glb":`gXZUu`,"models/acc/longtail_engine.glb":`1bBFc`,"models/acc/mecha_drill_arm.glb":`6xML1`,"models/acc/mongkol.glb":`7u7DB`,"models/acc/muay_wrap_l.glb":`9H1oh`,"models/acc/muay_wrap_r.glb":`I_MIl`,"models/acc/naga_spirit.glb":`WMR_f`,"models/acc/pageant_cuff_l.glb":`GJwlI`,"models/acc/pageant_cuff_r.glb":`EgOyJ`,"models/acc/pageant_heel_l.glb":`-_YSn`,"models/acc/pageant_heel_r.glb":`-gJYl`,"models/acc/plasma_arm_cannon.glb":`0Vyyl`,"models/acc/pole_transformer.glb":`MBJQr`,"models/acc/prawn_rod.glb":`G8nF4`,"models/acc/rider_box.glb":`zDPj_`,"models/acc/shadow_puppet.glb":`xobLz`,"models/acc/shop_fan.glb":`5bCDC`,"models/acc/shot_balloon.glb":`o11zB`,"models/acc/shot_flip_flop.glb":`xN6oK`,"models/acc/shot_food_box.glb":`3ofXT`,"models/acc/shot_football.glb":`VbiJS`,"models/acc/shot_lantern.glb":`TQMQl`,"models/acc/shot_naga.glb":`I8vB2`,"models/acc/shot_prawn.glb":`gz1kx`,"models/acc/shot_puppet.glb":`moqi1`,"models/acc/shot_rocket.glb":`wdQIo`,"models/acc/shot_scoop.glb":`GqZc2`,"models/acc/shot_takraw_ball.glb":`w1oIH`,"models/acc/shot_umbrella.glb":`3_mD2`,"models/acc/sky_lanterns.glb":`F0lg7`,"models/acc/skytrain_boot_l.glb":`BPPfI`,"models/acc/skytrain_boot_r.glb":`-OZV2`,"models/acc/skytrain_shaft_l.glb":`gsYTC`,"models/acc/skytrain_shaft_r.glb":`wH5xF`,"models/acc/som_tam_pestle.glb":`SmbHS`,"models/acc/spring_cuff_l.glb":`I0YnP`,"models/acc/spring_cuff_r.glb":`Dy4L4`,"models/acc/spring_shoe_l.glb":`CoCFA`,"models/acc/spring_shoe_r.glb":`hD8_t`,"models/acc/street_boombox.glb":`Dnlzd`,"models/acc/takraw_shoe_l.glb":`lS2-k`,"models/acc/takraw_shoe_r.glb":`4OC7s`,"models/acc/takraw_sock_l.glb":`4iJE0`,"models/acc/takraw_sock_r.glb":`GJtMk`,"models/acc/thunder_boot_l.glb":`UIBSo`,"models/acc/thunder_boot_r.glb":`NepNO`,"models/acc/thunder_shin_l.glb":`ogs-6`,"models/acc/thunder_shin_r.glb":`CZVSc`,"models/acc/tiger_cuff_l.glb":`uaSpA`,"models/acc/tiger_cuff_r.glb":`hU7Fh`,"models/acc/tiger_paw_l.glb":`mqljx`,"models/acc/tiger_paw_r.glb":`kDfe3`,"models/acc/titan_glove_l.glb":`DLf5X`,"models/acc/titan_glove_r.glb":`fFW2B`,"models/acc/tuktuk_roller_l.glb":`MPz88`,"models/acc/tuktuk_roller_r.glb":`EaMqL`,"models/acc/vampire_scythe.glb":`7CyRk`,"models/acc/war_glaive.glb":`CdvMz`,"models/acc/wok_and_ladle.glb":`6D4NY`,"models/acc/wooden_clog_l.glb":`QTV0E`,"models/acc/wooden_clog_r.glb":`7CYkh`,"models/body/body_C.glb":`Rb4Me`,"models/body/body_S.glb":`-KzN2`,"models/body/eyes.glb":`2jl6H`,"models/body/eyes/eyes_01.webp":`xluVO`,"models/body/eyes/eyes_02.webp":`jc-ka`,"models/body/eyes/eyes_03.webp":`Zb_3q`,"models/body/eyes/eyes_04.webp":`av6b6`,"models/body/eyes/eyes_05.webp":`8JWhV`,"models/body/eyes/eyes_06.webp":`fzRp-`,"models/body/eyes/eyes_07.webp":`S0D8F`,"models/body/eyes/eyes_08.webp":`BU6Xq`,"models/body/eyes/eyes_09.webp":`c_dY7`,"models/body/eyes/eyes_10.webp":`0Bl2y`,"models/body/eyes/eyes_11.webp":`XKJZx`,"models/body/eyes/eyes_12.webp":`MxAAz`,"models/body/eyes/eyes_13.webp":`esjrZ`,"models/body/eyes_oval.glb":`NLVEo`,"models/body/hair_A.glb":`3Bj1N`,"models/body/hair_B.glb":`EmRrz`,"models/body/hair_C.glb":`xFylA`,"models/body/hair_D.glb":`CZHGd`,"models/body/hair_E.glb":`S7H2v`,"models/body/hair_F.glb":`c3svR`,"models/body/hair_G.glb":`f9Ta4`,"models/body/hair_H.glb":`uUFvo`,"models/body/hair_I.glb":`jgWLc`,"models/body/hair_J.glb":`K2bAP`,"models/body/hair_K.glb":`tWeuO`,"models/body/hair_L.glb":`D7wbq`,"models/body/mouth.glb":`w_YBM`,"models/body/mouths/mouths_expressions.webp":`xcs3h`,"models/body/mouths/mouths_normal.webp":`ILvJO`,"models/body/outfit_mind_esper_C.glb":`grlGW`,"models/body/outfit_mind_esper_S.glb":`sd8cD`,"models/body/outfit_night_spy_C.glb":`gwI44`,"models/body/outfit_night_spy_S.glb":`cDv4P`,"models/body/outfit_ring_champion_C.glb":`E-_aV`,"models/body/outfit_ring_champion_S.glb":`925jh`,"models/body/outfit_shadow_ninja_C.glb":`WVMby`,"models/body/outfit_shadow_ninja_S.glb":`y4Nlc`,"models/body/outfit_siam_hero_C.glb":`kq6U2`,"models/body/outfit_siam_hero_S.glb":`VdKgJ`,"models/body/outfit_soi_brawler_C.glb":`sRNbj`,"models/body/outfit_soi_brawler_S.glb":`8XmDi`,"models/body/outfit_songkran_splash_C.glb":`YIO4C`,"models/body/outfit_songkran_splash_S.glb":`85J1R`,"models/body/outfit_street_chef_C.glb":`uoK7Z`,"models/body/outfit_street_chef_S.glb":`rwugR`,"models/body/outfit_temple_guard_C.glb":`xhWh9`,"models/body/outfit_temple_guard_S.glb":`R4ROS`,"models/body/outfit_win_rider_C.glb":`f4j65`,"models/body/outfit_win_rider_S.glb":`uOj1l`,"models/body/shade/A.webp":`yf_oq`,"models/body/shade/B.webp":`Sg14a`,"models/body/shade/C.webp":`5KnhP`,"models/body/shade/D.webp":`61EIA`,"models/body/shade/E.webp":`ytYV4`,"models/body/shade/F.webp":`BHlZx`,"models/body/shade/G.webp":`vPKG2`,"models/body/shade/H.webp":`M7aYI`,"models/body/shade/I.webp":`hWAQo`,"models/body/shade/J.webp":`WCTEQ`,"models/body/shade/K.webp":`SzVz-`,"models/body/shade/L.webp":`yIDM8`,"models/body/shade/none.webp":`Sg0dD`,"models/hazards/container_0.glb":`biftp`,"models/hazards/container_1.glb":`CNuec`,"models/hazards/container_2.glb":`3tasa`,"models/hazards/cracker.glb":`a1wmb`,"models/hazards/helicopter.glb":`62gLr`,"models/hazards/kite_big.glb":`-lGoC`,"models/hazards/laser_head.glb":`RivCM`,"models/hazards/longtail.glb":`i0rM2`,"models/hazards/rocket.glb":`Ka3YV`,"models/hazards/rotor.glb":`Ln0HV`,"models/hazards/train.glb":`jTpui`,"models/items/baseball_bat.glb":`FA6WG`,"models/items/grilled_meat.glb":`QWnH4`,"models/items/laser_gun.glb":`oBmyY`,"models/items/time_bomb.glb":`8B6Zn`,"models/stages/banthat_thong.glb":`rzJ18`,"models/stages/centralworld.glb":`ww2_W`,"models/stages/floating_market.glb":`RcweN`,"models/stages/khlong_toei_port.glb":`lXCAV`,"models/stages/kite_field.glb":`yuhDt`,"models/stages/shophouse_roof.glb":`ohHxs`,"models/stages/skytrain_platform.glb":`r4QCI`,"models/stages/temple_fair.glb":`Ipuu9`,"models/stages/yaowarat.glb":`ZAfu_`,"ui/acc/angel_wings.webp":`pWkr0`,"ui/acc/arcane_staff.webp":`0tnn5`,"ui/acc/balloon_bunch.webp":`ThQAW`,"ui/acc/bang_fai_rack.webp":`l1Ovr`,"ui/acc/betta_tail.webp":`ss6IQ`,"ui/acc/bo_sang_umbrella.webp":`pByhU`,"ui/acc/chula_kite.webp":`AwmD2`,"ui/acc/coconut_broom.webp":`wZo9J`,"ui/acc/coconut_ice_cream.webp":`VjQsz`,"ui/acc/cyber_hoverboard.webp":`VN8z8`,"ui/acc/electric_phin.webp":`qCkLg`,"ui/acc/elephant_stompers.webp":`nS7N1`,"ui/acc/flame_bracers.webp":`dQzN1`,"ui/acc/flood_boots.webp":`9vYcq`,"ui/acc/frost_claymore.webp":`Ml2b5`,"ui/acc/futsal_cleats.webp":`FHN4T`,"ui/acc/giant_club.webp":`Vs8iE`,"ui/acc/hanuman_trident.webp":`4ljje`,"ui/acc/ice_skates.webp":`bORX0`,"ui/acc/kinnari_steps.webp":`XKIZ0`,"ui/acc/lion_dance_paws.webp":`NrLHS`,"ui/acc/longtail_engine.webp":`PYQG2`,"ui/acc/mecha_drill_arm.webp":`HIMsD`,"ui/acc/muay_thai_flame.webp":`AtPMB`,"ui/acc/naga_spirit.webp":`3Sfn9`,"ui/acc/pageant_heels.webp":`yXUCw`,"ui/acc/phantom_katana.webp":`HIUIj`,"ui/acc/plasma_arm_cannon.webp":`peNBJ`,"ui/acc/pole_transformer.webp":`rA_GX`,"ui/acc/prawn_rod.webp":`f2h1K`,"ui/acc/rider_box.webp":`SdH8K`,"ui/acc/rubber_springs.webp":`ib-r4`,"ui/acc/shadow_puppet.webp":`U2JXy`,"ui/acc/shop_fan.webp":`6HIzt`,"ui/acc/sky_lanterns.webp":`54l5Z`,"ui/acc/skytrain_boots.webp":`yttFZ`,"ui/acc/soi_flip_flops.webp":`vSvWn`,"ui/acc/som_tam_pestle.webp":`XUkuo`,"ui/acc/street_boombox.webp":`OoCnm`,"ui/acc/takraw_kicks.webp":`4OmeZ`,"ui/acc/thunder_greaves.webp":`nOQ_P`,"ui/acc/titan_gauntlets.webp":`9HY4_`,"ui/acc/tuktuk_rollers.webp":`bJM0X`,"ui/acc/vampire_scythe.webp":`Xv_xI`,"ui/acc/war_glaive.webp":`HIQZf`,"ui/acc/were_tiger_claws.webp":`JhQl0`,"ui/acc/wok_and_ladle.webp":`Dt5xD`,"ui/acc/wooden_clogs.webp":`fV6xE`,"ui/avatars/armor_f.webp":`lISP9`,"ui/avatars/armor_m.webp":`ABRXJ`,"ui/avatars/esper_f.webp":`rrF6c`,"ui/avatars/esper_m.webp":`r6kop`,"ui/avatars/fighter_f.webp":`gtX7X`,"ui/avatars/fighter_m.webp":`iocpR`,"ui/avatars/lines/armor.png":`Ymchy`,"ui/avatars/lines/blank.png":`BryyN`,"ui/avatars/lines/esper.png":`FX_Zd`,"ui/avatars/lines/fighter.png":`0J82C`,"ui/avatars/lines/ninja.png":`RmhxP`,"ui/avatars/lines/spy.png":`RsAHO`,"ui/avatars/ninja_f.webp":`w_yGj`,"ui/avatars/ninja_m.webp":`HDBie`,"ui/avatars/spy_f.webp":`Gb07p`,"ui/avatars/spy_m.webp":`5XrdP`,"ui/icons/defense_card.webp":`Bsvar`,"ui/icons/enhancement_core.webp":`8vak1`,"ui/icons/fire_rune.webp":`MfmJs`,"ui/icons/ice_rune.webp":`ZPKmD`,"ui/icons/lightning_rune.webp":`5ewFQ`,"ui/icons/speed_card.webp":`JRbi_`,"ui/icons/strength_card.webp":`ULGdx`,"ui/icons/tech_card.webp":`o2rCq`,"ui/lobby_street.jpg":`48A_k`,"ui/logo.webp":`f6wzu`,"ui/menu/dress.webp":`NzyuE`,"ui/menu/missions.webp":`XPA5q`,"ui/menu/shop.webp":`Jh0O7`,"ui/menu/upgrade.webp":`twaDX`,"ui/outfits/mind_esper.webp":`K3jGq`,"ui/outfits/night_spy.webp":`lgtBC`,"ui/outfits/none.webp":`Bb48y`,"ui/outfits/ring_champion.webp":`m3QR1`,"ui/outfits/shadow_ninja.webp":`kVG5z`,"ui/outfits/siam_hero.webp":`20Z72`,"ui/outfits/soi_brawler.webp":`mG9JJ`,"ui/outfits/songkran_splash.webp":`PKo3J`,"ui/outfits/street_chef.webp":`IHL2Q`,"ui/outfits/temple_guard.webp":`4zpQZ`,"ui/outfits/win_rider.webp":`iXS--`,"ui/portraits/android.webp":`Mb2XE`,"ui/portraits/armor.webp":`LL3By`,"ui/portraits/esper.webp":`-mG6X`,"ui/portraits/fighter.webp":`HSFWH`,"ui/portraits/fighter_girl.webp":`o2nhi`,"ui/portraits/mage.webp":`2ZTLz`,"ui/portraits/ninja.webp":`U2T9A`,"ui/portraits/spy.webp":`boTM6`,"ui/sky_day.jpg":`z1ZWq`,"ui/sky_fair.jpg":`rT36W`,"ui/sky_gold.jpg":`A4Wip`,"ui/sky_morning.jpg":`ywwWl`,"ui/sky_night.jpg":`SpeBG`,"ui/sky_sunset.jpg":`Oon0f`,"ui/sky_twilight.jpg":`8Bste`,"ui/stages/banthat_thong.jpg":`vmexN`,"ui/stages/centralworld.jpg":`E1r23`,"ui/stages/floating_market.jpg":`LeYI3`,"ui/stages/khlong_toei_port.jpg":`ym3ih`,"ui/stages/kite_field.jpg":`NL8dN`,"ui/stages/shophouse_roof.jpg":`-Ych8`,"ui/stages/skytrain_platform.jpg":`XYo-E`,"ui/stages/small/banthat_thong.webp":`TxH3W`,"ui/stages/small/centralworld.webp":`rEtze`,"ui/stages/small/floating_market.webp":`LVu6Z`,"ui/stages/small/khlong_toei_port.webp":`t8rGk`,"ui/stages/small/kite_field.webp":`wz9h_`,"ui/stages/small/shophouse_roof.webp":`RsIeC`,"ui/stages/small/skytrain_platform.webp":`P1nIF`,"ui/stages/small/temple_fair.webp":`YdPlq`,"ui/stages/small/yaowarat.webp":`XyWpN`,"ui/stages/temple_fair.jpg":`5nkav`,"ui/stages/yaowarat.jpg":`cDSPf`,"ui/street_soft.jpg":`y14rD`,"ui/styles/armor.webp":`9U3gg`,"ui/styles/esper.webp":`TzgWE`,"ui/styles/fighter.webp":`NfR6i`,"ui/styles/ninja.webp":`3JxLP`,"ui/styles/spy.webp":`oa1qI`,"ui/tiers/1.webp":`IajLq`,"ui/tiers/2.webp":`sTMQy`,"ui/tiers/3.webp":`yna_e`,"ui/tiers/4.webp":`p5xGQ`,"ui/tiers/5.webp":`1otwb`,"vfx/LICENSE-slashfx.txt":`GnWIu`,"vfx/arcane_falling.webp":`Ad8vw`,"vfx/arcane_rising.webp":`Z7jK1`,"vfx/arcane_spin.webp":`jML_-`,"vfx/arcane_sweep.webp":`eYoaq`,"vfx/blood_falling.webp":`aOJvX`,"vfx/blood_rising.webp":`qQ1jo`,"vfx/blood_spin.webp":`t9qUE`,"vfx/blood_sweep.webp":`7EgHY`,"vfx/burst_arcane.webp":`gPxjl`,"vfx/burst_blood.webp":`U34yk`,"vfx/burst_fire.webp":`OccsW`,"vfx/burst_holy.webp":`JRJRm`,"vfx/cracks.webp":`oGOJj`,"vfx/fire_falling.webp":`ePaIg`,"vfx/fire_rising.webp":`BZKvX`,"vfx/fire_spin.webp":`ixZAf`,"vfx/fire_sweep.webp":`wUH1I`,"vfx/holy_falling.webp":`CUShh`,"vfx/holy_rising.webp":`40_q-`,"vfx/holy_spin.webp":`9x4d6`,"vfx/holy_sweep.webp":`C_jBK`,"vfx/ice_falling.webp":`ohDvc`,"vfx/ice_rising.webp":`4cauY`,"vfx/ice_spin.webp":`A5iu5`,"vfx/ice_sweep.webp":`TGNSu`,"vfx/impact_arcane.webp":`KmX1Y`,"vfx/impact_blood.webp":`QB3nq`,"vfx/impact_fire.webp":`di7-x`,"vfx/impact_holy.webp":`yJq_F`,"vfx/impact_ice.webp":`Kofz8`,"vfx/impact_lightning.webp":`rnxGW`,"vfx/impact_physical.webp":`SlwIM`,"vfx/impact_sonic.webp":`OP405`,"vfx/lightning_falling.webp":`lvRKy`,"vfx/lightning_rising.webp":`gvEst`,"vfx/lightning_spin.webp":`7CyZq`,"vfx/lightning_sweep.webp":`lmCWE`,"vfx/manifest.json":`aA-Ok`,"vfx/physical_falling.webp":`pCMom`,"vfx/physical_rising.webp":`TfoAG`,"vfx/physical_spin.webp":`GvG_D`,"vfx/physical_sweep.webp":`6llmR`,"vfx/sonic_falling.webp":`PcO7P`,"vfx/sonic_rising.webp":`lMpkT`,"vfx/sonic_spin.webp":`Mvvaf`,"vfx/sonic_sweep.webp":`e_trG`};function lC(e,t=cC){if(/^(data|blob):/.test(e))return e;let n=String(e).replace(/^\/+/,``),r=t[n];return`./`+n+(r?`?v=${r}`:``)}var uC=`modulepreload`,dC={},fC={},pC=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},mC=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return pC(dC,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?fC[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:uC,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete fC[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(fC[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},hC=(e,t,n)=>mC(e,t,n).then(e=>e?.()),gC=2048,_C=1024,vC=()=>S7()?.5:.75,yC=24,bC=24,xC=12,SC={warm:0xffb673,cool:0xa4c4ff,pink:0xff86c4,cyan:8251647},CC={styles:{fighter:{name:`Fighter`,stats:{STR:6,TEC:4,SPD:5,JMP:5,DEF:5},price:0,defaultSkin:`preset:fighter`,idleAnim:`idle_fighter`}},accessories:{},items:{},shop:{materials:{},enhancement:[],runes:{},cards:{}}},wC=class{constructor(){this.data=null,this.gltfLoader=new _y().setMeshoptDecoder(oC),this.models=new Map,this.sheets=new Map,this.pictures=new Map,this.own=null,this.ownParsed=new Map,this.ownPlaced=new Map,this.toonCache=new Map,this.rendererPool=new Map}async loadData(){if(this.data)return this.data;let e=async(e,t)=>{try{let e=await fetch(lC(`data/${t}`));return JSON.parse(await e.text())}catch(n){return console.warn(`[data] ${t} is missing or not valid JSON, using a stub (${n.message.slice(0,80)})`),structuredClone(CC[e])}},[t,n,r,i]=await Promise.all([e(`styles`,`styles.json`),e(`accessories`,`accessories.json`),e(`items`,`items.json`),e(`shop`,`shop_runes.json`)]);return this.data={styles:t,accessories:n,items:r,shop:i}}loadGLB(e){let t=this.models.get(e);return t?this.models.delete(e):t=(async()=>{let t=await fetch(lC(e)),n=await t.arrayBuffer();if(!t.ok||n.byteLength<20||new DataView(n).getUint32(0,!0)!==0x46546c67)throw Error(`not found`);let r=await this.gltfLoader.parseAsync(n,``);return e.startsWith(`models/acc/`)&&function(e){let t=new Map;e.traverse(e=>{if(e.parent&&sC(e)){let n=`${e.parent.uuid} ${e.material.side}`;t.has(n)?t.get(n).push(e):t.set(n,[e])}});for(let e of t.values()){if(e.length<2)continue;let t=e.reduce((e,t)=>e+t.geometry.attributes.position.count,0),n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=[],s=0;for(let{geometry:t,material:c}of e){let{position:e,normal:l,color:u}=t.attributes,d=c.emissive?.getHex()?c.emissive:c.color,f=hn.clamp(c.emissiveIntensity??1,1,3);for(let t=0;t<e.count;t++){let o=(s+t)*3,p=(e,n)=>(u&&c.vertexColors?u[e](t):1)*n;n.set([e.getX(t),e.getY(t),e.getZ(t)],o),r.set([l.getX(t),l.getY(t),l.getZ(t)],o),i.set([p(`getX`,c.color.r),p(`getY`,c.color.g),p(`getZ`,c.color.b)],o),a.set([d.r*f,d.g*f,d.b*f],o)}if(t.index)for(let e=0;e<t.index.count;e++)o.push(s+t.index.getX(e));else for(let t=0;t<e.count;t++)o.push(s+t);s+=e.count}let c=new bo;for(let[e,t]of Object.entries({position:n,normal:r,color:i,emit:a}))c.setAttribute(e,new no(t,3));c.setIndex(o);let[l,...u]=e,d=l.material.clone();d.name=`Emis_Merged`,d.color.set(0xffffff),d.emissive.set(0xffffff),d.emissiveIntensity=1,d.vertexColors=!0,d.userData.emit=!0,l.geometry=c,l.material=d;for(let e of u)e.removeFromParent()}return e}(r.scene),r})().catch(t=>(console.warn(`[model] ${e}: ${t.message}; using a placeholder`),this.models.delete(e),null)),this.models.set(e,t),t}async#e(e){await(await fetch(lC(e))).arrayBuffer()}freeSheets(){if(s7())for(let[e,t]of this.sheets)this.sheets.delete(e),t.then(e=>{e?.dispose(),e?.image?.close?.()})}async loadModel(e){if(S6(e))return this.#t(e);let t=await this.loadGLB(`models/${e}.glb`);if(!t){let t=new pi,n=new gc(new bu(.08,.08,.4),new df({color:0xb8c4d0}));return n.position.z=.15,t.add(n),t.name=e,this.toonify(t)}let n=hy(t.scene);return n.name=e,this.toonify(n)}loadPicture(e){let t=this.pictures.get(e);return t||this.pictures.set(e,t=this.#o(lC(e)).then(t=>(t||this.pictures.delete(e),t))),t}loadShade(e){return this.loadPicture(e).then(e=>(e&&e.format!==1028&&(e.format=ee,e.colorSpace=``,e.needsUpdate=!0),e))}modelKey(e){return S6(e)?`${e}@${this.own?.find(e)?.rev??0}`:e}async#t(e){await this.own?.ready;let t=this.own?.find(e);if(!t)return null;let n=this.ownPlaced.get(e);n?.rev!==t.rev&&(this.ownPlaced.set(e,n={rev:t.rev,object:this.#n(e,t.data).then(e=>this.#r(e,t))}),n.object.catch(()=>{}));try{let{object:t,own:r}=await n.object,i=t.clone(!0);return i.name=e,i.userData.own=r,this.toonify(i)}catch(t){return console.warn(`[model] ${e}: ${t.message}`),null}}#n(e,t){let n=e&&this.ownParsed.get(e);return n||(n=this.gltfLoader.parseAsync(t.slice(0),``).then(({scene:e})=>{let t=[];return e.updateMatrixWorld(!0),e.traverse(e=>{if(!e.isMesh)return;let n=e.material;n.userData={},n.transparent=!1,n.opacity=1,n.name=/^Emis_/.test(n.name)?`Emis_Own`:`Own`;let r=ew(e.geometry).applyMatrix4(e.matrixWorld);r.attributes.normal||r.computeVertexNormals(),t.push(new gc(r,n))}),t}),e&&this.ownParsed.set(e,n)),n}#r(e,{place:t,hair:n,kind:r}){let i=new q().compose(new W(...t.pos),new gn().setFromEuler(new br(...t.rot.map(e=>e*Math.PI/180))),new W().setScalar(t.scale)).multiply(new q().makeTranslation(...t.pivot.map(e=>-e))),a=new pi;for(let t of e)a.add(new gc(ew(t.geometry).applyMatrix4(i),t.material));return{object:a,own:r===`hat`?{hair:n}:{}}}async measureModel(e){let t=new ua;for(let n of await this.#n(null,e))n.geometry.computeBoundingBox(),t.union(n.geometry.boundingBox);return{min:t.min.toArray(),max:t.max.toArray()}}async lengthOf(e){let t=await this.loadGLB(`models/${e}.glb`);return t?Math.max(...new ua().setFromObject(t.scene).getSize(new W).toArray()):1.2}freeStages(e=null){for(let[t,n]of this.models)t.startsWith(`models/stages/`)&&t!==e&&(this.models.delete(t),n.then(e=>e?.scene.traverse(e=>{if(e.isMesh){e.geometry.dispose();for(let t of[e.material].flat()){let e=this.toonCache.get(`${t.uuid}s`);this.toonCache.delete(`${t.uuid}s`);for(let n of[e,t])if(n){for(let e of Object.values(n))e?.isTexture&&(e.dispose(),e.image?.close?.());n.dispose()}}}})))}trim(e=yC){let t=[...this.models.keys()].filter(e=>!/stages\/|body\/(body|eyes|eyes_oval|mouth)/.test(e));for(let n of t.slice(0,Math.max(0,t.length-e))){let e=this.models.get(n);this.models.delete(n),e.then(e=>e?.scene.traverse(e=>{if(e.isMesh){e.geometry.dispose(),l3(e.geometry);for(let t of[e.material].flat()){this.toonCache.get(t.uuid)?.dispose(),this.toonCache.delete(t.uuid);for(let e of Object.values(t))e?.isTexture&&e.dispose();t.dispose()}}}))}for(let e of[...this.sheets.keys()].slice(0,Math.max(0,this.sheets.size-bC))){let t=this.sheets.get(e);this.sheets.delete(e),t.then(e=>e?.dispose())}for(let[e,t]of this.models)/body\/body/.test(e)&&t.then(e=>e?.scene.traverse(e=>{let t=e.geometry?.userData.covered;if(t)for(let e of[...t.keys()].slice(0,Math.max(0,t.size-xC)))t.get(e).dispose(),t.delete(e)}))}async#i(e){let t=new Set,n=e=>S7()&&!/floor/i.test(e.name)?_C:gC;e.traverse(e=>{if(e.isMesh)for(let r of[e.material].flat())for(let e of Object.values(r))e?.isTexture&&Math.max(e.image?.width??0,e.image?.height??0)>n(e)&&t.add(e)}),await Promise.all([...t].map(async e=>{let t=e.image,r=n(e)/Math.max(t.width,t.height);try{e.image=await createImageBitmap(t,{resizeWidth:Math.round(t.width*r),resizeHeight:Math.round(t.height*r),resizeQuality:`high`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}),e.needsUpdate=!0,t.close?.()}catch{}}))}async loadStage(e){let t=`models/stages/${e}.glb`;this.freeStages(t);let n=await this.loadGLB(t);n&&s7()&&await(n.fitted??=this.#i(n.scene));let r=n?n.scene.clone(!0):function(e){let t=new pi,n=new df({color:{yaowarat:4869208,banthat_thong:5328208,centralworld:8225940,floating_market:9068348,temple_fair:8014388,khlong_toei_port:5932418,skytrain_platform:0xa8967c,kite_field:0x9a7a48,shophouse_roof:0x9a6450}[e]??5593186}),r=new df({color:0x9aa0ab}),i=new df({color:0xe0a93a}),a=(e,n,r,i,a,o,s)=>{let c=new gc(new bu(e,n,r),s);c.position.set(i,a,o),t.add(c)};a(18,1.2,14,0,-.6,0,n),a(19.2,1,.6,0,-.55,7.3,r),a(19.2,1,.6,0,-.55,-7.3,r),a(.6,1,14,9.3,-.55,0,r),a(.6,1,14,-9.3,-.55,0,r);for(let e of[-1,1])for(let t=0;t<6;t++)a(3,.02,.7,6*e,.005,-5+t*2,i);return t}(e),i={id:e,root:r,spawns:[],itemSpawns:[],lights:[],steam:[],placeholder:!n};r.updateMatrixWorld(!0),r.traverse(e=>{let t=()=>e.getWorldPosition(new W),n;(n=/^Spawn_?(\d+)/.exec(e.name))?i.spawns[n[1]-1]=t():(n=/^ItemSpawn_?(\d+)/.exec(e.name))?i.itemSpawns[n[1]-1]=t():/^Steam_/.test(e.name)?i.steam.push(t()):(n=/^Light_([a-z]+)/.exec(e.name))&&i.lights.push({kind:n[1],color:SC[n[1]]??0xffc080,position:t()})}),i.spawns=i.spawns.filter(Boolean),i.itemSpawns=i.itemSpawns.filter(Boolean);let a=[[-5,3],[5,3],[-5,-3],[5,-3]];for(let e=i.spawns.length;e<4;e++)i.spawns[e]=new W(a[e][0],0,a[e][1]);for(let e of i.spawns)e.y=0;if(!i.itemSpawns.length)for(let[e,t]of[[0,0],[-3,-4],[3,4],[-7,0],[7,0],[0,-5]])i.itemSpawns.push(new W(e,0,t));return this.toonify(r,{outline:!0,outlineScale:.75,stage:!0}),i}async createCharacter(e={}){this.data||await this.loadData();let t=await this.loadGLB(`models/body/body_C.glb`),n=new u9(this,t);return await n.setLoadout(e),n}toonify(e,{outline:t=!0,outlineScale:n=1,stage:r=!1}={}){let i=[];e.traverse(e=>{e.isMesh&&!e.userData.isOutline&&!e.userData.toon&&i.push(e)});for(let e of i){e.userData.toon=!0;let i=Array.isArray(e.material)?e.material:[e.material];r||e.isSkinnedMesh||i.every(e=>e.map||/^Emis_/i.test(e.name))||(e.geometry=c3(e.geometry));let a=i.map(e=>this.#a(e,r));e.material=Array.isArray(e.material)?a:a[0];let o=a.every(e=>e.userData.glow),s=a.some(e=>e.transparent||e.alphaTest>0);!o&&!s?e6(e):e.castShadow=!1,e.receiveShadow=!o,t&&!o&&!s&&o6(e,n)}return e}#a(e,t){if(e.userData.isToonFx)return e;let n=e.uuid+(t?`s`:``),r=this.toonCache.get(n);return r||(r=x3(e,t?{rim:0}:{rim:.35,paint:!e.map&&!!e.vertexColors}),this.toonCache.set(n,r)),r}vfxManifest(){return this._manifest??=fetch(lC(`vfx/manifest.json`)).then(e=>e.ok?e.json():Promise.reject(Error(e.status))).catch(()=>(this._manifest=null,{}))}loadSheet(e){let t=this.sheets.get(e);return t?this.sheets.delete(e):t=this.vfxManifest().then(async t=>{if(!t[e])return null;let n=lC(`vfx/`+t[e].file),r=s7()&&/Android/i.test(navigator.userAgent)&&t[e].px&&await TC(n,...t[e].px.map(e=>Math.round(e*vC()))).catch(()=>null),i=r?new ar(r):await new xp().loadAsync(n);if(r)i.flipY=!1,i.needsUpdate=!0;else if(s7())try{i.image=await EC(i.image,vC()),i.flipY=!1}catch{}return i.colorSpace=``,i.generateMipmaps=!1,i.minFilter=s,i}).catch(()=>(console.warn(`vfx sheet missing:`,e),null)).then(t=>(t||this.sheets.delete(e),t)),this.sheets.set(e,t),t}async renderPortrait(e,t){return(await mC(async()=>{let{renderPortrait:e}=await import(`./portrait-BGSgWTrI.js`);return{renderPortrait:e}},[],import.meta.url)).renderPortrait(this,e,t)}async preloadMatch({stage:e=null,items:t=!0,hazards:n=!1,loadouts:r=[],ahead:i=!1}={}){this.data||await this.loadData();let{models:a,pictures:o,shades:s,own:c}=function(e,t){let n=new Set,r=new Set,i=new Set,a=new Set;for(let o of t){let t=e9(o),s=C4(t).flatMap(t=>e.accessories?.[t]?.attach??[]),c=w6(t),l=c?.model,u=hb(v6(t.skinId,t.skinBase).id,t.wear),d=gb(u);for(let r of[...d.models,...C4(t).flatMap(t=>v4(e.accessories?.[t]))])n.add(r);for(let e of d.pictures)r.add(e);i.add(vb(c?.hair===`hide`?ab:u.hair));for(let e of[l,t.weaponLook])S6(e)&&a.add(e);for(let e of[...s.map(e=>e.model),l])e&&!S6(e)&&n.add(aC(e))}return{models:[...n].sort(),pictures:[...r].sort(),shades:[...i].sort(),own:[...a].sort()}}(this.data,r),l=i&&s7(),u=t?Object.entries(this.data.items??{}).filter(([e])=>!e.startsWith(`_`)).map(([e,t])=>t.model??`items/${e}`):[];await Promise.allSettled([e&&(i?this.#e(`models/stages/${e}.glb`):this.loadGLB(`models/stages/${e}.glb`)),this.loadGLB(`models/body/body_C.glb`),...a.map(e=>this.loadGLB(`models/${e}.glb`)),...[...u,...n?rC(e):[]].map(e=>l?this.#e(`models/${e}.glb`):this.loadGLB(`models/${e}.glb`)),...o.map(e=>this.loadPicture(e)),...s.map(e=>this.loadShade(e)),...c.map(e=>this.loadModel(e)),...l?[this.vfxManifest().then(e=>Promise.allSettled(iC(this.data,r,{items:t,hazards:n}).map(t=>e[t]&&this.#e(`vfx/${e[t].file}`))))]:iC(this.data,r,{items:t,hazards:n}).map(e=>this.loadSheet(e))])}async loadSkin(e){return e&&!e.startsWith(`preset:`)?this.#o(e):null}async#o(e){try{let t=await new xp().loadAsync(e);return t.flipY=!1,t.colorSpace=ht,t.anisotropy=4,t}catch{return console.warn(`[skin] could not load ${e.slice(0,60)}`),null}}acquireRenderer(e=`preview`){let t=this.rendererPool.get(e)?.pop();if(t)return t;let n=new py({antialias:e===`preview`||c7(),alpha:e===`preview`,powerPreference:e===`arena`?`high-performance`:`default`});return n.outputColorSpace=ht,n.debug.checkShaderErrors=!1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.userDataKind=e,n}releaseRenderer(e){if(!e)return;if(e.userDataKind===`preview`)for(let t of e.info.programs)t.kept||(t.kept=!0,t.usedTimes++);e.domElement.remove(),e.renderLists.dispose(),e.setRenderTarget(null),e.setSize(1,1,!1);let t=e.userDataKind??`preview`;this.rendererPool.has(t)||this.rendererPool.set(t,[]),this.rendererPool.get(t).push(e)}};async function TC(e,t,n){return createImageBitmap(await(await fetch(e)).blob(),{resizeWidth:t,resizeHeight:n,resizeQuality:`high`,imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}function EC(e,t){let n=document.createElement(`canvas`),r=n.getContext(`2d`);return n.width=Math.round(e.width*t),n.height=Math.round(e.height*t),r.imageSmoothingQuality=`high`,r.setTransform(1,0,0,-1,0,n.height),r.drawImage(e,0,0,n.width,n.height),createImageBitmap(n,{premultiplyAlpha:`none`}).finally(()=>{n.width=n.height=0})}function ew(e){let t=new bo;e.index&&t.setIndex(e.index.clone());for(let n of[`position`,`normal`,`uv`,`color`]){let r=e.attributes[n];if(!r)continue;let i=new Float32Array(r.count*r.itemSize);for(let e=0;e<r.count;e++)for(let t=0;t<r.itemSize;t++)i[e*r.itemSize+t]=r.getComponent(e,t);t.setAttribute(n,new no(i,r.itemSize))}return t}var tw=class{#e=new Map;on(e,t){let n=this.#e.get(e);return n||this.#e.set(e,n=new Set),n.add(t),()=>this.off(e,t)}once(e,t){let n=this.on(e,e=>{n(),t(e)});return n}off(e,t){this.#e.get(e)?.delete(t)}emit(e,t){let n=this.#e.get(e);if(n)for(let r of[...n])try{r(t)}catch(t){console.error(`[event ${e}]`,t)}}clear(){this.#e.clear()}},nw={swing:.36,swing_heavy:.46,hit:2.11,hit_heavy:1.71,block:1.27,counter:1.22,jump:.63,dash:.36,pickup:.24,throw:.49,explode:1.69,laser:1,magic:.55,fire:.47,ice:.48,lightning:.88,land:1.58,eat:.42,ko:1.18,ringout:.44,enhance_success:.41,enhance_fail:.48,boat:.4,wave:.61,whistle:.36,siren:.37,chop:.49,cracker:.84,thud:1.2,clang:.79,charge:.32,train:.54,swoop:.57,fight:.77,guard_break:1.43,cheer:.81,buy:.52,level_up:.37},rw={lobby:{gain:.33,loop:86.425396},fight_china:{gain:.38,loop:67.992229},fight_city:{gain:.37,loop:65.337625},fight_fair:{gain:.36,loop:60.614833},fight_port:{gain:.37,loop:65.924437},fight_river:{gain:.34,loop:61.427833},fight_street:{gain:.33,loop:54.464542},fight_rail:{gain:.36,loop:59.6585},fight_kite:{gain:.33,loop:66.85275},fight_roof:{gain:.4,loop:66.099688},win:{gain:.67},lose:{gain:.49}},iw={w_angel:.95,w_angel_b:.4,w_angel_s:.78,w_board:.94,w_board_b:.33,w_board_s:.91,w_boombox:.32,w_boombox_b:.58,w_boombox_s:.5,w_drill:.81,w_drill_b:1.14,w_drill_s:1.09,w_ele:.35,w_ele_b:.68,w_ele_s:1.04,w_flame:.72,w_flame_b:.58,w_flame_s:.65,w_flip:1.45,w_flip_b:1.04,w_flip_s:2.02,w_flood:.42,w_flood_b:.89,w_flood_s:.95,w_frost:.57,w_frost_b:1.39,w_frost_s:.87,w_katana:.83,w_katana_b:.81,w_katana_l:.61,w_katana_s:1.13,w_kin:.37,w_kin_b:.89,w_kin_s:.74,w_kite:.88,w_kite_b:.55,w_kite_s:.7,w_lantern:.57,w_lantern_s:1.26,w_muay:.51,w_muay_s:.73,w_naga:.54,w_naga_b:.73,w_naga_s:.75,w_pestle:1.19,w_pestle_b:1.5,w_pestle_s:2.21,w_plasma:.39,w_plasma_b:.47,w_plasma_s:.86,w_rider:.58,w_rider_b:.76,w_rider_s:.93,w_rider_t:1.03,w_scythe:.97,w_scythe_b:.44,w_scythe_s:.7,w_staff:.83,w_staff_b:.52,w_staff_s:.67,w_takraw:.6,w_takraw_s:.65,w_thunder:.41,w_thunder_b:.58,w_thunder_s:.95,w_titan:.48,w_titan_s:.56,w_tuk:.93,w_tuk_b:.74,w_tuk_s:1.1},aw={yaowarat:{gain:.2,loop:13.575329},banthat_thong:{gain:.18,loop:13.575329},centralworld:{gain:.2,loop:13.575329},floating_market:{gain:.42,loop:13.575329},temple_fair:{gain:.14,loop:13.575329},khlong_toei_port:{gain:.16,loop:13.575329},skytrain_platform:{gain:.25,loop:13.575329},kite_field:{gain:.17,loop:13.575329},shophouse_roof:{gain:.2,loop:13.575329}},ow=`soismash.muted`,sw={swing:[{n:[`bandpass`,900,2600,1.2],d:.13,g:.35}],swing_heavy:[{n:[`bandpass`,420,1500,1],d:.24,g:.5},{o:[`sine`,150,70],d:.2,g:.2}],hit:[{n:[`lowpass`,3200,500,.7],d:.09,g:.7},{o:[`square`,230,80],d:.09,g:.28}],hit_heavy:[{n:[`lowpass`,2400,180,.7],d:.22,g:.9},{o:[`sine`,170,38],d:.3,g:.9},{o:[`square`,300,60],d:.1,g:.22}],block:[{o:[`triangle`,900,620],d:.11,g:.35},{n:[`bandpass`,2600,1800,3],d:.07,g:.4}],counter:[{o:[`triangle`,1250,1900],d:.28,g:.35},{o:[`sine`,2500,3800],d:.35,g:.16},{n:[`highpass`,4e3,6e3,1],d:.12,g:.3}],jump:[{o:[`sine`,260,560],d:.14,g:.28}],dash:[{n:[`bandpass`,500,1900,.8],d:.2,g:.3}],pickup:[{o:[`triangle`,620,640],d:.07,g:.3},{o:[`triangle`,930,940],t:.07,d:.11,g:.3}],throw:[{n:[`bandpass`,700,2100,1],d:.18,g:.35},{o:[`sine`,420,760],d:.15,g:.14}],explode:[{n:[`lowpass`,1600,60,.6],d:.8,g:1.2},{o:[`sine`,110,26],d:.65,g:1},{n:[`highpass`,2500,900,.7],d:.12,g:.4}],laser:[{o:[`sawtooth`,1900,260],d:.17,g:.22},{o:[`square`,2500,420],d:.12,g:.09}],magic:[{o:[`sine`,620,1240],d:.24,g:.25},{o:[`triangle`,930,1860],t:.04,d:.24,g:.14}],fire:[{n:[`lowpass`,900,260,.9],d:.45,g:.75},{n:[`bandpass`,1900,700,.8],d:.25,g:.28}],ice:[{o:[`triangle`,2100,2700],d:.18,g:.18},{o:[`sine`,3200,2500],t:.05,d:.26,g:.15},{n:[`highpass`,5200,7500,1],d:.2,g:.18}],lightning:[{n:[`highpass`,1900,5200,.8],d:.16,g:.65},{o:[`sawtooth`,1500,90],d:.18,g:.25},{n:[`highpass`,2600,2600,1],t:.09,d:.09,g:.4}],land:[{n:[`lowpass`,700,160,.7],d:.1,g:.5},{o:[`sine`,120,55],d:.1,g:.3}],eat:[0,.14,.28].map(e=>({n:[`bandpass`,1300,700,1.5],t:e,d:.07,g:.55})),ko:[{o:[`sawtooth`,420,60],d:.6,g:.28},{n:[`lowpass`,2e3,100,.7],d:.5,g:.8},{o:[`sine`,130,34],d:.6,g:.9}],ringout:[{o:[`sine`,1100,160],d:.75,g:.3},{n:[`lowpass`,900,200,.7],t:.6,d:.35,g:.6}],ui_click:[{o:[`triangle`,720,560],d:.05,g:.2}],ui_confirm:[{o:[`triangle`,660,660],d:.07,g:.22},{o:[`triangle`,990,990],t:.07,d:.13,g:.22}],ui_error:[{o:[`square`,220,200],d:.1,g:.12},{o:[`square`,165,150],t:.11,d:.15,g:.12}],enhance_success:[523,659,784,1047].map((e,t)=>({o:[`triangle`,e,e],t:t*.08,d:.3,g:.24})),enhance_fail:[392,330,262].map((e,t)=>({o:[`sawtooth`,e,e*.94],t:t*.13,d:.22,g:.11})),boat:[{o:[`sawtooth`,62,118],d:2.6,g:.3},{n:[`bandpass`,420,900,1.4],d:2.6,g:.3}],wave:[{n:[`lowpass`,500,2200,.6],d:1.3,g:.7},{n:[`highpass`,1800,900,.6],t:.5,d:2,g:.45}],whistle:[{o:[`sine`,2300,780],d:.75,g:.2},{n:[`bandpass`,2600,1e3,6],d:.75,g:.18}],siren:[0,.5,1].map(e=>({o:[`square`,640,900],t:e,d:.42,g:.13})),chop:[{n:[`lowpass`,420,130,1.2],d:.11,g:.9},{o:[`sine`,96,52],d:.1,g:.4}],cracker:[{n:[`highpass`,900,500,.7],d:.13,g:.9},{n:[`lowpass`,1500,120,.7],d:.26,g:.9}],fuse:[{n:[`highpass`,5200,6800,.8],d:1,g:.3}],thud:[{n:[`lowpass`,900,60,.7],d:.5,g:1.1},{o:[`sine`,92,30],d:.5,g:1},{o:[`triangle`,340,190],d:.55,g:.2}],clang:[{o:[`triangle`,520,470],d:.32,g:.35},{o:[`square`,1330,1210],d:.16,g:.09},{n:[`bandpass`,2400,900,1.5],d:.08,g:.6}],charge:[{o:[`sawtooth`,110,880],d:1.75,g:.12},{o:[`sine`,440,2200],d:1.75,g:.12}],beam:[{o:[`sawtooth`,210,150],d:2,g:.22},{o:[`square`,640,420],d:2,g:.06},{n:[`bandpass`,3e3,1500,1],d:1.6,g:.25}],chime:[659,523,784].map((e,t)=>({o:[`sine`,e,e],t:t*.24,d:.5,g:.24})),train:[{n:[`lowpass`,260,900,.8],d:3.4,g:1},{n:[`bandpass`,900,2600,.7],t:.7,d:2.8,g:.5},{o:[`sawtooth`,330,262],t:.1,d:1,g:.12}],swoop:[{n:[`bandpass`,500,2600,1.6],d:1.6,g:.5},{o:[`sine`,1500,620],t:.7,d:.9,g:.12}],zap:[{o:[`sawtooth`,118,96],d:.34,g:.25},{n:[`highpass`,3e3,5200,1],d:.3,g:.35}],tick:[{o:[`square`,880,860],d:.07,g:.14}],fight:[{o:[`sawtooth`,392,396],d:.45,g:.14},{o:[`sawtooth`,587,590],d:.45,g:.14},{o:[`square`,784,790],d:.45,g:.09},{n:[`lowpass`,1800,150,.7],d:.35,g:.6}],win:[523,659,784,1047,784,1047].map((e,t)=>({o:[`square`,e,e],t:t*.12,d:t===5?.6:.16,g:.11})),lose:[392,370,330,247].map((e,t)=>({o:[`triangle`,e,e*.98],t:t*.2,d:.34,g:.22}))},cw={explode:1.05,ko:1.01,hit_heavy:1.51,ringout:1.15,enhance_success:.82,lightning:1.36,lose:1.08,win:1.22,pickup:.9,counter:2.02,ice:1.41,magic:1.43,ui_confirm:.72,fight:2.79,ui_error:.75,fire:2.51,enhance_fail:2.37,swing_heavy:2.32,eat:2.21,jump:1.6,hit:6.53,block:5.56,laser:4.68,throw:3.05,siren:2,charge:1.7,train:3,swoop:2.2,whistle:1.3,chop:1.9,beam:1.4,chime:1.4,clang:1.6,zap:1.15,fuse:.9,tick:5.13,ui_click:3.72,dash:6.53,swing:8.04,land:2.3};sw.impact=sw.hit,cw.impact=cw.hit,sw.arcane=sw.magic,cw.arcane=cw.magic,sw.guard_break=sw.counter,cw.guard_break=cw.counter,sw.buy=sw.ui_confirm,cw.buy=cw.ui_confirm,sw.level_up=sw.enhance_success,cw.level_up=cw.enhance_success;var lw={impact:`hit`,arcane:`magic`},uw=`swing_heavy`;Object.keys(sw);var dw=.5;function fw(e,t=dw){let n=e.createGain();n.gain.value=t;let r=e.createDynamicsCompressor();return r.threshold.value=-9,r.knee.value=4,r.ratio.value=20,r.attack.value=.001,r.release.value=.12,n.connect(r).connect(e.destination),n}function pw(e,t,n,r,{at:i=0,rate:a=1,volume:o=1,onVoice:s}={}){let c=0,l=e.createGain();l.gain.value=o*(cw[r]??1),l.connect(t);for(let t of sw[r]??[]){let r=i+(t.t??0),o=r+t.d;c=Math.max(c,o-i);let u=e.createGain(),d;if(u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(t.g,r+Math.min(.008,t.d*.2)),u.gain.exponentialRampToValueAtTime(1e-4,o),u.connect(l),t.o)d=e.createOscillator(),d.type=t.o[0],d.frequency.setValueAtTime(t.o[1]*a,r),d.frequency.exponentialRampToValueAtTime(Math.max(20,t.o[2]*a),o),d.connect(u),d.start(r);else{let[i,s,c,l]=t.n;d=e.createBufferSource(),d.buffer=n,d.loop=!0;let f=e.createBiquadFilter();f.type=i,f.Q.value=l,f.frequency.setValueAtTime(s*a,r),f.frequency.exponentialRampToValueAtTime(c*a,o),d.connect(f).connect(u),d.start(r,Math.random()*.5)}d.stop(o+.02),s?.(d,l)}return c}var mw=class{#e=!1;constructor(){this.ctx=null,this.voices=0,this.last=new Map,this.samples=new Map,this.asked=new Set,this.listeners=[];try{this.#e=localStorage.getItem(ow)===`1`}catch{}let e=()=>{this.ctx||this.#t(),this.ctx?.state===`suspended`&&this.ctx.resume().catch(()=>{})};for(let t of[`pointerdown`,`keydown`])window.addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{document.hidden?this.ctx?.suspend().catch(()=>{}):this.ctx?.resume().catch(()=>{})})}#t(){let e=window.AudioContext??window.webkitAudioContext;if(e){this.ctx=new e({latencyHint:`interactive`}),this.master=fw(this.ctx,this.#e?0:dw),this.noise=function(e){let t=e.createBuffer(1,e.sampleRate,e.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;return t}(this.ctx);for(let e of[...Object.keys(nw),...this.asked])this.#n(e);for(let e of this.listeners)e()}}async#n(e){try{let t=await fetch(lC(`audio/sfx/${e}.mp3`));t.ok&&this.samples.set(e,await this.ctx.decodeAudioData(await t.arrayBuffer()))}catch{}}want(e){for(let t of e)iw[t]&&!this.asked.has(t)&&(this.asked.add(t),this.ctx&&this.#n(t))}get muted(){return this.#e}set muted(e){this.#e=!!e,this.master&&(this.master.gain.value=e?0:dw);try{localStorage.setItem(ow,e?`1`:`0`)}catch{}for(let e of this.listeners)e()}play(e,{volume:t=1,rate:n=1}={}){iw[e]&&!this.samples.has(e)&&(this.want([e]),e=uw);let r=this.ctx,i=lw[e]??e,a=this.samples.get(i),o=a?[1]:sw[e];if(this.#e||!r||r.state===`closed`||!o)return;let s=r.currentTime;if(s-(this.last.get(e)??-1)<.03||this.voices+o.length>14)return;if(this.last.set(e,s),a){let e=r.createBufferSource(),o=r.createGain();e.buffer=a,e.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=t*(nw[i]??iw[i]),e.connect(o).connect(this.master),this.voices++,e.onended=()=>{this.voices--,o.disconnect()},e.start();return}let c=0;pw(r,this.master,this.noise,e,{at:s,volume:t,rate:n*(.96+Math.random()*.08),onVoice:(e,t)=>{this.voices++,c++,e.onended=()=>{this.voices--,--c===0&&t.disconnect()}}})}},hw=58,gw=58,_w=28,vw=2500,yw=class{constructor(e=0){this.last=e,this.touched=e,this.interval=1e3/60,this.best=1/0,this.seen=[],this.n=0}get screen(){return this.best===1/0?1e3/60:this.best}touch(e){this.touched=e}due(e,t){let n=e-this.last;this.last=e,n>2&&n<60&&(this.seen.push(n),this.seen.length===31&&(this.interval=this.seen.sort((e,t)=>e-t)[15],this.best=Math.min(this.best,this.interval),this.seen=[]));let r=t?hw:e-this.touched<vw?gw:_w;return++this.n<((e,t)=>Math.max(1,Math.floor(1e3/e/t+.02)))(this.interval,r)?!1:(this.n=0,!0)}},bw=`soismash.music`,xw=.7,Sw=class{#e=!0;#t=0;#n=null;constructor(e,{folder:t=`music`,table:n=rw,key:r=bw}={}){Object.assign(this,{sfx:e,folder:t,table:n,key:r}),this.name=null,this.then=null,this.duckBy=1;try{this.#e=!r||localStorage.getItem(r)!==`0`}catch{}e.listeners.push(()=>this.#i())}get on(){return this.#e}set on(e){this.#e=!!e;try{localStorage.setItem(this.key,e?`1`:`0`)}catch{}this.#i()}play(e,{then:t=null}={}){e!==this.name&&(this.name=e,this.then=t,this.duckBy=1,this.#i())}duck(e){this.duckBy=e?.4:1;let t=this.sfx.ctx,n=this.#n;n&&n.gain.gain.setTargetAtTime(n.level*this.duckBy,t.currentTime,.12)}#r(){let e=this.#n;if(this.#n=null,!e)return;let t=this.sfx.ctx.currentTime;e.source.onended=()=>e.gain.disconnect(),e.gain.gain.cancelScheduledValues(t),e.gain.gain.setTargetAtTime(0,t,xw/4),e.source.stop(t+xw)}async#i(){let e=++this.#t,{ctx:t}=this.sfx,n=this.table[this.name],r=this.name,i=!t||!n||!this.#e||this.sfx.muted;if((i||this.#n?.name!==r)&&(t&&this.#r(),!i))try{let i=await fetch(lC(`audio/${this.folder}/${r}.mp3`));if(!i.ok)throw Error(`${i.status}`);let a=await t.decodeAudioData(await i.arrayBuffer());if(e!==this.#t)return;let o=t.createBufferSource(),s=t.createGain(),c=t.currentTime;o.buffer=a,n.loop?(o.loop=!0,o.loopStart=.05,o.loopEnd=.05+n.loop):o.onended=()=>{e===this.#t&&this.then&&this.play(this.then)},s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(n.gain*this.duckBy,c+(n.loop?xw:.02)),o.connect(s).connect(t.destination),o.start(c,n.loop?.1:0),this.#n={name:r,source:o,gain:s,level:n.gain}}catch(e){console.warn(`[music]`,r,e)}}},Cw=`SOI SMASH`,ww=3,Tw=!1,Ew=0,eT=null,tT=()=>Ew<ww&&!!document.fullscreenEnabled&&/Android/i.test(navigator.userAgent)&&s7(),nT=()=>eT??=rT().finally(()=>{eT=null});async function rT(){try{document.fullscreenElement||await document.documentElement.requestFullscreen({navigationUI:`hide`}),Ew=0}catch{return Ew++,!1}try{await screen.orientation?.lock?.(`landscape`)}catch{}return!0}async function iT(){document.fullscreenElement?(Tw=!0,await document.exitFullscreen().catch(()=>{})):(Tw=!1,await nT())}var aT=!1;function oT(e){e?(aT=Tw,Tw=!0,document.fullscreenElement&&document.exitFullscreen().catch(()=>{})):Tw=aT}var sT=1180,cT=`ongesturestart`in globalThis,lT=`lobby`,uT=!1,dT=!1;function fT(e=lT){if(e!==lT&&e!==`lobby`&&(uT=!1),lT=e,!s7())return;let t=matchMedia(`(orientation: landscape)`).matches,n=document.querySelector(`meta[name=viewport]`),r=t&&e!==`arena`,i=Math.max(screen.width,screen.height),a=e=>`initial-scale=${e}, minimum-scale=${e}, maximum-scale=${e}`,o=`${r?`width=${sT}${cT?`, ${a(Math.floor(i/sT*1e5)/1e5)}`:``}`:`width=device-width, ${a(1)}`}, user-scalable=no, viewport-fit=cover`;n.content!==o&&(n.content=o),document.documentElement.classList.add(`phone`),function(){if(dT)return;dT=!0,addEventListener(`pointerup`,e=>{Tw||e.pointerType===`mouse`||document.fullscreenElement||e.target.closest?.(`input, textarea, select, label, a`)||!tT()||setTimeout(nT,40)},{capture:!0,passive:!0});let e=e=>{if(e.closest?.(`.touch, .se-stage`))return!1;for(;e&&e!==document.body;e=e.parentElement){if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))return!0;let t=[e.scrollHeight>e.clientHeight+1,e.scrollWidth>e.clientWidth+1];if(t[0]||t[1]){let n=getComputedStyle(e);if(t[0]&&/auto|scroll/.test(n.overflowY)||t[1]&&/auto|scroll/.test(n.overflowX))return!0}}return!1},t=null;addEventListener(`touchstart`,e=>{let[n]=e.touches;t=e.touches.length===1?{x:n.clientX,y:n.clientY,refused:!1}:null},{capture:!0,passive:!0}),addEventListener(`touchmove`,n=>{let[r]=n.touches;t&&Math.hypot(r.clientX-t.x,r.clientY-t.y)*(visualViewport?.scale??1)>10&&(t=null),!n.cancelable||n.touches.length===1&&e(n.target)||(n.preventDefault(),t&&(t.refused=!0))},{passive:!1}),addEventListener(`touchend`,e=>{let n=t;t=null,n?.refused&&e.cancelable&&!e.target.closest?.(`.pad, .stick, .se-stage`)&&(e.preventDefault(),document.elementFromPoint(n.x,n.y)?.closest(`button, a, label, summary, [role="button"]`)?.click())},{passive:!1});for(let e of[`gesturestart`,`gesturechange`])addEventListener(e,e=>e.preventDefault(),{passive:!1});addEventListener(`dblclick`,e=>e.preventDefault()),addEventListener(`focusout`,()=>setTimeout(()=>{/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)||scrollTo(0,0)},60))}();let s=document.getElementById(`turn`);if(t||document.fullscreenElement)s?.remove();else if(!uT&&!s&&e!==`arena`){let e=Object.assign(document.createElement(`div`),{id:`turn`,innerHTML:`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="10" width="20" height="36" rx="4"/><rect x="24" y="36" width="34" height="20" rx="4"/><path d="M36 12c8 0 13 5 13 13m-5-4 5 5 5-5"/></svg><p>หมุนเครื่องเป็นแนวนอนเพื่อเล่น</p><button class="btn"></button>`}),t=e.querySelector(`button`),n=()=>{t.textContent=`ใช้แนวตั้งต่อ`,t.onclick=()=>{uT=!0,e.remove()}};tT()?(t.textContent=`เล่นเต็มจอแนวนอน`,t.onclick=async()=>{await nT(),setTimeout(n,700)}):n(),document.body.append(e)}}globalThis.matchMedia?.(`(orientation: landscape)`).addEventListener(`change`,()=>fT());var pT=`soi-smash:installed`,mT=globalThis.navigator?.userAgent??``,hT=globalThis.navigator?.maxTouchPoints??0,gT=(e=mT,t=hT)=>/iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&t>1,_T=new Set,vT=()=>{for(let e of[..._T])e()},yT=()=>{try{return localStorage.getItem(pT)===`1`}catch{return!1}},bT=e=>{try{e?localStorage.setItem(pT,`1`):localStorage.removeItem(pT)}catch{}},xT=globalThis.navigator?.standalone===!0||(globalThis.matchMedia?.(`(display-mode: fullscreen), (display-mode: standalone)`).matches??!1),ST=null,CT=yT();globalThis.addEventListener?.(`beforeinstallprompt`,e=>{e.preventDefault(),ST=e,CT&&(CT=!1,bT(!1)),vT()}),globalThis.addEventListener?.(`appinstalled`,()=>{ST=null,CT=!0,bT(!0),vT()});var wT={get offered(){return c7()&&!xT&&!CT},get ready(){return!!ST},async ask(){let e=ST;if(ST=null,!e)return null;try{return await e.prompt(),(await e.userChoice).outcome}catch{return null}finally{vT()}},onChange(e){return _T.add(e),()=>_T.delete(e)}},TT=`Chibi`,ET=(e=Math.random())=>`Soi#${1e3+Math.floor(e*9e3)}`,eE=e=>/^Soi#\d{4}$/.test(e),tE=String.raw`
## common
Close | ปิด
Cancel | ยกเลิก
Save | บันทึก
Done | เสร็จ
Back | หลัง
Back | กลับ
Copy | คัดลอก
Copied | คัดลอกแล้ว
Loading… | กำลังโหลด…
Loading | กำลังโหลด
Reload | โหลดใหม่
Menu | เมนู
Full screen | เต็มจอ
Try again | ลองใหม่
Back to lobby | กลับล็อบบี้
This screen could not open | เปิดหน้านี้ไม่ได้
Gold | ทอง
Gems | เพชร
Cores | แกน
gold | ทอง
gems | เพชร
Enhancement Cores | แกนเสริมพลัง
Enhancement cores | แกนเสริมพลัง
Log in | ล็อกอิน
Player | ผู้เล่น
Players | ผู้เล่น
Friend | เพื่อน
Friends | เพื่อน
Nothing | ไม่ใส่
Bare hands | มือเปล่า
Style | สไตล์
Skin | สกิน
Gear | อุปกรณ์
Mode | รูปแบบ
Stage | ฉาก
None | ไม่มี
none | ไม่มี
On | มี
ON | เปิด
OFF | ปิด
Turn your device sideways to play | หมุนเครื่องเป็นแนวนอนเพื่อเล่น
Stay upright | ใช้แนวตั้งต่อ
Play sideways, full screen | เล่นเต็มจอแนวนอน
Your progress is not being saved. The browser storage is full or blocked, so it will be lost when you close the game. | ความคืบหน้ายังไม่ได้บันทึก พื้นที่เก็บของเบราว์เซอร์เต็มหรือถูกปิด ปิดเกมแล้วจะหายไป
You | คุณ
(you) | (คุณ)

FIGHTER | นักสู้
STOCK | ชีวิต
DMG | ดาเมจ
REWARDS | รางวัล
BAT | ไม้
BOMB | ระเบิด
LASER | เลเซอร์
MEAT | หมูปิ้ง
{*0} = Aim special | {*0} = ท่าพิเศษแบบเล็ง
guard late, then {*0} = Counter | กันให้ตรงจังหวะแล้ว {*0} = Counter
Double-tap / | กดซ้ำสองที /
Hold | กดค้าง

ALL | ทั้งหมด
CUSTOM | ห้องที่ตั้งเอง
style | สไตล์
skin | สกิน
gear | อุปกรณ์
Small | เล็ก
Medium | กลาง
Large | ใหญ่
{0} Enhancement Core | แกนเสริมพลัง {0} อัน
{*0} x{1} | {*0} x{1}

## top bar
LOBBY | ล็อบบี้
SHOP | ร้านค้า
UPGRADE | อัปเกรด
Controls | ตั้งค่าปุ่ม
Account: {0} | บัญชี: {0}
Sound is off | ปิดเสียงอยู่
Sound is on | เปิดเสียงอยู่
Turn sound on | เปิดเสียง
Turn sound off | ปิดเสียง
Music is on | เปิดเพลงอยู่
Music is off | ปิดเพลงอยู่
Turn music off | ปิดเพลง
Turn music on | เปิดเพลง

## ranks and levels
Rookie | มือใหม่
Fighter | นักสู้
Veteran | มือเก๋า
Expert | ยอดฝีมือ
Master | ปรมาจารย์
{0} DAMAGE | {0} ดาเมจ
RANK UP! | เลื่อนขั้น!
LEVEL UP! | เลเวลอัป!

## stats
Guard | ป้องกัน
Strength | พลัง
Speed | ความเร็ว
Jump | กระโดด
Defense | ป้องกัน
Technique | เทคนิค

## stages and obstacles
Yaowarat | เยาวราช
Yaowarat Arena | เยาวราช
YAOWARAT ARENA | เยาวราช
Banthat Thong | บรรทัดทอง
BANTHAT THONG | ถนนบรรทัดทอง
CentralWorld | เซ็นทรัลเวิลด์
CENTRALWORLD | เซ็นทรัลเวิลด์
CentralWorld plaza | ลานเซ็นทรัลเวิลด์
Floating Market | ตลาดน้ำ
Temple Fair | งานวัด
Khlong Toei Port | ท่าเรือคลองเตย
Skytrain Platform | ชานชาลารถไฟฟ้า
Kite Field | ลานเล่นว่าว
Shophouse Rooftop | ดาดฟ้าตึกแถว
FLOATING MARKET | ตลาดน้ำ
TEMPLE FAIR | งานวัด
KHLONG TOEI PORT | ท่าเรือคลองเตย
SKYTRAIN PLATFORM | ชานชาลารถไฟฟ้า
KITE FIELD | ลานเล่นว่าว
SHOPHOUSE ROOFTOP | ดาดฟ้าตึกแถว
Chinatown after dark | ไชน่าทาวน์ยามค่ำ
Street food road | ถนนสายของกิน
Twilight plaza | ลานกว้างยามพลบค่ำ
Morning on the canal | ริมคลองยามเช้า
Fairground lights | แสงไฟงานวัด
Golden hour on the docks | ท่าเรือยามแดดทอง
First train of the morning | รถไฟเที่ยวแรก
Windy afternoon | บ่ายลมแรง
Sunset over the old town | ตะวันตกเหนือเมืองเก่า
Watch out! {*0} | ระวัง! {*0}
Giant firecrackers | ประทัดยักษ์
Get off the firecracker line | ออกจากแนวประทัด
Helicopter bombing run | เฮลิคอปเตอร์ทิ้งระเบิด
Get out from under its path | หนีออกข้างแนวบิน
Laser from the giant screen | เลเซอร์จากจอยักษ์
Jump over the beam | กระโดดข้ามลำแสง
Longtail boat wave | คลื่นเรือหางยาว
Jump over the wave | กระโดดข้ามคลื่น
Fireworks fall on the stage | พลุตกใส่เวที
Leave the red circles | ออกจากวงแดง
The crane drops a container | เครนทำตู้หล่น
Get out of the shadow | หนีออกจากเงา
Express train wind | ลมรถไฟขบวนด่วน
Run against the wind | วิ่งสวนลม
Giant kite dive | ว่าวยักษ์โฉบ
Get off the red strip | หลบออกจากแถบแดง
Live wire in the puddle | ไฟรั่วลงแอ่งน้ำ
Get out of the puddle | ออกจากแอ่งน้ำ

## arena
Move | เดิน
Dash | พุ่ง
Light / Item | ตีเบา / ใช้ของ
Heavy / Throw | ตีหนัก / ปา
Guard | ป้องกัน
Special | ท่าไม้ตาย
Light | ตีเบา
Heavy | ตีหนัก
TIME UP! | หมดเวลา!
RIVAL LEFT | คู่ต่อสู้ออกไปแล้ว
GAVE UP | ยอมแพ้
VICTORY! | ชนะ!
DEFEAT | แพ้
DRAW | เสมอ
1st | ที่ 1
2nd | ที่ 2
3rd | ที่ 3
4th | ที่ 4
You own this street! | ซอยนี้เป็นของคุณแล้ว!
Nobody owns this street yet. Settle it! | ซอยนี้ยังไม่มีเจ้าของ ตัดสินกันอีกสักรอบ!
You finished {*0}. Try again! | คุณได้{*0} ลองใหม่อีกครั้ง!
You tied for {*0}. Try again! | คุณเสมอกันที่{*0} ลองใหม่อีกครั้ง!
The two teams drew | ทั้งสองทีมเสมอกัน
{0} Blue team wins | {0} ทีมฟ้า ชนะ
{0} Red team wins | {0} ทีมแดง ชนะ
{0} Blue team | {0} ทีมฟ้า
{0} Red team | {0} ทีมแดง
Blue team | ทีมฟ้า
Red team | ทีมแดง
1 on 1 | 1 ต่อ 1
2 on 2 | 2 ต่อ 2
2 VS 2 | 2 ต่อ 2
1 VS 1 | 1 ต่อ 1
FREE-FOR-ALL | ตะลุมบอน
Match result | ผลการแข่ง
Skip to result | ข้ามไปดูผล
Rematch | แข่งใหม่
REMATCH | แข่งใหม่
Character | ตัวละคร
Copy link | คัดลอกลิงก์
Lobby | ล็อบบี้
Paused | หยุดพัก
Resume | เล่นต่อ
Restart | เริ่มใหม่
Leave match | ออกจากนัดนี้
Hold guard and drag to an attack button = aimed special move | กดป้องกันค้างแล้วลากนิ้วไปปุ่มตี = ท่าพิเศษแบบเล็ง
Guard just in time, then hit back = Counter | ป้องกันให้ตรงจังหวะแล้วตีสวน = Counter
Size and order of the buttons: see Controls | ปรับขนาดและสลับปุ่มได้ที่ "ตั้งค่าปุ่ม"
Double-tap / {0} | กดทิศซ้ำสองที / {0}
Light combo, pick up, use item | คอมโบเบา เก็บของ ใช้ของ
Heavy attack, throw item | ตีหนัก ปาของ
Jump, once more in the air, attack on the way | กระโดด กดซ้ำกลางอากาศได้ ตีระหว่างลอยได้
Guard. Block just in time, then attack: Counter | ป้องกัน ถ้าตรงจังหวะแล้วตีต่อ = Counter
Hold {0} + {1} / {2} | กด {0} ค้าง + {1} / {2}
Aimed special moves | ท่าพิเศษแบบเล็ง
Ultimate | ท่าไม้ตาย
Pause | หยุดพัก
Sound: off | เสียง: ปิด
Sound: on | เสียง: เปิด
Music: on | เพลง: เปิด
Music: off | เพลง: ปิด
Duel 1v1 | ดวล 1 ต่อ 1
Team 2v2 | ทีม 2 ต่อ 2
Free-for-all | ตะลุมบอน 4 คน
Practice mode | โหมดฝึกฝน
Press Guard just in time, then C or X to counter. | กด Guard ให้ตรงจังหวะ แล้วตามด้วย C หรือ X เพื่อสวนกลับ (Counter)
Knock rivals over the edge: a ring-out costs a stock no matter how much HP is left. | ซัดคู่ต่อสู้ให้ตกขอบ: ตกแล้วเสียหนึ่งชีวิต ไม่ว่าเลือดเหลือเท่าไร
Hold guard too long and it breaks. Step back to let it recover. | กันค้างนานเกินไปเกราะจะแตก ถอยออกมาให้มันฟื้นก่อน
Grilled meat restores HP and MP. Grab it before the others! | เนื้อย่างฟื้นทั้ง HP และ MP รีบเก็บก่อนคนอื่น!
Throw a time bomb with Heavy, or let someone else hold it for you. | ปาระเบิดเวลาด้วยปุ่มตีหนัก หรือปล่อยให้คนอื่นถือแทน
Double-tap a direction to dash. Attacks out of a dash hit harder. | กดทิศเดิมซ้ำสองทีเพื่อพุ่ง ท่าที่ออกจากการพุ่งแรงกว่า
Turn your device sideways, it plays better | หมุนเครื่องเป็นแนวนอนจะเล่นถนัดกว่า
RING OUT! | ตกเวที!
RING OUT | ตกเวที
GUARD BREAK! | เกราะแตก!
PERFECT! | เป๊ะ!
COUNTER! | สวนกลับ!

## online arena
Waiting for the others to load… | รอผู้เล่นคนอื่นโหลดให้เสร็จ…
Connection lost, reconnecting… After 20 seconds you lose | การเชื่อมต่อหลุด กำลังต่อกลับ… ถ้าเกิน 20 วินาทีจะแพ้
Connection lost, reconnecting… A bot plays for you meanwhile | การเชื่อมต่อหลุด กำลังต่อกลับ… ตอนนี้บอทเล่นแทนคุณอยู่
as late as your friends: {0} ms | หน่วงเท่าเพื่อน {0} ms
Ping {0} ms | ปิง {0} ms
Menu (the fight goes on) | เมนู (การต่อสู้ยังดำเนินอยู่)
Close room | ปิดห้อง
Give up (counts as a loss) | ยอมแพ้ (นับเป็นแพ้)
Leave room | ออกจากห้อง
Find the next rival | หาคู่ต่อไป
Back to the room | กลับห้อง
The room is closed | ห้องปิดแล้ว
Rematch (too late, or your friend has left) | แข่งใหม่ (หมดเวลาหรือเพื่อนออกแล้ว)
Waiting for friends | รอเพื่อน
{0} s | {0} วิ
Saving the result… | กำลังบันทึกผล…
{*0} {1} points ({2}) | {*0} {1} แต้ม ({2})
Promoted! | เลื่อนขั้น!
Demoted | ตกขั้น
Weekly table +{0} | ตารางสัปดาห์ +{0}
You have met this rival {0} times today, so this match gives no points | เจอคนนี้ครบ {0} นัดของวันนี้แล้ว นัดนี้จึงไม่คิดแต้ม
Mouth of the soi | ปากซอย
Mid-soi | กลางซอย
Deep in the soi | ท้ายซอย
Boss of the soi | เจ้าซอย
Legend of the soi | ตำนานซอย

## quick messages
Let's go! | สู้ๆ
Sorry | ขอโทษที
Beautiful! | สวยมาก!
So close! | อีกนิดเดียว!
Run! | หนีเร็ว!
Help! | ช่วยด้วย!
Well played | เล่นดีมาก
Wave | โบกมือ
Cheer | ดีใจ
Quick messages | ข้อความด่วน
Quick messages ({0}) | ข้อความด่วน ({0})
Show what others say | แสดงข้อความของคนอื่น
Hide what others say | ซ่อนข้อความของคนอื่น

## rooms
No such room. Check the code; the room may be closed | ไม่พบห้องนี้ ตรวจรหัสอีกครั้ง หรือห้องอาจปิดไปแล้ว
This room is full | ห้องนี้เต็มแล้ว
This room is in a fight. Wait until it ends and try again | ห้องนี้กำลังสู้กันอยู่ รอให้จบก่อนแล้วลองใหม่
This page is an old version of the game. Refresh it and try again | เกมในหน้านี้เป็นรุ่นเก่า กดรีเฟรชหน้าเว็บแล้วลองใหม่
The server is full. Try again in a moment | เซิร์ฟเวอร์เต็ม ลองใหม่อีกสักครู่
You cannot get back into that room any more | กลับเข้าห้องเดิมไม่ได้แล้ว
The room was closed | ห้องถูกปิดแล้ว
You have this room open in another window | คุณเปิดห้องนี้ในหน้าต่างอื่นอยู่
Somebody is not ready yet | ยังมีคนไม่พร้อม
There are more people in the room than this mode takes | มีคนในห้องเกินจำนวนของแบบนี้
That team already has two | ทีมนั้นครบสองคนแล้ว
Your rival did not come in, so this match is off. Nobody loses points | คู่แข่งไม่ได้เข้ามา นัดนี้จึงยกเลิก ไม่มีใครเสียแต้ม
Cannot reach the server. Check your internet and try again | ต่อเซิร์ฟเวอร์ไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่
Too many wrong codes. Wait a moment and try again | ใส่รหัสผิดหลายครั้งเกินไป รอสักครู่แล้วลองใหม่
Disconnected for sending unusual data | การเชื่อมต่อถูกตัดเพราะส่งข้อมูลผิดปกติ
Waking the server. If nobody has played for a while it can take about 1 minute… | กำลังปลุกเซิร์ฟเวอร์ ถ้าไม่มีใครเล่นมาสักพักอาจใช้เวลาราว 1 นาที…
Smooth | ลื่น
No connection | ต่อไม่ได้
4 players | 4 คน
Easy | ง่าย
Normal | ปานกลาง
Hard | ยาก
Something went wrong. Try again | เกิดข้อผิดพลาด ลองใหม่อีกครั้ง
Code | รหัส
Room code | รหัสห้อง
Create room | สร้างห้อง
Create Room | สร้างห้อง
Enter room | เข้าห้อง
Play with friends | เล่นกับเพื่อน
Open a new room | เปิดห้องใหม่
Show it in the room list | ให้คนอื่นเห็นในรายชื่อห้อง
I have a code | มีรหัสแล้ว
Open rooms | ห้องที่เปิดอยู่
A code has {0} characters, without 0 and 1 and the letters O, I, L | รหัสมี {0} ตัว ไม่มีเลข 0 กับ 1 และตัว O, I, L
Connecting… | กำลังเชื่อมต่อ…
You play as {0} (all gear can be used at +0, the same for everybody; no rewards yet) | เข้าเล่นในชื่อ {0} (อุปกรณ์ทุกชิ้นใช้ได้ที่ +0 เท่ากันทุกคน ยังไม่มีรางวัล)
No open rooms yet. Open the first one | ยังไม่มีห้องเปิดอยู่ เปิดห้องแรกได้เลย
The room list cannot be read now | ดูรายชื่อห้องไม่ได้ตอนนี้
Reading the room list… | กำลังดูรายชื่อห้อง…
Fighting | กำลังสู้
Full | เต็ม
{0}'s room | ห้องของ {0}
{0} players | {0} คน
Player's computer | เครื่องผู้เล่น
Central server | เซิร์ฟเวอร์กลาง
Look at the room | ดูห้อง
Rival found | เจอคู่แล้ว
Ranked match | นัดแรงก์
{0} points | {0} แต้ม
Entering the stage. Gear is +0 for both, no items. Leaving counts as a loss | กำลังเข้าสนาม อุปกรณ์ +0 เท่ากัน ไม่มีไอเทม ออกกลางคันนับเป็นแพ้
Room chat | แชตในห้อง
Invite from the friend list | ชวนจากรายชื่อเพื่อน
The fight | การต่อสู้
My character | ตัวละครของฉัน
Link copied. Send it to your friends | คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลย
Cannot copy. Tell them the code {0} instead | คัดลอกไม่ได้ บอกรหัส {0} แทน
Connection lost, reconnecting… | การเชื่อมต่อหลุด กำลังต่อกลับ…
Talk in the room here, no login needed | คุยกันในห้องได้ที่นี่ ไม่ต้องล็อกอิน
Show skins and shapes that other players made | แสดงสกินและรูปทรงที่ผู้เล่นคนอื่นทำเอง
Hitting a friend does not hurt | ตีเพื่อนไม่เจ็บ
Move to this team | ย้ายมาทีมนี้
Free place | ที่ว่าง
A bot will play ({*0}) | บอทจะเล่นแทน ({*0})
Offline | หลุด
Owner | เจ้าของห้อง
Ready | พร้อม
Not ready | ยังไม่พร้อม
Options for {0} | จัดการ {0}
Hidden | ซ่อนอยู่
Waiting for {0} more to press Ready | รออีก {0} คนกดพร้อม
Everybody is ready | ทุกคนพร้อมแล้ว
You can start. Bots take the free places, or wait for friends first | เริ่มได้เลย ที่ว่างจะเป็นบอท หรือรอเพื่อนเข้ามาก่อน
Waiting for the owner to start | รอเจ้าของห้องกดเริ่ม
Choose a character, then press Ready | เลือกตัวละครแล้วกดพร้อม
Stage (the owner chooses) | ฉาก (เจ้าของห้องเป็นคนเลือก)
Number of players | จำนวนคน
Items | ไอเทม
Obstacles | อุปสรรค
Skill of the bots | ความเก่งของบอท
Waiting for friends to press Rematch | รอเพื่อนกดแข่งใหม่
Same fight again | แข่งใหม่แบบเดิม
Start the fight | เริ่มสู้
Not ready after all | ยกเลิกพร้อม
Fighting style | สไตล์การต่อสู้
Look | หน้าตา
The one I dressed up | ตัวที่แต่งไว้

## missions
Finish 3 matches | สู้ให้จบ 3 นัด
Win 2 matches | ชนะ 2 นัด
Knock out rivals 6 times | น็อกคู่ต่อสู้ 6 ครั้ง
Deal 600 damage in all | ทำความเสียหายรวม 600
Pick up 4 items | เก็บไอเทม 4 ชิ้น
Guard just in time or counter 2 times | ป้องกันให้ตรงจังหวะหรือสวนกลับ 2 ครั้ง
Finish 2 matches of 2 on 2 | เล่น 2 ต่อ 2 จบ 2 นัด
Finish 2 matches with 4 players | เล่นแบบ 4 คนจบ 2 นัด
Fight 2 matches in Yaowarat | สู้ที่เยาวราช 2 นัด
Fight 2 matches in Banthat Thong | สู้ที่บรรทัดทอง 2 นัด
Fight 2 matches in CentralWorld | สู้ที่เซ็นทรัลเวิลด์ 2 นัด
{0} gold and {1} cores | {0} ทอง และ {1} แกน
Mission done: {*0} (+{*1}) | ภารกิจสำเร็จ: {*0} (+{*1})
Today's missions | ภารกิจวันนี้
Done, reward received | สำเร็จ รับรางวัลแล้ว
Matches with bots and on the central server both count. Rewards come at once. New missions in {*0} | นับทั้งนัดกับบอทและนัดบนเซิร์ฟเวอร์กลาง ได้รางวัลทันทีเมื่อครบ ภารกิจชุดใหม่มาในอีก {*0}
{0} hours | {0} ชั่วโมง
{0} minutes | {0} นาที

## account
Login cancelled | ยกเลิกการล็อกอินแล้ว
Google did not confirm this login. Try again | Google ไม่ยืนยันการล็อกอินครั้งนี้ ลองใหม่อีกครั้ง
The server has a problem. Try again in a moment | เซิร์ฟเวอร์มีปัญหา ลองใหม่อีกสักครู่
Many people are logging in now. Try again in a moment | ตอนนี้มีคนล็อกอินพร้อมกันมาก ลองใหม่อีกสักครู่
Too many tries. Wait 1 minute and try again | กดบ่อยเกินไป รอ 1 นาทีแล้วลองใหม่
The login took too long. Try again | การล็อกอินหมดเวลา ลองใหม่อีกครั้ง
This server has no accounts yet | เซิร์ฟเวอร์นี้ยังไม่เปิดระบบบัญชี
This page is not encrypted, so you cannot log in. Open the game from the address that begins with https | หน้านี้เปิดแบบไม่เข้ารหัส จึงล็อกอินไม่ได้ เปิดเกมจากที่อยู่ที่ขึ้นต้นด้วย https
The browser storage is full or blocked, so nothing was changed | พื้นที่ของเบราว์เซอร์เต็มหรือถูกปิด จึงยังไม่ได้เปลี่ยนอะไร
Saving… | กำลังบันทึก…
Saved in your account | บันทึกในบัญชีแล้ว
Cannot reach the server. It will be saved later by itself | ต่อเซิร์ฟเวอร์ไม่ได้ จะบันทึกให้เองทีหลัง
Choose a save first | ต้องเลือกเซฟก่อน
The save in your account is from a newer version of the game. Refresh the page | เซฟในบัญชีมาจากเกมรุ่นใหม่กว่า กดรีเฟรชหน้าเว็บ
This name cannot be used, so the old one is back | ชื่อนี้ใช้ไม่ได้ จึงกลับไปใช้ชื่อเดิม
One moment… | รอสักครู่…
Google does not allow logins inside a chat app. Open the link of this game in Chrome or Safari, then log in | Google ไม่ให้ล็อกอินในหน้าต่างของแอปแชต เปิดลิงก์เกมนี้ใน Chrome หรือ Safari แล้วค่อยล็อกอิน
Copy the link of the game | คัดลอกลิงก์เกม
With a login your save follows you to every device, and you can use the chat, friends, parties and ranks. Bots and rooms with friends need no login | ล็อกอินแล้วเซฟจะตามไปทุกเครื่อง ใช้แชตรวม เพื่อน ปาร์ตี้ และแรงก์ได้ เล่นกับบอตหรือเล่นในห้องเพื่อนไม่ต้องล็อกอิน
The game keeps your account number in scrambled form, your name in the game, player code, dates, save, friend list, 7 days of chat with friends, match results and the picture you draw yourself. It does not keep your real name, email or Google picture | เกมเก็บเลขบัญชีที่แปลงเป็นรหัสแล้ว ชื่อในเกม รหัสผู้เล่น วันที่ เซฟ รายชื่อเพื่อน แชตกับเพื่อน 7 วัน ผลการแข่ง และรูปประจำตัวที่คุณวาดเอง ไม่เก็บชื่อจริง อีเมล หรือรูปจาก Google
Read about your data | อ่านเรื่องข้อมูลส่วนตัว
Log in with Google | ล็อกอินด้วย Google
Waking the server, this can take about 1 minute… | กำลังปลุกเซิร์ฟเวอร์ อาจใช้เวลาราว 1 นาที…
Going to Google… | กำลังไปหน้า Google…
Level {0} | เลเวล {0}
{0} gold | {0} ทอง
{0} pieces of gear | อุปกรณ์ {0} ชิ้น
{0} styles | สไตล์ {0} แบบ
Saved {0} | บันทึกเมื่อ {0}
Kept {0} | เก็บเมื่อ {0}
The save in your account and the one on this device differ. Which one do you want to go on with? | เซฟในบัญชีกับเซฟในเครื่องนี้ไม่เหมือนกัน จะเล่นต่อจากอันไหน
This account has no save yet. What do you want to start from? | บัญชีนี้ยังไม่มีเซฟ จะเริ่มจากอะไร
Save in the account | เซฟในบัญชี
Use the one in the account | ใช้เซฟในบัญชี
New start | เริ่มใหม่
Start from the beginning | เริ่มใหม่ตั้งแต่ต้น
Save on this device | เซฟในเครื่องนี้
Use the one on this device | ใช้เซฟในเครื่องนี้
The other one is kept on this device, and you can switch back here. You can also play on and choose later | อันที่ไม่เลือกจะเก็บสำรองไว้ในเครื่องนี้ สลับกลับได้จากหน้านี้ ยังไม่เลือกตอนนี้ก็เล่นต่อได้
Later | ไว้ทีหลัง
Deleting the account removes your player code, the save in the account, friends, private chat and rank for good. It cannot be undone. The save on this device stays | ลบบัญชีแล้วรหัสผู้เล่น เซฟในบัญชี เพื่อน แชตส่วนตัว และแรงก์จะหายไปถาวร เรียกคืนไม่ได้ เซฟในเครื่องนี้ยังอยู่
Keep it | ไม่ลบ
Delete the account for good | ลบบัญชีถาวร
Account deleted | ลบบัญชีแล้ว
Name in the game | ชื่อในเกม
Player code | รหัสผู้เล่น
Save data | เซฟ
Change your name in the Lobby. Skins you painted and your own models stay on the device where you made them | เปลี่ยนชื่อได้ที่หน้าล็อบบี้ สกินที่วาดเองและโมเดลของตัวเองอยู่แค่ในเครื่องที่ทำ
Reports from players | เรื่องที่ผู้เล่นรายงาน
Spare saves on this device | เซฟสำรองในเครื่องนี้
Switch to this save | สลับมาใช้เซฟนี้
Switched. The other one is now the spare | สลับแล้ว เซฟเดิมกลายเป็นเซฟสำรอง
Log out | ออกจากระบบ
Logged out | ออกจากระบบแล้ว
Log out everywhere | ออกทุกเครื่อง
Logged out on every device | ออกจากระบบทุกเครื่องแล้ว
Delete account | ลบบัญชี
Cannot copy it for you. The text is {0} | คัดลอกเองไม่ได้ ข้อความคือ {0}
Logging in… | กำลังล็อกอิน…
Player account | บัญชีผู้เล่น

## controls window
Up | เดินขึ้น
Left | เดินซ้าย
Down | เดินลง
Right | เดินขวา
Light / use item | ตีเบา / ใช้ของ
Heavy / throw | ตีหนัก / ปา
Quick message | ข้อความด่วน
Keyboard and mouse | คีย์บอร์ดและเมาส์
Buttons on the screen | ปุ่มบนหน้าจอ
{*0} button {1}: {*2} | {*0} ปุ่มที่ {1}: {*2}
free | ว่าง
Press the key or mouse button you want (Esc = cancel) | กดปุ่มคีย์บอร์ดหรือปุ่มเมาส์ที่ต้องการ (Esc = ยกเลิก)
Press a key… | กดปุ่ม…
Remove {*0} | เอา {*0} ออก
Click a box, then press the new key. Every mouse button that the browser can see works. Try them here: the row lights up. Set macro buttons that stay dark to a keyboard key in the program of your mouse first | กดช่องแล้วกดปุ่มใหม่ ใช้ปุ่มเมาส์ได้ทุกปุ่มที่เบราว์เซอร์มองเห็น ลองกดดูได้เลย ถ้าใช้ได้แถวจะสว่าง ปุ่มมาโครที่ไม่สว่างให้ตั้งในโปรแกรมของเมาส์เป็นปุ่มคีย์บอร์ดก่อน
No key yet for: {*0} | ยังไม่มีปุ่มสำหรับ: {*0}
All keys are back to what they were | กลับเป็นปุ่มเดิมทั้งหมดแล้ว
Reset | คืนค่าเดิม
The browser or Windows uses this key. Choose another one | ปุ่มนี้เบราว์เซอร์หรือ Windows ใช้อยู่ เลือกปุ่มอื่น
(moved from {*0}) | (ย้ายมาจาก {*0})
but the browser does not let the game save it | แต่เบราว์เซอร์ไม่ให้บันทึก
Show the buttons | แสดงปุ่ม
Automatic | อัตโนมัติ
Always | ตลอด
Never | ไม่แสดง
Size | ขนาด
Size {0}% | ขนาด {0}%
Opacity of the buttons | ความชัด
Opacity {0}% | ความชัด {0}%
Automatic = shown on phones and tablets, or after a touch. Hold guard and drag to an attack button = aimed special move | อัตโนมัติ = แสดงบนมือถือและแท็บเล็ต หรือเมื่อแตะจอ กดป้องกันค้างแล้วลากไปปุ่มตี = ท่าพิเศษแบบเล็ง
Swap the buttons | สลับปุ่ม
Tap the button you want to change | แตะปุ่มที่อยากเปลี่ยน
{*0}: tap the button to swap it with | {*0}: แตะปุ่มที่จะสลับด้วย
Right SHIFT | SHIFT ขวา
Left mouse | เมาส์ซ้าย
Mouse wheel | ล้อเมาส์
Right mouse | เมาส์ขวา
Side mouse 1 | เมาส์ข้าง 1
Side mouse 2 | เมาส์ข้าง 2
Jump | โดด
Language | ภาษา

## reports
General chat | แชตรวม
Private chat | แชตส่วนตัว
No chat for {0} days | งดแชต {0} วัน
Let them chat again | ให้แชตได้อีก
{0} cannot chat for {1} days | งดแชต {0} {1} วันแล้ว
Cancelled | ยกเลิกแล้ว
Online now: {0} | ออนไลน์ตอนนี้ {0} คน
{0} not looked at | เรื่องที่ยังไม่ดู {0} เรื่อง
kept for 30 days, then deleted | เก็บไว้ 30 วันแล้วลบเอง
Only new ones | ดูเฉพาะที่ยังไม่ดู
Show all | ดูทั้งหมด
Not logged in | ไม่ได้ล็อกอิน
reported by {0} | รายงานโดย {0}
no chat until {0} | งดแชตอยู่ถึง {0}
Nothing wrong | ไม่มีอะไรผิด
Nothing to look at | ไม่มีเรื่องที่ต้องดู
`,nE=String.raw`
## lobby
Free-For-All | ตะลุมบอน
DUEL 1V1 | ดวล 1 ต่อ 1
TEAM 2V2 | ทีม 2 ต่อ 2
Stats, passive and moves | ค่าพลัง ความสามารถติดตัว และท่า
Looks only, all free | เปลี่ยนแค่หน้าตา ฟรีทั้งหมด
Weapon: main moves. Back: air attack. Feet: dash attack. | อาวุธ: ท่าหลัก หลัง: ท่ากลางอากาศ เท้า: ท่าพุ่งตี
Weapon | อาวุธ
Feet | เท้า
Filter rooms | กรองห้อง
Search room ID... | ค้นหาห้อง...
Search rooms by ID, name or stage | ค้นหาห้องด้วยเลข ชื่อ หรือฉาก
Style, skin and accessory | สไตล์ สกิน และอุปกรณ์
Bot Rooms | ห้องบอท
Always open, no waiting | เปิดตลอด ไม่ต้องรอ
Play with real people | เล่นกับคนจริง
Chat | แชต
My Character | ตัวละครของฉัน
Quick Match | เล่นทันที
QUICK MATCH | เล่นทันที
Ranked | แรงก์
Practice mode: try moves and combos on a dummy | โหมดฝึกฝน: ลองท่าและคอมโบกับหุ่น
Practice | ฝึกฝน
Custom Game | ตั้งห้องเอง
Online | ออนไลน์
All | ทั้งหมด
room {0} | ห้อง {0}
No room matches. | ไม่มีห้องที่ตรง
Create one | สร้างห้องเอง
Room {0}, {*1}, {*2}, {*3}, {*4} bots, {*5} | ห้อง {0}, {*1}, {*2}, {*3}, บอท{*4}, {*5}
{0} of {1} players | {0} จาก {1} คน
Room | ห้อง
Stage: | ฉาก:
Bots: | บอท:
Bot difficulty: {*0} | ความเก่งของบอท: {*0}
Join | เข้าเล่น
JOIN | เข้าเล่น
Room {0} is full. Pick another one. | ห้อง {0} เต็มแล้ว เลือกห้องอื่น
Room name | ชื่อห้อง
4-Player FFA | ตะลุมบอน 4 คน
Bot difficulty | ความเก่งของบอท
Item drops | ไอเทมในฉาก
Stage obstacles | อุปสรรคประจำด่าน
Start Match | เริ่มแข่ง
My custom skin | สกินที่ฉันทำเอง
Painted in the Skin Editor | วาดในหน้าแต่งตัวละคร
Paint a skin | วาดสกินเอง
Skin Editor | แต่งตัวละคร
{0} of {1} places used | ใช้ไป {0} จาก {1} ช่อง
none yet, see the shop | ยังไม่มี ดูได้ในร้านค้า
Leave this slot empty | ปล่อยช่องนี้ว่างไว้
Gear {0}/{1} | อุปกรณ์ {0}/{1}
{*0}: {*1}. Change | {*0}: {*1} กดเพื่อเปลี่ยน
Choose {*0} | เลือก{*0}
Change | เปลี่ยน
Buy | ซื้อ
Equipped | ใส่อยู่
Buy {*0}? | ซื้อ{*0}ไหม?
of your {0} gold | จากที่มี {0} ทอง
{*0} bought and equipped | ซื้อ{*0}และใส่แล้ว
Buy and equip | ซื้อแล้วใส่เลย
Your name | ชื่อของคุณ
Shown in the lobby, in chat and in fights. Up to {0} letters, Thai or English. | แสดงในล็อบบี้ แชต และตอนสู้ ยาวไม่เกิน {0} ตัว ไทยหรืออังกฤษ
Change your name | เปลี่ยนชื่อ
Missions {0}/3 | ภารกิจ {0}/3
Missions done | ภารกิจครบแล้ว
Total Power | พลังรวม
Power | พลังรวม
Total Power: | พลังรวม:

## what cannot be done
Not sold here | ไม่มีขายที่นี่
Already owned | มีอยู่แล้ว
Not sold for {*0} | ใช้{*0}ซื้อไม่ได้
Need {0} more {*1} | ขาดอีก {0} {*1}
Unknown accessory | ไม่รู้จักอุปกรณ์นี้
Buy this accessory first | ซื้ออุปกรณ์นี้ก่อน
Maximum level reached | ถึงระดับสูงสุดแล้ว
Need {0} more gold | ขาดอีก {0} ทอง
Need {0} more Enhancement Cores | ขาดแกนเสริมพลังอีก {0}
No such slot | ไม่มีช่องนี้
Buy this style first | ซื้อสไตล์นี้ก่อน
No such socket | ไม่มีช่องนี้
Unknown rune or card | ไม่รู้จักรูนหรือการ์ดนี้
You have none left | หมดแล้ว
This socket is empty | ช่องนี้ว่างอยู่
Not a PNG skin | ไม่ใช่สกินแบบ PNG
Skin is too large to save | สกินใหญ่เกินกว่าจะบันทึกได้
This accessory keeps its own look | อุปกรณ์นี้เปลี่ยนหน้าตาไม่ได้
Not a model of yours | ไม่ใช่โมเดลของคุณ
Type a name first | พิมพ์ชื่อก่อน
Storage is busy | ที่เก็บข้อมูลกำลังทำงานอยู่
This browser window cannot keep models | หน้าต่างเบราว์เซอร์นี้เก็บโมเดลไม่ได้
The browser could not store the model | เบราว์เซอร์เก็บโมเดลไม่ได้
The file is damaged | ไฟล์เสีย
There is no shape in it | ในไฟล์ไม่มีรูปทรง
All {0} places are used | ใช้ครบ {0} ช่องแล้ว
My model | โมเดลของฉัน
This model is gone | ไม่มีโมเดลนี้แล้ว
My skin {0} | สกินของฉัน {0}
This browser window cannot keep skins | หน้าต่างเบราว์เซอร์นี้เก็บสกินไม่ได้
The browser could not store the skin | เบราว์เซอร์เก็บสกินไม่ได้
This skin is gone | ไม่มีสกินนี้แล้ว
A skin needs a name | ต้องตั้งชื่อสกิน
This skin was painted on the old body | สกินนี้วาดบนตัวละครรุ่นเก่า
Painted on {*0} | วาดบน{*0}
{*0} does not exist | ไม่มี {*0}

## shop
Accessories | อุปกรณ์
Styles | สไตล์
Materials | วัสดุ
Runes & Cards | รูนและการ์ด
Every socketed rune counts. The first rune also sets the element of your attacks. | รูนที่ใส่มีผลทุกอัน อันแรกยังกำหนดธาตุของการโจมตีด้วย
My Inventory | ของของฉัน
Take off | ถอด
My accessories | อุปกรณ์ของฉัน
Shop sections | หมวดในร้าน
Socket Slots (Cards & Runes) | ช่องใส่การ์ดและรูน
Material | วัสดุ
Used for upgrade | ใช้อัปเกรด
Used for upgrade. Own: {0} | ใช้อัปเกรด มีอยู่ {0}
{0} dmg | {0} ดาเมจ
Free | ฟรี
{*0} moves | ท่าของ{*0}
{*0} slot. | ช่อง{*0}
Goes with something on the back and on the feet: those bring their own air attack and dash attack. | ใส่คู่กับของที่หลังและที่เท้าได้ สองอย่างนั้นมีท่ากลางอากาศและท่าพุ่งตีของตัวเอง
Together with a weapon it gives {*0} and its stats. Without a weapon you get all of these: | ใส่คู่กับอาวุธจะได้ {*0} และค่าพลัง ถ้าไม่ถืออาวุธจะได้ท่าทั้งหมดนี้:
{*0} and {*1} | {*0} และ {*1}
{*0} style | สไตล์{*0}
Every level raises the primary stat by 1 and lowers MP cost by 3%. A failed attempt never lowers the level. | ทุกระดับเพิ่มค่าพลังหลัก 1 และลด MP ที่ใช้ 3% ถ้าพลาดระดับไม่ลด
Level | ระดับ
Success | โอกาสสำเร็จ
Preview {*0} | ดู{*0}
Buy {*0} for {1} {*2}. {*3} | ซื้อ{*0} ราคา {1} {*2} {*3}
Buy {*0} for {1} {*2} and insert it | ซื้อ{*0} ราคา {1} {*2} แล้วใส่เลย
Buy {*0} for {1} {*2} | ซื้อ{*0} ราคา {1} {*2}
{0} Gold | {0} ทอง
Need {0} | ขาด {0}
Equip | ใส่
{0}-Tier | ระดับ {0}
Owned | มีแล้ว
Rune | รูน
Card | การ์ด
Insert | ใส่
Bought {*0} for {1} {*2} | ซื้อ{*0}แล้ว {1} {*2}
(+{0} MAX) | (+{0} สูงสุด)
Own: {0} | มี {0}
Success rate: | โอกาสสำเร็จ:
MAX | สูงสุด
This accessory cannot go any higher. | อุปกรณ์นี้ถึงระดับสูงสุดแล้ว
On a fail the level stays, the cost is spent. | ถ้าพลาดระดับเท่าเดิม แต่เสียค่าใช้จ่าย
Cannot fail. | สำเร็จแน่นอน
Same | เท่าเดิม
MP Cost: | ค่า MP:
Socket {0}: {*1}, {*2}. Sets the element of your attacks. Change | ช่อง {0}: {*1}, {*2} กำหนดธาตุของการโจมตี กดเพื่อเปลี่ยน
Socket {0}: {*1}, {*2}. Change | ช่อง {0}: {*1}, {*2} กดเพื่อเปลี่ยน
Socket {0}: empty. Insert a rune or card | ช่อง {0}: ว่าง กดเพื่อใส่รูนหรือการ์ด
The first rune, weapon first, sets the element of your attacks. Of each kind of bonus the first three runes count. | รูนอันแรก (นับจากอาวุธก่อน) กำหนดธาตุของการโจมตี โบนัสแต่ละชนิดนับรูนสามอันแรก
Element | ธาตุ
Max level | ระดับสูงสุด
Enhance (+{0}) | เสริมพลัง (+{0})
Socket card | ใส่การ์ด
Style: | สไตล์:
Equip this setup | ใส่ชุดนี้
Enhancing... | กำลังเสริมพลัง...
Success! +{0} | สำเร็จ! +{0}
Failed | พลาด
Level stays at +{0} | ระดับยังเป็น +{0}
{*0} inserted, {*1} returned | ใส่{*0}แล้ว ได้{*1}คืน
{*0} inserted | ใส่{*0}แล้ว
Insert {*0} | ใส่{*0}
Socket {0}: {*1} | ช่อง {0}: {*1}
In this socket | ในช่องนี้
{*0} returned to your inventory | เก็บ{*0}คืนแล้ว
Take out | ถอดออก
The bonus of every socketed rune counts. The first rune (leftmost socket) also sets the element and effects of your attacks. | โบนัสของรูนที่ใส่มีผลทุกอัน รูนอันแรก (ช่องซ้ายสุด) ยังกำหนดธาตุและเอฟเฟกต์ของการโจมตีด้วย

## friends and chat
Log in first | ต้องล็อกอินก่อน
Cannot reach the server. Try again | ต่อเซิร์ฟเวอร์ไม่ได้ ลองใหม่อีกครั้ง
No such code. Check it again | ไม่พบรหัสนี้ ตรวจอีกครั้ง
This is you | นี่คือตัวคุณเอง
Already done | ทำไปแล้ว
It is full | เต็มแล้ว
It is gone | ไม่มีแล้ว
Too often. Wait a moment and try again | บ่อยเกินไป รอสักครู่แล้วลองใหม่
They are offline | เขาออฟไลน์อยู่
This room has closed | ห้องนี้ปิดไปแล้ว
One message every 3 seconds | ส่งได้ทุก 3 วินาที
You have not typed anything | ยังไม่ได้พิมพ์ข้อความ
At most {0} letters | ยาวได้ไม่เกิน {0} ตัวอักษร
No links or phone numbers in the chat | ส่งลิงก์หรือเบอร์โทรในแชตไม่ได้
You are not allowed to chat now | คุณถูกงดแชตอยู่
Only the party leader can do this | หัวหน้าปาร์ตี้เท่านั้นที่ทำได้
Only for the owner of the game | เฉพาะเจ้าของเกม
You did not enter your last match. Wait a moment and try again | เมื่อกี้เจอคู่แล้วไม่ได้เข้า รอสักครู่แล้วลองใหม่
You still have a ranked match open | คุณมีนัดแรงก์ค้างอยู่
In a room | อยู่ในห้อง
Offline | ออฟไลน์
Number {0} of last week | อันดับ {0} ของสัปดาห์ที่แล้ว
Show their messages again | เลิกซ่อนข้อความของเขา
Hide their messages in this room | ซ่อนข้อความของเขาในห้องนี้
Talk | คุย
Invite to this room | ชวนเข้าห้องนี้
{0} invited | ชวน {0} แล้ว
Invite to the party | ชวนเข้าปาร์ตี้
{0} invited to the party | ชวน {0} เข้าปาร์ตี้แล้ว
Add as a friend | เพิ่มเป็นเพื่อน
Request sent | ส่งคำขอแล้ว
Report this message | รายงานข้อความนี้
Reported, thank you | รายงานแล้ว ขอบคุณ
Remove friend | ลบเพื่อน
Removed | ลบแล้ว
Unblock | เลิกบล็อก
Unblocked | เลิกบล็อกแล้ว
Block | บล็อก
Blocked. You will not see each other any more | บล็อกแล้ว จะไม่เห็นกันอีก
Log in to add friends, block or report | ล็อกอินแล้วจะเพิ่มเพื่อน บล็อก หรือรายงานได้
Player code, 8 characters | รหัสผู้เล่น 8 ตัว
Your friend's player code | รหัสผู้เล่นของเพื่อน
You are friends now | เป็นเพื่อนกันแล้ว
Add friend | เพิ่มเพื่อน
Connecting to the server… | กำลังต่อเซิร์ฟเวอร์…
Your code | รหัสของคุณ
Copied. Send it to your friend | คัดลอกแล้ว ส่งให้เพื่อนได้เลย
Friend requests | คำขอเป็นเพื่อน
Accept | รับ
Decline | ไม่รับ
Party {0}/4 | ปาร์ตี้ {0}/4
(leader) | (หัวหน้า)
Remove | เอาออก
Invited, waiting for an answer | ชวนแล้ว รอตอบ
Take the party to play | พาปาร์ตี้ไปเล่น
Leave the party | ออกจากปาร์ตี้
{0} friends | เพื่อน {0} คน
New message | มีข้อความใหม่
Invite to the room | ชวนเข้าห้อง
No friends yet. Ask a friend for the code and type it above, or press a name in the chat | ยังไม่มีเพื่อนในรายชื่อ ขอรหัสจากเพื่อนแล้วใส่ด้านบน หรือกดชื่อคนในแชต
Waiting for their answer | รอเขาตอบ
Blocked players | ที่บล็อกไว้
Type a message… | พิมพ์ข้อความ…
Message | ข้อความ
Send | ส่ง
Messages in the chat | ข้อความในแชต
The chat does not work right now | แชตใช้ไม่ได้ในตอนนี้
Log in to talk to others, add friends and play ranked | ล็อกอินแล้วจะคุยกับคนอื่น เพิ่มเพื่อน และเล่นแรงก์ได้
Connecting to the server. If nobody has played for a while it can take about 1 minute… | กำลังต่อเซิร์ฟเวอร์ ถ้าไม่มีใครเล่นมาสักพักอาจใช้เวลาราว 1 นาที…
Manage friends | จัดการเพื่อน
Friends {0}/{1} | เพื่อน {0}/{1}
{0} requests | คำขอ {0} คน
Talk to {0} | คุยกับ {0}
No friends yet | ยังไม่มีเพื่อน
{0} invites you to room {1} | {0} ชวนเข้าห้อง {1}
Not now | ไม่ไป
{0} invites you to a party | {0} ชวนเข้าปาร์ตี้
Join the party | เข้าปาร์ตี้
You are in the party | เข้าปาร์ตี้แล้ว
No, thanks | ไม่เข้า
{0} opened room {1} for the party | {0} เปิดห้อง {1} ให้ปาร์ตี้แล้ว
Follow | ตามไป
Follow {0} into the room | ตาม {0} เข้าห้อง
Open the chat | เปิดแชต
The owner of the game stopped your chat until {0} | เจ้าของเกมงดแชตของคุณถึง {0}
You can chat again | กลับมาแชตได้แล้ว

## ranked
{0} waiting, you included | มีคนรออยู่ {0} คนรวมคุณ
Nobody else is waiting yet | ตอนนี้ยังไม่มีคนอื่นรออยู่
You did not enter your last match. Wait {0} more seconds | เมื่อกี้เจอคู่แล้วไม่ได้เข้า รออีก {0} วินาที
Week {0} to {1} | สัปดาห์ {0} ถึง {1}
win 3 points, draw 1 point | ชนะ 3 แต้ม เสมอ 1 แต้ม
No. | ที่
Name | ชื่อ
Points | แต้ม
Won/played | ชนะ/แข่ง
Nobody played last week | สัปดาห์ที่แล้วไม่มีใครแข่ง
Nobody has played this week. Be the first | ยังไม่มีใครแข่งในสัปดาห์นี้ เป็นคนแรกได้เลย
No matches with real people on the central server yet | ยังไม่มีนัดที่เล่นกับคนจริงบนเซิร์ฟเวอร์กลาง
Win | ชนะ
Loss | แพ้
Draw | เสมอ
{0} (bot) | {0} (บอท)
{0} (same team) | {0} (ทีมเดียวกัน)
(bot) | (บอท)
(same team) | (ทีมเดียวกัน)
KO {0} | น็อก {0}
damage {0} | ดาเมจ {0}
Rank | แรงก์
Ranked uses the name and points of your account, so log in first | แรงก์ใช้ชื่อและแต้มของบัญชี จึงต้องล็อกอินก่อน
Won {0} Lost {1} Drawn {2} | ชนะ {0} แพ้ {1} เสมอ {2}
Won {0} Lost {1} | ชนะ {0} แพ้ {1}
{0} points to {*1} | อีก {0} แต้มถึง{*1}
Looking for a rival | กำลังหาคู่
Close this window and practise with bots meanwhile. You go to the stage when a rival is found | ปิดหน้าต่างนี้แล้วซ้อมกับบอทรอได้ เจอคู่เมื่อไรจะพาเข้าสนามเอง
Stop looking | หยุดหา
Find a rival | หาคู่
Change character | เปลี่ยนตัวละคร
1 on 1 on the central server. Gear is +0 for both, no items. Leaving, or being gone for more than 20 seconds, counts as a loss. More than {0} matches a day with the same person give no points | 1 ต่อ 1 บนเซิร์ฟเวอร์กลาง อุปกรณ์ +0 เท่ากัน ไม่มีไอเทม ออกหรือหลุดเกิน 20 วินาทีนับเป็นแพ้ เจอคนเดิมเกิน {0} นัดต่อวันไม่คิดแต้ม
This week | สัปดาห์นี้
Last week | สัปดาห์ที่แล้ว
Last 10 matches | 10 นัดล่าสุด
Ranked 1 on 1 | แรงก์ 1 ต่อ 1
Looking for a ranked rival {0} | หาคู่แรงก์ {0}

## practice mode
Practice dummy | หุ่นฝึก
Dummy | หุ่น
See the move | ดูท่า
Change outfit | เปลี่ยนชุด
Dummy and gear | หุ่นและชุด
MP: endless | MP: ไม่จำกัด
MP: normal | MP: ปกติ
endless | ไม่จำกัด
normal | ปกติ
Hide moves | ซ่อนท่า
Show moves | แสดงท่า
Moves of this setup | ท่าของชุดนี้
in time | ตรงจังหวะ
or | หรือ
Press again in the air, {0} more times | กดซ้ำกลางอากาศได้อีก {0} ครั้ง
A true combo, the dummy cannot escape | ต่อจริง หุ่นหนีไม่ทัน
Breaks after hit {0} {*1} | ขาดหลังฮิตที่ {0} {*1}
the dummy can guard | หุ่นกันได้
the dummy can escape | หุ่นหนีได้
Hits | ฮิต
hits | ฮิต
{0} damage | {0} ดาเมจ
Knockout! | น็อก!
The dummy guards, so it does not count | หุ่นกันได้ ยังไม่นับ
Hit the dummy to start counting | ตีหุ่นเพื่อเริ่มนับ
Best {0} hits {1} damage | ดีที่สุด {0} ฮิต {1} ดาเมจ
Wear this | ใส่ชุดนี้
Not yours yet, you can try it | ยังไม่มี ลองได้
Yours +{0} | ของคุณ +{0}
Yours | ของคุณ
What you really wear | ชุดที่ใส่อยู่จริง
Dummy and what to try | หุ่นและชุดที่ลอง
You can try everything. What you saved does not change. Gear you do not own is +0 | ลองได้ทุกชิ้น ชุดที่บันทึกไว้ไม่เปลี่ยน ชิ้นที่ยังไม่มีเป็น +0
Changing… | กำลังเปลี่ยน…
Could not change it. Try again | เปลี่ยนไม่ได้ ลองอีกครั้ง
Stands still | ยืนเฉย
Always guards | กันตลอด
Guards after the first hit | กันหลังโดนฮิตแรก
Jumps | กระโดด
Fights like a bot | สู้แบบบอท
`,rE=String.raw`
## skin editor
Colour wheel. Left and right change the hue, up and down the brightness | วงล้อสี ซ้ายขวาเปลี่ยนสี ขึ้นลงเปลี่ยนความสว่าง
Draft storage is busy | ที่เก็บงานร่างกำลังทำงานอยู่
old body | ตัวละครรุ่นเก่า
Face | ใบหน้า
Head & Ears | หัวและหู
Body | ลำตัว
Left Hand | มือซ้าย
Right Hand | มือขวา
Left Arm | แขนซ้าย
Right Arm | แขนขวา
Legs | ขา
Pull | ดึง
Drag a point or a triangle anywhere | ลากจุดหรือสามเหลี่ยมตรงไหนก็ได้
Drag a point or a triangle anywhere. | ลากจุดหรือสามเหลี่ยมตรงไหนก็ได้
Puff | พอง
Drag up: thicker. Drag down: thinner | ลากขึ้น = หนาขึ้น ลากลง = บางลง
Drag up: thicker. Drag down: thinner. | ลากขึ้น = หนาขึ้น ลากลง = บางลง
Smooth out | เกลี่ย
Rub over bumps | ถูตรงที่เป็นปุ่ม
Rub over bumps. | ถูตรงที่เป็นปุ่ม
Undo here | คืนเฉพาะจุด
Rub to bring back the shape it had | ถูเพื่อคืนรูปทรงเดิม
Rub to bring back the shape it had. | ถูเพื่อคืนรูปทรงเดิม
Brush | แปรง
Brush (B) | แปรง (B)
Fill a part (G) | เทสีทั้งส่วน (G)
Eraser: brings the template back (E) | ยางลบ: คืนลายเดิม (E)
Fill a part | เทสีทั้งส่วน
Eraser: brings the template back | ยางลบ: คืนลายเดิม
Eyedropper | ดูดสี
Head | หัว
Torso | ลำตัว
Clothes | เสื้อผ้า
Outfit & Hair | ชุดและทรงผม
Shape | รูปทรง
3D Paint | วาดบนตัว
Parts | ส่วนต่างๆ
Textures | แผ่นลาย
Presets | แบบสำเร็จ
My Skins | สกินของฉัน
Your saved skin could not be read, so you see its template instead. Press Apply to replace the broken one. | อ่านสกินที่บันทึกไว้ไม่ได้ จึงแสดงแบบตั้งต้นแทน กด "ใช้สกินนี้" เพื่อแทนที่อันที่เสีย
Draft restored. | เปิดงานร่างที่ค้างไว้แล้ว
Discard draft | ทิ้งงานร่าง
The saved draft was damaged and could not be opened. | งานร่างที่บันทึกไว้เสีย เปิดไม่ได้
Getting this piece ready… | กำลังเตรียมชิ้นนี้…
Ready. Paint away. | พร้อมแล้ว วาดได้เลย
Parts that glow and your own models cannot be painted. | ส่วนที่เรืองแสงกับโมเดลที่คุณนำเข้ามาเองวาดทับไม่ได้
No gear is equipped. Choose some under Accessories. | ยังไม่ได้ใส่อุปกรณ์ เลือกได้ที่ "อุปกรณ์"
No hat is chosen, or it is your own model. Hats are under Outfit & Hair. | ยังไม่ได้ใส่หมวก หรือเป็นโมเดลที่คุณนำเข้ามาเอง เลือกหมวกได้ที่ "ชุดและทรงผม"
Hair & Gear | ทรงผมและอุปกรณ์
Only {*0} can be painted now. Clear the part selector to paint everywhere. | ตอนนี้วาดได้เฉพาะ{*0} เอาเครื่องหมายที่ตัวเลือกส่วนออกเพื่อวาดได้ทั้งตัว
PNG encoding failed | สร้างไฟล์ PNG ไม่ได้
Draft saved. It opens again next time. | บันทึกงานร่างแล้ว ครั้งหน้าจะเปิดให้เอง
The draft could not be saved ({*0}). Export a PNG to keep your work. | บันทึกงานร่างไม่ได้ ({*0}) ส่งออกเป็น PNG เพื่อเก็บงานไว้
storage error | ที่เก็บข้อมูลมีปัญหา
Back to the skin you are wearing. Undo brings the draft back. | กลับเป็นสกินที่ใส่อยู่แล้ว กดเลิกทำเพื่อเอางานร่างคืน
The PNG could not be created. | สร้างไฟล์ PNG ไม่ได้
Exported {0} | ส่งออก {0} แล้ว
My skin | สกินของฉัน
Saved {0}. Whoever gets this file opens it here with Import. Your own hat model is not in it. | บันทึก {0} แล้ว คนที่ได้ไฟล์นี้เปิดได้ที่นี่ด้วยปุ่ม "นำเข้า" ในไฟล์ไม่มีโมเดลหมวกของคุณเอง
Saved {0}. Whoever gets this file opens it here with Import. | บันทึก {0} แล้ว คนที่ได้ไฟล์นี้เปิดได้ที่นี่ด้วยปุ่ม "นำเข้า"
The skin file could not be made. | สร้างไฟล์สกินไม่ได้
"{0}" cannot be opened: {*1}. | เปิด "{0}" ไม่ได้: {*1}
it is larger than 25 MB | ใหญ่เกิน 25 MB
its picture is damaged | รูปในไฟล์เสีย
"{0}" is open. Press Apply to keep and wear it. Undo brings back what you had. | เปิด "{0}" แล้ว กด "ใช้สกินนี้" เพื่อเก็บและใส่ กดเลิกทำเพื่อเอาของเดิมคืน
"{0}" is not a skin file, PNG or JPEG. | "{0}" ไม่ใช่ไฟล์สกิน PNG หรือ JPEG
"{0}" is larger than 25 MB. | "{0}" ใหญ่เกิน 25 MB
"{0}" is damaged or not a real picture. | "{0}" เสียหรือไม่ใช่รูปจริง
Picture put on: {*0}. Resized from {1}×{2} to {3}×{4} (stretched: these pictures are square). | ใส่รูปที่{*0}แล้ว ปรับขนาดจาก {1}×{2} เป็น {3}×{4} (ภาพยืด เพราะแผ่นลายเป็นสี่เหลี่ยมจัตุรัส)
Picture put on: {*0}. Resized from {1}×{2} to {3}×{4}. | ใส่รูปที่{*0}แล้ว ปรับขนาดจาก {1}×{2} เป็น {3}×{4}
Picture put on: {*0}. | ใส่รูปที่{*0}แล้ว
Skin imported. Resized from {1}×{2} to {3}×{4} (stretched: these pictures are square). | นำเข้าสกินแล้ว ปรับขนาดจาก {1}×{2} เป็น {3}×{4} (ภาพยืด เพราะแผ่นลายเป็นสี่เหลี่ยมจัตุรัส)
Skin imported. Resized from {1}×{2} to {3}×{4}. | นำเข้าสกินแล้ว ปรับขนาดจาก {1}×{2} เป็น {3}×{4}
Skin imported. | นำเข้าสกินแล้ว
Skin equipped. | ใส่สกินแล้ว
All {0} places are used. Delete a skin, or choose one to replace in the "Save to" list, then press Apply again. | ใช้ครบ {0} ช่องแล้ว ลบสกินสักอัน หรือเลือกอันที่จะแทนที่ในช่อง "บันทึกลง" แล้วกด "ใช้สกินนี้" อีกครั้ง
Saved as "{0}" and equipped. | บันทึกเป็น "{0}" และใส่แล้ว
Skin equipped, but it has no place in My Skins: {*0}. | ใส่สกินแล้ว แต่เก็บใน "สกินของฉัน" ไม่ได้: {*0}
Colours are a little simpler in fights, so it fits in browser storage. | ตอนสู้สีจะเรียบลงเล็กน้อย เพื่อให้เก็บในเบราว์เซอร์ได้
The skin was not saved: {*0}. Export it as PNG so you do not lose it. | ยังไม่ได้บันทึกสกิน: {*0} ส่งออกเป็น PNG ไว้จะได้ไม่หาย
Plain suit | ชุดเปล่า ไว้วาดเอง
Any hair colour | สีผมอื่นๆ
Any colour | สีอื่นๆ
Looks only: they never change a fight. | เปลี่ยนแค่หน้าตา ไม่มีผลกับการต่อสู้
Outfit | ชุด
Mix parts | จับคู่เอง
Frame | โครงร่าง
Hair | ทรงผม
This hat covers the hair. Choose another one, or no hat, to see it. | หมวกใบนี้บังผม เลือกใบอื่นหรือไม่ใส่หมวกเพื่อดูผม
Bald | หัวโล้น
Hair colour | สีผม
Eyes | ดวงตา
You are painting the eyes. A stroke that begins on the skin passes under them. | กำลังวาดบนตา ถ้าเริ่มลากจากผิว สีจะลอดไปอยู่ใต้ตา
Eyes {0} | ตาแบบ {0}
Hat | หมวก
Template | แบบตั้งต้น
No hat | ไม่ใส่หมวก
Import your own hat | นำเข้าหมวกของคุณเอง
Drag any triangle to change the body, the hair or the clothes. Looks only: it never changes a fight, and other players hit you just the same. | ลากสามเหลี่ยมตรงไหนก็ได้เพื่อปั้นตัว ผม หรือเสื้อผ้า เปลี่ยนแค่หน้าตา ไม่มีผลกับการต่อสู้ คนอื่นยังตีโดนเท่าเดิม
Tool | เครื่องมือ
How much at once | ขยับทีละแค่ไหน
One point | จุดเดียว
One triangle | สามเหลี่ยมเดียว
Both sides alike | สองข้างเหมือนกัน
The left side follows the right one (M) | ข้างซ้ายทำตามข้างขวา (M)
Only what I touch | เฉพาะชิ้นที่แตะ
Off: the body and the clothes over it move together | ปิดไว้ = ตัวกับเสื้อผ้าขยับไปด้วยกัน
Back to the normal shape | กลับเป็นรูปทรงปกติ
Every part has a limit, so nobody turns into a giant or a dot. Chest and hips only change softly. | ทุกส่วนมีขอบเขต จะได้ไม่ใหญ่หรือเล็กจนเกินไป อกและสะโพกปรับได้เล็กน้อย
Look of your {*0} | หน้าตาของ{*0}
Official | แบบของเกม
Import your own look | นำเข้าหน้าตาของคุณเอง
A 3D file (.glb) without bones, up to {0} MB, {1} triangles and one {2}×{3} picture. It stays on this computer: {4} of {5} places used. | ไฟล์ 3 มิติ (.glb) ที่ไม่มีกระดูก ไม่เกิน {0} MB, {1} สามเหลี่ยม และรูป {2}×{3} หนึ่งรูป เก็บอยู่ในเครื่องนี้: ใช้ไป {4} จาก {5} ช่อง
This browser window cannot keep models. | หน้าต่างเบราว์เซอร์นี้เก็บโมเดลไม่ได้
This gear keeps its own look. Equip a weapon that is held in the right hand. | อุปกรณ์ชิ้นนี้เปลี่ยนหน้าตาไม่ได้ ใส่อาวุธที่ถือในมือขวาแทน
Export it as one .glb file, not .gltf. | ส่งออกเป็นไฟล์ .glb ไฟล์เดียว ไม่ใช่ .gltf
"{0}" is {1} MB; at most {2} MB fits. | "{0}" ขนาด {1} MB ใส่ได้ไม่เกิน {2} MB
"{0}" was here already. | มี "{0}" อยู่แล้ว
"{0}" is in. Move it into place with the sliders. | นำ "{0}" เข้ามาแล้ว เลื่อนแถบเพื่อจัดตำแหน่ง
Hair under it | ผมใต้หมวก
On top of hair | วางบนผม
No hair | ไม่มีผม
Up, down | ขึ้น ลง
Left, right | ซ้าย ขวา
Front, back | หน้า หลัง
Tilt | ก้มเงย
Turn | หมุน
Lean | เอียง
Delete this model | ลบโมเดลนี้
"{0}" deleted. The official look is back. | ลบ "{0}" แล้ว กลับเป็นแบบของเกม
"{0}" deleted. | ลบ "{0}" แล้ว
Bring it back | เอาคืน
This skin is damaged and cannot be opened. | สกินนี้เสีย เปิดไม่ได้
"{0}" is open. Undo brings back what you had. | เปิด "{0}" แล้ว กดเลิกทำเพื่อเอาของเดิมคืน
This browser window cannot keep several skins. Export a PNG to keep your work. | หน้าต่างเบราว์เซอร์นี้เก็บสกินหลายอันไม่ได้ ส่งออกเป็น PNG เพื่อเก็บงานไว้
Skin name | ชื่อสกิน
Click to rename | กดเพื่อเปลี่ยนชื่อ
Edit | แก้ไข
Wear | ใส่
Delete {0} | ลบ {0}
Delete | ลบ
Save it as a file for your friends | บันทึกเป็นไฟล์ให้เพื่อน
Share | แบ่งปัน
{0} of {1} places used. Apply saves the picture you are painting. | ใช้ไป {0} จาก {1} ช่อง กด "ใช้สกินนี้" เพื่อเก็บภาพที่กำลังวาด
Change something and press Apply: it is kept here. | ลองแก้อะไรสักอย่างแล้วกด "ใช้สกินนี้" จะเก็บไว้ที่นี่
From the old body | จากตัวละครรุ่นเก่า
These were painted on the old character and do not fit the new one. You can save the pictures or delete them. | สกินเหล่านี้วาดบนตัวละครรุ่นเก่า ใช้กับตัวใหม่ไม่ได้ เก็บเป็นรูปหรือลบทิ้งได้
Save PNG | เก็บเป็น PNG
Tick a part first, then only that part stays visible. | ติ๊กเลือกส่วนก่อน แล้วจะเห็นเฉพาะส่วนนั้น
Colour as hex code | รหัสสี
"{0}" is not a hex colour like #FF4500. | "{0}" ไม่ใช่รหัสสีแบบ #FF4500
Eyedropper (I) | ดูดสี (I)
Palette | จานสี
Brush size | ขนาดแปรง
Opacity | ความทึบ
Mirror paint | วาดสองข้าง
Mirror paint (M) | วาดสองข้าง (M)
Undo (Ctrl+Z) | เลิกทำ (Ctrl+Z)
Undo | เลิกทำ
Redo (Ctrl+Y) | ทำซ้ำ (Ctrl+Y)
Redo | ทำซ้ำ
Accessory Slot | ช่องอุปกรณ์
UV lines | เส้นแผ่นลาย
Wheel: zoom, right-drag: move | ล้อเมาส์: ซูม ลากขวา: เลื่อน
3D view | ภาพ 3 มิติ
3D Orbit | หมุนดู
Left-drag always turns the model | ลากซ้ายจะหมุนโมเดลเสมอ
Reset View | มุมเดิม
Reset the camera (R) | กลับมุมกล้องเดิม (R)
Spin Turntable | หมุนเอง
Turn slowly (T) | หมุนช้าๆ (T)
Zoom out | ซูมออก
Zoom in | ซูมเข้า
Zoom | ซูม
A-Pose | กางแขน
Spread the arms to reach the sides | กางแขนออกเพื่อวาดด้านข้าง
Toggle Wireframe | แสดงเส้นตาข่าย
Wireframe | เส้นตาข่าย
Show the mesh (W) | แสดงเส้นตาข่าย (W)
Files | ไฟล์
Part selector | เลือกส่วน
Show only the ticked parts | แสดงเฉพาะส่วนที่ติ๊ก
Isolate | ดูเฉพาะส่วน
Texture map | แผ่นลาย
Open the large map | เปิดแผ่นลายใหญ่
Enlarge | ขยาย
Picture to show | รูปที่จะแสดง
Clothes, hair, eyes and all paint in one file for your friends | เสื้อผ้า ผม ตา และลายที่วาดทั้งหมด รวมเป็นไฟล์เดียวให้เพื่อน
Share skin | แบ่งปันสกิน
SHARE SKIN | แบ่งปันสกิน
Open a skin file from a friend, or put a PNG or JPEG on the picture shown above (or drop it on the window) | เปิดไฟล์สกินจากเพื่อน หรือใส่ PNG หรือ JPEG ลงบนแผ่นลายด้านบน (ลากมาวางบนหน้าต่างก็ได้)
Import | นำเข้า
Only the picture shown above, for a paint program | เฉพาะแผ่นลายด้านบน ไว้เปิดในโปรแกรมวาดรูป
Export this picture (PNG) | ส่งออกแผ่นลายนี้ (PNG)
Part: | ส่วน:
Save to | บันทึกลง
Keep working on it later (Ctrl+S) | เก็บไว้ทำต่อทีหลัง (Ctrl+S)
Save draft | เก็บงานร่าง
Wear this skin | ใส่สกินนี้
Apply | ใช้สกินนี้
Apply & Fight | ใช้แล้วไปสู้
Getting the studio ready | กำลังเตรียมห้องแต่งตัว
+{0} more | อีก +{0}
No gear is equipped | ยังไม่ได้ใส่อุปกรณ์
{*0} headgear | เครื่องหัว{*0}
Headgear | เครื่องหัว
No hat is chosen | ยังไม่ได้เลือกหมวก
Your skin works with every style. The style only changes the stance, the moves and the stats. | สกินใช้ได้กับทุกสไตล์ สไตล์เปลี่ยนแค่ท่ายืน ท่าต่อสู้ และค่าพลัง
Get more in the shop | ดูเพิ่มในร้านค้า
Work on one part at a time, or fill it with the current colour. | ทำทีละส่วน หรือเทสีที่เลือกอยู่ลงไปทั้งส่วน
Show only this part | แสดงเฉพาะส่วนนี้
Fill with the current colour | เทสีที่เลือกอยู่
Fill {*0} | เทสี{*0}
Fill | เทสี
Show and paint everything | แสดงและวาดได้ทั้งตัว
Start again from a template. One undo brings your work back. | เริ่มใหม่จากแบบตั้งต้น กดเลิกทำหนึ่งครั้งเพื่อเอางานคืน
Clear all paint | ลบสีที่วาดทั้งหมด
Start from {*0} | เริ่มจาก{*0}
New skin | สกินใหม่
Not applied yet | ยังไม่ได้ใช้
Applied | ใช้อยู่
it is damaged | ไฟล์เสีย
it is not a SOI SMASH skin | ไม่ใช่สกินของ SOI SMASH
it was made with a newer version of the game | ทำจากเกมรุ่นใหม่กว่า
The file is {0} MB; at most {1} MB fits | ไฟล์ขนาด {0} MB ใส่ได้ไม่เกิน {1} MB
This is not a .glb file | ไม่ใช่ไฟล์ .glb
Only glTF 2.0 files work | ใช้ได้เฉพาะไฟล์ glTF 2.0
The file is cut off | ไฟล์ขาด ไม่ครบ
Export it again without Draco compression | ส่งออกใหม่โดยไม่บีบอัดแบบ Draco
It needs "{0}", which the game does not support | ไฟล์ต้องใช้ "{0}" ซึ่งเกมนี้ไม่รองรับ
Everything must be inside the one .glb file | ทุกอย่างต้องอยู่ในไฟล์ .glb ไฟล์เดียว
It has bones; only still objects work | โมเดลมีกระดูก ใช้ได้เฉพาะของที่ไม่ขยับ
It has too many points | จุดมากเกินไป
There is no scene in it | ในไฟล์ไม่มีฉาก
It has {0} objects; join them into fewer | มีวัตถุ {0} ชิ้น รวมให้น้อยลงก่อน
Only plain triangles work | ใช้ได้เฉพาะสามเหลี่ยมธรรมดา
It has {0} triangles; at most {1} work | มี {0} สามเหลี่ยม ใช้ได้ไม่เกิน {1}
It has {0} separate materials or parts; at most {1} work | มีวัสดุหรือชิ้นแยก {0} อัน ใช้ได้ไม่เกิน {1}
It has {0} pictures; at most {1} work | มีรูป {0} รูป ใช้ได้ไม่เกิน {1}
Pictures must be PNG or JPEG | รูปต้องเป็น PNG หรือ JPEG
It has a picture of {0}; at most {1}×{2} works | มีรูปขนาด {0} ใช้ได้ไม่เกิน {1}×{2}

## what styles and gear say
Balanced street brawler. | นักสู้ข้างถนน สมดุลทุกด้าน
Fast and technical, but fragile. | เร็วและเทคนิคดี แต่บอบบาง
Slow, sturdy powerhouse. | ช้า อึด และหมัดหนัก
Mind over muscle: weak fists, endless MP. | ใช้จิตแทนกำลัง หมัดเบา แต่ MP แทบไม่หมด
Quick hands and a trick for every item. | มือไว มีลูกเล่นกับไอเทมทุกชิ้น
Combo Finisher | ปิดคอมโบ
3rd hit of light combo deals +15% damage. | ตีเบาครั้งที่ 3 แรงขึ้น 15%
Triple Jump | กระโดดสามจังหวะ
Can jump twice more in mid-air; the others only once. | กระโดดกลางอากาศได้อีก 2 ครั้ง คนอื่นได้แค่ครั้งเดียว
Heavy Fortitude | อึดเกินคน
Ignores stagger on the first hit taken while charging heavy attacks. | ระหว่างง้างท่าหนัก โดนตีครั้งแรกไม่ชะงัก
Mana Surge | พลังจิตล้น
MP regenerates 50% faster (+4.5 MP/sec). | MP ฟื้นเร็วขึ้น 50% (+4.5 ต่อวินาที)
Resourceful | รู้จักใช้ของ
Deals +25% damage when throwing items. 30% faster item pick-up/use. | ปาไอเทมแรงขึ้น 25% เก็บและใช้ไอเทมเร็วขึ้น 30%
+5% Fire Dmg | ดาเมจไฟ +5%
+5% Ice Dmg, chills on hit | ดาเมจน้ำแข็ง +5% โดนแล้วช้าลง
+5% Crit / Speed | คริติคอลและความเร็ว +5%
Ground-shaking fists. Breaks guards and launches crowds. | หมัดสะเทือนพื้น ทุบเกราะแตกและซัดคนกระเด็นทั้งวง
Wide, quick cuts and blink strikes. | ฟันกว้างและไว พุ่งทะลุในพริบตา
Homing bolts, frost trails and meteors. | ลูกพลังตามตัว ทางน้ำแข็ง และอุกกาบาต
Burning claws that keep hurting after the hit. | กรงเล็บไฟ โดนแล้วยังไหม้ต่อ
Lightning-fast kicks that leave the target twitching. | ลูกเตะไวเหมือนสายฟ้า โดนแล้วชา
Slow, crushing cuts that chill and freeze. | ฟันช้าแต่หนัก ทำให้หนาวจนแข็ง
Hooks victims in and drinks the damage back as HP. | เกี่ยวเข้ามาแล้วดูดดาเมจคืนเป็นเลือด
Light on the feet: feathers, glides and judgement from above. | ตัวเบา ใช้ขนนก ร่อน และพิพากษาจากฟ้า
The art of eight limbs, wrapped in golden fire. | ศิลปะแปดอาวุธ ห่อด้วยไฟสีทอง
Drift in, swing the deck, drift out. | ไถลเข้า เหวี่ยงบอร์ด แล้วไถลออก
Keeps everybody at a distance. The recoil is a feature. | กันทุกคนให้อยู่ห่าง แรงถีบคือจุดขาย
Turns the bass up until everybody leaves the stage. | เร่งเบสจนทุกคนต้องลงจากเวที
Goes straight through any guard. | เจาะทะลุทุกการป้องกัน
Pok pok! Pounds the floor, and whoever stands on it. | โป๊กๆ! ตำทั้งพื้นและคนที่ยืนอยู่บนพื้น
Hot food, delivered to the face. Five stars guaranteed. | อาหารร้อนๆ ส่งถึงหน้า รับประกันห้าดาว
Rides the Sanam Luang wind and cuts with its string. | ลอยตามลมสนามหลวง แล้วตัดด้วยสายว่าว
Yi Peng wishes that go off when they land. | คำขอพรยี่เป็ง ตกถึงพื้นเมื่อไรระเบิดเมื่อนั้น
The river guardian strikes for you and lights the Mekong fireballs. | ผู้พิทักษ์แม่น้ำฉกแทนคุณ และจุดบั้งไฟพญานาค
The most feared weapon of every Thai mother. | อาวุธที่น่ากลัวที่สุดของแม่ทุกบ้าน
Ready for the rainy season. The duck is included. | พร้อมรับหน้าฝน แถมเป็ดด้วย
Serve, set, roll spike. The ball never touches the ground. | เสิร์ฟ ชง ฟาด ลูกไม่เคยแตะพื้น
Where to, boss? Straight through everybody. | ไปไหนพี่? ทางตรงผ่านกลางทุกคน
Slow, heavy and very hard to argue with. | ช้า หนัก และไม่มีใครกล้าเถียง
The dance of Himmapan forest, one kick for every feather. | ระบำป่าหิมพานต์ ขนหนึ่งเส้นต่อหนึ่งเตะ
Three Bang Fai rockets and a very short fuse. | บั้งไฟสามบั้งกับชนวนที่สั้นมาก
Every soi has one that hums. This one is angry. | ทุกซอยมีลูกที่ดังหึ่งๆ แต่ลูกนี้กำลังโมโห
A truck engine, a long shaft and no brakes at all. | เครื่องรถบรรทุก เพลายาว และไม่มีเบรกเลย
Small fish, huge fins, no patience. | ตัวเล็ก ครีบใหญ่ ความอดทนเป็นศูนย์
Two hundred rubber bands under each foot. Boing. | หนังยางข้างละสองร้อยเส้น ดึ๋ง
Mind the gap. The train does not mind you. | โปรดระวังช่องว่าง เพราะขบวนนี้ไม่ระวังให้
The old hunters never said it wore a charm. | พรานเฒ่าไม่เคยบอกว่ามันห้อยเครื่องราง
Luck for the shops, firecrackers for everyone else. | โชคลาภให้ร้านค้า ประทัดให้คนอื่น
High heat, a quick wrist and no apologies. | ไฟแรง ข้อมือไว ไม่มีคำขอโทษ
Keeps the soi clean. You are the litter. | ซอยต้องสะอาด และคุณคือขยะ
Sit, wait, hook. Tonight the prawn is bigger than you. | นั่ง รอ เกี่ยว คืนนี้กุ้งตัวใหญ่กว่าคุณ
Ring the bell and the whole soi comes running. | สั่นกระดิ่งทีเดียว วิ่งมาทั้งซอย
Number 3 is the only setting anybody uses. | ไม่มีใครกดเบอร์อื่นนอกจากเบอร์ 3
Twenty baht each. The pop is free. | ลูกละยี่สิบ เสียงโป้งแถมฟรี
Straight from the ice factory, already melting. | ส่งตรงจากโรงน้ำแข็ง และเริ่มละลายแล้ว
World peace, delivered heel first. | สันติภาพของโลก ส่งด้วยส้นก่อน
Hand painted, waterproof and very rude to heads. | วาดมือ กันน้ำ และไม่เกรงใจหัวใคร
Three strings, one speaker, the whole village dancing. | สามสาย หนึ่งลำโพง ฟ้อนกันทั้งหมู่บ้าน
Made to be swung from the back of an elephant. | ทำมาให้ฟันจากบนหลังช้าง
He yawns stars and moons. You only get the three points. | หาวเป็นดาวเป็นเดือน แต่คุณได้แค่สามแฉก
It guarded a temple gate for two hundred years. It is bored. | เฝ้าประตูมาสองร้อยปี เบื่อเต็มทีแล้ว
The lamp is lit. The shadows choose who plays the villain. | จุดตะเกียงแล้ว เงาจะเลือกเองว่าใครเป็นตัวร้าย
Clack. Clack. The whole alley knows you are coming. | ก๊อก แก๊ก รู้กันทั้งตรอกว่าคุณมาแล้ว
Paid per match. The referee saw nothing. | รับค่าตัวเป็นแมตช์ กรรมการไม่เห็นอะไรทั้งนั้น

## names of moves
Megaton Punch | หมัดเมกะตัน
Shoulder Charge | ไหล่กระแทก
Ground Slam | ทุบพื้น
Meteor Drop | ดาวตก
Titan Quake | ไททันสะเทือนดิน
Phantom Cut | ฟันเงา
Phantom Return | ฟันเงาย้อน
Phantom Spiral | เงาหมุนวน
Iai Slash | ชักดาบฟัน
Blink Thrust | แทงพริบตา
Crescent Wave | คลื่นจันทร์เสี้ยว
Helm Breaker | ผ่าหมวก
Thousand Cuts | พันคมดาบ
Staff Jab | แทงคทา
Staff Sweep | กวาดคทา
Staff Smash | ฟาดคทา
Magic Bolt | ลูกเวท
Frost Slide | ไถลน้ำแข็ง
Fireball | ลูกไฟ
Arcane Barrage | ห่าเวท
Meteor Shower | ฝนอุกกาบาต
Fire Claw | กรงเล็บไฟ
Blaze Tackle | พุ่งชนเพลิง
Ignis Burst | ระเบิดเพลิง
Flame Dive | ดิ่งเพลิง
Crimson Cataclysm | หายนะสีเลือด
Lightning Kick | เตะสายฟ้า
Bolt Slide | สไลด์อัสนี
Storm Stomp | กระทืบพายุ
Thunder Drop | ฟ้าผ่าลงมา
Lightning Storm | พายุสายฟ้า
Glacial Cleave | ผ่าธารน้ำแข็ง
Frost Charge | พุ่งเหมันต์
Ice Wave | คลื่นน้ำแข็ง
Avalanche Drop | หิมะถล่ม
Glacier Eruption | ภูเขาน้ำแข็งปะทุ
Reaper Pull | เคียวเกี่ยว
Bat Dash Slash | ค้างคาวพุ่งฟัน
Blood Siphon | ดูดเลือด
Guillotine Arc | กิโยตินหมุน
Blood Feast | งานเลี้ยงเลือด
Feather Blade | ใบมีดขนนก
Heavenly Glide | ร่อนสวรรค์
Divine Ray | ลำแสงเทพ
Ascent & Strike | ทะยานฟาด
Divine Judgement | พิพากษาสวรรค์
Elbow Strike | ศอกตี
Tiger Knee | เข่าเสือ
Chorake Fad Hang | จระเข้ฟาดหาง
Khao Loi | เข่าลอย
Hanuman Thwai Waen | หนุมานถวายแหวน
Board Spin | เหวี่ยงบอร์ด
Turbo Drift | ดริฟต์เทอร์โบ
Repulsor Shock | คลื่นผลัก
Aerial Grind | ไถกลางอากาศ
Hyper Drift Crash | ไฮเปอร์ดริฟต์ชน
Plasma Shot | ยิงพลาสม่า
Recoil Blast | ยิงถีบหลัง
Plasma Mortar | ปืนครกพลาสม่า
Propulsion Blast | ยิงพุ่งตัว
Hyper Plasma Beam | ลำแสงไฮเปอร์พลาสม่า
Bass Shock | เบสกระแทก
Audio Beat Rush | พุ่งตามบีต
Amplified Bass | เบสขยาย
Beat Drop | ดรอปบีต
Subwoofer Blast | ซับวูฟเฟอร์ระเบิด
Drill Pierce | สว่านเจาะ
Drill Charge | สว่านพุ่ง
Ground Drill | เจาะพื้น
Drill Spiral Dive | สว่านดิ่งหมุน
Mega Drill Rush | เมกะสว่านรัว
Pok Pok | โป๊กๆ
Kitchen Rush | ครัวไฟลุก
Chilli Splash | พริกกระเด็น
Mortar Drop | ครกหล่น
Tam Pu Plara | ตำปูปลาร้า
Hot Delivery | ส่งร้อนๆ
Express Lane | ช่องทางด่วน
Siren Alert | ไซเรนดัง
Bulk Order | ออเดอร์เหมา
Order Overload | ออเดอร์ล้น
String Cut | สายป่านตัด
Kite Swoop | ว่าวโฉบ
Wind Blade | ใบมีดลม
Gliding Gale | ร่อนตามลม
Sanam Luang Gale | พายุสนามหลวง
Drifting Light | แสงล่องลอย
Warm Updraft | ลมร้อนยกตัว
Falling Wish | คำขอร่วงหล่น
Lantern Drop | โคมร่วง
Yi Peng Night | คืนยี่เป็ง
Naga Strike | นาคฉก
Mekong Rush | โขงเชี่ยว
River Wave | คลื่นแม่น้ำ
Naga Dive | นาคดำดิ่ง
Naga Fireballs | บั้งไฟพญานาค
Slipper Slap | ตบด้วยแตะ
Flying Flip-Flop | แตะบิน
Double Slap | ตบสองที
Sole Stomp | กระทืบพื้นแตะ
Flip-Flop Storm | พายุรองเท้าแตะ
Rubber Kick | เตะบูตยาง
Flood Slide | สไลด์น้ำท่วม
Puddle Jump | โดดแอ่งน้ำ
Cannonball | ทิ้งตัวลงน้ำ
Soi Flood | น้ำท่วมซอย
Power Serve | เสิร์ฟหนัก
Roll Spike | ฟาดหลัง
Triple Set | ชงสามจังหวะ
Sunback Smash | ซันแบ็กฟาด
Net Smash | ตบหน้าเน็ต
Wheelie Kick | ยกล้อเตะ
Tuk-Tuk Ram | ตุ๊กตุ๊กชน
Horn Blast | บีบแตรสนั่น
Drift Drop | ดริฟต์ลงพื้น
Soi Race | ซิ่งซอย
Tusk Kick | เตะงางัด
War Elephant Charge | ช้างศึกพุ่งชน
Earth Stomp | กระทืบดิน
Falling Elephant | ช้างหล่น
Musth Rampage | ช้างตกมัน
Swan Kick | เตะหงส์
Himmapan Dance | ระบำหิมพานต์
Golden Plume | ขนนกทอง
Heaven Descent | ลงจากสวรรค์
Himmapan Forest | ป่าหิมพานต์
Rocket Salute | ยิงสลุต
Lift-Off Ram | จุดชนวนชน
Triple Fuse | สามชนวน
Rocket Rain | ฝนบั้งไฟ
Rocket Festival | งานบุญบั้งไฟ
Loose Wire | สายไฟหลุด
Power Surge | ไฟกระชาก
High Voltage | ไฟแรงสูง
Short Circuit | ไฟช็อต
Soi Blackout | ไฟช็อตทั้งซอย
Propeller Swing | เหวี่ยงใบพัด
Canal Throttle | บิดหมดคลอง
Rooster Tail | น้ำแตกท้ายเรือ
Propeller Chop | ใบพัดสับ
Khlong Racer | ซิ่งคลอง
Fin Slash | ครีบฟัน
Rival Rush | พุ่งใส่คู่กัด
Fin Crescent | ครีบจันทร์เสี้ยว
Fin Whirl | สะบัดครีบ
Betta Flare | ปลากัดพอง
Snap Kick | เตะดีด
Spring Kick | สปริงถีบ
Rubber Shot | ดีดหนังยาง
Boing Stomp | เด้งกระทืบ
Deung Dueng | เด้งดึ๋ง
Platform Kick | เตะริมชานชาลา
Rail Slide | ไถลราง
Third Rail | รางไฟฟ้า
Terminal Stop | สุดสาย
Express Line | ขบวนด่วน
Raking Kick | เตะข่วน
Tiger Pounce | เสือตะครุบ
Jungle Roar | คำรามป่า
Night Leap | กระโจนราตรี
Night of the Hunt | คืนล่าเหยื่อ
Drumbeat Kick | เตะตามกลอง
Lion Leap | สิงโตกระโจน
Firecracker Toss | โยนประทัด
Lucky Landing | ลงจอดรับโชค
Yaowarat New Year | ตรุษจีนเยาวราช
Hot Wok | กระทะร้อน
Kitchen Charge | บุกครัว
Toss and Turn | กระดกกระทะ
Wok Drop | กระทะหล่น
Red-Fire Stir-Fry | ผัดไฟแดง
Wide Sweep | กวาดวงกว้าง
Broom Rush | ไม้กวาดพุ่ง
Dust Cloud | ฝุ่นตลบ
Roof Sweep | กวาดหยากไย่
Sweep the Whole Soi | กวาดทั้งซอย
Hook and Reel | เกี่ยวแล้วกรอ
Cast Off | เหวี่ยงเบ็ด
Live Bait | เหยื่อเป็นๆ
Pond Splash | กุ้งกระโดดบ่อ
Giant River Prawn | กุ้งแม่น้ำยักษ์
Cold Scoop | ตักเย็นๆ
Tub Slide | ถังไถล
Three Scoops | สามลูก
Dropped Cone | ไอติมหล่น
Ring the Bell | สั่นกระดิ่ง
Number 1 | เบอร์ 1
Tailwind | ลมส่งหลัง
Number 2 | เบอร์ 2
Downdraft | เป่าลงพื้น
Number 3 | เบอร์ 3
Pop! | โป้ง!
Floating Bump | ลอยชน
Dart Game | ปาลูกโป่ง
Balloon Bombs | ลูกโป่งระเบิด
Let Them All Go | ปล่อยหมดพวง
Blade Kick | เตะคมน้ำแข็ง
Black Ice | พื้นลื่น
Ice Spray | สาดเกล็ดน้ำแข็ง
Figure Drop | หมุนตัวลงพื้น
Shaved Ice | น้ำแข็งไส
Runway Kick | เตะบนรันเวย์
Signature Spin | หมุนตัวประจำตัว
Sparkle Wave | โบกมือประกาย
Heel Drop | ทิ้งส้น
Mong Long! | มงลง!
Open Wide | กางร่ม
Umbrella Thrust | แทงร่ม
Spinning Canopy | ร่มหมุน
Parasol Glide | ร่มร่อน
Umbrella Storm | พายุร่ม
Power Chord | คอร์ดหนัก
Stage Slide | สไลด์หน้าเวที
Isan Riff | ลายพิณอีสาน
Encore | เอาอีก
Mor Lam Sing | หมอลำซิ่ง
Long Reach | ฟันสุดง้าว
Cavalry Lunge | ทัพช้างพุ่ง
Banner Wave | โบกธงศึก
Howdah Drop | โดดจากหลังช้าง
Elephant Duel | ยุทธหัตถี
Three Points | แทงสามแฉก
Leap to Longka | เหาะไปลงกา
Star Yawn | หาวเป็นดาวเป็นเดือน
Mountain Drop | ทุ่มภูเขา
Many Hanumans | หนุมานแยกร่าง
Gatekeeper | ยักษ์เฝ้าประตู
Giant Stride | ก้าวยักษ์
Temple Tremor | ลานสะเทือน
Falling Guardian | ยักษ์หล่น
Giant Against Giant | ยักษ์ปะทะยักษ์
Puppet Strike | ตัวหนังพุ่ง
Behind the Screen | หลังจอหนัง
Stolen Shadow | เงาตามตัว
Shadow Drop | เงาร่วง
The Show Begins | เปิดจอหนัง
Clack Kick | เตะก๊อก
Heel Clap | กระแทกส้น
Alley Echo | เสียงสะท้อนตรอก
Clog Drop | เกี๊ยะหล่น
Gok Gaek | ก๊อกแก๊กทั้งตรอก
Through Ball | แทงทะลุช่อง
Studs Up | สไลด์เสียบ
Step-Over Shot | สับขาแล้วยิง
Bicycle Kick | จักรยานอากาศ
Free Kick | ฟรีคิก
Jab | หมัดแย็บ
Cross | หมัดตรง
Rising Kick | เตะเสย
Power Smash | ทุบเต็มแรง
Air Kick | เตะกลางอากาศ
Axe Drop | ส้นขวาน
Slide Kick | สไลด์เตะ
Flying Knee | เข่าลอยพุ่ง
Counter | สวนกลับ
Amp Shot | ปล่อยพลัง
Guard Crusher | ทุบเกราะ
Knockback Burst | ระเบิดผลัก
Hook | หมัดฮุก
Roundhouse Kick | เตะตวัด
Running Straight | วิ่งต่อย
Overhead Smash | ทุบเหนือหัว
Kunai Slash | ฟันคุไน
Spin Kick | หมุนตัวเตะ
Backflip Strike | ตีลังกาเตะ
Shadow Kick | เตะเงา
Iron Backhand | หลังมือเหล็ก
Shield Bash | โล่กระแทก
Shoulder Tackle | ไหล่ชน
Ground Pound | กระแทกพื้น
Psy Shock | ช็อกจิต
Telekinetic Push | ผลักด้วยจิต
Psy Burst | จิตระเบิด
Mental Wave | คลื่นจิต
Gravity Blast | แรงโน้มถ่วงระเบิด
Knife Jab | แทงมีด
Sweep Kick | เตะกวาด
Judo Throw | ทุ่มยูโด
Shadow Trip | ขัดขาเงา
Backstab Strike | แทงข้างหลัง
`,iE=String.raw`
## ranked for four, duels
bot | บอท
You enter ranked and duels alone. Leave the party first | แรงก์และดวลเข้าได้ทีละคน ออกจากปาร์ตี้ก่อน
Your last match is not over yet. Wait for it to end, then try again | นัดก่อนยังไม่จบ รอให้จบก่อนแล้วลองใหม่
You have fought all {0} duels of today. Come back tomorrow | วันนี้ดวลครบ {0} นัดแล้ว มาใหม่พรุ่งนี้
You did not enter your last match. Wait {0} more seconds | นัดก่อนคุณไม่ได้เข้าสนาม รออีก {0} วินาที
Connecting to the server, try again in a moment | กำลังต่อเซิร์ฟเวอร์ ลองใหม่อีกสักครู่
Nobody dueled in the last round | รอบที่แล้วไม่มีใครดวล
Nobody has dueled in this round. Be the first | ยังไม่มีใครดวลในรอบนี้ เป็นคนแรกได้เลย
Round {0} to {1} | รอบ {0} ถึง {1}
Duel | ดวล
Place {0} | ที่ {0}
Looking for players | กำลังหาผู้เล่น
It starts as soon as there are 4. After {0} seconds, bots take the places that are left | ครบ 4 คนแล้วเริ่มทันที ถ้ารอครบ {0} วินาทีแล้วยังไม่ครบ บอทจะลงแทนที่ว่าง
Find a duel | หาคู่ดวล
Enter ranked | เข้าแรงก์
Played {0} | แข่ง {0} นัด
1st place {0} times | เป็นที่หนึ่ง {0} ครั้ง
Let a bot use my name and character in ranked when players are missing | ให้บอทใช้ชื่อและตัวละครของฉัน ลงแรงก์ตอนที่ผู้เล่นไม่ครบ
Your points do not change, and everybody sees that it is a bot | แต้มของคุณไม่เปลี่ยน และทุกคนเห็นว่าเป็นบอท
4 players, everybody for themselves. Gear is +0 for all, no items | สู้กัน 4 คน ตัวใครตัวมัน อุปกรณ์ +0 เท่ากัน ไม่มีไอเทม
Places 1 and 2 gain points, places 3 and 4 lose points | ที่ 1 กับ 2 ได้แต้ม ที่ 3 กับ 4 เสียแต้ม
Finishing ahead of a bot is worth half | อยู่เหนือบอทได้แต้มครึ่งเดียว
Board of the week: places 1 to 4 get {0} points, half when the others are all bots | ตารางสัปดาห์: ที่ 1 ถึง 4 ได้ {0} แต้ม ถ้ามีแต่บอทได้ครึ่งเดียว
Leaving, or being gone for more than 20 seconds, puts you last | ออกหรือหลุดเกิน 20 วินาทีได้ที่สุดท้าย
After {0} matches a day with the same person, points between you two do not count | เจอคนเดิมเกิน {0} นัดต่อวัน แต้มระหว่างสองคนนั้นไม่คิด
left today | เหลือวันนี้
1 on 1 against real people only. Gear is +0 for both, no items | 1 ต่อ 1 กับคนจริงเท่านั้น อุปกรณ์ +0 เท่ากัน ไม่มีไอเทม
Wins are counted in rounds of {0} days. More wins stand higher; if equal, fewer losses | นับจำนวนชนะ รอบละ {0} วัน ใครชนะมากกว่าอยู่บน ถ้าเท่ากันดูว่าใครแพ้น้อยกว่า
{0} duels a day, counted when the fight really begins | ดวลได้วันละ {0} นัด นับเมื่อเริ่มสู้จริง
Leaving, or being gone for more than 20 seconds, counts as a loss | ออกหรือหลุดเกิน 20 วินาทีนับเป็นแพ้
After {0} matches a day with the same person, the result does not count | เจอคนเดิมเกิน {0} นัดต่อวัน ผลไม่นับ
Duels count your wins in your account, so log in first | ดวลนับจำนวนชนะไว้ในบัญชี จึงต้องล็อกอินก่อน
This round | รอบนี้
Last round | รอบที่แล้ว
Duel 1 on 1 | ดวล 1 ต่อ 1
Ranked for 4 | แรงก์ 4 คน
Looking for ranked players {0} | หาผู้เล่นแรงก์ {0}
Looking for ranked players | หาผู้เล่นแรงก์
Looking for a duel {0} | หาคู่ดวล {0}
Ranked result: place {0} | ผลแรงก์: ได้ที่ {0}
{0} points | {0} แต้ม
The connection was lost, reconnecting… After 20 seconds you are placed last | การเชื่อมต่อหลุด กำลังต่อกลับ… ถ้าเกิน 20 วินาทีจะได้ที่สุดท้าย
Leave the fight (last place) | ออกจากสนาม (ได้ที่สุดท้าย)
Play ranked again | เล่นแรงก์ต่อ
All {0} duels of today are done | วันนี้ดวลครบ {0} นัดแล้ว
This round: {0} won, {1} lost | รอบนี้ชนะ {0} แพ้ {1}
You have met this rival {0} times today, so this match does not count | เจอคนนี้ครบ {0} นัดของวันนี้แล้ว นัดนี้จึงไม่นับ
{0} duels left today | วันนี้ดวลได้อีก {0} นัด
You finished place {0} | ได้ที่ {0}
You have met everybody here {0} times today, so this match gives no points | เจอทุกคนในนัดนี้ครบ {0} นัดของวันนี้แล้ว นัดนี้จึงไม่คิดแต้ม
Your rival did not come in, so this match is off and does not count | คู่แข่งไม่ได้เข้ามา นัดนี้จึงยกเลิกและไม่นับ
You did not get in on time. A bot plays for you in this match, and your points stay the same | เข้าสนามไม่ทัน บอทลงแทนคุณในนัดนี้แล้ว แต้มของคุณไม่เปลี่ยน
All players found | ได้ผู้เล่นครบแล้ว
Ranked match | นัดแรงก์
Duel match | นัดดวล
Entering the stage. Gear is +0 for all, no items. Leaving now puts you last | กำลังเข้าสนาม อุปกรณ์ +0 เท่ากัน ไม่มีไอเทม ออกกลางคันได้ที่สุดท้าย
`,aE=String.raw`
## player pictures
My picture | รูปของฉัน
Choose | เลือกรูป
Draw | วาดเอง
Matches my class | ตามอาชีพ
My drawing | รูปที่วาดเอง
Draw my own | วาดรูปเอง
Man | ชาย
Woman | หญิง
{*0} man | {*0} ชาย
{*0} woman | {*0} หญิง
Hide pictures other players drew | ซ่อนรูปที่คนอื่นวาด
Show pictures other players drew | แสดงรูปที่คนอื่นวาด
Report picture | รายงานรูป
Not saved yet | ยังไม่ได้บันทึก
Your drawing is not saved yet | รูปที่วาดยังไม่ได้บันทึก
Keep drawing | วาดต่อ
Throw it away | ทิ้งรูปที่วาด
Drawing paper | กระดาษวาดรูป
Pen | ปากกา
Fill | เทสี
Eraser | ยางลบ
Undo | ย้อน
Redo | ทำซ้ำ
Clear | ล้าง
Outline | เส้นร่าง
Thin line | เส้นเล็ก
Medium line | เส้นกลาง
Thick line | เส้นใหญ่
Colour {0} | สี {0}
Pick any colour | เลือกสีเอง
Plain figure | โครงร่างเปล่า
Outline of {*0} | โครงร่าง {*0}
Save picture | บันทึกรูปนี้
Picture saved | บันทึกรูปแล้ว
Picture saved. It has a lot of detail, so it will look slightly blurred if you edit it again. | บันทึกรูปแล้ว แต่ภาพละเอียดมาก ถ้ากลับมาแก้ ภาพจะเบลอลงเล็กน้อย
Could not save: the browser storage is full | บันทึกไม่ได้ พื้นที่ของเบราว์เซอร์เต็ม
Could not save this picture | บันทึกรูปนี้ไม่ได้
Change picture | เปลี่ยนรูป
A player's picture | รูปของผู้เล่น
Remove this picture | ลบรูปนี้
Picture removed | ลบรูปแล้ว
The owner of the game removed this picture. Others see the one of your style instead. | เจ้าของเกมลบรูปนี้แล้ว คนอื่นจะเห็นรูปตามสไตล์แทน
`,oE=String.raw`
## the lobby
Dress up | แต่งตัว
Class | อาชีพ
Skin | สกิน
Gear | อุปกรณ์
Paint my own skin | แต่งสกินเอง
My skins | สกินของฉัน
Skins of the game | สกินของเกม
Invite friends | ชวนเพื่อน
Open a room and send the link to your friends. They tap it and are in the room, no login needed. | เปิดห้องแล้วส่งลิงก์ให้เพื่อน เพื่อนกดลิงก์ก็เข้าห้องได้เลย ไม่ต้องล็อกอิน
Open a private room | เปิดห้องส่วนตัว
Log in to keep a list of friends and to play many fights together as a party. | ถ้าล็อกอินจะเก็บรายชื่อเพื่อน และตั้งปาร์ตี้ไปเล่นด้วยกันหลายตาได้
Party | ปาร์ตี้
Party {0}/4 | ปาร์ตี้ {0}/4
Party leader | หัวหน้าปาร์ตี้
{0} friend requests | คำขอเป็นเพื่อน {0} คน
no answer yet | รอตอบ
Leave the party | ออกจากปาร์ตี้
Leave | ออก
You left the party | ออกจากปาร์ตี้แล้ว
4 players | 4 คน
1 vs 1 | 1 ต่อ 1
2 vs 2 | 2 ต่อ 2
No items | ไม่มีไอเทม
Practise with bots | ซ้อมกับบอท
Nobody has a room open now | ยังไม่มีคนเปิดห้องตอนนี้
Easy bots | บอทง่าย
Normal bots | บอทปานกลาง
Hard bots | บอทยาก
Easy | ง่าย
Normal | ปานกลาง
Hard | ยาก
Casual | ธรรมดา
Ranked | แรงก์
Duels | ดวล
Rooms and rankings | ห้องและการจัดอันดับ
Looking for open rooms… | กำลังดูห้องของคนอื่น…
fighting | กำลังสู้
full | เต็ม
too small | ที่ว่างไม่พอ
No room has enough places for your party. Open your own. | ยังไม่มีห้องที่ว่างพอสำหรับปาร์ตี้ สร้างห้องเองได้เลย
Create room | สร้างห้อง
Enter code | ใส่รหัส
Only the party leader picks a room | หัวหน้าปาร์ตี้เป็นคนเลือกห้อง
Bot | บอท
Bot strength: {*0} | ความเก่งของบอท: {*0}
Not available right now | ใช้ไม่ได้ในตอนนี้
Ranked keeps your points in your account, so log in first. | แรงก์เก็บแต้มไว้ในบัญชี จึงต้องล็อกอินก่อน
Duels count your wins in your account, so log in first. | ดวลนับจำนวนชนะไว้ในบัญชี จึงต้องล็อกอินก่อน
Could not load this now | ดูข้อมูลไม่ได้ตอนนี้
Stop {0} | หยุดหา {0}
Play ranked | เข้าแรงก์
Find a duel | หาคู่ดวล
You enter alone. Leave the party first. | เข้าได้ทีละคน ออกจากปาร์ตี้ก่อน
4 players, 30 seconds at most | ตะลุมบอน 4 คน รอไม่เกิน 30 วินาที
That was all for today. Come back tomorrow. | วันนี้ครบแล้ว มาใหม่พรุ่งนี้
Real people only, no bots | เจอคนจริงเท่านั้น ไม่มีบอท
{0} points | {0} แต้ม
{0} points to {*1} | อีก {0} แต้มถึง{*1}
Highest tier | ชั้นสูงสุด
No. {0} this week | อันดับ {0} สัปดาห์นี้
No fight yet this week | สัปดาห์นี้ยังไม่ได้แข่ง
Leaderboard | ดูตารางอันดับ
wins | ชนะ
place | อันดับ
left today | เหลือวันนี้
This round ends in {0} days | รอบนี้จบในอีก {0} วัน
4-Player Brawl | ตะลุมบอน 4 คน
Every one for themselves | ตัวใครตัวมัน
Team 2 vs 2 | ทีม 2 ต่อ 2
Your partner takes no damage | ตีเพื่อนไม่เจ็บ
Just the two of you | สู้กันสองคน
Practice | โหมดฝึกฝน
Try moves and combos on a dummy | ลองท่าและคอมโบกับหุ่น
Custom | กำหนดเอง
Choose stage, bots and items | เลือกด่าน บอท และไอเทมเอง
Party of {0} is too big | ปาร์ตี้ {0} คน ใหญ่เกินไป
Alone only | เล่นคนเดียวเท่านั้น
Shop | ร้านค้า
Upgrade | อัปเกรด
Missions | ภารกิจ
Chat | แชต
Waiting for the leader | รอหัวหน้าเริ่ม
Start with party | เริ่มกับปาร์ตี้
Play now | เล่นทันที
Settings | ตั้งค่า
Sound effects | เสียงเอฟเฟกต์
Music | เพลง
Language | ภาษา
Controls | ปุ่มควบคุม
Change | ตั้งค่า
Account | บัญชี
Manage account | จัดการบัญชี
Profile | โปรไฟล์
Change picture | เปลี่ยนรูป

## the first lesson
New here? | เพิ่งมาครั้งแรก?
Learn to play, takes about 2 minutes | เรียนวิธีเล่น ใช้เวลาราว 2 นาที
Tutorial | สอนเล่น
No tutorial | ไม่ต้องสอน
How to play | วิธีเล่น
Skip this one | ข้ามข้อนี้
Well done! | เยี่ยมมาก!
Walk | เดิน
Press the direction keys to walk around | กดปุ่มทิศเพื่อเดินไปรอบๆ
Drag the stick on the left to walk around | ลากจอยด้านซ้ายเพื่อเดินไปรอบๆ
Dash | พุ่ง
Dash away or at somebody. Tapping a direction twice works too | พุ่งหนีหรือพุ่งเข้าหา กดทิศเดิมสองครั้งเร็วๆ ก็ได้
Tap Dash to get away or close in fast | กดปุ่มพุ่งเพื่อหนีหรือเข้าหาเร็วๆ
Double jump | กระโดดสองจังหวะ
Jump, then press again in mid-air | กระโดด แล้วกดซ้ำตอนอยู่กลางอากาศ
Light combo | คอมโบตีเบา
Walk up to the dummy and land {0} hits in a row | เดินเข้าไปใกล้หุ่น แล้วตีให้โดน {0} ครั้งติดกัน
Heavy attack | ตีหนัก
Slower, but strong, and it sends them flying | ช้ากว่า แต่แรงและตีกระเด็นไกล
Guard | ป้องกัน
Hold it while the dummy strikes. Block 2 times | กดค้างไว้ตอนหุ่นตีมา กันให้ได้ 2 ครั้ง
Special move | ท่าพิเศษ
Hold Guard and press an attack. It uses the blue MP bar | กดป้องกันค้าง แล้วกดตี ใช้หลอด MP สีฟ้า
Hold Guard and slide your finger to an attack. It uses the blue MP bar | กดป้องกันค้าง แล้วลากนิ้วไปปุ่มตี ใช้หลอด MP สีฟ้า
Ultimate | ท่าไม้ตาย
The strongest one, costs a lot of MP. Get close to the dummy and press it | แรงที่สุด ใช้ MP เยอะ เข้าใกล้หุ่นแล้วกดเลย
Pick up and use | เก็บของมาใช้
Walk to the bat, press Light to pick it up, then again to swing | เดินไปที่ไม้เบสบอล กดตีเบาเพื่อเก็บ แล้วกดอีกทีเพื่อตี
Knock it off the stage | ตีให้ตกเวที
The dummy stands at the edge. Send it flying off | หุ่นยืนอยู่ริมเวที ตีให้กระเด็นตกไปเลย
Ready for the soi! | พร้อมลุยซอยแล้ว!
Guard just as a hit lands, then strike back at once = Counter | ป้องกันให้ตรงจังหวะที่โดนตี แล้วตีสวนทันที = Counter
Knocked off the stage? Jump again or dash to get back | โดนตีกระเด็นออกนอกเวที ให้กระโดดซ้ำหรือพุ่งกลับเข้ามา
To practise combos, practice mode lets you try every weapon | อยากซ้อมคอมโบ มีโหมดฝึกฝนให้ลองได้ทุกอาวุธ
Back to the lobby | กลับล็อบบี้
Once more | เรียนอีกรอบ
Try it against bots | ลองสู้กับบอทเลย
Change name | เปลี่ยนชื่อ
{0} online | ออนไลน์ {0} คน
## Helping out as a server
Friend of the soi | เพื่อนซอย
Guardian of the soi | ผู้พิทักษ์ซอย
Pillar of the soi | เสาหลักซอย
This browser does not come to the server's numbers. Reload the page, or use the latest Chrome or Edge | เบราว์เซอร์นี้คำนวณไม่ตรงกับเซิร์ฟเวอร์ ลองรีเฟรชหน้า หรือใช้ Chrome หรือ Edge รุ่นล่าสุด
This computer is too slow to run fights for others. Close heavy programs and try again | เครื่องนี้ช้าไปสำหรับรันแมตช์ให้คนอื่น ปิดโปรแกรมหนักๆ แล้วลองใหม่
No more helping today: the results of this computer were wrong several times. Try again tomorrow | วันนี้ช่วยต่อไม่ได้แล้ว เพราะผลจากเครื่องนี้ไม่ตรงหลายครั้ง ลองใหม่พรุ่งนี้
Players could not reach this computer several times. It rests for 10 minutes and then goes on by itself | ผู้เล่นต่อเข้าเครื่องนี้ไม่ได้หลายครั้ง พัก 10 นาทีแล้วจะลองใหม่ให้เอง
Leave this page open. When the owner of a room drops out, or for a duel, the game sends the fight to your computer. You do not have to play | เปิดหน้านี้ทิ้งไว้ เมื่อเจ้าของห้องหลุดหรือมีนัดดวล เกมจะส่งแมตช์มารันบนเครื่องคุณ คุณไม่ต้องเล่นเอง
Sends about 180 MB an hour for each fight | ใช้เน็ตขาออกราว 180 MB ต่อชั่วโมงต่อแมตช์
Close the page whenever you like: the fights move to another computer by themselves | ปิดหน้านี้เมื่อไรก็ได้ แมตช์จะย้ายไปเครื่องอื่นเอง
Your computer connects to the players directly. The game shows nobody a name or IP address, but somebody who can watch the network may find the address | เครื่องคุณต่อกับผู้เล่นโดยตรง เกมไม่แสดงชื่อหรือ IP ให้ฝ่ายไหนเห็น แต่คนที่ตรวจดูเครือข่ายเป็นอาจหา IP เจอ
Only a PC can help: a phone stops working when its screen is off | ช่วยได้เฉพาะบน PC เพราะมือถือหยุดทำงานเมื่อปิดจอ
Sign in to start helping | ล็อกอินก่อนเริ่มช่วย
Fights at the same time | จำนวนแมตช์พร้อมกัน
Stop helping | หยุดช่วย
Start helping | เริ่มช่วย
Testing this computer… | กำลังทดสอบเครื่อง…
Running {0} fights | กำลังรันอยู่ {0} แมตช์
Ready. Waiting for a fight from the server | พร้อมแล้ว รอแมตช์จากเซิร์ฟเวอร์
No badge yet | ยังไม่มีป้าย
{0} fights helped | ช่วยจบแล้ว {0} แมตช์
Counted today {0}/{1} | วันนี้นับแล้ว {0}/{1}
{0} more fights for the badge {*1} | อีก {0} แมตช์ได้ป้าย {*1}
A fight counts with at least 2 real players and more than 30 seconds | นับแมตช์ที่มีผู้เล่นจริงอย่างน้อย 2 คนและนานเกิน 30 วินาที
The central server has used {0}% of this month's data | เซิร์ฟเวอร์กลางใช้เน็ตของเดือนนี้ไปแล้ว {0}%
Be a server for others | ช่วยเป็นเซิร์ฟเวอร์
🛡 Be a server for others | 🛡 ช่วยเป็นเซิร์ฟเวอร์ให้คนอื่น
Helping with {0} fights | กำลังช่วย {0} แมตช์
Helping as a server | กำลังช่วยเป็นเซิร์ฟเวอร์
New badge: {*0} | ได้ป้ายใหม่: {*0}
One more fight helped, {0} in all. Thank you | ช่วยจบไปอีก 1 แมตช์ รวม {0} ขอบคุณนะ
Help without playing | ไม่เล่นก็ช่วยได้
Your computer runs fights of other players and you get a badge behind your name | ให้เครื่องคุณรันแมตช์ของคนอื่น แล้วได้ป้ายติดชื่อ
The server's data for this month is nearly used up, and this room would need the server. Let everybody in the room tick "Players' computers may be the server" and try again | เน็ตของเซิร์ฟเวอร์เดือนนี้ใกล้หมด ห้องนี้เริ่มไม่ได้เพราะต้องใช้เซิร์ฟเวอร์กลาง ให้ทุกคนในห้องติ๊ก "ให้เครื่องผู้เล่นเป็นเซิร์ฟเวอร์" แล้วลองใหม่
Helper's computer | เครื่องอาสา
Helper's computer · Ping {0} ms | เครื่องอาสา · ปิง {0} ms
Player's computer · Ping {0} ms | เครื่องผู้เล่น · ปิง {0} ms
Owner's computer | เครื่องเจ้าของห้อง
Owner's computer · Ping {0} ms | เครื่องเจ้าของห้อง · ปิง {0} ms
Central server · Ping {0} ms | เซิร์ฟเวอร์กลาง · ปิง {0} ms
This computer is the server · as late as your friends: {0} ms | เครื่องนี้เป็นเซิร์ฟเวอร์ · หน่วงเท่าเพื่อน {0} ms
Players' computers may be the server | ให้เครื่องผู้เล่นเป็นเซิร์ฟเวอร์
Fights run on players' computers | แมตช์รันบนเครื่องผู้เล่น
A fight runs on the computer of the room's owner. If that drops out it moves to a helper's computer, and else to the central server | แมตช์จะรันบนเครื่องเจ้าของห้อง ถ้าหลุดจะย้ายไปเครื่องอาสา แล้วจึงใช้เซิร์ฟเวอร์กลาง
In your own room your computer sends more data: about 25 MB an hour in a fight of two, about 130 MB in a fight of four | ถ้าคุณเป็นเจ้าของห้อง เครื่องคุณส่งเน็ตเพิ่มราว 25 MB ต่อชั่วโมงเมื่อสู้กันสองคน และราว 130 MB เมื่อสู้กันสี่คน
Players' computers connect directly. The game shows nobody an IP address, but somebody who can watch the network may find it | เครื่องผู้เล่นต่อถึงกันโดยตรง เกมไม่แสดง IP ให้ใครเห็น แต่คนที่ตรวจดูเครือข่ายเป็นอาจหาเจอ
If you say no, your fights use the central server | ถ้าไม่ตกลง แมตช์ที่มีคุณอยู่จะใช้เซิร์ฟเวอร์กลาง
Use the central server | ใช้เซิร์ฟเวอร์กลาง
OK | ตกลง

## effects
Effects | เอฟเฟกต์
Low | ต่ำ
High | สูง
The level you choose starts with the next fight | ระดับที่เลือกเริ่มใช้ในไฟต์ถัดไป
Measured: this device runs well up to the levels you can choose. Anything higher would stutter | เครื่องนี้วัดแล้วไหวถึงระดับที่เปิดให้เลือก ระดับที่สูงกว่านี้เกมจะกระตุก

## where a fight is seen from
Camera | มุมกล้อง
Whole stage | ทั้งเวที
Behind me | หลังตัว
Camera: whole stage | มุมกล้อง: ทั้งเวที
Camera: behind me | มุมกล้อง: หลังตัว
Drag on the picture to look around | ลากบนจอเพื่อหันกล้อง

## calling people into a room from the general chat
In this room | ในห้อง
You are in this room already | คุณอยู่ในห้องนี้แล้ว
Tapping my message leads into room {0} | ให้คนกดข้อความแล้วเข้าห้อง {0}

## sending somebody out of a room
The owner of the room has removed you | เจ้าของห้องเอาคุณออกจากห้องแล้ว
You cannot join this room: its owner has removed you | เข้าห้องนี้ไม่ได้ เพราะเจ้าของห้องเอาคุณออกไปแล้ว
Remove {0} from the room? | เอา {0} ออกจากห้องไหม
Remove {0} from the room | เอา {0} ออกจากห้อง
Remove from the room | เอาออกจากห้อง
{0} was removed | เอา {0} ออกแล้ว
They cannot join this room again. If you are friends, you can invite them back | เขาจะเข้าห้องนี้อีกไม่ได้ ถ้าเป็นเพื่อนกัน ชวนกลับเข้ามาใหม่ได้

## how much is played, for the owner
Players per day | จำนวนคนเล่น
{0} devices have the game open now | เปิดเกมอยู่ตอนนี้ {0} เครื่อง
Devices | เครื่องที่เข้า
Opened | เปิดเกม
Against bots | สู้บอท
Practice | ฝึก/สอนเล่น
Most at once | พร้อมกันมากสุด
Date | วันที่
Today | วันนี้
Totals for each day in Thailand. Devices where you are signed in are left out, except in the online and at-once columns | ยอดรวมต่อวันตามเวลาไทย ไม่รวมเครื่องที่คุณล็อกอินไว้ ยกเว้นช่องออนไลน์และช่องพร้อมกัน

## keeping the game on a phone
Install the game | ติดตั้งเกม
Install now | ติดตั้งเลย
The game gets an icon on your screen and opens full screen, sideways | เกมจะมีไอคอนบนหน้าจอ และเปิดเต็มจอแนวนอน
Tap the browser's Share button. If you do not see it, tap the three dots first | กดปุ่มแชร์ของเบราว์เซอร์ ถ้าไม่เห็นให้กดปุ่มจุดสามจุดก่อน
Scroll down and choose "Add to Home Screen" | เลื่อนลงแล้วเลือก "เพิ่มไปยังหน้าจอโฮม"
Tap "Add", then open the game from its icon | กด "เพิ่ม" แล้วเปิดเกมจากไอคอนบนหน้าจอ
Tap the browser's menu button. In Chrome it is the three dots at the top | กดปุ่มเมนูของเบราว์เซอร์ ใน Chrome คือจุดสามจุดที่มุมบน
Choose "Add to Home screen" or "Install app" | เลือก "เพิ่มลงในหน้าจอหลัก" หรือ "ติดตั้งแอป"
Tap "Install", then open the game from its icon | กด "ติดตั้ง" แล้วเปิดเกมจากไอคอนบนหน้าจอ
The app keeps its own save. Sign in to the same account in the app and your save comes along | แอปเก็บเซฟแยกจากเบราว์เซอร์ เปิดแอปแล้วล็อกอินบัญชีเดิม เซฟจะตามไป
The app keeps its own save. To go on with this one, sign in with Google here first, then again in the app | แอปเก็บเซฟแยกจากเบราว์เซอร์ ถ้าอยากเล่นต่อจากเซฟนี้ ล็อกอินด้วย Google ที่นี่ก่อน แล้วล็อกอินอีกครั้งในแอป
The window of a chat app cannot install the game. Open this link in Safari first | หน้าต่างของแอปแชตติดตั้งเกมไม่ได้ เปิดลิงก์นี้ใน Safari ก่อน
The window of a chat app cannot install the game. Open this link in Chrome first | หน้าต่างของแอปแชตติดตั้งเกมไม่ได้ เปิดลิงก์นี้ใน Chrome ก่อน
Could not copy. Hold the link and copy it yourself | คัดลอกไม่ได้ กดค้างที่ลิงก์แล้วคัดลอกเอง

## rooms that bots keep open
Ready to play | เล่นได้ทันที
Difficulty: {*0} | ความยาก: {*0}

## the shelves of the shop
Kinds of gear | หมวดอุปกรณ์
You own everything here | มีครบทุกชิ้นในหมวดนี้แล้ว
Put your gear on or upgrade it under "My Inventory". | ใส่หรืออัปเกรดอุปกรณ์ที่มีได้ที่ "ของของฉัน"

## a room
Room name (optional) | ชื่อห้อง (ไม่ใส่ก็ได้)
Room name | ชื่อห้อง
A room name cannot hold links or phone numbers | ชื่อห้องใส่ลิงก์หรือเบอร์โทรไม่ได้
Starting… | กำลังเริ่ม…
`,sE=`soi-smash.lang`,cE=/[\u0e00-\u0e7f]/,lE=/[A-Za-z]{2}/,uE=[`title`,`aria-label`,`placeholder`,`alt`,`data-t`],dE={th:`ไทย`,en:`English`},fE=[tE,nE,rE,iE,aE,oE].join(`
`).split(`
`).map(e=>e.trim()).filter(e=>e&&!e.startsWith(`## `)).map(e=>e.split(` | `)),pE=()=>({exact:new Map,shapes:[]}),mE={th:pE(),en:pE()},hE=new Map,gE=e=>e.split(/\{\*?\d\}/);function _E({exact:e,shapes:t},n,r){if(!/\{\*?\d\}/.test(n)){e.has(n)||e.set(n,r);return}let i=[...n.matchAll(/\{(\*?)(\d)\}/g)].map(e=>({n:e[2],look:!!e[1]})),a=gE(n),o=a.reduce((e,t)=>t.length>e.length?t:e),s=RegExp(`^${a.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`(.*?)`)}$`,`s`);t.push({re:s,names:i,long:o,to:r,dots:n.includes(` · `),weight:a.join(``).length})}function vE(e){for(let[t,n]of e)_E(mE.th,t,n),_E(mE.en,n,t);for(let e of Object.values(mE))e.shapes.sort((e,t)=>t.weight-e.weight);hE.clear()}vE(fE);function yE(e){let t=[],n=e=>{e&&typeof e==`object`&&(e.name&&e.nameTh&&t.push([e.name,e.nameTh]),Object.values(e).forEach(n))};n(e),vE(t)}function bE(e,t){if(!mE[t]||typeof e!=`string`||!(t===`th`?lE:cE).test(e))return e;let n=hE.get(t+e);if(n!=null)return n;let r=e.trim(),i=e.indexOf(r),a=function(e,t){if(e.startsWith(`· `)){let n=e.slice(2),r=bE(n,t);return r===n?null:`· ${r}`}let{exact:n,shapes:r}=mE[t],i=n.get(e);if(i!=null)return i;let a=e.includes(` · `);for(let n of r){if(!e.includes(n.long)||a&&!n.dots)continue;let r=n.re.exec(e);if(r)return n.names.reduce((e,{n,look:i},a)=>e.replace(i?`{*${n}}`:`{${n}}`,()=>i?bE(r[a+1],t):r[a+1]),n.to)}for(let n of[` · `,`, `,` — `,` / `,`: `,` `]){if(!e.includes(n)||n===` `&&e.length>24)continue;let r=e.split(n),i=r.map(e=>bE(e,t));if(i.some((e,t)=>e!==r[t]))return i.join(n)}return null}(r,t),o=a==null?e:e.slice(0,i)+a+e.slice(i+r.length);return hE.size>3e3&&hE.clear(),hE.set(t+e,o),o}var xE=()=>{try{return localStorage.getItem(sE)}catch{return null}},SE=typeof document>`u`||xE()===`as-is`?`as-is`:dE[xE()]?xE():`th`,CE=SE===`en`?`en-GB`:`th-TH`,wE=e=>bE(e,SE);function TE(e){try{localStorage.setItem(sE,e)}catch{return!1}return location.reload(),!0}var EE=[eb,tb,nb,rb,y6,h6],eD=1,tD=3,nD={BASE_URL:`./`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_ONLINE_URL:`wss://soi-smash.onrender.com/ws`};function rD(e=location){return nD.VITE_ONLINE_URL?nD.VITE_ONLINE_URL:nD.DEV?`ws://${e.hostname}:8787/ws`:`${e.protocol===`https:`?`wss`:`ws`}://${e.host}/ws`}var iD=class{constructor(e){this.ms=e,this.last=0,this.line=[]}run(e){if(!this.ms&&!this.line.length)return e();let t=performance.now();return this.last=Math.max(this.last,t+this.ms*(.95+Math.random()*.2)),this.line.push(e),setTimeout(()=>this.line.shift()(),this.last-t)}},aD=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],oD=2e3,sD=12e3,cD=5e3,lD=64e3,uD=()=>typeof RTCPeerConnection==`function`;function dD(e=navigator){if(!uD()||typeof Worker!=`function`||e.userAgentData?.mobile)return!1;let t=e.userAgent??``;return!/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(t)&&!(/Macintosh/.test(t)&&e.maxTouchPoints>1)}async function fD(e,t){return await e.setLocalDescription(t),e.iceGatheringState!==`complete`&&await new Promise(t=>{let n=setTimeout(t,oD);e.addEventListener(`icegatheringstatechange`,()=>{e.iceGatheringState===`complete`&&(clearTimeout(n),t())})}),e.localDescription.sdp}var pD=class{constructor(){this.readyState=0,this.why=null,this.pc=new RTCPeerConnection({iceServers:aD}),this.pc.onconnectionstatechange=()=>{let e=this.pc.connectionState;clearTimeout(this.shaky),e===`failed`||e===`closed`?this.end(this.readyState===eD?null:`blocked`):e===`disconnected`&&(this.shaky=setTimeout(()=>this.end(),cD))},this.patience=setTimeout(()=>{this.readyState!==eD&&this.end(`blocked`)},sD)}use(e){this.channel=e;let t=()=>{this.readyState||(clearTimeout(this.patience),this.readyState=eD,this.onopen?.())};e.onopen=t,e.onmessage=e=>{typeof e.data==`string`&&e.data.length<=lD&&this.onmessage?.(e)},e.onclose=()=>this.end(),e.readyState===`open`&&queueMicrotask(t)}get bufferedAmount(){return this.channel?.bufferedAmount??0}send(e){this.readyState===eD&&this.channel.readyState===`open`&&this.channel.send(e)}close(){this.channel?.close(),this.end()}end(e=null){this.readyState!==tD&&(this.readyState=tD,this.why=e,clearTimeout(this.patience),clearTimeout(this.shaky),setTimeout(()=>this.pc.close(),600),this.onclose?.())}};function mD(e,t){let n=new pD;return n.use(n.pc.createDataChannel(`game`,{ordered:!0})),(async()=>{let r=await fD(n.pc,await n.pc.createOffer()),i=await e.call(t,r);n.readyState!==tD&&await n.pc.setRemoteDescription({type:`answer`,sdp:i})})().catch(e=>n.end(typeof e==`string`?e:`blocked`)),n}async function hD(e){let t=new pD;t.pc.ondatachannel=e=>{t.channel||t.use(e.channel)};try{return await t.pc.setRemoteDescription({type:`offer`,sdp:e}),{line:t,sdp:await fD(t.pc,await t.pc.createAnswer())}}catch(e){throw t.end(`blocked`),e}}var gD=`soi-smash:account`,_D=`soi-smash:login`,vD=`soi-smash:save-aside`,yD=`soi_smash_profile`,bD=3e4,xD=12e4,SD=9e4,CD=[`customSkin`,`oldSkin`,`customBase`,`customSlot`,`customPortrait`,`customWear`,`customHat`,`customCloth`,`customShape`,`weaponLooks`],wD=e=>btoa(String.fromCharCode(...new Uint8Array(e))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=/g,``);function TD(e){let t=JSON.parse(JSON.stringify(e));for(let e of CD)delete t[e];return t}var ED=(e,t=null)=>({at:t,gold:e.gold??0,gems:e.gems??0,exp:e.exp??0,gear:e.ownedAccessories?.length??0,styles:e.ownedStyles?.length??0}),eO=class extends Error{constructor(e,t){super(e),this.code=e,this.more=t}},tO=class extends tw{constructor(e,{url:t=rD().replace(/^ws/,`http`).replace(/\/ws$/,``),storage:n=globalThis.localStorage,ask:r=(...e)=>fetch(...e),wait:i=bD}={}){super(),Object.assign(this,{profile:e,url:t,storage:n,ask:r,wait:i}),this.sync=`none`,this.choice=null,this.error=null,this.busy=null,e.on(`change`,()=>{this.player&&this.#o()})}get#e(){try{return JSON.parse(this.storage.getItem(gD))}catch{return null}}#t(e){try{e?this.storage.setItem(gD,JSON.stringify(e)):this.storage.removeItem(gD)}catch{}}get player(){return this.#e?.player??null}get token(){return this.#e?.token??null}get backup(){try{return JSON.parse(this.storage.getItem(vD))}catch{return null}}#n(e=this.sync){this.sync=e,this.emit(`change`,this)}async#r(e,t={},{keepalive:n=!1}={}){let r,i;try{let a=this.#e?.token;r=await this.ask(`${this.url}/api/${e}`,{method:`POST`,keepalive:n,body:JSON.stringify(t),headers:{"Content-Type":`application/json`,...a&&e!==`login`&&{Authorization:`Bearer ${a}`}},signal:AbortSignal.timeout(SD)}),i=await r.json()}catch{throw new eO(`unreachable`)}if(r.ok)return i;throw i?.error===`signed_out`&&this.#i(),new eO(i?.error??`trouble`,i)}#i(){clearTimeout(this.timer),this.timer=null,this.#t(null),this.choice=null,this.#n(`none`)}async ready(){for(let e=Date.now()+SD;;){try{let e=await this.ask(`${this.url}/api/config`,{signal:AbortSignal.timeout(2e4)});if(e.ok)return(await e.json()).login===!0}catch{}if(Date.now()>e)throw new eO(`unreachable`);await new Promise(e=>{setTimeout(e,2e3)})}}async begin(e){if(!globalThis.crypto?.subtle)throw new eO(`insecure`);if(!await this.ready())throw new eO(`off`);let t=wD(crypto.getRandomValues(new Uint8Array(32)));try{this.storage.setItem(_D,t)}catch{throw new eO(`storage`)}let n=wD(await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(t)));return`${this.url}/auth/google?${new URLSearchParams({proof:n,back:e})}`}static read(e){let t=new URLSearchParams(e.slice(1));return t.get(`login`)?{ticket:t.get(`login`)}:t.get(`login_error`)?{error:t.get(`login_error`)}:null}async finish({ticket:e,error:t}){let n=this.storage.getItem(_D);if(this.storage.removeItem(_D),this.error=t??null,t)this.#n();else{this.busy=`login`,this.#n();try{let{token:t,player:r}=await this.#r(`login`,{ticket:e,proof:n,name:this.profile.name});this.#t({token:t,player:r,n:null,text:null}),this.choice=null,await this.pull()}catch(e){this.error=e.code??`trouble`}finally{this.busy=null,this.#n()}}}async logout(e=!1){this.choice||await this.push().catch(()=>{}),this.player&&await this.#r(`logout`,{all:e}).catch(t=>{if(e)throw t}),this.#i()}async forget(){await this.#r(`forget`,{code:this.player.code}),this.#i()}#a(){return JSON.stringify(TD(this.profile))}#o(e=this.wait){this.timer??=setTimeout(()=>{this.timer=null,this.push().catch(()=>{})},e),this.timer.unref?.()}async pull(){if(!this.player)return;let e;try{e=await this.#r(`load`)}catch(e){throw this.player&&(this.#n(`later`),this.#o(xD)),e}let t=this.#e;if(!t)return;if(this.#t(t={...t,player:e.player}),e.n===t.n)return this.push();let n=e.save?JSON.stringify(e.save):null,r=this.#a();if(e.n===0)return this.#s(null,0,null);if((e.save.version??0)>(TD(this.profile).version??0))return this.#n(`old`);if(n===r||n===t.sent)return this.#t({...t,n:e.n,text:n,sent:null}),this.push();let{name:i}=this.profile,a=(e,t)=>JSON.stringify({...e,name:t});return eE(i)&&(a(e.save,i)===r||t.n!==null&&t.text===a(TD(this.profile),`Chibi`))||t.n!==null&&t.text===r?(this.#c(e.save,e.n),this.#n(`ok`)):this.#s(e.save,e.n,e.at)}#s(e,t,n){this.other={save:e,n:t},this.choice={cloud:e&&ED(e,n),here:ED(TD(this.profile))},this.#n(`choose`)}#c(e,t){let n=JSON.parse(JSON.stringify(this.profile)),r={...e};for(let e of CD)n[e]===void 0?delete r[e]:r[e]=n[e];e.skin===`custom`&&!n.customSkin&&(r.skin=n.skin),this.storage.setItem(yD,JSON.stringify(r)),this.profile.syncFromStorage(),this.#t({...this.#e,n:t,text:this.#a(),sent:null})}#l(e){try{this.storage.setItem(vD,JSON.stringify({at:Date.now(),save:e}))}catch{throw new eO(`storage`)}}async choose(e){if(!this.choice)return;let{save:t,n}=this.other,r=TD(this.profile);if(e===`here`)t&&this.#l(t),this.#t({...this.#e,n,text:null,sent:null});else{this.#l(r);let i=e===`cloud`?t:{...TD(new this.profile.constructor(this.profile.catalog,null)),name:r.name};this.#c(i,n),e===`new`&&this.#t({...this.#e,text:null})}this.choice=this.other=null,this.#n(`saving`),await this.push().catch(()=>{})}restore(){let e=this.backup;if(!e)return;this.#l(TD(this.profile));let t=this.#e;this.#c(e.save,t?.n??null),t?(this.#t({...t,text:null}),this.#o(0)):this.#t(null),this.#n()}async push({leaving:e=!1}={}){if(this.running)e||await this.running;else return this.running=this.#u(e).finally(()=>{this.running=null}),this.running}async#u(e){let t=this.#e,n=this.#a();if(t&&t.n!==null&&!this.choice&&this.sync!==`old`)try{if(!e&&this.profile.name!==t.player.name&&await this.#d(),n===t.text){this.#n(`ok`);return}this.#t({...this.#e,sent:n}),this.#n(`saving`);let{n:r}=await this.#r(`save`,{base:t.n,save:JSON.parse(n)},{keepalive:e});if(!this.player)return;this.#t({...this.#e,n:r,text:n,sent:null}),this.#n(`ok`),this.#a()!==n&&this.#o()}catch(e){if(!this.player)return;if(e.code===`newer`){this.#e.n===t.n?await this.pull():this.#o();return}this.#n(`later`),this.#o(xD)}}async#d(){try{let{player:e}=await this.#r(`rename`,{name:this.profile.name});this.#t({...this.#e,player:e})}catch(e){if(e.code!==`name`)throw e;this.profile.setName(this.player.name),this.emit(`nameRefused`,this)}}},nO=[`fighter`,`ninja`,`armor`,`esper`,`spy`],rO=nO.flatMap(e=>[`${e}_m`,`${e}_f`]),iO=[`blank`,...nO],aO=24e3,oO=e=>`ui/avatars/${e}.webp`,sO=e=>`a:${nO.includes(e)?e:`fighter`}_m`,cO=e=>typeof e==`string`&&/^p:[0-9a-f]{32}$/.test(e),lO=e=>typeof e==`string`&&e.startsWith(`a:`)&&rO.includes(e.slice(2))||cO(e)?e:null,uO={yaowarat:{music:`fight_china`,name:`Yaowarat Arena`,th:`เยาวราช`,sub:`Chinatown after dark`,sky:`sky_night.jpg`,seed:7,skyStops:[`#0b1733`,`#152a52`,`#23456e`,`#2f6a86`],deep:[`#1d5468`,`#0c2a3c`],building:`#13233a`,haze:`rgba(38,104,124,.10)`,windows:[`#ffd27a`,`#ff9d5c`,`#7fe6ff`,`#ff7ab8`,`#ffe9b0`],fog:2051942,hemi:[0xb2c0d2,6051918,1.6],key:[0xffeed8,2.9,[-7,14,8]],fill:[8824536,.35,[9,7,-9]],pool:[0xffe2b8,80],exposure:1.05,bloom:.55,fogRange:[27,92],glow:`#2f8ea8`,specks:[0xffa040,0xff6a30,4249824]},banthat_thong:{music:`fight_street`,name:`Banthat Thong`,th:`บรรทัดทอง`,sub:`Street food road`,sky:`sky_night.jpg`,seed:23,skyStops:[`#101634`,`#252a55`,`#4a4068`,`#86597a`],deep:[`#3c4a68`,`#161f36`],building:`#1c2038`,haze:`rgba(90,86,120,.10)`,windows:[`#ffd27a`,`#ffb25c`,`#fff0c0`,`#ff8f6a`,`#9fe0ff`],fog:3099244,hemi:[0xb6bed0,6576718,1.6],key:[0xffeacc,2.9,[7,14,8]],fill:[9478352,.35,[-9,7,-9]],pool:[0xffdcae,80],exposure:1.05,bloom:.5,fogRange:[27,92],glow:`#4a7eb0`,specks:[0xffa040,0xffc060,0xff7ab0]},centralworld:{music:`fight_city`,name:`CentralWorld`,th:`ลานเซ็นทรัลเวิลด์`,sub:`Twilight plaza`,sky:`sky_twilight.jpg`,seed:41,skyStops:[`#27375f`,`#4d5486`,`#9a6f96`,`#eb9d84`],deep:[`#5a6a8c`,`#24324e`],building:`#2a3352`,haze:`rgba(130,120,160,.09)`,windows:[`#ffd9a0`,`#ffe9c4`,`#ffc27a`,`#a8dcff`],fog:5859724,hemi:[0xc3cde0,6974060,1.75],key:[0xffeadc,2.8,[-8,13,9]],fill:[0xb0a0e0,.4,[8,7,-9]],pool:[0xffe6cc,70],exposure:1.05,bloom:.45,fogRange:[36,130],glow:`#e89a8c`,specks:[0xffb0e0,0xffd090,0xb090ff]},floating_market:{music:`fight_river`,name:`Floating Market`,th:`ตลาดน้ำ`,sub:`Morning on the canal`,sky:`sky_morning.jpg`,seed:71,skyStops:[`#6fb8e0`,`#a4d8ec`,`#d6eee6`,`#f3efd2`],deep:[`#cfe9da`,`#7fb8a6`],building:`#a9cdb8`,haze:`rgba(226,242,222,.35)`,windows:[`#dcefe0`],fog:0xcfe9dc,hemi:[0xdcecf0,0x9a8a70,1.75],key:[0xfff0d0,3,[-8,13,7]],fill:[0xa8d8e0,.35,[9,7,-9]],pool:[0xfff0d0,40],exposure:1,bloom:.25,fogRange:[34,110],glow:`#f0f2d4`,specks:[0xffffe0,0xd8ffe8]},temple_fair:{music:`fight_fair`,name:`Temple Fair`,th:`งานวัด`,sub:`Fairground lights`,sky:`sky_fair.jpg`,seed:83,skyStops:[`#17123c`,`#2c1f5c`,`#54306e`,`#8c4a6c`],deep:[`#4a2a5c`,`#1c1434`],building:`#2a1e48`,haze:`rgba(120,60,130,.10)`,windows:[`#ffd27a`,`#ff9d5c`,`#f07ad8`,`#a8f070`,`#ffe9b0`],fog:4861026,hemi:[0xc0aed8,6967366,1.65],key:[0xffe2c4,2.7,[-6,14,8]],fill:[0xc080e0,.45,[9,7,-9]],pool:[0xffd8a8,90],exposure:1.05,bloom:.55,fogRange:[30,96],glow:`#d0608c`,specks:[0xffc060,0xff70d8,0xa8ff70]},khlong_toei_port:{music:`fight_port`,name:`Khlong Toei Port`,th:`ท่าเรือคลองเตย`,sub:`Golden hour on the docks`,sky:`sky_gold.jpg`,seed:103,skyStops:[`#a8705c`,`#d8965c`,`#f4bc6c`,`#ffdc94`],deep:[`#e8b070`,`#8a6448`],building:`#c08a5c`,haze:`rgba(255,210,140,.30)`,windows:[`#fff0c0`,`#ffe0a0`],fog:0xecc494,hemi:[0xdcdcdc,8418408,1.65],key:[0xffe6c0,2.9,[9,11,6]],fill:[9482448,.4,[-9,7,-9]],pool:[0xffe0b0,40],exposure:1,bloom:.28,fogRange:[32,112],glow:`#ffdc98`,specks:[0xffe8b0,0xffd080]},skytrain_platform:{music:`fight_rail`,name:`Skytrain Platform`,th:`ชานชาลารถไฟฟ้า`,sub:`First train of the morning`,sky:`sky_morning.jpg`,seed:127,skyStops:[`#6fb8e0`,`#a4d8ec`,`#d6eee6`,`#f3efd2`],deep:[`#c4dce4`,`#8aa8b4`],building:`#a8c0c8`,haze:`rgba(214,234,240,.35)`,windows:[`#e8f4f8`],fog:0xc8e0e6,hemi:[0xdce8f0,0x9c9488,1.65],key:[0xfff2dc,2.9,[-8,13,7]],fill:[0xa8cce8,.35,[9,7,-9]],pool:[0xfff4e0,34],exposure:1,bloom:.22,fogRange:[36,122],glow:`#f4f0dc`,specks:[0xffffff,0xe0f0ff]},kite_field:{music:`fight_kite`,name:`Kite Field`,th:`ลานเล่นว่าว`,sub:`Windy afternoon`,sky:`sky_day.jpg`,seed:151,skyStops:[`#4a94cc`,`#7cbcdc`,`#cfe0cc`,`#f8dfa4`],deep:[`#e4e6c4`,`#a8bca0`],building:`#b8c4b0`,haze:`rgba(244,236,200,.35)`,windows:[`#fff4d0`],fog:0xe0e0b8,hemi:[0xdce6e8,9208920,1.65],key:[0xffe8bc,3,[8,12,7]],fill:[0xa0c8e0,.35,[-9,7,-9]],pool:[0xfff0c8,34],exposure:1,bloom:.24,fogRange:[34,116],glow:`#fbeec0`,specks:[0xf4ffc0,0xfff0b0]},shophouse_roof:{music:`fight_roof`,name:`Shophouse Rooftop`,th:`ดาดฟ้าตึกแถว`,sub:`Sunset over the old town`,sky:`sky_sunset.jpg`,seed:173,skyStops:[`#7c5a94`,`#c4708c`,`#f4907c`,`#ffcf86`],deep:[`#c8788c`,`#4c3a5c`],building:`#7c5478`,haze:`rgba(230,130,130,.20)`,windows:[`#ffe0a0`,`#ffd080`,`#fff0c8`],fog:0xc47c8c,hemi:[0xe0c4cc,8020572,1.65],key:[0xffe0c4,2.8,[-9,11,6]],fill:[0xb090e0,.4,[9,7,-9]],pool:[0xffd8b8,50],exposure:1.02,bloom:.36,fogRange:[32,112],glow:`#ffc080`,specks:[0xffc890,0xffa0a8]}},dO=1/60,fO={"1v1":2,ffa:4,"2v2":4};Object.keys(uO);function pO(e){let t=typeof e==`string`?e.toUpperCase().replace(/[\s-]/g,``):``;return t.length===4&&[...t].every(e=>`ACDEFGHJKMNPQRTUVWXY34679`.includes(e))?t:null}var mO=[`dash`,`light`,`heavy`,`jump`,`special`],hO=32,gO=100;function _O(e){let t=e.guard?hO:0;mO.forEach((n,r)=>{e[n]&&(t|=1<<r)});let n=e=>Math.round(Math.max(-1,Math.min(1,e||0))*gO)||0;return[t,n(e.moveX),n(e.moveZ)]}function vO(e,t,n){let r=t/gO,i=n/gO,a=Math.hypot(r,i);a>1&&(r/=a,i/=a);let o={moveX:r,moveZ:i,guard:!!(e&hO)};return mO.forEach((t,n)=>{o[t]=!!(e&1<<n)}),o}var yO=(e,t,n,r)=>{for(let i of[t,n,r])e=Math.imul(e^i+128,16777619)>>>0;return e},bO=0x811c9dc5,xO=new Intl.Segmenter(`th`,{granularity:`grapheme`});function SO(e){let t=typeof e==`string`?e.slice(0,200).normalize(`NFC`).replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Zl}\p{Zp}]/gu,``).replace(/\s+/g,` `).trim():``;return[...xO.segment(t)].slice(0,16).map(e=>[...e.segment].slice(0,6).join(``)).join(``)||function(e){let t=0x811c9dc5;for(let n of String(e))t=Math.imul(t^n.codePointAt(0),16777619)>>>0;return ET(t/2**32)}(e)}var CO=(e,t)=>typeof t==`string`&&!t.startsWith(`_`)&&Object.hasOwn(e??{},t),wO=e=>{let t=ub(e?.wear),n=S6(e?.hat)?null:C6(e?.hat);return{...t&&{wear:t},...n&&{hat:n}}};function TO(e,t){let n=e&&typeof e==`object`?e:{},r={};for(let e of m4){let i=n.gear?.[e];r[e]=CO(t.accessories,i)&&y4(t.accessories[i])===e?i:null}return{styleId:CO(t.styles,n.styleId)?n.styleId:`fighter`,skin:_6(n.skin)??`fighter`,avatar:lO(n.avatar),gear:r,...wO(n),...n.own===!0&&{own:!0}}}function EO(e,t){let n=m4.map(t=>e.gear[t]&&{accessoryId:e.gear[t],upgradeLevel:0,sockets:[null,null,null]}).filter(Boolean);return{skinId:`preset:${e.skin}`,skinBase:e.skin,styleId:e.styleId,...w4(n,t.accessories),...wO(e)}}var ek=100,tk=15e3,nk=class extends tw{constructor({connect:e=()=>new WebSocket(rD())}={}){super(),this.connect=e,this.state=`off`,this.since=0,this.rooms=null,this.ping=null,this.help=null,this.calls=new Map,this.kept=!1,this.n=0,this.waiting=[]}#e(){let e=this.ws=this.connect();e.onopen=()=>{this.state=`on`,this.emit(`open`);for(let[e]of this.waiting.splice(0))e();this.#r(),clearInterval(this.beat);let e=0;this.beat=setInterval(()=>{(this.watching&&!globalThis.document?.hidden||++e%6==0)&&this.#r()},4e3),this.emit(`change`)},e.onmessage=t=>{this.ws===e&&this.#i(JSON.parse(t.data))},e.onclose=()=>{this.ws===e&&this.#t()}}#t(){this.ws=null,this.ping=null,clearInterval(this.beat);for(let e of this.calls.values())e.bad(`unreachable`);this.state===`on`&&(this.state=`connecting`,this.since=performance.now());let e=(performance.now()-this.since)/1e3;e>ek?this.#n(`unreachable`):this.again=setTimeout(()=>this.#e(),Math.min(3e3,400+e*300)*(1+Math.random()/2)),this.emit(`change`)}#n(e){this.state=`off`;for(let[,t]of this.waiting.splice(0))t(e)}open(){if(this.state===`on`)return Promise.resolve();let e=new Promise((e,t)=>{this.waiting.push([e,t])});return this.state===`off`&&(this.state=`connecting`,this.since=performance.now(),this.#e(),this.emit(`change`)),e}rest(){if(this.calls.size||this.kept||this.state===`off`)return;let{ws:e}=this;this.ws=null,clearTimeout(this.again),clearInterval(this.beat),this.#n(`stopped`),this.rooms=this.ping=null,e?.close()}keep(e){this.kept=e,e?this.open().catch(()=>{}):this.watching||this.rest()}say(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}#r(){this.say({t:`ping`,c:Math.round(performance.now())}),this.watching&&this.say({t:`list`})}watch(e){this.watching=e,e?(this.open().catch(()=>{}),this.#r()):this.rest()}async call(e,t){await this.open();let n=++this.n;return new Promise((r,i)=>{let a=e=>t=>{clearTimeout(o),this.calls.delete(n),e(t),this.watching||this.rest()},o=setTimeout(()=>this.calls.get(n)?.bad(`blocked`),tk);this.calls.set(n,{ok:a(r),bad:a(i)}),this.say({t:`call`,v:9,n,code:e,sdp:t})})}#i(e){if(e.t===`pong`)this.ping=Math.round(performance.now()-e.c),this.emit(`change`);else if(e.t===`list`)this.rooms=e.rooms,this.emit(`rooms`);else if(e.t===`answer`){let t=this.calls.get(e.n);e.sdp?t?.ok(e.sdp):t?.bad(e.no)}else e.t===`call`?this.help?.(e.sdp).then(t=>this.say({t:`answer`,id:e.id,sdp:t}),()=>this.say({t:`answer`,id:e.id})):e.t===`err`?this.emit(`problem`,e.code):this.emit(`other`,e)}},rk=6e4,ik=class{constructor({data:e,guests:t,worker:n}){this.guests=t,this.worker=n,this.ends=new Map,this.n=0,n.onmessage=({data:e})=>{e.id===void 0?this.onmore?.(e):e.close?this.ends.get(e.id)?.close():this.ends.get(e.id)?.hear(e.text)},n.onerror=e=>{console.error(`[host]`,e.message),this.#n()},n.postMessage({start:{data:e}}),this.bye=()=>this.shut(),globalThis.addEventListener?.(`pagehide`,this.bye)}#e(e,t=!1){let n=++this.n;return this.ends.set(n,e),this.worker.postMessage({id:n,open:!0,own:t}),n}#t(e){this.ends.delete(e)&&this.worker.postMessage({id:e,gone:!0})}line(){let e={readyState:0,send:e=>this.worker.postMessage({id:t,text:e}),close:()=>{e.readyState!==3&&(e.readyState=3,this.#t(t),e.onclose?.())}},t=this.#e({hear:t=>e.onmessage?.({data:t}),close:()=>e.close()},!0);return queueMicrotask(()=>{e.readyState||(e.readyState=1,e.onopen?.())}),e}async let(e){if(this.dead||this.ends.size>=this.guests+1)throw Error(`busy`);let t=0,n=0,r={hear:()=>{},close:()=>{}};t=this.#e(r);try{let{line:i,sdp:a}=await hD(e);return r.hear=e=>{i.send(e);let r=i.bufferedAmount>rk?i.bufferedAmount:0;r!==n&&this.worker.postMessage({id:t,waiting:n=r})},r.close=()=>i.close(),i.onmessage=e=>{this.worker.postMessage({id:t,text:e.data})},i.onclose=()=>this.#t(t),a}catch(e){throw this.#t(t),e}}shut(){this.#n()}#n(){if(!this.dead){this.dead=!0,globalThis.removeEventListener?.(`pagehide`,this.bye);for(let e of[...this.ends.values()])e.close();this.ends.clear(),this.worker.terminate(),this.onover?.()}}},ak=[{at:5,name:`เพื่อนซอย`},{at:30,name:`ผู้พิทักษ์ซอย`},{at:150,name:`เสาหลักซอย`}],ok=new Set([`fight`,`go`,`left`,`decide`,`stop`]),sk=class extends tw{constructor(e){super(),this.app=e,this.state=`off`,this.slots=1,this.fights=0,this.info=null,this.why=null;let{social:t}=e;t.lobby.on(`other`,e=>this.#t(e)),t.on(`change`,()=>{this.state===`on`&&!t.up?(this.#e(),this.state=`waiting`,this.emit(`change`)):this.state===`waiting`&&t.up&&this.start(this.slots)}),t.on(`where`,e=>{this.state===`on`&&t.ask(`helpPause`,{on:e===`fight`}).catch(()=>{})}),this.leaving=e=>{this.fights&&e.preventDefault()},this.awake=()=>{this.state===`on`&&!document.hidden&&navigator.wakeLock?.request(`screen`).then(e=>{this.state===`on`?this.lock=e:e.release()},()=>{})}}get can(){return dD()}async look(){if(this.app.social.up)try{this.info=await this.app.social.ask(`helpView`),this.emit(`change`)}catch{}}async start(e){let{social:t,assets:n}=this.app,{lobby:r}=t;this.#e(),this.slots=Math.min(4,Math.max(1,e)),this.why=null,this.state=`asking`,this.emit(`change`);let i=this.run={};try{let e=this.hosting=new ik({data:n.data,worker:new Worker(new URL(new URL(`far.worker-CNisyLfA.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),guests:24});e.onmore=e=>{e.up?r.say(e.up):e.trial?this.tried?.(e.trial):e.fights!==void 0&&(this.fights=e.fights,this.emit(`change`))},e.onover=()=>{this.hosting===e&&this.stop(`trouble`)};let{seed:a}=await t.ask(`helpOn`,{slots:this.slots}),o=await new Promise((t,n)=>{this.tried=t,setTimeout(()=>n({code:`help_slow`}),12e3),e.worker.postMessage({trial:a})});if(this.run!==i||(r.help=t=>e.let(t),this.info=await t.ask(`helpProof`,o),this.run!==i))return;this.state=`on`,addEventListener(`beforeunload`,this.leaving),document.addEventListener(`visibilitychange`,this.awake),this.awake()}catch(e){if(this.run!==i)return;this.stop(e?.code??`trouble`)}this.emit(`change`)}stop(e=null){let{social:t}=this.app;this.state!==`off`&&t.up&&t.ask(`helpStop`).catch(()=>{}),this.#e(),this.state=`off`,this.why=e,this.emit(`change`)}#e(){this.run=null,this.fights=0,this.app.social.lobby.help=null,removeEventListener(`beforeunload`,this.leaving),document.removeEventListener(`visibilitychange`,this.awake),this.lock?.release().catch(()=>{});let{hosting:e}=this;this.lock=this.hosting=null,e?.shut()}#t(e){ok.has(e.t)?this.hosting?.worker.postMessage({far:e}):e.t===`helped`?(this.info={...this.info,...e},this.emit(`change`),this.emit(`thanks`,e)):e.t===`helprest`?(this.why=`help_rest`,this.emit(`change`)):e.t===`helpoff`&&this.stop(`help_off`)}},ck=15e3,lk=6e4,uk=class extends Error{constructor(e,t){super(e),this.code=e,this.more=t}},dk=class extends tw{constructor(e,t){super(),Object.assign(this,{account:e,lobby:t}),this.n=0,this.asked=new Map,this.where=`menu`,this.hosting=null,this.#e(),this.token=null,t.on(`open`,()=>this.#r()),t.on(`change`,()=>{t.state!==`on`&&this.up&&(this.up=!1,this.#t(),this.wish=null,this.emit(`change`)),t.state===`off`&&this.token&&this.#i()}),t.on(`other`,e=>this.#s(e)),e.on(`change`,()=>this.#n()),this.#n()}#e(){Object.assign(this,{up:!1,me:null,people:{friends:[],asks:[],sent:[],blocked:[]},world:[],talks:new Map,unread:new Map,party:null,badge:0,wish:null})}#t(){for(let e of this.asked.values())e.bad(new uk(`unreachable`));this.asked.clear()}#n(){let e=this.account.player?this.account.token:null;e!==this.token&&(this.token=e,clearTimeout(this.timer),this.#t(),this.#e(),e?(this.lobby.keep(!0),this.lobby.state===`on`&&this.#r()):this.lobby.keep(!1),this.emit(`change`))}#r(){this.token&&this.lobby.say({t:`hello`,v:9,token:this.token,main:!0})}#i(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.token&&!this.up&&(this.lobby.state===`on`?this.#r():this.lobby.keep(!0))},lk)}ask(e,t={}){if(!this.up)return Promise.reject(new uk(`unreachable`));let n=++this.n;return new Promise((r,i)=>{let a=e=>t=>{clearTimeout(o),this.asked.delete(n),e(t)},o=setTimeout(()=>this.asked.get(n)?.bad(new uk(`unreachable`)),ck);this.asked.set(n,{ok:a(r),bad:a(i)}),this.lobby.say({t:`ask`,n,do:e,...t})})}at(e){this.where=e,this.up&&this.lobby.say({t:`at`,where:e}),this.emit(`where`,e)}host(e){JSON.stringify(e)!==JSON.stringify(this.hosting)&&(this.hosting=e,this.emit(`hosting`,e))}friend(e){return this.people.friends.find(t=>t.code===e)??null}isBlocked(e){return this.people.blocked.some(t=>t.code===e)}get news(){return this.people.asks.length+this.unread.size}async talk(e){let{list:t}=await this.ask(`talk`,{code:e});return this.talks.set(e,t),this.#a(e),t}look(e){this.open=e,e&&this.#a(e)}#a(e){this.unread.delete(e)&&(this.ask(`seen`,{code:e}).catch(()=>{}),this.emit(`change`))}async#o(e,t){let n=await this.ask(`${e}Wait`,{look:t});this.wish={kind:e,since:Date.now(),n:n.waiting,look:t},this.emit(`change`)}rankWait(e){return this.#o(`rank`,e)}duelWait(e){return this.#o(`duel`,e)}rankStop(){this.wish=null,this.ask(`rankStop`).catch(()=>{}),this.emit(`change`)}#s(e){switch(e.t){case`me`:if(!e.main)return;this.up=!0,this.me=e,this.talks.clear(),this.open&&this.talk(this.open).then(()=>this.emit(`talk`,this.open),()=>{}),this.where!==`menu`&&this.at(this.where);break;case`out`:this.up=!1,this.#t(),e.later?this.#i():this.account.pull().catch(()=>{});break;case`people`:this.people={friends:e.friends,asks:e.asks,sent:e.sent,blocked:e.blocked};for(let t of e.friends)t.mail&&this.open!==t.code&&this.unread.set(t.code,Math.max(1,this.unread.get(t.code)??0));for(let e of this.unread.keys())this.friend(e)||this.unread.delete(e);break;case`pal`:{let t=this.friend(e.code);if(!t)return;Object.assign(t,{name:e.name,avatar:e.avatar??null,on:e.on});break}case`worlds`:this.world=e.list,this.emit(`world`,null);return;case`world`:this.world.push(e),this.world.length>60&&this.world.shift(),this.emit(`world`,e);return;case`tell`:{let t=this.talks.get(e.code),n={n:e.n,mine:e.mine,text:e.text,at:e.at};t?.push(n),e.mine||(this.open===e.code?this.ask(`seen`,{code:e.code}).catch(()=>{}):this.unread.set(e.code,(this.unread.get(e.code)??0)+1)),this.emit(`tell`,{code:e.code,name:e.name,line:n});break}case`party`:this.party=e.party;break;case`mute`:this.me.mute=e.until,this.emit(`muted`,e.until);break;case`badge`:this.badge=e.n;break;case`face`:this.me.avatar=e.avatar;break;case`waiting`:if(this.wish?.kind!==e.kind)return;this.wish.n=e.n;break;case`ranked`:this.wish=null,this.emit(`ranked`,e);break;case`rank`:this.last=e,this.emit(`rank`,e);return;case`invite`:case`partyask`:case`partygo`:this.emit(e.t,e);return;case`did`:{let t=this.asked.get(e.n);e.ok?t?.ok(e):t?.bad(new uk(e.error,e));return}default:return}this.emit(`change`)}},fk=6e4,pk=9e4,mk=`soi-smash:day`,hk=`soi-smash:uncounted`,gk=()=>new Date(Date.now()+252e5).toISOString().slice(0,10),_k=()=>{try{return globalThis.localStorage??null}catch{return null}},vk=class extends tw{constructor({url:e=rD().replace(/^ws/,`http`).replace(/\/ws$/,``),ask:t=(...e)=>fetch(...e),page:n=globalThis.document,every:r=fk,now:i=()=>performance.now(),store:a=_k(),robot:o=!!globalThis.navigator?.webdriver,beacon:s=e=>globalThis.navigator?.sendBeacon?.(e)}={}){super(),Object.assign(this,{url:e,ask:t,page:n,every:r,now:i,n:null,id:Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),at:-1/0,busy:!1,store:a,beacon:s}),this.quiet=o||!!a?.getItem(hk),this.news={},this.k=1,this.count(`open`),a?.getItem(mk)!==gk()&&this.count(`day`),this.look=()=>{this.page?.hidden?(clearTimeout(this.timer),this.timer=null,this.#n(`&stay=1`)):this.#r()},n?.addEventListener(`visibilitychange`,this.look),this.bye=()=>{this.at>-1/0&&!this.#n()&&this.beacon(`${this.url}/here?id=${this.id}`),this.at=-1/0},n?.defaultView?.addEventListener(`pagehide`,this.bye),n?.defaultView?.addEventListener(`pageshow`,this.look),this.look()}count(e){this.quiet||(this.news[e]=(this.news[e]??0)+1)}leaveOut(){if(!this.mine){this.mine=this.quiet=!0,this.news={};try{this.store?.setItem(hk,`1`)}catch{}}}#e(){let e=Object.entries(this.news);return e.length?`&k=${this.k}${e.map(([e,t])=>`&${e}=${t}`).join(``)}`:``}#t(e){this.k++;for(let[t,n]of Object.entries(e))(this.news[t]=(this.news[t]??0)-n)>0||delete this.news[t];if(e.day)try{this.store?.setItem(mk,gk())}catch{}}#n(e=``){let t=this.#e();return!t||this.at===-1/0||!this.beacon(`${this.url}/here?id=${this.id}${t}${e}`)?!1:(this.busy||this.#t({...this.news}),!0)}#r(){if(clearTimeout(this.timer),this.timer=null,this.stopped||this.busy||this.page?.hidden)return;let e=this.at+this.every-this.now();e<=0?this.#i():(this.timer=setTimeout(()=>this.#r(),e),this.timer.unref?.())}async#i(){this.busy=!0,this.at=this.now();let e=null,t={...this.news},n=this.#e();try{let r=await this.ask(`${this.url}/here?id=${this.id}${n}`,{cache:`no-store`,signal:AbortSignal.timeout(pk)}),i=r.ok?await r.json():null;Number.isInteger(i?.n)&&i.n>0&&(e=i.n,n&&this.#t(t))}catch{}this.busy=!1,this.stopped||(e!==this.n&&(this.n=e,this.emit(`change`,e)),this.#r())}stop(){this.stopped=!0,clearTimeout(this.timer),this.page?.removeEventListener(`visibilitychange`,this.look),this.page?.defaultView?.removeEventListener(`pagehide`,this.bye),this.page?.defaultView?.removeEventListener(`pageshow`,this.look)}},yk=`soi-smash:go`,bk=`soi-smash:renewed`,xk=3e4,Sk=e=>/assets\/(index-[\w-]+\.js)/.exec(e)?.[1]??null;async function Ck(e,t=(...e)=>fetch(...e),n=globalThis.location?.pathname+globalThis.location?.search){if(!e)return!1;try{let r=await t(n,{cache:`reload`,signal:AbortSignal.timeout(8e3)}),i=r.ok?Sk(await r.text()):null;return!!i&&i!==e}catch{return!1}}var wk=e=>Object.values(e??{}).every(e=>e===null||typeof e!=`object`&&typeof e!=`function`),Tk=null;function Ek(e,t={}){return Tk??=(async()=>{if(!await Ck(Sk(document.querySelector(`script[type=module][src]`)?.src??``)))return!1;let n;try{n=sessionStorage}catch{return!1}return function(e,t,n,r){try{return r-Number(e.getItem(bk)??-3e4)<xk?!1:(e.setItem(bk,String(r)),wk(n)&&e.setItem(yk,JSON.stringify({...n,screen:t})),!0)}catch{return!1}}(n,e,t,Date.now())?(location.reload(),new Promise(()=>{})):!1})().finally(()=>{Tk=null})}var eA=Object.assign({"./editor/SkinEditor.js":()=>mC(()=>import(`./SkinEditor-CG65v0fP.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]),import.meta.url),"./net/RoomUI.js":()=>mC(()=>import(`./RoomUI-DGSHa11O.js`),__vite__mapDeps([22,23,3,24,15,11,12,2,13,8,9,7,10,25,26,27,17,28,14,29,30,31,32,1,5,6,16,18,19,20,33,34,35,36,37]),import.meta.url),"./state/ModelLibrary.js":()=>mC(()=>import(`./ModelLibrary-P1LQgFBc.js`).then(e=>e.t),__vite__mapDeps([4,3,2]),import.meta.url),"./state/PlayerProfile.js":()=>mC(()=>import(`./PlayerProfile-BLGwCWAu.js`).then(e=>e.r),__vite__mapDeps([11,3,12,2,13]),import.meta.url),"./state/SkinLibrary.js":()=>mC(()=>import(`./SkinLibrary-CtGFBLZp.js`).then(e=>e.r),__vite__mapDeps([2,3]),import.meta.url),"./ui/LobbyUI.js":()=>mC(()=>import(`./LobbyUI-Ga_45DbH.js`),__vite__mapDeps([38,32,1,6,7,8,9,10,11,3,12,2,13,14,15,16,17,18,19,24,25,26,23,27,28,29,30,31,39,35,36,40,41]),import.meta.url),"./ui/ShopUI.js":()=>mC(()=>import(`./ShopUI-DeRKp9gi.js`),__vite__mapDeps([42,17,32,1,14,16,8,9,18,5,6,7,10,11,3,12,2,13,15,19,20,43]),import.meta.url),"./ui/UpgradeUI.js":()=>mC(()=>import(`./UpgradeUI-Hjgq8FPL.js`),__vite__mapDeps([44,11,3,12,2,13,6,7,8,9,10,14,15,16,17,18,19,5,20,43]),import.meta.url),"./world/ArenaScene.js":()=>mC(()=>import(`./ArenaScene-BR0AMio8.js`),__vite__mapDeps([45,17,16,8,9,18,39,13,26,27,36]),import.meta.url)}),tA={lobby:[`./ui/LobbyUI.js`,`LobbyUI`],shop:[`./ui/ShopUI.js`,`ShopUI`],upgrade:[`./ui/UpgradeUI.js`,`UpgradeUI`],editor:[`./editor/SkinEditor.js`,`SkinEditor`],arena:[`./world/ArenaScene.js`,`ArenaScene`],online:[`./net/RoomUI.js`,`RoomUI`]};document.title=`${Cw} — Bangkok Arena Brawler`,yE(EE),function(e=document.documentElement){if(SE===`as-is`)return;e.lang=SE;let t=new WeakMap,n=e=>!!e?.closest?.(`[data-raw], script, style, textarea`),r=e=>{let r=e.data;if(t.get(e)===r)return;let i=wE(r);i!==r&&!n(e.parentElement)&&(t.set(e,i),e.data=i)},i=(e,r)=>{let i=e.getAttribute(r);if(!i)return;let a=wE(i),o=t.get(e);a===i||o?.[r]===i||n(e)||(t.set(e,{...o,[r]:a}),e.setAttribute(r,a))},a=e=>{if(e.nodeType===3)return r(e);if(e.nodeType===1){for(let t of uE)e.hasAttribute(t)&&i(e,t);for(let t=e.firstChild;t;t=t.nextSibling)a(t)}};a(e),new MutationObserver(e=>{for(let t of e)t.type===`characterData`?r(t.target):t.type===`attributes`?i(t.target,t.attributeName):t.addedNodes.forEach(a)}).observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:uE})}();var nA=document.getElementById(`app`);async function rA(e,t){let n=eA[e];if(!n)throw Error(`${e} does not exist`);let r=(await n())[t];if(!r)throw Error(`${e} does not export ${t}`);return r}var iA=class extends tw{name=ET();gold=25e3;gems=1200;cores=40;exp=0;rank={index:0,name:`Rookie`,level:1,expInto:0,expNeed:100};ownedAccessories=[`titan_gauntlets`];ownedStyles=[`fighter`];equippedAccessory=`titan_gauntlets`;equippedStyle=`fighter`;upgrades={};sockets={};runes={};skin=`preset:fighter`;skinBase=`fighter`;getLoadout(){return{skinId:this.skin,skinBase:this.skinBase,styleId:this.equippedStyle,accessoryId:this.equippedAccessory,upgradeLevel:0,sockets:[]}}addRewards({gold:e=0,exp:t=0,cores:n=0,gems:r=0}){return this.gold+=e,this.exp+=t,this.cores+=n,this.gems+=r,this.emit(`change`),{levelUps:0}}},$={profile:null,account:null,social:null,helping:null,here:null,skins:null,models:null,assets:null,sfx:null,music:null,screen:null,screenName:null,pace:null,go:cA};window.__app=$;var aA=`<div class="app-center"><div class="app-spinner" role="status" aria-label="Loading"></div></div>`,oA=0,sA=!1;async function cA(e,t={}){let n=tA[e]??tA.lobby;tA[e]||(e=`lobby`);let r=++oA;uA(),$.screenName=e,mA.touch(performance.now()),clearTimeout(lA),e!==`arena`&&(lA=setTimeout(()=>{$.assets?.freeStages(),$.assets?.freeSheets()},15e3)),$.social?.at(e===`arena`?`fight`:`menu`),e!==`arena`&&($.music?.play(`lobby`),$.air?.play(null)),fT(e);let i=document.createElement(`div`);i.className=`screen`,i.innerHTML=aA,nA.replaceChildren(i);try{let e=await rA(n[0],n[1]);if(r!==oA)return;i.replaceChildren();let a=new e($);$.screen=a,await a.mount(i,{...n[2],...t}),r===oA&&(sA=!0)}catch(n){if(r!==oA||await Ek(e,t)||r!==oA)return;dA(n,e,t)}}addEventListener(`vite:preloadError`,()=>setTimeout(()=>{sA&&[`lobby`,`shop`,`upgrade`].includes($.screenName)&&Ek($.screenName)}));var lA=0;function uA(){let e=$.screen;if(sA=!1,$.screen=null,e)try{e.unmount?.()}catch(e){console.error(`[unmount]`,e)}}function dA(e,t,n){console.error(`[screen ${t}]`,e),uA();let r=document.createElement(`div`);r.className=`screen`,r.innerHTML=`<div class="app-center"><div class="panel app-error"><h2>This screen could not open</h2><p></p><div class="row"><button class="btn btn-primary">Try again</button><button class="btn">Back to lobby</button></div></div></div>`,r.querySelector(`p`).textContent=e?.message??String(e);let[i,a]=r.querySelectorAll(`button`);i.onclick=()=>cA(t,n),a.onclick=()=>cA(`lobby`),nA.replaceChildren(r)}var fA=performance.now(),pA=0,mA=$.pace=new yw(fA);for(let e of[`pointerdown`,`pointermove`,`wheel`,`keydown`,`resize`])addEventListener(e,()=>mA.touch(performance.now()),{passive:!0,capture:!0});function hA(e){if(requestAnimationFrame(hA),!mA.due(e,$.screenName===`arena`))return;let t=Math.min(.1,Math.max(0,(e-fA)/1e3));fA=e,pA+=t;let n=$.screen;if(n&&sA)try{n.update?.(t,pA)}catch(e){dA(e,$.screenName,n.params??{})}}async function gA(){for(let e of $.skins.items.filter(e=>!e.portrait))try{let t=await $.assets.renderPortrait({skinId:e.png,skinBase:e.base,hair:e.hair,hat:e.hat});await $.skins.save({...e,portrait:t}),$.profile.customSlot===e.id&&$.profile.linkSkin(e.id,t)}catch(e){console.warn(`[skins] portrait`,e)}}(async function(){nA.innerHTML=aA,$.sfx=new mw,$.music=new Sw($.sfx),$.air=new Sw($.sfx,{folder:`air`,table:aw,key:null}),$.assets=new wC;let e=`lobby`;try{sessionStorage.getItem(`soi-smash:seat`)&&(e=`online`)}catch{}let{screen:t=e,...n}=function(e){try{let t=e(),n=t.getItem(yk);return t.removeItem(yk),JSON.parse(n)}catch{return null}}(()=>sessionStorage)??Object.fromEntries(new URLSearchParams(location.search)),[r,i,a,o,s,c]=[eA[`./state/PlayerProfile.js`],eA[`./state/SkinLibrary.js`],eA[`./state/ModelLibrary.js`],()=>mC(()=>import(`./AccountUI-C5GQQP0B.js`).then(e=>e.t),__vite__mapDeps([15,3,11,12,2,13,8,9]),import.meta.url),()=>mC(()=>import(`./SocialUI-BlYEXQDk.js`).then(e=>e.t),__vite__mapDeps([24,3,15,11,12,2,13,8,9,7,10,25,26]),import.meta.url),()=>mC(()=>import(`./RankedUI-CKKgvaqu.js`).then(e=>e.t),__vite__mapDeps([23,3,24,15,11,12,2,13,8,9,7,10,25,26,27,17,28,14,29,30,31]),import.meta.url),eA[(tA[t]??tA.lobby)[0]]].map(e=>{let t=e();return t.catch(()=>{}),t}),l=await $.assets.loadData();yE(l);try{$.profile=new(await(rA(`./state/PlayerProfile.js`,`PlayerProfile`)))(l),$.skins=new(await(rA(`./state/SkinLibrary.js`,`SkinLibrary`)))($.profile),$.skins.ready.then(gA);let e=await rA(`./state/ModelLibrary.js`,`ModelLibrary`);$.assets.own=$.models=new e(e=>$.assets.measureModel(e))}catch(e){console.error(`[profile] playing as guest, progress will not be saved:`,e),$.profile=new iA}$.here=new vk;let u=tO.read(location.hash);u&&history.replaceState(null,``,location.pathname+location.search),$.profile.syncFromStorage&&($.account=new tO($.profile),await o.then(e=>e.watchAccount($)).catch(e=>console.error(`[account]`,e)),$.social=new dk($.account,new nk),$.social.on(`change`,()=>{$.social.me?.owner&&$.here.leaveOut()}),await s.then(e=>e.watchSocial($)).then(()=>c).then(e=>e.watchSearch($)).catch(e=>console.error(`[social]`,e)),dD()&&($.helping=new sk($)),$.helping&&hC(()=>import(`./HelpUI-3YZ_e9ch.js`).then(e=>()=>e.watchHelping($)),__vite__mapDeps([46,15,3,11,12,2,13,8,9,24,7,10,25,26]),import.meta.url).catch(e=>console.error(`[helper]`,e)),u?$.account.finish(u):$.account.pull().catch(()=>{}));for(let e of[`items`,`hazards`])e in n&&(n[e]=n[e]!==`false`&&n[e]!==`0`);requestAnimationFrame(hA),await cA(t,n)})().catch(e=>dA(e,`lobby`,{}));export{sS as $,gn as $n,m4 as $t,TE as A,bd as An,rb as At,tw as B,q as Bn,y6 as Bt,mD as C,e as Cn,i5 as Ct,dE as D,pi as Dn,v8 as Dt,rD as E,n as En,_8 as Et,wT as F,s as Fn,tb as Ft,iC as G,df as Gn,w6 as Gt,hC as H,Ts as Hn,b6 as Ht,gT as I,l as In,pb as It,uS as J,cm as Jn,h6 as Jt,rS as K,xd as Kn,S6 as Kt,oT as L,ot as Ln,ub as Lt,TT as M,ol as Mn,sb as Mt,ET as N,_m as Nn,ab as Nt,CE as O,_ as On,fb as Ot,eE as P,ml as Pn,eb as Pt,lS as Q,cu as Qn,a6 as Qt,iT as R,hn as Rn,yb as Rt,iD as S,Eu as Sn,_5 as St,uD as T,ao as Tn,w8 as Tt,lC as U,ff as Un,C6 as Ut,mC as V,gc as Vn,x6 as Vt,rC as W,lf as Wn,E6 as Wt,oS as X,fm as Xn,_6 as Xt,SS as Y,Sd as Yn,g6 as Yt,aS as Z,pu as Zn,v6 as Zt,iO as _,K as _n,W as _r,x7 as _t,fO as a,S4 as an,r as ar,C9 as at,cO as b,nl as bn,r7 as bt,SO as c,C4 as cn,wd as cr,S9 as ct,pO as d,no as dn,is as dr,u7 as dt,_4 as en,cf as er,vS as et,yO as f,bo as fn,ar as fr,l7 as ft,aO as g,J as gn,U as gr,b7 as gt,rO as h,Su as hn,rf as hr,v7 as ht,dO as i,T4 as in,vt as ir,bS as it,wE as j,bp as jn,ib as jt,SE as k,Cp as kn,nb as kt,EO as l,ua as ln,um as lr,e9 as lt,uO as m,ld as mn,Td as mr,S7 as mt,ik as n,h4 as nn,Cd as nr,yS as nt,bO as o,y4 as on,sf as or,w9 as ot,vO as p,gu as pn,wm as pr,y7 as pt,nS as q,pm as qn,T6 as qt,nk as r,x4 as rn,ht as rr,gS as rt,TO as s,w4 as sn,el as sr,x9 as st,ak as t,g4 as tn,ur as tr,_S as tt,_O as u,bu as un,vs as ur,w7 as ut,oO as v,wu as vn,or as vr,s7 as vt,dD as w,br as wn,Ex as wt,sO as x,hm as xn,v5 as xt,lO as y,Cu as yn,cr as yr,c7 as yt,Cw as z,G as zn,hb as zt};