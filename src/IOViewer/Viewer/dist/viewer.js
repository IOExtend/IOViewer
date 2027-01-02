(()=>{var Pu=i=>{throw TypeError(i)};var Kl=(i,e,t)=>e.has(i)||Pu("Cannot "+t);var xi=(i,e,t)=>(Kl(i,e,"read from private field"),t?t.call(i):e.get(i)),Jl=(i,e,t)=>e.has(i)?Pu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t),Lu=(i,e,t,n)=>(Kl(i,e,"write to private field"),n?n.call(i,t):e.set(i,t),t),ro=(i,e,t)=>(Kl(i,e,"access private method"),t);var xd=0,Pc=1,vd=2;var Tr=1,yd=2,Fs=3,Jn=0,Vt=1,Yt=2,ui=0,Os=1,Lc=2,Dc=3,Nc=4,bd=5;var Zi=100,Md=101,Sd=102,wd=103,Ed=104,Td=200,Ad=201,Rd=202,Cd=203,Uc=204,Fc=205,Id=206,Pd=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Od=213,Bd=214,Go=0,Wo=1,Xo=2,bs=3,qo=4,Yo=5,$o=6,Zo=7,Ar=0,zd=1,kd=2,jn=0,Oc=1,Bc=2,zc=3,kc=4,Hc=5,Vc=6,Gc=7;var Wc=300,di=301,Ai=302,Rr=303,Cr=304,Ms=1e3,Gn=1001,Ko=1002,Tt=1003,ba=1004;var Xc=1005;var rn=1006,Hd=1007;var Ki=1008;var cn=1009,qc=1010,Yc=1011,Bs=1012,Ma=1013,Dn=1014,$t=1015,Nn=1016,Sa=1017,wa=1018,Ji=1020,$c=35902,Zc=35899,Kc=1021,Jc=1022,ln=1023,Xn=1026,Qn=1027,zs=1028,Ea=1029,Ri=1030,Ta=1031;var Aa=1033,Ir=33776,Pr=33777,Lr=33778,Dr=33779,Ra=35840,Ca=35841,Ia=35842,Pa=35843,La=36196,Da=37492,Na=37496,Ua=37488,Fa=37489,Nr=37490,Oa=37491,Ba=37808,za=37809,ka=37810,Ha=37811,Va=37812,Ga=37813,Wa=37814,Xa=37815,qa=37816,Ya=37817,$a=37818,Za=37819,Ka=37820,Ja=37821,ja=36492,Qa=36494,el=36495,tl=36283,nl=36284,Ur=36285,il=36286;var or=2300,Jo=2301,ko=2302,Mc=2303,Sc=2400,wc=2401,Ec=2402;var Vd=3200;var Fr=0,Gd=1,fi="",xt="srgb",ar="srgb-linear",lr="linear",gt="srgb";var Ho=7680;var jc=34055,Qc=34056;var eh=517;var Wd=519,Xd=512,qd=513,Yd=514,th=515,$d=516,Zd=517,nh=518,ih=519,sh=35044,Or=35048;var rh="300 es",xn=2e3,Ss=2001;function ig(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kd(){let i=ws("canvas");return i.style.display="block",i}var Du={},Es=null;function cr(...i){let e="THREE."+i.shift();Es?Es("log",e,...i):console.log(e,...i)}function Jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Jd(i);let e="THREE."+i.shift();if(Es)Es("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=Jd(i);let e="THREE."+i.shift();if(Es)Es("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wn(...i){let e=i.join(" ");e in Du||(Du[e]=!0,Ge(...i))}function jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qd={[Go]:Go,[Xo]:$o,[qo]:qo,[bs]:Yo,[Wo]:Wo,[$o]:Xo,[Zo]:Zo,[Yo]:bs},qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,vs=Math.PI/180,Ts=180/Math.PI;function Ci(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function oh(i,e){return(i%e+e)%e}function og(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function rr(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return rr(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs(oh(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(Nu=i);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*vs}function _g(i){return i*Ts}function xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function vg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Br(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function lh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ht={DEG2RAD:vs,RAD2DEG:Ts,generateUUID:Ci,clamp:rt,euclideanModulo:oh,mapLinear:og,inverseLerp:ag,lerp:rr,damp:lg,pingpong:cg,smoothstep:hg,smootherstep:ug,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:_g,isPowerOfTwo:xg,ceilPowerOfTwo:vg,floorPowerOfTwo:Br,setQuaternionFromProperEuler:yg,normalize:lh,denormalize:ah},fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var He=fh,Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,a=Math.sin(a*v)/w,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+_*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var C=ph,jl=new C,Uu=new Ft,mh=class mh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],v=s[1],w=s[4],S=s[7],b=s[2],y=s[5],x=s[8];return r[0]=o*_+a*v+l*b,r[3]=o*g+a*w+l*y,r[6]=o*m+a*S+l*x,r[1]=c*_+h*v+u*b,r[4]=c*g+h*w+u*y,r[7]=c*m+h*S+u*x,r[2]=d*_+f*v+p*b,r[5]=d*g+f*w+p*y,r[8]=d*m+f*S+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var Ke=mh,Ql=new Ke,Fu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var at=bg();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=ws("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=li(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mg=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ec(s[o].image)):r.push(ec(s[o]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Sg=0,tc=new C,qt=class i extends qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=rn,o=Ki,a=ln,l=cn,c=i.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ci(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Wc;qt.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,S=(f+1)/2,b=(m+1)/2,y=(h+d)/4,x=(u+_)/4,M=(p+g)/4;return w>S&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=x/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var _t=gh,Qo=class extends qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ya=class ya{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ya().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rs.setFromMatrixColumn(e,0).length(),r=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,_=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Eg)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),vi.crossVectors(n,hn),vi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),vi.crossVectors(n,hn)),vi.normalize(),oo.crossVectors(hn,vi),s[0]=vi.x,s[4]=oo.x,s[8]=hn.x,s[1]=vi.y,s[5]=oo.y,s[9]=hn.y,s[2]=vi.z,s[6]=oo.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],v=n[3],w=n[7],S=n[11],b=n[15],y=s[0],x=s[4],M=s[8],R=s[12],A=s[1],N=s[5],U=s[9],I=s[13],F=s[2],V=s[6],G=s[10],H=s[14],Y=s[3],D=s[7],B=s[11],$=s[15];return r[0]=o*y+a*A+l*F+c*Y,r[4]=o*x+a*N+l*V+c*D,r[8]=o*M+a*U+l*G+c*B,r[12]=o*R+a*I+l*H+c*$,r[1]=h*y+u*A+d*F+f*Y,r[5]=h*x+u*N+d*V+f*D,r[9]=h*M+u*U+d*G+f*B,r[13]=h*R+u*I+d*H+f*$,r[2]=p*y+_*A+g*F+m*Y,r[6]=p*x+_*N+g*V+m*D,r[10]=p*M+_*U+g*G+m*B,r[14]=p*R+_*I+g*H+m*$,r[3]=v*y+w*A+S*F+b*Y,r[7]=v*x+w*N+S*V+b*D,r[11]=v*M+w*U+S*G+b*B,r[15]=v*R+w*I+S*H+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],v=l*f-c*d,w=a*f-c*u,S=a*d-l*u,b=o*f-c*h,y=o*d-l*h,x=o*u-a*h;return t*(_*v-g*w+m*S)-n*(p*v-g*b+m*y)+s*(p*w-_*b+m*x)-r*(p*S-_*y+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],v=t*a-n*o,w=t*l-s*o,S=t*c-r*o,b=n*l-s*a,y=n*c-r*a,x=s*c-r*l,M=h*_-u*p,R=h*g-d*p,A=h*m-f*p,N=u*g-d*_,U=u*m-f*_,I=d*m-f*g,F=v*I-w*U+S*N+b*A-y*R+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(a*I-l*U+c*N)*V,e[1]=(s*U-n*I-r*N)*V,e[2]=(_*x-g*y+m*b)*V,e[3]=(d*y-u*x-f*b)*V,e[4]=(l*A-o*I-c*R)*V,e[5]=(t*I-s*A+r*R)*V,e[6]=(g*S-p*x-m*w)*V,e[7]=(h*x-d*S+f*w)*V,e[8]=(o*U-a*A+c*M)*V,e[9]=(n*A-t*U-r*M)*V,e[10]=(p*y-_*S+m*v)*V,e[11]=(u*S-h*y-f*v)*V,e[12]=(a*R-o*N-l*M)*V,e[13]=(t*N-n*R+s*M)*V,e[14]=(_*w-p*b-g*v)*V,e[15]=(h*b-u*w+d*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,_=o*h,g=o*u,m=a*u,v=l*c,w=l*h,S=l*u,b=n.x,y=n.y,x=n.z;return s[0]=(1-(_+m))*b,s[1]=(f+S)*b,s[2]=(p-w)*b,s[3]=0,s[4]=(f-S)*y,s[5]=(1-(d+m))*y,s[6]=(g+v)*y,s[7]=0,s[8]=(p+w)*x,s[9]=(g-v)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rs.set(s[0],s[1],s[2]).length(),a=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Tn.copy(this);let c=1/o,h=1/a,u=1/l;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=xn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===xn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ss)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===xn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ss)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ya.prototype.isMatrix4=!0;var $e=ya,rs=new C,Tn=new $e,wg=new C(0,0,0),Eg=new C(1,1,1),vi=new C,oo=new C,hn=new C,Bu=new $e,zu=new Ft,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tg=0,ku=new C,os=new Ft,ii=new $e,ao=new C,js=new C,Ag=new C,Rg=new Ft,Hu=new C(1,0,0),Vu=new C(0,1,0),Gu=new C(0,0,1),Wu={type:"added"},Cg={type:"removed"},as={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,Qt=class i extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Yn,n=new Ft,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ke}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(js,ao,this.up):ii.lookAt(ao,js,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),os.setFromRotationMatrix(ii),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),as.child=e,this.dispatchEvent(as),as.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=e}};Qt.DEFAULT_UP=new C(0,1,0);var Pt=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=oh(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rc(o,r,e+1/3),this.g=rc(o,r,e),this.b=rc(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return at.workingToColorSpace(jt.copy(this),e),Math.round(rt(jt.r*255,0,255))*65536+Math.round(rt(jt.g*255,0,255))*256+Math.round(rt(jt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xt){at.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Bi),An.s===0&&(An.h=Bi.h),Bi.s===0&&(Bi.h=An.h);let n=rr(An.h,Bi.h,t),s=rr(An.s,Bi.s,t),r=rr(An.l,Bi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ke;ke.NAMES=ef;var vn=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new C,si=new C,oc=new C,ri=new C,ls=new C,cs=new C,Xu=new C,ac=new C,lc=new C,cc=new C,hc=new _t,uc=new _t,dc=new _t,Is=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),si.subVectors(n,t),oc.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(si),l=Rn.dot(oc),c=si.dot(si),h=si.dot(oc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(o,ri.y),l.addScaledVector(a,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hc,r.x),o.addScaledVector(uc,r.y),o.addScaledVector(dc,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),si.subVectors(e,t),Rn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Rn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),cs.subVectors(r,n),ac.subVectors(e,n);let l=ls.dot(ac),c=cs.dot(ac);if(l<=0&&c<=0)return t.copy(n);lc.subVectors(e,s);let h=ls.dot(lc),u=cs.dot(lc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ls,o);cc.subVectors(e,r);let f=ls.dot(cc),p=cs.dot(cc);if(p>=0&&f<=p)return t.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(cs,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Xu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Xu,a);let m=1/(g+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ct=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qs),co.subVectors(this.max,Qs),hs.subVectors(e.a,Qs),us.subVectors(e.b,Qs),ds.subVectors(e.c,Qs),!fc(Pg,hs,us,ds,co)))return!1;yi.subVectors(us,hs),bi.subVectors(ds,us),zi.subVectors(hs,ds);let t=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return fc(t,hs,us,ds,co)?(ho.crossVectors(yi,bi),t=[ho.x,ho.y,ho.z],fc(t,hs,us,ds,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new C,new C,new C,new C,new C,new C,new C,new C],Cn=new C,lo=new ct,hs=new C,us=new C,ds=new C,yi=new C,bi=new C,zi=new C,Qs=new C,co=new C,ho=new C,ki=new C,Pg=[1,0,0,0,1,0,0,0,1];function fc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ut=new C,uo=new He,Lg=0,wt=class extends qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=$t,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.array)}};var ur=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dg=new ct,er=new C,pc=new C,Ot=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(pc)),this.expandByPoint(er.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,_n=new $e,mc=new Qt,fs=new C,un=new ct,tr=new ct,Hn=new C,fo=new C,po=new C,mt=class i extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ig(e)?dr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,un.min),po.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ot);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(fo.addVectors(un.min,tr.min),po.addVectors(un.max,tr.max),un.expandByPoint(fo),un.expandByPoint(po)):(un.expandByPoint(tr.min),un.expandByPoint(tr.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Hn.fromBufferAttribute(a,c),l&&(fs.fromBufferAttribute(e,c),Hn.add(fs)),s=Math.max(s,n.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new C,l[R]=new C;let h=new C,u=new C,d=new C,f=new He,p=new He,_=new He,g=new C,m=new C;function v(R,A,N){c[R]=c[A]=c[N]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(U),a[R].add(g),a[A].add(g),a[N].add(g),l[R].add(m),l[A].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,A=w.length;R<A;++R){let N=w[R],U=N.start,I=N.count;for(let F=U,V=Math.min(e.count,U+I);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new C,b=new C,y=new C,x=new C;function M(R){y.fromBufferAttribute(s,R),x.copy(y);let A=a[R];S.copy(A),S.sub(y.multiplyScalar(y.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),b.crossVectors(x,A);let U=b.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,U)}for(let R=0,A=n.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hn.fromBufferAttribute(e,t),Hn.normalize(),e.setXYZ(t,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new wt(d,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new C,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){cr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lh(e,this.data.array)}},gc=new C,Ug=new C,Fg=new Ke,It=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gc.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Og=0,In=class extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=Os,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new It().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new C,_c=new C,mo=new C,go=new C,Gi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_c.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),go.copy(this.origin).sub(_c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_c).addScaledVector(mo,d),f}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,g=t.z-o.z,m=n.x-o.x,v=n.y-o.y,w=n.z-o.z,S=Math.abs(l),b=Math.abs(c),y=Math.abs(h),x,M,R,A,N,U,I,F,V,G,H,Y;if(S>=b&&S>=y?(R=l,U=u,V=p,Y=m,l>=0?(x=c,M=h,A=d,N=f,I=_,F=g,G=v,H=w):(x=h,M=c,A=f,N=d,I=g,F=_,G=w,H=v)):b>=y?(R=c,U=d,V=_,Y=v,c>=0?(x=h,M=l,A=f,N=u,I=g,F=p,G=w,H=m):(x=l,M=h,A=u,N=f,I=p,F=g,G=m,H=w)):(R=h,U=f,V=g,Y=w,h>=0?(x=l,M=c,A=u,N=d,I=p,F=_,G=m,H=v):(x=c,M=l,A=d,N=u,I=_,F=p,G=v,H=m)),R===0)return null;let D=x/R,B=M/R,$=1/R,k=A-D*U,J=N-B*U,O=I-D*V,j=F-B*V,ee=G-D*Y,ne=H-B*Y,ie=ee*j-ne*O,oe=k*ne-J*ee,Ae=O*J-j*k;if(s){if(ie<0||oe<0||Ae<0)return null}else if((ie<0||oe<0||Ae<0)&&(ie>0||oe>0||Ae>0))return null;let ue=ie+oe+Ae;if(ue===0)return null;let Me=$*(ie*U+oe*V+Ae*Y);return(ue>0?Me<0:Me>0)?null:this.at(Me/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ar,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yu=new $e,Hi=new Gi,_o=new Ot,$u=new C,xo=new C,vo=new C,yo=new C,Zu=new C,Ku=new C,Ju=new C,bo=new He,Mo=new He,So=new He,xc=new _t,wo=new _t,ju=new C,Eo=new C,Mt=class extends Qt{constructor(e=new mt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){wo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(xc.fromBufferAttribute(o[c],t),a?wo.addScaledVector(xc,u):wo.addScaledVector(xc.sub(n),u))}n.add(wo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(_o.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(_o,$u)===null||Hi.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,b=w;S<b;S+=3){let y=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);s=To(this,m,e,n,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=To(this,o,e,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=v,b=w;S<b;S+=3){let y=S,x=S+1,M=S+2;s=To(this,m,e,n,c,h,u,y,x,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let v=g,w=g+1,S=g+2;s=To(this,o,e,n,c,h,u,v,w,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bg(i,e,t,n,s,r,o,a){let l;if(e.side===Vt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Jn,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:i}}function To(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,xo),i.getVertexAttribute("position",l,vo),i.getVertexAttribute("position",c,yo);let h=Bg(i,e,t,n,xo,vo,yo,ju);if(h){let u=new C;Is.getBarycoord(ju,xo,vo,yo,u),s&&(i.getVertexAttribute("uv",a,bo),i.getVertexAttribute("uv",l,Mo),i.getVertexAttribute("uv",c,So),h.uv=new He().addScaledVector(bo,u.x).addScaledVector(Mo,u.y).addScaledVector(So,u.z)),r&&(i.getVertexAttribute("uv1",a,bo),i.getVertexAttribute("uv1",l,Mo),i.getVertexAttribute("uv1",c,So),h.uv1=new He().addScaledVector(bo,u.x).addScaledVector(Mo,u.y).addScaledVector(So,u.z)),o&&(i.getVertexAttribute("normal",a,Zu),i.getVertexAttribute("normal",l,Ku),i.getVertexAttribute("normal",c,Ju),h.normal=new C().addScaledVector(Zu,u.x).addScaledVector(Ku,u.y).addScaledVector(Ju,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new C,materialIndex:0};Is.getNormal(xo,vo,yo,d.normal),h.face=d,h.barycoord=u}return h}var yn=class extends qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Tt,h=Tt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new $e,Qu=new $e,Ao=[],ed=new ct,zg=new $e,nr=new Mt,ir=new Ot,Si=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),ed.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(ed)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ot),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),ir.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Qu.multiplyMatrices(n,ps),nr.matrixWorld=Qu,nr.raycast(e,Ao);for(let o=0,a=Ao.length;o<a;o++){let l=Ao[o];l.instanceId=r,l.object=this,t.push(l)}Ao.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(s*this.count),s,this.count,zs,$t));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new Ot,kg=new He(.5,.5),Ro=new C,bn=class{constructor(e=new It,t=new It,n=new It,s=new It,r=new It,o=new It){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],w=r[13],S=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,m-p,b-v).normalize(),s[1].setComponents(c+o,f+h,m+p,b+v).normalize(),s[2].setComponents(c+a,f+u,m+_,b+w).normalize(),s[3].setComponents(c-a,f-u,m-_,b-w).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,f-d,m-g,b-S).normalize();else if(s[4].setComponents(c-l,f-d,m-g,b-S).normalize(),t===xn)s[5].setComponents(c+l,f+d,m+g,b+S).normalize();else if(t===Ss)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=kg.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ro.x=s.normal.x>0?e.max.x:e.min.x,Ro.y=s.normal.y>0?e.max.y:e.min.y,Ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new $e,na=class i{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bn),n[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var an=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ia=new C,sa=new C,nd=new $e,sr=new Gi,Co=new Ot,vc=new C,id=new C,Wi=class extends Qt{constructor(e=new mt,t=new an){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ia.fromBufferAttribute(t,s-1),sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ia.distanceTo(sa);e.setAttribute("lineDistance",new Et(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;nd.copy(s).invert(),sr.copy(e.ray).applyMatrix4(nd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),w=Io(this,e,sr,l,m,v,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Io(this,e,sr,l,_,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=f,g=p-1;_<g;_+=c){let m=Io(this,e,sr,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Io(this,e,sr,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ia.fromBufferAttribute(a,s),sa.fromBufferAttribute(a,r),t.distanceSqToSegment(ia,sa,vc,id)>n)return;vc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vc);if(!(c<e.near||c>e.far))return{distance:c,point:id.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sd=new C,rd=new C,dn=class extends Wi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sd.fromBufferAttribute(t,s),rd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sd.distanceTo(rd);e.setAttribute("lineDistance",new Et(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xi=class extends Wi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$n=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},od=new $e,Tc=new Gi,Po=new Ot,Lo=new C,Pn=class extends Qt{constructor(e=new mt,t=new $n){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;od.copy(s).invert(),Tc.copy(e.ray).applyMatrix4(od);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);Lo.fromBufferAttribute(u,g),ad(Lo,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,_=f;p<_;p++)Lo.fromBufferAttribute(u,p),ad(Lo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(i,e,t,n,s,r,o){let a=Tc.distanceSqToPoint(i);if(a<t){let l=new C;Tc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fr=class extends qt{constructor(e=[],t=di,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pr=class extends qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends qt{constructor(e,t,n=Dn,s,r,o,a=Tt,l=Tt,c,h=Xn,u=1){if(h!==Xn&&h!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mr=class extends Ln{constructor(e,t=Dn,n=di,s,r,o=Tt,a=Tt,l,c=Xn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gr=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function p(_,g,m,v,w,S,b,y,x,M,R){let A=S/x,N=b/M,U=S/2,I=b/2,F=y/2,V=x+1,G=M+1,H=0,Y=0,D=new C;for(let B=0;B<G;B++){let $=B*N-I;for(let k=0;k<V;k++){let J=k*A-U;D[_]=J*v,D[g]=$*w,D[m]=F,c.push(D.x,D.y,D.z),D[_]=0,D[g]=0,D[m]=y>0?1:-1,h.push(D.x,D.y,D.z),u.push(k/x),u.push(1-B/M),H+=1}}for(let B=0;B<M;B++)for(let $=0;$<x;$++){let k=d+$+V*B,J=d+$+V*(B+1),O=d+($+1)+V*(B+1),j=d+($+1)+V*B;l.push(k,J,j),l.push(J,O,j),Y+=6}a.addGroup(f,Y,R),f+=Y,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qi=class i extends mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function v(){let S=new C,b=new C,y=0,x=(t-e)/n;for(let M=0;M<=r;M++){let R=[],A=M/r,N=A*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,F=I*l+a,V=Math.sin(F),G=Math.cos(F);b.x=N*V,b.y=-A*n+g,b.z=N*G,u.push(b.x,b.y,b.z),S.set(V,x,G).normalize(),d.push(S.x,S.y,S.z),f.push(I,1-A),R.push(p++)}_.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=_[R][M],N=_[R+1][M],U=_[R+1][M+1],I=_[R][M+1];(e>0||R!==0)&&(h.push(A,N,I),y+=3),(t>0||R!==r-1)&&(h.push(N,U,I),y+=3)}c.addGroup(m,y,0),m+=y}function w(S){let b=p,y=new He,x=new C,M=0,R=S===!0?e:t,A=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let N=p;for(let U=0;U<=s;U++){let F=U/s*l+a,V=Math.cos(F),G=Math.sin(F);x.x=R*G,x.y=g*A,x.z=R*V,u.push(x.x,x.y,x.z),d.push(0,A,0),y.x=V*.5+.5,y.y=G*.5*A+.5,f.push(y.x,y.y),p++}for(let U=0;U<s;U++){let I=b+U,F=N+U;S===!0?h.push(F,F+1,I):h.push(F+1,F,I),M+=3}c.addGroup(m,M,S===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_r=class i extends qi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Do=new C,No=new C,yc=new C,Uo=new Is,Yi=class extends mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(vs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:_,b:g,c:m}=Uo;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Uo.getNormal(yc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let w=(v+1)%3,S=u[v],b=u[w],y=Uo[h[v]],x=Uo[h[w]],M=`${S}_${b}`,R=`${b}_${S}`,A=d.get(R);A?(yc.dot(A.normal)<=r&&(f.push(y.x,y.y,y.z),f.push(x.x,x.y,x.z)),d.set(R,null)):d.has(M)||d.set(M,{index0:c[v],index1:c[w],normal:yc.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;Do.fromBufferAttribute(a,_),No.fromBufferAttribute(a,g),f.push(Do.x,Do.y,Do.z),f.push(No.x,No.y,No.z)}this.setAttribute("position",new Et(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var fn=class i extends mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-v,0),_.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let w=v+c*m,S=v+c*(m+1),b=v+1+c*(m+1),y=v+1+c*m;f.push(w,S,y),f.push(S,b,y)}this.setIndex(f),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class i extends mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,d=new C,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,S=o+w*a,b=e*Math.cos(S),y=Math.sqrt(e*e-b*b),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let R=M/t,A=s+R*r;u.x=-y*Math.cos(A),u.y=b,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let w=h[m][v+1],S=h[m][v],b=h[m+1][v],y=h[m+1][v+1];(m!==0||o>0)&&f.push(w,S,y),(m!==n-1||l<Math.PI)&&f.push(S,b,y)}this.setIndex(f),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class i extends mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new C,f=new C,p=new C;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,S=(s+1)*_+g;l.push(m,v,S),l.push(v,w,S)}this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ld(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var tf={clone:ji,merge:en},Vg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ra=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xr=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ar,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vr=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fr,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ar,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oa=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},aa=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},la=class extends wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:r=e,a=2*t-n;break;case Ec:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=e,l=2*n-t;break;case Ec:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+w*o[l+b]+S*o[u+b];return r}},ca=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ha=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ua=class extends wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],m=f*d+p*2,v=u[m],w=u[m+1],S=e*d+p*2,b=h[S],y=h[S+1],x=Xg(n,t,v,b,s);r[p]=nf(x,_,w,y,g)}return r}};function nf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=nf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fo(e.settings)&&(n.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fo(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Xe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=Jo;var Ei=class extends pn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=or;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="color";var fa=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="number";var pa=class extends wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ft.slerpFlat(r,0,o,c-a,o,c,l);return r}},yr=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends pn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=or;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ma.prototype.ValueTypeName="vector";var Vo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ud(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ud(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ud(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sf=new ga,Ds=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,_a=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Vo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=gs.get(o);u===void 0&&(u=[],gs.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ws("img");function l(){h(),t&&t(this);let u=gs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}gs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Vo.remove(`image:${e}`);let d=gs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Vo.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var br=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new qt,o=new _a(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sr=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bc=new $e,dd=new C,fd=new C,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bn,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(dd),fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new C,Bo=new Ft,Vn=new C,$i=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oo,Bo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new C,pd=new He,md=new He,zt=class extends $i{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,pd,md),t.subVectors(md,pd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hi=class extends $i{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends xa{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ns=class extends mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Er=class extends ta{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var _s=-90,xs=1,Us=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(_s,xs,e,t);s.layers=this.layers,this.add(s);let r=new zt(_s,xs,e,t);r.layers=this.layers,this.add(r);let o=new zt(_s,xs,e,t);o.layers=this.layers,this.add(o);let a=new zt(_s,xs,e,t);a.layers=this.layers,this.add(a);let l=new zt(_s,xs,e,t);l.layers=this.layers,this.add(l);let c=new zt(_s,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},va=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",qg=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Yg="[^"+hh.replace("\\.","")+"]",$g=/((?:WC+[\/:])*)/.source.replace("WC",uh),Zg=/(WCOD+)?/.source.replace("WCOD",Yg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),jg=new RegExp("^"+$g+Zg+Kg+Jg+"$"),Qg=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],Rc=class{constructor(e,t,n){let s=n||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(e){let t=jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(t.objectIndex)||zo.includes(s)||zo.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=Rc;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var gd=new $e,Kn=class{constructor(e,t,n=0,s=1/0){this.ray=new Gi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(e,t=!0,n=[]){return Cc(e,this,n,t),n.sort(_d),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Cc(e[s],this,n,t);return n.sort(_d),n}};function _d(i,e){return i.distance-e.distance}function Cc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],e,t,!0)}}var _h=class _h{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Ic=_h;function dh(i,e,t,n){let s=e_(n);switch(t){case Kc:return i*e;case zs:return i*e/s.components*s.byteLength;case Ea:return i*e/s.components*s.byteLength;case Ri:return i*e*2/s.components*s.byteLength;case Ta:return i*e*2/s.components*s.byteLength;case Jc:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case Aa:return i*e*4/s.components*s.byteLength;case Ir:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:case Pa:return Math.max(i,16)*Math.max(e,8)/4;case Ra:case Ia:return Math.max(i,8)*Math.max(e,8)/2;case La:case Da:case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Nr:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ja:case Qa:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ur:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e_(i){switch(i){case cn:case qc:return{byteLength:1,components:1};case Bs:case Yc:case Nn:return{byteLength:2,components:1};case Sa:case wa:return{byteLength:2,components:4};case Dn:case Ma:case $t:return{byteLength:4,components:1};case $c:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function n_(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,h_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L_="gl_FragColor = linearToOutputTexel( gl_FragColor );",D_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$_=`#ifdef USE_ANISOTROPY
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
#endif`,Z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
}`,t0=`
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,v0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Ex=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Ix=`uniform float size;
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
}`,Px=`uniform vec3 diffuse;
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
}`,Lx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Nx=`uniform float rotation;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:o_,alphatest_fragment:a_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:h_,batching_pars_vertex:u_,batching_vertex:d_,begin_vertex:f_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:__,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:b_,color_fragment:M_,color_pars_fragment:S_,color_pars_vertex:w_,color_vertex:E_,common:T_,defaultnormal_vertex:A_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:I_,emissivemap_pars_fragment:P_,colorspace_fragment:L_,colorspace_pars_fragment:D_,envmap_fragment:N_,envmap_common_pars_fragment:U_,envmap_pars_fragment:F_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:$_,envmap_vertex:B_,fog_vertex:z_,fog_pars_vertex:k_,fog_fragment:H_,fog_pars_fragment:V_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:W_,lights_lambert_fragment:X_,lights_lambert_pars_fragment:q_,lights_pars_begin:Y_,lights_toon_fragment:Z_,lights_toon_pars_fragment:K_,lights_phong_fragment:J_,lights_phong_pars_fragment:j_,lights_physical_fragment:Q_,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:_0,morphtarget_pars_vertex:x0,morphtarget_vertex:v0,normal_fragment_begin:y0,normal_fragment_maps:b0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:w0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:k0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:$0,tonemapping_pars_fragment:Z0,transmission_fragment:K0,transmission_pars_fragment:J0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distance_vert:hx,distance_frag:ux,equirect_vert:dx,equirect_frag:fx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:bx,meshnormal_vert:Mx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Ex,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Ux},Hr=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:ui});r.uniforms.tEquirect.value=t;let o=new Mt(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=rn),new Us(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},al=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Mt(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===di||e.mapping===Ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new Hr(i,{minFilter:Ki,generateMipmaps:e,type:Nn,colorSpace:ar,depthBuffer:t})}function Hs(i,e,t){return new Ht({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Vt,blending:ui,depthTest:!1,depthWrite:!1})}function rf(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fx=256,af=256,Ox=512,yh=class{constructor(e){this._cubeMapGenerator=new al(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Br(6/r),16),Fx),a=Math.min(2*o,af),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ll(o,!1,!1),n.texture.minFilter=rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Bx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===di||e.mapping===Ai?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Br(s),af),Ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Bx(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ti={basic:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:en([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:en([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:en([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:en([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:en([Te.points,Te.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:en([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:en([Te.common,Te.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:en([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:en([Te.sprite,Te.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:en([Te.common,Te.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:en([Te.lights,Te.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ti.physical={uniforms:en([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var rl={r:0,b:0,g:0},zx=new $e,Af=new Ke;Af.set(-1,0,0,0,1,0,0,0,1);function kx(i,e,t,n,s,r){let o=new ke(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let x=y.mapping;(x===di||x===Ai||x===Rr||x===Cr)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(b):y=e.get(y)}return y}function g(b){let y=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let M=b.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==M){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new yh(i)),x.renderTarget=p.fromTexture(y,M,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function m(b){let y=!1,x=_(b);x===null?w(o,a):x&&x.isColor&&(w(x,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(b,y){let x=_(y);x&&x.isCubeTexture?(c===void 0&&(c=new Mt(new Mn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ji(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=at.getTransfer(x.colorSpace)!==gt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Mt(new fn(2,2),new Ht({name:"BackgroundMaterial",uniforms:ji(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(x.colorSpace)!==gt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(rl,ch(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),a=y,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,w(o,a)},render:m,addToRenderList:v,dispose:S}}function Hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,U,I,F,V){let G=!1,H=u(N,F,I,U);r!==H&&(r=H,c(r.object)),G=f(N,F,I,V),G&&p(N,F,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(N,U,I,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,I,F){let V=F.wireframe===!0,G=n[U.id];G===void 0&&(G={},n[U.id]=G);let H=N.isInstancedMesh===!0?N.id:0,Y=G[H];Y===void 0&&(Y={},G[H]=Y);let D=Y[I.id];D===void 0&&(D={},Y[I.id]=D);let B=D[V];return B===void 0&&(B=d(l()),D[V]=B),B}function d(N){let U=[],I=[],F=[];for(let V=0;V<t;V++)U[V]=0,I[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:I,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,U,I,F){let V=r.attributes,G=U.attributes,H=0,Y=I.getAttributes();for(let D in Y)if(Y[D].location>=0){let $=V[D],k=G[D];if(k===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),$===void 0||$.attribute!==k||k&&$.data!==k.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(N,U,I,F){let V={},G=U.attributes,H=0,Y=I.getAttributes();for(let D in Y)if(Y[D].location>=0){let $=G[D];$===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let k={};k.attribute=$,$&&$.data&&(k.data=$.data),V[D]=k,H++}r.attributes=V,r.attributesNum=H,r.index=F}function _(){let N=r.newAttributes;for(let U=0,I=N.length;U<I;U++)N[U]=0}function g(N){m(N,0)}function m(N,U){let I=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;I[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),V[N]!==U&&(i.vertexAttribDivisor(N,U),V[N]=U)}function v(){let N=r.newAttributes,U=r.enabledAttributes;for(let I=0,F=U.length;I<F;I++)U[I]!==N[I]&&(i.disableVertexAttribArray(I),U[I]=0)}function w(N,U,I,F,V,G,H){H===!0?i.vertexAttribIPointer(N,U,I,V,G):i.vertexAttribPointer(N,U,I,F,V,G)}function S(N,U,I,F){_();let V=F.attributes,G=I.getAttributes(),H=U.defaultAttributeValues;for(let Y in G){let D=G[Y];if(D.location>=0){let B=V[Y];if(B===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let $=B.normalized,k=B.itemSize,J=e.get(B);if(J===void 0)continue;let O=J.buffer,j=J.type,ee=J.bytesPerElement,ne=j===i.INT||j===i.UNSIGNED_INT||B.gpuType===Ma;if(B.isInterleavedBufferAttribute){let ie=B.data,oe=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ae=B.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let ue=0;ue<D.locationSize;ue++)m(D.location+ue,ie.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ue=0;ue<D.locationSize;ue++)g(D.location+ue);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ue=0;ue<D.locationSize;ue++)w(D.location+ue,k/D.locationSize,j,$,oe*ee,(Ae+k/D.locationSize*ue)*ee,ne)}else{if(B.isInstancedBufferAttribute){for(let ie=0;ie<D.locationSize;ie++)m(D.location+ie,B.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ie=0;ie<D.locationSize;ie++)g(D.location+ie);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ie=0;ie<D.locationSize;ie++)w(D.location+ie,k/D.locationSize,j,$,k*ee,k/D.locationSize*ie*ee,ne)}}else if(H!==void 0){let $=H[Y];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(D.location,$);break;case 3:i.vertexAttrib3fv(D.location,$);break;case 4:i.vertexAttrib4fv(D.location,$);break;default:i.vertexAttrib1fv(D.location,$)}}}}v()}function b(){R();for(let N in n){let U=n[N];for(let I in U){let F=U[I];for(let V in F){let G=F[V];for(let H in G)h(G[H].object),delete G[H];delete F[V]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let I in U){let F=U[I];for(let V in F){let G=F[V];for(let H in G)h(G[H].object),delete G[H];delete F[V]}}delete n[N.id]}function x(N){for(let U in n){let I=n[U];for(let F in I){let V=I[F];if(V[N.id]===void 0)continue;let G=V[N.id];for(let H in G)h(G[H].object),delete G[H];delete V[N.id]}}}function M(N){for(let U in n){let I=n[U],F=N.isInstancedMesh===!0?N.id:0,V=I[F];if(V!==void 0){for(let G in V){let H=V[G];for(let Y in H)h(H[Y].object),delete H[Y];delete V[G]}delete I[F],Object.keys(I).length===0&&delete n[U]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Vx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Gx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==cn&&x!==$t&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:b,samples:y}}function Wx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new It,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,S=m.clippingState||null;l.value=S,S=h(p,d,w,f);for(let b=0;b!==w;++b)S[b]=t[b];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=f;w!==_;++w,S+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var lf=256,Xx=3,qx=20,Rf=256,Cf=16,Yx=3,$x=new C,Zx=new ke,cl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$x}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Zx));let g=new Us(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lf,Br(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Ai?this._setSize(e.image.length===0?lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-Xx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=Jx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Kx(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function Jx(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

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
	`)}function jx(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function Qx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Rr||f===Cr)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Hr(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Rr||f===Cr,_=f===di||f===Ai;if(p||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new cl(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new cl(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Rr?d.mapping=di:f===Cr&&(d.mapping=Ai),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ev(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wn("WebGLRenderer: "+n+" extension not supported."),s}}}function tv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?dr:ur,S=new w(Math.ceil(v/3)*6,1),b=S.array;if(_!==null){let x=_.array;m=_.version;for(let M=0,R=0;M<v;M+=3){let A=x[M+0],N=x[M+1],U=x[M+2];b[R++]=A,b[R++]=N,b[R++]=N,b[R++]=U,b[R++]=U,b[R++]=A}}else{m=g.version;for(let x=0,M=0;x<v;x+=3){let R=x+0,A=x+1,N=x+2;b[M++]=R,b[M++]=A,b[M++]=A,b[M++]=N,b[M++]=N,b[M++]=R}}S.version=m;let y=r.get(p);y&&e.remove(y),r.set(p,S)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function nv(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=a.attributes.position.count*w,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let y=new Float32Array(S*b*4*u),x=new hr(y,S,b,u);x.type=$t,x.needsUpdate=!0;let M=w*4;for(let A=0;A<u;A++){let N=g[A],U=m[A],I=v[A],F=S*b*4*A;for(let V=0;V<N.count;V++){let G=V*M;f===!0&&(s.fromBufferAttribute(N,V),y[F+G+0]=s.x,y[F+G+1]=s.y,y[F+G+2]=s.z,y[F+G+3]=0),p===!0&&(s.fromBufferAttribute(U,V),y[F+G+4]=s.x,y[F+G+5]=s.y,y[F+G+6]=s.z,y[F+G+7]=0),_===!0&&(s.fromBufferAttribute(I,V),y[F+G+8]=s.x,y[F+G+9]=s.y,y[F+G+10]=s.z,y[F+G+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new He(S,b)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ov={[Oc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Vc]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function av(i,e,t,n,s,r){let o=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mt;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let u=new ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new hi(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,w=[],S=!1,b=performance.now();this.setSize=function(y,x){o.setSize(y,x),a!==null&&a.setSize(y,x),l!==null&&l.setSize(y,x);for(let M=0;M<w.length;M++){let R=w[M];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;let x=o.width,M=o.height;w.length>0&&a===null&&(a=new kt(x,M,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),l=new kt(x,M,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ln(x,M),r===!0&&(c.format=Qn,c.type=Ji)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let N=w[A];N.setSize&&N.setSize(x,M),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(y,x){if(g||y.toneMapping===jn&&w.length===0)return!1;if(v=x,x!==null){let M=x.width,R=x.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return S===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=jn,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;let x=performance.now(),M=(x-b)/1e3;b=x;let R=o,A=a;for(let N=0;N<w.length;N++){let U=w[N];U.enabled!==!1&&(U.render(y,A,R,M),U.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,u.defines={},at.getTransfer(p)===gt&&(u.defines.SRGB_TRANSFER="");let N=ov[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(v),y.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var If=new qt,Pf=new Ln(1,1),Lf=new mr(1),Df=new hr,Nf=new ea,Uf=new fr,cf=[],hf=[],uf=new Float32Array(16),df=new Float32Array(9),ff=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),Wt(t,n)}}function fv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;df.set(n),i.uniformMatrix3fv(this.addr,!1,df),Wt(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,n))return;uf.set(n),i.uniformMatrix4fv(this.addr,!1,uf),Wt(t,n)}}function mv(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function vv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(Pf):r=If,t.setTexture2D(e||r,s)}function wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nf,s)}function Ev(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Lf):r=Uf,t.setTextureCube(e||r,s)}function Tv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return dv;case 35675:return fv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return _v;case 35669:case 35673:return xv;case 5125:return vv;case 36294:return yv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Cv(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Pv(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Lv(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dv(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nv(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Fv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function zv(i,e){i.uniform1uiv(this.addr,e)}function kv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Vv(i,e){i.uniform4uiv(this.addr,e)}function Gv(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ul(Pf):o=If;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Wv(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nf,r[o])}function Xv(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ul(Lf):o=Uf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qv(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Df,r[o])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Hv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}},Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function pf(i,e){i.seq.push(e),i.map[e.id]=e}function $v(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),o=xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){pf(t,c===void 0?new bh(a,i,e):new Mh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Sh(a),pf(t,u)),t=u}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$v(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zv=37297,Kv=0;function Jv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gf=new Ke;function jv(i){at._getMatrix(gf,at.workingColorSpace,i);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Jv(i.getShaderSource(e),a)}else return r}function Qv(i,e){let t=jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[Oc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[kc]:"ACESFilmic",[Vc]:"AgX",[Gc]:"Neutral",[Hc]:"Custom"};function ty(i,e){let t=ey[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new C;function ny(){at.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function sy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ry(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function kr(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(oy,ay)}function ay(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(t)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(ly,cy)}function cy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var hy={[Tr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function uy(i){return hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Ai]:"ENVMAP_MODE_REFRACTION"};function fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[Ar]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function my(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":py[i.combine]||"ENVMAP_BLENDING_NONE"}function gy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fy(t),u=my(t),d=iy(t),f=sy(r),p=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(_=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?nt.tonemapping_pars_fragment:"",t.toneMapping!==jn?ty("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=wh(o),o=xf(o,t),o=vf(o,t),a=wh(a),a=xf(a,t),a=vf(a,t),o=yf(o),a=yf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,w=m+g+a,S=mf(s,s.VERTEX_SHADER,v),b=mf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(S)||"",I=s.getShaderInfoLog(b)||"",F=N.trim(),V=U.trim(),G=I.trim(),H=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,b);else{let D=_f(s,S,"vertex"),B=_f(s,b,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+D+`
`+B)}else F!==""?Ge("WebGLProgram: Program Info Log:",F):(V===""||G==="")&&(Y=!1);Y&&(A.diagnostics={runnable:H,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:G,prefix:g}})}s.deleteShader(S),s.deleteShader(b),x=new ks(s,p),M=ry(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Zv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Kv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=b,this}var _y=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}};function xy(i){return i===Ri||i===Nr||i===Ur}function vy(i,e,t,n,s,r){let o=new Rs,a=new Eh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,R,A,N,U){let I=A.fog,F=N.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||V,G),Y=d[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=B!==void 0?B.length:0,k=0;F.morphAttributes.position!==void 0&&(k=1),F.morphAttributes.normal!==void 0&&(k=2),F.morphAttributes.color!==void 0&&(k=3);let J,O,j,ee;if(Y){let Ee=ti[Y];J=Ee.vertexShader,O=Ee.fragmentShader}else{J=x.vertexShader,O=x.fragmentShader;let Ee=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,Ee,tt),j=Ee.id,ee=tt.id}let ne=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),oe=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,ue=!!x.map,Me=!!x.matcap,Ue=!!H,Pe=Ue&&H.isPMREMTexture===!0,ut=!!x.aoMap,We=!!x.lightMap,ft=!!x.bumpMap&&x.wireframe===!1,et=!!x.normalMap,lt=!!x.displacementMap,yt=!!x.emissiveMap,ae=!!x.metalnessMap,Ce=!!x.roughnessMap,se=x.anisotropy>0,L=x.clearcoat>0,Be=x.diffuseRoughness>0,Ie=x.dispersion>0,Ze=x.retroreflectivity>0,me=x.iridescence>0,At=x.sheen>0,Ve=x.transmission>0,Je=se&&!!x.anisotropyMap,P=L&&!!x.clearcoatMap,E=L&&!!x.clearcoatNormalMap,Z=L&&!!x.clearcoatRoughnessMap,de=Be&&!!x.diffuseRoughnessMap,he=me&&!!x.iridescenceMap,_e=me&&!!x.iridescenceThicknessMap,ve=At&&!!x.sheenColorMap,le=At&&!!x.sheenRoughnessMap,ce=!!x.specularMap,xe=!!x.specularColorMap,Le=!!x.specularIntensityMap,z=Ve&&!!x.transmissionMap,re=Ve&&!!x.thicknessMap,fe=!!x.gradientMap,ge=!!x.alphaMap,Se=x.alphaTest>0,we=!!x.alphaHash,qe=!!x.extensions,pe=jn;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(pe=i.toneMapping);let je=Pe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Oe={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:J,fragmentShader:O,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:oe,instancingColor:oe&&N.instanceColor!==null,instancingMorph:oe&&N.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Me,envMap:Ue,envMapMode:Ue&&H.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?je.length-1:null,envMapSize:Pe?je[0].width:null,aoMap:ut,lightMap:We,bumpMap:ft,normalMap:et,displacementMap:lt,emissiveMap:yt,normalMapObjectSpace:et&&x.normalMapType===Gd,normalMapTangentSpace:et&&x.normalMapType===Fr,packedNormalMap:et&&x.normalMapType===Fr&&xy(x.normalMap.format),metalnessMap:ae,roughnessMap:Ce,anisotropy:se,anisotropyMap:Je,clearcoat:L,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:Be,diffuseRoughnessMap:de,dispersion:Ie,retroreflection:Ze,iridescence:me,iridescenceMap:he,iridescenceThicknessMap:_e,sheen:At,sheenColorMap:ve,sheenRoughnessMap:le,specularMap:ce,specularColorMap:xe,specularIntensityMap:Le,transmission:Ve,transmissionMap:z,thicknessMap:re,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:we,combine:x.combine,mapUv:ue&&f(x.map.channel),aoMapUv:ut&&f(x.aoMap.channel),lightMapUv:We&&f(x.lightMap.channel),bumpMapUv:ft&&f(x.bumpMap.channel),normalMapUv:et&&f(x.normalMap.channel),displacementMapUv:lt&&f(x.displacementMap.channel),emissiveMapUv:yt&&f(x.emissiveMap.channel),metalnessMapUv:ae&&f(x.metalnessMap.channel),roughnessMapUv:Ce&&f(x.roughnessMap.channel),anisotropyMapUv:Je&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(x.sheenRoughnessMap.channel),specularMapUv:ce&&f(x.specularMap.channel),specularColorMapUv:xe&&f(x.specularColorMap.channel),specularIntensityMapUv:Le&&f(x.specularIntensityMap.channel),transmissionMapUv:z&&f(x.transmissionMap.channel),thicknessMapUv:re&&f(x.thicknessMap.channel),alphaMapUv:ge&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(et||se),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(ue||ge),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:k,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===gt,decodeVideoTextureEmissive:yt&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===gt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Yt,flipSided:x.side===Vt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:qe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=d[x.type],R;if(M){let A=ti[M];R=tf.clone(A.uniforms)}else R=x.uniforms;return R}function w(x,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new gy(i,M,x,s),c.push(R),h.set(M,R)),R}function S(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:y}}function yy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function by(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,_,g,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),e++,v}function l(d,f,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let w=a(d,f,p,_,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,_,g,m){let v=a(d,f,p,_,g,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||by),n.length>1&&n.sort(f||Mf),s.length>1&&s.sort(f||Mf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function My(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new ke};break;case"SpotLight":t={position:new C,direction:new C,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ey=0;function Ty(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ay(i){let e=new Sy,t=wy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new C,r=new $e,o=new $e;function a(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,v=0,w=0,S=0,b=0,y=0,x=0,M=0,R=0;c.sort(Ty);for(let N=0,U=c.length;N<U;N++){let I=c[N],F=I.color,V=I.intensity,G=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ri?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*V,u+=F.g*V,d+=F.b*V;else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=B,n.sunShadowMap[p]=H;let $=D.getViewportCount();for(let k=0;k<$;k++)n.sunShadowMatrix[_+k]=D.getMatrix(k),n.sunShadowCascade[_+k]=D._cascadeData[k];_+=$,p++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=I.shadow.matrix,b++}n.directional[g]=Y,g++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(F).multiplyScalar(V),Y.distance=G,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let D=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,D.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[v]=D.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=H,x++}v++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(F).multiplyScalar(V),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=Y,w++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let D=I.shadow,B=t.get(I);B.shadowIntensity=D.intensity,B.shadowBias=D.bias,B.shadowNormalBias=D.normalBias,B.shadowRadius=D.radius,B.shadowMapSize=D.mapSize,B.shadowCameraNear=D.camera.near,B.shadowCameraFar=D.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(V),Y.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[S]=Y,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=M,n.version=Ey++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let S=c[v];if(S.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function wf(i){let e=new Ay(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ry(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wf(i),e.set(s,[a])):r>=o.length?(a=new wf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Py=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Ly=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Ef=new $e,zr=new C,vh=new C;function Dy(i,e,t){let n=new bn,s=new He,r=new He,o=new _t,a=new oa,l=new aa,c={},h=t.maxTextureSize,u={[Jn]:Vt,[Vt]:Jn,[Yt]:Yt},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Cy,fragmentShader:Iy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new mt;p.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Mt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let m=this.type;this.render=function(y,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===yd&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=m!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=y.length;F<V;F++){let G=y[F],H=G.shadow;if(H===void 0){Ge("WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Y=H.getFrameExtents();s.multiply(Y),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,H.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=D,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Fs){if(G.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new kt(s.x,s.y,{format:Ri,type:Nn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=G.name+".shadowMap",H.map.depthTexture=new Ln(s.x,s.y,$t),H.map.depthTexture.name=G.name+".shadowMapDepth",H.map.depthTexture.format=Xn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt}else G.isPointLight?(H.map=new Hr(s.x),H.map.depthTexture=new mr(s.x,Dn)):(H.map=new kt(s.x,s.y),H.map.depthTexture=new Ln(s.x,s.y,Dn)),H.map.depthTexture.name=G.name+".shadowMap",H.map.depthTexture.format=Xn,this.type===Tr?(H.map.depthTexture.compareFunction=D?nh:th,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Tt,H.map.depthTexture.magFilter=Tt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let B=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();G.isPointLight!==!0&&H.updateMatrices(G,M);let $=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let k=0;k<B;k++){let J=H.getCamera(k);if(G.isPointLight){let O=H.camera,j=H.matrix,ee=G.distance||O.far;ee!==O.far&&(O.far=ee,O.updateProjectionMatrix()),zr.setFromMatrixPosition(G.matrixWorld),O.position.copy(zr),vh.copy(O.position),vh.add(Py[k]),O.up.copy(Ly[k]),O.lookAt(vh),O.updateMatrixWorld(),j.makeTranslation(-zr.x,-zr.y,-zr.z),Ef.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ef,O.coordinateSystem,O.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,k),i.clear();else{k===0&&(i.setRenderTarget(H.map),i.clear());let O=H.getViewport(k);o.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),U.viewport(o)}n=H.getFrustum(k),S(x,M,J,G,$,this.type)}H.isPointLightShadow!==!0&&this.type===Fs&&v(H,M),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,N)};function v(y,x){let M=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new kt(s.x,s.y,{format:Ri,type:Nn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,_,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,M,f,_,null)}function w(y,x,M,R){let A=null,N=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)A=N;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,I=x.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let V=F[I];V===void 0&&(V=A.clone(),F[I]=V,x.addEventListener("dispose",b)),A=V}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Fs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function S(y,x,M,R,A,N){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Fs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let F=e.update(y),V=y.material;if(Array.isArray(V)){let G=F.groups;for(let H=0,Y=G.length;H<Y;H++){let D=G[H],B=V[D.materialIndex];if(B&&B.visible){let $=w(y,B,R,N);y.onBeforeShadow(i,y,x,M,F,$,D),i.renderBufferDirect(M,null,F,$,y,D),y.onAfterShadow(i,y,x,M,F,$,D)}}}else if(V.visible){let G=w(y,V,R,N);y.onBeforeShadow(i,y,x,M,F,G,null),i.renderBufferDirect(M,null,F,G,y,null),y.onAfterShadow(i,y,x,M,F,G,null)}}let I=y.children;for(let F=0,V=I.length;F<V;F++)S(I[F],x,M,R,A,N)}function b(y){y.target.removeEventListener("dispose",b);for(let M in c){let R=c[M],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Ny(i,e){function t(){let z=!1,re=new _t,fe=null,ge=new _t(0,0,0,0);return{setMask:function(Se){fe!==Se&&!z&&(i.colorMask(Se,Se,Se,Se),fe=Se)},setLocked:function(Se){z=Se},setClear:function(Se,we,qe,pe,je){je===!0&&(Se*=pe,we*=pe,qe*=pe),re.set(Se,we,qe,pe),ge.equals(re)===!1&&(i.clearColor(Se,we,qe,pe),ge.copy(re))},reset:function(){z=!1,fe=null,ge.set(-1,0,0,0)}}}function n(){let z=!1,re=!1,fe=null,ge=null,Se=null;return{setReversed:function(we){if(re!==we){let qe=e.get("EXT_clip_control");we?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),re=we;let pe=Se;Se=null,this.setClear(pe)}},getReversed:function(){return re},setTest:function(we){we?ie(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(we){fe!==we&&!z&&(i.depthMask(we),fe=we)},setFunc:function(we){if(re&&(we=Qd[we]),ge!==we){switch(we){case Go:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=we}},setLocked:function(we){z=we},setClear:function(we){Se!==we&&(Se=we,re&&(we=1-we),i.clearDepth(we))},reset:function(){z=!1,fe=null,ge=null,Se=null,re=!1}}}function s(){let z=!1,re=null,fe=null,ge=null,Se=null,we=null,qe=null,pe=null,je=null;return{setTest:function(Oe){z||(Oe?ie(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Oe){re!==Oe&&!z&&(i.stencilMask(Oe),re=Oe)},setFunc:function(Oe,Ee,tt){(fe!==Oe||ge!==Ee||Se!==tt)&&(i.stencilFunc(Oe,Ee,tt),fe=Oe,ge=Ee,Se=tt)},setOp:function(Oe,Ee,tt){(we!==Oe||qe!==Ee||pe!==tt)&&(i.stencilOp(Oe,Ee,tt),we=Oe,qe=Ee,pe=tt)},setLocked:function(Oe){z=Oe},setClear:function(Oe){je!==Oe&&(i.clearStencil(Oe),je=Oe)},reset:function(){z=!1,re=null,fe=null,ge=null,Se=null,we=null,qe=null,pe=null,je=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,b=null,y=null,x=null,M=new ke(0,0,0),R=0,A=!1,N=null,U=null,I=null,F=null,V=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Y=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(D)[1]),H=Y>=1):D.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),H=Y>=2);let B=null,$={},k=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),O=new _t().fromArray(k),j=new _t().fromArray(J);function ee(z,re,fe,ge){let Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(z,we),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<fe;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(re+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}let ne={};ne[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc(bs),et(!1),lt(Pc),ie(i.CULL_FACE),We(ui);function ie(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function oe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ae(z,re){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===re&&d[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),d[i.DRAW_FRAMEBUFFER]=re,d[i.READ_FRAMEBUFFER]=re,!0):d[z]===re?!1:(i.bindFramebuffer(z,re),d[z]=re,!0)}function ue(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function Me(z,re){let fe=p,ge=!1;if(z){fe=f.get(re),fe===void 0&&(fe=[],f.set(re,fe));let Se=z.textures;if(fe.length!==Se.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let we=0,qe=Se.length;we<qe;we++)fe[we]=i.COLOR_ATTACHMENT0+we;fe.length=Se.length,ge=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(fe)}function Ue(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let Pe={[Zi]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};Pe[wd]=i.MIN,Pe[Ed]=i.MAX;let ut={[Td]:i.ZERO,[Ad]:i.ONE,[Rd]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Nd]:i.SRC_ALPHA_SATURATE,[Ld]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Ud]:i.CONSTANT_COLOR,[Fd]:i.ONE_MINUS_CONSTANT_COLOR,[Od]:i.CONSTANT_ALPHA,[Bd]:i.ONE_MINUS_CONSTANT_ALPHA};function We(z,re,fe,ge,Se,we,qe,pe,je,Oe){if(z===ui){g===!0&&(oe(i.BLEND),g=!1);return}if(g===!1&&(ie(i.BLEND),g=!0),z!==bd){if(z!==m||Oe!==A){if((v!==Zi||b!==Zi)&&(i.blendEquation(i.FUNC_ADD),v=Zi,b=Zi),Oe)switch(z){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",z);break}else switch(z){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",z);break}w=null,S=null,y=null,x=null,M.set(0,0,0),R=0,m=z,A=Oe}return}Se=Se||re,we=we||fe,qe=qe||ge,(re!==v||Se!==b)&&(i.blendEquationSeparate(Pe[re],Pe[Se]),v=re,b=Se),(fe!==w||ge!==S||we!==y||qe!==x)&&(i.blendFuncSeparate(ut[fe],ut[ge],ut[we],ut[qe]),w=fe,S=ge,y=we,x=qe),(pe.equals(M)===!1||je!==R)&&(i.blendColor(pe.r,pe.g,pe.b,je),M.copy(pe),R=je),m=z,A=!1}function ft(z,re){z.side===Yt?oe(i.CULL_FACE):ie(i.CULL_FACE);let fe=z.side===Vt;re&&(fe=!fe),et(fe),z.blending===Os&&z.transparent===!1?We(ui):We(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ge=z.stencilWrite;a.setTest(ge),ge&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(z){N!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),N=z)}function lt(z){z!==xd?(ie(i.CULL_FACE),z!==U&&(z===Pc?i.cullFace(i.BACK):z===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),U=z}function yt(z){z!==I&&(H&&i.lineWidth(z),I=z)}function ae(z,re,fe){z?(ie(i.POLYGON_OFFSET_FILL),(F!==re||V!==fe)&&(F=re,V=fe,o.getReversed()&&(re=-re,fe=-fe),i.polygonOffset(re,fe))):oe(i.POLYGON_OFFSET_FILL)}function Ce(z){z?ie(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function se(z){z===void 0&&(z=i.TEXTURE0+G-1),B!==z&&(i.activeTexture(z),B=z)}function L(z,re,fe){fe===void 0&&(B===null?fe=i.TEXTURE0+G-1:fe=B);let ge=$[fe];ge===void 0&&(ge={type:void 0,texture:void 0},$[fe]=ge),(ge.type!==z||ge.texture!==re)&&(B!==fe&&(i.activeTexture(fe),B=fe),i.bindTexture(z,re||ne[z]),ge.type=z,ge.texture=re)}function Be(){let z=$[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(z){Xe("WebGLState:",z)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(z){Xe("WebGLState:",z)}}function me(){try{i.texSubImage2D(...arguments)}catch(z){Xe("WebGLState:",z)}}function At(){try{i.texSubImage3D(...arguments)}catch(z){Xe("WebGLState:",z)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Xe("WebGLState:",z)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Xe("WebGLState:",z)}}function P(){try{i.texStorage2D(...arguments)}catch(z){Xe("WebGLState:",z)}}function E(){try{i.texStorage3D(...arguments)}catch(z){Xe("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){Xe("WebGLState:",z)}}function de(){try{i.texImage3D(...arguments)}catch(z){Xe("WebGLState:",z)}}function he(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function _e(z,re){u[z]!==re&&(i.pixelStorei(z,re),u[z]=re)}function ve(z){O.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),O.copy(z))}function le(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function ce(z,re){let fe=c.get(re);fe===void 0&&(fe=new WeakMap,c.set(re,fe));let ge=fe.get(z);ge===void 0&&(ge=i.getUniformBlockIndex(re,z.name),i.uniformBlockBinding(re,ge,ge),fe.set(z,ge))}function xe(z,re,fe){let Se=c.get(re).get(z);l[Se]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,fe),l[Se]=fe)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,$={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,b=null,y=null,x=null,M=new ke(0,0,0),R=0,A=!1,N=null,U=null,I=null,F=null,V=null,O.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:oe,bindFramebuffer:Ae,getBoundFramebuffer:ue,drawBuffers:Me,useProgram:Ue,setBlending:We,setMaterial:ft,setFlipSided:et,setCullFace:lt,setLineWidth:yt,setPolygonOffset:ae,setScissorTest:Ce,activeTexture:se,bindTexture:L,unbindTexture:Be,compressedTexImage2D:Ie,compressedTexImage3D:Ze,texImage2D:Z,texImage3D:de,pixelStorei:_e,getParameter:he,updateUBOMapping:ce,uniformBlockBinding:xe,texStorage2D:P,texStorage3D:E,texSubImage2D:me,texSubImage3D:At,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Je,scissor:ve,viewport:le,reset:Le}}function Uy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return g?new OffscreenCanvas(P,E):ws("canvas")}function v(P,E,Z){let de=1,he=Je(P);if((he.width>Z||he.height>Z)&&(de=Z/Math.max(he.width,he.height)),de<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(de*he.width),ve=Math.floor(de*he.height);d===void 0&&(d=m(_e,ve));let le=E?m(_e,ve):d;return le.width=_e,le.height=ve,le.getContext("2d").drawImage(P,0,0,_e,ve),Ge("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+_e+"x"+ve+")."),le}else return"data"in P&&Ge("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function w(P){return P.type===$t&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function S(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,Z,de,he,_e=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ve;de&&(ve=e.get("EXT_texture_norm16"),ve||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=E;if(E===i.RED&&(Z===i.FLOAT&&(le=i.R32F),Z===i.HALF_FLOAT&&(le=i.R16F),Z===i.UNSIGNED_BYTE&&(le=i.R8),Z===i.UNSIGNED_SHORT&&ve&&(le=ve.R16_EXT),Z===i.SHORT&&ve&&(le=ve.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.R8UI),Z===i.UNSIGNED_SHORT&&(le=i.R16UI),Z===i.UNSIGNED_INT&&(le=i.R32UI),Z===i.BYTE&&(le=i.R8I),Z===i.SHORT&&(le=i.R16I),Z===i.INT&&(le=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(le=i.RG32F),Z===i.HALF_FLOAT&&(le=i.RG16F),Z===i.UNSIGNED_BYTE&&(le=i.RG8),Z===i.UNSIGNED_SHORT&&ve&&(le=ve.RG16_EXT),Z===i.SHORT&&ve&&(le=ve.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RG8UI),Z===i.UNSIGNED_SHORT&&(le=i.RG16UI),Z===i.UNSIGNED_INT&&(le=i.RG32UI),Z===i.BYTE&&(le=i.RG8I),Z===i.SHORT&&(le=i.RG16I),Z===i.INT&&(le=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Z===i.UNSIGNED_INT&&(le=i.RGB32UI),Z===i.BYTE&&(le=i.RGB8I),Z===i.SHORT&&(le=i.RGB16I),Z===i.INT&&(le=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Z===i.UNSIGNED_INT&&(le=i.RGBA32UI),Z===i.BYTE&&(le=i.RGBA8I),Z===i.SHORT&&(le=i.RGBA16I),Z===i.INT&&(le=i.RGBA32I)),E===i.RGB&&(Z===i.UNSIGNED_SHORT&&ve&&(le=ve.RGB16_EXT),Z===i.SHORT&&ve&&(le=ve.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),E===i.RGBA){let ce=_e?lr:at.getTransfer(he);Z===i.FLOAT&&(le=i.RGBA32F),Z===i.HALF_FLOAT&&(le=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(le=ce===gt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ve&&(le=ve.RGBA16_EXT),Z===i.SHORT&&ve&&(le=ve.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(P,E){let Z;return P?E===null||E===Dn||E===Ji?Z=i.DEPTH24_STENCIL8:E===$t?Z=i.DEPTH32F_STENCIL8:E===Bs&&(Z=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Dn||E===Ji?Z=i.DEPTH_COMPONENT24:E===$t?Z=i.DEPTH_COMPONENT32F:E===Bs&&(Z=i.DEPTH_COMPONENT16),Z}function M(P,E){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tt&&P.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),_.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function N(P){I(P.target)}function U(P){F(P.target)}function I(P){P.removeEventListener("dispose",N),A(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function F(P){P.removeEventListener("dispose",U),A(P),Y(P)}function V(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?F(E):I(E))}p.clear(),u.clear()}function G(P){let E=n.get(P);if(E.__webglInit===void 0)return;let Z=P.source,de=f.get(Z);if(de){let he=de[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&H(P),Object.keys(de).length===0&&f.delete(Z)}n.remove(P)}function H(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let Z=P.source,de=f.get(Z);delete de[E.__cacheKey],o.memory.textures--}function Y(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&I(Z),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(E.__webglFramebuffer[he]))for(let _e=0;_e<E.__webglFramebuffer[he].length;_e++)i.deleteFramebuffer(E.__webglFramebuffer[he][_e]);else i.deleteFramebuffer(E.__webglFramebuffer[he]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[he])}else{if(Array.isArray(E.__webglFramebuffer))for(let he=0;he<E.__webglFramebuffer.length;he++)i.deleteFramebuffer(E.__webglFramebuffer[he]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let he=0;he<E.__webglColorRenderbuffer.length;he++)E.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[he]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=P.textures;for(let he=0,_e=de.length;he<_e;he++){let ve=n.get(de[he]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(de[he])}n.remove(P)}let D=0;function B(){D=0}function $(){return D}function k(P){D=P}function J(){let P=D;return P>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,P}function O(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function j(P,E){let Z=n.get(P);if(P.isVideoTexture&&At(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let de=P.image;if(de===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{We(Z,P,E);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function ee(P,E){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){We(Z,P,E);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function ne(P,E){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){We(Z,P,E);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function ie(P,E){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ft(Z,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let oe={[Ms]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Ae={[Tt]:i.NEAREST,[ba]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Hd]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},ue={[Xd]:i.NEVER,[ih]:i.ALWAYS,[qd]:i.LESS,[th]:i.LEQUAL,[Yd]:i.EQUAL,[nh]:i.GEQUAL,[$d]:i.GREATER,[Zd]:i.NOTEQUAL};function Me(P,E){let Z=E.magFilter,de=E.minFilter;if(E.type===$t&&E.format!==Xn&&E.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((Z!==Tt||de!==Tt&&de!==ba)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Tt,de=de!==Tt&&de!==rn&&E.mipmaps.length>0?ba:Tt),i.texParameteri(P,i.TEXTURE_WRAP_S,oe[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,oe[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,oe[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ae[Z]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ae[de]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tt||E.minFilter!==Xc&&E.minFilter!==Ki||E.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ue(P,E){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",N),R(E));let de=E.source,he=f.get(de);he===void 0&&(he={},f.set(de,he));let _e=O(E);if(_e!==P.__cacheKey){he[_e]===void 0&&(he[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),he[_e].usedTimes++;let ve=he[P.__cacheKey];ve!==void 0&&(he[P.__cacheKey].usedTimes--,ve.usedTimes===0&&H(E)),P.__cacheKey=_e,P.__webglTexture=he[_e].texture}return Z}function Pe(P,E,Z){return Math.floor(Math.floor(P/Z)/E)}function ut(P,E,Z,de){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Z,de,E.data);else{_e.sort((Le,z)=>Le.start-z.start);let ve=0;for(let Le=1;Le<_e.length;Le++){let z=_e[ve],re=_e[Le],fe=z.start+z.count,ge=Pe(re.start,E.width,4),Se=Pe(z.start,E.width,4);re.start<=fe+1&&ge===Se&&Pe(re.start+re.count-1,E.width,4)===ge?z.count=Math.max(z.count,re.start+re.count-z.start):(++ve,_e[ve]=re)}_e.length=ve+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Le=0,z=_e.length;Le<z;Le++){let re=_e[Le],fe=Math.floor(re.start/4),ge=Math.ceil(re.count/4),Se=fe%E.width,we=Math.floor(fe/E.width),qe=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we),t.texSubImage2D(i.TEXTURE_2D,0,Se,we,qe,pe,Z,de,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function We(P,E,Z){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);let he=Ue(P,E),_e=E.source;t.bindTexture(de,P.__webglTexture,i.TEXTURE0+Z);let ve=n.get(_e);if(_e.version!==ve.__version||he===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let pe=at.getPrimaries(at.workingColorSpace),je=E.colorSpace===fi?null:at.getPrimaries(E.colorSpace),Oe=E.colorSpace===fi||pe===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ce=v(E.image,!1,s.maxTextureSize);ce=Ve(E,ce);let xe=r.convert(E.format,E.colorSpace),Le=r.convert(E.type),z=y(E.internalFormat,xe,Le,E.normalized,E.colorSpace,E.isVideoTexture);Me(de,E);let re,fe=E.mipmaps,ge=E.isVideoTexture!==!0,Se=ve.__version===void 0||he===!0,we=_e.dataReady,qe=M(E,ce);if(E.isDepthTexture)z=x(E.format===Qn,E.type),Se&&(ge?t.texStorage2D(i.TEXTURE_2D,1,z,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,z,ce.width,ce.height,0,xe,Le,null));else if(E.isDataTexture)if(fe.length>0){ge&&Se&&t.texStorage2D(i.TEXTURE_2D,qe,z,fe[0].width,fe[0].height);for(let pe=0,je=fe.length;pe<je;pe++)re=fe[pe],ge?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,xe,Le,re.data):t.texImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,xe,Le,re.data);E.generateMipmaps=!1}else ge?(Se&&t.texStorage2D(i.TEXTURE_2D,qe,z,ce.width,ce.height),we&&ut(E,ce,xe,Le)):t.texImage2D(i.TEXTURE_2D,0,z,ce.width,ce.height,0,xe,Le,ce.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,z,fe[0].width,fe[0].height,ce.depth);for(let pe=0,je=fe.length;pe<je;pe++)if(re=fe[pe],E.format!==ln)if(xe!==null)if(ge){if(we)if(E.layerUpdates.size>0){let Oe=dh(re.width,re.height,E.format,E.type);for(let Ee of E.layerUpdates){let tt=re.data.subarray(Ee*Oe/re.data.BYTES_PER_ELEMENT,(Ee+1)*Oe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ee,re.width,re.height,1,xe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ce.depth,xe,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,z,re.width,re.height,ce.depth,0,re.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,ce.depth,xe,Le,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,z,re.width,re.height,ce.depth,0,xe,Le,re.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&Se&&t.texStorage2D(i.TEXTURE_2D,qe,z,fe[0].width,fe[0].height);for(let pe=0,je=fe.length;pe<je;pe++)re=fe[pe],E.format!==ln?xe!==null?ge?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,xe,re.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,re.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,xe,Le,re.data):t.texImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,xe,Le,re.data)}else if(E.isDataArrayTexture)if(ge){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,z,ce.width,ce.height,ce.depth),we)if(E.layerUpdates.size>0){let pe=dh(ce.width,ce.height,E.format,E.type);for(let je of E.layerUpdates){let Oe=ce.data.subarray(je*pe/ce.data.BYTES_PER_ELEMENT,(je+1)*pe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,ce.width,ce.height,1,xe,Le,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,xe,Le,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ce.width,ce.height,ce.depth,0,xe,Le,ce.data);else if(E.isData3DTexture)ge?(Se&&t.texStorage3D(i.TEXTURE_3D,qe,z,ce.width,ce.height,ce.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,xe,Le,ce.data)):t.texImage3D(i.TEXTURE_3D,0,z,ce.width,ce.height,ce.depth,0,xe,Le,ce.data);else if(E.isFramebufferTexture){if(Se)if(ge)t.texStorage2D(i.TEXTURE_2D,qe,z,ce.width,ce.height);else{let pe=ce.width,je=ce.height;for(let Oe=0;Oe<qe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,z,pe,je,0,xe,Le,null),pe>>=1,je>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==pe){pe.appendChild(ce),u.add(E),pe.onpaint=tt=>{let Nt=tt.changedElements;for(let wn of u)Nt.includes(wn.image)&&(wn.needsUpdate=!0)},pe.requestPaint();return}let je;try{je=pe.getElementImageDefaultSize(ce)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;pe.requestPaint();return}let Oe=Math.ceil(je.width),Ee=Math.ceil(je.height);if(Oe===0||Ee===0)return;(Se||P.__width!==Oe||P.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Oe,P.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ce,{width:Oe,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ge&&Se){let pe=Je(fe[0]);t.texStorage2D(i.TEXTURE_2D,qe,z,pe.width,pe.height)}for(let pe=0,je=fe.length;pe<je;pe++)re=fe[pe],ge?we&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,xe,Le,re):t.texImage2D(i.TEXTURE_2D,pe,z,xe,Le,re);E.generateMipmaps=!1}else if(ge){if(Se){let pe=Je(ce);t.texStorage2D(i.TEXTURE_2D,qe,z,pe.width,pe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,Le,ce)}else t.texImage2D(i.TEXTURE_2D,0,z,xe,Le,ce);w(E)&&E.mipmapsAutoUpdate===!0&&S(de),ve.__version=_e.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ft(P,E,Z){if(E.image.length!==6)return;let de=Ue(P,E),he=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let _e=n.get(he);if(he.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let ve=at.getPrimaries(at.workingColorSpace),le=E.colorSpace===fi?null:at.getPrimaries(E.colorSpace),ce=E.colorSpace===fi||ve===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let xe=E.isCompressedTexture||E.image[0].isCompressedTexture,Le=E.image[0]&&E.image[0].isDataTexture,z=[];for(let Ee=0;Ee<6;Ee++)!xe&&!Le?z[Ee]=v(E.image[Ee],!0,s.maxCubemapSize):z[Ee]=Le?E.image[Ee].image:E.image[Ee],z[Ee]=Ve(E,z[Ee]);let re=z[0],fe=r.convert(E.format,E.colorSpace),ge=r.convert(E.type),Se=y(E.internalFormat,fe,ge,E.normalized,E.colorSpace),we=E.isVideoTexture!==!0,qe=_e.__version===void 0||de===!0,pe=he.dataReady,je=M(E,re);Me(i.TEXTURE_CUBE_MAP,E);let Oe;if(E.isDepthTexture){if(Se=x(E.format===Qn,E.type),qe)if(we)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,re.width,re.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,re.width,re.height,0,fe,ge,null)}else if(xe){we&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,re.width,re.height);for(let Ee=0;Ee<6;Ee++){Oe=z[Ee].mipmaps;for(let tt=0;tt<Oe.length;tt++){let Nt=Oe[tt];E.format!==ln?fe!==null?we?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt,0,0,Nt.width,Nt.height,fe,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt,Se,Nt.width,Nt.height,0,Nt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt,0,0,Nt.width,Nt.height,fe,ge,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt,Se,Nt.width,Nt.height,0,fe,ge,Nt.data)}}}else{if(Oe=E.mipmaps,we&&qe){Oe.length>0&&je++;let Ee=Je(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Le){we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,z[Ee].width,z[Ee].height,fe,ge,z[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,z[Ee].width,z[Ee].height,0,fe,ge,z[Ee].data);for(let tt=0;tt<Oe.length;tt++){let wn=Oe[tt].image[Ee].image;we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt+1,0,0,wn.width,wn.height,fe,ge,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt+1,Se,wn.width,wn.height,0,fe,ge,wn.data)}}else{we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,fe,ge,z[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,fe,ge,z[Ee]);for(let tt=0;tt<Oe.length;tt++){let Nt=Oe[tt];we?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt+1,0,0,fe,ge,Nt.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,tt+1,Se,fe,ge,Nt.image[Ee])}}}w(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),_e.__version=he.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function et(P,E,Z,de,he,_e){let ve=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),ce=y(Z.internalFormat,ve,le,Z.normalized,Z.colorSpace),xe=n.get(E),Le=n.get(Z);if(Le.__renderTarget=E,!xe.__hasExternalTextures){let z=Math.max(1,E.width>>_e),re=Math.max(1,E.height>>_e);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,_e,ce,z,re,E.depth,0,ve,le,null):t.texImage2D(he,_e,ce,z,re,0,ve,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,he,Le.__webglTexture,0,Ze(E)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,he,Le.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let de=E.depthTexture,he=de&&de.isDepthTexture?de.type:null,_e=x(E.stencilBuffer,he),ve=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(E),_e,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(E),_e,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_e,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,P)}else{let de=E.textures;for(let he=0;he<de.length;he++){let _e=de[he],ve=r.convert(_e.format,_e.colorSpace),le=r.convert(_e.type),ce=y(_e.internalFormat,ve,le,_e.normalized,_e.colorSpace);me(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(E),ce,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(E),ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(P,E,Z){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(E.depthTexture);he.__renderTarget=E;let _e=de?E.depthTexture.image[0]:E.depthTexture.image;(!he.__webglTexture||_e.width!==E.width||_e.height!==E.height)&&(_e.width=E.width,_e.height=E.height,E.depthTexture.needsUpdate=!0),de?ie(E.depthTexture,0):j(E.depthTexture,0);let ve=he.__webglTexture,le=Ze(E),ce=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,xe=E.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xn)me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ce,ve,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ce,ve,0);else if(E.depthTexture.format===Qn)me(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ce,ve,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,xe,ce,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(P){let E=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let de=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",he)};de.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=de}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)yt(E.__webglFramebuffer[de],P,de);else P.texture.mipmaps.length>0?yt(E.__webglFramebuffer[0],P,0):yt(E.__webglFramebuffer,P,0);else if(Z){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),lt(E.__webglDepthbuffer[de],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),lt(E.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(P,E,Z){let de=n.get(P);E!==void 0&&et(de.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ae(P)}function se(P){let E=P.texture,Z=n.get(P),de=n.get(E);P.addEventListener("dispose",U),R(P);let he=P.textures,_e=P.isWebGLCubeRenderTarget===!0,ve=he.length>1;if(ve||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,o.memory.textures++),_e){Z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(E.mipmaps.length>0){Z.__webglFramebuffer[le]=[];for(let ce=0;ce<E.mipmaps.length;ce++)Z.__webglFramebuffer[le][ce]=i.createFramebuffer()}else Z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let le=0;le<E.mipmaps.length;le++)Z.__webglFramebuffer[le]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ve)for(let le=0,ce=he.length;le<ce;le++){let xe=n.get(he[le]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&me(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let le=0;le<he.length;le++){let ce=he[le];Z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[le]);let xe=r.convert(ce.format,ce.colorSpace),Le=r.convert(ce.type),z=y(ce.internalFormat,xe,Le,ce.normalized,ce.colorSpace,P.isXRRenderTarget===!0),re=Ze(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,z,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,Z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Me(i.TEXTURE_CUBE_MAP,E);for(let le=0;le<6;le++)if(E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)et(Z.__webglFramebuffer[le][ce],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else et(Z.__webglFramebuffer[le],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);w(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let le=0,ce=he.length;le<ce;le++){let xe=he[le],Le=n.get(xe),z=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Le.__webglTexture),Me(z,xe),et(Z.__webglFramebuffer,P,xe,i.COLOR_ATTACHMENT0+le,z,0),w(xe)&&S(z)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,de.__webglTexture),Me(le,E),E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)et(Z.__webglFramebuffer[ce],P,E,i.COLOR_ATTACHMENT0,le,ce);else et(Z.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,le,0);w(E)?S(le):E.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ae(P)}function L(P){let E=P.textures;for(let Z=0,de=E.length;Z<de;Z++){let he=E[Z];if(w(he)&&he.mipmapsAutoUpdate===!0){let _e=b(P),ve=n.get(he).__webglTexture;t.bindTexture(_e,ve),S(_e),t.unbindTexture()}}}let Be=[];function Ie(P){if(P.samples>0){if(me(P)===!1){let E=P.textures,Z=P.width,de=P.height,he=i.COLOR_BUFFER_BIT,_e=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(P),le=E.length>1;if(le)for(let xe=0;xe<E.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let xe=0;xe<E.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Le=n.get(E[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,he,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Be.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let xe=0;xe<E.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ve.__webglColorRenderbuffer[xe]);let Le=n.get(E[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ze(P){return Math.min(s.maxSamples,P.samples)}function me(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function At(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ve(P,E){let Z=P.colorSpace,de=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ar&&Z!==fi&&(at.getTransfer(Z)===gt?(de!==ln||he!==cn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",Z)),E}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=B,this.getTextureUnits=$,this.setTextureUnits=k,this.setTexture2D=j,this.setTexture2DArray=ee,this.setTexture3D=ne,this.setTextureCube=ie,this.rebindTextures=Ce,this.setupRenderTarget=se,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=et,this.useMultisampledRTT=me,this.dispose=V}function Fy(i,e){function t(n,s=fi){let r,o=at.getTransfer(s);if(n===cn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Yc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===$t)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===ln)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===zs)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===Ri)return i.RG;if(n===Ta)return i.RG_INTEGER;if(n===Aa)return i.RGBA_INTEGER;if(n===Ir||n===Pr||n===Lr||n===Dr)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ra||n===Ca||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Fa||n===Nr||n===Oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===La||n===Da)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Na)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ua)return r.COMPRESSED_R11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Nr)return r.COMPRESSED_RG11_EAC;if(n===Oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ba||n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ka||n===Ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ba)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===za)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ka)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ya)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ka)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===Ur||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ur)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends qn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new Ah,m={},v=t.getContextAttributes(),w=null,S=null,b=[],y=[],x=new He,M=null,R=null,A=new zt;A.viewport=new _t;let N=new zt;N.viewport=new _t;let U=[A,N],I=new va,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let j=b[O];return j===void 0&&(j=new Cs,b[O]=j),j.getTargetRaySpace()},this.getControllerGrip=function(O){let j=b[O];return j===void 0&&(j=new Cs,b[O]=j),j.getGripSpace()},this.getHand=function(O){let j=b[O];return j===void 0&&(j=new Cs,b[O]=j),j.getHandSpace()};function G(O){let j=y.indexOf(O.inputSource);if(j===-1)return;let ee=b[j];ee!==void 0&&(ee.update(O.inputSource,O.frame,c||o),ee.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Y);for(let O=0;O<b.length;O++){let j=y[O];j!==null&&(y[O]=null,b[O].disconnect(j))}F=null,V=null,g.reset();for(let O in m)delete m[O];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,S=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){let O=R.camera;O.fov=R.fov,O.zoom=R.zoom,O.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ne=null,ie=null;v.depth&&(ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=v.stencil?Qn:Xn,ne=v.stencil?Ji:Dn);let oe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new kt(d.textureWidth,d.textureHeight,{format:ln,type:cn,depthTexture:new Ln(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new kt(f.framebufferWidth,f.framebufferHeight,{format:ln,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(O){for(let j=0;j<O.removed.length;j++){let ee=O.removed[j],ne=y.indexOf(ee);ne>=0&&(y[ne]=null,b[ne].disconnect(ee))}for(let j=0;j<O.added.length;j++){let ee=O.added[j],ne=y.indexOf(ee);if(ne===-1){for(let oe=0;oe<b.length;oe++)if(oe>=y.length){y.push(ee),ne=oe;break}else if(y[oe]===null){y[oe]=ee,ne=oe;break}if(ne===-1)break}let ie=b[ne];ie&&ie.connect(ee)}}function D(O,j){j===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(j.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let j=O.near,ee=O.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),I.near=N.near=A.near=j,I.far=N.far=A.far=ee,(F!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,V=I.far),I.layers.mask=O.layers.mask|6,A.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let ne=O.parent,ie=I.cameras;D(I,ne);for(let oe=0;oe<ie.length;oe++)D(ie[oe],ne);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&O.isPerspectiveCamera&&(R={camera:O,fov:O.fov,zoom:O.zoom}),B(O,I,ne)};function B(O,j,ee){ee===null?O.matrix.copy(j.matrixWorld):(O.matrix.copy(ee.matrixWorld),O.matrix.invert(),O.matrix.multiply(j.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(j.projectionMatrix),O.projectionMatrixInverse.copy(j.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Ts*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(O){return m[O]};let $=null;function k(O,j){if(h=j.getViewerPose(c||o),p=j,h!==null){let ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ne=!1;ee.length!==I.cameras.length&&(I.cameras.length=0,ne=!0);for(let ue=0;ue<ee.length;ue++){let Me=ee[ue],Ue=null;if(f!==null)Ue=f.getViewport(Me);else{let ut=u.getViewSubImage(d,Me);Ue=ut.viewport,ue===0&&(e.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(S))}let Pe=U[ue];Pe===void 0&&(Pe=new zt,Pe.layers.enable(ue),Pe.viewport=new _t,U[ue]=Pe),Pe.matrix.fromArray(Me.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Me.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ue===0&&(I.matrix.copy(Pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ne===!0&&I.cameras.push(Pe)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ue=u.getDepthInformation(ee[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,s.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<ee.length;ue++){let Me=ee[ue].camera;if(Me){let Ue=m[Me];Ue||(Ue=new gr,m[Me]=Ue);let Pe=u.getCameraImage(Me);Ue.sourceTexture=Pe}}}}for(let ee=0;ee<b.length;ee++){let ne=y[ee],ie=b[ee];ne!==null&&ie!==void 0&&ie.update(ne,j,c||o)}$&&$(O,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}let J=new Tf;J.setAnimationLoop(k),this.setAnimationLoop=function(O){$=O},this.dispose=function(){}}},zy=new $e,Ff=new Ke;Ff.set(-1,0,0,0,1,0,0,0,1);function ky(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ch(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),w=v.envMap,S=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ff),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hy(i,e,t,n){let s={},r={};function o(v,w){let S=w.program;n.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(p(v),S=l(v),s[v.id]=S,v.addEventListener("dispose",g));let b=w.program;n.updateUBOMapping(v,b);let y=e.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let w=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,x=S.length;y<x;y++){let M=S[y];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],y,R,b);else h(M,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,S,b){if(d(v,w,S,b)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let A=x[R],N=_(A,!0);u(A,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,b){let y=v.value,x=w+"_"+S;if(Array.isArray(y)){b[x]===void 0&&(b[x]=[]);let M=b[x],R=!1;for(let A=0;A<y.length;A++)f(y[A],M,A)===!0&&(R=!0);return R}return f(y,b,x)}function f(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let b=w[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,b=16;for(let x=0,M=w.length;x<M;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,N=R.length;A<N;A++){let U=R[A],I=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(w[x])||Array.isArray(U.value),V=S;for(let H=0,Y=I.length;H<Y;H++){let D=I[H],B=_(D,F),$=S%b,k=$%B.boundary,J=$+k;S+=k,J!==0&&b-J<B.storage&&(S+=b-J),H===0&&(V=S),S+=B.storage}let G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((S-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let y=S%b;return y>0&&(S+=b-y),v.__size=S,v.__cache={},this}function _(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Gy(){return ei===null&&(ei=new yn(Vy,16,16,Ri,Nn),ei.name="DFG_LUT",ei.minFilter=rn,ei.magFilter=rn,ei.wrapS=Gn,ei.wrapT=Gn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Ii=class{constructor(e={}){let{canvas:t=Kd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=cn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,g=new Set([Aa,Ta,Ea]),m=new Set([cn,Dn,Bs,Ji,Sa,wa]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,x=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,U=null,I=null,F=null,V=null;this._outputColorSpace=xt;let G=0,H=0,Y=null,D=-1,B=null,$=new _t,k=new _t,J=null,O=new ke(0),j=0,ee=t.width,ne=t.height,ie=1,oe=null,Ae=null,ue=new _t(0,0,ee,ne),Me=new _t(0,0,ee,ne),Ue=!1,Pe=new bn,ut=new na,We=!1,ft=!1,et=new $e,lt=new C,yt=new _t,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function se(){return Y===null?ie:1}let L=n;function Be(T,W){return t.getContext(T,W)}let Ie,Ze,me,At,Ve,Je,P,E,Z,de,he,_e,ve,le,ce,xe,Le,z,re,fe,ge,Se,we;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),L===null){let W="webgl2";if(L=Be(W,T),L===null)throw Be(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(T){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Xe("WebGLRenderer: "+T.message),T}function qe(){Ie=new ev(L),Ie.init(),ge=new Fy(L,Ie),Ze=new Gx(L,Ie,e,ge),me=new Ny(L,Ie),Ze.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),I=L.createFramebuffer(),F=L.createFramebuffer(),V=L.createFramebuffer(),At=new iv(L),Ve=new yy,Je=new Uy(L,Ie,me,Ve,Ze,ge,At),P=new Qx(A),E=new n_(L),Se=new Hx(L,E),Z=new tv(L,E,At,Se),de=new rv(L,Z,E,Se,At),z=new sv(L,Ze,Je),ce=new Wx(Ve),he=new vy(A,P,Ie,Ze,Se,ce),_e=new ky(A,Ve),ve=new My,le=new Ry(Ie),Le=new kx(A,P,me,de,p,l),xe=new Dy(A,de,Ze),we=new Hy(L,At,Ze,me),re=new Vx(L,Ie,At),fe=new nv(L,Ie,At),At.programs=he.programs,A.capabilities=Ze,A.extensions=Ie,A.properties=Ve,A.renderLists=ve,A.shadowMap=xe,A.state=me,A.info=At}_!==cn&&(R=new av(_,t.width,t.height,a,s,r));let pe=new Rh(A,L);this.xr=pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(T){T===void 0||T===ie||(ie=T,this.setSize(ee,ne,!1))},this.getSize=function(T){return T.set(ee,ne)},this.setSize=function(T,W,te=!0){if(pe.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=T,ne=W,t.width=Math.floor(T*ie),t.height=Math.floor(W*ie),te===!0&&(t.style.width=T+"px",t.style.height=W+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(ee*ie,ne*ie).floor()},this.setDrawingBufferSize=function(T,W,te){ee=T,ne=W,ie=te,t.width=Math.floor(T*te),t.height=Math.floor(W*te),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(_===cn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(ue)},this.setViewport=function(T,W,te,K){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,W,te,K),me.viewport($.copy(ue).multiplyScalar(se()).round())},this.getScissor=function(T){return T.copy(Me)},this.setScissor=function(T,W,te,K){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,W,te,K),me.scissor(k.copy(Me).multiplyScalar(se()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(T){me.setScissorTest(Ue=T)},this.setOpaqueSort=function(T){oe=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,te=!0){let K=0;if(T){let Q=!1;if(Y!==null){let ye=Y.texture.format;Q=g.has(ye)}if(Q){let ye=Y.texture.type,De=m.has(ye),be=Le.getClearColor(),Re=Le.getClearAlpha(),ze=be.r,Ye=be.g,ot=be.b;De?(v[0]=ze,v[1]=Ye,v[2]=ot,v[3]=Re,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=ze,w[1]=Ye,w[2]=ot,w[3]=Re,L.clearBufferiv(L.COLOR,0,w))}else K|=L.COLOR_BUFFER_BIT}W&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Le.dispose(),ve.dispose(),le.dispose(),Je.dispose(),Ve.dispose(),P.dispose(),de.dispose(),Z.dispose(),Se.dispose(),we.dispose(),he.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",bu),pe.removeEventListener("sessionend",Mu),Ui.stop()};function je(T){T.preventDefault(),cr("WebGLRenderer: Context Lost."),N=!0}function Oe(){cr("WebGLRenderer: Context Restored."),N=!1;let T=At.autoReset,W=xe.enabled,te=xe.autoUpdate,K=xe.needsUpdate,Q=xe.type;qe(),At.autoReset=T,xe.enabled=W,xe.autoUpdate=te,xe.needsUpdate=K,xe.type=Q}function Ee(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function tt(T){let W=T.target;W.removeEventListener("dispose",tt),Nt(W)}function Nt(T){wn(T),Ve.remove(T)}function wn(T){let W=Ve.get(T).programs;W!==void 0&&(W.forEach(function(te){he.releaseProgram(te)}),(T.isShaderMaterial||T.isNodeMaterial)&&he.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,te,K,Q,ye){W===null&&(W=ae);let De=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=eg(T,W,te,K,Q);me.setMaterial(K,De);let Re=te.index,ze=1;if(K.wireframe===!0){if(Re=Z.getWireframeAttribute(te),Re===void 0)return;ze=2}let Ye=te.drawRange,ot=te.attributes.position,Fe=Ye.start*ze,it=(Ye.start+Ye.count)*ze;ye!==null&&(Fe=Math.max(Fe,ye.start*ze),it=Math.min(it,(ye.start+ye.count)*ze)),Re!==null?(Fe=Math.max(Fe,0),it=Math.min(it,Re.count)):ot!=null&&(Fe=Math.max(Fe,0),it=Math.min(it,ot.count));let Dt=it-Fe;if(Dt<0||Dt===1/0)return;Se.setup(Q,K,be,te,Re);let St,bt=re;if(Re!==null&&(St=E.get(Re),bt=fe,bt.setIndex(St)),Q.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*se()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(Q.isLine){let Zt=K.linewidth;Zt===void 0&&(Zt=1),me.setLineWidth(Zt*se()),Q.isLineSegments?bt.setMode(L.LINES):Q.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else Q.isPoints?bt.setMode(L.POINTS):Q.isSprite&&bt.setMode(L.TRIANGLES);if(Q.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))bt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Zt=Q._multiDrawStarts,Ne=Q._multiDrawCounts,nn=Q._multiDrawCount,pt=Re?E.get(Re).bytesPerElement:1,Fi=Ve.get(K).currentProgram.getUniforms();for(let Kt=0;Kt<nn;Kt++)Fi.setValue(L,"_gl_DrawID",Kt),bt.render(Zt[Kt]/pt,Ne[Kt])}else if(Q.isInstancedMesh)bt.renderInstances(Fe,Dt,Q.count);else if(te.isInstancedBufferGeometry){let Zt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ne=Math.min(te.instanceCount,Zt);bt.renderInstances(Fe,Dt,Ne)}else bt.render(Fe,Dt)};function yu(T,W,te,K){U!==null&&T.isNodeMaterial&&U.setObject(K,T),We===!0&&ce.setState(T,te,!1),T.transparent===!0&&T.side===Yt&&T.forceSinglePass===!1?(T.side=Vt,T.needsUpdate=!0,Js(T,W,K),T.side=Jn,T.needsUpdate=!0,Js(T,W,K),T.side=Yt):Js(T,W,K)}this.compile=function(T,W,te=null){te===null&&(te=T),U!==null&&U.renderStart(T,W,te),y=le.get(te),y.init(W),M.push(y),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),T!==te&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),ft=this.localClippingEnabled,We=ce.init(this.clippingPlanes,ft),We===!0&&ce.setGlobalState(this.clippingPlanes,W),U!==null&&xe.render(y.state.shadowsArray,te,W);let K=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ye=Q.material;if(ye)if(Array.isArray(ye))for(let De=0;De<ye.length;De++){let be=ye[De];yu(be,te,W,Q),K.add(be)}else yu(ye,te,W,Q),K.add(ye)}),y=M.pop(),U!==null&&U.renderEnd(),K},this.compileAsync=function(T,W,te=null){let K=this.compile(T,W,te);return new Promise(Q=>{function ye(){if(K.forEach(function(De){let Re=Ve.get(De).currentProgram;(Re===void 0||Re.isReady())&&K.delete(De)}),K.size===0){Q(T);return}setTimeout(ye,10)}Ie.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let $l=null;function jm(T){$l&&$l(T)}function bu(){Ui.stop()}function Mu(){Ui.start()}let Ui=new Tf;Ui.setAnimationLoop(jm),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(T){$l=T,pe.setAnimationLoop(T),T===null?Ui.stop():Ui.start()},pe.addEventListener("sessionstart",bu),pe.addEventListener("sessionend",Mu),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(T,W);let te=pe.enabled===!0&&pe.isPresenting===!0,K=R!==null&&(Y===null||te)&&R.begin(A,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,W,Y),y=le.get(T,M.length),y.init(W),y.state.textureUnits=Je.getTextureUnits(),M.push(y),et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ut.setFromArrayCamera(W):Pe.setFromProjectionMatrix(et,xn,W.reversedDepth),ft=this.localClippingEnabled,We=ce.init(this.clippingPlanes,ft),b=ve.get(T,x.length),b.init(),x.push(b),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let De=A.xr.getDepthSensingMesh();De!==null&&Zl(De,W,-1/0,A.sortObjects)}Zl(T,W,0,A.sortObjects),b.finish(),U!==null&&U.updateLights(y.state.lightsArray),A.sortObjects===!0&&b.sort(oe,Ae),Ce=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Ce&&Le.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),We===!0&&ce.beginShadows();let Q=y.state.shadowsArray;if(xe.render(Q,T,W),We===!0&&ce.endShadows(),(K&&R.hasRenderPass())===!1){let De=b.opaque,be=b.transmissive;if(y.setupLights(),W.isArrayCamera){let Re=W.cameras;if(be.length>0)for(let ze=0,Ye=Re.length;ze<Ye;ze++){let ot=Re[ze];wu(De,be,T,ot)}Ce&&Le.render(T);for(let ze=0,Ye=Re.length;ze<Ye;ze++){let ot=Re[ze];Su(b,T,ot,ot.viewport)}}else be.length>0&&wu(De,be,T,W),Ce&&Le.render(T),Su(b,T,W)}Y!==null&&H===0&&(Je.updateMultisampleRenderTarget(Y),Je.updateRenderTargetMipmap(Y)),K&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,W),Se.resetDefaultState(),D=-1,B=null,M.pop(),M.length>0?(y=M[M.length-1],Je.setTextureUnits(y.state.textureUnits),We===!0&&ce.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function Zl(T,W,te,K){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let De=W.isArrayCamera?ut:Pe;if(!T.frustumCulled||T.intersectsFrustum(De)){K&&yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(et);let be=de.update(T),Re=T.material;Re.visible&&b.push(T,be,Re,te,yt.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let De=W.isArrayCamera?ut:Pe;if(!T.frustumCulled||T.intersectsFrustum(De)){let be=de.update(T),Re=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),yt.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),yt.copy(be.boundingSphere.center)),yt.applyMatrix4(T.matrixWorld).applyMatrix4(et)),Array.isArray(Re)){let ze=be.groups;for(let Ye=0,ot=ze.length;Ye<ot;Ye++){let Fe=ze[Ye],it=Re[Fe.materialIndex];it&&it.visible&&b.push(T,be,it,te,yt.z,Fe,W)}}else Re.visible&&b.push(T,be,Re,te,yt.z,null,W)}}}let ye=T.children;for(let De=0,be=ye.length;De<be;De++)Zl(ye[De],W,te,K)}function Su(T,W,te,K){let{opaque:Q,transmissive:ye,transparent:De}=T;y.setupLightsView(te),We===!0&&ce.setGlobalState(A.clippingPlanes,te),K&&me.viewport($.copy(K)),Q.length>0&&io(Q,W,te),ye.length>0&&io(ye,W,te),De.length>0&&io(De,W,te),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function wu(T,W,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){let Fe=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new kt(1,1,{generateMipmaps:!0,type:Fe?Nn:cn,minFilter:Ki,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ye=y.state.transmissionRenderTarget[K.id],De=K.viewport||$;ye.setSize(De.z*A.transmissionResolutionScale,De.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Re=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor(O),j=A.getClearAlpha(),j<1&&A.setClearColor(16777215,.5),A.clear(),Ce&&Le.render(te);let Ye=A.toneMapping;A.toneMapping=jn;let ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),We===!0&&ce.setGlobalState(A.clippingPlanes,K),io(T,te,K),Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let it=0,Dt=W.length;it<Dt;it++){let St=W[it],{object:bt,geometry:Zt,material:Ne,group:nn}=St;if(Ne.side===Yt&&bt.layers.test(K.layers)){let pt=Ne.side;Ne.side=Vt,Ne.needsUpdate=!0,Eu(bt,te,K,Zt,Ne,nn),Ne.side=pt,Ne.needsUpdate=!0,Fe=!0}}Fe===!0&&(Je.updateMultisampleRenderTarget(ye),Je.updateRenderTargetMipmap(ye))}A.setRenderTarget(be,Re,ze),A.setClearColor(O,j),ot!==void 0&&(K.viewport=ot),A.toneMapping=Ye}function io(T,W,te){let K=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,ye=T.length;Q<ye;Q++){let De=T[Q],{object:be,geometry:Re,group:ze}=De,Ye=De.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),be.layers.test(te.layers)&&Eu(be,W,te,Re,Ye,ze)}}function Eu(T,W,te,K,Q,ye){U!==null&&Q.isNodeMaterial&&U.setObject(T,Q),T.onBeforeRender(A,W,te,K,Q,ye),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(A,W,te,K,T,ye),Q.transparent===!0&&Q.side===Yt&&Q.forceSinglePass===!1?(Q.side=Vt,Q.needsUpdate=!0,A.renderBufferDirect(te,W,K,Q,T,ye),Q.side=Jn,Q.needsUpdate=!0,A.renderBufferDirect(te,W,K,Q,T,ye),Q.side=Yt):A.renderBufferDirect(te,W,K,Q,T,ye),T.onAfterRender(A,W,te,K,Q,ye)}function Tu(T){let W=0;for(let te of T)te.texture!==null&&W++;return W}function Js(T,W,te){W.isScene!==!0&&(W=ae);let K=Ve.get(T),Q=y.state.lights,ye=y.state.shadowsArray,De=Q.state.version,be=he.getParameters(T,Q.state,ye,W,te,y.state.lightProbeGridArray),Re=he.getProgramCacheKey(be),ze=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=P.get(T.envMap||K.environment,Ye),K.envMapRotation=K.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",tt),ze=new Map,K.programs=ze,K.programVariants=new Map);let ot=ze.get(Re);if(ot!==void 0){if(K.currentProgram===ot&&K.lightsStateVersion===De)return Ru(T,be),ot}else be.uniforms=he.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,te,be),T.onBeforeCompile(be,A),ot=he.acquireProgram(be,Re),ze.set(Re,ot),K.uniforms=be.uniforms;let Fe=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Fe.clippingPlanes=ce.uniform),Ru(T,be),K.needsLights=ng(T),K.lightsStateVersion=De,K.needsLights&&(Fe.ambientLightColor.value=Q.state.ambient,Fe.sunLights.value=Q.state.sun,Fe.sunLightShadows.value=Q.state.sunShadow,Fe.directionalLights.value=Q.state.directional,Fe.directionalLightShadows.value=Q.state.directionalShadow,Fe.spotLights.value=Q.state.spot,Fe.spotLightShadows.value=Q.state.spotShadow,Fe.rectAreaLights.value=Q.state.rectArea,Fe.ltc_1.value=Q.state.rectAreaLTC1,Fe.ltc_2.value=Q.state.rectAreaLTC2,Fe.pointLights.value=Q.state.point,Fe.pointLightShadows.value=Q.state.pointShadow,Fe.hemisphereLights.value=Q.state.hemi,Fe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Fe.sunShadowCascade.value=Q.state.sunShadowCascade,Fe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=Q.state.spotLightMatrix,Fe.spotLightMap.value=Q.state.spotLightMap,Fe.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Tu(y.state.lightProbeGridArray),K.currentProgram=ot,K.uniformsList=null,ot}function Qm(T,W,te,K,Q){let ye=Ve.get(T),De=ye.currentProgram.id+","+K+","+Q,be=ye.programVariants.get(De);return be===void 0?(be=Js(T,W,te),ye.programVariants.set(De,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=K,ye.toneMapping=Q),be}function Au(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Ru(T,W){let te=Ve.get(T);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function eg(T,W,te,K,Q){W.isScene!==!0&&(W=ae),Je.resetTextureUnits();let ye=W.fog,De=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,be=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:at.workingColorSpace,Re=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ze=P.get(K.envMap||De,Re),Ye=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ot=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!te.morphAttributes.position,it=!!te.morphAttributes.normal,Dt=!!te.morphAttributes.color,St=jn;K.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(St=A.toneMapping);let bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Zt=bt!==void 0?bt.length:0,Ne=Ve.get(K),nn=y.state.lights;if(We===!0&&(ft===!0||T!==B)){let Rt=T===B&&K.id===D;ce.setState(K,T,Rt)}let pt=!1,Fi=!1;K.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==nn.state.version||Q.isBatchedMesh&&Ne.batching===!1||!Q.isBatchedMesh&&Ne.batching===!0||Q.isBatchedMesh&&Ne.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ne.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ne.instancing===!1||!Q.isInstancedMesh&&Ne.instancing===!0||Q.isSkinnedMesh&&Ne.skinning===!1||!Q.isSkinnedMesh&&Ne.skinning===!0||Q.isInstancedMesh&&Ne.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ne.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ne.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ne.instancingMorph===!1&&Q.morphTexture!==null||Ne.envMap!==ze||K.fog===!0&&Ne.fog!==ye||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ce.numPlanes||Ne.numIntersection!==ce.numIntersection)||Ne.vertexAlphas!==Ye||Ne.vertexTangents!==ot||Ne.morphTargets!==Fe||Ne.morphNormals!==it||Ne.morphColors!==Dt||Ne.morphTargetsCount!==Zt||Ne.numLightProbeGrids!==Tu(y.state.lightProbeGridArray)?pt=!0:(Ne.outputColorSpace!==be||Ne.toneMapping!==St)&&(Fi=!0):(pt=!0,Ne.__version=K.version);let Kt=Ne.currentProgram;(pt===!0||Fi===!0)&&(Kt=Fi===!0?Qm(K,W,Q,be,St):Js(K,W,Q),U&&K.isNodeMaterial&&U.onUpdateProgram(K,Kt,Ne));let so=!1,_i=!1,Oi=!1,dt=Kt.getUniforms(),Xt=Ne.uniforms;if(me.useProgram(Kt.program)&&(so=!0,_i=!0,Oi=!0),K.id!==D&&(D=K.id,_i=!0),so||B!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),dt.setValue(L,"projectionMatrix",T.projectionMatrix),dt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Bt=dt.map.cameraPosition;Bt!==void 0&&Bt.setValue(L,lt.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,_i=!0,Oi=!0)}if(Ne.needsLights&&(nn.state.sunShadowMap.length>0&&dt.setValue(L,"sunShadowMap",nn.state.sunShadowMap,Je),nn.state.directionalShadowMap.length>0&&dt.setValue(L,"directionalShadowMap",nn.state.directionalShadowMap,Je),nn.state.spotShadowMap.length>0&&dt.setValue(L,"spotShadowMap",nn.state.spotShadowMap,Je),nn.state.pointShadowMap.length>0&&dt.setValue(L,"pointShadowMap",nn.state.pointShadowMap,Je)),Q.isSkinnedMesh){dt.setOptional(L,Q,"bindMatrix"),dt.setOptional(L,Q,"bindMatrixInverse");let Rt=Q.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),dt.setValue(L,"boneTexture",Rt.boneTexture,Je))}Q.isBatchedMesh&&(dt.setOptional(L,Q,"batchingTexture"),dt.setValue(L,"batchingTexture",Q._matricesTexture,Je),dt.setOptional(L,Q,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",Q._indirectTexture,Je),dt.setOptional(L,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",Q._colorsTexture,Je));let En=te.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&z.update(Q,te,Kt),(_i||Ne.receiveShadow!==Q.receiveShadow)&&(Ne.receiveShadow=Q.receiveShadow,dt.setValue(L,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Xt.envMapIntensity.value=W.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Gy()),_i){if(dt.setValue(L,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&tg(Xt,Oi),ye&&K.fog===!0&&_e.refreshFogUniforms(Xt,ye),_e.refreshMaterialUniforms(Xt,K,ie,ne,y.state.transmissionRenderTarget[T.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let Rt=S,Bt=0;for(let kn of y.state.lightProbeGridArray)kn.texture!==null&&(Rt.textures[Bt]=kn.texture,Rt.min[Bt]=kn.boundingBox.min,Rt.max[Bt]=kn.boundingBox.max,Rt.resolution[Bt]=kn.resolution,Rt.intensity[Bt]=kn.intensity,Bt++);for(let kn in Rt)Rt[kn].length=Bt;Xt.probesSH.value=Rt.textures,Xt.probesMin.value=Rt.min,Xt.probesMax.value=Rt.max,Xt.probesResolution.value=Rt.resolution,Xt.probesIntensity.value=Rt.intensity}ks.upload(L,Au(Ne),Xt,Je)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ks.upload(L,Au(Ne),Xt,Je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(L,"center",Q.center),dt.setValue(L,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(L,"normalMatrix",Q.normalMatrix),dt.setValue(L,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let Rt=K.uniformsGroups;for(let Bt=0,kn=Rt.length;Bt<kn;Bt++){let Iu=Rt[Bt];we.update(Iu,Kt),we.bind(Iu,Kt)}}return Kt}function tg(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function ng(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,W,te){let K=Ve.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=W,Ve.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let te=Ve.get(T);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,te=0){Y=T,G=W,H=te;let K=null,Q=!1,ye=!1;if(T){let be=Ve.get(T);if(be.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(L.FRAMEBUFFER,be.__webglFramebuffer),$.copy(T.viewport),k.copy(T.scissor),J=T.scissorTest,me.viewport($),me.scissor(k),me.setScissorTest(J),D=-1;return}else if(be.__webglFramebuffer===void 0)Je.setupRenderTarget(T);else if(be.__hasExternalTextures)Je.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(be.__boundDepthTexture!==Ye){if(Ye!==null&&Ve.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);let ze=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[W])?K=ze[W][te]:K=ze[W],Q=!0):T.samples>0&&Je.useMultisampledRTT(T)===!1?K=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?K=ze[te]:K=ze,$.copy(T.viewport),k.copy(T.scissor),J=T.scissorTest}else $.copy(ue).multiplyScalar(ie).round(),k.copy(Me).multiplyScalar(ie).round(),J=Ue;if(te!==0&&(K=I),me.bindFramebuffer(L.FRAMEBUFFER,K)&&me.drawBuffers(T,K),me.viewport($),me.scissor(k),me.setScissorTest(J),Q){let be=Ve.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,te)}else if(ye){let be=W;for(let Re=0;Re<T.textures.length;Re++){let ze=Ve.get(T.textures[Re]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Re,ze.__webglTexture,te,be)}}else if(T!==null&&te!==0){let be=Ve.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,te)}D=-1};function Cu(T){let W=Ve.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=Ze.textureFormatReadable(T.format),W.__typeReadable=Ze.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,te,K,Q,ye,De,be=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re){let ze=me.getBoundFramebuffer(L.READ_FRAMEBUFFER);me.bindFramebuffer(L.READ_FRAMEBUFFER,Re);try{let Ye=T.textures[be],ot=Ye.format,Fe=Ye.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);let it=Cu(Ye);if(it.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-K&&te>=0&&te<=T.height-Q&&L.readPixels(W,te,K,Q,ge.convert(ot),ge.convert(Fe),ye)}finally{me.bindFramebuffer(L.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,W,te,K,Q,ye,De,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De]),Array.isArray(Re)&&(Re=Re[0]),Re)if(W>=0&&W<=T.width-K&&te>=0&&te<=T.height-Q){let ze=me.getBoundFramebuffer(L.READ_FRAMEBUFFER);me.bindFramebuffer(L.READ_FRAMEBUFFER,Re);let Ye=T.textures[be],ot=Ye.format,Fe=Ye.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be);let it=Cu(Ye);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,ye.byteLength,L.STREAM_READ),L.readPixels(W,te,K,Q,ge.convert(ot),ge.convert(Fe),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(L.READ_FRAMEBUFFER,ze);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jd(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ye),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Dt),L.deleteSync(St),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,te=0){let K=Math.pow(2,-te),Q=Math.floor(T.image.width*K),ye=Math.floor(T.image.height*K),De=W!==null?W.x:0,be=W!==null?W.y:0;Je.setTexture2D(T,0),me.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,te,0,0,De,be,Q,ye),me.unbindTexture()},this.copyTextureToTexture=function(T,W,te=null,K=null,Q=0,ye=0){let De,be,Re,ze,Ye,ot,Fe,it,Dt,St=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(te!==null)De=te.max.x-te.min.x,be=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,ze=te.min.x,Ye=te.min.y,ot=te.isBox3?te.min.z:0;else{let dt=Math.pow(2,-Q);De=Math.floor(T.width*dt),be=Math.floor(T.height*dt),T.isDataArrayTexture?Re=St.depth:T.isData3DTexture?Re=Math.floor(St.depth*dt):Re=1,ze=0,Ye=0,ot=0}K!==null?(Fe=K.x,it=K.y,Dt=K.z):(Fe=0,it=0,Dt=0);let bt=ge.convert(W.format),Zt=ge.convert(W.type),Ne;W.isData3DTexture?(Je.setTexture3D(W,0),Ne=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Je.setTexture2DArray(W,0),Ne=L.TEXTURE_2D_ARRAY):(Je.setTexture2D(W,0),Ne=L.TEXTURE_2D),me.activeTexture(L.TEXTURE0),me.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),me.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),me.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let nn=me.getParameter(L.UNPACK_ROW_LENGTH),pt=me.getParameter(L.UNPACK_IMAGE_HEIGHT),Fi=me.getParameter(L.UNPACK_SKIP_PIXELS),Kt=me.getParameter(L.UNPACK_SKIP_ROWS),so=me.getParameter(L.UNPACK_SKIP_IMAGES);me.pixelStorei(L.UNPACK_ROW_LENGTH,St.width),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St.height),me.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),me.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(L.UNPACK_SKIP_IMAGES,ot);let _i=T.isDataArrayTexture||T.isData3DTexture,Oi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let dt=Ve.get(T),Xt=Ve.get(W),En=Ve.get(dt.__renderTarget),Rt=Ve.get(Xt.__renderTarget);me.bindFramebuffer(L.READ_FRAMEBUFFER,En.__webglFramebuffer),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Bt=0;Bt<Re;Bt++)_i&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,Q,ot+Bt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.get(W).__webglTexture,ye,Dt+Bt)),L.blitFramebuffer(ze,Ye,ze+De,Ye+be,Fe,it,Fe+De,it+be,L.DEPTH_BUFFER_BIT,L.NEAREST);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||Ve.has(T)){let dt=Ve.get(T),Xt=Ve.get(W);me.bindFramebuffer(L.READ_FRAMEBUFFER,F),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let En=0;En<Re;En++)_i?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dt.__webglTexture,Q,ot+En):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,Q),Oi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,ye,Dt+En):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xt.__webglTexture,ye),Q!==0?L.blitFramebuffer(ze,Ye,ze+De,Ye+be,Fe,it,Fe+De,it+be,L.COLOR_BUFFER_BIT,L.NEAREST):Oi?L.copyTexSubImage3D(Ne,ye,Fe,it,Dt+En,ze,Ye,De,be):L.copyTexSubImage2D(Ne,ye,Fe,it,ze,Ye,De,be);me.bindFramebuffer(L.READ_FRAMEBUFFER,null),me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Oi?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ne,ye,Fe,it,Dt,De,be,Re,bt,Zt,St.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,ye,Fe,it,Dt,St.width,St.height,Re,bt,St.data):L.texSubImage3D(Ne,ye,Fe,it,Dt,De,be,Re,bt,Zt,St):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ye,Fe,it,De,be,bt,Zt,St.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ye,Fe,it,St.width,St.height,bt,St.data):L.texSubImage2D(L.TEXTURE_2D,ye,Fe,it,De,be,bt,Zt,St);me.pixelStorei(L.UNPACK_ROW_LENGTH,nn),me.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt),me.pixelStorei(L.UNPACK_SKIP_PIXELS,Fi),me.pixelStorei(L.UNPACK_SKIP_ROWS,Kt),me.pixelStorei(L.UNPACK_SKIP_IMAGES,so),ye===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap(Ne),me.unbindTexture()},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&Je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Je.setTextureCube(T,0):T.isData3DTexture?Je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Je.setTexture2DArray(T,0):Je.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){G=0,H=0,Y=null,me.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Wy={f32:Float32Array,u8:Uint8Array,u16:Uint16Array,i16:Int16Array,u32:Uint32Array,i32:Int32Array},Of=4*1024*1024;function Vr(i){return i.points??[i.start,i.end]}function kf(i,e){let t=i.getElementById(e);if(!t)throw new Qe(`Data block '${e}' is missing.`);return t.textContent}function Bf(i){let e=0;for(let a of i.childNodes)e+=a.length;let t=new Uint8Array(Math.ceil(e/4)*3),n=0,s=!0,r="";for(let a of i.childNodes)for(let l=0;l<a.length;l+=Of){let c=a.substringData(l,Of),h=c.trim(),u=r+h,d=u.length-u.length%4,f=u.slice(0,d),p=Ch(t,n,f),_=f.endsWith("==")?2:f.endsWith("=")?1:0;s&&(s=c.length===h.length&&p-n===d*3/4-_),n=p,r=u.slice(d)}let o=Ch(t,n,r);return s&&(s=o-n===Math.floor(r.length*3/4)),{bytes:t.subarray(0,o),canonical:s}}function Xy(i,e,t){let n=Math.floor(e/3),s=n*4,r=e-n*3,o=Math.ceil((r+t)/3)*4,a=[];for(let c of i.childNodes){if(s>=c.length){s-=c.length;continue}let h=Math.min(o,c.length-s);if(a.push(c.substringData(s,h)),o-=h,s=0,!o)break}let l=new Uint8Array(Math.ceil((r+t)/3)*3);if(Ch(l,0,a.join(""))<r+t)throw new Qe("The binary data is truncated.");return l.slice(r,r+t).buffer}function Ch(i,e,t){if(i.setFromBase64)return e+i.subarray(e).setFromBase64(t).written;let n=atob(t);for(let s=0;s<n.length;s++)i[e++]=n.charCodeAt(s);return e}var Qe=class extends Error{},Un=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),Sn=i=>Array.isArray(i)&&i.every(Un),pi=i=>Array.isArray(i)&&i.length===3&&i.every(e=>typeof e=="number"),Hf=i=>Un(i)&&pi(i.min)&&pi(i.max),zf=i=>i==null||Un(i)&&Sn(i.planes)&&i.planes.every(e=>pi(e.normal)&&e.normal.every(Number.isFinite)&&e.normal.some(t=>t!==0)&&Number.isFinite(e.offset))&&(i.box==null||Hf(i.box)&&i.box.max.every(Number.isFinite)&&i.box.min.every((e,t)=>Number.isFinite(e)&&e<=i.box.max[t]));function qy(i,e){let t=r=>typeof r=="string",n=r=>Number.isInteger(r)&&r>=0&&r<e,s=r=>Array.isArray(r)&&r.length===2&&t(r[0])&&(r[1]===null||t(r[1]));return Un(i)&&Sn(i.types)&&Number.isInteger(i.saved)&&i.types[i.saved]!==void 0&&i.types[i.saved].refusal==null&&i.types.every(({name:r,parameters:o,instances:a,refusal:l})=>t(r)&&Array.isArray(o)&&o.every(s)&&Array.isArray(a)&&a.every(n)&&(l==null||Un(l)&&t(l.code)&&t(l.detail)&&a.length===0))}function Yy(i){let{saved:e,types:t,program:n}=i.familyTypes;return n==null||Un(n)&&Un(n.materials)&&n.materials[0]!==void 0&&(n.maxVertices===void 0||Number.isSafeInteger(n.maxVertices)&&n.maxVertices>=0)&&Object.values(n.materials).every(s=>Number.isInteger(s)&&s>=0&&s<i.materials.length)&&pi(i.rtcOffset)&&i.points==null&&i.lines==null&&t.every((s,r)=>r===e||s.instances.length===0)}function $y(i){if(!Un(i)||!Sn(i.elements)||!Sn(i.geometries)||!Sn(i.materials)||!Un(i.instances))throw new Qe("META must describe elements, geometries, materials and instances.");if(i.title!=null&&typeof i.title!="string")throw new Qe("Invalid META title.");if(i.incomplete!=null&&typeof i.incomplete!="boolean")throw new Qe("Invalid META incomplete flag.");let{instances:e}=i;if(!Number.isSafeInteger(e.count)||e.count<0)throw new Qe("Invalid META instance count.");for(let[n,s,r]of[["geometry","u32",e.count],["material","u32",e.count],["element","i32",e.count],["matrix","f32",e.count*12]])if(e[n]?.t!==s||e[n].n!==r)throw new Qe(`Invalid META instance ${n} view.`);if(i.familyTypes!=null&&!(qy(i.familyTypes,e.count)&&Yy(i)))throw new Qe("Invalid META family types.");for(let n of i.geometries){let s=n.q;if(!Hf(n.bbox)||!["u16","u32"].includes(n.indices?.t)||n.positions?.t!==(s?"u16":"f32")||s&&(!pi(s.o)||typeof s.s!="number")||n.normals!=null&&!["f32","i16"].includes(n.normals.t)||n.uvs!=null&&n.uvs.t!=="f32"||n.kind!=null&&n.kind!=="points"&&n.kind!=="lines"||n.colors!=null&&(n.kind!=="points"||n.colors.t!=="u8"||n.colors.n!==n.positions.n)||n.intensities!=null&&(n.kind!=="points"||n.intensities.t!=="u8"||3*n.intensities.n!==n.positions.n))throw new Qe("Invalid META geometry.")}for(let n of["points","lines"])if(i[n]!=null){let s=i[n];if(!Un(s)||!Number.isSafeInteger(s.count)||s.count<0)throw new Qe(`Invalid META ${n} count.`);for(let[r,o,a]of[["geometry","u32",s.count],["material","u32",s.count],["element","i32",s.count],["matrix","f32",s.count*12]])if(s[r]?.t!==o||s[r].n!==a)throw new Qe(`Invalid META ${n} ${r} view.`)}if(i.annotations!=null&&!Sn(i.annotations))throw new Qe("Invalid META annotations.");if(i.sheets!=null&&!Sn(i.sheets))throw new Qe("Invalid META sheets.");if(i.panoramas!=null&&(!Sn(i.panoramas)||i.panoramas.some(n=>!Number.isInteger(n.element)||n.element<0||n.element>=i.elements.length||n.name!=null&&typeof n.name!="string"||!pi(n.position)||!n.position.every(Number.isFinite)||!Number.isFinite(n.yaw)||!t(n.image)||n.intensity!=null&&!t(n.intensity))))throw new Qe("Invalid META panorama.");function t(n){return n?.t==="u8"&&Number.isSafeInteger(n.n)&&n.n>=4&&n.n<=16*1024*1024}Zy(i);for(let n of i.materials){let s=n.texture;if(!pi(n.color)||typeof n.opacity!="number"||s!=null&&(!Number.isInteger(s)||s<0||s>=(i.textures?.length??0)))throw new Qe("Invalid META material.")}}function Zy(i){if(!Un(i)||!Sn(i.elements)||i.title!=null&&typeof i.title!="string")throw new Qe("Invalid review metadata.");for(let l of["textures","grids","viewpoints","bcfTopics","clashTests","linkedFiles","models"])if(i[l]!=null&&!Sn(i[l]))throw new Qe(`Invalid META ${l} list.`);if(i.models?.some(({id:l,name:c})=>!Number.isSafeInteger(l)||typeof c!="string")||i.elements.some(({modelId:l,levelId:c})=>l!=null&&!Number.isSafeInteger(l)||c!=null&&!Number.isSafeInteger(c)))throw new Qe("Invalid META model or level identity.");let e=l=>l==null||Array.isArray(l)&&l.every(c=>Number.isInteger(c)&&c>=0&&c<i.elements.length),t=l=>pi(l)&&l.every(Number.isFinite),n=l=>l==null||typeof l=="string",s=l=>t(l.camera?.position)&&t(l.camera?.target)&&zf(l.sections)&&e(l.hiddenElements)&&e(l.visibleElements)&&e(l.selectedElements)&&(l.hiddenElements==null||l.visibleElements==null)&&(l.hiddenModelKeys==null||Array.isArray(l.hiddenModelKeys)&&l.hiddenModelKeys.every(c=>typeof c=="string")),r=l=>Number.isSafeInteger(l)&&l>=0,o=l=>s(l)&&t(l.camera.up)&&l.camera.up.some(c=>c!==0)&&(l.camera.projection==="orthographic"?Number.isFinite(l.camera.orthographicHeight)&&l.camera.orthographicHeight>0:l.camera.projection==="perspective"&&Number.isFinite(l.camera.fov)&&l.camera.fov>0&&l.camera.fov<180)&&r(l.missingComponents)&&r(l.ambiguousComponents),a=l=>{let c=Vr(l);return Array.isArray(c)&&c.length>=2&&c.every(t)};if(i.grids?.some(l=>!a(l))||i.viewpoints?.some(l=>!s(l))||i.clashTests?.some(l=>!Sn(l.clashes)||l.clashes.some(c=>!pi(c.point))))throw new Qe("Invalid META grids, viewpoints or clashes.");if(i.bcfTopics?.some(l=>typeof l.title!="string"||!n(l.description)||!n(l.status)||!Sn(l.viewpoints)||l.viewpoints.some(c=>!o(c))))throw new Qe("Invalid META BCF topics.");if(i.linkedFiles?.some(l=>!e(l.members)))throw new Qe("Invalid META linked file members.");if(!zf(i.sections))throw new Qe("Invalid META sections.")}function Ky(i){let e;try{e=JSON.parse(i)}catch(t){throw new Qe(t.message,{cause:t})}return $y(e),e}function Ih(i=document,e){e?.("metadataStart");let t;try{t=kf(i,"ioviewer-meta")}catch(s){throw s instanceof Qe?s:new Qe(s.message,{cause:s})}let n=Ky(t);return e?.("metadataEnd"),n}function dl(i,e){let t=Wy[i?.t];if(!t)throw new Qe(`Unknown view type '${i?.t}'.`);let n=t.BYTES_PER_ELEMENT;if(!(Number.isSafeInteger(i.o)&&Number.isSafeInteger(i.n)&&i.o>=0&&i.n>=0&&i.o%n===0&&i.o+i.n*n<=e))throw new Qe(`View ${JSON.stringify(i)} is outside the ${e} bytes of binary data.`);return t}function Vf(i=document,e,t=Ih(i,e)){let n,s,r,o;try{if(e?.("binaryStart"),s=i.getElementById("ioviewer-bin"),!s)throw new Error("Data block 'ioviewer-bin' is missing.");({bytes:n,canonical:r}=Bf(s)),e?.("binaryEnd")}catch(c){throw new Qe(c.message,{cause:c})}let a=n.length,l=null;return{meta:t,view(c){if(!n)throw new Error("The binary data has been released.");let h=dl(c,a);return new h(n.buffer,c.o,c.n)},readView(c){let h=dl(c,a);if(!c.n)return new h(0);!n&&!r&&(o??(o=Bf(s).bytes));let u=n??o;return u?new h(u.buffer,c.o,c.n):new h(Xy(s,c.o,c.n*h.BYTES_PER_ELEMENT))},releaseBinary(){n=null,o=null},props(c){return l??(l=JSON.parse(kf(i,"ioviewer-props"))),l[c]??null}}}var Gf=new $e,Wf=new bn,Ph=32;function Lh(i,e=new Float64Array(24)){return Gf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Wf.setFromProjectionMatrix(Gf,i.coordinateSystem,i.reversedDepth),Wf.planes.forEach(({normal:t,constant:n},s)=>e.set([t.x,t.y,t.z,n],s*4)),e}function Dh(i,e,t,n,s){for(let r=0;r<24;r+=4)if(i[r]*e+i[r+1]*t+i[r+2]*n+i[r+3]<-s)return!0;return!1}function Xf(i,e,t,n,s){for(let r=0;r<24;r+=4)if(i[r]*e+i[r+1]*t+i[r+2]*n+i[r+3]<s)return!1;return!0}function Nh(i,e,t=new Float64Array(8)){let n=i.matrixWorld.elements,s=new C(-n[8],-n[9],-n[10]).normalize();return t.set([n[12],n[13],n[14],s.x,s.y,s.z,i.projectionMatrix.elements[5]*e/2,i.isPerspectiveCamera?1:0]),t}function Gs(i){return 31-Math.clz32(Math.max(1,Math.min(i*i*256,2147483647)))}function qf(i,e,t){if(e<=t)return 0;let n=0,s=!0;for(let r=Ph-1;r>=0;r--)if(i[r]!==0){if(n+=i[r],n>t)return s?r===0?0:2**(r/2-4):2**((r+1)/2-4);s=!1}return 0}var Fn=.0009765625,Uh=32767,Gr=i=>i<0?-1:1;function Yf(i){let e=Math.min(Math.max(i,-1),1)*Uh;return Gr(e)*Math.round(Math.abs(e))}function Qi(i,e,t,n,s){let r=Math.abs(t)+Math.abs(n)+Math.abs(s);if(!(r>0)){i[e]=i[e+1]=0;return}let o=t/r,a=n/r;s<0&&([o,a]=[(1-Math.abs(a))*Gr(o),(1-Math.abs(o))*Gr(a)]),i[e]=Yf(o),i[e+1]=Yf(a)}function $f(i,e,t,n){let s=Math.max(t/Uh,-1),r=Math.max(n/Uh,-1),o=1-Math.abs(s)-Math.abs(r);o<0&&([s,r]=[(1-Math.abs(r))*Gr(s),(1-Math.abs(s))*Gr(r)]);let a=Math.sqrt(s*s+r*r+o*o);i[e]=s/a,i[e+1]=r/a,i[e+2]=o/a}function Wr(i,e){let t=i.view(e.positions);if(!e.q){if(!(t instanceof Float32Array))throw new Error(`Geometry positions of type '${e.positions.t}' need a "q" origin and step.`);return t}if(!(t instanceof Uint16Array))throw new Error(`Quantized geometry positions must be u16, got '${e.positions.t}'.`);return t}function Ws(i,e){let t=Wr(i,e);if(!e.q)return t;let[n,s,r]=e.q.o,o=e.q.s,a=new Float32Array(t.length);for(let l=0;l<t.length;l+=3)a[l]=n+t[l]*o,a[l+1]=s+t[l+1]*o,a[l+2]=r+t[l+2]*o;return a}function Zf(i,e){if(!e.normals)return null;let t=i.view(e.normals);if(!(t instanceof Float32Array||t instanceof Int16Array))throw new Error(`Geometry normals must be i16 or f32, got '${e.normals.t}'.`);return t}var Kf=32768,Jf=0,Jy=1,es=2,jf=65535;function Qf(i,e,t,n){let s=[],r=[Uint32Array.from(t)];for(;r.length;){let o=r.pop(),a=0;for(let c of o)a+=e[c];if(a<=n||o.length<=1){o.length&&s.push(o);continue}ep(o,i);let l=0;for(let c=0;l<o.length-1&&c+e[o[l]]<=a/2;l++)c+=e[o[l]];l=Math.max(l,1),r.push(o.subarray(l),o.subarray(0,l))}return s}function ep(i,e,t=-1){let n=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];for(let h of i)for(let u=0;u<3;u++){let d=e[h*3+u];Number.isFinite(d)&&(d<n[u]&&(n[u]=d),d>s[u]&&(s[u]=d))}let r=0;for(let h=1;h<3;h++)s[h]-n[h]>s[r]-n[r]&&(r=h);let o=s[r]-n[r],a=2**20-1,l=new Float64Array(i.length);for(let h=0;h<i.length;h++){let u=i[h],d=e[u*3+r],f=o>0&&Number.isFinite(d)?Math.round((d-n[r])/o*a):0;l[h]=f*2**32+u}let c=0;t<0?l.sort():c=jy(l,t);for(let h=0;h<i.length;h++)i[h]=l[h]%2**32;return c}function jy(i,e){let t=0,n=i.length-1,s=2654435769,r=2*Math.ceil(Math.log2(i.length+1))+8,o=0,a=0;for(;t<n;){let l=n-t+1;if(++o>r)return i.subarray(t,n+1).sort(),a+l*Math.ceil(Math.log2(l));a+=l,s=Math.imul(s,1664525)+1013904223>>>0;let c=i[t+s%(n-t+1)],h=t,u=n;for(;h<=u;){for(;i[h]<c;)h++;for(;i[u]>c;)u--;if(h<=u){let d=i[h];i[h++]=i[u],i[u--]=d}}if(e<=u)n=u;else if(e>=h)t=h;else return a}return a}function tp(i,e,t,n=1/0){let s=[];s.scanned=0;let r=[Uint32Array.from(e)];for(;r.length;){let o=r.pop(),a=Math.ceil(o.length/t);if(o.length<=1||a<=1&&Qy(o,i)<=n){o.length&&s.push(o);continue}let l=a>1?Math.ceil(o.length*Math.floor(a/2)/a):Math.ceil(o.length/2);s.scanned+=ep(o,i,l),r.push(o.subarray(l),o.subarray(0,l))}return s}function Qy(i,e){let t=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0;for(let l of i){let c=e[l*3],h=e[l*3+1],u=e[l*3+2];c<t&&(t=c),c>r&&(r=c),h<n&&(n=h),h>o&&(o=h),u<s&&(s=u),u>a&&(a=u)}return Math.hypot(r-t,o-n,a-s)/2}function np(i,e){let t=new Float64Array(6).fill(-1/0),n=new Float64Array(6).fill(-1/0),s=new Int32Array(6);for(let o=0;o<e.length;o++)if(e[o]!==0)for(let a=0;a<6;a++){let l=i[o*6+a],c=a<3?-l:l;c>t[a]?(n[a]=t[a],t[a]=c,s[a]=o):c>n[a]&&(n[a]=c)}if(t[0]===-1/0)return 0;let r=Math.hypot(t[0]+t[3],t[1]+t[4],t[2]+t[5]);if(n[0]===-1/0)return r;for(let o of s){let a=c=>s[c]===o?n[c]:t[c],l=Math.hypot(a(0)+a(3),a(1)+a(4),a(2)+a(5));r=Math.min(r,2*l)}return r}var Oh=384*2**20;function ip(i,{cap:e=Oh,minRepeats:t=16,perCell:n=1024,maxDraws:s=1024}={}){let r=new Uint8Array(i.length),o=0;for(let h of i)o+=h.k*h.bytes;if(o<=e)return r;let a=h=>(i[h].k-1)*i[h].bytes,l=[...i.keys()].filter(h=>i[h].k>=t);l.sort((h,u)=>a(u)-a(h)||i[u].k-i[h].k||h-u);let c=0;for(let h of l){let u=i[h].cells??Math.ceil(i[h].k/n);c+u>s||(r[h]=1,c+=u)}return r}function fl(i,e){return i>65535?new Uint32Array(e):new Uint16Array(e)}function Bh(i,e){return i.sort((t,n)=>e[n]-e[t]||t-n)}function sp(i,e,t,n){for(;e<t;){let s=e+t>>>1;i[s]>=n?e=s+1:t=s}return e}function rp(i,e,t){let n=i[e];return[n,t>e?i[t]-n:0]}function op(i,e,t,n){let s=i.subarray(e*12,e*12+12);if(s[0]===1&&s[1]===0&&s[2]===0&&s[3]===0&&s[4]===1&&s[5]===0&&s[6]===0&&s[7]===0&&s[8]===1&&t.q&&t.q.s===Fn){for(let a=0;a<3;a++)n[a]=s[9+a]+t.q.o[a];return Jf}let o=!0;for(let a=0;a<3;a++){let l=s[9+a],c=s[9+a];for(let h=0;h<3;h++){let u=s[h*3+a]*t.min[h],d=s[h*3+a]*t.max[h];l+=Math.min(u,d),c+=Math.max(u,d)}n[a]=Math.floor(l/Fn)*Fn,Math.ceil((c-n[a])/Fn)<=jf||(o=!1)}return o||n.fill(0),o?Jy:es}function ap(i,e){let t=i.length,n=0,s=0;for(let g of i){let m=e.source(e.geometryOf[g]);n+=m.vertices,s+=m.indices.length}let r=e.kind[i[0]]===es,o=r?new Float32Array(n*4):new Uint16Array(n*4),a=new Int16Array(n*2),l=e.textured?new Float32Array(n*2):null,c=fl(n,s),h=new Uint32Array(t+1),u=new Float32Array(t*3),d=new Float32Array(t),f=new Float64Array(3),p=0,_=0;for(let g=0;g<t;g++){let m=i[g],v=e.source(e.geometryOf[m]),w=e.kind[m];if(w===es!==r)throw new Error("A chunk mixes f32 and u16 slots.");let S=e.matrices.subarray(m*12,m*12+12);for(let y=0;y<3;y++)u[g*3+y]=e.origins[m*3+y];d[g]=r?1:Fn,w===Jf?eb(v,o,a,p,g):tb(v,S,w,e.origins.subarray(m*3,m*3+3),o,a,p,g,f),l&&v.uvs&&l.set(v.uvs,p*2),h[g]=_;let b=v.indices;if(e.mirrored[m])for(let y=0;y<b.length;y+=3)c[_++]=b[y]+p,c[_++]=b[y+2]+p,c[_++]=b[y+1]+p;else for(let y=0;y<b.length;y++)c[_++]=b[y]+p;p+=v.vertices}return h[t]=_,{q:o,o:a,uv:l,index:c,indexStart:h,origins:u,steps:d}}function eb(i,e,t,n,s){let r=i.positions;for(let o=0;o<i.vertices;o++){let a=(n+o)*4;e[a]=r[o*3],e[a+1]=r[o*3+1],e[a+2]=r[o*3+2],e[a+3]=s}if(i.oct)t.set(i.oct,n*2);else{let o=pl(i);for(let a=0;a<i.vertices;a++)Qi(t,(n+a)*2,o[a*3],o[a*3+1],o[a*3+2])}}function tb(i,e,t,n,s,r,o,a,l){let[c,h,u,d,f,p,_,g,m,v,w,S]=e,y=c*(f*m-p*g)-d*(h*m-u*g)+_*(h*p-u*f)<0?-1:1,x=(f*m-p*g)*y,M=(p*_-d*m)*y,R=(d*g-f*_)*y,A=(g*u-m*h)*y,N=(m*c-_*u)*y,U=(_*h-g*c)*y,I=(h*p-u*f)*y,F=(u*d-c*p)*y,V=(c*f-h*d)*y,G=i.positions,H=i.q?i.q.o:null,Y=i.q?i.q.s:1,D=pl(i);for(let B=0;B<i.vertices;B++){let $=G[B*3],k=G[B*3+1],J=G[B*3+2];H&&($=H[0]+$*Y,k=H[1]+k*Y,J=H[2]+J*Y);let O=c*$+d*k+_*J+v,j=h*$+f*k+g*J+w,ee=u*$+p*k+m*J+S,ne=(o+B)*4;t===es?(s[ne]=O,s[ne+1]=j,s[ne+2]=ee):(s[ne]=Fh(O-n[0]),s[ne+1]=Fh(j-n[1]),s[ne+2]=Fh(ee-n[2])),s[ne+3]=a;let ie=D[B*3],oe=D[B*3+1],Ae=D[B*3+2];l[0]=x*ie+A*oe+I*Ae,l[1]=M*ie+N*oe+F*Ae,l[2]=R*ie+U*oe+V*Ae,Qi(r,(o+B)*2,l[0],l[1],l[2])}}var Fh=i=>Math.min(Math.max(Math.round(i/Fn),0),jf);function lp(i,e,t,n,s){let r=i.length/3,o=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let c=0;c<r;c++)for(let h=0;h<3;h++){let u=e?e.o[h]+i[c*3+h]*e.s:i[c*3+h];u<o[h]&&(o[h]=u),u>a[h]&&(a[h]=u)}let l=t instanceof Int16Array?t:null;return{positions:i,q:e,oct:l,normals:l?null:t,indices:n,uvs:s,vertices:r,min:o,max:a}}function pl(i){if(!i.normals&&i.oct){i.normals=new Float32Array(i.vertices*3);for(let e=0;e<i.vertices;e++)$f(i.normals,e*3,i.oct[e*2],i.oct[e*2+1])}else i.normals||(i.normals=nb(i.positions,i.q,i.indices));return i.normals}function nb(i,e,t){let n=new Float32Array(i.length),s=e?.s??1;for(let r=0;r<t.length;r+=3){let o=t[r]*3,a=t[r+1]*3,l=t[r+2]*3,c=(i[a]-i[o])*s,h=(i[a+1]-i[o+1])*s,u=(i[a+2]-i[o+2])*s,d=(i[l]-i[o])*s,f=(i[l+1]-i[o+1])*s,p=(i[l+2]-i[o+2])*s,_=h*p-u*f,g=u*d-c*p,m=c*f-h*d;n[o]+=_,n[o+1]+=g,n[o+2]+=m,n[a]+=_,n[a+1]+=g,n[a+2]+=m,n[l]+=_,n[l+1]+=g,n[l+2]+=m}for(let r=0;r<n.length;r+=3){let o=Math.hypot(n[r],n[r+1],n[r+2])||1;n[r]/=o,n[r+1]/=o,n[r+2]/=o}return n}var Xr=`
attribute vec4 q;
attribute float slotBase;
uniform highp sampler2D slotInfo;
uniform highp sampler2D slotState;
varying vec3 vTint;
// Octahedral decode without a branch (z < 0 folds x, y to (1 - |y|, 1 - |x|) with their signs, as quantize.js), not
// normalized: three's normal_vertex normalizes after the normal matrix.
vec3 ioOct( vec2 e ) {
  vec3 n = vec3( e, 1.0 - abs( e.x ) - abs( e.y ) );
  float t = max( - n.z, 0.0 );
  n.xy += vec2( n.x >= 0.0 ? - t : t, n.y >= 0.0 ? - t : t );
  return n;
}`,qr=`
int slot = int( slotBase ) + int( q.w );
ivec2 st = ivec2( slot & 2047, slot >> 11 );
vec4 info = texelFetch( slotInfo, st, 0 );
vec4 state = texelFetch( slotState, st, 0 );
vec3 slotPosition = info.xyz + q.xyz * info.w;`,zh=`
#ifndef IO_NO_HIDE_BRANCH
if ( state.a < 0.5 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
#endif`,ib=`
vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
mat3 im = mat3( instanceMatrix );
transformedNormal = mat3( cross( im[ 1 ], im[ 2 ] ), cross( im[ 2 ], im[ 0 ] ), cross( im[ 0 ], im[ 1 ] ) ) * transformedNormal
  * ( dot( im[ 0 ], cross( im[ 1 ], im[ 2 ] ) ) < 0.0 ? -1.0 : 1.0 );
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
transformedNormal = - transformedNormal;
#endif`;var cp=`
#ifdef IO_REVIT_SHADING
varying float vOverride;
#endif`,sb=`
#ifdef IO_REVIT_SHADING
vOverride = state.a < 0.998 ? 1.0 : 0.0;
#endif`,rb=`
#ifdef IO_REVIT_SHADING
if ( vOverride < 0.5 ) {
  vec3 ioLight = normalize( vec3( -0.338, 0.175, 0.925 ) );
  float ioShade = 0.5 + 0.988 * max( dot( normal, ioLight ), 0.0 )
    + 0.433 * pow( max( dot( normal, normalize( ioLight + vec3( 0.0, 0.0, 1.0 ) ) ), 0.0 ), 55.0 );
  vec3 ioScreen = sRGBTransferOETF( vec4( diffuseColor.rgb, 1.0 ) ).rgb;
  outgoingLight = sRGBTransferEOTF( vec4( min( ioScreen * ioShade, 1.0 ), 1.0 ) ).rgb;
}
#endif`;function mi(i,e,t){let n=i.indexOf(e);if(n<0||i.indexOf(e,n+1)>=0)throw new Error(`The shader must contain '${e}' exactly once.`);return i.slice(0,n)+t+i.slice(n+e.length)}function ob(i){Object.assign(i.uniforms,this.userData.slotUniforms);let e=mi(i.vertexShader,"#include <common>",`#include <common>
${Xr}${cp}`);e=mi(e,"#include <color_vertex>",`${qr}
vTint = state.rgb;${sb}`),e=mi(e,"#include <beginnormal_vertex>","vec3 objectNormal = ioOct( normal.xy );"),e=mi(e,"#include <defaultnormal_vertex>",ib),e=mi(e,"#include <begin_vertex>","vec3 transformed = slotPosition;"),e=mi(e,"#include <clipping_planes_vertex>",`#include <clipping_planes_vertex>
${zh}`),i.vertexShader=e;let t=mi(i.fragmentShader,"#include <common>",`#include <common>
varying vec3 vTint;${cp}`);t=mi(t,"#include <color_fragment>","diffuseColor.rgb *= vTint;"),t=mi(t,"#include <opaque_fragment>",`${rb}
#include <opaque_fragment>`),i.fragmentShader=t}function hp(i,e,t=!1,n=!1){return i.userData.slotUniforms=e,i.onBeforeCompile=ob,i.index0AttributeName="q",(t||n)&&(i.defines={...t&&{IO_NO_HIDE_BRANCH:""},...n&&{IO_REVIT_SHADING:""}}),i}var Wh=["materials","textures","white","wireframe"],lb=[245,158,11],cb=[235,235,237],Yr=4294967295,ts=2048,kh=256,hb=64,ub=16,Hh=1024,db=.1,fb=8192,pb=1.4,gl=2**-20,ml=17;function mb(i,e){let[t,n,s,r,o,a,l,c,h]=i.subarray(e*12,e*12+9);return t*(o*h-a*c)-r*(n*h-s*c)+l*(n*a-s*o)<0}function gb(){this.array=null}function On(i,e,t=!1,n=wt){return new n(i,e,t).onUpload(gb)}var Pi=class extends RangeError{constructor(e,t){super(`${e} drawable instances exceed the limit of ${t}.`),this.name="ModelTooLargeError",this.count=e,this.limit=t}},up=(i,e)=>{for(let t=e*6;t<e*6+6;t++)if(!Number.isFinite(i[t]))return!1;return!0};function _b(i,e,t,n){for(let s=0;s<24;s+=4){let r=i[s],o=i[s+1],a=i[s+2],l=i[s+3];if(r*e[t+(r>=0?3:0)]+o*e[t+(o>=0?4:1)]+a*e[t+(a>=0?5:2)]+l<-(n+gl*Math.abs(l)))return!0}return!1}function Vh(i,e,{min:t,max:n},s){let r=e*12,o=e*6;if(t[0]>n[0]||t[1]>n[1]||t[2]>n[2]){s.set(t,o),s.set(n,o+3);return}for(let a=0;a<3;a++){let l=i[r+a],c=i[r+a+3],h=i[r+a+6],u=i[r+a+9],d=l*t[0],f=l*n[0],p=c*t[1],_=c*n[1],g=h*t[2],m=h*n[2];s[o+a]=Math.min(d,f)+Math.min(p,_)+Math.min(g,m)+u,s[o+a+3]=Math.max(d,f)+Math.max(p,_)+Math.max(g,m)+u}}var xb=i=>{let e=i.getHex(xt);return[e>>16&255,e>>8&255,e&255]},$r=class{constructor(e,t={}){this.root=new Pt,this.elementCount=e.meta.elements.length,this._options=t,this._mode="materials",this._opacity=1,this._clipping=null,this._picking=!1,this._pickBounds=!0,this._instanceDetail=!0,this._pickFrustum=null,this._textures=new Map,this._userHidden=new Uint8Array(this.elementCount),this._unassignedHidden=!1,this._elementLayers=new Map,this._highlightedElements=[],this._elementTints=new Map,this._annotationSheet=null,this._hiddenAnnotationModels=new Set,this.slotUniforms={slotInfo:{value:null},slotState:{value:null}},this._load(e)}get data(){return this._data}setData(e){if(e===this._data)return;let{count:t}=e.meta.instances;if(t>this._slotLimit())throw new Pi(t,this._slotLimit());this._unload(),this._load(e),this._applyMode(),this._applyClipping(),this._changed("visibility")}_slotLimit(){let{maxTextureSize:e=1/0,slotLimit:t=1/0}=this._options;return Math.min(2**24-1,ts*e,t)}_load(e){let{meta:t}=e,n=t.instances,s=n.count,r=e.view(n.geometry),o=e.view(n.material),a=e.view(n.matrix),l=t.points,c=l?.count??0,h=t.lines,u=h?.count??0,d=t.annotations??[],f=this._options.annotationLayouts??[],p=s+c+u+f.length;if(this._data=e,this.pointOffset=s,this.lineOffset=s+c,this.annotationOffset=s+c+u,this._annotations=d,this._annotationLayouts=f,this._elements=t.elements,this._meta=t,this._elementOf=new Int32Array(p),this._elementOf.set(e.view(n.element)),this._bucketOf=new Uint32Array(s),this._visible=new Uint8Array(p).fill(1),this._layers=new Map,this._layerHides=new Uint8Array(p),this._inactive=new Uint8Array(p),this._highlight=new Uint8Array(p),this._highlighted=[],this._tint=new Map,this._boxes=new Float32Array(this.annotationOffset*6),this._minPixels=0,this._viewHeight=1,this.visibleCost=0,this._buckets=this._createBuckets(t,o,!!this._options.noHideBranch),c){this._elementOf.set(e.view(l.element),s),this._pointMaterials=e.view(l.material).slice();let _=e.view(l.geometry),g=e.view(l.matrix),m=this._boxes.subarray(s*6);for(let v=0;v<c;v++)Vh(g,v,t.geometries[_[v]].bbox,m)}if(u){this._elementOf.set(e.view(h.element),s+c),this._lineMaterials=e.view(h.material).slice();let _=e.view(h.geometry),g=e.view(h.matrix),m=this._boxes.subarray((s+c)*6);for(let v=0;v<u;v++)Vh(g,v,t.geometries[_[v]].bbox,m)}for(let _=0;_<f.length;_++)this._elementOf[this.annotationOffset+_]=d[_].element;this._indexElements();for(let _=0;_<s;_++){let g=t.geometries[r[_]];if(!g)throw new Qe(`Instance ${_} references missing geometry ${r[_]}.`);Vh(a,_,g.bbox,this._boxes)}this._build(e,r,a,this._options,this._slotLimit()),this._restore();for(let _=0;_<s;_++)this._applyColor(_),this._draw(_);this._flush()}_restore(){for(let e=0;e<this._visible.length;e++){let t=this._elementOf[e];this._visible[e]=(t<0?this._unassignedHidden:this._userHidden[t])?0:1}for(let[e,t]of this._elementLayers){let n=new Uint8Array(this._visible.length);this._layers.set(e,n);for(let s of t)for(let r of this.instancesOf(s))this._setLayerFlag(n,r,!0)}for(let[e,t]of this._elementTints)for(let n of this.instancesOf(e))this._tint.set(n,t);for(let e of this._highlightedElements)for(let t of this.instancesOf(e))this._highlight[t]=1,this._highlighted.push(t)}_unload(){for(let e of this._units)for(let t of[e.mesh,e.lines])t&&(this.root.remove(t),t.geometry.dispose(),t.isInstancedMesh&&t.dispose());for(let e of this._buckets)e.material.dispose(),e.wire.dispose();this.slotUniforms.slotInfo.value.dispose(),this._state.dispose()}elementId(e){return this._checkElement(e),this._elements[e].id}setVisible(e,t){for(let n of e){for(let s of this.instancesOf(n))this._setInstanceVisible(s,t);this._userHidden[n]=t?0:1}this._changed("visibility")}showAll(){this._userHidden.fill(0),this._unassignedHidden=!1;for(let e=0;e<this._visible.length;e++)this._setInstanceVisible(e,!0);this._changed("visibility")}setHiddenElements(e){let t=[...e],n=this._instanceMask(t);this._userHidden.fill(0);for(let s of t)this._userHidden[s]=1;this._unassignedHidden=!1;for(let s=0;s<n.length;s++){let r=n[s]===0;r!==(this._visible[s]===1)&&this._setInstanceVisible(s,r)}this._changed("visibility")}isolate(e){let t=[...e],n=this._instanceMask(t);this._userHidden.fill(1);for(let s of t)this._userHidden[s]=0;this._unassignedHidden=!0;for(let s=0;s<n.length;s++)this._setInstanceVisible(s,n[s]===1);this._changed("visibility")}setHighlighted(e){let t=this._highlighted;this._highlighted=[],this._highlightedElements=[];for(let n of t)this._highlight[n]=0;for(let n of e){for(let s of this.instancesOf(n))this._highlight[s]=1,this._highlighted.push(s);this._highlightedElements.push(n)}for(let n of t)this._applyColor(n);for(let n of this._highlighted)this._applyColor(n);this._changed("appearance")}setTint(e,t){let n=t===null?null:xb(new ke(t));for(let s of e){for(let r of this.instancesOf(s))n?this._tint.set(r,n):this._tint.delete(r),this._applyColor(r);n?this._elementTints.set(s,n):this._elementTints.delete(s)}this._changed("appearance")}setLayerHidden(e,t,n){let s=this._layers.get(e);s||this._layers.set(e,s=new Uint8Array(this._visible.length));let r=this._elementLayers.get(e);r||this._elementLayers.set(e,r=new Set);for(let o of t){for(let a of this.instancesOf(o))this._setLayerFlag(s,a,n);n?r.add(o):r.delete(o)}this._changed("visibility")}clearLayer(e){let t=this._layers.get(e);if(t){for(let n=0;n<t.length;n++)this._setLayerFlag(t,n,!1);this._layers.delete(e),this._elementLayers.delete(e),this._changed("visibility")}}replaceLayerHidden(e,t,n){let s=!1;if(n!==void 0){let a=new Set(n);s=a.size!==this._hiddenAnnotationModels.size||[...a].some(l=>!this._hiddenAnnotationModels.has(l)),s&&(this._hiddenAnnotationModels=a)}if(!t.length){this._layers.has(e)?this.clearLayer(e):s&&this._changed("visibility");return}let r=this._instanceMask(t),o=this._layers.get(e);o||this._layers.set(e,o=new Uint8Array(this._visible.length)),this._elementLayers.set(e,new Set(t));for(let a=0;a<r.length;a++)this._setLayerFlag(o,a,r[a]===1);this._changed("visibility")}setFamilyInstances(e,t){let n=new Set(t);for(let s of e){let r=n.has(s)?0:1;this._inactive[s]!==r&&(this._inactive[s]=r,this._draw(s))}this._changed("visibility")}_instanceMask(e){let t=new Uint8Array(this._visible.length);for(let n of e)for(let s of this.instancesOf(n))t[s]=1;return t}visibilityState(){return this._visible.map((e,t)=>this.isInstanceVisible(t)?1:0)}instancesOf(e){return this._checkElement(e),this._elementInstances.subarray(this._elementStart[e],this._elementStart[e+1])}isVisible(e){this._checkElement(e);for(let t=this._elementStart[e];t<this._elementStart[e+1];t++)if(this.isInstanceVisible(this._elementInstances[t]))return!0;return!1}setAnnotationSheet(e){this._annotationSheet=e}isAnnotationVisible(e){if(!this._shown(this.annotationOffset+e))return!1;let{sheet:t,modelKey:n}=this._annotations[e];return this._hiddenAnnotationModels.has(n)?!1:this._annotationSheet==null||t==null||t===this._annotationSheet}get instanceCount(){return this._slotOf.length}isInstanceVisible(e){return e<this.annotationOffset?this._shown(e):this.isAnnotationVisible(e-this.annotationOffset)}get slotCount(){return this._slotInstance.length}instance(e){let t=this._slotOf[e];return t===Yr?{mesh:null,element:this._elementOf[e],slot:-1}:{mesh:this._units[this._slotUnit[t]].mesh,element:this._elementOf[e],slot:t}}instanceColor(e,t=new ke){let n=this._slotOf[e],[s,r,o]=n===Yr?this._colorOf(e):this._state.image.data.subarray(n*4,n*4+3);return t.setRGB(s/255,r/255,o/255,xt)}instanceColorOverride(e,t){let n=this._colorOverride(e);return n?(t.setRGB(n[0]/255,n[1]/255,n[2]/255,xt),!0):!1}slotElement(e){return this._elementOf[this._slotInstance[e]]}slotInstance(e){return this._slotInstance[e]}withMaterial(e,t,{pickCamera:n=null,section:s=!1}={}){if(this._picking=!s,n&&this._pickBounds&&this._units.length>this._chunkCount){this._pickFrustum=Lh(n,this._planes);let{x:r,y:o,z:a}=n.position;this._pickViewPadding=gl*(Math.abs(r)+Math.abs(o)+Math.abs(a))}for(let r of this._units)r.mesh.material=e,s?(r.mesh.visible=(r.mesh.visible||!!r.lines?.visible)&&r.bucket.material.opacity>0,r.lines&&(r.lines.visible=!1)):this._showUnit(r);if(!s)for(let r of this._compactCells)this._cellAttributes(r,!1);try{return t()}finally{this._picking=!1,this._pickFrustum=null;for(let r of this._units)r.mesh.material=r.bucket.material,this._showUnit(r);for(let r of this._cut)r.mesh.visible=!1,r.lines&&(r.lines.visible=!1);if(!s)for(let r of this._compactCells)this._cellAttributes(r,!0)}}elementBox(e,t=new ct){this._checkElement(e),t.makeEmpty();for(let n=this._elementStart[e];n<this._elementStart[e+1];n++)this._expandBox(t,this._elementInstances[n]);return t}visibleBox(){let e=new ct;for(let t=0;t<this.annotationOffset;t++)this._shown(t)&&this._expandBox(e,t);for(let t=this.annotationOffset;t<this._visible.length;t++)this.isAnnotationVisible(t-this.annotationOffset)&&this._expandBox(e,t);return e}setDisplayMode(e){if(!Wh.includes(e))throw new Error(`Unknown display mode '${e}'.`);let t=e==="white"!=(this._mode==="white");if(this._mode=e,this._applyMode(),t)for(let n=0;n<this._slotOf.length;n++)this._applyColor(n);this._changed("appearance")}_applyMode(){let e=this._mode;for(let t of this._buckets){let n=e==="textures"&&t.texture!==null?this._texture(t.texture):null;for(let s of[t.material,t.wire])s.map!==n&&(s.map=n,s.needsUpdate=!0)}e==="wireframe"&&this._buildLines();for(let t of this._units)this._showUnit(t)}setOpacity(e){if(!(e>=0&&e<=1))throw new RangeError(`Opacity must be within 0..1, got ${e}.`);this._opacity=e;for(let t of this._buckets)this._applyOpacity(t);this._changed("appearance")}get opacity(){return this._opacity}setDetail(e,t=1){this._minPixels=e,this._viewHeight=t;for(let s of this._cut)this._showUnit(s);this._cut.length=0;for(let s of this._detailCells)s.detailCount=null;this._detailCells.length=0;for(let s of this._compactCells)this._cellAttributes(s,!1);this._compactCells.length=0;let n=this._unitScale;this._unitScale=null,!(!(e>0)||!n)&&(this._cutInView=0,this._cutFrame=null,this._units.forEach((s,r)=>{if(!(!(n[r]>=0)||s.shown===0)){if(s.dirty&&this._span(s),s.cell&&this._detailUsesInstances){if(s.detailHigh>=e&&this._detailCell(s,e))return}else if(this._slotRadius[s.slotBase+s.first]*n[r]>=e)return;s.mesh.visible=!1,s.lines&&(s.lines.visible=!1),this._cut.push(s),this._cutInView+=Gh(s,s.first,s.last+1)}}))}_detailCell(e,t){if(e.detailLow>=t)return e.detailCount=Math.min(e.detailEnd,e.last+1),this._detailCells.push(e),!0;let{slotBase:n,last:s}=e,r=this._detailIndices,o=0,a=!1,l=!1;for(let d=0;d<=s;d++){let f=this._pixels[n+d];f<0||(f<t?a=!0:(r[o++]=d,l||(l=a)))}if(!o)return!1;if(e.detailCount=l?o:r[o-1]+1,this._detailCells.push(e),!l)return!0;let c=e.compact??(e.compact=this._compactCell(e.n)),h=c.buffer.array,u=o>c.count;for(let d=0;d<o;d++){let f=d*ml,p=n+r[d];if(d<c.count&&h[f+16]===p)continue;let _=r[d]*12;for(let g=0;g<4;g++)for(let m=0;m<3;m++)h[f+g*4+m]=e.matrices[_+g*3+m];h[f+15]=1,h[f+16]=p,u=!0}return c.count=o,u&&(c.buffer.clearUpdateRanges(),c.buffer.addUpdateRange(0,o*ml),c.buffer.needsUpdate=!0),this._cellAttributes(e,!0),this._compactCells.push(e),!0}_compactCell(e){let t=new Er(new Float32Array(e*ml),ml);return t.setUsage(Or),this._detailBytes+=t.array.byteLength,{buffer:t,count:0,matrix:new Ps(t,16,0),slots:new Ps(t,1,16)}}_cellAttributes(e,t){let n=t?e.compact.matrix:e.matrixAttribute;e.mesh.instanceMatrix=n,e.lines&&(e.lines.instanceMatrix=n),e.mesh.geometry.setAttribute("slotBase",t?e.compact.slots:e.slotAttribute)}get totalCost(){return this._totalCost}detailThreshold(e,t,n,s=!0){if(this.visibleCost=this._totalCost,this._detailUsesInstances=!1,this._totalCost<=n)return 0;this._detailUsesInstances=s&&this._instanceDetail&&this._chunkCount<this._units.length,e.updateMatrixWorld();let r=Lh(e,this._planes),o=Nh(e,t,this._detailView),a=this._pixels,l=this._detailBins.fill(0),c=this._state.image.data,h=this._boxes,u=this._unitScale=new Float64Array(this._units.length).fill(-1),d=0;for(let f=0;f<this._units.length;f++){let p=this._units[f],_=p.sphere;if(p.shown===0||Dh(r,_[0],_[1],_[2],_[3]))continue;let g=dp(o,_),m=o[7]?g>0?o[6]/g:1/0:o[6];u[f]=m;let v=p.cell&&this._detailUsesInstances,w=v&&!Xf(r,_[0],_[1],_[2],_[3]+p.pickPadding),S=p.slotBase+p.n,b=-1;if(v){let A=this._slotRadius[p.slotBase],N=this._slotRadius[S-1],U=g+_[3],I=Math.abs(o[3])*_[4]+Math.abs(o[4])*_[5]+Math.abs(o[5])*_[6],F=U-I-A,V=U+I-N,G=Math.fround(o[7]?F>0?A*o[6]/F:1/0:A*m),H=Math.fround(o[7]?V>0?N*o[6]/V:1/0:N*m);Gs(H)===Gs(G)&&(b=G)}if(b>=0&&!w){p.detailLow=p.detailHigh=b,p.detailEnd=p.n;let A=this._slotCost[p.slotBase]*p.shown;l[Gs(b)]+=A,d+=A;continue}let y=0,x=1/0,M=-1,R=0;for(let A=p.slotBase;A<S;A++){if(c[A*4+3]===0){v&&(a[A]=-1);continue}let N=this._slotRadius[A],U=m;if(v){let V=this._slotInstance[A]*6,G=(h[V]+h[V+3])*.5,H=(h[V+1]+h[V+4])*.5,Y=(h[V+2]+h[V+5])*.5;if(w&&Dh(r,G,H,Y,N+p.pickPadding)){a[A]=-1;continue}if(R=A-p.slotBase+1,b>=0){y++;continue}let D=(G-o[0])*o[3]+(H-o[1])*o[4]+(Y-o[2])*o[5]-N;U=o[7]?D>0?o[6]/D:1/0:o[6]}let I=U===1/0?1/0:Math.fround(N*U);v&&(a[A]=I,x=Math.min(x,I),M=Math.max(M,I));let F=this._slotCost[A];l[Gs(I)]+=F,d+=F}if(v){if(y){x=M=b;let A=y*this._slotCost[p.slotBase];l[Gs(b)]+=A,d+=A}p.detailLow=x,p.detailHigh=M,p.detailEnd=R}}return this.visibleCost=d,qf(l,d,n)}drawStats(){let e=-1/0;for(let r of this._units)e=Math.max(e,r.lastFrame);let t=0,n=this._cutFrame===e?this._cutInView:0,s=0;for(let r of this._units)r.lastFrame===e&&(n+=Gh(r,r.first,Math.max(r.last+1,r.first)),t+=Gh(r,r.first,Math.max(r.end,r.first)),s++);return{drawn:t,inView:n,draws:s}}drawnInstances(e){e.updateMatrixWorld();let t=new bn().setFromProjectionMatrix(new $e().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),n={info:{render:{frame:-1}}},s=new Ot,r=[];for(let o of this._units){let a=this._mode==="wireframe"&&!this._picking?o.lines:o.mesh;if(!(!a?.visible||!t.intersectsSphere(s.set(s.center.fromArray(o.sphere),o.sphere[3])))){a.onBeforeRender(n,null,e,a.geometry,a.material,null);for(let l=o.first;l<o.end;l++){let c=o.cell&&o.mesh.instanceMatrix===o.compact?.matrix?o.compact.slots.getX(l):o.slotBase+l;this._state.image.data[c*4+3]&&r.push(this._slotInstance[c])}}}return r.sort((o,a)=>o-a)}memory(){let e=this._units[this._chunkCount]?.slotBase??this._slotInstance.length;return{gpuBytes:this._mergedBytes+this._instancedBytes+this._lineBytes+this._stateBytes+this._detailBytes,mergedBytes:this._mergedBytes,instancedBytes:this._instancedBytes,stateBytes:this._stateBytes,lineBytes:this._lineBytes,detailBytes:this._detailBytes,detailSourceBytes:(this._slotInstance.length-e)*48,chunks:this._chunkCount,cells:this._units.length-this._chunkCount,mergedInstances:e,instancedInstances:this._slotInstance.length-e,triangles:this._triangles}}setClipping(e,t){this._clipping={planes:e,intersection:t},this._applyClipping(),this._changed("clipping")}_applyClipping(){if(!this._clipping)return;let{planes:e,intersection:t}=this._clipping;for(let n of this._buckets)for(let s of[n.material,n.wire])s.clippingPlanes=e.length>0?e:null,s.clipIntersection=t,s.needsUpdate=!0}_build(e,t,n,s,r){let o=t.length,a=this._meta,l=new Map,c=D=>{let B=l.get(D);if(!B){let $=a.geometries[D],k=e.view($.indices),J=$.uvs?e.view($.uvs):null;B=lp(Wr(e,$),$.q??null,Zf(e,$),k,J),B.drawable=B.indices.length>=3&&B.min.every(Number.isFinite)&&B.max.every(Number.isFinite),l.set(D,B)}return B},h=new Uint8Array(o),u=new Float64Array(o*3),d=new Float32Array(o*3),f=new Uint32Array(o),p=new Float32Array(o),_=new Uint8Array(o),g=new Map,m=this._boxes,v=!!a.familyTypes;for(let D=0;D<o;D++){let B=c(t[D]);if(!B.drawable||!up(m,D))continue;h[D]=v?es:op(n,D,B,u.subarray(D*3,D*3+3)),_[D]=mb(n,D)?1:0,f[D]=B.vertices;for(let J=0;J<3;J++)d[D*3+J]=(m[D*6+J]+m[D*6+3+J])/2;p[D]=Math.hypot(m[D*6+3]-m[D*6],m[D*6+4]-m[D*6+1],m[D*6+5]-m[D*6+2])/2;let $=(t[D]*2+_[D])*this._buckets.length+this._bucketOf[D],k=g.get($);k||g.set($,k=[]),k.push(D)}let S=[...g.keys()].sort((D,B)=>D-B).map(D=>{let B=g.get(D),$=c(t[B[0]]),k=this._buckets[this._bucketOf[B[0]]].texture!==null,J=!v&&[0,1,2].every(j=>($.max[j]-$.min[j])/Fn<=65535),O=$.vertices*((J?12:20)+(k?8:0))+$.indices.length*($.vertices>65535?4:2);return{k:B.length,bytes:O,members:B,textured:k}}),b=s.mergedCap??Oh,y=s.minRepeats??ub;if(S.reduce((D,B)=>D+B.k*B.bytes,0)>b){let D=s.cellExtent==null?np(m,f)*db:this.visibleBox().getSize(new C).length()*s.cellExtent;for(let B of S)B.k<y||(B.leaves=tp(d,B.members,Hh,D),B.cells=B.leaves.length)}let x=ip(S,{cap:b,minRepeats:y,perCell:Hh,maxDraws:fb}),M=new Map,R=new Uint32Array(a.geometries.length),A=[];S.forEach((D,B)=>{if(x[B]){for(let $ of D.leaves)A.push({shape:D,members:Bh($,p)});return}for(let $ of D.members){R[t[$]]++;let k=this._bucketOf[$]*2+(h[$]===es?1:0),J=M.get(k);J||M.set(k,J=[]),J.push($)}});let N=[];for(let D of[...M.keys()].sort((B,$)=>B-$))for(let B of Qf(d,f,M.get(D),s.chunkVertices??Kf))N.push(Bh(B,p));let U=[...N,...A.map(D=>D.members)].reduce((D,B)=>D+B.length,0);if(U>r)throw new Pi(U,r);let I=Math.max(1,Math.ceil(U/ts)),F=new Float32Array(ts*I*4);this._state=new yn(new Uint8Array(ts*I*4),ts,I),this._state.colorSpace=xt,this._state.onUpdate=()=>{this._fullPending=!1,this._pendingRanges=0},this._fullPending=!0,this._pendingRanges=0,this._dirty=new Uint32Array(kh),this._dirtyCount=0;let V=new yn(F,ts,I,ln,$t);V.needsUpdate=!0,V.onUpdate=()=>V.image.data=null,this.slotUniforms.slotInfo.value=V,this.slotUniforms.slotState.value=this._state,this._stateBytes=ts*I*20,this._slotOf=new Uint32Array(this._visible.length).fill(Yr),this._slotInstance=new Uint32Array(U),this._slotUnit=new Uint32Array(U),this._slotRadius=new Float32Array(U),this._slotCost=new Float32Array(U),this._pixels=new Float32Array(U),this._planes=new Float64Array(24),this._detailView=new Float64Array(8),this._frameView=new Float64Array(8),this._frameViewAt=NaN,this._units=[],this._cut=[],this._detailCells=[],this._compactCells=[],this._detailIndices=new Uint16Array(Hh),this._detailBins=new Float64Array(Ph),this._detailBytes=0,this._unitScale=null,this._cutInView=0,this._cutFrame=-1,this._mergedBytes=0,this._instancedBytes=0,this._lineBytes=0;let G={matrices:n,geometryOf:t,mirrored:_,kind:h,origins:u,source:c,textured:!1};this._lineSources=new Map;let H=0;for(let D of N){let B=this._buckets[this._bucketOf[D[0]]];G.textured=B.texture!==null;let $=ap(D,G);for(let k=0;k<D.length;k++){let J=D[k],O=H+k;this._slotOf[J]=O,this._slotInstance[O]=J,this._slotUnit[O]=this._units.length,this._slotRadius[O]=p[J],this._slotCost[O]=($.indexStart[k+1]-$.indexStart[k])/3,F.set($.origins.subarray(k*3,k*3+3),O*4),F[O*4+3]=$.steps[k];let j=t[J];this._lineSources.has(j)||this._lineSources.set(j,c(j).indices.slice()),--R[j]===0&&l.delete(j)}this._units.push(this._chunk(B,D,H,$,_,t)),H+=D.length}this._lineMembers={mirrored:_,geometryOf:t.slice()},this._chunkCount=this._units.length,this._triangles=this._slotCost.reduce((D,B)=>D+B,0);let Y=new Map;for(let{shape:D,members:B}of A){let $=B[0],k=c(t[$]),J=Y.get(D);if(!J){let O=a.geometries[t[$]].bbox;J=this._shape(k,_[$]===1,D.textured);let j=ne=>Math.max(...ne.map(Math.abs)),ee=Math.max(j(k.min),j(k.max));J.pickExtent=ee,J.pickPadding=Math.max(0,...k.min.map((ne,ie)=>O.min[ie]-ne),...k.max.map((ne,ie)=>ne-O.max[ie]))+(k.q?gl*(j(k.q.o)+65535*Math.abs(k.q.s)):0),Y.set(D,J)}for(let O=0;O<B.length;O++){let j=B[O],ee=H+O;this._slotOf[j]=ee,this._slotInstance[ee]=j,this._slotUnit[ee]=this._units.length,this._slotRadius[ee]=p[j],this._slotCost[ee]=J.triangles*pb,F.set(k.q?k.q.o:[0,0,0],ee*4),F[ee*4+3]=k.q?k.q.s:1}this._triangles+=J.triangles*B.length,this._units.push(this._cell(this._buckets[this._bucketOf[$]],B,H,J,n)),H+=B.length}this._totalCost=this._slotCost.reduce((D,B)=>D+B,0)}_shape(e,t,n){let s=e.vertices,r=e.q?new Uint16Array(s*4):new Float32Array(s*4);for(let h=0;h<s;h++)for(let u=0;u<3;u++)r[h*4+u]=e.positions[h*3+u];let o=e.oct?e.oct.slice():null;if(!o){let h=pl(e);o=new Int16Array(s*2);for(let u=0;u<s;u++)Qi(o,u*2,h[u*3],h[u*3+1],h[u*3+2])}let a=n?new Float32Array(s*2):null;a&&e.uvs&&a.set(e.uvs);let l=e.indices,c=fl(s,l.length);for(let h=0;h<l.length;h+=3)c[h]=l[h],c[h+1]=l[h+(t?2:1)],c[h+2]=l[h+(t?1:2)];return this._instancedBytes+=r.byteLength+o.byteLength+(a?.byteLength??0)+c.byteLength,{q:On(r,4),normal:On(o,2,!0),uv:a&&On(a,2),index:new wt(c,1),triangles:l.length/3}}_cell(e,t,n,s,r){let o=t.length,a=new mt;a.setAttribute("q",s.q),a.setAttribute("position",s.q),a.setAttribute("normal",s.normal),s.uv&&a.setAttribute("uv",s.uv);let l=On(Float32Array.from({length:o},(g,m)=>n+m),1,!1,ci);a.setAttribute("slotBase",l),a.setIndex(s.index);let c=fp(this._boxes,t),h=new Ot(new C(c[0],c[1],c[2]),c[3]);a.boundingSphere=h;let u=new Si(a,e.material,0),d=new Float32Array(o*16),f=new Float32Array(o*12),p=0;for(let g=0;g<o;g++){let m=t[g]*12;for(let v=0;v<4;v++)for(let w=0;w<3;w++){let S=r[m+v*3+w];d[g*16+v*4+w]=S,f[g*12+v*3+w]=S}d[g*16+15]=1;for(let v=m;v<m+3;v++){let w=Math.abs(r[v])+Math.abs(r[v+3])+Math.abs(r[v+6]),S=w*s.pickExtent+Math.abs(r[v+9]);p=Math.max(p,w*s.pickPadding+gl*S)}}u.instanceMatrix=On(d,16,!1,ci),u.count=o,u.boundingSphere=h,this._instancedBytes+=o*68;let _={bucket:e,mesh:u,lines:null,slotBase:n,n:o,sphere:c,shown:0,first:0,last:-1,end:0,dirty:!1,cell:!0,triangles:s.triangles,lastFrame:-1/0,pickPadding:Math.sqrt(3)*p,detailCount:null,detailLow:1/0,detailHigh:-1,detailEnd:0,compact:null,matrices:f,matrixAttribute:u.instanceMatrix,slotAttribute:l};return u.onBeforeRender=(g,m,v)=>this._range(_,g,v,u),u.visible=!1,this.root.add(u),_}_chunk(e,t,n,s,r,o){let a=new Ns;a.instanceCount=1,a.setAttribute("q",On(s.q,4)),a.setAttribute("normal",On(s.o,2,!0)),s.uv&&a.setAttribute("uv",On(s.uv,2)),a.setAttribute("slotBase",On(new Float32Array([n]),1,!1,ci)),a.setIndex(On(s.index,1));let l=fp(this._boxes,t);a.boundingSphere=new Ot(new C(l[0],l[1],l[2]),l[3]),this._mergedBytes+=s.q.byteLength+s.o.byteLength+(s.uv?.byteLength??0)+s.index.byteLength;let c=new Mt(a,e.material),h={bucket:e,mesh:c,lines:null,slotBase:n,n:t.length,sphere:l,shown:0,first:0,last:-1,end:0,dirty:!1,cell:!1,starts:s.indexStart,vertices:s.q.length/4,f32:s.q instanceof Float32Array,members:t.slice(),lastFrame:-1/0};return c.onBeforeRender=(u,d,f)=>this._range(h,u,f,c),c.visible=!1,this.root.add(c),h}_buildLines(){if(!this._lineSources)return;let{mirrored:e,geometryOf:t}=this._lineMembers;for(let n of this._units){if(n.cell){let h=n.mesh.geometry.index;n.lines=new Si(n.mesh.geometry,n.bucket.wire,0),n.lines.instanceMatrix=n.mesh.instanceMatrix,n.lines.boundingSphere=n.mesh.boundingSphere,n.lines.onBeforeRender=(u,d,f)=>this._range(n,u,f,n.lines),this._lineBytes+=h.count*2*h.array.BYTES_PER_ELEMENT,this.root.add(n.lines);continue}let s=n.starts[n.n],r=fl(n.vertices,s*2),o=0,a=0;for(let h of n.members){let u=this._lineSources.get(t[h]),d=e[h]===1;for(let f=0;f<u.length;f+=3){let p=u[f]+a,_=u[f+(d?2:1)]+a,g=u[f+(d?1:2)]+a;r[o++]=p,r[o++]=_,r[o++]=_,r[o++]=g,r[o++]=g,r[o++]=p}a+=this._meta.geometries[t[h]].positions.n/3}let l=n.mesh.geometry,c=new Ns;c.instanceCount=1;for(let h of["q","normal","uv","slotBase"])l.attributes[h]&&c.setAttribute(h,l.attributes[h]);c.setIndex(On(r,1)),c.boundingSphere=l.boundingSphere,this._lineBytes+=r.byteLength,n.lines=new dn(c,n.bucket.material),n.lines.onBeforeRender=(h,u,d)=>this._range(n,h,d,n.lines),this.root.add(n.lines),n.members=null}this._lineSources=null,this._lineMembers=null}_range(e,t,n,s){e.dirty&&this._span(e);let r=e.last+1;if(this._picking){if(e.cell&&this._pickFrustum){let o=this._state.image.data,a=e.pickPadding+this._pickViewPadding;for(;r>0;){let l=e.slotBase+r-1;if(o[l*4+3]&&!_b(this._pickFrustum,this._boxes,this._slotInstance[l]*6,a))break;r--}}}else if(e.cell&&e.detailCount!==null)r=e.detailCount;else if(this._minPixels>0&&r>e.first){let o=t.info.render.frame;o!==this._frameViewAt&&(Nh(n,this._viewHeight,this._frameView),this._frameViewAt=o);let a=this._frameView,l=dp(a,e.sphere),c=a[7]?l>0?this._minPixels*l/a[6]:0:this._minPixels/a[6];r=Math.min(r,sp(this._slotRadius,e.slotBase+e.first,e.slotBase+r,c)-e.slotBase)}if(e.cell)s.count=Math.max(r,0);else{let o=s.isLineSegments?2:1,[a,l]=rp(e.starts,e.first,r);s.geometry.setDrawRange(a*o,l*o)}this._picking||(e.end=r,e.lastFrame=t.info.render.frame,this._cutFrame===null&&this._minPixels>0&&(this._cutFrame=e.lastFrame))}_span(e){let t=this._state.image.data,n=0;for(;n<e.n&&t[(e.slotBase+n)*4+3]===0;)n++;let s=e.n-1;for(;s>=n&&t[(e.slotBase+s)*4+3]===0;)s--;e.first=n<e.n&&!e.cell?n:0,e.last=n<e.n?s:-1,e.dirty=!1}_showUnit(e){let t=this._mode==="wireframe"&&!this._picking;e.mesh.visible=e.shown>0&&!t&&(!this._picking||e.bucket.opacity>0),e.lines&&(e.lines.visible=e.shown>0&&t)}_createBuckets(e,t,n){let s=new Map,r=[],o=(a,l)=>{let c=s.get(a);if(!c){let h=e.materials[a];if(!h)throw new Qe(`Instance ${l} references missing material ${a}.`);let u=d=>hp(new vr({side:Yt,...d}),this.slotUniforms,n,!!e.familyTypes);c={index:r.length,bytes:h.color.map(d=>Math.round(d*255)),opacity:h.opacity,texture:h.texture??null,material:u(),wire:u({wireframe:!0})},e.familyTypes&&(c.material.polygonOffset=!0,c.material.polygonOffsetUnits=-hb*c.index),this._applyOpacity(c),s.set(a,c),r.push(c)}return c};if(e.familyTypes){this._materialOrder??(this._materialOrder=[...new Set([...t.filter(a=>e.materials[a]),...e.materials.keys()])]);for(let a of this._materialOrder)o(a)}for(let a=0;a<t.length;a++)this._bucketOf[a]=o(t[a],a).index;return r}_indexElements(){let e=new Uint32Array(this.elementCount+1);for(let s of this._elementOf)s>=0&&e[s+1]++;for(let s=0;s<this.elementCount;s++)e[s+1]+=e[s];let t=new Uint32Array(e[this.elementCount]),n=e.slice(0,this.elementCount);this._elementOf.forEach((s,r)=>{s>=0&&(t[n[s]++]=r)}),this._elementStart=e,this._elementInstances=t}_texture(e){let t=this._textures.get(e);if(!t){let n=this._meta.textures[e],s=new Image;t=new qt(s),t.colorSpace=xt,t.wrapS=t.wrapT=Ms,t.repeat.set(1/n.sx,1/n.sy),s.onload=()=>{t.needsUpdate=!0,this._changed("appearance")},s.src=`data:${n.mime};base64,${n.data}`,this._textures.set(e,t)}return t}_applyOpacity(e){let t=e.opacity*this._opacity,n=t<1;for(let s of[e.material,e.wire])s.transparent!==n&&(s.needsUpdate=!0),s.opacity=t,s.transparent=n,s.depthWrite=!n}_colorOverride(e){return this._highlight[e]?lb:this._tint.get(e)??(this._mode==="white"?cb:null)}_colorOf(e){let t=this._colorOverride(e);if(t)return t;if(e>=this._bucketOf.length){let n=this._pointMaterials[e-this._bucketOf.length];return this._meta.materials[n].color.map(s=>Math.round(s*255))}return this._buckets[this._bucketOf[e]].bytes}_applyColor(e){let t=this._slotOf[e];if(t===Yr)return;let n=this._state.image.data;n.set(this._colorOf(e),t*4),n[t*4+3]&&(n[t*4+3]=this._shownAlpha(e)),this._markDirty(t)}_shownAlpha(e){return this._meta.familyTypes&&this._colorOverride(e)?254:255}_setInstanceVisible(e,t){this._visible[e]=t?1:0,this._draw(e)}_setLayerFlag(e,t,n){e[t]!==(n?1:0)&&(e[t]=n?1:0,this._layerHides[t]+=n?1:-1,this._draw(t))}_shown(e){return this._visible[e]===1&&this._layerHides[e]===0&&this._inactive[e]===0}_draw(e){let t=this._slotOf[e];if(t===Yr)return;let n=this._shown(e)?this._shownAlpha(e):0,s=this._state.image.data;if(s[t*4+3]===n)return;s[t*4+3]=n,this._markDirty(t);let r=this._units[this._slotUnit[t]];r.shown+=n?1:-1,r.dirty=!0,this._showUnit(r)}_markDirty(e){this._dirtyCount<kh&&(this._dirty[this._dirtyCount]=e),this._dirtyCount++}_flush(){let e=this._dirtyCount;if(e===0)return;this._dirtyCount=0;let t=this._state;if(this._fullPending||this._pendingRanges+e>kh)t.clearUpdateRanges(),this._fullPending=!0;else{for(let n=0;n<e;n++)t.addUpdateRange(this._dirty[n]*4,4);this._pendingRanges+=e}t.needsUpdate=!0}_checkElement(e){if(!Number.isInteger(e)||e<0||e>=this.elementCount)throw new RangeError(`Element index ${e} is out of range 0..${this.elementCount-1}.`)}_expandBox(e,t){if(this._inactive[t])return;if(t>=this.annotationOffset){e.union(this._annotationLayouts[t-this.annotationOffset].box);return}if(!up(this._boxes,t))return;let n=this._boxes,s=t*6;e.min.set(Math.min(e.min.x,n[s]),Math.min(e.min.y,n[s+1]),Math.min(e.min.z,n[s+2])),e.max.set(Math.max(e.max.x,n[s+3]),Math.max(e.max.y,n[s+4]),Math.max(e.max.z,n[s+5]))}_changed(e){this._flush(),this.root.dispatchEvent({type:"change",detail:{kind:e}})}};function Gh(i,e,t){return t<=e?0:i.cell?(t-e)*i.triangles:(i.starts[t]-i.starts[e])/3}function dp(i,e){return(e[0]-i[0])*i[3]+(e[1]-i[1])*i[4]+(e[2]-i[2])*i[5]-e[3]}function fp(i,e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let a of e)for(let l=0;l<3;l++)t[l]=Math.min(t[l],i[a*6+l]),n[l]=Math.max(n[l],i[a*6+3+l]);let s=(n[0]-t[0])/2,r=(n[1]-t[1])/2,o=(n[2]-t[2])/2;return Float64Array.of((t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,Math.hypot(s,r,o),s,r,o)}function vb(i,{elements:e}){let{meta:t}=i,n=new Map(t.elements.map((p,_)=>[p.id,_])),s=[],r=0,o=(p,_)=>{let g={o:r,n:p.length,t:_};return s.push([r,p]),r+=Math.ceil(p.byteLength/4)*4,g},a=[],l=[];for(let{id:p,meshes:_}of e){let g=n.get(p);if(g===void 0)throw new Error(`The family program names the unknown element ${p}.`);for(let m of _){let v=t.familyTypes.program.materials[m.material>0?m.material:0];if(v===void 0)throw new Error(`The family program names the unknown material ${m.material}.`);let w=m.positions.map((M,R)=>M-t.rtcOffset[R%3]),S=[1/0,1/0,1/0],b=[-1/0,-1/0,-1/0];for(let M=0;M<w.length;M++)S[M%3]=Math.min(S[M%3],w[M]),b[M%3]=Math.max(b[M%3],w[M]);let y=w.length/3,x=new Int16Array(y*2);for(let M=0;M<y;M++)Qi(x,M*2,...m.normals.subarray(M*3,M*3+3));a.push({positions:o(Float32Array.from(w,(M,R)=>M-S[R%3]),"f32"),indices:y>65536?o(m.indices,"u32"):o(Uint16Array.from(m.indices),"u16"),normals:o(x,"i16"),uvs:null,bbox:{min:[0,0,0],max:b.map((M,R)=>M-S[R])}}),l.push([v,g,S])}}let c=l.length,h=new Float32Array(c*12);l.forEach(([,,p],_)=>h.set([1,0,0,0,1,0,0,0,1,...p],_*12));let u={count:c,geometry:o(Uint32Array.from(l,(p,_)=>_),"u32"),material:o(Uint32Array.from(l,([p])=>p),"u32"),element:o(Int32Array.from(l,([,p])=>p),"i32"),matrix:o(h,"f32")},d=new ArrayBuffer(r);for(let[p,_]of s)new _.constructor(d,p,_.length).set(_);let f=p=>new(dl(p,r))(d,p.o,p.n);return{meta:{...t,geometries:a,instances:u},view:f,readView:f,releaseBinary(){},props:i.props}}function pp(i,e=document){let t,n,s,r=async()=>{try{n=await globalThis.familyTypeProgram(e.getElementById("ioviewer-family-program").textContent)}catch(o){s=o}};return{base:i,start:()=>t??(t=r()),build(o){try{if(s)throw s;let a=n.compute(o);if(a.refusal)return{refusal:a.refusal};let l=i.meta.familyTypes.program.maxVertices;if(l!==void 0){for(let{meshes:c}of a.elements)for(let{positions:h}of c)if(l-=h.length/3,l<0)return{refusal:{code:"too-large",detail:""}}}return{data:vb(i,a)}}catch(a){return console.error(a),{refusal:{code:"failed",detail:a.message}}}}}}var _l=class{constructor(e){this.root=new Pt,this._materials=[];let t=e.meta.points;if(this.count=t?.count??0,!this.count)return;let n=e.view(t.geometry),s=e.view(t.material),r=e.view(t.matrix);for(let o=0;o<this.count;o++){let a=e.meta.geometries[n[o]];if(!a||a.kind!=="points")throw new Qe(`Point instance ${o} references a geometry that is not points.`);let l=Ws(e,a),c=new mt;if(c.setAttribute("position",new wt(l,3)),a.intensities){let p=e.view(a.intensities);if(p.length*3!==l.length)throw new Qe(`Point geometry ${n[o]} intensities do not match its positions.`);c.setAttribute("intensity",new wt(p.slice(),1,!0))}let h=e.meta.materials[s[o]],u=!1;if(a.colors){let p=e.view(a.colors);if(p.length!==l.length)throw new Qe(`Point geometry ${n[o]} colors do not match its positions.`);let _=new Float32Array(p.length),g=new ke;for(let m=0;m<p.length;m+=3)g.setRGB(p[m]/255,p[m+1]/255,p[m+2]/255,xt),g.toArray(_,m);c.setAttribute("color",new wt(_,3)),u=!0}let d=new $n({size:2,sizeAttenuation:!1,vertexColors:u,color:u?16777215:new ke().setRGB(...h?.color??[.8,.8,.8],xt)}),f=new Pn(c,d);f.onBeforeRender=(p,_,g,m,v)=>{v!==d&&(v.uniforms.pointIndex.value=o,v.uniforms.pointSize.value=d.opacity>0?d.size:0,v.uniformsNeedUpdate=!0)},f.matrixAutoUpdate=!1,f.matrix.fromArray(yb(r,o)),f.matrixWorldNeedsUpdate=!0,f.frustumCulled=!0,c.computeBoundingSphere(),this.root.add(f),this._materials.push({material:d,color:d.color.clone(),opacity:h?.opacity??1,vertexColors:u})}}syncVisibility(e){let t=e.pointOffset??e.instanceCount-this.count;for(let[n,s]of this.root.children.entries())s.visible=e.isInstanceVisible(t+n)}syncAppearance(e){let t=e.pointOffset??e.instanceCount-this.count;for(let[n,s]of this._materials.entries()){let{material:r}=s,o=e.instanceColorOverride(t+n,r.color);o||r.color.copy(s.color);let a=s.vertexColors&&!o,l=e.opacity*s.opacity,c=l<1;(r.vertexColors!==a||r.transparent!==c)&&(r.needsUpdate=!0),r.vertexColors=a,r.opacity=l,r.transparent=c,r.depthWrite=!c}}setClipping(e,t=!1){this.clippingPlanes=e.length>0?e:null,this.clipIntersection=t;for(let{material:n}of this._materials)n.clippingPlanes=this.clippingPlanes,n.clipIntersection=t}withPickMaterial(e,t){e.clippingPlanes=this.clippingPlanes,e.clipIntersection=this.clipIntersection;for(let n of this.root.children)n.material=e;try{t()}finally{for(let[n,s]of this.root.children.entries())s.material=this._materials[n].material}}position(e,t,n){let s=this.root.children[e];return n.fromBufferAttribute(s.geometry.attributes.position,t).applyMatrix4(s.matrixWorld)}};function yb(i,e){let t=e*12;return[i[t],i[t+1],i[t+2],0,i[t+3],i[t+4],i[t+5],0,i[t+6],i[t+7],i[t+8],0,i[t+9],i[t+10],i[t+11],1]}var Xh=2048,bb=524288,qh=[245,158,11],Yh=[235,235,237],Mb=`
#include <common>
attribute float lineSlot;
uniform sampler2D lineState;
varying vec4 vColor;
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
  int slot = int(lineSlot + 0.5);
  vec4 state = texelFetch(lineState, ivec2(slot & 2047, slot >> 11), 0);
  vColor = state;
  vec3 transformed = position;
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  if (state.a == 0.0) gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}`,Sb=`
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
uniform float opacity;
uniform float lightBg;
varying vec4 vColor;
void main() {
  #include <clipping_planes_fragment>
  #include <logdepthbuf_fragment>
  vec3 c = vColor.rgb;
  // AutoCAD-style ACI 7 adaptive contrast when switching between dark CAD and light paper backgrounds.
  if (lightBg > 0.5 && c.r > 0.90 && c.g > 0.90 && c.b > 0.90) {
    c = vec3(0.07, 0.09, 0.14);
  } else if (lightBg < 0.5 && c.r < 0.08 && c.g < 0.08 && c.b < 0.08) {
    c = vec3(0.95, 0.96, 0.98);
  }
  gl_FragColor = vec4(c, opacity * vColor.a);
}`,xl=class{constructor(e){this.root=new Pt;let t=e.meta.lines;if(this.count=t?.count??0,this.clippingPlanes=null,this.clipIntersection=!1,this._lightBg=!1,!this.count)return;let n=e.view(t.geometry),s=e.view(t.material),r=e.view(t.matrix),o=Math.ceil(this.count/Xh);this._stateData=new Uint8Array(Xh*o*4),this._state=new yn(this._stateData,Xh,o,ln),this._state.colorSpace=xt,this._state.minFilter=Tt,this._state.magFilter=Tt,this._state.generateMipmaps=!1,this._alpha=new Uint8Array(this.count),this._baseColors=new Array(this.count);for(let p=0;p<this.count;p++){let _=e.meta.materials[s[p]],g=_?.color??[.85,.85,.85];this._baseColors[p]=[Math.round(g[0]*255),Math.round(g[1]*255),Math.round(g[2]*255)];let m=p*4;this._stateData[m]=this._baseColors[p][0],this._stateData[m+1]=this._baseColors[p][1],this._stateData[m+2]=this._baseColors[p][2],this._alpha[p]=Math.round((_?.opacity??1)*255),this._stateData[m+3]=this._alpha[p]}this._state.needsUpdate=!0,this._uniforms={lineState:{value:this._state},opacity:{value:1},lightBg:{value:0}};let a=p=>new Ht({vertexShader:Mb,fragmentShader:Sb,uniforms:this._uniforms,transparent:p,depthWrite:!p,clipping:!0});this._material=a(!1),this._blended=a(!0);let l=new Map,c=new Map,h=p=>{if(!l.has(p)){let _=e.meta.geometries[p];if(!_||_.kind!=="lines")throw new Qe(`Line instance references a geometry (${p}) that is not lines.`);l.set(p,Ws(e,_)),c.set(p,e.view(_.indices))}return{positions:l.get(p),indices:c.get(p)}},u={verts:[],slots:[],material:this._material},d={verts:[],slots:[],material:this._blended},f=({verts:p,slots:_,material:g})=>{if(p.length===0)return;let m=new mt;m.setAttribute("position",new wt(new Float32Array(p),3)),m.setAttribute("lineSlot",new wt(new Float32Array(_),1)),m.computeBoundingSphere();let v=new dn(m,g);v.frustumCulled=!1,this.root.add(v),p.length=0,_.length=0};for(let p=0;p<this.count;p++){let{positions:_,indices:g}=h(n[p]),m=p*12,v=r[m],w=r[m+1],S=r[m+2],b=r[m+3],y=r[m+4],x=r[m+5],M=r[m+6],R=r[m+7],A=r[m+8],N=r[m+9],U=r[m+10],I=r[m+11],F=g.length-g.length%2,V=this._alpha[p]===255?u:d,{verts:G,slots:H}=V;H.length+F>bb&&f(V);for(let Y=0;Y<F;Y++){let D=g[Y]*3,B=_[D],$=_[D+1],k=_[D+2];G.push(v*B+b*$+M*k+N,w*B+y*$+R*k+U,S*B+x*$+A*k+I),H.push(p)}}f(u),f(d)}setLightBackground(e){this._lightBg=!!e,this._uniforms&&(this._uniforms.lightBg.value=this._lightBg?1:0)}syncVisibility(e){if(!this.count)return;let t=e.lineOffset??e.instanceCount-this.count;for(let n=0;n<this.count;n++)this._stateData[n*4+3]=e.isInstanceVisible(t+n)?this._alpha[n]:0;this._state.needsUpdate=!0}syncAppearance(e){if(!this.count)return;let t=e.lineOffset??e.instanceCount-this.count,n=e._mode==="white",s=new ke;for(let a=0;a<this.count;a++){let l=a*4,c=t+a;if(e._highlight[c])this._stateData[l]=qh[0],this._stateData[l+1]=qh[1],this._stateData[l+2]=qh[2];else if(e.instanceColorOverride(c,s)){let h=s.getHex(xt);this._stateData[l]=h>>16&255,this._stateData[l+1]=h>>8&255,this._stateData[l+2]=h&255}else if(n)this._stateData[l]=Yh[0],this._stateData[l+1]=Yh[1],this._stateData[l+2]=Yh[2];else{let h=this._baseColors[a];this._stateData[l]=h[0],this._stateData[l+1]=h[1],this._stateData[l+2]=h[2]}}this._state.needsUpdate=!0;let r=e._opacity??1;this._uniforms.opacity.value=r;let o=r<1;this._material.transparent!==o&&(this._material.transparent=o,this._material.needsUpdate=!0)}setClipping(e,t=!1){if(this.clippingPlanes=e.length>0?e:null,this.clipIntersection=t,!!this.count)for(let n of[this._material,this._blended])n.clippingPlanes=this.clippingPlanes,n.clipIntersection=t}withPickMaterial(e,t){let n=this._blendedPickMaterial(e);for(let o of[e,n])o.clippingPlanes=this.clippingPlanes,o.clipIntersection=this.clipIntersection,o.blending=ui,o.uniforms?.lineState&&(o.uniforms.lineState.value=this._state);e.transparent=this._material.transparent,n.transparent=!0;let s=new Map([[this._material,e],[this._blended,n]]),r=this.root.children.map(o=>o.material);this.root.children.forEach((o,a)=>{o.material=s.get(r[a])??e});try{t()}finally{this.root.children.forEach((o,a)=>{o.material=r[a]})}}_blendedPickMaterial(e){this._blendedPick??(this._blendedPick=new WeakMap);let t=this._blendedPick.get(e);return t||(t=e.clone(),this._blendedPick.set(e,t)),t}};var $h=["en","ru","es","de","fr","pt","it","ja","ko","zh-Hans","zh-Hant"];function Xs(i){if(!(typeof i!="string"||!i))try{let e=new Intl.Locale(i),t=e.language==="zh"?`zh-${e.maximize().script}`:e.language;return $h.includes(t)?t:void 0}catch(e){if(!(e instanceof RangeError))throw e;return}}function mp(i=[]){return i.map(Xs).find(Boolean)??"en"}function gp(i){let e=new Intl.DisplayNames(i,{type:"language"}).of(i),t=new Option(e,i);return t.lang=i,t}function _p(i){try{return globalThis.localStorage?.getItem(i)}catch(e){if(e.name!=="SecurityError")throw e;return null}}function xp(i,e){try{globalThis.localStorage?.setItem(i,e)}catch(t){if(!["SecurityError","QuotaExceededError"].includes(t.name))throw t}}var vp={es:{elements:"Elementos",noGeometry:"Sin geometr\xEDa",contextLost:"Se perdi\xF3 el contexto gr\xE1fico. Recarga la p\xE1gina.",noWebGL:"Se requiere un navegador compatible con WebGL 2",badData:"No se pudieron leer los datos del modelo",tooLarge:"El modelo es demasiado grande: {count} objetos con geometr\xEDa, l\xEDmite de {limit}",selected:"Seleccionados",close:"Cerrar",elementGroup:"Elemento",id:"ID",category:"Categor\xEDa",type:"Tipo",level:"Nivel",sourceId:"ID de origen",link:"V\xEDnculo",panels:"Paneles","panel.model":"Modelo","panel.views":"Vistas","panel.sections":"Secciones","panel.clashes":"Interferencias","panel.bcf":"Temas BCF","bcf.noView":"No hay vistas disponibles","bcf.viewpoint":"Abrir vista {index}","bcf.components":"Componentes sin encontrar: {missing}; ambiguos: {ambiguous}","panel.timeliner":"Cronograma 4D","panel.links":"Archivos vinculados","group.navigation":"Navegaci\xF3n","group.sections":"Secciones","group.measure":"Medici\xF3n","group.display":"Visualizaci\xF3n","group.view":"Vista","tool.orbit":"Girar","tool.pan":"Desplazar","tool.fit":"Encuadrar todo","tool.projection":"Perspectiva / ortogr\xE1fica","tool.plane":"Plano de secci\xF3n","tool.box":"Caja de secci\xF3n","tool.resetSections":"Restablecer secciones","tool.distance":"Distancia","tool.displayMode":"Modo de visualizaci\xF3n","tool.grids":"Ejes de rejilla","tool.opacity":"Transparencia","tool.fullscreen":"Pantalla completa",contextMenu:"Men\xFA contextual","menu.properties":"Propiedades","menu.hide":"Ocultar","menu.isolate":"Aislar","menu.showAll":"Mostrar todo","menu.zoomTo":"Acercar al objeto","menu.sectionBox":"Caja de secci\xF3n alrededor del objeto","menu.copyId":"Copiar ID","menu.fitAll":"Encuadrar todo","menu.resetSections":"Restablecer secciones","menu.unavailable":"No disponible para este modelo",searchPlaceholder:"Buscar por nombre, tipo o ID\u2026",noCategory:"Sin categor\xEDa",noMatches:"Sin coincidencias","filters.title":"Filtros","filters.model":"Modelo de origen","filters.noLevel":"Sin nivel","filters.all":"Todos","filters.clear":"Borrar","filters.isolate":"Aislar coincidencias",idCopied:"ID copiado",copyFailed:"No se pudo copiar el ID",fullscreenUnavailable:"La pantalla completa no est\xE1 disponible","face.front":"Frontal","face.back":"Posterior","face.left":"Izquierda","face.right":"Derecha","face.top":"Superior","face.bottom":"Inferior","cube.title":"Cubo de vistas","cube.up":"Girar hacia arriba","cube.down":"Girar hacia abajo","cube.left":"Girar a la izquierda","cube.right":"Girar a la derecha","cube.home":"Vista inicial","sections.mode":"Modo de secci\xF3n","sections.planes":"Planos","sections.box":"Caja","sections.off":"Desactivado","sections.axis":"Eje","sections.addPlane":"A\xF1adir plano","sections.noPlanes":"Sin planos","sections.rotated":"girado","sections.custom":"Personalizado","sections.position":"Posici\xF3n del plano","sections.flip":"Invertir lado","sections.enabled":"Activado","sections.delete":"Eliminar plano","sections.keepInside":"Mostrar el interior","sections.cutInside":"Recortar el interior","sections.fitSelection":"Ajustar a la selecci\xF3n","sections.showGizmo":"Mostrar manipulador","sections.boxYaw":"Rotaci\xF3n alrededor de Z","sections.fill":"Rellenar caras cortadas","sections.fillUnavailable":"El relleno requiere un b\xFAfer de est\xE9ncil de WebGL","sections.maxPlanes":"M\xE1ximo 6 planos","unit.m":"m","display.materials":"Materiales","display.textures":"Texturas","display.white":"Blanco","display.wireframe":"Estructura al\xE1mbrica","display.background":"Color de fondo","display.backgroundReset":"Restablecer fondo","opacity.label":"Opacidad","opacity.value":"{value} %","views.tour":"Iniciar recorrido","views.stop":"Detener recorrido","clash.New":"Nueva","clash.Active":"Activa","clash.Reviewed":"Revisada","clash.Approved":"Aprobada","clash.Resolved":"Resuelta","task.construct":"Construcci\xF3n","task.demolish":"Demolici\xF3n","task.temporary":"Temporal","player.title":"Reproductor 4D","player.play":"Reproducir","player.pause":"Pausar","player.date":"Fecha del cronograma","player.speed":"Velocidad",truncated:"Se muestran {meshes} de {total} mallas. MaxMeshVertices ha recortado el modelo.",language:"Idioma",auto:"Autom\xE1tico",model3d:"Modelo 3D",retry:"Reintentar descargas",finding:"Buscando el elemento\u2026",streamLod:"{size} MiB \xB7 detalle completo {shown}/{total}",streamMesh:"{size} MiB \xB7 Grupos {visible} \xB7 Refinando {fallback}",streamTiles:"\xC1reas {areas} \xB7 Detalle {shown}/{total} \xB7 {size}/{limit} MiB"},de:{elements:"Elemente",noGeometry:"Keine Geometrie",contextLost:"Der Grafikkontext wurde verloren. Seite neu laden.",noWebGL:"Ein Browser mit WebGL 2 ist erforderlich",badData:"Die Modelldaten konnten nicht gelesen werden",tooLarge:"Das Modell ist zu gro\xDF: {count} Objekte mit Geometrie, maximal {limit}",selected:"Ausgew\xE4hlt",close:"Schlie\xDFen",elementGroup:"Element",id:"ID",category:"Kategorie",type:"Typ",level:"Ebene",sourceId:"Quell-ID",link:"Verkn\xFCpfung",panels:"Bedienfelder","panel.model":"Modell","panel.views":"Ansichten","panel.sections":"Schnitte","panel.clashes":"Kollisionen","panel.bcf":"BCF-Themen","bcf.noView":"Keine Ansicht verf\xFCgbar","bcf.viewpoint":"Ansicht {index} \xF6ffnen","bcf.components":"Fehlende Komponenten: {missing}, mehrdeutige: {ambiguous}","panel.timeliner":"4D-Terminplan","panel.links":"Verkn\xFCpfte Dateien","group.navigation":"Navigation","group.sections":"Schnitte","group.measure":"Messung","group.display":"Darstellung","group.view":"Ansicht","tool.orbit":"Drehen","tool.pan":"Verschieben","tool.fit":"Alles einpassen","tool.projection":"Perspektive / Orthogonal","tool.plane":"Schnittebene","tool.box":"Schnittbox","tool.resetSections":"Schnitte zur\xFCcksetzen","tool.distance":"Abstand","tool.displayMode":"Darstellungsmodus","tool.grids":"Rasterachsen","tool.opacity":"Transparenz","tool.fullscreen":"Vollbild",contextMenu:"Kontextmen\xFC","menu.properties":"Eigenschaften","menu.hide":"Ausblenden","menu.isolate":"Isolieren","menu.showAll":"Alles anzeigen","menu.zoomTo":"Auf Objekt zoomen","menu.sectionBox":"Schnittbox um das Objekt","menu.copyId":"ID kopieren","menu.fitAll":"Alles einpassen","menu.resetSections":"Schnitte zur\xFCcksetzen","menu.unavailable":"F\xFCr dieses Modell nicht verf\xFCgbar",searchPlaceholder:"Nach Name, Typ oder ID suchen\u2026",noCategory:"Ohne Kategorie",noMatches:"Keine Treffer","filters.title":"Filter","filters.model":"Quellmodell","filters.noLevel":"Ohne Ebene","filters.all":"Alle","filters.clear":"Zur\xFCcksetzen","filters.isolate":"Treffer isolieren",idCopied:"ID kopiert",copyFailed:"ID konnte nicht kopiert werden",fullscreenUnavailable:"Vollbild ist nicht verf\xFCgbar","face.front":"Vorne","face.back":"Hinten","face.left":"Links","face.right":"Rechts","face.top":"Oben","face.bottom":"Unten","cube.title":"Ansichtsw\xFCrfel","cube.up":"Nach oben drehen","cube.down":"Nach unten drehen","cube.left":"Nach links drehen","cube.right":"Nach rechts drehen","cube.home":"Ausgangsansicht","sections.mode":"Schnittmodus","sections.planes":"Ebenen","sections.box":"Box","sections.off":"Aus","sections.axis":"Achse","sections.addPlane":"Ebene hinzuf\xFCgen","sections.noPlanes":"Keine Schnittebenen","sections.rotated":"gedreht","sections.custom":"Benutzerdefiniert","sections.position":"Ebenenposition","sections.flip":"Seite wechseln","sections.enabled":"Ein","sections.delete":"Ebene l\xF6schen","sections.keepInside":"Innen anzeigen","sections.cutInside":"Innen ausschneiden","sections.fitSelection":"An Auswahl anpassen","sections.showGizmo":"Manipulator anzeigen","sections.boxYaw":"Drehung um Z","sections.fill":"Schnittfl\xE4chen f\xFCllen","sections.fillUnavailable":"Schnittf\xFCllung erfordert einen WebGL-Stencilpuffer","sections.maxPlanes":"Maximal 6 Ebenen","unit.m":"m","display.materials":"Materialien","display.textures":"Texturen","display.white":"Wei\xDF","display.wireframe":"Drahtmodell","display.background":"Hintergrundfarbe","display.backgroundReset":"Hintergrund zur\xFCcksetzen","opacity.label":"Deckkraft","opacity.value":"{value} %","views.tour":"Rundgang starten","views.stop":"Rundgang stoppen","clash.New":"Neu","clash.Active":"Aktiv","clash.Reviewed":"Gepr\xFCft","clash.Approved":"Genehmigt","clash.Resolved":"Behoben","task.construct":"Bau","task.demolish":"Abbruch","task.temporary":"Tempor\xE4r","player.title":"4D-Wiedergabe","player.play":"Abspielen","player.pause":"Pausieren","player.date":"Terminplandatum","player.speed":"Geschwindigkeit",truncated:"{meshes} von {total} Netzen werden angezeigt. MaxMeshVertices hat das Modell gek\xFCrzt.",language:"Sprache",auto:"Automatisch",model3d:"3D-Modell",retry:"Downloads wiederholen",finding:"Element wird gesucht\u2026",streamLod:"{size} MiB \xB7 volles Detail {shown}/{total}",streamMesh:"{size} MiB \xB7 Cluster {visible} \xB7 Verfeinerung {fallback}",streamTiles:"Bereiche {areas} \xB7 Detail {shown}/{total} \xB7 {size}/{limit} MiB"},fr:{elements:"\xC9l\xE9ments",noGeometry:"Aucune g\xE9om\xE9trie",contextLost:"Le contexte graphique a \xE9t\xE9 perdu. Rechargez la page.",noWebGL:"Un navigateur compatible avec WebGL 2 est n\xE9cessaire",badData:"Impossible de lire les donn\xE9es du mod\xE8le",tooLarge:"Le mod\xE8le est trop volumineux : {count} objets avec g\xE9om\xE9trie, limite de {limit}",selected:"S\xE9lectionn\xE9s",close:"Fermer",elementGroup:"\xC9l\xE9ment",id:"ID",category:"Cat\xE9gorie",type:"Type",level:"Niveau",sourceId:"ID source",link:"Lien",panels:"Panneaux","panel.model":"Mod\xE8le","panel.views":"Vues","panel.sections":"Coupes","panel.clashes":"Conflits","panel.bcf":"Sujets BCF","bcf.noView":"Aucune vue disponible","bcf.viewpoint":"Ouvrir le point de vue {index}","bcf.components":"Composants manquants : {missing}, ambigus : {ambiguous}","panel.timeliner":"Planning 4D","panel.links":"Fichiers li\xE9s","group.navigation":"Navigation","group.sections":"Coupes","group.measure":"Mesure","group.display":"Affichage","group.view":"Vue","tool.orbit":"Orbite","tool.pan":"Panoramique","tool.fit":"Cadrer tout","tool.projection":"Perspective / orthographique","tool.plane":"Plan de coupe","tool.box":"Zone de coupe","tool.resetSections":"R\xE9initialiser les coupes","tool.distance":"Distance","tool.displayMode":"Mode d\u2019affichage","tool.grids":"Axes de quadrillage","tool.opacity":"Transparence","tool.fullscreen":"Plein \xE9cran",contextMenu:"Menu contextuel","menu.properties":"Propri\xE9t\xE9s","menu.hide":"Masquer","menu.isolate":"Isoler","menu.showAll":"Tout afficher","menu.zoomTo":"Zoom sur l\u2019objet","menu.sectionBox":"Zone de coupe autour de l\u2019objet","menu.copyId":"Copier l\u2019ID","menu.fitAll":"Cadrer tout","menu.resetSections":"R\xE9initialiser les coupes","menu.unavailable":"Indisponible pour ce mod\xE8le",searchPlaceholder:"Rechercher par nom, type ou ID\u2026",noCategory:"Sans cat\xE9gorie",noMatches:"Aucun r\xE9sultat","filters.title":"Filtres","filters.model":"Mod\xE8le source","filters.noLevel":"Sans niveau","filters.all":"Tous","filters.clear":"Effacer","filters.isolate":"Isoler les r\xE9sultats",idCopied:"ID copi\xE9",copyFailed:"Impossible de copier l\u2019ID",fullscreenUnavailable:"Le plein \xE9cran est indisponible","face.front":"Avant","face.back":"Arri\xE8re","face.left":"Gauche","face.right":"Droite","face.top":"Dessus","face.bottom":"Dessous","cube.title":"Cube de navigation","cube.up":"Pivoter vers le haut","cube.down":"Pivoter vers le bas","cube.left":"Pivoter \xE0 gauche","cube.right":"Pivoter \xE0 droite","cube.home":"Vue initiale","sections.mode":"Mode de coupe","sections.planes":"Plans","sections.box":"Zone","sections.off":"D\xE9sactiv\xE9","sections.axis":"Axe","sections.addPlane":"Ajouter un plan","sections.noPlanes":"Aucun plan","sections.rotated":"pivot\xE9","sections.custom":"Personnalis\xE9","sections.position":"Position du plan","sections.flip":"Inverser le c\xF4t\xE9","sections.enabled":"Activ\xE9","sections.delete":"Supprimer le plan","sections.keepInside":"Afficher l\u2019int\xE9rieur","sections.cutInside":"D\xE9couper l\u2019int\xE9rieur","sections.fitSelection":"Ajuster \xE0 la s\xE9lection","sections.showGizmo":"Afficher le manipulateur","sections.boxYaw":"Rotation autour de Z","sections.fill":"Remplir les faces coup\xE9es","sections.fillUnavailable":"Le remplissage n\xE9cessite un tampon de stencil WebGL","sections.maxPlanes":"6 plans maximum","unit.m":"m","display.materials":"Mat\xE9riaux","display.textures":"Textures","display.white":"Blanc","display.wireframe":"Filaire","display.background":"Couleur de fond","display.backgroundReset":"R\xE9initialiser le fond","opacity.label":"Opacit\xE9","opacity.value":"{value} %","views.tour":"D\xE9marrer la visite","views.stop":"Arr\xEAter la visite","clash.New":"Nouveau","clash.Active":"Actif","clash.Reviewed":"Examin\xE9","clash.Approved":"Approuv\xE9","clash.Resolved":"R\xE9solu","task.construct":"Construction","task.demolish":"D\xE9molition","task.temporary":"Temporaire","player.title":"Lecteur 4D","player.play":"Lire","player.pause":"Mettre en pause","player.date":"Date du planning","player.speed":"Vitesse",truncated:"{meshes} maillages sur {total} sont affich\xE9s. MaxMeshVertices a tronqu\xE9 le mod\xE8le.",language:"Langue",auto:"Automatique",model3d:"Mod\xE8le 3D",retry:"Relancer les t\xE9l\xE9chargements",finding:"Recherche de l\u2019\xE9l\xE9ment\u2026",streamLod:"{size} Mio \xB7 d\xE9tail complet {shown}/{total}",streamMesh:"{size} Mio \xB7 Groupes {visible} \xB7 Affinage {fallback}",streamTiles:"Zones {areas} \xB7 D\xE9tail {shown}/{total} \xB7 {size}/{limit} Mio"},pt:{elements:"Elementos",noGeometry:"Sem geometria",contextLost:"O contexto gr\xE1fico foi perdido. Recarregue a p\xE1gina.",noWebGL:"\xC9 necess\xE1rio um navegador com WebGL 2",badData:"N\xE3o foi poss\xEDvel ler os dados do modelo",tooLarge:"O modelo \xE9 grande demais: {count} objetos com geometria, limite de {limit}",selected:"Selecionados",close:"Fechar",elementGroup:"Elemento",id:"ID",category:"Categoria",type:"Tipo",level:"N\xEDvel",sourceId:"ID de origem",link:"V\xEDnculo",panels:"Pain\xE9is","panel.model":"Modelo","panel.views":"Vistas","panel.sections":"Cortes","panel.clashes":"Interfer\xEAncias","panel.bcf":"T\xF3picos BCF","bcf.noView":"Nenhuma vista dispon\xEDvel","bcf.viewpoint":"Abrir vista {index}","bcf.components":"Componentes ausentes: {missing}, amb\xEDguos: {ambiguous}","panel.timeliner":"Cronograma 4D","panel.links":"Arquivos vinculados","group.navigation":"Navega\xE7\xE3o","group.sections":"Cortes","group.measure":"Medi\xE7\xE3o","group.display":"Exibi\xE7\xE3o","group.view":"Vista","tool.orbit":"Girar","tool.pan":"Deslocar","tool.fit":"Enquadrar tudo","tool.projection":"Perspectiva / ortogr\xE1fica","tool.plane":"Plano de corte","tool.box":"Caixa de corte","tool.resetSections":"Redefinir cortes","tool.distance":"Dist\xE2ncia","tool.displayMode":"Modo de exibi\xE7\xE3o","tool.grids":"Eixos","tool.opacity":"Transpar\xEAncia","tool.fullscreen":"Tela cheia",contextMenu:"Menu de contexto","menu.properties":"Propriedades","menu.hide":"Ocultar","menu.isolate":"Isolar","menu.showAll":"Mostrar tudo","menu.zoomTo":"Aproximar do objeto","menu.sectionBox":"Caixa de corte ao redor do objeto","menu.copyId":"Copiar ID","menu.fitAll":"Enquadrar tudo","menu.resetSections":"Redefinir cortes","menu.unavailable":"Indispon\xEDvel para este modelo",searchPlaceholder:"Buscar por nome, tipo ou ID\u2026",noCategory:"Sem categoria",noMatches:"Nenhum resultado","filters.title":"Filtros","filters.model":"Modelo de origem","filters.noLevel":"Sem n\xEDvel","filters.all":"Todos","filters.clear":"Limpar","filters.isolate":"Isolar resultados",idCopied:"ID copiado",copyFailed:"N\xE3o foi poss\xEDvel copiar o ID",fullscreenUnavailable:"A tela cheia est\xE1 indispon\xEDvel","face.front":"Frente","face.back":"Tr\xE1s","face.left":"Esquerda","face.right":"Direita","face.top":"Topo","face.bottom":"Base","cube.title":"Cubo de vistas","cube.up":"Girar para cima","cube.down":"Girar para baixo","cube.left":"Girar para a esquerda","cube.right":"Girar para a direita","cube.home":"Vista inicial","sections.mode":"Modo de corte","sections.planes":"Planos","sections.box":"Caixa","sections.off":"Desativado","sections.axis":"Eixo","sections.addPlane":"Adicionar plano","sections.noPlanes":"Sem planos","sections.rotated":"girado","sections.custom":"Personalizado","sections.position":"Posi\xE7\xE3o do plano","sections.flip":"Inverter lado","sections.enabled":"Ativado","sections.delete":"Excluir plano","sections.keepInside":"Mostrar interior","sections.cutInside":"Recortar interior","sections.fitSelection":"Ajustar \xE0 sele\xE7\xE3o","sections.showGizmo":"Mostrar manipulador","sections.boxYaw":"Rota\xE7\xE3o em torno de Z","sections.fill":"Preencher faces de corte","sections.fillUnavailable":"O preenchimento requer um buffer de stencil WebGL","sections.maxPlanes":"At\xE9 6 planos","unit.m":"m","display.materials":"Materiais","display.textures":"Texturas","display.white":"Branco","display.wireframe":"Aramado","display.background":"Cor de fundo","display.backgroundReset":"Redefinir fundo","opacity.label":"Opacidade","opacity.value":"{value}%","views.tour":"Iniciar percurso","views.stop":"Parar percurso","clash.New":"Nova","clash.Active":"Ativa","clash.Reviewed":"Revisada","clash.Approved":"Aprovada","clash.Resolved":"Resolvida","task.construct":"Constru\xE7\xE3o","task.demolish":"Demoli\xE7\xE3o","task.temporary":"Tempor\xE1ria","player.title":"Reprodutor 4D","player.play":"Reproduzir","player.pause":"Pausar","player.date":"Data do cronograma","player.speed":"Velocidade",truncated:"Exibindo {meshes} de {total} malhas. MaxMeshVertices limitou o modelo.",language:"Idioma",auto:"Autom\xE1tico",model3d:"Modelo 3D",retry:"Tentar baixar novamente",finding:"Buscando o elemento\u2026",streamLod:"{size} MiB \xB7 detalhe completo {shown}/{total}",streamMesh:"{size} MiB \xB7 Grupos {visible} \xB7 Refinando {fallback}",streamTiles:"\xC1reas {areas} \xB7 Detalhe {shown}/{total} \xB7 {size}/{limit} MiB"},it:{elements:"Elementi",noGeometry:"Nessuna geometria",contextLost:"Il contesto grafico \xE8 stato perso. Ricarica la pagina.",noWebGL:"\xC8 necessario un browser con WebGL 2",badData:"Impossibile leggere i dati del modello",tooLarge:"Il modello \xE8 troppo grande: {count} oggetti con geometria, limite di {limit}",selected:"Selezionati",close:"Chiudi",elementGroup:"Elemento",id:"ID",category:"Categoria",type:"Tipo",level:"Livello",sourceId:"ID origine",link:"Collegamento",panels:"Pannelli","panel.model":"Modello","panel.views":"Viste","panel.sections":"Sezioni","panel.clashes":"Interferenze","panel.bcf":"Argomenti BCF","bcf.noView":"Nessuna vista disponibile","bcf.viewpoint":"Apri punto di vista {index}","bcf.components":"Componenti mancanti: {missing}, ambigui: {ambiguous}","panel.timeliner":"Cronoprogramma 4D","panel.links":"File collegati","group.navigation":"Navigazione","group.sections":"Sezioni","group.measure":"Misura","group.display":"Visualizzazione","group.view":"Vista","tool.orbit":"Orbita","tool.pan":"Sposta vista","tool.fit":"Inquadra tutto","tool.projection":"Prospettiva / ortogonale","tool.plane":"Piano di sezione","tool.box":"Riquadro di sezione","tool.resetSections":"Ripristina sezioni","tool.distance":"Distanza","tool.displayMode":"Modalit\xE0 di visualizzazione","tool.grids":"Assi di griglia","tool.opacity":"Trasparenza","tool.fullscreen":"Schermo intero",contextMenu:"Menu contestuale","menu.properties":"Propriet\xE0","menu.hide":"Nascondi","menu.isolate":"Isola","menu.showAll":"Mostra tutto","menu.zoomTo":"Zoom sull\u2019oggetto","menu.sectionBox":"Riquadro di sezione attorno all\u2019oggetto","menu.copyId":"Copia ID","menu.fitAll":"Inquadra tutto","menu.resetSections":"Ripristina sezioni","menu.unavailable":"Non disponibile per questo modello",searchPlaceholder:"Cerca per nome, tipo o ID\u2026",noCategory:"Senza categoria",noMatches:"Nessun risultato","filters.title":"Filtri","filters.model":"Modello di origine","filters.noLevel":"Senza livello","filters.all":"Tutti","filters.clear":"Cancella","filters.isolate":"Isola risultati",idCopied:"ID copiato",copyFailed:"Impossibile copiare l\u2019ID",fullscreenUnavailable:"Lo schermo intero non \xE8 disponibile","face.front":"Fronte","face.back":"Retro","face.left":"Sinistra","face.right":"Destra","face.top":"Alto","face.bottom":"Basso","cube.title":"Cubo di navigazione","cube.up":"Ruota verso l\u2019alto","cube.down":"Ruota verso il basso","cube.left":"Ruota a sinistra","cube.right":"Ruota a destra","cube.home":"Vista iniziale","sections.mode":"Modalit\xE0 di sezione","sections.planes":"Piani","sections.box":"Riquadro","sections.off":"Disattivato","sections.axis":"Asse","sections.addPlane":"Aggiungi piano","sections.noPlanes":"Nessun piano","sections.rotated":"ruotato","sections.custom":"Personalizzato","sections.position":"Posizione del piano","sections.flip":"Inverti lato","sections.enabled":"Attivato","sections.delete":"Elimina piano","sections.keepInside":"Mostra interno","sections.cutInside":"Taglia interno","sections.fitSelection":"Adatta alla selezione","sections.showGizmo":"Mostra manipolatore","sections.boxYaw":"Rotazione attorno a Z","sections.fill":"Riempi facce tagliate","sections.fillUnavailable":"Il riempimento richiede uno stencil buffer WebGL","sections.maxPlanes":"Al massimo 6 piani","unit.m":"m","display.materials":"Materiali","display.textures":"Texture","display.white":"Bianco","display.wireframe":"Fil di ferro","display.background":"Colore di sfondo","display.backgroundReset":"Ripristina sfondo","opacity.label":"Opacit\xE0","opacity.value":"{value}%","views.tour":"Avvia percorso","views.stop":"Interrompi percorso","clash.New":"Nuova","clash.Active":"Attiva","clash.Reviewed":"Revisionata","clash.Approved":"Approvata","clash.Resolved":"Risolta","task.construct":"Costruzione","task.demolish":"Demolizione","task.temporary":"Temporanea","player.title":"Riproduttore 4D","player.play":"Riproduci","player.pause":"Pausa","player.date":"Data pianificata","player.speed":"Velocit\xE0",truncated:"Sono mostrate {meshes} mesh su {total}. MaxMeshVertices ha troncato il modello.",language:"Lingua",auto:"Automatico",model3d:"Modello 3D",retry:"Riprova download",finding:"Ricerca dell\u2019elemento\u2026",streamLod:"{size} MiB \xB7 dettaglio completo {shown}/{total}",streamMesh:"{size} MiB \xB7 Gruppi {visible} \xB7 In affinamento {fallback}",streamTiles:"Aree {areas} \xB7 Dettaglio {shown}/{total} \xB7 {size}/{limit} MiB"},ja:{elements:"\u8981\u7D20",noGeometry:"\u30B8\u30AA\u30E1\u30C8\u30EA\u304C\u3042\u308A\u307E\u305B\u3093",contextLost:"\u30B0\u30E9\u30D5\u30A3\u30C3\u30AF\u30B9\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u304C\u5931\u308F\u308C\u307E\u3057\u305F\u3002\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u304F\u3060\u3055\u3044\u3002",noWebGL:"WebGL 2 \u5BFE\u5FDC\u30D6\u30E9\u30A6\u30B6\u30FC\u304C\u5FC5\u8981\u3067\u3059",badData:"\u30E2\u30C7\u30EB\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u53D6\u308C\u307E\u305B\u3093\u3067\u3057\u305F",tooLarge:"\u30E2\u30C7\u30EB\u304C\u5927\u304D\u3059\u304E\u307E\u3059\u3002\u30B8\u30AA\u30E1\u30C8\u30EA\u3092\u6301\u3064\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8\u306F {count} \u500B\u3067\u3001\u4E0A\u9650\u306F {limit} \u500B\u3067\u3059",selected:"\u9078\u629E\u6E08\u307F",close:"\u9589\u3058\u308B",elementGroup:"\u8981\u7D20",id:"ID",category:"\u30AB\u30C6\u30B4\u30EA",type:"\u30BF\u30A4\u30D7",level:"\u30EC\u30D9\u30EB",sourceId:"\u30BD\u30FC\u30B9 ID",link:"\u30EA\u30F3\u30AF",panels:"\u30D1\u30CD\u30EB","panel.model":"\u30E2\u30C7\u30EB","panel.views":"\u30D3\u30E5\u30FC","panel.sections":"\u65AD\u9762","panel.clashes":"\u5E72\u6E09","panel.bcf":"BCF \u30C8\u30D4\u30C3\u30AF","bcf.noView":"\u5229\u7528\u53EF\u80FD\u306A\u30D3\u30E5\u30FC\u304C\u3042\u308A\u307E\u305B\u3093","bcf.viewpoint":"\u8996\u70B9 {index} \u3092\u958B\u304F","bcf.components":"\u672A\u691C\u51FA\u306E\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8: {missing}\u3001\u7279\u5B9A\u3067\u304D\u306A\u3044\u3082\u306E: {ambiguous}","panel.timeliner":"4D \u5DE5\u7A0B\u8868","panel.links":"\u30EA\u30F3\u30AF\u30D5\u30A1\u30A4\u30EB","group.navigation":"\u30CA\u30D3\u30B2\u30FC\u30B7\u30E7\u30F3","group.sections":"\u65AD\u9762","group.measure":"\u8A08\u6E2C","group.display":"\u8868\u793A","group.view":"\u30D3\u30E5\u30FC","tool.orbit":"\u30AA\u30FC\u30D3\u30C3\u30C8","tool.pan":"\u753B\u9762\u79FB\u52D5","tool.fit":"\u5168\u4F53\u8868\u793A","tool.projection":"\u900F\u8996\u6295\u5F71 / \u5E73\u884C\u6295\u5F71","tool.plane":"\u65AD\u9762\u5E73\u9762","tool.box":"\u65AD\u9762\u30DC\u30C3\u30AF\u30B9","tool.resetSections":"\u65AD\u9762\u3092\u30EA\u30BB\u30C3\u30C8","tool.distance":"\u8DDD\u96E2","tool.displayMode":"\u8868\u793A\u30E2\u30FC\u30C9","tool.grids":"\u901A\u308A\u82AF","tool.opacity":"\u900F\u660E\u5EA6","tool.fullscreen":"\u5168\u753B\u9762\u8868\u793A",contextMenu:"\u30B3\u30F3\u30C6\u30AD\u30B9\u30C8\u30E1\u30CB\u30E5\u30FC","menu.properties":"\u30D7\u30ED\u30D1\u30C6\u30A3","menu.hide":"\u975E\u8868\u793A","menu.isolate":"\u5206\u96E2\u8868\u793A","menu.showAll":"\u3059\u3079\u3066\u8868\u793A","menu.zoomTo":"\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8\u306B\u30BA\u30FC\u30E0","menu.sectionBox":"\u30AA\u30D6\u30B8\u30A7\u30AF\u30C8\u3092\u56F2\u3080\u65AD\u9762\u30DC\u30C3\u30AF\u30B9","menu.copyId":"ID \u3092\u30B3\u30D4\u30FC","menu.fitAll":"\u5168\u4F53\u8868\u793A","menu.resetSections":"\u65AD\u9762\u3092\u30EA\u30BB\u30C3\u30C8","menu.unavailable":"\u3053\u306E\u30E2\u30C7\u30EB\u3067\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093",searchPlaceholder:"\u540D\u524D\u3001\u30BF\u30A4\u30D7\u3001ID \u3067\u691C\u7D22\u2026",noCategory:"\u30AB\u30C6\u30B4\u30EA\u306A\u3057",noMatches:"\u4E00\u81F4\u3059\u308B\u9805\u76EE\u304C\u3042\u308A\u307E\u305B\u3093","filters.title":"\u30D5\u30A3\u30EB\u30BF\u30FC","filters.model":"\u30BD\u30FC\u30B9\u30E2\u30C7\u30EB","filters.noLevel":"\u30EC\u30D9\u30EB\u306A\u3057","filters.all":"\u3059\u3079\u3066","filters.clear":"\u30AF\u30EA\u30A2","filters.isolate":"\u4E00\u81F4\u3057\u305F\u9805\u76EE\u3092\u5206\u96E2\u8868\u793A",idCopied:"ID \u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",copyFailed:"ID \u3092\u30B3\u30D4\u30FC\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F",fullscreenUnavailable:"\u5168\u753B\u9762\u8868\u793A\u306F\u4F7F\u7528\u3067\u304D\u307E\u305B\u3093","face.front":"\u6B63\u9762","face.back":"\u80CC\u9762","face.left":"\u5DE6","face.right":"\u53F3","face.top":"\u4E0A","face.bottom":"\u4E0B","cube.title":"\u30D3\u30E5\u30FC\u30AD\u30E5\u30FC\u30D6","cube.up":"\u4E0A\u306B\u56DE\u8EE2","cube.down":"\u4E0B\u306B\u56DE\u8EE2","cube.left":"\u5DE6\u306B\u56DE\u8EE2","cube.right":"\u53F3\u306B\u56DE\u8EE2","cube.home":"\u521D\u671F\u30D3\u30E5\u30FC","sections.mode":"\u65AD\u9762\u30E2\u30FC\u30C9","sections.planes":"\u5E73\u9762","sections.box":"\u30DC\u30C3\u30AF\u30B9","sections.off":"\u30AA\u30D5","sections.axis":"\u8EF8","sections.addPlane":"\u5E73\u9762\u3092\u8FFD\u52A0","sections.noPlanes":"\u5E73\u9762\u306A\u3057","sections.rotated":"\u56DE\u8EE2\u6E08\u307F","sections.custom":"\u30AB\u30B9\u30BF\u30E0","sections.position":"\u5E73\u9762\u306E\u4F4D\u7F6E","sections.flip":"\u53CD\u5BFE\u5074\u306B\u5207\u308A\u66FF\u3048","sections.enabled":"\u30AA\u30F3","sections.delete":"\u5E73\u9762\u3092\u524A\u9664","sections.keepInside":"\u5185\u5074\u3092\u8868\u793A","sections.cutInside":"\u5185\u5074\u3092\u5207\u308A\u53D6\u308B","sections.fitSelection":"\u9078\u629E\u7BC4\u56F2\u306B\u5408\u308F\u305B\u308B","sections.showGizmo":"\u64CD\u4F5C\u30CF\u30F3\u30C9\u30EB\u3092\u8868\u793A","sections.boxYaw":"Z \u8EF8\u307E\u308F\u308A\u306E\u56DE\u8EE2","sections.fill":"\u5207\u65AD\u9762\u3092\u5857\u308A\u3064\u3076\u3059","sections.fillUnavailable":"\u5857\u308A\u3064\u3076\u3057\u306B\u306F WebGL \u306E\u30B9\u30C6\u30F3\u30B7\u30EB\u30D0\u30C3\u30D5\u30A1\u30FC\u304C\u5FC5\u8981\u3067\u3059","sections.maxPlanes":"\u6700\u5927 6 \u5E73\u9762","unit.m":"m","display.materials":"\u30DE\u30C6\u30EA\u30A2\u30EB","display.textures":"\u30C6\u30AF\u30B9\u30C1\u30E3","display.white":"\u767D","display.wireframe":"\u30EF\u30A4\u30E4\u30FC\u30D5\u30EC\u30FC\u30E0","display.background":"\u80CC\u666F\u8272","display.backgroundReset":"\u80CC\u666F\u3092\u30EA\u30BB\u30C3\u30C8","opacity.label":"\u4E0D\u900F\u660E\u5EA6","opacity.value":"{value}%","views.tour":"\u30D3\u30E5\u30FC\u5DE1\u56DE\u3092\u518D\u751F","views.stop":"\u30D3\u30E5\u30FC\u5DE1\u56DE\u3092\u505C\u6B62","clash.New":"\u65B0\u898F","clash.Active":"\u30A2\u30AF\u30C6\u30A3\u30D6","clash.Reviewed":"\u78BA\u8A8D\u6E08\u307F","clash.Approved":"\u627F\u8A8D\u6E08\u307F","clash.Resolved":"\u89E3\u6C7A\u6E08\u307F","task.construct":"\u5EFA\u8A2D","task.demolish":"\u89E3\u4F53","task.temporary":"\u4EEE\u8A2D","player.title":"4D \u30D7\u30EC\u30FC\u30E4\u30FC","player.play":"\u518D\u751F","player.pause":"\u4E00\u6642\u505C\u6B62","player.date":"\u5DE5\u7A0B\u65E5","player.speed":"\u901F\u5EA6",truncated:"{total} \u500B\u4E2D {meshes} \u500B\u306E\u30E1\u30C3\u30B7\u30E5\u3092\u8868\u793A\u3002MaxMeshVertices \u306E\u8A2D\u5B9A\u3067\u30E2\u30C7\u30EB\u304C\u7701\u7565\u3055\u308C\u3066\u3044\u307E\u3059\u3002",language:"\u8A00\u8A9E",auto:"\u81EA\u52D5",model3d:"3D \u30E2\u30C7\u30EB",retry:"\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9\u3092\u518D\u8A66\u884C",finding:"\u8981\u7D20\u3092\u691C\u7D22\u4E2D\u2026",streamLod:"{size} MiB \xB7 \u8A73\u7D30\u8868\u793A {shown}/{total}",streamMesh:"{size} MiB \xB7 \u30AF\u30E9\u30B9\u30BF\u30FC {visible} \xB7 \u8A73\u7D30\u5316\u4E2D {fallback}",streamTiles:"\u9818\u57DF {areas} \xB7 \u8A73\u7D30\u8868\u793A {shown}/{total} \xB7 {size}/{limit} MiB"},ko:{elements:"\uC694\uC18C",noGeometry:"\uD615\uC0C1\uC774 \uC5C6\uC2B5\uB2C8\uB2E4",contextLost:"\uADF8\uB798\uD53D \uCEE8\uD14D\uC2A4\uD2B8\uAC00 \uC190\uC2E4\uB418\uC5C8\uC2B5\uB2C8\uB2E4. \uD398\uC774\uC9C0\uB97C \uC0C8\uB85C \uACE0\uCE58\uC138\uC694.",noWebGL:"WebGL 2\uB97C \uC9C0\uC6D0\uD558\uB294 \uBE0C\uB77C\uC6B0\uC800\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4",badData:"\uBAA8\uB378 \uB370\uC774\uD130\uB97C \uC77D\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",tooLarge:"\uBAA8\uB378\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4. \uD615\uC0C1\uC774 \uC788\uB294 \uAC1D\uCCB4 {count}\uAC1C, \uCD5C\uB300 {limit}\uAC1C",selected:"\uC120\uD0DD\uB428",close:"\uB2EB\uAE30",elementGroup:"\uC694\uC18C",id:"ID",category:"\uCE74\uD14C\uACE0\uB9AC",type:"\uC720\uD615",level:"\uB808\uBCA8",sourceId:"\uC6D0\uBCF8 ID",link:"\uB9C1\uD06C",panels:"\uD328\uB110","panel.model":"\uBAA8\uB378","panel.views":"\uBDF0","panel.sections":"\uB2E8\uBA74","panel.clashes":"\uAC04\uC12D","panel.bcf":"BCF \uC8FC\uC81C","bcf.noView":"\uC0AC\uC6A9 \uAC00\uB2A5\uD55C \uBDF0\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4","bcf.viewpoint":"\uAD00\uCE21\uC810 {index} \uC5F4\uAE30","bcf.components":"\uB204\uB77D\uB41C \uAD6C\uC131\uC694\uC18C: {missing}, \uBAA8\uD638\uD55C \uAD6C\uC131\uC694\uC18C: {ambiguous}","panel.timeliner":"4D \uC77C\uC815","panel.links":"\uB9C1\uD06C\uB41C \uD30C\uC77C","group.navigation":"\uD0D0\uC0C9","group.sections":"\uB2E8\uBA74","group.measure":"\uCE21\uC815","group.display":"\uD45C\uC2DC","group.view":"\uBDF0","tool.orbit":"\uADA4\uB3C4 \uD68C\uC804","tool.pan":"\uD654\uBA74 \uC774\uB3D9","tool.fit":"\uC804\uCCB4 \uB9DE\uCDA4","tool.projection":"\uC6D0\uADFC / \uC9C1\uAD50 \uD22C\uC601","tool.plane":"\uB2E8\uBA74 \uD3C9\uBA74","tool.box":"\uB2E8\uBA74 \uC0C1\uC790","tool.resetSections":"\uB2E8\uBA74 \uC7AC\uC124\uC815","tool.distance":"\uAC70\uB9AC","tool.displayMode":"\uD45C\uC2DC \uBAA8\uB4DC","tool.grids":"\uADF8\uB9AC\uB4DC","tool.opacity":"\uD22C\uBA85\uB3C4","tool.fullscreen":"\uC804\uCCB4 \uD654\uBA74",contextMenu:"\uC0C1\uD669\uC5D0 \uB9DE\uB294 \uBA54\uB274","menu.properties":"\uC18D\uC131","menu.hide":"\uC228\uAE30\uAE30","menu.isolate":"\uBD84\uB9AC","menu.showAll":"\uBAA8\uB450 \uD45C\uC2DC","menu.zoomTo":"\uAC1D\uCCB4\uB85C \uD655\uB300","menu.sectionBox":"\uAC1D\uCCB4\uB97C \uB458\uB7EC\uC2FC \uB2E8\uBA74 \uC0C1\uC790","menu.copyId":"ID \uBCF5\uC0AC","menu.fitAll":"\uC804\uCCB4 \uB9DE\uCDA4","menu.resetSections":"\uB2E8\uBA74 \uC7AC\uC124\uC815","menu.unavailable":"\uC774 \uBAA8\uB378\uC5D0\uC11C\uB294 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",searchPlaceholder:"\uC774\uB984, \uC720\uD615, ID\uB85C \uAC80\uC0C9\u2026",noCategory:"\uCE74\uD14C\uACE0\uB9AC \uC5C6\uC74C",noMatches:"\uC77C\uCE58\uD558\uB294 \uD56D\uBAA9 \uC5C6\uC74C","filters.title":"\uD544\uD130","filters.model":"\uC6D0\uBCF8 \uBAA8\uB378","filters.noLevel":"\uB808\uBCA8 \uC5C6\uC74C","filters.all":"\uBAA8\uB450","filters.clear":"\uC9C0\uC6B0\uAE30","filters.isolate":"\uC77C\uCE58 \uD56D\uBAA9 \uBD84\uB9AC",idCopied:"ID\uB97C \uBCF5\uC0AC\uD588\uC2B5\uB2C8\uB2E4",copyFailed:"ID\uB97C \uBCF5\uC0AC\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4",fullscreenUnavailable:"\uC804\uCCB4 \uD654\uBA74\uC744 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4","face.front":"\uC55E","face.back":"\uB4A4","face.left":"\uC67C\uCABD","face.right":"\uC624\uB978\uCABD","face.top":"\uC704","face.bottom":"\uC544\uB798","cube.title":"\uBDF0 \uD050\uBE0C","cube.up":"\uC704\uB85C \uD68C\uC804","cube.down":"\uC544\uB798\uB85C \uD68C\uC804","cube.left":"\uC67C\uCABD\uC73C\uB85C \uD68C\uC804","cube.right":"\uC624\uB978\uCABD\uC73C\uB85C \uD68C\uC804","cube.home":"\uD648 \uBDF0","sections.mode":"\uB2E8\uBA74 \uBAA8\uB4DC","sections.planes":"\uD3C9\uBA74","sections.box":"\uC0C1\uC790","sections.off":"\uB054","sections.axis":"\uCD95","sections.addPlane":"\uD3C9\uBA74 \uCD94\uAC00","sections.noPlanes":"\uD3C9\uBA74 \uC5C6\uC74C","sections.rotated":"\uD68C\uC804\uB428","sections.custom":"\uC0AC\uC6A9\uC790 \uC9C0\uC815","sections.position":"\uD3C9\uBA74 \uC704\uCE58","sections.flip":"\uBC18\uB300\uCABD\uC73C\uB85C \uC804\uD658","sections.enabled":"\uCF2C","sections.delete":"\uD3C9\uBA74 \uC0AD\uC81C","sections.keepInside":"\uB0B4\uBD80 \uD45C\uC2DC","sections.cutInside":"\uB0B4\uBD80 \uC798\uB77C\uB0B4\uAE30","sections.fitSelection":"\uC120\uD0DD \uC601\uC5ED\uC5D0 \uB9DE\uCDA4","sections.showGizmo":"\uC870\uC791 \uD578\uB4E4 \uD45C\uC2DC","sections.boxYaw":"Z\uCD95 \uAE30\uC900 \uD68C\uC804","sections.fill":"\uC808\uB2E8\uBA74 \uCC44\uC6B0\uAE30","sections.fillUnavailable":"\uCC44\uC6B0\uB824\uBA74 WebGL \uC2A4\uD150\uC2E4 \uBC84\uD37C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4","sections.maxPlanes":"\uCD5C\uB300 \uD3C9\uBA74 6\uAC1C","unit.m":"m","display.materials":"\uC7AC\uC9C8","display.textures":"\uD14D\uC2A4\uCC98","display.white":"\uD770\uC0C9","display.wireframe":"\uC640\uC774\uC5B4\uD504\uB808\uC784","display.background":"\uBC30\uACBD\uC0C9","display.backgroundReset":"\uBC30\uACBD \uC7AC\uC124\uC815","opacity.label":"\uBD88\uD22C\uBA85\uB3C4","opacity.value":"{value}%","views.tour":"\uB458\uB7EC\uBCF4\uAE30 \uC7AC\uC0DD","views.stop":"\uB458\uB7EC\uBCF4\uAE30 \uC911\uC9C0","clash.New":"\uC0C8\uB85C \uCD94\uAC00\uB428","clash.Active":"\uD65C\uC131","clash.Reviewed":"\uAC80\uD1A0\uB428","clash.Approved":"\uC2B9\uC778\uB428","clash.Resolved":"\uD574\uACB0\uB428","task.construct":"\uC2DC\uACF5","task.demolish":"\uCCA0\uAC70","task.temporary":"\uC784\uC2DC","player.title":"4D \uD50C\uB808\uC774\uC5B4","player.play":"\uC7AC\uC0DD","player.pause":"\uC77C\uC2DC \uC815\uC9C0","player.date":"\uC77C\uC815 \uB0A0\uC9DC","player.speed":"\uC18D\uB3C4",truncated:"\uCD1D {total}\uAC1C \uC911 \uBA54\uC2DC {meshes}\uAC1C \uD45C\uC2DC. MaxMeshVertices \uC124\uC815\uC73C\uB85C \uBAA8\uB378\uC774 \uC798\uB838\uC2B5\uB2C8\uB2E4.",language:"\uC5B8\uC5B4",auto:"\uC790\uB3D9",model3d:"3D \uBAA8\uB378",retry:"\uB2E4\uC6B4\uB85C\uB4DC \uB2E4\uC2DC \uC2DC\uB3C4",finding:"\uC694\uC18C\uB97C \uCC3E\uB294 \uC911\u2026",streamLod:"{size} MiB \xB7 \uC804\uCCB4 \uC0C1\uC138 {shown}/{total}",streamMesh:"{size} MiB \xB7 \uD074\uB7EC\uC2A4\uD130 {visible} \xB7 \uC815\uBC00\uD654 \uC911 {fallback}",streamTiles:"\uC601\uC5ED {areas} \xB7 \uC0C1\uC138 {shown}/{total} \xB7 {size}/{limit} MiB"},"zh-Hans":{elements:"\u56FE\u5143",noGeometry:"\u6CA1\u6709\u51E0\u4F55\u56FE\u5F62",contextLost:"\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E22\u5931\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u9875\u9762\u3002",noWebGL:"\u9700\u8981\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668",badData:"\u65E0\u6CD5\u8BFB\u53D6\u6A21\u578B\u6570\u636E",tooLarge:"\u6A21\u578B\u8FC7\u5927\uFF1A\u5171\u6709 {count} \u4E2A\u5E26\u51E0\u4F55\u56FE\u5F62\u7684\u5BF9\u8C61\uFF0C\u4E0A\u9650\u4E3A {limit}",selected:"\u5DF2\u9009",close:"\u5173\u95ED",elementGroup:"\u56FE\u5143",id:"ID",category:"\u7C7B\u522B",type:"\u7C7B\u578B",level:"\u6807\u9AD8",sourceId:"\u6E90 ID",link:"\u94FE\u63A5",panels:"\u9762\u677F","panel.model":"\u6A21\u578B","panel.views":"\u89C6\u56FE","panel.sections":"\u5256\u9762","panel.clashes":"\u78B0\u649E","panel.bcf":"BCF \u8BAE\u9898","bcf.noView":"\u6CA1\u6709\u53EF\u7528\u89C6\u56FE","bcf.viewpoint":"\u6253\u5F00\u89C6\u70B9 {index}","bcf.components":"\u7F3A\u5931\u6784\u4EF6\uFF1A{missing}\uFF0C\u5339\u914D\u4E0D\u660E\u786E\uFF1A{ambiguous}","panel.timeliner":"4D \u8FDB\u5EA6\u8BA1\u5212","panel.links":"\u94FE\u63A5\u6587\u4EF6","group.navigation":"\u5BFC\u822A","group.sections":"\u5256\u9762","group.measure":"\u6D4B\u91CF","group.display":"\u663E\u793A","group.view":"\u89C6\u56FE","tool.orbit":"\u73AF\u7ED5","tool.pan":"\u5E73\u79FB","tool.fit":"\u7F29\u653E\u81F3\u5168\u56FE","tool.projection":"\u900F\u89C6 / \u6B63\u4EA4","tool.plane":"\u5256\u5207\u5E73\u9762","tool.box":"\u5256\u9762\u6846","tool.resetSections":"\u91CD\u7F6E\u5256\u9762","tool.distance":"\u8DDD\u79BB","tool.displayMode":"\u663E\u793A\u6A21\u5F0F","tool.grids":"\u8F74\u7F51","tool.opacity":"\u900F\u660E\u5EA6","tool.fullscreen":"\u5168\u5C4F",contextMenu:"\u4E0A\u4E0B\u6587\u83DC\u5355","menu.properties":"\u5C5E\u6027","menu.hide":"\u9690\u85CF","menu.isolate":"\u9694\u79BB","menu.showAll":"\u663E\u793A\u5168\u90E8","menu.zoomTo":"\u7F29\u653E\u81F3\u5BF9\u8C61","menu.sectionBox":"\u56F4\u7ED5\u5BF9\u8C61\u521B\u5EFA\u5256\u9762\u6846","menu.copyId":"\u590D\u5236 ID","menu.fitAll":"\u7F29\u653E\u81F3\u5168\u56FE","menu.resetSections":"\u91CD\u7F6E\u5256\u9762","menu.unavailable":"\u6B64\u6A21\u578B\u4E0D\u652F\u6301\u6B64\u529F\u80FD",searchPlaceholder:"\u6309\u540D\u79F0\u3001\u7C7B\u578B\u6216 ID \u641C\u7D22\u2026",noCategory:"\u65E0\u7C7B\u522B",noMatches:"\u6CA1\u6709\u5339\u914D\u9879","filters.title":"\u7B5B\u9009\u5668","filters.model":"\u6E90\u6A21\u578B","filters.noLevel":"\u65E0\u6807\u9AD8","filters.all":"\u5168\u90E8","filters.clear":"\u6E05\u9664","filters.isolate":"\u9694\u79BB\u5339\u914D\u9879",idCopied:"\u5DF2\u590D\u5236 ID",copyFailed:"\u65E0\u6CD5\u590D\u5236 ID",fullscreenUnavailable:"\u65E0\u6CD5\u8FDB\u5165\u5168\u5C4F","face.front":"\u524D","face.back":"\u540E","face.left":"\u5DE6","face.right":"\u53F3","face.top":"\u4E0A","face.bottom":"\u4E0B","cube.title":"\u89C6\u56FE\u7ACB\u65B9\u4F53","cube.up":"\u5411\u4E0A\u65CB\u8F6C","cube.down":"\u5411\u4E0B\u65CB\u8F6C","cube.left":"\u5411\u5DE6\u65CB\u8F6C","cube.right":"\u5411\u53F3\u65CB\u8F6C","cube.home":"\u521D\u59CB\u89C6\u56FE","sections.mode":"\u5256\u9762\u6A21\u5F0F","sections.planes":"\u5E73\u9762","sections.box":"\u6846","sections.off":"\u5173","sections.axis":"\u8F74","sections.addPlane":"\u6DFB\u52A0\u5E73\u9762","sections.noPlanes":"\u65E0\u5E73\u9762","sections.rotated":"\u5DF2\u65CB\u8F6C","sections.custom":"\u81EA\u5B9A\u4E49","sections.position":"\u5E73\u9762\u4F4D\u7F6E","sections.flip":"\u53CD\u8F6C\u65B9\u5411","sections.enabled":"\u5F00","sections.delete":"\u5220\u9664\u5E73\u9762","sections.keepInside":"\u663E\u793A\u5185\u90E8","sections.cutInside":"\u88C1\u5207\u5185\u90E8","sections.fitSelection":"\u9002\u5E94\u9009\u533A","sections.showGizmo":"\u663E\u793A\u64CD\u7EB5\u5668","sections.boxYaw":"\u7ED5 Z \u8F74\u65CB\u8F6C","sections.fill":"\u586B\u5145\u5256\u5207\u9762","sections.fillUnavailable":"\u5256\u5207\u9762\u586B\u5145\u9700\u8981 WebGL \u6A21\u677F\u7F13\u51B2\u533A","sections.maxPlanes":"\u6700\u591A 6 \u4E2A\u5E73\u9762","unit.m":"\u7C73","display.materials":"\u6750\u8D28","display.textures":"\u7EB9\u7406","display.white":"\u767D\u8272","display.wireframe":"\u7EBF\u6846","display.background":"\u80CC\u666F\u989C\u8272","display.backgroundReset":"\u91CD\u7F6E\u80CC\u666F","opacity.label":"\u4E0D\u900F\u660E\u5EA6","opacity.value":"{value}%","views.tour":"\u64AD\u653E\u6F2B\u6E38","views.stop":"\u505C\u6B62\u6F2B\u6E38","clash.New":"\u65B0\u5EFA","clash.Active":"\u6D3B\u52A8","clash.Reviewed":"\u5DF2\u5BA1\u67E5","clash.Approved":"\u5DF2\u6279\u51C6","clash.Resolved":"\u5DF2\u89E3\u51B3","task.construct":"\u65BD\u5DE5","task.demolish":"\u62C6\u9664","task.temporary":"\u4E34\u65F6","player.title":"4D \u64AD\u653E\u5668","player.play":"\u64AD\u653E","player.pause":"\u6682\u505C","player.date":"\u8BA1\u5212\u65E5\u671F","player.speed":"\u901F\u5EA6",truncated:"\u663E\u793A {meshes}/{total} \u4E2A\u7F51\u683C\uFF0C\u6A21\u578B\u53D7 MaxMeshVertices \u8BBE\u7F6E\u9650\u5236\u3002",language:"\u8BED\u8A00",auto:"\u81EA\u52A8",model3d:"3D \u6A21\u578B",retry:"\u91CD\u8BD5\u4E0B\u8F7D",finding:"\u6B63\u5728\u67E5\u627E\u56FE\u5143\u2026",streamLod:"{size} MiB \xB7 \u5B8C\u6574\u7EC6\u8282 {shown}/{total}",streamMesh:"{size} MiB \xB7 \u7C07 {visible} \xB7 \u6B63\u5728\u7EC6\u5316 {fallback}",streamTiles:"\u533A\u57DF {areas} \xB7 \u7EC6\u8282 {shown}/{total} \xB7 {size}/{limit} MiB"},"zh-Hant":{elements:"\u5716\u5143",noGeometry:"\u6C92\u6709\u5E7E\u4F55\u5716\u5F62",contextLost:"\u5716\u5F62\u74B0\u5883\u5DF2\u907A\u5931\uFF0C\u8ACB\u91CD\u65B0\u8F09\u5165\u9801\u9762\u3002",noWebGL:"\u9700\u8981\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668",badData:"\u7121\u6CD5\u8B80\u53D6\u6A21\u578B\u8CC7\u6599",tooLarge:"\u6A21\u578B\u904E\u5927\uFF1A\u5171\u6709 {count} \u500B\u5E36\u5E7E\u4F55\u5716\u5F62\u7684\u7269\u4EF6\uFF0C\u4E0A\u9650\u70BA {limit}",selected:"\u5DF2\u9078\u53D6",close:"\u95DC\u9589",elementGroup:"\u5716\u5143",id:"ID",category:"\u985E\u5225",type:"\u985E\u578B",level:"\u6A13\u5C64",sourceId:"\u4F86\u6E90 ID",link:"\u9023\u7D50",panels:"\u9762\u677F","panel.model":"\u6A21\u578B","panel.views":"\u8996\u5716","panel.sections":"\u5256\u9762","panel.clashes":"\u78B0\u649E","panel.bcf":"BCF \u8B70\u984C","bcf.noView":"\u6C92\u6709\u53EF\u7528\u8996\u5716","bcf.viewpoint":"\u958B\u555F\u8996\u9EDE {index}","bcf.components":"\u7F3A\u5C11\u5143\u4EF6\uFF1A{missing}\uFF0C\u7121\u6CD5\u78BA\u5B9A\uFF1A{ambiguous}","panel.timeliner":"4D \u6392\u7A0B","panel.links":"\u9023\u7D50\u6A94\u6848","group.navigation":"\u5C0E\u89BD","group.sections":"\u5256\u9762","group.measure":"\u6E2C\u91CF","group.display":"\u986F\u793A","group.view":"\u8996\u5716","tool.orbit":"\u74B0\u7E5E","tool.pan":"\u5E73\u79FB","tool.fit":"\u7E2E\u653E\u81F3\u5168\u5716","tool.projection":"\u900F\u8996 / \u6B63\u4EA4","tool.plane":"\u5256\u5207\u5E73\u9762","tool.box":"\u5256\u9762\u6846","tool.resetSections":"\u91CD\u8A2D\u5256\u9762","tool.distance":"\u8DDD\u96E2","tool.displayMode":"\u986F\u793A\u6A21\u5F0F","tool.grids":"\u8EF8\u7DB2","tool.opacity":"\u900F\u660E\u5EA6","tool.fullscreen":"\u5168\u87A2\u5E55",contextMenu:"\u5167\u5BB9\u9078\u55AE","menu.properties":"\u5C6C\u6027","menu.hide":"\u96B1\u85CF","menu.isolate":"\u9694\u96E2","menu.showAll":"\u986F\u793A\u5168\u90E8","menu.zoomTo":"\u7E2E\u653E\u81F3\u7269\u4EF6","menu.sectionBox":"\u74B0\u7E5E\u7269\u4EF6\u5EFA\u7ACB\u5256\u9762\u6846","menu.copyId":"\u8907\u88FD ID","menu.fitAll":"\u7E2E\u653E\u81F3\u5168\u5716","menu.resetSections":"\u91CD\u8A2D\u5256\u9762","menu.unavailable":"\u6B64\u6A21\u578B\u4E0D\u652F\u63F4\u6B64\u529F\u80FD",searchPlaceholder:"\u4F9D\u540D\u7A31\u3001\u985E\u578B\u6216 ID \u641C\u5C0B\u2026",noCategory:"\u7121\u985E\u5225",noMatches:"\u6C92\u6709\u7B26\u5408\u9805\u76EE","filters.title":"\u7BE9\u9078\u5668","filters.model":"\u4F86\u6E90\u6A21\u578B","filters.noLevel":"\u7121\u6A13\u5C64","filters.all":"\u5168\u90E8","filters.clear":"\u6E05\u9664","filters.isolate":"\u9694\u96E2\u7B26\u5408\u9805\u76EE",idCopied:"\u5DF2\u8907\u88FD ID",copyFailed:"\u7121\u6CD5\u8907\u88FD ID",fullscreenUnavailable:"\u7121\u6CD5\u9032\u5165\u5168\u87A2\u5E55","face.front":"\u524D","face.back":"\u5F8C","face.left":"\u5DE6","face.right":"\u53F3","face.top":"\u4E0A","face.bottom":"\u4E0B","cube.title":"\u8996\u5716\u7ACB\u65B9\u9AD4","cube.up":"\u5411\u4E0A\u65CB\u8F49","cube.down":"\u5411\u4E0B\u65CB\u8F49","cube.left":"\u5411\u5DE6\u65CB\u8F49","cube.right":"\u5411\u53F3\u65CB\u8F49","cube.home":"\u521D\u59CB\u8996\u5716","sections.mode":"\u5256\u9762\u6A21\u5F0F","sections.planes":"\u5E73\u9762","sections.box":"\u6846","sections.off":"\u95DC","sections.axis":"\u8EF8","sections.addPlane":"\u65B0\u589E\u5E73\u9762","sections.noPlanes":"\u7121\u5E73\u9762","sections.rotated":"\u5DF2\u65CB\u8F49","sections.custom":"\u81EA\u8A02","sections.position":"\u5E73\u9762\u4F4D\u7F6E","sections.flip":"\u53CD\u8F49\u65B9\u5411","sections.enabled":"\u958B","sections.delete":"\u522A\u9664\u5E73\u9762","sections.keepInside":"\u986F\u793A\u5167\u90E8","sections.cutInside":"\u88C1\u5207\u5167\u90E8","sections.fitSelection":"\u914D\u5408\u9078\u53D6\u7BC4\u570D","sections.showGizmo":"\u986F\u793A\u64CD\u63A7\u5668","sections.boxYaw":"\u7E5E Z \u8EF8\u65CB\u8F49","sections.fill":"\u586B\u6EFF\u5256\u5207\u9762","sections.fillUnavailable":"\u5256\u5207\u9762\u586B\u6EFF\u9700\u8981 WebGL \u6A21\u677F\u7DE9\u885D\u5340","sections.maxPlanes":"\u6700\u591A 6 \u500B\u5E73\u9762","unit.m":"\u516C\u5C3A","display.materials":"\u6750\u8CEA","display.textures":"\u7D0B\u7406","display.white":"\u767D\u8272","display.wireframe":"\u7DDA\u6846","display.background":"\u80CC\u666F\u8272\u5F69","display.backgroundReset":"\u91CD\u8A2D\u80CC\u666F","opacity.label":"\u4E0D\u900F\u660E\u5EA6","opacity.value":"{value}%","views.tour":"\u64AD\u653E\u6F2B\u904A","views.stop":"\u505C\u6B62\u6F2B\u904A","clash.New":"\u65B0\u589E","clash.Active":"\u555F\u7528","clash.Reviewed":"\u5DF2\u5BE9\u67E5","clash.Approved":"\u5DF2\u6838\u51C6","clash.Resolved":"\u5DF2\u89E3\u6C7A","task.construct":"\u65BD\u5DE5","task.demolish":"\u62C6\u9664","task.temporary":"\u81E8\u6642","player.title":"4D \u64AD\u653E\u5668","player.play":"\u64AD\u653E","player.pause":"\u66AB\u505C","player.date":"\u6392\u7A0B\u65E5\u671F","player.speed":"\u901F\u5EA6",truncated:"\u986F\u793A {total} \u500B\u7DB2\u683C\u4E2D\u7684 {meshes} \u500B\u3002\u6A21\u578B\u53D7 MaxMeshVertices \u8A2D\u5B9A\u9650\u5236\u3002",language:"\u8A9E\u8A00",auto:"\u81EA\u52D5",model3d:"3D \u6A21\u578B",retry:"\u91CD\u8A66\u4E0B\u8F09",finding:"\u6B63\u5728\u5C0B\u627E\u5716\u5143\u2026",streamLod:"{size} MiB \xB7 \u5B8C\u6574\u7D30\u7BC0 {shown}/{total}",streamMesh:"{size} MiB \xB7 \u53E2\u96C6 {visible} \xB7 \u6B63\u5728\u7D30\u5316 {fallback}",streamTiles:"\u5340\u57DF {areas} \xB7 \u7D30\u7BC0 {shown}/{total} \xB7 {size}/{limit} MiB"}};var yp={...vp,ru:{elements:"\u042D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432",noGeometry:"\u041D\u0435\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438",contextLost:"\u0412\u0438\u0434\u0435\u043E\u043A\u0430\u0440\u0442\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430 \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443",noWebGL:"\u041D\u0443\u0436\u0435\u043D \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u0441 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u043E\u0439 WebGL 2",badData:"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u0438",tooLarge:"\u041C\u043E\u0434\u0435\u043B\u044C \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0430\u044F \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0430: \u043E\u0431\u044A\u0435\u043A\u0442\u043E\u0432 \u0441 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0435\u0439 \u2014 {count}, \u043F\u0440\u0435\u0434\u0435\u043B \u2014 {limit}",selected:"\u0412\u044B\u0431\u0440\u0430\u043D\u043E",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C","scanMap.title":"\u041C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u0430","scanMap.plan":"\u041F\u043B\u0430\u043D \u043E\u0431\u043B\u0430\u043A\u0430 \u0442\u043E\u0447\u0435\u043A","scanMap.metres":"\u043C","scanMap.choosePhoto":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0442\u043E\u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0443\u2026","scanMap.spheres":"\u0421\u0444\u0435\u0440\u044B \u043F\u0430\u043D\u043E\u0440\u0430\u043C \u0432 3D","scanMap.photo":"\u0424\u043E\u0442\u043E\u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0430","scanMap.intensity":"\u0418\u043D\u0442\u0435\u043D\u0441\u0438\u0432\u043D\u043E\u0441\u0442\u044C","scanMap.goToStation":"\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043A \u0441\u0442\u0430\u043D\u0446\u0438\u0438 {name}","scanMap.photoControls":"\u0424\u043E\u0442\u043E\u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0430. \u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442 \u043A\u0430\u043C\u0435\u0440\u0443, \u043A\u043E\u043B\u0435\u0441\u043E \u043C\u0435\u043D\u044F\u0435\u0442 \u043C\u0430\u0441\u0448\u0442\u0430\u0431.","scanMap.loading":"\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u0438\u2026","scanMap.photoError":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u0444\u0435\u0440\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044E.","scanMap.enlargePhoto":"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C","scanMap.shrinkPhoto":"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C","scanMap.size":"\u0420\u0430\u0437\u043C\u0435\u0440 \u043C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u044B","scanMap.small":"\u041C\u0430\u043B\u0430\u044F","scanMap.medium":"\u0421\u0440\u0435\u0434\u043D\u044F\u044F","scanMap.large":"\u0411\u043E\u043B\u044C\u0448\u0430\u044F","scanMap.zoomIn":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C \u043C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u0443","scanMap.zoomOut":"\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C \u043C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u0443","scanMap.reset":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0435\u0441\u044C \u043F\u043B\u0430\u043D","scanMap.levels":"\u0423\u0440\u043E\u0432\u043D\u0438 \u043C\u0438\u043D\u0438\u043A\u0430\u0440\u0442\u044B","scanMap.allLevels":"\u0412\u0441\u0435 \u0432\u044B\u0441\u043E\u0442\u044B","scanMap.level":"\u0423\u0440\u043E\u0432\u0435\u043D\u044C {n}","scanMap.addLevel":"\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u043E \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0435","scanMap.removeLevel":"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C","scanMap.autoButton":"\u0410\u0432\u0442\u043E","scanMap.autoLevels":"\u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C \u0443\u0440\u043E\u0432\u043D\u0438 \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0430\u043C \u0441\u0442\u0430\u043D\u0446\u0438\u0439","scanMap.noLevels":"\u041D\u0435\u0442 \u044F\u0432\u043D\u043E \u0440\u0430\u0437\u0434\u0435\u043B\u0451\u043D\u043D\u044B\u0445 \u0433\u0440\u0443\u043F\u043F \u0441\u0442\u0430\u043D\u0446\u0438\u0439 \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0435.","scanMap.levelsAdded":"\u0423\u0440\u043E\u0432\u043D\u0438 \u043F\u043E \u0432\u044B\u0441\u043E\u0442\u0430\u043C \u0441\u0442\u0430\u043D\u0446\u0438\u0439 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","scanMap.levelsExist":"\u042D\u0442\u0438 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u044B \u0443\u0436\u0435 \u043E\u0445\u0432\u0430\u0447\u0435\u043D\u044B \u0443\u0440\u043E\u0432\u043D\u044F\u043C\u0438.","scanMap.levelAdded":"\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u0441\u043E\u0437\u0434\u0430\u043D.","scanMap.levelTemporary":"\u0423\u0440\u043E\u0432\u043D\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0434\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u0438\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B.","scanMap.cancel":"\u041E\u0442\u043C\u0435\u043D\u0430","scanMap.pickLower":"\u0429\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u043F\u043E \u043D\u0438\u0436\u043D\u0435\u0439 \u043E\u0442\u043C\u0435\u0442\u043A\u0435 \u0443\u0440\u043E\u0432\u043D\u044F.","scanMap.pickUpper":"\u041D\u0438\u0437 {z}. \u0422\u0435\u043F\u0435\u0440\u044C \u0449\u0451\u043B\u043A\u043D\u0438\u0442\u0435 \u043F\u043E \u0432\u0435\u0440\u0445\u043D\u0435\u0439 \u043E\u0442\u043C\u0435\u0442\u043A\u0435.","scanMap.noLowerHit":"\u041D\u0430 \u043B\u0443\u0447\u0435 \u043D\u0435\u0442 \u0442\u043E\u0447\u0435\u043A \u043E\u0431\u043B\u0430\u043A\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0438\u0436\u043D\u044E\u044E \u043E\u0442\u043C\u0435\u0442\u043A\u0443 \u0440\u044F\u0434\u043E\u043C.","scanMap.noUpperHit":"\u041D\u0430 \u043B\u0443\u0447\u0435 \u043D\u0435\u0442 \u0442\u043E\u0447\u0435\u043A \u043E\u0431\u043B\u0430\u043A\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0435\u0440\u0445\u043D\u044E\u044E \u043E\u0442\u043C\u0435\u0442\u043A\u0443 \u0440\u044F\u0434\u043E\u043C.","scanMap.upperAboveLower":"\u0412\u0435\u0440\u0445\u043D\u044F\u044F \u043E\u0442\u043C\u0435\u0442\u043A\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0432\u044B\u0448\u0435 {z}.",elementGroup:"\u042D\u043B\u0435\u043C\u0435\u043D\u0442",id:"Id",category:"\u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F",type:"\u0422\u0438\u043F",level:"\u0423\u0440\u043E\u0432\u0435\u043D\u044C",sourceId:"ID \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430",link:"\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0439 \u0444\u0430\u0439\u043B",panels:"\u041F\u0430\u043D\u0435\u043B\u0438","panel.model":"\u041C\u043E\u0434\u0435\u043B\u044C","panel.elements":"\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432","csv.open":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C CSV \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432","csv.download":"\u0421\u043A\u0430\u0447\u0430\u0442\u044C CSV","csv.choose":"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 CSV, \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u044D\u0442\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u044C\u044E.","csv.loading":"\u0427\u0442\u0435\u043D\u0438\u0435 CSV\u2026","csv.loaded":"{file} \xB7 \u0421\u0432\u044F\u0437\u0430\u043D\u043E \u0441 3D: {matched} \u0438\u0437 {total}","csv.noMatch":"{file} \xB7 \u041D\u0435\u0442 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E CSV \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u043A \u044D\u0442\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438.","csv.conflicts":"\u0418\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u0441\u0442\u0440\u043E\u043A \u0438\u0437-\u0437\u0430 \u043A\u043E\u043D\u0444\u043B\u0438\u043A\u0442\u0430 uniqueId: {count}. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435, \u0447\u0442\u043E \u0444\u0430\u0439\u043B\u044B \u043E\u0442\u043D\u043E\u0441\u044F\u0442\u0441\u044F \u043A \u043E\u0434\u043D\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438.","csv.invalid":"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C CSV. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u0443 \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 RvtIO \u0441 \u0443\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C elementId.","csv.noGeometry":"\u0423 \u044D\u0442\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430 \u043D\u0435\u0442 \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u0438 \u0432 \u043C\u043E\u0434\u0435\u043B\u0438.","csv.search":"\u041F\u043E\u0438\u0441\u043A \u043F\u043E ID \u0438 \u0438\u043C\u0435\u043D\u0438","csv.searchPlaceholder":"ID \u0438\u043B\u0438 \u0438\u043C\u044F","csv.allCategories":"\u0412\u0441\u0435 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438","csv.groupByCategory":"\u0413\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F\u043C","csv.categoryTotals":"\u0418\u0442\u043E\u0433\u0438 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438","csv.totals":"\u0418\u0442\u043E\u0433\u0438 \u0432\u044B\u0431\u043E\u0440\u043A\u0438","csv.quantity.length_m":"\u0414\u043B\u0438\u043D\u0430","csv.quantity.area_m2":"\u041F\u043B\u043E\u0449\u0430\u0434\u044C","csv.quantity.volume_m3":"\u041E\u0431\u044A\u0451\u043C","csv.unit.length_m":"\u043C","csv.unit.area_m2":"\u043C\xB2","csv.unit.volume_m3":"\u043C\xB3","csv.outsideFilters":"\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0432\u043D\u0435 \u0444\u0438\u043B\u044C\u0442\u0440\u0430.","csv.noResults":"\u041F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0441\u0442\u0440\u043E\u043A \u043D\u0435\u0442.","csv.previous":"\u041D\u0430\u0437\u0430\u0434","csv.next":"\u0414\u0430\u043B\u0435\u0435","csv.range":"{first}\u2013{last} \u0438\u0437 {total}","panel.views":"\u0412\u0438\u0434\u044B","panel.sections":"\u0421\u0435\u0447\u0435\u043D\u0438\u044F","panel.clashes":"\u041A\u043E\u043B\u043B\u0438\u0437\u0438\u0438","panel.bcf":"\u0422\u0435\u043C\u044B BCF","bcf.noView":"\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E\u0433\u043E \u0432\u0438\u0434\u0430","bcf.viewpoint":"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432\u0438\u0434 {index}","bcf.components":"\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u043E\u0432 \u2014 {missing}, \u043D\u0435\u043E\u0434\u043D\u043E\u0437\u043D\u0430\u0447\u043D\u044B\u0445 \u2014 {ambiguous}","panel.timeliner":"4D-\u0433\u0440\u0430\u0444\u0438\u043A","panel.links":"\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0444\u0430\u0439\u043B\u044B","group.navigation":"\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F","group.sections":"\u0421\u0435\u0447\u0435\u043D\u0438\u044F","group.measure":"\u0418\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F","group.display":"\u041E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435","group.view":"\u0412\u0438\u0434","tool.orbit":"\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435","tool.pan":"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430","tool.fit":"\u0412\u043F\u0438\u0441\u0430\u0442\u044C \u0432\u0441\u0451","tool.projection":"\u041F\u0435\u0440\u0441\u043F\u0435\u043A\u0442\u0438\u0432\u0430 / \u043E\u0440\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F","tool.mode2d":"\u0420\u0435\u0436\u0438\u043C 2D / 3D","sheets.label":"\u041B\u0438\u0441\u0442\u044B \u0438 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u043C\u043E\u0434\u0435\u043B\u0438","tool.plane":"\u041F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C \u0441\u0435\u0447\u0435\u043D\u0438\u044F","tool.box":"\u0411\u043E\u043A\u0441 \u0441\u0435\u0447\u0435\u043D\u0438\u044F","tool.resetSections":"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0435\u0447\u0435\u043D\u0438\u044F","tool.distance":"\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435","tool.displayMode":"\u0420\u0435\u0436\u0438\u043C \u043E\u0442\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F","tool.grids":"\u041E\u0441\u0438","tool.opacity":"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C","tool.fullscreen":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D",contextMenu:"\u041A\u043E\u043D\u0442\u0435\u043A\u0441\u0442\u043D\u043E\u0435 \u043C\u0435\u043D\u044E","menu.properties":"\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u0430","menu.hide":"\u0421\u043A\u0440\u044B\u0442\u044C","menu.isolate":"\u0418\u0437\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C","menu.showAll":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0451","menu.zoomTo":"\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C \u043A \u043E\u0431\u044A\u0435\u043A\u0442\u0443","menu.sectionBox":"\u0411\u043E\u043A\u0441 \u0441\u0435\u0447\u0435\u043D\u0438\u044F \u043F\u043E \u043E\u0431\u044A\u0435\u043A\u0442\u0443","menu.copyId":"\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C Id","menu.fitAll":"\u0412\u043F\u0438\u0441\u0430\u0442\u044C \u0432\u0441\u0451","menu.resetSections":"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u0435\u0447\u0435\u043D\u0438\u044F","menu.unavailable":"\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u043C\u043E\u0434\u0435\u043B\u0438",searchPlaceholder:"\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0438\u043C\u0435\u043D\u0438, \u0442\u0438\u043F\u0443, Id\u2026",noCategory:"\u0411\u0435\u0437 \u043A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0438",noMatches:"\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E","filters.title":"\u0424\u0438\u043B\u044C\u0442\u0440\u044B","filters.model":"\u041C\u043E\u0434\u0435\u043B\u044C-\u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A","filters.noLevel":"\u0411\u0435\u0437 \u0443\u0440\u043E\u0432\u043D\u044F","filters.all":"\u0412\u0441\u0435","filters.clear":"\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","filters.isolate":"\u0418\u0437\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F",idCopied:"Id \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D",copyFailed:"\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C Id",fullscreenUnavailable:"\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D","face.front":"\u0421\u043F\u0435\u0440\u0435\u0434\u0438","face.back":"\u0421\u0437\u0430\u0434\u0438","face.left":"\u0421\u043B\u0435\u0432\u0430","face.right":"\u0421\u043F\u0440\u0430\u0432\u0430","face.top":"\u0421\u0432\u0435\u0440\u0445\u0443","face.bottom":"\u0421\u043D\u0438\u0437\u0443","cube.title":"\u041A\u0443\u0431 \u0432\u0438\u0434\u0430","cube.up":"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u0432\u0435\u0440\u0445","cube.down":"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u043D\u0438\u0437","cube.left":"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u043B\u0435\u0432\u043E","cube.right":"\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0432\u043F\u0440\u0430\u0432\u043E","cube.home":"\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0432\u0438\u0434","sections.mode":"\u0420\u0435\u0436\u0438\u043C \u0441\u0435\u0447\u0435\u043D\u0438\u044F","sections.planes":"\u041F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438","sections.box":"\u0411\u043E\u043A\u0441","sections.off":"\u0412\u044B\u043A\u043B","sections.axis":"\u041E\u0441\u044C","sections.addPlane":"\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C","sections.noPlanes":"\u041F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0435\u0439 \u043D\u0435\u0442","sections.rotated":"\u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u0430","sections.custom":"\u041F\u0440\u043E\u0438\u0437\u0432\u043E\u043B\u044C\u043D\u0430\u044F","sections.position":"\u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438","sections.flip":"\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u0442\u043E\u0440\u043E\u043D\u0443","sections.enabled":"\u0412\u043A\u043B","sections.delete":"\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C","sections.keepInside":"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u043D\u0443\u0442\u0440\u0438","sections.cutInside":"\u0412\u044B\u0440\u0435\u0437\u0430\u0442\u044C \u0432\u043D\u0443\u0442\u0440\u0438","sections.fitSelection":"\u041F\u043E \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u043E\u043C\u0443","sections.showGizmo":"\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043C\u0430\u043D\u0438\u043F\u0443\u043B\u044F\u0442\u043E\u0440","sections.boxYaw":"\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0432\u043E\u043A\u0440\u0443\u0433 Z","sections.fill":"\u0417\u0430\u043B\u0438\u0432\u043A\u0430 \u0441\u0440\u0435\u0437\u043E\u0432","sections.fillUnavailable":"\u0417\u0430\u043B\u0438\u0432\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0431\u0435\u0437 \u0431\u0443\u0444\u0435\u0440\u0430 \u0442\u0440\u0430\u0444\u0430\u0440\u0435\u0442\u0430 WebGL","sections.fillNeedsMeshes":"\u0414\u043B\u044F \u0437\u0430\u043B\u0438\u0432\u043A\u0438 \u0441\u0435\u0447\u0435\u043D\u0438\u0439 \u043D\u0443\u0436\u043D\u0430 \u0437\u0430\u043C\u043A\u043D\u0443\u0442\u0430\u044F \u043F\u043E\u043B\u0438\u0433\u043E\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F","sections.maxPlanes":"\u041D\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 6 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0435\u0439","unit.m":"\u043C","display.materials":"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B","display.textures":"\u0422\u0435\u043A\u0441\u0442\u0443\u0440\u044B","display.white":"\u0411\u0435\u043B\u044B\u0439","display.wireframe":"\u041A\u0430\u0440\u043A\u0430\u0441","display.background":"\u0426\u0432\u0435\u0442 \u0444\u043E\u043D\u0430","display.backgroundReset":"\u0424\u043E\u043D \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E","display.bgCadDark":"CAD \u0442\u0451\u043C\u043D\u044B\u0439","display.bgPaper":"\u041B\u0438\u0441\u0442 \u0431\u0435\u043B\u044B\u0439","opacity.label":"\u041D\u0435\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0441\u0442\u044C","opacity.value":"{value} %","views.tour":"\u0422\u0443\u0440 \u043F\u043E \u0432\u0438\u0434\u0430\u043C","views.stop":"\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0442\u0443\u0440","clash.New":"\u041D\u043E\u0432\u0430\u044F","clash.Active":"\u0410\u043A\u0442\u0438\u0432\u043D\u0430\u044F","clash.Reviewed":"\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u0430","clash.Approved":"\u0423\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430","clash.Resolved":"\u0423\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u0430","task.construct":"\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E","task.demolish":"\u0421\u043D\u043E\u0441","task.temporary":"\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0435","player.title":"4D-\u043F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u0435\u043B\u044C","player.play":"\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438","player.pause":"\u041F\u0430\u0443\u0437\u0430","player.date":"\u0414\u0430\u0442\u0430 \u0433\u0440\u0430\u0444\u0438\u043A\u0430","player.speed":"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",truncated:"\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E {meshes} \u0438\u0437 {total} \u043C\u0435\u0448\u0435\u0439: \u043C\u043E\u0434\u0435\u043B\u044C \u043E\u0431\u0440\u0435\u0437\u0430\u043D\u0430 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u043E\u0439 MaxMeshVertices",familyIncomplete:"\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043D\u0435\u043F\u043E\u043B\u043D\u0430\u044F","familyType.title":"\u0422\u0438\u043F\u043E\u0440\u0430\u0437\u043C\u0435\u0440","familyType.saved":"\u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439","familyType.unavailable":"\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430","familyType.computed":"\u0420\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u043E \u043F\u043E \u0441\u0432\u044F\u0437\u044F\u043C \u0441\u0435\u043C\u0435\u0439\u0441\u0442\u0432\u0430","familyType.propertiesNote":"\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u043E\u043F\u0438\u0441\u044B\u0432\u0430\u044E\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 \u0442\u0438\u043F\u043E\u0440\u0430\u0437\u043C\u0435\u0440","familyType.reason.not-computed":"\u0420\u0430\u0441\u0447\u0451\u0442 \u0434\u0440\u0443\u0433\u0438\u0445 \u0442\u0438\u043F\u043E\u0440\u0430\u0437\u043C\u0435\u0440\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F","familyType.reason.unsupported-construct":"\u041A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0441\u0435\u043C\u0435\u0439\u0441\u0442\u0432\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F","familyType.reason.unrecognized-reference":"\u0412 \u0441\u0435\u043C\u0435\u0439\u0441\u0442\u0432\u0435 \u0435\u0441\u0442\u044C \u043D\u0435\u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C","familyType.reason.unverified-anchor":"\u041D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E, \u0447\u0442\u043E \u0432 \u0441\u0435\u043C\u0435\u0439\u0441\u0442\u0432\u0435 \u043D\u0435\u043F\u043E\u0434\u0432\u0438\u0436\u043D\u043E","familyType.reason.underdetermined":"\u0421\u0432\u044F\u0437\u0438 \u043D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u044E\u0442 \u0444\u043E\u0440\u043C\u0443 \u043E\u0434\u043D\u043E\u0437\u043D\u0430\u0447\u043D\u043E","familyType.reason.inconsistent":"\u0421\u0432\u044F\u0437\u0438 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0430\u0442 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0443","familyType.reason.saved-state-mismatch":"\u0420\u0430\u0441\u0447\u0451\u0442 \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u0443\u044E \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044E","familyType.reason.degenerate-geometry":"\u041A\u043E\u043D\u0442\u0443\u0440\u044B \u0432\u044B\u0440\u043E\u0436\u0434\u0430\u044E\u0442\u0441\u044F \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u044E\u0442\u0441\u044F","familyType.reason.too-large":"\u0413\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u043D\u0435 \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435","familyType.reason.failed":"\u0420\u0430\u0441\u0447\u0451\u0442 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u043F\u0440\u0435\u0440\u0432\u0430\u043D \u043E\u0448\u0438\u0431\u043A\u043E\u0439",language:"\u042F\u0437\u044B\u043A",auto:"\u0410\u0432\u0442\u043E",model3d:"3D-\u043C\u043E\u0434\u0435\u043B\u044C",retry:"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443",finding:"\u041F\u043E\u0438\u0441\u043A \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430\u2026",streamLod:"{size} \u041C\u0438\u0411 \xB7 \u0442\u043E\u0447\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F {shown}/{total}",streamMesh:"{size} \u041C\u0438\u0411 \xB7 \u041A\u043B\u0430\u0441\u0442\u0435\u0440\u043E\u0432 {visible} \xB7 \u0423\u0442\u043E\u0447\u043D\u044F\u0435\u0442\u0441\u044F {fallback}",streamTiles:"\u0423\u0447\u0430\u0441\u0442\u043A\u043E\u0432 {areas} \xB7 \u0414\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F {shown}/{total} \xB7 {size}/{limit} \u041C\u0438\u0411"},en:{elements:"Elements",noGeometry:"No geometry",contextLost:"The graphics context was lost \u2014 reload the page",noWebGL:"This page needs a browser with WebGL 2",badData:"The model data could not be read",tooLarge:"The model is too large for this viewer: {count} objects with geometry, the limit is {limit}",selected:"Selected",close:"Close","scanMap.title":"Minimap","scanMap.plan":"Point cloud floor plan","scanMap.metres":"m","scanMap.choosePhoto":"Open photo panorama\u2026","scanMap.spheres":"Panorama spheres in 3D","scanMap.photo":"Photo panorama","scanMap.intensity":"Intensity","scanMap.goToStation":"Move to station {name}","scanMap.photoControls":"Photo panorama. Arrow keys turn the camera, the wheel zooms.","scanMap.loading":"Loading photograph\u2026","scanMap.photoError":"Could not open the spherical photograph.","scanMap.enlargePhoto":"Enlarge","scanMap.shrinkPhoto":"Restore size","scanMap.size":"Minimap size","scanMap.small":"Small","scanMap.medium":"Medium","scanMap.large":"Large","scanMap.zoomIn":"Zoom in on minimap","scanMap.zoomOut":"Zoom out on minimap","scanMap.reset":"Fit the whole plan","scanMap.levels":"Minimap levels","scanMap.allLevels":"All heights","scanMap.level":"Level {n}","scanMap.addLevel":"Create level from panorama","scanMap.removeLevel":"Remove selected level","scanMap.autoButton":"Auto","scanMap.autoLevels":"Detect levels by station height","scanMap.noLevels":"Station heights have no clear groups.","scanMap.levelsAdded":"Levels added from station heights.","scanMap.levelsExist":"Existing levels already cover these height ranges.","scanMap.levelAdded":"Level created.","scanMap.levelTemporary":"Levels will stay available until you close this page.","scanMap.cancel":"Cancel","scanMap.pickLower":"Click the lower level elevation.","scanMap.pickUpper":"Lower elevation {z}. Now click the upper elevation.","scanMap.noLowerHit":"No scan points along that ray. Choose a nearby lower elevation.","scanMap.noUpperHit":"No scan points along that ray. Choose a nearby upper elevation.","scanMap.upperAboveLower":"The upper elevation must be above {z}.",elementGroup:"Element",id:"Id",category:"Category",type:"Type",level:"Level",sourceId:"Source ID",link:"Link",panels:"Panels","panel.model":"Model","panel.elements":"Element table","csv.open":"Open element CSV","csv.download":"Download CSV","csv.choose":"Choose the CSV exported with this model.","csv.loading":"Reading CSV\u2026","csv.loaded":"{file} \xB7 Linked to 3D: {matched} of {total}","csv.noMatch":"{file} \xB7 No matches. Check that the CSV belongs to this model.","csv.conflicts":"Rows excluded due to conflicting uniqueId values: {count}. Check that the files belong to the same model.","csv.invalid":"Could not read the CSV. Choose an RvtIO element table with unique elementId values.","csv.noGeometry":"This element has no geometry in the model.","csv.search":"Search by ID and name","csv.searchPlaceholder":"ID or name","csv.allCategories":"All categories","csv.groupByCategory":"Group by category","csv.categoryTotals":"Category totals","csv.totals":"Filtered totals","csv.quantity.length_m":"Length","csv.quantity.area_m2":"Area","csv.quantity.volume_m3":"Volume","csv.unit.length_m":"m","csv.unit.area_m2":"m\xB2","csv.unit.volume_m3":"m\xB3","csv.outsideFilters":"The selected element is outside the filter.","csv.noResults":"No matching rows.","csv.previous":"Previous","csv.next":"Next","csv.range":"{first}\u2013{last} of {total}","panel.views":"Views","panel.sections":"Sections","panel.clashes":"Clashes","panel.bcf":"BCF topics","bcf.noView":"No view available","bcf.viewpoint":"Open viewpoint {index}","bcf.components":"Components missing \u2014 {missing}, ambiguous \u2014 {ambiguous}","panel.timeliner":"4D schedule","panel.links":"Linked files","group.navigation":"Navigation","group.sections":"Sections","group.measure":"Measure","group.display":"Display","group.view":"View","tool.orbit":"Orbit","tool.pan":"Pan","tool.fit":"Fit all","tool.projection":"Perspective / orthographic","tool.mode2d":"2D / 3D mode","sheets.label":"Sheets and Model Space","tool.plane":"Section plane","tool.box":"Section box","tool.resetSections":"Reset sections","tool.distance":"Distance","tool.displayMode":"Display mode","tool.grids":"Grids","tool.opacity":"Transparency","tool.fullscreen":"Full screen",contextMenu:"Context menu","menu.properties":"Properties","menu.hide":"Hide","menu.isolate":"Isolate","menu.showAll":"Show all","menu.zoomTo":"Zoom to object","menu.sectionBox":"Section box around object","menu.copyId":"Copy Id","menu.fitAll":"Fit all","menu.resetSections":"Reset sections","menu.unavailable":"Unavailable for this model",searchPlaceholder:"Search by name, type, Id\u2026",noCategory:"No category",noMatches:"No matches","filters.title":"Filters","filters.model":"Source model","filters.noLevel":"No level","filters.all":"All","filters.clear":"Clear","filters.isolate":"Isolate matches",idCopied:"Id copied",copyFailed:"Could not copy Id",fullscreenUnavailable:"Fullscreen is not available","face.front":"Front","face.back":"Back","face.left":"Left","face.right":"Right","face.top":"Top","face.bottom":"Bottom","cube.title":"View cube","cube.up":"Rotate up","cube.down":"Rotate down","cube.left":"Rotate left","cube.right":"Rotate right","cube.home":"Home view","sections.mode":"Section mode","sections.planes":"Planes","sections.box":"Box","sections.off":"Off","sections.axis":"Axis","sections.addPlane":"Add plane","sections.noPlanes":"No planes","sections.rotated":"rotated","sections.custom":"Custom","sections.position":"Plane position","sections.flip":"Flip side","sections.enabled":"On","sections.delete":"Delete plane","sections.keepInside":"Show inside","sections.cutInside":"Cut inside","sections.fitSelection":"Fit to selection","sections.showGizmo":"Show gizmo","sections.boxYaw":"Rotation around Z","sections.fill":"Fill cut faces","sections.fillUnavailable":"Section fill requires a WebGL stencil buffer","sections.fillNeedsMeshes":"Section fill requires closed mesh geometry","sections.maxPlanes":"At most 6 planes","unit.m":"m","display.materials":"Materials","display.textures":"Textures","display.white":"White","display.wireframe":"Wireframe","display.background":"Background color","display.backgroundReset":"Reset background","display.bgCadDark":"CAD dark","display.bgPaper":"Paper white","opacity.label":"Opacity","opacity.value":"{value}%","views.tour":"Play tour","views.stop":"Stop tour","clash.New":"New","clash.Active":"Active","clash.Reviewed":"Reviewed","clash.Approved":"Approved","clash.Resolved":"Resolved","task.construct":"Construct","task.demolish":"Demolish","task.temporary":"Temporary","player.title":"4D player","player.play":"Play","player.pause":"Pause","player.date":"Schedule date","player.speed":"Speed",truncated:"Showing {meshes} of {total} meshes: the model was truncated by the MaxMeshVertices setting",familyIncomplete:"Incomplete geometry","familyType.title":"Family type","familyType.saved":"saved","familyType.unavailable":"Geometry unavailable","familyType.computed":"Computed from the family constraints","familyType.propertiesNote":"Properties describe the saved type","familyType.reason.not-computed":"Other types are not computed yet","familyType.reason.unsupported-construct":"A family construct is not supported yet","familyType.reason.unrecognized-reference":"The family has an unrecognised relation","familyType.reason.unverified-anchor":"The fixed references are not verified","familyType.reason.underdetermined":"The relations do not determine the shape","familyType.reason.inconsistent":"The relations contradict each other","familyType.reason.saved-state-mismatch":"The saved geometry is not reproduced","familyType.reason.degenerate-geometry":"Contours collapse or cross","familyType.reason.too-large":"The geometry does not fit the page","familyType.reason.failed":"The page could not compute the type",language:"Language",auto:"Auto",model3d:"3D model",retry:"Retry downloads",finding:"Finding element\u2026",streamLod:"{size} MiB \xB7 full detail {shown}/{total}",streamMesh:"{size} MiB \xB7 Clusters {visible} \xB7 Refining {fallback}",streamTiles:"{areas} areas \xB7 Detail {shown}/{total} \xB7 {size}/{limit} MiB"}},bp="ioviewer-language",Mp=globalThis.parent&&globalThis.parent!==globalThis&&Xs(new URLSearchParams(location.hash.slice(1)).get("ioextendLang")),Zh=new URLSearchParams(globalThis.location?.search).get("lang"),Sp=Zh==="auto"?Zh:Xs(Zh)??_p(bp),mn=Mp||Xs(Sp)||mp(globalThis.navigator?.languages?.length?navigator.languages:[globalThis.navigator?.language]),Li=new Intl.NumberFormat(mn).format;function X(i,e=mn,t){let n=yp[e]?.[i]??yp.en[i];if(n===void 0)throw new Error(`Missing UI string '${i}'.`);return t?n.replace(/\{(\w+)\}/g,(s,r)=>t[r]):n}function wp(){if(document.documentElement.lang=mn,document.querySelector("canvas").setAttribute("aria-label",X("model3d")),Mp)return;let i=document.createElement("select");i.id="ioviewer-language",i.className="ioviewer-floating",i.setAttribute("aria-label",X("language")),i.append(new Option(X("auto"),"auto"),...$h.map(gp)),i.value=Xs(Sp)??"auto",i.addEventListener("change",()=>{xp(bp,i.value);let e=new URL(location.href);e.searchParams.set("lang",i.value),location.replace(e)}),document.querySelector("#ioviewer-ui").append(i)}var Ep=new C(0,0,1),vl=Math.PI/2-.01;function Ap(i,e,t=4){return Math.hypot(e.x-i.x,e.y-i.y)<=t}function Rp(i,e,t,n,s,r){let o=i.clone().sub(t),a=e.clone().sub(t),l=u=>(o.applyQuaternion(u),a.applyQuaternion(u));l(new Ft().setFromAxisAngle(Ep,-n*r));let c=a.clone().sub(o).normalize(),h=c.clone().cross(Ep);if(h.lengthSq()>1e-12){let u=Math.asin(ht.clamp(c.z,-1,1)),d=ht.clamp(s*r,u-vl,u+vl);l(new Ft().setFromAxisAngle(h.normalize(),-d))}return{position:o.add(t),target:a.add(t)}}function Cp(i,e,t,n){let s=r=>r.clone().sub(t).multiplyScalar(n).add(t);return{position:s(i),target:s(e)}}var wb=.85,Eb=100/3;function Ip(i,e,t){let n=i*(e===1?Eb:e===2?t:1);return ht.clamp(wb**(-n/100),.5,2)}var Kh=(i,e)=>e>=i?"window":"crossing";function Pp(i,e,t){let n=Tp(i.position,i.target),s=Tp(e.position,e.target),r=n.azimuth??s.azimuth??0,o=s.azimuth??r,a=ht.euclideanModulo(o-r+Math.PI,2*Math.PI)-Math.PI,l=(_,g)=>_+(g-_)*t,c=r+a*t,h=ht.clamp(l(n.elevation,s.elevation),-vl,vl),u=l(n.distance,s.distance),d=i.target.clone().lerp(e.target,t),f=Math.cos(h)*u;return{position:d.clone().add(new C(f*Math.cos(c),f*Math.sin(c),Math.sin(h)*u)),target:d}}function Lp(i,e,t,n){let s=i.position.clone().sub(i.target),r=e.position.clone().sub(e.target),o=s.length(),a=r.length();s.normalize(),r.normalize();let l=new Ft().setFromUnitVectors(s,r),c=t.clone().applyQuaternion(l),h=new C().setFromMatrixColumn(new $e().lookAt(e.position,e.target,n),1),u=r.dot(new C().crossVectors(c,h)),d=Math.atan2(Math.abs(u)<1e-9?0:u,c.dot(h)),f=new Ft;return p=>{f.identity().slerp(l,p);let _=s.clone().applyQuaternion(f),g=i.target.clone().lerp(e.target,p),m=_.clone().multiplyScalar(ht.lerp(o,a,p)).add(g),v=t.clone().applyQuaternion(f).applyAxisAngle(_,d*p);return{position:m,target:g,up:v}}}function Tp(i,e){let t=i.clone().sub(e),n=t.length(),s=Math.hypot(t.x,t.y);return{distance:n,elevation:n>1e-12?Math.asin(ht.clamp(t.z/n,-1,1)):0,azimuth:s>1e-9*Math.max(n,1e-12)?Math.atan2(t.y,t.x):null}}var Tb=.005,Dp=new C(1,-1,.8).normalize(),Jh=.01,Np=1e-6,Ab=64,Up=1.05,Rb=5e3,yl=(i,e)=>new CustomEvent(i,{detail:e});function Fp({bbox:i,grids:e}){let t=r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite);if(!t(i?.min)||!t(i?.max))return!0;let n=new ct(new C(...i.min),new C(...i.max));if(n.isEmpty())return!0;let s=new C;for(let r of e??[])for(let o of Vr(r)){if(!t(o))return!0;n.expandByPoint(s.fromArray(o))}return n.getSize(s).length()*Up>Jh*Rb}var bl=class extends EventTarget{constructor(e,t,{pick:n=()=>null,visibleBox:s=()=>new ct}={}){super(),this.dom=t,this.pick=n,this.visibleBox=s,this.target=new C,this.leftButtonMode="orbit",this.is2D=!1,this._saved3D=null,this._perspective=e,this._defaultFov=e.fov,this._orthographic=new hi(-1,1,1,-1),this.camera=e,this._drag=null,this._wheelPick=null,this._animation=0,this._overlay=null,this._bounds=null,this._extraBounds=new Map,this._unsizedFit=null,t.style.touchAction="none",t.addEventListener("pointerdown",r=>this._down(r)),t.addEventListener("pointermove",r=>this._move(r)),t.addEventListener("pointerup",r=>this._up(r)),t.addEventListener("pointercancel",()=>this._end()),t.addEventListener("lostpointercapture",r=>this._lostCapture(r)),window.addEventListener("blur",()=>this._end()),t.addEventListener("wheel",r=>this._wheel(r),{passive:!1}),t.addEventListener("contextmenu",r=>r.preventDefault())}setLeftButtonMode(e){if(e!=="orbit"&&e!=="pan")throw new RangeError(`Unknown left button mode: ${e}`);this.leftButtonMode=e}setProjection(e){if(e!=="perspective"&&e!=="orthographic")throw new RangeError(`Unknown projection: ${e}`);let t=e==="perspective"?this._perspective:this._orthographic,n=this.camera;if(t!==n){this._stopAnimation(),t.position.copy(n.position),n.isOrthographicCamera&&t.position.sub(this.target).divideScalar(n.zoom).add(this.target),t.zoom=1,t.quaternion.copy(n.quaternion),t.up.copy(n.up),n.parent?.add(t),n.parent?.remove(n);for(let s of[...n.children])t.add(s);this.camera=t,this.resize()}}get awaitingSize(){return this._unsizedFit!==null||!!this._saved3D?.unsizedFit}get view3D(){let{position:e,target:t}=this._saved3D??{position:this.camera.position,target:this.target};return{position:e.clone(),target:t.clone()}}_hasSize(){return this.dom.clientWidth>0&&this.dom.clientHeight>0}_aspect(){return this._hasSize()?this.dom.clientWidth/this.dom.clientHeight:1}resize(){if(this.awaitingSize&&this._hasSize()){let r=this._unsizedFit,o=this._saved3D;this._unsizedFit=null,o?.unsizedFit&&(o.position=this._fitPosition(o.unsizedFit,o.position.clone().sub(o.target)),o.unsizedFit=null),r?this.fitBox(r,!1):this.resize(),this.dispatchEvent(new Event("sizedfit"));return}let e=this.camera,t=this._aspect(),n=Math.max(e.position.distanceTo(this.target),1e-6);if(e.isPerspectiveCamera)e.aspect=t;else{let r=n*Math.tan(ht.degToRad(this._perspective.fov/2));Object.assign(e,{top:r,bottom:-r,left:-r*t,right:r*t})}let s=this._rangeSphere();if(s){let r=s.center.clone().sub(e.position),o=new C(0,0,-1).applyQuaternion(e.quaternion);e.far=Math.max(1e-6,(r.length()+s.radius)*Up);let a=r.dot(o)-s.radius;e.near=Math.max(a*.95,Math.min(Jh,e.far/2))}e.updateProjectionMatrix(),this.dispatchEvent(new Event("change"))}setExtraBounds(e,t){t&&!t.isEmpty()?this._extraBounds.set(e,t.clone()):this._extraBounds.delete(e),this.resize()}_rangeSphere(){let e=this._visibleBounds()?.sphere??null;if(this._extraBounds.size===0)return e;let t=e?this._bounds.box.clone():new ct;for(let n of this._extraBounds.values())t.union(n);return t.getBoundingSphere(new Ot)}invalidateBounds(){this._bounds=null}_visibleBounds(){if(!this._bounds){let e=this.visibleBox();this._bounds={box:e,sphere:e.isEmpty()?null:e.getBoundingSphere(new Ot)}}return this._bounds.sphere&&this._bounds}_fitPosition(e,t){let n=e.getBoundingSphere(new Ot),s=Math.max(n.radius,.001),r=ht.degToRad(this._perspective.fov/2),o=s/Math.sin(Math.min(r,Math.atan(Math.tan(r)*this._aspect())));return t.lengthSq()<1e-12&&t.copy(Dp),t.normalize().multiplyScalar(o).add(n.center)}fitBox(e,t=!0){if(e.isEmpty())return;let n=e.getBoundingSphere(new Ot);if(this.is2D){this.setProjection("orthographic"),this.camera.up.set(0,1,0);let r=e.getSize(new C),o=Math.max(r.x,r.y,n.radius*2,.01),a=e.getCenter(new C),l=new C(a.x,a.y,e.max.z+o*2);this._set(l,a);let c=Math.max(this._aspect(),.001),h=Math.max(this.camera.top,1e-6),u=Math.max(r.y/2,r.x/(2*c),1e-4)*1.06;this.camera.zoom=h/u,this.resize(),this._hasSize()||(this._unsizedFit=e.clone());return}let s=this._fitPosition(e,this.camera.position.clone().sub(this.target));t?this.animateTo({position:s,target:n.center}):(this.camera.zoom=1,this._set(s,n.center),this._hasSize()||(this._unsizedFit=e.clone()))}set2DMode(e,t=null,n=!1){let s=!!e;if(s===this.is2D){s&&t&&!t.isEmpty()&&this.fitBox(t,n);return}if(this._stopAnimation(),s){this._saved3D={projection:this.camera.isOrthographicCamera?"orthographic":"perspective",position:this.camera.position.clone(),target:this.target.clone(),zoom:this.camera.zoom,leftButtonMode:this.leftButtonMode,unsizedFit:this._unsizedFit},this.is2D=!0,this.setProjection("orthographic"),this.leftButtonMode="pan";let r=t&&!t.isEmpty()?t:this.visibleBox();this.fitBox(r,!1)}else{this.is2D=!1,this.camera.up.set(0,0,1);let r=this._saved3D;if(this._saved3D=null,r)this.setProjection(r.projection),this.leftButtonMode=r.leftButtonMode,this.camera.zoom=r.zoom,this._set(r.position,r.target),this._unsizedFit=r.unsizedFit;else{this.setProjection("perspective"),this.leftButtonMode="orbit";let o=t&&!t.isEmpty()?t:this.visibleBox();if(!o.isEmpty()){let a=o.getCenter(new C),l=Math.max(o.getBoundingSphere(new Ot).radius,1);this._set(a.clone().addScaledVector(Dp,l*2.5),a),this.fitBox(o,!1)}}}this.dispatchEvent(yl("mode2d",{enabled:this.is2D}))}zoomToBox(e){this.fitBox(e,!0)}resetCameraStyle(){this._perspective.fov=this._defaultFov,this.camera.up.set(0,0,1)}restoreViewCamera({position:e,target:t,up:n,fov:s,orthographicHeight:r}){let o=new C(...e),a=new C(...t);if(this.resetCameraStyle(),!n){this.animateTo({position:o,target:a});return}this._stopAnimation(),this.camera.up.fromArray(n),this._perspective.fov=s??this._defaultFov;let l=Math.max(o.distanceTo(a),1e-6);this.camera.zoom=r==null?1:2*l*Math.tan(ht.degToRad(this._perspective.fov/2))/r,this._set(o,a)}animateTo({position:e,target:t,zoom:n=1,overPole:s=!1},r=400){this._stopAnimation();let o={position:this.camera.position.clone(),target:this.target.clone()},a={position:e??o.position,target:t??o.target},l=this.camera.zoom,c=s?Lp(o,a,new C(0,1,0).applyQuaternion(this.camera.quaternion),this.camera.up):d=>Pp(o,a,d),h=performance.now(),u=d=>{let f=Math.min((d-h)/r,1),p=f*f*(3-2*f),_=c(p);this.camera.isOrthographicCamera&&(this.camera.zoom=ht.lerp(l,n,p)),this._set(_.position,_.target,_.up),this._animation=f<1?requestAnimationFrame(u):0};this._animation=requestAnimationFrame(u)}get animating(){return this._animation!==0}_stopAnimation(){cancelAnimationFrame(this._animation),this._animation=0}_set(e,t,n){if(this._unsizedFit=null,this.camera.position.copy(e),this.target.copy(t),n){let s=this.camera.up.clone();this.camera.up.copy(n),this.camera.lookAt(t),this.camera.up.copy(s)}else this.camera.lookAt(t);this.resize()}_down(e){this._end(),this._stopAnimation(),this.dom.setPointerCapture(e.pointerId),e.preventDefault();let t=e.button===0&&e.shiftKey?"box":e.button===0&&!this.is2D&&this.leftButtonMode==="orbit"?"orbit":"pan",n={x:e.clientX,y:e.clientY},s=null;t==="orbit"&&(s=this.pick(n.x,n.y),s||(s=this._visibleBounds()?.sphere.center.clone()??this.target.clone())),this._drag={id:e.pointerId,button:e.button,mode:t,pivot:s,down:n,last:n,moved:!1}}_anchor(e,t){let n=this.pick(e,t);if(n)return n;let s=this.dom.getBoundingClientRect(),r=s.left+s.width/2,o=s.top+s.height/2;return e===r&&t===o?null:this.pick(r,o)}_gestureDepth(e,t){let n=this.camera,s=e?e.clone().sub(n.position).dot(t):0;return Math.max(Np,n.position.distanceTo(this.target),s)}_move(e){let t=this._drag;if(!t||e.pointerId!==t.id)return;if(e.buttons===0)return this._end();let n={x:e.clientX,y:e.clientY};if(!t.moved&&Ap(t.down,n))return;t.moved=!0;let s=n.x-t.last.x,r=n.y-t.last.y;if(t.last=n,t.mode==="box")this._drawRect(t.down,n);else if(t.mode==="orbit"){let o=Rp(this.camera.position,this.target,t.pivot,s,r,Tb);this._set(o.position,o.target)}else this._pan(s,r)}_pan(e,t){let n=this.camera,s=Math.max(this.dom.clientHeight,1);if(n.isPerspectiveCamera&&this._drag.depth===void 0){let{x:c,y:h}=this._drag.down;this._drag.depth=this._gestureDepth(this._anchor(c,h),n.getWorldDirection(new C))}let r=n.isPerspectiveCamera?2*this._drag.depth*Math.tan(ht.degToRad(n.fov/2))/(s*n.zoom):(n.top-n.bottom)/n.zoom/s,o=new C(1,0,0).applyQuaternion(n.quaternion),a=new C(0,1,0).applyQuaternion(n.quaternion),l=o.multiplyScalar(-e*r).addScaledVector(a,t*r);this._set(n.position.clone().add(l),this.target.clone().add(l))}_up(e){let t=this._drag;if(!t||e.pointerId!==t.id||e.button!==t.button)return;let n={x:e.clientX,y:e.clientY};if(this._end(),t.mode==="box"&&t.moved){let s={x:Math.min(t.down.x,n.x),y:Math.min(t.down.y,n.y),width:Math.abs(n.x-t.down.x),height:Math.abs(n.y-t.down.y)},r=Kh(t.down.x,n.x);this.dispatchEvent(yl("boxselect",{rect:s,mode:r,ctrl:e.ctrlKey,shift:e.shiftKey}))}else!t.moved&&t.button===0?this.dispatchEvent(yl("click",{x:n.x,y:n.y,button:0,ctrl:e.ctrlKey,shift:e.shiftKey})):!t.moved&&t.button===2&&this.dispatchEvent(yl("contextmenu",{x:n.x,y:n.y}))}_lostCapture(e){this._drag&&e.buttons?this.dom.setPointerCapture(this._drag.id):this._end()}_end(){this._drag=null,this._overlay?.remove(),this._overlay=null}_drawRect(e,t){this._overlay||(this._overlay=document.createElement("div"),Object.assign(this._overlay.style,{position:"fixed",pointerEvents:"none",border:"1px solid #2563eb",background:"rgba(37,99,235,0.12)"}),(this.dom.parentElement??document.body).appendChild(this._overlay)),Object.assign(this._overlay.style,{borderStyle:Kh(e.x,t.x)==="window"?"solid":"dashed",left:`${Math.min(e.x,t.x)}px`,top:`${Math.min(e.y,t.y)}px`,width:`${Math.abs(t.x-e.x)}px`,height:`${Math.abs(t.y-e.y)}px`})}_wheel(e){if(e.preventDefault(),e.deltaY===0)return;this._stopAnimation();let t=Ip(e.deltaY,e.deltaMode,this.dom.clientHeight),n=this.camera,s=n.position.distanceTo(this.target),r=this._visibleBounds()?.sphere.radius??0,o=Ab*Math.max(r,.001);if(n.isOrthographicCamera){let{left:_,top:g,width:m,height:v}=this.dom.getBoundingClientRect();if(!m||!v)return;let w=ht.clamp(n.zoom/t,Math.max(1e-6,Math.min(n.zoom,s/o)),1e6);if(w===n.zoom)return;let S=new C((2*(e.clientX-_)/m-1)*n.right,(1-2*(e.clientY-g)/v)*n.top,0).multiplyScalar(1/n.zoom-1/w).applyQuaternion(n.quaternion);n.zoom=w,this._set(n.position.clone().add(S),this.target.clone().add(S));return}this._wheelPick||(this._wheelPick={point:this._anchor(e.clientX,e.clientY)},requestAnimationFrame(()=>this._wheelPick=null));let a=n.getWorldDirection(new C),l=this._gestureDepth(this._wheelPick.point,a);if(!Number.isFinite(l))return;let c=Math.min(Jh,Math.max(Np,r)),h=ht.clamp(l*t,c,Math.max(l,o))/l;if(h===1)return;let u=n.position.clone().addScaledVector(a,l),d=this._wheelPick.point,f=d&&d.clone().sub(n.position).dot(a)>=c?d:u,p=Cp(n.position,u,f,h);this._set(p.position,p.target)}};function q(i,e,t){let n=document.createElement(i);return e&&(n.className=e),t!==void 0&&(n.textContent=t),n}function tn(i,e,t){let n=q("button",i);return n.type="button",n.innerHTML=e,n.title=t,n.setAttribute("aria-label",t),n}function qs(i){i.preventDefault(),i.stopPropagation()}function Ml(i){qs(i);let e=i.button===2,t=()=>{window.removeEventListener("pointerup",n,!0),setTimeout(()=>{window.removeEventListener("click",qs,!0),e&&window.removeEventListener("contextmenu",qs,!0)})},n=s=>{qs(s),t()};window.addEventListener("pointerup",n,!0),window.addEventListener("click",qs,!0),e&&window.addEventListener("contextmenu",qs,!0)}function Zr(i,e,t,n){let s=e.clone().applyMatrix4(t.matrixWorldInverse).z<0,r=e.clone().project(t);i.hidden=!(s&&Math.abs(r.x)<=1&&Math.abs(r.y)<=1),!i.hidden&&(i.style.left=`${n.left+(r.x+1)/2*n.width}px`,i.style.top=`${n.top+(1-r.y)/2*n.height}px`)}var vt=i=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg>`,Op='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12L4 7.5M12 12v9"/>',st={familyType:vt('<rect x="3" y="3" width="11" height="11" rx="1.5"/><rect x="10" y="10" width="11" height="11" rx="1.5"/>'),model:vt('<path d="M4 6h2M10 6h10M4 12h2M10 12h10M4 18h2M10 18h10"/>'),elements:vt('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M10 9v11"/>'),views:vt('<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3"/>'),sections:vt('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>'),clashes:vt('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>'),bcf:vt('<path d="M4 4h16v13H9l-5 4z"/><path d="M8 8h8M8 12h5"/>'),timeliner:vt('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),links:vt('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),orbit:vt('<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/>'),pan:vt('<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>'),fit:vt('<path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/>'),projection:vt(Op),mode2d:vt('<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 9h4v3H7v3h4M14 9v6h2a3 3 0 0 0 0-6z"/>'),plane:vt('<path d="M3 17l5-6h13l-5 6z"/><path d="M12 14V4M9 7l3-3 3 3"/>'),box:vt(`<g stroke-dasharray="3 2.5">${Op}</g>`),resetSections:vt('<circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/>'),distance:vt('<path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/>'),displayMode:vt('<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'),grids:vt('<path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>'),opacity:vt('<path d="M12 3l6 8a6 6 0 1 1-12 0z"/>'),fullscreen:vt('<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>'),close:vt('<path d="M6 6l12 12M18 6L6 18"/>'),chevron:vt('<path d="M9 6l6 6-6 6"/>'),flip:vt('<path d="M4 12h16"/><path d="M9 8l3-4 3 4M9 16l3 4 3-4"/>'),remove:vt('<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>'),play:vt('<path d="M7 4l13 8-13 8z"/>'),pause:vt('<path d="M8 4v16M16 4v16"/>'),home:vt('<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/>')};var Kr=new C(0,0,1),gn={right:new C(1,0,0),left:new C(-1,0,0),back:new C(0,1,0),front:new C(0,-1,0),top:new C(0,0,1),bottom:new C(0,0,-1)},Cb={right:Kr,left:Kr,back:Kr,front:Kr,top:gn.back,bottom:gn.front},ns=.7,Ib=ht.degToRad(1),Bp=.01,zp=96,Sl=1.75;function kp(i){let e=i.split("-"),t=new C;for(let n of e){if(!Object.hasOwn(gn,n))throw new RangeError(`Unknown view cube region: ${i}`);t.add(gn[n])}if(new Set(e).size!==e.length||t.lengthSq()!==e.length)throw new RangeError(`Unknown view cube region: ${i}`);return t.normalize()}function Pb(i){let e=[];return Math.abs(i.z)>=ns&&e.push(i.z>0?"top":"bottom"),Math.abs(i.y)>=ns&&e.push(i.y>0?"back":"front"),Math.abs(i.x)>=ns&&e.push(i.x>0?"right":"left"),e.join("-")}function jh(i,e=Ib){let t=i.clone().normalize(),n=Math.cos(e);return Object.keys(gn).find(s=>t.dot(gn[s])>=n)??null}function Hp(i){let e=new C(i.x,i.y,0);if(e.lengthSq()<1e-24)return"front";e.normalize();let t=["front","right","back","left"],n=Math.max(...t.map(s=>e.dot(gn[s])));return t.find(s=>e.dot(gn[s])>=n-1e-9)}function Qh(i,e){return gn[Hp(e)].clone().multiplyScalar(Math.sin(Bp)).addScaledVector(gn[i],Math.cos(Bp))}function Lb(i,e){let t=jh(i);if(!t)return null;let n=t==="top"||t==="bottom";if(e==="left"||e==="right")return(n?Qh(t,i):kp(t)).applyAxisAngle(Kr,e==="right"?Math.PI/2:-Math.PI/2);if(e!=="up"&&e!=="down")throw new RangeError(`Unknown arrow: ${e}`);if(!n)return Qh(e==="up"?"top":"bottom",i);let s=gn[Hp(i)];return e==="up"==(t==="top")?s.clone().negate():s.clone()}function Db(i,e){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");n.fillStyle="#2a2f38",n.fillRect(0,0,128,128),n.fillStyle="#cbd5e1",n.textAlign="center",n.textBaseline="middle",n.font=`600 26px ${e}`;let s=n.measureText(i).width;s>112&&(n.font=`600 ${Math.floor(2912/s)}px ${e}`),n.fillText(i,64,64);let r=new pr(t);return r.colorSpace=xt,r}var wl=class{constructor(e,t,n){this.controls=n,this.home=n.view3D,n.awaitingSize&&n.addEventListener("sizedfit",()=>this.home=n.view3D,{once:!0}),this.element=q("div","ioviewer-viewcube"),this.canvas=q("canvas","ioviewer-viewcube-canvas"),this.canvas.title=X("cube.title"),this.canvas.setAttribute("aria-label",X("cube.title")),this.element.append(this.canvas),this.error=null,this.renderer=this._createRenderer(),this.scene=new vn,this.camera=new hi(-Sl,Sl,Sl,-Sl,.1,10),this.faces=new Pt;let s=getComputedStyle(e).fontFamily;for(let[l,c]of Object.entries(gn)){let h=X(`face.${l}`),u=new Mt(new fn(2,2),new on({map:Db(h,s)})),d=Cb[l];u.quaternion.setFromRotationMatrix(new $e().makeBasis(d.clone().cross(c),d,c)),u.position.copy(c),u.name=l,u.userData.label=h,this.faces.add(u)}let r=new dn(new Yi(new Mn(2,2,2)),new an({color:"#5b6575"}));this.highlight=new Mt(new Mn(1,1,1),new on({color:"#2563eb",transparent:!0,opacity:.6})),this.highlight.visible=!1,this.scene.add(this.faces,r,this.highlight),this._raycaster=new Kn,this.hovered=null,this._pointer=null,this.element.addEventListener("contextmenu",l=>l.preventDefault());let o=l=>{this._pointer=[l.clientX,l.clientY],this._hover(this.regionAtClient(...this._pointer))&&this._render()};this.canvas.addEventListener("pointerenter",o),this.canvas.addEventListener("pointermove",o),this.canvas.addEventListener("pointerleave",()=>{this._pointer=null,this._hover(null)&&this._render()}),this.canvas.addEventListener("click",l=>{let c=this.regionAtClient(l.clientX,l.clientY);if(!c)return;let h=c==="top"||c==="bottom";this._look(h?Qh(c,n.camera.position.clone().sub(n.target)):kp(c))}),this.arrows=["up","down","left","right"].map(l=>{let c=tn("ioviewer-viewcube-arrow",st.chevron,X(`cube.${l}`));return c.dataset.arrow=l,c.addEventListener("click",h=>{h.detail&&c.blur(),this._arrow(l)}),c});let a=tn("ioviewer-viewcube-home",st.home,X("cube.home"));a.addEventListener("click",l=>{l.detail&&a.blur(),n.resetCameraStyle(),n.animateTo({position:this.home.position.clone(),target:this.home.target.clone()})}),this.element.append(...this.arrows,a),e.append(this.element),this.update()}_createRenderer(){this.canvas.addEventListener("webglcontextlost",t=>{t.stopImmediatePropagation(),this._fail(new Error("The view cube lost its WebGL context."))});let e=this.canvas.getContext("webgl2",{alpha:!0,antialias:!0});if(!e)return this._fail(new Error("WebGL 2 is not available for the view cube."));try{let t=new Ii({canvas:this.canvas,context:e,alpha:!0,antialias:!0});return t.setPixelRatio(window.devicePixelRatio),t.setSize(zp,zp),t}catch(t){return this._fail(t)}}_fail(e){return this.error=e,this.renderer=null,this.element.hidden=!0,null}_render(){if(this.renderer)try{this.renderer.render(this.scene,this.camera)}catch(e){this._fail(e)}}set2D(e){this.element.classList.toggle("ioviewer-viewcube-2d",!!e)}update(){if(!this.renderer)return;let e=this.controls.camera,t=!this.camera.quaternion.equals(e.quaternion);this.camera.quaternion.copy(e.quaternion),this.camera.position.set(0,0,5).applyQuaternion(e.quaternion),this.camera.updateMatrixWorld();let n=jh(e.position.clone().sub(this.controls.target))!==null;for(let s of this.arrows)s.hidden=!n;t&&this._pointer&&this._hover(this.regionAtClient(...this._pointer)),this._render()}regionAtClient(e,t){let n=this.canvas.getBoundingClientRect(),s=new He((e-n.left)/n.width*2-1,1-(t-n.top)/n.height*2);this._raycaster.setFromCamera(s,this.camera);let r=this._raycaster.intersectObjects(this.faces.children)[0];return r?Pb(r.point):null}_hover(e){if(e===this.hovered)return!1;if(this.hovered=e,this.highlight.visible=!!e,e){let t=e.split("-").reduce((a,l)=>a.add(gn[l]),new C),n=a=>a===0?[-ns,ns]:a>0?[ns,1.02]:[-1.02,-ns],[s,r,o]=t.toArray().map(n);this.highlight.scale.set(s[1]-s[0],r[1]-r[0],o[1]-o[0]),this.highlight.position.set((s[0]+s[1])/2,(r[0]+r[1])/2,(o[0]+o[1])/2)}return!0}_arrow(e){let n=this.controls.camera.position.clone().sub(this.controls.target),s=Lb(n,e);if(!s)return;let r=jh(n),o=r==="top"&&e==="up"||r==="bottom"&&e==="down";this._look(s,o)}_look(e,t=!1){let{controls:n}=this,s=n.camera.position.distanceTo(n.target);n.animateTo({position:e.clone().multiplyScalar(s).add(n.target),target:n.target.clone(),zoom:n.camera.zoom,overPole:t})}};var Nb=`
#include <common>
#ifdef IO_PICK_POINTS
uniform uint pointIndex;
uniform float pointSize;
flat varying uint vPoint;
flat varying uint vVertex;
#elif defined( IO_PICK_LINES )
attribute float lineSlot;
uniform sampler2D lineState;
varying float vLine;
#else
${Xr}
varying vec2 vSlot;
#endif
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec3 vPos;
#if defined( IO_PICK_DEPTH ) && !defined( IO_PICK_POINTS )
varying float vViewDepth;
#endif
void main() {
  #ifdef IO_PICK_POINTS
  vec3 transformed = position;
  gl_PointSize = pointSize;
  vPoint = pointIndex;
  vVertex = uint( gl_VertexID );
  #elif defined( IO_PICK_LINES )
  int lSlot = int( lineSlot + 0.5 );
  vec4 lState = texelFetch( lineState, ivec2( lSlot & 2047, lSlot >> 11 ), 0 );
  vec3 transformed = position;
  vLine = float( lSlot );
  #else
  ${qr}
  vec3 transformed = slotPosition;
  #endif
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>
  #if defined( IO_PICK_DEPTH ) && !defined( IO_PICK_POINTS )
  vViewDepth = -mvPosition.z;
  #endif
  vec4 wp = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  #endif
  vPos = ( modelMatrix * wp ).xyz;
  #ifdef IO_PICK_POINTS
  if ( pointSize <= 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #elif defined( IO_PICK_LINES )
  if ( lState.a == 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #else
  vSlot = vec2( float( slot >> 12 ), float( slot & 4095 ) );
  if ( state.a < 0.5 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  #endif
}`,Ub=`
#include <common>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec3 vPos;
#ifdef IO_PICK_POINTS
flat varying uint vPoint;
flat varying uint vVertex;
#elif defined( IO_PICK_LINES )
uniform float pointCount;
varying float vLine;
#else
varying vec2 vSlot;
#ifdef IO_PICK_DEPTH
varying float vViewDepth;
#endif
#endif
#if defined( IO_PICK_LINES ) && defined( IO_PICK_DEPTH )
varying float vViewDepth;
#endif
void main() {
  #include <clipping_planes_fragment>
  #include <logdepthbuf_fragment>
  #ifdef IO_PICK_POINTS
  uint id = 0x80000000u | vPoint;
  float sampleId = -float( vPoint + 1u );
  #elif defined( IO_PICK_LINES )
  uint lineIdx = uint( vLine + 0.5 );
  uint id = 0x40000000u | lineIdx;
  float sampleId = -( pointCount + float( lineIdx ) + 1.0 );
  #else
  float sampleId = floor( vSlot.x + 0.5 ) * 4096.0 + floor( vSlot.y + 0.5 ) + 1.0;
  uint id = uint( sampleId );
  #endif
  #if defined( IO_PICK_DEPTH )
  #ifdef IO_PICK_POINTS
  uint bits = vVertex;
  #else
  uint bits = floatBitsToUint( vViewDepth );
  #endif
  #elif defined( IO_PICK_RGBA8 )
  uint bits = id;
  #else
  gl_FragColor = vec4( vPos, sampleId );
  #endif
  #if defined( IO_PICK_DEPTH ) || defined( IO_PICK_RGBA8 )
  uvec4 bytes = ( uvec4( bits ) >> uvec4( 0u, 8u, 16u, 24u ) ) & 255u;
  gl_FragColor = vec4( bytes ) / 255.0;
  #endif
}`,Vp=i=>i&&{element:i.element,point:i.point.clone()};function gi(i,e,t=null){let n=new Ht({vertexShader:Nb,fragmentShader:Ub,uniforms:i,defines:e?{[e]:""}:{},side:Yt,clipping:!0});return t==="points"?n.defines.IO_PICK_POINTS="":t==="lines"?n.defines.IO_PICK_LINES="":n.index0AttributeName="q",n}var El=class{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.points=s.points?.count?s.points:null,this.lines=s.lines?.count?s.lines:null,this.camera=n,this._lost=!1,e.domElement.addEventListener("webglcontextlost",()=>this._lost=!0),this._last=null,this._lastTile=null,this._key=new Float64Array(37),t.root.addEventListener("change",c=>{c.detail.kind!=="appearance"&&(this._last=this._lastTile=null)});let r=t.slotUniforms,o={pointIndex:{value:0},pointSize:{value:0}},a={lineState:{value:null},pointCount:{value:this.points?.count??0}};this._float=s.pickFloat!==!1&&e.extensions.has("EXT_color_buffer_float");let l=this.lines?5:this.points?3:1;this._float?(this._material=gi(r,null),this._target=new kt(l,l,{type:$t}),this._pixel=new Float32Array(l*l*4),this.points&&(this._pointMaterial=gi(o,null,"points")),this.lines&&(this._lineMaterial=gi(a,null,"lines"))):(this._material=gi(r,"IO_PICK_RGBA8"),this._depthMaterial=gi(r,"IO_PICK_DEPTH"),this._target=new kt(l,l),this._pixel=new Uint8Array(l*l*4),this.points&&(this._pointMaterial=gi(o,"IO_PICK_RGBA8","points"),this._pointDepthMaterial=gi(o,"IO_PICK_DEPTH","points")),this.lines&&(this._lineMaterial=gi(a,"IO_PICK_RGBA8","lines"),this._lineDepthMaterial=gi(a,"IO_PICK_DEPTH","lines")))}pick(e,t){let n=this.renderer.domElement.getBoundingClientRect(),s=Math.floor(e-n.left),r=Math.floor(t-n.top);if(this._lost||!(s>=0&&r>=0&&s<n.width&&r<n.height))return null;let o=this._sampleKey(s,r,n),a=this.camera,l=this._last;if(l&&l.camera===a&&l.key.every((h,u)=>h===o[u]))return Vp(l.hit);let c=this._pick(s,r,n);return this._last={camera:a,key:o.slice(),hit:c},Vp(c)}_sampleKey(e,t,n){this.camera.updateMatrixWorld();let s=this._key;return s.set([e,t,n.width,n.height]),s.set(this.camera.matrixWorld.elements,4),s.set(this.camera.projectionMatrix.elements,20),s[36]=this.lines?.count&&this.scene.opacity<1?1:0,s}measureTile(e,t,n){let s=this.renderer.domElement.getBoundingClientRect(),r=Math.floor(e-s.left),o=Math.floor(t-s.top);if(this._lost||!(r>=0&&o>=0&&r<s.width&&o<s.height))return null;let a=this._sampleKey(r,o,s),l=this.camera,c=this._lastTile;if(c&&c.camera===l&&c.radius===n&&c.key.every((M,R)=>M===a[R]))return c.tile;let h=n*2+1;(!this._measure||this._measure.target.width!==h)&&(this._measure?.target.dispose(),this._measure={target:new kt(h,h,this._float?{type:$t}:{}),ids:this._float?new Float32Array(h*h*4):new Uint8Array(h*h*4),depths:this._float?null:new Uint8Array(h*h*4)});let{target:u,ids:d,depths:f}=this._measure,p=r-n,_=o-n;this._render(this._material,p,_,s,u,d);let g=(M,R)=>{let A=Math.floor(M)-p,N=Math.floor(R)-_;return A>=0&&A<h&&N>=0&&N<h?(h-1-N)*h+A:-1},m=this._float?d:new Uint32Array(d.buffer),v=M=>this._slotAt(m,M),w=g(r,o),S=v(w),b=w;if(S<0&&(this.points||this.lines)){let M=(n+1)**2;for(let R=0;R<h*h;R++){let A=v(R);if(!this._isPoint(A)&&!this._isLine(A))continue;let N=(R%h-n)**2+(Math.floor(R/h)-n)**2;N>M||(M=N,b=R)}}let y=null,x=v(b);if(x>=0){f&&this._render(this._depthMaterial,p,_,s,u,f);let M=f&&new DataView(f.buffer),R=l.matrixWorldInverse.elements.slice(),A=new C,N=D=>{let B=this._vertexAt(v(D),d,M,D,A);return B?-(R[2]*B.x+R[6]*B.y+R[10]*B.z+R[14]):M.getFloat32(D*4,!0)},U=this._vertexAt(x,d,M,b)??this._depthPoint(r,o,s,N(b)),I=this._isPoint(x),F=this._isLine(x)?x-this.scene.slotCount-(this.points?.count??0):-1,V=new Set,G=this._elementAt(x),H=new Set(I||F>=0?[]:[x]);if(F>=0&&V.add(F),!I)for(let D=0;D<h*h;D++){let B=v(D);B>=0&&!this._isPoint(B)&&(this._isLine(B)?V.add(B-this.scene.slotCount-(this.points?.count??0)):G>=0&&!H.has(B)&&this.scene.slotElement(B)===G&&H.add(B))}let Y=l.isPerspectiveCamera;y={rect:s,point:U,element:G,slots:H,lineInstances:V,pointSample:I,depthAt(D,B,$){let k=g(D,B),J=k<0?-1:v(k);if(J<0)return 1/0;if(J!==$)return N(k);let O=ie=>Y?1/N(ie):N(ie),j=O(k);function ee(ie,oe,Ae){let ue=Math.sign(Ae),Me=g(D+ue*ie,B+ue*oe);if(Me>=0&&v(Me)===J)return(O(Me)-j)*Math.abs(Ae);let Ue=g(D-ue*ie,B-ue*oe);return Ue>=0&&v(Ue)===J?(j-O(Ue))*Math.abs(Ae):0}let ne=j+ee(1,0,D-Math.floor(D)-.5)+ee(0,1,B-Math.floor(B)-.5);return ne>0?Y?1/ne:ne:N(k)}}}return this._lastTile={camera:l,key:a.slice(),radius:n,tile:y},this._last={camera:l,key:this._lastTile.key,hit:S>=0?y:null},y}_pick(e,t,n){let s=this._target.width,r=(s-1)/2,o=(s**2-1)/2,a=this._render(this._material,e-r,t-r,n),l=this._float?a:new Uint32Array(a.buffer),c=o,h=this._slotAt(l,o);if(h<0&&s>1){let m=1/0;for(let v=0;v<s*s;v++){let w=this._slotAt(l,v);if(w<0)continue;let S=(v%s-r)**2+(Math.floor(v/s)-r)**2;S<m&&(m=S,h=w,c=v)}}if(h<0)return null;let u=this._elementAt(h),d=this._float?null:this._render(this._depthMaterial,e-r,t-r,n),f=d&&new DataView(d.buffer),p=e-r+c%s,_=t-r+(s-1-Math.floor(c/s)),g=this._vertexAt(h,a,f,c)??this._depthPoint(p,_,n,f.getFloat32(c*4,!0));return{element:u,point:g}}_slotAt(e,t){let n=this._float?Math.round(e[t*4+3]):e[t];return n<0?this.scene.slotCount-n-1:!this._float&&(n&2147483648)!==0?this.scene.slotCount+(n&1073741823):!this._float&&(n&1073741824)!==0?this.scene.slotCount+(this.points?.count??0)+(n&1073741823):n-1}_isPoint(e){return e>=this.scene.slotCount&&e<this.scene.slotCount+(this.points?.count??0)}_isLine(e){return e>=this.scene.slotCount+(this.points?.count??0)}_elementAt(e){if(this._isPoint(e)){let t=this.scene.pointOffset??this.scene.instanceCount-this.points.count-(this.lines?.count??0);return this.scene.instance(t+e-this.scene.slotCount).element}if(this._isLine(e)){let t=this.scene.lineOffset??this.scene.instanceCount-this.lines.count;return this.scene.instance(t+e-this.scene.slotCount-(this.points?.count??0)).element}return this.scene.slotElement(e)}_vertexAt(e,t,n,s,r=new C){return this._float?r.fromArray(t,s*4):this._isPoint(e)?this.points.position(e-this.scene.slotCount,n.getUint32(s*4,!0),r):null}_depthPoint(e,t,n,s){let r=this.camera,o=new C((e+.5)/n.width*2-1,1-(t+.5)/n.height*2,-1).applyMatrix4(r.projectionMatrixInverse);return r.isPerspectiveCamera?o.multiplyScalar(-s/o.z):o.z=-s,o.applyMatrix4(r.matrixWorld)}_render(e,t,n,s,r=this._target,o=this._pixel){let{renderer:a,camera:l}=this,c={target:a.getRenderTarget(),color:a.getClearColor(new ke),alpha:a.getClearAlpha(),autoClear:a.autoClear},h=this.scene._buckets[0]?.material;e.clippingPlanes=h?.clippingPlanes??null,e.clipIntersection=h?.clipIntersection??!1,l.updateMatrixWorld(),l.setViewOffset(s.width,s.height,t,n,r.width,r.height);try{if(a.setRenderTarget(r),a.setClearColor(0,0),this.scene.withMaterial(e,()=>a.render(this.scene.root,l),{pickCamera:l}),this.points){a.autoClear=!1;let u=e===this._depthMaterial?this._pointDepthMaterial:this._pointMaterial;this.points.withPickMaterial(u,()=>a.render(this.points.root,l))}if(this.lines){a.autoClear=!1;let u=e===this._depthMaterial?this._lineDepthMaterial:this._lineMaterial;this.lines.withPickMaterial(u,()=>a.render(this.lines.root,l))}a.readRenderTargetPixels(r,0,0,r.width,r.height,o)}finally{a.setRenderTarget(c.target),a.setClearColor(c.color,c.alpha),a.autoClear=c.autoClear,l.clearViewOffset()}return o}};var Tl=33.333333333333336,Fb=200,Gp=1e6,Ob=20,Al=class{constructor(e,t,n=1e7){this.scene=e,this.budget=n,this.minPixels=0,this._requestRender=t,this._last=new Float64Array(32),this._seen=!1,this._requestedAt=null,this._frame=null,this._cost=0,this._fastFrames=0,this._refine=!1,this._settle=0}requested(e){this._requestedAt??(this._requestedAt=e)}begin(e,t,n){e.updateMatrixWorld();let s=this._requestedAt===null?0:Math.max(n-this._requestedAt,0);this._requestedAt=null;let r=this._moved(e);this._frame=r?{start:n,waited:s}:null,this.minPixels=r?this.scene.detailThreshold(e,t,this.budget,this._refine):0,r||(this._fastFrames=0),this.scene.setDetail(this.minPixels,t),r&&(clearTimeout(this._settle),this.minPixels>0&&(this._settle=setTimeout(this._requestRender,Fb)))}end(e){this.scene.setDetail(0),this._frame&&this._adapt(this._frame.waited+(e-this._frame.start)),this._frame=null}_adapt(e){this._cost=this._cost?this._cost*.8+e*.2:e,e>Tl*1.1?(this._refine=!1,this._fastFrames=0):this._refine||(this._fastFrames=this.minPixels>0&&e<Tl*.7?this._fastFrames+1:0,this._refine=this._fastFrames>=Ob),this._cost>Tl*1.1?this.budget=Math.max(this.budget*.9,Gp):this._cost<Tl*.7&&this.minPixels>0&&(this.budget=Math.max(Math.min(this.budget*1.05,this.scene.visibleCost),Gp))}_moved(e){let t=this._last,n=[...e.matrixWorld.elements,...e.projectionMatrix.elements],s=(o,a)=>a!==26&&a!==30&&Math.abs(o-t[a])>1e-9*Math.max(1,Math.abs(o)),r=this._seen&&n.some(s);return this._seen=!0,t.set(n),r}};var Bn,Ys,Rl,Cl=class extends EventTarget{constructor(){super(...arguments);Jl(this,Ys);Jl(this,Bn,new Set)}get size(){return xi(this,Bn).size}has(t){return xi(this,Bn).has(t)}values(){return xi(this,Bn).values()}set(t){Lu(this,Bn,new Set(t)),ro(this,Ys,Rl).call(this)}toggle(t){xi(this,Bn).delete(t)||xi(this,Bn).add(t),ro(this,Ys,Rl).call(this)}clear(){xi(this,Bn).size!==0&&(xi(this,Bn).clear(),ro(this,Ys,Rl).call(this))}};Bn=new WeakMap,Ys=new WeakSet,Rl=function(){this.dispatchEvent(new Event("change"))};function Wp(i,e,t){if(e!=="window"&&e!=="crossing")throw new RangeError(`Unknown box select mode: ${e}`);let n=i.x+i.width,s=i.y+i.height,r=e==="window"?o=>o.minX>=i.x&&o.maxX<=n&&o.minY>=i.y&&o.maxY<=s:o=>o.maxX>=i.x&&o.minX<=n&&o.maxY>=i.y&&o.minY<=s;return t.filter(r).map(o=>o.index)}function Xp(i,e,t){let n=new $e().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,{left:s,top:r,width:o,height:a}=t,l=new ct,c=[];for(let h=0;h<i.elementCount;h++){if(!i.isVisible(h))continue;let{min:u,max:d}=i.elementBox(h,l),f=1/0,p=1/0,_=-1/0,g=-1/0,m=!0;for(let v=0;v<8&&m;v++){let w=v&1?d.x:u.x,S=v&2?d.y:u.y,b=v&4?d.z:u.z,y=1/(n[3]*w+n[7]*S+n[11]*b+n[15]);m=Math.abs((n[2]*w+n[6]*S+n[10]*b+n[14])*y)<=1;let x=s+((n[0]*w+n[4]*S+n[8]*b+n[12])*y+1)/2*o,M=r+(1-(n[1]*w+n[5]*S+n[9]*b+n[13])*y)/2*a;f=Math.min(f,x),_=Math.max(_,x),p=Math.min(p,M),g=Math.max(g,M)}m&&c.push({index:h,minX:f,minY:p,maxX:_,maxY:g})}return c}var qp=["familyType","model","elements","views","sections","clashes","bcf","timeliner","links"];function Yp(i){let e=q("nav","ioviewer-rail ioviewer-floating");e.setAttribute("aria-label",X("panels")),i.append(e);let t=new Map,n=null;function s(l){let c=t.get(l);if(!c)throw new RangeError(`Unknown panel: ${l}`);return c}function r(l){let{button:c,panel:h,onClose:u}=s(l);n===l&&(h.hidden=!0,c.classList.remove("active"),c.setAttribute("aria-expanded","false"),n=null,u?.())}function o(l){let{button:c,panel:h}=s(l);c.hidden||n===l||(n&&r(n),h.hidden=!1,c.classList.add("active"),c.setAttribute("aria-expanded","true"),n=l)}function a(l,{icon:c,title:h,render:u,visible:d=!0,onClose:f}){let p=qp.indexOf(l);if(p<0)throw new RangeError(`Unknown panel: ${l}`);if(t.has(l))throw new Error(`Panel ${l} is already registered.`);let _=tn("ioviewer-rail-button",c,h);_.dataset.panel=l,_.hidden=!d,_.setAttribute("aria-expanded","false"),_.addEventListener("click",()=>n===l?r(l):o(l));let g=[...e.children].find(b=>qp.indexOf(b.dataset.panel)>p);e.insertBefore(_,g??null);let m=q("section","ioviewer-side-panel ioviewer-floating");m.dataset.panel=l,m.hidden=!0,m.setAttribute("aria-label",h);let v=tn("ioviewer-panel-close",st.close,X("close"));v.addEventListener("click",()=>r(l));let w=q("header","ioviewer-panel-header");w.append(q("h2","",h),v);let S=q("div","ioviewer-panel-body");return m.append(w,S),i.append(m),t.set(l,{button:_,panel:m,onClose:f}),u(S),b=>{b||r(l),_.hidden=!b}}return{rail:e,openPanel:o,closePanel:r,registerPanel:a}}var $p=[{id:"navigation",items:["orbit","pan","fit","projection","mode2d"]},{id:"sections",items:["plane","box","resetSections"]},{id:"measure",items:["distance"]},{id:"display",items:["displayMode","grids","opacity"]},{id:"view",items:["fullscreen"]}];function Zp(i,e){let t=q("div","ioviewer-toolbar ioviewer-floating");t.setAttribute("role","toolbar");let n=new Map;for(let a of e){let l=q("div","ioviewer-toolbar-group");l.setAttribute("role","group"),l.setAttribute("aria-label",X(`group.${a.id}`));let c=q("div","ioviewer-toolbar-row");for(let h of a.items){let u=tn("ioviewer-tool",st[h],X(`tool.${h}`));u.dataset.tool=h,u.setAttribute("aria-disabled","true");let d={button:u,handler:null};u.addEventListener("click",()=>{u.getAttribute("aria-disabled")!=="true"&&d.handler?.()}),n.set(h,d),c.append(u)}l.append(c,q("div","ioviewer-toolbar-label",X(`group.${a.id}`))),t.append(l)}i.append(t),new ResizeObserver(()=>i.style.setProperty("--toolbar-height",`${t.offsetHeight}px`)).observe(t);function r(a){let l=n.get(a);if(!l)throw new RangeError(`Unknown tool: ${a}`);return l}function o(a,l){r(a).button.setAttribute("aria-disabled",String(!l))}return{element:t,setHandler(a,l){r(a).handler=l,o(a,!0)},setEnabled:o,setActive(a,l){let{button:c}=r(a);c.classList.toggle("active",l),c.setAttribute("aria-pressed",String(l))}}}var Bb="input, textarea, select, [contenteditable]";function eu(i){return i.key==="ContextMenu"||i.code==="ContextMenu"||i.shiftKey&&(i.key==="F10"||i.code==="F10")}function Kp(i){if(i.ctrlKey||i.altKey||i.metaKey||i.repeat||i.target?.closest?.(Bb))return null;if(eu(i))return"contextMenu";switch(i.code){case"KeyH":return i.shiftKey?"showAll":"hide";case"KeyI":return i.shiftKey?null:"isolate";case"KeyF":return i.shiftKey?null:"zoomTo";case"Escape":return"escape";default:return null}}function Jp(i,e,t,n,s){let r=q("details","ioviewer-tree-filters");r.hidden=i.length===0;let o=q("summary","",X("filters.title")),a=q("div","ioviewer-filter-fields"),l=new Map(e.map(({id:b,name:y})=>[b,y||`#${b}`])),c=b=>b.modelId??e[0]?.id??null,h=b=>b.levelId??(b.level||null),u=b=>b.category??"",d=[{name:X("filters.model"),key:c,labels:new Map},{name:X("level"),key:h,labels:new Map},{name:X("category"),key:u,labels:new Map}],[f,p,_]=d,g=q("div","ioviewer-filter-actions"),m=q("button","ioviewer-text-button",X("filters.clear"));m.type="button",m.addEventListener("click",()=>{for(let b of d)b.select&&(b.select.selectedIndex=0);t.value="",n(),t.focus()});let v=q("button","ioviewer-text-button",X("filters.isolate"));v.type="button",v.addEventListener("click",s),g.append(m,v),r.append(o,a,g);function w(){if(r.open){r.removeEventListener("toggle",w);for(let b of i){let y=c(b),x=l.get(y)??(y==null?"":`#${y}`);y!=null&&f.labels.set(y,x);let M=h(b);if(!p.labels.has(M)){let A=b.level||(M==null?X("filters.noLevel"):`#${M}`);p.labels.set(M,M!=null&&e.length>1&&x?`${A} \xB7 ${x}`:A)}let R=u(b);_.labels.set(R,R||X("noCategory"))}for(let b of d){if(!b.labels.size)continue;let y=new Map;for(let A of b.labels.values())y.set(A,(y.get(A)??0)+1);let x=[...b.labels].map(([A,N])=>[A,y.get(N)>1?`${N} (#${A})`:N]);x.sort((A,N)=>A[1].localeCompare(N[1])),b.keys=x.map(([A])=>A);let M=b.select=q("select");M.append(new Option(X("filters.all"),""));for(let[A,[,N]]of x.entries())M.append(new Option(N,String(A+1)));M.addEventListener("change",n);let R=q("label","ioviewer-filter-field");R.append(q("span","",b.name),M),a.append(R)}}}r.addEventListener("toggle",w);function S(){return d.filter(b=>b.select?.selectedIndex>0)}return{element:r,predicate(){let b=S().map(({select:y,keys:x,key:M})=>({key:M,value:x[y.selectedIndex-1]}));return b.length?y=>b.every(({key:x,value:M})=>x(y)===M):null},update(b,y){let x=S().length;o.textContent=x?`${X("filters.title")} (${x})`:X("filters.title"),m.disabled=!x&&!b,v.disabled=!y}}}var Di=24,zb=8;function tu(i,e,t,n,s){let r=Math.min(n,Math.max(0,Math.floor(i/e)-s)),o=Math.min(n,Math.ceil((i+t)/e)+s);return{start:r,end:Math.max(r,o)}}function kb(i){let e=null;return t=>{let n=t.trim().toLowerCase();e??(e=i.map(r=>`${r.name??""}
${r.type??""}
${r.id}
${r.sourceId??""}`.toLowerCase()));let s=[];for(let r=0;r<e.length;r++)e[r].includes(n)&&s.push(r);return s}}function Hb(i){let e=new Map;return i.forEach((t,n)=>{let s=t.category??"";e.has(s)||e.set(s,[]),e.get(s).push(n)}),[...e].map(([t,n])=>({name:t,indices:n})).sort((t,n)=>t.name.localeCompare(n.name))}function jp(i,{elements:e,models:t,selection:n,scene:s,zoomToElement:r,openContextMenu:o}){let a=Hb(e),l=new Int32Array(e.length);a.forEach((k,J)=>k.indices.forEach(O=>l[O]=J));let c=new Uint8Array(a.length),h=new Int32Array(a.length),u=new Uint32Array(a.length),d=kb(e),f="",p=!1,_=new Int32Array(0),g=0,m=-1,v=null,w=!1,S=q("input","ioviewer-tree-search");S.type="search",S.placeholder=X("searchPlaceholder"),S.setAttribute("aria-label",X("searchPlaceholder"));let b=q("div","ioviewer-tree");b.setAttribute("role","tree"),b.setAttribute("aria-label",X("panel.model")),b.setAttribute("aria-multiselectable","true"),b.tabIndex=-1;let y=q("div","ioviewer-tree-spacer");y.setAttribute("role","presentation"),b.append(y);let x=q("div","ioviewer-tree-empty",X("noMatches")),M=Jp(e,t,S,D,()=>s.isolate(_));i.append(M.element,S,b,x);function R(){let k=_[g],J=M.predicate();if(p=!!(f||J),p){let j=f?d(f):e.keys();if(J){let ee=[];for(let ne of j)J(e[ne])&&ee.push(ne);_=Int32Array.from(ee)}else _=Int32Array.from(j)}else{let j=a.length;a.forEach((ne,ie)=>c[ie]&&(j+=ne.indices.length)),_=new Int32Array(j);let ee=0;a.forEach((ne,ie)=>{if(h[ie]=ee,_[ee++]=-(ie+1),c[ie])for(let oe of ne.indices)_[ee++]=oe})}let O=_.indexOf(k);g=O>=0?O:0,y.style.height=`${_.length*Di}px`,x.hidden=_.length>0||!p,M.update(f,!!s.isolate&&p&&_.some(j=>s.instancesOf(j).length>0)),A()}function A(k=b.contains(document.activeElement)){let J=b.clientHeight;if(J===0||_.length===0){y.replaceChildren();return}let O=b.scrollTop,{start:j,end:ee}=tu(O,Di,J,_.length,zb);!k&&(g<j||g>=ee)&&(g=Math.min(_.length-1,Math.floor(O/Di)));let ne=[];g<j&&ne.push(N(g));for(let ie=j;ie<ee;ie++)ne.push(N(ie));g>=ee&&ne.push(N(g)),y.replaceChildren(...ne),k&&y.querySelector('[tabindex="0"]')?.focus({preventScroll:!0})}function N(k){let J=_[k],O=J<0?-J-1:l[J],j=J<0?u[O]===a[O].indices.length:n.has(J),ee=q("div","tree-row");if(ee.style.top=`${k*Di}px`,ee.style.height=`${Di}px`,ee.dataset.row=k,ee.tabIndex=k===g?0:-1,ee.setAttribute("role","treeitem"),ee.classList.toggle("selected",j),ee.setAttribute("aria-selected",String(j)),J<0){ee.classList.add("tree-category"),ee.setAttribute("aria-level","1"),ee.setAttribute("aria-posinset",String(O+1)),ee.setAttribute("aria-setsize",String(a.length)),ee.setAttribute("aria-expanded",String(!!c[O]));let ne=q("span","tree-chevron");ne.innerHTML=st.chevron;let{name:ie,indices:oe}=a[O];ee.append(ne,q("span","tree-name",ie||X("noCategory")),q("span","tree-count",Li(oe.length)))}else{let ne=e[J];ee.classList.add("tree-element"),ee.setAttribute("aria-level",p?"1":"2"),ee.setAttribute("aria-posinset",String(p?k+1:k-h[O])),ee.setAttribute("aria-setsize",String(p?_.length:a[O].indices.length)),ee.classList.toggle("tree-child",!p),ee.classList.toggle("tree-hidden",s.isVisible?.(J)===!1),ee.append(q("span","tree-name",ne.name||`#${ne.id}`),q("span","tree-type",ne.type??""))}return ee}function U(k){let J=b.clientHeight;if(J===0){m=k;return}let O=k*Di;O<b.scrollTop?b.scrollTop=O:O+Di>b.scrollTop+J&&(b.scrollTop=O+Di-J)}function I(k){g=k,U(k),A(!0)}function F(k){let J=l[k];!p&&!c[J]&&(c[J]=1,R());let O=_.indexOf(k);O>=0&&(b.contains(document.activeElement)||(g=O),U(O)),A()}function V(k){w=!0;try{n.set(k)}finally{w=!1}}function G(k,J){let O=_.indexOf(v);O<0&&(O=k,v=_[k]);let j=_.subarray(Math.min(O,k),Math.max(O,k)+1).filter(ee=>ee>=0);j.length>0&&V(J?[...n.values(),...j]:j)}function H(k){v=k;let J=-k-1,O=k<0?a[J].indices:[k],j=k<0?u[J]===O.length:n.has(k),ee=new Set(n.values());for(let ne of O)j?ee.delete(ne):ee.add(ne);V(ee)}function Y(k,J,O){k>=0&&!n.has(k)&&(v=k,V([k]));let j=k>=0?k:n.values().next().value??null;o(J,O,j,()=>{let ee=_.indexOf(k);ee>=0?I(ee):S.focus()})}S.addEventListener("focus",()=>{y.firstElementChild||$()});function D(){f=S.value.trim(),b.scrollTop=0,m=-1,g=-1,R()}S.addEventListener("input",D),b.addEventListener("scroll",()=>A()),b.addEventListener("focusin",k=>{let J=k.target.closest(".tree-row");!J||J.tabIndex===0||(y.querySelector('[tabindex="0"]')?.setAttribute("tabindex","-1"),g=Number(J.dataset.row),J.tabIndex=0)}),b.addEventListener("keydown",k=>{let J=k.target.closest(".tree-row");if(!J||k.ctrlKey||k.altKey||k.metaKey)return;let O=Number(J.dataset.row),j=_[O];if(eu(k)){if(k.preventDefault(),!k.repeat){let{left:ne,bottom:ie}=J.getBoundingClientRect();Y(j,ne,ie)}return}if(k.key===" "){k.preventDefault(),k.repeat||(k.shiftKey?G(O,!1):H(j));return}if(k.shiftKey)return;let ee=O;switch(k.key){case"ArrowUp":ee=Math.max(0,O-1);break;case"ArrowDown":ee=Math.min(_.length-1,O+1);break;case"Home":ee=0;break;case"End":ee=_.length-1;break;case"ArrowRight":j<0&&(c[-j-1]?ee=O+1:(c[-j-1]=1,R()));break;case"ArrowLeft":j>=0&&!p?ee=h[l[j]]:j<0&&c[-j-1]&&(c[-j-1]=0,R());break;case"Enter":k.repeat||B(j);break;default:return}k.preventDefault(),ee!==O&&I(ee)});function B(k){if(k>=0){v=k,V([k]),r(k);return}c[-k-1]^=1,R()}b.addEventListener("click",k=>{let J=k.target.closest(".tree-row");if(!J)return;let O=Number(J.dataset.row),j=k.ctrlKey||k.metaKey;k.shiftKey?G(O,j):j?H(_[O]):B(_[O])}),b.addEventListener("contextmenu",k=>{let J=k.target.closest(".tree-row");J&&(k.preventDefault(),Y(_[Number(J.dataset.row)],k.clientX,k.clientY))});function $(){m>=0&&b.clientHeight>0&&(U(m),m=-1),A()}new ResizeObserver($).observe(b),n.addEventListener("change",()=>{let k=-1;u.fill(0);for(let J of n.values())u[l[J]]++,k=J;if(w){A();return}v=null,k>=0?F(k):A()}),s.root?.addEventListener("change",k=>k.detail.kind==="visibility"&&A()),R()}var Qp={element:["properties","hide","isolate","showAll","-","zoomTo","sectionBox","-","copyId"],empty:["showAll","fitAll","resetSections"]},Vb={hide:"H",isolate:"I",showAll:"Shift+H",zoomTo:"F"},Il=4;function em(i){let e=q("div","ioviewer-context-menu");e.setAttribute("role","menu"),e.setAttribute("aria-label",X("contextMenu")),e.hidden=!0,i.append(e);let t=new Map(Object.values(Qp).flat().filter(c=>c!=="-").map(c=>[c,{enabled:!1,handler:null}])),n=null;function s(){if(e.hidden)return;let c=e.contains(document.activeElement)?n:null;n=null,e.hidden=!0,e.replaceChildren(),window.removeEventListener("pointerdown",o,!0),window.removeEventListener("wheel",s,!0),window.removeEventListener("scroll",r,!0),window.removeEventListener("resize",s),c?.()}function r(c){i.contains(c.target)||s()}function o(c){e.contains(c.target)||(s(),Ml(c))}function a(c,h,u,d,f=null){let p=Qp[c];if(!p)throw new RangeError(`Unknown menu: ${c}`);s(),n=f;for(let m of p){if(m==="-"){let S=q("div","ioviewer-menu-separator");S.setAttribute("role","separator"),e.append(S);continue}let v=t.get(m),w=q("button","ioviewer-menu-item");w.type="button",w.tabIndex=-1,w.dataset.item=m,w.setAttribute("role","menuitem"),w.setAttribute("aria-disabled",String(!v.enabled)),v.enabled||(w.title=X("menu.unavailable")),w.append(q("span","",X(`menu.${m}`)),q("kbd","",Vb[m]??"")),w.addEventListener("click",()=>{v.enabled&&(s(),v.handler(d))}),e.append(w)}e.hidden=!1;let{width:_,height:g}=e.getBoundingClientRect();e.style.left=`${Math.max(Il,Math.min(h,innerWidth-_-Il))}px`,e.style.top=`${Math.max(Il,Math.min(u,innerHeight-g-Il))}px`,window.addEventListener("pointerdown",o,!0),window.addEventListener("wheel",s,!0),window.addEventListener("scroll",r,!0),window.addEventListener("resize",s),f&&e.querySelector("button")?.focus({preventScroll:!0})}e.addEventListener("keydown",c=>{if(c.key==="Tab"){s();return}if(c.key==="Escape"){c.preventDefault(),s();return}let h=[...e.querySelectorAll("button")],u=h.indexOf(document.activeElement),d;switch(c.key){case"ArrowDown":d=(u+1)%h.length;break;case"ArrowUp":d=(u+h.length-1)%h.length;break;case"Home":d=0;break;case"End":d=h.length-1;break;default:return}c.preventDefault(),h[d]?.focus({preventScroll:!0})});function l(c,{enabled:h=!0,handler:u}){let d=t.get(c);if(!d)throw new RangeError(`Unknown menu item: ${c}`);u&&(d.handler=u),d.enabled=h&&!!d.handler}return{element:e,open:a,close:s,setItem:l,get isOpen(){return!e.hidden}}}var Gb=1600;function tm(i,e,t){let n=()=>i.textContent=`${X("selected")}: ${Li(e.size)} \xB7 ${X("elements")}: ${Li(t)}`;e.addEventListener("change",n),n()}function nm(i,{incomplete:e,truncated:t}){let n=[];if(e&&n.push(X("familyIncomplete")),t&&n.push(X("truncated").replace("{meshes}",t.meshes).replace("{total}",t.totalMeshes)),!n.length)return;let s=q("div","ioviewer-banner ioviewer-floating");s.setAttribute("role","status");let r=n.join(" \xB7 "),o=tn("ioviewer-panel-close",st.close,X("close")),a=new ResizeObserver(()=>i.style.setProperty("--banner-height",`${s.offsetHeight}px`));o.addEventListener("click",()=>{a.disconnect(),i.style.removeProperty("--banner-height"),s.remove()}),s.append(q("span","",r),o),i.append(s),a.observe(s)}function $s(i,e){let t=q("div","ioviewer-toast",e);t.setAttribute("role","status"),i.append(t),setTimeout(()=>t.remove(),Gb)}function im(i,e){let t=q("table");for(let[s,r]of e)t.insertRow().append(q("th","",s),q("td","",String(r??"")));let n=q("section");return n.append(q("h3","",i),t),n}function sm(i,e,t){let n=q("h2","ioviewer-properties-title"),s=q("button","ioviewer-properties-close","\xD7");s.type="button",s.title=X("close"),s.setAttribute("aria-label",X("close")),s.addEventListener("click",()=>e.clear());let r=q("header");r.append(n,s);let o=q("div","ioviewer-properties-body"),a=q("p","ioviewer-properties-note");a.hidden=!0,i.replaceChildren(r,a,o),i.hidden=!0;let l=u=>{let d=[[X("id"),u.id],[X("category"),u.category],[X("type"),u.type],[X("level"),u.level]];return u.sourceId&&d.push([X("sourceId"),u.sourceId]),u.link&&d.push([X("link"),u.link]),im(X("elementGroup"),d)},c=u=>{for(let[d,f]of Object.entries(u??{}))o.append(im(d,Object.entries(f)))},h;return e.addEventListener("change",()=>{if(h?.abort(),h=void 0,o.removeAttribute("aria-busy"),i.hidden=e.size===0,o.replaceChildren(),e.size!==1){n.textContent=`${X("selected")}: ${e.size}`;return}let[u]=e.values(),d=t.meta.elements[u],f=globalThis.IOVIEWER_LOAD_PROPERTIES;if(n.textContent=d.name||`#${d.id}`,o.append(l(d)),!t.loadProperties&&!f){c(t.props(d.id));return}let p=new AbortController;h=p,o.setAttribute("aria-busy","true");let _=t.loadProperties?.(u,p.signal);(f?Promise.all([_,f(d.id,p.signal)]).then(([m,v])=>({...m,properties:v})):_).then(m=>{p.signal.aborted||!m||(n.textContent=m.name||d.name||`#${d.id}`,o.replaceChildren(l({...d,...m})),c(m.properties))}).catch(()=>{p.signal.aborted||o.append(q("p","",X("badData")))}).finally(()=>{h===p&&o.removeAttribute("aria-busy")})}),{setNote(u){a.textContent=u,a.hidden=!u}}}var is=["length_m","area_m2","volume_m3"],Wb=new Set(["elementId","categoryId","typeId",...is]),rm=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/,om=new Intl.Collator(void 0,{sensitivity:"base"}),am="TOTAL",lm="SUBTOTAL",Pl="element_count";function Xb(i){let e=[],t=[],n="",s=!1,r=!1;for(let o=0;o<i.length;o++){let a=i[o];if(s)a!=='"'?n+=a:i[o+1]==='"'?(n+='"',o++):(s=!1,r=!0);else if(a===","||a==="\r"||a===`
`){if(t.push(n),n="",r=!1,a===",")continue;a==="\r"&&i[o+1]===`
`&&o++,e.push(t),t=[]}else if(a==='"'&&!n&&!r)s=!0;else{if(r||a==='"')throw new Error("Invalid CSV quoting");n+=a}}if(s)throw new Error("Unclosed CSV field");return(t.length||n||r)&&e.push([...t,n]),e}function cm(i){let[e,...t]=Xb(i.replace(/^\uFEFF/,"")),n=e?.indexOf("elementId")??-1;if(n<0||new Set(e).size!==e.length)throw new Error("Missing or duplicate CSV columns");let s=t[t.length-1],r=s?.[n]===am&&s.length===e.length&&e.includes(Pl),o=e.includes("category"),a=r?t.filter((c,h)=>h!==t.length-1&&!(o&&c[n]===lm&&c.length===e.length)):t,l=new Map;for(let c=0;c<a.length;c++){let h=a[c],u=h[n],d=Number(u);if(h.length!==e.length||!Number.isSafeInteger(d)||String(d)!==u||l.has(u))throw new Error("Invalid or duplicate CSV element id");l.set(u,c)}return{columns:e,rows:a,idColumn:n,rowById:l}}function hm(i,e){if(!e)return{csv:i,conflicts:0};let t=i.columns.indexOf("uniqueId"),n=i.rows.filter(r=>{let o=e[r[i.idColumn]],a=r[t];return o!==null&&(o===void 0||!a?.trim()||o===a)}),s=i.rows.length-n.length;return{csv:s?{...i,...iu(i,n)}:i,conflicts:s}}function um(i,e,t){let n=e.trim().toLowerCase();if(!n&&t===null)return i;let s=i.columns.indexOf("name"),r=i.columns.indexOf("category"),o=[],a=new Map;for(let l of i.rows){let c=l[i.idColumn];t!==null&&l[r]!==t||n&&!c.includes(n)&&!l[s]?.toLowerCase().includes(n)||(a.set(c,o.length),o.push(l))}return{rows:o,rowById:a}}function dm(i,e,t,n){return iu(i,fm(e.rows,t,i.columns[t],n))}function fm(i,e,t,n){let s=Wb.has(t),r=i.map(o=>{let a=o[e].trim(),l=s?mm(a):a;return{row:o,key:l,missing:s?!Number.isFinite(l):!a}});return r.sort((o,a)=>{if(o.missing||a.missing)return Number(o.missing)-Number(a.missing);let l=s?o.key-a.key:om.compare(o.key,a.key);return n?l:-l}),r.map(({row:o})=>o)}function iu(i,e){let t=new Map;return e.forEach((n,s)=>t.set(n[i.idColumn],s)),{rows:e,rowById:t}}function pm(i,e,t=-1,n=!0){let s=i.columns.indexOf("category");if(s<0)return e;let r=new Map;for(let l of e.rows){let c=l[s];r.has(c)||r.set(c,[]),r.get(c).push(l)}let o=[...r].sort(([l],[c])=>{if(!l||!c)return+!l-+!c;let h=om.compare(l,c);return t===s&&!n?-h:h}).map(([l,c])=>{let h=su(i,c);return t>=0&&t!==s&&(c=fm(c,t,i.columns[t],n)),{category:l,rows:c,totals:h}}),a=0;for(let l of o)l.start=a,a+=l.rows.length;return{...iu(i,o.flatMap(l=>l.rows)),groups:o}}function su(i,e){return is.map(t=>{let n=i.columns.indexOf(t);if(n<0)return null;let s=0,r=!1;for(let o of e){let a=mm(o[n].trim());Number.isFinite(a)&&(s+=a,r=!0)}return r&&Number.isFinite(s)?s:null})}function mm(i){return rm.test(i)?Number(i):NaN}function gm(i,e,t=null,n=null){let s=t!==null&&!i.includes(Pl),r=s?[...i,Pl]:i,o=[r.map(nu).join(",")],a=c=>{for(let h of c)o.push(h.map(nu).join(",")+(s?",":""))},l=(c,h,u,d="")=>{let f=r.map(p=>{if(p==="elementId")return c;if(p===Pl)return String(h);if(p==="category")return d;let _=u[is.indexOf(p)];return _==null?"":String(_)});o.push(f.map(nu).join(","))};if(n)for(let c of n)a(c.rows),l(lm,c.rows.length,c.totals,c.category);else a(e);return t!==null&&l(am,e.length,t),"\uFEFF"+o.join(`\r
`)+`\r
`}function nu(i){let e=i.trimStart(),t=/^[+-]/.test(e)&&rm.test(e.trimEnd());return(/^[\t\r\n]/.test(i)||!t&&/^[=+@-]/.test(e))&&(i="'"+i),/[",\r\n]/.test(i)?'"'+i.replace(/"/g,'""')+'"':i}var Ll=100,_m=["elementId","name","category",...is],qb=new Intl.NumberFormat(mn,{maximumSignificantDigits:6}).format,ru=(i,e)=>X(i).replace(/\{(\w+)\}/g,(t,n)=>e[n]);function xm(i){let e=q("dl","ioviewer-csv-totals");e.setAttribute("aria-label",i);let t=["elements",...is.map(n=>`csv.quantity.${n}`)].map(n=>{let s=q("dd"),r=q("div");return r.append(q("dt","",X(n)),s),e.append(r),s});return{element:e,update(n,s){t[0].textContent=Li(n),s.forEach((r,o)=>{t[o+1].textContent=r===null?"\u2014":`${qb(r)} ${X(`csv.unit.${is[o]}`)}`})}}}function vm(i,e,t,n){let s=new Map;e.forEach((ne,ie)=>{ne.sourceId!=null&&s.set(ne.sourceId,ie)});let r=q("input");r.type="file",r.accept=".csv,text/csv",r.hidden=!0,r.setAttribute("aria-label",X("csv.open"));let o=q("div","ioviewer-csv-actions"),a=q("button","ioviewer-text-button",X("csv.open")),l=q("button","ioviewer-text-button",X("csv.download"));a.type=l.type="button",l.disabled=!0,a.addEventListener("click",()=>r.click()),o.append(a,l);let c=q("p","ioviewer-csv-status",X("csv.choose"));c.setAttribute("role","status");let h=q("div","ioviewer-csv-filters"),u=q("input");u.type="search",u.placeholder=X("csv.searchPlaceholder"),u.setAttribute("aria-label",X("csv.search"));let d=q("select");d.setAttribute("aria-label",X("category"));let f=q("label","ioviewer-csv-group-toggle"),p=q("input");p.type="checkbox",f.append(p,q("span","",X("csv.groupByCategory"))),h.append(u,d,f);let _=xm(X("csv.totals"));_.element.setAttribute("aria-live","polite"),_.element.setAttribute("aria-atomic","true");let g=q("p","ioviewer-csv-feedback",X("csv.outsideFilters"));g.setAttribute("aria-live","polite");let m=q("p","ioviewer-csv-feedback",X("csv.noResults")),v=q("div","ioviewer-csv-scroll"),w=q("table");w.setAttribute("aria-label",X("panel.elements"));let S=w.createTHead(),b=w.createTBody();v.append(w);let y=q("div","ioviewer-csv-pagination"),x=q("button","ioviewer-text-button",X("csv.previous")),M=q("button","ioviewer-text-button",X("csv.next"));x.type=M.type="button";let R=q("span");y.append(x,R,M),h.hidden=_.element.hidden=g.hidden=m.hidden=v.hidden=y.hidden=!0,i.append(o,r,c,h,_.element,g,v,m,y);let A,N,U,I,F,V=-1,G=!0,H=0,Y=0,D=new Map,B=[],$;function k(){let ne=$?[...D.values(),$]:D.values();for(let{index:ie,row:oe,button:Ae}of ne){let ue=String(t.has(ie));oe.dataset.selected=ue,Ae.setAttribute("aria-pressed",ue)}}function J(ne,ie){let oe=ie[A.idColumn],Ae=s.get(oe),ue=ne.insertRow(),Me;for(let Ue of F){let Pe=ue.insertCell();Ue===A.idColumn&&Ae!==void 0?(Me=q("button","ioviewer-csv-element",oe),Me.type="button",Pe.append(Me)):(Pe.textContent=ie[Ue],Pe.title=ie[Ue])}return Ae===void 0?ue.title=X("csv.noGeometry"):(ue.dataset.linked="true",ue.addEventListener("click",()=>t.set([Ae]))),{id:oe,index:Ae,row:ue,button:Me}}function O(){for(let Ae of B)Ae.remove();B=[],D=new Map;let ne=H*Ll,ie=Math.min(ne+Ll,U.rows.length);function oe(Ae,ue,Me){for(let Ue=ue;Ue<Me;Ue++){let Pe=J(Ae,U.rows[Ue]);Pe.button&&D.set(Pe.index,Pe)}}if(U.groups)for(let Ae of U.groups){let ue=Math.max(ne,Ae.start),Me=Math.min(ie,Ae.start+Ae.rows.length);if(ue>=Me)continue;let Ue=w.createTBody();B.push(Ue);let Pe=q("th","ioviewer-csv-group-heading");Pe.scope="rowgroup",Pe.colSpan=F.length;let ut=q("div","ioviewer-csv-group-summary"),We=xm(X("csv.categoryTotals"));We.update(Ae.rows.length,Ae.totals),ut.append(q("strong","",Ae.category||X("noCategory")),We.element),Pe.append(ut),Ue.insertRow().append(Pe),oe(Ue,ue,Me)}else{let Ae=w.createTBody();B.push(Ae),oe(Ae,ne,ie)}k(),m.hidden=U.rows.length!==0,y.hidden=U.rows.length<=Ll,R.textContent=ru("csv.range",{first:ne+1,last:ie,total:U.rows.length}),x.disabled=H===0,M.disabled=ie===U.rows.length}function j(){if(!A)return;let ne,ie;for(let oe of t.values()){let Ae=e[oe]?.sourceId;if(!A.rowById.has(Ae))continue;let ue=U.rowById.get(Ae);if(ue===void 0){ie=Ae;break}let Me=Math.floor(ue/Ll);Me!==H&&(H=Me,O()),ne=D.get(oe)?.row;break}ie!==$?.id&&(b.replaceChildren(),$=ie===void 0?void 0:J(b,A.rows[A.rowById.get(ie)])),g.hidden=!$,v.hidden=!$&&U.rows.length===0,k(),($?.row??ne)?.scrollIntoView({block:"nearest",inline:"nearest"})}function ee(){U=um(A,u.value,d.selectedIndex>0?d.value:null),I=su(A,U.rows),_.update(U.rows.length,I),_.element.hidden=!1,p.checked?U=pm(A,U,V,G):V!==-1&&(U=dm(A,U,V,G)),H=0,O(),v.scrollTop=0,j()}l.addEventListener("click",()=>{let ne=new Blob([gm(A.columns,U.rows,I,U.groups)],{type:"text/csv;charset=utf-8"}),ie=URL.createObjectURL(ne),oe=q("a");oe.href=ie,oe.download=N,oe.hidden=!0,document.body.append(oe);try{oe.click()}finally{oe.remove(),setTimeout(()=>URL.revokeObjectURL(ie),1e3)}}),x.addEventListener("click",()=>{H--,O(),v.scrollTop=0}),M.addEventListener("click",()=>{H++,O(),v.scrollTop=0}),u.addEventListener("input",ee),d.addEventListener("change",ee),p.addEventListener("change",ee),t.addEventListener("change",j),r.addEventListener("change",async()=>{let ne=r.files[0];if(!ne)return;let ie=++Y;r.value="",l.disabled=!0,c.textContent=X("csv.loading");try{let oe=await ne.text();if(ie!==Y)return;let Ae=cm(oe),{csv:ue,conflicts:Me}=hm(Ae,n);A=ue,N=ne.name.replace(/\.csv$/i,"")+"-filtered.csv",V=-1,G=!0,F=[..._m.filter(We=>A.columns.includes(We)),...A.columns.filter(We=>!_m.includes(We))].map(We=>A.columns.indexOf(We)),S.replaceChildren();let Ue=S.insertRow();for(let We of F){let ft=q("th");ft.scope="col";let et=A.columns[We],lt=q("button","ioviewer-csv-sort");lt.type="button",lt.title=et;let yt=q("span","ioviewer-csv-sort-indicator");yt.setAttribute("aria-hidden","true"),lt.append(q("span","ioviewer-csv-sort-label",et),yt),lt.addEventListener("click",()=>{G=V!==We||!G,V=We,Ue.querySelector("[aria-sort]")?.removeAttribute("aria-sort"),ft.setAttribute("aria-sort",G?"ascending":"descending"),ee()}),ft.append(lt),Ue.append(ft)}let Pe=0;for(let We of s.keys())A.rowById.has(We)&&Pe++;c.textContent=ru(Pe||Me?"csv.loaded":"csv.noMatch",{file:ne.name,matched:Pe,total:Ae.rows.length}),Me&&c.append(" \xB7 ",ru("csv.conflicts",{count:Li(Me)}));let ut=A.columns.indexOf("category");if(d.hidden=ut<0,f.hidden=d.hidden,p.checked=!1,d.replaceChildren(new Option(X("csv.allCategories"),"")),ut>=0){let We=[...new Set(A.rows.map(ft=>ft[ut]))];We.sort((ft,et)=>ft.localeCompare(et));for(let ft of We)d.add(new Option(ft||X("noCategory"),ft))}h.hidden=A.rows.length===0,u.value="",b.replaceChildren(),$=void 0,ee(),l.disabled=!1}catch{ie===Y&&(c.textContent=X("csv.invalid"),l.disabled=!A)}})}async function Yb(i){if(await navigator.clipboard?.writeText(i).then(()=>!0,()=>!1))return!0;let e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.className="ioviewer-offscreen",document.body.append(e),e.select();try{return document.execCommand("copy")}finally{e.remove()}}function ym({root:i,data:e,scene:t,controls:n,picker:s,selection:r,measure:o}){let{meta:a}=e,l=()=>n.fitBox(t.visibleBox()),c={hide:t.setVisible&&(()=>r.size&&t.setVisible([...r.values()],!1)),isolate:t.isolate&&(()=>r.size&&t.isolate([...r.values()])),showAll:t.showAll&&(()=>t.showAll()),zoomTo:()=>{if(!r.size)return l();let[S,...b]=r.values(),y=t.elementBox(S);for(let x of b)y.union(t.elementBox(x));n.zoomToBox(y)},fitAll:l},h=Yp(i);h.registerPanel("model",{icon:st.model,title:X("panel.model"),visible:a.elements.length>0||!!t.setVisible,render:S=>jp(S,{elements:a.elements,models:a.models??[],selection:r,scene:t,openContextMenu:m,zoomToElement:b=>n.zoomToBox(t.elementBox(b))})}),a.elementCsv&&h.registerPanel("elements",{icon:st.elements,title:X("panel.elements"),render:S=>vm(S,a.elements,r,a.glbUniqueIds)});let u=document.createElement("aside");u.id="ioviewer-properties",u.className="ioviewer-floating",i.append(u);let d=sm(u,r,e),f=Zp(i,$p),p=S=>{n.is2D&&S==="orbit"||(n.setLeftButtonMode(S),f.setActive("orbit",S==="orbit"),f.setActive("pan",S==="pan"))};f.setHandler("orbit",()=>p("orbit")),f.setHandler("pan",()=>p("pan")),p(n.leftButtonMode),f.setHandler("fit",l),f.setHandler("projection",()=>{if(n.is2D)return;let S=!n.camera.isOrthographicCamera;n.setProjection(S?"orthographic":"perspective"),f.setActive("projection",S)}),f.setActive("projection",!1);let _=()=>{let S=!!n.is2D;f.setActive("mode2d",S),f.setEnabled("orbit",!S),f.setEnabled("projection",!S),f.setActive("projection",S||n.camera.isOrthographicCamera),f.setActive("orbit",!S&&n.leftButtonMode==="orbit"),f.setActive("pan",S||n.leftButtonMode==="pan")};f.setHandler("mode2d",()=>{n.set2DMode(!n.is2D,t.visibleBox(),!1),_()}),_(),document.fullscreenEnabled&&(f.setHandler("fullscreen",()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{f.setActive("fullscreen",!!document.fullscreenElement),$s(i,X("fullscreenUnavailable"))})}),document.addEventListener("fullscreenchange",()=>f.setActive("fullscreen",!!document.fullscreenElement)));let g=em(i);function m(S,b,y,x){g.open(y===null?"empty":"element",S,b,y,x)}function v(S){if(g.isOpen)return;let b=S===document.body,y=(b?n.dom:S).getBoundingClientRect(),x=b?y.left+y.width/2:y.left,M=b?y.top+y.height/2:y.bottom;m(x,M,r.values().next().value??null,()=>S.focus({preventScroll:!0}))}g.setItem("properties",{handler:S=>r.set([S])});for(let S of["hide","isolate","showAll","zoomTo","fitAll"])g.setItem(S,{handler:c[S]});g.setItem("copyId",{handler:S=>Yb(String(a.elements[S].id)).then(b=>$s(i,X(b?"idCopied":"copyFailed")),()=>$s(i,X("copyFailed")))}),n.addEventListener("contextmenu",async S=>{let{x:b,y}=S.detail;if(o?.active)return m(b,y,r.values().next().value??null);let x=s.pick(b,y),M=x?.then?await x:x;if(M!==void 0){if(!M||M.element<0)return m(b,y,null);r.has(M.element)||r.set([M.element]),m(b,y,M.element)}});let w=[];return window.addEventListener("keydown",S=>{if(S.defaultPrevented)return;let b=Kp(S);if(b){if(S.preventDefault(),b==="contextMenu")return v(document.activeElement??document.body);if(b==="escape"&&!g.isOpen){w.some(y=>y())||r.clear();return}g.close(),b!=="escape"&&c[b]?.()}}),tm(document.getElementById("ioviewer-status"),r,t.elementCount),nm(i,a),{shell:h,toolbar:f,contextMenu:g,sync2DState:_,onEscape:S=>w.push(S),propertiesPanel:d}}var ou={x:new C(1,0,0),y:new C(0,1,0),z:new C(0,0,1)};function au(i){let e=ou[i];if(!e)throw new RangeError(`Unknown axis: ${i}`);return e.clone()}function Dl(i,e,t){if(e.length===0)return!1;let n=s=>s.distanceToPoint(i)<0;return t?e.every(n):e.some(n)}function bm(i,e,t,n){let s=i.clone().normalize(),r=s.dot(e)+t;return n?new It(s,-r):new It(s.negate(),r)}function Mm(i,e,t=0){if(e!=="keepInside"&&e!=="cutInside")throw new RangeError(`Unknown box mode: ${e}`);let{min:n,max:s}=i,r=[new It(new C(1,0,0),-n.x),new It(new C(-1,0,0),s.x),new It(new C(0,1,0),-n.y),new It(new C(0,-1,0),s.y),new It(new C(0,0,1),-n.z),new It(new C(0,0,-1),s.z)];if(t!==0){let o=i.getCenter(new C);for(let a of r){let l=a.distanceToPoint(o);a.normal.applyAxisAngle(ou.z,t),a.constant=l-a.normal.dot(o)}}return e==="keepInside"?{planes:r,intersection:!1}:{planes:r.map(o=>o.negate()),intersection:!0}}function Sm(i,e,t,n,s,r){let o=i.clone();if(n>0?o.max[t]=Math.max(i.max[t]+s,i.min[t]+r):o.min[t]=Math.min(i.min[t]-s,i.max[t]-r),e!==0){let a=o.getCenter(new C).sub(i.getCenter(new C));o.translate(a.clone().applyAxisAngle(ou.z,e).sub(a))}return o}function wm(i){let{min:e,max:t}=i;return Array.from({length:8},(n,s)=>new C(s&1?t.x:e.x,s&2?t.y:e.y,s&4?t.z:e.z))}function Em(i,e,t){if(e.length===0||i.isEmpty())return!1;let n=wm(i),s=r=>n.every(o=>r.distanceToPoint(o)<0);return t?e.every(s):e.some(s)}function Nl(i,e){let t=i.getSize(new C).multiplyScalar(.5);return Math.abs(e.x)*t.x+Math.abs(e.y)*t.y+Math.abs(e.z)*t.z}function Jr(i,e,t){let n=e.clone().sub(i.origin),s=t.dot(i.direction),r=1-s*s;return r<.03?null:(s*i.direction.dot(n)-t.dot(n))/r}function Ul(i,e,t){let n=new C(1,0,0).applyQuaternion(e),s=new C(0,1,0).applyQuaternion(e),[r,o,a,l]=[1/0,-1/0,1/0,-1/0];for(let h of wm(i)){h.sub(t);let u=h.dot(n),d=h.dot(s);[r,o,a,l]=[Math.min(r,u),Math.max(o,u),Math.min(a,d),Math.max(l,d)]}return{center:t.clone().addScaledVector(n,(r+o)/2).addScaledVector(s,(a+l)/2),width:(o-r)*1.1,height:(l-a)*1.1}}var jr=6,$b=["off","planes","box"],Zb=.05,lu=new C(0,0,1),Fl=class extends EventTarget{constructor(e,t,n){super(),this.scene=e,this.modelBox=t.clone(),this.center=t.getCenter(new C),this.planes=[],this.active=-1,this.box=null,this.boxYaw=0,this.boxMode="keepInside",this.fill=!1,this.gizmoVisible=!0,this._mode="off",n&&this.restore(n)}setModelBox(e){if(!e.isEmpty()){let t=e.getCenter(new C),n=this.center.clone().sub(t);this.planes.forEach((s,r)=>s.offset+=this.normal(r).dot(n)),this.modelBox.copy(e),this.center.copy(t)}this._changed(!1)}restore({planes:e,box:t,cutInside:n}){this.modelBox.isEmpty()||(this.planes=e.map(({axis:s,normal:r,offset:o,flipped:a})=>{let l=new C().fromArray(r),c=new Ft().setFromUnitVectors(lu,l);return{axis:s,quaternion:c,offset:o-l.dot(this.center),flipped:a,enabled:!0,rotated:!1}}),this.active=this.planes.length?0:-1,this.box=t?new ct(new C().fromArray(t.min),new C().fromArray(t.max)):null,this.boxYaw=0,this.boxMode=n?"cutInside":"keepInside",this.gizmoVisible=!1,this.setMode(this.box?"box":this.planes.length?"planes":"off"))}get mode(){return this._mode}setMode(e){if(!$b.includes(e))throw new RangeError(`Unknown section mode: ${e}`);e==="box"&&!this.box&&this.fitBoxToShown()||(this._mode=e,this._changed(!0))}addPlane(e){let t=au(e);if(this.planes.length>=jr||this.modelBox.isEmpty())return null;let n=new Ft().setFromUnitVectors(lu,t);return this.planes.push({axis:e,quaternion:n,offset:0,flipped:!1,enabled:!0,rotated:!1}),this.active=this.planes.length-1,this._mode="planes",this._changed(!0),this.active}removePlane(e){this._plane(e),this.planes.splice(e,1),(this.active>=this.planes.length||this.active>e)&&this.active--,this._changed(!0)}updatePlane(e,{offset:t,flipped:n,enabled:s,quaternion:r}){let o=this._plane(e);if(t!==void 0){if(!Number.isFinite(t))throw new RangeError(`Offset must be a finite number, got ${t}.`);o.offset=t}n!==void 0&&(o.flipped=!!n),s!==void 0&&(o.enabled=!!s),r&&(o.quaternion.copy(r).normalize(),o.rotated=o.axis!=="custom"&&this.normal(e).angleTo(au(o.axis))>1e-6),this._changed(!0)}setActivePlane(e){this._plane(e),this.active=e,this._changed(!1)}normal(e){return lu.clone().applyQuaternion(this._plane(e).quaternion)}extent(e){return Nl(this.modelBox,this.normal(e))}origin(e){return this.center.clone().addScaledVector(this.normal(e),this._plane(e).offset)}clipPlane(e){let t=this._plane(e);return bm(this.normal(e),this.center,t.offset,t.flipped)}setBox(e,t=0){if(e.isEmpty())throw new RangeError("The section box is empty.");t=Tm(t),this.box=e.clone(),this.boxYaw=t,this._mode="box",this._changed(!0)}setBoxYaw(e){this.box&&(this.boxYaw=Tm(e),this._changed(this.mode==="box"))}setBoxMode(e){if(e!=="keepInside"&&e!=="cutInside")throw new RangeError(`Unknown box mode: ${e}`);this.boxMode=e,this._changed(!0)}fitBoxToElements(e){let t=new ct;for(let s of e)t.union(this.scene.elementBox(s));if(t.isEmpty())return!1;let n=t.getSize(new C);return this.setBox(t.expandByScalar(Zb*Math.max(n.x,n.y,n.z))),!0}fitBoxToShown(){let e=this.scene.visibleBox();if(e.isEmpty())return!1;let t=e.getSize(new C);return this.setBox(e.expandByScalar(.001*Math.max(t.x,t.y,t.z))),!0}setGizmoVisible(e){this.gizmoVisible=!!e,this._changed(!1)}setFill(e){this.fill=!!e,this._changed(!1)}reset(){this.planes=[],this.active=-1,this.box=null,this.boxYaw=0,this._mode="off",this._changed(!0)}clipping(){if(this._mode==="planes")return{planes:this.planes.flatMap((t,n)=>t.enabled?[this.clipPlane(n)]:[]),intersection:!1};if(this._mode==="box"&&this.box){let e=Mm(this.box,this.boxMode,this.boxYaw);if(!e.intersection&&this.boxYaw!==0){let t=this.box.getCenter(new C),n=this.box.getSize(new C).multiplyScalar(.5),s=Math.abs(Math.cos(this.boxYaw)),r=Math.abs(Math.sin(this.boxYaw));n.set(s*n.x+r*n.y,r*n.x+s*n.y,n.z),e.bounds=new ct(t.clone().sub(n),t.add(n))}return e}return{planes:[],intersection:!1}}isCut(e,{planes:t,intersection:n,bounds:s}=this.clipping()){return s&&!e.isEmpty()&&!s.intersectsBox(e)||Em(e,t,n)}_plane(e){let t=this.planes[e];if(!Number.isInteger(e)||!t)throw new RangeError(`Plane index ${e} is out of range 0..${this.planes.length-1}.`);return t}_changed(e){if(e){let{planes:t,intersection:n}=this.clipping();this.scene.setClipping(t,n)}this.dispatchEvent(new Event("change"))}};function Tm(i){if(!Number.isFinite(i))throw new RangeError("The section box angle must be finite.");return i>=-Math.PI&&i<=Math.PI?i:ht.euclideanModulo(i+Math.PI,2*Math.PI)-Math.PI}var cu=80,Kb=8,du=.8,Jb=Math.sin(ht.degToRad(12)),Ni={x:"#ef4444",y:"#22c55e",z:"#3b82f6",centre:"#e2e8f0",hover:"#facc15",frame:"#93c5fd",fill:"#60a5fa"},hu=["x","y","z"],jb=Math.cos(ht.degToRad(12)),Ol=new C(0,0,1),Qb=i=>new on({color:i,depthTest:!1,depthWrite:!1,transparent:!0,opacity:.9}),eM=new on({visible:!1});function Bl(i,e,t,n){let s=new Pt,r=Qb(e);for(let a of t)s.add(new Mt(a,r));let o=new Mt(n,eM);return o.userData.handle=s,s.add(o),s.userData={kind:i,color:e,material:r,proxy:o},s.traverse(a=>a.renderOrder=1e3),s}function uu(i,e,t=n=>n){let n=Bl("rotate",Ni[e],[t(new Ls(du,.018,8,64))],t(new Ls(du,.09,8,48)));return n.name=i,n.userData.axis=e,n}var zl=class extends EventTarget{constructor(e,t){super(),this.sections=e,this.dom=t,this.camera=null,this.group=new Pt,this.group.name="sections",this._raycaster=new Kn,this._drag=null,this._hovered=null,this._buildPlanes(),this._buildPlaneGizmo(),this._buildBox(),e.addEventListener("change",()=>this._sync()),(t.parentElement??t).addEventListener("pointerdown",n=>this._down(n),!0),t.addEventListener("pointermove",n=>this._move(n)),t.addEventListener("pointerup",n=>this._up(n)),t.addEventListener("pointercancel",()=>this._end()),t.addEventListener("lostpointercapture",()=>this._end()),this._sync()}get dragging(){return this._drag!==null}update(e){this.camera=e;let t=this.planeGizmo;t.visible&&(t.scale.setScalar(this._worldPerPixel(t.position)*cu),this.arrow.visible=this._across(Ol.clone().applyQuaternion(t.quaternion),t.position));for(let s of this.boxHandles){let{shown:r,normal:o}=s.userData;s.visible=r&&(!o||this._across(o,s.position)),s.visible&&s.scale.setScalar(this._worldPerPixel(s.position)*Kb)}let n=this.boxRing;n.visible&&n.scale.setScalar(this._worldPerPixel(n.position)*cu)}_across(e,t){let n=this.camera,s=n.isOrthographicCamera?n.getWorldDirection(new C):t.clone().sub(n.position).normalize();return Math.abs(e.dot(s))<jb}_buildPlanes(){let e=new fn(1,1),t=new mt().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>new C(r/2,o/2,0))),n=new on({color:Ni.fill,transparent:!0,opacity:.12,side:Yt,depthWrite:!1}),s=new an({color:Ni.frame});this.planeVisuals=Array.from({length:jr},()=>{let r=new Pt;return r.add(new Mt(e,n),new Xi(t,s)),this.group.add(r),r})}_buildPlaneGizmo(){let e=(n,s)=>n.rotateX(Math.PI/2).translate(0,0,s),t=Bl("move",Ni.z,[e(new qi(.025,.025,1),.5),e(new _r(.08,.25),1.125)],e(new qi(.12,.12,1.25),.625));t.name="arrow",this.arrow=t,this.planeGizmo=new Pt,this.planeGizmo.add(t,uu("ringX","x",n=>n.rotateY(Math.PI/2)),uu("ringY","y",n=>n.rotateX(Math.PI/2))),this.group.add(this.planeGizmo)}_buildBox(){this.boxWire=new dn(new Yi(new Mn(1,1,1)),new an({color:Ni.frame})),this.group.add(this.boxWire);let e=new Zn(1,16,12),t=new Zn(1.6,8,6);this.boxHandles=[];for(let s of hu)for(let r of[-1,1]){let o=Bl("face",Ni[s],[e],t);o.name=`face${r>0?"+":"-"}${s}`,Object.assign(o.userData,{axis:s,sign:r,normal:new C}),this.boxHandles.push(o)}let n=Bl("centre",Ni.centre,[new Mn(1.4,1.4,1.4)],t);n.name="centre",this.boxHandles.push(n),this.boxRing=uu("boxRing","z"),this.group.add(...this.boxHandles,this.boxRing)}_sync(){let e=this.sections,t=e.mode==="planes";this.planeVisuals.forEach((r,o)=>{let a=e.planes[o];if(r.visible=t&&!!a?.enabled,!r.visible)return;r.children[0].visible=!e.fill;let l=Ul(e.modelBox,a.quaternion,e.origin(o));r.position.copy(l.center),r.quaternion.copy(a.quaternion),r.scale.set(l.width,l.height,1)});let n=e.planes[e.active];this.planeGizmo.visible=t&&e.gizmoVisible&&!!n?.enabled,this.planeGizmo.visible&&(this.planeGizmo.position.copy(e.origin(e.active)),this.planeGizmo.quaternion.copy(n.quaternion));let s=e.mode==="box"?e.box:null;this.boxWire.visible=!!s,this.boxRing.visible=!!s&&e.gizmoVisible;for(let r of this.boxHandles)r.visible=r.userData.shown=!!s&&e.gizmoVisible;if(s){let r=s.getCenter(new C),o=s.getSize(new C);this.boxWire.position.copy(r),this.boxWire.scale.copy(o).max(new C(1e-6,1e-6,1e-6)),this.boxWire.rotation.z=e.boxYaw,this.boxRing.position.copy(r);for(let a of this.boxHandles){let{axis:l,sign:c,normal:h}=a.userData;h?(h.set(0,0,0).setComponent(hu.indexOf(l),c).applyAxisAngle(Ol,e.boxYaw),a.position.copy(r).addScaledVector(h,o[l]/2)):a.position.copy(r)}}}_worldPerPixel(e){let t=this.camera,n=Math.max(this.dom.clientHeight,1);if(t.isOrthographicCamera)return(t.top-t.bottom)/t.zoom/n;let s=e.clone().sub(t.position).dot(t.getWorldDirection(new C));return 2*Math.max(s,t.near)*Math.tan(ht.degToRad(t.fov/2))/n}_ray(e){let t=this.dom.getBoundingClientRect(),n=new He((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2);return this.camera.updateMatrixWorld(),this._raycaster.setFromCamera(n,this.camera),this._raycaster.ray.clone()}_hit(e){if(!this.camera)return null;this.update(this.camera),this.group.updateMatrixWorld(!0);let t=r=>{for(;r&&r!==this.group;r=r.parent)if(!r.visible)return!1;return!0},n=[];this.group.traverse(r=>r.userData.handle&&t(r)&&n.push(r)),this._ray(e);let s=this._raycaster.intersectObjects(n,!1);return(this.sections.mode==="box"?s.find(r=>r.object.userData.handle!==this.boxRing):null)??s[0]??null}_down(e){if(e.target!==this.dom||e.button!==0)return;let t=this._hit(e);if(!t)return;let n=t.object.userData.handle,s=this._start(n,this._raycaster.ray,t.point,e);s&&(e.stopPropagation(),e.preventDefault(),this.dom.setPointerCapture(e.pointerId),this._drag={id:e.pointerId,handle:n,...s},this._highlight(n))}_start(e,t,n,s){let r=this.sections,{kind:o}=e.userData;if(o==="move"){let d=r.active,f=r.origin(d),p=r.normal(d),_=Jr(t,f,p);return _===null?null:{index:d,origin:f,normal:p,offset:r.planes[d].offset,s0:_}}if(o==="rotate"){let d=r.active,f=e===this.boxRing,p=f?e.position.clone():r.origin(d),_=f?null:r.planes[d].quaternion.clone(),g=f?Ol:new C().setComponent(hu.indexOf(e.userData.axis),1).applyQuaternion(_),m={index:d,origin:p,quaternion:_,axis:g,yaw:f?r.boxYaw:null};if(Math.abs(g.dot(t.direction))<Jb){let S=g.clone().cross(t.direction).normalize(),b=g.clone().cross(n.clone().sub(p));S.dot(b)<0&&S.negate(),S.applyQuaternion(this.camera.quaternion.clone().invert());let y=new He(S.x,-S.y).normalize().divideScalar(du*cu);return{...m,screen:y,x:s.clientX,y:s.clientY}}let v=new It().setFromNormalAndCoplanarPoint(g,p),w=t.intersectPlane(v,new C)?.sub(p);return w?{...m,plane:v,from:w}:null}let a=r.box.clone(),l=r.boxYaw;if(o==="face"){let d=e.userData.normal.clone(),f=e.position.clone(),p=Jr(t,f,d);return p===null?null:{box:a,yaw:l,normal:d,at:f,s0:p}}let c=this.camera.getWorldDirection(new C),h=new It().setFromNormalAndCoplanarPoint(c,a.getCenter(new C)),u=t.intersectPlane(h,new C);return u?{box:a,yaw:l,plane:h,from:u}:null}_move(e){let t=this._drag;if(!t)return this._hover(e);if(e.pointerId!==t.id)return;if(e.buttons===0)return this._end();let n=this.sections,{kind:s}=t.handle.userData,r=t.screen?null:this._ray(e);if(s==="move"){let o=Jr(r,t.origin,t.normal);o!==null&&n.updatePlane(t.index,{offset:t.offset+o-t.s0})}else if(s==="rotate"){let o;if(t.screen)o=t.screen.x*(e.clientX-t.x)+t.screen.y*(e.clientY-t.y);else{let c=r.intersectPlane(t.plane,new C)?.sub(t.origin);if(!c)return;o=Math.atan2(t.axis.dot(new C().crossVectors(t.from,c)),t.from.dot(c))}if(t.yaw!==null)return n.setBoxYaw(t.yaw+o);let a=new Ft().setFromAxisAngle(t.axis,o).multiply(t.quaternion),l=Ol.clone().applyQuaternion(a);n.updatePlane(t.index,{quaternion:a,offset:l.dot(t.origin.clone().sub(n.center))})}else if(s==="face"){let o=Jr(r,t.at,t.normal);if(o===null)return;let{axis:a,sign:l}=t.handle.userData,c=.001*Math.max(...n.modelBox.getSize(new C).toArray(),.001);n.setBox(Sm(t.box,t.yaw,a,l,o-t.s0,c),t.yaw)}else{let o=r.intersectPlane(t.plane,new C);o&&n.setBox(t.box.clone().translate(o.sub(t.from)),t.yaw)}}_up(e){this._drag&&e.pointerId===this._drag.id&&this._end()}_end(){this._drag&&(this._drag=null,this._highlight(null))}_hover(e){e.buttons===0&&this._highlight(this._hit(e)?.object.userData.handle??null)}_highlight(e){if(this._hovered!==e){for(let t of[this._hovered,e])t&&t.userData.material.color.set(t===e?Ni.hover:t.userData.color);this._hovered=e,this.dom.style.cursor=e?"grab":"",this.dispatchEvent(new Event("change"))}}};var tM=new C(0,0,1),nM="#e9ad68";function iM(i,e){let t=new Uint32Array(i.length/3),n=new Map;for(let o=0;o<t.length;o++){let a=i[o*3],l=i[o*3+1],c=i[o*3+2];if(!Number.isFinite(a)||!Number.isFinite(l)||!Number.isFinite(c))return!1;let h=`${a},${l},${c}`;n.has(h)||n.set(h,n.size),t[o]=n.get(h)}if(n.size<4||e.length%3)return!1;let s=new Map,r=0;for(let o=0;o<e.length;o+=3){let a=[t[e[o]],t[e[o+1]],t[e[o+2]]],[l,c,h]=a;if(l===void 0||c===void 0||h===void 0)return!1;if(!(l===c||c===h||h===l))for(let u=0;u<3;u++){let d=a[u],f=a[(u+1)%3],p=d<f?1:-1,_=d<f?`${d},${f}`:`${f},${d}`,g=s.get(_);if(g!==void 0&&g!==-p)return!1;s.set(_,g===void 0?p:0),r+=g===void 0?1:-1}}return s.size>0&&r===0}function sM(i,e){let{instances:t,geometries:n}=e.meta,s=e.readView(t.geometry),{width:r,height:o}=i.slotUniforms.slotState.value.image,a=new Uint8Array(r*o),l=new Map;for(let h=0;h<i.slotCount;h++){let u=s[i.slotInstance(h)];if(!l.has(u)){let d=n[u],f=iM(Wr({view:e.readView},d),e.readView(d.indices));l.set(u,f?255:0)}a[h]=l.get(u)}let c=new yn(a,r,o,zs);return c.needsUpdate=!0,c}function Am(i,e,t,n){let s=new Ht({uniforms:i,vertexShader:`
#include <common>
${Xr}
#include <clipping_planes_pars_vertex>
uniform highp sampler2D closedSlots;
void main() {
  ${qr}
  vec3 transformed = slotPosition;
  #include <project_vertex>
  #include <clipping_planes_vertex>
  ${zh}
  if ( texelFetch( closedSlots, st, 0 ).r < 0.5 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
}`,fragmentShader:`
#include <clipping_planes_pars_fragment>
void main() {
  #include <clipping_planes_fragment>
  gl_FragColor = vec4( 0.0 );
}`,side:t,stencilZPass:n,stencilWrite:!0,clipping:!0,clippingPlanes:[e],colorWrite:!1,depthTest:!1,depthWrite:!1});return s.index0AttributeName="q",s}var kl=class{constructor(e,t,n,s){this.model=e,this.sections=t,this.data=n,this.drawStencils=s,this._farSide=new It,this._surface=new Mt(new fn(1,1),new on({color:nM,side:Yt,forceSinglePass:!0,stencilWrite:!0,stencilFunc:eh,stencilWriteMask:0}))}dispose(){this._stencils?.[0].uniforms.closedSlots.value.dispose();for(let e of this._stencils??[])e.dispose();this._surface.geometry.dispose(),this._surface.material.dispose()}render(e,t,n){let{sections:s,model:r}=this,{planes:o,intersection:a}=s.clipping(),l=a?o.map(d=>d.clone().negate()):o,c=d=>Math.abs(d.distanceToPoint(s.center))<Nl(s.modelBox,d.normal);if(r.opacity===0||!l.some(c))return e.render(t,n);if(!this.drawStencils&&!this._stencils){let d={...r.slotUniforms,closedSlots:{value:sM(r,this.data)}};this._stencils=[Am(d,this._farSide,Vt,jc),Am(d,this._farSide,Jn,Qc)]}let h=this._surface.material;h.opacity=r.opacity,h.transparent!==r.opacity<1&&(h.transparent=r.opacity<1,h.depthWrite=!h.transparent,h.needsUpdate=!0);let u=e.autoClear;e.autoClear=!1;try{e.clear();let d=n.isOrthographicCamera?n.getWorldDirection(new C):null;l.forEach((f,p)=>{if(!c(f))return;let _=d?-f.normal.dot(d):f.distanceToPoint(n.position);if(_===0)return;if(this._farSide.copy(f),_>0&&this._farSide.negate(),e.clearStencil(),this.drawStencils)this.drawStencils(e,n,this._farSide);else for(let m of this._stencils)r.withMaterial(m,()=>e.render(r.root,n),{section:!0});this._surface.quaternion.setFromUnitVectors(tM,f.normal);let g=Ul(s.modelBox,this._surface.quaternion,f.coplanarPoint(new C));this._surface.position.copy(g.center),this._surface.scale.set(g.width,g.height,1),h.clippingPlanes=l.filter((m,v)=>v!==p),e.render(this._surface,n)}),e.render(t,n)}finally{e.autoClear=u}}};function Qr(i,e,t){let n=q("div","ioviewer-segmented");n.setAttribute("role","group"),n.setAttribute("aria-label",i);let s=e.map(([o,a])=>{let l=q("button","",a);return l.type="button",l.dataset.value=o,l.addEventListener("click",()=>t(o)),n.append(l),l});return{element:n,update:o=>s.forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.value===o)))}}function fu(i,e){let t=q("label","ioviewer-check"),n=q("input");return n.type="checkbox",n.addEventListener("change",()=>e(n.checked)),t.append(n,q("span","",i)),{element:t,input:n}}function rM(i,e){let t=q("li","ioviewer-section-plane");t.addEventListener("pointerdown",()=>i.active!==e&&i.setActivePlane(e));let n=q("span","ioviewer-section-name"),s=tn("ioviewer-icon-button",st.flip,X("sections.flip"));s.addEventListener("click",()=>i.updatePlane(e,{flipped:!i.planes[e].flipped}));let r=fu(X("sections.enabled"),h=>i.updatePlane(e,{enabled:h})),o=tn("ioviewer-icon-button",st.remove,X("sections.delete"));o.addEventListener("click",()=>i.removePlane(e));let a=q("input","ioviewer-section-slider");a.type="range",a.step="any",a.setAttribute("aria-label",X("sections.position")),a.addEventListener("input",()=>i.updatePlane(e,{offset:Number(a.value)}));let l=q("div","ioviewer-section-head");return l.append(n,s,r.element,o),t.append(l,a),{element:t,update:()=>{let h=i.planes[e],u=h.rotated?` (${X("sections.rotated")})`:"",d=h.axis==="custom"?X("sections.custom"):h.axis.toUpperCase();n.textContent=`${e+1}. ${d}${u}`,t.classList.toggle("active",i.active===e),s.setAttribute("aria-pressed",String(h.flipped)),r.input.checked=h.enabled;let f=i.extent(e);a.min=String(Math.min(-f,h.offset)),a.max=String(Math.max(f,h.offset)),a.value=String(h.offset)}}}function Rm({root:i,shell:e,toolbar:t,contextMenu:n,sections:s,selection:r,canFill:o,hasMeshes:a=()=>!0}){let l="z",c=()=>{s.addPlane(l)===null&&(s.setMode("planes"),$s(i,X("sections.maxPlanes")))},h=()=>[...r.values()],u=()=>s.fitBoxToElements(h()),d=Qr(X("sections.mode"),[["planes",X("sections.planes")],["box",X("sections.box")],["off",X("sections.off")]],G=>s.setMode(G)),f=Qr(X("sections.axis"),["x","y","z"].map(G=>[G,G.toUpperCase()]),G=>f.update(l=G));f.update(l);let p=q("button","ioviewer-text-button",X("sections.addPlane"));p.type="button",p.addEventListener("click",c);let _=q("ul","ioviewer-section-list"),g=q("div","ioviewer-section-empty",X("sections.noPlanes")),m=q("div","ioviewer-section-block"),v=q("div","ioviewer-section-row");v.append(q("span","",X("sections.axis")),f.element,p),m.append(v,_,g);let w=Qr(X("sections.box"),[["keepInside",X("sections.keepInside")],["cutInside",X("sections.cutInside")]],G=>s.setBoxMode(G)),S=q("button","ioviewer-text-button",X("sections.fitSelection"));S.type="button",S.addEventListener("click",u);let b=q("input","ioviewer-section-slider");Object.assign(b,{type:"range",min:"-180",max:"180",step:"1"}),b.addEventListener("input",()=>s.setBoxYaw(Number(b.value)*Math.PI/180));let y=q("span");y.setAttribute("aria-hidden","true");let x=q("label","ioviewer-section-row");x.append(q("span","",X("sections.boxYaw")),b,y);let M=q("div","ioviewer-section-block");M.append(w.element,x,S);let R=fu(X("sections.showGizmo"),G=>s.setGizmoVisible(G)),A=fu(X("sections.fill"),G=>s.setFill(G)),N=[],U=()=>{d.update(s.mode),m.hidden=s.mode!=="planes",M.hidden=s.mode!=="box",p.disabled=s.planes.length>=jr,N.length!==s.planes.length&&(N=s.planes.map((D,B)=>rM(s,B)),_.replaceChildren(...N.map(D=>D.element))),N.forEach(D=>D.update()),g.hidden=N.length>0,w.update(s.boxMode),b.value=String(Math.round(s.boxYaw*180/Math.PI)),y.textContent=`${b.value}\xB0`,b.setAttribute("aria-valuetext",y.textContent),R.input.checked=s.gizmoVisible,A.input.checked=s.fill;let G=s.mode==="box"||s.mode==="planes"&&s.planes.some(D=>D.enabled),H=a();A.input.disabled=!o||!H||!G,A.element.title=H?o?"":X("sections.fillUnavailable"):X("sections.fillNeedsMeshes");let Y=!s.modelBox.isEmpty();F(Y);for(let D of["plane","box","resetSections"])t.setEnabled(D,Y);for(let D of["sectionBox","resetSections"])n.setItem(D,{enabled:Y});t.setActive("plane",s.mode==="planes"),t.setActive("box",s.mode==="box")},I=()=>S.disabled=r.size===0,F=e.registerPanel("sections",{icon:st.sections,title:X("panel.sections"),visible:!s.modelBox.isEmpty(),render:G=>G.append(d.element,m,M,A.element,R.element)}),V=()=>e.openPanel("sections");t.setHandler("plane",()=>{c(),V()}),t.setHandler("box",()=>{(s.mode==="box"||r.size&&u()||s.fitBoxToShown())&&V()}),t.setHandler("resetSections",()=>s.reset()),n.setItem("sectionBox",{handler:G=>{s.fitBoxToElements(r.has(G)?h():[G]),V()}}),n.setItem("resetSections",{handler:()=>s.reset()}),s.addEventListener("change",U),r.addEventListener("change",I),U(),I()}var oM="#facc15",aM=9;function pu(i,e=mn){return`${new Intl.NumberFormat(e,{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:!1}).format(i)} ${X("unit.m",e)}`}var Hl=class extends EventTarget{constructor(e){super(),this.active=!1,this.points=[],this.preview=null,this.group=new Pt,this.group.name="measure";let t=new mt;t.setAttribute("position",new wt(new Float32Array(6),3));let n={color:oM,depthTest:!1,depthWrite:!1,transparent:!0};this._line=new Wi(t,new an(n)),this._markers=new Pn(t,new $n({...n,size:aM,sizeAttenuation:!1}));for(let s of[this._line,this._markers])s.frustumCulled=!1,s.renderOrder=1001,this.group.add(s);this.label=q("div","ioviewer-measure-label"),this.label.hidden=!0,this._previewMarker=q("div","ioviewer-measure-preview"),this._previewMarker.hidden=!0,this._previewMarker.setAttribute("aria-hidden","true"),e.prepend(this.label,this._previewMarker),this._sync()}get distance(){return this.points.length===2?this.points[0].distanceTo(this.points[1]):null}get box(){return new ct().setFromPoints(this.points)}setActive(e){this.active=!!e,this.active||(this.points=[],this.setPreview(null)),this._sync()}add(e){this.active&&(this.points=this.points.length===1?[this.points[0],e.clone()]:[e.clone()],this._sync())}clear(){return this.points.length===0?!1:(this.points=[],this._sync(),!0)}setPreview(e){!this.preview&&!e||(this.preview=e,this._previewMarker.hidden=!e,e&&(this._previewMarker.dataset.kind=e.kind),this.dispatchEvent(new Event("previewchange")))}update(e,t){this.preview&&Zr(this._previewMarker,this.preview.point,e,t),this.distance!==null&&Zr(this.label,this.points[0].clone().lerp(this.points[1],.5),e,t)}_sync(){let e=this._line.geometry.attributes.position;this.points.forEach((t,n)=>e.setXYZ(n,t.x,t.y,t.z)),e.needsUpdate=!0,this._line.geometry.setDrawRange(0,this.points.length),this._line.visible=this.points.length===2,this._markers.visible=this.points.length>0,this.label.hidden=this.distance===null,this.distance!==null&&(this.label.textContent=pu(this.distance)),this.dispatchEvent(new Event("change"))}};var eo=8,lM=1-1e-6,cM=8,Cm={vertex:0,midpoint:1,edge:2},hM=2e4;function uM(i,e){let t=new Map,n=new Uint32Array(i.length/3);for(let u=0;u<n.length;u++){let d=u*3,f=`${i[d]},${i[d+1]},${i[d+2]}`;t.has(f)||t.set(f,u),n[u]=t.get(f)}let s=new Map,r=new C,o=new C,a=new C;function l(u,d,f){let p=Math.min(u,d),_=Math.max(u,d),g=p*n.length+_,m=s.get(g);m?(m.count++,m.crease||(m.crease=Math.abs(m.normal.dot(f))<lM)):s.set(g,{lo:p,hi:_,normal:f,count:1,crease:!1})}for(let u=0;u+2<e.length;u+=3){let d=n[e[u]],f=n[e[u+1]],p=n[e[u+2]];r.fromArray(i,d*3),o.fromArray(i,f*3).sub(r),a.fromArray(i,p*3).sub(r);let _=new C().crossVectors(o,a);_.lengthSq()>0&&(_.normalize(),l(d,f,_),l(f,p,_),l(p,d,_))}let c=[],h=new Set;for(let{lo:u,hi:d,count:f,crease:p}of s.values())f!==1&&!p||(c.push(u,d),h.add(u),h.add(d));return{edges:c,vertices:h}}function Vl(i,e,t){return e<0&&t<0?!1:(e<0&&(i[0]=Math.max(i[0],e/(e-t))),t<0&&(i[1]=Math.min(i[1],e/(e-t))),i[0]<=i[1])}function Im(i,e,t,n,s,r){let o=[0,1];if(!Vl(o,t.w+t.z,n.w+n.z)||!Vl(o,t.w-t.z,n.w-n.z))return[];if(!r||!s.length)return s.every(c=>Vl(o,c.distanceToPoint(i),c.distanceToPoint(e)))?[o]:[];let a=o.slice();if(!s.every(c=>{let h=c.distanceToPoint(i),u=c.distanceToPoint(e);return(h<0||u<0)&&Vl(a,-h,-u)}))return[o];let l=[];return o[0]<a[0]&&l.push([o[0],a[0]]),a[1]<o[1]&&l.push([a[1],o[1]]),l}function Zs(i,e){return[(i.x/i.w+1)*e.width/2,(1-i.y/i.w)*e.height/2]}function Pm(i,e,[t,n],s,r,o){let a=i.clone().lerp(e,t),l=i.clone().lerp(e,n),[c,h]=Zs(a,s),[u,d]=Zs(l,s),f=u-c,p=d-h,_=f*f+p*p;if(!(_>0))return null;let g=ht.clamp(((r-c)*f+(o-h)*p)/_,0,1);return t+(n-t)*(g*a.w/((1-g)*l.w+g*a.w))}var Gl=class{constructor(e,t,n){this.picker=e,this.sections=t,this.data=n,this.cache=new Map}release(){this.data.releaseBinary(),this.cache.clear()}use(e){this.data=e,this.cache.clear()}_geometry(e){let t=this.cache.get(e);if(t)this.cache.delete(e);else{let n=this.data.meta.geometries[e],s=Ws({view:this.data.readView},n),r=this.data.readView(n.indices);if(n.kind==="lines"){let o=[],a=new Set,l=r.length-r.length%2;for(let c=0;c<l;c++)o.push(r[c]),a.add(r[c]);t={positions:s,edges:o,vertices:a}}else t={positions:s,...uM(s,r)}}return this.cache.set(e,t),this.cache.size>cM&&this.cache.delete(this.cache.keys().next().value),t}target(e,t){let n=this.picker.measureTile(e,t,eo+1);if(!n)return null;if(n.pointSample)return{kind:"vertex",point:n.point.clone()};let{rect:s}=n,r=e-s.left,o=t-s.top,{camera:a,scene:l}=this.picker,{planes:c,intersection:h}=this.sections.clipping(),u=new $e().multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),d=a.matrixWorldInverse.elements,f=null;function p(b,y,x,M){if(f&&Cm[b]>Cm[f.kind]||x.w<=0||x.z<-x.w||x.z>x.w)return;let[R,A]=Zs(x,s);if(!(R>=0&&A>=0&&R<s.width&&A<s.height))return;let N=(R-r)**2+(A-o)**2;if(N>eo**2||f?.kind===b&&N>=f.distance||b!=="edge"&&Dl(y,c,h))return;let U=-(d[2]*y.x+d[6]*y.y+d[10]*y.z+d[14]);U-n.depthAt(R,A,M)>2*Fn+Math.abs(U)*2**-21||(f={kind:b,distance:N,point:y.clone()})}let _=hM*3,g=new $e,m=new C,v=new _t,{geometry:w,matrix:S}=this.data.meta.instances;for(let b of n.slots){let y=l.slotInstance(b),[x]=this.data.readView({t:"u32",o:w.o+y*4,n:1}),M=this.data.meta.geometries[x],R=Math.max(M.indices.n,M.positions.n/3);if(R>_)continue;_-=R;let{positions:A,vertices:N,edges:U}=this._geometry(x),I=this.data.readView({t:"f32",o:S.o+y*48,n:12});g.set(I[0],I[3],I[6],I[9],I[1],I[4],I[7],I[10],I[2],I[5],I[8],I[11],0,0,0,1);let F=new Map;for(let V of N){let G=new C().fromArray(A,V*3).applyMatrix4(g),H=new _t(G.x,G.y,G.z,1).applyMatrix4(u);F.set(V,[G,H]),p("vertex",G,H,b)}if(f?.kind!=="vertex")for(let V=0;V<U.length;V+=2){let[G,H]=F.get(U[V]),[Y,D]=F.get(U[V+1]);if(p("midpoint",m.copy(G).lerp(Y,.5),v.copy(H).lerp(D,.5),b),f?.kind!=="midpoint")for(let B of Im(G,Y,H,D,c,h)){let $=Pm(H,D,B,s,r,o);$!==null&&p("edge",m.copy(G).lerp(Y,$),v.copy(H).lerp(D,$),b)}}}if(n.lineInstances?.size&&this.data.meta.lines){let{geometry:b,matrix:y}=this.data.meta.lines;for(let x of n.lineInstances){let[M]=this.data.readView({t:"u32",o:b.o+x*4,n:1}),R=this.data.meta.geometries[M],A=Math.max(R.indices.n,R.positions.n/3);if(A>_)continue;_-=A;let{positions:N,vertices:U,edges:I}=this._geometry(M),F=this.data.readView({t:"f32",o:y.o+x*48,n:12});g.set(F[0],F[3],F[6],F[9],F[1],F[4],F[7],F[10],F[2],F[5],F[8],F[11],0,0,0,1);let V=new Map;for(let G of U){let H=new C().fromArray(N,G*3).applyMatrix4(g),Y=new _t(H.x,H.y,H.z,1).applyMatrix4(u);if(V.set(G,[H,Y]),Y.w>0&&Y.z>=-Y.w&&Y.z<=Y.w){let[D,B]=Zs(Y,s),$=(D-r)**2+(B-o)**2;$<=eo**2&&(!f||f.kind!=="vertex"||$<f.distance)&&(Dl(H,c,h)||(f={kind:"vertex",distance:$,point:H.clone()}))}}if(f?.kind!=="vertex")for(let G=0;G<I.length;G+=2){let[H,Y]=V.get(I[G]),[D,B]=V.get(I[G+1]),$=m.copy(H).lerp(D,.5),k=v.copy(Y).lerp(B,.5);if(k.w>0&&k.z>=-k.w&&k.z<=k.w){let[J,O]=Zs(k,s),j=(J-r)**2+(O-o)**2;j<=eo**2&&(!f||f.kind!=="midpoint"||j<f.distance)&&(Dl($,c,h)||(f={kind:"midpoint",distance:j,point:$.clone()}))}if(f?.kind!=="midpoint")for(let J of Im(H,D,Y,B,c,h)){let O=Pm(Y,B,J,s,r,o);if(O===null)continue;let j=m.copy(H).lerp(D,O),ee=v.copy(Y).lerp(B,O),[ne,ie]=Zs(ee,s),oe=(ne-r)**2+(ie-o)**2;oe<=eo**2&&(!f||oe<f.distance)&&(f={kind:"edge",distance:oe,point:j.clone()})}}}}return f?{kind:f.kind,point:f.point}:{kind:"surface",point:n.point.clone()}}};var Wl=class extends EventTarget{constructor(e,t){super();let n=[];this._labels=[],this.count=0;for(let r of t){let o=Vr(r);if(!(o.length<2)){this.count++;for(let a=1;a<o.length;a++)n.push(...o[a-1],...o[a]);for(let a of[o[0],o[o.length-1]])this._labels.push({element:q("div","ioviewer-grid-label",r.name),point:new C(...a)})}}this.group=new dn(new mt().setAttribute("position",new Et(n,3)),new an({color:"#93c5fd",transparent:!0,opacity:.55,depthTest:!1,depthWrite:!1})),this.group.name="grids",this.group.geometry.computeBoundingBox(),this.box=this.group.geometry.boundingBox,this.group.renderOrder=999;let s=q("div","ioviewer-grid-labels");s.append(...this._labels.map(r=>r.element)),e.prepend(s),this._layer=s,this.setVisible(this.count>0)}get visible(){return this.group.visible}setVisible(e){this.group.visible=!!e,this._layer.hidden=!e,this.dispatchEvent(new Event("change"))}update(e,t){if(this.visible)for(let{element:n,point:s}of this._labels)Zr(n,s,e,t)}};var dM=8,Lm=4;function mu(i,e,t,n="dialog"){let s=q("div","ioviewer-popover ioviewer-floating");s.setAttribute("role",n),s.setAttribute("aria-label",t),s.hidden=!0,e.setAttribute("aria-haspopup",n),e.setAttribute("aria-expanded","false"),i.append(s);function r(l){s.contains(l.target)||(a(),Ml(l))}s.addEventListener("keydown",l=>{l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),a(),e.focus())});function o(){s.hidden=!1,e.setAttribute("aria-expanded","true");let l=e.getBoundingClientRect(),{width:c}=s.getBoundingClientRect();s.style.left=`${Math.max(Lm,Math.min(l.left+l.width/2-c/2,innerWidth-c-Lm))}px`,s.style.bottom=`${innerHeight-l.top+dM}px`,window.addEventListener("pointerdown",r,!0),window.addEventListener("resize",a)}function a(){return s.hidden?!1:(s.hidden=!0,e.setAttribute("aria-expanded","false"),window.removeEventListener("pointerdown",r,!0),window.removeEventListener("resize",a),!0)}return{element:s,close:a,toggle:()=>s.hidden?o():a(),get isOpen(){return!s.hidden}}}function fM(i){return i?.initialWireframe?"wireframe":i?.initialWhiteMode?"white":"materials"}function Dm({root:i,toolbar:e,scene:t,meta:n,grids:s,initialBackground:r,setBackground:o,hasMeshes:a=!0}){let l=N=>e.element.querySelector(`[data-tool="${N}"]`),c=l("displayMode"),h=mu(i,c,X("group.display"));h.element.classList.add("ioviewer-display-modes");let u=q("div");u.setAttribute("role","menu"),u.setAttribute("aria-label",X("tool.displayMode")),h.element.append(u);let d=(n.textures??[]).length>0,f=Wh.map(N=>{let U=q("button","ioviewer-menu-item",X(`display.${N}`));return U.type="button",U.dataset.mode=N,U.setAttribute("role","menuitemradio"),U.disabled=N==="textures"&&!d||N==="wireframe"&&!a,U.addEventListener("click",()=>{p(N),h.close(),c.focus()}),u.append(U),U}),p=N=>{t.setDisplayMode(N);for(let U of f)U.setAttribute("aria-checked",String(U.dataset.mode===N))},_=fM(n.options);p(_==="wireframe"&&!a?"materials":_),e.setHandler("displayMode",()=>{h.toggle(),h.isOpen&&u.querySelector('[aria-checked="true"]')?.focus()});let g=q("div","ioviewer-background-setting"),m=q("label","",X("display.background")),v=q("input");Object.assign(v,{type:"color",value:r}),m.append(v);let w=q("button","ioviewer-text-button",X("display.backgroundReset"));w.type="button",w.disabled=!0;let S=()=>{o(v.value),w.disabled=v.value===r};v.addEventListener("input",S),w.addEventListener("click",()=>{v.value=r,v.focus(),S()});let b=q("div","ioviewer-bg-presets");for(let[N,U]of[["#14171c","display.bgCadDark"],["#ffffff","display.bgPaper"]]){let I=q("button","ioviewer-text-button",X(U));I.type="button",I.addEventListener("click",()=>{v.value=N,S()}),b.append(I)}g.append(m,b,w),h.element.append(g),e.setActive("grids",s.visible),s.count>0&&e.setHandler("grids",()=>{s.setVisible(!s.visible),e.setActive("grids",s.visible)});let y=mu(i,l("opacity"),X("tool.opacity"));y.element.classList.add("ioviewer-opacity");let x=q("input","ioviewer-opacity-slider");Object.assign(x,{type:"range",min:"10",max:"100",step:"1",value:"100"}),x.setAttribute("aria-label",X("opacity.label"));let M=q("output","ioviewer-opacity-value"),R=()=>M.textContent=X("opacity.value").replace("{value}",x.value);x.addEventListener("input",()=>{t.setOpacity(Number(x.value)/100),R()}),R();let A=q("div","ioviewer-opacity-head");return A.append(q("span","",X("opacity.label")),M),y.element.append(A,x),e.setHandler("opacity",y.toggle),[h,y]}var pM=3e3;function Xl(i,e){let t=q("button",i);return t.type="button",t.setAttribute("title",e),t.append(q("span","ioviewer-row-name",e)),t}function Nm({shell:i,toolbar:e,controls:t,scene:n,sections:s,selection:r,restoreLinkedModels:o,views:a,bcfTopics:l}){let c=null,h=q("button","ioviewer-text-button ioviewer-tour");h.type="button";function u(w){w.sections!=null&&s.restore(w.sections),w.hiddenElements!=null&&n.setHiddenElements(w.hiddenElements),w.visibleElements!=null&&n.isolate(w.visibleElements),w.hiddenModelKeys!=null&&o(w.hiddenModelKeys),w.selectedElements!=null&&r.set(w.selectedElements);let S=w.camera.projection==="orthographic";t.setProjection(S?"orthographic":"perspective"),e.setActive("projection",S),t.restoreViewCamera(w.camera)}function d(){u(a[c.next]),c.next=(c.next+1)%a.length;let w=()=>{t.animating?c.frame=requestAnimationFrame(w):c.timer=setTimeout(d,pM)};c.frame=requestAnimationFrame(w)}let f=w=>h.contains(w.target),p=w=>!f(w)&&g(),_=w=>{f(w)&&(w.key==="Enter"||w.key===" ")||(w.key==="Escape"&&(w.preventDefault(),w.stopPropagation()),g())};function g(){c&&(cancelAnimationFrame(c.frame),clearTimeout(c.timer),c=null,window.removeEventListener("pointerdown",p,!0),window.removeEventListener("wheel",g,!0),window.removeEventListener("keydown",_,!0),v())}function m(){c={next:0,frame:0,timer:0},window.addEventListener("pointerdown",p,!0),window.addEventListener("wheel",g,!0),window.addEventListener("keydown",_,!0),v(),d()}function v(){let w=X(c?"views.stop":"views.tour");h.replaceChildren(),h.insertAdjacentHTML("afterbegin",c?st.pause:st.play),h.append(q("span","",w)),h.setAttribute("aria-pressed",String(!!c))}h.addEventListener("click",()=>c?g():m()),v(),i.registerPanel("views",{icon:st.views,title:X("panel.views"),visible:a.length>0,render:w=>{let S=q("div","ioviewer-row-list");for(let b of a){let y=Xl("ioviewer-row ioviewer-view",String(b.name??""));y.addEventListener("click",()=>u(b)),S.append(y)}w.append(h,S)}}),i.registerPanel("bcf",{icon:st.bcf,title:X("panel.bcf"),visible:l.length>0,render:w=>{let S=q("div","ioviewer-row-list");for(let b of l){let y=q("details","ioviewer-bcf-topic");y.append(q("summary","",b.title)),b.status&&y.append(q("p","ioviewer-bcf-status",b.status)),b.description&&y.append(q("p","ioviewer-bcf-description",b.description)),b.viewpoints.length||y.append(q("p","ioviewer-bcf-status",X("bcf.noView"))),b.viewpoints.forEach((x,M)=>{let R=X("bcf.viewpoint").replace("{index}",String(M+1)),A=Xl("ioviewer-row ioviewer-view",R);if(A.addEventListener("click",()=>u(x)),y.append(A),x.missingComponents||x.ambiguousComponents){let N=X("bcf.components").replace("{missing}",String(x.missingComponents)).replace("{ambiguous}",String(x.ambiguousComponents));y.append(q("p","ioviewer-bcf-status",N))}}),S.append(y)}w.append(S)}})}function Um(i,e){let t=[];for(let[n,s]of[[i.element1Id,i.element1Name],[i.element2Id,i.element2Name]]){let r=n!=null?e.findIndex(o=>o.id!=null&&String(o.id)===String(n)&&!o.mesh):mM(e,s);r>=0&&!t.includes(r)&&t.push(r)}return t}function mM(i,e){if(e==null)return-1;let t=i.findIndex(n=>n.name===e);return t>=0&&i.findIndex((n,s)=>s>t&&n.name===e)<0?t:-1}var gM=["New","Active","Reviewed","Approved","Resolved"],gu=27,_M=8,xM=14,vM=2,yM=new C(1,-1,.8).normalize();function Fm({shell:i,tests:e,elements:t,scene:n,controls:s,selection:r}){let o=new Pt;o.name="clash-marker";let a=new mt;a.setAttribute("position",new wt(new Float32Array(3),3));let l={color:"#ef4444",depthTest:!1,depthWrite:!1,transparent:!0},c=new Pn(a,new $n({...l,size:xM,sizeAttenuation:!1}));c.frustumCulled=!1,c.renderOrder=1002,o.add(c),o.visible=!1;let h=null,u=null;function d(){o.visible=!1,h?.removeAttribute("aria-current"),h=null,u=null,s.setExtraBounds("clash",null)}function f(v,w){let S=Um(v,t);S.length?r.set(S):r.clear();let b=new C(...v.point),y=0;for(let R of S){let A=n.elementBox(R);A.isEmpty()||(y=Math.max(y,...A.getSize(new C).toArray()))}let x=s.camera.position.clone().sub(s.target);x.lengthSq()<1e-12&&x.copy(yM);let M=Math.max(3*y,vM);s.animateTo({position:x.normalize().multiplyScalar(M).add(b),target:b}),a.attributes.position.setXYZ(0,b.x,b.y,b.z),a.attributes.position.needsUpdate=!0,o.visible=!0,h?.removeAttribute("aria-current"),h=w,u=v,w.setAttribute("aria-current","true"),s.setExtraBounds("clash",new ct(b.clone(),b.clone()))}function p(v){let w=Xl("ioviewer-row ioviewer-clash",String(v.name??""));w.setAttribute("title",`${v.name??""}: ${v.element1Name??""} \u2014 ${v.element2Name??""}`);let S=gM.includes(v.status),b=q("span","ioviewer-clash-status",S?X(`clash.${v.status}`):String(v.status??""));S&&(b.dataset.status=v.status);let y=typeof v.distance=="number"?pu(v.distance):"";return w.append(b,q("span","ioviewer-clash-distance",y)),v===u&&(h=w,w.setAttribute("aria-current","true")),w.addEventListener("click",()=>f(v,w)),w}function _(v,w){let S=q("div","ioviewer-clash-test"),b=q("button","ioviewer-row ioviewer-clash-header");b.type="button",b.setAttribute("aria-expanded","true");let y=`${v.name??""} (${v.clashes.length})`;b.setAttribute("title",y),b.insertAdjacentHTML("afterbegin",st.chevron),b.append(q("span","ioviewer-row-name",y));let x=q("div","ioviewer-clash-list");return x.style.height=`${Math.max(0,v.clashes.length*gu-1)}px`,b.addEventListener("click",()=>{x.hidden=!x.hidden,b.setAttribute("aria-expanded",String(!x.hidden)),w()}),S.append(b,x),{box:S,list:x,clashes:v.clashes,rows:new Map}}function g({list:v,clashes:w,rows:S},{start:b,end:y}){for(let[M,R]of S)(M<b||M>=y)&&(R.remove(),S.delete(M));let x=null;for(let M=y-1;M>=b;M--){let R=S.get(M);R||(R=p(w[M]),R.style.top=`${M*gu}px`,v.insertBefore(R,x),S.set(M,R)),x=R}}function m(v){if(!e.length)return;v.classList.add("ioviewer-clashes-body");let w=e.map(b=>_(b,S));for(let b of w)v.append(b.box);function S(){let b=v.scrollTop,y=v.clientHeight,x=w.map(({list:M,clashes:R})=>y&&!M.hidden?tu(b-M.offsetTop,gu,y,R.length,_M):{start:0,end:0});w.forEach((M,R)=>g(M,x[R]))}v.addEventListener("scroll",S),v.addEventListener("focusin",S),new ResizeObserver(S).observe(v)}return i.registerPanel("clashes",{icon:st.clashes,title:X("panel.clashes"),visible:e.length>0,render:m,onClose:()=>o.visible&&d()}),{group:o}}var bM=["construct","demolish","temporary"],MM=Date.parse("0002-01-01T00:00:00Z");function Om(i){let e=typeof i=="string"?Date.parse(i):NaN;return e>=MM?e:NaN}function Bm(i,e){let t=new Map(e.flatMap((o,a)=>o.mesh||o.id==null?[]:[[String(o.id),a]])),n=[];for(let o of Array.isArray(i?.tasks)?i.tasks:[]){let a=Om(o?.start),l=Om(o?.end);if(!(a<=l))continue;let c=bM.includes(o.type)?o.type:"construct",h=Array.isArray(o.attachedElements)?o.attachedElements:[];n.push({name:o.name,type:c,start:a,end:l,elements:h.map(u=>t.get(String(u))).filter(u=>u!==void 0)})}let s=n.reduce((o,a)=>Math.min(o,a.start),1/0),r=n.reduce((o,a)=>Math.max(o,a.end),-1/0);return{start:s,end:r,tasks:n}}function zm(i,e){let t=new Set,n=new Map;for(let s of i){let r=e<s.start,o=e>s.end,a=s.type==="construct"?r:s.type==="demolish"?o:r||o;for(let l of s.elements)a?t.add(l):!r&&!o&&n.set(l,s.type)}for(let s of t)n.delete(s);return{hidden:t,active:n}}var SM=864e5,wM=["1","5","15"],EM={construct:"#22c55e",demolish:"#ef4444",temporary:"#a855f7"};function km({root:i,shell:e,timeliner:t,elements:n,scene:s}){let r=Bm(t,n);if(r.tasks.length===0)return e.registerPanel("timeliner",{icon:st.timeliner,title:X("panel.timeliner"),visible:!1,render:()=>{}}),null;let o=new Intl.DateTimeFormat(mn,{dateStyle:"short",timeZone:"UTC"}),a=new Intl.DateTimeFormat(mn,{dateStyle:"medium",timeZone:"UTC"}),l=r.start,c=1,h=0,u=0,d=!1,f=new Set,p=new Map,_=q("div","ioviewer-player ioviewer-floating");_.setAttribute("role","group"),_.setAttribute("aria-label",X("player.title")),_.hidden=!0;let g=tn("ioviewer-icon-button ioviewer-player-play",st.play,X("player.play"));g.addEventListener("click",()=>h?U():N());let m=q("output","ioviewer-player-date"),v=q("input","ioviewer-player-slider");Object.assign(v,{type:"range",min:String(r.start),max:String(r.end),step:"any"}),v.setAttribute("aria-label",X("player.date")),v.addEventListener("input",()=>x(Number(v.value)));let w=Qr(X("player.speed"),wM.map(F=>[F,`${F}\xD7`]),F=>{c=Number(F),w.update(F)});w.update(String(c));let S=tn("ioviewer-panel-close",st.close,X("close"));S.addEventListener("click",R),_.append(g,m,v,w.element,S),i.append(_),new ResizeObserver(()=>{let F=_.hidden?0:_.offsetHeight+8;i.style.setProperty("--player-space",`${F}px`)}).observe(_);function y(){let F=zm(r.tasks,l),V=[...f].filter(D=>!F.hidden.has(D)),G=[...F.hidden].filter(D=>!f.has(D));f=F.hidden;let H=[...p.keys()].filter(D=>F.active.get(D)!==p.get(D)),Y=new Map;for(let[D,B]of F.active)p.get(D)!==B&&(Y.has(B)||Y.set(B,[]),Y.get(B).push(D));p=F.active,V.length&&s.setLayerHidden("schedule",V,!1),G.length&&s.setLayerHidden("schedule",G,!0),H.length&&s.setTint(H,null);for(let[D,B]of Y)s.setTint(B,EM[D])}function x(F){l=Math.min(Math.max(F,r.start),r.end),v.value=String(l),m.textContent=a.format(l),d&&y()}function M(){d||(d=!0,_.hidden=!1,x(r.start))}function R(){d&&(U(),d=!1,s.setTint([...p.keys()],null),p=new Map,f=new Set,s.clearLayer("schedule"),_.hidden=!0)}function A(F){x(l+Math.max(F-u,0)/1e3*c*SM),u=F,l>=r.end?U():h=requestAnimationFrame(A)}function N(){M(),!h&&(l>=r.end&&x(r.start),u=performance.now(),h=requestAnimationFrame(A),I())}function U(){cancelAnimationFrame(h),h=0,I()}function I(){let F=X(h?"player.pause":"player.play");g.innerHTML=h?st.pause:st.play,g.title=F,g.setAttribute("aria-label",F)}return e.registerPanel("timeliner",{icon:st.timeliner,title:X("panel.timeliner"),render:F=>{let V=q("button","ioviewer-text-button ioviewer-player-open");V.type="button",V.insertAdjacentHTML("afterbegin",st.play),V.append(q("span","",X("player.play"))),V.addEventListener("click",N);let G=q("div","ioviewer-row-list");for(let H of r.tasks){let Y=String(H.name??""),D=q("div","ioviewer-row ioviewer-task");D.dataset.type=H.type,D.setAttribute("title",`${Y} \xB7 ${X(`task.${H.type}`)}`);let B=`${o.format(H.start)} \u2013 ${o.format(H.end)}`;D.append(q("span","ioviewer-row-name",Y),q("span","ioviewer-task-dates",B)),G.append(D)}F.append(V,G)}}),{open:M,close:R,play:N,pause:U,setDate:x,get date(){return l},get isOpen(){return d}}}function Hm({shell:i,files:e,elements:t,scene:n}){let s=e.map(o=>({file:o,members:o.members??t.flatMap((a,l)=>a.link!=null&&(a.link===o.name||a.link===o.path)?[l]:[]),input:q("input")})),r=()=>{let o=s.filter(({input:a,file:l})=>!a.checked&&l.annotationCount>0).map(({file:a})=>a.key);n.replaceLayerHidden("links",s.flatMap(({input:a,members:l})=>a.checked?[]:l),o)};return i.registerPanel("links",{icon:st.links,title:X("panel.links"),visible:s.length>0,render:o=>{let a=q("div","ioviewer-row-list");for(let l of s){let c=String(l.file.name??""),h=q("label","ioviewer-row ioviewer-check ioviewer-link");h.setAttribute("title",`${c} (${l.file.path??""})`);let{input:u}=l;u.type="checkbox",u.disabled=l.members.length===0&&!(l.file.annotationCount>0),u.checked=u.disabled||l.file.visible!==!1,u.addEventListener("change",r),h.append(u,q("span","ioviewer-row-name",c),q("span","ioviewer-row-count",String(l.members.length))),a.append(h)}o.append(a),r()}}),o=>{let a=new Set(o);for(let{file:l,input:c}of s)c.checked=c.disabled||!a.has(l.key);r()}}var TM=["not-computed","unsupported-construct","unrecognized-reference","unverified-anchor","underdetermined","inconsistent","saved-state-mismatch","degenerate-geometry","too-large","failed"];function _u(i,e,t,n){let{saved:s,types:r}=e,o=r[t].refusal??null;if(n){let a=t===s||o?{}:n.build(t);if(o??(o=a.refusal??null),a.data)try{return i.setData(a.data),null}catch(l){if(!(l instanceof Pi))throw l;o={code:"too-large",detail:l.message}}i.setData(n.base)}return i.setFamilyInstances(r.flatMap(a=>a.instances),o?[]:r[t].instances),o}function Vm({shell:i,familyTypes:e,scene:t,computed:n,measure:s,onChange:r}){let{saved:o,types:a}=e;if(a.length<2)return;let l=q("select","ioviewer-family-type");l.setAttribute("aria-label",X("familyType.title")),a.forEach(({name:f},p)=>{let _=[f,p===o?X("familyType.saved"):""].filter(Boolean).join(" \xB7 ");l.add(new Option(_||"\u2014",String(p)))}),l.value=String(o);let c=q("div","ioviewer-family-state");c.setAttribute("role","status");let h=q("table","ioviewer-family-parameters"),u=(f,p)=>{let{parameters:_}=a[f];if(c.replaceChildren(),p){let g=TM.includes(p.code)?X(`familyType.reason.${p.code}`):p.code;c.append(q("strong","",X("familyType.unavailable")),q("p","",p.detail?`${g}: ${p.detail}`:g))}else f!==o&&c.append(q("p","",X("familyType.computed")));h.replaceChildren();for(let[g,m]of _)h.insertRow().append(q("th","",g),q("td","",m??"\u2014"))},d=()=>{let f=Number(l.value),p=_u(t,e,f,n);s.clear(),u(f,p),r(f,p)};l.addEventListener("change",()=>{if(!n)return d();c.setAttribute("aria-busy","true"),n.start().then(()=>{c.removeAttribute("aria-busy"),d()})}),u(o,null),i.registerPanel("familyType",{icon:st.familyType,title:X("familyType.title"),render:f=>f.append(l,c,h)}),i.openPanel("familyType")}function Gm(i,e,t){let n=i.filter(Number.isFinite).sort((a,l)=>a-l),s=[];for(let a of n){let l=s.at(-1);!l||a-l.at(-1)>2/2?s.push([a]):l.push(a)}let r=[];for(let a of s){if(a.length<2)continue;let l=r.at(-1);l&&a[Math.floor(a.length/2)]-l[Math.floor(l.length/2)]<2?l.push(...a):r.push(a)}if(r.length<2)return[];let o=[Math.min(e,n[0])];for(let a=1;a<r.length;a++)o.push((r[a-1].at(-1)+r[a][0])/2);return o.push(Math.max(t,n.at(-1))),o.slice(1).map((a,l)=>({min:o[l],max:a}))}function Wm(i,e){return!i||e>=i.min&&e<=i.max}function Xm(i,e,t,n){let s=Math.min(16,Math.max(.5,i.zoom*e)),r=1/i.zoom-1/s;return{...i,zoom:s,x:i.x+t*i.side*r,y:i.y-n*i.side*r}}function qm(){let i=new vn,e=new zt(72,1,.15,20);e.up.set(0,0,1);let t=new C,n=new Ht({uniforms:{size:{value:1}},vertexShader:["attribute float intensity;","varying float signal;","uniform float size;","void main() {","  signal = intensity;","  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);","  gl_PointSize = size;","}"].join(`
`),fragmentShader:["varying float signal;","void main() {","  vec2 offset = gl_PointCoord - 0.5;","  if (signal == 0.0 || dot(offset, offset) > 0.25) discard;","  gl_FragColor = vec4(vec3(0.12 + 0.88 * signal), 1.0);","}"].join(`
`)}),s=new kt(1,1,{depthTexture:new Ln(1,1)}),r=new He,o=new vn,a=new $i,l=new Ht({depthTest:!1,depthWrite:!1,uniforms:{levels:{value:s.texture},depth:{value:s.depthTexture},sampleStep:{value:new He},range:{value:new He}},vertexShader:["varying vec2 uvScreen;","void main() { uvScreen = uv; gl_Position = vec4(position, 1.0); }"].join(`
`),fragmentShader:["uniform sampler2D levels, depth;","uniform vec2 sampleStep, range;","varying vec2 uvScreen;","float distanceAt(float z) { return range.x * range.y / mix(range.y, range.x, z); }","void main() {","  float center = texture2D(depth, uvScreen).r;","  float anchor = center;","  if (center >= 1.0) {","    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++)","      anchor = min(anchor, texture2D(depth, uvScreen + vec2(float(x), float(y)) * sampleStep).r);","  }","  float total = 0.0, weight = 0.0;","  if (anchor < 1.0) {","    float d = distanceAt(anchor);","    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {","      vec2 p = uvScreen + vec2(float(x), float(y)) * sampleStep;","      float z = texture2D(depth, p).r;","      if (z >= 1.0 || abs(distanceAt(z) - d) > max(0.08, d * 0.015)) continue;","      float w = 1.0 / (1.0 + float(x * x + y * y));","      total += texture2D(levels, p).r * w;","      weight += w;","    }","  }","  gl_FragColor = vec4(weight > 0.0 ? vec3(total / weight) : vec3(0.063, 0.075, 0.094), 1.0);","}"].join(`
`)}),c=new Mt(new fn(2,2),l);return c.frustumCulled=!1,o.add(c),{setScan(h,u){i.clear();for(let p of h){if(!p.geometry.getAttribute("intensity"))continue;let _=new Pn(p.geometry,n);_.matrixAutoUpdate=!1,_.matrix.copy(p.matrixWorld),i.add(_)}e.position.copy(u);let d=new ct().setFromObject(i),f=d.getSize(t).length();e.far=Math.max(20,f+u.distanceTo(d.getCenter(t)))},draw(h,u,d){e.aspect=u.aspect,e.fov=u.fov,e.updateProjectionMatrix(),e.lookAt(t.copy(e.position).add(d));let f=h.getPixelRatio();n.uniforms.size.value=5.5*f,h.getDrawingBufferSize(r),s.setSize(r.x,r.y),l.uniforms.sampleStep.value.set(2*f/r.x,2*f/r.y),l.uniforms.range.value.set(e.near,e.far),h.setRenderTarget(s),h.render(i,e),h.setRenderTarget(null),h.render(o,a)}}}var AM=new Intl.NumberFormat(mn,{maximumFractionDigits:2,minimumFractionDigits:2}),ql=i=>`${AM.format(i)} ${X("scanMap.metres")}`;function ni(i,e,t){let n=document.createElement("button");return n.type="button",n.textContent=e,n.title=i,n.setAttribute("aria-label",i),n.addEventListener("click",t),n}function RM(i,e){return[i*.005,e*.005]}function CM(i,e,t){return i.set(Math.cos(t)*Math.cos(e),Math.cos(t)*Math.sin(e),Math.sin(t))}function IM(i,e,t,n,s,r,o){let a=new Kn;a.setFromCamera(new He(n,s),i),a.ray.origin.copy(e),a.near=.05,a.params.Points.threshold=.12;let l=new C,c=new C;for(let h of a.intersectObjects(t,!1))if(l.fromBufferAttribute(h.object.geometry.attributes.position,h.index).applyMatrix4(h.object.matrixWorld),c.copy(l).sub(e).project(i),Math.hypot((c.x-n)*r/2,(c.y-s)*o/2)<=14)return l.z}function Ym(i,e,t,n,s,r){if(!t.count)return;let o=new ct().setFromObject(t.root);if(o.isEmpty())return;let a=o.getSize(new C),l=o.getCenter(new C),c={x:l.x,y:l.y,side:Math.max(a.x,a.y,.01)*1.12,zoom:1},h={...c},u=se=>50+100*(se-h.x)*h.zoom/h.side,d=se=>50-100*(se-h.y)*h.zoom/h.side,f=se=>Math.min(96,Math.max(4,se)),p=(se,L,Be=!1)=>{let Ie=u(L.x),Ze=d(L.y);return se.style.left=`${Be?f(Ie):Ie}%`,se.style.top=`${Be?f(Ze):Ze}%`,Ie>=0&&Ie<=100&&Ze>=0&&Ze<=100},_=e.meta.rtcOffset?.[2]??0,g=e.meta.panoramas??[],m=g.map(se=>new C(...se.position)),v=`ioviewer.scan-levels.v1:${location.pathname}`,w=()=>Gm(m.map(se=>se.z+_),o.min.z+_,o.max.z+_),S=null;try{let se=JSON.parse(localStorage.getItem(v));Array.isArray(se)&&(S=se.filter(L=>Number.isFinite(L?.min)&&Number.isFinite(L.max)&&L.max>L.min))}catch{S=null}let b=S??w(),y=-1,x=!0,M=se=>Wm(b[y],se+_),R=document.createElement("details");R.className="ioviewer-floating ioviewer-scan-map",R.open=!matchMedia("(max-width: 600px)").matches;let A=document.createElement("summary");A.textContent=X("scanMap.title");let N=document.createElement("div");N.className="scan-map-plot";let U=document.createElement("canvas");U.width=U.height=300,U.setAttribute("role","img"),U.setAttribute("aria-label",X("scanMap.plan")),U.tabIndex=0;let I=document.createElement("span");I.className="scan-map-camera",I.setAttribute("aria-hidden","true");let F=document.createElement("span");F.className="scan-map-axes",F.textContent="Y \u2191";let V=document.createElement("span");V.className="scan-map-scale",N.append(U,I,F,V),R.append(A,N),i.append(R);let G=t.root.children.reduce((se,L)=>se+L.geometry.attributes.position.count,0),H=Math.max(1,Math.ceil(G/6e4)),Y=t.root.children.map(se=>{let L=se.geometry.attributes.position,Be=new Float32Array(Math.ceil(L.count/H)*3),Ie=new C;for(let Ze=0,me=0;Ze<L.count;Ze+=H,me+=3)Ie.fromBufferAttribute(L,Ze).applyMatrix4(se.matrixWorld).toArray(Be,me);return Be}),D=0,B=()=>{if(D=0,!R.open)return;let se=U.getContext("2d");if(!se)return;se.clearRect(0,0,300,300),se.fillStyle="rgba(160, 185, 201, .33)";for(let[Ie,Ze]of Y.entries())if(t.root.children[Ie].visible)for(let me=0;me<Ze.length;me+=3)M(Ze[me+2])&&se.fillRect(u(Ze[me])*3,d(Ze[me+1])*3,2,2);let L=h.side/h.zoom,Be=10**Math.floor(Math.log10(L/3));V.style.width=`${Be/L*100}%`,V.textContent=`${Be.toLocaleString(mn)} ${X("scanMap.metres")}`;for(let[Ie,Ze]of m.entries())ae[Ie].hidden=!p(ae[Ie],Ze)||!M(Ze.z);O()},$=()=>{D||(D=requestAnimationFrame(B))},k=new C,J=null,O=()=>{if(J){I.hidden=!M(J.position.z),p(I,J.position,!0),I.style.rotate=`${Math.PI/2-J.yaw}rad`;return}I.hidden=!1,p(I,s.camera.position,!0),s.camera.getWorldDirection(k),I.style.rotate=`${Math.atan2(k.x,k.y)}rad`};R.addEventListener("toggle",$),n.root.addEventListener("change",se=>{se.detail.kind==="visibility"&&$()}),s.addEventListener("change",O);let j=document.createElement("div");j.className="scan-map-controls";let ee=document.createElement("select");ee.setAttribute("aria-label",X("scanMap.size"));for(let se of["small","medium","large"])ee.add(new Option(X(`scanMap.${se}`),se));ee.value=matchMedia("(max-width: 600px)").matches?"small":"medium",i.dataset.scanMapSize=ee.value,ee.addEventListener("change",()=>{i.dataset.scanMapSize=ee.value});let ne=(se,L=0,Be=0)=>{h=Xm(h,se,L,Be),$()},ie=()=>{h={...c},$()};j.append(ee,ni(X("scanMap.zoomOut"),"\u2212",()=>ne(.8)),ni(X("scanMap.zoomIn"),"+",()=>ne(1.25)),ni(X("scanMap.reset"),"\u21BA",ie)),R.insertBefore(j,N),U.addEventListener("wheel",se=>{se.preventDefault();let L=U.getBoundingClientRect();ne(se.deltaY<0?1.15:1/1.15,(se.clientX-L.left)/L.width-.5,(se.clientY-L.top)/L.height-.5)},{passive:!1});let oe;U.addEventListener("pointerdown",se=>{se.button!==0||oe||(U.setPointerCapture(se.pointerId),oe={id:se.pointerId,x:se.clientX,y:se.clientY})}),U.addEventListener("pointermove",se=>{if(oe?.id!==se.pointerId)return;let L=h.side/(h.zoom*Math.max(1,U.clientWidth));h.x-=(se.clientX-oe.x)*L,h.y+=(se.clientY-oe.y)*L,oe.x=se.clientX,oe.y=se.clientY,$()}),U.addEventListener("lostpointercapture",se=>{se.pointerId===oe?.id&&(oe=void 0)}),U.addEventListener("keydown",se=>{let L={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[se.key];if(L){let Be=h.side/h.zoom/10;h.x+=L[0]*Be,h.y+=L[1]*Be,$()}else if(se.key==="+"||se.key==="="||se.key==="-")ne(se.key==="-"?.8:1.25);else if(se.key==="0")ie();else return;se.preventDefault(),se.stopPropagation()});let Ae=document.createElement("div");Ae.className="scan-map-controls";let ue=document.createElement("select");ue.setAttribute("aria-label",X("scanMap.levels"));let Me=document.createElement("p");Me.className="scan-map-feedback",Me.setAttribute("role","status");function Ue(){try{localStorage.setItem(v,JSON.stringify(b))}catch{Me.textContent=X("scanMap.levelTemporary")}}function Pe(){ue.replaceChildren(new Option(X("scanMap.allLevels"),"-1")),b.forEach((se,L)=>ue.add(new Option(`${X("scanMap.level").replace("{n}",L+1)} \xB7 ${ql(se.min)} \u2013 ${ql(se.max)}`,String(L)))),ue.value=String(y),ft.disabled=y<0;for(let[se,L]of m.entries())lt.options[se+1].hidden=!M(L.z);$(),r()}ue.addEventListener("change",()=>{y=Number(ue.value),Me.textContent="",Pe()});let ut=ni(X("scanMap.addLevel"),"+",()=>{if(et.isClosed()){let se=m.findIndex(L=>M(L.z));Ce(Math.max(0,se))}et.pickLevel()});ut.disabled=!g.length;let We=ni(X("scanMap.autoLevels"),X("scanMap.autoButton"),()=>{let se=w(),L=se.filter(Be=>!b.some(Ie=>Ie.min<Be.max&&Be.min<Ie.max));Me.textContent=X(se.length?L.length?"scanMap.levelsAdded":"scanMap.levelsExist":"scanMap.noLevels"),L.length&&(b.push(...L),Ue(),Pe())});We.disabled=m.length<2;let ft=ni(X("scanMap.removeLevel"),"\xD7",()=>{y<0||(b.splice(y,1),y=-1,Me.textContent="",Ue(),Pe())});if(Ae.append(ue,ut,We,ft),g.length){let se=ni(X("scanMap.spheres"),"\u25C9",()=>{x=!x,se.setAttribute("aria-pressed",String(x)),r()});se.setAttribute("aria-pressed","true"),Ae.append(se)}R.append(Ae,Me);let et=g.length?PM(i,e,t,Ce,se=>{J=se,se||ae.forEach(L=>L.classList.remove("current")),O()},se=>{y=b.push(se)-1,Me.textContent=X("scanMap.levelAdded"),Ue(),Pe()}):null,lt=document.createElement("select");lt.setAttribute("aria-label",X("scanMap.choosePhoto"));let yt=new Option(X("scanMap.choosePhoto"),"");yt.disabled=!0,lt.add(yt);let ae=[];for(let[se,L]of g.entries()){let Be=L.name||e.meta.elements[L.element].name||String(se+1);lt.add(new Option(Be,String(se)));let Ie=document.createElement("button");Ie.type="button",Ie.className="scan-map-station",Ie.title=Be,Ie.setAttribute("aria-label",`${X("scanMap.photo")} \xB7 ${Be}`),Ie.addEventListener("click",()=>Ce(se)),ae.push(Ie),N.append(Ie)}lt.value="",lt.addEventListener("change",()=>Ce(Number(lt.value))),lt.hidden=!g.length,R.append(lt),Pe(),!S&&b.length&&Ue();function Ce(se,L=!1){R.open=!0,lt.value=String(se),ae.forEach((Be,Ie)=>Be.classList.toggle("current",se===Ie)),et.open(se,L),lt.value=""}return{open:Ce,showSphere:(se,L)=>x&&M(L)&&n.isVisible(se)}}function PM(i,e,t,n,s,r){let o=document.createElement("section");o.className="ioviewer-floating scan-photo",o.setAttribute("aria-label",X("scanMap.photo")),o.hidden=!0;let a=document.createElement("header"),l=document.createElement("span"),c=document.createElement("div");c.className="scan-photo-actions";let h=ni(X("scanMap.enlargePhoto"),X("scanMap.enlargePhoto"),()=>{let ae=o.classList.toggle("is-expanded"),Ce=X(ae?"scanMap.shrinkPhoto":"scanMap.enlargePhoto");h.textContent=h.title=Ce,h.setAttribute("aria-label",Ce),h.setAttribute("aria-pressed",String(ae))});h.setAttribute("aria-pressed","false");let u=document.createElement("button");u.type="button",u.textContent=X("close"),u.addEventListener("click",Pe);let d=!1,f=ni(X("scanMap.intensity"),X("scanMap.intensity"),()=>{d=!d,yt(!1)});f.className="scan-photo-intensity",f.hidden=!0,c.append(f,h,u),a.append(l,c);let p=document.createElement("canvas");p.tabIndex=0,p.setAttribute("aria-label",X("scanMap.photoControls"));let _=document.createElement("p");_.setAttribute("role","status");let g=document.createElement("div");g.className="scan-photo-view";let m=document.createElement("span");m.className="scan-photo-crosshair",m.setAttribute("aria-hidden","true");let v=document.createElement("div");v.className="scan-photo-level",v.hidden=!0;let w=document.createElement("span");w.setAttribute("role","status"),v.append(w,ni(X("scanMap.cancel"),X("scanMap.cancel"),We)),g.append(p,m,_),o.append(a,v,g),i.append(o);let S=e.meta.panoramas.map((ae,Ce)=>{let se=ae.name||e.meta.elements[ae.element].name||String(Ce+1),L=document.createElement("button");return L.className="scan-photo-link",L.type="button",L.title=se,L.setAttribute("aria-label",X("scanMap.goToStation").replace("{name}",se)),L.hidden=!0,L.addEventListener("click",()=>n(Ce,!0)),g.append(L),{photo:ae,name:se,button:L,position:new C(...ae.position)}}),b=e.readView(e.meta.points.element),y=new Kn;y.params.Points.threshold=.12,y.near=.25;let x=new C,M=new C,R=new C,A=[],N=[],U=!1,I,F=e.meta.rtcOffset?.[2]??0,V,G,H,Y=0,D=!1,B=!1,$=0,k=0,J=null,O,j,ee=new vn,ne=new zt(72,1,.1,20);ne.up.set(0,0,1);let ie=new Zn(10,56,28);ie.rotateX(Math.PI/2);let oe=new on({side:Vt}),Ae=new Mt(ie,oe);ee.add(Ae);let ue=()=>{if(!(o.hidden||!G&&!B)){V.setSize(p.clientWidth,p.clientHeight,!1),ne.aspect=p.clientWidth/Math.max(1,p.clientHeight),ne.updateProjectionMatrix(),ne.lookAt(CM(x,$,k)),B?H.draw(V,ne,x):V.render(ee,ne),ne.getWorldDirection(x);for(let ae of A){if(U){ae.button.hidden=!0;continue}R.copy(ae.position).sub(O.position).normalize(),M.copy(R).project(ne);let Ce=R.dot(x)>0&&Math.abs(M.x)<.92&&Math.abs(M.y)<.88;ae.button.hidden=!Ce,Ce&&(ae.button.style.left=`${(1+M.x)*50}%`,ae.button.style.top=`${(1-M.y)*50}%`)}s({position:O.position,yaw:$})}},Me=(ae,Ce)=>{$+=ae,k=ht.clamp(k+Ce,-1.55,1.55),ue()};new ResizeObserver(ue).observe(p),p.addEventListener("pointerdown",ae=>{ae.button!==0||J||(p.setPointerCapture(ae.pointerId),J={id:ae.pointerId,x:ae.clientX,y:ae.clientY,moved:!1})}),p.addEventListener("pointermove",ae=>{J?.id===ae.pointerId&&(U&&!J.moved&&Math.hypot(ae.clientX-J.x,ae.clientY-J.y)<5||(J.moved=!0,Me(...RM(ae.clientX-J.x,ae.clientY-J.y)),J.x=ae.clientX,J.y=ae.clientY))}),p.addEventListener("pointerup",ae=>{if(J?.id!==ae.pointerId||J.moved||!U)return;let Ce=p.getBoundingClientRect();et((ae.clientX-Ce.left)*2/Ce.width-1,1-(ae.clientY-Ce.top)*2/Ce.height)}),p.addEventListener("lostpointercapture",ae=>{J?.id===ae.pointerId&&(J=null)}),p.addEventListener("keydown",ae=>{if(U&&ae.key==="Enter"){ae.preventDefault(),et(0,0);return}let Ce={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.12],ArrowDown:[0,-.12]}[ae.key];Ce&&(ae.preventDefault(),ae.stopPropagation(),Me(...Ce))}),p.addEventListener("wheel",ae=>{ae.preventDefault(),ne.fov=ht.clamp(ne.fov+Math.sign(ae.deltaY)*5,32,95),ue()},{passive:!1}),o.addEventListener("keydown",ae=>{ae.key==="Escape"&&(U?We():Pe()),ae.stopPropagation()});function Pe(){o.hidden=!0,We(),Y++,J=null,ut(),s(null),j?.focus()}function ut(){B=!1,G?.dispose(),G=void 0,oe.map=null;for(let ae of A)ae.button.hidden=!0;A=[]}function We(){U=!1,I=void 0,o.classList.remove("is-picking"),v.hidden=!0,ue()}function ft(){U=!0,I=void 0,o.classList.add("is-picking"),w.textContent=X("scanMap.pickLower"),v.hidden=!1,ue(),(G||B)&&p.focus()}function et(ae,Ce){if(!G&&!B)return;let se=IM(ne,O.position,N,ae,Ce,p.clientWidth,p.clientHeight);if(se===void 0){w.textContent=X(I===void 0?"scanMap.noLowerHit":"scanMap.noUpperHit");return}let L=se+F;I===void 0?(I=L,w.textContent=X("scanMap.pickUpper").replace("{z}",ql(L))):L<=I?w.textContent=X("scanMap.upperAboveLower").replace("{z}",ql(I)):(r({min:I,max:L}),We())}function lt(ae,Ce){let se=o.hidden;if(se&&(j=document.activeElement),ut(),O=S[ae],o.hidden=!1,l.textContent=O.name,Ae.rotation.z=ht.degToRad(O.photo.yaw),N=t.root.children.filter((L,Be)=>b[Be]===O.photo.element),D=N.some(L=>L.geometry.getAttribute("intensity")),f.hidden=!D&&!O.photo.intensity,A=S.filter(L=>{if(L===O)return!1;let Be=R.copy(L.position).sub(O.position).length();return Be<=.25?!1:(y.set(O.position,R.multiplyScalar(1/Be)),y.far=Be-.25,!y.intersectObjects(N,!1).length)}),se||!Ce){let L=A.reduce((Be,Ie)=>!Be||Ie.position.distanceToSquared(O.position)<Be.position.distanceToSquared(O.position)?Ie:Be,null);L?(R.copy(L.position).sub(O.position),$=Math.atan2(R.y,R.x),k=ht.clamp(Math.atan2(R.z,Math.hypot(R.x,R.y)),-1.55,1.55)):($=Ae.rotation.z,k=0),ne.fov=72}yt(!0)}function yt(ae){let Ce=++Y,se=d&&(D||!!O.photo.intensity);B=!1,f.setAttribute("aria-pressed",String(se)),p.style.visibility="hidden",_.textContent=X("scanMap.loading");let L=()=>{Ce===Y&&(_.textContent=X("scanMap.photoError"))},Be;try{if(V??(V=new Ii({canvas:p,antialias:!0})),V.setPixelRatio(Math.min(devicePixelRatio,2)),se&&D){H??(H=qm()),H.setScan(N,O.position),B=!0,_.textContent="",p.style.visibility="visible",ue(),ae&&p.focus();return}let Ie=se?O.photo.intensity:O.photo.image;Be=URL.createObjectURL(new Blob([e.readView(Ie)],{type:"image/jpeg"}))}catch{L();return}new br().load(Be,Ie=>{if(URL.revokeObjectURL(Be),Ce!==Y||Ie.image.width!==2*Ie.image.height){Ie.dispose(),L();return}G?.dispose(),G=Ie,G.colorSpace=xt,oe.map=G,oe.needsUpdate=!0,_.textContent="",p.style.visibility="visible",ue(),ae&&p.focus()},void 0,()=>{URL.revokeObjectURL(Be),L()})}return{open:lt,pickLevel:ft,isClosed:()=>o.hidden}}var Ks=7;function $m(i){if(!i?.length)return null;let e=i.map(({position:l})=>new C(...l)),t=new xr({color:"#72bfff",depthTest:!1,depthWrite:!1}),n=new Si(new Zn(1,12,8),t,i.length);n.count=0,n.frustumCulled=!1,n.renderOrder=10,n.instanceMatrix.setUsage(Or);let s=[],r=new $e,o=new C,a=new He;return{mesh:n,update(l,c,h){if(n.count=0,s.length=0,!(c.width<=0||c.height<=0)){for(let[u,d]of e.entries()){if(!h(i[u].element,d.z))continue;let f=-o.copy(d).applyMatrix4(l.matrixWorldInverse).z;if(f<=l.near||f>=l.far||(o.copy(d).project(l),!Number.isFinite(o.x)||!Number.isFinite(o.y)))continue;let p=(o.x+1)*c.width/2,_=(1-o.y)*c.height/2;if(p<-Ks||p>c.width+Ks||_<-Ks||_>c.height+Ks)continue;let g=l.isOrthographicCamera?(l.top-l.bottom)/l.zoom:l.getViewSize(f,a).y,m=Ks*g/c.height;n.setMatrixAt(n.count++,r.makeScale(m,m,m).setPosition(d)),s.push({index:u,depth:f,x:p+c.left,y:_+c.top})}n.instanceMatrix.needsUpdate=n.count>0}},pick(l,c){let h;for(let u of s)(!h||u.depth<h.depth)&&Math.hypot(u.x-l,u.y-c)<=Ks&&(h=u);return h?.index}}}var Zm='system-ui, -apple-system, "Segoe UI", Arial, sans-serif',xu=100,Km=1.25,LM=["left","center","right"],DM=["top","middle","bottom"];function NM(i,e,t){let n=i.split(`
`);if(!(e>0))return n;let s=[];for(let r of n){let o="";for(let a of r.match(/\s*\S+|\s+$/gu)??[]){let l=o+a;if(t.measureText(l).width<=e){o=l;continue}if(o&&(s.push(o),a=a.trimStart()),o=a,!(t.measureText(a).width<=e)){o="";for(let c of a)o&&t.measureText(o+c).width>e&&(s.push(o),o=""),o+=c}}s.push(o)}return s}function UM(i,e){let t=i.width/i.height*xu,n=NM(i.text,t,e),s=ht.clamp(Math.trunc(i.attachment||1),1,9)-1,r=s%3,o=Math.floor(s/3),a=0;for(let _ of n)a=Math.max(a,e.measureText(_).width/xu*i.height);let l=n.length*Km*i.height,c=-a*r/2,h=l*o/2,u=new ct,d=new C,f=Math.cos(i.rotation),p=Math.sin(i.rotation);for(let _ of[c,c+a])for(let g of[h-l,h])d.set(i.position[0]+_*f-g*p,i.position[1]+_*p+g*f,i.position[2]),u.expandByPoint(d);return{lines:n,box:u,hAlign:r,vAlign:o}}var Yl=class{constructor(e,t){this.annotations=t.meta.annotations??[],this.lightBackground=!1,this.canvas=document.createElement("canvas"),this.canvas.className="ioviewer-annotations",this.canvas.setAttribute("aria-hidden","true"),this.annotations.length===0&&(this.canvas.hidden=!0),e.append(this.canvas),this._ctx=this.canvas.getContext("2d"),this._ctx&&(this._ctx.font=`${xu}px ${Zm}`),this.layouts=this._ctx?this.annotations.map(n=>UM(n,this._ctx)):[],this._p=new C,this._x=new C}setLightBackground(e){this.lightBackground=!!e}update(e,t,n){if(!this.annotations.length||!this._ctx||t.width<1||t.height<1)return;let s=window.devicePixelRatio||1,r=Math.round(t.width*s),o=Math.round(t.height*s);(this.canvas.width!==r||this.canvas.height!==o)&&(this.canvas.width=r,this.canvas.height=o);let a=this._ctx;a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,t.width,t.height);let l=new $e().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),c=e.matrixWorldInverse,h=e.isOrthographicCamera?t.height*e.zoom/Math.max(e.top-e.bottom,1e-9):0,u=e.isPerspectiveCamera?Math.tan(ht.degToRad(e.fov/2)):0;for(let d=0;d<this.layouts.length;d++){if(!n.isAnnotationVisible(d))continue;let f=this.annotations[d],{lines:p,hAlign:_,vAlign:g}=this.layouts[d];this._p.set(f.position[0],f.position[1],f.position[2]);let m=this._p.clone().applyMatrix4(c);if(e.isPerspectiveCamera&&m.z>=-e.near)continue;let v=h||t.height/(2*Math.max(-m.z,1e-6)*u),w=f.height*v;if(!Number.isFinite(w)||w<1.5)continue;let S=this._p.clone().applyMatrix4(l);if(S.z<-1||S.z>1)continue;let b=(S.x*.5+.5)*t.width,y=(-S.y*.5+.5)*t.height;if(b<-400||b>t.width+400||y<-400||y>t.height+400)continue;this._x.set(f.position[0]+Math.cos(f.rotation),f.position[1]+Math.sin(f.rotation),f.position[2]).applyMatrix4(l);let x=(this._x.x*.5+.5)*t.width,M=(-this._x.y*.5+.5)*t.height,R=Math.atan2(M-y,x-b),[A,N,U]=f.color?[Math.round(f.color[0]*255),Math.round(f.color[1]*255),Math.round(f.color[2]*255)]:this.lightBackground?[17,24,39]:[229,231,235];this.lightBackground&&A>230&&N>230&&U>230?[A,N,U]=[17,24,39]:!this.lightBackground&&A<20&&N<20&&U<20&&([A,N,U]=[241,245,249]),a.save(),a.translate(b,y),Math.abs(R)>1e-4&&a.rotate(R),a.font=`${w.toFixed(2)}px ${Zm}`,a.fillStyle=`rgb(${A},${N},${U})`,a.textAlign=LM[_],a.textBaseline=DM[g];let I=w*Km,F=-(p.length-1)*I*g/2;for(let V=0;V<p.length;V++)a.fillText(p[V],0,F+V*I);a.restore()}}};function Jm({root:i,world:e,meta:t,scene:n,apply2DMode:s,setBackground:r,requestRender:o}){let a=t.sheets??[];if(!a.length)return{active:null,setSheet:()=>{}};let l=new Set(a.flatMap(_=>_.elements)),c=q("div","ioviewer-sheets ioviewer-floating");c.setAttribute("role","tablist"),c.setAttribute("aria-label",X("sheets.label"));let h=new Xi(new mt,new an({color:"#94a3b8",transparent:!0,opacity:.55}));h.visible=!1,e.add(h);let u=null,d=new Map;function f(_,g=!1){let m=a.find(b=>b.key===_)??a[0];if(!m)return;u=m;for(let[b,y]of d){let x=b===m.key;y.classList.toggle("active",x),y.setAttribute("aria-selected",String(x))}let v=new Set(m.elements),w=[];for(let b of l)v.has(b)||w.push(b);if(n.setAnnotationSheet(m.key),n.replaceLayerHidden("sheet",w),!m.isModel&&m.paperBounds){let{min:b,max:y}=m.paperBounds,x=b[2];h.geometry.setFromPoints([new C(b[0],b[1],x),new C(y[0],b[1],x),new C(y[0],y[1],x),new C(b[0],y[1],x)]),h.visible=!0}else h.visible=!1;m.background&&r(m.background,!g);let S=n.visibleBox();!m.isModel&&m.paperBounds&&(S.expandByPoint(new C(...m.paperBounds.min)),S.expandByPoint(new C(...m.paperBounds.max))),s(!!m.is2D,S,!1),o()}for(let _ of a){let g=q("button","ioviewer-sheet-tab",_.name);g.type="button",g.setAttribute("role","tab"),g.dataset.sheet=_.key,g.addEventListener("click",()=>f(_.key,!1)),d.set(_.key,g),c.append(g)}a.length>1&&i.append(c);let p=t.options?.initialSheet??a[0].key;return f(p,!0),{get active(){return u},setSheet:_=>f(_,!1)}}wp();var zn=document.getElementById("ioviewer-canvas"),vu=window.IOVIEWER_TEST??{},to=vu.startup;function no(i){let e=document.getElementById("ioviewer-message");e.textContent=i,e.hidden=!1}try{let i=Ih(document,to);i.title&&(document.title=i.title);let e=zn.getContext("webgl2",{antialias:!0,stencil:!0});if(e){let t=Vf(document,to,i);document.getElementById("ioviewer-bin").remove(),FM(t,e)}else no(X("noWebGL"))}catch(i){if(!(i instanceof Qe))throw i;no(X("badData"))}function FM(i,e){let t=new Ii({canvas:zn,context:e,antialias:!0,stencil:!0,logarithmicDepthBuffer:Fp(i.meta)});t.setPixelRatio(window.devicePixelRatio),t.autoClearStencil=!1,t.localClippingEnabled=!0;let n=new vn,s=i.meta.options?.initialBackground||"#1f2228",r=new ke(s);t.setClearColor(r,1);let o=new Sr("#ffffff","#8a8f99",1.6);o.position.set(0,0,1),n.add(o);let a=new zt(45,1,.1,1e3);a.up.set(0,0,1),a.position.set(1,-1,.8);let l=new wr("#ffffff",1.4);l.position.set(.3,.6,0),a.add(l,l.target),l.target.position.set(0,0,-1),n.add(a);let c=!1,h=document.getElementById("ioviewer-ui"),u=new Yl(h,i),d=u.layouts;to?.("sceneStart");let f=V(),p=c?null:i.meta.familyTypes;p&&_u(f,p,p.saved);let _=p?.program?pp(i):void 0,g=_!==void 0&&p.types.length>1,m=new _l(i),v=new xl(i);to?.("sceneEnd"),_&&(i.releaseBinary=()=>{}),i.releaseBinary(),!c&&!g&&f.totalCost===0&&m.count===0&&v.count===0&&!d.length&&no(X("noGeometry"));let w=new Al(f,$,g?2e7:Math.min(f.totalCost,2e7));n.add(f.root),n.add(m.root),n.add(v.root);let S=m.count?$m(i.meta.panoramas):null;S&&n.add(S.mesh);let b=()=>f.visibleBox(),y=new Fl(f,b(),i.meta.sections);m.syncVisibility(f),m.syncAppearance(f),v.syncVisibility(f),v.syncAppearance(f);let x=()=>{let{planes:ae,intersection:Ce}=y.clipping();m.setClipping(ae,Ce),v.setClipping(ae,Ce)};x();let M=f.slotCount>0||g,R=f.slotCount>0&&(!p||p.types[p.saved].instances.length>0),A=e.getContextAttributes()?.stencil===!0,N,U=new zl(y,zn);n.add(U.group);let I=new Hl(h),F=new Wl(h,i.meta.grids??[]);n.add(I.group,F.group);function V(){try{return new $r(i,{...vu,maxTextureSize:t.capabilities.maxTextureSize,annotationLayouts:d})}catch(ae){if(!(ae instanceof Pi))throw ae;c=!0,no(X("tooLarge").replace("{count}",ae.count).replace("{limit}",ae.limit));let Ce=L=>({o:0,n:0,t:L}),se={count:0,geometry:Ce("u32"),material:Ce("u32"),element:Ce("i32"),matrix:Ce("f32")};return new $r({...i,meta:{...i.meta,instances:se}},{annotationLayouts:d})}}let G=!1;zn.addEventListener("webglcontextlost",()=>{G=!0,no(X("contextLost"))});let H,Y=new Promise(ae=>H=ae),D=to,B=!1;function $(){B||G||(B=!0,w.requested(performance.now()),requestAnimationFrame(()=>{if(B=!1,G)return;let ae=zn.getBoundingClientRect();oe.camera.updateMatrixWorld(),lt&&S?.update(oe.camera,ae,lt.showSphere),U.update(oe.camera),I.update(oe.camera,ae),F.update(oe.camera,ae),u.update(oe.camera,ae,f),w.begin(oe.camera,ae.height,performance.now()),D?.("renderStart"),y.fill&&A&&R?(N??(N=new kl(f,y,f.data)),N.render(t,n,oe.camera)):t.render(n,oe.camera),D&&(D("renderEnd"),D=void 0),w.end(performance.now()),Ae.update(),H()}))}f.root.addEventListener("change",$),y.addEventListener("change",()=>{x(),$()}),U.addEventListener("change",$),I.addEventListener("change",$),I.addEventListener("previewchange",$),F.addEventListener("change",$);let k=new El(t,f,a,{points:m,lines:v,pickFloat:vu.pickFloat}),J=new Gl(k,y,i),O=0,j=null;function ee(){cancelAnimationFrame(O),O=0,j=null,I.setPreview(null)}function ne(){O=0,j&&I.setPreview(J.target(...j))}function ie(){j&&(I.setPreview(null),cancelAnimationFrame(O),O=requestAnimationFrame(()=>{O=requestAnimationFrame(ne)}))}zn.addEventListener("pointermove",ae=>{if(!I.active||ae.buttons)return ee();j=[ae.clientX,ae.clientY],O||(O=requestAnimationFrame(ne))});for(let ae of["pointerdown","pointerleave","pointercancel","webglcontextlost"])zn.addEventListener(ae,ee);f.root.addEventListener("change",ae=>{ae.detail.kind!=="appearance"&&ie()});let oe=new bl(a,zn,{pick:(ae,Ce)=>k.pick(ae,Ce)?.point??null,visibleBox:b});oe.addEventListener("change",()=>{k.camera=oe.camera,ie(),$()}),f.root.addEventListener("change",ae=>{ae.detail.kind==="appearance"&&(m.syncAppearance(f),v.syncAppearance(f)),(ae.detail.kind==="appearance"||ae.detail.kind==="visibility")&&u.update(oe.camera,zn.getBoundingClientRect(),f),ae.detail.kind==="visibility"&&(m.syncVisibility(f),v.syncVisibility(f),oe.invalidateBounds(),oe.resize())});let Ae,ue=new Cl;ue.addEventListener("change",()=>f.setHighlighted([...ue.values()]));let Me=ym({root:h,data:i,scene:f,controls:oe,picker:k,selection:ue,measure:I});oe.addEventListener("mode2d",()=>{Me.sync2DState(),Ae?.set2D(oe.is2D)}),p&&Vm({shell:Me.shell,familyTypes:p,scene:f,computed:_,measure:I,onChange:(ae,Ce)=>{_&&(N?.dispose(),N=void 0,J.use(f.data)),R=!Ce&&f.slotCount>0&&(_&&ae!==p.saved||p.types[ae].instances.length>0),y.setModelBox(b()),Me.propertiesPanel.setNote(ae===p.saved?"":X("familyType.propertiesNote"))}}),Rm({root:h,...Me,sections:y,selection:ue,canFill:A,hasMeshes:()=>R});let{meta:Ue}=i,Pe=Hm({...Me,files:Ue.linkedFiles??[],elements:Ue.elements,scene:f});Nm({...Me,controls:oe,scene:f,sections:y,selection:ue,restoreLinkedModels:Pe,views:Ue.viewpoints??[],bcfTopics:Ue.bcfTopics??[]});let ut=Fm({...Me,tests:Ue.clashTests??[],elements:Ue.elements,scene:f,controls:oe,selection:ue});n.add(ut.group);let We=km({root:h,...Me,timeliner:Ue.timeliner,elements:Ue.elements,scene:f}),ft=ae=>{t.setClearColor(r.set(ae),1);let{r:Ce,g:se,b:L}=r,Ie=.2126*Ce+.7152*se+.0722*L>Math.sqrt(.0525)-.05,Ze=Ie?"#000":"#fff";h.style.setProperty("--viewport-text",ae===s?"":Ze),v.setLightBackground(Ie),u.setLightBackground(Ie),$()};{let{r:ae,g:Ce,b:se}=r,L=.2126*ae+.7152*Ce+.0722*se>Math.sqrt(.0525)-.05;v.setLightBackground(L),u.setLightBackground(L),L&&h.style.setProperty("--viewport-text","#000")}for(let ae of Dm({root:h,toolbar:Me.toolbar,scene:f,meta:Ue,grids:F,initialBackground:s,setBackground:ft,hasMeshes:M}))Me.onEscape(ae.close);Me.toolbar.setHandler("distance",()=>{ee(),I.setActive(!I.active),I.active||J.release(),Me.toolbar.setActive("distance",I.active)}),Me.toolbar.setActive("distance",!1),Me.onEscape(()=>(ee(),I.clear()));let et=()=>{oe.setExtraBounds("grids",F.visible?F.box:null),oe.setExtraBounds("measure",I.box)};F.addEventListener("change",et),I.addEventListener("change",et),et(),oe.addEventListener("click",ae=>{let{x:Ce,y:se,ctrl:L,shift:Be}=ae.detail;if(I.active){let At=J.target(Ce,se);At&&I.add(At.point);return}let Ie=!L&&!Be?S?.pick(Ce,se):void 0;if(Ie!==void 0){lt.open(Ie);return}let me=k.pick(Ce,se)?.element??-1;L?me>=0&&ue.toggle(me):me>=0?ue.set([me]):Be||ue.clear()}),oe.addEventListener("boxselect",ae=>{if(I.active)return;let{rect:Ce,mode:se,ctrl:L,shift:Be}=ae.detail;if(Ce.width<4||Ce.height<4){!L&&!Be&&ue.clear();return}let Ie=new ct,Ze=Wp(Ce,se,Xp(f,oe.camera,zn.getBoundingClientRect())),me=y.clipping(),At=Ze.filter(Ve=>!y.isCut(f.elementBox(Ve,Ie),me));ue.set(L?[...ue.values(),...At]:At)}),window.addEventListener("resize",()=>{t.setSize(window.innerWidth,window.innerHeight,!1),oe.resize()}),t.setSize(window.innerWidth,window.innerHeight,!1),oe.resize(),oe.fitBox(b(),!1);let lt=Ym(h,i,m,f,oe,$);Ae=new wl(document.getElementById("ioviewer-ui"),a,oe);let yt=Jm({root:h,world:n,meta:Ue,scene:f,apply2DMode:(ae,Ce,se)=>{oe.set2DMode(ae,Ce,se),ae||oe.fitBox(Ce,se),Me.sync2DState(),Ae.set2D(oe.is2D)},setBackground:ft,requestRender:$});!Ue.sheets?.length&&Ue.options?.initial2DMode&&(oe.set2DMode(!0,b(),!1),Me.sync2DState(),Ae.set2D(!0)),window.addEventListener("pointerdown",ae=>{(ae.target===zn||Ae.element.contains(ae.target))&&document.activeElement?.blur()},!0),window.__ioviewer={scene:f,points:m,lines:v,annotationsOverlay:u,sheetsBar:yt,motionDetail:w,controls:oe,picker:k,selection:ue,ui:Me,viewCube:Ae,sections:y,sectionGizmo:U,measure:I,measureSnap:J,grids:F,clashes:ut,timeliner:We,ready:Y,get camera(){return oe.camera}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
