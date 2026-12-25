(()=>{var Gu=0,qc=1,Vu=2;var cs=1,Wu=2,ir=3,Vn=0,Mi=1,Oi=2,wn=0,nr=1,ca=2,Yc=3,Zc=4,Wo=5;var hs=100,Xu=101,qu=102,Yu=103,Zu=104,$u=200,Xo=201,Ku=202,Ju=203,$c=204,ha=205,Qu=206,ju=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,uo=0,fo=1,po=2,zs=3,mo=4,go=5,xo=6,yo=7,Kc=0,lf=1,cf=2,ki=0,Jc=1,Qc=2,jc=3,th=4,eh=5,ih=6,nh=7,Dc="attached",hf="detached",sh=300,En=301,Wn=302,ua=303,fa=304,Hs=1e3,rn=1001,vo=1002,Ue=1003,qo=1004;var rh=1005;var ai=1006,uf=1007;var Tn=1008;var Si=1009,ah=1010,oh=1011,sr=1012,Yo=1013,Qi=1014,pi=1015,$e=1016,Zo=1017,$o=1018,us=1020,lh=35902,ch=35899,hh=1021,uh=1022,zi=1023,on=1026,hn=1027,Ko=1028,Jo=1029,Xn=1030,Qo=1031;var jo=1033,da=33776,pa=33777,ma=33778,ga=33779,tl=35840,el=35841,il=35842,nl=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,xa=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,yl=37816,vl=37817,_l=37818,Ml=37819,bl=37820,Sl=37821,wl=36492,El=36494,Tl=36495,Al=36283,Rl=36284,ya=36285,Cl=36286;var Pr=2300,_o=2301,co=2302,Nc=2303,Uc=2400,Fc=2401,Bc=2402;var ff=3200;var Pl=0,df=1,An="",yi="srgb",Ir="srgb-linear",Lr="linear",ve="srgb";var ho=7680;var pf=519,mf=512,gf=513,xf=514,fh=515,yf=516,vf=517,dh=518,ph=519,_f=35044;var mh="300 es",Fi=2e3,Gs=2001;function kd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zd.Float16Array=Float16Array);function Hd(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Dr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Mf(){let r=Dr("canvas");return r.style.display="block",r}var nu={},Vs=null;function gh(...r){let t="THREE."+r.shift();Vs?Vs("log",t,...r):console.log(t,...r)}function bf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function zt(...r){r=bf(r);let t="THREE."+r.shift();if(Vs)Vs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Wt(...r){r=bf(r);let t="THREE."+r.shift();if(Vs)Vs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function an(...r){let t=r.join(" ");t in nu||(nu[t]=!0,zt(...r))}function Sf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var wf={[uo]:uo,[po]:xo,[mo]:mo,[zs]:go,[fo]:fo,[xo]:po,[yo]:yo,[go]:zs},ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sc=Math.PI/180,Nr=180/Math.PI;function fs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[r&255]+fi[r>>8&255]+fi[r>>16&255]+fi[r>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function re(r,t,e){return Math.max(t,Math.min(e,r))}function Gd(r,t){return(r%t+t)%t}function rc(r,t,e){return(1-e)*r+e*t}function Il(r){return Math.pow(2,Math.floor(Math.log2(r)))}function xh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Wd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(s/2),u=l(i/2),d=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(s-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),f=2*(s*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=n+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new U,su=new Fe,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],M=n[4],_=n[7],w=n[2],S=n[5],y=n[8];return s[0]=a*x+o*v+l*w,s[3]=a*m+o*M+l*S,s[6]=a*g+o*_+l*y,s[1]=c*x+h*v+f*w,s[4]=c*m+h*M+f*S,s[7]=c*g+h*_+f*y,s[2]=u*x+d*v+p*w,s[5]=u*m+d*M+p*S,s[8]=u*g+d*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return an("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(t,e)),this}rotate(t){return an("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return an("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new $t,ru=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let r={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ve&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(n.r=ks(n.r),n.g=ks(n.g),n.b=ks(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===An?Lr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ir]:{primaries:t,whitePoint:i,transfer:Lr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),r}var he=Xd();function vn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ks(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Es,Mo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=Dr("canvas")),Es.width=t.width,Es.height=t.height;let n=Es.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=vn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(lc(n[a].image)):s.push(lc(n[a]))}else s=lc(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function lc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Mo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Yd=0,cc=new U,vi=class r extends ln{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=rn,n=rn,s=ai,a=Tn,o=zi,l=Si,c=r.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=fs(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cc).x}get height(){return this.source.getSize(cc).y}get depth(){return this.source.getSize(cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=sh;vi.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,w=(g+1)/2,S=(h+u)/4,y=(f+x)/4,b=(p+m)/4;return M>_&&M>w?M<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(M),n=S/i,s=y/i):_>w?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=S/n,s=b/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=y/s,n=b/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bo=class extends ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new vi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends bo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ur=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,s,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,f,u,d,p,x,m)}set(t,e,i,n,s,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ts.setFromMatrixColumn(t,0).length(),s=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,$d)}lookAt(t,e,i){let n=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Dn.crossVectors(i,Ei),Dn.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Dn.crossVectors(i,Ei)),Dn.normalize(),Na.crossVectors(Ei,Dn),n[0]=Dn.x,n[4]=Na.x,n[8]=Ei.x,n[1]=Dn.y,n[5]=Na.y,n[9]=Ei.y,n[2]=Dn.z,n[6]=Na.z,n[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],M=i[7],_=i[11],w=i[15],S=n[0],y=n[4],b=n[8],A=n[12],R=n[1],C=n[5],L=n[9],I=n[13],N=n[2],O=n[6],z=n[10],k=n[14],Z=n[3],q=n[7],Q=n[11],at=n[15];return s[0]=a*S+o*R+l*N+c*Z,s[4]=a*y+o*C+l*O+c*q,s[8]=a*b+o*L+l*z+c*Q,s[12]=a*A+o*I+l*k+c*at,s[1]=h*S+f*R+u*N+d*Z,s[5]=h*y+f*C+u*O+d*q,s[9]=h*b+f*L+u*z+d*Q,s[13]=h*A+f*I+u*k+d*at,s[2]=p*S+x*R+m*N+g*Z,s[6]=p*y+x*C+m*O+g*q,s[10]=p*b+x*L+m*z+g*Q,s[14]=p*A+x*I+m*k+g*at,s[3]=v*S+M*R+_*N+w*Z,s[7]=v*y+M*C+_*O+w*q,s[11]=v*b+M*L+_*z+w*Q,s[15]=v*A+M*I+_*k+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*d-c*u,M=o*d-c*f,_=o*u-l*f,w=a*d-c*h,S=a*u-l*h,y=a*f-o*h;return e*(x*v-m*M+g*_)-i*(p*v-m*w+g*S)+n*(p*M-x*w+g*y)-s*(p*_-x*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,M=e*l-n*a,_=e*c-s*a,w=i*l-n*o,S=i*c-s*o,y=n*c-s*l,b=h*x-f*p,A=h*m-u*p,R=h*g-d*p,C=f*m-u*x,L=f*g-d*x,I=u*g-d*m,N=v*I-M*L+_*C+w*R-S*A+y*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/N;return t[0]=(o*I-l*L+c*C)*O,t[1]=(n*L-i*I-s*C)*O,t[2]=(x*y-m*S+g*w)*O,t[3]=(u*S-f*y-d*w)*O,t[4]=(l*R-a*I-c*A)*O,t[5]=(e*I-n*R+s*A)*O,t[6]=(m*_-p*y-g*M)*O,t[7]=(h*y-u*_+d*M)*O,t[8]=(a*L-o*R+c*b)*O,t[9]=(i*R-e*L-s*b)*O,t[10]=(p*S-x*_+g*v)*O,t[11]=(f*_-h*S-d*v)*O,t[12]=(o*A-a*C-l*b)*O,t[13]=(e*C-i*A+n*b)*O,t[14]=(x*M-p*w-m*v)*O,t[15]=(h*w-f*M+u*v)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,p=s*f,x=a*h,m=a*f,g=o*f,v=l*c,M=l*h,_=l*f,w=i.x,S=i.y,y=i.z;return n[0]=(1-(x+g))*w,n[1]=(d+_)*w,n[2]=(p-M)*w,n[3]=0,n[4]=(d-_)*S,n[5]=(1-(u+g))*S,n[6]=(m+v)*S,n[7]=0,n[8]=(p+M)*y,n[9]=(m-v)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Ts.set(n[0],n[1],n[2]).length(),o=Ts.set(n[4],n[5],n[6]).length(),l=Ts.set(n[8],n[9],n[10]).length();s<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,f=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=Fi,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Fi)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Gs)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=Fi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Fi)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===Gs)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ts=new U,qi=new Bt,Zd=new U(0,0,0),$d=new U(1,1,1),Dn=new U,Na=new U,Ei=new U,ou=new Bt,lu=new Fe,je=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kd=0,cu=new U,As=new Fe,pn=new Bt,Ua=new U,vr=new U,Jd=new U,Qd=new Fe,hu=new U(1,0,0),uu=new U(0,1,0),fu=new U(0,0,1),du={type:"added"},jd={type:"removed"},Rs={type:"childadded",child:null},hc={type:"childremoved",child:null},uc=!0,fc=!0,oi=class r extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new je,i=new Fe,n=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new $t}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ua.copy(t):Ua.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(vr,Ua,this.up):pn.lookAt(Ua,vr,this.up),this.quaternion.setFromRotationMatrix(pn),n&&(pn.extractRotation(n.matrixWorld),As.setFromRotationMatrix(pn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),hc.child=t,this.dispatchEvent(hc),hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){an('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};oi.DEFAULT_UP=new U(0,1,0);var ze=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Qn={h:0,s:0,l:0};function dc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Gd(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=dc(a,s,t+1/3),this.g=dc(a,s,t),this.b=dc(a,s,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=yi){function i(s){s!==void 0&&parseFloat(s)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yi){let i=Ef[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yi){return he.workingToColorSpace(di.copy(this),t),Math.round(re(di.r*255,0,255))*65536+Math.round(re(di.g*255,0,255))*256+Math.round(re(di.b*255,0,255))}getHexString(t=yi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(di.copy(this),e);let i=di.r,n=di.g,s=di.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=yi){he.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,n=di.b;return t!==yi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Qn),Yi.s===0&&(Yi.h=Qn.h),Qn.s===0&&(Qn.h=Yi.h);let i=rc(Yi.h,Qn.h,e),n=rc(Yi.s,Qn.s,e),s=rc(Yi.l,Qn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new xt;xt.NAMES=Ef;var Br=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zi=new U,mn=new U,pc=new U,gn=new U,Cs=new U,Ps=new U,pu=new U,mc=new U,gc=new U,xc=new U,yc=new ue,vc=new ue,_c=new ue,Or=class r{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Zi.subVectors(t,e),n.cross(Zi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Zi.subVectors(n,e),mn.subVectors(i,e),pc.subVectors(t,e);let a=Zi.dot(Zi),o=Zi.dot(mn),l=Zi.dot(pc),c=mn.dot(mn),h=mn.dot(pc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return yc.setScalar(0),vc.setScalar(0),_c.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),_c.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(yc,s.x),a.addScaledVector(vc,s.y),a.addScaledVector(_c,s.z),a}static isFrontFacing(t,e,i,n){return Zi.subVectors(i,e),mn.subVectors(t,e),Zi.cross(mn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Zi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Cs.subVectors(n,i),Ps.subVectors(s,i),mc.subVectors(t,i);let l=Cs.dot(mc),c=Ps.dot(mc);if(l<=0&&c<=0)return e.copy(i);gc.subVectors(t,n);let h=Cs.dot(gc),f=Ps.dot(gc);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Cs,a);xc.subVectors(t,s);let d=Cs.dot(xc),p=Ps.dot(xc);if(p>=0&&d<=p)return e.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ps,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return pu.subVectors(s,n),o=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(pu,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$i):$i.fromBufferAttribute(s,a),$i.applyMatrix4(t.matrixWorld),this.expandByPoint($i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fa.copy(i.boundingBox)),Fa.applyMatrix4(t.matrixWorld),this.union(Fa)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$i),$i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_r),Ba.subVectors(this.max,_r),Is.subVectors(t.a,_r),Ls.subVectors(t.b,_r),Ds.subVectors(t.c,_r),!Mc(ep,Is,Ls,Ds,Ba)))return!1;Nn.subVectors(Ls,Is),Un.subVectors(Ds,Ls),jn.subVectors(Is,Ds);let e=[0,-Nn.z,Nn.y,0,-Un.z,Un.y,0,-jn.z,jn.y,Nn.z,0,-Nn.x,Un.z,0,-Un.x,jn.z,0,-jn.x,-Nn.y,Nn.x,0,-Un.y,Un.x,0,-jn.y,jn.x,0];return Mc(e,Is,Ls,Ds,Ba)?(Oa.crossVectors(Nn,Un),e=[Oa.x,Oa.y,Oa.z],Mc(e,Is,Ls,Ds,Ba)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xn=[new U,new U,new U,new U,new U,new U,new U,new U],$i=new U,Fa=new Ai,Is=new U,Ls=new U,Ds=new U,Nn=new U,Un=new U,jn=new U,_r=new U,Ba=new U,Oa=new U,ts=new U,ep=[1,0,0,0,1,0,0,0,1];function Mc(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){ts.fromArray(r,s);let o=n.x*Math.abs(ts.x)+n.y*Math.abs(ts.y)+n.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),h=i.dot(ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ze=new U,ka=new et,ip=0,ae=class extends ln{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=t!==void 0?xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var Ys=class extends ae{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zs=class extends ae{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends ae{constructor(t,e,i){super(new Float32Array(t),e,i)}},np=new Ai,Mr=new U,bc=new U,cn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):np.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(bc)),this.expandByPoint(Mr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sp=0,Ui=new Bt,Sc=new oi,Ns=new U,Ti=new Ai,br=new Ai,nn=new U,za=new U,Ha=new U,ge=class r extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Ti.setFromBufferAttribute(s),this.morphTargetsRelative?(za.addVectors(this.boundingBox.min,Ti.min),Ha.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(za),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];br.setFromBufferAttribute(o),this.morphTargetsRelative?(za.addVectors(Ti.min,br.min),Ha.addVectors(Ti.max,br.max),Ti.expandByPoint(za),Ti.expandByPoint(Ha)):(Ti.expandByPoint(br.min),Ti.expandByPoint(br.max))}Ti.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)nn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(nn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),nn.add(Ns)),n=Math.max(n,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ae(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new U,l[A]=new U;let h=new U,f=new U,u=new U,d=new et,p=new et,x=new et,m=new U,g=new U;function v(A,R,C){c[A]=c[R]=c[C]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,C),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,C),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let L=1/(p.x*x.y-x.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(L),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(L),o[A].add(m),o[R].add(m),o[C].add(m),l[A].add(g),l[R].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){let C=M[A],L=C.start,I=C.count;for(let N=L,O=Math.min(t.count,L+I);N<O;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new U,w=new U,S=new U,y=new U;function b(A){S.fromBufferAttribute(n,A),y.copy(S);let R=o[A];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),w.crossVectors(y,R);let L=w.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,L)}for(let A=0,R=i.count;A<R;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ae(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new ae(u,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new U,rp=new U,ap=new $t,Ki=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=wc.subVectors(i,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ap.getNormalMatrix(t),n=this.coplanarPoint(wc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},op=0,Bn=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=nr,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=ha,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yn=new U,Ec=new U,Ga=new U,Va=new U,kr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ec.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(Ec);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=s*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Ec).addScaledVector(Ga,u),d}intersectSphere(t,e){if(t.radius<0)return null;yn.subVectors(t.center,this.origin);let i=yn.dot(this.direction),n=yn.dot(yn)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(l),w=Math.abs(c),S=Math.abs(h),y,b,A,R,C,L,I,N,O,z,k,Z;if(_>=w&&_>=S?(A=l,L=f,O=p,Z=g,l>=0?(y=c,b=h,R=u,C=d,I=x,N=m,z=v,k=M):(y=h,b=c,R=d,C=u,I=m,N=x,z=M,k=v)):w>=S?(A=c,L=u,O=x,Z=v,c>=0?(y=h,b=l,R=d,C=f,I=m,N=p,z=M,k=g):(y=l,b=h,R=f,C=d,I=p,N=m,z=g,k=M)):(A=h,L=d,O=m,Z=M,h>=0?(y=l,b=c,R=f,C=u,I=p,N=x,z=g,k=v):(y=c,b=l,R=u,C=f,I=x,N=p,z=v,k=g)),A===0)return null;let q=y/A,Q=b/A,at=1/A,_t=R-q*L,Ht=C-Q*L,X=I-q*O,rt=N-Q*O,Tt=z-q*Z,Ut=k-Q*Z,Mt=Tt*rt-Ut*X,kt=_t*Ut-Ht*Tt,Pe=X*Ht-rt*_t;if(n){if(Mt<0||kt<0||Pe<0)return null}else if((Mt<0||kt<0||Pe<0)&&(Mt>0||kt>0||Pe>0))return null;let Gt=Mt+kt+Pe;if(Gt===0)return null;let ee=at*(Mt*L+kt*O+Pe*Z);return(Gt>0?ee<0:ee>0)?null:this.at(ee/Gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends Bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},mu=new Bt,es=new kr,Wa=new cn,gu=new U,Xa=new U,qa=new U,Ya=new U,xu=new U,yu=new U,vu=new U,Za=new et,$a=new et,Ka=new et,Tc=new ue,Ja=new ue,_u=new U,Qa=new U,Lt=class extends oi{constructor(t=new ge,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Ja.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Tc.fromBufferAttribute(a[c],e),o?Ja.addScaledVector(Tc,f):Ja.addScaledVector(Tc.sub(i),f))}i.add(Ja)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),es.copy(t.ray).recast(t.near),!(Wa.containsPoint(es.origin)===!1&&(es.intersectSphere(Wa,gu)===null||es.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(s).invert(),es.copy(t.ray).applyMatrix4(mu),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let S=o.getX(_),y=o.getX(_+1),b=o.getX(_+2);n=ja(this,g,t,i,c,h,f,S,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=ja(this,a,t,i,c,h,f,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,w=M;_<w;_+=3){let S=_,y=_+1,b=_+2;n=ja(this,g,t,i,c,h,f,S,y,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;n=ja(this,a,t,i,c,h,f,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function lp(r,t,e,i,n,s,a,o){let l;if(t.side===Mi?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Vn,o),l===null)return null;Qa.copy(o),Qa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Qa);return c<e.near||c>e.far?null:{distance:c,point:Qa.clone(),object:r}}function ja(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,Xa),r.getVertexAttribute("position",l,qa),r.getVertexAttribute("position",c,Ya);let h=lp(r,t,e,i,Xa,qa,Ya,_u);if(h){let f=new U;Or.getBarycoord(_u,Xa,qa,Ya,f),n&&(r.getVertexAttribute("uv",o,Za),r.getVertexAttribute("uv",l,$a),r.getVertexAttribute("uv",c,Ka),h.uv=new et().addScaledVector(Za,f.x).addScaledVector($a,f.y).addScaledVector(Ka,f.z)),s&&(r.getVertexAttribute("uv1",o,Za),r.getVertexAttribute("uv1",l,$a),r.getVertexAttribute("uv1",c,Ka),h.uv1=new et().addScaledVector(Za,f.x).addScaledVector($a,f.y).addScaledVector(Ka,f.z)),a&&(r.getVertexAttribute("normal",o,xu),r.getVertexAttribute("normal",l,yu),r.getVertexAttribute("normal",c,vu),h.normal=new U().addScaledVector(xu,f.x).addScaledVector(yu,f.y).addScaledVector(vu,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Or.getNormal(Xa,qa,Ya,u.normal),h.face=u,h.barycoord=f}return h}var Sr=new ue,Mu=new ue,bu=new ue,Su=new ue,wr=new ue,to=new U,Ac=new cn,wu=new Bt,Rc=new kr,zr=class extends Lt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(n),t.ray.intersectsSphere(Ac)!==!1&&(wu.copy(n).invert(),Rc.copy(t.ray).applyMatrix4(wu),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(wr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,wr),i.x=wr.x,i.y=wr.y,i.z=wr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Mu.fromBufferAttribute(n.attributes.skinIndex,t),bu.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Sr.copy(e),e.set(0,0,0,0)):(Sr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Sr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=bu.getComponent(s);if(a!==0){let o=Mu.getComponent(s);Su.copy(Sr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Su,a)}}return e.isVector4&&(e.w=Sr.w),e.applyMatrix4(this.bindMatrixInverse)}},$s=class extends oi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ji=class extends vi{constructor(t=null,e=1,i=1,n,s,a,o,l,c=Ue,h=Ue,f,u){super(null,a,o,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eu=new Bt,cp=new Bt,Hr=class r{constructor(t=[],e=[]){this.uuid=fs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Bt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:cp;Eu.multiplyMatrices(o,e[s]),Eu.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ji(e,t,t,zi,pi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(zt("Skeleton: No bone found with UUID:",s),a=new $s),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Ri=class extends ae{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new Bt,Tu=new Bt,eo=[],Au=new Ai,hp=new Bt,Er=new Lt,Tr=new cn,_n=class extends Lt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,hp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Au.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),Tr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Er.geometry=this.geometry,Er.material=this.material,Er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Us),Tu.multiplyMatrices(i,Us),Er.matrixWorld=Tu,Er.raycast(t,eo);for(let a=0,o=eo.length;a<o;a++){let l=eo[a];l.instanceId=s,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(n*this.count),n,this.count,Ko,pi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new cn,up=new et(.5,.5),io=new U,On=class{constructor(t=new Ki,e=new Ki,i=new Ki,n=new Ki,s=new Ki,a=new Ki){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],M=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-a,d-h,g-p,w-v).normalize(),n[1].setComponents(c+a,d+h,g+p,w+v).normalize(),n[2].setComponents(c+o,d+f,g+x,w+M).normalize(),n[3].setComponents(c-o,d-f,g-x,w-M).normalize(),i)n[4].setComponents(l,u,m,_).normalize(),n[5].setComponents(c-l,d-u,g-m,w-_).normalize();else if(n[4].setComponents(c-l,d-u,g-m,w-_).normalize(),e===Fi)n[5].setComponents(c+l,d+u,g+m,w+_).normalize();else if(e===Gs)n[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=up.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(io.x=n.normal.x>0?t.max.x:t.min.x,io.y=n.normal.y>0?t.max.y:t.min.y,io.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Bt,wo=class r{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Ru.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new On),i[n].setFromProjectionMatrix(Ru,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new On),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Gr=class extends vi{constructor(t=[],e=En,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mn=class extends vi{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bn=class extends vi{constructor(t,e,i=Qi,n,s,a,o=Ue,l=Ue,c,h=on,f=1){if(h!==on&&h!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends bn{constructor(t,e=Qi,i=En,n,s,a=Ue,o=Ue,l,c=on){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Se=class r extends ge{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2));function p(x,m,g,v,M,_,w,S,y,b,A){let R=_/y,C=w/b,L=_/2,I=w/2,N=S/2,O=y+1,z=b+1,k=0,Z=0,q=new U;for(let Q=0;Q<z;Q++){let at=Q*C-I;for(let _t=0;_t<O;_t++){let Ht=_t*R-L;q[x]=Ht*v,q[m]=at*M,q[g]=N,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(_t/y),f.push(1-Q/b),k+=1}}for(let Q=0;Q<b;Q++)for(let at=0;at<y;at++){let _t=u+at+O*Q,Ht=u+at+O*(Q+1),X=u+(at+1)+O*(Q+1),rt=u+(at+1)+O*Q;l.push(_t,Ht,rt),l.push(Ht,X,rt),Z+=6}o.addGroup(d,Z,A),d+=Z,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xr=class r extends ge{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=i*2+s,x=n+1,m=new U,g=new U;for(let v=0;v<=p;v++){let M=0,_=0,w=0,S=0;if(v<=i){let A=v/i,R=A*Math.PI/2;_=-h-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),M=A*f}else if(v<=i+s){let A=(v-i)/s;_=-h+A*e,w=t,S=0,M=f+A*u}else{let A=(v-i-s)/i,R=A*Math.PI/2;_=h+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),M=f+u+A*f}let y=Math.max(0,Math.min(1,M/d)),b=0;v===0?b=-.5/n:v===p&&(b=.5/n);for(let A=0;A<=n;A++){let R=A/n,C=R*Math.PI*2,L=Math.sin(C),I=Math.cos(C);g.x=-w*I,g.y=_,g.z=w*L,o.push(g.x,g.y,g.z),m.set(-w*I,S,w*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+b,y)}if(v>0){let A=(v-1)*x;for(let R=0;R<n;R++){let C=A+R,L=A+R+1,I=v*x+R,N=v*x+R+1;a.push(C,L,I),a.push(L,N,I)}}}this.setIndex(a),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ks=class r extends ge{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new U,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xe=class r extends ge{constructor(t=1,e=1,i=1,n=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function v(){let _=new U,w=new U,S=0,y=(e-t)/i;for(let b=0;b<=s;b++){let A=[],R=b/s,C=R*(e-t)+t;for(let L=0;L<=n;L++){let I=L/n,N=I*l+o,O=Math.sin(N),z=Math.cos(N);w.x=C*O,w.y=-R*i+m,w.z=C*z,f.push(w.x,w.y,w.z),_.set(O,y,z).normalize(),u.push(_.x,_.y,_.z),d.push(I,1-R),A.push(p++)}x.push(A)}for(let b=0;b<n;b++)for(let A=0;A<s;A++){let R=x[A][b],C=x[A+1][b],L=x[A+1][b+1],I=x[A][b+1];(t>0||A!==0)&&(h.push(R,C,I),S+=3),(e>0||A!==s-1)&&(h.push(C,L,I),S+=3)}c.addGroup(g,S,0),g+=S}function M(_){let w=p,S=new et,y=new U,b=0,A=_===!0?t:e,R=_===!0?1:-1;for(let L=1;L<=n;L++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let C=p;for(let L=0;L<=n;L++){let N=L/n*l+o,O=Math.cos(N),z=Math.sin(N);y.x=A*z,y.y=m*R,y.z=A*O,f.push(y.x,y.y,y.z),u.push(0,R,0),S.x=O*.5+.5,S.y=z*.5*R+.5,d.push(S.x,S.y),p++}for(let L=0;L<n;L++){let I=w+L,N=C+L;_===!0?h.push(N,N+1,I):h.push(N+1,N,I),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bi=class r extends xe{constructor(t=1,e=1,i=32,n=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qr=class r extends ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(s.slice(),3)),this.setAttribute("uv",new Xt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new U,_=new U,w=new U;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],w),l(M,_,w,v)}function l(v,M,_,w){let S=w+1,y=[];for(let b=0;b<=S;b++){y[b]=[];let A=v.clone().lerp(_,b/S),R=M.clone().lerp(_,b/S),C=S-b;for(let L=0;L<=C;L++)L===0&&b===S?y[b][L]=A:y[b][L]=A.clone().lerp(R,L/C)}for(let b=0;b<S;b++)for(let A=0;A<2*(S-b)-1;A++){let R=Math.floor(A/2);A%2===0?(u(y[b][R+1]),u(y[b+1][R]),u(y[b][R])):(u(y[b][R+1]),u(y[b+1][R+1]),u(y[b+1][R]))}}function c(v){let M=new U;for(let _=0;_<s.length;_+=3)M.x=s[_+0],M.y=s[_+1],M.z=s[_+2],M.normalize().multiplyScalar(v),s[_+0]=M.x,s[_+1]=M.y,s[_+2]=M.z}function h(){let v=new U;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];let _=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(_,1-w)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],w=a[v+4],S=Math.max(M,_,w),y=Math.min(M,_,w);S>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new U,M=new U,_=new U,w=new U,S=new et,y=new et,b=new et;for(let A=0,R=0;A<s.length;A+=9,R+=6){v.set(s[A+0],s[A+1],s[A+2]),M.set(s[A+3],s[A+4],s[A+5]),_.set(s[A+6],s[A+7],s[A+8]),S.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),w.copy(v).add(M).add(_).divideScalar(3);let C=m(w);x(S,R+0,v,C),x(y,R+2,M,C),x(b,R+4,_,C)}}function x(v,M,_,w){w<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(s-1);let h=i[n],u=i[n+1]-h,d=(a-h)/u;return(n+d)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=e||(a.isVector2?new et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,n=[],s=[],a=[],o=new U,l=new Bt;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(re(n[d-1].dot(n[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],s[d])}if(e===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));d/=t,n[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends Ci{constructor(t=0,e=0,i=1,n=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let i=e,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(a?s=0:s=n),this.aClockwise===!0&&!a&&(s===n?s=-n:s=s-n);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Eo=class extends Js{constructor(t,e,i,n,s,a){super(t,e,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let r=0,t=0,e=0,i=0;function n(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,n(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+i*o}}}var Cu=new U,Pu=new U,Cc=new yh,Pc=new yh,Ic=new yh,Sn=class extends Ci{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new U){let i=e,n=this.points,s=n.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%s]:(Pu.subVectors(n[0],n[1]).add(n[0]),c=Pu);let f=n[o%s],u=n[(o+1)%s];if(this.closed||o+2<s?h=n[(o+2)%s]:(Cu.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Cc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),Pc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),Ic.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Pc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ic.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Cc.calc(l),Pc.calc(l),Ic.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new U().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(r,t,e,i,n){let s=(i-t)*.5,a=(n-e)*.5,o=r*r,l=r*o;return(2*e-2*i+s+a)*l+(-3*e+3*i-2*s-a)*o+s*r+e}function fp(r,t){let e=1-r;return e*e*t}function dp(r,t){return 2*(1-r)*r*t}function pp(r,t){return r*r*t}function Rr(r,t,e,i){return fp(r,t)+dp(r,e)+pp(r,i)}function mp(r,t){let e=1-r;return e*e*e*t}function gp(r,t){let e=1-r;return 3*e*e*r*t}function xp(r,t){return 3*(1-r)*r*r*t}function yp(r,t){return r*r*r*t}function Cr(r,t,e,i,n){return mp(r,t)+gp(r,e)+xp(r,i)+yp(r,n)}var Yr=class extends Ci{constructor(t=new et,e=new et,i=new et,n=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new et){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Cr(t,n.x,s.x,a.x,o.x),Cr(t,n.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Ci{constructor(t=new U,e=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new U){let i=e,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Cr(t,n.x,s.x,a.x,o.x),Cr(t,n.y,s.y,a.y,o.y),Cr(t,n.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends Ci{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Ci{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Ci{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Rr(t,n.x,s.x,a.x),Rr(t,n.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Ci{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,n=this.v0,s=this.v1,a=this.v2;return i.set(Rr(t,n.x,s.x,a.x),Rr(t,n.y,s.y,a.y),Rr(t,n.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,n=this.points,s=(n.length-1)*t,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],f=n[a>n.length-3?n.length-1:a+2];return i.set(Iu(o,l.x,c.x,h.x,f.x),Iu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new et().fromArray(n))}return this}},Ro=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Sn,CubicBezierCurve:Yr,CubicBezierCurve3:To,EllipseCurve:Js,LineCurve:Zr,LineCurve3:Ao,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Kr,SplineCurve:Jr}),Co=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ro[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Ro[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Qr=class extends Co{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zr(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let s=new $r(this.currentPoint.clone(),new et(t,e),new et(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,a){let o=new Yr(this.currentPoint.clone(),new et(t,e),new et(i,n),new et(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Jr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,s,a),this}absarc(t,e,i,n,s,a){return this.absellipse(t,e,i,i,n,s,a),this}ellipse(t,e,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,s,a,o,l),this}absellipse(t,e,i,n,s,a,o,l){let c=new Js(t,e,i,n,s,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pi=class extends Qr{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Qr().fromJSON(n))}return this}};function vp(r,t,e=2){let i=t&&t.length,n=i?t[0]*e:r.length,s=Tf(r,0,n,e,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=wp(r,t,s,e)),r.length>80*e){o=r[0],l=r[1];let h=o,f=l;for(let u=e;u<n;u+=e){let d=r[u],p=r[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return jr(s,a,e,o,l,c,0),a}function Tf(r,t,e,i,n){let s;if(n===Up(r,t,e,i)>0)for(let a=t;a<e;a+=i)s=Lu(a/i|0,r[a],r[a+1],s);else for(let a=e-i;a>=t;a-=i)s=Lu(a/i|0,r[a],r[a+1],s);return s&&Qs(s,s.next)&&(ea(s),s=s.next),s}function ss(r,t){if(!r)return r;t||(t=r);let e=r,i;do if(i=!1,!e.steiner&&(Qs(e,e.next)||Ne(e.prev,e,e.next)===0)){if(ea(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function jr(r,t,e,i,n,s,a){if(!r)return;!a&&s&&Cp(r,i,n,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Mp(r,i,n,s):_p(r)){t.push(l.i,r.i,c.i),ea(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=bp(ss(r),t),jr(r,t,e,i,n,s,2)):a===2&&Sp(r,t,e,i,n,s):jr(ss(r),t,e,i,n,s,1);break}}}function _p(r){let t=r.prev,e=r,i=r.next;if(Ne(t,e,i)>=0)return!1;let n=t.x,s=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,s,a),f=Math.min(o,l,c),u=Math.max(n,s,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ar(n,o,s,l,a,c,p.x,p.y)&&Ne(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Mp(r,t,e,i){let n=r.prev,s=r,a=r.next;if(Ne(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,f=s.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Oc(d,p,t,e,i),v=Oc(x,m,t,e,i),M=r.prevZ,_=r.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Ar(o,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Ar(o,h,l,f,c,u,_.x,_.y)&&Ne(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Ar(o,h,l,f,c,u,M.x,M.y)&&Ne(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Ar(o,h,l,f,c,u,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bp(r,t){let e=r;do{let i=e.prev,n=e.next.next;!Qs(i,n)&&Rf(i,e,e.next,n)&&ta(i,n)&&ta(n,i)&&(t.push(i.i,e.i,n.i),ea(e),ea(e.next),e=r=n),e=e.next}while(e!==r);return ss(e)}function Sp(r,t,e,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lp(a,o)){let l=Cf(a,o);a=ss(a,a.next),l=ss(l,l.next),jr(a,t,e,i,n,s,0),jr(l,t,e,i,n,s,0);return}o=o.next}a=a.next}while(a!==r)}function wp(r,t,e,i){let n=[];for(let s=0,a=t.length;s<a;s++){let o=t[s]*i,l=s<a-1?t[s+1]*i:r.length,c=Tf(r,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Ip(c))}n.sort(Ep);for(let s=0;s<n.length;s++)e=Tp(n[s],e);return e}function Ep(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let i=(r.next.y-r.y)/(r.next.x-r.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Tp(r,t){let e=Ap(r,t);if(!e)return t;let i=Cf(e,r);return ss(i,i.next),ss(e,e.next)}function Ap(r,t){let e=t,i=r.x,n=r.y,s=-1/0,a;if(Qs(r,e))return e;do{if(Qs(r,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let f=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>s&&(s=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Af(n<c?i:s,n,l,c,n<c?s:i,n,e.x,e.y)){let f=Math.abs(n-e.y)/(i-e.x);ta(e,r)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Rp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Rp(r,t){return Ne(r.prev,r,t.prev)<0&&Ne(t.next,r,r.next)<0}function Cp(r,t,e,i){let n=r;do n.z===0&&(n.z=Oc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==r);n.prevZ.nextZ=null,n.prevZ=null,Pp(n)}function Pp(r){let t,e=1;do{let i=r,n;r=null;let s=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),s?s.nextZ=n:r=n,n.prevZ=s,s=n;i=a}s.nextZ=null,e*=2}while(t>1);return r}function Oc(r,t,e,i,n){return r=(r-e)*n|0,t=(t-i)*n|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ip(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Af(r,t,e,i,n,s,a,o){return(n-a)*(t-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(s-o)>=(n-a)*(i-o)}function Ar(r,t,e,i,n,s,a,o){return!(r===a&&t===o)&&Af(r,t,e,i,n,s,a,o)}function Lp(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Dp(r,t)&&(ta(r,t)&&ta(t,r)&&Np(r,t)&&(Ne(r.prev,r,t.prev)||Ne(r,t.prev,t))||Qs(r,t)&&Ne(r.prev,r,r.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Qs(r,t){return r.x===t.x&&r.y===t.y}function Rf(r,t,e,i){let n=so(Ne(r,t,e)),s=so(Ne(r,t,i)),a=so(Ne(e,i,r)),o=so(Ne(e,i,t));return!!(n!==s&&a!==o||n===0&&no(r,e,t)||s===0&&no(r,i,t)||a===0&&no(e,r,i)||o===0&&no(e,t,i))}function no(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function so(r){return r>0?1:r<0?-1:0}function Dp(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function ta(r,t){return Ne(r.prev,r,r.next)<0?Ne(r,t,r.next)>=0&&Ne(r,r.prev,t)>=0:Ne(r,t,r.prev)<0||Ne(r,r.next,t)<0}function Np(r,t){let e=r,i=!1,n=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&n<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==r);return i}function Cf(r,t){let e=kc(r.i,r.x,r.y),i=kc(t.i,t.x,t.y),n=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=n,n.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function Lu(r,t,e,i){let n=kc(r,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function ea(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function kc(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Up(r,t,e,i){let n=0;for(let s=t,a=e-i;s<e;s+=i)n+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return n}var zc=class{static triangulate(t,e,i=2){return vp(t,e,i)}},ns=class r{static area(t){let e=t.length,i=0;for(let n=e-1,s=0;s<e;n=s++)i+=t[n].x*t[s].y-t[s].x*t[n].y;return i*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let i=[],n=[],s=[];Du(t),Nu(i,t);let a=t.length;e.forEach(Du);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Nu(i,e[l]);let o=zc.triangulate(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Du(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function Nu(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Bi=class r extends ge{constructor(t=new Pi([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],s=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Xt(n,3)),this.setAttribute("uv",new Xt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Fp,M,_=!1,w,S,y,b;if(g){M=g.getSpacedPoints(h),_=!0,u=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,tt),S=new U,y=new U,b=new U}u||(m=0,d=0,p=0,x=0);let A=o.extractPoints(c),R=A.shape,C=A.holes;!ns.isClockWise(R)&&(R=R.reverse());for(let tt=0,ut=C.length;tt<ut;tt++){let lt=C[tt];ns.isClockWise(lt)&&(C[tt]=lt.reverse())}function I(tt){let lt=10000000000000001e-36,Rt=tt[0];for(let gt=1;gt<=tt.length;gt++){let Jt=gt%tt.length,Ft=tt[Jt],ie=Ft.x-Rt.x,le=Ft.y-Rt.y,me=ie*ie+le*le,B=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),qe=lt*B*B;if(me<=qe){tt.splice(Jt,1),gt--;continue}Rt=Ft}}I(R),C.forEach(I);let N=C.length,O=R;for(let tt=0;tt<N;tt++){let ut=C[tt];R=R.concat(ut)}function z(tt,ut,lt){return ut||Wt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ut,lt)}let k=R.length;function Z(tt,ut,lt){let Rt,gt,Jt,Ft=tt.x-ut.x,ie=tt.y-ut.y,le=lt.x-tt.x,me=lt.y-tt.y,B=Ft*Ft+ie*ie,qe=Ft*me-ie*le;if(Math.abs(qe)>Number.EPSILON){let ne=Math.sqrt(B),Te=Math.sqrt(le*le+me*me),ct=ut.x-ie/ne,Oe=ut.y+Ft/ne,Vt=lt.x-me/Te,Zt=lt.y+le/Te,P=((Vt-ct)*me-(Zt-Oe)*le)/(Ft*me-ie*le);Rt=ct+Ft*P-tt.x,gt=Oe+ie*P-tt.y;let E=Rt*Rt+gt*gt;if(E<=2)return new et(Rt,gt);Jt=Math.sqrt(E/2)}else{let ne=!1;Ft>Number.EPSILON?le>Number.EPSILON&&(ne=!0):Ft<-Number.EPSILON?le<-Number.EPSILON&&(ne=!0):Math.sign(ie)===Math.sign(me)&&(ne=!0),ne?(Rt=-ie,gt=Ft,Jt=Math.sqrt(B)):(Rt=Ft,gt=ie,Jt=Math.sqrt(B/2))}return new et(Rt/Jt,gt/Jt)}let q=[];for(let tt=0,ut=O.length,lt=ut-1,Rt=tt+1;tt<ut;tt++,lt++,Rt++)lt===ut&&(lt=0),Rt===ut&&(Rt=0),q[tt]=Z(O[tt],O[lt],O[Rt]);let Q=[],at,_t=q.concat();for(let tt=0,ut=N;tt<ut;tt++){let lt=C[tt];at=[];for(let Rt=0,gt=lt.length,Jt=gt-1,Ft=Rt+1;Rt<gt;Rt++,Jt++,Ft++)Jt===gt&&(Jt=0),Ft===gt&&(Ft=0),at[Rt]=Z(lt[Rt],lt[Jt],lt[Ft]);Q.push(at),_t=_t.concat(at)}let Ht;if(m===0)Ht=ns.triangulateShape(O,C);else{let tt=[],ut=[];for(let lt=0;lt<m;lt++){let Rt=lt/m,gt=d*Math.cos(Rt*Math.PI/2),Jt=p*Math.sin(Rt*Math.PI/2)+x;for(let Ft=0,ie=O.length;Ft<ie;Ft++){let le=z(O[Ft],q[Ft],Jt);kt(le.x,le.y,-gt),Rt===0&&tt.push(le)}for(let Ft=0,ie=N;Ft<ie;Ft++){let le=C[Ft];at=Q[Ft];let me=[];for(let B=0,qe=le.length;B<qe;B++){let ne=z(le[B],at[B],Jt);kt(ne.x,ne.y,-gt),Rt===0&&me.push(ne)}Rt===0&&ut.push(me)}}Ht=ns.triangulateShape(tt,ut)}let X=Ht.length,rt=p+x;for(let tt=0;tt<k;tt++){let ut=u?z(R[tt],_t[tt],rt):R[tt];_?(y.copy(w.normals[0]).multiplyScalar(ut.x),S.copy(w.binormals[0]).multiplyScalar(ut.y),b.copy(M[0]).add(y).add(S),kt(b.x,b.y,b.z)):kt(ut.x,ut.y,0)}for(let tt=1;tt<=h;tt++)for(let ut=0;ut<k;ut++){let lt=u?z(R[ut],_t[ut],rt):R[ut];_?(y.copy(w.normals[tt]).multiplyScalar(lt.x),S.copy(w.binormals[tt]).multiplyScalar(lt.y),b.copy(M[tt]).add(y).add(S),kt(b.x,b.y,b.z)):kt(lt.x,lt.y,f/h*tt)}for(let tt=m-1;tt>=0;tt--){let ut=tt/m,lt=d*Math.cos(ut*Math.PI/2),Rt=p*Math.sin(ut*Math.PI/2)+x;for(let gt=0,Jt=O.length;gt<Jt;gt++){let Ft=z(O[gt],q[gt],Rt);kt(Ft.x,Ft.y,f+lt)}for(let gt=0,Jt=C.length;gt<Jt;gt++){let Ft=C[gt];at=Q[gt];for(let ie=0,le=Ft.length;ie<le;ie++){let me=z(Ft[ie],at[ie],Rt);_?kt(me.x,me.y+M[h-1].y,M[h-1].x+lt):kt(me.x,me.y,f+lt)}}}Tt(),Ut();function Tt(){let tt=n.length/3;if(u){let ut=0,lt=k*ut;for(let Rt=0;Rt<X;Rt++){let gt=Ht[Rt];Pe(gt[2]+lt,gt[1]+lt,gt[0]+lt)}ut=h+m*2,lt=k*ut;for(let Rt=0;Rt<X;Rt++){let gt=Ht[Rt];Pe(gt[0]+lt,gt[1]+lt,gt[2]+lt)}}else{for(let ut=0;ut<X;ut++){let lt=Ht[ut];Pe(lt[2],lt[1],lt[0])}for(let ut=0;ut<X;ut++){let lt=Ht[ut];Pe(lt[0]+k*h,lt[1]+k*h,lt[2]+k*h)}}i.addGroup(tt,n.length/3-tt,0)}function Ut(){let tt=n.length/3,ut=0;Mt(O,ut),ut+=O.length;for(let lt=0,Rt=C.length;lt<Rt;lt++){let gt=C[lt];Mt(gt,ut),ut+=gt.length}i.addGroup(tt,n.length/3-tt,1)}function Mt(tt,ut){let lt=tt.length;for(;--lt>=0;){let Rt=lt,gt=lt-1;gt<0&&(gt=tt.length-1);for(let Jt=0,Ft=h+m*2;Jt<Ft;Jt++){let ie=k*Jt,le=k*(Jt+1),me=ut+Rt+ie,B=ut+gt+ie,qe=ut+gt+le,ne=ut+Rt+le;Gt(me,B,qe,ne)}}}function kt(tt,ut,lt){l.push(tt),l.push(ut),l.push(lt)}function Pe(tt,ut,lt){ee(tt),ee(ut),ee(lt);let Rt=n.length/3,gt=v.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);fe(gt[0]),fe(gt[1]),fe(gt[2])}function Gt(tt,ut,lt,Rt){ee(tt),ee(ut),ee(Rt),ee(ut),ee(lt),ee(Rt);let gt=n.length/3,Jt=v.generateSideWallUV(i,n,gt-6,gt-3,gt-2,gt-1);fe(Jt[0]),fe(Jt[1]),fe(Jt[3]),fe(Jt[1]),fe(Jt[2]),fe(Jt[3])}function ee(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function fe(tt){s.push(tt.x),s.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bp(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,a=t.shapes.length;s<a;s++){let o=e[t.shapes[s]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Ro[n.type]().fromJSON(n)),new r(i,t.options)}},Fp={generateTopUV:function(r,t,e,i,n){let s=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new et(s,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(r,t,e,i,n,s){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[n*3],d=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],g=t[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-f),new et(u,1-p),new et(x,1-g)]:[new et(o,1-l),new et(h,1-f),new et(d,1-p),new et(m,1-g)]}};function Bp(r,t,e){if(e.shapes=[],Array.isArray(r))for(let i=0,n=r.length;i<n;i++){let s=r[i];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ia=class r extends qr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var rs=class r extends qr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},li=class r extends ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let M=0;M<c;M++){let _=M*f-s;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),S=v+1+c*g;d.push(M,_,S),d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var _i=class r extends ge{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,_=a+M*o,w=t*Math.cos(_),S=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let A=b/e,R=n+A*s;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(A+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],w=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&d.push(M,_,S),(g!==i-1||l<Math.PI)&&d.push(_,w,S)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ci=class r extends ge{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],f=[],u=new U,d=new U,p=new U;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let v=g/n*s;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/n),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var kn=class r extends ge{constructor(t=new Kr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new et,h=new U,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function x(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),v(),g()}function m(M){h=t.getPointAt(M/e,h);let _=a.normals[M],w=a.binormals[M];for(let S=0;S<=n;S++){let y=S/n*Math.PI*2,b=Math.sin(y),A=-Math.cos(y);l.x=A*_.x+b*w.x,l.y=A*_.y+b*w.y,l.z=A*_.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let _=1;_<=n;_++){let w=(n+1)*(M-1)+(_-1),S=(n+1)*M+(_-1),y=(n+1)*M+_,b=(n+1)*(M-1)+_;p.push(w,S,b),p.push(S,y,b)}}function v(){for(let M=0;M<=e;M++)for(let _=0;_<=n;_++)c.x=M/e,c.y=_/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new r(new Ro[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ds(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Uu(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Uu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function mi(r){let t={};for(let e=0;e<r.length;e++){let i=ds(r[e]);for(let n in i)t[n]=i[n]}return t}function Uu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Op(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function vh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var ps={clone:ds,merge:mi},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_e=class extends Bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pl,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Io=class extends Bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends Bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ro(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var zn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends zn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:s=t,o=2*e-i;break;case Bc:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*i-e;break;case Bc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==o;++w)s[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+_*a[f+w];return s}},No=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},Uo=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends zn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],M=f[g+1],_=t*u+p*2,w=h[_],S=h[_+1],y=Gp(i,e,v,w,n);s[p]=Pf(y,x,M,S,m)}return s}};function Pf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Hp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Gp(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Pf(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Hp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ro(t.settings)&&(i.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case _o:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return co;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ro(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ro(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Hd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===co,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ro(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Fu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Bu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=_o;var Hn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Pr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Bo.prototype.ValueTypeName="color";var Oo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};Oo.prototype.ValueTypeName="number";var ko=class extends zn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fe.slerpFlat(s,0,a,c-o,a,c,l);return s}},na=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ii{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Pr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};zo.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sa=class extends as{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new Bt,Ou=new U,ku=new U,js=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ou.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ou),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ao=new U,oo=new Fe,sn=new U,ra=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,oo,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ao,oo,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,sn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Fn=new U,zu=new et,Hu=new et,si=class extends ra{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(sc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,zu,Hu),e.subVectors(Hu,zu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hc=class extends js{constructor(){super(new si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Nr*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},aa=class extends as{constructor(t,e,i=0,n=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Gc=class extends js{constructor(){super(new si(90,1,.5,500)),this.isPointLightShadow=!0}},tr=class extends as{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},os=class extends ra{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends js{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends as{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Bs=-90,Os=1,er=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new si(Bs,Os,t,e);n.layers=this.layers,this.add(n);let s=new si(Bs,Os,t,e);s.layers=this.layers,this.add(s);let a=new si(Bs,Os,t,e);a.layers=this.layers,this.add(a);let o=new si(Bs,Os,t,e);o.layers=this.layers,this.add(o);let l=new si(Bs,Os,t,e);l.layers=this.layers,this.add(l);let c=new si(Bs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Vo=class extends si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},la=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Vp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Vp(){this._document.hidden===!1&&this.reset()}var _h="\\[\\]\\.:\\/",Wp=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",Xp="[^"+_h.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",Mh),Yp=/(WCOD+)?/.source.replace("WCOD",Xp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),Kp=new RegExp("^"+qp+Yp+Zp+$p+"$"),Jp=["material","materials","bones","map"],lo=["__proto__","constructor","prototype"],Wc=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Jp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(lo.includes(i)||lo.includes(e.objectIndex)||lo.includes(n)||lo.includes(s)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Wc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};function bh(r,t,e,i){let n=Qp(i);switch(e){case hh:return r*t;case Ko:return r*t/n.components*n.byteLength;case Jo:return r*t/n.components*n.byteLength;case Xn:return r*t*2/n.components*n.byteLength;case Qo:return r*t*2/n.components*n.byteLength;case uh:return r*t*3/n.components*n.byteLength;case zi:return r*t*4/n.components*n.byteLength;case jo:return r*t*4/n.components*n.byteLength;case da:case pa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case el:case nl:return Math.max(r,16)*Math.max(t,8)/4;case tl:case il:return Math.max(r,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case al:case xa:case cl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case wl:case El:case Tl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(r/4)*Math.ceil(t/4)*8;case ya:case Cl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(r){switch(r){case Si:case ah:return{byteLength:1,components:1};case sr:case oh:case $e:return{byteLength:2,components:1};case Zo:case $o:return{byteLength:2,components:4};case Qi:case Yo:case pi:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jf(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function am(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];r.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ym=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qm=`#ifdef USE_ANISOTROPY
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,s0=`uniform sampler2D dfgLUT;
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
}`,r0=`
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,x0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X0=`float getShadowMask() {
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:om,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:_m,bumpmap_pars_fragment:Mm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Em,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Lm,displacementmap_vertex:Dm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Um,colorspace_fragment:Fm,colorspace_pars_fragment:Bm,envmap_fragment:Om,envmap_common_pars_fragment:km,envmap_pars_fragment:zm,envmap_pars_vertex:Hm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Vm,fog_pars_vertex:Wm,fog_fragment:Xm,fog_pars_fragment:qm,gradientmap_pars_fragment:Ym,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:t0,lights_phong_fragment:e0,lights_phong_pars_fragment:i0,lights_physical_fragment:n0,lights_physical_pars_fragment:s0,lights_fragment_begin:r0,lights_fragment_maps:a0,lights_fragment_end:o0,lightprobes_pars_fragment:l0,logdepthbuf_fragment:c0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:f0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:x0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:_0,morphnormal_vertex:M0,morphtarget_pars_vertex:b0,morphtarget_vertex:S0,normal_fragment_begin:w0,normal_fragment_maps:E0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:I0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:N0,packing:U0,premultiplied_alpha_fragment:F0,project_vertex:B0,dithering_fragment:O0,dithering_pars_fragment:k0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:Z0,skinnormal_vertex:$0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:j0,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ig,uv_pars_vertex:ng,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:fg,depth_frag:dg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:yg,linedashed_frag:vg,meshbasic_vert:_g,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Fg,shadow_frag:Bg,sprite_vert:Og,sprite_frag:kg},Ma=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Gr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Se(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:wn});s.uniforms.tEquirect.value=e;let a=new Lt(n,s),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=ai),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Nl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new Lt(new Se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===En||t.mapping===Wn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(r,t,e){return new Ma(r,{minFilter:Tn,generateMipmaps:t,type:$e,colorSpace:Ir,depthBuffer:e})}function or(r,t,e){return new we({name:r,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Mi,blending:wn,depthTest:!1,depthWrite:!1})}function Lf(r){return or(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(r){return or(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,Nf=256,Hg=512,Eh=class{constructor(t){this._cubeMapGenerator=new Nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Il(6/s),16),zg),o=Math.min(2*a,Nf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ul(a,!1,!1),i.texture.minFilter=ai);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===En||t.mapping===Wn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Il(n),Nf),Hg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gg(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},fn={basic:{uniforms:mi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:mi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:mi([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:mi([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:mi([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new xt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:mi([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:mi([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:mi([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:mi([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:mi([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:mi([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:mi([wt.common,wt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:mi([wt.lights,wt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};fn.physical={uniforms:mi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Ll={r:0,b:0,g:0},Vg=new Bt,td=new $t;td.set(-1,0,0,0,1,0,0,0,1);function Wg(r,t,e,i,n,s){let a=new xt(0),o=n===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let y=S.mapping;(y===En||y===Wn||y===ua||y===fa)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,y=d.get(w);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(w,y));let b=w.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==b){let A=S.image;if(!(A&&(S.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;p===null&&(p=new Eh(r)),y.renderTarget=p.fromTexture(S,b,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(w){let S=!1,y=x(w);y===null?M(a,o):y&&y.isColor&&(M(y,1),S=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(w,S){let y=x(S);y&&y.isCubeTexture?(c===void 0&&(c=new Lt(new Se(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:ds(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(td),c.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,(h!==y||f!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Lt(new li(2,2),new we({name:"BackgroundMaterial",uniforms:ds(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(Ll,vh(r)),e.buffers.color.setClear(Ll.r,Ll.g,Ll.b,S,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,M(a,o)},render:g,addToRenderList:v,dispose:_}}function Xg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(C,L,I,N,O){let z=!1,k=f(C,N,I,L);s!==k&&(s=k,c(s.object)),z=d(C,N,I,O),z&&p(C,N,I,O),O!==null&&t.update(O,r.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,_(C,L,I,N),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return r.createVertexArray()}function c(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function f(C,L,I,N){let O=N.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let k=C.isInstancedMesh===!0?C.id:0,Z=z[k];Z===void 0&&(Z={},z[k]=Z);let q=Z[I.id];q===void 0&&(q={},Z[I.id]=q);let Q=q[O];return Q===void 0&&(Q=u(l()),q[O]=Q),Q}function u(C){let L=[],I=[],N=[];for(let O=0;O<e;O++)L[O]=0,I[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,L,I,N){let O=s.attributes,z=L.attributes,k=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let at=O[q],_t=z[q];if(_t===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(_t=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(_t=C.instanceColor)),at===void 0||at.attribute!==_t||_t&&at.data!==_t.data)return!0;k++}return s.attributesNum!==k||s.index!==N}function p(C,L,I,N){let O={},z=L.attributes,k=0,Z=I.getAttributes();for(let q in Z)if(Z[q].location>=0){let at=z[q];at===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(at=C.instanceColor));let _t={};_t.attribute=at,at&&at.data&&(_t.data=at.data),O[q]=_t,k++}s.attributes=O,s.attributesNum=k,s.index=N}function x(){let C=s.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let I=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;I[C]=1,N[C]===0&&(r.enableVertexAttribArray(C),N[C]=1),O[C]!==L&&(r.vertexAttribDivisor(C,L),O[C]=L)}function v(){let C=s.newAttributes,L=s.enabledAttributes;for(let I=0,N=L.length;I<N;I++)L[I]!==C[I]&&(r.disableVertexAttribArray(I),L[I]=0)}function M(C,L,I,N,O,z,k){k===!0?r.vertexAttribIPointer(C,L,I,O,z):r.vertexAttribPointer(C,L,I,N,O,z)}function _(C,L,I,N){x();let O=N.attributes,z=I.getAttributes(),k=L.defaultAttributeValues;for(let Z in z){let q=z[Z];if(q.location>=0){let Q=O[Z];if(Q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let at=Q.normalized,_t=Q.itemSize,Ht=t.get(Q);if(Ht===void 0)continue;let X=Ht.buffer,rt=Ht.type,Tt=Ht.bytesPerElement,Ut=rt===r.INT||rt===r.UNSIGNED_INT||Q.gpuType===Yo;if(Q.isInterleavedBufferAttribute){let Mt=Q.data,kt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<q.locationSize;Gt++)g(q.location+Gt,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<q.locationSize;Gt++)m(q.location+Gt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Gt=0;Gt<q.locationSize;Gt++)M(q.location+Gt,_t/q.locationSize,rt,at,kt*Tt,(Pe+_t/q.locationSize*Gt)*Tt,Ut)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt,Q.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Mt=0;Mt<q.locationSize;Mt++)M(q.location+Mt,_t/q.locationSize,rt,at,_t*Tt,_t/q.locationSize*Mt*Tt,Ut)}}else if(k!==void 0){let at=k[Z];if(at!==void 0)switch(at.length){case 2:r.vertexAttrib2fv(q.location,at);break;case 3:r.vertexAttrib3fv(q.location,at);break;case 4:r.vertexAttrib4fv(q.location,at);break;default:r.vertexAttrib1fv(q.location,at)}}}}v()}function w(){A();for(let C in i){let L=i[C];for(let I in L){let N=L[I];for(let O in N){let z=N[O];for(let k in z)h(z[k].object),delete z[k];delete N[O]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let I in L){let N=L[I];for(let O in N){let z=N[O];for(let k in z)h(z[k].object),delete z[k];delete N[O]}}delete i[C.id]}function y(C){for(let L in i){let I=i[L];for(let N in I){let O=I[N];if(O[C.id]===void 0)continue;let z=O[C.id];for(let k in z)h(z[k].object),delete z[k];delete O[C.id]}}}function b(C){for(let L in i){let I=i[L],N=C.isInstancedMesh===!0?C.id:0,O=I[N];if(O!==void 0){for(let z in O){let k=O[z];for(let Z in k)h(k[Z].object),delete k[Z];delete O[z]}delete I[N],Object.keys(I).length===0&&delete i[L]}}}function A(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function qg(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Yg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==zi&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===$e&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Si&&y!==pi&&!b&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),M=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),S=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:S}}function Zg(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ki,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:i,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,d);for(let w=0;w!==M;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(f[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Uf=256,$g=3,Kg=20,ed=256,id=16,Jg=3,Qg=new U,jg=new xt,ar=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=Qg}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(jg));let m=new er(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Il(t))}_fromTexture(t,e){t.mapping===En||t.mapping===Wn?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),i=Math.log2(t)-$g;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=ex());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/id);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-Jg)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function tx(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function ex(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function ix(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function nx(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===ua||d===fa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ma(p.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===ua||d===fa,x=d===En||d===Wn;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ar(r)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new ar(r)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===ua?u.mapping=En:d===fa&&(u.mapping=Wn),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function sx(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&an("WebGLRenderer: "+i+" extension not supported."),n}}}function rx(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=s.get(p);x&&(t.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],r.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,M=m.count>=65535?Zs:Ys,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,A=0;b<v;b+=3){let R=y[b+0],C=y[b+1],L=y[b+2];w[A++]=R,w[A++]=C,w[A++]=C,w[A++]=L,w[A++]=L,w[A++]=R}}else{g=m.version;for(let y=0,b=0;y<v;y+=3){let A=y+0,R=y+1,C=y+2;w[b++]=A,w[b++]=R,w[b++]=R,w[b++]=C,w[b++]=C,w[b++]=A}}_.version=g;let S=s.get(p);S&&t.remove(S),s.set(p,_)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ax(r,t,e){let i;function n(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){r.drawElements(i,u,s,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(r.drawElementsInstanced(i,u,s,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ox(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function lx(r,t,e){let i=new WeakMap,n=new ue;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let A=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*w*4*f),y=new Ur(S,_,w,f);y.type=pi,y.needsUpdate=!0;let b=M*4;for(let R=0;R<f;R++){let C=m[R],L=g[R],I=v[R],N=_*w*4*R;for(let O=0;O<C.count;O++){let z=O*b;d===!0&&(n.fromBufferAttribute(C,O),S[N+z+0]=n.x,S[N+z+1]=n.y,S[N+z+2]=n.z,S[N+z+3]=0),p===!0&&(n.fromBufferAttribute(L,O),S[N+z+4]=n.x,S[N+z+5]=n.y,S[N+z+6]=n.z,S[N+z+7]=0),x===!0&&(n.fromBufferAttribute(I,O),S[N+z+8]=n.x,S[N+z+9]=n.y,S[N+z+10]=n.z,S[N+z+11]=I.itemSize===4?n.w:1)}}u={count:f,texture:y,size:new et(_,w)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function cx(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hx={[Jc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[nh]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function ux(r,t,e,i,n,s){let a=new He(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let f=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Lt(h,f),d=new os(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1,w=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),l!==null&&l.setSize(S,y);for(let b=0;b<M.length;b++){let A=M[b];A.setSize&&A.setSize(S,y)}},this.setEffects=function(S){M=S,_=M.length>0&&M[0].isRenderPass===!0;let y=a.width,b=a.height;M.length>0&&o===null&&(o=new He(y,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}),l=new He(y,b,{type:$e,depthBuffer:!1,stencilBuffer:!1}));let A=n===!0&&M.some(R=>R.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new bn(y,b),s===!0&&(c.format=hn,c.type=us)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let R=0;R<M.length;R++){let C=M[R];C.setSize&&C.setSize(y,b),A&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,y){if(m||S.toneMapping===ki&&M.length===0)return!1;if(v=y,y!==null){let b=y.width,A=y.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,m=!0;let y=performance.now(),b=(y-w)/1e3;w=y;let A=a,R=o;for(let C=0;C<M.length;C++){let L=M[C];L.enabled!==!1&&(L.render(S,R,A,b),L.needsSwap!==!1&&(A=R,R=R===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},he.getTransfer(p)===ve&&(f.defines.SRGB_TRANSFER="");let C=hx[x];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(v),S.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var nd=new vi,sd=new bn(1,1),rd=new Vr(1),ad=new Ur,od=new So,ld=new Gr,Ff=[],Bf=[],Of=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function lr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ff[n];if(s===void 0&&(s=new Float32Array(n),Ff[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function ti(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ei(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Bl(r,t){let e=Bf[t];e===void 0&&(e=new Int32Array(t),Bf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function fx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2fv(this.addr,t),ei(e,t)}}function px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;r.uniform3fv(this.addr,t),ei(e,t)}}function mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4fv(this.addr,t),ei(e,t)}}function gx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;zf.set(i),r.uniformMatrix2fv(this.addr,!1,zf),ei(e,i)}}function xx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;kf.set(i),r.uniformMatrix3fv(this.addr,!1,kf),ei(e,i)}}function yx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Of.set(i),r.uniformMatrix4fv(this.addr,!1,Of),ei(e,i)}}function vx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function _x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2iv(this.addr,t),ei(e,t)}}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3iv(this.addr,t),ei(e,t)}}function bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4iv(this.addr,t),ei(e,t)}}function Sx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function wx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;r.uniform2uiv(this.addr,t),ei(e,t)}}function Ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;r.uniform3uiv(this.addr,t),ei(e,t)}}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;r.uniform4uiv(this.addr,t),ei(e,t)}}function Ol(r){return r.version===0&&(r.compareFunction=ph,r.needsUpdate=!0),r}function Ax(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Ol(sd):s=nd,e.setTexture2D(t||s,n)}function Rx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||od,n)}function Cx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Ol(rd):s=ld,e.setTextureCube(t||s,n)}function Px(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ad,n)}function Ix(r){switch(r){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return _x;case 35668:case 35672:return Mx;case 35669:case 35673:return bx;case 5125:return Sx;case 36294:return wx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}function Lx(r,t){r.uniform1fv(this.addr,t)}function Dx(r,t){let e=lr(t,this.size,2);r.uniform2fv(this.addr,e)}function Nx(r,t){let e=lr(t,this.size,3);r.uniform3fv(this.addr,e)}function Ux(r,t){let e=lr(t,this.size,4);r.uniform4fv(this.addr,e)}function Fx(r,t){let e=lr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Bx(r,t){let e=lr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ox(r,t){let e=lr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function kx(r,t){r.uniform1iv(this.addr,t)}function zx(r,t){r.uniform2iv(this.addr,t)}function Hx(r,t){r.uniform3iv(this.addr,t)}function Gx(r,t){r.uniform4iv(this.addr,t)}function Vx(r,t){r.uniform1uiv(this.addr,t)}function Wx(r,t){r.uniform2uiv(this.addr,t)}function Xx(r,t){r.uniform3uiv(this.addr,t)}function qx(r,t){r.uniform4uiv(this.addr,t)}function Yx(r,t,e){let i=this.cache,n=t.length,s=Bl(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Ol(sd):a=nd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function Zx(r,t,e){let i=this.cache,n=t.length,s=Bl(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||od,s[a])}function $x(r,t,e){let i=this.cache,n=t.length,s=Bl(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Ol(rd):a=ld;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function Kx(r,t,e){let i=this.cache,n=t.length,s=Bl(e,n);ti(i,s)||(r.uniform1iv(this.addr,s),ei(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ad,s[a])}function Jx(r){switch(r){case 5126:return Lx;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Bx;case 35676:return Ox;case 5124:case 35670:return kx;case 35667:case 35671:return zx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}var Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ix(e.type)}},Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jx(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Hf(r,t){r.seq.push(t),r.map[t.id]=t}function Qx(r,t,e){let i=r.name,n=i.length;for(Sh.lastIndex=0;;){let s=Sh.exec(i),a=Sh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Hf(e,c===void 0?new Th(o,r,t):new Ah(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new Rh(o),Hf(e,f)),e=f}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qx(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Gf(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var jx=37297,t1=0;function e1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Vf=new $t;function i1(r){he._getMatrix(Vf,he.workingColorSpace,r);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(r)){case Lr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Wf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+e1(r.getShaderSource(t),o)}else return s}function n1(r,t){let e=i1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[Jc]:"Linear",[Qc]:"Reinhard",[jc]:"Cineon",[th]:"ACESFilmic",[ih]:"AgX",[nh]:"Neutral",[eh]:"Custom"};function r1(r,t){let e=s1[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dl=new U;function a1(){he.getLuminanceCoefficients(Dl);let r=Dl.x.toFixed(4),t=Dl.y.toFixed(4),e=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function l1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function _a(r){return r!==""}function Xf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(r){return r.replace(h1,u1)}function u1(r,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ch(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(r){return r.replace(f1,d1)}function d1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Zf(r){let t=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var p1={[cs]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function m1(r){return p1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[Wn]:"ENVMAP_MODE_REFRACTION"};function x1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":g1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var y1={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function v1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":y1[r.combine]||"ENVMAP_BLENDING_NONE"}function _1(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x1(e),f=v1(e),u=o1(e),d=l1(s),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),m.length>0&&(m+=`
`)):(x=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),m=[Zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?te.tonemapping_pars_fragment:"",e.toneMapping!==ki?r1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,n1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=Ch(a),a=Xf(a,e),a=qf(a,e),o=Ch(o),o=Xf(o,e),o=qf(o,e),a=Yf(a),o=Yf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Gf(n,n.VERTEX_SHADER,v),w=Gf(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(R){if(r.debug.checkShaderErrors){let C=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(_)||"",I=n.getShaderInfoLog(w)||"",N=C.trim(),O=L.trim(),z=I.trim(),k=!0,Z=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,_,w);else{let q=Wf(n,_,"vertex"),Q=Wf(n,w,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+q+`
`+Q)}else N!==""?zt("WebGLProgram: Program Info Log:",N):(O===""||z==="")&&(Z=!1);Z&&(R.diagnostics={runnable:k,programLog:N,vertexShader:{log:O,prefix:x},fragmentShader:{log:z,prefix:m}})}n.deleteShader(_),n.deleteShader(w),y=new rr(n,p),b=c1(n,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(p,jx)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var M1=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ih(t),e.set(t,i)),i}},Ih=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};function b1(r){return r===Xn||r===xa||r===ya}function S1(r,t,e,i,n,s){let a=new Fr,o=new Ph,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,A,R,C,L){let I=R.fog,N=C.geometry,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||O,z),Z=u[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&zt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,at=Q!==void 0?Q.length:0,_t=0;N.morphAttributes.position!==void 0&&(_t=1),N.morphAttributes.normal!==void 0&&(_t=2),N.morphAttributes.color!==void 0&&(_t=3);let Ht,X,rt,Tt;if(Z){let St=fn[Z];Ht=St.vertexShader,X=St.fragmentShader}else{Ht=y.vertexShader,X=y.fragmentShader;let St=o.getVertexShaderStage(y),jt=o.getFragmentShaderStage(y);o.update(y,St,jt),rt=St.id,Tt=jt.id}let Ut=r.getRenderTarget(),Mt=r.state.buffers.depth.getReversed(),kt=C.isInstancedMesh===!0,Pe=C.isBatchedMesh===!0,Gt=!!y.map,ee=!!y.matcap,fe=!!k,tt=fe&&k.isPMREMTexture===!0,ut=!!y.aoMap,lt=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,gt=!!y.normalMap,Jt=!!y.displacementMap,Ft=!!y.emissiveMap,ie=!!y.metalnessMap,le=!!y.roughnessMap,me=y.anisotropy>0,B=y.clearcoat>0,qe=y.diffuseRoughness>0,ne=y.dispersion>0,Te=y.retroreflectivity>0,ct=y.iridescence>0,Oe=y.sheen>0,Vt=y.transmission>0,Zt=me&&!!y.anisotropyMap,P=B&&!!y.clearcoatMap,E=B&&!!y.clearcoatNormalMap,H=B&&!!y.clearcoatRoughnessMap,it=qe&&!!y.diffuseRoughnessMap,j=ct&&!!y.iridescenceMap,ht=ct&&!!y.iridescenceThicknessMap,dt=Oe&&!!y.sheenColorMap,K=Oe&&!!y.sheenRoughnessMap,J=!!y.specularMap,ft=!!y.specularColorMap,Ct=!!y.specularIntensityMap,D=Vt&&!!y.transmissionMap,$=Vt&&!!y.thicknessMap,nt=!!y.gradientMap,ot=!!y.alphaMap,yt=y.alphaTest>0,bt=!!y.alphaHash,qt=!!y.extensions,st=ki;y.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(st=r.toneMapping);let Qt=tt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Nt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Ht,fragmentShader:X,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:Tt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&C._colorsTexture!==null,instancing:kt,instancingColor:kt&&C.instanceColor!==null,instancingMorph:kt&&C.morphTexture!==null,outputColorSpace:Ut===null?r.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:ee,envMap:fe,envMapMode:fe&&k.mapping,envMapPMREM:tt,envMapMaxLod:tt?Qt.length-1:null,envMapSize:tt?Qt[0].width:null,aoMap:ut,lightMap:lt,bumpMap:Rt,normalMap:gt,displacementMap:Jt,emissiveMap:Ft,normalMapObjectSpace:gt&&y.normalMapType===df,normalMapTangentSpace:gt&&y.normalMapType===Pl,packedNormalMap:gt&&y.normalMapType===Pl&&b1(y.normalMap.format),metalnessMap:ie,roughnessMap:le,anisotropy:me,anisotropyMap:Zt,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:qe,diffuseRoughnessMap:it,dispersion:ne,retroreflection:Te,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ht,sheen:Oe,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ft,specularIntensityMap:Ct,transmission:Vt,transmissionMap:D,thicknessMap:$,gradientMap:nt,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:bt,combine:y.combine,mapUv:Gt&&d(y.map.channel),aoMapUv:ut&&d(y.aoMap.channel),lightMapUv:lt&&d(y.lightMap.channel),bumpMapUv:Rt&&d(y.bumpMap.channel),normalMapUv:gt&&d(y.normalMap.channel),displacementMapUv:Jt&&d(y.displacementMap.channel),emissiveMapUv:Ft&&d(y.emissiveMap.channel),metalnessMapUv:ie&&d(y.metalnessMap.channel),roughnessMapUv:le&&d(y.roughnessMap.channel),anisotropyMapUv:Zt&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(y.sheenRoughnessMap.channel),specularMapUv:J&&d(y.specularMap.channel),specularColorMapUv:ft&&d(y.specularColorMap.channel),specularIntensityMapUv:Ct&&d(y.specularIntensityMap.channel),transmissionMapUv:D&&d(y.transmissionMap.channel),thicknessMapUv:$&&d(y.thicknessMap.channel),alphaMapUv:ot&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||me),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Gt||ot),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:_t,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:st,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===ve,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===ve,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Oi,flipSided:y.side===Mi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)b.push(A),b.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let b=u[y.type],A;if(b){let R=fn[b];A=ps.clone(R.uniforms)}else A=y.uniforms;return A}function M(y,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new _1(r,b,y,n),c.push(A),h.set(b,A)),A}function _(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:S}}function w1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function E1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function $f(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Kf(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let v=r[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(u,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(u,d,p,x,m,g){let v=o(u,d,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||E1),i.length>1&&i.sort(d||$f),n.length>1&&n.sort(d||$f)}function f(){for(let u=t,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:h}}function T1(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Kf,r.set(i,[a])):n>=s.length?(a=new Kf,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function A1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new xt};break;case"SpotLight":e={position:new U,direction:new U,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function R1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var C1=0;function P1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function I1(r){let t=new A1,e=R1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,s=new Bt,a=new Bt;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,w=0,S=0,y=0,b=0,A=0;c.sort(P1);for(let C=0,L=c.length;C<L;C++){let I=c[C],N=I.color,O=I.intensity,z=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xn?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*O,f+=N.g*O,u+=N.b*O;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=k;let at=q.getViewportCount();for(let _t=0;_t<at;_t++)i.sunShadowMatrix[x+_t]=q.getMatrix(_t),i.sunShadowCascade[x+_t]=q._cascadeData[_t];x+=at,p++}i.sun[d]=Z,d++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=I.shadow.matrix,w++}i.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(N).multiplyScalar(O),Z.distance=z,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[v]=Z;let q=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,q.updateMatrices(I),I.castShadow&&A++),i.spotLightMatrix[v]=q.matrix,I.castShadow){let Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=k,y++}v++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(N).multiplyScalar(O),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=Z,M++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let q=I.shadow,Q=e.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(O),Z.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[_]=Z,_++}}M>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=b,i.version=C1++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),u++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Jf(r){let t=new I1(r),e=[],i=[],n=[];function s(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L1(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Jf(r),t.set(n,[o])):s>=a.length?(o=new Jf(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var D1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,U1=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],F1=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Qf=new Bt,va=new U,wh=new U;function B1(r,t,e){let i=new On,n=new et,s=new et,a=new ue,o=new Io,l=new Lo,c={},h=e.maxTextureSize,f={[Vn]:Mi,[Mi]:Vn,[Oi]:Oi},u=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:D1,fragmentShader:N1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let g=this.type;this.render=function(S,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cs);let A=r.getRenderTarget(),R=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),L=r.state;L.setBlending(wn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=g!==this.type;I&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=S.length;N<O;N++){let z=S[N],k=z.shadow;if(k===void 0){zt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let Z=k.getFrameExtents();n.multiply(Z),s.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Z.x),n.x=s.x*Z.x,k.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Z.y),n.y=s.y*Z.y,k.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ir){if(z.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new He(n.x,n.y,{format:Xn,type:$e,minFilter:ai,magFilter:ai,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new bn(n.x,n.y,pi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=on,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue}else z.isPointLight?(k.map=new Ma(n.x),k.map.depthTexture=new Vr(n.x,Qi)):(k.map=new He(n.x,n.y),k.map.depthTexture=new bn(n.x,n.y,Qi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=on,this.type===cs?(k.map.depthTexture.compareFunction=q?dh:fh,k.map.depthTexture.minFilter=ai,k.map.depthTexture.magFilter=ai):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,b);let at=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let _t=0;_t<Q;_t++){let Ht=k.getCamera(_t);if(z.isPointLight){let X=k.camera,rt=k.matrix,Tt=z.distance||X.far;Tt!==X.far&&(X.far=Tt,X.updateProjectionMatrix()),va.setFromMatrixPosition(z.matrixWorld),X.position.copy(va),wh.copy(X.position),wh.add(U1[_t]),X.up.copy(F1[_t]),X.lookAt(wh),X.updateMatrixWorld(),rt.makeTranslation(-va.x,-va.y,-va.z),Qf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Qf,X.coordinateSystem,X.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,_t),r.clear();else{_t===0&&(r.setRenderTarget(k.map),r.clear());let X=k.getViewport(_t);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),L.viewport(a)}i=k.getFrustum(_t),_(y,b,Ht,z,at,this.type)}k.isPointLightShadow!==!0&&this.type===ir&&v(k,b),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(A,R,C)};function v(S,y){let b=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new He(n.x,n.y,{format:Xn,type:$e}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(y,null,b,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(y,null,b,d,x,null)}function M(S,y,b,A){let R=null,C=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=b.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=R.uuid,I=y.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let O=N[I];O===void 0&&(O=R.clone(),N[I]=O,y.addEventListener("dispose",w)),R=O}if(R.visible=y.visible,R.wireframe=y.wireframe,A===ir?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=r.properties.get(R);L.light=b}return R}function _(S,y,b,A,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===ir)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let N=t.update(S),O=S.material;if(Array.isArray(O)){let z=N.groups;for(let k=0,Z=z.length;k<Z;k++){let q=z[k],Q=O[q.materialIndex];if(Q&&Q.visible){let at=M(S,Q,A,C);S.onBeforeShadow(r,S,y,b,N,at,q),r.renderBufferDirect(b,null,N,at,S,q),S.onAfterShadow(r,S,y,b,N,at,q)}}}else if(O.visible){let z=M(S,O,A,C);S.onBeforeShadow(r,S,y,b,N,z,null),r.renderBufferDirect(b,null,N,z,S,null),S.onAfterShadow(r,S,y,b,N,z,null)}}let I=S.children;for(let N=0,O=I.length;N<O;N++)_(I[N],y,b,A,R,C)}function w(S){S.target.removeEventListener("dispose",w);for(let b in c){let A=c[b],R=S.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function O1(r,t){function e(){let D=!1,$=new ue,nt=null,ot=new ue(0,0,0,0);return{setMask:function(yt){nt!==yt&&!D&&(r.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){D=yt},setClear:function(yt,bt,qt,st,Qt){Qt===!0&&(yt*=st,bt*=st,qt*=st),$.set(yt,bt,qt,st),ot.equals($)===!1&&(r.clearColor(yt,bt,qt,st),ot.copy($))},reset:function(){D=!1,nt=null,ot.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,nt=null,ot=null,yt=null;return{setReversed:function(bt){if($!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),$=bt;let st=yt;yt=null,this.setClear(st)}},getReversed:function(){return $},setTest:function(bt){bt?Mt(r.DEPTH_TEST):kt(r.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!D&&(r.depthMask(bt),nt=bt)},setFunc:function(bt){if($&&(bt=wf[bt]),ot!==bt){switch(bt){case uo:r.depthFunc(r.NEVER);break;case fo:r.depthFunc(r.ALWAYS);break;case po:r.depthFunc(r.LESS);break;case zs:r.depthFunc(r.LEQUAL);break;case mo:r.depthFunc(r.EQUAL);break;case go:r.depthFunc(r.GEQUAL);break;case xo:r.depthFunc(r.GREATER);break;case yo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=bt}},setLocked:function(bt){D=bt},setClear:function(bt){yt!==bt&&(yt=bt,$&&(bt=1-bt),r.clearDepth(bt))},reset:function(){D=!1,nt=null,ot=null,yt=null,$=!1}}}function n(){let D=!1,$=null,nt=null,ot=null,yt=null,bt=null,qt=null,st=null,Qt=null;return{setTest:function(Nt){D||(Nt?Mt(r.STENCIL_TEST):kt(r.STENCIL_TEST))},setMask:function(Nt){$!==Nt&&!D&&(r.stencilMask(Nt),$=Nt)},setFunc:function(Nt,St,jt){(nt!==Nt||ot!==St||yt!==jt)&&(r.stencilFunc(Nt,St,jt),nt=Nt,ot=St,yt=jt)},setOp:function(Nt,St,jt){(bt!==Nt||qt!==St||st!==jt)&&(r.stencilOp(Nt,St,jt),bt=Nt,qt=St,st=jt)},setLocked:function(Nt){D=Nt},setClear:function(Nt){Qt!==Nt&&(r.clearStencil(Nt),Qt=Nt)},reset:function(){D=!1,$=null,nt=null,ot=null,yt=null,bt=null,qt=null,st=null,Qt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,S=null,y=null,b=new xt(0,0,0),A=0,R=!1,C=null,L=null,I=null,N=null,O=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=Z>=2);let Q=null,at={},_t=r.getParameter(r.SCISSOR_BOX),Ht=r.getParameter(r.VIEWPORT),X=new ue().fromArray(_t),rt=new ue().fromArray(Ht);function Tt(D,$,nt,ot){let yt=new Uint8Array(4),bt=r.createTexture();r.bindTexture(D,bt),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let qt=0;qt<nt;qt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D($,0,r.RGBA,1,1,ot,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D($+qt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return bt}let Ut={};Ut[r.TEXTURE_2D]=Tt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ut[r.TEXTURE_CUBE_MAP]=Tt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[r.TEXTURE_2D_ARRAY]=Tt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ut[r.TEXTURE_3D]=Tt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(r.DEPTH_TEST),a.setFunc(zs),gt(!1),Jt(qc),Mt(r.CULL_FACE),lt(wn);function Mt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function kt(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Pe(D,$){return D===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===$&&u[r.READ_FRAMEBUFFER]===$?!1:(r.bindFramebuffer(r.FRAMEBUFFER,$),u[r.DRAW_FRAMEBUFFER]=$,u[r.READ_FRAMEBUFFER]=$,!0):u[D]===$?!1:(r.bindFramebuffer(D,$),u[D]=$,!0)}function Gt(D){return D===r.FRAMEBUFFER&&(D=r.DRAW_FRAMEBUFFER),u[D]||null}function ee(D,$){let nt=p,ot=!1;if(D){nt=d.get($),nt===void 0&&(nt=[],d.set($,nt));let yt=D.textures;if(nt.length!==yt.length||nt[0]!==r.COLOR_ATTACHMENT0){for(let bt=0,qt=yt.length;bt<qt;bt++)nt[bt]=r.COLOR_ATTACHMENT0+bt;nt.length=yt.length,ot=!0}}else nt[0]!==r.BACK&&(nt[0]=r.BACK,ot=!0);ot&&r.drawBuffers(nt)}function fe(D){return x!==D?(r.useProgram(D),x=D,!0):!1}let tt={[hs]:r.FUNC_ADD,[Xu]:r.FUNC_SUBTRACT,[qu]:r.FUNC_REVERSE_SUBTRACT};tt[Yu]=r.MIN,tt[Zu]=r.MAX;let ut={[$u]:r.ZERO,[Xo]:r.ONE,[Ku]:r.SRC_COLOR,[$c]:r.SRC_ALPHA,[nf]:r.SRC_ALPHA_SATURATE,[tf]:r.DST_COLOR,[Qu]:r.DST_ALPHA,[Ju]:r.ONE_MINUS_SRC_COLOR,[ha]:r.ONE_MINUS_SRC_ALPHA,[ef]:r.ONE_MINUS_DST_COLOR,[ju]:r.ONE_MINUS_DST_ALPHA,[sf]:r.CONSTANT_COLOR,[rf]:r.ONE_MINUS_CONSTANT_COLOR,[af]:r.CONSTANT_ALPHA,[of]:r.ONE_MINUS_CONSTANT_ALPHA};function lt(D,$,nt,ot,yt,bt,qt,st,Qt,Nt){if(D===wn){m===!0&&(kt(r.BLEND),m=!1);return}if(m===!1&&(Mt(r.BLEND),m=!0),D!==Wo){if(D!==g||Nt!==R){if((v!==hs||w!==hs)&&(r.blendEquation(r.FUNC_ADD),v=hs,w=hs),Nt)switch(D){case nr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ca:r.blendFunc(r.ONE,r.ONE);break;case Yc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Wt("WebGLState: Invalid blending: ",D);break}else switch(D){case nr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ca:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Yc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",D);break}M=null,_=null,S=null,y=null,b.set(0,0,0),A=0,g=D,R=Nt}return}yt=yt||$,bt=bt||nt,qt=qt||ot,($!==v||yt!==w)&&(r.blendEquationSeparate(tt[$],tt[yt]),v=$,w=yt),(nt!==M||ot!==_||bt!==S||qt!==y)&&(r.blendFuncSeparate(ut[nt],ut[ot],ut[bt],ut[qt]),M=nt,_=ot,S=bt,y=qt),(st.equals(b)===!1||Qt!==A)&&(r.blendColor(st.r,st.g,st.b,Qt),b.copy(st),A=Qt),g=D,R=!1}function Rt(D,$){D.side===Oi?kt(r.CULL_FACE):Mt(r.CULL_FACE);let nt=D.side===Mi;$&&(nt=!nt),gt(nt),D.blending===nr&&D.transparent===!1?lt(wn):lt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let ot=D.stencilWrite;o.setTest(ot),ot&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Mt(r.SAMPLE_ALPHA_TO_COVERAGE):kt(r.SAMPLE_ALPHA_TO_COVERAGE)}function gt(D){C!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),C=D)}function Jt(D){D!==Gu?(Mt(r.CULL_FACE),D!==L&&(D===qc?r.cullFace(r.BACK):D===Vu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):kt(r.CULL_FACE),L=D}function Ft(D){D!==I&&(k&&r.lineWidth(D),I=D)}function ie(D,$,nt){D?(Mt(r.POLYGON_OFFSET_FILL),(N!==$||O!==nt)&&(N=$,O=nt,a.getReversed()&&($=-$,nt=-nt),r.polygonOffset($,nt))):kt(r.POLYGON_OFFSET_FILL)}function le(D){D?Mt(r.SCISSOR_TEST):kt(r.SCISSOR_TEST)}function me(D){D===void 0&&(D=r.TEXTURE0+z-1),Q!==D&&(r.activeTexture(D),Q=D)}function B(D,$,nt){nt===void 0&&(Q===null?nt=r.TEXTURE0+z-1:nt=Q);let ot=at[nt];ot===void 0&&(ot={type:void 0,texture:void 0},at[nt]=ot),(ot.type!==D||ot.texture!==$)&&(Q!==nt&&(r.activeTexture(nt),Q=nt),r.bindTexture(D,$||Ut[D]),ot.type=D,ot.texture=$)}function qe(){let D=at[Q];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ne(){try{r.compressedTexImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Te(){try{r.compressedTexImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function ct(){try{r.texSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Oe(){try{r.texSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Vt(){try{r.compressedTexSubImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function Zt(){try{r.compressedTexSubImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function P(){try{r.texStorage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function E(){try{r.texStorage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function H(){try{r.texImage2D(...arguments)}catch(D){Wt("WebGLState:",D)}}function it(){try{r.texImage3D(...arguments)}catch(D){Wt("WebGLState:",D)}}function j(D){return f[D]!==void 0?f[D]:r.getParameter(D)}function ht(D,$){f[D]!==$&&(r.pixelStorei(D,$),f[D]=$)}function dt(D){X.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),X.copy(D))}function K(D){rt.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),rt.copy(D))}function J(D,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let ot=nt.get(D);ot===void 0&&(ot=r.getUniformBlockIndex($,D.name),r.uniformBlockBinding($,ot,ot),nt.set(D,ot))}function ft(D,$,nt){let yt=c.get($).get(D);l[yt]!==nt&&(r.bindBufferBase(r.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Ct(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,at={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,S=null,y=null,b=new xt(0,0,0),A=0,R=!1,C=null,L=null,I=null,N=null,O=null,X.set(0,0,r.canvas.width,r.canvas.height),rt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Mt,disable:kt,bindFramebuffer:Pe,getBoundFramebuffer:Gt,drawBuffers:ee,useProgram:fe,setBlending:lt,setMaterial:Rt,setFlipSided:gt,setCullFace:Jt,setLineWidth:Ft,setPolygonOffset:ie,setScissorTest:le,activeTexture:me,bindTexture:B,unbindTexture:qe,compressedTexImage2D:ne,compressedTexImage3D:Te,texImage2D:H,texImage3D:it,pixelStorei:ht,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ft,texStorage2D:P,texStorage3D:E,texSubImage2D:ct,texSubImage3D:Oe,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Zt,scissor:dt,viewport:K,reset:Ct}}function k1(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):Dr("canvas")}function v(P,E,H){let it=1,j=Zt(P);if((j.width>H||j.height>H)&&(it=H/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ht=Math.floor(it*j.width),dt=Math.floor(it*j.height);u===void 0&&(u=g(ht,dt));let K=E?g(ht,dt):u;return K.width=ht,K.height=dt,K.getContext("2d").drawImage(P,0,0,ht,dt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ht+"x"+dt+")."),K}else return"data"in P&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function M(P){return P.type===pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function S(P,E,H,it,j,ht=!1){if(P!==null){if(r[P]!==void 0)return r[P];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let dt;it&&(dt=t.get("EXT_texture_norm16"),dt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===r.RED&&(H===r.FLOAT&&(K=r.R32F),H===r.HALF_FLOAT&&(K=r.R16F),H===r.UNSIGNED_BYTE&&(K=r.R8),H===r.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),H===r.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),E===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.R8UI),H===r.UNSIGNED_SHORT&&(K=r.R16UI),H===r.UNSIGNED_INT&&(K=r.R32UI),H===r.BYTE&&(K=r.R8I),H===r.SHORT&&(K=r.R16I),H===r.INT&&(K=r.R32I)),E===r.RG&&(H===r.FLOAT&&(K=r.RG32F),H===r.HALF_FLOAT&&(K=r.RG16F),H===r.UNSIGNED_BYTE&&(K=r.RG8),H===r.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),H===r.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RG8UI),H===r.UNSIGNED_SHORT&&(K=r.RG16UI),H===r.UNSIGNED_INT&&(K=r.RG32UI),H===r.BYTE&&(K=r.RG8I),H===r.SHORT&&(K=r.RG16I),H===r.INT&&(K=r.RG32I)),E===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGB8UI),H===r.UNSIGNED_SHORT&&(K=r.RGB16UI),H===r.UNSIGNED_INT&&(K=r.RGB32UI),H===r.BYTE&&(K=r.RGB8I),H===r.SHORT&&(K=r.RGB16I),H===r.INT&&(K=r.RGB32I)),E===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),H===r.UNSIGNED_INT&&(K=r.RGBA32UI),H===r.BYTE&&(K=r.RGBA8I),H===r.SHORT&&(K=r.RGBA16I),H===r.INT&&(K=r.RGBA32I)),E===r.RGB&&(H===r.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),H===r.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),E===r.RGBA){let J=ht?Lr:he.getTransfer(j);H===r.FLOAT&&(K=r.RGBA32F),H===r.HALF_FLOAT&&(K=r.RGBA16F),H===r.UNSIGNED_BYTE&&(K=J===ve?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),H===r.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(P,E){let H;return P?E===null||E===Qi||E===us?H=r.DEPTH24_STENCIL8:E===pi?H=r.DEPTH32F_STENCIL8:E===sr&&(H=r.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qi||E===us?H=r.DEPTH_COMPONENT24:E===pi?H=r.DEPTH_COMPONENT32F:E===sr&&(H=r.DEPTH_COMPONENT16),H}function b(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ue&&P.minFilter!==ai?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){let E=new WeakRef(P);i.get(P).__ref=E,p.add(E),x.register(P,E,E)}function R(P){let E=i.get(P).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function C(P){I(P.target)}function L(P){N(P.target)}function I(P){P.removeEventListener("dispose",C),R(P),z(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function N(P){P.removeEventListener("dispose",L),R(P),Z(P)}function O(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):I(E))}p.clear(),f.clear()}function z(P){let E=i.get(P);if(E.__webglInit===void 0)return;let H=P.source,it=d.get(H);if(it){let j=it[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(P),Object.keys(it).length===0&&d.delete(H)}i.remove(P)}function k(P){let E=i.get(P);r.deleteTexture(E.__webglTexture);let H=P.source,it=d.get(H);delete it[E.__cacheKey],a.memory.textures--}function Z(P){let E=i.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&I(H),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ht=0;ht<E.__webglFramebuffer[j].length;ht++)r.deleteFramebuffer(E.__webglFramebuffer[j][ht]);else r.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)r.deleteFramebuffer(E.__webglFramebuffer[j]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=P.textures;for(let j=0,ht=it.length;j<ht;j++){let dt=i.get(it[j]);dt.__webglTexture&&(r.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(it[j])}i.remove(P)}let q=0;function Q(){q=0}function at(){return q}function _t(P){q=P}function Ht(){let P=q;return P>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,P}function X(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function rt(P,E){let H=i.get(P);if(P.isVideoTexture&&Oe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let it=P.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(H,P,E);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+E)}function Tt(P,E){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){lt(H,P,E);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+E)}function Ut(P,E){let H=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){lt(H,P,E);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+E)}function Mt(P,E){let H=i.get(P);if(P.version>0&&H.__version!==P.version){Rt(H,P,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+E)}let kt={[Hs]:r.REPEAT,[rn]:r.CLAMP_TO_EDGE,[vo]:r.MIRRORED_REPEAT},Pe={[Ue]:r.NEAREST,[qo]:r.NEAREST_MIPMAP_NEAREST,[rh]:r.NEAREST_MIPMAP_LINEAR,[ai]:r.LINEAR,[uf]:r.LINEAR_MIPMAP_NEAREST,[Tn]:r.LINEAR_MIPMAP_LINEAR},Gt={[mf]:r.NEVER,[ph]:r.ALWAYS,[gf]:r.LESS,[fh]:r.LEQUAL,[xf]:r.EQUAL,[dh]:r.GEQUAL,[yf]:r.GREATER,[vf]:r.NOTEQUAL};function ee(P,E){let H=E.magFilter,it=E.minFilter;if(E.type===pi&&E.format!==on&&E.format!==hn&&t.has("OES_texture_float_linear")===!1&&((H!==Ue||it!==Ue&&it!==qo)&&an("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ue,it=it!==Ue&&it!==ai&&E.mipmaps.length>0?qo:Ue),r.texParameteri(P,r.TEXTURE_WRAP_S,kt[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,kt[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,kt[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Pe[H]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Pe[it]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ue||E.minFilter!==rh&&E.minFilter!==Tn||E.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function fe(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),A(E));let it=E.source,j=d.get(it);j===void 0&&(j={},d.set(it,j));let ht=X(E);if(ht!==P.__cacheKey){j[ht]===void 0&&(j[ht]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[ht].usedTimes++;let dt=j[P.__cacheKey];dt!==void 0&&(j[P.__cacheKey].usedTimes--,dt.usedTimes===0&&k(E)),P.__cacheKey=ht,P.__webglTexture=j[ht].texture}return H}function tt(P,E,H){return Math.floor(Math.floor(P/H)/E)}function ut(P,E,H,it){let ht=P.updateRanges;if(ht.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,H,it,E.data);else{ht.sort((Ct,D)=>Ct.start-D.start);let dt=0;for(let Ct=1;Ct<ht.length;Ct++){let D=ht[dt],$=ht[Ct],nt=D.start+D.count,ot=tt($.start,E.width,4),yt=tt(D.start,E.width,4);$.start<=nt+1&&ot===yt&&tt($.start+$.count-1,E.width,4)===ot?D.count=Math.max(D.count,$.start+$.count-D.start):(++dt,ht[dt]=$)}ht.length=dt+1;let K=e.getParameter(r.UNPACK_ROW_LENGTH),J=e.getParameter(r.UNPACK_SKIP_PIXELS),ft=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,D=ht.length;Ct<D;Ct++){let $=ht[Ct],nt=Math.floor($.start/4),ot=Math.ceil($.count/4),yt=nt%E.width,bt=Math.floor(nt/E.width),qt=ot,st=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(r.TEXTURE_2D,0,yt,bt,qt,st,H,it,E.data)}P.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,K),e.pixelStorei(r.UNPACK_SKIP_PIXELS,J),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft)}}function lt(P,E,H){let it=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=r.TEXTURE_3D);let j=fe(P,E),ht=E.source;e.bindTexture(it,P.__webglTexture,r.TEXTURE0+H);let dt=i.get(ht);if(ht.version!==dt.__version||j===!0){if(e.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=he.getPrimaries(he.workingColorSpace),Qt=E.colorSpace===An?null:he.getPrimaries(E.colorSpace),Nt=E.colorSpace===An||st===Qt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,n.maxTextureSize);J=Vt(E,J);let ft=s.convert(E.format,E.colorSpace),Ct=s.convert(E.type),D=S(E.internalFormat,ft,Ct,E.normalized,E.colorSpace,E.isVideoTexture);ee(it,E);let $,nt=E.mipmaps,ot=E.isVideoTexture!==!0,yt=dt.__version===void 0||j===!0,bt=ht.dataReady,qt=b(E,J);if(E.isDepthTexture)D=y(E.format===hn,E.type),yt&&(ot?e.texStorage2D(r.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(r.TEXTURE_2D,0,D,J.width,J.height,0,ft,Ct,null));else if(E.isDataTexture)if(nt.length>0){ot&&yt&&e.texStorage2D(r.TEXTURE_2D,qt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)$=nt[st],ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,$.width,$.height,ft,Ct,$.data):e.texImage2D(r.TEXTURE_2D,st,D,$.width,$.height,0,ft,Ct,$.data);E.generateMipmaps=!1}else ot?(yt&&e.texStorage2D(r.TEXTURE_2D,qt,D,J.width,J.height),bt&&ut(E,J,ft,Ct)):e.texImage2D(r.TEXTURE_2D,0,D,J.width,J.height,0,ft,Ct,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,qt,D,nt[0].width,nt[0].height,J.depth);for(let st=0,Qt=nt.length;st<Qt;st++)if($=nt[st],E.format!==zi)if(ft!==null)if(ot){if(bt)if(E.layerUpdates.size>0){let Nt=bh($.width,$.height,E.format,E.type);for(let St of E.layerUpdates){let jt=$.data.subarray(St*Nt/$.data.BYTES_PER_ELEMENT,(St+1)*Nt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,St,$.width,$.height,1,ft,jt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,ft,$.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,D,$.width,$.height,J.depth,0,$.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?bt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,$.width,$.height,J.depth,ft,Ct,$.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,D,$.width,$.height,J.depth,0,ft,Ct,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&yt&&e.texStorage2D(r.TEXTURE_2D,qt,D,nt[0].width,nt[0].height);for(let st=0,Qt=nt.length;st<Qt;st++)$=nt[st],E.format!==zi?ft!==null?ot?bt&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,$.width,$.height,ft,$.data):e.compressedTexImage2D(r.TEXTURE_2D,st,D,$.width,$.height,0,$.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,$.width,$.height,ft,Ct,$.data):e.texImage2D(r.TEXTURE_2D,st,D,$.width,$.height,0,ft,Ct,$.data)}else if(E.isDataArrayTexture)if(ot){if(yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,qt,D,J.width,J.height,J.depth),bt)if(E.layerUpdates.size>0){let st=bh(J.width,J.height,E.format,E.type);for(let Qt of E.layerUpdates){let Nt=J.data.subarray(Qt*st/J.data.BYTES_PER_ELEMENT,(Qt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Qt,J.width,J.height,1,ft,Ct,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ft,Ct,J.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,ft,Ct,J.data);else if(E.isData3DTexture)ot?(yt&&e.texStorage3D(r.TEXTURE_3D,qt,D,J.width,J.height,J.depth),bt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ft,Ct,J.data)):e.texImage3D(r.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,ft,Ct,J.data);else if(E.isFramebufferTexture){if(yt)if(ot)e.texStorage2D(r.TEXTURE_2D,qt,D,J.width,J.height);else{let st=J.width,Qt=J.height;for(let Nt=0;Nt<qt;Nt++)e.texImage2D(r.TEXTURE_2D,Nt,D,st,Qt,0,ft,Ct,null),st>>=1,Qt>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let st=r.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),f.add(E),st.onpaint=jt=>{let Ye=jt.changedElements;for(let Wi of f)Ye.includes(Wi.image)&&(Wi.needsUpdate=!0)},st.requestPaint();return}let Qt;try{Qt=st.getElementImageDefaultSize(J)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;st.requestPaint();return}let Nt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Nt===0||St===0)return;(yt||P.__width!==Nt||P.__height!==St)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Nt,St,0,r.RGBA,r.UNSIGNED_BYTE,null),P.__width=Nt,P.__height=St),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,J,{width:Nt,height:St}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(nt.length>0){if(ot&&yt){let st=Zt(nt[0]);e.texStorage2D(r.TEXTURE_2D,qt,D,st.width,st.height)}for(let st=0,Qt=nt.length;st<Qt;st++)$=nt[st],ot?bt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,ft,Ct,$):e.texImage2D(r.TEXTURE_2D,st,D,ft,Ct,$);E.generateMipmaps=!1}else if(ot){if(yt){let st=Zt(J);e.texStorage2D(r.TEXTURE_2D,qt,D,st.width,st.height)}bt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ft,Ct,J)}else e.texImage2D(r.TEXTURE_2D,0,D,ft,Ct,J);M(E)&&E.mipmapsAutoUpdate===!0&&_(it),dt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Rt(P,E,H){if(E.image.length!==6)return;let it=fe(P,E),j=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+H);let ht=i.get(j);if(j.version!==ht.__version||it===!0){e.activeTexture(r.TEXTURE0+H);let dt=he.getPrimaries(he.workingColorSpace),K=E.colorSpace===An?null:he.getPrimaries(E.colorSpace),J=E.colorSpace===An||dt===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!ft&&!Ct?D[St]=v(E.image[St],!0,n.maxCubemapSize):D[St]=Ct?E.image[St].image:E.image[St],D[St]=Vt(E,D[St]);let $=D[0],nt=s.convert(E.format,E.colorSpace),ot=s.convert(E.type),yt=S(E.internalFormat,nt,ot,E.normalized,E.colorSpace),bt=E.isVideoTexture!==!0,qt=ht.__version===void 0||it===!0,st=j.dataReady,Qt=b(E,$);ee(r.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(yt=y(E.format===hn,E.type),qt)if(bt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,$.width,$.height,0,nt,ot,null)}else if(ft){bt&&qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,yt,$.width,$.height);for(let St=0;St<6;St++){Nt=D[St].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Ye=Nt[jt];E.format!==zi?nt!==null?bt?st&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Ye.width,Ye.height,nt,Ye.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Ye.width,Ye.height,0,Ye.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Ye.width,Ye.height,nt,ot,Ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Ye.width,Ye.height,0,nt,ot,Ye.data)}}}else{if(Nt=E.mipmaps,bt&&qt){Nt.length>0&&Qt++;let St=Zt(D[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Qt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,nt,ot,D[St].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,D[St].width,D[St].height,0,nt,ot,D[St].data);for(let jt=0;jt<Nt.length;jt++){let Wi=Nt[jt].image[St].image;bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,Wi.width,Wi.height,nt,ot,Wi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,Wi.width,Wi.height,0,nt,ot,Wi.data)}}else{bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,ot,D[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,nt,ot,D[St]);for(let jt=0;jt<Nt.length;jt++){let Ye=Nt[jt];bt?st&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,nt,ot,Ye.image[St]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,nt,ot,Ye.image[St])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ht.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function gt(P,E,H,it,j,ht){let dt=s.convert(H.format,H.colorSpace),K=s.convert(H.type),J=S(H.internalFormat,dt,K,H.normalized,H.colorSpace),ft=i.get(E),Ct=i.get(H);if(Ct.__renderTarget=E,!ft.__hasExternalTextures){let D=Math.max(1,E.width>>ht),$=Math.max(1,E.height>>ht);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,ht,J,D,$,E.depth,0,dt,K,null):e.texImage2D(j,ht,J,D,$,0,dt,K,null)}e.bindFramebuffer(r.FRAMEBUFFER,P),ct(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,it,j,Ct.__webglTexture,0,Te(E)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,it,j,Ct.__webglTexture,ht),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Jt(P,E,H){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){let it=E.depthTexture,j=it&&it.isDepthTexture?it.type:null,ht=y(E.stencilBuffer,j),dt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te(E),ht,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te(E),ht,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ht,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,dt,r.RENDERBUFFER,P)}else{let it=E.textures;for(let j=0;j<it.length;j++){let ht=it[j],dt=s.convert(ht.format,ht.colorSpace),K=s.convert(ht.type),J=S(ht.internalFormat,dt,K,ht.normalized,ht.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te(E),J,E.width,E.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te(E),J,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,J,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ft(P,E,H){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let ht=it?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ht.width!==E.width||ht.height!==E.height)&&(ht.width=E.width,ht.height=E.height,E.depthTexture.needsUpdate=!0),it?Mt(E.depthTexture,0):rt(E.depthTexture,0);let dt=j.__webglTexture,K=Te(E),J=it?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,ft=E.depthTexture.format===hn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===on)ct(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,J,dt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ft,J,dt,0);else if(E.depthTexture.format===hn)ct(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,J,dt,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,ft,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(P){let E=i.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=it}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let it=0;it<6;it++)Ft(E.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?Ft(E.__webglFramebuffer[0],P,0):Ft(E.__webglFramebuffer,P,0);else if(H){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=r.createRenderbuffer(),Jt(E.__webglDepthbuffer[it],P,!1);else{let j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[it];r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,ht)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Jt(E.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ht),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,ht)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function le(P,E,H){let it=i.get(P);E!==void 0&&gt(it.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&ie(P)}function me(P){let E=P.texture,H=i.get(P),it=i.get(E);P.addEventListener("dispose",L),A(P);let j=P.textures,ht=P.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(it.__webglTexture===void 0&&(it.__webglTexture=r.createTexture()),it.__version=E.version,a.memory.textures++),ht){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[K][J]=r.createFramebuffer()}else H.__webglFramebuffer[K]=r.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)H.__webglFramebuffer[K]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(dt)for(let K=0,J=j.length;K<J;K++){let ft=i.get(j[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture(),a.memory.textures++)}if(P.samples>0&&ct(P)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];H.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let ft=s.convert(J.format,J.colorSpace),Ct=s.convert(J.type),D=S(J.internalFormat,ft,Ct,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),$=Te(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,$,D,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,H.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Jt(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ht){e.bindTexture(r.TEXTURE_CUBE_MAP,it.__webglTexture),ee(r.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)gt(H.__webglFramebuffer[K][J],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else gt(H.__webglFramebuffer[K],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);M(E)?_(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,J=j.length;K<J;K++){let ft=j[K],Ct=i.get(ft),D=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(D,Ct.__webglTexture),ee(D,ft),gt(H.__webglFramebuffer,P,ft,r.COLOR_ATTACHMENT0+K,D,0),M(ft)&&_(D)}e.unbindTexture()}else{let K=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),ee(K,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)gt(H.__webglFramebuffer[J],P,E,r.COLOR_ATTACHMENT0,K,J);else gt(H.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,K,0);M(E)?_(K):E.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ie(P)}function B(P){let E=P.textures;for(let H=0,it=E.length;H<it;H++){let j=E[H];if(M(j)&&j.mipmapsAutoUpdate===!0){let ht=w(P),dt=i.get(j).__webglTexture;e.bindTexture(ht,dt),_(ht),e.unbindTexture()}}}let qe=[];function ne(P){if(P.samples>0){if(ct(P)===!1){let E=P.textures,H=P.width,it=P.height,j=r.COLOR_BUFFER_BIT,ht=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,dt=i.get(P),K=E.length>1;if(K)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let Ct=i.get(E[ft]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ct,0)}r.blitFramebuffer(0,0,H,it,0,0,H,it,j,r.NEAREST),l===!0&&(qe.length=0,qe.push(r.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qe.push(ht),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.RENDERBUFFER,dt.__webglColorRenderbuffer[ft]);let Ct=i.get(E[ft]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ft,r.TEXTURE_2D,Ct,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Te(P){return Math.min(n.maxSamples,P.samples)}function ct(P){let E=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Oe(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Vt(P,E){let H=P.colorSpace,it=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ir&&H!==An&&(he.getTransfer(H)===ve?(it!==zi||j!==Si)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",H)),E}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=Q,this.getTextureUnits=at,this.setTextureUnits=_t,this.setTexture2D=rt,this.setTexture2DArray=Tt,this.setTexture3D=Ut,this.setTextureCube=Mt,this.rebindTextures=le,this.setupRenderTarget=me,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ct,this.dispose=O}function z1(r,t){function e(i,n=An){let s,a=he.getTransfer(n);if(i===Si)return r.UNSIGNED_BYTE;if(i===Zo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===$o)return r.UNSIGNED_SHORT_5_5_5_1;if(i===lh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===ch)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===ah)return r.BYTE;if(i===oh)return r.SHORT;if(i===sr)return r.UNSIGNED_SHORT;if(i===Yo)return r.INT;if(i===Qi)return r.UNSIGNED_INT;if(i===pi)return r.FLOAT;if(i===$e)return r.HALF_FLOAT;if(i===hh)return r.ALPHA;if(i===uh)return r.RGB;if(i===zi)return r.RGBA;if(i===on)return r.DEPTH_COMPONENT;if(i===hn)return r.DEPTH_STENCIL;if(i===Ko)return r.RED;if(i===Jo)return r.RED_INTEGER;if(i===Xn)return r.RG;if(i===Qo)return r.RG_INTEGER;if(i===jo)return r.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===ve)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===il||i===nl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===al||i===ol||i===ll||i===xa||i===cl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===rl)return a===ve?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===al)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return s.COMPRESSED_R11_EAC;if(i===ll)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return s.COMPRESSED_RG11_EAC;if(i===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===vl||i===_l||i===Ml||i===bl||i===Sl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ul)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===ve?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wl||i===El||i===Tl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===wl)return a===ve?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===El)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===Rl||i===ya||i===Cl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var H1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:H1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends ln{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Lh,g={},v=e.getContextAttributes(),M=null,_=null,w=[],S=[],y=new et,b=null,A=null,R=new si;R.viewport=new ue;let C=new si;C.viewport=new ue;let L=[R,C],I=new Vo,N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let rt=w[X];return rt===void 0&&(rt=new Xs,w[X]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(X){let rt=w[X];return rt===void 0&&(rt=new Xs,w[X]=rt),rt.getGripSpace()},this.getHand=function(X){let rt=w[X];return rt===void 0&&(rt=new Xs,w[X]=rt),rt.getHandSpace()};function z(X){let rt=S.indexOf(X.inputSource);if(rt===-1)return;let Tt=w[rt];Tt!==void 0&&(Tt.update(X.inputSource,X.frame,c||a),Tt.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",Z);for(let X=0;X<w.length;X++){let rt=S[X];rt!==null&&(S[X]=null,w[X].disconnect(rt))}N=null,O=null,m.reset();for(let X in g)delete g[X];if(t.setRenderTarget(M),d=null,u=null,f=null,n=null,_=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,Ut=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=v.stencil?hn:on,Ut=v.stencil?us:Qi);let kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(kt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new He(u.textureWidth,u.textureHeight,{format:zi,type:Si,depthTexture:new bn(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(n,e,Tt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new He(d.framebufferWidth,d.framebufferHeight,{format:zi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ht.setContext(n),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let rt=0;rt<X.removed.length;rt++){let Tt=X.removed[rt],Ut=S.indexOf(Tt);Ut>=0&&(S[Ut]=null,w[Ut].disconnect(Tt))}for(let rt=0;rt<X.added.length;rt++){let Tt=X.added[rt],Ut=S.indexOf(Tt);if(Ut===-1){for(let kt=0;kt<w.length;kt++)if(kt>=S.length){S.push(Tt),Ut=kt;break}else if(S[kt]===null){S[kt]=Tt,Ut=kt;break}if(Ut===-1)break}let Mt=w[Ut];Mt&&Mt.connect(Tt)}}function q(X,rt){rt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(rt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let rt=X.near,Tt=X.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),I.near=C.near=R.near=rt,I.far=C.far=R.far=Tt,(N!==I.near||O!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,O=I.far),I.layers.mask=X.layers.mask|6,R.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;let Ut=X.parent,Mt=I.cameras;q(I,Ut);for(let kt=0;kt<Mt.length;kt++)q(Mt[kt],Ut);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,I,Ut)};function Q(X,rt,Tt){Tt===null?X.matrix.copy(rt.matrixWorld):(X.matrix.copy(Tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(rt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(rt.projectionMatrix),X.projectionMatrixInverse.copy(rt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Nr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(X){return g[X]};let at=null;function _t(X,rt){if(h=rt.getViewerPose(c||a),p=rt,h!==null){let Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Ut=!1;Tt.length!==I.cameras.length&&(I.cameras.length=0,Ut=!0);for(let Gt=0;Gt<Tt.length;Gt++){let ee=Tt[Gt],fe=null;if(d!==null)fe=d.getViewport(ee);else{let ut=f.getViewSubImage(u,ee);fe=ut.viewport,Gt===0&&(t.setRenderTargetTextures(_,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(_))}let tt=L[Gt];tt===void 0&&(tt=new si,tt.layers.enable(Gt),tt.viewport=new ue,L[Gt]=tt),tt.matrix.fromArray(ee.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ee.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ut===!0&&I.cameras.push(tt)}let Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Gt=f.getDepthInformation(Tt[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,n.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Gt=0;Gt<Tt.length;Gt++){let ee=Tt[Gt].camera;if(ee){let fe=g[ee];fe||(fe=new Wr,g[ee]=fe);let tt=f.getCameraImage(ee);fe.sourceTexture=tt}}}}for(let Tt=0;Tt<w.length;Tt++){let Ut=S[Tt],Mt=w[Tt];Ut!==null&&Mt!==void 0&&Mt.update(Ut,rt,c||a)}at&&at(X,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Ht=new jf;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}},V1=new Bt,cd=new $t;cd.set(-1,0,0,0,1,0,0,0,1);function W1(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,vh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(cd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function X1(r,t,e,i){let n={},s={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,M){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(v,w);let S=t.render.frame;s[v.id]!==S&&(c(v),s[v.id]=S)}function l(v){let M=r.createBuffer(),_=v.__size,w=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,_,w),r.bindBuffer(r.UNIFORM_BUFFER,null),M}function c(v){let M=n[v.id],_=v.uniforms,w=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,M);for(let S=0,y=_.length;S<y;S++){let b=_[S];if(Array.isArray(b))for(let A=0,R=b.length;A<R;A++)h(b[A],S,A,w);else h(b,S,0,w)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,M,_,w){if(u(v,M,_,w)===!0){let S=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let A=0;A<y.length;A++){let R=y[A],C=x(R,!0);f(R,v.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,S,v.__data)}}function f(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function u(v,M,_,w){let S=v.value,y=M+"_"+_;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let b=w[y],A=!1;for(let R=0;R<S.length;R++)d(S[R],b,R)===!0&&(A=!0);return A}return d(S,w,y)}function d(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,w=16;for(let y=0,b=M.length;y<b;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,C=A.length;R<C;R++){let L=A[R],I=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(M[y])||Array.isArray(L.value),O=_;for(let k=0,Z=I.length;k<Z;k++){let q=I[k],Q=x(q,N),at=_%w,_t=at%Q.boundary,Ht=at+_t;_+=_t,Ht!==0&&w-Ht<Q.storage&&(_+=w-Ht),k===0&&(O=_),_+=Q.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((_-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let S=_%w;return S>0&&(_+=w-S),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),r.deleteBuffer(n[M.id]),delete n[M.id],delete s[M.id]}function g(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:g}}var q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function Y1(){return un===null&&(un=new Ji(q1,16,16,Xn,$e),un.name="DFG_LUT",un.minFilter=ai,un.magFilter=ai,un.wrapS=rn,un.wrapT=rn,un.generateMipmaps=!1,un.needsUpdate=!0),un}var Fl=class{constructor(t={}){let{canvas:e=Mf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Si}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([jo,Qo,Jo]),g=new Set([Si,Qi,sr,us,Zo,$o]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,y=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,L=null,I=null,N=null,O=null;this._outputColorSpace=yi;let z=0,k=0,Z=null,q=-1,Q=null,at=new ue,_t=new ue,Ht=null,X=new xt(0),rt=0,Tt=e.width,Ut=e.height,Mt=1,kt=null,Pe=null,Gt=new ue(0,0,Tt,Ut),ee=new ue(0,0,Tt,Ut),fe=!1,tt=new On,ut=new wo,lt=!1,Rt=!1,gt=new Bt,Jt=new U,Ft=new ue,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function me(){return Z===null?Mt:1}let B=i;function qe(T,F){return e.getContext(T,F)}let ne,Te,ct,Oe,Vt,Zt,P,E,H,it,j,ht,dt,K,J,ft,Ct,D,$,nt,ot,yt,bt;try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){let F="webgl2";if(B=qe(F,T),B===null)throw qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Wt("WebGLRenderer: "+T.message),T}function qt(){ne=new sx(B),ne.init(),ot=new z1(B,ne),Te=new Yg(B,ne,t,ot),ct=new O1(B,ne),Te.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),I=B.createFramebuffer(),N=B.createFramebuffer(),O=B.createFramebuffer(),Oe=new ox(B),Vt=new w1,Zt=new k1(B,ne,ct,Vt,Te,ot,Oe),P=new nx(R),E=new am(B),yt=new Xg(B,E),H=new rx(B,E,Oe,yt),it=new cx(B,H,E,yt,Oe),D=new lx(B,Te,Zt),J=new Zg(Vt),j=new S1(R,P,ne,Te,yt,J),ht=new W1(R,Vt),dt=new T1,K=new L1(ne),Ct=new Wg(R,P,ct,it,p,l),ft=new B1(R,it,Te),bt=new X1(B,Oe,Te,ct),$=new qg(B,ne,Oe),nt=new ax(B,ne,Oe),Oe.programs=j.programs,R.capabilities=Te,R.extensions=ne,R.properties=Vt,R.renderLists=dt,R.shadowMap=ft,R.state=ct,R.info=Oe}x!==Si&&(A=new ux(x,e.width,e.height,o,n,s));let st=new Dh(R,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(Tt,Ut,!1))},this.getSize=function(T){return T.set(Tt,Ut)},this.setSize=function(T,F,Y=!0){if(st.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=T,Ut=F,e.width=Math.floor(T*Mt),e.height=Math.floor(F*Mt),Y===!0&&(e.style.width=T+"px",e.style.height=F+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Tt*Mt,Ut*Mt).floor()},this.setDrawingBufferSize=function(T,F,Y){Tt=T,Ut=F,Mt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(F*Y),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===Si){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(at)},this.getViewport=function(T){return T.copy(Gt)},this.setViewport=function(T,F,Y,G){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,F,Y,G),ct.viewport(at.copy(Gt).multiplyScalar(me()).round())},this.getScissor=function(T){return T.copy(ee)},this.setScissor=function(T,F,Y,G){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,F,Y,G),ct.scissor(_t.copy(ee).multiplyScalar(me()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){ct.setScissorTest(fe=T)},this.setOpaqueSort=function(T){kt=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let G=0;if(T){let V=!1;if(Z!==null){let pt=Z.texture.format;V=m.has(pt)}if(V){let pt=Z.texture.type,Pt=g.has(pt),mt=Ct.getClearColor(),Et=Ct.getClearAlpha(),Ot=mt.r,Yt=mt.g,ce=mt.b;Pt?(v[0]=Ot,v[1]=Yt,v[2]=ce,v[3]=Et,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=Ot,M[1]=Yt,M[2]=ce,M[3]=Et,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),A!==null&&A.dispose(),Ct.dispose(),dt.dispose(),K.dispose(),Zt.dispose(),Vt.dispose(),P.dispose(),it.dispose(),H.dispose(),yt.dispose(),bt.dispose(),j.dispose(),st.dispose(),st.removeEventListener("sessionstart",Yh),st.removeEventListener("sessionend",Zh),$n.stop()};function Qt(T){T.preventDefault(),gh("WebGLRenderer: Context Lost."),C=!0}function Nt(){gh("WebGLRenderer: Context Restored."),C=!1;let T=Oe.autoReset,F=ft.enabled,Y=ft.autoUpdate,G=ft.needsUpdate,V=ft.type;qt(),Oe.autoReset=T,ft.enabled=F,ft.autoUpdate=Y,ft.needsUpdate=G,ft.type=V}function St(T){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function jt(T){let F=T.target;F.removeEventListener("dispose",jt),Ye(F)}function Ye(T){Wi(T),Vt.remove(T)}function Wi(T){let F=Vt.get(T).programs;F!==void 0&&(F.forEach(function(Y){j.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,G,V,pt){F===null&&(F=ie);let Pt=V.isMesh&&V.matrixWorld.determinantAffine()<0,mt=Fd(T,F,Y,G,V);ct.setMaterial(G,Pt);let Et=Y.index,Ot=1;if(G.wireframe===!0){if(Et=H.getWireframeAttribute(Y),Et===void 0)return;Ot=2}let Yt=Y.drawRange,ce=Y.attributes.position,Dt=Yt.start*Ot,se=(Yt.start+Yt.count)*Ot;pt!==null&&(Dt=Math.max(Dt,pt.start*Ot),se=Math.min(se,(pt.start+pt.count)*Ot)),Et!==null?(Dt=Math.max(Dt,0),se=Math.min(se,Et.count)):ce!=null&&(Dt=Math.max(Dt,0),se=Math.min(se,ce.count));let ke=se-Dt;if(ke<0||ke===1/0)return;yt.setup(V,G,mt,Y,Et);let Re,Ae=$;if(Et!==null&&(Re=E.get(Et),Ae=nt,Ae.setIndex(Re)),V.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*me()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(V.isLine){let hi=G.linewidth;hi===void 0&&(hi=1),ct.setLineWidth(hi*me()),V.isLineSegments?Ae.setMode(B.LINES):V.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else V.isPoints?Ae.setMode(B.POINTS):V.isSprite&&Ae.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let hi=V._multiDrawStarts,It=V._multiDrawCounts,xi=V._multiDrawCount,ye=Et?E.get(Et).bytesPerElement:1,Kn=Vt.get(G).currentProgram.getUniforms();for(let ui=0;ui<xi;ui++)Kn.setValue(B,"_gl_DrawID",ui),Ae.render(hi[ui]/ye,It[ui])}else if(V.isInstancedMesh)Ae.renderInstances(Dt,ke,V.count);else if(Y.isInstancedBufferGeometry){let hi=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,It=Math.min(Y.instanceCount,hi);Ae.renderInstances(Dt,ke,It)}else Ae.render(Dt,ke)};function qh(T,F,Y,G){L!==null&&T.isNodeMaterial&&L.setObject(G,T),lt===!0&&J.setState(T,Y,!1),T.transparent===!0&&T.side===Oi&&T.forceSinglePass===!1?(T.side=Mi,T.needsUpdate=!0,yr(T,F,G),T.side=Vn,T.needsUpdate=!0,yr(T,F,G),T.side=Oi):yr(T,F,G)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),L!==null&&L.renderStart(T,F,Y),S=K.get(Y),S.init(F),b.push(S),Y.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),Rt=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Rt),lt===!0&&J.setGlobalState(this.clippingPlanes,F),L!==null&&ft.render(S.state.shadowsArray,Y,F);let G=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Pt=0;Pt<pt.length;Pt++){let mt=pt[Pt];qh(mt,Y,F,V),G.add(mt)}else qh(pt,Y,F,V),G.add(pt)}),S=b.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(T,F,Y=null){let G=this.compile(T,F,Y);return new Promise(V=>{function pt(){if(G.forEach(function(Pt){let Et=Vt.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Pt)}),G.size===0){V(T);return}setTimeout(pt,10)}ne.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let ic=null;function Nd(T){ic&&ic(T)}function Yh(){$n.stop()}function Zh(){$n.start()}let $n=new jf;$n.setAnimationLoop(Nd),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){ic=T,st.setAnimationLoop(T),T===null?$n.stop():$n.start()},st.addEventListener("sessionstart",Yh),st.addEventListener("sessionend",Zh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(T,F);let Y=st.enabled===!0&&st.isPresenting===!0,G=A!==null&&(Z===null||Y)&&A.begin(R,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,Z),S=K.get(T,b.length),S.init(F),S.state.textureUnits=Zt.getTextureUnits(),b.push(S),gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ut.setFromArrayCamera(F):tt.setFromProjectionMatrix(gt,Fi,F.reversedDepth),Rt=this.localClippingEnabled,lt=J.init(this.clippingPlanes,Rt),w=dt.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();Pt!==null&&nc(Pt,F,-1/0,R.sortObjects)}nc(T,F,0,R.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(kt,Pe),le=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,le&&Ct.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&J.beginShadows();let V=S.state.shadowsArray;if(ft.render(V,T,F),lt===!0&&J.endShadows(),(G&&A.hasRenderPass())===!1){let Pt=w.opaque,mt=w.transmissive;if(S.setupLights(),F.isArrayCamera){let Et=F.cameras;if(mt.length>0)for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++){let ce=Et[Ot];Kh(Pt,mt,T,ce)}le&&Ct.render(T);for(let Ot=0,Yt=Et.length;Ot<Yt;Ot++){let ce=Et[Ot];$h(w,T,ce,ce.viewport)}}else mt.length>0&&Kh(Pt,mt,T,F),le&&Ct.render(T),$h(w,T,F)}Z!==null&&k===0&&(Zt.updateMultisampleRenderTarget(Z),Zt.updateRenderTargetMipmap(Z)),G&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),yt.resetDefaultState(),q=-1,Q=null,b.pop(),b.length>0?(S=b[b.length-1],Zt.setTextureUnits(S.state.textureUnits),lt===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,L!==null&&L.renderEnd()};function nc(T,F,Y,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Pt=F.isArrayCamera?ut:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){G&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(gt);let mt=it.update(T),Et=T.material;Et.visible&&w.push(T,mt,Et,Y,Ft.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Pt=F.isArrayCamera?ut:tt;if(!T.frustumCulled||T.intersectsFrustum(Pt)){let mt=it.update(T),Et=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ft.copy(mt.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(gt)),Array.isArray(Et)){let Ot=mt.groups;for(let Yt=0,ce=Ot.length;Yt<ce;Yt++){let Dt=Ot[Yt],se=Et[Dt.materialIndex];se&&se.visible&&w.push(T,mt,se,Y,Ft.z,Dt,F)}}else Et.visible&&w.push(T,mt,Et,Y,Ft.z,null,F)}}}let pt=T.children;for(let Pt=0,mt=pt.length;Pt<mt;Pt++)nc(pt[Pt],F,Y,G)}function $h(T,F,Y,G){let{opaque:V,transmissive:pt,transparent:Pt}=T;S.setupLightsView(Y),lt===!0&&J.setGlobalState(R.clippingPlanes,Y),G&&ct.viewport(at.copy(G)),V.length>0&&La(V,F,Y),pt.length>0&&La(pt,F,Y),Pt.length>0&&La(Pt,F,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Kh(T,F,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Dt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new He(1,1,{generateMipmaps:!0,type:Dt?$e:Si,minFilter:Tn,samples:Math.max(4,Te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let pt=S.state.transmissionRenderTarget[G.id],Pt=G.viewport||at;pt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),Et=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(X),rt=R.getClearAlpha(),rt<1&&R.setClearColor(16777215,.5),R.clear(),le&&Ct.render(Y);let Yt=R.toneMapping;R.toneMapping=ki;let ce=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),lt===!0&&J.setGlobalState(R.clippingPlanes,G),La(T,Y,G),Zt.updateMultisampleRenderTarget(pt),Zt.updateRenderTargetMipmap(pt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let se=0,ke=F.length;se<ke;se++){let Re=F[se],{object:Ae,geometry:hi,material:It,group:xi}=Re;if(It.side===Oi&&Ae.layers.test(G.layers)){let ye=It.side;It.side=Mi,It.needsUpdate=!0,Jh(Ae,Y,G,hi,It,xi),It.side=ye,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(pt),Zt.updateRenderTargetMipmap(pt))}R.setRenderTarget(mt,Et,Ot),R.setClearColor(X,rt),ce!==void 0&&(G.viewport=ce),R.toneMapping=Yt}function La(T,F,Y){let G=F.isScene===!0?F.overrideMaterial:null;for(let V=0,pt=T.length;V<pt;V++){let Pt=T[V],{object:mt,geometry:Et,group:Ot}=Pt,Yt=Pt.material;Yt.allowOverride===!0&&G!==null&&(Yt=G),mt.layers.test(Y.layers)&&Jh(mt,F,Y,Et,Yt,Ot)}}function Jh(T,F,Y,G,V,pt){L!==null&&V.isNodeMaterial&&L.setObject(T,V),T.onBeforeRender(R,F,Y,G,V,pt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(R,F,Y,G,T,pt),V.transparent===!0&&V.side===Oi&&V.forceSinglePass===!1?(V.side=Mi,V.needsUpdate=!0,R.renderBufferDirect(Y,F,G,V,T,pt),V.side=Vn,V.needsUpdate=!0,R.renderBufferDirect(Y,F,G,V,T,pt),V.side=Oi):R.renderBufferDirect(Y,F,G,V,T,pt),T.onAfterRender(R,F,Y,G,V,pt)}function Qh(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function yr(T,F,Y){F.isScene!==!0&&(F=ie);let G=Vt.get(T),V=S.state.lights,pt=S.state.shadowsArray,Pt=V.state.version,mt=j.getParameters(T,V.state,pt,F,Y,S.state.lightProbeGridArray),Et=j.getProgramCacheKey(mt),Ot=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=P.get(T.envMap||G.environment,Yt),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",jt),Ot=new Map,G.programs=Ot,G.programVariants=new Map);let ce=Ot.get(Et);if(ce!==void 0){if(G.currentProgram===ce&&G.lightsStateVersion===Pt)return tu(T,mt),ce}else mt.uniforms=j.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Y,mt),T.onBeforeCompile(mt,R),ce=j.acquireProgram(mt,Et),Ot.set(Et,ce),G.uniforms=mt.uniforms;let Dt=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=J.uniform),tu(T,mt),G.needsLights=Od(T),G.lightsStateVersion=Pt,G.needsLights&&(Dt.ambientLightColor.value=V.state.ambient,Dt.sunLights.value=V.state.sun,Dt.sunLightShadows.value=V.state.sunShadow,Dt.directionalLights.value=V.state.directional,Dt.directionalLightShadows.value=V.state.directionalShadow,Dt.spotLights.value=V.state.spot,Dt.spotLightShadows.value=V.state.spotShadow,Dt.rectAreaLights.value=V.state.rectArea,Dt.ltc_1.value=V.state.rectAreaLTC1,Dt.ltc_2.value=V.state.rectAreaLTC2,Dt.pointLights.value=V.state.point,Dt.pointLightShadows.value=V.state.pointShadow,Dt.hemisphereLights.value=V.state.hemi,Dt.sunShadowMatrix.value=V.state.sunShadowMatrix,Dt.sunShadowCascade.value=V.state.sunShadowCascade,Dt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Dt.spotLightMatrix.value=V.state.spotLightMatrix,Dt.spotLightMap.value=V.state.spotLightMap,Dt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Qh(S.state.lightProbeGridArray),G.currentProgram=ce,G.uniformsList=null,ce}function Ud(T,F,Y,G,V){let pt=Vt.get(T),Pt=pt.currentProgram.id+","+G+","+V,mt=pt.programVariants.get(Pt);return mt===void 0?(mt=yr(T,F,Y),pt.programVariants.set(Pt,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=V),mt}function jh(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=rr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function tu(T,F){let Y=Vt.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Fd(T,F,Y,G,V){F.isScene!==!0&&(F=ie),Zt.resetTextureUnits();let pt=F.fog,Pt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,mt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:he.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ot=P.get(G.envMap||Pt,Et),Yt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ce=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Dt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,ke=!!Y.morphAttributes.color,Re=ki;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=R.toneMapping);let Ae=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,hi=Ae!==void 0?Ae.length:0,It=Vt.get(G),xi=S.state.lights;if(lt===!0&&(Rt===!0||T!==Q)){let Ie=T===Q&&G.id===q;J.setState(G,T,Ie)}let ye=!1,Kn=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==xi.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Ot||G.fog===!0&&It.fog!==pt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Yt||It.vertexTangents!==ce||It.morphTargets!==Dt||It.morphNormals!==se||It.morphColors!==ke||It.morphTargetsCount!==hi||It.numLightProbeGrids!==Qh(S.state.lightProbeGridArray)?ye=!0:(It.outputColorSpace!==mt||It.toneMapping!==Re)&&(Kn=!0):(ye=!0,It.__version=G.version);let ui=It.currentProgram;(ye===!0||Kn===!0)&&(ui=Kn===!0?Ud(G,F,V,mt,Re):yr(G,F,V),L&&G.isNodeMaterial&&L.onUpdateProgram(G,ui,It));let Da=!1,Ln=!1,Jn=!1,pe=ui.getUniforms(),ni=It.uniforms;if(ct.useProgram(ui.program)&&(Da=!0,Ln=!0,Jn=!0),G.id!==q&&(q=G.id,Ln=!0),Da||Q!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),pe.setValue(B,"projectionMatrix",T.projectionMatrix),pe.setValue(B,"viewMatrix",T.matrixWorldInverse);let Qe=pe.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,Jt.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&pe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&pe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ln=!0,Jn=!0)}if(It.needsLights&&(xi.state.sunShadowMap.length>0&&pe.setValue(B,"sunShadowMap",xi.state.sunShadowMap,Zt),xi.state.directionalShadowMap.length>0&&pe.setValue(B,"directionalShadowMap",xi.state.directionalShadowMap,Zt),xi.state.spotShadowMap.length>0&&pe.setValue(B,"spotShadowMap",xi.state.spotShadowMap,Zt),xi.state.pointShadowMap.length>0&&pe.setValue(B,"pointShadowMap",xi.state.pointShadowMap,Zt)),V.isSkinnedMesh){pe.setOptional(B,V,"bindMatrix"),pe.setOptional(B,V,"bindMatrixInverse");let Ie=V.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),pe.setValue(B,"boneTexture",Ie.boneTexture,Zt))}V.isBatchedMesh&&(pe.setOptional(B,V,"batchingTexture"),pe.setValue(B,"batchingTexture",V._matricesTexture,Zt),pe.setOptional(B,V,"batchingIdTexture"),pe.setValue(B,"batchingIdTexture",V._indirectTexture,Zt),pe.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(B,"batchingColorTexture",V._colorsTexture,Zt));let Xi=Y.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&D.update(V,Y,ui),(Ln||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,pe.setValue(B,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(ni.envMapIntensity.value=F.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=Y1()),Ln){if(pe.setValue(B,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Bd(ni,Jn),pt&&G.fog===!0&&ht.refreshFogUniforms(ni,pt),ht.refreshMaterialUniforms(ni,G,Mt,Ut,S.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){let Ie=_,Qe=0;for(let en of S.state.lightProbeGridArray)en.texture!==null&&(Ie.textures[Qe]=en.texture,Ie.min[Qe]=en.boundingBox.min,Ie.max[Qe]=en.boundingBox.max,Ie.resolution[Qe]=en.resolution,Ie.intensity[Qe]=en.intensity,Qe++);for(let en in Ie)Ie[en].length=Qe;ni.probesSH.value=Ie.textures,ni.probesMin.value=Ie.min,ni.probesMax.value=Ie.max,ni.probesResolution.value=Ie.resolution,ni.probesIntensity.value=Ie.intensity}rr.upload(B,jh(It),ni,Zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(rr.upload(B,jh(It),ni,Zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&pe.setValue(B,"center",V.center),pe.setValue(B,"modelViewMatrix",V.modelViewMatrix),pe.setValue(B,"normalMatrix",V.normalMatrix),pe.setValue(B,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Ie=G.uniformsGroups;for(let Qe=0,en=Ie.length;Qe<en;Qe++){let iu=Ie[Qe];bt.update(iu,ui),bt.bind(iu,ui)}}return ui}function Bd(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Od(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,F,Y){let G=Vt.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=F,Vt.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=Vt.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){Z=T,z=F,k=Y;let G=null,V=!1,pt=!1;if(T){let mt=Vt.get(T);if(mt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),at.copy(T.viewport),_t.copy(T.scissor),Ht=T.scissorTest,ct.viewport(at),ct.scissor(_t),ct.setScissorTest(Ht),q=-1;return}else if(mt.__webglFramebuffer===void 0)Zt.setupRenderTarget(T);else if(mt.__hasExternalTextures)Zt.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(mt.__boundDepthTexture!==Yt){if(Yt!==null&&Vt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(T)}}let Et=T.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(pt=!0);let Ot=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?G=Ot[F][Y]:G=Ot[F],V=!0):T.samples>0&&Zt.useMultisampledRTT(T)===!1?G=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?G=Ot[Y]:G=Ot,at.copy(T.viewport),_t.copy(T.scissor),Ht=T.scissorTest}else at.copy(Gt).multiplyScalar(Mt).round(),_t.copy(ee).multiplyScalar(Mt).round(),Ht=fe;if(Y!==0&&(G=I),ct.bindFramebuffer(B.FRAMEBUFFER,G)&&ct.drawBuffers(T,G),ct.viewport(at),ct.scissor(_t),ct.setScissorTest(Ht),V){let mt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,Y)}else if(pt){let mt=F;for(let Et=0;Et<T.textures.length;Et++){let Ot=Vt.get(T.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Ot.__webglTexture,Y,mt)}}else if(T!==null&&Y!==0){let mt=Vt.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,Y)}q=-1};function eu(T){let F=Vt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Te.textureFormatReadable(T.format),F.__typeReadable=Te.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,G,V,pt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ot=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let Yt=T.textures[mt],ce=Yt.format,Dt=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let se=eu(Yt);if(se.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&Y>=0&&Y<=T.height-V&&B.readPixels(F,Y,G,V,ot.convert(ce),ot.convert(Dt),pt)}finally{ct.bindFramebuffer(B.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,G,V,pt,Pt,mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(F>=0&&F<=T.width-G&&Y>=0&&Y<=T.height-V){let Ot=ct.getBoundFramebuffer(B.READ_FRAMEBUFFER);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let Yt=T.textures[mt],ce=Yt.format,Dt=Yt.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let se=eu(Yt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),B.readPixels(F,Y,G,V,ot.convert(ce),ot.convert(Dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);let Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Sf(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ke),B.deleteSync(Re),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let G=Math.pow(2,-Y),V=Math.floor(T.image.width*G),pt=Math.floor(T.image.height*G),Pt=F!==null?F.x:0,mt=F!==null?F.y:0;Zt.setTexture2D(T,0),ct.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Pt,mt,V,pt),ct.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,G=null,V=0,pt=0){let Pt,mt,Et,Ot,Yt,ce,Dt,se,ke,Re=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(Y!==null)Pt=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Yt=Y.min.y,ce=Y.isBox3?Y.min.z:0;else{let pe=Math.pow(2,-V);Pt=Math.floor(T.width*pe),mt=Math.floor(T.height*pe),T.isDataArrayTexture?Et=Re.depth:T.isData3DTexture?Et=Math.floor(Re.depth*pe):Et=1,Ot=0,Yt=0,ce=0}G!==null?(Dt=G.x,se=G.y,ke=G.z):(Dt=0,se=0,ke=0);let Ae=ot.convert(F.format),hi=ot.convert(F.type),It;F.isData3DTexture?(Zt.setTexture3D(F,0),It=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Zt.setTexture2DArray(F,0),It=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(F,0),It=B.TEXTURE_2D),ct.activeTexture(B.TEXTURE0),ct.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let xi=ct.getParameter(B.UNPACK_ROW_LENGTH),ye=ct.getParameter(B.UNPACK_IMAGE_HEIGHT),Kn=ct.getParameter(B.UNPACK_SKIP_PIXELS),ui=ct.getParameter(B.UNPACK_SKIP_ROWS),Da=ct.getParameter(B.UNPACK_SKIP_IMAGES);ct.pixelStorei(B.UNPACK_ROW_LENGTH,Re.width),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Re.height),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Ot),ct.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,ce);let Ln=T.isDataArrayTexture||T.isData3DTexture,Jn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let pe=Vt.get(T),ni=Vt.get(F),Xi=Vt.get(pe.__renderTarget),Ie=Vt.get(ni.__renderTarget);ct.bindFramebuffer(B.READ_FRAMEBUFFER,Xi.__webglFramebuffer),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<Et;Qe++)Ln&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,V,ce+Qe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vt.get(F).__webglTexture,pt,ke+Qe)),B.blitFramebuffer(Ot,Yt,Ot+Pt,Yt+mt,Dt,se,Dt+Pt,se+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Vt.has(T)){let pe=Vt.get(T),ni=Vt.get(F);ct.bindFramebuffer(B.READ_FRAMEBUFFER,N),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,O);for(let Xi=0;Xi<Et;Xi++)Ln?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.__webglTexture,V,ce+Xi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,V),Jn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ni.__webglTexture,pt,ke+Xi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ni.__webglTexture,pt),V!==0?B.blitFramebuffer(Ot,Yt,Ot+Pt,Yt+mt,Dt,se,Dt+Pt,se+mt,B.COLOR_BUFFER_BIT,B.NEAREST):Jn?B.copyTexSubImage3D(It,pt,Dt,se,ke+Xi,Ot,Yt,Pt,mt):B.copyTexSubImage2D(It,pt,Dt,se,Ot,Yt,Pt,mt);ct.bindFramebuffer(B.READ_FRAMEBUFFER,null),ct.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Jn?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(It,pt,Dt,se,ke,Pt,mt,Et,Ae,hi,Re.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(It,pt,Dt,se,ke,Re.width,Re.height,Et,Ae,Re.data):B.texSubImage3D(It,pt,Dt,se,ke,Pt,mt,Et,Ae,hi,Re):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,Dt,se,Pt,mt,Ae,hi,Re.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,Dt,se,Re.width,Re.height,Ae,Re.data):B.texSubImage2D(B.TEXTURE_2D,pt,Dt,se,Pt,mt,Ae,hi,Re);ct.pixelStorei(B.UNPACK_ROW_LENGTH,xi),ct.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ye),ct.pixelStorei(B.UNPACK_SKIP_PIXELS,Kn),ct.pixelStorei(B.UNPACK_SKIP_ROWS,ui),ct.pixelStorei(B.UNPACK_SKIP_IMAGES,Da),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(It),ct.unbindTexture()},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&Zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Zt.setTextureCube(T,0):T.isData3DTexture?Zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Zt.setTexture2DArray(T,0):Zt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){z=0,k=0,Z=null,ct.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};function ud(r,t=!1){let e=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let f=r[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<r.length;++u){let d=r[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=r[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=hd(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=hd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function hd(r){let t,e,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?pi:h.gpuType;if(n===-1&&(n=f),n!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new ae(a,e,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var Z1=new Float64Array(1),cM=new Int32Array(Z1.buffer);var fd={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new et(1/1024,1/512)}},vertexShader:`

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

		}`};var hr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$1=new os(-1,1,1,-1,0,1),Nh=class extends ge{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},K1=new Nh,ur=class{constructor(t){this._mesh=new Lt(K1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ms=class extends ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ps.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ur(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ba=class extends ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},kl=class extends ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new et);this._width=i.width,this._height=i.height,e=new He(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$e}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ms(hr),this.copyPass.material.blending=wn,this.timer=new la}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ba!==void 0&&(a instanceof ba?i=!0:a instanceof kl&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hl=class extends ji{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var dd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fr=class r extends ji{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new xt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new He(s,a,{type:$e,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new He(s,a,{type:$e,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new He(s,a,{type:$e,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),a=Math.round(a/2)}let o=dd;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new et(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ps.clone(hr.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader,premultipliedAlpha:!0,blending:ca,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xt,this._oldClearAlpha=1,this._basic=new Ge,this._fsQuad=new ur(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new et(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],s=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),s.push(c)}return new we({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fr.BlurDirectionX=new et(1,0);fr.BlurDirectionY=new et(0,1);var W=(r=0,t=0,e=0)=>new U(r,t,e),oe=(r,t=0,e=1)=>r<t?t:r>e?e:r,Ee=(r,t,e)=>r+(t-r)*e,De=(r,t,e)=>(e=oe((e-r)/(t-r)),e*e*(3-2*e)),de=(r,t,e,i)=>r+(t-r)*(1-Math.exp(-e*i)),ii=(r,t)=>{let e=(t-r)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Uh=(r,t,e,i)=>r+ii(r,t)*(1-Math.exp(-e*i)),gs=(r,t,e)=>r+oe(ii(r,t),-e,e);function dr(r){let t=r>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+(n-i)*e(),e.pick=i=>i[e()*i.length|0],e.int=(i,n)=>i+(e()*(n-i+1)|0),e}var At=(r=1,t)=>t===void 0?Math.random()*r:r+Math.random()*(t-r),Li=r=>r[Math.random()*r.length|0],pd=new Float32Array(65536);{let r=dr(77);for(let t=0;t<65536;t++)pd[t]=r()}var Gl=(r,t)=>pd[(r&255)+(t&255)*256];function Ve(r,t,e=256){let i=Math.floor(r),n=Math.floor(t),s=r-i,a=t-n;s=s*s*(3-2*s),a=a*a*(3-2*a);let o=u=>(u%e+e)%e,l=o(i),c=o(i+1),h=o(n),f=o(n+1);return Ee(Ee(Gl(l,h),Gl(c,h),s),Ee(Gl(l,f),Gl(c,f),s),a)}function Di(r,t,e=4,i=256){let n=0,s=.5,a=0;for(let o=0;o<e;o++)n+=s*Ve(r,t,i),a+=s,r*=2,t*=2,i=Math.min(256,i*2),s*=.5;return n/a}var Me=(r,t)=>Math.hypot(r.x-t.x,r.z-t.z);var We={uT:{value:0},uFogC:{value:new xt},uNoise:{value:null},uRef:{value:null},uRefM:{value:new Bt},uRefOn:{value:1},uFlash:{value:0}},xs={};function Hi(r,t,e,i,n=2.5){let s=new Float32Array(t*t),a=new Uint8ClampedArray(t*t*4),o=new Uint8ClampedArray(t*t*4),l=new Uint8ClampedArray(t*t*4);for(let f=0;f<t;f++)for(let u=0;u<t;u++){let d=u+f*t,p=i(u/t,f/t);s[d]=p[0],a.set([p[1],p[2],p[3],255],d*4),o.set([255,(p[4]??.8)*255,(p[5]||0)*255,255],d*4)}for(let f=0;f<t;f++)for(let u=0;u<t;u++){let d=(v,M)=>s[(v+t)%t+(M+t)%t*t],p=(d(u-1,f)-d(u+1,f))*n*t/256,x=(d(u,f-1)-d(u,f+1))*n*t/256,m=Math.hypot(p,x,1),g=(u+f*t)*4;l.set([(p/m*.5+.5)*255,(x/m*.5+.5)*255,(1/m*.5+.5)*255,255],g)}let c=(f,u)=>{let d=new Ji(f,t,t);return d.wrapS=d.wrapT=1e3,d.magFilter=1006,d.minFilter=1008,d.generateMipmaps=!0,d.anisotropy=8,u&&(d.colorSpace=yi),d.needsUpdate=!0,d},h=c(o);return xs[r]={map:c(a,1),normalMap:c(l),roughnessMap:h,metalnessMap:h,meters:e}}var pr=(r,t,e)=>r.map((i,n)=>Ee(i,t[n],e));function gd(){let t=(a,o,l,c=4)=>Di(a*l,o*l,c,l),e=(a,o,l,c,h)=>{let f=Math.floor(o*c),u=(a*l+f%2*.5)%l,d=Math.floor(u),p=u-d,x=o*c-f,m=Math.min(p,1-p)*(c/l),g=Math.min(x,1-x);return[De(0,h,Math.min(m,g)),Ve(d*7.3+.5,f*3.7+.5)]};Hi("brick",512,2.4,(a,o)=>{let[l,c]=e(a,o,10,32,.16),h=t(a,o,8),f=t(a,o,64,2),u=pr([62,60,58],pr([92,62,50],[70,52,46],c),l),d=.45+h*.8;return[l*.5+f*.25+c*.1,u[0]*d,u[1]*d,u[2]*d,.92-h*.35]}),Hi("stone",512,3.2,(a,o)=>{let[l,c]=e(a,o,4,8,.05),h=t(a,o,6),f=t(a,o,48,3),u=De(.45,.75,Di(a*24,o*3,3,24)),d=pr([54,54,52],pr([128,124,114],[104,102,96],c),l),p=(.5+h*.75)*(1-u*.35);return[l*.6+f*.3+c*.08,d[0]*p,d[1]*p,d[2]*p,.95-h*.3]}),Hi("plaster",512,4,(a,o)=>{let l=t(a,o,5),c=t(a,o,40,3),h=De(.4,.8,Di(a*30,o*2,3,30)),f=De(.03,0,Math.abs(t(a,o,7)-.5)),u=(.55+l*.7)*(1-h*.4)*(1-f*.5);return[c*.4-f*.5,122*u,116*u,104*u,.9-h*.3]}),Hi("concrete",512,4,(a,o)=>{let l=t(a,o,6),c=t(a,o,80,2),h=De(.45,.8,Di(a*26,o*2,3,26)),f=(.6+l*.6)*(1-h*.35);return[c*.35+l*.2,112*f,113*f,112*f,.95-l*.35]}),Hi("asphalt",512,5,(a,o)=>{let l=t(a,o,5),c=t(a,o,128,2),h=De(.014,0,Math.abs(t(a,o,6)-.5)),f=.5+l*.6+c*.35-h*.35;return[c*.5-h*.3,62*f,64*f,66*f,.75]},.9),Hi("cobble",512,3,(a,o)=>{let c=9,h=9,f=0,u=a*10,d=o*10,p=Math.floor(u),x=Math.floor(d);for(let M=-1;M<2;M++)for(let _=-1;_<2;_++){let w=(p+_+10)%10,S=(x+M+10)%10,y=p+_+.5+(Ve(w*5.1+.3,S*9.7+.3)-.5)*.7,b=x+M+.5+(Ve(w*8.3+.3,S*4.9+.3)-.5)*.7,A=Math.hypot(u-y,d-b);A<c?(h=c,c=A,f=Ve(w*3.3+.3,S*6.1+.3)):A<h&&(h=A)}let m=De(.04,.3,h-c),g=t(a,o,10),v=(.35+m*.5)*(.6+f*.6)*(.7+g*.5);return[m+g*.15,104*v,101*v,95*v,.8-m*.15]},3),Hi("ground",512,6,(a,o)=>{let l=t(a,o,5),c=t(a,o,60,3),h=De(.42,.62,t(a,o,9)),f=pr([60,50,38],[44,52,32],h),u=.45+l*.5+c*.4;return[c*.7+l*.4,f[0]*u,f[1]*u,f[2]*u,.95-.4*(1-h)]},2.6),Hi("flag",512,4,(a,o)=>{let[l,c]=e(a,o,4,4,.025),h=t(a,o,7),f=t(a,o,60,2),u=(.4+l*.4)*(.65+c*.5)*(.7+h*.55);return[l*.5+f*.15+c*.1,128*u,122*u,108*u,.55+h*.3]}),Hi("tile",512,1.6,(a,o)=>{let[l,c]=e(a,o,8,16,.07),h=De(.5,.85,t(a,o,4)),f=De(.5,.8,Di(a*16,o*2,3,16)),u=(.45+l*.5)*(.85+c*.2)*(1-h*.55)*(1-f*.3);return[l*.4,172*u,176*u,158*u,.25+h*.6+(1-l)*.3]}),Hi("wood",512,1.6,(a,o)=>{let l=Math.floor(a*8),c=a*8-l,h=De(0,.06,Math.min(c,1-c)),f=Di(a*64+l*9,o*4+l*3.1,3,256),u=Ve(l*5.3+.5,3.3),d=(.3+h*.5)*(.6+u*.4)*(.55+f*.8);return[h*.5+f*.4,134*d,100*d,70*d,.85]}),Hi("metal",512,3,(a,o)=>{let l=t(a,o,6),c=t(a,o,50,3),h=De(.5,.66,l*.7+c*.3),f=pr([96,98,96],[92,52,30],h),u=.55+c*.5;return[c*.2-h*.15,f[0]*u,f[1]*u,f[2]*u,Ee(.42,.92,h),Ee(.75,.1,h)]},1.5),Hi("flesh",256,1.2,(a,o)=>{let l=t(a,o,6),c=1-Math.abs(t(a,o,7)*2-1)*2,h=.5+l*.7;return[c+l*.5,120*h,66*h,62*h,.3+l*.2]},3);let i=256,n=new Uint8Array(i*i*4);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=o/i,c=a/i;n.set([255*Di(l*4,c*4,6,4),255*Di(l*8+3,c*8+5,5,8),255*Di(l*32,c*32,3,32),255],(o+a*i)*4)}let s=new Ji(n,i,i);s.wrapS=s.wrapT=1e3,s.magFilter=1006,s.minFilter=1008,s.generateMipmaps=!0,s.needsUpdate=!0,We.uNoise.value=s}var Ke={};function xd(){for(let r in xs){let{meters:t,...e}=xs[r];Ke[r]=new _e({...e,vertexColors:!0,roughness:1,metalness:r==="metal"?1:0,envMapIntensity:.8}),Ke[r].userData.m=t}return Ke.paint=new _e({vertexColors:!0,roughness:.42,metalness:.35,roughnessMap:xs.metal.roughnessMap,normalMap:xs.metal.normalMap}),Ke.paint.userData.m=3,Ke.glass=new _e({color:725012,roughness:.12,metalness:.7,vertexColors:!0,envMapIntensity:1.6}),Ke.dark=new _e({vertexColors:!0,roughness:.85}),Ke.lit=new Ge({vertexColors:!0}),Ke.sheet=new _e({vertexColors:!0,roughness:.95,side:2,normalMap:xs.concrete.normalMap}),Ke.sheet.userData.m=4,Ke}function yd(r,{line:t=0,wet:e=1,tint:i=16777215}={}){let{meters:n,...s}=xs[r],a=new _e({...s,color:i,roughness:1,metalness:0,envMapIntensity:.15});return a.userData.m=n,a.onBeforeCompile=o=>{Object.assign(o.uniforms,We,{uLine:{value:t},uWet:{value:e}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWp; uniform sampler2D uNoise,uRef; uniform mat4 uRefM; uniform float uT,uLine,uWet,uRefOn;
      float pud(){ vec2 p=vWp.xz; float a=texture2D(uNoise,p*.021).r*.75+texture2D(uNoise,p*.09).g*.3; return smoothstep(.53,.6,a)*uWet; }
      vec2 rip(vec2 p,float t){ vec2 i=floor(p),f=fract(p)-.5; vec4 h=texture2D(uNoise,(i+.5)/61.7); f-=(h.rg-.5)*.5; float q=fract(t+h.b*7.+h.r*13.); float d=length(f); float w=sin((d-q*.5)*48.)*smoothstep(.09,0.,abs(d-q*.5))*(1.-q); return f/(d+.01)*w; }`).replace("#include <map_fragment>",`#include <map_fragment>
      float pd=pud(); float big=texture2D(uNoise,vWp.xz*.008).r; diffuseColor.rgb*=.55+.9*big;
      if(uLine>.5){ float c=uLine>1.5?vWp.z:vWp.x; float l=smoothstep(.06,.09,abs(c))*smoothstep(.23,.2,abs(c)); float wear=smoothstep(.36,.52,texture2D(uNoise,vWp.xz*.17).g); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.27,.035),l*wear*.85); }
      diffuseColor.rgb*=mix(1.-.35*uWet,.32,pd);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor*mix(1.,.55,uWet),.06,pd);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float nd=length(vViewPosition); vec2 rp=(rip(vWp.xz*2.2,uT*1.3)+rip(vWp.xz*3.1+7.3,uT*1.6+.4))*smoothstep(26.,6.,nd)*uWet; normal=normalize(mix(normal,upV,pd)+(viewMatrix*vec4(rp.x,0.,rp.y,0.)).xyz*.22*pd);`).replace("#include <lights_fragment_maps>","").replace("#include <opaque_fragment>",`
      { vec3 wn=inverseTransformDirection(normal,viewMatrix); vec4 rc=uRefM*vec4(vWp,1.); vec2 ruv=rc.xy/rc.w+wn.xz*vec2(.09,.05)*mix(1.,.55,pd); vec3 rf=vec3(0.); float rough=mix(.05,.006,pd)*min(1.,9./nd); float tw=0.; for(int i=0;i<7;i++){ float o=(float(i)-3.)/3.; float w=1.-.6*abs(o); vec2 j=vec2((texture2D(uNoise,vWp.xz*1.7+o).b-.5)*rough*.5,o*rough); rf+=min(texture2D(uRef,clamp(ruv+j,.002,.998)).rgb,vec3(6.))*w; tw+=w; } rf/=tw;
        float cs=clamp(dot(normalize(vViewPosition),normal),0.,1.); float fr=.03+.97*pow(1.-cs,4.5); outgoingLight+=rf*fr*mix(.33*uWet,.95,pd)*uRefOn; }
      #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"ground",a}var Vl=class{constructor(t,e=44){this.s=t,this.c=e,this.m={}}add(t,e,i=16777215,n=0){e.boundingBox||e.computeBoundingBox();let s=e.boundingBox.getCenter(W()),a=t+"|"+Math.floor(s.x/this.c)+"|"+Math.floor(s.z/this.c)+"|"+n;(this.m[a]||=[]).push([e,new xt(i)])}box(t,e,i,n,s,a,o,l=16777215,c=0,h=0,f=0){let u=new Se(s,a,o),d=Ke[t].userData.m||1,p=u.attributes.uv,x=[[o,a],[o,a],[s,o],[s,o],[s,a],[s,a]],m=Math.abs(e*3.7+n*1.3)%1,g=0;for(let v=0;v<6;v++)for(let M=0;M<4;M++){let _=v*4+M;p.setXY(_,p.getX(_)*x[v][0]/d+m,p.getY(_)*x[v][1]/d+g)}return u.applyMatrix4(new Bt().makeRotationFromEuler(new je(h,c,f,"YXZ")).setPosition(e,i+a/2,n)),this.add(t,u,l),u}geo(t,e,i,n,s,{ry:a=0,rx:o=0,rz:l=0,s:c=1,c:h=16777215}={}){let f=e.type,u=e.parameters;e=e.clone();let d=Ke[t].userData.m;if(d&&e.attributes.uv&&u){let p=e.attributes.uv,x=1,m=1;f==="CylinderGeometry"?(x=Math.max(1,Math.round(6.28*u.radiusBottom/d*2)),m=u.height/d):f==="TorusGeometry"?(x=u.radius*u.arc/d,m=Math.max(.25,6.28*u.tube/d)):f==="ConeGeometry"&&(x=6.28*u.radius/d,m=u.height/d);for(let g=0;g<p.count;g++)p.setXY(g,p.getX(g)*x,p.getY(g)*m)}typeof c=="number"&&(c=[c,c,c]),e.applyMatrix4(new Bt().compose(W(i,n,s),new Fe().setFromEuler(new je(o,a,l,"YXZ")),W(...c))),e.boundingBox=null,this.add(t,e,h)}build(){let t=0;for(let e in this.m){let[i]=e.split("|"),n=this.m[e],s=0,a=0;for(let[m]of n)s+=m.attributes.position.count,a+=m.index?m.index.count:m.attributes.position.count;let o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),h=new Float32Array(s*2),f=new Uint32Array(a),u=0,d=0;for(let[m,g]of n){let v=m.attributes.position.count;if(o.set(m.attributes.position.array,u*3),l.set(m.attributes.normal.array,u*3),m.attributes.uv&&h.set(m.attributes.uv.array,u*2),m.attributes.color)c.set(m.attributes.color.array,u*3);else for(let M=0;M<v;M++)c[(u+M)*3]=g.r,c[(u+M)*3+1]=g.g,c[(u+M)*3+2]=g.b;if(m.index)for(let M=0;M<m.index.count;M++)f[d++]=m.index.array[M]+u;else for(let M=0;M<v;M++)f[d++]=M+u;u+=v}let p=new ge;p.setAttribute("position",new ae(o,3)),p.setAttribute("normal",new ae(l,3)),p.setAttribute("color",new ae(c,3)),p.setAttribute("uv",new ae(h,2)),p.setIndex(new ae(f,1));let x=new Lt(p,Ke[i]);x.castShadow=i!=="lit"&&i!=="link",x.receiveShadow=!0,x.matrixAutoUpdate=!1,this.s.add(x),t+=a/3}return this.m={},t}},md={low:{px:.75,sh:1024,refl:.2,msaa:0,rain:1500,lights:6,bloom:1},medium:{px:1,sh:2048,refl:.32,msaa:0,rain:3e3,lights:8,bloom:1},high:{px:1.25,sh:3072,refl:.55,msaa:4,rain:4500,lights:12,bloom:1}},Wl=class{constructor(t,e){this.q=md[e]||md.medium;let i=this.r=new Fl({canvas:t,antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(1),i.shadowMap.enabled=!0,i.shadowMap.type=cs,i.toneMapping=ki,i.info.autoReset=!1,this.scene=new qs,this.scene.fog=new Br(2831674,.0135),this.cam=new si(58,1,.08,700),this.cam.layers.enable(1),this.refCam=new si,this.hemi=new sa(9413805,2762276,.6),this.sun=new oa(11453391,1),this.sun.castShadow=!0;let n=this.sun.shadow;n.mapSize.setScalar(this.q.sh),Object.assign(n.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:130}),n.bias=-4e-4,n.normalBias=.05,this.scene.add(this.hemi,this.sun,this.sun.target),this.pool=[];for(let a=0;a<this.q.lights;a++){let o=new tr(16777215,0,14,1.8);this.scene.add(o),this.pool.push({l:o,e:null,w:0})}this.emit=[],this.flash=new tr(16760944,0,18,1.6),this.scene.add(this.flash),this.torch=new aa(16772300,0,34,.46,.55,1.3),this.torch.castShadow=e==="high",this.torch.shadow.mapSize.setScalar(1024),this.torch.shadow.bias=-.002,this.torch.shadow.camera.near=.5,this.scene.add(this.torch,this.torch.target),this.rt=new He(4,4,{type:$e,samples:this.q.msaa}),this.comp=new zl(i,this.rt),this.comp.addPass(new Hl(this.scene,this.cam)),this.bloom=new fr(new et(4,4),.55,.7,.85);let s=this.bloom.setSize.bind(this.bloom);this.bloom.setSize=(a,o)=>s(a*.5|0,o*.5|0),this.comp.addPass(this.bloom),n.autoUpdate=!1,n.needsUpdate=!0,this.grade=new ms({uniforms:{tDiffuse:{value:null},uT:We.uT,uHurt:{value:0},uSense:{value:0},uFade:{value:0},uExp:{value:1.25},uAsp:{value:1.7},uLow:{value:0},uWarm:{value:0}},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uT,uHurt,uSense,uFade,uExp,uLow,uAsp,uWarm; varying vec2 v;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      vec3 aces(vec3 x){ const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x=a*x; x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081); return clamp(b*x,0.,1.); }
      void main(){ vec2 c=v-.5; float r=dot(c,c); vec2 o=c*r*(.012+uHurt*.03); vec3 x=vec3(texture2D(tDiffuse,v-o).r,texture2D(tDiffuse,v).g,texture2D(tDiffuse,v+o).b)*uExp;
        float l=dot(x,vec3(.2126,.7152,.0722)); float red=clamp((x.r-max(x.g,x.b))/(x.r+.02),0.,1.); x=mix(vec3(l),x,.72+.45*red+uWarm*.2); x*=mix(vec3(.9,1.02,1.08),vec3(1.05,1.,.92),smoothstep(.02,.7,l)); x=mix(x,vec3(l)*vec3(.5,.62,.75),uSense*.65); x=aces(x*1.05); x=pow(x,vec3(1./2.2)); x=mix(x,x*x*(3.-2.*x),.32);
        float vg=smoothstep(.95,.18,r*2.1); x*=mix(.32,1.,vg); x=mix(x,vec3(.32,0.,0.)*(l+.25),clamp((uHurt+uLow*(.6+.4*sin(uT*5.)))*smoothstep(.12,.55,r),0.,.85)); x+=(h(v*vec2(911.,577.)+fract(uT)*13.)-.5)*.045; gl_FragColor=vec4(x*(1.-uFade),1.); }`}),this.comp.addPass(this.grade),this.q.msaa||(this.fx=new ms(fd),this.comp.addPass(this.fx)),this.ref=new He(4,4,{type:$e}),We.uRef.value=this.ref.texture,this.sky(),this.rain(),this.particles(),this.decals(),this.env(),this.resize(),addEventListener("resize",()=>this.resize())}resize(){let t=innerWidth||1280,e=innerHeight||720;this.dyn??=1;let i=Math.min(devicePixelRatio||1,1.5)*this.q.px;i=Math.min(i,(this.q.px<1?1100:this.q.px>1?2200:1700)/t)*this.dyn;let n=Math.max(2,t*i|0),s=Math.max(2,e*i|0);this.r.setSize(n,s,!1),this.comp.setSize(n,s),this.fx&&this.fx.uniforms.resolution.value.set(1/n,1/s),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.ref.setSize(Math.max(2,n*this.q.refl|0),Math.max(2,s*this.q.refl|0)),this.grade.uniforms.uAsp.value=t/e}perf(t){this.avg=Ee(this.avg||16,Math.min(t,100),.04),this.pw=(this.pw||0)+1,!(this.pw<90)&&(this.avg>21&&this.dyn>.6?(this.dyn-=.12,this.pw=0,this.resize()):this.avg<13.5&&this.dyn<1&&(this.dyn=Math.min(1,this.dyn+.08),this.pw=-400,this.resize()))}env(){let t=new qs,e=new ar(this.r),i=new Lt(new _i(10,24,16),new we({side:1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;void main(){vec3 d=normalize(p);float h=d.y;vec3 c=mix(vec3(.2,.25,.28),vec3(.05,.065,.08),smoothstep(0.,.6,h));c+=vec3(.5,.5,.45)*exp(-pow((h-.08)*9.,2.))*.5;c=mix(c,vec3(.02),smoothstep(.02,-.2,h));c+=vec3(2.,.35,.1)*pow(max(0.,dot(d,normalize(vec3(-.8,.05,-.5)))),60.);c+=vec3(1.6,.1,.06)*pow(max(0.,dot(d,normalize(vec3(.9,.02,.4)))),40.);gl_FragColor=vec4(c,1.);}"}));t.add(i),this.scene.environment=e.fromScene(t,.03).texture,this.scene.environmentIntensity=.7}sky(){this.skyU={...We,uTop:{value:new xt(724756)},uHor:{value:new xt(3753291)},uGlow:{value:new xt(13220236)},uFire:{value:.6},uGl:{value:.5}};let t=new Lt(new _i(500,32,20),new we({side:1,depthWrite:!1,fog:!1,uniforms:this.skyU,vertexShader:"varying vec3 p;void main(){p=position;vec4 q=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`
      varying vec3 p; uniform sampler2D uNoise; uniform float uT,uFlash,uFire,uGl; uniform vec3 uTop,uHor,uGlow,uFogC; void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec2 q=d.xz/(h+.16); float a=texture2D(uNoise,q*.035+uT*.0012).r,b=texture2D(uNoise,q*.11+a*.25-uT*.002).g; float c=smoothstep(.3,.75,a*.6+b*.45); vec3 col=mix(uHor*.55,uTop,smoothstep(0.,.5,h)); col=mix(col*.55,col*1.7,c); float az=atan(d.x,-d.z);
        float band=exp(-pow((h-.075)*14.,2.)); col+=uGlow*band*uGl*(.35+.65*smoothstep(-1.,.9,cos(az+.9)))*(.55+.6*b); col+=vec3(.9,.28,.07)*uFire*exp(-h*11.)*(pow(max(0.,cos(az-.35)),14.)+.8*pow(max(0.,cos(az+1.2)),24.)+.5*pow(max(0.,cos(az-1.9)),20.))*(.6+.6*a); col=mix(uFogC,col,smoothstep(.0,.1,h)); col+=vec3(.55,.65,.8)*uFlash*c*(.4+a); gl_FragColor=vec4(col,1.); }`}));t.frustumCulled=!1,t.renderOrder=-10,this.skyM=t,this.scene.add(t)}rain(){let t=this.q.rain,e=new ls;e.setAttribute("position",new Xt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let i=new Float32Array(t*4);for(let s=0;s<t*4;s++)i[s]=Math.random();e.setAttribute("s",new Ri(i,4)),e.instanceCount=t,this.rainU={...We,uC:{value:W()},uAmt:{value:1},uZ:{value:Array.from({length:4},()=>new ue(1e4,1e4,1e4,1e4))}};let n=this.rainM=new Lt(e,new we({transparent:!0,depthWrite:!1,uniforms:this.rainU,side:2,vertexShader:"attribute vec4 s; uniform float uT; uniform vec3 uC; uniform vec4 uZ[4]; varying float a; varying vec2 u; void main(){ vec3 B=vec3(26.,15.,26.); vec3 p=s.xyz*B; p.y-=uT*(15.+s.w*7.); p.x-=uT*2.6; p=mod(p-uC,B)-B*.5+uC; float L=.35+s.w*.5; vec3 dir=normalize(vec3(.17,1.,.05)); vec3 c=normalize(cross(dir,cameraPosition-p)); vec3 w=p+dir*L*position.y+c*position.x*.0055*(1.+s.w); a=.16+.2*s.w; if(w.y<0.) a=0.; for(int i=0;i<4;i++) if(p.x>uZ[i].x&&p.x<uZ[i].z&&p.z>uZ[i].y&&p.z<uZ[i].w) a=0.; float dd=distance(p,cameraPosition); a*=smoothstep(.6,2.5,dd)*smoothstep(13.,8.,dd); u=vec2(position.x,position.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:"varying float a; varying vec2 u; uniform float uAmt,uFlash; void main(){ gl_FragColor=vec4(vec3(.5,.57,.62)*(.55+uFlash*2.),a*uAmt*(1.-u.x*u.x)*smoothstep(0.,.3,u.y)*smoothstep(1.,.6,u.y)); }"}));n.frustumCulled=!1,n.layers.set(1),this.scene.add(n)}fires(t){let e=(i,n)=>{let s={fire:16,smoke:9,red:12,mist:3,ember:14},a=[];for(let f of i)for(let u=0;u<s[f.kind];u++)a.push([f,u/s[f.kind]]);if(!a.length)return;let o=new ls;o.setAttribute("position",new Xt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]);let l=new Float32Array(a.length*4),c=new Float32Array(a.length*4);a.forEach(([f,u],d)=>{l.set([f.p.x,f.p.y,f.p.z,f.s],d*4),c.set([u,Math.random(),{fire:0,smoke:1,red:2,mist:3,ember:4}[f.kind],Math.random()],d*4)}),o.setAttribute("o",new Ri(l,4)),o.setAttribute("k",new Ri(c,4)),o.instanceCount=a.length;let h=new Lt(o,new we({uniforms:We,transparent:!0,depthWrite:!1,blending:n?2:1,vertexShader:`attribute vec4 o,k; uniform float uT; varying vec2 u; varying vec4 vk; varying float L,fg; void main(){ u=position.xy; vk=k; float K=k.z; float sp=K<.5?1.1:K<1.5?.13:K<2.5?.32:K<3.5?.03:.45; L=fract(k.x+uT*sp*(.8+.4*k.y)); float S=o.w; vec3 p=o.xyz; float a=k.w*6.28; float sz;
        if(K<.5){ p+=vec3(cos(a)*.38*(1.-L),L*1.35+.15,sin(a)*.38*(1.-L))*S; sz=S*mix(.42,.1,L); } else if(K<1.5){ p+=vec3(-L*3.2+cos(a)*.3,L*8.,sin(a)*.4+L)*S; sz=S*mix(.6,3.2,L); } else if(K<2.5){ p+=vec3(-L*1.4+cos(a)*.1,L*2.6,sin(a)*.1+L*.3)*S; sz=S*mix(.16,1.,L); } else if(K<3.5){ p+=vec3(sin(uT*.05+a)*4.,0.,cos(uT*.04+a)*4.); sz=S; } else { p+=vec3(sin(a+uT)*.6*L-L*1.2,L*4.5,cos(a*3.+uT*1.3)*.6*L)*S; sz=.022+.02*k.y; }
        vec4 mv=viewMatrix*vec4(p,1.); float r=k.y*6.28+L*(K<.5?0.:1.); mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r)); vec2 q=K<.5?position.xy*vec2(1.,1.5):K>2.5&&K<3.5?position.xy*vec2(1.,.22):R*position.xy; mv.xy+=q*sz; fg=exp(-pow(length(mv.xyz)*.011,2.)); gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D uNoise; uniform float uT; uniform vec3 uFogC; varying vec2 u; varying vec4 vk; varying float L,fg; void main(){ float d=length(u); float K=vk.z; float n=texture2D(uNoise,u*.16+vk.yw+vec2(0.,-uT*(K<.5?.55:.03))).g; vec4 c;
        if(K<.5){ float a=smoothstep(1.,.1,d+(n-.45)*1.5)*smoothstep(0.,.12,L)*(1.-L); c=vec4(mix(vec3(1.,.16,.02),vec3(1.,.62,.2),a*a)*a*2.1*fg,1.); } else if(K<1.5){ float a=smoothstep(1.,.1,d+(n-.5)*1.6)*smoothstep(0.,.1,L)*smoothstep(1.,.4,L)*.42; c=vec4(mix(uFogC*.9,mix(vec3(.3,.09,.03),vec3(.022,.024,.026),smoothstep(0.,.25,L)),fg),a); } else if(K<2.5){ float a=smoothstep(1.,.0,d+(n-.5)*1.5)*smoothstep(0.,.06,L)*pow(1.-L,1.6)*.5; c=vec4(mix(uFogC,mix(vec3(1.5,.13,.09),vec3(.22,.05,.05),smoothstep(0.,.75,L)),fg),a); } else if(K<3.5){ float a=smoothstep(1.,.0,d)*smoothstep(.3,.7,n)*smoothstep(0.,.2,L)*smoothstep(1.,.8,L)*.3; c=vec4(uFogC*1.35,a); } else c=vec4(vec3(1.,.35,.06)*3.*smoothstep(1.,.2,d)*(1.-L)*fg,1.); gl_FragColor=c; }`}));return h.frustumCulled=!1,h.renderOrder=n?6:5,n||h.layers.set(1),this.scene.add(h),h};return[e(t.filter(i=>i.kind==="fire"||i.kind==="ember"),!0),e(t.filter(i=>i.kind!=="fire"&&i.kind!=="ember"),!1)].filter(Boolean)}particles(){let t=this.pn=900;this.pd=Array.from({length:t},()=>({l:0,p:W(),v:W()})),this.pi=0;let e=new ls;e.setAttribute("position",new Xt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.pa=new Ri(new Float32Array(t*4),4),this.pc=new Ri(new Float32Array(t*4),4),this.pv=new Ri(new Float32Array(t*3),3),e.setAttribute("a",this.pa),e.setAttribute("c",this.pc),e.setAttribute("w",this.pv);let i=new Lt(e,new we({uniforms:We,transparent:!0,depthWrite:!1,blending:Wo,blendSrc:Xo,blendDst:ha,vertexShader:"attribute vec4 a,c; attribute vec3 w; varying vec4 k; varying vec2 u; void main(){ k=c;u=position.xy; vec4 mv=viewMatrix*vec4(a.xyz,1.); vec2 s=(viewMatrix*vec4(w,0.)).xy*.035; float l=length(s); vec2 d=l>.001?s/l:vec2(1.,0.); mv.xy+=d*u.x*(a.w+min(l,.35))+vec2(-d.y,d.x)*u.y*a.w; gl_Position=projectionMatrix*mv; }",fragmentShader:"uniform sampler2D uNoise; varying vec4 k; varying vec2 u; void main(){ float d=length(u); float a=smoothstep(1.,.35,d+(texture2D(uNoise,u*.12+k.xy).g-.5)*.8); gl_FragColor=vec4(k.rgb*a,a*k.a); }"}));i.frustumCulled=!1,i.renderOrder=7,this.scene.add(i)}puff(t,e,{c:i=[.25,.005,.003],a:n=1,sp:s=3,up:a=1,s:o=.04,life:l=.7,g:c=9,dir:h,grow:f=0,sprd:u=1,j:d=.05}={}){for(let p=0;p<e;p++){let x=this.pd[this.pi=(this.pi+1)%this.pn];x.l=x.m=l*At(.5,1.2),x.p.copy(t),x.p.x+=At(-d,d),x.p.y+=At(-d,d),x.p.z+=At(-d,d),x.v.set(At(-1,1)*u,At(-.6,1)*u+a,At(-1,1)*u).multiplyScalar(s*At(.3,1)),h&&x.v.addScaledVector(h,s*At(.4,1.3)),x.c=i,x.a=n,x.s=o*At(.5,1.5),x.g=c,x.gr=f}}blood(t,e,i=22){this.puff(t,i,{dir:e,sp:3.2,s:.028,life:.6}),this.puff(t,5,{dir:e,sp:1,s:.16,life:.4,a:.8,g:2,grow:.5,c:[.1,.003,.002]});for(let n=0;n<Math.min(3,i/7);n++)this.decal(t.x+(e?e.x:0)*At(.3,1.6)+At(-.4,.4),t.z+(e?e.z:0)*At(.3,1.6)+At(-.4,.4),At(.25,.8),0)}sparks(t,e=14,i=[6,2.6,.7]){this.puff(t,e,{c:i,a:0,sp:5,s:.012,life:.35,g:12})}decals(){let e=document.createElement("canvas");e.width=512,e.height=256;let i=e.getContext("2d");for(let c=0;c<2;c++){i.save(),i.translate(c*256,0),i.fillStyle="#fff";let h=dr(c*7+3);for(let f=0;f<(c?90:120);f++){let u=h()*6.28,d=c?h()*110:Math.pow(h(),.6)*105,p=c?3+h()*9:(1-d/125)*32*(.3+h());i.globalAlpha=c?.25:.9,i.beginPath(),i.arc(128+Math.cos(u)*d,128+Math.sin(u)*d,p,0,7),i.fill()}i.restore()}let n=new Mn(e);n.anisotropy=4;let s=new li(1,1).rotateX(-Math.PI/2),a=this.dm=new _n(s,new _e({color:2884098,roughness:.55,alphaMap:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,envMapIntensity:.3}),160),o=s.attributes.uv;for(let c=0;c<4;c++)o.setX(c,o.getX(c)*.5);a.frustumCulled=!1,a.count=160,this.di=0;let l=new Bt().makeScale(0,0,0);for(let c=0;c<160;c++)a.setMatrixAt(c,l);a.renderOrder=1,a.receiveShadow=!0,this.scene.add(a)}decal(t,e,i){let n=new Bt().compose(W(t,.015+this.di%8*.0015,e),new Fe().setFromAxisAngle(W(0,1,0),At(6)),W(i*2,1,i*2*At(.7,1.2)));this.dm.setMatrixAt(this.di=(this.di+1)%160,n),this.dm.instanceMatrix.needsUpdate=!0}light(t,e,i,n,s=0,a={}){let o={p:t,c:new xt(e),i,r:n,f:s,ph:At(100),on:!0,...a};return this.emit.push(o),o}drop(t){let e=this.emit.indexOf(t);e>=0&&this.emit.splice(e,1)}tick(t,e,i){We.uT.value=e;let n=this.cam.position;for(let d of this.emit)d.d=d.on?d.p.distanceTo(i)-d.r*.8:1e9,d.u=!1;let s=this.best=this.emit.filter(d=>d.on&&d.d<45).sort((d,p)=>d.d-p.d).slice(0,this.pool.length);s.forEach(d=>d.u=!0);let a=new Set(this.pool.map(d=>d.e));for(let d of this.pool){if(d.e&&!d.e.u&&(d.w=de(d.w,0,9,t),d.w<.04&&(d.e=null)),!d.e){let p=s.find(x=>!a.has(x));p&&(d.e=p,a.add(p),d.w=0)}if(d.e){d.e.u&&(d.w=de(d.w,1,6,t));let p=d.e,x=p.f?1+p.f*(Ve(e*9+p.ph,p.ph)-.5)*2:1;d.l.position.copy(p.p),d.l.color.copy(p.c),d.l.intensity=p.i*d.w*x,d.l.distance=p.r}else d.l.intensity=0}this.flash.intensity=de(this.flash.intensity,0,22,t),We.uFlash.value=de(We.uFlash.value,0,5,t);let o=this.pa.array,l=this.pc.array,c=this.pv.array;for(let d=0;d<this.pn;d++){let p=this.pd[d];if(p.l<=0){o[d*4+3]&&(o[d*4+3]=0);continue}p.l-=t,p.v.y-=p.g*t,p.p.addScaledVector(p.v,t),p.p.y<.02&&(p.p.y=.02,p.v.set(0,0,0));let x=oe(p.l/p.m);o.set([p.p.x,p.p.y,p.p.z,p.l>0?p.s*(1+p.gr*(1-x)*4)*(p.gr?1:Math.min(1,x*3)):0],d*4);let m=p.gr?x:1;l.set([p.c[0]*m,p.c[1]*m,p.c[2]*m,p.a*m],d*4),c.set([p.v.x,p.v.y,p.v.z],d*3)}this.pa.needsUpdate=this.pc.needsUpdate=this.pv.needsUpdate=!0,this.rainU.uC.value.copy(n);let h=this.sun,f=68/this.q.sh,u=W(Math.round(i.x/f)*f,0,Math.round(i.z/f)*f);h.target.position.copy(u),h.position.copy(u).add(this.sunDir||W(28,60,22))}render(){let t=this.r,e=this.cam;if(t.info.reset(),e.updateMatrixWorld(),this.fn=(this.fn||0)+1,(this.q.sh>2048||this.fn%2===0)&&(this.sun.shadow.needsUpdate=!0),this.q.refl){let i=this.refCam,n=W().setFromMatrixPosition(e.matrixWorld),s=e.getWorldDirection(W()),a=W(0,1,0).applyQuaternion(e.getWorldQuaternion(new Fe));i.position.set(n.x,-n.y,n.z),i.up.set(a.x,-a.y,a.z),i.lookAt(n.x+s.x,-(n.y+s.y),n.z+s.z),i.projectionMatrix.copy(e.projectionMatrix),i.projectionMatrixInverse.copy(e.projectionMatrixInverse),i.near=e.near,i.far=e.far,i.layers.set(0),i.updateMatrixWorld(),i.matrixWorldInverse.copy(i.matrixWorld).invert(),We.uRefM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),t.setRenderTarget(this.ref),t.clear(),t.render(this.scene,i),t.setRenderTarget(null)}this.comp.render()}};function ys(r,t=[]){let e={};for(let i of[...r.children])i.isMesh&&!t.includes(i)&&!i.children.length&&(e[i.material.uuid+i.castShadow+i.layers.mask]||=[]).push(i);for(let i of Object.values(e)){if(i.length<2)continue;let n=ud(i.map(a=>(a.updateMatrix(),(a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()).applyMatrix4(a.matrix))));if(!n)continue;let s=new Lt(n,i[0].material);s.castShadow=i[0].castShadow,s.receiveShadow=i[0].receiveShadow,s.layers.mask=i[0].layers.mask,i.forEach(a=>r.remove(a)),r.add(s)}return r}var Xl=["hips","spine","chest","neck","head","jaw","armL","foreL","handL","armR","foreR","handR","thighL","shinL","footL","thighR","shinR","footR"],Rn=Object.fromEntries(Xl.map((r,t)=>[r,t])),J1=[-1,0,1,2,3,4,2,6,7,2,9,10,0,12,13,0,15,16];function Cn(r){let t=[[0,r.ul+r.ll+.1,0],[0,.1,0],[0,.19,0],[0,r.neck||.25,r.neckZ||0],[0,.085,.02],[0,.035,.02],[r.sh,.165,0],[0,-r.ua,0],[0,-r.fa,0],[-r.sh,.165,0],[0,-r.ua,0],[0,-r.fa,0],[r.hw,-.02,0],[0,-r.ul,0],[0,-r.ll,0],[-r.hw,-.02,0],[0,-r.ul,0],[0,-r.ll,0]],e=Xl.map((i,n)=>{let s=new $s;return s.name=i,s.position.set(...t[n]),s});return J1.forEach((i,n)=>{i>=0&&e[i].add(e[n])}),e[6].rotation.z=.75,e[9].rotation.z=-.75,e[12].rotation.z=.12,e[15].rotation.z=-.12,e[14].rotation.z=-.12,e[17].rotation.z=.12,e[0].updateMatrixWorld(!0),e}var Q1=(r,t,e)=>{let i=Math.max(e-Math.abs(r-t),0)/e;return Math.min(r,t)-i*i*e*.25};function j1(r,t){return t.map(e=>{let i=r[Rn[e.b]].matrixWorld,n={bone:Rn[e.b],k:e.k??.04,sub:!!e.sub,col:new xt(e.c??8947848),m:e.m||[.7,0,0,0]};if(e.r2!==void 0||e.to){let s=W(...e.at).applyMatrix4(i),a=W(...e.to).applyMatrix4(i);n.t=0,n.a=s,n.d=a.clone().sub(s),n.dd=n.d.lengthSq()||1e-6,n.ra=e.r,n.rb=e.r2??e.r,n.pad=Math.max(n.ra,n.rb),n.pts=[s,a]}else{n.t=1;let s=new Bt().makeRotationFromEuler(new je(...e.rot||[0,0,0])).setPosition(...e.at),a=i.clone().multiply(s);n.i=a.clone().invert().elements,n.R=e.r,n.pad=Math.max(...e.r),n.pts=[W().setFromMatrixPosition(a)]}return n})}function vd(r,t,e,i){if(r.t===0){let g=r.a,v=r.d,M=t-g.x,_=e-g.y,w=i-g.z,S=(M*v.x+_*v.y+w*v.z)/r.dd;S=S<0?0:S>1?1:S;let y=M-v.x*S,b=_-v.y*S,A=w-v.z*S;return Math.sqrt(y*y+b*b+A*A)-(r.ra+(r.rb-r.ra)*S)}let n=r.i,s=r.R,a=n[0]*t+n[4]*e+n[8]*i+n[12],o=n[1]*t+n[5]*e+n[9]*i+n[13],l=n[2]*t+n[6]*e+n[10]*i+n[14],c=a/s[0],h=o/s[1],f=l/s[2],u=Math.sqrt(c*c+h*h+f*f),d=c/s[0],p=h/s[1],x=f/s[2],m=Math.sqrt(d*d+p*p+x*x);return m<1e-6?-Math.min(...s):u*(u-1)/m}function ri(r,t,e,i){let n=j1(r,t),s=new Ai;for(let b of n)if(!b.sub)for(let A of b.pts)s.expandByPoint(W(A.x-b.pad,A.y-b.pad,A.z-b.pad)),s.expandByPoint(W(A.x+b.pad,A.y+b.pad,A.z+b.pad));s.expandByScalar(e*2.5);let a=s.getSize(W()),o=Math.ceil(a.x/e),l=Math.ceil(a.y/e),c=Math.ceil(a.z/e),h=new Float32Array(o*l*c),f=(b,A,R)=>b+o*(A+l*R),u=(b,A,R)=>{let C=1e3;for(let L of n){let I=vd(L,b,A,R);if(L.sub){let N=L.k,O=Math.max(N-Math.abs(C+I),0)/N;C=Math.max(C,-I)+O*O*N*.25}else C=I>C+L.k?C:Q1(C,I,L.k)}return i&&C<.08?C+i(b,A,R):C};for(let b=0;b<c;b++)for(let A=0;A<l;A++)for(let R=0;R<o;){let C=u(s.min.x+R*e,s.min.y+A*e,s.min.z+b*e);h[f(R,A,b)]=C;let L=C>.12?Math.max(1,Math.floor(C*.6/e)):1;for(let I=1;I<L&&R+I<o;I++)h[f(R+I,A,b)]=C-I*e*.5;R+=L}let d=new Int32Array(o*l*c).fill(-1),p=[],x=[];for(let b=0;b<c-1;b++)for(let A=0;A<l-1;A++)for(let R=0;R<o-1;R++){let C=0,L=0,I=0,N=0,O=0,z=[];for(let k=0;k<8;k++){let Z=h[f(R+(k&1),A+(k>>1&1),b+(k>>2))];z.push(Z),Z<0&&(C|=1<<k)}if(!(C===0||C===255)){for(let k=0;k<8;k++)for(let Z=1;Z<8;Z<<=1)if(!(k&Z)){let q=k|Z;if(z[k]<0!=z[q]<0){let Q=z[k]/(z[k]-z[q]);I+=(k&1)+(Z===1?Q:0),N+=(k>>1&1)+(Z===2?Q:0),O+=(k>>2)+(Z===4?Q:0),L++}}d[f(R,A,b)]=p.length/3,p.push(s.min.x+(R+I/L)*e,s.min.y+(A+N/L)*e,s.min.z+(b+O/L)*e)}}let m=(b,A,R,C,L)=>{b<0||A<0||R<0||C<0||(L?x.push(b,A,R,b,R,C):x.push(b,R,A,b,C,R))};for(let b=1;b<c-1;b++)for(let A=1;A<l-1;A++)for(let R=1;R<o-1;R++){let C=h[f(R,A,b)]<0;C!==h[f(R+1,A,b)]<0&&m(d[f(R,A-1,b-1)],d[f(R,A,b-1)],d[f(R,A,b)],d[f(R,A-1,b)],C),C!==h[f(R,A+1,b)]<0&&m(d[f(R-1,A,b-1)],d[f(R-1,A,b)],d[f(R,A,b)],d[f(R,A,b-1)],C),C!==h[f(R,A,b+1)]<0&&m(d[f(R-1,A-1,b)],d[f(R,A-1,b)],d[f(R,A,b)],d[f(R-1,A,b)],C)}let g=p.length/3,v=new Float32Array(g*3),M=new Float32Array(g*4),_=new Uint8Array(g*4),w=new Float32Array(g*4),S=n.filter(b=>!b.sub);for(let b=0;b<g;b++){let A=p[b*3],R=p[b*3+1],C=p[b*3+2],L=new Float32Array(18).fill(9),I=9,N=[];for(let X of S){let rt=vd(X,A,R,C);N.push(rt),rt<L[X.bone]&&(L[X.bone]=rt),rt<I&&(I=rt)}let O=0,z=0,k=0,Z=0,q=[0,0,0,0];S.forEach((X,rt)=>{let Tt=Math.exp(-(N[rt]-I)/.006);if(!(Tt<.001)){O+=X.col.r*Tt,z+=X.col.g*Tt,k+=X.col.b*Tt;for(let Ut=0;Ut<4;Ut++)q[Ut]+=(X.m[Ut]||0)*Tt;Z+=Tt}});let Q=.72+.5*Ve(A*17+C*13+40,R*15+C*7+40);v[b*3]=O/Z*Q,v[b*3+1]=z/Z*Q,v[b*3+2]=k/Z*Q;for(let X=0;X<4;X++)M[b*4+X]=q[X]/Z;let at=[...L.keys()].sort((X,rt)=>L[X]-L[rt]).slice(0,4),_t=at.map(X=>Math.exp(-(L[X]-I)/.028)),Ht=_t.reduce((X,rt)=>X+rt);at.forEach((X,rt)=>{_[b*4+rt]=X,w[b*4+rt]=_t[rt]/Ht})}let y=new ge;return y.setAttribute("position",new Xt(p,3)),y.setIndex(x),y.computeVertexNormals(),y.setAttribute("color",new ae(v,3)),y.setAttribute("aMat",new ae(M,4)),y.setAttribute("skinIndex",new ae(_,4)),y.setAttribute("skinWeight",new ae(w,4)),y}function Be(r,t,e,{at:i=[0,0,0],rot:n=[0,0,0],sc:s=[1,1,1],c:a=8947848,m:o=[.6,0,0,0],wfn:l}={}){let c=t.index?t.clone():t.clone().setIndex([...Array(t.attributes.position.count).keys()]);c.deleteAttribute("uv"),typeof s=="number"&&(s=[s,s,s]),c.applyMatrix4(new Bt().compose(W(...i),new Fe().setFromEuler(new je(...n)),W(...s)));let h=c.attributes.position.count,f=new xt(a),u=new Float32Array(h*3),d=new Float32Array(h*4),p=new Uint8Array(h*4),x=new Float32Array(h*4),m=c.attributes.position;for(let g=0;g<h;g++)if(u.set([f.r,f.g,f.b],g*3),d.set([o[0],o[1],o[2]||0,o[3]||0],g*4),p[g*4]=Rn[e],x[g*4]=1,l){let v=l(m.getX(g),m.getY(g),m.getZ(g));v.w.forEach(([M,_],w)=>{p[g*4+w]=Rn[M],x[g*4+w]=_}),v.f!==void 0&&(d[g*4+3]=v.f),v.c&&u.set(v.c,g*3)}return c.applyMatrix4(r[Rn[e]].matrixWorld),c.setAttribute("color",new ae(u,3)),c.setAttribute("aMat",new ae(d,4)),c.setAttribute("skinIndex",new ae(p,4)),c.setAttribute("skinWeight",new ae(x,4)),c}function Pn(r,{bone:t="hips",y:e=0,rx:i=.16,rz:n=.12,len:s=.6,n:a=9,from:o=0,to:l=Math.PI*2,flare:c=.25,c:h=2236962,seed:f=1,legs:u=.75,flutter:d=1,z0:p=0,jag:x=.35}){let m=[],g=[],v=[],M=new xt(h),_=a*4,w=7,S=f*99,y=()=>(S=(S*16807+7)%2147483647,S/2147483647),b=Array.from({length:_+1},(C,L)=>s*(1-x*y())*(L%4===0?.72:1));for(let C=0;C<=w;C++)for(let L=0;L<=_;L++){let I=o+(l-o)*L/_,N=C/w,O=b[L]*N,z=1+c*N+.06*Math.sin(L*1.9)*N;m.push(Math.sin(I)*i*z,e-O,p+Math.cos(I)*n*z),v.push([Math.sin(I),N])}for(let C=0;C<w;C++)for(let L=0;L<_;L++){if(C>2&&L%4===3&&y()<.75)continue;let I=L+C*(_+1);g.push(I,I+_+1,I+1,I+1,I+_+1,I+_+2)}let A=new ge;A.setAttribute("position",new Xt(m,3)),A.setIndex(g),A.computeVertexNormals();let R=0;return Be(r,A,t,{c:h,m:[.9,0,0,0],wfn:()=>{let[C,L]=v[R++],I=u*oe(L*1.6)*.9,N=oe(.5+C*1.2),O=.55+.45*(1-L)+.15*Math.sin(R*2.1);return{w:u?[[t,1-I],["thighL",I*N],["thighR",I*(1-N)]]:[[t,1]],f:L*L*.09*d,c:[M.r*O,M.g*O,M.b*O]}}})}function qn(r){let t=0,e=0;for(let l of r)t+=l.attributes.position.count,e+=l.index.count;let i=new ge,n={position:[3,Float32Array],normal:[3,Float32Array],color:[3,Float32Array],aMat:[4,Float32Array],skinIndex:[4,Uint8Array],skinWeight:[4,Float32Array]},s=new Uint32Array(e);for(let l in n){let c=new n[l][1](t*n[l][0]),h=0;for(let f of r)c.set(f.attributes[l].array,h),h+=f.attributes[l].array.length;i.setAttribute(l,new ae(c,n[l][0]))}let a=0,o=0;for(let l of r){let c=l.index.array;for(let h=0;h<c.length;h++)s[a++]=c[h]+o;o+=l.attributes.position.count}return i.setIndex(new ae(s,1)),i}var wa={uT:{value:0},uN:{value:null}};function ty(){let t=new Uint8Array(262144);for(let i=0;i<256;i++)for(let n=0;n<256;n++){let s=n/256,a=i/256,o=Di(s*8,a*8,4,8),l=1-Math.abs(Di(s*6+3,a*6,4,6)*2-1)*2.2,c=(n+i*256)*4;t[c]=255*o,t[c+1]=255*oe(l),t[c+2]=255*Ve(s*64,a*64,64),t[c+3]=255}let e=new Ji(t,256,256);return e.wrapS=e.wrapT=Hs,e.magFilter=ai,e.minFilter=Tn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function ql(r=0){wa.uN.value||(wa.uN.value=ty());let t=new _e({vertexColors:!0,side:Oi,roughness:1,metalness:1,envMapIntensity:1}),e=t.userData.u={uDis:{value:0},uFlash:{value:new xt(0,0,0)},uGlow:{value:r}};return t.onBeforeCompile=i=>{Object.assign(i.uniforms,wa,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aMat; varying vec4 vMat; varying vec3 vB; uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=aMat; vB=position; transformed+=vec3(sin(uT*3.+position.y*9.+position.x*5.),0.,cos(uT*2.3+position.y*8.+position.z*4.))*aMat.w;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec4 vMat; varying vec3 vB; uniform sampler2D uN; uniform float uDis,uGlow,uT; uniform vec3 uFlash;
      vec4 triN(vec3 p,vec3 n){ vec3 w=pow(abs(n),vec3(4.)); w/=(w.x+w.y+w.z); return texture2D(uN,p.zy)*w.x+texture2D(uN,p.xz)*w.y+texture2D(uN,p.xy)*w.z; }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
      vec3 bn=normalize(cross(dFdx(vB),dFdy(vB))); vec4 dt=triN(vB*2.6,bn); vec4 dt2=triN(vB*9.,bn); float ds=dt.r*.65+dt2.b*.35; if(uDis>0.&&ds<uDis*1.05) discard;`).replace("#include <color_fragment>",`#include <color_fragment>
      diffuseColor.rgb*=.55+.75*dt.r; diffuseColor.rgb*=1.-.38*dt.g*(1.-vMat.y);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(vMat.x+(dt2.r-.5)*.35,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=vMat.y;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      { float hh=(dt.r*.5+dt.g*.5+dt2.r*.35)*mix(.0075,.0035,smoothstep(.7,.9,vMat.x)); vec3 sp=-vViewPosition; vec3 sx=dFdx(sp),sy=dFdy(sp); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dd=dot(sx,r1); float hx=dFdx(hh),hy=dFdy(hh); vec3 gr=sign(dd)*(hx*r1+hy*r2); normal=normalize(abs(dd)*normal-gr*clamp(1.6-length(sp)*.06,0.,1.)); }`).replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=vColor.rgb*vMat.z*vec3(4.2,2.6,2.6)+uFlash;
      if(uGlow>0.) totalEmissiveRadiance+=vec3(1.,.28,.05)*smoothstep(.62,.95,dt.g)*uGlow*vMat.y*(.7+.3*sin(uT*2.+vB.y*4.));
      if(uDis>0.) totalEmissiveRadiance+=vec3(3.,.7,.12)*smoothstep(.12,0.,ds-uDis*1.05);`)},t.customProgramCacheKey=()=>"char",t}var ey=r=>[r("L",1),r("R",-1)].flat(),dn=(r,t,e=6)=>new bi(r,t,e).translate(0,t/2,0),_d=4403231,Md=2760470,mr=4866608;var iy=1776153;function vs(r,t,e,i,n=e,s=e){let{ua:a,fa:o,ul:l,ll:c}=r;return ey((h,f)=>[{b:"arm"+h,at:[0,0,0],r:[.062*t,.075*t,.066*t],c:e,m:i,k:.06},{b:"arm"+h,at:[0,-.03,0],to:[0,-a,0],r:.047*t,r2:.037*t,c:e,m:i,k:.04},{b:"arm"+h,at:[0,-a*.5,.02*t],r:[.036*t,.085,.036*t],c:e,m:i,k:.03},{b:"arm"+h,at:[0,-a*.5,-.022*t],r:[.034*t,.09,.03*t],c:e,m:i,k:.03},{b:"fore"+h,at:[0,0,0],to:[0,-o,0],r:.04*t,r2:.024*t,c:n,m:i,k:.03},{b:"fore"+h,at:[f*.008,-.075,.004],r:[.044*t,.09,.04*t],c:e,m:i,k:.03},{b:"hand"+h,at:[0,-.045,0],r:[.02*Math.max(1,t*.9),.05,.04*Math.max(1,t*.9)],c:n,m:i,k:.02},{b:"thigh"+h,at:[0,0,0],to:[0,-l,0],r:.086*t,r2:.052*t,c:e,m:i,k:.05},{b:"thigh"+h,at:[0,-l*.4,.025],r:[.058*t,.15,.05*t],c:e,m:i,k:.04},{b:"shin"+h,at:[0,0,0],to:[0,-c,0],r:.05*t,r2:.031*t,c:e,m:i,k:.03},{b:"shin"+h,at:[0,-.12,-.026],r:[.044*t,.11,.04*t],c:e,m:i,k:.03},{b:"foot"+h,at:[0,-.045,-.04],to:[0,-.065,.13],r:.043,r2:.032,c:s,m:i,k:.03}])}function _s(r,t,e,i,n=1){return[{b:"hips",at:[0,0,0],r:[.145*r,.1,.11*t],c:e,m:i,k:.06},{b:"spine",at:[0,-.03,0],to:[0,.16,0],r:.098*t*n,r2:.108*t*n,c:e,m:i,k:.07},{b:"spine",at:[0,.05,0],r:[.125*r*n,.12,.085*t],c:e,m:i,k:.07},{b:"chest",at:[0,.07,-.01],r:[.172*r,.17,.118*t],c:e,m:i,k:.07},{b:"chest",at:[.08*r,.09,.075*t],r:[.082*r,.058,.042*t],c:e,m:i,k:.025},{b:"chest",at:[-.08*r,.09,.075*t],r:[.082*r,.058,.042*t],c:e,m:i,k:.025},{b:"chest",at:[0,.2,-.025],to:[.15*r,.165,-.02],r:.048,r2:.05,c:e,m:i,k:.05},{b:"chest",at:[0,.2,-.025],to:[-.15*r,.165,-.02],r:.048,r2:.05,c:e,m:i,k:.05},{b:"neck",at:[0,-.08,-.005],to:[0,.09,.012],r:.058,r2:.047,c:e,m:i,k:.04}]}function gr(r,t,e,i=[.6,0,0,0],n=0){let s=[];for(let a of["L","R"])for(let o=0;o<5;o++){let l=o===4,c=l?.03:-.03+o*.02,h=l?-.8:-.12+o*.08,f=a==="L"?-1:1,u=new Xr(.0095,e*.5,2,5),d=l?-.035:-.085;s.push(Be(r,u,"hand"+a,{at:[f*.006,d-e*.25,c-Math.sin(h)*e*.28],rot:[h,0,f*.25],c:t,m:i})),s.push(Be(r,u,"hand"+a,{at:[f*.03,d-e*.66,c-Math.sin(h)*e*.7],rot:[h,0,f*.6],c:t,m:i,sc:[.85,.85,.85]})),n&&s.push(Be(r,dn(.0095,n,5),"hand"+a,{at:[f*.048,d-e*.9,c-Math.sin(h)*e*.95],rot:[Math.PI+h,0,f*.9],c:1380623,m:[.35,.2,0,0]}))}return s}function Ea(r,t,{big:e=1,eye:i=16714244,jaw:n=1,ear:s=1,m:a=[.55,0,0,0]}={}){let l=[{b:"head",at:[0,.095,-.012],r:[.076,.092,.094],c:t,m:a,k:.02},{b:"head",at:[0,.045,.03],r:[.056,.075,.056],c:t,m:a,k:.02},{b:"head",at:[-.045,.088,.072],to:[.045,.088,.072],r:.016,c:t,m:a,k:.025},{b:"head",at:[.046,.04,.052],r:[.017,.014,.024],c:t,m:a,k:.02},{b:"head",at:[-.046,.04,.052],r:[.017,.014,.024],c:t,m:a,k:.02},{b:"head",at:[0,.062,.082],to:[0,.036,.097],r:.009,r2:.013,c:t,m:a,k:.012},{b:"neck",at:[0,0,0],to:[0,.1,.01],r:.05,r2:.046,c:t,m:a,k:.03},{b:"jaw",at:[.03,-.045*n,.015],to:[.008,-.075*n,.06],r:.015,r2:.013,c:t,m:a,k:.02},{b:"jaw",at:[-.03,-.045*n,.015],to:[-.008,-.075*n,.06],r:.015,r2:.013,c:t,m:a,k:.02},{b:"head",at:[.031,.066,.092],r:[.02,.015,.018],sub:1,k:.012},{b:"head",at:[-.031,.066,.092],r:[.02,.015,.018],sub:1,k:.012},{b:"head",at:[0,-.022*n,.09],r:[.028,.032*n,.045],sub:1,k:.01},{b:"head",at:[.056,.01,.062],r:[.014,.03,.022],sub:1,k:.02},{b:"head",at:[-.056,.01,.062],r:[.014,.03,.022],sub:1,k:.02}],c=[ri(r,l,.0085*e)];for(let h of[1,-1])c.push(Be(r,new _i(.0095,8,6),"head",{at:[h*.031,.066,.083],c:i,m:[.3,0,1,0]})),c.push(Be(r,dn(.022,.1*s,5),"head",{at:[h*.068,.055,-.01],rot:[-.35,0,-h*.75],sc:[.45,1,1],c:t,m:a}));for(let h=0;h<9;h++){let f=(h-4)/4,u=Math.abs(h-4)===2;c.push(Be(r,dn(.0042,u?.032:.016,4),"head",{at:[f*.026,.009,.088-f*f*.02],rot:[Math.PI,0,0],c:12103056,m:[.35,0,0,0]})),c.push(Be(r,dn(.004,u?.022:.013,4),"jaw",{at:[f*.022,-.068*n,.07-f*f*.02],c:12103056,m:[.35,0,0,0]}))}return c}var Fh=(r,t,e=.006)=>(i,n,s)=>n>r&&n<t?e*Math.sin((n-Math.abs(i)*.55)*125)*De(r,r+.05,n)*De(t,t-.06,n)*De(.24,.16,Math.abs(i)):0,Yn={sh:.19,ua:.285,fa:.265,hw:.095,ul:.42,ll:.41},Ad={hero(){let r={...Yn,sh:.212},t=Cn(r),e=[.55,0,0,0],i=[.8,0,0,0],n=[.6,.8,0,0],s=[],a=[..._s(1.18,1.24,_d,e),...vs(r,1.3,_d,e,Md)];a.forEach(c=>{/thigh/.test(c.b)&&(c.c=iy,c.m=i),/shin|foot/.test(c.b)&&(c.c=Md,c.m=[.45,0,0,0],c.r>0&&/shin/.test(c.b)&&(c.r*=1.15,c.r2*=1.35))});for(let c of["L","R"])a.push({b:"shin"+c,at:[0,-.04,0],to:[0,-.1,0],r:.066,c:4928802,m:e,k:.01},{b:"fore"+c,at:[0,-.06,0],to:[0,-.21,0],r:.053,r2:.043,c:4862496,m:e,k:.01},{b:"shin"+c,at:[0,.02,.045],r:[.045,.065,.025],c:3814962,m:[.45,.6,0,0],k:.01});a.push({b:"hips",at:[0,.06,0],r:[.168,.035,.14],c:2299920,m:e,k:.008},{b:"spine",at:[0,.09,0],r:[.152,.025,.132],c:2299920,m:e,k:.008},{b:"chest",at:[0,.16,0],r:[.13,.06,.11],c:1644309,m:i,k:.03}),s.push(ri(t,a,.0145)),s.push(ri(t,[{b:"head",at:[0,.085,0],r:[.068,.1,.085],c:10846826,k:.02},{b:"head",at:[0,.02,.035],r:[.05,.06,.05],c:8282189,k:.03},{b:"head",at:[0,.06,.085],to:[0,.035,.1],r:.009,r2:.013,c:10846826,k:.01},{b:"head",at:[-.04,.085,.075],to:[.04,.085,.075],r:.012,c:7164224,k:.02},{b:"neck",at:[0,0,0],to:[0,.09,.01],r:.062,c:1644309,m:i},{b:"head",at:[.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01},{b:"head",at:[-.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01}],.009)),s.push(ri(t,[{b:"head",at:[0,.088,.004],r:[.112,.142,.142],c:mr,m:i,k:.05},{b:"head",at:[0,.2,.02],to:[0,.235,-.1],r:.055,r2:.028,c:mr,m:i,k:.08},{b:"head",at:[0,.06,-.09],to:[0,-.08,-.1],r:.075,r2:.1,c:mr,m:i,k:.08},{b:"neck",at:[.05,-.03,-.02],to:[.165,-.085,-.01],r:.085,r2:.05,c:mr,m:i,k:.07},{b:"neck",at:[-.05,-.03,-.02],to:[-.165,-.085,-.01],r:.085,r2:.05,c:mr,m:i,k:.07},{b:"neck",at:[0,-.06,-.07],r:[.17,.1,.085],c:mr,m:i,k:.07},{b:"head",at:[0,.058,.15],r:[.064,.098,.1],sub:1,k:.012},{b:"head",at:[0,.075,.012],r:[.084,.114,.112],sub:1,k:.01}],.0115,(c,h,f)=>.0025*Math.sin(h*52+Math.abs(c)*34)));let o=[0,1,2].map(c=>({b:"armR",at:[-.018-c*.012,.055-c*.045,0],r:[.092-c*.004,.05,.1-c*.004],c:5000008,m:n,k:.012}));s.push(ri(t,[...o,{b:"armR",at:[.03,-.06,0],r:[.075,.09,.08],sub:1,k:.01}],.011)),s.push(ri(t,[{b:"armL",at:[.012,.03,0],r:[.074,.055,.082],c:3877404,m:e,k:.01}],.013)),s.push(Pn(t,{y:.06,rx:.178,rz:.155,len:.66,n:7,from:.4,to:Math.PI*2-.4,c:3351578,flare:.62,seed:3,flutter:.6,jag:.16}),Pn(t,{bone:"chest",y:.19,rx:.2,rz:.145,len:.36,n:7,from:1.3,to:5,c:4866608,flare:.28,seed:8,legs:0,flutter:.7,jag:.4}));let l=new ci(.185,.014,5,28).scale(1,1.25,.8);s.push(Be(t,l,"chest",{at:[0,0,0],rot:[0,Math.PI/2*0+0,.75],sc:[1,1,1],c:7035448,m:e})),s.push(Be(t,new Se(.2,.2,.1,2,2,2),"hips",{at:[.2,0,-.02],rot:[0,1.35,.08],c:5984820,m:i})),s.push(Be(t,new Se(.21,.1,.11),"hips",{at:[.205,.06,-.02],rot:[0,1.35,.08],c:4998187,m:i}));for(let[c,h]of[[-.09,.12],[-.05,.13],[.1,.1],[-.12,.02]])s.push(Be(t,new Se(.045,.07,.035),"chest",{at:[c,h-.05,.118],rot:[-.15,0,.15],c:3352090,m:e}));for(let c of[-.05,0,.05])s.push(Be(t,new xe(.011,.011,.055,8),"hips",{at:[c,.065,.142],c:c?9050642:10254906,m:[.4,.3,0,0]}));return s.push(...gr(t,1906450,.07)),{p:r,B:t,g:qn(s),h:1.85}},mara:()=>bd(5906203,2762276,1380365,!0),cole:()=>bd(6119256,2894374,2759956,!1),thrall(){let r={...Yn,sh:.17,neckZ:.02},t=Cn(r),e=10327949,i=[.55,0,0,0],n=[],s=[..._s(.9,.8,e,i,.97).filter(a=>!(a.b==="chest"&&a.at[2]>.04)),...vs(r,.82,e,i,7224116)];s.forEach(a=>{/thigh|shin/.test(a.b)&&(a.c=2500138,a.m=[.9,0,0,0])}),s.push({b:"chest",at:[0,.05,-.02],r:[.172,.21,.122],c:2303531,m:[.92,0,0,0],k:.02},{b:"chest",at:[0,.12,.13],r:[.035,.15,.035],sub:1,k:.02});for(let a of["L","R"])s.push({b:"arm"+a,at:[0,.01,0],to:[0,-.24,0],r:.064,r2:.056,c:2303531,m:[.92,0,0,0],k:.02});return n.push(ri(t,s,.021,Fh(1.1,1.36,.004)),...Ea(t,11051672,{ear:.85,big:1.25}),...gr(t,8149584,.085,i,.03)),n.push(Pn(t,{bone:"hips",y:.09,rx:.142,rz:.115,len:.3,n:10,c:2303531,seed:5,legs:.5,flare:.12,jag:.7})),{p:r,B:t,g:qn(n),h:1.78}},ripper(){let r={...Yn,sh:.225,ua:.32,fa:.32,neckZ:.05,neck:.23},t=Cn(r),e=7828332,i=[.5,0,0,0],n=[],s=[..._s(1.28,1.25,e,i,.82),...vs(r,1.38,e,i,4859426)];s.push({b:"chest",at:[.1,.15,-.07],r:[.1,.09,.07],c:e,m:i,k:.06},{b:"chest",at:[-.1,.15,-.07],r:[.1,.09,.07],c:e,m:i,k:.06});for(let a=0;a<3;a++)for(let o of[1,-1])s.push({b:"spine",at:[o*.036,.13-a*.055,.092],r:[.032,.024,.02],c:e,m:i,k:.015});return n.push(ri(t,s,.0205,Fh(1.12,1.33,.007)),...Ea(t,8749176,{jaw:1.25,big:1.15}),...gr(t,4860454,.12,i,.06)),n.push(Pn(t,{y:.05,rx:.19,rz:.16,len:.55,n:8,c:1775895,seed:9})),{p:r,B:t,g:qn(n),h:1.9}},stalker(){let r={...Yn,sh:.19,ua:.34,fa:.36,ul:.44,ll:.43,neckZ:.07,neck:.22},t=Cn(r),e=5719615,i=[.42,0,0,0],n=[],s=[..._s(1.02,.95,e,i,.72),...vs(r,.98,e,i,3021592)];for(let a=0;a<7;a++)s.push({b:a<3?"spine":"chest",at:[0,a<3?.02+a*.06:-.02+(a-3)*.06,-.1-(a>2?.015:0)],r:[.014,.02,.03],c:3350556,m:i,k:.015});return n.push(ri(t,s,.019,Fh(1.14,1.4,.009)),...Ea(t,6968652,{jaw:1.4,ear:1.3,big:1.15}),...gr(t,3021592,.14,i,.075)),n.push(Pn(t,{y:.04,rx:.14,rz:.12,len:.38,n:6,c:1511951,seed:14,jag:.6})),{p:r,B:t,g:qn(n),h:1.85}},knight:()=>Sd(!1),warlord:()=>Sd(!0),husk(){let r=Yn,t=Cn(r),e=789776;return{p:r,B:t,g:qn([ri(t,[..._s(1,1,e,[1,0,0,0]),...vs(r,1.1,e,[1,0,0,0]),{b:"head",at:[0,.08,0],r:[.08,.11,.09],c:e,m:[1,0,0,0]}],.06),...[1,-1].map(i=>Be(t,new rs(.02),"head",{at:[i*.035,.075,.09],c:16716808,m:[.3,0,1.4,0]}))]),h:1.8}}};function bd(r,t,e,i){let n=i?{...Yn,sh:.165,hw:.09}:{...Yn,sh:.205},s=Cn(n),a=i?.9:1.15,o=[.6,0,0,0],l=[.9,0,0,0],c=i?11570034:10122332,h=[],f=[..._s(a,i?.95:1.12,r,o,i?.88:1),...vs(n,i?.93:1.15,r,o,c)];f.forEach(d=>{/thigh/.test(d.b)&&(d.c=t,d.m=l),/shin|foot/.test(d.b)&&(d.c=2037779,d.m=o,d.r>0&&(d.r2*=1.4)),/fore/.test(d.b)&&(d.c=r)}),f.push({b:"chest",at:[0,0,0],r:[.165*a,.13,.14],c:2369572,m:l,k:.012},{b:"hips",at:[0,.055,0],r:[.155*a,.03,.13],c:1511949,m:o,k:.008}),h.push(ri(s,f,.015));let u=[{b:"head",at:[0,.088,0],r:[.068,.1,.086],c,k:.02},{b:"head",at:[0,.015,.035],r:[.044,.052,.048],c:i?c:3811614,k:.03},{b:"head",at:[0,.06,.085],to:[0,.035,.097],r:.008,r2:.012,c,k:.01},{b:"neck",at:[0,-.03,0],to:[0,.09,.01],r:.05,c},{b:"head",at:[.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01},{b:"head",at:[-.03,.066,.09],r:[.014,.009,.014],sub:1,k:.01}];h.push(ri(s,u,.0095)),h.push(ri(s,[{b:"head",at:[0,.115,-.022],r:[.079,.098,.095],c:e,m:[.65,0,0,0],k:.03},...i?[{b:"head",at:[0,.06,-.075],to:[0,-.07,-.075],r:.066,r2:.035,c:e,m:[.65,0,0,0],k:.04}]:[],{b:"head",at:[0,.045,.1],r:[.068,.085,.085],sub:1,k:.02}],.011,(d,p,x)=>.004*Math.sin(d*160+x*60)));for(let d of[1,-1])h.push(Be(s,new _i(.009,6,5),"head",{at:[d*.03,.066,.078],c:1708560,m:[.1,0,0,0]}));return h.push(Be(s,new Se(.26*a,.34,.13,3,3,2),"chest",{at:[0,.03,-.19],c:2829606,m:l}),...gr(s,1841173,.07)),{p:n,B:s,g:qn(h),h:1.75}}function Sd(r){let t={...Yn,sh:.235,ua:.3,fa:.29,neck:.24},e=Cn(t),i=[.42,.92,0,0],n=r?3813932:3882047,s=r?12893358:8091247,a=[],o=(l,c)=>-.007*(((c*17+Math.abs(l)*5)%1+1)%1);a.push(ri(e,[..._s(1.36,1.42,n,i,.95),...vs(t,1.42,n,i)],r?.015:.0175,o));for(let l of["L","R"]){let c=l==="L"?1:-1;a.push(ri(e,[0,1,2,3].map(h=>({b:"arm"+l,at:[c*(0+h*.014),.085-h*.055,0],r:[.125-h*.008,.05,.125-h*.006],c:n,m:i,k:.004})),.014));for(let h=0;h<8;h++){let f=h/7*Math.PI-Math.PI/2;a.push(Be(e,dn(.017,r?.2:.11,5),"arm"+l,{at:[c*(.04+.05*Math.cos(f)),.1-h%2*.05,Math.sin(f)*.09],rot:[Math.sin(f)*.9,0,-c*(.35+.5*Math.cos(f))],c:n,m:i}))}for(let h=0;h<4;h++)a.push(Be(e,dn(.012,.08,4),"fore"+l,{at:[c*.04,-.05-h*.055,-.02],rot:[-.3,0,-c*1.1],c:n,m:i}));a.push(Be(e,dn(.03,.13,5),"shin"+l,{at:[0,-.02,.05],rot:[.7,0,0],c:n,m:i}))}if(r){a.push(...Ea(e,s,{jaw:1.5,ear:1.1,eye:16734740}));for(let[l,c,h]of[[.06,-.3,.26],[-.06,.3,.26],[.1,-.7,.2],[-.1,.7,.2],[0,0,.2]])a.push(Be(e,dn(.028,h,5),"head",{at:[l,.15,-.05],rot:[-.25,0,c],c:n,m:i}));a.push(Pn(e,{bone:"head",y:.14,rx:.085,rz:.1,len:.5,n:6,from:1.4,to:4.9,c:12169894,legs:0,seed:4,flutter:.7}));for(let l of[1,-1])a.push(Be(e,dn(.05,.42,5),"chest",{at:[l*.13,.2,-.12],rot:[-.5,0,-l*.35],c:n,m:i}))}else a.push(...Ea(e,s,{jaw:1.2})),a.push(ri(e,[{b:"head",at:[0,.1,-.018],r:[.09,.112,.108],c:n,m:i,k:.02},{b:"head",at:[0,.02,.1],r:[.075,.1,.08],sub:1,k:.01},{b:"head",at:[0,.09,-.01],r:[.074,.092,.092],sub:1,k:.005}],.011),Be(e,dn(.018,.13,4),"head",{at:[0,.2,-.01],sc:[.6,1,2.2],c:n,m:i}));return a.push(ri(e,[{b:"neck",at:[0,-.05,-.05],r:[.13,.08,.09],c:1511952,m:[1,0,0,0]}],.02,(l,c,h)=>.012*Ve(l*60+9,c*60+h*40+9))),a.push(Pn(e,{y:.05,rx:.2,rz:.17,len:.82,n:10,c:2755851,seed:21,flare:.35}),Pn(e,{bone:"chest",y:.14,rx:.22,rz:.17,len:1.15,n:7,from:1.9,to:4.4,c:1707790,seed:31,legs:0,flare:.7,flutter:1.6})),a.push(...gr(e,n,.11,i,.07)),{p:t,B:e,g:qn(a),h:1.95}}var ny={},Yl=Object.keys(Ad);function kh(r){return ny[r]||=Ad[r]()}var Sa=(r,t,e)=>new _e({color:r,roughness:t,metalness:e}),Je={wood:Sa(6175262,.6,0),steel:Sa(9277328,.32,.95),dark:Sa(1974049,.4,.8),red:Sa(4852744,.3,.4),tape:Sa(2762017,.9,0)},Ms=(r,t,e,i,n,s,a,o="z")=>{let l=new Lt(new xe(r,t,e,10),i);return o==="z"&&(l.rotation.x=Math.PI/2),l.position.set(n,s,a),l},Gi=(r,t,e,i,n,s,a,o=0)=>{let l=new Lt(new Se(r,t,e),i);return l.position.set(n,s,a),l.rotation.x=o,l};function zh(){let r=new ze;r.add(Ms(.014,.017,.62,Je.wood,0,0,.16),Ms(.018,.018,.12,Je.tape,0,0,-.02));let t=new Pi;t.moveTo(-.03,.035),t.lineTo(.045,.03),t.quadraticCurveTo(.05,-.04,.1,-.15),t.quadraticCurveTo(.02,-.2,-.12,-.17),t.quadraticCurveTo(-.045,-.09,-.03,-.03);let e=new Lt(new Bi(t,{depth:.012,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1}),Je.steel);return e.rotation.y=-Math.PI/2,e.position.set(.006,0,.41),r.add(e,Gi(.045,.05,.085,Je.steel,0,0,.42)),r.traverse(i=>i.castShadow=!0),r}function Ta(r){let t=new ze;return r==="shotgun"?t.add(Ms(.0135,.0135,.58,Je.dark,0,.035,.44),Ms(.0135,.0135,.5,Je.dark,0,.003,.4),Ms(.024,.024,.17,Je.wood,0,.003,.42),Gi(.042,.075,.22,Je.dark,0,.02,.07),Gi(.036,.06,.13,Je.wood,0,-.012,-.09,.35),Gi(.04,.1,.2,Je.wood,0,-.045,-.23,.2)):r==="carbine"?t.add(Ms(.011,.011,.4,Je.dark,0,.035,.52),Gi(.045,.055,.3,Je.dark,0,.03,.22),Gi(.045,.08,.24,Je.dark,0,.02,0),Gi(.028,.16,.05,Je.dark,0,-.09,.09,-.2),Gi(.03,.1,.04,Je.dark,0,-.05,-.06,.3),Gi(.036,.09,.2,Je.dark,0,0,-.22),Ms(.018,.018,.16,Je.dark,0,.085,.06),Gi(.02,.02,.06,Je.red,0,0,.4)):t.add(Gi(.028,.036,.19,Je.dark,0,.03,.06),Gi(.026,.1,.04,Je.wood,0,-.03,-.02,.25)),t.userData.muzzle=r==="shotgun"?.74:r==="carbine"?.73:.17,t.userData.fore=r==="shotgun"?.4:r==="carbine"?.3:0,t.traverse(e=>e.castShadow=!0),t}var sy=r=>{let t={};for(let e in r){let i=e.at(-1),n=e.slice(0,-1),s=i==="L"?n+"R":i==="R"?n+"L":e;t[s===e?e:s]=[r[e][0],-(r[e][1]||0),-(r[e][2]||0)]}return t},Ni=(r,t,e,i={})=>({dur:r,hit:t,keys:e,...i}),Hh=r=>({...r,keys:r.keys.map(([t,e])=>[t,sy(e)])}),wd=Ni(.52,[.24],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.5,0,-.3],foreR:[-.8,0,0],handR:[0,0,0],armL:[-.2,0,.4],foreL:[-.9,0,0]}],[.15,{spine:[-.1,-.45,0],chest:[-.1,-.6,0],armR:[-2.2,0,-.8],foreR:[-1.4,0,0],handR:[-.5,0,0]}],[.27,{spine:[.2,.4,0],chest:[.25,.6,0],armR:[-.9,0,.55],foreR:[-.15,0,0],handR:[.5,0,0],armL:[.4,0,.6],foreL:[-1.1,0,0]}],[.4,{spine:[.2,.45,0],chest:[.25,.65,0],armR:[-.5,0,.5],foreR:[-.3,0,0],handR:[.6,0,0]}],[.52,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],handR:[.3,0,0],armL:[-.2,0,.3],foreL:[-.8,0,0]}]],{push:3.4}),In={slash1:wd,slash2:Hh(wd),slash3:Ni(.68,[.3],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.6,0,-.3],foreR:[-1,0,0],armL:[-.6,0,.3],foreL:[-1,0,0]}],[.18,{spine:[-.15,0,0],chest:[-.25,0,0],armR:[-1.6,0,-1.3],foreR:[-1.2,0,0],armL:[-1.6,0,1.3],foreL:[-1.2,0,0],handR:[-.3,0,0],handL:[-.3,0,0]}],[.33,{spine:[.35,0,0],chest:[.35,0,0],armR:[-1.1,0,.75],foreR:[-.1,0,0],armL:[-1.1,0,-.75],foreL:[-.1,0,0],handR:[.5,0,0],handL:[.5,0,0]}],[.68,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]],{push:4.6}),heavy:Ni(.95,[.52],[[0,{spine:[0,0,0],chest:[0,0,0],armR:[-.6,0,0],foreR:[-1,0,0],armL:[-.6,0,0],foreL:[-1,0,0]}],[.34,{spine:[-.3,0,0],chest:[-.4,0,0],armR:[-3,0,-.2],foreR:[-1.1,0,0],armL:[-3,0,.2],foreL:[-1.1,0,0],handR:[-.6,0,0],handL:[-.6,0,0]}],[.55,{spine:[.55,0,0],chest:[.6,0,0],armR:[-.85,0,.1],foreR:[-.1,0,0],armL:[-.85,0,-.1],foreL:[-.1,0,0],handR:[.4,0,0],handL:[.4,0,0]}],[.72,{spine:[.55,0,0],chest:[.6,0,0],armR:[-.7,0,.1],armL:[-.7,0,-.1]}],[.95,{spine:[0,0,0],chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]],{push:4}),exec:Ni(1.15,[.28,.72],[[0,{chest:[0,0,0],armR:[-.6,0,0],foreR:[-1,0,0],armL:[-.6,0,0],foreL:[-1,0,0]}],[.16,{chest:[-.2,-.6,0],armR:[-1.4,0,-1.1],foreR:[-1.3,0,0]}],[.3,{chest:[.3,.6,0],armR:[-1.2,0,.6],foreR:[-.2,0,0],armL:[-1.2,0,.8],foreL:[-1.2,0,0]}],[.55,{chest:[-.4,.2,0],armL:[-2.9,0,.2],foreL:[-1,0,0],armR:[-.4,0,.2]}],[.75,{chest:[.7,-.3,0],armL:[-.8,0,-.4],foreL:[-.1,0,0]}],[1.15,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]]),parry:Ni(.42,[.05],[[0,{chest:[0,0,0],armR:[-1,0,.2],foreR:[-1.4,0,0],armL:[-1,0,-.2],foreL:[-1.4,0,0]}],[.1,{chest:[-.1,0,0],armR:[-1.5,0,.5],foreR:[-1.1,0,.3],armL:[-1.5,0,-.5],foreL:[-1.1,0,-.3]}],[.42,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0],armL:[-.4,0,.2],foreL:[-.8,0,0]}]]),throwIt:Ni(.6,[.3],[[0,{chest:[0,0,0],armR:[-.5,0,-.3],foreR:[-1,0,0]}],[.2,{chest:[-.1,-.6,0],armR:[-2.4,0,-.7],foreR:[-1.7,0,0]}],[.34,{chest:[.2,.5,0],armR:[-1.5,0,.2],foreR:[-.1,0,0]}],[.6,{chest:[0,0,0],armR:[-.4,0,-.2],foreR:[-.8,0,0]}]]),use:Ni(1.1,[.9],[[0,{chest:[.1,0,0],armR:[-.8,0,.3],foreR:[-1.5,0,0],armL:[-.8,0,-.3],foreL:[-1.5,0,0]}],[.5,{chest:[.35,.1,0],head:[.4,0,0],armR:[-.9,0,.5],foreR:[-1.3,0,0],armL:[-.7,0,-.2],foreL:[-1.6,0,0]}],[1.1,{chest:[.1,0,0],armR:[-.5,0,.1],foreR:[-1,0,0],armL:[-.5,0,-.1],foreL:[-1,0,0]}]]),hit:Ni(.4,[],[[0,{spine:[-.35,.25,0],chest:[-.4,.3,0],head:[.3,0,.2]}],[.4,{spine:[0,0,0],chest:[0,0,0],head:[0,0,0]}]]),clawR:Ni(1,[.52],[[0,{chest:[.2,0,0],armR:[-.6,0,-.3],foreR:[-.9,0,0]}],[.36,{spine:[-.1,-.4,0],chest:[-.2,-.6,0],armR:[-2.3,0,-1],foreR:[-1.2,0,0],jaw:[.5,0,0],head:[-.3,.3,0]}],[.54,{spine:[.3,.4,0],chest:[.4,.6,0],armR:[-.9,0,.6],foreR:[-.1,0,0],jaw:[.2,0,0],head:[-.2,-.3,0]}],[1,{spine:[.1,0,0],chest:[.2,0,0],armR:[-.6,0,-.2],foreR:[-.8,0,0],head:[0,0,0]}]],{push:3}),lunge:Ni(1.1,[.55],[[0,{chest:[.3,0,0],armR:[-.6,0,-.3],armL:[-.6,0,.3],foreR:[-1,0,0],foreL:[-1,0,0]}],[.38,{spine:[.3,0,0],chest:[-.4,0,0],armR:[.7,0,-.9],armL:[.7,0,.9],foreR:[-1.3,0,0],foreL:[-1.3,0,0],jaw:[.6,0,0],head:[-.4,0,0]}],[.58,{spine:[.5,0,0],chest:[.4,0,0],armR:[-1.6,0,.25],armL:[-1.6,0,-.25],foreR:[-.3,0,0],foreL:[-.3,0,0],head:[-.7,0,0]}],[1.1,{spine:[.2,0,0],chest:[.2,0,0],armR:[-.6,0,-.3],armL:[-.6,0,.3],foreR:[-.9,0,0],foreL:[-.9,0,0],head:[0,0,0],jaw:[.1,0,0]}]],{push:8.5}),sweep:Ni(1.7,[.95],[[0,{chest:[.05,0,0],armR:[-.3,0,-.3],foreR:[-.5,0,0]}],[.7,{spine:[0,-.5,0],chest:[-.1,-.8,0],armR:[-1.5,0,-1.4],foreR:[-.9,0,0],head:[0,.9,0],jaw:[.4,0,0]}],[.98,{spine:[.2,.5,0],chest:[.2,.8,0],armR:[-1.3,0,.6],foreR:[-.1,0,0],head:[0,-.8,0]}],[1.2,{spine:[.2,.5,0],chest:[.2,.8,0],armR:[-.9,0,.6]}],[1.7,{spine:[0,0,0],chest:[.05,0,0],armR:[-.3,0,-.3],foreR:[-.5,0,0],head:[0,0,0]}]],{push:3.6}),slam:Ni(2.1,[1.15],[[0,{chest:[.05,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.5,0,0],foreL:[-.5,0,0]}],[.85,{spine:[-.3,0,0],chest:[-.4,0,0],armR:[-2.9,0,-.3],armL:[-2.9,0,.3],foreR:[-.8,0,0],foreL:[-.8,0,0],head:[-.3,0,0],jaw:[.7,0,0]}],[1.17,{spine:[.7,0,0],chest:[.6,0,0],armR:[-.9,0,.1],armL:[-.9,0,-.1],foreR:[-.1,0,0],foreL:[-.1,0,0],head:[-.6,0,0]}],[1.55,{spine:[.7,0,0],chest:[.6,0,0],armR:[-.9,0,.1],armL:[-.9,0,-.1]}],[2.1,{spine:[0,0,0],chest:[.05,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.5,0,0],foreL:[-.5,0,0],head:[0,0,0],jaw:[0,0,0]}]]),roar:Ni(2,[.5],[[0,{chest:[.1,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3]}],[.5,{spine:[-.2,0,0],chest:[-.45,0,0],armR:[.3,0,-1.1],armL:[.3,0,1.1],foreR:[-.9,0,0],foreL:[-.9,0,0],head:[-.4,0,0],jaw:[.8,0,0]}],[1.5,{spine:[-.2,0,0],chest:[-.4,.1,0],armR:[.3,0,-1.1],armL:[.3,0,1.1],head:[-.35,.1,0],jaw:[.7,0,0]}],[2,{spine:[0,0,0],chest:[.1,0,0],armR:[-.3,0,-.3],armL:[-.3,0,.3],foreR:[-.6,0,0],foreL:[-.6,0,0],head:[0,0,0],jaw:[0,0,0]}]])};In.clawL=Hh(In.clawR);In.sweepL=Hh(In.sweep);var Bh=new Fe,Ed=new Fe,Td=new Bt,ry=W(),ay=W(),oy=W(),ly=W(),cy=W(),hy=W(),Oh=54,bs=class{constructor(t,e=1){let i=kh(t);this.kind=t,this.scale=e,this.K=i,this.h=i.h*e,this.bones=Cn(i.p);let n=i.B.map(s=>s.matrixWorld.clone().invert());this.root=new ze,this.body=new ze,this.root.add(this.body),this.root.scale.setScalar(e),this.mat=ql(t==="warlord"?1.2:0),this.u=this.mat.userData.u,this.mesh=new zr(i.g,this.mat),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.body.add(this.bones[0]),this.body.add(this.mesh),this.mesh.bind(new Hr(this.bones,n),new Bt),this.b=Object.fromEntries(Xl.map((s,a)=>[s,this.bones[a]])),this.cur=new Float32Array(Oh),this.tgt=new Float32Array(Oh),this.ph=Math.random()*6,this.hy=0,this.act=null,this.lean=0,this.fall=0,this.fallDir=1,this.t=Math.random()*10,this.aimW=0,this.style=t,this.drop=0}play(t,e={}){return this.act={tr:In[t],n:t,t:0,sp:e.speed||1,hits:0},this.act}set(t,e,i=0,n=0){let s=Rn[t]*3;this.tgt[s]=e,this.tgt[s+1]=i,this.tgt[s+2]=n}update(t,e){let i=this,n=i.K.p;i.t+=t;let s=e.speed||0,a=oe((s/i.scale-1.4)/3.6),o=oe(s/(.9*i.scale)),l=i.cr=de(i.cr||0,e.crouch||0,9,t),c=e.aim?1:0;i.aimW=de(i.aimW,c,14,t);let h=Ee(1.25,2.7,a)*i.scale,f=i.ph;i.ph+=s*t/h*Math.PI*2,i.step=Math.floor(i.ph/Math.PI)!==Math.floor(f/Math.PI)&&o>.3;let u=o*Ee(.42,.85,a)*(1-l*.25),d=Math.cos(e.rel||0),p=Math.sin(e.rel||0),x=Math.sin(i.ph),m=Math.cos(i.ph),g=o*Ee(.75,1.5,a),v=Math.sin(i.t*1.7)*.025;i.tgt.fill(0);let M=!["hero","mara","cole"].includes(i.style),_=i.style,w=_==="thrall"?.28:_==="ripper"?.42:_==="stalker"?.62:.04,S=(_==="ripper"?.35:_==="stalker"?.6:_==="thrall"?.15:.06)+a*.12+l*1.05;for(let[C,L,I,N]of[["L",1,x,m],["R",-1,-x,-m]]){let O=-I*u*d-S*(C==="L"?1.08:.92)-(l>.5&&o<.1?C==="L"?.35:-.15:0),z=g*Math.max(0,N*(d<-.3?-1:1))+S*1.75+(l>.5&&o<.1&&C==="R"?.35:0);i.set("thigh"+C,O,0,I*u*p*.8+L*(.07+(M?.06:.03)+l*.12)),i.set("shin"+C,z,0,0),i.set("foot"+C,oe(-(O+z),-.7,.5)+Math.max(0,-I)*o*.3,0,0)}let y=x*o*Ee(.1,.24,a)*d;if(i.set("hips",a*.12,-y*.6,0),i.set("spine",w*.5+a*.12*d+l*.3+v,y*.8,0),i.set("chest",w*.5+a*.08+l*.2+v,y*.8,0),i.set("neck",-w*.4-l*.22,0,0),i.set("head",-w*.45-a*.15-l*.22,oe(e.look||0,-.9,.9),_==="thrall"?Math.sin(i.t*.9)*.18:0),M){let C=e.alert?1:0;i.set("jaw",.12+C*.22+Math.sin(i.t*5)*.04);let L=_==="knight"||_==="warlord"?.4:.22;i.set("armL",x*u*.6-C*(_==="thrall"?1.1:.55)+Math.sin(i.t*1.3)*.06,0,L+(_==="ripper"?.3:0)),i.set("armR",-x*u*.6-C*(_==="thrall"?.9:.55)+Math.cos(i.t*1.1)*.06,0,-L-(_==="ripper"?.3:0)),i.set("foreL",-.35-C*.5-a*.3,0,0),i.set("foreR",-.35-C*.4-a*.3,0,0),i.set("handL",-.35,0,0),i.set("handR",-.35,0,0)}else{let C=Ee(.55,.95,a);i.set("armL",x*u*C+.08-l*.3,0,.2+a*.1),i.set("armR",-x*u*C+.08-l*.3,0,-.2-a*.1),i.set("foreL",-.3-a*1.05-l*.5,0,0),i.set("foreR",-.3-a*1.05-l*.5,0,0),i.set("handL",.75-a*.3,0,0),i.set("handR",.75-a*.3,0,0)}if(c){let C=e.pitch||0;i.set("spine",.06-C*.35+l*.15,-.18,0),i.set("chest",.05-C*.45+l*.1,-.32,0),i.set("neck",0,.2,0),i.set("head",.08-C*.15-l*.2,.28,-.12)}if(e.torch&&!c&&(i.set("armL",-.75,0,.1),i.set("foreL",-.75,0,0),i.set("handL",0,0,0)),e.cling&&(i.set("armL",-2.6,0,.9),i.set("armR",-1.7,0,-1.1),i.set("foreL",-.8,0,0),i.set("foreR",-1.1,0,0),i.set("thighL",-1.4,0,.9),i.set("thighR",-.8,0,-.9),i.set("shinL",1.7,0,0),i.set("shinR",1.4,0,0),i.set("neck",-.6,0,0),i.set("head",-.7,Math.sin(i.t)*.5,0)),e.air&&(i.set("armL",-1.5,0,.7),i.set("armR",-1.9,0,-.7),i.set("thighL",-1.2,0,.2),i.set("thighR",-.3,0,-.2),i.set("shinL",1.5,0,0),i.set("shinR",1,0,0),i.set("jaw",.7,0,0)),e.down&&(i.set("thighL",-1.5,0,.2),i.set("shinL",1.6,0,0),i.set("thighR",-.1,0,-.2),i.set("shinR",1.7,0,0),i.set("spine",.5,0,0),i.set("chest",.4,0,0),i.set("head",.5,0,0)),e.roll>0){i.set("spine",.8),i.set("chest",.7),i.set("head",.7);for(let[C,L]of[["L",1],["R",-1]])i.set("thigh"+C,-2,0,L*.1),i.set("shin"+C,2.1),i.set("arm"+C,-1.2,0,0),i.set("fore"+C,-1.6)}if(e.stag){let C=Math.sin(i.t*6)*.1;i.set("spine",.45,C,C),i.set("chest",.35,C,0),i.set("head",.5,0,C*2),i.set("armL",.15,0,.25),i.set("armR",.15,0,-.25)}if(i.act){let C=i.act;C.t+=t*C.sp;let L=C.tr;for(let I in L.map||(L.map=uy(L))){let N=L.map[I],O=N[0],z=N[0];for(let Z of N){if(Z[0]<=C.t)O=Z;else{z=Z;break}z=Z}let k=z[0]>O[0]?De(O[0],z[0],C.t):1;i.set(I,Ee(O[1][0],z[1][0],k),Ee(O[1][1]||0,z[1][1]||0,k),Ee(O[1][2]||0,z[1][2]||0,k))}C.t>=L.dur&&(i.act=null)}let b=1-Math.exp(-(i.act?28:e.roll?22:13)*t);for(let C=0;C<Oh;C++)i.cur[C]+=(i.tgt[C]-i.cur[C])*b;for(let C=0;C<18;C++)i.bones[C].rotation.set(i.cur[C*3],i.cur[C*3+1],i.cur[C*3+2]);let A=C=>{let L=i.cur[Rn["thigh"+C]*3],I=i.cur[Rn["shin"+C]*3];return n.ul*Math.cos(L)+n.ll*Math.cos(L+I)},R=Math.max(A("L"),A("R"));if(i.bones[0].position.y=R+.1+(e.cling||e.air?.2:0),i.fall=de(i.fall,e.dead?1:0,e.dead?5:8,t),i.body.rotation.x=-i.fall*1.5*i.fallDir+(e.rollA||0)+(e.air?.5:0)+(e.cling?-.2:0),i.body.position.y=i.fall*.12+(e.rollA?.1+.28*Math.sin((e.roll||0)*Math.PI):0),e.rollA){let C=e.rollA,L=.5;i.body.position.y+=L-L*Math.cos(C),i.body.position.z=-L*Math.sin(C)}else i.body.position.z=de(i.body.position.z,0,12,t)}ik(t,e,i,n=1){let s=this.b["arm"+t],a=this.b["fore"+t],o=this.b["hand"+t],l=this.K.p,c=this.scale,h=l.ua*c,f=(l.fa+.06)*c,u=ry.setFromMatrixPosition(s.matrixWorld),d=ay.copy(e).sub(u),p=oe(d.length(),.12,h+f-.005);d.normalize();let x=oe((h*h+p*p-f*f)/(2*h*p),-1,1),m=Math.sqrt(1-x*x),g=oy.copy(i).addScaledVector(d,-i.dot(d)).normalize(),v=ly.copy(u).addScaledVector(d,x*h).addScaledVector(g,m*h),M=(w,S,y)=>{let b=cy.copy(S).sub(y).normalize(),A=hy.copy(g).negate();A.addScaledVector(b,-A.dot(b)).normalize();let R=W().crossVectors(b,A);Td.makeBasis(R,b,A),Bh.setFromRotationMatrix(Td),w.parent.getWorldQuaternion(Ed),w.quaternion.slerp(Ed.invert().multiply(Bh),n),w.updateMatrixWorld(!0)},_=W().copy(u).addScaledVector(d,p);M(s,u,v),M(a,v,_),o.quaternion.slerp(Bh.identity(),n),o.updateMatrixWorld(!0)}world(t,e=W()){return e.setFromMatrixPosition(this.b[t].matrixWorld)}dispose(){this.mat.dispose(),this.mesh.skeleton.dispose()}};function uy(r){let t={};for(let[e,i]of r.keys)for(let n in i)(t[n]||=[]).push([e,i[n]]);return t}function Gh(r,t,e=1){let i=new bs(r,e);t(i),i.root.updateMatrixWorld(!0);let n=i.K.g,s=n.attributes.position,a=new Float32Array(s.count*3),o=W();for(let h=0;h<s.count;h++)o.fromBufferAttribute(s,h),i.mesh.applyBoneTransform(h,o),o.applyMatrix4(i.mesh.matrixWorld),a.set([o.x,o.y,o.z],h*3);let l=new ge;l.setAttribute("position",new ae(a,3)),l.setAttribute("color",n.attributes.color);let c=n.attributes.aMat.clone();for(let h=0;h<c.count;h++)c.setW(h,0);return l.setAttribute("aMat",c),l.setIndex(n.index),l.computeVertexNormals(),i.dispose(),l}var vt=Math.PI,Zl=class{constructor(t){this.g=t,this.scene=t.scene,this.cols=[],this.hash=new Map,this.B=new Vl(t.scene),this.R=dr(1897),this.fx=[],this.loot=[],this.grass=[],this.climbs=[],this.sacs=[],this.roofs=[],this.bodies=[],this.dyn=[],this.notes=[]}col(t,e,i,n,s=4,a={}){let o={x:t,z:e,hw:i/2,hd:n/2,y0:a.y0||0,y1:s,rot:a.rot||0,cs:Math.cos(a.rot||0),sn:Math.sin(a.rot||0),on:!0,thin:!!a.thin,o:a};return this.cols.push(o),this.reg(o),o}reg(t){let e=Math.abs(t.hw*t.cs)+Math.abs(t.hd*t.sn)+1,i=Math.abs(t.hw*t.sn)+Math.abs(t.hd*t.cs)+1;for(let n=Math.floor((t.x-e)/8);n<=Math.floor((t.x+e)/8);n++)for(let s=Math.floor((t.z-i)/8);s<=Math.floor((t.z+i)/8);s++){let a=n*1e3+s,o=this.hash.get(a);o||this.hash.set(a,o=[]),o.push(t)}}near(t,e){return this.hash.get(Math.floor(t/8)*1e3+Math.floor(e/8))||[]}loc(t,e,i){let n=e-t.x,s=i-t.z;return[n*t.cs-s*t.sn,n*t.sn+s*t.cs]}resolve(t,e,i=.45,n=1.7){let s=null;for(let a=0;a<2;a++)for(let o of this.near(t.x,t.z)){if(!o.on||t.y+i>=o.y1||t.y+n<=o.y0)continue;let[l,c]=this.loc(o,t.x,t.z),h=oe(l,-o.hw,o.hw),f=oe(c,-o.hd,o.hd),u=l-h,d=c-f,p=Math.hypot(u,d);if(p>=e)continue;if(p<1e-5){let v=o.hw-Math.abs(l),M=o.hd-Math.abs(c);v<M?(u=Math.sign(l)||1,d=0,p=-v):(d=Math.sign(c)||1,u=0,p=-M)}else u/=p,d/=p;let x=e-p,m=u*x,g=d*x;t.x+=m*o.cs+g*o.sn,t.z+=-m*o.sn+g*o.cs,s=o}return s}floor(t,e,i,n=.2){let s=t<-61.5&&Math.abs(e)>9?-12:0;for(let a of this.near(t,e)){if(!a.on||a.y1>i+.5||a.y1<=s)continue;let[o,l]=this.loc(a,t,e);Math.abs(o)<a.hw+n&&Math.abs(l)<a.hd+n&&(s=a.y1)}return s}ray(t,e,i=!1){let n=1,s=e.x-t.x,a=e.y-t.y,o=e.z-t.z,l=Math.hypot(s,o),c=Math.max(1,Math.ceil(l/6)),h=new Set;this.rayHit=null;for(let f=0;f<=c;f++)for(let u of this.near(t.x+s*f/c,t.z+o*f/c)){if(!u.on||h.has(u)||u.thin&&!i)continue;h.add(u);let[d,p]=this.loc(u,t.x,t.z),x=s*u.cs-o*u.sn,m=s*u.sn+o*u.cs,g=0,v=n,M=(_,w,S,y)=>{if(Math.abs(w)<1e-9)return _>=S&&_<=y;let b=(S-_)/w,A=(y-_)/w;return b>A&&([b,A]=[A,b]),g=Math.max(g,b),v=Math.min(v,A),g<=v};M(d,x,-u.hw,u.hw)&&M(p,m,-u.hd,u.hd)&&M(t.y,a,u.y0,u.y1)&&g<n&&g>0&&(n=g,this.rayHit=u)}return n}fire(t,e,i,n=1,s={}){let a=W(t,e,i);return this.fx.push({p:a,kind:"fire",s:n}),n>.5&&this.fx.push({p:a,kind:"ember",s:n}),s.smoke!==0&&n>.8&&this.fx.push({p:W(t,e+n,i),kind:"smoke",s:n*(s.smoke||1)}),this.g.light(W(t,e+.8*n+.3,i),16742954,26*n*n+10,9+6*n,.35)}flare(t,e,i=.06){let n=W(t,i,e);this.fx.push({p:n,kind:"red",s:1});let s=new Lt(new _i(.05,8,6),new Ge({color:new xt(5,.5,.3)}));return s.position.copy(n),this.scene.add(s),this.g.light(W(t,i+.45,e),16720916,24,15,.3)}lamp(t,e,i,n=1){let s=this.B;s.geo("metal",new xe(.06,.11,6.4,8),t,3.2,e,{c:3816768}),s.box("metal",t,0,e,.32,.5,.32,3356218);let a=Math.sin(i),o=Math.cos(i);s.box("metal",t+a*.7,6.3,e+o*.7,.07,.07,1.5,3816768,i),s.box("metal",t+a*1.5,6.2,e+o*1.5,.28,.13,.6,2763822,i),this.col(t,e,.3,.3,6),n&&(s.box("lit",t+a*1.5,6.17,e+o*1.5,.2,.04,.45,new xt(6,3.6,1.7),i),this.g.light(W(t+a*1.5,5.7,e+o*1.5),16756832,40*n,17,n<1?.7:.04))}building(t,e,i,n,s,a={}){let o=this.B,l=this.R,c=a.st||l.pick(["stone","brick","plaster","stone"]),h=new xt(16777215).multiplyScalar(l.range(.62,.95)),f=(t+i)/2,u=(e+n)/2,d=i-t,p=n-e;o.box(c,f,0,u,d,s,p,h),this.col(f,u,d,p,s);let x=h.clone().multiplyScalar(.85),m=3.7,g=Math.max(1,Math.floor((s-.6)/m));if(o.box("stone",f,s-.35,u,d+.7,.35,p+.7,x),o.box("stone",f,s,u,d+.2,.7,p+.2,x),o.box("stone",f,4.1,u,d+.36,.3,p+.36,x),a.pitch!==0&&l()<.55)for(let v=0;v<2;v++){let M=l.range(t+1,i-1),_=l.range(e+1,n-1);o.box("brick",M,s,_,1,2.4,.8,x)}for(let[v,M]of[["n",d],["s",d],["w",p],["e",p]]){if(a.faces&&!a.faces.includes(v))continue;let _=v==="n"||v==="s",w={n:vt,s:0,w:-vt/2,e:vt/2}[v],S=Math.sin(w),y=Math.cos(w),b=Math.max(1,Math.round(M/3.1)),A=M/b,R=(L,I,N,O)=>{let z=_?t+L:f+S*(d/2+N),k=_?u+y*(p/2+N):e+L;O(z,I,k)},C=(L,I,N,O,z,k,Z,q)=>R(I,N,O,(Q,at,_t)=>o.box(L,Q,at,_t,z,k,Z,q,w));for(let L of[.25,M-.25])C("stone",L,0,.1,.6,s,.3,x);for(let L=0;L<b;L++)for(let I=0;I<g;I++){let N=(L+.5)*A,O=I*m+(I?1:.5),z=I?1.15:Math.min(2,A-.9),k=I?2:2.7,Z=l();if(!I&&Z<.3){C("wood",N,.05,.04,1.2,2.5,.1,3945520),C("stone",N,0,.2,1.8,.16,.6,x),C("stone",N,2.6,.12,1.7,.3,.35,x);continue}let q=Z>.86;if(!q&&Z>.815&&I?C("lit",N,O,.02,z,k,.04,new xt(1.5,.72,.22).multiplyScalar(l.range(.4,1))):C("glass",N,O,.02,z,k,.04,16777215),C("stone",N,O-.16,.14,z+.4,.16,.34,x),C("stone",N,O+k,.1,z+.4,.26,.26,x),C("stone",N-z/2-.08,O,.07,.16,k,.18,x),C("stone",N+z/2+.08,O,.07,.16,k,.18,x),C("dark",N,O,.05,.06,k,.06,1382170),C("dark",N,O+k*.55,.05,z,.06,.06,1382170),q)for(let at=0;at<3;at++)R(N,O+.3+at*k*.3,.12,(_t,Ht,X)=>o.box("wood",_t,Ht,X,z+.3,.24,.05,9075304,w,0,l.range(-.2,.2)));!I&&!q&&l()<.4&&R(N,O+k+.25,.75,(at,_t,Ht)=>o.box("sheet",at,_t,Ht,z+.5,.04,1.5,l.pick([3873303,2240566,2961192]),w,.32))}}a.fire&&this.fire(a.fire[0],a.fire[1],a.fire[2],a.fire[3]||2.2)}car(t,e,i,n=3883336,s={}){let a=this.B,o=new Pi;o.moveTo(-2.15,.38),o.lineTo(-2.2,.82),o.quadraticCurveTo(-2.1,.98,-1.5,1),o.lineTo(-.95,1.44),o.quadraticCurveTo(-.2,1.52,.55,1.42),o.lineTo(1.15,.98),o.quadraticCurveTo(2,.92,2.15,.72),o.lineTo(2.18,.38),o.lineTo(1.75,.34),o.absarc(1.35,.34,.38,0,vt,!1),o.lineTo(-.95,.34),o.absarc(-1.35,.34,.38,0,vt,!1),o.lineTo(-2.15,.38);let l=this.carG||=(()=>{let d=new Bi(o,{depth:1.5,bevelEnabled:!0,bevelThickness:.13,bevelSize:.06,bevelSegments:3,curveSegments:8});d.translate(0,0,-.75),d.rotateY(-vt/2);let p=d.attributes.position;for(let m=0;m<p.count;m++)p.getY(m)>1&&p.setX(m,p.getX(m)*(1-(p.getY(m)-1)*.42));let x=d.attributes.uv;for(let m=0;m<x.count;m++)x.setXY(m,x.getX(m)*.3,x.getY(m)*.3);return d.computeVertexNormals(),d})(),c=s.flip?1.42:0,h=new Bt().makeRotationFromEuler(new je(0,i,s.flip?vt:0,"YXZ")).setPosition(t,c,e),f=(d,p,x,m,g,v,M=0,_=0,w=0)=>{let S=p.clone().applyMatrix4(new Bt().makeRotationFromEuler(new je(M,w,_)).setPosition(x,m,g)).applyMatrix4(h);S.boundingBox=null,a.add(d,S,new xt(v))};f("paint",l,0,0,0,n);let u=(d,p,x)=>new Se(d,p,x);for(let d of[1,-1]){f("glass",u(.03,.34,.85),d*.77,1.2,.1,16777215,0,d*.36),f("glass",u(.03,.33,.72),d*.77,1.2,-.76,16777215,0,d*.36);for(let p of[1.35,-1.35])f("dark",new xe(.34,.34,.24,16),d*.8,.34,p,855310,0,vt/2),f("metal",new xe(.19,.19,.26,10),d*.8,.34,p,7829367,0,vt/2);f("lit",u(.34,.13,.04),d*.58,.72,2.19,new xt(.08,.08,.08)),f("dark",u(.34,.12,.04),d*.58,.8,-2.24,5900294)}f("glass",u(1.32,.62,.03),0,1.19,.88,16777215,-.93),f("glass",u(1.28,.6,.03),0,1.2,-1.24,16777215,.98),f("dark",u(1.6,.16,.06),0,.48,2.2,1118740),this.col(t,e,1.8,4.4,s.flip?1.35:1,{rot:i}),s.flip||this.col(t,e,1.4,1.9,1.45,{rot:i}),s.fire&&this.fire(t,1,e,1.3)}truck(t,e,i,n=4869436){let s=this.B,a=new Bt().makeRotationY(i).setPosition(t,0,e),o=(h,f,u,d,p,x,m=0,g=0)=>{let v=f.clone().applyMatrix4(new Bt().makeRotationFromEuler(new je(m,0,g)).setPosition(u,d,p)).applyMatrix4(a);s.add(h,v,new xt(x))},l=(h,f,u)=>new Se(h,f,u);o("metal",((h,f)=>{let u=new Pi(h.map(x=>new et(...x))),d=new Bi(u,{depth:f-.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1});d.translate(0,0,-f/2+.05),d.rotateY(-vt/2);let p=d.attributes.uv;for(let x=0;x<p.count;x++)p.setXY(x,p.getX(x)*.3,p.getY(x)*.3);return d})([[-3,.8],[-3,2.5],[-2.6,2.75],[.6,2.75],[1.3,1.95],[2.9,1.75],[3.1,1.3],[3.05,.8]],2.3),0,0,0,n),o("dark",l(2,.35,5.6),0,.62,0,1381908),o("metal",l(1.1,.5,1.1),0,3,-1,n),o("metal",new xe(.04,.05,1.5,8),0,3.1,.2,2236962,vt/2),o("glass",l(1.9,.55,.04),0,2.36,.98,16777215,-.86),o("dark",l(1.3,.5,.1),0,1.35,3.1,1052688),o("dark",l(2.4,.25,.2),0,.85,3.15,1710616);for(let h of[1,-1]){o("glass",l(.03,.45,.8),h*1.17,2.2,.1,16777215);for(let f of[2.1,-.7,-2])o("dark",new xe(.56,.56,.36,18),h*1.05,.56,f,789516,0,vt/2),o("metal",new xe(.26,.26,.4,8),h*1.05,.56,f,n,0,vt/2);o("metal",l(.04,.6,1.1),h*1.18,1.6,-1.6,3948338),o("lit",l(.22,.18,.05),h*.85,1.45,3.12,new xt(.1,.1,.1))}this.col(t,e,2.5,6.3,2.7,{rot:i})}barrier(t,e,i,n=1){let s=this.barS||=(()=>{let a=new Pi([[-.32,0],[.32,0],[.32,.16],[.14,.42],[.1,.95],[-.1,.95],[-.14,.42],[-.32,.16]].map(c=>new et(...c))),o=new Bi(a,{depth:2.2,bevelEnabled:!1});o.translate(0,0,-1.1),o.rotateY(vt/2);let l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*.3,l.getY(c)*.3);return o})();this.B.geo("concrete",s,t,0,e,{ry:i,c:n?12724762:14211284}),this.col(t,e,2.2,.5,.95,{rot:i})}crate(t,e,i=.9,n=0,s=0,a=11049088){let o=this.B;o.box("wood",t,s,e,i,i,i,a,n);for(let l of[0,i-.1])o.box("wood",t,s+l,e,i+.06,.1,i+.06,7234388,n);this.col(t,e,i,i,s+i,{rot:n,y0:s})}barrel(t,e,i=7027242,n){this.B.geo("metal",new xe(.3,.3,.9,14),t,.45,e,{c:i});for(let s of[.02,.3,.6,.88])this.B.geo("metal",new ci(.3,.018,5,16),t,s,e,{rx:vt/2,c:4473924});this.col(t,e,.55,.55,.9),n&&this.fire(t,.8,e,.62,{smoke:0})}rubble(t,e,i,n,s="concrete"){let a=this.R;for(let o=0;o<n;o++){let l=a()*7,c=Math.sqrt(a())*i,h=a.range(.08,.42)*(1.2-c/i*.6);this.B.box(s,t+Math.cos(l)*c,-h*.2,e+Math.sin(l)*c,h*a.range(.8,2),h,h*a.range(.8,1.6),new xt(16777215).multiplyScalar(a.range(.4,.9)),a()*7,a.range(-.4,.4),a.range(-.4,.4))}}tree(t,e,i=7){let n=this.R,s=this.B,a=(o,l,c,h,f)=>{let u=o.clone().addScaledVector(l,c),d=new xe(h*.62,h,c,f>2?7:4),p=new Fe().setFromUnitVectors(W(0,1,0),l);if(d.applyMatrix4(new Bt().compose(o.clone().lerp(u,.5),p,W(1,1,1))),s.add("wood",d,new xt(4866104)),f)for(let x=0;x<(f>2?3:2);x++)a(u,l.clone().add(W(n.range(-.75,.75),n.range(-.1,.5),n.range(-.75,.75))).normalize(),c*n.range(.6,.8),h*.6,f-1)};a(W(t,-.1,e),W(n.range(-.1,.1),1,n.range(-.1,.1)).normalize(),i*.34,i*.032,4),this.col(t,e,.45,.45,5)}fenceTex(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.strokeStyle="#b5babd",e.lineWidth=5;for(let n=-1;n<3;n++)e.beginPath(),e.moveTo(n*64,0),e.lineTo(n*64+128,128),e.moveTo(n*64+128,0),e.lineTo(n*64,128),e.stroke();let i=new Mn(t);return i.wrapS=i.wrapT=1e3,i.anisotropy=8,i}fenceMesh(t,e=3.2){this.fMat||=new _e({map:this.fenceTex(),alphaTest:.32,side:2,roughness:.4,metalness:.8,color:10134182}),this.pMat||=new _e({color:7304826,roughness:.4,metalness:.85});let i=new ze,n=new li(t,e),s=n.attributes.uv;for(let l=0;l<4;l++)s.setXY(l,s.getX(l)*t/.32,s.getY(l)*e/.32);let a=new Lt(n,this.fMat);a.position.y=e/2,a.castShadow=!0,i.add(a);let o=Math.max(1,Math.round(t/3));for(let l=0;l<=o;l++){let c=new Lt(new xe(.045,.045,e+.1,8),this.pMat);c.position.set(-t/2+t*l/o,e/2,0),c.castShadow=!0;let h=new Lt(new xe(.03,.03,.7,6),this.pMat);h.position.set(-t/2+t*l/o,e+.28,.2),h.rotation.x=.65,i.add(c,h)}for(let l of[.1,e]){let c=new Lt(new xe(.03,.03,t,6),this.pMat);c.rotation.z=vt/2,c.position.y=l,i.add(c)}return i.add(this.wire(t,e+.45,.22)),ys(i)}wire(t,e,i){let n=[],s=t*9|0;for(let o=0;o<=s;o++){let l=o*.9;n.push(W(-t/2+t*o/s,e+Math.sin(l)*i,.25+Math.cos(l)*i))}return new Lt(new kn(new Sn(n),s*2,.011,3),this.pMat||=new _e({color:7304826,roughness:.4,metalness:.85}))}sign(t,e,i,n,s,a,o,l="#1d3a2c",c="#d8d8c8",h=0){let f=document.createElement("canvas");f.width=512,f.height=Math.round(512*a/s);let u=f.getContext("2d");u.fillStyle=l,u.fillRect(0,0,512,f.height),u.strokeStyle=c,u.lineWidth=6,u.strokeRect(8,8,496,f.height-16),u.fillStyle=c;let d=t.split(`
`);u.textAlign="center",u.textBaseline="middle";let p=Math.min(f.height/d.length*.62,900/Math.max(...d.map(g=>g.length)));u.font=`700 ${p}px "Bahnschrift Condensed","Arial Narrow",Impact,sans-serif`,d.forEach((g,v)=>u.fillText(g,256,f.height*(v+.5)/d.length));for(let g=0;g<500;g++)u.fillStyle=`rgba(20,14,10,${Math.random()*.3})`,u.fillRect(Math.random()*512,Math.random()*f.height,Math.random()*14,Math.random()*22);let x=new Mn(f);x.colorSpace="srgb",x.anisotropy=8;let m=new Lt(new li(s,a),h?new Ge({map:x,side:2,color:new xt(h,h,h)}):new _e({map:x,roughness:.5,side:2}));return m.position.set(e,i,n),m.rotation.y=o,this.scene.add(m),m}ground(t,e,i,n,s,a={}){let o=n-e,l=s-i,c=new li(o,l,1,1).rotateX(-vt/2),h=yd(t,a),f=c.attributes.uv,u=c.attributes.position;c.translate((e+n)/2,a.y||0,(i+s)/2);for(let p=0;p<4;p++)f.setXY(p,u.getX(p)/h.userData.m,-u.getZ(p)/h.userData.m);let d=new Lt(c,h);d.receiveShadow=!0,d.layers.set(1),this.scene.add(d)}addLoot(t,e,i,n="crate",s=0,a=0){let o=new ze;o.position.set(t,a,e),o.rotation.y=s;let l=(u,d,p,x,m,g,v,M)=>{let _=new Lt(new Se(d,p,x),(this.lm||={})[u+M]||=new _e({map:Ke[u]?.map,normalMap:Ke[u]?.normalMap,color:M,roughness:.7,metalness:u==="metal"?.5:0}));return _.position.set(m,g,v),_.castShadow=_.receiveShadow=!0,o.add(_),_},c,h={crate:[.8,.5,.5],locker:[.6,1.7,.45],ammo:[.7,.36,.4],bag:[.6,.4,.4],shelf:[.7,.5,.4]}[n];if(n==="locker")l("metal",.6,1.7,.4,0,.85,0,6978160),c=l("metal",.56,1.6,.04,0,.85,.22,8162432);else{let u={crate:11575428,ammo:6054470,bag:5918776,shelf:12630184}[n],d=n==="crate"||n==="shelf"?"wood":"metal";l(d,h[0],h[1]*.78,h[2],0,h[1]*.39,0,u),c=l(d,h[0]+.04,h[1]*.24,h[2]+.04,0,h[1]*.88,0,u)}this.scene.add(o);let f={x:t,y:a,z:e,g:o,lid:c,type:n,zone:i,open:!1,ry:s};return n!=="shelf"&&this.col(t,e,h[0],h[2],a+h[1],{rot:s,y0:a}),this.loot.push(f),f}ladder(t,e,i,n,s,a,o){let l=this.B,c=Math.cos(i)*.24,h=-Math.sin(i)*.24;for(let f of[1,-1])l.box("metal",t+c*f,n,e+h*f,.05,s-n+.9,.05,9075258,i);for(let f=n+.3;f<s;f+=.32)l.box("metal",t,f,e,.5,.035,.035,9075258,i);this.climbs.push({x:t,z:e,y0:n,y1:s,tx:a,tz:o,ry:i})}build(){let t=this.B,e=this.R,i=this.g;this.ground("asphalt",-62,-7,60,7,{line:2}),this.ground("asphalt",-7,7,7,62,{line:1}),this.ground("asphalt",-7,-70,7,-7,{line:1}),this.ground("flag",-10,-70,-7,-7),this.ground("flag",7,-70,10,-7),this.ground("flag",-10,7,-7,42),this.ground("flag",7,7,10,42),this.ground("flag",-62,7,-10,10),this.ground("flag",10,7,60,10),this.ground("flag",-62,-10,-10,-7),this.ground("flag",10,-10,60,-7),this.ground("cobble",-62,-100,-10,-10),this.ground("ground",10,-100,62,-10,{wet:.8}),this.ground("flag",-10,-90,10,-70),this.ground("concrete",10,10,62,42),this.ground("ground",-62,10,-10,42,{wet:.9}),this.ground("ground",-110,42,-7,150,{wet:.85}),this.ground("ground",7,42,110,150,{wet:.85}),this.ground("ground",-7,62,7,150,{wet:.7}),this.ground("concrete",60,-8,134,8,{wet:1}),this.ground("flag",-16,-152,16,-90,{wet:.5}),this.ground("asphalt",-182,-8,-62,8,{line:2}),this.building(-20,-70,-10,-46,17,{faces:"es",fire:[-10.4,9.4,-61,2.4]}),this.building(-20,-40,-10,-10,15,{faces:"esn"}),this.building(-20,10,-10,22,13,{faces:"nes",st:"brick"}),this.building(-20,29,-10,42,16,{faces:"nes"}),this.building(10,-70,20,-51,19,{faces:"ws"}),this.building(10,-44,20,-10,14,{faces:"wsn",st:"brick"}),this.building(10,29,24,42,14,{faces:"wse"}),t.box("stone",-15,5,-43,10,6,6,12631216),t.geo("stone",new ci(2.7,.35,6,16,vt),-10,2.4,-43,{ry:vt/2}),t.geo("stone",new ci(2.7,.35,6,16,vt),-20,2.4,-43,{ry:vt/2}),this.col(-15,-43,10,6,11,{y0:5}),this.building(-60,-62,-48,-10,14,{faces:"e",st:"plaster"}),this.building(-48,-74,-20,-62,16,{faces:"s",st:"stone",fire:[-34,8,-61.6,1.8]}),this.building(-48,-22,-20,-10,12,{faces:"ns",st:"plaster"}),this.building(20,-74,60,-62,13,{faces:"s",st:"brick"}),this.building(50,-62,62,-10,15,{faces:"ws"}),this.building(20,-18,35,-10,9,{faces:"ns",st:"plaster"}),this.building(41,-18,50,-10,12,{faces:"nsw"}),this.building(56,10,74,44,13,{faces:"wn"}),this.building(60,-34,76,-8.4,17,{faces:"ws",st:"stone"}),this.building(60,8.4,76,11,17,{faces:"w",st:"stone"}),this.building(-46,-98,-30,-74,14,{faces:"es"}),this.building(30,-98,46,-74,15,{faces:"ws",fire:[30,13,-84,2.6]}),t.box("stone",-25,0,-91,12,5,1,10131084),this.col(-25,-91,12,1,5),t.box("stone",25,0,-91,12,5,1,10131084),this.col(25,-91,12,1,5),this.building(-46,-76,-20,-74,12,{faces:"s"}),this.building(20,-76,46,-74,12,{faces:"s"}),t.box("stone",-61.6,-.2,-40,1,1.4,64,10065290),this.col(-61.6,-40,1,64,1.2),this.col(-61.8,28,1,38,6),this.col(-109,96,1,110,6),this.col(109,96,1,110,6),this.col(0,149,220,1,6),this.col(-86,42,50,1,6),this.col(88,44,40,1,6);for(let[o,l,c,h]of[[-8.4,50,0,1],[8.4,36,0,.8],[-8.4,20,0,1],[8.4,-20,0,1],[-8.4,-34,0,.7],[8.4,-58,0,0],[-30,8.4,0,1],[30,-8.4,0,.8],[48,8.4,0,1],[-52,-8.4,0,0]])this.lamp(o,l,Math.abs(l)<9?l>0?vt:0:o>0?-vt/2:vt/2,h);let n=[3094077,5988192,4136218,2304042,6974050,2636350];for(let[o,l,c,h]of[[-5.4,38,.05,{}],[5.3,24,vt+.08,{}],[-5.2,14,.12,{}],[4.2,-16,2.6,{fire:1}],[-5.3,-24,-.04,{}],[5.4,-34,vt,{}],[-3.6,-50,.9,{flip:1}],[5.2,-55,vt-.2,{}],[-24,-4.8,1.5,{}],[-40,4.6,1.62,{}],[22,4.9,1.5,{}],[36,-3.6,1.1,{flip:1,fire:1}],[50,4,1.7,{}],[35,30,.4,{}],[-28,-50,.3,{}]])this.car(o,l,c,e.pick(n),h);for(let[o,l,c,h]of[[-3.2,-8.5,.1,1],[-.6,-8.8,-.05,0],[3.4,9,.2,1],[-14,-2,1.5,1],[-14.4,1.6,1.7,0],[14,-4.6,1.4,1],[14.2,2,1.6,1],[-5.4,58,0,1],[5.5,58.4,.1,0],[-9,-73,.3,1],[6,-72,-.2,0],[-54,5.6,1.6,1],[-54,-5.4,1.5,0]])this.barrier(o,l,c,h);for(let[o,l]of[[1.2,30],[-2,-5],[3.5,-42],[-46,1],[16,0],[-4,-80],[44,-2],[-32,-41],[2.4,56]])this.flare(o,l);for(let[o,l,c,h]of[[4,-62,4,46],[-7,-52,4,40],[-12,-77,5,50],[14,-80,6,60],[40,2,3,24],[-9,4,3,24],[-26,-57,4,34],[26,-22,3,24]])this.rubble(o,l,c,h,e.pick(["stone","concrete","brick"]));this.barrel(-9,-4,5913130,1),this.barrel(8.9,12,3820090,1),this.barrel(12,-47.5,5913130,1),this.sign(`CONTAINMENT ZONE
NO RETURN`,-9.6,3.4,9.2,3.4,1.2,vt*.75,"#7a1410","#e8d8c8"),this.sign("CATHEDRAL",9.4,3.2,-8.8,2.2,.7,-vt*.75+vt,"#1d3a2c"),this.truck(-34,20,.5),this.truck(-54,30,2.8,5264450);for(let[o,l,c]of[[-28,34,0],[-45,34,.1]]){let h=new Pi([[-2.6,0],[2.6,0],[2.4,1.7],[0,2.9],[-2.4,1.7]].map(d=>new et(...d))),f=new Bi(h,{depth:6,bevelEnabled:!1});f.translate(0,0,-3);let u=f.attributes.uv;for(let d=0;d<u.count;d++)u.setXY(d,u.getX(d)*.25,u.getY(d)*.25);this.B.geo("sheet",f,o,0,l,{ry:c,c:4869690}),this.col(o,l,5,6,2.6,{rot:c})}for(let[o,l,c]of[[-40,26,1],[-39,27,.8],[-24,27,1],[-48,14,.9],[-22,40,.9]])this.crate(o,l,c,e()*3);this.barrel(-36,28,4869690,1);for(let[o,l,c]of[[-24,11.4,0],[-27,11.5,.1],[-54,11.4,0],[-57,11.6,.1],[-30,41,0],[-34,41.2,.1],[-50,41,0],[-54,41,.1]])this.barrier(o,l,c,e()<.4);let s=(o,l,c,h,f=4.2,u=0)=>{t.box("plaster",o,u,l,c,f-u,h,10463386),this.col(o,l,c,h,f,{y0:u})};s(10.15,13,.3,6),s(10.15,24.2,.3,4),s(10.15,19.1,.3,6.2,4.2,2.7),s(17,10.15,14,.3),s(17,26,14,.3),s(23.85,14,.3,8),s(23.85,24.2,.3,4),s(23.85,20.1,.3,4.2,4.2,2.5),t.box("concrete",17,4.2,18,14.6,.5,16.6,9079430),this.col(17,18,14.6,16.6,4.7,{y0:4.2}),t.box("sheet",9.4,2.75,19,1.8,.06,7,2381900,0,0,.2),this.sign("PHARMACY",9.92,3.6,19,5,.8,-vt/2,"#0f3a32","#cfe8d8",.8);for(let o of[13,16.4,22.2]){t.box("metal",16.5,0,o,7.4,.1,.55,8027256);for(let c=0;c<4;c++){t.box("metal",16.5,.1+c*.55,o,7.4,.04,.5,9079944);for(let h=0;h<15;h++)e()<.55&&t.box("dark",13.1+h*.48,.14+c*.55,o+e.range(-.1,.1),e.range(.14,.32),e.range(.14,.34),.2,e.pick([11022886,12104868,2775668,9075258,3828308]),e.range(-.3,.3))}for(let c of[-1,1])t.box("metal",16.5+c*7.4/2,0,o,.06,2.2,.5,6974568);this.col(16.5,o,7.4,.55,2.2)}t.box("lit",16,4.05,18.5,2,.06,.2,new xt(3,3.2,2.6)),this.g.light(W(16,3.6,18.5),14674120,16,11,.25),this.roofs.push([10,10,24,26]),t.box("metal",38,4.3,26,12,.5,8,11577496);for(let[o,l]of[[33,23],[43,23],[33,29],[43,29]])t.box("metal",o,0,l,.35,4.3,.35,9079430),this.col(o,l,.4,.4,4.3);for(let o of[36,40])t.box("paint",o,0,26,.8,1.7,.5,8003094),t.box("glass",o,1.1,26.27,.5,.35,.03),this.col(o,26,.8,.5,1.7);this.sign("FUEL",38,4.55,21.95,3,.5,vt,"#7a1410","#fff",.7),this.building(26,34,50,44,5,{faces:"n",st:"concrete"});for(let o=0;o<5;o++)this.barrel(51+o%2*.7,14+o*.8,7027242);this.fire(47,.1,19,.9),this.car(28,17,2.4,5988192),t.box("metal",-34,4.4,-59.6,26,.2,4.4,6965818),this.col(-34,-59.6,26,4.4,4.6,{y0:4.3}),t.box("metal",-34,5.5,-57.45,26,.06,.06,5913130);for(let o=-47;o<=-21;o+=1)t.box("metal",o,4.6,-57.45,.04,.9,.04,5913130);for(let o=-46;o<-20;o+=6)t.box("metal",o,0,-57.6,.16,4.4,.16,5913130),this.col(o,-57.6,.2,.2,4.2);this.ladder(-22,-57.2,vt,0,4.6,-22,-58.6),this.crate(-24,-30,1.1,.2),this.crate(-24.2,-28.8,.9,.5),this.crate(-24,-30,.7,.5,1.1),this.crate(-44,-48,1.1,.1),this.crate(-43,-26,1,.8),this.barrel(-36,-40,5913130,1),this.lampW(-20.3,5,-30),this.lampW(-47.6,5,-44);for(let[o,l]of[[27,-32],[44,-28],[30,-54],[46,-56],[38,-42],[22,-46]])this.tree(o,l,e.range(6,9));for(let[o,l]of[[-24,60],[32,58],[-34,84],[36,96],[-28,112],[26,118],[52,70],[-56,64],[-50,104],[60,110]])this.tree(o,l,e.range(6,10));for(let o=0;o<7;o++)t.box("metal",34+o*1.6,0,-52,.07,2.6,.07,10134682),t.box("metal",34+o*1.6,0,-47,.07,2.6,.07,10134682),t.box("metal",34+o*1.6,2.6,-49.5,.07,.07,5,10134682);this.col(39,-52,10,.2,2.6,{thin:1}),this.col(39,-47,10,.2,2.6,{thin:1});for(let o=0;o<9;o++){let l=e.range(24,47),c=e.range(-58,-22);t.box("stone",l,-.1,c,.7,e.range(.7,1.2),.2,9079428,e.range(-.3,.3),e.range(-.15,.15)),this.col(l,c,.7,.25,1)}let a=(o,l,c,h,f,u=1)=>{for(let d=0;d<f;d++)this.grass.push([e.range(o,c),e.range(l,h),u*e.range(.6,1.2)])};this.tall=[[22,-40,34,-22],[36,-38,49,-20],[22,-60,33,-48],[-46,46,-24,58],[24,46,44,60],[-58,12,-44,24],[-45,-56,-36,-48]];for(let o of this.tall)a(...o,Math.round((o[2]-o[0])*(o[3]-o[1])*7),1.25);a(-70,44,-8,130,5200,.55),a(8,44,70,130,5200,.55),a(20,-62,50,-18,1800,.5),a(-60,11,-20,41,700,.45),this.compound(),this.metro(),this.cathedral(),this.bridge(),this.skyline(),this.corpses(),this.lootSpots(),this.grassMesh(),this.tris=t.build(),this.fxM=i.fires(this.fx.concat(...[[0,90],[-30,70],[30,70],[-20,-76],[20,-76],[0,20],[0,-30],[-30,4],[35,-40],[-34,-44],[-90,0],[-130,0],[0,50],[-40,26],[40,20]].map(([o,l])=>[{p:W(o,.7,l),kind:"mist",s:9}]))),this.nav()}lampW(t,e,i){this.B.box("metal",t,e,i,.5,.1,.1,3355443),this.B.box("lit",t,e-.12,i,.3,.06,.3,new xt(5,3,1.3)),this.g.light(W(t+(t<-30?.8:-.8),e-.3,i),16756832,30,16,.1)}compound(){let t=this.B;this.building(-14,90,14,100,5.2,{faces:"n",st:"brick"}),this.segs=[];let e=(h,f,u,d,p,x={})=>{let m=this.fenceMesh(d);m.position.set(f,0,u),m.rotation.y=p,this.scene.add(m);let g={n:h,x:f,z:u,L:d,ry:p,g:m,hp:260,max:260,lvl:0,gate:!!x.gate,nx:Math.sin(p),nz:Math.cos(p),boards:[],shake:0,broken:!1,open:!1};return g.col=this.col(f,u,Math.abs(Math.cos(p))>.5?d:.25,Math.abs(Math.cos(p))>.5?.25:d,4,{thin:1}),this.segs.push(g),g};e("north-west fence",-13,62,14,vt),e("gate",0,62,12,vt,{gate:1}),e("north-east fence",13,62,14,vt),e("west fence",-20,71,18,-vt/2),e("south-west fence",-20,89,18,-vt/2),e("east fence",20,71,18,vt/2),e("south-east fence",20,89,18,vt/2),this.col(-17,98.2,6,.4,4),this.col(17,98.2,6,.4,4);for(let h of[-17,17]){let f=this.fenceMesh(6);f.position.set(h,0,98.2),this.scene.add(f)}let i=this.gen={x:0,z:80,hp:400,max:400,on:!1},n=new ze,s=(h,f,u)=>new _e({color:h,roughness:f,metalness:u}),a=(h,f,u,d,p,x,m)=>{let g=new Lt(new Se(h,f,u),m);return g.position.set(d,p,x),g.castShadow=!0,n.add(g),g},o=s(1513498,.5,.6),l=s(5902091,.4,.5),c=s(3816768,.3,.9);a(1.9,.3,1.1,0,.45,0,o),a(1,.85,.95,-.35,1,0,o),a(.7,.7,.8,.55,.95,0,s(2829616,.45,.7)),a(1.8,.4,1,0,1.6,0,l);for(let h=0;h<7;h++)a(.5,.03,.02,.55,.72+h*.08,.41,c);for(let h of[-.6,.6]){for(let f of[-1.05,1.05])a(.06,1.9,.06,f,1,h,c);a(2.16,.06,.06,0,1.95,h,c),a(2.16,.06,.06,0,.15,h,c)}i.led=a(.16,.16,.06,.85,1.35,.52,new Ge({color:new xt(6,.3,.2)})),n.position.set(i.x,0,i.z),ys(n,[i.led]),this.scene.add(n),i.g=n,this.col(i.x,i.z,2.2,1.3,1.9),i.light=this.g.light(W(1,1.6,81.3),16719888,14,9,.1),this.towers=[];for(let[h,f]of[[-18.6,63.6],[18.6,63.6],[-18.6,87],[18.6,87]]){t.geo("metal",new xe(.09,.13,7,8),h,3.5,f,{c:4869456}),this.col(h,f,.4,.4,7);let u=Math.atan2(h,f>80?4:-26),d=new ze;d.position.set(h,7.1,f),d.rotation.order="YXZ",d.rotation.y=u,d.rotation.x=.28;let p=new _e({color:1776670,roughness:.5,metalness:.7}),x=new Ge({color:656131});for(let g=0;g<8;g++){let v=new Lt(new Se(.42,.36,.22),p),M=new Lt(new li(.34,.28),x);v.position.set((g%4-1.5)*.5,(g/4|0)*.46,0),M.position.copy(v.position),M.position.z=.115,d.add(v,M)}ys(d),this.scene.add(d);let m=this.g.light(W(h+Math.sin(u)*6,4.8,f+Math.cos(u)*6),14674175,95,26,.02);m.on=!1,this.towers.push({x:h,z:f,ry:u,e:x,L:m,g:d})}t.box("wood",-8,.8,88.9,3,.1,.9,11575432);for(let h of[-9.3,-6.7])t.box("wood",h,0,88.9,.1,.8,.8,9075304);t.box("wood",-8,.9,89.6,3,1.4,.08,10127988);for(let h=0;h<7;h++)t.box("metal",-9.2+h*.4,1.2+h%3*.2,89.5,.06,.35,.04,10066329,0,0,this.R.range(-.5,.5));this.col(-8,89,3,1,1),this.bench={x:-8,z:87.9},t.box("metal",7,0,89,2.4,1.1,1,6054470),t.box("metal",7,1.1,89,2.5,.12,1.1,4870200),this.col(7,89,2.4,1,1.2),this.stash={x:7,z:87.8},this.barrel(-3.6,85.6,5913130,1),this.g.light(W(-8,2.7,87.9),16761466,14,8,.08),this.sign("SAFEHOUSE",0,4.3,89.85,4.4,.8,vt,"#2a1512","#d8c8b0");for(let[h,f,u]of[[-17,82,1],[-16,83,.8],[16,84,1],[17,77,.9]])this.crate(h,f,u,.3);this.car(14,73,.2,4869436),this.bell={x:3.6,z:85.4},t.box("wood",3.6,0,85.4,.14,2.2,.14,8022616),t.box("wood",3.9,2.05,85.4,.8,.12,.12,8022616),t.geo("metal",new xe(.08,.2,.3,12),4.15,1.85,85.4,{c:11571274}),this.col(3.6,85.4,.2,.2,2),this.slots=[{k:"spikes",x:-9,z:58,ry:0},{k:"spikes",x:9,z:58,ry:0},{k:"spikes",x:-24,z:76,ry:vt/2},{k:"spikes",x:24,z:76,ry:vt/2},{k:"sentry",x:-7,z:67,ry:vt},{k:"sentry",x:7,z:67,ry:vt},{k:"uv",x:-14,z:66,ry:vt},{k:"uv",x:14,z:66,ry:vt}].map(h=>({...h,lvl:0,hp:0,cd:0}))}metro(){let t=this.B,e=this.R,i=60,n=134,s=n-i,a=(i+n)/2,o=new xe(8,8,s,28,1,!0,0,vt);o.rotateZ(vt/2),o.rotateX(vt/2*0);let l=o.index.array;for(let x=0;x<l.length;x+=3){let m=l[x];l[x]=l[x+1],l[x+1]=m}o.computeVertexNormals();let c=o.attributes.position,h=o.attributes.uv,f=9,u=-9;for(let x=0;x<c.count;x++)f=Math.min(f,c.getY(x)),u=Math.max(u,c.getY(x));f<-1&&(o.rotateX(u<1?vt:vt/2*(o.boundingBox,1)),o.computeBoundingBox(),o.boundingBox.min.y<-1&&o.rotateX(vt/2),o.computeBoundingBox(),o.boundingBox.min.y<-1&&o.rotateX(vt));for(let x=0;x<c.count;x++){let m=Math.atan2(c.getZ(x),c.getY(x));h.setXY(x,c.getX(x)/1.6,m*8/1.6)}o.translate(a,0,0),o.computeBoundingBox();let d=Ke.tile.clone();d.side=2,d.color.set(11054240);let p=new Lt(o,d);o.setAttribute("color",new Xt(new Float32Array(c.count*3).fill(1),3)),p.receiveShadow=!0,p.castShadow=!0,this.scene.add(p);for(let x=i+3;x<n;x+=7)t.geo("concrete",new ci(7.85,.28,6,24,vt),x,0,0,{ry:vt/2,c:6974568});for(let x=0;x<6;x++){let m=.5+x*.06;t.geo("dark",new xe(.05,.05,s,6),a,Math.sin(m)*7.5,-Math.cos(m)*7.5,{rz:vt/2,c:1118740})}for(let x of[-1,1])this.col(a,x*7.9,s,1,8);this.col(n,0,1,16,8),t.box("concrete",n,0,0,.6,8,16,5921880),t.geo("stone",new ci(8.1,.7,6,28,vt),60,0,0,{ry:vt/2,c:11578528}),t.box("stone",68,8,0,16,9,18,10131084),this.sign(`EMBARK
METRO`,59.1,9.6,0,5,1.8,-vt/2,"#4a1210","#e0d8c8",.7),t.box("dark",97,0,1.6,74,.05,.22,11569696);for(let x of[3.6,5.2])t.box("metal",97,.02,x,74,.14,.08,9079434);for(let x=62;x<134;x+=1.1)t.box("wood",x,0,4.4,.28,.06,2.4,4866104);t.box("paint",104,.6,4.4,17,2.6,2.6,5922650),t.box("dark",104,.2,4.4,16,.4,2,1118481),t.box("glass",104,1.7,3.08,15,.8,.05),t.box("paint",104,1.2,3.07,16.8,.24,.04,8002068),this.col(104,4.4,17,2.7,3.2);for(let x of[68,82,96,110,124]){let m=x!==96;t.box("dark",x,7.2,-1,2.2,.12,.4,2236962),m&&(t.box("lit",x,7.12,-1,2,.07,.22,new xt(4,4.2,3.4)),this.g.light(W(x,5.6,-1),15133904,34,16,x===82||x===124?.8:.06))}this.g.light(W(131,3,-1),16718352,40,18,.5),this.g.light(W(90,3.5,0),16718352,26,14,.5),this.crate(73,-5,1,.3),this.crate(74.3,-5.4,.8,.9),this.crate(89,-4.6,1.1,.2),this.crate(100,-.6,1,.7),this.crate(117,-4.8,1,.4),t.box("wood",79,0,-5.8,3,.5,.7,8022616),this.col(79,-5.8,3,.7,.5),this.sign("ESCAPE TUNNEL",86,5,-5.7,3.6,.8,0,"#b08a20","#17150f"),this.flare(77,-2.4),this.flare(121,.2),this.roofs.push([60,-8.5,134,8.5])}cathedral(){let t=this.B,e=this.R,i=-90,n=-152,s=62,a=-121,o=13025454,l=(v,M,_,w,S,y=0)=>{t.box("stone",v,y,M,_,S-y,w,o),this.col(v,M,_,w,S,{y0:y})};l(-16,a,1.2,s,13),l(16,a,1.2,s,13),l(0,n,33,1.2,27),l(-10.2,i,12.4,1.4,27),l(10.2,i,12.4,1.4,27),l(0,i,8.2,1.4,27,6.4);for(let v of[-1,1]){t.box("stone",v*8.4,13,a,.9,12,s,o),t.box("stone",v*12.4,13,a,8,.5,s,9078392);let M=v*20.5;t.box("stone",M,0,-94,10,38,10,11841440),this.col(M,-94,10,10,38);for(let _=8;_<38;_+=9)t.box("stone",M,_,-94,10.8,.6,10.8,10131082);for(let _ of[-1,1])for(let w of[-1,1])t.box("stone",M+_*5,0,-94+w*5,1.6,41,1.6,10131082),t.geo("stone",new bi(1.2,6,4),M+_*5,44,-94+w*5,{ry:vt/4,c:9078392});for(let _=11;_<34;_+=9)for(let w of[-2,2])t.box("dark",M+w,_,-88.95,1.5,5,.1,460810),t.geo("stone",new ci(.85,.16,5,10,vt),M+w,_+5,-88.9,{c:9078392});for(let _=-98;_>n;_-=9)t.box("stone",v*18,0,_,3,11,1.2,11052182),this.col(v*18,_,3,1.2,11),t.box("stone",v*13,14.4,_,10.5,.7,.7,11052182,0,0,v*-.75),t.geo("stone",new bi(.8,4,4),v*18.6,13,_,{ry:vt/4,c:9078392})}t.geo("stone",new bi(4,34,8),0,44,-134,{c:6973278}),t.box("stone",0,25,-134,6,4,6,10131082);let c=new Pi([[-9,25],[9,25],[0,33]].map(v=>new et(...v))),h=new Bi(c,{depth:s,bevelEnabled:!1});t.geo("dark",h,0,0,n,{c:2303530});for(let v of[-1,1]){for(let M of[4.9,9.9,15.2])t.box("stone",v*M,0,-89,.9,24,1,11052182),t.geo("stone",new bi(.75,4.5,4),v*M,26.2,-89,{ry:vt/4,c:9078392});for(let M of[7.4,12.5])for(let[_,w]of[[2,5],[10,6],[18.5,4]])t.box("dark",v*M,_,-89.27,1.9,w,.1,395274),t.geo("stone",new ci(1,.18,5,12,vt),v*M,_+w,-89.2,{c:10131082,s:[1,1.5,1]}),t.box("stone",v*M,_,-89.15,.16,w,.2,10131082),t.box("stone",v*M,_-.3,-89,2.4,.3,.5,10131082)}for(let v of[8.6,23.6])t.box("stone",0,v,-88.95,32,.5,1.1,11052182);for(let v=-9;v<=9;v++)t.geo("stone",new xe(.12,.12,2.3,6),v*1.6,10.2,-88.8,{c:11578268}),t.geo("stone",new ci(.66,.1,5,8,vt),v*1.6+.8,11.3,-88.8,{c:11578268});let f=new Bi(new Pi([[-9.4,24],[9.4,24],[0,36]].map(v=>new et(...v))),{depth:.9,bevelEnabled:!1});{let v=f.attributes.uv;for(let M=0;M<v.count;M++)v.setXY(M,v.getX(M)/3.2,v.getY(M)/3.2)}t.geo("stone",f,0,0,-90,{c:o}),t.geo("stone",new ci(1.8,.25,6,24),0,28,-89,{c:10131082}),t.box("dark",0,26.6,-89.05,2.8,2.8,.1,395274);for(let v=0;v<4;v++)t.geo("stone",new ci(3.6+v*.42,.24,6,20,vt),0,3.4,-89.1+v*.16,{s:[1,1.15,1],c:10788752});for(let v of[-1,1]){t.box("wood",v*5.1,0,-87.7,3.6,5.6,.2,5916214,v*.6);for(let M=0;M<3;M++)t.geo("stone",new xe(.2,.2,3.6,8),v*(4.1+M*.42),1.8,-89+M*.15,{c:10788752})}let u=(v,M)=>{let _=[];for(let S=0;S<=10;S++){let y=S/10*1.06;_.push(W(v-Math.cos(y)*2*v+v*0+0,Math.sin(y)*2*v,0))}let w=_.map(S=>W(S.x,S.y,0));return new kn(new Sn(w),12,M,6)};for(let v=-96;v>-150;v-=9)for(let M of[-1,1]){t.box("stone",M*8.4,0,v,2,.9,2,11578268,vt/4),t.geo("stone",new xe(.62,.62,12.5,12),M*8.4,6.6,v,{c:o});for(let A=0;A<6;A++){let R=A/6*6.28;t.geo("stone",new xe(.15,.15,12.4,6),M*8.4+Math.cos(R)*.68,6.6,v+Math.sin(R)*.68,{c:13683384})}t.box("stone",M*8.4,9.2,v,1.9,.4,1.9,11578268),t.box("stone",M*7.9,12.6,v,.4,9,.5,o),this.col(M*8.4,v,1.8,1.8,13);let _=u(4.5,.2);for(let A of[-1,1]){let R=_.clone();R.scale(A,1,1),t.geo("stone",R,M*8.4,9,v-4.5,{ry:vt/2,c:13683384})}let w=u(8,.24);w.scale(1,.62,1);let S=w.clone();S.scale(M,1,1),t.geo("stone",S,0,17,v,{c:13683384});let y=w.clone();y.scale(M,1,1),t.geo("stone",y,0,17,v-4.5,{ry:.5*M,c:12104354,s:[1.12,1,1]});let b=w.clone();b.scale(M,1,1),t.geo("stone",b,0,17,v-4.5,{ry:-.5*M,c:12104354,s:[1.12,1,1]})}let d=(v,M)=>{let _=document.createElement("canvas");_.width=256,_.height=M?256:512;let w=_.getContext("2d"),S=dr(v);if(w.fillStyle="#050505",w.fillRect(0,0,256,512),M){let b=["#d8c890","#8aa0b8","#c86a4a","#e8e0c0"];for(let A=4;A>=0;A--){let R=[1,8,12,16,24][A],C=A*25,L=C+21;for(let I=0;I<R;I++){let N=I/R*6.283,O=(I+.86)/R*6.283;w.fillStyle=S.pick(b),w.beginPath(),w.arc(128,128,L,N,O),w.arc(128,128,C,O,N,!0),w.fill()}}}else{for(let b=0;b<14;b++)for(let A=0;A<6;A++)w.fillStyle=S.pick(["#5a6a8a","#8a4030","#b0a070","#40607a","#c8c0a0","#6a3a5a"]),w.globalAlpha=S.range(.35,.9),w.fillRect(A*42+4,b*37+3,36,31);w.globalAlpha=1,w.fillStyle="#050505",w.beginPath(),w.moveTo(0,0),w.lineTo(128,0),w.quadraticCurveTo(20,60,0,200),w.moveTo(256,0),w.lineTo(128,0),w.quadraticCurveTo(236,60,256,200),w.fill(),w.fillRect(122,0,12,512)}let y=new Mn(_);return y.colorSpace="srgb",new Ge({map:y,color:new xt(1.5,1.45,1.3),fog:!1,side:2})},p=[d(1),d(2),d(3)];for(let v=-100.5,M=0;v>-150;v-=9,M++)for(let _ of[-1,1]){let w=new Lt(new li(3.4,8),p[(M+(_>0))%3]);w.position.set(_*15.36,6.8,v),w.rotation.y=-_*vt/2,this.scene.add(w);let S=new Lt(new li(2.6,6),p[(M+1)%3]);S.position.set(_*7.9,17.5,v),S.rotation.y=-_*vt/2,this.scene.add(S);let y=w.clone();y.position.x=_*16.66,y.rotation.y=_*vt/2,y.material=this.winOut||=new _e({color:790548,roughness:.2,metalness:.5}),this.scene.add(y)}let x=new Lt(new Ks(4.6,40),d(9,1));x.position.set(0,16.5,-151.3),this.scene.add(x);let m=new Lt(new Ks(3.6,40),d(9,1));m.material.color.setScalar(.35),m.position.set(0,16.5,-89.2),this.scene.add(m);for(let v of[-151.2,-89.1])t.geo("stone",new ci(v<-100?4.7:3.7,.3,6,36),0,16.5,v,{c:11578268});let g=new we({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:We,vertexShader:"varying vec2 u; varying float d; void main(){ u=uv; vec4 m=modelViewMatrix*vec4(position,1.); d=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:"varying vec2 u; varying float d; uniform float uT; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,vec2(u.x*.5+uT*.004,u.y*.12)).g; float a=smoothstep(0.,.25,u.x)*smoothstep(1.,.75,u.x)*pow(max(u.y,1e-4),.8)*n*.16*smoothstep(1.,7.,d); gl_FragColor=vec4(vec3(.8,.76,.6)*a,1.); }"});for(let v=-100.5;v>-150;v-=9){let M=new Lt(new li(2.8,20),g);M.position.set(1.5,9,v),M.rotation.order="YXZ",M.rotation.y=vt/2,M.rotation.x=0;let _=new ze;M.position.set(0,0,0),_.add(M),_.position.set(1.4,9.4,v),_.rotation.z=-.62,_.layers.set(1),M.layers.set(1),this.scene.add(_)}this.g.light(W(0,12,-146),15260856,130,34,0),this.g.light(W(0,11,-104),13619912,70,28,0);for(let[v,M,_,w]of[[-11.5,-100,3.4,46],[11.5,-106,3.4,46],[-12,-128,3,40],[12,-138,3,40]])this.rubble(v,M,_,w,"stone"),this.col(v,M,3,2.6,1);for(let[v,M,_]of[[-10.6,-103.5,1.2],[10.4,-109.6,1.2],[-11,-131,1.1],[10.8,-141,1.2]])this.fire(v,.1,M,_,{smoke:0});this.car(-11.8,-112,.8,6974050);for(let v=0;v<7;v++){let M=-101-v*3,_=v%2?4.6:-4.6,w=e.range(-.35,.35);if(M<-117)break;t.box("wood",_,.42,M,3.2,.08,.5,6967352,w),t.box("wood",_,.42,M-.26,3.2,.6,.08,6967352,w);for(let S of[-1.5,1.5])t.box("wood",_+S*Math.cos(w),0,M-S*Math.sin(w),.08,1,.55,5915696,w);this.col(_,M,3.2,.6,1,{rot:w})}t.box("stone",0,0,-148,5,1.1,1.6,13683384),this.col(0,-148,5,1.6,1.1);for(let v=-96,M=0;v>-150;v-=9)for(let _ of[-1,1])for(let w=0;w<3;w++){let S=[],y=e()*6;for(let b=0;b<=9;b++){let A=y+b*e.range(.5,.85)*(w%2?1:-1);S.push(W(_*8.4+Math.cos(A)*(.95+e()*.15),b*1.35,v+Math.sin(A)*(.95+e()*.15)))}t.add("flesh",new kn(new Sn(S),26,e.range(.08,.17),6),new xt(12619912)),M++}this.sacMat=new _e({map:Ke.flesh.map,normalMap:Ke.flesh.normalMap,roughness:.25,color:13145226,emissive:3803141});for(let[v,M,_]of[[-7.2,-105,2.6],[7.2,-114,2.8],[-7.2,-123,2.5],[7.2,-132,2.7],[-7.2,-141,2.6]]){let w=new _i(.85,22,16),S=w.attributes.position;for(let b=0;b<S.count;b++){let A=1+.14*Ve(S.getX(b)*4+20,S.getY(b)*4+S.getZ(b)*3+20);S.setXYZ(b,S.getX(b)*A,S.getY(b)*A*1.2,S.getZ(b)*A)}w.computeVertexNormals();let y=new Lt(w,this.sacMat.clone());y.position.set(v,_,M),y.castShadow=!0,this.scene.add(y),this.sacs.push({m:y,x:v,y:_,z:M,hp:100,dead:!1,t:0})}this.roofs.push([-16,-152,16,-90.5])}bridge(){let t=this.B,e=-182,i=-62;t.box("concrete",-122,-1.4,0,120,1.38,17,8027258);for(let s of[-1,1]){this.col(-122,s*8.2,120,.6,5),t.box("concrete",-122,0,s*8.2,120,.7,.4,9079946),t.box("metal",-122,1.35,s*8.2,120,.08,.08,4474956);let a=this.wire(118,1.6,.24);a.position.set(-122,0,s*8.2),this.scene.add(a);for(let c=e+2;c<i;c+=3)t.box("metal",c,.7,s*8.2,.08,.7,.08,4474956);let o=c=>{let h=[-170,-118,-66],f=c<-118?-170:-118,u=(c-f)/52;return 4+17*Math.pow(Math.abs(u*2-1),2)},l=[];for(let c=-170;c<=-66;c+=4)l.push(W(c,o(c),s*9));for(let c of[0,1.6])t.add("metal",new kn(new Sn(l.map(h=>W(h.x,h.y+c,h.z))),90,.26,6),new xt(3818054));for(let c=-168;c<-67;c+=4)t.box("metal",c,0,s*9,.2,o(c),.2,3818054),t.box("metal",c,o(c),s*9,.14,1.6,.14,3818054);for(let c of[-170,-118,-66]){t.box("stone",c,-12,s*9.4,3.4,36,2.6,9079428);for(let h of[-1,1])t.geo("stone",new bi(.6,3,4),c+h*1.3,25.4,s*9.4,{ry:vt/4,c:8026740});Math.abs(c)>60&&this.col(c,s*9,3.4,2,24)}}for(let s of[-170,-118,-66])t.box("metal",s,19,0,1.4,2.6,17,3818054),t.box("metal",s,13.5,0,1,.7,17,3818054);let n=new Lt(new li(260,420).rotateX(-vt/2),new _e({color:725782,roughness:.18,metalness:.3,normalMap:Ke.asphalt.normalMap}));n.geometry.attributes.uv.array.forEach((s,a,o)=>o[a]=s*40),n.position.set(-192,-12,0),n.layers.set(1),this.scene.add(n),t.box("stone",-62.2,-12.2,0,1.4,12,420,8026224),this.truck(-150,-4.4,1.35),this.truck(-136,4.6,1.9,5264450),this.truck(-104,-3.6,1.5,4869436),this.truck(-88,4.8,1.6),this.car(-122,3.4,1.2,2304042),this.car(-113,5,1.7,5988192,{flip:1,fire:1}),this.car(-96,-5.4,1.4,4136218),this.car(-76,-4.6,1.5,2636350);for(let[s,a,o,l]of[[-128,-5.6,1.6,1],[-128,-3,1.5,0],[-128,6,1.6,1],[-82,6,1.5,1],[-82,-1,1.6,1],[-82,-6,1.6,0],[-172,5,1.5,1],[-172,-5,1.6,1]])this.barrier(s,a,o,l);for(let[s,a]of[[-157,2.4],[-131,-1.6],[-117,-4],[-99,1.6],[-79,2.6]])this.flare(s,a);for(let s of[-160,-140,-120,-100,-80])for(let a of[-1,1])this.lamp(s+a*5,a*7.4,a>0?vt:0,s===-140||s===-80?.7:0);this.sign("QUARANTINE",-128.4,2.6,0,3.6,.9,-vt/2,"#7a1410","#e8d8c8"),t.box("metal",-128.4,0,-1.9,.1,3.1,.1,4474956),t.box("metal",-128.4,0,1.9,.1,3.1,.1,4474956),this.rubble(-145,1,5,40),this.rubble(-108,2,5,40),this.col(-178,0,1,18,5),this.crate(-146,5.6,.9,.4),this.crate(-107,6.4,1,.2);for(let s of[-1,1])this.barrier(-177,s*4,1.57,1)}skyline(){let t=this.R,e=[],i=[],n=(v,M,_,w,S,y)=>{let b=new Se(_,w,S);b.translate(v,w/2-12,M);let A=new Float32Array(72).fill(y);b.setAttribute("color",new ae(A,3)),e.push(b)};for(let v=0;v<190;v++){let M=t()*6.283,_=t.range(190,330),w=Math.cos(M)*_,S=Math.sin(M)*_-10;if(S>60&&Math.abs(w)<190&&t()<.6)continue;let y=S<40?1:.35,b=12+Math.pow(t(),2)*74*y;if(n(w,S,t.range(9,24),b+12,t.range(9,20),Ee(.35,.9,(_-190)/140)),t()<.16&&i.push(W(w,b*t.range(.4,.9),S)),t()<.1){let A=new bi(4,24,5);A.translate(w,b+10,S),A.setAttribute("color",new ae(new Float32Array(A.attributes.position.count*3).fill(.6),3)),e.push(A)}}let s=new we({uniforms:{...We,uHor:this.g.skyU.uHor},vertexShader:"attribute vec3 color; varying float t; varying vec3 w; void main(){ t=color.r; w=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float t; varying vec3 w; uniform vec3 uFogC,uHor; uniform sampler2D uNoise; uniform float uFlash; void main(){ vec2 g=vec2(w.x+w.z,w.y); vec2 c=floor(g/vec2(2.6,3.4)); vec2 f=fract(g/vec2(2.6,3.4)); float r=fract(sin(dot(c,vec2(12.98,78.2)))*43758.5); float l=step(.965,r)*step(.25,f.x)*step(f.x,.75)*step(.3,f.y)*step(f.y,.8); vec3 col=mix(uFogC*.42,uFogC*.86,clamp(t*.8+smoothstep(26.,-4.,w.y)*.55,0.,1.)); col+=vec3(1.2,.5,.14)*l*.7; gl_FragColor=vec4(col+uFlash*.03,1.); }"});for(let v of e)v.boundingBox=null;let a=0,o=0;e.forEach(v=>{a+=v.attributes.position.count,o+=v.index.count});let l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Uint32Array(o),f=0,u=0;e.forEach(v=>{l.set(v.attributes.position.array,f*3),c.set(v.attributes.color.array,f*3);for(let M of v.index.array)h[u++]=M+f;f+=v.attributes.position.count});let d=new ge;d.setAttribute("position",new ae(l,3)),d.setAttribute("color",new ae(c,3)),d.setIndex(new ae(h,1));let p=new Lt(d,s);p.frustumCulled=!1,this.scene.add(p),this.g.skyFires=i;let x=i.length,m=new li(1,1),g=new _n(m,new we({uniforms:We,transparent:!0,depthWrite:!1,blending:2,vertexShader:"varying vec2 u; varying float s; void main(){ u=uv*2.-1.; vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz; s=c.x; vec4 mv=viewMatrix*vec4(c,1.); mv.xy+=position.xy*vec2(15.,19.); mv.z+=14.; gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 u; varying float s; uniform float uT; uniform sampler2D uNoise; void main(){ float n=texture2D(uNoise,u*.3+vec2(s,-uT*.05)).g; float a=smoothstep(1.,.1,length(u*vec2(1.,.9)+vec2(0.,.2))+(n-.5)*1.4); gl_FragColor=vec4(vec3(.95,.3,.06)*a*(.8+.2*sin(uT*3.+s)),1.); }"}),x);i.forEach((v,M)=>g.setMatrixAt(M,new Bt().setPosition(v))),g.frustumCulled=!1,g.renderOrder=2,this.scene.add(g)}corpses(){let t=ql(),e=this.R,i=c=>h=>{for(let u=0;u<20;u++)h.update(.05,{dead:1});h.fall=1,h.body.rotation.x=-1.52*(c%2?1:-1),h.body.position.y=.13;let f=(u,d,p,x)=>h.b[u].rotation.set(d,p,x);f("armL",-.3-c*.2,0,1.2-c*.3),f("armR",.1,0,-1.6+c*.4),f("foreL",-.9,0,0),f("foreR",-.5,0,0),f("thighL",-.5*(c%3),0,.3),f("thighR",-.1,0,-.35),f("shinL",.9,0,0),f("shinR",.2,0,0),f("spine",0,.2,.2),f("head",0,.8,.2)},n=[0,1,2].map(c=>Gh(c===2?"cole":"thrall",i(c))),s=[[-150,1.5],[-138,-2],[-110,-1],[-90,0],[-40,-30],[-32,-34],[-28,-44],[-41,-38],[-30,-27],[-38,-52],[-25,-48],[3,46],[-3,4],[6,-26],[-2,-66],[70,-3],[86,-2.6],[108,-2],[115,.3],[-34,25],[-44,20],[3,-98],[-5,-120],[14,24],[40,-30]];n.forEach(c=>c.computeBoundingSphere()),s.forEach(([c,h],f)=>{let u=new Lt(n[f%3],t);u.rotation.y=e()*7,u.position.set(c,0,h),u.castShadow=!1,u.receiveShadow=!0,u.layers.set(1),this.scene.add(u),this.bodies.push(u);for(let d=0;d<2;d++)this.g.decal(c+e.range(-.7,.7),h+e.range(-.7,.7),e.range(.6,1.3))});let a=[0,1].map(c=>Gh("husk",h=>{h.ph=c*1.6;for(let f=0;f<30;f++)h.update(.03,{speed:1.2})})),o=ql();o.fog=!0;let l=Array.from({length:12},()=>[]);for(let c=0;c<300;c++){let h=e()*6.283,f=e.range(36,64),u=Math.cos(h)*f,d=80+Math.sin(h)*f*.95;d<46&&(d=46+e()*8),d>146&&(d=140);let p=Math.atan2(d-80,u)+vt;l[Math.min(5,p/1.0472|0)*2+c%2].push(new Bt().compose(W(u,0,d),new Fe().setFromAxisAngle(W(0,1,0),Math.atan2(-u,80-d)),W(1,e.range(.92,1.1),1)))}this.horde=l.filter(c=>c.length).map(c=>{let h=new _n(a[l.indexOf(c)%2],o,c.length);return c.forEach((f,u)=>h.setMatrixAt(u,f)),h.computeBoundingSphere(),h.layers.set(1),h.visible=!1,this.scene.add(h),h})}grassMesh(){let t=new ge,e=[],i=[],n=[];for(let c=0;c<5;c++){let h=c*1.256+.3,f=Math.cos(h),u=Math.sin(h),d=Math.cos(h*2.3)*.12,p=Math.sin(h*2.3)*.12,x=.03,m=.75+.25*Math.sin(c*7),g=.3,v=e.length/3;e.push(d-f*x,0,p-u*x,d+f*x,0,p+u*x,d+u*g*.4-f*x*.7,m*.6,p-f*g*.4-u*x*.7,d+u*g*.4+f*x*.7,m*.6,p-f*g*.4+u*x*.7,d+u*g,m,p-f*g),i.push(0,0,1,0,0,.6,1,.6,.5,1),n.push(v,v+1,v+2,v+1,v+3,v+2,v+2,v+3,v+4)}t.setAttribute("position",new Xt(e,3)),t.setAttribute("uv",new Xt(i,2)),t.setIndex(n),t.computeVertexNormals();let s=t.attributes.normal;for(let c=0;c<s.count;c++)s.setXYZ(c,s.getX(c)*.3,1,s.getZ(c)*.3);let a=new _e({side:2,roughness:.7,color:16777215});a.onBeforeCompile=c=>{c.uniforms.uT=We.uT,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT; varying float gy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gy=position.y; vec4 gw=instanceMatrix*vec4(position,1.); transformed.x+=sin(uT*1.9+gw.x*.35+gw.z*.2)*.16*gy*gy; transformed.z+=cos(uT*1.4+gw.z*.4)*.09*gy*gy;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying float gy;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.25,1.,clamp(gy*1.3,0.,1.));`)};let o={};for(let c of this.grass)Math.abs(c[0])<21&&c[1]>60&&c[1]<101||(o[Math.floor(c[0]/30)+"|"+Math.floor(c[1]/30)]||=[]).push(c);let l=new xt;for(let c in o){let h=o[c],f=new _n(t,a,h.length);h.forEach(([u,d,p],x)=>{f.setMatrixAt(x,new Bt().compose(W(u,0,d),new Fe().setFromAxisAngle(W(0,1,0),x*2.4),W(p,p,p))),f.setColorAt(x,l.setRGB(.13,.14,.075).multiplyScalar(.6+.7*Ve(u*.2+60,d*.2+200)))}),f.receiveShadow=!0,f.computeBoundingSphere(),f.layers.set(1),this.scene.add(f)}}lootSpots(){let t=(e,i,n)=>n.forEach(([s,a,o])=>this.addLoot(s,a,e,i,o||0));t("army","ammo",[[-147,6.4,.2],[-133,-6.3,0],[-101,6.6,1],[-86,-6.6,.3],[-41,28,.4],[-26,38,0],[-57,26,1.5],[-31,24,.6],[-49,38,.2]]),t("street","bag",[[-8.6,32,.3],[9,44,1],[-9,-14,0],[8.8,-30,.4],[-8.8,-66,1],[15,-47,0],[-30,6.2,.4],[26,-6.6,0],[54,6,.7],[-20,-80,.2],[22,-86,.5]]),t("street","crate",[[8.9,21.8,1.57],[-17,-47.8+4,0],[-26,12.8+2,.2],[44,-6.4,.1],[28,32,0]]),t("med","shelf",[[13.4,13.9,0],[18,17.3,0],[15,21.3,0],[20,23.1,0],[22.6,11.6,0]]),t("med","locker",[[21,25.5,vt]]),t("fuel","crate",[[34,32.6,0],[46,32.4,.2],[52,21,1.5],[30,13,.3]]),t("garden","crate",[[24,-26,.3],[47,-34,1],[39,-49.6,0],[26,-57,.6],[46,-60,0]]),t("yard","crate",[[-45,-30,.3],[-26,-60.5,0],[-46.4,-55,1.5],[-22,-25,.2]]),this.addLoot(-43,-60.6,"army","ammo",0,4.6),this.addLoot(-30,-61,"med","bag",.4,4.6),t("metro","locker",[[78,-6.6,0],[94,-6.6,0],[113,-6.6,0]]),t("metro","ammo",[[127,-5.4,.3],[98.6,.2,0]]),t("church","crate",[[-13,-95,.2],[13,-98,.4],[13,-124,0],[-13,-146,.3]]);for(let e of this.loot)if(e.y>1){let i=this.cols.at(-1)}this.notes=[[-134.6,-2.4,"Corporal\u2019s log","Hour nine. The things on the wire are the ones we buried on Tuesday. They remember how gates work."],[21.6,20,"Pharmacist\u2019s note","They will not cross the violet lamps. If anyone still has flash powder and silver, there is your cure."],[84,-6,"Metro maintenance slip","Tunnel 3 is breathing. I know how that sounds. Warm air, in and out, every six seconds."],[-26,-36,"Child\u2019s drawing","Four people hold hands behind a fence. A fifth stands outside it, very tall, with a crown."],[43,-58,"Gardener\u2019s diary","They hunt by sound first. I lay in the long grass for two days and they walked past my hands."],[3,-146.4,"The Bishop\u2019s confession","He was under the altar before there was an altar. We were never his priests. We were his locks."]].map(([e,i,n,s])=>({x:e,z:i,t:n,b:s,got:!1}))}nav(){this.nx0=-182,this.nz0=-154,this.nw=320,this.nh=306,this.blk=new Uint8Array(this.nw*this.nh);for(let t of this.cols)this.stamp(t,1);this.fld=new Uint16Array(this.nw*this.nh).fill(65535),this.que=new Int32Array(this.nw*this.nh)}stamp(t,e){if(t.y0>1.6||t.y1<.5)return;let i=Math.hypot(t.hw,t.hd)+1;for(let n=Math.floor(t.x-i);n<=t.x+i;n++)for(let s=Math.floor(t.z-i);s<=t.z+i;s++){let a=n-this.nx0,o=s-this.nz0;if(a<0||o<0||a>=this.nw||o>=this.nh)continue;let[l,c]=this.loc(t,n+.5,s+.5);Math.abs(l)<t.hw+.34&&Math.abs(c)<t.hd+.34&&(this.blk[a+o*this.nw]=e)}}restamp(t,e){t.on=e,this.stamp(t,e?1:0)}flow(t,e,i=75){let n=this.nw,s=this.fld,a=this.que,o=this.blk;s.fill(65535);let l=Math.floor(t-this.nx0)+Math.floor(e-this.nz0)*n,c=0,h=0;s[l]=0,a[h++]=l;let f=[1,-1,n,-n];for(;c<h;){let u=a[c++],d=s[u];if(d>i)break;for(let p of f){let x=u+p;x<0||x>=s.length||s[x]!==65535||o[x]&&d>1||(s[x]=d+1,a[h++]=x)}}}dirTo(t,e,i){let n=this.nw,s=Math.floor(t-this.nx0),a=Math.floor(e-this.nz0),o=this.fld[s+a*n]??65535,l=0,c=0;o===65535&&(o=65534);for(let d=-1;d<2;d++)for(let p=-1;p<2;p++){if(!d&&!p)continue;let x=s+d+(a+p)*n,m=this.fld[x];if(m===void 0||m===65535||d&&p&&(this.blk[s+d+a*n]||this.blk[s+(a+p)*n]))continue;let g=m+(d&&p?.4:0);g<o&&(o=g,l=d,c=p)}if(!l&&!c)return!1;let h=s+l+.5+this.nx0-t,f=a+c+.5+this.nz0-e,u=Math.hypot(h,f)||1;return i.set(h/u,0,f/u),!0}inTall(t,e){return this.tall.some(i=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3])}indoors(t,e){return this.roofs.findIndex(i=>t>i[0]&&t<i[2]&&e>i[1]&&e<i[3])}};var $l=class{constructor(){this.vol=.8,this.x=null,this.tension=0,this.beat=0}start(){if(this.x){this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t;this.out=e.createGain(),this.out.gain.value=this.vol;let i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,this.out.connect(i).connect(e.destination);let n=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let l=0;l<s.length;l++)s[l]=Math.random()*2-1;this.nb=n;let a=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let l=0;l<2;l++){let c=a.getChannelData(l);for(let h=0;h<c.length;h++)c[h]=(Math.random()*2-1)*Math.pow(1-h/c.length,3.2)}this.rv=e.createConvolver(),this.rv.buffer=a,this.rvg=e.createGain(),this.rvg.gain.value=.22,this.rv.connect(this.rvg).connect(this.out);let o=(l,c,h,f="bandpass")=>{let u=e.createBufferSource();u.buffer=n,u.loop=!0;let d=e.createBiquadFilter();d.type=f,d.frequency.value=l,d.Q.value=c;let p=e.createGain();return p.gain.value=h,u.connect(d).connect(p).connect(this.out),u.start(0,Math.random()*2),{b:d,G:p}};this.rain1=o(3800,.4,.055),this.rain2=o(700,.5,.05),this.wind=o(240,1.6,.09),this.mus=e.createGain(),this.mus.gain.value=.5,this.mus.connect(this.out),this.mus.connect(this.rv),this.dr=[];for(let[l,c,h]of[[36.7,.1,"sawtooth"],[37,.1,"sawtooth"],[55,.05,"triangle"],[73.6,.03,"sawtooth"],[110.4,.012,"sawtooth"],[116.8,0,"sawtooth"]]){let f=e.createOscillator(),u=e.createGain(),d=e.createBiquadFilter();f.type=h,f.frequency.value=l,d.type="lowpass",d.frequency.value=180,u.gain.value=c,f.connect(d).connect(u).connect(this.mus),f.start(),this.dr.push({o:f,G:u,b:d,g:c})}}setVol(t){this.vol=t,this.out&&(this.out.gain.value=t)}at(t,e){if(!t||!e)return[1,0];let i=t.x-e.position.x,n=t.z-e.position.z,s=Math.hypot(i,n),a=e.matrixWorld.elements;return[oe(1.15/(1+s*s*.012)),oe((i*a[0]+n*a[2])/(s+2),-1,1)*.75]}node(t,e=.3){let i=this.x,[n,s]=this.at(t,this.cam),a=i.createGain(),o=i.createStereoPanner();a.gain.value=n,o.pan.value=s,a.connect(o),o.connect(this.out);let l=i.createGain();return l.gain.value=e,o.connect(l).connect(this.rv),a}noise(t,{f:e=1e3,f2:i,q:n=1,t:s=.2,g:a=.5,type:o="bandpass",a:l=.003,wet:c=.3,delay:h=0}={}){if(!this.x)return;let f=this.x,u=f.currentTime+h,d=f.createBufferSource(),p=f.createBiquadFilter(),x=f.createGain();d.buffer=this.nb,p.type=o,p.frequency.setValueAtTime(e,u),i&&p.frequency.exponentialRampToValueAtTime(i,u+s),p.Q.value=n,x.gain.setValueAtTime(1e-4,u),x.gain.linearRampToValueAtTime(a,u+l),x.gain.exponentialRampToValueAtTime(8e-4,u+s),d.connect(p).connect(x).connect(this.node(t,c)),d.start(u,Math.random()*2,s+.05)}tone(t,{f:e=100,f2:i,t:n=.3,g:s=.4,type:a="sine",a:o=.004,wet:l=.3,delay:c=0,vib:h=0}={}){if(!this.x)return;let f=this.x,u=f.currentTime+c,d=f.createOscillator(),p=f.createGain();if(d.type=a,d.frequency.setValueAtTime(e,u),i&&d.frequency.exponentialRampToValueAtTime(Math.max(1,i),u+n),h){let x=f.createOscillator(),m=f.createGain();x.frequency.value=h,m.gain.value=e*.25,x.connect(m).connect(d.frequency),x.start(u),x.stop(u+n)}p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(s,u+o),p.gain.exponentialRampToValueAtTime(8e-4,u+n),d.connect(p).connect(this.node(t,l)),d.start(u),d.stop(u+n+.05)}play(t,e){if(!this.x)return;let i=a=>this.noise(e,a),n=a=>this.tone(e,a),s=At(.9,1.1);switch(t){case"shotgun":i({f:1800,f2:180,q:.4,t:.55,g:1.5,type:"lowpass",wet:.9}),n({f:130,f2:32,t:.35,g:1.2}),i({f:1500,t:.05,g:.3,delay:.42}),i({f:1100,t:.06,g:.3,delay:.56});break;case"carbine":i({f:3200,f2:400,q:.5,t:.28,g:1,type:"lowpass",wet:.8}),n({f:180,f2:45,t:.16,g:.7});break;case"pistol":i({f:2600,f2:500,q:.5,t:.2,g:.7,type:"lowpass",wet:.7}),n({f:210,f2:60,t:.12,g:.5});break;case"dry":i({f:3e3,q:6,t:.04,g:.35});break;case"reload":i({f:1700,q:5,t:.06,g:.35}),i({f:2400,q:6,t:.05,g:.3,delay:.16});break;case"swing":i({f:500*s,f2:1700*s,q:1.6,t:.2,g:.35,a:.06});break;case"flesh":i({f:700*s,f2:150,q:.7,t:.16,g:.95,type:"lowpass"}),n({f:120*s,f2:48,t:.13,g:.7}),i({f:2600,q:1.5,t:.07,g:.3});break;case"clang":n({f:1240*s,t:.4,g:.2,type:"triangle"}),n({f:2130*s,t:.3,g:.14,type:"square"}),i({f:4e3,q:2,t:.08,g:.5});break;case"step":i({f:420*s,f2:160,q:.8,t:.09,g:.16}),i({f:2600*s,q:1,t:.07,g:.05,delay:.015});break;case"heavy":n({f:70,f2:30,t:.3,g:.7}),i({f:260,q:.7,t:.16,g:.4});break;case"growl":n({f:78*s,f2:55,t:.8,g:.28,type:"sawtooth",vib:26,a:.1}),i({f:500,q:2,t:.7,g:.16,a:.1});break;case"alert":n({f:190*s,f2:95,t:.7,g:.4,type:"sawtooth",vib:34,a:.05}),i({f:1300,f2:500,q:2,t:.6,g:.35,a:.04});break;case"click":for(let a=0;a<6;a++)i({f:1900*s,q:9,t:.03,g:.4,delay:a*.055});break;case"knight":n({f:52,f2:40,t:1.1,g:.5,type:"sawtooth",vib:14,a:.15}),i({f:300,q:3,t:1,g:.4,a:.2});break;case"roar":n({f:95,f2:38,t:2,g:.9,type:"sawtooth",vib:21,a:.12,wet:1}),i({f:700,f2:200,q:.8,t:1.9,g:.8,a:.1,wet:1});break;case"die":n({f:240*s,f2:45,t:.9,g:.3,type:"sawtooth",vib:30}),i({f:3500,f2:900,q:.6,t:1.3,g:.22,a:.2});break;case"hurt":n({f:150*s,f2:95,t:.22,g:.4,type:"triangle"}),i({f:500,q:.8,t:.16,g:.5});break;case"loot":i({f:900,q:1.5,t:.14,g:.3}),i({f:1600,q:2,t:.1,g:.22,delay:.12});break;case"craft":for(let a=0;a<3;a++)i({f:1300+a*300,q:5,t:.07,g:.35,delay:a*.15});break;case"hammer":i({f:900,q:2,t:.1,g:.8}),n({f:220,f2:110,t:.08,g:.5});break;case"heal":i({f:1200,f2:2600,q:1,t:.4,g:.16,a:.1}),n({f:220,f2:330,t:.6,g:.12,a:.1});break;case"ui":n({f:420,t:.07,g:.1,type:"triangle"});break;case"quest":n({f:98,t:2,g:.35,type:"triangle",a:.02,wet:.9}),n({f:147,t:1.8,g:.2,type:"triangle",a:.05,wet:.9});break;case"level":n({f:196,t:1.3,g:.22,type:"triangle",wet:.9}),n({f:294,t:1.5,g:.18,type:"triangle",delay:.12,wet:.9});break;case"purge":n({f:900,f2:90,t:1.1,g:.5,wet:1}),n({f:1810,f2:1200,t:1.4,g:.16,type:"triangle",wet:1}),i({f:6e3,f2:700,q:.5,t:.8,g:1,wet:.9});break;case"fuse":i({f:5e3,q:1,t:1,g:.2});break;case"fence":for(let a=0;a<3;a++)i({f:2700*s+a*400,q:7,t:.2,g:.4,delay:a*.03});break;case"break":i({f:1400,f2:180,q:.5,t:.7,g:1.1,wet:.6}),i({f:3e3,q:5,t:.5,g:.5});break;case"engine":for(let a=0;a<3;a++)i({f:160,q:2,t:.3,g:.8,delay:a*.45});break;case"bell":for(let[a,o]of[[220,.5],[447,.3],[661,.18],[905,.1]])n({f:a,t:4,g:o,wet:1});break;case"thunder":i({f:260,f2:50,q:.4,t:4,g:.9,type:"lowpass",a:.08,wet:.8});break;case"slam":n({f:80,f2:22,t:.8,g:1.3}),i({f:500,f2:70,q:.5,t:.9,g:1.2,type:"lowpass",wet:.8});break;case"radio":i({f:2200,q:2,t:.22,g:.13}),n({f:1150,t:.05,g:.05,type:"square",delay:.2});break;case"sense":n({f:65,f2:130,t:1.1,g:.4,a:.25,wet:1}),i({f:300,f2:2200,q:2,t:.9,g:.13,a:.5});break;case"heart":n({f:58,f2:38,t:.13,g:.6,wet:0}),n({f:52,f2:34,t:.13,g:.45,delay:.17,wet:0});break;case"spot":n({f:330,f2:466,t:.45,g:.16,type:"sawtooth"});break;case"flareup":i({f:3500,q:.5,t:1.6,g:.45,a:.05});break}}tick(t,{cam:e,danger:i=0,inside:n=!1,gen:s=null,hp:a=1}){if(!this.x)return;this.cam=e,this.tension+=(i-this.tension)*(1-Math.exp(-t*.9));let o=this.x.currentTime,l=this.tension,c=(h,f)=>h.setTargetAtTime(f,o,.3);c(this.rain1.G.gain,n?.008:.055),c(this.rain2.G.gain,.05),c(this.rvg.gain,n?.55:.2),c(this.wind.b.frequency,200+Math.sin(o*.23)*90+Math.sin(o*.61)*50),this.dr.forEach((h,f)=>{c(h.b.frequency,130+l*620),f>2&&c(h.G.gain,h.g+(f===5?.028:.022)*l)}),c(this.mus.gain,.4+l*.35),this.beat-=t,l>.25&&this.beat<=0&&(this.beat=60/(84+l*46)/(l>.7?2:1),this.bn=(this.bn||0)+1,this.tone(null,{f:this.bn%4===1?62:49,f2:30,t:.28,g:.28+l*.4,wet:.3}),l>.55&&this.bn%2===0&&this.noise(null,{f:5200,q:.8,t:.05,g:.05}),l>.6&&this.bn%8===5&&this.noise(null,{f:900,q:7,t:.4,g:.22,wet:.8})),s&&(this.gt=(this.gt||0)-t,this.gt<=0&&(this.gt=.09,this.tone(s,{f:74,f2:58,t:.08,g:.09,type:"square",wet:.05}))),a<.3&&a>0&&(this.ht=(this.ht||0)-t,this.ht<=0&&(this.ht=.85,this.play("heart")))}};var Vi={wood:["Timber",8,"M3 17l12-12 4 4L7 21z"],scrap:["Scrap",12,"M4 8l8-4 8 4-2 9-6 4-7-4z"],cloth:["Cloth",8,"M5 5h14l-2 5 2 4-3 5H7l-3-6 2-4z"],alcohol:["Spirits",4,"M10 3h4v5l3 4v9H7v-9l3-4z"],powder:["Powder",8,"M6 9h12l2 11H4zM9 4h6v4H9z"],silver:["Silver",4,"M12 3l7 7-7 11-7-11z"],fuel:["Fuel",2,"M5 6h9l5 4v11H5zM8 3h5v2H8z"],parts:["Machine parts",4,"M12 3l2 3 4-1 0 4 3 3-3 2 0 4-4-1-2 4-2-4-4 1 0-4-3-2 3-3 0-4 4 1z"],shells:["Shells",12,"M7 9h4v10H7zM13 9h4v10h-4zM7 5h4v3H7zM13 5h4v3h-4z"],rounds:["Rifle rounds",40,"M6 10l2-5 2 5v10H6zM14 10l2-5 2 5v10h-4z"],medkit:["Field dressing",3,"M9 4h6v5h5v6h-5v5H9v-5H4V9h5z"],purge:["Purge charge",3,"M12 7a7 7 0 110 14 7 7 0 010-14zM11 2h2v4h-2z"]},Rd=[["shells",4,{scrap:1,powder:1}],["rounds",12,{scrap:1,powder:1}],["medkit",1,{cloth:2,alcohol:1}],["purge",1,{alcohol:1,powder:2,silver:1}]],Vh={axe1:["Honed axes","Axe damage +25%",{scrap:6,parts:1}],axe2:["Weighted axes","Axe damage +25%, and heavy blows stagger faster",{scrap:10,parts:2,silver:1},"axe1"],choke:["Shotgun choke","Tighter spread, damage +20%",{scrap:5,parts:2}],coat:["Plated coat","Damage taken -20%",{cloth:6,scrap:6}],bag:["Bigger satchel","Four more satchel slots",{cloth:6,scrap:2}]},Aa={steady:["Ranger","Steady hands","Firearm damage +20%"],deadeye:["Ranger","Dead eye","Headshots break poise"],quick:["Ranger","Quick loader","Reload 40% faster"],edge:["Berserker","Bloody edge","Axe damage +20%"],feast:["Berserker","Grim resolve","Finishers restore 25 health"],lungs:["Berserker","Iron lungs","Stamina +40%"],soft:["Shade","Soft step","You make half the noise"],ghost:["Shade","Ghost","Enemies notice you 35% slower"],reaper:["Shade","Reaper","Longer reach for leaping and silent kills"]},Cd={army:{shells:[2,4,3],rounds:[6,14,2],powder:[1,3,3],parts:[1,1,2],scrap:[2,3,2]},street:{cloth:[1,3,3],alcohol:[1,1,2],scrap:[1,3,3],shells:[1,2,2],wood:[2,3,2]},med:{medkit:[1,1,2],cloth:[2,3,3],alcohol:[1,2,3],silver:[1,1,2]},fuel:{fuel:[1,1,2],parts:[1,2,3],scrap:[2,4,3]},garden:{wood:[2,4,3],silver:[1,2,3],powder:[1,2,2],cloth:[1,2,1]},yard:{wood:[2,4,3],shells:[1,3,2],parts:[1,2,2],scrap:[2,3,2]},metro:{rounds:[10,18,3],parts:[1,2,2],silver:[1,2,2],powder:[2,3,2]},church:{shells:[3,5,3],rounds:[10,18,3],medkit:[1,1,2],powder:[2,3,1]}},Pd={fuel:[{fuel:1},{fuel:1,parts:1},{parts:1}],army:[{shells:2},{parts:1},{powder:2},{parts:1}],church:[{purge:2},{purge:1,shells:4},{purge:2},{medkit:1}],garden:[{silver:2},{silver:1}],metro:[{silver:1},{rounds:10}]},Id={thrall:{name:"Thrall",hp:62,sp:2.7,dmg:11,poise:26,reach:1.75,xp:18,atk:["clawR","clawL"],cd:1.35,r:.36},ripper:{name:"Ripper",hp:135,sp:5.1,dmg:18,poise:60,reach:1.9,xp:40,atk:["clawR","lunge","clawL"],cd:1.05,r:.46,scale:1.06},stalker:{name:"Stalker",hp:92,sp:5.7,dmg:14,poise:30,reach:1.9,xp:45,atk:["clawL","clawR"],cd:1,r:.38},knight:{name:"Dread Knight",hp:430,sp:2.5,dmg:31,poise:130,reach:2.7,xp:130,atk:["sweep","sweepL"],cd:1.5,r:.6,scale:1.2,armor:1},warlord:{name:"The Warlord",hp:3e3,sp:3.4,dmg:36,poise:420,reach:5.2,xp:900,atk:["sweep","sweepL","slam"],cd:1.7,r:1.4,scale:2.35,armor:1}},Wh={spikes:["Spike trap",{wood:4,scrap:3},"Cuts and slows anything that crosses it"],sentry:["Sentry gun",{parts:3,scrap:5},"Fires on its own. Needs the generator"],uv:["Violet lamp",{parts:2,silver:1,scrap:2},"Burns vampires in its beam. Needs the generator"]},Ld=[["thrall",-139,-2,0,1],["thrall",-111,-.4,0,1],["thrall",-93,2,0],["thrall",-91,0,0,1],["thrall",-73,3,0],["thrall",2,-20,0],["thrall",-3,3,0,1],["thrall",6,22,0],["thrall",-34,3,0],["thrall",32,0,0],["ripper",2,-36,0],["thrall",-4,-60,0],["thrall",-30,26,0],["thrall",-44,21,0,1],["thrall",-52,36,0],["ripper",-38,37,0],["thrall",38,21,0],["thrall",45,28,0],["thrall",31,27,0],["ripper",50,24,1],["thrall",14,23.7,0],["thrall",20,18.8,0],["thrall",-40,-31,0,1],["thrall",-33,-35,0,1],["thrall",-29,-45,0,1],["thrall",-40,-39,0,1],["thrall",-31,-28,0,1],["thrall",-37,-52,0],["ripper",-34,-47,0],["stalker",33,-30,0],["thrall",28,-44,0],["thrall",42,-36,0],["stalker",46,-52,1],["stalker",25,-58,1],["thrall",71,-3,0,1],["thrall",85,-2,0,1],["ripper",95,-2,0],["thrall",109,-2.4,0,1],["thrall",116,0,0,1],["stalker",121,-3,0],["ripper",112,.6,1],["knight",0,-79,1],["thrall",-13,-84,1],["thrall",12,-78,1],["ripper",18,-84,2],["knight",-34,4,2],["ripper",6,10,2]],fy=[{thrall:15,ripper:2},{thrall:17,ripper:6,stalker:3,knight:1},{thrall:18,ripper:9,stalker:5,knight:2}],Dd=r=>{if(r<3)return fy[r];let t=r-2;return{thrall:18+t*3,ripper:9+t*2,stalker:5+t*2,knight:2+t}};var Ce=W(),gi=W(),Kt=W(),Kl=class{init(t,e,i,n,s=1){this.G=t,this.p=W(i,0,n),this.c=new bs(e,s),t.g.scene.add(this.c.root),this.v=W(),this.yaw=At(6.28),this.sp=0,this.t=At(10),this.sync()}sync(){this.c.root.position.copy(this.p),this.c.root.rotation.y=this.yaw}go(t,e,i,n=!0,s=7){let a=1-Math.exp(-9*i);this.v.x+=(t.x*e-this.v.x)*a,this.v.z+=(t.z*e-this.v.z)*a,n&&e>.1&&(t.x||t.z)&&(this.yaw=gs(this.yaw,Math.atan2(t.x,t.z),s*i))}stop(t){let e=Math.exp(-10*t);this.v.x*=e,this.v.z*=e}step(t,e,i=.45){let n=this.G.W,s=this.p.x,a=this.p.z;this.p.x+=this.v.x*t,this.p.z+=this.v.z*t,this.hitCol=n.resolve(this.p,e,i);let o=n.floor(this.p.x,this.p.z,this.p.y);this.p.y=this.p.y>o+.02?Math.max(o,this.p.y-(this.vy=Math.min((this.vy||0)+18*t,16))*t):(this.vy=0,de(this.p.y,o,14,t)),this.sp=Math.hypot(this.p.x-s,this.p.z-a)/Math.max(t,.001)}face(t,e,i=6){this.yaw=gs(this.yaw,Math.atan2(t.x-this.p.x,t.z-this.p.z),i*e)}dispose(){this.G.g.scene.remove(this.c.root),this.c.dispose()}},Jl=class extends Kl{constructor(t,e,i,n,s={}){super(),this.k=e;let a=this.D=Id[e];this.init(t,e,i,n,(a.scale||1)*(e==="warlord"?1:At(.95,1.05))),this.hp=a.hp*(s.hpx||1),this.poise=a.poise,this.st=s.st||"idle",this.aw=0,this.hunting=!1,this.cd=At(.5,1.5),this.home=W(i,0,n),this.feed=s.feed,this.id=s.id,this.side=s.side,this.r=a.r,this.los=!1,this.lt=At(.2),this.wp=null,this.vis=!0,this.stT=0,this.goal=null,this.burn=0,this.phase=0,e==="stalker"&&!s.side&&!s.free&&this.cling()}cling(){let t=this.G.W,e=null;for(let i=0;i<8;i++){let n=i*Math.PI/4,s=W(this.p.x+Math.sin(n)*12,3.4,this.p.z+Math.cos(n)*12),a=t.ray(W(this.p.x,3.4,this.p.z),s);a<1&&t.rayHit.y1>5&&(!e||a<e.t)&&(e={t:a,a:n})}e&&(this.st="cling",this.p.set(this.p.x+Math.sin(e.a)*(e.t*12-.45),2.9,this.p.z+Math.cos(e.a)*(e.t*12-.45)),this.yaw=e.a+Math.PI)}target(){let t=this.G,e=t.P,i=t.P.dead?1e9:Me(this.p,t.P.p)*.8+Math.abs(t.P.p.y-this.p.y)*2;for(let n of t.allies)if(n.on&&!n.down){let s=Me(this.p,n.p);s<i&&(i=s,e=n)}return e}alert(t=!0){if(!(this.hunting||this.dead)&&(this.hunting=!0,this.aw=1,this.st!=="cling"&&this.st!=="siege"&&(this.st="hunt"),t)){this.G.a.play(this.k==="stalker"?"click":this.k==="knight"?"knight":"alert",this.p);for(let e of this.G.foes)e!==this&&!e.dead&&!e.hunting&&Me(e.p,this.p)<11&&(e.aw=Math.max(e.aw,.7),e.wp=this.G.P.p.clone(),e.st==="idle"&&(e.st="sus"))}}hear(t,e){if(this.hunting||this.dead||this.st==="siege")return;let i=this.p.distanceTo(t);i>e||(i<e*.45?(this.aw=1,this.alert()):(this.aw=Math.max(this.aw,.55),this.wp=t.clone(),this.st==="idle"&&(this.st="sus"),this.stT=0))}see(t){let e=this.G,i=e.P,n=this.dist;this.lt-=t,this.lt<=0&&(this.lt=.18,Ce.copy(this.p),Ce.y+=1.5,gi.copy(i.p),gi.y+=i.crouch>.5?.8:1.4,this.los=n<34&&e.W.ray(Ce,gi)>=1);let s=this.k==="stalker"?20:17;i.crouch>.5&&(s*=.62),i.hid&&(s=3.2),i.torch&&(s*=1.3),this.feed&&(s*=.7);let a=Math.abs(ii(this.yaw,Math.atan2(i.p.x-this.p.x,i.p.z-this.p.z))),o=!i.dead&&this.los&&n<s&&(a<1.05||n<1.4&&i.crouch<.5);return o?(this.aw+=t*((1-n/s)*2.4+.35)*(e.S.sk.ghost?.65:1),this.aw>.45&&this.st==="idle"&&(this.st="sus",this.stT=0),this.wp=i.p.clone(),this.aw>=1&&this.alert()):this.aw=Math.max(0,this.aw-t*.14),o}attack(t,e){this.atk={n:t,tr:In[t],h:0,T:e},this.c.play(t,{speed:this.k==="thrall"?1.05:1.15}),this.st0=this.st,Math.random()<.5&&this.G.a.play(this.D.armor?"knight":"growl",this.p)}strike(t,e){let i=this.G,n=this.D;if(t==="slam"){this.shock(7.5,n.dmg);return}if(i.a.play("swing",this.p),e.structure){e.structure(n.dmg*(this.k==="thrall"?.9:.75));return}let s=n.reach*(t==="lunge"?1.2:1)+.3;for(let a of[i.P,...i.allies]){if(a.dead||a.down||a.on===!1)continue;Me(this.p,a.p)<s&&Math.abs(a.p.y-this.p.y)<1.6&&Math.abs(ii(this.yaw,Math.atan2(a.p.x-this.p.x,a.p.z-this.p.z)))<(n.armor?1.25:.85)&&a.hurt(n.dmg*(t==="lunge"?1.2:1)*At(.85,1.15),this)}}shock(t,e){let i=this.G;i.a.play("slam",this.p),i.shake=.6,Ce.set(this.p.x+Math.sin(this.yaw)*2.4,.1,this.p.z+Math.cos(this.yaw)*2.4),i.g.puff(Ce,60,{c:[.2,.17,.14],a:.5,sp:9,s:.22,life:.9,g:5,up:.3,grow:.6}),i.g.sparks(Ce,30);for(let n of[i.P,...i.allies])!n.dead&&!n.down&&n.on!==!1&&Me(Ce,n.p)<t&&n.p.y<1.2&&n.hurt(e*(1-Me(Ce,n.p)/t*.5),this,!0)}hurt(t,e={}){if(this.dead)return;let i=this.G,n=this.D,s=1;if(n.armor&&this.st!=="stag"&&e.dir){let a=Math.abs(ii(this.yaw,Math.atan2(-e.dir.x,-e.dir.z)))<1.2;e.type==="gun"?s=e.head?.85:.42:e.type==="axe"&&a&&(s=.5),s<1&&(i.a.play("clang",this.p),i.g.sparks(e.at||this.c.world("chest"),12))}if(t*=s,this.hp-=t,this.c.u.uFlash.value.setRGB(...this.k==="warlord"?[.035,.005,.003]:[.16,.02,.01]),this.fl=.12,e.type!=="burn"&&(this.poise-=(e.poise||t)*(s<1?.7:1),(s===1||Math.random()<.4)&&(i.a.play("flesh",this.p),i.g.blood(e.at||this.c.world("chest"),e.dir,e.big?34:16))),!this.hunting&&this.st!=="siege"&&this.alert(),this.hp<=0)return this.die(e);this.poise<=0&&this.st!=="stag"&&!this.air?(this.poise=n.poise,this.st1=this.st==="siege"?"siege":"hunt",this.st="stag",this.stT=this.k==="warlord"?3.2:n.armor?2.8:2,this.atk=null,this.c.act=null):!n.armor&&e.type!=="burn"&&!this.atk?(this.c.play("hit"),this.v.addScaledVector(e.dir||W(),2.2)):!n.armor&&e.type==="axe"&&this.atk&&(t>60||Math.random()<.3)&&(this.atk=null,this.c.play("hit"),this.cd=.7)}die(t={}){let e=this.G;this.dead=!0,this.dt=0,this.atk=null,this.c.act=null,this.c.fallDir=t.dir&&Math.cos(Math.atan2(t.dir.x,t.dir.z)-this.yaw)>0?-1:1,t.dir&&this.v.copy(t.dir).multiplyScalar(this.D.armor?1:3),this.v.y=0,e.a.play(this.k==="warlord"?"roar":"die",this.p),e.killed(this,t)}update(t){let e=this.G,i=e.P,n=e.W,s=this.D,a=this.c;if(this.t+=t,this.dist=this.p.distanceTo(i.p),this.fl>0&&(this.fl-=t)<=0&&a.u.uFlash.value.setRGB(0,0,0),this.dead){this.dt+=t,this.stop(t*.5),this.step(t,this.r*.5),a.update(t,{dead:1});let f=this.k==="warlord"?3.5:1.5,u=this.k==="warlord"?2:.9;this.dt>u&&(a.u.uDis.value=(this.dt-u)/f,Math.random()<t*40&&e.g.puff(a.world(Li(["chest","hips","head","thighL"])),1,{c:[3,.7,.1],sp:.7,up:2,g:-1,s:.018,life:1.2,j:.2})),this.sync(),this.dt>u+f&&(this.gone=!0);return}let o=this.dist>58;if(a.root.visible=!o||this.st==="siege"&&this.dist<80,this.vis=!o,o&&this.st!=="siege"&&!this.hunting)return;let l={alert:this.hunting||this.st==="siege"};if(this.cd-=t,this.burn>0&&(this.burn-=t,this.hp-=14*t,Math.random()<t*20&&e.g.puff(a.world("chest"),1,{c:[1.6,.5,4],sp:1,up:1.5,g:-1,s:.03,life:.6,j:.25}),this.hp<=0))return this.die();if(this.air){let f=this.air;f.t+=t/f.d;let u=Math.min(1,f.t);if(this.p.lerpVectors(f.a,f.b,u),this.p.y+=Math.sin(u*Math.PI)*f.h,l.air=1,u>=1){if(this.air=null,this.cd=.5,this.v.set(0,0,0),n.resolve(this.p,this.r),this.k==="warlord")this.shock(6.5,s.dmg*.9);else if(e.a.play("step",this.p),!f.safe){for(let d of[i,...e.allies])if(!d.dead&&!d.down&&d.on!==!1&&this.p.distanceTo(d.p)<1.7){d.hurt(s.dmg*1.3,this);break}}}a.update(t,l),this.sync();return}if(this.locked){this.stop(t),l.stag=1,a.update(t,l),this.sync();return}if(this.st==="stag"){this.stT-=t,this.stop(t),this.step(t,this.r),l.stag=1,this.stT<=0&&(this.st=this.st1||"hunt",this.cd=.4),a.update(t,l),this.sync();return}if(this.atk){let f=this.atk,u=a.act,d=f.T;if(!u||u.n!==f.n)this.atk=null,this.cd=s.cd*At(.7,1.3);else{let p=f.tr.hit[0];u.t<p-.12&&this.face(d.p,t,s.armor?2.6:5),u.t>p-.25&&u.t<p&&!d.structure&&Me(this.p,d.p)>s.reach*.55?(this.v.x=Math.sin(this.yaw)*(f.tr.push||2)*(a.scale>2?1.8:1),this.v.z=Math.cos(this.yaw)*(f.tr.push||2)*(a.scale>2?1.8:1)):this.stop(t),!f.h&&u.t>=p&&(f.h=1,this.strike(f.n,d))}this.step(t,this.r,this.k==="warlord"?2.4:.45),a.update(t,l),this.sync();return}let c=!this.hunting&&this.st!=="siege"?this.see(t):!1,h=0;switch(Kt.set(0,0,0),this.st){case"cling":l.cling=1,this.hunting&&this.dist<13&&this.los!==!1?(this.leap(i.p,!1),this.st="hunt"):this.hunting&&(this.leap(Ce.copy(this.p).setY(0).add(W(Math.sin(this.yaw)*2,0,Math.cos(this.yaw)*2)),!0),this.st="hunt"),a.update(t,l),this.sync();return;case"idle":if(this.feed){l.crouch=1;break}this.stT-=t,this.stT<=0&&(this.stT=At(3,8),this.wp=Math.random()<.6?W(this.home.x+At(-5,5),0,this.home.z+At(-5,5)):null),this.wp&&Me(this.p,this.wp)>.6&&(Kt.subVectors(this.wp,this.p).setY(0).normalize(),h=s.armor?1.1:.8,this.hitCol&&(this.wp=null));break;case"sus":this.stT+=t,c?this.face(i.p,t,3):this.wp&&Me(this.p,this.wp)>1&&this.stT>.7&&(Kt.subVectors(this.wp,this.p).setY(0).normalize(),h=s.sp*.5,this.hitCol&&(this.stT+=t*4)),(this.stT>9||this.aw<=0)&&(this.st="idle",this.stT=0,this.wp=null);break;case"hunt":h=this.hunt(t);break;case"siege":h=this.siege(t);break}if(!this.air){for(let f of e.foes)if(f!==this&&!f.dead&&!f.air&&f.vis){let u=this.p.x-f.p.x,d=this.p.z-f.p.z,p=Math.hypot(u,d),x=this.r+f.r+.12;if(p<x&&p>.001){let m=(x-p)*(f.D.armor&&!s.armor?1:.5);this.p.x+=u/p*m*Math.min(1,t*10),this.p.z+=d/p*m*Math.min(1,t*10)}}this.slow>0&&(this.slow-=t,h*=.4),h?this.go(Kt,h,t,!this.strafe):this.stop(t),this.strafe&&(this.face(this.strafe,t),l.rel=ii(this.yaw,Math.atan2(this.v.x,this.v.z))),this.strafe=null,this.step(t,this.r,this.k==="warlord"?2.4:.45),l.speed=this.sp,a.update(t,l),a.step&&this.dist<24&&e.a.play(s.armor?"heavy":"step",this.p),this.k==="warlord"&&a.step&&(e.shake=Math.max(e.shake,.12)),this.sync(),Math.random()<t*.05&&this.dist<26&&e.a.play(this.k==="stalker"?"click":"growl",this.p)}}leap(t,e,i=1.6){let n=this.p.clone(),s=W(t.x,0,t.z),a=n.distanceTo(s);e||s.lerp(W(n.x,0,n.z),Math.min(.12,.7/a)),s.y=this.G.W.floor(s.x,s.z,t.y||0),this.air={a:n,b:s,t:0,d:oe(a/13,.45,1.1),h:i,safe:e},this.face(t,1,50),this.G.a.play(this.k==="warlord"?"roar":"alert",this.p)}path(t,e){let i=this.G.W;if(Ce.copy(this.p),Ce.y+=.9,gi.copy(t.p),gi.y+=.9,this.pt=(this.pt||0)-e,this.pt<=0&&(this.pt=.25,this.clear=i.ray(Ce,gi,!0)>=1),this.clear?Kt.subVectors(t.p,this.p).setY(0).normalize():i.dirTo(this.p.x,this.p.z,Kt)||Kt.subVectors(t.p,this.p).setY(0).normalize(),this.hitCol&&Math.sin(this.t*1.3)>.2){let n=Kt.x;Kt.x=Kt.x*.6-Kt.z*.8,Kt.z=Kt.z*.6+n*.8}}hunt(t){let e=this.G,i=this.D,n=this.target(),s=Me(this.p,n.p),a=Math.abs(n.p.y-this.p.y);if(this.k==="warlord")return this.boss(t,n,s);if(this.path(n,t),n===e.P&&e.P.dead)return 0;if(a<1.4&&s<i.reach+(this.k==="ripper"?.1:0)&&this.cd<=0&&e.token(this))return this.attack(this.k==="ripper"?Li(["clawR","clawL"]):Li(i.atk),n),0;if(this.k==="ripper"&&this.clear&&s>2.6&&s<4.6&&this.cd<=0&&a<1&&e.token(this))return this.attack("lunge",n),0;if(this.k==="stalker"&&this.clear&&s>4&&s<10&&this.cd<=-.4&&e.token(this))return this.leap(n.p,!1),0;if(this.cd>0&&s<4&&this.k!=="thrall"){this.strafe=n.p;let o=Math.sin(this.t*.7+this.home.x)>0?1:-1,l=Kt.x,c=Kt.z,h=s<2.7?-.7:.1;return Kt.set(l*h-c*o,0,c*h+l*o).normalize(),i.sp*.42}return s<i.reach*.72?(this.face(n.p,t),0):(this.dist>75&&this.st!=="siege"&&(this.hunting=!1,this.st="idle",this.aw=0),i.sp*(this.k==="thrall"&&s>9?1.15:1))}boss(t,e,i){let n=this.G,s=this.hp/this.D.hp;if(this.phase<2&&s<[.68,.35][this.phase])return this.phase++,this.c.play("roar"),this.atk={n:"roar",tr:{hit:[9]},h:1,T:e},n.a.play("roar",this.p),n.shake=.5,n.ui.say("INES",this.phase===1?"He is calling them. Watch your back!":"He is bleeding. Do not let up!"),n.bossAdds(this.phase),0;if(this.path(e,t),this.cd<=0){if(i<5.4)return this.attack(Li(this.D.atk),e),0;if(i>8.5&&Math.random()<t*1.4)return this.leap(e.p,!1,4.2),0}return i<3.4?(this.face(e.p,t,2.5),0):this.D.sp*(1+(1-s)*.45)}siege(t){let e=this.G,i=e.W,n=this.D,s=this.target(),a=Me(this.p,s.p),o=e.inside(this.p);if(a<(o?11:6.5)&&(Ce.copy(this.p),Ce.y+=1,gi.copy(s.p),gi.y+=1,this.pt2=(this.pt2||0)-t,this.pt2<=0&&(this.pt2=.3,this.cl2=i.ray(Ce,gi,!0)>=1),this.cl2))return this.hunt(t);if(o){let x=i.gen,m=W(x.x,0,x.z);if(Me(this.p,m)<2.1)return this.cd<=0&&this.attack(Li(n.atk),{p:m,structure:g=>e.hitGen(g)}),this.face(m,t),0;if(Kt.subVectors(m,this.p).setY(0).normalize(),this.hitCol){let g=Kt.x,v=this.home.x>0?1:-1;Kt.x=Kt.x*.3-Kt.z*v,Kt.z=Kt.z*.3+g*v}return n.sp}if(!this.seg||(this.t2=(this.t2||0)-t)<=0){this.t2=3;let x=1e9;for(let m of i.segs){let g=Me(this.p,m)-(m.broken||m.open?14:0)+At(3);g<x&&(x=g,this.seg=m)}this.off??=At(-1,1)}let c=this.seg,h=c.L*.42*this.off,f=Math.abs(c.nx)>.5,u=c.broken||c.open,d=W(c.x+(f?0:h*(u?.5:1))+c.nx*(u?-3:.3),0,c.z+(f?h*(u?.5:1):0)+c.nz*(u?-3:.3)),p=Me(this.p,d);if(!u){if(this.k==="stalker"&&p<5.5&&this.cd<=0)return this.leap(W(this.p.x-c.nx*9,0,this.p.z-c.nz*9),!0,4.2),0;if(p<.95+this.r)return this.cd<=0&&this.attack(Li(n.atk),{p:d,structure:x=>e.hitSeg(c,x,this)}),this.face(W(this.p.x-c.nx,0,this.p.z-c.nz),t),0}if(Kt.subVectors(d,this.p).setY(0).normalize(),this.hitCol&&this.hitCol!==c.col){let x=Kt.x,m=this.off>0?1:-1;Kt.x=Kt.x*.5-Kt.z*m,Kt.z=Kt.z*.5+x*m}return n.sp*(this.k==="thrall"?1.05:.85)}},Ra=class extends Kl{constructor(t,e,i,n){super(),this.k=e,this.name=e==="mara"?"Mara":"Cole",this.init(t,e,i,n),this.hp=this.max=150,this.on=!1,this.met=!1,this.cd=1,this.gun=Ta(e==="mara"?"carbine":"shotgun"),t.g.scene.add(this.gun),this.r=.34,this.post=e==="mara"?W(-4.5,0,69):W(4.5,0,69),this.shotT=0,this.wait=W(i,0,n)}hurt(t){this.down||(this.hp-=t*.7,this.G.g.blood(this.c.world("chest"),null,8),this.hp<=0?(this.down=!0,this.dT=30,this.hp=0,this.G.ui.say(this.name.toUpperCase(),Li(["I am down! Get over here!","I can\u2019t stand. Help me!"]))):this.c.act||this.c.play("hit"))}up(){this.down=!1,this.hp=this.max*.6}update(t){let e=this.G,i=e.P,n=e.W,s=this.c;this.t+=t,this.cd-=t;let a={},o=this.p.distanceTo(i.p);if(s.root.visible=this.gun.visible=o<70&&this.show!==!1,!s.root.visible&&!this.on)return;if(this.down){a.down=1,this.stop(t),this.dT-=t,this.dT<=0&&(this.up(),e.ui.say(this.name.toUpperCase(),"Still breathing. Keep moving.")),this.gun.visible=!1,s.update(t,a),this.sync();return}this.hp=Math.min(this.max,this.hp+t*(e.S.night?1.2:4));let l=null,c=24;if(this.on||o<14)for(let d of e.foes){if(d.dead||!d.vis||!(d.hunting||d.st==="siege"||d.st==="stag"))continue;let p=this.p.distanceTo(d.p)-(d.st==="stag"?-4:0);p<c&&(c=p,l=d)}l&&(this.lt=(this.lt||0)-t,this.lt<=0&&(this.lt=.25,Ce.copy(this.p),Ce.y+=1.5,gi.copy(l.p),gi.y+=1.2,this.los=n.ray(Ce,gi)>=1),this.los||(l=null));let h=0;Kt.set(0,0,0);let f=!this.on||this.holdP||e.S.night&&e.inside(i.p),u=this.on?this.holdP||(f?this.post:null):this.wait;if(u){let d=Me(this.p,u);if(d>1){if(Kt.subVectors(u,this.p).setY(0).normalize(),h=d>4?4.6:2.4,this.hitCol){let p=Kt.x;Kt.x=Kt.x*.4-Kt.z,Kt.z=Kt.z*.4+p}d>40&&this.on&&this.p.copy(u)}}else{let d=Me(this.p,i.p),p=this.k==="mara"?1:-1;if(d>26||Math.abs(i.p.y-this.p.y)>3&&d>12){let x=W(i.p.x-Math.sin(e.yaw)*5+p,0,i.p.z-Math.cos(e.yaw)*5);n.blk[Math.floor(x.x-n.nx0)+Math.floor(x.z-n.nz0)*n.nw]||(this.p.copy(x),this.p.y=n.floor(x.x,x.z,i.p.y))}d>3.6||d>2.6&&i.sp>2?(Ce.copy(this.p),Ce.y+=.8,gi.copy(i.p),gi.y+=.8,n.ray(Ce,gi,!0)>=1?Kt.set(i.p.x-this.p.x+Math.cos(e.yaw)*p*1.4,0,i.p.z-this.p.z-Math.sin(e.yaw)*p*1.4).normalize():n.dirTo(this.p.x,this.p.z,Kt),h=d>7?5.6:i.crouch>.5?1.9:Math.max(2.6,i.sp)):d<1.1&&(Kt.subVectors(this.p,i.p).setY(0).normalize(),h=1.5)}if(a.crouch=!e.S.night&&i.crouch>.5&&!l?1:0,l){h*=.6;let d=this.p.distanceTo(l.p)<1.9;h?this.go(Kt,h,t,!1):this.stop(t),this.face(l.p,t,9),a.aim=1,d&&!l.D.armor&&(Kt.subVectors(this.p,l.p).setY(0).normalize(),this.go(Kt,2.6,t,!1)),Ce.copy(this.p),Ce.y+=1.45;let p=l.c.world("chest",gi);if(a.pitch=Math.atan2(p.y-Ce.y,Me(p,Ce)),a.rel=ii(this.yaw,Math.atan2(this.v.x,this.v.z)),this.cd<=0&&Math.abs(ii(this.yaw,Math.atan2(l.p.x-this.p.x,l.p.z-this.p.z)))<.25){let x=this.k==="cole";if(this.cd=x?At(1.2,1.7):At(.45,.8),!x||c<13){e.a.play(x?"shotgun":"carbine",this.p);let m=W().subVectors(p,Ce).normalize();e.muzzle(this.gun,m),Math.random()<.82&&l.hurt(x?30*oe(1.3-c/14,.3,1):13,{type:"gun",dir:m,at:p.clone(),ally:1,head:Math.random()<.15}),this.kick=1}}}else h?this.go(Kt,h,t,!0,9):this.stop(t);!this.on&&!l&&o<9&&this.face(i.p,t,3),this.step(t,this.r),a.speed=this.sp,s.update(t,a),this.sync(),e.holdGun(this,l?a.pitch:-.55,l?0:.5)}};var be=r=>document.querySelector(r),Zn=W(),Ss=(r,t)=>Object.entries(r).map(([e,i])=>{let n=t(e),s=`${Vi[e][0]} ${Math.min(n,999)}/${i}`;return n<i?`<em>${s}</em>`:s}).join(", ");var Ql=class{constructor(t){this.G=t,this.subs=[],this.last={},this.mk=[];let e=be("#x").children;[[-1,-14,2,8],[-1,6,2,8],[-14,-1,8,2],[6,-1,8,2],[-1,-1,2,2]].forEach(([i,n,s,a],o)=>Object.assign(e[o].style,{left:i+"px",top:n+"px",width:s+"px",height:a+"px"})),this.xs=e}set(t,e){this.last[t]!==e&&(this.last[t]=e,be(t).innerHTML=e)}show(t,e=!0){be(t).classList.toggle("on",e)}load(t,e){be("#load i b").style.width=t*100+"%",e&&(be("#load span").textContent=e)}toast(t,e=""){let i=document.createElement("p");i.textContent=t,i.className=e;let n=be("#toast");for(n.append(i);n.children.length>6;)n.firstChild.remove();setTimeout(()=>i.remove(),3200)}say(t,e,i){this.subs.push({who:t,text:e,t:i||1.6+e.length*.052})}clearSubs(){this.subs=[],this.cs=null}news(t){let e=be("#news");e.textContent=t,e.classList.add("on"),clearTimeout(this.nt),this.nt=setTimeout(()=>e.classList.remove("on"),5200)}hint(t,e=9){let i=be("#hint");i.innerHTML=t,i.style.display="block",this.ht=e}tick(t){let e=this.G,i=e.P,n=e.S,s=e.g.cam;if(!this.cs||(this.cs.t-=t)<=0){let S=this.cs=this.subs.shift()||null;S&&e.a.play("radio"),be("#sub").innerHTML=S?`<b>${S.who}</b>${S.text}`:""}this.ht>0&&(this.ht-=t)<=0&&(be("#hint").style.display="none"),be("#hpr").style.strokeDashoffset=195*(1-oe(i.hp/i.max)),be("#str").style.strokeDashoffset=151*(1-oe(i.st/i.stMax)),this.txt("#lvl",n.lvl),this.set("#team",e.allies.filter(S=>S.on).map(S=>`<div>${S.name} <b>${S.down?"DOWN":Math.ceil(S.hp)}</b></div>`).join("")+(n.pts?`<div style="color:var(--red)">${n.pts} skill point${n.pts>1?"s":""}</div>`:"")+(i.hid?"<div>Hidden</div>":""));let a=i.gun,o=a==="shotgun"?"shells":"rounds";this.set("#gun",`<b>${i.mag[a]}</b><span> / ${e.count(o)}</span><small>${a==="shotgun"?"Pump shotgun":"Carbine"}</small><em>Dressing <b>${e.count("medkit")}</b> &nbsp; Purge <b>${e.count("purge")}</b></em>`);let l=be("#x");l.classList.toggle("on",i.aim>.5),l.classList.toggle("hit",e.hitT>0);let c=3+i.spread*90;this.xs[0].style.top=-8-c+"px",this.xs[1].style.top=c+"px",this.xs[2].style.left=-8-c+"px",this.xs[3].style.left=c+"px";let h=e.obj;if(this.set("#obj",`<b>${h.t}</b><small>${h.d||""}</small>`),n.night)this.set("#clock",`Night ${n.nights+1}<b>${e.nightLeft()} left</b>Generator ${Math.ceil(e.W.gen.hp/e.W.gen.max*100)}%<i><b style="display:block;width:${e.W.gen.hp/e.W.gen.max*100}%"></b></i>`);else if(n.home&&!e.noClock()){let S=Math.max(0,n.time|0);this.set("#clock",`Nightfall in<b>${S/60|0}:${String(S%60).padStart(2,"0")}</b>`)}else this.set("#clock","");let f="",u=e.yaw,d=280,p=(S,y,b)=>{let A=-ii(u,S);Math.abs(A)<1.5&&(f+=`<span class="${b}" style="left:${50+A/1.5*50}%">${y}</span>`)};[["N",Math.PI,"c"],["NE",Math.PI*.75,""],["E",Math.PI/2,"c"],["SE",Math.PI/4,""],["S",0,"c"],["SW",-Math.PI/4,""],["W",-Math.PI/2,"c"],["NW",-Math.PI*.75,""]].forEach(([S,y,b])=>p(y,S,b));let x=S=>Math.hypot(S.x-i.p.x,S.z-i.p.z),m=h.m||[];for(let S of m.length>2?[...m].sort((y,b)=>x(y)-x(b)).slice(0,1):m)p(Math.atan2(S.x-i.p.x,S.z-i.p.z),"&#9670; "+Math.round(Math.hypot(S.x-i.p.x,S.z-i.p.z))+" m","o");this.set("#comp",f);let g="",v=innerWidth,M=innerHeight,_=(S,y,b)=>(Zn.set(S,y,b).project(s),Zn.z<1&&Math.abs(Zn.x)<1&&Math.abs(Zn.y)<1?[(Zn.x*.5+.5)*v,(-Zn.y*.5+.5)*M]:null);for(let S of h.m||[]){let y=_(S.x,S.y||2.2,S.z);y&&(g+=`<div class="mk" style="left:${y[0]}px;top:${y[1]}px"><i></i>${S.l||""}</div>`)}for(let S of e.foes)if(!(S.dead||!S.vis)){if(S.aw>.05&&S.st!=="siege"&&!S.hunting&&S.dist<34){let y=S.c.world("head",Zn),b=_(y.x,y.y+.38,y.z);b&&(g+=`<svg class="aw" style="left:${b[0]}px;top:${b[1]}px" viewBox="0 0 26 26"><path d="M3 5h20L13 23z" fill="rgba(0,0,0,.5)" stroke="#fff" stroke-width="1.5"/><path d="M3 5h20L13 23z" fill="#e8261a" style="clip-path:inset(${100-S.aw*100}% 0 0 0)"/></svg>`)}if(e.senseT>0&&S.dist<45){let y=_(S.p.x,S.p.y+1.1,S.p.z);y&&(g+=`<div class="mk" style="left:${y[0]}px;top:${y[1]}px;color:#ff5a4a;font-size:24px">&#9679;</div>`)}if(S.st==="stag"&&S.dist<4){let y=S.c.world("chest",Zn),b=_(y.x,y.y,y.z);b&&(g+=`<div class="mk" style="left:${b[0]}px;top:${b[1]}px;font-size:22px"><i></i>F</div>`)}}if(e.senseT>0){for(let S of e.W.loot)if(!S.open&&Math.hypot(S.x-i.p.x,S.z-i.p.z)<32){let y=_(S.x,S.y+.7,S.z);y&&(g+=`<div class="mk" style="left:${y[0]}px;top:${y[1]}px;font-size:20px">&#9671;</div>`)}}this.set("#marks",g),this.set("#pr",e.prompts.map(S=>S.bar!==void 0?`<i><b style="width:${S.bar*100}%"></b></i>`:`<p class="${S.no?"no":""}"><kbd>${S.k}</kbd>${S.t}${S.s?`<small>${S.s}</small>`:""}</p>`).join(""));let w=e.boss;be("#boss").style.display=w&&!w.dead?"block":"none",w&&this.set("#boss",`<span>The Warlord</span><i><b style="width:${oe(w.hp/w.D.hp)*100}%"></b></i>`)}txt(t,e){this.last[t]!==e&&(this.last[t]=e,be(t).textContent=e)}bag(){let t=this.G,e=t.S,i=d=>`<svg viewBox="0 0 24 24"><path d="${Vi[d][2]}"/></svg>`,n=[];for(let d in Vi){let p=e.inv[d]||0;for(;p>0;){let x=Math.min(p,Vi[d][1]);n.push(`<div class="cell full">${i(d)}${Vi[d][0]}<b>${x}</b></div>`),p-=x}}let s=t.cap();for(;n.length<s;)n.push('<div class="cell"></div>');be("#slots").innerHTML=n.join(""),be("#bagT").textContent=`Satchel ${t.used()}/${s}`;let a=Object.entries(e.stash).filter(d=>d[1]>0).map(([d,p])=>`${Vi[d][0]} ${p}`).join(", "),o=t.atHome();be("#stashL").textContent=o?"Safehouse stash: "+(a||"empty")+". Crafting here also uses the stash.":"Leave materials in the safehouse stash to free up space.";let l=d=>t.have(d),c=be("#recs");c.innerHTML="";for(let[d,p,x]of Rd){let m=document.createElement("div");m.className="rec";let g=t.can(x)&&(t.room(d)>=p||o);m.innerHTML=`<div>${Vi[d][0]} x${p}<small>${Ss(x,l)}</small></div>`;let v=document.createElement("button");v.className="btn",v.textContent="Craft",v.disabled=!g,v.onclick=()=>{t.craft(d,p,x),this.bag()},m.append(v),c.append(m)}let h=t.nearBench(),f=be("#ups");f.innerHTML=h?"":'<p style="color:var(--dim);font-size:16px">Stand at the safehouse workbench to upgrade your gear.</p>';for(let d in Vh){let[p,x,m,g]=Vh[d];if(g&&!e.up[g])continue;let v=document.createElement("div");v.className="rec",v.innerHTML=`<div>${p}<small>${x}</small><small>${e.up[d]?"":Ss(m,l)}</small></div>`;let M=document.createElement("button");M.className="btn",M.textContent=e.up[d]?"Fitted":"Fit",M.disabled=e.up[d]||!h||!t.can(m),M.onclick=()=>{t.pay(m),e.up[d]=1,t.a.play("hammer"),t.recalc(),this.bag()},v.append(M),f.append(v)}be("#skT").textContent=`Skills: ${e.pts} point${e.pts===1?"":"s"} (${e.xp}/${t.need()} XP)`;let u=be("#sks");u.innerHTML="";for(let d of["Ranger","Berserker","Shade"]){let p=document.createElement("div");p.innerHTML=`<h4>${d}</h4>`;for(let x in Aa)if(Aa[x][0]===d){let m=document.createElement("button");m.className=e.sk[x]?"own":"",m.disabled=!!e.sk[x]||e.pts<1,m.innerHTML=`${Aa[x][1]}<small>${Aa[x][2]}</small>`,m.onclick=()=>{e.sk[x]=1,e.pts--,t.a.play("level"),t.recalc(),this.bag()},p.append(m)}u.append(p)}}keys(){return'<div class="keys">'+[["Move","W A S D"],["Look","Mouse"],["Sprint","Shift"],["Crouch","C"],["Dodge, climb over","Space"],["Axe attack","Left click"],["Heavy axe attack","V, or hold left click"],["Parry","Q"],["Aim gun","Right click"],["Fire while aiming","Left click"],["Reload","R"],["Shotgun, carbine","1, 2"],["Finish, silent kill, leap","F"],["Use, loot, revive","E"],["Build or repair","Hold B"],["Throw purge charge","G"],["Use dressing","H"],["Hunter sense","X"],["Flashlight","T"],["Satchel, craft, skills","Tab"],["Allies follow or hold","Z"],["Pause","Esc"]].map(([t,e])=>`<p>${t}<span>${e}</span></p>`).join("")+"</div>"}settings(){let t=this.G.opt;return`<label class="set">Quality<select id="oQ">${["low","medium","high"].map(e=>`<option ${t.q===e?"selected":""}>${e}</option>`).join("")}</select></label><label class="set">Mouse sensitivity<input id="oS" type="range" min=".3" max="2.5" step=".05" value="${t.sens}"></label><label class="set">Volume<input id="oV" type="range" min="0" max="1" step=".02" value="${t.vol}"></label><label class="set">Brightness<input id="oB" type="range" min=".7" max="1.8" step=".02" value="${t.br}"></label><label class="set">Invert vertical look<input id="oI" type="checkbox" ${t.inv?"checked":""}></label><p style="color:var(--dim);margin-top:10px;font-size:16px">Changing quality restarts the game from your last checkpoint.</p>`}bindSettings(){let t=this.G,e=t.opt,i=()=>{localStorage.damnedOpt=JSON.stringify(e)};be("#oQ").onchange=n=>{e.q=n.target.value,i(),location.reload()},be("#oS").oninput=n=>{e.sens=+n.target.value,i()},be("#oV").oninput=n=>{e.vol=+n.target.value,t.a.setVol(e.vol),i()},be("#oB").oninput=n=>{e.br=+n.target.value,i()},be("#oI").onchange=n=>{e.inv=n.target.checked,i()}}card(t,e,i){let n=be("#card");n.querySelector("h1").textContent=t,n.querySelector("p").textContent=e;let s=n.querySelector(".row");s.innerHTML="";for(let[a,o]of i){let l=document.createElement("button");l.className="btn",l.textContent=a,l.onclick=()=>{this.show("#card",!1),o()},s.append(l)}this.show("#card")}cine(t,e,i){let n=be("#cine"),s=n.querySelector("video"),a=n.querySelector(".cap"),o=!1,l,c=performance.now(),h=()=>{o||(o=!0,s.pause(),clearInterval(l),removeEventListener("keydown",f,!0),removeEventListener("mousedown",f,!0),this.show("#cine",!1),i())},f=d=>{performance.now()-c>350&&(d.preventDefault(),d.stopPropagation(),h())};this.show("#cine"),a.textContent="",s.src=t,s.volume=oe(this.G.opt.vol),s.currentTime=0,s.onended=h,s.onerror=()=>setTimeout(h,200);let u=s.play();u&&u.catch(()=>{s.muted=!0,s.play().catch(h)}),l=setInterval(()=>{let d=(performance.now()-c)/1e3,p="";for(let[x,m]of e)d>=x&&(p=m);a.textContent=p,d>14&&h()},80),addEventListener("keydown",f,!0),addEventListener("mousedown",f,!0)}};var Ca=r=>document.querySelector(r),wi=W(),dy=W(),jl=W(),Pa=W(),tn=Math.PI,xr=r=>new xt(r),tc=()=>({mode:"story",inv:{shells:6,medkit:1,cloth:1},stash:{},sk:{},up:{},xp:0,lvl:1,pts:0,nights:0,night:!1,time:600,home:!1,crossed:!1,gen:!1,mara:!1,cole:!1,church:!1,boss:!1,sacs:[],opened:[],dead:[],notes:[],segs:null,slots:null,kills:0,silent:0,t:0,mag:{shotgun:6,carbine:0},carbine:!1,seen:{},hp:100}),ws={dusk:{fog:5661802,den:.0105,top:3292226,hor:7701898,gl:.6,fire:.6,hemi:2.5,hc:10729408,gc:4275770,sun:2.3,sc:12176340,exp:1.42,env:1.1},late:{fog:3753036,den:.012,top:1844008,hor:4937566,gl:.5,fire:.9,hemi:1.7,hc:9216688,gc:3157035,sun:1.5,sc:10729158,exp:1.42,env:.8},night:{fog:2042418,den:.0145,top:790805,hor:2503227,gl:.14,fire:1.15,hemi:1.5,hc:8362672,gc:2236192,sun:1.05,sc:9480644,exp:1.65,env:.6},dawn:{fog:9274231,den:.0085,top:5002072,hor:11903364,gl:1.9,fire:.3,hemi:2.5,hc:13681844,gc:4866104,sun:4.4,sc:16765600,exp:1.4,env:1.2},metro:{fog:2106399,den:.017,hemi:.62,hc:11054232,gc:3354666,sun:0,exp:1.45,env:.28},church:{fog:4868930,den:.013,hemi:1.15,hc:12630176,gc:3814187,sun:0,exp:1.42,env:.5},shop:{fog:3753036,den:.012,hemi:.9,hc:11055272,gc:3354668,sun:0,exp:1.42,env:.4}},ec=class{constructor(t,e,i,n){Object.assign(this,{g:t,W:e,a:i,opt:n,foes:[],allies:[],prompts:[],keys:{},yaw:tn/2,pitch:-.05,shake:0,ts:1,slow:0,hitT:0,senseT:0,senseC:0,mode:"menu",t:0,picks:[],bombs:[],obj:{t:""},holdT:0,cur:{},ft:0,S:tc()}),this.ui=new Ql(this);let s=this.g.scene;e.roofs.forEach((o,l)=>l<4&&t.rainU.uZ.value[l].set(...o));let a=new bs("hero");s.add(a.root),this.P={c:a,p:W(-160,0,2),v:W(),yaw:tn/2,hp:100,max:100,st:100,stMax:100,aim:0,crouch:0,spread:0,mag:this.S.mag,gun:"shotgun",sp:0,vy:0,inv:0,hurt:(o,l,c)=>this.hurtP(o,l,c)},this.axes=["L","R"].map((o,l)=>{let c=zh(),h=zh();return c.position.set(0,-.07,0),a.b["hand"+o].add(c),h.position.set(l?-.17:.17,-.02,-.1),h.rotation.set(1.9,0,l?.2:-.2),a.b.hips.add(h),{h:c,b:h}}),this.guns={shotgun:Ta("shotgun"),carbine:Ta("carbine")},this.allies=[new Ra(this,"mara",128.5,-3),new Ra(this,"cole",-45.6,-24)],this.input(),this.slotMeshes(),this.sentT=0,this.beam=new Lt(new _i(1,20,14),new Ge({color:xr(9063679).multiplyScalar(3),transparent:!0,opacity:0,blending:2,depthWrite:!1})),this.beam.visible=!1,s.add(this.beam),this.purL=t.light(W(),9063679,160,24,0),this.purL.on=!1,this.muz=new Lt(new rs(.07,1),new Ge({color:xr(16756816).multiplyScalar(1.6),transparent:!0,blending:2})),this.muz.visible=!1,s.add(this.muz),this.applyLight(1)}input(){let t=this.keys,e=this.g.r.domElement;addEventListener("keydown",i=>{if(i.repeat){i.code==="Tab"&&i.preventDefault();return}t[i.code]=1,(["Tab","Space","ArrowUp","ArrowDown"].includes(i.code)||i.ctrlKey&&this.mode==="play")&&i.preventDefault(),this.key(i.code)}),addEventListener("keyup",i=>{t[i.code]=0}),addEventListener("blur",()=>{for(let i in t)t[i]=0;this.md=this.rd=0}),addEventListener("mousemove",i=>{if(this.mode!=="play"||!(document.pointerLockElement||this.drag))return;let n=.0021*this.opt.sens*(this.P.aim>.5?.6:1);this.yaw-=oe(i.movementX,-160,160)*n,this.pitch=oe(this.pitch-oe(i.movementY,-160,160)*n*(this.opt.inv?-1:1),-1.15,1)}),e.addEventListener("mousedown",i=>{if(this.mode==="play"){if(!document.pointerLockElement&&!this.drag){this.lock();return}i.button===0&&(this.md=1,this.mdT=0,this.P.aim>.5&&this.fire()),i.button===2&&(this.rd=1)}}),addEventListener("mouseup",i=>{i.button===0&&(this.md&&this.mode==="play"&&this.P.aim<.5&&this.mdT<.32&&this.swing("light"),this.md=0),i.button===2&&(this.rd=0)}),addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("wheel",i=>{this.mode==="play"&&this.S.carbine&&Math.abs(i.deltaY)>5&&this.swap(this.P.gun==="shotgun"?"carbine":"shotgun")}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.mode==="play"&&!this.drag&&!this.noPause&&this.pause()})}lock(){let t=this.g.r.domElement;try{let e=t.requestPointerLock();e&&e.catch&&e.catch(()=>{this.lockFail=(this.lockFail||0)+1,this.lockFail>2&&(this.drag=!0)})}catch{this.drag=!0}}key(t){let e=this.P,i=this.S;if(this.mode==="note"){this.ui.show("#note",!1),this.play();return}if(this.mode==="bag"){(t==="Tab"||t==="Escape"||t==="KeyI")&&(this.ui.show("#bag",!1),this.play());return}if(this.mode==="pause"){t==="Escape"&&Ca("#pRes").click();return}if(!(this.mode!=="play"||e.dead)){if(t==="Escape"||t==="KeyP"){this.pause();return}if(t==="Tab"||t==="KeyI"){this.mode="bag",this.free(),this.ui.bag(),this.ui.show("#bag");return}if(t==="KeyC"&&(e.wantC=!e.wantC),t==="KeyT"&&(e.torch=!e.torch,this.a.play("ui")),t==="KeyR"&&this.reload(),t==="Digit1"&&this.swap("shotgun"),t==="Digit2"&&this.swap("carbine"),t==="KeyH"&&this.heal(),t==="KeyG"&&this.throwP(),t==="KeyX"&&this.sense(),t==="Space"&&this.dodge(),t==="KeyQ"&&this.parry(),t==="KeyV"&&this.swing("heavy"),t==="KeyF"&&this.fin&&this.fin(),t==="KeyE"&&this.use&&this.use(),t==="KeyZ"){let n=this.allies.filter(s=>s.on);if(n.length){let s=!n[0].holdP;n.forEach(a=>a.holdP=s?a.p.clone():null),this.ui.toast(s?"Allies: hold here":"Allies: follow"),this.a.play("ui")}}}}free(){this.noPause=!0,document.exitPointerLock?.(),setTimeout(()=>this.noPause=!1,250),this.md=this.rd=0}play(){this.mode="play",this.ui.show("#hud"),this.lock()}pause(){this.mode="pause",this.free(),Ca("#pT").textContent="Paused",Ca("#pBody").innerHTML=this.ui.settings()+'<h3 style="margin-top:20px">Controls</h3>'+this.ui.keys(),this.ui.bindSettings(),this.ui.show("#pause")}cap(){return this.S.up.bag?14:10}used(t=this.S.inv){let e=0;for(let i in t)e+=Math.ceil((t[i]||0)/Vi[i][1]);return e}count(t){return this.S.inv[t]||0}atHome(){let t=this.P.p;return Math.abs(t.x)<29&&t.z>54&&t.z<100}nearBench(){return Me(this.P.p,this.W.bench)<2.6}have(t){return this.count(t)+(this.atHome()&&this.S.stash[t]||0)}can(t){return Object.entries(t).every(([e,i])=>this.have(e)>=i)}room(t){let e=Vi[t][1],i=this.count(t),n=this.cap()-this.used();return(e-i%e)%e+n*e}give(t,e,i){let n=Math.min(e,this.room(t));return n>0&&(this.S.inv[t]=this.count(t)+n,i||this.ui.toast(`+${n} ${Vi[t][0]}`)),e-n}pay(t){for(let e in t){let i=t[e];if(this.atHome()){let n=Math.min(i,this.S.stash[e]||0);this.S.stash[e]=(this.S.stash[e]||0)-n,i-=n}this.S.inv[e]=this.count(e)-i}}craft(t,e,i){this.pay(i);let n=this.give(t,e,1);n>0&&(this.S.stash[t]=(this.S.stash[t]||0)+n),this.a.play("craft")}recalc(){let t=this.P;t.stMax=this.S.sk.lungs?140:100,t.max=100+(this.S.lvl-1)*4}need(){return Math.round(90*Math.pow(this.S.lvl,1.28))}xp(t,e){let i=this.S;for(i.xp+=t,this.ui.toast(`+${t} XP${e?" "+e:""}`,"xp");i.xp>=this.need();)i.xp-=this.need(),i.lvl++,i.pts++,this.recalc(),this.P.hp=Math.min(this.P.max,this.P.hp+20),this.a.play("level"),this.ui.toast("Level "+i.lvl+". Press Tab to spend a skill point","xp")}busy(){let t=this.P;return t.roll>0||t.tw||t.ex||t.dead||t.useT>0}axeDmg(){let t=this.S;return(1+(t.up.axe1?.25:0)+(t.up.axe2?.25:0))*(t.sk.edge?1.2:1)*(1+(t.lvl-1)*.03)}gunDmg(){return(this.S.sk.steady?1.2:1)*(1+(this.S.lvl-1)*.025)}noise(t,e=this.P.p){t*=this.S.sk.soft?.5:1;for(let i of this.foes)i.hear(e,t)}swing(t){let e=this.P;if(this.busy()||e.aim>.5)return;let i=e.c.act;if(i&&e.sw){i.t>i.tr.hit[0]+.04&&(e.next=t);return}if(e.st<(t==="heavy"?22:7))return;e.st-=t==="heavy"?24:9,e.stD=.6,e.reT>0&&(e.reT=0);let n=t==="heavy"?"heavy":["slash1","slash2","slash3"][e.combo=e.comboT>0?((e.combo||0)+1)%3:0];e.comboT=1,e.c.play(n,{speed:t==="heavy"?this.S.up.axe2?1.15:1:1.12}),e.sw={n,hit:!1,k:t};let s=null,a=4.6,o=this.wish(wi)?Math.atan2(wi.x,wi.z):this.yaw;for(let l of this.foes){if(l.dead||!l.vis)continue;let c=Me(e.p,l.p)-l.r;if(c>3.6||Math.abs(l.p.y-e.p.y)>2)continue;let h=Math.abs(ii(o,Math.atan2(l.p.x-e.p.x,l.p.z-e.p.z))),f=c+h*1.3;h<1.7&&f<a&&(a=f,s=l)}e.lock=s,e.face=s?null:o,this.a.play("swing",e.p),this.noise(4.5)}swingHit(){let t=this.P,e=t.sw.k,i=e==="heavy"?2.45:2.05,n=0;for(let s of this.foes){if(s.dead||s.air||Me(t.p,s.p)-s.r>i||Math.abs(s.p.y-t.p.y)>1.8||Math.abs(ii(t.yaw,Math.atan2(s.p.x-t.p.x,s.p.z-t.p.z)))>(t.sw.n==="slash3"?1.5:1.1))continue;let l=W(s.p.x-t.p.x,0,s.p.z-t.p.z).normalize(),c=(e==="heavy"?62:t.sw.n==="slash3"?38:27)*this.axeDmg();s.hurt(c,{type:e==="heavy"?"heavy":"axe",dir:l,poise:e==="heavy"?58*(this.S.up.axe2?1.4:1):17,big:e==="heavy"}),n++}for(let s of this.W.sacs)!s.dead&&Math.hypot(s.x-t.p.x,s.z-t.p.z)<2.4&&(this.hitSac(s,e==="heavy"?9:4),n++);n&&(this.stop=e==="heavy"?.085:.05,this.shake=Math.max(this.shake,e==="heavy"?.28:.14))}dodge(){let t=this.P;if(this.busy())return;let e=this.wish(wi)?Math.atan2(wi.x,wi.z):this.yaw,i=Math.sin(e),n=Math.cos(e),s=0;for(let a of this.W.near(t.p.x+i*.8,t.p.z+n*.8)){if(!a.on||a.thin)continue;let[o,l]=this.W.loc(a,t.p.x+i*.8,t.p.z+n*.8);Math.abs(o)<a.hw+.15&&Math.abs(l)<a.hd+.15&&a.y1>t.p.y+.4&&a.y0<t.p.y+1.2&&(s=Math.max(s,a.y1))}if(s&&s-t.p.y<1.75){let a=W(t.p.x+i*1.35,s+.02,t.p.z+n*1.35),o=a.clone();if(this.W.resolve(o,.3,.1),o.distanceTo(a)<.5){t.tw={a:t.p.clone(),b:a,t:0,d:.42+(s-t.p.y)*.16,up:1},t.yaw=e,t.sw=null,t.c.act=null;return}}t.st<16||(t.st-=19,t.stD=.7,t.roll=.001,t.rollY=e,t.yaw=e,t.sw=null,t.c.act=null,t.reT=0,this.a.play("swing",t.p),this.noise(5))}parry(){let t=this.P;this.busy()||t.aim>.5||t.parT>-.25||(t.parT=.3,t.sw=null,t.c.play("parry"))}hurtP(t,e,i){let n=this.P;if(!(n.dead||n.ex||this.god)&&!(n.tw&&n.tw.kill)){if(n.roll>0&&n.roll<.75){e&&!n.pd&&(n.pd=1,this.slow=.32,n.st=Math.min(n.stMax,n.st+14),this.ui.toast("Perfect dodge"));return}if(n.parT>0&&e&&!i&&e.k!=="warlord"){this.a.play("clang",n.p),this.g.sparks(jl.copy(n.p).setY(n.p.y+1.3).add(W(Math.sin(n.yaw)*.6,0,Math.cos(n.yaw)*.6)),24),e.poise=0,e.hurt(4,{type:"parry",poise:999}),this.slow=.35,this.shake=.2,n.parT=0,this.xp(4,"parry");return}t*=this.S.up.coat?.8:1,n.hp-=t,n.hurtT=1,this.shake=Math.max(this.shake,.3),this.a.play("hurt"),this.g.blood(n.c.world("chest"),null,10),!n.sw&&!n.useT&&n.c.play("hit"),e&&(wi.subVectors(n.p,e.p).setY(0).normalize(),n.v.addScaledVector(wi,i?7:3)),n.useT>0&&t>12&&(n.useT=0,n.c.act=null),n.hp<=0&&this.die("You fell in the dark.")}}die(t){let e=this.P;e.dead||(e.dead=!0,e.hp=0,e.fallT=0,this.slow=.8,this.a.play("hurt"),this.why=t)}heal(){let t=this.P;this.busy()||t.sw||!this.count("medkit")||t.hp>=t.max-1||(t.useT=1.15,t.useF=()=>{this.S.inv.medkit--,t.hp=Math.min(t.max,t.hp+55),this.a.play("heal")},t.c.play("use"),this.a.play("loot"))}throwP(){let t=this.P;this.busy()||t.sw||!this.count("purge")||(this.S.inv.purge--,t.c.play("throwIt"),t.thT=.3,t.face=this.yaw)}swap(t){let e=this.P;t===e.gun||t==="carbine"&&!this.S.carbine||(e.gun=t,e.reT=0,this.a.play("reload"))}reload(){let t=this.P,e=t.gun==="shotgun",i=e?6:20,n=e?"shells":"rounds";t.reT>0||t.mag[t.gun]>=i||!this.count(n)||this.busy()||(t.reT=(e?.42:1.4)*(this.S.sk.quick?.6:1))}sense(){this.senseC>0||(this.senseT=5,this.senseC=9,this.a.play("sense"))}aimRay(t,e){this.g.cam.getWorldPosition(t),this.g.cam.getWorldDirection(e)}holdGun(t,e,i=0){let n=t.c,s=t.gun;if(!s)return;n.root.updateMatrixWorld(!0);let a=t.yaw-i*.7,o=t.kick=de(t.kick||0,0,14,1/60),l=n.world("armR",wi),c=W(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));s.position.copy(l).addScaledVector(c,.36-o*.08),s.position.y+=i?-.22:.015;let h=W(-Math.cos(t.yaw),0,Math.sin(t.yaw));s.position.addScaledVector(h,-.07-i*.12),s.rotation.set(-e-o*.12,a,0,"YXZ"),s.updateMatrixWorld(!0);let f=W(h.x*.5,-1,h.z*.5),u=W(0,-.05,-.03).applyMatrix4(s.matrixWorld),d=W(0,-.04,s.userData.fore).applyMatrix4(s.matrixWorld);n.ik("R",u,f),n.ik("L",d,W(-h.x*.4,-1,-h.z*.4))}muzzle(t,e){t.updateMatrixWorld(!0);let i=W(0,.035,t.userData.muzzle).applyMatrix4(t.matrixWorld);return this.muz.position.copy(i),this.muz.visible=!0,this.muz.scale.setScalar(At(.7,1.3)),this.muT=.045,this.g.flash.position.copy(i),this.g.flash.intensity=26,this.g.puff(i,6,{c:[.16,.15,.14],a:.3,dir:e,sp:2,s:.08,life:.6,g:-1,grow:.8}),this.g.puff(i,5,{c:[2.4,1.1,.3],a:0,dir:e,sp:7,s:.009,life:.1,g:0,sprd:.4}),i}fire(){let t=this.P,e=t.gun==="shotgun";if(t.aim<.6||t.fcd>0||this.busy()||t.thT>0)return;if(t.mag[t.gun]<=0){this.a.play("dry"),this.count(e?"shells":"rounds")&&this.reload();return}t.reT>0&&(t.reT=0),t.mag[t.gun]--,t.fcd=e?.82:.15,this.a.play(t.gun,t.p);let i=W(),n=W();this.aimRay(i,n),this.muzzle(this.guns[t.gun],n),t.kick=1,this.pitch+=e?.045:.012,this.yaw+=At(-.008,.008),this.shake=Math.max(this.shake,e?.22:.08),this.noise(e?34:28);let s=e?9:1,a=new Map,o=(e?this.S.up.choke?.03:.045:.003)+t.spread*.06,l=i.distanceTo(t.p)-.8;for(let c=0;c<s;c++){let h=n.clone().add(W(At(-o,o),At(-o,o),At(-o,o))).normalize(),f=70,u=i.clone().addScaledVector(h,f),d=this.W.ray(i.clone().addScaledVector(h,Math.max(0,l)),u)*(f-l)+l;if(h.y<0){let M=-i.y/h.y;M>0&&M<d&&(d=M)}let p=d,x=null,m=!1;for(let M of this.foes){if(M.dead||!M.vis)continue;let _=M.c.scale,w=(b,A)=>{let R=b.x-i.x,C=b.y-i.y,L=b.z-i.z,I=R*h.x+C*h.y+L*h.z;if(I<l||I>p+A)return-1;let N=R*R+C*C+L*L-I*I;return N<A*A?I-Math.sqrt(A*A-N):-1},S=M.c.world("head",wi);S.y+=.08*_;let y=w(S,.17*_);y>0&&y<p&&(p=y,x=M,m=!0);for(let[b,A]of[["chest",.31],["hips",.27],["shinL",.2],["shinR",.2]])y=w(M.c.world(b,wi),A*_),y>0&&y<p-.12&&(p=y,x=M,m=!1)}let g=null;for(let M of this.W.sacs)if(!M.dead){let _=M.x-i.x,w=M.y-i.y,S=M.z-i.z,y=_*h.x+w*h.y+S*h.z;y>0&&y<p&&_*_+w*w+S*S-y*y<.9&&(p=y,x=null,g=M)}let v=i.clone().addScaledVector(h,p);if(g)this.hitSac(g,e?2.2:5),this.g.blood(v,h.clone().negate(),5);else if(x){let M=a.get(x)||{d:0,head:0,at:v},_=e?oe(1.35-p/26,.25,1):1;M.d+=(e?14:31)*_*(m?2.3:1)*(e&&this.S.up.choke?1.2:1),M.head+=m?1:0,a.set(x,M)}else p<69&&(this.g.puff(v,3,{c:[.2,.19,.17],a:.4,sp:1.4,s:.05,life:.4,grow:.4}),Math.random()<.5&&this.g.sparks(v,3))}for(let[c,h]of a){let f=h.head>=(e?3:1);c.hurt(h.d*this.gunDmg(),{type:"gun",dir:n.clone().setY(0).normalize(),at:h.at,head:f,poise:h.d*(f&&this.S.sk.deadeye?3:e?.8:.7),big:e}),this.hitT=.12}}wish(t){let e=this.keys,i=(e.KeyD||e.ArrowRight?1:0)-(e.KeyA||e.ArrowLeft?1:0),n=(e.KeyW||e.ArrowUp?1:0)-(e.KeyS||e.ArrowDown?1:0);if(!i&&!n)return!1;let s=Math.sin(this.yaw),a=Math.cos(this.yaw);return t.set(s*n-a*i,0,a*n+s*i).normalize(),!0}player(t){let e=this.P,i=this.keys,n=this.S,s=e.c,a=this.W,o={};for(let u of["fcd","comboT","stD","inv","hurtT"])e[u]=Math.max(0,(e[u]||0)-t);if(e.parT=(e.parT??-1)-t,e.stD<=0&&(e.st=Math.min(e.stMax,e.st+27*t)),this.md&&e.aim<.5&&(this.mdT+=t,this.mdT>.32&&(this.md=0,this.swing("heavy"))),this.md&&e.aim>.6&&e.gun==="carbine"&&this.fire(),e.dead){e.fallT+=t,e.v.multiplyScalar(Math.exp(-6*t)),s.update(t,{dead:1}),this.place(),this.show(!1),e.fallT>2.6&&this.mode==="play"&&(this.mode="dead",this.free(),this.ui.show("#hud",!1),this.ui.card("The night took you",this.why,[["Return to checkpoint",()=>this.load()],["Quit to title",()=>this.title()]]));return}let l=this.wish(Pa),c=this.rd&&!e.sw&&!this.busy();e.aim=de(e.aim,c?1:0,13,t),e.aim<.01&&(e.aim=0),e.crouch=de(e.crouch,e.wantC?1:0,10,t);let h=l&&i.ShiftLeft&&!c&&e.st>1&&!e.sw&&e.useT<=0;if(h&&(e.st-=15*t,e.stD=.5,e.wantC=!1,e.st<1&&(e.stD=1.4)),e.reT>0&&(e.reT-=t,e.reT<=0)){let u=e.gun==="shotgun",d=u?"shells":"rounds",p=u?1:Math.min(20-e.mag.carbine,this.count("rounds"));e.mag[e.gun]+=p,n.inv[d]-=p,this.a.play("reload"),u&&e.mag.shotgun<6&&this.count("shells")&&this.reload()}if(e.useT>0&&(e.useT-=t,e.useT<=0&&(e.useT=0,e.useF&&e.useF())),e.thT>0&&(e.thT-=t,e.thT<=0&&(e.thT=0,this.launch())),e.tw){let u=e.tw;u.t+=t/u.d;let d=Math.min(1,u.t),p=u.lin?d:De(0,1,d);u.up?(e.p.x=Ee(u.a.x,u.b.x,De(.45,1,d)),e.p.z=Ee(u.a.z,u.b.z,De(.45,1,d)),e.p.y=Ee(u.a.y,u.b.y,De(0,.75,d))):(e.p.lerpVectors(u.a,u.b,p),u.h&&(e.p.y+=Math.sin(d*tn)*u.h)),o.air=u.kill?1:0,o.crouch=u.up?.8:0,u.climb&&(o.speed=1.5),s.update(t,o),this.place(),this.show(!1),d>=1&&(e.tw=null,e.v.set(0,0,0),e.vy=0,u.done&&u.done());return}if(e.ex){let u=e.ex;u.t+=t,e.v.set(0,0,0),u.e&&(u.e.yaw=u.back?e.yaw:e.yaw+tn);let d=s.act;if(d){for(let p=0;p<2;p++)if(u.n===p&&d.t>In.exec.hit[p]){u.n++;let x=u.e.c.world(p?"neck":"chest"),m=W(Math.sin(e.yaw),0,Math.cos(e.yaw));this.a.play("flesh",e.p),this.g.blood(x,m,40),this.shake=.3,p&&(this.slow=.4,u.kill())}}(!d||u.t>1.5)&&(u.n<2&&u.kill(),u.e.locked=!1,e.ex=null),s.update(t,{}),this.place(),this.show(!1);return}if(e.roll>0){e.roll+=t/.56;let u=e.roll,d=7.4*(1-u*.55);e.v.set(Math.sin(e.rollY)*d,0,Math.cos(e.rollY)*d),o.roll=u,o.rollA=De(0,1,u)*tn*2,u>=1&&(e.roll=0,e.pd=0,o.roll=0,o.rollA=0),this.move(t),s.update(t,o),this.place(),this.show(!1);return}let f=h?6.1:c?1.9:e.crouch>.5?2.1:3.7;if(e.useT>0&&(f=1.4),e.sw){let u=s.act;if(!u||u.n!==e.sw.n){if(e.sw=null,e.next){let d=e.next;e.next=null,this.swing(d)}}else{let d=u.tr.hit[0];e.lock&&!e.lock.dead?e.yaw=gs(e.yaw,Math.atan2(e.lock.p.x-e.p.x,e.lock.p.z-e.p.z),14*t):e.face!=null&&(e.yaw=gs(e.yaw,e.face,14*t));let p=e.lock?Me(e.p,e.lock.p)-e.lock.r:9,x=u.t<d+.03&&p>.75?u.tr.push*(e.lock?oe(p/1.5,.4,1.7):.5):0;if(e.v.x=de(e.v.x,Math.sin(e.yaw)*x,16,t),e.v.z=de(e.v.z,Math.cos(e.yaw)*x,16,t),!e.sw.hit&&u.t>=d&&(e.sw.hit=!0,this.swingHit()),e.next&&u.t>d+.13){let m=e.next;e.next=null,e.sw=null,this.swing(m)}}}if(!e.sw){let u=l?11:13;e.v.x=de(e.v.x,l?Pa.x*f:0,u,t),e.v.z=de(e.v.z,l?Pa.z*f:0,u,t),e.aim>.3||e.thT>0?e.yaw=Uh(e.yaw,this.yaw,18,t):l&&(e.yaw=Uh(e.yaw,Math.atan2(Pa.x,Pa.z),11,t))}this.move(t),e.spread=de(e.spread,.05+Math.min(1,e.sp/4)*.5+(e.crouch>.5?-.04:0),7,t),e.hid=e.crouch>.6&&a.inTall(e.p.x,e.p.z)&&!this.foes.some(u=>u.hunting&&!u.dead&&u.dist<5),o.speed=e.sp,o.rel=e.sp>.3?ii(e.yaw,Math.atan2(e.v.x,e.v.z)):0,e.aim<.3&&(o.rel=0),o.crouch=e.crouch,o.aim=e.aim>.3?1:0,o.pitch=this.pitch,o.look=ii(e.yaw,this.yaw)*.5,s.update(t,o),s.step&&(this.a.play("step",e.p),this.noise(e.crouch>.5?1.3:h?10:4.4),this.W.indoors(e.p.x,e.p.z)<0&&this.g.puff(wi.copy(e.p).setY(e.p.y+.04),3,{c:[.1,.11,.12],a:.2,sp:.9,up:1,s:.02,life:.3})),this.place(),this.show(e.aim>.3)}move(t){let e=this.P,i=this.W,n=e.p.x,s=e.p.z;e.p.x+=e.v.x*t,e.p.z+=e.v.z*t;for(let o of this.foes)if(!o.dead&&!o.air){let l=e.p.x-o.p.x,c=e.p.z-o.p.z,h=Math.hypot(l,c),f=o.r+.3;h<f&&h>.01&&Math.abs(o.p.y-e.p.y)<1.5&&(e.p.x+=l/h*(f-h)*.6,e.p.z+=c/h*(f-h)*.6)}i.resolve(e.p,.32),e.p.x=oe(e.p.x,-180,133);let a=i.floor(e.p.x,e.p.z,e.p.y);e.p.y>a+.03?(e.vy+=20*t,e.p.y=Math.max(a,e.p.y-e.vy*t),e.p.y===a&&(e.vy>13&&this.hurtP((e.vy-12)*12,null),e.vy>5&&(this.a.play("heavy",e.p),this.noise(7)),e.vy=0)):(e.vy=0,e.p.y=de(e.p.y,a,16,t)),e.sp=Math.hypot(e.p.x-n,e.p.z-s)/Math.max(t,.001)}place(){let t=this.P;t.c.root.position.copy(t.p),t.c.root.rotation.y=t.yaw}show(t){let e=this.P,i=this.g.scene;this.axes.forEach(n=>{n.h.visible=!t,n.b.visible=t});for(let n in this.guns){let s=this.guns[n];s.visible=n==="shotgun"||this.S.carbine,t&&n===e.gun?(s.parent!==i&&i.add(s),e.gunM=s):s.parent!==e.c.b.chest&&(e.c.b.chest.add(s),s.position.set(n==="shotgun"?.12:-.1,-.12,n==="shotgun"?-.2:-.24),s.rotation.set(-1.15,n==="shotgun"?0:.3,n==="shotgun"?.75:-.75,"ZXY"))}t&&this.holdGun({c:e.c,gun:this.guns[e.gun],yaw:e.yaw,get kick(){return e.kick},set kick(n){e.kick=n}},this.pitch+(e.reT>0?-.25:0))}launch(){let t=this.P,e=W();this.g.cam.getWorldDirection(e);let i=new Lt(new ia(.085,1),new Ge({color:xr(10116351).multiplyScalar(4)})),n=t.c.world("handR");i.position.copy(n),this.g.scene.add(i),this.bombs.push({m:i,v:e.multiplyScalar(15).add(W(0,3.2,0)),t:0}),this.a.play("fuse",n)}purge(t){this.a.play("purge",t),this.shake=.5,this.beam.visible=!0,this.beam.position.copy(t),this.beamT=1,this.purL.p.copy(t).y+=.8,this.purL.on=!0,this.g.puff(t,70,{c:[2.2,.7,5],a:0,sp:11,s:.035,life:.8,g:4}),this.g.puff(t,26,{c:[.3,.16,.5],a:.4,sp:5,s:.3,life:1.1,g:-1,grow:.7}),this.noise(30,t);for(let e of this.foes)if(!e.dead){let i=e.p.distanceTo(t);i<7&&(e.burn=3,e.hurt(190*(1-i/9)*(e.k==="warlord"?1.4:1),{type:"purge",dir:W(e.p.x-t.x,0,e.p.z-t.z).normalize(),poise:160}))}for(let e of this.W.sacs)!e.dead&&Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)<6&&this.hitSac(e,200)}hitSac(t,e){if(!t.dead&&(t.hp-=e,t.t=1,t.hp<=0)){t.dead=!0,t.m.visible=!1;let i=W(t.x,t.y,t.z);this.a.play("break",i),this.g.blood(i,null,60),this.g.puff(i,40,{c:[.35,.06,.05],a:.8,sp:6,s:.12,life:1});for(let s=0;s<4;s++)this.g.decal(t.x+At(-1.5,1.5),t.z+At(-1.5,1.5),At(.8,1.6));this.S.sacs.push(this.W.sacs.indexOf(t));let n=this.W.sacs.filter(s=>!s.dead).length;if(this.S.church)if(this.xp(50,"brood sac"),n){this.ui.say("INES",n===1?"One left. The walls are screaming, I can hear it from here.":Li(["That is one. Keep burning.","It felt that. Everything felt that.","Good. Do not stop moving."]));for(let s=0;s<3;s++)this.addFoe(Li(["thrall","thrall","ripper"]),At(-5,5),At(-146,-138),{hunt:1})}else this.bossIn()}}inside(t){return Math.abs(t.x)<20&&t.z>62&&t.z<98}token(t){let e=0;for(let i of this.foes)i!==t&&(i.atk&&!i.atk.T.structure||i.air&&!i.air.safe)&&e++;return e<(this.S.night?3:2)}addFoe(t,e,i,n={}){let s=new Jl(this,t,e,i,n);return n.hunt&&(s.hunting=!0,s.aw=1,s.st="hunt"),this.foes.push(s),s}spawnDay(){this.clearFoes();let t=this.S;Ld.forEach(([e,i,n,s,a],o)=>{t.dead.includes(o)||s>t.nights||t.mode==="hold"&&!this.inside(W(i,0,n))&&o%3===0||i<-62&&t.nights>0&&o%2||this.addFoe(e,i,n,{id:o,feed:a,hpx:1+t.nights*.08})})}clearFoes(){this.foes.forEach(t=>t.dispose()),this.foes=[],this.boss=null}killed(t,e){let i=this.S;if(i.kills++,t.id!==void 0&&i.dead.push(t.id),e.silent&&i.silent++,this.xp(t.D.xp+(e.silent?12:0),e.silent?"silent":e.head?"headshot":""),(t.st1==="siege"||t.st==="siege"||t.side)&&this.siege&&this.siege.k++,t===this.boss)return this.win();if(Math.random()<(i.night?.2:.26)+(t.D.armor?1:0)){let n=!i.carbine||Math.random()<.55;this.drop(t.p,n?"shells":"rounds",n?2:6)}t.D.armor&&t.k==="knight"&&this.drop(t.p,"purge",1)}drop(t,e,i){let n=new Lt(new Se(.2,.14,.15),new _e({color:e==="purge"?5909162:e==="shells"?9050642:6054470,emissive:e==="purge"?4856480:4199432,roughness:.5}));n.position.set(t.x+At(-.4,.4),.09,t.z+At(-.4,.4)),n.rotation.y=At(6),this.g.scene.add(n),this.picks.push({m:n,k:e,n:i,t:90})}hitSeg(t,e){t.broken||(t.hp-=e*1.35,t.shake=.4,this.a.play("fence",W(t.x,1,t.z)),t.hp<=0&&(t.hp=0,t.broken=!0,this.W.restamp(t.col,!1),this.a.play("break",W(t.x,1,t.z)),this.ui.news("The "+t.n+" is down"),this.shake=.3,this.g.puff(W(t.x,1,t.z),40,{c:[.3,.26,.22],a:.5,sp:5,s:.1,life:1})))}hitGen(t){let e=this.W.gen;e.hp-=t*.55,this.g.sparks(W(e.x,1.2,e.z),10),this.a.play("clang",W(e.x,1,e.z)),!this.genW&&e.hp<e.max*.6&&(this.genW=1,this.ui.say("INES","They are on the generator! Get them off it!")),e.hp<=0&&!this.P.dead&&(e.hp=0,this.die("The generator died, and the dark came over the fence."),this.a.play("break",W(e.x,1,e.z)))}setGate(t,e){let i=this.W.segs[1];i.broken||(i.open=t,this.W.restamp(i.col,!t),e||this.a.play("fence",W(i.x,1,i.z)))}segCost(t){return t.broken?[{wood:3,scrap:2},"Rebuild the "+t.n]:t.hp<t.max*.97?[{wood:1},"Repair the "+t.n]:t.lvl<3?[{wood:4,scrap:1},"Brace the "+t.n]:null}doSeg(t){let e=this.segCost(t);!e||!this.can(e[0])||(this.pay(e[0]),this.a.play("hammer",W(t.x,1,t.z)),t.broken?(t.broken=!1,t.hp=t.max*.6,t.open||this.W.restamp(t.col,!0)):t.hp<t.max*.97?t.hp=Math.min(t.max,t.hp+t.max*.4):(t.lvl++,t.max+=170,t.hp=t.max,this.boards(t),this.xp(10,"built")),this.checkBuilt())}boards(t){for(;t.boards.length;)t.g.remove(t.boards.pop());let e=new ze;this.wm||=new _e({color:10126440,roughness:.85});for(let i=0;i<t.lvl;i++)for(let n=0;n<4;n++){let s=At(1.8,2.7),a=new Lt(new Se(i===1?t.L*.24:.19,i===1?.19:s,.06),this.wm);a.position.set((n+.5-2)*t.L/4+At(-.5,.5),i===1?At(.7,1.8):s/2,.1+i*.06),a.rotation.z=At(-.45,.45),a.castShadow=!0,e.add(a)}t.lvl&&(ys(e),t.g.add(e),t.boards.push(e))}slotMeshes(){let t=(n,s=.7)=>new _e({color:n,roughness:.45,metalness:s}),e=t(2303272),i=t(9073752,0);this.ghost=new Ge({color:15214106,transparent:!0,opacity:.16,depthWrite:!1});for(let n of this.W.slots){let s=new ze,a=(l,c,h,f,u,d=0,p=0)=>{let x=new Lt(l,c);return x.position.set(h,f,u),x.rotation.set(d,0,p),x.castShadow=!0,s.add(x),x};if(n.k==="spikes"){for(let l=0;l<9;l++){let c=a(new bi(.07,1.7,5),i,(l-4)*.85,.62,0,l%2?.75:-.75)}a(new xe(.07,.07,7.4,6),i,0,.42,0,0,tn/2)}else if(n.k==="sentry"){for(let u=0;u<3;u++){let d=u*2.09;a(new xe(.03,.03,1.2,6),e,Math.sin(d)*.3,.5,Math.cos(d)*.3,Math.cos(d)*.55,-Math.sin(d)*.55)}let l=n.head=new ze;l.position.y=1.15;let c=new Lt(new Se(.24,.26,.5),e),h=new Lt(new xe(.035,.035,.7,8),e);h.rotation.x=tn/2,h.position.z=.5;let f=new Lt(new _i(.03,6,5),new Ge({color:xr(16719888).multiplyScalar(4)}));f.position.set(.08,.1,.26),l.add(c,h,f),s.add(l)}else a(new xe(.05,.07,2.6,8),e,0,1.3,0),a(new Se(1.1,.5,.2),e,0,2.7,0,.2),n.em=a(new Se(1,.4,.04),new Ge({color:1380376}),0,2.7,.12,.2),n.L=this.g.light(W(n.x,2.2,n.z-4),8011007,70,15,.06),n.L.on=!1;ys(s,[n.em]),s.position.set(n.x,0,n.z),s.rotation.y=n.ry,s.visible=!1,this.g.scene.add(s),n.g=s;let o=new Lt(new Se(n.k==="spikes"?7:.9,n.k==="uv"?2.6:1.1,.9),this.ghost);o.position.set(n.x,n.k==="uv"?1.3:.55,n.z),o.rotation.y=n.ry,o.layers.set(1),this.g.scene.add(o),n.gh=o}}doSlot(t){let e=Wh[t.k][1];t.lvl||!this.can(e)||(this.pay(e),t.lvl=1,t.hp=100,t.g.visible=!0,this.a.play("hammer",W(t.x,1,t.z)),this.xp(15,"built"),this.checkBuilt())}checkBuilt(){this.S.built=(this.S.built||0)+1}defences(t){let e=this.W,i=e.gen.on&&e.gen.hp>0,n=this.P;for(let s of e.slots)if(s.gh.visible=!s.lvl&&Me(n.p,s)<14&&!this.S.night,!!s.lvl){if(s.cd-=t,s.k==="spikes"){for(let a of this.foes)if(!a.dead&&!a.air&&a.k!=="warlord"){let o=Math.abs(s.ry?a.p.z-s.z:a.p.x-s.x),l=Math.abs(s.ry?a.p.x-s.x:a.p.z-s.z);if(o<3.9&&l<.9&&!(a.spk>this.t)&&(a.spk=this.t+1.1,a.slow=1.2,a.hurt(24,{type:"trap",poise:12}),s.hp-=3.4,s.hp<=0)){s.lvl=0,s.g.visible=!1,this.a.play("break",W(s.x,1,s.z));break}}}else if(s.k==="uv"){if(s.L.on=i,s.em.material.color.set(i?9063679:1380376),i&&s.em.material.color.multiplyScalar(4),i)for(let a of this.foes)!a.dead&&Math.abs(a.p.x-s.x)<5.5&&a.p.z<s.z&&a.p.z>s.z-11&&(a.burn=Math.max(a.burn,.3))}else if(i){let a=null,o=23;for(let l of this.foes)if(!l.dead&&l.vis&&(l.hunting||l.st==="siege")){let c=Me(l.p,s);c<o&&(o=c,a=l)}if(a){let l=Math.atan2(a.p.x-s.x,a.p.z-s.z)-s.ry;if(s.head.rotation.y=gs(s.head.rotation.y,l,5*t),s.cd<=0&&Math.abs(ii(s.head.rotation.y,l))<.15){s.cd=.3;let c=W(a.p.x-s.x,0,a.p.z-s.z).normalize(),h=W(s.x,1.15,s.z).addScaledVector(c,.9);this.a.play("pistol",h),this.g.puff(h,4,{c:[6,3,.8],a:0,dir:c,sp:12,s:.014,life:.12,g:0,sprd:.3}),this.g.flash.position.copy(h),this.g.flash.intensity=34,a.hurt(7,{type:"gun",dir:c,ally:1,poise:5})}}}}for(let s of e.segs){s.shake>0&&(s.shake-=t);let a=s.broken?-1.42:(s.open,0);s.g.rotation.order="YXZ",s.g.rotation.x=de(s.g.rotation.x,a+(s.shake>0?Math.sin(this.t*50)*.03:0)-(1-s.hp/s.max)*.12,7,t),s.gate&&(s.g.position.x=de(s.g.position.x,s.open?s.x+11:s.x,4,t))}for(let s of e.towers)s.L.on=i,s.e.color.setHex(i?16777215:656131),i&&s.e.color.multiplyScalar(3+Ve(this.t*6,s.x)*.8);e.gen.led.material.color.set(i?2162528:16719888).multiplyScalar(4),e.gen.light.c.set(i?3211120:16719888),e.gen.light.i=i?6:14,i&&(e.gen.g.position.y=Math.sin(this.t*70)*.006)}interact(t){let e=this.P,i=this.S,n=this.W,s=this.keys,a=this.prompts=[];if(this.use=null,this.fin=null,e.dead||this.busy())return;let o=null,l=(c,h)=>Math.hypot(c.x-e.p.x,c.z-e.p.z)<h&&Math.abs((c.y||0)-e.p.y)<1.5;if(e.aim<.5){let c=null,h=1e9,f,u=i.sk.reaper?1.4:1;for(let d of this.foes){if(d.dead||d.air||!d.vis||d.locked)continue;let p=Me(e.p,d.p)-d.r,x=e.p.y-d.p.y,m=Math.abs(ii(this.yaw,Math.atan2(d.p.x-e.p.x,d.p.z-e.p.z))),g=null;x>2.2&&p<5.2*u&&m<.8&&d.st!=="cling"?g="leap":Math.abs(x)<1&&d.st==="stag"&&p<2.2?g="fin":Math.abs(x)<1&&!d.hunting&&d.st!=="siege"&&p<1.7*u&&Math.abs(ii(d.yaw,Math.atan2(e.p.x-d.p.x,e.p.z-d.p.z)))>1.5&&(g="silent"),g&&p+m<h&&(h=p+m,c=d,f=g)}c&&(a.push({k:"F",t:{leap:"Leap kill",fin:"Finish",silent:"Silent kill"}[f]}),this.fin=()=>this.execute(c,f))}for(let c of n.loot)if(!c.open&&l(c,1.55)){a.push({k:"E",t:"Search"}),this.use=()=>this.openLoot(c);break}if(!this.use){for(let c of n.notes)if(!c.got&&l(c,1.6)){a.push({k:"E",t:"Read"}),this.use=()=>{c.got=!0,i.notes.push(n.notes.indexOf(c)),this.mode="note",this.free(),Ca("#note div").innerHTML=`<h4>${c.t}</h4>${c.b}<small>Press any key to put it down</small>`,this.ui.show("#note"),this.xp(15,"note"),this.a.play("loot")};break}}if(!this.use)for(let c of n.climbs)Math.hypot(c.x-e.p.x,c.z-e.p.z)<1.3&&Math.abs(e.p.y-c.y0)<1&&(a.push({k:"E",t:"Climb"}),this.use=()=>{e.yaw=c.ry,e.tw={a:W(c.x,c.y0,c.z+Math.cos(c.ry+tn)*.35),b:W(c.x,c.y1,c.z+.2),t:0,d:1.7,lin:1,climb:1,done:()=>{e.tw={a:e.p.clone(),b:W(c.tx,c.y1+.02,c.tz),t:0,d:.3}}}});for(let c of this.allies)c.show!==!1&&(c.down&&l(c.p,1.9)?(a.push({k:"E",t:"Hold to help "+c.name+" up"}),this.held("KeyE","rev"+c.name,1.5,t)&&(c.up(),this.a.play("heal"),this.ui.say(c.name.toUpperCase(),"I owe you one."),this.xp(20,"revive"))):!c.on&&l(c.p,2.6)&&!this.use&&(this.foes.some(f=>!f.dead&&Me(f.p,c.p)<15&&(f.hunting||c.k==="cole"))?a.push({k:"E",t:"Clear the vampires first",no:1}):(a.push({k:"E",t:"Talk to "+c.name}),this.use=()=>this.recruit(c))));if(this.inside(e.p)||e.p.z>55&&Math.abs(e.p.x)<28){let c=n.gen;if(!c.on&&l(c,2.6)){let f={fuel:2,parts:2},u=this.can(f);a.push({k:"E",t:"Hold to start the generator",s:Ss(f,d=>this.have(d)),no:!u}),u&&this.held("KeyE","gen",2.2,t)&&this.startGen()}else if(c.on&&c.hp<c.max*.97&&l(c,2.6)){let f={parts:1};a.push({k:"B",t:"Repair the generator",s:Ss(f,u=>this.have(u)),no:!this.can(f)}),o={id:"g",f:()=>{this.can(f)&&(this.pay(f),c.hp=Math.min(c.max,c.hp+160),this.a.play("hammer"))}}}!this.use&&l(n.stash,2)&&(a.push({k:"E",t:"Stash materials",s:"keeps ammo, dressings and charges on you"}),this.use=()=>{let f=0;for(let u in i.inv)!["shells","rounds","medkit","purge"].includes(u)&&i.inv[u]&&(i.stash[u]=(i.stash[u]||0)+i.inv[u],f+=i.inv[u],i.inv[u]=0);this.ui.toast(f?`Stashed ${f} items`:"Nothing to stash"),this.a.play("loot")}),!this.use&&this.nearBench()&&(a.push({k:"E",t:"Workbench"}),this.use=()=>this.key("Tab")),!this.use&&!i.night&&l(n.bell,1.8)&&this.canNight()&&(a.push({k:"E",t:"Ring the bell",s:"brings the night on now"}),this.use=()=>{this.a.play("bell",e.p),this.nightfall()});let h=n.segs[1];if(!this.use&&!h.broken&&Math.abs(e.p.x)<6&&Math.abs(e.p.z-62)<2.4&&(a.push({k:"E",t:h.open?"Close the gate":"Open the gate"}),this.use=()=>this.setGate(!h.open)),!o){for(let f of n.slots)if(!f.lvl&&Me(e.p,f)<(f.k==="spikes"?4:2.2)){let u=Wh[f.k];a.push({k:"B",t:"Hold to build: "+u[0],s:Ss(u[1],d=>this.have(d)),no:!this.can(u[1])}),o={id:"s"+n.slots.indexOf(f),f:()=>this.doSlot(f)};break}}if(!o)for(let f of n.segs){let u=Math.abs(f.nx)>.5,d=Math.abs(u?e.p.z-f.z:e.p.x-f.x),p=Math.abs(u?e.p.x-f.x:e.p.z-f.z);if(d<f.L/2&&p<2.1){let x=this.segCost(f);x&&(a.push({k:"B",t:x[1],s:Ss(x[0],m=>this.have(m))+` &nbsp; ${Math.ceil(f.hp)}/${f.max}`,no:!this.can(x[0])}),o={id:"f"+f.n+f.lvl,f:()=>this.doSeg(f)});break}}}o&&this.held("KeyB",o.id,.7,t)&&o.f(),!this.keys.KeyE&&!this.keys.KeyB&&(this.holdT=0,this.holdI=null,this.holdDone=!1),this.holdT>0&&a.push({bar:oe(this.holdT/this.holdD)})}held(t,e,i,n){return!this.keys[t]||(this.holdI!==e&&(this.holdI=e,this.holdT=0),this.holdDone&&this.holdDone>this.t)?!1:(this.holdD=i,this.holdT+=n,this.holdT>=i?(this.holdT=0,this.holdDone=this.t+.25,!0):!1)}execute(t,e){let i=this.P,n=this.S,s=t.k==="warlord",a=o=>{let l=W(Math.sin(i.yaw),0,Math.cos(i.yaw)),c=s?260*this.axeDmg():t.D.armor?(o?260:330)*this.axeDmg():9999;t.locked=!1,t.st==="stag"&&!s&&(t.stT=.1),t.poise=Math.max(t.poise,1),t.hurt(c,{type:"exec",silent:o,big:1,poise:o&&t.D.armor?999:0}),n.sk.feast&&(i.hp=Math.min(i.max,i.hp+25))};if(i.sw=null,e==="leap"){let o=t.p.clone();i.yaw=Math.atan2(o.x-i.p.x,o.z-i.p.z),o.x-=Math.sin(i.yaw)*(t.r+.3),o.z-=Math.cos(i.yaw)*(t.r+.3),t.locked=!0,this.slow=.3,this.a.play("swing",i.p),i.tw={a:i.p.clone(),b:o,t:0,d:.62,h:1.1,kill:1,lin:1,done:()=>{this.a.play("heavy",i.p),this.a.play("flesh",i.p),this.g.blood(t.c.world("chest"),W(Math.sin(i.yaw),0,Math.cos(i.yaw)),50),this.shake=.45,this.slow=.3;let l=!t.hunting;i.c.play("heavy",{speed:2.4}),a(l),this.noise(5)}};return}i.yaw=Math.atan2(t.p.x-i.p.x,t.p.z-i.p.z),s||(t.p.x=i.p.x+Math.sin(i.yaw)*(t.r+.62),t.p.z=i.p.z+Math.cos(i.yaw)*(t.r+.62)),t.locked=!0,i.c.play("exec",{speed:e==="silent"?1.25:1.1}),i.ex={e:t,t:0,n:0,back:e==="silent"||s,kill:()=>a(e==="silent")},s&&(i.ex.e={c:t.c,set yaw(o){},set locked(o){t.locked=o}}),this.noise(e==="silent"?3:6)}openLoot(t){let e=this.S,i=this.W.loot.indexOf(t);if(t.left){let h={};for(let f in t.left){let u=this.give(f,t.left[f]);u>0&&(h[f]=u)}if(Object.keys(h).length){t.left=h,this.ui.toast("Satchel full");return}t.left=null,this.shut(t,i);return}let n={},s=this.W.loot.filter((h,f)=>h.zone===t.zone&&f<i).length,a=Pd[t.zone];a&&s<a.length&&!e.restock&&Object.assign(n,a[s]);let o=Cd[t.zone],l=Object.entries(o).flatMap(([h,f])=>Array(f[2]).fill(h)),c=t.type==="locker"||t.type==="ammo"?3:2;for(let h=0;h<c;h++){let f=Li(l),u=o[f];n[f]=(n[f]||0)+Math.round(At(u[0],u[1]))}(t.type==="crate"||t.type==="locker")&&(n[t.type==="crate"?"wood":"scrap"]=(n[t.type==="crate"?"wood":"scrap"]||0)+1+(Math.random()*2|0)),"rounds"in n&&!e.carbine&&(n.shells=(n.shells||0)+2,delete n.rounds),this.a.play("loot",this.P.p),this.P.c.play("use",{speed:1.8}),this.P.useT=.45,this.P.useF=null,this.noise(3),t.left=n,this.openLoot(t)}shut(t,e){t.open=!0,this.S.opened.includes(e)||this.S.opened.push(e),t.type==="locker"?(t.lid.position.set(-.28,.85,.42),t.lid.rotation.y=-1.9):(t.lid.userData.p||=t.lid.position.clone(),t.lid.rotation.x=-1.25,t.lid.position.set(0,t.lid.userData.p.y+.2,-.3))}unshut(t){t.open=!1,t.left=null,t.type==="locker"?(t.lid.position.set(0,.85,.22),t.lid.rotation.y=0):t.lid.userData.p&&(t.lid.position.copy(t.lid.userData.p),t.lid.rotation.x=0)}recruit(t){t.met=t.on=!0,this.S[t.k]=!0,this.a.play("quest"),this.xp(80,t.name+" joined"),t.k==="mara"?(this.S.carbine=!0,this.give("rounds",24),this.P.mag.carbine=20,this.ui.say("MARA","Three days with that train for company. Take my spare carbine. You will want it."),this.ui.say("MARA","The tall ones in plate? Bullets slide off. Break their balance, then break them."),this.ui.hint("<kbd>1</kbd><kbd>2</kbd> switch guns. <kbd>Z</kbd> tells allies to hold or follow.")):(this.ui.say("COLE","They kept us in the yard like cattle. I stopped being polite about it."),this.ui.say("COLE","I know that cathedral. There are things growing on the pillars. Violet fire is all that hurts them.")),this.checkpoint()}startGen(){let t=this.S;this.pay({fuel:2,parts:2}),t.gen=this.W.gen.on=!0,this.a.play("engine",W(0,1,80)),this.a.play("quest"),this.xp(60,"power restored"),this.ui.say("INES","Lights! Real lights. Every dead thing in the city can see us now."),this.ui.say("INES","Brace the fence before dark. Ring the bell when you are ready, or wait for them."),this.checkpoint()}canNight(){let t=this.S;return t.home&&!t.church}noClock(){return this.S.church||!this.S.home}nightfall(){let t=this.S;if(t.night)return;let e=()=>{t.night=!0,this.genW=0,this.W.gen.hp=this.W.gen.max,this.clearFoes();let i=Dd(t.nights),n=[];for(let s in i)for(let a=0;a<i[s];a++)n.push([s,s==="thrall"?At()*.92:s==="ripper"?At(.2,1):At(.4,1)]);n.sort((s,a)=>s[1]-a[1]),this.siege={q:n.map(s=>s[0]),n:n.length,k:0,t:5},this.setGate(!1,1),this.a.play("quest"),this.a.play("thunder"),this.ui.news(t.nights===0?"Containment has failed":"Night "+(t.nights+1)+". They are coming"),this.ui.say("INES",t.nights===0?"Every eye in that field just opened. Hold the fence. Protect the generator.":Li(["More of them tonight. Bigger, too.","Same fence, worse company. Hold it."])),this.inside(this.P.p)||this.ui.say("INES","You are outside the wire! Get back here!"),this.W.horde.forEach(s=>s.visible=!0)};this.save(this.P.p.z>40&&Math.abs(this.P.p.x)<40?this.P.p:W(0,0,74)),t.nights===0&&t.mode==="story"?this.cine("trailer_S08_00001_.mp4",[[.3,"The fuel holds. The fence might not."],[4,"Beyond the wire, the field opens its eyes."]],e):e()}nightLeft(){return this.siege?this.siege.n-this.siege.k:0}siegeTick(t){let e=this.siege;if(!e)return;e.t-=t;let i=this.foes.filter(n=>!n.dead).length;if(e.q.length&&e.t<=0&&i<(this.g.q.lights>8?17:13)){e.t=At(.5,1.9)*(this.S.nights?.62:1.1);let n=e.q.shift(),s=Math.random(),[a,o]=s<.5?[At(-9,9),At(41,46)]:s<.75?[At(-54,-46),At(66,92)]:[At(46,54),At(66,92)],l=this.addFoe(n,a,o,{st:"siege",side:1,hpx:1+this.S.nights*.08});l.yaw=Math.atan2(-a,80-o)}(e.k>=e.n||!e.q.length&&i===0)&&this.dawn()}dawn(){let t=this.S;this.siege=null,t.night=!1,t.nights++,t.time=t.mode==="hold"?150:600,t.dead=[],this.W.horde.forEach(e=>e.visible=!1),this.W.gen.hp=this.W.gen.max,this.a.play("bell",W(3.6,2,85)),this.a.play("quest"),this.ui.news("Dawn. "+t.nights+(t.nights===1?" night":" nights")+" survived"),this.xp(120+t.nights*40,"survived the night");for(let e of this.W.segs)e.broken||(e.hp=Math.min(e.max,e.hp+e.max*.25));t.restock=1,t.opened=t.opened.filter(e=>Math.random()<.55?(this.unshut(this.W.loot[e]),!1):!0),this.spawnDay(),t.mode==="story"?t.nights===1?(this.ui.say("INES","You are alive. Good. I have two voices on the radio, Mara and Cole."),this.ui.say("INES","She is in the metro, east. He is in the courtyard, north-west. We need them both.")):t.mara&&t.cole&&this.ui.say("COLE","They come from the cathedral. All of them. We end it there."):(this.S.stash.wood=(this.S.stash.wood||0)+8,this.S.stash.scrap=(this.S.stash.scrap||0)+8,this.S.stash.powder=(this.S.stash.powder||0)+3,this.S.stash.shells=(this.S.stash.shells||0)+10,this.S.stash.parts=(this.S.stash.parts||0)+2,this.ui.toast("Supplies added to the stash"),this.setGate(!0,1)),this.checkpoint(W(0,0,74))}bossIn(){let t=()=>{this.clearFoes();let e=this.boss=this.addFoe("warlord",0,-139,{hunt:1});e.p.y=14,e.yaw=0,e.air={a:W(0,15,-138),b:W(0,0,-136),t:0,d:.7,h:0},this.S.boss=!0,this.a.play("roar",e.p),this.ui.say("MARA","What in God\u2019s name...",2),this.ui.say("COLE","Not His. Together. Now!"),this.P.p.set(0,0,-122),this.P.v.set(0,0,0),this.yaw=tn,this.allies.forEach((i,n)=>{i.on&&(i.p.set(n?2.5:-2.5,0,-119),i.down=!1,i.hp=i.max)}),this.ui.hint("Sweeps can be dodged through. When he raises both fists, get clear. Purge charges break his armour.",12)};this.checkpoint(W(0,0,-112)),this.cine("trailer_S06_00001_.mp4",[[.2,"The last sac burns."],[4.6,"And what it was feeding wakes up."]],t)}bossAdds(t){for(let e=0;e<3+t;e++){let i=e%2?1:-1;this.addFoe(e<t?"ripper":"thrall",i*At(9.6,13),At(-146,-100),{hunt:1})}for(let e of[-1,1])this.drop(W(e*4,0,-112-t*8),t===1?"shells":"purge",t===1?6:1)}win(){this.won=1,this.slow=1.4,this.foes.forEach(t=>{t.dead||t.die()}),this.S.done=!0,this.clearSave(),localStorage.damnedDone=1,setTimeout(()=>{this.ui.news("The Warlord is dead"),this.ui.say("INES","They stopped. All of them, all at once. They just... stopped."),this.ui.say("MARA","Is that light? Is that actual light?")},2500),this.endT=11}cine(t,e,i){this.mode="cine",this.free(),this.ui.show("#hud",!1),this.ui.cine(t,e,()=>{this.play(),i()})}story(t){let e=this.S,i=this.P,n=i.p,s=this.W,a=this.ui,o=(f,u,d,p)=>({x:f,z:u,l:d,y:p}),l=(f,u)=>{e.seen[f]||(e.seen[f]=1,u())},c,h=f=>this.count(f)+(e.stash[f]||0);if(e.done)c={t:"It is over",d:"Watch the sun come up"};else if(e.night){let f=s.segs.filter(u=>u.broken);c={t:"Hold the line until dawn",d:"Protect the generator"+(f.length?`
Breach: `+f.map(u=>u.n).join(", "):""),m:this.inside(n)?f.map(u=>o(u.x,u.z,"Breach")):[o(0,64,"Safehouse")]}}else if(!e.crossed)c={t:"Cross the quarantine bridge",d:"Head east into the city",m:[o(-60,0,"City")]},n.x>-61&&(e.crossed=!0,a.say("INES","Someone actually crossed. Follow the red flares south. There is a fence with my light on it."),this.checkpoint());else if(!e.home)c={t:"Reach the safehouse",d:"Follow the main street south",m:[o(0,64,"Safehouse")]},this.inside(n)&&(e.home=!0,e.time=660,this.a.play("quest"),a.say("INES","Welcome to what is left. The generator is dead, and at nightfall so are we."),a.say("INES","Fuel yard is north-east. The army camp, north-west, has parts. Take what you can carry."),a.hint("<kbd>E</kbd> at the stash stores materials. <kbd>Tab</kbd> opens your satchel, crafting and skills. <kbd>X</kbd> shows nearby loot.",14),this.checkpoint());else if(e.mode==="hold")c={t:"Prepare for night "+(e.nights+1),d:"Build, craft, then ring the bell",m:[o(3.6,85.4,"Bell")]};else if(e.gen){if(e.nights<1)c={t:"Prepare for the night",d:`Brace the fence and build traps
Ring the bell when ready`,m:[o(3.6,85.4,"Bell")]};else if(!e.mara||!e.cole)c={t:"Find the other hunters",d:`Mara: ${e.mara?"with you":"metro tunnel, east"}
Cole: ${e.cole?"with you":"courtyard, north-west"}`,m:[...e.mara?[]:[o(n.x>58?128:58,n.x>58?-3:-1,"Mara")],...e.cole?[]:[n.x>-16?o(-10,-43,"Cole"):o(-45.6,-24,"Cole")]]};else if(e.nights<2)c={t:"Survive one more night",d:"Get ready, then ring the bell",m:[o(3.6,85.4,"Bell")]};else if(e.church)if(e.boss)c={t:"Kill the Warlord",d:"Dodge, break his balance, finish him"};else{let f=s.sacs.filter(u=>!u.dead);c={t:"Burn the brood sacs",d:`${5-f.length}/5 destroyed
Throw purge charges with G`,m:f.map(u=>o(u.x,u.z,"",u.y+1.3))}}else if(c={t:"End it at the cathedral",d:`Purge charges ${h("purge")} (craft at least 3)`,m:[o(0,-88,"Cathedral")]},n.z<-92&&Math.abs(n.x)<16){e.church=!0,this.clearFoes(),this.a.play("quest"),a.say("MARA","Five sacs on the pillars. Violet fire, up close.");for(let[f,u,d]of[["thrall",3,-110],["thrall",-4,-118],["ripper",1,-128],["stalker",9,-122],["thrall",4,-136],["ripper",-3,-140]])this.addFoe(f,u,d,{});this.checkpoint(W(0,0,-94))}}else{let f=h("fuel"),u=h("parts"),d=f>=2&&u>=2;c={t:"Restore the power",d:`Fuel ${Math.min(f,2)}/2
Machine parts ${Math.min(u,2)}/2`+(d?`
Return to the generator`:""),m:d?[o(0,80,"Generator")]:[...f<2?[o(38,20,"Fuel yard")]:[],...u<2?[o(-36,14,"Army camp")]:[]]}}if(this.obj=c,e.home&&!e.night&&!this.noClock()&&!e.done){let f=e.time;e.time-=t;for(let[u,d]of[[120,"Two minutes of light left. Start walking."],[30,"Thirty seconds. Get inside the wire!"]])f>u&&e.time<=u&&a.say("INES",d);e.time<=0&&this.nightfall()}if(e.mode==="story"&&(n.x<-150&&l("h1",()=>a.hint("<kbd>W A S D</kbd> move, <kbd>Shift</kbd> sprint, <kbd>Mouse</kbd> look.<br>Follow the red diamond.")),n.x>-150&&n.x<-120&&l("h2",()=>a.hint("One of them is feeding with its back to you. <kbd>C</kbd> to crouch. Get close behind it and press <kbd>F</kbd>.",12)),n.x>-120&&n.x<-80&&l("h3",()=>a.hint("<kbd>Left click</kbd> axes. Hold for a heavy blow. <kbd>Space</kbd> dodges, <kbd>Q</kbd> parries. Staggered enemies can be finished with <kbd>F</kbd>.",13)),n.x>-86&&n.x<-62&&l("h4",()=>a.hint("<kbd>Right click</kbd> to aim, <kbd>Left click</kbd> to fire, <kbd>R</kbd> to reload. Aim for the head. Gunshots carry.",12)),e.gen&&l("h5",()=>a.hint("Hold <kbd>B</kbd> at a fence to brace it, or at a red outline to build a trap.",14)),n.x<-20&&n.z<-20&&n.z>-60&&l("h6",()=>a.hint("A ladder in the north-east corner leads to the balcony. Drop on them from above with <kbd>F</kbd>.",12)),this.foes.some(f=>f.k==="knight"&&f.dist<18)&&l("h7",()=>a.hint("Dread Knight. Plate turns bullets and light blows. Use heavy attacks, parries or purge charges.",12))),this.endT>0&&(this.endT-=t)<=0){this.mode="end",this.free(),a.show("#hud",!1);let f=e.t/60|0;a.card("Dawn",`Build for the night. Fight for the dawn.

${e.kills} vampires destroyed, ${e.silent} without a sound
${e.nights} nights survived, level ${e.lvl}
${f} ${f===1?"minute":"minutes"}`,[["Hold the line: endless nights",()=>this.start("hold")],["Title screen",()=>this.title()]])}}save(t){let e=this.S,i=this.W;e.hp=Math.max(40,this.P.hp),e.mag=this.P.mag,e.segs=i.segs.map(n=>[n.hp,n.max,n.lvl,n.broken]),e.slots=i.slots.map(n=>[n.lvl,n.hp]),localStorage.damnedSave=JSON.stringify({S:{...e,night:!1},pos:[t.x,t.y,t.z],yaw:this.yaw,atNight:e.night})}checkpoint(t){this.save(t||this.P.p),this.ui.toast("Checkpoint saved")}clearSave(){localStorage.removeItem("damnedSave")}load(){let t;try{t=JSON.parse(localStorage.damnedSave)}catch{return this.start("story")}this.reset({...tc(),...t.S},t.pos,t.yaw),this.play(),this.S.boss&&(this.S.boss=!1,this.bossIn())}reset(t,e,i){this.S=t;let n=this.P,s=this.W;Object.assign(n,{dead:!1,roll:0,tw:null,ex:null,sw:null,useT:0,reT:0,thT:0,aim:0,wantC:!1,crouch:0,vy:0,st:100,gun:"shotgun",mag:t.mag,hurtT:0,fcd:0,next:null,lock:null}),this.recalc(),n.hp=Math.min(n.max,t.hp),n.p.set(...e),n.v.set(0,0,0),n.yaw=this.yaw=i,this.pitch=-.05,n.c.act=null,n.c.fall=0,n.c.body.rotation.x=0,this.siege=null,this.won=0,this.endT=0,this.camP=null,this.ui.clearSubs(),this.picks.forEach(o=>this.g.scene.remove(o.m)),this.picks=[],this.bombs.forEach(o=>this.g.scene.remove(o.m)),this.bombs=[],s.loot.forEach((o,l)=>t.opened.includes(l)?this.shut(o,l):this.unshut(o)),s.notes.forEach((o,l)=>o.got=t.notes.includes(l)),s.segs.forEach((o,l)=>{let c=t.segs?.[l]||[260,260,0,!1];o.hp=c[0],o.max=c[1],o.lvl=c[2],o.broken=c[3],o.open=!1,s.restamp(o.col,!o.broken),this.boards(o)}),this.setGate(!t.night,1),s.slots.forEach((o,l)=>{let c=t.slots?.[l]||[0,0];o.lvl=c[0],o.hp=c[1],o.g.visible=!!o.lvl,o.L&&!o.lvl&&(o.L.on=!1)}),s.gen.on=t.gen,s.gen.hp=s.gen.max,s.sacs.forEach((o,l)=>{o.dead=t.sacs.includes(l),o.hp=100,o.m.visible=!o.dead}),s.horde.forEach(o=>o.visible=!1);let a=[[128.5,-3],[-45.6,-24]];if(this.allies.forEach((o,l)=>{o.on=o.met=!!t[o.k],o.down=!1,o.hp=o.max,o.holdP=null,o.show=!0,o.on?o.p.set(e[0]+(l?1.5:-1.5),e[1],e[2]+1.5):o.p.set(a[l][0],0,a[l][1])}),t.church){if(this.clearFoes(),!t.boss)for(let[o,l,c]of[["thrall",3,-110],["ripper",1,-128],["thrall",4,-136]])this.addFoe(o,l,c,{})}else this.spawnDay();this.applyLight(1),this.ui.show("#hud")}start(t){if(this.a.start(),t==="hold"){let e=tc();Object.assign(e,{mode:"hold",home:!0,crossed:!0,gen:!0,mara:!0,cole:!0,carbine:!0,time:150,nights:0,lvl:4,pts:3,mag:{shotgun:6,carbine:20},inv:{shells:12,rounds:40,medkit:2,purge:2},stash:{wood:24,scrap:24,cloth:8,alcohol:4,powder:8,silver:4,parts:10}}),this.reset(e,[0,0,74],tn),this.play(),this.save(this.P.p),this.ui.hint("Hold <kbd>B</kbd> at fences and red outlines to build. Ring the bell when you are ready.",12);return}this.clearSave(),this.reset(tc(),[-162,0,1.5],tn/2),this.cine("trailer_S01_00001_.mp4",[[.4,"The army held the bridge for nine hours."],[3.6,"Then the lights went out."]],()=>{this.save(this.P.p),this.ui.news("Containment has failed"),this.ui.say("INES","If anyone can hear this, stay off the bridge."),this.ui.say("INES","If you are already on it, do not stop walking.")})}title(){this.mode="menu",this.free(),this.ui.show("#hud",!1),this.ui.show("#menu"),Ca("#mCont").hidden=!localStorage.damnedSave}applyLight(t){let e=this.S,i=this.P,n=this.W,s=this.g,a=e.done||this.endT>0?ws.dawn:e.night?ws.night:e.home&&e.time<150&&!e.church&&e.mode!=="hold"?ws.late:ws.dusk,o=n.indoors(i.p.x,i.p.z);if(this.inz=o,o>=0&&!e.done){let c=n.roofs[o];a={...a,...c[2]>100?ws.metro:c[1]<-100?ws.church:ws.shop}}let l=this.L||=Object.fromEntries(Object.entries(a).map(([c,h])=>[c,typeof h=="number"&&h>255?xr(h):h]));for(let c in a)l[c].isColor?l[c].lerp(xr(a[c]),t):l[c]=Ee(l[c],a[c],t);s.scene.fog.color.copy(l.fog),s.scene.fog.density=l.den,We.uFogC.value.copy(l.fog),s.skyU.uTop.value.copy(l.top),s.skyU.uHor.value.copy(l.hor),s.skyU.uGl.value=l.gl,s.skyU.uFire.value=l.fire,s.hemi.intensity=l.hemi,s.hemi.color.copy(l.hc),s.hemi.groundColor.copy(l.gc),s.sun.intensity=l.sun+We.uFlash.value*3*(o<0),s.sun.color.copy(l.sc),s.grade.uniforms.uExp.value=l.exp*this.opt.br,s.scene.environmentIntensity=l.env}camera(t){let e=this.P,i=e.aim,n=this.g.cam,s=this.W;e.dead&&(this.pitch=de(this.pitch,-.5,1.5,t));let a=e.ex||e.tw&&e.tw.kill?1:0;this.exk=de(this.exk||0,a,7,t);let o=e.sp>5?1:0;this.rk=de(this.rk||0,o,4,t);let l=this.yaw,c=this.pitch,h=W(Math.sin(l)*Math.cos(c),Math.sin(c),Math.cos(l)*Math.cos(c)),f=W(-Math.cos(l),0,Math.sin(l)),u=wi.copy(e.p);this.cy=this.cy===void 0||Math.abs(this.cy-e.p.y)>4?e.p.y:de(this.cy,e.p.y,14,t),u.y=this.cy+Ee(1.56,1.02,e.crouch)+(e.dead?-.7:0)+i*.04;let d=this.boss&&!this.boss.dead?1:0,p=Ee(2.55+this.rk*.45+d*.9,1.4,i)-this.exk*.55,x=Ee(.56,.62,i)+this.exk*.25,m=dy.copy(u).addScaledVector(f,x),g=s.ray(u,jl.copy(u).addScaledVector(f,x+.25));g<1&&m.copy(u).addScaledVector(f,Math.max(0,g*(x+.25)-.25));let v=jl.copy(m).addScaledVector(h,-p-.25);g=s.ray(m,v);let M=Math.max(.35,g*(p+.25)-.25);this.cd=this.cd===void 0||M<this.cd?M:de(this.cd,M,6,t),n.position.copy(m).addScaledVector(h,-this.cd),n.position.y<this.cy*0+.22&&(n.position.y=.22),this.shake=Math.max(0,this.shake-t*1.4);let _=this.shake*this.shake*.35+this.rk*.004,w=this.t*22;n.rotation.set(0,0,0),n.lookAt(jl.copy(n.position).add(h)),n.rotateX((Ve(w,3)-.5)*_),n.rotateY((Ve(w,9)-.5)*_),n.rotateZ((Ve(w,15)-.5)*_);let S=Ee(60+this.rk*6,43,i)-this.exk*9;Math.abs(n.fov-S)>.02&&(n.fov=S,n.updateProjectionMatrix()),e.c.root.visible=this.cd>.55;let y=this.g.torch;y.intensity=de(y.intensity,e.torch?230:0,14,t),y.position.copy(n.position).addScaledVector(f,.15).addScaledVector(h,.5+this.cd*.8),y.target.position.copy(y.position).addScaledVector(h,10)}step(t){let e=this.S,i=this.P;t=Math.min(t,.05),this.t+=t,this.slow=Math.max(0,this.slow-t),this.ts=de(this.ts,this.slow>0?.32:1,16,t);let n=t*this.ts;this.stop>0&&(this.stop-=t,n*=.06),e.t+=t,this.hitT-=t,this.senseT-=t,this.senseC-=t,this.ft-=n,this.ft<=0&&(this.ft=.4,this.W.flow(i.p.x,i.p.z)),this.player(n);for(let o of this.foes)o.update(n);this.foes.some(o=>o.gone)&&(this.foes=this.foes.filter(o=>(o.gone&&o.dispose(),!o.gone)));for(let o of this.allies)o.update(n);this.interact(n),this.defences(n),e.night&&this.siegeTick(n),this.story(n);for(let o of this.bombs){o.t+=n,o.v.y-=15*n;let l=wi.copy(o.m.position).addScaledVector(o.v,n),c=this.W.ray(o.m.position,l),h=this.foes.some(u=>!u.dead&&Math.hypot(u.p.x-l.x,u.p.z-l.z)<u.r+.2&&l.y<u.p.y+u.c.h&&l.y>u.p.y),f=this.W.sacs.some(u=>!u.dead&&Math.hypot(u.x-l.x,u.y-l.y,u.z-l.z)<1.2);o.m.position.copy(l),this.g.puff(l,1,{c:[1.2,.4,3],a:0,sp:.4,s:.03,life:.4,g:0}),(l.y<.1||c<1||h||f||o.t>3)&&(o.x=1,c<1&&o.m.position.addScaledVector(o.v,-n),this.purge(o.m.position.clone().setY(Math.max(.3,o.m.position.y))),this.g.scene.remove(o.m))}if(this.bombs=this.bombs.filter(o=>!o.x),this.beamT>0){this.beamT-=n*1.7;let o=1-this.beamT;this.beam.scale.setScalar(.6+6*Math.pow(o,.4)),this.beam.material.opacity=Math.max(0,this.beamT)*.3,this.purL.i=260*Math.max(0,this.beamT),this.beamT<=0&&(this.beam.visible=!1,this.purL.on=!1)}this.muT>0&&(this.muT-=n)<=0&&(this.muz.visible=!1);for(let o of this.picks){if(o.t-=n,o.m.position.y=.12+Math.sin(this.t*3)*.03,Me(o.m.position,i.p)<1.3&&!i.dead){let l=this.give(o.k,o.n);l<o.n&&this.a.play("reload"),o.n=l}(o.n<=0||o.t<=0)&&(this.g.scene.remove(o.m),o.x=1)}this.picks=this.picks.filter(o=>!o.x);for(let o of this.W.sacs)if(!o.dead){o.t=Math.max(0,o.t-n*3);let l=1+Math.sin(this.t*2.2+o.z)*.04+o.t*.08;o.m.scale.setScalar(l),o.m.material.emissiveIntensity=1+Math.sin(this.t*2.2+o.z)*.5+o.t*5}Math.random()<t*.045&&(We.uFlash.value=At(.6,1.3),setTimeout(()=>this.a.play("thunder"),At(500,2200)));for(let o of this.W.bodies)o.visible=o.position.distanceTo(i.p)<34;for(let o of this.W.loot)o.g.visible=o.g.position.distanceTo(i.p)<38;this.applyLight(1-Math.exp(-1.6*t)),this.camera(t);let s=this.g.grade.uniforms;s.uHurt.value=i.hurtT*.8,s.uLow.value=i.hp/i.max<.3?.55*(1-i.hp/i.max/.3)+.2:0,s.uSense.value=de(s.uSense.value,this.senseT>0?1:0,8,t),s.uFade.value=de(s.uFade.value,0,3,t),s.uWarm.value=de(s.uWarm.value,e.done?1:0,.6,t);let a=this.foes.filter(o=>!o.dead&&(o.hunting||o.st==="siege")&&o.dist<32).length;this.a.tick(t,{cam:this.g.cam,danger:this.boss&&!this.boss.dead?1:oe(a/5+(a?.3:0)+(e.night?.25:0)),inside:this.inz>=0,gen:this.W.gen.on&&Me(i.p,this.W.gen)<40?W(0,1,80):null,hp:i.hp/i.max}),this.ui.tick(t),this.g.tick(n,this.t,i.p)}};var Xe=r=>document.querySelector(r),Ia=(r,t)=>(Xe("#load i b").style.width=r*100+"%",Xe("#load span").textContent=t,new Promise(e=>setTimeout(e,30))),Xh={q:"medium",sens:1,vol:.8,br:1,inv:!1,...JSON.parse(localStorage.damnedOpt||"{}")};(async()=>{try{await Ia(.05,"Pouring the rain"),gd(),xd();for(let l=0;l<Yl.length;l++)await Ia(.2+l/Yl.length*.45,"Waking the dead"),kh(Yl[l]);await Ia(.7,"Building the city");let r=new Wl(Xe("#view"),Xh.q),t=new Zl(r);t.build(),await Ia(.88,"Lighting the fires");let e=new $l;e.vol=Xh.vol;let i=new ec(r,t,e,Xh);window.__game=i,i.reset(i.S,[-162,0,1.5],Math.PI/2),i.step(.016),i.ui.show("#hud",!1),await Ia(.94,"Lighting the fires"),r.r.compileAsync&&await r.r.compileAsync(r.scene,r.cam);{let l=[];r.scene.traverse(h=>{h.isLight||(l.push([h,h.visible,h.frustumCulled]),h.visible=!0,h.frustumCulled=!1)}),r.sun.shadow.needsUpdate=!0,r.render(),r.render(),l.forEach(([h,f,u])=>{h.visible=f,h.frustumCulled=u}),r.render();let c=r.r.getContext();c.readPixels(0,0,1,1,c.RGBA,c.UNSIGNED_BYTE,new Uint8Array(4))}Xe("#load").classList.remove("on"),i.title();let n=l=>()=>{i.ui.show("#menu",!1),e.start(),l()};Xe("#mNew").onclick=n(()=>i.start("story")),Xe("#mHold").onclick=n(()=>i.start("hold")),Xe("#mCont").onclick=n(()=>i.load());let s=(l,c,h)=>{Xe("#pT").textContent=l,Xe("#pBody").innerHTML=c,h&&i.ui.bindSettings(),Xe("#pCk").hidden=Xe("#pQuit").hidden=!0,Xe("#pRes").textContent="Back",i.ui.show("#pause")};Xe("#mKeys").onclick=()=>s("Controls",i.ui.keys()),Xe("#mSet").onclick=()=>s("Settings",i.ui.settings(),1),Xe("#pRes").onclick=()=>{i.ui.show("#pause",!1),Xe("#pCk").hidden=Xe("#pQuit").hidden=!1,Xe("#pRes").textContent="Resume",i.mode==="pause"&&i.play()},Xe("#pCk").onclick=()=>{i.ui.show("#pause",!1),i.load()},Xe("#pQuit").onclick=()=>{i.ui.show("#pause",!1),i.title()};let a=performance.now(),o=l=>{requestAnimationFrame(o);let c=l-a;a=l,!i.manual&&(wa.uT.value=i.t,i.mode==="play"?(i.step(c/1e3),r.render(),r.perf(c)):(i.mode==="bag"||i.mode==="note"||i.mode==="pause")&&(i.fr=(i.fr||0)+1)%6===0&&r.render())};requestAnimationFrame(o)}catch(r){console.error(r),Xe("#load span").textContent="The game could not start: "+r.message+". It needs a browser with WebGL 2 turned on."}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
