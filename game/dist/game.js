(()=>{var qf=0,ru=1,Yf=2;var er=1,Kf=2,jr=3,Pi=0,Pn=1,Un=2,Qi=0,Jr=1,tr=2,ou=3,au=4,Gl=5;var nr=100,Zf=101,jf=102,Jf=103,Qf=104,$f=200,Vl=201,ep=202,tp=203,lu=204,sa=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,pl=0,ml=1,gl=2,Lr=3,xl=4,vl=5,yl=6,_l=7,cu=0,up=1,dp=2,ii=0,hu=1,uu=2,du=3,fu=4,pu=5,mu=6,gu=7,Wh="attached",fp="detached",xu=300,$i=301,Ms=302,ir=303,ra=304,ei=1e3,In=1001,Ir=1002,Rt=1003,Qr=1004;var oa=1005;var St=1006,Wl=1007;var Ln=1008;var On=1009,vu=1010,yu=1011,$r=1012,Xl=1013,Xn=1014,hn=1015,Nt=1016,ql=1017,Yl=1018,sr=1020,_u=35902,bu=35899,Mu=1021,Su=1022,si=1023,Ai=1026,Li=1027,Kl=1028,Zl=1029,Ss=1030,jl=1031;var Jl=1033,aa=33776,la=33777,ca=33778,ha=33779,Ql=35840,$l=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,oc=37489,ua=37490,ac=37491,lc=37808,cc=37809,hc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,vc=37818,yc=37819,_c=37820,bc=37821,Mc=36492,Sc=36494,wc=36495,Tc=36283,Ec=36284,da=36285,Ac=36286;var Bs=2300,ks=2301,dl=2302,Xh=2303,qh=2400,Yh=2401,Kh=2402,pp=2500;var wu=0,fa=1,eo=2,mp=3200;var Rc=0,gp=1,es="",Vt="srgb",xn="srgb-linear",Co="linear",Et="srgb";var fl=7680;var xp=519,vp=512,yp=513,_p=514,Tu=515,bp=516,Mp=517,Eu=518,Au=519,Ru=35044,Cc=35048;var Cu="300 es",Qn=2e3,Dr=2001;function n0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var i0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(i0.Float16Array=Float16Array);function s0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Nr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Sp(){let r=Nr("canvas");return r.style.display="block",r}var jd={},Fr=null;function Po(...r){let e="THREE."+r.shift();Fr?Fr("log",e,...r):console.log(e,...r)}function wp(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Oe(...r){r=wp(r);let e="THREE."+r.shift();if(Fr)Fr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=wp(r);let e="THREE."+r.shift();if(Fr)Fr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function $n(...r){let e=r.join(" ");e in jd||(jd[e]=!0,Oe(...r))}function Tp(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ep={[pl]:pl,[gl]:yl,[xl]:xl,[Lr]:vl,[ml]:ml,[yl]:gl,[_l]:_l,[vl]:Lr},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jd=1234567,To=Math.PI/180,zs=180/Math.PI;function yi(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function Pu(r,e){return(r%e+e)%e}function r0(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function o0(r,e,t){return r!==e?(t-r)/(e-r):0}function Eo(r,e,t){return(1-t)*r+t*e}function a0(r,e,t,n){return Eo(r,e,1-Math.exp(-t*n))}function l0(r,e=1){return e-Math.abs(Pu(r,e*2)-e)}function c0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function h0(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function u0(r,e){return r+Math.floor(Math.random()*(e-r+1))}function d0(r,e){return r+Math.random()*(e-r)}function f0(r){return r*(.5-Math.random())}function p0(r){r!==void 0&&(Jd=r);let e=Jd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m0(r){return r*To}function g0(r){return r*zs}function x0(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function v0(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function pa(r){return Math.pow(2,Math.floor(Math.log2(r)))}function y0(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*p,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*p,a*c);break;case"ZYZ":r.set(l*p,l*f,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Iu(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Lc={DEG2RAD:To,RAD2DEG:zs,generateUUID:yi,clamp:nt,euclideanModulo:Pu,mapLinear:r0,inverseLerp:o0,lerp:Eo,damp:a0,pingpong:l0,smoothstep:c0,smootherstep:h0,randInt:u0,randFloat:d0,randFloatSpread:f0,seededRandom:p0,degToRad:m0,radToDeg:g0,isPowerOfTwo:x0,ceilPowerOfTwo:v0,floorPowerOfTwo:pa,setQuaternionFromProperEuler:y0,normalize:Iu,denormalize:Lu},ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],p=s[o+2],g=s[o+3];if(u!==g||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,a=Math.sin(a*y)/b,l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+g*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+p*a,u=u*x+g*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new F,Qd=new Ut,je=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],g=i[0],m=i[3],x=i[6],y=i[1],b=i[4],M=i[7],w=i[2],S=i[5],v=i[8];return s[0]=o*g+a*y+l*w,s[3]=o*m+a*b+l*S,s[6]=o*x+a*M+l*v,s[1]=c*g+h*y+u*w,s[4]=c*m+h*b+u*S,s[7]=c*x+h*M+u*v,s[2]=d*g+f*y+p*w,s[5]=d*m+f*b+p*S,s[8]=d*x+f*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new je,$d=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ef=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _0(){let r={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===es?Co:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[xn]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:$d,fromXYZ:ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:$d,fromXYZ:ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}var ot=_0();function Wi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var gr,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Nr("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Wi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},b0=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(xh(i[o].image)):s.push(xh(i[o]))}else s=xh(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function xh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?bl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var M0=0,vh=new F,Zt=class r extends Ri{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=In,i=In,s=St,o=Ln,a=si,l=On,c=r.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=yi(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=xu;Zt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(f+1)/2,w=(x+1)/2,S=(h+d)/4,v=(u+g)/4,_=(p+m)/4;return b>M&&b>w?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=S/n,s=v/n):M>w?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=S/i,s=_/i):w<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(w),n=v/s,i=_/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends Ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lo=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends Zt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pe=class r{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,g,m)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,p,g,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=f,x[7]=p,x[11]=g,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d+g*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,g=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S0,e,w0)}lookAt(e,t,n){let i=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),hs.crossVectors(n,kn),hs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),hs.crossVectors(n,kn)),hs.normalize(),Na.crossVectors(kn,hs),i[0]=hs.x,i[4]=Na.x,i[8]=kn.x,i[1]=hs.y,i[5]=Na.y,i[9]=kn.y,i[2]=hs.z,i[6]=Na.z,i[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],g=n[6],m=n[10],x=n[14],y=n[3],b=n[7],M=n[11],w=n[15],S=i[0],v=i[4],_=i[8],T=i[12],E=i[1],C=i[5],I=i[9],P=i[13],D=i[2],U=i[6],z=i[10],k=i[14],K=i[3],X=i[7],Z=i[11],oe=i[15];return s[0]=o*S+a*E+l*D+c*K,s[4]=o*v+a*C+l*U+c*X,s[8]=o*_+a*I+l*z+c*Z,s[12]=o*T+a*P+l*k+c*oe,s[1]=h*S+u*E+d*D+f*K,s[5]=h*v+u*C+d*U+f*X,s[9]=h*_+u*I+d*z+f*Z,s[13]=h*T+u*P+d*k+f*oe,s[2]=p*S+g*E+m*D+x*K,s[6]=p*v+g*C+m*U+x*X,s[10]=p*_+g*I+m*z+x*Z,s[14]=p*T+g*P+m*k+x*oe,s[3]=y*S+b*E+M*D+w*K,s[7]=y*v+b*C+M*U+w*X,s[11]=y*_+b*I+M*z+w*Z,s[15]=y*T+b*P+M*k+w*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],g=e[7],m=e[11],x=e[15],y=l*f-c*d,b=a*f-c*u,M=a*d-l*u,w=o*f-c*h,S=o*d-l*h,v=o*u-a*h;return t*(g*y-m*b+x*M)-n*(p*y-m*w+x*S)+i*(p*b-g*w+x*v)-s*(p*M-g*S+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],g=e[13],m=e[14],x=e[15],y=t*a-n*o,b=t*l-i*o,M=t*c-s*o,w=n*l-i*a,S=n*c-s*a,v=i*c-s*l,_=h*g-u*p,T=h*m-d*p,E=h*x-f*p,C=u*m-d*g,I=u*x-f*g,P=d*x-f*m,D=y*P-b*I+M*C+w*E-S*T+v*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return e[0]=(a*P-l*I+c*C)*U,e[1]=(i*I-n*P-s*C)*U,e[2]=(g*v-m*S+x*w)*U,e[3]=(d*S-u*v-f*w)*U,e[4]=(l*E-o*P-c*T)*U,e[5]=(t*P-i*E+s*T)*U,e[6]=(m*M-p*v-x*b)*U,e[7]=(h*v-d*M+f*b)*U,e[8]=(o*I-a*E+c*_)*U,e[9]=(n*E-t*I-s*_)*U,e[10]=(p*S-g*M+x*y)*U,e[11]=(u*M-h*S-f*y)*U,e[12]=(a*T-o*C-l*_)*U,e[13]=(t*C-n*T+i*_)*U,e[14]=(g*b-p*w-m*y)*U,e[15]=(h*w-u*b+d*y)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,p=s*u,g=o*h,m=o*u,x=a*u,y=l*c,b=l*h,M=l*u,w=n.x,S=n.y,v=n.z;return i[0]=(1-(g+x))*w,i[1]=(f+M)*w,i[2]=(p-b)*w,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+x))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(p+b)*v,i[9]=(m-y)*v,i[10]=(1-(d+g))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(i[0],i[1],i[2]).length(),a=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ui.copy(this);let c=1/o,h=1/a,u=1/l;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,o,a=Qn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,g;if(l)p=s/(o-s),g=o*s/(o-s);else if(a===Qn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Dr)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,g;if(l)p=1/(o-s),g=o/(o-s);else if(a===Qn)p=-2/(o-s),g=-(o+s)/(o-s);else if(a===Dr)p=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new F,ui=new Pe,S0=new F(0,0,0),w0=new F(1,1,1),hs=new F,Na=new F,kn=new F,tf=new Pe,nf=new Ut,ln=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nf.setFromEuler(this),this.setFromQuaternion(nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},T0=0,sf=new F,vr=new Ut,Oi=new Pe,Fa=new F,po=new F,E0=new F,A0=new Ut,rf=new F(1,0,0),of=new F(0,1,0),af=new F(0,0,1),lf={type:"added"},R0={type:"removed"},yr={type:"childadded",child:null},yh={type:"childremoved",child:null},_h=!0,bh=!0,jt=class r extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new F,t=new ln,n=new Ut,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new je}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=_h,this.matrixWorldAutoUpdate=bh,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(rf,e)}rotateY(e){return this.rotateOnAxis(of,e)}rotateZ(e){return this.rotateOnAxis(af,e)}translateOnAxis(e,t){return sf.copy(e).applyQuaternion(this.quaternion),this.position.add(sf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rf,e)}translateY(e){return this.translateOnAxis(of,e)}translateZ(e){return this.translateOnAxis(af,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(po,Fa,this.up):Oi.lookAt(Fa,po,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(Oi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lf),yr.child=e,this.dispatchEvent(yr),yr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R0),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lf),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bh=e}};jt.DEFAULT_UP=new F(0,1,0);var Tt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},C0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),x=this._getHandJoint(c,g);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Is={h:0,s:0,l:0};function Mh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Pu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Mh(o,s,e+1/3),this.g=Mh(o,s,e),this.b=Mh(o,s,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return ot.workingToColorSpace(Mn.copy(this),e),Math.round(nt(Mn.r*255,0,255))*65536+Math.round(nt(Mn.g*255,0,255))*256+Math.round(nt(Mn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,s=Mn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Vt){ot.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Is),di.s===0&&(di.h=Is.h),Is.s===0&&(Is.h=di.h);let n=Eo(di.h,Is.h,t),i=Eo(di.s,Is.s,t),s=Eo(di.l,Is.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new re;re.NAMES=Ap;var Do=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Br=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new F,Bi=new F,Sh=new F,ki=new F,_r=new F,br=new F,cf=new F,wh=new F,Th=new F,Eh=new F,Ah=new gt,Rh=new gt,Ch=new gt,No=class r{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fi.subVectors(e,t),i.cross(fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fi.subVectors(i,t),Bi.subVectors(n,t),Sh.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Bi),l=fi.dot(Sh),c=Bi.dot(Bi),h=Bi.dot(Sh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,n),Ch.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ah,s.x),o.addScaledVector(Rh,s.y),o.addScaledVector(Ch,s.z),o}static isFrontFacing(e,t,n,i){return fi.subVectors(n,t),Bi.subVectors(e,t),fi.cross(Bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),fi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;_r.subVectors(i,n),br.subVectors(s,n),wh.subVectors(e,n);let l=_r.dot(wh),c=br.dot(wh);if(l<=0&&c<=0)return t.copy(n);Th.subVectors(e,i);let h=_r.dot(Th),u=br.dot(Th);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(_r,o);Eh.subVectors(e,s);let f=_r.dot(Eh),p=br.dot(Eh);if(p>=0&&f<=p)return t.copy(s);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(br,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return cf.subVectors(s,i),a=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(cf,a);let x=1/(m+g+d);return o=g*x,a=d*x,t.copy(n).addScaledVector(_r,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(mo),Oa.subVectors(this.max,mo),Mr.subVectors(e.a,mo),Sr.subVectors(e.b,mo),wr.subVectors(e.c,mo),!Ph(P0,Mr,Sr,wr,Oa)))return!1;us.subVectors(Sr,Mr),ds.subVectors(wr,Sr),Ds.subVectors(Mr,wr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Ds.z,Ds.y,us.z,0,-us.x,ds.z,0,-ds.x,Ds.z,0,-Ds.x,-us.y,us.x,0,-ds.y,ds.x,0,-Ds.y,Ds.x,0];return Ph(t,Mr,Sr,wr,Oa)?(Ba.crossVectors(us,ds),t=[Ba.x,Ba.y,Ba.z],Ph(t,Mr,Sr,wr,Oa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new F,new F,new F,new F,new F,new F,new F,new F],pi=new F,Ua=new Rn,Mr=new F,Sr=new F,wr=new F,us=new F,ds=new F,Ds=new F,mo=new F,Oa=new F,Ba=new F,Ns=new F,P0=[1,0,0,0,1,0,0,0,1];function Ph(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ns.fromArray(r,s);let a=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),l=e.dot(Ns),c=t.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new F,ka=new ee,L0=0,Ze=class extends Ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:L0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ru,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var kr=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ge=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},I0=new Rn,go=new F,Lh=new F,Dn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):I0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(go,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(Lh)),this.expandByPoint(go.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D0=0,Jn=new Pe,Ih=new jt,Tr=new F,zn=new Rn,xo=new Rn,wi=new F,za=new F,Ha=new F,at=class r extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n0(e)?zr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,zn.min),Ha.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(za.addVectors(zn.min,xo.min),Ha.addVectors(zn.max,xo.max),zn.expandByPoint(za),zn.expandByPoint(Ha)):(zn.expandByPoint(xo.min),zn.expandByPoint(xo.max))}zn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)wi.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(wi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),wi.add(Tr)),i=Math.max(i,n.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let h=new F,u=new F,d=new F,f=new ee,p=new ee,g=new ee,m=new F,x=new F;function y(T,E,C){c[T]=c[E]=c[C]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,C),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,E),g.fromBufferAttribute(s,C),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(I),x.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[T].add(m),a[E].add(m),a[C].add(m),l[T].add(x),l[E].add(x),l[C].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,E=b.length;T<E;++T){let C=b[T],I=C.start,P=C.count;for(let D=I,U=Math.min(e.count,I+P);D<U;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new F,w=new F,S=new F,v=new F;function _(T){S.fromBufferAttribute(i,T),v.copy(S);let E=a[T];M.copy(E),M.sub(S.multiplyScalar(S.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,E);let I=w.dot(l[T])<0?-1:1;o.setXYZW(T,M.x,M.y,M.z,I)}for(let T=0,E=n.count;T<E;++T)c[T]&&_(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,s=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let x=0;x<h;x++)d[p++]=c[f++]}return new Ze(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function hf(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=yi()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var An=new F,Gr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Pc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ze(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.data.array)}},Dh=new F,N0=new F,F0=new je,mi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dh.subVectors(n,t).cross(N0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Dh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F0.getNormalMatrix(e),i=this.coplanarPoint(Dh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},U0=0,Nn=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Jr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=sa,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new F,Nh=new F,Ga=new F,Va=new F,Hs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nh.copy(e).add(t).multiplyScalar(.5),Ga.copy(t).sub(e).normalize(),Va.copy(this.origin).sub(Nh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ga),a=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nh).addScaledVector(Ga,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),i=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,M=Math.abs(l),w=Math.abs(c),S=Math.abs(h),v,_,T,E,C,I,P,D,U,z,k,K;if(M>=w&&M>=S?(T=l,I=u,U=p,K=x,l>=0?(v=c,_=h,E=d,C=f,P=g,D=m,z=y,k=b):(v=h,_=c,E=f,C=d,P=m,D=g,z=b,k=y)):w>=S?(T=c,I=d,U=g,K=y,c>=0?(v=h,_=l,E=f,C=u,P=m,D=p,z=b,k=x):(v=l,_=h,E=u,C=f,P=p,D=m,z=x,k=b)):(T=h,I=f,U=m,K=b,h>=0?(v=l,_=c,E=u,C=d,P=p,D=g,z=x,k=y):(v=c,_=l,E=d,C=u,P=g,D=p,z=y,k=x)),T===0)return null;let X=v/T,Z=_/T,oe=1/T,he=E-X*I,Ne=C-Z*I,q=P-X*U,ae=D-Z*U,Ae=z-X*K,Be=k-Z*K,Me=Ae*ae-Be*q,He=he*Be-Ne*Ae,kt=q*Ne-ae*he;if(i){if(Me<0||He<0||kt<0)return null}else if((Me<0||He<0||kt<0)&&(Me>0||He>0||kt>0))return null;let Ve=Me+He+kt;if(Ve===0)return null;let rt=oe*(Me*I+He*U+kt*K);return(Ve>0?rt<0:rt>0)?null:this.at(rt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uf=new Pe,Fs=new Hs,Wa=new Dn,df=new F,Xa=new F,qa=new F,Ya=new F,ff=new F,pf=new F,mf=new F,Ka=new ee,Za=new ee,ja=new ee,Fh=new gt,Ja=new gt,gf=new F,Qa=new F,Re=class extends jt{constructor(e=new at,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],o=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ja.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Fh.fromBufferAttribute(o[c],t),a?Ja.addScaledVector(Fh,u):Ja.addScaledVector(Fh.sub(n),u))}n.add(Ja)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Fs.copy(e.ray).recast(e.near),!(Wa.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Wa,df)===null||Fs.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(uf.copy(s).invert(),Fs.copy(e.ray).applyMatrix4(uf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let S=a.getX(M),v=a.getX(M+1),_=a.getX(M+2);i=$a(this,x,e,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);i=$a(this,o,e,n,c,h,u,y,b,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let m=d[p],x=o[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,w=b;M<w;M+=3){let S=M,v=M+1,_=M+2;i=$a(this,x,e,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,x=g;m<x;m+=3){let y=m,b=m+1,M=m+2;i=$a(this,o,e,n,c,h,u,y,b,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function O0(r,e,t,n,i,s,o,a){let l;if(e.side===Pn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Pi,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:r}}function $a(r,e,t,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Xa),r.getVertexAttribute("position",l,qa),r.getVertexAttribute("position",c,Ya);let h=O0(r,e,t,n,Xa,qa,Ya,gf);if(h){let u=new F;No.getBarycoord(gf,Xa,qa,Ya,u),i&&(r.getVertexAttribute("uv",a,Ka),r.getVertexAttribute("uv",l,Za),r.getVertexAttribute("uv",c,ja),h.uv=new ee().addScaledVector(Ka,u.x).addScaledVector(Za,u.y).addScaledVector(ja,u.z)),s&&(r.getVertexAttribute("uv1",a,Ka),r.getVertexAttribute("uv1",l,Za),r.getVertexAttribute("uv1",c,ja),h.uv1=new ee().addScaledVector(Ka,u.x).addScaledVector(Za,u.y).addScaledVector(ja,u.z)),o&&(r.getVertexAttribute("normal",a,ff),r.getVertexAttribute("normal",l,pf),r.getVertexAttribute("normal",c,mf),h.normal=new F().addScaledVector(ff,u.x).addScaledVector(pf,u.y).addScaledVector(mf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};No.getNormal(Xa,qa,Ya,d.normal),h.face=d,h.barycoord=u}return h}var vo=new gt,xf=new gt,vf=new gt,yf=new gt,yo=new gt,el=new F,Uh=new Dn,_f=new Pe,Oh=new Hs,Gs=class extends Re{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wh,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingBox.expandByPoint(el)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,el),this.boundingSphere.expandByPoint(el)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uh.copy(this.boundingSphere),Uh.applyMatrix4(i),e.ray.intersectsSphere(Uh)!==!1&&(_f.copy(i).invert(),Oh.copy(e.ray).applyMatrix4(_f),!(this.boundingBox!==null&&Oh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Oh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(yo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,yo),n.x=yo.x,n.y=yo.y,n.z=yo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xf.fromBufferAttribute(i.attributes.skinIndex,e),vf.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(vo.copy(t),t.set(0,0,0,0)):(vo.set(t.x,t.y,t.z,1),t.set(0,0,0)),vo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=vf.getComponent(s);if(o!==0){let a=xf.getComponent(s);yf.copy(vo).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(yf,o)}}return t.isVector4&&(t.w=vo.w),t.applyMatrix4(this.bindMatrixInverse)}},ms=class extends jt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hn=class extends Zt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Rt,h=Rt,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bf=new Pe,B0=new Pe,Vs=class r{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:B0;bf.multiplyMatrices(a,t[s]),bf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hn(t,e,e,si,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(Oe("Skeleton: No bone found with UUID:",s),o=new ms),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Sn=class extends Ze{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new Pe,Mf=new Pe,tl=[],Sf=new Rn,k0=new Pe,_o=new Re,bo=new Dn,gi=class extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,k0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Sf.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),bo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Er),Mf.multiplyMatrices(n,Er),_o.matrixWorld=Mf,_o.raycast(e,tl);for(let o=0,a=tl.length;o<a;o++){let l=tl[o];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(i*this.count),i,this.count,Kl,hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new Dn,z0=new ee(.5,.5),nl=new F,gs=class{constructor(e=new mi,t=new mi,n=new mi,i=new mi,s=new mi,o=new mi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],g=s[9],m=s[10],x=s[11],y=s[12],b=s[13],M=s[14],w=s[15];if(i[0].setComponents(c-o,f-h,x-p,w-y).normalize(),i[1].setComponents(c+o,f+h,x+p,w+y).normalize(),i[2].setComponents(c+a,f+u,x+g,w+b).normalize(),i[3].setComponents(c-a,f-u,x-g,w-b).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,x-m,w-M).normalize();else if(i[4].setComponents(c-l,f-d,x-m,w-M).normalize(),t===Qn)i[5].setComponents(c+l,f+d,x+m,w+M).normalize();else if(t===Dr)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=z0.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(nl.x=i.normal.x>0?e.max.x:e.min.x,nl.y=i.normal.y>0?e.max.y:e.min.y,nl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new Pe,wl=class r{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];wf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new gs),n[i].setFromProjectionMatrix(wf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new gs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var xs=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tl=new F,El=new F,Tf=new Pe,Mo=new Hs,il=new Dn,Bh=new F,Ef=new F,Ws=class extends jt{constructor(e=new at,t=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Tl.fromBufferAttribute(t,i-1),El.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Tl.distanceTo(El);e.setAttribute("lineDistance",new Ge(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),il.radius+=s,e.ray.intersectsSphere(il)===!1)return;Tf.copy(i).invert(),Mo.copy(e.ray).applyMatrix4(Tf);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let x=h.getX(g),y=h.getX(g+1),b=sl(this,e,Mo,l,x,y,g);b&&t.push(b)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(f),x=sl(this,e,Mo,l,g,m,p-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,m=p-1;g<m;g+=c){let x=sl(this,e,Mo,l,g,g+1,g);x&&t.push(x)}if(this.isLineLoop){let g=sl(this,e,Mo,l,p-1,f,p-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function sl(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Tl.fromBufferAttribute(a,i),El.fromBufferAttribute(a,s),t.distanceSqToSegment(Tl,El,Bh,Ef)>n)return;Bh.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Bh);if(!(c<e.near||c>e.far))return{distance:c,point:Ef.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Af=new F,Rf=new F,Xs=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Af.fromBufferAttribute(t,i),Rf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Af.distanceTo(Rf);e.setAttribute("lineDistance",new Ge(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fo=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cf=new Pe,Zh=new Hs,rl=new Dn,ol=new F,Uo=class extends jt{constructor(e=new at,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),rl.radius+=s,e.ray.intersectsSphere(rl)===!1)return;Cf.copy(i).invert(),Zh.copy(e.ray).applyMatrix4(Cf);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,g=f;p<g;p++){let m=c.getX(p);ol.fromBufferAttribute(u,m),Pf(ol,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,g=f;p<g;p++)ol.fromBufferAttribute(u,p),Pf(ol,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pf(r,e,t,n,i,s,o){let a=Zh.distanceSqToPoint(r);if(a<t){let l=new F;Zh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends Zt{constructor(e=[],t=$i,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Zt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Zt{constructor(e,t,n=Xn,i,s,o,a=Rt,l=Rt,c,h=Ai,u=1){if(h!==Ai&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends xi{constructor(e,t=Xn,n=$i,i,s,o=Rt,a=Rt,l,c=Ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,s,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ko=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$e=class r extends at{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function p(g,m,x,y,b,M,w,S,v,_,T){let E=M/v,C=w/_,I=M/2,P=w/2,D=S/2,U=v+1,z=_+1,k=0,K=0,X=new F;for(let Z=0;Z<z;Z++){let oe=Z*C-P;for(let he=0;he<U;he++){let Ne=he*E-I;X[g]=Ne*y,X[m]=oe*b,X[x]=D,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[x]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(he/v),u.push(1-Z/_),k+=1}}for(let Z=0;Z<_;Z++)for(let oe=0;oe<v;oe++){let he=d+oe+U*Z,Ne=d+oe+U*(Z+1),q=d+(oe+1)+U*(Z+1),ae=d+(oe+1)+U*Z;l.push(he,Ne,ae),l.push(Ne,q,ae),K+=6}a.addGroup(f,K,T),f+=K,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zo=class r extends at{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+s,g=i+1,m=new F,x=new F;for(let y=0;y<=p;y++){let b=0,M=0,w=0,S=0;if(y<=n){let T=y/n,E=T*Math.PI/2;M=-h-e*Math.cos(E),w=e*Math.sin(E),S=-e*Math.cos(E),b=T*u}else if(y<=n+s){let T=(y-n)/s;M=-h+T*t,w=e,S=0,b=u+T*d}else{let T=(y-n-s)/n,E=T*Math.PI/2;M=h+e*Math.sin(E),w=e*Math.cos(E),S=e*Math.sin(E),b=u+d+T*u}let v=Math.max(0,Math.min(1,b/f)),_=0;y===0?_=-.5/i:y===p&&(_=.5/i);for(let T=0;T<=i;T++){let E=T/i,C=E*Math.PI*2,I=Math.sin(C),P=Math.cos(C);x.x=-w*P,x.y=M,x.z=w*I,a.push(x.x,x.y,x.z),m.set(-w*P,S,w*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+_,v)}if(y>0){let T=(y-1)*g;for(let E=0;E<i;E++){let C=T+E,I=T+E+1,P=y*g+E,D=y*g+E+1;o.push(C,I,P),o.push(I,D,P)}}}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wr=class r extends at{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new F,h=new ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yt=class r extends at{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,g=[],m=n/2,x=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function y(){let M=new F,w=new F,S=0,v=(t-e)/n;for(let _=0;_<=s;_++){let T=[],E=_/s,C=E*(t-e)+e;for(let I=0;I<=i;I++){let P=I/i,D=P*l+a,U=Math.sin(D),z=Math.cos(D);w.x=C*U,w.y=-E*n+m,w.z=C*z,u.push(w.x,w.y,w.z),M.set(U,v,z).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-E),T.push(p++)}g.push(T)}for(let _=0;_<i;_++)for(let T=0;T<s;T++){let E=g[T][_],C=g[T+1][_],I=g[T+1][_+1],P=g[T][_+1];(e>0||T!==0)&&(h.push(E,C,P),S+=3),(t>0||T!==s-1)&&(h.push(C,I,P),S+=3)}c.addGroup(x,S,0),x+=S}function b(M){let w=p,S=new ee,v=new F,_=0,T=M===!0?e:t,E=M===!0?1:-1;for(let I=1;I<=i;I++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let I=0;I<=i;I++){let D=I/i*l+a,U=Math.cos(D),z=Math.sin(D);v.x=T*z,v.y=m*E,v.z=T*U,u.push(v.x,v.y,v.z),d.push(0,E,0),S.x=U*.5+.5,S.y=z*.5*E+.5,f.push(S.x,S.y),p++}for(let I=0;I<i;I++){let P=w+I,D=C+I;M===!0?h.push(D,D+1,P):h.push(D+1,D,P),_+=3}c.addGroup(x,_,M===!0?1:2),x+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qt=class r extends yt{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class r extends at{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(s.slice(),3)),this.setAttribute("uv",new Ge(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new F,M=new F,w=new F;for(let S=0;S<t.length;S+=3)f(t[S+0],b),f(t[S+1],M),f(t[S+2],w),l(b,M,w,y)}function l(y,b,M,w){let S=w+1,v=[];for(let _=0;_<=S;_++){v[_]=[];let T=y.clone().lerp(M,_/S),E=b.clone().lerp(M,_/S),C=S-_;for(let I=0;I<=C;I++)I===0&&_===S?v[_][I]=T:v[_][I]=T.clone().lerp(E,I/C)}for(let _=0;_<S;_++)for(let T=0;T<2*(S-_)-1;T++){let E=Math.floor(T/2);T%2===0?(d(v[_][E+1]),d(v[_+1][E]),d(v[_][E])):(d(v[_][E+1]),d(v[_+1][E+1]),d(v[_+1][E]))}}function c(y){let b=new F;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(y),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){let y=new F;for(let b=0;b<s.length;b+=3){y.x=s[b+0],y.y=s[b+1],y.z=s[b+2];let M=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(M,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],w=o[y+4],S=Math.max(b,M,w),v=Math.min(b,M,w);S>.9&&v<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let y=new F,b=new F,M=new F,w=new F,S=new ee,v=new ee,_=new ee;for(let T=0,E=0;T<s.length;T+=9,E+=6){y.set(s[T+0],s[T+1],s[T+2]),b.set(s[T+3],s[T+4],s[T+5]),M.set(s[T+6],s[T+7],s[T+8]),S.set(o[E+0],o[E+1]),v.set(o[E+2],o[E+3]),_.set(o[E+4],o[E+5]),w.copy(y).add(b).add(M).divideScalar(3);let C=m(w);g(S,E+0,y,C),g(v,E+2,b,C),g(_,E+4,M,C)}}function g(y,b,M,w){w<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new ee:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],s=[],o=[],a=new F,l=new Pe;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(nt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(nt(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends Gn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ee){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Xr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Lf=new F,If=new F,kh=new Du,zh=new Du,Hh=new Du,Vn=class extends Gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(If.subVectors(i[0],i[1]).add(i[0]),c=If);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Lf.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Lf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),kh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,m),zh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,m),Hh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),zh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(kh.calc(l),zh.calc(l),Hh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function H0(r,e){let t=1-r;return t*t*e}function G0(r,e){return 2*(1-r)*r*e}function V0(r,e){return r*r*e}function Ao(r,e,t,n){return H0(r,e)+G0(r,t)+V0(r,n)}function W0(r,e){let t=1-r;return t*t*t*e}function X0(r,e){let t=1-r;return 3*t*t*r*e}function q0(r,e){return 3*(1-r)*r*r*e}function Y0(r,e){return r*r*r*e}function Ro(r,e,t,n,i){return W0(r,e)+X0(r,t)+q0(r,n)+Y0(r,i)}var Go=class extends Gn{constructor(e=new ee,t=new ee,n=new ee,i=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ee){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,i.x,s.x,o.x,a.x),Ro(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends Gn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ro(e,i.x,s.x,o.x,a.x),Ro(e,i.y,s.y,o.y,a.y),Ro(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vo=class extends Gn{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends Gn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wo=class extends Gn{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ao(e,i.x,s.x,o.x),Ao(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Gn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Ao(e,i.x,s.x,o.x),Ao(e,i.y,s.y,o.y),Ao(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Df(a,l.x,c.x,h.x,u.x),Df(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ee().fromArray(i))}return this}},Pl=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Vn,CubicBezierCurve:Go,CubicBezierCurve3:Rl,EllipseCurve:Xr,LineCurve:Vo,LineCurve3:Cl,QuadraticBezierCurve:Wo,QuadraticBezierCurve3:Xo,SplineCurve:qo}),Ll=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Pl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Yo=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vo(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Wo(this.currentPoint.clone(),new ee(e,t),new ee(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Go(this.currentPoint.clone(),new ee(e,t),new ee(n,i),new ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Xr(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends Yo{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Yo().fromJSON(i))}return this}};function K0(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Rp(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=$0(r,e,s,t)),r.length>80*t){a=r[0],l=r[1];let h=a,u=l;for(let d=t;d<i;d+=t){let f=r[d],p=r[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ko(s,o,t,a,l,c,0),o}function Rp(r,e,t,n,i){let s;if(i===hg(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nf(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nf(o/n|0,r[o],r[o+1],s);return s&&qr(s,s.next)&&(jo(s),s=s.next),s}function qs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||Xt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ko(r,e,t,n,i,s,o){if(!r)return;!o&&s&&sg(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?j0(r,n,i,s):Z0(r)){e.push(l.i,r.i,c.i),jo(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=J0(qs(r),e),Ko(r,e,t,n,i,s,2)):o===2&&Q0(r,e,t,n,i,s):Ko(qs(r),e,t,n,i,s,1);break}}}function Z0(r){let e=r.prev,t=r,n=r.next;if(Xt(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),d=Math.max(i,s,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&So(i,a,s,l,o,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function j0(r,e,t,n){let i=r.prev,s=r,o=r.next;if(Xt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),g=Math.max(a,l,c),m=Math.max(h,u,d),x=jh(f,p,e,t,n),y=jh(g,m,e,t,n),b=r.prevZ,M=r.nextZ;for(;b&&b.z>=x&&M&&M.z<=y;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&So(a,h,l,u,c,d,b.x,b.y)&&Xt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&So(a,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=g&&b.y>=p&&b.y<=m&&b!==i&&b!==o&&So(a,h,l,u,c,d,b.x,b.y)&&Xt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=g&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&So(a,h,l,u,c,d,M.x,M.y)&&Xt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function J0(r,e){let t=r;do{let n=t.prev,i=t.next.next;!qr(n,i)&&Pp(n,t,t.next,i)&&Zo(n,i)&&Zo(i,n)&&(e.push(n.i,t.i,i.i),jo(t),jo(t.next),t=r=i),t=t.next}while(t!==r);return qs(t)}function Q0(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ag(o,a)){let l=Lp(o,a);o=qs(o,o.next),l=qs(l,l.next),Ko(o,e,t,n,i,s,0),Ko(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function $0(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=Rp(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(og(c))}i.sort(eg);for(let s=0;s<i.length;s++)t=tg(i[s],t);return t}function eg(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function tg(r,e){let t=ng(r,e);if(!t)return e;let n=Lp(t,r);return qs(n,n.next),qs(t,t.next)}function ng(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(qr(r,t))return t;do{if(qr(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Cp(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Zo(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ig(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ig(r,e){return Xt(r.prev,r,e.prev)<0&&Xt(e.next,r,r.next)<0}function sg(r,e,t,n){let i=r;do i.z===0&&(i.z=jh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,rg(i)}function rg(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function jh(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function og(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Cp(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function So(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Cp(r,e,t,n,i,s,o,a)}function ag(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!lg(r,e)&&(Zo(r,e)&&Zo(e,r)&&cg(r,e)&&(Xt(r.prev,r,e.prev)||Xt(r,e.prev,e))||qr(r,e)&&Xt(r.prev,r,r.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function qr(r,e){return r.x===e.x&&r.y===e.y}function Pp(r,e,t,n){let i=ll(Xt(r,e,t)),s=ll(Xt(r,e,n)),o=ll(Xt(t,n,r)),a=ll(Xt(t,n,e));return!!(i!==s&&o!==a||i===0&&al(r,t,e)||s===0&&al(r,n,e)||o===0&&al(t,r,n)||a===0&&al(t,e,n))}function al(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function ll(r){return r>0?1:r<0?-1:0}function lg(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Pp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Zo(r,e){return Xt(r.prev,r,r.next)<0?Xt(r,e,r.next)>=0&&Xt(r,r.prev,e)>=0:Xt(r,e,r.prev)<0||Xt(r,r.next,e)<0}function cg(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Lp(r,e){let t=Jh(r.i,r.x,r.y),n=Jh(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nf(r,e,t,n){let i=Jh(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Jh(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hg(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Qh=class{static triangulate(e,t,n=2){return K0(e,t,n)}},Os=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ff(e),Uf(n,e);let o=e.length;t.forEach(Ff);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Uf(n,t[l]);let a=Qh.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Ff(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Uf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ti=class r extends at{constructor(e=new Wn([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ge(i,3)),this.setAttribute("uv",new Ge(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ug,b,M=!1,w,S,v,_;if(x){b=x.getSpacedPoints(h),M=!0,d=!1;let te=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,te),S=new F,v=new F,_=new F}d||(m=0,f=0,p=0,g=0);let T=a.extractPoints(c),E=T.shape,C=T.holes;!Os.isClockWise(E)&&(E=E.reverse());for(let te=0,pe=C.length;te<pe;te++){let ue=C[te];Os.isClockWise(ue)&&(C[te]=ue.reverse())}function P(te){let ue=10000000000000001e-36,Ce=te[0];for(let ye=1;ye<=te.length;ye++){let Qe=ye%te.length,ke=te[Qe],ct=ke.x-Ce.x,pt=ke.y-Ce.y,_t=ct*ct+pt*pt,B=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Ce.x),Math.abs(Ce.y)),tn=ue*B*B;if(_t<=tn){te.splice(Qe,1),ye--;continue}Ce=ke}}P(E),C.forEach(P);let D=C.length,U=E;for(let te=0;te<D;te++){let pe=C[te];E=E.concat(pe)}function z(te,pe,ue){return pe||Xe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(pe,ue)}let k=E.length;function K(te,pe,ue){let Ce,ye,Qe,ke=te.x-pe.x,ct=te.y-pe.y,pt=ue.x-te.x,_t=ue.y-te.y,B=ke*ke+ct*ct,tn=ke*_t-ct*pt;if(Math.abs(tn)>Number.EPSILON){let ht=Math.sqrt(B),Lt=Math.sqrt(pt*pt+_t*_t),de=pe.x-ct/ht,Yt=pe.y+ke/ht,We=ue.x-_t/Lt,Ke=ue.y+pt/Lt,L=((We-de)*_t-(Ke-Yt)*pt)/(ke*_t-ct*pt);Ce=de+ke*L-te.x,ye=Yt+ct*L-te.y;let A=Ce*Ce+ye*ye;if(A<=2)return new ee(Ce,ye);Qe=Math.sqrt(A/2)}else{let ht=!1;ke>Number.EPSILON?pt>Number.EPSILON&&(ht=!0):ke<-Number.EPSILON?pt<-Number.EPSILON&&(ht=!0):Math.sign(ct)===Math.sign(_t)&&(ht=!0),ht?(Ce=-ct,ye=ke,Qe=Math.sqrt(B)):(Ce=ke,ye=ct,Qe=Math.sqrt(B/2))}return new ee(Ce/Qe,ye/Qe)}let X=[];for(let te=0,pe=U.length,ue=pe-1,Ce=te+1;te<pe;te++,ue++,Ce++)ue===pe&&(ue=0),Ce===pe&&(Ce=0),X[te]=K(U[te],U[ue],U[Ce]);let Z=[],oe,he=X.concat();for(let te=0,pe=D;te<pe;te++){let ue=C[te];oe=[];for(let Ce=0,ye=ue.length,Qe=ye-1,ke=Ce+1;Ce<ye;Ce++,Qe++,ke++)Qe===ye&&(Qe=0),ke===ye&&(ke=0),oe[Ce]=K(ue[Ce],ue[Qe],ue[ke]);Z.push(oe),he=he.concat(oe)}let Ne;if(m===0)Ne=Os.triangulateShape(U,C);else{let te=[],pe=[];for(let ue=0;ue<m;ue++){let Ce=ue/m,ye=f*Math.cos(Ce*Math.PI/2),Qe=p*Math.sin(Ce*Math.PI/2)+g;for(let ke=0,ct=U.length;ke<ct;ke++){let pt=z(U[ke],X[ke],Qe);He(pt.x,pt.y,-ye),Ce===0&&te.push(pt)}for(let ke=0,ct=D;ke<ct;ke++){let pt=C[ke];oe=Z[ke];let _t=[];for(let B=0,tn=pt.length;B<tn;B++){let ht=z(pt[B],oe[B],Qe);He(ht.x,ht.y,-ye),Ce===0&&_t.push(ht)}Ce===0&&pe.push(_t)}}Ne=Os.triangulateShape(te,pe)}let q=Ne.length,ae=p+g;for(let te=0;te<k;te++){let pe=d?z(E[te],he[te],ae):E[te];M?(v.copy(w.normals[0]).multiplyScalar(pe.x),S.copy(w.binormals[0]).multiplyScalar(pe.y),_.copy(b[0]).add(v).add(S),He(_.x,_.y,_.z)):He(pe.x,pe.y,0)}for(let te=1;te<=h;te++)for(let pe=0;pe<k;pe++){let ue=d?z(E[pe],he[pe],ae):E[pe];M?(v.copy(w.normals[te]).multiplyScalar(ue.x),S.copy(w.binormals[te]).multiplyScalar(ue.y),_.copy(b[te]).add(v).add(S),He(_.x,_.y,_.z)):He(ue.x,ue.y,u/h*te)}for(let te=m-1;te>=0;te--){let pe=te/m,ue=f*Math.cos(pe*Math.PI/2),Ce=p*Math.sin(pe*Math.PI/2)+g;for(let ye=0,Qe=U.length;ye<Qe;ye++){let ke=z(U[ye],X[ye],Ce);He(ke.x,ke.y,u+ue)}for(let ye=0,Qe=C.length;ye<Qe;ye++){let ke=C[ye];oe=Z[ye];for(let ct=0,pt=ke.length;ct<pt;ct++){let _t=z(ke[ct],oe[ct],Ce);M?He(_t.x,_t.y+b[h-1].y,b[h-1].x+ue):He(_t.x,_t.y,u+ue)}}}Ae(),Be();function Ae(){let te=i.length/3;if(d){let pe=0,ue=k*pe;for(let Ce=0;Ce<q;Ce++){let ye=Ne[Ce];kt(ye[2]+ue,ye[1]+ue,ye[0]+ue)}pe=h+m*2,ue=k*pe;for(let Ce=0;Ce<q;Ce++){let ye=Ne[Ce];kt(ye[0]+ue,ye[1]+ue,ye[2]+ue)}}else{for(let pe=0;pe<q;pe++){let ue=Ne[pe];kt(ue[2],ue[1],ue[0])}for(let pe=0;pe<q;pe++){let ue=Ne[pe];kt(ue[0]+k*h,ue[1]+k*h,ue[2]+k*h)}}n.addGroup(te,i.length/3-te,0)}function Be(){let te=i.length/3,pe=0;Me(U,pe),pe+=U.length;for(let ue=0,Ce=C.length;ue<Ce;ue++){let ye=C[ue];Me(ye,pe),pe+=ye.length}n.addGroup(te,i.length/3-te,1)}function Me(te,pe){let ue=te.length;for(;--ue>=0;){let Ce=ue,ye=ue-1;ye<0&&(ye=te.length-1);for(let Qe=0,ke=h+m*2;Qe<ke;Qe++){let ct=k*Qe,pt=k*(Qe+1),_t=pe+Ce+ct,B=pe+ye+ct,tn=pe+ye+pt,ht=pe+Ce+pt;Ve(_t,B,tn,ht)}}}function He(te,pe,ue){l.push(te),l.push(pe),l.push(ue)}function kt(te,pe,ue){rt(te),rt(pe),rt(ue);let Ce=i.length/3,ye=y.generateTopUV(n,i,Ce-3,Ce-2,Ce-1);xt(ye[0]),xt(ye[1]),xt(ye[2])}function Ve(te,pe,ue,Ce){rt(te),rt(pe),rt(Ce),rt(pe),rt(ue),rt(Ce);let ye=i.length/3,Qe=y.generateSideWallUV(n,i,ye-6,ye-3,ye-2,ye-1);xt(Qe[0]),xt(Qe[1]),xt(Qe[3]),xt(Qe[1]),xt(Qe[2]),xt(Qe[3])}function rt(te){i.push(l[te*3+0]),i.push(l[te*3+1]),i.push(l[te*3+2])}function xt(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return dg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Pl[i.type]().fromJSON(i)),new r(n,e.options)}},ug={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ee(s,o),new ee(a,l),new ee(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],g=e[s*3],m=e[s*3+1],x=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ee(o,1-l),new ee(c,1-u),new ee(d,1-p),new ee(g,1-x)]:[new ee(a,1-l),new ee(h,1-u),new ee(f,1-p),new ee(m,1-x)]}};function dg(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class r extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Ks=class r extends Ho{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cn=class r extends at{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],g=[],m=[];for(let x=0;x<h;x++){let y=x*d-o;for(let b=0;b<c;b++){let M=b*u-s;p.push(M,-y,0),g.push(0,0,1),m.push(b/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let b=y+c*x,M=y+c*(x+1),w=y+1+c*(x+1),S=y+1+c*x;f.push(b,M,S),f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var vn=class r extends at{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],g=[],m=[];for(let x=0;x<=n;x++){let y=[],b=x/n,M=o+b*a,w=e*Math.cos(M),S=Math.sqrt(e*e-w*w),v=0;x===0&&o===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){let T=_/t,E=i+T*s;u.x=-S*Math.cos(E),u.y=w,u.z=S*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+v,1-b),y.push(c++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let b=h[x][y+1],M=h[x][y],w=h[x+1][y],S=h[x+1][y+1];(x!==0||o>0)&&f.push(b,M,S),(x!==n-1||l<Math.PI)&&f.push(M,w,S)}this.setIndex(f),this.setAttribute("position",new Ge(p,3)),this.setAttribute("normal",new Ge(g,3)),this.setAttribute("uv",new Ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class r extends at{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let x=0;x<=i;x++){let y=x/i*s;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(x/i),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let x=(i+1)*g+m-1,y=(i+1)*(g-1)+m-1,b=(i+1)*(g-1)+m,M=(i+1)*g+m;l.push(x,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ni=class r extends at{constructor(e=new Xo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ee,h=new F,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function g(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),y(),x()}function m(b){h=e.getPointAt(b/t,h);let M=o.normals[b],w=o.binormals[b];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,_=Math.sin(v),T=-Math.cos(v);l.x=T*M.x+_*w.x,l.y=T*M.y+_*w.y,l.z=T*M.z+_*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let M=1;M<=i;M++){let w=(i+1)*(b-1)+(M-1),S=(i+1)*b+(M-1),v=(i+1)*b+M,_=(i+1)*(b-1)+M;p.push(w,S,_),p.push(S,v,_)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=i;M++)c.x=b/t,c.y=M/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Pl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Of(i))i.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Of(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function wn(r){let e={};for(let t=0;t<r.length;t++){let n=rr(r[t]);for(let i in n)e[i]=n[i]}return e}function Of(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function fg(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Nu(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var _i={clone:rr,merge:wn},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(i.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Il=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cn=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yr=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dl=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function wo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function gg(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function xg(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Ci=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nl=class extends Ci{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:s=e,a=2*t-n;break;case Kh:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case Kh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,x=-d*m+2*d*g-d*p,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,b=(-1-f)*m+(1.5+f)*g+.5*p,M=f*m-f*g;for(let w=0;w!==a;++w)s[w]=x*o[h+w]+y*o[c+w]+b*o[l+w]+M*o[u+w];return s}},Fl=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Ul=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends Ci{interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*p;return s}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],x=f*d+p*2,y=u[x],b=u[x+1],M=e*d+p*2,w=h[M],S=h[M+1],v=yg(n,t,y,w,i);s[p]=Ip(v,g,b,S,m)}return s}};function Ip(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function vg(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function yg(r,e,t,n,i){let s=(r-e)/(i-e);for(let o=0;o<8;o++){let a=Ip(s,e,t,n,i)-r;if(Math.abs(a)<1e-10)break;let l=vg(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Fn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),wo(e.settings)&&(n.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case ks:t=this.InterpolantFactoryMethodLinear;break;case dl:t=this.InterpolantFactoryMethodSmooth;break;case Xh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return ks;case this.InterpolantFactoryMethodSmooth:return dl;case this.InterpolantFactoryMethodBezier:return Xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;wo(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;wo(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&s0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let g=t[u+p];if(g!==t[d+p]||g!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,wo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function kf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function zf(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ks;var qi=class extends Fn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Bs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Jo.prototype.ValueTypeName="color";var Yi=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};Yi.prototype.ValueTypeName="number";var Bl=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ut.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ki=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bl(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Fn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Bs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Fn{constructor(e,t,n,i){super(e,t,n,i)}};vs.prototype.ValueTypeName="vector";var Qo=class{constructor(e="",t=-1,n=[],i=pp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(bg(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Fn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=gg(l);l=Bf(l,1,h),c=Bf(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Yi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _g(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return vs;case"color":return Jo;case"quaternion":return Ki;case"bool":case"boolean":return qi;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function bg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_g(r.type);if(r.times===void 0){let n=[],i=[];xg(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),wo(r.settings)&&(t.settings={inTangents:ps(r.settings.inTangents,Float32Array),outTangents:ps(r.settings.outTangents,Float32Array)}),t}var Ei={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Hf(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Hf(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Hf(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var kl=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dp=new kl,vi=class{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},$h=class extends Error{constructor(e,t){super(e),this.response=t}},Zs=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ei.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:i});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,g=0,m=new ReadableStream({start(x){y();function y(){u.read().then(({done:b,value:M})=>{if(b)x.close();else{g+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:g,total:f});for(let S=0,v=h.length;S<v;S++){let _=h[S];_.onProgress&&_.onProgress(w)}x.enqueue(M),y()}},b=>{x.error(b)})}}});return new Response(m)}else throw new $h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ei.add(`file:${e}`,c);let h=Gi[e];delete Gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,zl=class extends vi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=Ar.get(o);u===void 0&&(u=[],Ar.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Nr("img");function l(){h(),t&&t(this);let u=Ar.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),Ei.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var $o=class extends vi{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Hn,a=new Zs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){i!==void 0?i(h):Xe(h);return}s._applyTexData(o,c),t&&t(o,c)},n,i),o}createDataTexture(e){let t=new Hn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:In,e.wrapT=t.wrapT!==void 0?t.wrapT:In,e.magFilter=t.magFilter!==void 0?t.magFilter:St,e.minFilter=t.minFilter!==void 0?t.minFilter:St,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ln),t.mipmapCount===1&&(e.minFilter=St),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},js=class extends vi{constructor(e){super(e)}load(e,t,n,i){let s=new Zt,o=new zl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Js=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new Pe,Gf=new F,Vf=new F,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cl=new F,hl=new Ut,Ti=new F,ta=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cl,hl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cl,hl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cl,hl,Ti.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},fs=new F,Wf=new ee,Xf=new ee,rn=class extends ta{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Wf,Xf),t.subVectors(Xf,Wf)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Kr{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Qs=class extends Js{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Kr{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},ys=class extends Js{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ji=class extends ta{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Kr{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$s=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Vh=new WeakMap,na=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ei.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Vh.has(o)===!0?(i&&i(Vh.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ei.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Vh.set(l,c),Ei.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=-90,Cr=1,Zr=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(Rr,Cr,e,t);i.layers=this.layers,this.add(i);let s=new rn(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let o=new rn(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let a=new rn(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new rn(Rr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new rn(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Hl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ia=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Mg(){this._document.hidden===!1&&this.reset()}var Fu="\\[\\]\\.:\\/",Sg=new RegExp("["+Fu+"]","g"),Uu="[^"+Fu+"]",wg="[^"+Fu.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",Uu),Eg=/(WCOD+)?/.source.replace("WCOD",wg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),Rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),Cg=new RegExp("^"+Tg+Eg+Ag+Rg+"$"),Pg=["material","materials","bones","map"],ul=["__proto__","constructor","prototype"],iu=class{constructor(e,t,n){let i=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Pg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ul.includes(n)||ul.includes(t.objectIndex)||ul.includes(i)||ul.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=iu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rb=new Float32Array(1);var su=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};var Vi=Lg();function Lg(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ig(r){Math.abs(r)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),r=nt(r,-65504,65504),Vi.floatView[0]=r;let e=Vi.uint32View[0],t=e>>23&511;return Vi.baseTable[t]+((e&8388607)>>Vi.shiftTable[t])}function Dg(r){let e=r>>10;return Vi.uint32View[0]=Vi.mantissaTable[Vi.offsetTable[e]+(r&1023)]+Vi.exponentTable[e],Vi.floatView[0]}var bs=class{static toHalfFloat(e){return Ig(e)}static fromHalfFloat(e){return Dg(e)}};function Ou(r,e,t,n){let i=Ng(n);switch(t){case Mu:return r*e;case Kl:return r*e/i.components*i.byteLength;case Zl:return r*e/i.components*i.byteLength;case Ss:return r*e*2/i.components*i.byteLength;case jl:return r*e*2/i.components*i.byteLength;case Su:return r*e*3/i.components*i.byteLength;case si:return r*e*4/i.components*i.byteLength;case Jl:return r*e*4/i.components*i.byteLength;case aa:case la:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $l:case tc:return Math.max(r,16)*Math.max(e,8)/4;case Ql:case ec:return Math.max(r,8)*Math.max(e,8)/2;case nc:case ic:case rc:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sc:case ua:case ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case uc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Tc:case Ec:return Math.ceil(r/4)*Math.ceil(e/4)*8;case da:case Ac:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ng(r){switch(r){case On:case vu:return{byteLength:1,components:1};case $r:case yu:case Nt:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case Xn:case Xl:case hn:return{byteLength:4,components:1};case _u:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tm(){let r=null,e=!1,t=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Ug(r){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(i);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];r.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var Og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sx=`#ifdef USE_GRADIENTMAP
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
}`,wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rx=`#ifdef USE_ANISOTROPY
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`uniform sampler2D dfgLUT;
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
}`,Fx=`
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
#endif`,Ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,$x=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,M1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,ev=`#define MATCAP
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
}`,tv=`#define MATCAP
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
}`,nv=`#define NORMAL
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
}`,iv=`#define NORMAL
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
}`,sv=`#define PHONG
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
}`,rv=`#define PHONG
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
}`,ov=`#define STANDARD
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
}`,av=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,cv=`#define TOON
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
}`,hv=`uniform float size;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,pv=`uniform float rotation;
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
}`,mv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Og,alphahash_pars_fragment:Bg,alphamap_fragment:kg,alphamap_pars_fragment:zg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:Kg,bsdfs:Zg,iridescence_fragment:jg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:ex,clipping_planes_vertex:tx,color_fragment:nx,color_pars_fragment:ix,color_pars_vertex:sx,color_vertex:rx,common:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:xx,envmap_physical_pars_fragment:Rx,envmap_vertex:vx,fog_vertex:yx,fog_pars_vertex:_x,fog_fragment:bx,fog_pars_fragment:Mx,gradientmap_pars_fragment:Sx,lightmap_pars_fragment:wx,lights_lambert_fragment:Tx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Fx,lights_fragment_maps:Ux,lights_fragment_end:Ox,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:zx,logdepthbuf_pars_vertex:Hx,logdepthbuf_vertex:Gx,map_fragment:Vx,map_pars_fragment:Wx,map_particle_fragment:Xx,map_particle_pars_fragment:qx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Zx,morphcolor_vertex:jx,morphnormal_vertex:Jx,morphtarget_pars_vertex:Qx,morphtarget_vertex:$x,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:s1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:f1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:x1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:y1,shadowmap_vertex:_1,shadowmask_pars_fragment:b1,skinbase_vertex:M1,skinning_pars_vertex:S1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:E1,specularmap_pars_fragment:A1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:P1,transmission_pars_fragment:L1,uv_pars_fragment:I1,uv_pars_vertex:D1,uv_vertex:N1,worldpos_vertex:F1,background_vert:U1,background_frag:O1,backgroundCube_vert:B1,backgroundCube_frag:k1,cube_vert:z1,cube_frag:H1,depth_vert:G1,depth_frag:V1,distance_vert:W1,distance_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:K1,linedashed_frag:Z1,meshbasic_vert:j1,meshbasic_frag:J1,meshlambert_vert:Q1,meshlambert_frag:$1,meshmatcap_vert:ev,meshmatcap_frag:tv,meshnormal_vert:nv,meshnormal_frag:iv,meshphong_vert:sv,meshphong_frag:rv,meshphysical_vert:ov,meshphysical_frag:av,meshtoon_vert:lv,meshtoon_frag:cv,points_vert:hv,points_frag:uv,shadow_vert:dv,shadow_frag:fv,sprite_vert:pv,sprite_frag:mv},xa=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Oo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $e(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Qi});s.uniforms.tEquirect.value=t;let o=new Re(i,s),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=St),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Nc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Re(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(r,e,t){return new xa(r,{minFilter:Ln,generateMipmaps:e,type:Nt,colorSpace:xn,depthBuffer:t})}function no(r,e,t){return new bt({name:r,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Pn,blending:Qi,depthTest:!1,depthWrite:!1})}function Np(r){return no(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fp(r){return no(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var gv=256,Up=256,xv=512,zu=class{constructor(e){this._cubeMapGenerator=new Nc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(pa(6/s),16),gv),a=Math.min(2*o,Up),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Fc(o,!1,!1),n.texture.minFilter=St);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===$i||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(pa(i),Up),xv);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vv(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Di={basic:{uniforms:wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:wn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:wn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:wn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new re(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:wn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:wn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:wn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:wn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:wn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:wn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:wn([Te.common,Te.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:wn([Te.lights,Te.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Di.physical={uniforms:wn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Ic={r:0,b:0,g:0},yv=new Pe,nm=new je;nm.set(-1,0,0,0,1,0,0,0,1);function _v(r,e,t,n,i,s){let o=new re(0),a=i===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function g(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===$i||v===Ms||v===ir||v===ra)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=e.get(S)}return S}function m(w){let S=w.background,v=f.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(w,v));let _=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==_){let T=S.image;if(!(T&&(S.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;p===null&&(p=new zu(r)),v.renderTarget=p.fromTexture(S,_,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function x(w){let S=!1,v=g(w);v===null?b(o,a):v&&v.isColor&&(b(v,1),S=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(w,S){let v=g(S);v&&v.isCubeTexture?(c===void 0&&(c=new Re(new $e(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:rr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nm),c.material.toneMapped=ot.getTransfer(v.colorSpace)!==Et,(h!==v||u!==v.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Re(new cn(2,2),new bt({name:"BackgroundMaterial",uniforms:rr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ot.getTransfer(v.colorSpace)!==Et,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,S){w.getRGB(Ic,Nu(r)),t.buffers.color.setClear(Ic.r,Ic.g,Ic.b,S,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,b(o,a)},render:x,addToRenderList:y,dispose:M}}function bv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(C,I,P,D,U){let z=!1,k=u(C,D,P,I);s!==k&&(s=k,c(s.object)),z=f(C,D,P,U),z&&p(C,D,P,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(C,I,P,D),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function u(C,I,P,D){let U=D.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let k=C.isInstancedMesh===!0?C.id:0,K=z[k];K===void 0&&(K={},z[k]=K);let X=K[P.id];X===void 0&&(X={},K[P.id]=X);let Z=X[U];return Z===void 0&&(Z=d(l()),X[U]=Z),Z}function d(C){let I=[],P=[],D=[];for(let U=0;U<t;U++)I[U]=0,P[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,I,P,D){let U=s.attributes,z=I.attributes,k=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let oe=U[X],he=z[X];if(he===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;k++}return s.attributesNum!==k||s.index!==D}function p(C,I,P,D){let U={},z=I.attributes,k=0,K=P.getAttributes();for(let X in K)if(K[X].location>=0){let oe=z[X];oe===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(oe=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(oe=C.instanceColor));let he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),U[X]=he,k++}s.attributes=U,s.attributesNum=k,s.index=D}function g(){let C=s.newAttributes;for(let I=0,P=C.length;I<P;I++)C[I]=0}function m(C){x(C,0)}function x(C,I){let P=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;P[C]=1,D[C]===0&&(r.enableVertexAttribArray(C),D[C]=1),U[C]!==I&&(r.vertexAttribDivisor(C,I),U[C]=I)}function y(){let C=s.newAttributes,I=s.enabledAttributes;for(let P=0,D=I.length;P<D;P++)I[P]!==C[P]&&(r.disableVertexAttribArray(P),I[P]=0)}function b(C,I,P,D,U,z,k){k===!0?r.vertexAttribIPointer(C,I,P,U,z):r.vertexAttribPointer(C,I,P,D,U,z)}function M(C,I,P,D){g();let U=D.attributes,z=P.getAttributes(),k=I.defaultAttributeValues;for(let K in z){let X=z[K];if(X.location>=0){let Z=U[K];if(Z===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let oe=Z.normalized,he=Z.itemSize,Ne=e.get(Z);if(Ne===void 0)continue;let q=Ne.buffer,ae=Ne.type,Ae=Ne.bytesPerElement,Be=ae===r.INT||ae===r.UNSIGNED_INT||Z.gpuType===Xl;if(Z.isInterleavedBufferAttribute){let Me=Z.data,He=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,kt=Z.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ve=0;Ve<X.locationSize;Ve++)x(X.location+Ve,Me.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ve=0;Ve<X.locationSize;Ve++)m(X.location+Ve);r.bindBuffer(r.ARRAY_BUFFER,q);for(let Ve=0;Ve<X.locationSize;Ve++)b(X.location+Ve,he/X.locationSize,ae,oe,He*Ae,(kt+he/X.locationSize*Ve)*Ae,Be)}else{if(Z.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)x(X.location+Me,Z.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Me=0;Me<X.locationSize;Me++)m(X.location+Me);r.bindBuffer(r.ARRAY_BUFFER,q);for(let Me=0;Me<X.locationSize;Me++)b(X.location+Me,he/X.locationSize,ae,oe,he*Ae,he/X.locationSize*Me*Ae,Be)}}else if(k!==void 0){let oe=k[K];if(oe!==void 0)switch(oe.length){case 2:r.vertexAttrib2fv(X.location,oe);break;case 3:r.vertexAttrib3fv(X.location,oe);break;case 4:r.vertexAttrib4fv(X.location,oe);break;default:r.vertexAttrib1fv(X.location,oe)}}}}y()}function w(){T();for(let C in n){let I=n[C];for(let P in I){let D=I[P];for(let U in D){let z=D[U];for(let k in z)h(z[k].object),delete z[k];delete D[U]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let P in I){let D=I[P];for(let U in D){let z=D[U];for(let k in z)h(z[k].object),delete z[k];delete D[U]}}delete n[C.id]}function v(C){for(let I in n){let P=n[I];for(let D in P){let U=P[D];if(U[C.id]===void 0)continue;let z=U[C.id];for(let k in z)h(z[k].object),delete z[k];delete U[C.id]}}}function _(C){for(let I in n){let P=n[I],D=C.isInstancedMesh===!0?C.id:0,U=P[D];if(U!==void 0){for(let z in U){let k=U[z];for(let K in k)h(k[K].object),delete k[K];delete U[z]}delete P[D],Object.keys(P).length===0&&delete n[I]}}}function T(){E(),o=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Mv(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Sv(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==si&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let _=v===Nt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==On&&v!==hn&&!_&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:S}}function wv(r){let e=this,t=null,n=0,i=!1,s=!1,o=new mi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,x=r.get(u);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,b=y*4,M=x.clippingState||null;l.value=M,M=h(p,d,b,f);for(let w=0;w!==b;++w)M[w]=t[w];x.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let x=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,M=f;b!==g;++b,M+=4)o.copy(u[b]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Op=256,Tv=3,Ev=20,im=256,sm=16,Av=3,Rv=new F,Cv=new re,ws=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Rv}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Cv));let m=new Zr(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,pa(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===Ms?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-Tv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pv(),this._integrationMaterial=Lv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/sm);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-Av)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(im*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iv());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Pv(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${im}u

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
	`)}function Lv(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sm}},`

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
	`)}function Iv(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ev}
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
	`)}function Dv(r){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===ir||f===ra)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new xa(p.height);return g.fromEquirectangularTexture(r,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ir||f===ra,g=f===$i||f===Ms;if(p||g){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new ws(r)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new ws(r)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ir?d.mapping=$i:f===ra&&(d.mapping=Ms),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Nv(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&$n("WebGLRenderer: "+n+" extension not supported."),i}}}function Fv(r,e,t,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=s.get(p);g&&(e.remove(g),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],r.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,b=m.count>=65535?zr:kr,M=new b(Math.ceil(y/3)*6,1),w=M.array;if(g!==null){let v=g.array;x=g.version;for(let _=0,T=0;_<y;_+=3){let E=v[_+0],C=v[_+1],I=v[_+2];w[T++]=E,w[T++]=C,w[T++]=C,w[T++]=I,w[T++]=I,w[T++]=E}}else{x=m.version;for(let v=0,_=0;v<y;v+=3){let T=v+0,E=v+1,C=v+2;w[_++]=T,w[_++]=E,w[_++]=E,w[_++]=C,w[_++]=C,w[_++]=T}}M.version=x;let S=s.get(p);S&&e.remove(S),s.set(p,M)}function d(p){let g=s.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Uv(r,e,t){let n;function i(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,d){r.drawElements(n,d,s,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(n,d,s,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ov(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Bv(r,e,t){let n=new WeakMap,i=new gt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let M=a.attributes.position.count*b,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*w*4*u),v=new Lo(S,M,w,u);v.type=hn,v.needsUpdate=!0;let _=b*4;for(let E=0;E<u;E++){let C=m[E],I=x[E],P=y[E],D=M*w*4*E;for(let U=0;U<C.count;U++){let z=U*_;f===!0&&(i.fromBufferAttribute(C,U),S[D+z+0]=i.x,S[D+z+1]=i.y,S[D+z+2]=i.z,S[D+z+3]=0),p===!0&&(i.fromBufferAttribute(I,U),S[D+z+4]=i.x,S[D+z+5]=i.y,S[D+z+6]=i.z,S[D+z+7]=0),g===!0&&(i.fromBufferAttribute(P,U),S[D+z+8]=i.x,S[D+z+9]=i.y,S[D+z+10]=i.z,S[D+z+11]=P.itemSize===4?i.w:1)}}d={count:u,texture:v,size:new ee(M,w)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function kv(r,e,t,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var zv={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Hv(r,e,t,n,i,s){let o=new Ht(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new at;h.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ge([0,2,0,0,2,0],2));let u=new Il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new ji(-1,1,1,-1,0,1),p=null,g=null,m=!1,x,y=null,b=[],M=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,_=o.height;b.length>0&&a===null&&(a=new Ht(v,_,{type:Nt,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(v,_,{type:Nt,depthBuffer:!1,stencilBuffer:!1}));let T=i===!0&&b.some(E=>E.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new xi(v,_),s===!0&&(c.format=Li,c.type=sr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let E=0;E<b.length;E++){let C=b[E];C.setSize&&C.setSize(v,_),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,v){if(m||S.toneMapping===ii&&b.length===0)return!1;if(y=v,v!==null){let _=v.width,T=v.height;(o.width!==_||o.height!==T)&&this.setSize(_,T)}return M===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,m=!0;let v=performance.now(),_=(v-w)/1e3;w=v;let T=o,E=a;for(let C=0;C<b.length;C++){let I=b[C];I.enabled!==!1&&(I.render(S,E,T,_),I.needsSwap!==!1&&(T=E,E=E===a?l:a))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,u.defines={},ot.getTransfer(p)===Et&&(u.defines.SRGB_TRANSFER="");let C=zv[g];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rm=new Zt,om=new xi(1,1),am=new Bo(1),lm=new Lo,cm=new Sl,hm=new Oo,Bp=[],kp=[],zp=new Float32Array(16),Hp=new Float32Array(9),Gp=new Float32Array(4);function io(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Bp[i];if(s===void 0&&(s=new Float32Array(i),Bp[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function un(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function dn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Oc(r,e){let t=kp[e];t===void 0&&(t=new Int32Array(e),kp[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Gv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Vv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2fv(this.addr,e),dn(t,e)}}function Wv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;r.uniform3fv(this.addr,e),dn(t,e)}}function Xv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4fv(this.addr,e),dn(t,e)}}function qv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Gp.set(n),r.uniformMatrix2fv(this.addr,!1,Gp),dn(t,n)}}function Yv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;Hp.set(n),r.uniformMatrix3fv(this.addr,!1,Hp),dn(t,n)}}function Kv(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;zp.set(n),r.uniformMatrix4fv(this.addr,!1,zp),dn(t,n)}}function Zv(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function jv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2iv(this.addr,e),dn(t,e)}}function Jv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3iv(this.addr,e),dn(t,e)}}function Qv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4iv(this.addr,e),dn(t,e)}}function $v(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function ey(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;r.uniform2uiv(this.addr,e),dn(t,e)}}function ty(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;r.uniform3uiv(this.addr,e),dn(t,e)}}function ny(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;r.uniform4uiv(this.addr,e),dn(t,e)}}function Bc(r){return r.version===0&&(r.compareFunction=Au,r.needsUpdate=!0),r}function iy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Bc(om):s=rm,t.setTexture2D(e||s,i)}function sy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||cm,i)}function ry(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Bc(am):s=hm,t.setTextureCube(e||s,i)}function oy(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||lm,i)}function ay(r){switch(r){case 5126:return Gv;case 35664:return Vv;case 35665:return Wv;case 35666:return Xv;case 35674:return qv;case 35675:return Yv;case 35676:return Kv;case 5124:case 35670:return Zv;case 35667:case 35671:return jv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return $v;case 36294:return ey;case 36295:return ty;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}function ly(r,e){r.uniform1fv(this.addr,e)}function cy(r,e){let t=io(e,this.size,2);r.uniform2fv(this.addr,t)}function hy(r,e){let t=io(e,this.size,3);r.uniform3fv(this.addr,t)}function uy(r,e){let t=io(e,this.size,4);r.uniform4fv(this.addr,t)}function dy(r,e){let t=io(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function fy(r,e){let t=io(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function py(r,e){let t=io(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function my(r,e){r.uniform1iv(this.addr,e)}function gy(r,e){r.uniform2iv(this.addr,e)}function xy(r,e){r.uniform3iv(this.addr,e)}function vy(r,e){r.uniform4iv(this.addr,e)}function yy(r,e){r.uniform1uiv(this.addr,e)}function _y(r,e){r.uniform2uiv(this.addr,e)}function by(r,e){r.uniform3uiv(this.addr,e)}function My(r,e){r.uniform4uiv(this.addr,e)}function Sy(r,e,t){let n=this.cache,i=e.length,s=Oc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Bc(om):o=rm;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,s[a])}function wy(r,e,t){let n=this.cache,i=e.length,s=Oc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||cm,s[o])}function Ty(r,e,t){let n=this.cache,i=e.length,s=Oc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Bc(am):o=hm;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,s[a])}function Ey(r,e,t){let n=this.cache,i=e.length,s=Oc(t,i);un(n,s)||(r.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||lm,s[o])}function Ay(r){switch(r){case 5126:return ly;case 35664:return cy;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return yy;case 36294:return _y;case 36295:return by;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ey}}var Hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Bu=/(\w+)(\])?(\[|\.)?/g;function Vp(r,e){r.seq.push(e),r.map[e.id]=e}function Ry(r,e,t){let n=r.name,i=n.length;for(Bu.lastIndex=0;;){let s=Bu.exec(n),o=Bu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Vp(t,c===void 0?new Hu(a,r,e):new Gu(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Vu(a),Vp(t,u)),t=u}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ry(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Wp(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Cy=37297,Py=0;function Ly(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Xp=new je;function Iy(r){ot._getMatrix(Xp,ot.workingColorSpace,r);let e=`mat3( ${Xp.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(r)){case Co:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function qp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ly(r.getShaderSource(e),a)}else return s}function Dy(r,e){let t=Iy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ny={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[fu]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function Fy(r,e){let t=Ny[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dc=new F;function Uy(){ot.getLuminanceCoefficients(Dc);let r=Dc.x.toFixed(4),e=Dc.y.toFixed(4),t=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function By(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ky(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function ga(r){return r!==""}function Yp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(r){return r.replace(zy,Hy)}function Hy(r,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wu(t)}var Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zp(r){return r.replace(Gy,Vy)}function Vy(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Wy={[er]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Xy(r){return Wy[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qy={[Ms]:"ENVMAP_MODE_REFRACTION"};function Yy(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":qy[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ky={[cu]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function Zy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Ky[r.combine]||"ENVMAP_BLENDING_NONE"}function jy(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yy(t),u=Zy(t),d=Oy(t),f=By(s),p=i.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ga).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ga).join(`
`),m.length>0&&(m+=`
`)):(g=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),m=[jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?st.tonemapping_pars_fragment:"",t.toneMapping!==ii?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Dy("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=Wu(o),o=Yp(o,t),o=Kp(o,t),a=Wu(a),a=Yp(a,t),a=Kp(a,t),o=Zp(o),a=Zp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+g+o,b=x+m+a,M=Wp(i,i.VERTEX_SHADER,y),w=Wp(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function S(E){if(r.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(M)||"",P=i.getShaderInfoLog(w)||"",D=C.trim(),U=I.trim(),z=P.trim(),k=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,w);else{let X=qp(i,M,"vertex"),Z=qp(i,w,"fragment");Xe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+X+`
`+Z)}else D!==""?Oe("WebGLProgram: Program Info Log:",D):(U===""||z==="")&&(K=!1);K&&(E.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:g},fragmentShader:{log:z,prefix:m}})}i.deleteShader(M),i.deleteShader(w),v=new to(i,p),_=ky(i,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(p,Cy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Jy=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qu(e),t.set(e,n)),n}},qu=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Qy(r){return r===Ss||r===ua||r===da}function $y(r,e,t,n,i,s){let o=new Io,a=new Xu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,_,T,E,C,I){let P=E.fog,D=C.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||U,z),K=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,oe=Z!==void 0?Z.length:0,he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let Ne,q,ae,Ae;if(K){let we=Di[K];Ne=we.vertexShader,q=we.fragmentShader}else{Ne=v.vertexShader,q=v.fragmentShader;let we=a.getVertexShaderStage(v),it=a.getFragmentShaderStage(v);a.update(v,we,it),ae=we.id,Ae=it.id}let Be=r.getRenderTarget(),Me=r.state.buffers.depth.getReversed(),He=C.isInstancedMesh===!0,kt=C.isBatchedMesh===!0,Ve=!!v.map,rt=!!v.matcap,xt=!!k,te=xt&&k.isPMREMTexture===!0,pe=!!v.aoMap,ue=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,ye=!!v.normalMap,Qe=!!v.displacementMap,ke=!!v.emissiveMap,ct=!!v.metalnessMap,pt=!!v.roughnessMap,_t=v.anisotropy>0,B=v.clearcoat>0,tn=v.diffuseRoughness>0,ht=v.dispersion>0,Lt=v.retroreflectivity>0,de=v.iridescence>0,Yt=v.sheen>0,We=v.transmission>0,Ke=_t&&!!v.anisotropyMap,L=B&&!!v.clearcoatMap,A=B&&!!v.clearcoatNormalMap,G=B&&!!v.clearcoatRoughnessMap,ne=tn&&!!v.diffuseRoughnessMap,$=de&&!!v.iridescenceMap,fe=de&&!!v.iridescenceThicknessMap,ge=Yt&&!!v.sheenColorMap,J=Yt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,me=!!v.specularColorMap,Le=!!v.specularIntensityMap,N=We&&!!v.transmissionMap,j=We&&!!v.thicknessMap,ie=!!v.gradientMap,ce=!!v.alphaMap,be=v.alphaTest>0,Se=!!v.alphaHash,qe=!!v.extensions,se=ii;v.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(se=r.toneMapping);let tt=te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ue={shaderID:K,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:q,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:Ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:kt,batchingColor:kt&&C._colorsTexture!==null,instancing:He,instancingColor:He&&C.instanceColor!==null,instancingMorph:He&&C.morphTexture!==null,outputColorSpace:Be===null?r.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ve,matcap:rt,envMap:xt,envMapMode:xt&&k.mapping,envMapPMREM:te,envMapMaxLod:te?tt.length-1:null,envMapSize:te?tt[0].width:null,aoMap:pe,lightMap:ue,bumpMap:Ce,normalMap:ye,displacementMap:Qe,emissiveMap:ke,normalMapObjectSpace:ye&&v.normalMapType===gp,normalMapTangentSpace:ye&&v.normalMapType===Rc,packedNormalMap:ye&&v.normalMapType===Rc&&Qy(v.normalMap.format),metalnessMap:ct,roughnessMap:pt,anisotropy:_t,anisotropyMap:Ke,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:tn,diffuseRoughnessMap:ne,dispersion:ht,retroreflection:Lt,iridescence:de,iridescenceMap:$,iridescenceThicknessMap:fe,sheen:Yt,sheenColorMap:ge,sheenRoughnessMap:J,specularMap:Q,specularColorMap:me,specularIntensityMap:Le,transmission:We,transmissionMap:N,thicknessMap:j,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Jr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:be,alphaHash:Se,combine:v.combine,mapUv:Ve&&f(v.map.channel),aoMapUv:pe&&f(v.aoMap.channel),lightMapUv:ue&&f(v.lightMap.channel),bumpMapUv:Ce&&f(v.bumpMap.channel),normalMapUv:ye&&f(v.normalMap.channel),displacementMapUv:Qe&&f(v.displacementMap.channel),emissiveMapUv:ke&&f(v.emissiveMap.channel),metalnessMapUv:ct&&f(v.metalnessMap.channel),roughnessMapUv:pt&&f(v.roughnessMap.channel),anisotropyMapUv:Ke&&f(v.anisotropyMap.channel),clearcoatMapUv:L&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:me&&f(v.specularColorMap.channel),specularIntensityMapUv:Le&&f(v.specularIntensityMap.channel),transmissionMapUv:N&&f(v.transmissionMap.channel),thicknessMapUv:j&&f(v.thicknessMap.channel),alphaMapUv:ce&&f(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||_t),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Ve||ce),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&ye===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:he,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Ve&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:ke&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)_.push(T),_.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(m(_,v),x(_,v)),_.push(v.customProgramCacheKey),_.join()}function m(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function x(v,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let _=d[v.type],T;if(_){let E=Di[_];T=_i.clone(E.uniforms)}else T=v.uniforms;return T}function b(v,_){let T=h.get(_);return T!==void 0?++T.usedTimes:(T=new jy(r,_,v,i),c.push(T),h.set(_,T)),T}function M(v){if(--v.usedTimes===0){let _=c.indexOf(v);c[_]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:S}}function e_(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function t_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Jp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Qp(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,g,m,x){let y=r[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:x},r[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=m,y.group=x),e++,y}function l(d,f,p,g,m,x,y){y.reversedDepth===!0&&(m=-m);let b=a(d,f,p,g,m,x);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(d,f,p,g,m,x){let y=a(d,f,p,g,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||t_),n.length>1&&n.sort(f||Jp),i.length>1&&i.sort(f||Jp)}function u(){for(let d=e,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:u,sort:h}}function n_(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new Qp,r.set(n,[o])):i>=s.length?(o=new Qp,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function i_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new re};break;case"SpotLight":t={position:new F,direction:new F,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new F,halfWidth:new F,halfHeight:new F};break}return r[e.id]=t,t}}}function s_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var r_=0;function o_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function a_(r){let e=new i_,t=s_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,s=new Pe,o=new Pe;function a(c){let h=0,u=0,d=0,f=0,p=0,g=0,m=0,x=0,y=0,b=0,M=0,w=0,S=0,v=0,_=0,T=0;c.sort(o_);for(let C=0,I=c.length;C<I;C++){let P=c[C],D=P.color,U=P.intensity,z=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ss?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=D.r*U,u+=D.g*U,d+=D.b*U;else if(P.isSunLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=k;let oe=X.getViewportCount();for(let he=0;he<oe;he++)n.sunShadowMatrix[g+he]=X.getMatrix(he),n.sunShadowCascade[g+he]=X._cascadeData[he];g+=oe,p++}n.sun[f]=K,f++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=K,m++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(D).multiplyScalar(U),K.distance=z,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,n.spot[y]=K;let X=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,X.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[y]=X.matrix,P.castShadow){let Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,n.spotShadow[y]=Z,n.spotShadowMap[y]=k,v++}y++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(D).multiplyScalar(U),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=K,b++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity),K.distance=P.distance,K.decay=P.decay,P.castShadow){let X=P.shadow,Z=t.get(P);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,n.pointShadow[x]=Z,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=P.shadow.matrix,S++}n.point[x]=K,x++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(U),K.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[M]=K,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==f||E.directionalLength!==m||E.pointLength!==x||E.spotLength!==y||E.rectAreaLength!==b||E.hemiLength!==M||E.numSunShadows!==p||E.numDirectionalShadows!==w||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-T,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=T,E.sunLength=f,E.directionalLength=m,E.pointLength=x,E.spotLength=y,E.rectAreaLength=b,E.hemiLength=M,E.numSunShadows=p,E.numDirectionalShadows=w,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=_,n.version=r_++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=0,x=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let w=n.rectArea[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),s.copy(M.matrixWorld),s.premultiply(x),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function $p(r){let e=new a_(r),t=[],n=[],i=[];function s(u){h.camera=u,t.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function l_(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new $p(r),e.set(i,[a])):s>=o.length?(a=new $p(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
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
}`,u_=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],d_=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],em=new Pe,ma=new F,ku=new F;function f_(r,e,t){let n=new gs,i=new ee,s=new ee,o=new gt,a=new Yr,l=new Dl,c={},h=t.maxTextureSize,u={[Pi]:Pn,[Pn]:Pi,[Un]:Un},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new at;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Re(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let x=this.type;this.render=function(S,v,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Kf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let T=r.getRenderTarget(),E=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Qi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=x!==this.type;P&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=S.length;D<U;D++){let z=S[D],k=z.shadow;if(k===void 0){Oe("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let K=k.getFrameExtents();i.multiply(K),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/K.x),i.x=s.x*K.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/K.y),i.y=s.y*K.y,k.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===jr){if(z.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ht(i.x,i.y,{format:Ss,type:Nt,minFilter:St,magFilter:St,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new xi(i.x,i.y,hn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt}else z.isPointLight?(k.map=new xa(i.x),k.map.depthTexture=new Bo(i.x,Xn)):(k.map=new Ht(i.x,i.y),k.map.depthTexture=new xi(i.x,i.y,Xn)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Ai,this.type===er?(k.map.depthTexture.compareFunction=X?Eu:Tu,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,_);let oe=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:_.layers;for(let he=0;he<Z;he++){let Ne=k.getCamera(he);if(z.isPointLight){let q=k.camera,ae=k.matrix,Ae=z.distance||q.far;Ae!==q.far&&(q.far=Ae,q.updateProjectionMatrix()),ma.setFromMatrixPosition(z.matrixWorld),q.position.copy(ma),ku.copy(q.position),ku.add(u_[he]),q.up.copy(d_[he]),q.lookAt(ku),q.updateMatrixWorld(),ae.makeTranslation(-ma.x,-ma.y,-ma.z),em.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(em,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,he),r.clear();else{he===0&&(r.setRenderTarget(k.map),r.clear());let q=k.getViewport(he);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),I.viewport(o)}n=k.getFrustum(he),M(v,_,Ne,z,oe,this.type)}k.isPointLightShadow!==!0&&this.type===jr&&y(k,_),k.needsUpdate=!1}x=this.type,m.needsUpdate=!1,r.setRenderTarget(T,E,C)};function y(S,v){let _=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ht(i.x,i.y,{format:Ss,type:Nt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(v,null,_,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(v,null,_,f,g,null)}function b(S,v,_,T){let E=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=_.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=E.uuid,P=v.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let U=D[P];U===void 0&&(U=E.clone(),D[P]=U,v.addEventListener("dispose",w)),E=U}if(E.visible=v.visible,E.wireframe=v.wireframe,T===jr?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:u[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=r.properties.get(E);I.light=_}return E}function M(S,v,_,T,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===jr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let D=e.update(S),U=S.material;if(Array.isArray(U)){let z=D.groups;for(let k=0,K=z.length;k<K;k++){let X=z[k],Z=U[X.materialIndex];if(Z&&Z.visible){let oe=b(S,Z,T,C);S.onBeforeShadow(r,S,v,_,D,oe,X),r.renderBufferDirect(_,null,D,oe,S,X),S.onAfterShadow(r,S,v,_,D,oe,X)}}}else if(U.visible){let z=b(S,U,T,C);S.onBeforeShadow(r,S,v,_,D,z,null),r.renderBufferDirect(_,null,D,z,S,null),S.onAfterShadow(r,S,v,_,D,z,null)}}let P=S.children;for(let D=0,U=P.length;D<U;D++)M(P[D],v,_,T,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(let _ in c){let T=c[_],E=S.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function p_(r,e){function t(){let N=!1,j=new gt,ie=null,ce=new gt(0,0,0,0);return{setMask:function(be){ie!==be&&!N&&(r.colorMask(be,be,be,be),ie=be)},setLocked:function(be){N=be},setClear:function(be,Se,qe,se,tt){tt===!0&&(be*=se,Se*=se,qe*=se),j.set(be,Se,qe,se),ce.equals(j)===!1&&(r.clearColor(be,Se,qe,se),ce.copy(j))},reset:function(){N=!1,ie=null,ce.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,ie=null,ce=null,be=null;return{setReversed:function(Se){if(j!==Se){let qe=e.get("EXT_clip_control");Se?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),j=Se;let se=be;be=null,this.setClear(se)}},getReversed:function(){return j},setTest:function(Se){Se?Me(r.DEPTH_TEST):He(r.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!N&&(r.depthMask(Se),ie=Se)},setFunc:function(Se){if(j&&(Se=Ep[Se]),ce!==Se){switch(Se){case pl:r.depthFunc(r.NEVER);break;case ml:r.depthFunc(r.ALWAYS);break;case gl:r.depthFunc(r.LESS);break;case Lr:r.depthFunc(r.LEQUAL);break;case xl:r.depthFunc(r.EQUAL);break;case vl:r.depthFunc(r.GEQUAL);break;case yl:r.depthFunc(r.GREATER);break;case _l:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ce=Se}},setLocked:function(Se){N=Se},setClear:function(Se){be!==Se&&(be=Se,j&&(Se=1-Se),r.clearDepth(Se))},reset:function(){N=!1,ie=null,ce=null,be=null,j=!1}}}function i(){let N=!1,j=null,ie=null,ce=null,be=null,Se=null,qe=null,se=null,tt=null;return{setTest:function(Ue){N||(Ue?Me(r.STENCIL_TEST):He(r.STENCIL_TEST))},setMask:function(Ue){j!==Ue&&!N&&(r.stencilMask(Ue),j=Ue)},setFunc:function(Ue,we,it){(ie!==Ue||ce!==we||be!==it)&&(r.stencilFunc(Ue,we,it),ie=Ue,ce=we,be=it)},setOp:function(Ue,we,it){(Se!==Ue||qe!==we||se!==it)&&(r.stencilOp(Ue,we,it),Se=Ue,qe=we,se=it)},setLocked:function(Ue){N=Ue},setClear:function(Ue){tt!==Ue&&(r.clearStencil(Ue),tt=Ue)},reset:function(){N=!1,j=null,ie=null,ce=null,be=null,Se=null,qe=null,se=null,tt=null}}}let s=new t,o=new n,a=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,b=null,M=null,w=null,S=null,v=null,_=new re(0,0,0),T=0,E=!1,C=null,I=null,P=null,D=null,U=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=K>=2);let Z=null,oe={},he=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),q=new gt().fromArray(he),ae=new gt().fromArray(Ne);function Ae(N,j,ie,ce){let be=new Uint8Array(4),Se=r.createTexture();r.bindTexture(N,Se),r.texParameteri(N,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(N,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qe=0;qe<ie;qe++)N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY?r.texImage3D(j,0,r.RGBA,1,1,ce,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(j+qe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return Se}let Be={};Be[r.TEXTURE_2D]=Ae(r.TEXTURE_2D,r.TEXTURE_2D,1),Be[r.TEXTURE_CUBE_MAP]=Ae(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[r.TEXTURE_2D_ARRAY]=Ae(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Be[r.TEXTURE_3D]=Ae(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(r.DEPTH_TEST),o.setFunc(Lr),ye(!1),Qe(ru),Me(r.CULL_FACE),ue(Qi);function Me(N){h[N]!==!0&&(r.enable(N),h[N]=!0)}function He(N){h[N]!==!1&&(r.disable(N),h[N]=!1)}function kt(N,j){return N===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===j&&d[r.READ_FRAMEBUFFER]===j?!1:(r.bindFramebuffer(r.FRAMEBUFFER,j),d[r.DRAW_FRAMEBUFFER]=j,d[r.READ_FRAMEBUFFER]=j,!0):d[N]===j?!1:(r.bindFramebuffer(N,j),d[N]=j,!0)}function Ve(N){return N===r.FRAMEBUFFER&&(N=r.DRAW_FRAMEBUFFER),d[N]||null}function rt(N,j){let ie=p,ce=!1;if(N){ie=f.get(j),ie===void 0&&(ie=[],f.set(j,ie));let be=N.textures;if(ie.length!==be.length||ie[0]!==r.COLOR_ATTACHMENT0){for(let Se=0,qe=be.length;Se<qe;Se++)ie[Se]=r.COLOR_ATTACHMENT0+Se;ie.length=be.length,ce=!0}}else ie[0]!==r.BACK&&(ie[0]=r.BACK,ce=!0);ce&&r.drawBuffers(ie)}function xt(N){return g!==N?(r.useProgram(N),g=N,!0):!1}let te={[nr]:r.FUNC_ADD,[Zf]:r.FUNC_SUBTRACT,[jf]:r.FUNC_REVERSE_SUBTRACT};te[Jf]=r.MIN,te[Qf]=r.MAX;let pe={[$f]:r.ZERO,[Vl]:r.ONE,[ep]:r.SRC_COLOR,[lu]:r.SRC_ALPHA,[op]:r.SRC_ALPHA_SATURATE,[sp]:r.DST_COLOR,[np]:r.DST_ALPHA,[tp]:r.ONE_MINUS_SRC_COLOR,[sa]:r.ONE_MINUS_SRC_ALPHA,[rp]:r.ONE_MINUS_DST_COLOR,[ip]:r.ONE_MINUS_DST_ALPHA,[ap]:r.CONSTANT_COLOR,[lp]:r.ONE_MINUS_CONSTANT_COLOR,[cp]:r.CONSTANT_ALPHA,[hp]:r.ONE_MINUS_CONSTANT_ALPHA};function ue(N,j,ie,ce,be,Se,qe,se,tt,Ue){if(N===Qi){m===!0&&(He(r.BLEND),m=!1);return}if(m===!1&&(Me(r.BLEND),m=!0),N!==Gl){if(N!==x||Ue!==E){if((y!==nr||w!==nr)&&(r.blendEquation(r.FUNC_ADD),y=nr,w=nr),Ue)switch(N){case Jr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tr:r.blendFunc(r.ONE,r.ONE);break;case ou:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case au:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case Jr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case tr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ou:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}b=null,M=null,S=null,v=null,_.set(0,0,0),T=0,x=N,E=Ue}return}be=be||j,Se=Se||ie,qe=qe||ce,(j!==y||be!==w)&&(r.blendEquationSeparate(te[j],te[be]),y=j,w=be),(ie!==b||ce!==M||Se!==S||qe!==v)&&(r.blendFuncSeparate(pe[ie],pe[ce],pe[Se],pe[qe]),b=ie,M=ce,S=Se,v=qe),(se.equals(_)===!1||tt!==T)&&(r.blendColor(se.r,se.g,se.b,tt),_.copy(se),T=tt),x=N,E=!1}function Ce(N,j){N.side===Un?He(r.CULL_FACE):Me(r.CULL_FACE);let ie=N.side===Pn;j&&(ie=!ie),ye(ie),N.blending===Jr&&N.transparent===!1?ue(Qi):ue(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let ce=N.stencilWrite;a.setTest(ce),ce&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ct(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(r.SAMPLE_ALPHA_TO_COVERAGE):He(r.SAMPLE_ALPHA_TO_COVERAGE)}function ye(N){C!==N&&(N?r.frontFace(r.CW):r.frontFace(r.CCW),C=N)}function Qe(N){N!==qf?(Me(r.CULL_FACE),N!==I&&(N===ru?r.cullFace(r.BACK):N===Yf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):He(r.CULL_FACE),I=N}function ke(N){N!==P&&(k&&r.lineWidth(N),P=N)}function ct(N,j,ie){N?(Me(r.POLYGON_OFFSET_FILL),(D!==j||U!==ie)&&(D=j,U=ie,o.getReversed()&&(j=-j,ie=-ie),r.polygonOffset(j,ie))):He(r.POLYGON_OFFSET_FILL)}function pt(N){N?Me(r.SCISSOR_TEST):He(r.SCISSOR_TEST)}function _t(N){N===void 0&&(N=r.TEXTURE0+z-1),Z!==N&&(r.activeTexture(N),Z=N)}function B(N,j,ie){ie===void 0&&(Z===null?ie=r.TEXTURE0+z-1:ie=Z);let ce=oe[ie];ce===void 0&&(ce={type:void 0,texture:void 0},oe[ie]=ce),(ce.type!==N||ce.texture!==j)&&(Z!==ie&&(r.activeTexture(ie),Z=ie),r.bindTexture(N,j||Be[N]),ce.type=N,ce.texture=j)}function tn(){let N=oe[Z];N!==void 0&&N.type!==void 0&&(r.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ht(){try{r.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Lt(){try{r.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function de(){try{r.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Yt(){try{r.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function We(){try{r.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ke(){try{r.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function L(){try{r.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function A(){try{r.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function G(){try{r.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ne(){try{r.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function $(N){return u[N]!==void 0?u[N]:r.getParameter(N)}function fe(N,j){u[N]!==j&&(r.pixelStorei(N,j),u[N]=j)}function ge(N){q.equals(N)===!1&&(r.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function J(N){ae.equals(N)===!1&&(r.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Q(N,j){let ie=c.get(j);ie===void 0&&(ie=new WeakMap,c.set(j,ie));let ce=ie.get(N);ce===void 0&&(ce=r.getUniformBlockIndex(j,N.name),r.uniformBlockBinding(j,ce,ce),ie.set(N,ce))}function me(N,j,ie){let be=c.get(j).get(N);l[be]!==ie&&(r.bindBufferBase(r.UNIFORM_BUFFER,be,ie),l[be]=ie)}function Le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,oe={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,x=null,y=null,b=null,M=null,w=null,S=null,v=null,_=new re(0,0,0),T=0,E=!1,C=null,I=null,P=null,D=null,U=null,q.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:He,bindFramebuffer:kt,getBoundFramebuffer:Ve,drawBuffers:rt,useProgram:xt,setBlending:ue,setMaterial:Ce,setFlipSided:ye,setCullFace:Qe,setLineWidth:ke,setPolygonOffset:ct,setScissorTest:pt,activeTexture:_t,bindTexture:B,unbindTexture:tn,compressedTexImage2D:ht,compressedTexImage3D:Lt,texImage2D:G,texImage3D:ne,pixelStorei:fe,getParameter:$,updateUBOMapping:Q,uniformBlockBinding:me,texStorage2D:L,texStorage3D:A,texSubImage2D:de,texSubImage3D:Yt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:ge,viewport:J,reset:Le}}function m_(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):Nr("canvas")}function y(L,A,G){let ne=1,$=Ke(L);if(($.width>G||$.height>G)&&(ne=G/Math.max($.width,$.height)),ne<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let fe=Math.floor(ne*$.width),ge=Math.floor(ne*$.height);d===void 0&&(d=x(fe,ge));let J=A?x(fe,ge):d;return J.width=fe,J.height=ge,J.getContext("2d").drawImage(L,0,0,fe,ge),Oe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+fe+"x"+ge+")."),J}else return"data"in L&&Oe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function b(L){return L.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){r.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(L,A,G,ne,$,fe=!1){if(L!==null){if(r[L]!==void 0)return r[L];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;ne&&(ge=e.get("EXT_texture_norm16"),ge||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===r.RED&&(G===r.FLOAT&&(J=r.R32F),G===r.HALF_FLOAT&&(J=r.R16F),G===r.UNSIGNED_BYTE&&(J=r.R8),G===r.UNSIGNED_SHORT&&ge&&(J=ge.R16_EXT),G===r.SHORT&&ge&&(J=ge.R16_SNORM_EXT)),A===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.R8UI),G===r.UNSIGNED_SHORT&&(J=r.R16UI),G===r.UNSIGNED_INT&&(J=r.R32UI),G===r.BYTE&&(J=r.R8I),G===r.SHORT&&(J=r.R16I),G===r.INT&&(J=r.R32I)),A===r.RG&&(G===r.FLOAT&&(J=r.RG32F),G===r.HALF_FLOAT&&(J=r.RG16F),G===r.UNSIGNED_BYTE&&(J=r.RG8),G===r.UNSIGNED_SHORT&&ge&&(J=ge.RG16_EXT),G===r.SHORT&&ge&&(J=ge.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RG8UI),G===r.UNSIGNED_SHORT&&(J=r.RG16UI),G===r.UNSIGNED_INT&&(J=r.RG32UI),G===r.BYTE&&(J=r.RG8I),G===r.SHORT&&(J=r.RG16I),G===r.INT&&(J=r.RG32I)),A===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RGB8UI),G===r.UNSIGNED_SHORT&&(J=r.RGB16UI),G===r.UNSIGNED_INT&&(J=r.RGB32UI),G===r.BYTE&&(J=r.RGB8I),G===r.SHORT&&(J=r.RGB16I),G===r.INT&&(J=r.RGB32I)),A===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(J=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(J=r.RGBA16UI),G===r.UNSIGNED_INT&&(J=r.RGBA32UI),G===r.BYTE&&(J=r.RGBA8I),G===r.SHORT&&(J=r.RGBA16I),G===r.INT&&(J=r.RGBA32I)),A===r.RGB&&(G===r.UNSIGNED_SHORT&&ge&&(J=ge.RGB16_EXT),G===r.SHORT&&ge&&(J=ge.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(J=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(J=r.R11F_G11F_B10F)),A===r.RGBA){let Q=fe?Co:ot.getTransfer($);G===r.FLOAT&&(J=r.RGBA32F),G===r.HALF_FLOAT&&(J=r.RGBA16F),G===r.UNSIGNED_BYTE&&(J=Q===Et?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&ge&&(J=ge.RGBA16_EXT),G===r.SHORT&&ge&&(J=ge.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(J=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(J=r.RGB5_A1)}return(J===r.R16F||J===r.R32F||J===r.RG16F||J===r.RG32F||J===r.RGBA16F||J===r.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(L,A){let G;return L?A===null||A===Xn||A===sr?G=r.DEPTH24_STENCIL8:A===hn?G=r.DEPTH32F_STENCIL8:A===$r&&(G=r.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xn||A===sr?G=r.DEPTH_COMPONENT24:A===hn?G=r.DEPTH_COMPONENT32F:A===$r&&(G=r.DEPTH_COMPONENT16),G}function _(L,A){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rt&&L.minFilter!==St?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function T(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),g.register(L,A,A)}function E(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),g.unregister(A))}function C(L){P(L.target)}function I(L){D(L.target)}function P(L){L.removeEventListener("dispose",C),E(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function D(L){L.removeEventListener("dispose",I),E(L),K(L)}function U(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):P(A))}p.clear(),u.clear()}function z(L){let A=n.get(L);if(A.__webglInit===void 0)return;let G=L.source,ne=f.get(G);if(ne){let $=ne[A.__cacheKey];$.usedTimes--,$.usedTimes===0&&k(L),Object.keys(ne).length===0&&f.delete(G)}n.remove(L)}function k(L){let A=n.get(L);r.deleteTexture(A.__webglTexture);let G=L.source,ne=f.get(G);delete ne[A.__cacheKey],o.memory.textures--}function K(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=L.depthTexture;if(G&&G.renderTarget===L&&P(G),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let fe=0;fe<A.__webglFramebuffer[$].length;fe++)r.deleteFramebuffer(A.__webglFramebuffer[$][fe]);else r.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)r.deleteFramebuffer(A.__webglFramebuffer[$]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=L.textures;for(let $=0,fe=ne.length;$<fe;$++){let ge=n.get(ne[$]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(ne[$])}n.remove(L)}let X=0;function Z(){X=0}function oe(){return X}function he(L){X=L}function Ne(){let L=X;return L>=i.maxTextures&&Oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,L}function q(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ae(L,A){let G=n.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){let ne=L.image;if(ne===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(G,L,A);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+A)}function Ae(L,A){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ue(G,L,A);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+A)}function Be(L,A){let G=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ue(G,L,A);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+A)}function Me(L,A){let G=n.get(L);if(L.version>0&&G.__version!==L.version){Ce(G,L,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+A)}let He={[ei]:r.REPEAT,[In]:r.CLAMP_TO_EDGE,[Ir]:r.MIRRORED_REPEAT},kt={[Rt]:r.NEAREST,[Qr]:r.NEAREST_MIPMAP_NEAREST,[oa]:r.NEAREST_MIPMAP_LINEAR,[St]:r.LINEAR,[Wl]:r.LINEAR_MIPMAP_NEAREST,[Ln]:r.LINEAR_MIPMAP_LINEAR},Ve={[vp]:r.NEVER,[Au]:r.ALWAYS,[yp]:r.LESS,[Tu]:r.LEQUAL,[_p]:r.EQUAL,[Eu]:r.GEQUAL,[bp]:r.GREATER,[Mp]:r.NOTEQUAL};function rt(L,A){let G=A.magFilter,ne=A.minFilter;if(A.type===hn&&A.format!==Ai&&A.format!==Li&&e.has("OES_texture_float_linear")===!1&&((G!==Rt||ne!==Rt&&ne!==Qr)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Rt,ne=ne!==Rt&&ne!==St&&A.mipmaps.length>0?Qr:Rt),r.texParameteri(L,r.TEXTURE_WRAP_S,He[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,He[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,He[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,kt[G]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,kt[ne]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Rt||A.minFilter!==oa&&A.minFilter!==Ln||A.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function xt(L,A){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),T(A));let ne=A.source,$=f.get(ne);$===void 0&&($={},f.set(ne,$));let fe=q(A);if(fe!==L.__cacheKey){$[fe]===void 0&&($[fe]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),$[fe].usedTimes++;let ge=$[L.__cacheKey];ge!==void 0&&($[L.__cacheKey].usedTimes--,ge.usedTimes===0&&k(A)),L.__cacheKey=fe,L.__webglTexture=$[fe].texture}return G}function te(L,A,G){return Math.floor(Math.floor(L/G)/A)}function pe(L,A,G,ne){let fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,G,ne,A.data);else{fe.sort((Le,N)=>Le.start-N.start);let ge=0;for(let Le=1;Le<fe.length;Le++){let N=fe[ge],j=fe[Le],ie=N.start+N.count,ce=te(j.start,A.width,4),be=te(N.start,A.width,4);j.start<=ie+1&&ce===be&&te(j.start+j.count-1,A.width,4)===ce?N.count=Math.max(N.count,j.start+j.count-N.start):(++ge,fe[ge]=j)}fe.length=ge+1;let J=t.getParameter(r.UNPACK_ROW_LENGTH),Q=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let Le=0,N=fe.length;Le<N;Le++){let j=fe[Le],ie=Math.floor(j.start/4),ce=Math.ceil(j.count/4),be=ie%A.width,Se=Math.floor(ie/A.width),qe=ce,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,be),t.pixelStorei(r.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(r.TEXTURE_2D,0,be,Se,qe,se,G,ne,A.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,J),t.pixelStorei(r.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function ue(L,A,G){let ne=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=r.TEXTURE_3D);let $=xt(L,A),fe=A.source;t.bindTexture(ne,L.__webglTexture,r.TEXTURE0+G);let ge=n.get(fe);if(fe.version!==ge.__version||$===!0){if(t.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let se=ot.getPrimaries(ot.workingColorSpace),tt=A.colorSpace===es?null:ot.getPrimaries(A.colorSpace),Ue=A.colorSpace===es||se===tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=y(A.image,!1,i.maxTextureSize);Q=We(A,Q);let me=s.convert(A.format,A.colorSpace),Le=s.convert(A.type),N=S(A.internalFormat,me,Le,A.normalized,A.colorSpace,A.isVideoTexture);rt(ne,A);let j,ie=A.mipmaps,ce=A.isVideoTexture!==!0,be=ge.__version===void 0||$===!0,Se=fe.dataReady,qe=_(A,Q);if(A.isDepthTexture)N=v(A.format===Li,A.type),be&&(ce?t.texStorage2D(r.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Le,null));else if(A.isDataTexture)if(ie.length>0){ce&&be&&t.texStorage2D(r.TEXTURE_2D,qe,N,ie[0].width,ie[0].height);for(let se=0,tt=ie.length;se<tt;se++)j=ie[se],ce?Se&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,me,Le,j.data):t.texImage2D(r.TEXTURE_2D,se,N,j.width,j.height,0,me,Le,j.data);A.generateMipmaps=!1}else ce?(be&&t.texStorage2D(r.TEXTURE_2D,qe,N,Q.width,Q.height),Se&&pe(A,Q,me,Le)):t.texImage2D(r.TEXTURE_2D,0,N,Q.width,Q.height,0,me,Le,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,N,ie[0].width,ie[0].height,Q.depth);for(let se=0,tt=ie.length;se<tt;se++)if(j=ie[se],A.format!==si)if(me!==null)if(ce){if(Se)if(A.layerUpdates.size>0){let Ue=Ou(j.width,j.height,A.format,A.type);for(let we of A.layerUpdates){let it=j.data.subarray(we*Ue/j.data.BYTES_PER_ELEMENT,(we+1)*Ue/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,we,j.width,j.height,1,me,it)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Q.depth,me,j.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,N,j.width,j.height,Q.depth,0,j.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Se&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,Q.depth,me,Le,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,N,j.width,j.height,Q.depth,0,me,Le,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ce&&be&&t.texStorage2D(r.TEXTURE_2D,qe,N,ie[0].width,ie[0].height);for(let se=0,tt=ie.length;se<tt;se++)j=ie[se],A.format!==si?me!==null?ce?Se&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(r.TEXTURE_2D,se,N,j.width,j.height,0,j.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Se&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,me,Le,j.data):t.texImage2D(r.TEXTURE_2D,se,N,j.width,j.height,0,me,Le,j.data)}else if(A.isDataArrayTexture)if(ce){if(be&&t.texStorage3D(r.TEXTURE_2D_ARRAY,qe,N,Q.width,Q.height,Q.depth),Se)if(A.layerUpdates.size>0){let se=Ou(Q.width,Q.height,A.format,A.type);for(let tt of A.layerUpdates){let Ue=Q.data.subarray(tt*se/Q.data.BYTES_PER_ELEMENT,(tt+1)*se/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,Q.width,Q.height,1,me,Le,Ue)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,me,Le,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,me,Le,Q.data);else if(A.isData3DTexture)ce?(be&&t.texStorage3D(r.TEXTURE_3D,qe,N,Q.width,Q.height,Q.depth),Se&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,me,Le,Q.data)):t.texImage3D(r.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,me,Le,Q.data);else if(A.isFramebufferTexture){if(be)if(ce)t.texStorage2D(r.TEXTURE_2D,qe,N,Q.width,Q.height);else{let se=Q.width,tt=Q.height;for(let Ue=0;Ue<qe;Ue++)t.texImage2D(r.TEXTURE_2D,Ue,N,se,tt,0,me,Le,null),se>>=1,tt>>=1}}else if(A.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let se=r.canvas;if(se.getAttribute("content")!=="drawable"&&se.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==se){se.appendChild(Q),u.add(A),se.onpaint=it=>{let nn=it.changedElements;for(let ci of u)nn.includes(ci.image)&&(ci.needsUpdate=!0)},se.requestPaint();return}let tt;try{tt=se.getElementImageDefaultSize(Q)}catch(it){if(it.name!=="InvalidStateError")throw it;se.requestPaint();return}let Ue=Math.ceil(tt.width),we=Math.ceil(tt.height);if(Ue===0||we===0)return;(be||L.__width!==Ue||L.__height!==we)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Ue,we,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=Ue,L.__height=we),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Q,{width:Ue,height:we}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ce&&be){let se=Ke(ie[0]);t.texStorage2D(r.TEXTURE_2D,qe,N,se.width,se.height)}for(let se=0,tt=ie.length;se<tt;se++)j=ie[se],ce?Se&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,me,Le,j):t.texImage2D(r.TEXTURE_2D,se,N,me,Le,j);A.generateMipmaps=!1}else if(ce){if(be){let se=Ke(Q);t.texStorage2D(r.TEXTURE_2D,qe,N,se.width,se.height)}Se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,Le,Q)}else t.texImage2D(r.TEXTURE_2D,0,N,me,Le,Q);b(A)&&A.mipmapsAutoUpdate===!0&&M(ne),ge.__version=fe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ce(L,A,G){if(A.image.length!==6)return;let ne=xt(L,A),$=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+G);let fe=n.get($);if($.version!==fe.__version||ne===!0){t.activeTexture(r.TEXTURE0+G);let ge=ot.getPrimaries(ot.workingColorSpace),J=A.colorSpace===es?null:ot.getPrimaries(A.colorSpace),Q=A.colorSpace===es||ge===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let me=A.isCompressedTexture||A.image[0].isCompressedTexture,Le=A.image[0]&&A.image[0].isDataTexture,N=[];for(let we=0;we<6;we++)!me&&!Le?N[we]=y(A.image[we],!0,i.maxCubemapSize):N[we]=Le?A.image[we].image:A.image[we],N[we]=We(A,N[we]);let j=N[0],ie=s.convert(A.format,A.colorSpace),ce=s.convert(A.type),be=S(A.internalFormat,ie,ce,A.normalized,A.colorSpace),Se=A.isVideoTexture!==!0,qe=fe.__version===void 0||ne===!0,se=$.dataReady,tt=_(A,j);rt(r.TEXTURE_CUBE_MAP,A);let Ue;if(A.isDepthTexture){if(be=v(A.format===Li,A.type),qe)if(Se)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,be,j.width,j.height);else for(let we=0;we<6;we++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,j.width,j.height,0,ie,ce,null)}else if(me){Se&&qe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,be,j.width,j.height);for(let we=0;we<6;we++){Ue=N[we].mipmaps;for(let it=0;it<Ue.length;it++){let nn=Ue[it];A.format!==si?ie!==null?Se?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,nn.width,nn.height,ie,nn.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,be,nn.width,nn.height,0,nn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,0,0,nn.width,nn.height,ie,ce,nn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it,be,nn.width,nn.height,0,ie,ce,nn.data)}}}else{if(Ue=A.mipmaps,Se&&qe){Ue.length>0&&tt++;let we=Ke(N[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,tt,be,we.width,we.height)}for(let we=0;we<6;we++)if(Le){Se?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,N[we].width,N[we].height,ie,ce,N[we].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,N[we].width,N[we].height,0,ie,ce,N[we].data);for(let it=0;it<Ue.length;it++){let ci=Ue[it].image[we].image;Se?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,ci.width,ci.height,ie,ce,ci.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,be,ci.width,ci.height,0,ie,ce,ci.data)}}else{Se?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ie,ce,N[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,be,ie,ce,N[we]);for(let it=0;it<Ue.length;it++){let nn=Ue[it];Se?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,0,0,ie,ce,nn.image[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,it+1,be,ie,ce,nn.image[we])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),fe.__version=$.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ye(L,A,G,ne,$,fe){let ge=s.convert(G.format,G.colorSpace),J=s.convert(G.type),Q=S(G.internalFormat,ge,J,G.normalized,G.colorSpace),me=n.get(A),Le=n.get(G);if(Le.__renderTarget=A,!me.__hasExternalTextures){let N=Math.max(1,A.width>>fe),j=Math.max(1,A.height>>fe);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?t.texImage3D($,fe,Q,N,j,A.depth,0,ge,J,null):t.texImage2D($,fe,Q,N,j,0,ge,J,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),de(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ne,$,Le.__webglTexture,0,Lt(A)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ne,$,Le.__webglTexture,fe),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Qe(L,A,G){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){let ne=A.depthTexture,$=ne&&ne.isDepthTexture?ne.type:null,fe=v(A.stencilBuffer,$),ge=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;de(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Lt(A),fe,A.width,A.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt(A),fe,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,fe,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,L)}else{let ne=A.textures;for(let $=0;$<ne.length;$++){let fe=ne[$],ge=s.convert(fe.format,fe.colorSpace),J=s.convert(fe.type),Q=S(fe.internalFormat,ge,J,fe.normalized,fe.colorSpace);de(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Lt(A),Q,A.width,A.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Lt(A),Q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Q,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ke(L,A,G){let ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(A.depthTexture);$.__renderTarget=A;let fe=ne?A.depthTexture.image[0]:A.depthTexture.image;(!$.__webglTexture||fe.width!==A.width||fe.height!==A.height)&&(fe.width=A.width,fe.height=A.height,A.depthTexture.needsUpdate=!0),ne?Me(A.depthTexture,0):ae(A.depthTexture,0);let ge=$.__webglTexture,J=Lt(A),Q=ne?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,me=A.depthTexture.format===Li?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ai)de(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,Q,ge,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,me,Q,ge,0);else if(A.depthTexture.format===Li)de(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,Q,ge,0,J):r.framebufferTexture2D(r.FRAMEBUFFER,me,Q,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(L){let A=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let ne=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){let $=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",$)};ne.addEventListener("dispose",$),A.__depthDisposeCallback=$}A.__boundDepthTexture=ne}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)ke(A.__webglFramebuffer[ne],L,ne);else L.texture.mipmaps.length>0?ke(A.__webglFramebuffer[0],L,0):ke(A.__webglFramebuffer,L,0);else if(G){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=r.createRenderbuffer(),Qe(A.__webglDepthbuffer[ne],L,!1);else{let $=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ne];r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Qe(A.__webglDepthbuffer,L,!1);else{let $=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,fe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function pt(L,A,G){let ne=n.get(L);A!==void 0&&ye(ne.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&ct(L)}function _t(L){let A=L.texture,G=n.get(L),ne=n.get(A);L.addEventListener("dispose",I),T(L);let $=L.textures,fe=L.isWebGLCubeRenderTarget===!0,ge=$.length>1;if(ge||(ne.__webglTexture===void 0&&(ne.__webglTexture=r.createTexture()),ne.__version=A.version,o.memory.textures++),fe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let Q=0;Q<A.mipmaps.length;Q++)G.__webglFramebuffer[J][Q]=r.createFramebuffer()}else G.__webglFramebuffer[J]=r.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(ge)for(let J=0,Q=$.length;J<Q;J++){let me=n.get($[J]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let Q=$[J];G.__webglColorRenderbuffer[J]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let me=s.convert(Q.format,Q.colorSpace),Le=s.convert(Q.type),N=S(Q.internalFormat,me,Le,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),j=Lt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,N,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+J,r.RENDERBUFFER,G.__webglColorRenderbuffer[J])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Qe(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(fe){t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture),rt(r.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)ye(G.__webglFramebuffer[J][Q],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ye(G.__webglFramebuffer[J],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(A)?M(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let J=0,Q=$.length;J<Q;J++){let me=$[J],Le=n.get(me),N=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(N,Le.__webglTexture),rt(N,me),ye(G.__webglFramebuffer,L,me,r.COLOR_ATTACHMENT0+J,N,0),b(me)&&M(N)}t.unbindTexture()}else{let J=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),rt(J,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)ye(G.__webglFramebuffer[Q],L,A,r.COLOR_ATTACHMENT0,J,Q);else ye(G.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,J,0);b(A)?M(J):A.mipmaps.length>0&&r.texParameteri(J,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ct(L)}function B(L){let A=L.textures;for(let G=0,ne=A.length;G<ne;G++){let $=A[G];if(b($)&&$.mipmapsAutoUpdate===!0){let fe=w(L),ge=n.get($).__webglTexture;t.bindTexture(fe,ge),M(fe),t.unbindTexture()}}}let tn=[];function ht(L){if(L.samples>0){if(de(L)===!1){let A=L.textures,G=L.width,ne=L.height,$=r.COLOR_BUFFER_BIT,fe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=n.get(L),J=A.length>1;if(J)for(let me=0;me<A.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let me=0;me<A.length;me++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),J){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Le=n.get(A[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Le,0)}r.blitFramebuffer(0,0,G,ne,0,0,G,ne,$,r.NEAREST),l===!0&&(tn.length=0,tn.push(r.COLOR_ATTACHMENT0+me),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&tn.push(fe),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),J)for(let me=0;me<A.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,ge.__webglColorRenderbuffer[me]);let Le=n.get(A[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,Le,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Lt(L){return Math.min(i.maxSamples,L.samples)}function de(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Yt(L){let A=o.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function We(L,A){let G=L.colorSpace,ne=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==xn&&G!==es&&(ot.getTransfer(G)===Et?(ne!==si||$!==On)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),A}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=Z,this.getTextureUnits=oe,this.setTextureUnits=he,this.setTexture2D=ae,this.setTexture2DArray=Ae,this.setTexture3D=Be,this.setTextureCube=Me,this.rebindTextures=pt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=de,this.dispose=U}function g_(r,e){function t(n,i=es){let s,o=ot.getTransfer(i);if(n===On)return r.UNSIGNED_BYTE;if(n===ql)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===vu)return r.BYTE;if(n===yu)return r.SHORT;if(n===$r)return r.UNSIGNED_SHORT;if(n===Xl)return r.INT;if(n===Xn)return r.UNSIGNED_INT;if(n===hn)return r.FLOAT;if(n===Nt)return r.HALF_FLOAT;if(n===Mu)return r.ALPHA;if(n===Su)return r.RGB;if(n===si)return r.RGBA;if(n===Ai)return r.DEPTH_COMPONENT;if(n===Li)return r.DEPTH_STENCIL;if(n===Kl)return r.RED;if(n===Zl)return r.RED_INTEGER;if(n===Ss)return r.RG;if(n===jl)return r.RG_INTEGER;if(n===Jl)return r.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ql||n===$l||n===ec||n===tc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ql)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ua||n===ac)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nc||n===ic)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return s.COMPRESSED_R11_EAC;if(n===oc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return s.COMPRESSED_RG11_EAC;if(n===ac)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===xc||n===vc||n===yc||n===_c||n===bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_c)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===wc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Mc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ec||n===da||n===Ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Tc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:x_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends Ri{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Yu,x={},y=t.getContextAttributes(),b=null,M=null,w=[],S=[],v=new ee,_=null,T=null,E=new rn;E.viewport=new gt;let C=new rn;C.viewport=new gt;let I=[E,C],P=new Hl,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=w[q];return ae===void 0&&(ae=new Or,w[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=w[q];return ae===void 0&&(ae=new Or,w[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=w[q];return ae===void 0&&(ae=new Or,w[q]=ae),ae.getHandSpace()};function z(q){let ae=S.indexOf(q.inputSource);if(ae===-1)return;let Ae=w[ae];Ae!==void 0&&(Ae.update(q.inputSource,q.frame,c||o),Ae.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",K);for(let q=0;q<w.length;q++){let ae=S[q];ae!==null&&(S[q]=null,w[q].disconnect(ae))}D=null,U=null,m.reset();for(let q in x)delete x[q];if(e.setRenderTarget(b),f=null,d=null,u=null,i=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(v.width,v.height,!1),T!==null){let q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Li:Ai,Be=y.stencil?sr:Xn);let He={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(He),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ht(d.textureWidth,d.textureHeight,{format:si,type:On,depthTexture:new xi(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ht(f.framebufferWidth,f.framebufferHeight,{format:si,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(q){for(let ae=0;ae<q.removed.length;ae++){let Ae=q.removed[ae],Be=S.indexOf(Ae);Be>=0&&(S[Be]=null,w[Be].disconnect(Ae))}for(let ae=0;ae<q.added.length;ae++){let Ae=q.added[ae],Be=S.indexOf(Ae);if(Be===-1){for(let He=0;He<w.length;He++)if(He>=S.length){S.push(Ae),Be=He;break}else if(S[He]===null){S[He]=Ae,Be=He;break}if(Be===-1)break}let Me=w[Be];Me&&Me.connect(Ae)}}function X(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ae=q.near,Ae=q.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),P.near=C.near=E.near=ae,P.far=C.far=E.far=Ae,(D!==P.near||U!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,U=P.far),P.layers.mask=q.layers.mask|6,E.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let Be=q.parent,Me=P.cameras;X(P,Be);for(let He=0;He<Me.length;He++)X(Me[He],Be);P.projectionMatrix.copy(E.projectionMatrix),P.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,P,Be)};function Z(q,ae,Ae){Ae===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(Ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(q){return x[q]};let oe=null;function he(q,ae){if(h=ae.getViewerPose(c||o),p=ae,h!==null){let Ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Be=!1;Ae.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let Ve=0;Ve<Ae.length;Ve++){let rt=Ae[Ve],xt=null;if(f!==null)xt=f.getViewport(rt);else{let pe=u.getViewSubImage(d,rt);xt=pe.viewport,Ve===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let te=I[Ve];te===void 0&&(te=new rn,te.layers.enable(Ve),te.viewport=new gt,I[Ve]=te),te.matrix.fromArray(rt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(rt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xt.x,xt.y,xt.width,xt.height),Ve===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(te)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Ve=u.getDepthInformation(Ae[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,i.renderState)}if(Me&&Me.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Ae.length;Ve++){let rt=Ae[Ve].camera;if(rt){let xt=x[rt];xt||(xt=new ko,x[rt]=xt);let te=u.getCameraImage(rt);xt.sourceTexture=te}}}}for(let Ae=0;Ae<w.length;Ae++){let Be=S[Ae],Me=w[Ae];Be!==null&&Me!==void 0&&Me.update(Be,ae,c||o)}oe&&oe(q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let Ne=new tm;Ne.setAnimationLoop(he),this.setAnimationLoop=function(q){oe=q},this.dispose=function(){}}},y_=new Pe,um=new je;um.set(-1,0,0,0,1,0,0,0,1);function __(r,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Nu(r)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,y,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(m,x):x.isMeshLambertMaterial?(s(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(m,x),u(m,x)):x.isMeshPhongMaterial?(s(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(m,x),d(m,x),x.isMeshPhysicalMaterial&&f(m,x,M)):x.isMeshMatcapMaterial?(s(m,x),p(m,x)):x.isMeshDepthMaterial?s(m,x):x.isMeshDistanceMaterial?(s(m,x),g(m,x)):x.isMeshNormalMaterial?s(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,b):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Pn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Pn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(um),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function g(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function b_(r,e,t,n){let i={},s={};function o(y,b){let M=b.program;n.uniformBlockBinding(y,M,i[y.id])}function a(y,b){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(y,w);let S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let b=r.createBuffer(),M=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,w),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],M=y.uniforms,w=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let _=M[S];if(Array.isArray(_))for(let T=0,E=_.length;T<E;T++)h(_[T],S,T,w);else h(_,S,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,b,M,w){if(d(y,b,M,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let _=0;for(let T=0;T<v.length;T++){let E=v[T],C=g(E,!0);u(E,y.__data,_),_+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function d(y,b,M,w){let S=y.value,v=b+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let _=w[v],T=!1;for(let E=0;E<S.length;E++)f(S[E],_,E)===!0&&(T=!0);return T}return f(S,w,v)}function f(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let w=b[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let b=y.uniforms,M=0,w=16;for(let v=0,_=b.length;v<_;v++){let T=Array.isArray(b[v])?b[v]:[b[v]];for(let E=0,C=T.length;E<C;E++){let I=T[E],P=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(b[v])||Array.isArray(I.value),U=M;for(let k=0,K=P.length;k<K;k++){let X=P[k],Z=g(X,D),oe=M%w,he=oe%Z.boundary,Ne=oe+he;M+=he,Ne!==0&&w-Ne<Z.storage&&(M+=w-Ne),k===0&&(U=M),M+=Z.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((M-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function g(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),r.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function x(){for(let y in i)r.deleteBuffer(i[y]);i={},s={}}return{bind:o,update:a,dispose:x}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function S_(){return Ii===null&&(Ii=new Hn(M_,16,16,Ss,Nt),Ii.name="DFG_LUT",Ii.minFilter=St,Ii.magFilter=St,Ii.wrapS=In,Ii.wrapT=In,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var Uc=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=On}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=f,m=new Set([Jl,jl,Zl]),x=new Set([On,Xn,$r,sr,ql,Yl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],_=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,I=null,P=null,D=null,U=null;this._outputColorSpace=Vt;let z=0,k=0,K=null,X=-1,Z=null,oe=new gt,he=new gt,Ne=null,q=new re(0),ae=0,Ae=t.width,Be=t.height,Me=1,He=null,kt=null,Ve=new gt(0,0,Ae,Be),rt=new gt(0,0,Ae,Be),xt=!1,te=new gs,pe=new wl,ue=!1,Ce=!1,ye=new Pe,Qe=new F,ke=new gt,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function _t(){return K===null?Me:1}let B=n;function tn(R,O){return t.getContext(R,O)}let ht,Lt,de,Yt,We,Ke,L,A,G,ne,$,fe,ge,J,Q,me,Le,N,j,ie,ce,be,Se;try{let R={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",we,!1),B===null){let O="webgl2";if(B=tn(O,R),B===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(R){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Xe("WebGLRenderer: "+R.message),R}function qe(){ht=new Nv(B),ht.init(),ce=new g_(B,ht),Lt=new Sv(B,ht,e,ce),de=new p_(B,ht),Lt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),P=B.createFramebuffer(),D=B.createFramebuffer(),U=B.createFramebuffer(),Yt=new Ov(B),We=new e_,Ke=new m_(B,ht,de,We,Lt,ce,Yt),L=new Dv(E),A=new Ug(B),be=new bv(B,A),G=new Fv(B,A,Yt,be),ne=new kv(B,G,A,be,Yt),N=new Bv(B,Lt,Ke),Q=new wv(We),$=new $y(E,L,ht,Lt,be,Q),fe=new __(E,We),ge=new n_,J=new l_(ht),Le=new _v(E,L,de,ne,p,l),me=new f_(E,ne,Lt),Se=new b_(B,Yt,Lt,de),j=new Mv(B,ht,Yt),ie=new Uv(B,ht,Yt),Yt.programs=$.programs,E.capabilities=Lt,E.extensions=ht,E.properties=We,E.renderLists=ge,E.shadowMap=me,E.state=de,E.info=Yt}g!==On&&(T=new Hv(g,t.width,t.height,a,i,s));let se=new Ku(E,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(R){R===void 0||R===Me||(Me=R,this.setSize(Ae,Be,!1))},this.getSize=function(R){return R.set(Ae,Be)},this.setSize=function(R,O,Y=!0){if(se.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=R,Be=O,t.width=Math.floor(R*Me),t.height=Math.floor(O*Me),Y===!0&&(t.style.width=R+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(Ae*Me,Be*Me).floor()},this.setDrawingBufferSize=function(R,O,Y){Ae=R,Be=O,Me=Y,t.width=Math.floor(R*Y),t.height=Math.floor(O*Y),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,O)},this.setEffects=function(R){if(g===On){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let O=0;O<R.length;O++)if(R[O].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(oe)},this.getViewport=function(R){return R.copy(Ve)},this.setViewport=function(R,O,Y,V){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,O,Y,V),de.viewport(oe.copy(Ve).multiplyScalar(_t()).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,O,Y,V){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,O,Y,V),de.scissor(he.copy(rt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){de.setScissorTest(xt=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){kt=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,Y=!0){let V=0;if(R){let W=!1;if(K!==null){let xe=K.texture.format;W=m.has(xe)}if(W){let xe=K.texture.type,Ie=x.has(xe),ve=Le.getClearColor(),Ee=Le.getClearAlpha(),ze=ve.r,Ye=ve.g,mt=ve.b;Ie?(y[0]=ze,y[1]=Ye,y[2]=mt,y[3]=Ee,B.clearBufferuiv(B.COLOR,0,y)):(b[0]=ze,b[1]=Ye,b[2]=mt,b[3]=Ee,B.clearBufferiv(B.COLOR,0,b))}else V|=B.COLOR_BUFFER_BIT}O&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",we,!1),T!==null&&T.dispose(),Le.dispose(),ge.dispose(),J.dispose(),Ke.dispose(),We.dispose(),L.dispose(),ne.dispose(),G.dispose(),be.dispose(),Se.dispose(),$.dispose(),se.dispose(),se.removeEventListener("sessionstart",zd),se.removeEventListener("sessionend",Hd),Cs.stop()};function tt(R){R.preventDefault(),Po("WebGLRenderer: Context Lost."),C=!0}function Ue(){Po("WebGLRenderer: Context Restored."),C=!1;let R=Yt.autoReset,O=me.enabled,Y=me.autoUpdate,V=me.needsUpdate,W=me.type;qe(),Yt.autoReset=R,me.enabled=O,me.autoUpdate=Y,me.needsUpdate=V,me.type=W}function we(R){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let O=R.target;O.removeEventListener("dispose",it),nn(O)}function nn(R){ci(R),We.remove(R)}function ci(R){let O=We.get(R).programs;O!==void 0&&(O.forEach(function(Y){$.releaseProgram(Y)}),(R.isShaderMaterial||R.isNodeMaterial)&&$.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,Y,V,W,xe){O===null&&(O=ct);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=$m(R,O,Y,V,W);de.setMaterial(V,Ie);let Ee=Y.index,ze=1;if(V.wireframe===!0){if(Ee=G.getWireframeAttribute(Y),Ee===void 0)return;ze=2}let Ye=Y.drawRange,mt=Y.attributes.position,Fe=Ye.start*ze,ut=(Ye.start+Ye.count)*ze;xe!==null&&(Fe=Math.max(Fe,xe.start*ze),ut=Math.min(ut,(xe.start+xe.count)*ze)),Ee!==null?(Fe=Math.max(Fe,0),ut=Math.min(ut,Ee.count)):mt!=null&&(Fe=Math.max(Fe,0),ut=Math.min(ut,mt.count));let Kt=ut-Fe;if(Kt<0||Kt===1/0)return;be.setup(W,V,ve,Y,Ee);let Ft,It=j;if(Ee!==null&&(Ft=A.get(Ee),It=ie,It.setIndex(Ft)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*_t()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(W.isLine){let yn=V.linewidth;yn===void 0&&(yn=1),de.setLineWidth(yn*_t()),W.isLineSegments?It.setMode(B.LINES):W.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else W.isPoints?It.setMode(B.POINTS):W.isSprite&&It.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))It.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let yn=W._multiDrawStarts,De=W._multiDrawCounts,En=W._multiDrawCount,Mt=Ee?A.get(Ee).bytesPerElement:1,Ps=We.get(V).currentProgram.getUniforms();for(let _n=0;_n<En;_n++)Ps.setValue(B,"_gl_DrawID",_n),It.render(yn[_n]/Mt,De[_n])}else if(W.isInstancedMesh)It.renderInstances(Fe,Kt,W.count);else if(Y.isInstancedBufferGeometry){let yn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,De=Math.min(Y.instanceCount,yn);It.renderInstances(Fe,Kt,De)}else It.render(Fe,Kt)};function kd(R,O,Y,V){I!==null&&R.isNodeMaterial&&I.setObject(V,R),ue===!0&&Q.setState(R,Y,!1),R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=Pn,R.needsUpdate=!0,fo(R,O,V),R.side=Pi,R.needsUpdate=!0,fo(R,O,V),R.side=Un):fo(R,O,V)}this.compile=function(R,O,Y=null){Y===null&&(Y=R),I!==null&&I.renderStart(R,O,Y),S=J.get(Y),S.init(O),_.push(S),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),R!==Y&&R.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),Ce=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ce),ue===!0&&Q.setGlobalState(this.clippingPlanes,O),I!==null&&me.render(S.state.shadowsArray,Y,O);let V=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xe=W.material;if(xe)if(Array.isArray(xe))for(let Ie=0;Ie<xe.length;Ie++){let ve=xe[Ie];kd(ve,Y,O,W),V.add(ve)}else kd(xe,Y,O,W),V.add(xe)}),S=_.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(R,O,Y=null){let V=this.compile(R,O,Y);return new Promise(W=>{function xe(){if(V.forEach(function(Ie){let Ee=We.get(Ie).currentProgram;(Ee===void 0||Ee.isReady())&&V.delete(Ie)}),V.size===0){W(R);return}setTimeout(xe,10)}ht.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let fh=null;function Jm(R){fh&&fh(R)}function zd(){Cs.stop()}function Hd(){Cs.start()}let Cs=new tm;Cs.setAnimationLoop(Jm),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(R){fh=R,se.setAnimationLoop(R),R===null?Cs.stop():Cs.start()},se.addEventListener("sessionstart",zd),se.addEventListener("sessionend",Hd),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(R,O);let Y=se.enabled===!0&&se.isPresenting===!0,V=T!==null&&(K===null||Y)&&T.begin(E,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(O),O=se.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,O,K),S=J.get(R,_.length),S.init(O),S.state.textureUnits=Ke.getTextureUnits(),_.push(S),ye.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pe.setFromArrayCamera(O):te.setFromProjectionMatrix(ye,Qn,O.reversedDepth),Ce=this.localClippingEnabled,ue=Q.init(this.clippingPlanes,Ce),w=ge.get(R,v.length),w.init(),v.push(w),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ie=E.xr.getDepthSensingMesh();Ie!==null&&ph(Ie,O,-1/0,E.sortObjects)}ph(R,O,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(He,kt),pt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,pt&&Le.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Q.beginShadows();let W=S.state.shadowsArray;if(me.render(W,R,O),ue===!0&&Q.endShadows(),(V&&T.hasRenderPass())===!1){let Ie=w.opaque,ve=w.transmissive;if(S.setupLights(),O.isArrayCamera){let Ee=O.cameras;if(ve.length>0)for(let ze=0,Ye=Ee.length;ze<Ye;ze++){let mt=Ee[ze];Vd(Ie,ve,R,mt)}pt&&Le.render(R);for(let ze=0,Ye=Ee.length;ze<Ye;ze++){let mt=Ee[ze];Gd(w,R,mt,mt.viewport)}}else ve.length>0&&Vd(Ie,ve,R,O),pt&&Le.render(R),Gd(w,R,O)}K!==null&&k===0&&(Ke.updateMultisampleRenderTarget(K),Ke.updateRenderTargetMipmap(K)),V&&T.end(E),R.isScene===!0&&R.onAfterRender(E,R,O),be.resetDefaultState(),X=-1,Z=null,_.pop(),_.length>0?(S=_[_.length-1],Ke.setTextureUnits(S.state.textureUnits),ue===!0&&Q.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,I!==null&&I.renderEnd()};function ph(R,O,Y,V){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ie=O.isArrayCamera?pe:te;if(!R.frustumCulled||R.intersectsFrustum(Ie)){V&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ye);let ve=ne.update(R),Ee=R.material;Ee.visible&&w.push(R,ve,Ee,Y,ke.z,null,O)}}else if(R.isMesh||R.isLine||R.isPoints){let Ie=O.isArrayCamera?pe:te;if(!R.frustumCulled||R.intersectsFrustum(Ie)){let ve=ne.update(R),Ee=R.material;if(V&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),ke.copy(ve.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(ye)),Array.isArray(Ee)){let ze=ve.groups;for(let Ye=0,mt=ze.length;Ye<mt;Ye++){let Fe=ze[Ye],ut=Ee[Fe.materialIndex];ut&&ut.visible&&w.push(R,ve,ut,Y,ke.z,Fe,O)}}else Ee.visible&&w.push(R,ve,Ee,Y,ke.z,null,O)}}}let xe=R.children;for(let Ie=0,ve=xe.length;Ie<ve;Ie++)ph(xe[Ie],O,Y,V)}function Gd(R,O,Y,V){let{opaque:W,transmissive:xe,transparent:Ie}=R;S.setupLightsView(Y),ue===!0&&Q.setGlobalState(E.clippingPlanes,Y),V&&de.viewport(oe.copy(V)),W.length>0&&Ia(W,O,Y),xe.length>0&&Ia(xe,O,Y),Ie.length>0&&Ia(Ie,O,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Vd(R,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Fe=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Ht(1,1,{generateMipmaps:!0,type:Fe?Nt:On,minFilter:Ln,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let xe=S.state.transmissionRenderTarget[V.id],Ie=V.viewport||oe;xe.setSize(Ie.z*E.transmissionResolutionScale,Ie.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),Ee=E.getActiveCubeFace(),ze=E.getActiveMipmapLevel();E.setRenderTarget(xe),E.getClearColor(q),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),pt&&Le.render(Y);let Ye=E.toneMapping;E.toneMapping=ii;let mt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),ue===!0&&Q.setGlobalState(E.clippingPlanes,V),Ia(R,Y,V),Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ut=0,Kt=O.length;ut<Kt;ut++){let Ft=O[ut],{object:It,geometry:yn,material:De,group:En}=Ft;if(De.side===Un&&It.layers.test(V.layers)){let Mt=De.side;De.side=Pn,De.needsUpdate=!0,Wd(It,Y,V,yn,De,En),De.side=Mt,De.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ke.updateMultisampleRenderTarget(xe),Ke.updateRenderTargetMipmap(xe))}E.setRenderTarget(ve,Ee,ze),E.setClearColor(q,ae),mt!==void 0&&(V.viewport=mt),E.toneMapping=Ye}function Ia(R,O,Y){let V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,xe=R.length;W<xe;W++){let Ie=R[W],{object:ve,geometry:Ee,group:ze}=Ie,Ye=Ie.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),ve.layers.test(Y.layers)&&Wd(ve,O,Y,Ee,Ye,ze)}}function Wd(R,O,Y,V,W,xe){I!==null&&W.isNodeMaterial&&I.setObject(R,W),R.onBeforeRender(E,O,Y,V,W,xe),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(E,O,Y,V,R,xe),W.transparent===!0&&W.side===Un&&W.forceSinglePass===!1?(W.side=Pn,W.needsUpdate=!0,E.renderBufferDirect(Y,O,V,W,R,xe),W.side=Pi,W.needsUpdate=!0,E.renderBufferDirect(Y,O,V,W,R,xe),W.side=Un):E.renderBufferDirect(Y,O,V,W,R,xe),R.onAfterRender(E,O,Y,V,W,xe)}function Xd(R){let O=0;for(let Y of R)Y.texture!==null&&O++;return O}function fo(R,O,Y){O.isScene!==!0&&(O=ct);let V=We.get(R),W=S.state.lights,xe=S.state.shadowsArray,Ie=W.state.version,ve=$.getParameters(R,W.state,xe,O,Y,S.state.lightProbeGridArray),Ee=$.getProgramCacheKey(ve),ze=V.programs;V.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;let Ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;V.envMap=L.get(R.envMap||V.environment,Ye),V.envMapRotation=V.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",it),ze=new Map,V.programs=ze,V.programVariants=new Map);let mt=ze.get(Ee);if(mt!==void 0){if(V.currentProgram===mt&&V.lightsStateVersion===Ie)return Yd(R,ve),mt}else ve.uniforms=$.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,Y,ve),R.onBeforeCompile(ve,E),mt=$.acquireProgram(ve,Ee),ze.set(Ee,mt),V.uniforms=ve.uniforms;let Fe=V.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=Q.uniform),Yd(R,ve),V.needsLights=t0(R),V.lightsStateVersion=Ie,V.needsLights&&(Fe.ambientLightColor.value=W.state.ambient,Fe.sunLights.value=W.state.sun,Fe.sunLightShadows.value=W.state.sunShadow,Fe.directionalLights.value=W.state.directional,Fe.directionalLightShadows.value=W.state.directionalShadow,Fe.spotLights.value=W.state.spot,Fe.spotLightShadows.value=W.state.spotShadow,Fe.rectAreaLights.value=W.state.rectArea,Fe.ltc_1.value=W.state.rectAreaLTC1,Fe.ltc_2.value=W.state.rectAreaLTC2,Fe.pointLights.value=W.state.point,Fe.pointLightShadows.value=W.state.pointShadow,Fe.hemisphereLights.value=W.state.hemi,Fe.sunShadowMatrix.value=W.state.sunShadowMatrix,Fe.sunShadowCascade.value=W.state.sunShadowCascade,Fe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Fe.spotLightMatrix.value=W.state.spotLightMatrix,Fe.spotLightMap.value=W.state.spotLightMap,Fe.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Xd(S.state.lightProbeGridArray),V.currentProgram=mt,V.uniformsList=null,mt}function Qm(R,O,Y,V,W){let xe=We.get(R),Ie=xe.currentProgram.id+","+V+","+W,ve=xe.programVariants.get(Ie);return ve===void 0?(ve=fo(R,O,Y),xe.programVariants.set(Ie,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=V,xe.toneMapping=W),ve}function qd(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=to.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Yd(R,O){let Y=We.get(R);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function $m(R,O,Y,V,W){O.isScene!==!0&&(O=ct),Ke.resetTextureUnits();let xe=O.fog,Ie=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ve=K===null?E.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ot.workingColorSpace,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ze=L.get(V.envMap||Ie,Ee),Ye=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,mt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Fe=!!Y.morphAttributes.position,ut=!!Y.morphAttributes.normal,Kt=!!Y.morphAttributes.color,Ft=ii;V.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=E.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yn=It!==void 0?It.length:0,De=We.get(V),En=S.state.lights;if(ue===!0&&(Ce===!0||R!==Z)){let zt=R===Z&&V.id===X;Q.setState(V,R,zt)}let Mt=!1,Ps=!1;V.version===De.__version?De.needsLights&&De.lightsStateVersion!==En.state.version||W.isBatchedMesh&&De.batching===!1||!W.isBatchedMesh&&De.batching===!0||W.isBatchedMesh&&De.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&De.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&De.instancing===!1||!W.isInstancedMesh&&De.instancing===!0||W.isSkinnedMesh&&De.skinning===!1||!W.isSkinnedMesh&&De.skinning===!0||W.isInstancedMesh&&De.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&De.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&De.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&De.instancingMorph===!1&&W.morphTexture!==null||De.envMap!==ze||V.fog===!0&&De.fog!==xe||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Q.numPlanes||De.numIntersection!==Q.numIntersection)||De.vertexAlphas!==Ye||De.vertexTangents!==mt||De.morphTargets!==Fe||De.morphNormals!==ut||De.morphColors!==Kt||De.morphTargetsCount!==yn||De.numLightProbeGrids!==Xd(S.state.lightProbeGridArray)?Mt=!0:(De.outputColorSpace!==ve||De.toneMapping!==Ft)&&(Ps=!0):(Mt=!0,De.__version=V.version);let _n=De.currentProgram;(Mt===!0||Ps===!0)&&(_n=Ps===!0?Qm(V,O,W,ve,Ft):fo(V,O,W),I&&V.isNodeMaterial&&I.onUpdateProgram(V,_n,De));let Da=!1,cs=!1,Ls=!1,vt=_n.getUniforms(),pn=De.uniforms;if(de.useProgram(_n.program)&&(Da=!0,cs=!0,Ls=!0),V.id!==X&&(X=V.id,cs=!0),Da||Z!==R){de.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",R.projectionMatrix),vt.setValue(B,"viewMatrix",R.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(B,Qe.setFromMatrixPosition(R.matrixWorld)),Lt.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&vt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,cs=!0,Ls=!0)}if(De.needsLights&&(En.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",En.state.sunShadowMap,Ke),En.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",En.state.directionalShadowMap,Ke),En.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",En.state.spotShadowMap,Ke),En.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",En.state.pointShadowMap,Ke)),W.isSkinnedMesh){vt.setOptional(B,W,"bindMatrix"),vt.setOptional(B,W,"bindMatrixInverse");let zt=W.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),vt.setValue(B,"boneTexture",zt.boneTexture,Ke))}W.isBatchedMesh&&(vt.setOptional(B,W,"batchingTexture"),vt.setValue(B,"batchingTexture",W._matricesTexture,Ke),vt.setOptional(B,W,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",W._indirectTexture,Ke),vt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",W._colorsTexture,Ke));let hi=Y.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&N.update(W,Y,_n),(cs||De.receiveShadow!==W.receiveShadow)&&(De.receiveShadow=W.receiveShadow,vt.setValue(B,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(pn.envMapIntensity.value=O.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=S_()),cs){if(vt.setValue(B,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&e0(pn,Ls),xe&&V.fog===!0&&fe.refreshFogUniforms(pn,xe),fe.refreshMaterialUniforms(pn,V,Me,Be,S.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){let zt=M,an=0;for(let Si of S.state.lightProbeGridArray)Si.texture!==null&&(zt.textures[an]=Si.texture,zt.min[an]=Si.boundingBox.min,zt.max[an]=Si.boundingBox.max,zt.resolution[an]=Si.resolution,zt.intensity[an]=Si.intensity,an++);for(let Si in zt)zt[Si].length=an;pn.probesSH.value=zt.textures,pn.probesMin.value=zt.min,pn.probesMax.value=zt.max,pn.probesResolution.value=zt.resolution,pn.probesIntensity.value=zt.intensity}to.upload(B,qd(De),pn,Ke)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(to.upload(B,qd(De),pn,Ke),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&vt.setValue(B,"center",W.center),vt.setValue(B,"modelViewMatrix",W.modelViewMatrix),vt.setValue(B,"normalMatrix",W.normalMatrix),vt.setValue(B,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let zt=V.uniformsGroups;for(let an=0,Si=zt.length;an<Si;an++){let Zd=zt[an];Se.update(Zd,_n),Se.bind(Zd,_n)}}return _n}function e0(R,O){R.ambientLightColor.needsUpdate=O,R.sunLights.needsUpdate=O,R.sunLightShadows.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function t0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,O,Y){let V=We.get(R);V.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),We.get(R.texture).__webglTexture=O,We.get(R.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let Y=We.get(R);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(R,O=0,Y=0){K=R,z=O,k=Y;let V=null,W=!1,xe=!1;if(R){let ve=We.get(R);if(ve.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,ve.__webglFramebuffer),oe.copy(R.viewport),he.copy(R.scissor),Ne=R.scissorTest,de.viewport(oe),de.scissor(he),de.setScissorTest(Ne),X=-1;return}else if(ve.__webglFramebuffer===void 0)Ke.setupRenderTarget(R);else if(ve.__hasExternalTextures)Ke.rebindTextures(R,We.get(R.texture).__webglTexture,We.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(ve.__boundDepthTexture!==Ye){if(Ye!==null&&We.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(R)}}let Ee=R.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(xe=!0);let ze=We.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?V=ze[O][Y]:V=ze[O],W=!0):R.samples>0&&Ke.useMultisampledRTT(R)===!1?V=We.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[Y]:V=ze,oe.copy(R.viewport),he.copy(R.scissor),Ne=R.scissorTest}else oe.copy(Ve).multiplyScalar(Me).round(),he.copy(rt).multiplyScalar(Me).round(),Ne=xt;if(Y!==0&&(V=P),de.bindFramebuffer(B.FRAMEBUFFER,V)&&de.drawBuffers(R,V),de.viewport(oe),de.scissor(he),de.setScissorTest(Ne),W){let ve=We.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Y)}else if(xe){let ve=O;for(let Ee=0;Ee<R.textures.length;Ee++){let ze=We.get(R.textures[Ee]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ee,ze.__webglTexture,Y,ve)}}else if(R!==null&&Y!==0){let ve=We.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,Y)}X=-1};function Kd(R){let O=We.get(R);return(O.__readFormat!==R.format||O.__readType!==R.type)&&(O.__readFormat=R.format,O.__readType=R.type,O.__formatReadable=Lt.textureFormatReadable(R.format),O.__typeReadable=Lt.textureTypeReadable(R.type)),O}this.readRenderTargetPixels=function(R,O,Y,V,W,xe,Ie,ve=0){if(!(R&&R.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let ze=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);try{let Ye=R.textures[ve],mt=Ye.format,Fe=Ye.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let ut=Kd(Ye);if(ut.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-V&&Y>=0&&Y<=R.height-W&&B.readPixels(O,Y,V,W,ce.convert(mt),ce.convert(Fe),xe)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,O,Y,V,W,xe,Ie,ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=We.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ee=Ee[Ie]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(O>=0&&O<=R.width-V&&Y>=0&&Y<=R.height-W){let ze=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);let Ye=R.textures[ve],mt=Ye.format,Fe=Ye.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let ut=Kd(Ye);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(O,Y,V,W,ce.convert(mt),ce.convert(Fe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,ze);let Ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Tp(B,Ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Kt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Kt),B.deleteSync(Ft),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,Y=0){let V=Math.pow(2,-Y),W=Math.floor(R.image.width*V),xe=Math.floor(R.image.height*V),Ie=O!==null?O.x:0,ve=O!==null?O.y:0;Ke.setTexture2D(R,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ie,ve,W,xe),de.unbindTexture()},this.copyTextureToTexture=function(R,O,Y=null,V=null,W=0,xe=0){let Ie,ve,Ee,ze,Ye,mt,Fe,ut,Kt,Ft=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(Y!==null)Ie=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,ze=Y.min.x,Ye=Y.min.y,mt=Y.isBox3?Y.min.z:0;else{let vt=Math.pow(2,-W);Ie=Math.floor(R.width*vt),ve=Math.floor(R.height*vt),R.isDataArrayTexture?Ee=Ft.depth:R.isData3DTexture?Ee=Math.floor(Ft.depth*vt):Ee=1,ze=0,Ye=0,mt=0}V!==null?(Fe=V.x,ut=V.y,Kt=V.z):(Fe=0,ut=0,Kt=0);let It=ce.convert(O.format),yn=ce.convert(O.type),De;O.isData3DTexture?(Ke.setTexture3D(O,0),De=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ke.setTexture2DArray(O,0),De=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(O,0),De=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let En=de.getParameter(B.UNPACK_ROW_LENGTH),Mt=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Ps=de.getParameter(B.UNPACK_SKIP_PIXELS),_n=de.getParameter(B.UNPACK_SKIP_ROWS),Da=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,Ft.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,ze),de.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),de.pixelStorei(B.UNPACK_SKIP_IMAGES,mt);let cs=R.isDataArrayTexture||R.isData3DTexture,Ls=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let vt=We.get(R),pn=We.get(O),hi=We.get(vt.__renderTarget),zt=We.get(pn.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,hi.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let an=0;an<Ee;an++)cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(R).__webglTexture,W,mt+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(O).__webglTexture,xe,Kt+an)),B.blitFramebuffer(ze,Ye,ze+Ie,Ye+ve,Fe,ut,Fe+Ie,ut+ve,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||We.has(R)){let vt=We.get(R),pn=We.get(O);de.bindFramebuffer(B.READ_FRAMEBUFFER,D),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,U);for(let hi=0;hi<Ee;hi++)cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,W,mt+hi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,W),Ls?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pn.__webglTexture,xe,Kt+hi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pn.__webglTexture,xe),W!==0?B.blitFramebuffer(ze,Ye,ze+Ie,Ye+ve,Fe,ut,Fe+Ie,ut+ve,B.COLOR_BUFFER_BIT,B.NEAREST):Ls?B.copyTexSubImage3D(De,xe,Fe,ut,Kt+hi,ze,Ye,Ie,ve):B.copyTexSubImage2D(De,xe,Fe,ut,ze,Ye,Ie,ve);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ls?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(De,xe,Fe,ut,Kt,Ie,ve,Ee,It,yn,Ft.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(De,xe,Fe,ut,Kt,Ft.width,Ft.height,Ee,It,Ft.data):B.texSubImage3D(De,xe,Fe,ut,Kt,Ie,ve,Ee,It,yn,Ft):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Fe,ut,Ie,ve,It,yn,Ft.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Fe,ut,Ft.width,Ft.height,It,Ft.data):B.texSubImage2D(B.TEXTURE_2D,xe,Fe,ut,Ie,ve,It,yn,Ft);de.pixelStorei(B.UNPACK_ROW_LENGTH,En),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Ps),de.pixelStorei(B.UNPACK_SKIP_ROWS,_n),de.pixelStorei(B.UNPACK_SKIP_IMAGES,Da),xe===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(De),de.unbindTexture()},this.initRenderTarget=function(R){We.get(R).__webglFramebuffer===void 0&&Ke.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ke.setTextureCube(R,0):R.isData3DTexture?Ke.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ke.setTexture2DArray(R,0):Ke.setTexture2D(R,0),de.unbindTexture()},this.resetState=function(){z=0,k=0,K=null,de.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};function fm(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new at;l.morphTargetsRelative=a;let c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=dm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let p=dm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Ze(o,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let g=h.getComponent(d,p);a.setComponent(d+u,p,g)}}else o.set(h.array,l);l+=h.count*t}return i!==void 0&&(a.gpuType=i),a}var w_=new Float64Array(1),US=new Int32Array(w_.buffer);function Zu(r,e){if(e===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===eo||e===fa){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===eo)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var pm={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ee(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[ EDGE_STEP_COUNT ] = float[ EDGE_STEP_COUNT ]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D tex2D, vec2 uv ) {

			return textureLod( tex2D, uv, 0.0 );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2( uOffset, vOffset );
			return SampleLuminance( tex2D, uv );

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv, 0.0, 1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv, 1.0, 0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv, 0.0, - 1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, - 1.0, 0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv, 1.0, 1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, - 1.0, 1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv, 1.0, - 1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, - 1.0, - 1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if ( pGradient < nGradient ) {

				e.pixelStep = - e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if ( e.isHorizontal ) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[ 0 ];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[ i ];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[ 0 ];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && ! nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[ i ];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( ! nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );

			if ( ! ShouldSkipPixel( luminance ) ) {

				float pixelBlend = DeterminePixelBlendFactor( luminance );
				EdgeData edge = DetermineEdge( texSize, luminance );
				float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
				float finalBlend = max( pixelBlend, edgeBlend );

				if ( edge.isHorizontal ) {

					uv.y += edge.pixelStep * finalBlend;

				} else {

					uv.x += edge.pixelStep * finalBlend;

				}

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var H=(r=0,e=0,t=0)=>new F(r,e,t),et=(r,e=0,t=1)=>r<e?e:r>t?t:r,Pt=(r,e,t)=>r+(e-r)*t,Wt=(r,e,t)=>(t=et((t-r)/(e-r)),t*t*(3-2*t)),ft=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),fn=(r,e)=>{let t=(e-r)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t},ju=(r,e,t,n)=>r+fn(r,e)*(1-Math.exp(-t*n)),or=(r,e,t)=>r+et(fn(r,e),-t,t);function bi(r){let e=r>>>0,t=()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return t.range=(n,i)=>n+(i-n)*t(),t.pick=n=>n[t()*n.length|0],t.int=(n,i)=>n+(t()*(i-n+1)|0),t}var _e=(r=1,e)=>e===void 0?Math.random()*r:r+Math.random()*(e-r),qn=r=>r[Math.random()*r.length|0],mm=new Float32Array(65536);{let r=bi(77);for(let e=0;e<65536;e++)mm[e]=r()}var kc=(r,e)=>mm[(r&255)+(e&255)*256];function $t(r,e,t=256){let n=Math.floor(r),i=Math.floor(e),s=r-n,o=e-i;s=s*s*(3-2*s),o=o*o*(3-2*o);let a=d=>(d%t+t)%t,l=a(n),c=a(n+1),h=a(i),u=a(i+1);return Pt(Pt(kc(l,h),kc(c,h),s),Pt(kc(l,u),kc(c,u),s),o)}function Yn(r,e,t=4,n=256){let i=0,s=.5,o=0;for(let a=0;a<t;a++)i+=s*$t(r,e,n),o+=s,r*=2,e*=2,n=Math.min(256,n*2),s*=.5;return i/o}var At=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z);var zc=class{constructor(e){let t=new at,n=new Ze(new Float32Array(288),3),i=new Ze(new Float32Array(288),3);t.setAttribute("position",n.setUsage(Cc)),t.setAttribute("color",i.setUsage(Cc));let s=new xs({vertexColors:!0,transparent:!0,blending:tr,depthWrite:!1,fog:!1});this.bolt=new Xs(t,s),this.bolt.visible=!1,this.bolt.frustumCulled=!1,this.bolt.renderOrder=4,this.direction=H(),this.flash=0,this.age=1,e.add(this.bolt)}strike(e,t){let n=t+_e(-.63,.63),i=_e(165,225),s=H(e.x+Math.sin(n)*i,_e(6,19),e.z+Math.cos(n)*i),o=s.clone().add(H(_e(-22,22),_e(68,85),_e(-16,16)));this.direction.copy(o).lerp(s,.35).sub(e).normalize();let a=this.bolt.geometry,l=a.getAttribute("position"),c=a.getAttribute("color"),h=0,u=(f,p,g,m,x)=>{let y=[f];for(let b=1;b<=g;b++){let M=b/g,w=f.clone().lerp(p,M);b<g&&w.add(H(_e(-m,m),0,_e(-m,m)));for(let S of[y[b-1],w]){let v=x*(1.1-M*.44);l.setXYZ(h,S.x,S.y,S.z),c.setXYZ(h++,v*.66,v*.83,v)}y.push(w)}return y},d=u(o,s,18,4.5,4.2);for(let[f,p]of[[4,-1],[8,1],[12,-1]]){let g=d[f],m=g.clone().add(H(Math.cos(n)*p*_e(14,31),_e(-30,-13),-Math.sin(n)*p*23));u(g,m,7,2.4,1.8)}return a.setDrawRange(0,h),l.needsUpdate=c.needsUpdate=!0,this.age=0,1e3*i/343}tick(e){this.age+=e,this.flash=this.age<.6?Math.exp(-this.age*9):0,this.bolt.visible=this.age<.24,this.bolt.material.opacity=Math.exp(-this.age*13)}};var so={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},T_=new ji(-1,1,1,-1,0,1),Ju=class extends at{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}},E_=new Ju,Ts=class{constructor(e){this._mesh=new Re(E_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,T_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ts=class extends Kn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ts(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var va=class extends Kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Hc=class extends Kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Gc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ee);this._width=n.width,this._height=n.height,t=new Ht(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Nt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ts(so),this.copyPass.material.blending=Qi,this.timer=new ia}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}va!==void 0&&(o instanceof va?n=!0:o instanceof Hc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vc=class extends Kn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new re}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var gm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ro=class r extends Kn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ee(e.x,e.y):new ee(256,256),this.clearColor=new re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(s,o,{type:Nt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ht(s,o,{type:Nt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ht(s,o,{type:Nt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=gm;this.highPassUniforms=_i.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ee(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_i.clone(so.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,premultipliedAlpha:!0,blending:tr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new re,this._oldClearAlpha=1,this._basic=new Ct,this._fsQuad=new Ts(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ee(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),s.push(c)}return new bt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ee(.5,.5)},direction:{value:new ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ro.BlurDirectionX=new ee(1,0);ro.BlurDirectionY=new ee(0,1);var ya={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ee(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},_a={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ee(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) textureLod( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * textureLod( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = textureLod( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return textureLod( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = textureLod( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = textureLod( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Wc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ee(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return textureLod( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = textureLod( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = textureLod( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Xc=class extends Kn{constructor(){super(),this._edgesRT=new Ht(1,1,{depthBuffer:!1,type:Nt}),this._edgesRT.texture.name="SMAAPass.edges",this._weightsRT=new Ht(1,1,{depthBuffer:!1,type:Nt}),this._weightsRT.texture.name="SMAAPass.weights";let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new Zt,this._areaTexture.name="SMAAPass.area",this._areaTexture.image=t,this._areaTexture.minFilter=St,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new Zt,this._searchTexture.name="SMAAPass.search",this._searchTexture.image=n,this._searchTexture.magFilter=Rt,this._searchTexture.minFilter=Rt,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=_i.clone(ya.uniforms),this._materialEdges=new bt({defines:Object.assign({},ya.defines),uniforms:this._uniformsEdges,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._uniformsWeights=_i.clone(_a.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new bt({defines:Object.assign({},_a.defines),uniforms:this._uniformsWeights,vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader}),this._uniformsBlend=_i.clone(Wc.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new bt({uniforms:this._uniformsBlend,vertexShader:Wc.vertexShader,fragmentShader:Wc.fragmentShader}),this._fsQuad=new Ts(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return"data:image/png;base64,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"}_getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}};var Ot={uT:{value:0},uFogC:{value:new re},uNoise:{value:null},uRef:{value:null},uRefM:{value:new Pe},uRefOn:{value:1},uFlash:{value:0},uUV:{value:0},uWet:{value:1}},ns={};function ri(r,e,t,n,i=2.5){let s=new Float32Array(e*e),o=new Uint8ClampedArray(e*e*4),a=new Uint8ClampedArray(e*e*4),l=new Uint8ClampedArray(e*e*4);for(let u=0;u<e;u++)for(let d=0;d<e;d++){let f=d+u*e,p=n(d/e,u/e);s[f]=p[0],o.set([p[1],p[2],p[3],255],f*4),a.set([255,(p[4]??.8)*255,(p[5]||0)*255,255],f*4)}for(let u=0;u<e;u++)for(let d=0;d<e;d++){let f=(y,b)=>s[(y+e)%e+(b+e)%e*e],p=(f(d-1,u)-f(d+1,u))*i*e/256,g=(f(d,u-1)-f(d,u+1))*i*e/256,m=Math.hypot(p,g,1),x=(d+u*e)*4;l.set([(p/m*.5+.5)*255,(g/m*.5+.5)*255,(1/m*.5+.5)*255,255],x)}let c=(u,d)=>{let f=new Hn(u,e,e);return f.wrapS=f.wrapT=1e3,f.magFilter=1006,f.minFilter=1008,f.generateMipmaps=!0,f.anisotropy=8,d&&(f.colorSpace=Vt),f.needsUpdate=!0,f},h=c(a);return ns[r]={map:c(o,1),normalMap:c(l),roughnessMap:h,metalnessMap:h,meters:t}}var oo=(r,e,t)=>r.map((n,i)=>Pt(n,e[i],t));function vm(){let e=(o,a,l,c=4)=>Yn(o*l,a*l,c,l),t=(o,a,l,c,h)=>{let u=Math.floor(a*c),d=(o*l+u%2*.5)%l,f=Math.floor(d),p=d-f,g=a*c-u,m=Math.min(p,1-p)*(c/l),x=Math.min(g,1-g);return[Wt(0,h,Math.min(m,x)),$t(f*7.3+.5,u*3.7+.5)]};ri("brick",512,2.4,(o,a)=>{let[l,c]=t(o,a,10,32,.16),h=e(o,a,8),u=e(o,a,64,2),d=oo([62,60,58],oo([92,62,50],[70,52,46],c),l),f=.45+h*.8;return[l*.5+u*.25+c*.1,d[0]*f,d[1]*f,d[2]*f,.92-h*.35]}),ri("stone",512,3.2,(o,a)=>{let[l,c]=t(o,a,4,8,.05),h=e(o,a,6),u=e(o,a,48,3),d=Wt(.45,.75,Yn(o*24,a*3,3,24)),f=oo([54,54,52],oo([128,124,114],[104,102,96],c),l),p=(.5+h*.75)*(1-d*.35);return[l*.6+u*.3+c*.08,f[0]*p,f[1]*p,f[2]*p,.95-h*.3]}),ri("plaster",512,4,(o,a)=>{let l=e(o,a,5),c=e(o,a,40,3),h=Wt(.4,.8,Yn(o*30,a*2,3,30)),u=Wt(.03,0,Math.abs(e(o,a,7)-.5)),d=(.55+l*.7)*(1-h*.4)*(1-u*.5);return[c*.4-u*.5,122*d,116*d,104*d,.9-h*.3]}),ri("concrete",512,4,(o,a)=>{let l=e(o,a,6),c=e(o,a,80,2),h=Wt(.45,.8,Yn(o*26,a*2,3,26)),u=(.6+l*.6)*(1-h*.35);return[c*.35+l*.2,112*u,113*u,112*u,.95-l*.35]}),ri("asphalt",512,5,(o,a)=>{let l=e(o,a,5),c=e(o,a,128,2),h=Wt(.014,0,Math.abs(e(o,a,6)-.5)),u=.5+l*.6+c*.35-h*.35;return[c*.5-h*.3,62*u,64*u,66*u,.75]},.9),ri("cobble",512,3,(o,a)=>{let c=9,h=9,u=0,d=o*10,f=a*10,p=Math.floor(d),g=Math.floor(f);for(let b=-1;b<2;b++)for(let M=-1;M<2;M++){let w=(p+M+10)%10,S=(g+b+10)%10,v=p+M+.5+($t(w*5.1+.3,S*9.7+.3)-.5)*.7,_=g+b+.5+($t(w*8.3+.3,S*4.9+.3)-.5)*.7,T=Math.hypot(d-v,f-_);T<c?(h=c,c=T,u=$t(w*3.3+.3,S*6.1+.3)):T<h&&(h=T)}let m=Wt(.04,.3,h-c),x=e(o,a,10),y=(.35+m*.5)*(.6+u*.6)*(.7+x*.5);return[m+x*.15,104*y,101*y,95*y,.8-m*.15]},3),ri("ground",512,6,(o,a)=>{let l=e(o,a,5),c=e(o,a,60,3),h=Wt(.42,.62,e(o,a,9)),u=oo([60,50,38],[44,52,32],h),d=.45+l*.5+c*.4;return[c*.7+l*.4,u[0]*d,u[1]*d,u[2]*d,.95-.4*(1-h)]},2.6),ri("flag",512,4,(o,a)=>{let[l,c]=t(o,a,4,4,.025),h=e(o,a,7),u=e(o,a,60,2),d=(.4+l*.4)*(.65+c*.5)*(.7+h*.55);return[l*.5+u*.15+c*.1,128*d,122*d,108*d,.55+h*.3]}),ri("tile",512,1.6,(o,a)=>{let[l,c]=t(o,a,8,16,.07),h=Wt(.5,.85,e(o,a,4)),u=Wt(.5,.8,Yn(o*16,a*2,3,16)),d=(.45+l*.5)*(.85+c*.2)*(1-h*.55)*(1-u*.3);return[l*.4,172*d,176*d,158*d,.25+h*.6+(1-l)*.3]}),ri("wood",512,1.6,(o,a)=>{let l=Math.floor(o*8),c=o*8-l,h=Wt(0,.06,Math.min(c,1-c)),u=Yn(o*64+l*9,a*4+l*3.1,3,256),d=$t(l*5.3+.5,3.3),f=(.3+h*.5)*(.6+d*.4)*(.55+u*.8);return[h*.5+u*.4,134*f,100*f,70*f,.85]}),ri("metal",512,3,(o,a)=>{let l=e(o,a,6),c=e(o,a,50,3),h=Wt(.5,.66,l*.7+c*.3),u=oo([96,98,96],[92,52,30],h),d=.55+c*.5;return[c*.2-h*.15,u[0]*d,u[1]*d,u[2]*d,Pt(.42,.92,h),Pt(.75,.1,h)]},1.5),ri("flesh",256,1.2,(o,a)=>{let l=e(o,a,6),c=1-Math.abs(e(o,a,7)*2-1)*2,h=.5+l*.7;return[c+l*.5,120*h,66*h,62*h,.3+l*.2]},3);let n=256,i=new Uint8Array(n*n*4);for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=a/n,c=o/n;i.set([255*Yn(l*4,c*4,6,4),255*Yn(l*8+3,c*8+5,5,8),255*Yn(l*32,c*32,3,32),255],(a+o*n)*4)}let s=new Hn(i,n,n);s.wrapS=s.wrapT=1e3,s.magFilter=1006,s.minFilter=1008,s.generateMipmaps=!0,s.needsUpdate=!0,Ot.uNoise.value=s}var Jt={};function ym(){for(let r in ns){let{meters:e,...t}=ns[r];Jt[r]=new dt({...t,vertexColors:!0,roughness:1,metalness:r==="metal"?1:0,envMapIntensity:1.05}),Jt[r].userData.m=e}return Jt.paint=new dt({vertexColors:!0,roughness:.38,metalness:.42,roughnessMap:ns.metal.roughnessMap,normalMap:ns.metal.normalMap,envMapIntensity:1.2}),Jt.paint.userData.m=3,Jt.glass=new dt({color:725012,roughness:.08,metalness:.82,vertexColors:!0,envMapIntensity:1.9}),Jt.dark=new dt({vertexColors:!0,roughness:.85}),Jt.lit=new Ct({vertexColors:!0}),Jt.sheet=new dt({vertexColors:!0,roughness:.95,side:2,normalMap:ns.concrete.normalMap}),Jt.sheet.userData.m=4,Jt}var A_={asphalt:2764337,flag:3815474,cobble:3420718,concrete:3684920,ground:2762786};function _m(r,{line:e=0,wet:t=1,tint:n}={}){let{meters:i,...s}=ns[r],o=new dt({...s,color:n??A_[r]??16777215,roughness:1,metalness:0,envMapIntensity:.28});return o.userData.m=i,o.onBeforeCompile=a=>{Object.assign(a.uniforms,Ot,{uLine:{value:e},uWet:{value:t}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWp; uniform sampler2D uNoise,uRef; uniform mat4 uRefM; uniform float uT,uLine,uWet,uRefOn;
      float pud(){ vec2 p=vWp.xz; float a=texture2D(uNoise,p*.021).r*.75+texture2D(uNoise,p*.09).g*.3; return smoothstep(.53,.6,a)*uWet; }
      vec2 rip(vec2 p,float t){ vec2 i=floor(p),f=fract(p)-.5; vec4 h=texture2D(uNoise,(i+.5)/61.7); f-=(h.rg-.5)*.5; float q=fract(t+h.b*7.+h.r*13.); float d=length(f); float w=sin((d-q*.5)*48.)*smoothstep(.09,0.,abs(d-q*.5))*(1.-q); return f/(d+.01)*w; }`).replace("#include <map_fragment>",`#include <map_fragment>
      float pd=pud(); float big=texture2D(uNoise,vWp.xz*.008).r; diffuseColor.rgb*=.58+.5*big;
      if(uLine>.5){ float c=uLine>1.5?vWp.z:vWp.x; float l=smoothstep(.06,.09,abs(c))*smoothstep(.23,.2,abs(c)); float wear=smoothstep(.36,.52,texture2D(uNoise,vWp.xz*.17).g); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.27,.035),l*wear*.85); }
      diffuseColor.rgb*=mix(1.-.52*uWet,.16,pd);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor*mix(1.,.32,uWet),.04,pd);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float nd=length(vViewPosition); vec2 rp=(rip(vWp.xz*2.2,uT*1.3)+rip(vWp.xz*3.1+7.3,uT*1.6+.4))*smoothstep(26.,6.,nd)*uWet; normal=normalize(mix(normal,upV,pd)+(viewMatrix*vec4(rp.x,0.,rp.y,0.)).xyz*.22*pd);`).replace("#include <lights_fragment_maps>","").replace("#include <opaque_fragment>",`
      { vec3 wn=inverseTransformDirection(normal,viewMatrix); vec4 rc=uRefM*vec4(vWp,1.); vec2 ruv=rc.xy/rc.w+wn.xz*vec2(.09,.05)*mix(1.,.55,pd); vec3 rf=vec3(0.); float rough=mix(.05,.006,pd)*min(1.,9./nd); float tw=0.; for(int i=0;i<7;i++){ float o=(float(i)-3.)/3.; float w=1.-.6*abs(o); vec2 j=vec2((texture2D(uNoise,vWp.xz*1.7+o).b-.5)*rough*.5,o*rough); rf+=min(texture2D(uRef,clamp(ruv+j,.002,.998)).rgb,vec3(6.))*w; tw+=w; } rf/=tw;
        float cs=clamp(dot(normalize(vViewPosition),normal),0.,1.); float fr=.035+.965*pow(1.-cs,5.);
        vec2 edge=min(ruv,1.-ruv);
        float fit=smoothstep(0.,.065,min(edge.x,edge.y))*step(0.,rc.w);
        outgoingLight=mix(outgoingLight,rf,fr*mix(.3*uWet,.92,pd)*fit*uRefOn); }
      #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"ground",o}var qc=class{constructor(e,t=44){this.s=e,this.c=t,this.m={}}add(e,t,n=16777215,i=0){t.boundingBox||t.computeBoundingBox();let s=t.boundingBox.getCenter(H()),o=e+"|"+Math.floor(s.x/this.c)+"|"+Math.floor(s.z/this.c)+"|"+i;(this.m[o]||=[]).push([t,new re(n)])}box(e,t,n,i,s,o,a,l=16777215,c=0,h=0,u=0){let d=new $e(s,o,a),f=Jt[e].userData.m||1,p=d.attributes.uv,g=[[a,o],[a,o],[s,a],[s,a],[s,o],[s,o]],m=Math.abs(t*3.7+i*1.3)%1,x=0;for(let y=0;y<6;y++)for(let b=0;b<4;b++){let M=y*4+b;p.setXY(M,p.getX(M)*g[y][0]/f+m,p.getY(M)*g[y][1]/f+x)}return d.applyMatrix4(new Pe().makeRotationFromEuler(new ln(h,c,u,"YXZ")).setPosition(t,n+o/2,i)),this.add(e,d,l),d}geo(e,t,n,i,s,{ry:o=0,rx:a=0,rz:l=0,s:c=1,c:h=16777215}={}){let u=t.type,d=t.parameters;t=t.clone();let f=Jt[e].userData.m;if(f&&t.attributes.uv&&d){let p=t.attributes.uv,g=1,m=1;u==="CylinderGeometry"?(g=Math.max(1,Math.round(6.28*d.radiusBottom/f*2)),m=d.height/f):u==="TorusGeometry"?(g=d.radius*d.arc/f,m=Math.max(.25,6.28*d.tube/f)):u==="ConeGeometry"&&(g=6.28*d.radius/f,m=d.height/f);for(let x=0;x<p.count;x++)p.setXY(x,p.getX(x)*g,p.getY(x)*m)}typeof c=="number"&&(c=[c,c,c]),t.applyMatrix4(new Pe().compose(H(n,i,s),new Ut().setFromEuler(new ln(a,o,l,"YXZ")),H(...c))),t.boundingBox=null,this.add(e,t,h)}build(){let e=0;for(let t in this.m){let[n]=t.split("|"),i=this.m[t],s=0,o=0;for(let[m]of i)s+=m.attributes.position.count,o+=m.index?m.index.count:m.attributes.position.count;let a=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),h=new Float32Array(s*2),u=new Uint32Array(o),d=0,f=0;for(let[m,x]of i){let y=m.attributes.position.count;if(a.set(m.attributes.position.array,d*3),l.set(m.attributes.normal.array,d*3),m.attributes.uv&&h.set(m.attributes.uv.array,d*2),m.attributes.color)c.set(m.attributes.color.array,d*3);else for(let b=0;b<y;b++)c[(d+b)*3]=x.r,c[(d+b)*3+1]=x.g,c[(d+b)*3+2]=x.b;if(m.index)for(let b=0;b<m.index.count;b++)u[f++]=m.index.array[b]+d;else for(let b=0;b<y;b++)u[f++]=b+d;d+=y}let p=new at;p.setAttribute("position",new Ze(a,3)),p.setAttribute("normal",new Ze(l,3)),p.setAttribute("color",new Ze(c,3)),p.setAttribute("uv",new Ze(h,2)),p.setIndex(new Ze(u,1));let g=new Re(p,Jt[n]);g.castShadow=n!=="lit"&&n!=="link",g.receiveShadow=!0,g.matrixAutoUpdate=!1,this.s.add(g),e+=o/3}return this.m={},e}},xm={low:{px:.75,sh:1024,refl:.22,msaa:0,rain:2200,lights:6,bloom:1,ao:0,smaa:0,rays:0},medium:{px:1,sh:2048,refl:.34,msaa:0,rain:3400,lights:8,bloom:1,ao:1,smaa:1,rays:1},high:{px:1.25,sh:3072,refl:.58,msaa:4,rain:5600,lights:12,bloom:1,ao:1,smaa:1,rays:1}},Yc=class{constructor(e,t){this.q=xm[t]||xm.medium;let n=this.r=new Uc({canvas:e,antialias:!1,powerPreference:"high-performance"});n.setPixelRatio(1),n.shadowMap.enabled=!0,n.shadowMap.type=er,n.toneMapping=ii,n.info.autoReset=!1,n.outputColorSpace=Vt,this.scene=new Br,this.scene.fog=new Do(2831674,.0135),this.cam=new rn(58,1,.08,700),this.cam.layers.enable(1),this.refCam=new rn,this.hemi=new ea(9413805,2762276,.6),this.sun=new _s(11453391,1),this.sun.castShadow=!0;let i=this.sun.shadow;this.shadowRadius=this.q.sh===1024?28:36,i.mapSize.setScalar(this.q.sh),Object.assign(i.camera,{left:-this.shadowRadius,right:this.shadowRadius,top:this.shadowRadius,bottom:-this.shadowRadius,near:1,far:148}),i.camera.updateProjectionMatrix(),i.bias=-22e-5,i.normalBias=.023,i.radius=2.4,this.shadowFocus=H(),this.shadowRight=H(),this.shadowUp=H(),this.shadowDirection=H(),this.sunDir=H(28,60,22).normalize(),this.sunBaseColor=this.sun.color.clone(),this.sunBaseIntensity=this.sun.intensity,this.stormExposure=1,this.stormColor=new re(13164031),this.storm=new zc(this.scene),this.scene.add(this.hemi,this.sun,this.sun.target),this.rim=new _s(8034996,.48),this.rim.position.set(-18,12,-22),this.rim.target=this.sun.target,this.scene.add(this.rim),this.pool=[];for(let a=0;a<this.q.lights;a++){let l=new ys(16777215,0,14,1.8);this.scene.add(l),this.pool.push({l,e:null,w:0})}this.emit=[],this.flash=new ys(16760944,0,18,1.6),this.scene.add(this.flash),this.torch=new Qs(16772300,0,34,.46,.55,1.3),this.torch.castShadow=t==="high",this.torch.shadow.mapSize.setScalar(1024),this.torch.shadow.bias=-45e-5,this.torch.shadow.normalBias=.018,this.torch.shadow.camera.near=.5,this.scene.add(this.torch,this.torch.target);let s=new xi(4,4);s.type=Xn,this.rt=new Ht(4,4,{type:Nt,samples:this.q.msaa,depthTexture:s}),this.comp=new Gc(n,this.rt),this.comp.addPass(new Vc(this.scene,this.cam)),this.ao=new ts({uniforms:{tDiffuse:{value:null},tDepth:{value:s},uCamNear:{value:.08},uCamFar:{value:700},uProj:{value:new Pe},uInvProj:{value:new Pe},uRes:{value:new ee(1,1)},uAmt:{value:this.q.ao?.72:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse,tDepth; uniform float uCamNear,uCamFar,uAmt; uniform mat4 uProj,uInvProj; uniform vec2 uRes; varying vec2 v;
      float depth(vec2 uv){ return texture2D(tDepth,uv).x; }
      vec3 viewPos(vec2 uv,float d){ vec4 c=uInvProj*vec4(uv*2.-1.,d*2.-1.,1.); return c.xyz/c.w; }
      void main(){ vec3 col=texture2D(tDiffuse,v).rgb; if(uAmt<.01){ gl_FragColor=vec4(col,1.); return; }
        float d=depth(v); if(d>=.999){ gl_FragColor=vec4(col,1.); return; }
        vec3 p=viewPos(v,d); vec3 dx=viewPos(v+vec2(1./uRes.x,0.),depth(v+vec2(1./uRes.x,0.)))-p; vec3 dy=viewPos(v+vec2(0.,1./uRes.y),depth(v+vec2(0.,1./uRes.y)))-p; vec3 n=normalize(cross(dx,dy));
        float occ=0., rad=mix(.55,1.35,clamp(-p.z/40.,0.,1.));
        for(int i=0;i<8;i++){ float a=float(i)*2.39996; vec2 off=vec2(cos(a),sin(a))*(.6+float(i)*.18)*rad/uRes; float sd=depth(v+off); vec3 sp=viewPos(v+off,sd); vec3 dir=sp-p; float dist=length(dir); float nd=max(dot(n,dir/max(dist,1e-4)),0.); occ+=nd*smoothstep(rad*1.8,.02,dist); }
        occ=clamp(1.-occ/8.*1.55,0.,1.); col*=mix(1.,occ,uAmt); gl_FragColor=vec4(col,1.); }`}),this.comp.addPass(this.ao);{let a=this.ao,l=a.render.bind(a);a.render=(c,h,u,d,f)=>{a.uniforms.tDepth.value=u.depthTexture||s,l(c,h,u,d,f)}}this.bloom=new ro(new ee(4,4),.28,.42,1.28);let o=this.bloom.setSize.bind(this.bloom);this.bloom.setSize=(a,l)=>o(a*.5|0,l*.5|0),this.comp.addPass(this.bloom),this.rays=new ts({uniforms:{tDiffuse:{value:null},uSun:{value:new ee(.5,.72)},uAmt:{value:this.q.rays?.28:0},uFlash:Ot.uFlash},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uAmt,uFlash; varying vec2 v;
      void main(){ vec3 col=texture2D(tDiffuse,v).rgb; if(uAmt<.01){ gl_FragColor=vec4(col,1.); return; }
        vec2 d=(uSun-v); vec3 acc=vec3(0.); float w=0.; for(int i=0;i<12;i++){ float t=float(i)/12.; vec2 uv=v+d*t*.85; vec3 s=texture2D(tDiffuse,uv).rgb; float l=dot(s,vec3(.3,.5,.2)); float m=smoothstep(.55,1.4,l); acc+=s*m; w+=1.; }
        acc/=w; col+=acc*uAmt*(.55+uFlash*.8); gl_FragColor=vec4(col,1.); }`}),this.comp.addPass(this.rays),i.autoUpdate=!1,i.needsUpdate=!0,this.grade=new ts({uniforms:{tDiffuse:{value:null},uT:Ot.uT,uHurt:{value:0},uSense:{value:0},uFade:{value:0},uExp:{value:1.25},uAsp:{value:1.7},uLow:{value:0},uWarm:{value:0},uBlood:{value:0},uRain:{value:1}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uT,uHurt,uSense,uFade,uExp,uLow,uAsp,uWarm,uBlood,uRain; varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
      void main(){ vec2 c=v-.5; float r=dot(c,c); vec2 o=c*r*(.01+uHurt*.03); vec3 x=vec3(texture2D(tDiffuse,v-o).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v+o).b)*uExp;
        float l=dot(x,vec3(.2126,.7152,.0722)); float red=clamp((x.r-max(x.g,x.b))/(x.r+.02),0.,1.); x=mix(vec3(l),x,.8+.36*red+uWarm*.22); x*=mix(vec3(.78,1.02,1.14),vec3(1.05,.97,.88),smoothstep(.02,.72,l)); x=mix(x,vec3(l)*vec3(.5,.62,.75),uSense*.65); x=aces(x*1.02); x=pow(x,vec3(1./2.2)); x=mix(x,x*x*(3.-2.*x),.27);
        float vg=smoothstep(1.14,.3,r*1.62); x*=mix(.58,1.,vg); x=mix(x,vec3(.32,0.,0.)*(l+.25),clamp((uHurt+uLow*(.6+.4*sin(uT*5.)))*smoothstep(.12,.55,r),0.,.85));
        float drop=0.; for(int i=0;i<7;i++){ float fi=float(i); vec2 p=vec2(h(vec2(fi,2.1)), fract(h(vec2(fi,7.7))+uT*(.08+h(vec2(fi,3.3))*.12))); p.x=p.x*.92+.04; vec2 d=(v-p)*vec2(uAsp,1.); float m=smoothstep(.045,.0,length(d*vec2(1.,1.6))); drop=max(drop,m); }
        x+=drop*uRain*.08; x+=(h(v*vec2(911.,577.)+fract(uT)*13.)-.5)*.024; x=mix(x,vec3(l)*.7+vec3(.18,.012,.02),uBlood*.42); gl_FragColor=vec4(x*(1.-uFade),1.); }`}),this.comp.addPass(this.grade),this.q.smaa?(this.smaa=new Xc,this.comp.addPass(this.smaa)):this.q.msaa||(this.fx=new ts(pm),this.comp.addPass(this.fx)),this.ref=new Ht(4,4,{type:Nt}),Ot.uRef.value=this.ref.texture,this.sky(),this.rain(),this.particles(),this.decals(),this.env(),this.resize(),addEventListener("resize",()=>this.resize())}resize(){let e=innerWidth||1280,t=innerHeight||720;this.dyn??=1;let n=Math.min(devicePixelRatio||1,1.5)*this.q.px;n=Math.min(n,(this.q.px<1?1100:this.q.px>1?2200:1700)/e)*this.dyn;let i=Math.max(2,e*n|0),s=Math.max(2,t*n|0);this.r.setSize(i,s,!1),this.comp.setSize(i,s),this.fx&&this.fx.uniforms.resolution.value.set(1/i,1/s),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.ref.setSize(Math.max(2,i*this.q.refl|0),Math.max(2,s*this.q.refl|0)),this.grade.uniforms.uAsp.value=e/t,this.ao&&(this.ao.uniforms.uRes.value.set(i,s),this.ao.uniforms.uProj.value.copy(this.cam.projectionMatrix),this.ao.uniforms.uInvProj.value.copy(this.cam.projectionMatrixInverse))}perf(e){this.avg=Pt(this.avg||16,Math.min(e,100),.04),this.pw=(this.pw||0)+1,!(this.pw<90)&&(this.avg>21&&this.dyn>.6?(this.dyn-=.12,this.pw=0,this.resize()):this.avg<13.5&&this.dyn<1&&(this.dyn=Math.min(1,this.dyn+.08),this.pw=-400,this.resize()))}env(){let e=new Br,t=new ws(this.r),n=new Re(new vn(10,24,16),new bt({side:1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(.22,.27,.3),vec3(.04,.055,.07),smoothstep(0.,.6,h));c+=vec3(.55,.52,.46)*exp(-pow((h-.08)*9.,2.))*.55;c=mix(c,vec3(.02),smoothstep(.02,-.2,h));c+=vec3(2.2,.38,.1)*pow(max(0.,dot(d,normalize(vec3(-.8,.05,-.5)))),60.);c+=vec3(1.7,.12,.06)*pow(max(0.,dot(d,normalize(vec3(.9,.02,.4)))),40.);gl_FragColor=vec4(c,1.);}"}));e.add(n),this.scene.environment=t.fromScene(e,.03).texture,this.scene.environmentIntensity=.85,this.pmrem=t}sky(){this.skyU={...Ot,uTop:{value:new re(724756)},uHor:{value:new re(3753291)},uGlow:{value:new re(13220236)},uFire:{value:.6},uGl:{value:.5}};let e=new Re(new vn(500,48,28),new bt({side:1,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`
      varying vec3 p; uniform sampler2D uNoise; uniform float uT,uFlash,uFire,uGl; uniform vec3 uTop,uHor,uGlow,uFogC; void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec2 q=d.xz/(h+.16); float a=texture2D(uNoise,q*.035+uT*.0012).r,b=texture2D(uNoise,q*.11+a*.25-uT*.002).g,c2=texture2D(uNoise,q*.28-uT*.003).b; float c=smoothstep(.28,.78,a*.55+b*.4+c2*.18); vec3 col=mix(uHor*.62,uTop,smoothstep(0.,.55,h)); col=mix(col*.48,col*1.85,c); float az=atan(d.x,-d.z);
        float band=exp(-pow((h-.075)*14.,2.)); col+=uGlow*band*uGl*(.35+.65*smoothstep(-1.,.9,cos(az+.9)))*(.55+.6*b); col+=vec3(1.15,.34,.08)*uFire*exp(-h*8.4)*(pow(max(0.,cos(az-.35)),10.)+.9*pow(max(0.,cos(az+1.2)),18.)+.62*pow(max(0.,cos(az-1.9)),16.)+.48*pow(max(0.,cos(az+2.4)),14.))*(.7+.6*a); col*=.78+.22*c;
        float cath=smoothstep(.11,.0,abs(az+0.08))*smoothstep(.0,.22,h)*smoothstep(.42,.18,h); float spire=smoothstep(.018,.0,abs(az+.08))*smoothstep(.18,.46,h); col=mix(col,col*.18,cath*.85+spire);
        col=mix(uFogC,col,smoothstep(.0,.12,h)); col+=vec3(.55,.65,.8)*uFlash*c*(.4+a); gl_FragColor=vec4(col,1.); }`}));e.frustumCulled=!1,e.renderOrder=-10,this.skyM=e,this.scene.add(e)}rain(){let e=this.q.rain,t=new $s;t.setAttribute("position",new Ge([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(e*4);for(let s=0;s<e*4;s++)n[s]=Math.random();t.setAttribute("s",new Sn(n,4)),t.instanceCount=e,this.rainU={...Ot,uC:{value:H()},uAmt:{value:1},uZ:{value:Array.from({length:4},()=>new gt(1e4,1e4,1e4,1e4))}};let i=this.rainM=new Re(t,new bt({transparent:!0,depthWrite:!1,uniforms:this.rainU,side:2,vertexShader:"attribute vec4 s; uniform float uT; uniform vec3 uC; uniform vec4 uZ[4]; varying float a; varying vec2 u; void main(){ vec3 B=vec3(32.,18.,32.); vec3 p=s.xyz*B; p.y-=uT*(16.+s.w*8.); p.x-=uT*2.8; p=mod(p-uC,B)-B*.5+uC; float L=.42+s.w*.62; vec3 dir=normalize(vec3(.18,1.,.06)); vec3 c=normalize(cross(dir,cameraPosition-p)); vec3 w=p+dir*L*position.y+c*position.x*.0062*(1.+s.w); a=.22+.28*s.w; if(w.y<0.) a=0.; for(int i=0;i<4;i++) if(p.x>uZ[i].x&&p.x<uZ[i].z&&p.z>uZ[i].y&&p.z<uZ[i].w) a=0.; float dd=distance(p,cameraPosition); a*=smoothstep(.45,1.8,dd)*smoothstep(28.,14.,dd); u=vec2(position.x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float a; varying vec2 u; uniform float uAmt,uFlash; void main(){ gl_FragColor=vec4(vec3(.58,.66,.72)*(.62+uFlash*2.2),a*uAmt*(1.-u.x*u.x)*smoothstep(0.,.28,u.y)*smoothstep(1.,.55,u.y)); }"}));i.frustumCulled=!1,i.layers.set(1),this.scene.add(i)}fires(e){let t=(n,i)=>{let s={fire:16,smoke:9,red:12,mist:3,ember:14},o=[];for(let u of n)for(let d=0;d<s[u.kind];d++)o.push([u,d/s[u.kind]]);if(!o.length)return;let a=new $s;a.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),a.setIndex([0,1,2,0,2,3]);let l=new Float32Array(o.length*4),c=new Float32Array(o.length*4);o.forEach(([u,d],f)=>{l.set([u.p.x,u.p.y,u.p.z,u.s],f*4),c.set([d,Math.random(),{fire:0,smoke:1,red:2,mist:3,ember:4}[u.kind],Math.random()],f*4)}),a.setAttribute("o",new Sn(l,4)),a.setAttribute("k",new Sn(c,4)),a.instanceCount=o.length;let h=new Re(a,new bt({uniforms:Ot,transparent:!0,depthWrite:!1,blending:i?2:1,vertexShader:`attribute vec4 o,k; uniform float uT; varying vec2 u; varying vec4 vk; varying float L,fg; void main(){ u=position.xy; vk=k; float K=k.z; float sp=K<.5?1.1:K<1.5?.13:K<2.5?.32:K<3.5?.03:.45; L=fract(k.x+uT*sp*(.8+.4*k.y)); float S=o.w; vec3 p=o.xyz; float a=k.w*6.28; float sz;
        if(K<.5){ p+=vec3(cos(a)*.38*(1.-L),L*1.35+.15,sin(a)*.38*(1.-L))*S; sz=S*mix(.42,.1,L); } else if(K<1.5){ p+=vec3(-L*3.2+cos(a)*.3,L*8.,sin(a)*.4+L)*S; sz=S*mix(.6,3.2,L); } else if(K<2.5){ p+=vec3(-L*1.4+cos(a)*.1,L*2.6,sin(a)*.1+L*.3)*S; sz=S*mix(.16,1.,L); } else if(K<3.5){ p+=vec3(sin(uT*.05+a)*4.,0.,cos(uT*.04+a)*4.); sz=S; } else { p+=vec3(sin(a+uT)*.6*L-L*1.2,L*4.5,cos(a*3.+uT*1.3)*.6*L)*S; sz=.022+.02*k.y; }
        vec4 mv=viewMatrix*vec4(p,1.); float r=k.y*6.28+L*(K<.5?0.:1.); mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r)); vec2 q=K<.5?position.xy*vec2(1.,1.5):K>2.5&&K<3.5?position.xy*vec2(1.,.22):R*position.xy; mv.xy+=q*sz; fg=exp(-pow(length(mv.xyz)*.011,2.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D uNoise; uniform float uT; uniform vec3 uFogC; varying vec2 u; varying vec4 vk; varying float L,fg; void main(){ float d=length(u); float K=vk.z; float n=texture2D(uNoise,u*.16+vk.yw+vec2(0.,-uT*(K<.5?.55:.03))).g; vec4 c;
        if(K<.5){ float a=smoothstep(1.,.1,d+(n-.45)*1.5)*smoothstep(0.,.12,L)*(1.-L); c=vec4(mix(vec3(1.,.16,.02),vec3(1.,.62,.2),a*a)*a*2.1*fg,1.); } else if(K<1.5){ float a=smoothstep(1.,.1,d+(n-.5)*1.6)*smoothstep(0.,.1,L)*smoothstep(1.,.4,L)*.42; c=vec4(mix(uFogC*.9,mix(vec3(.3,.09,.03),vec3(.022,.024,.026),smoothstep(0.,.25,L)),fg),a); } else if(K<2.5){ float a=smoothstep(1.,.0,d+(n-.5)*1.5)*smoothstep(0.,.06,L)*pow(1.-L,1.6)*.38; c=vec4(mix(uFogC,mix(vec3(.95,.1,.06),vec3(.18,.04,.04),smoothstep(0.,.75,L)),fg),a); } else if(K<3.5){ float a=smoothstep(1.,.0,d)*smoothstep(.3,.7,n)*smoothstep(0.,.2,L)*smoothstep(1.,.8,L)*.3; c=vec4(uFogC*1.35,a); } else c=vec4(vec3(1.,.35,.06)*3.*smoothstep(1.,.2,d)*(1.-L)*fg,1.); gl_FragColor=c; }`}));return h.frustumCulled=!1,h.renderOrder=i?6:5,i||h.layers.set(1),this.scene.add(h),h};return[t(e.filter(n=>n.kind==="fire"||n.kind==="ember"),!0),t(e.filter(n=>n.kind!=="fire"&&n.kind!=="ember"),!1)].filter(Boolean)}particles(){let e=this.pn=900;this.pd=Array.from({length:e},()=>({l:0,p:H(),v:H()})),this.pi=0;let t=new $s;t.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.pa=new Sn(new Float32Array(e*4),4),this.pc=new Sn(new Float32Array(e*4),4),this.pv=new Sn(new Float32Array(e*3),3),t.setAttribute("a",this.pa),t.setAttribute("c",this.pc),t.setAttribute("w",this.pv);let n=new Re(t,new bt({uniforms:Ot,transparent:!0,depthWrite:!1,blending:Gl,blendSrc:Vl,blendDst:sa,vertexShader:"attribute vec4 a,c; attribute vec3 w; varying vec4 k; varying vec2 u; void main(){ k=c;u=position.xy; vec4 mv=viewMatrix*vec4(a.xyz,1.); vec2 s=(viewMatrix*vec4(w,0.)).xy*.035; float l=length(s); vec2 d=l>.001?s/l:vec2(1.,0.); mv.xy+=d*u.x*(a.w+min(l,.35))+vec2(-d.y,d.x)*u.y*a.w; gl_Position=projectionMatrix*mv; }",fragmentShader:"uniform sampler2D uNoise; varying vec4 k; varying vec2 u; void main(){ float d=length(u); float a=smoothstep(1.,.35,d+(texture2D(uNoise,u*.12+k.xy).g-.5)*.8); gl_FragColor=vec4(k.rgb*a,a*k.a); }"}));n.frustumCulled=!1,n.renderOrder=7,this.scene.add(n)}puff(e,t,{c:n=[.25,.005,.003],a:i=1,sp:s=3,up:o=1,s:a=.04,life:l=.7,g:c=9,dir:h,grow:u=0,sprd:d=1,j:f=.05}={}){for(let p=0;p<t;p++){let g=this.pd[this.pi=(this.pi+1)%this.pn];g.l=g.m=l*_e(.5,1.2),g.p.copy(e),g.p.x+=_e(-f,f),g.p.y+=_e(-f,f),g.p.z+=_e(-f,f),g.v.set(_e(-1,1)*d,_e(-.6,1)*d+o,_e(-1,1)*d).multiplyScalar(s*_e(.3,1)),h&&g.v.addScaledVector(h,s*_e(.4,1.3)),g.c=n,g.a=i,g.s=a*_e(.5,1.5),g.g=c,g.gr=u}}blood(e,t,n=22){this.puff(e,n,{dir:t,sp:3.2,s:.028,life:.6}),this.puff(e,5,{dir:t,sp:1,s:.16,life:.4,a:.8,g:2,grow:.5,c:[.1,.003,.002]});for(let i=0;i<Math.min(3,n/7);i++)this.decal(e.x+(t?t.x:0)*_e(.3,1.6)+_e(-.4,.4),e.z+(t?t.z:0)*_e(.3,1.6)+_e(-.4,.4),_e(.25,.8),0)}sparks(e,t=14,n=[6,2.6,.7]){this.puff(e,t,{c:n,a:0,sp:5,s:.012,life:.35,g:12})}decals(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d");for(let c=0;c<2;c++){n.save(),n.translate(c*256,0),n.fillStyle="#fff";let h=bi(c*7+3);for(let u=0;u<(c?90:120);u++){let d=h()*6.28,f=c?h()*110:Math.pow(h(),.6)*105,p=c?3+h()*9:(1-f/125)*32*(.3+h());n.globalAlpha=c?.25:.9,n.beginPath(),n.arc(128+Math.cos(d)*f,128+Math.sin(d)*f,p,0,7),n.fill()}n.restore()}let i=new Xi(t);i.anisotropy=4;let s=new cn(1,1).rotateX(-Math.PI/2),o=this.dm=new gi(s,new dt({color:2884098,roughness:.55,alphaMap:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,envMapIntensity:.3}),160),a=s.attributes.uv;for(let c=0;c<4;c++)a.setX(c,a.getX(c)*.5);o.frustumCulled=!1,o.count=160,this.di=0;let l=new Pe().makeScale(0,0,0);for(let c=0;c<160;c++)o.setMatrixAt(c,l);o.renderOrder=1,o.receiveShadow=!0,this.scene.add(o)}decal(e,t,n){let i=new Pe().compose(H(e,.015+this.di%8*.0015,t),new Ut().setFromAxisAngle(H(0,1,0),_e(6)),H(n*2,1,n*2*_e(.7,1.2)));this.dm.setMatrixAt(this.di=(this.di+1)%160,i),this.dm.instanceMatrix.needsUpdate=!0}light(e,t,n,i,s=0,o={}){let a={p:e,c:new re(t),i:n,r:i,f:s,ph:_e(100),on:!0,...o};return this.emit.push(a),a}drop(e){let t=this.emit.indexOf(e);t>=0&&this.emit.splice(t,1)}strike(e,t){return this.storm.strike(e,t)}shadowLight(e){let t=this.storm.flash,n=this.sun,i=this.shadowDirection.copy(this.sunDir).lerp(this.storm.direction,t).normalize(),s=this.shadowRight.set(i.z,0,-i.x).normalize(),o=this.shadowUp.crossVectors(i,s),a=2*this.shadowRadius/this.q.sh,l=this.shadowFocus.copy(e),c=l.dot(s),h=l.dot(o);l.addScaledVector(s,Math.round(c/a)*a-c),l.addScaledVector(o,Math.round(h/a)*a-h),n.target.position.copy(l),n.position.copy(l).addScaledVector(i,68),n.color.copy(this.sunBaseColor).lerp(this.stormColor,t),n.intensity=this.sunBaseIntensity+3.6*t*this.stormExposure,(t>0||this.previousStormPulse>0)&&(n.shadow.needsUpdate=!0),this.previousStormPulse=t,this.rim.position.copy(l).add(H(-22,14,-18))}tick(e,t,n,i=e){Ot.uT.value=t,Ot.uUV.value=ft(Ot.uUV.value,this.uv||0,5,e),Ot.uWet.value=this.rainU?.uAmt.value??1;let s=this.cam.position;for(let u of this.emit)u.d=u.on?u.p.distanceTo(n)-u.r*.8:1e9,u.u=!1;let o=this.best=this.emit.filter(u=>u.on&&u.d<45).sort((u,d)=>u.d-d.d).slice(0,this.pool.length);o.forEach(u=>u.u=!0);let a=new Set(this.pool.map(u=>u.e));for(let u of this.pool){if(u.e&&!u.e.u&&(u.w=ft(u.w,0,9,e),u.w<.04&&(u.e=null)),!u.e){let d=o.find(f=>!a.has(f));d&&(u.e=d,a.add(d),u.w=0)}if(u.e){u.e.u&&(u.w=ft(u.w,1,6,e));let d=u.e,f=d.f?1+d.f*($t(t*9+d.ph,d.ph)-.5)*2:1;u.l.position.copy(d.p),u.l.color.copy(d.c),u.l.intensity=d.i*u.w*f,u.l.distance=d.r}else u.l.intensity=0}this.flash.intensity=ft(this.flash.intensity,0,22,e),this.storm.tick(i),Ot.uFlash.value=this.storm.flash;let l=this.pa.array,c=this.pc.array,h=this.pv.array;for(let u=0;u<this.pn;u++){let d=this.pd[u];if(d.l<=0){l[u*4+3]&&(l[u*4+3]=0);continue}d.l-=e,d.v.y-=d.g*e,d.p.addScaledVector(d.v,e),d.p.y<.02&&(d.p.y=.02,d.v.set(0,0,0));let f=et(d.l/d.m);l.set([d.p.x,d.p.y,d.p.z,d.l>0?d.s*(1+d.gr*(1-f)*4)*(d.gr?1:Math.min(1,f*3)):0],u*4);let p=d.gr?f:1;c.set([d.c[0]*p,d.c[1]*p,d.c[2]*p,d.a*p],u*4),h.set([d.v.x,d.v.y,d.v.z],u*3)}this.pa.needsUpdate=this.pc.needsUpdate=this.pv.needsUpdate=!0,this.rainU.uC.value.copy(s),this.shadowLight(n),this.rainU.uAmt.value>.2&&Math.random()<e*18&&this.puff(H(s.x+_e(-6,6),.04,s.z+_e(-6,6)),1,{c:[.18,.2,.22],a:.22,sp:.4,up:1.4,s:.025,life:.28,g:6})}render(){let e=this.r,t=this.cam;if(e.info.reset(),t.updateMatrixWorld(),this.fn=(this.fn||0)+1,(this.q.sh>2048||this.fn%2===0)&&(this.sun.shadow.needsUpdate=!0),this.q.refl){let n=this.refCam,i=H().setFromMatrixPosition(t.matrixWorld),s=t.getWorldDirection(H()),o=H(0,1,0).applyQuaternion(t.getWorldQuaternion(new Ut));n.position.set(i.x,-i.y,i.z),n.up.set(o.x,-o.y,o.z),n.lookAt(i.x+s.x,-(i.y+s.y),i.z+s.z),n.projectionMatrix.copy(t.projectionMatrix),n.projectionMatrixInverse.copy(t.projectionMatrixInverse),n.near=t.near,n.far=t.far,n.layers.set(0),n.updateMatrixWorld(),n.matrixWorldInverse.copy(n.matrixWorld).invert(),Ot.uRefM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),e.setRenderTarget(this.ref),e.clear(),e.render(this.scene,n),e.setRenderTarget(null)}if(this.ao&&(this.ao.uniforms.uProj.value.copy(t.projectionMatrix),this.ao.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),this.ao.uniforms.uCamNear.value=t.near,this.ao.uniforms.uCamFar.value=t.far),this.rays){let n=this.shadowDirection.clone().multiplyScalar(80).add(t.position);n.project(t),this.rays.uniforms.uSun.value.set(n.x*.5+.5,n.y*.5+.5),this.rays.uniforms.uAmt.value=this.q.rays&&n.z<1?.22+Ot.uFlash.value*.2:0}this.comp.render()}};function is(r,e=[]){let t={};for(let n of[...r.children])n.isMesh&&!e.includes(n)&&!n.children.length&&(t[n.material.uuid+n.castShadow+n.layers.mask]||=[]).push(n);for(let n of Object.values(t)){if(n.length<2)continue;let i=fm(n.map(o=>(o.updateMatrix(),(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix))));if(!i)continue;let s=new Re(i,n[0].material);s.castShadow=n[0].castShadow,s.receiveShadow=n[0].receiveShadow,s.layers.mask=n[0].layers.mask,n.forEach(o=>r.remove(o)),r.add(s)}return r}var Kc=["hips","spine","chest","neck","head","jaw","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","thighR","shinR","footR"],ss=Object.fromEntries(Kc.map((r,e)=>[r,e])),R_=[-1,0,1,2,3,4,2,6,7,2,9,10,0,12,13,0,15,16];function rs(r){let e=[[0,r.ul+r.ll+.1,0],[0,.1,0],[0,.19,0],[0,r.neck||.25,r.neckZ||0],[0,.085,.02],[0,.035,.02],[r.sh,.165,0],[0,-r.ua,0],[0,-r.fa,0],[-r.sh,.165,0],[0,-r.ua,0],[0,-r.fa,0],[r.hw,-.02,0],[0,-r.ul,0],[0,-r.ll,0],[-r.hw,-.02,0],[0,-r.ul,0],[0,-r.ll,0]],t=Kc.map((n,i)=>{let s=new ms;return s.name=n,s.position.set(...e[i]),s});return R_.forEach((n,i)=>{n>=0&&t[n].add(t[i])}),t[6].rotation.z=.75,t[9].rotation.z=-.75,t[12].rotation.z=.12,t[15].rotation.z=-.12,t[14].rotation.z=-.12,t[17].rotation.z=.12,t[0].updateMatrixWorld(!0),t}var C_=(r,e,t)=>{let n=Math.max(t-Math.abs(r-e),0)/t;return Math.min(r,e)-n*n*t*.25};function P_(r,e){return e.map(t=>{let n=r[ss[t.b]].matrixWorld,i={bone:ss[t.b],k:t.k??.04,sub:!!t.sub,col:new re(t.c??8947848),m:t.m||[.7,0,0,0]};if(t.r2!==void 0||t.to){let s=H(...t.at).applyMatrix4(n),o=H(...t.to).applyMatrix4(n);i.t=0,i.a=s,i.d=o.clone().sub(s),i.dd=i.d.lengthSq()||1e-6,i.ra=t.r,i.rb=t.r2??t.r,i.pad=Math.max(i.ra,i.rb),i.pts=[s,o]}else{i.t=1;let s=new Pe().makeRotationFromEuler(new ln(...t.rot||[0,0,0])).setPosition(...t.at),o=n.clone().multiply(s);i.i=o.clone().invert().elements,i.R=t.r,i.pad=Math.max(...t.r),i.pts=[H().setFromMatrixPosition(o)]}return i})}function bm(r,e,t,n){if(r.t===0){let x=r.a,y=r.d,b=e-x.x,M=t-x.y,w=n-x.z,S=(b*y.x+M*y.y+w*y.z)/r.dd;S=S<0?0:S>1?1:S;let v=b-y.x*S,_=M-y.y*S,T=w-y.z*S;return Math.sqrt(v*v+_*_+T*T)-(r.ra+(r.rb-r.ra)*S)}let i=r.i,s=r.R,o=i[0]*e+i[4]*t+i[8]*n+i[12],a=i[1]*e+i[5]*t+i[9]*n+i[13],l=i[2]*e+i[6]*t+i[10]*n+i[14],c=o/s[0],h=a/s[1],u=l/s[2],d=Math.sqrt(c*c+h*h+u*u),f=c/s[0],p=h/s[1],g=u/s[2],m=Math.sqrt(f*f+p*p+g*g);return m<1e-6?-Math.min(...s):d*(d-1)/m}function gn(r,e,t,n){let i=P_(r,e),s=new Rn;for(let _ of i)if(!_.sub)for(let T of _.pts)s.expandByPoint(H(T.x-_.pad,T.y-_.pad,T.z-_.pad)),s.expandByPoint(H(T.x+_.pad,T.y+_.pad,T.z+_.pad));s.expandByScalar(t*2.5);let o=s.getSize(H()),a=Math.ceil(o.x/t),l=Math.ceil(o.y/t),c=Math.ceil(o.z/t),h=new Float32Array(a*l*c),u=(_,T,E)=>_+a*(T+l*E),d=(_,T,E)=>{let C=1e3;for(let I of i){let P=bm(I,_,T,E);if(I.sub){let D=I.k,U=Math.max(D-Math.abs(C+P),0)/D;C=Math.max(C,-P)+U*U*D*.25}else C=P>C+I.k?C:C_(C,P,I.k)}return n&&C<.08?C+n(_,T,E):C};for(let _=0;_<c;_++)for(let T=0;T<l;T++)for(let E=0;E<a;){let C=d(s.min.x+E*t,s.min.y+T*t,s.min.z+_*t);h[u(E,T,_)]=C;let I=C>.12?Math.max(1,Math.floor(C*.6/t)):1;for(let P=1;P<I&&E+P<a;P++)h[u(E+P,T,_)]=C-P*t*.5;E+=I}let f=new Int32Array(a*l*c).fill(-1),p=[],g=[];for(let _=0;_<c-1;_++)for(let T=0;T<l-1;T++)for(let E=0;E<a-1;E++){let C=0,I=0,P=0,D=0,U=0,z=[];for(let k=0;k<8;k++){let K=h[u(E+(k&1),T+(k>>1&1),_+(k>>2))];z.push(K),K<0&&(C|=1<<k)}if(!(C===0||C===255)){for(let k=0;k<8;k++)for(let K=1;K<8;K<<=1)if(!(k&K)){let X=k|K;if(z[k]<0!=z[X]<0){let Z=z[k]/(z[k]-z[X]);P+=(k&1)+(K===1?Z:0),D+=(k>>1&1)+(K===2?Z:0),U+=(k>>2)+(K===4?Z:0),I++}}f[u(E,T,_)]=p.length/3,p.push(s.min.x+(E+P/I)*t,s.min.y+(T+D/I)*t,s.min.z+(_+U/I)*t)}}let m=(_,T,E,C,I)=>{_<0||T<0||E<0||C<0||(I?g.push(_,T,E,_,E,C):g.push(_,E,T,_,C,E))};for(let _=1;_<c-1;_++)for(let T=1;T<l-1;T++)for(let E=1;E<a-1;E++){let C=h[u(E,T,_)]<0;C!==h[u(E+1,T,_)]<0&&m(f[u(E,T-1,_-1)],f[u(E,T,_-1)],f[u(E,T,_)],f[u(E,T-1,_)],C),C!==h[u(E,T+1,_)]<0&&m(f[u(E-1,T,_-1)],f[u(E-1,T,_)],f[u(E,T,_)],f[u(E,T,_-1)],C),C!==h[u(E,T,_+1)]<0&&m(f[u(E-1,T-1,_)],f[u(E,T-1,_)],f[u(E,T,_)],f[u(E-1,T,_)],C)}let x=p.length/3,y=new Float32Array(x*3),b=new Float32Array(x*4),M=new Uint8Array(x*4),w=new Float32Array(x*4),S=i.filter(_=>!_.sub);for(let _=0;_<x;_++){let T=p[_*3],E=p[_*3+1],C=p[_*3+2],I=new Float32Array(18).fill(9),P=9,D=[];for(let q of S){let ae=bm(q,T,E,C);D.push(ae),ae<I[q.bone]&&(I[q.bone]=ae),ae<P&&(P=ae)}let U=0,z=0,k=0,K=0,X=[0,0,0,0];S.forEach((q,ae)=>{let Ae=Math.exp(-(D[ae]-P)/.006);if(!(Ae<.001)){U+=q.col.r*Ae,z+=q.col.g*Ae,k+=q.col.b*Ae;for(let Be=0;Be<4;Be++)X[Be]+=(q.m[Be]||0)*Ae;K+=Ae}});let Z=.72+.5*$t(T*17+C*13+40,E*15+C*7+40);y[_*3]=U/K*Z,y[_*3+1]=z/K*Z,y[_*3+2]=k/K*Z;for(let q=0;q<4;q++)b[_*4+q]=X[q]/K;let oe=[...I.keys()].sort((q,ae)=>I[q]-I[ae]).slice(0,4),he=oe.map(q=>Math.exp(-(I[q]-P)/.028)),Ne=he.reduce((q,ae)=>q+ae);oe.forEach((q,ae)=>{M[_*4+ae]=q,w[_*4+ae]=he[ae]/Ne})}let v=new at;return v.setAttribute("position",new Ge(p,3)),v.setIndex(g),v.computeVertexNormals(),v.setAttribute("color",new Ze(y,3)),v.setAttribute("aMat",new Ze(b,4)),v.setAttribute("skinIndex",new Ze(M,4)),v.setAttribute("skinWeight",new Ze(w,4)),v}function Gt(r,e,t,{at:n=[0,0,0],rot:i=[0,0,0],sc:s=[1,1,1],c:o=8947848,m:a=[.6,0,0,0],wfn:l}={}){let c=e.index?e.clone():e.clone().setIndex([...Array(e.attributes.position.count).keys()]);c.deleteAttribute("uv"),typeof s=="number"&&(s=[s,s,s]),c.applyMatrix4(new Pe().compose(H(...n),new Ut().setFromEuler(new ln(...i)),H(...s)));let h=c.attributes.position.count,u=new re(o),d=new Float32Array(h*3),f=new Float32Array(h*4),p=new Uint8Array(h*4),g=new Float32Array(h*4),m=c.attributes.position;for(let x=0;x<h;x++)if(d.set([u.r,u.g,u.b],x*3),f.set([a[0],a[1],a[2]||0,a[3]||0],x*4),p[x*4]=ss[t],g[x*4]=1,l){let y=l(m.getX(x),m.getY(x),m.getZ(x));y.w.forEach(([b,M],w)=>{p[x*4+w]=ss[b],g[x*4+w]=M}),y.f!==void 0&&(f[x*4+3]=y.f),y.c&&d.set(y.c,x*3)}return c.applyMatrix4(r[ss[t]].matrixWorld),c.setAttribute("color",new Ze(d,3)),c.setAttribute("aMat",new Ze(f,4)),c.setAttribute("skinIndex",new Ze(p,4)),c.setAttribute("skinWeight",new Ze(g,4)),c}function os(r,{bone:e="hips",y:t=0,rx:n=.16,rz:i=.12,len:s=.6,n:o=9,from:a=0,to:l=Math.PI*2,flare:c=.25,c:h=2236962,seed:u=1,legs:d=.75,flutter:f=1,z0:p=0,jag:g=.35}){let m=[],x=[],y=[],b=new re(h),M=o*4,w=7,S=u*99,v=()=>(S=(S*16807+7)%2147483647,S/2147483647),_=Array.from({length:M+1},(C,I)=>s*(1-g*v())*(I%4===0?.72:1));for(let C=0;C<=w;C++)for(let I=0;I<=M;I++){let P=a+(l-a)*I/M,D=C/w,U=_[I]*D,z=1+c*D+.06*Math.sin(I*1.9)*D;m.push(Math.sin(P)*n*z,t-U,p+Math.cos(P)*i*z),y.push([Math.sin(P),D])}for(let C=0;C<w;C++)for(let I=0;I<M;I++){if(C>2&&I%4===3&&v()<.75)continue;let P=I+C*(M+1);x.push(P,P+M+1,P+1,P+1,P+M+1,P+M+2)}let T=new at;T.setAttribute("position",new Ge(m,3)),T.setIndex(x),T.computeVertexNormals();let E=0;return Gt(r,T,e,{c:h,m:[.9,0,0,0],wfn:()=>{let[C,I]=y[E++],P=d*et(I*1.6)*.9,D=et(.5+C*1.2),U=.55+.45*(1-I)+.15*Math.sin(E*2.1);return{w:d?[[e,1-P],["thighL",P*D],["thighR",P*(1-D)]]:[[e,1]],f:I*I*.09*f,c:[b.r*U,b.g*U,b.b*U]}}})}function as(r){let e=0,t=0;for(let l of r)e+=l.attributes.position.count,t+=l.index.count;let n=new at,i={position:[3,Float32Array],normal:[3,Float32Array],color:[3,Float32Array],aMat:[4,Float32Array],skinIndex:[4,Uint8Array],skinWeight:[4,Float32Array]},s=new Uint32Array(t);for(let l in i){let c=new i[l][1](e*i[l][0]),h=0;for(let u of r)c.set(u.attributes[l].array,h),h+=u.attributes[l].array.length;n.setAttribute(l,new Ze(c,i[l][0]))}let o=0,a=0;for(let l of r){let c=l.index.array;for(let h=0;h<c.length;h++)s[o++]=c[h]+a;a+=l.attributes.position.count}return n.setIndex(new Ze(s,1)),n}var Zn=[.88,0,0,0],ba=[.57,0,0,0],Ma=[.43,0,0,0],ar=[.42,.76,0,0],Mm=[.48,.69,0,0];function Sm(r,e){let t=[],n=(a,l,c,h,u,d,f)=>{t.push(Gt(r,a,l,{at:c,c:h,m:u,rot:d,sc:f})),a.dispose()},i=(a,l,c,h,u)=>n(new vn(1,10,7),a,l,h,u,void 0,c),s=(a,l,c,h,u,d)=>n(new $e(...c),a,l,h,u,d),o=(a,l,c,h,u)=>{let d=new Vn(l.map(f=>new F(...f)));n(new ni(d,l.length*3,c,5),a,[0,0,0],h,u)};if(e==="hero"){i("chest",[-.035,.03,-.165],[.124,.145,.08],6771001,ba),o("chest",[[-.13,.15,-.162],[-.056,.08,-.232],[.055,-.055,-.213]],.016,9729880,Zn),s("chest",[-.03,.055,-.249],[.043,.03,.012],10324589,Mm,[0,0,-.55]),o("head",[[-.06,.014,.132],[-.076,.108,.116],[0,.197,.122],[.076,.108,.116],[.06,.014,.132]],.005,9139285,Zn);for(let a of["L","R"])for(let l=0;l<4;l++)o("shin"+a,[[-.031,-.11-l*.024,.05],[0,-.12-l*.024,.067],[.031,-.132-l*.024,.05]],.003,10125925,Zn)}else if(e==="mara")s("armL",[.067,-.076,.014],[.015,.065,.073],12299147,Zn,[0,0,.1]),s("armL",[.076,-.076,.014],[.008,.018,.048],8989476,Zn),s("armL",[.076,-.076,.014],[.008,.05,.018],8989476,Zn),o("head",[[-.045,.12,-.079],[0,.022,-.123],[.036,-.063,-.097],[.048,-.14,-.075]],.021,2693655,Zn),i("neck",[0,-.068,.054],[.105,.044,.069],6499364,Zn);else if(e==="cole"){i("head",[0,.154,-.026],[.085,.062,.096],5464139,Zn),s("head",[0,.137,.075],[.132,.015,.07],4739393,Zn,[.2,0,0]),s("chest",[-.12,.091,.144],[.047,.095,.038],3488306,ba,[0,-.21,.1]),o("chest",[[-.13,.105,.156],[-.13,.178,.131],[-.09,.195,.105]],.004,3290675,ba);for(let a of[-.13,.13])o("chest",[[a,.17,-.15],[a,.07,-.257],[a,-.064,-.257]],.014,8947306,Zn)}else if(e==="thrall")i("neck",[.051,-.056,.102],[.067,.043,.025],7239797,ba),i("neck",[.075,-.065,.123],[.028,.024,.015],3554875,ar),o("neck",[[-.042,.04,.026],[-.052,-.043,.073],[.011,-.059,.114]],.006,3683891,ba),i("foreL",[0,-.149,0],[.044,.055,.045],8879699,Zn),o("chest",[[-.11,.135,.081],[-.13,.05,.107],[-.086,-.035,.096]],.006,6843239,Zn);else if(e==="ripper"){for(let a=0;a<4;a++){let l=.16-a*.036;o("chest",[[-.14,l+.024,.108],[-.076,l,.151],[-.025,l-.023,.152]],.007,7158582,Ma)}i("armR",[-.036,.033,-.016],[.092,.095,.098],5718849,Ma),o("armR",[[-.105,.056,.037],[-.115,-.022,.015],[-.064,-.14,.023]],.008,8409933,Ma),i("foreR",[-.013,-.148,0],[.071,.045,.065],4998461,ar)}else if(e==="stalker")for(let a of[-1,1]){let l=a===1?"armL":"armR";for(let c=0;c<3;c++){let h=.023-c*.044;o(l,[[a*.026,h-.07,-.056],[a*.059,h,-.067],[a*.071,h+.045,-.122-c*.014]],.008,8677725,Ma)}o("head",[[a*.057,.13,.036],[a*.072,.096,-.021],[a*.094,.044,-.061]],.01,6772560,Ma)}else if(e==="knight"||e==="warlord"){let a=e==="warlord",l=a?11963477:8883334;for(let c=0;c<3;c++){let h=.135-c*.046;for(let u of[-1,1])o("chest",[[u*.167,h+.022,.103],[u*.112,h,.158],[u*.031,h-.024,.187]],a?.011:.007,l,a?Mm:ar),i("chest",[u*.116,h+.01,.162],[.013,.013,.009],l,ar)}if(a)i("chest",[0,.085,.191],[.042,.055,.024],3416605,ar),i("chest",[0,.085,.21],[.021,.029,.009],8402728,[.29,.18,.32,0]);else{o("head",[[-.073,.074,.048],[-.048,.086,.101],[0,.09,.111],[.048,.086,.101],[.073,.074,.048]],.008,l,ar);for(let c of[-.044,-.022,0,.022,.044])s("head",[c,.017,.113-Math.abs(c)*.35],[.011,.071,.014],5133139,ar)}}return t}var ur={uT:{value:0},uN:{value:null},uWet:{value:1}};function L_(){let e=new Uint8Array(262144);for(let n=0;n<256;n++)for(let i=0;i<256;i++){let s=i/256,o=n/256,a=Yn(s*8,o*8,4,8),l=1-Math.abs(Yn(s*6+3,o*6,4,6)*2-1)*2.2,c=(i+n*256)*4;e[c]=255*a,e[c+1]=255*et(l),e[c+2]=255*$t(s*64,o*64,64),e[c+3]=255}let t=new Hn(e,256,256);return t.wrapS=t.wrapT=ei,t.magFilter=St,t.minFilter=Ln,t.generateMipmaps=!0,t.needsUpdate=!0,t}var Lm="transformed+=vec3(sin(uT*3.+position.y*9.+position.x*5.),0.,cos(uT*2.3+position.y*8.+position.z*4.))*aMat.w;",Im=new Yr;Im.onBeforeCompile=r=>{r.uniforms.uT=ur.uT,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
`+Lm)};function Zc(r=0){ur.uN.value||(ur.uN.value=L_());let e=new dt({vertexColors:!0,side:Un,roughness:1,metalness:1,envMapIntensity:1}),t=e.userData.u={uDis:{value:0},uFlash:{value:new re(0,0,0)},uGlow:{value:r}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,ur,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; varying vec4 vMat; varying vec3 vB; uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=aMat; vB=position; `+Lm),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vMat; varying vec3 vB; uniform sampler2D uN; uniform float uDis,uGlow,uT,uWet; uniform vec3 uFlash;
      vec4 triN(vec3 p,vec3 n){ vec3 w=pow(abs(n),vec3(4.)); w/=(w.x+w.y+w.z); return texture2D(uN,p.zy)*w.x+texture2D(uN,p.xz)*w.y+texture2D(uN,p.xy)*w.z; }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      vec3 bn=normalize(cross(dFdx(vB),dFdy(vB))); vec4 dt=triN(vB*2.6,bn); vec4 dt2=triN(vB*9.,bn); float ds=dt.r*.65+dt2.b*.35; if(uDis>0.&&ds<uDis*1.05) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
      float fabric=smoothstep(.67,.88,vMat.x)*(1.-vMat.y);
      float skin=(1.-smoothstep(.48,.65,vMat.x))*(1.-vMat.y)*(1.-step(.1,vMat.z));
      float wear=smoothstep(.68,.88,dt2.r)*vMat.y;
      float closeup=1.-smoothstep(4.,12.,length(vViewPosition));
      vec2 threads=vec2(vB.y*1260.,(vB.x+vB.z)*1140.);
      vec2 threadRate=fwidth(threads);
      float weave=sin(threads.x)*sin(threads.y)*closeup*(1.-smoothstep(1.,3.14,max(threadRate.x,threadRate.y)));
      diffuseColor.rgb*=.76+.47*dt.r;
      diffuseColor.rgb*=mix(1.,.85,uWet);
      diffuseColor.rgb+=vec3(.024,.026,.024)*wear;
      diffuseColor.rgb*=1.+fabric*(weave*.11-.22*dt2.g);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.65,.76,.87),skin*dt.g*.48);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vMat.x+(dt2.r-.5)*.29-uWet*mix(.18,.075,fabric),.1,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMat.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float hh=(dt.r*.0025+dt.g*.002+dt2.r*.0012)+fabric*weave*.00013+wear*.0008; vec3 sp=-vViewPosition; vec3 sx=dFdx(sp),sy=dFdy(sp); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dd=dot(sx,r1); float hx=dFdx(hh),hy=dFdy(hh); vec3 gr=sign(dd)*(hx*r1+hy*r2); normal=normalize(abs(dd)*normal-gr*clamp(1.6-length(sp)*.06,0.,1.)); }`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vColor.rgb*vMat.z*2.8+uFlash;
      if(uGlow>0.) totalEmissiveRadiance+=vec3(1.,.28,.05)*smoothstep(.62,.95,dt.g)*uGlow*vMat.y*(.7+.3*sin(uT*2.+vB.y*4.));
      if(uDis>0.) totalEmissiveRadiance+=vec3(3.,.7,.12)*smoothstep(.12,0.,ds-uDis*1.05);`)},e.customProgramCacheKey=()=>"char",e}var I_=r=>[r("L",1),r("R",-1)].flat(),Fi=(r,e,t=6)=>new Qt(r,e,t).translate(0,e/2,0),wm=6046512,Tm=3811870,ao=5919296;var D_=2368032;function lr(r,e,t,n,i=t,s=t){let{ua:o,fa:a,ul:l,ll:c}=r;return I_((h,u)=>[{b:"arm"+h,at:[0,0,0],r:[.062*e,.075*e,.066*e],c:t,m:n,k:.06},{b:"arm"+h,at:[0,-.03,0],to:[0,-o,0],r:.047*e,r2:.037*e,c:t,m:n,k:.04},{b:"arm"+h,at:[0,-o*.5,.02*e],r:[.036*e,.085,.036*e],c:t,m:n,k:.03},{b:"arm"+h,at:[0,-o*.5,-.022*e],r:[.034*e,.09,.03*e],c:t,m:n,k:.03},{b:"fore"+h,at:[0,0,0],to:[0,-a,0],r:.04*e,r2:.024*e,c:i,m:n,k:.03},{b:"fore"+h,at:[u*.008,-.075,.004],r:[.044*e,.09,.04*e],c:t,m:n,k:.03},{b:"hand"+h,at:[0,-.045,0],r:[.02*Math.max(1,e*.9),.05,.04*Math.max(1,e*.9)],c:i,m:n,k:.02},{b:"thigh"+h,at:[0,0,0],to:[0,-l,0],r:.086*e,r2:.052*e,c:t,m:n,k:.05},{b:"thigh"+h,at:[0,-l*.4,.025],r:[.058*e,.15,.05*e],c:t,m:n,k:.04},{b:"shin"+h,at:[0,0,0],to:[0,-c,0],r:.05*e,r2:.031*e,c:t,m:n,k:.03},{b:"shin"+h,at:[0,-.12,-.026],r:[.044*e,.11,.04*e],c:t,m:n,k:.03},{b:"foot"+h,at:[0,-.045,-.04],to:[0,-.065,.13],r:.043,r2:.032,c:s,m:n,k:.03}])}function cr(r,e,t,n,i=1){return[{b:"hips",at:[0,0,0],r:[.145*r,.1,.11*e],c:t,m:n,k:.06},{b:"spine",at:[0,-.03,0],to:[0,.16,0],r:.098*e*i,r2:.108*e*i,c:t,m:n,k:.07},{b:"spine",at:[0,.05,0],r:[.125*r*i,.12,.085*e],c:t,m:n,k:.07},{b:"chest",at:[0,.07,-.01],r:[.172*r,.17,.118*e],c:t,m:n,k:.07},{b:"chest",at:[.08*r,.09,.075*e],r:[.082*r,.058,.042*e],c:t,m:n,k:.025},{b:"chest",at:[-.08*r,.09,.075*e],r:[.082*r,.058,.042*e],c:t,m:n,k:.025},{b:"chest",at:[0,.2,-.025],to:[.15*r,.165,-.02],r:.048,r2:.05,c:t,m:n,k:.05},{b:"chest",at:[0,.2,-.025],to:[-.15*r,.165,-.02],r:.048,r2:.05,c:t,m:n,k:.05},{b:"neck",at:[0,-.08,-.005],to:[0,.09,.012],r:.058,r2:.047,c:t,m:n,k:.04}]}function lo(r,e,t,n=[.6,0,0,0],i=0){let s=[];for(let o of["L","R"])for(let a=0;a<5;a++){let l=a===4,c=l?.03:-.03+a*.02,h=l?-.8:-.12+a*.08,u=o==="L"?-1:1,d=new zo(.0095,t*.5,2,5),f=l?-.035:-.085;s.push(Gt(r,d,"hand"+o,{at:[u*.006,f-t*.25,c-Math.sin(h)*t*.28],rot:[h,0,u*.25],c:e,m:n})),s.push(Gt(r,d,"hand"+o,{at:[u*.03,f-t*.66,c-Math.sin(h)*t*.7],rot:[h,0,u*.6],c:e,m:n,sc:[.85,.85,.85]})),i&&s.push(Gt(r,Fi(.0095,i,5),"hand"+o,{at:[u*.048,f-t*.9,c-Math.sin(h)*t*.95],rot:[Math.PI+h,0,u*.9],c:1380623,m:[.35,.2,0,0]}))}return s}function wa(r,e,{big:t=1,eye:n=16714244,jaw:i=1,ear:s=1,m:o=[.55,0,0,0]}={}){let l=[{b:"head",at:[0,.095,-.012],r:[.076,.092,.094],c:e,m:o,k:.02},{b:"head",at:[0,.045,.03],r:[.056,.075,.056],c:e,m:o,k:.02},{b:"head",at:[-.045,.088,.072],to:[.045,.088,.072],r:.016,c:e,m:o,k:.025},{b:"head",at:[.046,.04,.052],r:[.017,.014,.024],c:e,m:o,k:.02},{b:"head",at:[-.046,.04,.052],r:[.017,.014,.024],c:e,m:o,k:.02},{b:"head",at:[0,.062,.082],to:[0,.036,.097],r:.009,r2:.013,c:e,m:o,k:.012},{b:"neck",at:[0,0,0],to:[0,.1,.01],r:.05,r2:.046,c:e,m:o,k:.03},{b:"jaw",at:[.03,-.045*i,.015],to:[.008,-.075*i,.06],r:.015,r2:.013,c:e,m:o,k:.02},{b:"jaw",at:[-.03,-.045*i,.015],to:[-.008,-.075*i,.06],r:.015,r2:.013,c:e,m:o,k:.02},{b:"head",at:[.031,.066,.092],r:[.02,.015,.018],sub:1,k:.012},{b:"head",at:[-.031,.066,.092],r:[.02,.015,.018],sub:1,k:.012},{b:"head",at:[0,-.022*i,.09],r:[.028,.032*i,.045],sub:1,k:.01},{b:"head",at:[.056,.01,.062],r:[.014,.03,.022],sub:1,k:.02},{b:"head",at:[-.056,.01,.062],r:[.014,.03,.022],sub:1,k:.02}],c=[gn(r,l,.0085*t)];for(let h of[1,-1])c.push(Gt(r,new vn(.0095,8,6),"head",{at:[h*.031,.066,.083],c:n,m:[.3,0,1,0]})),c.push(Gt(r,Fi(.022,.1*s,5),"head",{at:[h*.068,.055,-.01],rot:[-.35,0,-h*.75],sc:[.45,1,1],c:e,m:o}));for(let h=0;h<9;h++){let u=(h-4)/4,d=Math.abs(h-4)===2;c.push(Gt(r,Fi(.0042,d?.032:.016,4),"head",{at:[u*.026,.009,.088-u*u*.02],rot:[Math.PI,0,0],c:12103056,m:[.35,0,0,0]})),c.push(Gt(r,Fi(.004,d?.022:.013,4),"jaw",{at:[u*.022,-.068*i,.07-u*u*.02],c:12103056,m:[.35,0,0,0]}))}return c}var Qu=(r,e,t=.006)=>(n,i,s)=>i>r&&i<e?t*Math.sin((i-Math.abs(n)*.55)*125)*Wt(r,r+.05,i)*Wt(e,e-.06,i)*Wt(.24,.16,Math.abs(n)):0,Es={sh:.19,ua:.285,fa:.265,hw:.095,ul:.42,ll:.41},Dm={hero(){let r={...Es,sh:.212},e=rs(r),t=[.55,0,0,0],n=[.8,0,0,0],i=[.6,.8,0,0],s=[],o=[...cr(1.18,1.24,wm,t),...lr(r,1.3,wm,t,Tm)];o.forEach(c=>{/thigh/.test(c.b)&&(c.c=D_,c.m=n),/shin|foot/.test(c.b)&&(c.c=Tm,c.m=[.45,0,0,0],c.r>0&&/shin/.test(c.b)&&(c.r*=1.15,c.r2*=1.35))});for(let c of["L","R"])o.push({b:"shin"+c,at:[0,-.04,0],to:[0,-.1,0],r:.066,c:4928802,m:t,k:.01},{b:"fore"+c,at:[0,-.06,0],to:[0,-.21,0],r:.053,r2:.043,c:4862496,m:t,k:.01},{b:"shin"+c,at:[0,.02,.045],r:[.045,.065,.025],c:3814962,m:[.45,.6,0,0],k:.01});o.push({b:"hips",at:[0,.06,0],r:[.168,.035,.14],c:2299920,m:t,k:.008},{b:"spine",at:[0,.09,0],r:[.152,.025,.132],c:2299920,m:t,k:.008},{b:"chest",at:[0,.16,0],r:[.13,.06,.11],c:1644309,m:n,k:.03}),s.push(gn(e,o,.0145)),s.push(gn(e,[{b:"head",at:[0,.085,0],r:[.068,.1,.085],c:10846826,k:.02},{b:"head",at:[0,.02,.035],r:[.05,.06,.05],c:8282189,k:.03},{b:"head",at:[0,.06,.085],to:[0,.035,.1],r:.009,r2:.013,c:10846826,k:.01},{b:"head",at:[-.04,.085,.075],to:[.04,.085,.075],r:.012,c:7164224,k:.02},{b:"neck",at:[0,0,0],to:[0,.09,.01],r:.062,c:1644309,m:n},{b:"head",at:[.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01},{b:"head",at:[-.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01}],.009)),s.push(gn(e,[{b:"head",at:[0,.088,.004],r:[.112,.142,.142],c:ao,m:n,k:.05},{b:"head",at:[0,.2,.02],to:[0,.235,-.1],r:.055,r2:.028,c:ao,m:n,k:.08},{b:"head",at:[0,.06,-.09],to:[0,-.08,-.1],r:.075,r2:.1,c:ao,m:n,k:.08},{b:"neck",at:[.05,-.03,-.02],to:[.165,-.085,-.01],r:.085,r2:.05,c:ao,m:n,k:.07},{b:"neck",at:[-.05,-.03,-.02],to:[-.165,-.085,-.01],r:.085,r2:.05,c:ao,m:n,k:.07},{b:"neck",at:[0,-.06,-.07],r:[.17,.1,.085],c:ao,m:n,k:.07},{b:"head",at:[0,.058,.15],r:[.064,.098,.1],sub:1,k:.012},{b:"head",at:[0,.075,.012],r:[.084,.114,.112],sub:1,k:.01}],.0115,(c,h,u)=>.0025*Math.sin(h*52+Math.abs(c)*34)));let a=[0,1,2].map(c=>({b:"armR",at:[-.018-c*.012,.055-c*.045,0],r:[.092-c*.004,.05,.1-c*.004],c:5000008,m:i,k:.012}));s.push(gn(e,[...a,{b:"armR",at:[.03,-.06,0],r:[.075,.09,.08],sub:1,k:.01}],.011)),s.push(gn(e,[{b:"armL",at:[.012,.03,0],r:[.074,.055,.082],c:3877404,m:t,k:.01}],.013)),s.push(os(e,{y:.06,rx:.178,rz:.155,len:.66,n:7,from:.4,to:Math.PI*2-.4,c:3351578,flare:.62,seed:3,flutter:.6,jag:.16}),os(e,{bone:"chest",y:.19,rx:.2,rz:.145,len:.36,n:7,from:1.3,to:5,c:4866608,flare:.28,seed:8,legs:0,flutter:.7,jag:.4}));let l=new mn(.185,.014,5,28).scale(1,1.25,.8);s.push(Gt(e,l,"chest",{at:[0,0,0],rot:[0,Math.PI/2*0+0,.75],sc:[1,1,1],c:7035448,m:t})),s.push(Gt(e,new $e(.2,.2,.1,2,2,2),"hips",{at:[.2,0,-.02],rot:[0,1.35,.08],c:5984820,m:n})),s.push(Gt(e,new $e(.21,.1,.11),"hips",{at:[.205,.06,-.02],rot:[0,1.35,.08],c:4998187,m:n}));for(let[c,h]of[[-.09,.12],[-.05,.13],[.1,.1],[-.12,.02]])s.push(Gt(e,new $e(.045,.07,.035),"chest",{at:[c,h-.05,.118],rot:[-.15,0,.15],c:3352090,m:t}));for(let c of[-.05,0,.05])s.push(Gt(e,new yt(.011,.011,.055,8),"hips",{at:[c,.065,.142],c:c?9050642:10254906,m:[.4,.3,0,0]}));return s.push(...lo(e,1906450,.07)),{p:r,B:e,g:as(s),h:1.85}},mara:()=>Em(5906203,2762276,1380365,!0),cole:()=>Em(6119256,2894374,2759956,!1),thrall(){let r={...Es,sh:.17,neckZ:.02},e=rs(r),t=10327949,n=[.55,0,0,0],i=[],s=[...cr(.9,.8,t,n,.97).filter(o=>!(o.b==="chest"&&o.at[2]>.04)),...lr(r,.82,t,n,7224116)];s.forEach(o=>{/thigh|shin/.test(o.b)&&(o.c=2500138,o.m=[.9,0,0,0])}),s.push({b:"chest",at:[0,.05,-.02],r:[.172,.21,.122],c:2303531,m:[.92,0,0,0],k:.02},{b:"chest",at:[0,.12,.13],r:[.035,.15,.035],sub:1,k:.02});for(let o of["L","R"])s.push({b:"arm"+o,at:[0,.01,0],to:[0,-.24,0],r:.064,r2:.056,c:2303531,m:[.92,0,0,0],k:.02});return i.push(gn(e,s,.021,Qu(1.1,1.36,.004)),...wa(e,11051672,{ear:.55,big:1.12,eye:15360822}),...lo(e,8149584,.085,n,.03)),i.push(os(e,{bone:"hips",y:.09,rx:.142,rz:.115,len:.3,n:10,c:2303531,seed:5,legs:.5,flare:.12,jag:.7})),{p:r,B:e,g:as(i),h:1.78}},ripper(){let r={...Es,sh:.225,ua:.32,fa:.32,neckZ:.05,neck:.23},e=rs(r),t=7828332,n=[.5,0,0,0],i=[],s=[...cr(1.28,1.25,t,n,.82),...lr(r,1.38,t,n,4859426)];s.push({b:"chest",at:[.1,.15,-.07],r:[.1,.09,.07],c:t,m:n,k:.06},{b:"chest",at:[-.1,.15,-.07],r:[.1,.09,.07],c:t,m:n,k:.06});for(let o=0;o<3;o++)for(let a of[1,-1])s.push({b:"spine",at:[a*.036,.13-o*.055,.092],r:[.032,.024,.02],c:t,m:n,k:.015});return i.push(gn(e,s,.0205,Qu(1.12,1.33,.007)),...wa(e,8749176,{jaw:1.4,big:1.04,eye:16164426}),...lo(e,4860454,.12,n,.06)),i.push(os(e,{y:.05,rx:.19,rz:.16,len:.55,n:8,c:1775895,seed:9})),{p:r,B:e,g:as(i),h:1.9}},stalker(){let r={...Es,sh:.19,ua:.34,fa:.36,ul:.44,ll:.43,neckZ:.07,neck:.22},e=rs(r),t=5719615,n=[.42,0,0,0],i=[],s=[...cr(1.02,.95,t,n,.72),...lr(r,.98,t,n,3021592)];for(let o=0;o<7;o++)s.push({b:o<3?"spine":"chest",at:[0,o<3?.02+o*.06:-.02+(o-3)*.06,-.1-(o>2?.015:0)],r:[.014,.02,.03],c:3350556,m:n,k:.015});return i.push(gn(e,s,.019,Qu(1.14,1.4,.009)),...wa(e,6968652,{jaw:1.25,ear:1.55,big:1.06,eye:10803686}),...lo(e,3021592,.14,n,.075)),i.push(os(e,{y:.04,rx:.14,rz:.12,len:.38,n:6,c:1511951,seed:14,jag:.6})),{p:r,B:e,g:as(i),h:1.85}},knight:()=>Am(!1),warlord:()=>Am(!0),husk(){let r=Es,e=rs(r),t=789776;return{p:r,B:e,g:as([gn(e,[...cr(1,1,t,[1,0,0,0]),...lr(r,1.1,t,[1,0,0,0]),{b:"head",at:[0,.08,0],r:[.08,.11,.09],c:t,m:[1,0,0,0]}],.06),...[1,-1].map(n=>Gt(e,new Ks(.02),"head",{at:[n*.035,.075,.09],c:16716808,m:[.3,0,1.4,0]}))]),h:1.8}}};function Em(r,e,t,n){let i=n?{...Es,sh:.165,hw:.09}:{...Es,sh:.205},s=rs(i),o=n?.9:1.15,a=[.6,0,0,0],l=[.9,0,0,0],c=n?11570034:10122332,h=[],u=[...cr(o,n?.95:1.12,r,a,n?.88:1),...lr(i,n?.93:1.15,r,a,c)];u.forEach(f=>{/thigh/.test(f.b)&&(f.c=e,f.m=l),/shin|foot/.test(f.b)&&(f.c=2037779,f.m=a,f.r>0&&(f.r2*=1.4)),/fore/.test(f.b)&&(f.c=r)}),u.push({b:"chest",at:[0,0,0],r:[.165*o,.13,.14],c:2369572,m:l,k:.012},{b:"hips",at:[0,.055,0],r:[.155*o,.03,.13],c:1511949,m:a,k:.008}),h.push(gn(s,u,.015));let d=[{b:"head",at:[0,.088,0],r:[.068,.1,.086],c,k:.02},{b:"head",at:[0,.015,.035],r:[.044,.052,.048],c:n?c:3811614,k:.03},{b:"head",at:[0,.06,.085],to:[0,.035,.097],r:.008,r2:.012,c,k:.01},{b:"neck",at:[0,-.03,0],to:[0,.09,.01],r:.05,c},{b:"head",at:[.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01},{b:"head",at:[-.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01}];h.push(gn(s,d,.0095)),h.push(gn(s,[{b:"head",at:[0,.115,-.022],r:[.079,.098,.095],c:t,m:[.65,0,0,0],k:.03},...n?[{b:"head",at:[0,.06,-.075],to:[0,-.07,-.075],r:.066,r2:.035,c:t,m:[.65,0,0,0],k:.04}]:[],{b:"head",at:[0,.045,.1],r:[.068,.085,.085],sub:1,k:.02}],.011,(f,p,g)=>.004*Math.sin(f*160+g*60)));for(let f of[1,-1])h.push(Gt(s,new vn(.009,6,5),"head",{at:[f*.03,.066,.078],c:1708560,m:[.1,0,0,0]}));return h.push(Gt(s,new $e(.26*o,.34,.13,3,3,2),"chest",{at:[0,.03,-.19],c:2829606,m:l}),...lo(s,1841173,.07)),{p:i,B:s,g:as(h),h:1.75}}function Am(r){let e={...Es,sh:.235,ua:.3,fa:.29,neck:.24},t=rs(e),n=[.42,.92,0,0],i=r?3813932:3882047,s=r?12893358:8091247,o=[],a=(l,c)=>-.007*(((c*17+Math.abs(l)*5)%1+1)%1);o.push(gn(t,[...cr(1.36,1.42,i,n,.95),...lr(e,1.42,i,n)],r?.015:.0175,a));for(let l of["L","R"]){let c=l==="L"?1:-1;o.push(gn(t,[0,1,2,3].map(h=>({b:"arm"+l,at:[c*(0+h*.014),.085-h*.055,0],r:[.125-h*.008,.05,.125-h*.006],c:i,m:n,k:.004})),.014));for(let h=0;h<8;h++){let u=h/7*Math.PI-Math.PI/2;o.push(Gt(t,Fi(.017,r?.2:.11,5),"arm"+l,{at:[c*(.04+.05*Math.cos(u)),.1-h%2*.05,Math.sin(u)*.09],rot:[Math.sin(u)*.9,0,-c*(.35+.5*Math.cos(u))],c:i,m:n}))}for(let h=0;h<4;h++)o.push(Gt(t,Fi(.012,.08,4),"fore"+l,{at:[c*.04,-.05-h*.055,-.02],rot:[-.3,0,-c*1.1],c:i,m:n}));o.push(Gt(t,Fi(.03,.13,5),"shin"+l,{at:[0,-.02,.05],rot:[.7,0,0],c:i,m:n}))}if(r){o.push(...wa(t,s,{jaw:1.5,ear:1.1,eye:16734740}));for(let[l,c,h]of[[.06,-.3,.26],[-.06,.3,.26],[.1,-.7,.2],[-.1,.7,.2],[0,0,.2]])o.push(Gt(t,Fi(.028,h,5),"head",{at:[l,.15,-.05],rot:[-.25,0,c],c:i,m:n}));o.push(os(t,{bone:"head",y:.14,rx:.085,rz:.1,len:.5,n:6,from:1.4,to:4.9,c:12169894,legs:0,seed:4,flutter:.7}));for(let l of[1,-1])o.push(Gt(t,Fi(.05,.42,5),"chest",{at:[l*.13,.2,-.12],rot:[-.5,0,-l*.35],c:i,m:n}))}else o.push(...wa(t,s,{jaw:1.2})),o.push(gn(t,[{b:"head",at:[0,.1,-.018],r:[.09,.112,.108],c:i,m:n,k:.02},{b:"head",at:[0,.02,.1],r:[.075,.1,.08],sub:1,k:.01},{b:"head",at:[0,.09,-.01],r:[.074,.092,.092],sub:1,k:.005}],.011),Gt(t,Fi(.018,.13,4),"head",{at:[0,.2,-.01],sc:[.6,1,2.2],c:i,m:n}));return o.push(gn(t,[{b:"neck",at:[0,-.05,-.05],r:[.13,.08,.09],c:1511952,m:[1,0,0,0]}],.02,(l,c,h)=>.012*$t(l*60+9,c*60+h*40+9))),o.push(os(t,{y:.05,rx:.2,rz:.17,len:.82,n:10,c:2755851,seed:21,flare:.35}),os(t,{bone:"chest",y:.14,rx:.22,rz:.17,len:1.15,n:7,from:1.9,to:4.4,c:1707790,seed:31,legs:0,flare:.7,flutter:1.6})),o.push(...lo(t,i,.11,n,.07)),{p:e,B:t,g:as(o),h:1.95}}var $u={},jc=Object.keys(Dm);function nd(r){if(!$u[r]){let e=Dm[r](),t=Sm(e.B,r);if(t.length){let n=e.g;e.g=as([n,...t]),n.dispose(),t.forEach(i=>i.dispose())}$u[r]=e}return $u[r]}var Sa=(r,e,t)=>new dt({color:r,roughness:e,metalness:t}),on={wood:Sa(6175262,.6,0),steel:Sa(9277328,.32,.95),dark:Sa(1974049,.4,.8),red:Sa(4852744,.3,.4),tape:Sa(2762017,.9,0)},hr=(r,e,t,n,i,s,o,a="z")=>{let l=new Re(new yt(r,e,t,10),n);return a==="z"&&(l.rotation.x=Math.PI/2),l.position.set(i,s,o),l},oi=(r,e,t,n,i,s,o,a=0)=>{let l=new Re(new $e(r,e,t),n);return l.position.set(i,s,o),l.rotation.x=a,l};function id(){let r=new Tt;r.add(hr(.014,.017,.62,on.wood,0,0,.16),hr(.018,.018,.12,on.tape,0,0,-.02));let e=new Wn;e.moveTo(-.03,.035),e.lineTo(.045,.03),e.quadraticCurveTo(.05,-.04,.1,-.15),e.quadraticCurveTo(.02,-.2,-.12,-.17),e.quadraticCurveTo(-.045,-.09,-.03,-.03);let t=new Re(new ti(e,{depth:.012,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}),on.steel);return t.rotation.y=-Math.PI/2,t.position.set(.006,0,.41),r.add(t,oi(.045,.05,.085,on.steel,0,0,.42)),r.traverse(n=>n.castShadow=!0),r}function Ta(r){let e=new Tt;return r==="shotgun"?e.add(hr(.0135,.0135,.58,on.dark,0,.035,.44),hr(.0135,.0135,.5,on.dark,0,.003,.4),hr(.024,.024,.17,on.wood,0,.003,.42),oi(.042,.075,.22,on.dark,0,.02,.07),oi(.036,.06,.13,on.wood,0,-.012,-.09,.35),oi(.04,.1,.2,on.wood,0,-.045,-.23,.2)):r==="carbine"?e.add(hr(.011,.011,.4,on.dark,0,.035,.52),oi(.045,.055,.3,on.dark,0,.03,.22),oi(.045,.08,.24,on.dark,0,.02,0),oi(.028,.16,.05,on.dark,0,-.09,.09,-.2),oi(.03,.1,.04,on.dark,0,-.05,-.06,.3),oi(.036,.09,.2,on.dark,0,0,-.22),hr(.018,.018,.16,on.dark,0,.085,.06),oi(.02,.02,.06,on.red,0,0,.4)):e.add(oi(.028,.036,.19,on.dark,0,.03,.06),oi(.026,.1,.04,on.wood,0,-.03,-.02,.25)),e.userData.muzzle=r==="shotgun"?.74:r==="carbine"?.73:.17,e.userData.fore=r==="shotgun"?.4:r==="carbine"?.3:0,e.traverse(t=>t.castShadow=!0),e}var N_=r=>{let e={};for(let t in r){let n=t.at(-1),i=t.slice(0,-1),s=n==="L"?i+"R":n==="R"?i+"L":t;e[s===t?t:s]=[r[t][0],-(r[t][1]||0),-(r[t][2]||0)]}return e},jn=(r,e,t,n={})=>({dur:r,hit:e,keys:t,...n}),sd=r=>({...r,keys:r.keys.map(([e,t])=>[e,N_(t)])}),Rm=jn(.52,[.24],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.5,0,-.3],foreR:[-.8,0,0],handR:[0,0,0],armL:[-.2,0,.4],foreL:[-.9,0,0]}],[.15,{spine:[-.1,-.45,0],chest:[-.1,-.6,0],armR:[-2.2,0,-.8],foreR:[-1.4,0,0],handR:[-.5,0,0]}],[.27,{spine:[.2,.4,0],chest:[.25,.6,0],armR:[-.9,0,.55],foreR:[-.15,0,0],handR:[.5,0,0],armL:[.4,0,.6],foreL:[-1.1,0,0]}],[.4,{spine:[.2,.45,0],chest:[.25,.65,0],armR:[-.5,0,.5],foreR:[-.3,0,0],handR:[.6,0,0]}],[.52,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],handR:[.3,0,0],armL:[-.2,0,.3],foreL:[-.8,0,0]}]],{push:3.4}),ls={slash1:Rm,slash2:sd(Rm),slash3:jn(.68,[.3],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.6,0,-.3],foreR:[-1,0,0],armL:[-.6,0,.3],foreL:[-1,0,0]}],[.18,{spine:[-.15,0,0],chest:[-.25,0,0],armR:[-1.6,0,-1.3],foreR:[-1.2,0,0],armL:[-1.6,0,1.3],foreL:[-1.2,0,0],handR:[-.3,0,0],handL:[-.3,0,0]}],[.33,{spine:[.35,0,0],chest:[.35,0,0],armR:[-1.1,0,.75],foreR:[-.1,0,0],armL:[-1.1,0,-.75],foreL:[-.1,0,0],handR:[.5,0,0],handL:[.5,0,0]}],[.68,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]],{push:4.6}),heavy:jn(.95,[.52],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.6,0,0],foreR:[-1,0,0],armL:[-.6,0,0],foreL:[-1,0,0]}],[.34,{spine:[-.3,0,0],chest:[-.4,0,0],armR:[-3,0,-.2],foreR:[-1.1,0,0],armL:[-3,0,.2],foreL:[-1.1,0,0],handR:[-.6,0,0],handL:[-.6,0,0]}],[.55,{spine:[.55,0,0],chest:[.6,0,0],armR:[-.85,0,.1],foreR:[-.1,0,0],armL:[-.85,0,-.1],foreL:[-.1,0,0],handR:[.4,0,0],handL:[.4,0,0]}],[.72,{spine:[.55,0,0],chest:[.6,0,0],armR:[-.7,0,.1],armL:[-.7,0,-.1]}],[.95,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]],{push:4}),exec:jn(1.15,[.28,.72],[[0,{chest:[0,0,0],armR:[-.6,0,0],foreR:[-1,0,0],armL:[-.6,0,0],foreL:[-1,0,0]}],[.16,{chest:[-.2,-.6,0],armR:[-1.4,0,-1.1],foreR:[-1.3,0,0]}],[.3,{chest:[.3,.6,0],armR:[-1.2,0,.6],foreR:[-.2,0,0],armL:[-1.2,0,.8],foreL:[-1.2,0,0]}],[.55,{chest:[-.4,.2,0],armL:[-2.9,0,.2],foreL:[-1,0,0],armR:[-.4,0,.2]}],[.75,{chest:[.7,-.3,0],armL:[-.8,0,-.4],foreL:[-.1,0,0]}],[1.15,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]]),parry:jn(.42,[.05],[[0,{chest:[0,0,0],armR:[-1,0,.2],foreR:[-1.4,0,0],armL:[-1,0,-.2],foreL:[-1.4,0,0]}],[.1,{chest:[-.1,0,0],armR:[-1.5,0,.5],foreR:[-1.1,0,.3],armL:[-1.5,0,-.5],foreL:[-1.1,0,-.3]}],[.42,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]]),throwIt:jn(.6,[.3],[[0,{chest:[0,0,0],armR:[-.5,0,-.3],foreR:[-1,0,0]}],[.2,{chest:[-.1,-.6,0],armR:[-2.4,0,-.7],foreR:[-1.7,0,0]}],[.34,{chest:[.2,.5,0],armR:[-1.5,0,.2],foreR:[-.1,0,0]}],[.6,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0]}]]),use:jn(1.1,[.9],[[0,{chest:[.1,0,0],armR:[-.8,0,.3],foreR:[-1.5,0,0],armL:[-.8,0,-.3],foreL:[-1.5,0,0]}],[.5,{chest:[.35,.1,0],head:[.4,0,0],armR:[-.9,0,.5],foreR:[-1.3,0,0],armL:[-.7,0,-.2],foreL:[-1.6,0,0]}],[1.1,{chest:[.1,0,0],armR:[-.5,0,.1],foreR:[-1,0,0],armL:[-.5,0,-.1],foreL:[-1,0,0]}]]),hit:jn(.4,[],[[0,{spine:[-.35,.25,0],chest:[-.4,.3,0],head:[.3,0,.2]}],[.4,{spine:[0,0,0],chest:[0,0,0],head:[0,0,0]}]]),clawR:jn(1,[.52],[[0,{chest:[.2,0,0],armR:[-.6,0,-.3],foreR:[-.9,0,0]}],[.36,{spine:[-.1,-.4,0],chest:[-.2,-.6,0],armR:[-2.3,0,-1],foreR:[-1.2,0,0],jaw:[.5,0,0],head:[-.3,.3,0]}],[.54,{spine:[.3,.4,0],chest:[.4,.6,0],armR:[-.9,0,.6],foreR:[-.1,0,0],jaw:[.2,0,0],head:[-.2,-.3,0]}],[1,{spine:[.1,0,0],chest:[.2,0,0],armR:[-.6,0,-.2],foreR:[-.8,0,0],head:[0,0,0]}]],{push:3}),lunge:jn(1.1,[.55],[[0,{chest:[.3,0,0],armR:[-.6,0,-.3],armL:[-.6,0,.3],foreR:[-1,0,0],foreL:[-1,0,0]}],[.38,{spine:[.3,0,0],chest:[-.4,0,0],armR:[.7,0,-.9],armL:[.7,0,.9],foreR:[-1.3,0,0],foreL:[-1.3,0,0],jaw:[.6,0,0],head:[-.4,0,0]}],[.58,{spine:[.5,0,0],chest:[.4,0,0],armR:[-1.6,0,.25],armL:[-1.6,0,-.25],foreR:[-.3,0,0],foreL:[-.3,0,0],head:[-.7,0,0]}],[1.1,{spine:[.2,0,0],chest:[.2,0,0],armR:[-.6,0,-.3],armL:[-.6,0,.3],foreR:[-.9,0,0],foreL:[-.9,0,0],head:[0,0,0],jaw:[.1,0,0]}]],{push:8.5}),sweep:jn(1.7,[.95],[[0,{chest:[.05,0,0],armR:[-.3,0,-.3],foreR:[-.5,0,0]}],[.7,{spine:[0,-.5,0],chest:[-.1,-.8,0],armR:[-1.5,0,-1.4],foreR:[-.9,0,0],head:[0,.9,0],jaw:[.4,0,0]}],[.98,{spine:[.2,.5,0],chest:[.2,.8,0],armR:[-1.3,0,.6],foreR:[-.1,0,0],head:[0,-.8,0]}],[1.2,{spine:[.2,.5,0],chest:[.2,.8,0],armR:[-.9,0,.6]}],[1.7,{spine:[0,0,0],chest:[.05,0,0],armR:[-.3,0,-.3],foreR:[-.5,0,0],head:[0,0,0]}]],{push:3.6}),slam:jn(2.1,[1.15],[[0,{chest:[.05,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.5,0,0],foreL:[-.5,0,0]}],[.85,{spine:[-.3,0,0],chest:[-.4,0,0],armR:[-2.9,0,-.3],armL:[-2.9,0,.3],foreR:[-.8,0,0],foreL:[-.8,0,0],head:[-.3,0,0],jaw:[.7,0,0]}],[1.17,{spine:[.7,0,0],chest:[.6,0,0],armR:[-.9,0,.1],armL:[-.9,0,-.1],foreR:[-.1,0,0],foreL:[-.1,0,0],head:[-.6,0,0]}],[1.55,{spine:[.7,0,0],chest:[.6,0,0],armR:[-.9,0,.1],armL:[-.9,0,-.1]}],[2.1,{spine:[0,0,0],chest:[.05,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.5,0,0],foreL:[-.5,0,0],head:[0,0,0],jaw:[0,0,0]}]]),roar:jn(2,[.5],[[0,{chest:[.1,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3]}],[.5,{spine:[-.2,0,0],chest:[-.45,0,0],armR:[.3,0,-1.1],armL:[.3,0,1.1],foreR:[-.9,0,0],foreL:[-.9,0,0],head:[-.4,0,0],jaw:[.8,0,0]}],[1.5,{spine:[-.2,0,0],chest:[-.4,.1,0],armR:[.3,0,-1.1],armL:[.3,0,1.1],head:[-.35,.1,0],jaw:[.7,0,0]}],[2,{spine:[0,0,0],chest:[.1,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.6,0,0],foreL:[-.6,0,0],head:[0,0,0],jaw:[0,0,0]}]])};ls.clawL=sd(ls.clawR);ls.sweepL=sd(ls.sweep);var ed=new Ut,Cm=new Ut,Pm=new Pe,F_=H(),U_=H(),O_=H(),B_=H(),k_=H(),z_=H(),td=54,dr=class{constructor(e,t=1){let n=nd(e);this.kind=e,this.scale=t,this.K=n,this.h=n.h*t,this.bones=rs(n.p);let i=n.B.map(s=>s.matrixWorld.clone().invert());this.root=new Tt,this.body=new Tt,this.root.add(this.body),this.root.scale.setScalar(t),this.mat=Zc(e==="warlord"?1.2:0),this.u=this.mat.userData.u,this.mesh=new Gs(n.g,this.mat),this.mesh.castShadow=!0,this.mesh.customDepthMaterial=Im,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.body.add(this.bones[0]),this.body.add(this.mesh),this.mesh.bind(new Vs(this.bones,i),new Pe),this.b=Object.fromEntries(Kc.map((s,o)=>[s,this.bones[o]])),this.cur=new Float32Array(td),this.tgt=new Float32Array(td),this.ph=Math.random()*6,this.hy=0,this.act=null,this.lean=0,this.fall=0,this.fallDir=1,this.t=Math.random()*10,this.aimW=0,this.style=e,this.drop=0}play(e,t={}){return this.act={tr:ls[e],n:e,t:0,sp:t.speed||1,hits:0},this.act}set(e,t,n=0,i=0){let s=ss[e]*3;this.tgt[s]=t,this.tgt[s+1]=n,this.tgt[s+2]=i}update(e,t){let n=this,i=n.K.p;n.t+=e;let s=t.speed||0,o=et((s/n.scale-1.4)/3.6),a=et(s/(.9*n.scale)),l=n.cr=ft(n.cr||0,t.crouch||0,9,e),c=t.aim?1:0;n.aimW=ft(n.aimW,c,14,e);let h=Pt(1.25,2.7,o)*n.scale,u=n.ph;n.ph+=s*e/h*Math.PI*2,n.step=Math.floor(n.ph/Math.PI)!==Math.floor(u/Math.PI)&&a>.3;let d=a*Pt(.42,.85,o)*(1-l*.25),f=Math.cos(t.rel||0),p=Math.sin(t.rel||0),g=Math.sin(n.ph),m=Math.cos(n.ph),x=a*Pt(.75,1.5,o),y=Math.sin(n.t*1.7)*.025;n.tgt.fill(0);let b=!["hero","mara","cole"].includes(n.style),M=n.style,w=M==="thrall"?.28:M==="ripper"?.42:M==="stalker"?.62:.04,S=(M==="ripper"?.35:M==="stalker"?.6:M==="thrall"?.15:.06)+o*.12+l*1.05;for(let[C,I,P,D]of[["L",1,g,m],["R",-1,-g,-m]]){let U=-P*d*f-S*(C==="L"?1.08:.92)-(l>.5&&a<.1?C==="L"?.35:-.15:0),z=x*Math.max(0,D*(f<-.3?-1:1))+S*1.75+(l>.5&&a<.1&&C==="R"?.35:0);n.set("thigh"+C,U,0,P*d*p*.8+I*(.07+(b?.06:.03)+l*.12)),n.set("shin"+C,z,0,0),n.set("foot"+C,et(-(U+z),-.7,.5)+Math.max(0,-P)*a*.3,0,0)}let v=g*a*Pt(.1,.24,o)*f;if(n.set("hips",o*.12,-v*.6,0),n.set("spine",w*.5+o*.12*f+l*.3+y,v*.8,0),n.set("chest",w*.5+o*.08+l*.2+y,v*.8,0),n.set("neck",-w*.4-l*.22,0,0),n.set("head",-w*.45-o*.15-l*.22,et(t.look||0,-.9,.9),M==="thrall"?Math.sin(n.t*.9)*.18:0),b){let C=t.alert?1:0;n.set("jaw",.12+C*.22+Math.sin(n.t*5)*.04);let I=M==="knight"||M==="warlord"?.4:.22;n.set("armL",g*d*.6-C*(M==="thrall"?1.1:.55)+Math.sin(n.t*1.3)*.06,0,I+(M==="ripper"?.3:0)),n.set("armR",-g*d*.6-C*(M==="thrall"?.9:.55)+Math.cos(n.t*1.1)*.06,0,-I-(M==="ripper"?.3:0)),n.set("foreL",-.35-C*.5-o*.3,0,0),n.set("foreR",-.35-C*.4-o*.3,0,0),n.set("handL",-.35,0,0),n.set("handR",-.35,0,0)}else{let C=Pt(.55,.95,o);n.set("armL",g*d*C+.08-l*.3,0,.2+o*.1),n.set("armR",-g*d*C+.08-l*.3,0,-.2-o*.1),n.set("foreL",-.3-o*1.05-l*.5,0,0),n.set("foreR",-.3-o*1.05-l*.5,0,0),n.set("handL",.75-o*.3,0,0),n.set("handR",.75-o*.3,0,0)}if(c){let C=t.pitch||0;n.set("spine",.06-C*.35+l*.15,-.18,0),n.set("chest",.05-C*.45+l*.1,-.32,0),n.set("neck",0,.2,0),n.set("head",.08-C*.15-l*.2,.28,-.12)}if(t.torch&&!c&&(n.set("armL",-.75,0,.1),n.set("foreL",-.75,0,0),n.set("handL",0,0,0)),t.cling&&(n.set("armL",-2.6,0,.9),n.set("armR",-1.7,0,-1.1),n.set("foreL",-.8,0,0),n.set("foreR",-1.1,0,0),n.set("thighL",-1.4,0,.9),n.set("thighR",-.8,0,-.9),n.set("shinL",1.7,0,0),n.set("shinR",1.4,0,0),n.set("neck",-.6,0,0),n.set("head",-.7,Math.sin(n.t)*.5,0)),t.air&&(n.set("armL",-1.5,0,.7),n.set("armR",-1.9,0,-.7),n.set("thighL",-1.2,0,.2),n.set("thighR",-.3,0,-.2),n.set("shinL",1.5,0,0),n.set("shinR",1,0,0),n.set("jaw",.7,0,0)),t.down&&(n.set("thighL",-1.5,0,.2),n.set("shinL",1.6,0,0),n.set("thighR",-.1,0,-.2),n.set("shinR",1.7,0,0),n.set("spine",.5,0,0),n.set("chest",.4,0,0),n.set("head",.5,0,0)),t.roll>0){n.set("spine",.8),n.set("chest",.7),n.set("head",.7);for(let[C,I]of[["L",1],["R",-1]])n.set("thigh"+C,-2,0,I*.1),n.set("shin"+C,2.1),n.set("arm"+C,-1.2,0,0),n.set("fore"+C,-1.6)}if(t.stag){let C=Math.sin(n.t*6)*.1;n.set("spine",.45,C,C),n.set("chest",.35,C,0),n.set("head",.5,0,C*2),n.set("armL",.15,0,.25),n.set("armR",.15,0,-.25)}if(n.act){let C=n.act;C.t+=e*C.sp;let I=C.tr;for(let P in I.map||(I.map=H_(I))){let D=I.map[P],U=D[0],z=D[0];for(let K of D){if(K[0]<=C.t)U=K;else{z=K;break}z=K}let k=z[0]>U[0]?Wt(U[0],z[0],C.t):1;n.set(P,Pt(U[1][0],z[1][0],k),Pt(U[1][1]||0,z[1][1]||0,k),Pt(U[1][2]||0,z[1][2]||0,k))}C.t>=I.dur&&(n.act=null)}let _=1-Math.exp(-(n.act?28:t.roll?22:13)*e);for(let C=0;C<td;C++)n.cur[C]+=(n.tgt[C]-n.cur[C])*_;for(let C=0;C<18;C++)n.bones[C].rotation.set(n.cur[C*3],n.cur[C*3+1],n.cur[C*3+2]);let T=C=>{let I=n.cur[ss["thigh"+C]*3],P=n.cur[ss["shin"+C]*3];return i.ul*Math.cos(I)+i.ll*Math.cos(I+P)},E=Math.max(T("L"),T("R"));if(n.bones[0].position.y=E+.1+(t.cling||t.air?.2:0),n.fall=ft(n.fall,t.dead?1:0,t.dead?5:8,e),n.body.rotation.x=-n.fall*1.5*n.fallDir+(t.rollA||0)+(t.air?.5:0)+(t.cling?-.2:0),n.body.position.y=n.fall*.12+(t.rollA?.1+.28*Math.sin((t.roll||0)*Math.PI):0),t.rollA){let C=t.rollA,I=.5;n.body.position.y+=I-I*Math.cos(C),n.body.position.z=-I*Math.sin(C)}else n.body.position.z=ft(n.body.position.z,0,12,e)}ik(e,t,n,i=1){let s=this.b["arm"+e],o=this.b["fore"+e],a=this.b["hand"+e],l=this.K.p,c=this.scale,h=l.ua*c,u=(l.fa+.06)*c,d=F_.setFromMatrixPosition(s.matrixWorld),f=U_.copy(t).sub(d),p=et(f.length(),.12,h+u-.005);f.normalize();let g=et((h*h+p*p-u*u)/(2*h*p),-1,1),m=Math.sqrt(1-g*g),x=O_.copy(n).addScaledVector(f,-n.dot(f)).normalize(),y=B_.copy(d).addScaledVector(f,g*h).addScaledVector(x,m*h),b=(w,S,v)=>{let _=k_.copy(S).sub(v).normalize(),T=z_.copy(x).negate();T.addScaledVector(_,-T.dot(_)).normalize();let E=H().crossVectors(_,T);Pm.makeBasis(E,_,T),ed.setFromRotationMatrix(Pm),w.parent.getWorldQuaternion(Cm),w.quaternion.slerp(Cm.invert().multiply(ed),i),w.updateMatrixWorld(!0)},M=H().copy(d).addScaledVector(f,p);b(s,d,y),b(o,y,M),a.quaternion.slerp(ed.identity(),i),a.updateMatrixWorld(!0)}world(e,t=H()){return t.setFromMatrixPosition(this.b[e].matrixWorld)}dispose(){this.mat.dispose(),this.mesh.skeleton.dispose()}};function H_(r){let e={};for(let[t,n]of r.keys)for(let i in n)(e[i]||=[]).push([t,n[i]]);return e}function rd(r,e,t=1){let n=new dr(r,t);e(n),n.root.updateMatrixWorld(!0);let i=n.K.g,s=i.attributes.position,o=new Float32Array(s.count*3),a=H();for(let h=0;h<s.count;h++)a.fromBufferAttribute(s,h),n.mesh.applyBoneTransform(h,a),a.applyMatrix4(n.mesh.matrixWorld),o.set([a.x,a.y,a.z],h*3);let l=new at;l.setAttribute("position",new Ze(o,3)),l.setAttribute("color",i.attributes.color);let c=i.attributes.aMat.clone();for(let h=0;h<c.count;h++)c.setW(h,0);return l.setAttribute("aMat",c),l.setIndex(i.index),l.computeVertexNormals(),n.dispose(),l}var le=Math.PI,Jc=class{constructor(e){this.g=e,this.scene=e.scene,this.cols=[],this.hash=new Map,this.B=new qc(e.scene),this.R=bi(1897),this.fx=[],this.loot=[],this.grass=[],this.climbs=[],this.sacs=[],this.roofs=[],this.bodies=[],this.dyn=[],this.notes=[]}col(e,t,n,i,s=4,o={}){let a={x:e,z:t,hw:n/2,hd:i/2,y0:o.y0||0,y1:s,rot:o.rot||0,cs:Math.cos(o.rot||0),sn:Math.sin(o.rot||0),on:!0,thin:!!o.thin,o};return this.cols.push(a),this.reg(a),a}reg(e){let t=Math.abs(e.hw*e.cs)+Math.abs(e.hd*e.sn)+1,n=Math.abs(e.hw*e.sn)+Math.abs(e.hd*e.cs)+1;for(let i=Math.floor((e.x-t)/8);i<=Math.floor((e.x+t)/8);i++)for(let s=Math.floor((e.z-n)/8);s<=Math.floor((e.z+n)/8);s++){let o=i*1e3+s,a=this.hash.get(o);a||this.hash.set(o,a=[]),a.push(e)}}near(e,t){return this.hash.get(Math.floor(e/8)*1e3+Math.floor(t/8))||[]}loc(e,t,n){let i=t-e.x,s=n-e.z;return[i*e.cs-s*e.sn,i*e.sn+s*e.cs]}resolve(e,t,n=.45,i=1.7){let s=null;for(let o=0;o<2;o++)for(let a of this.near(e.x,e.z)){if(!a.on||e.y+n>=a.y1||e.y+i<=a.y0)continue;let[l,c]=this.loc(a,e.x,e.z),h=et(l,-a.hw,a.hw),u=et(c,-a.hd,a.hd),d=l-h,f=c-u,p=Math.hypot(d,f);if(p>=t)continue;if(p<1e-5){let y=a.hw-Math.abs(l),b=a.hd-Math.abs(c);y<b?(d=Math.sign(l)||1,f=0,p=-y):(f=Math.sign(c)||1,d=0,p=-b)}else d/=p,f/=p;let g=t-p,m=d*g,x=f*g;e.x+=m*a.cs+x*a.sn,e.z+=-m*a.sn+x*a.cs,s=a}return s}floor(e,t,n,i=.2){let s=e<-61.5&&Math.abs(t)>9?-12:0;for(let o of this.near(e,t)){if(!o.on||o.y1>n+.5||o.y1<=s)continue;let[a,l]=this.loc(o,e,t);Math.abs(a)<o.hw+i&&Math.abs(l)<o.hd+i&&(s=o.y1)}return s}ray(e,t,n=!1){let i=1,s=t.x-e.x,o=t.y-e.y,a=t.z-e.z,l=Math.hypot(s,a),c=Math.max(1,Math.ceil(l/6)),h=new Set;this.rayHit=null;for(let u=0;u<=c;u++)for(let d of this.near(e.x+s*u/c,e.z+a*u/c)){if(!d.on||h.has(d)||d.thin&&!n)continue;h.add(d);let[f,p]=this.loc(d,e.x,e.z),g=s*d.cs-a*d.sn,m=s*d.sn+a*d.cs,x=0,y=i,b=(M,w,S,v)=>{if(Math.abs(w)<1e-9)return M>=S&&M<=v;let _=(S-M)/w,T=(v-M)/w;return _>T&&([_,T]=[T,_]),x=Math.max(x,_),y=Math.min(y,T),x<=y};b(f,g,-d.hw,d.hw)&&b(p,m,-d.hd,d.hd)&&b(e.y,o,d.y0,d.y1)&&x<i&&x>0&&(i=x,this.rayHit=d)}return i}fire(e,t,n,i=1,s={}){let o=H(e,t,n);return this.fx.push({p:o,kind:"fire",s:i}),i>.5&&this.fx.push({p:o,kind:"ember",s:i}),s.smoke!==0&&i>.8&&this.fx.push({p:H(e,t+i,n),kind:"smoke",s:i*(s.smoke||1)}),this.g.light(H(e,t+.8*i+.3,n),16742954,26*i*i+10,9+6*i,.35)}flare(e,t,n=.06){let i=H(e,n,t);this.fx.push({p:i,kind:"red",s:.42});let s=new Re(new vn(.034,8,6),new Ct({color:new re(1.05,.12,.05)}));return s.position.copy(i),this.scene.add(s),this.g.light(H(e,n+.34,t),16722454,2.3,5.4,.36)}lamp(e,t,n,i=1){let s=this.B;s.geo("metal",new yt(.06,.11,6.4,8),e,3.2,t,{c:3816768}),s.box("metal",e,0,t,.32,.5,.32,3356218);let o=Math.sin(n),a=Math.cos(n);s.box("metal",e+o*.7,6.3,t+a*.7,.07,.07,1.5,3816768,n),s.box("metal",e+o*1.5,6.2,t+a*1.5,.28,.13,.6,2763822,n),this.col(e,t,.3,.3,6),i&&(s.box("lit",e+o*1.5,6.17,t+a*1.5,.2,.04,.45,new re(6,3.6,1.7),n),this.g.light(H(e+o*1.5,5.7,t+a*1.5),16756832,40*i,17,i<1?.7:.04))}building(e,t,n,i,s,o={}){let a=this.B,l=this.R,c=o.st||l.pick(["stone","brick","plaster","stone"]),h=new re(16777215).multiplyScalar(l.range(.62,.95)),u=(e+n)/2,d=(t+i)/2,f=n-e,p=i-t;a.box(c,u,0,d,f,s,p,h),this.col(u,d,f,p,s);let g=h.clone().multiplyScalar(.85),m=3.7,x=Math.max(1,Math.floor((s-.6)/m));if(a.box("stone",u,s-.35,d,f+.7,.35,p+.7,g),a.box("stone",u,s,d,f+.2,.7,p+.2,g),a.box("stone",u,4.1,d,f+.36,.3,p+.36,g),o.pitch!==0&&l()<.55)for(let y=0;y<2;y++){let b=l.range(e+1,n-1),M=l.range(t+1,i-1);a.box("brick",b,s,M,1,2.4,.8,g)}for(let[y,b]of[["n",f],["s",f],["w",p],["e",p]]){if(o.faces&&!o.faces.includes(y))continue;let M=y==="n"||y==="s",w={n:le,s:0,w:-le/2,e:le/2}[y],S=Math.sin(w),v=Math.cos(w),_=Math.max(1,Math.round(b/3.1)),T=b/_,E=(I,P,D,U)=>{let z=M?e+I:u+S*(f/2+D),k=M?d+v*(p/2+D):t+I;U(z,P,k)},C=(I,P,D,U,z,k,K,X)=>E(P,D,U,(Z,oe,he)=>a.box(I,Z,oe,he,z,k,K,X,w));for(let I of[.25,b-.25])C("stone",I,0,.1,.6,s,.3,g);for(let I=0;I<_;I++)for(let P=0;P<x;P++){let D=(I+.5)*T,U=P*m+(P?1:.5),z=P?1.15:Math.min(2,T-.9),k=P?2:2.7,K=l();if(!P&&K<.3){C("wood",D,.05,.04,1.2,2.5,.1,3945520),C("stone",D,0,.2,1.8,.16,.6,g),C("stone",D,2.6,.12,1.7,.3,.35,g);continue}let X=K>.86;if(!X&&K>.815&&P?C("lit",D,U,.02,z,k,.04,new re(1.5,.72,.22).multiplyScalar(l.range(.4,1))):C("glass",D,U,.02,z,k,.04,16777215),C("stone",D,U-.16,.14,z+.4,.16,.34,g),C("stone",D,U+k,.1,z+.4,.26,.26,g),C("stone",D-z/2-.08,U,.07,.16,k,.18,g),C("stone",D+z/2+.08,U,.07,.16,k,.18,g),C("dark",D,U,.05,.06,k,.06,1382170),C("dark",D,U+k*.55,.05,z,.06,.06,1382170),X)for(let oe=0;oe<3;oe++)E(D,U+.3+oe*k*.3,.12,(he,Ne,q)=>a.box("wood",he,Ne,q,z+.3,.24,.05,9075304,w,0,l.range(-.2,.2)));!P&&!X&&l()<.4&&E(D,U+k+.25,.75,(oe,he,Ne)=>a.box("sheet",oe,he,Ne,z+.5,.04,1.5,l.pick([3873303,2240566,2961192]),w,.32))}}o.fire&&this.fire(o.fire[0],o.fire[1],o.fire[2],o.fire[3]||2.2)}car(e,t,n,i=3883336,s={}){let o=this.B,a=new Wn;a.moveTo(-2.15,.38),a.lineTo(-2.2,.82),a.quadraticCurveTo(-2.1,.98,-1.5,1),a.lineTo(-.95,1.44),a.quadraticCurveTo(-.2,1.52,.55,1.42),a.lineTo(1.15,.98),a.quadraticCurveTo(2,.92,2.15,.72),a.lineTo(2.18,.38),a.lineTo(1.75,.34),a.absarc(1.35,.34,.38,0,le,!1),a.lineTo(-.95,.34),a.absarc(-1.35,.34,.38,0,le,!1),a.lineTo(-2.15,.38);let l=this.carG||=(()=>{let f=new ti(a,{depth:1.5,bevelEnabled:!0,bevelThickness:.13,bevelSize:.06,bevelSegments:3,curveSegments:8});f.translate(0,0,-.75),f.rotateY(-le/2);let p=f.attributes.position;for(let m=0;m<p.count;m++)p.getY(m)>1&&p.setX(m,p.getX(m)*(1-(p.getY(m)-1)*.42));let g=f.attributes.uv;for(let m=0;m<g.count;m++)g.setXY(m,g.getX(m)*.3,g.getY(m)*.3);return f.computeVertexNormals(),f})(),c=s.flip?1.42:0,h=new Pe().makeRotationFromEuler(new ln(0,n,s.flip?le:0,"YXZ")).setPosition(e,c,t),u=(f,p,g,m,x,y,b=0,M=0,w=0)=>{let S=p.clone().applyMatrix4(new Pe().makeRotationFromEuler(new ln(b,w,M)).setPosition(g,m,x)).applyMatrix4(h);S.boundingBox=null,o.add(f,S,new re(y))};u("paint",l,0,0,0,i);let d=(f,p,g)=>new $e(f,p,g);for(let f of[1,-1]){u("glass",d(.03,.34,.85),f*.77,1.2,.1,16777215,0,f*.36),u("glass",d(.03,.33,.72),f*.77,1.2,-.76,16777215,0,f*.36);for(let p of[1.35,-1.35])u("dark",new yt(.34,.34,.24,16),f*.8,.34,p,855310,0,le/2),u("metal",new yt(.19,.19,.26,10),f*.8,.34,p,7829367,0,le/2);u("lit",d(.34,.13,.04),f*.58,.72,2.19,new re(.08,.08,.08)),u("dark",d(.34,.12,.04),f*.58,.8,-2.24,5900294)}u("glass",d(1.32,.62,.03),0,1.19,.88,16777215,-.93),u("glass",d(1.28,.6,.03),0,1.2,-1.24,16777215,.98),u("dark",d(1.6,.16,.06),0,.48,2.2,1118740),this.col(e,t,1.8,4.4,s.flip?1.35:1,{rot:n}),s.flip||this.col(e,t,1.4,1.9,1.45,{rot:n}),s.fire&&this.fire(e,1,t,1.3)}truck(e,t,n,i=4869436){let s=this.B,o=new Pe().makeRotationY(n).setPosition(e,0,t),a=(h,u,d,f,p,g,m=0,x=0)=>{let y=u.clone().applyMatrix4(new Pe().makeRotationFromEuler(new ln(m,0,x)).setPosition(d,f,p)).applyMatrix4(o);s.add(h,y,new re(g))},l=(h,u,d)=>new $e(h,u,d);a("metal",((h,u)=>{let d=new Wn(h.map(g=>new ee(...g))),f=new ti(d,{depth:u-.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1});f.translate(0,0,-u/2+.05),f.rotateY(-le/2);let p=f.attributes.uv;for(let g=0;g<p.count;g++)p.setXY(g,p.getX(g)*.3,p.getY(g)*.3);return f})([[-3,.8],[-3,2.5],[-2.6,2.75],[.6,2.75],[1.3,1.95],[2.9,1.75],[3.1,1.3],[3.05,.8]],2.3),0,0,0,i),a("dark",l(2,.35,5.6),0,.62,0,1381908),a("metal",l(1.1,.5,1.1),0,3,-1,i),a("metal",new yt(.04,.05,1.5,8),0,3.1,.2,2236962,le/2),a("glass",l(1.9,.55,.04),0,2.36,.98,16777215,-.86),a("dark",l(1.3,.5,.1),0,1.35,3.1,1052688),a("dark",l(2.4,.25,.2),0,.85,3.15,1710616);for(let h of[1,-1]){a("glass",l(.03,.45,.8),h*1.17,2.2,.1,16777215);for(let u of[2.1,-.7,-2])a("dark",new yt(.56,.56,.36,18),h*1.05,.56,u,789516,0,le/2),a("metal",new yt(.26,.26,.4,8),h*1.05,.56,u,i,0,le/2);a("metal",l(.04,.6,1.1),h*1.18,1.6,-1.6,3948338),a("lit",l(.22,.18,.05),h*.85,1.45,3.12,new re(.1,.1,.1))}this.col(e,t,2.5,6.3,2.7,{rot:n})}barrier(e,t,n,i=1){let s=this.barS||=(()=>{let o=new Wn([[-.32,0],[.32,0],[.32,.16],[.14,.42],[.1,.95],[-.1,.95],[-.14,.42],[-.32,.16]].map(c=>new ee(...c))),a=new ti(o,{depth:2.2,bevelEnabled:!1});a.translate(0,0,-1.1),a.rotateY(le/2);let l=a.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*.3,l.getY(c)*.3);return a})();this.B.geo("concrete",s,e,0,t,{ry:n,c:i?12724762:14211284}),this.col(e,t,2.2,.5,.95,{rot:n})}crate(e,t,n=.9,i=0,s=0,o=11049088){let a=this.B;a.box("wood",e,s,t,n,n,n,o,i);for(let l of[0,n-.1])a.box("wood",e,s+l,t,n+.06,.1,n+.06,7234388,i);this.col(e,t,n,n,s+n,{rot:i,y0:s})}barrel(e,t,n=7027242,i){this.B.geo("metal",new yt(.3,.3,.9,14),e,.45,t,{c:n});for(let s of[.02,.3,.6,.88])this.B.geo("metal",new mn(.3,.018,5,16),e,s,t,{rx:le/2,c:4473924});this.col(e,t,.55,.55,.9),i&&this.fire(e,.8,t,.62,{smoke:0})}rubble(e,t,n,i,s="concrete"){let o=this.R;for(let a=0;a<i;a++){let l=o()*7,c=Math.sqrt(o())*n,h=o.range(.08,.42)*(1.2-c/n*.6);this.B.box(s,e+Math.cos(l)*c,-h*.2,t+Math.sin(l)*c,h*o.range(.8,2),h,h*o.range(.8,1.6),new re(16777215).multiplyScalar(o.range(.4,.9)),o()*7,o.range(-.4,.4),o.range(-.4,.4))}}tree(e,t,n=7){let i=this.R,s=this.B,o=(a,l,c,h,u)=>{let d=a.clone().addScaledVector(l,c),f=new yt(h*.62,h,c,u>2?7:4),p=new Ut().setFromUnitVectors(H(0,1,0),l);if(f.applyMatrix4(new Pe().compose(a.clone().lerp(d,.5),p,H(1,1,1))),s.add("wood",f,new re(4866104)),u)for(let g=0;g<(u>2?3:2);g++)o(d,l.clone().add(H(i.range(-.75,.75),i.range(-.1,.5),i.range(-.75,.75))).normalize(),c*i.range(.6,.8),h*.6,u-1)};o(H(e,-.1,t),H(i.range(-.1,.1),1,i.range(-.1,.1)).normalize(),n*.34,n*.032,4),this.col(e,t,.45,.45,5)}fenceTex(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.strokeStyle="#b5babd",t.lineWidth=5;for(let i=-1;i<3;i++)t.beginPath(),t.moveTo(i*64,0),t.lineTo(i*64+128,128),t.moveTo(i*64+128,0),t.lineTo(i*64,128),t.stroke();let n=new Xi(e);return n.wrapS=n.wrapT=1e3,n.anisotropy=8,n}fenceMesh(e,t=3.2){this.fMat||=new dt({map:this.fenceTex(),alphaTest:.32,side:2,roughness:.4,metalness:.8,color:10134182}),this.pMat||=new dt({color:7304826,roughness:.4,metalness:.85});let n=new Tt,i=new cn(e,t),s=i.attributes.uv;for(let l=0;l<4;l++)s.setXY(l,s.getX(l)*e/.32,s.getY(l)*t/.32);let o=new Re(i,this.fMat);o.position.y=t/2,o.castShadow=!0,n.add(o);let a=Math.max(1,Math.round(e/3));for(let l=0;l<=a;l++){let c=new Re(new yt(.045,.045,t+.1,8),this.pMat);c.position.set(-e/2+e*l/a,t/2,0),c.castShadow=!0;let h=new Re(new yt(.03,.03,.7,6),this.pMat);h.position.set(-e/2+e*l/a,t+.28,.2),h.rotation.x=.65,n.add(c,h)}for(let l of[.1,t]){let c=new Re(new yt(.03,.03,e,6),this.pMat);c.rotation.z=le/2,c.position.y=l,n.add(c)}return n.add(this.wire(e,t+.45,.22)),is(n)}wire(e,t,n){let i=[],s=e*9|0;for(let a=0;a<=s;a++){let l=a*.9;i.push(H(-e/2+e*a/s,t+Math.sin(l)*n,.25+Math.cos(l)*n))}return new Re(new ni(new Vn(i),s*2,.011,3),this.pMat||=new dt({color:7304826,roughness:.4,metalness:.85}))}sign(e,t,n,i,s,o,a,l="#1d3a2c",c="#d8d8c8",h=0){let u=document.createElement("canvas");u.width=512,u.height=Math.round(512*o/s);let d=u.getContext("2d");d.fillStyle=l,d.fillRect(0,0,512,u.height),d.strokeStyle=c,d.lineWidth=6,d.strokeRect(8,8,496,u.height-16),d.fillStyle=c;let f=e.split(`
`);d.textAlign="center",d.textBaseline="middle";let p=Math.min(u.height/f.length*.62,900/Math.max(...f.map(x=>x.length)));d.font=`700 ${p}px "Bahnschrift Condensed","Arial Narrow",Impact,sans-serif`,f.forEach((x,y)=>d.fillText(x,256,u.height*(y+.5)/f.length));for(let x=0;x<500;x++)d.fillStyle=`rgba(20,14,10,${Math.random()*.3})`,d.fillRect(Math.random()*512,Math.random()*u.height,Math.random()*14,Math.random()*22);let g=new Xi(u);g.colorSpace="srgb",g.anisotropy=8;let m=new Re(new cn(s,o),h?new Ct({map:g,side:2,color:new re(h,h,h)}):new dt({map:g,roughness:.5,side:2}));return m.position.set(t,n,i),m.rotation.y=a,this.scene.add(m),m}ground(e,t,n,i,s,o={}){let a=i-t,l=s-n,c=new cn(a,l,1,1).rotateX(-le/2),h=_m(e,o),u=c.attributes.uv,d=c.attributes.position;c.translate((t+i)/2,o.y||0,(n+s)/2);for(let p=0;p<4;p++)u.setXY(p,d.getX(p)/h.userData.m,-d.getZ(p)/h.userData.m);let f=new Re(c,h);f.receiveShadow=!0,f.layers.set(1),this.scene.add(f)}addLoot(e,t,n,i="crate",s=0,o=0){let a=new Tt;a.position.set(e,o,t),a.rotation.y=s;let l=(d,f,p,g,m,x,y,b)=>{let M=new Re(new $e(f,p,g),(this.lm||={})[d+b]||=new dt({map:Jt[d]?.map,normalMap:Jt[d]?.normalMap,color:b,roughness:.7,metalness:d==="metal"?.5:0}));return M.position.set(m,x,y),M.castShadow=M.receiveShadow=!0,a.add(M),M},c,h={crate:[.8,.5,.5],locker:[.6,1.7,.45],ammo:[.7,.36,.4],bag:[.6,.4,.4],shelf:[.7,.5,.4]}[i];if(i==="locker")l("metal",.6,1.7,.4,0,.85,0,6978160),c=l("metal",.56,1.6,.04,0,.85,.22,8162432);else{let d={crate:11575428,ammo:6054470,bag:5918776,shelf:12630184}[i],f=i==="crate"||i==="shelf"?"wood":"metal";l(f,h[0],h[1]*.78,h[2],0,h[1]*.39,0,d),c=l(f,h[0]+.04,h[1]*.24,h[2]+.04,0,h[1]*.88,0,d)}this.scene.add(a);let u={x:e,y:o,z:t,g:a,lid:c,type:i,zone:n,open:!1,ry:s};return i!=="shelf"&&this.col(e,t,h[0],h[2],o+h[1],{rot:s,y0:o}),this.loot.push(u),u}ladder(e,t,n,i,s,o,a){let l=this.B,c=Math.cos(n)*.24,h=-Math.sin(n)*.24;for(let u of[1,-1])l.box("metal",e+c*u,i,t+h*u,.05,s-i+.9,.05,9075258,n);for(let u=i+.3;u<s;u+=.32)l.box("metal",e,u,t,.5,.035,.035,9075258,n);this.climbs.push({x:e,z:t,y0:i,y1:s,tx:o,tz:a,ry:n})}build(e={}){let t=this.B,n=this.R,i=this.g;this.models=e,this.ground("asphalt",-62,-7,60,7,{line:2}),this.ground("asphalt",-7,7,7,62,{line:1}),this.ground("asphalt",-7,-70,7,-7,{line:1}),this.ground("flag",-10,-70,-7,-7),this.ground("flag",7,-70,10,-7),this.ground("flag",-10,7,-7,42),this.ground("flag",7,7,10,42),this.ground("flag",-62,7,-10,10),this.ground("flag",10,7,60,10),this.ground("flag",-62,-10,-10,-7),this.ground("flag",10,-10,60,-7),this.ground("cobble",-62,-100,-10,-10),this.ground("ground",10,-100,62,-10,{wet:.8}),this.ground("flag",-10,-90,10,-70),this.ground("concrete",10,10,62,42),this.ground("ground",-62,10,-10,42,{wet:.9}),this.ground("ground",-110,42,-7,150,{wet:.85}),this.ground("ground",7,42,110,150,{wet:.85}),this.ground("ground",-7,62,7,150,{wet:.7}),this.ground("concrete",60,-8,134,8,{wet:1}),this.ground("flag",-16,-152,16,-90,{wet:.5}),this.ground("asphalt",-182,-8,-62,8,{line:2}),this.building(-20,-70,-10,-46,17,{faces:"es",fire:[-10.4,9.4,-61,2.4]}),this.building(-20,-40,-10,-10,15,{faces:"esn"}),this.building(-20,10,-10,22,13,{faces:"nes",st:"brick"}),this.building(-20,29,-10,42,16,{faces:"nes"}),this.building(10,-70,20,-51,19,{faces:"ws"}),this.building(10,-44,20,-10,14,{faces:"wsn",st:"brick"}),this.building(10,29,24,42,14,{faces:"wse"}),t.box("stone",-15,5,-43,10,6,6,12631216),t.geo("stone",new mn(2.7,.35,6,16,le),-10,2.4,-43,{ry:le/2}),t.geo("stone",new mn(2.7,.35,6,16,le),-20,2.4,-43,{ry:le/2}),this.col(-15,-43,10,6,11,{y0:5}),this.building(-60,-62,-48,-10,14,{faces:"e",st:"plaster"}),this.building(-48,-74,-20,-62,16,{faces:"s",st:"stone",fire:[-34,8,-61.6,1.8]}),this.building(-48,-22,-20,-10,12,{faces:"ns",st:"plaster"}),this.building(20,-74,60,-62,13,{faces:"s",st:"brick"}),this.building(50,-62,62,-10,15,{faces:"ws"}),this.building(20,-18,35,-10,9,{faces:"ns",st:"plaster"}),this.building(41,-18,50,-10,12,{faces:"nsw"}),this.building(56,10,74,44,13,{faces:"wn"}),this.building(60,-34,76,-8.4,17,{faces:"ws",st:"stone"}),this.building(60,8.4,76,11,17,{faces:"w",st:"stone"}),this.building(-46,-98,-30,-74,14,{faces:"es"}),this.building(30,-98,46,-74,15,{faces:"ws",fire:[30,13,-84,2.6]}),t.box("stone",-25,0,-91,12,5,1,10131084),this.col(-25,-91,12,1,5),t.box("stone",25,0,-91,12,5,1,10131084),this.col(25,-91,12,1,5),this.building(-46,-76,-20,-74,12,{faces:"s"}),this.building(20,-76,46,-74,12,{faces:"s"}),t.box("stone",-61.6,-.2,-40,1,1.4,64,10065290),this.col(-61.6,-40,1,64,1.2),this.col(-61.8,28,1,38,6),this.col(-109,96,1,110,6),this.col(109,96,1,110,6),this.col(0,149,220,1,6),this.col(-86,42,50,1,6),this.col(88,44,40,1,6);for(let[l,c,h,u]of[[-8.4,50,0,1],[8.4,36,0,.8],[-8.4,20,0,1],[8.4,-20,0,1],[-8.4,-34,0,.7],[8.4,-58,0,0],[-30,8.4,0,1],[30,-8.4,0,.8],[48,8.4,0,1],[-52,-8.4,0,0]])this.lamp(l,c,Math.abs(c)<9?c>0?le:0:l>0?-le/2:le/2,u);let s=[3094077,5988192,4136218,2304042,6974050,2636350];for(let[l,c,h,u]of[[-5.4,38,.05,{}],[5.3,24,le+.08,{}],[-5.2,14,.12,{}],[4.2,-16,2.6,{fire:1}],[-5.3,-24,-.04,{}],[5.4,-34,le,{}],[-3.6,-50,.9,{flip:1}],[5.2,-55,le-.2,{}],[-24,-4.8,1.5,{}],[-40,4.6,1.62,{}],[22,4.9,1.5,{}],[36,-3.6,1.1,{flip:1,fire:1}],[50,4,1.7,{}],[35,30,.4,{}],[-28,-50,.3,{}]])this.car(l,c,h,n.pick(s),u);for(let[l,c,h,u]of[[-3.2,-8.5,.1,1],[-.6,-8.8,-.05,0],[3.4,9,.2,1],[-14,-2,1.5,1],[-14.4,1.6,1.7,0],[14,-4.6,1.4,1],[14.2,2,1.6,1],[-5.4,58,0,1],[5.5,58.4,.1,0],[-9,-73,.3,1],[6,-72,-.2,0],[-54,5.6,1.6,1],[-54,-5.4,1.5,0]])this.barrier(l,c,h,u);for(let[l,c]of[[1.2,30],[-2,-5],[3.5,-42],[-46,1],[16,0],[-4,-80],[44,-2],[-32,-41],[2.4,56]])this.flare(l,c);for(let[l,c,h,u]of[[4,-62,4,46],[-7,-52,4,40],[-12,-77,5,50],[14,-80,6,60],[40,2,3,24],[-9,4,3,24],[-26,-57,4,34],[26,-22,3,24]])this.rubble(l,c,h,u,n.pick(["stone","concrete","brick"]));this.barrel(-9,-4,5913130,1),this.barrel(8.9,12,3820090,1),this.barrel(12,-47.5,5913130,1),this.sign(`CONTAINMENT ZONE
NO RETURN`,-9.6,3.4,9.2,3.4,1.2,le*.75,"#7a1410","#e8d8c8"),this.sign("CATHEDRAL",9.4,3.2,-8.8,2.2,.7,-le*.75+le,"#1d3a2c"),this.truck(-34,20,.5),this.truck(-54,30,2.8,5264450);for(let[l,c,h]of[[-28,34,0],[-45,34,.1]]){let u=new Wn([[-2.6,0],[2.6,0],[2.4,1.7],[0,2.9],[-2.4,1.7]].map(p=>new ee(...p))),d=new ti(u,{depth:6,bevelEnabled:!1});d.translate(0,0,-3);let f=d.attributes.uv;for(let p=0;p<f.count;p++)f.setXY(p,f.getX(p)*.25,f.getY(p)*.25);this.B.geo("sheet",d,l,0,c,{ry:h,c:4869690}),this.col(l,c,5,6,2.6,{rot:h})}for(let[l,c,h]of[[-40,26,1],[-39,27,.8],[-24,27,1],[-48,14,.9],[-22,40,.9]])this.crate(l,c,h,n()*3);this.barrel(-36,28,4869690,1);for(let[l,c,h]of[[-24,11.4,0],[-27,11.5,.1],[-54,11.4,0],[-57,11.6,.1],[-30,41,0],[-34,41.2,.1],[-50,41,0],[-54,41,.1]])this.barrier(l,c,h,n()<.4);let o=(l,c,h,u,d=4.2,f=0)=>{t.box("plaster",l,f,c,h,d-f,u,10463386),this.col(l,c,h,u,d,{y0:f})};o(10.15,13,.3,6),o(10.15,24.2,.3,4),o(10.15,19.1,.3,6.2,4.2,2.7),o(17,10.15,14,.3),o(17,26,14,.3),o(23.85,14,.3,8),o(23.85,24.2,.3,4),o(23.85,20.1,.3,4.2,4.2,2.5),t.box("concrete",17,4.2,18,14.6,.5,16.6,9079430),this.col(17,18,14.6,16.6,4.7,{y0:4.2}),t.box("sheet",9.4,2.75,19,1.8,.06,7,2381900,0,0,.2),this.sign("PHARMACY",9.92,3.6,19,5,.8,-le/2,"#0f3a32","#cfe8d8",.8);for(let l of[13,16.4,22.2]){t.box("metal",16.5,0,l,7.4,.1,.55,8027256);for(let h=0;h<4;h++){t.box("metal",16.5,.1+h*.55,l,7.4,.04,.5,9079944);for(let u=0;u<15;u++)n()<.55&&t.box("dark",13.1+u*.48,.14+h*.55,l+n.range(-.1,.1),n.range(.14,.32),n.range(.14,.34),.2,n.pick([11022886,12104868,2775668,9075258,3828308]),n.range(-.3,.3))}for(let h of[-1,1])t.box("metal",16.5+h*7.4/2,0,l,.06,2.2,.5,6974568);this.col(16.5,l,7.4,.55,2.2)}t.box("lit",16,4.05,18.5,2,.06,.2,new re(3,3.2,2.6)),this.g.light(H(16,3.6,18.5),14674120,16,11,.25),this.roofs.push([10,10,24,26]),t.box("metal",38,4.3,26,12,.5,8,11577496);for(let[l,c]of[[33,23],[43,23],[33,29],[43,29]])t.box("metal",l,0,c,.35,4.3,.35,9079430),this.col(l,c,.4,.4,4.3);for(let l of[36,40])t.box("paint",l,0,26,.8,1.7,.5,8003094),t.box("glass",l,1.1,26.27,.5,.35,.03),this.col(l,26,.8,.5,1.7);this.sign("FUEL",38,4.55,21.95,3,.5,le,"#7a1410","#fff",.7),this.building(26,34,50,44,5,{faces:"n",st:"concrete"});for(let l=0;l<5;l++)this.barrel(51+l%2*.7,14+l*.8,7027242);this.fire(47,.1,19,.9),this.car(28,17,2.4,5988192),t.box("metal",-34,4.4,-59.6,26,.2,4.4,6965818),this.col(-34,-59.6,26,4.4,4.6,{y0:4.3}),t.box("metal",-34,5.5,-57.45,26,.06,.06,5913130);for(let l=-47;l<=-21;l+=1)t.box("metal",l,4.6,-57.45,.04,.9,.04,5913130);for(let l=-46;l<-20;l+=6)t.box("metal",l,0,-57.6,.16,4.4,.16,5913130),this.col(l,-57.6,.2,.2,4.2);this.ladder(-22,-57.2,le,0,4.6,-22,-58.6),this.crate(-24,-30,1.1,.2),this.crate(-24.2,-28.8,.9,.5),this.crate(-24,-30,.7,.5,1.1),this.crate(-44,-48,1.1,.1),this.crate(-43,-26,1,.8),this.barrel(-36,-40,5913130,1),this.lampW(-20.3,5,-30),this.lampW(-47.6,5,-44);for(let[l,c]of[[27,-32],[44,-28],[30,-54],[46,-56],[38,-42],[22,-46]])this.tree(l,c,n.range(6,9));for(let[l,c]of[[-24,60],[32,58],[-34,84],[36,96],[-28,112],[26,118],[52,70],[-56,64],[-50,104],[60,110]])this.tree(l,c,n.range(6,10));for(let l=0;l<7;l++)t.box("metal",34+l*1.6,0,-52,.07,2.6,.07,10134682),t.box("metal",34+l*1.6,0,-47,.07,2.6,.07,10134682),t.box("metal",34+l*1.6,2.6,-49.5,.07,.07,5,10134682);this.col(39,-52,10,.2,2.6,{thin:1}),this.col(39,-47,10,.2,2.6,{thin:1});for(let l=0;l<9;l++){let c=n.range(24,47),h=n.range(-58,-22);t.box("stone",c,-.1,h,.7,n.range(.7,1.2),.2,9079428,n.range(-.3,.3),n.range(-.15,.15)),this.col(c,h,.7,.25,1)}let a=(l,c,h,u,d,f=1)=>{for(let p=0;p<d;p++)this.grass.push([n.range(l,h),n.range(c,u),f*n.range(.6,1.2)])};this.tall=[[22,-40,34,-22],[36,-38,49,-20],[22,-60,33,-48],[-46,46,-24,58],[24,46,44,60],[-58,12,-44,24],[-45,-56,-36,-48]];for(let l of this.tall)a(...l,Math.round((l[2]-l[0])*(l[3]-l[1])*7),1.25);a(-70,44,-8,130,5200,.55),a(8,44,70,130,5200,.55),a(20,-62,50,-18,1800,.5),a(-60,11,-20,41,700,.45),this.compound(),this.metro(),this.cathedral(),this.bridge(),this.skyline(),this.corpses(),this.lootSpots(),this.quarantineDressing(),this.grassMesh(),this.tris=t.build(),this.photoProps(),this.fxM=i.fires(this.fx.concat(...[[0,90],[-30,70],[30,70],[-20,-76],[20,-76],[0,20],[0,-30],[-30,4],[35,-40],[-34,-44],[-90,0],[-130,0],[0,50],[-40,26],[40,20]].map(([l,c])=>[{p:H(l,.7,c),kind:"mist",s:9}]))),this.nav()}quarantineDressing(){let e=this.B;for(let[t,n,i]of[[-160,-7.25,0],[-114,-7.25,0],[-74,7.25,le],[-18.9,72,le/2],[18.9,76,-le/2]]){let s=Math.sin(i),o=Math.cos(i),a=(l,c,h,u,d,f,p,g,m=0)=>e.box(l,t+o*c+s*u,h,n-s*c+o*u,d,f,p,g,i,0,m);a("metal",0,0,0,.82,.13,.5,5198925),a("paint",0,.13,0,.63,.81,.34,8087868),a("metal",0,.87,.02,.72,.09,.4,6250580),a("dark",0,.26,.181,.53,.5,.016,2500906),a("paint",0,.3,.193,.48,.42,.026,5725521),a("metal",.15,.46,.221,.09,.024,.035,8553593);for(let l of[-.14,0,.14])a("paint",l,.715,.212,.12,.049,.01,12422722,.39);a("dark",0,.96,0,.14,.05,.14,2172195),a("lit",0,1.01,0,.087,.084,.087,new re(1.9,.39,.095)),this.g.light(H(t+s*.29,1.1,n+o*.29),16752713,3,4,.18);for(let l of[-.53,.56])a("metal",l,.012,.04,.18,.029,.235,3619384),a("paint",l,.04,.04,.062,.46,.073,10903091,l*.1),a("paint",l,.35,.04,.068,.07,.08,13089154,l*.1)}for(let[t,n,i]of[[-160.5,-6.85,0],[-3.8,76.8,2.34]]){e.box("dark",t,0,n,.58,.29,.47,3949374,i),e.geo("metal",new yt(.027,.035,1.8,8),t,1.13,n,{c:7501677}),e.box("paint",t,1.94,n,.52,.29,.17,10319166,i);let s=Math.sin(i),o=Math.cos(i);e.box("lit",t+s*.09,1.98,n+o*.09,.4,.2,.013,new re(4,2.45,1.35),i),this.g.light(H(t+s*.71,2.06,n+o*.71),16764829,72,12,.025),this.col(t,n,.58,.47,.29,{rot:i})}}placeModel(e,t,n,i=0,s=1,o=0){let a=this.models?.[e];if(!a)return null;let l=a.clone(!0);return l.position.set(t,o,n),l.rotation.y=i,l.scale.setScalar(s),l.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),this.scene.add(l),l}photoProps(){if(!this.models||!Object.keys(this.models).length)return;let e=this.R,t=[[-154,5.4,.3,"wooden_crate_01"],[-148,6.1,1.1,"old_military_crate"],[-141,-6.2,.4,"wooden_military_crate"],[-109,6.2,.2,"wooden_crate_01"],[-86,-6.3,.8,"old_military_crate"],[-39,27.4,.5,"wooden_military_crate"],[-47,15.2,1.2,"old_military_crate"],[-8.8,18,1.57,"wooden_crate_01"],[8.9,-12,0,"wooden_crate_01"],[-33,-28,.4,"wooden_crate_01"],[36,-28,.2,"wooden_military_crate"],[14,22.4,1.2,"ammo_box"]];for(let[n,i,s,o]of t)this.placeModel(o,n,i,s,o==="ammo_box"?1.15:1)&&this.col(n,i,o==="ammo_box"?.55:.9,o==="ammo_box"?.4:.9,o==="ammo_box"?.35:.85,{rot:s});for(let[n,i,s]of[[-157,-5.6,.2],[-133,6.1,1.4],[-101,-6.2,.6],[-9.1,8.4,0],[8.8,28,.4],[-36,22,1.1],[47,18,.3],[-12,-48,.8],[22,-8.6,1.5]])this.placeModel("barrel_03",n,i,s)&&this.col(n,i,.62,.62,.95);for(let[n,i,s]of[[-8.6,42,0],[8.7,16,le],[-8.5,-18,0],[8.6,-42,le],[-28,8.6,le/2],[26,-8.6,-le/2],[-52,-8.5,le/2]])this.placeModel("metal_trash_can",n,i,s);for(let[n,i,s]of[[-8.7,34,0],[8.8,-8,le],[-40,8.5,le/2]])this.placeModel("fire_hydrant",n,i,s)&&this.col(n,i,.4,.4,.9);for(let[n,i]of[[-152,2.2],[-118,-2.4],[-90,3.1],[-6.4,12],[6.2,-28],[-22,-36],[18,8],[-44,-22]])this.placeModel("trashbag",n,i,e()*6,e.range(.9,1.15));for(let[n,i,s]of[[-128,-6.4,1.57],[-82,6.5,1.57],[-3.4,-8.2,0],[3.6,8.8,0]])this.placeModel("concrete_road_barrier",n,i,s)}lampW(e,t,n){this.B.box("metal",e,t,n,.5,.1,.1,3355443),this.B.box("lit",e,t-.12,n,.3,.06,.3,new re(5,3,1.3)),this.g.light(H(e+(e<-30?.8:-.8),t-.3,n),16756832,30,16,.1)}compound(){let e=this.B;this.building(-14,90,14,100,5.2,{faces:"n",st:"brick"}),this.segs=[];let t=(h,u,d,f,p,g={})=>{let m=this.fenceMesh(f);m.position.set(u,0,d),m.rotation.y=p,this.scene.add(m);let x={n:h,x:u,z:d,L:f,ry:p,g:m,hp:260,max:260,lvl:0,gate:!!g.gate,nx:Math.sin(p),nz:Math.cos(p),boards:[],shake:0,broken:!1,open:!1};return x.col=this.col(u,d,Math.abs(Math.cos(p))>.5?f:.25,Math.abs(Math.cos(p))>.5?.25:f,4,{thin:1}),this.segs.push(x),x};t("north-west fence",-13,62,14,le),t("gate",0,62,12,le,{gate:1}),t("north-east fence",13,62,14,le),t("west fence",-20,71,18,-le/2),t("south-west fence",-20,89,18,-le/2),t("east fence",20,71,18,le/2),t("south-east fence",20,89,18,le/2),this.col(-17,98.2,6,.4,4),this.col(17,98.2,6,.4,4);for(let h of[-17,17]){let u=this.fenceMesh(6);u.position.set(h,0,98.2),this.scene.add(u)}let n=this.gen={x:0,z:80,hp:400,max:400,on:!1},i=new Tt,s=(h,u,d)=>new dt({color:h,roughness:u,metalness:d}),o=(h,u,d,f,p,g,m)=>{let x=new Re(new $e(h,u,d),m);return x.position.set(f,p,g),x.castShadow=!0,i.add(x),x},a=s(1513498,.5,.6),l=s(5902091,.4,.5),c=s(3816768,.3,.9);o(1.9,.3,1.1,0,.45,0,a),o(1,.85,.95,-.35,1,0,a),o(.7,.7,.8,.55,.95,0,s(2829616,.45,.7)),o(1.8,.4,1,0,1.6,0,l);for(let h=0;h<7;h++)o(.5,.03,.02,.55,.72+h*.08,.41,c);for(let h of[-.6,.6]){for(let u of[-1.05,1.05])o(.06,1.9,.06,u,1,h,c);o(2.16,.06,.06,0,1.95,h,c),o(2.16,.06,.06,0,.15,h,c)}n.led=o(.16,.16,.06,.85,1.35,.52,new Ct({color:new re(6,.3,.2)})),i.position.set(n.x,0,n.z),is(i,[n.led]),this.scene.add(i),n.g=i,this.col(n.x,n.z,2.2,1.3,1.9),n.light=this.g.light(H(1,1.6,81.3),16719888,14,9,.1),this.towers=[];for(let[h,u]of[[-18.6,63.6],[18.6,63.6],[-18.6,87],[18.6,87]]){e.geo("metal",new yt(.09,.13,7,8),h,3.5,u,{c:4869456}),this.col(h,u,.4,.4,7);let d=Math.atan2(h,u>80?4:-26),f=new Tt;f.position.set(h,7.1,u),f.rotation.order="YXZ",f.rotation.y=d,f.rotation.x=.28;let p=new dt({color:1776670,roughness:.5,metalness:.7}),g=new Ct({color:656131});for(let x=0;x<8;x++){let y=new Re(new $e(.42,.36,.22),p),b=new Re(new cn(.34,.28),g);y.position.set((x%4-1.5)*.5,(x/4|0)*.46,0),b.position.copy(y.position),b.position.z=.115,f.add(y,b)}is(f),this.scene.add(f);let m=this.g.light(H(h+Math.sin(d)*6,4.8,u+Math.cos(d)*6),14674175,95,26,.02);m.on=!1,this.towers.push({x:h,z:u,ry:d,e:g,L:m,g:f})}e.box("wood",-8,.8,88.9,3,.1,.9,11575432);for(let h of[-9.3,-6.7])e.box("wood",h,0,88.9,.1,.8,.8,9075304);e.box("wood",-8,.9,89.6,3,1.4,.08,10127988);for(let h=0;h<7;h++)e.box("metal",-9.2+h*.4,1.2+h%3*.2,89.5,.06,.35,.04,10066329,0,0,this.R.range(-.5,.5));this.col(-8,89,3,1,1),this.bench={x:-8,z:87.9},e.box("metal",7,0,89,2.4,1.1,1,6054470),e.box("metal",7,1.1,89,2.5,.12,1.1,4870200),this.col(7,89,2.4,1,1.2),this.stash={x:7,z:87.8},this.barrel(-3.6,85.6,5913130,1),this.g.light(H(-8,2.7,87.9),16761466,14,8,.08),this.sign("SAFEHOUSE",0,4.3,89.85,4.4,.8,le,"#2a1512","#d8c8b0");for(let[h,u,d]of[[-17,82,1],[-16,83,.8],[16,84,1],[17,77,.9]])this.crate(h,u,d,.3);this.car(14,73,.2,4869436),this.bell={x:3.6,z:85.4},e.box("wood",3.6,0,85.4,.14,2.2,.14,8022616),e.box("wood",3.9,2.05,85.4,.8,.12,.12,8022616),e.geo("metal",new yt(.08,.2,.3,12),4.15,1.85,85.4,{c:11571274}),this.col(3.6,85.4,.2,.2,2),this.slots=[{k:"spikes",x:-9,z:58,ry:0},{k:"spikes",x:9,z:58,ry:0},{k:"spikes",x:-24,z:76,ry:le/2},{k:"spikes",x:24,z:76,ry:le/2},{k:"sentry",x:-7,z:67,ry:le},{k:"sentry",x:7,z:67,ry:le},{k:"uv",x:-14,z:66,ry:le},{k:"uv",x:14,z:66,ry:le}].map(h=>({...h,lvl:0,hp:0,cd:0}))}metro(){let e=this.B,t=this.R,n=60,i=134,s=i-n,o=(n+i)/2,a=new yt(8,8,s,28,1,!0,0,le);a.rotateZ(le/2),a.rotateX(le/2*0);let l=a.index.array;for(let g=0;g<l.length;g+=3){let m=l[g];l[g]=l[g+1],l[g+1]=m}a.computeVertexNormals();let c=a.attributes.position,h=a.attributes.uv,u=9,d=-9;for(let g=0;g<c.count;g++)u=Math.min(u,c.getY(g)),d=Math.max(d,c.getY(g));u<-1&&(a.rotateX(d<1?le:le/2*(a.boundingBox,1)),a.computeBoundingBox(),a.boundingBox.min.y<-1&&a.rotateX(le/2),a.computeBoundingBox(),a.boundingBox.min.y<-1&&a.rotateX(le));for(let g=0;g<c.count;g++){let m=Math.atan2(c.getZ(g),c.getY(g));h.setXY(g,c.getX(g)/1.6,m*8/1.6)}a.translate(o,0,0),a.computeBoundingBox();let f=Jt.tile.clone();f.side=2,f.color.set(11054240);let p=new Re(a,f);a.setAttribute("color",new Ge(new Float32Array(c.count*3).fill(1),3)),p.receiveShadow=!0,p.castShadow=!0,this.scene.add(p);for(let g=n+3;g<i;g+=7)e.geo("concrete",new mn(7.85,.28,6,24,le),g,0,0,{ry:le/2,c:6974568});for(let g=0;g<6;g++){let m=.5+g*.06;e.geo("dark",new yt(.05,.05,s,6),o,Math.sin(m)*7.5,-Math.cos(m)*7.5,{rz:le/2,c:1118740})}for(let g of[-1,1])this.col(o,g*7.9,s,1,8);this.col(i,0,1,16,8),e.box("concrete",i,0,0,.6,8,16,5921880),e.geo("stone",new mn(8.1,.7,6,28,le),60,0,0,{ry:le/2,c:11578528}),e.box("stone",68,8,0,16,9,18,10131084),this.sign(`EMBARK
METRO`,59.1,9.6,0,5,1.8,-le/2,"#4a1210","#e0d8c8",.7),e.box("dark",97,0,1.6,74,.05,.22,11569696);for(let g of[3.6,5.2])e.box("metal",97,.02,g,74,.14,.08,9079434);for(let g=62;g<134;g+=1.1)e.box("wood",g,0,4.4,.28,.06,2.4,4866104);e.box("paint",104,.6,4.4,17,2.6,2.6,5922650),e.box("dark",104,.2,4.4,16,.4,2,1118481),e.box("glass",104,1.7,3.08,15,.8,.05),e.box("paint",104,1.2,3.07,16.8,.24,.04,8002068),this.col(104,4.4,17,2.7,3.2);for(let g of[68,82,96,110,124]){let m=g!==96;e.box("dark",g,7.2,-1,2.2,.12,.4,2236962),m&&(e.box("lit",g,7.12,-1,2,.07,.22,new re(4,4.2,3.4)),this.g.light(H(g,5.6,-1),15133904,34,16,g===82||g===124?.8:.06))}this.g.light(H(131,3,-1),16718352,40,18,.5),this.g.light(H(90,3.5,0),16718352,26,14,.5),this.crate(73,-5,1,.3),this.crate(74.3,-5.4,.8,.9),this.crate(89,-4.6,1.1,.2),this.crate(100,-.6,1,.7),this.crate(117,-4.8,1,.4),e.box("wood",79,0,-5.8,3,.5,.7,8022616),this.col(79,-5.8,3,.7,.5),this.sign("ESCAPE TUNNEL",86,5,-5.7,3.6,.8,0,"#b08a20","#17150f"),this.flare(77,-2.4),this.flare(121,.2),this.roofs.push([60,-8.5,134,8.5])}cathedral(){let e=this.B,t=this.R,n=-90,i=-152,s=62,o=-121,a=13025454,l=(y,b,M,w,S,v=0)=>{e.box("stone",y,v,b,M,S-v,w,a),this.col(y,b,M,w,S,{y0:v})};l(-16,o,1.2,s,13),l(16,o,1.2,s,13),l(0,i,33,1.2,27),l(-10.2,n,12.4,1.4,27),l(10.2,n,12.4,1.4,27),l(0,n,8.2,1.4,27,6.4);for(let y of[-1,1]){e.box("stone",y*8.4,13,o,.9,12,s,a),e.box("stone",y*12.4,13,o,8,.5,s,9078392);let b=y*20.5;e.box("stone",b,0,-94,10,38,10,11841440),this.col(b,-94,10,10,38);for(let M=8;M<38;M+=9)e.box("stone",b,M,-94,10.8,.6,10.8,10131082);for(let M of[-1,1])for(let w of[-1,1])e.box("stone",b+M*5,0,-94+w*5,1.6,41,1.6,10131082),e.geo("stone",new Qt(1.2,6,4),b+M*5,44,-94+w*5,{ry:le/4,c:9078392});for(let M=11;M<34;M+=9)for(let w of[-2,2])e.box("dark",b+w,M,-88.95,1.5,5,.1,460810),e.geo("stone",new mn(.85,.16,5,10,le),b+w,M+5,-88.9,{c:9078392});for(let M=-98;M>i;M-=9)e.box("stone",y*18,0,M,3,11,1.2,11052182),this.col(y*18,M,3,1.2,11),e.box("stone",y*13,14.4,M,10.5,.7,.7,11052182,0,0,y*-.75),e.geo("stone",new Qt(.8,4,4),y*18.6,13,M,{ry:le/4,c:9078392})}e.geo("stone",new Qt(4,34,8),0,44,-134,{c:6973278}),e.box("stone",0,25,-134,6,4,6,10131082);let c=new Wn([[-9,25],[9,25],[0,33]].map(y=>new ee(...y))),h=new ti(c,{depth:s,bevelEnabled:!1});e.geo("dark",h,0,0,i,{c:2303530});for(let y of[-1,1]){for(let b of[4.9,9.9,15.2])e.box("stone",y*b,0,-89,.9,24,1,11052182),e.geo("stone",new Qt(.75,4.5,4),y*b,26.2,-89,{ry:le/4,c:9078392});for(let b of[7.4,12.5])for(let[M,w]of[[2,5],[10,6],[18.5,4]])e.box("dark",y*b,M,-89.27,1.9,w,.1,395274),e.geo("stone",new mn(1,.18,5,12,le),y*b,M+w,-89.2,{c:10131082,s:[1,1.5,1]}),e.box("stone",y*b,M,-89.15,.16,w,.2,10131082),e.box("stone",y*b,M-.3,-89,2.4,.3,.5,10131082)}for(let y of[8.6,23.6])e.box("stone",0,y,-88.95,32,.5,1.1,11052182);for(let y=-9;y<=9;y++)e.geo("stone",new yt(.12,.12,2.3,6),y*1.6,10.2,-88.8,{c:11578268}),e.geo("stone",new mn(.66,.1,5,8,le),y*1.6+.8,11.3,-88.8,{c:11578268});let u=new ti(new Wn([[-9.4,24],[9.4,24],[0,36]].map(y=>new ee(...y))),{depth:.9,bevelEnabled:!1});{let y=u.attributes.uv;for(let b=0;b<y.count;b++)y.setXY(b,y.getX(b)/3.2,y.getY(b)/3.2)}e.geo("stone",u,0,0,-90,{c:a}),e.geo("stone",new mn(1.8,.25,6,24),0,28,-89,{c:10131082}),e.box("dark",0,26.6,-89.05,2.8,2.8,.1,395274);for(let y=0;y<4;y++)e.geo("stone",new mn(3.6+y*.42,.24,6,20,le),0,3.4,-89.1+y*.16,{s:[1,1.15,1],c:10788752});for(let y of[-1,1]){e.box("wood",y*5.1,0,-87.7,3.6,5.6,.2,5916214,y*.6);for(let b=0;b<3;b++)e.geo("stone",new yt(.2,.2,3.6,8),y*(4.1+b*.42),1.8,-89+b*.15,{c:10788752})}let d=(y,b)=>{let M=[];for(let S=0;S<=10;S++){let v=S/10*1.06;M.push(H(y-Math.cos(v)*2*y+y*0+0,Math.sin(v)*2*y,0))}let w=M.map(S=>H(S.x,S.y,0));return new ni(new Vn(w),12,b,6)};for(let y=-96;y>-150;y-=9)for(let b of[-1,1]){e.box("stone",b*8.4,0,y,2,.9,2,11578268,le/4),e.geo("stone",new yt(.62,.62,12.5,12),b*8.4,6.6,y,{c:a});for(let T=0;T<6;T++){let E=T/6*6.28;e.geo("stone",new yt(.15,.15,12.4,6),b*8.4+Math.cos(E)*.68,6.6,y+Math.sin(E)*.68,{c:13683384})}e.box("stone",b*8.4,9.2,y,1.9,.4,1.9,11578268),e.box("stone",b*7.9,12.6,y,.4,9,.5,a),this.col(b*8.4,y,1.8,1.8,13);let M=d(4.5,.2);for(let T of[-1,1]){let E=M.clone();E.scale(T,1,1),e.geo("stone",E,b*8.4,9,y-4.5,{ry:le/2,c:13683384})}let w=d(8,.24);w.scale(1,.62,1);let S=w.clone();S.scale(b,1,1),e.geo("stone",S,0,17,y,{c:13683384});let v=w.clone();v.scale(b,1,1),e.geo("stone",v,0,17,y-4.5,{ry:.5*b,c:12104354,s:[1.12,1,1]});let _=w.clone();_.scale(b,1,1),e.geo("stone",_,0,17,y-4.5,{ry:-.5*b,c:12104354,s:[1.12,1,1]})}let f=(y,b)=>{let M=document.createElement("canvas");M.width=256,M.height=b?256:512;let w=M.getContext("2d"),S=bi(y);if(w.fillStyle="#050505",w.fillRect(0,0,256,512),b){let _=["#d8c890","#8aa0b8","#c86a4a","#e8e0c0"];for(let T=4;T>=0;T--){let E=[1,8,12,16,24][T],C=T*25,I=C+21;for(let P=0;P<E;P++){let D=P/E*6.283,U=(P+.86)/E*6.283;w.fillStyle=S.pick(_),w.beginPath(),w.arc(128,128,I,D,U),w.arc(128,128,C,U,D,!0),w.fill()}}}else{for(let _=0;_<14;_++)for(let T=0;T<6;T++)w.fillStyle=S.pick(["#5a6a8a","#8a4030","#b0a070","#40607a","#c8c0a0","#6a3a5a"]),w.globalAlpha=S.range(.35,.9),w.fillRect(T*42+4,_*37+3,36,31);w.globalAlpha=1,w.fillStyle="#050505",w.beginPath(),w.moveTo(0,0),w.lineTo(128,0),w.quadraticCurveTo(20,60,0,200),w.moveTo(256,0),w.lineTo(128,0),w.quadraticCurveTo(236,60,256,200),w.fill(),w.fillRect(122,0,12,512)}let v=new Xi(M);return v.colorSpace="srgb",new Ct({map:v,color:new re(1.5,1.45,1.3),fog:!1,side:2})},p=[f(1),f(2),f(3)];for(let y=-100.5,b=0;y>-150;y-=9,b++)for(let M of[-1,1]){let w=new Re(new cn(3.4,8),p[(b+(M>0))%3]);w.position.set(M*15.36,6.8,y),w.rotation.y=-M*le/2,this.scene.add(w);let S=new Re(new cn(2.6,6),p[(b+1)%3]);S.position.set(M*7.9,17.5,y),S.rotation.y=-M*le/2,this.scene.add(S);let v=w.clone();v.position.x=M*16.66,v.rotation.y=M*le/2,v.material=this.winOut||=new dt({color:790548,roughness:.2,metalness:.5}),this.scene.add(v)}let g=new Re(new Wr(4.6,40),f(9,1));g.position.set(0,16.5,-151.3),this.scene.add(g);let m=new Re(new Wr(3.6,40),f(9,1));m.material.color.setScalar(.35),m.position.set(0,16.5,-89.2),this.scene.add(m);for(let y of[-151.2,-89.1])e.geo("stone",new mn(y<-100?4.7:3.7,.3,6,36),0,16.5,y,{c:11578268});let x=new bt({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:Ot,vertexShader:"varying vec2 u; varying float d; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec2 u; varying float d; uniform float uT; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,vec2(u.x*.5+uT*.004,u.y*.12)).g; float a=smoothstep(0.,.25,u.x)*smoothstep(1.,.75,u.x)*pow(max(u.y,1e-4),.8)*n*.16*smoothstep(1.,7.,d); gl_FragColor=vec4(vec3(.8,.76,.6)*a,1.); }"});for(let y=-100.5;y>-150;y-=9){let b=new Re(new cn(2.8,20),x);b.position.set(1.5,9,y),b.rotation.order="YXZ",b.rotation.y=le/2,b.rotation.x=0;let M=new Tt;b.position.set(0,0,0),M.add(b),M.position.set(1.4,9.4,y),M.rotation.z=-.62,M.layers.set(1),b.layers.set(1),this.scene.add(M)}this.g.light(H(0,12,-146),15260856,130,34,0),this.g.light(H(0,11,-104),13619912,70,28,0);for(let[y,b,M,w]of[[-11.5,-100,3.4,46],[11.5,-106,3.4,46],[-12,-128,3,40],[12,-138,3,40]])this.rubble(y,b,M,w,"stone"),this.col(y,b,3,2.6,1);for(let[y,b,M]of[[-10.6,-103.5,1.2],[10.4,-109.6,1.2],[-11,-131,1.1],[10.8,-141,1.2]])this.fire(y,.1,b,M,{smoke:0});this.car(-11.8,-112,.8,6974050);for(let y=0;y<7;y++){let b=-101-y*3,M=y%2?4.6:-4.6,w=t.range(-.35,.35);if(b<-117)break;e.box("wood",M,.42,b,3.2,.08,.5,6967352,w),e.box("wood",M,.42,b-.26,3.2,.6,.08,6967352,w);for(let S of[-1.5,1.5])e.box("wood",M+S*Math.cos(w),0,b-S*Math.sin(w),.08,1,.55,5915696,w);this.col(M,b,3.2,.6,1,{rot:w})}e.box("stone",0,0,-148,5,1.1,1.6,13683384),this.col(0,-148,5,1.6,1.1);for(let y=-96,b=0;y>-150;y-=9)for(let M of[-1,1])for(let w=0;w<3;w++){let S=[],v=t()*6;for(let _=0;_<=9;_++){let T=v+_*t.range(.5,.85)*(w%2?1:-1);S.push(H(M*8.4+Math.cos(T)*(.95+t()*.15),_*1.35,y+Math.sin(T)*(.95+t()*.15)))}e.add("flesh",new ni(new Vn(S),26,t.range(.08,.17),6),new re(12619912)),b++}this.sacMat=new dt({map:Jt.flesh.map,normalMap:Jt.flesh.normalMap,roughness:.25,color:13145226,emissive:3803141});for(let[y,b,M]of[[-7.2,-105,2.6],[7.2,-114,2.8],[-7.2,-123,2.5],[7.2,-132,2.7],[-7.2,-141,2.6]]){let w=new vn(.85,22,16),S=w.attributes.position;for(let _=0;_<S.count;_++){let T=1+.14*$t(S.getX(_)*4+20,S.getY(_)*4+S.getZ(_)*3+20);S.setXYZ(_,S.getX(_)*T,S.getY(_)*T*1.2,S.getZ(_)*T)}w.computeVertexNormals();let v=new Re(w,this.sacMat.clone());v.position.set(y,M,b),v.castShadow=!0,this.scene.add(v),this.sacs.push({m:v,x:y,y:M,z:b,hp:100,dead:!1,t:0})}this.roofs.push([-16,-152,16,-90.5])}bridge(){let e=this.B,t=-182,n=-62;e.box("concrete",-122,-1.4,0,120,1.38,17,8027258);for(let s of[-1,1]){this.col(-122,s*8.2,120,.6,5),e.box("concrete",-122,0,s*8.2,120,.7,.4,9079946),e.box("metal",-122,1.35,s*8.2,120,.08,.08,4474956);let o=this.wire(118,1.6,.24);o.position.set(-122,0,s*8.2),this.scene.add(o);for(let c=t+2;c<n;c+=3)e.box("metal",c,.7,s*8.2,.08,.7,.08,4474956);let a=c=>{let h=[-170,-118,-66],u=c<-118?-170:-118,d=(c-u)/52;return 4+17*Math.pow(Math.abs(d*2-1),2)},l=[];for(let c=-170;c<=-66;c+=4)l.push(H(c,a(c),s*9));for(let c of[0,1.6])e.add("metal",new ni(new Vn(l.map(h=>H(h.x,h.y+c,h.z))),90,.26,6),new re(3818054));for(let c=-168;c<-67;c+=4)e.box("metal",c,0,s*9,.2,a(c),.2,3818054),e.box("metal",c,a(c),s*9,.14,1.6,.14,3818054);for(let c of[-170,-118,-66]){e.box("stone",c,-12,s*9.4,4.2,38,3.2,8026224),e.box("stone",c,24.4,s*9.4,5.1,1.1,4.1,7236710),e.box("dark",c,8.2,s*9.4,1.5,4.6,3.4,658446),e.geo("stone",new mn(1.05,.18,5,10,le),c,12.8,s*9.4,{c:6973536});for(let h of[-1,1])e.box("stone",c+h*1.7,25.4,s*9.4,.7,3.4,.7,6973536),e.geo("stone",new Qt(.55,3.6,4),c+h*1.7,30.6,s*9.4,{ry:le/4,c:6184022});e.geo("stone",new Qt(1.15,5.4,4),c,31.2,s*9.4,{ry:le/4,c:5920850}),Math.abs(c)>60&&this.col(c,s*9,4.2,2.4,26)}}for(let s of[-170,-118,-66])e.box("metal",s,19,0,1.4,2.6,17,3818054),e.box("metal",s,13.5,0,1,.7,17,3818054);let i=new Re(new cn(260,420).rotateX(-le/2),new dt({color:725782,roughness:.18,metalness:.3,normalMap:Jt.asphalt.normalMap}));i.geometry.attributes.uv.array.forEach((s,o,a)=>a[o]=s*40),i.position.set(-192,-12,0),i.layers.set(1),this.scene.add(i),e.box("stone",-62.2,-12.2,0,1.4,12,420,8026224),this.truck(-150,-4.4,1.35),this.truck(-136,4.6,1.9,5264450),this.truck(-104,-3.6,1.5,4869436),this.truck(-88,4.8,1.6),this.car(-122,3.4,1.2,2304042),this.car(-113,5,1.7,5988192,{flip:1,fire:1}),this.car(-96,-5.4,1.4,4136218),this.car(-76,-4.6,1.5,2636350);for(let[s,o,a,l]of[[-128,-5.6,1.6,1],[-128,-3,1.5,0],[-128,6,1.6,1],[-82,6,1.5,1],[-82,-1,1.6,1],[-82,-6,1.6,0],[-172,5,1.5,1],[-172,-5,1.6,1]])this.barrier(s,o,a,l);for(let[s,o]of[[-146,2.4],[-131,-1.6],[-117,-4],[-99,1.6],[-79,2.6]])this.flare(s,o);for(let s of[-160,-140,-120,-100,-80])for(let o of[-1,1])this.lamp(s+o*5,o*7.4,o>0?le:0,s===-140||s===-80?.7:0);this.sign("QUARANTINE",-128.4,2.6,0,3.6,.9,-le/2,"#7a1410","#e8d8c8"),e.box("metal",-128.4,0,-1.9,.1,3.1,.1,4474956),e.box("metal",-128.4,0,1.9,.1,3.1,.1,4474956),this.rubble(-145,1,5,40),this.rubble(-108,2,5,40),this.col(-178,0,1,18,5),this.crate(-146,5.6,.9,.4),this.crate(-107,6.4,1,.2);for(let s of[-1,1])this.barrier(-177,s*4,1.57,1)}skyline(){let e=this.R,t=[],n=[],i=(y,b,M,w,S,v)=>{let _=new $e(M,w,S);_.translate(y,w/2-12,b);let T=new Float32Array(72).fill(v);_.setAttribute("color",new Ze(T,3)),t.push(_)};for(let y=0;y<190;y++){let b=e()*6.283,M=e.range(190,330),w=Math.cos(b)*M,S=Math.sin(b)*M-10;if(S>60&&Math.abs(w)<190&&e()<.6)continue;let v=S<40?1:.35,_=12+Math.pow(e(),2)*74*v;if(i(w,S,e.range(9,24),_+12,e.range(9,20),Pt(.35,.9,(M-190)/140)),e()<.16&&n.push(H(w,_*e.range(.4,.9),S)),e()<.1){let T=new Qt(4,24,5);T.translate(w,_+10,S),T.setAttribute("color",new Ze(new Float32Array(T.attributes.position.count*3).fill(.6),3)),t.push(T)}}let s=new bt({uniforms:{...Ot,uHor:this.g.skyU.uHor},vertexShader:"attribute vec3 color; varying float t; varying vec3 w; void main(){ t=color.r; w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float t; varying vec3 w; uniform vec3 uFogC,uHor; uniform sampler2D uNoise; uniform float uFlash; void main(){ vec2 g=vec2(w.x+w.z,w.y); vec2 c=floor(g/vec2(2.2,2.8)); vec2 f=fract(g/vec2(2.2,2.8)); float r=fract(sin(dot(c,vec2(12.98,78.2)))*43758.5); float l=step(.91,r)*step(.22,f.x)*step(f.x,.78)*step(.28,f.y)*step(f.y,.82); vec3 col=mix(uFogC*.38,uFogC*.92,clamp(t*.85+smoothstep(28.,-6.,w.y)*.6,0.,1.)); col+=vec3(1.35,.55,.16)*l*.95; col+=vec3(.18,.22,.28)*smoothstep(8.,40.,w.y)*.15; gl_FragColor=vec4(col+uFlash*.04,1.); }"});for(let y of t)y.boundingBox=null;let o=0,a=0;t.forEach(y=>{o+=y.attributes.position.count,a+=y.index.count});let l=new Float32Array(o*3),c=new Float32Array(o*3),h=new Uint32Array(a),u=0,d=0;t.forEach(y=>{l.set(y.attributes.position.array,u*3),c.set(y.attributes.color.array,u*3);for(let b of y.index.array)h[d++]=b+u;u+=y.attributes.position.count});let f=new at;f.setAttribute("position",new Ze(l,3)),f.setAttribute("color",new Ze(c,3)),f.setIndex(new Ze(h,1));let p=new Re(f,s);p.frustumCulled=!1,this.scene.add(p),this.g.skyFires=n,this.gothicSkyline(),this.distantCathedral();let g=n.length,m=new cn(1,1),x=new gi(m,new bt({uniforms:Ot,transparent:!0,depthWrite:!1,blending:2,vertexShader:"varying vec2 u; varying float s; void main(){ u=uv*2.-1.; vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; s=c.x; vec4 mv=viewMatrix*vec4(c,1.); mv.xy+=position.xy*vec2(15.,19.); mv.z+=14.; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 u; varying float s; uniform float uT; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,u*.3+vec2(s,-uT*.05)).g; float a=smoothstep(1.,.1,length(u*vec2(1.,.9)+vec2(0.,.2))+(n-.5)*1.4); gl_FragColor=vec4(vec3(.95,.3,.06)*a*(.8+.2*sin(uT*3.+s)),1.); }"}),g);n.forEach((y,b)=>x.setMatrixAt(b,new Pe().setPosition(y))),x.frustumCulled=!1,x.renderOrder=2,this.scene.add(x)}gothicSkyline(){let e=new dt({color:1513755,roughness:.95,metalness:.04,envMapIntensity:.22,fog:!1}),t=i=>new Ct({color:new re(...i),fog:!1}),n=(i,s,o,a,l,c=1,h=1,u=1,d=e)=>{let f=new Re(s,d);return f.position.set(o,a,l),f.scale.set(c,h,u),i.add(f),f};for(let[i,s,o,a]of[[-210,-80,54,16],[-188,70,42,14],[168,86,48,15],[190,-40,62,18],[40,210,46,14],[-40,-230,58,17]]){let l=new Tt;n(l,new $e(a,o,a),0,o/2,0),n(l,new $e(a*.42,o*.55,a*.42),-a*.38,o*.72,0),n(l,new $e(a*.42,o*.62,a*.42),a*.38,o*.78,0),n(l,new Qt(a*.28,o*.34,4),-a*.38,o*1.12,0).rotation.y=Math.PI/4,n(l,new Qt(a*.3,o*.4,4),a*.38,o*1.22,0).rotation.y=Math.PI/4,n(l,new Qt(a*.22,o*.38,6),0,o*1.08,0);for(let c of[o*.28,o*.48,o*.68])n(l,new cn(1.4,3.2),0,c,a*.51,1,1,1,t([1.5,.5,.12]));l.position.set(i,-10,s),l.traverse(c=>{c.castShadow=!1,c.receiveShadow=!1}),this.scene.add(l)}}distantCathedral(){let e=new Tt,t=new dt({color:2895408,roughness:.92,metalness:.05,envMapIntensity:.34,fog:!1}),n=(s,o,a,l,c=1,h=1,u=1)=>{let d=new Re(s,t);return d.position.set(o,a,l),d.scale.set(c,h,u),e.add(d),d};n(new $e(48,32,26),0,16,0),n(new $e(16,62,16),-28,31,-3),n(new $e(16,70,16),28,35,-3),n(new Qt(9.2,26,4),-28,74,-3).rotation.y=Math.PI/4,n(new Qt(9.6,30,4),28,84,-3).rotation.y=Math.PI/4,n(new Qt(8.2,36,6),0,64,0),n(new $e(14,16,14),0,42,0),n(new $e(20,12,10),0,9,16),n(new $e(7,22,7),-12,24,14),n(new $e(7,22,7),12,24,14);for(let s of[-1,1])for(let o=0;o<4;o++)n(new $e(1.1,16,1.1),s*(18+o*.2),10,-8+o*6),n(new $e(8,.7,.7),s*22,18,-8+o*6,1,1,1).rotation.z=s*-.7;let i=(s,o,a,l,c,h)=>{let u=new Re(new cn(s,o),new Ct({color:new re(...h),fog:!1}));u.position.set(a,l,c),e.add(u)};for(let s of[-28,28])for(let o of[18,32,46])i(2.4,5.2,s,o,8.2,[2.4,.72,.16]);i(8.4,8.4,0,26,13.4,[2.8,.48,.12]),i(3.8,9.4,0,40,7.2,[2.1,.58,.14]),this.fx.push({p:H(22,34,-176),kind:"fire",s:4.6},{p:H(8,22,-164),kind:"smoke",s:5.6},{p:H(38,38,-188),kind:"fire",s:3.4},{p:H(18,42,-180),kind:"ember",s:3.6}),e.position.set(22,4,-178),e.scale.setScalar(1.85),e.rotation.y=.08,e.traverse(s=>{s.castShadow=!1,s.receiveShadow=!1}),this.scene.add(e),this.g.light(H(22,36,-168),16738850,90,140,.12)}corpses(){let e=Zc(),t=this.R,n=c=>h=>{for(let d=0;d<20;d++)h.update(.05,{dead:1});h.fall=1,h.body.rotation.x=-1.52*(c%2?1:-1),h.body.position.y=.13;let u=(d,f,p,g)=>h.b[d].rotation.set(f,p,g);u("armL",-.3-c*.2,0,1.2-c*.3),u("armR",.1,0,-1.6+c*.4),u("foreL",-.9,0,0),u("foreR",-.5,0,0),u("thighL",-.5*(c%3),0,.3),u("thighR",-.1,0,-.35),u("shinL",.9,0,0),u("shinR",.2,0,0),u("spine",0,.2,.2),u("head",0,.8,.2)},i=[0,1,2].map(c=>rd(c===2?"cole":"thrall",n(c))),s=[[-150,1.5],[-138,-2],[-110,-1],[-90,0],[-40,-30],[-32,-34],[-28,-44],[-41,-38],[-30,-27],[-38,-52],[-25,-48],[3,46],[-3,4],[6,-26],[-2,-66],[70,-3],[86,-2.6],[108,-2],[115,.3],[-34,25],[-44,20],[3,-98],[-5,-120],[14,24],[40,-30]];i.forEach(c=>c.computeBoundingSphere()),s.forEach(([c,h],u)=>{let d=new Re(i[u%3],e);d.rotation.y=t()*7,d.position.set(c,0,h),d.castShadow=!1,d.receiveShadow=!0,d.layers.set(1),this.scene.add(d),this.bodies.push(d);for(let f=0;f<2;f++)this.g.decal(c+t.range(-.7,.7),h+t.range(-.7,.7),t.range(.6,1.3))});let o=[0,1].map(c=>rd("husk",h=>{h.ph=c*1.6;for(let u=0;u<30;u++)h.update(.03,{speed:1.2})})),a=Zc();a.fog=!0;let l=Array.from({length:12},()=>[]);for(let c=0;c<300;c++){let h=t()*6.283,u=t.range(36,64),d=Math.cos(h)*u,f=80+Math.sin(h)*u*.95;f<46&&(f=46+t()*8),f>146&&(f=140);let p=Math.atan2(f-80,d)+le;l[Math.min(5,p/1.0472|0)*2+c%2].push(new Pe().compose(H(d,0,f),new Ut().setFromAxisAngle(H(0,1,0),Math.atan2(-d,80-f)),H(1,t.range(.92,1.1),1)))}this.horde=l.filter(c=>c.length).map(c=>{let h=new gi(o[l.indexOf(c)%2],a,c.length);return c.forEach((u,d)=>h.setMatrixAt(d,u)),h.computeBoundingSphere(),h.layers.set(1),h.visible=!1,this.scene.add(h),h})}grassMesh(){let e=new at,t=[],n=[],i=[];for(let c=0;c<5;c++){let h=c*1.256+.3,u=Math.cos(h),d=Math.sin(h),f=Math.cos(h*2.3)*.12,p=Math.sin(h*2.3)*.12,g=.03,m=.75+.25*Math.sin(c*7),x=.3,y=t.length/3;t.push(f-u*g,0,p-d*g,f+u*g,0,p+d*g,f+d*x*.4-u*g*.7,m*.6,p-u*x*.4-d*g*.7,f+d*x*.4+u*g*.7,m*.6,p-u*x*.4+d*g*.7,f+d*x,m,p-u*x),n.push(0,0,1,0,0,.6,1,.6,.5,1),i.push(y,y+1,y+2,y+1,y+3,y+2,y+2,y+3,y+4)}e.setAttribute("position",new Ge(t,3)),e.setAttribute("uv",new Ge(n,2)),e.setIndex(i),e.computeVertexNormals();let s=e.attributes.normal;for(let c=0;c<s.count;c++)s.setXYZ(c,s.getX(c)*.3,1,s.getZ(c)*.3);let o=new dt({side:2,roughness:.7,color:16777215});o.onBeforeCompile=c=>{c.uniforms.uT=Ot.uT,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying float gy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gy=position.y; vec4 gw=instanceMatrix*vec4(position,1.); transformed.x+=sin(uT*1.9+gw.x*.35+gw.z*.2)*.16*gy*gy; transformed.z+=cos(uT*1.4+gw.z*.4)*.09*gy*gy;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float gy;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.25,1.,clamp(gy*1.3,0.,1.));`)};let a={};for(let c of this.grass)Math.abs(c[0])<21&&c[1]>60&&c[1]<101||(a[Math.floor(c[0]/30)+"|"+Math.floor(c[1]/30)]||=[]).push(c);let l=new re;for(let c in a){let h=a[c],u=new gi(e,o,h.length);h.forEach(([d,f,p],g)=>{u.setMatrixAt(g,new Pe().compose(H(d,0,f),new Ut().setFromAxisAngle(H(0,1,0),g*2.4),H(p,p,p))),u.setColorAt(g,l.setRGB(.13,.14,.075).multiplyScalar(.6+.7*$t(d*.2+60,f*.2+200)))}),u.receiveShadow=!0,u.computeBoundingSphere(),u.layers.set(1),this.scene.add(u)}}lootSpots(){let e=(t,n,i)=>i.forEach(([s,o,a])=>this.addLoot(s,o,t,n,a||0));e("army","ammo",[[-147,6.4,.2],[-133,-6.3,0],[-101,6.6,1],[-86,-6.6,.3],[-41,28,.4],[-26,38,0],[-57,26,1.5],[-31,24,.6],[-49,38,.2]]),e("street","bag",[[-8.6,32,.3],[9,44,1],[-9,-14,0],[8.8,-30,.4],[-8.8,-66,1],[15,-47,0],[-30,6.2,.4],[26,-6.6,0],[54,6,.7],[-20,-80,.2],[22,-86,.5]]),e("street","crate",[[8.9,21.8,1.57],[-17,-47.8+4,0],[-26,12.8+2,.2],[44,-6.4,.1],[28,32,0]]),e("med","shelf",[[13.4,13.9,0],[18,17.3,0],[15,21.3,0],[20,23.1,0],[22.6,11.6,0]]),e("med","locker",[[21,25.5,le]]),e("fuel","crate",[[34,32.6,0],[46,32.4,.2],[52,21,1.5],[30,13,.3]]),e("garden","crate",[[24,-26,.3],[47,-34,1],[39,-49.6,0],[26,-57,.6],[46,-60,0]]),e("yard","crate",[[-45,-30,.3],[-26,-60.5,0],[-46.4,-55,1.5],[-22,-25,.2]]),this.addLoot(-43,-60.6,"army","ammo",0,4.6),this.addLoot(-30,-61,"med","bag",.4,4.6),e("metro","locker",[[78,-6.6,0],[94,-6.6,0],[113,-6.6,0]]),e("metro","ammo",[[127,-5.4,.3],[98.6,.2,0]]),e("church","crate",[[-13,-95,.2],[13,-98,.4],[13,-124,0],[-13,-146,.3]]);for(let t of this.loot)if(t.y>1){let n=this.cols.at(-1)}this.notes=[[-134.6,-2.4,"Corporal\u2019s log","Hour nine. The things on the wire are the ones we buried on Tuesday. They remember how gates work."],[21.6,20,"Pharmacist\u2019s note","They will not cross the violet lamps. If anyone still has flash powder and silver, there is your cure."],[84,-6,"Metro maintenance slip","Tunnel 3 is breathing. I know how that sounds. Warm air, in and out, every six seconds."],[-26,-36,"Child\u2019s drawing","Four people hold hands behind a fence. A fifth stands outside it, very tall, with a crown."],[43,-58,"Gardener\u2019s diary","They hunt by sound first. I lay in the long grass for two days and they walked past my hands."],[3,-146.4,"The Bishop\u2019s confession","He was under the altar before there was an altar. We were never his priests. We were his locks."]].map(([t,n,i,s])=>({x:t,z:n,t:i,b:s,got:!1}))}nav(){this.nx0=-182,this.nz0=-154,this.nw=320,this.nh=306,this.blk=new Uint8Array(this.nw*this.nh);for(let e of this.cols)this.stamp(e,1);this.fld=new Uint16Array(this.nw*this.nh).fill(65535),this.que=new Int32Array(this.nw*this.nh)}stamp(e,t){if(e.y0>1.6||e.y1<.5)return;let n=Math.hypot(e.hw,e.hd)+1;for(let i=Math.floor(e.x-n);i<=e.x+n;i++)for(let s=Math.floor(e.z-n);s<=e.z+n;s++){let o=i-this.nx0,a=s-this.nz0;if(o<0||a<0||o>=this.nw||a>=this.nh)continue;let[l,c]=this.loc(e,i+.5,s+.5);Math.abs(l)<e.hw+.34&&Math.abs(c)<e.hd+.34&&(this.blk[o+a*this.nw]=t)}}restamp(e,t){e.on=t,this.stamp(e,t?1:0)}flow(e,t,n=75){let i=this.nw,s=this.fld,o=this.que,a=this.blk;s.fill(65535);let l=Math.floor(e-this.nx0)+Math.floor(t-this.nz0)*i,c=0,h=0;s[l]=0,o[h++]=l;let u=[1,-1,i,-i];for(;c<h;){let d=o[c++],f=s[d];if(f>n)break;for(let p of u){let g=d+p;g<0||g>=s.length||s[g]!==65535||a[g]&&f>1||(s[g]=f+1,o[h++]=g)}}}dirTo(e,t,n){let i=this.nw,s=Math.floor(e-this.nx0),o=Math.floor(t-this.nz0),a=this.fld[s+o*i]??65535,l=0,c=0;a===65535&&(a=65534);for(let f=-1;f<2;f++)for(let p=-1;p<2;p++){if(!f&&!p)continue;let g=s+f+(o+p)*i,m=this.fld[g];if(m===void 0||m===65535||f&&p&&(this.blk[s+f+o*i]||this.blk[s+(o+p)*i]))continue;let x=m+(f&&p?.4:0);x<a&&(a=x,l=f,c=p)}if(!l&&!c)return!1;let h=s+l+.5+this.nx0-e,u=o+c+.5+this.nz0-t,d=Math.hypot(h,u)||1;return n.set(h/d,0,u/d),!0}inTall(e,t){return this.tall.some(n=>e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])}indoors(e,t){return this.roofs.findIndex(n=>e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])}};var Qc=class{constructor(){this.vol=.8,this.x=null,this.tension=0,this.beat=0}start(){if(this.x){this.x.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.x=new e;this.out=t.createGain(),this.out.gain.value=this.vol;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,this.out.connect(n).connect(t.destination);let i=t.createBuffer(1,t.sampleRate*3,t.sampleRate),s=i.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.nb=i;let o=t.createBuffer(2,t.sampleRate*2.6,t.sampleRate);for(let l=0;l<2;l++){let c=o.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=(Math.random()*2-1)*Math.pow(1-h/c.length,3.2)}this.rv=t.createConvolver(),this.rv.buffer=o,this.rvg=t.createGain(),this.rvg.gain.value=.22,this.rv.connect(this.rvg).connect(this.out);let a=(l,c,h,u="bandpass")=>{let d=t.createBufferSource();d.buffer=i,d.loop=!0;let f=t.createBiquadFilter();f.type=u,f.frequency.value=l,f.Q.value=c;let p=t.createGain();return p.gain.value=h,d.connect(f).connect(p).connect(this.out),d.start(0,Math.random()*2),{b:f,G:p}};this.rain1=a(3800,.4,.055),this.rain2=a(700,.5,.05),this.wind=a(240,1.6,.09),this.mus=t.createGain(),this.mus.gain.value=.5,this.mus.connect(this.out),this.mus.connect(this.rv),this.dr=[];for(let[l,c,h]of[[36.7,.1,"sawtooth"],[37,.1,"sawtooth"],[55,.05,"triangle"],[73.6,.03,"sawtooth"],[110.4,.012,"sawtooth"],[116.8,0,"sawtooth"]]){let u=t.createOscillator(),d=t.createGain(),f=t.createBiquadFilter();u.type=h,u.frequency.value=l,f.type="lowpass",f.frequency.value=180,d.gain.value=c,u.connect(f).connect(d).connect(this.mus),u.start(),this.dr.push({o:u,G:d,b:f,g:c})}}setVol(e){this.vol=e,this.out&&(this.out.gain.value=e)}at(e,t){if(!e||!t)return[1,0];let n=e.x-t.position.x,i=e.z-t.position.z,s=Math.hypot(n,i),o=t.matrixWorld.elements;return[et(1.15/(1+s*s*.012)),et((n*o[0]+i*o[2])/(s+2),-1,1)*.75]}node(e,t=.3){let n=this.x,i=n.createGain();if(e&&this.cam){let c=n.createPanner();c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=2,c.maxDistance=90,c.rolloffFactor=1.25,c.positionX?(c.positionX.value=e.x,c.positionY.value=e.y||1,c.positionZ.value=e.z):c.setPosition(e.x,e.y||1,e.z),i.connect(c),c.connect(this.out);let h=n.createGain();return h.gain.value=t,c.connect(h).connect(this.rv),i}let[s,o]=this.at(e,this.cam),a=n.createStereoPanner();i.gain.value=s,a.pan.value=o,i.connect(a),a.connect(this.out);let l=n.createGain();return l.gain.value=t,a.connect(l).connect(this.rv),i}noise(e,{f:t=1e3,f2:n,q:i=1,t:s=.2,g:o=.5,type:a="bandpass",a:l=.003,wet:c=.3,delay:h=0}={}){if(!this.x)return;let u=this.x,d=u.currentTime+h,f=u.createBufferSource(),p=u.createBiquadFilter(),g=u.createGain();f.buffer=this.nb,p.type=a,p.frequency.setValueAtTime(t,d),n&&p.frequency.exponentialRampToValueAtTime(n,d+s),p.Q.value=i,g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(o,d+l),g.gain.exponentialRampToValueAtTime(8e-4,d+s),f.connect(p).connect(g).connect(this.node(e,c)),f.start(d,Math.random()*2,s+.05)}tone(e,{f:t=100,f2:n,t:i=.3,g:s=.4,type:o="sine",a=.004,wet:l=.3,delay:c=0,vib:h=0}={}){if(!this.x)return;let u=this.x,d=u.currentTime+c,f=u.createOscillator(),p=u.createGain();if(f.type=o,f.frequency.setValueAtTime(t,d),n&&f.frequency.exponentialRampToValueAtTime(Math.max(1,n),d+i),h){let g=u.createOscillator(),m=u.createGain();g.frequency.value=h,m.gain.value=t*.25,g.connect(m).connect(f.frequency),g.start(d),g.stop(d+i)}p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(s,d+a),p.gain.exponentialRampToValueAtTime(8e-4,d+i),f.connect(p).connect(this.node(e,l)),f.start(d),f.stop(d+i+.05)}play(e,t){if(!this.x)return;let n=o=>this.noise(t,o),i=o=>this.tone(t,o),s=_e(.9,1.1);switch(e){case"shotgun":n({f:1800,f2:180,q:.4,t:.55,g:1.5,type:"lowpass",wet:.9}),i({f:130,f2:32,t:.35,g:1.2}),n({f:1500,t:.05,g:.3,delay:.42}),n({f:1100,t:.06,g:.3,delay:.56});break;case"carbine":n({f:3200,f2:400,q:.5,t:.28,g:1,type:"lowpass",wet:.8}),i({f:180,f2:45,t:.16,g:.7});break;case"pistol":n({f:2600,f2:500,q:.5,t:.2,g:.7,type:"lowpass",wet:.7}),i({f:210,f2:60,t:.12,g:.5});break;case"dry":n({f:3e3,q:6,t:.04,g:.35});break;case"reload":n({f:1700,q:5,t:.06,g:.35}),n({f:2400,q:6,t:.05,g:.3,delay:.16});break;case"swing":n({f:500*s,f2:1700*s,q:1.6,t:.2,g:.35,a:.06});break;case"flesh":n({f:700*s,f2:150,q:.7,t:.16,g:.95,type:"lowpass"}),i({f:120*s,f2:48,t:.13,g:.7}),n({f:2600,q:1.5,t:.07,g:.3});break;case"clang":i({f:1240*s,t:.4,g:.2,type:"triangle"}),i({f:2130*s,t:.3,g:.14,type:"square"}),n({f:4e3,q:2,t:.08,g:.5});break;case"step":n({f:420*s,f2:160,q:.8,t:.09,g:.16}),n({f:2600*s,q:1,t:.07,g:.05,delay:.015});break;case"heavy":i({f:70,f2:30,t:.3,g:.7}),n({f:260,q:.7,t:.16,g:.4});break;case"growl":i({f:78*s,f2:55,t:.8,g:.28,type:"sawtooth",vib:26,a:.1}),n({f:500,q:2,t:.7,g:.16,a:.1});break;case"alert":i({f:190*s,f2:95,t:.7,g:.4,type:"sawtooth",vib:34,a:.05}),n({f:1300,f2:500,q:2,t:.6,g:.35,a:.04});break;case"click":for(let o=0;o<6;o++)n({f:1900*s,q:9,t:.03,g:.4,delay:o*.055});break;case"knight":i({f:52,f2:40,t:1.1,g:.5,type:"sawtooth",vib:14,a:.15}),n({f:300,q:3,t:1,g:.4,a:.2});break;case"roar":i({f:95,f2:38,t:2,g:.9,type:"sawtooth",vib:21,a:.12,wet:1}),n({f:700,f2:200,q:.8,t:1.9,g:.8,a:.1,wet:1});break;case"die":i({f:240*s,f2:45,t:.9,g:.3,type:"sawtooth",vib:30}),n({f:3500,f2:900,q:.6,t:1.3,g:.22,a:.2});break;case"hurt":i({f:150*s,f2:95,t:.22,g:.4,type:"triangle"}),n({f:500,q:.8,t:.16,g:.5});break;case"loot":n({f:900,q:1.5,t:.14,g:.3}),n({f:1600,q:2,t:.1,g:.22,delay:.12});break;case"craft":for(let o=0;o<3;o++)n({f:1300+o*300,q:5,t:.07,g:.35,delay:o*.15});break;case"hammer":n({f:900,q:2,t:.1,g:.8}),i({f:220,f2:110,t:.08,g:.5});break;case"heal":n({f:1200,f2:2600,q:1,t:.4,g:.16,a:.1}),i({f:220,f2:330,t:.6,g:.12,a:.1});break;case"ui":i({f:420,t:.07,g:.1,type:"triangle"});break;case"quest":i({f:98,t:2,g:.35,type:"triangle",a:.02,wet:.9}),i({f:147,t:1.8,g:.2,type:"triangle",a:.05,wet:.9});break;case"level":i({f:196,t:1.3,g:.22,type:"triangle",wet:.9}),i({f:294,t:1.5,g:.18,type:"triangle",delay:.12,wet:.9});break;case"purge":i({f:900,f2:90,t:1.1,g:.5,wet:1}),i({f:1810,f2:1200,t:1.4,g:.16,type:"triangle",wet:1}),n({f:6e3,f2:700,q:.5,t:.8,g:1,wet:.9});break;case"fuse":n({f:5e3,q:1,t:1,g:.2});break;case"fence":for(let o=0;o<3;o++)n({f:2700*s+o*400,q:7,t:.2,g:.4,delay:o*.03});break;case"break":n({f:1400,f2:180,q:.5,t:.7,g:1.1,wet:.6}),n({f:3e3,q:5,t:.5,g:.5});break;case"engine":for(let o=0;o<3;o++)n({f:160,q:2,t:.3,g:.8,delay:o*.45});break;case"bell":for(let[o,a]of[[220,.5],[447,.3],[661,.18],[905,.1]])i({f:o,t:4,g:a,wet:1});break;case"thunder":n({f:260,f2:50,q:.4,t:4,g:.9,type:"lowpass",a:.08,wet:.8});break;case"slam":i({f:80,f2:22,t:.8,g:1.3}),n({f:500,f2:70,q:.5,t:.9,g:1.2,type:"lowpass",wet:.8});break;case"radio":n({f:2200,q:2,t:.22,g:.13}),i({f:1150,t:.05,g:.05,type:"square",delay:.2});break;case"sense":i({f:65,f2:130,t:1.1,g:.4,a:.25,wet:1}),n({f:300,f2:2200,q:2,t:.9,g:.13,a:.5});break;case"heart":i({f:58,f2:38,t:.13,g:.6,wet:0}),i({f:52,f2:34,t:.13,g:.45,delay:.17,wet:0});break;case"spot":i({f:330,f2:466,t:.45,g:.16,type:"sawtooth"});break;case"flareup":n({f:3500,q:.5,t:1.6,g:.45,a:.05});break}}tick(e,{cam:t,danger:n=0,inside:i=!1,gen:s=null,hp:o=1}){if(!this.x)return;this.cam=t,t.updateMatrixWorld();let a=this.x.listener,l=t.matrixWorld.elements,c=t.position;a.positionX?(a.positionX.value=c.x,a.positionY.value=c.y,a.positionZ.value=c.z):a.setPosition(c.x,c.y,c.z);let h=-l[8],u=-l[9],d=-l[10],f=l[4],p=l[5],g=l[6];a.forwardX?(a.forwardX.value=h,a.forwardY.value=u,a.forwardZ.value=d,a.upX.value=f,a.upY.value=p,a.upZ.value=g):a.setOrientation(h,u,d,f,p,g),this.tension+=(n-this.tension)*(1-Math.exp(-e*.9));let m=this.x.currentTime,x=this.tension,y=(b,M)=>b.setTargetAtTime(M,m,.3);y(this.rain1.G.gain,i?.008:.055),y(this.rain2.G.gain,.05),y(this.rvg.gain,i?.55:.2),y(this.wind.b.frequency,200+Math.sin(m*.23)*90+Math.sin(m*.61)*50),this.dr.forEach((b,M)=>{y(b.b.frequency,130+x*620),M>2&&y(b.G.gain,b.g+(M===5?.028:.022)*x)}),y(this.mus.gain,.4+x*.35),this.beat-=e,x>.25&&this.beat<=0&&(this.beat=60/(84+x*46)/(x>.7?2:1),this.bn=(this.bn||0)+1,this.tone(null,{f:this.bn%4===1?62:49,f2:30,t:.28,g:.28+x*.4,wet:.3}),x>.55&&this.bn%2===0&&this.noise(null,{f:5200,q:.8,t:.05,g:.05}),x>.6&&this.bn%8===5&&this.noise(null,{f:900,q:7,t:.4,g:.22,wet:.8})),s&&(this.gt=(this.gt||0)-e,this.gt<=0&&(this.gt=.09,this.tone(s,{f:74,f2:58,t:.08,g:.09,type:"square",wet:.05}))),o<.3&&o>0&&(this.ht=(this.ht||0)-e,this.ht<=0&&(this.ht=.85,this.play("heart")))}};var ai={wood:["Timber",8,"M3 17l12-12 4 4L7 21z"],scrap:["Scrap",12,"M4 8l8-4 8 4-2 9-6 4-7-4z"],cloth:["Cloth",8,"M5 5h14l-2 5 2 4-3 5H7l-3-6 2-4z"],alcohol:["Spirits",4,"M10 3h4v5l3 4v9H7v-9l3-4z"],powder:["Powder",8,"M6 9h12l2 11H4zM9 4h6v4H9z"],silver:["Silver",4,"M12 3l7 7-7 11-7-11z"],fuel:["Fuel",2,"M5 6h9l5 4v11H5zM8 3h5v2H8z"],parts:["Machine parts",4,"M12 3l2 3 4-1 0 4 3 3-3 2 0 4-4-1-2 4-2-4-4 1 0-4-3-2 3-3 0-4 4 1z"],shells:["Shells",12,"M7 9h4v10H7zM13 9h4v10h-4zM7 5h4v3H7zM13 5h4v3h-4z"],rounds:["Rifle rounds",40,"M6 10l2-5 2 5v10H6zM14 10l2-5 2 5v10h-4z"],medkit:["Field dressing",3,"M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"],purge:["Purge charge",3,"M12 7a7 7 0 110 14 7 7 0 010-14zM11 2h2v4h-2z"]},Nm=[["shells",4,{scrap:1,powder:1}],["rounds",12,{scrap:1,powder:1}],["medkit",1,{cloth:2,alcohol:1}],["purge",1,{alcohol:1,powder:2,silver:1}]],od={axe1:["Honed axes","Axe damage +25%",{scrap:6,parts:1}],axe2:["Weighted axes","Axe damage +25%, and heavy blows stagger faster",{scrap:10,parts:2,silver:1},"axe1"],choke:["Shotgun choke","Tighter spread, damage +20%",{scrap:5,parts:2}],coat:["Plated coat","Damage taken -20%",{cloth:6,scrap:6}],bag:["Bigger satchel","Four more satchel slots",{cloth:6,scrap:2}]},Ea={steady:["Ranger","Steady hands","Firearm damage +20%"],deadeye:["Ranger","Dead eye","Headshots break poise"],quick:["Ranger","Quick loader","Reload 40% faster"],edge:["Berserker","Bloody edge","Axe damage +20%"],feast:["Berserker","Grim resolve","Finishers restore 25 health"],lungs:["Berserker","Iron lungs","Stamina +40%"],soft:["Shade","Soft step","You make half the noise"],ghost:["Shade","Ghost","Enemies notice you 35% slower"],reaper:["Shade","Reaper","Longer reach for leaping and silent kills"]},Fm={army:{shells:[2,4,3],rounds:[6,14,2],powder:[1,3,3],parts:[1,1,2],scrap:[2,3,2]},street:{cloth:[1,3,3],alcohol:[1,1,2],scrap:[1,3,3],shells:[1,2,2],wood:[2,3,2]},med:{medkit:[1,1,2],cloth:[2,3,3],alcohol:[1,2,3],silver:[1,1,2]},fuel:{fuel:[1,1,2],parts:[1,2,3],scrap:[2,4,3]},garden:{wood:[2,4,3],silver:[1,2,3],powder:[1,2,2],cloth:[1,2,1]},yard:{wood:[2,4,3],shells:[1,3,2],parts:[1,2,2],scrap:[2,3,2]},metro:{rounds:[10,18,3],parts:[1,2,2],silver:[1,2,2],powder:[2,3,2]},church:{shells:[3,5,3],rounds:[10,18,3],medkit:[1,1,2],powder:[2,3,1]}},Um={fuel:[{fuel:1},{fuel:1,parts:1},{parts:1}],army:[{shells:2},{parts:1},{powder:2},{parts:1}],church:[{purge:2},{purge:1,shells:4},{purge:2},{medkit:1}],garden:[{silver:2},{silver:1}],metro:[{silver:1},{rounds:10}]},Om={thrall:{name:"Thrall",hp:62,sp:2.7,dmg:11,poise:26,reach:1.75,xp:18,atk:["clawR","clawL"],cd:1.35,r:.36},ripper:{name:"Ripper",hp:135,sp:5.1,dmg:18,poise:60,reach:1.9,xp:40,atk:["clawR","lunge","clawL"],cd:1.05,r:.46,scale:1.06},stalker:{name:"Stalker",hp:92,sp:5.7,dmg:14,poise:30,reach:1.9,xp:45,atk:["clawL","clawR"],cd:1,r:.38},screamer:{name:"Screamer",hp:80,sp:3.4,dmg:8,poise:35,reach:1.8,xp:55,atk:["clawR"],cd:1.4,r:.38,scale:1.08},knight:{name:"Dread Knight",hp:430,sp:2.5,dmg:31,poise:130,reach:2.7,xp:130,atk:["sweep","sweepL"],cd:1.5,r:.6,scale:1.2,armor:1},warlord:{name:"The Warlord",hp:3e3,sp:3.4,dmg:36,poise:420,reach:5.2,xp:900,atk:["sweep","sweepL","slam"],cd:1.7,r:1.4,scale:2.35,armor:1}},ad={spikes:["Spike trap",{wood:4,scrap:3},"Cuts and slows anything that crosses it"],sentry:["Sentry gun",{parts:3,scrap:5},"Fires on its own. Needs the generator"],uv:["Violet lamp",{parts:2,silver:1,scrap:2},"Burns vampires in its beam. Needs the generator"]},Bm=[["thrall",-139,-2,0,1],["thrall",-111,-.4,0,1],["thrall",-93,2,0],["thrall",-91,0,0,1],["thrall",-73,3,0],["thrall",2,-20,0],["thrall",-3,3,0,1],["thrall",6,22,0],["thrall",-34,3,0],["thrall",32,0,0],["ripper",2,-36,0],["thrall",-4,-60,0],["thrall",-30,26,0],["thrall",-44,21,0,1],["thrall",-52,36,0],["ripper",-38,37,0],["thrall",38,21,0],["thrall",45,28,0],["thrall",31,27,0],["screamer",50,24,1],["thrall",14,23.7,0],["thrall",20,18.8,0],["thrall",-40,-31,0,1],["thrall",-33,-35,0,1],["thrall",-29,-45,0,1],["thrall",-40,-39,0,1],["thrall",-31,-28,0,1],["thrall",-37,-52,0],["ripper",-34,-47,0],["stalker",33,-30,0],["thrall",28,-44,0],["thrall",42,-36,0],["stalker",46,-52,1],["stalker",25,-58,1],["thrall",71,-3,0,1],["thrall",85,-2,0,1],["ripper",95,-2,0],["thrall",109,-2.4,0,1],["thrall",116,0,0,1],["stalker",121,-3,0],["ripper",112,.6,1],["knight",0,-79,1],["thrall",-13,-84,1],["thrall",12,-78,1],["ripper",18,-84,2],["knight",-34,4,2],["ripper",6,10,2]],G_=[{thrall:15,ripper:2,screamer:1},{thrall:17,ripper:6,stalker:3,screamer:2,knight:1},{thrall:18,ripper:9,stalker:5,screamer:3,knight:2}],km=r=>{if(r<3)return G_[r];let e=r-2;return{thrall:18+e*3,ripper:9+e*2,stalker:5+e*2,screamer:3+e,knight:2+e}};var Bt=H(),Tn=H(),Je=H(),$c=class{init(e,t,n,i,s=1){this.G=e,this.p=H(n,0,i),this.c=new dr(t,s),e.g.scene.add(this.c.root),this.v=H(),this.yaw=_e(6.28),this.sp=0,this.t=_e(10),this.sync()}sync(){this.c.root.position.copy(this.p),this.c.root.rotation.y=this.yaw}go(e,t,n,i=!0,s=7){t*=this.buff||1;let o=1-Math.exp(-9*n);this.v.x+=(e.x*t-this.v.x)*o,this.v.z+=(e.z*t-this.v.z)*o,i&&t>.1&&(e.x||e.z)&&(this.yaw=or(this.yaw,Math.atan2(e.x,e.z),s*n))}stop(e){let t=Math.exp(-10*e);this.v.x*=t,this.v.z*=t}step(e,t,n=.45){let i=this.G.W,s=this.p.x,o=this.p.z;this.p.x+=this.v.x*e,this.p.z+=this.v.z*e,this.hitCol=i.resolve(this.p,t,n);let a=i.floor(this.p.x,this.p.z,this.p.y);this.p.y=this.p.y>a+.02?Math.max(a,this.p.y-(this.vy=Math.min((this.vy||0)+18*e,16))*e):(this.vy=0,ft(this.p.y,a,14,e)),this.sp=Math.hypot(this.p.x-s,this.p.z-o)/Math.max(e,.001)}face(e,t,n=6){this.yaw=or(this.yaw,Math.atan2(e.x-this.p.x,e.z-this.p.z),n*t)}dispose(){this.G.g.scene.remove(this.c.root),this.c.dispose()}},eh=class extends $c{constructor(e,t,n,i,s={}){super(),this.k=t;let o=this.D=Om[t];this.init(e,t==="screamer"?"thrall":t,n,i,(o.scale||1)*(t==="warlord"?1:_e(.95,1.05))),this.hp=o.hp*(s.hpx||1),this.poise=o.poise,this.st=s.st||"idle",this.aw=0,this.hunting=!1,this.cd=_e(.5,1.5),this.home=H(n,0,i),this.feed=s.feed,this.id=s.id,this.side=s.side,this.r=o.r,this.los=!1,this.lt=_e(.2),this.wp=null,this.vis=!0,this.stT=0,this.goal=null,this.burn=0,this.phase=0,t==="stalker"&&!s.side&&!s.free&&this.cling()}cling(){let e=this.G.W,t=null;for(let n=0;n<8;n++){let i=n*Math.PI/4,s=H(this.p.x+Math.sin(i)*12,3.4,this.p.z+Math.cos(i)*12),o=e.ray(H(this.p.x,3.4,this.p.z),s);o<1&&e.rayHit.y1>5&&(!t||o<t.t)&&(t={t:o,a:i})}t&&(this.st="cling",this.p.set(this.p.x+Math.sin(t.a)*(t.t*12-.45),2.9,this.p.z+Math.cos(t.a)*(t.t*12-.45)),this.yaw=t.a+Math.PI)}target(){let e=this.G,t=e.P,n=e.P.dead?1e9:At(this.p,e.P.p)*.8+Math.abs(e.P.p.y-this.p.y)*2;for(let i of e.allies)if(i.on&&!i.down){let s=At(this.p,i.p);s<n&&(n=s,t=i)}return t}alert(e=!0){if(!(this.hunting||this.dead)&&(this.hunting=!0,this.aw=1,this.st!=="cling"&&this.st!=="siege"&&(this.st="hunt"),e)){this.G.a.play(this.k==="stalker"?"click":this.k==="knight"?"knight":"alert",this.p);for(let t of this.G.foes)t!==this&&!t.dead&&!t.hunting&&At(t.p,this.p)<11&&(t.aw=Math.max(t.aw,.7),t.wp=this.G.P.p.clone(),t.st==="idle"&&(t.st="sus"))}}hear(e,t){if(this.hunting||this.dead||this.st==="siege")return;let n=this.p.distanceTo(e);n>t||(n<t*.45?(this.aw=1,this.alert()):(this.aw=Math.max(this.aw,.55),this.wp=e.clone(),this.st==="idle"&&(this.st="sus"),this.stT=0))}see(e){let t=this.G,n=t.P,i=this.dist;this.lt-=e,this.lt<=0&&(this.lt=.18,Bt.copy(this.p),Bt.y+=1.5,Tn.copy(n.p),Tn.y+=n.crouch>.5?.8:1.4,this.los=i<34&&t.W.ray(Bt,Tn)>=1);let s=this.k==="stalker"?20:17;n.crouch>.5&&(s*=.62),n.hid&&(s=3.2),n.torch&&(s*=1.3),this.feed&&(s*=.7);let o=Math.abs(fn(this.yaw,Math.atan2(n.p.x-this.p.x,n.p.z-this.p.z))),a=!n.dead&&this.los&&i<s&&(o<1.05||i<1.4&&n.crouch<.5);return a?(this.aw+=e*((1-i/s)*2.4+.35)*(t.S.sk.ghost?.65:1),this.aw>.45&&this.st==="idle"&&(this.st="sus",this.stT=0),this.wp=n.p.clone(),this.aw>=1&&this.alert()):this.aw=Math.max(0,this.aw-e*.14),a}attack(e,t){this.atk={n:e,tr:ls[e],h:0,T:t},this.c.play(e,{speed:this.k==="thrall"?1.05:1.15}),this.st0=this.st,Math.random()<.5&&this.G.a.play(this.D.armor?"knight":"growl",this.p)}strike(e,t){let n=this.G,i=this.D;if(e==="slam"){this.shock(7.5,i.dmg);return}if(n.a.play("swing",this.p),t.structure){t.structure(i.dmg*(this.k==="thrall"?.9:.75));return}let s=i.reach*(e==="lunge"?1.2:1)+.3;for(let o of[n.P,...n.allies]){if(o.dead||o.down||o.on===!1)continue;At(this.p,o.p)<s&&Math.abs(o.p.y-this.p.y)<1.6&&Math.abs(fn(this.yaw,Math.atan2(o.p.x-this.p.x,o.p.z-this.p.z)))<(i.armor?1.25:.85)&&o.hurt(i.dmg*(e==="lunge"?1.2:1)*_e(.85,1.15)*(n.director?.enemyBuff()||1),this)}}shock(e,t){let n=this.G;n.a.play("slam",this.p),n.shake=.6,Bt.set(this.p.x+Math.sin(this.yaw)*2.4,.1,this.p.z+Math.cos(this.yaw)*2.4),n.g.puff(Bt,60,{c:[.2,.17,.14],a:.5,sp:9,s:.22,life:.9,g:5,up:.3,grow:.6}),n.g.sparks(Bt,30);for(let i of[n.P,...n.allies])!i.dead&&!i.down&&i.on!==!1&&At(Bt,i.p)<e&&i.p.y<1.2&&i.hurt(t*(1-At(Bt,i.p)/e*.5)*(n.director?.enemyBuff()||1),this,!0)}hurt(e,t={}){if(this.dead)return;let n=this.G,i=this.D,s=1;if(i.armor&&this.st!=="stag"&&t.dir){let o=Math.abs(fn(this.yaw,Math.atan2(-t.dir.x,-t.dir.z)))<1.2;t.type==="gun"?s=t.head?.85:.42:t.type==="axe"&&o&&(s=.5),s<1&&(n.a.play("clang",this.p),n.g.sparks(t.at||this.c.world("chest"),12))}if(e*=s,this.hp-=e,this.c.u.uFlash.value.setRGB(...this.k==="warlord"?[.035,.005,.003]:[.16,.02,.01]),this.fl=.12,t.type!=="burn"&&(this.poise-=(t.poise||e)*(s<1?.7:1),(s===1||Math.random()<.4)&&(n.a.play("flesh",this.p),n.g.blood(t.at||this.c.world("chest"),t.dir,t.big?34:16))),!this.hunting&&this.st!=="siege"&&this.alert(),this.hp<=0)return this.die(t);this.poise<=0&&this.st!=="stag"&&!this.air?(this.poise=i.poise,this.st1=this.st==="siege"?"siege":"hunt",this.st="stag",this.stT=this.k==="warlord"?3.2:i.armor?2.8:2,this.atk=null,this.c.act=null):!i.armor&&t.type!=="burn"&&!this.atk?(this.c.play("hit"),this.v.addScaledVector(t.dir||H(),2.2)):!i.armor&&t.type==="axe"&&this.atk&&(e>60||Math.random()<.3)&&(this.atk=null,this.c.play("hit"),this.cd=.7)}die(e={}){let t=this.G;this.dead=!0,this.dt=0,this.atk=null,this.c.act=null,this.c.fallDir=e.dir&&Math.cos(Math.atan2(e.dir.x,e.dir.z)-this.yaw)>0?-1:1,e.dir&&this.v.copy(e.dir).multiplyScalar(this.D.armor?1:3),this.v.y=0,t.a.play(this.k==="warlord"?"roar":"die",this.p),t.killed(this,e)}update(e){let t=this.G,n=t.P,i=t.W,s=this.D,o=this.c;if(this.buff=t.director?.enemyBuff()||1,this.t+=e,this.dist=this.p.distanceTo(n.p),this.fl>0&&(this.fl-=e)<=0&&o.u.uFlash.value.setRGB(0,0,0),this.dead){this.dt+=e,this.stop(e*.5),this.step(e,this.r*.5),o.update(e,{dead:1});let u=this.k==="warlord"?3.5:1.5,d=this.k==="warlord"?2:.9;this.dt>d&&(o.u.uDis.value=(this.dt-d)/u,Math.random()<e*40&&t.g.puff(o.world(qn(["chest","hips","head","thighL"])),1,{c:[3,.7,.1],sp:.7,up:2,g:-1,s:.018,life:1.2,j:.2})),this.sync(),this.dt>d+u&&(this.gone=!0);return}let a=this.dist>58;if(o.root.visible=!a||this.st==="siege"&&this.dist<80,this.vis=!a,a&&this.st!=="siege"&&!this.hunting)return;let l={alert:this.hunting||this.st==="siege"};if(this.cd-=e,this.burn>0&&(this.burn-=e,this.hp-=14*e,Math.random()<e*20&&t.g.puff(o.world("chest"),1,{c:[1.6,.5,4],sp:1,up:1.5,g:-1,s:.03,life:.6,j:.25}),this.hp<=0))return this.die();if(this.air){let u=this.air;u.t+=e/u.d;let d=Math.min(1,u.t);if(this.p.lerpVectors(u.a,u.b,d),this.p.y+=Math.sin(d*Math.PI)*u.h,l.air=1,d>=1){if(this.air=null,this.cd=.5,this.v.set(0,0,0),i.resolve(this.p,this.r),this.k==="warlord")this.shock(6.5,s.dmg*.9);else if(t.a.play("step",this.p),!u.safe){for(let f of[n,...t.allies])if(!f.dead&&!f.down&&f.on!==!1&&this.p.distanceTo(f.p)<1.7){f.hurt(s.dmg*1.3,this);break}}}o.update(e,l),this.sync();return}if(this.locked){this.stop(e),l.stag=1,o.update(e,l),this.sync();return}if(this.st==="stag"){this.stT-=e,this.stop(e),this.step(e,this.r),l.stag=1,this.stT<=0&&(this.st=this.st1||"hunt",this.cd=.4),o.update(e,l),this.sync();return}if(this.atk){let u=this.atk,d=o.act,f=u.T;if(!d||d.n!==u.n)this.atk=null,this.cd=s.cd*_e(.7,1.3);else{let p=u.tr.hit[0];d.t<p-.12&&this.face(f.p,e,s.armor?2.6:5),d.t>p-.25&&d.t<p&&!f.structure&&At(this.p,f.p)>s.reach*.55?(this.v.x=Math.sin(this.yaw)*(u.tr.push||2)*(o.scale>2?1.8:1),this.v.z=Math.cos(this.yaw)*(u.tr.push||2)*(o.scale>2?1.8:1)):this.stop(e),!u.h&&d.t>=p&&(u.h=1,this.strike(u.n,f))}this.step(e,this.r,this.k==="warlord"?2.4:.45),o.update(e,l),this.sync();return}let c=!this.hunting&&this.st!=="siege"?this.see(e):!1,h=0;switch(Je.set(0,0,0),this.st){case"cling":l.cling=1,this.hunting&&this.dist<13&&this.los!==!1?(this.leap(n.p,!1),this.st="hunt"):this.hunting&&(this.leap(Bt.copy(this.p).setY(0).add(H(Math.sin(this.yaw)*2,0,Math.cos(this.yaw)*2)),!0),this.st="hunt"),o.update(e,l),this.sync();return;case"idle":if(this.feed){l.crouch=1;break}this.stT-=e,this.stT<=0&&(this.stT=_e(3,8),this.wp=Math.random()<.6?H(this.home.x+_e(-5,5),0,this.home.z+_e(-5,5)):null),this.wp&&At(this.p,this.wp)>.6&&(Je.subVectors(this.wp,this.p).setY(0).normalize(),h=s.armor?1.1:.8,this.hitCol&&(this.wp=null));break;case"sus":this.stT+=e,c?this.face(n.p,e,3):this.wp&&At(this.p,this.wp)>1&&this.stT>.7&&(Je.subVectors(this.wp,this.p).setY(0).normalize(),h=s.sp*.5,this.hitCol&&(this.stT+=e*4)),(this.stT>9||this.aw<=0)&&(this.st="idle",this.stT=0,this.wp=null);break;case"hunt":h=this.hunt(e);break;case"siege":h=this.siege(e);break}if(!this.air){for(let u of t.foes)if(u!==this&&!u.dead&&!u.air&&u.vis){let d=this.p.x-u.p.x,f=this.p.z-u.p.z,p=Math.hypot(d,f),g=this.r+u.r+.12;if(p<g&&p>.001){let m=(g-p)*(u.D.armor&&!s.armor?1:.5);this.p.x+=d/p*m*Math.min(1,e*10),this.p.z+=f/p*m*Math.min(1,e*10)}}this.slow>0&&(this.slow-=e,h*=.4),h?this.go(Je,h,e,!this.strafe):this.stop(e),this.strafe&&(this.face(this.strafe,e),l.rel=fn(this.yaw,Math.atan2(this.v.x,this.v.z))),this.strafe=null,this.step(e,this.r,this.k==="warlord"?2.4:.45),l.speed=this.sp,o.update(e,l),o.step&&this.dist<24&&t.a.play(s.armor?"heavy":"step",this.p),this.k==="warlord"&&o.step&&(t.shake=Math.max(t.shake,.12)),this.sync(),Math.random()<e*.05&&this.dist<26&&t.a.play(this.k==="stalker"?"click":"growl",this.p)}}leap(e,t,n=1.6){let i=this.p.clone(),s=H(e.x,0,e.z),o=i.distanceTo(s);t||s.lerp(H(i.x,0,i.z),Math.min(.12,.7/o)),s.y=this.G.W.floor(s.x,s.z,e.y||0),this.air={a:i,b:s,t:0,d:et(o/13,.45,1.1),h:n,safe:t},this.face(e,1,50),this.G.a.play(this.k==="warlord"?"roar":"alert",this.p)}path(e,t){let n=this.G.W;if(Bt.copy(this.p),Bt.y+=.9,Tn.copy(e.p),Tn.y+=.9,this.pt=(this.pt||0)-t,this.pt<=0&&(this.pt=.25,this.clear=n.ray(Bt,Tn,!0)>=1),this.clear?Je.subVectors(e.p,this.p).setY(0).normalize():n.dirTo(this.p.x,this.p.z,Je)||Je.subVectors(e.p,this.p).setY(0).normalize(),this.hitCol&&Math.sin(this.t*1.3)>.2){let i=Je.x;Je.x=Je.x*.6-Je.z*.8,Je.z=Je.z*.6+i*.8}}hunt(e){let t=this.G,n=this.D,i=this.target(),s=At(this.p,i.p),o=Math.abs(i.p.y-this.p.y);if(this.k==="warlord")return this.boss(e,i,s);if(this.path(i,e),i===t.P&&t.P.dead)return 0;if(this.k==="screamer"&&this.clear&&s>7&&s<24&&this.cd<=0&&t.token(this))return this.cd=6,this.c.play("roar",{speed:1.8}),t.a.play("alert",this.p),t.noise(24,this.p),t.ui.toast("Screamer is calling the horde"),n.sp*.25;if(o<1.4&&s<n.reach+(this.k==="ripper"?.1:0)&&this.cd<=0&&t.token(this))return this.attack(this.k==="ripper"?qn(["clawR","clawL"]):qn(n.atk),i),0;if(this.k==="ripper"&&this.clear&&s>2.6&&s<4.6&&this.cd<=0&&o<1&&t.token(this))return this.attack("lunge",i),0;if(this.k==="stalker"&&this.clear&&s>4&&s<10&&this.cd<=-.4&&t.token(this))return this.leap(i.p,!1),0;if(this.cd>0&&s<4&&this.k!=="thrall"){this.strafe=i.p;let a=Math.sin(this.t*.7+this.home.x)>0?1:-1,l=Je.x,c=Je.z,h=s<2.7?-.7:.1;return Je.set(l*h-c*a,0,c*h+l*a).normalize(),n.sp*.42}return s<n.reach*.72?(this.face(i.p,e),0):(this.dist>75&&this.st!=="siege"&&(this.hunting=!1,this.st="idle",this.aw=0),n.sp*(this.k==="thrall"&&s>9?1.15:1))}boss(e,t,n){let i=this.G,s=this.hp/this.D.hp;if(this.phase<2&&s<[.68,.35][this.phase])return this.phase++,this.c.play("roar"),this.atk={n:"roar",tr:{hit:[9]},h:1,T:t},i.a.play("roar",this.p),i.shake=.5,i.ui.say("INES",this.phase===1?"He is calling them. Watch your back!":"He is bleeding. Do not let up!"),i.bossAdds(this.phase),0;if(this.path(t,e),this.cd<=0){if(n<5.4)return this.attack(qn(this.D.atk),t),0;if(n>8.5&&Math.random()<e*1.4)return this.leap(t.p,!1,4.2),0}return n<3.4?(this.face(t.p,e,2.5),0):this.D.sp*(1+(1-s)*.45)}siege(e){let t=this.G,n=t.W,i=this.D,s=this.target(),o=At(this.p,s.p),a=t.inside(this.p);if(o<(a?11:6.5)&&(Bt.copy(this.p),Bt.y+=1,Tn.copy(s.p),Tn.y+=1,this.pt2=(this.pt2||0)-e,this.pt2<=0&&(this.pt2=.3,this.cl2=n.ray(Bt,Tn,!0)>=1),this.cl2))return this.hunt(e);if(a){let g=n.gen,m=H(g.x,0,g.z);if(At(this.p,m)<2.1)return this.cd<=0&&this.attack(qn(i.atk),{p:m,structure:x=>t.hitGen(x)}),this.face(m,e),0;if(Je.subVectors(m,this.p).setY(0).normalize(),this.hitCol){let x=Je.x,y=this.home.x>0?1:-1;Je.x=Je.x*.3-Je.z*y,Je.z=Je.z*.3+x*y}return i.sp}if(!this.seg||(this.t2=(this.t2||0)-e)<=0){this.t2=3;let g=1e9;for(let m of n.segs){let x=At(this.p,m)-(m.broken||m.open?14:0)+_e(3);x<g&&(g=x,this.seg=m)}this.off??=_e(-1,1)}let c=this.seg,h=c.L*.42*this.off,u=Math.abs(c.nx)>.5,d=c.broken||c.open,f=H(c.x+(u?0:h*(d?.5:1))+c.nx*(d?-3:.3),0,c.z+(u?h*(d?.5:1):0)+c.nz*(d?-3:.3)),p=At(this.p,f);if(!d){if(this.k==="stalker"&&p<5.5&&this.cd<=0)return this.leap(H(this.p.x-c.nx*9,0,this.p.z-c.nz*9),!0,4.2),0;if(p<.95+this.r)return this.cd<=0&&this.attack(qn(i.atk),{p:f,structure:g=>t.hitSeg(c,g,this)}),this.face(H(this.p.x-c.nx,0,this.p.z-c.nz),e),0}if(Je.subVectors(f,this.p).setY(0).normalize(),this.hitCol&&this.hitCol!==c.col){let g=Je.x,m=this.off>0?1:-1;Je.x=Je.x*.5-Je.z*m,Je.z=Je.z*.5+g*m}return i.sp*(this.k==="thrall"?1.05:.85)}},Aa=class extends $c{constructor(e,t,n,i){super(),this.k=t,this.name=t==="mara"?"Mara":"Cole",this.init(e,t,n,i),this.hp=this.max=150,this.on=!1,this.met=!1,this.cd=1,this.gun=Ta(t==="mara"?"carbine":"shotgun"),e.g.scene.add(this.gun),this.r=.34,this.post=t==="mara"?H(-4.5,0,69):H(4.5,0,69),this.shotT=0,this.wait=H(n,0,i)}hurt(e){this.down||(this.hp-=e*.7,this.G.g.blood(this.c.world("chest"),null,8),this.hp<=0?(this.down=!0,this.dT=30,this.hp=0,this.G.ui.say(this.name.toUpperCase(),qn(["I am down! Get over here!","I can\u2019t stand. Help me!"]))):this.c.act||this.c.play("hit"))}up(){this.down=!1,this.hp=this.max*.6}update(e){let t=this.G,n=t.P,i=t.W,s=this.c;this.t+=e,this.cd-=e;let o={},a=this.p.distanceTo(n.p);if(s.root.visible=this.gun.visible=a<70&&this.show!==!1,!s.root.visible&&!this.on)return;if(this.down){o.down=1,this.stop(e),this.dT-=e,this.dT<=0&&(this.up(),t.ui.say(this.name.toUpperCase(),"Still breathing. Keep moving.")),this.gun.visible=!1,s.update(e,o),this.sync();return}this.hp=Math.min(this.max,this.hp+e*(t.S.night?1.2:4));let l=null,c=24;if(this.on||a<14)for(let f of t.foes){if(f.dead||!f.vis||!(f.hunting||f.st==="siege"||f.st==="stag"))continue;let p=this.p.distanceTo(f.p)-(f.st==="stag"?-4:0);p<c&&(c=p,l=f)}l&&(this.lt=(this.lt||0)-e,this.lt<=0&&(this.lt=.25,Bt.copy(this.p),Bt.y+=1.5,Tn.copy(l.p),Tn.y+=1.2,this.los=i.ray(Bt,Tn)>=1),this.los||(l=null));let h=0;Je.set(0,0,0);let u=!this.on||this.holdP||t.S.night&&t.inside(n.p),d=this.on?this.holdP||(u?this.post:null):this.wait;if(d){let f=At(this.p,d);if(f>1){if(Je.subVectors(d,this.p).setY(0).normalize(),h=f>4?4.6:2.4,this.hitCol){let p=Je.x;Je.x=Je.x*.4-Je.z,Je.z=Je.z*.4+p}f>40&&this.on&&this.p.copy(d)}}else{let f=At(this.p,n.p),p=this.k==="mara"?1:-1;if(f>26||Math.abs(n.p.y-this.p.y)>3&&f>12){let g=H(n.p.x-Math.sin(t.yaw)*5+p,0,n.p.z-Math.cos(t.yaw)*5);i.blk[Math.floor(g.x-i.nx0)+Math.floor(g.z-i.nz0)*i.nw]||(this.p.copy(g),this.p.y=i.floor(g.x,g.z,n.p.y))}f>3.6||f>2.6&&n.sp>2?(Bt.copy(this.p),Bt.y+=.8,Tn.copy(n.p),Tn.y+=.8,i.ray(Bt,Tn,!0)>=1?Je.set(n.p.x-this.p.x+Math.cos(t.yaw)*p*1.4,0,n.p.z-this.p.z-Math.sin(t.yaw)*p*1.4).normalize():i.dirTo(this.p.x,this.p.z,Je),h=f>7?5.6:n.crouch>.5?1.9:Math.max(2.6,n.sp)):f<1.1&&(Je.subVectors(this.p,n.p).setY(0).normalize(),h=1.5)}if(o.crouch=!t.S.night&&n.crouch>.5&&!l?1:0,l){h*=.6;let f=this.p.distanceTo(l.p)<1.9;h?this.go(Je,h,e,!1):this.stop(e),this.face(l.p,e,9),o.aim=1,f&&!l.D.armor&&(Je.subVectors(this.p,l.p).setY(0).normalize(),this.go(Je,2.6,e,!1)),Bt.copy(this.p),Bt.y+=1.45;let p=l.c.world("chest",Tn);if(o.pitch=Math.atan2(p.y-Bt.y,At(p,Bt)),o.rel=fn(this.yaw,Math.atan2(this.v.x,this.v.z)),this.cd<=0&&Math.abs(fn(this.yaw,Math.atan2(l.p.x-this.p.x,l.p.z-this.p.z)))<.25){let g=this.k==="cole";if(this.cd=g?_e(1.2,1.7):_e(.45,.8),!g||c<13){t.a.play(g?"shotgun":"carbine",this.p);let m=H().subVectors(p,Bt).normalize();t.muzzle(this.gun,m),Math.random()<.82&&l.hurt(g?30*et(1.3-c/14,.3,1):13,{type:"gun",dir:m,at:p.clone(),ally:1,head:Math.random()<.15}),this.kick=1}}}else h?this.go(Je,h,e,!0,9):this.stop(e);!this.on&&!l&&a<9&&this.face(n.p,e,3),this.step(e,this.r),o.speed=this.sp,s.update(e,o),this.sync(),t.holdGun(this,l?o.pitch:-.55,l?0:.5)}};var wt=r=>document.querySelector(r),As=H(),fr=(r,e)=>Object.entries(r).map(([t,n])=>{let i=e(t),s=`${ai[t][0]} ${Math.min(i,999)}/${n}`;return i<n?`<em>${s}</em>`:s}).join(", ");var th=class{constructor(e){this.G=e,this.subs=[],this.last={},this.mk=[];let t=wt("#x").children;[[-1,-14,2,8],[-1,6,2,8],[-14,-1,8,2],[6,-1,8,2],[-1,-1,2,2]].forEach(([n,i,s,o],a)=>Object.assign(t[a].style,{left:n+"px",top:i+"px",width:s+"px",height:o+"px"})),this.xs=t}set(e,t){this.last[e]!==t&&(this.last[e]=t,wt(e).innerHTML=t)}show(e,t=!0){wt(e).classList.toggle("on",t)}load(e,t){wt("#load i b").style.width=e*100+"%",t&&(wt("#load span").textContent=t)}toast(e,t=""){let n=document.createElement("p");n.textContent=e,n.className=t;let i=wt("#toast");for(i.append(n);i.children.length>6;)i.firstChild.remove();setTimeout(()=>n.remove(),3200)}say(e,t,n){this.subs.push({who:e,text:t,t:n||1.6+t.length*.052})}clearSubs(){this.subs=[],this.cs=null}news(e){let t=wt("#news");t.textContent=e,t.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>t.classList.remove("on"),5200)}hint(e,t=9){let n=wt("#hint");n.innerHTML=e,n.style.display="block",this.ht=t}tick(e){let t=this.G,n=t.P,i=t.S,s=t.g.cam;if(!this.cs||(this.cs.t-=e)<=0){let _=this.cs=this.subs.shift()||null;_&&t.a.play("radio"),wt("#sub").innerHTML=_?`<b>${_.who}</b>${_.text}`:""}this.ht>0&&(this.ht-=e)<=0&&(wt("#hint").style.display="none"),wt("#hpr").style.strokeDashoffset=195*(1-et(n.hp/n.max)),wt("#str").style.strokeDashoffset=151*(1-et(n.st/n.stMax)),this.txt("#lvl",i.lvl);let o=i.world||{},a=et(o.threat||0);wt("#threatFill").style.width=`${a*100}%`,this.txt("#threatText",a>.72?"SEVERE":a>.42?"HUNTED":a>.18?"WATCHFUL":"CALM"),this.set("#team",t.allies.filter(_=>_.on).map(_=>`<div>${_.name} <b>${_.down?"DOWN":Math.ceil(_.hp)}</b></div>`).join("")+(i.pts?`<div style="color:var(--red)">${i.pts} skill point${i.pts>1?"s":""}</div>`:"")+(n.hid?"<div>Hidden</div>":""));let l=n.gun,c=l==="shotgun"?"shells":"rounds";this.set("#gun",`<b>${n.mag[l]}</b><span> / ${t.count(c)}</span><small>${l==="shotgun"?"Pump shotgun":"Carbine"}</small><em>Dressing <b>${t.count("medkit")}</b> &nbsp; Purge <b>${t.count("purge")}</b></em>`);let h=wt("#x");h.classList.toggle("on",n.aim>.5),h.classList.toggle("hit",t.hitT>0);let u=3+n.spread*90;this.xs[0].style.top=-8-u+"px",this.xs[1].style.top=u+"px",this.xs[2].style.left=-8-u+"px",this.xs[3].style.left=u+"px";let d=t.obj;if(this.set("#obj",`<b>${d.t}</b><small>${d.d||""}</small>`),i.night)this.set("#clock",`Night ${i.nights+1}<b>${t.nightLeft()} left</b>Generator ${Math.ceil(t.W.gen.hp/t.W.gen.max*100)}%<i><b style="display:block;width:${t.W.gen.hp/t.W.gen.max*100}%"></b></i>`);else if(i.home&&!t.noClock()){let _=Math.max(0,i.time|0);this.set("#clock",`Nightfall in<b>${_/60|0}:${String(_%60).padStart(2,"0")}</b>`)}else this.set("#clock","");let f="",p=t.yaw,g=280,m=(_,T,E)=>{let C=-fn(p,_);Math.abs(C)<1.5&&(f+=`<span class="${E}" style="left:${50+C/1.5*50}%">${T}</span>`)};[["N",Math.PI,"c"],["NE",Math.PI*.75,""],["E",Math.PI/2,"c"],["SE",Math.PI/4,""],["S",0,"c"],["SW",-Math.PI/4,""],["W",-Math.PI/2,"c"],["NW",-Math.PI*.75,""]].forEach(([_,T,E])=>m(T,_,E));let x=_=>Math.hypot(_.x-n.p.x,_.z-n.p.z),y=d.m||[];for(let _ of y.length>2?[...y].sort((T,E)=>x(T)-x(E)).slice(0,1):y)m(Math.atan2(_.x-n.p.x,_.z-n.p.z),"&#9670; "+Math.round(Math.hypot(_.x-n.p.x,_.z-n.p.z))+" m","o");this.set("#comp",f);let b="",M=innerWidth,w=innerHeight,S=(_,T,E)=>(As.set(_,T,E).project(s),As.z<1&&Math.abs(As.x)<1&&Math.abs(As.y)<1?[(As.x*.5+.5)*M,(-As.y*.5+.5)*w]:null);for(let _ of d.m||[]){let T=S(_.x,_.y||2.2,_.z);T&&(b+=`<div class="mk" style="left:${T[0]}px;top:${T[1]}px"><i></i>${_.l||""}</div>`)}for(let _ of t.foes)if(!(_.dead||!_.vis)){if(_.aw>.05&&_.st!=="siege"&&!_.hunting&&_.dist<34){let T=_.c.world("head",As),E=S(T.x,T.y+.38,T.z);E&&(b+=`<svg class="aw" style="left:${E[0]}px;top:${E[1]}px" viewBox="0 0 26 26"><path d="M3 5h20L13 23z" fill="rgba(0,0,0,.5)" stroke="#fff" stroke-width="1.5"/><path d="M3 5h20L13 23z" fill="#e8261a" style="clip-path:inset(${100-_.aw*100}% 0 0 0)"/></svg>`)}if(t.senseT>0&&_.dist<45){let T=S(_.p.x,_.p.y+1.1,_.p.z);T&&(b+=`<div class="mk" style="left:${T[0]}px;top:${T[1]}px;color:#ff5a4a;font-size:24px">&#9679;</div>`)}if(_.st==="stag"&&_.dist<4){let T=_.c.world("chest",As),E=S(T.x,T.y,T.z);E&&(b+=`<div class="mk" style="left:${E[0]}px;top:${E[1]}px;font-size:22px"><i></i>F</div>`)}}if(t.senseT>0){for(let _ of t.W.loot)if(!_.open&&Math.hypot(_.x-n.p.x,_.z-n.p.z)<32){let T=S(_.x,_.y+.7,_.z);T&&(b+=`<div class="mk" style="left:${T[0]}px;top:${T[1]}px;font-size:20px">&#9671;</div>`)}}for(let _ of t.nests?.list||[]){if(!_.active||_.dead)continue;let T=Math.hypot(_.x-n.p.x,_.z-n.p.z);if(T>36||t.senseT<=0&&T>12)continue;let E=S(_.x,1.8,_.z);E&&(b+=`<div class="mk" style="left:${E[0]}px;top:${E[1]}px;color:#ff6a6a"><i></i>NEST</div>`)}this.set("#marks",b),this.set("#pr",t.prompts.map(_=>_.bar!==void 0?`<i><b style="width:${_.bar*100}%"></b></i>`:`<p class="${_.no?"no":""}"><kbd>${_.k}</kbd>${_.t}${_.s?`<small>${_.s}</small>`:""}</p>`).join(""));let v=t.boss;wt("#boss").style.display=v&&!v.dead?"block":"none",v&&this.set("#boss",`<span>The Warlord</span><i><b style="width:${et(v.hp/v.D.hp)*100}%"></b></i>`)}txt(e,t){this.last[e]!==t&&(this.last[e]=t,wt(e).textContent=t)}bag(){let e=this.G,t=e.S,n=f=>`<svg viewBox="0 0 24 24"><path d="${ai[f][2]}"/></svg>`,i=[];for(let f in ai){let p=t.inv[f]||0;for(;p>0;){let g=Math.min(p,ai[f][1]);i.push(`<div class="cell full">${n(f)}${ai[f][0]}<b>${g}</b></div>`),p-=g}}let s=e.cap();for(;i.length<s;)i.push('<div class="cell"></div>');wt("#slots").innerHTML=i.join(""),wt("#bagT").textContent=`Satchel ${e.used()}/${s}`;let o=Object.entries(t.stash).filter(f=>f[1]>0).map(([f,p])=>`${ai[f][0]} ${p}`).join(", "),a=e.atHome();wt("#stashL").textContent=a?"Safehouse stash: "+(o||"empty")+". Crafting here also uses the stash.":"Leave materials in the safehouse stash to free up space.";let l=f=>e.have(f),c=wt("#recs");c.innerHTML="";for(let[f,p,g]of Nm){let m=document.createElement("div");m.className="rec";let x=e.can(g)&&(e.room(f)>=p||a);m.innerHTML=`<div>${ai[f][0]} x${p}<small>${fr(g,l)}</small></div>`;let y=document.createElement("button");y.className="btn",y.textContent="Craft",y.disabled=!x,y.onclick=()=>{e.craft(f,p,g),this.bag()},m.append(y),c.append(m)}let h=e.nearBench(),u=wt("#ups");u.innerHTML=h?"":'<p style="color:var(--dim);font-size:16px">Stand at the safehouse workbench to upgrade your gear.</p>';for(let f in od){let[p,g,m,x]=od[f];if(x&&!t.up[x])continue;let y=document.createElement("div");y.className="rec",y.innerHTML=`<div>${p}<small>${g}</small><small>${t.up[f]?"":fr(m,l)}</small></div>`;let b=document.createElement("button");b.className="btn",b.textContent=t.up[f]?"Fitted":"Fit",b.disabled=t.up[f]||!h||!e.can(m),b.onclick=()=>{e.pay(m),t.up[f]=1,e.a.play("hammer"),e.recalc(),this.bag()},y.append(b),u.append(y)}wt("#skT").textContent=`Skills: ${t.pts} point${t.pts===1?"":"s"} (${t.xp}/${e.need()} XP)`;let d=wt("#sks");d.innerHTML="";for(let f of["Ranger","Berserker","Shade"]){let p=document.createElement("div");p.innerHTML=`<h4>${f}</h4>`;for(let g in Ea)if(Ea[g][0]===f){let m=document.createElement("button");m.className=t.sk[g]?"own":"",m.disabled=!!t.sk[g]||t.pts<1,m.innerHTML=`${Ea[g][1]}<small>${Ea[g][2]}</small>`,m.onclick=()=>{t.sk[g]=1,t.pts--,e.a.play("level"),e.recalc(),this.bag()},p.append(m)}d.append(p)}}journal(){let e=this.G,t=e.S,n=t.world||{},i=(e.nests?.list||[]).filter(o=>o.active&&!o.dead),s=(n.log||[]).slice(-8).reverse();wt("#journalBody").innerHTML=`<div class="quest"><b>${e.obj.t||"Survive the night"}</b><p>${e.obj.d||""}</p><small>Threat ${Math.round((n.threat||0)*100)}% \xB7 ${i.length} active brood ${i.length===1?"nest":"nests"}</small></div><h3>World events</h3>${s.length?s.map(o=>`<div class="entry"><b>${o.title}</b><small>${o.detail||""}</small></div>`).join(""):'<p style="color:var(--dim)">No world events recorded yet.</p>'}`}keys(){return'<div class="keys">'+[["Move","W A S D"],["Look","Mouse"],["Sprint","Shift"],["Crouch","C"],["Dodge, climb over","Space"],["Axe attack","Left click"],["Heavy axe attack","V, or hold left click"],["Parry","Q"],["Aim gun","Right click"],["Fire while aiming","Left click"],["Reload","R"],["Shotgun, carbine","1, 2"],["Finish, silent kill, leap","F"],["Use, loot, revive","E"],["Build or repair","Hold B"],["Throw purge charge","G"],["Use dressing","H"],["Hunter sense","X"],["Flashlight","T"],["Satchel, craft, skills","Tab"],["Allies follow or hold","Z"],["Field journal","J"],["Pause","Esc"]].map(([e,t])=>`<p>${e}<span>${t}</span></p>`).join("")+"</div>"}settings(){let e=this.G.opt;return`<label class="set">Quality<select id="oQ">${["low","medium","high"].map(t=>`<option ${e.q===t?"selected":""}>${t}</option>`).join("")}</select></label><label class="set">Mouse sensitivity<input id="oS" type="range" min=".3" max="2.5" step=".05" value="${e.sens}"></label><label class="set">Volume<input id="oV" type="range" min="0" max="1" step=".02" value="${e.vol}"></label><label class="set">Brightness<input id="oB" type="range" min=".7" max="1.8" step=".02" value="${e.br}"></label><label class="set">Invert vertical look<input id="oI" type="checkbox" ${e.inv?"checked":""}></label><p style="color:var(--dim);margin-top:10px;font-size:16px">Changing quality restarts the game from your last checkpoint.</p>`}bindSettings(){let e=this.G,t=e.opt,n=()=>{localStorage.damnedOpt=JSON.stringify(t)};wt("#oQ").onchange=i=>{t.q=i.target.value,n(),location.reload()},wt("#oS").oninput=i=>{t.sens=+i.target.value,n()},wt("#oV").oninput=i=>{t.vol=+i.target.value,e.a.setVol(t.vol),n()},wt("#oB").oninput=i=>{t.br=+i.target.value,n()},wt("#oI").onchange=i=>{t.inv=i.target.checked,n()}}card(e,t,n){let i=wt("#card");i.querySelector("h1").textContent=e,i.querySelector("p").textContent=t;let s=i.querySelector(".row");s.innerHTML="";for(let[o,a]of n){let l=document.createElement("button");l.className="btn",l.textContent=o,l.onclick=()=>{this.show("#card",!1),a()},s.append(l)}this.show("#card")}cine(e,t,n){let i=wt("#cine"),s=i.querySelector("video"),o=i.querySelector(".cap"),a=!1,l,c=performance.now(),h=()=>{a||(a=!0,s.pause(),clearInterval(l),removeEventListener("keydown",u,!0),removeEventListener("mousedown",u,!0),this.show("#cine",!1),n())},u=f=>{performance.now()-c>350&&(f.preventDefault(),f.stopPropagation(),h())};this.show("#cine"),o.textContent="",s.src=e,s.volume=et(this.G.opt.vol),s.currentTime=0,s.onended=h,s.onerror=()=>setTimeout(h,200);let d=s.play();d&&d.catch(()=>{s.muted=!0,s.play().catch(h)}),l=setInterval(()=>{let f=(performance.now()-c)/1e3,p="";for(let[g,m]of t)f>=g&&(p=m);o.textContent=p,f>14&&h()},80),addEventListener("keydown",u,!0),addEventListener("mousedown",u,!0)}};var V_=[[-38,-34],[34,-32],[92,-3],[-32,26],[42,28],[22,-56],[-48,-48],[76,4]];function W_(){let r=new dt({color:7021872,roughness:.3,metalness:.08,emissive:2491145});return r.onBeforeCompile=e=>{e.uniforms.uT=Ot.uT,e.uniforms.uUV=Ot.uUV,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vNestPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vNestPos=position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vNestPos; uniform float uT,uUV;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float vein=.5+.5*sin(vNestPos.x*9.+vNestPos.y*7.+vNestPos.z*5.+uT*2.4);
        totalEmissiveRadiance+=vec3(.8,.025,.055)*(vein*.22+uUV*.75);`)},r.customProgramCacheKey=()=>"damned-nest-v1",r}var nh=class{constructor(e,t){this.g=e,this.W=t,this.scene=e.scene,this.list=[],this.r=bi(741),this.material=W_(),V_.forEach(([n,i],s)=>{let o=this.r,a=new Tt;for(let c=0;c<7;c++){let h=new Re(new Ys(o.range(.35,.82),1),this.material);h.position.set(o.range(-1.1,1.1),o.range(.25,1.25),o.range(-1.1,1.1)),h.scale.set(o.range(.7,1.4),o.range(.8,1.6),o.range(.7,1.4)),h.rotation.set(o()*3,o()*3,o()*3),h.castShadow=h.receiveShadow=!0,a.add(h)}for(let c=0;c<3;c++){let h=o()*Math.PI*2,u=[];for(let d=0;d<5;d++)u.push(H(Math.sin(h+d*.35)*d*.28,d*.22,Math.cos(h+d*.35)*d*.28));a.add(new Re(new ni(new Vn(u),8,.055,5,!1),this.material))}is(a),a.position.set(n,.03,i),a.visible=!1,this.scene.add(a);let l=e.light(H(n,1.1,i),16717880,16,10,.5);l.on=!1,this.list.push({id:s,x:n,z:i,group:a,light:l,active:!1,dead:!1,hp:120,maxHp:120,spawnT:8,spawned:0})})}reset(e,t,n){this.r=bi((t||1897)+(n||0)*131);let i=new Map((e||[]).map(a=>[a.id,a])),s=this.list.map(a=>a.id);for(let a=s.length-1;a>0;a--){let l=this.r()*(a+1)|0;[s[a],s[l]]=[s[l],s[a]]}let o=Math.min(4,2+Math.floor((n||0)/2));this.list.forEach(a=>{let l=i.get(a.id);a.dead=!!l?.dead,a.active=!a.dead&&(l?!!l.active:s.indexOf(a.id)<o),a.hp=l?.hp??a.maxHp,a.spawned=l?.spawned||0,a.spawnT=4+this.r()*8,a.group.visible=!1,a.light.on=!1})}serialize(){return this.list.map(({id:e,active:t,dead:n,hp:i,spawned:s})=>({id:e,active:t,dead:n,hp:i,spawned:s}))}activate(e){return!e||e.dead?null:(e.active=!0,e.hp=e.maxHp,e.spawned=0,e.spawnT=3+this.r()*5,e.group.visible=!0,e.light.on=!0,e)}emerge(){let e=this.list.filter(t=>!t.active&&!t.dead);return e.length?this.activate(e[this.r()*e.length|0]):null}grow(){return this.emerge()}onDawn(){this.list.forEach(e=>{e.active&&!e.dead&&(e.spawned=0,e.spawnT=5+this.r()*7)})}update(e,t){for(let n of this.list){if(!n.active||n.dead)continue;let i=Math.hypot(n.x-t.P.p.x,n.z-t.P.p.z),s=i<65;if(n.group.visible=s,n.light.on=s,!!s&&(n.group.rotation.y+=e*.025,n.group.scale.setScalar(1+Math.sin(t.t*2+n.id)*.025),n.spawnT-=e,n.spawnT<=0&&n.spawned<5&&i<48&&t.foes.length<28)){n.spawnT=(t.S.night?8:14)+this.r()*7,n.spawned++;let o=this.r()*Math.PI*2,a=n.x+Math.sin(o)*2,l=n.z+Math.cos(o)*2,c=t.addFoe(this.r()<.18?"screamer":"thrall",a,l,{hunt:1});c.home.set(n.x,0,n.z),c.nest=n.id,t.g.puff(H(n.x,1,n.z),10,{c:[.35,.015,.03],a:.65,sp:2,s:.08,life:.8,g:2})}}}hurt(e,t,n){if(!e.active||e.dead)return;if(e.hp-=t,e.hp>0){n.g.puff(H(e.x,1,e.z),5,{c:[.35,.015,.03],a:.6,sp:2,s:.06,life:.5,g:2});return}e.dead=!0,e.active=!1,e.group.visible=!1,e.light.on=!1;let i=H(e.x,1,e.z);n.g.blood(i,null,35),n.g.puff(i,35,{c:[.35,.015,.03],a:.8,sp:5,s:.12,life:1,g:4}),n.drop(H(e.x,0,e.z),"purge",1),n.xp(90,"brood nest destroyed"),n.ui.news("Brood nest destroyed")}};var co={blood_moon:{title:"Blood moon",detail:"The brood is faster and hits harder until the moon sets.",duration:30},blackout:{title:"Blackout",detail:"The safehouse lights are failing. Stay close to cover.",duration:22},cache:{title:"Supply cache",detail:"A survivor cache has been dropped nearby.",duration:8},nest:{title:"Nest emergence",detail:"A new brood nest is growing in the district.",duration:8}};function ih(r=1897){return{version:2,seed:r,threat:0,event:null,eventT:0,cooldown:35,log:[],nests:[]}}function zm(r,e=1897){let t=ih(e);return!r||typeof r!="object"?t:{...t,...r,version:2,seed:Number.isFinite(r.seed)?r.seed:t.seed,threat:Math.max(0,Math.min(1,Number(r.threat)||0)),event:r.event&&typeof r.event=="object"?r.event:null,eventT:Number.isFinite(r.eventT)?r.eventT:0,cooldown:Number.isFinite(r.cooldown)?r.cooldown:t.cooldown,log:Array.isArray(r.log)?r.log.slice(-30):[],nests:Array.isArray(r.nests)?r.nests:[]}}function Hm(r,e,t,n){let i=co[e]||{title:e,detail:""},s={id:`${r.seed}-${r.log.length}`,kind:e,title:t||i.title,detail:n||i.detail||""};return r.log.push(s),r.log.length>30&&r.log.shift(),s}var sh=class{constructor(e){this.G=e,this.reset()}reset(){let e=this.G.S,t=e.world;this.r=bi((t?.seed||1897)+(e.nights||0)*97),this.noiseLevel=0,this.blackoutT=0,t&&(t.event=null,t.eventT=0,t.cooldown=35)}eventKind(){return this.G.S.world?.event?.kind||null}enemyBuff(){return this.eventKind()==="blood_moon"?1.22:1}noise(e){this.noiseLevel=et(this.noiseLevel+e/35,0,1)}update(e){let t=this.G,n=t.S,i=n.world;if(!i||n.done)return;this.noiseLevel=Math.max(0,this.noiseLevel-e*.07),this.blackoutT>0&&(this.blackoutT=Math.max(0,this.blackoutT-e));let s=t.foes.filter(a=>!a.dead&&(a.hunting||a.st==="siege")&&a.dist<30).length,o=et((n.night?.42:.1)+s*.08+this.noiseLevel*.3,0,1);if(i.threat=ft(i.threat||0,o,1.4,e),i.event){i.eventT-=e,i.eventT<=0&&(i.event=null,i.cooldown=this.r.range(32,52));return}i.cooldown=(i.cooldown??35)-e,i.cooldown<=0&&n.home&&!n.church&&this.trigger()}trigger(e){let t=this.G,n=t.S,i=n.world;if(!i||i.event)return null;let s=e||["blood_moon","blackout","cache","nest"][this.r()*4|0];if(s==="nest"&&!t.nests.emerge()&&(s="cache"),s==="cache"){let o=t.P.p.clone();o.x+=2,t.drop(o,"medkit",1),t.drop(o,"purge",1),t.drop(o,"shells",4)}return s==="blackout"&&(this.blackoutT=co.blackout.duration),i.event={kind:s},i.eventT=co[s]?.duration||8,i.cooldown=999,Hm(i,s),t.ui.news(co[s]?.title||s),t.ui.say("INES",co[s]?.detail||"The district is changing.",3),t.a.play(s==="blood_moon"?"thunder":s==="blackout"?"break":s==="cache"?"quest":"growl",t.P.p),s}onDawn(){let e=this.G.S.world;this.blackoutT=0,e&&(e.event=null,e.eventT=0,e.cooldown=40,e.threat=Math.max(0,(e.threat||0)*.5))}};var Ra=r=>document.querySelector(r),Bn=H(),X_=H(),rh=H(),Ca=H(),Mi=Math.PI,ho=r=>new re(r),oh=()=>({world:ih(),mode:"story",inv:{shells:6,medkit:1,cloth:1},stash:{},sk:{},up:{},xp:0,lvl:1,pts:0,nights:0,night:!1,time:600,home:!1,crossed:!1,gen:!1,mara:!1,cole:!1,church:!1,boss:!1,sacs:[],opened:[],dead:[],notes:[],segs:null,slots:null,kills:0,silent:0,t:0,mag:{shotgun:6,carbine:0},carbine:!1,seen:{},hp:100}),pr={dusk:{fog:2898496,den:.0118,top:922648,hor:3820628,gl:.88,fire:1.48,hemi:1.12,hc:8296098,gc:1710102,sun:1.72,sc:11058374,exp:1.08,env:.78},late:{fog:2371640,den:.0142,top:791062,hor:3294284,gl:.64,fire:1.28,hemi:1.08,hc:7639200,gc:1710102,sun:1.18,sc:9611446,exp:1.16,env:.68},night:{fog:1054750,den:.0164,top:329739,hor:1318952,gl:.2,fire:1.55,hemi:.92,hc:6587548,gc:1183764,sun:.68,sc:7639728,exp:1.38,env:.42},dawn:{fog:9274231,den:.0082,top:5002072,hor:11903364,gl:1.9,fire:.3,hemi:2.5,hc:13681844,gc:4866104,sun:4.4,sc:16765600,exp:1.4,env:1.25},metro:{fog:1711642,den:.018,hemi:.55,hc:10527888,gc:2894372,sun:0,exp:1.38,env:.26},church:{fog:4079672,den:.014,hemi:1.02,hc:12103832,gc:3288102,sun:0,exp:1.34,env:.46},shop:{fog:3292228,den:.013,hemi:.82,hc:10528928,gc:2894374,sun:0,exp:1.34,env:.38}},ah=class{constructor(e,t,n,i){Object.assign(this,{g:e,W:t,a:n,opt:i,foes:[],allies:[],prompts:[],keys:{},yaw:Mi/2,pitch:-.05,shake:0,ts:1,slow:0,hitT:0,senseT:0,senseC:0,mode:"menu",t:0,picks:[],bombs:[],obj:{t:""},holdT:0,cur:{},ft:0,S:oh()}),this.ui=new th(this);let s=this.g.scene;t.roofs.forEach((a,l)=>l<4&&e.rainU.uZ.value[l].set(...a));let o=new dr("hero");s.add(o.root),this.P={c:o,p:H(-160,0,2),v:H(),yaw:Mi/2,hp:100,max:100,st:100,stMax:100,aim:0,crouch:0,spread:0,mag:this.S.mag,gun:"shotgun",sp:0,vy:0,inv:0,hurt:(a,l,c)=>this.hurtP(a,l,c)},this.axes=["L","R"].map((a,l)=>{let c=id(),h=id();return c.position.set(0,-.07,0),o.b["hand"+a].add(c),h.position.set(l?-.17:.17,-.02,-.1),h.rotation.set(1.9,0,l?.2:-.2),o.b.hips.add(h),{h:c,b:h}}),this.guns={shotgun:Ta("shotgun"),carbine:Ta("carbine")},this.allies=[new Aa(this,"mara",128.5,-3),new Aa(this,"cole",-45.6,-24)],this.nests=new nh(e,t),this.director=new sh(this),this.input(),this.slotMeshes(),this.sentT=0,this.beam=new Re(new vn(1,20,14),new Ct({color:ho(9063679).multiplyScalar(3),transparent:!0,opacity:0,blending:2,depthWrite:!1})),this.beam.visible=!1,s.add(this.beam),this.purL=e.light(H(),9063679,160,24,0),this.purL.on=!1,this.muz=new Re(new Ks(.07,1),new Ct({color:ho(16756816).multiplyScalar(1.6),transparent:!0,blending:2})),this.muz.visible=!1,s.add(this.muz),this.applyLight(1)}input(){let e=this.keys,t=this.g.r.domElement;addEventListener("keydown",n=>{if(n.repeat){n.code==="Tab"&&n.preventDefault();return}e[n.code]=1,(["Tab","Space","ArrowUp","ArrowDown"].includes(n.code)||n.ctrlKey&&this.mode==="play")&&n.preventDefault(),this.key(n.code)}),addEventListener("keyup",n=>{e[n.code]=0}),addEventListener("blur",()=>{for(let n in e)e[n]=0;this.md=this.rd=0}),addEventListener("mousemove",n=>{if(this.mode!=="play"||!(document.pointerLockElement||this.drag))return;let i=.0021*this.opt.sens*(this.P.aim>.5?.6:1);this.yaw-=et(n.movementX,-160,160)*i,this.pitch=et(this.pitch-et(n.movementY,-160,160)*i*(this.opt.inv?-1:1),-1.15,1)}),t.addEventListener("mousedown",n=>{if(this.mode==="play"){if(!document.pointerLockElement&&!this.drag){this.lock();return}n.button===0&&(this.md=1,this.mdT=0,this.P.aim>.5&&this.fire()),n.button===2&&(this.rd=1)}}),addEventListener("mouseup",n=>{n.button===0&&(this.md&&this.mode==="play"&&this.P.aim<.5&&this.mdT<.32&&this.swing("light"),this.md=0),n.button===2&&(this.rd=0)}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("wheel",n=>{this.mode==="play"&&this.S.carbine&&Math.abs(n.deltaY)>5&&this.swap(this.P.gun==="shotgun"?"carbine":"shotgun")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.mode==="play"&&!this.drag&&!this.noPause&&this.pause()})}lock(){let e=this.g.r.domElement;try{let t=e.requestPointerLock();t&&t.catch&&t.catch(()=>{this.lockFail=(this.lockFail||0)+1,this.lockFail>2&&(this.drag=!0)})}catch{this.drag=!0}}key(e){let t=this.P,n=this.S;if(this.mode==="note"){this.ui.show("#note",!1),this.play();return}if(this.mode==="bag"){(e==="Tab"||e==="Escape"||e==="KeyI")&&(this.ui.show("#bag",!1),this.play());return}if(this.mode==="pause"){e==="Escape"&&Ra("#pRes").click();return}if(this.mode==="journal"){(e==="KeyJ"||e==="Escape")&&(this.ui.show("#journal",!1),this.play());return}if(!(this.mode!=="play"||t.dead)){if(e==="KeyJ"){this.mode="journal",this.free(),this.ui.journal(),this.ui.show("#journal");return}if(e==="Escape"||e==="KeyP"){this.pause();return}if(e==="Tab"||e==="KeyI"){this.mode="bag",this.free(),this.ui.bag(),this.ui.show("#bag");return}if(e==="KeyC"&&(t.wantC=!t.wantC),e==="KeyT"&&(t.torch=!t.torch,this.a.play("ui")),e==="KeyR"&&this.reload(),e==="Digit1"&&this.swap("shotgun"),e==="Digit2"&&this.swap("carbine"),e==="KeyH"&&this.heal(),e==="KeyG"&&this.throwP(),e==="KeyX"&&this.sense(),e==="Space"&&this.dodge(),e==="KeyQ"&&this.parry(),e==="KeyV"&&this.swing("heavy"),e==="KeyF"&&this.fin&&this.fin(),e==="KeyE"&&this.use&&this.use(),e==="KeyZ"){let i=this.allies.filter(s=>s.on);if(i.length){let s=!i[0].holdP;i.forEach(o=>o.holdP=s?o.p.clone():null),this.ui.toast(s?"Allies: hold here":"Allies: follow"),this.a.play("ui")}}}}free(){this.noPause=!0,document.exitPointerLock?.(),setTimeout(()=>this.noPause=!1,250),this.md=this.rd=0}play(){this.mode="play",this.ui.show("#journal",!1),this.ui.show("#hud"),this.lock()}pause(){this.mode="pause",this.free(),Ra("#pT").textContent="Paused",Ra("#pBody").innerHTML=this.ui.settings()+'<h3 style="margin-top:20px">Controls</h3>'+this.ui.keys(),this.ui.bindSettings(),this.ui.show("#pause")}cap(){return this.S.up.bag?14:10}used(e=this.S.inv){let t=0;for(let n in e)t+=Math.ceil((e[n]||0)/ai[n][1]);return t}count(e){return this.S.inv[e]||0}atHome(){let e=this.P.p;return Math.abs(e.x)<29&&e.z>54&&e.z<100}nearBench(){return At(this.P.p,this.W.bench)<2.6}have(e){return this.count(e)+(this.atHome()&&this.S.stash[e]||0)}can(e){return Object.entries(e).every(([t,n])=>this.have(t)>=n)}room(e){let t=ai[e][1],n=this.count(e),i=this.cap()-this.used();return(t-n%t)%t+i*t}give(e,t,n){let i=Math.min(t,this.room(e));return i>0&&(this.S.inv[e]=this.count(e)+i,n||this.ui.toast(`+${i} ${ai[e][0]}`)),t-i}pay(e){for(let t in e){let n=e[t];if(this.atHome()){let i=Math.min(n,this.S.stash[t]||0);this.S.stash[t]=(this.S.stash[t]||0)-i,n-=i}this.S.inv[t]=this.count(t)-n}}craft(e,t,n){this.pay(n);let i=this.give(e,t,1);i>0&&(this.S.stash[e]=(this.S.stash[e]||0)+i),this.a.play("craft")}recalc(){let e=this.P;e.stMax=this.S.sk.lungs?140:100,e.max=100+(this.S.lvl-1)*4}need(){return Math.round(90*Math.pow(this.S.lvl,1.28))}xp(e,t){let n=this.S;for(n.xp+=e,this.ui.toast(`+${e} XP${t?" "+t:""}`,"xp");n.xp>=this.need();)n.xp-=this.need(),n.lvl++,n.pts++,this.recalc(),this.P.hp=Math.min(this.P.max,this.P.hp+20),this.a.play("level"),this.ui.toast("Level "+n.lvl+". Press Tab to spend a skill point","xp")}busy(){let e=this.P;return e.roll>0||e.tw||e.ex||e.dead||e.useT>0}axeDmg(){let e=this.S;return(1+(e.up.axe1?.25:0)+(e.up.axe2?.25:0))*(e.sk.edge?1.2:1)*(1+(e.lvl-1)*.03)}gunDmg(){return(this.S.sk.steady?1.2:1)*(1+(this.S.lvl-1)*.025)}noise(e,t=this.P.p){e*=this.S.sk.soft?.5:1,this.director?.noise(e);for(let n of this.foes)n.hear(t,e)}swing(e){let t=this.P;if(this.busy()||t.aim>.5)return;let n=t.c.act;if(n&&t.sw){n.t>n.tr.hit[0]+.04&&(t.next=e);return}if(t.st<(e==="heavy"?22:7))return;t.st-=e==="heavy"?24:9,t.stD=.6,t.reT>0&&(t.reT=0);let i=e==="heavy"?"heavy":["slash1","slash2","slash3"][t.combo=t.comboT>0?((t.combo||0)+1)%3:0];t.comboT=1,t.c.play(i,{speed:e==="heavy"?this.S.up.axe2?1.15:1:1.12}),t.sw={n:i,hit:!1,k:e};let s=null,o=4.6,a=this.wish(Bn)?Math.atan2(Bn.x,Bn.z):this.yaw;for(let l of this.foes){if(l.dead||!l.vis)continue;let c=At(t.p,l.p)-l.r;if(c>3.6||Math.abs(l.p.y-t.p.y)>2)continue;let h=Math.abs(fn(a,Math.atan2(l.p.x-t.p.x,l.p.z-t.p.z))),u=c+h*1.3;h<1.7&&u<o&&(o=u,s=l)}t.lock=s,t.face=s?null:a,this.a.play("swing",t.p),this.noise(4.5)}swingHit(){let e=this.P,t=e.sw.k,n=t==="heavy"?2.45:2.05,i=0;for(let s of this.foes){if(s.dead||s.air||At(e.p,s.p)-s.r>n||Math.abs(s.p.y-e.p.y)>1.8||Math.abs(fn(e.yaw,Math.atan2(s.p.x-e.p.x,s.p.z-e.p.z)))>(e.sw.n==="slash3"?1.5:1.1))continue;let l=H(s.p.x-e.p.x,0,s.p.z-e.p.z).normalize(),c=(t==="heavy"?62:e.sw.n==="slash3"?38:27)*this.axeDmg();s.hurt(c,{type:t==="heavy"?"heavy":"axe",dir:l,poise:t==="heavy"?58*(this.S.up.axe2?1.4:1):17,big:t==="heavy"}),i++}for(let s of this.nests?.list||[])s.active&&!s.dead&&Math.hypot(s.x-e.p.x,s.z-e.p.z)<2.8&&(this.nests.hurt(s,t==="heavy"?55:24,this),i++);for(let s of this.W.sacs)!s.dead&&Math.hypot(s.x-e.p.x,s.z-e.p.z)<2.4&&(this.hitSac(s,t==="heavy"?9:4),i++);i&&(this.stop=t==="heavy"?.085:.05,this.shake=Math.max(this.shake,t==="heavy"?.28:.14))}dodge(){let e=this.P;if(this.busy())return;let t=this.wish(Bn)?Math.atan2(Bn.x,Bn.z):this.yaw,n=Math.sin(t),i=Math.cos(t),s=0;for(let o of this.W.near(e.p.x+n*.8,e.p.z+i*.8)){if(!o.on||o.thin)continue;let[a,l]=this.W.loc(o,e.p.x+n*.8,e.p.z+i*.8);Math.abs(a)<o.hw+.15&&Math.abs(l)<o.hd+.15&&o.y1>e.p.y+.4&&o.y0<e.p.y+1.2&&(s=Math.max(s,o.y1))}if(s&&s-e.p.y<1.75){let o=H(e.p.x+n*1.35,s+.02,e.p.z+i*1.35),a=o.clone();if(this.W.resolve(a,.3,.1),a.distanceTo(o)<.5){e.tw={a:e.p.clone(),b:o,t:0,d:.42+(s-e.p.y)*.16,up:1},e.yaw=t,e.sw=null,e.c.act=null;return}}e.st<16||(e.st-=19,e.stD=.7,e.roll=.001,e.rollY=t,e.yaw=t,e.sw=null,e.c.act=null,e.reT=0,this.a.play("swing",e.p),this.noise(5))}parry(){let e=this.P;this.busy()||e.aim>.5||e.parT>-.25||(e.parT=.3,e.sw=null,e.c.play("parry"))}hurtP(e,t,n){let i=this.P;if(!(i.dead||i.ex||this.god)&&!(i.tw&&i.tw.kill)){if(i.roll>0&&i.roll<.75){t&&!i.pd&&(i.pd=1,this.slow=.32,i.st=Math.min(i.stMax,i.st+14),this.ui.toast("Perfect dodge"));return}if(i.parT>0&&t&&!n&&t.k!=="warlord"){this.a.play("clang",i.p),this.g.sparks(rh.copy(i.p).setY(i.p.y+1.3).add(H(Math.sin(i.yaw)*.6,0,Math.cos(i.yaw)*.6)),24),t.poise=0,t.hurt(4,{type:"parry",poise:999}),this.slow=.35,this.shake=.2,i.parT=0,this.xp(4,"parry");return}e*=this.S.up.coat?.8:1,i.hp-=e,i.hurtT=1,this.shake=Math.max(this.shake,.3),this.a.play("hurt"),this.g.blood(i.c.world("chest"),null,10),!i.sw&&!i.useT&&i.c.play("hit"),t&&(Bn.subVectors(i.p,t.p).setY(0).normalize(),i.v.addScaledVector(Bn,n?7:3)),i.useT>0&&e>12&&(i.useT=0,i.c.act=null),i.hp<=0&&this.die("You fell in the dark.")}}die(e){let t=this.P;t.dead||(t.dead=!0,t.hp=0,t.fallT=0,this.slow=.8,this.a.play("hurt"),this.why=e)}heal(){let e=this.P;this.busy()||e.sw||!this.count("medkit")||e.hp>=e.max-1||(e.useT=1.15,e.useF=()=>{this.S.inv.medkit--,e.hp=Math.min(e.max,e.hp+55),this.a.play("heal")},e.c.play("use"),this.a.play("loot"))}throwP(){let e=this.P;this.busy()||e.sw||!this.count("purge")||(this.S.inv.purge--,e.c.play("throwIt"),e.thT=.3,e.face=this.yaw)}burnNest(e){!e.active||e.dead||!this.count("purge")||(this.S.inv.purge--,this.purge(H(e.x,1,e.z)))}swap(e){let t=this.P;e===t.gun||e==="carbine"&&!this.S.carbine||(t.gun=e,t.reT=0,this.a.play("reload"))}reload(){let e=this.P,t=e.gun==="shotgun",n=t?6:20,i=t?"shells":"rounds";e.reT>0||e.mag[e.gun]>=n||!this.count(i)||this.busy()||(e.reT=(t?.42:1.4)*(this.S.sk.quick?.6:1))}sense(){this.senseC>0||(this.senseT=5,this.senseC=9,this.a.play("sense"))}aimRay(e,t){this.g.cam.getWorldPosition(e),this.g.cam.getWorldDirection(t)}holdGun(e,t,n=0){let i=e.c,s=e.gun;if(!s)return;i.root.updateMatrixWorld(!0);let o=e.yaw-n*.7,a=e.kick=ft(e.kick||0,0,14,1/60),l=i.world("armR",Bn),c=H(Math.sin(o)*Math.cos(t),Math.sin(t),Math.cos(o)*Math.cos(t));s.position.copy(l).addScaledVector(c,.36-a*.08),s.position.y+=n?-.22:.015;let h=H(-Math.cos(e.yaw),0,Math.sin(e.yaw));s.position.addScaledVector(h,-.07-n*.12),s.rotation.set(-t-a*.12,o,0,"YXZ"),s.updateMatrixWorld(!0);let u=H(h.x*.5,-1,h.z*.5),d=H(0,-.05,-.03).applyMatrix4(s.matrixWorld),f=H(0,-.04,s.userData.fore).applyMatrix4(s.matrixWorld);i.ik("R",d,u),i.ik("L",f,H(-h.x*.4,-1,-h.z*.4))}muzzle(e,t){e.updateMatrixWorld(!0);let n=H(0,.035,e.userData.muzzle).applyMatrix4(e.matrixWorld);return this.muz.position.copy(n),this.muz.visible=!0,this.muz.scale.setScalar(_e(.7,1.3)),this.muT=.045,this.g.flash.position.copy(n),this.g.flash.intensity=26,this.g.puff(n,6,{c:[.16,.15,.14],a:.3,dir:t,sp:2,s:.08,life:.6,g:-1,grow:.8}),this.g.puff(n,5,{c:[2.4,1.1,.3],a:0,dir:t,sp:7,s:.009,life:.1,g:0,sprd:.4}),n}fire(){let e=this.P,t=e.gun==="shotgun";if(e.aim<.6||e.fcd>0||this.busy()||e.thT>0)return;if(e.mag[e.gun]<=0){this.a.play("dry"),this.count(t?"shells":"rounds")&&this.reload();return}e.reT>0&&(e.reT=0),e.mag[e.gun]--,e.fcd=t?.82:.15,this.a.play(e.gun,e.p);let n=H(),i=H();this.aimRay(n,i),this.muzzle(this.guns[e.gun],i),e.kick=1,this.pitch+=t?.045:.012,this.yaw+=_e(-.008,.008),this.shake=Math.max(this.shake,t?.22:.08),this.noise(t?34:28);let s=t?9:1,o=new Map,a=(t?this.S.up.choke?.03:.045:.003)+e.spread*.06,l=n.distanceTo(e.p)-.8;for(let c=0;c<s;c++){let h=i.clone().add(H(_e(-a,a),_e(-a,a),_e(-a,a))).normalize(),u=70,d=n.clone().addScaledVector(h,u),f=this.W.ray(n.clone().addScaledVector(h,Math.max(0,l)),d)*(u-l)+l;if(h.y<0){let b=-n.y/h.y;b>0&&b<f&&(f=b)}let p=f,g=null,m=!1;for(let b of this.foes){if(b.dead||!b.vis)continue;let M=b.c.scale,w=(_,T)=>{let E=_.x-n.x,C=_.y-n.y,I=_.z-n.z,P=E*h.x+C*h.y+I*h.z;if(P<l||P>p+T)return-1;let D=E*E+C*C+I*I-P*P;return D<T*T?P-Math.sqrt(T*T-D):-1},S=b.c.world("head",Bn);S.y+=.08*M;let v=w(S,.17*M);v>0&&v<p&&(p=v,g=b,m=!0);for(let[_,T]of[["chest",.31],["hips",.27],["shinL",.2],["shinR",.2]])v=w(b.c.world(_,Bn),T*M),v>0&&v<p-.12&&(p=v,g=b,m=!1)}let x=null;for(let b of this.W.sacs)if(!b.dead){let M=b.x-n.x,w=b.y-n.y,S=b.z-n.z,v=M*h.x+w*h.y+S*h.z;v>0&&v<p&&M*M+w*w+S*S-v*v<.9&&(p=v,g=null,x=b)}let y=n.clone().addScaledVector(h,p);if(x)this.hitSac(x,t?2.2:5),this.g.blood(y,h.clone().negate(),5);else if(g){let b=o.get(g)||{d:0,head:0,at:y},M=t?et(1.35-p/26,.25,1):1;b.d+=(t?14:31)*M*(m?2.3:1)*(t&&this.S.up.choke?1.2:1),b.head+=m?1:0,o.set(g,b)}else p<69&&(this.g.puff(y,3,{c:[.2,.19,.17],a:.4,sp:1.4,s:.05,life:.4,grow:.4}),Math.random()<.5&&this.g.sparks(y,3))}for(let[c,h]of o){let u=h.head>=(t?3:1);c.hurt(h.d*this.gunDmg(),{type:"gun",dir:i.clone().setY(0).normalize(),at:h.at,head:u,poise:h.d*(u&&this.S.sk.deadeye?3:t?.8:.7),big:t}),this.hitT=.12}}wish(e){let t=this.keys,n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),i=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0);if(!n&&!i)return!1;let s=Math.sin(this.yaw),o=Math.cos(this.yaw);return e.set(s*i-o*n,0,o*i+s*n).normalize(),!0}player(e){let t=this.P,n=this.keys,i=this.S,s=t.c,o=this.W,a={};for(let d of["fcd","comboT","stD","inv","hurtT"])t[d]=Math.max(0,(t[d]||0)-e);if(t.parT=(t.parT??-1)-e,t.stD<=0&&(t.st=Math.min(t.stMax,t.st+27*e)),this.md&&t.aim<.5&&(this.mdT+=e,this.mdT>.32&&(this.md=0,this.swing("heavy"))),this.md&&t.aim>.6&&t.gun==="carbine"&&this.fire(),t.dead){t.fallT+=e,t.v.multiplyScalar(Math.exp(-6*e)),s.update(e,{dead:1}),this.place(),this.show(!1),t.fallT>2.6&&this.mode==="play"&&(this.mode="dead",this.free(),this.ui.show("#hud",!1),this.ui.card("The night took you",this.why,[["Return to checkpoint",()=>this.load()],["Quit to title",()=>this.title()]]));return}let l=this.wish(Ca),c=this.rd&&!t.sw&&!this.busy();t.aim=ft(t.aim,c?1:0,13,e),t.aim<.01&&(t.aim=0),t.crouch=ft(t.crouch,t.wantC?1:0,10,e);let h=l&&n.ShiftLeft&&!c&&t.st>1&&!t.sw&&t.useT<=0;if(h&&(t.st-=15*e,t.stD=.5,t.wantC=!1,t.st<1&&(t.stD=1.4)),t.reT>0&&(t.reT-=e,t.reT<=0)){let d=t.gun==="shotgun",f=d?"shells":"rounds",p=d?1:Math.min(20-t.mag.carbine,this.count("rounds"));t.mag[t.gun]+=p,i.inv[f]-=p,this.a.play("reload"),d&&t.mag.shotgun<6&&this.count("shells")&&this.reload()}if(t.useT>0&&(t.useT-=e,t.useT<=0&&(t.useT=0,t.useF&&t.useF())),t.thT>0&&(t.thT-=e,t.thT<=0&&(t.thT=0,this.launch())),t.tw){let d=t.tw;d.t+=e/d.d;let f=Math.min(1,d.t),p=d.lin?f:Wt(0,1,f);d.up?(t.p.x=Pt(d.a.x,d.b.x,Wt(.45,1,f)),t.p.z=Pt(d.a.z,d.b.z,Wt(.45,1,f)),t.p.y=Pt(d.a.y,d.b.y,Wt(0,.75,f))):(t.p.lerpVectors(d.a,d.b,p),d.h&&(t.p.y+=Math.sin(f*Mi)*d.h)),a.air=d.kill?1:0,a.crouch=d.up?.8:0,d.climb&&(a.speed=1.5),s.update(e,a),this.place(),this.show(!1),f>=1&&(t.tw=null,t.v.set(0,0,0),t.vy=0,d.done&&d.done());return}if(t.ex){let d=t.ex;d.t+=e,t.v.set(0,0,0),d.e&&(d.e.yaw=d.back?t.yaw:t.yaw+Mi);let f=s.act;if(f){for(let p=0;p<2;p++)if(d.n===p&&f.t>ls.exec.hit[p]){d.n++;let g=d.e.c.world(p?"neck":"chest"),m=H(Math.sin(t.yaw),0,Math.cos(t.yaw));this.a.play("flesh",t.p),this.g.blood(g,m,40),this.shake=.3,p&&(this.slow=.4,d.kill())}}(!f||d.t>1.5)&&(d.n<2&&d.kill(),d.e.locked=!1,t.ex=null),s.update(e,{}),this.place(),this.show(!1);return}if(t.roll>0){t.roll+=e/.56;let d=t.roll,f=7.4*(1-d*.55);t.v.set(Math.sin(t.rollY)*f,0,Math.cos(t.rollY)*f),a.roll=d,a.rollA=Wt(0,1,d)*Mi*2,d>=1&&(t.roll=0,t.pd=0,a.roll=0,a.rollA=0),this.move(e),s.update(e,a),this.place(),this.show(!1);return}let u=h?6.1:c?1.9:t.crouch>.5?2.1:3.7;if(t.useT>0&&(u=1.4),t.sw){let d=s.act;if(!d||d.n!==t.sw.n){if(t.sw=null,t.next){let f=t.next;t.next=null,this.swing(f)}}else{let f=d.tr.hit[0];t.lock&&!t.lock.dead?t.yaw=or(t.yaw,Math.atan2(t.lock.p.x-t.p.x,t.lock.p.z-t.p.z),14*e):t.face!=null&&(t.yaw=or(t.yaw,t.face,14*e));let p=t.lock?At(t.p,t.lock.p)-t.lock.r:9,g=d.t<f+.03&&p>.75?d.tr.push*(t.lock?et(p/1.5,.4,1.7):.5):0;if(t.v.x=ft(t.v.x,Math.sin(t.yaw)*g,16,e),t.v.z=ft(t.v.z,Math.cos(t.yaw)*g,16,e),!t.sw.hit&&d.t>=f&&(t.sw.hit=!0,this.swingHit()),t.next&&d.t>f+.13){let m=t.next;t.next=null,t.sw=null,this.swing(m)}}}if(!t.sw){let d=l?11:13;t.v.x=ft(t.v.x,l?Ca.x*u:0,d,e),t.v.z=ft(t.v.z,l?Ca.z*u:0,d,e),t.aim>.3||t.thT>0?t.yaw=ju(t.yaw,this.yaw,18,e):l&&(t.yaw=ju(t.yaw,Math.atan2(Ca.x,Ca.z),11,e))}this.move(e),t.spread=ft(t.spread,.05+Math.min(1,t.sp/4)*.5+(t.crouch>.5?-.04:0),7,e),t.hid=t.crouch>.6&&o.inTall(t.p.x,t.p.z)&&!this.foes.some(d=>d.hunting&&!d.dead&&d.dist<5),a.speed=t.sp,a.rel=t.sp>.3?fn(t.yaw,Math.atan2(t.v.x,t.v.z)):0,t.aim<.3&&(a.rel=0),a.crouch=t.crouch,a.aim=t.aim>.3?1:0,a.pitch=this.pitch,a.look=fn(t.yaw,this.yaw)*.5,s.update(e,a),s.step&&(this.a.play("step",t.p),this.noise(t.crouch>.5?1.3:h?10:4.4),this.W.indoors(t.p.x,t.p.z)<0&&this.g.puff(Bn.copy(t.p).setY(t.p.y+.04),3,{c:[.1,.11,.12],a:.2,sp:.9,up:1,s:.02,life:.3})),this.place(),this.show(t.aim>.3)}move(e){let t=this.P,n=this.W,i=t.p.x,s=t.p.z;t.p.x+=t.v.x*e,t.p.z+=t.v.z*e;for(let a of this.foes)if(!a.dead&&!a.air){let l=t.p.x-a.p.x,c=t.p.z-a.p.z,h=Math.hypot(l,c),u=a.r+.3;h<u&&h>.01&&Math.abs(a.p.y-t.p.y)<1.5&&(t.p.x+=l/h*(u-h)*.6,t.p.z+=c/h*(u-h)*.6)}n.resolve(t.p,.32),t.p.x=et(t.p.x,-180,133);let o=n.floor(t.p.x,t.p.z,t.p.y);t.p.y>o+.03?(t.vy+=20*e,t.p.y=Math.max(o,t.p.y-t.vy*e),t.p.y===o&&(t.vy>13&&this.hurtP((t.vy-12)*12,null),t.vy>5&&(this.a.play("heavy",t.p),this.noise(7)),t.vy=0)):(t.vy=0,t.p.y=ft(t.p.y,o,16,e)),t.sp=Math.hypot(t.p.x-i,t.p.z-s)/Math.max(e,.001)}place(){let e=this.P;e.c.root.position.copy(e.p),e.c.root.rotation.y=e.yaw}show(e){let t=this.P,n=this.g.scene;this.axes.forEach(i=>{i.h.visible=!e,i.b.visible=e});for(let i in this.guns){let s=this.guns[i];s.visible=i==="shotgun"||this.S.carbine,e&&i===t.gun?(s.parent!==n&&n.add(s),t.gunM=s):s.parent!==t.c.b.chest&&(t.c.b.chest.add(s),s.position.set(i==="shotgun"?.12:-.1,-.12,i==="shotgun"?-.2:-.24),s.rotation.set(-1.15,i==="shotgun"?0:.3,i==="shotgun"?.75:-.75,"ZXY"))}e&&this.holdGun({c:t.c,gun:this.guns[t.gun],yaw:t.yaw,get kick(){return t.kick},set kick(i){t.kick=i}},this.pitch+(t.reT>0?-.25:0))}launch(){let e=this.P,t=H();this.g.cam.getWorldDirection(t);let n=new Re(new Ys(.085,1),new Ct({color:ho(10116351).multiplyScalar(4)})),i=e.c.world("handR");n.position.copy(i),this.g.scene.add(n),this.bombs.push({m:n,v:t.multiplyScalar(15).add(H(0,3.2,0)),t:0}),this.a.play("fuse",i)}purge(e){this.a.play("purge",e),this.shake=.5,this.beam.visible=!0,this.beam.position.copy(e),this.beamT=1,this.purL.p.copy(e).y+=.8,this.purL.on=!0,this.g.puff(e,70,{c:[2.2,.7,5],a:0,sp:11,s:.035,life:.8,g:4}),this.g.puff(e,26,{c:[.3,.16,.5],a:.4,sp:5,s:.3,life:1.1,g:-1,grow:.7}),this.noise(30,e);for(let t of this.nests?.list||[])t.active&&!t.dead&&Math.hypot(t.x-e.x,t.z-e.z)<6&&this.nests.hurt(t,200,this);for(let t of this.foes)if(!t.dead){let n=t.p.distanceTo(e);n<7&&(t.burn=3,t.hurt(190*(1-n/9)*(t.k==="warlord"?1.4:1),{type:"purge",dir:H(t.p.x-e.x,0,t.p.z-e.z).normalize(),poise:160}))}for(let t of this.W.sacs)!t.dead&&Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z)<6&&this.hitSac(t,200)}hitSac(e,t){if(!e.dead&&(e.hp-=t,e.t=1,e.hp<=0)){e.dead=!0,e.m.visible=!1;let n=H(e.x,e.y,e.z);this.a.play("break",n),this.g.blood(n,null,60),this.g.puff(n,40,{c:[.35,.06,.05],a:.8,sp:6,s:.12,life:1});for(let s=0;s<4;s++)this.g.decal(e.x+_e(-1.5,1.5),e.z+_e(-1.5,1.5),_e(.8,1.6));this.S.sacs.push(this.W.sacs.indexOf(e));let i=this.W.sacs.filter(s=>!s.dead).length;if(this.S.church)if(this.xp(50,"brood sac"),i){this.ui.say("INES",i===1?"One left. The walls are screaming, I can hear it from here.":qn(["That is one. Keep burning.","It felt that. Everything felt that.","Good. Do not stop moving."]));for(let s=0;s<3;s++)this.addFoe(qn(["thrall","thrall","ripper"]),_e(-5,5),_e(-146,-138),{hunt:1})}else this.bossIn()}}inside(e){return Math.abs(e.x)<20&&e.z>62&&e.z<98}token(e){let t=0;for(let n of this.foes)n!==e&&(n.atk&&!n.atk.T.structure||n.air&&!n.air.safe)&&t++;return t<(this.S.night?3:2)}addFoe(e,t,n,i={}){let s=new eh(this,e,t,n,i);return i.hunt&&(s.hunting=!0,s.aw=1,s.st="hunt"),this.foes.push(s),s}spawnDay(){this.clearFoes();let e=this.S;Bm.forEach(([t,n,i,s,o],a)=>{e.dead.includes(a)||s>e.nights||e.mode==="hold"&&!this.inside(H(n,0,i))&&a%3===0||n<-62&&e.nights>0&&a%2||this.addFoe(t,n,i,{id:a,feed:o,hpx:1+e.nights*.08})})}clearFoes(){this.foes.forEach(e=>e.dispose()),this.foes=[],this.boss=null}killed(e,t){let n=this.S;if(n.kills++,e.id!==void 0&&n.dead.push(e.id),t.silent&&n.silent++,this.xp(e.D.xp+(t.silent?12:0),t.silent?"silent":t.head?"headshot":""),(e.st1==="siege"||e.st==="siege"||e.side)&&this.siege&&this.siege.k++,e===this.boss)return this.win();if(Math.random()<(n.night?.2:.26)+(e.D.armor?1:0)){let i=!n.carbine||Math.random()<.55;this.drop(e.p,i?"shells":"rounds",i?2:6)}e.D.armor&&e.k==="knight"&&this.drop(e.p,"purge",1)}drop(e,t,n){let i=new Re(new $e(.2,.14,.15),new dt({color:t==="purge"?5909162:t==="shells"?9050642:6054470,emissive:t==="purge"?4856480:4199432,roughness:.5}));i.position.set(e.x+_e(-.4,.4),.09,e.z+_e(-.4,.4)),i.rotation.y=_e(6),this.g.scene.add(i),this.picks.push({m:i,k:t,n,t:90})}hitSeg(e,t){e.broken||(e.hp-=t*1.35,e.shake=.4,this.a.play("fence",H(e.x,1,e.z)),e.hp<=0&&(e.hp=0,e.broken=!0,this.W.restamp(e.col,!1),this.a.play("break",H(e.x,1,e.z)),this.ui.news("The "+e.n+" is down"),this.shake=.3,this.g.puff(H(e.x,1,e.z),40,{c:[.3,.26,.22],a:.5,sp:5,s:.1,life:1})))}hitGen(e){let t=this.W.gen;t.hp-=e*.55,this.g.sparks(H(t.x,1.2,t.z),10),this.a.play("clang",H(t.x,1,t.z)),!this.genW&&t.hp<t.max*.6&&(this.genW=1,this.ui.say("INES","They are on the generator! Get them off it!")),t.hp<=0&&!this.P.dead&&(t.hp=0,this.die("The generator died, and the dark came over the fence."),this.a.play("break",H(t.x,1,t.z)))}setGate(e,t){let n=this.W.segs[1];n.broken||(n.open=e,this.W.restamp(n.col,!e),t||this.a.play("fence",H(n.x,1,n.z)))}segCost(e){return e.broken?[{wood:3,scrap:2},"Rebuild the "+e.n]:e.hp<e.max*.97?[{wood:1},"Repair the "+e.n]:e.lvl<3?[{wood:4,scrap:1},"Brace the "+e.n]:null}doSeg(e){let t=this.segCost(e);!t||!this.can(t[0])||(this.pay(t[0]),this.a.play("hammer",H(e.x,1,e.z)),e.broken?(e.broken=!1,e.hp=e.max*.6,e.open||this.W.restamp(e.col,!0)):e.hp<e.max*.97?e.hp=Math.min(e.max,e.hp+e.max*.4):(e.lvl++,e.max+=170,e.hp=e.max,this.boards(e),this.xp(10,"built")),this.checkBuilt())}boards(e){for(;e.boards.length;)e.g.remove(e.boards.pop());let t=new Tt;this.wm||=new dt({color:10126440,roughness:.85});for(let n=0;n<e.lvl;n++)for(let i=0;i<4;i++){let s=_e(1.8,2.7),o=new Re(new $e(n===1?e.L*.24:.19,n===1?.19:s,.06),this.wm);o.position.set((i+.5-2)*e.L/4+_e(-.5,.5),n===1?_e(.7,1.8):s/2,.1+n*.06),o.rotation.z=_e(-.45,.45),o.castShadow=!0,t.add(o)}e.lvl&&(is(t),e.g.add(t),e.boards.push(t))}slotMeshes(){let e=(i,s=.7)=>new dt({color:i,roughness:.45,metalness:s}),t=e(2303272),n=e(9073752,0);this.ghost=new Ct({color:15214106,transparent:!0,opacity:.16,depthWrite:!1});for(let i of this.W.slots){let s=new Tt,o=(l,c,h,u,d,f=0,p=0)=>{let g=new Re(l,c);return g.position.set(h,u,d),g.rotation.set(f,0,p),g.castShadow=!0,s.add(g),g};if(i.k==="spikes"){for(let l=0;l<9;l++){let c=o(new Qt(.07,1.7,5),n,(l-4)*.85,.62,0,l%2?.75:-.75)}o(new yt(.07,.07,7.4,6),n,0,.42,0,0,Mi/2)}else if(i.k==="sentry"){for(let d=0;d<3;d++){let f=d*2.09;o(new yt(.03,.03,1.2,6),t,Math.sin(f)*.3,.5,Math.cos(f)*.3,Math.cos(f)*.55,-Math.sin(f)*.55)}let l=i.head=new Tt;l.position.y=1.15;let c=new Re(new $e(.24,.26,.5),t),h=new Re(new yt(.035,.035,.7,8),t);h.rotation.x=Mi/2,h.position.z=.5;let u=new Re(new vn(.03,6,5),new Ct({color:ho(16719888).multiplyScalar(4)}));u.position.set(.08,.1,.26),l.add(c,h,u),s.add(l)}else o(new yt(.05,.07,2.6,8),t,0,1.3,0),o(new $e(1.1,.5,.2),t,0,2.7,0,.2),i.em=o(new $e(1,.4,.04),new Ct({color:1380376}),0,2.7,.12,.2),i.L=this.g.light(H(i.x,2.2,i.z-4),8011007,70,15,.06),i.L.on=!1;is(s,[i.em]),s.position.set(i.x,0,i.z),s.rotation.y=i.ry,s.visible=!1,this.g.scene.add(s),i.g=s;let a=new Re(new $e(i.k==="spikes"?7:.9,i.k==="uv"?2.6:1.1,.9),this.ghost);a.position.set(i.x,i.k==="uv"?1.3:.55,i.z),a.rotation.y=i.ry,a.layers.set(1),this.g.scene.add(a),i.gh=a}}doSlot(e){let t=ad[e.k][1];e.lvl||!this.can(t)||(this.pay(t),e.lvl=1,e.hp=100,e.g.visible=!0,this.a.play("hammer",H(e.x,1,e.z)),this.xp(15,"built"),this.checkBuilt())}checkBuilt(){this.S.built=(this.S.built||0)+1}defences(e){let t=this.W,n=t.gen.on&&t.gen.hp>0&&!(this.director?.blackoutT>0),i=this.P;for(let s of t.slots)if(s.gh.visible=!s.lvl&&At(i.p,s)<14&&!this.S.night,!!s.lvl){if(s.cd-=e,s.k==="spikes"){for(let o of this.foes)if(!o.dead&&!o.air&&o.k!=="warlord"){let a=Math.abs(s.ry?o.p.z-s.z:o.p.x-s.x),l=Math.abs(s.ry?o.p.x-s.x:o.p.z-s.z);if(a<3.9&&l<.9&&!(o.spk>this.t)&&(o.spk=this.t+1.1,o.slow=1.2,o.hurt(24,{type:"trap",poise:12}),s.hp-=3.4,s.hp<=0)){s.lvl=0,s.g.visible=!1,this.a.play("break",H(s.x,1,s.z));break}}}else if(s.k==="uv"){if(s.L.on=n,s.em.material.color.set(n?9063679:1380376),n&&s.em.material.color.multiplyScalar(4),n)for(let o of this.foes)!o.dead&&Math.abs(o.p.x-s.x)<5.5&&o.p.z<s.z&&o.p.z>s.z-11&&(o.burn=Math.max(o.burn,.3))}else if(n){let o=null,a=23;for(let l of this.foes)if(!l.dead&&l.vis&&(l.hunting||l.st==="siege")){let c=At(l.p,s);c<a&&(a=c,o=l)}if(o){let l=Math.atan2(o.p.x-s.x,o.p.z-s.z)-s.ry;if(s.head.rotation.y=or(s.head.rotation.y,l,5*e),s.cd<=0&&Math.abs(fn(s.head.rotation.y,l))<.15){s.cd=.3;let c=H(o.p.x-s.x,0,o.p.z-s.z).normalize(),h=H(s.x,1.15,s.z).addScaledVector(c,.9);this.a.play("pistol",h),this.g.puff(h,4,{c:[6,3,.8],a:0,dir:c,sp:12,s:.014,life:.12,g:0,sprd:.3}),this.g.flash.position.copy(h),this.g.flash.intensity=34,o.hurt(7,{type:"gun",dir:c,ally:1,poise:5})}}}}for(let s of t.segs){s.shake>0&&(s.shake-=e);let o=s.broken?-1.42:(s.open,0);s.g.rotation.order="YXZ",s.g.rotation.x=ft(s.g.rotation.x,o+(s.shake>0?Math.sin(this.t*50)*.03:0)-(1-s.hp/s.max)*.12,7,e),s.gate&&(s.g.position.x=ft(s.g.position.x,s.open?s.x+11:s.x,4,e))}for(let s of t.towers)s.L.on=n,s.e.color.setHex(n?16777215:656131),n&&s.e.color.multiplyScalar(3+$t(this.t*6,s.x)*.8);t.gen.led.material.color.set(n?2162528:16719888).multiplyScalar(4),t.gen.light.c.set(n?3211120:16719888),t.gen.light.i=n?6:14,n&&(t.gen.g.position.y=Math.sin(this.t*70)*.006)}interact(e){let t=this.P,n=this.S,i=this.W,s=this.keys,o=this.prompts=[];if(this.use=null,this.fin=null,t.dead||this.busy())return;let a=null,l=(c,h)=>Math.hypot(c.x-t.p.x,c.z-t.p.z)<h&&Math.abs((c.y||0)-t.p.y)<1.5;if(t.aim<.5){let c=null,h=1e9,u,d=n.sk.reaper?1.4:1;for(let f of this.foes){if(f.dead||f.air||!f.vis||f.locked)continue;let p=At(t.p,f.p)-f.r,g=t.p.y-f.p.y,m=Math.abs(fn(this.yaw,Math.atan2(f.p.x-t.p.x,f.p.z-t.p.z))),x=null;g>2.2&&p<5.2*d&&m<.8&&f.st!=="cling"?x="leap":Math.abs(g)<1&&f.st==="stag"&&p<2.2?x="fin":Math.abs(g)<1&&!f.hunting&&f.st!=="siege"&&p<1.7*d&&Math.abs(fn(f.yaw,Math.atan2(t.p.x-f.p.x,t.p.z-f.p.z)))>1.5&&(x="silent"),x&&p+m<h&&(h=p+m,c=f,u=x)}c&&(o.push({k:"F",t:{leap:"Leap kill",fin:"Finish",silent:"Silent kill"}[u]}),this.fin=()=>this.execute(c,u))}for(let c of this.nests?.list||[])if(c.active&&!c.dead&&l(c,2.8)){o.push({k:"E",t:"Burn brood nest",s:this.count("purge")?"1 purge charge":"Requires a purge charge",no:!this.count("purge")}),this.count("purge")&&(this.use=()=>this.burnNest(c));break}if(!this.use){for(let c of i.loot)if(!c.open&&l(c,1.55)){o.push({k:"E",t:"Search"}),this.use=()=>this.openLoot(c);break}}if(!this.use){for(let c of i.notes)if(!c.got&&l(c,1.6)){o.push({k:"E",t:"Read"}),this.use=()=>{c.got=!0,n.notes.push(i.notes.indexOf(c)),this.mode="note",this.free(),Ra("#note div").innerHTML=`<h4>${c.t}</h4>${c.b}<small>Press any key to put it down</small>`,this.ui.show("#note"),this.xp(15,"note"),this.a.play("loot")};break}}if(!this.use)for(let c of i.climbs)Math.hypot(c.x-t.p.x,c.z-t.p.z)<1.3&&Math.abs(t.p.y-c.y0)<1&&(o.push({k:"E",t:"Climb"}),this.use=()=>{t.yaw=c.ry,t.tw={a:H(c.x,c.y0,c.z+Math.cos(c.ry+Mi)*.35),b:H(c.x,c.y1,c.z+.2),t:0,d:1.7,lin:1,climb:1,done:()=>{t.tw={a:t.p.clone(),b:H(c.tx,c.y1+.02,c.tz),t:0,d:.3}}}});for(let c of this.allies)c.show!==!1&&(c.down&&l(c.p,1.9)?(o.push({k:"E",t:"Hold to help "+c.name+" up"}),this.held("KeyE","rev"+c.name,1.5,e)&&(c.up(),this.a.play("heal"),this.ui.say(c.name.toUpperCase(),"I owe you one."),this.xp(20,"revive"))):!c.on&&l(c.p,2.6)&&!this.use&&(this.foes.some(u=>!u.dead&&At(u.p,c.p)<15&&(u.hunting||c.k==="cole"))?o.push({k:"E",t:"Clear the vampires first",no:1}):(o.push({k:"E",t:"Talk to "+c.name}),this.use=()=>this.recruit(c))));if(this.inside(t.p)||t.p.z>55&&Math.abs(t.p.x)<28){let c=i.gen;if(!c.on&&l(c,2.6)){let u={fuel:2,parts:2},d=this.can(u);o.push({k:"E",t:"Hold to start the generator",s:fr(u,f=>this.have(f)),no:!d}),d&&this.held("KeyE","gen",2.2,e)&&this.startGen()}else if(c.on&&c.hp<c.max*.97&&l(c,2.6)){let u={parts:1};o.push({k:"B",t:"Repair the generator",s:fr(u,d=>this.have(d)),no:!this.can(u)}),a={id:"g",f:()=>{this.can(u)&&(this.pay(u),c.hp=Math.min(c.max,c.hp+160),this.a.play("hammer"))}}}!this.use&&l(i.stash,2)&&(o.push({k:"E",t:"Stash materials",s:"keeps ammo, dressings and charges on you"}),this.use=()=>{let u=0;for(let d in n.inv)!["shells","rounds","medkit","purge"].includes(d)&&n.inv[d]&&(n.stash[d]=(n.stash[d]||0)+n.inv[d],u+=n.inv[d],n.inv[d]=0);this.ui.toast(u?`Stashed ${u} items`:"Nothing to stash"),this.a.play("loot")}),!this.use&&this.nearBench()&&(o.push({k:"E",t:"Workbench"}),this.use=()=>this.key("Tab")),!this.use&&!n.night&&l(i.bell,1.8)&&this.canNight()&&(o.push({k:"E",t:"Ring the bell",s:"brings the night on now"}),this.use=()=>{this.a.play("bell",t.p),this.nightfall()});let h=i.segs[1];if(!this.use&&!h.broken&&Math.abs(t.p.x)<6&&Math.abs(t.p.z-62)<2.4&&(o.push({k:"E",t:h.open?"Close the gate":"Open the gate"}),this.use=()=>this.setGate(!h.open)),!a){for(let u of i.slots)if(!u.lvl&&At(t.p,u)<(u.k==="spikes"?4:2.2)){let d=ad[u.k];o.push({k:"B",t:"Hold to build: "+d[0],s:fr(d[1],f=>this.have(f)),no:!this.can(d[1])}),a={id:"s"+i.slots.indexOf(u),f:()=>this.doSlot(u)};break}}if(!a)for(let u of i.segs){let d=Math.abs(u.nx)>.5,f=Math.abs(d?t.p.z-u.z:t.p.x-u.x),p=Math.abs(d?t.p.x-u.x:t.p.z-u.z);if(f<u.L/2&&p<2.1){let g=this.segCost(u);g&&(o.push({k:"B",t:g[1],s:fr(g[0],m=>this.have(m))+` &nbsp; ${Math.ceil(u.hp)}/${u.max}`,no:!this.can(g[0])}),a={id:"f"+u.n+u.lvl,f:()=>this.doSeg(u)});break}}}a&&this.held("KeyB",a.id,.7,e)&&a.f(),!this.keys.KeyE&&!this.keys.KeyB&&(this.holdT=0,this.holdI=null,this.holdDone=!1),this.holdT>0&&o.push({bar:et(this.holdT/this.holdD)})}held(e,t,n,i){return!this.keys[e]||(this.holdI!==t&&(this.holdI=t,this.holdT=0),this.holdDone&&this.holdDone>this.t)?!1:(this.holdD=n,this.holdT+=i,this.holdT>=n?(this.holdT=0,this.holdDone=this.t+.25,!0):!1)}execute(e,t){let n=this.P,i=this.S,s=e.k==="warlord",o=a=>{let l=H(Math.sin(n.yaw),0,Math.cos(n.yaw)),c=s?260*this.axeDmg():e.D.armor?(a?260:330)*this.axeDmg():9999;e.locked=!1,e.st==="stag"&&!s&&(e.stT=.1),e.poise=Math.max(e.poise,1),e.hurt(c,{type:"exec",silent:a,big:1,poise:a&&e.D.armor?999:0}),i.sk.feast&&(n.hp=Math.min(n.max,n.hp+25))};if(n.sw=null,t==="leap"){let a=e.p.clone();n.yaw=Math.atan2(a.x-n.p.x,a.z-n.p.z),a.x-=Math.sin(n.yaw)*(e.r+.3),a.z-=Math.cos(n.yaw)*(e.r+.3),e.locked=!0,this.slow=.3,this.a.play("swing",n.p),n.tw={a:n.p.clone(),b:a,t:0,d:.62,h:1.1,kill:1,lin:1,done:()=>{this.a.play("heavy",n.p),this.a.play("flesh",n.p),this.g.blood(e.c.world("chest"),H(Math.sin(n.yaw),0,Math.cos(n.yaw)),50),this.shake=.45,this.slow=.3;let l=!e.hunting;n.c.play("heavy",{speed:2.4}),o(l),this.noise(5)}};return}n.yaw=Math.atan2(e.p.x-n.p.x,e.p.z-n.p.z),s||(e.p.x=n.p.x+Math.sin(n.yaw)*(e.r+.62),e.p.z=n.p.z+Math.cos(n.yaw)*(e.r+.62)),e.locked=!0,n.c.play("exec",{speed:t==="silent"?1.25:1.1}),n.ex={e,t:0,n:0,back:t==="silent"||s,kill:()=>o(t==="silent")},s&&(n.ex.e={c:e.c,set yaw(a){},set locked(a){e.locked=a}}),this.noise(t==="silent"?3:6)}openLoot(e){let t=this.S,n=this.W.loot.indexOf(e);if(e.left){let h={};for(let u in e.left){let d=this.give(u,e.left[u]);d>0&&(h[u]=d)}if(Object.keys(h).length){e.left=h,this.ui.toast("Satchel full");return}e.left=null,this.shut(e,n);return}let i={},s=this.W.loot.filter((h,u)=>h.zone===e.zone&&u<n).length,o=Um[e.zone];o&&s<o.length&&!t.restock&&Object.assign(i,o[s]);let a=Fm[e.zone],l=Object.entries(a).flatMap(([h,u])=>Array(u[2]).fill(h)),c=e.type==="locker"||e.type==="ammo"?3:2;for(let h=0;h<c;h++){let u=qn(l),d=a[u];i[u]=(i[u]||0)+Math.round(_e(d[0],d[1]))}(e.type==="crate"||e.type==="locker")&&(i[e.type==="crate"?"wood":"scrap"]=(i[e.type==="crate"?"wood":"scrap"]||0)+1+(Math.random()*2|0)),"rounds"in i&&!t.carbine&&(i.shells=(i.shells||0)+2,delete i.rounds),this.a.play("loot",this.P.p),this.P.c.play("use",{speed:1.8}),this.P.useT=.45,this.P.useF=null,this.noise(3),e.left=i,this.openLoot(e)}shut(e,t){e.open=!0,this.S.opened.includes(t)||this.S.opened.push(t),e.type==="locker"?(e.lid.position.set(-.28,.85,.42),e.lid.rotation.y=-1.9):(e.lid.userData.p||=e.lid.position.clone(),e.lid.rotation.x=-1.25,e.lid.position.set(0,e.lid.userData.p.y+.2,-.3))}unshut(e){e.open=!1,e.left=null,e.type==="locker"?(e.lid.position.set(0,.85,.22),e.lid.rotation.y=0):e.lid.userData.p&&(e.lid.position.copy(e.lid.userData.p),e.lid.rotation.x=0)}recruit(e){e.met=e.on=!0,this.S[e.k]=!0,this.a.play("quest"),this.xp(80,e.name+" joined"),e.k==="mara"?(this.S.carbine=!0,this.give("rounds",24),this.P.mag.carbine=20,this.ui.say("MARA","Three days with that train for company. Take my spare carbine. You will want it."),this.ui.say("MARA","The tall ones in plate? Bullets slide off. Break their balance, then break them."),this.ui.hint("<kbd>1</kbd><kbd>2</kbd> switch guns. <kbd>Z</kbd> tells allies to hold or follow.")):(this.ui.say("COLE","They kept us in the yard like cattle. I stopped being polite about it."),this.ui.say("COLE","I know that cathedral. There are things growing on the pillars. Violet fire is all that hurts them.")),this.checkpoint()}startGen(){let e=this.S;this.pay({fuel:2,parts:2}),e.gen=this.W.gen.on=!0,this.a.play("engine",H(0,1,80)),this.a.play("quest"),this.xp(60,"power restored"),this.ui.say("INES","Lights! Real lights. Every dead thing in the city can see us now."),this.ui.say("INES","Brace the fence before dark. Ring the bell when you are ready, or wait for them."),this.checkpoint()}canNight(){let e=this.S;return e.home&&!e.church}noClock(){return this.S.church||!this.S.home}nightfall(){let e=this.S;if(e.night)return;let t=()=>{e.night=!0,this.genW=0,this.W.gen.hp=this.W.gen.max,this.clearFoes();let n=km(e.nights),i=[];for(let s in n)for(let o=0;o<n[s];o++)i.push([s,s==="thrall"?_e()*.92:s==="ripper"?_e(.2,1):_e(.4,1)]);i.sort((s,o)=>s[1]-o[1]),this.siege={q:i.map(s=>s[0]),n:i.length,k:0,t:5},this.setGate(!1,1),this.a.play("quest"),this.a.play("thunder"),this.ui.news(e.nights===0?"Containment has failed":"Night "+(e.nights+1)+". They are coming"),this.ui.say("INES",e.nights===0?"Every eye in that field just opened. Hold the fence. Protect the generator.":qn(["More of them tonight. Bigger, too.","Same fence, worse company. Hold it."])),this.inside(this.P.p)||this.ui.say("INES","You are outside the wire! Get back here!"),this.W.horde.forEach(s=>s.visible=!0)};this.save(this.P.p.z>40&&Math.abs(this.P.p.x)<40?this.P.p:H(0,0,74)),e.nights===0&&e.mode==="story"?this.cine("trailer_S08_00001_.mp4",[[.3,"The fuel holds. The fence might not."],[4,"Beyond the wire, the field opens its eyes."]],t):t()}nightLeft(){return this.siege?this.siege.n-this.siege.k:0}siegeTick(e){let t=this.siege;if(!t)return;t.t-=e;let n=this.foes.filter(i=>!i.dead).length;if(t.q.length&&t.t<=0&&n<(this.g.q.lights>8?17:13)){t.t=_e(.5,1.9)*(this.S.nights?.62:1.1);let i=t.q.shift(),s=Math.random(),[o,a]=s<.5?[_e(-9,9),_e(41,46)]:s<.75?[_e(-54,-46),_e(66,92)]:[_e(46,54),_e(66,92)],l=this.addFoe(i,o,a,{st:"siege",side:1,hpx:1+this.S.nights*.08});l.yaw=Math.atan2(-o,80-a)}(t.k>=t.n||!t.q.length&&n===0)&&this.dawn()}dawn(){let e=this.S;this.siege=null,e.night=!1,e.nights++,this.nests.grow(),this.nests.onDawn(),this.director.onDawn(),e.time=e.mode==="hold"?150:600,e.dead=[],this.W.horde.forEach(t=>t.visible=!1),this.W.gen.hp=this.W.gen.max,this.a.play("bell",H(3.6,2,85)),this.a.play("quest"),this.ui.news("Dawn. "+e.nights+(e.nights===1?" night":" nights")+" survived"),this.xp(120+e.nights*40,"survived the night");for(let t of this.W.segs)t.broken||(t.hp=Math.min(t.max,t.hp+t.max*.25));e.restock=1,e.opened=e.opened.filter(t=>Math.random()<.55?(this.unshut(this.W.loot[t]),!1):!0),this.spawnDay(),e.mode==="story"?e.nights===1?(this.ui.say("INES","You are alive. Good. I have two voices on the radio, Mara and Cole."),this.ui.say("INES","She is in the metro, east. He is in the courtyard, north-west. We need them both.")):e.mara&&e.cole&&this.ui.say("COLE","They come from the cathedral. All of them. We end it there."):(this.S.stash.wood=(this.S.stash.wood||0)+8,this.S.stash.scrap=(this.S.stash.scrap||0)+8,this.S.stash.powder=(this.S.stash.powder||0)+3,this.S.stash.shells=(this.S.stash.shells||0)+10,this.S.stash.parts=(this.S.stash.parts||0)+2,this.ui.toast("Supplies added to the stash"),this.setGate(!0,1)),this.checkpoint(H(0,0,74))}bossIn(){let e=()=>{this.clearFoes();let t=this.boss=this.addFoe("warlord",0,-139,{hunt:1});t.p.y=14,t.yaw=0,t.air={a:H(0,15,-138),b:H(0,0,-136),t:0,d:.7,h:0},this.S.boss=!0,this.a.play("roar",t.p),this.ui.say("MARA","What in God\u2019s name...",2),this.ui.say("COLE","Not His. Together. Now!"),this.P.p.set(0,0,-122),this.P.v.set(0,0,0),this.yaw=Mi,this.allies.forEach((n,i)=>{n.on&&(n.p.set(i?2.5:-2.5,0,-119),n.down=!1,n.hp=n.max)}),this.ui.hint("Sweeps can be dodged through. When he raises both fists, get clear. Purge charges break his armour.",12)};this.checkpoint(H(0,0,-112)),this.cine("trailer_S06_00001_.mp4",[[.2,"The last sac burns."],[4.6,"And what it was feeding wakes up."]],e)}bossAdds(e){for(let t=0;t<3+e;t++){let n=t%2?1:-1;this.addFoe(t<e?"ripper":"thrall",n*_e(9.6,13),_e(-146,-100),{hunt:1})}for(let t of[-1,1])this.drop(H(t*4,0,-112-e*8),e===1?"shells":"purge",e===1?6:1)}win(){this.won=1,this.slow=1.4,this.foes.forEach(e=>{e.dead||e.die()}),this.S.done=!0,this.clearSave(),localStorage.damnedDone=1,setTimeout(()=>{this.ui.news("The Warlord is dead"),this.ui.say("INES","They stopped. All of them, all at once. They just... stopped."),this.ui.say("MARA","Is that light? Is that actual light?")},2500),this.endT=11}cine(e,t,n){this.mode="cine",this.free(),this.ui.show("#hud",!1),this.ui.cine(e,t,()=>{this.play(),n()})}story(e){let t=this.S,n=this.P,i=n.p,s=this.W,o=this.ui,a=(u,d,f,p)=>({x:u,z:d,l:f,y:p}),l=(u,d)=>{t.seen[u]||(t.seen[u]=1,d())},c,h=u=>this.count(u)+(t.stash[u]||0);if(t.done)c={t:"It is over",d:"Watch the sun come up"};else if(t.night){let u=s.segs.filter(d=>d.broken);c={t:"Hold the line until dawn",d:"Protect the generator"+(u.length?`
Breach: `+u.map(d=>d.n).join(", "):""),m:this.inside(i)?u.map(d=>a(d.x,d.z,"Breach")):[a(0,64,"Safehouse")]}}else if(!t.crossed)c={t:"Cross the quarantine bridge",d:"Head east into the city",m:[a(-60,0,"City")]},i.x>-61&&(t.crossed=!0,o.say("INES","Someone actually crossed. Follow the red flares south. There is a fence with my light on it."),this.checkpoint());else if(!t.home)c={t:"Reach the safehouse",d:"Follow the main street south",m:[a(0,64,"Safehouse")]},this.inside(i)&&(t.home=!0,t.time=660,this.a.play("quest"),o.say("INES","Welcome to what is left. The generator is dead, and at nightfall so are we."),o.say("INES","Fuel yard is north-east. The army camp, north-west, has parts. Take what you can carry."),o.hint("<kbd>E</kbd> at the stash stores materials. <kbd>Tab</kbd> opens your satchel, crafting and skills. <kbd>X</kbd> shows nearby loot.",14),this.checkpoint());else if(t.mode==="hold")c={t:"Prepare for night "+(t.nights+1),d:"Build, craft, then ring the bell",m:[a(3.6,85.4,"Bell")]};else if(t.gen){if(t.nights<1)c={t:"Prepare for the night",d:`Brace the fence and build traps
Ring the bell when ready`,m:[a(3.6,85.4,"Bell")]};else if(!t.mara||!t.cole)c={t:"Find the other hunters",d:`Mara: ${t.mara?"with you":"metro tunnel, east"}
Cole: ${t.cole?"with you":"courtyard, north-west"}`,m:[...t.mara?[]:[a(i.x>58?128:58,i.x>58?-3:-1,"Mara")],...t.cole?[]:[i.x>-16?a(-10,-43,"Cole"):a(-45.6,-24,"Cole")]]};else if(t.nights<2)c={t:"Survive one more night",d:"Get ready, then ring the bell",m:[a(3.6,85.4,"Bell")]};else if(t.church)if(t.boss)c={t:"Kill the Warlord",d:"Dodge, break his balance, finish him"};else{let u=s.sacs.filter(d=>!d.dead);c={t:"Burn the brood sacs",d:`${5-u.length}/5 destroyed
Throw purge charges with G`,m:u.map(d=>a(d.x,d.z,"",d.y+1.3))}}else if(c={t:"End it at the cathedral",d:`Purge charges ${h("purge")} (craft at least 3)`,m:[a(0,-88,"Cathedral")]},i.z<-92&&Math.abs(i.x)<16){t.church=!0,this.clearFoes(),this.a.play("quest"),o.say("MARA","Five sacs on the pillars. Violet fire, up close.");for(let[u,d,f]of[["thrall",3,-110],["thrall",-4,-118],["ripper",1,-128],["stalker",9,-122],["thrall",4,-136],["ripper",-3,-140]])this.addFoe(u,d,f,{});this.checkpoint(H(0,0,-94))}}else{let u=h("fuel"),d=h("parts"),f=u>=2&&d>=2;c={t:"Restore the power",d:`Fuel ${Math.min(u,2)}/2
Machine parts ${Math.min(d,2)}/2`+(f?`
Return to the generator`:""),m:f?[a(0,80,"Generator")]:[...u<2?[a(38,20,"Fuel yard")]:[],...d<2?[a(-36,14,"Army camp")]:[]]}}if(this.obj=c,t.home&&!t.night&&!this.noClock()&&!t.done){let u=t.time;t.time-=e;for(let[d,f]of[[120,"Two minutes of light left. Start walking."],[30,"Thirty seconds. Get inside the wire!"]])u>d&&t.time<=d&&o.say("INES",f);t.time<=0&&this.nightfall()}if(t.mode==="story"&&(i.x<-150&&l("h1",()=>o.hint("<kbd>W A S D</kbd> move, <kbd>Shift</kbd> sprint, <kbd>Mouse</kbd> look.<br>Follow the red diamond.")),i.x>-150&&i.x<-120&&l("h2",()=>o.hint("One of them is feeding with its back to you. <kbd>C</kbd> to crouch. Get close behind it and press <kbd>F</kbd>.",12)),i.x>-120&&i.x<-80&&l("h3",()=>o.hint("<kbd>Left click</kbd> axes. Hold for a heavy blow. <kbd>Space</kbd> dodges, <kbd>Q</kbd> parries. Staggered enemies can be finished with <kbd>F</kbd>.",13)),i.x>-86&&i.x<-62&&l("h4",()=>o.hint("<kbd>Right click</kbd> to aim, <kbd>Left click</kbd> to fire, <kbd>R</kbd> to reload. Aim for the head. Gunshots carry.",12)),t.gen&&l("h5",()=>o.hint("Hold <kbd>B</kbd> at a fence to brace it, or at a red outline to build a trap.",14)),i.x<-20&&i.z<-20&&i.z>-60&&l("h6",()=>o.hint("A ladder in the north-east corner leads to the balcony. Drop on them from above with <kbd>F</kbd>.",12)),this.foes.some(u=>u.k==="knight"&&u.dist<18)&&l("h7",()=>o.hint("Dread Knight. Plate turns bullets and light blows. Use heavy attacks, parries or purge charges.",12))),this.endT>0&&(this.endT-=e)<=0){this.mode="end",this.free(),o.show("#hud",!1);let u=t.t/60|0;o.card("Dawn",`Build for the night. Fight for the dawn.

${t.kills} vampires destroyed, ${t.silent} without a sound
${t.nights} nights survived, level ${t.lvl}
${u} ${u===1?"minute":"minutes"}`,[["Hold the line: endless nights",()=>this.start("hold")],["Title screen",()=>this.title()]])}}save(e){let t=this.S,n=this.W;t.hp=Math.max(40,this.P.hp),t.mag=this.P.mag,t.segs=n.segs.map(i=>[i.hp,i.max,i.lvl,i.broken]),t.slots=n.slots.map(i=>[i.lvl,i.hp]),t.world||(t.world=ih()),t.world.nests=this.nests.serialize(),localStorage.damnedSave=JSON.stringify({S:{...t,night:!1},pos:[e.x,e.y,e.z],yaw:this.yaw,atNight:t.night})}checkpoint(e){this.save(e||this.P.p),this.ui.toast("Checkpoint saved")}clearSave(){localStorage.removeItem("damnedSave")}load(){let e;try{e=JSON.parse(localStorage.damnedSave)}catch{return this.start("story")}this.reset({...oh(),...e.S},e.pos,e.yaw),this.play(),this.S.boss&&(this.S.boss=!1,this.bossIn())}reset(e,t,n){this.S=e,this.S.world=zm(e.world,e.world?.seed),this.nests.reset(this.S.world.nests,this.S.world.seed,e.nights||0),this.director.reset();let i=this.P,s=this.W;Object.assign(i,{dead:!1,roll:0,tw:null,ex:null,sw:null,useT:0,reT:0,thT:0,aim:0,wantC:!1,crouch:0,vy:0,st:100,gun:"shotgun",mag:e.mag,hurtT:0,fcd:0,next:null,lock:null}),this.recalc(),i.hp=Math.min(i.max,e.hp),i.p.set(...t),i.v.set(0,0,0),i.yaw=this.yaw=n,this.pitch=-.05,i.c.act=null,i.c.fall=0,i.c.body.rotation.x=0,this.siege=null,this.won=0,this.endT=0,this.camP=null,this.ui.clearSubs(),this.picks.forEach(a=>this.g.scene.remove(a.m)),this.picks=[],this.bombs.forEach(a=>this.g.scene.remove(a.m)),this.bombs=[],s.loot.forEach((a,l)=>e.opened.includes(l)?this.shut(a,l):this.unshut(a)),s.notes.forEach((a,l)=>a.got=e.notes.includes(l)),s.segs.forEach((a,l)=>{let c=e.segs?.[l]||[260,260,0,!1];a.hp=c[0],a.max=c[1],a.lvl=c[2],a.broken=c[3],a.open=!1,s.restamp(a.col,!a.broken),this.boards(a)}),this.setGate(!e.night,1),s.slots.forEach((a,l)=>{let c=e.slots?.[l]||[0,0];a.lvl=c[0],a.hp=c[1],a.g.visible=!!a.lvl,a.L&&!a.lvl&&(a.L.on=!1)}),s.gen.on=e.gen,s.gen.hp=s.gen.max,s.sacs.forEach((a,l)=>{a.dead=e.sacs.includes(l),a.hp=100,a.m.visible=!a.dead}),s.horde.forEach(a=>a.visible=!1);let o=[[128.5,-3],[-45.6,-24]];if(this.allies.forEach((a,l)=>{a.on=a.met=!!e[a.k],a.down=!1,a.hp=a.max,a.holdP=null,a.show=!0,a.on?a.p.set(t[0]+(l?1.5:-1.5),t[1],t[2]+1.5):a.p.set(o[l][0],0,o[l][1])}),e.church){if(this.clearFoes(),!e.boss)for(let[a,l,c]of[["thrall",3,-110],["ripper",1,-128],["thrall",4,-136]])this.addFoe(a,l,c,{})}else this.spawnDay();this.applyLight(1),this.ui.show("#hud")}start(e){if(this.a.start(),e==="hold"){let t=oh();Object.assign(t,{mode:"hold",home:!0,crossed:!0,gen:!0,mara:!0,cole:!0,carbine:!0,time:150,nights:0,lvl:4,pts:3,mag:{shotgun:6,carbine:20},inv:{shells:12,rounds:40,medkit:2,purge:2},stash:{wood:24,scrap:24,cloth:8,alcohol:4,powder:8,silver:4,parts:10}}),this.reset(t,[0,0,74],Mi),this.play(),this.save(this.P.p),this.ui.hint("Hold <kbd>B</kbd> at fences and red outlines to build. Ring the bell when you are ready.",12);return}this.clearSave(),this.reset(oh(),[-162,0,1.5],Mi/2),this.cine("trailer_S01_00001_.mp4",[[.4,"The army held the bridge for nine hours."],[3.6,"Then the lights went out."]],()=>{this.save(this.P.p),this.ui.news("Containment has failed"),this.ui.say("INES","If anyone can hear this, stay off the bridge."),this.ui.say("INES","If you are already on it, do not stop walking.")})}title(){this.mode="menu",this.free(),this.ui.show("#hud",!1),this.ui.show("#menu"),Ra("#mCont").hidden=!localStorage.damnedSave}applyLight(e){let t=this.S,n=this.P,i=this.W,s=this.g,o=t.done||this.endT>0?pr.dawn:t.night?pr.night:t.home&&t.time<150&&!t.church&&t.mode!=="hold"?pr.late:pr.dusk,a=i.indoors(n.p.x,n.p.z);if(this.inz=a,a>=0&&!t.done){let c=i.roofs[a];o={...o,...c[2]>100?pr.metro:c[1]<-100?pr.church:pr.shop}}let l=this.L||=Object.fromEntries(Object.entries(o).map(([c,h])=>[c,typeof h=="number"&&h>255?ho(h):h]));for(let c in o)l[c].isColor?l[c].lerp(ho(o[c]),e):l[c]=Pt(l[c],o[c],e);if(s.scene.fog.color.copy(l.fog),s.scene.fog.density=l.den,Ot.uFogC.value.copy(l.fog),s.skyU.uTop.value.copy(l.top),s.skyU.uHor.value.copy(l.hor),s.skyU.uGl.value=l.gl,s.skyU.uFire.value=l.fire,s.hemi.intensity=l.hemi,s.hemi.color.copy(l.hc),s.hemi.groundColor.copy(l.gc),s.sunBaseIntensity=l.sun,s.sunBaseColor.copy(l.sc),s.stormExposure=a<0?1:.15,s.rim&&(s.rim.intensity=.26+l.sun*.12),s.grade.uniforms.uExp.value=l.exp*this.opt.br,s.scene.environmentIntensity=l.env,s.hdri){let c=t.done||this.endT>0?"dawn":t.night?"night":"dusk";s.hdri[c]&&s.scene.environment!==s.hdri[c]&&(s.scene.environment=s.hdri[c])}this.director?.blackoutT>0&&(s.hemi.intensity*=.35,s.sunBaseIntensity=0,s.scene.environmentIntensity*=.25,s.rim&&(s.rim.intensity*=.2))}camera(e){let t=this.P,n=t.aim,i=this.g.cam,s=this.W;t.dead&&(this.pitch=ft(this.pitch,-.5,1.5,e));let o=t.ex||t.tw&&t.tw.kill?1:0;this.exk=ft(this.exk||0,o,7,e);let a=t.sp>5?1:0;this.rk=ft(this.rk||0,a,4,e);let l=this.yaw,c=this.pitch,h=H(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),u=H(-Math.cos(l),0,Math.sin(l)),d=Bn.copy(t.p);this.cy=this.cy===void 0||Math.abs(this.cy-t.p.y)>4?t.p.y:ft(this.cy,t.p.y,14,e),d.y=this.cy+Pt(1.56,1.02,t.crouch)+(t.dead?-.7:0)+n*.04;let f=this.boss&&!this.boss.dead?1:0,p=Pt(2.55+this.rk*.45+f*.9,1.4,n)-this.exk*.55,g=Pt(.56,.62,n)+this.exk*.25,m=X_.copy(d).addScaledVector(u,g),x=s.ray(d,rh.copy(d).addScaledVector(u,g+.25));x<1&&m.copy(d).addScaledVector(u,Math.max(0,x*(g+.25)-.25));let y=rh.copy(m).addScaledVector(h,-p-.25);x=s.ray(m,y);let b=Math.max(.35,x*(p+.25)-.25);this.cd=this.cd===void 0||b<this.cd?b:ft(this.cd,b,6,e),i.position.copy(m).addScaledVector(h,-this.cd),i.position.y<this.cy*0+.22&&(i.position.y=.22),this.shake=Math.max(0,this.shake-e*1.4);let M=this.shake*this.shake*.35+this.rk*.004,w=this.t*22;i.rotation.set(0,0,0),i.lookAt(rh.copy(i.position).add(h)),i.rotateX(($t(w,3)-.5)*M),i.rotateY(($t(w,9)-.5)*M),i.rotateZ(($t(w,15)-.5)*M);let S=Pt(60+this.rk*6,43,n)-this.exk*9;Math.abs(i.fov-S)>.02&&(i.fov=S,i.updateProjectionMatrix()),t.c.root.visible=this.cd>.55;let v=this.g.torch;v.intensity=ft(v.intensity,t.torch?230:0,14,e),v.position.copy(i.position).addScaledVector(u,.15).addScaledVector(h,.5+this.cd*.8),v.target.position.copy(v.position).addScaledVector(h,10)}step(e){let t=this.S,n=this.P;e=Math.min(e,.05),this.t+=e,this.slow=Math.max(0,this.slow-e),this.ts=ft(this.ts,this.slow>0?.32:1,16,e);let i=e*this.ts;this.stop>0&&(this.stop-=e,i*=.06),t.t+=e,this.hitT-=e,this.senseT-=e,this.senseC-=e,this.ft-=i,this.ft<=0&&(this.ft=.4,this.W.flow(n.p.x,n.p.z)),this.player(i);for(let a of this.foes)a.update(i);this.foes.some(a=>a.gone)&&(this.foes=this.foes.filter(a=>(a.gone&&a.dispose(),!a.gone)));for(let a of this.allies)a.update(i);this.interact(i),this.defences(i),this.nests.update(i,this),this.director.update(i),t.night&&this.siegeTick(i),this.story(i);for(let a of this.bombs){a.t+=i,a.v.y-=15*i;let l=Bn.copy(a.m.position).addScaledVector(a.v,i),c=this.W.ray(a.m.position,l),h=this.foes.some(d=>!d.dead&&Math.hypot(d.p.x-l.x,d.p.z-l.z)<d.r+.2&&l.y<d.p.y+d.c.h&&l.y>d.p.y),u=this.W.sacs.some(d=>!d.dead&&Math.hypot(d.x-l.x,d.y-l.y,d.z-l.z)<1.2);a.m.position.copy(l),this.g.puff(l,1,{c:[1.2,.4,3],a:0,sp:.4,s:.03,life:.4,g:0}),(l.y<.1||c<1||h||u||a.t>3)&&(a.x=1,c<1&&a.m.position.addScaledVector(a.v,-i),this.purge(a.m.position.clone().setY(Math.max(.3,a.m.position.y))),this.g.scene.remove(a.m))}if(this.bombs=this.bombs.filter(a=>!a.x),this.beamT>0){this.beamT-=i*1.7;let a=1-this.beamT;this.beam.scale.setScalar(.6+6*Math.pow(a,.4)),this.beam.material.opacity=Math.max(0,this.beamT)*.3,this.purL.i=260*Math.max(0,this.beamT),this.beamT<=0&&(this.beam.visible=!1,this.purL.on=!1)}this.muT>0&&(this.muT-=i)<=0&&(this.muz.visible=!1);for(let a of this.picks){if(a.t-=i,a.m.position.y=.12+Math.sin(this.t*3)*.03,At(a.m.position,n.p)<1.3&&!n.dead){let l=this.give(a.k,a.n);l<a.n&&this.a.play("reload"),a.n=l}(a.n<=0||a.t<=0)&&(this.g.scene.remove(a.m),a.x=1)}this.picks=this.picks.filter(a=>!a.x);for(let a of this.W.sacs)if(!a.dead){a.t=Math.max(0,a.t-i*3);let l=1+Math.sin(this.t*2.2+a.z)*.04+a.t*.08;a.m.scale.setScalar(l),a.m.material.emissiveIntensity=1+Math.sin(this.t*2.2+a.z)*.5+a.t*5}if(this.inz<0&&this.g.storm.age>=4&&Math.random()<e*.055){let a=this.g.strike(n.p,this.yaw);setTimeout(()=>this.a.play("thunder"),a)}for(let a of this.W.bodies)a.visible=a.position.distanceTo(n.p)<34;for(let a of this.W.loot)a.g.visible=a.g.position.distanceTo(n.p)<38;this.applyLight(1-Math.exp(-1.6*e)),this.camera(e);let s=this.g.grade.uniforms;s.uHurt.value=n.hurtT*.8,s.uLow.value=n.hp/n.max<.3?.55*(1-n.hp/n.max/.3)+.2:0,s.uSense.value=ft(s.uSense.value,this.senseT>0?1:0,8,e),s.uFade.value=ft(s.uFade.value,0,3,e),s.uWarm.value=ft(s.uWarm.value,t.done?1:0,.6,e),s.uBlood.value=ft(s.uBlood.value,this.director?.eventKind()==="blood_moon"?.85:0,2,e),this.g.uv=this.senseT>0||this.purL.on?1:0;let o=this.foes.filter(a=>!a.dead&&(a.hunting||a.st==="siege")&&a.dist<32).length;this.a.tick(e,{cam:this.g.cam,danger:this.boss&&!this.boss.dead?1:et(o/5+(o?.3:0)+(t.night?.25:0)),inside:this.inz>=0,gen:this.W.gen.on&&At(n.p,this.W.gen)<40?H(0,1,80):null,hp:n.hp/n.max}),this.ui.tick(e),this.g.tick(i,this.t,n.p,e)}};var lh=class extends $o{constructor(e){super(e),this.type=Nt}parse(e){let o=function(_,T){switch(_){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},u=function(_,T,E){T=T||1024;let I=_.pos,P=-1,D=0,U="",z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(I,I+128)));for(;0>(P=z.indexOf(`
`))&&D<T&&I<_.byteLength;)U+=z,D+=z.length,I+=128,z=String.fromCharCode.apply(null,new Uint16Array(_.subarray(I,I+128)));return-1<P?(E!==!1&&(_.pos+=D+P+1),U+z.slice(0,P)):!1},d=function(_){let T=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,z;for((_.pos>=_.byteLength||!(U=u(_)))&&o(1,"no header found"),(z=U.match(T))||o(3,"bad initial token"),D.valid|=1,D.programtype=z[1],D.string+=U+`
`;U=u(_),U!==!1;){if(D.string+=U+`
`,U.charAt(0)==="#"){D.comments+=U+`
`;continue}if((z=U.match(E))&&(D.gamma=parseFloat(z[1])),(z=U.match(C))&&(D.exposure=parseFloat(z[1])),(z=U.match(I))&&(D.valid|=2,D.format=z[1]),(z=U.match(P))&&(D.valid|=4,D.height=parseInt(z[1],10),D.width=parseInt(z[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(_,T,E){let C=T;if(C<8||C>32767||_[0]!==2||_[1]!==2||_[2]&128)return new Uint8Array(_);C!==(_[2]<<8|_[3])&&o(3,"wrong scanline width");let I=new Uint8Array(4*T*E);I.length||o(4,"unable to allocate buffer space");let P=0,D=0,U=4*C,z=new Uint8Array(4),k=new Uint8Array(U),K=E;for(;K>0&&D<_.byteLength;){D+4>_.byteLength&&o(1),z[0]=_[D++],z[1]=_[D++],z[2]=_[D++],z[3]=_[D++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=C)&&o(3,"bad rgbe scanline format");let X=0,Z;for(;X<U&&D<_.byteLength;){Z=_[D++];let he=Z>128;if(he&&(Z-=128),(Z===0||X+Z>U)&&o(3,"bad scanline data"),he){let Ne=_[D++];for(let q=0;q<Z;q++)k[X++]=Ne}else k.set(_.subarray(D,D+Z),X),X+=Z,D+=Z}let oe=C;for(let he=0;he<oe;he++){let Ne=0;I[P]=k[he+Ne],Ne+=C,I[P+1]=k[he+Ne],Ne+=C,I[P+2]=k[he+Ne],Ne+=C,I[P+3]=k[he+Ne],P+=4}K--}return I},p=function(_,T,E,C){let I=_[T+3],P=Math.pow(2,I-128)/255;E[C+0]=_[T+0]*P,E[C+1]=_[T+1]*P,E[C+2]=_[T+2]*P,E[C+3]=1},g=function(_,T,E,C){let I=_[T+3],P=Math.pow(2,I-128)/255;E[C+0]=bs.toHalfFloat(Math.min(_[T+0]*P,65504)),E[C+1]=bs.toHalfFloat(Math.min(_[T+1]*P,65504)),E[C+2]=bs.toHalfFloat(Math.min(_[T+2]*P,65504)),E[C+3]=bs.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let x=d(m),y=x.width,b=x.height,M=f(m.subarray(m.pos),y,b),w,S,v;switch(this.type){case hn:v=M.length/4;let _=new Float32Array(v*4);for(let E=0;E<v;E++)p(M,E*4,_,E*4);w=_,S=hn;break;case Nt:v=M.length/4;let T=new Uint16Array(v*4);for(let E=0;E<v;E++)g(M,E*4,T,E*4);w=T,S=Nt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:b,data:w,header:x.string,gamma:x.gamma,exposure:x.exposure,type:S,colorSpace:xn,minFilter:St,magFilter:St,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function Gm(r){let e=new Map,t=new Map,n=r.clone();return Vm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,o=e.get(i),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function Vm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)Vm(r.children[n],e.children[n],t)}var ch=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new hh(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hh(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Rd(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ji.extractUrlBase(e);o=Ji.resolveURL(c,this.path)}else o=Ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Zs(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Km){try{o[lt.KHR_BINARY_GLTF]=new Cd(e)}catch(u){i&&i(u);return}s=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ud(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new dd;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Pd(s,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new Ld;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new Id;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function q_(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function qt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ud=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new _s(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ys(h),c.distance=u;break;case"spot":c=new Qs(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},dd=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new re(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(i)}},fd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ee(s,s)}return Promise.all(i)}},md=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},gd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},vd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],xn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Vt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},yd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},_d=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(s[0],s[1],s[2],xn),Promise.all(i)}},bd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Md=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(s[0],s[1],s[2],xn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Vt)),Promise.all(i)}},Sd=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},wd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return qt(this.parser,e,this.name)!==null?Cn:null}extendMaterialParams(e,t){let n=qt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Td=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Ed=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ad=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},hh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Rd=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==li.TRIANGLES&&c.mode!==li.TRIANGLE_STRIP&&c.mode!==li.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let g=new Pe,m=new F,x=new Ut,y=new F(1,1,1),b=new gi(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&x.fromBufferAttribute(l.ROTATION,w),l.SCALE&&y.fromBufferAttribute(l.SCALE,w),b.setMatrixAt(w,g.compose(m,x,y));let M=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];b.instanceColor=new Sn(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let v=b.geometry;M=new at,M.name=v.name;for(let _ in v.attributes)M.setAttribute(_,v.attributes[_]);for(let _ in v.morphAttributes)M.morphAttributes[_]=v.morphAttributes[_];v.index!==null&&M.setIndex(v.index),M.morphTargetsRelative=v.morphTargetsRelative;for(let _ of v.groups)M.addGroup(_.start,_.count,_.materialIndex);v.boundingBox!==null&&(M.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(M.boundingSphere=v.boundingSphere.clone()),M.drawRange.start=v.drawRange.start,M.drawRange.count=v.drawRange.count,M.userData=Object.assign({},v.userData),b.geometry=M}let S=l[w];M.setAttribute(w,new Sn(S.array,S.itemSize,S.normalized))}jt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Km="glTF",Pa=12,Wm={JSON:1313821514,BIN:5130562},Cd=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Km)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Pa,s=new DataView(e,Pa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Wm.JSON){let c=new Uint8Array(e,Pa+o,a);this.content=n.decode(c)}else if(l===Wm.BIN){let c=Pa+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Nd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Nd[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=uo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let g=f.attributes[p],m=l[p];m!==void 0&&(g.normalized=m)}u(f)},a,c,xn,d)})})}},Ld=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Id=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},uh=class extends Ci{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,g=p-c,m=-2*f+3*d,x=f-d,y=1-m,b=x-d+u;for(let M=0;M!==a;M++){let w=o[g+M+a],S=o[g+M+l]*h,v=o[p+M+a],_=o[p+M]*h;s[M]=y*w+b*S+m*v+x*_}return s}},Y_=new Ut,Dd=class extends uh{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Y_.fromArray(s).normalize().toArray(s),s}},li={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xm={9728:Rt,9729:St,9984:Qr,9985:Wl,9986:oa,9987:Ln},qm={33071:In,33648:Ir,10497:ei},ld={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K_={CUBICSPLINE:void 0,LINEAR:ks,STEP:Bs},cd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z_(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),r.DefaultMaterial}function mr(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j_(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function J_(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Q_(r){let e,t=r.extensions&&r.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hd(t.attributes):e=r.indices+":"+hd(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+hd(r.targets[n]);return e}function hd(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Fd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $_(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var eb=new Pe,Ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new q_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?(this.textureLoader=new js(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new na(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return mr(s,a,i),Ui(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ji.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ld[i.type],a=uo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ze(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=ld[i.type],c=uo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,g,m;if(f&&f!==u){let x=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+x+":"+i.count,b=t.cache.get(y);b||(g=new c(a,x*f,i.count*f/h),b=new Hr(g,f/h),t.cache.add(y,b)),m=new Gr(b,l,d%f/h,p)}else a===null?g=new c(i.count*l):g=new c(a,d,i.count*l),m=new Ze(g,l,p);if(i.sparse!==void 0){let x=ld.SCALAR,y=uo[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new y(o[1],b,i.sparse.count*x),S=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new Ze(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,_=w.length;v<_;v++){let T=w[v];if(m.setX(T,S[v*l]),l>=2&&m.setY(T,S[v*l+1]),l>=3&&m.setZ(T,S[v*l+2]),l>=4&&m.setW(T,S[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Xm[d.magFilter]||St,h.minFilter=Xm[d.minFilter]||Ln,h.wrapS=qm[d.wrapS]||ei,h.wrapT=qm[d.wrapT]||ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Rt&&h.minFilter!==St,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(m){let x=new Zt(m);x.needsUpdate=!0,f(x)}),t.load(Ji.resolveURL(d,s.path),g,void 0,p)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ui(d,o),d.userData.mimeType=o.mimeType||$_(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Vr,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new xs,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return dt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){let u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],xn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Un);let h=s.alphaMode||cd.OPAQUE;if(h===cd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===cd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ee(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ct){let u=s.emissiveFactor;a.emissive=new re().setRGB(u[0],u[1],u[2],xn)}return s.emissiveTexture!==void 0&&o!==Ct&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Ui(u,s),t.associations.set(u,{materials:e}),s.extensions&&mr(i,u,s),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ym(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Q_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Ym(new at,c,t),c.mode===li.TRIANGLE_STRIP?d=d.then(f=>Zu(f,fa)):c.mode===li.TRIANGLE_FAN&&(d=d.then(f=>Zu(f,eo))),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Z_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let g=h[f],m=o[f],x,y=c[f];if(m.mode===li.TRIANGLES||m.mode===li.TRIANGLE_STRIP||m.mode===li.TRIANGLE_FAN||m.mode===void 0){let b=s.isSkinnedMesh===!0,M=g.hasAttribute("skinIndex")&&g.hasAttribute("skinWeight");b&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&M?new Gs(g,y):new Re(g,y),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===li.LINES)x=new Xs(g,y);else if(m.mode===li.LINE_STRIP)x=new Ws(g,y);else if(m.mode===li.LINE_LOOP)x=new Fo(g,y);else if(m.mode===li.POINTS)x=new Uo(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&J_(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Ui(x,s),m.extensions&&mr(i,x,m),t.assignFinalMaterial(x),u.push(x)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&mr(i,u[0],s),u[0];let d=new Tt;s.extensions&&mr(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(Lc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Pe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vs(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],g=f.target,m=g.node,x=i.parameters!==void 0?i.parameters[p.input]:p.input,y=i.parameters!==void 0?i.parameters[p.output]:p.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",x)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],g=u[3],m=u[4],x=[];for(let b=0,M=d.length;b<M;b++){let w=d[b],S=f[b],v=p[b],_=g[b],T=m[b];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let E=n._createAnimationTracks(w,S,v,_,T);if(E)for(let C=0;C<E.length;C++)x.push(E[C])}let y=new Qo(s,void 0,x);return Ui(y,i),y})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,eb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new ms:c.length>1?h=new Tt:c.length===1?h=c[0]:h=new jt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ui(h,s),s.extensions&&mr(n,h,s),s.matrix!==void 0){let u=new Pe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Tt;n.name&&(s.name=i.createUniqueName(n.name)),Ui(s,n),n.extensions&&mr(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?s.add(Gm(d)):s.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof Nn||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Rs[s.path]===Rs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Rs[s.path]){case Rs.weights:h=Yi;break;case Rs.rotation:h=Ki;break;case Rs.translation:case Rs.scale:h=vs;break;default:n.itemSize===1?h=Yi:h=vs;break}let u=i.interpolation!==void 0?K_[i.interpolation]:ks,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new h(l[f]+"."+Rs[s.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fd(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ki?Dd:uh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tb(r,e,t){let n=e.attributes,i=new Rn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let h=Fd(uo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,l=new F;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let g=Fd(uo[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new Dn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ym(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Nd[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ot.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Ui(r,e),tb(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?j_(r,e.targets,t):r})}var nb={brick:"brick",stone:"stone",plaster:"plaster",concrete:"concrete",asphalt:"asphalt",cobble:"cobble",flag:"flag",wood:"wood",metal:"metal"},ib={brick:2.2,stone:2.8,plaster:3.4,concrete:3.6,asphalt:4.2,cobble:2.6,flag:3.2,wood:1.8,metal:2.4};function Od(r,e,t){return new Promise((n,i)=>{r.load(e,s=>{s.wrapS=s.wrapT=ei,s.anisotropy=8,s.magFilter=St,s.minFilter=Ln,s.generateMipmaps=!0,t&&(s.colorSpace=Vt),n(s)},void 0,i)})}async function Zm(r="game/assets/tex"){let e=new js,t=Object.entries(nb).map(async([i,s])=>{let o=`${r}/${s}`,[a,l,c]=await Promise.all([Od(e,`${o}/diff.jpg`,!0),Od(e,`${o}/nor.jpg`,!1),Od(e,`${o}/arm.jpg`,!1)]),h=ns[i];if(!h)return;h.map=a,h.normalMap=l,h.roughnessMap=c,h.metalnessMap=c,h.meters=ib[i]||h.meters;let u=Jt[i];u&&(u.map=a,u.normalMap=l,u.roughnessMap=c,u.metalnessMap=c,u.userData.m=h.meters,u.color.set(i==="brick"?9072740:i==="plaster"?9341570:i==="stone"?9077882:i==="concrete"?9079946:i==="wood"?9073760:i==="metal"?10132632:16777215),u.needsUpdate=!0)});return(await Promise.allSettled(t)).filter(i=>i.status==="fulfilled").length}var sb=["barrel_03","wooden_crate_01","old_military_crate","concrete_road_barrier","metal_trash_can","fire_hydrant","trashbag","wooden_military_crate","ammo_box"];async function jm(r="game/assets/models"){let e=new ch,t={};return await Promise.allSettled(sb.map(async n=>{let i=await e.loadAsync(`${r}/${n}/${n}_1k.gltf`);i.scene.traverse(s=>{if(!s.isMesh)return;s.castShadow=!0,s.receiveShadow=!0;let o=Array.isArray(s.material)?s.material:[s.material];for(let a of o)a&&(a.envMapIntensity=1.05,a.map&&(a.map.anisotropy=8),a.normalMap&&(a.normalMap.anisotropy=8))}),t[n]=i.scene})),t}async function dh(r,e,t){let n=await new lh().loadAsync(t);n.mapping=ir;let i=new ws(r),s=i.fromEquirectangular(n).texture;return i.dispose(),n.dispose(),e.environment=s,e.background=null,s}var en=r=>document.querySelector(r),La=(r,e)=>(en("#load i b").style.width=r*100+"%",en("#load span").textContent=e,new Promise(t=>setTimeout(t,30))),Bd={q:"medium",sens:1,vol:.8,br:1,inv:!1,...JSON.parse(localStorage.damnedOpt||"{}")};(async()=>{try{await La(.05,"Pouring the rain"),vm(),ym();try{await Zm()}catch(c){console.warn("Photo surfaces unavailable, using procedural materials.",c)}for(let c=0;c<jc.length;c++)await La(.2+c/jc.length*.45,"Waking the dead"),nd(jc[c]);await La(.7,"Building the city");let r=new Yc(en("#view"),Bd.q);try{r.hdri={dusk:await dh(r.r,r.scene,"game/assets/hdri/overcast_1k.hdr"),night:await dh(r.r,r.scene,"game/assets/hdri/night_1k.hdr"),dawn:await dh(r.r,r.scene,"game/assets/hdri/dusk_1k.hdr")},r.scene.environment=r.hdri.dusk}catch(c){console.warn("HDRI lighting unavailable.",c)}let e={};try{e=await jm()}catch(c){console.warn("Photo props unavailable, using procedural props.",c)}let t=new Jc(r);t.build(e),await La(.88,"Lighting the fires");let n=new Qc;n.vol=Bd.vol;let i=new ah(r,t,n,Bd);window.__game=i,i.reset(i.S,[-162,0,1.5],Math.PI/2),i.step(.016),i.ui.show("#hud",!1),await La(.94,"Lighting the fires"),r.r.compileAsync&&await r.r.compileAsync(r.scene,r.cam);{let c=[];r.scene.traverse(u=>{u.isLight||(c.push([u,u.visible,u.frustumCulled]),u.visible=!0,u.frustumCulled=!1)}),r.sun.shadow.needsUpdate=!0,r.render(),r.render(),c.forEach(([u,d,f])=>{u.visible=d,u.frustumCulled=f}),r.render();let h=r.r.getContext();h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,new Uint8Array(4))}en("#load").classList.remove("on"),i.title();let s=c=>()=>{i.ui.show("#menu",!1),n.start(),c()};en("#mNew").onclick=s(()=>i.start("story")),en("#mHold").onclick=s(()=>i.start("hold")),en("#mCont").onclick=s(()=>i.load());let o=(c,h,u)=>{en("#pT").textContent=c,en("#pBody").innerHTML=h,u&&i.ui.bindSettings(),en("#pCk").hidden=en("#pQuit").hidden=!0,en("#pRes").textContent="Back",i.ui.show("#pause")};en("#mKeys").onclick=()=>o("Controls",i.ui.keys()),en("#mSet").onclick=()=>o("Settings",i.ui.settings(),1),en("#pRes").onclick=()=>{i.ui.show("#pause",!1),en("#pCk").hidden=en("#pQuit").hidden=!1,en("#pRes").textContent="Resume",i.mode==="pause"&&i.play()},en("#pCk").onclick=()=>{i.ui.show("#pause",!1),i.load()},en("#pQuit").onclick=()=>{i.ui.show("#pause",!1),i.title()};let a=performance.now(),l=c=>{requestAnimationFrame(l);let h=c-a;a=c,!i.manual&&(ur.uT.value=i.t,ur.uWet.value=r.rainU?.uAmt.value??1,i.mode==="play"?(i.step(h/1e3),r.render(),r.perf(h)):(i.mode==="bag"||i.mode==="note"||i.mode==="pause")&&(i.fr=(i.fr||0)+1)%6===0&&r.render())};requestAnimationFrame(l)}catch(r){console.error(r),en("#load span").textContent="The game could not start: "+r.message+". It needs a browser with WebGL 2 turned on."}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
