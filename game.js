(()=>{var Kh=0,ec=1,Qh=2;var br=1,jh=2,Ns=3,ji=0,ke=1,xe=2,ts=0,Ln=1,Dn=2,ic=3,nc=4,tu=5;var es=100,eu=101,iu=102,nu=103,su=104,ru=200,au=201,ou=202,lu=203,sc=204,rc=205,cu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,xu=214,Ma=0,ba=1,Sa=2,ws=3,wa=4,Ta=5,Ea=6,Aa=7,ac=0,vu=1,_u=2,tn=0,oc=1,lc=2,cc=3,hc=4,uc=5,fc=6,dc=7;var pc=300,mn=301,Nn=302,Sr=303,wr=304,Ts=1e3,qi=1001,Ra=1002,Te=1003,ao=1004;var mc=1005;var Oe=1006,yu=1007;var is=1008;var _i=1009,gc=1010,xc=1011,Us=1012,oo=1013,Bi=1014,yi=1015,Mi=1016,lo=1017,co=1018,ns=1020,vc=35902,_c=35899,yc=1021,Mc=1022,bi=1023,Yi=1026,en=1027,ho=1028,uo=1029,Un=1030,fo=1031;var po=1033,Tr=33776,Er=33777,Ar=33778,Rr=33779,mo=35840,go=35841,xo=35842,vo=35843,_o=36196,yo=37492,Mo=37496,bo=37488,So=37489,Cr=37490,wo=37491,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,ko=37821,Bo=36492,zo=36494,Ho=36495,Go=36283,Vo=36284,Pr=36285,Wo=36286;var er=2300,Ca=2301,_a=2302,Zl=2303,Jl=2400,Kl=2401,Ql=2402;var Mu=3200;var bc=0,bu=1,gn="",pi="srgb",Zn="srgb-linear",ir="linear",le="srgb";var ya=7680,Sc=7681;var wc=517;var Su=519,wu=512,Tu=513,Eu=514,Tc=515,Au=516,Ru=517,Ec=518,Ac=519,Cu=35044,Rc=35048;var Cc="300 es",Ai=2e3,nr=2001;function Jf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Kf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kf.Float16Array=Float16Array);function Qf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pu(){let n=sr("canvas");return n.style.display="block",n}var bh={},Es=null;function Pc(...n){let t="THREE."+n.shift();Es?Es("log",t,...n):console.log(t,...n)}function Iu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=Iu(n);let t="THREE."+n.shift();if(Es)Es("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Nt(...n){n=Iu(n);let t="THREE."+n.shift();if(Es)Es("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function $i(...n){let t=n.join(" ");t in bh||(bh[t]=!0,Pt(...n))}function Lu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Du={[Ma]:Ma,[Sa]:Ea,[wa]:wa,[ws]:Ta,[ba]:ba,[Ea]:Sa,[Aa]:Aa,[Ta]:ws},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sl=Math.PI/180,Pa=180/Math.PI;function Ir(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function jf(n,t){return(n%t+t)%t}function wl(n,t,e){return(1-e)*n+e*t}function Xo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ic(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ed(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Oc=class Oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var xt=Oc,Ve=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),T=Math.sin(_);g=Math.sin(g*_)/T,o=Math.sin(o*_)/T,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var D=kc,Tl=new D,Sh=new Ve,Bc=class Bc{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],p=s[3],g=s[6],_=s[1],T=s[4],y=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*p+o*T+l*b,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+u*E,r[4]=c*p+h*T+u*b,r[7]=c*g+h*y+u*x,r[2]=f*v+d*_+m*E,r[5]=f*p+d*T+m*b,r[8]=f*g+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bc.prototype.isMatrix3=!0;var kt=Bc,El=new kt,wh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let n={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=dn(s.r),s.g=dn(s.g),s.b=dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gn?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zn]:{primaries:t,whitePoint:i,transfer:ir,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:le,toXYZ:wh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),n}var Kt=id();function dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cs===void 0&&(cs=sr("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=dn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dn(e[i]/255)*255):e[i]=dn(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nd=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var sd=0,Rl=new D,ai=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qi,s=qi,r=Oe,a=is,o=bi,l=_i,c=n.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ir(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=pc;ai.DEFAULT_ANISOTROPY=1;var zc=class zc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(d+1)/2,E=(g+1)/2,b=(h+f)/4,x=(u+v)/4,M=(m+p)/4;return T>y&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=x/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zc.prototype.isVector4=!0;var oe=zc,La=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends La{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rr=class extends ai{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends ai{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ro=class ro{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,p)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,ad)}lookAt(t,e,i){let s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Mn.crossVectors(i,fi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Mn.crossVectors(i,fi)),Mn.normalize(),$r.crossVectors(fi,Mn),s[0]=Mn.x,s[4]=$r.x,s[8]=fi.x,s[1]=Mn.y,s[5]=$r.y,s[9]=fi.y,s[2]=Mn.z,s[6]=$r.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],p=i[10],g=i[14],_=i[3],T=i[7],y=i[11],E=i[15],b=s[0],x=s[4],M=s[8],R=s[12],A=s[1],I=s[5],U=s[9],L=s[13],O=s[2],G=s[6],q=s[10],H=s[14],K=s[3],W=s[7],Q=s[11],ht=s[15];return r[0]=a*b+o*A+l*O+c*K,r[4]=a*x+o*I+l*G+c*W,r[8]=a*M+o*U+l*q+c*Q,r[12]=a*R+o*L+l*H+c*ht,r[1]=h*b+u*A+f*O+d*K,r[5]=h*x+u*I+f*G+d*W,r[9]=h*M+u*U+f*q+d*Q,r[13]=h*R+u*L+f*H+d*ht,r[2]=m*b+v*A+p*O+g*K,r[6]=m*x+v*I+p*G+g*W,r[10]=m*M+v*U+p*q+g*Q,r[14]=m*R+v*L+p*H+g*ht,r[3]=_*b+T*A+y*O+E*K,r[7]=_*x+T*I+y*G+E*W,r[11]=_*M+T*U+y*q+E*Q,r[15]=_*R+T*L+y*H+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=l*d-c*f,T=o*d-c*u,y=o*f-l*u,E=a*d-c*h,b=a*f-l*h,x=a*u-o*h;return e*(v*_-p*T+g*y)-i*(m*_-p*E+g*b)+s*(m*T-v*E+g*x)-r*(m*y-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*o-i*a,T=e*l-s*a,y=e*c-r*a,E=i*l-s*o,b=i*c-r*o,x=s*c-r*l,M=h*v-u*m,R=h*p-f*m,A=h*g-d*m,I=u*p-f*v,U=u*g-d*v,L=f*g-d*p,O=_*L-T*U+y*I+E*A-b*R+x*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return t[0]=(o*L-l*U+c*I)*G,t[1]=(s*U-i*L-r*I)*G,t[2]=(v*x-p*b+g*E)*G,t[3]=(f*b-u*x-d*E)*G,t[4]=(l*A-a*L-c*R)*G,t[5]=(e*L-s*A+r*R)*G,t[6]=(p*y-m*x-g*T)*G,t[7]=(h*x-f*y+d*T)*G,t[8]=(a*U-o*A+c*M)*G,t[9]=(i*A-e*U-r*M)*G,t[10]=(m*b-v*y+g*_)*G,t[11]=(u*y-h*b-d*_)*G,t[12]=(o*R-a*I-l*M)*G,t[13]=(e*I-i*R+s*M)*G,t[14]=(v*T-m*E-p*_)*G,t[15]=(h*E-u*T+f*_)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,p=a*u,g=o*u,_=l*c,T=l*h,y=l*u,E=i.x,b=i.y,x=i.z;return s[0]=(1-(v+g))*E,s[1]=(d+y)*E,s[2]=(m-T)*E,s[3]=0,s[4]=(d-y)*b,s[5]=(1-(f+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+T)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Ai)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===nr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ai,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Ai)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===nr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ro.prototype.isMatrix4=!0;var ne=ro,hs=new D,Ni=new ne,rd=new D(0,0,0),ad=new D(1,1,1),Mn=new D,$r=new D,fi=new D,Eh=new ne,Ah=new Ve,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ah.setFromEuler(this),this.setFromQuaternion(Ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},od=0,Rh=new D,us=new Ve,on=new ne,Yr=new D,$s=new D,ld=new D,cd=new Ve,Ch=new D(1,0,0),Ph=new D(0,1,0),Ih=new D(0,0,1),Lh={type:"added"},hd={type:"removed"},fs={type:"childadded",child:null},Cl={type:"childremoved",child:null},Pl=!0,Il=!0,Ki=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new Ji,i=new Ve,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new kt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=Pl,this.matrixWorldAutoUpdate=Il,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Ch,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return Rh.copy(t).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ch,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yr.copy(t):Yr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt($s,Yr,this.up):on.lookAt(Yr,$s,this.up),this.quaternion.setFromRotationMatrix(on),s&&(on.extractRotation(s.matrixWorld),us.setFromRotationMatrix(on),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),fs.child=t,this.dispatchEvent(fs),fs.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Il=t}};Ki.DEFAULT_UP=new D(0,1,0);var Ne=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},ud={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ud)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Wn={h:0,s:0,l:0};function Ll(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=jf(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ll(a,r,t+1/3),this.g=Ll(a,r,t),this.b=Ll(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=pi){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pi){let i=Nu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return Kt.workingToColorSpace(je.copy(this),t),Math.round($t(je.r*255,0,255))*65536+Math.round($t(je.g*255,0,255))*256+Math.round($t(je.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=pi){Kt.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==pi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Wn),Ui.s===0&&(Ui.h=Wn.h),Wn.s===0&&(Wn.h=Ui.h);let i=wl(Ui.h,Wn.h,e),s=wl(Ui.s,Wn.s,e),r=wl(Ui.l,Wn.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Wt;Wt.NAMES=Nu;var or=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new D,ln=new D,Dl=new D,cn=new D,ds=new D,ps=new D,Dh=new D,Nl=new D,Ul=new D,Fl=new D,Ol=new oe,kl=new oe,Bl=new oe,lr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),ln.subVectors(i,e),Dl.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(ln),l=Fi.dot(Dl),c=ln.dot(ln),h=ln.dot(Dl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cn.x),l.addScaledVector(a,cn.y),l.addScaledVector(o,cn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ol.setScalar(0),kl.setScalar(0),Bl.setScalar(0),Ol.fromBufferAttribute(t,e),kl.fromBufferAttribute(t,i),Bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(kl,r.y),a.addScaledVector(Bl,r.z),a}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),ln.subVectors(t,e),Fi.cross(ln).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Fi.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,i),ps.subVectors(r,i),Nl.subVectors(t,i);let l=ds.dot(Nl),c=ps.dot(Nl);if(l<=0&&c<=0)return e.copy(i);Ul.subVectors(t,s);let h=ds.dot(Ul),u=ps.dot(Ul);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ds,a);Fl.subVectors(t,r);let d=ds.dot(Fl),m=ps.dot(Fl);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(ps,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Dh.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Dh,o);let g=1/(p+v+f);return a=v*g,o=f*g,e.copy(i).addScaledVector(ds,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ys),Jr.subVectors(this.max,Ys),ms.subVectors(t.a,Ys),gs.subVectors(t.b,Ys),xs.subVectors(t.c,Ys),!zl(fd,ms,gs,xs,Jr)))return!1;bn.subVectors(gs,ms),Sn.subVectors(xs,gs),Xn.subVectors(ms,xs);let e=[0,-bn.z,bn.y,0,-Sn.z,Sn.y,0,-Xn.z,Xn.y,bn.z,0,-bn.x,Sn.z,0,-Sn.x,Xn.z,0,-Xn.x,-bn.y,bn.x,0,-Sn.y,Sn.x,0,-Xn.y,Xn.x,0];return zl(e,ms,gs,xs,Jr)?(Kr.crossVectors(bn,Sn),e=[Kr.x,Kr.y,Kr.z],zl(e,ms,gs,xs,Jr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hn=[new D,new D,new D,new D,new D,new D,new D,new D],Oi=new D,Zr=new Qi,ms=new D,gs=new D,xs=new D,bn=new D,Sn=new D,Xn=new D,Ys=new D,Jr=new D,Kr=new D,qn=new D,fd=[1,0,0,0,1,0,0,0,1];function zl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){qn.fromArray(n,r);let o=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=i.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new D,Qr=new xt,dd=0,fe=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=yi,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):td(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ed(t,this.array)}};var cr=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var hr=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},pd=new Qi,Zs=new D,Hl=new D,Tn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);let e=Zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add(Hl)),this.expandByPoint(Zs.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},md=0,Ei=new ne,Gl=new Ki,vs=new D,di=new Qi,Js=new Qi,Wi=new D,jr=new D,ta=new D,ye=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,di.min),ta.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(di.min,Js.min),ta.addVectors(di.max,Js.max),di.expandByPoint(jr),di.expandByPoint(ta)):(di.expandByPoint(Js.min),di.expandByPoint(Js.max))}di.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wi.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Wi.add(vs)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,f=new D,d=new xt,m=new xt,v=new xt,p=new D,g=new D;function _(R,A,I){c[R]=c[A]=c[I]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,I),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),v.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(U),o[R].add(p),o[A].add(p),o[I].add(p),l[R].add(g),l[A].add(g),l[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,A=T.length;R<A;++R){let I=T[R],U=I.start,L=I.count;for(let O=U,G=Math.min(t.count,U+L);O<G;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new D,E=new D,b=new D,x=new D;function M(R){b.fromBufferAttribute(s,R),x.copy(b);let A=o[R];y.copy(A),y.sub(b.multiplyScalar(b.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,A);let U=E.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new fe(f,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vl=new D,gd=new D,xd=new kt,ki=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vl.subVectors(i,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xd.getNormalMatrix(t),s=this.coplanarPoint(Vl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vd=0,Jn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=Ln,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ki().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var un=new D,Wl=new D,ea=new D,ia=new D,Na=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wl.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(Wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=ia.dot(this.direction),l=-ia.dot(ea),c=ia.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wl).addScaledVector(ea,f),d}intersectSphere(t,e){if(t.radius<0)return null;un.subVectors(t.center,this.origin);let i=un.dot(this.direction),s=un.dot(un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=i.x-a.x,_=i.y-a.y,T=i.z-a.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,M,R,A,I,U,L,O,G,q,H,K;if(y>=E&&y>=b?(R=l,U=u,G=m,K=g,l>=0?(x=c,M=h,A=f,I=d,L=v,O=p,q=_,H=T):(x=h,M=c,A=d,I=f,L=p,O=v,q=T,H=_)):E>=b?(R=c,U=f,G=v,K=_,c>=0?(x=h,M=l,A=d,I=u,L=p,O=m,q=T,H=g):(x=l,M=h,A=u,I=d,L=m,O=p,q=g,H=T)):(R=h,U=d,G=p,K=T,h>=0?(x=l,M=c,A=u,I=f,L=m,O=v,q=g,H=_):(x=c,M=l,A=f,I=u,L=v,O=m,q=_,H=g)),R===0)return null;let W=x/R,Q=M/R,ht=1/R,yt=A-W*U,Zt=I-Q*U,Z=L-W*G,rt=O-Q*G,Mt=q-W*K,Rt=H-Q*K,dt=Mt*rt-Rt*Z,Bt=yt*Rt-Zt*Mt,Ut=Z*Zt-rt*yt;if(s){if(dt<0||Bt<0||Ut<0)return null}else if((dt<0||Bt<0||Ut<0)&&(dt>0||Bt>0||Ut>0))return null;let Et=dt+Bt+Ut;if(Et===0)return null;let jt=ht*(dt*U+Bt*G+Ut*K);return(Et>0?jt<0:jt>0)?null:this.at(jt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nh=new ne,$n=new Na,na=new Tn,Uh=new D,sa=new D,ra=new D,aa=new D,Fh=new D,Oh=new D,kh=new D,oa=new xt,la=new xt,ca=new xt,Xl=new oe,ha=new oe,Bh=new D,ua=new D,Qt=class extends Ki{constructor(t=new ye,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Xl.fromBufferAttribute(a[c],e),o?ha.addScaledVector(Xl,u):ha.addScaledVector(Xl.sub(i),u))}i.add(ha)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(na.containsPoint($n.origin)===!1&&($n.intersectSphere(na,Uh)===null||$n.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Nh.copy(r).invert(),$n.copy(t.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=T;y<E;y+=3){let b=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);s=fa(this,g,t,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=o.getX(p),T=o.getX(p+1),y=o.getX(p+2);s=fa(this,a,t,i,c,h,u,_,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,E=T;y<E;y+=3){let b=y,x=y+1,M=y+2;s=fa(this,g,t,i,c,h,u,b,x,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,T=p+1,y=p+2;s=fa(this,a,t,i,c,h,u,_,T,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _d(n,t,e,i,s,r,a,o){let l;if(t.side===ke?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;ua.copy(o),ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:n}}function fa(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,sa),n.getVertexAttribute("position",l,ra),n.getVertexAttribute("position",c,aa);let h=_d(n,t,e,i,sa,ra,aa,Bh);if(h){let u=new D;lr.getBarycoord(Bh,sa,ra,aa,u),s&&(n.getVertexAttribute("uv",o,oa),n.getVertexAttribute("uv",l,la),n.getVertexAttribute("uv",c,ca),h.uv=new xt().addScaledVector(oa,u.x).addScaledVector(la,u.y).addScaledVector(ca,u.z)),r&&(n.getVertexAttribute("uv1",o,oa),n.getVertexAttribute("uv1",l,la),n.getVertexAttribute("uv1",c,ca),h.uv1=new xt().addScaledVector(oa,u.x).addScaledVector(la,u.y).addScaledVector(ca,u.z)),a&&(n.getVertexAttribute("normal",o,Fh),n.getVertexAttribute("normal",l,Oh),n.getVertexAttribute("normal",c,kh),h.normal=new D().addScaledVector(Fh,u.x).addScaledVector(Oh,u.y).addScaledVector(kh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};lr.getNormal(sa,ra,aa,f.normal),h.face=f,h.barycoord=u}return h}var Kn=class extends ai{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Te,h=Te,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class extends fe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new ne,zh=new ne,da=[],Hh=new Qi,yd=new ne,Ks=new Qt,Qs=new Tn,gi=class extends Qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new En(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Hh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Qs.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(i),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),zh.multiplyMatrices(i,_s),Ks.matrixWorld=zh,Ks.raycast(t,da);for(let a=0,o=da.length;a<o;a++){let l=da[a];l.instanceId=r,l.object=this,e.push(l)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new En(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kn(new Float32Array(s*this.count),s,this.count,ho,yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yn=new Tn,Md=new xt(.5,.5),pa=new D,Qn=class{constructor(t=new ki,e=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],T=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-m,E-_).normalize(),s[1].setComponents(c+a,d+h,g+m,E+_).normalize(),s[2].setComponents(c+o,d+u,g+v,E+T).normalize(),s[3].setComponents(c-o,d-u,g-v,E-T).normalize(),i)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(c-l,d-f,g-p,E-y).normalize();else if(s[4].setComponents(c-l,d-f,g-p,E-y).normalize(),e===Ai)s[5].setComponents(c+l,d+f,g+p,E+y).normalize();else if(e===nr)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){Yn.center.set(0,0,0);let e=Md.distanceTo(t.center);return Yn.radius=.7071067811865476+e,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ne,Ua=class n{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qn),i[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ur=class extends ai{constructor(t=[],e=mn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},jn=class extends ai{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pn=class extends ai{constructor(t,e,i=Bi,s,r,a,o=Te,l=Te,c,h=Yi,u=1){if(h!==Yi&&h!==en)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fr=class extends pn{constructor(t,e=Bi,i=mn,s,r,a=Te,o=Te,l,c=Yi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(v,p,g,_,T,y,E,b,x,M,R){let A=y/x,I=E/M,U=y/2,L=E/2,O=b/2,G=x+1,q=M+1,H=0,K=0,W=new D;for(let Q=0;Q<q;Q++){let ht=Q*I-L;for(let yt=0;yt<G;yt++){let Zt=yt*A-U;W[v]=Zt*_,W[p]=ht*T,W[g]=O,c.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[g]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(yt/x),u.push(1-Q/M),H+=1}}for(let Q=0;Q<M;Q++)for(let ht=0;ht<x;ht++){let yt=f+ht+G*Q,Zt=f+ht+G*(Q+1),Z=f+(ht+1)+G*(Q+1),rt=f+(ht+1)+G*Q;l.push(yt,Zt,rt),l.push(Zt,Z,rt),K+=6}o.addGroup(d,K,R),d+=K,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class n extends ye{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=i*2+r,v=s+1,p=new D,g=new D;for(let _=0;_<=m;_++){let T=0,y=0,E=0,b=0;if(_<=i){let R=_/i,A=R*Math.PI/2;y=-h-t*Math.cos(A),E=t*Math.sin(A),b=-t*Math.cos(A),T=R*u}else if(_<=i+r){let R=(_-i)/r;y=-h+R*e,E=t,b=0,T=u+R*f}else{let R=(_-i-r)/i,A=R*Math.PI/2;y=h+t*Math.sin(A),E=t*Math.cos(A),b=t*Math.sin(A),T=u+f+R*u}let x=Math.max(0,Math.min(1,T/d)),M=0;_===0?M=-.5/s:_===m&&(M=.5/s);for(let R=0;R<=s;R++){let A=R/s,I=A*Math.PI*2,U=Math.sin(I),L=Math.cos(I);g.x=-E*L,g.y=y,g.z=E*U,o.push(g.x,g.y,g.z),p.set(-E*L,b,E*U),p.normalize(),l.push(p.x,p.y,p.z),c.push(A+M,x)}if(_>0){let R=(_-1)*v;for(let A=0;A<s;A++){let I=R+A,U=R+A+1,L=_*v+A,O=_*v+A+1;a.push(I,U,L),a.push(U,O,L)}}}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},An=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},We=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],p=i/2,g=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function _(){let y=new D,E=new D,b=0,x=(e-t)/i;for(let M=0;M<=r;M++){let R=[],A=M/r,I=A*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,O=L*l+o,G=Math.sin(O),q=Math.cos(O);E.x=I*G,E.y=-A*i+p,E.z=I*q,u.push(E.x,E.y,E.z),y.set(G,x,q).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-A),R.push(m++)}v.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let A=v[R][M],I=v[R+1][M],U=v[R+1][M+1],L=v[R][M+1];(t>0||R!==0)&&(h.push(A,I,L),b+=3),(e>0||R!==r-1)&&(h.push(I,U,L),b+=3)}c.addGroup(g,b,0),g+=b}function T(y){let E=m,b=new xt,x=new D,M=0,R=y===!0?t:e,A=y===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),m++;let I=m;for(let U=0;U<=s;U++){let O=U/s*l+o,G=Math.cos(O),q=Math.sin(O);x.x=R*q,x.y=p*A,x.z=R*G,u.push(x.x,x.y,x.z),f.push(0,A,0),b.x=G*.5+.5,b.y=q*.5*A+.5,d.push(b.x,b.y),m++}for(let U=0;U<s;U++){let L=E+U,O=I+U;y===!0?h.push(O,O+1,L):h.push(O+1,O,L),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class n extends We{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fa=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new D,y=new D,E=new D;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],y),d(e[b+2],E),l(T,y,E,_)}function l(_,T,y,E){let b=E+1,x=[];for(let M=0;M<=b;M++){x[M]=[];let R=_.clone().lerp(y,M/b),A=T.clone().lerp(y,M/b),I=b-M;for(let U=0;U<=I;U++)U===0&&M===b?x[M][U]=R:x[M][U]=R.clone().lerp(A,U/I)}for(let M=0;M<b;M++)for(let R=0;R<2*(b-M)-1;R++){let A=Math.floor(R/2);R%2===0?(f(x[M][A+1]),f(x[M+1][A]),f(x[M][A])):(f(x[M][A+1]),f(x[M+1][A+1]),f(x[M+1][A]))}}function c(_){let T=new D;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(_),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let _=new D;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let y=p(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(y,1-E)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],y=a[_+2],E=a[_+4],b=Math.max(T,y,E),x=Math.min(T,y,E);b>.9&&x<.1&&(T<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let y=_*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function m(){let _=new D,T=new D,y=new D,E=new D,b=new xt,x=new xt,M=new xt;for(let R=0,A=0;R<r.length;R+=9,A+=6){_.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),b.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),E.copy(_).add(T).add(y).divideScalar(3);let I=p(E);v(b,A+0,_,I),v(x,A+2,T,I),v(M,A+4,y,I)}}function v(_,T,y,E){E<0&&_.x===1&&(a[T]=_.x-1),y.x===0&&y.z===0&&(a[T]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new ne;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($t(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos($t(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends Ci{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oa=class extends mr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lc(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Vh=new D,Wh=new D,ql=new Lc,$l=new Lc,Yl=new Lc,Rn=class extends Ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Wh.subVectors(s[0],s[1]).add(s[0]),c=Wh);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),ql.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),$l.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),Yl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(ql.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$l.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Yl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(ql.calc(l),$l.calc(l),Yl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xh(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function bd(n,t){let e=1-n;return e*e*t}function Sd(n,t){return 2*(1-n)*n*t}function wd(n,t){return n*n*t}function js(n,t,e,i){return bd(n,t)+Sd(n,e)+wd(n,i)}function Td(n,t){let e=1-n;return e*e*e*t}function Ed(n,t){let e=1-n;return 3*e*e*n*t}function Ad(n,t){return 3*(1-n)*n*n*t}function Rd(n,t){return n*n*n*t}function tr(n,t,e,i,s){return Td(n,t)+Ed(n,e)+Ad(n,i)+Rd(n,s)}var ka=class extends Ci{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Ci{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(tr(t,s.x,r.x,a.x,o.x),tr(t,s.y,r.y,a.y,o.y),tr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},za=class extends Ci{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Ci{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gr=class extends Ci{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(js(t,s.x,r.x,a.x),js(t,s.y,r.y,a.y),js(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Xh(o,l.x,c.x,h.x,u.x),Xh(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Cd=Object.freeze({__proto__:null,ArcCurve:Oa,CatmullRomCurve3:Rn,CubicBezierCurve:ka,CubicBezierCurve3:Ba,EllipseCurve:mr,LineCurve:za,LineCurve3:Ha,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:gr,SplineCurve:Va});var Cs=class n extends Fa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ps=class n extends ye{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$t(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new xt,d=new D,m=new D,v=new D,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let T=i+_*h*s,y=Math.sin(T),E=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*E,a.push(u.x,u.y,u.z),f.x=_/e,f.y=b/(t.length-1),o.push(f.x,f.y);let x=l[3*b+0]*y,M=l[3*b+1],R=l[3*b+0]*E;c.push(x,M,R)}}for(let _=0;_<e;_++)for(let T=0;T<t.length-1;T++){let y=T+_*t.length,E=y,b=y+t.length,x=y+t.length+1,M=y+1;r.push(E,b,M),r.push(x,M,b)}this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("uv",new Ot(o,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Pi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let T=0;T<c;T++){let y=T*u-r;m.push(y,-_,0),v.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let T=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;d.push(T,y,b),d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xr=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,m=new xt;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){let g=r+p/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<s;v++){let p=v*(i+1);for(let g=0;g<i;g++){let _=g+p,T=_,y=_+i+1,E=_+i+2,b=_+1;o.push(T,y,b),o.push(y,E,b)}}this.setIndex(o),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var we=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let _=[],T=g/i,y=a+T*o,E=t*Math.cos(y),b=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let R=M/e,A=s+R*r;u.x=-b*Math.cos(A),u.y=E,u.z=b*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(R+x,1-T),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let T=h[g][_+1],y=h[g][_],E=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&d.push(T,y,b),(g!==i-1||l<Math.PI)&&d.push(y,E,b)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,m=new D;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,T=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,_,y),l.push(_,T,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vr=class n extends ye{constructor(t=new gr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new xt,h=new D,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function v(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),_(),g()}function p(T){h=t.getPointAt(T/e,h);let y=a.normals[T],E=a.binormals[T];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*y.x+M*E.x,l.y=R*y.y+M*E.y,l.z=R*y.z+M*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){let E=(s+1)*(T-1)+(y-1),b=(s+1)*T+(y-1),x=(s+1)*T+y,M=(s+1)*(T-1)+y;m.push(E,b,M),m.push(b,x,M)}}function _(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Cd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ss(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qh(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ti(n){let t={};for(let e=0;e<n.length;e++){let i=ss(n[e]);for(let s in i)t[s]=i[s]}return t}function qh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Pd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Dc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Uu={clone:ss,merge:ti},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xa=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Cn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,o=2*e-i;break;case Ql:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=t,l=2*i-e;break;case Ql:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,T=(-1-d)*p+(1.5+d)*v+.5*m,y=d*p-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+T*a[l+E]+y*a[u+E];return r}},Ya=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Za=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Cn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=d*f+m*2,_=u[g],T=u[g+1],y=t*f+m*2,E=h[y],b=h[y+1],x=Nd(i,e,_,E,s);r[m]=Fu(x,v,T,b,p)}return r}};function Fu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Nd(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Fu(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Dd(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ma(t.settings)&&(i.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case _a:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return _a;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ma(this.settings)&&($h(this.settings.inTangents,t),$h(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ma(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_a,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $h(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=Ca;var Pn=class extends vi{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=er;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};Ka.prototype.ValueTypeName="color";var Qa=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="number";var ja=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ve.slerpFlat(r,0,a,c-o,a,c,l);return r}},_r=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var In=class extends vi{constructor(t,e,i){super(t,e,i)}};In.prototype.ValueTypeName="string";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=er;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends vi{constructor(t,e,i,s){super(t,e,i,s)}};to.prototype.ValueTypeName="vector";var eo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ou=new eo,io=class{constructor(t){this.manager=t!==void 0?t:Ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=new D,xa=new Ve,Xi=new D,yr=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,xa,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ga,xa,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wn=new D,Zh=new xt,Jh=new xt,ri=class extends yr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wn.x,wn.y).multiplyScalar(-t/wn.z),wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wn.x,wn.y).multiplyScalar(-t/wn.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var no=class extends yr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ls=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ms=-90,bs=1,Ds=class extends Ki{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new ri(Ms,bs,t,e);r.layers=this.layers,this.add(r);let a=new ri(Ms,bs,t,e);a.layers=this.layers,this.add(a);let o=new ri(Ms,bs,t,e);o.layers=this.layers,this.add(o);let l=new ri(Ms,bs,t,e);l.layers=this.layers,this.add(l);let c=new ri(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},so=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",Ud=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",Fd="[^"+Nc.replace("\\.","")+"]",Od=/((?:WC+[\/:])*)/.source.replace("WC",Uc),kd=/(WCOD+)?/.source.replace("WCOD",Fd),Bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),Hd=new RegExp("^"+Od+kd+Bd+zd+"$"),Gd=["material","materials","bones","map"],va=["__proto__","constructor","prototype"],jl=class{constructor(t,e,i){let s=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(t){let e=Hd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(va.includes(i)||va.includes(e.objectIndex)||va.includes(s)||va.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=jl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var Hc=class Hc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Hc.prototype.isMatrix2=!0;var tc=Hc;var fn=Vd();function Vd(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Wd(n){Math.abs(n)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),n=$t(n,-65504,65504),fn.floatView[0]=n;let t=fn.uint32View[0],e=t>>23&511;return fn.baseTable[e]+((t&8388607)>>fn.shiftTable[e])}function Xd(n){let t=n>>10;return fn.uint32View[0]=fn.mantissaTable[fn.offsetTable[t]+(n&1023)]+fn.exponentTable[t],fn.floatView[0]}var Mr=class{static toHalfFloat(t){return Wd(t)}static fromHalfFloat(t){return Xd(t)}};function Fc(n,t,e,i){let s=qd(i);switch(e){case yc:return n*t;case ho:return n*t/s.components*s.byteLength;case uo:return n*t/s.components*s.byteLength;case Un:return n*t*2/s.components*s.byteLength;case fo:return n*t*2/s.components*s.byteLength;case Mc:return n*t*3/s.components*s.byteLength;case bi:return n*t*4/s.components*s.byteLength;case po:return n*t*4/s.components*s.byteLength;case Tr:case Er:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(n,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(n,8)*Math.max(t,8)/2;case _o:case yo:case bo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Cr:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bo:case zo:case Ho:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Pr:case Wo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(n){switch(n){case _i:case gc:return{byteLength:1,components:1};case Us:case xc:case Mi:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Bi:case oo:case yi:return{byteLength:4,components:1};case vc:case _c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Yd(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],p=f[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let p=f[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,np=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zp=`#ifdef USE_ANISOTROPY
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
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ym=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,n0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,d0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,M0=`#define TOON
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
}`,b0=`uniform float size;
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
}`,S0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:Kd,alphamap_pars_fragment:Qd,alphatest_fragment:jd,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:ip,batching_pars_vertex:np,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:vp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:Mp,emissivemap_fragment:bp,emissivemap_pars_fragment:Sp,colorspace_fragment:wp,colorspace_pars_fragment:Tp,envmap_fragment:Ep,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:zp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:kp,lights_pars_begin:Bp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Vp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:$p,lights_fragment_maps:Yp,lights_fragment_end:Zp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:tm,map_fragment:em,map_pars_fragment:im,map_particle_fragment:nm,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:fm,normal_fragment_maps:dm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:bm,packing:Sm,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:km,specularmap_pars_fragment:Bm,tonemapping_fragment:zm,tonemapping_pars_fragment:Hm,transmission_fragment:Gm,transmission_pars_fragment:Vm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:$m,background_vert:Ym,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:Km,cube_vert:Qm,cube_frag:jm,depth_vert:t0,depth_frag:e0,distance_vert:i0,distance_frag:n0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:d0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:x0,meshphysical_vert:v0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:b0,points_frag:S0,shadow_vert:w0,shadow_frag:T0,sprite_vert:E0,sprite_frag:A0},Nr=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:ss(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:ts});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===is&&(e.minFilter=Oe),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Yo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Qt(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===mn||t.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(n,t,e){return new Nr(n,{minFilter:is,generateMipmaps:t,type:Mi,colorSpace:Zn,depthBuffer:e})}function Os(n,t,e){return new Me({name:n,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:ke,blending:ts,depthTest:!1,depthWrite:!1})}function ku(n){return Os(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(n){return Os(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R0=256,zu=256,C0=512,Wc=class{constructor(t){this._cubeMapGenerator=new Yo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Xo(6/r),16),R0),o=Math.min(2*a,zu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Zo(a,!1,!1),i.texture.minFilter=Oe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mn||t.mapping===Nn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xo(s),zu),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P0(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var gt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},sn={basic:{uniforms:ti([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ti([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ti([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ti([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ti([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ti([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ti([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ti([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ti([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ti([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ti([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ti([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ti([gt.lights,gt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};sn.physical={uniforms:ti([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var qo={r:0,b:0,g:0},I0=new ne,of=new kt;of.set(-1,0,0,0,1,0,0,0,1);function L0(n,t,e,i,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===mn||x===Nn||x===Sr||x===wr)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(E):b=t.get(b)}return b}function p(E){let b=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let M=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;m===null&&(m=new Wc(n)),x.renderTarget=m.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(E){let b=!1,x=v(E);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Qt(new Ri(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:ss(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==le,(h!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qt(new Pi(2,2),new Me({name:"BackgroundMaterial",uniforms:ss(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,b){E.getRGB(qo,Dc(n)),e.buffers.color.setClear(qo.r,qo.g,qo.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:g,addToRenderList:_,dispose:y}}function D0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(I,U,L,O,G){let q=!1,H=u(I,O,L,U);r!==H&&(r=H,c(r.object)),q=d(I,O,L,G),q&&m(I,O,L,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(I,U,L,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function u(I,U,L,O){let G=O.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let H=I.isInstancedMesh===!0?I.id:0,K=q[H];K===void 0&&(K={},q[H]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let Q=W[G];return Q===void 0&&(Q=f(l()),W[G]=Q),Q}function f(I){let U=[],L=[],O=[];for(let G=0;G<e;G++)U[G]=0,L[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:O,object:I,attributes:{},index:null}}function d(I,U,L,O){let G=r.attributes,q=U.attributes,H=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let ht=G[W],yt=q[W];if(yt===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(yt=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(yt=I.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(I,U,L,O){let G={},q=U.attributes,H=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let ht=q[W];ht===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),G[W]=yt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function v(){let I=r.newAttributes;for(let U=0,L=I.length;U<L;U++)I[U]=0}function p(I){g(I,0)}function g(I,U){let L=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;L[I]=1,O[I]===0&&(n.enableVertexAttribArray(I),O[I]=1),G[I]!==U&&(n.vertexAttribDivisor(I,U),G[I]=U)}function _(){let I=r.newAttributes,U=r.enabledAttributes;for(let L=0,O=U.length;L<O;L++)U[L]!==I[L]&&(n.disableVertexAttribArray(L),U[L]=0)}function T(I,U,L,O,G,q,H){H===!0?n.vertexAttribIPointer(I,U,L,G,q):n.vertexAttribPointer(I,U,L,O,G,q)}function y(I,U,L,O){v();let G=O.attributes,q=L.getAttributes(),H=U.defaultAttributeValues;for(let K in q){let W=q[K];if(W.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ht=Q.normalized,yt=Q.itemSize,Zt=t.get(Q);if(Zt===void 0)continue;let Z=Zt.buffer,rt=Zt.type,Mt=Zt.bytesPerElement,Rt=rt===n.INT||rt===n.UNSIGNED_INT||Q.gpuType===oo;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Bt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Ut=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)g(W.location+Et,dt.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Et=0;Et<W.locationSize;Et++)p(W.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Et=0;Et<W.locationSize;Et++)T(W.location+Et,yt/W.locationSize,rt,ht,Bt*Mt,(Ut+yt/W.locationSize*Et)*Mt,Rt)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)g(W.location+dt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let dt=0;dt<W.locationSize;dt++)T(W.location+dt,yt/W.locationSize,rt,ht,yt*Mt,yt/W.locationSize*dt*Mt,Rt)}}else if(H!==void 0){let ht=H[K];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(W.location,ht);break;case 3:n.vertexAttrib3fv(W.location,ht);break;case 4:n.vertexAttrib4fv(W.location,ht);break;default:n.vertexAttrib1fv(W.location,ht)}}}}_()}function E(){R();for(let I in i){let U=i[I];for(let L in U){let O=U[L];for(let G in O){let q=O[G];for(let H in q)h(q[H].object),delete q[H];delete O[G]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let L in U){let O=U[L];for(let G in O){let q=O[G];for(let H in q)h(q[H].object),delete q[H];delete O[G]}}delete i[I.id]}function x(I){for(let U in i){let L=i[U];for(let O in L){let G=L[O];if(G[I.id]===void 0)continue;let q=G[I.id];for(let H in q)h(q[H].object),delete q[H];delete G[I.id]}}}function M(I){for(let U in i){let L=i[U],O=I.isInstancedMesh===!0?I.id:0,G=L[O];if(G!==void 0){for(let q in G){let H=G[q];for(let K in H)h(H[K].object),delete H[K];delete G[q]}delete L[O],Object.keys(L).length===0&&delete i[U]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function N0(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==bi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_i&&x!==yi&&!M&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:b}}function F0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ki,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,T=_*4,y=g.clippingState||null;l.value=y,y=h(m,f,T,d);for(let E=0;E!==T;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,y=d;T!==v;++T,y+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Hu=256,O0=3,k0=20,lf=256,cf=16,B0=3,z0=new D,H0=new Wt,Jo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=z0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(H0));let p=new Ds(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,Xo(t))}_fromTexture(t,e){t.mapping===mn||t.mapping===Nn?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Zo(t,!1,!1),i=Math.log2(t)-O0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=V0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-B0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function G0(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function V0(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function W0(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k0}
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
	`)}function X0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sr||d===wr)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Nr(m.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Sr||d===wr,v=d===mn||d===Nn;if(m||v){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Jo(n)),p=m?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Jo(n)),p=m?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Sr?f.mapping=mn:d===wr&&(f.mapping=Nn),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$i("WebGLRenderer: "+i+" extension not supported."),s}}}function $0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,T=p.count>=65535?hr:cr,y=new T(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,R=0;M<_;M+=3){let A=x[M+0],I=x[M+1],U=x[M+2];E[R++]=A,E[R++]=I,E[R++]=I,E[R++]=U,E[R++]=U,E[R++]=A}}else{g=p.version;for(let x=0,M=0;x<_;x+=3){let R=x+0,A=x+1,I=x+2;E[M++]=R,E[M++]=A,E[M++]=A,E[M++]=I,E[M++]=I,E[M++]=R}}y.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,y)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Y0(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Z0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function J0(n,t,e){let i=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let y=o.attributes.position.count*T,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*u),x=new rr(b,y,E,u);x.type=yi,x.needsUpdate=!0;let M=T*4;for(let A=0;A<u;A++){let I=p[A],U=g[A],L=_[A],O=y*E*4*A;for(let G=0;G<I.count;G++){let q=G*M;d===!0&&(s.fromBufferAttribute(I,G),b[O+q+0]=s.x,b[O+q+1]=s.y,b[O+q+2]=s.z,b[O+q+3]=0),m===!0&&(s.fromBufferAttribute(U,G),b[O+q+4]=s.x,b[O+q+5]=s.y,b[O+q+6]=s.z,b[O+q+7]=0),v===!0&&(s.fromBufferAttribute(L,G),b[O+q+8]=s.x,b[O+q+9]=s.y,b[O+q+10]=s.z,b[O+q+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new xt(y,E)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function K0(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[cc]:"CINEON_TONE_MAPPING",[hc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[dc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function j0(n,t,e,i,s,r){let a=new mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qt(h,u),d=new no(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,T=[],y=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<T.length;M++){let R=T[M];R.setSize&&R.setSize(b,x)}},this.setEffects=function(b){T=b,y=T.length>0&&T[0].isRenderPass===!0;let x=a.width,M=a.height;T.length>0&&o===null&&(o=new mi(x,M,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new mi(x,M,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new pn(x,M),r===!0&&(c.format=en,c.type=ns)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let I=T[A];I.setSize&&I.setSize(x,M),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===tn&&T.length===0)return!1;if(_=x,x!==null){let M=x.width,R=x.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return y===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=tn,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),M=(x-E)/1e3;E=x;let R=a,A=o;for(let I=0;I<T.length;I++){let U=T[I];U.enabled!==!1&&(U.render(b,A,R,M),U.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},Kt.getTransfer(m)===le&&(u.defines.SRGB_TRANSFER="");let I=Q0[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var hf=new ai,uf=new pn(1,1),ff=new fr(1),df=new rr,pf=new Da,mf=new ur,Gu=[],Vu=[],Wu=new Float32Array(16),Xu=new Float32Array(9),qu=new Float32Array(4);function ks(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Be(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function sg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;qu.set(i),n.uniformMatrix2fv(this.addr,!1,qu),ze(e,i)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Xu.set(i),n.uniformMatrix3fv(this.addr,!1,Xu),ze(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;Wu.set(i),n.uniformMatrix4fv(this.addr,!1,Wu),ze(e,i)}}function og(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function jo(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=jo(uf):r=hf,e.setTexture2D(t||r,s)}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pf,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=jo(ff):r=mf,e.setTextureCube(t||r,s)}function vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||df,s)}function _g(n){switch(n){case 5126:return tg;case 35664:return eg;case 35665:return ig;case 35666:return ng;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return vg}}function yg(n,t){n.uniform1fv(this.addr,t)}function Mg(n,t){let e=ks(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=ks(t,this.size,3);n.uniform3fv(this.addr,e)}function Sg(n,t){let e=ks(t,this.size,4);n.uniform4fv(this.addr,e)}function wg(n,t){let e=ks(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tg(n,t){let e=ks(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Eg(n,t){let e=ks(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Ag(n,t){n.uniform1iv(this.addr,t)}function Rg(n,t){n.uniform2iv(this.addr,t)}function Cg(n,t){n.uniform3iv(this.addr,t)}function Pg(n,t){n.uniform4iv(this.addr,t)}function Ig(n,t){n.uniform1uiv(this.addr,t)}function Lg(n,t){n.uniform2uiv(this.addr,t)}function Dg(n,t){n.uniform3uiv(this.addr,t)}function Ng(n,t){n.uniform4uiv(this.addr,t)}function Ug(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=jo(uf):a=hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fg(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pf,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=jo(ff):a=mf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kg(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);Be(i,r)||(n.uniform1iv(this.addr,r),ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||df,r[a])}function Bg(n){switch(n){case 5126:return yg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return kg}}var Xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bg(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function $u(n,t){n.seq.push(t),n.map[t.id]=t}function zg(n,t,e){let i=n.name,s=i.length;for(Gc.lastIndex=0;;){let r=Gc.exec(i),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$u(e,c===void 0?new Xc(o,n,t):new qc(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new $c(o),$u(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);zg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Yu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Hg=37297,Gg=0;function Vg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zu=new kt;function Wg(n){Kt._getMatrix(Zu,Kt.workingColorSpace,n);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case ir:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ju(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Vg(n.getShaderSource(t),o)}else return r}function Xg(n,t){let e=Wg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qg={[oc]:"Linear",[lc]:"Reinhard",[cc]:"Cineon",[hc]:"ACESFilmic",[fc]:"AgX",[dc]:"Neutral",[uc]:"Custom"};function $g(n,t){let e=qg[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new D;function Yg(){Kt.getLuminanceCoefficients($o);let n=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Dr(n){return n!==""}function Ku(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(n){return n.replace(Qg,jg)}function jg(n,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yc(e)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ju(n){return n.replace(tx,ex)}function ex(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ix={[br]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function nx(n){return ix[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[Nn]:"ENVMAP_MODE_REFRACTION"};function rx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[ac]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function ox(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ax[n.combine]||"ENVMAP_BLENDING_NONE"}function lx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=nx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rx(e),u=ox(e),f=Zg(e),d=Jg(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Dr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(v=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==tn?"#define TONE_MAPPING":"",e.toneMapping!==tn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==tn?$g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Yc(a),a=Ku(a,e),a=Qu(a,e),o=Yc(o),o=Ku(o,e),o=Qu(o,e),a=ju(a),o=ju(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,T=g+p+o,y=Yu(s,s.VERTEX_SHADER,_),E=Yu(s,s.FRAGMENT_SHADER,T);s.attachShader(m,y),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",U=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(E)||"",O=I.trim(),G=U.trim(),q=L.trim(),H=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,E);else{let W=Ju(s,y,"vertex"),Q=Ju(s,E,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+W+`
`+Q)}else O!==""?Pt("WebGLProgram: Program Info Log:",O):(G===""||q==="")&&(K=!1);K&&(A.diagnostics={runnable:H,programLog:O,vertexShader:{log:G,prefix:v},fragmentShader:{log:q,prefix:p}})}s.deleteShader(y),s.deleteShader(E),x=new Fs(s,m),M=Kg(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Hg)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var cx=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jc(t),e.set(t,i)),i}},Jc=class{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}};function hx(n){return n===Un||n===Cr||n===Pr}function ux(n,t,e,i,s,r){let a=new ar,o=new Zc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,R,A,I,U){let L=A.fog,O=I.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,q),K=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=Q!==void 0?Q.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let Zt,Z,rt,Mt;if(K){let mt=sn[K];Zt=mt.vertexShader,Z=mt.fragmentShader}else{Zt=x.vertexShader,Z=x.fragmentShader;let mt=o.getVertexShaderStage(x),qt=o.getFragmentShaderStage(x);o.update(x,mt,qt),rt=mt.id,Mt=qt.id}let Rt=n.getRenderTarget(),dt=n.state.buffers.depth.getReversed(),Bt=I.isInstancedMesh===!0,Ut=I.isBatchedMesh===!0,Et=!!x.map,jt=!!x.matcap,se=!!H,Vt=se&&H.isPMREMTexture===!0,Ce=!!x.aoMap,re=!!x.lightMap,ni=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,Ie=!!x.displacementMap,me=!!x.emissiveMap,Ye=!!x.metalnessMap,Ze=!!x.roughnessMap,wi=x.anisotropy>0,F=x.clearcoat>0,Ti=x.diffuseRoughness>0,be=x.dispersion>0,Se=x.retroreflectivity>0,at=x.iridescence>0,Ue=x.sheen>0,Lt=x.transmission>0,zt=wi&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,k=F&&!!x.clearcoatRoughnessMap,j=Ti&&!!x.diffuseRoughnessMap,J=at&&!!x.iridescenceMap,nt=at&&!!x.iridescenceThicknessMap,ot=Ue&&!!x.sheenColorMap,$=Ue&&!!x.sheenRoughnessMap,Y=!!x.specularMap,st=!!x.specularColorMap,bt=!!x.specularIntensityMap,P=Lt&&!!x.transmissionMap,X=Lt&&!!x.thicknessMap,tt=!!x.gradientMap,it=!!x.alphaMap,ut=x.alphaTest>0,pt=!!x.alphaHash,Dt=!!x.extensions,et=tn;x.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(et=n.toneMapping);let Xt=Vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,At={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:Z,defines:x.defines,customVertexShaderID:rt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ut,batchingColor:Ut&&I._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&I.instanceColor!==null,instancingMorph:Bt&&I.morphTexture!==null,outputColorSpace:Rt===null?n.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Et,matcap:jt,envMap:se,envMapMode:se&&H.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?Xt.length-1:null,envMapSize:Vt?Xt[0].width:null,aoMap:Ce,lightMap:re,bumpMap:ni,normalMap:pe,displacementMap:Ie,emissiveMap:me,normalMapObjectSpace:pe&&x.normalMapType===bu,normalMapTangentSpace:pe&&x.normalMapType===bc,packedNormalMap:pe&&x.normalMapType===bc&&hx(x.normalMap.format),metalnessMap:Ye,roughnessMap:Ze,anisotropy:wi,anisotropyMap:zt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Ti,diffuseRoughnessMap:j,dispersion:be,retroreflection:Se,iridescence:at,iridescenceMap:J,iridescenceThicknessMap:nt,sheen:Ue,sheenColorMap:ot,sheenRoughnessMap:$,specularMap:Y,specularColorMap:st,specularIntensityMap:bt,transmission:Lt,transmissionMap:P,thicknessMap:X,gradientMap:tt,opaque:x.transparent===!1&&x.blending===Ln&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:pt,combine:x.combine,mapUv:Et&&d(x.map.channel),aoMapUv:Ce&&d(x.aoMap.channel),lightMapUv:re&&d(x.lightMap.channel),bumpMapUv:ni&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:Ie&&d(x.displacementMap.channel),emissiveMapUv:me&&d(x.emissiveMap.channel),metalnessMapUv:Ye&&d(x.metalnessMap.channel),roughnessMapUv:Ze&&d(x.roughnessMap.channel),anisotropyMapUv:zt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:st&&d(x.specularColorMap.channel),specularIntensityMapUv:bt&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:it&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pe||wi),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(Et||it),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:yt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Et&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xe,flipSided:x.side===ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Dt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],R;if(M){let A=sn[M];R=Uu.clone(A.uniforms)}else R=x.uniforms;return R}function T(x,M){let R=h.get(M);return R!==void 0?++R.usedTimes:(R=new lx(n,M,x,s),c.push(R),h.set(M,R)),R}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function fx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ef(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,p,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let T=o(f,d,m,v,p,g);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(f,d,m,v,p,g){let _=o(f,d,m,v,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||dx),i.length>1&&i.sort(d||ef),s.length>1&&s.sort(d||ef)}function u(){for(let f=t,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function px(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new nf,n.set(i,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function gx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var xx=0;function vx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n){let t=new mx,e=gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ne,a=new ne;function o(c){let h=0,u=0,f=0,d=0,m=0,v=0,p=0,g=0,_=0,T=0,y=0,E=0,b=0,x=0,M=0,R=0;c.sort(vx);for(let I=0,U=c.length;I<U;I++){let L=c[I],O=L.color,G=L.intensity,q=L.distance,H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Un?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=O.r*G,u+=O.g*G,f+=O.b*G;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=H;let ht=W.getViewportCount();for(let yt=0;yt<ht;yt++)i.sunShadowMatrix[v+yt]=W.getMatrix(yt),i.sunShadowCascade[v+yt]=W._cascadeData[yt];v+=ht,m++}i.sun[d]=K,d++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=K,p++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(O).multiplyScalar(G),K.distance=q,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[_]=K;let W=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[_]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=H,x++}_++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(O).multiplyScalar(G),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=K,T++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=L.shadow.matrix,b++}i.point[g]=K,g++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(G),K.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[y]=K,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==T||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==E||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=T,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=T,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=E,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=M,i.version=xx++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let y=c[_];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(y.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function sf(n){let t=new _x(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sf(n),t.set(s,[o])):r>=a.length?(o=new sf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],wx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],rf=new ne,Lr=new D,Vc=new D;function Tx(n,t,e){let i=new Qn,s=new xt,r=new xt,a=new oe,o=new Xa,l=new qa,c={},h=e.maxTextureSize,u={[ji]:ke,[ke]:ji,[xe]:xe},f=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Mx,fragmentShader:bx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===jh&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ts),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=b.length;O<G;O++){let q=b[O],H=q.shadow;if(H===void 0){Pt("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=W,H.map===null||L===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ns){if(q.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new mi(s.x,s.y,{format:Un,type:Mi,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new pn(s.x,s.y,yi),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Yi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te}else q.isPointLight?(H.map=new Nr(s.x),H.map.depthTexture=new fr(s.x,Bi)):(H.map=new mi(s.x,s.y),H.map.depthTexture=new pn(s.x,s.y,Bi)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Yi,this.type===br?(H.map.depthTexture.compareFunction=W?Ec:Tc,H.map.depthTexture.minFilter=Oe,H.map.depthTexture.magFilter=Oe):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,M);let ht=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let yt=0;yt<Q;yt++){let Zt=H.getCamera(yt);if(q.isPointLight){let Z=H.camera,rt=H.matrix,Mt=q.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),Lr.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Lr),Vc.copy(Z.position),Vc.add(Sx[yt]),Z.up.copy(wx[yt]),Z.lookAt(Vc),Z.updateMatrixWorld(),rt.makeTranslation(-Lr.x,-Lr.y,-Lr.z),rf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(rf,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(H.map),n.clear());let Z=H.getViewport(yt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=H.getFrustum(yt),y(x,M,Zt,q,ht,this.type)}H.isPointLightShadow!==!0&&this.type===Ns&&_(H,M),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(R,A,I)};function _(b,x){let M=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mi(s.x,s.y,{format:Un,type:Mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,M,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,M,d,v,null)}function T(b,x,M,R){let A=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,L=x.uuid,O=c[U];O===void 0&&(O={},c[U]=O);let G=O[L];G===void 0&&(G=A.clone(),O[L]=G,x.addEventListener("dispose",E)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ns?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=n.properties.get(A);U.light=M}return A}function y(b,x,M,R,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ns)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let O=t.update(b),G=b.material;if(Array.isArray(G)){let q=O.groups;for(let H=0,K=q.length;H<K;H++){let W=q[H],Q=G[W.materialIndex];if(Q&&Q.visible){let ht=T(b,Q,R,I);b.onBeforeShadow(n,b,x,M,O,ht,W),n.renderBufferDirect(M,null,O,ht,b,W),b.onAfterShadow(n,b,x,M,O,ht,W)}}}else if(G.visible){let q=T(b,G,R,I);b.onBeforeShadow(n,b,x,M,O,q,null),n.renderBufferDirect(M,null,O,q,b,null),b.onAfterShadow(n,b,x,M,O,q,null)}}let L=b.children;for(let O=0,G=L.length;O<G;O++)y(L[O],x,M,R,A,I)}function E(b){b.target.removeEventListener("dispose",E);for(let M in c){let R=c[M],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Ex(n,t){function e(){let P=!1,X=new oe,tt=null,it=new oe(0,0,0,0);return{setMask:function(ut){tt!==ut&&!P&&(n.colorMask(ut,ut,ut,ut),tt=ut)},setLocked:function(ut){P=ut},setClear:function(ut,pt,Dt,et,Xt){Xt===!0&&(ut*=et,pt*=et,Dt*=et),X.set(ut,pt,Dt,et),it.equals(X)===!1&&(n.clearColor(ut,pt,Dt,et),it.copy(X))},reset:function(){P=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let P=!1,X=!1,tt=null,it=null,ut=null;return{setReversed:function(pt){if(X!==pt){let Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),X=pt;let et=ut;ut=null,this.setClear(et)}},getReversed:function(){return X},setTest:function(pt){pt?dt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(pt){tt!==pt&&!P&&(n.depthMask(pt),tt=pt)},setFunc:function(pt){if(X&&(pt=Du[pt]),it!==pt){switch(pt){case Ma:n.depthFunc(n.NEVER);break;case ba:n.depthFunc(n.ALWAYS);break;case Sa:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case wa:n.depthFunc(n.EQUAL);break;case Ta:n.depthFunc(n.GEQUAL);break;case Ea:n.depthFunc(n.GREATER);break;case Aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=pt}},setLocked:function(pt){P=pt},setClear:function(pt){ut!==pt&&(ut=pt,X&&(pt=1-pt),n.clearDepth(pt))},reset:function(){P=!1,tt=null,it=null,ut=null,X=!1}}}function s(){let P=!1,X=null,tt=null,it=null,ut=null,pt=null,Dt=null,et=null,Xt=null;return{setTest:function(At){P||(At?dt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(At){X!==At&&!P&&(n.stencilMask(At),X=At)},setFunc:function(At,mt,qt){(tt!==At||it!==mt||ut!==qt)&&(n.stencilFunc(At,mt,qt),tt=At,it=mt,ut=qt)},setOp:function(At,mt,qt){(pt!==At||Dt!==mt||et!==qt)&&(n.stencilOp(At,mt,qt),pt=At,Dt=mt,et=qt)},setLocked:function(At){P=At},setClear:function(At){Xt!==At&&(n.clearStencil(At),Xt=At)},reset:function(){P=!1,X=null,tt=null,it=null,ut=null,pt=null,Dt=null,et=null,Xt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,T=null,y=null,E=null,b=null,x=null,M=new Wt(0,0,0),R=0,A=!1,I=null,U=null,L=null,O=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=K>=2);let Q=null,ht={},yt=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),Z=new oe().fromArray(yt),rt=new oe().fromArray(Zt);function Mt(P,X,tt,it){let ut=new Uint8Array(4),pt=n.createTexture();n.bindTexture(P,pt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<tt;Dt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(X+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return pt}let Rt={};Rt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(n.DEPTH_TEST),a.setFunc(ws),pe(!1),Ie(ec),dt(n.CULL_FACE),re(ts);function dt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Ut(P,X){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[P]===X?!1:(n.bindFramebuffer(P,X),f[P]=X,!0)}function Et(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function jt(P,X){let tt=m,it=!1;if(P){tt=d.get(X),tt===void 0&&(tt=[],d.set(X,tt));let ut=P.textures;if(tt.length!==ut.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Dt=ut.length;pt<Dt;pt++)tt[pt]=n.COLOR_ATTACHMENT0+pt;tt.length=ut.length,it=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,it=!0);it&&n.drawBuffers(tt)}function se(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let Vt={[es]:n.FUNC_ADD,[eu]:n.FUNC_SUBTRACT,[iu]:n.FUNC_REVERSE_SUBTRACT};Vt[nu]=n.MIN,Vt[su]=n.MAX;let Ce={[ru]:n.ZERO,[au]:n.ONE,[ou]:n.SRC_COLOR,[sc]:n.SRC_ALPHA,[du]:n.SRC_ALPHA_SATURATE,[uu]:n.DST_COLOR,[cu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[rc]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[xu]:n.ONE_MINUS_CONSTANT_ALPHA};function re(P,X,tt,it,ut,pt,Dt,et,Xt,At){if(P===ts){p===!0&&(Bt(n.BLEND),p=!1);return}if(p===!1&&(dt(n.BLEND),p=!0),P!==tu){if(P!==g||At!==A){if((_!==es||E!==es)&&(n.blendEquation(n.FUNC_ADD),_=es,E=es),At)switch(P){case Ln:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFunc(n.ONE,n.ONE);break;case ic:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Nt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ln:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ic:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",P);break}T=null,y=null,b=null,x=null,M.set(0,0,0),R=0,g=P,A=At}return}ut=ut||X,pt=pt||tt,Dt=Dt||it,(X!==_||ut!==E)&&(n.blendEquationSeparate(Vt[X],Vt[ut]),_=X,E=ut),(tt!==T||it!==y||pt!==b||Dt!==x)&&(n.blendFuncSeparate(Ce[tt],Ce[it],Ce[pt],Ce[Dt]),T=tt,y=it,b=pt,x=Dt),(et.equals(M)===!1||Xt!==R)&&(n.blendColor(et.r,et.g,et.b,Xt),M.copy(et),R=Xt),g=P,A=!1}function ni(P,X){P.side===xe?Bt(n.CULL_FACE):dt(n.CULL_FACE);let tt=P.side===ke;X&&(tt=!tt),pe(tt),P.blending===Ln&&P.transparent===!1?re(ts):re(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let it=P.stencilWrite;o.setTest(it),it&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Ye(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?dt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(P){I!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),I=P)}function Ie(P){P!==Kh?(dt(n.CULL_FACE),P!==U&&(P===ec?n.cullFace(n.BACK):P===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),U=P}function me(P){P!==L&&(H&&n.lineWidth(P),L=P)}function Ye(P,X,tt){P?(dt(n.POLYGON_OFFSET_FILL),(O!==X||G!==tt)&&(O=X,G=tt,a.getReversed()&&(X=-X,tt=-tt),n.polygonOffset(X,tt))):Bt(n.POLYGON_OFFSET_FILL)}function Ze(P){P?dt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function wi(P){P===void 0&&(P=n.TEXTURE0+q-1),Q!==P&&(n.activeTexture(P),Q=P)}function F(P,X,tt){tt===void 0&&(Q===null?tt=n.TEXTURE0+q-1:tt=Q);let it=ht[tt];it===void 0&&(it={type:void 0,texture:void 0},ht[tt]=it),(it.type!==P||it.texture!==X)&&(Q!==tt&&(n.activeTexture(tt),Q=tt),n.bindTexture(P,X||Rt[P]),it.type=P,it.texture=X)}function Ti(){let P=ht[Q];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function at(){try{n.texSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Ue(){try{n.texSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function Lt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function C(){try{n.texStorage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function S(){try{n.texStorage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function k(){try{n.texImage2D(...arguments)}catch(P){Nt("WebGLState:",P)}}function j(){try{n.texImage3D(...arguments)}catch(P){Nt("WebGLState:",P)}}function J(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function nt(P,X){u[P]!==X&&(n.pixelStorei(P,X),u[P]=X)}function ot(P){Z.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Z.copy(P))}function $(P){rt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),rt.copy(P))}function Y(P,X){let tt=c.get(X);tt===void 0&&(tt=new WeakMap,c.set(X,tt));let it=tt.get(P);it===void 0&&(it=n.getUniformBlockIndex(X,P.name),n.uniformBlockBinding(X,it,it),tt.set(P,it))}function st(P,X,tt){let ut=c.get(X).get(P);l[ut]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,ut,tt),l[ut]=tt)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ht={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,T=null,y=null,E=null,b=null,x=null,M=new Wt(0,0,0),R=0,A=!1,I=null,U=null,L=null,O=null,G=null,Z.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Bt,bindFramebuffer:Ut,getBoundFramebuffer:Et,drawBuffers:jt,useProgram:se,setBlending:re,setMaterial:ni,setFlipSided:pe,setCullFace:Ie,setLineWidth:me,setPolygonOffset:Ye,setScissorTest:Ze,activeTexture:wi,bindTexture:F,unbindTexture:Ti,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:k,texImage3D:j,pixelStorei:nt,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:st,texStorage2D:C,texStorage3D:S,texSubImage2D:at,texSubImage3D:Ue,compressedTexSubImage2D:Lt,compressedTexSubImage3D:zt,scissor:ot,viewport:$,reset:bt}}function Ax(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):sr("canvas")}function _(C,S,k){let j=1,J=zt(C);if((J.width>k||J.height>k)&&(j=k/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let nt=Math.floor(j*J.width),ot=Math.floor(j*J.height);f===void 0&&(f=g(nt,ot));let $=S?g(nt,ot):f;return $.width=nt,$.height=ot,$.getContext("2d").drawImage(C,0,0,nt,ot),Pt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+nt+"x"+ot+")."),$}else return"data"in C&&Pt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function T(C){return C.type===yi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,S,k,j,J,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;j&&(ot=t.get("EXT_texture_norm16"),ot||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8),k===n.UNSIGNED_SHORT&&ot&&($=ot.R16_EXT),k===n.SHORT&&ot&&($=ot.R16_SNORM_EXT)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),S===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8),k===n.UNSIGNED_SHORT&&ot&&($=ot.RG16_EXT),k===n.SHORT&&ot&&($=ot.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_SHORT&&ot&&($=ot.RGB16_EXT),k===n.SHORT&&ot&&($=ot.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Y=nt?ir:Kt.getTransfer(J);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Y===le?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ot&&($=ot.RGBA16_EXT),k===n.SHORT&&ot&&($=ot.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(C,S){let k;return C?S===null||S===Bi||S===ns?k=n.DEPTH24_STENCIL8:S===yi?k=n.DEPTH32F_STENCIL8:S===Us&&(k=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===ns?k=n.DEPTH_COMPONENT24:S===yi?k=n.DEPTH_COMPONENT32F:S===Us&&(k=n.DEPTH_COMPONENT16),k}function M(C,S){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==Oe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),v.register(C,S,S)}function A(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function I(C){L(C.target)}function U(C){O(C.target)}function L(C){C.removeEventListener("dispose",I),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function O(C){C.removeEventListener("dispose",U),A(C),K(C)}function G(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):L(S))}m.clear(),u.clear()}function q(C){let S=i.get(C);if(S.__webglInit===void 0)return;let k=C.source,j=d.get(k);if(j){let J=j[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&H(C),Object.keys(j).length===0&&d.delete(k)}i.remove(C)}function H(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let k=C.source,j=d.get(k);delete j[S.__cacheKey],a.memory.textures--}function K(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&L(k),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let nt=0;nt<S.__webglFramebuffer[J].length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[J][nt]);else n.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)n.deleteFramebuffer(S.__webglFramebuffer[J]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=C.textures;for(let J=0,nt=j.length;J<nt;J++){let ot=i.get(j[J]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(j[J])}i.remove(C)}let W=0;function Q(){W=0}function ht(){return W}function yt(C){W=C}function Zt(){let C=W;return C>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function rt(C,S){let k=i.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let j=C.image;if(j===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function Mt(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){re(k,C,S);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function Rt(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){re(k,C,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function dt(C,S){let k=i.get(C);if(C.version>0&&k.__version!==C.version){ni(k,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let Bt={[Ts]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Ra]:n.MIRRORED_REPEAT},Ut={[Te]:n.NEAREST,[ao]:n.NEAREST_MIPMAP_NEAREST,[mc]:n.NEAREST_MIPMAP_LINEAR,[Oe]:n.LINEAR,[yu]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},Et={[wu]:n.NEVER,[Ac]:n.ALWAYS,[Tu]:n.LESS,[Tc]:n.LEQUAL,[Eu]:n.EQUAL,[Ec]:n.GEQUAL,[Au]:n.GREATER,[Ru]:n.NOTEQUAL};function jt(C,S){let k=S.magFilter,j=S.minFilter;if(S.type===yi&&S.format!==Yi&&S.format!==en&&t.has("OES_texture_float_linear")===!1&&((k!==Te||j!==Te&&j!==ao)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Te,j=j!==Te&&j!==Oe&&S.mipmaps.length>0?ao:Te),n.texParameteri(C,n.TEXTURE_WRAP_S,Bt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Bt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Bt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Ut[k]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Ut[j]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==mc&&S.minFilter!==is||S.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I),R(S));let j=S.source,J=d.get(j);J===void 0&&(J={},d.set(j,J));let nt=Z(S);if(nt!==C.__cacheKey){J[nt]===void 0&&(J[nt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[nt].usedTimes++;let ot=J[C.__cacheKey];ot!==void 0&&(J[C.__cacheKey].usedTimes--,ot.usedTimes===0&&H(S)),C.__cacheKey=nt,C.__webglTexture=J[nt].texture}return k}function Vt(C,S,k){return Math.floor(Math.floor(C/k)/S)}function Ce(C,S,k,j){let nt=C.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,j,S.data);else{nt.sort((bt,P)=>bt.start-P.start);let ot=0;for(let bt=1;bt<nt.length;bt++){let P=nt[ot],X=nt[bt],tt=P.start+P.count,it=Vt(X.start,S.width,4),ut=Vt(P.start,S.width,4);X.start<=tt+1&&it===ut&&Vt(X.start+X.count-1,S.width,4)===it?P.count=Math.max(P.count,X.start+X.count-P.start):(++ot,nt[ot]=X)}nt.length=ot+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),st=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let bt=0,P=nt.length;bt<P;bt++){let X=nt[bt],tt=Math.floor(X.start/4),it=Math.ceil(X.count/4),ut=tt%S.width,pt=Math.floor(tt/S.width),Dt=it,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(n.TEXTURE_2D,0,ut,pt,Dt,et,k,j,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function re(C,S,k){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let J=se(C,S),nt=S.source;e.bindTexture(j,C.__webglTexture,n.TEXTURE0+k);let ot=i.get(nt);if(nt.version!==ot.__version||J===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=Kt.getPrimaries(Kt.workingColorSpace),Xt=S.colorSpace===gn?null:Kt.getPrimaries(S.colorSpace),At=S.colorSpace===gn||et===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=_(S.image,!1,s.maxTextureSize);Y=Lt(S,Y);let st=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),P=b(S.internalFormat,st,bt,S.normalized,S.colorSpace,S.isVideoTexture);jt(j,S);let X,tt=S.mipmaps,it=S.isVideoTexture!==!0,ut=ot.__version===void 0||J===!0,pt=nt.dataReady,Dt=M(S,Y);if(S.isDepthTexture)P=x(S.format===en,S.type),ut&&(it?e.texStorage2D(n.TEXTURE_2D,1,P,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,st,bt,null));else if(S.isDataTexture)if(tt.length>0){it&&ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,tt[0].width,tt[0].height);for(let et=0,Xt=tt.length;et<Xt;et++)X=tt[et],it?pt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,st,bt,X.data):e.texImage2D(n.TEXTURE_2D,et,P,X.width,X.height,0,st,bt,X.data);S.generateMipmaps=!1}else it?(ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,Y.width,Y.height),pt&&Ce(S,Y,st,bt)):e.texImage2D(n.TEXTURE_2D,0,P,Y.width,Y.height,0,st,bt,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,P,tt[0].width,tt[0].height,Y.depth);for(let et=0,Xt=tt.length;et<Xt;et++)if(X=tt[et],S.format!==bi)if(st!==null)if(it){if(pt)if(S.layerUpdates.size>0){let At=Fc(X.width,X.height,S.format,S.type);for(let mt of S.layerUpdates){let qt=X.data.subarray(mt*At/X.data.BYTES_PER_ELEMENT,(mt+1)*At/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,mt,X.width,X.height,1,st,qt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,P,X.width,X.height,Y.depth,0,X.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,X.width,X.height,Y.depth,st,bt,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,P,X.width,X.height,Y.depth,0,st,bt,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(n.TEXTURE_2D,Dt,P,tt[0].width,tt[0].height);for(let et=0,Xt=tt.length;et<Xt;et++)X=tt[et],S.format!==bi?st!==null?it?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,st,X.data):e.compressedTexImage2D(n.TEXTURE_2D,et,P,X.width,X.height,0,X.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?pt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,X.width,X.height,st,bt,X.data):e.texImage2D(n.TEXTURE_2D,et,P,X.width,X.height,0,st,bt,X.data)}else if(S.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Dt,P,Y.width,Y.height,Y.depth),pt)if(S.layerUpdates.size>0){let et=Fc(Y.width,Y.height,S.format,S.type);for(let Xt of S.layerUpdates){let At=Y.data.subarray(Xt*et/Y.data.BYTES_PER_ELEMENT,(Xt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,Y.width,Y.height,1,st,bt,At)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,bt,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Y.width,Y.height,Y.depth,0,st,bt,Y.data);else if(S.isData3DTexture)it?(ut&&e.texStorage3D(n.TEXTURE_3D,Dt,P,Y.width,Y.height,Y.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,bt,Y.data)):e.texImage3D(n.TEXTURE_3D,0,P,Y.width,Y.height,Y.depth,0,st,bt,Y.data);else if(S.isFramebufferTexture){if(ut)if(it)e.texStorage2D(n.TEXTURE_2D,Dt,P,Y.width,Y.height);else{let et=Y.width,Xt=Y.height;for(let At=0;At<Dt;At++)e.texImage2D(n.TEXTURE_2D,At,P,et,Xt,0,st,bt,null),et>>=1,Xt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(S),et.onpaint=qt=>{let Le=qt.changedElements;for(let Li of u)Le.includes(Li.image)&&(Li.needsUpdate=!0)},et.requestPaint();return}let Xt;try{Xt=et.getElementImageDefaultSize(Y)}catch(qt){if(qt.name!=="InvalidStateError")throw qt;et.requestPaint();return}let At=Math.ceil(Xt.width),mt=Math.ceil(Xt.height);if(At===0||mt===0)return;(ut||C.__width!==At||C.__height!==mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,At,mt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=At,C.__height=mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:At,height:mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&ut){let et=zt(tt[0]);e.texStorage2D(n.TEXTURE_2D,Dt,P,et.width,et.height)}for(let et=0,Xt=tt.length;et<Xt;et++)X=tt[et],it?pt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,st,bt,X):e.texImage2D(n.TEXTURE_2D,et,P,st,bt,X);S.generateMipmaps=!1}else if(it){if(ut){let et=zt(Y);e.texStorage2D(n.TEXTURE_2D,Dt,P,et.width,et.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,bt,Y)}else e.texImage2D(n.TEXTURE_2D,0,P,st,bt,Y);T(S)&&S.mipmapsAutoUpdate===!0&&y(j),ot.__version=nt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ni(C,S,k){if(S.image.length!==6)return;let j=se(C,S),J=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let nt=i.get(J);if(J.version!==nt.__version||j===!0){e.activeTexture(n.TEXTURE0+k);let ot=Kt.getPrimaries(Kt.workingColorSpace),$=S.colorSpace===gn?null:Kt.getPrimaries(S.colorSpace),Y=S.colorSpace===gn||ot===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let st=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,P=[];for(let mt=0;mt<6;mt++)!st&&!bt?P[mt]=_(S.image[mt],!0,s.maxCubemapSize):P[mt]=bt?S.image[mt].image:S.image[mt],P[mt]=Lt(S,P[mt]);let X=P[0],tt=r.convert(S.format,S.colorSpace),it=r.convert(S.type),ut=b(S.internalFormat,tt,it,S.normalized,S.colorSpace),pt=S.isVideoTexture!==!0,Dt=nt.__version===void 0||j===!0,et=J.dataReady,Xt=M(S,X);jt(n.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(ut=x(S.format===en,S.type),Dt)if(pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let mt=0;mt<6;mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,X.width,X.height,0,tt,it,null)}else if(st){pt&&Dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ut,X.width,X.height);for(let mt=0;mt<6;mt++){At=P[mt].mipmaps;for(let qt=0;qt<At.length;qt++){let Le=At[qt];S.format!==bi?tt!==null?pt?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Le.width,Le.height,tt,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,ut,Le.width,Le.height,0,Le.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,0,0,Le.width,Le.height,tt,it,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt,ut,Le.width,Le.height,0,tt,it,Le.data)}}}else{if(At=S.mipmaps,pt&&Dt){At.length>0&&Xt++;let mt=zt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(bt){pt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,P[mt].width,P[mt].height,tt,it,P[mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,P[mt].width,P[mt].height,0,tt,it,P[mt].data);for(let qt=0;qt<At.length;qt++){let Li=At[qt].image[mt].image;pt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,Li.width,Li.height,tt,it,Li.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,ut,Li.width,Li.height,0,tt,it,Li.data)}}else{pt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,tt,it,P[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ut,tt,it,P[mt]);for(let qt=0;qt<At.length;qt++){let Le=At[qt];pt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,0,0,tt,it,Le.image[mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,qt+1,ut,tt,it,Le.image[mt])}}}T(S)&&S.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),nt.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function pe(C,S,k,j,J,nt){let ot=r.convert(k.format,k.colorSpace),$=r.convert(k.type),Y=b(k.internalFormat,ot,$,k.normalized,k.colorSpace),st=i.get(S),bt=i.get(k);if(bt.__renderTarget=S,!st.__hasExternalTextures){let P=Math.max(1,S.width>>nt),X=Math.max(1,S.height>>nt);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,nt,Y,P,X,S.depth,0,ot,$,null):e.texImage2D(J,nt,Y,P,X,0,ot,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),at(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,J,bt.__webglTexture,0,Se(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,J,bt.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(C,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let j=S.depthTexture,J=j&&j.isDepthTexture?j.type:null,nt=x(S.stencilBuffer,J),ot=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),nt,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),nt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,C)}else{let j=S.textures;for(let J=0;J<j.length;J++){let nt=j[J],ot=r.convert(nt.format,nt.colorSpace),$=r.convert(nt.type),Y=b(nt.internalFormat,ot,$,nt.normalized,nt.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(S),Y,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(C,S,k){let j=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);J.__renderTarget=S;let nt=j?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||nt.width!==S.width||nt.height!==S.height)&&(nt.width=S.width,nt.height=S.height,S.depthTexture.needsUpdate=!0),j?dt(S.depthTexture,0):rt(S.depthTexture,0);let ot=J.__webglTexture,$=Se(S),Y=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,st=S.depthTexture.format===en?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===Yi)at(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,Y,ot,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,st,Y,ot,0);else if(S.depthTexture.format===en)at(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,Y,ot,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,st,Y,ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(C){let S=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let j=0;j<6;j++)me(S.__webglFramebuffer[j],C,j);else C.texture.mipmaps.length>0?me(S.__webglFramebuffer[0],C,0):me(S.__webglFramebuffer,C,0);else if(k){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),Ie(S.__webglDepthbuffer[j],C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,nt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),Ie(S.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(C,S,k){let j=i.get(C);S!==void 0&&pe(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Ye(C)}function wi(C){let S=C.texture,k=i.get(C),j=i.get(S);C.addEventListener("dispose",U),R(C);let J=C.textures,nt=C.isWebGLCubeRenderTarget===!0,ot=J.length>1;if(ot||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,a.memory.textures++),nt){k.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){k.__webglFramebuffer[$]=[];for(let Y=0;Y<S.mipmaps.length;Y++)k.__webglFramebuffer[$][Y]=n.createFramebuffer()}else k.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)k.__webglFramebuffer[$]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ot)for(let $=0,Y=J.length;$<Y;$++){let st=i.get(J[$]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Y=J[$];k.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[$]);let st=r.convert(Y.format,Y.colorSpace),bt=r.convert(Y.type),P=b(Y.internalFormat,st,bt,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),X=Se(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,P,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,k.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ie(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),jt(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)pe(k.__webglFramebuffer[$][Y],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else pe(k.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(S)?y(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ot){for(let $=0,Y=J.length;$<Y;$++){let st=J[$],bt=i.get(st),P=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,bt.__webglTexture),jt(P,st),pe(k.__webglFramebuffer,C,st,n.COLOR_ATTACHMENT0+$,P,0),T(st)&&y(P)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,j.__webglTexture),jt($,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)pe(k.__webglFramebuffer[Y],C,S,n.COLOR_ATTACHMENT0,$,Y);else pe(k.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,$,0);T(S)?y($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ye(C)}function F(C){let S=C.textures;for(let k=0,j=S.length;k<j;k++){let J=S[k];if(T(J)&&J.mipmapsAutoUpdate===!0){let nt=E(C),ot=i.get(J).__webglTexture;e.bindTexture(nt,ot),y(nt),e.unbindTexture()}}}let Ti=[];function be(C){if(C.samples>0){if(at(C)===!1){let S=C.textures,k=C.width,j=C.height,J=n.COLOR_BUFFER_BIT,nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=i.get(C),$=S.length>1;if($)for(let st=0;st<S.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let st=0;st<S.length;st++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let bt=i.get(S[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,J,n.NEAREST),l===!0&&(Ti.length=0,Ti.push(n.COLOR_ATTACHMENT0+st),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ti.push(nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ti))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let st=0;st<S.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,ot.__webglColorRenderbuffer[st]);let bt=i.get(S[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Se(C){return Math.min(s.maxSamples,C.samples)}function at(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Lt(C,S){let k=C.colorSpace,j=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Zn&&k!==gn&&(Kt.getTransfer(k)===le?(j!==bi||J!==_i)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",k)),S}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=Q,this.getTextureUnits=ht,this.setTextureUnits=yt,this.setTexture2D=rt,this.setTexture2DArray=Mt,this.setTexture3D=Rt,this.setTextureCube=dt,this.rebindTextures=Ze,this.setupRenderTarget=wi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=at,this.dispose=G}function Rx(n,t){function e(i,s=gn){let r,a=Kt.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===lo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===co)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_c)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===oo)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===yc)return n.ALPHA;if(i===Mc)return n.RGB;if(i===bi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===en)return n.DEPTH_STENCIL;if(i===ho)return n.RED;if(i===uo)return n.RED_INTEGER;if(i===Un)return n.RG;if(i===fo)return n.RG_INTEGER;if(i===po)return n.RGBA_INTEGER;if(i===Tr||i===Er||i===Ar||i===Rr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mo||i===go||i===xo||i===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_o||i===yo||i===Mo||i===bo||i===So||i===Cr||i===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_o||i===yo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bo)return r.COMPRESSED_R11_EAC;if(i===So)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Io||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bo||i===zo||i===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Go||i===Vo||i===Pr||i===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:Cx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Kc,g={},_=e.getContextAttributes(),T=null,y=null,E=[],b=[],x=new xt,M=null,R=null,A=new ri;A.viewport=new oe;let I=new ri;I.viewport=new oe;let U=[A,I],L=new so,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Rs,E[Z]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Rs,E[Z]=rt),rt.getGripSpace()},this.getHand=function(Z){let rt=E[Z];return rt===void 0&&(rt=new Rs,E[Z]=rt),rt.getHandSpace()};function q(Z){let rt=b.indexOf(Z.inputSource);if(rt===-1)return;let Mt=E[rt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let rt=b[Z];rt!==null&&(b[Z]=null,E[Z].disconnect(rt))}O=null,G=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,y=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Rt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?en:Yi,Rt=_.stencil?ns:Bi);let Bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new mi(f.textureWidth,f.textureHeight,{format:bi,type:_i,depthTexture:new pn(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new mi(d.framebufferWidth,d.framebufferHeight,{format:bi,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Z){for(let rt=0;rt<Z.removed.length;rt++){let Mt=Z.removed[rt],Rt=b.indexOf(Mt);Rt>=0&&(b[Rt]=null,E[Rt].disconnect(Mt))}for(let rt=0;rt<Z.added.length;rt++){let Mt=Z.added[rt],Rt=b.indexOf(Mt);if(Rt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=b.length){b.push(Mt),Rt=Bt;break}else if(b[Bt]===null){b[Bt]=Mt,Rt=Bt;break}if(Rt===-1)break}let dt=E[Rt];dt&&dt.connect(Mt)}}function W(Z,rt){rt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(rt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let rt=Z.near,Mt=Z.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),L.near=I.near=A.near=rt,L.far=I.far=A.far=Mt,(O!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,G=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Rt=Z.parent,dt=L.cameras;W(L,Rt);for(let Bt=0;Bt<dt.length;Bt++)W(dt[Bt],Rt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,Rt)};function Q(Z,rt,Mt){Mt===null?Z.matrix.copy(rt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(rt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(rt.projectionMatrix),Z.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Pa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let ht=null;function yt(Z,rt){if(h=rt.getViewerPose(c||a),m=rt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Rt=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Rt=!0);for(let Et=0;Et<Mt.length;Et++){let jt=Mt[Et],se=null;if(d!==null)se=d.getViewport(jt);else{let Ce=u.getViewSubImage(f,jt);se=Ce.viewport,Et===0&&(t.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(y))}let Vt=U[Et];Vt===void 0&&(Vt=new ri,Vt.layers.enable(Et),Vt.viewport=new oe,U[Et]=Vt),Vt.matrix.fromArray(jt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(jt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(se.x,se.y,se.width,se.height),Et===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Rt===!0&&L.cameras.push(Vt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Et=u.getDepthInformation(Mt[0]);Et&&Et.isValid&&Et.texture&&p.init(Et,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Et=0;Et<Mt.length;Et++){let jt=Mt[Et].camera;if(jt){let se=g[jt];se||(se=new dr,g[jt]=se);let Vt=u.getCameraImage(jt);se.sourceTexture=Vt}}}}for(let Mt=0;Mt<E.length;Mt++){let Rt=b[Mt],dt=E[Mt];Rt!==null&&dt!==void 0&&dt.update(Rt,rt,c||a)}ht&&ht(Z,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),m=null}let Zt=new af;Zt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},Ix=new ne,gf=new kt;gf.set(-1,0,0,0,1,0,0,0,1);function Lx(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Dc(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,T,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ke&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ke&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),T=_.envMap,y=_.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=T*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ke&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,t,e,i){let s={},r={};function a(_,T){let y=T.program;i.uniformBlockBinding(_,y,s[_.id])}function o(_,T){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let E=T.program;i.updateUBOMapping(_,E);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let T=n.createBuffer(),y=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],y=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,x=y.length;b<x;b++){let M=y[b];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)h(M[R],b,R,E);else h(M,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,T,y,E){if(f(_,T,y,E)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let A=x[R],I=v(A,!0);u(A,_.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function u(_,T,y){typeof _=="number"||typeof _=="boolean"?T[y]=_:_.isMatrix3?(T[y]=_.elements[0],T[y+1]=_.elements[1],T[y+2]=_.elements[2],T[y+3]=0,T[y+4]=_.elements[3],T[y+5]=_.elements[4],T[y+6]=_.elements[5],T[y+7]=0,T[y+8]=_.elements[6],T[y+9]=_.elements[7],T[y+10]=_.elements[8],T[y+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-y),y):_.toArray(T,y)}function f(_,T,y,E){let b=_.value,x=T+"_"+y;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let M=E[x],R=!1;for(let A=0;A<b.length;A++)d(b[A],M,A)===!0&&(R=!0);return R}return d(b,E,x)}function d(_,T,y){if(T[y]===void 0)return typeof _=="number"||typeof _=="boolean"?T[y]=_:ArrayBuffer.isView(_)?T[y]=_.slice():T[y]=_.clone(),!0;{let E=T[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let T=_.uniforms,y=0,E=16;for(let x=0,M=T.length;x<M;x++){let R=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,I=R.length;A<I;A++){let U=R[A],L=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(T[x])||Array.isArray(U.value),G=y;for(let H=0,K=L.length;H<K;H++){let W=L[H],Q=v(W,O),ht=y%E,yt=ht%Q.boundary,Zt=ht+yt;y+=yt,Zt!==0&&E-Zt<Q.storage&&(y+=E-Zt),H===0&&(G=y),y+=Q.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-G)/Float32Array.BYTES_PER_ELEMENT),U.__offset=G}}let b=y%E;return b>0&&(y+=E-b),_.__size=y,_.__cache={},this}function v(_,T){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let T=_.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function Ux(){return nn===null&&(nn=new Kn(Nx,16,16,Un,Mi),nn.name="DFG_LUT",nn.minFilter=Oe,nn.magFilter=Oe,nn.wrapS=qi,nn.wrapT=qi,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Ko=class{constructor(t={}){let{canvas:e=Pu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_i}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=d,p=new Set([po,fo,uo]),g=new Set([_i,Bi,Us,ns,lo,co]),_=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],M=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=tn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,U=null,L=null,O=null,G=null;this._outputColorSpace=pi;let q=0,H=0,K=null,W=-1,Q=null,ht=new oe,yt=new oe,Zt=null,Z=new Wt(0),rt=0,Mt=e.width,Rt=e.height,dt=1,Bt=null,Ut=null,Et=new oe(0,0,Mt,Rt),jt=new oe(0,0,Mt,Rt),se=!1,Vt=new Qn,Ce=new Ua,re=!1,ni=!1,pe=new ne,Ie=new D,me=new oe,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function wi(){return K===null?dt:1}let F=i;function Ti(w,N){return e.getContext(w,N)}let be,Se,at,Ue,Lt,zt,C,S,k,j,J,nt,ot,$,Y,st,bt,P,X,tt,it,ut,pt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){let N="webgl2";if(F=Ti(N,w),F===null)throw Ti(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Nt("WebGLRenderer: "+w.message),w}function Dt(){be=new q0(F),be.init(),it=new Rx(F,be),Se=new U0(F,be,t,it),at=new Ex(F,be),Se.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),L=F.createFramebuffer(),O=F.createFramebuffer(),G=F.createFramebuffer(),Ue=new Z0(F),Lt=new fx,zt=new Ax(F,be,at,Lt,Se,it,Ue),C=new X0(A),S=new Yd(F),ut=new D0(F,S),k=new $0(F,S,Ue,ut),j=new K0(F,k,S,ut,Ue),P=new J0(F,Se,zt),Y=new F0(Lt),J=new ux(A,C,be,Se,ut,Y),nt=new Lx(A,Lt),ot=new px,$=new yx(be),bt=new L0(A,C,at,j,m,l),st=new Tx(A,j,Se),pt=new Dx(F,Ue,Se,at),X=new N0(F,be,Ue),tt=new Y0(F,be,Ue),Ue.programs=J.programs,A.capabilities=Se,A.extensions=be,A.properties=Lt,A.renderLists=ot,A.shadowMap=st,A.state=at,A.info=Ue}v!==_i&&(R=new j0(v,e.width,e.height,o,s,r));let et=new Qc(A,F);this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(w){w===void 0||w===dt||(dt=w,this.setSize(Mt,Rt,!1))},this.getSize=function(w){return w.set(Mt,Rt)},this.setSize=function(w,N,V=!0){if(et.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=w,Rt=N,e.width=Math.floor(w*dt),e.height=Math.floor(N*dt),V===!0&&(e.style.width=w+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Mt*dt,Rt*dt).floor()},this.setDrawingBufferSize=function(w,N,V){Mt=w,Rt=N,dt=V,e.width=Math.floor(w*V),e.height=Math.floor(N*V),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(v===_i){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ht)},this.getViewport=function(w){return w.copy(Et)},this.setViewport=function(w,N,V,B){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,N,V,B),at.viewport(ht.copy(Et).multiplyScalar(wi()).round())},this.getScissor=function(w){return w.copy(jt)},this.setScissor=function(w,N,V,B){w.isVector4?jt.set(w.x,w.y,w.z,w.w):jt.set(w,N,V,B),at.scissor(yt.copy(jt).multiplyScalar(wi()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){at.setScissorTest(se=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Ut=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,V=!0){let B=0;if(w){let z=!1;if(K!==null){let lt=K.texture.format;z=p.has(lt)}if(z){let lt=K.texture.type,St=g.has(lt),ct=bt.getClearColor(),vt=bt.getClearAlpha(),Ct=ct.r,Ft=ct.g,te=ct.b;St?(_[0]=Ct,_[1]=Ft,_[2]=te,_[3]=vt,F.clearBufferuiv(F.COLOR,0,_)):(T[0]=Ct,T[1]=Ft,T[2]=te,T[3]=vt,F.clearBufferiv(F.COLOR,0,T))}else B|=F.COLOR_BUFFER_BIT}N&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),R!==null&&R.dispose(),bt.dispose(),ot.dispose(),$.dispose(),zt.dispose(),Lt.dispose(),C.dispose(),j.dispose(),k.dispose(),ut.dispose(),pt.dispose(),J.dispose(),et.dispose(),et.removeEventListener("sessionstart",fh),et.removeEventListener("sessionend",dh),Hn.stop()};function Xt(w){w.preventDefault(),Pc("WebGLRenderer: Context Lost."),I=!0}function At(){Pc("WebGLRenderer: Context Restored."),I=!1;let w=Ue.autoReset,N=st.enabled,V=st.autoUpdate,B=st.needsUpdate,z=st.type;Dt(),Ue.autoReset=w,st.enabled=N,st.autoUpdate=V,st.needsUpdate=B,st.type=z}function mt(w){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let N=w.target;N.removeEventListener("dispose",qt),Le(N)}function Le(w){Li(w),Lt.remove(w)}function Li(w){let N=Lt.get(w).programs;N!==void 0&&(N.forEach(function(V){J.releaseProgram(V)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,V,B,z,lt){N===null&&(N=Ye);let St=z.isMesh&&z.matrixWorld.determinantAffine()<0,ct=$f(w,N,V,B,z);at.setMaterial(B,St);let vt=V.index,Ct=1;if(B.wireframe===!0){if(vt=k.getWireframeAttribute(V),vt===void 0)return;Ct=2}let Ft=V.drawRange,te=V.attributes.position,Tt=Ft.start*Ct,Jt=(Ft.start+Ft.count)*Ct;lt!==null&&(Tt=Math.max(Tt,lt.start*Ct),Jt=Math.min(Jt,(lt.start+lt.count)*Ct)),vt!==null?(Tt=Math.max(Tt,0),Jt=Math.min(Jt,vt.count)):te!=null&&(Tt=Math.max(Tt,0),Jt=Math.min(Jt,te.count));let Pe=Jt-Tt;if(Pe<0||Pe===1/0)return;ut.setup(z,B,ct,V,vt);let ge,ue=X;if(vt!==null&&(ge=S.get(vt),ue=tt,ue.setIndex(ge)),z.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*wi()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(z.isLine){let Je=B.linewidth;Je===void 0&&(Je=1),at.setLineWidth(Je*wi()),z.isLineSegments?ue.setMode(F.LINES):z.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else z.isPoints?ue.setMode(F.POINTS):z.isSprite&&ue.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Je=z._multiDrawStarts,wt=z._multiDrawCounts,si=z._multiDrawCount,ae=vt?S.get(vt).bytesPerElement:1,Gn=Lt.get(B).currentProgram.getUniforms();for(let Ke=0;Ke<si;Ke++)Gn.setValue(F,"_gl_DrawID",Ke),ue.render(Je[Ke]/ae,wt[Ke])}else if(z.isInstancedMesh)ue.renderInstances(Tt,Pe,z.count);else if(V.isInstancedBufferGeometry){let Je=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,wt=Math.min(V.instanceCount,Je);ue.renderInstances(Tt,Pe,wt)}else ue.render(Tt,Pe)};function uh(w,N,V,B){U!==null&&w.isNodeMaterial&&U.setObject(B,w),re===!0&&Y.setState(w,V,!1),w.transparent===!0&&w.side===xe&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,qs(w,N,B),w.side=ji,w.needsUpdate=!0,qs(w,N,B),w.side=xe):qs(w,N,B)}this.compile=function(w,N,V=null){V===null&&(V=w),U!==null&&U.renderStart(w,N,V),b=$.get(V),b.init(N),M.push(b),V.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),w!==V&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(b.pushLight(z),z.castShadow&&b.pushShadow(z))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),ni=this.localClippingEnabled,re=Y.init(this.clippingPlanes,ni),re===!0&&Y.setGlobalState(this.clippingPlanes,N),U!==null&&st.render(b.state.shadowsArray,V,N);let B=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){let ct=lt[St];uh(ct,V,N,z),B.add(ct)}else uh(lt,V,N,z),B.add(lt)}),b=M.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(w,N,V=null){let B=this.compile(w,N,V);return new Promise(z=>{function lt(){if(B.forEach(function(St){let vt=Lt.get(St).currentProgram;(vt===void 0||vt.isReady())&&B.delete(St)}),B.size===0){z(w);return}setTimeout(lt,10)}be.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Ml=null;function Xf(w){Ml&&Ml(w)}function fh(){Hn.stop()}function dh(){Hn.start()}let Hn=new af;Hn.setAnimationLoop(Xf),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(w){Ml=w,et.setAnimationLoop(w),w===null?Hn.stop():Hn.start()},et.addEventListener("sessionstart",fh),et.addEventListener("sessionend",dh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(w,N);let V=et.enabled===!0&&et.isPresenting===!0,B=R!==null&&(K===null||V)&&R.begin(A,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(N),N=et.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,N,K),b=$.get(w,M.length),b.init(N),b.state.textureUnits=zt.getTextureUnits(),M.push(b),pe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ce.setFromArrayCamera(N):Vt.setFromProjectionMatrix(pe,Ai,N.reversedDepth),ni=this.localClippingEnabled,re=Y.init(this.clippingPlanes,ni),E=ot.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&bl(St,N,-1/0,A.sortObjects)}bl(w,N,0,A.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),A.sortObjects===!0&&E.sort(Bt,Ut),Ze=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ze&&bt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),re===!0&&Y.beginShadows();let z=b.state.shadowsArray;if(st.render(z,w,N),re===!0&&Y.endShadows(),(B&&R.hasRenderPass())===!1){let St=E.opaque,ct=E.transmissive;if(b.setupLights(),N.isArrayCamera){let vt=N.cameras;if(ct.length>0)for(let Ct=0,Ft=vt.length;Ct<Ft;Ct++){let te=vt[Ct];mh(St,ct,w,te)}Ze&&bt.render(w);for(let Ct=0,Ft=vt.length;Ct<Ft;Ct++){let te=vt[Ct];ph(E,w,te,te.viewport)}}else ct.length>0&&mh(St,ct,w,N),Ze&&bt.render(w),ph(E,w,N)}K!==null&&H===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),B&&R.end(A),w.isScene===!0&&w.onAfterRender(A,w,N),ut.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(b=M[M.length-1],zt.setTextureUnits(b.state.textureUnits),re===!0&&Y.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function bl(w,N,V,B){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let St=N.isArrayCamera?Ce:Vt;if(!w.frustumCulled||w.intersectsFrustum(St)){B&&me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pe);let ct=j.update(w),vt=w.material;vt.visible&&E.push(w,ct,vt,V,me.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let St=N.isArrayCamera?Ce:Vt;if(!w.frustumCulled||w.intersectsFrustum(St)){let ct=j.update(w),vt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),me.copy(w.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),me.copy(ct.boundingSphere.center)),me.applyMatrix4(w.matrixWorld).applyMatrix4(pe)),Array.isArray(vt)){let Ct=ct.groups;for(let Ft=0,te=Ct.length;Ft<te;Ft++){let Tt=Ct[Ft],Jt=vt[Tt.materialIndex];Jt&&Jt.visible&&E.push(w,ct,Jt,V,me.z,Tt,N)}}else vt.visible&&E.push(w,ct,vt,V,me.z,null,N)}}}let lt=w.children;for(let St=0,ct=lt.length;St<ct;St++)bl(lt[St],N,V,B)}function ph(w,N,V,B){let{opaque:z,transmissive:lt,transparent:St}=w;b.setupLightsView(V),re===!0&&Y.setGlobalState(A.clippingPlanes,V),B&&at.viewport(ht.copy(B)),z.length>0&&Xr(z,N,V),lt.length>0&&Xr(lt,N,V),St.length>0&&Xr(St,N,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function mh(w,N,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[B.id]===void 0){let Tt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[B.id]=new mi(1,1,{generateMipmaps:!0,type:Tt?Mi:_i,minFilter:is,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let lt=b.state.transmissionRenderTarget[B.id],St=B.viewport||ht;lt.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let ct=A.getRenderTarget(),vt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(lt),A.getClearColor(Z),rt=A.getClearAlpha(),rt<1&&A.setClearColor(16777215,.5),A.clear(),Ze&&bt.render(V);let Ft=A.toneMapping;A.toneMapping=tn;let te=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),b.setupLightsView(B),re===!0&&Y.setGlobalState(A.clippingPlanes,B),Xr(w,V,B),zt.updateMultisampleRenderTarget(lt),zt.updateRenderTargetMipmap(lt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Jt=0,Pe=N.length;Jt<Pe;Jt++){let ge=N[Jt],{object:ue,geometry:Je,material:wt,group:si}=ge;if(wt.side===xe&&ue.layers.test(B.layers)){let ae=wt.side;wt.side=ke,wt.needsUpdate=!0,gh(ue,V,B,Je,wt,si),wt.side=ae,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(zt.updateMultisampleRenderTarget(lt),zt.updateRenderTargetMipmap(lt))}A.setRenderTarget(ct,vt,Ct),A.setClearColor(Z,rt),te!==void 0&&(B.viewport=te),A.toneMapping=Ft}function Xr(w,N,V){let B=N.isScene===!0?N.overrideMaterial:null;for(let z=0,lt=w.length;z<lt;z++){let St=w[z],{object:ct,geometry:vt,group:Ct}=St,Ft=St.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),ct.layers.test(V.layers)&&gh(ct,N,V,vt,Ft,Ct)}}function gh(w,N,V,B,z,lt){U!==null&&z.isNodeMaterial&&U.setObject(w,z),w.onBeforeRender(A,N,V,B,z,lt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(A,N,V,B,w,lt),z.transparent===!0&&z.side===xe&&z.forceSinglePass===!1?(z.side=ke,z.needsUpdate=!0,A.renderBufferDirect(V,N,B,z,w,lt),z.side=ji,z.needsUpdate=!0,A.renderBufferDirect(V,N,B,z,w,lt),z.side=xe):A.renderBufferDirect(V,N,B,z,w,lt),w.onAfterRender(A,N,V,B,z,lt)}function xh(w){let N=0;for(let V of w)V.texture!==null&&N++;return N}function qs(w,N,V){N.isScene!==!0&&(N=Ye);let B=Lt.get(w),z=b.state.lights,lt=b.state.shadowsArray,St=z.state.version,ct=J.getParameters(w,z.state,lt,N,V,b.state.lightProbeGridArray),vt=J.getProgramCacheKey(ct),Ct=B.programs;B.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;let Ft=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;B.envMap=C.get(w.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",qt),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let te=Ct.get(vt);if(te!==void 0){if(B.currentProgram===te&&B.lightsStateVersion===St)return _h(w,ct),te}else ct.uniforms=J.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,V,ct),w.onBeforeCompile(ct,A),te=J.acquireProgram(ct,vt),Ct.set(vt,te),B.uniforms=ct.uniforms;let Tt=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),_h(w,ct),B.needsLights=Zf(w),B.lightsStateVersion=St,B.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=xh(b.state.lightProbeGridArray),B.currentProgram=te,B.uniformsList=null,te}function qf(w,N,V,B,z){let lt=Lt.get(w),St=lt.currentProgram.id+","+B+","+z,ct=lt.programVariants.get(St);return ct===void 0?(ct=qs(w,N,V),lt.programVariants.set(St,ct)):(lt.currentProgram=ct,lt.uniformsList=null,lt.outputColorSpace=B,lt.toneMapping=z),ct}function vh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Fs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function _h(w,N){let V=Lt.get(w);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function $f(w,N,V,B,z){N.isScene!==!0&&(N=Ye),zt.resetTextureUnits();let lt=N.fog,St=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,ct=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kt.workingColorSpace,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=C.get(B.envMap||St,vt),Ft=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Tt=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,Pe=!!V.morphAttributes.color,ge=tn;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ge=A.toneMapping);let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Je=ue!==void 0?ue.length:0,wt=Lt.get(B),si=b.state.lights;if(re===!0&&(ni===!0||w!==Q)){let ve=w===Q&&B.id===W;Y.setState(B,w,ve)}let ae=!1,Gn=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==si.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Ct||B.fog===!0&&wt.fog!==lt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Y.numPlanes||wt.numIntersection!==Y.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==te||wt.morphTargets!==Tt||wt.morphNormals!==Jt||wt.morphColors!==Pe||wt.morphTargetsCount!==Je||wt.numLightProbeGrids!==xh(b.state.lightProbeGridArray)?ae=!0:(wt.outputColorSpace!==ct||wt.toneMapping!==ge)&&(Gn=!0):(ae=!0,wt.__version=B.version);let Ke=wt.currentProgram;(ae===!0||Gn===!0)&&(Ke=Gn===!0?qf(B,N,z,ct,ge):qs(B,N,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,Ke,wt));let qr=!1,yn=!1,Vn=!1,ee=Ke.getUniforms(),Ge=wt.uniforms;if(at.useProgram(Ke.program)&&(qr=!0,yn=!0,Vn=!0),B.id!==W&&(W=B.id,yn=!0),qr||Q!==w){at.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ee.setValue(F,"projectionMatrix",w.projectionMatrix),ee.setValue(F,"viewMatrix",w.matrixWorldInverse);let Fe=ee.map.cameraPosition;Fe!==void 0&&Fe.setValue(F,Ie.setFromMatrixPosition(w.matrixWorld)),Se.logarithmicDepthBuffer&&ee.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ee.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,yn=!0,Vn=!0)}if(wt.needsLights&&(si.state.sunShadowMap.length>0&&ee.setValue(F,"sunShadowMap",si.state.sunShadowMap,zt),si.state.directionalShadowMap.length>0&&ee.setValue(F,"directionalShadowMap",si.state.directionalShadowMap,zt),si.state.spotShadowMap.length>0&&ee.setValue(F,"spotShadowMap",si.state.spotShadowMap,zt),si.state.pointShadowMap.length>0&&ee.setValue(F,"pointShadowMap",si.state.pointShadowMap,zt)),z.isSkinnedMesh){ee.setOptional(F,z,"bindMatrix"),ee.setOptional(F,z,"bindMatrixInverse");let ve=z.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),ee.setValue(F,"boneTexture",ve.boneTexture,zt))}z.isBatchedMesh&&(ee.setOptional(F,z,"batchingTexture"),ee.setValue(F,"batchingTexture",z._matricesTexture,zt),ee.setOptional(F,z,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",z._indirectTexture,zt),ee.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&ee.setValue(F,"batchingColorTexture",z._colorsTexture,zt));let Di=V.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&P.update(z,V,Ke),(yn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,ee.setValue(F,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(Ge.envMapIntensity.value=N.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Ux()),yn){if(ee.setValue(F,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&Yf(Ge,Vn),lt&&B.fog===!0&&nt.refreshFogUniforms(Ge,lt),nt.refreshMaterialUniforms(Ge,B,dt,Rt,b.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ve=y,Fe=0;for(let Vi of b.state.lightProbeGridArray)Vi.texture!==null&&(ve.textures[Fe]=Vi.texture,ve.min[Fe]=Vi.boundingBox.min,ve.max[Fe]=Vi.boundingBox.max,ve.resolution[Fe]=Vi.resolution,ve.intensity[Fe]=Vi.intensity,Fe++);for(let Vi in ve)ve[Vi].length=Fe;Ge.probesSH.value=ve.textures,Ge.probesMin.value=ve.min,Ge.probesMax.value=ve.max,Ge.probesResolution.value=ve.resolution,Ge.probesIntensity.value=ve.intensity}Fs.upload(F,vh(wt),Ge,zt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Fs.upload(F,vh(wt),Ge,zt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ee.setValue(F,"center",z.center),ee.setValue(F,"modelViewMatrix",z.modelViewMatrix),ee.setValue(F,"normalMatrix",z.normalMatrix),ee.setValue(F,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let ve=B.uniformsGroups;for(let Fe=0,Vi=ve.length;Fe<Vi;Fe++){let Mh=ve[Fe];pt.update(Mh,Ke),pt.bind(Mh,Ke)}}return Ke}function Yf(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Zf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,N,V){let B=Lt.get(w);B.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=N,Lt.get(w.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let V=Lt.get(w);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,V=0){K=w,q=N,H=V;let B=null,z=!1,lt=!1;if(w){let ct=Lt.get(w);if(ct.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(F.FRAMEBUFFER,ct.__webglFramebuffer),ht.copy(w.viewport),yt.copy(w.scissor),Zt=w.scissorTest,at.viewport(ht),at.scissor(yt),at.setScissorTest(Zt),W=-1;return}else if(ct.__webglFramebuffer===void 0)zt.setupRenderTarget(w);else if(ct.__hasExternalTextures)zt.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ft=w.depthTexture;if(ct.__boundDepthTexture!==Ft){if(Ft!==null&&Lt.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(w)}}let vt=w.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(lt=!0);let Ct=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ct[N])?B=Ct[N][V]:B=Ct[N],z=!0):w.samples>0&&zt.useMultisampledRTT(w)===!1?B=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[V]:B=Ct,ht.copy(w.viewport),yt.copy(w.scissor),Zt=w.scissorTest}else ht.copy(Et).multiplyScalar(dt).round(),yt.copy(jt).multiplyScalar(dt).round(),Zt=se;if(V!==0&&(B=L),at.bindFramebuffer(F.FRAMEBUFFER,B)&&at.drawBuffers(w,B),at.viewport(ht),at.scissor(yt),at.setScissorTest(Zt),z){let ct=Lt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,V)}else if(lt){let ct=N;for(let vt=0;vt<w.textures.length;vt++){let Ct=Lt.get(w.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,Ct.__webglTexture,V,ct)}}else if(w!==null&&V!==0){let ct=Lt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,V)}W=-1};function yh(w){let N=Lt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Se.textureFormatReadable(w.format),N.__typeReadable=Se.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,V,B,z,lt,St,ct=0){if(!(w&&w.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt){let Ct=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,vt);try{let Ft=w.textures[ct],te=Ft.format,Tt=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Jt=yh(Ft);if(Jt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Jt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-B&&V>=0&&V<=w.height-z&&F.readPixels(N,V,B,z,it.convert(te),it.convert(Tt),lt)}finally{at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,N,V,B,z,lt,St,ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(vt=vt[St]),Array.isArray(vt)&&(vt=vt[0]),vt)if(N>=0&&N<=w.width-B&&V>=0&&V<=w.height-z){let Ct=at.getBoundFramebuffer(F.READ_FRAMEBUFFER);at.bindFramebuffer(F.READ_FRAMEBUFFER,vt);let Ft=w.textures[ct],te=Ft.format,Tt=Ft.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ct);let Jt=yh(Ft);if(Jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.bufferData(F.PIXEL_PACK_BUFFER,lt.byteLength,F.STREAM_READ),F.readPixels(N,V,B,z,it.convert(te),it.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lu(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,lt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Pe),F.deleteSync(ge),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,V=0){let B=Math.pow(2,-V),z=Math.floor(w.image.width*B),lt=Math.floor(w.image.height*B),St=N!==null?N.x:0,ct=N!==null?N.y:0;zt.setTexture2D(w,0),at.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,St,ct,z,lt),at.unbindTexture()},this.copyTextureToTexture=function(w,N,V=null,B=null,z=0,lt=0){let St,ct,vt,Ct,Ft,te,Tt,Jt,Pe,ge=w.isCompressedTexture?w.mipmaps[lt]:w.image;if(V!==null)St=V.max.x-V.min.x,ct=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Ct=V.min.x,Ft=V.min.y,te=V.isBox3?V.min.z:0;else{let ee=Math.pow(2,-z);St=Math.floor(w.width*ee),ct=Math.floor(w.height*ee),w.isDataArrayTexture?vt=ge.depth:w.isData3DTexture?vt=Math.floor(ge.depth*ee):vt=1,Ct=0,Ft=0,te=0}B!==null?(Tt=B.x,Jt=B.y,Pe=B.z):(Tt=0,Jt=0,Pe=0);let ue=it.convert(N.format),Je=it.convert(N.type),wt;N.isData3DTexture?(zt.setTexture3D(N,0),wt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(zt.setTexture2DArray(N,0),wt=F.TEXTURE_2D_ARRAY):(zt.setTexture2D(N,0),wt=F.TEXTURE_2D),at.activeTexture(F.TEXTURE0),at.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),at.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),at.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let si=at.getParameter(F.UNPACK_ROW_LENGTH),ae=at.getParameter(F.UNPACK_IMAGE_HEIGHT),Gn=at.getParameter(F.UNPACK_SKIP_PIXELS),Ke=at.getParameter(F.UNPACK_SKIP_ROWS),qr=at.getParameter(F.UNPACK_SKIP_IMAGES);at.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Ct),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ft),at.pixelStorei(F.UNPACK_SKIP_IMAGES,te);let yn=w.isDataArrayTexture||w.isData3DTexture,Vn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ee=Lt.get(w),Ge=Lt.get(N),Di=Lt.get(ee.__renderTarget),ve=Lt.get(Ge.__renderTarget);at.bindFramebuffer(F.READ_FRAMEBUFFER,Di.__webglFramebuffer),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<vt;Fe++)yn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,z,te+Fe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,lt,Pe+Fe)),F.blitFramebuffer(Ct,Ft,Ct+St,Ft+ct,Tt,Jt,Tt+St,Jt+ct,F.DEPTH_BUFFER_BIT,F.NEAREST);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||Lt.has(w)){let ee=Lt.get(w),Ge=Lt.get(N);at.bindFramebuffer(F.READ_FRAMEBUFFER,O),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let Di=0;Di<vt;Di++)yn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,z,te+Di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,z),Vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ge.__webglTexture,lt,Pe+Di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ge.__webglTexture,lt),z!==0?F.blitFramebuffer(Ct,Ft,Ct+St,Ft+ct,Tt,Jt,Tt+St,Jt+ct,F.COLOR_BUFFER_BIT,F.NEAREST):Vn?F.copyTexSubImage3D(wt,lt,Tt,Jt,Pe+Di,Ct,Ft,St,ct):F.copyTexSubImage2D(wt,lt,Tt,Jt,Ct,Ft,St,ct);at.bindFramebuffer(F.READ_FRAMEBUFFER,null),at.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vn?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,lt,Tt,Jt,Pe,St,ct,vt,ue,Je,ge.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,lt,Tt,Jt,Pe,ge.width,ge.height,vt,ue,ge.data):F.texSubImage3D(wt,lt,Tt,Jt,Pe,St,ct,vt,ue,Je,ge):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,lt,Tt,Jt,St,ct,ue,Je,ge.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,lt,Tt,Jt,ge.width,ge.height,ue,ge.data):F.texSubImage2D(F.TEXTURE_2D,lt,Tt,Jt,St,ct,ue,Je,ge);at.pixelStorei(F.UNPACK_ROW_LENGTH,si),at.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ae),at.pixelStorei(F.UNPACK_SKIP_PIXELS,Gn),at.pixelStorei(F.UNPACK_SKIP_ROWS,Ke),at.pixelStorei(F.UNPACK_SKIP_IMAGES,qr),lt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&zt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?zt.setTextureCube(w,0):w.isData3DTexture?zt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?zt.setTexture2DArray(w,0):zt.setTexture2D(w,0),at.unbindTexture()},this.resetState=function(){q=0,H=0,K=null,at.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var xn=[{id:"sakura",name:"Sakura Fairway",jp:"\u685C",par:4,intro:"Petals drift over the stream. Gentle to the eye, cruel to the greedy.",spirit:{name:"Shibahime",title:"Spirit of the Turf",form:"sakura"},tee:[0,0],pin:[-9,322],bounds:{x0:-112,x1:118,d0:-42,d1:402},fairway:[[-1,96,13],[4,150,17],[12,205,18],[8,250,16],[-3,290,13]],green:[[-10,322,12],[-3,328,9],[-17,317,7]],greenTilt:[.012,.02],greenBumps:[[-16,326,7,.32],[0,318,6,-.18]],bunkers:[[[-17,214,5],[-21,221,4.4]],[[36,236,5],[33,243,3.6]],[[9,311,4.2],[12,317,3.4]],[[-30,327,4.6],[-28,334,3.2]]],water:{level:-.9,blobs:[[60,176,20],[52,196,15],[70,158,16]],paths:[[[54,200,5],[40,262,3.4],[14,271,3],[-20,266,3.2],[-52,276,3.6],[-108,268,5]]]},hills:[[-52,120,34,5],[44,100,28,4],[-48,220,30,4.5],[62,300,38,7],[-58,330,34,6],[4,356,26,3]],ob:50,rim:15,wind:{angle:1.2,speed:2.4},seed:11},{id:"cliff",name:"Cliffside Tempest",jp:"\u5D50",par:3,intro:"One shot over a hungry sea. The wind here has opinions.",spirit:{name:"Shibahime",title:"Storm Aspect",form:"storm"},tee:[0,0],pin:[9,150],bounds:{x0:-112,x1:118,d0:-62,d1:262},fairway:[[-30,112,7],[-25,128,9],[-14,139,8]],green:[[8,149,12],[1,143,8],[14,156,8]],greenTilt:[-.014,.024],greenBumps:[[2,154,7,.36],[15,146,6,-.16]],bunkers:[[[14,133.5,3.6],[8.5,131.6,3.1]],[[-8,158,3.6],[-6,164,3]],[[25,152,3]]],water:{level:0},land:[{blobs:[[0,-4,15],[-12,-24,26],[18,-30,28],[-46,-44,34],[50,-48,34]],h:22},{blobs:[[8,149,24],[-14,140,18],[-29,120,14],[4,170,17]],h:11},{blobs:[[64,206,12],[72,214,9]],h:15},{blobs:[[-66,96,7]],h:13},{blobs:[[58,96,6]],h:9},{blobs:[[-74,186,11]],h:19},{blobs:[[40,62,3.5]],h:6},{blobs:[[-34,60,3]],h:5}],hills:[[4,172,14,2.6],[-46,-46,26,8],[52,-50,26,7]],ob:400,rim:0,wind:{angle:1.9,speed:5.4},seed:23,rainy:.25},{id:"neon",name:"Neon Shrine",jp:"\u96FB",par:5,intro:"Old gods, new voltage. Two canals guard the last gate.",spirit:{name:"Shibahime",title:"Voltage Aspect",form:"neon"},tee:[0,0],pin:[8,456],bounds:{x0:-118,x1:124,d0:-42,d1:540},fairway:[[-1,100,13],[-8,155,17],[-16,215,17],[-2,288,15],[22,335,17],[27,385,16],[18,418,11]],green:[[8,456,12],[16,461,9],[0,450,8]],greenTilt:[.018,.018],greenBumps:[[12,463,7,.38],[0,456,6,.2]],bunkers:[[[8,208,5],[12,215,4]],[[-38,222,5]],[[2,338,5],[-2,345,4]],[[44,372,4.6]],[[24,446,4.2],[28,452,3.4]],[[-12,462,4.2]]],water:{level:-1,blobs:[[-74,330,18],[-66,350,13]],paths:[[[-116,268,7],[-50,258,5.5],[-6,254,5],[40,246,5.5],[122,252,7]],[[-72,345,6],[-40,410,5],[-8,433,4],[26,434,4],[60,424,5],[122,432,7]]]},hills:[[-54,130,32,5],[50,150,34,6],[-60,200,30,5],[66,320,34,7],[-46,470,30,5],[58,480,34,6],[10,496,26,4]],ob:50,rim:17,wind:{angle:-1,speed:3.6},seed:37,night:!0}];var Xe=Math.PI*2,_t=(n,t=0,e=1)=>n<t?t:n>e?e:n,Ht=(n,t,e)=>n+(t-n)*e,de=(n,t,e)=>{let i=_t((e-n)/(t-n));return i*i*(3-2*i)},It=Math.hypot,zs=(n,t,e,i)=>Ht(n,t,1-Math.exp(-e*i));var jc=n=>1-Math.pow(1-n,3),el=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,xf=n=>1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2);function vn(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+e()*(s-i),e.pick=i=>i[Math.floor(e()*i.length)],e}var Hs=(n=Math.random)=>Math.sqrt(-2*Math.log(1-n()))*Math.cos(Xe*n()),tl=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function ei(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ht(Ht(tl(e,i),tl(e+1,i),a),Ht(tl(e,i+1),tl(e+1,i+1),a),o)*2-1}var il=(n,t)=>ei(n,t)*.6+ei(n*2.1+9,t*2.1)*.28+ei(n*4.3,t*4.3+5)*.12,Fn=n=>Math.round(n*1.09361);var Fx=(n,t,e)=>{let i=_t(.5+.5*(t-n)/e);return Ht(t,n,i)-e*i*(1-i)};function vf(n,t=14){let e=[],i=s=>n[_t(s,0,n.length-1)];for(let s=0;s<n.length-1;s++)for(let r=0;r<t;r++){let a=r/t,o=i(s-1),l=i(s),c=i(s+1),h=i(s+2);e.push([0,1,2].map(u=>.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a*a*a)))}return e.push([...n[n.length-1]]),e}var _f=(n,t,e)=>{let i=1e9;for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=a[0]-r[0],l=a[1]-r[1],c=_t(((t-r[0])*o+(e-r[1])*l)/(o*o+l*l||1)),h=It(t-r[0]-o*c,e-r[1]-l*c)-Ht(r[2],a[2],c);h<i&&(i=h)}return i},nl=(n,t,e,i=5)=>{let s=1e9;for(let r of n)s=Fx(s,It(t-r[0],e-r[1])-r[2],i);return s},Gt=1.5,sl=class{constructor(t){this.hole=t;let e=t.bounds;this.x0=e.x0,this.z0=-e.d1,this.nx=Math.round((e.x1-e.x0)/Gt)+1,this.nz=Math.round((e.d1-e.d0)/Gt)+1;let i=this.nx*this.nz;this.level=t.water.level,this.fair=new Float32Array(i),this.green=new Float32Array(i),this.sand=new Float32Array(i),this.water=new Float32Array(i),this.base=new Float32Array(i),this.h=new Float32Array(i),this.build(),this.pin={x:t.pin[0],z:-t.pin[1]},this.tee={x:t.tee[0],z:-t.tee[1]}}build(){let t=this.hole,e=vf(t.fairway),i=(t.water.paths||[]).map(f=>vf(f));this.fairCurve=e;let s=(f,d)=>Math.max(Math.abs(f-t.tee[0])-4.2,Math.abs(d-t.tee[1])-5.5)-.8,r=t.land,a=this.level,o=t.seed,l=(f,d)=>{let m=il(f*.022+o,d*.022)*2+ei(f*.09,d*.09+o)*.18;for(let v of t.hills){let p=((f-v[0])**2+(d-v[1])**2)/(v[2]*v[2]);p<6&&(m+=v[3]*Math.exp(-p*1.6))}return m},c=(f,d)=>{let m=1e9,v=0;for(let p of r){let g=nl(p.blobs,f,d,9)+ei(f*.14+o,d*.14)*2.2+ei(f*.4,d*.4)*.8;g<m&&(m=g,v=p.h)}return[m,v]},h=(f,d)=>r?c(f,d)[1]+l(f,d)*.55:l(f,d)+1.1,u=[t.pin[0],t.pin[1]];this.greenH=h(u[0],u[1])+.5,this.teeH=h(0,0)+.7;for(let f=0;f<this.nz;f++)for(let d=0;d<this.nx;d++){let m=f*this.nx+d,v=this.x0+d*Gt,p=-(this.z0+f*Gt),g=nl(t.green,v,p,4),_=s(v,p),T=_f(e,v,p)+ei(v*.08,p*.08)*1.2;T=Math.min(T,_);let y=1e9;for(let I of t.bunkers)y=Math.min(y,nl(I,v,p,3.5)+ei(v*.3,p*.3)*.5);y=Math.max(y,1.2-g);let E=1e9,b=-1e9,x;if(r){let[I,U]=c(v,p);b=I,E=-I,x=U+l(v,p)*.55}else{t.water.blobs&&(E=nl(t.water.blobs,v,p,9)+ei(v*.12,p*.12)*1.6);for(let U of i)E=Math.min(E,_f(U,v,p)+ei(v*.16,p*.16)*.7);x=l(v,p)+1.1,x=Ht(x,Math.min(x,1+x*.35),de(12,-4,T));let I=Math.min(T,g,_);x+=de(t.ob-14,t.ob+45,I)*t.rim*(1+ei(v*.03+3,p*.03)*.5),x=Ht(x,a+.45,de(15,1.5,E)),E<1.5&&(x=a+.45-Math.min(2.6,(1.5-E)*.62))}let M=v-u[0],R=p-u[1],A=this.greenH+M*t.greenTilt[0]+R*t.greenTilt[1];for(let I of t.greenBumps)A+=I[3]*Math.exp(-((v-I[0])**2+(p-I[1])**2)/(I[2]*I[2])*1.3);A=Ht(A,this.greenH+M*t.greenTilt[0]*.6+R*t.greenTilt[1]*.6,Math.exp(-(M*M+R*R)/5)),(E>0||r)&&(x=Ht(x,A,de(9,.5,g))),x=Ht(x,this.teeH,de(5,0,_)),y<4&&(x+=.32*Math.exp(-((y-.8)**2)/1.1)-(y<0?Math.min(1,-y*.42):0)),y<1&&E>1.5&&x<a+.2&&(x=a+.2),r&&(x=b>-1?Ht(x,a-7,de(-1,4.5,b)):x),this.fair[m]=T,this.green[m]=g,this.sand[m]=y,this.water[m]=E,this.base[m]=this.h[m]=x}}sample(t,e,i){let s=(e-this.x0)/Gt,r=(i-this.z0)/Gt;s=_t(s,0,this.nx-1.001),r=_t(r,0,this.nz-1.001);let a=s|0,o=r|0,l=s-a,c=r-o,h=o*this.nx+a,u=t[h],f=t[h+1],d=t[h+this.nx],m=t[h+this.nx+1];return l+c<=1?u+(f-u)*l+(d-u)*c:m+(d-m)*(1-l)+(f-m)*(1-c)}bilinear(t,e,i){let s=_t((e-this.x0)/Gt,0,this.nx-1.001),r=_t((i-this.z0)/Gt,0,this.nz-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*this.nx+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+this.nx]*(1-l)+t[h+this.nx+1]*l)*c}height(t,e){return this.sample(this.h,t,e)}grad(t,e,i,s=.6){return i.x=(this.bilinear(this.h,t+s,e)-this.bilinear(this.h,t-s,e))/(2*s),i.z=(this.bilinear(this.h,t,e+s)-this.bilinear(this.h,t,e-s))/(2*s),i}inBounds(t,e){let i=this.hole.bounds;return t<i.x0+4||t>i.x1-4||-e<i.d0+4||-e>i.d1-4?!1:Math.min(this.bilinear(this.fair,t,e),this.bilinear(this.green,t,e))<this.hole.ob}};function yf(n){let t=n.hole,e=vn(t.seed*977),i=[],s=t.bounds,r={sakura:["sakura","sakura","sakura","pine"],cliff:["pine","pine","pine2"],neon:["neon","neon2","neon","bamboo"]}[t.id],a=t.id==="cliff"?900:2600,o=t.id==="cliff"?46:270;for(let l=0;l<a&&i.length<o;l++){let c=e.range(s.x0+3,s.x1-3),h=e.range(s.d0+3,s.d1-3),u=-h,f=n.bilinear(n.fair,c,u),d=n.bilinear(n.green,c,u),m=n.bilinear(n.water,c,u),v=n.bilinear(n.sand,c,u);if(m<3.5||v<4||d<11||f<8.5||Math.abs(c)<9&&h<90&&h>-22||t.id==="cliff"&&Math.abs(c)<14&&h>-28&&h<40||n.height(c,u)<n.level+.5)continue;let p=Math.min(f,d);if(p<18&&e()<.45)continue;let g=e.pick(r),_=e.range(.8,1.25)*(p>45?1.25:1),T=th[g],y=!0;for(let E of i)if(It(E.x-c,E.z-u)<(T.R+E.R)*.72){y=!1;break}y&&i.push({kind:g,x:c,z:u,y:n.height(c,u),s:_,rot:e()*6.28,R:T.R*_,H:T.H*_,tr:T.tr*_,cy:T.cy*_,ch:T.ch*_,grow:1})}return i}var th={sakura:{R:3.5,H:7.4,cy:5.3,ch:2.3,tr:.32},pine:{R:2.3,H:9.2,cy:5.2,ch:3.9,tr:.28},pine2:{R:2.9,H:6.4,cy:4.9,ch:1.4,tr:.3},neon:{R:3.1,H:8.2,cy:6,ch:2.3,tr:.3},neon2:{R:2.3,H:9.6,cy:6.4,ch:3,tr:.28},bamboo:{R:1.5,H:9.5,cy:6.4,ch:3,tr:.5}};var qe={gale:{id:"gale",name:"Gale Shift",key:"1",cost:20,cd:9,dur:9},bunker:{id:"bunker",name:"Bunker Bloom",key:"2",cost:28,cd:8},warp:{id:"warp",name:"Green Warp",key:"3",cost:24,cd:9,dur:5.5},growth:{id:"growth",name:"Overgrowth",key:"4",cost:30,cd:10},tempest:{id:"tempest",name:"Tempest",key:"5",cost:38,cd:24,dur:17}},rl=Object.keys(qe),Ur=class{constructor(t){this.hole=t,this.T=new sl(t),this.trees=yf(this.T),this.dynTrees=[],this.bunkers=[],this.patches=[];let e=t.wind;this.baseWind={x:Math.sin(e.angle)*e.speed,z:-Math.cos(e.angle)*e.speed},this.wind={...this.baseWind},this.gust=null,this.rain=t.rainy||0,this.rainT=0,this.tilt={x:0,z:0},this.tiltGoal={x:0,z:0},this.tiltT=0,this.dirty=null,this.version=0,this.guard=1,this.grid=new Map;for(let i of this.trees)this.index(i);this.greenRect=this.rectOf(this.T.pin.x,this.T.pin.z,30)}index(t){let e=t.R+1;for(let i=Math.floor((t.x-e)/10);i<=Math.floor((t.x+e)/10);i++)for(let s=Math.floor((t.z-e)/10);s<=Math.floor((t.z+e)/10);s++){let r=i*4096+s,a=this.grid.get(r);a||this.grid.set(r,a=[]),a.push(t)}}unindex(t){for(let e of this.grid.values()){let i=e.indexOf(t);i>=0&&e.splice(i,1)}}treesNear(t,e){return this.grid.get(Math.floor(t/10)*4096+Math.floor(e/10))}rectOf(t,e,i){let s=this.T,r=(a,o)=>_t(a,0,o-1);return[r(Math.floor((t-i-s.x0)/Gt),s.nx),r(Math.floor((e-i-s.z0)/Gt),s.nz),r(Math.ceil((t+i-s.x0)/Gt),s.nx),r(Math.ceil((e+i-s.z0)/Gt),s.nz)]}reheight(t){let e=this.T,i=e.pin;for(let s=t[1];s<=t[3];s++)for(let r=t[0];r<=t[2];r++){let a=s*e.nx+r,o=e.x0+r*Gt,l=e.z0+s*Gt,c=e.base[a];for(let h of this.bunkers){let u=It(o-h.x,l-h.z)-h.r*h.grow;u<4&&h.grow>.02&&(c+=h.grow*(.34*Math.exp(-((u-.8)**2)/1.1)-(u<0?Math.min(1,-u*.42):0)))}if(c<e.level+.2&&(c=Math.min(e.base[a],e.level+.2)),this.tilt.x||this.tilt.z){let h=de(9,0,e.green[a]);h>0&&(c+=h*((o-i.x)*this.tilt.x+(l-i.z)*this.tilt.z))}e.h[a]=c}this.dirty=this.dirty?[Math.min(this.dirty[0],t[0]),Math.min(this.dirty[1],t[1]),Math.max(this.dirty[2],t[2]),Math.max(this.dirty[3],t[3])]:[...t]}update(t){let e=this.baseWind.x,i=this.baseWind.z;if(this.gust){this.gust.t-=t;let l=_t(this.gust.t/1.5)*this.guard;e=Ht(e,this.gust.x,l),i=Ht(i,this.gust.z,l),this.gust.t<=0&&(this.gust=null,this.guard=1)}let s=1-Math.exp(-3.5*t);this.wind.x+=(e-this.wind.x)*s,this.wind.z+=(i-this.wind.z)*s,this.rainT>0&&(this.rainT-=t);let r=this.rainT>0?1:this.hole.rainy||0;this.rain+=_t(r-this.rain,-t*.5,t*1.2);for(let l=this.bunkers.length-1;l>=0;l--){let c=this.bunkers[l];c.grow!==c.target&&(c.grow+=_t(c.target-c.grow,-t,t*1.15),this.reheight(this.rectOf(c.x,c.z,c.r+6))),c.target===0&&c.grow<=0&&(this.bunkers.splice(l,1),this.reheight(this.rectOf(c.x,c.z,c.r+6)))}for(let l=this.patches.length-1;l>=0;l--){let c=this.patches[l];c.grow+=_t(c.target-c.grow,-t,t*1.3);for(let h of c.trees)h.grow=c.grow;if(c.target===0&&c.grow<=0){for(let h of c.trees)this.unindex(h),this.dynTrees.splice(this.dynTrees.indexOf(h),1);this.patches.splice(l,1)}}this.tiltT>0&&(this.tiltT-=t,this.tiltT<=0&&(this.tiltGoal={x:0,z:0}));let a=this.tiltGoal.x-this.tilt.x,o=this.tiltGoal.z-this.tilt.z;if(a||o){let l=1-Math.exp(-3.2*t);this.tilt.x+=a*l,this.tilt.z+=o*l,Math.abs(a)+Math.abs(o)<6e-4&&(this.tilt={...this.tiltGoal}),this.reheight(this.greenRect)}}legalSpot(t,e,i,s){for(let r=0;r<25;r++){let a=Math.ceil(r/8)*4.5,o=r%8*.785,l=this.trySpot(t+Math.cos(o)*a,e+Math.sin(o)*a,i,s);if(l)return l}return null}trySpot(t,e,i,s){let r=this.T;for(let o=0;o<40;o++){let l=!1;if(r.bilinear(r.green,t,e)<i+.5){let h=t-r.pin.x,u=e-r.pin.z,f=It(h,u);f<.01&&(h=0,u=1,f=1),t+=h/f*1.2,e+=u/f*1.2,l=!0}if(s){let h=t-s.x,u=e-s.z,f=It(h,u)||1;f<i+7&&(t+=h/f*1.5||1.5,e+=u/f*1.5,l=!0)}if(!l)break}let a=It(t-r.tee.x,e-r.tee.z);return!r.inBounds(t,e)||a<14||r.bilinear(r.water,t,e)<1||r.bilinear(r.green,t,e)<i*.6?null:{x:t,z:e}}gale(t,e,i,s){this.gust={x:t*i,z:e*i,t:s},this.guard=1,this.version++}bloom(t,e,i){for(let a of this.bunkers)if(a.target&&It(a.x-t,a.z-e)<a.r*.8)return a.x=Ht(a.x,t,.4),a.z=Ht(a.z,e,.4),a.r=Math.min(a.r+2,8.5),a.grow=.7,this.reheight(this.rectOf(a.x,a.z,a.r+9)),this.version++,a;let s=this.bunkers.filter(a=>a.target);s.length>=5&&(s[0].target=0);let r={x:t,z:e,r:i,grow:0,target:1};return this.bunkers.push(r),this.version++,r}overgrow(t,e,i,s){let r=this.patches.filter(d=>d.target);r.length>=4&&(r[0].target=0);let a=vn(Math.floor(t*31+e*17)+7),o=this.hole.id==="neon"?"neon":"sakura",l=th[o],c=[],h=4,u=a()*6.28;for(let d=0;d<h;d++){let m=u+d/(h-1)*6.28,v=d===0?0:i*.72,p=t+Math.cos(m)*v,g=e+Math.sin(m)*v;if(this.T.bilinear(this.T.green,p,g)<2||this.T.bilinear(this.T.water,p,g)<1.5||s&&It(p-s.x,g-s.z)<6)continue;let _=a.range(.8,1.15),T={kind:o,x:p,z:g,y:this.T.height(p,g),s:_,rot:a()*6.28,R:l.R*_,H:l.H*_,tr:l.tr*_,cy:l.cy*_,ch:l.ch*_,grow:0,dyn:!0};c.push(T),this.dynTrees.push(T),this.index(T)}let f={x:t,z:e,r:i,grow:0,target:1,trees:c};return this.patches.push(f),this.version++,f}warp(t,e,i,s){this.tiltGoal={x:-t*i,z:-e*i},this.tiltT=s,this.version++}tempest(t){this.rainT=t,this.version++}surface(t,e){let i=this.T;if(i.height(t,e)<i.level-.02)return"water";for(let s of this.bunkers)if(s.grow>.3&&It(t-s.x,e-s.z)<s.r*s.grow)return"sand";if(i.bilinear(i.sand,t,e)<0)return"sand";if(i.bilinear(i.green,t,e)<0)return"green";for(let s of this.patches)if(s.grow>.3&&It(t-s.x,e-s.z)<s.r*s.grow)return"jungle";return i.bilinear(i.fair,t,e)<0?"fairway":"rough"}};var He=1/120,rs=9.81,Fr=.2,Ox=.0034,kx=.0019,Ii={fairway:{e:.36,t:.64,mu:.31,lie:1,disp:1,label:"Fairway"},green:{e:.32,t:.74,mu:.068,lie:1,disp:1,label:"Green"},rough:{e:.22,t:.52,mu:.52,lie:.86,disp:1.5,label:"Rough"},jungle:{e:.12,t:.3,mu:1,lie:.7,disp:2.1,label:"Overgrowth"},sand:{e:.04,t:.2,mu:1.3,lie:.72,disp:1.8,label:"Bunker"},water:{e:0,t:0,mu:9,lie:1,disp:1,label:"Water"}},hi={driver:{id:"driver",name:"Driver",short:"DR",carry:218,loft:15,spin:.35,disp:1.15},iron:{id:"iron",name:"Iron",short:"IR",carry:152,loft:25,spin:.7,disp:.95},wedge:{id:"wedge",name:"Wedge",short:"WG",carry:88,loft:46,spin:1.1,disp:.85},putter:{id:"putter",name:"Putter",short:"PT",carry:0,loft:0,spin:0,disp:1}},al=Object.keys(hi),kn=(n=0,t=0,e=0)=>({x:n,y:t,z:e,vx:0,vy:0,vz:0,mode:"rest",back:0,side:0,t:0,hits:null,bounces:0,windK:1,fell:0}),On={x:0,z:0};function Or(n,t,e){let i=t.T;if(n.t+=He,n.mode==="air"){let s=t.wind.x*n.windK,r=t.wind.z*n.windK,a=n.vx-s,o=n.vy,l=n.vz-r,c=It(a,o,l),h=It(n.vx,n.vz)||1e-6,u=Ox*c*(1+t.rain*.12),f=-u*a,d=-rs-u*o,m=-u*l,v=kx*n.back*c*Math.min(h,60);d+=v*.55;let p=n.side*.085*Math.min(c,45);f+=-n.vz/h*p,m+=n.vx/h*p,n.vx+=f*He,n.vy+=d*He,n.vz+=m*He,n.x+=n.vx*He,n.y+=n.vy*He,n.z+=n.vz*He;let g=t.treesNear(n.x,n.z);if(g&&n.y<60)for(let E of g){if(E.grow<.3)continue;let b=n.x-E.x,x=n.z-E.z,M=b*b+x*x,R=E.R*E.grow;if(M>R*R)continue;let A=n.y-E.y;if(A<E.cy&&M<(E.tr+.12)**2){let U=Math.sqrt(M)||1,L=b/U,O=x/U,G=n.vx*L+n.vz*O;G<0&&(n.vx=(n.vx-1.5*G*L)*.45,n.vz=(n.vz-1.5*G*O)*.45,e&&e("tree",{t:E,trunk:!0}));continue}if(n.hits&&n.hits.includes(E))continue;let I=(A-E.cy*E.grow)/(E.ch*E.grow);if(M/(R*R)+I*I<1){(n.hits||(n.hits=[])).push(E);let U=Math.sin(E.x*12.9+E.z*78.2)*.5,L=n.vx*.3,O=n.vz*.3;n.vx=L-O*U,n.vz=O+L*U,n.vy*=.35,n.side=0,n.back=0,e&&e("tree",{t:E})}}let _=n.x-i.pin.x,T=n.z-i.pin.z,y=i.height(n.x,n.z);if(_*_+T*T<.05&&n.y-y<2.4&&n.y>y&&!n.pinHit&&(n.pinHit=!0,n.vx*=-.12,n.vz*=-.12,n.vy*=.5,e&&e("pin",{})),n.y<=i.level&&y<i.level){n.mode="done",n.result="water",e&&e("splash",{});return}n.y<=y&&Bx(n,t,y,e),i.inBounds(n.x,n.z)||(n.y<=y+.1||n.x<i.x0-30||n.x>i.x0+i.nx*1.5+30||n.y<i.level-1)&&(n.mode="done",n.result=i.height(n.x,n.z)<i.level?"water":"ob",e&&e(n.result==="water"?"splash":"ob",{}))}else if(n.mode==="roll"){let s=Ii[t.surface(n.x,n.z)];i.grad(n.x,n.z,On);let r=It(n.vx,n.vz),a=s===Ii.green,o=1+t.rain*(a?.55:.9),l=s.mu*o,c=-rs*On.x,h=-rs*On.z;n.vx+=c*He,n.vz+=h*He,r=It(n.vx,n.vz);let u=l*rs*He,f=It(c,h);if(r<=u||r<.12&&f<l*rs*1.15){if(f<l*rs*1.15){n.vx=n.vz=n.vy=0,n.mode="done",n.result="rest",n.y=i.height(n.x,n.z),e&&e("stop",{});return}}else n.vx-=n.vx/r*u,n.vz-=n.vz/r*u;let d=n.y;n.x+=n.vx*He,n.z+=n.vz*He;let m=i.height(n.x,n.z),v=(m-d)/He;if(m<d+n.vy*He-.03&&r>2.5){n.mode="air",n.y=d+n.vy*He;return}n.y=m,n.vy=_t(v,-12,12);let p=n.x-i.pin.x,g=n.z-i.pin.z,_=p*p+g*g;if(_<Fr*Fr){r=It(n.vx,n.vz);let T=1-Math.sqrt(_)/Fr;if(r<1.5+T*2.6){n.x=i.pin.x,n.z=i.pin.z,n.vx=n.vz=0,n.mode="done",n.result="cup",e&&e("cup",{});return}if(!n.lip){n.lip=!0;let y=Math.sqrt(_)||1,b=(Math.sign(n.vx*g-n.vz*p)||1)*.5*(1-T*.6),x=Math.cos(b),M=Math.sin(b),R=n.vx;n.vx=(R*x-n.vz*M)*.72,n.vz=(R*M+n.vz*x)*.72,e&&e("lip",{})}}if(m<i.level-.02){n.mode="done",n.result="water",e&&e("splash",{});return}if(!i.inBounds(n.x,n.z)){n.mode="done",n.result="ob",e&&e("ob",{});return}n.t>40&&(n.mode="done",n.result="rest",e&&e("stop",{}))}}function Bx(n,t,e,i){let s=t.T,r=t.surface(n.x,n.z);if(n.y=e,r==="water"){n.mode="done",n.result="water",i&&i("splash",{});return}let a=Ii[r];s.grad(n.x,n.z,On);let o=1/It(On.x,1,On.z),l=-On.x*o,c=o,h=-On.z*o,u=n.vx*l+n.vy*c+n.vz*h,f=-u,d=n.vx-u*l,m=n.vy-u*c,v=n.vz-u*h,p=1-t.rain*.45,g=It(d,v)||1e-6,_=_t(n.back,-1,2)*Math.min(f,14)*(r==="green"?.42:r==="fairway"?.26:.08),T=a.t*p,y=g*T-_;d=d/g*y,v=v/g*y,m*=T;let E=a.e*p*_t(1.15-f*.012,.55,1.1);n.back*=.45,n.side*=.35,n.bounces++;let b=f*E;i&&i("bounce",{surf:r,imp:f,first:n.bounces===1}),b<.9?(n.mode="roll",n.vx=d,n.vz=v,n.vy=0,r==="sand"&&(n.vx*=.3,n.vz*=.3)):(n.vx=d+l*b,n.vy=m+c*b,n.vz=v+h*b),It(n.x-s.pin.x,n.z-s.pin.z)<Fr*1.3&&f<14&&(n.mode="done",n.result="cup",n.x=s.pin.x,n.z=s.pin.z,i&&i("cup",{}))}var Mf={T:{height:()=>0,level:-99,pin:{x:1e5,z:1e5},inBounds:()=>!0,x0:-1e6,nx:1e7},wind:{x:0,z:0},rain:0,treesNear:()=>null,surface:()=>"fairway"};function zx(n,t){let e=kn(0,.01,0),i=n.loft*Math.PI/180;e.vz=-t*Math.cos(i),e.vy=t*Math.sin(i),e.back=n.spin,e.mode="air";for(let s=0;s<2400;s++){let r=e.y;e.t=0;let a=e.vz;if(Hx(e),e.y<=0&&r>0)return-e.z}return-e.z}function Hx(n){let t=Mf.T,e=t.height;t.height=()=>-1e6;let i=t.inBounds;Or(n,Mf,null),t.height=e,t.inBounds=i}var bf={};for(let n of["driver","iron","wedge"]){let t=hi[n],e=[];for(let i=0;i<=110;i+=2)e.push(zx(t,Math.max(i,.5)));bf[n]=e}function Gx(n,t){let e=bf[n];for(let i=1;i<e.length;i++)if(e[i]>=t)return(i-1+(t-e[i-1])/(e[i]-e[i-1]))*2;return 110}var Vx=n=>Math.sqrt(2*Ii.green.mu*rs*Math.max(.02,n));function ol(n,t,e){let i=hi[e.club],s=t.surface(n.x,n.z),r=Ii[s];n.t=0,n.hits=null,n.bounces=0,n.pinHit=!1,n.lip=!1,n.result=null,n.windK=e.windK??1;let a=Math.sin(e.aim),o=-Math.cos(e.aim);if(e.club==="putter"){let f=Vx(e.power*e.range)*1;return n.vx=a*f,n.vz=o*f,n.vy=0,n.back=n.side=0,n.mode="roll",n.y=t.T.height(n.x,n.z),n}let l=r.lie;s==="sand"&&e.club==="wedge"&&(l=.9),e.club==="driver"&&s!=="fairway"&&(l*=.8);let c=Gx(e.club,Math.max(1,i.carry*e.power*l*(e.boost||1))),h=(i.loft+(e.spinY||0)*-2.5)*Math.PI/180;return n.vx=a*c*Math.cos(h),n.vz=o*c*Math.cos(h),n.vy=c*Math.sin(h),n.back=i.spin*(s==="fairway"||s==="green"?1:.55)+(e.spinY||0)*.75,n.side=(e.spinX||0)*.55+(e.curve||0),n.mode="air",n.y=t.T.height(n.x,n.z)+.05,n}function Bn(n,t,e,i,s=26){let r=kn(t.x,t.y,t.z);ol(r,n,e);let a=null,o=r.y,l=0,c=0,h=(u,f)=>{u==="bounce"&&!a&&(a={x:r.x,y:r.y,z:r.z,surf:f.surf}),u==="tree"&&l++};for(;r.mode!=="done"&&r.t<s;)Or(r,n,h),r.y>o&&(o=r.y),i&&c++%6===0&&i.push(r.x,r.y,r.z);return i&&i.push(r.x,r.y,r.z),{b:r,land:a||{x:r.x,y:r.y,z:r.z,surf:"none"},apex:o,tree:l,result:r.result||"rest"}}var Ef={fairway:0,green:0,rough:.28,sand:.5,jungle:.62,water:1.6};function Sf(n,t,e,i){let s=n.T,r=It(t-s.pin.x,e-s.pin.z);if(i==="green")return r<.3?1:1+_t(1-Math.exp(-r/7.5))*.95+r*.008;let a=2+r/175+(r>218?.12:0);return r>12&&r<40&&(a+=.06),a+Ef[i]}function wf(n,t,e){return t.result==="cup"?0:t.result==="water"||t.result==="ob"?2.1+Sf(n,e.x,e.z,"fairway")*.98:Sf(n,t.b.x,t.b.z,n.surface(t.b.x,t.b.z))+(t.tree?.15:0)}var eh=n=>n<5?8:n<12?18:n<24?34:60;function*Af(n,t,e=1){let i=n.T,s=n.surface(t.x,t.z),r=It(t.x-i.pin.x,t.z-i.pin.z),a=Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z));if(s==="green"||s==="fairway"&&r<16){let h=eh(r),u=null,f=_t(2.2/r+.16,.12,.6);for(let d of[0,1]){let m=d?u.shot:{aim:a,power:0},v=d?7:13,p=d?f/6:f;for(let g=0;g<v;g++){let _=m.aim+(g/(v-1)*2-1)*p;for(let T=0;T<9;T++){let y=d?m.power*h+(T-4)*.12*(1+r*.04):r*(.75+T*.085)+.15+T*.09,E=_t(y/h,.01,1.1),b={club:"putter",aim:_,power:E,range:h},x=Bn(n,t,b,null,16),M=It(x.b.x-i.pin.x,x.b.z-i.pin.z),R=x.result==="cup"?-2+Math.abs(y-r*1.12)*.15:M+(x.result==="water"?20:0);(!u||R<u.c)&&(u={shot:b,c:R,r:x})}yield}}return Tf(n,t,u.shot,u)}let o=[],l=Ii[s].lie;for(let h of["driver","iron","wedge"]){let u=hi[h];if(h==="driver"&&s!=="fairway")continue;let f=h==="wedge"&&s==="sand"?.9:l;if(!(h==="wedge"&&r>u.carry*f*2.4))for(let d=-7;d<=7;d++){let m=a+d*.062*(r>60?1:.7),v=new Set([1,.9]);for(let p of[.8,.88,.95,1.02]){let g=r*p/(u.carry*f);g<1.05&&g>.12&&v.add(Math.round(g*50)/50)}r>170&&(v.add(.8),v.add(.7));for(let p of v){let g={club:h,aim:m,power:p,spinY:0},_=Bn(n,t,g);o.push({shot:g,r:_,c:wf(n,_,t)})}yield}}o.sort((h,u)=>h.c-u.c);let c=null;for(let h of o.slice(0,9)){let u=h.c*2;for(let[f,d]of[[.035,0],[-.035,0],[0,.05],[0,-.05],[.02,-.03],[-.02,.03]])u+=wf(n,Bn(n,t,{...h.shot,aim:h.shot.aim+f,power:h.shot.power+d}),t);u/=8,(!c||u<c.s)&&(c={...h,s:u}),yield}return Tf(n,t,c.shot,c)}function Tf(n,t,e){let i=[],s=Bn(n,t,e,i);return{shot:e,path:i,land:s.land,end:{x:s.b.x,y:s.b.y,z:s.b.z},result:s.result,apex:s.apex}}function ih(n,t,e,i,s,r,a=Math.random){let o=n.surface(t.x,t.z),l=hi[e.shot.club],c={...e.shot},h=1+Math.pow(1-i/100,1.3)*2.1+s,u=Ii[o].disp*l.disp;if(c.club==="putter")c.aim+=Hs(a)*.011*h/r,c.power*=1+Hs(a)*.05*h/r;else{let f=Hs(a)*.017*h*u/r;c.aim+=f,c.curve=_t(Hs(a)*.05*h*u/r,-.6,.6),c.power*=1+_t(Hs(a)*.026*h*u/r,-.28,.12)}return c.quality=_t(1-Math.abs((c.power/e.shot.power-1)*6)-Math.abs(c.aim-e.shot.aim)*12,0,1),c}var kr=class{constructor(t={}){this.max=100,this.energy=t.start??60,this.regen=t.regen??3.4,this.cds={};for(let e in qe)this.cds[e]=0}update(t){this.energy=Math.min(this.max,this.energy+this.regen*t);for(let e in this.cds)this.cds[e]=Math.max(0,this.cds[e]-t)}cost(t,e){return Math.round(qe[t].cost*(e&&(t==="bunker"||t==="growth")?1.4:1))}can(t,e){return this.cds[t]<=0&&this.energy>=this.cost(t,e)}spend(t,e){this.energy-=this.cost(t,e),this.cds[t]=qe[t].cd}};function ll(n,t,e){let i=n.T,s=e?e.shot.aim:Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z)),r=Math.cos(s),a=Math.sin(s),o=e?e.end:t,l=1,c=-1e9;for(let h of[1,-1]){let u=0;for(let f of[8,14,20]){let d=o.x+r*h*f,m=o.z+a*h*f;u+=Ef[n.surface(d,m)]+(i.inBounds(d,m)?0:1.6)}u>c&&(c=u,l=h)}return{x:r*l,z:a*l}}function cl(n,t,e){let{target:i,dir:s,avoid:r,power:a=1}=e;if(t==="gale")return n.gale(s.x,s.z,11.5*a,qe.gale.dur),{ok:!0};if(t==="warp")return n.warp(s.x,s.z,.062*a,qe.warp.dur),{ok:!0};if(t==="tempest")return n.tempest(qe.tempest.dur),{ok:!0};let o=t==="bunker"?5.6*Math.sqrt(a):7*Math.sqrt(a),l=n.legalSpot(i.x,i.z,o,r);return l?(t==="bunker"?n.bloom(l.x,l.z,o):n.overgrow(l.x,l.z,o,r),{ok:!0,x:l.x,z:l.z}):{ok:!1}}var Rf={gale:5,bunker:5,warp:6,growth:5,tempest:11},Cf=1.8;function nh(n){let t=n.T.tee;return kn(t.x,n.T.height(t.x,t.z),t.z)}function zi(n,t){return It(t.x-n.T.pin.x,t.z-n.T.pin.z)}function Pf(n,t,e,i,s){let r=It(t.x-n.T.pin.x,t.z-n.T.pin.z),a=zi(n,e);if(e.result==="cup")return{d:14,tag:"cup"};if(e.result==="water")return{d:-24,tag:"water"};if(e.result==="ob")return{d:-24,tag:"ob"};let o=n.surface(e.x,e.z);if(i==="putter")return a<.8?{d:-7,tag:"lipout"}:{d:-_t(8+a*1.6,8,20),tag:"missputt"};if(o==="sand")return{d:-14,tag:"sand"};if(o==="jungle")return{d:-14,tag:"jungle"};if(e.hits&&e.hits.length)return{d:-11,tag:"tree"};if(o==="green")return a<4?{d:11,tag:"pin"}:{d:6,tag:"green"};if(o==="fairway"){let l=s?It(e.x-s.end.x,e.z-s.end.z):0;return a<r*.75&&l<30?{d:5,tag:"fairway"}:{d:-5,tag:"short"}}return{d:-6,tag:"rough"}}Kt.enabled=!1;var hl={sakura:{sun:[.55,.7,.42],shade:"#8c86c9",rim:"#fff3d6",fog:"#f6d3e2",fogNear:170,fogFar:760,skyTop:"#2f7fe0",skyMid:"#8fd0fb",skyLow:"#ffdce8",rough:["#4fae57","#3f9a50"],fair:["#8fdc5e","#7bcf54"],green:["#b9f27c","#a8e870"],fringe:"#69c455",sand:["#ffe9b0","#f2d08a"],rock:["#a89a94","#8c7d80"],shore:"#d9c79a",water:["#2f9fd8","#5cc6ee","#e9fbff"],line:"#2a5a3c",accent:"#ff7fb2",ink:"#2b1d3a"},cliff:{sun:[.55,.6,.35],shade:"#6d7fae",rim:"#ffe7b0",fog:"#b9cbd8",fogNear:120,fogFar:620,skyTop:"#34496b",skyMid:"#7f9cb8",skyLow:"#f3dcae",rough:["#5c9c62","#4b8a5a"],fair:["#8fcf6b","#7fc262"],green:["#b7ea86","#a7de78"],fringe:"#6cb35e",sand:["#fbe6ba","#e6c891"],rock:["#8d8596","#6d6680"],shore:"#8d8596",water:["#1c6a92","#2f8fb0","#eefaff"],line:"#24453f",accent:"#ffd34d",ink:"#1d2036"},neon:{sun:[.5,.72,.3],shade:"#5a4fb0",rim:"#8ff6ff",fog:"#3a2170",fogNear:110,fogFar:640,skyTop:"#0c0830",skyMid:"#33187a",skyLow:"#d23fa4",rough:["#1f5f78","#1a4f6e"],fair:["#2fa58e","#28937f"],green:["#5ff0b0","#4bdc9f"],fringe:"#2f9e92",sand:["#d8b6ff","#a884e6"],rock:["#5a4a96","#41357a"],shore:"#6a4fb8",water:["#1a1f86","#3b3fd0","#5ff4ff"],line:"#0e2747",accent:"#ff4fd8",ink:"#0d0626",neon:1}},Ee=n=>new Wt(n),ie={uTime:{value:0},uSun:{value:new D(0,1,0)},uShade:{value:Ee("#888")},uRim:{value:Ee("#fff")},uFog:{value:Ee("#fff")},uFogN:{value:100},uFogF:{value:600},uRain:{value:0},uFlash:{value:0},uWind:{value:new xt},uNeon:{value:0},uPx:{value:.001}};function If(n){ie.uSun.value.set(...n.sun).normalize(),ie.uShade.value.set(n.shade),ie.uRim.value.set(n.rim),ie.uFog.value.set(n.fog),ie.uFogN.value=n.fogNear,ie.uFogF.value=n.fogFar,ie.uNeon.value=n.neon?1:0}var ii=`
uniform float uTime,uFogN,uFogF,uRain,uFlash,uNeon,uPx; uniform vec3 uSun,uShade,uRim,uFog; uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 wx(vec3 c,float fogD){ // weather + aerial perspective
  float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.72)*vec3(.72,.78,.9),uRain*.75);
  vec3 fc=mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8);
  float f=smoothstep(uFogN*(1.-uRain*.55),uFogF*(1.-uRain*.4),fogD); c=mix(c,fc,f*.92);
  return c+uFlash*vec3(.55,.6,.7);
}`;function $e(n={}){let t={};return n.vc&&(t.VC=1),n.map&&(t.MAP=1),n.sway&&(t.SWAY=1),n.dapple&&(t.DAPPLE=1),n.spec&&(t.SPEC=1),n.grow&&(t.GROW=1),new Me({defines:t,side:n.side??ji,transparent:!!n.transparent,depthWrite:n.depthWrite??!0,uniforms:{...ie,...n.shade?{uShade:{value:Ee(n.shade)}}:{},uCol:{value:Ee(n.color??"#fff")},uEm:{value:n.em??0},uMap:{value:n.map??null},uRimK:{value:n.rim??.35},uAlpha:{value:n.alpha??1},uHit:{value:0}},vertexShader:`${ii}
      varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      #ifdef VC
      attribute vec3 color;
      #endif
      attribute float em;
      void main(){ vUv=uv; vec3 p=position; vec3 n=normal; vC=vec3(1.); vEm=0.;
      #ifdef VC
        vC=color; vEm=em;
      #endif
      mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
        m=modelMatrix*instanceMatrix;
        #ifdef USE_INSTANCING_COLOR
          vC*=instanceColor;
        #endif
      #endif
      vec4 w=m*vec4(p,1.); vN=normalize(mat3(m)*n);
      #ifdef SWAY
        float k=max(0.,position.y-1.)*.012; float ph=dot(w.xz,vec2(.13,.17));
        w.xz+=uWind*k*(.75+.5*sin(uTime*2.1+ph))+vec2(sin(uTime*1.7+ph),cos(uTime*1.3+ph))*k*.8;
      #endif
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ii}
      uniform vec3 uCol;uniform float uEm,uRimK,uAlpha,uHit;uniform sampler2D uMap;varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 V=normalize(cameraPosition-vW); vec3 b=uCol*vC; float a=uAlpha;
      #ifdef MAP
        vec4 t=texture2D(uMap,vUv); b*=t.rgb; a*=t.a; if(a<.02)discard;
      #endif
      float l=dot(N,uSun)*.5+.5;
      #ifdef DAPPLE
        l+=(vn(vW.xz*2.3+vW.y*1.9)-.5)*.34+(vn(vW.zy*5.1+vW.x*2.)-.5)*.14;
      #endif
      float e=max(uEm,vEm);
      float s1=smoothstep(.47,.5,l), s2=smoothstep(.8,.83,l), s0=smoothstep(.2,.24,l);
      vec3 c=mix(b*uShade,b,s1); c=mix(c*mix(vec3(.8,.78,.92),vec3(1.),s0),c,s1); c=mix(c,min(b*1.13+.045,vec3(1.)),s2);
      float rim=smoothstep(.62,.7,1.-max(dot(N,V),0.))*step(.35,l+uNeon*.3); c=mix(c,uRim,rim*uRimK);
      #ifdef SPEC
        vec3 H=normalize(uSun+V); c+=smoothstep(.93,.95,max(dot(N,H),0.))*.55;
      #endif
      c=mix(c,b,clamp(e,0.,1.)); c=mix(c,vec3(1.),uHit);
      vec3 o=wx(c,length(cameraPosition-vW)); o=mix(o,b*(1.+max(0.,e-1.)*.5),clamp(e,0.,1.)*.8);
      gl_FragColor=vec4(o,a); }`})}function Br(n={}){let t={};return n.sway&&(t.SWAY=1),new Me({defines:t,side:ke,uniforms:{...ie,uInk:{value:Ee(n.color??"#2b1d3a")},uW:{value:n.w??2.2},uMax:{value:n.max??.12}},vertexShader:`${ii}
      uniform float uW,uMax;varying vec3 vW;
      void main(){ mat4 m=modelMatrix;
      #ifdef USE_INSTANCING
        m=modelMatrix*instanceMatrix;
      #endif
      vec4 w=m*vec4(position,1.); vec3 n=normalize(mat3(m)*normal);
      #ifdef SWAY
        float k=max(0.,position.y-1.)*.012; float ph=dot(w.xz,vec2(.13,.17));
        w.xz+=uWind*k*(.75+.5*sin(uTime*2.1+ph))+vec2(sin(uTime*1.7+ph),cos(uTime*1.3+ph))*k*.8;
      #endif
      float dist=length(cameraPosition-w.xyz); w.xyz+=n*min(uMax,dist*uPx*uW); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ii} uniform vec3 uInk;varying vec3 vW; void main(){ gl_FragColor=vec4(wx(uInk,length(cameraPosition-vW)),1.); }`})}function rn(n,t,e=2.2,i=.05,s){let r=new Qt(n,t),a=new Qt(n,Br({w:e,max:i,color:s}));return r.add(a),r.userData.ink=a,r}function Si(n){let t=0,e=0,i=[];for(let d of n){let m=d.g,v=d.m||new ne().compose(new D(...d.p||[0,0,0]),new Ve().setFromEuler(new Ji(...d.r||[0,0,0])),typeof d.s=="number"?new D(d.s,d.s,d.s):new D(...d.s||[1,1,1]));if(m=m.clone().applyMatrix4(v),m.index||m.setIndex([...Array(m.attributes.position.count).keys()]),v.determinant()<0){let p=m.index;for(let g=0;g<p.count;g+=3){let _=p.getX(g);p.setX(g,p.getX(g+1)),p.setX(g+1,_)}}i.push([m,Ee(d.c||"#fff"),d.e||0,d.c2?Ee(d.c2):null]),t+=m.attributes.position.count,e+=m.index.count}let s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),l=new Float32Array(t*2),c=new Uint32Array(e),h=0,u=0;for(let[d,m,v,p]of i){let g=d.attributes.position,_=d.attributes.normal;d.computeBoundingBox();let T=d.boundingBox;s.set(g.array,h*3),r.set(_.array,h*3),d.attributes.uv&&l.set(d.attributes.uv.array,h*2);for(let y=0;y<g.count;y++){let E=m;p&&(E=p.clone().lerp(m,(g.getY(y)-T.min.y)/(T.max.y-T.min.y||1))),a[(h+y)*3]=E.r,a[(h+y)*3+1]=E.g,a[(h+y)*3+2]=E.b,o[h+y]=v}for(let y=0;y<d.index.count;y++)c[u+y]=d.index.array[y]+h;h+=g.count,u+=d.index.count}let f=new ye;return f.setAttribute("position",new fe(s,3)),f.setAttribute("normal",new fe(r,3)),f.setAttribute("color",new fe(a,3)),f.setAttribute("em",new fe(o,1)),f.setAttribute("uv",new fe(l,2)),f.setIndex(new fe(c,1)),f}function Gs(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new jn(i);return s.anisotropy=4,s}var as=class{constructor(t,e={}){this.max=t;let i=this.geo=new ye;this.pos=new Float32Array(t*6),this.nxt=new Float32Array(t*6),this.side=new Float32Array(t*2),this.u=new Float32Array(t*2);let s=new Uint16Array((t-1)*6);for(let r=0;r<t;r++)this.side[r*2]=1,this.side[r*2+1]=-1,r<t-1&&s.set([r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2],r*6);i.setAttribute("position",new fe(this.pos,3)),i.setAttribute("nxt",new fe(this.nxt,3)),i.setAttribute("side",new fe(this.side,1)),i.setAttribute("u",new fe(this.u,1)),i.setIndex(new fe(s,1)),this.mat=new Me({transparent:!0,depthWrite:!1,depthTest:e.depthTest??!0,side:xe,blending:e.add?Dn:Ln,uniforms:{...ie,uCol:{value:Ee(e.color||"#fff")},uCol2:{value:Ee(e.color2||e.color||"#fff")},uW:{value:e.w||4},uMin:{value:e.min||.02},uDash:{value:e.dash||0},uA:{value:e.alpha??1},uFade:{value:e.fade?1:0}},vertexShader:`${ii} attribute vec3 nxt;attribute float side,u;uniform float uW,uMin,uFade;varying float vU,vS;
        void main(){ vU=u;vS=side; vec4 a=viewMatrix*vec4(position,1.),b=viewMatrix*vec4(nxt,1.); vec2 d=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z); d=length(d)>1e-6?normalize(d):vec2(1,0);
        float w=max(uMin,-a.z*uPx*uW)*(uFade>.5?mix(.15,1.,u):1.); a.xy+=vec2(-d.y,d.x)*side*w; gl_Position=projectionMatrix*a; }`,fragmentShader:`${ii} uniform vec3 uCol,uCol2;uniform float uDash,uA,uFade;varying float vU,vS;
        void main(){ float a=uA; if(uDash>0.){ float f=fract(vU*uDash-uTime*1.6); a*=smoothstep(0.,.08,f)*(1.-smoothstep(.58,.66,f)); } if(uFade>.5)a*=vU*vU; vec3 c=mix(uCol2,uCol,smoothstep(.35,.6,1.-abs(vS))); a*=smoothstep(1.,.8,abs(vS)); if(a<.01)discard; gl_FragColor=vec4(c,a); }`}),this.mesh=new Qt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.order??5,this.set([])}set(t){let e=Math.min(this.max,t.length/3);if(this.mesh.visible=e>1,e<2)return;let i=t.length/3-e;for(let s=0;s<e;s++){let r=(s+i)*3,a=Math.min(s+1,e-1)+i,o=a*3;for(let l=0;l<2;l++){let c=s*6+l*3;this.pos[c]=t[r],this.pos[c+1]=t[r+1],this.pos[c+2]=t[r+2],s<e-1?(this.nxt[c]=t[o],this.nxt[c+1]=t[o+1],this.nxt[c+2]=t[o+2]):(this.nxt[c]=2*t[r]-t[r-3],this.nxt[c+1]=2*t[r+1]-t[r-2],this.nxt[c+2]=2*t[r+2]-t[r-1]),this.u[s*2+l]=s/(e-1)}}this.geo.setDrawRange(0,(e-1)*6);for(let s of["position","nxt","u"])this.geo.attributes[s].needsUpdate=!0}};function sh(n,t,e,i,s,r,a,o,l){let c=[],h=16+Math.floor(s/26);for(let f=0;f<h;f++){let d=t()*2-1,m=Math.sqrt(Math.max(0,1-d*d));c.push([e+d*s*.5,i-t()*r*m*.82,(.13+.15*t())*r*(.55+m*.8)])}let u=(f,d,m,v)=>{n.fillStyle=f,n.beginPath();for(let p of c)n.moveTo(p[0]+d*p[2]+p[2]*v,p[1]+m*p[2]),n.arc(p[0]+d*p[2],p[1]+m*p[2],p[2]*v,0,Xe);n.fill()};n.save(),n.beginPath(),n.rect(e-s,i-r*2.2,s*2,r*2.2+r*.08),n.clip(),u(l,0,0,1),u(o,-.12,-.16,.86),u(a,-.24,-.32,.64),n.restore()}var rh=(n,t,e,i,s,r,a,o)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,o);let l=[t()*9,t()*9,t()*9];for(let c=0;c<=e;c+=6){let h=c/e*Xe;n.lineTo(c,i-s*(.5+.3*Math.sin(h*a+l[0])+.22*Math.sin(h*a*2+l[1])+.1*Math.sin(h*a*5+l[2])+.03*Math.sin(h*a*17)))}n.lineTo(e,o),n.fill()};function Wx(n,t,e,i){let s=vn(n.length*91+5),r=i*.88;if(n==="sakura"){for(let m=0;m<13;m++){let v=(m+.15+s()*.5)/13*e,p=s.range(70,210);sh(t,s,v,r-s.range(20,120),p*s.range(1.7,2.7),p,"#ffffff","#f6e6fb","#c7c6f0")}let a=e*.545,o=r+20,l=300,c=520,h=m=>{for(let v=0;v<=20;v++){let p=v/20;t.lineTo(a+m*(34+c*Math.pow(p,1.55)),o-l*(1-p))}};t.fillStyle="#7f92d8",t.beginPath(),t.moveTo(a-34,o-l),h(-1),t.lineTo(a+34+c,o);for(let m=20;m>=0;m--){let v=m/20;t.lineTo(a+34+c*Math.pow(v,1.55),o-l*(1-v))}t.fill(),t.fillStyle="#6b7bc8",t.beginPath(),t.moveTo(a+6,o-l);for(let m=0;m<=20;m++){let v=m/20;t.lineTo(a+34+c*Math.pow(v,1.55),o-l*(1-v))}t.lineTo(a+120,o),t.lineTo(a+46,o-l*.55),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(a-34,o-l);let u=[-.34,-.2,-.27,-.13,-.24,-.1,-.2,-.16,-.3];t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66);for(let m=0;m<u.length;m++){let v=1-(m+.5)/u.length;t.lineTo(a-125+250*v,o-l*(1+u[m]*1.05))}t.lineTo(a-34-c*Math.pow(.32,1.55),o-l*.68),t.fill(),t.fillStyle="#d5dcfa",t.beginPath(),t.moveTo(a+8,o-l),t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66),t.lineTo(a+90,o-l*.8),t.lineTo(a+40,o-l*.78),t.fill(),rh(t,s,e,r+6,95,"#a7b6ea",7,i),rh(t,s,e,r+26,80,"#86b7c8",9,i),rh(t,s,e,r+52,74,"#6db88f",12,i);let f=e*.41,d=r+6;t.fillStyle="#c4527a";for(let m=0;m<5;m++){let v=74-m*10,p=d-m*26;t.fillRect(f-v*.27,p-20,v*.54,22),t.beginPath(),t.moveTo(f-v*.62,p-14),t.quadraticCurveTo(f-v*.3,p-20,f-v*.2,p-32),t.lineTo(f+v*.2,p-32),t.quadraticCurveTo(f+v*.3,p-20,f+v*.62,p-14),t.fill()}t.fillRect(f-2,d-160,4,40)}else if(n==="cliff"){for(let a=0;a<3;a++)for(let o=0;o<15;o++){let l=(o+s())/15*e,c=s.range(90,190);sh(t,s,l,r-470+a*165+s.range(-30,30),c*s.range(2.2,3.6),c,["#8b9dbb","#a9b8cc","#f2dfc0"][a],["#6b7da0","#8c9fbb","#cdbfb8"][a],["#4a5a7e","#6d80a2","#98a0b4"][a])}t.fillStyle="rgba(255,238,190,.55)";for(let a=0;a<9;a++){let o=e*(.42+a*.021),l=s.range(8,26);t.beginPath(),t.moveTo(o,r-250),t.lineTo(o+l,r-250),t.lineTo(o+l*2-60,r+8),t.lineTo(o-80,r+8),t.globalAlpha=.3,t.fill(),t.globalAlpha=1}for(let a=0;a<10;a++){let o=s()*e,l=s.range(30,110),c=s.range(24,90);t.fillStyle="#7f93ad",t.beginPath(),t.moveTo(o-l,r+10),t.lineTo(o-l*.6,r-c*.8),t.lineTo(o-l*.1,r-c),t.lineTo(o+l*.5,r-c*.7),t.lineTo(o+l,r+10),t.fill()}}else{for(let f=0;f<700;f++){t.fillStyle=`rgba(255,${200+s()*55|0},255,${.3+s()*.7})`;let d=s()<.05?3.4:s.range(1,2);t.fillRect(s()*e,s()*r*.9,d,d)}let a=e*.6,o=r-430,l=135,c=t.createRadialGradient(a,o,l*.9,a,o,l*2.2);c.addColorStop(0,"rgba(255,170,240,.55)"),c.addColorStop(1,"rgba(255,120,240,0)"),t.fillStyle=c,t.fillRect(a-400,o-400,800,800),t.fillStyle="#fff1fb",t.beginPath(),t.arc(a,o,l,0,Xe),t.fill(),t.fillStyle="#f5c6ee";for(let[f,d,m]of[[-50,-30,34],[40,50,26],[30,-60,18],[-20,70,20],[80,-8,14]])t.beginPath(),t.arc(a+f,o+d,m,0,Xe),t.fill();for(let f=0;f<9;f++){let d=s.range(40,90);sh(t,s,(f+s())/9*e,r-s.range(90,260),d*4,d,"#8a49c9","#6433ab","#43218a")}for(let f=0;f<3;f++)for(let d=-20;d<e;){let m=s.range(34,92),v=s.range(50,230-f*40),p=r+50;t.fillStyle=["#3d1f86","#2a1568","#190c48"][f],t.fillRect(d,p-v,m,v),s()<.3&&t.fillRect(d+m/2-2,p-v-40,4,40);for(let g=p-v+8;g<p-8;g+=11)for(let _=d+5;_<d+m-6;_+=9)s()<.33&&(t.fillStyle=s.pick(["#ffd76b","#5ff4ff","#ff7fe0","#ffd76b"]),t.globalAlpha=.35+f*.3,t.fillRect(_,g,4,5),t.globalAlpha=1);s()<.2&&(t.fillStyle=s.pick(["#ff4fd8","#39f0ff","#ffe14f"]),t.fillRect(d+6,p-v+10,9,Math.min(v-20,70))),d+=m+s.range(-4,14)}let h=e*.44,u=r+30;t.strokeStyle="#ff5fc8",t.lineWidth=9,t.shadowColor="#ff2fc0",t.shadowBlur=26,t.beginPath(),t.moveTo(h-70,u),t.lineTo(h-60,u-190),t.moveTo(h+70,u),t.lineTo(h+60,u-190),t.moveTo(h-86,u-140),t.lineTo(h+86,u-140),t.moveTo(h-112,u-200),t.quadraticCurveTo(h,u-182,h+112,u-200),t.stroke(),t.shadowBlur=0}}function Lf(n,t){let e=Gs(4096,1024,(r,a,o)=>Wx(n,r,a,o));e.wrapS=Ts,e.generateMipmaps=!1,e.minFilter=Oe;let i=new Me({side:ke,depthWrite:!1,uniforms:{...ie,uTex:{value:e},a:{value:Ee(t.skyTop)},b:{value:Ee(t.skyMid)},c:{value:Ee(t.skyLow)},uDrift:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`${ii} uniform sampler2D uTex;uniform vec3 a,b,c;uniform float uDrift;varying vec3 vP;
      void main(){ vec3 d=normalize(vP); float y=d.y; vec3 k=mix(c,b,smoothstep(-.01,.2,y)); k=mix(k,a,smoothstep(.15,.75,y));
      float u=atan(d.x,-d.z)/3.14159+.5; float v=(y+.09)/.75; 
      vec4 t=texture2D(uTex,vec2(u+uTime*uDrift*step(.24,v),clamp(v,.001,.999))); t.a*=1.-smoothstep(.9,1.,v); k=mix(k,t.rgb,t.a);
      k=mix(k,mix(vec3(dot(k,vec3(.33))),k,.45)*vec3(.5,.56,.68),uRain*.72); if(y<0.)k=mix(k,mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8),smoothstep(0.,-.06,y));
      gl_FragColor=vec4(k+uFlash*vec3(.6,.65,.75),1.); }`});e.premultiplyAlpha=!1;let s=new Qt(new we(10,48,32),i);return s.frustumCulled=!1,s.renderOrder=-10,s}var dl=(n,t,e)=>new D(n,t,e),ui=(n,t,e,i=8)=>new We(n,t,e,i),oi=(n,t,e)=>new Ri(n,t,e);function Xx(n,t,e){let i=n.nx*n.nz,s=new Uint16Array(i*4),r=Mr.toHalfFloat;for(let c=0;c<i;c++)s[c*4]=r(_t(n.fair[c],-90,200)),s[c*4+1]=r(_t(n.green[c],-90,200)),s[c*4+2]=r(_t(n.sand[c],-90,200)),s[c*4+3]=r(_t(n.water[c],-90,200));let a=new Kn(s,n.nx,n.nz,bi,Mi);a.minFilter=a.magFilter=Oe,a.needsUpdate=!0;let o=c=>({value:Ee(c)}),l=c=>({value:Array.from({length:c},()=>new oe(0,0,0,0))});return new Me({defines:t.neon?{NEON:1}:{},uniforms:{...ie,uSdf:{value:a},uShad:{value:e},uOrg:{value:new oe(n.x0,n.z0,(n.nx-1)*Gt,(n.nz-1)*Gt)},uRes:{value:new xt(n.nx,n.nz)},cR1:o(t.rough[0]),cR2:o(t.rough[1]),cF1:o(t.fair[0]),cF2:o(t.fair[1]),cG1:o(t.green[0]),cG2:o(t.green[1]),cFr:o(t.fringe),cS1:o(t.sand[0]),cS2:o(t.sand[1]),cK1:o(t.rock[0]),cK2:o(t.rock[1]),cSh:o(t.shore),cL:o(t.line),cA:o(t.accent),uBk:l(8),uPt:l(6),uDc:l(4),uDcC:{value:Array.from({length:4},()=>new oe(1,1,1,0))},uOb:{value:n.hole.ob},uLevel:{value:n.level},uGrid:{value:0},uPin:{value:new xt(n.pin.x,n.pin.z)}},vertexShader:`${ii} varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${ii}
      uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes,uPin;uniform vec3 cR1,cR2,cF1,cF2,cG1,cG2,cFr,cS1,cS2,cK1,cK2,cSh,cL,cA;uniform vec4 uBk[8],uPt[6],uDc[4],uDcC[4];uniform float uOb,uLevel,uGrid;varying vec3 vW,vN;
      float edge(float s,float w){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(w-f,w+f,abs(s)); }
      float fill(float s){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(-f,f,s); }
      void main(){ vec2 p=vW.xz; vec2 uv=((p-uOrg.xy)/uOrg.zw*(uRes-1.)+.5)/uRes; vec4 s=texture2D(uSdf,uv); vec3 N=normalize(vN); float dist=length(cameraPosition-vW);
      float nearK=1.-smoothstep(25.,70.,dist);
      float n1=vn(p*.07),n2=vn(p*.5+7.);
      // rough: painterly tone patches + tufts
      vec3 c=mix(cR1,cR2,smoothstep(.48,.52,n1+(n2-.5)*.25)); c=mix(c,cR1*1.12,smoothstep(.78,.8,vn(p*.21+3.))*.6);
      { vec2 q=p*1.15; vec2 i=floor(q),f=fract(q)-.5; float r=h21(i); f+=(vec2(r,h21(i+4.))-.5)*.5; float bl=smoothstep(.055,.02,abs(abs(f.x)-(f.y+.16)*.42))*step(-.16,f.y)*step(f.y,.18*r+.06); c=mix(c,mix(cL,cR1*1.3,step(.45,r)),bl*.55*nearK); }
      // sculpted relief: exaggerate slope for a cel read
      float relief=dot(normalize(vec3(N.x*2.2,N.y,N.z*2.2)),uSun)*.5+.5;
      float g=s.g,fw=s.r;
      // overgrowth patches
      float pt=1e3; for(int i=0;i<6;i++){ vec4 b=uPt[i]; if(b.w>.01)pt=min(pt,length(p-b.xy)-b.z*b.w+(n2-.5)*2.2); }
      // fairway stripes
      float st=step(.5,fract((p.y+p.x*.45)/15.)); vec3 fc=mix(cF1,cF2,st); fc*=1.+(vn(p*2.7)-.5)*.05*nearK;
      float ff=fill(fw); c=mix(c,fc,ff); c=mix(c,cL,edge(fw,.09)*.75*(1.-smoothstep(90.,260.,dist)));
      vec3 jc=mix(cR2*.74,cR1*.8,step(.5,vn(p*1.6))); c=mix(c,jc,fill(pt)); c=mix(c,cL*.7,edge(pt,.12)*step(pt,50.));
      // fringe + green
      c=mix(c,cFr,fill(g-1.7)); vec2 ck=floor((p+vec2(p.y,-p.x)*.35)/2.6); vec3 gc=mix(cG1,cG2,mod(ck.x+ck.y,2.)); c=mix(c,gc,fill(g)); c=mix(c,cL,edge(g,.06)*.6); c=mix(c,vec3(1.),edge(g-.12,.035)*.45);
      // sand (static + summoned)
      float sd=s.b, wob=(vn(p*.9)-.5)*1.1; float bg=0.; for(int i=0;i<8;i++){ vec4 b=uBk[i]; if(b.w>.01){ float q=length(p-b.xy)-b.z*b.w+wob*b.w*.5; if(q<sd){sd=q;bg=b.w;} } }
      float sf=fill(sd); vec3 sc=mix(cS1,cS2,smoothstep(.55,.6,sin((p.x*.8+p.y*1.4+sin(p.x*.9)*.8)*2.6)*.5+.5)*.55*smoothstep(0.,-1.6,sd)*(1.-smoothstep(40.,120.,dist)));
      float lip=dot(N.xz,uSun.xz); sc=mix(sc,cS2*uShade*1.15,fill(sd+.55)<.5&&lip>.0?1.:0.); c=mix(c,sc,sf); c=mix(c,cL,edge(sd,.11)*.85*step(sd,20.));
      // shore + rock
      float wet=smoothstep(uLevel+.42,uLevel+.3,vW.y); c=mix(c,cSh,wet*(1.-sf)); c=mix(c,cL,edge(vW.y-uLevel-.36,.05)*.5*(1.-sf)*(1.-smoothstep(60.,140.,dist)));
      float rk=smoothstep(.76,.72,N.y+(n2-.5)*.16); vec3 kc=mix(cK1,cK2,smoothstep(.45,.55,fract(vW.y*.27+vn(p*.3)*1.1))); kc=mix(kc,cL,edge(fract(vW.y*.27+vn(p*.3)*1.1)-.5,.035)*.6); c=mix(c,kc,rk);
      c=mix(c,cSh*.6,smoothstep(uLevel,uLevel-1.2,vW.y));
      // out-of-bounds paint
      float ob=min(fw,g)-uOb; c=mix(c,vec3(1.),edge(ob,.16)*step(.35,fract((p.x+p.y)*.16))*.85); c=mix(c,c*.86,step(0.,ob));
      // light
      float l=dot(N,uSun)*.5+.5; float lit=smoothstep(.55,.58,mix(l,relief,.65)+(n2-.5)*.05);
      float ts=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).r; float sh=smoothstep(.44,.56,ts+(vn(p*2.2)-.5)*.16);
      for(int i=0;i<6;i++){ vec4 b=uPt[i]; if(b.w>.01){ vec2 o=p-b.xy+uSun.xz/uSun.y*4.5; sh=max(sh,fill(length(o)-b.z*.72*b.w+(n2-.5)*2.)); } }
      c=mix(c*mix(vec3(1.),uShade,.62),c,lit); c=mix(c,c*mix(vec3(1.),uShade,.7),sh*mix(.55,1.,lit));
      #ifdef NEON
        c=mix(c,vec3(1.,.42,.88),edge(fw,.1)*.9); c+=vec3(.9,.2,.75)*exp(-abs(fw)*1.5)*.32*step(fw,30.); c=mix(c,vec3(.55,1.,.95),edge(g,.1)); c+=vec3(.2,.9,.9)*exp(-abs(g)*1.1)*.3;
        vec2 gr=abs(fract(p/12.)-.5); float gl=1.-smoothstep(0.,fwidth(p.x/12.)*1.4+.004,min(gr.x,gr.y)); c+=vec3(.1,.55,.75)*gl*.32*step(1.,min(fw,g))*(1.-rk);
        c+=vec3(1.,.5,.95)*edge(sd,.12)*.7*step(sd,20.);
      #endif
      // rain sheen
      float pd=smoothstep(.6,.64,vn(p*.33+20.))*uRain*step(.9,N.y)*(1.-sf); c=mix(c,mix(uFog,vec3(1.),.3),pd*.22);
      vec3 o=wx(c,dist);
      // green slope flow (putting aid)
      if(uGrid>.01&&g<.5){ vec2 q=p/1.1; vec2 id=floor(q),f=fract(q)-.5; float sl=length(N.xz); vec2 dr=sl>1e-4?N.xz/sl:vec2(0,1); float al=dot(f,dr),ac=dot(f,vec2(-dr.y,dr.x)); float ph=fract(uTime*(.25+sl*14.)+h21(id)); float a=(1.-smoothstep(.035,.06,abs(ac)))*smoothstep(.2,.0,abs(al-(ph-.5)*.6))*smoothstep(.004,.012,sl)*sin(ph*3.14159); vec3 hc=mix(vec3(.55,1.,1.),vec3(1.,.35,.25),smoothstep(.015,.06,sl)); o=mix(o,hc,a*uGrid*.95); }
      // target decals
      for(int i=0;i<4;i++){ vec4 d=uDc[i],k=uDcC[i]; if(k.w<.01)continue; vec2 q=p-d.xy; float r=length(q),R=d.z; if(r>R*1.7)continue; float an=atan(q.y,q.x);
        float ring=edge(r-R,max(.1,R*.045)),ds=step(.3,fract(an*1.27324*1.+uTime*.35)); float in_=edge(r-R*.55,max(.05,R*.022)); float pul=fract(uTime*.8); float pr=edge(r-R*pul,max(.05,R*.03))*(1.-pul);
        float cr=(step(abs(q.x),R*.03)+step(abs(q.y),R*.03))*step(R*.8,r)*step(r,R*1.35); float a=d.w<.5?max(max(ring*ds,in_*.7),pr*.8):max(ring,max(cr,in_*ds)); a=max(a,step(r,R)*.13); o=mix(o,k.rgb,clamp(a,0.,1.)*k.w); }
      gl_FragColor=vec4(o,1.); }`})}function qx(n,t,e,i){let s=r=>({value:Ee(r)});return new Me({transparent:!0,depthWrite:!!i,uniforms:{...ie,uSdf:{value:e},uOrg:{value:new oe(n.x0,n.z0,(n.nx-1)*Gt,(n.nz-1)*Gt)},uRes:{value:new xt(n.nx,n.nz)},a:s(t.water[0]),b:s(t.water[1]),f:s(t.water[2]),uSea:{value:i?1:0},uRp:{value:Array.from({length:4},()=>new oe(0,0,-9,0))}},vertexShader:`${ii} uniform float uSea; varying vec3 vW; varying float vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=0.; if(uSea>.5){ vH=sin(w.x*.09+uTime*1.1)*.35+sin(w.z*.13-uTime*1.4+w.x*.05)*.3; w.y+=vH*(1.+uRain); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ii} uniform sampler2D uSdf;uniform vec4 uOrg;uniform vec2 uRes;uniform vec3 a,b,f;uniform float uSea;uniform vec4 uRp[4];varying vec3 vW;varying float vH;
      vec2 cell(vec2 p){ vec2 i=floor(p),q=fract(p); float m=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h21(i+o); vec2 r=o+.5+.42*sin(uTime*.7+6.28*vec2(h,h21(i+o+9.)))-q; float d=dot(r,r); if(d<m){m2=m;m=d;}else if(d<m2)m2=d; } return vec2(sqrt(m),sqrt(m2)); }
      void main(){ vec2 p=vW.xz; vec2 q=(p-uOrg.xy)/uOrg.zw; float w=-40.; vec2 cq=clamp(q,0.,1.); w=texture2D(uSdf,(cq*(uRes-1.)+.5)/uRes).a; float outk=length((q-cq)*uOrg.zw); w-=outk;
      float dist=length(cameraPosition-vW); float sc=uSea>.5?.16:.42; vec2 d=cell(p*sc+uWind*uTime*.03*0.+vec2(uTime*.06,uTime*.09)); float ln=1.-smoothstep(.05,.09,d.y-d.x);
      float k=smoothstep(.45,.5,vn(p*.06+uTime*.05)); vec3 c=mix(a,b,k*.55); c=mix(c,b*1.12,(1.-smoothstep(.2,.24,d.x))*.5*(1.-smoothstep(80.,220.,dist))); c=mix(c,f,ln*(.55-.3*uNeon)*(1.-smoothstep(90.,300.,dist)));
      c=mix(c,b*1.15,smoothstep(.3,.5,vH)*.5);
      // shore foam: breathing bands
      float s=-w+(vn(p*.8+uTime*.3)-.5)*1.1; float fo=1.-smoothstep(1.,1.15,s-1.+sin(uTime*1.3+p.x*.1)*.25); float bd=1.-smoothstep(.12,.2,abs(s-3.2-sin(uTime*.9+p.y*.1)*.6)); c=mix(c,f,clamp(fo+bd*.7,0.,1.)*mix(.92,.6,uNeon));
      if(uSea>.5){ float s3=1.-smoothstep(.2,.34,abs(s-6.5-sin(uTime*.7)*1.2)); c=mix(c,f,s3*.45); }
      for(int i=0;i<4;i++){ float t=uTime-uRp[i].z; if(t<0.||t>3.)continue; float r=length(p-uRp[i].xy); for(int j=0;j<3;j++){ float R=t*3.4-float(j)*1.1; if(R>0.)c=mix(c,f,(1.-smoothstep(.08,.16,abs(r-R)))*(1.-t/3.)); } }
      vec2 rq=p*1.4; vec2 ri=floor(rq); float rt=fract(uTime*1.3+h21(ri)); c=mix(c,f,(1.-smoothstep(.03,.07,abs(length(fract(rq)-.5)-rt*.45)))*uRain*(1.-rt)*(1.-smoothstep(30.,90.,dist)));
      gl_FragColor=vec4(wx(c,dist),uSea>.5?1.:.93); }`})}function ah(n,t,e,i=.16){let s=new Cs(n,t),r=s.attributes.position,a=s.attributes.normal;for(let o=0;o<r.count;o++){let l=r.getX(o)/n,c=r.getY(o)/n,h=r.getZ(o)/n,u=1+i*(ei(l*2.6+e,c*2.6+h*1.9)+.5*ei(h*5+e,l*5+c*4));r.setXYZ(o,r.getX(o)*u,r.getY(o)*u*(c<-.2?.72:1),r.getZ(o)*u),a.setXYZ(o,l,c,h)}return s}function zn(n,t,e,i=7){let s=new Rn(n.map(o=>dl(...o))),r=new vr(s,8,1,i,!1),a=r.attributes.position;for(let o=0;o<=8;o++){let l=s.getPointAt(o/8),c=Ht(t,e,o/8);for(let h=0;h<=i;h++){let u=o*(i+1)+h;a.setXYZ(u,l.x+(a.getX(u)-l.x)*c,l.y+(a.getY(u)-l.y)*c,l.z+(a.getZ(u)-l.z)*c)}}return r}function $x(n,t){let e=t?3:1,i=[];if(n==="sakura"||n==="neon"){let s=n==="neon",r=s?"#2c1b66":"#6b4550",a=s?"#5a3fc0":"#8c5f62",o=s?[["#ff62d6","#9b2fd0"],["#ff8be6","#b23be0"],["#c95cff","#6a2bc4"]]:[["#ffb9d6","#f07fb0"],["#ffd0e3","#f594bf"],["#ff9fc8","#e36fa6"]];i.push({g:zn([[0,-.4,0],[.18,1.3,.05],[-.12,2.7,0],[.1,4.4,.1]],.42,.2),c:a,c2:r}),t&&(i.push({g:zn([[0,2.2,0],[1.1,3.2,.3],[2,4.4,.5]],.19,.08,5),c:a}),i.push({g:zn([[-.05,2.5,0],[-1,3.5,-.5],[-1.9,4.6,-.7]],.17,.08,5),c:a}));let l=[[0,5.9,0,2.05,0],[1.95,5,.6,1.5,1],[-1.85,5.2,-.6,1.55,2],[.3,4.9,1.75,1.4,1],[-.4,5.1,-1.8,1.45,0]];for(let[c,h,u,f,d]of t?l:l.slice(0,3))i.push({g:ah(f,e,c*3+h),p:[c,h,u],c:o[d][0],c2:o[d][1],e:s?.42:0})}else if(n==="pine"){i.push({g:zn([[0,-.4,0],[.05,2,0],[0,7,0]],.32,.1),c:"#7a5444",c2:"#5c3c38"});for(let s=0;s<4;s++){let r=new xi(2.4-s*.48,2.9-s*.2,t?14:7,t?2:1),a=r.attributes.position;if(t)for(let o=0;o<a.count;o++){let l=Math.atan2(a.getZ(o),a.getX(o)),c=1+.13*Math.sin(l*7+s*2);a.getY(o)<1.2&&a.setXYZ(o,a.getX(o)*c,a.getY(o)-.12*Math.sin(l*7+s),a.getZ(o)*c)}i.push({g:r,p:[0,2.9+s*1.65,0],r:[0,s,0],c:"#4fa873",c2:"#256b5c"})}}else if(n==="pine2"){i.push({g:zn([[0,-.4,0],[.5,1.6,.1],[-.2,3.2,0],[.7,5,0]],.36,.14),c:"#8a6150",c2:"#5f4240"}),t&&i.push({g:zn([[0,2.9,0],[-1,3.6,.3],[-1.9,4,.4]],.16,.08,5),c:"#7a5444"});for(let[s,r,a,o]of[[.9,5.4,0,1.75],[-1.7,4.3,.4,1.3],[1.9,4.3,-.7,1.15],[.1,4.7,1.3,1.1]])i.push({g:ah(o,e,s+r),p:[s,r,a],s:[1.15,.46,1.05],c:"#5fae72",c2:"#2c7362"})}else if(n==="neon2"){i.push({g:zn([[0,-.4,0],[0,3,0],[0,7,0]],.3,.1),c:"#3a2690"});for(let s=0;s<4;s++)i.push({g:new xi(2.1-s*.42,2.8,6),p:[0,4+s*1.6,0],r:[0,s*.5,0],c:"#45e6e0",c2:"#2a55c8",e:.35})}else for(let s=0;s<5;s++){let r=s*1.256,a=Math.cos(r)*.55,o=Math.sin(r)*.55,l=8+s%3;i.push({g:zn([[a,-.3,o],[a*1.2,l*.5,o*1.2],[a*2.4,l,o*2.4]],.12,.07,5),c:"#7dffb0",c2:"#22a07c",e:.45}),i.push({g:ah(.85,t?2:1,s),p:[a*2.3,l-.6,o*2.3],s:[1,1.5,1],c:"#5dffc0",c2:"#1a9c8c",e:.3})}return Si(i)}var ul={},zr=(n,t)=>{var e;return ul[e=n+t]||(ul[e]=$x(n,t))},Df=new ne,Yx=new Ve,Zx=dl(0,1,0),Jx=dl(1,1,1),Kx=dl(0,0,0),Vs=(n,t,e,i,s,r,a,o=a)=>{Df.compose(Kx.set(e,i,s),Yx.setFromAxisAngle(Zx,r),Jx.set(a,o,a)),n.setMatrixAt(t,Df)};function Hr(n,t=1){let e=n?"#ff4fd8":"#e8483f",i=n?"#3df6ff":"#3a2438",s=n?1:0;return Si([{g:ui(.3,.36,7,12),p:[-3.4,3.5,0],r:[0,0,-.045],c:e,e:s},{g:ui(.3,.36,7,12),p:[3.4,3.5,0],r:[0,0,.045],c:e,e:s},{g:ui(.46,.5,.8,12),p:[-3.56,.3,0],c:i,e:s},{g:ui(.46,.5,.8,12),p:[3.56,.3,0],c:i,e:s},{g:oi(8,.42,.4),p:[0,5.5,0],c:e,e:s},{g:oi(9.2,.45,.6),p:[0,7,0],c:e,e:s},{g:oi(4.8,.34,.8),p:[-2.45,7.5,0],r:[0,0,-.07],c:i,e:s*.8},{g:oi(4.8,.34,.8),p:[2.45,7.5,0],r:[0,0,.07],c:i,e:s*.8},{g:oi(.7,1.1,.3),p:[0,6.25,0],c:i,e:s}].map(r=>({...r,p:r.p.map(a=>a*t),s:t})))}function oh(n){let t=n?"#4a3aa0":"#b9b3bd",e=n?"#5ff4ff":"#ffe08a";return Si([{g:ui(.4,.5,.3,6),p:[0,.15,0],c:t},{g:ui(.16,.2,1.1,8),p:[0,.8,0],c:t},{g:ui(.42,.3,.2,6),p:[0,1.4,0],c:t},{g:ui(.26,.26,.45,6),p:[0,1.7,0],c:e,e:1},{g:ui(.06,.62,.4,6),p:[0,2.1,0],c:t},{g:new we(.1,8,6),p:[0,2.35,0],c:t}])}function Qx(n=13){let t=[];for(let i=0;i<14;i++){let s=i/13-.5,r=1.5*Math.cos(s*Math.PI);t.push({g:oi(3,.22,n/14+.1),p:[0,r,s*n],r:[Math.sin(s*Math.PI)*.36,0,0],c:"#c98a5c"});for(let a of[-1,1])t.push({g:oi(.16,.16,n/14+.14),p:[a*1.5,r+1,s*n],r:[Math.sin(s*Math.PI)*.36,0,0],c:"#e8483f"}),i%3===0&&t.push({g:oi(.2,1.3,.2),p:[a*1.5,r+.5,s*n],c:"#e8483f"})}return Si(t)}function jx(){let n=[];for(let t=0;t<5;t++)n.push({g:ui(2.2-t*.25,2.45-t*.25,3,18),p:[0,1.5+t*3,0],c:t%2?"#ff5a50":"#fff7ea"});return n.push({g:ui(1.9,1.9,.35,18),p:[0,15.1,0],c:"#3a3f5c"},{g:ui(.95,.95,1.9,12),p:[0,16.2,0],c:"#fff3a8",e:1},{g:new xi(1.5,1.5,18),p:[0,17.9,0],c:"#ff5a50"},{g:oi(4,2.6,3.4),p:[3.2,1.3,.6],c:"#fff7ea"},{g:new xi(3.4,1.6,4),p:[3.2,3.3,.6],r:[0,.785,0],c:"#3f6fb0"}),Si(n)}function Nf(n){let t=n?"#3b2a8c":"#fff1de",e=n?"#ff4fd8":"#e8483f",i=n?"#22166a":"#4b5a86",s=n?1:0,r=[];r.push({g:oi(15,1,10),p:[0,.4,0],c:n?"#2c1f74":"#b9b3bd"});for(let a=0;a<2;a++){let o=1+a*5.4,l=1-a*.3;r.push({g:oi(10*l,4,6*l),p:[0,o+2,0],c:t});for(let u=-2;u<=2;u++)r.push({g:ui(.2,.2,4,8),p:[u*2.6*l,o+2,3.5*l],c:e,e:s});if(n)for(let u=-1;u<=1;u++)r.push({g:oi(1.6*l,2,.1),p:[u*3*l,o+2,3.05*l],c:"#ffe14f",e:1});else for(let u=-1;u<=1;u++)r.push({g:oi(1.6*l,2.2,.1),p:[u*3*l,o+1.8,3.05*l],c:"#8a5a48"});let c=new We(3.2,9.4*l,2.2,4,3),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getY(u),d=(1.1-f)/2.2;h.setY(u,f+d*d*.7*(Math.abs(h.getX(u))>.1&&Math.abs(h.getZ(u))>.1?1:0))}c.computeVertexNormals(),r.push({g:c,p:[0,o+4.9,0],r:[0,.785,0],s:[1,1,.8],c:i}),n&&r.push({g:oi(12.6*l,.16,.16),p:[0,o+4,5.2*l],c:"#3df6ff",e:1})}return r.push({g:oi(6.4,.5,.7),p:[0,12.6,0],c:e,e:s}),Si(r)}function tv(n){let t=new Cs(1,1),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=1+.3*ei(e.getX(i)*2+n,e.getY(i)*2+e.getZ(i)*3);e.setXYZ(i,e.getX(i)*s,e.getY(i)*s*.7,e.getZ(i)*s)}return t.computeVertexNormals(),t}var fl=class{constructor(t){this.W=t;let e=this.T=t.T,i=t.hole,s=this.th=hl[i.id];If(s),this.group=new Ne,this.r=vn(i.seed*13),this.anim=[],this.group.add(Lf(i.id,s)),this.buildTerrain(),this.buildWater(),this.buildOuter(),this.buildTrees(),this.buildTufts(),this.buildProps(),this.buildPin()}add(t){return this.group.add(t),t}gy(t,e){return this.T.height(t,e)}buildTerrain(){let t=this.T,e=this.th,i=ie.uSun.value,s=3,r=Math.round((t.nx-1)*Gt*s),a=Math.round((t.nz-1)*Gt*s),o=Gs(r,a,m=>{m.fillStyle="#000",m.fillRect(0,0,r,a),m.fillStyle="#fff";let v=.8;for(let p of this.W.trees){let g=-i.x/i.y*p.cy*v,_=-i.z/i.y*p.cy*v,T=(p.x-t.x0)*s,y=(p.z-t.z0)*s;for(let E=0;E<5;E++){let b=E*1.26+p.rot;m.beginPath(),m.arc(T+(g+Math.cos(b)*p.R*.45)*s,y+(_+Math.sin(b)*p.R*.45)*s,p.R*.52*s,0,Xe),m.fill()}m.lineWidth=p.tr*2*s,m.strokeStyle="#fff",m.beginPath(),m.moveTo(T,y),m.lineTo(T+g*s,y+_*s),m.stroke()}});o.flipY=!1,o.needsUpdate=!0;let l=this.tgeo=new ye,c=t.nx*t.nz,h=new Float32Array(c*3),u=new Uint32Array((t.nx-1)*(t.nz-1)*6);for(let m=0;m<t.nz;m++)for(let v=0;v<t.nx;v++){let p=m*t.nx+v;h[p*3]=t.x0+v*Gt,h[p*3+1]=t.h[p],h[p*3+2]=t.z0+m*Gt}let f=0;for(let m=0;m<t.nz-1;m++)for(let v=0;v<t.nx-1;v++){let p=m*t.nx+v,g=p+1,_=p+t.nx,T=_+1;u[f++]=p,u[f++]=_,u[f++]=g,u[f++]=g,u[f++]=_,u[f++]=T}l.setAttribute("position",new fe(h,3)),l.setAttribute("normal",new fe(new Float32Array(c*3),3)),l.setIndex(new fe(u,1)),this.normals([0,0,t.nx-1,t.nz-1]),this.tmat=Xx(t,e,o);let d=this.add(new Qt(l,this.tmat));d.frustumCulled=!1,this.tu=this.tmat.uniforms,this.terrainMesh=d}normals(t){let e=this.T,i=e.h,s=this.tgeo.attributes.normal.array,r=e.nx,a=e.nz;for(let o=Math.max(0,t[1]-1);o<=Math.min(a-1,t[3]+1);o++)for(let l=Math.max(0,t[0]-1);l<=Math.min(r-1,t[2]+1);l++){let c=o*r+l,h=(i[o*r+Math.max(0,l-1)]-i[o*r+Math.min(r-1,l+1)])/(2*Gt),u=(i[Math.max(0,o-1)*r+l]-i[Math.min(a-1,o+1)*r+l])/(2*Gt),f=1/Math.hypot(h,1,u);s[c*3]=h*f,s[c*3+1]=f,s[c*3+2]=u*f}this.tgeo.attributes.normal.needsUpdate=!0}syncTerrain(){let t=this.W.dirty;if(!t)return;this.W.dirty=null;let e=this.T,i=this.tgeo.attributes.position;for(let s=t[1];s<=t[3];s++)for(let r=t[0];r<=t[2];r++){let a=s*e.nx+r;i.array[a*3+1]=e.h[a]}i.needsUpdate=!0,this.normals(t)}buildWater(){let t=this.T,e=this.W.hole.id==="cliff",i=e?1500:(t.nx-1)*Gt,s=e?1500:(t.nz-1)*Gt,r=new Pi(i,s,e?110:1,e?110:1);r.rotateX(-Math.PI/2),this.wmat=qx(t,this.th,this.tu.uSdf.value,e);let a=this.add(new Qt(r,this.wmat));a.position.set(t.x0+(t.nx-1)*Gt/2,t.level,t.z0+(t.nz-1)*Gt/2),a.renderOrder=1,this.rp=0}ripple(t,e){this.wmat.uniforms.uRp.value[this.rp++%4].set(t,e,ie.uTime.value,0)}buildOuter(){if(this.W.hole.id==="cliff")return;let t=this.T,e=this.th,i=16,s=420,r=t.x0+t.nx*Gt/2,a=t.z0+t.nz*Gt/2,o=t.nx*Gt/2,l=t.nz*Gt/2,c=Math.ceil((o+s)*2/i),h=Math.ceil((l+s)*2/i),u=new Pi(c*i,h*i,c,h);u.rotateX(-Math.PI/2);let f=u.attributes.position,d=(g,_)=>{let T=_t(g,r-o+3,r+o-5),y=_t(_,a-l+3,a+l-5),E=It(g-T,_-y),b=t.height(T,y);return b<t.level+1&&(b=t.level+1.2),[E,b+de(0,130,E)*(20+24*il(g*.012,_*.012))-.4]};for(let g=0;g<f.count;g++){let _=f.getX(g)+r,T=f.getZ(g)+a,[y,E]=d(_,T);f.setXYZ(g,_,y<.01?t.height(_,T)-9:E,T)}u.computeVertexNormals();let m=this.add(new Qt(u,$e({color:e.rough[1],dapple:1,rim:0})));m.frustumCulled=!1;let v=e.neon?["neon","neon2"]:["sakura","pine"],p=this.r;for(let g of v){let T=new gi(zr(g,!1),$e({vc:1,dapple:1,rim:.1}),260);for(let y=0;y<260;y++){let E,b;do E=r+(p()*2-1)*(o+170),b=a+(p()*2-1)*(l+170);while(Math.abs(E-r)<o+2&&Math.abs(b-a)<l+2);Vs(T,y,E,d(E,b)[1]-.5,b,p()*6,p.range(1.2,2.1))}T.frustumCulled=!1,this.add(T)}}buildTrees(){let t={};for(let s of this.W.trees){let r=s.kind+"|"+Math.floor(-s.z/85);(t[r]||(t[r]=[])).push(s)}this.lods=[];let e=(s,r,a)=>{var l;let o=new gi(zr(s,r),this[l="tm"+s]||(this[l]=$e({vc:1,sway:1,dapple:1})),a.length);return a.forEach((c,h)=>Vs(o,h,c.x,c.y,c.z,c.rot,c.s)),o.computeBoundingSphere(),o};this.treeInk=Br({sway:1,w:1.5,max:.09,color:this.th.ink});for(let s in t){let r=t[s],a=s.split("|")[0],o=e(a,!0,r),l=e(a,!1,r),c=new gi(zr(a,!0),this.treeInk,r.length);c.instanceMatrix=o.instanceMatrix,c.computeBoundingSphere(),this.add(o),this.add(l),this.add(c),this.lods.push({hi:o,lo:l,o:c,c:o.boundingSphere.center})}let i=this.dk=this.W.hole.id==="neon"?"neon":"sakura";this.dynT=new gi(zr(i,!0),$e({vc:1,sway:1,dapple:1}),24),this.dynO=new gi(zr(i,!0),this.treeInk,24),this.dynO.instanceMatrix=this.dynT.instanceMatrix,this.dynT.frustumCulled=this.dynO.frustumCulled=!1,this.dynT.count=this.dynO.count=0,this.add(this.dynT),this.add(this.dynO)}buildTufts(){let t=this.T,e=this.r,i=this.th.neon,s=new ye,r=[],a=[];for(let d=0;d<5;d++){let m=d*1.257,v=Math.cos(m)*.12,p=Math.sin(m)*.12,g=-Math.sin(m)*.045,_=Math.cos(m)*.045,T=.34+d%3*.12;r.push(v-g,0,p-_,v+g,0,p+_,v*2.6,T,p*2.6);for(let y=0;y<3;y++)a.push(.1,.95,.1)}s.setAttribute("position",new Ot(r,3)),s.setAttribute("normal",new Ot(a,3)),s.setAttribute("uv",new Ot(new Float32Array(30),2));let o=[];for(let d=0;d<26e3&&o.length<5200;d++){let m=e.range(t.x0+2,t.x0+t.nx*Gt-3),v=e.range(t.z0+2,t.z0+t.nz*Gt-3),p=t.bilinear(t.fair,m,v),g=t.bilinear(t.green,m,v);p<.6||g<2.4||p>46||t.bilinear(t.sand,m,v)<.6||t.bilinear(t.water,m,v)<1.8||o.push([m,v])}let l=new gi(s,$e({side:xe,rim:0}),o.length),c=Ee(this.th.rough[0]),h=Ee(this.th.fair[1]),u=new Wt,f=i?["#ff6fe0","#5ff4ff"]:this.W.hole.id==="cliff"?["#ffffff","#ffe27a"]:["#ffffff","#ff9cc6","#ffe27a"];o.forEach(([d,m],v)=>{Vs(l,v,d,t.height(d,m)-.03,m,e()*6,e.range(.8,1.7)),l.setColorAt(v,e()<.07?u.set(e.pick(f)):u.copy(c).lerp(h,e()*.7))}),l.frustumCulled=!1,this.tufts=this.add(l)}prop(t,e,i,s=0,r=1,a=0,o=2){let l=rn(t,$e({vc:1}),o,.09,this.th.ink);return l.position.set(e,this.gy(e,i)+a,i),l.rotation.y=s,l.scale.setScalar(r),this.add(l)}buildProps(){let t=this.W.hole.id,e=this.T,i=this.r,s=!!this.th.neon;for(let a of[-1,1])this.prop(Si([{g:new we(.16,12,8),p:[0,.14,0],c:s?"#3df6ff":"#ff5a6e",e:s}]),a*2.6,-1.2);let r=(a,o)=>{let l=Si([{g:tv(t.length),c:this.th.rock[0],c2:this.th.rock[1]}]),c=[];for(let f=0;f<4e3&&c.length<a;f++){let d=i.range(e.x0+5,e.x0+e.nx*Gt-5),m=i.range(e.z0+5,e.z0+e.nz*Gt-5);o(d,m)&&c.push([d,m])}if(!c.length)return;let h=new gi(l,$e({vc:1}),c.length),u=new gi(l,Br({w:1.8,max:.08,color:this.th.ink}),c.length);c.forEach(([f,d],m)=>Vs(h,m,f,Math.max(e.height(f,d),e.level-.2),d,i()*6,i.range(.35,t==="cliff"?2.6:1.1))),u.instanceMatrix=h.instanceMatrix,h.frustumCulled=u.frustumCulled=!1,this.add(h),this.add(u)};if(t==="sakura"){this.prop(Hr(!1),0,-72,0,1.25),this.prop(Hr(!1),-9,-352,0,1.1);let a=-e.fairCurve.reduce((l,c)=>Math.abs(c[1]-270)<Math.abs(l[1]-270)?c:l)[1];this.add(rn(Qx(13),$e({vc:1}),2,.07,this.th.ink)).position.set(-1,e.level+.7,a+1);for(let[l,c]of[[-7,3],[7,3],[-22,312],[8,334],[-24,332]])this.prop(oh(!1),l,-c);this.prop(Nf(!1),-44,-352,.5,.9),r(40,(l,c)=>{let h=e.bilinear(e.water,l,c);return h>-.6&&h<1.6}),this.lilies(26),this.koi()}else if(t==="cliff"){let a=this.prop(jx(),66,-207,.4,1);this.beam(a),this.prop(Hr(!1),58,-96,.5,.8),this.prop(Hr(!1),2,24,0,1);for(let[o,l]of[[-6,-6],[6,-6],[22,162],[-4,170]])this.prop(oh(!1),o,-l);r(70,(o,l)=>{let c=e.bilinear(e.water,o,l);return c>.4&&c<3&&!(Math.abs(o)<16&&l<30&&l>-40)}),this.gulls()}else{let a=Hr(!0);for(let l of[66,128,190,305,352,398]){let c=e.fairCurve.reduce((h,u)=>Math.abs(u[1]-l)<Math.abs(h[1]-l)?u:h);this.prop(a,c[0],-l,0,l<100?1.5:2.6)}this.prop(Nf(!0),9,-496,0,1.5);let o=oh(!0);for(let l=0;l<26;l++){let c=e.fairCurve[Math.floor(l/26*e.fairCurve.length)],h=l%2?1:-1,u=c[0]+h*(c[2]+4.5);e.bilinear(e.water,u,-c[1])>2&&e.bilinear(e.sand,u,-c[1])>2&&this.prop(o,u,-c[1],0,1.3)}for(let l of[-1,1])this.prop(o,l*7,-3),this.prop(o,8+l*18,-468,0,1.4);r(30,(l,c)=>{let h=e.bilinear(e.water,l,c);return h>-.4&&h<1.5}),this.holo()}}lilies(t){let e=this.T,i=this.r,s=Si([{g:new An(.7,14,.3,5.7),r:[-Math.PI/2,0,0],c:"#5fc46a"}]),r=[];for(let o=0;o<9e3&&r.length<t;o++){let l=i.range(34,84),c=-i.range(140,215);e.bilinear(e.water,l,c)<-2.5&&r.push([l,c])}let a=new gi(s,$e({vc:1,side:xe}),r.length);r.forEach(([o,l],c)=>Vs(a,c,o,e.level+.06,l,i()*6,i.range(.7,1.6))),a.frustumCulled=!1,a.renderOrder=2,this.add(a)}koi(){let t=Si([{g:new we(.4,10,6),s:[.45,.25,1.4],c:"#ff7a3c"},{g:new we(.2,8,6),p:[0,.05,.25],s:[.7,.4,1],c:"#fff"},{g:new xi(.22,.5,5),p:[0,0,-.7],r:[1.57,0,0],s:[1,1,.3],c:"#ffb07a"}]);for(let e=0;e<6;e++){let i=this.add(new Qt(t,$e({vc:1})));i.renderOrder=2;let s=4+e*1.7,r=e*1.3;this.anim.push(a=>{let o=a*.25*(e%2?1:-1)+r;i.position.set(58+Math.cos(o)*s,this.T.level+.02,-180+Math.sin(o)*s*1.2),i.rotation.y=-o+(e%2?0:Math.PI)+Math.sin(a*4+e)*.15})}}beam(t){let e=new xi(7,70,20,1,!0);e.translate(0,-35,0),e.rotateZ(Math.PI/2);let i=new Qt(e,new ci({color:"#fff3b0",transparent:!0,opacity:.13,depthWrite:!1,side:xe,blending:Dn}));i.position.y=16.2,i.renderOrder=4,t.add(i),this.anim.push(s=>{i.rotation.y=s*.6})}gulls(){let t=new ye;t.setAttribute("position",new Ot([0,0,.25,0,0,-.25,1.1,.25,0,0,0,.25,-1.1,.25,0,0,0,-.25],3));for(let e=0;e<9;e++){let i=this.add(new Qt(t,new ci({color:"#fff",side:xe}))),s=22+e*7,r=e*2.1;i.scale.setScalar(1.3),this.anim.push(a=>{let o=a*.18+r;i.position.set(30+Math.cos(o)*s,30+e%4*4+Math.sin(a+e)*2,-85+Math.sin(o)*s),i.rotation.y=-o,i.scale.y=1.3*Math.sin(a*5+e*2),i.visible=!this.camP||i.position.distanceTo(this.camP)>30})}}holo(){["\u795E","\u96FB","\u98A8","\u72D0","\u5922","\u96F7"].forEach((e,i)=>{let s=Gs(128,128,h=>{h.font='900 96px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',h.textAlign="center",h.textBaseline="middle",h.shadowColor="#fff",h.shadowBlur=10,h.fillStyle="#fff",h.fillText(e,64,68),h.strokeStyle="#fff",h.lineWidth=4,h.strokeRect(6,6,116,116)}),r=this.add(new Qt(new Pi(8,8),new ci({map:s,color:i%2?"#5ff4ff":"#ff6fe0",transparent:!0,depthWrite:!1,side:xe,blending:Dn}))),a=90+i*72,o=i%2?1:-1,l=o*40+(i>3?14:0);r.position.set(l,this.gy(l,-a)+15,-a);let c=r.position.y;this.anim.push(h=>{r.position.y=c+Math.sin(h*.8+i)*.8,r.rotation.y=-o*.35+Math.sin(h*.4+i)*.2,r.material.opacity=.65+.2*Math.sin(h*9+i*5)*Math.sin(h*1.7)})})}buildPin(){let t=this.T,e=t.pin,i=this.pin=new Ne,s=this.th.neon;this.cup=new Qt(new An(.2,24),new ci({color:"#160d1f"})),this.cup.rotation.x=-Math.PI/2,this.cup.position.y=.025;let r=new Qt(new xr(.2,.235,28),new ci({color:"#fff"}));r.rotation.x=-Math.PI/2,r.position.y=.027,i.add(this.cup,r);let a=this.pole=new Ne;a.add(rn(ui(.035,.035,3.6,8).translate(0,1.8,0),$e({color:s?"#5ff4ff":"#fff",em:s?1:0}),1.6,.05,this.th.ink));let o=new Pi(1.7,1.05,12,4);o.translate(.85,0,0),this.fm=$e({side:xe,map:Gs(256,160,l=>{l.fillStyle=s?"#ff4fd8":"#ff4a5f",l.fillRect(0,0,256,160),l.strokeStyle="#2b1d3a",l.lineWidth=8,l.strokeRect(4,4,248,152),l.fillStyle="#fff",l.font='900 110px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(this.W.hole.jp,128,86)}),rim:0,em:s?.7:0}),this.fm.vertexShader=this.fm.vertexShader.replace("vec4 w=m*vec4(p,1.);","float fk=p.x*.42; p.z+=sin(uTime*7.-p.x*4.)*.16*fk; p.y-=fk*.12*(1.+sin(uTime*3.)*.3); vec4 w=m*vec4(p,1.);"),this.flag=new Qt(o,this.fm),this.flag.position.y=3.05,a.add(this.flag),i.add(a),i.position.set(e.x,this.gy(e.x,e.z),e.z),this.add(i),this.beacon=new Qt(new We(.28,.28,60,10,1,!0).translate(0,30,0),new Me({transparent:!0,depthWrite:!1,side:xe,uniforms:{...ie,uC:{value:Ee(this.th.accent)},uA:{value:1}},vertexShader:"varying float y; void main(){ y=position.y/60.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC;uniform float uA,uTime;varying float y; void main(){ gl_FragColor=vec4(uC,(1.-y)*(.34+.1*sin(uTime*3.+y*30.))*uA); }"})),this.beacon.renderOrder=6,i.add(this.beacon)}decal(t,e,i,s,r,a,o=0){this.tu.uDc.value[t].set(e,i,s,o);let l=(this._c||(this._c=new Wt)).set(r);this.tu.uDcC.value[t].set(l.r,l.g,l.b,a)}noDecal(t){this.tu.uDcC.value[t].w=0}update(t,e){let i=this.W;ie.uTime.value=t,ie.uRain.value=i.rain,ie.uWind.value.set(i.wind.x,i.wind.z),this.syncTerrain();for(let a=0;a<8;a++){let o=i.bunkers[a];o?this.tu.uBk.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uBk.value[a].set(0,0,0,0)}for(let a=0;a<6;a++){let o=i.patches[a];o?this.tu.uPt.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uPt.value[a].set(0,0,0,0)}let s=i.dynTrees;this.dynT.count=this.dynO.count=Math.min(24,s.length);for(let a=0;a<this.dynT.count;a++){let o=s[a],l=Math.max(.01,o.grow<1?xf(o.grow):1);Vs(this.dynT,a,o.x,o.y,o.z,o.rot,o.s*l,o.s*l*(1+.25*Math.sin(o.grow*Math.PI)))}s.length&&(this.dynT.instanceMatrix.needsUpdate=!0);for(let a of this.lods){let o=a.c.distanceTo(e.position)<125;a.hi.visible=a.o.visible=o,a.lo.visible=!o}let r=this.T.pin;this.pin.position.y=this.gy(r.x,r.z),this.flag.rotation.y=Math.atan2(-i.wind.z,i.wind.x),this.camP=e.position;for(let a of this.anim)a(t)}dispose(){this.group.traverse(t=>{t.geometry&&!Object.values(ul).includes(t.geometry)&&t.geometry.dispose();let e=t.material;if(e){for(let i in e.uniforms||{}){let s=e.uniforms[i].value;s&&s.isTexture&&s.dispose()}e.map&&e.map.dispose(),e.dispose()}t.isInstancedMesh&&t.dispose()}),this.group.removeFromParent()}};var he=(n=0,t=0,e=0)=>new D(n,t,e),ev={hana:{skin:"#ffd9c2",hair:"#ff8a4c",hair2:"#e0592f",top:"#ffffff",trim:"#ff5f92",bottom:"#3b5bd6",sock:"#ffffff",shoe:"#ff5f92",eye:"#1fa878",cap:"#ff5f92",fem:1},ren:{skin:"#fdd3b8",hair:"#33406f",hair2:"#1d2547",top:"#24c0c4",trim:"#ffffff",bottom:"#2b2f4a",sock:"#2b2f4a",shoe:"#ffffff",eye:"#d8862a",cap:"#ffffff",fem:0}};function Uf(n,t,e,i){n.clearRect(0,0,256,256),n.lineCap="round",n.lineJoin="round";let s="#3a2230",r={calm:[1,0,"smile"],focus:[.72,.5,"flat"],happy:[0,-.4,"open"],shock:[1.25,-.8,"o"],angry:[.7,1,"grit"],sad:[.75,-1,"frown"]}[e]||[1,0,"smile"];for(let o of[-1,1]){let l=128+o*46,c=128,h=i?.06:r[0];if(h===0||i)n.strokeStyle=s,n.lineWidth=8,n.beginPath(),n.arc(l,c+10,20,Math.PI*1.12,Math.PI*1.88),n.stroke();else{let f=33*h;n.save(),n.beginPath(),n.ellipse(l,c,22,f,0,0,7),n.fillStyle="#fff",n.fill(),n.clip(),n.fillStyle=t.eye,n.beginPath(),n.ellipse(l+o*-2,c+3,17,27*Math.min(1,h),0,0,7),n.fill(),n.fillStyle="rgba(20,10,40,.55)",n.fillRect(l-26,c-36,52,22),n.fillStyle="#1a1024",n.beginPath(),n.ellipse(l+o*-2,c+3,8,13*Math.min(1,h),0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(l-8,c-9,7,0,7),n.arc(l+7,c+13,3.6,0,7),n.fill(),n.restore(),n.strokeStyle=s,n.lineWidth=9,n.beginPath(),n.ellipse(l,c,23,f,0,Math.PI*1.06,Math.PI*1.94),n.stroke(),n.lineWidth=7,n.beginPath(),n.moveTo(l+o*21,c-f*.35),n.lineTo(l+o*31,c-f*.6),n.stroke()}n.strokeStyle=t.hair2,n.lineWidth=7;let u=c-48;n.beginPath(),n.moveTo(l-o*18,u+r[1]*13),n.quadraticCurveTo(l,u-5,l+o*22,u-r[1]*9),n.stroke(),n.fillStyle="rgba(255,110,120,.35)",n.beginPath(),n.ellipse(l+o*13,c+45,15,8,0,0,7),n.fill()}n.strokeStyle="#d58a7c",n.lineWidth=5,n.beginPath(),n.moveTo(125,162),n.lineTo(122,170),n.lineTo(129,171),n.stroke(),n.strokeStyle=s,n.lineWidth=5;let a=194;n.beginPath(),r[2]==="smile"?(n.arc(128,a-12,16,.5,2.64),n.stroke()):r[2]==="flat"?(n.moveTo(116,a),n.lineTo(141,a-2),n.stroke()):r[2]==="open"?(n.moveTo(108,a-10),n.quadraticCurveTo(128,a-4,148,a-10),n.quadraticCurveTo(142,a+18,128,a+18),n.quadraticCurveTo(114,a+18,108,a-10),n.fillStyle="#c23a4c",n.fill(),n.stroke()):r[2]==="o"?(n.ellipse(128,a,10,14,0,0,7),n.fillStyle="#a03044",n.fill(),n.stroke()):r[2]==="grit"?(n.rect(110,a-8,36,14),n.fillStyle="#fff",n.fill(),n.stroke(),n.beginPath(),n.moveTo(110,a-1),n.lineTo(146,a-1),n.stroke()):(n.arc(128,a+14,15,3.6,5.8),n.stroke()),(e==="sad"||e==="shock")&&(n.fillStyle="#7fd4ff",n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(206,66),n.quadraticCurveTo(222,92,206,98),n.quadraticCurveTo(190,92,206,66),n.fill(),n.stroke())}var iv=he(1),Gr=he(0,1),li=he(),lh=he(),Ff=he(),Of=new Ve,pl=class{constructor(t){let e=this.L=ev[t];this.root=new Ne,this.body=new Ne,this.root.add(this.body);let i=(M,R={})=>$e({color:M,rim:.3,shade:M===e.skin?"#f6bcb8":"#a79fd6",...R}),s=(M,R,A=1.7)=>rn(M,R,A,.028,"#2b1a33");this.parts={};let r=this.parts,a=e.fem,o=a?[[0,-.4],[.1,-.4],[.114,-.3],[.135,-.16],[.17,-.02],[.158,.1],[.075,.18],[0,.19]]:[[0,-.4],[.115,-.4],[.136,-.3],[.165,-.15],[.195,0],[.185,.11],[.08,.19],[0,.2]],l=new Ps(o.map(M=>new xt(M[0],M[1])),20);l.scale(1.18,1,.78),r.chest=new Ne,r.chest.add(s(l,i(e.top)));let c=s(new Is(.082,.024,8,18).rotateX(Math.PI/2).translate(0,.17,0),i(e.trim),1.2);r.chest.add(c);let h=s(new Ps([[a?.129:.156,-.2],[a?.153:.179,-.1]].map(M=>new xt(...M)),20).scale(1.2,1,.81),i(e.trim),0);if(h.children[0].visible=!1,r.chest.add(h),this.body.add(r.chest),r.hips=new Ne,this.body.add(r.hips),a){let M=new We(.152,.325,.34,28,3,!0),R=M.attributes.position;for(let A=0;A<R.count;A++){let I=Math.atan2(R.getZ(A),R.getX(A)),U=1+.07*Math.sin(I*11)*(.17-R.getY(A))*3;R.setX(A,R.getX(A)*U),R.setZ(A,R.getZ(A)*U*.92)}M.computeVertexNormals(),M.translate(0,-.06,0),r.hips.add(s(M,i(e.bottom,{side:xe}))),r.hips.add(s(new We(.153,.157,.05,20).translate(0,.1,0),i("#ffffff"),1))}else r.hips.add(s(new we(.18,18,12).scale(1.02,.85,.85),i(e.bottom))),r.hips.add(s(new We(.172,.176,.05,20).scale(1,1,.82).translate(0,.09,0),i("#ffffff"),1));let u=r.head=new Ne;u.scale.setScalar(1.2),this.body.add(u);let f=new we(.168,28,22),d=f.attributes.position;for(let M=0;M<d.count;M++){let R=d.getY(M)/.168;if(R<0){let A=1+R*.38*(.4+-R*.6);d.setX(M,d.getX(M)*A),d.setZ(M,d.getZ(M)*(1+R*.18)),d.setY(M,d.getY(M)*1.12)}}f.computeVertexNormals(),u.add(s(f,i(e.skin))),this.fc=document.createElement("canvas"),this.fc.width=this.fc.height=256,this.ft=new jn(this.fc);let m=new we(.171,24,18,Math.PI/2-.88,1.76,.88,1.5),v=m.attributes.position;for(let M=0;M<v.count;M++){let R=v.getY(M)/.171;if(R<0){let A=1+R*.38*(.4+-R*.6);v.setX(M,v.getX(M)*A),v.setZ(M,v.getZ(M)*(1+R*.18)),v.setY(M,v.getY(M)*1.12)}}let p=new Qt(m,new ci({map:this.ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));p.renderOrder=2,u.add(p);for(let M of[-1,1])u.add(s(new we(.034,10,8).scale(.6,1,.9).translate(M*.165,-.03,0),i(e.skin),1));let g=(M,R,A,I,U,L,O,G)=>{let q=new xi(G,O,7,3),H=q.attributes.position;for(let K=0;K<H.count;K++){let W=(H.getY(K)+O/2)/O;H.setZ(K,H.getZ(K)*.55+W*W*O*.18)}return q.translate(0,O/2,0),q.computeVertexNormals(),{g:q,m:new ne().compose(he(M,R,A),new Ve().setFromUnitVectors(Gr,he(I,U,L).normalize()),he(1,1,1)),c:e.hair2,c2:e.hair}},_=[{g:new we(.187,22,14,0,6.3,0,1.75).rotateX(-.42).translate(0,.012,-.012),c:e.hair}],T=(M,R,A)=>g(M,.105,.148-M*M*4,A,-1,.1,R*.62,.042);if(a)_.push(T(-.1,.17,-.25),T(-.05,.14,.15),T(.01,.12,.2),T(.06,.15,.1),T(.11,.18,.25),g(-.165,.05,.06,-.12,-1,.05,.3,.045),g(.165,.05,.06,.12,-1,.05,.3,.045));else{_.push(T(-.11,.17,-.3),T(-.05,.19,.3),T(.02,.15,.35),T(.08,.17,-.1),T(.13,.15,.3));for(let[M,R,A,I,U,L,O]of[[-.06,.16,0,-.4,1,-.2,.13],[.06,.16,0,.5,1,-.1,.14],[-.13,.09,-.1,-1,.5,-.5,.15],[.13,.09,-.1,1,.5,-.5,.15],[0,.12,-.14,0,.7,-1,.17],[-.17,-.02,.03,-.4,-1,.1,.12],[.17,-.02,.03,.4,-1,.1,.12],[0,.16,-.05,.1,1,-.5,.17],[-.1,.13,-.05,-.7,.9,-.3,.17],[.1,.13,-.05,.75,.8,-.3,.18],[-.15,.03,-.07,-1,.1,-.6,.16],[.15,.03,-.07,1,.1,-.6,.16],[0,.05,-.17,.1,.2,-1,.18],[-.08,-.05,-.16,-.3,-.5,-1,.15],[.08,-.05,-.16,.3,-.5,-1,.15]])_.push(g(M,R,A,I,U,L,O*.85,.075))}u.add(s(Si(_),i("#fff",{vc:1,rim:.45}))),u.add(s(new We(.183,.192,.045,24,1,!0).rotateX(-.2).translate(0,.092,-.008),i(e.cap,{side:xe}),1.2));let y=new We(.2,.2,.014,20,1,!1,-1.05,2.1);if(y.scale(1,1,1.22).rotateX(-.12).translate(0,.106,.04),u.add(s(y,i(e.cap,{side:xe}),1.2)),a){this.tail=new Ne,this.tail.position.set(0,.09,-.18),u.add(this.tail),this.tailSeg=[];let M=this.tail;for(let R=0;R<5;R++){let A=new Ne;A.position.y=R?-.115:0;let I=[.06,.078,.072,.054,.034][R],U=new we(I,12,9).scale(.95,1.25,.9).translate(0,-.06,0);if(R===4){U.dispose();let L=new xi(.042,.17,8).rotateX(Math.PI).translate(0,-.08,0);A.add(s(L,i(e.hair2),1.5))}else A.add(s(U,i(R>2?e.hair2:e.hair),1.5));M.add(A),this.tailSeg.push(A),M=A}this.tail.add(s(new Is(.035,.02,8,12),i(e.trim),1))}r.neck=this.seg(.05,.05,i(e.skin)),r.ua=[0,1].map(()=>this.seg(.052,.043,i(e.skin))),r.sl=[0,1].map(()=>this.seg(.076,.07,i(e.top))),r.fa=[0,1].map(()=>this.seg(.043,.034,i(e.skin))),r.hand=[0,1].map(M=>{let R=s(new we(.048,12,10),i(M?"#ffffff":e.skin));return this.body.add(R),R}),r.th=[0,1].map(()=>this.seg(a?.082:.09,.062,i(a?e.skin:e.bottom))),r.sh=[0,1].map(()=>this.seg(.062,.042,i(e.sock))),r.kn=[0,1].map(()=>{let M=s(new we(.062,12,10),i(a?e.skin:e.bottom),1.2);return this.body.add(M),M}),r.foot=[0,1].map(()=>{let M=new we(.075,14,10).scale(.85,.72,1.7).translate(0,.045,.05),R=M.attributes.position;for(let I=0;I<R.count;I++)R.getY(I)<0&&R.setY(I,0);M.computeVertexNormals();let A=s(M,i(e.shoe));return this.body.add(A),A});let E=r.club=new Ne;this.body.add(E),this.shaft=s(new We(.009,.007,1,6).translate(0,-.5,0),i("#e8eef8"),1),E.add(this.shaft),E.add(s(new We(.016,.013,.26,8).translate(0,.02,0),i("#2b2440"),1)),this.heads={driver:s(new we(.075,14,10).scale(.85,.62,1.15).translate(0,.02,.055),i("#ff4f6d",{spec:1})),iron:s(new Ri(.022,.075,.105).translate(0,.02,.05),i("#dfe8f5",{spec:1})),wedge:s(new Ri(.026,.092,.11).rotateZ(-.6).translate(0,.025,.05),i("#ffe08a",{spec:1})),putter:s(new Ri(.03,.035,.15).translate(0,0,.05),i("#9ff0ff",{spec:1}))};for(let M in this.heads)E.add(this.heads[M]);this.clubLen=.95,this.setClub("driver"),this.shU={uG:{value:he(0,0,0)},uN:{value:he(0,1,0)}},this.shadow=[],this.root.updateMatrixWorld(!0);let b=new Me({transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:wc,stencilZPass:Sc,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...ie,...this.shU,uC:{value:new Wt("#2a2358")}},vertexShader:"uniform vec3 uSun,uG,uN; void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=dot(w.xyz-uG,uN)/max(.12,dot(uSun,uN)); w.xyz-=uSun*d; w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,.4); }"}),x=[];this.root.traverse(M=>{M.isMesh&&M.userData.ink&&x.push(M)});for(let M of x){let R=new Qt(M.geometry,b);R.frustumCulled=!1,R.renderOrder=1,M.add(R)}this.mood="",this.setMood("calm"),this.pose={swing:0,putt:0,react:null,rt:0},this.t=Math.random()*9,this.sw=0,this.blinkT=2,this.reactW=0,this.idle=1,this.update(.016)}seg(t,e,i){let s=new pr(1,1,5,12),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=r.getY(l),h=c>0,u=h?e:t,f=h?.5:-.5;r.setXYZ(l,r.getX(l)*u,f+(c-f)*1e-4+(h?.5:0)*0,r.getZ(l)*u)}s.dispose();let a=new We(e,t,1,12,1),o=rn(a,i,1.7,.028,"#2b1a33");return o.userData.caps=[t,e].map(l=>{let c=rn(new we(l,12,9),i,1.7,.028,"#2b1a33");return this.body.add(c),c}),this.body.add(o),o}link(t,e,i){t.position.copy(e).add(i).multiplyScalar(.5),li.copy(i).sub(e);let s=li.length()||1e-4;t.quaternion.setFromUnitVectors(Gr,li.divideScalar(s)),t.scale.set(1,s,1),t.userData.caps[0].position.copy(e),t.userData.caps[1].position.copy(i)}ik(t,e,i,s,r,a){li.copy(e).sub(t);let o=li.length(),l=(i+s)*.999;o>l&&(e.copy(t).addScaledVector(li,l/o),o=l,li.copy(e).sub(t)),li.divideScalar(o||1);let c=_t((i*i-s*s+o*o)/(2*o),-i,i),h=Math.sqrt(Math.max(0,i*i-c*c));return lh.copy(r).addScaledVector(li,-r.dot(li)).normalize(),a.copy(t).addScaledVector(li,c).addScaledVector(lh,h)}setClub(t){this.club=t;for(let i in this.heads)this.heads[i].visible=i===t;this.clubLen={driver:1.08,iron:.95,wedge:.88,putter:.84}[t];let e=this.clubLen;this.shaft.scale.y=e;for(let i in this.heads)this.heads[i].position.y=-e}setMood(t){t!==this.mood&&(this.mood=t,Uf(this.fc.getContext("2d"),this.L,t,!1),this.ft.needsUpdate=!0)}place(t,e,i,s,r){this.root.position.set(t,e,i),this.root.rotation.y=Math.PI/2-s,this.shU.uG.value.set(t,e,i),this.shU.uN.value.copy(r||Gr)}react(t){this.pose.react=t,this.pose.rt=0}update(t){this.t+=t;let e=this.t,i=this.parts,s=this.pose,r=this.club==="putter";if(s.rt+=t,(this.blinkT-=t)<0){let Ut=this.blinkT>-.12;Uf(this.fc.getContext("2d"),this.L,this.mood,Ut),this.ft.needsUpdate=!0,Ut||(this.blinkT=2+Math.random()*3)}this.reactW=zs(this.reactW,s.react?1:0,7,t);let a=this.reactW,o=s.react||this.lastR;this.lastR=o;let l=s.swing,c=Math.max(0,-l),h=Math.max(0,l),u=Math.sin(e*2)*.008,f=s.idle!==!1&&l===0?Math.sin(e*1.4)*.5:0,d=r?.5:.36-h*.36,m=r?l*.12:l<0?-c*1.45:h*1.6,v=r?0:l<0?-c*.6:h*1.45,p=r?0:l<0?-c*.05:h*.13,g=o==="cheer"?a*Math.max(0,Math.sin(s.rt*7))*.16:0,_=o==="sad"?a:0,T=o==="shiver"?a*Math.sin(e*50)*.008:0,y=Ht(1,0,a),E=he(p*y+T,.9-(r?.03:.045)*y-c*.02-_*.07+g+u*.5,(-.09-(r?.05:0))*y*(1-h)),b=Ht(d,_*.42-(o==="cheer"?.08:0),a);i.hips.position.copy(E),i.hips.rotation.set(.12*y,v*y,0);let x=he(E.x*.6-(r?0:c*.02)*y,E.y+.44*Math.cos(b)+u,E.z+.44*Math.sin(b));i.chest.position.copy(x),i.chest.rotation.set(0,0,0),i.chest.rotateX(b*.95),i.chest.rotateY(m*y),h>0&&i.chest.rotateZ(h*.1*y);let M=i.chest.quaternion,R=he(0,.17,0).applyQuaternion(M).add(x),A=he(0,.255,Ht(.05,.02,a)).applyAxisAngle(iv,b*.7).add(he(0,.17,0).applyQuaternion(M)).add(x);i.head.position.copy(A),this.link(i.neck,R,A.clone().lerp(R,.3));let I=de(.35,.9,h);i.head.rotation.set(0,0,0,"YXZ"),i.head.rotation.y=Ht(Ht(c*-.12,1.45,I)+f*.25*(r?1.2:1),o==="cheer"?.5:.25,a),i.head.rotation.x=Ht(Ht(.52,-.08,I),_*.6-(o==="cheer"?.15:0)+.05,a);let U=he(0,x.y+.08,x.z),L=this.ballZ(),O=he(0,.05-U.y,L-U.z).normalize(),G=r?.58:.6,q=r?l*.4:l<0?-el(c)*2.45:h*2.7,H=r?0:l<0?-de(.1,1,c)*1.55:de(.12,1,h)*1.75,K=r?0:(l<0?c:h)*.16,W=he(0,O.y,O.z*(1-K*1.6)).normalize(),Q=Ut=>he(Math.sin(Ut),0,0).addScaledVector(W,Math.cos(Ut)),ht=U.clone().addScaledVector(Q(q),G*(1-.12*(l<0?c:h))),yt=Q(q+H);ht.z+=.05*c,ht.y-=.03*c,(l===0||Math.abs(l)<.02)&&(ht.x+=f*.004);let Zt=he(f*.02*(r?.3:1),.02,L).sub(ht),Z=1-de(0,.28,Math.abs(l));yt.lerp(Zt.normalize(),Z*(r?.4:1)).normalize();let rt=he(-.24,x.y-.42,.12),Mt=he(.25,x.y-.42,.12),Rt=he(-.25,-1,.15).normalize();o==="cheer"?(Mt.set(.26,x.y+.52+Math.sin(s.rt*14)*.05,.14),rt.set(-.34,x.y-.1,.25),Rt.set(-.4,1,.1).normalize()):o==="sad"?(Mt.set(.16,x.y-.5,.2),rt.set(-.18,x.y-.5,.2)):o==="think"?(Mt.set(.05,x.y+.12,.25),rt.set(-.22,x.y-.36,.16)):o==="shiver"?(Mt.set(-.13,x.y-.05,.2),rt.set(.13,x.y-.12,.21),Rt.set(.2,-1,.1).normalize()):o==="point"&&Mt.set(.62,x.y+.12,.2);let dt=ht.clone().addScaledVector(yt,.05).lerp(rt,a),Bt=ht.clone().addScaledVector(yt,-.045).lerp(Mt,a);for(let Ut=0;Ut<2;Ut++){let Et=Ut?1:-1,jt=this.L.fem?.175:.205,se=he(Et*jt,.07,0).applyQuaternion(M).add(x),Vt=Ut?Bt:dt,Ce=he(Et*.55,-.8,-.35-a*.3).applyAxisAngle(Gr,m*y*.6),re=this.ik(se,Vt,.31,.31,Ce,Ff).clone();this.link(i.ua[Ut],se,re),this.link(i.sl[Ut],se,se.clone().lerp(re,.55)),this.link(i.fa[Ut],re,Vt),i.hand[Ut].position.copy(Vt);let ni=he(Et*.09,-.04,0).applyAxisAngle(Gr,v*y*.8).add(E),pe=this.club==="driver"?.23:r?.15:.19,Ie=he(Et*Ht(pe,.13,a),.07+g*(o==="cheer"?1:0),0),me=0,Ye=Et*.25;!Ut&&!r&&(me=de(.25,1,h)*y,Ie.y+=me*.12,Ie.x+=me*.05,Ie.z+=me*.03,Ye=Ht(-.25,1.3,me));let Ze=this.ik(ni,Ie,.42,.42,he(Et*.18+(Ut?0:me),0,1),Ff).clone();this.link(i.th[Ut],ni,Ze),this.link(i.sh[Ut],Ze,Ie),i.kn[Ut].position.copy(Ze),i.foot[Ut].position.set(Ie.x,Ie.y-.07-me*.03,Ie.z),i.foot[Ut].rotation.set(me*.95,Ye,0,"YXZ")}if(i.club.position.copy(ht).lerp(rt,a).addScaledVector(yt,-.08*y),li.copy(yt).lerp(Rt,a).normalize(),i.club.quaternion.setFromUnitVectors(lh.set(0,-1,0),li),r||(Of.setFromAxisAngle(li,-q*0),i.club.quaternion.premultiply(Of)),this.headLocal=i.club.position.clone().addScaledVector(li,this.clubLen),this.tail){let Ut=ie.uWind.value,Et=Math.min(1,Ut.length()/12),jt=this.root.rotation.y,se=Ut.x*Math.cos(jt)-Ut.y*Math.sin(jt),Vt=Ut.x*Math.sin(jt)+Ut.y*Math.cos(jt);this.tailSeg.forEach((Ce,re)=>{Ce.rotation.x=(re?.05:.6)-Vt*.018+Math.sin(e*(2.2+Et*5)-re*.7)*(.05+Et*.1)-i.head.rotation.x*(re?0:.7),Ce.rotation.z=se*.03+Math.sin(e*1.9-re*.6)*.06})}}ballZ(){return{driver:.86,iron:.72,wedge:.64,putter:.42}[this.club]}clubHeadWorld(t){return t.copy(this.headLocal).applyMatrix4(this.root.matrixWorld)}};var ml=900,nv={dot:0,petal:1,star:2,ring:3,puff:4,shard:5},gl=class{constructor(t){let e=this.g=new Ls;e.setAttribute("position",new Ot([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(ml*4),this.b=new Float32Array(ml*4),this.c=new Float32Array(ml*4);for(let[i,s]of[["pa","a"],["pb","b"],["pc","c"]])e.setAttribute(i,new En(this[s],4).setUsage(Rc));this.m=new Qt(e,new Me({transparent:!0,depthWrite:!1,uniforms:{...ie},vertexShader:`${ii} attribute vec4 pa,pb,pc;varying vec2 q;varying vec4 vc;varying float vs; void main(){ q=position.xy;vc=pc;vs=pb.y; float c=cos(pb.x),s=sin(pb.x); vec4 v=viewMatrix*vec4(pa.xyz,1.); vec2 o=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*pa.w; if(vs>.5&&vs<1.5)o*=vec2(1.,.35+.65*abs(cos(pb.x*1.7))); v.xy+=o; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 q;varying vec4 vc;varying float vs; void main(){ float r=length(q),a=1.; vec3 c=vc.rgb;
        if(vs<.5){ a=step(r,1.); c=mix(c,c*.7,step(.72,r)); } else if(vs<1.5){ float w=.55*(1.-q.y*q.y)*(q.y>0.?1.:1.1); a=step(abs(q.x),w)*step(.12,length(q-vec2(0.,1.))); c=mix(c,vec3(1.),smoothstep(.2,-.8,q.y)*.4); }
        else if(vs<2.5){ float n=atan(q.y,q.x); a=step(r,.35+.65*pow(abs(cos(n*2.)),6.)); } else if(vs<3.5){ a=smoothstep(.09,.05,abs(r-.88)); } else if(vs<4.5){ a=step(r,1.); c=mix(c,c*.82,step(.25,q.x*.5-q.y*.6)); } else { a=step(abs(q.x),.28*(1.-abs(q.y))); }
        a*=vc.a; if(a<.02)discard; gl_FragColor=vec4(c,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m),this.p=[],this.k=new Wt,this.amb={},this.ambient(t,"petal",420,"vec3 box=vec3(46.,20.,46.); vec3 v=vec3(uOff.x,-uTime*1.1,uOff.y); vec3 p=mod(sd.xyz*box+v*(.8+sd.w*.4)+vec3(sin(uTime*1.3+sd.w*40.)*.9,0.,cos(uTime+sd.w*60.)*.9)-cc,box)-box*.5; float an=uTime*(1.+sd.w*2.)+sd.x*30.; vec2 o=position.xy*vec2(.62,1.)*mix(.07,.13,sd.w); o=vec2(cos(an)*o.x-sin(an)*o.y,sin(an)*o.x+cos(an)*o.y)*vec2(1.,.35+.65*abs(sin(an*.8))); vec4 e=viewMatrix*vec4(p+cc,1.); e.xy+=o; al=smoothstep(2.4,4.5,-e.z)*(1.-smoothstep(17.,23.,length(p)));","float w=.62*(1.-q.y*q.y); if(abs(q.x)>w||length(q-vec2(0.,1.))<.2)discard; c=mix(uC,uC2,step(.0,q.x+q.y*.3)); a=1.;"),this.ambient(t,"rain",1100,"vec3 box=vec3(34.,22.,34.); vec3 v=vec3(uOff.x*.8,-uTime*30.,uOff.y*.8); vec3 p=mod(sd.xyz*box+v-cc,box)-box*.5; vec3 d=normalize(vec3(uWind.x*.8,-30.,uWind.y*.8)); vec4 e=viewMatrix*vec4(p+cc+d*position.y*.75,1.); e.x+=position.x*.012; al=smoothstep(2.,5.,-e.z)*step(sd.w,uRain);","c=uC; a=.5;"),this.ambient(t,"wind",46,"vec3 box=vec3(60.,18.,60.); float sp=length(uWind); vec3 d=vec3(uWind.x,0.,uWind.y)/max(sp,.01); vec3 v=vec3(uOff.x,0.,uOff.y)*1.8; vec3 p=mod(sd.xyz*box+v*(.8+.5*sd.w)-cc,box)-box*.5; float t=position.y*.5+.5; vec3 u=vec3(-d.z,0.,d.x); float L=clamp(sp*.55,1.,8.); vec3 w=p+cc+d*position.y*L; w.y+=sin(t*5.+uTime*2.+sd.x*9.)*.35+position.x*.035; w+=u*sin(t*4.+sd.y*20.)*.3; vec4 e=viewMatrix*vec4(w,1.); al=smoothstep(3.,8.,-e.z)*sin(t*3.1416)*smoothstep(3.5,10.,sp)*(1.-smoothstep(20.,29.,length(p)))*(.35+.65*sd.w);","c=uC; a=.8;",14)}ambient(t,e,i,s,r,a=1){let o=new Pi(2,2,1,a),l=new Ls;l.index=o.index,l.setAttribute("position",o.attributes.position);let c=new Float32Array(i*4);for(let f=0;f<c.length;f++)c[f]=Math.random();l.setAttribute("sd",new En(c,4)),l.instanceCount=i;let h={...ie,cc:{value:new D},uOff:{value:new xt},uC:{value:Ee("#fff")},uC2:{value:Ee("#fff")}},u=new Qt(l,new Me({transparent:!0,depthWrite:!1,side:xe,uniforms:h,vertexShader:`${ii} attribute vec4 sd;uniform vec3 cc;uniform vec2 uOff;varying vec2 q;varying float al; void main(){ q=position.xy; ${s} gl_Position=projectionMatrix*e; }`,fragmentShader:`uniform vec3 uC,uC2;varying vec2 q;varying float al; void main(){ if(al<.02)discard; vec3 c=uC; float a=1.; ${r} gl_FragColor=vec4(c,a*al); }`}));u.frustumCulled=!1,u.renderOrder=7,t.add(u),this.amb[e]={m:u,u:h,n:i}}theme(t){let e=this.amb.petal,i={sakura:["#ffc4dc","#ff9cc6",420],cliff:["#e9f5d0","#b9d98a",90],neon:["#ff8bea","#5ff4ff",260]}[t];e.u.uC.value.set(i[0]),e.u.uC2.value.set(i[1]),e.m.geometry.instanceCount=i[2]}add(t){this.p.length>=ml&&this.p.shift(),this.p.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:-9,drag:.5,size:.1,grow:0,rot:Math.random()*Xe,spin:0,life:1,t:0,color:"#fff",shape:"dot",fade:.4},t))}burst(t,e){for(let i=0;i<t;i++)this.add(e(i,i/t))}sand(t,e,i,s=1){this.burst(Math.round(34*s),()=>{let r=Math.random()*Xe,a=Math.random()*3.2*s;return{x:t,y:e+.1,z:i,vx:Math.cos(r)*a,vz:Math.sin(r)*a,vy:2.5+Math.random()*5.5*s,size:.05+Math.random()*.13,color:Math.random()<.5?"#ffe9b0":"#e2bd77",life:.7+Math.random()*.6,shape:"dot"}}),this.burst(8,()=>{let r=Math.random()*Xe;return{x:t,y:e+.3,z:i,vx:Math.cos(r)*1.8,vz:Math.sin(r)*1.8,vy:.9,g:0,drag:2,size:.35,grow:1.4,color:"#fff2cf",life:.8,shape:"puff",fade:1}})}splash(t,e,i){this.burst(46,()=>{let s=Math.random()*Xe,r=.6+Math.random()*2.6;return{x:t,y:e,z:i,vx:Math.cos(s)*r,vz:Math.sin(s)*r,vy:4+Math.random()*7,size:.06+Math.random()*.15,color:["#fff","#bff0ff","#6fd3f7"][Math.random()*3|0],life:1.2,shape:"dot"}});for(let s=0;s<3;s++)this.add({x:t,y:e+.2,z:i,g:0,size:.3,grow:3+s*1.6,color:"#fff",life:.7+s*.2,shape:"ring",fade:1})}dust(t,e,i,s=1,r=["#ffffff","#c9f29a","#8fdc5e"]){this.burst(Math.round(12*s),()=>{let a=Math.random()*Xe,o=Math.random()*2.4*s;return{x:t,y:e+.05,z:i,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:1+Math.random()*3*s,size:.05+Math.random()*.09,color:r[Math.random()*r.length|0],life:.6,shape:Math.random()<.5?"shard":"dot",spin:8}})}impact(t,e,i,s="#fff",r=1){this.add({x:t,y:e,z:i,g:0,size:.2,grow:5*r,color:s,life:.32,shape:"ring",fade:1}),this.add({x:t,y:e,z:i,g:0,size:.5*r,grow:1.5,color:"#fff",life:.14,shape:"star",fade:.5,spin:3}),this.burst(Math.round(18*r),()=>{let a=Math.random()*Xe,o=Math.random()*1.4,l=4+Math.random()*7*r;return{x:t,y:e,z:i,vx:Math.cos(a)*Math.cos(o)*l,vy:Math.sin(o)*l,vz:Math.sin(a)*Math.cos(o)*l,g:-4,drag:2.4,size:.05+Math.random()*.08,color:Math.random()<.5?s:"#fff",life:.5,shape:"star"}})}petals(t,e,i,s=40,r=["#ffc4dc","#ff9cc6","#fff"]){this.burst(s,()=>{let a=Math.random()*Xe,o=1+Math.random()*4;return{x:t,y:e+Math.random()*2,z:i,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:2+Math.random()*5,g:-3,drag:1.2,size:.1+Math.random()*.1,color:r[Math.random()*r.length|0],life:2+Math.random(),shape:"petal",spin:4*(Math.random()-.5)}})}confetti(t,e,i){this.petals(t,e,i,70,["#ffe14f","#ff7fb2","#5cc6ee","#fff","#8fdc5e"]);for(let s=0;s<14;s++){let r=Math.random()*Xe;this.add({x:t,y:e,z:i,vx:Math.cos(r)*3,vz:Math.sin(r)*3,vy:6+Math.random()*4,g:-7,size:.22,color:"#ffe14f",life:1.4,shape:"star",spin:6})}}update(t,e,i){for(let a in this.amb){let o=this.amb[a];o.u.cc.value.copy(e.position),o.u.uOff.value.x+=i.x*t*(a==="rain"?1.2:.8),o.u.uOff.value.y+=i.z*t*(a==="rain"?1.2:.8)}this.amb.rain.m.visible=ie.uRain.value>.02;let s=0,r=this.p;for(let a=r.length-1;a>=0;a--){let o=r[a];o.t+=t,o.t>=o.life&&(r[a]=r[r.length-1],r.pop())}for(let a of r){let o=Math.exp(-a.drag*t);a.vx*=o,a.vz*=o,a.vy=a.vy*o+a.g*t,a.x+=(a.vx+(a.shape==="petal"?i.x*.3:0))*t,a.y+=a.vy*t,a.z+=(a.vz+(a.shape==="petal"?i.z*.3:0))*t,a.size+=a.grow*t,a.rot+=a.spin*t;let l=this.k.set(a.color),c=s*4,h=(a.life-a.t)/a.life;this.a[c]=a.x,this.a[c+1]=a.y,this.a[c+2]=a.z,this.a[c+3]=a.size,this.b[c]=a.rot,this.b[c+1]=nv[a.shape],this.c[c]=l.r,this.c[c+1]=l.g,this.c[c+2]=l.b,this.c[c+3]=Math.min(1,h/a.fade),s++}this.g.instanceCount=s;for(let a of["pa","pb","pc"])this.g.attributes[a].needsUpdate=!0}};var sv=0,rv={calm:1,focus:.7,happy:0,shock:1.18,angry:.68,sad:.72,smug:.58,broken:-1,power:.85},kf=(n,t,e,i,s,r)=>{let a=rv[i]??1,o="";for(let l of[-1,1]){let c=100+l*27,h=112;if(a===0)o+=`<path d="M${c-15} ${h+5}Q${c} ${h-15} ${c+15} ${h+5}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>`;else if(a<0)o+=`<g fill="none" stroke="${e}" stroke-width="4"><path d="M${c} ${h}m-12 0a12 12 0 1 0 12-12a8 8 0 1 0 6 14a4 4 0 1 0-6-4"/></g>`;else{let u=19*a,f="e"+ ++sv;o+=`<clipPath id="${f}"><path d="M${c-15} ${h+1}Q${c-14} ${h-u} ${c+l*2} ${h-u}Q${c+15} ${h-u} ${c+15} ${h+1}Q${c+12} ${h+u*.95} ${c} ${h+u*.95}Q${c-12} ${h+u*.95} ${c-15} ${h+1}Z"/></clipPath><g clip-path="url(#${f})"><rect x="${c-18}" y="${h-26}" width="36" height="52" fill="#fff"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${i==="shock"?7.5:11.5}" ry="${i==="shock"?10:16.5}" fill="${n}"/><path d="M${c-14} ${h+4}h28v16h-28z" fill="${t}" opacity=".75" clip-path="url(#${f})"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${r?2.6:i==="shock"?3:5}" ry="${i==="shock"?4:r?12:8.5}" fill="${e}"/><rect x="${c-18}" y="${h-26}" width="36" height="${26-u+7}" fill="${e}" opacity=".28"/><circle cx="${c-5}" cy="${h-6}" r="4.6" fill="#fff"/><circle cx="${c+5}" cy="${h+8}" r="2.4" fill="#fff"/>${s?`<ellipse cx="${c}" cy="${h}" rx="16" ry="18" fill="${s}" opacity=".35"/>`:""}</g><path d="M${c-l*-17} ${h-u*.35}Q${c+l*9} ${h-u*1.2} ${c} ${h-u-1}Q${c-l*12} ${h-u} ${c-l*15.5} ${h-1}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${c+l*15} ${h-u*.4}l${l*7} -5" stroke="${e}" stroke-width="3.6" stroke-linecap="round"/><path d="M${c-6} ${h+u*.95+1}h12" stroke="${e}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`}}return o},Bf=(n,t)=>{let e={calm:[0,0],focus:[6,-2],happy:[-3,-4],shock:[-6,-7],angry:[10,-3],sad:[-8,2],smug:[4,-5],broken:[-9,0],power:[9,-3]}[t]||[0,0],i="";for(let s of[-1,1]){let r=100+s*27,a=85+e[1],o=t==="smug"&&s>0?-6:0;i+=`<path d="M${r-s*13} ${a+e[0]+o}Q${r} ${a-4+o} ${r+s*16} ${a-e[0]*.5+o}" fill="none" stroke="${n}" stroke-width="4.6" stroke-linecap="round"/>`}return i},zf=(n,t,e)=>({calm:`<path d="M91 145Q100 151 109 145" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,focus:`<path d="M92 147L108 146" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,happy:`<path d="M84 140Q100 146 116 140Q113 163 100 163Q87 163 84 140Z" fill="#b8324b" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M91 157Q100 151 109 157Q105 163 100 163Q95 163 91 157Z" fill="#ff8d98"/>${e?'<path d="M89 142l4 8 4-7z" fill="#fff"/>':""}`,shock:`<ellipse cx="100" cy="150" rx="8" ry="11" fill="#8f2440" stroke="${n}" stroke-width="3"/>`,angry:`<path d="M86 142Q100 138 114 142L112 153Q100 149 88 153Z" fill="#fff" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M87 147.500Q100 143.500 113 147.500M95 141v10M105 141v10" stroke="${n}" stroke-width="1.600" fill="none"/>`,sad:`<path d="M90 151Q95 144 100 148Q105 152 110 146" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,smug:`<path d="M88 144Q102 153 115 140" fill="none" stroke="${n}" stroke-width="3.200" stroke-linecap="round"/>${e?'<path d="M107 146l3 7 4-9z" fill="#fff" stroke="'+n+'" stroke-width="1"/>':""}`,broken:`<path d="M84 150Q88 143 92 150T100 150T108 150T116 149" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,power:`<path d="M83 139Q100 145 117 138Q114 160 101 160Q87 160 83 139Z" fill="#8f1f45" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M88 142l4 7 4-6zM106 143l4 6 3-7z" fill="#fff"/>`})[t]||"",Hf="M57 88Q55 128 72 149Q88 168 100 172Q112 168 128 149Q145 128 143 88Q140 52 100 50Q60 52 57 88Z",Gf=n=>n==="angry"?'<g transform="translate(146 62)" stroke="#e5263f" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M-9-3Q-2-2-3-10M3-10Q2-2 9-3M9 4Q2 3 3 11M-3 11Q-2 3-9 4"/></g>':n==="sad"||n==="broken"||n==="shock"?`<path d="M149 72Q159 88 149 93Q139 88 149 72Z" fill="#8fdcff" stroke="#fff" stroke-width="2"/>${n!=="shock"?'<g stroke="#4a3f7a" stroke-width="3" opacity=".45"><path d="M72 58v20M82 55v24M118 55v24M128 58v20"/></g>':""}`:n==="happy"?'<g fill="#ffe14f" stroke="#fff" stroke-width="1.500"><path d="M160 58l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>':"";function av(n,t){let e="#33203a",i=t.hair,s=t.hair2,r=t.fem?`<path d="M52 70Q20 60 18 108Q14 150 40 188Q30 140 50 118Z" fill="${s}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 76Q30 74 29 112Q28 140 38 160" stroke="${i}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M46 60Q40 120 60 158L140 158Q160 120 154 60Z" fill="${s}" stroke="${e}" stroke-width="3.500"/>`:`<path d="M50 120L30 116L44 96L24 78L46 72L34 44L62 48L66 22L90 38L108 14L120 38L146 24L144 50L170 48L156 72L176 84L156 98L168 120L148 120Z" fill="${s}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/>`,a=t.fem?`<path d="M56 104Q50 64 74 52L66 84Q84 74 90 54Q92 74 84 90Q108 78 112 54Q118 72 114 88Q130 78 130 58Q150 70 145 106Q158 84 150 58Q138 30 100 30Q62 30 50 58Q43 84 56 104Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q48 128 54 152Q62 140 63 118Z M144 100Q153 128 147 152Q139 140 138 118Z" fill="${i}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q80 40 100 40" stroke="#fff" stroke-width="5" opacity=".55" fill="none" stroke-linecap="round"/>`:`<path d="M54 108L50 70L62 50L72 92L84 56L92 98L102 56L116 92L122 54L136 88L140 56L150 74L146 108Q164 84 154 56Q138 30 100 30Q62 30 46 56Q38 84 54 108Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M62 48Q80 38 104 39" stroke="#8fa5ff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,o=`<path d="M45 62Q48 40 100 38Q152 40 155 62Q100 48 45 62Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 66Q100 34 160 66Q146 74 100 62Q54 74 40 66Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="100" cy="50" r="6" fill="${t.trim}" stroke="${e}" stroke-width="2"/>`;return`<path d="M24 214Q30 178 78 172L100 188L122 172Q170 178 176 214Z" fill="${t.top}" stroke="${e}" stroke-width="3.500"/><path d="M86 158h28v18q-14 14-28 0z" fill="${t.skin}" stroke="${e}" stroke-width="3"/><path d="M87 164q13 12 26 0v6q-13 10-26 0z" fill="#e9a994" opacity=".7"/><path d="M76 172L100 196L124 172L134 178L104 212H96L66 178Z" fill="${t.trim}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>`.replace(/^/,r)+`<path d="${Hf}" fill="${t.skin}" stroke="${e}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="#e9a994" opacity=".45"/>${n==="shock"||n==="broken"?'<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>':""}<g fill="#ff8a93" opacity="${n==="happy"||n==="angry"?.6:.32}"><ellipse cx="67" cy="136" rx="9" ry="5"/><ellipse cx="133" cy="136" rx="9" ry="5"/></g><path d="M100 127l-3 7h4" fill="none" stroke="#c97f70" stroke-width="2.400" stroke-linecap="round"/>${kf(t.eye,t.eye2,e,n)}${zf(e,n)}${a}${o}${Bf(s,n)}${Gf(n)}`}function ov(n,t){let e={sakura:{ink:"#3a1f3f",hair:"#7be08a",hair2:"#3aa86a",skin:"#fff0ea",e:"#ff4f93",e2:"#ffb0d0",a:"#ff8fbf",a2:"#ffd3e4",robe:"#ffffff",orn:"petal"},storm:{ink:"#1b2140",hair:"#8fd3ff",hair2:"#3f78c9",skin:"#eef3ff",e:"#f3b52a",e2:"#ffe99a",a:"#ffd34d",a2:"#fff3b8",robe:"#2f4c86",orn:"bolt"},neon:{ink:"#14083a",hair:"#c06bff",hair2:"#5a2ad0",skin:"#f3e4ff",e:"#22e6f0",e2:"#c4ffff",a:"#ff4fd8",a2:"#5ff4ff",robe:"#1d1160",orn:"neon"}}[t],i=e.ink,s=n==="power",r=(f,d,m,v,p)=>{let g="";for(let _=0;_<5;_++)g+=`<g transform="translate(${f} ${d}) rotate(${_*72}) scale(${m})"><path d="M0 0Q-9-8-5-17L0-13L5-17Q9-8 0 0Z" fill="${v}" stroke="${i}" stroke-width="${2/m}"/></g>`;return g+`<circle cx="${f}" cy="${d}" r="${3.4*m}" fill="${p}"/>`},a=e.orn==="bolt"?`<path d="M62 46L44 6L58 20L62 2L78 40Z M138 46L156 6L142 20L138 2L122 40Z" fill="${e.a}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/>`:e.orn==="neon"?`<path d="M56 58L36 8L84 38Z M144 58L164 8L116 38Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 46L47 22L72 38Z M143 46L153 22L128 38Z" fill="${e.a}"/>`:`<path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="${i}" stroke-width="10" stroke-linecap="round"/><path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="#b98252" stroke-width="5" stroke-linecap="round"/>`,o=`<path d="M54 56Q14 74 20 134Q4 168 24 204L62 196Q50 150 62 120Z M146 56Q186 74 180 134Q196 168 176 204L138 196Q150 150 138 120Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 84Q26 124 34 160M160 84Q174 124 166 160" stroke="${e.hair}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M48 60Q44 130 62 164L138 164Q156 130 152 60Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500"/>`,l=`<path d="M56 112Q42 76 60 50Q76 28 100 28Q124 28 140 50Q158 76 144 112Q142 84 128 66Q124 92 108 100Q114 80 110 62Q100 92 74 100Q84 82 80 64Q60 82 56 112Z" fill="${e.hair}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q44 140 56 176Q66 150 63 116Z M143 100Q156 140 144 176Q134 150 137 116Z" fill="${e.hair}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q82 36 104 37" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,c=e.orn==="petal"?r(56,56,1,e.a,"#ffe14f")+r(74,40,.6,e.a2,"#ffe14f"):e.orn==="bolt"?`<path d="M100 26l-9 15h8l-5 14 16-19h-9l6-10z" fill="${e.a}" stroke="${i}" stroke-width="2.500" stroke-linejoin="round"/>`:`<path d="M44 78h112l-6 12h-100z" fill="${e.a2}" opacity=".28"/><circle cx="50" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/><circle cx="150" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/>`,h=`<g fill="${e.a}"><path d="M100 72l4 7-4 7-4-7z"/><path d="M66 128l10 4-10 3zM134 128l-10 4 10 3z" opacity=".8"/></g>`;return`${s?`<g fill="${e.a}" opacity=".55"><path d="M100-6L118 40L150 4L146 50L196 34L168 72L208 100L168 112L190 160L150 140H50L10 160L32 112L-8 100L32 72L4 34L54 50L50 4L82 40Z"/></g>`:""}${o}${a}<path d="M18 214Q30 180 76 170L100 186L124 170Q170 180 182 214Z" fill="${e.robe}" stroke="${i}" stroke-width="3.500"/><path d="M86 156h28v18q-14 14-28 0z" fill="${e.skin}" stroke="${i}" stroke-width="3"/><path d="M74 170L100 206L126 170L136 176L106 214H94L64 176Z" fill="${e.a}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="${Hf}" fill="${e.skin}" stroke="${i}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="${e.hair2}" opacity=".22"/>${h}<path d="M100 127l-3 7h4" fill="none" stroke="${i}" opacity=".5" stroke-width="2.200" stroke-linecap="round"/>${kf(e.e,e.e2,i,n,s?e.a2:"",!0)}${zf(i,n,!0)}${l}${c}${Bf(e.hair2,n)}${Gf(n)}`}var lv={hana:{skin:"#ffe3d2",hair:"#ff9455",hair2:"#d9532c",top:"#fff",trim:"#ff5f92",cap:"#ff5f92",eye:"#1fa878",eye2:"#a6f5c8",fem:1},ren:{skin:"#ffe0cb",hair:"#46589a",hair2:"#232c57",top:"#24c0c4",trim:"#fff",cap:"#fff",eye:"#d8862a",eye2:"#ffe08a",fem:0}},ch={};function Ws(n,t="calm",e="sakura"){let i=n+t+e;if(ch[i])return ch[i];let s=n==="spirit"?ov(t,e):av(t,lv[n]);return ch[i]=`<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`}var Hi=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},_n=(n,t="")=>`<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${t}>${n}</svg>`,Vr={gale:_n('<path d="M5 17h24a6 6 0 1 0-6-7M5 26h33a6.500 6.500 0 1 1-6 9M5 35h15a5 5 0 1 1-5 6"/>'),bunker:_n('<path d="M4 34q7-15 20-15t20 15q-6 9-20 9T4 34z" fill="#fff3"/><path d="M24 14V3M13 16L8 7M35 16l5-9M15 32h.1M24 35h.1M32 31h.1"/>'),warp:_n('<path d="M3 32Q13 14 24 27t21-7"/><path d="M3 41q10-16 21-5t21-6" opacity=".6"/><path d="M28 24V4l11 5-11 5" fill="#fff"/>'),growth:_n('<path d="M24 45V25"/><path d="M24 26c-13 2-17-8-9-12C13 4 25 1 27 9c9-4 15 7 8 12-1 5-7 6-11 5z" fill="#fff4"/><path d="M24 36l9-6M24 40l-8-5"/>'),tempest:_n('<path d="M12 25a8 8 0 1 1 3-15 11 11 0 0 1 21 3 7 7 0 0 1 0 12z" fill="#fff3"/><path d="M25 22l-6 10h9l-6 12M10 33l-3 7M38 33l-3 7"/>'),driver:_n('<path d="M34 4L20 31" stroke="#1d1233"/><path d="M8 32q7-8 14-1l4 5q0 8-10 8T7 39z" fill="#ff4f6d" stroke="#1d1233"/>'),iron:_n('<path d="M34 4L20 33" stroke="#1d1233"/><path d="M8 36l13-5 3 11-14 2z" fill="#c9d6ea" stroke="#1d1233"/>'),wedge:_n('<path d="M34 4L21 31" stroke="#1d1233"/><path d="M8 31l14-2 1 14q-11 3-15-12z" fill="#ffd83d" stroke="#1d1233"/>'),putter:_n('<path d="M30 4L25 36" stroke="#1d1233"/><path d="M8 35h20v8H8z" fill="#22b8ee" stroke="#1d1233"/>'),snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#ff4f8b"/><path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#cfc4dc"/><path d="M16 9l6 6M22 9l-6 6"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="#1d1233"><rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/></svg>'},xl=class{constructor(t,e){this.root=t,this.on=e,this.saying={},this.hud=Hi(`<div id="hud" class="off">
      <div class="plate card"><div class="num bang"></div><div class="tx"><b></b><span></span></div></div><canvas id="mini" aria-label="Hole map"></canvas>
      <div class="foe card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="sys"><button data-a="mute" aria-label="Toggle sound"></button><button data-a="pause" aria-label="Pause">${Vr.pause}</button></div>
      <div class="wind"><svg viewBox="-30 -30 60 60"><circle r="26" fill="#fff2" stroke="#fff6" stroke-width="2"/><g class="w"><path d="M0-22L11-2H4.500V19H-4.500V-2H-11Z" fill="#fff" stroke="#1d1233" stroke-width="2.500" stroke-linejoin="round"/></g></svg><b></b> <span>m/s</span></div><div class="lie"></div>
      <div class="me card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar en"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="gp"><div class="clubs">${al.map(r=>`<button data-club="${r}">${Vr[r]}<span>${hi[r].name}</span><small>${hi[r].carry?Fn(hi[r].carry)+"y":"green"}</small></button>`).join("")}</div>
        <div class="gauge"><div class="trk"><div class="fill"></div>${[.25,.5,.75,1].map(r=>`<i class="tk" style="left:${Gi(r)}%"></i>`).join("")}<i class="zone"></i><i class="zone p"></i><i class="lk"></i><i class="cur"></i></div><div class="tg"></div></div>
        <button class="nud l" data-n="-1" aria-label="Aim left">\u25C0</button><button class="nud r" data-n="1" aria-label="Aim right">\u25B6</button><button class="view" data-a="view">Scout</button>
        <div class="spin" aria-label="Spin"><span>SPIN</span><i style="left:50%;top:50%"></i></div><button class="sup bang" data-a="spirit">SPIRIT DRIVE</button><button class="swing bang">SWING<small></small></button></div>
      <div class="cp"><div class="phase"><span></span><div class="tb"><i></i></div></div><div class="powers">${rl.map(r=>`<button class="p-${r}" data-p="${r}" aria-label="${qe[r].name}"><i class="cdw"></i><span class="c"></span><span class="k">${qe[r].key}</span>${Vr[r]}<span>${qe[r].name}</span></button>`).join("")}</div>
        <div class="dial"><span>FLOW</span><svg viewBox="-50 -50 100 100"><circle r="41" fill="#ffffff14" stroke="#fff5" stroke-width="2" stroke-dasharray="3 6"/><g class="d"><path d="M0-38L17-9H7V30H-7V-9H-17Z" fill="#ffd83d" stroke="#1d1233" stroke-width="3" stroke-linejoin="round"/></g></svg></div></div>
      <button class="counter bang hide">COUNTER!<i></i></button></div>`),this.fx=Hi('<div id="fx"></div>'),t.append(this.hud,this.fx),this.q=r=>this.hud.querySelector(r),this.e={num:this.q(".num"),pname:this.q(".plate b"),psub:this.q(".plate span"),wind:this.q(".wind"),wArrow:this.q(".wind .w"),wNum:this.q(".wind b"),lie:this.q(".lie"),gp:this.q(".gp"),cp:this.q(".cp"),swing:this.q(".swing"),cur:this.q(".cur"),lk:this.q(".lk"),fill:this.q(".fill"),zone:this.q(".zone"),zoneP:this.q(".zone.p"),tg:this.q(".tg"),counter:this.q(".counter"),sup:this.q(".sup"),view:this.q(".view"),spinDot:this.q(".spin i"),dial:this.q(".dial .d"),phase:this.q(".phase"),phaseT:this.q(".phase span"),phaseB:this.q(".phase .tb i"),mini:this.q("#mini")};let i=(r,a)=>r.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),a(o)});i(this.e.swing,()=>e.swing()),i(this.q(".gauge"),()=>e.swing()),i(this.e.counter,()=>e.counter());for(let r of this.hud.querySelectorAll("[data-club]"))i(r,()=>e.club(r.dataset.club));for(let r of this.hud.querySelectorAll("[data-p]"))i(r,()=>e.power(r.dataset.p));for(let r of this.hud.querySelectorAll("[data-n]")){i(r,()=>e.nudge(+r.dataset.n));for(let a of["pointerup","pointerleave","pointercancel"])r.addEventListener(a,()=>e.nudge(0))}for(let r of this.hud.querySelectorAll("[data-a]"))r.addEventListener("click",()=>e[r.dataset.a]());this.hud.addEventListener("click",r=>{if(r.detail!==0)return;let a=r.target.closest("button");a&&(a.dataset.club?e.club(a.dataset.club):a.dataset.p?e.power(a.dataset.p):a===this.e.swing?e.swing():a===this.e.counter&&e.counter())});let s=(r,a)=>{let o=!1;r.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),o=!0,r.setPointerCapture(l.pointerId),a(l,r.getBoundingClientRect())}),r.addEventListener("pointermove",l=>o&&a(l,r.getBoundingClientRect()));for(let l of["pointerup","pointercancel"])r.addEventListener(l,()=>o=!1)};s(this.q(".spin"),(r,a)=>{let o=(r.clientX-a.left)/a.width*2-1,l=(r.clientY-a.top)/a.height*2-1,c=Math.hypot(o,l);c>.75&&(o*=.75/c,l*=.75/c),c<.16&&(o=l=0),e.spin(o/.75,l/.75)}),s(this.q(".dial"),(r,a)=>e.dial(Math.atan2(r.clientX-a.left-a.width/2,-(r.clientY-a.top-a.height/2)))),s(this.e.mini,(r,a)=>e.mini((r.clientX-a.left)/a.width,(r.clientY-a.top)/a.height)),this.sound(!1)}sound(t){this.q("[data-a=mute]").innerHTML=t?Vr.mute:Vr.snd}mode(t){this.modeName=t,this.hud.classList.toggle("course",t==="course"),this.e.gp.classList.toggle("hide",t!=="golfer"),this.e.cp.classList.toggle("hide",t!=="course"),this.q(".foe .bar").classList.toggle("en",t==="golfer")}busy(t){t!==this._b&&(this._b=t,this.hud.classList.toggle("busy",t))}show(t){this.hud.classList.toggle("off",!t)}hole(t,e){this.e.num.textContent=t+1,this.e.pname.textContent=e.name}sub(t){t!==this._sub&&(this.e.psub.innerHTML=this._sub=t)}wind(t,e,i){this.e.wArrow.setAttribute("transform",`rotate(${(e*57.3).toFixed(1)}) scale(${(.72+Math.min(.4,t/28)).toFixed(2)})`);let s=t.toFixed(1);s!==this._w&&(this.e.wNum.textContent=this._w=s),this.e.wind.classList.toggle("hot",i)}lie(t){t!==this._l&&(this.e.lie.textContent=this._l=t)}who(t,e,i){let s=this.q(`.${t} .n`),r=this.q(`.${t} .x`);e!=null&&(s.textContent=e),i!=null&&r.textContent!==i&&(r.textContent=i)}face(t,e,i,s){let r=e+i+s;if(this._f||(this._f={}),this._f[t]===r)return;this._f[t]=r;let a=this.q(`.${t} .pt`);a.className=`pt ${e} ${e==="spirit"?s:""}`,a.innerHTML=Ws(e,i,s),a.offsetWidth,a.classList.add(i==="shock"||i==="angry"?"shk":"pop")}bar(t,e){let i=this.q(`.${t} .bar`);for(let s of i.children)s.style.transform=`scaleX(${_t(e)})`;i.classList.contains("en")||(i.classList.toggle("low",e<.3),i.classList.toggle("mid",e>=.3&&e<.6))}say(t,e,i=2.4){let s=this.q(`.${t} .say`);s.textContent=e,s.classList.add("on"),clearTimeout(this.saying[t]),this.saying[t]=setTimeout(()=>s.classList.remove("on"),i*1e3)}club(t,e){for(let i of this.hud.querySelectorAll("[data-club]"))i.classList.toggle("on",i.dataset.club===t)}gauge(t){let e=this.e;e.fill.style.transform=`scaleX(${1-Gi(t.lock??t.p)/100})`,e.fill.style.opacity=t.phase?.62:.4,e.cur.style.left=Gi(t.p)+"%",e.cur.style.display=t.phase?"":"none",e.lk.style.display=t.lock!=null?"":"none",t.lock!=null&&(e.lk.style.left=Gi(t.lock)+"%"),e.zone.style.left=Gi(-t.zone)+"%",e.zone.style.width=Gi(t.zone)-Gi(-t.zone)+"%",e.zoneP.style.left=Gi(-t.zone*.36)+"%",e.zoneP.style.width=Gi(t.zone*.36)-Gi(-t.zone*.36)+"%",e.tg.style.left=Gi(t.target)+"%",t.label!==this._gl&&(e.tg.textContent=this._gl=t.label);let i=["SWING","POWER","STRIKE"][t.phase],s=["tap to start","tap to lock","tap on pink"][t.phase];i!==this._sw&&(this._sw=i,e.swing.firstChild.textContent=i,e.swing.lastChild.textContent=s,e.swing.classList.toggle("go",t.phase>0))}spin(t,e){this.e.spinDot.style.left=50+t*34+"%",this.e.spinDot.style.top=50+e*34+"%"}spirit(t,e){this.e.sup.classList.toggle("hide",!t),this.e.sup.classList.toggle("on",e),this.e.sup.textContent=e?"SPIRIT: ON":"SPIRIT DRIVE"}counter(t){this.e.counter.classList.toggle("hide",!t)}powers(t,e){for(let i of this.hud.querySelectorAll("[data-p]")){let s=i.dataset.p,r=t.cds[s]/qe[s].cd,a=e.ok(s);i.querySelector(".cdw").style.transform=`scaleY(${r.toFixed(3)})`;let o="\u25C6"+t.cost(s,e.rush),l=i.querySelector(".c");l.textContent!==o&&(l.textContent=o),i.classList.toggle("no",!a),i.classList.toggle("hot",a&&e.now)}}dial(t){this.e.dial.setAttribute("transform",`rotate(${(t*57.3).toFixed(1)})`)}phase(t,e,i){t!==this._ph&&(this.e.phaseT.textContent=this._ph=t),this.e.phaseB.style.transform=`scaleX(${_t(e)})`,this.e.phase.classList.toggle("now",!!i)}put(t,e){return this.fx.append(t),setTimeout(()=>t.remove(),e),t}call(t,e={}){for(let r of this.fx.querySelectorAll(".call"))r.remove();let i=e.d||1.3,s=Hi(`<div class="call ${t.length>11?"l":""} ${e.low?"low":""}" style="--c:${e.c||"#fff"};--d:${i}s"></div>`);if(s.textContent=t,e.sub){let r=document.createElement("small");r.textContent=e.sub,s.append(r)}this.put(s,i*1e3)}kana(t,e,i,s="#fff"){let r=Hi(`<div class="kana" style="left:${e}%;top:${i}%;--c:${s}"></div>`);r.textContent=t,this.put(r,1e3)}flash(t){let e=Hi('<div class="flash"></div>');t&&(e.style.background=t),this.put(e,300)}cut(t){let e=t.d||1.35,i=Hi(`<div class="cut ${t.right?"r":""}" style="--bg:${t.bg};--d:${e}s"><div class="who">${Ws(t.who,t.mood||"power",t.form)}</div><div class="t"></div></div>`),s=i.querySelector(".t");if(s.textContent=t.text,t.sub){let r=document.createElement("small");r.textContent=t.sub,s.append(r)}this.put(i,e*1e3)}toast(t){for(let i of this.fx.querySelectorAll(".toast"))i.remove();let e=Hi('<div class="toast"></div>');e.textContent=t,this.put(e,1500)}pts(t,e,i,s="#fff"){let r=Hi(`<div class="pts" style="left:${e}px;top:${i}px;color:${s}"></div>`);r.textContent=t,this.put(r,1200)}crack(){let t="";for(let e=0;e<16;e++){let i=e/16*6.28+Math.random()*.3,s=50,r=50,a="M50 50";for(let o=1;o<6;o++)s=50+Math.cos(i+(Math.random()-.5)*.35)*o*14,r=50+Math.sin(i+(Math.random()-.5)*.35)*o*14,a+=`L${s} ${r}`;t+=`<path d="${a}"/>`}this.put(Hi(`<svg class="crack" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width=".7">${t}</svg>`),1800)}holeIntro(t,e){let i=Hi(`<div class="holein"><div class="j">${e.jp}</div><span class="par bang">HOLE ${t+1} \xB7 PAR ${e.par} \xB7 ${Fn(Math.hypot(...e.pin))}Y</span><div class="bang">${e.name}</div><p>${e.intro}</p></div>`);return this.put(i,3200)}screen(t,e=""){this.closeScreen(),this.scr=Hi(`<div class="scr ${e}">${t}</div>`),this.root.append(this.scr);let i=this.scr.querySelector("[data-go]");return i&&i.focus({preventScroll:!0}),this.scr}closeScreen(){this.scr&&this.scr.remove(),this.scr=null}bind(t){for(let e of this.scr.querySelectorAll("[data-go]"))e.addEventListener("click",()=>t[e.dataset.go]&&t[e.dataset.go](e))}title(t){let e=t.best;this.screen(`<div class="logo">Fairway<span>Spirits</span><q>You're playing against the golf course, not the other player. So pick a side.</q></div><div><div class="modes">
      <button class="mode g" data-go="golfer"><span class="ar">${Ws("hana","happy")}</span><h2>Play as<br>the Golfer</h2><p>Three holes. One very alive course.${e.golfer!=null?` Best ${vl(e.golfer)}`:""}</p></button>
      <button class="mode c" data-go="course"><span class="ar">${Ws("spirit","smug","sakura")}</span><h2>Play as<br>the Course</h2><p>Bend wind, sand and green. Break the golfer.${e.course!=null?` Best ${e.course}/3 holes`:""}</p></button></div>
      <div class="tbar" style="margin-top:16px"><div class="seg" role="group" aria-label="Difficulty">${["Gentle","Rival","Kami"].map((i,s)=>`<button data-go="diff" data-d="${s}" class="${t.diff===s?"on":""}">${i}</button>`).join("")}</div><button class="btn" data-go="how">How to play</button><button class="btn" data-go="snd">${t.muted?"Sound: off":"Sound: on"}</button></div></div>`,"title")}how(t,e,i){this.screen(`<div class="sheet"><h2>How to play</h2><div class="seg"><button data-go="tg" class="${t==="golfer"?"on":""}">As the Golfer</button><button data-go="tc" class="${t==="course"?"on":""}">As the Course</button></div><div style="margin-top:14px">${t==="golfer"?'<p>Hana Kazemori plays three holes. The Course is awake, it has energy to spend, and it does not want you to score.</p><h3>Swing in three taps</h3><ul><li><b>SWING</b> starts the gauge. Tap again to lock <b>power</b>, then a third time as the marker falls back onto the <b>pink strip</b>. Early hooks left, late slices right.</li><li>The flag on the gauge marks the power your caddie suggests. The dotted arc ignores wind on Rival and Kami, so read the wind arrow.</li><li>Rough, sand and rain shrink the strike zone.</li></ul><h3>Shape it</h3><ul><li>Drag the view (or \u25C0 \u25B6) to aim. Drag the red dot on the ball for spin: low bites, high runs, sides curve.</li><li>On the green, drifting streaks show which way it falls. Red streaks are steep.</li></ul><h3>Fight back</h3><ul><li>When the Course strikes mid-flight, hit <b>COUNTER!</b> in time to blunt it.</li><li>Good shots fill your Spirit bar. Full bar unlocks <b>SPIRIT DRIVE</b>: more distance, wider strike zone, and the wind barely touches it.</li></ul><h3>Keys</h3><div class="keys"><kbd>Space</kbd><span>Swing / Counter</span><kbd>\u2190 \u2192</kbd><span>Aim (Shift for fine)</span><kbd>1 - 4</kbd><span>Clubs</span><kbd>W A S D</kbd><span>Spin (Q resets)</span><kbd>E</kbd><span>Spirit Drive</span><kbd>V</kbd><span>Scout the landing zone</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>':'<p>You are Shibahime, the turf itself. Ren Aokaze is here to beat par. Take each hole by pushing Ren <b>over par</b> or emptying the <b>composure</b> bar. Par is a halve.</p><h3>Your powers cost Spirit</h3><ul><li><b>Gale Shift</b>: throw the wind along your Flow arrow.</li><li><b>Bunker Bloom</b>: raise sand at your reticle. Cast on the same bunker to expand it.</li><li><b>Green Warp</b>: tilt the green along your Flow arrow. Works when the ball is near or on the green.</li><li><b>Overgrowth</b>: sprout trees and deep rough at your reticle.</li><li><b>Tempest</b>: rain kills roll and drains composure.</li></ul><h3>Timing is everything</h3><ul><li>While Ren lines up you see the intended arc. Cast early and Ren may <b>re-plan</b>.</li><li>Cast during the backswing (<b>STRIKE NOW!</b>) for a shakier swing and extra composure damage.</li><li>You can still cast while the ball flies, but sand and trees cost 40% more.</li></ul><h3>Controls</h3><p>Tap the course or the map to move your reticle. Turn the Flow dial to choose direction. Leave both alone and they pick a nasty spot for you.</p><div class="keys" style="margin-top:8px"><kbd>1 - 5</kbd><span>Powers</span><kbd>A D</kbd><span>Turn Flow</span><kbd>Click</kbd><span>Move reticle</span><kbd>V</kbd><span>Switch camera</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>'}</div><div class="row"><button class="btn pri" data-go="ok">${i||"Got it"}</button></div></div>`,"modal"),this.bind({tg:()=>this.how("golfer",e,i),tc:()=>this.how("course",e,i),ok:e})}card(t,e,i,s){let r="",a=0,o=0;return t.forEach((l,c)=>{let h=e[c];h&&(a+=l.par,o+=h.strokes);let u=h?h.strokes-l.par:0;r+=`<tr class="${c===s?"cur":""}"><td>${c+1}. ${l.name}</td><td>${l.par}</td><td>${h?h.strokes+(h.over?"+":""):"\xB7"}</td><td>${h?i==="golfer"?`<span class="tag ${u<0?"w":u>0?"l":"h"}">${_l(h.strokes,l.par)}</span>`:`<span class="tag ${h.win>0?"w":h.win<0?"l":"h"}">${h.win>0?h.broke?"BROKEN":"COURSE":h.win<0?"REN":"HALVED"}</span>`:"\xB7"}</td></tr>`}),`<table><thead><tr><th>Hole</th><th>Par</th><th>${i==="golfer"?"You":"Ren"}</th><th>Result</th></tr></thead><tbody>${r}<tr class="tot"><td>Total</td><td>${a}</td><td>${o}</td><td>${i==="golfer"?vl(o-a):`You ${e.filter(l=>l&&l.win>0).length} : ${e.filter(l=>l&&l.win<0).length} Ren`}</td></tr></tbody></table>`}result(t){this.screen(`<div class="sheet"><div class="res"><div class="pt ${t.who} ${t.who==="spirit"?t.form:""}">${Ws(t.who,t.mood,t.form)}</div><div><div class="big">${t.head}</div><p>${t.quote}</p></div></div>${t.card}<div class="stats">${(t.stats||[]).map(e=>`<span>${e}</span>`).join("")}</div><div class="row">${t.btns.map(([e,i,s])=>`<button class="btn ${s?"pri":""}" data-go="${e}">${i}</button>`).join("")}</div></div>`,"modal")}pause(t){this.screen(`<div class="sheet"><h2>Paused</h2>${t.card}<div class="row" style="justify-content:flex-start"><button class="btn pri" data-go="resume">Resume</button><button class="btn" data-go="how">How to play</button><button class="btn" data-go="music">Music: ${t.music?"on":"off"}</button><button class="btn" data-go="hole">Restart hole</button><button class="btn" data-go="restart">Restart round</button><button class="btn" data-go="title">Quit to title</button></div></div>`,"modal")}mapBase(t){let e=t.T,i=hl[t.hole.id],s=this.e.mini,r=1;s.width=e.nx*r,s.height=e.nz*r;let a=s.getContext("2d"),o=a.createImageData(e.nx,e.nz),l=m=>[1,3,5].map(v=>parseInt(m.slice(v,v+2),16)),c=l(i.rough[0]),h=l(i.fair[0]),u=l(i.green[0]),f=l(i.sand[0]),d=l(i.water[1]);for(let m=0;m<e.nx*e.nz;m++){let v=c,p=1,g=Math.min(e.fair[m],e.green[m])>t.hole.ob;e.h[m]<e.level?v=d:e.sand[m]<0?v=f:e.green[m]<0?v=u:e.fair[m]<0?v=h:p=.9+de(0,1,(e.h[m]-e.h[Math.max(0,m-1)])*1.5+.5)*.2,g&&(p*=.62),o.data.set([v[0]*p,v[1]*p,v[2]*p,255],m*4)}a.putImageData(o,0,0),a.fillStyle=i.neon?"#c43fd0":t.hole.id==="cliff"?"#2d7a5c":"#f391bb";for(let m of t.trees)a.beginPath(),a.arc((m.x-e.x0)/Gt,(m.z-e.z0)/Gt,1.5,0,7),a.fill();this.base=document.createElement("canvas"),this.base.width=s.width,this.base.height=s.height,this.base.getContext("2d").drawImage(s,0,0)}map(t,e){let i=t.T,s=this.e.mini,r=s.getContext("2d"),a=f=>(f-i.x0)/Gt,o=f=>(f-i.z0)/Gt;if(!this.base)return;r.drawImage(this.base,0,0);for(let f of t.bunkers)r.fillStyle="#ffd978",r.strokeStyle="#1d1233",r.lineWidth=1,r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Gt),0,7),r.fill(),r.stroke();for(let f of t.patches)r.fillStyle="#ff6fb0",r.strokeStyle="#1d1233",r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Gt),0,7),r.fill(),r.stroke();((f,d,m,v)=>{if(!(!f||f.length<6)){r.strokeStyle=d,r.lineWidth=m,r.setLineDash(v||[]),r.beginPath();for(let p=0;p<f.length;p+=9)r.lineTo(a(f[p]),o(f[p+2]));r.stroke(),r.setLineDash([])}})(e.path,"#fff",2.4,[5,4]);let c=(f,d,m)=>{r.fillStyle=m,r.strokeStyle="#1d1233",r.lineWidth=2,r.beginPath(),r.arc(a(f.x),o(f.z),d,0,7),r.fill(),r.stroke()};r.strokeStyle="#1d1233",r.lineWidth=2,r.fillStyle="#ff3d64";let h=a(i.pin.x),u=o(i.pin.z);r.beginPath(),r.moveTo(h,u),r.lineTo(h,u-15),r.lineTo(h+11,u-10.5),r.lineTo(h,u-6),r.fill(),r.stroke(),e.land&&c(e.land,3.6,"#ffd83d"),e.ret&&(r.strokeStyle="#fff",r.lineWidth=2.6,r.beginPath(),r.arc(a(e.ret.x),o(e.ret.z),7,0,7),r.moveTo(a(e.ret.x)-11,o(e.ret.z)),r.lineTo(a(e.ret.x)+11,o(e.ret.z)),r.moveTo(a(e.ret.x),o(e.ret.z)-11),r.lineTo(a(e.ret.x),o(e.ret.z)+11),r.stroke()),c(e.ball,4,"#fff")}},Gi=n=>_t((n+.14)/1.28)*100,vl=n=>n===0?"E":n>0?"+"+n:""+n,_l=(n,t)=>n===1?"HOLE IN ONE":{"-3":"ALBATROSS","-2":"EAGLE","-1":"BIRDIE",0:"PAR",1:"BOGEY",2:"DOUBLE"}[n-t]||(n<t?"CONDOR":"+"+(n-t));var an=n=>440*Math.pow(2,(n-69)/12),hh=class{constructor(){this.muted=!1,this.music=!0;try{this.muted=localStorage.getItem("fs-mute")==="1",this.music=localStorage.getItem("fs-music")!=="0"}catch{}this.theme="title",this.step=0}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.music?.32:0,this.mus.connect(this.master);let s=e.sampleRate*2,r=this.nb=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=Math.random()*2-1;let o=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let h=0;h<2;h++){let u=o.getChannelData(h);for(let f=0;f<u.length;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/u.length,3)}this.rev=e.createConvolver(),this.rev.buffer=o;let l=e.createGain();l.gain.value=.35,this.rev.connect(l),l.connect(this.master);let c=(h,u,f)=>{let d=e.createBufferSource();d.buffer=r,d.loop=!0;let m=e.createBiquadFilter();m.type=f,m.frequency.value=h,m.Q.value=u;let v=e.createGain();return v.gain.value=0,d.connect(m),m.connect(v),v.connect(this.sfx),d.start(),{g:v,fl:m}};this.windBed=c(420,1.6,"bandpass"),this.rainBed=c(2600,.4,"highpass"),this.next=e.currentTime+.1,e.state!=="running"&&e.resume().catch(()=>{})}setMute(t){this.muted=t;try{localStorage.setItem("fs-mute",t?"1":"0")}catch{}this.ctx&&this.master.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.03)}setMusic(t){this.music=t;try{localStorage.setItem("fs-music",t?"1":"0")}catch{}this.ctx&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.1)}weather(t,e){if(!this.ctx)return;let i=this.ctx.currentTime;this.windBed.g.gain.setTargetAtTime(_t((t-2)/14,0,.5)*.35,i,.3),this.windBed.fl.frequency.setTargetAtTime(300+t*45,i,.4),this.rainBed.g.gain.setTargetAtTime(e*.07,i,.4)}tone(t,e,i={}){let s=this.ctx;if(!s)return;let r=s.currentTime+(i.at||0),a=s.createOscillator(),o=s.createGain();a.type=i.type||"sine",a.frequency.setValueAtTime(t,r),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,r+e),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(i.v??.3,r+(i.a??.004)),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(i.bus||this.sfx),i.rev&&o.connect(this.rev),a.start(r),a.stop(r+e+.02)}noise(t,e={}){let i=this.ctx;if(!i)return;let s=i.currentTime+(e.at||0),r=i.createBufferSource();r.buffer=this.nb,r.loop=!0;let a=i.createBiquadFilter();a.type=e.type||"bandpass",a.Q.value=e.q??1,a.frequency.setValueAtTime(e.f||1e3,s),e.to&&a.frequency.exponentialRampToValueAtTime(e.to,s+t);let o=i.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(e.v??.3,s+(e.a??.003)),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(o),o.connect(e.bus||this.sfx),e.rev&&o.connect(this.rev),r.start(s,Math.random()),r.stop(s+t+.02)}play(t,e=1){if(!this.ctx)return;let i=(...a)=>this.tone(...a),s=(...a)=>this.noise(...a),r=.95+Math.random()*.1;switch(t){case"hit":s(.05,{f:3800*r,q:.8,v:.8*e}),i(1650*r,.09,{type:"triangle",to:700,v:.5*e}),i(210,.14,{to:70,v:.6*e}),s(.35,{f:2400,to:500,v:.12*e,at:.03,rev:1});break;case"spirit":i(120,.7,{type:"sawtooth",to:40,v:.4}),s(.9,{f:600,to:5200,v:.35,rev:1});for(let a of[64,71,76,83])i(an(a),.9,{type:"triangle",v:.14,rev:1});break;case"putt":i(950*r,.06,{type:"triangle",to:520,v:.45}),s(.03,{f:2600,v:.3});break;case"whoosh":s(.32,{f:500,to:2600,q:1.4,v:.4,a:.12});break;case"gale":s(1.5,{f:240,to:1500,q:2.2,v:.6,a:.45,rev:1}),s(1.1,{f:900,to:400,q:3,v:.25,a:.5,at:.3});break;case"bounce":i(230*r,.09,{to:110,v:.35*e}),s(.05,{f:900,v:.2*e});break;case"sand":s(.28,{f:1500,to:420,q:.6,v:.6}),i(110,.18,{to:45,v:.5});break;case"splash":s(.55,{f:1800,to:380,q:.6,v:.65,rev:1});for(let a=0;a<6;a++)i(500+Math.random()*900,.09,{to:1500,v:.1,at:.12+a*.07});break;case"tree":for(let a=0;a<4;a++)s(.09,{f:2400+Math.random()*2200,v:.3,at:a*.045});i(320,.07,{type:"square",to:150,v:.12});break;case"pin":i(1900,.5,{type:"triangle",v:.3,rev:1}),i(2850,.35,{v:.15,rev:1});break;case"cup":[0,.07,.13,.18,.22].forEach((a,o)=>{i(760-o*60+Math.random()*80,.07,{type:"square",v:.16-o*.022,at:a}),s(.03,{f:1700,v:.25-o*.03,at:a})}),i(170,.25,{to:90,v:.4,at:.24});break;case"lip":i(1300,.09,{type:"triangle",v:.3}),i(880,.14,{type:"triangle",v:.25,at:.08});break;case"tick":i(1100,.035,{type:"square",v:.07});break;case"tap":i(720,.06,{type:"triangle",to:1050,v:.2});break;case"lock":i(880,.08,{type:"square",v:.13}),i(1320,.1,{type:"square",v:.1,at:.04});break;case"perfect":[76,83,88].forEach((a,o)=>i(an(a),.4,{type:"triangle",v:.2,at:o*.05,rev:1}));break;case"power":[60,64,67,72,76,79,84].forEach((a,o)=>i(an(a),.45,{type:"sawtooth",v:.055,at:o*.035,rev:1})),i(70,.6,{type:"sawtooth",to:280,v:.2});break;case"bloom":i(55,.9,{type:"sawtooth",to:95,v:.4}),s(.9,{f:180,to:700,q:.8,v:.5,a:.25});break;case"grow":for(let a=0;a<8;a++)i(180+a*75,.16,{type:"triangle",to:260+a*110,v:.13,at:a*.055});s(.7,{f:2600,to:4200,v:.16,a:.3});break;case"warp":i(150,1.1,{to:420,v:.35,a:.2}),i(156,1.1,{to:400,v:.3,a:.2,type:"triangle"});break;case"thunder":s(.12,{f:3200,q:.5,v:.8}),s(1.8,{f:260,to:60,q:.6,v:.9,a:.04,rev:1,type:"lowpass"});break;case"cheer":s(1.9,{f:1150,to:1500,q:.7,v:.32*e,a:.35,rev:1});for(let a=0;a<14;a++)i(420+Math.random()*520,.35,{type:"sawtooth",to:600+Math.random()*400,v:.018*e,at:.1+Math.random()*.8,rev:1});for(let a=0;a<22;a++)s(.03,{f:1500+Math.random()*900,v:.13*e,at:.2+Math.random()*1.6});break;case"gasp":s(.75,{f:700,to:1700,q:1.6,v:.32,a:.3,rev:1});for(let a=0;a<6;a++)i(330+a*35,.7,{type:"sawtooth",to:240+a*22,v:.02,a:.15,at:.2});break;case"win":[67,72,76,79,84].forEach((a,o)=>{i(an(a),.55,{type:"square",v:.07,at:o*.1,rev:1}),i(an(a-12),.55,{type:"triangle",v:.16,at:o*.1})});break;case"lose":[67,63,60,55].forEach((a,o)=>i(an(a),.6,{type:"triangle",v:.2,at:o*.17,rev:1}));break;case"break":s(.5,{f:5200,to:1500,q:.8,v:.55,rev:1});for(let a=0;a<9;a++)i(1800+Math.random()*2600,.25,{type:"triangle",v:.1,at:Math.random()*.25,rev:1});i(90,.8,{to:32,v:.6});break;case"deny":i(200,.12,{type:"square",v:.1}),i(150,.16,{type:"square",v:.1,at:.09});break}}tick(){let t=this.ctx;if(!t||!this.music||this.muted||t.state!=="running"){t&&(this.next=Math.max(this.next||0,t.currentTime+.05));return}let e={title:[92,[57,60,62,64,67,69,72,74,76],[45,41,48,43],"triangle"],sakura:[100,[62,64,67,69,71,74,76,79,81],[50,47,43,45],"triangle"],cliff:[112,[57,58,62,64,65,69,70,74,76],[45,46,41,38],"triangle"],neon:[122,[57,60,62,63,67,69,72,75,79],[45,45,41,43],"square"]}[this.theme],[i,s,r,a]=e,o=60/i/2;for(;this.next<t.currentTime+.25;){let l=Math.max(0,this.next-t.currentTime),c=this.step++,h=Math.floor(c/8)%4,u=c%8,f=this.mus,d=v=>{let p=Math.sin(v*127.1+this.theme.length*31)*43758.5;return p-Math.floor(p)},m=Math.floor(c/32)%4*32+c%16;if(d(m)<(u%2?.34:.66)){let v=s[Math.floor(d(m+77)*s.length)];this.tone(an(v),.7,{type:a,v:a==="square"?.09:.26,at:l,bus:f,rev:1}),a==="triangle"&&this.tone(an(v+12),.25,{v:.08,at:l,bus:f})}if((u===0||u===5||this.theme==="neon"&&u%2===0)&&this.tone(an(r[h]),.42,{type:this.theme==="neon"?"sawtooth":"triangle",v:this.theme==="neon"?.14:.32,at:l,bus:f}),this.theme!=="title"&&((u===0||u===4&&this.theme==="neon")&&this.tone(120,.14,{to:45,v:.42,at:l,bus:f}),u===4&&this.noise(.09,{f:1900,v:.18,at:l,bus:f}),u%2&&this.noise(.03,{f:7e3,v:.07,at:l,bus:f,type:"highpass"})),u===0)for(let v of[0,7,12,15+(this.theme==="sakura"?1:0)])this.tone(an(r[h]+12+v),o*8,{v:.05,a:.3,at:l,bus:f,rev:1});this.next+=o}}},ft=new hh;var Ae={spirit:{greet:{sakura:["Welcome. Mind the grass. It minds you."],storm:["The sea is hungry today."],neon:["New shrine, same old grudge."]},gale:["Lean on this!","The wind changed its mind.","Breathe in. My turn."],bunker:["Bloom, little desert!","Sand. You looked thirsty.","I grew you a gift."],warp:["Was it always that steep?","The green is a wave. Ride it.","Oops. I shrugged."],growth:["Trees grow fast when I am cross.","Too open. Let me decorate."],tempest:["Rain! Beautiful rain!","Drown your nerve!"],good:["Hmph. Lucky blade of grass.","You read me well.","Do not get comfortable."],bad:["I felt that. It was delicious.","The course remembers.","Down you go."],countered:["You pushed BACK?","Rude!"],lose:["Fine. Take your little flag."],win:["The turf always wins."]},ren:{think:["Let me read this one...","Wind, slope, nerve.","Quiet. I am listening to the grass."],driver:["Full send.","Down the middle."],iron:["Smooth and high.","Pin hunting."],wedge:["Soft hands.","Drop and stop."],putter:["Straight in the heart.","Just roll it."],replan:["Hm! Change of plan.","Saw that. New line.","Not falling for it."],gale:["The flag just flipped!","What is with this wind?!"],bunker:["That was NOT there before!","Did the ground just open?!"],warp:["Is the green... moving?!","Hey! HEY!"],growth:["Trees?! Since when?!","It is growing at me!"],tempest:["Now it rains. Of course.","My grip is slipping..."],good:["Clean!","That is the one.","Felt perfect."],bad:["No no no...","Ugh. Come on.","This place hates me."],low:["Breathe. Just breathe...","Is the course laughing?"],cup:["Let us go!","Read it all the way."],broke:["I... need to sit down."]},hana:{perfect:["Nailed it!"],good:["Yes! Go go go!"],bad:["Eek!","Sorry, ball!"],spirit:["With everything I have!"],counter:["Not today!"],cup:["In the hole!"]}},Re=n=>n[Math.floor(Math.random()*n.length)];var ce=(n=0,t=0,e=0)=>new D(n,t,e),Xs={get:(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},cv={sakura:"sakura",cliff:"storm",neon:"neon"},Vf={gale:"#22b8ee",bunker:"#f0a02a",warp:"#19b573",growth:"#f0468a",tempest:"#6a4be8"},Wr={gale:"\u30D3\u30E5\u30AA\u30AA",bunker:"\u30BA\u30BA\u30BA",warp:"\u30B0\u30CB\u30E3",growth:"\u30CB\u30E7\u30AD",tempest:"\u30B6\u30A2\u30A2",hit:"\u30AB\u30AD\u30FC\u30F3",splash:"\u30C9\u30DC\u30F3",sand:"\u30DC\u30B9\u30C3",tree:"\u30AC\u30B5\u30C3"},os=[{name:"Gentle",skill:.72,regen:4.4,ready:6.2,replan:.3,cEnergy:25,cRegen:1.5,cPow:.7,cRate:.45,gauge:.82,wind:.7},{name:"Rival",skill:1,regen:3.5,ready:5.2,replan:.6,cEnergy:45,cRegen:2.5,cPow:.95,cRate:.75,gauge:1,wind:1},{name:"Kami",skill:1.28,regen:3,ready:4.2,replan:.9,cEnergy:65,cRegen:3.4,cPow:1.15,cRate:1,gauge:1.18,wind:1.15}],yl=class{constructor(t,e,i){let s=this.r=new Ko({canvas:t,antialias:!0,stencil:!0,powerPreference:"high-performance"});s.outputColorSpace=Zn,s.setClearColor("#1d1233"),this.lines=e,this.lctx=e.getContext("2d"),this.scene=new or,this.cam=new ri(50,1,.12,2400),this.pr=Math.min(window.devicePixelRatio||1,2),this.fps=60,this.ui=new xl(i,this.handlers()),this.P=new gl(this.scene);let r=rn(new we(1,16,12),$e({color:"#ffffff",rim:0,shade:"#c6c8ee"}),1.6,.5,"#1d1233");this.ballMesh=r,this.scene.add(r),this.ballSh=new Qt(new An(1,18).rotateX(-Math.PI/2),new ci({color:"#1d1233",transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.ballSh.renderOrder=2,this.scene.add(this.ballSh),this.trail=new as(90,{color:"#ffffff",color2:"#5ff4ff",w:7,fade:1,alpha:.95,order:6}),this.arc=new as(260,{color:"#ffffff",color2:"#1d1233",w:4.2,dash:26,alpha:.95,order:5}),this.flow=new as(24,{color:"#ffd83d",color2:"#1d1233",w:6,dash:4,order:6}),this.scene.add(this.trail.mesh,this.arc.mesh,this.flow.mesh),this.golfers={};for(let a of["hana","ren"]){let o=this.golfers[a]=new pl(a);o.root.visible=!1,this.scene.add(o.root)}this.waits=[],this.t=0,this.scale=1,this.stop=0,this.trauma=0,this.shT=0,this.lineK=0,this.lineGoal=0,this.acc=0,this.speed=1,this.keys={},this.cp=ce(0,5,10),this.cl=ce(),this.fov=50,this.camK=4,this.rig=null,this.diff=Xs.get("fs-diff",1),this.best=Xs.get("fs-best",{}),this.state="boot",this.ball=kn(),this.spinV={x:0,y:0},this.g={phase:0,p:0,lock:null,zone:.05,target:1,label:""},this.input(t),addEventListener("resize",()=>this.resize()),window.visualViewport&&visualViewport.addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&!this.paused&&this.pause(),ft.ctx&&(document.hidden?ft.ctx.suspend():ft.unlock())})}start(){this.toTitle();let t=performance.now(),e=i=>{requestAnimationFrame(e);let s=(i-t)/1e3;if(t=i,!this.manual){this.adapt(s);for(let r=0;r<this.speed;r++)this.update(Math.min(s,.05));this.render()}};requestAnimationFrame(e)}resize(){let t=innerWidth,e=innerHeight;this.W2=t,this.H2=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.lines.width=t,this.lines.height=e}adapt(t){if(!(t>1.5||document.hidden)&&(this.fps=Ht(this.fps,1/Math.max(t,.001),.03),this.adT=(this.adT||0)+t,this.adT>3)){this.adT=0;let e=Math.min(1,window.devicePixelRatio||1)*.7;this.fps<42&&this.pr>e&&(this.pr=Math.max(e,this.pr*.82),this.resize())}}wait(t){return new Promise(e=>this.waits.push({t,ok:e}))}until(t){return new Promise(e=>this.waits.push({f:t,ok:e}))}frame(){return this.wait(0)}tickWaits(t){let e=this.waits;this.waits=[];for(let i of e)i.f?i.f()?i.ok():this.waits.push(i):(i.t-=t)<=0?i.ok():this.waits.push(i)}cancel(){this.waits=[],this.scale=1,this.stop=0,this.lineGoal=0,this.g.phase=0,this.phase="",this.ui.counter(!1),this.ui.fx.replaceChildren(),this.counterCb=null,this.token={}}handlers(){let t=()=>this.playing&&!this.paused;return{swing:()=>t()&&this.tapSwing(),counter:()=>t()&&this.tapCounter(),club:e=>t()&&this.setClub(e),power:e=>t()&&this.playerCast(e),nudge:e=>{this.nud=e,e&&ft.play("tick")},mute:()=>{ft.unlock(),ft.setMute(!ft.muted),this.ui.sound(ft.muted)},pause:()=>this.playing&&this.pause(),view:()=>t()&&this.toggleView(),spirit:()=>t()&&this.toggleSpirit(),spin:(e,i)=>{!t()||this.phase!=="aim"||(this.spinV={x:e,y:i},this.ui.spin(e,i),this.dirty=!0)},dial:e=>{if(!t()||this.mode!=="course")return;let i=e+this.camYaw();this.flowDir={x:Math.sin(i),z:-Math.cos(i)},this.flowSet=!0},mini:(e,i)=>{if(t())if(this.mode==="course"){let s=this.W.T;this.setReticle(s.x0+e*(s.nx-1)*1.5,s.z0+i*(s.nz-1)*1.5)}else this._mv||(this._mv=1,setTimeout(()=>this._mv=0,300),this.toggleView())}}}input(t){let e=null;addEventListener("pointerdown",()=>ft.unlock(),!0),addEventListener("keydown",()=>ft.unlock(),!0),t.addEventListener("pointerdown",i=>{e={x:i.clientX,y:i.clientY,m:0},t.setPointerCapture(i.pointerId),this.playing&&!this.paused&&this.g.phase&&this.tapSwing()}),t.addEventListener("pointermove",i=>{if(!e)return;let s=i.clientX-e.x;e.m+=Math.abs(s)+Math.abs(i.clientY-e.y),e.x=i.clientX,e.y=i.clientY,this.playing&&!this.paused&&this.mode==="golfer"&&this.phase==="aim"&&!this.g.phase&&(this.aim+=s*(this.club==="putter"?.0011:.0019)*(i.pointerType==="touch"?1.25:1),this.dirty=!0)}),t.addEventListener("pointerup",i=>{if(e&&e.m<14&&this.playing&&!this.paused&&this.mode==="course"){let s=this.pickGround(i.clientX,i.clientY);s&&this.setReticle(s.x,s.z)}e=null}),t.addEventListener("pointercancel",()=>e=null);for(let i of["gesturestart","contextmenu","dblclick"])document.addEventListener(i,s=>s.preventDefault());addEventListener("keyup",i=>{this.keys[i.key.toLowerCase()]=!1}),addEventListener("blur",()=>this.keys={}),addEventListener("keydown",i=>{let s=i.key.toLowerCase();if(!(i.metaKey||i.ctrlKey)){if(s==="m")return this.handlers().mute();if(this.playing){if(s==="escape"||s==="p"){this.paused?this.canResume&&this.resume():this.pause();return}if(!this.paused){if(this.keys[s]=!0,s==="v")return this.toggleView();if(this.mode==="golfer"){if(s===" "||s==="enter"){if(i.preventDefault(),i.repeat)return;this.counterCb?this.tapCounter():this.tapSwing()}else if(s>="1"&&s<="4")this.setClub(al[+s-1]);else if(s==="e")this.toggleSpirit();else if("wasdq".includes(s)&&this.phase==="aim"){let r=this.spinV;s==="q"?r.x=r.y=0:(r.x=_t(r.x+(s==="d")*.25-(s==="a")*.25,-1,1),r.y=_t(r.y+(s==="s")*.25-(s==="w")*.25,-1,1)),this.ui.spin(r.x,r.y),this.dirty=!0}}else s>="1"&&s<="5"&&!i.repeat&&this.playerCast(rl[+s-1]);s.startsWith("arrow")&&i.preventDefault()}}}})}pickGround(t,e){let i=this.W.T,s=this.cam.position,r=ce(t/this.W2*2-1,1-e/this.H2*2,.5).unproject(this.cam).sub(s).normalize(),a=0;for(let o=1;o<700;o+=_t((s.y+r.y*o-i.height(s.x+r.x*o,s.z+r.z*o))*.5,.25,12))if(a=o,s.y+r.y*o<=i.height(s.x+r.x*o,s.z+r.z*o)+.05)return{x:s.x+r.x*a,z:s.z+r.z*a};return null}setReticle(t,e){let i=this.W.hole.bounds;this.ret={x:_t(t,i.x0+5,i.x1-5),z:_t(e,-i.d1+5,-i.d0-5)},this.retSet=!0,ft.play("tick")}camYaw(){return Math.atan2(this._look.x,-this._look.z)}loadHole(t){this.HS&&this.HS.dispose(),this.hi=t;let e=xn[t],i=os[this.diff],s=this.W=new Ur({...e,wind:{angle:e.wind.angle+(Math.random()-.5)*.9,speed:e.wind.speed*i.wind}});this.HS=new fl(s),this.scene.add(this.HS.group),this.P.theme(e.id),this.P.p=[],this.form=cv[e.id],this.ball=nh(s),this.trail.set([]),this.arc.set([]),this.flow.set([]),this.tr=[],this.ui.mapBase(s),this.r.compile(this.scene,this.cam)}toTitle(){this.cancel(),this.playing=!1,this.paused=!1,this.mode=null,this.state="title",ft.theme="title",this.ui.show(!1),(!this.HS||this.hi!==0||this.W.bunkers.length||this.W.patches.length)&&this.loadHole(0),this.ball=nh(this.W),this.golfers.ren.root.visible=!1;let t=this.golfers.hana;t.root.visible=!0,t.setClub("driver"),t.pose.swing=0,t.react(null),t.setMood("happy"),this.placeGolfer(t,0),this.titleT=0;let e=!0;this.aim=0,this.rig=s=>{this.titleT+=s;let r=Math.sin(this.titleT*.09)*.35+.35,a=this.W2<this.H2,o=a?7.2:5.6,l=this.W.T.height(0,0),c={p:ce(Math.sin(r)*o+(a?0:-.6),l+1.5,Math.cos(r)*o),l:ce(a?-.6:-2.9,l+(a?.1:.15),-1.5),f:a?50:40,k:e?99:2};return e=!1,c};let i={diff:this.diff,best:this.best,get muted(){return ft.muted}};this.ui.title(i),this.ui.bind({golfer:()=>this.begin("golfer"),course:()=>this.begin("course"),how:()=>{this.ui.how("golfer",()=>this.toTitle())},diff:s=>{this.diff=+s.dataset.d,Xs.set("fs-diff",this.diff),ft.play("tap"),this.toTitleUI(i)},snd:()=>{ft.setMute(!ft.muted),this.ui.sound(ft.muted),this.toTitleUI(i)}})}toTitleUI(){this.toTitle()}begin(t){ft.unlock(),ft.play("power");let e=()=>{this.ui.closeScreen(),this.run(t,0)};this.cancel(),this.mode=t;let i=Xs.get("fs-seen",{});i[t]?e():(i[t]=1,Xs.set("fs-seen",i),this.ui.how(t,e,"Tee off"))}async run(t,e,i){this.cancel();let s=this.token;this.mode=t,this.playing=!0,this.paused=!1,this.state="play",i||(this.rec=[]),this.stat=this.stat&&i?this.stat:{best:0,perfect:0,counters:0,casts:0,timed:0,penal:0},this.me=this.golfers[t==="golfer"?"hana":"ren"];for(let r in this.golfers)this.golfers[r].root.visible=this.golfers[r]===this.me;this.ui.mode(t),this.ui.closeScreen();for(let r=e;r<xn.length;r++){if(await this.playHole(r),s!==this.token)return;let a=await this.holeResult(r);if(s!==this.token)return;a==="again"&&r--}this.finalResult()}pause(){this.paused=!0,this.canResume=!0,this.keys={},this.nud=0;let t=()=>{this.ui.pause({card:this.ui.card(xn,this.rec,this.mode,this.hi),music:ft.music}),this.ui.bind({resume:()=>this.resume(),how:()=>{this.canResume=!1,this.ui.how(this.mode,()=>{this.canResume=!0,t()},"Back")},music:()=>{ft.setMusic(!ft.music),t()},hole:()=>{this.rec.length=this.hi,this.run(this.mode,this.hi,!0)},restart:()=>this.run(this.mode,0),title:()=>this.toTitle()})};t()}resume(){this.paused=!1,this.ui.closeScreen()}placeGolfer(t,e){let i=this.ball,s=this.W.T,r=t.ballZ(),a=i.x-Math.cos(e)*r,o=i.z-Math.sin(e)*r,l={x:0,z:0};s.grad(a,o,l),t.place(a,s.height(a,o),o,e,ce(-l.x,1,-l.z).normalize())}async playHole(t){this.ui.show(!1),this.ui.flash("#1d1233"),await this.frame(),this.loadHole(t);let e=this.W.hole,i=this.W,s=os[this.diff];ft.theme=e.id,this.strokes=0,this.over=null,this.phase="intro",this.aim=0,this.spinV={x:0,y:0},this.lastJ=null,this.view=0,this.sp=new kr(this.mode==="golfer"?{start:s.cEnergy,regen:s.cRegen}:{start:60,regen:s.regen}),this.mode==="golfer"?(this.spirit=t===0?20:_t(this.spirit,0,100),this.spOn=!1):this.comp=100,this.me.setClub(t===1?"iron":"driver"),this.me.pose.swing=0,this.me.react(null),this.placeGolfer(this.me,0),this.ui.hole(t,e),this.names(),this.moods("calm","smug"),this.refreshHud();let r=i.T.fairCurve,a=[[e.pin[0],e.pin[1]+26],[e.pin[0],e.pin[1]],...[...r].reverse().filter((u,f)=>f%14===0),[0,40],[0,-7]].map(([u,f])=>ce(u,0,-f));e.id==="cliff"&&a.splice(2,a.length-3,ce(26,0,-100),ce(20,0,-50));let o=new Rn(a,!1,"centripetal"),l=0,c=!0,h=4.3;for(this.rig=u=>{l=Math.min(1,l+u/h);let f=el(l),d=o.getPointAt(f),m=Math.max(i.T.height(d.x,d.z),i.T.level),v=Ht(15,3,de(.55,1,f))+(e.id==="cliff"?Math.sin(f*3.14)*16:0),p={p:ce(d.x+13*(1-f),m+v,d.z+7*de(.8,1,f)),l:ce(Ht(e.pin[0],0,de(.72,1,f)),Ht(i.T.height(i.T.pin.x,i.T.pin.z)+2,i.T.teeH+1,de(.72,1,f)),Ht(-e.pin[1],-40,de(.72,1,f))),f:52,k:c?99:5};return c=!1,p},this.ui.holeIntro(t,e),ft.play("whoosh"),await this.wait(.3),this.skip=!1,await this.until(()=>l>=1),this.ui.show(!0),this.ui.say(this.mode==="golfer"?"foe":"me",Re(Ae.spirit.greet[this.form]),3);this.over==null;)await(this.mode==="golfer"?this.golferTurn():this.renTurn());this.ui.show(!1)}names(){this.mode==="golfer"?(this.ui.who("foe","Shibahime","the Course"),this.ui.who("me","Hana","Spirit")):(this.ui.who("foe","Ren Aokaze","Composure"),this.ui.who("me","Shibahime","Spirit"))}moods(t,e){t&&(this.gm=t,this.me.setMood({smug:"calm",broken:"sad",power:"happy"}[t]||t)),e&&(this.sm=e);let i=this.mode==="golfer";this.ui.face("foe",i?"spirit":"ren",i?this.sm:this.gm,this.form),this.ui.face("me",i?"hana":"spirit",i?this.gm:this.sm,this.form)}refreshHud(){let t=this.W,e=t.hole,i=zi(t,this.ball);this.ui.sub(`Par ${e.par} \xB7 <em>Shot ${this.strokes+(this.phase==="fly"?0:1)}</em> \xB7 ${i<30?i.toFixed(1)+"m":Fn(i)+"y"}`);let s=t.wind,r=It(s.x,s.z);if(this.ui.wind(r,Math.atan2(s.x,-s.z)-this.camYaw(),!!t.gust),this.ui.lie(Ii[t.surface(this.ball.x,this.ball.z)].label),this.mode==="golfer")this.ui.bar("foe",this.sp.energy/100),this.ui.bar("me",this.spirit/100),this.ui.spirit((this.spirit>=100||this.spOn)&&this.phase==="aim"&&this.club!=="putter",this.spOn),this.ui.gauge(this.g),this.ui.busy(this.phase!=="aim");else{this.ui.bar("foe",this.comp/100),this.ui.bar("me",this.sp.energy/100),this.ui.who("me",null,`\u25C6 ${Math.floor(this.sp.energy)}`),this.ui.powers(this.sp,{rush:this.phase==="fly",now:this.phase==="swing",ok:o=>this.canCast(o)}),!this.flowSet&&this.plan&&(this.flowDir=ll(t,this.ball,this.plan));let a=this.flowDir||{x:1,z:0};this.ui.dial(Math.atan2(a.x,-a.z)-this.camYaw()),this.ui.phase(this.phT||"",this.phV??0,this.phase==="swing")}(this.mapN=(this.mapN||0)+1)%4===0&&this.ui.map(t,{ball:this.ball,path:this.phase==="fly"?null:this.path,land:this.phase==="fly"?null:this.landP,ret:this.mode==="course"?this.ret:null})}async think(t){let e=Af(t||this.W,this.ball,1),i;for(;;){let s=performance.now();do if(i=e.next(),i.done)return i.value;while(performance.now()-s<7);await this.frame()}}calmWorld(){let t=Object.create(this.W);return t.wind={x:0,z:0},t}async golferTurn(){let t=this.W,e=os[this.diff],i=this.ball;this.phase="prep",i.mode="rest",this.spOn=!1,this.cast1=0,this.me.react(null),this.me.pose.swing=0,this.trail.set([]);let s=this.diff===0?t:this.calmWorld(),r=await this.think(s);this.plan=r,this.aim=r.shot.aim,this.caddie=r,this.spinV={x:0,y:0},this.ui.spin(0,0),this.setClub(r.shot.club,!0),this.view=0,this.g={phase:0,p:0,lock:null,zone:.05,target:this.g.target,label:this.g.label},this.placeGolfer(this.me,this.aim),this.moods("focus","calm"),this.rig=this.rigAddress(!0),this.phase="aim",this.dirty=!0;let a=this.club==="putter",o=zi(t,i);this.strokes===this.W.hole.par-1?this.ui.toast("This one for par"):this.strokes===this.W.hole.par-2&&o<25&&this.ui.toast("Birdie chance");let l=this.token,c=!1;this.swung=null;let h=(async()=>{await this.wait(1.6+Math.random()),!(c||l!==this.token)&&await this.courseCast("aim")})();await this.until(()=>this.swung),c=!0;let u=this.swung;this.phase="swing",this.arc.set([]),this.HS.noDecal(0),this.view=0;let f=Ii[t.surface(i.x,i.z)],d=this.spOn,m=_t(u.err,-1,1),v=Math.abs(m),p=1+t.rain*.35;d&&(this.spirit=0,this.moods("power","shock"),this.ui.cut({who:"hana",mood:"power",text:"SPIRIT DRIVE!",sub:Re(Ae.hana.spirit),bg:"#ff4f8b",d:1.4}),ft.play("spirit"),this.lineGoal=.8,await this.wait(1.15),this.lineGoal=0);let g={club:this.club,power:u.power,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,curve:0};a||this.club==="putter"?g.aim-=m*.05:(g.aim-=m*.075*f.disp**.5*p,g.curve=-m*.42,g.power*=1-v*v*.16,d&&(g.boost=1.13,g.windK=.3));let _=v<.12,T=v<.34;_&&this.stat.perfect++,await this.strike(g,{perfect:_,good:T,spirit:d,err:m}),_?this.gain(18):T&&this.gain(8);let y=(async()=>{let E=this.club==="putter";await this.wait(E?.45:1.3),!(this.phase!=="fly"||l!==this.token)&&await this.courseCast("fly")})();await this.fly(),l===this.token&&await this.after(null)}gain(t){let e=this.spirit;this.spirit=_t(this.spirit+t,0,100),e<100&&this.spirit>=100&&(this.ui.toast("Spirit full: SPIRIT DRIVE ready"),ft.play("power"))}setClub(t,e){if(!e&&this.phase!=="aim"||this.g.phase||this.mode!=="golfer")return;this.club=t,this.me.setClub(t),this.placeGolfer(this.me,this.aim),this.ui.club(t),this.ui.e.gp.classList.toggle("putt",t==="putter"),e||ft.play("tap");let i=zi(this.W,this.ball);this.range=eh(i),t==="putter"&&(this.spOn=!1),this.dirty=!0,this.refit=!0}toggleSpirit(){if(!(this.phase!=="aim"||this.g.phase||this.club==="putter")){if(this.spOn)this.spOn=!1;else if(this.spirit>=100)this.spOn=!0;else return ft.play("deny");ft.play("perfect"),this.dirty=!0,this.refit=!0}}toggleView(){this.mode==="golfer"&&(this.phase!=="aim"||this.g.phase)||(this.view=this.view?0:1,ft.play("tap"))}shotNow(t){return{club:this.club,power:t,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,boost:this.spOn?1.13:1,windK:this.spOn?.3:1}}preview(){let t=this.diff===0?this.W:this.calmWorld(),e=t.T,i=this.ball,s=zi(t,i),r=hi[this.club],a=this.caddie.end,o=Math.min(It(a.x-i.x,a.z-i.z),s+3);if(this.refit||!this.tp){let u=1e9,f=d=>{let m=Bn(t,i,this.shotNow(d)),v=It(m.b.x-i.x,m.b.z-i.z),p=Math.abs(v-o)+(m.result==="water"||m.result==="ob"?40:0)+(m.result==="cup"?-5:0);p<u&&(u=p,this.tp=d)};this.caddie.shot.club===this.club&&!this.spOn&&f(_t(this.caddie.shot.power,.05,1));for(let d=.08;d<=1.001;d+=.046)f(d);this.refit=!1}let l=[],c=Bn(t,i,this.shotNow(this.tp),l);this.path=l,this.landP=this.club==="putter"?c.b:c.land,this.setArc(l),this.HS.decal(0,this.landP.x,this.landP.z,this.club==="putter"?.55:_t(s*.022,1.6,4),"#ffd83d",.95,0),this.g.target=this.tp;let h=It(this.landP.x-i.x,this.landP.z-i.z);this.g.label=this.club==="putter"?`${(this.tp*this.range).toFixed(1)} m`:`${Fn(h)} y`,this.g.dist=r.carry}setArc(t){let e=0;for(let i=3;i<t.length;i+=3)e+=It(t[i]-t[i-3],t[i+2]-t[i-1]);this.arc.mat.uniforms.uDash.value=_t(e/(e<40?.7:7),3,40),this.arc.set(hv(t))}tapSwing(){if(this.mode!=="golfer"||this.phase!=="aim")return;let t=this.g;if(t.phase===0)t.phase=1,t.p=0,t.lock=null,this.view=0,ft.play("lock"),this.placeGolfer(this.me,this.aim);else if(t.phase===1){if(t.p<.03)return;t.lock=t.p,t.phase=2,t.since=0,ft.play("lock")}else if(t.phase===2){if(t.p>.26)return;this.finishSwing(t.p)}}finishSwing(t){let e=this.g,i=e.zone;this.swung={power:e.lock,err:_t(t/(i*2.9),-1,1)},e.phase=0}gaugeTick(t){let e=this.g;if(this.phase!=="aim")return;let i=Ii[this.W.surface(this.ball.x,this.ball.z)];if(e.zone=.05/Math.sqrt(i.disp)*(1-this.W.rain*.22)*(this.spOn?1.6:1)*(this.club==="putter"?1.15:1),!e.phase)return;let s=os[this.diff].gauge*(this.club==="putter"?.78:.95);e.phase===1?(e.p+=t*s*(.7+e.p*.42),e.p>=1.12&&(e.p=1.12,e.lock=1.12,e.phase=2)):(e.p-=t*s*1.02,e.p<=-.135&&this.finishSwing(-.14)),this.me.pose.swing=-_t(e.lock??e.p,0,1)*(this.club==="putter",1)}async courseCast(t){let e=this.W,i=os[this.diff],s=this.sp,r=this.ball,a=this.club==="putter",o=this.token;if(Math.random()>i.cRate)return;let l=[];if(t==="aim"?a?l.push("tempest"):l.push("gale","bunker","growth","tempest"):a||zi(e,r)<26?l.push("warp","warp"):l.push("gale","gale","bunker"),t==="fly"&&a&&It(r.vx,r.vz)<.5)return;let c=l.filter(v=>s.can(v,!1)&&!(v==="tempest"&&e.rain>.6));if(!c.length)return;let h=Re(c),u=this.when==="aim"?this.landP:this.landP||r,f=ll(e,r,{shot:{aim:this.aim},end:this.landP||r});if(h==="gale"&&Math.random()<.3){let v=this.aim+Math.PI;f={x:Math.sin(v),z:-Math.cos(v)}}s.spend(h,!1),this.moods(null,"power"),this.ui.say("foe",Re(Ae.spirit[h]),2.4);let d=i.cPow;if(t==="fly"){this.scale=.55;let v=await this.counterWindow(.95);if(this.scale=1,o!==this.token)return;if(v){if(d*=.3,this.stat.counters++,this.gain(14),this.ui.call("COUNTER!",{c:"#5ff4ff",d:.9,sub:Re(Ae.hana.counter)}),ft.play("perfect"),this.moods("happy","shock"),this.ui.say("foe",Re(Ae.spirit.countered)),h==="bunker"){this.trauma=.3;return}}else this.moods("shock","smug");if(this.phase!=="fly")return}else{if(this.HS.decal(1,u.x,u.z,6,Vf[h],h==="bunker"||h==="growth"?1:0,1),await this.wait(.8),this.HS.noDecal(1),o!==this.token||this.phase!=="aim"&&(h==="bunker"||h==="growth"))return;this.moods("shock","smug")}let m=cl(e,h,{target:u,dir:f,avoid:r,power:d});m.ok&&this.castFx(h,m),this.dirty=!0,t==="aim"&&(await this.wait(1.4),o===this.token&&this.phase==="aim"&&this.moods("focus","calm"))}counterWindow(t){return new Promise(e=>{this.counterT=0,this.ui.counter(!0);let i=this.token,s=!1,r=a=>{s||(s=!0,this.counterCb=null,this.ui.counter(!1),e(a))};this.counterCb=()=>r(!0),ft.play("lock"),this.wait(t*this.scale).then(()=>i===this.token&&r(!1))})}tapCounter(){this.counterCb&&this.counterCb()}castFx(t,e){let i=Vf[t];if(this.ui.call(qe[t].name.toUpperCase()+"!",{c:"#fff",d:1.1,low:this.mode==="course"}),this.ui.kana(Wr[t],8+Math.random()*14,30+Math.random()*14,i),this.trauma=Math.min(1,this.trauma+.42),t==="gale"){ft.play("gale");let s=this.W.gust;for(let r=0;r<40;r++){let a=this.cam.position;this.P.add({x:a.x+(Math.random()-.5)*30,y:a.y+Math.random()*6-3,z:a.z+(Math.random()-.5)*30,vx:s.x*1.6,vz:s.z*1.6,vy:Math.random()*2-1,g:0,drag:.2,size:.12,life:1.6,shape:"petal",color:["#fff","#ffc4dc","#c9f29a"][r%3],spin:7})}}if(t==="bunker"&&(ft.play("bloom"),this.P.sand(e.x,this.W.T.height(e.x,e.z),e.z,2.2)),t==="growth"&&(ft.play("grow"),this.P.petals(e.x,this.W.T.height(e.x,e.z)+2,e.z,60)),t==="warp"){ft.play("warp");let s=this.W.T.pin;for(let r=0;r<3;r++)this.P.add({x:s.x,y:this.W.T.height(s.x,s.z)+.6,z:s.z,g:0,size:.5+r,grow:7,life:.8+r*.2,shape:"ring",color:"#9bffb8",fade:1})}t==="tempest"&&(ft.play("thunder"),this.bolt=1)}canCast(t){return this.castLock||!["read","ready","swing","fly"].includes(this.phase)||t==="warp"&&!this.warpOk()||t==="tempest"&&this.W.rainT>0?!1:this.sp.can(t,this.phase==="fly")}warpOk(){return zi(this.W,this.ball)<32||this.plan&&this.plan.shot.club==="putter"}playerCast(t){if(this.mode!=="course")return;let e=this.W;if(!this.canCast(t))return ft.play("deny"),this.sp.cds[t]>0?this.ui.toast(`${qe[t].name} recharging: ${Math.ceil(this.sp.cds[t])}s`):t==="warp"&&!this.warpOk()?this.ui.toast("Green Warp needs the ball near the green"):this.sp.energy<this.sp.cost(t,this.phase==="fly")?this.ui.toast("Not enough Spirit"):void 0;let i=this.ret||this.ball,s=this.flowDir||{x:1,z:0},r=cl(e,t,{target:i,dir:s,avoid:this.ball});if(!r.ok)return ft.play("deny"),this.ui.toast("Nothing can grow there");let a=this.phase==="swing",o=this.phase==="fly";this.sp.spend(t,o),this.stat.casts++,this.castFx(t,r),a&&(this.rattle+=.75,this.stat.timed++,this.ui.toast("Perfect timing! Composure damage up"),ft.play("perfect")),this.hurt(Rf[t]*(a?Cf:o?.6:1)),this.moods("shock","power"),this.ui.say("foe",Re(Ae.ren[t]),2),this.ui.say("me",Re(Ae.spirit[t]),1.8),(this.phase==="ready"||this.phase==="read")&&(this.me.react("shiver"),this.wait(.8).then(()=>{this.phase==="ready"&&(this.me.react(null),this.moods("focus","smug"))}))}hurt(t){let e=this.comp;this.comp=_t(this.comp-t,0,100);let i=this.ui.q(".foe").getBoundingClientRect();Math.abs(t)>=1&&this.ui.pts(`${t>0?"-":"+"}${Math.abs(Math.round(t))}`,i.right-62,i.top+2,t>0?"#ff6b86":"#5ff0b0"),e>=35&&this.comp<35&&this.comp>0&&this.ui.say("foe",Re(Ae.ren.low),2.4)}async renTurn(){let t=this.W,e=os[this.diff],i=this.ball,s=t.hole,r=this.token;if(i.mode="rest",this.strokes>=s.par){this.over=1,this.ui.call("OVER PAR!",{c:"#ffd83d",d:1.7,sub:"The hole is yours"}),ft.play("win"),ft.play("cheer",.6),this.moods("sad","happy"),this.me.react("sad"),await this.wait(1.8);return}this.phase="read",this.rattle=0,this.flowSet=!1,this.retSet=!1,this.plan=null,this.path=null,this.view=0,this.me.pose.swing=0,this.me.react("think"),this.trail.set([]),this.placeGolfer(this.me,Math.atan2(t.T.pin.x-i.x,-(t.T.pin.z-i.z))),this.moods("calm","smug"),this.rig=this.rigRen(!0),this.phT="Ren reads the shot",this.phV=1,this.ui.say("foe",Re(Ae.ren.think),1.8);let a=this.t;this.ret={x:t.T.pin.x,z:t.T.pin.z};let o=await this.think();if(r!==this.token)return;await this.until(()=>this.t-a>1.3);let l=(y,E)=>{this.plan=o=y,this.club=y.shot.club,this.aim=y.shot.aim,this.path=y.path,this.landP=y.shot.club==="putter"?y.end:y.land,this.setArc(y.path),this.retSet||(this.ret=y.shot.club==="putter"?{x:y.end.x,z:y.end.z}:{x:(y.land.x+y.end.x)/2,z:(y.land.z+y.end.z)/2}),this.me.setClub(y.shot.club),this.placeGolfer(this.me,y.shot.aim),this.ui.who("foe",null,hi[y.shot.club].name),E&&this.me.react("point")};l(o,!0),this.phase="ready",this.view=o.shot.club==="putter"?0:1,this.moods("focus"),this.ui.say("foe",Re(Ae.ren[o.shot.club]),1.8),ft.play("tap");let c=e.ready*(o.shot.club==="putter"?.75:1),h=c,u=t.version,f=0,d=-1,m=this.t;for(;h>0;){await this.frame();let y=this.t-m;if(m=this.t,h-=y,this.phV=h/c,this.phT=`Ren takes aim: ${hi[o.shot.club].name}`,c-h>.7&&this.me.pose.react==="point"&&this.me.react(null),this.comp<=0)break;if(t.version!==u&&(u=t.version,f<(this.diff>1?2:1)&&h>.5&&Math.random()<e.replan*(.4+this.comp/100*.6)&&(d=1.15)),d>0&&(d-=y)<=0){d=-1,f++;let E=await this.think();if(r!==this.token)return;l(E),u=t.version,h=Math.max(h,2.1),m=this.t,this.ui.say("foe",Re(Ae.ren.replan),2)}}if(this.comp<=0)return this.breakdown();this.me.react(null),this.phase="swing",this.view=0,this.phT="STRIKE NOW!",this.arc.mat.uniforms.uA.value=.55;let v=o.shot.club==="putter",p=v?1.25:1.45,g=this.t;for(this.rig=this.rigSwing(),this.lineGoal=.35,ft.play("whoosh");this.t-g<p;){await this.frame();let y=(this.t-g)/p;this.phV=1-y,this.me.pose.swing=-jc(_t(y*1.25))*(v?_t(o.shot.power+.25,.3,1):_t(o.shot.power+.15))}if(this.lineGoal=0,this.arc.mat.uniforms.uA.value=.95,this.comp<=0)return this.breakdown();let _=ih(t,i,o,this.comp,this.rattle,e.skill),T=this.comp>88&&o.shot.club==="driver"&&this.rattle===0&&_.quality>.8;T&&(this.ui.cut({who:"ren",mood:"power",text:"AZURE DRIVE!",sub:"Unrattled and dangerous",bg:"#1794d8",right:!0,d:1.3}),ft.play("spirit"),await this.wait(1.1)),await this.strike(_,{perfect:_.quality>.85,good:_.quality>.5,spirit:T,err:0,ai:!0}),r===this.token&&(this.phT="Ball in play: last chance",await this.fly(),r===this.token&&await this.after(o))}async breakdown(){this.phase="over",this.stat.broke=1,this.moods("broken","happy"),this.me.pose.swing=0,this.me.react("sad"),this.rig=this.rigFace(),this.arc.set([]),this.ui.crack(),ft.play("break"),this.trauma=.9,await this.wait(.35),this.ui.cut({who:"ren",mood:"broken",text:"COMPOSURE BREAK!",sub:Re(Ae.ren.broke),bg:"#7a4dff",d:2}),ft.play("win"),await this.wait(2.3),this.over=2}async strike(t,e){let i=this.me,s=t.club==="putter",r=i.pose.swing,a=this.ball;this.shotFrom={x:a.x,y:a.y,z:a.z},s||ft.play("whoosh");let o=0,l=s?.3:.15,c=this.t;for(;o<l;){await this.frame(),o+=this.t-c,c=this.t;let u=_t(o/l);i.pose.swing=r*(1-u*u)}i.pose.swing=0,i.update(0),ol(a,this.W,t),this.strokes++,this.arc.set([]),this.HS.noDecal(0),this.HS.noDecal(1),this.tr=[],this.phase="fly",this.acc=0,this.shot=t,this.fin=s?_t(t.power+.25,.3,1):_t(t.power+.12,.35,1),this.finT=0,this.trail.mat.uniforms.uCol2.value.set(e.spirit?"#ff4f8b":e.perfect?"#ffd83d":"#5ff4ff"),this.trail.mat.uniforms.uW.value=e.spirit?13:7;let h=a.y+.05;if(s)ft.play("putt"),this.P.dust(a.x,h,a.z,.4);else{let u=t.power*(e.spirit?1.4:1);ft.play("hit",.6+.4*u),e.spirit&&ft.play("spirit"),this.P.impact(a.x,h,a.z,e.spirit?"#ff4f8b":"#ffd83d",.6+u*.6),this.P.dust(a.x,h,a.z,1.2),this.hitStop(e.spirit?.16:e.perfect?.11:.06),this.trauma=Math.min(1,.25+u*.4),this.ui.flash(),this.ui.kana(Wr.hit,60+Math.random()*14,26,"#ffd83d"),this.lineK=1,this.lineGoal=t.power>.8?.5:.15}e.ai?e.spirit||e.good&&!s?this.ui.call(e.perfect?"CLEAN HIT!":"SOLID!",{c:"#9fe8ff",d:.95}):s||this.ui.call("SHAKY!",{c:"#ff8fb0",d:.95}):e.perfect?(this.ui.call(s?"PURE!":e.spirit?"SPIRIT DRIVE!":"PERFECT!",{c:"#ffd83d",d:1.05}),ft.play("perfect")):e.good?this.ui.call(s?"GOOD ROLL":"NICE SHOT!",{d:1}):this.ui.call(e.err>0?"HOOK!":"SLICE!",{c:"#ff8fb0",d:1}),this.rig=s?this.rigPutt():this.rigFlight()}hitStop(t){this.stop=Math.max(this.stop,t)}async fly(){await this.until(()=>this.ball.mode==="done"),this.lineGoal=0,this.scale=1}ballEvent(t,e){let i=this.ball,s=i.y;if(t==="bounce")e.surf==="sand"?(ft.play("sand"),this.P.sand(i.x,s,i.z,1.2),this.ui.kana(Wr.sand,58,36,"#ffd978"),this.trauma=Math.min(1,this.trauma+.35)):e.imp>1.2&&(ft.play("bounce",_t(e.imp/14,.2,1)),this.P.dust(i.x,s,i.z,_t(e.imp/14,.3,1.4))),e.first&&(this.lineGoal=0);else if(t==="splash")ft.play("splash"),ft.play("gasp"),this.P.splash(i.x,this.W.T.level,i.z),this.HS.ripple(i.x,i.z),this.ui.kana(Wr.splash,58,34,"#8fe3ff"),this.trauma=.5;else if(t==="tree"){ft.play("tree");let r=this.form==="neon";this.P.petals(i.x,s,i.z,30,this.form==="storm"?["#5fae72","#8fd08f"]:r?["#ff8bea","#5ff4ff"]:void 0),this.ui.kana(Wr.tree,60,34,"#ff9cc6"),this.trauma=Math.min(1,this.trauma+.3)}else t==="pin"?(ft.play("pin"),this.P.impact(i.x,s,i.z,"#ffd83d",.7),this.ui.call("PIN SEEKER!",{c:"#ffd83d",d:1}),this.hitStop(.08)):t==="lip"?(ft.play("lip"),ft.play("gasp"),this.ui.call("LIP OUT!",{c:"#ff8fb0",d:1})):t==="cup"&&(ft.play("cup"),this.P.confetti(i.x,s+.3,i.z),this.trauma=.45)}async after(t){let e=this.W,i=this.ball,s=e.hole,r=this.mode==="course",a=this.shotFrom,o=this.shot.club,l=Pf(e,a,i,o,t);this.phase="after";let c=It(i.x-a.x,i.z-a.z),h=zi(e,i);if(o==="driver"&&(this.stat.best=Math.max(this.stat.best,c)),r&&(this.hurt(-l.d),this.phT=""),l.tag==="cup"){let m=this.strokes,v=_l(m,s.par),p=m-s.par;this.rig=this.rigCup(),await this.wait(.55),this.over=r?p>0?1:p<0?-1:0:3;let g=p<=0;this.me.react(g?"cheer":"sad"),this.moods(g?"happy":"sad",r?p<0?"angry":p>0?"happy":"calm":p<0?"shock":"smug"),p<0?(this.ui.cut({who:r?"ren":"hana",mood:"happy",text:v+"!",sub:r?Re(Ae.ren.cup):Re(Ae.hana.cup),bg:p<-1?"#ffb020":"#19b573",right:r,d:2}),ft.play("win"),ft.play("cheer"),this.lineGoal=.6):(this.ui.call(v+(p===0?"!":""),{c:p===0?"#9bffb8":"#ff8fb0",d:1.7,sub:p===0&&r?"Hole halved":""}),ft.play(p===0?"cheer":"lose",.8)),await this.wait(2.1),this.lineGoal=0;return}let u=l.tag==="water"||l.tag==="ob",f=l.d>0,d={water:["SPLASH!","#8fe3ff","+1 penalty"],ob:["OUT OF BOUNDS","#ff8fb0","+1 penalty"],sand:["BUNKERED!","#ffd978"],jungle:["SWALLOWED!","#ff9cc6"],tree:["TIMBER!","#ff9cc6"],pin:["PINPOINT!","#ffd83d",h.toFixed(1)+" m to the pin"],green:["ON THE GREEN!","#9bffb8"],fairway:[`${Fn(c)} YARDS!`,"#fff","Fairway"],rough:["IN THE ROUGH","#c9f29a"],short:["SHORT...","#fff"],missputt:["MISSED!","#ff8fb0",h.toFixed(1)+" m left"],lipout:["SO CLOSE!","#ff8fb0"]}[l.tag];if(this.ui.call(d[0],{c:d[1],sub:d[2],d:1.5}),this.moods(f?"happy":u?"shock":"sad",f?r?"angry":"calm":"happy"),this.me.react(f?"cheer":"sad"),f?ft.play("cheer",.55):u||ft.play("gasp"),r?f?this.ui.say("foe",Re(Ae.ren.good)):(this.ui.say("foe",Re(Ae.ren.bad)),this.ui.say("me",Re(Ae.spirit.bad))):(this.ui.say("foe",Re(f?Ae.spirit.good:Ae.spirit.bad)),this.gain({pin:22,green:14,fairway:10}[l.tag]||4)),await this.wait(1.7),u?(this.strokes++,this.stat.penal++,this.ball=kn(a.x,e.T.height(a.x,a.z),a.z)):this.ball=kn(i.x,e.T.height(i.x,i.z),i.z),r&&this.comp<=0)return this.breakdown();!r&&this.strokes>=s.par+4&&(this.over=4,this.ui.call("PICK UP",{c:"#ff8fb0",d:1.5,sub:"The Course keeps this one"}),ft.play("lose"),await this.wait(1.6))}async holeResult(t){let e=xn[t],i=this.mode==="course",s=this.strokes+(this.over===1&&this.ball.result!=="cup"?1:0),r=s-e.par,a=this.over===2,o=this.rec[t]={strokes:s,broke:a,over:this.over===1&&this.ball.result!=="cup",win:i?a||this.over===1?1:r<0?-1:0:0},l,c,h,u;i?(l=o.win>0?"Course wins!":o.win<0?"Ren wins":"Halved",c=o.win<0?"ren":"spirit",h=o.win<0?"happy":o.win>0?"power":"calm",u=o.win>0?a?"Ren sat down in the grass and refused to get up.":`"${Re(Ae.spirit.win)}"`:o.win<0?'Ren tips the visor. "Nice try, grass."':"Par. Nobody bends today."):(l=_l(s,e.par).replace(/^DOUBLE$/,"DOUBLE BOGEY"),c="hana",h=r<0?"happy":r===0?"calm":"sad",u=r<0?`"${Re(Ae.spirit.lose)}" Shibahime is sulking.`:r===0?"An honest fight with the ground.":`Shibahime: "${Re(Ae.spirit.win)}"`,this.over===4&&(o.strokes=e.par+4)),this.paused=!0,this.canResume=!1;let f=t===xn.length-1;return new Promise(d=>{let m=v=>{this.paused=!1,this.ui.closeScreen(),ft.play("tap"),d(v)};this.ui.result({who:c,mood:h,form:this.form,head:l,quote:u,card:this.ui.card(xn,this.rec,this.mode,t),btns:[["again","Replay hole"],["next",f?"Final results":"Next hole",1]]}),this.ui.bind({next:()=>m("next"),again:()=>{this.rec.length=t,m("again")}})})}finalResult(){let t=this.mode==="course",e=this.rec,i=this.stat;this.playing=!1,this.state="final";let s,r,a,o,l,c=[];if(t){let h=e.filter(f=>f.win>0).length,u=e.filter(f=>f.win<0).length;l=h===3?"S":h===2?"A":h>u?"B":h===u?"C":"D",s=h>u?"The Course prevails!":h===u?"All square":"Ren conquers you",r=h>=u?"spirit":"ren",a=h>u?"power":h===u?"calm":"happy",o=h>u?"Every blade of grass is laughing.":h===u?"The turf nods. Ren nods back.":"A pin flag, a grin, and a long walk home for the grass.",(this.best.course==null||h>this.best.course)&&(this.best.course=h,c.push("New best!")),c.push(`Powers cast: ${i.casts}`,`Perfect timings: ${i.timed}`,`Breakdowns: ${e.filter(f=>f.broke).length}`)}else{let h=e.reduce((u,f,d)=>u+f.strokes-xn[d].par,0);l=h<=-3?"S":h<=-1?"A":h<=1?"B":h<=4?"C":"D",s=`Round: ${vl(h)}`,r="hana",a=h<0?"happy":h<=1?"calm":"sad",o=h<0?"You played against the golf course, and the golf course blinked.":h<=1?"The Course respects you. Slightly.":"The Course would love a rematch.",(this.best.golfer==null||h<this.best.golfer)&&(this.best.golfer=h,c.push("New best!")),c.push(`Longest drive: ${Fn(i.best)}y`,`Perfect strikes: ${i.perfect}`,`Counters: ${i.counters}`,`Penalties: ${i.penal}`)}Xs.set("fs-best",this.best),ft.play(l<"C"||l==="S"?"win":"lose"),(l<"C"||l==="S")&&ft.play("cheer"),this.me.react(r==="spirit"?"sad":"cheer"),this.rig=this.rigFace(),this.ui.result({who:r,mood:a,form:this.form,head:s,quote:o,stats:[`Rank ${l}`,`${os[this.diff].name}`,...c],card:this.ui.card(xn,e,this.mode,-1),btns:[["title","Title"],["swap",t?"Play as Golfer":"Play as Course"],["again","Play again",1]]}),this.ui.bind({title:()=>this.toTitle(),again:()=>this.begin(this.mode),swap:()=>this.begin(t?"golfer":"course")})}get tall(){return this.W2<this.H2*.8}safe(t,e=.9){let i=this.W.T;return t.y=Math.max(t.y,Math.max(i.height(t.x,t.z),i.level)+e),t}clearOf(t,e,i,s){for(let r=i;r>2.4;r-=.7){let a=t.x-e.x*r,o=t.z-e.z*r,l=this.W.treesNear(a,o),c=!0;if(l)for(let h of l)It(a-h.x,o-h.z)<h.R*.95&&t.y+s>h.y+h.cy-h.ch-.6&&(c=!1);if(c)return r}return 2.4}scout(t,e,i){let s=It(i.x-t.x,i.z-t.z),r=_t(s*.42,9,this.tall?62:50),a=_t(s*.24,5,36),o=Math.max(this.W.T.height(i.x,i.z),this.W.T.level);return{p:this.safe(ce(i.x-e.x*r,o+a,i.z-e.z*r),4),l:ce(i.x+e.x*6,o-(this.tall?4:1),i.z+e.z*6),f:this.tall?62:50,k:3.6}}rigAddress(t){return()=>{let e=this.ball,i={x:Math.sin(this.aim),z:-Math.cos(this.aim)},s=this.club==="putter",r=t?99:9;if(t=!1,this.view&&this.landP&&!s)return{...this.scout(e,i,this.landP),k:r===99?99:3.6};let a=this.tall,o=s?a?4.6:3.5:a?6.4:5.2,l=s?a?2.3:1.75:a?2.7:2.15,c=this.clearOf(e,i,o,l),h=-i.z,u=i.x,f=s?.35:a?.1:.75,d=zi(this.W,e),m=s?Math.min(d*.55,6):22;return{p:this.safe(ce(e.x-i.x*c+h*f,e.y+l,e.z-i.z*c+u*f)),l:ce(e.x+i.x*m+h*f*.3,s?e.y+(a?-.3:.05):Math.max(e.y-.9,Ht(e.y,this.W.T.height(e.x+i.x*m,e.z+i.z*m),.35))+(a?.1:.9),e.z+i.z*m+u*f*.3),f:a?62:50,k:r}}}rigRen(t){let e=0;return i=>{e+=i;let s=t?99:4;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=this.club==="putter"&&this.phase!=="read";if(this.view&&this.plan)return this.scout(r,a,this.landP);if(this.phase==="read"){let d=Math.atan2(this.W.T.pin.x-r.x,-(this.W.T.pin.z-r.z));a.x=Math.sin(d),a.z=-Math.cos(d)}let l=-a.z,c=a.x,h=this.tall,u=this.clearOf(r,a,o?h?5.2:4.4:h?7:6,2.5),f=1.1+Math.sin(e*.3)*.4;return{p:this.safe(ce(r.x-a.x*u+l*f,r.y+(o?2.7:2.6),r.z-a.z*u+c*f)),l:ce(r.x+a.x*(o?3.4:12),r.y+(o?.1:.8),r.z+a.z*(o?3.4:12)),f:h?62:50,k:s}}}rigSwing(){let t=!0,e=0;return i=>{e+=i;let s=t?99:5;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=-a.z,l=a.x,c=3.3-e*.45,h=this.tall;return this.view?this.scout(r,a,this.landP):{p:this.safe(ce(r.x+o*c*.72+a.x*c*.8,r.y+.75,r.z+l*c*.72+a.z*c*.8),.4),l:ce(r.x-o*.55,r.y+(h?1.75:1.3),r.z-l*.55),f:h?60:46,k:s}}}rigFlight(){let t={...this.shotFrom},e={x:Math.sin(this.shot.aim),z:-Math.cos(this.shot.aim)},i=0,s=this.mode==="course";return r=>{i+=r;let a=this.ball,o=It(a.vx,a.vz);if(o>4&&(e.x=zs(e.x,a.vx/o,1.6,r),e.z=zs(e.z,a.vz/o,1.6,r)),i<.42&&!s)return{p:this.safe(ce(t.x-e.x*5.4-e.z*.7,t.y+1.7,t.z-e.z*5.4+e.x*.7)),l:ce(a.x,a.y,a.z),f:58,k:12};let l=a.mode!=="air",c=l?6:11,h=l?2.8:_t(4-a.vy*.12,1.5,7),u={p:this.safe(ce(a.x-e.x*c,a.y+h,a.z-e.z*c),1.4),l:ce(a.x+e.x*(l?1:7),a.y-(l?0:.8),a.z+e.z*(l?1:7)),f:this.tall?64:56,k:s?99:5.5};return s=!1,u}}rigPutt(){let t={x:Math.sin(this.aim),z:-Math.cos(this.aim)},e=this.mode==="course";return()=>{let i=this.ball,s=this.W.T.pin,r=zi(this.W,i),a=de(3.5,.6,r),o=e?99:3.2;e=!1;let l={p:this.safe(ce(i.x-t.x*Ht(3.4,2.1,a)-t.z*1.25,i.y+Ht(1.9,1.15,a),i.z-t.z*Ht(3.4,2.1,a)+t.x*1.25),.6),l:ce(Ht(i.x,s.x,.45),i.y,Ht(i.z,s.z,.45)),f:this.tall?60:50,k:o};return r<1&&It(i.vx,i.vz)<2.2&&this.phase==="fly"?this.scale=.5:this.counterCb||(this.scale=1),l}}rigCup(){let t=0;return e=>{t+=e;let i=this.W.T.pin,s=this.W.T.height(i.x,i.z),r=.6+t*.35,a=3.4+t*.8;return{p:this.safe(ce(i.x+Math.sin(r)*a,s+1.4+t*.3,i.z+Math.cos(r)*a),.7),l:ce(i.x,s+.7,i.z),f:54,k:3}}}rigFace(){let t=0,e=!0;return i=>{t+=i;let s=this.me.root.position,r=Math.PI-(this.aim||0)-1.9+t*.12,a=this.tall?3.6:2.9,o=e?99:3;return e=!1,{p:this.safe(ce(s.x+Math.sin(r)*a,s.y+1.3,s.z+Math.cos(r)*a),.5),l:ce(s.x,s.y+1.05,s.z),f:48,k:o}}}update(t){if(ft.tick(),this.paused||!this.W){this.idleDt=t;return}let e=t;this.stop>0?(this.stop-=t,e=t*.04):e=t*this.scale,this.t+=e;let i=this.W,s=this.ball;if(this.phase==="aim"){let r=(this.nud||0)+(this.keys.arrowright?1:0)-(this.keys.arrowleft?1:0);r&&!this.g.phase&&this.mode==="golfer"&&(this.aim+=r*e*(this.club==="putter"?.1:.24)*(this.keys.shift?.3:1),this.dirty=!0)}if(this.mode==="course"&&this.playing){let r=(this.keys.d||this.keys.arrowright?1:0)-(this.keys.a||this.keys.arrowleft?1:0);if(r&&this.flowDir){let a=Math.atan2(this.flowDir.x,-this.flowDir.z)+r*e*2.6;this.flowDir={x:Math.sin(a),z:-Math.cos(a)},this.flowSet=!0}}if(this.gaugeTick(e),this.tickWaits(e),this.phase==="fly"&&s.mode!=="done"){this.acc+=e;let r=0;for(;this.acc>=He&&s.mode!=="done"&&r++<24;)this.acc-=He,Or(s,i,(a,o)=>this.ballEvent(a,o)),(r%2===0||s.mode==="done")&&this.tr.push(s.x,s.y+.05,s.z);this.tr.length>270&&this.tr.splice(0,this.tr.length-270),this.trail.set(this.tr),this.finT+=e}if(this.phase==="fly"){let r=_t(this.finT/(this.shot.club==="putter"?.5:.42));this.me.pose.swing=this.fin*jc(r),this.finT>1.7&&this.me.pose.react==null&&this.shot.club!=="putter"&&(this.me.pose.swing=this.fin)}if(this.playing&&this.phase&&this.phase!=="intro"){let r=i.wind.x;i.update(e),(this.mode==="golfer"?this.phase==="aim"||this.phase==="fly":["read","ready","swing","fly","after"].includes(this.phase))&&this.sp.update(this.mode==="golfer"&&this.phase==="aim"&&this.g.phase?0:e),this.mode==="course"&&i.rainT>0&&this.phase!=="over"&&(this.comp=_t(this.comp-.35*e,0,100)),s.mode!=="roll"&&s.mode!=="air"&&s.result!=="water"&&(s.y=s.result==="cup"?i.T.height(s.x,s.z)-.12:i.T.height(s.x,s.z))}else i.update(e*1e-4);if(this.mode==="golfer"&&this.phase==="aim"){i.version!==this.wv&&(this.wv=i.version,(this.diff===0||i.bunkers.length+i.patches.length)&&(this.dirty=!0));let r=i.bunkers.some(a=>a.grow<1)||i.tilt.x!==this._tx;this._tx=i.tilt.x,(this.dirty||r)&&!this.g.phase&&(this.dirty=!1,this.preview(),this.placeGolfer(this.me,this.aim))}if(this.mode==="course"&&this.playing)if(["ready","swing"].includes(this.phase)&&this.landP?this.HS.decal(0,this.landP.x,this.landP.z,this.club==="putter"?.55:4,"#ffffff",.95,0):this.HS.noDecal(0),this.ret&&["read","ready","swing","fly"].includes(this.phase)){let o=this.club==="putter"?1.3:6;if(this.HS.decal(1,this.ret.x,this.ret.z,o,"#ff4fd8",1,1),this.flowDir){let l=[],c=o*2.2;for(let h=0;h<=14;h++){let u=h/14,f=this.ret.x+this.flowDir.x*c*(.35+u),d=this.ret.z+this.flowDir.z*c*(.35+u);l.push(f,i.T.height(f,d)+.25+Math.sin(u*3.14)*c*.08,d)}this.flow.set(l)}}else this.HS.noDecal(1),this.flow.set([]);this.HS.tu.uGrid.value=zs(this.HS.tu.uGrid.value,this.playing&&(this.club==="putter"&&this.phase!=="after"||this.mode==="course"&&this.warpOk())?1:0,5,e);for(let r in this.golfers)(this.golfers[r].root.visible||this.golfers[r]===this.me)&&this.golfers[r].update(e);this.bolt>0?(this.bolt-=e*1.6,ie.uFlash.value=this.bolt>.75||this.bolt>.35&&this.bolt<.5?.8*this.bolt:0):(ie.uFlash.value=0,i.rainT>0&&Math.random()<e*.16&&(this.bolt=.8,ft.play("thunder"))),ft.weather(It(i.wind.x,i.wind.z),i.rain),this.P.update(e,this.cam,i.wind),this.phase==="fly"&&s.mode==="air"&&Math.random()<e*40&&this.P.add({x:s.x,y:s.y,z:s.z,g:-1,size:.06,grow:.1,life:.5,shape:"star",color:this.trail.mat.uniforms.uCol2.value.getHex(),spin:5}),this.camera(t),this.playing&&this.phase&&this.refreshHud()}camera(t){if(!this.rig)return;let e=this.rig(t),i=1-Math.exp(-e.k*t);e.k>=99?(this.cp.copy(e.p),this.cl.copy(e.l),this.fov=e.f):(this.cp.lerp(e.p,i),this.cl.lerp(e.l,Math.min(1,i*1.25)),this.fov=Ht(this.fov,e.f,i)),this.playing&&this.safe(this.cp,.35),this.trauma=Math.max(0,this.trauma-t*1.5),this.shT+=t*30;let s=this.trauma**2,r=this.cam;r.position.copy(this.cp),r.fov=this.fov,r.up.set(0,1,0),r.lookAt(this.cl),this._look=(this._look||ce()).copy(this.cl).sub(this.cp).normalize(),r.rotateZ(.05*s*Math.sin(this.shT*1.1)),r.rotateX(.018*s*Math.sin(this.shT*2.3)),r.rotateY(.018*s*Math.sin(this.shT*1.7));let a=this.playing?(this.tall?.105:this.H2<540?.05:.045)*this.H2:0;a?r.setViewOffset(this.W2,this.H2,0,a,this.W2,this.H2):r.clearViewOffset(),r.updateProjectionMatrix(),r.updateMatrixWorld()}render(){if(!this.HS)return;let t=this.ball,e=this.cam;ie.uPx.value=2*Math.tan(e.fov*Math.PI/360)/this.H2;let i=It(e.position.x-t.x,e.position.y-t.y,e.position.z-t.z),s=Math.max(.055,i*ie.uPx.value*(this.phase==="fly"?5.2:3.6));this.ballMesh.scale.setScalar(s),this.ballMesh.position.set(t.x,t.y+s*.95,t.z),this.ballMesh.visible=!(t.mode==="done"&&(t.result==="cup"||t.result==="water"));let r=this.W.T.height(t.x,t.z),a=t.y-r;this.ballSh.visible=this.ballMesh.visible&&r>this.W.T.level-.1,this.ballSh.position.set(t.x,r+.03,t.z),this.ballSh.scale.setScalar(s*(1.15+Math.min(a,30)*.03));let o=It(e.position.x-this.W.T.pin.x,e.position.z-this.W.T.pin.z);this.HS.beacon.material.uniforms.uA.value=this.playing?de(10,40,o):0;let l=_t(o*.02,.66,3.2);if(this.me&&this.playing){let c=this.me.root.position;this.me.root.visible=It(c.x-e.position.x,c.z-e.position.z)>1.75}this.HS.pole.scale.set(l,l,l),this.HS.pole.visible=!(this.ball.result==="cup"&&this.phase==="after"),this.HS.update(this.paused?this.pt=(this.pt||this.t)+.016:this.pt=this.t,e),this.r.render(this.scene,e),this.speedLines()}speedLines(){let t=this.lctx,e=this.lines.width,i=this.lines.height;if(this.lineK=Ht(this.lineK,this.paused?0:this.lineGoal,.12),this.lineK<.02){this._ld&&t.clearRect(0,0,e,i),this._ld=0;return}this._ld=1,t.clearRect(0,0,e,i);let s=e/2,r=i*.45,a=It(e,i)*.6,o=Math.round(54*Math.min(1,this.lineK*1.3));t.fillStyle="#fff",t.globalAlpha=Math.min(.85,this.lineK*1.1),t.beginPath();for(let l=0;l<o;l++){let c=Math.random()*6.283,h=a*(.62+Math.random()*.3),u=.004+Math.random()*.012;t.moveTo(s+Math.cos(c)*h,r+Math.sin(c)*h),t.lineTo(s+Math.cos(c-u)*a*1.4,r+Math.sin(c-u)*a*1.4),t.lineTo(s+Math.cos(c+u)*a*1.4,r+Math.sin(c+u)*a*1.4)}t.fill(),t.globalAlpha=1}},hv=n=>{let t=new Array(n.length);for(let e=0;e<n.length;e+=3)t[e]=n[e],t[e+1]=n[e+1]+.12,t[e+2]=n[e+2];return t};var Wf=document.getElementById("ui"),ls=document.createElement("div");ls.id="load";ls.className="scr";ls.textContent="Waking the course...";Wf.append(ls);var uv=()=>{try{let n=new yl(document.getElementById("gl"),document.getElementById("lines"),Wf);window.__game=n,window.__audio=ft,n.ui.sound(ft.muted),n.start(),ls.classList.add("off"),setTimeout(()=>ls.remove(),500)}catch(n){ls.textContent="This game needs WebGL 2. Try a current browser.",console.error(n)}};requestAnimationFrame(()=>setTimeout(uv,30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
