(()=>{var Iu=0,Sc=1,Lu=2;var Hr=1,Du=2,Ys=3,hn=0,Ye=1,ge=2,ps=0,qn=1,Xn=2,wc=3,Tc=4,Nu=5;var ms=100,Uu=101,Fu=102,ku=103,Ou=104,zu=200,Bu=201,Hu=202,Gu=203,Ec=204,Ac=205,Vu=206,Wu=207,qu=208,Xu=209,$u=210,Yu=211,Zu=212,Ku=213,Ju=214,Wa=0,qa=1,Xa=2,Hs=3,$a=4,Ya=5,Za=6,Ka=7,Rc=0,Qu=1,ju=2,un=0,Cc=1,Pc=2,Ic=3,Lc=4,Dc=5,Nc=6,Uc=7;var Fc=300,Rn=301,$n=302,Gr=303,Vr=304,Gs=1e3,nn=1001,Ja=1002,Ue=1003,Co=1004;var kc=1005;var Xe=1006,tf=1007;var gs=1008;var Ri=1009,Oc=1010,zc=1011,Zs=1012,Po=1013,Ki=1014,Ci=1015,Pi=1016,Io=1017,Lo=1018,xs=1020,Bc=35902,Hc=35899,Gc=1021,Vc=1022,Ii=1023,rn=1026,fn=1027,Do=1028,No=1029,Yn=1030,Uo=1031;var Fo=1033,Wr=33776,qr=33777,Xr=33778,$r=33779,ko=35840,Oo=35841,zo=35842,Bo=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,qo=37489,Yr=37490,Xo=37491,$o=37808,Yo=37809,Zo=37810,Ko=37811,Jo=37812,Qo=37813,jo=37814,tl=37815,el=37816,il=37817,nl=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Zr=36285,fl=36286;var vr=2300,Qa=2301,Ga=2302,xc=2303,vc=2400,yc=2401,_c=2402;var ef=3200;var Wc=0,nf=1,Cn="",wi="srgb",ls="srgb-linear",yr="linear",me="srgb";var Va=7680,qc=7681;var Xc=517;var sf=519,rf=512,af=513,of=514,$c=515,lf=516,cf=517,Yc=518,Zc=519,hf=35044,Kc=35048;var Jc="300 es",ki=2e3,_r=2001;function np(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sp.Float16Array=Float16Array);function rp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function uf(){let n=br("canvas");return n.style.display="block",n}var iu={},Vs=null;function Qc(...n){let t="THREE."+n.shift();Vs?Vs("log",t,...n):console.log(t,...n)}function ff(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=ff(n);let t="THREE."+n.shift();if(Vs)Vs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ot(...n){n=ff(n);let t="THREE."+n.shift();if(Vs)Vs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function sn(...n){let t=n.join(" ");t in iu||(iu[t]=!0,Ut(...n))}function df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pf={[Wa]:Wa,[Xa]:Za,[$a]:$a,[Hs]:Ya,[qa]:qa,[Za]:Xa,[Ka]:Ka,[Ya]:Hs},an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,ja=180/Math.PI;function Kr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function ap(n,t){return(n%t+t)%t}function Xl(n,t,e){return(1-e)*n+e*t}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function lp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var rh=class rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var pt=rh,ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var D=ah,$l=new D,nu=new ii,oh=class oh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],b=s[4],_=s[7],T=s[2],M=s[5],v=s[8];return r[0]=a*x+o*y+l*T,r[3]=a*m+o*b+l*M,r[6]=a*g+o*_+l*v,r[1]=c*x+h*y+u*T,r[4]=c*m+h*b+u*M,r[7]=c*g+h*_+u*v,r[2]=f*x+d*y+p*T,r[5]=f*m+d*b+p*M,r[8]=f*g+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;var Vt=oh,Yl=new Vt,su=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:t,whitePoint:i,transfer:me,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var ie=cp();function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,to=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Es===void 0&&(Es=br("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Es}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=br("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Tn(e[i]/255)*255):e[i]=Tn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?to.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var up=0,Kl=new D,mi=class n extends an{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=nn,s=nn,r=Xe,a=gs,o=Ii,l=Ri,c=n.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Kr(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case nn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case nn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Fc;mi.DEFAULT_ANISOTROPY=1;var lh=class lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(d+1)/2,T=(g+1)/2,M=(h+f)/4,v=(u+x)/4,w=(p+m)/4;return b>_&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=M/i,r=v/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=w/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;var ue=lh,eo=class extends an{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends eo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Mr=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),a=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,i){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Un.crossVectors(i,Mi),Un.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Un.crossVectors(i,Mi)),Un.normalize(),ga.crossVectors(Mi,Un),s[0]=Un.x,s[4]=ga.x,s[8]=Mi.x,s[1]=Un.y,s[5]=ga.y,s[9]=Mi.y,s[2]=Un.z,s[6]=ga.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],b=i[7],_=i[11],T=i[15],M=s[0],v=s[4],w=s[8],R=s[12],A=s[1],P=s[5],N=s[9],L=s[13],F=s[2],B=s[6],X=s[10],G=s[14],J=s[3],W=s[7],Q=s[11],ft=s[15];return r[0]=a*M+o*A+l*F+c*J,r[4]=a*v+o*P+l*B+c*W,r[8]=a*w+o*N+l*X+c*Q,r[12]=a*R+o*L+l*G+c*ft,r[1]=h*M+u*A+f*F+d*J,r[5]=h*v+u*P+f*B+d*W,r[9]=h*w+u*N+f*X+d*Q,r[13]=h*R+u*L+f*G+d*ft,r[2]=p*M+x*A+m*F+g*J,r[6]=p*v+x*P+m*B+g*W,r[10]=p*w+x*N+m*X+g*Q,r[14]=p*R+x*L+m*G+g*ft,r[3]=y*M+b*A+_*F+T*J,r[7]=y*v+b*P+_*B+T*W,r[11]=y*w+b*N+_*X+T*Q,r[15]=y*R+b*L+_*G+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-c*f,b=o*d-c*u,_=o*f-l*u,T=a*d-c*h,M=a*f-l*h,v=a*u-o*h;return e*(x*y-m*b+g*_)-i*(p*y-m*T+g*M)+s*(p*b-x*T+g*v)-r*(p*_-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,b=e*l-s*a,_=e*c-r*a,T=i*l-s*o,M=i*c-r*o,v=s*c-r*l,w=h*x-u*p,R=h*m-f*p,A=h*g-d*p,P=u*m-f*x,N=u*g-d*x,L=f*g-d*m,F=y*L-b*N+_*P+T*A-M*R+v*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*L-l*N+c*P)*B,t[1]=(s*N-i*L-r*P)*B,t[2]=(x*v-m*M+g*T)*B,t[3]=(f*M-u*v-d*T)*B,t[4]=(l*A-a*L-c*R)*B,t[5]=(e*L-s*A+r*R)*B,t[6]=(m*_-p*v-g*b)*B,t[7]=(h*v-f*_+d*b)*B,t[8]=(a*N-o*A+c*w)*B,t[9]=(i*A-e*N-r*w)*B,t[10]=(p*M-x*_+g*y)*B,t[11]=(u*_-h*M-d*y)*B,t[12]=(o*R-a*P-l*w)*B,t[13]=(e*P-i*R+s*w)*B,t[14]=(x*b-p*T-m*y)*B,t[15]=(h*T-u*b+f*y)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=l*c,b=l*h,_=l*u,T=i.x,M=i.y,v=i.z;return s[0]=(1-(x+g))*T,s[1]=(d+_)*T,s[2]=(p-b)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+b)*v,s[9]=(m-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,u=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ki)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===_r)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ki)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===_r)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ro.prototype.isMatrix4=!0;var re=Ro,As=new D,qi=new re,fp=new D(0,0,0),dp=new D(1,1,1),Un=new D,ga=new D,Mi=new D,au=new re,ou=new ii,on=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,lu=new D,Rs=new ii,yn=new re,xa=new D,hr=new D,mp=new D,gp=new ii,cu=new D(1,0,0),hu=new D(0,1,0),uu=new D(0,0,1),fu={type:"added"},xp={type:"removed"},Cs={type:"childadded",child:null},Jl={type:"childremoved",child:null},Ql=!0,jl=!0,ln=class n extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new on,i=new ii,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Vt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xa.copy(t):xa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(hr,xa,this.up):yn.lookAt(xa,hr,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(yn),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xp),Jl.child=t,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl=t}};ln.DEFAULT_UP=new D(0,1,0);var ke=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},ns={h:0,s:0,l:0};function tc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=ap(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=wi){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wi){let i=mf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wi){return ie.workingToColorSpace(ci.copy(this),t),Math.round(Kt(ci.r*255,0,255))*65536+Math.round(Kt(ci.g*255,0,255))*256+Math.round(Kt(ci.b*255,0,255))}getHexString(t=wi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=wi){ie.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==wi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(ns),Xi.s===0&&(Xi.h=ns.h),ns.s===0&&(ns.h=Xi.h);let i=Xl(Xi.h,ns.h,e),s=Xl(Xi.s,ns.s,e),r=Xl(Xi.l,ns.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Xt;Xt.NAMES=mf;var wr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new D,_n=new D,ec=new D,bn=new D,Ps=new D,Is=new D,du=new D,ic=new D,nc=new D,sc=new D,rc=new ue,ac=new ue,oc=new ue,Tr=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),_n.subVectors(i,e),ec.subVectors(t,e);let a=$i.dot($i),o=$i.dot(_n),l=$i.dot(ec),c=_n.dot(_n),h=_n.dot(ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,i),oc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),_n.subVectors(t,e),$i.cross(_n).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),$i.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ps.subVectors(s,i),Is.subVectors(r,i),ic.subVectors(t,i);let l=Ps.dot(ic),c=Is.dot(ic);if(l<=0&&c<=0)return e.copy(i);nc.subVectors(t,s);let h=Ps.dot(nc),u=Is.dot(nc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ps,a);sc.subVectors(t,r);let d=Ps.dot(sc),p=Is.dot(sc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Is,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(du,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),ya.subVectors(this.max,ur),Ls.subVectors(t.a,ur),Ds.subVectors(t.b,ur),Ns.subVectors(t.c,ur),!lc(yp,Ls,Ds,Ns,ya)))return!1;Fn.subVectors(Ds,Ls),kn.subVectors(Ns,Ds),ss.subVectors(Ls,Ns);let e=[0,-Fn.z,Fn.y,0,-kn.z,kn.y,0,-ss.z,ss.y,Fn.z,0,-Fn.x,kn.z,0,-kn.x,ss.z,0,-ss.x,-Fn.y,Fn.x,0,-kn.y,kn.x,0,-ss.y,ss.x,0];return lc(e,Ls,Ds,Ns,ya)?(_a.crossVectors(Fn,kn),e=[_a.x,_a.y,_a.z],lc(e,Ls,Ds,Ns,ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mn=[new D,new D,new D,new D,new D,new D,new D,new D],Yi=new D,va=new cn,Ls=new D,Ds=new D,Ns=new D,Fn=new D,kn=new D,ss=new D,ur=new D,ya=new D,_a=new D,rs=new D,yp=[1,0,0,0,1,0,0,0,1];function lc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){rs.fromArray(n,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new D,ba=new pt,_p=0,ye=class extends an{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lp(t,this.array)}};var Er=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},bp=new cn,fr=new D,cc=new D,zn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(cc)),this.expandByPoint(fr.copy(t.center).sub(cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mp=0,Fi=new re,hc=new ln,Us=new D,Si=new cn,dr=new cn,tn=new D,Ma=new D,Sa=new D,_e=class n extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,Si.min),Sa.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(Si.min,dr.min),Sa.addVectors(Si.max,dr.max),Si.expandByPoint(Ma),Si.expandByPoint(Sa)):(Si.expandByPoint(dr.min),Si.expandByPoint(dr.max))}Si.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)tn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(tn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(t,c),tn.add(Us)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,f=new D,d=new pt,p=new pt,x=new pt,m=new D,g=new D;function y(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let P=b[R],N=P.start,L=P.count;for(let F=N,B=Math.min(t.count,N+L);F<B;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new D,T=new D,M=new D,v=new D;function w(R){M.fromBufferAttribute(s,R),v.copy(M);let A=o[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),T.crossVectors(v,A);let N=T.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,N)}for(let R=0,A=i.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ye(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var uc=new D,Sp=new D,wp=new Vt,Zi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=uc.subVectors(i,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wp.getNormalMatrix(t),s=this.coplanarPoint(uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tp=0,cs=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=qn,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Ac,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Sn=new D,fc=new D,wa=new D,Ta=new D,no=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wa),o=Ta.dot(this.direction),l=-Ta.dot(wa),c=Ta.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fc).addScaledVector(wa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Sn.subVectors(t.center,this.origin);let i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,b=i.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(h),v,w,R,A,P,N,L,F,B,X,G,J;if(_>=T&&_>=M?(R=l,N=u,B=p,J=g,l>=0?(v=c,w=h,A=f,P=d,L=x,F=m,X=y,G=b):(v=h,w=c,A=d,P=f,L=m,F=x,X=b,G=y)):T>=M?(R=c,N=f,B=x,J=y,c>=0?(v=h,w=l,A=d,P=u,L=m,F=p,X=b,G=g):(v=l,w=h,A=u,P=d,L=p,F=m,X=g,G=b)):(R=h,N=d,B=m,J=b,h>=0?(v=l,w=c,A=u,P=f,L=p,F=x,X=g,G=y):(v=c,w=l,A=f,P=u,L=x,F=p,X=y,G=g)),R===0)return null;let W=v/R,Q=w/R,ft=1/R,_t=A-W*N,Qt=P-Q*N,Z=L-W*B,at=F-Q*B,bt=X-W*J,It=G-Q*J,mt=bt*at-It*Z,Wt=_t*It-Qt*bt,Lt=Z*Qt-at*_t;if(s){if(mt<0||Wt<0||Lt<0)return null}else if((mt<0||Wt<0||Lt<0)&&(mt>0||Wt>0||Lt>0))return null;let Rt=mt+Wt+Lt;if(Rt===0)return null;let $t=ft*(mt*N+Wt*B+Lt*J);return(Rt>0?$t<0:$t>0)?null:this.at($t/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new re,as=new no,Ea=new zn,mu=new D,Aa=new D,Ra=new D,Ca=new D,gu=new D,xu=new D,vu=new D,Pa=new pt,Ia=new pt,La=new pt,dc=new ue,Da=new ue,yu=new D,Na=new D,jt=class extends ln{constructor(t=new _e,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(dc.fromBufferAttribute(a[c],e),o?Da.addScaledVector(dc,u):Da.addScaledVector(dc.sub(i),u))}i.add(Da)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ea.containsPoint(as.origin)===!1&&(as.intersectSphere(Ea,mu)===null||as.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),as.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=b;_<T;_+=3){let M=o.getX(_),v=o.getX(_+1),w=o.getX(_+2);s=Ua(this,g,t,i,c,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);s=Ua(this,a,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=b;_<T;_+=3){let M=_,v=_+1,w=_+2;s=Ua(this,g,t,i,c,h,u,M,v,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,b=m+1,_=m+2;s=Ua(this,a,t,i,c,h,u,y,b,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ep(n,t,e,i,s,r,a,o){let l;if(t.side===Ye?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===hn,o),l===null)return null;Na.copy(o),Na.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:n}}function Ua(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Aa),n.getVertexAttribute("position",l,Ra),n.getVertexAttribute("position",c,Ca);let h=Ep(n,t,e,i,Aa,Ra,Ca,yu);if(h){let u=new D;Tr.getBarycoord(yu,Aa,Ra,Ca,u),s&&(n.getVertexAttribute("uv",o,Pa),n.getVertexAttribute("uv",l,Ia),n.getVertexAttribute("uv",c,La),h.uv=new pt().addScaledVector(Pa,u.x).addScaledVector(Ia,u.y).addScaledVector(La,u.z)),r&&(n.getVertexAttribute("uv1",o,Pa),n.getVertexAttribute("uv1",l,Ia),n.getVertexAttribute("uv1",c,La),h.uv1=new pt().addScaledVector(Pa,u.x).addScaledVector(Ia,u.y).addScaledVector(La,u.z)),a&&(n.getVertexAttribute("normal",o,gu),n.getVertexAttribute("normal",l,xu),n.getVertexAttribute("normal",c,vu),h.normal=new D().addScaledVector(gu,u.x).addScaledVector(xu,u.y).addScaledVector(vu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Tr.getNormal(Aa,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var hs=class extends mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ue,h=Ue,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new re,_u=new re,Fa=[],bu=new cn,Ap=new re,pr=new jt,mr=new zn,ti=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),bu.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),mr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),_u.multiplyMatrices(i,Fs),pr.matrixWorld=_u,pr.raycast(t,Fa);for(let a=0,o=Fa.length;a<o;a++){let l=Fa[a];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Do,Ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new zn,Rp=new pt(.5,.5),ka=new D,us=class{constructor(t=new Zi,e=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],b=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,g-p,T-y).normalize(),s[1].setComponents(c+a,d+h,g+p,T+y).normalize(),s[2].setComponents(c+o,d+u,g+x,T+b).normalize(),s[3].setComponents(c-o,d-u,g-x,T-b).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,T-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-_).normalize(),e===ki)s[5].setComponents(c+l,d+f,g+m,T+_).normalize();else if(e===_r)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Rp.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new re,so=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new us),i[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Rr=class extends mi{constructor(t=[],e=Rn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fs=class extends mi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends mi{constructor(t,e,i=Ki,s,r,a,o=Ue,l=Ue,c,h=rn,u=1){if(h!==rn&&h!==fn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends En{constructor(t,e=Ki,i=Rn,s,r,a=Ue,o=Ue,l,c=rn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vi=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function p(x,m,g,y,b,_,T,M,v,w,R){let A=_/v,P=T/w,N=_/2,L=T/2,F=M/2,B=v+1,X=w+1,G=0,J=0,W=new D;for(let Q=0;Q<X;Q++){let ft=Q*P-L;for(let _t=0;_t<B;_t++){let Qt=_t*A-N;W[x]=Qt*y,W[m]=ft*b,W[g]=F,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/v),u.push(1-Q/w),G+=1}}for(let Q=0;Q<w;Q++)for(let ft=0;ft<v;ft++){let _t=f+ft+B*Q,Qt=f+ft+B*(Q+1),Z=f+(ft+1)+B*(Q+1),at=f+(ft+1)+B*Q;l.push(_t,Qt,at),l.push(Qt,Z,at),J+=6}o.addGroup(d,J,R),d+=J,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ir=class n extends _e{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,x=s+1,m=new D,g=new D;for(let y=0;y<=p;y++){let b=0,_=0,T=0,M=0;if(y<=i){let R=y/i,A=R*Math.PI/2;_=-h-t*Math.cos(A),T=t*Math.sin(A),M=-t*Math.cos(A),b=R*u}else if(y<=i+r){let R=(y-i)/r;_=-h+R*e,T=t,M=0,b=u+R*f}else{let R=(y-i-r)/i,A=R*Math.PI/2;_=h+t*Math.sin(A),T=t*Math.cos(A),M=t*Math.sin(A),b=u+f+R*u}let v=Math.max(0,Math.min(1,b/d)),w=0;y===0?w=-.5/s:y===p&&(w=.5/s);for(let R=0;R<=s;R++){let A=R/s,P=A*Math.PI*2,N=Math.sin(P),L=Math.cos(P);g.x=-T*L,g.y=_,g.z=T*N,o.push(g.x,g.y,g.z),m.set(-T*L,M,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,v)}if(y>0){let R=(y-1)*x;for(let A=0;A<s;A++){let P=R+A,N=R+A+1,L=y*x+A,F=y*x+A+1;a.push(P,N,L),a.push(N,F,L)}}}this.setIndex(a),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Oi=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){let _=new D,T=new D,M=0,v=(e-t)/i;for(let w=0;w<=r;w++){let R=[],A=w/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,F=L*l+o,B=Math.sin(F),X=Math.cos(F);T.x=P*B,T.y=-A*i+m,T.z=P*X,u.push(T.x,T.y,T.z),_.set(B,v,X).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-A),R.push(p++)}x.push(R)}for(let w=0;w<s;w++)for(let R=0;R<r;R++){let A=x[R][w],P=x[R+1][w],N=x[R+1][w+1],L=x[R][w+1];(t>0||R!==0)&&(h.push(A,P,L),M+=3),(e>0||R!==r-1)&&(h.push(P,N,L),M+=3)}c.addGroup(g,M,0),g+=M}function b(_){let T=p,M=new pt,v=new D,w=0,R=_===!0?t:e,A=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=s;N++){let F=N/s*l+o,B=Math.cos(F),X=Math.sin(F);v.x=R*X,v.y=m*A,v.z=R*B,u.push(v.x,v.y,v.z),f.push(0,A,0),M.x=B*.5+.5,M.y=X*.5*A+.5,d.push(M.x,M.y),p++}for(let N=0;N<s;N++){let L=T+N,F=P+N;_===!0?h.push(F,F+1,L):h.push(F+1,F,L),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class n extends $e{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lr=class n extends _e{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new D,_=new D,T=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],_),d(e[M+2],T),l(b,_,T,y)}function l(y,b,_,T){let M=T+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let R=y.clone().lerp(_,w/M),A=b.clone().lerp(_,w/M),P=M-w;for(let N=0;N<=P;N++)N===0&&w===M?v[w][N]=R:v[w][N]=R.clone().lerp(A,N/P)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let A=Math.floor(R/2);R%2===0?(f(v[w][A+1]),f(v[w+1][A]),f(v[w][A])):(f(v[w][A+1]),f(v[w+1][A+1]),f(v[w+1][A]))}}function c(y){let b=new D;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(y),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function h(){let y=new D;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],_=a[y+2],T=a[y+4],M=Math.max(b,_,T),v=Math.min(b,_,T);M>.9&&v<.1&&(b<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let _=y*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function p(){let y=new D,b=new D,_=new D,T=new D,M=new pt,v=new pt,w=new pt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),T.copy(y).add(b).add(_).divideScalar(3);let P=m(T);x(M,A+0,y,P),x(v,A+2,b,P),x(w,A+4,_,P)}}function x(y,b,_,T){T<0&&y.x===1&&(a[b]=y.x-1),_.x===0&&_.z===0&&(a[b]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var zi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],a=[],o=new D,l=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends zi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ro=class extends Dr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Su=new D,wu=new D,pc=new th,mc=new th,gc=new th,Hn=class extends zi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),pc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,m),mc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,m),gc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(pc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),mc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),gc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(pc.calc(l),mc.calc(l),gc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Cp(n,t){let e=1-n;return e*e*t}function Pp(n,t){return 2*(1-n)*n*t}function Ip(n,t){return n*n*t}function gr(n,t,e,i){return Cp(n,t)+Pp(n,e)+Ip(n,i)}function Lp(n,t){let e=1-n;return e*e*e*t}function Dp(n,t){let e=1-n;return 3*e*e*n*t}function Np(n,t){return 3*(1-n)*n*n*t}function Up(n,t){return n*n*n*t}function xr(n,t,e,i,s){return Lp(n,t)+Dp(n,e)+Np(n,i)+Up(n,s)}var ao=class extends zi{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends zi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xr(t,s.x,r.x,a.x,o.x),xr(t,s.y,r.y,a.y,o.y),xr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends zi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends zi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends zi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nr=class extends zi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,s.x,r.x,a.x),gr(t,s.y,r.y,a.y),gr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Tu(o,l.x,c.x,h.x,u.x),Tu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Fp=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:Hn,CubicBezierCurve:ao,CubicBezierCurve3:oo,EllipseCurve:Dr,LineCurve:lo,LineCurve3:co,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Nr,SplineCurve:uo});var ds=class n extends Lr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},An=class n extends _e{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new pt,d=new D,p=new D,x=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=e;y++){let b=i+y*h*s,_=Math.sin(b),T=Math.cos(b);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=M/(t.length-1),o.push(f.x,f.y);let v=l[3*M+0]*_,w=l[3*M+1],R=l[3*M+0]*T;c.push(v,w,R)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let _=b+y*t.length,T=_,M=_+t.length,v=_+t.length+1,w=_+1;r.push(T,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ur=class n extends Lr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Bi=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let b=0;b<c;b++){let _=b*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),M=y+1+c*g;d.push(b,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fr=class n extends _e{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/s,d=new D,p=new pt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,b=y,_=y+i+1,T=y+i+2,M=y+1;o.push(b,_,M),o.push(_,T,M)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var de=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],b=g/i,_=a+b*o,T=t*Math.cos(_),M=Math.sqrt(t*t-T*T),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=s+R*r;u.x=-M*Math.cos(A),u.y=T,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(R+v,1-b),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let b=h[g][y+1],_=h[g][y],T=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&d.push(b,_,M),(g!==i-1||l<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yi=class n extends _e{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,b=(s+1)*(x-1)+m,_=(s+1)*x+m;l.push(g,y,_),l.push(y,b,_)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var kr=class n extends _e{constructor(t=new Nr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new pt,h=new D,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),g()}function m(b){h=t.getPointAt(b/e,h);let _=a.normals[b],T=a.binormals[b];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,w=Math.sin(v),R=-Math.cos(v);l.x=R*_.x+w*T.x,l.y=R*_.y+w*T.y,l.z=R*_.z+w*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let T=(s+1)*(b-1)+(_-1),M=(s+1)*b+(_-1),v=(s+1)*b+_,w=(s+1)*(b-1)+_;p.push(T,M,w),p.push(M,v,w)}}function y(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Fp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Eu(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=vs(n[e]);for(let s in i)t[s]=i[s]}return t}function Eu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function kp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var gf={clone:vs,merge:hi},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new D().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fo=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var po=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Gn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yc:r=t,o=2*e-i;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yc:a=t,l=2*i-e;break;case _c:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+b*a[l+T]+_*a[u+T];return r}},xo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},vo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends Gn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*f+p*2,y=u[g],b=u[g+1],_=t*f+p*2,T=h[_],M=h[_+1],v=Hp(i,e,y,T,s);r[p]=xf(v,x,b,M,m)}return r}};function xf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Bp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Hp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=xf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Bp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oa(t.settings)&&(i.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case xc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&rp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ru(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=Qa;var Vn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Vn.prototype.ValueTypeName="bool";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=vr;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};_o.prototype.ValueTypeName="color";var bo=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};bo.prototype.ValueTypeName="number";var Mo=class extends Gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Wn=class extends Ai{constructor(t,e,i){super(t,e,i)}};Wn.prototype.ValueTypeName="string";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=vr;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Ai{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new wo,To=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var za=new D,Ba=new ii,en=new D,zr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ba,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,en.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(za,Ba,en),en.x===1&&en.y===1&&en.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ba,en.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},On=new D,Cu=new pt,Pu=new pt,pi=class extends zr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Eo=class extends zr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xs=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Os=-90,zs=1,$s=class extends ln{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pi(Os,zs,t,e);s.layers=this.layers,this.add(s);let r=new pi(Os,zs,t,e);r.layers=this.layers,this.add(r);let a=new pi(Os,zs,t,e);a.layers=this.layers,this.add(a);let o=new pi(Os,zs,t,e);o.layers=this.layers,this.add(o);let l=new pi(Os,zs,t,e);l.layers=this.layers,this.add(l);let c=new pi(Os,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ao=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",Gp=new RegExp("["+ih+"]","g"),nh="[^"+ih+"]",Vp="[^"+ih.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",nh),qp=/(WCOD+)?/.source.replace("WCOD",Vp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Yp=new RegExp("^"+Wp+qp+Xp+$p+"$"),Zp=["material","materials","bones","map"],Ha=["__proto__","constructor","prototype"],bc=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gp,"")}static parseTrackName(t){let e=Yp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ha.includes(i)||Ha.includes(e.objectIndex)||Ha.includes(s)||Ha.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=bc;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var ch=class ch{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ch.prototype.isMatrix2=!0;var Mc=ch;var wn=Kp();function Kp(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Jp(n){Math.abs(n)>65504&&Ut("DataUtils.toHalfFloat(): Value out of range."),n=Kt(n,-65504,65504),wn.floatView[0]=n;let t=wn.uint32View[0],e=t>>23&511;return wn.baseTable[e]+((t&8388607)>>wn.shiftTable[e])}function Qp(n){let t=n>>10;return wn.uint32View[0]=wn.mantissaTable[wn.offsetTable[t]+(n&1023)]+wn.exponentTable[t],wn.floatView[0]}var Br=class{static toHalfFloat(t){return Jp(t)}static fromHalfFloat(t){return Qp(t)}};function sh(n,t,e,i){let s=jp(i);switch(e){case Gc:return n*t;case Do:return n*t/s.components*s.byteLength;case No:return n*t/s.components*s.byteLength;case Yn:return n*t*2/s.components*s.byteLength;case Uo:return n*t*2/s.components*s.byteLength;case Vc:return n*t*3/s.components*s.byteLength;case Ii:return n*t*4/s.components*s.byteLength;case Fo:return n*t*4/s.components*s.byteLength;case Wr:case qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oo:case Bo:return Math.max(n,16)*Math.max(t,8)/4;case ko:case zo:return Math.max(n,8)*Math.max(t,8)/2;case Ho:case Go:case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Yr:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zr:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jp(n){switch(n){case Ri:case Oc:return{byteLength:1,components:1};case Zs:case zc:case Pi:return{byteLength:2,components:1};case Io:case Lo:return{byteLength:2,components:4};case Ki:case Po:case Ci:return{byteLength:4,components:1};case Bc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function e0(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,j0=`uniform sampler2D dfgLUT;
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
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
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_m=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:i0,alphahash_pars_fragment:n0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:f0,beginnormal_vertex:d0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:_0,color_fragment:b0,color_pars_fragment:M0,color_pars_vertex:S0,color_vertex:w0,common:T0,defaultnormal_vertex:E0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:P0,colorspace_fragment:I0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:N0,envmap_pars_fragment:U0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:O0,fog_pars_vertex:z0,fog_fragment:B0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:V0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:q0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:K0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:j0,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:im,lightprobes_pars_fragment:nm,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:xm,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:_m,normal_pars_fragment:bm,normal_pars_vertex:Mm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Nm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Fm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Om,shadowmap_vertex:zm,shadowmask_pars_fragment:Bm,skinbase_vertex:Hm,skinning_pars_vertex:Gm,skinning_vertex:Vm,skinnormal_vertex:Wm,specularmap_fragment:qm,specularmap_pars_fragment:Xm,tonemapping_fragment:$m,tonemapping_pars_fragment:Ym,transmission_fragment:Zm,transmission_pars_fragment:Km,uv_pars_fragment:Jm,uv_pars_vertex:Qm,uv_vertex:jm,worldpos_vertex:tg,background_vert:eg,background_frag:ig,backgroundCube_vert:ng,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distance_vert:cg,distance_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:_g,meshnormal_vert:bg,meshnormal_frag:Mg,meshphong_vert:Sg,meshphong_frag:wg,meshphysical_vert:Tg,meshphysical_frag:Eg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Ig,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ng},jr=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ye,blending:ps});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===gs&&(e.minFilter=Xe),new $s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new $s(1,10,null),this._boxMesh=new jt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rn||t.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xl(n,t,e){return new jr(n,{minFilter:gs,generateMipmaps:t,type:Pi,colorSpace:ls,depthBuffer:e})}function Js(n,t,e){return new be({name:n,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ye,blending:ps,depthTest:!1,depthWrite:!1})}function yf(n){return Js(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(n){return Js(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ug=256,bf=256,Fg=512,fh=class{constructor(t){this._cubeMapGenerator=new gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),Ug),o=Math.min(2*a,bf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=xl(a,!1,!1),i.texture.minFilter=Xe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rn||t.mapping===$n?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),bf),Fg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kg(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},pn={basic:{uniforms:hi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:hi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:hi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:hi([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:hi([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:hi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:hi([vt.points,vt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:hi([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:hi([vt.common,vt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:hi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:hi([vt.sprite,vt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:hi([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:hi([vt.lights,vt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};pn.physical={uniforms:hi([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var pl={r:0,b:0,g:0},Og=new re,Hf=new Vt;Hf.set(-1,0,0,0,1,0,0,0,1);function zg(n,t,e,i,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function x(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Rn||v===$n||v===Gr||v===Vr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let w=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new fh(n)),v.renderTarget=p.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(T){let M=!1,v=x(T);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(T,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new jt(new vi(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:vs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=ie.getTransfer(v.colorSpace)!==me,(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new jt(new Bi(2,2),new be({name:"BackgroundMaterial",uniforms:vs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,M){T.getRGB(pl,eh(n)),e.buffers.color.setClear(pl.r,pl.g,pl.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:g,addToRenderList:y,dispose:_}}function Bg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(P,N,L,F,B){let X=!1,G=u(P,F,L,N);r!==G&&(r=G,c(r.object)),X=d(P,F,L,B),X&&p(P,F,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(P,N,L,F),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,N,L,F){let B=F.wireframe===!0,X=i[N.id];X===void 0&&(X={},i[N.id]=X);let G=P.isInstancedMesh===!0?P.id:0,J=X[G];J===void 0&&(J={},X[G]=J);let W=J[L.id];W===void 0&&(W={},J[L.id]=W);let Q=W[B];return Q===void 0&&(Q=f(l()),W[B]=Q),Q}function f(P){let N=[],L=[],F=[];for(let B=0;B<e;B++)N[B]=0,L[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,N,L,F){let B=r.attributes,X=N.attributes,G=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let ft=B[W],_t=X[W];if(_t===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor)),ft===void 0||ft.attribute!==_t||_t&&ft.data!==_t.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(P,N,L,F){let B={},X=N.attributes,G=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let ft=X[W];ft===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ft=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ft=P.instanceColor));let _t={};_t.attribute=ft,ft&&ft.data&&(_t.data=ft.data),B[W]=_t,G++}r.attributes=B,r.attributesNum=G,r.index=F}function x(){let P=r.newAttributes;for(let N=0,L=P.length;N<L;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let L=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;L[P]=1,F[P]===0&&(n.enableVertexAttribArray(P),F[P]=1),B[P]!==N&&(n.vertexAttribDivisor(P,N),B[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==P[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function b(P,N,L,F,B,X,G){G===!0?n.vertexAttribIPointer(P,N,L,B,X):n.vertexAttribPointer(P,N,L,F,B,X)}function _(P,N,L,F){x();let B=F.attributes,X=L.getAttributes(),G=N.defaultAttributeValues;for(let J in X){let W=X[J];if(W.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let ft=Q.normalized,_t=Q.itemSize,Qt=t.get(Q);if(Qt===void 0)continue;let Z=Qt.buffer,at=Qt.type,bt=Qt.bytesPerElement,It=at===n.INT||at===n.UNSIGNED_INT||Q.gpuType===Po;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Wt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Lt=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt,mt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)m(W.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Rt=0;Rt<W.locationSize;Rt++)b(W.location+Rt,_t/W.locationSize,at,ft,Wt*bt,(Lt+_t/W.locationSize*Rt)*bt,It)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let mt=0;mt<W.locationSize;mt++)b(W.location+mt,_t/W.locationSize,at,ft,_t*bt,_t/W.locationSize*mt*bt,It)}}else if(G!==void 0){let ft=G[J];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(W.location,ft);break;case 3:n.vertexAttrib3fv(W.location,ft);break;case 4:n.vertexAttrib4fv(W.location,ft);break;default:n.vertexAttrib1fv(W.location,ft)}}}}y()}function T(){R();for(let P in i){let N=i[P];for(let L in N){let F=N[L];for(let B in F){let X=F[B];for(let G in X)h(X[G].object),delete X[G];delete F[B]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let L in N){let F=N[L];for(let B in F){let X=F[B];for(let G in X)h(X[G].object),delete X[G];delete F[B]}}delete i[P.id]}function v(P){for(let N in i){let L=i[N];for(let F in L){let B=L[F];if(B[P.id]===void 0)continue;let X=B[P.id];for(let G in X)h(X[G].object),delete X[G];delete B[P.id]}}}function w(P){for(let N in i){let L=i[N],F=P.isInstancedMesh===!0?P.id:0,B=L[F];if(B!==void 0){for(let X in B){let G=B[X];for(let J in G)h(G[J].object),delete G[J];delete B[X]}delete L[F],Object.keys(L).length===0&&delete i[N]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Hg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Ii&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Pi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ri&&v!==Ci&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:_,maxSamples:T,samples:M}}function Vg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Zi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,_=g.clippingState||null;l.value=_,_=h(p,f,b,d);for(let T=0;T!==b;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=d;b!==x;++b,_+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Mf=256,Wg=3,qg=20,Gf=256,Vf=16,Xg=3,$g=new D,Yg=new Xt,vl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=$g}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Yg));let m=new $s(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,dl(t))}_fromTexture(t,e){t.mapping===Rn||t.mapping===$n?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xl(t,!1,!1),i=Math.log2(t)-Wg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zg(),this._integrationMaterial=Kg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Xg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Zg(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function Kg(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function Jg(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function Qg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Gr||d===Vr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new jr(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Gr||d===Vr,x=d===Rn||d===$n;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new vl(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new vl(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Gr?f.mapping=Rn:d===Vr&&(f.mapping=$n),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function jg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&sn("WebGLRenderer: "+i+" extension not supported."),s}}}function t1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,b=m.count>=65535?Ar:Er,_=new b(Math.ceil(y/3)*6,1),T=_.array;if(x!==null){let v=x.array;g=x.version;for(let w=0,R=0;w<y;w+=3){let A=v[w+0],P=v[w+1],N=v[w+2];T[R++]=A,T[R++]=P,T[R++]=P,T[R++]=N,T[R++]=N,T[R++]=A}}else{g=m.version;for(let v=0,w=0;v<y;v+=3){let R=v+0,A=v+1,P=v+2;T[w++]=R,T[w++]=A,T[w++]=A,T[w++]=P,T[w++]=P,T[w++]=R}}_.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function e1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function i1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function n1(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),v=new Mr(M,_,T,u);v.type=Ci,v.needsUpdate=!0;let w=b*4;for(let A=0;A<u;A++){let P=m[A],N=g[A],L=y[A],F=_*T*4*A;for(let B=0;B<P.count;B++){let X=B*w;d===!0&&(s.fromBufferAttribute(P,B),M[F+X+0]=s.x,M[F+X+1]=s.y,M[F+X+2]=s.z,M[F+X+3]=0),p===!0&&(s.fromBufferAttribute(N,B),M[F+X+4]=s.x,M[F+X+5]=s.y,M[F+X+6]=s.z,M[F+X+7]=0),x===!0&&(s.fromBufferAttribute(L,B),M[F+X+8]=s.x,M[F+X+9]=s.y,M[F+X+10]=s.z,M[F+X+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new pt(_,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var r1={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Uc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function a1(n,t,e,i,s,r){let a=new Ti(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new _e;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new Eo(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,b=[],_=!1,T=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){b=M,_=b.length>0&&b[0].isRenderPass===!0;let v=a.width,w=a.height;b.length>0&&o===null&&(o=new Ti(v,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(v,w,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new En(v,w),r===!0&&(c.format=fn,c.type=xs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(v,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===un&&b.length===0)return!1;if(y=v,v!==null){let w=v.width,R=v.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=un,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),w=(v-T)/1e3;T=v;let R=a,A=o;for(let P=0;P<b.length;P++){let N=b[P];N.enabled!==!1&&(N.render(M,A,R,w),N.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ie.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let P=r1[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Wf=new mi,qf=new En(1,1),Xf=new Cr(1),$f=new Mr,Yf=new io,Zf=new Rr,Sf=[],wf=[],Tf=new Float32Array(16),Ef=new Float32Array(9),Af=new Float32Array(4);function Qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _l(n,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function o1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function u1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;Af.set(i),n.uniformMatrix2fv(this.addr,!1,Af),Ke(e,i)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;Ef.set(i),n.uniformMatrix3fv(this.addr,!1,Ef),Ke(e,i)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;Tf.set(i),n.uniformMatrix4fv(this.addr,!1,Tf),Ke(e,i)}}function p1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function m1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function v1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=Zc,n.needsUpdate=!0),n}function M1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bl(qf):r=Wf,e.setTexture2D(t||r,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Yf,s)}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bl(Xf):r=Zf,e.setTextureCube(t||r,s)}function T1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$f,s)}function E1(n){switch(n){case 5126:return o1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return f1;case 35676:return d1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return v1;case 36294:return y1;case 36295:return _1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}function A1(n,t){n.uniform1fv(this.addr,t)}function R1(n,t){let e=Qs(t,this.size,2);n.uniform2fv(this.addr,e)}function C1(n,t){let e=Qs(t,this.size,3);n.uniform3fv(this.addr,e)}function P1(n,t){let e=Qs(t,this.size,4);n.uniform4fv(this.addr,e)}function I1(n,t){let e=Qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function L1(n,t){let e=Qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function D1(n,t){let e=Qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N1(n,t){n.uniform1iv(this.addr,t)}function U1(n,t){n.uniform2iv(this.addr,t)}function F1(n,t){n.uniform3iv(this.addr,t)}function k1(n,t){n.uniform4iv(this.addr,t)}function O1(n,t){n.uniform1uiv(this.addr,t)}function z1(n,t){n.uniform2uiv(this.addr,t)}function B1(n,t){n.uniform3uiv(this.addr,t)}function H1(n,t){n.uniform4uiv(this.addr,t)}function G1(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bl(qf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function V1(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yf,r[a])}function W1(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bl(Xf):a=Zf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function q1(n,t,e){let i=this.cache,s=t.length,r=_l(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$f,r[a])}function X1(n){switch(n){case 5126:return A1;case 35664:return R1;case 35665:return C1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return k1;case 5125:return O1;case 36294:return z1;case 36295:return B1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return q1}}var dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}},ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X1(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Rf(n,t){n.seq.push(t),n.map[t.id]=t}function $1(n,t,e){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),a=hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(e,c===void 0?new dh(o,n,t):new ph(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new mh(o),Rf(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Cf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y1=37297,Z1=0;function K1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Pf=new Vt;function J1(n){ie._getMatrix(Pf,ie.workingColorSpace,n);let t=`mat3( ${Pf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case yr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function If(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K1(n.getShaderSource(t),o)}else return r}function Q1(n,t){let e=J1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var j1={[Cc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[Lc]:"ACESFilmic",[Nc]:"AgX",[Uc]:"Neutral",[Dc]:"Custom"};function tx(n,t){let e=j1[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new D;function ex(){ie.getLuminanceCoefficients(ml);let n=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function nx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qr(n){return n!==""}function Lf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(rx,ax)}function ax(n,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(n){return n.replace(ox,lx)}function lx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var cx={[Hr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function hx(n){return cx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ux={[$n]:"ENVMAP_MODE_REFRACTION"};function fx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ux[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dx={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function px(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dx[n.combine]||"ENVMAP_BLENDING_NONE"}function mx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fx(e),u=px(e),f=ix(e),d=nx(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qr).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(x=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Jt.tonemapping_pars_fragment:"",e.toneMapping!==un?tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),ex(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qr).join(`
`)),a=gh(a),a=Lf(a,e),a=Df(a,e),o=gh(o),o=Lf(o,e),o=Df(o,e),a=Nf(a),o=Nf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,b=g+m+o,_=Cf(s,s.VERTEX_SHADER,y),T=Cf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,_),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(T)||"",F=P.trim(),B=N.trim(),X=L.trim(),G=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,T);else{let W=If(s,_,"vertex"),Q=If(s,T,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+Q)}else F!==""?Ut("WebGLProgram: Program Info Log:",F):(B===""||X==="")&&(J=!1);J&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:B,prefix:x},fragmentShader:{log:X,prefix:m}})}s.deleteShader(_),s.deleteShader(T),v=new Ks(s,p),w=sx(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Y1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var gx=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vh(t),e.set(t,i)),i}},vh=class{constructor(t){this.id=gx++,this.code=t,this.usedTimes=0}};function xx(n){return n===Yn||n===Yr||n===Zr}function vx(n,t,e,i,s,r){let a=new Sr,o=new xh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,w,R,A,P,N){let L=A.fog,F=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||B,X),J=f[v.type],W=i.precision;v.precision!==null&&(W=i.getMaxPrecision(v.precision),W!==v.precision&&Ut("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ft=Q!==void 0?Q.length:0,_t=0;F.morphAttributes.position!==void 0&&(_t=1),F.morphAttributes.normal!==void 0&&(_t=2),F.morphAttributes.color!==void 0&&(_t=3);let Qt,Z,at,bt;if(J){let xt=pn[J];Qt=xt.vertexShader,Z=xt.fragmentShader}else{Qt=v.vertexShader,Z=v.fragmentShader;let xt=o.getVertexShaderStage(v),Zt=o.getFragmentShaderStage(v);o.update(v,xt,Zt),at=xt.id,bt=Zt.id}let It=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Wt=P.isInstancedMesh===!0,Lt=P.isBatchedMesh===!0,Rt=!!v.map,$t=!!v.matcap,le=!!G,Gt=le&&G.isPMREMTexture===!0,Te=!!v.aoMap,se=!!v.lightMap,Be=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,He=!!v.displacementMap,Ae=!!v.emissiveMap,si=!!v.metalnessMap,ri=!!v.roughnessMap,Ni=v.anisotropy>0,k=v.clearcoat>0,Ui=v.diffuseRoughness>0,Le=v.dispersion>0,De=v.retroreflectivity>0,ot=v.iridescence>0,We=v.sheen>0,Ft=v.transmission>0,qt=Ni&&!!v.anisotropyMap,C=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,O=k&&!!v.clearcoatRoughnessMap,j=Ui&&!!v.diffuseRoughnessMap,K=ot&&!!v.iridescenceMap,st=ot&&!!v.iridescenceThicknessMap,lt=We&&!!v.sheenColorMap,$=We&&!!v.sheenRoughnessMap,Y=!!v.specularMap,rt=!!v.specularColorMap,wt=!!v.specularIntensityMap,I=Ft&&!!v.transmissionMap,q=Ft&&!!v.thicknessMap,tt=!!v.gradientMap,it=!!v.alphaMap,dt=v.alphaTest>0,gt=!!v.alphaHash,kt=!!v.extensions,et=un;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(et=n.toneMapping);let Yt=Gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Pt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Qt,fragmentShader:Z,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Lt,batchingColor:Lt&&P._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&P.instanceColor!==null,instancingMorph:Wt&&P.morphTexture!==null,outputColorSpace:It===null?n.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:$t,envMap:le,envMapMode:le&&G.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Yt.length-1:null,envMapSize:Gt?Yt[0].width:null,aoMap:Te,lightMap:se,bumpMap:Be,normalMap:Ee,displacementMap:He,emissiveMap:Ae,normalMapObjectSpace:Ee&&v.normalMapType===nf,normalMapTangentSpace:Ee&&v.normalMapType===Wc,packedNormalMap:Ee&&v.normalMapType===Wc&&xx(v.normalMap.format),metalnessMap:si,roughnessMap:ri,anisotropy:Ni,anisotropyMap:qt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:Ui,diffuseRoughnessMap:j,dispersion:Le,retroreflection:De,iridescence:ot,iridescenceMap:K,iridescenceThicknessMap:st,sheen:We,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:Y,specularColorMap:rt,specularIntensityMap:wt,transmission:Ft,transmissionMap:I,thicknessMap:q,gradientMap:tt,opaque:v.transparent===!1&&v.blending===qn&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:gt,combine:v.combine,mapUv:Rt&&d(v.map.channel),aoMapUv:Te&&d(v.aoMap.channel),lightMapUv:se&&d(v.lightMap.channel),bumpMapUv:Be&&d(v.bumpMap.channel),normalMapUv:Ee&&d(v.normalMap.channel),displacementMapUv:He&&d(v.displacementMap.channel),emissiveMapUv:Ae&&d(v.emissiveMap.channel),metalnessMapUv:si&&d(v.metalnessMap.channel),roughnessMapUv:ri&&d(v.roughnessMap.channel),anisotropyMapUv:qt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:Y&&d(v.specularMap.channel),specularColorMapUv:rt&&d(v.specularColorMap.channel),specularIntensityMapUv:wt&&d(v.specularIntensityMap.channel),transmissionMapUv:I&&d(v.transmissionMap.channel),thicknessMapUv:q&&d(v.thicknessMap.channel),alphaMapUv:it&&d(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||Ni),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Rt||it),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:_t,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ge,flipSided:v.side===Ye,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:kt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&v.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)w.push(R),w.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let w=f[v.type],R;if(w){let A=pn[w];R=gf.clone(A.uniforms)}else R=v.uniforms;return R}function b(v,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new mx(n,w,v,s),c.push(R),h.set(w,R)),R}function _(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:b,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function yx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _x(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ff(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(f,d,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(f,d,p,x,m,g){let y=o(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||_x),i.length>1&&i.sort(d||Ff),s.length>1&&s.sort(d||Ff)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kf,n.set(i,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Xt};break;case"SpotLight":e={position:new D,direction:new D,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function Sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var wx=0;function Tx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ex(n){let t=new Mx,e=Sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new re,a=new re;function o(c){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,y=0,b=0,_=0,T=0,M=0,v=0,w=0,R=0;c.sort(Tx);for(let P=0,N=c.length;P<N;P++){let L=c[P],F=L.color,B=L.intensity,X=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Yn?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*B,u+=F.g*B,f+=F.b*B;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=G;let ft=W.getViewportCount();for(let _t=0;_t<ft;_t++)i.sunShadowMatrix[x+_t]=W.getMatrix(_t),i.sunShadowCascade[x+_t]=W._cascadeData[_t];x+=ft,p++}i.sun[d]=J,d++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.directionalShadow[m]=Q,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=J,m++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(F).multiplyScalar(B),J.distance=X,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[y]=J;let W=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[y]=W.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=G,v++}y++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(F).multiplyScalar(B),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=J,b++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let W=L.shadow,Q=e.get(L);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(B),J.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[_]=J,_++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=w,i.version=wx++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let _=c[y];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Of(n){let t=new Ex(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ax(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(n),t.set(s,[o])):r>=a.length?(o=new Of(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cx=`uniform sampler2D shadow_pass;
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
}`,Px=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ix=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],zf=new re,Jr=new D,uh=new D;function Lx(n,t,e){let i=new us,s=new pt,r=new pt,a=new ue,o=new po,l=new mo,c={},h=e.maxTextureSize,u={[hn]:Ye,[Ye]:hn,[ge]:ge},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Rx,fragmentShader:Cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(M,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Du&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(B=>B.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,B=M.length;F<B;F++){let X=M[F],G=X.shadow;if(G===void 0){Ut("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ys){if(X.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ti(s.x,s.y,{format:Yn,type:Pi,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new En(s.x,s.y,Ci),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=rn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue}else X.isPointLight?(G.map=new jr(s.x),G.map.depthTexture=new Cr(s.x,Ki)):(G.map=new Ti(s.x,s.y),G.map.depthTexture=new En(s.x,s.y,Ki)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=rn,this.type===Hr?(G.map.depthTexture.compareFunction=W?Yc:$c,G.map.depthTexture.minFilter=Xe,G.map.depthTexture.magFilter=Xe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ue,G.map.depthTexture.magFilter=Ue);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,w);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let _t=0;_t<Q;_t++){let Qt=G.getCamera(_t);if(X.isPointLight){let Z=G.camera,at=G.matrix,bt=X.distance||Z.far;bt!==Z.far&&(Z.far=bt,Z.updateProjectionMatrix()),Jr.setFromMatrixPosition(X.matrixWorld),Z.position.copy(Jr),uh.copy(Z.position),uh.add(Px[_t]),Z.up.copy(Ix[_t]),Z.lookAt(uh),Z.updateMatrixWorld(),at.makeTranslation(-Jr.x,-Jr.y,-Jr.z),zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(zf,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(G.map),n.clear());let Z=G.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}i=G.getFrustum(_t),_(v,w,Qt,X,ft,this.type)}G.isPointLightShadow!==!0&&this.type===Ys&&y(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,P)};function y(M,v){let w=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ti(s.x,s.y,{format:Yn,type:Pi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,d,x,null)}function b(M,v,w,R){let A=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,L=v.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let B=F[L];B===void 0&&(B=A.clone(),F[L]=B,v.addEventListener("dispose",T)),A=B}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Ys?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=w}return A}function _(M,v,w,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Ys)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=t.update(M),B=M.material;if(Array.isArray(B)){let X=F.groups;for(let G=0,J=X.length;G<J;G++){let W=X[G],Q=B[W.materialIndex];if(Q&&Q.visible){let ft=b(M,Q,R,P);M.onBeforeShadow(n,M,v,w,F,ft,W),n.renderBufferDirect(w,null,F,ft,M,W),M.onAfterShadow(n,M,v,w,F,ft,W)}}}else if(B.visible){let X=b(M,B,R,P);M.onBeforeShadow(n,M,v,w,F,X,null),n.renderBufferDirect(w,null,F,X,M,null),M.onAfterShadow(n,M,v,w,F,X,null)}}let L=M.children;for(let F=0,B=L.length;F<B;F++)_(L[F],v,w,R,A,P)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let R=c[w],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Dx(n,t){function e(){let I=!1,q=new ue,tt=null,it=new ue(0,0,0,0);return{setMask:function(dt){tt!==dt&&!I&&(n.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){I=dt},setClear:function(dt,gt,kt,et,Yt){Yt===!0&&(dt*=et,gt*=et,kt*=et),q.set(dt,gt,kt,et),it.equals(q)===!1&&(n.clearColor(dt,gt,kt,et),it.copy(q))},reset:function(){I=!1,tt=null,it.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,tt=null,it=null,dt=null;return{setReversed:function(gt){if(q!==gt){let kt=t.get("EXT_clip_control");gt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=gt;let et=dt;dt=null,this.setClear(et)}},getReversed:function(){return q},setTest:function(gt){gt?mt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(gt){tt!==gt&&!I&&(n.depthMask(gt),tt=gt)},setFunc:function(gt){if(q&&(gt=pf[gt]),it!==gt){switch(gt){case Wa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Xa:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case Za:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=gt}},setLocked:function(gt){I=gt},setClear:function(gt){dt!==gt&&(dt=gt,q&&(gt=1-gt),n.clearDepth(gt))},reset:function(){I=!1,tt=null,it=null,dt=null,q=!1}}}function s(){let I=!1,q=null,tt=null,it=null,dt=null,gt=null,kt=null,et=null,Yt=null;return{setTest:function(Pt){I||(Pt?mt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!I&&(n.stencilMask(Pt),q=Pt)},setFunc:function(Pt,xt,Zt){(tt!==Pt||it!==xt||dt!==Zt)&&(n.stencilFunc(Pt,xt,Zt),tt=Pt,it=xt,dt=Zt)},setOp:function(Pt,xt,Zt){(gt!==Pt||kt!==xt||et!==Zt)&&(n.stencilOp(Pt,xt,Zt),gt=Pt,kt=xt,et=Zt)},setLocked:function(Pt){I=Pt},setClear:function(Pt){Yt!==Pt&&(n.clearStencil(Pt),Yt=Pt)},reset:function(){I=!1,q=null,tt=null,it=null,dt=null,gt=null,kt=null,et=null,Yt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,_=null,T=null,M=null,v=null,w=new Xt(0,0,0),R=0,A=!1,P=null,N=null,L=null,F=null,B=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=J>=2);let Q=null,ft={},_t=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),Z=new ue().fromArray(_t),at=new ue().fromArray(Qt);function bt(I,q,tt,it){let dt=new Uint8Array(4),gt=n.createTexture();n.bindTexture(I,gt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<tt;kt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(q+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return gt}let It={};It[n.TEXTURE_2D]=bt(n.TEXTURE_2D,n.TEXTURE_2D,1),It[n.TEXTURE_CUBE_MAP]=bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[n.TEXTURE_2D_ARRAY]=bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),It[n.TEXTURE_3D]=bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(Hs),Ee(!1),He(Sc),mt(n.CULL_FACE),se(ps);function mt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Wt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Lt(I,q){return I===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===q&&f[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),f[n.DRAW_FRAMEBUFFER]=q,f[n.READ_FRAMEBUFFER]=q,!0):f[I]===q?!1:(n.bindFramebuffer(I,q),f[I]=q,!0)}function Rt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),f[I]||null}function $t(I,q){let tt=p,it=!1;if(I){tt=d.get(q),tt===void 0&&(tt=[],d.set(q,tt));let dt=I.textures;if(tt.length!==dt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,kt=dt.length;gt<kt;gt++)tt[gt]=n.COLOR_ATTACHMENT0+gt;tt.length=dt.length,it=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,it=!0);it&&n.drawBuffers(tt)}function le(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Gt={[ms]:n.FUNC_ADD,[Uu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};Gt[ku]=n.MIN,Gt[Ou]=n.MAX;let Te={[zu]:n.ZERO,[Bu]:n.ONE,[Hu]:n.SRC_COLOR,[Ec]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[qu]:n.DST_COLOR,[Vu]:n.DST_ALPHA,[Gu]:n.ONE_MINUS_SRC_COLOR,[Ac]:n.ONE_MINUS_SRC_ALPHA,[Xu]:n.ONE_MINUS_DST_COLOR,[Wu]:n.ONE_MINUS_DST_ALPHA,[Yu]:n.CONSTANT_COLOR,[Zu]:n.ONE_MINUS_CONSTANT_COLOR,[Ku]:n.CONSTANT_ALPHA,[Ju]:n.ONE_MINUS_CONSTANT_ALPHA};function se(I,q,tt,it,dt,gt,kt,et,Yt,Pt){if(I===ps){m===!0&&(Wt(n.BLEND),m=!1);return}if(m===!1&&(mt(n.BLEND),m=!0),I!==Nu){if(I!==g||Pt!==A){if((y!==ms||T!==ms)&&(n.blendEquation(n.FUNC_ADD),y=ms,T=ms),Pt)switch(I){case qn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ot("WebGLState: Invalid blending: ",I);break}else switch(I){case qn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",I);break}b=null,_=null,M=null,v=null,w.set(0,0,0),R=0,g=I,A=Pt}return}dt=dt||q,gt=gt||tt,kt=kt||it,(q!==y||dt!==T)&&(n.blendEquationSeparate(Gt[q],Gt[dt]),y=q,T=dt),(tt!==b||it!==_||gt!==M||kt!==v)&&(n.blendFuncSeparate(Te[tt],Te[it],Te[gt],Te[kt]),b=tt,_=it,M=gt,v=kt),(et.equals(w)===!1||Yt!==R)&&(n.blendColor(et.r,et.g,et.b,Yt),w.copy(et),R=Yt),g=I,A=!1}function Be(I,q){I.side===ge?Wt(n.CULL_FACE):mt(n.CULL_FACE);let tt=I.side===Ye;q&&(tt=!tt),Ee(tt),I.blending===qn&&I.transparent===!1?se(ps):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let it=I.stencilWrite;o.setTest(it),it&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),si(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function He(I){I!==Iu?(mt(n.CULL_FACE),I!==N&&(I===Sc?n.cullFace(n.BACK):I===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),N=I}function Ae(I){I!==L&&(G&&n.lineWidth(I),L=I)}function si(I,q,tt){I?(mt(n.POLYGON_OFFSET_FILL),(F!==q||B!==tt)&&(F=q,B=tt,a.getReversed()&&(q=-q,tt=-tt),n.polygonOffset(q,tt))):Wt(n.POLYGON_OFFSET_FILL)}function ri(I){I?mt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function Ni(I){I===void 0&&(I=n.TEXTURE0+X-1),Q!==I&&(n.activeTexture(I),Q=I)}function k(I,q,tt){tt===void 0&&(Q===null?tt=n.TEXTURE0+X-1:tt=Q);let it=ft[tt];it===void 0&&(it={type:void 0,texture:void 0},ft[tt]=it),(it.type!==I||it.texture!==q)&&(Q!==tt&&(n.activeTexture(tt),Q=tt),n.bindTexture(I,q||It[I]),it.type=I,it.texture=q)}function Ui(){let I=ft[Q];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Le(){try{n.compressedTexImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function De(){try{n.compressedTexImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function ot(){try{n.texSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function We(){try{n.texSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function O(){try{n.texImage2D(...arguments)}catch(I){Ot("WebGLState:",I)}}function j(){try{n.texImage3D(...arguments)}catch(I){Ot("WebGLState:",I)}}function K(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function st(I,q){u[I]!==q&&(n.pixelStorei(I,q),u[I]=q)}function lt(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function $(I){at.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),at.copy(I))}function Y(I,q){let tt=c.get(q);tt===void 0&&(tt=new WeakMap,c.set(q,tt));let it=tt.get(I);it===void 0&&(it=n.getUniformBlockIndex(q,I.name),n.uniformBlockBinding(q,it,it),tt.set(I,it))}function rt(I,q,tt){let dt=c.get(q).get(I);l[dt]!==tt&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,tt),l[dt]=tt)}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ft={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,b=null,_=null,T=null,M=null,v=null,w=new Xt(0,0,0),R=0,A=!1,P=null,N=null,L=null,F=null,B=null,Z.set(0,0,n.canvas.width,n.canvas.height),at.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Wt,bindFramebuffer:Lt,getBoundFramebuffer:Rt,drawBuffers:$t,useProgram:le,setBlending:se,setMaterial:Be,setFlipSided:Ee,setCullFace:He,setLineWidth:Ae,setPolygonOffset:si,setScissorTest:ri,activeTexture:Ni,bindTexture:k,unbindTexture:Ui,compressedTexImage2D:Le,compressedTexImage3D:De,texImage2D:O,texImage3D:j,pixelStorei:st,getParameter:K,updateUBOMapping:Y,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:S,texSubImage2D:ot,texSubImage3D:We,compressedTexSubImage2D:Ft,compressedTexSubImage3D:qt,scissor:lt,viewport:$,reset:wt}}function Nx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return m?new OffscreenCanvas(C,S):br("canvas")}function y(C,S,O){let j=1,K=qt(C);if((K.width>O||K.height>O)&&(j=O/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(j*K.width),lt=Math.floor(j*K.height);f===void 0&&(f=g(st,lt));let $=S?g(st,lt):f;return $.width=st,$.height=lt,$.getContext("2d").drawImage(C,0,0,st,lt),Ut("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+lt+")."),$}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function b(C){return C.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,S,O,j,K,st=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;j&&(lt=t.get("EXT_texture_norm16"),lt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===n.RED&&(O===n.FLOAT&&($=n.R32F),O===n.HALF_FLOAT&&($=n.R16F),O===n.UNSIGNED_BYTE&&($=n.R8),O===n.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),O===n.SHORT&&lt&&($=lt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.R8UI),O===n.UNSIGNED_SHORT&&($=n.R16UI),O===n.UNSIGNED_INT&&($=n.R32UI),O===n.BYTE&&($=n.R8I),O===n.SHORT&&($=n.R16I),O===n.INT&&($=n.R32I)),S===n.RG&&(O===n.FLOAT&&($=n.RG32F),O===n.HALF_FLOAT&&($=n.RG16F),O===n.UNSIGNED_BYTE&&($=n.RG8),O===n.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),O===n.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RG8UI),O===n.UNSIGNED_SHORT&&($=n.RG16UI),O===n.UNSIGNED_INT&&($=n.RG32UI),O===n.BYTE&&($=n.RG8I),O===n.SHORT&&($=n.RG16I),O===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGB8UI),O===n.UNSIGNED_SHORT&&($=n.RGB16UI),O===n.UNSIGNED_INT&&($=n.RGB32UI),O===n.BYTE&&($=n.RGB8I),O===n.SHORT&&($=n.RGB16I),O===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGBA8UI),O===n.UNSIGNED_SHORT&&($=n.RGBA16UI),O===n.UNSIGNED_INT&&($=n.RGBA32UI),O===n.BYTE&&($=n.RGBA8I),O===n.SHORT&&($=n.RGBA16I),O===n.INT&&($=n.RGBA32I)),S===n.RGB&&(O===n.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),O===n.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),O===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let Y=st?yr:ie.getTransfer(K);O===n.FLOAT&&($=n.RGBA32F),O===n.HALF_FLOAT&&($=n.RGBA16F),O===n.UNSIGNED_BYTE&&($=Y===me?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),O===n.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),O===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(C,S){let O;return C?S===null||S===Ki||S===xs?O=n.DEPTH24_STENCIL8:S===Ci?O=n.DEPTH32F_STENCIL8:S===Zs&&(O=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ki||S===xs?O=n.DEPTH_COMPONENT24:S===Ci?O=n.DEPTH_COMPONENT32F:S===Zs&&(O=n.DEPTH_COMPONENT16),O}function w(C,S){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ue&&C.minFilter!==Xe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function A(C){let S=i.get(C).__ref;S!==void 0&&(p.delete(S),x.unregister(S))}function P(C){L(C.target)}function N(C){F(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),X(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",N),A(C),J(C)}function B(){for(let C of p){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):L(S))}p.clear(),u.clear()}function X(C){let S=i.get(C);if(S.__webglInit===void 0)return;let O=C.source,j=d.get(O);if(j){let K=j[S.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(C),Object.keys(j).length===0&&d.delete(O)}i.remove(C)}function G(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let O=C.source,j=d.get(O);delete j[S.__cacheKey],a.memory.textures--}function J(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&L(O),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let st=0;st<S.__webglFramebuffer[K].length;st++)n.deleteFramebuffer(S.__webglFramebuffer[K][st]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=C.textures;for(let K=0,st=j.length;K<st;K++){let lt=i.get(j[K]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(j[K])}i.remove(C)}let W=0;function Q(){W=0}function ft(){return W}function _t(C){W=C}function Qt(){let C=W;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function at(C,S){let O=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let j=C.image;if(j===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{se(O,C,S);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+S)}function bt(C,S){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){se(O,C,S);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+S)}function It(C,S){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){se(O,C,S);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+S)}function mt(C,S){let O=i.get(C);if(C.version>0&&O.__version!==C.version){Be(O,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+S)}let Wt={[Gs]:n.REPEAT,[nn]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},Lt={[Ue]:n.NEAREST,[Co]:n.NEAREST_MIPMAP_NEAREST,[kc]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[tf]:n.LINEAR_MIPMAP_NEAREST,[gs]:n.LINEAR_MIPMAP_LINEAR},Rt={[rf]:n.NEVER,[Zc]:n.ALWAYS,[af]:n.LESS,[$c]:n.LEQUAL,[of]:n.EQUAL,[Yc]:n.GEQUAL,[lf]:n.GREATER,[cf]:n.NOTEQUAL};function $t(C,S){let O=S.magFilter,j=S.minFilter;if(S.type===Ci&&S.format!==rn&&S.format!==fn&&t.has("OES_texture_float_linear")===!1&&((O!==Ue||j!==Ue&&j!==Co)&&sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Ue,j=j!==Ue&&j!==Xe&&S.mipmaps.length>0?Co:Ue),n.texParameteri(C,n.TEXTURE_WRAP_S,Wt[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Wt[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Wt[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Lt[O]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Lt[j]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==kc&&S.minFilter!==gs||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function le(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",P),R(S));let j=S.source,K=d.get(j);K===void 0&&(K={},d.set(j,K));let st=Z(S);if(st!==C.__cacheKey){K[st]===void 0&&(K[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[st].usedTimes++;let lt=K[C.__cacheKey];lt!==void 0&&(K[C.__cacheKey].usedTimes--,lt.usedTimes===0&&G(S)),C.__cacheKey=st,C.__webglTexture=K[st].texture}return O}function Gt(C,S,O){return Math.floor(Math.floor(C/O)/S)}function Te(C,S,O,j){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,O,j,S.data);else{st.sort((wt,I)=>wt.start-I.start);let lt=0;for(let wt=1;wt<st.length;wt++){let I=st[lt],q=st[wt],tt=I.start+I.count,it=Gt(q.start,S.width,4),dt=Gt(I.start,S.width,4);q.start<=tt+1&&it===dt&&Gt(q.start+q.count-1,S.width,4)===it?I.count=Math.max(I.count,q.start+q.count-I.start):(++lt,st[lt]=q)}st.length=lt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Y=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let wt=0,I=st.length;wt<I;wt++){let q=st[wt],tt=Math.floor(q.start/4),it=Math.ceil(q.count/4),dt=tt%S.width,gt=Math.floor(tt/S.width),kt=it,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,dt,gt,kt,et,O,j,S.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function se(C,S,O){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let K=le(C,S),st=S.source;e.bindTexture(j,C.__webglTexture,n.TEXTURE0+O);let lt=i.get(st);if(st.version!==lt.__version||K===!0){if(e.activeTexture(n.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let et=ie.getPrimaries(ie.workingColorSpace),Yt=S.colorSpace===Cn?null:ie.getPrimaries(S.colorSpace),Pt=S.colorSpace===Cn||et===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=y(S.image,!1,s.maxTextureSize);Y=Ft(S,Y);let rt=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),I=M(S.internalFormat,rt,wt,S.normalized,S.colorSpace,S.isVideoTexture);$t(j,S);let q,tt=S.mipmaps,it=S.isVideoTexture!==!0,dt=lt.__version===void 0||K===!0,gt=st.dataReady,kt=w(S,Y);if(S.isDepthTexture)I=v(S.format===fn,S.type),dt&&(it?e.texStorage2D(n.TEXTURE_2D,1,I,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,I,Y.width,Y.height,0,rt,wt,null));else if(S.isDataTexture)if(tt.length>0){it&&dt&&e.texStorage2D(n.TEXTURE_2D,kt,I,tt[0].width,tt[0].height);for(let et=0,Yt=tt.length;et<Yt;et++)q=tt[et],it?gt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,wt,q.data):e.texImage2D(n.TEXTURE_2D,et,I,q.width,q.height,0,rt,wt,q.data);S.generateMipmaps=!1}else it?(dt&&e.texStorage2D(n.TEXTURE_2D,kt,I,Y.width,Y.height),gt&&Te(S,Y,rt,wt)):e.texImage2D(n.TEXTURE_2D,0,I,Y.width,Y.height,0,rt,wt,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,tt[0].width,tt[0].height,Y.depth);for(let et=0,Yt=tt.length;et<Yt;et++)if(q=tt[et],S.format!==Ii)if(rt!==null)if(it){if(gt)if(S.layerUpdates.size>0){let Pt=sh(q.width,q.height,S.format,S.type);for(let xt of S.layerUpdates){let Zt=q.data.subarray(xt*Pt/q.data.BYTES_PER_ELEMENT,(xt+1)*Pt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,xt,q.width,q.height,1,rt,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Y.depth,rt,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,I,q.width,q.height,Y.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,q.width,q.height,Y.depth,rt,wt,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,I,q.width,q.height,Y.depth,0,rt,wt,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{it&&dt&&e.texStorage2D(n.TEXTURE_2D,kt,I,tt[0].width,tt[0].height);for(let et=0,Yt=tt.length;et<Yt;et++)q=tt[et],S.format!==Ii?rt!==null?it?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,q.data):e.compressedTexImage2D(n.TEXTURE_2D,et,I,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?gt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,q.width,q.height,rt,wt,q.data):e.texImage2D(n.TEXTURE_2D,et,I,q.width,q.height,0,rt,wt,q.data)}else if(S.isDataArrayTexture)if(it){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,Y.width,Y.height,Y.depth),gt)if(S.layerUpdates.size>0){let et=sh(Y.width,Y.height,S.format,S.type);for(let Yt of S.layerUpdates){let Pt=Y.data.subarray(Yt*et/Y.data.BYTES_PER_ELEMENT,(Yt+1)*et/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Yt,Y.width,Y.height,1,rt,wt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,rt,wt,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,rt,wt,Y.data);else if(S.isData3DTexture)it?(dt&&e.texStorage3D(n.TEXTURE_3D,kt,I,Y.width,Y.height,Y.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,rt,wt,Y.data)):e.texImage3D(n.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,rt,wt,Y.data);else if(S.isFramebufferTexture){if(dt)if(it)e.texStorage2D(n.TEXTURE_2D,kt,I,Y.width,Y.height);else{let et=Y.width,Yt=Y.height;for(let Pt=0;Pt<kt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,et,Yt,0,rt,wt,null),et>>=1,Yt>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==et){et.appendChild(Y),u.add(S),et.onpaint=Zt=>{let Ge=Zt.changedElements;for(let Vi of u)Ge.includes(Vi.image)&&(Vi.needsUpdate=!0)},et.requestPaint();return}let Yt;try{Yt=et.getElementImageDefaultSize(Y)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;et.requestPaint();return}let Pt=Math.ceil(Yt.width),xt=Math.ceil(Yt.height);if(Pt===0||xt===0)return;(dt||C.__width!==Pt||C.__height!==xt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,xt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Pt,C.__height=xt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Y,{width:Pt,height:xt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(tt.length>0){if(it&&dt){let et=qt(tt[0]);e.texStorage2D(n.TEXTURE_2D,kt,I,et.width,et.height)}for(let et=0,Yt=tt.length;et<Yt;et++)q=tt[et],it?gt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,rt,wt,q):e.texImage2D(n.TEXTURE_2D,et,I,rt,wt,q);S.generateMipmaps=!1}else if(it){if(dt){let et=qt(Y);e.texStorage2D(n.TEXTURE_2D,kt,I,et.width,et.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,wt,Y)}else e.texImage2D(n.TEXTURE_2D,0,I,rt,wt,Y);b(S)&&S.mipmapsAutoUpdate===!0&&_(j),lt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Be(C,S,O){if(S.image.length!==6)return;let j=le(C,S),K=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);let st=i.get(K);if(K.version!==st.__version||j===!0){e.activeTexture(n.TEXTURE0+O);let lt=ie.getPrimaries(ie.workingColorSpace),$=S.colorSpace===Cn?null:ie.getPrimaries(S.colorSpace),Y=S.colorSpace===Cn||lt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let rt=S.isCompressedTexture||S.image[0].isCompressedTexture,wt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let xt=0;xt<6;xt++)!rt&&!wt?I[xt]=y(S.image[xt],!0,s.maxCubemapSize):I[xt]=wt?S.image[xt].image:S.image[xt],I[xt]=Ft(S,I[xt]);let q=I[0],tt=r.convert(S.format,S.colorSpace),it=r.convert(S.type),dt=M(S.internalFormat,tt,it,S.normalized,S.colorSpace),gt=S.isVideoTexture!==!0,kt=st.__version===void 0||j===!0,et=K.dataReady,Yt=w(S,q);$t(n.TEXTURE_CUBE_MAP,S);let Pt;if(S.isDepthTexture){if(dt=v(S.format===fn,S.type),kt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let xt=0;xt<6;xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,q.width,q.height,0,tt,it,null)}else if(rt){gt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,dt,q.width,q.height);for(let xt=0;xt<6;xt++){Pt=I[xt].mipmaps;for(let Zt=0;Zt<Pt.length;Zt++){let Ge=Pt[Zt];S.format!==Ii?tt!==null?gt?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,Ge.width,Ge.height,tt,Ge.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,dt,Ge.width,Ge.height,0,Ge.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,0,0,Ge.width,Ge.height,tt,it,Ge.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt,dt,Ge.width,Ge.height,0,tt,it,Ge.data)}}}else{if(Pt=S.mipmaps,gt&&kt){Pt.length>0&&Yt++;let xt=qt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Yt,dt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){gt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,I[xt].width,I[xt].height,tt,it,I[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,I[xt].width,I[xt].height,0,tt,it,I[xt].data);for(let Zt=0;Zt<Pt.length;Zt++){let Vi=Pt[Zt].image[xt].image;gt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,Vi.width,Vi.height,tt,it,Vi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,dt,Vi.width,Vi.height,0,tt,it,Vi.data)}}else{gt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,tt,it,I[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,dt,tt,it,I[xt]);for(let Zt=0;Zt<Pt.length;Zt++){let Ge=Pt[Zt];gt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,0,0,tt,it,Ge.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt+1,dt,tt,it,Ge.image[xt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),st.__version=K.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ee(C,S,O,j,K,st){let lt=r.convert(O.format,O.colorSpace),$=r.convert(O.type),Y=M(O.internalFormat,lt,$,O.normalized,O.colorSpace),rt=i.get(S),wt=i.get(O);if(wt.__renderTarget=S,!rt.__hasExternalTextures){let I=Math.max(1,S.width>>st),q=Math.max(1,S.height>>st);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Y,I,q,S.depth,0,lt,$,null):e.texImage2D(K,st,Y,I,q,0,lt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,K,wt.__webglTexture,0,De(S)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,K,wt.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function He(C,S,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let j=S.depthTexture,K=j&&j.isDepthTexture?j.type:null,st=v(S.stencilBuffer,K),lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ot(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(S),st,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(S),st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,C)}else{let j=S.textures;for(let K=0;K<j.length;K++){let st=j[K],lt=r.convert(st.format,st.colorSpace),$=r.convert(st.type),Y=M(st.internalFormat,lt,$,st.normalized,st.colorSpace);ot(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(S),Y,S.width,S.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(S),Y,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Y,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(C,S,O){let j=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(S.depthTexture);K.__renderTarget=S;let st=j?S.depthTexture.image[0]:S.depthTexture.image;(!K.__webglTexture||st.width!==S.width||st.height!==S.height)&&(st.width=S.width,st.height=S.height,S.depthTexture.needsUpdate=!0),j?mt(S.depthTexture,0):at(S.depthTexture,0);let lt=K.__webglTexture,$=De(S),Y=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+O:n.TEXTURE_2D,rt=S.depthTexture.format===fn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===rn)ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Y,lt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Y,lt,0);else if(S.depthTexture.format===fn)ot(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,Y,lt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,rt,Y,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function si(C){let S=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let K=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),S.__depthDisposeCallback=K}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let j=0;j<6;j++)Ae(S.__webglFramebuffer[j],C,j);else C.texture.mipmaps.length>0?Ae(S.__webglFramebuffer[0],C,0):Ae(S.__webglFramebuffer,C,0);else if(O){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),He(S.__webglDepthbuffer[j],C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),He(S.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ri(C,S,O){let j=i.get(C);S!==void 0&&Ee(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&si(C)}function Ni(C){let S=C.texture,O=i.get(C),j=i.get(S);C.addEventListener("dispose",N),R(C);let K=C.textures,st=C.isWebGLCubeRenderTarget===!0,lt=K.length>1;if(lt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,a.memory.textures++),st){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let Y=0;Y<S.mipmaps.length;Y++)O.__webglFramebuffer[$][Y]=n.createFramebuffer()}else O.__webglFramebuffer[$]=n.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)O.__webglFramebuffer[$]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(lt)for(let $=0,Y=K.length;$<Y;$++){let rt=i.get(K[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let Y=K[$];O.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[$]);let rt=r.convert(Y.format,Y.colorSpace),wt=r.convert(Y.type),I=M(Y.internalFormat,rt,wt,Y.normalized,Y.colorSpace,C.isXRRenderTarget===!0),q=De(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,O.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),He(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),$t(n.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ee(O.__webglFramebuffer[$][Y],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else Ee(O.__webglFramebuffer[$],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(S)?_(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,Y=K.length;$<Y;$++){let rt=K[$],wt=i.get(rt),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,wt.__webglTexture),$t(I,rt),Ee(O.__webglFramebuffer,C,rt,n.COLOR_ATTACHMENT0+$,I,0),b(rt)&&_(I)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,j.__webglTexture),$t($,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ee(O.__webglFramebuffer[Y],C,S,n.COLOR_ATTACHMENT0,$,Y);else Ee(O.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,$,0);b(S)?_($):S.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&si(C)}function k(C){let S=C.textures;for(let O=0,j=S.length;O<j;O++){let K=S[O];if(b(K)&&K.mipmapsAutoUpdate===!0){let st=T(C),lt=i.get(K).__webglTexture;e.bindTexture(st,lt),_(st),e.unbindTexture()}}}let Ui=[];function Le(C){if(C.samples>0){if(ot(C)===!1){let S=C.textures,O=C.width,j=C.height,K=n.COLOR_BUFFER_BIT,st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=i.get(C),$=S.length>1;if($)for(let rt=0;rt<S.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<S.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let wt=i.get(S[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,wt,0)}n.blitFramebuffer(0,0,O,j,0,0,O,j,K,n.NEAREST),l===!0&&(Ui.length=0,Ui.push(n.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ui.push(st),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ui))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<S.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let wt=i.get(S[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function We(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Ft(C,S){let O=C.colorSpace,j=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==ls&&O!==Cn&&(ie.getTransfer(O)===me?(j!==Ii||K!==Ri)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",O)),S}function qt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=Q,this.getTextureUnits=ft,this.setTextureUnits=_t,this.setTexture2D=at,this.setTexture2DArray=bt,this.setTexture3D=It,this.setTextureCube=mt,this.rebindTextures=ri,this.setupRenderTarget=Ni,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=si,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ot,this.dispose=B}function Ux(n,t){function e(i,s=Cn){let r,a=ie.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Io)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oc)return n.BYTE;if(i===zc)return n.SHORT;if(i===Zs)return n.UNSIGNED_SHORT;if(i===Po)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Pi)return n.HALF_FLOAT;if(i===Gc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===Ii)return n.RGBA;if(i===rn)return n.DEPTH_COMPONENT;if(i===fn)return n.DEPTH_STENCIL;if(i===Do)return n.RED;if(i===No)return n.RED_INTEGER;if(i===Yn)return n.RG;if(i===Uo)return n.RG_INTEGER;if(i===Fo)return n.RGBA_INTEGER;if(i===Wr||i===qr||i===Xr||i===$r)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Oo||i===zo||i===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Go||i===Vo||i===Wo||i===qo||i===Yr||i===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ho||i===Go)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wo)return r.COMPRESSED_R11_EAC;if(i===qo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Yr)return r.COMPRESSED_RG11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===Yo||i===Zo||i===Ko||i===Jo||i===Qo||i===jo||i===tl||i===el||i===il||i===nl||i===sl||i===rl||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===ll||i===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===Zr||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:Fx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends an{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new yh,g={},y=e.getContextAttributes(),b=null,_=null,T=[],M=[],v=new pt,w=null,R=null,A=new pi;A.viewport=new ue;let P=new pi;P.viewport=new ue;let N=[A,P],L=new Ao,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let at=T[Z];return at===void 0&&(at=new qs,T[Z]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Z){let at=T[Z];return at===void 0&&(at=new qs,T[Z]=at),at.getGripSpace()},this.getHand=function(Z){let at=T[Z];return at===void 0&&(at=new qs,T[Z]=at),at.getHandSpace()};function X(Z){let at=M.indexOf(Z.inputSource);if(at===-1)return;let bt=T[at];bt!==void 0&&(bt.update(Z.inputSource,Z.frame,c||a),bt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let Z=0;Z<T.length;Z++){let at=M[Z];at!==null&&(M[Z]=null,T[Z].disconnect(at))}F=null,B=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),d=null,f=null,u=null,s=null,_=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,It=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=y.stencil?fn:rn,It=y.stencil?xs:Ki);let Wt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ti(f.textureWidth,f.textureHeight,{format:Ii,type:Ri,depthTexture:new En(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let bt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Ii,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let at=0;at<Z.removed.length;at++){let bt=Z.removed[at],It=M.indexOf(bt);It>=0&&(M[It]=null,T[It].disconnect(bt))}for(let at=0;at<Z.added.length;at++){let bt=Z.added[at],It=M.indexOf(bt);if(It===-1){for(let Wt=0;Wt<T.length;Wt++)if(Wt>=M.length){M.push(bt),It=Wt;break}else if(M[Wt]===null){M[Wt]=bt,It=Wt;break}if(It===-1)break}let mt=T[It];mt&&mt.connect(bt)}}function W(Z,at){at===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(at.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let at=Z.near,bt=Z.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(bt=m.depthFar)),L.near=P.near=A.near=at,L.far=P.far=A.far=bt,(F!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,B=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let It=Z.parent,mt=L.cameras;W(L,It);for(let Wt=0;Wt<mt.length;Wt++)W(mt[Wt],It);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),Q(Z,L,It)};function Q(Z,at,bt){bt===null?Z.matrix.copy(at.matrixWorld):(Z.matrix.copy(bt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(at.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(at.projectionMatrix),Z.projectionMatrixInverse.copy(at.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ja*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let ft=null;function _t(Z,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let It=!1;bt.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let Rt=0;Rt<bt.length;Rt++){let $t=bt[Rt],le=null;if(d!==null)le=d.getViewport($t);else{let Te=u.getViewSubImage(f,$t);le=Te.viewport,Rt===0&&(t.setRenderTargetTextures(_,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(_))}let Gt=N[Rt];Gt===void 0&&(Gt=new pi,Gt.layers.enable(Rt),Gt.viewport=new ue,N[Rt]=Gt),Gt.matrix.fromArray($t.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray($t.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(le.x,le.y,le.width,le.height),Rt===0&&(L.matrix.copy(Gt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Rt=u.getDepthInformation(bt[0]);Rt&&Rt.isValid&&Rt.texture&&m.init(Rt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<bt.length;Rt++){let $t=bt[Rt].camera;if($t){let le=g[$t];le||(le=new Pr,g[$t]=le);let Gt=u.getCameraImage($t);le.sourceTexture=Gt}}}}for(let bt=0;bt<T.length;bt++){let It=M[bt],mt=T[bt];It!==null&&mt!==void 0&&mt.update(It,at,c||a)}ft&&ft(Z,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let Qt=new Bf;Qt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){ft=Z},this.dispose=function(){}}},Ox=new re,Kf=new Vt;Kf.set(-1,0,0,0,1,0,0,0,1);function zx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,eh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ye&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ye&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),b=y.envMap,_=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bx(n,t,e,i){let s={},r={};function a(y,b){let _=b.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,b){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let b=n.createBuffer(),_=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,_,T),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,v=_.length;M<v;M++){let w=_[M];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],M,R,T);else h(w,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,b,_,T){if(f(y,b,_,T)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let w=0;for(let R=0;R<v.length;R++){let A=v[R],P=x(A,!0);u(A,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function u(y,b,_){typeof y=="number"||typeof y=="boolean"?b[_]=y:y.isMatrix3?(b[_]=y.elements[0],b[_+1]=y.elements[1],b[_+2]=y.elements[2],b[_+3]=0,b[_+4]=y.elements[3],b[_+5]=y.elements[4],b[_+6]=y.elements[5],b[_+7]=0,b[_+8]=y.elements[6],b[_+9]=y.elements[7],b[_+10]=y.elements[8],b[_+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-_),_):y.toArray(b,_)}function f(y,b,_,T){let M=y.value,v=b+"_"+_;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let w=T[v],R=!1;for(let A=0;A<M.length;A++)d(M[A],w,A)===!0&&(R=!0);return R}return d(M,T,v)}function d(y,b,_){if(b[_]===void 0)return typeof y=="number"||typeof y=="boolean"?b[_]=y:ArrayBuffer.isView(y)?b[_]=y.slice():b[_]=y.clone(),!0;{let T=b[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return b[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let b=y.uniforms,_=0,T=16;for(let v=0,w=b.length;v<w;v++){let R=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,P=R.length;A<P;A++){let N=R[A],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(b[v])||Array.isArray(N.value),B=_;for(let G=0,J=L.length;G<J;G++){let W=L[G],Q=x(W,F),ft=_%T,_t=ft%Q.boundary,Qt=ft+_t;_+=_t,Qt!==0&&T-Qt<Q.storage&&(_+=T-Qt),G===0&&(B=_),_+=Q.storage}let X=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new X((_-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let M=_%T;return M>0&&(_+=T-M),y.__size=_,y.__cache={},this}function x(y,b){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let b=y.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function Gx(){return dn===null&&(dn=new hs(Hx,16,16,Yn,Pi),dn.name="DFG_LUT",dn.minFilter=Xe,dn.magFilter=Xe,dn.wrapS=nn,dn.wrapT=nn,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var yl=class{constructor(t={}){let{canvas:e=uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ri}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Fo,Uo,No]),g=new Set([Ri,Ki,Zs,xs,Io,Lo]),y=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,L=null,F=null,B=null;this._outputColorSpace=wi;let X=0,G=0,J=null,W=-1,Q=null,ft=new ue,_t=new ue,Qt=null,Z=new Xt(0),at=0,bt=e.width,It=e.height,mt=1,Wt=null,Lt=null,Rt=new ue(0,0,bt,It),$t=new ue(0,0,bt,It),le=!1,Gt=new us,Te=new so,se=!1,Be=!1,Ee=new re,He=new D,Ae=new ue,si={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ri=!1;function Ni(){return J===null?mt:1}let k=i;function Ui(E,U){return e.getContext(E,U)}let Le,De,ot,We,Ft,qt,C,S,O,j,K,st,lt,$,Y,rt,wt,I,q,tt,it,dt,gt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let U="webgl2";if(k=Ui(U,E),k===null)throw Ui(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(E){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+E.message),E}function kt(){Le=new jg(k),Le.init(),it=new Ux(k,Le),De=new Gg(k,Le,t,it),ot=new Dx(k,Le),De.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),B=k.createFramebuffer(),We=new i1(k),Ft=new yx,qt=new Nx(k,Le,ot,Ft,De,it,We),C=new Qg(A),S=new e0(k),dt=new Bg(k,S),O=new t1(k,S,We,dt),j=new s1(k,O,S,dt,We),I=new n1(k,De,qt),Y=new Vg(Ft),K=new vx(A,C,Le,De,dt,Y),st=new zx(A,Ft),lt=new bx,$=new Ax(Le),wt=new zg(A,C,ot,j,p,l),rt=new Lx(A,j,De),gt=new Bx(k,We,De,ot),q=new Hg(k,Le,We),tt=new e1(k,Le,We),We.programs=K.programs,A.capabilities=De,A.extensions=Le,A.properties=Ft,A.renderLists=lt,A.shadowMap=rt,A.state=ot,A.info=We}x!==Ri&&(R=new a1(x,e.width,e.height,o,s,r));let et=new _h(A,k);this.xr=et,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(E){E===void 0||E===mt||(mt=E,this.setSize(bt,It,!1))},this.getSize=function(E){return E.set(bt,It)},this.setSize=function(E,U,V=!0){if(et.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=E,It=U,e.width=Math.floor(E*mt),e.height=Math.floor(U*mt),V===!0&&(e.style.width=E+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(bt*mt,It*mt).floor()},this.setDrawingBufferSize=function(E,U,V){bt=E,It=U,mt=V,e.width=Math.floor(E*V),e.height=Math.floor(U*V),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===Ri){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ft)},this.getViewport=function(E){return E.copy(Rt)},this.setViewport=function(E,U,V,z){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,U,V,z),ot.viewport(ft.copy(Rt).multiplyScalar(Ni()).round())},this.getScissor=function(E){return E.copy($t)},this.setScissor=function(E,U,V,z){E.isVector4?$t.set(E.x,E.y,E.z,E.w):$t.set(E,U,V,z),ot.scissor(_t.copy($t).multiplyScalar(Ni()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){ot.setScissorTest(le=E)},this.setOpaqueSort=function(E){Wt=E},this.setTransparentSort=function(E){Lt=E},this.getClearColor=function(E){return E.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,V=!0){let z=0;if(E){let H=!1;if(J!==null){let ct=J.texture.format;H=m.has(ct)}if(H){let ct=J.texture.type,Tt=g.has(ct),ht=wt.getClearColor(),yt=wt.getClearAlpha(),Dt=ht.r,zt=ht.g,ae=ht.b;Tt?(y[0]=Dt,y[1]=zt,y[2]=ae,y[3]=yt,k.clearBufferuiv(k.COLOR,0,y)):(b[0]=Dt,b[1]=zt,b[2]=ae,b[3]=yt,k.clearBufferiv(k.COLOR,0,b))}else z|=k.COLOR_BUFFER_BIT}U&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),R!==null&&R.dispose(),wt.dispose(),lt.dispose(),$.dispose(),qt.dispose(),Ft.dispose(),C.dispose(),j.dispose(),O.dispose(),dt.dispose(),gt.dispose(),K.dispose(),et.dispose(),et.removeEventListener("sessionstart",Xh),et.removeEventListener("sessionend",$h),ts.stop()};function Yt(E){E.preventDefault(),Qc("WebGLRenderer: Context Lost."),P=!0}function Pt(){Qc("WebGLRenderer: Context Restored."),P=!1;let E=We.autoReset,U=rt.enabled,V=rt.autoUpdate,z=rt.needsUpdate,H=rt.type;kt(),We.autoReset=E,rt.enabled=U,rt.autoUpdate=V,rt.needsUpdate=z,rt.type=H}function xt(E){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Zt(E){let U=E.target;U.removeEventListener("dispose",Zt),Ge(U)}function Ge(E){Vi(E),Ft.remove(E)}function Vi(E){let U=Ft.get(E).programs;U!==void 0&&(U.forEach(function(V){K.releaseProgram(V)}),(E.isShaderMaterial||E.isNodeMaterial)&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,V,z,H,ct){U===null&&(U=si);let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=tp(E,U,V,z,H);ot.setMaterial(z,Tt);let yt=V.index,Dt=1;if(z.wireframe===!0){if(yt=O.getWireframeAttribute(V),yt===void 0)return;Dt=2}let zt=V.drawRange,ae=V.attributes.position,Ct=zt.start*Dt,ee=(zt.start+zt.count)*Dt;ct!==null&&(Ct=Math.max(Ct,ct.start*Dt),ee=Math.min(ee,(ct.start+ct.count)*Dt)),yt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,yt.count)):ae!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,ae.count));let Fe=ee-Ct;if(Fe<0||Fe===1/0)return;dt.setup(H,z,ht,V,yt);let Re,ve=q;if(yt!==null&&(Re=S.get(yt),ve=tt,ve.setIndex(Re)),H.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*Ni()),ve.setMode(k.LINES)):ve.setMode(k.TRIANGLES);else if(H.isLine){let ai=z.linewidth;ai===void 0&&(ai=1),ot.setLineWidth(ai*Ni()),H.isLineSegments?ve.setMode(k.LINES):H.isLineLoop?ve.setMode(k.LINE_LOOP):ve.setMode(k.LINE_STRIP)}else H.isPoints?ve.setMode(k.POINTS):H.isSprite&&ve.setMode(k.TRIANGLES);if(H.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ai=H._multiDrawStarts,Et=H._multiDrawCounts,di=H._multiDrawCount,fe=yt?S.get(yt).bytesPerElement:1,es=Ft.get(z).currentProgram.getUniforms();for(let oi=0;oi<di;oi++)es.setValue(k,"_gl_DrawID",oi),ve.render(ai[oi]/fe,Et[oi])}else if(H.isInstancedMesh)ve.renderInstances(Ct,Fe,H.count);else if(V.isInstancedBufferGeometry){let ai=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,ai);ve.renderInstances(Ct,Fe,Et)}else ve.render(Ct,Fe)};function qh(E,U,V,z){N!==null&&E.isNodeMaterial&&N.setObject(z,E),se===!0&&Y.setState(E,V,!1),E.transparent===!0&&E.side===ge&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,cr(E,U,z),E.side=hn,E.needsUpdate=!0,cr(E,U,z),E.side=ge):cr(E,U,z)}this.compile=function(E,U,V=null){V===null&&(V=E),N!==null&&N.renderStart(E,U,V),M=$.get(V),M.init(U),w.push(M),V.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),E!==V&&E.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Be=this.localClippingEnabled,se=Y.init(this.clippingPlanes,Be),se===!0&&Y.setGlobalState(this.clippingPlanes,U),N!==null&&rt.render(M.state.shadowsArray,V,U);let z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let Tt=0;Tt<ct.length;Tt++){let ht=ct[Tt];qh(ht,V,U,H),z.add(ht)}else qh(ct,V,U,H),z.add(ct)}),M=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(E,U,V=null){let z=this.compile(E,U,V);return new Promise(H=>{function ct(){if(z.forEach(function(Tt){let yt=Ft.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&z.delete(Tt)}),z.size===0){H(E);return}setTimeout(ct,10)}Le.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Vl=null;function Qd(E){Vl&&Vl(E)}function Xh(){ts.stop()}function $h(){ts.start()}let ts=new Bf;ts.setAnimationLoop(Qd),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(E){Vl=E,et.setAnimationLoop(E),E===null?ts.stop():ts.start()},et.addEventListener("sessionstart",Xh),et.addEventListener("sessionend",$h),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,U);let V=et.enabled===!0&&et.isPresenting===!0,z=R!==null&&(J===null||V)&&R.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(U),U=et.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,U,J),M=$.get(E,w.length),M.init(U),M.state.textureUnits=qt.getTextureUnits(),w.push(M),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Te.setFromArrayCamera(U):Gt.setFromProjectionMatrix(Ee,ki,U.reversedDepth),Be=this.localClippingEnabled,se=Y.init(this.clippingPlanes,Be),T=lt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Wl(Tt,U,-1/0,A.sortObjects)}Wl(E,U,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(Wt,Lt),ri=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ri&&wt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),se===!0&&Y.beginShadows();let H=M.state.shadowsArray;if(rt.render(H,E,U),se===!0&&Y.endShadows(),(z&&R.hasRenderPass())===!1){let Tt=T.opaque,ht=T.transmissive;if(M.setupLights(),U.isArrayCamera){let yt=U.cameras;if(ht.length>0)for(let Dt=0,zt=yt.length;Dt<zt;Dt++){let ae=yt[Dt];Zh(Tt,ht,E,ae)}ri&&wt.render(E);for(let Dt=0,zt=yt.length;Dt<zt;Dt++){let ae=yt[Dt];Yh(T,E,ae,ae.viewport)}}else ht.length>0&&Zh(Tt,ht,E,U),ri&&wt.render(E),Yh(T,E,U)}J!==null&&G===0&&(qt.updateMultisampleRenderTarget(J),qt.updateRenderTargetMipmap(J)),z&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,U),dt.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(M=w[w.length-1],qt.setTextureUnits(M.state.textureUnits),se===!0&&Y.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function Wl(E,U,V,z){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Tt=U.isArrayCamera?Te:Gt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){z&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);let ht=j.update(E),yt=E.material;yt.visible&&T.push(E,ht,yt,V,Ae.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Tt=U.isArrayCamera?Te:Gt;if(!E.frustumCulled||E.intersectsFrustum(Tt)){let ht=j.update(E),yt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ae.copy(ht.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(yt)){let Dt=ht.groups;for(let zt=0,ae=Dt.length;zt<ae;zt++){let Ct=Dt[zt],ee=yt[Ct.materialIndex];ee&&ee.visible&&T.push(E,ht,ee,V,Ae.z,Ct,U)}}else yt.visible&&T.push(E,ht,yt,V,Ae.z,null,U)}}}let ct=E.children;for(let Tt=0,ht=ct.length;Tt<ht;Tt++)Wl(ct[Tt],U,V,z)}function Yh(E,U,V,z){let{opaque:H,transmissive:ct,transparent:Tt}=E;M.setupLightsView(V),se===!0&&Y.setGlobalState(A.clippingPlanes,V),z&&ot.viewport(ft.copy(z)),H.length>0&&pa(H,U,V),ct.length>0&&pa(ct,U,V),Tt.length>0&&pa(Tt,U,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Zh(E,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ct=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Ti(1,1,{generateMipmaps:!0,type:Ct?Pi:Ri,minFilter:gs,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ie.workingColorSpace})}let ct=M.state.transmissionRenderTarget[z.id],Tt=z.viewport||ft;ct.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),yt=A.getActiveCubeFace(),Dt=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(Z),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),ri&&wt.render(V);let zt=A.toneMapping;A.toneMapping=un;let ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),se===!0&&Y.setGlobalState(A.clippingPlanes,z),pa(E,V,z),qt.updateMultisampleRenderTarget(ct),qt.updateRenderTargetMipmap(ct),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Fe=U.length;ee<Fe;ee++){let Re=U[ee],{object:ve,geometry:ai,material:Et,group:di}=Re;if(Et.side===ge&&ve.layers.test(z.layers)){let fe=Et.side;Et.side=Ye,Et.needsUpdate=!0,Kh(ve,V,z,ai,Et,di),Et.side=fe,Et.needsUpdate=!0,Ct=!0}}Ct===!0&&(qt.updateMultisampleRenderTarget(ct),qt.updateRenderTargetMipmap(ct))}A.setRenderTarget(ht,yt,Dt),A.setClearColor(Z,at),ae!==void 0&&(z.viewport=ae),A.toneMapping=zt}function pa(E,U,V){let z=U.isScene===!0?U.overrideMaterial:null;for(let H=0,ct=E.length;H<ct;H++){let Tt=E[H],{object:ht,geometry:yt,group:Dt}=Tt,zt=Tt.material;zt.allowOverride===!0&&z!==null&&(zt=z),ht.layers.test(V.layers)&&Kh(ht,U,V,yt,zt,Dt)}}function Kh(E,U,V,z,H,ct){N!==null&&H.isNodeMaterial&&N.setObject(E,H),E.onBeforeRender(A,U,V,z,H,ct),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(A,U,V,z,E,ct),H.transparent===!0&&H.side===ge&&H.forceSinglePass===!1?(H.side=Ye,H.needsUpdate=!0,A.renderBufferDirect(V,U,z,H,E,ct),H.side=hn,H.needsUpdate=!0,A.renderBufferDirect(V,U,z,H,E,ct),H.side=ge):A.renderBufferDirect(V,U,z,H,E,ct),E.onAfterRender(A,U,V,z,H,ct)}function Jh(E){let U=0;for(let V of E)V.texture!==null&&U++;return U}function cr(E,U,V){U.isScene!==!0&&(U=si);let z=Ft.get(E),H=M.state.lights,ct=M.state.shadowsArray,Tt=H.state.version,ht=K.getParameters(E,H.state,ct,U,V,M.state.lightProbeGridArray),yt=K.getProgramCacheKey(ht),Dt=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=C.get(E.envMap||z.environment,zt),z.envMapRotation=z.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Dt===void 0&&(E.addEventListener("dispose",Zt),Dt=new Map,z.programs=Dt,z.programVariants=new Map);let ae=Dt.get(yt);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===Tt)return jh(E,ht),ae}else ht.uniforms=K.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,V,ht),E.onBeforeCompile(ht,A),ae=K.acquireProgram(ht,yt),Dt.set(yt,ae),z.uniforms=ht.uniforms;let Ct=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=Y.uniform),jh(E,ht),z.needsLights=ip(E),z.lightsStateVersion=Tt,z.needsLights&&(Ct.ambientLightColor.value=H.state.ambient,Ct.sunLights.value=H.state.sun,Ct.sunLightShadows.value=H.state.sunShadow,Ct.directionalLights.value=H.state.directional,Ct.directionalLightShadows.value=H.state.directionalShadow,Ct.spotLights.value=H.state.spot,Ct.spotLightShadows.value=H.state.spotShadow,Ct.rectAreaLights.value=H.state.rectArea,Ct.ltc_1.value=H.state.rectAreaLTC1,Ct.ltc_2.value=H.state.rectAreaLTC2,Ct.pointLights.value=H.state.point,Ct.pointLightShadows.value=H.state.pointShadow,Ct.hemisphereLights.value=H.state.hemi,Ct.sunShadowMatrix.value=H.state.sunShadowMatrix,Ct.sunShadowCascade.value=H.state.sunShadowCascade,Ct.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ct.spotLightMatrix.value=H.state.spotLightMatrix,Ct.spotLightMap.value=H.state.spotLightMap,Ct.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Jh(M.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function jd(E,U,V,z,H){let ct=Ft.get(E),Tt=ct.currentProgram.id+","+z+","+H,ht=ct.programVariants.get(Tt);return ht===void 0?(ht=cr(E,U,V),ct.programVariants.set(Tt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=H),ht}function Qh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Ks.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function jh(E,U){let V=Ft.get(E);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function tp(E,U,V,z,H){U.isScene!==!0&&(U=si),qt.resetTextureUnits();let ct=U.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ht=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ie.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Dt=C.get(z.envMap||Tt,yt),zt=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ae=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ct=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,Fe=!!V.morphAttributes.color,Re=un;z.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Re=A.toneMapping);let ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ai=ve!==void 0?ve.length:0,Et=Ft.get(z),di=M.state.lights;if(se===!0&&(Be===!0||E!==Q)){let Ce=E===Q&&z.id===W;Y.setState(z,E,Ce)}let fe=!1,es=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==di.state.version||H.isBatchedMesh&&Et.batching===!1||!H.isBatchedMesh&&Et.batching===!0||H.isBatchedMesh&&Et.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Et.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Et.instancing===!1||!H.isInstancedMesh&&Et.instancing===!0||H.isSkinnedMesh&&Et.skinning===!1||!H.isSkinnedMesh&&Et.skinning===!0||H.isInstancedMesh&&Et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Et.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Et.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Et.instancingMorph===!1&&H.morphTexture!==null||Et.envMap!==Dt||z.fog===!0&&Et.fog!==ct||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Y.numPlanes||Et.numIntersection!==Y.numIntersection)||Et.vertexAlphas!==zt||Et.vertexTangents!==ae||Et.morphTargets!==Ct||Et.morphNormals!==ee||Et.morphColors!==Fe||Et.morphTargetsCount!==ai||Et.numLightProbeGrids!==Jh(M.state.lightProbeGridArray)?fe=!0:(Et.outputColorSpace!==ht||Et.toneMapping!==Re)&&(es=!0):(fe=!0,Et.__version=z.version);let oi=Et.currentProgram;(fe===!0||es===!0)&&(oi=es===!0?jd(z,U,H,ht,Re):cr(z,U,H),N&&z.isNodeMaterial&&N.onUpdateProgram(z,oi,Et));let ma=!1,Nn=!1,is=!1,ce=oi.getUniforms(),je=Et.uniforms;if(ot.useProgram(oi.program)&&(ma=!0,Nn=!0,is=!0),z.id!==W&&(W=z.id,Nn=!0),ma||Q!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ce.setValue(k,"projectionMatrix",E.projectionMatrix),ce.setValue(k,"viewMatrix",E.matrixWorldInverse);let qe=ce.map.cameraPosition;qe!==void 0&&qe.setValue(k,He.setFromMatrixPosition(E.matrixWorld)),De.logarithmicDepthBuffer&&ce.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ce.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Nn=!0,is=!0)}if(Et.needsLights&&(di.state.sunShadowMap.length>0&&ce.setValue(k,"sunShadowMap",di.state.sunShadowMap,qt),di.state.directionalShadowMap.length>0&&ce.setValue(k,"directionalShadowMap",di.state.directionalShadowMap,qt),di.state.spotShadowMap.length>0&&ce.setValue(k,"spotShadowMap",di.state.spotShadowMap,qt),di.state.pointShadowMap.length>0&&ce.setValue(k,"pointShadowMap",di.state.pointShadowMap,qt)),H.isSkinnedMesh){ce.setOptional(k,H,"bindMatrix"),ce.setOptional(k,H,"bindMatrixInverse");let Ce=H.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ce.setValue(k,"boneTexture",Ce.boneTexture,qt))}H.isBatchedMesh&&(ce.setOptional(k,H,"batchingTexture"),ce.setValue(k,"batchingTexture",H._matricesTexture,qt),ce.setOptional(k,H,"batchingIdTexture"),ce.setValue(k,"batchingIdTexture",H._indirectTexture,qt),ce.setOptional(k,H,"batchingColorTexture"),H._colorsTexture!==null&&ce.setValue(k,"batchingColorTexture",H._colorsTexture,qt));let Wi=V.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&I.update(H,V,oi),(Nn||Et.receiveShadow!==H.receiveShadow)&&(Et.receiveShadow=H.receiveShadow,ce.setValue(k,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(je.envMapIntensity.value=U.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Gx()),Nn){if(ce.setValue(k,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&ep(je,is),ct&&z.fog===!0&&st.refreshFogUniforms(je,ct),st.refreshMaterialUniforms(je,z,mt,It,M.state.transmissionRenderTarget[E.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ce=_,qe=0;for(let ji of M.state.lightProbeGridArray)ji.texture!==null&&(Ce.textures[qe]=ji.texture,Ce.min[qe]=ji.boundingBox.min,Ce.max[qe]=ji.boundingBox.max,Ce.resolution[qe]=ji.resolution,Ce.intensity[qe]=ji.intensity,qe++);for(let ji in Ce)Ce[ji].length=qe;je.probesSH.value=Ce.textures,je.probesMin.value=Ce.min,je.probesMax.value=Ce.max,je.probesResolution.value=Ce.resolution,je.probesIntensity.value=Ce.intensity}Ks.upload(k,Qh(Et),je,qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ks.upload(k,Qh(Et),je,qt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ce.setValue(k,"center",H.center),ce.setValue(k,"modelViewMatrix",H.modelViewMatrix),ce.setValue(k,"normalMatrix",H.normalMatrix),ce.setValue(k,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ce=z.uniformsGroups;for(let qe=0,ji=Ce.length;qe<ji;qe++){let eu=Ce[qe];gt.update(eu,oi),gt.bind(eu,oi)}}return oi}function ep(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,U,V){let z=Ft.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ft.get(E.texture).__webglTexture=U,Ft.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let V=Ft.get(E);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,V=0){J=E,X=U,G=V;let z=null,H=!1,ct=!1;if(E){let ht=Ft.get(E);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(k.FRAMEBUFFER,ht.__webglFramebuffer),ft.copy(E.viewport),_t.copy(E.scissor),Qt=E.scissorTest,ot.viewport(ft),ot.scissor(_t),ot.setScissorTest(Qt),W=-1;return}else if(ht.__webglFramebuffer===void 0)qt.setupRenderTarget(E);else if(ht.__hasExternalTextures)qt.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Ft.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(E)}}let yt=E.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Dt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Dt[U])?z=Dt[U][V]:z=Dt[U],H=!0):E.samples>0&&qt.useMultisampledRTT(E)===!1?z=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(Dt)?z=Dt[V]:z=Dt,ft.copy(E.viewport),_t.copy(E.scissor),Qt=E.scissorTest}else ft.copy(Rt).multiplyScalar(mt).round(),_t.copy($t).multiplyScalar(mt).round(),Qt=le;if(V!==0&&(z=L),ot.bindFramebuffer(k.FRAMEBUFFER,z)&&ot.drawBuffers(E,z),ot.viewport(ft),ot.scissor(_t),ot.setScissorTest(Qt),H){let ht=Ft.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ht.__webglTexture,V)}else if(ct){let ht=U;for(let yt=0;yt<E.textures.length;yt++){let Dt=Ft.get(E.textures[yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+yt,Dt.__webglTexture,V,ht)}}else if(E!==null&&V!==0){let ht=Ft.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ht.__webglTexture,V)}W=-1};function tu(E){let U=Ft.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=De.textureFormatReadable(E.format),U.__typeReadable=De.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,V,z,H,ct,Tt,ht=0){if(!(E&&E.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Dt=ot.getBoundFramebuffer(k.READ_FRAMEBUFFER);ot.bindFramebuffer(k.READ_FRAMEBUFFER,yt);try{let zt=E.textures[ht],ae=zt.format,Ct=zt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht);let ee=tu(zt);if(ee.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-z&&V>=0&&V<=E.height-H&&k.readPixels(U,V,z,H,it.convert(ae),it.convert(Ct),ct)}finally{ot.bindFramebuffer(k.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,U,V,z,H,ct,Tt,ht=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(U>=0&&U<=E.width-z&&V>=0&&V<=E.height-H){let Dt=ot.getBoundFramebuffer(k.READ_FRAMEBUFFER);ot.bindFramebuffer(k.READ_FRAMEBUFFER,yt);let zt=E.textures[ht],ae=zt.format,Ct=zt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ht);let ee=tu(zt);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.bufferData(k.PIXEL_PACK_BUFFER,ct.byteLength,k.STREAM_READ),k.readPixels(U,V,z,H,it.convert(ae),it.convert(Ct),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(k.READ_FRAMEBUFFER,Dt);let Re=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await df(k,Re,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ct),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Fe),k.deleteSync(Re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,V=0){let z=Math.pow(2,-V),H=Math.floor(E.image.width*z),ct=Math.floor(E.image.height*z),Tt=U!==null?U.x:0,ht=U!==null?U.y:0;qt.setTexture2D(E,0),ot.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,Tt,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(E,U,V=null,z=null,H=0,ct=0){let Tt,ht,yt,Dt,zt,ae,Ct,ee,Fe,Re=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(V!==null)Tt=V.max.x-V.min.x,ht=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,zt=V.min.y,ae=V.isBox3?V.min.z:0;else{let ce=Math.pow(2,-H);Tt=Math.floor(E.width*ce),ht=Math.floor(E.height*ce),E.isDataArrayTexture?yt=Re.depth:E.isData3DTexture?yt=Math.floor(Re.depth*ce):yt=1,Dt=0,zt=0,ae=0}z!==null?(Ct=z.x,ee=z.y,Fe=z.z):(Ct=0,ee=0,Fe=0);let ve=it.convert(U.format),ai=it.convert(U.type),Et;U.isData3DTexture?(qt.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Et=k.TEXTURE_2D),ot.activeTexture(k.TEXTURE0),ot.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),ot.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ot.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let di=ot.getParameter(k.UNPACK_ROW_LENGTH),fe=ot.getParameter(k.UNPACK_IMAGE_HEIGHT),es=ot.getParameter(k.UNPACK_SKIP_PIXELS),oi=ot.getParameter(k.UNPACK_SKIP_ROWS),ma=ot.getParameter(k.UNPACK_SKIP_IMAGES);ot.pixelStorei(k.UNPACK_ROW_LENGTH,Re.width),ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re.height),ot.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),ot.pixelStorei(k.UNPACK_SKIP_ROWS,zt),ot.pixelStorei(k.UNPACK_SKIP_IMAGES,ae);let Nn=E.isDataArrayTexture||E.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let ce=Ft.get(E),je=Ft.get(U),Wi=Ft.get(ce.__renderTarget),Ce=Ft.get(je.__renderTarget);ot.bindFramebuffer(k.READ_FRAMEBUFFER,Wi.__webglFramebuffer),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let qe=0;qe<yt;qe++)Nn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,H,ae+qe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ft.get(U).__webglTexture,ct,Fe+qe)),k.blitFramebuffer(Dt,zt,Dt+Tt,zt+ht,Ct,ee,Ct+Tt,ee+ht,k.DEPTH_BUFFER_BIT,k.NEAREST);ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ft.has(E)){let ce=Ft.get(E),je=Ft.get(U);ot.bindFramebuffer(k.READ_FRAMEBUFFER,F),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Wi=0;Wi<yt;Wi++)Nn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.__webglTexture,H,ae+Wi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ce.__webglTexture,H),is?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,je.__webglTexture,ct,Fe+Wi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,je.__webglTexture,ct),H!==0?k.blitFramebuffer(Dt,zt,Dt+Tt,zt+ht,Ct,ee,Ct+Tt,ee+ht,k.COLOR_BUFFER_BIT,k.NEAREST):is?k.copyTexSubImage3D(Et,ct,Ct,ee,Fe+Wi,Dt,zt,Tt,ht):k.copyTexSubImage2D(Et,ct,Ct,ee,Dt,zt,Tt,ht);ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Et,ct,Ct,ee,Fe,Tt,ht,yt,ve,ai,Re.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ct,Ct,ee,Fe,Re.width,Re.height,yt,ve,Re.data):k.texSubImage3D(Et,ct,Ct,ee,Fe,Tt,ht,yt,ve,ai,Re):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ct,Ct,ee,Tt,ht,ve,ai,Re.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ct,Ct,ee,Re.width,Re.height,ve,Re.data):k.texSubImage2D(k.TEXTURE_2D,ct,Ct,ee,Tt,ht,ve,ai,Re);ot.pixelStorei(k.UNPACK_ROW_LENGTH,di),ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),ot.pixelStorei(k.UNPACK_SKIP_PIXELS,es),ot.pixelStorei(k.UNPACK_SKIP_ROWS,oi),ot.pixelStorei(k.UNPACK_SKIP_IMAGES,ma),ct===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),ot.unbindTexture()},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&qt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qt.setTextureCube(E,0):E.isData3DTexture?qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qt.setTexture2DArray(E,0):qt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){X=0,G=0,J=null,ot.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var _i=[{id:"sakura",name:"Sakura Fairway",jp:"\u685C",par:4,intro:"Petals drift over the stream. Gentle to the eye, cruel to the greedy.",spirit:{name:"Shibahime",title:"Turf Aspect",form:"sakura"},tee:[0,0],pin:[-9,322],bounds:{x0:-112,x1:118,d0:-42,d1:402},fairway:[[-1,96,13],[4,150,17],[12,205,18],[8,250,16],[-3,290,13]],green:[[-10,322,12],[-3,328,9],[-17,317,7]],greenTilt:[.012,.02],greenBumps:[[-16,326,7,.32],[0,318,6,-.18]],bunkers:[[[-17,214,5],[-21,221,4.4]],[[36,236,5],[33,243,3.6]],[[9,311,4.2],[12,317,3.4]],[[-30,327,4.6],[-28,334,3.2]]],water:{level:-.9,blobs:[[60,176,20],[52,196,15],[70,158,16]],paths:[[[54,200,5],[40,262,3.4],[14,271,3],[-20,266,3.2],[-52,276,3.6],[-108,268,5]]]},hills:[[-52,120,34,5],[44,100,28,4],[-48,220,30,4.5],[62,300,38,7],[-58,330,34,6],[4,356,26,3]],ob:50,rim:15,trees:["sakura","sakura","sakura","pine"],grow:"sakura",favours:["growth"],wind:{angle:1.2,speed:2.4},seed:11},{id:"cliff",name:"Cliffside Tempest",jp:"\u5D50",par:3,intro:"One shot over a hungry sea. The wind here has opinions.",spirit:{name:"Shibahime",title:"Storm Aspect",form:"storm"},tee:[0,0],pin:[9,150],bounds:{x0:-112,x1:118,d0:-62,d1:262},fairway:[[-30,112,7],[-25,128,9],[-14,139,8]],green:[[8,149,12],[1,143,8],[14,156,8]],greenTilt:[-.014,.024],greenBumps:[[2,154,7,.36],[15,146,6,-.16]],bunkers:[[[14,133.5,3.6],[8.5,131.6,3.1]],[[-8,158,3.6],[-6,164,3]],[[25,152,3]]],water:{level:0},land:[{blobs:[[0,-4,15],[-12,-24,26],[18,-30,28],[-46,-44,34],[50,-48,34]],h:22},{blobs:[[8,149,24],[-14,140,18],[-29,120,14],[4,170,17]],h:11},{blobs:[[64,206,12],[72,214,9]],h:15},{blobs:[[-66,96,7]],h:13},{blobs:[[58,96,6]],h:9},{blobs:[[-74,186,11]],h:19},{blobs:[[40,62,3.5]],h:6},{blobs:[[-34,60,3]],h:5}],hills:[[4,172,14,2.6],[-46,-46,26,8],[52,-50,26,7]],ob:400,rim:0,trees:["pine","pine","pine2"],grow:"sakura",favours:["gale","tempest"],wind:{angle:1.9,speed:5.4},seed:23,rainy:.25},{id:"neon",name:"Neon Shrine",jp:"\u96FB",par:5,intro:"Old gods, new voltage. Two canals guard the last gate.",spirit:{name:"Shibahime",title:"Voltage Aspect",form:"neon"},tee:[0,0],pin:[8,456],bounds:{x0:-118,x1:124,d0:-42,d1:540},fairway:[[-1,100,13],[-8,155,17],[-16,215,17],[-2,288,15],[22,335,17],[27,385,16],[18,418,11]],green:[[8,456,12],[16,461,9],[0,450,8]],greenTilt:[.018,.018],greenBumps:[[12,463,7,.38],[0,456,6,.2]],bunkers:[[[8,208,5],[12,215,4]],[[-38,222,5]],[[2,338,5],[-2,345,4]],[[44,372,4.6]],[[24,446,4.2],[28,452,3.4]],[[-12,462,4.2]]],water:{level:-1,blobs:[[-74,330,18],[-66,350,13]],paths:[[[-116,268,7],[-50,258,5.5],[-6,254,5],[40,246,5.5],[122,252,7]],[[-72,345,6],[-40,410,5],[-8,433,4],[26,434,4],[60,424,5],[122,432,7]]]},hills:[[-54,130,32,5],[50,150,34,6],[-60,200,30,5],[66,320,34,7],[-46,470,30,5],[58,480,34,6],[10,496,26,4]],ob:50,rim:17,trees:["neon","neon2","neon","bamboo"],grow:"neon",favours:["warp","gale"],wind:{angle:-1,speed:3.6},seed:37,night:!0},{id:"maple",name:"Maple Ravine",jp:"\u7D05",par:4,intro:"Autumn holds its breath over a deep, cold gorge. So will you.",spirit:{name:"Shibahime",title:"Autumn Aspect",form:"maple"},tee:[0,0],pin:[36,322],bounds:{x0:-112,x1:118,d0:-42,d1:402},fairway:[[0,92,13],[-7,140,16],[-13,190,18],[-6,222,14],[20,282,11],[31,304,12]],green:[[36,322,12],[44,328,8],[28,317,8]],greenTilt:[-.016,.02],greenBumps:[[43,328,7,.34],[29,324,6,-.16]],bunkers:[[[-38,196,5],[-42,204,4]],[[12,176,4.4],[15,183,3.4]],[[18,318,4.2],[16,325,3.4]],[[52,312,4.2]]],grade:[[-40,12],[10,11],[90,5],[210,3],[290,5],[330,7.5],[400,12]],water:{level:-5,paths:[[[-116,292,5],[-60,268,4],[-10,252,3.6],[30,246,3.4],[70,236,4],[122,214,5.5]]]},hills:[[-56,110,32,6],[46,96,30,5],[-60,210,32,7],[66,176,30,6],[-34,332,34,8],[92,330,30,7],[34,362,26,4]],ob:50,rim:20,trees:["maple","maple","ginkgo","maple","pine"],grow:"maple",favours:["growth","gale"],wind:{angle:-1.7,speed:3.4},seed:53},{id:"marsh",name:"Lantern Marsh",jp:"\u86CD",par:4,intro:"Fireflies mark the safe road. The brave cut straight across the water.",spirit:{name:"Shibahime",title:"Lotus Aspect",form:"marsh"},tee:[0,0],pin:[16,326],bounds:{x0:-118,x1:118,d0:-42,d1:404},fairway:[[-4,88,11],[-24,138,14],[-37,190,16],[-32,238,14],[-12,282,12],[6,304,11]],fairway2:[[27,196,10],[30,214,12],[28,230,9]],green:[[16,326,12],[8,331,8],[23,321,8]],greenTilt:[.016,.016],greenBumps:[[9,333,7,.32],[23,328,6,-.18]],bunkers:[[[-58,196,4.8],[-60,204,3.8]],[[-14,226,4]],[[-3,322,4],[-5,329,3.2]],[[24,340,4]]],water:{level:-.6,blobs:[[24,128,20],[32,168,26],[28,214,36],[34,256,24],[44,286,15],[-66,118,15],[-78,142,13],[-62,292,14]],islands:[[27,200,13],[30,214,15],[28,229,12]],paths:[[[-62,292,6],[-40,318,4.5],[-22,352,4],[18,362,4.5],[70,346,6],[122,352,8]]]},hills:[[-58,84,28,3],[58,84,28,3],[-74,236,28,3.5],[82,210,26,4],[-60,362,30,4],[74,322,26,3.5]],ob:56,rim:9,trees:["willow","moso","willow","moso","moso"],grow:"moso",favours:["growth","bunker"],wind:{angle:.5,speed:2.8},seed:71},{id:"frost",name:"Frostbell Pass",jp:"\u6C37",par:3,intro:"The bell only rings for balls that find the ice.",spirit:{name:"Shibahime",title:"Winter Aspect",form:"frost"},tee:[0,0],pin:[-6,166],bounds:{x0:-112,x1:112,d0:-46,d1:266},fairway:[[-34,122,8],[-32,140,9],[-24,153,8]],green:[[-6,166,11],[2,171,8],[-13,161,7]],greenTilt:[.02,.018],greenBumps:[[-12,170,7,.36],[2,164,6,-.2]],bunkers:[[[-22,170,3.8],[-21,177,3.2]],[[6,184,4],[-1,187,3.2]]],grade:[[-46,31],[7,30],[34,12],[80,3],[140,1.6],[190,3],[262,16]],water:{level:-.8,blobs:[[4,126,17],[22,136,17],[36,158,18],[40,180,14],[-14,118,11]]},hills:[[-58,40,30,7],[56,40,30,7],[-62,150,28,8],[78,160,26,9],[-6,206,24,4]],ob:46,rim:26,trees:["snowpine","snowpine","snowpine","icicle"],grow:"snowpine",favours:["warp","gale"],wind:{angle:2.5,speed:4.6},seed:89},{id:"dune",name:"Mirage Dunes",jp:"\u7802",par:4,intro:"Two green ribbons in a sea of sand. Only one of them is a mirage.",spirit:{name:"Shibahime",title:"Mirage Aspect",form:"dune"},tee:[0,0],pin:[-16,356],bounds:{x0:-116,x1:116,d0:-42,d1:432},fairway:[[1,92,12],[8,140,15],[12,190,17],[6,224,14],[-8,288,12],[-15,322,12],[-16,340,10]],green:[[-16,356,12],[-8,361,8],[-23,352,8]],greenTilt:[-.014,.024],greenBumps:[[-22,361,7,.36],[-9,353,6,.2]],bunkers:[[[-50,244,9],[-38,249,11],[-25,251,10],[-12,256,11],[2,259,10],[16,256,11],[30,254,10],[44,247,11],[56,243,8]],[[-16,176,6],[-20,188,5]],[[34,200,5.5],[38,190,4.6]],[[4,344,4.4],[6,352,3.6]],[[-36,344,4.6],[-38,352,3.6]],[[-14,126,4.2]]],grade:[[-40,5],[20,4],[120,1.5],[230,1.5],[300,4],[338,9],[430,11]],water:{level:-1,blobs:[[58,176,13],[66,188,11]]},hills:[[-52,80,30,7],[50,90,30,6],[-58,160,28,8],[-64,290,32,9],[48,306,30,8],[76,230,24,6],[-14,396,28,6]],ob:54,rim:16,trees:["palm","palm","cactus","cactus"],treeMax:120,grow:"palm",favours:["bunker","gale"],wind:{angle:-.6,speed:4.4},seed:101},{id:"ember",name:"Ember Caldera",jp:"\u708E",par:4,intro:"The mountain is awake, and it has seen your swing.",spirit:{name:"Shibahime",title:"Magma Aspect",form:"ember"},tee:[0,0],pin:[-12,362],bounds:{x0:-116,x1:118,d0:-42,d1:442},fairway:[[1,94,12],[10,145,14],[18,196,16],[15,226,13],[-4,296,12],[-13,332,12]],green:[[-12,362,12],[-4,367,8],[-19,357,8]],greenTilt:[.018,.02],greenBumps:[[-18,367,7,.38],[-4,358,6,-.2]],bunkers:[[[-10,190,4.8],[-13,198,3.8]],[[42,212,4.8]],[[12,306,4.4],[15,313,3.4]],[[-32,366,4.2]],[[-10,382,4]]],grade:[[-40,5],[20,4],[120,2],[220,3],[300,5],[360,8],[440,12]],water:{level:-2.6,blobs:[[58,150,17],[64,170,14],[16,366,8],[20,354,8]],paths:[[[-116,96,7],[-62,118,6],[-44,168,5],[-46,226,5],[-20,254,4.4],[16,262,4.4],[56,250,5.5],[122,262,8]],[[20,354,6],[44,338,5],[122,330,8]]]},hills:[[-54,60,30,7],[50,84,30,7],[-72,200,26,7],[74,212,26,8],[-60,310,32,10],[56,300,26,8],[-12,404,28,9]],ob:54,rim:24,trees:["char","obsidian","char","char"],treeMax:170,grow:"char",favours:["bunker","tempest","warp"],peril:{call:"MELTED!",kana:"\u30B8\u30E5\u30EF\u30C3",snd:"sizzle",col:"#ffb03a",drops:["#fff3a0","#ff9a2e","#ff4b1f"]},wind:{angle:1.5,speed:4.2},seed:131},{id:"crown",name:"Celestial Crown",jp:"\u5929",par:5,intro:"Four islands, no floor, and everything the Course has left.",spirit:{name:"Shibahime",title:"True Form",form:"crown"},tee:[0,0],pin:[2,470],bounds:{x0:-120,x1:120,d0:-62,d1:542},fairway:[[-6,150,12],[-12,186,17],[-8,222,14],[22,318,12],[30,356,16],[22,392,13]],fairway2:[[-38,384,8],[-36,402,10]],green:[[2,470,12],[10,475,9],[-6,464,8]],greenTilt:[-.016,.02],greenBumps:[[9,477,7,.4],[-6,470,6,.22]],bunkers:[[[-31,194,4.8],[-32,202,3.8]],[[9,172,4.2]],[[50,352,4.8],[51,361,3.6]],[[10,344,4]],[[-12,452,3.8],[-6,449.5,3.2]],[[20,466,3.8]]],water:{level:0},land:[{blobs:[[0,-4,15],[-14,-26,26],[18,-30,27],[-46,-46,30],[48,-48,30]],h:20},{blobs:[[-6,146,21],[-12,176,29],[-10,206,29],[-4,232,20]],h:13},{blobs:[[18,308,18],[29,340,27],[29,366,27],[20,396,20]],h:17},{blobs:[[-38,380,13],[-36,402,15]],h:22},{blobs:[[2,470,25],[-4,488,24],[16,492,22]],h:24},{blobs:[[70,180,9]],h:26},{blobs:[[-78,270,11]],h:30},{blobs:[[82,420,10]],h:34},{blobs:[[-70,120,7]],h:20},{blobs:[[62,268,5]],h:16},{blobs:[[-74,470,9]],h:30}],hills:[[0,502,20,4],[-46,-46,26,7],[50,-50,26,7],[-34,170,14,3],[48,380,12,3]],ob:400,rim:0,trees:["astral","astral","starpine"],treeMax:60,grow:"astral",favours:["gale","warp","tempest"],peril:{call:"CLOUD DIVE!",kana:"\u30D2\u30E5\u30A6\u30A6",snd:"whoosh",col:"#ffd9f4",drops:["#fff","#ffd9f4","#c9d8ff"]},wind:{angle:-2.2,speed:5},seed:173,night:!0}],Jf=_i.reduce((n,t)=>n+t.par,0);var ne=Math.PI*2,nt=(n,t=0,e=1)=>n<t?t:n>e?e:n,At=(n,t,e)=>n+(t-n)*e,he=(n,t,e)=>{let i=nt((e-n)/(t-n));return i*i*(3-2*i)},Mt=Math.hypot,js=(n,t,e,i)=>At(n,t,1-Math.exp(-e*i)),ta=n=>(n=(n+Math.PI)%ne,(n<0?n+ne:n)-Math.PI),ea=n=>1-Math.pow(1-n,3),Sl=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,Qf=n=>1+(1.9+1)*Math.pow(n-1,3)+1.9*Math.pow(n-1,2);function mn(n){let t=n>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,s)=>i+e()*(s-i),e.pick=i=>i[Math.floor(e()*i.length)],e}var tr=(n=Math.random)=>Math.sqrt(-2*Math.log(1-n()))*Math.cos(ne*n()),Ml=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Je(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return At(At(Ml(e,i),Ml(e+1,i),a),At(Ml(e,i+1),Ml(e+1,i+1),a),o)*2-1}var wl=(n,t)=>Je(n,t)*.6+Je(n*2.1+9,t*2.1)*.28+Je(n*4.3,t*4.3+5)*.12,Ji=n=>Math.round(n*1.09361),er=n=>Math.round(n*3.28084),bh=(n,t)=>t?`${er(n)} ft`:`${Ji(n)} yd`;function jf(n,t=9){let e=t>1?n/(t-1):0;return{energy:At(-6,14,e),regen:At(.88,1.16,e),rate:At(.86,1.14,e),power:At(.92,1.1,e),skill:At(.94,1.1,e),ready:At(1.06,.92,e)}}function td(n,t=[],e=Math.random){if(!n.length)return null;let i=n.filter(r=>t.includes(r)),s=i.length&&e()<.6?i:n;return s[Math.floor(e()*s.length)]}var ed=n=>n<=-6?"S":n<=-2?"A":n<=3?"B":n<=11?"C":"D",id=(n,t)=>n-t>=6?"S":n-t>=3?"A":n>t?"B":n===t?"C":"D";var Vx=(n,t,e)=>{let i=nt(.5+.5*(t-n)/e);return At(t,n,i)-e*i*(1-i)};function Mh(n,t=14){let e=[],i=s=>n[nt(s,0,n.length-1)];for(let s=0;s<n.length-1;s++)for(let r=0;r<t;r++){let a=r/t,o=i(s-1),l=i(s),c=i(s+1),h=i(s+2);e.push([0,1,2].map(u=>.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a*a*a)))}return e.push([...n[n.length-1]]),e}var Sh=(n,t,e)=>{let i=1e9;for(let s=0;s<n.length-1;s++){let r=n[s],a=n[s+1],o=a[0]-r[0],l=a[1]-r[1],c=nt(((t-r[0])*o+(e-r[1])*l)/(o*o+l*l||1)),h=Mt(t-r[0]-o*c,e-r[1]-l*c)-At(r[2],a[2],c);h<i&&(i=h)}return i},ia=(n,t,e,i=5)=>{let s=1e9;for(let r of n)s=Vx(s,Mt(t-r[0],e-r[1])-r[2],i);return s},Wx=n=>t=>{if(!n)return 0;if(t<=n[0][0])return n[0][1];for(let e=1;e<n.length;e++)if(t<n[e][0])return At(n[e-1][1],n[e][1],he(n[e-1][0],n[e][0],t));return n[n.length-1][1]},Ht=1.5,Tl=class{constructor(t){this.hole=t;let e=t.bounds;this.x0=e.x0,this.z0=-e.d1,this.nx=Math.round((e.x1-e.x0)/Ht)+1,this.nz=Math.round((e.d1-e.d0)/Ht)+1;let i=this.nx*this.nz;this.level=t.water.level,this.fair=new Float32Array(i),this.green=new Float32Array(i),this.sand=new Float32Array(i),this.water=new Float32Array(i),this.base=new Float32Array(i),this.h=new Float32Array(i),this.build(),this.pin={x:t.pin[0],z:-t.pin[1]},this.tee={x:t.tee[0],z:-t.tee[1]}}build(){let t=this.hole,e=Mh(t.fairway),i=(t.water.paths||[]).map(x=>Mh(x));this.fairCurve=e;let s=t.fairway2&&Mh(t.fairway2),r=Wx(t.grade),a=t.water.islands,o=(x,m)=>Math.max(Math.abs(x-t.tee[0])-4.2,Math.abs(m-t.tee[1])-5.5)-.8,l=t.land,c=this.level,h=t.seed,u=(x,m)=>{let g=wl(x*.022+h,m*.022)*2+Je(x*.09,m*.09+h)*.18;for(let y of t.hills){let b=((x-y[0])**2+(m-y[1])**2)/(y[2]*y[2]);b<6&&(g+=y[3]*Math.exp(-b*1.6))}return g},f=(x,m)=>{let g=1e9,y=0;for(let b of l){let _=ia(b.blobs,x,m,9)+Je(x*.14+h,m*.14)*2.2+Je(x*.4,m*.4)*.8;_<g&&(g=_,y=b.h)}return[g,y]},d=(x,m)=>l?f(x,m)[1]+u(x,m)*.55:u(x,m)+1.1+r(m),p=[t.pin[0],t.pin[1]];this.greenH=d(p[0],p[1])+.5,this.teeH=d(0,0)+.7;for(let x=0;x<this.nz;x++)for(let m=0;m<this.nx;m++){let g=x*this.nx+m,y=this.x0+m*Ht,b=-(this.z0+x*Ht),_=ia(t.green,y,b,4),T=o(y,b),M=Sh(e,y,b)+Je(y*.08,b*.08)*1.2;s&&(M=Math.min(M,Sh(s,y,b)+Je(y*.08,b*.08)*1.2)),M=Math.min(M,T);let v=1e9;for(let F of t.bunkers)v=Math.min(v,ia(F,y,b,3.5)+Je(y*.3,b*.3)*.5);v=Math.max(v,1.2-_);let w=1e9,R=-1e9,A;if(l){let[F,B]=f(y,b);R=F,w=-F,A=B+u(y,b)*.55}else{t.water.blobs&&(w=ia(t.water.blobs,y,b,9)+Je(y*.12,b*.12)*1.6);for(let B of i)w=Math.min(w,Sh(B,y,b)+Je(y*.16,b*.16)*.7);a&&(w=Math.max(w,-ia(a,y,b,6)+Je(y*.12,b*.12))),A=u(y,b)+1.1,A=At(A,Math.min(A,1+A*.35),he(12,-4,M));let F=Math.min(M,_,T);A+=he(t.ob-14,t.ob+45,F)*t.rim*(1+Je(y*.03+3,b*.03)*.5),A+=r(b),A=At(A,c+.45,he(15,1.5,w)),w<1.5&&(A=c+.45-Math.min(2.6,(1.5-w)*.62))}let P=y-p[0],N=b-p[1],L=this.greenH+P*t.greenTilt[0]+N*t.greenTilt[1];for(let F of t.greenBumps)L+=F[3]*Math.exp(-((y-F[0])**2+(b-F[1])**2)/(F[2]*F[2])*1.3);L=At(L,this.greenH+P*t.greenTilt[0]*.6+N*t.greenTilt[1]*.6,Math.exp(-(P*P+N*N)/5)),(w>0||l)&&(A=At(A,L,he(9,.5,_))),A=At(A,this.teeH,he(5,0,T)),v<4&&(A+=.32*Math.exp(-((v-.8)**2)/1.1)-(v<0?Math.min(1,-v*.42):0)),v<1&&w>1.5&&A<c+.2&&(A=c+.2),l&&(A=R>-1?At(A,c-7,he(-1,4.5,R)):A),this.fair[g]=M,this.green[g]=_,this.sand[g]=v,this.water[g]=w,this.base[g]=this.h[g]=A}}sample(t,e,i){let s=(e-this.x0)/Ht,r=(i-this.z0)/Ht;s=nt(s,0,this.nx-1.001),r=nt(r,0,this.nz-1.001);let a=s|0,o=r|0,l=s-a,c=r-o,h=o*this.nx+a,u=t[h],f=t[h+1],d=t[h+this.nx],p=t[h+this.nx+1];return l+c<=1?u+(f-u)*l+(d-u)*c:p+(d-p)*(1-l)+(f-p)*(1-c)}bilinear(t,e,i){let s=nt((e-this.x0)/Ht,0,this.nx-1.001),r=nt((i-this.z0)/Ht,0,this.nz-1.001),a=s|0,o=r|0,l=s-a,c=r-o,h=o*this.nx+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+this.nx]*(1-l)+t[h+this.nx+1]*l)*c}height(t,e){return this.sample(this.h,t,e)}grad(t,e,i,s=.6){return i.x=(this.bilinear(this.h,t+s,e)-this.bilinear(this.h,t-s,e))/(2*s),i.z=(this.bilinear(this.h,t,e+s)-this.bilinear(this.h,t,e-s))/(2*s),i}inBounds(t,e){let i=this.hole.bounds;return t<i.x0+4||t>i.x1-4||-e<i.d0+4||-e>i.d1-4?!1:Math.min(this.bilinear(this.fair,t,e),this.bilinear(this.green,t,e))<this.hole.ob}};function nd(n){let t=n.hole,e=mn(t.seed*977),i=[],s=t.bounds,r=t.trees,a=!!t.land,o=a?900:2600,l=t.treeMax||(a?46:270);for(let c=0;c<o&&i.length<l;c++){let h=e.range(s.x0+3,s.x1-3),u=e.range(s.d0+3,s.d1-3),f=-u,d=n.bilinear(n.fair,h,f),p=n.bilinear(n.green,h,f),x=n.bilinear(n.water,h,f),m=n.bilinear(n.sand,h,f);if(x<3.5||m<4||p<11||d<8.5||Math.abs(h)<9&&u<90&&u>-22||a&&Math.abs(h)<14&&u>-28&&u<40||n.height(h,f)<n.level+.5)continue;let g=Math.min(d,p);if(g<18&&e()<.45)continue;let y=e.pick(r),b=e.range(.8,1.25)*(g>45?1.25:1),_=wh[y],T=!0;for(let M of i)if(Mt(M.x-h,M.z-f)<(_.R+M.R)*.72){T=!1;break}T&&i.push({kind:y,x:h,z:f,y:n.height(h,f),s:b,rot:e()*6.28,R:_.R*b,H:_.H*b,tr:_.tr*b,cy:_.cy*b,ch:_.ch*b,grow:1})}return i}var wh={sakura:{R:3.5,H:7.4,cy:5.3,ch:2.3,tr:.32},pine:{R:2.3,H:9.2,cy:5.2,ch:3.9,tr:.28},pine2:{R:2.9,H:6.4,cy:4.9,ch:1.4,tr:.3},neon:{R:3.1,H:8.2,cy:6,ch:2.3,tr:.3},neon2:{R:2.3,H:9.6,cy:6.4,ch:3,tr:.28},bamboo:{R:1.5,H:9.5,cy:6.4,ch:3,tr:.5},maple:{R:3.4,H:7.4,cy:5.3,ch:2.3,tr:.32},ginkgo:{R:2.7,H:9.4,cy:5.9,ch:3.4,tr:.3},willow:{R:3.3,H:7,cy:4.4,ch:2.6,tr:.36},moso:{R:1.5,H:9.5,cy:6.4,ch:3,tr:.5},snowpine:{R:2.3,H:9.2,cy:5.2,ch:3.9,tr:.28},icicle:{R:1.5,H:6.6,cy:3.2,ch:3.2,tr:.7},palm:{R:2.8,H:8.6,cy:7.6,ch:1.1,tr:.26},cactus:{R:1.2,H:5,cy:2.8,ch:2.2,tr:.42},char:{R:2,H:7.2,cy:5,ch:2,tr:.34},obsidian:{R:1.5,H:7.4,cy:3.4,ch:3.4,tr:.8},astral:{R:3.4,H:7.4,cy:5.3,ch:2.3,tr:.32},starpine:{R:2.2,H:9.6,cy:5.6,ch:3.8,tr:.28}};var ni={gale:{id:"gale",name:"Gale Shift",key:"1",cost:20,cd:9,dur:9},bunker:{id:"bunker",name:"Bunker Bloom",key:"2",cost:28,cd:8},warp:{id:"warp",name:"Green Warp",key:"3",cost:24,cd:9,dur:5.5},growth:{id:"growth",name:"Overgrowth",key:"4",cost:30,cd:10},tempest:{id:"tempest",name:"Tempest",key:"5",cost:38,cd:24,dur:17}},El=Object.keys(ni),na=class{constructor(t){this.hole=t,this.T=new Tl(t),this.trees=nd(this.T),this.dynTrees=[],this.bunkers=[],this.patches=[];let e=t.wind;this.baseWind={x:Math.sin(e.angle)*e.speed,z:-Math.cos(e.angle)*e.speed},this.wind={...this.baseWind},this.gust=null,this.rain=t.rainy||0,this.rainT=0,this.tilt={x:0,z:0},this.tiltGoal={x:0,z:0},this.tiltT=0,this.dirty=null,this.version=0,this.guard=1,this.grid=new Map;for(let i of this.trees)this.index(i);this.greenRect=this.rectOf(this.T.pin.x,this.T.pin.z,30)}index(t){let e=t.R+1;for(let i=Math.floor((t.x-e)/10);i<=Math.floor((t.x+e)/10);i++)for(let s=Math.floor((t.z-e)/10);s<=Math.floor((t.z+e)/10);s++){let r=i*4096+s,a=this.grid.get(r);a||this.grid.set(r,a=[]),a.push(t)}}unindex(t){for(let e of this.grid.values()){let i=e.indexOf(t);i>=0&&e.splice(i,1)}}treesNear(t,e){return this.grid.get(Math.floor(t/10)*4096+Math.floor(e/10))}rectOf(t,e,i){let s=this.T,r=(a,o)=>nt(a,0,o-1);return[r(Math.floor((t-i-s.x0)/Ht),s.nx),r(Math.floor((e-i-s.z0)/Ht),s.nz),r(Math.ceil((t+i-s.x0)/Ht),s.nx),r(Math.ceil((e+i-s.z0)/Ht),s.nz)]}reheight(t){let e=this.T,i=e.pin;for(let s=t[1];s<=t[3];s++)for(let r=t[0];r<=t[2];r++){let a=s*e.nx+r,o=e.x0+r*Ht,l=e.z0+s*Ht,c=e.base[a];for(let h of this.bunkers){let u=Mt(o-h.x,l-h.z)-h.r*h.grow;u<4&&h.grow>.02&&(c+=h.grow*(.34*Math.exp(-((u-.8)**2)/1.1)-(u<0?Math.min(1,-u*.42):0)))}if(c<e.level+.2&&(c=Math.min(e.base[a],e.level+.2)),this.tilt.x||this.tilt.z){let h=he(9,0,e.green[a]);h>0&&(c+=h*((o-i.x)*this.tilt.x+(l-i.z)*this.tilt.z))}e.h[a]=c}this.dirty=this.dirty?[Math.min(this.dirty[0],t[0]),Math.min(this.dirty[1],t[1]),Math.max(this.dirty[2],t[2]),Math.max(this.dirty[3],t[3])]:[...t]}update(t){let e=this.baseWind.x,i=this.baseWind.z;if(this.gust){this.gust.t-=t;let l=nt(this.gust.t/1.5)*this.guard;e=At(e,this.gust.x,l),i=At(i,this.gust.z,l),this.gust.t<=0&&(this.gust=null,this.guard=1)}let s=1-Math.exp(-3.5*t);this.wind.x+=(e-this.wind.x)*s,this.wind.z+=(i-this.wind.z)*s,this.rainT>0&&(this.rainT-=t);let r=this.rainT>0?1:this.hole.rainy||0;this.rain+=nt(r-this.rain,-t*.5,t*1.2);for(let l=this.bunkers.length-1;l>=0;l--){let c=this.bunkers[l];c.grow!==c.target&&(c.grow+=nt(c.target-c.grow,-t,t*1.15),this.reheight(this.rectOf(c.x,c.z,c.r+6))),c.target===0&&c.grow<=0&&(this.bunkers.splice(l,1),this.reheight(this.rectOf(c.x,c.z,c.r+6)))}for(let l=this.patches.length-1;l>=0;l--){let c=this.patches[l];c.grow+=nt(c.target-c.grow,-t,t*1.3);for(let h of c.trees)h.grow=c.grow;if(c.target===0&&c.grow<=0){for(let h of c.trees)this.unindex(h),this.dynTrees.splice(this.dynTrees.indexOf(h),1);this.patches.splice(l,1)}}this.tiltT>0&&(this.tiltT-=t,this.tiltT<=0&&(this.tiltGoal={x:0,z:0}));let a=this.tiltGoal.x-this.tilt.x,o=this.tiltGoal.z-this.tilt.z;if(a||o){let l=1-Math.exp(-3.2*t);this.tilt.x+=a*l,this.tilt.z+=o*l,Math.abs(a)+Math.abs(o)<6e-4&&(this.tilt={...this.tiltGoal}),this.reheight(this.greenRect)}}legalSpot(t,e,i,s){for(let r=0;r<25;r++){let a=Math.ceil(r/8)*4.5,o=r%8*.785,l=this.trySpot(t+Math.cos(o)*a,e+Math.sin(o)*a,i,s);if(l)return l}return null}trySpot(t,e,i,s){let r=this.T;for(let o=0;o<40;o++){let l=!1;if(r.bilinear(r.green,t,e)<i+.5){let h=t-r.pin.x,u=e-r.pin.z,f=Mt(h,u);f<.01&&(h=0,u=1,f=1),t+=h/f*1.2,e+=u/f*1.2,l=!0}if(s){let h=t-s.x,u=e-s.z,f=Mt(h,u)||1;f<i+7&&(t+=h/f*1.5||1.5,e+=u/f*1.5,l=!0)}if(!l)break}let a=Mt(t-r.tee.x,e-r.tee.z);return!r.inBounds(t,e)||a<14||r.bilinear(r.water,t,e)<1||r.bilinear(r.green,t,e)<i*.6?null:{x:t,z:e}}gale(t,e,i,s){this.gust={x:t*i,z:e*i,t:s},this.guard=1,this.version++}bloom(t,e,i){for(let a of this.bunkers)if(a.target&&Mt(a.x-t,a.z-e)<a.r*.8)return a.x=At(a.x,t,.4),a.z=At(a.z,e,.4),a.r=Math.min(a.r+2,8.5),a.grow=.7,this.reheight(this.rectOf(a.x,a.z,a.r+9)),this.version++,a;let s=this.bunkers.filter(a=>a.target);s.length>=5&&(s[0].target=0);let r={x:t,z:e,r:i,grow:0,target:1};return this.bunkers.push(r),this.version++,r}overgrow(t,e,i,s){let r=this.patches.filter(d=>d.target);r.length>=4&&(r[0].target=0);let a=mn(Math.floor(t*31+e*17)+7),o=this.hole.grow,l=wh[o],c=[],h=4,u=a()*6.28;for(let d=0;d<h;d++){let p=u+d/(h-1)*6.28,x=d===0?0:i*.72,m=t+Math.cos(p)*x,g=e+Math.sin(p)*x;if(this.T.bilinear(this.T.green,m,g)<2||this.T.bilinear(this.T.water,m,g)<1.5||s&&Mt(m-s.x,g-s.z)<6)continue;let y=a.range(.8,1.15),b={kind:o,x:m,z:g,y:this.T.height(m,g),s:y,rot:a()*6.28,R:l.R*y,H:l.H*y,tr:l.tr*y,cy:l.cy*y,ch:l.ch*y,grow:0,dyn:!0};c.push(b),this.dynTrees.push(b),this.index(b)}let f={x:t,z:e,r:i,grow:0,target:1,trees:c};return this.patches.push(f),this.version++,f}warp(t,e,i,s){this.tiltGoal={x:-t*i,z:-e*i},this.tiltT=s,this.version++}tempest(t){this.rainT=t,this.version++}surface(t,e){let i=this.T;if(i.height(t,e)<i.level-.02)return"water";for(let s of this.bunkers)if(s.grow>.3&&Mt(t-s.x,e-s.z)<s.r*s.grow)return"sand";if(i.bilinear(i.sand,t,e)<0)return"sand";if(i.bilinear(i.green,t,e)<0)return"green";for(let s of this.patches)if(s.grow>.3&&Mt(t-s.x,e-s.z)<s.r*s.grow)return"jungle";return i.bilinear(i.fair,t,e)<0?"fairway":"rough"}};var Qe=1/120,_s=9.81,sa=.2,qx=.0034,Xx=.0019,Hi={fairway:{e:.36,t:.64,mu:.31,lie:1,disp:1,label:"Fairway"},green:{e:.32,t:.74,mu:.068,lie:1,disp:1,label:"Green"},rough:{e:.22,t:.52,mu:.52,lie:.86,disp:1.5,label:"Rough"},jungle:{e:.12,t:.3,mu:1,lie:.7,disp:2.1,label:"Overgrowth"},sand:{e:.04,t:.2,mu:1.3,lie:.72,disp:1.8,label:"Bunker"},water:{e:0,t:0,mu:9,lie:1,disp:1,label:"Water"}},Li={driver:{id:"driver",name:"Driver",short:"DR",carry:218,loft:15,spin:.35,disp:1.15},iron:{id:"iron",name:"Iron",short:"IR",carry:152,loft:25,spin:.7,disp:.95},wedge:{id:"wedge",name:"Wedge",short:"WG",carry:88,loft:46,spin:1.1,disp:.85},putter:{id:"putter",name:"Putter",short:"PT",carry:0,loft:0,spin:0,disp:1}},Al=Object.keys(Li),gn=(n=0,t=0,e=0)=>({x:n,y:t,z:e,vx:0,vy:0,vz:0,mode:"rest",back:0,side:0,t:0,hits:null,bounces:0,windK:1,fell:0}),Zn={x:0,z:0};function bs(n,t,e){let i=t.T;if(n.t+=Qe,n.mode==="air"){let s=t.wind.x*n.windK,r=t.wind.z*n.windK,a=n.vx-s,o=n.vy,l=n.vz-r,c=Mt(a,o,l),h=Mt(n.vx,n.vz)||1e-6,u=qx*c*(1+t.rain*.12),f=-u*a,d=-_s-u*o,p=-u*l,x=Xx*n.back*c*Math.min(h,60);d+=x*.55;let m=n.side*.085*Math.min(c,45);f+=-n.vz/h*m,p+=n.vx/h*m,n.vx+=f*Qe,n.vy+=d*Qe,n.vz+=p*Qe,n.x+=n.vx*Qe,n.y+=n.vy*Qe,n.z+=n.vz*Qe;let g=t.treesNear(n.x,n.z);if(g&&n.y<60)for(let T of g){if(T.grow<.3)continue;let M=n.x-T.x,v=n.z-T.z,w=M*M+v*v,R=T.R*T.grow;if(w>R*R)continue;let A=n.y-T.y;if(A<T.cy&&w<(T.tr+.12)**2){let N=Math.sqrt(w)||1,L=M/N,F=v/N,B=n.vx*L+n.vz*F;B<0&&(n.vx=(n.vx-1.5*B*L)*.45,n.vz=(n.vz-1.5*B*F)*.45,e&&e("tree",{t:T,trunk:!0}));continue}if(n.hits&&n.hits.includes(T))continue;let P=(A-T.cy*T.grow)/(T.ch*T.grow);if(w/(R*R)+P*P<1){(n.hits||(n.hits=[])).push(T);let N=Math.sin(T.x*12.9+T.z*78.2)*.5,L=n.vx*.3,F=n.vz*.3;n.vx=L-F*N,n.vz=F+L*N,n.vy*=.35,n.side=0,n.back=0,e&&e("tree",{t:T})}}let y=n.x-i.pin.x,b=n.z-i.pin.z,_=i.height(n.x,n.z);if(y*y+b*b<.05&&n.y-_<2.4&&n.y>_&&!n.pinHit&&(n.pinHit=!0,n.vx*=-.12,n.vz*=-.12,n.vy*=.5,e&&e("pin",{})),n.y<=i.level&&_<i.level){n.mode="done",n.result="water",e&&e("splash",{});return}n.y<=_&&$x(n,t,_,e),i.inBounds(n.x,n.z)||(n.y<=_+.1||n.x<i.x0-30||n.x>i.x0+i.nx*1.5+30||n.y<i.level-1)&&(n.mode="done",n.result=i.height(n.x,n.z)<i.level?"water":"ob",e&&e(n.result==="water"?"splash":"ob",{}))}else if(n.mode==="roll"){let s=Hi[t.surface(n.x,n.z)];i.grad(n.x,n.z,Zn);let r=Mt(n.vx,n.vz),a=s===Hi.green,o=1+t.rain*(a?.55:.9),l=s.mu*o,c=-_s*Zn.x,h=-_s*Zn.z;n.vx+=c*Qe,n.vz+=h*Qe,r=Mt(n.vx,n.vz);let u=l*_s*Qe,f=Mt(c,h);if(r<=u||r<.12&&f<l*_s*1.15){if(f<l*_s*1.15){n.vx=n.vz=n.vy=0,n.mode="done",n.result="rest",n.y=i.height(n.x,n.z),e&&e("stop",{});return}}else n.vx-=n.vx/r*u,n.vz-=n.vz/r*u;let d=n.y;n.x+=n.vx*Qe,n.z+=n.vz*Qe;let p=i.height(n.x,n.z),x=(p-d)/Qe;if(p<d+n.vy*Qe-.03&&r>2.5){n.mode="air",n.y=d+n.vy*Qe;return}n.y=p,n.vy=nt(x,-12,12);let m=n.x-i.pin.x,g=n.z-i.pin.z,y=m*m+g*g;if(y<sa*sa){r=Mt(n.vx,n.vz);let b=1-Math.sqrt(y)/sa;if(r<1.5+b*2.6){n.x=i.pin.x,n.z=i.pin.z,n.vx=n.vz=0,n.mode="done",n.result="cup",e&&e("cup",{});return}if(!n.lip){n.lip=!0;let _=Math.sqrt(y)||1,M=(Math.sign(n.vx*g-n.vz*m)||1)*.5*(1-b*.6),v=Math.cos(M),w=Math.sin(M),R=n.vx;n.vx=(R*v-n.vz*w)*.72,n.vz=(R*w+n.vz*v)*.72,e&&e("lip",{})}}if(p<i.level-.02){n.mode="done",n.result="water",e&&e("splash",{});return}if(!i.inBounds(n.x,n.z)){n.mode="done",n.result="ob",e&&e("ob",{});return}n.t>40&&(n.mode="done",n.result="rest",e&&e("stop",{}))}}function $x(n,t,e,i){let s=t.T,r=t.surface(n.x,n.z);if(n.y=e,r==="water"){n.mode="done",n.result="water",i&&i("splash",{});return}let a=Hi[r];s.grad(n.x,n.z,Zn);let o=1/Mt(Zn.x,1,Zn.z),l=-Zn.x*o,c=o,h=-Zn.z*o,u=n.vx*l+n.vy*c+n.vz*h,f=-u,d=n.vx-u*l,p=n.vy-u*c,x=n.vz-u*h,m=1-t.rain*.45,g=Mt(d,x)||1e-6,y=nt(n.back,-1,2)*Math.min(f,14)*(r==="green"?.42:r==="fairway"?.26:.08),b=a.t*m,_=g*b-y;d=d/g*_,x=x/g*_,p*=b;let T=a.e*m*nt(1.15-f*.012,.55,1.1);n.back*=.45,n.side*=.35,n.bounces++;let M=f*T;i&&i("bounce",{surf:r,imp:f,first:n.bounces===1}),M<.9?(n.mode="roll",n.vx=d,n.vz=x,n.vy=0,r==="sand"&&(n.vx*=.3,n.vz*=.3)):(n.vx=d+l*M,n.vy=p+c*M,n.vz=x+h*M),Mt(n.x-s.pin.x,n.z-s.pin.z)<sa*1.3&&f<14&&(n.mode="done",n.result="cup",n.x=s.pin.x,n.z=s.pin.z,i&&i("cup",{}))}var sd={T:{height:()=>0,level:-99,pin:{x:1e5,z:1e5},inBounds:()=>!0,x0:-1e6,nx:1e7},wind:{x:0,z:0},rain:0,treesNear:()=>null,surface:()=>"fairway"};function Yx(n,t){let e=gn(0,.01,0),i=n.loft*Math.PI/180;e.vz=-t*Math.cos(i),e.vy=t*Math.sin(i),e.back=n.spin,e.mode="air";for(let s=0;s<2400;s++){let r=e.y;e.t=0;let a=e.vz;if(Zx(e),e.y<=0&&r>0)return-e.z}return-e.z}function Zx(n){let t=sd.T,e=t.height;t.height=()=>-1e6;let i=t.inBounds;bs(n,sd,null),t.height=e,t.inBounds=i}var rd={};for(let n of["driver","iron","wedge"]){let t=Li[n],e=[];for(let i=0;i<=110;i+=2)e.push(Yx(t,Math.max(i,.5)));rd[n]=e}function Kx(n,t){let e=rd[n];for(let i=1;i<e.length;i++)if(e[i]>=t)return(i-1+(t-e[i-1])/(e[i]-e[i-1]))*2;return 110}var Jx=n=>Math.sqrt(2*Hi.green.mu*_s*Math.max(.02,n));function ir(n,t,e){let i=Li[e.club],s=t.surface(n.x,n.z),r=Hi[s];n.t=0,n.hits=null,n.bounces=0,n.pinHit=!1,n.lip=!1,n.result=null,n.windK=e.windK??1;let a=Math.sin(e.aim),o=-Math.cos(e.aim);if(e.club==="putter"){let f=Jx(e.power*e.range)*1;return n.vx=a*f,n.vz=o*f,n.vy=0,n.back=n.side=0,n.mode="roll",n.y=t.T.height(n.x,n.z),n}let l=r.lie;s==="sand"&&e.club==="wedge"&&(l=.9),e.club==="driver"&&s!=="fairway"&&(l*=.8);let c=Kx(e.club,Math.max(1,i.carry*e.power*l*(e.boost||1))),h=(i.loft+(e.spinY||0)*-2.5)*Math.PI/180;return n.vx=a*c*Math.cos(h),n.vz=o*c*Math.cos(h),n.vy=c*Math.sin(h),n.back=i.spin*(s==="fairway"||s==="green"?1:.55)+(e.spinY||0)*.75,n.side=(e.spinX||0)*.55+(e.curve||0),n.mode="air",n.y=t.T.height(n.x,n.z)+.05,n}function Kn(n,t,e,i,s=26){let r=gn(t.x,t.y,t.z);ir(r,n,e);let a=null,o=r.y,l=0,c=0,h=(u,f)=>{u==="bounce"&&!a&&(a={x:r.x,y:r.y,z:r.z,surf:f.surf}),u==="tree"&&l++};for(;r.mode!=="done"&&r.t<s;)bs(r,n,h),r.y>o&&(o=r.y),i&&c++%6===0&&i.push(r.x,r.y,r.z);return i&&i.push(r.x,r.y,r.z),{b:r,land:a||{x:r.x,y:r.y,z:r.z,surf:"none"},apex:o,tree:l,result:r.result||"rest"}}var cd={fairway:0,green:0,rough:.28,sand:.5,jungle:.62,water:1.6};function ad(n,t,e,i){let s=n.T,r=Mt(t-s.pin.x,e-s.pin.z);if(i==="green")return r<.3?1:1+nt(1-Math.exp(-r/7.5))*.95+r*.008;let a=2+r/175+(r>218?.12:0);return r>12&&r<40&&(a+=.06),a+cd[i]}function od(n,t,e){return t.result==="cup"?0:t.result==="water"||t.result==="ob"?2.1+ad(n,e.x,e.z,"fairway")*.98:ad(n,t.b.x,t.b.z,n.surface(t.b.x,t.b.z))+(t.tree?.15:0)}var Th=n=>n<5?8:n<12?18:n<24?34:60;function*hd(n,t,e=1){let i=n.T,s=n.surface(t.x,t.z),r=Mt(t.x-i.pin.x,t.z-i.pin.z),a=Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z));if(s==="green"||s==="fairway"&&r<16){let h=Th(r),u=null,f=nt(2.2/r+.16,.12,.6);for(let d of[0,1]){let p=d?u.shot:{aim:a,power:0},x=d?7:13,m=d?f/6:f;for(let g=0;g<x;g++){let y=p.aim+(g/(x-1)*2-1)*m;for(let b=0;b<9;b++){let _=d?p.power*h+(b-4)*.12*(1+r*.04):r*(.75+b*.085)+.15+b*.09,T=nt(_/h,.01,1.1),M={club:"putter",aim:y,power:T,range:h},v=Kn(n,t,M,null,16),w=Mt(v.b.x-i.pin.x,v.b.z-i.pin.z),R=v.result==="cup"?-2+Math.abs(_-r*1.12)*.15:w+(v.result==="water"?20:0);(!u||R<u.c)&&(u={shot:M,c:R,r:v})}yield}}return ld(n,t,u.shot,u)}let o=[],l=Hi[s].lie;for(let h of["driver","iron","wedge"]){let u=Li[h];if(h==="driver"&&s!=="fairway")continue;let f=h==="wedge"&&s==="sand"?.9:l;if(!(h==="wedge"&&r>u.carry*f*2.4))for(let d=-7;d<=7;d++){let p=a+d*.062*(r>60?1:.7),x=new Set([1,.9]);for(let m of[.8,.88,.95,1.02]){let g=r*m/(u.carry*f);g<1.05&&g>.12&&x.add(Math.round(g*50)/50)}r>170&&(x.add(.8),x.add(.7));for(let m of x){let g={club:h,aim:p,power:m,spinY:0},y=Kn(n,t,g);o.push({shot:g,r:y,c:od(n,y,t)})}yield}}o.sort((h,u)=>h.c-u.c);let c=null;for(let h of o.slice(0,9)){let u=h.c*2;for(let[f,d]of[[.035,0],[-.035,0],[0,.05],[0,-.05],[.02,-.03],[-.02,.03]])u+=od(n,Kn(n,t,{...h.shot,aim:h.shot.aim+f,power:h.shot.power+d}),t);u/=8,(!c||u<c.s)&&(c={...h,s:u}),yield}return ld(n,t,c.shot,c)}function ld(n,t,e){let i=[],s=Kn(n,t,e,i);return{shot:e,path:i,land:s.land,end:{x:s.b.x,y:s.b.y,z:s.b.z},result:s.result,apex:s.apex}}function Eh(n,t,e,i,s,r,a=Math.random){let o=n.surface(t.x,t.z),l=Li[e.shot.club],c={...e.shot},h=1+Math.pow(1-i/100,1.3)*2.1+s,u=Hi[o].disp*l.disp;if(c.club==="putter")c.aim+=tr(a)*.011*h/r,c.power*=1+tr(a)*.05*h/r;else{let f=tr(a)*.017*h*u/r;c.aim+=f,c.curve=nt(tr(a)*.05*h*u/r,-.6,.6),c.power*=1+nt(tr(a)*.026*h*u/r,-.28,.12)}return c.quality=nt(1-Math.abs((c.power/e.shot.power-1)*6)-Math.abs(c.aim-e.shot.aim)*12,0,1),c}var ra=class{constructor(t={}){this.max=100,this.energy=t.start??60,this.regen=t.regen??3.4,this.cds={};for(let e in ni)this.cds[e]=0}update(t){this.energy=Math.min(this.max,this.energy+this.regen*t);for(let e in this.cds)this.cds[e]=Math.max(0,this.cds[e]-t)}cost(t,e){return Math.round(ni[t].cost*(e&&(t==="bunker"||t==="growth")?1.4:1))}can(t,e){return this.cds[t]<=0&&this.energy>=this.cost(t,e)}spend(t,e){this.energy-=this.cost(t,e),this.cds[t]=ni[t].cd}};function Rl(n,t,e){let i=n.T,s=e?e.shot.aim:Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z)),r=Math.cos(s),a=Math.sin(s),o=e?e.end:t,l=1,c=-1e9;for(let h of[1,-1]){let u=0;for(let f of[8,14,20]){let d=o.x+r*h*f,p=o.z+a*h*f;u+=cd[n.surface(d,p)]+(i.inBounds(d,p)?0:1.6)}u>c&&(c=u,l=h)}return{x:r*l,z:a*l}}function Cl(n,t,e){let{target:i,dir:s,avoid:r,power:a=1}=e;if(t==="gale")return n.gale(s.x,s.z,11.5*a,ni.gale.dur),{ok:!0};if(t==="warp")return n.warp(s.x,s.z,.062*a,ni.warp.dur),{ok:!0};if(t==="tempest")return n.tempest(ni.tempest.dur),{ok:!0};let o=t==="bunker"?5.6*Math.sqrt(a):7*Math.sqrt(a),l=n.legalSpot(i.x,i.z,o,r);return l?(t==="bunker"?n.bloom(l.x,l.z,o):n.overgrow(l.x,l.z,o,r),{ok:!0,x:l.x,z:l.z}):{ok:!1}}var ud=.05,nr=[.25,.5,.75,1],Qx=[ud,.12,...nr],jx={x:1e5,z:1e5},tv=()=>null;function fd(n){let t=Object.create(n);return t.T=Object.create(n.T),t.T.pin=jx,t.treesNear=tv,t}function sr(n,t,e){let i=gn(t.x,t.y,t.z),s=e.club==="putter",r=!1;ir(i,n,e);let a=c=>{c==="bounce"&&(r=!0)};for(;i.mode!=="done"&&!(r&&!s)&&i.t<16;)bs(i,n,a);let o=i.x-t.x,l=i.z-t.z;return{x:i.x,y:Math.max(i.y,n.T.level),z:i.z,d:Mt(o,l),a:Math.atan2(o,-l)}}function aa(n,t,e){let i=Qx.map(s=>({p:s,d:sr(n,t,{...e,power:s}).d}));return{pts:i,min:i[0].d,max:Math.max(...i.map(s=>s.d)),ticks:nr.map(s=>i.find(r=>r.p===s).d)}}function Ah(n,t,e,i,s=aa(n,t,e)){let r=s.pts;if(i<=s.min)return ud;let a=1;for(;a<r.length&&r[a].d<i;)a++;if(a===r.length)return r.reduce((h,u)=>u.d>h.d?u:h).p;let o=r[a-1],l=r[a],c=Math.abs(l.d-i)<Math.abs(o.d-i)?l:o;for(let h=0;h<9&&Math.abs(c.d-i)>.004*i+.02;h++){let u=h%3===2?.5:nt((i-o.d)/(l.d-o.d||1),.06,.94),f=At(o.p,l.p,u),d={p:f,d:sr(n,t,{...e,power:f}).d};Math.abs(d.d-i)<Math.abs(c.d-i)&&(c=d),d.d<i?o=d:l=d}return c.p}function dd(n,t,e,i){let s=i.x-t.x,r=i.z-t.z,a=Math.atan2(s,-r),o={...e,aim:a},l=null,c;for(let h=0;h<5;h++){c||(c=aa(n,t,o)),o.power=Ah(n,t,o,Mt(s,r),c);let u=sr(n,t,o),f=Mt(u.x-i.x,u.z-i.z);(!l||f<l.e)&&(l={aim:o.aim,power:o.power,land:u,range:c,e:f});let d=ta(a-u.a);if(Math.abs(d)<.002||Math.abs(d)>.8)break;o.aim=ta(o.aim+d)}return l}var ev={driver:0,iron:.08,wedge:.5,putter:.72};function pd(n,t,e){let i=ev[n],s=n==="putter"?he(16,1,e):Math.max(he(115,12,e),he(.8,.2,t)*.6);return nt(i+(1-i)*s)}var md=n=>At(.95,.34,n);function gd(n,t){let e=Math.min(t*1.02,Math.max(n/.75,.2));return{v:e,hold:nt(.8-n/e,0,.4)}}var xd=(n,t,e,i)=>i>.18&&n<=Math.min(.26,Math.max(t*.6,e*2.9));var vd={gale:5,bunker:5,warp:6,growth:5,tempest:11},yd=1.8;function Rh(n){let t=n.T.tee;return gn(t.x,n.T.height(t.x,t.z),t.z)}function Qi(n,t){return Mt(t.x-n.T.pin.x,t.z-n.T.pin.z)}function _d(n,t,e,i,s){let r=Mt(t.x-n.T.pin.x,t.z-n.T.pin.z),a=Qi(n,e);if(e.result==="cup")return{d:14,tag:"cup"};if(e.result==="water")return{d:-24,tag:"water"};if(e.result==="ob")return{d:-24,tag:"ob"};let o=n.surface(e.x,e.z);if(i==="putter")return a<.8?{d:-7,tag:"lipout"}:{d:-nt(8+a*1.6,8,20),tag:"missputt"};if(o==="sand")return{d:-14,tag:"sand"};if(o==="jungle")return{d:-14,tag:"jungle"};if(e.hits&&e.hits.length)return{d:-11,tag:"tree"};if(o==="green")return a<4?{d:11,tag:"pin"}:{d:6,tag:"green"};if(o==="fairway"){let l=s?Mt(e.x-s.end.x,e.z-s.end.z):0;return a<r*.75&&l<30?{d:5,tag:"fairway"}:{d:-5,tag:"short"}}return{d:-6,tag:"rough"}}var iv={1:["One for the grass.","The flag says sorry.","So close to respectable."],2:["It went in. Eventually.","Scenic route."],3:["Nobody saw that. Right?","The hole is relieved too."]},nv=45;function bd({strokes:n,par:t,club:e,metres:i=0,course:s=!1},r=Math.random){let a=n-t,o=e!=="putter",l=o&&i<=nv,c=`From ${Ji(i)} yards out`,h=f=>f[Math.floor(r()*f.length)],u=(f,d,p,x)=>({text:f,hype:d,c:p,sub:s?a<0?"Ren takes the hole":a===0?"Hole halved":"The hole is yours":x,over:a});if(n===1)return u("HOLE IN ONE!",4,"#ffd83d","One swing. That is all it took.");if(a<=-4)return u("CONDOR!",4,"#ffd83d","Four under. On one hole.");if(a===-3)return u("ALBATROSS!",4,"#ffd83d",o?c:"Three under. On one hole.");if(a===-2)return u("EAGLE!",3,"#ffb020",l?"Chipped it in!":o?c:"Two under par");if(o){let f=a<0?"For birdie!":a===0?"Saves par!":a===1?"Bogey, but with style":"Better late than never";return u(l?"CHIP-IN!":"HOLED OUT!",a<0?3:a<2?2:1,a<0?"#ff7fb2":"#5ff4ff",f)}return a===-1?u("BIRDIE!",2,"#5ff0b0","One under par"):a===0?u("PAR!",1,"#8fe3ff","Right on the number"):u({1:"BOGEY",2:"DOUBLE BOGEY",3:"TRIPLE BOGEY"}[a]||`PLUS ${a}`,0,"#d9c8ff",h(iv[Math.min(3,a)]))}ie.enabled=!1;var rr={sakura:{sun:[.55,.7,.42],shade:"#8c86c9",rim:"#fff3d6",fog:"#f6d3e2",fogNear:170,fogFar:760,skyTop:"#2674de",skyMid:"#86cdfd",skyLow:"#ffd9e6",rough:["#42a258","#338e50"],fair:["#94df5a","#7dd04f"],green:["#c0f581","#aceb6e"],fringe:"#62c052",sand:["#ffefbe","#f3cb7c"],rock:["#a89a94","#8c7d80"],shore:"#d9c79a",water:["#2390dc","#55caf4","#f0fcff"],line:"#235238",accent:"#ff7fb2",ink:"#2b1d3a",amb:["#ffc4dc","#ff9cc6",420,-1.1],drift:0,outer:["sakura","pine"],fl:["#ffffff","#ff9cc6","#ffe27a"],map:"#f391bb",tee:"#ff5a6e"},cliff:{sun:[.55,.6,.35],shade:"#6d7fae",rim:"#ffe7b0",fog:"#b9cbd8",fogNear:120,fogFar:620,skyTop:"#2c4470",skyMid:"#7a9cbe",skyLow:"#f3dcae",rough:["#4f9160","#407e57"],fair:["#97d569","#82c55d"],green:["#bdee87","#aae076"],fringe:"#6cb35e",sand:["#fbe6ba","#e6c891"],rock:["#8d8596","#6d6680"],shore:"#8d8596",water:["#17648f","#2b92b8","#eefaff"],line:"#24453f",accent:"#ffd34d",ink:"#1d2036",amb:["#e9f5d0","#b9d98a",90,-1.1],drift:0,leaf:["#5fae72","#8fd08f"],fl:["#ffffff","#ffe27a"],map:"#2d7a5c",tee:"#ff5a6e"},neon:{sun:[.5,.72,.3],shade:"#5a4fb0",rim:"#8ff6ff",fog:"#3a2170",fogNear:110,fogFar:640,skyTop:"#0c0830",skyMid:"#33187a",skyLow:"#d23fa4",rough:["#1b5674","#174768"],fair:["#33b196","#2a9d85"],green:["#5ff0b0","#4bdc9f"],fringe:"#2f9e92",sand:["#d8b6ff","#a884e6"],rock:["#5a4a96","#41357a"],shore:"#6a4fb8",water:["#1a1f86","#3b3fd0","#5ff4ff"],line:"#0e2747",accent:"#ff4fd8",ink:"#0d0626",neon:1,amb:["#ff8bea","#5ff4ff",260,-1.1],drift:3,leaf:["#ff8bea","#5ff4ff"],outer:["neon","neon2"],fl:["#ff6fe0","#5ff4ff"],map:"#c43fd0",tee:"#3df6ff"},maple:{sun:[.62,.52,.34],shade:"#a0709c",rim:"#ffe6ae",fog:"#f8cfa4",fogNear:160,fogFar:740,skyTop:"#4a62b8",skyMid:"#f3a583",skyLow:"#ffe3a2",rough:["#93a34a","#7f9142"],fair:["#c8dc5e","#b3cc53"],green:["#e2f283","#d0e570"],fringe:"#a2ba4c",sand:["#fff0c9","#efcf90"],rock:["#a5837a","#84666a"],shore:"#b99c86",water:["#2a6d9e","#5db2ca","#f4fbff"],line:"#4c3826",accent:"#ff6a2e",ink:"#35182a",amb:["#ff7a3c","#ffc23d",260,-1],drift:1,leaf:["#ff6a3c","#ffb52e","#d9362e"],outer:["maple","ginkgo"],fl:["#ffffff","#ffb84d","#e8503a"],map:"#d9532c",tee:"#e8483f"},marsh:{sun:[.45,.62,.42],shade:"#5a6cb0",rim:"#e4ffd0",fog:"#86a9b4",fogNear:110,fogFar:620,skyTop:"#1d2a66",skyMid:"#4d79a8",skyLow:"#ffc59a",rough:["#3f8068","#35705e"],fair:["#8ccb6a","#7abb60"],green:["#bce88c","#a9da7c"],fringe:"#62a35f",sand:["#ece2c0","#cfc097"],rock:["#7f8c8a","#647176"],shore:"#86845f",water:["#1c5570","#2f8894","#d8fff0"],line:"#1b3a3a",accent:"#ffd45e",ink:"#141f30",amb:["#fff59a","#c9ff7a",130,.18],drift:2,leaf:["#9fd98a","#5fb07a"],outer:["moso","willow"],fl:["#ffd1ea","#ffffff","#ffe27a"],map:"#6fd08f",tee:"#ffb03a"},frost:{sun:[.5,.56,.44],shade:"#94a8e0",rim:"#ffffff",fog:"#dce9fa",fogNear:120,fogFar:640,skyTop:"#3154ac",skyMid:"#93c0f0",skyLow:"#ffe3ee",rough:["#f1f6ff","#dde8fa"],fair:["#a4dcb6","#92cfa9"],green:["#c6f3c0","#b1e6b0"],fringe:"#bfe4d2",sand:["#d3bf9f","#b7a285"],rock:["#8995b8","#6c78a0"],shore:"#cde1f5",water:["#3a7fc4","#86caec","#ffffff"],line:"#4a5f94",accent:"#ff4f7f",ink:"#22305a",amb:["#ffffff","#dcebff",420,-1.5],drift:4,leaf:["#ffffff","#cfe4ff","#8fc4c0"],outer:["snowpine","snowpine"],fl:["#9fc6f2","#ffffff"],map:"#5f95a8",tee:"#ff4f7f",ice:1},dune:{sun:[.42,.78,.3],shade:"#c98a94",rim:"#fff5cf",fog:"#fbe3b8",fogNear:170,fogFar:760,skyTop:"#1b86d2",skyMid:"#78cdea",skyLow:"#fff1c8",rough:["#ebbd72","#deab60"],fair:["#90d062","#7dc056"],green:["#bdf084","#a8e071"],fringe:"#b0b75a",sand:["#fff5d6","#f7dfa6"],rock:["#d58d5e","#b56f4e"],shore:"#cda663",water:["#1a9cb0","#56d6cf","#f2fffb"],line:"#80492e",accent:"#ff4f7a",ink:"#3f1f2c",amb:["#fff0c4","#f0cf8a",110,-.35],drift:4,leaf:["#5fb85f","#a7d95f"],outer:["palm","cactus"],fl:["#ff8fb0","#fff3c0","#a9c25a"],map:"#3f8f4a",tee:"#22b8ee"},ember:{sun:[.5,.56,.36],shade:"#80508c",rim:"#ffb871",fog:"#85384a",fogNear:110,fogFar:620,skyTop:"#1c0f32",skyMid:"#6e2140",skyLow:"#ff8d3f",rough:["#6b5768","#5a485a"],fair:["#9cba62","#89a856"],green:["#cbea84","#b7d972"],fringe:"#7c8c50",sand:["#d6c3b6","#b39e94"],rock:["#4e3848","#382736"],shore:"#2d1d2a",water:["#d2300f","#ff861e","#fff0a0"],line:"#1c1022",accent:"#ffd23d",ink:"#180a1a",amb:["#ffb04a","#ff5a2a",170,.9],drift:5,leaf:["#ff9a3c","#ff5a2a","#5a4652"],outer:["char","obsidian"],fl:["#ff7a3c","#ffc23d"],map:"#ff7a3c",tee:"#ffb03a",lava:1},crown:{sun:[.5,.66,.36],shade:"#8f86dc",rim:"#fff4c8",fog:"#e8c8f0",fogNear:170,fogFar:820,skyTop:"#22185f",skyMid:"#7866dc",skyLow:"#ffc8e4",rough:["#5cbcae","#4caaa2"],fair:["#b6ee9c","#a2e08c"],green:["#e4ffb4","#d0f6a0"],fringe:"#88d69c",sand:["#fff7de","#f4e0b0"],rock:["#bfaadb","#9886c0"],shore:"#bfaadb",water:["#e3bdee","#fdebfa","#ffffff"],line:"#3f3a78",accent:"#ffb82e",ink:"#2a1d55",amb:["#fff3c0","#ffd1ee",220,-.5],drift:3,leaf:["#fff3c0","#ffd1ee","#ffffff"],fl:["#ffffff","#ffe27a","#ffc4ee"],map:"#ffe79a",tee:"#ffc83d",clouds:1}},Me=n=>new Xt(n),te={uTime:{value:0},uSun:{value:new D(0,1,0)},uShade:{value:Me("#888")},uRim:{value:Me("#fff")},uFog:{value:Me("#fff")},uFogS:{value:Me("#fff")},uFogN:{value:100},uFogF:{value:600},uRain:{value:0},uFlash:{value:0},uWind:{value:new pt},uNeon:{value:0},uPx:{value:.001}};function Md(n){te.uSun.value.set(...n.sun).normalize(),te.uShade.value.set(n.shade),te.uRim.value.set(n.rim),te.uFog.value.set(n.fog),te.uFogS.value.set(n.skyLow),te.uFogN.value=n.fogNear,te.uFogF.value=n.fogFar,te.uNeon.value=n.neon?1:0}var ui=`
uniform float uTime,uFogN,uFogF,uRain,uFlash,uNeon,uPx; uniform vec3 uSun,uShade,uRim,uFog,uFogS; uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 wx(vec3 c,vec3 ray){ // weather + aerial perspective; haze warms toward the sun
  float fogD=length(ray);
  float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.72)*vec3(.72,.78,.9),uRain*.75);
  float tow=max(dot(ray.xz,uSun.xz)/(fogD*length(uSun.xz)+1e-3),0.); vec3 fc=mix(uFog,uFogS,tow*tow*.55); fc=mix(fc,fc*vec3(.55,.6,.72),uRain*.8);
  float f=smoothstep(uFogN*(1.-uRain*.55),uFogF*(1.-uRain*.4),fogD); c=mix(c,fc,f*.92);
  return c+uFlash*vec3(.55,.6,.7);
}`;function Oe(n={}){let t={};return n.vc&&(t.VC=1),n.map&&(t.MAP=1),n.sway&&(t.SWAY=1),n.dapple&&(t.DAPPLE=1),n.spec&&(t.SPEC=1),n.hair&&(t.HAIR=1),n.tuft&&(t.TUFT=1),n.patch&&(t.PATCH=1),new be({defines:t,side:n.side??hn,transparent:!!n.transparent,depthWrite:n.depthWrite??!0,uniforms:{...te,...n.shade?{uShade:{value:Me(n.shade)}}:{},uCol:{value:Me(n.color??"#fff")},uEm:{value:n.em??0},uMap:{value:n.map??null},uRimK:{value:n.rim??.35},uAlpha:{value:n.alpha??1},uHit:{value:0}},vertexShader:`${ui}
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
      #ifdef TUFT
        w.xz+=(uWind*.035+vec2(sin(uTime*2.3+w.x*.35+w.z*.2),cos(uTime*1.9+w.z*.3))*.05)*position.y; vC*=mix(.74,1.12,smoothstep(0.,.42,position.y)); // blades: dark root, sunlit tip
      #endif
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ui}
      uniform vec3 uCol;uniform float uEm,uRimK,uAlpha,uHit;uniform sampler2D uMap;varying vec3 vN,vW,vC;varying vec2 vUv;varying float vEm;
      void main(){ vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 ray=vW-cameraPosition; vec3 V=-normalize(ray); vec3 b=uCol*vC; float a=uAlpha;
      #ifdef MAP
        vec4 t=texture2D(uMap,vUv); b*=t.rgb; a*=t.a; if(a<.02)discard;
      #endif
      #ifdef PATCH
        { float q=vn(vW.xz*.035)+(vn(vW.xz*.16)-.5)*.3; b*=mix(.93,1.05,step(.5,q)); b*=mix(1.,1.07,step(.72,q)); } // far hills in broad brush strokes
      #endif
      float l=dot(N,uSun)*.5+.5;
      #ifdef DAPPLE
        float dk=1.-smoothstep(45.,130.,length(ray)); l+=((vn(vW.xz*2.3+vW.y*1.9)-.5)*.34+(vn(vW.zy*5.1+vW.x*2.)-.5)*.14)*dk; // fades out before it can shimmer
      #endif
      float e=max(uEm,vEm);
      float aa=clamp(fwidth(l)*.8,.002,.03); // steps stay about a pixel wide at any distance
      float s1=smoothstep(.485-aa,.485+aa,l), s2=smoothstep(.815-aa,.815+aa,l), s0=smoothstep(.22-aa,.22+aa,l);
      vec3 sh=b*uShade; sh=mix(sh,sh*1.14+.012,smoothstep(.1,-.55,N.y)*.8); // light bounced off the turf
      vec3 c=mix(sh,b,s1); c=mix(c*mix(vec3(.8,.78,.92),vec3(1.),s0),c,s1); c=mix(c,min(b*1.15+.05,vec3(1.)),s2);
      float tb=s1*(1.-smoothstep(.535-aa,.535+aa,l)); float bg=dot(b,vec3(.3,.55,.15)); c=mix(c,clamp(mix(vec3(bg),b,1.32),0.,1.)*mix(vec3(1.),uShade,.3),tb*.75); // saturated band where light turns to shade
      float fr=1.-max(dot(N,V),0.),ra=clamp(fwidth(fr),.004,.05); float rim=smoothstep(.69-ra,.69+ra,fr)*step(.35,l+uNeon*.3)*(1.-.5*smoothstep(60.,170.,length(ray))); c=mix(c,uRim,rim*uRimK*mix(.55,1.15,s1)); // thin edge light, strongest on the sunny side
      #ifdef HAIR
        float hb=N.y+sin(atan(N.x,N.z)*9.)*.045+dot(N,V)*.12; c=mix(c,min(b*1.2+vec3(.2,.17,.15),vec3(1.)),smoothstep(.60,.62,hb)*(1.-smoothstep(.72,.74,hb))*s1*.75); // the ring of light on anime hair
      #endif
      #ifdef SPEC
        vec3 H=normalize(uSun+V); c+=smoothstep(.93,.95,max(dot(N,H),0.))*.55;
      #endif
      c=mix(c,b,clamp(e,0.,1.)); c=mix(c,vec3(1.),uHit);
      vec3 o=wx(c,ray); o=mix(o,b*(1.+max(0.,e-1.)*.5),clamp(e,0.,1.)*.8);
      gl_FragColor=vec4(o,a); }`})}function Ss(n={}){let t={};return n.sway&&(t.SWAY=1),new be({defines:t,side:Ye,uniforms:{...te,uInk:{value:Me(n.color??"#2b1d3a")},uW:{value:n.w??2.2},uMax:{value:n.max??.12}},vertexShader:`${ui}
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
      float dist=length(cameraPosition-w.xyz); w.xyz+=n*min(uMax,dist*uPx*uW); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ui} uniform vec3 uInk;varying vec3 vW; void main(){ gl_FragColor=vec4(wx(uInk,vW-cameraPosition),1.); }`})}function Gi(n,t,e=2.2,i=.05,s){let r=new jt(n,t),a=new jt(n,Ss({w:e,max:i,color:s}));return r.add(a),r.userData.ink=a,r}function pe(n){let t=0,e=0,i=[];for(let d of n){let p=d.g,x=d.m||new re().compose(new D(...d.p||[0,0,0]),new ii().setFromEuler(new on(...d.r||[0,0,0])),typeof d.s=="number"?new D(d.s,d.s,d.s):new D(...d.s||[1,1,1]));if(p=p.clone().applyMatrix4(x),p.index||p.setIndex([...Array(p.attributes.position.count).keys()]),x.determinant()<0){let m=p.index;for(let g=0;g<m.count;g+=3){let y=m.getX(g);m.setX(g,m.getX(g+1)),m.setX(g+1,y)}}i.push([p,Me(d.c||"#fff"),d.e||0,d.c2?Me(d.c2):null]),t+=p.attributes.position.count,e+=p.index.count}let s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),l=new Float32Array(t*2),c=new Uint32Array(e),h=0,u=0;for(let[d,p,x,m]of i){let g=d.attributes.position,y=d.attributes.normal;d.computeBoundingBox();let b=d.boundingBox;s.set(g.array,h*3),r.set(y.array,h*3),d.attributes.uv&&l.set(d.attributes.uv.array,h*2);for(let _=0;_<g.count;_++){let T=p;m&&(T=m.clone().lerp(p,(g.getY(_)-b.min.y)/(b.max.y-b.min.y||1))),a[(h+_)*3]=T.r,a[(h+_)*3+1]=T.g,a[(h+_)*3+2]=T.b,o[h+_]=x}for(let _=0;_<d.index.count;_++)c[u+_]=d.index.array[_]+h;h+=g.count,u+=d.index.count}let f=new _e;return f.setAttribute("position",new ye(s,3)),f.setAttribute("normal",new ye(r,3)),f.setAttribute("color",new ye(a,3)),f.setAttribute("em",new ye(o,1)),f.setAttribute("uv",new ye(l,2)),f.setIndex(new ye(c,1)),f}function ar(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new fs(i);return s.anisotropy=4,s}var Ms=class{constructor(t,e={}){this.max=t;let i=this.geo=new _e;this.pos=new Float32Array(t*6),this.nxt=new Float32Array(t*6),this.side=new Float32Array(t*2),this.u=new Float32Array(t*2);let s=new Uint16Array((t-1)*6);for(let r=0;r<t;r++)this.side[r*2]=1,this.side[r*2+1]=-1,r<t-1&&s.set([r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2],r*6);i.setAttribute("position",new ye(this.pos,3)),i.setAttribute("nxt",new ye(this.nxt,3)),i.setAttribute("side",new ye(this.side,1)),i.setAttribute("u",new ye(this.u,1)),i.setIndex(new ye(s,1)),this.mat=new be({transparent:!0,depthWrite:!1,depthTest:e.depthTest??!0,side:ge,blending:e.add?Xn:qn,uniforms:{...te,uCol:{value:Me(e.color||"#fff")},uCol2:{value:Me(e.color2||e.color||"#fff")},uW:{value:e.w||4},uMin:{value:e.min||.02},uDash:{value:e.dash||0},uA:{value:e.alpha??1},uFade:{value:e.fade?1:0},uEdge:{value:Me(e.ink||"#000")},uEdgeK:{value:e.ink?1:0}},vertexShader:`${ui} attribute vec3 nxt;attribute float side,u;uniform float uW,uMin,uFade;varying float vU,vS;
        void main(){ vU=u;vS=side; vec4 a=viewMatrix*vec4(position,1.),b=viewMatrix*vec4(nxt,1.); vec2 d=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z); d=length(d)>1e-6?normalize(d):vec2(1,0);
        float w=max(uMin,-a.z*uPx*uW)*(uFade>.5?mix(.15,1.,u):1.); a.xy+=vec2(-d.y,d.x)*side*w; gl_Position=projectionMatrix*a; }`,fragmentShader:`${ui} uniform vec3 uCol,uCol2,uEdge;uniform float uDash,uA,uFade,uEdgeK;varying float vU,vS;
        void main(){ float a=uA; if(uDash>0.){ float f=fract(vU*uDash-uTime*1.6); a*=smoothstep(0.,.08,f)*(1.-smoothstep(.58,.66,f)); } if(uFade>.5)a*=vU*vU; vec3 c=mix(uCol2,uCol,smoothstep(.35,.6,1.-abs(vS))); c=mix(c,uEdge,uEdgeK*smoothstep(.72,.8,abs(vS))*.85); a*=smoothstep(1.,mix(.8,.93,uEdgeK),abs(vS)); if(a<.01)discard; gl_FragColor=vec4(c,a); }`}),this.mesh=new jt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.order??5,this.set([])}set(t){let e=Math.min(this.max,t.length/3);if(this.mesh.visible=e>1,e<2)return;let i=t.length/3-e;for(let s=0;s<e;s++){let r=(s+i)*3,a=Math.min(s+1,e-1)+i,o=a*3;for(let l=0;l<2;l++){let c=s*6+l*3;this.pos[c]=t[r],this.pos[c+1]=t[r+1],this.pos[c+2]=t[r+2],s<e-1?(this.nxt[c]=t[o],this.nxt[c+1]=t[o+1],this.nxt[c+2]=t[o+2]):(this.nxt[c]=2*t[r]-t[r-3],this.nxt[c+1]=2*t[r+1]-t[r-2],this.nxt[c+2]=2*t[r+2]-t[r-1]),this.u[s*2+l]=s/(e-1)}}this.geo.setDrawRange(0,(e-1)*6);for(let s of["position","nxt","u"])this.geo.attributes[s].needsUpdate=!0}};function Il(n,t,e,i,s,r,a,o,l){let c=[],h=16+Math.floor(s/26);for(let f=0;f<h;f++){let d=t()*2-1,p=Math.sqrt(Math.max(0,1-d*d));c.push([e+d*s*.5,i-t()*r*p*.82,(.13+.15*t())*r*(.55+p*.8)])}let u=(f,d,p,x)=>{n.fillStyle=f,n.beginPath();for(let m of c)n.moveTo(m[0]+d*m[2]+m[2]*x,m[1]+p*m[2]),n.arc(m[0]+d*m[2],m[1]+p*m[2],m[2]*x,0,ne);n.fill()};n.save(),n.beginPath(),n.rect(e-s,i-r*2.2,s*2,r*2.2+r*.08),n.clip(),u(l,0,0,1),u(o,-.12,-.16,.86),u(a,-.24,-.32,.64),n.restore()}var fi=(n,t,e,i,s,r,a,o)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,o);let l=[t()*9,t()*9,t()*9];for(let c=0;c<=e;c+=6){let h=c/e*ne;n.lineTo(c,i-s*(.5+.3*Math.sin(h*a+l[0])+.22*Math.sin(h*a*2+l[1])+.1*Math.sin(h*a*5+l[2])+.03*Math.sin(h*a*17)))}n.lineTo(e,o),n.fill()},Ch=(n,t,e,i,s,r="255,250,235")=>{for(let a=0;a<s;a++){n.fillStyle=`rgba(${r},${.3+t()*.7})`;let o=t()<.05?3.4:t.range(1,2);n.fillRect(t()*e,t()*t()*i*.85,o,o)}},oa=(n,t,e,i,s,r)=>{let a=n.createRadialGradient(t,e,i*.9,t,e,i*2.4);a.addColorStop(0,r+"99"),a.addColorStop(1,r+"00"),n.fillStyle=a,n.fillRect(t-i*2.5,e-i*2.5,i*5,i*5),n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,ne),n.fill()},Ih=(n,t,e,i,s,r=1)=>{let a=o=>i*.42+i*.26*Math.sin(o/e*ne+1.1);for(let o=0;o<90;o++){let l=o/90*e,c=a(l)+t.range(-26,26),h=t.range(60,130),u=n.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`rgba(${s},${.1*r})`),u.addColorStop(1,`rgba(${s},0)`),n.fillStyle=u,n.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<1500;o++){let l=t()*e,c=t()+t()+t()-1.5;n.fillStyle=`rgba(255,248,240,${(.15+t()*.6)*r})`;let h=t.range(.8,1.8);n.fillRect(l,a(l)+c*95,h,h)}},Ll=(n,t,e,i,s,r,a)=>{n.fillStyle=a;for(let o=0;o<r;o++){let l=t()*e,c=t.range(i,s),h=t.range(150,380);for(let u=0;u<4;u++){let f=l+t.range(-110,110),d=c+u*12+t.range(-4,4),p=h*t.range(.6,1.2),x=t.range(5,11);n.beginPath(),n.moveTo(f-p*.5,d+5),n.quadraticCurveTo(f-p*.1,d-x*1.6,f+p*.5,d-5),n.quadraticCurveTo(f,d+x*.7,f-p*.5,d+5),n.fill()}}},Pl=(n,t,e,i,s,r,a)=>{for(let o=0;o<r;o++){let l=t()*e,c=t.range(i,s),h=t.range(160,520),u=t.range(7,22);n.fillStyle=a[o%a.length],n.beginPath(),n.moveTo(l-h,c),n.quadraticCurveTo(l-h*.3,c-u*1.5,l+h*.2,c-u),n.quadraticCurveTo(l+h*.7,c-u*.8,l+h,c),n.quadraticCurveTo(l,c+u*.55,l-h,c),n.fill()}},Ph=(n,t,e,i,s,[r,a],[o,l,c],h=.42)=>{for(let u=0;u<s;u++){let f=(u+t()*.7)/s*e,d=t.range(r,a),p=d*t.range(.75,1.15),x=t.range(-.16,.16)*p,m=i-d,g=[f+x+p*.1,i-d*.45];if(n.fillStyle=o,n.beginPath(),n.moveTo(f+x,m),n.lineTo(f-p*.45,i-d*.4),n.lineTo(f-p,i),n.lineTo(f+p,i),n.lineTo(f+p*.5,i-d*.46),n.fill(),n.fillStyle=l,n.beginPath(),n.moveTo(f+x,m),n.lineTo(...g),n.lineTo(f+x-p*.08,i),n.lineTo(f+p,i),n.lineTo(f+p*.5,i-d*.46),n.fill(),c){let y=d*h;n.fillStyle=c,n.beginPath(),n.moveTo(f+x,m),n.lineTo(f+x-y*.62,m+y*.92),n.lineTo(f+x-y*.3,m+y*.72),n.lineTo(f+x-y*.08,m+y*1.1),n.lineTo(f+x+y*.16,m+y*.7),n.lineTo(f+x+y*.42,m+y*.96),n.fill()}}},Sd={maple(n,t,e,i,s){Ll(n,t,e,90,s-470,12,"rgba(255,214,190,.26)"),oa(n,e*.565,s-175,120,"#fff3c4","#ffd27a"),Pl(n,t,e,s-460,s-90,34,["#ffe9c0cc","#ffb98acc","#d98aa6aa"]),fi(n,t,e,s-4,200,"#c98a9c",5,i),fi(n,t,e,s+18,160,"#b06a7c",7,i),fi(n,t,e,s+38,120,"#b9574f",9,i),fi(n,t,e,s+56,84,"#d9713c",13,i),n.strokeStyle="#5a3350",n.lineWidth=4,n.lineCap="round";for(let r=0;r<11;r++){let a=Math.abs(r-5),o=e*.47+(r-5)*30,l=s-330+a*15;n.beginPath(),n.moveTo(o-11,l-6),n.quadraticCurveTo(o-4,l-7,o,l),n.quadraticCurveTo(o+4,l-7,o+11,l-6),n.stroke()}},marsh(n,t,e,i,s){Ih(n,t,e,s,"150,190,235",.9),Ch(n,t,e,s,420),oa(n,e*.57,s-380,84,"#fff7d8","#ffe9b0"),n.fillStyle="#efdcae";for(let[r,a,o]of[[-28,-14,18],[22,26,14],[18,-34,10]])n.beginPath(),n.arc(e*.57+r,s-380+a,o,0,ne),n.fill();Pl(n,t,e,s-330,s-110,22,["#b98fb8aa","#f0ac9caa","#6f8fc0aa"]),fi(n,t,e,s+4,170,"#5d7fae",5,i),fi(n,t,e,s+24,130,"#446f92",8,i),fi(n,t,e,s+42,90,"#33637a",12,i),n.fillStyle="#2a5464";for(let r=0;r<e;r+=t.range(16,40)){let a=t.range(30,92);n.beginPath(),n.moveTo(r,s+24-a),n.lineTo(r+13,s+60),n.lineTo(r-13,s+60),n.fill()}for(let r=0;r<16;r++)n.fillStyle="#d3e2e055",n.beginPath(),n.ellipse(t()*e,s+t.range(-24,36),t.range(180,420),t.range(5,13),0,0,ne),n.fill()},frost(n,t,e,i,s){Ll(n,t,e,60,s-420,9,"rgba(255,255,255,.2)");for(let r=0;r<3;r++){let a=t()*9,o=["143,245,216","150,214,255","214,172,255"][r];for(let l=0;l<e;l+=3){let c=l/e*ne,h=s-545+r*74+60*Math.sin(c*3+a)+24*Math.sin(c*8+a*2)+7*Math.sin(c*23+a),u=.72+.28*Math.sin(c*90+5*Math.sin(c*13+a))*Math.sin(c*37+a),f=(150+70*Math.sin(c*5+a*3))*(.75+u*.4),d=Math.max(0,.36+.34*Math.sin(c*4+a*1.7))*u;if(d<.02)continue;let p=n.createLinearGradient(0,h-f,0,h+5);p.addColorStop(0,`rgba(${o},0)`),p.addColorStop(.7,`rgba(${o},${d*.5})`),p.addColorStop(.95,`rgba(${o},${d})`),p.addColorStop(1,`rgba(${o},0)`),n.fillStyle=p,n.fillRect(l,h-f,3,f+5)}}Ph(n,t,e,s+14,17,[210,370],["#a9c1ea","#829ed6","#ffffff"],.5),Ph(n,t,e,s+40,24,[110,220],["#cfdff6","#9fb8e4","#ffffff"],.55),fi(n,t,e,s+60,70,"#e8f1fd",11,i)},dune(n,t,e,i,s){Ll(n,t,e,60,s-460,12,"rgba(255,255,255,.34)"),oa(n,e*.6,s-520,92,"#fffdf0","#fff3b8"),Pl(n,t,e,s-420,s-170,14,["#ffffffcc","#fdf0d8cc"]);for(let r=0;r<12;r++){let a=(r+t()*.6)/12*e,o=t.range(70,190),l=t.range(90,230),c=s+20;n.fillStyle="#d99a78",n.beginPath(),n.moveTo(a-o,c),n.lineTo(a-o*.74,c-l*.5),n.lineTo(a-o*.62,c-l),n.lineTo(a+o*.6,c-l*.97),n.lineTo(a+o*.72,c-l*.46),n.lineTo(a+o,c),n.fill(),n.fillStyle="#c17f68",n.beginPath(),n.moveTo(a+o*.1,c-l*.985),n.lineTo(a+o*.6,c-l*.97),n.lineTo(a+o*.72,c-l*.46),n.lineTo(a+o,c),n.lineTo(a+o*.25,c),n.lineTo(a+o*.02,c-l*.5),n.fill(),n.fillStyle="#f0bd92";for(let h of[.3,.62])n.fillRect(a-o*.68,c-l*h,o*.7,6)}{let r=n.createLinearGradient(0,s-110,0,s+20);r.addColorStop(0,"rgba(255,236,196,0)"),r.addColorStop(1,"rgba(255,236,196,.8)"),n.fillStyle=r,n.fillRect(0,s-110,e,130)}fi(n,t,e,s+30,90,"#eec088",6,i),fi(n,t,e,s+48,76,"#f6d29a",9,i),fi(n,t,e,s+62,58,"#eebf78",14,i)},ember(n,t,e,i,s){Ch(n,t,e,s,160,"255,200,170"),Ph(n,t,e,s+26,20,[90,210],["#5a2c46","#3a1a34"],0);let r=e*.535,a=s+24,o=390;{let c=[];for(let h=0;h<46;h++){let u=h/46,f=(26+u*96)*t.range(.6,1.05),d=r+Math.sin(u*4.4)*34+u*u*210+t.range(-1,1)*(16+u*74);c.push([d,a-o-6-u*350,f,u])}for(let[h,u,f,d]of[["#33172f",0,0,1],["#4d2338",-.1,.1,.84],["#74323f",-.2,.26,.58]]){n.fillStyle=h,n.beginPath();for(let[p,x,m]of c)n.moveTo(p+u*m+m*d,x+f*m),n.arc(p+u*m,x+f*m,m*d,0,ne);n.fill()}n.fillStyle="#c8502f",n.beginPath();for(let[h,u,f,d]of c)d<.34&&(n.moveTo(h+f*.45,u+f*.42),n.arc(h,u+f*.42,f*.42*(1-d*2),0,ne));n.fill()}oa(n,r,a-o+6,46,"#fff0a0","#ff8a2a");let l=c=>{for(let h=0;h<=18;h++){let u=h/18;n.lineTo(r+c*(58+520*Math.pow(u,1.5)),a-o*(1-u))}};n.fillStyle="#4a2238",n.beginPath(),n.moveTo(r-58,a-o),l(-1),n.lineTo(r+578,a);for(let c=18;c>=0;c--){let h=c/18;n.lineTo(r+58+520*Math.pow(h,1.5),a-o*(1-h))}n.quadraticCurveTo(r,a-o+34,r-58,a-o),n.fill(),n.fillStyle="#331530",n.beginPath(),n.moveTo(r+14,a-o+16),l(1),n.lineTo(r+170,a),n.lineTo(r+60,a-o*.5),n.fill();for(let[c,h,u,f]of[[-24,17,9,1.05],[16,21,10,.4],[44,12,7,1.25],[-2,9,5,-.5]]){let d=[],p=r+c;for(let x=0;x<=u;x++)d.push([p,a-o+8+x*37,h*(1-x/(u+.6))*t.range(.8,1.15)]),p+=c*f*(.3+x*.09)+t.range(-11,11);for(let[x,m]of[["#b8331f",1.75],["#ff8a2a",1],["#fff0a0",.4]]){n.fillStyle=x,n.beginPath();let g=(T,M)=>[(T[0]+M[0])/2,(T[1]+M[1])/2],y=d.map(([T,M,v])=>[T-v*m*.5,M]),b=d.map(([T,M,v])=>[T+v*m*.5,M]).reverse(),_=[...y,...b];n.moveTo(...y[0]);for(let T=1;T<_.length;T++)n.quadraticCurveTo(..._[T-1],...g(_[T-1],_[T]));n.fill()}}Pl(n,t,e,s-420,s-60,26,["#a03c46aa","#ff9a4a99","#5a2440cc"]),fi(n,t,e,s+44,84,"#3d1b32",9,i),fi(n,t,e,s+60,60,"#2c1328",14,i)},crown(n,t,e,i,s){Ih(n,t,e,s,"255,205,245"),Ch(n,t,e,s,900);let r=e*.6,a=s-470,o=150;oa(n,r,a,o,"#ffe9c8","#ffc8e8"),n.save(),n.beginPath(),n.arc(r,a,o,0,ne),n.clip();for(let[l,c,h]of[[-70,30,"#ffd0c0"],[-10,44,"#ffc0d4"],[62,34,"#e8aee4"],[112,40,"#b892e4"]])n.fillStyle=h,n.beginPath(),n.ellipse(r,a+l,o*1.1,c*.5,-.12,0,ne),n.fill();n.restore(),n.save(),n.translate(r,a),n.rotate(-.22),n.strokeStyle="#fff3cf",n.lineWidth=13,n.beginPath(),n.ellipse(0,0,o*1.85,o*.4,0,-.32,Math.PI+.32),n.stroke(),n.strokeStyle="#ffb8dc",n.lineWidth=6,n.beginPath(),n.ellipse(0,0,o*2.08,o*.48,0,-.3,Math.PI+.3),n.stroke(),n.restore(),n.strokeStyle="#fff6d8",n.lineCap="round";for(let l=0;l<9;l++){let c=t()*e,h=t.range(60,380),u=t.range(60,150);n.lineWidth=3,n.globalAlpha=.75,n.beginPath(),n.moveTo(c,h),n.lineTo(c-u,h+u*.42),n.stroke()}n.globalAlpha=1;for(let l=0;l<3;l++)for(let c=0;c<14;c++){let h=t.range(56,150);Il(n,t,(c+t())/14*e,s+8+l*26-t.range(0,40),h*t.range(2.4,3.8),h,["#d8b4ee","#f2cdee","#fff4fb"][l],["#b190e0","#dcb2e8","#f8daf0"][l],["#8f76d0","#bb98de","#e2bfea"][l])}}};function sv(n,t,e,i){let s=mn(n.length*91+5),r=i*.88;if(Sd[n])Sd[n](t,s,e,i,r);else if(n==="sakura"){Ll(t,s,e,70,r-380,14,"rgba(255,255,255,.34)");for(let p=0;p<13;p++){let x=(p+.15+s()*.5)/13*e,m=s.range(70,210);Il(t,s,x,r-s.range(20,120),m*s.range(1.7,2.7),m,"#ffffff","#f6e6fb","#c7c6f0")}let a=e*.545,o=r+20,l=300,c=520,h=p=>{for(let x=0;x<=20;x++){let m=x/20;t.lineTo(a+p*(34+c*Math.pow(m,1.55)),o-l*(1-m))}};t.fillStyle="#7f92d8",t.beginPath(),t.moveTo(a-34,o-l),h(-1),t.lineTo(a+34+c,o);for(let p=20;p>=0;p--){let x=p/20;t.lineTo(a+34+c*Math.pow(x,1.55),o-l*(1-x))}t.fill(),t.fillStyle="#6b7bc8",t.beginPath(),t.moveTo(a+6,o-l);for(let p=0;p<=20;p++){let x=p/20;t.lineTo(a+34+c*Math.pow(x,1.55),o-l*(1-x))}t.lineTo(a+120,o),t.lineTo(a+46,o-l*.55),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(a-34,o-l);let u=[-.34,-.2,-.27,-.13,-.24,-.1,-.2,-.16,-.3];t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66);for(let p=0;p<u.length;p++){let x=1-(p+.5)/u.length;t.lineTo(a-125+250*x,o-l*(1+u[p]*1.05))}t.lineTo(a-34-c*Math.pow(.32,1.55),o-l*.68),t.fill(),t.fillStyle="#d5dcfa",t.beginPath(),t.moveTo(a+8,o-l),t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66),t.lineTo(a+90,o-l*.8),t.lineTo(a+40,o-l*.78),t.fill(),fi(t,s,e,r+6,95,"#a7b6ea",7,i),fi(t,s,e,r+26,80,"#86b7c8",9,i),fi(t,s,e,r+52,74,"#6db88f",12,i);let f=e*.41,d=r+6;t.fillStyle="#c4527a";for(let p=0;p<5;p++){let x=74-p*10,m=d-p*26;t.fillRect(f-x*.27,m-20,x*.54,22),t.beginPath(),t.moveTo(f-x*.62,m-14),t.quadraticCurveTo(f-x*.3,m-20,f-x*.2,m-32),t.lineTo(f+x*.2,m-32),t.quadraticCurveTo(f+x*.3,m-20,f+x*.62,m-14),t.fill()}t.fillRect(f-2,d-160,4,40)}else if(n==="cliff"){for(let a=0;a<3;a++)for(let o=0;o<15;o++){let l=(o+s())/15*e,c=s.range(90,190);Il(t,s,l,r-470+a*165+s.range(-30,30),c*s.range(2.2,3.6),c,["#8b9dbb","#a9b8cc","#f2dfc0"][a],["#6b7da0","#8c9fbb","#cdbfb8"][a],["#4a5a7e","#6d80a2","#98a0b4"][a])}t.fillStyle="rgba(255,238,190,.55)";for(let a=0;a<9;a++){let o=e*(.42+a*.021),l=s.range(8,26);t.beginPath(),t.moveTo(o,r-250),t.lineTo(o+l,r-250),t.lineTo(o+l*2-60,r+8),t.lineTo(o-80,r+8),t.globalAlpha=.3,t.fill(),t.globalAlpha=1}for(let a=0;a<10;a++){let o=s()*e,l=s.range(30,110),c=s.range(24,90);t.fillStyle="#7f93ad",t.beginPath(),t.moveTo(o-l,r+10),t.lineTo(o-l*.6,r-c*.8),t.lineTo(o-l*.1,r-c),t.lineTo(o+l*.5,r-c*.7),t.lineTo(o+l,r+10),t.fill()}}else{Ih(t,s,e,r,"190,110,255",.9);for(let f=0;f<700;f++){t.fillStyle=`rgba(255,${200+s()*55|0},255,${.3+s()*.7})`;let d=s()<.05?3.4:s.range(1,2);t.fillRect(s()*e,s()*r*.9,d,d)}let a=e*.6,o=r-430,l=135,c=t.createRadialGradient(a,o,l*.9,a,o,l*2.2);c.addColorStop(0,"rgba(255,170,240,.55)"),c.addColorStop(1,"rgba(255,120,240,0)"),t.fillStyle=c,t.fillRect(a-400,o-400,800,800),t.fillStyle="#fff1fb",t.beginPath(),t.arc(a,o,l,0,ne),t.fill(),t.fillStyle="#f5c6ee";for(let[f,d,p]of[[-50,-30,34],[40,50,26],[30,-60,18],[-20,70,20],[80,-8,14]])t.beginPath(),t.arc(a+f,o+d,p,0,ne),t.fill();for(let f=0;f<9;f++){let d=s.range(40,90);Il(t,s,(f+s())/9*e,r-s.range(90,260),d*4,d,"#8a49c9","#6433ab","#43218a")}for(let f=0;f<3;f++)for(let d=-20;d<e;){let p=s.range(34,92),x=s.range(50,230-f*40),m=r+50;t.fillStyle=["#3d1f86","#2a1568","#190c48"][f],t.fillRect(d,m-x,p,x),s()<.3&&t.fillRect(d+p/2-2,m-x-40,4,40);for(let g=m-x+8;g<m-8;g+=11)for(let y=d+5;y<d+p-6;y+=9)s()<.33&&(t.fillStyle=s.pick(["#ffd76b","#5ff4ff","#ff7fe0","#ffd76b"]),t.globalAlpha=.35+f*.3,t.fillRect(y,g,4,5),t.globalAlpha=1);s()<.2&&(t.fillStyle=s.pick(["#ff4fd8","#39f0ff","#ffe14f"]),t.fillRect(d+6,m-x+10,9,Math.min(x-20,70))),d+=p+s.range(-4,14)}let h=e*.44,u=r+30;t.strokeStyle="#ff5fc8",t.lineWidth=9,t.shadowColor="#ff2fc0",t.shadowBlur=26,t.beginPath(),t.moveTo(h-70,u),t.lineTo(h-60,u-190),t.moveTo(h+70,u),t.lineTo(h+60,u-190),t.moveTo(h-86,u-140),t.lineTo(h+86,u-140),t.moveTo(h-112,u-200),t.quadraticCurveTo(h,u-182,h+112,u-200),t.stroke(),t.shadowBlur=0}}function wd(n,t){let e=ar(4096,1024,(r,a,o)=>sv(n,r,a,o));e.wrapS=Gs,e.generateMipmaps=!1,e.minFilter=Xe;let i=new be({side:Ye,depthWrite:!1,uniforms:{...te,uTex:{value:e},a:{value:Me(t.skyTop)},b:{value:Me(t.skyMid)},c:{value:Me(t.skyLow)},uDrift:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`${ui} uniform sampler2D uTex;uniform vec3 a,b,c;uniform float uDrift;varying vec3 vP;
      void main(){ vec3 d=normalize(vP); float y=d.y; vec3 k=mix(c,b,smoothstep(-.01,.2,y)); k=mix(k,a,smoothstep(.15,.7,y)); float hz=(.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz)))*smoothstep(.3,.0,y); k=mix(k,min(c*1.06,vec3(1.)),hz*.4); // warmer toward the sun
      float u=atan(d.x,-d.z)/3.14159+.5; float v=(y+.09)/.75; 
      vec4 t=texture2D(uTex,vec2(u+uTime*uDrift*step(.24,v),clamp(v,.001,.999))); t.a*=1.-smoothstep(.9,1.,v); k=mix(k,t.rgb,t.a);
      k=mix(k,mix(vec3(dot(k,vec3(.33))),k,.45)*vec3(.5,.56,.68),uRain*.72); if(y<0.)k=mix(k,mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8),smoothstep(0.,-.06,y));
      gl_FragColor=vec4(k+uFlash*vec3(.6,.65,.75),1.); }`});e.premultiplyAlpha=!1;let s=new jt(new de(10,48,32),i);return s.frustumCulled=!1,s.renderOrder=-10,s}var Ad=(n,t,e)=>new D(n,t,e),Nt=(n,t,e,i=8)=>new $e(n,t,e,i),St=(n,t,e)=>new vi(n,t,e),ei=(n,t,e=8)=>new gi(n,t,e),Ie=(n,t=12,e=8)=>new de(n,t,e);function or(n,t,e,i=.16){let s=new ds(n,t),r=s.attributes.position,a=s.attributes.normal;for(let o=0;o<r.count;o++){let l=r.getX(o)/n,c=r.getY(o)/n,h=r.getZ(o)/n,u=1+i*(Je(l*2.6+e,c*2.6+h*1.9)+.5*Je(h*5+e,l*5+c*4));r.setXYZ(o,r.getX(o)*u,r.getY(o)*u*(c<-.2?.72:1),r.getZ(o)*u),a.setXYZ(o,l,c,h)}return s}function Jn(n,t,e,i=.17){if(t<2)return or(n,t,e);let s=[];for(let c=0;c<13;c++){let h=1-(c+.5)/6.5,u=c*2.4+e*1.7,f=Math.sqrt(1-h*h);s.push([Math.cos(u)*f,h,Math.sin(u)*f])}let r=new ds(n,t),a=r.attributes.position,o=r.attributes.normal,l=Ad();for(let c=0;c<a.count;c++){let h=a.getX(c)/n,u=a.getY(c)/n,f=a.getZ(c)/n,d=-1,p;for(let m of s){let g=m[0]*h+m[1]*u+m[2]*f;g>d&&(d=g,p=m)}let x=.97+i*Math.max(-.7,1-(1-d)/.13);l.set(h+(h-p[0])*1.15,u+(u-p[1])*1.15,f+(f-p[2])*1.15).normalize(),a.setXYZ(c,h*n*x,u*n*x*(u<-.2?.72:1),f*n*x),o.setXYZ(c,l.x,l.y,l.z)}return r}function Se(n,t,e,i=7){let s=new Hn(n.map(o=>Ad(...o))),r=new kr(s,8,1,i,!1),a=r.attributes.position;for(let o=0;o<=8;o++){let l=s.getPointAt(o/8),c=At(t,e,o/8);for(let h=0;h<=i;h++){let u=o*(i+1)+h;a.setXYZ(u,l.x+(a.getX(u)-l.x)*c,l.y+(a.getY(u)-l.y)*c,l.z+(a.getZ(u)-l.z)*c)}}return r}var Td={pine:["#4fa873","#256b5c",0,"#7a5444","#5c3c38"],snowpine:["#ffffff","#5d93a6",0,"#7a6470","#574a5e"],starpine:["#d9fff0","#5aa6b8",.12,"#b7a2dc","#8272ba"]},Ed={sakura:["#6b4550","#8c5f62",0,[["#ffb9d6","#f07fb0"],["#ffd0e3","#f594bf"],["#ff9fc8","#e36fa6"]]],neon:["#2c1b66","#5a3fc0",.42,[["#ff62d6","#9b2fd0"],["#ff8be6","#b23be0"],["#c95cff","#6a2bc4"]]],maple:["#4e3038","#7d5048",0,[["#ff7a42","#cf3a34"],["#ff9c4a","#dd5434"],["#f0523c","#b52a3a"]]],astral:["#7a6bb0","#c3b4ea",.16,[["#fffbe6","#f0c8f0"],["#fff0b8","#ffc0dc"],["#ffffff","#cfc0f6"]]]};function ca(n,t){let e=t?3:1,i=[];if(Ed[n]){let[s,r,a,o]=Ed[n];i.push({g:Se([[0,-.4,0],[.18,1.3,.05],[-.12,2.7,0],[.1,4.4,.1]],.42,.2),c:r,c2:s}),t&&(i.push({g:Se([[0,2.2,0],[1.1,3.2,.3],[2,4.4,.5]],.19,.08,5),c:r}),i.push({g:Se([[-.05,2.5,0],[-1,3.5,-.5],[-1.9,4.6,-.7]],.17,.08,5),c:r}));let l=[[0,5.9,0,2.05,0],[1.95,5,.6,1.5,1],[-1.85,5.2,-.6,1.55,2],[.3,4.9,1.75,1.4,1],[-.4,5.1,-1.8,1.45,0]];for(let[c,h,u,f,d]of t?l:l.slice(0,3))i.push({g:Jn(f,e,c*3+h),p:[c,h,u],c:o[d][0],c2:o[d][1],e:a})}else if(Td[n]){let[s,r,a,o,l]=Td[n];i.push({g:Se([[0,-.4,0],[.05,2,0],[0,7,0]],.32,.1),c:o,c2:l});for(let c=0;c<4;c++){let h=new gi(2.4-c*.48,2.9-c*.2,t?14:7,t?2:1),u=h.attributes.position;if(t)for(let f=0;f<u.count;f++){let d=Math.atan2(u.getZ(f),u.getX(f)),p=1+.13*Math.sin(d*7+c*2);u.getY(f)<1.2&&u.setXYZ(f,u.getX(f)*p,u.getY(f)-.12*Math.sin(d*7+c),u.getZ(f)*p)}i.push({g:h,p:[0,2.9+c*1.65,0],r:[0,c,0],c:s,c2:r,e:a})}}else if(n==="pine2"){i.push({g:Se([[0,-.4,0],[.5,1.6,.1],[-.2,3.2,0],[.7,5,0]],.36,.14),c:"#8a6150",c2:"#5f4240"}),t&&i.push({g:Se([[0,2.9,0],[-1,3.6,.3],[-1.9,4,.4]],.16,.08,5),c:"#7a5444"});for(let[s,r,a,o]of[[.9,5.4,0,1.75],[-1.7,4.3,.4,1.3],[1.9,4.3,-.7,1.15],[.1,4.7,1.3,1.1]])i.push({g:Jn(o,e,s+r),p:[s,r,a],s:[1.15,.5,1.05],c:"#5fae72",c2:"#2c7362"})}else if(n==="neon2"){i.push({g:Se([[0,-.4,0],[0,3,0],[0,7,0]],.3,.1),c:"#3a2690"});for(let s=0;s<4;s++)i.push({g:new gi(2.1-s*.42,2.8,6),p:[0,4+s*1.6,0],r:[0,s*.5,0],c:"#45e6e0",c2:"#2a55c8",e:.35})}else if(n==="bamboo"||n==="moso"){let[s,r,a,o,l,c]=n==="moso"?["#a8cf6a","#5f8f4a","#a4d873","#4d9a62",0,0]:["#7dffb0","#22a07c","#5dffc0","#1a9c8c",.45,.3];for(let h=0;h<5;h++){let u=h*1.256,f=Math.cos(u)*.55,d=Math.sin(u)*.55,p=8+h%3;i.push({g:Se([[f,-.3,d],[f*1.2,p*.5,d*1.2],[f*2.4,p,d*2.4]],.12,.07,5),c:s,c2:r,e:l}),i.push({g:Jn(.8,t?2:1,h),p:[f*2.35,p-.45,d*2.35],s:[1.05,1.3,1.05],c:a,c2:o,e:c}),t&&h<3&&i.push({g:or(.5,1,h+4,.3),p:[f*1.9-d*.9,p-2.1-h*.5,d*1.9+f*.9],s:[1.35,.7,1.1],c:a,c2:o,e:c})}}else if(n==="ginkgo"){i.push({g:Se([[0,-.4,0],[.1,2,0],[0,5.5,0]],.36,.14),c:"#8a6a58",c2:"#5f443e"});for(let[s,r,a,o,l]of[[0,4.6,0,2.1,1],[.7,6.1,.4,1.6,1.05],[-.6,6.4,-.3,1.5,1.1],[0,7.9,0,1.05,1.35]])i.push({g:Jn(o,e,s*3+r),p:[s,r,a],s:[1,l,1],c:"#ffdc52",c2:"#e79a2c"})}else if(n==="willow"){i.push({g:Se([[0,-.4,0],[.35,1.4,.1],[-.1,3,0],[.1,4.8,0]],.46,.2),c:"#7d6a5a",c2:"#4e4648"}),i.push({g:Jn(2.2,e,3),p:[0,5.3,0],s:[1.15,.74,1.15],c:"#b8e07e",c2:"#5fa566"});let s=t?17:8;for(let r=0;r<s;r++){let a=r*2.4,o=r%3,l=[2.35,1.95,1.4][o]+r%2*.12,c=2.5+r*7%5*.42,h=.05+o*.02;i.push({g:t?new de(1,5,4).scale(.31,c*.56,.31):ei(.62,c,5),p:[Math.cos(a)*l*.94,5.3-c/2,Math.sin(a)*l*.94],r:[Math.PI+Math.sin(a)*h,a,Math.cos(a)*h],s:[1,1,.8],c:r%2?"#b2da78":"#93c56a",c2:"#4b9060"})}}else if(n==="icicle")for(let[s,r,a,o,l,c]of[[0,0,6.6,.85,0,.04],[.8,.3,4.2,.6,.1,-.26],[-.75,.4,3.6,.55,.12,.3],[.1,-.8,3,.5,-.3,0]])i.push({g:Nt(o,o*.8,a*.72,6),p:[s,a*.36,r],r:[l,.4,c],c:"#c9ecff",c2:"#6ea9e6",e:.18},{g:ei(o,a*.28,6),p:[s-Math.sin(c)*a*.5,a*.36+a*.5*Math.cos(c),r+Math.sin(l)*a*.5],r:[l,.4,c],c:"#ffffff",c2:"#bfe6ff",e:.2});else if(n==="palm"){i.push({g:Se([[0,-.4,0],[.5,2.4,0],[.55,5,0],[0,7.7,0]],.34,.2),c:"#c99a66",c2:"#8f6448"});let s=t?9:6;for(let r=0;r<s;r++){let a=r/s*ne,o=r%2?.5:.1,l=new de(1,t?8:5,4),c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h)*.5+.5;c.setXYZ(h,u*3,o*Math.sin(u*2.2)*1.6-u*u*1.5+c.getY(h)*.1,c.getZ(h)*.46*(1-u*.45))}l.computeVertexNormals(),i.push({g:l,p:[0,7.7,0],r:[0,a,0],c:"#8fd25a",c2:"#3a9457"})}for(let r=0;r<3;r++)i.push({g:Ie(.24,8,6),p:[Math.cos(r*2.1)*.3,7.4,Math.sin(r*2.1)*.3],c:"#a5683c"})}else if(n==="cactus"){let s=t?9:6,r={c:"#7cc06a",c2:"#3f8a60"};i.push({g:Se([[0,-.4,0],[0,2.4,0],[0,4.6,0]],.5,.42,s),...r},{g:Ie(.43,s,6),p:[0,4.6,0],c:"#7cc06a"});for(let[a,o,l]of[[1,1.9,1.9],[-1,2.6,1.4]])i.push({g:Se([[0,o,0],[a*.85,o+.05,0],[a*1.05,o+.5,0],[a*1.05,o+l,0]],.3,.27,s),...r},{g:Ie(.28,s,6),p:[a*1.05,o+l,0],c:"#7cc06a"});i.push({g:Ie(.2,7,5),p:[.1,5.05,0],c:"#ff6f9c"})}else if(n==="char"){let s="#5b4450",r="#2a1a26";i.push({g:Se([[0,-.4,0],[.25,1.8,.1],[-.15,3.6,0],[.2,6.6,.2]],.44,.1),c:s,c2:r});for(let[a,o]of[[[0,2.4,0],[1.7,5,.5]],[[0,3,0],[-1.6,5.4,-.6]],[[0,3.6,0],[.5,5.9,-1.5]],[[0,2.8,0],[-.4,5.2,1.6]]].slice(0,t?4:2))i.push({g:Se([a,[(a[0]+o[0])*.62,(a[1]+o[1])*.47,(a[2]+o[2])*.62],o],.2,.05,5),c:s,c2:r});for(let[a,o,l,c]of[[1.6,5.1,.5,.75],[-1.5,5.5,-.6,.8],[.2,6.6,.2,.7],[.5,5.9,-1.4,.6],[-.4,5.2,1.5,.6]].slice(0,t?5:3))i.push({g:or(c,t?2:1,a+o,.3),p:[a,o,l],s:[1.2,.7,1.2],c:"#ffa03c",c2:"#c8301f",e:.38})}else{for(let[s,r,a,o,l,c]of[[0,0,7.4,.95,.03,.05],[.9,.35,4.6,.65,.1,-.24],[-.85,.3,3.9,.6,.14,.28],[.1,-.9,3.2,.55,-.3,0]])i.push({g:ei(o,a,5),p:[s,a*.46,r],r:[l,a,c],c:"#6d5a80",c2:"#33243c"});i.push({g:Nt(1.05,1.5,.28,9),p:[0,.06,0],c:"#ff7a2a",e:.8})}return pe(i)}function Rd(n,t,e,i,s,r,a=.22){let o=[],l=[],u=(p,x,m,g)=>{let y=At(e,n,m),b=At(i,t,m),_=s*Math.pow(1-m,1.55)+r*m*m*Math.pow(Math.abs(x),3)+g;return p===0?[x*y,_,b]:p===1?[y,_,-x*b]:p===2?[-x*y,_,-b]:[-y,_,x*b]},f=p=>{let x=o.length/3;for(let m of p)for(let g of m)o.push(...g);for(let m=0;m<p.length-1;m++)for(let g=0;g<8;g++){let y=x+m*9+g;l.push(y,y+8+1,y+1,y+1,y+8+1,y+8+2)}};for(let p=0;p<4;p++){let x=(g,y)=>Array.from({length:9},(b,_)=>u(p,_/8*2-1,g,y));f(Array.from({length:5},(g,y)=>x(y/4,0))),f([x(1,0),x(1,-a)]);let m=x(1,-a);f([m,m.map(([g,,y])=>[g*.5,-a*.4,y*.5]),m.map(()=>[0,-a*.4,0])]),f([m.map(()=>[0,s,0]),x(0,0)])}let d=new _e;return d.setAttribute("position",new Bt(o,3)),d.setIndex(l),d.computeVertexNormals(),d}function Lh(n,t,e,i,s,r,a,o,l,c,h,u=0){if(n.push({g:Rd(e,i,s,r,a,o),p:[0,t,0],c:l,c2:c}),h)for(let f of[-1,1])for(let d of[-1,1])n.push({g:Se([0,.33,.66,1].map(p=>[f*At(s,e*1.015,p),a*Math.pow(1-p,1.55)+o*p*p+.04,d*At(r,i*1.015,p)]),.09,.15,5),p:[0,t,0],c:h,e:u})}var la=(n,t,e,i)=>{let s=new vi(n,t,e,14,1,1),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=Math.abs(r.getX(a))/(n/2);r.setY(a,r.getY(a)+i*o*o*o)}return s.computeVertexNormals(),s},Dl=(n,t,e,i,s=4,r=.13)=>{let a=l=>t-i*(1-(l*2-1)**2),o=[{g:Se([0,.25,.5,.75,1].map(l=>[(l-.5)*n,a(l),e]),r,r,6),c:"#f3dfae",c2:"#d9b878"}];for(let l=0;l<s;l++){let c=(l+1)/(s+1),h=(c-.5)*n;for(let u=0;u<3;u++)o.push({g:St(.3,.34,.05),p:[h+(u%2?.13:-.05),a(c)-.24-u*.27,e+.05],r:[0,0,u%2?.2:-.2],c:"#ffffff"})}return o};function xn(n,t=1,e){let[i,s,r]=e||(n?["#ff4fd8","#3df6ff",1]:["#e8483f","#3a2438",0]);return pe([{g:Nt(.3,.36,7,14),p:[-3.4,3.5,0],r:[0,0,-.045],c:i,e:r},{g:Nt(.3,.36,7,14),p:[3.4,3.5,0],r:[0,0,.045],c:i,e:r},{g:Nt(.46,.52,.9,14),p:[-3.56,.35,0],c:s,e:r},{g:Nt(.46,.52,.9,14),p:[3.56,.35,0],c:s,e:r},{g:St(8.2,.42,.4),p:[0,5.5,0],c:i,e:r},{g:la(9.3,.46,.62,.3),p:[0,7,0],c:i,e:r},{g:la(10.1,.36,.92,.5),p:[0,7.42,0],c:s,e:r*.8},{g:St(.86,1.12,.3),p:[0,6.25,0],c:s,e:r},...n?[]:[{g:St(.56,.82,.36),p:[0,6.25,0],c:"#ffd76b"},...[-1,1].flatMap(a=>[{g:St(.5,.2,.62),p:[a*3.32,5.8,0],c:s},{g:Nt(.4,.4,.2,14),p:[a*3.24,6.66,0],c:s}]),...Dl(6.1,5.1,.12,.55)]].map(a=>({...a,p:(a.p||[0,0,0]).map(o=>o*t),s:t})))}function Pn(n,t){let[e,i]=t||(n?["#4a3aa0","#5ff4ff"]:["#b9b3bd","#ffe08a"]),s=[{g:Nt(.5,.58,.2,6),p:[0,.1,0],c:e},{g:Nt(.34,.44,.18,6),p:[0,.28,0],c:e},{g:Nt(.16,.2,1.05,8),p:[0,.85,0],c:e},{g:Nt(.44,.26,.22,6),p:[0,1.4,0],c:e},{g:Nt(.25,.25,.45,6),p:[0,1.7,0],c:i,e:1},{g:Nt(.36,.7,.13,6),p:[0,1.99,0],c:e},{g:Nt(.06,.4,.34,6),p:[0,2.2,0],c:e},{g:Ie(.11,8,6),p:[0,2.44,0],c:e}];for(let r=0;r<6;r++){let a=r/6*ne;s.push({g:St(.055,.45,.055),p:[Math.sin(a)*.255,1.7,Math.cos(a)*.255],r:[0,a,0],c:e})}return pe(s)}function Dh(n=13){let t=[],i=s=>1.5*Math.cos(s*Math.PI);for(let s=0;s<14;s++){let r=s/13-.5,a=i(r),o=[Math.sin(r*Math.PI)*.36,0,0];t.push({g:St(3,.2,n/14*.9),p:[0,a,r*n],r:o,c:s%2?"#cf9162":"#bd7d50"});for(let l of[-1,1])t.push({g:St(.18,.16,n/14+.16),p:[l*1.5,a+1,r*n],r:o,c:"#e8483f"},{g:St(.1,.1,n/14+.16),p:[l*1.5,a+.55,r*n],r:o,c:"#c93a38"},{g:St(.22,.34,n/14+.16),p:[l*1.42,a-.2,r*n],r:o,c:"#b8342f"}),(s%3===0||s===13)&&t.push({g:St(.2,1.3,.2),p:[l*1.5,a+.5,r*n],c:"#e8483f"})}for(let s of[-1,1])for(let r of[-.5,.5])t.push({g:Nt(.19,.21,1.9,9),p:[s*1.5,.55,r*n],c:"#e8483f"},{g:Nt(.23,.23,.14,9),p:[s*1.5,1.5,r*n],c:"#3a2438"},{g:Ie(.2,9,7),p:[s*1.5,1.7,r*n],s:[1,1.25,1],c:"#ffd45e"});return pe(t)}function Cd(){let n=[];for(let t=0;t<5;t++)n.push({g:Nt(2.2-t*.25,2.45-t*.25,3,18),p:[0,1.5+t*3,0],c:t%2?"#ff5a50":"#fff7ea"});n.push({g:Nt(1.9,1.9,.35,18),p:[0,15.1,0],c:"#3a3f5c"},{g:Nt(.95,.95,1.9,12),p:[0,16.2,0],c:"#fff3a8",e:1},{g:new gi(1.5,1.5,18),p:[0,17.9,0],c:"#ff5a50"},{g:St(4,2.6,3.4),p:[3.2,1.3,.6],c:"#fff7ea"},{g:new gi(3.4,1.6,4),p:[3.2,3.3,.6],r:[0,.785,0],c:"#3f6fb0"});for(let t=0;t<12;t++){let e=t/12*ne;n.push({g:Nt(.045,.045,.85,5),p:[Math.cos(e)*1.8,15.7,Math.sin(e)*1.8],c:"#3a3f5c"})}n.push({g:new yi(1.8,.06,5,24),p:[0,16.1,0],r:[Math.PI/2,0,0],c:"#3a3f5c"},{g:Ie(.22,8,6),p:[0,18.75,0],c:"#ffd45e"},{g:Nt(2.6,2.8,.5,18),p:[0,.15,0],c:"#9aa0b8"});for(let t=0;t<4;t++){let e=1.1+t*.9,i=3.2+t*3,s=2.42-i/3*.25;n.push({g:St(.62,1.05,.2),p:[Math.sin(e)*s,i,Math.cos(e)*s],r:[0,e,0],c:"#33406f"},{g:St(.4,.8,.22),p:[Math.sin(e)*s,i,Math.cos(e)*s],r:[0,e,0],c:"#ffe08a",e:.8})}return n.push({g:St(.9,1.5,.12),p:[3.4,.85,2.36],c:"#8a5a48"},{g:St(.7,.7,.12),p:[4.6,1.5,2.36],c:"#ffe08a",e:.6}),pe(n)}function Nh(n){let t=n?"#3b2a8c":"#fff1de",e=n?"#ff4fd8":"#e8483f",[i,s]=n?["#4a38b8","#22166a"]:["#63739f","#414e7c"],r=n?"#2c1f74":"#b9b3bd",a=n?"#3df6ff":"#e9c25a",o=n?"#ffe14f":"#ffd98a",l=n?1:0,c=[];c.push({g:St(15,1,10.4),p:[0,.4,0],c:r},{g:St(12.6,.3,8.2),p:[0,1,0],c:n?"#3a2a8c":"#a8765a"});for(let h=0;h<4;h++)c.push({g:St(4.4,.25,.75),p:[0,.9-h*.25,5.4+h*.55],c:r});for(let h of[-1,1])c.push({g:St(.34,.9,2.6),p:[h*2.4,.55,6.2],c:e,e:l});for(let h=0;h<2;h++){let u=1+h*5.7,f=1-h*.32;c.push({g:St(10*f,4.2,6*f),p:[0,u+2,0],c:t},{g:St(10.3*f,.3,6.3*f),p:[0,u+3.75,0],c:e,e:l},{g:St(10.2*f,.24,6.2*f),p:[0,u+.35,0],c:e,e:l});for(let d=-2;d<=2;d++)c.push({g:Nt(.2,.2,4.2,9),p:[d*2.6*f,u+2,3.5*f],c:e,e:l});for(let d=-1;d<=1;d++)if(d||h){c.push({g:St(1.9*f,2.2,.12),p:[d*2.6*f+0,u+2,3.04*f],c:o,e:n?1:.7});for(let p of[-1,0,1])c.push({g:St(.09,2.2,.16),p:[(d*2.6+p*.62)*f,u+2,3.06*f],c:n?"#22166a":"#8a5a48"});c.push({g:St(1.9*f,.09,.16),p:[d*2.6*f,u+2.2,3.06*f],c:n?"#22166a":"#8a5a48"})}else c.push({g:St(2,3,.12),p:[0,u+1.6,3.04],c:n?"#ff8be6":"#8a5a48",e:l*.6},{g:St(.1,3,.18),p:[0,u+1.6,3.06],c:n?"#22166a":"#5c3c38"});if(h)for(let d of[-1,1])c.push({g:St(9,.12,.12),p:[0,u+1,d*3.1],c:e,e:l});Lh(c,u+4,8.1*f,5.9*f,h?2.7:3.2,h?.35:1.9,h?2.5:2,.75,i,s,a,l),n&&c.push({g:St(15.2*f,.12,.12),p:[0,u+3.86,5.9*f],c:"#3df6ff",e:1});for(let d of[-1,1])c.push({g:Nt(.03,.03,.5,4),p:[d*6.6*f,u+3.65,4.8*f],c:"#3a2438"},{g:Ie(.42,9,7),p:[d*6.6*f,u+3.1,4.8*f],s:[1,1.2,1],c:n?"#ff6fe0":"#ff6a4a",c2:n?"#ff4fd8":"#ffb45a",e:n?1:.6})}c.push({g:la(6.4,.46,.8,.35),p:[0,13.35,0],c:e,e:l});for(let h of[-1,1])for(let u of[-1,1])c.push({g:St(.2,1.9,.18),p:[h*2.75,14.1,u*.32],r:[u*.5,0,0],c:a,e:l});for(let h of[-1.5,0,1.5])c.push({g:Nt(.2,.2,1.3,8),p:[h,13.75,0],r:[Math.PI/2,0,0],c:a,e:l});return n||c.push(...Dl(4.8,4.75,3.75,.45,3,.16)),pe(c)}function Pd(n){let t=new ds(1,1),e=t.attributes.position;for(let i=0;i<e.count;i++){let s=1+.3*Je(e.getX(i)*2+n,e.getY(i)*2+e.getZ(i)*3);e.setXYZ(i,e.getX(i)*s,e.getY(i)*s*.7,e.getZ(i)*s)}return t.computeVertexNormals(),t}function Id(n=5){let t=[{g:St(9,1,9),p:[0,.4,0],c:"#b7a9a6"},...[0,1,2].map(i=>({g:St(2.6,.3,.7),p:[0,.7-i*.28,4.7+i*.55],c:"#a3969a"}))];for(let i=0;i<n;i++){let s=1-i*.13,r=.9+i*3.5;t.push({g:St(5.4*s,2.3,5.4*s),p:[0,r+1.15,0],c:"#fff0d6"});for(let l of[-1,1])for(let c of[-1,1])t.push({g:St(.34,2.4,.34),p:[l*2.7*s,r+1.15,c*2.7*s],c:"#c8382f"});for(let[l,c,h,u]of[[0,2.72,1.5,.1],[0,-2.72,1.5,.1],[2.72,0,.1,1.5],[-2.72,0,.1,1.5]])t.push({g:St(h*s,1.4,u*s),p:[l*s,r+1.1,c*s],c:"#ffd76b",e:.7});let a=4.25*s,o=i<n-1?2.75*(1-(i+1)*.13):.3;Lh(t,r+2.3,a,a,o,o,i<n-1?1.2:1.7,.5,"#5a688f","#3a4470","#e9c25a");for(let[l,c,h,u]of[[0,1,1,0],[0,-1,1,0],[1,0,0,1],[-1,0,0,1]])t.push({g:St(h?6.1*s:.14,.14,u?6.1*s:.14),p:[l*3.05*s,r+.72,c*3.05*s],c:"#c8382f"},{g:St(h?6.3*s:.4,.18,u?6.3*s:.4),p:[l*2.98*s,r+.1,c*2.98*s],c:"#a8322c"},{g:St(h?1.6*s:.13*s,.1,u?1.6*s:.13*s),p:[l*2.74*s,r+1.15,c*2.74*s],c:"#8a3a30"},{g:St(h?.1:.13*s,1.4,u?.1:.13*s),p:[l*2.74*s,r+1.1,c*2.74*s],c:"#8a3a30"});for(let l of[-1,1])for(let c of[-1,1])t.push({g:ei(.17,.42,6),p:[l*a*.97,r+2.22,c*a*.97],c:"#ffd45e"})}let e=.9+n*3.5;t.push({g:Nt(.09,.14,4,8),p:[0,e+1.8,0],c:"#e7b83f"});for(let i=0;i<4;i++)t.push({g:Nt(.55-i*.09,.55-i*.09,.14,12),p:[0,e+1+i*.6,0],c:"#ffd45e"});return pe(t)}function Ld(n,t){let e=[],i=Math.round(n/1.15),s=r=>-t*4*r*(1-r);for(let r=0;r<i;r++){let a=(r+.5)/i;e.push({g:St(3.4,.18,n/i*.82),p:[0,s(a),(a-.5)*n],r:[-Math.atan(t*4*(2*a-1)/n),0,0],c:r%3?"#c08a5a":"#a87248"})}for(let r of[-1,1]){let a=[0,.25,.5,.75,1];for(let[o,l]of[[.02,.09],[1.25,.08]])e.push({g:Se(a.map(c=>[r*1.75,s(c)+o,(c-.5)*n]),l,l,5),c:"#e9cf9c"});for(let o=1;o<12;o++){let l=o/12;e.push({g:Nt(.045,.045,1.25,5),p:[r*1.75,s(l)+.63,(l-.5)*n],c:"#d8b880"})}for(let o of[-1,1])e.push({g:Nt(.24,.3,3.2,9),p:[r*1.85,.6,o*n/2],c:"#c8382f"},{g:Nt(.32,.32,.25,9),p:[r*1.85,2.25,o*n/2],c:"#3a2438"})}return pe(e)}function Dd(){let n=[{g:new Oi(2.4,20,.3,5.7),r:[-Math.PI/2,0,0],p:[0,.05,0],c:"#4fae72"}],t=(e,i,s,r,a,o,l)=>{for(let c=0;c<i;c++){let h=c/i*ne+l,u=new re().makeRotationY(h).multiply(new re().makeRotationX(s)).multiply(new re().makeTranslation(0,r*.52,0)).multiply(new re().makeScale(.42*e,r*.55,.16*e));n.push({g:Ie(1,8,7),m:u,c:a,c2:o,e:.4})}};return t(1.1,9,1.05,1.9,"#ffd9ec","#ff8fbf",0),t(1,8,.62,1.75,"#ffe6f3","#ff9fc9",.35),t(.85,6,.24,1.55,"#fff2f8","#ffb4d6",.1),n.push({g:Nt(.42,.26,.5,12),p:[0,.75,0],c:"#ffe27a",e:.6}),pe(n)}function Nd(){return pe([{g:St(.95,.12,.95),p:[0,.06,0],c:"#8a5f48"},{g:St(.66,.8,.66),p:[0,.52,0],c:"#ffd27a",c2:"#ff9f45",e:.9},{g:St(.76,.1,.76),p:[0,.96,0],c:"#5a3a3c"}])}function Ud(){let n={c:"#a4b79a",c2:"#66806f"},t=[{g:Nt(4.4,4.9,.9,14),p:[0,.3,0],c:"#8f9b98"},{g:or(3,3,4,.06),p:[0,3,0],s:[1.12,.86,1],...n},{g:Ie(2.1,20,14),p:[0,2.6,1.35],s:[1.05,.92,.7],c:"#d8dfbd",c2:"#a7b592"},{g:Ie(2.25,20,14),p:[0,4.9,.9],s:[1.22,.66,.95],...n}];for(let e of[-1,1])t.push({g:Ie(.78,14,10),p:[e*1.5,6.05,1.25],...n},{g:Ie(.5,12,9),p:[e*1.62,6.12,1.74],c:"#ffd45e",e:.5},{g:St(.62,.14,.12),p:[e*1.66,6.12,2.22],c:"#22303a"},{g:Ie(1.25,14,10),p:[e*2.75,1.7,.7],s:[.8,1,1.35],...n},{g:Ie(.62,10,8),p:[e*1.75,.95,2.75],s:[1.2,.5,1.3],...n},{g:Nt(.42,.55,2.4,9),p:[e*1.75,2,2.35],r:[-.12,0,e*.08],...n});for(let[e,i,s,r]of[[-1.5,5,-1.3,.95],[1.7,4.5,-1.5,1.05],[.2,5.2,-1.6,.9],[-2.9,3.4,-.6,.8]])t.push({g:Jn(r,2,e+i),p:[e,i,s],s:[1.2,.55,1.1],c:"#8fcf6e",c2:"#4e9460"});for(let[e,i,s,r]of[[-2.35,4.2,1.2,.2],[-2.6,3.7,1.6,.15],[2.45,4.1,1.2,.2],[2.75,3.5,1.4,.16],[2.2,3.3,2,.13]])t.push({g:Ie(r,8,6),p:[e,i,s],c:"#c3d0a8"});return t.push(...Dl(5.3,4.15,2.75,.95,5,.17),{g:new yi(1.75,.07,6,24,Math.PI),p:[0,4.95,2.25],r:[.5,0,Math.PI],c:"#4b6257"},{g:Nt(.62,.78,.35,8),p:[0,6.5,.7],c:"#8f9b98"},{g:Nt(.5,.5,.85,8),p:[0,7.05,.7],c:"#ffe08a",e:1},{g:ei(1.05,.8,8),p:[0,7.85,.7],c:"#7c8a86"}),pe(t)}function Fd(){let n={c:"#b5483f"},t=[{g:St(8,1.1,8),p:[0,.4,0],c:"#a9b3cc"},{g:St(7,.35,7),p:[0,1.1,0],c:"#ffffff"}];for(let i of[-1,1])for(let s of[-1,1])t.push({g:Nt(.27,.33,6.4,10),p:[i*2.55,4.2,s*2.55],r:[s*.05,0,-i*.05],...n});for(let i of[-1,1])t.push({g:St(6.6,.36,.36),p:[0,6.9,i*2.45],...n},{g:St(.36,.36,6.6),p:[i*2.45,6.9,0],...n});Lh(t,7.15,4.7,4.7,1.5,.3,2.9,.75,"#4f639e","#33426f"),t.push({g:Rd(4.45,4.45,1.6,.42,2.85,.72,.34),p:[0,7.5,0],c:"#ffffff",c2:"#e3edfc"},{g:la(4,.4,.66,.24),p:[0,10.4,0],c:"#b5483f"},{g:la(3.7,.2,.7,.24),p:[0,10.68,0],c:"#ffffff"});let e=[[.01,3.1],[.7,3.05],[1.12,2.7],[1.28,2],[1.36,.9],[1.5,.2],[1.62,0]].map(([i,s])=>new pt(i,s)).reverse();t.push({g:new An(e,24),p:[0,2.9,0],c:"#e8bd55",c2:"#a7742f"},{g:new yi(1.35,.09,6,24),p:[0,4.1,0],r:[Math.PI/2,0,0],c:"#fff0a8"},{g:Nt(.12,.12,1.1,8),p:[0,6.4,0],c:"#5a4a3a"},{g:Nt(.2,.2,3.4,9),p:[0,4,3.1],r:[Math.PI/2,0,0],c:"#c99a66"});for(let[i]of[[3.7],[-3.7]])for(let s=0;s<4;s++)t.push({g:ei(.11,.7+s%2*.4,6),p:[i-Math.sign(i)*s*.8,6.85-s%2*.2,4.55],r:[Math.PI,0,0],c:"#d9f1ff",e:.2});return t.push(...Dl(5.2,6.75,2.75,.4,3)),pe(t)}function kd(){let n={c:"#ffffff",c2:"#c9dbf6"},t=[{g:Ie(1,16,12),p:[0,.8,0],...n},{g:Ie(.72,16,12),p:[0,2.05,0],...n},{g:ei(.1,.55,7),p:[0,2.05,.9],r:[Math.PI/2,0,0],c:"#ff8a3c"},{g:new yi(.6,.15,7,18),p:[0,1.52,0],r:[Math.PI/2,0,0],c:"#ff4f7f"},{g:St(.24,.8,.12),p:[.35,1.15,.72],r:[-.2,0,.12],c:"#ff4f7f"},{g:Nt(.52,.6,.24,14),p:[0,2.68,0],c:"#3f63b8"}];for(let e of[-1,1])t.push({g:Ie(.085,8,6),p:[e*.25,2.2,.66],c:"#22305a"},{g:Nt(.04,.05,1.2,5),p:[e*1.2,1.5,0],r:[0,0,-e*1.1],c:"#7a5a50"});return pe(t)}function Od(){let n=[],t={c:"#eab07a",c2:"#b9714c"},e=13;for(let i=0;i<e;i++){let s=i/(e-1)*Math.PI,r=10.5;n.push({g:St(3.4+i%2*.35,3,3.6+i%3*.3),p:[Math.cos(s)*r,6.5+Math.sin(s)*r*.86,0],r:[0,0,s],...t})}for(let i of[-1,1])for(let s=0;s<3;s++)n.push({g:St(4.1-s*.25,2.8,4.3-s*.2),p:[i*(10.6+s%2*.12),.9+s*2.5,0],r:[0,s*.05*i,0],...t});for(let i=1;i<12;i++)if(i!==6){let s=i/12*Math.PI;for(let r of[-1,1])n.push({g:St(1.5,.2,.16),p:[Math.cos(s)*10.6,6.5+Math.sin(s)*10.6*.86,r*2.12],r:[0,0,s+(i%2?.5:-.5)],c:"#27b7b4",e:.3})}for(let[i,s,r,a]of[[14.2,1.6,.5,1],[-14.6,-1,1.2,1.2],[-13.6,2.6,.2,.7],[15.4,-1.4,.9,.7]])n.push({g:St(2.4*a,1.7*a,2*a),p:[i,.45*a,s],r:[.14,r,.2],...t});for(let i of[-1,1])n.push({g:St(4.9,.7,5),p:[i*10.65,7.6,0],c:"#f2c48c",c2:"#c98258"});return n.push({g:Nt(1.5,1.5,.5,20),p:[0,15.8,1.95],r:[Math.PI/2,0,0],c:"#ffd45e"},{g:Nt(.85,.85,.6,20),p:[0,15.8,2],r:[Math.PI/2,0,0],c:"#27b7b4",e:.4}),pe(n)}function zd(){let n={c:"#f0b87c",c2:"#c27a50"},t={c:"#fdeccb",c2:"#e3b684"},e="#5a3340",i="#27b7b4",s=[{g:Ie(4.5,26,18),p:[0,3.1,-.4],s:[1.08,.9,.98],...n},{g:Nt(.62,2.7,4.8,20),p:[0,2.1,5.1],r:[Math.PI/2+.06,0,0],s:[1,1,.8],...n},{g:Ie(1,16,12),p:[0,1.25,4.8],s:[1.8,.85,2.65],...t},{g:Ie(.6,14,10),p:[0,2.2,7.5],s:[1.15,.85,.9],c:e}];for(let r of[-1,1]){s.push({g:ei(1.75,6,9),p:[r*2.85,8.4,-.7],r:[-.08,0,-r*.2],s:[1,1,.62],...n},{g:ei(1.05,4.2,9),p:[r*2.72,7.95,.12],r:[-.08,0,-r*.2],s:[1,1,.5],c:"#ff9f8a",c2:"#d8685c"},{g:ei(.72,1.7,9),p:[r*3.32,10.75,-.9],r:[-.08,0,-r*.2],s:[1.04,1,.68],c:e});for(let[a,o,l,c]of[[3.1,3,1.25,.9],[2.1,3.5,1.5,1.3],[1.1,2.9,1.8,1.7]])s.push({g:ei(1.05,o,8),p:[r*4.6,a,c],r:[0,-r*.25,-r*l],s:[1,1,.6],...t});s.push({g:Se([[r*1.05,3.25,4.12],[r*1.75,3.2,3.98],[r*2.5,3.75,3.35],[r*3.05,4.45,2.6]],.13,.26,7),c:e},{g:Se([[r*1.5,4.4,3.72],[r*2.2,4.62,3.3],[r*2.85,5.15,2.55]],.1,.2,6),c:i,e:.4}),s.push({g:Se([[0,1.72,7.55],[r*.7,1.42,7.2],[r*1.55,1.7,6.1]],.08,.06,5),c:e},{g:Ie(1.5,16,10),p:[r*4.3,.55,7.1],s:[1,.8,1.7],...n},{g:Nt(1.25,1.5,4.5,14),p:[r*4.6,.3,4],r:[Math.PI/2-.12,0,0],s:[1,1,.8],...n});for(let a of[-.45,.45])s.push({g:Se([[r*4.3+a,1.35,8.6],[r*4.3+a*1.1,.95,9.4],[r*4.3+a*1.1,.35,9.7]],.09,.09,5),c:e})}s.push({g:Se([[5.4,-.6,-4.6],[9.4,2.4,-5.4],[10,6,-4.9],[7.6,8.4,-4.4]],1.9,1.5,12),...n},{g:ei(1.55,3.6,12),p:[6.1,9.2,-4.1],r:[.1,0,1.15],...t},{g:Ie(1.52,12,9),p:[7.6,8.4,-4.4],...t}),s.push({g:new yi(.85,.14,7,22),p:[0,5.5,3.2],r:[-.62,0,0],c:"#ffd45e"},{g:new Ur(.7),p:[0,5.5,3.25],r:[-.62,0,0],s:[.8,1.05,.5],c:"#4fe0d6",e:.6});for(let r of[-1,0,1])s.push({g:Se([[r*.95,6.35-Math.abs(r)*.25,2.62],[r*1.05,6.9-Math.abs(r)*.2,1.7]],.16,.05,5),c:i,e:.3});return pe(s)}function Nl(n){let t=[{g:St(1.9,.5,1.9),p:[0,.15,0],c:"#d99a68"}];for(let e=0;e<n;e++)t.push({g:Nt(.66,.7,1.5,10),p:[e%2*.06,1.1+e*1.5,0],c:"#f0be88",c2:"#cf8f60"});return n>3&&t.push({g:St(2,.5,2),p:[0,.6+n*1.5,0],c:"#eab07a"}),pe(t)}function Uh(n=1){let t={c:"#4a3450",c2:"#241726"},e="#ff8a2a",i=[];for(let s of[-1,1])i.push({g:Nt(.62,.95,9.4,7),p:[s*4.6,4.5,0],r:[0,0,s*.05],...t},{g:Nt(1,1,.22,7),p:[s*4.5,6.2,0],c:e,e:1},{g:Nt(1.1,1.1,.22,7),p:[s*4.72,2.2,0],c:e,e:1},{g:Se([[s*5.2,9.6,0],[s*7.6,10.6,0],[s*8.4,13.4,0]],.75,.06,7),c:"#ffe2b8",c2:"#c8562f"},{g:St(1.5,.42,.2),p:[s*1.45,8.5,.72],r:[0,0,s*.42],c:"#ffd23d",e:1},{g:ei(.36,1.5,6),p:[s*1.5,6.6,.5],r:[Math.PI,0,0],c:"#fff0d0"});return i.push({g:St(12,1.2,1.1),p:[0,9.7,0],...t},{g:St(5.4,2.1,1.2),p:[0,8.2,0],...t},{g:St(10,.8,.8),p:[0,7.2,0],...t},{g:St(11.4,.16,1.2),p:[0,9.05,0],c:e,e:1}),pe(i.map(s=>({...s,p:(s.p||[0,0,0]).map(r=>r*n),s:n})))}function Bd(){return pe([{g:ei(1.7,1.6,9),p:[0,.6,0],c:"#5a4252",c2:"#2c1c2a"},{g:Nt(.62,.72,.2,9),p:[0,1.12,0],c:"#ffb03a",e:1}])}function Hd(n,t){let e=or(1,3,n,.2),i=e.attributes.position;for(let r=0;r<i.count;r++){let a=i.getX(r),o=i.getY(r),l=i.getZ(r),c=o>0?1:1-.32*-o;i.setXYZ(r,a*c,o>0?o*.18:o*1.7*(1+.42*Je(a*3.4+n,l*3.4)),l*c)}e.computeVertexNormals();let s=[{g:e,s:5,c:"#d6c4ee",c2:"#6f5dab"},{g:Jn(1,3,n,.1),p:[0,.62,0],s:[4.95,.95,4.95],c:"#9beab0",c2:"#4fae9f"}];for(let r=0;r<9;r++){let a=r*.7+n,o=1.1+(r*5+n)%4*.5;s.push({g:ei(.5,o,6),p:[Math.cos(a)*4.55,.25-o*.35,Math.sin(a)*4.55],r:[Math.PI,0,0],c:"#7fd6a4",c2:"#3f9a90"})}for(let[r,a,o,l]of[[1.7,.8,-3.4,2.4],[-1.5,1.2,-3.1,1.8],[.2,-1.6,-3.7,2]])s.push({g:ei(.42,l,5),p:[r,o,a],r:[Math.PI,0,0],c:"#fff0b8",c2:"#ffb8dc",e:.35});if(t){s.push({g:Se([[.6,.8,0],[.8,2.4,0],[.5,4,0]],.3,.16,6),c:"#c3b4ea",c2:"#7a6bb0"});for(let[r,a,o,l,c,h]of[[.5,4.8,0,1.7,"#fffbe6","#f0c8f0"],[2,4.1,.4,1.15,"#fff0b8","#ffc0dc"],[-.9,4.2,-.3,1.2,"#ffffff","#cfc0f6"]])s.push({g:Jn(l,2,r+a),p:[r,a,o],c,c2:h,e:.16})}else{for(let[r,a,o]of[[0,.62,8.5],[.75,.34,6.4],[-.7,.3,7]])s.push({g:Se([[r,1.35,3.4],[r,1.2,4.7],[r,-.6,5.15],[r,-o,5.3]],a,a*.25,6),s:[1,1,1],c:"#ffffff",c2:"#bfd8ff",e:.35});for(let[r,a,o]of[[-1.8,-.6,2.6],[1.7,-1.4,3.3],[2.4,.4,1.7]])s.push({g:ei(o*.42,o,8),p:[r,1.2+o/2,a],c:"#d9fff0",c2:"#5aa6b8",e:.1})}return pe(s)}function Gd(){let n={c:"#ffe08a",c2:"#e2982f"},t=[{g:new yi(6,.55,10,48),p:[0,8,0],...n},{g:new yi(5.1,.16,8,48),p:[0,8,0],c:"#fffbe0",e:.8},{g:St(7,1.2,3.4),p:[0,.4,0],c:"#d9c8f2",c2:"#a48fd0"},{g:St(4.6,1,2.6),p:[0,1.3,0],c:"#efe4ff"},{g:St(5,.5,1.2),p:[0,.2,2.2],c:"#d9c8f2"},{g:St(5,.25,.8),p:[0,.1,3.1],c:"#efe4ff"}];for(let e=0;e<12;e++){let i=e/12*ne+Math.PI/2,s=e%3===0;s&&t.push({g:Ie(.42,10,8),p:[Math.cos(i)*6,8+Math.sin(i)*6,.45],c:"#ff9fd8",c2:"#c86fe0",e:.6}),t.push({g:ei(s?.5:.3,s?2.2:1.1,4),p:[Math.cos(i)*(s?7.4:6.9),8+Math.sin(i)*(s?7.4:6.9),0],r:[0,0,i-Math.PI/2],...n})}return pe(t)}function Vd(n){let t=[];for(let e=0;e<6;e++){let i=(e-2.5)*1.5;t.push({g:or(1,2,n+e,.08),p:[i,.35*Math.sin(e*2.4+n),Math.cos(e*1.7+n)*.7],s:[1.5,(1.25-Math.abs(e-2.5)*.22)*.85,1.3],c:"#ffffff",c2:"#e6c8f2"})}return pe(t)}var Fh=(n,t,e)=>new D(n,t,e);function rv(n,t,e){let i=n.nx*n.nz,s=new Uint16Array(i*4),r=Br.toHalfFloat;for(let c=0;c<i;c++)s[c*4]=r(nt(n.fair[c],-90,200)),s[c*4+1]=r(nt(n.green[c],-90,200)),s[c*4+2]=r(nt(n.sand[c],-90,200)),s[c*4+3]=r(nt(n.water[c],-90,200));let a=new hs(s,n.nx,n.nz,Ii,Pi);a.minFilter=a.magFilter=Xe,a.needsUpdate=!0;let o=c=>({value:Me(c)}),l=c=>({value:Array.from({length:c},()=>new ue(0,0,0,0))});return new be({defines:{...t.neon?{NEON:1}:{},...t.lava?{LAVA:1}:{}},uniforms:{...te,uSdf:{value:a},uShad:{value:e},uOrg:{value:new ue(n.x0,n.z0,(n.nx-1)*Ht,(n.nz-1)*Ht)},uRes:{value:new pt(n.nx,n.nz)},cR1:o(t.rough[0]),cR2:o(t.rough[1]),cF1:o(t.fair[0]),cF2:o(t.fair[1]),cG1:o(t.green[0]),cG2:o(t.green[1]),cFr:o(t.fringe),cS1:o(t.sand[0]),cS2:o(t.sand[1]),cK1:o(t.rock[0]),cK2:o(t.rock[1]),cSh:o(t.shore),cL:o(t.line),cA:o(t.accent),uBk:l(8),uPt:l(6),uDc:l(4),uDcC:{value:Array.from({length:4},()=>new ue(1,1,1,0))},uOb:{value:n.hole.ob},uLevel:{value:n.level},uGrid:{value:0},uNb:{value:0},uNp:{value:0},uBurst:{value:new ue(0,0,-9,0)},uBurstC:{value:Me("#fff")},uPin:{value:new pt(n.pin.x,n.pin.z)}},vertexShader:`${ui} varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${ui}
      uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes,uPin;uniform vec3 cR1,cR2,cF1,cF2,cG1,cG2,cFr,cS1,cS2,cK1,cK2,cSh,cL,cA;uniform vec4 uBk[8],uPt[6],uDc[4],uDcC[4];uniform float uOb,uLevel,uGrid,uNb,uNp;uniform vec4 uBurst;uniform vec3 uBurstC;varying vec3 vW,vN;
      float edge(float s,float w){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(w-f,w+f,abs(s)); }
      float fill(float s){ float f=fwidth(s)*.75+.0001; return 1.-smoothstep(-f,f,s); }
      float cut(float s,float m){ float f=fwidth(s)*.75+.001; return smoothstep(m-f,m+f,s); }
      vec4 soft(vec2 uv){ // smooth (B-spline) read of the 1.5 m grid, so painted edges curve instead of kinking
        vec2 q=uv*uRes-.5,i=floor(q),f=q-i,g=1.-f; vec2 a=g*g*g/6.,d=f*f*f/6.,b=(4.-6.*f*f+3.*f*f*f)/6.,c=1.-a-b-d; vec2 s0=a+b,s1=c+d,o0=(i-.5+b/s0)/uRes,o1=(i+1.5+d/s1)/uRes;
        return mix(mix(texture2D(uSdf,o1),texture2D(uSdf,vec2(o0.x,o1.y)),s0.x),mix(texture2D(uSdf,vec2(o1.x,o0.y)),texture2D(uSdf,o0),s0.x),s0.y); }
      vec3 cliff(vec3 q,vec3 N,float dist){ // hewn slabs: offset blocks, dark joints, a lit ledge along each top
        float h=abs(N.x)>abs(N.z)?q.z:q.x; h+=(vn(q.xz*.16)-.5)*5.+(vn(vec2(h,q.y)*.55)-.5)*.9; float tall=floor(h/9.+vn(q.xz*.09)*1.5); float y=q.y+(vn(vec2(h*.3,q.y*.35))-.5)*2.2+h21(vec2(tall,5.))*4.; float row=floor(y/4.1),fy=fract(y/4.1); float x=h/4.6+h21(vec2(row,3.))*3.+y*.05,id=floor(x),fx=fract(x); float t=h21(vec2(id,row));
        float far=1.-smoothstep(45.,150.,dist); vec3 c=mix(cK2,cK1,t<.34?.18:t<.7?.62:1.); float jy=min(fy,1.-fy)*4.1,jx=min(fx,1.-fx)*4.6; float w=.05+.05*h21(vec2(id+7.,row));
        c=mix(c,min(c*1.18+.03,vec3(1.)),(1.-cut(1.-fy,.1))*cut(1.-fy,.027)*far); c=mix(c,cL,max((1.-cut(jy,w*1.2))*step(.3,h21(vec2(id,row+4.))),(1.-cut(jx,w))*step(.55,h21(vec2(id,row+9.))))*.6*far); return c; }
      void main(){ vec2 p=vW.xz; vec2 uv=((p-uOrg.xy)/uOrg.zw*(uRes-1.)+.5)/uRes; vec3 N=normalize(vN); vec3 ray=vW-cameraPosition; float dist=length(ray);
      if(vW.y<uLevel-1.25){ gl_FragColor=vec4(wx(cSh*.55*mix(vec3(1.),uShade,.4),ray),1.); return; } // the bed, all but hidden under water
      vec4 s=dist<140.?soft(uv):texture2D(uSdf,uv); float nearK=1.-smoothstep(25.,70.,dist);
      float n1=vn(p*.07),n2=vn(p*.5+7.);
      // rough: painterly tone patches + tufts
      vec3 c=mix(cR1,cR2,smoothstep(.48,.52,n1+(n2-.5)*.25)); c=mix(c,cR1*1.12,smoothstep(.78,.8,vn(p*.21+3.))*.6);
      if(nearK>0.){ vec2 q=p*1.15; vec2 i=floor(q),f=fract(q)-.5; float r=h21(i); f+=(vec2(r,h21(i+4.))-.5)*.5; float bl=smoothstep(.055,.02,abs(abs(f.x)-(f.y+.16)*.42))*step(-.16,f.y)*step(f.y,.18*r+.06); c=mix(c,mix(cL,cR1*1.3,step(.45,r)),bl*.55*nearK); }
      // sculpted relief: exaggerate slope for a cel read
      float relief=dot(normalize(vec3(N.x*2.2,N.y,N.z*2.2)),uSun)*.5+.5;
      float g=s.g,fw=s.r;
      // overgrowth patches
      float pt=1e3; for(int i=0;i<6;i++){ if(float(i)>=uNp)break; vec4 b=uPt[i]; if(b.w>.01)pt=min(pt,length(p-b.xy)-b.z*b.w+(n2-.5)*2.2); }
      // fairway stripes
      float st=step(.5,fract((p.y+p.x*.45)/15.)); vec3 fc=mix(cF1,cF2,st); if(nearK>0.)fc*=1.+(vn(p*2.7)-.5)*.05*nearK;
      if(dist<24.&&fw<.5){ vec2 q=vec2(p.x*.91-p.y*.41,p.x*.41+p.y*.91)*vec2(5.6,2.1); q.y+=h21(vec2(floor(q.x),2.)); float r=h21(floor(q)); vec2 f=fract(q)-.5; f.x+=(fract(r*31.)-.5)*.5; fc=mix(fc,mix(cF2*.88,min(cF1*1.1,vec3(1.)),step(.5,fract(r*7.))),step(.8,r)*smoothstep(.17,.09,abs(f.x))*smoothstep(.4,.26,abs(f.y))*.3*(1.-smoothstep(9.,24.,dist))); } // clipped blades, only underfoot
      float ff=fill(fw); c=mix(c,mix(cR1,cF2,.42),fill(fw-1.5)); c=mix(c,fc,ff); c=mix(c,cL,edge(fw,.09)*.75*(1.-smoothstep(90.,260.,dist)));
      if(pt<50.){ vec3 jc=mix(cR2*.74,cR1*.8,step(.5,vn(p*1.6))); c=mix(c,jc,fill(pt)); c=mix(c,cL*.7,edge(pt,.12)); }
      // fringe + green
      c=mix(c,cFr,fill(g-1.7)); vec2 ck=floor((p+vec2(p.y,-p.x)*.35)/2.6); vec3 gc=mix(cG1,cG2,mod(ck.x+ck.y,2.)); c=mix(c,gc,fill(g)); c=mix(c,cL,edge(g,.06)*.6); c=mix(c,min(cG1*1.1+.04,vec3(1.)),edge(g+.42,.17)*.7); // a bright cut collar
      // sand (static + summoned)
      float sd=s.b, wob=uNb>.5?(vn(p*.9)-.5)*1.1:0.; float bg=0.; for(int i=0;i<8;i++){ if(float(i)>=uNb)break; vec4 b=uBk[i]; if(b.w>.01){ float q=length(p-b.xy)-b.z*b.w+wob*b.w*.5; if(q<sd){sd=q;bg=b.w;} } }
      float sf=0.; if(sd<3.){ sf=fill(sd); vec3 sc=mix(cS1,cS2,smoothstep(.55,.6,sin((p.x*.8+p.y*1.4+sin(p.x*.9)*.8)*2.6)*.5+.5)*.55*smoothstep(0.,-1.6,sd)*(1.-smoothstep(40.,120.,dist)));
      float lip=dot(N.xz,uSun.xz); sc=mix(sc,cS2*uShade*1.15,fill(sd+.55)<.5&&lip>.0?1.:0.); c=mix(c,mix(cR1,cFr,.62),edge(sd-.38,.26)*.85); c=mix(c,sc,sf); c=mix(c,cL,edge(sd,.1)*.85); } // turf lip, then sand
      // shore + rock
      float wet=smoothstep(uLevel+.42,uLevel+.3,vW.y); c=mix(c,cSh,wet*(1.-sf)); c=mix(c,cL,edge(vW.y-uLevel-.36,.05)*.5*(1.-sf)*(1.-smoothstep(60.,140.,dist)));
      float rk=0.,slope=N.y+(n2-.5)*.13+(n1-.5)*.05+.4*max(ff,fill(g-1.7)); if(slope<.8){ rk=1.-cut(slope,.735); c=mix(c,cL,edge(slope-.735,.006)*.4*(1.-smoothstep(50.,130.,dist))); if(rk>0.)c=mix(c,cliff(vW,N,dist),rk); }
      c=mix(c,cSh*.6,smoothstep(uLevel,uLevel-1.2,vW.y));
      // out-of-bounds paint
      float ob=min(fw,g)-uOb; c=mix(c,vec3(1.),edge(ob,.16)*step(.35,fract((p.x+p.y)*.16))*.85); c=mix(c,c*.86,step(0.,ob));
      // light
      float l=dot(N,uSun)*.5+.5; float lv=mix(l,relief,.65)+(n2-.5)*.05; float lit=cut(lv,.565),hi=cut(lv,.93)*(1.-sf)*(1.-fill(fw))*(1.-fill(g)); c=mix(c,min(c*1.09+.015,vec3(1.)),hi*.8);
      float ts=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).r; float se=ts+(vn(p*2.2)-.5)*.14,sf2=clamp(fwidth(se)*.8,.02,.2); float sh=smoothstep(.5-sf2,.5+sf2,se);
      for(int i=0;i<6;i++){ if(float(i)>=uNp)break; vec4 b=uPt[i]; if(b.w>.01){ vec2 o=p-b.xy+uSun.xz/uSun.y*4.5; sh=max(sh,fill(length(o)-b.z*.72*b.w+(n2-.5)*2.)); } }
      c=mix(c*mix(vec3(1.),uShade,.7),c,lit); c=mix(c,c*mix(vec3(1.),uShade,.7),sh*mix(.55,1.,lit));
      #ifdef LAVA
        { float wd=s.a; c+=vec3(.95,.3,.06)*exp(-max(wd,0.)*.55)*.5*step(wd,14.); } // the banks glow
      #endif
      #ifdef NEON
        c=mix(c,vec3(1.,.42,.88),edge(fw,.1)*.9); c+=vec3(.9,.2,.75)*exp(-abs(fw)*1.5)*.32*step(fw,30.); c=mix(c,vec3(.55,1.,.95),edge(g,.1)); c+=vec3(.2,.9,.9)*exp(-abs(g)*1.1)*.3;
        vec2 gr=abs(fract(p/12.)-.5); float gl=1.-smoothstep(0.,fwidth(p.x/12.)*1.4+.004,min(gr.x,gr.y)); c+=vec3(.1,.55,.75)*gl*.32*step(1.,min(fw,g))*(1.-rk);
        c+=vec3(1.,.5,.95)*edge(sd,.12)*.7*step(sd,20.);
      #endif
      // rain sheen
      float pd=smoothstep(.6,.64,vn(p*.33+20.))*uRain*step(.9,N.y)*(1.-sf); c=mix(c,mix(uFog,vec3(1.),.3),pd*.22);
      vec3 o=wx(c,ray);
      // green slope flow (putting aid)
      if(uGrid>.01&&g<.5){ vec2 q=p/1.1; vec2 id=floor(q),f=fract(q)-.5; float sl=length(N.xz); vec2 dr=sl>1e-4?N.xz/sl:vec2(0,1); float al=dot(f,dr),ac=dot(f,vec2(-dr.y,dr.x)); float ph=fract(uTime*(.25+sl*14.)+h21(id)); float a=(1.-smoothstep(.035,.06,abs(ac)))*smoothstep(.2,.0,abs(al-(ph-.5)*.6))*smoothstep(.004,.012,sl)*sin(ph*3.14159); vec3 hc=mix(vec3(.55,1.,1.),vec3(1.,.35,.25),smoothstep(.015,.06,sl)); o=mix(o,hc,a*uGrid*.95); }
      // target decals
      for(int i=0;i<4;i++){ vec4 d=uDc[i],k=uDcC[i]; if(k.w<.01)continue; vec2 q=p-d.xy; float r=length(q),R=d.z; if(r>R*1.7)continue; float an=atan(q.y,q.x);
        float ring=edge(r-R,max(.1,R*.045)),ds=step(.3,fract(an*1.27324*1.+uTime*.35)); float in_=edge(r-R*.55,max(.05,R*.022)); float pul=fract(uTime*.8); float pr=edge(r-R*pul,max(.05,R*.03))*(1.-pul);
        float cr=(step(abs(q.x),R*.03)+step(abs(q.y),R*.03))*step(R*.8,r)*step(r,R*1.35); float a=d.w<.5?max(max(ring*ds,in_*.7),pr*.8):max(ring,max(cr,in_*ds)); a=max(a,step(r,R)*.13); o=mix(o,k.rgb,clamp(a,0.,1.)*k.w); }
      // hole-out shockwave: inked rings that race out from the cup and thin to nothing (they hug the green, so nothing z-fights)
      if(uBurst.w>0.){ vec2 q=p-uBurst.xy; float r=length(q),t=uTime-uBurst.z; if(t<1.5&&r<uBurst.w*1.2){ float an=atan(q.y,q.x)*1.27324; float pop=clamp(t/.26,0.,1.);
        if(pop<1.){ float sp=abs(fract(an*1.5)-.5)*2.; o=mix(o,vec3(1.),fill(r-uBurst.w*.42*(1.-pop*pop)*mix(.35,1.,sp*sp))); }
        for(int j=0;j<3;j++){ float u=(t-float(j)*.15)/.85; if(u<=0.||u>=1.)continue; float e=1.-(1.-u)*(1.-u)*(1.-u),R=uBurst.w*e*(1.-.17*float(j)); if(j==0)R*=1.+.09*(abs(fract(an*2.)-.5)*4.-1.)*(1.-u);
          float w=uBurst.w*(j==1?.026:.052)*(1.-u),d=abs(r-R); o=mix(o,cL*.55,fill(d-w-.03)); o=mix(o,j==1?vec3(1.):uBurstC,fill(d-w)); o=mix(o,vec3(1.),fill(d-w*.36)); } } }
      gl_FragColor=vec4(o,1.); }`})}function av(n,t,e,i,s){let r=a=>({value:Me(a)});return new be({transparent:!0,depthWrite:!!i,defines:{...t.clouds?{CLOUDS:1}:{},...t.lava?{LAVA:1}:{},...t.ice?{ICE:1}:{}},uniforms:{...te,uSdf:{value:e},uShad:{value:s},uOrg:{value:new ue(n.x0,n.z0,(n.nx-1)*Ht,(n.nz-1)*Ht)},uRes:{value:new pt(n.nx,n.nz)},a:r(t.water[0]),b:r(t.water[1]),f:r(t.water[2]),uSea:{value:i?1:0},uRp:{value:Array.from({length:4},()=>new ue(0,0,-9,0))}},vertexShader:`${ui} uniform float uSea; varying vec3 vW; varying float vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=0.; if(uSea>.5){ vH=sin(w.x*.09+uTime*1.1)*.35+sin(w.z*.13-uTime*1.4+w.x*.05)*.3; w.y+=vH*(1.+uRain); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ui} uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes;uniform vec3 a,b,f;uniform float uSea;uniform vec4 uRp[4];varying vec3 vW;varying float vH;
      vec2 cell(vec2 p){ vec2 i=floor(p),q=fract(p); float m=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h21(i+o); vec2 r=o+.5+.42*sin(uTime*.7+6.28*vec2(h,h21(i+o+9.)))-q; float d=dot(r,r); if(d<m){m2=m;m=d;}else if(d<m2)m2=d; } return vec2(sqrt(m),sqrt(m2)); }
      void main(){ vec2 p=vW.xz; vec2 q=(p-uOrg.xy)/uOrg.zw; float w=-40.; vec2 cq=clamp(q,0.,1.); w=texture2D(uSdf,(cq*(uRes-1.)+.5)/uRes).a; float outk=length((q-cq)*uOrg.zw); w-=outk;
      vec3 ray=vW-cameraPosition; float dist=length(ray); float px=dist*uPx; float sc=uSea>.5?.16:.42; vec3 c;
      #ifdef LAVA
        // cooling plates adrift on the melt: bright seams, a hot halo round each, dark skin in the middle
        vec2 fl=p*.3+vec2(uTime*.035,uTime*.05)+(vn(p*.5+uTime*.08)-.5)*.5; vec2 d=cell(fl); float m=d.y-d.x+(vn(p*1.7)-.5)*.12; float e=clamp(px*.5,.012,.1);
        c=mix(f,b,smoothstep(.05-e,.05+e,m)); c=mix(c,a,smoothstep(.17-e,.17+e,m)); vec3 crust=mix(a*.34,vec3(.16,.07,.13),.55); float cool=smoothstep(.36,.62,vn(p*.09-uTime*.03)+vn(p*.4)*.18); c=mix(c,crust,smoothstep(.3-e,.3+e,m)*cool*(1.-smoothstep(90.,260.,dist)*.5)); c=mix(c,crust*1.5,smoothstep(.3-e,.3+e,m)*(1.-smoothstep(.36-e,.36+e,m))*cool*.7);
        c*=1.+.07*sin(uTime*1.7+p.x*.2+p.y*.13); float s=-w+(vn(p*.8+uTime*.15)-.5)*.9; float se=clamp(px*.7,.03,.5); c=mix(c,b,1.-smoothstep(1.5-se,1.5+se,s)); c=mix(c,f,1.-smoothstep(.75-se,.75+se,s+sin(uTime*1.1+p.x*.15)*.2));
      #else
      float e=clamp(px*sc*.9,.012,.09),ln=0.; vec2 d=vec2(1.);
      #ifndef CLOUDS // cloud banks stay soft, no ripples
        if(dist<240.){ d=cell(p*sc+vec2(uTime*.06,uTime*.09)); float brk=smoothstep(.34,.6,vn(p*sc*.55+uTime*.09)); ln=(1.-smoothstep(.055*brk+.004-e,.055*brk+.004+e,d.y-d.x))*step(.02,brk); } // the web of light opens and closes
      #endif
      float k=vn(p*.06+uTime*.05)+vn(p*.021-uTime*.02)*.6,ke=clamp(px*.05,.01,.1); c=mix(a*.93,a,smoothstep(.55-ke,.55+ke,k)); c=mix(c,b,.45*smoothstep(.84-ke,.84+ke,k)); c=mix(c,b*1.12,(1.-smoothstep(.2,.24,d.x))*.35*(1.-smoothstep(60.,180.,dist))); c=mix(c,f,ln*(.6-.3*uNeon)*(1.-smoothstep(70.,240.,dist)));
      c=mix(c,b*1.15,smoothstep(.3,.5,vH)*.5);
      float s=-w+(vn(p*.8+uTime*.3)-.5)*1.1,se=clamp(px*.7,.04,.5); vec3 sl=min(b*1.12+.04,vec3(1.)); c=mix(c,sl,(1.-smoothstep(7.-se*3.,7.+se*3.,s))*.3); c=mix(c,sl,(1.-smoothstep(4.4-se*2.,4.4+se*2.,s))*.38); // shallows, in two flat steps
      #ifndef CLOUDS
        float ts=texture2D(uShad,(p-uOrg.xy)/uOrg.zw).r; c=mix(c,c*mix(vec3(1.),uShade,.75),smoothstep(.42,.58,ts+(vn(p*1.3+uTime*.5)-.5)*.3)*(1.-uSea)); // shade from bridges and trees, wobbling
      #endif
      float gl=step(.9,vn(vec2(p.x*.5+uTime*.22,p.y*2.3-uTime*.1)))*step(.55,vn(p*.11-uTime*.07)); c=mix(c,f,gl*.7*smoothstep(10.,26.,dist)*(1.-smoothstep(130.,320.,dist))); // flat sun glints
      // shore foam: breathing bands
      float br=s-1.+sin(uTime*1.3+p.x*.1)*.25,fo=1.-smoothstep(1.05-se,1.05+se,br); float bw=.13+.1*vn(p*.45); float bd=1.-smoothstep(bw-se*.5,bw+se*.5,abs(s-3.2-sin(uTime*.9+p.y*.1)*.6)); c=mix(c,f,clamp(fo+bd*.7*step(.3,vn(p*.35+9.)),0.,1.)*mix(.92,.6,uNeon));
      #ifdef ICE
        if(s<5.){ float ie=s+(vn(p*.55)-.5)*2.6; float ic=1.-smoothstep(3.1-se,3.1+se,ie); vec2 q=cell(p*.33); float ck=1.-smoothstep(.02,.02+e*1.6,q.y-q.x); vec3 ih=mix(vec3(.93,.975,1.),vec3(.76,.89,.99),smoothstep(.5-ke,.5+ke,vn(p*.3+4.))); ih=mix(ih,a,ck*.42); c=mix(c,a*.62,(1.-smoothstep(3.42-se,3.42+se,ie))*.8); c=mix(c,ih,ic); } // shelf ice along the bank
      #endif
      if(uSea>.5){ float s3=1.-smoothstep(.2,.34,abs(s-6.5-sin(uTime*.7)*1.2)); c=mix(c,f,s3*.45); }
      #endif
      for(int i=0;i<4;i++){ float t=uTime-uRp[i].z; if(t<0.||t>3.)continue; float r=length(p-uRp[i].xy); for(int j=0;j<3;j++){ float R=t*3.4-float(j)*1.1; if(R>0.)c=mix(c,f,(1.-smoothstep(.08,.16,abs(r-R)))*(1.-t/3.)); } }
      vec2 rq=p*1.4; vec2 ri=floor(rq); float rt=fract(uTime*1.3+h21(ri)); c=mix(c,f,(1.-smoothstep(.03,.07,abs(length(fract(rq)-.5)-rt*.45)))*uRain*(1.-rt)*(1.-smoothstep(30.,90.,dist)));
      gl_FragColor=vec4(wx(c,ray),uSea>.5?1.:.93); }`})}var Ul={},ha=(n,t)=>{var e;return Ul[e=n+t]||(Ul[e]=ca(n,t))},Wd=new re,ov=new ii,lv=Fh(0,1,0),cv=Fh(1,1,1),hv=Fh(0,0,0),In=(n,t,e,i,s,r,a,o=a)=>{Wd.compose(hv.set(e,i,s),ov.setFromAxisAngle(lv,r),cv.set(a,o,a)),n.setMatrixAt(t,Wd)},Fl=class{constructor(t){this.W=t;let e=this.T=t.T,i=t.hole,s=this.th=rr[i.id];Md(s),this.group=new ke,this.r=mn(i.seed*13),this.anim=[],this.group.add(wd(i.id,s)),this.buildTerrain(),this.buildWater(),this.buildOuter(),this.buildTrees(),this.buildTufts(),this.buildProps(),this.buildPin(),this.shadowTex.needsUpdate=!0}add(t){return this.group.add(t),t}gy(t,e){return this.T.height(t,e)}buildTerrain(){let t=this.T,e=this.th,i=te.uSun.value,s=3,r=Math.round((t.nx-1)*Ht*s),a=Math.round((t.nz-1)*Ht*s),o=ar(r,a,p=>{p.fillStyle="#000",p.fillRect(0,0,r,a),p.fillStyle="#fff";let x=.8;for(let m of this.W.trees){let g=-i.x/i.y*m.cy*x,y=-i.z/i.y*m.cy*x,b=(m.x-t.x0)*s,_=(m.z-t.z0)*s;for(let T=0;T<5;T++){let M=T*1.26+m.rot;p.beginPath(),p.arc(b+(g+Math.cos(M)*m.R*.45)*s,_+(y+Math.sin(M)*m.R*.45)*s,m.R*.52*s,0,ne),p.fill()}p.lineWidth=m.tr*2*s,p.strokeStyle="#fff",p.beginPath(),p.moveTo(b,_),p.lineTo(b+g*s,_+y*s),p.stroke()}});o.flipY=!1,o.needsUpdate=!0,this.shadowTex=o,this.shadowG=o.image.getContext("2d"),this.pxm=s;let l=this.tgeo=new _e,c=t.nx*t.nz,h=new Float32Array(c*3),u=new Uint32Array((t.nx-1)*(t.nz-1)*6);for(let p=0;p<t.nz;p++)for(let x=0;x<t.nx;x++){let m=p*t.nx+x;h[m*3]=t.x0+x*Ht,h[m*3+1]=t.h[m],h[m*3+2]=t.z0+p*Ht}let f=0;for(let p=0;p<t.nz-1;p++)for(let x=0;x<t.nx-1;x++){let m=p*t.nx+x,g=m+1,y=m+t.nx,b=y+1;u[f++]=m,u[f++]=y,u[f++]=g,u[f++]=g,u[f++]=y,u[f++]=b}l.setAttribute("position",new ye(h,3)),l.setAttribute("normal",new ye(new Float32Array(c*3),3)),l.setIndex(new ye(u,1)),this.normals([0,0,t.nx-1,t.nz-1]),this.tmat=rv(t,e,o);let d=this.add(new jt(l,this.tmat));d.frustumCulled=!1,this.tu=this.tmat.uniforms,this.terrainMesh=d}normals(t){let e=this.T,i=e.h,s=this.tgeo.attributes.normal.array,r=e.nx,a=e.nz;for(let o=Math.max(0,t[1]-1);o<=Math.min(a-1,t[3]+1);o++)for(let l=Math.max(0,t[0]-1);l<=Math.min(r-1,t[2]+1);l++){let c=o*r+l,h=(i[o*r+Math.max(0,l-1)]-i[o*r+Math.min(r-1,l+1)])/(2*Ht),u=(i[Math.max(0,o-1)*r+l]-i[Math.min(a-1,o+1)*r+l])/(2*Ht),f=1/Math.hypot(h,1,u);s[c*3]=h*f,s[c*3+1]=f,s[c*3+2]=u*f}this.tgeo.attributes.normal.needsUpdate=!0}syncTerrain(){let t=this.W.dirty;if(!t)return;this.W.dirty=null;let e=this.T,i=this.tgeo.attributes.position;for(let s=t[1];s<=t[3];s++)for(let r=t[0];r<=t[2];r++){let a=s*e.nx+r;i.array[a*3+1]=e.h[a]}i.needsUpdate=!0,this.normals(t)}buildWater(){let t=this.T,e=!!this.W.hole.land,i=e?1500:(t.nx-1)*Ht,s=e?1500:(t.nz-1)*Ht,r=new Bi(i,s,e?110:1,e?110:1);r.rotateX(-Math.PI/2),this.wmat=av(t,this.th,this.tu.uSdf.value,e,this.shadowTex);let a=this.add(new jt(r,this.wmat));a.position.set(t.x0+(t.nx-1)*Ht/2,t.level,t.z0+(t.nz-1)*Ht/2),a.renderOrder=1,this.rp=0}ripple(t,e){this.wmat.uniforms.uRp.value[this.rp++%4].set(t,e,te.uTime.value,0)}buildOuter(){if(this.W.hole.land)return;let t=this.T,e=this.th,i=16,s=420,r=t.x0+t.nx*Ht/2,a=t.z0+t.nz*Ht/2,o=t.nx*Ht/2,l=t.nz*Ht/2,c=Math.ceil((o+s)*2/i),h=Math.ceil((l+s)*2/i),u=new Bi(c*i,h*i,c,h);u.rotateX(-Math.PI/2);let f=u.attributes.position,d=(g,y)=>{let b=nt(g,r-o+3,r+o-5),_=nt(y,a-l+3,a+l-5),T=Mt(g-b,y-_),M=t.height(b,_);return M<t.level+1&&(M=t.level+1.2),[T,M+he(0,130,T)*(20+24*wl(g*.012,y*.012))-.4]};for(let g=0;g<f.count;g++){let y=f.getX(g)+r,b=f.getZ(g)+a,[_,T]=d(y,b);f.setXYZ(g,y,_<.01?t.height(y,b)-9:T,b)}u.computeVertexNormals();let p=this.add(new jt(u,Oe({color:e.rough[1],patch:1,rim:0})));p.frustumCulled=!1;let x=e.outer,m=this.r;for(let g of x){let b=new ti(ha(g,!1),Oe({vc:1,dapple:1,rim:.1}),260);for(let _=0;_<260;_++){let T,M;do T=r+(m()*2-1)*(o+170),M=a+(m()*2-1)*(l+170);while(Math.abs(T-r)<o+2&&Math.abs(M-a)<l+2);In(b,_,T,d(T,M)[1]-.5,M,m()*6,m.range(1.2,2.1))}b.frustumCulled=!1,this.add(b)}}buildTrees(){let t={};for(let s of this.W.trees){let r=s.kind+"|"+Math.floor(-s.z/85);(t[r]||(t[r]=[])).push(s)}this.lods=[];let e=(s,r,a)=>{var l;let o=new ti(ha(s,r),this[l="tm"+s]||(this[l]=Oe({vc:1,sway:1,dapple:1})),a.length);return a.forEach((c,h)=>In(o,h,c.x,c.y,c.z,c.rot,c.s)),o.computeBoundingSphere(),o};this.treeInk=Ss({sway:1,w:1.7,max:.09,color:this.th.ink});for(let s in t){let r=t[s],a=s.split("|")[0],o=e(a,!0,r),l=e(a,!1,r),c=new ti(ha(a,!0),this.treeInk,r.length);c.instanceMatrix=o.instanceMatrix,c.computeBoundingSphere(),this.add(o),this.add(l),this.add(c),this.lods.push({hi:o,lo:l,o:c,c:o.boundingSphere.center})}let i=this.W.hole.grow;this.dynT=new ti(ha(i,!0),Oe({vc:1,sway:1,dapple:1}),24),this.dynO=new ti(ha(i,!0),this.treeInk,24),this.dynO.instanceMatrix=this.dynT.instanceMatrix,this.dynT.frustumCulled=this.dynO.frustumCulled=!1,this.dynT.count=this.dynO.count=0,this.add(this.dynT),this.add(this.dynO)}buildTufts(){let t=this.T,e=this.r,i=new _e,s=[],r=[];for(let f=0;f<5;f++){let d=f*1.257,p=Math.cos(d)*.12,x=Math.sin(d)*.12,m=-Math.sin(d)*.045,g=Math.cos(d)*.045,y=.34+f%3*.12;s.push(p-m,0,x-g,p+m,0,x+g,p*2.6,y,x*2.6);for(let b=0;b<3;b++)r.push(.1,.95,.1)}i.setAttribute("position",new Bt(s,3)),i.setAttribute("normal",new Bt(r,3)),i.setAttribute("uv",new Bt(new Float32Array(30),2));let a=[];for(let f=0;f<26e3&&a.length<5200;f++){let d=e.range(t.x0+2,t.x0+t.nx*Ht-3),p=e.range(t.z0+2,t.z0+t.nz*Ht-3),x=t.bilinear(t.fair,d,p),m=t.bilinear(t.green,d,p);x<.6||m<2.4||x>46||t.bilinear(t.sand,d,p)<.6||t.bilinear(t.water,d,p)<1.8||a.push([d,p])}let o=new ti(i,Oe({side:ge,rim:0,tuft:1}),a.length),l=Me(this.th.rough[0]),c=Me(this.th.fair[1]),h=new Xt,u=this.th.fl;a.forEach(([f,d],p)=>{In(o,p,f,t.height(f,d)-.03,d,e()*6,e.range(.8,1.7)),e()<.07?e.pick(u):h.copy(l).lerp(c,e()*.7),o.setColorAt(p,h)}),o.frustumCulled=!1,this.tufts=this.add(o),this.buildFlowers(a,u)}buildFlowers(t,e){let i=mn(this.W.hole.seed*29+3),s=this.T,r=[{g:new Oi(.05,6).rotateX(-Math.PI/2),p:[0,.4,0],c:"#ffe27a"}],a=this.th.neon||this.th.lava?.7:0;for(let u=0;u<5;u++){let f=u/5*ne;r.push({g:new Oi(.1,6).rotateX(-Math.PI/2+.35),p:[Math.sin(f)*.115,.385,Math.cos(f)*.115],r:[0,f,0],s:[.85,1,1.15],c:"#ffffff",e:a})}let o=[],l=this.W.hole.id==="dune"||this.th.lava||this.th.ice?110:320;for(let u=0;u<400&&o.length<l;u++){let[f,d]=i.pick(t);if(s.bilinear(s.fair,f,d)>26)continue;let p=3+Math.floor(i()*6),x=i.pick(e);for(let m=0;m<p;m++){let g=f+(i()-.5)*3.4,y=d+(i()-.5)*3.4;s.bilinear(s.fair,g,y)>.8&&s.bilinear(s.green,g,y)>2.4&&s.bilinear(s.sand,g,y)>.8&&s.bilinear(s.water,g,y)>1.8&&o.push([g,y,x])}}if(!o.length)return;let c=new ti(pe(r),Oe({vc:1,side:ge,rim:0,tuft:1}),o.length),h=new Xt;o.forEach(([u,f,d],p)=>{In(c,p,u,s.height(u,f)-.02,f,i()*6,i.range(1,1.7)),c.setColorAt(p,h.set(d))}),c.frustumCulled=!1,this.add(c)}cast(t,e,i,s=0,r=1,a=0){let o=this.T,l=this.shadowG,c=this.pxm,h=te.uSun.value,u=Math.cos(s)*r,f=Math.sin(s)*r,d=t.attributes.position,p=t.index.array,x=new Float32Array(d.count*2);for(let m=0;m<d.count;m++){let g=d.getX(m),y=d.getZ(m),b=Math.max(0,d.getY(m)*r+a)*.8;x[m*2]=(e+g*u+y*f-h.x/h.y*b-o.x0)*c,x[m*2+1]=(i-g*f+y*u-h.z/h.y*b-o.z0)*c}l.fillStyle="#fff",l.beginPath();for(let m=0;m<p.length;m+=3){let g=p[m]*2,y=p[m+1]*2,b=p[m+2]*2,_=(x[y]-x[g])*(x[b+1]-x[g+1])-(x[b]-x[g])*(x[y+1]-x[g+1]);if(Math.abs(_)<.02)continue;let[T,M]=_>0?[y,b]:[b,y];l.moveTo(x[g],x[g+1]),l.lineTo(x[T],x[T+1]),l.lineTo(x[M],x[M+1])}l.fill()}props(t,e,i=2.2){let s=new ti(t,Oe({vc:1,rim:.4}),e.length),r=new ti(t,Ss({w:i,max:.09,color:this.th.ink}),e.length);e.forEach(([a,o,l=1],c)=>{In(s,c,a,this.gy(a,o),o,0,l),this.cast(t,a,o,0,l)}),r.instanceMatrix=s.instanceMatrix,s.computeBoundingSphere(),r.boundingSphere=s.boundingSphere,this.add(s),this.add(r)}prop(t,e,i,s=0,r=1,a=0,o=2.2){let l=Gi(t,Oe({vc:1,rim:.4}),o,.09,this.th.ink);return l.position.set(e,this.gy(e,i)+a,i),l.rotation.y=s,l.scale.setScalar(r),this.cast(t,e,i,s,r,a),this.add(l)}buildProps(){let t=this.W.hole.id,e=this.T,i=this.r,s=!!this.th.neon;for(let a of[-1,1])this.prop(pe([{g:new de(.16,12,8),p:[0,.14,0],c:this.th.tee,e:s}]),a*2.6,-1.2);let r=(a,o,l=1.1)=>{let c=pe([{g:Pd(t.length),c:this.th.rock[0],c2:this.th.rock[1]}]),h=[];for(let d=0;d<4e3&&h.length<a;d++){let p=i.range(e.x0+5,e.x0+e.nx*Ht-5),x=i.range(e.z0+5,e.z0+e.nz*Ht-5);o(p,x)&&h.push([p,x])}if(!h.length)return;let u=new ti(c,Oe({vc:1,rim:.42}),h.length),f=new ti(c,Ss({w:2,max:.08,color:this.th.ink}),h.length);h.forEach(([d,p],x)=>{let m=i()*6,g=i.range(.35,t==="cliff"?2.6:l);In(u,x,d,Math.max(e.height(d,p),e.level-.2),p,m,g),this.cast(c,d,p,m,g)}),f.instanceMatrix=u.instanceMatrix,u.frustumCulled=f.frustumCulled=!1,this.add(u),this.add(f)};if(t==="sakura"){this.prop(xn(!1),0,-72,0,1.25),this.prop(xn(!1),-9,-352,0,1.1);let a=-e.fairCurve.reduce((l,c)=>Math.abs(c[1]-270)<Math.abs(l[1]-270)?c:l)[1];this.add(Gi(Dh(13),Oe({vc:1}),2,.07,this.th.ink)).position.set(-1,e.level+.7,a+1),this.cast(Dh(13),-1,a+1,0,1,1.4),this.lamps([[-7,3],[7,3],[-22,312],[8,334],[-24,332]],Pn(!1)),this.prop(Nh(!1),-44,-352,.5,.9),r(40,(l,c)=>{let h=e.bilinear(e.water,l,c);return h>-.6&&h<1.6}),this.lilies(26),this.koi()}else if(t==="cliff"){let a=this.prop(Cd(),66,-207,.4,1);this.beam(a),this.prop(xn(!1),58,-96,.5,.8),this.prop(xn(!1),2,24,0,1),this.lamps([[-6,-6],[6,-6],[22,162],[-4,170]],Pn(!1)),r(70,(o,l)=>{let c=e.bilinear(e.water,o,l);return c>.4&&c<3&&!(Math.abs(o)<16&&l<30&&l>-40)}),this.gulls()}else if(t==="neon"){let a=xn(!0);for(let c of[66,128,190,305,352,398]){let h=e.fairCurve.reduce((u,f)=>Math.abs(f[1]-c)<Math.abs(u[1]-c)?f:u);this.prop(a,h[0],-c,0,c<100?1.5:2.6)}this.prop(Nh(!0),9,-496,0,1.5);let o=Pn(!0),l=[];for(let c=0;c<26;c++){let h=e.fairCurve[Math.floor(c/26*e.fairCurve.length)],u=c%2?1:-1,f=h[0]+u*(h[2]+4.5);e.bilinear(e.water,f,-h[1])>2&&e.bilinear(e.sand,f,-h[1])>2&&l.push([f,-h[1],1.3])}for(let c of[-1,1])l.push([c*7,-3],[8+c*18,-468,1.4]);this.props(o,l),r(30,(c,h)=>{let u=e.bilinear(e.water,c,h);return u>-.4&&u<1.5}),this.holo()}else this[t](r)}road(t){return this.T.fairCurve.reduce((e,i)=>Math.abs(i[1]-t)<Math.abs(e[1]-t)?i:e)}shore(t,e){let i=this.T;return(s,r)=>{let a=i.bilinear(i.water,s,r);return a>t&&a<e}}lamps(t,e,i=1){this.props(e,t.map(([s,r])=>[s,-r,i]))}scatter(t,e,i,s,r={}){if(!e.length)return;let a=new ti(t,Oe({vc:1,rim:.4}),e.length),o=new ti(t,Ss({w:1.8,max:.07,color:this.th.ink}),e.length);e.forEach(([l,c],h)=>{let u=this.r()*6,f=this.r.range(...s);In(a,h,l,i(l,c),c,u,f),!r.bob&&!this.W.hole.land&&this.cast(t,l,c,u,f)}),o.instanceMatrix=a.instanceMatrix,a.frustumCulled=o.frustumCulled=!1,a.renderOrder=o.renderOrder=2,this.add(a),this.add(o),r.bob&&this.anim.push(l=>{a.position.y=o.position.y=Math.sin(l*r.speed)*r.bob})}wet(t,e,i,s=()=>!0){let r=this.T,a=this.r,o=[];for(let l=0;l<9e3&&o.length<t;l++){let c=a.range(r.x0+5,r.x0+r.nx*Ht-5),h=a.range(r.z0+5,r.z0+r.nz*Ht-5);r.bilinear(r.water,c,h)<-e&&s(c,h)&&o.every(u=>Mt(u[0]-c,u[1]-h)>i)&&o.push([c,h])}return o}maple(t){let[e,i]=this.road(228),[s,r]=this.road(274),a=this.gy(e,-i),o=this.gy(s,-r),l=Mt(s-e,r-i,o-a),c=this.add(Gi(Ld(l,l*.07),Oe({vc:1,rim:.4}),2,.07,this.th.ink));c.position.set((e+s)/2,(a+o)/2+.35,-(i+r)/2),c.rotation.order="YXZ",c.rotation.y=-Math.atan2(s-e,r-i),c.rotation.x=Math.atan2(o-a,Mt(s-e,r-i)),this.prop(Id(),52,-356,-.35,1.25),this.prop(xn(!1),0,-64,0,1.25),this.lamps([[-7,3],[7,3],[21,330],[52,326],[-10,214],[6,212]],Pn(!1)),t(80,this.shore(-.4,7),1.9)}marsh(t){let e=this.T,i=(a,o)=>a>-14&&o>-300&&o<-95;this.prop(Ud(),40,-346,-.45,1.3),this.scatter(Dd(),this.wet(11,5,15,i),()=>e.level-.02,[.9,1.7]),this.scatter(Nd(),this.wet(30,2.2,7),()=>e.level+.02,[.8,1.25],{bob:.05,speed:1.4}),this.lilies(60,-86,70,95,366);let s=Pn(!1,["#6f7f86","#ffd45e"]),r=[];for(let a=0;a<16;a++){let o=e.fairCurve[Math.floor(a/16*e.fairCurve.length)],l=o[0]-o[2]-3.4;e.bilinear(e.water,l,-o[1])>2&&e.bilinear(e.sand,l,-o[1])>1.5&&r.push([l,-o[1],1.35])}this.props(s,r),this.lamps([[-6,3],[6,3],[2,338],[31,330]],s,1.2),this.prop(xn(!1,1,["#c8483f","#22303a",0]),29,-240,.12,1.05),t(46,this.shore(-.3,1.5))}frost(t){let e=this.T;this.prop(Fd(),-2,-200,0,1.35),this.prop(kd(),7.5,4,-.7,.95),this.prop(xn(!1),-30,-108,.5,1.1),this.lamps([[-6.5,2],[-20,160],[9,178]],Pn(!1,["#9fb0d0","#ffe08a"]),1.1);let i=pe([{g:Nt(1.5,1.35,.26,7),c:"#ffffff",c2:"#b9defa"}]);this.scatter(i,this.wet(34,1.6,4.2),()=>e.level+.03,[.5,1.35],{bob:.03,speed:1}),this.scatter(ca("icicle",!0),this.wet(5,5,13),()=>e.level-.6,[.6,1]),t(40,this.shore(.2,3),1.6)}dune(t){let[e,i]=this.road(118);this.prop(Od(),e,-i,0,1.25),this.prop(zd(),22,-384,-.55,1.5);let s=[Nl(3),Nl(5),Nl(2)];[[-24,300],[9,300],[-27,316],[6,318],[-36,372],[-30,382],[-7,4],[7,4]].forEach(([l,c],h)=>this.prop(s[h>5?2:h%3],l,-c,h,h>5?.62:.95));let r=this.r,a=this.T,o=[];for(let l=0;l<400&&o.length<9;l++){let c=r()*ne,h=61+Math.cos(c)*r.range(12,24),u=-181+Math.sin(c)*r.range(12,24);a.bilinear(a.water,h,u)>2&&o.every(f=>Mt(f[0]-h,f[1]-u)>5)&&o.push([h,u])}this.scatter(ca("palm",!0),o,(l,c)=>this.gy(l,c),[.8,1.2]),t(50,(l,c)=>a.bilinear(a.fair,l,c)>6&&a.bilinear(a.green,l,c)>8&&a.bilinear(a.water,l,c)>2,2.1)}ember(t){let e=this.T,[i,s]=this.road(96);this.prop(Uh(),i,-s,0,1.35),this.prop(Uh(),-12,-392,0,1.5),this.lamps([[-7,3],[7,3],[-27,350],[2,376]],Pn(!1,["#5a4660","#ff9a3c"]),1.15);let r=[],a=this.r;for(let o=0;o<3e3&&r.length<16;o++){let l=a.range(-96,98),c=-a.range(30,420),h=Math.min(e.bilinear(e.fair,l,c),e.bilinear(e.green,l,c));h>14&&h<60&&e.bilinear(e.water,l,c)>6&&r.push([l,c])}this.scatter(Bd(),r,(o,l)=>this.gy(o,l)-.2,[.9,2.2]),this.scatter(ca("obsidian",!0),this.wet(9,2.6,16),()=>e.level-1.2,[.55,.95]),t(90,this.shore(-.3,4),1.9)}crown(t){let e=this.T,i=xn(!1,1,["#ffd45e","#8f7fe0",.25]),s=Pn(!1,["#cdbdf0","#fff3b0"]);this.prop(Gd(),2,-497,0,1.7);for(let o of[146,234,314,397]){let l=this.road(o);this.prop(i,l[0],-o,0,2.1)}this.prop(i,-37,-394,0,1.3),this.prop(i,0,22,0,1),this.lamps([[-7,3],[7,3],[-14,478],[18,482],[-12,462],[16,458]],s,1.2),[[-52,250,30,1.7],[58,120,34,1.5],[70,330,46,2.3],[-66,340,40,1.9],[-50,60,26,1.1],[44,440,48,1.4],[-58,452,50,2.2],[98,232,52,2.6],[-104,190,56,2.7]].forEach(([o,l,c,h],u)=>{var d;let f=this.add(Gi(this[d="isle"+u%3]||(this[d]=Hd(u%3,u%3!==1)),Oe({vc:1,rim:.4}),1.8,.12,this.th.ink));f.scale.setScalar(h),f.position.set(o,c,-l),f.rotation.y=u,this.anim.push(p=>{f.position.y=c+Math.sin(p*.35+u*1.3)*1.2,f.visible=!this.camP||f.position.distanceTo(this.camP)>9*h})});let r=this.r,a=[];for(let o=0;o<4e3&&a.length<58;o++){let l=r.range(-112,112),c=-r.range(-30,530),h=-e.bilinear(e.water,l,c);h>5&&h<34&&a.every(u=>Mt(u[0]-l,u[1]-c)>15)&&a.push([l,c])}for(let o=0;o<2;o++)this.scatter(Vd(o*5),a.filter((l,c)=>c%2===o),()=>e.level+.5,[1.3,3],{bob:.35,speed:.5+o*.2});t(40,this.shore(.5,3),1.5)}lilies(t,e=34,i=84,s=140,r=215){let a=this.T,o=this.r,l=pe([{g:new Oi(.7,14,.3,5.7),r:[-Math.PI/2,0,0],c:"#5fc46a"}]),c=[];for(let u=0;u<9e3&&c.length<t;u++){let f=o.range(e,i),d=-o.range(s,r);a.bilinear(a.water,f,d)<-2.5&&c.push([f,d])}let h=new ti(l,Oe({vc:1,side:ge}),c.length);c.forEach(([u,f],d)=>In(h,d,u,a.level+.06,f,o()*6,o.range(.7,1.6))),h.frustumCulled=!1,h.renderOrder=2,this.add(h)}koi(){let t=pe([{g:new de(.4,10,6),s:[.45,.25,1.4],c:"#ff7a3c"},{g:new de(.2,8,6),p:[0,.05,.25],s:[.7,.4,1],c:"#fff"},{g:new gi(.22,.5,5),p:[0,0,-.7],r:[1.57,0,0],s:[1,1,.3],c:"#ffb07a"}]);for(let e=0;e<6;e++){let i=this.add(new jt(t,Oe({vc:1})));i.renderOrder=2;let s=4+e*1.7,r=e*1.3;this.anim.push(a=>{let o=a*.25*(e%2?1:-1)+r;i.position.set(58+Math.cos(o)*s,this.T.level+.02,-180+Math.sin(o)*s*1.2),i.rotation.y=-o+(e%2?0:Math.PI)+Math.sin(a*4+e)*.15})}}beam(t){let e=new gi(7,70,20,1,!0);e.translate(0,-35,0),e.rotateZ(Math.PI/2);let i=new jt(e,new be({transparent:!0,depthWrite:!1,side:ge,blending:Xn,vertexShader:"varying float x; void main(){ x=abs(position.x)/70.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying float x; void main(){ float a=.17*(1.-x)*(1.-x)+.03*step(x,.55)*(1.-x); gl_FragColor=vec4(vec3(1.,.95,.69)*a,1.); }"}));i.position.y=16.2,i.renderOrder=4,t.add(i),this.anim.push(s=>{i.rotation.y=s*.6})}gulls(){let t=new _e;t.setAttribute("position",new Bt([0,0,.25,0,0,-.25,1.1,.25,0,0,0,.25,-1.1,.25,0,0,0,-.25],3));for(let e=0;e<9;e++){let i=this.add(new jt(t,new Ei({color:"#fff",side:ge}))),s=22+e*7,r=e*2.1;i.scale.setScalar(1.3),this.anim.push(a=>{let o=a*.18+r;i.position.set(30+Math.cos(o)*s,30+e%4*4+Math.sin(a+e)*2,-85+Math.sin(o)*s),i.rotation.y=-o,i.scale.y=1.3*Math.sin(a*5+e*2),i.visible=!this.camP||i.position.distanceTo(this.camP)>30})}}holo(){["\u795E","\u96FB","\u98A8","\u72D0","\u5922","\u96F7"].forEach((e,i)=>{let s=ar(128,128,h=>{h.font='900 96px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',h.textAlign="center",h.textBaseline="middle",h.shadowColor="#fff",h.shadowBlur=10,h.fillStyle="#fff",h.fillText(e,64,68),h.strokeStyle="#fff",h.lineWidth=4,h.strokeRect(6,6,116,116)}),r=this.add(new jt(new Bi(8,8),new Ei({map:s,color:i%2?"#5ff4ff":"#ff6fe0",transparent:!0,depthWrite:!1,side:ge,blending:Xn}))),a=90+i*72,o=i%2?1:-1,l=o*40+(i>3?14:0);r.position.set(l,this.gy(l,-a)+15,-a);let c=r.position.y;this.anim.push(h=>{r.position.y=c+Math.sin(h*.8+i)*.8,r.rotation.y=-o*.35+Math.sin(h*.4+i)*.2,r.material.opacity=.65+.2*Math.sin(h*9+i*5)*Math.sin(h*1.7)})})}buildPin(){let t=this.T,e=t.pin,i=this.pin=new ke,s=this.th.neon;this.cup=new jt(new Oi(.2,24),new Ei({color:"#160d1f"})),this.cup.rotation.x=-Math.PI/2,this.cup.position.y=.025;let r=new jt(new Fr(.2,.235,28),new Ei({color:"#fff"}));r.rotation.x=-Math.PI/2,r.position.y=.027,i.add(this.cup,r);let a=this.pole=new ke;a.add(Gi(Nt(.035,.035,3.6,8).translate(0,1.8,0),Oe({color:s?"#5ff4ff":"#fff",em:s?1:0}),1.6,.05,this.th.ink));let o=new Bi(1.7,1.05,12,4);o.translate(.85,0,0),this.fm=Oe({side:ge,map:ar(256,160,l=>{l.fillStyle=s?"#ff4fd8":"#ff4a5f",l.fillRect(0,0,256,160),l.strokeStyle="#2b1d3a",l.lineWidth=8,l.strokeRect(4,4,248,152),l.fillStyle="#fff",l.font='900 110px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(this.W.hole.jp,128,86)}),rim:0,em:s?.7:0}),this.fm.vertexShader=this.fm.vertexShader.replace("vec4 w=m*vec4(p,1.);","float fk=p.x*.42; p.z+=sin(uTime*7.-p.x*4.)*.16*fk; p.y-=fk*.12*(1.+sin(uTime*3.)*.3); vec4 w=m*vec4(p,1.);"),this.flag=new jt(o,this.fm),this.flag.position.y=3.05,a.add(this.flag),i.add(a),i.position.set(e.x,this.gy(e.x,e.z),e.z),this.add(i),this.beacon=new jt(new $e(.28,.28,60,10,1,!0).translate(0,30,0),new be({transparent:!0,depthWrite:!1,side:ge,uniforms:{...te,uC:{value:Me(this.th.accent)},uA:{value:1}},vertexShader:"varying float y;varying vec3 n,v; void main(){ y=position.y/60.; n=normalize(normalMatrix*normal); v=normalize((modelViewMatrix*vec4(position,1.)).xyz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC;uniform float uA,uTime;varying float y;varying vec3 n,v; void main(){ float k=abs(dot(normalize(n).xz,normalize(v.xz))); gl_FragColor=vec4(mix(uC,vec3(1.),smoothstep(.86,.95,k)*.55),(1.-y)*smoothstep(.15,.9,k)*(.4+.1*sin(uTime*3.+y*30.))*uA); }"})),this.beacon.renderOrder=6,i.add(this.beacon),this.glow=new jt(new $e(.46,.17,2.1,24,1,!0).translate(0,1.05,0),new be({transparent:!0,depthWrite:!1,side:ge,uniforms:{uC:{value:Me("#fff")},uK:{value:0},uTime:te.uTime},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,position.y/2.1); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC;uniform float uK,uTime;varying vec2 q; void main(){ float ray=step(.42,fract(q.x*9.+uTime*.35)),h=uK*(.62+.38*ray); float a=(step(q.y,h)*.2+step(q.y,h*.55)*.24)*min(1.,uK*2.); if(a<.01)discard; gl_FragColor=vec4(mix(uC,vec3(1.),step(q.y,h*.55)*.6),a); }"})),this.glow.renderOrder=6,this.glow.visible=!1,this.glow.frustumCulled=!1,i.add(this.glow)}decal(t,e,i,s,r,a,o=0){this.tu.uDc.value[t].set(e,i,s,o);let l=(this._c||(this._c=new Xt)).set(r);this.tu.uDcC.value[t].set(l.r,l.g,l.b,a)}burst(t,e){let i=this.T.pin;this.tu.uBurst.value.set(i.x,i.z,te.uTime.value,1.9+t*.75),this.tu.uBurstC.value.set(e),this.glow.material.uniforms.uC.value.set(e),this.glowT=t>1?te.uTime.value:null,this.glowD=1+t*.3}noDecal(t){this.tu.uDcC.value[t].w=0}update(t,e){let i=this.W;te.uTime.value=t,te.uRain.value=i.rain,te.uWind.value.set(i.wind.x,i.wind.z),this.syncTerrain(),this.tu.uNb.value=i.bunkers.length,this.tu.uNp.value=i.patches.length;for(let a=0;a<8;a++){let o=i.bunkers[a];o?this.tu.uBk.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uBk.value[a].set(0,0,0,0)}for(let a=0;a<6;a++){let o=i.patches[a];o?this.tu.uPt.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uPt.value[a].set(0,0,0,0)}let s=i.dynTrees;this.dynT.count=this.dynO.count=Math.min(24,s.length);for(let a=0;a<this.dynT.count;a++){let o=s[a],l=Math.max(.01,o.grow<1?Qf(o.grow):1);In(this.dynT,a,o.x,o.y,o.z,o.rot,o.s*l,o.s*l*(1+.25*Math.sin(o.grow*Math.PI)))}s.length&&(this.dynT.instanceMatrix.needsUpdate=!0);for(let a of this.lods){let o=a.c.distanceTo(e.position)<125;a.hi.visible=a.o.visible=o,a.lo.visible=!o}let r=this.T.pin;if(this.pin.position.y=this.gy(r.x,r.z),this.flag.rotation.y=Math.atan2(-i.wind.z,i.wind.x),this.glowT!=null){let a=(t-this.glowT)/this.glowD;this.glow.visible=a<1,this.glow.material.uniforms.uK.value=Math.min(1,a*7)*(1-he(.55,1,a)),a>=1&&(this.glowT=null)}this.camP=e.position;for(let a of this.anim)a(t)}dispose(){this.group.traverse(t=>{t.geometry&&!Object.values(Ul).includes(t.geometry)&&t.geometry.dispose();let e=t.material;if(e){for(let i in e.uniforms||{}){let s=e.uniforms[i].value;s&&s.isTexture&&s.dispose()}e.map&&e.map.dispose(),e.dispose()}t.isInstancedMesh&&t.dispose()}),this.group.removeFromParent()}};var xe=(n=0,t=0,e=0)=>new D(n,t,e),uv={hana:{skin:"#ffd9c2",hair:"#ff8a4c",hair2:"#e0592f",top:"#ffffff",trim:"#ff5f92",bottom:"#3b5bd6",sock:"#ffffff",shoe:"#ff5f92",eye:"#1fa878",cap:"#ff5f92",fem:1},ren:{skin:"#fdd3b8",hair:"#33406f",hair2:"#1d2547",top:"#24c0c4",trim:"#ffffff",bottom:"#2b2f4a",sock:"#2b2f4a",shoe:"#ffffff",eye:"#d8862a",cap:"#ffffff",fem:0},daichi:{skin:"#efb58c",skinSh:"#f0b3a0",hair:"#7a4a35",hair2:"#432630",top:"#e23b35",yoke:"#3b3257",trim:"#ffc83d",bottom:"#f4e8cf",sock:"#f4e8cf",shoe:"#3b3257",belt:"#3b3257",eye:"#2f7fe0",cap:"#ffffff",fem:0,big:1,tall:1.06}};function qd(n,t,e,i){n.clearRect(0,0,256,256),n.lineCap="round",n.lineJoin="round";let s="#3a2230",r={calm:[1,0,"smile"],focus:[.72,.5,"flat"],happy:[0,-.4,"open"],shock:[1.25,-.8,"o"],angry:[.7,1,"grit"],sad:[.75,-1,"frown"]}[e]||[1,0,"smile"];for(let o of[-1,1]){let l=128+o*46,c=128,h=i?.06:r[0];if(h===0||i)n.strokeStyle=s,n.lineWidth=8,n.beginPath(),n.arc(l,c+10,20,Math.PI*1.12,Math.PI*1.88),n.stroke();else{let f=33*h;n.save(),n.beginPath(),n.ellipse(l,c,22,f,0,0,7),n.fillStyle="#fff",n.fill(),n.clip(),n.fillStyle=t.eye,n.beginPath(),n.ellipse(l+o*-2,c+3,17,27*Math.min(1,h),0,0,7),n.fill(),n.fillStyle="rgba(20,10,40,.55)",n.fillRect(l-26,c-36,52,22),n.fillStyle="#1a1024",n.beginPath(),n.ellipse(l+o*-2,c+3,8,13*Math.min(1,h),0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(l-8,c-9,7,0,7),n.arc(l+7,c+13,3.6,0,7),n.fill(),n.restore(),n.strokeStyle=s,n.lineWidth=9,n.beginPath(),n.ellipse(l,c,23,f,0,Math.PI*1.06,Math.PI*1.94),n.stroke(),n.lineWidth=7,n.beginPath(),n.moveTo(l+o*21,c-f*.35),n.lineTo(l+o*31,c-f*.6),t.big||n.stroke()}n.strokeStyle=t.hair2,n.lineWidth=t.big?12:7;let u=c-48;n.beginPath(),n.moveTo(l-o*18,u+r[1]*13),n.quadraticCurveTo(l,u-5,l+o*22,u-r[1]*9),n.stroke(),n.fillStyle="rgba(255,110,120,.35)",n.beginPath(),n.ellipse(l+o*13,c+45,15,8,0,0,7),n.fill()}t.big&&(n.save(),n.translate(182,178),n.rotate(-.35),n.fillStyle="#fff3d0",n.strokeStyle=s,n.lineWidth=3,n.beginPath(),n.rect(-17,-7,34,14),n.fill(),n.stroke(),n.restore()),n.strokeStyle="#d58a7c",n.lineWidth=5,n.beginPath(),n.moveTo(125,162),n.lineTo(122,170),n.lineTo(129,171),n.stroke(),n.strokeStyle=s,n.lineWidth=5;let a=194;n.beginPath(),r[2]==="smile"?(n.arc(128,a-12,16,.5,2.64),n.stroke()):r[2]==="flat"?(n.moveTo(116,a),n.lineTo(141,a-2),n.stroke()):r[2]==="open"?(n.moveTo(108,a-10),n.quadraticCurveTo(128,a-4,148,a-10),n.quadraticCurveTo(142,a+18,128,a+18),n.quadraticCurveTo(114,a+18,108,a-10),n.fillStyle="#c23a4c",n.fill(),n.stroke()):r[2]==="o"?(n.ellipse(128,a,10,14,0,0,7),n.fillStyle="#a03044",n.fill(),n.stroke()):r[2]==="grit"?(n.rect(110,a-8,36,14),n.fillStyle="#fff",n.fill(),n.stroke(),n.beginPath(),n.moveTo(110,a-1),n.lineTo(146,a-1),n.stroke()):(n.arc(128,a+14,15,3.6,5.8),n.stroke()),(e==="sad"||e==="shock")&&(n.fillStyle="#7fd4ff",n.strokeStyle="#fff",n.lineWidth=3,n.beginPath(),n.moveTo(206,66),n.quadraticCurveTo(222,92,206,98),n.quadraticCurveTo(190,92,206,66),n.fill(),n.stroke())}var fv=xe(1),ua=xe(0,1),xi=xe(),kh=xe(),Xd=xe(),$d=new ii,kl=class{constructor(t){let e=this.L=uv[t];this.root=new ke,this.body=new ke,this.root.add(this.body);let i=(R,A={})=>Oe({color:R,rim:.55,shade:R===e.skin?e.skinSh||"#f6bcb8":"#9c93d2",...A}),s=(R,A,P=2.15)=>Gi(R,A,P,.034,"#2b1a33");this.parts={};let r=this.parts,a=e.fem,o=e.big,l=o?1.15:1;this.size=e.tall||1,this.root.scale.setScalar(this.size);let c=a?[[0,-.4],[.1,-.4],[.114,-.3],[.135,-.16],[.17,-.02],[.158,.1],[.075,.18],[0,.19]]:o?[[0,-.36],[.108,-.36],[.134,-.27],[.167,-.14],[.195,0],[.185,.11],[.08,.19],[0,.2]]:[[0,-.4],[.115,-.4],[.136,-.3],[.165,-.15],[.195,0],[.185,.11],[.08,.19],[0,.2]],h=new An(c.map(R=>new pt(R[0],R[1])),20);h.scale(1.18*l,1,.78*l),r.chest=new ke,r.chest.add(s(h,i(e.top)));let u=s(new yi(o?.104:.082,o?.028:.024,8,18).rotateX(Math.PI/2).translate(0,o?.182:.17,0),i(e.trim),1.2);r.chest.add(u);let f=s(new An([[a?.129:.156,-.2],[a?.153:.179,-.1]].map(R=>new pt(...R)),20).scale(1.2,1,.81),i(e.trim),0);if(f.children[0].visible=!1,o||r.chest.add(f),o&&r.chest.add(s(new An([[.199,-.01],[.201,.03],[.191,.113],[.084,.196]].map(R=>new pt(...R)),20).scale(1.18*l,1,.78*l),i(e.yoke),1)),this.body.add(r.chest),r.hips=new ke,this.body.add(r.hips),a){let R=new $e(.152,.325,.34,28,3,!0),A=R.attributes.position;for(let P=0;P<A.count;P++){let N=Math.atan2(A.getZ(P),A.getX(P)),L=1+.07*Math.sin(N*11)*(.17-A.getY(P))*3;A.setX(P,A.getX(P)*L),A.setZ(P,A.getZ(P)*L*.92)}R.computeVertexNormals(),R.translate(0,-.06,0),r.hips.add(s(R,i(e.bottom,{side:ge}))),r.hips.add(s(new $e(.153,.157,.05,20).translate(0,.1,0),i("#ffffff"),1))}else r.hips.add(s(new de(.18,18,12).scale(1.02*l,.85,.85*l),i(e.bottom))),r.hips.add(s(new $e(.172,.176,.05,20).scale(l,1,.82*l).translate(0,.09,0),i(e.belt||"#ffffff"),1));let d=r.head=new ke;d.scale.setScalar(1.2),this.body.add(d);let p=new de(.168,28,22),x=p.attributes.position;for(let R=0;R<x.count;R++){let A=x.getY(R)/.168;if(A<0){let P=1+A*.38*(.4+-A*.6);x.setX(R,x.getX(R)*P),x.setZ(R,x.getZ(R)*(1+A*.18)),x.setY(R,x.getY(R)*1.12)}}p.computeVertexNormals(),d.add(s(p,i(e.skin))),this.fc=document.createElement("canvas"),this.fc.width=this.fc.height=256,this.ft=new fs(this.fc);let m=new de(.171,24,18,Math.PI/2-.88,1.76,.88,1.5),g=m.attributes.position;for(let R=0;R<g.count;R++){let A=g.getY(R)/.171;if(A<0){let P=1+A*.38*(.4+-A*.6);g.setX(R,g.getX(R)*P),g.setZ(R,g.getZ(R)*(1+A*.18)),g.setY(R,g.getY(R)*1.12)}}let y=new jt(m,new Ei({map:this.ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));y.renderOrder=2,d.add(y);for(let R of[-1,1])d.add(s(new de(.034,10,8).scale(.6,1,.9).translate(R*.165,-.03,0),i(e.skin),1));let b=(R,A,P,N,L,F,B,X)=>{let G=new gi(X,B,7,3),J=G.attributes.position;for(let W=0;W<J.count;W++){let Q=(J.getY(W)+B/2)/B;J.setZ(W,J.getZ(W)*.55+Q*Q*B*.18)}return G.translate(0,B/2,0),G.computeVertexNormals(),{g:G,m:new re().compose(xe(R,A,P),new ii().setFromUnitVectors(ua,xe(N,L,F).normalize()),xe(1,1,1)),c:e.hair2,c2:e.hair}},_=[{g:new de(.187,22,14,0,6.3,0,1.75).rotateX(-.42).translate(0,.012,-.012),c:e.hair}],T=(R,A,P)=>b(R,.105,.148-R*R*4,P,-1,.1,A*.62,.042);if(a)_.push(T(-.1,.17,-.25),T(-.05,.14,.15),T(.01,.12,.2),T(.06,.15,.1),T(.11,.18,.25),b(-.165,.05,.06,-.12,-1,.05,.3,.045),b(.165,.05,.06,.12,-1,.05,.3,.045));else if(o){_[0].g.dispose(),_[0]={g:new de(.187,22,14,0,6.3,0,1.3).rotateX(-.3).translate(0,.014,-.01),c:e.hair},_.push({g:new de(.18,22,14,0,6.3,0,1.7).rotateX(-.85).translate(0,.008,-.012),c:e.hair2});for(let[R,A,P,N,L,F,B,X]of[[-.09,.11,.1,-.5,1,.55,.17,.07],[-.03,.125,.115,-.1,1,.6,.22,.078],[.04,.125,.115,.3,1,.55,.21,.078],[.1,.105,.095,.7,1,.45,.16,.07],[-.1,.12,.02,-.7,1,0,.17,.075],[0,.15,.03,.1,1,.1,.21,.085],[.1,.12,.02,.75,1,0,.17,.075],[-.07,.13,-.07,-.5,1,-.5,.17,.08],[.07,.13,-.07,.5,1,-.5,.17,.08],[0,.1,-.13,0,.8,-1,.16,.08]])_.push(b(R,A,P,N,L,F,B,X));_.push(b(.045,.11,.165,.5,-1,.12,.1,.03))}else{_.push(T(-.11,.17,-.3),T(-.05,.19,.3),T(.02,.15,.35),T(.08,.17,-.1),T(.13,.15,.3));for(let[R,A,P,N,L,F,B]of[[-.06,.16,0,-.4,1,-.2,.13],[.06,.16,0,.5,1,-.1,.14],[-.13,.09,-.1,-1,.5,-.5,.15],[.13,.09,-.1,1,.5,-.5,.15],[0,.12,-.14,0,.7,-1,.17],[-.17,-.02,.03,-.4,-1,.1,.12],[.17,-.02,.03,.4,-1,.1,.12],[0,.16,-.05,.1,1,-.5,.17],[-.1,.13,-.05,-.7,.9,-.3,.17],[.1,.13,-.05,.75,.8,-.3,.18],[-.15,.03,-.07,-1,.1,-.6,.16],[.15,.03,-.07,1,.1,-.6,.16],[0,.05,-.17,.1,.2,-1,.18],[-.08,-.05,-.16,-.3,-.5,-1,.15],[.08,-.05,-.16,.3,-.5,-1,.15]])_.push(b(R,A,P,N,L,F,B*.85,.075))}if(d.add(s(pe(_),i("#fff",{vc:1,rim:.55,hair:1}))),o){d.add(s(new $e(.187,.193,.044,26,1,!0).rotateX(-.2).translate(0,.07,-.006),i(e.cap,{side:ge}),1.2)),d.add(s(new de(.018,12,8).scale(1,1,.4).translate(0,.106,.184),i(e.top),.8)),this.band=new ke,this.band.position.set(0,.035,-.195),d.add(this.band),this.band.add(s(new de(.03,10,8),i(e.cap),1)),this.bandSeg=[];for(let R of[-1,1]){let A=this.band;for(let P=0;P<4;P++){let N=new ke;N.position.set(P?0:R*.018,P?-.07:0,0),N.add(s(new vi(.036+P*.004,.078,.01).translate(0,-.038,0),i(e.cap),1)),N.userData={s:R,i:P},A.add(N),this.bandSeg.push(N),A=N}}}else{d.add(s(new $e(.183,.192,.045,24,1,!0).rotateX(-.2).translate(0,.092,-.008),i(e.cap,{side:ge}),1.2));let R=new $e(.2,.2,.014,20,1,!1,-1.05,2.1);R.scale(1,1,1.22).rotateX(-.12).translate(0,.106,.04),d.add(s(R,i(e.cap,{side:ge}),1.2))}if(a){this.tail=new ke,this.tail.position.set(0,.09,-.18),d.add(this.tail),this.tailSeg=[];let R=this.tail;for(let A=0;A<5;A++){let P=new ke;P.position.y=A?-.115:0;let N=[.06,.078,.072,.054,.034][A],L=new de(N,12,9).scale(.95,1.25,.9).translate(0,-.06,0);if(A===4){L.dispose();let F=new gi(.042,.17,8).rotateX(Math.PI).translate(0,-.08,0);P.add(s(F,i(e.hair2),1.5))}else P.add(s(L,i(A>2?e.hair2:e.hair),1.5));R.add(P),this.tailSeg.push(P),R=P}this.tail.add(s(new yi(.035,.02,8,12),i(e.trim),1))}r.neck=this.seg(.05*l*l,.05*l*l,i(e.skin)),r.ua=[0,1].map(()=>this.seg(.052*l,.043*l,i(e.skin))),r.sl=[0,1].map(()=>this.seg(.076*l,.07*l,i(e.yoke||e.top))),r.fa=[0,1].map(()=>this.seg(.043*l,.034*l,i(e.skin))),o&&(r.wb=[0,1].map(()=>this.seg(.049,.049,i(e.trim)))),r.hand=[0,1].map(R=>{let A=s(new de(.048*l,12,10),i(R?"#ffffff":e.skin));return this.body.add(A),A}),r.th=[0,1].map(()=>this.seg(a?.082:.09*l,.062*l,i(a?e.skin:e.bottom))),r.sh=[0,1].map(()=>this.seg(.062*l,.042*l*l,i(e.sock))),r.kn=[0,1].map(()=>{let R=s(new de(.062*l,12,10),i(a?e.skin:e.bottom),1.2);return this.body.add(R),R}),r.foot=[0,1].map(()=>{let R=new de(.075,14,10).scale(.85*l,.72,1.7).translate(0,.045,.05),A=R.attributes.position;for(let N=0;N<A.count;N++)A.getY(N)<0&&A.setY(N,0);R.computeVertexNormals();let P=s(R,i(e.shoe));return this.body.add(P),P});let M=r.club=new ke;this.body.add(M),this.shaft=s(new $e(.009,.007,1,6).translate(0,-.5,0),i("#e8eef8"),1),M.add(this.shaft),M.add(s(new $e(.016,.013,.26,8).translate(0,.02,0),i("#2b2440"),1)),this.heads={driver:s(new de(.075,14,10).scale(.85,.62,1.15).translate(0,.02,.055),i("#ff4f6d",{spec:1})),iron:s(new vi(.022,.075,.105).translate(0,.02,.05),i("#dfe8f5",{spec:1})),wedge:s(new vi(.026,.092,.11).rotateZ(-.6).translate(0,.025,.05),i("#ffe08a",{spec:1})),putter:s(new vi(.03,.035,.15).translate(0,0,.05),i("#9ff0ff",{spec:1}))};for(let R in this.heads)M.add(this.heads[R]);this.clubLen=.95,this.setClub("driver"),this.shU={uG:{value:xe(0,0,0)},uN:{value:xe(0,1,0)}},this.shadow=[],this.root.updateMatrixWorld(!0);let v=new be({transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Xc,stencilZPass:qc,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...te,...this.shU,uC:{value:new Xt("#2a2358")}},vertexShader:"uniform vec3 uSun,uG,uN; void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=dot(w.xyz-uG,uN)/max(.12,dot(uSun,uN)); w.xyz-=uSun*d; w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,.4); }"}),w=[];this.root.traverse(R=>{R.isMesh&&R.userData.ink&&w.push(R)});for(let R of w){let A=new jt(R.geometry,v);A.frustumCulled=!1,A.renderOrder=1,R.add(A)}this.mood="",this.setMood("calm"),this.pose={swing:0,putt:0,react:null,rt:0},this.t=Math.random()*9,this.sw=0,this.blinkT=2,this.reactW=0,this.idle=1,this.update(.016)}seg(t,e,i){let s=new Ir(1,1,5,12),r=s.attributes.position;for(let l=0;l<r.count;l++){let c=r.getY(l),h=c>0,u=h?e:t,f=h?.5:-.5;r.setXYZ(l,r.getX(l)*u,f+(c-f)*1e-4+(h?.5:0)*0,r.getZ(l)*u)}s.dispose();let a=new $e(e,t,1,12,1),o=Gi(a,i,1.95,.031,"#2b1a33");return o.userData.caps=[t,e].map(l=>{let c=Gi(new de(l,12,9),i,1.95,.031,"#2b1a33");return this.body.add(c),c}),this.body.add(o),o}link(t,e,i){t.position.copy(e).add(i).multiplyScalar(.5),xi.copy(i).sub(e);let s=xi.length()||1e-4;t.quaternion.setFromUnitVectors(ua,xi.divideScalar(s)),t.scale.set(1,s,1),t.userData.caps[0].position.copy(e),t.userData.caps[1].position.copy(i)}ik(t,e,i,s,r,a){xi.copy(e).sub(t);let o=xi.length(),l=(i+s)*.999;o>l&&(e.copy(t).addScaledVector(xi,l/o),o=l,xi.copy(e).sub(t)),xi.divideScalar(o||1);let c=nt((i*i-s*s+o*o)/(2*o),-i,i),h=Math.sqrt(Math.max(0,i*i-c*c));return kh.copy(r).addScaledVector(xi,-r.dot(xi)).normalize(),a.copy(t).addScaledVector(xi,c).addScaledVector(kh,h)}setClub(t){this.club=t;for(let i in this.heads)this.heads[i].visible=i===t;this.clubLen={driver:1.08,iron:.95,wedge:.88,putter:.84}[t];let e=this.clubLen;this.shaft.scale.y=e;for(let i in this.heads)this.heads[i].position.y=-e}setMood(t){t!==this.mood&&(this.mood=t,qd(this.fc.getContext("2d"),this.L,t,!1),this.ft.needsUpdate=!0)}place(t,e,i,s,r){this.root.position.set(t,e,i),this.root.rotation.y=Math.PI/2-s,this.shU.uG.value.set(t,e,i),this.shU.uN.value.copy(r||ua)}react(t){this.pose.react=t,this.pose.rt=0}update(t){this.t+=t;let e=this.t,i=this.parts,s=this.pose,r=this.club==="putter";if(s.rt+=t,(this.blinkT-=t)<0){let Lt=this.blinkT>-.12;qd(this.fc.getContext("2d"),this.L,this.mood,Lt),this.ft.needsUpdate=!0,Lt||(this.blinkT=2+Math.random()*3)}this.reactW=js(this.reactW,s.react?1:0,7,t);let a=this.reactW,o=s.react||this.lastR;this.lastR=o;let l=s.swing,c=Math.max(0,-l),h=Math.max(0,l),u=Math.sin(e*2)*.008,f=s.idle!==!1&&l===0?Math.sin(e*1.4)*.5:0,d=r?.5:.36-h*.36,p=r?l*.12:l<0?-c*1.45:h*1.6,x=r?0:l<0?-c*.6:h*1.45,m=r?0:l<0?-c*.05:h*.13,g=o==="cheer"?a*Math.max(0,Math.sin(s.rt*7))*.16:0,y=o==="sad"?a:0,b=o==="shiver"?a*Math.sin(e*50)*.008:0,_=At(1,0,a),T=xe(m*_+b,.9-(r?.03:.045)*_-c*.02-y*.07+g+u*.5,(-.09-(r?.05:0))*_*(1-h)),M=At(d,y*.42-(o==="cheer"?.08:0),a);i.hips.position.copy(T),i.hips.rotation.set(.12*_,x*_,0);let v=xe(T.x*.6-(r?0:c*.02)*_,T.y+.44*Math.cos(M)+u,T.z+.44*Math.sin(M));i.chest.position.copy(v),i.chest.rotation.set(0,0,0),i.chest.rotateX(M*.95),i.chest.rotateY(p*_),h>0&&i.chest.rotateZ(h*.1*_);let w=i.chest.quaternion,R=xe(0,.17,0).applyQuaternion(w).add(v),A=xe(0,.255,At(.05,.02,a)).applyAxisAngle(fv,M*.7).add(xe(0,.17,0).applyQuaternion(w)).add(v);i.head.position.copy(A),this.link(i.neck,R,A.clone().lerp(R,.3));let P=he(.35,.9,h);i.head.rotation.set(0,0,0,"YXZ"),i.head.rotation.y=At(At(c*-.12,1.45,P)+f*.25*(r?1.2:1),o==="cheer"?.5:.25,a),i.head.rotation.x=At(At(.52,-.08,P),y*.6-(o==="cheer"?.15:0)+.05,a);let N=xe(0,v.y+.08,v.z),L=this.reach(),F=xe(0,.05-N.y,L-N.z).normalize(),B=r?.58:.6,X=r?l*.4:l<0?-Sl(c)*2.45:h*2.7,G=r?0:l<0?-he(.1,1,c)*1.55:he(.12,1,h)*1.75,J=r?0:(l<0?c:h)*.16,W=xe(0,F.y,F.z*(1-J*1.6)).normalize(),Q=Lt=>xe(Math.sin(Lt),0,0).addScaledVector(W,Math.cos(Lt)),ft=N.clone().addScaledVector(Q(X),B*(1-.12*(l<0?c:h))),_t=Q(X+G);ft.z+=.05*c,ft.y-=.03*c,(l===0||Math.abs(l)<.02)&&(ft.x+=f*.004);let Qt=xe(f*.02*(r?.3:1),.02,L).sub(ft),Z=1-he(0,.28,Math.abs(l));_t.lerp(Qt.normalize(),Z*(r?.4:1)).normalize();let at=xe(-.24,v.y-.42,.12),bt=xe(.25,v.y-.42,.12),It=xe(-.25,-1,.15).normalize();o==="cheer"?(bt.set(.26,v.y+.52+Math.sin(s.rt*14)*.05,.14),at.set(-.34,v.y-.1,.25),It.set(-.4,1,.1).normalize()):o==="sad"?(bt.set(.16,v.y-.5,.2),at.set(-.18,v.y-.5,.2)):o==="think"?(bt.set(.05,v.y+.12,.25),at.set(-.22,v.y-.36,.16)):o==="shiver"?(bt.set(-.13,v.y-.05,.2),at.set(.13,v.y-.12,.21),It.set(.2,-1,.1).normalize()):o==="point"&&bt.set(.62,v.y+.12,.2);let mt=ft.clone().addScaledVector(_t,.05).lerp(at,a),Wt=ft.clone().addScaledVector(_t,-.045).lerp(bt,a);for(let Lt=0;Lt<2;Lt++){let Rt=Lt?1:-1,$t=this.L.fem?.175:this.L.big?.238:.205,le=xe(Rt*$t,.07,0).applyQuaternion(w).add(v),Gt=Lt?Wt:mt,Te=xe(Rt*.55,-.8,-.35-a*.3).applyAxisAngle(ua,p*_*.6),se=this.ik(le,Gt,.31,.31,Te,Xd).clone();this.link(i.ua[Lt],le,se),this.link(i.sl[Lt],le,le.clone().lerp(se,.55)),this.link(i.fa[Lt],se,Gt),i.hand[Lt].position.copy(Gt),i.wb&&this.link(i.wb[Lt],Gt.clone().lerp(se,.16),Gt.clone().lerp(se,.34));let Be=xe(Rt*.09,-.04,0).applyAxisAngle(ua,x*_*.8).add(T),Ee=this.club==="driver"?.23:r?.15:.19,He=xe(Rt*At(Ee,.13,a),.07+g*(o==="cheer"?1:0),0),Ae=0,si=Rt*.25;!Lt&&!r&&(Ae=he(.25,1,h)*_,He.y+=Ae*.12,He.x+=Ae*.05,He.z+=Ae*.03,si=At(-.25,1.3,Ae));let ri=this.ik(Be,He,.42,.42,xe(Rt*.18+(Lt?0:Ae),0,1),Xd).clone();this.link(i.th[Lt],Be,ri),this.link(i.sh[Lt],ri,He),i.kn[Lt].position.copy(ri),i.foot[Lt].position.set(He.x,He.y-.07-Ae*.03,He.z),i.foot[Lt].rotation.set(Ae*.95,si,0,"YXZ")}if(i.club.position.copy(ft).lerp(at,a).addScaledVector(_t,-.08*_),xi.copy(_t).lerp(It,a).normalize(),i.club.quaternion.setFromUnitVectors(kh.set(0,-1,0),xi),r||($d.setFromAxisAngle(xi,-X*0),i.club.quaternion.premultiply($d)),this.headLocal=i.club.position.clone().addScaledVector(xi,this.clubLen),this.tail){let Lt=te.uWind.value,Rt=Math.min(1,Lt.length()/12),$t=this.root.rotation.y,le=Lt.x*Math.cos($t)-Lt.y*Math.sin($t),Gt=Lt.x*Math.sin($t)+Lt.y*Math.cos($t);this.tailSeg.forEach((Te,se)=>{Te.rotation.x=(se?.05:.6)-Gt*.018+Math.sin(e*(2.2+Rt*5)-se*.7)*(.05+Rt*.1)-i.head.rotation.x*(se?0:.7),Te.rotation.z=le*.03+Math.sin(e*1.9-se*.6)*.06})}if(this.band){let Lt=te.uWind.value,Rt=Math.min(1,Lt.length()/12),$t=this.root.rotation.y,le=Lt.x*Math.cos($t)-Lt.y*Math.sin($t),Gt=Lt.x*Math.sin($t)+Lt.y*Math.cos($t);for(let Te of this.bandSeg){let{s:se,i:Be}=Te.userData;Te.rotation.x=(Be?.06:.55-i.head.rotation.x*.7)-Gt*.02+Math.sin(e*(2.6+Rt*6)-Be*.9+se)*(.07+Rt*.14),Te.rotation.z=(Be?0:se*.28)+le*.03+Math.sin(e*2.1-Be*.7+se)*.06}}}ballZ(){return this.reach()*this.size}reach(){return{driver:.86,iron:.72,wedge:.64,putter:.42}[this.club]}clubHeadWorld(t){return t.copy(this.headLocal).applyMatrix4(this.root.matrixWorld)}};var Ol=900,dv={dot:0,petal:1,star:2,ring:3,puff:4,shard:5,glint:6,hero:7},zl=class{constructor(t){let e=this.g=new Xs;e.setAttribute("position",new Bt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(Ol*4),this.b=new Float32Array(Ol*4),this.c=new Float32Array(Ol*4);for(let[i,s]of[["pa","a"],["pb","b"],["pc","c"]])e.setAttribute(i,new Bn(this[s],4).setUsage(Kc));this.m=new jt(e,new be({transparent:!0,depthWrite:!1,uniforms:{...te},vertexShader:`${ui} attribute vec4 pa,pb,pc;varying vec2 q;varying vec4 vc;varying float vs; void main(){ q=position.xy;vc=pc;vs=pb.y; float c=cos(pb.x),s=sin(pb.x); vec4 v=viewMatrix*vec4(pa.xyz,1.); vec2 o=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*pa.w; if(vs>.5&&vs<1.5)o*=vec2(1.,.35+.65*abs(cos(pb.x*1.7))); v.xy+=o; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 q;varying vec4 vc;varying float vs; void main(){ float r=length(q),a=1.; vec3 c=vc.rgb;
        if(vs<.5){ a=step(r,1.); c=mix(c,c*.7,step(.72,r)); } else if(vs<1.5){ float w=.55*(1.-q.y*q.y)*(q.y>0.?1.:1.1); a=step(abs(q.x),w)*step(.12,length(q-vec2(0.,1.))); c=mix(c,vec3(1.),smoothstep(.2,-.8,q.y)*.4); }
        else if(vs<2.5){ float n=atan(q.y,q.x); a=step(r,.35+.65*pow(abs(cos(n*2.)),6.)); } else if(vs<3.5){ a=smoothstep(.09,.05,abs(r-.88)); } else if(vs<4.5){ a=step(r,1.); c=mix(c,c*.82,step(.25,q.x*.5-q.y*.6)); } else if(vs<5.5){ a=step(abs(q.x),.28*(1.-abs(q.y))); }
        else if(vs<6.5){ float s=.085/(abs(q.x)*abs(q.y)*26.+.085)*(1.-r); a=max(step(.36,s),(1.-smoothstep(.1,1.,r))*.3); c=mix(c,vec3(1.),step(.52,s)); } // four-point glint with a soft glow
        else { float m=abs(mod(atan(q.x,q.y)+.62832,1.256637)-.62832),R=.2939/(.2939*cos(m)+.5955*sin(m)),w=fwidth(r)+.01; a=1.-smoothstep(R-w,R,r); c=mix(c,min(c*1.15+.22,vec3(1.)),step(q.x*.7,q.y-.02)); c=mix(vec3(.114,.07,.2),c,1.-smoothstep(R*.74-w,R*.74,r)); } // inked five-point star, lit from one side
        a*=vc.a; if(a<.02)discard; gl_FragColor=vec4(c,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m),this.p=[],this.k=new Xt,this.amb={},this.ambient(t,"petal",420,"vec3 box=vec3(46.,20.,46.); vec3 v=vec3(uOff.x,uTime*uFall,uOff.y); vec3 p=mod(sd.xyz*box+v*(.8+sd.w*.4)+vec3(sin(uTime*1.3+sd.w*40.)*.9,0.,cos(uTime+sd.w*60.)*.9)-cc,box)-box*.5; float an=uTime*(1.+sd.w*2.)+sd.x*30.; float round_=step(1.5,uKind); vec2 o=position.xy*mix(.07,.13,sd.w)*(uKind<.5?1.:uKind<1.5?1.35:uKind<2.5?2.7:uKind<3.5?1.15:uKind<4.5?.52:1.); if(round_<.5)o=vec2(cos(an)*o.x-sin(an)*o.y,sin(an)*o.x+cos(an)*o.y)*vec2(1.,.35+.65*abs(sin(an*.8))); vec4 e=viewMatrix*vec4(p+cc,1.); e.xy+=o; al=smoothstep(2.4,4.5,-e.z)*(1.-smoothstep(17.,23.,length(p))); if(uKind>1.5&&uKind<3.5)al*=.25+.75*smoothstep(-.3,.6,sin(uTime*1.7+sd.w*50.)); if(uKind>4.5)al*=.6+.4*sin(uTime*9.+sd.w*70.);",`float r=length(q); c=mix(uC,uC2,step(.0,q.x+q.y*.3));
        if(uKind<.5){ float w=.42*(1.-q.y*q.y)*(1.15+.35*q.y); if(abs(q.x)>w||length(q-vec2(0.,.95))<.2)discard; c=mix(c,vec3(1.),step(abs(q.x),.05)*.35); }
        else if(uKind<1.5){ float n=atan(q.x,q.y),R=.34+.62*pow(abs(cos(n*2.5)),1.4); if(cos(n)<-.86)R=max(R*.4,step(abs(q.x),.06)*.95); if(r>R)discard; c=mix(c,c*.72,step(abs(q.x),.05)); }
        else if(uKind<2.5){ a=max(step(r,.2),(1.-smoothstep(.0,1.,r))*.42); c=mix(uC2,mix(uC,vec3(1.),.6),step(r,.2)); }
        else if(uKind<3.5){ float s=.085/(abs(q.x)*abs(q.y)*26.+.085)*(1.-r); a=max(step(.36,s),(1.-smoothstep(.1,1.,r))*.25); c=mix(sd2>.5?uC:uC2,vec3(1.),step(.55,s)); }
        else if(uKind<4.5){ a=1.-smoothstep(.75,1.,r); c=mix(uC,uC2,step(.1,q.x-q.y)); }
        else { a=max(step(r,.3),(1.-smoothstep(.0,1.,r))*.5); c=mix(uC2,mix(uC,vec3(1.,.95,.7),.5),step(r,.3)); } if(a<.02)discard;`),this.ambient(t,"rain",1100,"vec3 box=vec3(34.,22.,34.); vec3 v=vec3(uOff.x*.8,-uTime*30.,uOff.y*.8); vec3 p=mod(sd.xyz*box+v-cc,box)-box*.5; vec3 d=normalize(vec3(uWind.x*.8,-30.,uWind.y*.8)); vec4 e=viewMatrix*vec4(p+cc+d*position.y*.75,1.); e.x+=position.x*.012; al=smoothstep(2.,5.,-e.z)*step(sd.w,uRain);","c=uC; a=.5;"),this.ambient(t,"wind",46,"vec3 box=vec3(60.,18.,60.); float sp=length(uWind); vec3 d=vec3(uWind.x,0.,uWind.y)/max(sp,.01); vec3 v=vec3(uOff.x,0.,uOff.y)*1.8; vec3 p=mod(sd.xyz*box+v*(.8+.5*sd.w)-cc,box)-box*.5; float t=position.y*.5+.5; vec3 u=vec3(-d.z,0.,d.x); float L=clamp(sp*.55,1.,8.); vec3 w=p+cc+d*position.y*L; w.y+=sin(t*5.+uTime*2.+sd.x*9.)*.35+position.x*.035; w+=u*sin(t*4.+sd.y*20.)*.3; vec4 e=viewMatrix*vec4(w,1.); al=smoothstep(3.,8.,-e.z)*sin(t*3.1416)*smoothstep(3.5,10.,sp)*(1.-smoothstep(20.,29.,length(p)))*(.35+.65*sd.w);","c=uC; a=.8;",14)}ambient(t,e,i,s,r,a=1){let o=new Bi(2,2,1,a),l=new Xs;l.index=o.index,l.setAttribute("position",o.attributes.position);let c=new Float32Array(i*4);for(let f=0;f<c.length;f++)c[f]=Math.random();l.setAttribute("sd",new Bn(c,4)),l.instanceCount=i;let h={...te,cc:{value:new D},uOff:{value:new pt},uC:{value:Me("#fff")},uC2:{value:Me("#fff")},uFall:{value:-1.1},uKind:{value:0}},u=new jt(l,new be({transparent:!0,depthWrite:!1,side:ge,uniforms:h,vertexShader:`${ui} attribute vec4 sd;uniform vec3 cc;uniform vec2 uOff;uniform float uFall,uKind;varying vec2 q;varying float al,sd2; void main(){ q=position.xy;sd2=fract(sd.w*7.); ${s} gl_Position=projectionMatrix*e; }`,fragmentShader:`uniform vec3 uC,uC2;uniform float uKind;varying vec2 q;varying float al,sd2; void main(){ if(al<.02)discard; vec3 c=uC; float a=1.; ${r} gl_FragColor=vec4(c,a*al); }`}));u.frustumCulled=!1,u.renderOrder=7,t.add(u),this.amb[e]={m:u,u:h,n:i}}theme(t,e=0){let i=this.amb.petal;i.u.uC.value.set(t[0]),i.u.uC2.value.set(t[1]),i.m.geometry.instanceCount=t[2],i.u.uFall.value=t[3],i.u.uKind.value=e}add(t){this.p.length>=Ol&&this.p.shift(),this.p.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:-9,drag:.5,size:.1,grow:0,rot:Math.random()*ne,spin:0,life:1,t:0,color:"#fff",shape:"dot",fade:.4},t))}burst(t,e){for(let i=0;i<t;i++)this.add(e(i,i/t))}sand(t,e,i,s=1){this.burst(Math.round(34*s),()=>{let r=Math.random()*ne,a=Math.random()*3.2*s;return{x:t,y:e+.1,z:i,vx:Math.cos(r)*a,vz:Math.sin(r)*a,vy:2.5+Math.random()*5.5*s,size:.05+Math.random()*.13,color:Math.random()<.5?"#ffe9b0":"#e2bd77",life:.7+Math.random()*.6,shape:"dot"}}),this.burst(8,()=>{let r=Math.random()*ne;return{x:t,y:e+.3,z:i,vx:Math.cos(r)*1.8,vz:Math.sin(r)*1.8,vy:.9,g:0,drag:2,size:.35,grow:1.4,color:"#fff2cf",life:.8,shape:"puff",fade:1}})}splash(t,e,i,s=["#fff","#bff0ff","#6fd3f7"]){this.burst(46,()=>{let r=Math.random()*ne,a=.6+Math.random()*2.6;return{x:t,y:e,z:i,vx:Math.cos(r)*a,vz:Math.sin(r)*a,vy:4+Math.random()*7,size:.06+Math.random()*.15,color:s[Math.random()*3|0],life:1.2,shape:"dot"}});for(let r=0;r<3;r++)this.add({x:t,y:e+.2,z:i,g:0,size:.3,grow:3+r*1.6,color:s[0],life:.7+r*.2,shape:"ring",fade:1})}dust(t,e,i,s=1,r=["#ffffff","#c9f29a","#8fdc5e"]){this.burst(Math.round(12*s),()=>{let a=Math.random()*ne,o=Math.random()*2.4*s;return{x:t,y:e+.05,z:i,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:1+Math.random()*3*s,size:.05+Math.random()*.09,color:r[Math.random()*r.length|0],life:.6,shape:Math.random()<.5?"shard":"dot",spin:8}})}impact(t,e,i,s="#fff",r=1){this.add({x:t,y:e,z:i,g:0,size:.2,grow:5*r,color:s,life:.32,shape:"ring",fade:1}),this.add({x:t,y:e,z:i,g:0,size:.5*r,grow:1.5,color:"#fff",life:.14,shape:"star",fade:.5,spin:3}),this.burst(Math.round(18*r),()=>{let a=Math.random()*ne,o=Math.random()*1.4,l=4+Math.random()*7*r;return{x:t,y:e,z:i,vx:Math.cos(a)*Math.cos(o)*l,vy:Math.sin(o)*l,vz:Math.sin(a)*Math.cos(o)*l,g:-4,drag:2.4,size:.05+Math.random()*.08,color:Math.random()<.5?s:"#fff",life:.5,shape:"star"}})}petals(t,e,i,s=40,r=["#ffc4dc","#ff9cc6","#fff"],a=1){this.burst(s,()=>{let o=Math.random()*ne,l=1+Math.random()*4;return{x:t,y:e+Math.random()*2,z:i,vx:Math.cos(o)*l,vz:Math.sin(o)*l,vy:2+Math.random()*5,g:-3,drag:1.2,size:(.1+Math.random()*.1)*a,color:r[Math.random()*r.length|0],life:2+Math.random(),shape:"petal",spin:4*(Math.random()-.5)}})}confetti(t,e,i){this.petals(t,e,i,70,["#ffe14f","#ff7fb2","#5cc6ee","#fff","#8fdc5e"]);for(let s=0;s<14;s++){let r=Math.random()*ne;this.add({x:t,y:e,z:i,vx:Math.cos(r)*3,vz:Math.sin(r)*3,vy:6+Math.random()*4,g:-7,size:.22,color:"#ffe14f",life:1.4,shape:"star",spin:6})}}jackpot(t,e,i,s,r){let a=.75+s*.13,o=[r,"#ffd83d","#ffffff","#ff7fb2","#5ff4ff"],l=Math.random;this.burst(8+s*9,(c,h)=>{let u=h*ne*2.4,f=.7+l()*1.5;return{x:t,y:e,z:i,vx:Math.cos(u)*f,vz:Math.sin(u)*f,vy:(3.4+l()*3)*a,g:-7.5,drag:.5,size:.075+l()*.075+s*.008,color:o[c%(s?5:2)],life:1+l()*.6,shape:"hero",spin:(l()-.5)*8,fade:.18}}),this.burst(6+s*8,()=>{let c=l()*ne,h=.4+l()*2.6;return{x:t,y:e+.1,z:i,vx:Math.cos(c)*h,vz:Math.sin(c)*h,vy:(2+l()*4.4)*a,g:-3.2,drag:1.5,size:.1+l()*.13,color:l()<.5?r:"#fff3b0",life:.7+l()*.7,shape:"glint",fade:.5}}),s&&this.petals(t,e,i,10+s*12,["#ffc4dc","#ff9cc6","#fff",r],.6)}update(t,e,i){for(let a in this.amb){let o=this.amb[a];o.u.cc.value.copy(e.position),o.u.uOff.value.x+=i.x*t*(a==="rain"?1.2:.8),o.u.uOff.value.y+=i.z*t*(a==="rain"?1.2:.8)}this.amb.rain.m.visible=te.uRain.value>.02;let s=0,r=this.p;for(let a=r.length-1;a>=0;a--){let o=r[a];o.t+=t,o.t>=o.life&&(r[a]=r[r.length-1],r.pop())}for(let a of r){let o=Math.exp(-a.drag*t);a.vx*=o,a.vz*=o,a.vy=a.vy*o+a.g*t,a.x+=(a.vx+(a.shape==="petal"?i.x*.3:0))*t,a.y+=a.vy*t,a.z+=(a.vz+(a.shape==="petal"?i.z*.3:0))*t,a.size+=a.grow*t,a.rot+=a.spin*t;let l=this.k.set(a.color),c=s*4,h=(a.life-a.t)/a.life;this.a[c]=a.x,this.a[c+1]=a.y,this.a[c+2]=a.z,this.a[c+3]=a.size,this.b[c]=a.rot,this.b[c+1]=dv[a.shape],this.c[c]=l.r,this.c[c+1]=l.g,this.c[c+2]=l.b,this.c[c+3]=Math.min(1,h/a.fade),s++}this.g.instanceCount=s;for(let a of["pa","pb","pc"])this.g.attributes[a].needsUpdate=!0}};var pv=0,mv={calm:1,focus:.7,happy:0,shock:1.18,angry:.68,sad:.72,smug:.58,broken:-1,power:.85},zh=(n,t,e,i,s,r)=>{let a=mv[i]??1,o="";for(let l of[-1,1]){let c=100+l*27,h=112;if(a===0)o+=`<path d="M${c-15} ${h+5}Q${c} ${h-15} ${c+15} ${h+5}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>`;else if(a<0)o+=`<g fill="none" stroke="${e}" stroke-width="4"><path d="M${c} ${h}m-12 0a12 12 0 1 0 12-12a8 8 0 1 0 6 14a4 4 0 1 0-6-4"/></g>`;else{let u=19*a,f="e"+ ++pv;o+=`<clipPath id="${f}"><path d="M${c-15} ${h+1}Q${c-14} ${h-u} ${c+l*2} ${h-u}Q${c+15} ${h-u} ${c+15} ${h+1}Q${c+12} ${h+u*.95} ${c} ${h+u*.95}Q${c-12} ${h+u*.95} ${c-15} ${h+1}Z"/></clipPath><g clip-path="url(#${f})"><rect x="${c-18}" y="${h-26}" width="36" height="52" fill="#fff"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${i==="shock"?7.5:11.5}" ry="${i==="shock"?10:16.5}" fill="${n}"/><path d="M${c-14} ${h+4}h28v16h-28z" fill="${t}" opacity=".75" clip-path="url(#${f})"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${r?2.6:i==="shock"?3:5}" ry="${i==="shock"?4:r?12:8.5}" fill="${e}"/><rect x="${c-18}" y="${h-26}" width="36" height="${26-u+7}" fill="${e}" opacity=".28"/><circle cx="${c-5}" cy="${h-6}" r="4.6" fill="#fff"/><circle cx="${c+5}" cy="${h+8}" r="2.4" fill="#fff"/>${s?`<ellipse cx="${c}" cy="${h}" rx="16" ry="18" fill="${s}" opacity=".35"/>`:""}</g><path d="M${c-l*-17} ${h-u*.35}Q${c+l*9} ${h-u*1.2} ${c} ${h-u-1}Q${c-l*12} ${h-u} ${c-l*15.5} ${h-1}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${c+l*15} ${h-u*.4}l${l*7} -5" stroke="${e}" stroke-width="3.6" stroke-linecap="round"/><path d="M${c-6} ${h+u*.95+1}h12" stroke="${e}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`}}return o},Bh=(n,t,e=4.6)=>{let i={calm:[0,0],focus:[6,-2],happy:[-3,-4],shock:[-6,-7],angry:[10,-3],sad:[-8,2],smug:[4,-5],broken:[-9,0],power:[9,-3]}[t]||[0,0],s="";for(let r of[-1,1]){let a=100+r*27,o=85+i[1],l=t==="smug"&&r>0?-6:0;s+=`<path d="M${a-r*13} ${o+i[0]+l}Q${a} ${o-4+l} ${a+r*16} ${o-i[0]*.5+l}" fill="none" stroke="${n}" stroke-width="${e}" stroke-linecap="round"/>`}return s},Hh=(n,t,e)=>({calm:`<path d="M91 145Q100 151 109 145" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,focus:`<path d="M92 147L108 146" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,happy:`<path d="M84 140Q100 146 116 140Q113 163 100 163Q87 163 84 140Z" fill="#b8324b" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M91 157Q100 151 109 157Q105 163 100 163Q95 163 91 157Z" fill="#ff8d98"/>${e?'<path d="M89 142l4 8 4-7z" fill="#fff"/>':""}`,shock:`<ellipse cx="100" cy="150" rx="8" ry="11" fill="#8f2440" stroke="${n}" stroke-width="3"/>`,angry:`<path d="M86 142Q100 138 114 142L112 153Q100 149 88 153Z" fill="#fff" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M87 147.500Q100 143.500 113 147.500M95 141v10M105 141v10" stroke="${n}" stroke-width="1.600" fill="none"/>`,sad:`<path d="M90 151Q95 144 100 148Q105 152 110 146" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,smug:`<path d="M88 144Q102 153 115 140" fill="none" stroke="${n}" stroke-width="3.200" stroke-linecap="round"/>${e?'<path d="M107 146l3 7 4-9z" fill="#fff" stroke="'+n+'" stroke-width="1"/>':""}`,broken:`<path d="M84 150Q88 143 92 150T100 150T108 150T116 149" fill="none" stroke="${n}" stroke-width="3" stroke-linecap="round"/>`,power:`<path d="M83 139Q100 145 117 138Q114 160 101 160Q87 160 83 139Z" fill="#8f1f45" stroke="${n}" stroke-width="3" stroke-linejoin="round"/><path d="M88 142l4 7 4-6zM106 143l4 6 3-7z" fill="#fff"/>`})[t]||"",Zd="M57 88Q55 128 72 149Q88 168 100 172Q112 168 128 149Q145 128 143 88Q140 52 100 50Q60 52 57 88Z",Gh=n=>n==="angry"?'<g transform="translate(146 62)" stroke="#e5263f" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M-9-3Q-2-2-3-10M3-10Q2-2 9-3M9 4Q2 3 3 11M-3 11Q-2 3-9 4"/></g>':n==="sad"||n==="broken"||n==="shock"?`<path d="M149 72Q159 88 149 93Q139 88 149 72Z" fill="#8fdcff" stroke="#fff" stroke-width="2"/>${n!=="shock"?'<g stroke="#4a3f7a" stroke-width="3" opacity=".45"><path d="M72 58v20M82 55v24M118 55v24M128 58v20"/></g>':""}`:n==="happy"?'<g fill="#ffe14f" stroke="#fff" stroke-width="1.500"><path d="M160 58l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>':"";function gv(n,t){let e="#33203a",i=t.hair,s=t.hair2,r=t.fem?`<path d="M52 70Q20 60 18 108Q14 150 40 188Q30 140 50 118Z" fill="${s}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 76Q30 74 29 112Q28 140 38 160" stroke="${i}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M46 60Q40 120 60 158L140 158Q160 120 154 60Z" fill="${s}" stroke="${e}" stroke-width="3.500"/>`:`<path d="M50 120L30 116L44 96L24 78L46 72L34 44L62 48L66 22L90 38L108 14L120 38L146 24L144 50L170 48L156 72L176 84L156 98L168 120L148 120Z" fill="${s}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/>`,a=t.fem?`<path d="M56 104Q50 64 74 52L66 84Q84 74 90 54Q92 74 84 90Q108 78 112 54Q118 72 114 88Q130 78 130 58Q150 70 145 106Q158 84 150 58Q138 30 100 30Q62 30 50 58Q43 84 56 104Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q48 128 54 152Q62 140 63 118Z M144 100Q153 128 147 152Q139 140 138 118Z" fill="${i}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q80 40 100 40" stroke="#fff" stroke-width="5" opacity=".55" fill="none" stroke-linecap="round"/>`:`<path d="M54 108L50 70L62 50L72 92L84 56L92 98L102 56L116 92L122 54L136 88L140 56L150 74L146 108Q164 84 154 56Q138 30 100 30Q62 30 46 56Q38 84 54 108Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M62 48Q80 38 104 39" stroke="#8fa5ff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,o=`<path d="M45 62Q48 40 100 38Q152 40 155 62Q100 48 45 62Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 66Q100 34 160 66Q146 74 100 62Q54 74 40 66Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="100" cy="50" r="6" fill="${t.trim}" stroke="${e}" stroke-width="2"/>`;return`<path d="M24 214Q30 178 78 172L100 188L122 172Q170 178 176 214Z" fill="${t.top}" stroke="${e}" stroke-width="3.500"/><path d="M86 158h28v18q-14 14-28 0z" fill="${t.skin}" stroke="${e}" stroke-width="3"/><path d="M87 164q13 12 26 0v6q-13 10-26 0z" fill="#e9a994" opacity=".7"/><path d="M76 172L100 196L124 172L134 178L104 212H96L66 178Z" fill="${t.trim}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>`.replace(/^/,r)+`<path d="${Zd}" fill="${t.skin}" stroke="${e}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="#e9a994" opacity=".45"/>${n==="shock"||n==="broken"?'<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>':""}<g fill="#ff8a93" opacity="${n==="happy"||n==="angry"?.6:.32}"><ellipse cx="67" cy="136" rx="9" ry="5"/><ellipse cx="133" cy="136" rx="9" ry="5"/></g><path d="M100 127l-3 7h4" fill="none" stroke="#c97f70" stroke-width="2.400" stroke-linecap="round"/>${zh(t.eye,t.eye2,e,n)}${Hh(e,n)}${a}${o}${Bh(s,n)}${Gh(n)}`}var xv="M57 88Q55 128 65 151Q82 171 100 174Q118 171 135 151Q145 128 143 88Q140 52 100 50Q60 52 57 88Z";function vv(n,t){let e="#33203a",i=`stroke="${e}" stroke-width="3.500" stroke-linejoin="round"`;return`<path d="M52 66L22 74L8 92L26 92L18 112L40 100L56 82Z" fill="${t.cap}" ${i}/><path d="M50 106L46 86L34 68L49 62L38 36L61 43L62 14L84 29L99 5L113 26L136 9L137 35L161 28L152 55L167 65L154 86L150 106Z" fill="${t.hair2}" ${i}/>
    <path d="M4 214Q10 174 74 166L100 188L126 166Q190 174 196 214Z" fill="${t.top}" ${i}/><path d="M4 214Q10 174 74 166L80 172Q54 184 50 214Z M196 214Q190 174 126 166L120 172Q146 184 150 214Z" fill="${t.yoke}" ${i}/>
    <path d="M78 154h44v22q-22 16-44 0z" fill="${t.skin}" stroke="${e}" stroke-width="3"/><path d="M79 163q21 15 42 0v7q-21 13-42 0z" fill="${t.sh}" opacity=".75"/><path d="M70 168L100 198L130 168L140 176L106 214H94L60 176Z" fill="${t.trim}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
    <g fill="${t.skin}" stroke="${e}" stroke-width="3"><ellipse cx="55" cy="115" rx="9" ry="13"/><ellipse cx="145" cy="115" rx="9" ry="13"/></g>
    <path d="${xv}" fill="${t.skin}" stroke="${e}" stroke-width="3.500"/><path d="M59 90Q100 68 141 90L142 72Q100 48 58 72Z" fill="${t.sh}" opacity=".5"/>${n==="shock"||n==="broken"?'<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>':""}
    <g fill="#ff6f6a" opacity="${n==="happy"||n==="angry"?.55:.28}"><ellipse cx="67" cy="137" rx="9" ry="5"/><ellipse cx="133" cy="137" rx="9" ry="5"/></g><path d="M100 126l-4 9h6" fill="none" stroke="#a85f4a" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 78L52 116L60 108L64 80Z M148 78L148 116L140 108L136 80Z" fill="${t.hair2}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>${zh(t.eye,t.eye2,e,n)}${Hh(e,n)}
    <g transform="translate(131 139) rotate(-20)"><rect x="-13" y="-5" width="26" height="10" rx="4" fill="#fff3d0" stroke="${e}" stroke-width="2.200"/><path d="M-4-4v8M4-4v8" stroke="${e}" stroke-width="1.300" opacity=".6"/></g>
    <path d="M49 72L45 46L63 51L66 23L86 38L103 12L113 35L135 20L134 43L156 42L151 72Q100 50 49 72Z" fill="${t.hair}" ${i}/><path d="M72 48L74 36M96 40L102 26M120 44L128 32" stroke="#fff" stroke-width="4.500" opacity=".4" fill="none" stroke-linecap="round"/>
    <path d="M48 61Q100 41 152 61L153 78Q100 57 47 78Z" fill="${t.cap}" ${i}/><circle cx="100" cy="59" r="6.500" fill="${t.top}"/><path d="M116 44Q110 66 122 82Q124 66 134 54Z" fill="${t.hair}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>${Bh(t.hair2,n,7.5)}${Gh(n)}`}var yv={sakura:{ink:"#3a1f3f",hair:"#7be08a",hair2:"#3aa86a",skin:"#fff0ea",e:"#ff4f93",e2:"#ffb0d0",a:"#ff8fbf",a2:"#ffd3e4",robe:"#ffffff",orn:"petal"},storm:{ink:"#1b2140",hair:"#8fd3ff",hair2:"#3f78c9",skin:"#eef3ff",e:"#f3b52a",e2:"#ffe99a",a:"#ffd34d",a2:"#fff3b8",robe:"#2f4c86",orn:"bolt"},neon:{ink:"#14083a",hair:"#c06bff",hair2:"#5a2ad0",skin:"#f3e4ff",e:"#22e6f0",e2:"#c4ffff",a:"#ff4fd8",a2:"#5ff4ff",robe:"#1d1160",orn:"neon"},maple:{ink:"#3a1c22",hair:"#ff9a4c",hair2:"#cf4632",skin:"#fff0e2",e:"#d9582a",e2:"#ffd79a",a:"#ff5a3c",a2:"#ffd04a",robe:"#6b2f45",orn:"petal"},marsh:{ink:"#14263a",hair:"#6fd0b8",hair2:"#2f7a86",skin:"#f2fff2",e:"#e8a92a",e2:"#fff0a0",a:"#ff9fcf",a2:"#ffe0f0",robe:"#1f4a5e",orn:"petal"},frost:{ink:"#22305a",hair:"#e9f4ff",hair2:"#8fb4e8",skin:"#f7faff",e:"#3f8fe6",e2:"#d6f0ff",a:"#7fd0ff",a2:"#ffffff",robe:"#ffffff",orn:"bolt"},dune:{ink:"#43202c",hair:"#ffd98a",hair2:"#d9914a",skin:"#ffe2bd",e:"#1fa7a8",e2:"#b8fff2",a:"#27b7b4",a2:"#ffe08a",robe:"#c8504a",orn:"neon"},ember:{ink:"#1c0a18",hair:"#ff6a32",hair2:"#8f1f2e",skin:"#ffe0cf",e:"#ffb01f",e2:"#fff2a0",a:"#ffc23d",a2:"#ff7a2a",robe:"#2c1626",orn:"bolt"},crown:{ink:"#2a1d55",hair:"#fff3cf",hair2:"#c3a4f2",skin:"#fff6ee",e:"#8a5cf0",e2:"#ffd6f6",a:"#ffc83d",a2:"#fff0a8",robe:"#5a44c8",orn:"petal"}};function _v(n,t){let e=yv[t],i=e.ink,s=n==="power",r=(f,d,p,x,m)=>{let g="";for(let y=0;y<5;y++)g+=`<g transform="translate(${f} ${d}) rotate(${y*72}) scale(${p})"><path d="M0 0Q-9-8-5-17L0-13L5-17Q9-8 0 0Z" fill="${x}" stroke="${i}" stroke-width="${2/p}"/></g>`;return g+`<circle cx="${f}" cy="${d}" r="${3.4*p}" fill="${m}"/>`},a=e.orn==="bolt"?`<path d="M62 46L44 6L58 20L62 2L78 40Z M138 46L156 6L142 20L138 2L122 40Z" fill="${e.a}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/>`:e.orn==="neon"?`<path d="M56 58L36 8L84 38Z M144 58L164 8L116 38Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 46L47 22L72 38Z M143 46L153 22L128 38Z" fill="${e.a}"/>`:`<path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="${i}" stroke-width="10" stroke-linecap="round"/><path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="#b98252" stroke-width="5" stroke-linecap="round"/>`,o=`<path d="M54 56Q14 74 20 134Q4 168 24 204L62 196Q50 150 62 120Z M146 56Q186 74 180 134Q196 168 176 204L138 196Q150 150 138 120Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 84Q26 124 34 160M160 84Q174 124 166 160" stroke="${e.hair}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M48 60Q44 130 62 164L138 164Q156 130 152 60Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500"/>`,l=`<path d="M56 112Q42 76 60 50Q76 28 100 28Q124 28 140 50Q158 76 144 112Q142 84 128 66Q124 92 108 100Q114 80 110 62Q100 92 74 100Q84 82 80 64Q60 82 56 112Z" fill="${e.hair}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q44 140 56 176Q66 150 63 116Z M143 100Q156 140 144 176Q134 150 137 116Z" fill="${e.hair}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q82 36 104 37" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,c=e.orn==="petal"?r(56,56,1,e.a,"#ffe14f")+r(74,40,.6,e.a2,"#ffe14f"):e.orn==="bolt"?`<path d="M100 26l-9 15h8l-5 14 16-19h-9l6-10z" fill="${e.a}" stroke="${i}" stroke-width="2.500" stroke-linejoin="round"/>`:`<path d="M44 78h112l-6 12h-100z" fill="${e.a2}" opacity=".28"/><circle cx="50" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/><circle cx="150" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/>`,h=`<g fill="${e.a}"><path d="M100 72l4 7-4 7-4-7z"/><path d="M66 128l10 4-10 3zM134 128l-10 4 10 3z" opacity=".8"/></g>`;return`${s?`<g fill="${e.a}" opacity=".55"><path d="M100-6L118 40L150 4L146 50L196 34L168 72L208 100L168 112L190 160L150 140H50L10 160L32 112L-8 100L32 72L4 34L54 50L50 4L82 40Z"/></g>`:""}${o}${a}<path d="M18 214Q30 180 76 170L100 186L124 170Q170 180 182 214Z" fill="${e.robe}" stroke="${i}" stroke-width="3.500"/><path d="M86 156h28v18q-14 14-28 0z" fill="${e.skin}" stroke="${i}" stroke-width="3"/><path d="M74 170L100 206L126 170L136 176L106 214H94L64 176Z" fill="${e.a}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="${Zd}" fill="${e.skin}" stroke="${i}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="${e.hair2}" opacity=".22"/>${h}<path d="M100 127l-3 7h4" fill="none" stroke="${i}" opacity=".5" stroke-width="2.200" stroke-linecap="round"/>${zh(e.e,e.e2,i,n,s?e.a2:"",!0)}${Hh(i,n,!0)}${l}${c}${Bh(e.hair2,n)}${Gh(n)}`}var Yd={hana:{skin:"#ffe3d2",hair:"#ff9455",hair2:"#d9532c",top:"#fff",trim:"#ff5f92",cap:"#ff5f92",eye:"#1fa878",eye2:"#a6f5c8",fem:1},ren:{skin:"#ffe0cb",hair:"#46589a",hair2:"#232c57",top:"#24c0c4",trim:"#fff",cap:"#fff",eye:"#d8862a",eye2:"#ffe08a",fem:0},daichi:{skin:"#f3bf98",sh:"#cf8464",hair:"#7a4a35",hair2:"#432630",top:"#e23b35",yoke:"#3b3257",trim:"#ffc83d",cap:"#fff",eye:"#2f7fe0",eye2:"#a8dcff",big:1}},Oh={};function Ln(n,t="calm",e="sakura"){let i=n+t+e;if(Oh[i])return Oh[i];let s=n==="spirit"?_v(t,e):(Yd[n].big?vv:gv)(t,Yd[n]);return Oh[i]=`<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`}var Qn=["hana","daichi"],ze={hana:{name:"Hana Kazemori",short:"Hana",tag:"Light feet, loud heart",drive:"SPIRIT DRIVE",col:"#ff4f8b",bio:"Hana Kazemori plays nine holes."},daichi:{name:"Daichi Homura",short:"Daichi",tag:"Big swing, good manners",drive:"QUAKE DRIVE",col:"#f0622a",talks:1,bio:"Daichi Homura plays nine holes. A groundskeeper's son, he greets the turf before he hits it."}},we={spirit:{greet:{sakura:["Welcome. Mind the grass. It minds you."],storm:["The sea is hungry today."],neon:["New shrine, same old grudge."],maple:["Every leaf here fell on purpose.","Mind the gap. It minds you back."],marsh:["Follow the lights. Some of them are honest.","The toad is watching. The toad is always watching."],frost:["Hush. You will wake the ice.","Cold hands? What a shame."],dune:["That fairway? Are you sure it is there?","I have more sand than you have patience."],ember:["Careful. I am in a mood.","Lost balls here do not come back. They melt."],crown:["No more masks, little golfer. Play ME.","You climbed all this way to fall."]},gale:["Lean on this!","The wind changed its mind.","Breathe in. My turn."],bunker:["Bloom, little desert!","Sand. You looked thirsty.","I grew you a gift."],warp:["Was it always that steep?","The green is a wave. Ride it.","Oops. I shrugged."],growth:["Trees grow fast when I am cross.","Too open. Let me decorate."],tempest:["Rain! Beautiful rain!","Drown your nerve!"],good:["Hmph. Lucky blade of grass.","You read me well.","Do not get comfortable."],bad:["I felt that. It was delicious.","The course remembers.","Down you go."],countered:["You pushed BACK?","Rude!"],lose:["Fine. Take your little flag."],win:["The turf always wins."]},ren:{think:["Let me read this one...","Wind, slope, nerve.","Quiet. I am listening to the grass."],driver:["Full send.","Down the middle."],iron:["Smooth and high.","Pin hunting."],wedge:["Soft hands.","Drop and stop."],putter:["Straight in the heart.","Just roll it."],replan:["Hm! Change of plan.","Saw that. New line.","Not falling for it."],gale:["The flag just flipped!","What is with this wind?!"],bunker:["That was NOT there before!","Did the ground just open?!"],warp:["Is the green... moving?!","Hey! HEY!"],growth:["Trees?! Since when?!","It is growing at me!"],tempest:["Now it rains. Of course.","My grip is slipping..."],good:["Clean!","That is the one.","Felt perfect."],bad:["No no no...","Ugh. Come on.","This place hates me."],low:["Breathe. Just breathe...","Is the course laughing?"],cup:["LET'S GO!","Read it ALL the way!"],par:["Par. I will take it."],over:["We never speak of this."],broke:["I... need to sit down."]},hana:{perfect:["Nailed it!"],good:["Yes! Go go go!"],bad:["Eek!","Sorry, ball!"],spirit:["With everything I have!"],counter:["Not today!"],cup:["In the hole!","Did you SEE that?!"],par:["Steady does it!","Par feels good!"],over:["Still counts!","Next one. Promise."],calls:{perfect:"PERFECT!",pure:"PURE!",good:"NICE SHOT!",roll:"GOOD ROLL"},hole:{under:n=>`"${n}" Shibahime is sulking.`,par:()=>"An honest fight with the ground.",over:n=>`Shibahime: "${n}"`},round:{under:"You played against the golf course, and the golf course blinked.",even:"The Course respects you. Slightly.",over:"The Course would love a rematch."}},daichi:{greet:{sakura:["Good morning, turf! Pardon my spikes."],storm:["Big wind! Good. I brought big shoulders."],neon:["Even the grass glows! Beautiful!"],maple:["Look at those maples! Who rakes all this?"],marsh:["Evening, toad! Lovely pond you keep!"],frost:["Brr! Grass under a blanket. Sleep well!"],dune:["That is the biggest bunker I ever saw!"],ember:["Hot ground! Warm feet, cool head!"],crown:["Dad, I am mowing the SKY! Well. Golfing it."]},perfect:["HA! Right in the bones!","Dad would frame that one.","Felt that in my boots!"],good:["Go on, big fella!","That will do nicely!","Fly, you little rock!"],bad:["Sorry, grass! My fault!","Oof. All elbow.","I will fix that divot!"],gale:["Whoa! Hold on to your hats!","That breeze has muscles!"],bunker:["Hey! I just raked there!","Who ordered a beach?!"],warp:["The floor is moving! Politely stop!","Greens should sit STILL!"],growth:["I am NOT mowing that!","That tree was not on the map!"],tempest:["Good for the roots. Bad for me!","Rain? I work in rain!"],spirit:["Stand back! Heavy lifting!","Shake the ground, not the hands!"],counter:["I do not budge!","Heels in. Not today!"],cup:["BOOM! STRAIGHT TO THE CUP!","FEEL THE EARTH ROAR!"],par:["Par! Solid as bedrock!","HA! Held my ground!"],over:["The hole moved. I saw it.","I will mow in apology."],land:["Lovely spot. Thank you, turf!","See? We can be friends!"],miss:["Fair play, Course. Fair play.","Okay. Deep breath. Bigger smile."],calls:{perfect:"ROCK SOLID!",pure:"TRUE ROLL!",good:"BIG HIT!",roll:"STEADY ROLL"},hole:{under:n=>`"${n}" Daichi bows to the green anyway.`,par:()=>"Daichi and the ground shake on it.",over:n=>`Shibahime: "${n}" Daichi laughs and fixes a divot.`},round:{under:"Daichi beat the golf course, then thanked every hole by name.",even:"The Course offers a nod. Daichi offers to mow.",over:"Daichi is already asking the Course for a rematch."}}},Ne=n=>n[Math.floor(Math.random()*n.length)];var Di=n=>{let t=document.createElement("template");return t.innerHTML=n.trim(),t.content.firstElementChild},Dn=(n,t="")=>`<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${t}>${n}</svg>`,fa={gale:Dn('<path d="M5 17h24a6 6 0 1 0-6-7M5 26h33a6.500 6.500 0 1 1-6 9M5 35h15a5 5 0 1 1-5 6"/>'),bunker:Dn('<path d="M4 34q7-15 20-15t20 15q-6 9-20 9T4 34z" fill="#fff3"/><path d="M24 14V3M13 16L8 7M35 16l5-9M15 32h.1M24 35h.1M32 31h.1"/>'),warp:Dn('<path d="M3 32Q13 14 24 27t21-7"/><path d="M3 41q10-16 21-5t21-6" opacity=".6"/><path d="M28 24V4l11 5-11 5" fill="#fff"/>'),growth:Dn('<path d="M24 45V25"/><path d="M24 26c-13 2-17-8-9-12C13 4 25 1 27 9c9-4 15 7 8 12-1 5-7 6-11 5z" fill="#fff4"/><path d="M24 36l9-6M24 40l-8-5"/>'),tempest:Dn('<path d="M12 25a8 8 0 1 1 3-15 11 11 0 0 1 21 3 7 7 0 0 1 0 12z" fill="#fff3"/><path d="M25 22l-6 10h9l-6 12M10 33l-3 7M38 33l-3 7"/>'),driver:Dn('<path d="M34 4L20 31" stroke="#1d1233"/><path d="M8 32q7-8 14-1l4 5q0 8-10 8T7 39z" fill="#ff4f6d" stroke="#1d1233"/>'),iron:Dn('<path d="M34 4L20 33" stroke="#1d1233"/><path d="M8 36l13-5 3 11-14 2z" fill="#c9d6ea" stroke="#1d1233"/>'),wedge:Dn('<path d="M34 4L21 31" stroke="#1d1233"/><path d="M8 31l14-2 1 14q-11 3-15-12z" fill="#ffd83d" stroke="#1d1233"/>'),putter:Dn('<path d="M30 4L25 36" stroke="#1d1233"/><path d="M8 35h20v8H8z" fill="#22b8ee" stroke="#1d1233"/>'),snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#ff4f8b"/><path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#cfc4dc"/><path d="M16 9l6 6M22 9l-6 6"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="#1d1233"><rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/></svg>'},Bl=class{constructor(t,e){this.root=t,this.on=e,this.saying={},this.hero=Qn[0],this.hud=Di(`<div id="hud" class="off">
      <div class="plate card"><div class="num bang"></div><div class="tx"><b></b><span></span></div></div><canvas id="mini" aria-label="Hole map"></canvas>
      <div class="foe card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="sys"><button data-a="mute" aria-label="Toggle sound"></button><button data-a="pause" aria-label="Pause">${fa.pause}</button></div>
      <div class="wind"><svg viewBox="-30 -30 60 60"><circle r="26" fill="#fff2" stroke="#fff6" stroke-width="2"/><g class="w"><path d="M0-22L11-2H4.500V19H-4.500V-2H-11Z" fill="#fff" stroke="#1d1233" stroke-width="2.500" stroke-linejoin="round"/></g></svg><b></b> <span>m/s</span></div><div class="lie"></div>
      <div class="me card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar en"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="gp"><div class="ret" aria-hidden="true"><b></b><small></small><i></i></div><div class="clubs">${Al.map(r=>`<button data-club="${r}">${fa[r]}<span>${Li[r].name}</span><small>${Li[r].carry?Ji(Li[r].carry)+"y":"green"}</small></button>`).join("")}</div>
        <div class="gauge"><div class="trk"><div class="fill"></div>${nr.map(r=>`<i class="tk" style="left:${vn(r)}%"></i>`).join("")}<i class="zone"></i><i class="zone p"></i>${nr.map(r=>`<span class="tl" style="left:${vn(r)}%"></span>`).join("")}</div><i class="mk"></i><i class="lk"></i><i class="cur"></i><div class="tg"><b></b><small></small></div></div>
        <button class="nud l" data-n="-1" aria-label="Aim left">\u25C0</button><button class="nud r" data-n="1" aria-label="Aim right">\u25B6</button><button class="view" data-a="view">Scout</button>
        <div class="spin" aria-label="Spin"><span>SPIN</span><i style="left:50%;top:50%"></i></div><button class="sup bang" data-a="spirit">SPIRIT DRIVE</button><button class="swing bang">SWING<small></small></button></div>
      <div class="cp"><div class="phase"><span></span><div class="tb"><i></i></div></div><div class="powers">${El.map(r=>`<button class="p-${r}" data-p="${r}" aria-label="${ni[r].name}"><i class="cdw"></i><span class="c"></span><span class="k">${ni[r].key}</span>${fa[r]}<span>${ni[r].name}</span></button>`).join("")}</div>
        <div class="dial"><span>FLOW</span><svg viewBox="-50 -50 100 100"><circle r="41" fill="#ffffff14" stroke="#fff5" stroke-width="2" stroke-dasharray="3 6"/><g class="d"><path d="M0-38L17-9H7V30H-7V-9H-17Z" fill="#ffd83d" stroke="#1d1233" stroke-width="3" stroke-linejoin="round"/></g></svg></div></div>
      <button class="counter bang hide">COUNTER!<i></i></button></div>`),this.fx=Di('<div id="fx"></div>'),t.append(this.hud,this.fx),this.q=r=>this.hud.querySelector(r),this.e={num:this.q(".num"),pname:this.q(".plate b"),psub:this.q(".plate span"),wind:this.q(".wind"),wArrow:this.q(".wind .w"),wNum:this.q(".wind b"),lie:this.q(".lie"),gp:this.q(".gp"),cp:this.q(".cp"),swing:this.q(".swing"),cur:this.q(".cur"),lk:this.q(".lk"),fill:this.q(".fill"),zone:this.q(".zone"),zoneP:this.q(".zone.p"),tg:this.q(".tg"),tgB:this.q(".tg b"),tgS:this.q(".tg small"),mk:this.q(".mk"),tl:[...this.hud.querySelectorAll(".tl")],ret:this.q(".ret"),retB:this.q(".ret b"),retS:this.q(".ret small"),counter:this.q(".counter"),sup:this.q(".sup"),view:this.q(".view"),spinDot:this.q(".spin i"),dial:this.q(".dial .d"),phase:this.q(".phase"),phaseT:this.q(".phase span"),phaseB:this.q(".phase .tb i"),mini:this.q("#mini")};let i=(r,a)=>r.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),a(o)});i(this.e.swing,()=>e.swing()),i(this.q(".gauge"),()=>e.swing()),i(this.e.counter,()=>e.counter());for(let r of this.hud.querySelectorAll("[data-club]"))i(r,()=>e.club(r.dataset.club));for(let r of this.hud.querySelectorAll("[data-p]"))i(r,()=>e.power(r.dataset.p));for(let r of this.hud.querySelectorAll("[data-n]")){i(r,()=>e.nudge(+r.dataset.n));for(let a of["pointerup","pointerleave","pointercancel"])r.addEventListener(a,()=>e.nudge(0))}for(let r of this.hud.querySelectorAll("[data-a]"))r.addEventListener("click",()=>e[r.dataset.a]());this.hud.addEventListener("click",r=>{if(r.detail!==0)return;let a=r.target.closest("button");a&&(a.dataset.club?e.club(a.dataset.club):a.dataset.p?e.power(a.dataset.p):a===this.e.swing?e.swing():a===this.e.counter&&e.counter())});let s=(r,a)=>{let o=!1;r.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),o=!0,r.setPointerCapture(l.pointerId),a(l,r.getBoundingClientRect())}),r.addEventListener("pointermove",l=>o&&a(l,r.getBoundingClientRect()));for(let l of["pointerup","pointercancel"])r.addEventListener(l,()=>o=!1)};s(this.q(".spin"),(r,a)=>{let o=(r.clientX-a.left)/a.width*2-1,l=(r.clientY-a.top)/a.height*2-1,c=Math.hypot(o,l);c>.75&&(o*=.75/c,l*=.75/c),c<.16&&(o=l=0),e.spin(o/.75,l/.75)}),s(this.q(".dial"),(r,a)=>e.dial(Math.atan2(r.clientX-a.left-a.width/2,-(r.clientY-a.top-a.height/2)))),s(this.e.mini,(r,a)=>e.mini((r.clientX-a.left)/a.width,(r.clientY-a.top)/a.height,r.type==="pointerdown")),this.sound(!1)}sound(t){this.q("[data-a=mute]").innerHTML=t?fa.mute:fa.snd}mode(t){this.modeName=t,this.hud.classList.toggle("course",t==="course"),this.e.gp.classList.toggle("hide",t!=="golfer"),this.e.cp.classList.toggle("hide",t!=="course"),this.q(".foe .bar").classList.toggle("en",t==="golfer")}busy(t){t!==this._b&&(this._b=t,this.hud.classList.toggle("busy",t))}show(t){this.hud.classList.toggle("off",!t)}hole(t,e){this.e.num.textContent=t+1,this.e.pname.textContent=e.name}sub(t){t!==this._sub&&(this.e.psub.innerHTML=this._sub=t)}wind(t,e,i){this.e.wArrow.setAttribute("transform",`rotate(${(e*57.3).toFixed(1)}) scale(${(.72+Math.min(.4,t/28)).toFixed(2)})`);let s=t.toFixed(1);s!==this._w&&(this.e.wNum.textContent=this._w=s),this.e.wind.classList.toggle("hot",i)}lie(t){t!==this._l&&(this.e.lie.textContent=this._l=t)}who(t,e,i){let s=this.q(`.${t} .n`),r=this.q(`.${t} .x`);e!=null&&(s.textContent=e),i!=null&&r.textContent!==i&&(r.textContent=i)}face(t,e,i,s){let r=e+i+s;if(this._f||(this._f={}),this._f[t]===r)return;this._f[t]=r;let a=this.q(`.${t} .pt`);a.className=`pt ${e} ${e==="spirit"?s:""}`,a.innerHTML=Ln(e,i,s),a.offsetWidth,a.classList.add(i==="shock"||i==="angry"?"shk":"pop")}bar(t,e){let i=this.q(`.${t} .bar`);for(let s of i.children)s.style.transform=`scaleX(${nt(e)})`;i.classList.contains("en")||(i.classList.toggle("low",e<.3),i.classList.toggle("mid",e>=.3&&e<.6))}say(t,e,i=2.4){let s=this.q(`.${t} .say`);s.textContent=e,s.classList.add("on"),clearTimeout(this.saying[t]),this.saying[t]=setTimeout(()=>s.classList.remove("on"),i*1e3)}club(t,e){for(let i of this.hud.querySelectorAll("[data-club]"))i.classList.toggle("on",i.dataset.club===t)}gauge(t){let e=this.e,i=l=>(vn(l)*1).toFixed(2)+"%",s=vn(t.target),r=(l,c)=>{l._t!==c&&(l.textContent=l._t=c)};e.fill.style.transform=`scaleX(${1-vn(t.lock??(t.phase?t.p:t.target))/100})`,e.cur.style.left=i(t.p),e.cur.style.display=t.phase?"":"none",e.lk.style.display=t.lock!=null?"":"none",t.lock!=null&&(e.lk.style.left=i(t.lock)),e.zone.style.left=i(-t.zone),e.zone.style.width=vn(t.zone)-vn(-t.zone)+"%",e.zoneP.style.left=i(-t.zone*.36),e.zoneP.style.width=vn(t.zone*.36)-vn(-t.zone*.36)+"%",e.mk.style.left=i(t.target),e.tg.style.setProperty("--x",i(t.target)),r(e.tgB,`TARGET: ${t.dist}`),r(e.tgS,`/ ${t.max} max`),e.tl.forEach((l,c)=>{r(l,t.ticks[c]||""),l.classList.toggle("dim",Math.abs(vn(nr[c])-s)<5)});let a=["SWING","POWER","STRIKE"][t.phase],o=["tap to start","tap to lock","tap on pink"][t.phase];a!==this._sw&&(this._sw=a,e.swing.firstChild.textContent=a,e.swing.lastChild.textContent=o,e.swing.classList.toggle("go",t.phase>0))}reticle(t,e,i){let s=this.e.ret,r=!!t&&t.x>-20&&t.x<innerWidth+20&&t.y>0&&t.y<innerHeight;s.classList.toggle("hide",!r),r&&(s.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`,s._t!==e&&(this.e.retB.textContent=s._t=e),s._n!==i&&(this.e.retS.textContent=s._n=i))}scouting(t){t!==this._sc&&(this._sc=t,this.e.view.textContent=t?"Back":"Scout",this.e.view.classList.toggle("on",t),this.hud.classList.toggle("scouting",t))}spin(t,e){this.e.spinDot.style.left=50+t*34+"%",this.e.spinDot.style.top=50+e*34+"%"}spirit(t,e){this.e.sup.classList.toggle("hide",!t),this.e.sup.classList.toggle("on",e);let i=ze[this.hero].drive;this.e.sup.textContent=e?`${i.split(" ")[0]}: ON`:i}counter(t){this.e.counter.classList.toggle("hide",!t)}powers(t,e){for(let i of this.hud.querySelectorAll("[data-p]")){let s=i.dataset.p,r=t.cds[s]/ni[s].cd,a=e.ok(s);i.querySelector(".cdw").style.transform=`scaleY(${r.toFixed(3)})`;let o="\u25C6"+t.cost(s,e.rush),l=i.querySelector(".c");l.textContent!==o&&(l.textContent=o),i.classList.toggle("no",!a),i.classList.toggle("hot",a&&e.now)}}dial(t){this.e.dial.setAttribute("transform",`rotate(${(t*57.3).toFixed(1)})`)}phase(t,e,i){t!==this._ph&&(this.e.phaseT.textContent=this._ph=t),this.e.phaseB.style.transform=`scaleX(${nt(e)})`,this.e.phase.classList.toggle("now",!!i)}put(t,e){return this.fx.append(t),setTimeout(()=>t.remove(),e),t}call(t,e={}){for(let r of this.fx.querySelectorAll(".call"))r.remove();let i=e.d||1.3,s=Di(`<div class="call ${t.length>11?"l":""} ${e.low?"low":""}" style="--c:${e.c||"#fff"};--d:${i}s"></div>`);if(s.textContent=t,e.sub){let r=document.createElement("small");r.textContent=e.sub,s.append(r)}this.put(s,i*1e3)}kana(t,e,i,s="#fff"){let r=Di(`<div class="kana" style="left:${e}%;top:${i}%;--c:${s}"></div>`);r.textContent=t,this.put(r,1e3)}flash(t){let e=Di('<div class="flash"></div>');t&&(e.style.background=t),this.put(e,300)}cut(t){let e=t.d||1.35,i=Di(`<div class="cut ${t.right?"r":""} ${t.low?"low":""}" style="--bg:${t.bg};--d:${e}s"><div class="who">${Ln(t.who,t.mood||"power",t.form)}</div><div class="t"></div></div>`),s=i.querySelector(".t");if(s.textContent=t.text,t.sub){let r=document.createElement("small");r.textContent=t.sub,s.append(r)}this.put(i,e*1e3)}hype(t,e){for(let c of this.fx.querySelectorAll(".call,.kana,.toast,.hype,.cut,.pop-in"))c.remove();let i=t.hype,s=30,r=(c,h)=>Array.from({length:s*2},(u,f)=>{let d=f/(s*2)*6.2832,p=f%2?h:c*(.86+.14*Math.sin(f*7.3));return`${(100+Math.cos(d)*p*100).toFixed(1)},${(50+Math.sin(d)*p*50).toFixed(1)}`}).join(" "),a=Di(`<div class="hype h${i}" role="status" style="--c:${t.c};--d:${e}s;--n:${Math.max(6,t.text.length)}">${i?`<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2.5" cy="2.5" r="1.15" fill="#fff"/></pattern></defs><polygon points="${r(1,.76)}" fill="#1d1233"/><polygon points="${r(.93,.7)}" fill="var(--c)"/><polygon points="${r(.93,.7)}" fill="url(#ht)" opacity=".38"/></svg>`:""}<div class="tt bang"></div><small></small></div>`),o=a.querySelector(".tt");a.dataset.t=t.text,o.setAttribute("aria-label",t.text);let l=0;for(let c of t.text.split(" ")){let h=document.createElement("span");h.setAttribute("aria-hidden","true");for(let u of c){let f=document.createElement("i");f.textContent=u,f.style.setProperty("--i",l++),h.append(f)}o.append(h)}return a.querySelector("small").textContent=t.sub,this.put(a,e*1e3)}pop(t,e){let i=Di(`<div class="pop-in" style="--bg:${t.bg};--d:${e}s"><div class="who">${Ln(t.who,t.mood)}</div><p></p></div>`);return i.querySelector("p").textContent=t.text,this.put(i,e*1e3)}toast(t){for(let i of this.fx.querySelectorAll(".toast"))i.remove();let e=Di('<div class="toast"></div>');e.textContent=t,this.put(e,1500)}pts(t,e,i,s="#fff"){let r=Di(`<div class="pts" style="left:${e}px;top:${i}px;color:${s}"></div>`);r.textContent=t,this.put(r,1200)}crack(){let t="";for(let e=0;e<16;e++){let i=e/16*6.28+Math.random()*.3,s=50,r=50,a="M50 50";for(let o=1;o<6;o++)s=50+Math.cos(i+(Math.random()-.5)*.35)*o*14,r=50+Math.sin(i+(Math.random()-.5)*.35)*o*14,a+=`L${s} ${r}`;t+=`<path d="${a}"/>`}this.put(Di(`<svg class="crack" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width=".7">${t}</svg>`),1800)}holeIntro(t,e,i){let s=Di(`<div class="holein"><div class="j">${e.jp}</div><span class="par bang">HOLE ${t+1} OF ${i} \xB7 PAR ${e.par} \xB7 ${Ji(Math.hypot(...e.pin))}Y</span><div class="bang">${e.name}</div><p>${e.intro}</p></div>`);return this.put(s,3200)}screen(t,e=""){this.closeScreen(),this.scr=Di(`<div class="scr ${e}">${t}</div>`),this.root.append(this.scr);let i=this.scr.querySelector("[data-go]");return i&&i.focus({preventScroll:!0}),this.scr}closeScreen(){this.scr&&this.scr.remove(),this.scr=null}bind(t){for(let e of this.scr.querySelectorAll("[data-go]"))e.addEventListener("click",()=>t[e.dataset.go]&&t[e.dataset.go](e))}title(t){let e=t.best;this.screen(`<div class="logo">Fairway<span>Spirits</span><q>You're playing against the golf course, not the other player. So pick a side.</q></div><div><div class="pick" role="radiogroup" aria-label="Choose your golfer"><div class="ph bang">Choose your golfer</div>${Qn.map(s=>`<button class="hero" role="radio" data-go="hero" data-h="${s}"><span class="pt ${s}">${Ln(s,"happy")}</span><span class="tx"><b class="bang">${ze[s].short}</b><small>${ze[s].tag}</small></span><i class="ck" aria-hidden="true">\u2713</i></button>`).join("")}</div><div class="modes">
      <button class="mode g" data-go="golfer"><span class="ar"></span><h2>Play as<br>the Golfer</h2><p>Nine holes. One very alive course.${e.golfer!=null?` Best ${lr(e.golfer)}`:""}</p></button>
      <button class="mode c" data-go="course"><span class="ar">${Ln("spirit","smug","sakura")}</span><h2>Play as<br>the Course</h2><p>Bend wind, sand and green. Break the golfer.${e.course!=null?` Best ${e.course}/9 holes`:""}</p></button></div>
      <div class="tbar" style="margin-top:16px"><div class="seg" role="group" aria-label="Difficulty">${["Gentle","Rival","Kami"].map((s,r)=>`<button data-go="diff" data-d="${r}" class="${t.diff===r?"on":""}">${s}</button>`).join("")}</div><button class="btn" data-go="how">How to play</button><button class="btn" data-go="snd">${t.muted?"Sound: off":"Sound: on"}</button></div></div>`,"title");let i=[...this.scr.querySelectorAll(".hero")];this.scr.querySelector(".pick").addEventListener("keydown",s=>{let r={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key],a=i.indexOf(document.activeElement);if(!r||a<0)return;s.preventDefault();let o=i[(a+r+i.length)%i.length];o.focus(),o.click()}),this.pick(this.hero),this.scr.querySelector(".mode.g").focus({preventScroll:!0})}pick(t){if(this.hero=t,!(!this.scr||!this.scr.querySelector(".pick"))){for(let e of this.scr.querySelectorAll(".hero")){let i=e.dataset.h===t;e.classList.toggle("on",i),e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}this.scr.querySelector(".mode.g .ar").innerHTML=Ln(t,"happy")}}how(t,e,i){let s=`<p>${ze[this.hero].bio} The Course is awake, it has energy to spend, and it does not want you to score.</p><h3>Swing in three taps</h3><ul><li><b>SWING</b> starts the gauge. Tap again to lock <b>power</b>, then a third time as the marker falls back onto the <b>pink strip</b>. Early hooks left, late slices right.</li><li>The glowing yellow marker on the gauge is the power that reaches your <b>target</b>. Lock power right on it. It starts at your caddie's pick.</li><li>Chips and putts sweep slower, so take your time. The dotted arc ignores wind on Rival and Kami, so read the wind arrow.</li><li>Rough, sand and rain shrink the strike zone.</li></ul><h3>Pick your spot</h3><ul><li>Open <b>Scout</b>, then drag or tap the course to move your target: left, right, shorter or longer. It stays put when you go back to swing.</li><li>Without Scout, drag sideways (or \u25C0 \u25B6) to aim, and up or down to change the distance.</li></ul><h3>Shape it</h3><ul><li>Drag the red dot on the ball for spin: low bites, high runs, sides curve.</li><li>On the green, drifting streaks show which way it falls. Red streaks are steep.</li></ul><h3>Fight back</h3><ul><li>When the Course strikes mid-flight, hit <b>COUNTER!</b> in time to blunt it.</li><li>Good shots fill your Spirit bar. Full bar unlocks <b>${ze[this.hero].drive}</b>: more distance, wider strike zone, and the wind barely touches it.</li></ul><h3>Keys</h3><div class="keys"><kbd>Space</kbd><span>Swing / Counter</span><kbd>\u2190 \u2192</kbd><span>Aim (Shift for fine)</span><kbd>\u2191 \u2193</kbd><span>Target distance</span><kbd>1 - 4</kbd><span>Clubs</span><kbd>W A S D</kbd><span>Spin (Q resets)</span><kbd>E</kbd><span>${ze[this.hero].drive.toLowerCase().replace(/\b./g,a=>a.toUpperCase())}</span><kbd>V</kbd><span>Scout and move the target</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>`;this.screen(`<div class="sheet"><h2>How to play</h2><div class="seg"><button data-go="tg" class="${t==="golfer"?"on":""}">As the Golfer</button><button data-go="tc" class="${t==="course"?"on":""}">As the Course</button></div><div style="margin-top:14px">${t==="golfer"?s:'<p>You are Shibahime, the turf itself. Ren Aokaze is here to beat par. Take each hole by pushing Ren <b>over par</b> or emptying the <b>composure</b> bar. Par is a halve.</p><h3>Your powers cost Spirit</h3><ul><li><b>Gale Shift</b>: throw the wind along your Flow arrow.</li><li><b>Bunker Bloom</b>: raise sand at your reticle. Cast on the same bunker to expand it.</li><li><b>Green Warp</b>: tilt the green along your Flow arrow. Works when the ball is near or on the green.</li><li><b>Overgrowth</b>: sprout trees and deep rough at your reticle.</li><li><b>Tempest</b>: rain kills roll and drains composure.</li></ul><h3>Timing is everything</h3><ul><li>While Ren lines up you see the intended arc. Cast early and Ren may <b>re-plan</b>.</li><li>Cast during the backswing (<b>STRIKE NOW!</b>) for a shakier swing and extra composure damage.</li><li>You can still cast while the ball flies, but sand and trees cost 40% more.</li></ul><h3>Controls</h3><p>Tap the course or the map to move your reticle. Turn the Flow dial to choose direction. Leave both alone and they pick a nasty spot for you.</p><div class="keys" style="margin-top:8px"><kbd>1 - 5</kbd><span>Powers</span><kbd>A D</kbd><span>Turn Flow</span><kbd>Click</kbd><span>Move reticle</span><kbd>V</kbd><span>Switch camera</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>'}</div><div class="row"><button class="btn pri" data-go="ok">${i||"Got it"}</button></div></div>`,"modal"),this.bind({tg:()=>this.how("golfer",e,i),tc:()=>this.how("course",e,i),ok:e})}card(t,e,i,s){let r=i==="golfer",a=(x,m)=>`<div class="r ${x}" role="row">${m.map(([g,y,b="cell"])=>`<div class="${g}" role="${b}">${y}</div>`).join("")}</div>`,o="",l=0,c=0,h=0;t.forEach((x,m)=>{let g=e[m],y=g?g.strokes-x.par:0,b='<span class="no">\xB7</span>';if(g&&(l+=x.par,c+=g.strokes,h++),g){let[_,T,M]=r?[y<0?"w":y>0?"l":"h",Vh(g.strokes,x.par),lr(y)]:g.win>0?["w",...g.broke?["BROKEN","BROKE"]:["COURSE","WIN"]]:g.win<0?["l","REN","REN"]:["h","HALVED","HALF"];b=`<span class="tag ${_}"><span class="lg">${T}</span><span class="sm" aria-hidden="true">${M}</span></span>`}o+=a(`hole ${m===s?"cur":""}`,[["n",m+1,"rowheader"],["nm",`<b>${x.name}</b><i aria-hidden="true">${x.jp}</i>`],["p",x.par],["s",g?g.strokes+(g.over?"+":""):"\xB7"],["t",b]])});let u=e.filter(x=>x&&x.win>0).length,f=e.filter(x=>x&&x.win<0).length,d="columnheader",p=r?h?lr(c-l):"\xB7":`<span class="lg">You ${u} : ${f} Ren</span><span class="sm" aria-hidden="true">${u} : ${f}</span>`;return`<div class="sc" role="table" aria-label="Scorecard" style="--h:${t.length}">${a("hd",[["n","Hole",d],["nm","",d],["p","Par",d],["s",r?ze[this.hero].short:"Ren",d],["t","Result",d]])}${o}${a("tot",[["n","Total","rowheader"],["nm",""],["p",t.reduce((x,m)=>x+m.par,0)],["s",h?c:"\xB7"],["t",p]])}</div>`}result(t){this.screen(`<div class="sheet wide"><div class="res"><div class="pt ${t.who} ${t.who==="spirit"?t.form:""}">${Ln(t.who,t.mood,t.form)}</div><div><div class="big">${t.head}</div><p>${t.quote}</p></div></div>${t.card}<div class="stats">${(t.stats||[]).map(e=>`<span>${e}</span>`).join("")}</div><div class="row">${t.btns.map(([e,i,s])=>`<button class="btn ${s?"pri":""}" data-go="${e}">${i}</button>`).join("")}</div></div>`,"modal")}pause(t){this.screen(`<div class="sheet wide">${t.hero?`<div class="pz"><div class="pt ${t.hero}">${Ln(t.hero,"calm")}</div><h2>Paused</h2><p>Playing as <b>${ze[t.hero].name}</b></p></div>`:"<h2>Paused</h2>"}${t.card}<div class="row" style="justify-content:flex-start"><button class="btn pri" data-go="resume">Resume</button><button class="btn" data-go="how">How to play</button><button class="btn" data-go="music">Music: ${t.music?"on":"off"}</button><button class="btn" data-go="hole">Restart hole</button><button class="btn" data-go="restart">Restart round</button><button class="btn" data-go="title">Quit to title</button></div></div>`,"modal")}mapBase(t){let e=t.T,i=rr[t.hole.id],s=this.e.mini,r=1;s.width=e.nx*r,s.height=e.nz*r;let a=s.getContext("2d"),o=a.createImageData(e.nx,e.nz),l=p=>[1,3,5].map(x=>parseInt(p.slice(x,x+2),16)),c=l(i.rough[0]),h=l(i.fair[0]),u=l(i.green[0]),f=l(i.sand[0]),d=l(i.water[1]);for(let p=0;p<e.nx*e.nz;p++){let x=c,m=1,g=Math.min(e.fair[p],e.green[p])>t.hole.ob;e.h[p]<e.level?x=d:e.sand[p]<0?x=f:e.green[p]<0?x=u:e.fair[p]<0?x=h:m=.9+he(0,1,(e.h[p]-e.h[Math.max(0,p-1)])*1.5+.5)*.2,g&&(m*=.62),o.data.set([x[0]*m,x[1]*m,x[2]*m,255],p*4)}a.putImageData(o,0,0),a.fillStyle=i.map;for(let p of t.trees)a.beginPath(),a.arc((p.x-e.x0)/Ht,(p.z-e.z0)/Ht,1.5,0,7),a.fill();this.base=document.createElement("canvas"),this.base.width=s.width,this.base.height=s.height,this.base.getContext("2d").drawImage(s,0,0)}map(t,e){let i=t.T,s=this.e.mini,r=s.getContext("2d"),a=f=>(f-i.x0)/Ht,o=f=>(f-i.z0)/Ht;if(!this.base)return;r.drawImage(this.base,0,0);for(let f of t.bunkers)r.fillStyle="#ffd978",r.strokeStyle="#1d1233",r.lineWidth=1,r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Ht),0,7),r.fill(),r.stroke();for(let f of t.patches)r.fillStyle="#ff6fb0",r.strokeStyle="#1d1233",r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Ht),0,7),r.fill(),r.stroke();((f,d,p,x)=>{if(!(!f||f.length<6)){r.strokeStyle=d,r.lineWidth=p,r.setLineDash(x||[]),r.beginPath();for(let m=0;m<f.length;m+=9)r.lineTo(a(f[m]),o(f[m+2]));r.stroke(),r.setLineDash([])}})(e.path,"#fff",2.4,[5,4]);let c=(f,d,p)=>{r.fillStyle=p,r.strokeStyle="#1d1233",r.lineWidth=2,r.beginPath(),r.arc(a(f.x),o(f.z),d,0,7),r.fill(),r.stroke()};r.strokeStyle="#1d1233",r.lineWidth=2,r.fillStyle="#ff3d64";let h=a(i.pin.x),u=o(i.pin.z);r.beginPath(),r.moveTo(h,u),r.lineTo(h,u-15),r.lineTo(h+11,u-10.5),r.lineTo(h,u-6),r.fill(),r.stroke(),e.land&&c(e.land,3.6,"#ffd83d"),e.ret&&(r.strokeStyle="#fff",r.lineWidth=2.6,r.beginPath(),r.arc(a(e.ret.x),o(e.ret.z),7,0,7),r.moveTo(a(e.ret.x)-11,o(e.ret.z)),r.lineTo(a(e.ret.x)+11,o(e.ret.z)),r.moveTo(a(e.ret.x),o(e.ret.z)-11),r.lineTo(a(e.ret.x),o(e.ret.z)+11),r.stroke()),c(e.ball,4,"#fff")}},vn=n=>nt((n+.14)/1.28)*100,lr=n=>n===0?"E":n>0?"+"+n:""+n,Vh=(n,t)=>n===1?"HOLE IN ONE":{"-3":"ALBATROSS","-2":"EAGLE","-1":"BIRDIE",0:"PAR",1:"BOGEY",2:"DOUBLE"}[n-t]||(n<t?"CONDOR":"+"+(n-t));var bi=n=>440*Math.pow(2,(n-69)/12),bv={title:[92,[57,60,62,64,67,69,72,74,76],[45,41,48,43],"triangle"],sakura:[100,[62,64,67,69,71,74,76,79,81],[50,47,43,45],"triangle"],cliff:[112,[57,58,62,64,65,69,70,74,76],[45,46,41,38],"triangle"],neon:[122,[57,60,62,63,67,69,72,75,79],[45,45,41,43],"square"],maple:[88,[57,60,62,64,67,69,72,74,79],[45,43,41,40],"triangle"],marsh:[80,[60,62,65,67,70,72,74,77,79],[48,46,41,43],"triangle"],frost:[96,[64,66,69,71,73,76,78,81,83],[45,40,42,38],"triangle"],dune:[108,[57,58,61,62,64,69,70,73,76],[45,46,45,43],"triangle"],ember:[128,[52,55,57,58,60,64,67,69,70],[40,40,43,41],"square"],crown:[132,[60,62,64,67,69,72,74,76,79,84],[48,43,45,41],"triangle"]},Hl={neon:1,ember:1},Wh=class{constructor(){this.muted=!1,this.music=!0;try{this.muted=localStorage.getItem("fs-mute")==="1",this.music=localStorage.getItem("fs-music")!=="0"}catch{}this.theme="title",this.step=0}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.music?.32:0,this.mus.connect(this.master);let s=e.sampleRate*2,r=this.nb=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let h=0;h<s;h++)a[h]=Math.random()*2-1;let o=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let h=0;h<2;h++){let u=o.getChannelData(h);for(let f=0;f<u.length;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/u.length,3)}this.rev=e.createConvolver(),this.rev.buffer=o;let l=e.createGain();l.gain.value=.35,this.rev.connect(l),l.connect(this.master);let c=(h,u,f)=>{let d=e.createBufferSource();d.buffer=r,d.loop=!0;let p=e.createBiquadFilter();p.type=f,p.frequency.value=h,p.Q.value=u;let x=e.createGain();return x.gain.value=0,d.connect(p),p.connect(x),x.connect(this.sfx),d.start(),{g:x,fl:p}};this.windBed=c(420,1.6,"bandpass"),this.rainBed=c(2600,.4,"highpass"),this.next=e.currentTime+.1,e.state!=="running"&&e.resume().catch(()=>{})}setMute(t){this.muted=t;try{localStorage.setItem("fs-mute",t?"1":"0")}catch{}this.ctx&&this.master.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.03)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.cancelScheduledValues(this.ctx.currentTime);try{localStorage.setItem("fs-music",t?"1":"0")}catch{}this.ctx&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.1)}weather(t,e){if(!this.ctx)return;let i=this.ctx.currentTime;this.windBed.g.gain.setTargetAtTime(nt((t-2)/14,0,.5)*.35,i,.3),this.windBed.fl.frequency.setTargetAtTime(300+t*45,i,.4),this.rainBed.g.gain.setTargetAtTime(e*.07,i,.4)}tone(t,e,i={}){let s=this.ctx;if(!s)return;let r=s.currentTime+(i.at||0),a=s.createOscillator(),o=s.createGain();a.type=i.type||"sine",a.frequency.setValueAtTime(t,r),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,r+e),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(i.v??.3,r+(i.a??.004)),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(i.bus||this.sfx),i.rev&&o.connect(this.rev),a.start(r),a.stop(r+e+.02)}noise(t,e={}){let i=this.ctx;if(!i)return;let s=i.currentTime+(e.at||0),r=i.createBufferSource();r.buffer=this.nb,r.loop=!0;let a=i.createBiquadFilter();a.type=e.type||"bandpass",a.Q.value=e.q??1,a.frequency.setValueAtTime(e.f||1e3,s),e.to&&a.frequency.exponentialRampToValueAtTime(e.to,s+t);let o=i.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(e.v??.3,s+(e.a??.003)),o.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(a),a.connect(o),o.connect(e.bus||this.sfx),e.rev&&o.connect(this.rev),r.start(s,Math.random()),r.stop(s+t+.02)}brass(t,e,i={}){let s=this.ctx;if(!s)return;let r=s.currentTime+(i.at||0),a=s.createGain(),o=s.createBiquadFilter(),l=i.v??.12,c=i.cut??2600;o.type="lowpass",o.Q.value=1.2,o.frequency.setValueAtTime(c*.25,r),o.frequency.linearRampToValueAtTime(c,r+.05),o.frequency.exponentialRampToValueAtTime(c*.4,r+e),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(l,r+.02),a.gain.setValueAtTime(l*.85,r+e*.55),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.sfx),i.rev&&a.connect(this.rev);for(let h of[-7,7]){let u=s.createOscillator();u.type="sawtooth",u.detune.value=h,u.frequency.setValueAtTime(bi(t),r),i.bend&&u.frequency.linearRampToValueAtTime(bi(t+i.bend),r+e),u.connect(o),u.start(r),u.stop(r+e+.02)}}duck(t){if(!this.ctx||!this.music)return;let e=this.ctx.currentTime,i=this.mus.gain;i.cancelScheduledValues(e),i.setTargetAtTime(.07,e,.05),i.setTargetAtTime(.32,e+t,.35)}fanfare(t){if(!this.ctx)return;let e=(...c)=>this.brass(...c),i=(...c)=>this.tone(...c),s=(...c)=>this.noise(...c),r=(c,h,u,f)=>c.forEach((d,p)=>{i(bi(d),.5,{type:"triangle",v:f,at:h+p*u,rev:1}),i(bi(d+12),.22,{v:f*.4,at:h+p*u,rev:1})}),a=(c,h,u,f)=>c.forEach(d=>e(d,u,{at:h,v:f,rev:1})),o=(c,h)=>{i(130,.32,{to:48,v:h,at:c}),s(.05,{f:1800,v:h*.4,at:c})},l=(c,h)=>s(1.1,{f:6200,to:3800,q:.4,v:h,at:c,type:"highpass"});if(this.duck([.9,1,1.7,2.1,3][t]),t===0){e(62,.17,{v:.09,cut:1300}),e(61,.17,{v:.09,cut:1200,at:.2}),e(60,.5,{v:.1,cut:1100,at:.4,bend:-1.6}),i(320,.16,{type:"triangle",to:640,v:.12,at:.98});return}if(t===1){a([67,71],0,.14,.06),a([67,72,76],.16,.6,.06),r([84,88,91],.18,.07,.12);return}o(0,.4),[67,67,67].forEach((c,h)=>a([c,c+5],h*.1,.1,.07)),a([72,76,79],.32,t>2?.42:.85,.075),o(.32,.5),l(.32,.05+t*.02),r([84,88,91,96],.36,.06,.12),t>2&&(a([74,77,81],.74,.2,.075),a([76,79,84],.96,t>3?.5:1,.085),o(.96,.5),r([88,91,96,100,103],1,.055,.12)),t>3&&(a([77,81,84],1.46,.22,.08),a([79,83,86],1.7,.22,.08),a([72,79,84,88],1.94,1.3,.085),e(48,1.3,{at:1.94,v:.12}),o(1.94,.6),o(2.12,.35),l(1.94,.14),r([84,88,91,96,100,103,108],1.98,.06,.12))}play(t,e=1){if(!this.ctx)return;let i=(...a)=>this.tone(...a),s=(...a)=>this.noise(...a),r=.95+Math.random()*.1;switch(t){case"hit":s(.05,{f:3800*r,q:.8,v:.8*e}),i(1650*r,.09,{type:"triangle",to:700,v:.5*e}),i(210,.14,{to:70,v:.6*e}),s(.35,{f:2400,to:500,v:.12*e,at:.03,rev:1});break;case"spirit":i(120,.7,{type:"sawtooth",to:40,v:.4}),s(.9,{f:600,to:5200,v:.35,rev:1});for(let a of[64,71,76,83])i(bi(a),.9,{type:"triangle",v:.14,rev:1});break;case"putt":i(950*r,.06,{type:"triangle",to:520,v:.45}),s(.03,{f:2600,v:.3});break;case"whoosh":s(.32,{f:500,to:2600,q:1.4,v:.4,a:.12});break;case"gale":s(1.5,{f:240,to:1500,q:2.2,v:.6,a:.45,rev:1}),s(1.1,{f:900,to:400,q:3,v:.25,a:.5,at:.3});break;case"bounce":i(230*r,.09,{to:110,v:.35*e}),s(.05,{f:900,v:.2*e});break;case"sand":s(.28,{f:1500,to:420,q:.6,v:.6}),i(110,.18,{to:45,v:.5});break;case"splash":s(.55,{f:1800,to:380,q:.6,v:.65,rev:1});for(let a=0;a<6;a++)i(500+Math.random()*900,.09,{to:1500,v:.1,at:.12+a*.07});break;case"sizzle":s(1.1,{f:5200,to:1500,q:.5,v:.5,rev:1}),s(.4,{f:300,to:90,q:.7,v:.6}),i(140,.4,{to:46,v:.4});break;case"tree":for(let a=0;a<4;a++)s(.09,{f:2400+Math.random()*2200,v:.3,at:a*.045});i(320,.07,{type:"square",to:150,v:.12});break;case"pin":i(1900,.5,{type:"triangle",v:.3,rev:1}),i(2850,.35,{v:.15,rev:1});break;case"cup":[0,.085,.155,.21,.255,.29].forEach((a,o)=>{let l=1-o*.14,c=(o%2?1720:2080)*r;i(c,.09,{type:"triangle",v:.24*l,at:a}),i(c*1.52,.05,{type:"square",v:.045*l,at:a}),s(.02,{f:3400,q:1.6,v:.34*l,at:a}),i(520-o*30,.05,{type:"triangle",v:.16*l,at:a})}),i(190,.2,{to:88,v:.5,at:.33}),e>1&&i(96,.5,{to:34,v:.16*e});break;case"lip":i(1300,.09,{type:"triangle",v:.3}),i(880,.14,{type:"triangle",v:.25,at:.08});break;case"tick":i(1100,.035,{type:"square",v:.07});break;case"tap":i(720,.06,{type:"triangle",to:1050,v:.2});break;case"lock":i(880,.08,{type:"square",v:.13}),i(1320,.1,{type:"square",v:.1,at:.04});break;case"perfect":[76,83,88].forEach((a,o)=>i(bi(a),.4,{type:"triangle",v:.2,at:o*.05,rev:1}));break;case"power":[60,64,67,72,76,79,84].forEach((a,o)=>i(bi(a),.45,{type:"sawtooth",v:.055,at:o*.035,rev:1})),i(70,.6,{type:"sawtooth",to:280,v:.2});break;case"bloom":i(55,.9,{type:"sawtooth",to:95,v:.4}),s(.9,{f:180,to:700,q:.8,v:.5,a:.25});break;case"grow":for(let a=0;a<8;a++)i(180+a*75,.16,{type:"triangle",to:260+a*110,v:.13,at:a*.055});s(.7,{f:2600,to:4200,v:.16,a:.3});break;case"warp":i(150,1.1,{to:420,v:.35,a:.2}),i(156,1.1,{to:400,v:.3,a:.2,type:"triangle"});break;case"thunder":s(.12,{f:3200,q:.5,v:.8}),s(1.8,{f:260,to:60,q:.6,v:.9,a:.04,rev:1,type:"lowpass"});break;case"cheer":s(1.9,{f:1150,to:1500,q:.7,v:.32*e,a:.35,rev:1});for(let a=0;a<14;a++)i(420+Math.random()*520,.35,{type:"sawtooth",to:600+Math.random()*400,v:.018*e,at:.1+Math.random()*.8,rev:1});for(let a=0;a<22;a++)s(.03,{f:1500+Math.random()*900,v:.13*e,at:.2+Math.random()*1.6});break;case"gasp":s(.75,{f:700,to:1700,q:1.6,v:.32,a:.3,rev:1});for(let a=0;a<6;a++)i(330+a*35,.7,{type:"sawtooth",to:240+a*22,v:.02,a:.15,at:.2});break;case"win":[67,72,76,79,84].forEach((a,o)=>{i(bi(a),.55,{type:"square",v:.07,at:o*.1,rev:1}),i(bi(a-12),.55,{type:"triangle",v:.16,at:o*.1})});break;case"lose":[67,63,60,55].forEach((a,o)=>i(bi(a),.6,{type:"triangle",v:.2,at:o*.17,rev:1}));break;case"break":s(.5,{f:5200,to:1500,q:.8,v:.55,rev:1});for(let a=0;a<9;a++)i(1800+Math.random()*2600,.25,{type:"triangle",v:.1,at:Math.random()*.25,rev:1});i(90,.8,{to:32,v:.6});break;case"deny":i(200,.12,{type:"square",v:.1}),i(150,.16,{type:"square",v:.1,at:.09});break}}tick(){let t=this.ctx;if(!t||!this.music||this.muted||t.state!=="running"){t&&(this.next=Math.max(this.next||0,t.currentTime+.05));return}let e=bv[this.theme],[i,s,r,a]=e,o={maple:11,marsh:14,frost:17,dune:19,ember:23,crown:29}[this.theme]||this.theme.length,l=60/i/2;for(;this.next<t.currentTime+.25;){let c=Math.max(0,this.next-t.currentTime),h=this.step++,u=Math.floor(h/8)%4,f=h%8,d=this.mus,p=m=>{let g=Math.sin(m*127.1+o*31)*43758.5;return g-Math.floor(g)},x=Math.floor(h/32)%4*32+h%16;if(p(x)<(f%2?.34:.66)){let m=s[Math.floor(p(x+77)*s.length)];this.tone(bi(m),.7,{type:a,v:a==="square"?.09:.26,at:c,bus:d,rev:1}),a==="triangle"&&this.tone(bi(m+12),.25,{v:.08,at:c,bus:d})}if((f===0||f===5||Hl[this.theme]&&f%2===0)&&this.tone(bi(r[u]),.42,{type:Hl[this.theme]?"sawtooth":"triangle",v:Hl[this.theme]?.14:.32,at:c,bus:d}),this.theme!=="title"&&((f===0||f===4&&Hl[this.theme])&&this.tone(120,.14,{to:45,v:.42,at:c,bus:d}),f===4&&this.noise(.09,{f:1900,v:.18,at:c,bus:d}),f%2&&this.noise(.03,{f:7e3,v:.07,at:c,bus:d,type:"highpass"})),f===0)for(let m of[0,7,12,15+(["sakura","frost","crown"].includes(this.theme)?1:0)])this.tone(bi(r[u]+12+m),l*8,{v:.05,a:.3,at:c,bus:d,rev:1});this.next+=l}}},ut=new Wh;var oe=(n=0,t=0,e=0)=>new D(n,t,e),jn={get:(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},Kd={gale:"#22b8ee",bunker:"#f0a02a",warp:"#19b573",growth:"#f0468a",tempest:"#6a4be8"},da={gale:"\u30D3\u30E5\u30AA\u30AA",bunker:"\u30BA\u30BA\u30BA",warp:"\u30B0\u30CB\u30E3",growth:"\u30CB\u30E7\u30AD",tempest:"\u30B6\u30A2\u30A2",hit:"\u30AB\u30AD\u30FC\u30F3",splash:"\u30C9\u30DC\u30F3",sand:"\u30DC\u30B9\u30C3",tree:"\u30AC\u30B5\u30C3"},ws=[{name:"Gentle",skill:.72,regen:4.4,ready:6.2,replan:.3,cEnergy:25,cRegen:1.5,cPow:.7,cRate:.45,gauge:.82,wind:.7},{name:"Rival",skill:1,regen:3.5,ready:5.2,replan:.6,cEnergy:45,cRegen:2.5,cPow:.95,cRate:.75,gauge:1,wind:1},{name:"Kami",skill:1.28,regen:3,ready:4.2,replan:.9,cEnergy:65,cRegen:3.4,cPow:1.15,cRate:1,gauge:1.18,wind:1.15}],Gl=class{constructor(t,e,i){let s=this.r=new yl({canvas:t,antialias:!0,stencil:!0,powerPreference:"high-performance"});s.outputColorSpace=ls,s.setClearColor("#1d1233"),this.lines=e,this.lctx=e.getContext("2d"),this.scene=new wr,this.cam=new pi(50,1,.12,2400),this.pr=Math.min(window.devicePixelRatio||1,2),this.fps=60,this.ui=new Bl(i,this.handlers()),this.P=new zl(this.scene);let r=Gi(new de(1,16,12),Oe({color:"#ffffff",rim:0,shade:"#b4b8ea"}),1.9,.5,"#1d1233");this.ballMesh=r,this.scene.add(r),this.ballSh=new jt(new Oi(1,18).rotateX(-Math.PI/2),new Ei({color:"#150c2e",transparent:!0,opacity:.52,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.ballSh.renderOrder=2,this.scene.add(this.ballSh),this.trail=new Ms(90,{color:"#ffffff",color2:"#5ff4ff",w:8,fade:1,alpha:1,order:6,ink:"#1d1233"}),this.arc=new Ms(260,{color:"#ffffff",color2:"#1d1233",w:4.2,dash:26,alpha:.95,order:5}),this.flow=new Ms(24,{color:"#ffd83d",color2:"#1d1233",w:6,dash:4,order:6}),this.scene.add(this.trail.mesh,this.arc.mesh,this.flow.mesh),this.golfers={};for(let o of[...Qn,"ren"]){let l=this.golfers[o]=new kl(o);l.root.visible=!1,this.scene.add(l.root)}this.waits=[],this.t=0,this.scale=1,this.stop=0,this.trauma=0,this.shT=0,this.lineK=0,this.lineInk=0,this.hc=null,this.cupT=null,this.lineGoal=0,this.acc=0,this.speed=1,this.keys={},this.cp=oe(0,5,10),this.cl=oe(),this.fov=50,this.camK=4,this.rig=null,this.diff=jn.get("fs-diff",1),this.best=jn.get("fs-best9",{});let a=jn.get("fs-golfer","");this.hero=this.ui.hero=Qn.includes(a)?a:Qn[0],this.state="boot",this.ball=gn(),this.spinV={x:0,y:0},this.g={phase:0,p:0,lock:null,zone:.05,target:1,dist:"",max:"",ticks:[]},this.input(t),addEventListener("resize",()=>this.resize()),window.visualViewport&&visualViewport.addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&!this.paused&&this.pause(),ut.ctx&&(document.hidden?ut.ctx.suspend():ut.unlock())})}start(){this.toTitle();let t=performance.now(),e=i=>{requestAnimationFrame(e);let s=(i-t)/1e3;if(t=i,!this.manual){this.adapt(s);for(let r=0;r<this.speed;r++)this.update(Math.min(s,.05));this.render()}};requestAnimationFrame(e)}resize(){let t=innerWidth,e=innerHeight;this.W2&&(t!==this.W2||e!==this.H2)&&this.letGo(),this.W2=t,this.H2=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.lines.width=t,this.lines.height=e}adapt(t){if(!(t>1.5||document.hidden)&&(this.fps=At(this.fps,1/Math.max(t,.001),.03),this.adT=(this.adT||0)+t,this.adT>3)){this.adT=0;let e=Math.min(1,window.devicePixelRatio||1)*.7;this.fps<42&&this.pr>e&&(this.pr=Math.max(e,this.pr*.82),this.resize())}}wait(t){return new Promise(e=>this.waits.push({t,ok:e}))}until(t){return new Promise(e=>this.waits.push({f:t,ok:e}))}frame(){return this.wait(0)}tickWaits(t){let e=this.waits;this.waits=[];for(let i of e)i.f?i.f()?i.ok():this.waits.push(i):(i.t-=t)<=0?i.ok():this.waits.push(i)}cancel(){this.hc=null,this.lineInk=0,this.waits=[],this.scale=1,this.stop=0,this.lineGoal=0,this.g.phase=0,this.phase="",this.ui.counter(!1),this.ui.fx.replaceChildren(),this.counterCb=null,this.token={}}handlers(){let t=()=>this.playing&&!this.paused;return{swing:()=>t()&&this.tapSwing(),counter:()=>t()&&this.tapCounter(),club:e=>t()&&this.setClub(e),power:e=>t()&&this.playerCast(e),nudge:e=>{this.nud=e,e&&ut.play("tick")},mute:()=>{ut.unlock(),ut.setMute(!ut.muted),this.ui.sound(ut.muted)},pause:()=>this.playing&&this.pause(),view:()=>t()&&this.toggleView(),spirit:()=>t()&&this.toggleSpirit(),spin:(e,i)=>{!t()||this.phase!=="aim"||(this.spinV={x:e,y:i},this.ui.spin(e,i),this.dirty=!0)},dial:e=>{if(!t()||this.mode!=="course")return;let i=e+this.camYaw();this.flowDir={x:Math.sin(i),z:-Math.cos(i)},this.flowSet=!0},mini:(e,i,s)=>{if(t())if(this.mode==="course"){let r=this.W.T;this.setReticle(r.x0+e*(r.nx-1)*1.5,r.z0+i*(r.nz-1)*1.5)}else s&&this.toggleView()}}}input(t){let e=null,i=8,s=()=>ut.unlock();for(let c of["pointerdown","pointerup","keydown"])addEventListener(c,s,!0);let r=()=>this.playing&&!this.paused&&this.mode==="golfer"&&this.phase==="aim"&&!this.g.phase,a=(c,h)=>{this.aim+=c*(this.club==="putter"?.0011:.0019)*(e.touch?1.25:1),e.dy+=h,e.far?this.moreRange(-h/(this.H2*.7)):Math.abs(e.dy)>22&&(e.far=!0),this.dirty=!0},o=(c,h)=>{let u=c-e.x,f=h-e.y;e.x=c,e.y=h,!(e.dead||!r())&&(this.view?(this.drag=e,this.dragSpot()):a(u,f))};this.letGo=()=>{e&&(e.dead=!0),this.drag=null},t.addEventListener("pointerdown",c=>{if(c.button>0)return;let h=this.playing&&!this.paused&&this.g.phase;if(h&&this.tapSwing(),e&&e.id!==c.pointerId&&t.hasPointerCapture(e.id))return;let u=c.clientX,f=c.clientY;e={id:c.pointerId,touch:c.pointerType==="touch",x:u,y:f,x0:u,y0:f,m:0,dy:0,t0:c.timeStamp,log:[{t:c.timeStamp,x:u,y:f}],dead:!!h||this.mode==="golfer"&&!r(),ox:0,oy:0},this.drag=null;try{t.setPointerCapture(c.pointerId)}catch{}if(!r()||!this.view)return;this.holdCam();let d=this.landP&&this.toScreen(this.landP),p=d?Mt(d.x-u,d.y-f):1e9;p<64&&(e.ox=d.x-u,e.oy=d.y-f,e.grab=p<24)}),t.addEventListener("pointermove",c=>{if(!e||e.id!==c.pointerId)return;let h=c.clientX,u=c.clientY;for(e.m=Math.max(e.m,Mt(h-e.x0,u-e.y0)),e.log.push({t:c.timeStamp,x:h,y:u});e.log.length>2&&e.log[1].t<c.timeStamp-90;)e.log.shift();e.m>i&&o(h,u)});let l=(c,h)=>{if(!e||e.id!==c.pointerId)return;let u=e,f=u.m>i;if(f&&u.touch){let d=u.log,p=d.findLast(g=>g.t<=c.timeStamp-90)||d[0],x=d[d.length-1],m=Mt(x.x-p.x,x.y-p.y);m>0&&m<6&&o(p.x,p.y)}if(e=null,this.drag=null,!u.dead){if(r())f?this.reframe():h&&!u.grab&&(this.view||c.timeStamp-u.t0<450)&&this.tapSpot(c.clientX,c.clientY);else if(h&&!f&&this.playing&&!this.paused&&this.mode==="course"){let d=this.pickGround(c.clientX,c.clientY);d&&this.setReticle(d.x,d.z)}}};t.addEventListener("pointerup",c=>l(c,!0));for(let c of["pointercancel","lostpointercapture"])t.addEventListener(c,h=>l(h,!1));t.addEventListener("touchmove",c=>{c.cancelable&&c.preventDefault()},{passive:!1});for(let c of["gesturestart","contextmenu","dblclick"])document.addEventListener(c,h=>h.preventDefault());addEventListener("keyup",c=>{this.keys[c.key.toLowerCase()]=!1}),addEventListener("blur",()=>{this.keys={},this.letGo()}),addEventListener("keydown",c=>{let h=c.key.toLowerCase();if(!(c.metaKey||c.ctrlKey)){if(h==="m")return this.handlers().mute();if(this.playing){if(h==="escape"||h==="p"){this.paused?this.canResume&&this.resume():this.pause();return}if(!this.paused){if(this.keys[h]=!0,h==="v")return this.toggleView();if(this.mode==="golfer"){if(h===" "||h==="enter"){if(c.preventDefault(),c.repeat)return;this.counterCb?this.tapCounter():this.tapSwing()}else if(h>="1"&&h<="4")this.setClub(Al[+h-1]);else if(h==="e")this.toggleSpirit();else if("wasdq".includes(h)&&this.phase==="aim"){let u=this.spinV;h==="q"?u.x=u.y=0:(u.x=nt(u.x+(h==="d")*.25-(h==="a")*.25,-1,1),u.y=nt(u.y+(h==="s")*.25-(h==="w")*.25,-1,1)),this.ui.spin(u.x,u.y),this.dirty=!0}}else h>="1"&&h<="5"&&!c.repeat&&this.playerCast(El[+h-1]);h.startsWith("arrow")&&c.preventDefault()}}}})}pickGround(t,e,i){let s=this.W.T,r=this.cam.position,a=oe(t/this.W2*2-1,1-e/this.H2*2,.5).unproject(this.cam).sub(r).normalize(),o=c=>Math.max(s.height(r.x+a.x*c,r.z+a.z*c),s.level);for(let c=1;c<700;c+=nt((r.y+a.y*c-o(c))*.5,.25,12))if(r.y+a.y*c<=o(c)+.05)return{x:r.x+a.x*c,z:r.z+a.z*c};if(!i)return null;let l=Mt(a.x,a.z)||1;return{x:r.x+a.x/l*700,z:r.z+a.z/l*700}}toScreen(t){let e=oe(t.x,t.y,t.z).project(this.cam);return e.z>1?null:{x:(e.x*.5+.5)*this.W2,y:(.5-e.y*.5)*this.H2}}setSpot(t){let e=this.ball,i=t.x-e.x,s=t.z-e.z;Mt(i,s)<.15||(this.spot={x:t.x,z:t.z},this.aim=Math.atan2(i,-s)+(this.drift||0),this.dirty=!0)}dragSpot(){let t=this.drag,e=this.pickGround(t.x+t.ox,t.y+t.oy,!0),i=t.last;i&&Mt(e.x-i.x,e.z-i.z)<.01||(t.last=e,this.setSpot(e))}tapSpot(t,e){let i=this.pickGround(t,e);if(!i)return;let s=this.ball,r=Mt(i.x-s.x,i.z-s.z);!this.view&&this.reach&&r<this.reach.max*({driver:.25,iron:.25}[this.club]||0)||(this.setSpot(i),ut.play("tick"))}moreRange(t){let e=this.reach;e&&(this.want=nt((this.want??this.landD)+t*e.max,e.min,e.max),this.dirty=!0)}zone(){return this.tall?{l:.12,r:.88,t:.28,b:.62}:{l:.14,r:.84,t:.24,b:this.H2<540?.6:.68}}focus(){let t=this.landP,e=this.ball;if(!t)return;this.hold=!1;let i=Mt(t.x-e.x,t.z-e.z);this.sc={x:t.x,z:t.z,a:i>.1?{x:(t.x-e.x)/i,z:(t.z-e.z)/i}:{x:Math.sin(this.aim),z:-Math.cos(this.aim)},D:i}}comfy(){let t=this.toScreen(this.landP),e=this.zone();return!!t&&t.x>e.l*this.W2&&t.x<e.r*this.W2&&t.y>e.t*this.H2&&t.y<e.b*this.H2}reframe(){this.view&&!this.dirty&&!this.comfy()&&this.focus()}holdCam(){this.sc&&this.cp.distanceTo(this.rigScout().p)<.35*this.cp.distanceTo(this.cl)&&(this.hold=!0)}dragTick(t){let e=this.drag,i=this.sc;if(!e||!i||!this.view||this.g.phase)return;let s=this.zone(),r=(e.x+e.ox)/this.W2,a=(e.y+e.oy)/this.H2,o=(u,f,d)=>u<f?-nt((f-u)/.12):u>d?nt((u-d)/.12):0,l=o(r,s.l,s.r),c=-o(a,s.t,s.b),h=nt(i.D*.6,5,70)*t;if(l||c){let u=i.x+(i.a.x*c-i.a.z*l)*h,f=i.z+(i.a.z*c+i.a.x*l)*h,d=this.ball,p=Mt(u-d.x,f-d.z),x=Mt(i.x-d.x,i.z-d.z);(p<this.reach.max+4||p<x)&&(this.hold=!1,i.x=u,i.z=f)}this.dragSpot()}setReticle(t,e){let i=this.W.hole.bounds;this.ret={x:nt(t,i.x0+5,i.x1-5),z:nt(e,-i.d1+5,-i.d0-5)},this.retSet=!0,ut.play("tick")}camYaw(){return Math.atan2(this._look.x,-this._look.z)}loadHole(t){this.HS&&this.HS.dispose(),this.hi=t;let e=_i[t],i=ws[this.diff],s=this.W=new na({...e,wind:{angle:e.wind.angle+(Math.random()-.5)*.9,speed:e.wind.speed*i.wind}});this.HS=new Fl(s),this.scene.add(this.HS.group),this.th=rr[e.id],this.P.theme(this.th.amb,this.th.drift),this.P.p=[],this.form=e.spirit.form,this.ball=Rh(s),this.trail.set([]),this.arc.set([]),this.flow.set([]),this.tr=[],this.ui.mapBase(s),this.r.compile(this.scene,this.cam)}toTitle(){this.cancel(),this.playing=!1,this.paused=!1,this.mode=null,this.state="title",ut.theme="title",this.ui.show(!1),(!this.HS||this.hi!==0||this.W.bunkers.length||this.W.patches.length)&&this.loadHole(0),this.ball=Rh(this.W),this.showHero(),this.titleT=0;let t=!0;this.aim=0,this.rig=i=>{this.titleT+=i;let s=Math.sin(this.titleT*.09)*.35+.35,r=this.W2<this.H2,a=r?7.2:5.6,o=this.W.T.height(0,0),l={p:oe(Math.sin(s)*a+(r?0:-.6),o+1.5,Math.cos(s)*a),l:oe(r?-.6:-2.9,o+(r?.1:.15),-1.5),f:r?50:40,k:t?99:2};return t=!1,l};let e={diff:this.diff,best:this.best,get muted(){return ut.muted}};this.ui.title(e),this.ui.bind({golfer:()=>this.begin("golfer"),course:()=>this.begin("course"),how:()=>{this.ui.how("golfer",()=>this.toTitle())},hero:i=>this.pickHero(i.dataset.h),diff:i=>{this.diff=+i.dataset.d,jn.set("fs-diff",this.diff),ut.play("tap"),this.toTitleUI(e)},snd:()=>{ut.setMute(!ut.muted),this.ui.sound(ut.muted),this.toTitleUI(e)}})}toTitleUI(){this.toTitle()}showHero(){for(let e in this.golfers)this.golfers[e].root.visible=e===this.hero;let t=this.golfers[this.hero];return t.setClub("driver"),t.pose.swing=0,t.react(null),t.setMood("happy"),this.placeGolfer(t,0),t}pickHero(t){if(!Qn.includes(t)||this.state!=="title"||(ut.unlock(),ut.play("tap"),this.ui.pick(t),t===this.hero))return;this.hero=t,jn.set("fs-golfer",t);let e=this.showHero();e.react("cheer"),this.wait(1.1).then(()=>e.react(null))}talk(t,e=2){let i=we[this.hero][t];this.mode==="golfer"&&ze[this.hero].talks&&i&&this.ui.say("me",Ne(i),e)}begin(t){ut.unlock(),ut.play("power");let e=()=>{this.ui.closeScreen(),this.run(t,0)};this.cancel(),this.mode=t;let i=jn.get("fs-seen",{});i[t]?e():(i[t]=1,jn.set("fs-seen",i),this.ui.how(t,e,"Tee off"))}async run(t,e,i){this.cancel();let s=this.token;this.mode=t,this.playing=!0,this.paused=!1,this.state="play",i||(this.rec=[]),this.stat=this.stat&&i?this.stat:{best:0,perfect:0,counters:0,casts:0,timed:0,penal:0},this.me=this.golfers[t==="golfer"?this.hero:"ren"];for(let r in this.golfers)this.golfers[r].root.visible=this.golfers[r]===this.me;this.ui.mode(t),this.ui.closeScreen();for(let r=e;r<_i.length;r++){if(await this.playHole(r),s!==this.token)return;let a=await this.holeResult(r);if(s!==this.token)return;a==="again"&&r--}this.finalResult()}pause(){this.letGo(),this.paused=!0,this.canResume=!0,this.keys={},this.nud=0;let t=()=>{this.ui.pause({card:this.ui.card(_i,this.rec,this.mode,this.hi),music:ut.music,hero:this.mode==="golfer"&&this.hero}),this.ui.bind({resume:()=>this.resume(),how:()=>{this.canResume=!1,this.ui.how(this.mode,()=>{this.canResume=!0,t()},"Back")},music:()=>{ut.setMusic(!ut.music),t()},hole:()=>{this.rec.length=this.hi,this.run(this.mode,this.hi,!0)},restart:()=>this.run(this.mode,0),title:()=>this.toTitle()})};t()}resume(){this.paused=!1,this.ui.closeScreen()}placeGolfer(t,e){let i=this.ball,s=this.W.T,r=t.ballZ(),a=i.x-Math.cos(e)*r,o=i.z-Math.sin(e)*r,l={x:0,z:0};s.grad(a,o,l),t.place(a,s.height(a,o),o,e,oe(-l.x,1,-l.z).normalize())}async playHole(t){this.ui.show(!1),this.ui.flash("#1d1233"),await this.frame(),this.loadHole(t);let e=this.W.hole,i=this.W,s=ws[this.diff],r=this.tn=jf(t,_i.length);ut.theme=e.id,this.strokes=0,this.over=null,this.hc=null,this.cupT=null,this.lineInk=0,this.phase="intro",this.aim=0,this.spinV={x:0,y:0},this.lastJ=null,this.view=0,this.sp=new ra(this.mode==="golfer"?{start:nt(s.cEnergy+r.energy,0,100),regen:s.cRegen*r.regen}:{start:60,regen:s.regen}),this.mode==="golfer"?(this.spirit=t===0?20:nt(this.spirit??20,0,100),this.spOn=!1):this.comp=100,this.me.setClub(e.par===3?"iron":"driver"),this.me.pose.swing=0,this.me.react(null),this.placeGolfer(this.me,0),this.ui.hole(t,e),this.names(),this.moods("calm","smug"),this.refreshHud();let a=i.T.fairCurve,o=[[e.pin[0],e.pin[1]+26],[e.pin[0],e.pin[1]],...[...a].reverse().filter((f,d)=>d%14===0),[0,40],[0,-7]].map(([f,d])=>oe(f,0,-d));e.id==="cliff"&&o.splice(2,o.length-3,oe(26,0,-100),oe(20,0,-50));let l=new Hn(o,!1,"centripetal"),c=0,h=!0,u=4.3;for(this.rig=f=>{c=Math.min(1,c+f/u);let d=Sl(c),p=l.getPointAt(d),x=Math.max(i.T.height(p.x,p.z),i.T.level),m=At(15,3,he(.55,1,d))+(e.id==="cliff"?Math.sin(d*3.14)*16:0),g={p:oe(p.x+13*(1-d),x+m,p.z+7*he(.8,1,d)),l:oe(At(e.pin[0],0,he(.72,1,d)),At(i.T.height(i.T.pin.x,i.T.pin.z)+2,i.T.teeH+1,he(.72,1,d)),At(-e.pin[1],-40,he(.72,1,d))),f:52,k:h?99:5};return h=!1,g},this.ui.holeIntro(t,e,_i.length),ut.play("whoosh"),await this.wait(.3),this.skip=!1,await this.until(()=>c>=1),this.ui.show(!0),this.ui.say(this.mode==="golfer"?"foe":"me",Ne(we.spirit.greet[this.form]),3),this.mode==="golfer"&&ze[this.hero].talks&&this.ui.say("me",Ne(we[this.hero].greet[this.form]),3);this.over==null;)await(this.mode==="golfer"?this.golferTurn():this.renTurn());this.ui.show(!1)}names(){this.mode==="golfer"?(this.ui.who("foe","Shibahime",this.W.hole.spirit.title),this.ui.who("me",ze[this.hero].short,"Spirit")):(this.ui.who("foe","Ren Aokaze","Composure"),this.ui.who("me","Shibahime","Spirit"))}moods(t,e){t&&(this.gm=t,this.me.setMood({smug:"calm",broken:"sad",power:"happy"}[t]||t)),e&&(this.sm=e);let i=this.mode==="golfer";this.ui.face("foe",i?"spirit":"ren",i?this.sm:this.gm,this.form),this.ui.face("me",i?this.hero:"spirit",i?this.gm:this.sm,this.form)}refreshHud(){let t=this.W,e=t.hole,i=Qi(t,this.ball);this.ui.sub(`Par ${e.par} \xB7 <em>Shot ${this.strokes+(this.phase==="fly"?0:1)}</em> \xB7 ${this.club==="putter"?er(i)+" ft":Ji(i)+" yd"}`);let s=t.wind,r=Mt(s.x,s.z);if(this.ui.wind(r,Math.atan2(s.x,-s.z)-this.camYaw(),!!t.gust),this.ui.lie(Hi[t.surface(this.ball.x,this.ball.z)].label),this.mode==="golfer")this.ui.bar("foe",this.sp.energy/100),this.ui.bar("me",this.spirit/100),this.ui.spirit((this.spirit>=100||this.spOn)&&this.phase==="aim"&&this.club!=="putter",this.spOn),this.ui.gauge(this.g),this.ui.busy(this.phase!=="aim"),this.ui.scouting(!!this.view),this.ui.reticle(this.phase==="aim"&&this.landP&&this.toScreen(this.landP),this.g.dist,this.g.target>=.995?"max":"");else{this.ui.bar("foe",this.comp/100),this.ui.bar("me",this.sp.energy/100),this.ui.who("me",null,`\u25C6 ${Math.floor(this.sp.energy)}`),this.ui.powers(this.sp,{rush:this.phase==="fly",now:this.phase==="swing",ok:o=>this.canCast(o)}),!this.flowSet&&this.plan&&(this.flowDir=Rl(t,this.ball,this.plan));let a=this.flowDir||{x:1,z:0};this.ui.dial(Math.atan2(a.x,-a.z)-this.camYaw()),this.ui.phase(this.phT||"",this.phV??0,this.phase==="swing")}(this.mapN=(this.mapN||0)+1)%4===0&&this.ui.map(t,{ball:this.ball,path:this.phase==="fly"?null:this.path,land:this.phase==="fly"?null:this.landP,ret:this.mode==="course"?this.ret:null})}async think(t){let e=hd(t||this.W,this.ball,1),i;for(;;){let s=performance.now();do if(i=e.next(),i.done)return i.value;while(performance.now()-s<7);await this.frame()}}calmWorld(){let t=Object.create(this.W);return t.wind={x:0,z:0},t}async golferTurn(){let t=this.W,e=ws[this.diff],i=this.ball;this.phase="prep",i.mode="rest",this.spOn=!1,this.cast1=0,this.me.react(null),this.me.pose.swing=0,this.trail.set([]);let s=this.diff===0?t:this.calmWorld(),r=await this.think(s);this.plan=r,this.aim=r.shot.aim,this.caddie=r,this.spinV={x:0,y:0},this.ui.spin(0,0),this.want=null,this.spot=null,this.drag=null,this.drift=0,this.setClub(r.shot.club,!0),this.view=0,this.g={...this.g,phase:0,p:0,lock:null},this.placeGolfer(this.me,this.aim),this.moods("focus","calm"),this.rig=this.rigAddress(!0),this.phase="aim",this.dirty=!0;let a=this.club==="putter",o=Qi(t,i);this.strokes===this.W.hole.par-1?this.ui.toast("This one for par"):this.strokes===this.W.hole.par-2&&o<25&&this.ui.toast("Birdie chance");let l=this.token,c=!1;this.swung=null;let h=(async()=>{await this.wait(1.6+Math.random()),!(c||l!==this.token)&&await this.courseCast("aim")})();await this.until(()=>this.swung),c=!0;let u=this.swung;this.phase="swing",this.arc.set([]),this.HS.noDecal(0),this.view=0;let f=Hi[t.surface(i.x,i.z)],d=this.spOn,p=nt(u.err,-1,1),x=Math.abs(p),m=1+t.rain*.35;d&&(this.spirit=0,this.moods("power","shock"),this.ui.cut({who:this.hero,mood:"power",text:ze[this.hero].drive+"!",sub:Ne(we[this.hero].spirit),bg:ze[this.hero].col,d:1.4}),ut.play("spirit"),this.lineGoal=.8,await this.wait(1.15),this.lineGoal=0);let g={club:this.club,power:u.power,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,curve:0};a||this.club==="putter"?g.aim-=p*.05:(g.aim-=p*.075*f.disp**.5*m,g.curve=-p*.42,g.power*=1-x*x*.16,d&&(g.boost=1.13,g.windK=.3));let y=x<.12,b=x<.34;y&&this.stat.perfect++,await this.strike(g,{perfect:y,good:b,spirit:d,err:p}),y?this.gain(18):b&&this.gain(8);let _=(async()=>{let T=this.club==="putter";await this.wait(T?.45:1.3),!(this.phase!=="fly"||l!==this.token)&&await this.courseCast("fly")})();await this.fly(),l===this.token&&await this.after(null)}gain(t){let e=this.spirit;this.spirit=nt(this.spirit+t,0,100),e<100&&this.spirit>=100&&(this.ui.toast(`Spirit full: ${ze[this.hero].drive} ready`),ut.play("power"))}setClub(t,e){if(!e&&this.phase!=="aim"||this.g.phase||this.mode!=="golfer")return;this.club=t,this.me.setClub(t),this.placeGolfer(this.me,this.aim),this.ui.club(t),this.ui.e.gp.classList.toggle("putt",t==="putter"),e||ut.play("tap");let i=Qi(this.W,this.ball);this.range=Th(i),t==="putter"&&(this.spOn=!1),this.dirty=!0,this.refit=!0}toggleSpirit(){if(!(this.phase!=="aim"||this.g.phase||this.club==="putter")){if(this.spOn)this.spOn=!1;else if(this.spirit>=100)this.spOn=!0;else return ut.play("deny");ut.play("perfect"),this.dirty=!0,this.refit=!0}}toggleView(){this.mode==="golfer"&&(this.phase!=="aim"||this.g.phase)||(this.view=this.view?0:1,this.hold=!1,this.letGo(),ut.play("tap"),this.view&&this.mode==="golfer"&&(this.dirty&&(this.dirty=!1,this.preview()),this.focus(),this.hinted||(this.hinted=!0,this.ui.toast("Drag or tap to move your target"))))}shotNow(t){return{club:this.club,power:t,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,boost:this.spOn?1.13:1,windK:this.spOn?.3:1}}preview(){let t=this.diff===0?this.W:this.calmWorld(),e=fd(t),i=this.ball,s=this.club==="putter";if(this.spot){let l=dd(e,i,this.shotNow(this.tp||.5),this.spot);this.aim=l.aim,this.tp=l.power,this.reach=l.range,this.want=l.land.d,this.spot=null}else if(this.want!=null)this.reach=aa(e,i,this.shotNow(1)),(this.refit||!(Math.abs(sr(e,i,this.shotNow(this.tp)).d-this.want)<.004*this.want+.02))&&(this.tp=Ah(e,i,this.shotNow(1),this.want,this.reach));else{let l=Qi(t,i),c=this.caddie.end,h=Math.min(Mt(c.x-i.x,c.z-i.z),l+3);if(this.refit||!this.tp){let u=1e9,f=d=>{let p=Kn(t,i,this.shotNow(d)),x=Mt(p.b.x-i.x,p.b.z-i.z),m=Math.abs(x-h)+(p.result==="water"||p.result==="ob"?40:0)+(p.result==="cup"?-5:0);m<u&&(u=m,this.tp=d)};this.caddie.shot.club===this.club&&!this.spOn&&f(nt(this.caddie.shot.power,.05,1));for(let d=.08;d<=1.001;d+=.046)f(d)}this.reach=aa(e,i,this.shotNow(1))}this.refit=!1;let r=[];Kn(t,i,this.shotNow(this.tp),r),this.path=r;let a=this.landP=sr(e,i,this.shotNow(this.tp));this.landD=a.d,this.drift=a.d>.5?nt(ta(this.aim-a.a),-.5,.5):0,this.setArc(r),this.HS.decal(0,a.x,a.z,s?.55:nt(a.d*.022,1.6,4),"#fff04a",1,0);let o=this.g;o.target=this.tp,o.dist=bh(a.d,s),o.max=bh(this.reach.max,s),o.ticks=this.reach.ticks.map(l=>s?er(l)+"'":Ji(l)+"y"),this.view&&!this.drag&&this.reframe()}setArc(t){let e=0;for(let i=3;i<t.length;i+=3)e+=Mt(t[i]-t[i-3],t[i+2]-t[i-1]);this.arc.mat.uniforms.uDash.value=nt(e/(e<40?.7:7),3,40),this.arc.set(Mv(t))}tapSwing(){if(this.mode!=="golfer"||this.phase!=="aim")return;let t=this.g;if(t.phase===0)this.letGo(),this.dirty&&(this.dirty=!1,this.preview()),t.phase=1,t.p=0,t.lock=null,this.view=0,ut.play("lock"),this.placeGolfer(this.me,this.aim);else if(t.phase===1){if(t.p<.03)return;this.lockPower(t.p),ut.play("lock")}else t.phase===2&&xd(t.p,t.lock,t.zone,t.since)&&this.finishSwing(t.p)}lockPower(t){let e=this.g;e.p=e.lock=t,e.phase=2,e.since=0,Object.assign(e,gd(t,e.speed))}finishSwing(t){let e=this.g,i=e.zone;this.swung={power:e.lock,err:nt(t/(i*2.9),-1,1)},e.phase=0}gaugeTick(t){let e=this.g;if(this.phase!=="aim")return;let i=Hi[this.W.surface(this.ball.x,this.ball.z)],s=pd(this.club,e.target,this.landD||0);if(e.speed=ws[this.diff].gauge*md(s),e.zone=.05/Math.sqrt(i.disp)*(1-this.W.rain*.22)*(this.spOn?1.6:1)*(1+s*.35),!!e.phase){if(e.phase===1)e.p+=t*e.speed*(.7+e.p*.42),e.p>=1.12&&this.lockPower(1.12);else{e.since+=t;let r=e.since-e.hold;r>0&&(e.p-=t*e.v*At(1,nt(.25+r*4),s)),e.p<=-.135&&this.finishSwing(-.14)}this.me.pose.swing=-nt(e.lock??e.p,0,1)}}async courseCast(t){let e=this.W,i=ws[this.diff],s=this.sp,r=this.ball,a=this.club==="putter",o=this.token,l=this.tn;if(Math.random()>i.cRate*l.rate)return;let c=[];if(t==="aim"?a?c.push("tempest"):c.push("gale","bunker","growth","tempest"):a||Qi(e,r)<26?c.push("warp","warp"):c.push("gale","gale","bunker"),t==="fly"&&a&&Mt(r.vx,r.vz)<.5)return;let h=c.filter(m=>s.can(m,!1)&&!(m==="tempest"&&e.rain>.6));if(!h.length)return;let u=td(h,e.hole.favours),f=this.when==="aim"?this.landP:this.landP||r,d=Rl(e,r,{shot:{aim:this.aim},end:this.landP||r});if(u==="gale"&&Math.random()<.3){let m=this.aim+Math.PI;d={x:Math.sin(m),z:-Math.cos(m)}}s.spend(u,!1),this.moods(null,"power"),this.ui.say("foe",Ne(we.spirit[u]),2.4);let p=i.cPow*l.power;if(t==="fly"){this.scale=.55;let m=await this.counterWindow(.95);if(this.scale=1,o!==this.token||this.phase!=="fly"&&!m)return;if(m){if(p*=.3,this.stat.counters++,this.gain(14),this.ui.call("COUNTER!",{c:"#5ff4ff",d:.9,sub:Ne(we[this.hero].counter)}),ut.play("perfect"),this.moods("happy","shock"),this.ui.say("foe",Ne(we.spirit.countered)),u==="bunker"){this.trauma=.3;return}}else this.moods("shock","smug");if(this.phase!=="fly")return}else{if(this.HS.decal(1,f.x,f.z,6,Kd[u],u==="bunker"||u==="growth"?1:0,1),await this.wait(.8),this.HS.noDecal(1),o!==this.token||this.phase!=="aim"&&(u==="bunker"||u==="growth"))return;this.moods("shock","smug")}let x=Cl(e,u,{target:f,dir:d,avoid:r,power:p});x.ok&&(this.castFx(u,x),this.talk(u)),this.dirty=!0,t==="aim"&&(await this.wait(1.4),o===this.token&&this.phase==="aim"&&this.moods("focus","calm"))}counterWindow(t){return new Promise(e=>{this.counterT=0,this.ui.counter(!0);let i=this.token,s=!1,r=a=>{s||(s=!0,this.counterCb=null,this.ui.counter(!1),e(a))};this.counterCb=()=>r(!0),ut.play("lock"),this.wait(t*this.scale).then(()=>i===this.token&&r(!1))})}tapCounter(){this.counterCb&&this.counterCb()}castFx(t,e){let i=Kd[t];if(this.ui.call(ni[t].name.toUpperCase()+"!",{c:"#fff",d:1.1,low:this.mode==="course"}),this.ui.kana(da[t],8+Math.random()*14,30+Math.random()*14,i),this.trauma=Math.min(1,this.trauma+.42),t==="gale"){ut.play("gale");let s=this.W.gust;for(let r=0;r<40;r++){let a=this.cam.position;this.P.add({x:a.x+(Math.random()-.5)*30,y:a.y+Math.random()*6-3,z:a.z+(Math.random()-.5)*30,vx:s.x*1.6,vz:s.z*1.6,vy:Math.random()*2-1,g:0,drag:.2,size:.12,life:1.6,shape:"petal",color:["#fff","#ffc4dc","#c9f29a"][r%3],spin:7})}}if(t==="bunker"&&(ut.play("bloom"),this.P.sand(e.x,this.W.T.height(e.x,e.z),e.z,2.2)),t==="growth"&&(ut.play("grow"),this.P.petals(e.x,this.W.T.height(e.x,e.z)+2,e.z,60)),t==="warp"){ut.play("warp");let s=this.W.T.pin;for(let r=0;r<3;r++)this.P.add({x:s.x,y:this.W.T.height(s.x,s.z)+.6,z:s.z,g:0,size:.5+r,grow:7,life:.8+r*.2,shape:"ring",color:"#9bffb8",fade:1})}t==="tempest"&&(ut.play("thunder"),this.bolt=1)}canCast(t){return this.castLock||!["read","ready","swing","fly"].includes(this.phase)||t==="warp"&&!this.warpOk()||t==="tempest"&&this.W.rainT>0?!1:this.sp.can(t,this.phase==="fly")}warpOk(){return Qi(this.W,this.ball)<32||this.plan&&this.plan.shot.club==="putter"}playerCast(t){if(this.mode!=="course")return;let e=this.W;if(!this.canCast(t))return ut.play("deny"),this.sp.cds[t]>0?this.ui.toast(`${ni[t].name} recharging: ${Math.ceil(this.sp.cds[t])}s`):t==="warp"&&!this.warpOk()?this.ui.toast("Green Warp needs the ball near the green"):this.sp.energy<this.sp.cost(t,this.phase==="fly")?this.ui.toast("Not enough Spirit"):void 0;let i=this.ret||this.ball,s=this.flowDir||{x:1,z:0},r=Cl(e,t,{target:i,dir:s,avoid:this.ball});if(!r.ok)return ut.play("deny"),this.ui.toast("Nothing can grow there");let a=this.phase==="swing",o=this.phase==="fly";this.sp.spend(t,o),this.stat.casts++,this.castFx(t,r),a&&(this.rattle+=.75,this.stat.timed++,this.ui.toast("Perfect timing! Composure damage up"),ut.play("perfect")),this.hurt(vd[t]*(a?yd:o?.6:1)),this.moods("shock","power"),this.ui.say("foe",Ne(we.ren[t]),2),this.ui.say("me",Ne(we.spirit[t]),1.8),(this.phase==="ready"||this.phase==="read")&&(this.me.react("shiver"),this.wait(.8).then(()=>{this.phase==="ready"&&(this.me.react(null),this.moods("focus","smug"))}))}hurt(t){let e=this.comp;this.comp=nt(this.comp-t,0,100);let i=this.ui.q(".foe").getBoundingClientRect();Math.abs(t)>=1&&this.ui.pts(`${t>0?"-":"+"}${Math.abs(Math.round(t))}`,i.right-62,i.top+2,t>0?"#ff6b86":"#5ff0b0"),e>=35&&this.comp<35&&this.comp>0&&this.ui.say("foe",Ne(we.ren.low),2.4)}async renTurn(){let t=this.W,e=ws[this.diff],i=this.ball,s=t.hole,r=this.token;if(i.mode="rest",this.strokes>=s.par){this.over=1,this.ui.call("OVER PAR!",{c:"#ffd83d",d:1.7,sub:"The hole is yours"}),ut.play("win"),ut.play("cheer",.6),this.moods("sad","happy"),this.me.react("sad"),await this.wait(1.8);return}this.phase="read",this.rattle=0,this.flowSet=!1,this.retSet=!1,this.plan=null,this.path=null,this.view=0,this.me.pose.swing=0,this.me.react("think"),this.trail.set([]),this.placeGolfer(this.me,Math.atan2(t.T.pin.x-i.x,-(t.T.pin.z-i.z))),this.moods("calm","smug"),this.rig=this.rigRen(!0),this.phT="Ren reads the shot",this.phV=1,this.ui.say("foe",Ne(we.ren.think),1.8);let a=this.t;this.ret={x:t.T.pin.x,z:t.T.pin.z};let o=await this.think();if(r!==this.token)return;await this.until(()=>this.t-a>1.3);let l=(_,T)=>{this.plan=o=_,this.club=_.shot.club,this.aim=_.shot.aim,this.path=_.path,this.landP=_.shot.club==="putter"?_.end:_.land,this.setArc(_.path),this.retSet||(this.ret=_.shot.club==="putter"?{x:_.end.x,z:_.end.z}:{x:(_.land.x+_.end.x)/2,z:(_.land.z+_.end.z)/2}),this.me.setClub(_.shot.club),this.placeGolfer(this.me,_.shot.aim),this.ui.who("foe",null,Li[_.shot.club].name),T&&this.me.react("point")};l(o,!0),this.phase="ready",this.view=o.shot.club==="putter"?0:1,this.moods("focus"),this.ui.say("foe",Ne(we.ren[o.shot.club]),1.8),ut.play("tap");let c=e.ready*this.tn.ready*(o.shot.club==="putter"?.75:1),h=c,u=t.version,f=0,d=-1,p=this.t;for(;h>0;){await this.frame();let _=this.t-p;if(p=this.t,h-=_,this.phV=h/c,this.phT=`Ren takes aim: ${Li[o.shot.club].name}`,c-h>.7&&this.me.pose.react==="point"&&this.me.react(null),this.comp<=0)break;if(t.version!==u&&(u=t.version,f<(this.diff>1?2:1)&&h>.5&&Math.random()<e.replan*(.4+this.comp/100*.6)&&(d=1.15)),d>0&&(d-=_)<=0){d=-1,f++;let T=await this.think();if(r!==this.token)return;l(T),u=t.version,h=Math.max(h,2.1),p=this.t,this.ui.say("foe",Ne(we.ren.replan),2)}}if(this.comp<=0)return this.breakdown();this.me.react(null),this.phase="swing",this.view=0,this.phT="STRIKE NOW!",this.arc.mat.uniforms.uA.value=.55;let x=o.shot.club==="putter",m=x?1.25:1.45,g=this.t;for(this.rig=this.rigSwing(),this.lineGoal=.35,ut.play("whoosh");this.t-g<m;){await this.frame();let _=(this.t-g)/m;this.phV=1-_,this.me.pose.swing=-ea(nt(_*1.25))*(x?nt(o.shot.power+.25,.3,1):nt(o.shot.power+.15))}if(this.lineGoal=0,this.arc.mat.uniforms.uA.value=.95,this.comp<=0)return this.breakdown();let y=Eh(t,i,o,this.comp,this.rattle,e.skill*this.tn.skill),b=this.comp>88&&o.shot.club==="driver"&&this.rattle===0&&y.quality>.8;b&&(this.ui.cut({who:"ren",mood:"power",text:"AZURE DRIVE!",sub:"Unrattled and dangerous",bg:"#1794d8",right:!0,d:1.3}),ut.play("spirit"),await this.wait(1.1)),await this.strike(y,{perfect:y.quality>.85,good:y.quality>.5,spirit:b,err:0,ai:!0}),r===this.token&&(this.phT="Ball in play: last chance",await this.fly(),r===this.token&&await this.after(o))}async breakdown(){this.phase="over",this.stat.broke=1,this.moods("broken","happy"),this.me.pose.swing=0,this.me.react("sad"),this.rig=this.rigFace(),this.arc.set([]),this.ui.crack(),ut.play("break"),this.trauma=.9,await this.wait(.35),this.ui.cut({who:"ren",mood:"broken",text:"COMPOSURE BREAK!",sub:Ne(we.ren.broke),bg:"#7a4dff",d:2}),ut.play("win"),await this.wait(2.3),this.over=2}async strike(t,e){let i=e.ai?"#ff4f8b":ze[this.hero].col,s=e.ai?null:we[this.hero].calls,r=this.me,a=t.club==="putter",o=r.pose.swing,l=this.ball;this.shotFrom={x:l.x,y:l.y,z:l.z},a||ut.play("whoosh");let c=0,h=a?.3:.15,u=this.t;for(;c<h;){await this.frame(),c+=this.t-u,u=this.t;let d=nt(c/h);r.pose.swing=o*(1-d*d)}r.pose.swing=0,r.update(0),ir(l,this.W,t),this.strokes++,this.arc.set([]),this.HS.noDecal(0),this.HS.noDecal(1),this.tr=[],this.phase="fly",this.acc=0,this.shot=t,this.fin=a?nt(t.power+.25,.3,1):nt(t.power+.12,.35,1),this.finT=0,this.trail.mat.uniforms.uCol2.value.set(e.spirit?i:e.perfect?"#ffd83d":"#5ff4ff"),this.trail.mat.uniforms.uW.value=e.spirit?13:8;let f=l.y+.05;if(a)ut.play("putt"),this.P.dust(l.x,f,l.z,.4);else{let d=t.power*(e.spirit?1.4:1);ut.play("hit",.6+.4*d),e.spirit&&ut.play("spirit"),this.P.impact(l.x,f,l.z,e.spirit?i:"#ffd83d",.6+d*.6),this.P.dust(l.x,f,l.z,1.2),this.hitStop(e.spirit?.16:e.perfect?.11:.06),this.trauma=Math.min(1,.25+d*.4),this.ui.flash(),this.ui.kana(da.hit,60+Math.random()*14,26,"#ffd83d"),this.lineK=1,this.lineGoal=t.power>.8?.5:.15}e.ai?e.spirit||e.good&&!a?this.ui.call(e.perfect?"CLEAN HIT!":"SOLID!",{c:"#9fe8ff",d:.95}):a||this.ui.call("SHAKY!",{c:"#ff8fb0",d:.95}):e.perfect?(this.ui.call(a?s.pure:e.spirit?ze[this.hero].drive+"!":s.perfect,{c:"#ffd83d",d:1.05}),ut.play("perfect")):e.good?this.ui.call(a?s.roll:s.good,{d:1}):this.ui.call(e.err>0?"HOOK!":"SLICE!",{c:"#ff8fb0",d:1}),!e.ai&&!a&&this.talk(e.perfect?"perfect":e.good?"good":"bad",1.6),this.rig=a?this.rigPutt():this.rigFlight()}hitStop(t){this.stop=Math.max(this.stop,t)}async fly(){await this.until(()=>this.ball.mode==="done"),this.lineGoal=0,this.scale=1}ballEvent(t,e){let i=this.ball,s=i.y;if(t==="bounce")e.surf==="sand"?(ut.play("sand"),this.P.sand(i.x,s,i.z,1.2),this.ui.kana(da.sand,58,36,"#ffd978"),this.trauma=Math.min(1,this.trauma+.35)):e.imp>1.2&&(ut.play("bounce",nt(e.imp/14,.2,1)),this.P.dust(i.x,s,i.z,nt(e.imp/14,.3,1.4))),e.first&&(this.lineGoal=0);else if(t==="splash"){let r=this.W.hole.peril;ut.play(r?.snd||"splash"),ut.play("gasp"),this.P.splash(i.x,this.W.T.level,i.z,r?.drops),this.HS.ripple(i.x,i.z),this.ui.kana(r?.kana||da.splash,58,34,r?.col||"#8fe3ff"),this.trauma=.5}else t==="tree"?(ut.play("tree"),this.P.petals(i.x,s,i.z,30,this.th.leaf),this.ui.kana(da.tree,60,34,"#ff9cc6"),this.trauma=Math.min(1,this.trauma+.3)):t==="pin"?(ut.play("pin"),this.P.impact(i.x,s,i.z,"#ffd83d",.7),this.ui.call("PIN SEEKER!",{c:"#ffd83d",d:1}),this.hitStop(.08)):t==="lip"?(ut.play("lip"),ut.play("gasp"),this.ui.call("LIP OUT!",{c:"#ff8fb0",d:1})):t==="cup"&&this.holeOut()}holeOut(){let t=this.ball,e=this.shotFrom,i=this.hc=bd({strokes:this.strokes,par:this.W.hole.par,club:this.shot.club,metres:Mt(t.x-e.x,t.z-e.z),course:this.mode==="course"}),s=i.hype,r=this.soft();this.counterCb&&(this.counterCb=null,this.ui.counter(!1)),this.cupT=0,this.tr=[],this.ui.show(!1),this.rig=this.rigCup(s),this.standBy(),ut.play("cup",s),!r&&(this.hitStop([.12,.18,.26,.34,.44][s]),this.trauma=.12+s*.07,s&&(this.lineInk=1,this.lineK=.45+s*.14,this.lineGoal=this.lineK))}soft(){return!!window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches}standBy(){let t=this.W.T.pin,e=this.shotFrom,i=this.W.T,s=Mt(e.x-t.x,e.z-t.z),r=s>.3?{x:(e.x-t.x)/s,z:(e.z-t.z)/s}:{x:-Math.sin(this.aim),z:Math.cos(this.aim)};this.cupA=r;let a=nt(s,1.7,2.3),o=this.tall?.3:0,l=t.x+r.x*a-r.z*o,c=t.z+r.z*a+r.x*o,h={x:0,z:0};i.grad(l,c,h),this.me.place(l,i.height(l,c),c,Math.atan2(-r.z,-r.x),oe(-h.x,1,-h.z).normalize())}async celebrate(){let t=this.hc,e=t.hype,i=t.over,s=this.mode==="course",r=s?"ren":this.hero,a=this.W.T.pin,o=this.W.T.height(a.x,a.z),l=this.soft(),c=[2,2.2,2.8,3.2,4][e],h=we[r];this.me.pose.swing=0,await this.wait(.05),this.over=s?i>0?1:i<0?-1:0:3,this.lineInk=0,this.me.react(i>0&&e<2?"sad":"cheer"),this.moods(i<=0||e>1?"happy":"sad",s?i<0?"angry":i>0?"happy":"calm":i<0?"shock":"smug"),this.HS.burst(e,t.c),this.P.jackpot(a.x,o+.12,a.z,e,t.c),e&&!l&&(this.ui.flash(),this.lineK=1,this.lineGoal=.2+e*.13,this.trauma=.25+e*.1),this.ui.hype(t,c),ut.fanfare(e),e?ut.play("cheer",.4+e*.17):ut.play("gasp"),await this.wait(e?.6:.45),this.lineGoal=e>2?.3:0,e>1?this.ui.cut({who:r,mood:e>2?"power":"happy",text:Ne(h.cup),sub:ze[r]?.short||"Ren",bg:ze[r]?.col||"#1794d8",right:s,low:1,d:c-.7}):this.ui.pop({who:r,mood:i>0?"sad":"happy",text:Ne(i>0?h.over:h.par),bg:ze[r]?.col||"#1794d8"},c-.5),e>2&&(await this.wait(.55),this.P.jackpot(a.x,o+.12,a.z,e-2,"#fff3b0"),e>3&&(await this.wait(.8),this.HS.burst(2,t.c),this.P.jackpot(a.x,o+.12,a.z,3,t.c))),await this.wait(c-.5-(e>2?.55:0)-(e>3?.8:0)),this.lineGoal=0}async after(t){let e=this.W,i=this.ball,s=e.hole,r=this.mode==="course",a=this.shotFrom,o=this.shot.club,l=_d(e,a,i,o,t);this.phase="after";let c=Mt(i.x-a.x,i.z-a.z),h=Qi(e,i);if(o==="driver"&&(this.stat.best=Math.max(this.stat.best,c)),r&&(this.hurt(-l.d),this.phT=""),l.tag==="cup")return this.celebrate();let u=l.tag==="water"||l.tag==="ob",f=l.d>0,d=s.peril,p={water:[d?.call||"SPLASH!",d?.col||"#8fe3ff","+1 penalty"],ob:["OUT OF BOUNDS","#ff8fb0","+1 penalty"],sand:["BUNKERED!","#ffd978"],jungle:["SWALLOWED!","#ff9cc6"],tree:["TIMBER!","#ff9cc6"],pin:["PINPOINT!","#ffd83d",er(h)+" ft to the pin"],green:["ON THE GREEN!","#9bffb8"],fairway:[`${Ji(c)} YARDS!`,"#fff","Fairway"],rough:["IN THE ROUGH","#c9f29a"],short:["SHORT...","#fff"],missputt:["MISSED!","#ff8fb0",er(h)+" ft left"],lipout:["SO CLOSE!","#ff8fb0"]}[l.tag];if(this.ui.call(p[0],{c:p[1],sub:p[2],d:1.5}),this.moods(f?"happy":u?"shock":"sad",f?r?"angry":"calm":"happy"),this.me.react(f?"cheer":"sad"),f?ut.play("cheer",.55):u||ut.play("gasp"),r?f?this.ui.say("foe",Ne(we.ren.good)):(this.ui.say("foe",Ne(we.ren.bad)),this.ui.say("me",Ne(we.spirit.bad))):(this.ui.say("foe",Ne(f?we.spirit.good:we.spirit.bad)),this.talk(f?"land":"miss"),this.gain({pin:22,green:14,fairway:10}[l.tag]||4)),await this.wait(1.7),u?(this.strokes++,this.stat.penal++,this.ball=gn(a.x,e.T.height(a.x,a.z),a.z)):this.ball=gn(i.x,e.T.height(i.x,i.z),i.z),r&&this.comp<=0)return this.breakdown();!r&&this.strokes>=s.par+4&&(this.over=4,this.ui.call("PICK UP",{c:"#ff8fb0",d:1.5,sub:"The Course keeps this one"}),ut.play("lose"),await this.wait(1.6))}async holeResult(t){let e=_i[t],i=this.mode==="course",s=this.strokes+(this.over===1&&this.ball.result!=="cup"?1:0),r=s-e.par,a=this.over===2,o=this.rec[t]={strokes:s,broke:a,over:this.over===1&&this.ball.result!=="cup",win:i?a||this.over===1?1:r<0?-1:0:0},l,c,h,u;if(i)l=o.win>0?"Course wins!":o.win<0?"Ren wins":"Halved",c=o.win<0?"ren":"spirit",h=o.win<0?"happy":o.win>0?"power":"calm",u=o.win>0?a?"Ren sat down in the grass and refused to get up.":`"${Ne(we.spirit.win)}"`:o.win<0?'Ren tips the visor. "Nice try, grass."':"Par. Nobody bends today.";else{l=Vh(s,e.par).replace(/^DOUBLE$/,"DOUBLE BOGEY"),c=this.hero,h=r<0?"happy":r===0?"calm":"sad";let g=we[this.hero].hole;u=r<0?g.under(Ne(we.spirit.lose)):r===0?g.par():g.over(Ne(we.spirit.win)),this.over===4&&(o.strokes=e.par+4)}this.paused=!0,this.canResume=!1;let f=t===_i.length-1,d=_i[t+1],p=this.rec.reduce((g,y,b)=>g+y.strokes-_i[b].par,0),x=this.rec.reduce((g,y)=>g+y.win,0),m=[i?x?`${x>0?"Course":"Ren"} leads by ${Math.abs(x)}`:"All square":`${lr(p)} thru ${t+1}`,d?`Next: ${d.name}, par ${d.par}`:`Course par ${Jf}`];return new Promise(g=>{let y=b=>{this.paused=!1,this.ui.closeScreen(),ut.play("tap"),g(b)};this.ui.result({who:c,mood:h,form:this.form,head:l,quote:u,stats:m,card:this.ui.card(_i,this.rec,this.mode,t),btns:[["again","Replay hole"],["next",f?"Final results":"Next hole",1]]}),this.ui.bind({next:()=>y("next"),again:()=>{this.rec.length=t,y("again")}})})}finalResult(){let t=this.mode==="course",e=this.rec,i=this.stat;this.playing=!1,this.state="final";let s,r,a,o,l,c=[];if(t){let h=e.filter(f=>f.win>0).length,u=e.filter(f=>f.win<0).length;l=id(h,u),s=h>u?"The Course prevails!":h===u?"All square":"Ren conquers you",r=h>=u?"spirit":"ren",a=h>u?"power":h===u?"calm":"happy",o=h>u?"Every blade of grass is laughing.":h===u?"The turf nods. Ren nods back.":"A pin flag, a grin, and a long walk home for the grass.",(this.best.course==null||h>this.best.course)&&(this.best.course=h,c.push("New best!")),c.push(`Powers cast: ${i.casts}`,`Perfect timings: ${i.timed}`,`Breakdowns: ${e.filter(f=>f.broke).length}`)}else{let h=e.reduce((f,d,p)=>f+d.strokes-_i[p].par,0);l=ed(h),s=`Round: ${lr(h)}`,r=this.hero,a=h<0?"happy":h<=3?"calm":"sad";let u=we[this.hero].round;o=h<0?u.under:h<=3?u.even:u.over,(this.best.golfer==null||h<this.best.golfer)&&(this.best.golfer=h,c.push("New best!")),c.push(`Longest drive: ${Ji(i.best)}y`,`Perfect strikes: ${i.perfect}`,`Counters: ${i.counters}`,`Penalties: ${i.penal}`)}jn.set("fs-best9",this.best),ut.play(l<"C"||l==="S"?"win":"lose"),(l<"C"||l==="S")&&ut.play("cheer"),this.me.react(r==="spirit"?"sad":"cheer"),this.rig=this.rigFace(),this.ui.result({who:r,mood:a,form:this.form,head:s,quote:o,stats:[`Rank ${l}`,`${ws[this.diff].name}`,...c],card:this.ui.card(_i,e,this.mode,-1),btns:[["title","Title"],["swap",t?"Play as Golfer":"Play as Course"],["again","Play again",1]]}),this.ui.bind({title:()=>this.toTitle(),again:()=>this.begin(this.mode),swap:()=>this.begin(t?"golfer":"course")})}get tall(){return this.W2<this.H2*.8}safe(t,e=.9){let i=this.W.T;return t.y=Math.max(t.y,Math.max(i.height(t.x,t.z),i.level)+e),t}clearOf(t,e,i,s){for(let r=i;r>2.4;r-=.7){let a=t.x-e.x*r,o=t.z-e.z*r,l=this.W.treesNear(a,o),c=!0;if(l)for(let h of l)Mt(a-h.x,o-h.z)<h.R*.95&&t.y+s>h.y+h.cy-h.ch-.6&&(c=!1);if(c)return r}return 2.4}scout(t,e,i){let s=Mt(i.x-t.x,i.z-t.z),r=nt(s*.42,9,this.tall?62:50),a=nt(s*.24,5,36),o=Math.max(this.W.T.height(i.x,i.z),this.W.T.level);return{p:this.safe(oe(i.x-e.x*r,o+a,i.z-e.z*r),4),l:oe(i.x+e.x*6,o-(this.tall?4:1),i.z+e.z*6),f:this.tall?62:50,k:3.6}}rigScout(){let{x:t,z:e,a:i,D:s}=this.sc,r=this.club==="putter",a=r?nt(s*.8,3.6,13):this.tall?nt(s*.42,10,66):nt(s*.36,9,56),o=a*(r?.85:.8),l=Math.max(this.W.T.height(t,e),this.W.T.level),c=this.tall?.1:.05;return{p:this.safe(oe(t-i.x*a,l+o,e-i.z*a),r?2:4),l:oe(t,l-a*c,e),f:this.tall?60:48,k:4.5}}rigAddress(t){return()=>{let e=this.ball,i={x:Math.sin(this.aim),z:-Math.cos(this.aim)},s=this.club==="putter",r=t?99:9;if(t=!1,this.view&&this.sc)return this.hold?{p:this.cp,l:this.cl,f:this.fov,k:1}:this.rigScout();let a=this.tall,o=s?a?4.6:3.5:a?6.4:5.2,l=s?a?2.3:1.75:a?2.7:2.15,c=this.clearOf(e,i,o,l),h=-i.z,u=i.x,f=s?.35:a?.1:.75,d=Qi(this.W,e),p=s?Math.min(d*.55,6):22;return{p:this.safe(oe(e.x-i.x*c+h*f,e.y+l,e.z-i.z*c+u*f)),l:oe(e.x+i.x*p+h*f*.3,s?e.y+(a?-.3:.05):Math.max(e.y-.9,At(e.y,this.W.T.height(e.x+i.x*p,e.z+i.z*p),.35))+(a?.1:.9),e.z+i.z*p+u*f*.3),f:a?62:50,k:r}}}rigRen(t){let e=0;return i=>{e+=i;let s=t?99:4;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=this.club==="putter"&&this.phase!=="read";if(this.view&&this.plan)return this.scout(r,a,this.landP);if(this.phase==="read"){let d=Math.atan2(this.W.T.pin.x-r.x,-(this.W.T.pin.z-r.z));a.x=Math.sin(d),a.z=-Math.cos(d)}let l=-a.z,c=a.x,h=this.tall,u=this.clearOf(r,a,o?h?5.2:4.4:h?7:6,2.5),f=1.1+Math.sin(e*.3)*.4;return{p:this.safe(oe(r.x-a.x*u+l*f,r.y+(o?2.7:2.6),r.z-a.z*u+c*f)),l:oe(r.x+a.x*(o?3.4:12),r.y+(o?.1:.8),r.z+a.z*(o?3.4:12)),f:h?62:50,k:s}}}rigSwing(){let t=!0,e=0;return i=>{e+=i;let s=t?99:5;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=-a.z,l=a.x,c=3.3-e*.45,h=this.tall;return this.view?this.scout(r,a,this.landP):{p:this.safe(oe(r.x+o*c*.72+a.x*c*.8,r.y+.75,r.z+l*c*.72+a.z*c*.8),.4),l:oe(r.x-o*.55,r.y+(h?1.75:1.3),r.z-l*.55),f:h?60:46,k:s}}}rigFlight(){let t={...this.shotFrom},e={x:Math.sin(this.shot.aim),z:-Math.cos(this.shot.aim)},i=0,s=this.mode==="course";return r=>{i+=r;let a=this.ball,o=Mt(a.vx,a.vz);if(o>4&&(e.x=js(e.x,a.vx/o,1.6,r),e.z=js(e.z,a.vz/o,1.6,r)),i<.42&&!s)return{p:this.safe(oe(t.x-e.x*5.4-e.z*.7,t.y+1.7,t.z-e.z*5.4+e.x*.7)),l:oe(a.x,a.y,a.z),f:58,k:12};let l=a.mode!=="air",c=l?6:11,h=l?2.8:nt(4-a.vy*.12,1.5,7),u={p:this.safe(oe(a.x-e.x*c,a.y+h,a.z-e.z*c),1.4),l:oe(a.x+e.x*(l?1:7),a.y-(l?0:.8),a.z+e.z*(l?1:7)),f:this.tall?64:56,k:s?99:5.5};return s=!1,u}}rigPutt(){let t={x:Math.sin(this.aim),z:-Math.cos(this.aim)},e=this.mode==="course";return()=>{let i=this.ball,s=this.W.T.pin,r=Qi(this.W,i),a=he(3.5,.6,r),o=e?99:3.2;e=!1;let l={p:this.safe(oe(i.x-t.x*At(3.4,2.1,a)-t.z*1.25,i.y+At(1.9,1.15,a),i.z-t.z*At(3.4,2.1,a)+t.x*1.25),.6),l:oe(At(i.x,s.x,.45),i.y,At(i.z,s.z,.45)),f:this.tall?60:50,k:o};return r<1&&Mt(i.vx,i.vz)<2.2&&this.phase==="fly"?this.scale=.5:this.counterCb||(this.scale=1),l}}rigCup(t){let e=0,i=[.2,.26,.34,.42,.52][t];return s=>{e+=s;let r=this.W.T.pin,a=this.W.T.height(r.x,r.z),o=this.cupA,l=this.tall,c=nt(e/i),h=(f,d,p)=>{let x=Math.cos(p),m=Math.sin(p);return this.safe(oe(r.x-(o.x*x-o.z*m)*f,a+d,r.z-(o.x*m+o.z*x)*f),.35)};if(c<1)return{p:h(At(1.9,1.35,ea(c)),At(1.15,.8,ea(c)),.5),l:oe(r.x,a+.02,r.z),f:l?52:40,k:99};let u=e-i;return{p:h((l?4.3:3.7)+u*.12,(l?1.75:1.35)+u*.05,.5+u*.05),l:oe(r.x+o.x*.5,a+(l?1.3:.98),r.z+o.z*.5),f:l?58:50,k:7}}}rigFace(){let t=0,e=!0;return i=>{t+=i;let s=this.me.root.position,r=Math.PI-(this.aim||0)-1.9+t*.12,a=this.tall?3.6:2.9,o=e?99:3;return e=!1,{p:this.safe(oe(s.x+Math.sin(r)*a,s.y+1.3,s.z+Math.cos(r)*a),.5),l:oe(s.x,s.y+1.05,s.z),f:48,k:o}}}update(t){if(ut.tick(),this.paused||!this.W){this.idleDt=t;return}let e=t;this.stop>0?(this.stop-=t,e=t*.04):e=t*this.scale,this.t+=e;let i=this.W,s=this.ball;if(this.phase==="aim"){let r=(this.nud||0)+(this.keys.arrowright?1:0)-(this.keys.arrowleft?1:0);r&&!this.g.phase&&this.mode==="golfer"&&(this.aim+=r*e*(this.club==="putter"?.1:.24)*(this.keys.shift?.3:1),this.dirty=!0);let a=(this.keys.arrowup?1:0)-(this.keys.arrowdown?1:0);a&&!this.g.phase&&this.mode==="golfer"&&this.moreRange(a*e*(this.keys.shift?.07:.24)),this.dragTick(t)}if(this.mode==="course"&&this.playing){let r=(this.keys.d||this.keys.arrowright?1:0)-(this.keys.a||this.keys.arrowleft?1:0);if(r&&this.flowDir){let a=Math.atan2(this.flowDir.x,-this.flowDir.z)+r*e*2.6;this.flowDir={x:Math.sin(a),z:-Math.cos(a)},this.flowSet=!0}}if(this.gaugeTick(e),this.tickWaits(e),this.cupT!=null&&(this.cupT+=e),this.phase==="fly"&&s.mode!=="done"){this.acc+=e;let r=0;for(;this.acc>=Qe&&s.mode!=="done"&&r++<24;)this.acc-=Qe,bs(s,i,(a,o)=>this.ballEvent(a,o)),(r%2===0||s.mode==="done")&&this.tr.push(s.x,s.y+.05,s.z);this.tr.length>270&&this.tr.splice(0,this.tr.length-270),this.trail.set(this.tr),this.finT+=e}if(this.phase==="fly"){let r=nt(this.finT/(this.shot.club==="putter"?.5:.42));this.me.pose.swing=this.fin*ea(r),this.finT>1.7&&this.me.pose.react==null&&this.shot.club!=="putter"&&(this.me.pose.swing=this.fin)}if(this.playing&&this.phase&&this.phase!=="intro"){let r=i.wind.x;i.update(e),(this.mode==="golfer"?this.phase==="aim"||this.phase==="fly":["read","ready","swing","fly","after"].includes(this.phase))&&this.sp.update(this.mode==="golfer"&&this.phase==="aim"&&this.g.phase?0:e),this.mode==="course"&&i.rainT>0&&this.phase!=="over"&&(this.comp=nt(this.comp-.35*e,0,100)),s.mode!=="roll"&&s.mode!=="air"&&s.result!=="water"&&(s.y=s.result==="cup"?i.T.height(s.x,s.z)-.12:i.T.height(s.x,s.z))}else i.update(e*1e-4);if(this.mode==="golfer"&&this.phase==="aim"){i.version!==this.wv&&(this.wv=i.version,(this.diff===0||i.bunkers.length+i.patches.length)&&(this.dirty=!0));let r=i.bunkers.some(a=>a.grow<1)||i.tilt.x!==this._tx;this._tx=i.tilt.x,(this.dirty||r)&&!this.g.phase&&(this.dirty=!1,this.preview(),this.placeGolfer(this.me,this.aim))}if(this.mode==="course"&&this.playing)if(["ready","swing"].includes(this.phase)&&this.landP?this.HS.decal(0,this.landP.x,this.landP.z,this.club==="putter"?.55:4,"#ffffff",.95,0):this.HS.noDecal(0),this.ret&&["read","ready","swing","fly"].includes(this.phase)){let o=this.club==="putter"?1.3:6;if(this.HS.decal(1,this.ret.x,this.ret.z,o,"#ff4fd8",1,1),this.flowDir){let l=[],c=o*2.2;for(let h=0;h<=14;h++){let u=h/14,f=this.ret.x+this.flowDir.x*c*(.35+u),d=this.ret.z+this.flowDir.z*c*(.35+u);l.push(f,i.T.height(f,d)+.25+Math.sin(u*3.14)*c*.08,d)}this.flow.set(l)}}else this.HS.noDecal(1),this.flow.set([]);this.HS.tu.uGrid.value=js(this.HS.tu.uGrid.value,this.playing&&!this.hc&&(this.club==="putter"&&this.phase!=="after"||this.mode==="course"&&this.warpOk())?1:0,5,e);for(let r in this.golfers)(this.golfers[r].root.visible||this.golfers[r]===this.me)&&this.golfers[r].update(e);this.bolt>0?(this.bolt-=e*1.6,te.uFlash.value=this.bolt>.75||this.bolt>.35&&this.bolt<.5?.8*this.bolt:0):(te.uFlash.value=0,i.rainT>0&&Math.random()<e*.16&&(this.bolt=.8,ut.play("thunder"))),ut.weather(Mt(i.wind.x,i.wind.z),i.rain),this.P.update(e,this.cam,i.wind),this.phase==="fly"&&s.mode==="air"&&Math.random()<e*40&&this.P.add({x:s.x,y:s.y,z:s.z,g:-1,size:.06,grow:.1,life:.5,shape:"star",color:this.trail.mat.uniforms.uCol2.value.getHex(),spin:5}),this.camera(t),this.playing&&this.phase&&this.refreshHud()}camera(t){if(!this.rig)return;let e=this.rig(t),i=1-Math.exp(-e.k*t);e.k>=99?(this.cp.copy(e.p),this.cl.copy(e.l),this.fov=e.f):(this.cp.lerp(e.p,i),this.cl.lerp(e.l,Math.min(1,i*1.25)),this.fov=At(this.fov,e.f,i)),this.playing&&this.safe(this.cp,.35),this.trauma=Math.max(0,this.trauma-t*1.5),this.shT+=t*30;let s=this.trauma**2,r=this.cam;r.position.copy(this.cp),r.fov=this.fov,r.up.set(0,1,0),r.lookAt(this.cl),this._look=(this._look||oe()).copy(this.cl).sub(this.cp).normalize(),r.rotateZ(.05*s*Math.sin(this.shT*1.1)),r.rotateX(.018*s*Math.sin(this.shT*2.3)),r.rotateY(.018*s*Math.sin(this.shT*1.7));let a=this.playing?(this.tall?.105:this.H2<540?.05:.045)*this.H2:0;a?r.setViewOffset(this.W2,this.H2,0,a,this.W2,this.H2):r.clearViewOffset(),r.updateProjectionMatrix(),r.updateMatrixWorld()}render(){if(!this.HS)return;let t=this.ball,e=this.cam;te.uPx.value=2*Math.tan(e.fov*Math.PI/360)/this.H2;let i=Mt(e.position.x-t.x,e.position.y-t.y,e.position.z-t.z),s=Math.max(.055,i*te.uPx.value*(this.phase==="fly"?5.6:4.2));this.ballMesh.scale.setScalar(s),this.ballMesh.position.set(t.x,t.y+s*.95,t.z);let r=t.mode==="done"&&t.result==="cup";if(r){let h=this.cupT,u=Math.max(0,1-h*3.5)*.09,f=.075;this.ballMesh.scale.setScalar(f),this.ballMesh.position.set(t.x+Math.cos(h*34)*u,this.W.T.height(t.x,t.z)+f*.9-h*.5,t.z+Math.sin(h*34)*u)}this.ballMesh.visible=!(t.mode==="done"&&(t.result==="water"||r&&this.cupT>.34));let a=this.W.T.height(t.x,t.z),o=t.y-a;this.ballSh.visible=this.ballMesh.visible&&!r&&a>this.W.T.level-.1,this.ballSh.position.set(t.x,a+.03,t.z),this.ballSh.scale.setScalar(s*(1.15+Math.min(o,30)*.03));let l=Mt(e.position.x-this.W.T.pin.x,e.position.z-this.W.T.pin.z);this.HS.beacon.material.uniforms.uA.value=this.playing?he(10,40,l):0;let c=nt(l*.02,.66,3.2);if(this.me&&this.playing){let h=this.me.root.position;this.me.root.visible=Mt(h.x-e.position.x,h.z-e.position.z)>1.75}this.HS.pole.scale.set(c,c,c),this.HS.pole.visible=!(this.ball.result==="cup"&&this.ball.mode==="done"),this.HS.update(this.paused?this.pt=(this.pt||this.t)+.016:this.pt=this.t,e),this.r.render(this.scene,e),this.speedLines()}speedLines(){let t=this.lctx,e=this.lines.width,i=this.lines.height;if(this.lineK=At(this.lineK,this.paused?0:this.lineGoal,.12),this.lineK<.02){this._ld&&t.clearRect(0,0,e,i),this._ld=0;return}this._ld=1,t.clearRect(0,0,e,i);let s=this.lineInk||this.hc&&this.phase==="after"?this.toScreen({...this.W.T.pin,y:this.W.T.height(this.W.T.pin.x,this.W.T.pin.z)}):null,r=s?s.x:e/2,a=s?s.y:i*.45,o=Mt(e,i)*.6,l=this.lineInk,c=Math.round((l?84:54)*Math.min(1,this.lineK*1.3));t.fillStyle=l?"#1d1233":"#fff",t.globalAlpha=Math.min(l?.95:.85,this.lineK*1.1),t.beginPath();for(let h=0;h<c;h++){let u=Math.random()*6.283,f=o*((l?.44:.62)+Math.random()*.3),d=.004+Math.random()*.012;t.moveTo(r+Math.cos(u)*f,a+Math.sin(u)*f),t.lineTo(r+Math.cos(u-d)*o*1.4,a+Math.sin(u-d)*o*1.4),t.lineTo(r+Math.cos(u+d)*o*1.4,a+Math.sin(u+d)*o*1.4)}t.fill(),t.globalAlpha=1}},Mv=n=>{let t=new Array(n.length);for(let e=0;e<n.length;e+=3)t[e]=n[e],t[e+1]=n[e+1]+.12,t[e+2]=n[e+2];return t};var Jd=document.getElementById("ui"),Ts=document.createElement("div");Ts.id="load";Ts.className="scr";Ts.textContent="Waking the course...";Jd.append(Ts);var Sv=()=>{try{let n=new Gl(document.getElementById("gl"),document.getElementById("lines"),Jd);window.__game=n,window.__audio=ut,n.ui.sound(ut.muted),n.start(),Ts.classList.add("off"),setTimeout(()=>Ts.remove(),500)}catch(n){Ts.textContent="This game needs WebGL 2. Try a current browser.",console.error(n)}};requestAnimationFrame(()=>setTimeout(Sv,30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
