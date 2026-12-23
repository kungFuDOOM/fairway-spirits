(()=>{var Tu=0,_c=1,Eu=2;var zr=1,Au=2,Zs=3,ln=0,Ve=1,pe=2,fs=0,Vn=1,Wn=2,Mc=3,bc=4,Ru=5;var ds=100,Cu=101,Pu=102,Iu=103,Lu=104,Du=200,Nu=201,Uu=202,ku=203,Sc=204,wc=205,Fu=206,Ou=207,zu=208,Bu=209,Hu=210,Gu=211,Vu=212,Wu=213,qu=214,Ba=0,Ha=1,Ga=2,Bs=3,Va=4,Wa=5,qa=6,$a=7,Tc=0,$u=1,Xu=2,cn=0,Ec=1,Ac=2,Rc=3,Cc=4,Pc=5,Ic=6,Lc=7;var Dc=300,Tn=301,qn=302,Br=303,Hr=304,Hs=1e3,tn=1001,Xa=1002,Pe=1003,Eo=1004;var Nc=1005;var He=1006,Yu=1007;var ps=1008;var Ei=1009,Uc=1010,kc=1011,Js=1012,Ao=1013,Xi=1014,Ai=1015,Ri=1016,Ro=1017,Co=1018,ms=1020,Fc=35902,Oc=35899,zc=1021,Bc=1022,Ci=1023,nn=1026,hn=1027,Po=1028,Io=1029,$n=1030,Lo=1031;var Do=1033,Gr=33776,Vr=33777,Wr=33778,qr=33779,No=35840,Uo=35841,ko=35842,Fo=35843,Oo=36196,zo=37492,Bo=37496,Ho=37488,Go=37489,$r=37490,Vo=37491,Wo=37808,qo=37809,$o=37810,Xo=37811,Yo=37812,Zo=37813,Jo=37814,Ko=37815,Qo=37816,jo=37817,tl=37818,el=37819,il=37820,nl=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,Xr=36285,cl=36286;var vr=2300,Ya=2301,Oa=2302,pc=2303,mc=2400,gc=2401,xc=2402;var Zu=3200;var Hc=0,Ju=1,En="",_i="srgb",as="srgb-linear",yr="linear",ue="srgb";var za=7680,Gc=7681;var Vc=517;var Ku=519,Qu=512,ju=513,tf=514,Wc=515,ef=516,nf=517,qc=518,$c=519,sf=35044,Xc=35048;var Yc="300 es",ki=2e3,_r=2001;function Dd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rf(){let s=Mr("canvas");return s.style.display="block",s}var Jh={},Gs=null;function Zc(...s){let t="THREE."+s.shift();Gs?Gs("log",t,...s):console.log(t,...s)}function af(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Dt(...s){s=af(s);let t="THREE."+s.shift();if(Gs)Gs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function kt(...s){s=af(s);let t="THREE."+s.shift();if(Gs)Gs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function en(...s){let t=s.join(" ");t in Jh||(Jh[t]=!0,Dt(...s))}function of(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lf={[Ba]:Ba,[Ga]:qa,[Va]:Va,[Bs]:Wa,[Ha]:Ha,[qa]:Ga,[$a]:$a,[Wa]:Bs},sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,Za=180/Math.PI;function Yr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function kd(s,t){return(s%t+t)%t}function Vl(s,t,e){return(1-e)*s+e*t}function hl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Jc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Od(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ih=class ih{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var vt=ih,Ze=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var D=nh,Wl=new D,Kh=new Ze,sh=class sh{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=n[0],m=n[3],g=n[6],y=n[1],E=n[4],_=n[7],T=n[2],M=n[5],x=n[8];return r[0]=a*v+o*y+l*T,r[3]=a*m+o*E+l*M,r[6]=a*g+o*_+l*x,r[1]=c*v+h*y+u*T,r[4]=c*m+h*E+u*M,r[7]=c*g+h*_+u*x,r[2]=f*v+d*y+p*T,r[5]=f*m+d*E+p*M,r[8]=f*g+d*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=f*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return en("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return en("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return en("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sh.prototype.isMatrix3=!0;var Bt=sh,ql=new Bt,Qh=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let s={enabled:!0,workingColorSpace:as,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=Sn(n.r),n.g=Sn(n.g),n.b=Sn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=zs(n.r),n.g=zs(n.g),n.b=zs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===En?yr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[as]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),s}var ee=zd();function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ts===void 0&&(Ts=Mr("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Ts}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sn(e[i]/255)*255):e[i]=Sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bd=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Yr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push($l(n[a].image)):r.push($l(n[a]))}else r=$l(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Hd=0,Xl=new D,fi=class s extends sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=tn,n=tn,r=He,a=ps,o=Ci,l=Ei,c=s.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Yr(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Dc;fi.DEFAULT_ANISOTROPY=1;var rh=class rh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(d+1)/2,T=(g+1)/2,M=(h+f)/4,x=(u+v)/4,w=(p+m)/4;return E>_&&E>T?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=M/i,r=x/i):_>T?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=M/n,r=w/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=w/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rh.prototype.isVector4=!0;var re=rh,Ka=class extends sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},br=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var To=class To{constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,m)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new To().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Vd)}lookAt(t,e,i){let n=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Ln.crossVectors(i,vi),Ln.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Ln.crossVectors(i,vi)),Ln.normalize(),fa.crossVectors(vi,Ln),n[0]=Ln.x,n[4]=fa.x,n[8]=vi.x,n[1]=Ln.y,n[5]=fa.y,n[9]=vi.y,n[2]=Ln.z,n[6]=fa.z,n[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],y=i[3],E=i[7],_=i[11],T=i[15],M=n[0],x=n[4],w=n[8],R=n[12],A=n[1],P=n[5],N=n[9],L=n[13],F=n[2],H=n[6],$=n[10],G=n[14],j=n[3],W=n[7],tt=n[11],dt=n[15];return r[0]=a*M+o*A+l*F+c*j,r[4]=a*x+o*P+l*H+c*W,r[8]=a*w+o*N+l*$+c*tt,r[12]=a*R+o*L+l*G+c*dt,r[1]=h*M+u*A+f*F+d*j,r[5]=h*x+u*P+f*H+d*W,r[9]=h*w+u*N+f*$+d*tt,r[13]=h*R+u*L+f*G+d*dt,r[2]=p*M+v*A+m*F+g*j,r[6]=p*x+v*P+m*H+g*W,r[10]=p*w+v*N+m*$+g*tt,r[14]=p*R+v*L+m*G+g*dt,r[3]=y*M+E*A+_*F+T*j,r[7]=y*x+E*P+_*H+T*W,r[11]=y*w+E*N+_*$+T*tt,r[15]=y*R+E*L+_*G+T*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*d-c*f,E=o*d-c*u,_=o*f-l*u,T=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return e*(v*y-m*E+g*_)-i*(p*y-m*T+g*M)+n*(p*E-v*T+g*x)-r*(p*_-v*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-i*a,E=e*l-n*a,_=e*c-r*a,T=i*l-n*o,M=i*c-r*o,x=n*c-r*l,w=h*v-u*p,R=h*m-f*p,A=h*g-d*p,P=u*m-f*v,N=u*g-d*v,L=f*g-d*m,F=y*L-E*N+_*P+T*A-M*R+x*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/F;return t[0]=(o*L-l*N+c*P)*H,t[1]=(n*N-i*L-r*P)*H,t[2]=(v*x-m*M+g*T)*H,t[3]=(f*M-u*x-d*T)*H,t[4]=(l*A-a*L-c*R)*H,t[5]=(e*L-n*A+r*R)*H,t[6]=(m*_-p*x-g*E)*H,t[7]=(h*x-f*_+d*E)*H,t[8]=(a*N-o*A+c*w)*H,t[9]=(i*A-e*N-r*w)*H,t[10]=(p*M-v*_+g*y)*H,t[11]=(u*_-h*M-d*y)*H,t[12]=(o*R-a*P-l*w)*H,t[13]=(e*P-i*R+n*w)*H,t[14]=(v*E-p*T-m*y)*H,t[15]=(h*T-u*E+f*y)*H,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,y=l*c,E=l*h,_=l*u,T=i.x,M=i.y,x=i.z;return n[0]=(1-(v+g))*T,n[1]=(d+_)*T,n[2]=(p-E)*T,n[3]=0,n[4]=(d-_)*M,n[5]=(1-(f+g))*M,n[6]=(m+y)*M,n[7]=0,n[8]=(p+E)*x,n[9]=(m-y)*x,n[10]=(1-(f+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Es.set(n[0],n[1],n[2]).length(),o=Es.set(n[4],n[5],n[6]).length(),l=Es.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Gi.copy(this);let c=1/a,h=1/o,u=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,e.setFromRotationMatrix(Gi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===ki)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_r)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===ki)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===_r)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};To.prototype.isMatrix4=!0;var ce=To,Es=new D,Gi=new ce,Gd=new D(0,0,0),Vd=new D(1,1,1),Ln=new D,fa=new D,vi=new D,tu=new ce,eu=new Ze,rn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,iu=new D,As=new Ze,xn=new ce,da=new D,hr=new D,qd=new D,$d=new Ze,nu=new D(1,0,0),su=new D(0,1,0),ru=new D(0,0,1),au={type:"added"},Xd={type:"removed"},Rs={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,Jl=!0,an=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new rn,i=new Ze,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new Bt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?da.copy(t):da.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(hr,da,this.up):xn.lookAt(da,hr,this.up),this.quaternion.setFromRotationMatrix(xn),n&&(xn.extractRotation(n.matrixWorld),As.setFromRotationMatrix(xn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(au),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(au),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,$d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return en('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){en('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return en('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){en('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};an.DEFAULT_UP=new D(0,1,0);var Le=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},es={h:0,s:0,l:0};function Kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=kd(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=_i){function i(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_i){let i=cf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return ee.workingToColorSpace(ri.copy(this),t),Math.round(Kt(ri.r*255,0,255))*65536+Math.round(Kt(ri.g*255,0,255))*256+Math.round(Kt(ri.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=_i){ee.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==_i?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(es),Vi.s===0&&(Vi.h=es.h),es.s===0&&(es.h=Vi.h);let i=Vl(Vi.h,es.h,e),n=Vl(Vi.s,es.s,e),r=Vl(Vi.l,es.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new $t;$t.NAMES=cf;var wr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new D,vn=new D,Ql=new D,yn=new D,Cs=new D,Ps=new D,ou=new D,jl=new D,tc=new D,ec=new D,ic=new re,nc=new re,sc=new re,Tr=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Wi.subVectors(n,e),vn.subVectors(i,e),Ql.subVectors(t,e);let a=Wi.dot(Wi),o=Wi.dot(vn),l=Wi.dot(Ql),c=vn.dot(vn),h=vn.dot(Ql),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ic.setScalar(0),nc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),vn.subVectors(t,e),Wi.cross(vn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Wi.cross(vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Cs.subVectors(n,i),Ps.subVectors(r,i),jl.subVectors(t,i);let l=Cs.dot(jl),c=Ps.dot(jl);if(l<=0&&c<=0)return e.copy(i);tc.subVectors(t,n);let h=Cs.dot(tc),u=Ps.dot(tc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Cs,a);ec.subVectors(t,r);let d=Cs.dot(ec),p=Ps.dot(ec);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Ps,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ou.subVectors(r,n),o=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(ou,o);let g=1/(m+v+f);return a=v*g,o=f*g,e.copy(i).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},on=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),ma.subVectors(this.max,ur),Is.subVectors(t.a,ur),Ls.subVectors(t.b,ur),Ds.subVectors(t.c,ur),!rc(Zd,Is,Ls,Ds,ma)))return!1;Dn.subVectors(Ls,Is),Nn.subVectors(Ds,Ls),is.subVectors(Is,Ds);let e=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-is.z,is.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,is.z,0,-is.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-is.y,is.x,0];return rc(e,Is,Ls,Ds,ma)?(ga.crossVectors(Dn,Nn),e=[ga.x,ga.y,ga.z],rc(e,Is,Ls,Ds,ma)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new D,new D,new D,new D,new D,new D,new D,new D],qi=new D,pa=new on,Is=new D,Ls=new D,Ds=new D,Dn=new D,Nn=new D,is=new D,ur=new D,ma=new D,ga=new D,ns=new D,Zd=[1,0,0,0,1,0,0,0,1];function rc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){ns.fromArray(s,r);let o=n.x*Math.abs(ns.x)+n.y*Math.abs(ns.y)+n.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=i.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new D,xa=new vt,Jd=0,ve=class extends sn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sf,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)xa.fromBufferAttribute(this,e),xa.applyMatrix3(t),this.setXY(e,xa.x,xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Od(t,this.array)}};var Er=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ar=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var zt=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kd=new on,fr=new D,ac=new D,kn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kd.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);let e=fr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(fr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(ac)),this.expandByPoint(fr.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qd=0,Ui=new ce,oc=new an,Ns=new D,yi=new on,dr=new on,Qi=new D,va=new D,ya=new D,Ee=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dd(t)?Ar:Er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Bt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(va.addVectors(this.boundingBox.min,yi.min),ya.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(va),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(va.addVectors(yi.min,dr.min),ya.addVectors(yi.max,dr.max),yi.expandByPoint(va),yi.expandByPoint(ya)):(yi.expandByPoint(dr.min),yi.expandByPoint(dr.max))}yi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Qi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qi.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),Qi.add(Ns)),n=Math.max(n,i.distanceToSquared(Qi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let h=new D,u=new D,f=new D,d=new vt,p=new vt,v=new vt,m=new D,g=new D;function y(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),o[R].add(m),o[A].add(m),o[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,A=E.length;R<A;++R){let P=E[R],N=P.start,L=P.count;for(let F=N,H=Math.min(t.count,N+L);F<H;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new D,T=new D,M=new D,x=new D;function w(R){M.fromBufferAttribute(n,R),x.copy(M);let A=o[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),T.crossVectors(x,A);let N=T.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,N)}for(let R=0,A=i.count;R<A;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qi.fromBufferAttribute(t,e),Qi.normalize(),t.setXYZ(e,Qi.x,Qi.y,Qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new ve(f,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new D,jd=new D,tp=new Bt,$i=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=lc.subVectors(i,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(lc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tp.getNormalMatrix(t),n=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ep=0,os=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=Vn,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=wc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mn=new D,cc=new D,_a=new D,Ma=new D,ja=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){cc.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_a),o=Ma.dot(this.direction),l=-Ma.dot(_a),c=Ma.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(cc).addScaledVector(_a,f),d}intersectSphere(t,e){if(t.radius<0)return null;Mn.subVectors(t.center,this.origin);let i=Mn.dot(this.direction),n=Mn.dot(Mn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,E=i.z-a.z,_=Math.abs(l),T=Math.abs(c),M=Math.abs(h),x,w,R,A,P,N,L,F,H,$,G,j;if(_>=T&&_>=M?(R=l,N=u,H=p,j=g,l>=0?(x=c,w=h,A=f,P=d,L=v,F=m,$=y,G=E):(x=h,w=c,A=d,P=f,L=m,F=v,$=E,G=y)):T>=M?(R=c,N=f,H=v,j=y,c>=0?(x=h,w=l,A=d,P=u,L=m,F=p,$=E,G=g):(x=l,w=h,A=u,P=d,L=p,F=m,$=g,G=E)):(R=h,N=d,H=m,j=E,h>=0?(x=l,w=c,A=u,P=f,L=p,F=v,$=g,G=y):(x=c,w=l,A=f,P=u,L=v,F=p,$=y,G=g)),R===0)return null;let W=x/R,tt=w/R,dt=1/R,bt=A-W*N,jt=P-tt*N,J=L-W*H,at=F-tt*H,_t=$-W*j,Pt=G-tt*j,mt=_t*at-Pt*J,Gt=bt*Pt-jt*_t,It=J*jt-at*bt;if(n){if(mt<0||Gt<0||It<0)return null}else if((mt<0||Gt<0||It<0)&&(mt>0||Gt>0||It>0))return null;let At=mt+Gt+It;if(At===0)return null;let Xt=dt*(mt*N+Gt*H+It*j);return(At>0?Xt<0:Xt>0)?null:this.at(Xt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lu=new ce,ss=new ja,ba=new kn,cu=new D,Sa=new D,wa=new D,Ta=new D,hu=new D,uu=new D,fu=new D,Ea=new vt,Aa=new vt,Ra=new vt,hc=new re,Ca=new re,du=new D,Pa=new D,qt=class extends an{constructor(t=new Ee,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(hc.fromBufferAttribute(a[c],e),o?Ca.addScaledVector(hc,u):Ca.addScaledVector(hc.sub(i),u))}i.add(Ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(ba.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ba,cu)===null||ss.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(lu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(lu),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=E;_<T;_+=3){let M=o.getX(_),x=o.getX(_+1),w=o.getX(_+2);n=Ia(this,g,t,i,c,h,u,M,x,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),E=o.getX(m+1),_=o.getX(m+2);n=Ia(this,a,t,i,c,h,u,y,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=E;_<T;_+=3){let M=_,x=_+1,w=_+2;n=Ia(this,g,t,i,c,h,u,M,x,w),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,E=m+1,_=m+2;n=Ia(this,a,t,i,c,h,u,y,E,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function ip(s,t,e,i,n,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ln,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:s}}function Ia(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Sa),s.getVertexAttribute("position",l,wa),s.getVertexAttribute("position",c,Ta);let h=ip(s,t,e,i,Sa,wa,Ta,du);if(h){let u=new D;Tr.getBarycoord(du,Sa,wa,Ta,u),n&&(s.getVertexAttribute("uv",o,Ea),s.getVertexAttribute("uv",l,Aa),s.getVertexAttribute("uv",c,Ra),h.uv=new vt().addScaledVector(Ea,u.x).addScaledVector(Aa,u.y).addScaledVector(Ra,u.z)),r&&(s.getVertexAttribute("uv1",o,Ea),s.getVertexAttribute("uv1",l,Aa),s.getVertexAttribute("uv1",c,Ra),h.uv1=new vt().addScaledVector(Ea,u.x).addScaledVector(Aa,u.y).addScaledVector(Ra,u.z)),a&&(s.getVertexAttribute("normal",o,hu),s.getVertexAttribute("normal",l,uu),s.getVertexAttribute("normal",c,fu),h.normal=new D().addScaledVector(hu,u.x).addScaledVector(uu,u.y).addScaledVector(fu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Tr.getNormal(Sa,wa,Ta,f.normal),h.face=f,h.barycoord=u}return h}var ls=class extends fi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Pe,h=Pe,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class extends ve{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new ce,pu=new ce,La=[],mu=new on,np=new ce,pr=new qt,mr=new kn,bi=class extends qt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),mu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Us),mr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(i),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Us),pu.multiplyMatrices(i,Us),pr.matrixWorld=pu,pr.raycast(t,La);for(let a=0,o=La.length;a<o;a++){let l=La[a];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(n*this.count),n,this.count,Po,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new kn,sp=new vt(.5,.5),Da=new D,cs=class{constructor(t=new $i,e=new $i,i=new $i,n=new $i,r=new $i,a=new $i){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],E=r[13],_=r[14],T=r[15];if(n[0].setComponents(c-a,d-h,g-p,T-y).normalize(),n[1].setComponents(c+a,d+h,g+p,T+y).normalize(),n[2].setComponents(c+o,d+u,g+v,T+E).normalize(),n[3].setComponents(c-o,d-u,g-v,T-E).normalize(),i)n[4].setComponents(l,f,m,_).normalize(),n[5].setComponents(c-l,d-f,g-m,T-_).normalize();else if(n[4].setComponents(c-l,d-f,g-m,T-_).normalize(),e===ki)n[5].setComponents(c+l,d+f,g+m,T+_).normalize();else if(e===_r)n[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=sp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Da.x=n.normal.x>0?t.max.x:t.min.x,Da.y=n.normal.y>0?t.max.y:t.min.y,Da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gu=new ce,to=class s{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];gu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new cs),i[n].setFromProjectionMatrix(gu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new cs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Rr=class extends fi{constructor(t=[],e=Tn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends fi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wn=class extends fi{constructor(t,e,i=Xi,n,r,a,o=Pe,l=Pe,c,h=nn,u=1){if(h!==nn&&h!==hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Cr=class extends wn{constructor(t,e=Xi,i=Tn,n,r,a=Pe,o=Pe,l,c=nn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class s extends Ee{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function p(v,m,g,y,E,_,T,M,x,w,R){let A=_/x,P=T/w,N=_/2,L=T/2,F=M/2,H=x+1,$=w+1,G=0,j=0,W=new D;for(let tt=0;tt<$;tt++){let dt=tt*P-L;for(let bt=0;bt<H;bt++){let jt=bt*A-N;W[v]=jt*y,W[m]=dt*E,W[g]=F,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[g]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/x),u.push(1-tt/w),G+=1}}for(let tt=0;tt<w;tt++)for(let dt=0;dt<x;dt++){let bt=f+dt+H*tt,jt=f+dt+H*(tt+1),J=f+(dt+1)+H*(tt+1),at=f+(dt+1)+H*tt;l.push(bt,jt,at),l.push(jt,J,at),j+=6}o.addGroup(d,j,R),d+=j,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ir=class s extends Ee{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=i*2+r,v=n+1,m=new D,g=new D;for(let y=0;y<=p;y++){let E=0,_=0,T=0,M=0;if(y<=i){let R=y/i,A=R*Math.PI/2;_=-h-t*Math.cos(A),T=t*Math.sin(A),M=-t*Math.cos(A),E=R*u}else if(y<=i+r){let R=(y-i)/r;_=-h+R*e,T=t,M=0,E=u+R*f}else{let R=(y-i-r)/i,A=R*Math.PI/2;_=h+t*Math.sin(A),T=t*Math.cos(A),M=t*Math.sin(A),E=u+f+R*u}let x=Math.max(0,Math.min(1,E/d)),w=0;y===0?w=-.5/n:y===p&&(w=.5/n);for(let R=0;R<=n;R++){let A=R/n,P=A*Math.PI*2,N=Math.sin(P),L=Math.cos(P);g.x=-T*L,g.y=_,g.z=T*N,o.push(g.x,g.y,g.z),m.set(-T*L,M,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+w,x)}if(y>0){let R=(y-1)*v;for(let A=0;A<n;A++){let P=R+A,N=R+A+1,L=y*v+A,F=y*v+A+1;a.push(P,N,L),a.push(N,F,L)}}}this.setIndex(a),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},On=class s extends Ee{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class s extends Ee{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=i/2,g=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function y(){let _=new D,T=new D,M=0,x=(e-t)/i;for(let w=0;w<=r;w++){let R=[],A=w/r,P=A*(e-t)+t;for(let N=0;N<=n;N++){let L=N/n,F=L*l+o,H=Math.sin(F),$=Math.cos(F);T.x=P*H,T.y=-A*i+m,T.z=P*$,u.push(T.x,T.y,T.z),_.set(H,x,$).normalize(),f.push(_.x,_.y,_.z),d.push(L,1-A),R.push(p++)}v.push(R)}for(let w=0;w<n;w++)for(let R=0;R<r;R++){let A=v[R][w],P=v[R+1][w],N=v[R+1][w+1],L=v[R][w+1];(t>0||R!==0)&&(h.push(A,P,L),M+=3),(e>0||R!==r-1)&&(h.push(P,N,L),M+=3)}c.addGroup(g,M,0),g+=M}function E(_){let T=p,M=new vt,x=new D,w=0,R=_===!0?t:e,A=_===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let N=0;N<=n;N++){let F=N/n*l+o,H=Math.cos(F),$=Math.sin(F);x.x=R*$,x.y=m*A,x.z=R*H,u.push(x.x,x.y,x.z),f.push(0,A,0),M.x=H*.5+.5,M.y=$*.5*A+.5,d.push(M.x,M.y),p++}for(let N=0;N<n;N++){let L=T+N,F=P+N;_===!0?h.push(F,F+1,L):h.push(F+1,F,L),w+=3}c.addGroup(g,w,_===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class s extends Ge{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class s extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new D,_=new D,T=new D;for(let M=0;M<e.length;M+=3)d(e[M+0],E),d(e[M+1],_),d(e[M+2],T),l(E,_,T,y)}function l(y,E,_,T){let M=T+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let R=y.clone().lerp(_,w/M),A=E.clone().lerp(_,w/M),P=M-w;for(let N=0;N<=P;N++)N===0&&w===M?x[w][N]=R:x[w][N]=R.clone().lerp(A,N/P)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let A=Math.floor(R/2);R%2===0?(f(x[w][A+1]),f(x[w+1][A]),f(x[w][A])):(f(x[w][A+1]),f(x[w+1][A+1]),f(x[w+1][A]))}}function c(y){let E=new D;for(let _=0;_<r.length;_+=3)E.x=r[_+0],E.y=r[_+1],E.z=r[_+2],E.normalize().multiplyScalar(y),r[_+0]=E.x,r[_+1]=E.y,r[_+2]=E.z}function h(){let y=new D;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;a.push(_,1-T)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let E=a[y+0],_=a[y+2],T=a[y+4],M=Math.max(E,_,T),x=Math.min(E,_,T);M>.9&&x<.1&&(E<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,E){let _=y*3;E.x=t[_+0],E.y=t[_+1],E.z=t[_+2]}function p(){let y=new D,E=new D,_=new D,T=new D,M=new vt,x=new vt,w=new vt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),E.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),T.copy(y).add(E).add(_).divideScalar(3);let P=m(T);v(M,A+0,y,P),v(x,A+2,E,P),v(w,A+4,_,P)}}function v(y,E,_,T){T<0&&y.x===1&&(a[E]=y.x-1),_.x===0&&_.z===0&&(a[E]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(a-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new vt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],r=[],a=[],o=new D,l=new ce;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Kt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Fi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},io=class extends Lr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,n(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var xu=new D,vu=new D,uc=new Kc,fc=new Kc,dc=new Kc,zn=class extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(vu.subVectors(n[0],n[1]).add(n[0]),c=vu);let u=n[o%r],f=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(xu.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),uc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),fc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(uc.calc(l),fc.calc(l),dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function rp(s,t){let e=1-s;return e*e*t}function ap(s,t){return 2*(1-s)*s*t}function op(s,t){return s*s*t}function gr(s,t,e,i){return rp(s,t)+ap(s,e)+op(s,i)}function lp(s,t){let e=1-s;return e*e*e*t}function cp(s,t){let e=1-s;return 3*e*e*s*t}function hp(s,t){return 3*(1-s)*s*s*t}function up(s,t){return s*s*s*t}function xr(s,t,e,i,n){return lp(s,t)+cp(s,e)+hp(s,i)+up(s,n)}var no=class extends Fi{constructor(t=new vt,e=new vt,i=new vt,n=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new vt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xr(t,n.x,r.x,a.x,o.x),xr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends Fi{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(xr(t,n.x,r.x,a.x,o.x),xr(t,n.y,r.y,a.y,o.y),xr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends Fi{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends Fi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends Fi{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,n.x,r.x,a.x),gr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Fi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(gr(t,n.x,r.x,a.x),gr(t,n.y,r.y,a.y),gr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(yu(o,l.x,c.x,h.x,u.x),yu(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new vt().fromArray(n))}return this}},fp=Object.freeze({__proto__:null,ArcCurve:io,CatmullRomCurve3:zn,CubicBezierCurve:no,CubicBezierCurve3:so,EllipseCurve:Lr,LineCurve:ro,LineCurve3:ao,QuadraticBezierCurve:oo,QuadraticBezierCurve3:Dr,SplineCurve:lo});var qs=class s extends eo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},us=class s extends Ee{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Kt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,f=new vt,d=new D,p=new D,v=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let E=i+y*h*n,_=Math.sin(E),T=Math.cos(E);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*_,u.y=t[M].y,u.z=t[M].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=M/(t.length-1),o.push(f.x,f.y);let x=l[3*M+0]*_,w=l[3*M+1],R=l[3*M+0]*T;c.push(x,w,R)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let _=E+y*t.length,T=_,M=_+t.length,x=_+t.length+1,w=_+1;r.push(T,M,w),r.push(x,w,M)}this.setIndex(r),this.setAttribute("position",new zt(a,3)),this.setAttribute("uv",new zt(o,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var ai=class s extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let E=0;E<c;E++){let _=E*u-r;p.push(_,-y,0),v.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),M=y+1+c*g;d.push(E,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Nr=class s extends Ee{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/n,d=new D,p=new vt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=r+m/i*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let y=g+m,E=y,_=y+i+1,T=y+i+2,M=y+1;o.push(E,_,M),o.push(_,T,M)}}this.setIndex(o),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var de=class s extends Ee{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],E=g/i,_=a+E*o,T=t*Math.cos(_),M=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let R=w/e,A=n+R*r;u.x=-M*Math.cos(A),u.y=T,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+x,1-E),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let E=h[g][y+1],_=h[g][y],T=h[g+1][y],M=h[g+1][y+1];(g!==0||a>0)&&d.push(E,_,M),(g!==i-1||l<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new zt(p,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class s extends Ee{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let y=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,E=(n+1)*(v-1)+m,_=(n+1)*v+m;l.push(g,y,_),l.push(y,E,_)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ur=class s extends Ee{constructor(t=new Dr(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new vt,h=new D,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(d,2));function v(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),y(),g()}function m(E){h=t.getPointAt(E/e,h);let _=a.normals[E],T=a.binormals[E];for(let M=0;M<=n;M++){let x=M/n*Math.PI*2,w=Math.sin(x),R=-Math.cos(x);l.x=R*_.x+w*T.x,l.y=R*_.y+w*T.y,l.z=R*_.z+w*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=e;E++)for(let _=1;_<=n;_++){let T=(n+1)*(E-1)+(_-1),M=(n+1)*E+(_-1),x=(n+1)*E+_,w=(n+1)*(E-1)+_;p.push(T,M,w),p.push(M,x,w)}}function y(){for(let E=0;E<=e;E++)for(let _=0;_<=n;_++)c.x=E/e,c.y=_/n,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new fp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function gs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(_u(n))n.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(_u(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function oi(s){let t={};for(let e=0;e<s.length;e++){let i=gs(s[e]);for(let n in i)t[n]=i[n]}return t}function _u(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var hf={clone:gs,merge:oi},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(n.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ho=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Na(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Bn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends Bn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-i;break;case xc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*i-e;break;case xc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,E=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+y*a[c+T]+E*a[l+T]+_*a[u+T];return r}},po=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},mo=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},go=class extends Bn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,y=u[g],E=u[g+1],_=t*f+p*2,T=h[_],M=h[_+1],x=xp(i,e,y,T,n);r[p]=uf(x,v,E,M,m)}return r}};function uf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function gp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function xp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=uf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=gp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Na(t.settings)&&(i.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Dt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Na(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Na(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Ud(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Na(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Mu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function bu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Ya;var Hn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=vr;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};xo.prototype.ValueTypeName="color";var vo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};vo.prototype.ValueTypeName="number";var yo=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ze.slerpFlat(r,0,a,c-o,a,c,l);return r}},kr=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=vr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};_o.prototype.ValueTypeName="vector";var Mo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Mo,bo=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ua=new D,ka=new Ze,ji=new D,Fr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ua,ka,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,ka,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ua,ka,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,ka,ji.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Un=new D,Su=new vt,wu=new vt,ui=class extends Fr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Un.x,Un.y).multiplyScalar(-t/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-t/Un.z)}getViewSize(t,e){return this.getViewBounds(t,Su,wu),e.subVectors(wu,Su)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var So=class extends Fr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Xs=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fs=-90,Os=1,Ys=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ui(Fs,Os,t,e);n.layers=this.layers,this.add(n);let r=new ui(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new ui(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new ui(Fs,Os,t,e);o.layers=this.layers,this.add(o);let l=new ui(Fs,Os,t,e);l.layers=this.layers,this.add(l);let c=new ui(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},wo=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",vp=new RegExp("["+jc+"]","g"),th="[^"+jc+"]",yp="[^"+jc.replace("\\.","")+"]",_p=/((?:WC+[\/:])*)/.source.replace("WC",th),Mp=/(WCOD+)?/.source.replace("WCOD",yp),bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),wp=new RegExp("^"+_p+Mp+bp+Sp+"$"),Tp=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],vc=class{constructor(t,e,i){let n=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Tp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(i)||Fa.includes(e.objectIndex)||Fa.includes(n)||Fa.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=vc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var ah=class ah{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};ah.prototype.isMatrix2=!0;var yc=ah;var bn=Ep();function Ep(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function Ap(s){Math.abs(s)>65504&&Dt("DataUtils.toHalfFloat(): Value out of range."),s=Kt(s,-65504,65504),bn.floatView[0]=s;let t=bn.uint32View[0],e=t>>23&511;return bn.baseTable[e]+((t&8388607)>>bn.shiftTable[e])}function Rp(s){let t=s>>10;return bn.uint32View[0]=bn.mantissaTable[bn.offsetTable[t]+(s&1023)]+bn.exponentTable[t],bn.floatView[0]}var Or=class{static toHalfFloat(t){return Ap(t)}static fromHalfFloat(t){return Rp(t)}};function eh(s,t,e,i){let n=Cp(i);switch(e){case zc:return s*t;case Po:return s*t/n.components*n.byteLength;case Io:return s*t/n.components*n.byteLength;case $n:return s*t*2/n.components*n.byteLength;case Lo:return s*t*2/n.components*n.byteLength;case Bc:return s*t*3/n.components*n.byteLength;case Ci:return s*t*4/n.components*n.byteLength;case Do:return s*t*4/n.components*n.byteLength;case Gr:case Vr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Wr:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Fo:return Math.max(s,16)*Math.max(t,8)/4;case No:case ko:return Math.max(s,8)*Math.max(t,8)/2;case Oo:case zo:case Ho:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:case $r:case Vo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ol:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Xr:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cp(s){switch(s){case Ei:case Uc:return{byteLength:1,components:1};case Js:case kc:case Ri:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case Xi:case Ao:case Ai:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ip(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o0="gl_FragColor = linearToOutputTexel( gl_FragColor );",l0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ANISOTROPY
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,C0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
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
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define PHONG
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
}`,tg=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,ng=`#define TOON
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
}`,sg=`#define TOON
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
}`,rg=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,lg=`uniform vec3 color;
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
}`,cg=`uniform float rotation;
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
}`,hg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Lp,alphahash_pars_fragment:Dp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:kp,alphatest_pars_fragment:Fp,aomap_fragment:Op,aomap_pars_fragment:zp,batching_pars_vertex:Bp,batching_vertex:Hp,begin_vertex:Gp,beginnormal_vertex:Vp,bsdfs:Wp,iridescence_fragment:qp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:Yp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:Qp,color_pars_vertex:jp,color_vertex:t0,common:e0,defaultnormal_vertex:i0,displacementmap_pars_vertex:n0,displacementmap_vertex:s0,emissivemap_fragment:r0,emissivemap_pars_fragment:a0,colorspace_fragment:o0,colorspace_pars_fragment:l0,envmap_fragment:c0,envmap_common_pars_fragment:h0,envmap_pars_fragment:u0,envmap_pars_vertex:f0,envmap_physical_pars_fragment:S0,envmap_vertex:d0,fog_vertex:p0,fog_pars_vertex:m0,fog_fragment:g0,fog_pars_fragment:x0,gradientmap_pars_fragment:v0,lightmap_pars_fragment:y0,lights_lambert_fragment:_0,lights_lambert_pars_fragment:M0,lights_pars_begin:b0,lights_toon_fragment:w0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:A0,lights_physical_fragment:R0,lights_physical_pars_fragment:C0,lights_fragment_begin:P0,lights_fragment_maps:I0,lights_fragment_end:L0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:U0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:z0,map_particle_fragment:B0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:V0,morphinstance_vertex:W0,morphcolor_vertex:q0,morphnormal_vertex:$0,morphtarget_pars_vertex:X0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:Q0,normal_vertex:j0,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:nm,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:lm,dithering_fragment:cm,dithering_pars_fragment:hm,roughnessmap_fragment:um,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:xm,skinning_pars_vertex:vm,skinning_vertex:ym,skinnormal_vertex:_m,specularmap_fragment:Mm,specularmap_pars_fragment:bm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:Tm,transmission_pars_fragment:Em,uv_pars_fragment:Am,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Im,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:km,depth_vert:Fm,depth_frag:Om,distance_vert:zm,distance_frag:Bm,equirect_vert:Hm,equirect_frag:Gm,linedashed_vert:Vm,linedashed_frag:Wm,meshbasic_vert:qm,meshbasic_frag:$m,meshlambert_vert:Xm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:Jm,meshnormal_vert:Km,meshnormal_frag:Qm,meshphong_vert:jm,meshphong_frag:tg,meshphysical_vert:eg,meshphysical_frag:ig,meshtoon_vert:ng,meshtoon_frag:sg,points_vert:rg,points_frag:ag,shadow_vert:og,shadow_frag:lg,sprite_vert:cg,sprite_frag:hg},Kr=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Rr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Si(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:fs});r.uniforms.tEquirect.value=e;let a=new qt(n,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=He),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new qt(new Si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Tn||t.mapping===qn?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(s,t,e){return new Kr(s,{minFilter:ps,generateMipmaps:t,type:Ri,colorSpace:as,depthBuffer:e})}function Qs(s,t,e){return new fe({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ve,blending:fs,depthTest:!1,depthWrite:!1})}function df(s){return Qs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(s){return Qs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ug=256,mf=256,fg=512,ch=class{constructor(t){this._cubeMapGenerator=new dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(hl(6/r),16),ug),o=Math.min(2*a,mf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=pl(a,!1,!1),i.texture.minFilter=He);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Tn||t.mapping===qn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(hl(n),mf),fg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dg(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},fn={basic:{uniforms:oi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:oi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:oi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:oi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:oi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:oi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:oi([yt.points,yt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:oi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:oi([yt.common,yt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:oi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:oi([yt.sprite,yt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:oi([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:oi([yt.lights,yt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};fn.physical={uniforms:oi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ul={r:0,b:0,g:0},pg=new ce,Uf=new Bt;Uf.set(-1,0,0,0,1,0,0,0,1);function mg(s,t,e,i,n,r){let a=new $t(0),o=n===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Tn||x===qn||x===Br||x===Hr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ch(s)),x.renderTarget=p.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(T){let M=!1,x=v(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(T,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new qt(new Si(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:gs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new qt(new ai(2,2),new fe({name:"BackgroundMaterial",uniforms:gs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,M){T.getRGB(ul,Qc(s)),e.buffers.color.setClear(ul.r,ul.g,ul.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:g,addToRenderList:y,dispose:_}}function gg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(P,N,L,F,H){let $=!1,G=u(P,F,L,N);r!==G&&(r=G,c(r.object)),$=d(P,F,L,H),$&&p(P,F,L,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(P,N,L,F),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,N,L,F){let H=F.wireframe===!0,$=i[N.id];$===void 0&&($={},i[N.id]=$);let G=P.isInstancedMesh===!0?P.id:0,j=$[G];j===void 0&&(j={},$[G]=j);let W=j[L.id];W===void 0&&(W={},j[L.id]=W);let tt=W[H];return tt===void 0&&(tt=f(l()),W[H]=tt),tt}function f(P){let N=[],L=[],F=[];for(let H=0;H<e;H++)N[H]=0,L[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:P,attributes:{},index:null}}function d(P,N,L,F){let H=r.attributes,$=N.attributes,G=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let dt=H[W],bt=$[W];if(bt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(bt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(bt=P.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function p(P,N,L,F){let H={},$=N.attributes,G=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let dt=$[W];dt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(dt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(dt=P.instanceColor));let bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),H[W]=bt,G++}r.attributes=H,r.attributesNum=G,r.index=F}function v(){let P=r.newAttributes;for(let N=0,L=P.length;N<L;N++)P[N]=0}function m(P){g(P,0)}function g(P,N){let L=r.newAttributes,F=r.enabledAttributes,H=r.attributeDivisors;L[P]=1,F[P]===0&&(s.enableVertexAttribArray(P),F[P]=1),H[P]!==N&&(s.vertexAttribDivisor(P,N),H[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==P[L]&&(s.disableVertexAttribArray(L),N[L]=0)}function E(P,N,L,F,H,$,G){G===!0?s.vertexAttribIPointer(P,N,L,H,$):s.vertexAttribPointer(P,N,L,F,H,$)}function _(P,N,L,F){v();let H=F.attributes,$=L.getAttributes(),G=N.defaultAttributeValues;for(let j in $){let W=$[j];if(W.location>=0){let tt=H[j];if(tt===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),tt!==void 0){let dt=tt.normalized,bt=tt.itemSize,jt=t.get(tt);if(jt===void 0)continue;let J=jt.buffer,at=jt.type,_t=jt.bytesPerElement,Pt=at===s.INT||at===s.UNSIGNED_INT||tt.gpuType===Ao;if(tt.isInterleavedBufferAttribute){let mt=tt.data,Gt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,It=tt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let At=0;At<W.locationSize;At++)g(W.location+At,mt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let At=0;At<W.locationSize;At++)m(W.location+At);s.bindBuffer(s.ARRAY_BUFFER,J);for(let At=0;At<W.locationSize;At++)E(W.location+At,bt/W.locationSize,at,dt,Gt*_t,(It+bt/W.locationSize*At)*_t,Pt)}else{if(tt.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let mt=0;mt<W.locationSize;mt++)E(W.location+mt,bt/W.locationSize,at,dt,bt*_t,bt/W.locationSize*mt*_t,Pt)}}else if(G!==void 0){let dt=G[j];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(W.location,dt);break;case 3:s.vertexAttrib3fv(W.location,dt);break;case 4:s.vertexAttrib4fv(W.location,dt);break;default:s.vertexAttrib1fv(W.location,dt)}}}}y()}function T(){R();for(let P in i){let N=i[P];for(let L in N){let F=N[L];for(let H in F){let $=F[H];for(let G in $)h($[G].object),delete $[G];delete F[H]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let L in N){let F=N[L];for(let H in F){let $=F[H];for(let G in $)h($[G].object),delete $[G];delete F[H]}}delete i[P.id]}function x(P){for(let N in i){let L=i[N];for(let F in L){let H=L[F];if(H[P.id]===void 0)continue;let $=H[P.id];for(let G in $)h($[G].object),delete $[G];delete H[P.id]}}}function w(P){for(let N in i){let L=i[N],F=P.isInstancedMesh===!0?P.id:0,H=L[F];if(H!==void 0){for(let $ in H){let G=H[$];for(let j in G)h(G[j].object),delete G[j];delete H[$]}delete L[F],Object.keys(L).length===0&&delete i[N]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function xg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Ci&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==Ai&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:_,maxSamples:T,samples:M}}function yg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new $i,o=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,E=y*4,_=g.clippingState||null;l.value=_,_=h(p,f,E,d);for(let T=0;T!==E;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,_=d;E!==v;++E,_+=4)a.copy(u[E]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var gf=256,_g=3,Mg=20,kf=256,Ff=16,bg=3,Sg=new D,wg=new $t,ml=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Sg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(wg));let m=new Ys(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,hl(t))}_fromTexture(t,e){t.mapping===Tn||t.mapping===qn?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pl(t,!1,!1),i=Math.log2(t)-_g;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tg(),this._integrationMaterial=Eg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ff);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-bg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ag());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Tg(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function Eg(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function Ag(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Rg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Br||d===Hr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Kr(p.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Br||d===Hr,v=d===Tn||d===qn;if(p||v){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new ml(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new ml(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Br?f.mapping=Tn:d===Hr&&(f.mapping=qn),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Cg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&en("WebGLRenderer: "+i+" extension not supported."),n}}}function Pg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,E=m.count>=65535?Ar:Er,_=new E(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,R=0;w<y;w+=3){let A=x[w+0],P=x[w+1],N=x[w+2];T[R++]=A,T[R++]=P,T[R++]=P,T[R++]=N,T[R++]=N,T[R++]=A}}else{g=m.version;for(let x=0,w=0;x<y;x+=3){let R=x+0,A=x+1,P=x+2;T[w++]=R,T[w++]=A,T[w++]=A,T[w++]=P,T[w++]=P,T[w++]=R}}_.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,_)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ig(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Dg(s,t,e){let i=new WeakMap,n=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let R=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let _=o.attributes.position.count*E,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),x=new br(M,_,T,u);x.type=Ai,x.needsUpdate=!0;let w=E*4;for(let A=0;A<u;A++){let P=m[A],N=g[A],L=y[A],F=_*T*4*A;for(let H=0;H<P.count;H++){let $=H*w;d===!0&&(n.fromBufferAttribute(P,H),M[F+$+0]=n.x,M[F+$+1]=n.y,M[F+$+2]=n.z,M[F+$+3]=0),p===!0&&(n.fromBufferAttribute(N,H),M[F+$+4]=n.x,M[F+$+5]=n.y,M[F+$+6]=n.z,M[F+$+7]=0),v===!0&&(n.fromBufferAttribute(L,H),M[F+$+8]=n.x,M[F+$+9]=n.y,M[F+$+10]=n.z,M[F+$+11]=L.itemSize===4?n.w:1)}}f={count:u,texture:x,size:new vt(_,T)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ng(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ug={[Ec]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function kg(s,t,e,i,n,r){let a=new Mi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qt(h,u),d=new So(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,E=[],_=!1,T=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<E.length;w++){let R=E[w];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){E=M,_=E.length>0&&E[0].isRenderPass===!0;let x=a.width,w=a.height;E.length>0&&o===null&&(o=new Mi(x,w,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(x,w,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&E.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new wn(x,w),r===!0&&(c.format=hn,c.type=ms)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(x,w),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===cn&&E.length===0)return!1;if(y=x,x!==null){let w=x.width,R=x.height;(a.width!==w||a.height!==R)&&this.setSize(w,R)}return _===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=cn,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let R=a,A=o;for(let P=0;P<E.length;P++){let N=E[P];N.enabled!==!1&&(N.render(M,A,R,w),N.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},ee.getTransfer(p)===ue&&(u.defines.SRGB_TRANSFER="");let P=Ug[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Of=new fi,zf=new wn(1,1),Bf=new Cr(1),Hf=new br,Gf=new Qa,Vf=new Rr,xf=[],vf=[],yf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function js(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=xf[n];if(r===void 0&&(r=new Float32Array(n),xf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function xl(s,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Fg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function Bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function Hg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;Mf.set(i),s.uniformMatrix2fv(this.addr,!1,Mf),qe(e,i)}}function Gg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;_f.set(i),s.uniformMatrix3fv(this.addr,!1,_f),qe(e,i)}}function Vg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,i))return;yf.set(i),s.uniformMatrix4fv(this.addr,!1,yf),qe(e,i)}}function Wg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function Xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function Yg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function vl(s){return s.version===0&&(s.compareFunction=$c,s.needsUpdate=!0),s}function Qg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=vl(zf):r=Of,e.setTexture2D(t||r,n)}function jg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Gf,n)}function t1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=vl(Bf):r=Vf,e.setTextureCube(t||r,n)}function e1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hf,n)}function i1(s){switch(s){case 5126:return Fg;case 35664:return Og;case 35665:return zg;case 35666:return Bg;case 35674:return Hg;case 35675:return Gg;case 35676:return Vg;case 5124:case 35670:return Wg;case 35667:case 35671:return qg;case 35668:case 35672:return $g;case 35669:case 35673:return Xg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(s,t){s.uniform1fv(this.addr,t)}function s1(s,t){let e=js(t,this.size,2);s.uniform2fv(this.addr,e)}function r1(s,t){let e=js(t,this.size,3);s.uniform3fv(this.addr,e)}function a1(s,t){let e=js(t,this.size,4);s.uniform4fv(this.addr,e)}function o1(s,t){let e=js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function l1(s,t){let e=js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function c1(s,t){let e=js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function h1(s,t){s.uniform1iv(this.addr,t)}function u1(s,t){s.uniform2iv(this.addr,t)}function f1(s,t){s.uniform3iv(this.addr,t)}function d1(s,t){s.uniform4iv(this.addr,t)}function p1(s,t){s.uniform1uiv(this.addr,t)}function m1(s,t){s.uniform2uiv(this.addr,t)}function g1(s,t){s.uniform3uiv(this.addr,t)}function x1(s,t){s.uniform4uiv(this.addr,t)}function v1(s,t,e){let i=this.cache,n=t.length,r=xl(e,n);We(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=vl(zf):a=Of;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function y1(s,t,e){let i=this.cache,n=t.length,r=xl(e,n);We(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Gf,r[a])}function _1(s,t,e){let i=this.cache,n=t.length,r=xl(e,n);We(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=vl(Bf):a=Vf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function M1(s,t,e){let i=this.cache,n=t.length,r=xl(e,n);We(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function b1(s){switch(s){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return M1}}var hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},uh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},fh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},oh=/(\w+)(\])?(\[|\.)?/g;function bf(s,t){s.seq.push(t),s.map[t.id]=t}function S1(s,t,e){let i=s.name,n=i.length;for(oh.lastIndex=0;;){let r=oh.exec(i),a=oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){bf(e,c===void 0?new hh(o,s,t):new uh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new fh(o),bf(e,u)),e=u}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S1(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Sf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var w1=37297,T1=0;function E1(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wf=new Bt;function A1(s){ee._getMatrix(wf,ee.workingColorSpace,s);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case yr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E1(s.getShaderSource(t),o)}else return r}function R1(s,t){let e=A1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Ec]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Ic]:"AgX",[Lc]:"Neutral",[Pc]:"Custom"};function P1(s,t){let e=C1[t];return e===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new D;function I1(){ee.getLuminanceCoefficients(fl);let s=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function D1(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N1(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Jr(s){return s!==""}function Ef(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(s){return s.replace(U1,k1)}function k1(s,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dh(e)}var F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(s){return s.replace(F1,O1)}function O1(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Cf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var z1={[zr]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function B1(s){return z1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[qn]:"ENVMAP_MODE_REFRACTION"};function G1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V1={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[$u]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function W1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":V1[s.combine]||"ENVMAP_BLENDING_NONE"}function q1(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G1(e),u=W1(e),f=L1(e),d=D1(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jr).join(`
`),m.length>0&&(m+=`
`)):(v=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),m=[Cf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cn?"#define TONE_MAPPING":"",e.toneMapping!==cn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==cn?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,R1("linearToOutputTexel",e.outputColorSpace),I1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=dh(a),a=Ef(a,e),a=Af(a,e),o=dh(o),o=Ef(o,e),o=Af(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,E=g+m+o,_=Sf(n,n.VERTEX_SHADER,y),T=Sf(n,n.FRAGMENT_SHADER,E);n.attachShader(p,_),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(A){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(_)||"",L=n.getShaderInfoLog(T)||"",F=P.trim(),H=N.trim(),$=L.trim(),G=!0,j=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,T);else{let W=Tf(n,_,"vertex"),tt=Tf(n,T,"fragment");kt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+tt)}else F!==""?Dt("WebGLProgram: Program Info Log:",F):(H===""||$==="")&&(j=!1);j&&(A.diagnostics={runnable:G,programLog:F,vertexShader:{log:H,prefix:v},fragmentShader:{log:$,prefix:m}})}n.deleteShader(_),n.deleteShader(T),x=new Ks(n,p),w=N1(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(p,w1)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=T,this}var $1=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mh(t),e.set(t,i)),i}},mh=class{constructor(t){this.id=$1++,this.code=t,this.usedTimes=0}};function X1(s){return s===$n||s===$r||s===Xr}function Y1(s,t,e,i,n,r){let a=new Sr,o=new ph,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,R,A,P,N){let L=A.fog,F=P.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||H,$),j=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Dt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=tt!==void 0?tt.length:0,bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let jt,J,at,_t;if(j){let xt=fn[j];jt=xt.vertexShader,J=xt.fragmentShader}else{jt=x.vertexShader,J=x.fragmentShader;let xt=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,xt,Jt),at=xt.id,_t=Jt.id}let Pt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,It=P.isBatchedMesh===!0,At=!!x.map,Xt=!!x.matcap,oe=!!G,Ot=oe&&G.isPMREMTexture===!0,_e=!!x.aoMap,ie=!!x.lightMap,Ue=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,ke=!!x.displacementMap,be=!!x.emissiveMap,ti=!!x.metalnessMap,ei=!!x.roughnessMap,Di=x.anisotropy>0,k=x.clearcoat>0,Ni=x.diffuseRoughness>0,Re=x.dispersion>0,Ce=x.retroreflectivity>0,ct=x.iridescence>0,ze=x.sheen>0,Nt=x.transmission>0,Vt=Di&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,b=k&&!!x.clearcoatNormalMap,O=k&&!!x.clearcoatRoughnessMap,et=Ni&&!!x.diffuseRoughnessMap,Q=ct&&!!x.iridescenceMap,ot=ct&&!!x.iridescenceThicknessMap,ht=ze&&!!x.sheenColorMap,X=ze&&!!x.sheenRoughnessMap,Z=!!x.specularMap,lt=!!x.specularColorMap,wt=!!x.specularIntensityMap,I=Nt&&!!x.transmissionMap,q=Nt&&!!x.thicknessMap,it=!!x.gradientMap,rt=!!x.alphaMap,pt=x.alphaTest>0,gt=!!x.alphaHash,Ut=!!x.extensions,nt=cn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Yt=Ot?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ct={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:jt,fragmentShader:J,defines:x.defines,customVertexShaderID:at,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:It,batchingColor:It&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Xt,envMap:oe,envMapMode:oe&&G.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Yt.length-1:null,envMapSize:Ot?Yt[0].width:null,aoMap:_e,lightMap:ie,bumpMap:Ue,normalMap:Me,displacementMap:ke,emissiveMap:be,normalMapObjectSpace:Me&&x.normalMapType===Ju,normalMapTangentSpace:Me&&x.normalMapType===Hc,packedNormalMap:Me&&x.normalMapType===Hc&&X1(x.normalMap.format),metalnessMap:ti,roughnessMap:ei,anisotropy:Di,anisotropyMap:Vt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:O,diffuseRoughness:Ni,diffuseRoughnessMap:et,dispersion:Re,retroreflection:Ce,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:ot,sheen:ze,sheenColorMap:ht,sheenRoughnessMap:X,specularMap:Z,specularColorMap:lt,specularIntensityMap:wt,transmission:Nt,transmissionMap:I,thicknessMap:q,gradientMap:it,opaque:x.transparent===!1&&x.blending===Vn&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:pt,alphaHash:gt,combine:x.combine,mapUv:At&&d(x.map.channel),aoMapUv:_e&&d(x.aoMap.channel),lightMapUv:ie&&d(x.lightMap.channel),bumpMapUv:Ue&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:ke&&d(x.displacementMap.channel),emissiveMapUv:be&&d(x.emissiveMap.channel),metalnessMapUv:ti&&d(x.metalnessMap.channel),roughnessMapUv:ei&&d(x.roughnessMap.channel),anisotropyMapUv:Vt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:X&&d(x.sheenRoughnessMap.channel),specularMapUv:Z&&d(x.specularMap.channel),specularColorMapUv:lt&&d(x.specularColorMap.channel),specularIntensityMapUv:wt&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||Di),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(At||rt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:be&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pe,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||It)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=f[x.type],R;if(w){let A=fn[w];R=hf.clone(A.uniforms)}else R=x.uniforms;return R}function E(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new q1(s,w,x,n),c.push(R),h.set(w,R)),R}function _(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:M}}function Z1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function J1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Pf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function If(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let E=o(f,d,p,v,m,g);p.transmission>0?i.push(E):p.transparent===!0?n.push(E):e.push(E)}function c(f,d,p,v,m,g){let y=o(f,d,p,v,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||J1),i.length>1&&i.sort(d||Pf),n.length>1&&n.sort(d||Pf)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function K1(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new If,s.set(i,[a])):n>=r.length?(a=new If,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Q1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new $t};break;case"SpotLight":e={position:new D,direction:new D,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function j1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var tx=0;function ex(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ix(s){let t=new Q1,e=j1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new D,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,y=0,E=0,_=0,T=0,M=0,x=0,w=0,R=0;c.sort(ex);for(let P=0,N=c.length;P<N;P++){let L=c[P],F=L.color,H=L.intensity,$=L.distance,G=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===$n?G=L.shadow.map.texture:G=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=F.r*H,u+=F.g*H,f+=F.b*H;else if(L.isSunLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,tt=e.get(L);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=G;let dt=W.getViewportCount();for(let bt=0;bt<dt;bt++)i.sunShadowMatrix[v+bt]=W.getMatrix(bt),i.sunShadowCascade[v+bt]=W._cascadeData[bt];v+=dt,p++}i.sun[d]=j,d++}else if(L.isDirectionalLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,tt=e.get(L);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=j,m++}else if(L.isSpotLight){let j=t.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(F).multiplyScalar(H),j.distance=$,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,i.spot[y]=j;let W=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,W.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[y]=W.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=G,x++}y++}else if(L.isRectAreaLight){let j=t.get(L);j.color.copy(F).multiplyScalar(H),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=j,E++}else if(L.isPointLight){let j=t.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let W=L.shadow,tt=e.get(L);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=j,g++}else if(L.isHemisphereLight){let j=t.get(L);j.skyColor.copy(L.color).multiplyScalar(H),j.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[_]=j,_++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=E,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=w,i.version=tx++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let _=c[y];if(_.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),f++}else if(_.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Lf(s){let t=new ix(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Lf(s),t.set(n,[o])):r>=a.length?(o=new Lf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],ox=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Df=new ce,Zr=new D,lh=new D;function lx(s,t,e){let i=new cs,n=new vt,r=new vt,a=new re,o=new ho,l=new uo,c={},h=e.maxTextureSize,u={[ln]:Ve,[Ve]:ln,[pe]:pe},f=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let g=this.type;this.render=function(M,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Au&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(fs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(H=>H.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,H=M.length;F<H;F++){let $=M[F],G=$.shadow;if(G===void 0){Dt("WebGLShadowMap:",$,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let j=G.getFrameExtents();n.multiply(j),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,G.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Zs){if($.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Mi(n.x,n.y,{format:$n,type:Ri,minFilter:He,magFilter:He,generateMipmaps:!1}),G.map.texture.name=$.name+".shadowMap",G.map.depthTexture=new wn(n.x,n.y,Ai),G.map.depthTexture.name=$.name+".shadowMapDepth",G.map.depthTexture.format=nn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe}else $.isPointLight?(G.map=new Kr(n.x),G.map.depthTexture=new Cr(n.x,Xi)):(G.map=new Mi(n.x,n.y),G.map.depthTexture=new wn(n.x,n.y,Xi)),G.map.depthTexture.name=$.name+".shadowMap",G.map.depthTexture.format=nn,this.type===zr?(G.map.depthTexture.compareFunction=W?qc:Wc,G.map.depthTexture.minFilter=He,G.map.depthTexture.magFilter=He):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();$.isPointLight!==!0&&G.updateMatrices($,w);let dt=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let bt=0;bt<tt;bt++){let jt=G.getCamera(bt);if($.isPointLight){let J=G.camera,at=G.matrix,_t=$.distance||J.far;_t!==J.far&&(J.far=_t,J.updateProjectionMatrix()),Zr.setFromMatrixPosition($.matrixWorld),J.position.copy(Zr),lh.copy(J.position),lh.add(ax[bt]),J.up.copy(ox[bt]),J.lookAt(lh),J.updateMatrixWorld(),at.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Df.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Df,J.coordinateSystem,J.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(G.map),s.clear());let J=G.getViewport(bt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}i=G.getFrustum(bt),_(x,w,jt,$,dt,this.type)}G.isPointLightShadow!==!0&&this.type===Zs&&y(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,P)};function y(M,x){let w=t.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Mi(n.x,n.y,{format:$n,type:Ri}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,w,d,v,null)}function E(M,x,w,R){let A=null,P=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,L=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let H=F[L];H===void 0&&(H=A.clone(),F[L]=H,x.addEventListener("dispose",T)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Zs?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=w}return A}function _(M,x,w,R,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Zs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let F=t.update(M),H=M.material;if(Array.isArray(H)){let $=F.groups;for(let G=0,j=$.length;G<j;G++){let W=$[G],tt=H[W.materialIndex];if(tt&&tt.visible){let dt=E(M,tt,R,P);M.onBeforeShadow(s,M,x,w,F,dt,W),s.renderBufferDirect(w,null,F,dt,M,W),M.onAfterShadow(s,M,x,w,F,dt,W)}}}else if(H.visible){let $=E(M,H,R,P);M.onBeforeShadow(s,M,x,w,F,$,null),s.renderBufferDirect(w,null,F,$,M,null),M.onAfterShadow(s,M,x,w,F,$,null)}}let L=M.children;for(let F=0,H=L.length;F<H;F++)_(L[F],x,w,R,A,P)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let R=c[w],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function cx(s,t){function e(){let I=!1,q=new re,it=null,rt=new re(0,0,0,0);return{setMask:function(pt){it!==pt&&!I&&(s.colorMask(pt,pt,pt,pt),it=pt)},setLocked:function(pt){I=pt},setClear:function(pt,gt,Ut,nt,Yt){Yt===!0&&(pt*=nt,gt*=nt,Ut*=nt),q.set(pt,gt,Ut,nt),rt.equals(q)===!1&&(s.clearColor(pt,gt,Ut,nt),rt.copy(q))},reset:function(){I=!1,it=null,rt.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,it=null,rt=null,pt=null;return{setReversed:function(gt){if(q!==gt){let Ut=t.get("EXT_clip_control");gt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),q=gt;let nt=pt;pt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(gt){gt?mt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(gt){it!==gt&&!I&&(s.depthMask(gt),it=gt)},setFunc:function(gt){if(q&&(gt=lf[gt]),rt!==gt){switch(gt){case Ba:s.depthFunc(s.NEVER);break;case Ha:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case $a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=gt}},setLocked:function(gt){I=gt},setClear:function(gt){pt!==gt&&(pt=gt,q&&(gt=1-gt),s.clearDepth(gt))},reset:function(){I=!1,it=null,rt=null,pt=null,q=!1}}}function n(){let I=!1,q=null,it=null,rt=null,pt=null,gt=null,Ut=null,nt=null,Yt=null;return{setTest:function(Ct){I||(Ct?mt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ct){q!==Ct&&!I&&(s.stencilMask(Ct),q=Ct)},setFunc:function(Ct,xt,Jt){(it!==Ct||rt!==xt||pt!==Jt)&&(s.stencilFunc(Ct,xt,Jt),it=Ct,rt=xt,pt=Jt)},setOp:function(Ct,xt,Jt){(gt!==Ct||Ut!==xt||nt!==Jt)&&(s.stencilOp(Ct,xt,Jt),gt=Ct,Ut=xt,nt=Jt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){Yt!==Ct&&(s.clearStencil(Ct),Yt=Ct)},reset:function(){I=!1,q=null,it=null,rt=null,pt=null,gt=null,Ut=null,nt=null,Yt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,E=null,_=null,T=null,M=null,x=null,w=new $t(0,0,0),R=0,A=!1,P=null,N=null,L=null,F=null,H=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=j>=2);let tt=null,dt={},bt=s.getParameter(s.SCISSOR_BOX),jt=s.getParameter(s.VIEWPORT),J=new re().fromArray(bt),at=new re().fromArray(jt);function _t(I,q,it,rt){let pt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(I,gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<it;Ut++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D(q+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return gt}let Pt={};Pt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(s.DEPTH_TEST),a.setFunc(Bs),Me(!1),ke(_c),mt(s.CULL_FACE),ie(fs);function mt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Gt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function It(I,q){return I===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===q&&f[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),f[s.DRAW_FRAMEBUFFER]=q,f[s.READ_FRAMEBUFFER]=q,!0):f[I]===q?!1:(s.bindFramebuffer(I,q),f[I]=q,!0)}function At(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),f[I]||null}function Xt(I,q){let it=p,rt=!1;if(I){it=d.get(q),it===void 0&&(it=[],d.set(q,it));let pt=I.textures;if(it.length!==pt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Ut=pt.length;gt<Ut;gt++)it[gt]=s.COLOR_ATTACHMENT0+gt;it.length=pt.length,rt=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,rt=!0);rt&&s.drawBuffers(it)}function oe(I){return v!==I?(s.useProgram(I),v=I,!0):!1}let Ot={[ds]:s.FUNC_ADD,[Cu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};Ot[Iu]=s.MIN,Ot[Lu]=s.MAX;let _e={[Du]:s.ZERO,[Nu]:s.ONE,[Uu]:s.SRC_COLOR,[Sc]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Fu]:s.DST_ALPHA,[ku]:s.ONE_MINUS_SRC_COLOR,[wc]:s.ONE_MINUS_SRC_ALPHA,[Bu]:s.ONE_MINUS_DST_COLOR,[Ou]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Wu]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function ie(I,q,it,rt,pt,gt,Ut,nt,Yt,Ct){if(I===fs){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(mt(s.BLEND),m=!0),I!==Ru){if(I!==g||Ct!==A){if((y!==ds||T!==ds)&&(s.blendEquation(s.FUNC_ADD),y=ds,T=ds),Ct)switch(I){case Vn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFunc(s.ONE,s.ONE);break;case Mc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case Vn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mc:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}E=null,_=null,M=null,x=null,w.set(0,0,0),R=0,g=I,A=Ct}return}pt=pt||q,gt=gt||it,Ut=Ut||rt,(q!==y||pt!==T)&&(s.blendEquationSeparate(Ot[q],Ot[pt]),y=q,T=pt),(it!==E||rt!==_||gt!==M||Ut!==x)&&(s.blendFuncSeparate(_e[it],_e[rt],_e[gt],_e[Ut]),E=it,_=rt,M=gt,x=Ut),(nt.equals(w)===!1||Yt!==R)&&(s.blendColor(nt.r,nt.g,nt.b,Yt),w.copy(nt),R=Yt),g=I,A=!1}function Ue(I,q){I.side===pe?Gt(s.CULL_FACE):mt(s.CULL_FACE);let it=I.side===Ve;q&&(it=!it),Me(it),I.blending===Vn&&I.transparent===!1?ie(fs):ie(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let rt=I.stencilWrite;o.setTest(rt),rt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ti(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){P!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),P=I)}function ke(I){I!==Tu?(mt(s.CULL_FACE),I!==N&&(I===_c?s.cullFace(s.BACK):I===Eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),N=I}function be(I){I!==L&&(G&&s.lineWidth(I),L=I)}function ti(I,q,it){I?(mt(s.POLYGON_OFFSET_FILL),(F!==q||H!==it)&&(F=q,H=it,a.getReversed()&&(q=-q,it=-it),s.polygonOffset(q,it))):Gt(s.POLYGON_OFFSET_FILL)}function ei(I){I?mt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function Di(I){I===void 0&&(I=s.TEXTURE0+$-1),tt!==I&&(s.activeTexture(I),tt=I)}function k(I,q,it){it===void 0&&(tt===null?it=s.TEXTURE0+$-1:it=tt);let rt=dt[it];rt===void 0&&(rt={type:void 0,texture:void 0},dt[it]=rt),(rt.type!==I||rt.texture!==q)&&(tt!==it&&(s.activeTexture(it),tt=it),s.bindTexture(I,q||Pt[I]),rt.type=I,rt.texture=q)}function Ni(){let I=dt[tt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Re(){try{s.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ct(){try{s.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function ze(){try{s.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Nt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function C(){try{s.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function b(){try{s.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function O(){try{s.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function et(){try{s.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Q(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ot(I,q){u[I]!==q&&(s.pixelStorei(I,q),u[I]=q)}function ht(I){J.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function X(I){at.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),at.copy(I))}function Z(I,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let rt=it.get(I);rt===void 0&&(rt=s.getUniformBlockIndex(q,I.name),s.uniformBlockBinding(q,rt,rt),it.set(I,rt))}function lt(I,q,it){let pt=c.get(q).get(I);l[pt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,it),l[pt]=it)}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,dt={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,E=null,_=null,T=null,M=null,x=null,w=new $t(0,0,0),R=0,A=!1,P=null,N=null,L=null,F=null,H=null,J.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Gt,bindFramebuffer:It,getBoundFramebuffer:At,drawBuffers:Xt,useProgram:oe,setBlending:ie,setMaterial:Ue,setFlipSided:Me,setCullFace:ke,setLineWidth:be,setPolygonOffset:ti,setScissorTest:ei,activeTexture:Di,bindTexture:k,unbindTexture:Ni,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:O,texImage3D:et,pixelStorei:ot,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:lt,texStorage2D:C,texStorage3D:b,texSubImage2D:ct,texSubImage3D:ze,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Vt,scissor:ht,viewport:X,reset:wt}}function hx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Mr("canvas")}function y(C,b,O){let et=1,Q=Vt(C);if((Q.width>O||Q.height>O)&&(et=O/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(et*Q.width),ht=Math.floor(et*Q.height);f===void 0&&(f=g(ot,ht));let X=b?g(ot,ht):f;return X.width=ot,X.height=ht,X.getContext("2d").drawImage(C,0,0,ot,ht),Dt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ot+"x"+ht+")."),X}else return"data"in C&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function E(C){return C.type===Ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(C,b,O,et,Q,ot=!1){if(C!==null){if(s[C]!==void 0)return s[C];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=b;if(b===s.RED&&(O===s.FLOAT&&(X=s.R32F),O===s.HALF_FLOAT&&(X=s.R16F),O===s.UNSIGNED_BYTE&&(X=s.R8),O===s.UNSIGNED_SHORT&&ht&&(X=ht.R16_EXT),O===s.SHORT&&ht&&(X=ht.R16_SNORM_EXT)),b===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.R8UI),O===s.UNSIGNED_SHORT&&(X=s.R16UI),O===s.UNSIGNED_INT&&(X=s.R32UI),O===s.BYTE&&(X=s.R8I),O===s.SHORT&&(X=s.R16I),O===s.INT&&(X=s.R32I)),b===s.RG&&(O===s.FLOAT&&(X=s.RG32F),O===s.HALF_FLOAT&&(X=s.RG16F),O===s.UNSIGNED_BYTE&&(X=s.RG8),O===s.UNSIGNED_SHORT&&ht&&(X=ht.RG16_EXT),O===s.SHORT&&ht&&(X=ht.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RG8UI),O===s.UNSIGNED_SHORT&&(X=s.RG16UI),O===s.UNSIGNED_INT&&(X=s.RG32UI),O===s.BYTE&&(X=s.RG8I),O===s.SHORT&&(X=s.RG16I),O===s.INT&&(X=s.RG32I)),b===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGB8UI),O===s.UNSIGNED_SHORT&&(X=s.RGB16UI),O===s.UNSIGNED_INT&&(X=s.RGB32UI),O===s.BYTE&&(X=s.RGB8I),O===s.SHORT&&(X=s.RGB16I),O===s.INT&&(X=s.RGB32I)),b===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),O===s.UNSIGNED_INT&&(X=s.RGBA32UI),O===s.BYTE&&(X=s.RGBA8I),O===s.SHORT&&(X=s.RGBA16I),O===s.INT&&(X=s.RGBA32I)),b===s.RGB&&(O===s.UNSIGNED_SHORT&&ht&&(X=ht.RGB16_EXT),O===s.SHORT&&ht&&(X=ht.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(X=s.R11F_G11F_B10F)),b===s.RGBA){let Z=ot?yr:ee.getTransfer(Q);O===s.FLOAT&&(X=s.RGBA32F),O===s.HALF_FLOAT&&(X=s.RGBA16F),O===s.UNSIGNED_BYTE&&(X=Z===ue?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ht&&(X=ht.RGBA16_EXT),O===s.SHORT&&ht&&(X=ht.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(C,b){let O;return C?b===null||b===Xi||b===ms?O=s.DEPTH24_STENCIL8:b===Ai?O=s.DEPTH32F_STENCIL8:b===Js&&(O=s.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===ms?O=s.DEPTH_COMPONENT24:b===Ai?O=s.DEPTH_COMPONENT32F:b===Js&&(O=s.DEPTH_COMPONENT16),O}function w(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==He?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function R(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),v.register(C,b,b)}function A(C){let b=i.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function P(C){L(C.target)}function N(C){F(C.target)}function L(C){C.removeEventListener("dispose",P),A(C),$(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function F(C){C.removeEventListener("dispose",N),A(C),j(C)}function H(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):L(b))}p.clear(),u.clear()}function $(C){let b=i.get(C);if(b.__webglInit===void 0)return;let O=C.source,et=d.get(O);if(et){let Q=et[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(C),Object.keys(et).length===0&&d.delete(O)}i.remove(C)}function G(C){let b=i.get(C);s.deleteTexture(b.__webglTexture);let O=C.source,et=d.get(O);delete et[b.__cacheKey],a.memory.textures--}function j(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let O=C.depthTexture;if(O&&O.renderTarget===C&&L(O),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ot=0;ot<b.__webglFramebuffer[Q].length;ot++)s.deleteFramebuffer(b.__webglFramebuffer[Q][ot]);else s.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[Q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let et=C.textures;for(let Q=0,ot=et.length;Q<ot;Q++){let ht=i.get(et[Q]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(et[Q])}i.remove(C)}let W=0;function tt(){W=0}function dt(){return W}function bt(C){W=C}function jt(){let C=W;return C>=n.maxTextures&&Dt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,C}function J(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function at(C,b){let O=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let et=C.image;if(et===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(O,C,b);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+b)}function _t(C,b){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ie(O,C,b);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+b)}function Pt(C,b){let O=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){ie(O,C,b);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+b)}function mt(C,b){let O=i.get(C);if(C.version>0&&O.__version!==C.version){Ue(O,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+b)}let Gt={[Hs]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[Xa]:s.MIRRORED_REPEAT},It={[Pe]:s.NEAREST,[Eo]:s.NEAREST_MIPMAP_NEAREST,[Nc]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[Yu]:s.LINEAR_MIPMAP_NEAREST,[ps]:s.LINEAR_MIPMAP_LINEAR},At={[Qu]:s.NEVER,[$c]:s.ALWAYS,[ju]:s.LESS,[Wc]:s.LEQUAL,[tf]:s.EQUAL,[qc]:s.GEQUAL,[ef]:s.GREATER,[nf]:s.NOTEQUAL};function Xt(C,b){let O=b.magFilter,et=b.minFilter;if(b.type===Ai&&b.format!==nn&&b.format!==hn&&t.has("OES_texture_float_linear")===!1&&((O!==Pe||et!==Pe&&et!==Eo)&&en("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Pe,et=et!==Pe&&et!==He&&b.mipmaps.length>0?Eo:Pe),s.texParameteri(C,s.TEXTURE_WRAP_S,Gt[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Gt[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Gt[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,It[O]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,It[et]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,At[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pe||b.minFilter!==Nc&&b.minFilter!==ps||b.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(C,b){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P),R(b));let et=b.source,Q=d.get(et);Q===void 0&&(Q={},d.set(et,Q));let ot=J(b);if(ot!==C.__cacheKey){Q[ot]===void 0&&(Q[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[ot].usedTimes++;let ht=Q[C.__cacheKey];ht!==void 0&&(Q[C.__cacheKey].usedTimes--,ht.usedTimes===0&&G(b)),C.__cacheKey=ot,C.__webglTexture=Q[ot].texture}return O}function Ot(C,b,O){return Math.floor(Math.floor(C/O)/b)}function _e(C,b,O,et){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,O,et,b.data);else{ot.sort((wt,I)=>wt.start-I.start);let ht=0;for(let wt=1;wt<ot.length;wt++){let I=ot[ht],q=ot[wt],it=I.start+I.count,rt=Ot(q.start,b.width,4),pt=Ot(I.start,b.width,4);q.start<=it+1&&rt===pt&&Ot(q.start+q.count-1,b.width,4)===rt?I.count=Math.max(I.count,q.start+q.count-I.start):(++ht,ot[ht]=q)}ot.length=ht+1;let X=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let wt=0,I=ot.length;wt<I;wt++){let q=ot[wt],it=Math.floor(q.start/4),rt=Math.ceil(q.count/4),pt=it%b.width,gt=Math.floor(it/b.width),Ut=rt,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(s.TEXTURE_2D,0,pt,gt,Ut,nt,O,et,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,X),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function ie(C,b,O){let et=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=s.TEXTURE_3D);let Q=oe(C,b),ot=b.source;e.bindTexture(et,C.__webglTexture,s.TEXTURE0+O);let ht=i.get(ot);if(ot.version!==ht.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),Yt=b.colorSpace===En?null:ee.getPrimaries(b.colorSpace),Ct=b.colorSpace===En||nt===Yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=y(b.image,!1,n.maxTextureSize);Z=Nt(b,Z);let lt=r.convert(b.format,b.colorSpace),wt=r.convert(b.type),I=M(b.internalFormat,lt,wt,b.normalized,b.colorSpace,b.isVideoTexture);Xt(et,b);let q,it=b.mipmaps,rt=b.isVideoTexture!==!0,pt=ht.__version===void 0||Q===!0,gt=ot.dataReady,Ut=w(b,Z);if(b.isDepthTexture)I=x(b.format===hn,b.type),pt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,lt,wt,null));else if(b.isDataTexture)if(it.length>0){rt&&pt&&e.texStorage2D(s.TEXTURE_2D,Ut,I,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],rt?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,lt,wt,q.data):e.texImage2D(s.TEXTURE_2D,nt,I,q.width,q.height,0,lt,wt,q.data);b.generateMipmaps=!1}else rt?(pt&&e.texStorage2D(s.TEXTURE_2D,Ut,I,Z.width,Z.height),gt&&_e(b,Z,lt,wt)):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,lt,wt,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,I,it[0].width,it[0].height,Z.depth);for(let nt=0,Yt=it.length;nt<Yt;nt++)if(q=it[nt],b.format!==Ci)if(lt!==null)if(rt){if(gt)if(b.layerUpdates.size>0){let Ct=eh(q.width,q.height,b.format,b.type);for(let xt of b.layerUpdates){let Jt=q.data.subarray(xt*Ct/q.data.BYTES_PER_ELEMENT,(xt+1)*Ct/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,xt,q.width,q.height,1,lt,Jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,lt,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,Z.depth,0,q.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,lt,wt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,Z.depth,0,lt,wt,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{rt&&pt&&e.texStorage2D(s.TEXTURE_2D,Ut,I,it[0].width,it[0].height);for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],b.format!==Ci?lt!==null?rt?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,lt,q.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,I,q.width,q.height,0,q.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,lt,wt,q.data):e.texImage2D(s.TEXTURE_2D,nt,I,q.width,q.height,0,lt,wt,q.data)}else if(b.isDataArrayTexture)if(rt){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,I,Z.width,Z.height,Z.depth),gt)if(b.layerUpdates.size>0){let nt=eh(Z.width,Z.height,b.format,b.type);for(let Yt of b.layerUpdates){let Ct=Z.data.subarray(Yt*nt/Z.data.BYTES_PER_ELEMENT,(Yt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Yt,Z.width,Z.height,1,lt,wt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,wt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,lt,wt,Z.data);else if(b.isData3DTexture)rt?(pt&&e.texStorage3D(s.TEXTURE_3D,Ut,I,Z.width,Z.height,Z.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,wt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,lt,wt,Z.data);else if(b.isFramebufferTexture){if(pt)if(rt)e.texStorage2D(s.TEXTURE_2D,Ut,I,Z.width,Z.height);else{let nt=Z.width,Yt=Z.height;for(let Ct=0;Ct<Ut;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,I,nt,Yt,0,lt,wt,null),nt>>=1,Yt>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),u.add(b),nt.onpaint=Jt=>{let Fe=Jt.changedElements;for(let Bi of u)Fe.includes(Bi.image)&&(Bi.needsUpdate=!0)},nt.requestPaint();return}let Yt;try{Yt=nt.getElementImageDefaultSize(Z)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;nt.requestPaint();return}let Ct=Math.ceil(Yt.width),xt=Math.ceil(Yt.height);if(Ct===0||xt===0)return;(pt||C.__width!==Ct||C.__height!==xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ct,xt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ct,C.__height=xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Ct,height:xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(rt&&pt){let nt=Vt(it[0]);e.texStorage2D(s.TEXTURE_2D,Ut,I,nt.width,nt.height)}for(let nt=0,Yt=it.length;nt<Yt;nt++)q=it[nt],rt?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,lt,wt,q):e.texImage2D(s.TEXTURE_2D,nt,I,lt,wt,q);b.generateMipmaps=!1}else if(rt){if(pt){let nt=Vt(Z);e.texStorage2D(s.TEXTURE_2D,Ut,I,nt.width,nt.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,wt,Z)}else e.texImage2D(s.TEXTURE_2D,0,I,lt,wt,Z);E(b)&&b.mipmapsAutoUpdate===!0&&_(et),ht.__version=ot.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Ue(C,b,O){if(b.image.length!==6)return;let et=oe(C,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+O);let ot=i.get(Q);if(Q.version!==ot.__version||et===!0){e.activeTexture(s.TEXTURE0+O);let ht=ee.getPrimaries(ee.workingColorSpace),X=b.colorSpace===En?null:ee.getPrimaries(b.colorSpace),Z=b.colorSpace===En||ht===X?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,wt=b.image[0]&&b.image[0].isDataTexture,I=[];for(let xt=0;xt<6;xt++)!lt&&!wt?I[xt]=y(b.image[xt],!0,n.maxCubemapSize):I[xt]=wt?b.image[xt].image:b.image[xt],I[xt]=Nt(b,I[xt]);let q=I[0],it=r.convert(b.format,b.colorSpace),rt=r.convert(b.type),pt=M(b.internalFormat,it,rt,b.normalized,b.colorSpace),gt=b.isVideoTexture!==!0,Ut=ot.__version===void 0||et===!0,nt=Q.dataReady,Yt=w(b,q);Xt(s.TEXTURE_CUBE_MAP,b);let Ct;if(b.isDepthTexture){if(pt=x(b.format===hn,b.type),Ut)if(gt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,q.width,q.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,q.width,q.height,0,it,rt,null)}else if(lt){gt&&Ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,pt,q.width,q.height);for(let xt=0;xt<6;xt++){Ct=I[xt].mipmaps;for(let Jt=0;Jt<Ct.length;Jt++){let Fe=Ct[Jt];b.format!==Ci?it!==null?gt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Fe.width,Fe.height,it,Fe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,Fe.width,Fe.height,0,Fe.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,0,0,Fe.width,Fe.height,it,rt,Fe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt,pt,Fe.width,Fe.height,0,it,rt,Fe.data)}}}else{if(Ct=b.mipmaps,gt&&Ut){Ct.length>0&&Yt++;let xt=Vt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,pt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(wt){gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,I[xt].width,I[xt].height,it,rt,I[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,I[xt].width,I[xt].height,0,it,rt,I[xt].data);for(let Jt=0;Jt<Ct.length;Jt++){let Bi=Ct[Jt].image[xt].image;gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,Bi.width,Bi.height,it,rt,Bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,Bi.width,Bi.height,0,it,rt,Bi.data)}}else{gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,it,rt,I[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pt,it,rt,I[xt]);for(let Jt=0;Jt<Ct.length;Jt++){let Fe=Ct[Jt];gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,0,0,it,rt,Fe.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Jt+1,pt,it,rt,Fe.image[xt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),ot.__version=Q.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Me(C,b,O,et,Q,ot){let ht=r.convert(O.format,O.colorSpace),X=r.convert(O.type),Z=M(O.internalFormat,ht,X,O.normalized,O.colorSpace),lt=i.get(b),wt=i.get(O);if(wt.__renderTarget=b,!lt.__hasExternalTextures){let I=Math.max(1,b.width>>ot),q=Math.max(1,b.height>>ot);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ot,Z,I,q,b.depth,0,ht,X,null):e.texImage2D(Q,ot,Z,I,q,0,ht,X,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ct(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Q,wt.__webglTexture,0,Ce(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Q,wt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(C,b,O){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let et=b.depthTexture,Q=et&&et.isDepthTexture?et.type:null,ot=x(b.stencilBuffer,Q),ht=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ct(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(b),ot,b.width,b.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(b),ot,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ot,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,C)}else{let et=b.textures;for(let Q=0;Q<et.length;Q++){let ot=et[Q],ht=r.convert(ot.format,ot.colorSpace),X=r.convert(ot.type),Z=M(ot.internalFormat,ht,X,ot.normalized,ot.colorSpace);ct(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(b),Z,b.width,b.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(b),Z,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function be(C,b,O){let et=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(b.depthTexture);Q.__renderTarget=b;let ot=et?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),et?mt(b.depthTexture,0):at(b.depthTexture,0);let ht=Q.__webglTexture,X=Ce(b),Z=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,lt=b.depthTexture.format===hn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===nn)ct(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ht,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ht,0);else if(b.depthTexture.format===hn)ct(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ht,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(C){let b=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=et}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)be(b.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?be(b.__webglFramebuffer[0],C,0):be(b.__webglFramebuffer,C,0);else if(O){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=s.createRenderbuffer(),ke(b.__webglDepthbuffer[et],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ke(b.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ei(C,b,O){let et=i.get(C);b!==void 0&&Me(et.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&ti(C)}function Di(C){let b=C.texture,O=i.get(C),et=i.get(b);C.addEventListener("dispose",N),R(C);let Q=C.textures,ot=C.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=b.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(b.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let Z=0;Z<b.mipmaps.length;Z++)O.__webglFramebuffer[X][Z]=s.createFramebuffer()}else O.__webglFramebuffer[X]=s.createFramebuffer()}else{if(b.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<b.mipmaps.length;X++)O.__webglFramebuffer[X]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ht)for(let X=0,Z=Q.length;X<Z;X++){let lt=i.get(Q[X]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ct(C)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<Q.length;X++){let Z=Q[X];O.__webglColorRenderbuffer[X]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let lt=r.convert(Z.format,Z.colorSpace),wt=r.convert(Z.type),I=M(Z.internalFormat,lt,wt,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),q=Ce(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,I,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+X,s.RENDERBUFFER,O.__webglColorRenderbuffer[X])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,b);for(let X=0;X<6;X++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Me(O.__webglFramebuffer[X][Z],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else Me(O.__webglFramebuffer[X],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);E(b)?_(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let X=0,Z=Q.length;X<Z;X++){let lt=Q[X],wt=i.get(lt),I=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,wt.__webglTexture),Xt(I,lt),Me(O.__webglFramebuffer,C,lt,s.COLOR_ATTACHMENT0+X,I,0),E(lt)&&_(I)}e.unbindTexture()}else{let X=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(X,et.__webglTexture),Xt(X,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Me(O.__webglFramebuffer[Z],C,b,s.COLOR_ATTACHMENT0,X,Z);else Me(O.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,X,0);E(b)?_(X):b.mipmaps.length>0&&s.texParameteri(X,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ti(C)}function k(C){let b=C.textures;for(let O=0,et=b.length;O<et;O++){let Q=b[O];if(E(Q)&&Q.mipmapsAutoUpdate===!0){let ot=T(C),ht=i.get(Q).__webglTexture;e.bindTexture(ot,ht),_(ot),e.unbindTexture()}}}let Ni=[];function Re(C){if(C.samples>0){if(ct(C)===!1){let b=C.textures,O=C.width,et=C.height,Q=s.COLOR_BUFFER_BIT,ot=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=i.get(C),X=b.length>1;if(X)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),X){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(b[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,wt,0)}s.blitFramebuffer(0,0,O,et,0,0,O,et,Q,s.NEAREST),l===!0&&(Ni.length=0,Ni.push(s.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ni.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ni))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),X)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let wt=i.get(b[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ce(C){return Math.min(n.maxSamples,C.samples)}function ct(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Nt(C,b){let O=C.colorSpace,et=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==as&&O!==En&&(ee.getTransfer(O)===ue?(et!==Ci||Q!==Ei)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",O)),b}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=tt,this.getTextureUnits=dt,this.setTextureUnits=bt,this.setTexture2D=at,this.setTexture2DArray=_t,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=ei,this.setupRenderTarget=Di,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ct,this.dispose=H}function ux(s,t){function e(i,n=En){let r,a=ee.getTransfer(n);if(i===Ei)return s.UNSIGNED_BYTE;if(i===Ro)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Co)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uc)return s.BYTE;if(i===kc)return s.SHORT;if(i===Js)return s.UNSIGNED_SHORT;if(i===Ao)return s.INT;if(i===Xi)return s.UNSIGNED_INT;if(i===Ai)return s.FLOAT;if(i===Ri)return s.HALF_FLOAT;if(i===zc)return s.ALPHA;if(i===Bc)return s.RGB;if(i===Ci)return s.RGBA;if(i===nn)return s.DEPTH_COMPONENT;if(i===hn)return s.DEPTH_STENCIL;if(i===Po)return s.RED;if(i===Io)return s.RED_INTEGER;if(i===$n)return s.RG;if(i===Lo)return s.RG_INTEGER;if(i===Do)return s.RGBA_INTEGER;if(i===Gr||i===Vr||i===Wr||i===qr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===No||i===Uo||i===ko||i===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oo||i===zo||i===Bo||i===Ho||i===Go||i===$r||i===Vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oo||i===zo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return r.COMPRESSED_RG11_EAC;if(i===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wo||i===qo||i===$o||i===Xo||i===Yo||i===Zo||i===Jo||i===Ko||i===Qo||i===jo||i===tl||i===el||i===il||i===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===il)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nl)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sl)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ol||i===ll||i===Xr||i===cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ms?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dx=`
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

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fe({vertexShader:fx,fragmentShader:dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xh=class extends sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new gh,g={},y=e.getContextAttributes(),E=null,_=null,T=[],M=[],x=new vt,w=null,R=null,A=new ui;A.viewport=new re;let P=new ui;P.viewport=new re;let N=[A,P],L=new wo,F=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=T[J];return at===void 0&&(at=new Ws,T[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=T[J];return at===void 0&&(at=new Ws,T[J]=at),at.getGripSpace()},this.getHand=function(J){let at=T[J];return at===void 0&&(at=new Ws,T[J]=at),at.getHandSpace()};function $(J){let at=M.indexOf(J.inputSource);if(at===-1)return;let _t=T[at];_t!==void 0&&(_t.update(J.inputSource,J.frame,c||a),_t.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",j);for(let J=0;J<T.length;J++){let at=M[J];at!==null&&(M[J]=null,T[J].disconnect(at))}F=null,H=null,m.reset();for(let J in g)delete g[J];if(t.setRenderTarget(E),d=null,f=null,u=null,n=null,_=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),R!==null){let J=R.camera;J.fov=R.fov,J.zoom=R.zoom,J.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",G),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?hn:nn,Pt=y.stencil?ms:Xi);let Gt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Gt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Mi(f.textureWidth,f.textureHeight,{format:Ci,type:Ei,depthTexture:new wn(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Mi(d.framebufferWidth,d.framebufferHeight,{format:Ci,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),jt.setContext(n),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(J){for(let at=0;at<J.removed.length;at++){let _t=J.removed[at],Pt=M.indexOf(_t);Pt>=0&&(M[Pt]=null,T[Pt].disconnect(_t))}for(let at=0;at<J.added.length;at++){let _t=J.added[at],Pt=M.indexOf(_t);if(Pt===-1){for(let Gt=0;Gt<T.length;Gt++)if(Gt>=M.length){M.push(_t),Pt=Gt;break}else if(M[Gt]===null){M[Gt]=_t,Pt=Gt;break}if(Pt===-1)break}let mt=T[Pt];mt&&mt.connect(_t)}}function W(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let at=J.near,_t=J.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),L.near=P.near=A.near=at,L.far=P.far=A.far=_t,(F!==L.near||H!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,H=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Pt=J.parent,mt=L.cameras;W(L,Pt);for(let Gt=0;Gt<mt.length;Gt++)W(mt[Gt],Pt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&J.isPerspectiveCamera&&(R={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,L,Pt)};function tt(J,at,_t){_t===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(_t.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Za*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let dt=null;function bt(J,at){if(h=at.getViewerPose(c||a),p=at,h!==null){let _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Pt=!1;_t.length!==L.cameras.length&&(L.cameras.length=0,Pt=!0);for(let At=0;At<_t.length;At++){let Xt=_t[At],oe=null;if(d!==null)oe=d.getViewport(Xt);else{let _e=u.getViewSubImage(f,Xt);oe=_e.viewport,At===0&&(t.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(_))}let Ot=N[At];Ot===void 0&&(Ot=new ui,Ot.layers.enable(At),Ot.viewport=new re,N[At]=Ot),Ot.matrix.fromArray(Xt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Xt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(oe.x,oe.y,oe.width,oe.height),At===0&&(L.matrix.copy(Ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pt===!0&&L.cameras.push(Ot)}let mt=n.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let At=u.getDepthInformation(_t[0]);At&&At.isValid&&At.texture&&m.init(At,n.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let At=0;At<_t.length;At++){let Xt=_t[At].camera;if(Xt){let oe=g[Xt];oe||(oe=new Pr,g[Xt]=oe);let Ot=u.getCameraImage(Xt);oe.sourceTexture=Ot}}}}for(let _t=0;_t<T.length;_t++){let Pt=M[_t],mt=T[_t];Pt!==null&&mt!==void 0&&mt.update(Pt,at,c||a)}dt&&dt(J,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),p=null}let jt=new Nf;jt.setAnimationLoop(bt),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},px=new ce,Wf=new Bt;Wf.set(-1,0,0,0,1,0,0,0,1);function mx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Qc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,E,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ve&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ve&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),E=y.envMap,_=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function gx(s,t,e,i){let n={},r={};function a(y,E){let _=E.program;i.uniformBlockBinding(y,_,n[y.id])}function o(y,E){let _=n[y.id];_===void 0&&(p(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(y,T);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let E=s.createBuffer(),_=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(y){let E=n[y.id],_=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let M=0,x=_.length;M<x;M++){let w=_[M];if(Array.isArray(w))for(let R=0,A=w.length;R<A;R++)h(w[R],M,R,T);else h(w,M,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,E,_,T){if(f(y,E,_,T)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let R=0;R<x.length;R++){let A=x[R],P=v(A,!0);u(A,y.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function u(y,E,_){typeof y=="number"||typeof y=="boolean"?E[_]=y:y.isMatrix3?(E[_]=y.elements[0],E[_+1]=y.elements[1],E[_+2]=y.elements[2],E[_+3]=0,E[_+4]=y.elements[3],E[_+5]=y.elements[4],E[_+6]=y.elements[5],E[_+7]=0,E[_+8]=y.elements[6],E[_+9]=y.elements[7],E[_+10]=y.elements[8],E[_+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-_),_):y.toArray(E,_)}function f(y,E,_,T){let M=y.value,x=E+"_"+_;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let w=T[x],R=!1;for(let A=0;A<M.length;A++)d(M[A],w,A)===!0&&(R=!0);return R}return d(M,T,x)}function d(y,E,_){if(E[_]===void 0)return typeof y=="number"||typeof y=="boolean"?E[_]=y:ArrayBuffer.isView(y)?E[_]=y.slice():E[_]=y.clone(),!0;{let T=E[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let E=y.uniforms,_=0,T=16;for(let x=0,w=E.length;x<w;x++){let R=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,P=R.length;A<P;A++){let N=R[A],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(E[x])||Array.isArray(N.value),H=_;for(let G=0,j=L.length;G<j;G++){let W=L[G],tt=v(W,F),dt=_%T,bt=dt%tt.boundary,jt=dt+bt;_+=bt,jt!==0&&T-jt<tt.storage&&(_+=T-jt),G===0&&(H=_),_+=tt.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((_-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let M=_%T;return M>0&&(_+=T-M),y.__size=_,y.__cache={},this}function v(y,E){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let E=y.target;E.removeEventListener("dispose",m),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:g}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),un=null;function vx(){return un===null&&(un=new ls(xx,16,16,$n,Ri),un.name="DFG_LUT",un.minFilter=He,un.magFilter=He,un.wrapS=tn,un.wrapT=tn,un.generateMipmaps=!1,un.needsUpdate=!0),un}var gl=class{constructor(t={}){let{canvas:e=rf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Do,Lo,Io]),g=new Set([Ei,Xi,Js,ms,Ro,Co]),y=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,x=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,L=null,F=null,H=null;this._outputColorSpace=_i;let $=0,G=0,j=null,W=-1,tt=null,dt=new re,bt=new re,jt=null,J=new $t(0),at=0,_t=e.width,Pt=e.height,mt=1,Gt=null,It=null,At=new re(0,0,_t,Pt),Xt=new re(0,0,_t,Pt),oe=!1,Ot=new cs,_e=new to,ie=!1,Ue=!1,Me=new ce,ke=new D,be=new re,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ei=!1;function Di(){return j===null?mt:1}let k=i;function Ni(S,U){return e.getContext(S,U)}let Re,Ce,ct,ze,Nt,Vt,C,b,O,et,Q,ot,ht,X,Z,lt,wt,I,q,it,rt,pt,gt;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let U="webgl2";if(k=Ni(U,S),k===null)throw Ni(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(S){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),kt("WebGLRenderer: "+S.message),S}function Ut(){Re=new Cg(k),Re.init(),rt=new ux(k,Re),Ce=new vg(k,Re,t,rt),ct=new cx(k,Re),Ce.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),L=k.createFramebuffer(),F=k.createFramebuffer(),H=k.createFramebuffer(),ze=new Lg(k),Nt=new Z1,Vt=new hx(k,Re,ct,Nt,Ce,rt,ze),C=new Rg(A),b=new Ip(k),pt=new gg(k,b),O=new Pg(k,b,ze,pt),et=new Ng(k,O,b,pt,ze),I=new Dg(k,Ce,Vt),Z=new yg(Nt),Q=new Y1(A,C,Re,Ce,pt,Z),ot=new mx(A,Nt),ht=new K1,X=new nx(Re),wt=new mg(A,C,ct,et,p,l),lt=new lx(A,et,Ce),gt=new gx(k,ze,Ce,ct),q=new xg(k,Re,ze),it=new Ig(k,Re,ze),ze.programs=Q.programs,A.capabilities=Ce,A.extensions=Re,A.properties=Nt,A.renderLists=ht,A.shadowMap=lt,A.state=ct,A.info=ze}v!==Ei&&(R=new kg(v,e.width,e.height,o,n,r));let nt=new xh(A,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=Re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(S){S===void 0||S===mt||(mt=S,this.setSize(_t,Pt,!1))},this.getSize=function(S){return S.set(_t,Pt)},this.setSize=function(S,U,V=!0){if(nt.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=S,Pt=U,e.width=Math.floor(S*mt),e.height=Math.floor(U*mt),V===!0&&(e.style.width=S+"px",e.style.height=U+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(_t*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(S,U,V){_t=S,Pt=U,mt=V,e.width=Math.floor(S*V),e.height=Math.floor(U*V),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(v===Ei){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(dt)},this.getViewport=function(S){return S.copy(At)},this.setViewport=function(S,U,V,z){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,U,V,z),ct.viewport(dt.copy(At).multiplyScalar(Di()).round())},this.getScissor=function(S){return S.copy(Xt)},this.setScissor=function(S,U,V,z){S.isVector4?Xt.set(S.x,S.y,S.z,S.w):Xt.set(S,U,V,z),ct.scissor(bt.copy(Xt).multiplyScalar(Di()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){ct.setScissorTest(oe=S)},this.setOpaqueSort=function(S){Gt=S},this.setTransparentSort=function(S){It=S},this.getClearColor=function(S){return S.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,V=!0){let z=0;if(S){let B=!1;if(j!==null){let ut=j.texture.format;B=m.has(ut)}if(B){let ut=j.texture.type,Tt=g.has(ut),ft=wt.getClearColor(),Mt=wt.getClearAlpha(),Lt=ft.r,Ft=ft.g,ne=ft.b;Tt?(y[0]=Lt,y[1]=Ft,y[2]=ne,y[3]=Mt,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=Lt,E[1]=Ft,E[2]=ne,E[3]=Mt,k.clearBufferiv(k.COLOR,0,E))}else z|=k.COLOR_BUFFER_BIT}U&&(z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),R!==null&&R.dispose(),wt.dispose(),ht.dispose(),X.dispose(),Vt.dispose(),Nt.dispose(),C.dispose(),et.dispose(),O.dispose(),pt.dispose(),gt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Bh),nt.removeEventListener("sessionend",Hh),Qn.stop()};function Yt(S){S.preventDefault(),Zc("WebGLRenderer: Context Lost."),P=!0}function Ct(){Zc("WebGLRenderer: Context Restored."),P=!1;let S=ze.autoReset,U=lt.enabled,V=lt.autoUpdate,z=lt.needsUpdate,B=lt.type;Ut(),ze.autoReset=S,lt.enabled=U,lt.autoUpdate=V,lt.needsUpdate=z,lt.type=B}function xt(S){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let U=S.target;U.removeEventListener("dispose",Jt),Fe(U)}function Fe(S){Bi(S),Nt.remove(S)}function Bi(S){let U=Nt.get(S).programs;U!==void 0&&(U.forEach(function(V){Q.releaseProgram(V)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,z,B,ut){U===null&&(U=ti);let Tt=B.isMesh&&B.matrixWorld.determinantAffine()<0,ft=Pd(S,U,V,z,B);ct.setMaterial(z,Tt);let Mt=V.index,Lt=1;if(z.wireframe===!0){if(Mt=O.getWireframeAttribute(V),Mt===void 0)return;Lt=2}let Ft=V.drawRange,ne=V.attributes.position,Rt=Ft.start*Lt,te=(Ft.start+Ft.count)*Lt;ut!==null&&(Rt=Math.max(Rt,ut.start*Lt),te=Math.min(te,(ut.start+ut.count)*Lt)),Mt!==null?(Rt=Math.max(Rt,0),te=Math.min(te,Mt.count)):ne!=null&&(Rt=Math.max(Rt,0),te=Math.min(te,ne.count));let Ie=te-Rt;if(Ie<0||Ie===1/0)return;pt.setup(B,z,ft,V,Mt);let Se,xe=q;if(Mt!==null&&(Se=b.get(Mt),xe=it,xe.setIndex(Se)),B.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*Di()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(B.isLine){let ii=z.linewidth;ii===void 0&&(ii=1),ct.setLineWidth(ii*Di()),B.isLineSegments?xe.setMode(k.LINES):B.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else B.isPoints?xe.setMode(k.POINTS):B.isSprite&&xe.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))xe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let ii=B._multiDrawStarts,Et=B._multiDrawCounts,hi=B._multiDrawCount,he=Mt?b.get(Mt).bytesPerElement:1,jn=Nt.get(z).currentProgram.getUniforms();for(let ni=0;ni<hi;ni++)jn.setValue(k,"_gl_DrawID",ni),xe.render(ii[ni]/he,Et[ni])}else if(B.isInstancedMesh)xe.renderInstances(Rt,Ie,B.count);else if(V.isInstancedBufferGeometry){let ii=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,ii);xe.renderInstances(Rt,Ie,Et)}else xe.render(Rt,Ie)};function zh(S,U,V,z){N!==null&&S.isNodeMaterial&&N.setObject(z,S),ie===!0&&Z.setState(S,V,!1),S.transparent===!0&&S.side===pe&&S.forceSinglePass===!1?(S.side=Ve,S.needsUpdate=!0,cr(S,U,z),S.side=ln,S.needsUpdate=!0,cr(S,U,z),S.side=pe):cr(S,U,z)}this.compile=function(S,U,V=null){V===null&&(V=S),N!==null&&N.renderStart(S,U,V),M=X.get(V),M.init(U),w.push(M),V.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),S!==V&&S.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(M.pushLight(B),B.castShadow&&M.pushShadow(B))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Ue=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Ue),ie===!0&&Z.setGlobalState(this.clippingPlanes,U),N!==null&&lt.render(M.state.shadowsArray,V,U);let z=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ut=B.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let ft=ut[Tt];zh(ft,V,U,B),z.add(ft)}else zh(ut,V,U,B),z.add(ut)}),M=w.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(S,U,V=null){let z=this.compile(S,U,V);return new Promise(B=>{function ut(){if(z.forEach(function(Tt){let Mt=Nt.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&z.delete(Tt)}),z.size===0){B(S);return}setTimeout(ut,10)}Re.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Bl=null;function Rd(S){Bl&&Bl(S)}function Bh(){Qn.stop()}function Hh(){Qn.start()}let Qn=new Nf;Qn.setAnimationLoop(Rd),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(S){Bl=S,nt.setAnimationLoop(S),S===null?Qn.stop():Qn.start()},nt.addEventListener("sessionstart",Bh),nt.addEventListener("sessionend",Hh),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(S,U);let V=nt.enabled===!0&&nt.isPresenting===!0,z=R!==null&&(j===null||V)&&R.begin(A,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(U),U=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,U,j),M=X.get(S,w.length),M.init(U),M.state.textureUnits=Vt.getTextureUnits(),w.push(M),Me.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?_e.setFromArrayCamera(U):Ot.setFromProjectionMatrix(Me,ki,U.reversedDepth),Ue=this.localClippingEnabled,ie=Z.init(this.clippingPlanes,Ue),T=ht.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=A.xr.getDepthSensingMesh();Tt!==null&&Hl(Tt,U,-1/0,A.sortObjects)}Hl(S,U,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),A.sortObjects===!0&&T.sort(Gt,It),ei=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,ei&&wt.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),ie===!0&&Z.beginShadows();let B=M.state.shadowsArray;if(lt.render(B,S,U),ie===!0&&Z.endShadows(),(z&&R.hasRenderPass())===!1){let Tt=T.opaque,ft=T.transmissive;if(M.setupLights(),U.isArrayCamera){let Mt=U.cameras;if(ft.length>0)for(let Lt=0,Ft=Mt.length;Lt<Ft;Lt++){let ne=Mt[Lt];Vh(Tt,ft,S,ne)}ei&&wt.render(S);for(let Lt=0,Ft=Mt.length;Lt<Ft;Lt++){let ne=Mt[Lt];Gh(T,S,ne,ne.viewport)}}else ft.length>0&&Vh(Tt,ft,S,U),ei&&wt.render(S),Gh(T,S,U)}j!==null&&G===0&&(Vt.updateMultisampleRenderTarget(j),Vt.updateRenderTargetMipmap(j)),z&&R.end(A),S.isScene===!0&&S.onAfterRender(A,S,U),pt.resetDefaultState(),W=-1,tt=null,w.pop(),w.length>0?(M=w[w.length-1],Vt.setTextureUnits(M.state.textureUnits),ie===!0&&Z.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function Hl(S,U,V,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Tt=U.isArrayCamera?_e:Ot;if(!S.frustumCulled||S.intersectsFrustum(Tt)){z&&be.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Me);let ft=et.update(S),Mt=S.material;Mt.visible&&T.push(S,ft,Mt,V,be.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=U.isArrayCamera?_e:Ot;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let ft=et.update(S),Mt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),be.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),be.copy(ft.boundingSphere.center)),be.applyMatrix4(S.matrixWorld).applyMatrix4(Me)),Array.isArray(Mt)){let Lt=ft.groups;for(let Ft=0,ne=Lt.length;Ft<ne;Ft++){let Rt=Lt[Ft],te=Mt[Rt.materialIndex];te&&te.visible&&T.push(S,ft,te,V,be.z,Rt,U)}}else Mt.visible&&T.push(S,ft,Mt,V,be.z,null,U)}}}let ut=S.children;for(let Tt=0,ft=ut.length;Tt<ft;Tt++)Hl(ut[Tt],U,V,z)}function Gh(S,U,V,z){let{opaque:B,transmissive:ut,transparent:Tt}=S;M.setupLightsView(V),ie===!0&&Z.setGlobalState(A.clippingPlanes,V),z&&ct.viewport(dt.copy(z)),B.length>0&&ha(B,U,V),ut.length>0&&ha(ut,U,V),Tt.length>0&&ha(Tt,U,V),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Vh(S,U,V,z){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Rt=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Mi(1,1,{generateMipmaps:!0,type:Rt?Ri:Ei,minFilter:ps,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ut=M.state.transmissionRenderTarget[z.id],Tt=z.viewport||dt;ut.setSize(Tt.z*A.transmissionResolutionScale,Tt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),Mt=A.getActiveCubeFace(),Lt=A.getActiveMipmapLevel();A.setRenderTarget(ut),A.getClearColor(J),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),ei&&wt.render(V);let Ft=A.toneMapping;A.toneMapping=cn;let ne=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ie===!0&&Z.setGlobalState(A.clippingPlanes,z),ha(S,V,z),Vt.updateMultisampleRenderTarget(ut),Vt.updateRenderTargetMipmap(ut),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let te=0,Ie=U.length;te<Ie;te++){let Se=U[te],{object:xe,geometry:ii,material:Et,group:hi}=Se;if(Et.side===pe&&xe.layers.test(z.layers)){let he=Et.side;Et.side=Ve,Et.needsUpdate=!0,Wh(xe,V,z,ii,Et,hi),Et.side=he,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Vt.updateMultisampleRenderTarget(ut),Vt.updateRenderTargetMipmap(ut))}A.setRenderTarget(ft,Mt,Lt),A.setClearColor(J,at),ne!==void 0&&(z.viewport=ne),A.toneMapping=Ft}function ha(S,U,V){let z=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ut=S.length;B<ut;B++){let Tt=S[B],{object:ft,geometry:Mt,group:Lt}=Tt,Ft=Tt.material;Ft.allowOverride===!0&&z!==null&&(Ft=z),ft.layers.test(V.layers)&&Wh(ft,U,V,Mt,Ft,Lt)}}function Wh(S,U,V,z,B,ut){N!==null&&B.isNodeMaterial&&N.setObject(S,B),S.onBeforeRender(A,U,V,z,B,ut),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(A,U,V,z,S,ut),B.transparent===!0&&B.side===pe&&B.forceSinglePass===!1?(B.side=Ve,B.needsUpdate=!0,A.renderBufferDirect(V,U,z,B,S,ut),B.side=ln,B.needsUpdate=!0,A.renderBufferDirect(V,U,z,B,S,ut),B.side=pe):A.renderBufferDirect(V,U,z,B,S,ut),S.onAfterRender(A,U,V,z,B,ut)}function qh(S){let U=0;for(let V of S)V.texture!==null&&U++;return U}function cr(S,U,V){U.isScene!==!0&&(U=ti);let z=Nt.get(S),B=M.state.lights,ut=M.state.shadowsArray,Tt=B.state.version,ft=Q.getParameters(S,B.state,ut,U,V,M.state.lightProbeGridArray),Mt=Q.getProgramCacheKey(ft),Lt=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let Ft=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=C.get(S.envMap||z.environment,Ft),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Lt===void 0&&(S.addEventListener("dispose",Jt),Lt=new Map,z.programs=Lt,z.programVariants=new Map);let ne=Lt.get(Mt);if(ne!==void 0){if(z.currentProgram===ne&&z.lightsStateVersion===Tt)return Xh(S,ft),ne}else ft.uniforms=Q.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,V,ft),S.onBeforeCompile(ft,A),ne=Q.acquireProgram(ft,Mt),Lt.set(Mt,ne),z.uniforms=ft.uniforms;let Rt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=Z.uniform),Xh(S,ft),z.needsLights=Ld(S),z.lightsStateVersion=Tt,z.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.sunLights.value=B.state.sun,Rt.sunLightShadows.value=B.state.sunShadow,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.sunShadowMatrix.value=B.state.sunShadowMatrix,Rt.sunShadowCascade.value=B.state.sunShadowCascade,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),z.numLightProbeGrids=qh(M.state.lightProbeGridArray),z.currentProgram=ne,z.uniformsList=null,ne}function Cd(S,U,V,z,B){let ut=Nt.get(S),Tt=ut.currentProgram.id+","+z+","+B,ft=ut.programVariants.get(Tt);return ft===void 0?(ft=cr(S,U,V),ut.programVariants.set(Tt,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=z,ut.toneMapping=B),ft}function $h(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Xh(S,U){let V=Nt.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Pd(S,U,V,z,B){U.isScene!==!0&&(U=ti),Vt.resetTextureUnits();let ut=U.fog,Tt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ft=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ee.workingColorSpace,Mt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Lt=C.get(z.envMap||Tt,Mt),Ft=z.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ne=!!V.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!V.morphAttributes.position,te=!!V.morphAttributes.normal,Ie=!!V.morphAttributes.color,Se=cn;z.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Se=A.toneMapping);let xe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ii=xe!==void 0?xe.length:0,Et=Nt.get(z),hi=M.state.lights;if(ie===!0&&(Ue===!0||S!==tt)){let we=S===tt&&z.id===W;Z.setState(z,S,we)}let he=!1,jn=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==hi.state.version||B.isBatchedMesh&&Et.batching===!1||!B.isBatchedMesh&&Et.batching===!0||B.isBatchedMesh&&Et.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Et.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Et.instancing===!1||!B.isInstancedMesh&&Et.instancing===!0||B.isSkinnedMesh&&Et.skinning===!1||!B.isSkinnedMesh&&Et.skinning===!0||B.isInstancedMesh&&Et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Et.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Et.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Et.instancingMorph===!1&&B.morphTexture!==null||Et.envMap!==Lt||z.fog===!0&&Et.fog!==ut||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==ne||Et.morphTargets!==Rt||Et.morphNormals!==te||Et.morphColors!==Ie||Et.morphTargetsCount!==ii||Et.numLightProbeGrids!==qh(M.state.lightProbeGridArray)?he=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==Se)&&(jn=!0):(he=!0,Et.__version=z.version);let ni=Et.currentProgram;(he===!0||jn===!0)&&(ni=jn===!0?Cd(z,U,B,ft,Se):cr(z,U,B),N&&z.isNodeMaterial&&N.onUpdateProgram(z,ni,Et));let ua=!1,In=!1,ts=!1,le=ni.getUniforms(),Xe=Et.uniforms;if(ct.useProgram(ni.program)&&(ua=!0,In=!0,ts=!0),z.id!==W&&(W=z.id,In=!0),ua||tt!==S){ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),le.setValue(k,"projectionMatrix",S.projectionMatrix),le.setValue(k,"viewMatrix",S.matrixWorldInverse);let Be=le.map.cameraPosition;Be!==void 0&&Be.setValue(k,ke.setFromMatrixPosition(S.matrixWorld)),Ce.logarithmicDepthBuffer&&le.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,In=!0,ts=!0)}if(Et.needsLights&&(hi.state.sunShadowMap.length>0&&le.setValue(k,"sunShadowMap",hi.state.sunShadowMap,Vt),hi.state.directionalShadowMap.length>0&&le.setValue(k,"directionalShadowMap",hi.state.directionalShadowMap,Vt),hi.state.spotShadowMap.length>0&&le.setValue(k,"spotShadowMap",hi.state.spotShadowMap,Vt),hi.state.pointShadowMap.length>0&&le.setValue(k,"pointShadowMap",hi.state.pointShadowMap,Vt)),B.isSkinnedMesh){le.setOptional(k,B,"bindMatrix"),le.setOptional(k,B,"bindMatrixInverse");let we=B.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),le.setValue(k,"boneTexture",we.boneTexture,Vt))}B.isBatchedMesh&&(le.setOptional(k,B,"batchingTexture"),le.setValue(k,"batchingTexture",B._matricesTexture,Vt),le.setOptional(k,B,"batchingIdTexture"),le.setValue(k,"batchingIdTexture",B._indirectTexture,Vt),le.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&le.setValue(k,"batchingColorTexture",B._colorsTexture,Vt));let Hi=V.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&I.update(B,V,ni),(In||Et.receiveShadow!==B.receiveShadow)&&(Et.receiveShadow=B.receiveShadow,le.setValue(k,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(Xe.envMapIntensity.value=U.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=vx()),In){if(le.setValue(k,"toneMappingExposure",A.toneMappingExposure),Et.needsLights&&Id(Xe,ts),ut&&z.fog===!0&&ot.refreshFogUniforms(Xe,ut),ot.refreshMaterialUniforms(Xe,z,mt,Pt,M.state.transmissionRenderTarget[S.id]),Et.needsLights&&Et.numLightProbeGrids>0){let we=_,Be=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(we.textures[Be]=Ki.texture,we.min[Be]=Ki.boundingBox.min,we.max[Be]=Ki.boundingBox.max,we.resolution[Be]=Ki.resolution,we.intensity[Be]=Ki.intensity,Be++);for(let Ki in we)we[Ki].length=Be;Xe.probesSH.value=we.textures,Xe.probesMin.value=we.min,Xe.probesMax.value=we.max,Xe.probesResolution.value=we.resolution,Xe.probesIntensity.value=we.intensity}Ks.upload(k,$h(Et),Xe,Vt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ks.upload(k,$h(Et),Xe,Vt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(k,"center",B.center),le.setValue(k,"modelViewMatrix",B.modelViewMatrix),le.setValue(k,"normalMatrix",B.normalMatrix),le.setValue(k,"modelMatrix",B.matrixWorld),z.uniformsGroups!==void 0){let we=z.uniformsGroups;for(let Be=0,Ki=we.length;Be<Ki;Be++){let Zh=we[Be];gt.update(Zh,ni),gt.bind(Zh,ni)}}return ni}function Id(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Ld(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,U,V){let z=Nt.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Nt.get(S.texture).__webglTexture=U,Nt.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:V,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let V=Nt.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,V=0){j=S,$=U,G=V;let z=null,B=!1,ut=!1;if(S){let ft=Nt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),dt.copy(S.viewport),bt.copy(S.scissor),jt=S.scissorTest,ct.viewport(dt),ct.scissor(bt),ct.setScissorTest(jt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Vt.setupRenderTarget(S);else if(ft.__hasExternalTextures)Vt.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(ft.__boundDepthTexture!==Ft){if(Ft!==null&&Nt.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(S)}}let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ut=!0);let Lt=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?z=Lt[U][V]:z=Lt[U],B=!0):S.samples>0&&Vt.useMultisampledRTT(S)===!1?z=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(Lt)?z=Lt[V]:z=Lt,dt.copy(S.viewport),bt.copy(S.scissor),jt=S.scissorTest}else dt.copy(At).multiplyScalar(mt).round(),bt.copy(Xt).multiplyScalar(mt).round(),jt=oe;if(V!==0&&(z=L),ct.bindFramebuffer(k.FRAMEBUFFER,z)&&ct.drawBuffers(S,z),ct.viewport(dt),ct.scissor(bt),ct.setScissorTest(jt),B){let ft=Nt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ft.__webglTexture,V)}else if(ut){let ft=U;for(let Mt=0;Mt<S.textures.length;Mt++){let Lt=Nt.get(S.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,V,ft)}}else if(S!==null&&V!==0){let ft=Nt.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,V)}W=-1};function Yh(S){let U=Nt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=Ce.textureFormatReadable(S.format),U.__typeReadable=Ce.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,V,z,B,ut,Tt,ft=0){if(!(S&&S.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);try{let Ft=S.textures[ft],ne=Ft.format,Rt=Ft.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let te=Yh(Ft);if(te.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&V>=0&&V<=S.height-B&&k.readPixels(U,V,z,B,rt.convert(ne),rt.convert(Rt),ut)}finally{ct.bindFramebuffer(k.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,z,B,ut,Tt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(U>=0&&U<=S.width-z&&V>=0&&V<=S.height-B){let Lt=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Mt);let Ft=S.textures[ft],ne=Ft.format,Rt=Ft.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let te=Yh(Ft);if(te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ie),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),k.readPixels(U,V,z,B,rt.convert(ne),rt.convert(Rt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(k.READ_FRAMEBUFFER,Lt);let Se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await of(k,Se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ie),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ie),k.deleteSync(Se),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,V=0){let z=Math.pow(2,-V),B=Math.floor(S.image.width*z),ut=Math.floor(S.image.height*z),Tt=U!==null?U.x:0,ft=U!==null?U.y:0;Vt.setTexture2D(S,0),ct.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,Tt,ft,B,ut),ct.unbindTexture()},this.copyTextureToTexture=function(S,U,V=null,z=null,B=0,ut=0){let Tt,ft,Mt,Lt,Ft,ne,Rt,te,Ie,Se=S.isCompressedTexture?S.mipmaps[ut]:S.image;if(V!==null)Tt=V.max.x-V.min.x,ft=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Ft=V.min.y,ne=V.isBox3?V.min.z:0;else{let le=Math.pow(2,-B);Tt=Math.floor(S.width*le),ft=Math.floor(S.height*le),S.isDataArrayTexture?Mt=Se.depth:S.isData3DTexture?Mt=Math.floor(Se.depth*le):Mt=1,Lt=0,Ft=0,ne=0}z!==null?(Rt=z.x,te=z.y,Ie=z.z):(Rt=0,te=0,Ie=0);let xe=rt.convert(U.format),ii=rt.convert(U.type),Et;U.isData3DTexture?(Vt.setTexture3D(U,0),Et=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Vt.setTexture2DArray(U,0),Et=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(U,0),Et=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let hi=ct.getParameter(k.UNPACK_ROW_LENGTH),he=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),jn=ct.getParameter(k.UNPACK_SKIP_PIXELS),ni=ct.getParameter(k.UNPACK_SKIP_ROWS),ua=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,Se.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Se.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Lt),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ft),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,ne);let In=S.isDataArrayTexture||S.isData3DTexture,ts=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let le=Nt.get(S),Xe=Nt.get(U),Hi=Nt.get(le.__renderTarget),we=Nt.get(Xe.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Hi.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Be=0;Be<Mt;Be++)In&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,B,ne+Be),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nt.get(U).__webglTexture,ut,Ie+Be)),k.blitFramebuffer(Lt,Ft,Lt+Tt,Ft+ft,Rt,te,Rt+Tt,te+ft,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Nt.has(S)){let le=Nt.get(S),Xe=Nt.get(U);ct.bindFramebuffer(k.READ_FRAMEBUFFER,F),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Hi=0;Hi<Mt;Hi++)In?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,le.__webglTexture,B,ne+Hi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,le.__webglTexture,B),ts?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Xe.__webglTexture,ut,Ie+Hi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Xe.__webglTexture,ut),B!==0?k.blitFramebuffer(Lt,Ft,Lt+Tt,Ft+ft,Rt,te,Rt+Tt,te+ft,k.COLOR_BUFFER_BIT,k.NEAREST):ts?k.copyTexSubImage3D(Et,ut,Rt,te,Ie+Hi,Lt,Ft,Tt,ft):k.copyTexSubImage2D(Et,ut,Rt,te,Lt,Ft,Tt,ft);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ts?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Et,ut,Rt,te,Ie,Tt,ft,Mt,xe,ii,Se.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,ut,Rt,te,Ie,Se.width,Se.height,Mt,xe,Se.data):k.texSubImage3D(Et,ut,Rt,te,Ie,Tt,ft,Mt,xe,ii,Se):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,Rt,te,Tt,ft,xe,ii,Se.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,Rt,te,Se.width,Se.height,xe,Se.data):k.texSubImage2D(k.TEXTURE_2D,ut,Rt,te,Tt,ft,xe,ii,Se);ct.pixelStorei(k.UNPACK_ROW_LENGTH,hi),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,jn),ct.pixelStorei(k.UNPACK_SKIP_ROWS,ni),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,ua),ut===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(Et),ct.unbindTexture()},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&Vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Vt.setTextureCube(S,0):S.isData3DTexture?Vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Vt.setTexture2DArray(S,0):Vt.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){$=0,G=0,j=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Oi=[{id:"sakura",name:"Sakura Fairway",jp:"\u685C",par:4,intro:"Petals drift over the stream. Gentle to the eye, cruel to the greedy.",spirit:{name:"Shibahime",title:"Spirit of the Turf",form:"sakura"},tee:[0,0],pin:[-9,322],bounds:{x0:-112,x1:118,d0:-42,d1:402},fairway:[[-1,96,13],[4,150,17],[12,205,18],[8,250,16],[-3,290,13]],green:[[-10,322,12],[-3,328,9],[-17,317,7]],greenTilt:[.012,.02],greenBumps:[[-16,326,7,.32],[0,318,6,-.18]],bunkers:[[[-17,214,5],[-21,221,4.4]],[[36,236,5],[33,243,3.6]],[[9,311,4.2],[12,317,3.4]],[[-30,327,4.6],[-28,334,3.2]]],water:{level:-.9,blobs:[[60,176,20],[52,196,15],[70,158,16]],paths:[[[54,200,5],[40,262,3.4],[14,271,3],[-20,266,3.2],[-52,276,3.6],[-108,268,5]]]},hills:[[-52,120,34,5],[44,100,28,4],[-48,220,30,4.5],[62,300,38,7],[-58,330,34,6],[4,356,26,3]],ob:50,rim:15,wind:{angle:1.2,speed:2.4},seed:11},{id:"cliff",name:"Cliffside Tempest",jp:"\u5D50",par:3,intro:"One shot over a hungry sea. The wind here has opinions.",spirit:{name:"Shibahime",title:"Storm Aspect",form:"storm"},tee:[0,0],pin:[9,150],bounds:{x0:-112,x1:118,d0:-62,d1:262},fairway:[[-30,112,7],[-25,128,9],[-14,139,8]],green:[[8,149,12],[1,143,8],[14,156,8]],greenTilt:[-.014,.024],greenBumps:[[2,154,7,.36],[15,146,6,-.16]],bunkers:[[[14,133.5,3.6],[8.5,131.6,3.1]],[[-8,158,3.6],[-6,164,3]],[[25,152,3]]],water:{level:0},land:[{blobs:[[0,-4,15],[-12,-24,26],[18,-30,28],[-46,-44,34],[50,-48,34]],h:22},{blobs:[[8,149,24],[-14,140,18],[-29,120,14],[4,170,17]],h:11},{blobs:[[64,206,12],[72,214,9]],h:15},{blobs:[[-66,96,7]],h:13},{blobs:[[58,96,6]],h:9},{blobs:[[-74,186,11]],h:19},{blobs:[[40,62,3.5]],h:6},{blobs:[[-34,60,3]],h:5}],hills:[[4,172,14,2.6],[-46,-46,26,8],[52,-50,26,7]],ob:400,rim:0,wind:{angle:1.9,speed:5.4},seed:23,rainy:.25},{id:"neon",name:"Neon Shrine",jp:"\u96FB",par:5,intro:"Old gods, new voltage. Two canals guard the last gate.",spirit:{name:"Shibahime",title:"Voltage Aspect",form:"neon"},tee:[0,0],pin:[8,456],bounds:{x0:-118,x1:124,d0:-42,d1:540},fairway:[[-1,100,13],[-8,155,17],[-16,215,17],[-2,288,15],[22,335,17],[27,385,16],[18,418,11]],green:[[8,456,12],[16,461,9],[0,450,8]],greenTilt:[.018,.018],greenBumps:[[12,463,7,.38],[0,456,6,.2]],bunkers:[[[8,208,5],[12,215,4]],[[-38,222,5]],[[2,338,5],[-2,345,4]],[[44,372,4.6]],[[24,446,4.2],[28,452,3.4]],[[-12,462,4.2]]],water:{level:-1,blobs:[[-74,330,18],[-66,350,13]],paths:[[[-116,268,7],[-50,258,5.5],[-6,254,5],[40,246,5.5],[122,252,7]],[[-72,345,6],[-40,410,5],[-8,433,4],[26,434,4],[60,424,5],[122,432,7]]]},hills:[[-54,130,32,5],[50,150,34,6],[-60,200,30,5],[66,320,34,7],[-46,470,30,5],[58,480,34,6],[10,496,26,4]],ob:50,rim:17,wind:{angle:-1,speed:3.6},seed:37,night:!0}];var De=Math.PI*2,st=(s,t=0,e=1)=>s<t?t:s>e?e:s,Y=(s,t,e)=>s+(t-s)*e,Zt=(s,t,e)=>{let i=st((e-s)/(t-s));return i*i*(3-2*i)},St=Math.hypot,tr=(s,t,e,i)=>Y(s,t,1-Math.exp(-e*i)),Qr=s=>(s=(s+Math.PI)%De,(s<0?s+De:s)-Math.PI),qf=s=>s*s*s,Ye=s=>1-Math.pow(1-s,3),Xn=s=>s<.5?4*s*s*s:1-Math.pow(-2*s+2,3)/2,$f=s=>1+(1.9+1)*Math.pow(s-1,3)+1.9*Math.pow(s-1,2);function An(s){let t=s>>>0||1,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+e()*(n-i),e.pick=i=>i[Math.floor(e()*i.length)],e}var er=(s=Math.random)=>Math.sqrt(-2*Math.log(1-s()))*Math.cos(De*s()),yl=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function li(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r);return Y(Y(yl(e,i),yl(e+1,i),a),Y(yl(e,i+1),yl(e+1,i+1),a),o)*2-1}var _l=(s,t)=>li(s,t)*.6+li(s*2.1+9,t*2.1)*.28+li(s*4.3,t*4.3+5)*.12,Yi=s=>Math.round(s*1.09361),ir=s=>Math.round(s*3.28084),vh=(s,t)=>t?`${ir(s)} ft`:`${Yi(s)} yd`;var yx=(s,t,e)=>{let i=st(.5+.5*(t-s)/e);return Y(t,s,i)-e*i*(1-i)};function Xf(s,t=14){let e=[],i=n=>s[st(n,0,s.length-1)];for(let n=0;n<s.length-1;n++)for(let r=0;r<t;r++){let a=r/t,o=i(n-1),l=i(n),c=i(n+1),h=i(n+2);e.push([0,1,2].map(u=>.5*(2*l[u]+(c[u]-o[u])*a+(2*o[u]-5*l[u]+4*c[u]-h[u])*a*a+(3*l[u]-o[u]-3*c[u]+h[u])*a*a*a)))}return e.push([...s[s.length-1]]),e}var Yf=(s,t,e)=>{let i=1e9;for(let n=0;n<s.length-1;n++){let r=s[n],a=s[n+1],o=a[0]-r[0],l=a[1]-r[1],c=st(((t-r[0])*o+(e-r[1])*l)/(o*o+l*l||1)),h=St(t-r[0]-o*c,e-r[1]-l*c)-Y(r[2],a[2],c);h<i&&(i=h)}return i},Ml=(s,t,e,i=5)=>{let n=1e9;for(let r of s)n=yx(n,St(t-r[0],e-r[1])-r[2],i);return n},Wt=1.5,bl=class{constructor(t){this.hole=t;let e=t.bounds;this.x0=e.x0,this.z0=-e.d1,this.nx=Math.round((e.x1-e.x0)/Wt)+1,this.nz=Math.round((e.d1-e.d0)/Wt)+1;let i=this.nx*this.nz;this.level=t.water.level,this.fair=new Float32Array(i),this.green=new Float32Array(i),this.sand=new Float32Array(i),this.water=new Float32Array(i),this.base=new Float32Array(i),this.h=new Float32Array(i),this.build(),this.pin={x:t.pin[0],z:-t.pin[1]},this.tee={x:t.tee[0],z:-t.tee[1]}}build(){let t=this.hole,e=Xf(t.fairway),i=(t.water.paths||[]).map(f=>Xf(f));this.fairCurve=e;let n=(f,d)=>Math.max(Math.abs(f-t.tee[0])-4.2,Math.abs(d-t.tee[1])-5.5)-.8,r=t.land,a=this.level,o=t.seed,l=(f,d)=>{let p=_l(f*.022+o,d*.022)*2+li(f*.09,d*.09+o)*.18;for(let v of t.hills){let m=((f-v[0])**2+(d-v[1])**2)/(v[2]*v[2]);m<6&&(p+=v[3]*Math.exp(-m*1.6))}return p},c=(f,d)=>{let p=1e9,v=0;for(let m of r){let g=Ml(m.blobs,f,d,9)+li(f*.14+o,d*.14)*2.2+li(f*.4,d*.4)*.8;g<p&&(p=g,v=m.h)}return[p,v]},h=(f,d)=>r?c(f,d)[1]+l(f,d)*.55:l(f,d)+1.1,u=[t.pin[0],t.pin[1]];this.greenH=h(u[0],u[1])+.5,this.teeH=h(0,0)+.7;for(let f=0;f<this.nz;f++)for(let d=0;d<this.nx;d++){let p=f*this.nx+d,v=this.x0+d*Wt,m=-(this.z0+f*Wt),g=Ml(t.green,v,m,4),y=n(v,m),E=Yf(e,v,m)+li(v*.08,m*.08)*1.2;E=Math.min(E,y);let _=1e9;for(let P of t.bunkers)_=Math.min(_,Ml(P,v,m,3.5)+li(v*.3,m*.3)*.5);_=Math.max(_,1.2-g);let T=1e9,M=-1e9,x;if(r){let[P,N]=c(v,m);M=P,T=-P,x=N+l(v,m)*.55}else{t.water.blobs&&(T=Ml(t.water.blobs,v,m,9)+li(v*.12,m*.12)*1.6);for(let N of i)T=Math.min(T,Yf(N,v,m)+li(v*.16,m*.16)*.7);x=l(v,m)+1.1,x=Y(x,Math.min(x,1+x*.35),Zt(12,-4,E));let P=Math.min(E,g,y);x+=Zt(t.ob-14,t.ob+45,P)*t.rim*(1+li(v*.03+3,m*.03)*.5),x=Y(x,a+.45,Zt(15,1.5,T)),T<1.5&&(x=a+.45-Math.min(2.6,(1.5-T)*.62))}let w=v-u[0],R=m-u[1],A=this.greenH+w*t.greenTilt[0]+R*t.greenTilt[1];for(let P of t.greenBumps)A+=P[3]*Math.exp(-((v-P[0])**2+(m-P[1])**2)/(P[2]*P[2])*1.3);A=Y(A,this.greenH+w*t.greenTilt[0]*.6+R*t.greenTilt[1]*.6,Math.exp(-(w*w+R*R)/5)),(T>0||r)&&(x=Y(x,A,Zt(9,.5,g))),x=Y(x,this.teeH,Zt(5,0,y)),_<4&&(x+=.32*Math.exp(-((_-.8)**2)/1.1)-(_<0?Math.min(1,-_*.42):0)),_<1&&T>1.5&&x<a+.2&&(x=a+.2),r&&(x=M>-1?Y(x,a-7,Zt(-1,4.5,M)):x),this.fair[p]=E,this.green[p]=g,this.sand[p]=_,this.water[p]=T,this.base[p]=this.h[p]=x}}sample(t,e,i){let n=(e-this.x0)/Wt,r=(i-this.z0)/Wt;n=st(n,0,this.nx-1.001),r=st(r,0,this.nz-1.001);let a=n|0,o=r|0,l=n-a,c=r-o,h=o*this.nx+a,u=t[h],f=t[h+1],d=t[h+this.nx],p=t[h+this.nx+1];return l+c<=1?u+(f-u)*l+(d-u)*c:p+(d-p)*(1-l)+(f-p)*(1-c)}bilinear(t,e,i){let n=st((e-this.x0)/Wt,0,this.nx-1.001),r=st((i-this.z0)/Wt,0,this.nz-1.001),a=n|0,o=r|0,l=n-a,c=r-o,h=o*this.nx+a;return(t[h]*(1-l)+t[h+1]*l)*(1-c)+(t[h+this.nx]*(1-l)+t[h+this.nx+1]*l)*c}height(t,e){return this.sample(this.h,t,e)}grad(t,e,i,n=.6){return i.x=(this.bilinear(this.h,t+n,e)-this.bilinear(this.h,t-n,e))/(2*n),i.z=(this.bilinear(this.h,t,e+n)-this.bilinear(this.h,t,e-n))/(2*n),i}inBounds(t,e){let i=this.hole.bounds;return t<i.x0+4||t>i.x1-4||-e<i.d0+4||-e>i.d1-4?!1:Math.min(this.bilinear(this.fair,t,e),this.bilinear(this.green,t,e))<this.hole.ob}};function Zf(s){let t=s.hole,e=An(t.seed*977),i=[],n=t.bounds,r={sakura:["sakura","sakura","sakura","pine"],cliff:["pine","pine","pine2"],neon:["neon","neon2","neon","bamboo"]}[t.id],a=t.id==="cliff"?900:2600,o=t.id==="cliff"?46:270;for(let l=0;l<a&&i.length<o;l++){let c=e.range(n.x0+3,n.x1-3),h=e.range(n.d0+3,n.d1-3),u=-h,f=s.bilinear(s.fair,c,u),d=s.bilinear(s.green,c,u),p=s.bilinear(s.water,c,u),v=s.bilinear(s.sand,c,u);if(p<3.5||v<4||d<11||f<8.5||Math.abs(c)<9&&h<90&&h>-22||t.id==="cliff"&&Math.abs(c)<14&&h>-28&&h<40||s.height(c,u)<s.level+.5)continue;let m=Math.min(f,d);if(m<18&&e()<.45)continue;let g=e.pick(r),y=e.range(.8,1.25)*(m>45?1.25:1),E=yh[g],_=!0;for(let T of i)if(St(T.x-c,T.z-u)<(E.R+T.R)*.72){_=!1;break}_&&i.push({kind:g,x:c,z:u,y:s.height(c,u),s:y,rot:e()*6.28,R:E.R*y,H:E.H*y,tr:E.tr*y,cy:E.cy*y,ch:E.ch*y,grow:1})}return i}var yh={sakura:{R:3.5,H:7.4,cy:5.3,ch:2.3,tr:.32},pine:{R:2.3,H:9.2,cy:5.2,ch:3.9,tr:.28},pine2:{R:2.9,H:6.4,cy:4.9,ch:1.4,tr:.3},neon:{R:3.1,H:8.2,cy:6,ch:2.3,tr:.3},neon2:{R:2.3,H:9.6,cy:6.4,ch:3,tr:.28},bamboo:{R:1.5,H:9.5,cy:6.4,ch:3,tr:.5}};var Je={gale:{id:"gale",name:"Gale Shift",key:"1",cost:20,cd:9,dur:9},bunker:{id:"bunker",name:"Bunker Bloom",key:"2",cost:28,cd:8},warp:{id:"warp",name:"Green Warp",key:"3",cost:24,cd:9,dur:5.5},growth:{id:"growth",name:"Overgrowth",key:"4",cost:30,cd:10},tempest:{id:"tempest",name:"Tempest",key:"5",cost:38,cd:24,dur:17}},Sl=Object.keys(Je),vs=class{constructor(t){this.hole=t,this.T=new bl(t),this.trees=Zf(this.T),this.dynTrees=[],this.bunkers=[],this.patches=[];let e=t.wind;this.baseWind={x:Math.sin(e.angle)*e.speed,z:-Math.cos(e.angle)*e.speed},this.wind={...this.baseWind},this.gust=null,this.rain=t.rainy||0,this.rainT=0,this.tilt={x:0,z:0},this.tiltGoal={x:0,z:0},this.tiltT=0,this.dirty=null,this.version=0,this.guard=1,this.grid=new Map;for(let i of this.trees)this.index(i);this.greenRect=this.rectOf(this.T.pin.x,this.T.pin.z,30)}index(t){let e=t.R+1;for(let i=Math.floor((t.x-e)/10);i<=Math.floor((t.x+e)/10);i++)for(let n=Math.floor((t.z-e)/10);n<=Math.floor((t.z+e)/10);n++){let r=i*4096+n,a=this.grid.get(r);a||this.grid.set(r,a=[]),a.push(t)}}unindex(t){for(let e of this.grid.values()){let i=e.indexOf(t);i>=0&&e.splice(i,1)}}treesNear(t,e){return this.grid.get(Math.floor(t/10)*4096+Math.floor(e/10))}rectOf(t,e,i){let n=this.T,r=(a,o)=>st(a,0,o-1);return[r(Math.floor((t-i-n.x0)/Wt),n.nx),r(Math.floor((e-i-n.z0)/Wt),n.nz),r(Math.ceil((t+i-n.x0)/Wt),n.nx),r(Math.ceil((e+i-n.z0)/Wt),n.nz)]}reheight(t){let e=this.T,i=e.pin;for(let n=t[1];n<=t[3];n++)for(let r=t[0];r<=t[2];r++){let a=n*e.nx+r,o=e.x0+r*Wt,l=e.z0+n*Wt,c=e.base[a];for(let h of this.bunkers){let u=St(o-h.x,l-h.z)-h.r*h.grow;u<4&&h.grow>.02&&(c+=h.grow*(.34*Math.exp(-((u-.8)**2)/1.1)-(u<0?Math.min(1,-u*.42):0)))}if(c<e.level+.2&&(c=Math.min(e.base[a],e.level+.2)),this.tilt.x||this.tilt.z){let h=Zt(9,0,e.green[a]);h>0&&(c+=h*((o-i.x)*this.tilt.x+(l-i.z)*this.tilt.z))}e.h[a]=c}this.dirty=this.dirty?[Math.min(this.dirty[0],t[0]),Math.min(this.dirty[1],t[1]),Math.max(this.dirty[2],t[2]),Math.max(this.dirty[3],t[3])]:[...t]}update(t){let e=this.baseWind.x,i=this.baseWind.z;if(this.gust){this.gust.t-=t;let l=st(this.gust.t/1.5)*this.guard;e=Y(e,this.gust.x,l),i=Y(i,this.gust.z,l),this.gust.t<=0&&(this.gust=null,this.guard=1)}let n=1-Math.exp(-3.5*t);this.wind.x+=(e-this.wind.x)*n,this.wind.z+=(i-this.wind.z)*n,this.rainT>0&&(this.rainT-=t);let r=this.rainT>0?1:this.hole.rainy||0;this.rain+=st(r-this.rain,-t*.5,t*1.2);for(let l=this.bunkers.length-1;l>=0;l--){let c=this.bunkers[l];c.grow!==c.target&&(c.grow+=st(c.target-c.grow,-t,t*1.15),this.reheight(this.rectOf(c.x,c.z,c.r+6))),c.target===0&&c.grow<=0&&(this.bunkers.splice(l,1),this.reheight(this.rectOf(c.x,c.z,c.r+6)))}for(let l=this.patches.length-1;l>=0;l--){let c=this.patches[l];c.grow+=st(c.target-c.grow,-t,t*1.3);for(let h of c.trees)h.grow=c.grow;if(c.target===0&&c.grow<=0){for(let h of c.trees)this.unindex(h),this.dynTrees.splice(this.dynTrees.indexOf(h),1);this.patches.splice(l,1)}}this.tiltT>0&&(this.tiltT-=t,this.tiltT<=0&&(this.tiltGoal={x:0,z:0}));let a=this.tiltGoal.x-this.tilt.x,o=this.tiltGoal.z-this.tilt.z;if(a||o){let l=1-Math.exp(-3.2*t);this.tilt.x+=a*l,this.tilt.z+=o*l,Math.abs(a)+Math.abs(o)<6e-4&&(this.tilt={...this.tiltGoal}),this.reheight(this.greenRect)}}legalSpot(t,e,i,n){for(let r=0;r<25;r++){let a=Math.ceil(r/8)*4.5,o=r%8*.785,l=this.trySpot(t+Math.cos(o)*a,e+Math.sin(o)*a,i,n);if(l)return l}return null}trySpot(t,e,i,n){let r=this.T;for(let o=0;o<40;o++){let l=!1;if(r.bilinear(r.green,t,e)<i+.5){let h=t-r.pin.x,u=e-r.pin.z,f=St(h,u);f<.01&&(h=0,u=1,f=1),t+=h/f*1.2,e+=u/f*1.2,l=!0}if(n){let h=t-n.x,u=e-n.z,f=St(h,u)||1;f<i+7&&(t+=h/f*1.5||1.5,e+=u/f*1.5,l=!0)}if(!l)break}let a=St(t-r.tee.x,e-r.tee.z);return!r.inBounds(t,e)||a<14||r.bilinear(r.water,t,e)<1||r.bilinear(r.green,t,e)<i*.6?null:{x:t,z:e}}gale(t,e,i,n){this.gust={x:t*i,z:e*i,t:n},this.guard=1,this.version++}bloom(t,e,i){for(let a of this.bunkers)if(a.target&&St(a.x-t,a.z-e)<a.r*.8)return a.x=Y(a.x,t,.4),a.z=Y(a.z,e,.4),a.r=Math.min(a.r+2,8.5),a.grow=.7,this.reheight(this.rectOf(a.x,a.z,a.r+9)),this.version++,a;let n=this.bunkers.filter(a=>a.target);n.length>=5&&(n[0].target=0);let r={x:t,z:e,r:i,grow:0,target:1};return this.bunkers.push(r),this.version++,r}overgrow(t,e,i,n){let r=this.patches.filter(d=>d.target);r.length>=4&&(r[0].target=0);let a=An(Math.floor(t*31+e*17)+7),o=this.hole.id==="neon"?"neon":"sakura",l=yh[o],c=[],h=4,u=a()*6.28;for(let d=0;d<h;d++){let p=u+d/(h-1)*6.28,v=d===0?0:i*.72,m=t+Math.cos(p)*v,g=e+Math.sin(p)*v;if(this.T.bilinear(this.T.green,m,g)<2||this.T.bilinear(this.T.water,m,g)<1.5||n&&St(m-n.x,g-n.z)<6)continue;let y=a.range(.8,1.15),E={kind:o,x:m,z:g,y:this.T.height(m,g),s:y,rot:a()*6.28,R:l.R*y,H:l.H*y,tr:l.tr*y,cy:l.cy*y,ch:l.ch*y,grow:0,dyn:!0};c.push(E),this.dynTrees.push(E),this.index(E)}let f={x:t,z:e,r:i,grow:0,target:1,trees:c};return this.patches.push(f),this.version++,f}warp(t,e,i,n){this.tiltGoal={x:-t*i,z:-e*i},this.tiltT=n,this.version++}tempest(t){this.rainT=t,this.version++}surface(t,e){let i=this.T;if(i.height(t,e)<i.level-.02)return"water";for(let n of this.bunkers)if(n.grow>.3&&St(t-n.x,e-n.z)<n.r*n.grow)return"sand";if(i.bilinear(i.sand,t,e)<0)return"sand";if(i.bilinear(i.green,t,e)<0)return"green";for(let n of this.patches)if(n.grow>.3&&St(t-n.x,e-n.z)<n.r*n.grow)return"jungle";return i.bilinear(i.fair,t,e)<0?"fairway":"rough"}};var $e=1/120,ys=9.81,jr=.2,_x=.0034,Mx=.0019,zi={fairway:{e:.36,t:.64,mu:.31,lie:1,disp:1,label:"Fairway"},green:{e:.32,t:.74,mu:.068,lie:1,disp:1,label:"Green"},rough:{e:.22,t:.52,mu:.52,lie:.86,disp:1.5,label:"Rough"},jungle:{e:.12,t:.3,mu:1,lie:.7,disp:2.1,label:"Overgrowth"},sand:{e:.04,t:.2,mu:1.3,lie:.72,disp:1.8,label:"Bunker"},water:{e:0,t:0,mu:9,lie:1,disp:1,label:"Water"}},Pi={driver:{id:"driver",name:"Driver",short:"DR",carry:218,loft:15,spin:.35,disp:1.15},iron:{id:"iron",name:"Iron",short:"IR",carry:152,loft:25,spin:.7,disp:.95},wedge:{id:"wedge",name:"Wedge",short:"WG",carry:88,loft:46,spin:1.1,disp:.85},putter:{id:"putter",name:"Putter",short:"PT",carry:0,loft:0,spin:0,disp:1}},wl=Object.keys(Pi),dn=(s=0,t=0,e=0)=>({x:s,y:t,z:e,vx:0,vy:0,vz:0,mode:"rest",back:0,side:0,t:0,hits:null,bounces:0,windK:1,fell:0}),Yn={x:0,z:0};function _s(s,t,e){let i=t.T;if(s.t+=$e,s.mode==="air"){let n=t.wind.x*s.windK,r=t.wind.z*s.windK,a=s.vx-n,o=s.vy,l=s.vz-r,c=St(a,o,l),h=St(s.vx,s.vz)||1e-6,u=_x*c*(1+t.rain*.12),f=-u*a,d=-ys-u*o,p=-u*l,v=Mx*s.back*c*Math.min(h,60);d+=v*.55;let m=s.side*.085*Math.min(c,45);f+=-s.vz/h*m,p+=s.vx/h*m,s.vx+=f*$e,s.vy+=d*$e,s.vz+=p*$e,s.x+=s.vx*$e,s.y+=s.vy*$e,s.z+=s.vz*$e;let g=t.treesNear(s.x,s.z);if(g&&s.y<60)for(let T of g){if(T.grow<.3)continue;let M=s.x-T.x,x=s.z-T.z,w=M*M+x*x,R=T.R*T.grow;if(w>R*R)continue;let A=s.y-T.y;if(A<T.cy&&w<(T.tr+.12)**2){let N=Math.sqrt(w)||1,L=M/N,F=x/N,H=s.vx*L+s.vz*F;H<0&&(s.vx=(s.vx-1.5*H*L)*.45,s.vz=(s.vz-1.5*H*F)*.45,e&&e("tree",{t:T,trunk:!0}));continue}if(s.hits&&s.hits.includes(T))continue;let P=(A-T.cy*T.grow)/(T.ch*T.grow);if(w/(R*R)+P*P<1){(s.hits||(s.hits=[])).push(T);let N=Math.sin(T.x*12.9+T.z*78.2)*.5,L=s.vx*.3,F=s.vz*.3;s.vx=L-F*N,s.vz=F+L*N,s.vy*=.35,s.side=0,s.back=0,e&&e("tree",{t:T})}}let y=s.x-i.pin.x,E=s.z-i.pin.z,_=i.height(s.x,s.z);if(y*y+E*E<.05&&s.y-_<2.4&&s.y>_&&!s.pinHit&&(s.pinHit=!0,s.vx*=-.12,s.vz*=-.12,s.vy*=.5,e&&e("pin",{})),s.y<=i.level&&_<i.level){s.mode="done",s.result="water",e&&e("splash",{});return}s.y<=_&&bx(s,t,_,e),i.inBounds(s.x,s.z)||(s.y<=_+.1||s.x<i.x0-30||s.x>i.x0+i.nx*1.5+30||s.y<i.level-1)&&(s.mode="done",s.result=i.height(s.x,s.z)<i.level?"water":"ob",e&&e(s.result==="water"?"splash":"ob",{}))}else if(s.mode==="roll"){let n=zi[t.surface(s.x,s.z)];i.grad(s.x,s.z,Yn);let r=St(s.vx,s.vz),a=n===zi.green,o=1+t.rain*(a?.55:.9),l=n.mu*o,c=-ys*Yn.x,h=-ys*Yn.z;s.vx+=c*$e,s.vz+=h*$e,r=St(s.vx,s.vz);let u=l*ys*$e,f=St(c,h);if(r<=u||r<.12&&f<l*ys*1.15){if(f<l*ys*1.15){s.vx=s.vz=s.vy=0,s.mode="done",s.result="rest",s.y=i.height(s.x,s.z),e&&e("stop",{});return}}else s.vx-=s.vx/r*u,s.vz-=s.vz/r*u;let d=s.y;s.x+=s.vx*$e,s.z+=s.vz*$e;let p=i.height(s.x,s.z),v=(p-d)/$e;if(p<d+s.vy*$e-.03&&r>2.5){s.mode="air",s.y=d+s.vy*$e;return}s.y=p,s.vy=st(v,-12,12);let m=s.x-i.pin.x,g=s.z-i.pin.z,y=m*m+g*g;if(y<jr*jr){r=St(s.vx,s.vz);let E=1-Math.sqrt(y)/jr;if(r<1.5+E*2.6){s.x=i.pin.x,s.z=i.pin.z,s.vx=s.vz=0,s.mode="done",s.result="cup",e&&e("cup",{});return}if(!s.lip){s.lip=!0;let _=Math.sqrt(y)||1,M=(Math.sign(s.vx*g-s.vz*m)||1)*.5*(1-E*.6),x=Math.cos(M),w=Math.sin(M),R=s.vx;s.vx=(R*x-s.vz*w)*.72,s.vz=(R*w+s.vz*x)*.72,e&&e("lip",{})}}if(p<i.level-.02){s.mode="done",s.result="water",e&&e("splash",{});return}if(!i.inBounds(s.x,s.z)){s.mode="done",s.result="ob",e&&e("ob",{});return}s.t>40&&(s.mode="done",s.result="rest",e&&e("stop",{}))}}function bx(s,t,e,i){let n=t.T,r=t.surface(s.x,s.z);if(s.y=e,r==="water"){s.mode="done",s.result="water",i&&i("splash",{});return}let a=zi[r];n.grad(s.x,s.z,Yn);let o=1/St(Yn.x,1,Yn.z),l=-Yn.x*o,c=o,h=-Yn.z*o,u=s.vx*l+s.vy*c+s.vz*h,f=-u,d=s.vx-u*l,p=s.vy-u*c,v=s.vz-u*h,m=1-t.rain*.45,g=St(d,v)||1e-6,y=st(s.back,-1,2)*Math.min(f,14)*(r==="green"?.42:r==="fairway"?.26:.08),E=a.t*m,_=g*E-y;d=d/g*_,v=v/g*_,p*=E;let T=a.e*m*st(1.15-f*.012,.55,1.1);s.back*=.45,s.side*=.35,s.bounces++;let M=f*T;i&&i("bounce",{surf:r,imp:f,first:s.bounces===1}),M<.9?(s.mode="roll",s.vx=d,s.vz=v,s.vy=0,r==="sand"&&(s.vx*=.3,s.vz*=.3)):(s.vx=d+l*M,s.vy=p+c*M,s.vz=v+h*M),St(s.x-n.pin.x,s.z-n.pin.z)<jr*1.3&&f<14&&(s.mode="done",s.result="cup",s.x=n.pin.x,s.z=n.pin.z,i&&i("cup",{}))}var Jf={T:{height:()=>0,level:-99,pin:{x:1e5,z:1e5},inBounds:()=>!0,x0:-1e6,nx:1e7},wind:{x:0,z:0},rain:0,treesNear:()=>null,surface:()=>"fairway"};function Sx(s,t){let e=dn(0,.01,0),i=s.loft*Math.PI/180;e.vz=-t*Math.cos(i),e.vy=t*Math.sin(i),e.back=s.spin,e.mode="air";for(let n=0;n<2400;n++){let r=e.y;e.t=0;let a=e.vz;if(wx(e),e.y<=0&&r>0)return-e.z}return-e.z}function wx(s){let t=Jf.T,e=t.height;t.height=()=>-1e6;let i=t.inBounds;_s(s,Jf,null),t.height=e,t.inBounds=i}var Kf={};for(let s of["driver","iron","wedge"]){let t=Pi[s],e=[];for(let i=0;i<=110;i+=2)e.push(Sx(t,Math.max(i,.5)));Kf[s]=e}function Tx(s,t){let e=Kf[s];for(let i=1;i<e.length;i++)if(e[i]>=t)return(i-1+(t-e[i-1])/(e[i]-e[i-1]))*2;return 110}var Ex=s=>Math.sqrt(2*zi.green.mu*ys*Math.max(.02,s));function nr(s,t,e){let i=Pi[e.club],n=t.surface(s.x,s.z),r=zi[n];s.t=0,s.hits=null,s.bounces=0,s.pinHit=!1,s.lip=!1,s.result=null,s.windK=e.windK??1;let a=Math.sin(e.aim),o=-Math.cos(e.aim);if(e.club==="putter"){let f=Ex(e.power*e.range)*1;return s.vx=a*f,s.vz=o*f,s.vy=0,s.back=s.side=0,s.mode="roll",s.y=t.T.height(s.x,s.z),s}let l=r.lie;n==="sand"&&e.club==="wedge"&&(l=.9),e.club==="driver"&&n!=="fairway"&&(l*=.8);let c=Tx(e.club,Math.max(1,i.carry*e.power*l*(e.boost||1))),h=(i.loft+(e.spinY||0)*-2.5)*Math.PI/180;return s.vx=a*c*Math.cos(h),s.vz=o*c*Math.cos(h),s.vy=c*Math.sin(h),s.back=i.spin*(n==="fairway"||n==="green"?1:.55)+(e.spinY||0)*.75,s.side=(e.spinX||0)*.55+(e.curve||0),s.mode="air",s.y=t.T.height(s.x,s.z)+.05,s}function Zn(s,t,e,i,n=26){let r=dn(t.x,t.y,t.z);nr(r,s,e);let a=null,o=r.y,l=0,c=0,h=(u,f)=>{u==="bounce"&&!a&&(a={x:r.x,y:r.y,z:r.z,surf:f.surf}),u==="tree"&&l++};for(;r.mode!=="done"&&r.t<n;)_s(r,s,h),r.y>o&&(o=r.y),i&&c++%6===0&&i.push(r.x,r.y,r.z);return i&&i.push(r.x,r.y,r.z),{b:r,land:a||{x:r.x,y:r.y,z:r.z,surf:"none"},apex:o,tree:l,result:r.result||"rest"}}var ed={fairway:0,green:0,rough:.28,sand:.5,jungle:.62,water:1.6};function Qf(s,t,e,i){let n=s.T,r=St(t-n.pin.x,e-n.pin.z);if(i==="green")return r<.3?1:1+st(1-Math.exp(-r/7.5))*.95+r*.008;let a=2+r/175+(r>218?.12:0);return r>12&&r<40&&(a+=.06),a+ed[i]}function jf(s,t,e){return t.result==="cup"?0:t.result==="water"||t.result==="ob"?2.1+Qf(s,e.x,e.z,"fairway")*.98:Qf(s,t.b.x,t.b.z,s.surface(t.b.x,t.b.z))+(t.tree?.15:0)}var _h=s=>s<5?8:s<12?18:s<24?34:60;function*id(s,t,e=1){let i=s.T,n=s.surface(t.x,t.z),r=St(t.x-i.pin.x,t.z-i.pin.z),a=Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z));if(n==="green"||n==="fairway"&&r<16){let h=_h(r),u=null,f=st(2.2/r+.16,.12,.6);for(let d of[0,1]){let p=d?u.shot:{aim:a,power:0},v=d?7:13,m=d?f/6:f;for(let g=0;g<v;g++){let y=p.aim+(g/(v-1)*2-1)*m;for(let E=0;E<9;E++){let _=d?p.power*h+(E-4)*.12*(1+r*.04):r*(.75+E*.085)+.15+E*.09,T=st(_/h,.01,1.1),M={club:"putter",aim:y,power:T,range:h},x=Zn(s,t,M,null,16),w=St(x.b.x-i.pin.x,x.b.z-i.pin.z),R=x.result==="cup"?-2+Math.abs(_-r*1.12)*.15:w+(x.result==="water"?20:0);(!u||R<u.c)&&(u={shot:M,c:R,r:x})}yield}}return td(s,t,u.shot,u)}let o=[],l=zi[n].lie;for(let h of["driver","iron","wedge"]){let u=Pi[h];if(h==="driver"&&n!=="fairway")continue;let f=h==="wedge"&&n==="sand"?.9:l;if(!(h==="wedge"&&r>u.carry*f*2.4))for(let d=-7;d<=7;d++){let p=a+d*.062*(r>60?1:.7),v=new Set([1,.9]);for(let m of[.8,.88,.95,1.02]){let g=r*m/(u.carry*f);g<1.05&&g>.12&&v.add(Math.round(g*50)/50)}r>170&&(v.add(.8),v.add(.7));for(let m of v){let g={club:h,aim:p,power:m,spinY:0},y=Zn(s,t,g);o.push({shot:g,r:y,c:jf(s,y,t)})}yield}}o.sort((h,u)=>h.c-u.c);let c=null;for(let h of o.slice(0,9)){let u=h.c*2;for(let[f,d]of[[.035,0],[-.035,0],[0,.05],[0,-.05],[.02,-.03],[-.02,.03]])u+=jf(s,Zn(s,t,{...h.shot,aim:h.shot.aim+f,power:h.shot.power+d}),t);u/=8,(!c||u<c.s)&&(c={...h,s:u}),yield}return td(s,t,c.shot,c)}function td(s,t,e){let i=[],n=Zn(s,t,e,i);return{shot:e,path:i,land:n.land,end:{x:n.b.x,y:n.b.y,z:n.b.z},result:n.result,apex:n.apex}}function Mh(s,t,e,i,n,r,a=Math.random){let o=s.surface(t.x,t.z),l=Pi[e.shot.club],c={...e.shot},h=1+Math.pow(1-i/100,1.3)*2.1+n,u=zi[o].disp*l.disp;if(c.club==="putter")c.aim+=er(a)*.011*h/r,c.power*=1+er(a)*.05*h/r;else{let f=er(a)*.017*h*u/r;c.aim+=f,c.curve=st(er(a)*.05*h*u/r,-.6,.6),c.power*=1+st(er(a)*.026*h*u/r,-.28,.12)}return c.quality=st(1-Math.abs((c.power/e.shot.power-1)*6)-Math.abs(c.aim-e.shot.aim)*12,0,1),c}var ta=class{constructor(t={}){this.max=100,this.energy=t.start??60,this.regen=t.regen??3.4,this.cds={};for(let e in Je)this.cds[e]=0}update(t){this.energy=Math.min(this.max,this.energy+this.regen*t);for(let e in this.cds)this.cds[e]=Math.max(0,this.cds[e]-t)}cost(t,e){return Math.round(Je[t].cost*(e&&(t==="bunker"||t==="growth")?1.4:1))}can(t,e){return this.cds[t]<=0&&this.energy>=this.cost(t,e)}spend(t,e){this.energy-=this.cost(t,e),this.cds[t]=Je[t].cd}};function Tl(s,t,e){let i=s.T,n=e?e.shot.aim:Math.atan2(i.pin.x-t.x,-(i.pin.z-t.z)),r=Math.cos(n),a=Math.sin(n),o=e?e.end:t,l=1,c=-1e9;for(let h of[1,-1]){let u=0;for(let f of[8,14,20]){let d=o.x+r*h*f,p=o.z+a*h*f;u+=ed[s.surface(d,p)]+(i.inBounds(d,p)?0:1.6)}u>c&&(c=u,l=h)}return{x:r*l,z:a*l}}function El(s,t,e){let{target:i,dir:n,avoid:r,power:a=1}=e;if(t==="gale")return s.gale(n.x,n.z,11.5*a,Je.gale.dur),{ok:!0};if(t==="warp")return s.warp(n.x,n.z,.062*a,Je.warp.dur),{ok:!0};if(t==="tempest")return s.tempest(Je.tempest.dur),{ok:!0};let o=t==="bunker"?5.6*Math.sqrt(a):7*Math.sqrt(a),l=s.legalSpot(i.x,i.z,o,r);return l?(t==="bunker"?s.bloom(l.x,l.z,o):s.overgrow(l.x,l.z,o,r),{ok:!0,x:l.x,z:l.z}):{ok:!1}}var nd=.05,sr=[.25,.5,.75,1],Ax=[nd,.12,...sr],Rx={x:1e5,z:1e5},Cx=()=>null;function sd(s){let t=Object.create(s);return t.T=Object.create(s.T),t.T.pin=Rx,t.treesNear=Cx,t}function rr(s,t,e){let i=dn(t.x,t.y,t.z),n=e.club==="putter",r=!1;nr(i,s,e);let a=c=>{c==="bounce"&&(r=!0)};for(;i.mode!=="done"&&!(r&&!n)&&i.t<16;)_s(i,s,a);let o=i.x-t.x,l=i.z-t.z;return{x:i.x,y:Math.max(i.y,s.T.level),z:i.z,d:St(o,l),a:Math.atan2(o,-l)}}function ea(s,t,e){let i=Ax.map(n=>({p:n,d:rr(s,t,{...e,power:n}).d}));return{pts:i,min:i[0].d,max:Math.max(...i.map(n=>n.d)),ticks:sr.map(n=>i.find(r=>r.p===n).d)}}function bh(s,t,e,i,n=ea(s,t,e)){let r=n.pts;if(i<=n.min)return nd;let a=1;for(;a<r.length&&r[a].d<i;)a++;if(a===r.length)return r.reduce((h,u)=>u.d>h.d?u:h).p;let o=r[a-1],l=r[a],c=Math.abs(l.d-i)<Math.abs(o.d-i)?l:o;for(let h=0;h<9&&Math.abs(c.d-i)>.004*i+.02;h++){let u=h%3===2?.5:st((i-o.d)/(l.d-o.d||1),.06,.94),f=Y(o.p,l.p,u),d={p:f,d:rr(s,t,{...e,power:f}).d};Math.abs(d.d-i)<Math.abs(c.d-i)&&(c=d),d.d<i?o=d:l=d}return c.p}function rd(s,t,e,i){let n=i.x-t.x,r=i.z-t.z,a=Math.atan2(n,-r),o={...e,aim:a},l=null,c;for(let h=0;h<5;h++){c||(c=ea(s,t,o)),o.power=bh(s,t,o,St(n,r),c);let u=rr(s,t,o),f=St(u.x-i.x,u.z-i.z);(!l||f<l.e)&&(l={aim:o.aim,power:o.power,land:u,range:c,e:f});let d=Qr(a-u.a);if(Math.abs(d)<.002||Math.abs(d)>.8)break;o.aim=Qr(o.aim+d)}return l}var Px={driver:0,iron:.08,wedge:.5,putter:.72};function ad(s,t,e){let i=Px[s],n=s==="putter"?Zt(16,1,e):Math.max(Zt(115,12,e),Zt(.8,.2,t)*.6);return st(i+(1-i)*n)}var od=s=>Y(.95,.34,s);function ld(s,t){let e=Math.min(t*1.02,Math.max(s/.75,.2));return{v:e,hold:st(.8-s/e,0,.4)}}var cd=(s,t,e,i)=>i>.18&&s<=Math.min(.26,Math.max(t*.6,e*2.9));var hd={gale:5,bunker:5,warp:6,growth:5,tempest:11},ud=1.8;function Sh(s){let t=s.T.tee;return dn(t.x,s.T.height(t.x,t.z),t.z)}function Zi(s,t){return St(t.x-s.T.pin.x,t.z-s.T.pin.z)}function fd(s,t,e,i,n){let r=St(t.x-s.T.pin.x,t.z-s.T.pin.z),a=Zi(s,e);if(e.result==="cup")return{d:14,tag:"cup"};if(e.result==="water")return{d:-24,tag:"water"};if(e.result==="ob")return{d:-24,tag:"ob"};let o=s.surface(e.x,e.z);if(i==="putter")return a<.8?{d:-7,tag:"lipout"}:{d:-st(8+a*1.6,8,20),tag:"missputt"};if(o==="sand")return{d:-14,tag:"sand"};if(o==="jungle")return{d:-14,tag:"jungle"};if(e.hits&&e.hits.length)return{d:-11,tag:"tree"};if(o==="green")return a<4?{d:11,tag:"pin"}:{d:6,tag:"green"};if(o==="fairway"){let l=n?St(e.x-n.end.x,e.z-n.end.z):0;return a<r*.75&&l<30?{d:5,tag:"fairway"}:{d:-5,tag:"short"}}return{d:-6,tag:"rough"}}var Ix={1:["One for the grass.","The flag says sorry.","So close to respectable."],2:["It went in. Eventually.","Scenic route."],3:["Nobody saw that. Right?","The hole is relieved too."]},Lx=45;function dd({strokes:s,par:t,club:e,metres:i=0,course:n=!1},r=Math.random){let a=s-t,o=e!=="putter",l=o&&i<=Lx,c=`From ${Yi(i)} yards out`,h=f=>f[Math.floor(r()*f.length)],u=(f,d,p,v)=>({text:f,hype:d,c:p,sub:n?a<0?"Ren takes the hole":a===0?"Hole halved":"The hole is yours":v,over:a});if(s===1)return u("HOLE IN ONE!",4,"#ffd83d","One swing. That is all it took.");if(a<=-4)return u("CONDOR!",4,"#ffd83d","Four under. On one hole.");if(a===-3)return u("ALBATROSS!",4,"#ffd83d",o?c:"Three under. On one hole.");if(a===-2)return u("EAGLE!",3,"#ffb020",l?"Chipped it in!":o?c:"Two under par");if(o){let f=a<0?"For birdie!":a===0?"Saves par!":a===1?"Bogey, but with style":"Better late than never";return u(l?"CHIP-IN!":"HOLED OUT!",a<0?3:a<2?2:1,a<0?"#ff7fb2":"#5ff4ff",f)}return a===-1?u("BIRDIE!",2,"#5ff0b0","One under par"):a===0?u("PAR!",1,"#8fe3ff","Right on the number"):u({1:"BOGEY",2:"DOUBLE BOGEY",3:"TRIPLE BOGEY"}[a]||`PLUS ${a}`,0,"#d9c8ff",h(Ix[Math.min(3,a)]))}ee.enabled=!1;var Al={sakura:{sun:[.55,.7,.42],shade:"#8c86c9",rim:"#fff3d6",fog:"#f6d3e2",fogNear:170,fogFar:760,skyTop:"#2674de",skyMid:"#86cdfd",skyLow:"#ffd9e6",rough:["#42a258","#338e50"],fair:["#94df5a","#7dd04f"],green:["#c0f581","#aceb6e"],fringe:"#62c052",sand:["#ffefbe","#f3cb7c"],rock:["#a89a94","#8c7d80"],shore:"#d9c79a",water:["#2390dc","#55caf4","#f0fcff"],line:"#235238",accent:"#ff7fb2",ink:"#2b1d3a"},cliff:{sun:[.55,.6,.35],shade:"#6d7fae",rim:"#ffe7b0",fog:"#b9cbd8",fogNear:120,fogFar:620,skyTop:"#2c4470",skyMid:"#7a9cbe",skyLow:"#f3dcae",rough:["#4f9160","#407e57"],fair:["#97d569","#82c55d"],green:["#bdee87","#aae076"],fringe:"#6cb35e",sand:["#fbe6ba","#e6c891"],rock:["#8d8596","#6d6680"],shore:"#8d8596",water:["#17648f","#2b92b8","#eefaff"],line:"#24453f",accent:"#ffd34d",ink:"#1d2036"},neon:{sun:[.5,.72,.3],shade:"#5a4fb0",rim:"#8ff6ff",fog:"#3a2170",fogNear:110,fogFar:640,skyTop:"#0c0830",skyMid:"#33187a",skyLow:"#d23fa4",rough:["#1b5674","#174768"],fair:["#33b196","#2a9d85"],green:["#5ff0b0","#4bdc9f"],fringe:"#2f9e92",sand:["#d8b6ff","#a884e6"],rock:["#5a4a96","#41357a"],shore:"#6a4fb8",water:["#1a1f86","#3b3fd0","#5ff4ff"],line:"#0e2747",accent:"#ff4fd8",ink:"#0d0626",neon:1}},ae=s=>new $t(s),Ht={uTime:{value:0},uSun:{value:new D(0,1,0)},uShade:{value:ae("#888")},uRim:{value:ae("#fff")},uFog:{value:ae("#fff")},uFogN:{value:100},uFogF:{value:600},uRain:{value:0},uFlash:{value:0},uWind:{value:new vt},uNeon:{value:0},uPx:{value:.001}};function ia(s){Ht.uSun.value.set(...s.sun).normalize(),Ht.uShade.value.set(s.shade),Ht.uRim.value.set(s.rim),Ht.uFog.value.set(s.fog),Ht.uFogN.value=s.fogNear,Ht.uFogF.value=s.fogFar,Ht.uNeon.value=s.neon?1:0}var ci=`
uniform float uTime,uFogN,uFogF,uRain,uFlash,uNeon,uPx; uniform vec3 uSun,uShade,uRim,uFog; uniform vec2 uWind;
float h21(vec2 p){p=fract(p*vec2(234.34,435.345));p+=dot(p,p+34.23);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 wx(vec3 c,float fogD){ // weather + aerial perspective
  float g=dot(c,vec3(.3,.55,.15)); c=mix(c,mix(vec3(g),c,.72)*vec3(.72,.78,.9),uRain*.75);
  vec3 fc=mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8);
  float f=smoothstep(uFogN*(1.-uRain*.55),uFogF*(1.-uRain*.4),fogD); c=mix(c,fc,f*.92);
  return c+uFlash*vec3(.55,.6,.7);
}`;function Ke(s={}){let t={};return s.vc&&(t.VC=1),s.map&&(t.MAP=1),s.sway&&(t.SWAY=1),s.dapple&&(t.DAPPLE=1),s.spec&&(t.SPEC=1),s.grow&&(t.GROW=1),new fe({defines:t,side:s.side??ln,transparent:!!s.transparent,depthWrite:s.depthWrite??!0,uniforms:{...Ht,...s.shade?{uShade:{value:ae(s.shade)}}:{},uCol:{value:ae(s.color??"#fff")},uEm:{value:s.em??0},uMap:{value:s.map??null},uRimK:{value:s.rim??.35},uAlpha:{value:s.alpha??1},uHit:{value:0}},vertexShader:`${ci}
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
      vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ci}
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
      float aa=clamp(fwidth(l)*.8,.002,.03); // steps stay about a pixel wide at any distance
      float s1=smoothstep(.485-aa,.485+aa,l), s2=smoothstep(.815-aa,.815+aa,l), s0=smoothstep(.22-aa,.22+aa,l);
      vec3 c=mix(b*uShade,b,s1); c=mix(c*mix(vec3(.8,.78,.92),vec3(1.),s0),c,s1); c=mix(c,min(b*1.13+.045,vec3(1.)),s2);
      float fr=1.-max(dot(N,V),0.),ra=clamp(fwidth(fr),.004,.05); float rim=smoothstep(.68-ra,.68+ra,fr)*step(.35,l+uNeon*.3); c=mix(c,uRim,rim*uRimK*mix(.55,1.15,s1)); // thin edge light, strongest on the sunny side
      #ifdef SPEC
        vec3 H=normalize(uSun+V); c+=smoothstep(.93,.95,max(dot(N,H),0.))*.55;
      #endif
      c=mix(c,b,clamp(e,0.,1.)); c=mix(c,vec3(1.),uHit);
      vec3 o=wx(c,length(cameraPosition-vW)); o=mix(o,b*(1.+max(0.,e-1.)*.5),clamp(e,0.,1.)*.8);
      gl_FragColor=vec4(o,a); }`})}function na(s={}){let t={};return s.sway&&(t.SWAY=1),new fe({defines:t,side:Ve,uniforms:{...Ht,uInk:{value:ae(s.color??"#2b1d3a")},uW:{value:s.w??2.2},uMax:{value:s.max??.12}},vertexShader:`${ci}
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
      float dist=length(cameraPosition-w.xyz); w.xyz+=n*min(uMax,dist*uPx*uW); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ci} uniform vec3 uInk;varying vec3 vW; void main(){ gl_FragColor=vec4(wx(uInk,length(cameraPosition-vW)),1.); }`})}function pn(s,t,e=2.2,i=.05,n){let r=new qt(s,t),a=new qt(s,na({w:e,max:i,color:n}));return r.add(a),r.userData.ink=a,r}function Ii(s){let t=0,e=0,i=[];for(let d of s){let p=d.g,v=d.m||new ce().compose(new D(...d.p||[0,0,0]),new Ze().setFromEuler(new rn(...d.r||[0,0,0])),typeof d.s=="number"?new D(d.s,d.s,d.s):new D(...d.s||[1,1,1]));if(p=p.clone().applyMatrix4(v),p.index||p.setIndex([...Array(p.attributes.position.count).keys()]),v.determinant()<0){let m=p.index;for(let g=0;g<m.count;g+=3){let y=m.getX(g);m.setX(g,m.getX(g+1)),m.setX(g+1,y)}}i.push([p,ae(d.c||"#fff"),d.e||0,d.c2?ae(d.c2):null]),t+=p.attributes.position.count,e+=p.index.count}let n=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=new Float32Array(t),l=new Float32Array(t*2),c=new Uint32Array(e),h=0,u=0;for(let[d,p,v,m]of i){let g=d.attributes.position,y=d.attributes.normal;d.computeBoundingBox();let E=d.boundingBox;n.set(g.array,h*3),r.set(y.array,h*3),d.attributes.uv&&l.set(d.attributes.uv.array,h*2);for(let _=0;_<g.count;_++){let T=p;m&&(T=m.clone().lerp(p,(g.getY(_)-E.min.y)/(E.max.y-E.min.y||1))),a[(h+_)*3]=T.r,a[(h+_)*3+1]=T.g,a[(h+_)*3+2]=T.b,o[h+_]=v}for(let _=0;_<d.index.count;_++)c[u+_]=d.index.array[_]+h;h+=g.count,u+=d.index.count}let f=new Ee;return f.setAttribute("position",new ve(n,3)),f.setAttribute("normal",new ve(r,3)),f.setAttribute("color",new ve(a,3)),f.setAttribute("em",new ve(o,1)),f.setAttribute("uv",new ve(l,2)),f.setIndex(new ve(c,1)),f}function Cn(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let n=new hs(i);return n.anisotropy=4,n}var Rn=class{constructor(t,e={}){this.max=t;let i=this.geo=new Ee;this.pos=new Float32Array(t*6),this.nxt=new Float32Array(t*6),this.side=new Float32Array(t*2),this.u=new Float32Array(t*2);let n=new Uint16Array((t-1)*6);for(let r=0;r<t;r++)this.side[r*2]=1,this.side[r*2+1]=-1,r<t-1&&n.set([r*2,r*2+1,r*2+2,r*2+1,r*2+3,r*2+2],r*6);i.setAttribute("position",new ve(this.pos,3)),i.setAttribute("nxt",new ve(this.nxt,3)),i.setAttribute("side",new ve(this.side,1)),i.setAttribute("u",new ve(this.u,1)),i.setIndex(new ve(n,1)),this.mat=new fe({transparent:!0,depthWrite:!1,depthTest:e.depthTest??!0,side:pe,blending:e.add?Wn:Vn,uniforms:{...Ht,uCol:{value:ae(e.color||"#fff")},uCol2:{value:ae(e.color2||e.color||"#fff")},uW:{value:e.w||4},uMin:{value:e.min||.02},uDash:{value:e.dash||0},uA:{value:e.alpha??1},uFade:{value:e.fade?1:0},uEdge:{value:ae(e.ink||"#000")},uEdgeK:{value:e.ink?1:0}},vertexShader:`${ci} attribute vec3 nxt;attribute float side,u;uniform float uW,uMin,uFade;varying float vU,vS;
        void main(){ vU=u;vS=side; vec4 a=viewMatrix*vec4(position,1.),b=viewMatrix*vec4(nxt,1.); vec2 d=b.xy/max(.1,-b.z)-a.xy/max(.1,-a.z); d=length(d)>1e-6?normalize(d):vec2(1,0);
        float w=max(uMin,-a.z*uPx*uW)*(uFade>.5?mix(.15,1.,u):1.); a.xy+=vec2(-d.y,d.x)*side*w; gl_Position=projectionMatrix*a; }`,fragmentShader:`${ci} uniform vec3 uCol,uCol2,uEdge;uniform float uDash,uA,uFade,uEdgeK;varying float vU,vS;
        void main(){ float a=uA; if(uDash>0.){ float f=fract(vU*uDash-uTime*1.6); a*=smoothstep(0.,.08,f)*(1.-smoothstep(.58,.66,f)); } if(uFade>.5)a*=vU*vU; vec3 c=mix(uCol2,uCol,smoothstep(.35,.6,1.-abs(vS))); c=mix(c,uEdge,uEdgeK*smoothstep(.72,.8,abs(vS))*.85); a*=smoothstep(1.,mix(.8,.93,uEdgeK),abs(vS)); if(a<.01)discard; gl_FragColor=vec4(c,a); }`}),this.mesh=new qt(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.order??5,this.set([])}set(t){let e=Math.min(this.max,t.length/3);if(this.mesh.visible=e>1,e<2)return;let i=t.length/3-e;for(let n=0;n<e;n++){let r=(n+i)*3,a=Math.min(n+1,e-1)+i,o=a*3;for(let l=0;l<2;l++){let c=n*6+l*3;this.pos[c]=t[r],this.pos[c+1]=t[r+1],this.pos[c+2]=t[r+2],n<e-1?(this.nxt[c]=t[o],this.nxt[c+1]=t[o+1],this.nxt[c+2]=t[o+2]):(this.nxt[c]=2*t[r]-t[r-3],this.nxt[c+1]=2*t[r+1]-t[r-2],this.nxt[c+2]=2*t[r+2]-t[r-1]),this.u[n*2+l]=n/(e-1)}}this.geo.setDrawRange(0,(e-1)*6);for(let n of["position","nxt","u"])this.geo.attributes[n].needsUpdate=!0}};function wh(s,t,e,i,n,r,a,o,l){let c=[],h=16+Math.floor(n/26);for(let f=0;f<h;f++){let d=t()*2-1,p=Math.sqrt(Math.max(0,1-d*d));c.push([e+d*n*.5,i-t()*r*p*.82,(.13+.15*t())*r*(.55+p*.8)])}let u=(f,d,p,v)=>{s.fillStyle=f,s.beginPath();for(let m of c)s.moveTo(m[0]+d*m[2]+m[2]*v,m[1]+p*m[2]),s.arc(m[0]+d*m[2],m[1]+p*m[2],m[2]*v,0,De);s.fill()};s.save(),s.beginPath(),s.rect(e-n,i-r*2.2,n*2,r*2.2+r*.08),s.clip(),u(l,0,0,1),u(o,-.12,-.16,.86),u(a,-.24,-.32,.64),s.restore()}var Th=(s,t,e,i,n,r,a,o)=>{s.fillStyle=r,s.beginPath(),s.moveTo(0,o);let l=[t()*9,t()*9,t()*9];for(let c=0;c<=e;c+=6){let h=c/e*De;s.lineTo(c,i-n*(.5+.3*Math.sin(h*a+l[0])+.22*Math.sin(h*a*2+l[1])+.1*Math.sin(h*a*5+l[2])+.03*Math.sin(h*a*17)))}s.lineTo(e,o),s.fill()};function Dx(s,t,e,i){let n=An(s.length*91+5),r=i*.88;if(s==="sakura"){for(let p=0;p<13;p++){let v=(p+.15+n()*.5)/13*e,m=n.range(70,210);wh(t,n,v,r-n.range(20,120),m*n.range(1.7,2.7),m,"#ffffff","#f6e6fb","#c7c6f0")}let a=e*.545,o=r+20,l=300,c=520,h=p=>{for(let v=0;v<=20;v++){let m=v/20;t.lineTo(a+p*(34+c*Math.pow(m,1.55)),o-l*(1-m))}};t.fillStyle="#7f92d8",t.beginPath(),t.moveTo(a-34,o-l),h(-1),t.lineTo(a+34+c,o);for(let p=20;p>=0;p--){let v=p/20;t.lineTo(a+34+c*Math.pow(v,1.55),o-l*(1-v))}t.fill(),t.fillStyle="#6b7bc8",t.beginPath(),t.moveTo(a+6,o-l);for(let p=0;p<=20;p++){let v=p/20;t.lineTo(a+34+c*Math.pow(v,1.55),o-l*(1-v))}t.lineTo(a+120,o),t.lineTo(a+46,o-l*.55),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(a-34,o-l);let u=[-.34,-.2,-.27,-.13,-.24,-.1,-.2,-.16,-.3];t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66);for(let p=0;p<u.length;p++){let v=1-(p+.5)/u.length;t.lineTo(a-125+250*v,o-l*(1+u[p]*1.05))}t.lineTo(a-34-c*Math.pow(.32,1.55),o-l*.68),t.fill(),t.fillStyle="#d5dcfa",t.beginPath(),t.moveTo(a+8,o-l),t.lineTo(a+34,o-l),t.lineTo(a+34+c*Math.pow(.34,1.55),o-l*.66),t.lineTo(a+90,o-l*.8),t.lineTo(a+40,o-l*.78),t.fill(),Th(t,n,e,r+6,95,"#a7b6ea",7,i),Th(t,n,e,r+26,80,"#86b7c8",9,i),Th(t,n,e,r+52,74,"#6db88f",12,i);let f=e*.41,d=r+6;t.fillStyle="#c4527a";for(let p=0;p<5;p++){let v=74-p*10,m=d-p*26;t.fillRect(f-v*.27,m-20,v*.54,22),t.beginPath(),t.moveTo(f-v*.62,m-14),t.quadraticCurveTo(f-v*.3,m-20,f-v*.2,m-32),t.lineTo(f+v*.2,m-32),t.quadraticCurveTo(f+v*.3,m-20,f+v*.62,m-14),t.fill()}t.fillRect(f-2,d-160,4,40)}else if(s==="cliff"){for(let a=0;a<3;a++)for(let o=0;o<15;o++){let l=(o+n())/15*e,c=n.range(90,190);wh(t,n,l,r-470+a*165+n.range(-30,30),c*n.range(2.2,3.6),c,["#8b9dbb","#a9b8cc","#f2dfc0"][a],["#6b7da0","#8c9fbb","#cdbfb8"][a],["#4a5a7e","#6d80a2","#98a0b4"][a])}t.fillStyle="rgba(255,238,190,.55)";for(let a=0;a<9;a++){let o=e*(.42+a*.021),l=n.range(8,26);t.beginPath(),t.moveTo(o,r-250),t.lineTo(o+l,r-250),t.lineTo(o+l*2-60,r+8),t.lineTo(o-80,r+8),t.globalAlpha=.3,t.fill(),t.globalAlpha=1}for(let a=0;a<10;a++){let o=n()*e,l=n.range(30,110),c=n.range(24,90);t.fillStyle="#7f93ad",t.beginPath(),t.moveTo(o-l,r+10),t.lineTo(o-l*.6,r-c*.8),t.lineTo(o-l*.1,r-c),t.lineTo(o+l*.5,r-c*.7),t.lineTo(o+l,r+10),t.fill()}}else{for(let f=0;f<700;f++){t.fillStyle=`rgba(255,${200+n()*55|0},255,${.3+n()*.7})`;let d=n()<.05?3.4:n.range(1,2);t.fillRect(n()*e,n()*r*.9,d,d)}let a=e*.6,o=r-430,l=135,c=t.createRadialGradient(a,o,l*.9,a,o,l*2.2);c.addColorStop(0,"rgba(255,170,240,.55)"),c.addColorStop(1,"rgba(255,120,240,0)"),t.fillStyle=c,t.fillRect(a-400,o-400,800,800),t.fillStyle="#fff1fb",t.beginPath(),t.arc(a,o,l,0,De),t.fill(),t.fillStyle="#f5c6ee";for(let[f,d,p]of[[-50,-30,34],[40,50,26],[30,-60,18],[-20,70,20],[80,-8,14]])t.beginPath(),t.arc(a+f,o+d,p,0,De),t.fill();for(let f=0;f<9;f++){let d=n.range(40,90);wh(t,n,(f+n())/9*e,r-n.range(90,260),d*4,d,"#8a49c9","#6433ab","#43218a")}for(let f=0;f<3;f++)for(let d=-20;d<e;){let p=n.range(34,92),v=n.range(50,230-f*40),m=r+50;t.fillStyle=["#3d1f86","#2a1568","#190c48"][f],t.fillRect(d,m-v,p,v),n()<.3&&t.fillRect(d+p/2-2,m-v-40,4,40);for(let g=m-v+8;g<m-8;g+=11)for(let y=d+5;y<d+p-6;y+=9)n()<.33&&(t.fillStyle=n.pick(["#ffd76b","#5ff4ff","#ff7fe0","#ffd76b"]),t.globalAlpha=.35+f*.3,t.fillRect(y,g,4,5),t.globalAlpha=1);n()<.2&&(t.fillStyle=n.pick(["#ff4fd8","#39f0ff","#ffe14f"]),t.fillRect(d+6,m-v+10,9,Math.min(v-20,70))),d+=p+n.range(-4,14)}let h=e*.44,u=r+30;t.strokeStyle="#ff5fc8",t.lineWidth=9,t.shadowColor="#ff2fc0",t.shadowBlur=26,t.beginPath(),t.moveTo(h-70,u),t.lineTo(h-60,u-190),t.moveTo(h+70,u),t.lineTo(h+60,u-190),t.moveTo(h-86,u-140),t.lineTo(h+86,u-140),t.moveTo(h-112,u-200),t.quadraticCurveTo(h,u-182,h+112,u-200),t.stroke(),t.shadowBlur=0}}function pd(s,t){let e=Cn(4096,1024,(r,a,o)=>Dx(s,r,a,o));e.wrapS=Hs,e.generateMipmaps=!1,e.minFilter=He;let i=new fe({side:Ve,depthWrite:!1,uniforms:{...Ht,uTex:{value:e},a:{value:ae(t.skyTop)},b:{value:ae(t.skyMid)},c:{value:ae(t.skyLow)},uDrift:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`${ci} uniform sampler2D uTex;uniform vec3 a,b,c;uniform float uDrift;varying vec3 vP;
      void main(){ vec3 d=normalize(vP); float y=d.y; vec3 k=mix(c,b,smoothstep(-.01,.2,y)); k=mix(k,a,smoothstep(.15,.7,y)); float hz=(.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz)))*smoothstep(.3,.0,y); k=mix(k,min(c*1.06,vec3(1.)),hz*.4); // warmer toward the sun
      float u=atan(d.x,-d.z)/3.14159+.5; float v=(y+.09)/.75; 
      vec4 t=texture2D(uTex,vec2(u+uTime*uDrift*step(.24,v),clamp(v,.001,.999))); t.a*=1.-smoothstep(.9,1.,v); k=mix(k,t.rgb,t.a);
      k=mix(k,mix(vec3(dot(k,vec3(.33))),k,.45)*vec3(.5,.56,.68),uRain*.72); if(y<0.)k=mix(k,mix(uFog,uFog*vec3(.55,.6,.72),uRain*.8),smoothstep(0.,-.06,y));
      gl_FragColor=vec4(k+uFlash*vec3(.6,.65,.75),1.); }`});e.premultiplyAlpha=!1;let n=new qt(new de(10,48,32),i);return n.frustumCulled=!1,n.renderOrder=-10,n}var Cl=(s,t,e)=>new D(s,t,e),gi=(s,t,e,i=8)=>new Ge(s,t,e,i),di=(s,t,e)=>new Si(s,t,e);function Nx(s,t,e){let i=s.nx*s.nz,n=new Uint16Array(i*4),r=Or.toHalfFloat;for(let c=0;c<i;c++)n[c*4]=r(st(s.fair[c],-90,200)),n[c*4+1]=r(st(s.green[c],-90,200)),n[c*4+2]=r(st(s.sand[c],-90,200)),n[c*4+3]=r(st(s.water[c],-90,200));let a=new ls(n,s.nx,s.nz,Ci,Ri);a.minFilter=a.magFilter=He,a.needsUpdate=!0;let o=c=>({value:ae(c)}),l=c=>({value:Array.from({length:c},()=>new re(0,0,0,0))});return new fe({defines:t.neon?{NEON:1}:{},uniforms:{...Ht,uSdf:{value:a},uShad:{value:e},uOrg:{value:new re(s.x0,s.z0,(s.nx-1)*Wt,(s.nz-1)*Wt)},uRes:{value:new vt(s.nx,s.nz)},cR1:o(t.rough[0]),cR2:o(t.rough[1]),cF1:o(t.fair[0]),cF2:o(t.fair[1]),cG1:o(t.green[0]),cG2:o(t.green[1]),cFr:o(t.fringe),cS1:o(t.sand[0]),cS2:o(t.sand[1]),cK1:o(t.rock[0]),cK2:o(t.rock[1]),cSh:o(t.shore),cL:o(t.line),cA:o(t.accent),uBk:l(8),uPt:l(6),uDc:l(4),uDcC:{value:Array.from({length:4},()=>new re(1,1,1,0))},uOb:{value:s.hole.ob},uLevel:{value:s.level},uGrid:{value:0},uBurst:{value:new re(0,0,-9,0)},uBurstC:{value:ae("#fff")},uPin:{value:new vt(s.pin.x,s.pin.z)}},vertexShader:`${ci} varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${ci}
      uniform sampler2D uSdf,uShad;uniform vec4 uOrg;uniform vec2 uRes,uPin;uniform vec3 cR1,cR2,cF1,cF2,cG1,cG2,cFr,cS1,cS2,cK1,cK2,cSh,cL,cA;uniform vec4 uBk[8],uPt[6],uDc[4],uDcC[4];uniform float uOb,uLevel,uGrid;uniform vec4 uBurst;uniform vec3 uBurstC;varying vec3 vW,vN;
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
      float ff=fill(fw); c=mix(c,mix(cR1,cF2,.42),fill(fw-1.5)); c=mix(c,fc,ff); c=mix(c,cL,edge(fw,.09)*.75*(1.-smoothstep(90.,260.,dist)));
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
      // hole-out shockwave: inked rings that race out from the cup and thin to nothing (they hug the green, so nothing z-fights)
      if(uBurst.w>0.){ vec2 q=p-uBurst.xy; float r=length(q),t=uTime-uBurst.z; if(t<1.5&&r<uBurst.w*1.2){ float an=atan(q.y,q.x)*1.27324; float pop=clamp(t/.26,0.,1.);
        if(pop<1.){ float sp=abs(fract(an*1.5)-.5)*2.; o=mix(o,vec3(1.),fill(r-uBurst.w*.42*(1.-pop*pop)*mix(.35,1.,sp*sp))); }
        for(int j=0;j<3;j++){ float u=(t-float(j)*.15)/.85; if(u<=0.||u>=1.)continue; float e=1.-(1.-u)*(1.-u)*(1.-u),R=uBurst.w*e*(1.-.17*float(j)); if(j==0)R*=1.+.09*(abs(fract(an*2.)-.5)*4.-1.)*(1.-u);
          float w=uBurst.w*(j==1?.026:.052)*(1.-u),d=abs(r-R); o=mix(o,cL*.55,fill(d-w-.03)); o=mix(o,j==1?vec3(1.):uBurstC,fill(d-w)); o=mix(o,vec3(1.),fill(d-w*.36)); } } }
      gl_FragColor=vec4(o,1.); }`})}function Ux(s,t,e,i){let n=r=>({value:ae(r)});return new fe({transparent:!0,depthWrite:!!i,uniforms:{...Ht,uSdf:{value:e},uOrg:{value:new re(s.x0,s.z0,(s.nx-1)*Wt,(s.nz-1)*Wt)},uRes:{value:new vt(s.nx,s.nz)},a:n(t.water[0]),b:n(t.water[1]),f:n(t.water[2]),uSea:{value:i?1:0},uRp:{value:Array.from({length:4},()=>new re(0,0,-9,0))}},vertexShader:`${ci} uniform float uSea; varying vec3 vW; varying float vH; void main(){ vec4 w=modelMatrix*vec4(position,1.); vH=0.; if(uSea>.5){ vH=sin(w.x*.09+uTime*1.1)*.35+sin(w.z*.13-uTime*1.4+w.x*.05)*.3; w.y+=vH*(1.+uRain); } vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`${ci} uniform sampler2D uSdf;uniform vec4 uOrg;uniform vec2 uRes;uniform vec3 a,b,f;uniform float uSea;uniform vec4 uRp[4];varying vec3 vW;varying float vH;
      vec2 cell(vec2 p){ vec2 i=floor(p),q=fract(p); float m=9.,m2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y); float h=h21(i+o); vec2 r=o+.5+.42*sin(uTime*.7+6.28*vec2(h,h21(i+o+9.)))-q; float d=dot(r,r); if(d<m){m2=m;m=d;}else if(d<m2)m2=d; } return vec2(sqrt(m),sqrt(m2)); }
      void main(){ vec2 p=vW.xz; vec2 q=(p-uOrg.xy)/uOrg.zw; float w=-40.; vec2 cq=clamp(q,0.,1.); w=texture2D(uSdf,(cq*(uRes-1.)+.5)/uRes).a; float outk=length((q-cq)*uOrg.zw); w-=outk;
      float dist=length(cameraPosition-vW); float sc=uSea>.5?.16:.42; vec2 d=cell(p*sc+uWind*uTime*.03*0.+vec2(uTime*.06,uTime*.09)); float ln=1.-smoothstep(.05,.09,d.y-d.x);
      float k=smoothstep(.45,.5,vn(p*.06+uTime*.05)); vec3 c=mix(a,b,k*.55); c=mix(c,b*1.12,(1.-smoothstep(.2,.24,d.x))*.5*(1.-smoothstep(80.,220.,dist))); c=mix(c,f,ln*(.55-.3*uNeon)*(1.-smoothstep(90.,300.,dist)));
      c=mix(c,b*1.15,smoothstep(.3,.5,vH)*.5); c=mix(c,min(b*1.12+.04,vec3(1.)),smoothstep(7.,1.5,-w)*.42); // shallows
      float gl=step(.9,vn(vec2(p.x*.5+uTime*.22,p.y*2.3-uTime*.1)))*step(.55,vn(p*.11-uTime*.07)); c=mix(c,f,gl*.6*smoothstep(10.,26.,dist)*(1.-smoothstep(130.,320.,dist))); // flat sun glints
      // shore foam: breathing bands
      float s=-w+(vn(p*.8+uTime*.3)-.5)*1.1; float fo=1.-smoothstep(1.,1.15,s-1.+sin(uTime*1.3+p.x*.1)*.25); float bd=1.-smoothstep(.12,.2,abs(s-3.2-sin(uTime*.9+p.y*.1)*.6)); c=mix(c,f,clamp(fo+bd*.7,0.,1.)*mix(.92,.6,uNeon));
      if(uSea>.5){ float s3=1.-smoothstep(.2,.34,abs(s-6.5-sin(uTime*.7)*1.2)); c=mix(c,f,s3*.45); }
      for(int i=0;i<4;i++){ float t=uTime-uRp[i].z; if(t<0.||t>3.)continue; float r=length(p-uRp[i].xy); for(int j=0;j<3;j++){ float R=t*3.4-float(j)*1.1; if(R>0.)c=mix(c,f,(1.-smoothstep(.08,.16,abs(r-R)))*(1.-t/3.)); } }
      vec2 rq=p*1.4; vec2 ri=floor(rq); float rt=fract(uTime*1.3+h21(ri)); c=mix(c,f,(1.-smoothstep(.03,.07,abs(length(fract(rq)-.5)-rt*.45)))*uRain*(1.-rt)*(1.-smoothstep(30.,90.,dist)));
      gl_FragColor=vec4(wx(c,dist),uSea>.5?1.:.93); }`})}function Eh(s,t,e,i=.16){let n=new qs(s,t),r=n.attributes.position,a=n.attributes.normal;for(let o=0;o<r.count;o++){let l=r.getX(o)/s,c=r.getY(o)/s,h=r.getZ(o)/s,u=1+i*(li(l*2.6+e,c*2.6+h*1.9)+.5*li(h*5+e,l*5+c*4));r.setXYZ(o,r.getX(o)*u,r.getY(o)*u*(c<-.2?.72:1),r.getZ(o)*u),a.setXYZ(o,l,c,h)}return n}function Jn(s,t,e,i=7){let n=new zn(s.map(o=>Cl(...o))),r=new Ur(n,8,1,i,!1),a=r.attributes.position;for(let o=0;o<=8;o++){let l=n.getPointAt(o/8),c=Y(t,e,o/8);for(let h=0;h<=i;h++){let u=o*(i+1)+h;a.setXYZ(u,l.x+(a.getX(u)-l.x)*c,l.y+(a.getY(u)-l.y)*c,l.z+(a.getZ(u)-l.z)*c)}}return r}function kx(s,t){let e=t?3:1,i=[];if(s==="sakura"||s==="neon"){let n=s==="neon",r=n?"#2c1b66":"#6b4550",a=n?"#5a3fc0":"#8c5f62",o=n?[["#ff62d6","#9b2fd0"],["#ff8be6","#b23be0"],["#c95cff","#6a2bc4"]]:[["#ffb9d6","#f07fb0"],["#ffd0e3","#f594bf"],["#ff9fc8","#e36fa6"]];i.push({g:Jn([[0,-.4,0],[.18,1.3,.05],[-.12,2.7,0],[.1,4.4,.1]],.42,.2),c:a,c2:r}),t&&(i.push({g:Jn([[0,2.2,0],[1.1,3.2,.3],[2,4.4,.5]],.19,.08,5),c:a}),i.push({g:Jn([[-.05,2.5,0],[-1,3.5,-.5],[-1.9,4.6,-.7]],.17,.08,5),c:a}));let l=[[0,5.9,0,2.05,0],[1.95,5,.6,1.5,1],[-1.85,5.2,-.6,1.55,2],[.3,4.9,1.75,1.4,1],[-.4,5.1,-1.8,1.45,0]];for(let[c,h,u,f,d]of t?l:l.slice(0,3))i.push({g:Eh(f,e,c*3+h),p:[c,h,u],c:o[d][0],c2:o[d][1],e:n?.42:0})}else if(s==="pine"){i.push({g:Jn([[0,-.4,0],[.05,2,0],[0,7,0]],.32,.1),c:"#7a5444",c2:"#5c3c38"});for(let n=0;n<4;n++){let r=new wi(2.4-n*.48,2.9-n*.2,t?14:7,t?2:1),a=r.attributes.position;if(t)for(let o=0;o<a.count;o++){let l=Math.atan2(a.getZ(o),a.getX(o)),c=1+.13*Math.sin(l*7+n*2);a.getY(o)<1.2&&a.setXYZ(o,a.getX(o)*c,a.getY(o)-.12*Math.sin(l*7+n),a.getZ(o)*c)}i.push({g:r,p:[0,2.9+n*1.65,0],r:[0,n,0],c:"#4fa873",c2:"#256b5c"})}}else if(s==="pine2"){i.push({g:Jn([[0,-.4,0],[.5,1.6,.1],[-.2,3.2,0],[.7,5,0]],.36,.14),c:"#8a6150",c2:"#5f4240"}),t&&i.push({g:Jn([[0,2.9,0],[-1,3.6,.3],[-1.9,4,.4]],.16,.08,5),c:"#7a5444"});for(let[n,r,a,o]of[[.9,5.4,0,1.75],[-1.7,4.3,.4,1.3],[1.9,4.3,-.7,1.15],[.1,4.7,1.3,1.1]])i.push({g:Eh(o,e,n+r),p:[n,r,a],s:[1.15,.46,1.05],c:"#5fae72",c2:"#2c7362"})}else if(s==="neon2"){i.push({g:Jn([[0,-.4,0],[0,3,0],[0,7,0]],.3,.1),c:"#3a2690"});for(let n=0;n<4;n++)i.push({g:new wi(2.1-n*.42,2.8,6),p:[0,4+n*1.6,0],r:[0,n*.5,0],c:"#45e6e0",c2:"#2a55c8",e:.35})}else for(let n=0;n<5;n++){let r=n*1.256,a=Math.cos(r)*.55,o=Math.sin(r)*.55,l=8+n%3;i.push({g:Jn([[a,-.3,o],[a*1.2,l*.5,o*1.2],[a*2.4,l,o*2.4]],.12,.07,5),c:"#7dffb0",c2:"#22a07c",e:.45}),i.push({g:Eh(.85,t?2:1,n),p:[a*2.3,l-.6,o*2.3],s:[1,1.5,1],c:"#5dffc0",c2:"#1a9c8c",e:.3})}return Ii(i)}var Rl={},sa=(s,t)=>{var e;return Rl[e=s+t]||(Rl[e]=kx(s,t))},md=new ce,Fx=new Ze,Ox=Cl(0,1,0),zx=Cl(1,1,1),Bx=Cl(0,0,0),ar=(s,t,e,i,n,r,a,o=a)=>{md.compose(Bx.set(e,i,n),Fx.setFromAxisAngle(Ox,r),zx.set(a,o,a)),s.setMatrixAt(t,md)};function ra(s,t=1){let e=s?"#ff4fd8":"#e8483f",i=s?"#3df6ff":"#3a2438",n=s?1:0;return Ii([{g:gi(.3,.36,7,12),p:[-3.4,3.5,0],r:[0,0,-.045],c:e,e:n},{g:gi(.3,.36,7,12),p:[3.4,3.5,0],r:[0,0,.045],c:e,e:n},{g:gi(.46,.5,.8,12),p:[-3.56,.3,0],c:i,e:n},{g:gi(.46,.5,.8,12),p:[3.56,.3,0],c:i,e:n},{g:di(8,.42,.4),p:[0,5.5,0],c:e,e:n},{g:di(9.2,.45,.6),p:[0,7,0],c:e,e:n},{g:di(4.8,.34,.8),p:[-2.45,7.5,0],r:[0,0,-.07],c:i,e:n*.8},{g:di(4.8,.34,.8),p:[2.45,7.5,0],r:[0,0,.07],c:i,e:n*.8},{g:di(.7,1.1,.3),p:[0,6.25,0],c:i,e:n}].map(r=>({...r,p:r.p.map(a=>a*t),s:t})))}function Ah(s){let t=s?"#4a3aa0":"#b9b3bd",e=s?"#5ff4ff":"#ffe08a";return Ii([{g:gi(.4,.5,.3,6),p:[0,.15,0],c:t},{g:gi(.16,.2,1.1,8),p:[0,.8,0],c:t},{g:gi(.42,.3,.2,6),p:[0,1.4,0],c:t},{g:gi(.26,.26,.45,6),p:[0,1.7,0],c:e,e:1},{g:gi(.06,.62,.4,6),p:[0,2.1,0],c:t},{g:new de(.1,8,6),p:[0,2.35,0],c:t}])}function Hx(s=13){let t=[];for(let i=0;i<14;i++){let n=i/13-.5,r=1.5*Math.cos(n*Math.PI);t.push({g:di(3,.22,s/14+.1),p:[0,r,n*s],r:[Math.sin(n*Math.PI)*.36,0,0],c:"#c98a5c"});for(let a of[-1,1])t.push({g:di(.16,.16,s/14+.14),p:[a*1.5,r+1,n*s],r:[Math.sin(n*Math.PI)*.36,0,0],c:"#e8483f"}),i%3===0&&t.push({g:di(.2,1.3,.2),p:[a*1.5,r+.5,n*s],c:"#e8483f"})}return Ii(t)}function Gx(){let s=[];for(let t=0;t<5;t++)s.push({g:gi(2.2-t*.25,2.45-t*.25,3,18),p:[0,1.5+t*3,0],c:t%2?"#ff5a50":"#fff7ea"});return s.push({g:gi(1.9,1.9,.35,18),p:[0,15.1,0],c:"#3a3f5c"},{g:gi(.95,.95,1.9,12),p:[0,16.2,0],c:"#fff3a8",e:1},{g:new wi(1.5,1.5,18),p:[0,17.9,0],c:"#ff5a50"},{g:di(4,2.6,3.4),p:[3.2,1.3,.6],c:"#fff7ea"},{g:new wi(3.4,1.6,4),p:[3.2,3.3,.6],r:[0,.785,0],c:"#3f6fb0"}),Ii(s)}function gd(s){let t=s?"#3b2a8c":"#fff1de",e=s?"#ff4fd8":"#e8483f",i=s?"#22166a":"#4b5a86",n=s?1:0,r=[];r.push({g:di(15,1,10),p:[0,.4,0],c:s?"#2c1f74":"#b9b3bd"});for(let a=0;a<2;a++){let o=1+a*5.4,l=1-a*.3;r.push({g:di(10*l,4,6*l),p:[0,o+2,0],c:t});for(let u=-2;u<=2;u++)r.push({g:gi(.2,.2,4,8),p:[u*2.6*l,o+2,3.5*l],c:e,e:n});if(s)for(let u=-1;u<=1;u++)r.push({g:di(1.6*l,2,.1),p:[u*3*l,o+2,3.05*l],c:"#ffe14f",e:1});else for(let u=-1;u<=1;u++)r.push({g:di(1.6*l,2.2,.1),p:[u*3*l,o+1.8,3.05*l],c:"#8a5a48"});let c=new Ge(3.2,9.4*l,2.2,4,3),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getY(u),d=(1.1-f)/2.2;h.setY(u,f+d*d*.7*(Math.abs(h.getX(u))>.1&&Math.abs(h.getZ(u))>.1?1:0))}c.computeVertexNormals(),r.push({g:c,p:[0,o+4.9,0],r:[0,.785,0],s:[1,1,.8],c:i}),s&&r.push({g:di(12.6*l,.16,.16),p:[0,o+4,5.2*l],c:"#3df6ff",e:1})}return r.push({g:di(6.4,.5,.7),p:[0,12.6,0],c:e,e:n}),Ii(r)}function Vx(s){let t=new qs(1,1),e=t.attributes.position;for(let i=0;i<e.count;i++){let n=1+.3*li(e.getX(i)*2+s,e.getY(i)*2+e.getZ(i)*3);e.setXYZ(i,e.getX(i)*n,e.getY(i)*n*.7,e.getZ(i)*n)}return t.computeVertexNormals(),t}var or=class{constructor(t){this.W=t;let e=this.T=t.T,i=t.hole,n=this.th=Al[i.id];ia(n),this.group=new Le,this.r=An(i.seed*13),this.anim=[],this.group.add(pd(i.id,n)),this.buildTerrain(),this.buildWater(),this.buildOuter(),this.buildTrees(),this.buildTufts(),this.buildProps(),this.buildPin()}add(t){return this.group.add(t),t}gy(t,e){return this.T.height(t,e)}buildTerrain(){let t=this.T,e=this.th,i=Ht.uSun.value,n=3,r=Math.round((t.nx-1)*Wt*n),a=Math.round((t.nz-1)*Wt*n),o=Cn(r,a,p=>{p.fillStyle="#000",p.fillRect(0,0,r,a),p.fillStyle="#fff";let v=.8;for(let m of this.W.trees){let g=-i.x/i.y*m.cy*v,y=-i.z/i.y*m.cy*v,E=(m.x-t.x0)*n,_=(m.z-t.z0)*n;for(let T=0;T<5;T++){let M=T*1.26+m.rot;p.beginPath(),p.arc(E+(g+Math.cos(M)*m.R*.45)*n,_+(y+Math.sin(M)*m.R*.45)*n,m.R*.52*n,0,De),p.fill()}p.lineWidth=m.tr*2*n,p.strokeStyle="#fff",p.beginPath(),p.moveTo(E,_),p.lineTo(E+g*n,_+y*n),p.stroke()}});o.flipY=!1,o.needsUpdate=!0;let l=this.tgeo=new Ee,c=t.nx*t.nz,h=new Float32Array(c*3),u=new Uint32Array((t.nx-1)*(t.nz-1)*6);for(let p=0;p<t.nz;p++)for(let v=0;v<t.nx;v++){let m=p*t.nx+v;h[m*3]=t.x0+v*Wt,h[m*3+1]=t.h[m],h[m*3+2]=t.z0+p*Wt}let f=0;for(let p=0;p<t.nz-1;p++)for(let v=0;v<t.nx-1;v++){let m=p*t.nx+v,g=m+1,y=m+t.nx,E=y+1;u[f++]=m,u[f++]=y,u[f++]=g,u[f++]=g,u[f++]=y,u[f++]=E}l.setAttribute("position",new ve(h,3)),l.setAttribute("normal",new ve(new Float32Array(c*3),3)),l.setIndex(new ve(u,1)),this.normals([0,0,t.nx-1,t.nz-1]),this.tmat=Nx(t,e,o);let d=this.add(new qt(l,this.tmat));d.frustumCulled=!1,this.tu=this.tmat.uniforms,this.terrainMesh=d}normals(t){let e=this.T,i=e.h,n=this.tgeo.attributes.normal.array,r=e.nx,a=e.nz;for(let o=Math.max(0,t[1]-1);o<=Math.min(a-1,t[3]+1);o++)for(let l=Math.max(0,t[0]-1);l<=Math.min(r-1,t[2]+1);l++){let c=o*r+l,h=(i[o*r+Math.max(0,l-1)]-i[o*r+Math.min(r-1,l+1)])/(2*Wt),u=(i[Math.max(0,o-1)*r+l]-i[Math.min(a-1,o+1)*r+l])/(2*Wt),f=1/Math.hypot(h,1,u);n[c*3]=h*f,n[c*3+1]=f,n[c*3+2]=u*f}this.tgeo.attributes.normal.needsUpdate=!0}syncTerrain(){let t=this.W.dirty;if(!t)return;this.W.dirty=null;let e=this.T,i=this.tgeo.attributes.position;for(let n=t[1];n<=t[3];n++)for(let r=t[0];r<=t[2];r++){let a=n*e.nx+r;i.array[a*3+1]=e.h[a]}i.needsUpdate=!0,this.normals(t)}buildWater(){let t=this.T,e=this.W.hole.id==="cliff",i=e?1500:(t.nx-1)*Wt,n=e?1500:(t.nz-1)*Wt,r=new ai(i,n,e?110:1,e?110:1);r.rotateX(-Math.PI/2),this.wmat=Ux(t,this.th,this.tu.uSdf.value,e);let a=this.add(new qt(r,this.wmat));a.position.set(t.x0+(t.nx-1)*Wt/2,t.level,t.z0+(t.nz-1)*Wt/2),a.renderOrder=1,this.rp=0}ripple(t,e){this.wmat.uniforms.uRp.value[this.rp++%4].set(t,e,Ht.uTime.value,0)}buildOuter(){if(this.W.hole.id==="cliff")return;let t=this.T,e=this.th,i=16,n=420,r=t.x0+t.nx*Wt/2,a=t.z0+t.nz*Wt/2,o=t.nx*Wt/2,l=t.nz*Wt/2,c=Math.ceil((o+n)*2/i),h=Math.ceil((l+n)*2/i),u=new ai(c*i,h*i,c,h);u.rotateX(-Math.PI/2);let f=u.attributes.position,d=(g,y)=>{let E=st(g,r-o+3,r+o-5),_=st(y,a-l+3,a+l-5),T=St(g-E,y-_),M=t.height(E,_);return M<t.level+1&&(M=t.level+1.2),[T,M+Zt(0,130,T)*(20+24*_l(g*.012,y*.012))-.4]};for(let g=0;g<f.count;g++){let y=f.getX(g)+r,E=f.getZ(g)+a,[_,T]=d(y,E);f.setXYZ(g,y,_<.01?t.height(y,E)-9:T,E)}u.computeVertexNormals();let p=this.add(new qt(u,Ke({color:e.rough[1],dapple:1,rim:0})));p.frustumCulled=!1;let v=e.neon?["neon","neon2"]:["sakura","pine"],m=this.r;for(let g of v){let E=new bi(sa(g,!1),Ke({vc:1,dapple:1,rim:.1}),260);for(let _=0;_<260;_++){let T,M;do T=r+(m()*2-1)*(o+170),M=a+(m()*2-1)*(l+170);while(Math.abs(T-r)<o+2&&Math.abs(M-a)<l+2);ar(E,_,T,d(T,M)[1]-.5,M,m()*6,m.range(1.2,2.1))}E.frustumCulled=!1,this.add(E)}}buildTrees(){let t={};for(let n of this.W.trees){let r=n.kind+"|"+Math.floor(-n.z/85);(t[r]||(t[r]=[])).push(n)}this.lods=[];let e=(n,r,a)=>{var l;let o=new bi(sa(n,r),this[l="tm"+n]||(this[l]=Ke({vc:1,sway:1,dapple:1})),a.length);return a.forEach((c,h)=>ar(o,h,c.x,c.y,c.z,c.rot,c.s)),o.computeBoundingSphere(),o};this.treeInk=na({sway:1,w:1.7,max:.09,color:this.th.ink});for(let n in t){let r=t[n],a=n.split("|")[0],o=e(a,!0,r),l=e(a,!1,r),c=new bi(sa(a,!0),this.treeInk,r.length);c.instanceMatrix=o.instanceMatrix,c.computeBoundingSphere(),this.add(o),this.add(l),this.add(c),this.lods.push({hi:o,lo:l,o:c,c:o.boundingSphere.center})}let i=this.dk=this.W.hole.id==="neon"?"neon":"sakura";this.dynT=new bi(sa(i,!0),Ke({vc:1,sway:1,dapple:1}),24),this.dynO=new bi(sa(i,!0),this.treeInk,24),this.dynO.instanceMatrix=this.dynT.instanceMatrix,this.dynT.frustumCulled=this.dynO.frustumCulled=!1,this.dynT.count=this.dynO.count=0,this.add(this.dynT),this.add(this.dynO)}buildTufts(){let t=this.T,e=this.r,i=this.th.neon,n=new Ee,r=[],a=[];for(let d=0;d<5;d++){let p=d*1.257,v=Math.cos(p)*.12,m=Math.sin(p)*.12,g=-Math.sin(p)*.045,y=Math.cos(p)*.045,E=.34+d%3*.12;r.push(v-g,0,m-y,v+g,0,m+y,v*2.6,E,m*2.6);for(let _=0;_<3;_++)a.push(.1,.95,.1)}n.setAttribute("position",new zt(r,3)),n.setAttribute("normal",new zt(a,3)),n.setAttribute("uv",new zt(new Float32Array(30),2));let o=[];for(let d=0;d<26e3&&o.length<5200;d++){let p=e.range(t.x0+2,t.x0+t.nx*Wt-3),v=e.range(t.z0+2,t.z0+t.nz*Wt-3),m=t.bilinear(t.fair,p,v),g=t.bilinear(t.green,p,v);m<.6||g<2.4||m>46||t.bilinear(t.sand,p,v)<.6||t.bilinear(t.water,p,v)<1.8||o.push([p,v])}let l=new bi(n,Ke({side:pe,rim:0}),o.length),c=ae(this.th.rough[0]),h=ae(this.th.fair[1]),u=new $t,f=i?["#ff6fe0","#5ff4ff"]:this.W.hole.id==="cliff"?["#ffffff","#ffe27a"]:["#ffffff","#ff9cc6","#ffe27a"];o.forEach(([d,p],v)=>{ar(l,v,d,t.height(d,p)-.03,p,e()*6,e.range(.8,1.7)),l.setColorAt(v,e()<.07?u.set(e.pick(f)):u.copy(c).lerp(h,e()*.7))}),l.frustumCulled=!1,this.tufts=this.add(l)}prop(t,e,i,n=0,r=1,a=0,o=2.2){let l=pn(t,Ke({vc:1,rim:.4}),o,.09,this.th.ink);return l.position.set(e,this.gy(e,i)+a,i),l.rotation.y=n,l.scale.setScalar(r),this.add(l)}buildProps(){let t=this.W.hole.id,e=this.T,i=this.r,n=!!this.th.neon;for(let a of[-1,1])this.prop(Ii([{g:new de(.16,12,8),p:[0,.14,0],c:n?"#3df6ff":"#ff5a6e",e:n}]),a*2.6,-1.2);let r=(a,o)=>{let l=Ii([{g:Vx(t.length),c:this.th.rock[0],c2:this.th.rock[1]}]),c=[];for(let f=0;f<4e3&&c.length<a;f++){let d=i.range(e.x0+5,e.x0+e.nx*Wt-5),p=i.range(e.z0+5,e.z0+e.nz*Wt-5);o(d,p)&&c.push([d,p])}if(!c.length)return;let h=new bi(l,Ke({vc:1,rim:.42}),c.length),u=new bi(l,na({w:2,max:.08,color:this.th.ink}),c.length);c.forEach(([f,d],p)=>ar(h,p,f,Math.max(e.height(f,d),e.level-.2),d,i()*6,i.range(.35,t==="cliff"?2.6:1.1))),u.instanceMatrix=h.instanceMatrix,h.frustumCulled=u.frustumCulled=!1,this.add(h),this.add(u)};if(t==="sakura"){this.prop(ra(!1),0,-72,0,1.25),this.prop(ra(!1),-9,-352,0,1.1);let a=-e.fairCurve.reduce((l,c)=>Math.abs(c[1]-270)<Math.abs(l[1]-270)?c:l)[1];this.add(pn(Hx(13),Ke({vc:1}),2,.07,this.th.ink)).position.set(-1,e.level+.7,a+1);for(let[l,c]of[[-7,3],[7,3],[-22,312],[8,334],[-24,332]])this.prop(Ah(!1),l,-c);this.prop(gd(!1),-44,-352,.5,.9),r(40,(l,c)=>{let h=e.bilinear(e.water,l,c);return h>-.6&&h<1.6}),this.lilies(26),this.koi()}else if(t==="cliff"){let a=this.prop(Gx(),66,-207,.4,1);this.beam(a),this.prop(ra(!1),58,-96,.5,.8),this.prop(ra(!1),2,24,0,1);for(let[o,l]of[[-6,-6],[6,-6],[22,162],[-4,170]])this.prop(Ah(!1),o,-l);r(70,(o,l)=>{let c=e.bilinear(e.water,o,l);return c>.4&&c<3&&!(Math.abs(o)<16&&l<30&&l>-40)}),this.gulls()}else{let a=ra(!0);for(let l of[66,128,190,305,352,398]){let c=e.fairCurve.reduce((h,u)=>Math.abs(u[1]-l)<Math.abs(h[1]-l)?u:h);this.prop(a,c[0],-l,0,l<100?1.5:2.6)}this.prop(gd(!0),9,-496,0,1.5);let o=Ah(!0);for(let l=0;l<26;l++){let c=e.fairCurve[Math.floor(l/26*e.fairCurve.length)],h=l%2?1:-1,u=c[0]+h*(c[2]+4.5);e.bilinear(e.water,u,-c[1])>2&&e.bilinear(e.sand,u,-c[1])>2&&this.prop(o,u,-c[1],0,1.3)}for(let l of[-1,1])this.prop(o,l*7,-3),this.prop(o,8+l*18,-468,0,1.4);r(30,(l,c)=>{let h=e.bilinear(e.water,l,c);return h>-.4&&h<1.5}),this.holo()}}lilies(t){let e=this.T,i=this.r,n=Ii([{g:new On(.7,14,.3,5.7),r:[-Math.PI/2,0,0],c:"#5fc46a"}]),r=[];for(let o=0;o<9e3&&r.length<t;o++){let l=i.range(34,84),c=-i.range(140,215);e.bilinear(e.water,l,c)<-2.5&&r.push([l,c])}let a=new bi(n,Ke({vc:1,side:pe}),r.length);r.forEach(([o,l],c)=>ar(a,c,o,e.level+.06,l,i()*6,i.range(.7,1.6))),a.frustumCulled=!1,a.renderOrder=2,this.add(a)}koi(){let t=Ii([{g:new de(.4,10,6),s:[.45,.25,1.4],c:"#ff7a3c"},{g:new de(.2,8,6),p:[0,.05,.25],s:[.7,.4,1],c:"#fff"},{g:new wi(.22,.5,5),p:[0,0,-.7],r:[1.57,0,0],s:[1,1,.3],c:"#ffb07a"}]);for(let e=0;e<6;e++){let i=this.add(new qt(t,Ke({vc:1})));i.renderOrder=2;let n=4+e*1.7,r=e*1.3;this.anim.push(a=>{let o=a*.25*(e%2?1:-1)+r;i.position.set(58+Math.cos(o)*n,this.T.level+.02,-180+Math.sin(o)*n*1.2),i.rotation.y=-o+(e%2?0:Math.PI)+Math.sin(a*4+e)*.15})}}beam(t){let e=new wi(7,70,20,1,!0);e.translate(0,-35,0),e.rotateZ(Math.PI/2);let i=new qt(e,new mi({color:"#fff3b0",transparent:!0,opacity:.13,depthWrite:!1,side:pe,blending:Wn}));i.position.y=16.2,i.renderOrder=4,t.add(i),this.anim.push(n=>{i.rotation.y=n*.6})}gulls(){let t=new Ee;t.setAttribute("position",new zt([0,0,.25,0,0,-.25,1.1,.25,0,0,0,.25,-1.1,.25,0,0,0,-.25],3));for(let e=0;e<9;e++){let i=this.add(new qt(t,new mi({color:"#fff",side:pe}))),n=22+e*7,r=e*2.1;i.scale.setScalar(1.3),this.anim.push(a=>{let o=a*.18+r;i.position.set(30+Math.cos(o)*n,30+e%4*4+Math.sin(a+e)*2,-85+Math.sin(o)*n),i.rotation.y=-o,i.scale.y=1.3*Math.sin(a*5+e*2),i.visible=!this.camP||i.position.distanceTo(this.camP)>30})}}holo(){["\u795E","\u96FB","\u98A8","\u72D0","\u5922","\u96F7"].forEach((e,i)=>{let n=Cn(128,128,h=>{h.font='900 96px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',h.textAlign="center",h.textBaseline="middle",h.shadowColor="#fff",h.shadowBlur=10,h.fillStyle="#fff",h.fillText(e,64,68),h.strokeStyle="#fff",h.lineWidth=4,h.strokeRect(6,6,116,116)}),r=this.add(new qt(new ai(8,8),new mi({map:n,color:i%2?"#5ff4ff":"#ff6fe0",transparent:!0,depthWrite:!1,side:pe,blending:Wn}))),a=90+i*72,o=i%2?1:-1,l=o*40+(i>3?14:0);r.position.set(l,this.gy(l,-a)+15,-a);let c=r.position.y;this.anim.push(h=>{r.position.y=c+Math.sin(h*.8+i)*.8,r.rotation.y=-o*.35+Math.sin(h*.4+i)*.2,r.material.opacity=.65+.2*Math.sin(h*9+i*5)*Math.sin(h*1.7)})})}buildPin(){let t=this.T,e=t.pin,i=this.pin=new Le,n=this.th.neon;this.cup=new qt(new On(.2,24),new mi({color:"#160d1f"})),this.cup.rotation.x=-Math.PI/2,this.cup.position.y=.025;let r=new qt(new Nr(.2,.235,28),new mi({color:"#fff"}));r.rotation.x=-Math.PI/2,r.position.y=.027,i.add(this.cup,r);let a=this.pole=new Le;a.add(pn(gi(.035,.035,3.6,8).translate(0,1.8,0),Ke({color:n?"#5ff4ff":"#fff",em:n?1:0}),1.6,.05,this.th.ink));let o=new ai(1.7,1.05,12,4);o.translate(.85,0,0),this.fm=Ke({side:pe,map:Cn(256,160,l=>{l.fillStyle=n?"#ff4fd8":"#ff4a5f",l.fillRect(0,0,256,160),l.strokeStyle="#2b1d3a",l.lineWidth=8,l.strokeRect(4,4,248,152),l.fillStyle="#fff",l.font='900 110px "Hiragino Sans","Noto Sans CJK JP","Noto Serif CJK JP",sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(this.W.hole.jp,128,86)}),rim:0,em:n?.7:0}),this.fm.vertexShader=this.fm.vertexShader.replace("vec4 w=m*vec4(p,1.);","float fk=p.x*.42; p.z+=sin(uTime*7.-p.x*4.)*.16*fk; p.y-=fk*.12*(1.+sin(uTime*3.)*.3); vec4 w=m*vec4(p,1.);"),this.flag=new qt(o,this.fm),this.flag.position.y=3.05,a.add(this.flag),i.add(a),i.position.set(e.x,this.gy(e.x,e.z),e.z),this.add(i),this.beacon=new qt(new Ge(.28,.28,60,10,1,!0).translate(0,30,0),new fe({transparent:!0,depthWrite:!1,side:pe,uniforms:{...Ht,uC:{value:ae(this.th.accent)},uA:{value:1}},vertexShader:"varying float y; void main(){ y=position.y/60.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC;uniform float uA,uTime;varying float y; void main(){ gl_FragColor=vec4(uC,(1.-y)*(.34+.1*sin(uTime*3.+y*30.))*uA); }"})),this.beacon.renderOrder=6,i.add(this.beacon),this.glow=new qt(new Ge(.46,.17,2.1,24,1,!0).translate(0,1.05,0),new fe({transparent:!0,depthWrite:!1,side:pe,uniforms:{uC:{value:ae("#fff")},uK:{value:0},uTime:Ht.uTime},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,position.y/2.1); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 uC;uniform float uK,uTime;varying vec2 q; void main(){ float ray=step(.42,fract(q.x*9.+uTime*.35)),h=uK*(.62+.38*ray); float a=(step(q.y,h)*.2+step(q.y,h*.55)*.24)*min(1.,uK*2.); if(a<.01)discard; gl_FragColor=vec4(mix(uC,vec3(1.),step(q.y,h*.55)*.6),a); }"})),this.glow.renderOrder=6,this.glow.visible=!1,this.glow.frustumCulled=!1,i.add(this.glow)}decal(t,e,i,n,r,a,o=0){this.tu.uDc.value[t].set(e,i,n,o);let l=(this._c||(this._c=new $t)).set(r);this.tu.uDcC.value[t].set(l.r,l.g,l.b,a)}burst(t,e){let i=this.T.pin;this.tu.uBurst.value.set(i.x,i.z,Ht.uTime.value,1.9+t*.75),this.tu.uBurstC.value.set(e),this.glow.material.uniforms.uC.value.set(e),this.glowT=t>1?Ht.uTime.value:null,this.glowD=1+t*.3}noDecal(t){this.tu.uDcC.value[t].w=0}update(t,e){let i=this.W;Ht.uTime.value=t,Ht.uRain.value=i.rain,Ht.uWind.value.set(i.wind.x,i.wind.z),this.syncTerrain();for(let a=0;a<8;a++){let o=i.bunkers[a];o?this.tu.uBk.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uBk.value[a].set(0,0,0,0)}for(let a=0;a<6;a++){let o=i.patches[a];o?this.tu.uPt.value[a].set(o.x,o.z,o.r,o.grow):this.tu.uPt.value[a].set(0,0,0,0)}let n=i.dynTrees;this.dynT.count=this.dynO.count=Math.min(24,n.length);for(let a=0;a<this.dynT.count;a++){let o=n[a],l=Math.max(.01,o.grow<1?$f(o.grow):1);ar(this.dynT,a,o.x,o.y,o.z,o.rot,o.s*l,o.s*l*(1+.25*Math.sin(o.grow*Math.PI)))}n.length&&(this.dynT.instanceMatrix.needsUpdate=!0);for(let a of this.lods){let o=a.c.distanceTo(e.position)<125;a.hi.visible=a.o.visible=o,a.lo.visible=!o}let r=this.T.pin;if(this.pin.position.y=this.gy(r.x,r.z),this.flag.rotation.y=Math.atan2(-i.wind.z,i.wind.x),this.glowT!=null){let a=(t-this.glowT)/this.glowD;this.glow.visible=a<1,this.glow.material.uniforms.uK.value=Math.min(1,a*7)*(1-Zt(.55,1,a)),a>=1&&(this.glowT=null)}this.camP=e.position;for(let a of this.anim)a(t)}dispose(){this.group.traverse(t=>{t.geometry&&!Object.values(Rl).includes(t.geometry)&&t.geometry.dispose();let e=t.material;if(e){for(let i in e.uniforms||{}){let n=e.uniforms[i].value;n&&n.isTexture&&n.dispose()}e.map&&e.map.dispose(),e.dispose()}t.isInstancedMesh&&t.dispose()}),this.group.removeFromParent()}};var me=(s=0,t=0,e=0)=>new D(s,t,e),Wx={hana:{skin:"#ffd9c2",hair:"#ff8a4c",hair2:"#e0592f",top:"#ffffff",trim:"#ff5f92",bottom:"#3b5bd6",sock:"#ffffff",shoe:"#ff5f92",eye:"#1fa878",cap:"#ff5f92",fem:1},ren:{skin:"#fdd3b8",hair:"#33406f",hair2:"#1d2547",top:"#24c0c4",trim:"#ffffff",bottom:"#2b2f4a",sock:"#2b2f4a",shoe:"#ffffff",eye:"#d8862a",cap:"#ffffff",fem:0},daichi:{skin:"#efb58c",skinSh:"#f0b3a0",hair:"#7a4a35",hair2:"#432630",top:"#e23b35",yoke:"#3b3257",trim:"#ffc83d",bottom:"#f4e8cf",sock:"#f4e8cf",shoe:"#3b3257",belt:"#3b3257",eye:"#2f7fe0",cap:"#ffffff",fem:0,big:1,tall:1.06}};function xd(s,t,e,i){s.clearRect(0,0,256,256),s.lineCap="round",s.lineJoin="round";let n="#3a2230",r={calm:[1,0,"smile"],focus:[.72,.5,"flat"],happy:[0,-.4,"open"],shock:[1.25,-.8,"o"],angry:[.7,1,"grit"],sad:[.75,-1,"frown"]}[e]||[1,0,"smile"];for(let o of[-1,1]){let l=128+o*46,c=128,h=i?.06:r[0];if(h===0||i)s.strokeStyle=n,s.lineWidth=8,s.beginPath(),s.arc(l,c+10,20,Math.PI*1.12,Math.PI*1.88),s.stroke();else{let f=33*h;s.save(),s.beginPath(),s.ellipse(l,c,22,f,0,0,7),s.fillStyle="#fff",s.fill(),s.clip(),s.fillStyle=t.eye,s.beginPath(),s.ellipse(l+o*-2,c+3,17,27*Math.min(1,h),0,0,7),s.fill(),s.fillStyle="rgba(20,10,40,.55)",s.fillRect(l-26,c-36,52,22),s.fillStyle="#1a1024",s.beginPath(),s.ellipse(l+o*-2,c+3,8,13*Math.min(1,h),0,0,7),s.fill(),s.fillStyle="#fff",s.beginPath(),s.arc(l-8,c-9,7,0,7),s.arc(l+7,c+13,3.6,0,7),s.fill(),s.restore(),s.strokeStyle=n,s.lineWidth=9,s.beginPath(),s.ellipse(l,c,23,f,0,Math.PI*1.06,Math.PI*1.94),s.stroke(),s.lineWidth=7,s.beginPath(),s.moveTo(l+o*21,c-f*.35),s.lineTo(l+o*31,c-f*.6),t.big||s.stroke()}s.strokeStyle=t.hair2,s.lineWidth=t.big?12:7;let u=c-48;s.beginPath(),s.moveTo(l-o*18,u+r[1]*13),s.quadraticCurveTo(l,u-5,l+o*22,u-r[1]*9),s.stroke(),s.fillStyle="rgba(255,110,120,.35)",s.beginPath(),s.ellipse(l+o*13,c+45,15,8,0,0,7),s.fill()}t.big&&(s.save(),s.translate(182,178),s.rotate(-.35),s.fillStyle="#fff3d0",s.strokeStyle=n,s.lineWidth=3,s.beginPath(),s.rect(-17,-7,34,14),s.fill(),s.stroke(),s.restore()),s.strokeStyle="#d58a7c",s.lineWidth=5,s.beginPath(),s.moveTo(125,162),s.lineTo(122,170),s.lineTo(129,171),s.stroke(),s.strokeStyle=n,s.lineWidth=5;let a=194;s.beginPath(),r[2]==="smile"?(s.arc(128,a-12,16,.5,2.64),s.stroke()):r[2]==="flat"?(s.moveTo(116,a),s.lineTo(141,a-2),s.stroke()):r[2]==="open"?(s.moveTo(108,a-10),s.quadraticCurveTo(128,a-4,148,a-10),s.quadraticCurveTo(142,a+18,128,a+18),s.quadraticCurveTo(114,a+18,108,a-10),s.fillStyle="#c23a4c",s.fill(),s.stroke()):r[2]==="o"?(s.ellipse(128,a,10,14,0,0,7),s.fillStyle="#a03044",s.fill(),s.stroke()):r[2]==="grit"?(s.rect(110,a-8,36,14),s.fillStyle="#fff",s.fill(),s.stroke(),s.beginPath(),s.moveTo(110,a-1),s.lineTo(146,a-1),s.stroke()):(s.arc(128,a+14,15,3.6,5.8),s.stroke()),(e==="sad"||e==="shock")&&(s.fillStyle="#7fd4ff",s.strokeStyle="#fff",s.lineWidth=3,s.beginPath(),s.moveTo(206,66),s.quadraticCurveTo(222,92,206,98),s.quadraticCurveTo(190,92,206,66),s.fill(),s.stroke())}var qx=me(1),aa=me(0,1),pi=me(),Rh=me(),vd=me(),yd=new Ze,Pl=class{constructor(t){let e=this.L=Wx[t];this.root=new Le,this.body=new Le,this.root.add(this.body);let i=(R,A={})=>Ke({color:R,rim:.42,shade:R===e.skin?e.skinSh||"#f6bcb8":"#a79fd6",...A}),n=(R,A,P=1.9)=>pn(R,A,P,.03,"#2b1a33");this.parts={};let r=this.parts,a=e.fem,o=e.big,l=o?1.15:1;this.size=e.tall||1,this.root.scale.setScalar(this.size);let c=a?[[0,-.4],[.1,-.4],[.114,-.3],[.135,-.16],[.17,-.02],[.158,.1],[.075,.18],[0,.19]]:o?[[0,-.36],[.108,-.36],[.134,-.27],[.167,-.14],[.195,0],[.185,.11],[.08,.19],[0,.2]]:[[0,-.4],[.115,-.4],[.136,-.3],[.165,-.15],[.195,0],[.185,.11],[.08,.19],[0,.2]],h=new us(c.map(R=>new vt(R[0],R[1])),20);h.scale(1.18*l,1,.78*l),r.chest=new Le,r.chest.add(n(h,i(e.top)));let u=n(new $s(o?.104:.082,o?.028:.024,8,18).rotateX(Math.PI/2).translate(0,o?.182:.17,0),i(e.trim),1.2);r.chest.add(u);let f=n(new us([[a?.129:.156,-.2],[a?.153:.179,-.1]].map(R=>new vt(...R)),20).scale(1.2,1,.81),i(e.trim),0);if(f.children[0].visible=!1,o||r.chest.add(f),o&&r.chest.add(n(new us([[.199,-.01],[.201,.03],[.191,.113],[.084,.196]].map(R=>new vt(...R)),20).scale(1.18*l,1,.78*l),i(e.yoke),1)),this.body.add(r.chest),r.hips=new Le,this.body.add(r.hips),a){let R=new Ge(.152,.325,.34,28,3,!0),A=R.attributes.position;for(let P=0;P<A.count;P++){let N=Math.atan2(A.getZ(P),A.getX(P)),L=1+.07*Math.sin(N*11)*(.17-A.getY(P))*3;A.setX(P,A.getX(P)*L),A.setZ(P,A.getZ(P)*L*.92)}R.computeVertexNormals(),R.translate(0,-.06,0),r.hips.add(n(R,i(e.bottom,{side:pe}))),r.hips.add(n(new Ge(.153,.157,.05,20).translate(0,.1,0),i("#ffffff"),1))}else r.hips.add(n(new de(.18,18,12).scale(1.02*l,.85,.85*l),i(e.bottom))),r.hips.add(n(new Ge(.172,.176,.05,20).scale(l,1,.82*l).translate(0,.09,0),i(e.belt||"#ffffff"),1));let d=r.head=new Le;d.scale.setScalar(1.2),this.body.add(d);let p=new de(.168,28,22),v=p.attributes.position;for(let R=0;R<v.count;R++){let A=v.getY(R)/.168;if(A<0){let P=1+A*.38*(.4+-A*.6);v.setX(R,v.getX(R)*P),v.setZ(R,v.getZ(R)*(1+A*.18)),v.setY(R,v.getY(R)*1.12)}}p.computeVertexNormals(),d.add(n(p,i(e.skin))),this.fc=document.createElement("canvas"),this.fc.width=this.fc.height=256,this.ft=new hs(this.fc);let m=new de(.171,24,18,Math.PI/2-.88,1.76,.88,1.5),g=m.attributes.position;for(let R=0;R<g.count;R++){let A=g.getY(R)/.171;if(A<0){let P=1+A*.38*(.4+-A*.6);g.setX(R,g.getX(R)*P),g.setZ(R,g.getZ(R)*(1+A*.18)),g.setY(R,g.getY(R)*1.12)}}let y=new qt(m,new mi({map:this.ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));y.renderOrder=2,d.add(y);for(let R of[-1,1])d.add(n(new de(.034,10,8).scale(.6,1,.9).translate(R*.165,-.03,0),i(e.skin),1));let E=(R,A,P,N,L,F,H,$)=>{let G=new wi($,H,7,3),j=G.attributes.position;for(let W=0;W<j.count;W++){let tt=(j.getY(W)+H/2)/H;j.setZ(W,j.getZ(W)*.55+tt*tt*H*.18)}return G.translate(0,H/2,0),G.computeVertexNormals(),{g:G,m:new ce().compose(me(R,A,P),new Ze().setFromUnitVectors(aa,me(N,L,F).normalize()),me(1,1,1)),c:e.hair2,c2:e.hair}},_=[{g:new de(.187,22,14,0,6.3,0,1.75).rotateX(-.42).translate(0,.012,-.012),c:e.hair}],T=(R,A,P)=>E(R,.105,.148-R*R*4,P,-1,.1,A*.62,.042);if(a)_.push(T(-.1,.17,-.25),T(-.05,.14,.15),T(.01,.12,.2),T(.06,.15,.1),T(.11,.18,.25),E(-.165,.05,.06,-.12,-1,.05,.3,.045),E(.165,.05,.06,.12,-1,.05,.3,.045));else if(o){_[0].g.dispose(),_[0]={g:new de(.187,22,14,0,6.3,0,1.3).rotateX(-.3).translate(0,.014,-.01),c:e.hair},_.push({g:new de(.18,22,14,0,6.3,0,1.7).rotateX(-.85).translate(0,.008,-.012),c:e.hair2});for(let[R,A,P,N,L,F,H,$]of[[-.09,.11,.1,-.5,1,.55,.17,.07],[-.03,.125,.115,-.1,1,.6,.22,.078],[.04,.125,.115,.3,1,.55,.21,.078],[.1,.105,.095,.7,1,.45,.16,.07],[-.1,.12,.02,-.7,1,0,.17,.075],[0,.15,.03,.1,1,.1,.21,.085],[.1,.12,.02,.75,1,0,.17,.075],[-.07,.13,-.07,-.5,1,-.5,.17,.08],[.07,.13,-.07,.5,1,-.5,.17,.08],[0,.1,-.13,0,.8,-1,.16,.08]])_.push(E(R,A,P,N,L,F,H,$));_.push(E(.045,.11,.165,.5,-1,.12,.1,.03))}else{_.push(T(-.11,.17,-.3),T(-.05,.19,.3),T(.02,.15,.35),T(.08,.17,-.1),T(.13,.15,.3));for(let[R,A,P,N,L,F,H]of[[-.06,.16,0,-.4,1,-.2,.13],[.06,.16,0,.5,1,-.1,.14],[-.13,.09,-.1,-1,.5,-.5,.15],[.13,.09,-.1,1,.5,-.5,.15],[0,.12,-.14,0,.7,-1,.17],[-.17,-.02,.03,-.4,-1,.1,.12],[.17,-.02,.03,.4,-1,.1,.12],[0,.16,-.05,.1,1,-.5,.17],[-.1,.13,-.05,-.7,.9,-.3,.17],[.1,.13,-.05,.75,.8,-.3,.18],[-.15,.03,-.07,-1,.1,-.6,.16],[.15,.03,-.07,1,.1,-.6,.16],[0,.05,-.17,.1,.2,-1,.18],[-.08,-.05,-.16,-.3,-.5,-1,.15],[.08,-.05,-.16,.3,-.5,-1,.15]])_.push(E(R,A,P,N,L,F,H*.85,.075))}if(d.add(n(Ii(_),i("#fff",{vc:1,rim:.45}))),o){d.add(n(new Ge(.187,.193,.044,26,1,!0).rotateX(-.2).translate(0,.07,-.006),i(e.cap,{side:pe}),1.2)),d.add(n(new de(.018,12,8).scale(1,1,.4).translate(0,.106,.184),i(e.top),.8)),this.band=new Le,this.band.position.set(0,.035,-.195),d.add(this.band),this.band.add(n(new de(.03,10,8),i(e.cap),1)),this.bandSeg=[];for(let R of[-1,1]){let A=this.band;for(let P=0;P<4;P++){let N=new Le;N.position.set(P?0:R*.018,P?-.07:0,0),N.add(n(new Si(.036+P*.004,.078,.01).translate(0,-.038,0),i(e.cap),1)),N.userData={s:R,i:P},A.add(N),this.bandSeg.push(N),A=N}}}else{d.add(n(new Ge(.183,.192,.045,24,1,!0).rotateX(-.2).translate(0,.092,-.008),i(e.cap,{side:pe}),1.2));let R=new Ge(.2,.2,.014,20,1,!1,-1.05,2.1);R.scale(1,1,1.22).rotateX(-.12).translate(0,.106,.04),d.add(n(R,i(e.cap,{side:pe}),1.2))}if(a){this.tail=new Le,this.tail.position.set(0,.09,-.18),d.add(this.tail),this.tailSeg=[];let R=this.tail;for(let A=0;A<5;A++){let P=new Le;P.position.y=A?-.115:0;let N=[.06,.078,.072,.054,.034][A],L=new de(N,12,9).scale(.95,1.25,.9).translate(0,-.06,0);if(A===4){L.dispose();let F=new wi(.042,.17,8).rotateX(Math.PI).translate(0,-.08,0);P.add(n(F,i(e.hair2),1.5))}else P.add(n(L,i(A>2?e.hair2:e.hair),1.5));R.add(P),this.tailSeg.push(P),R=P}this.tail.add(n(new $s(.035,.02,8,12),i(e.trim),1))}r.neck=this.seg(.05*l*l,.05*l*l,i(e.skin)),r.ua=[0,1].map(()=>this.seg(.052*l,.043*l,i(e.skin))),r.sl=[0,1].map(()=>this.seg(.076*l,.07*l,i(e.yoke||e.top))),r.fa=[0,1].map(()=>this.seg(.043*l,.034*l,i(e.skin))),o&&(r.wb=[0,1].map(()=>this.seg(.049,.049,i(e.trim)))),r.hand=[0,1].map(R=>{let A=n(new de(.048*l,12,10),i(R?"#ffffff":e.skin));return this.body.add(A),A}),r.th=[0,1].map(()=>this.seg(a?.082:.09*l,.062*l,i(a?e.skin:e.bottom))),r.sh=[0,1].map(()=>this.seg(.062*l,.042*l*l,i(e.sock))),r.kn=[0,1].map(()=>{let R=n(new de(.062*l,12,10),i(a?e.skin:e.bottom),1.2);return this.body.add(R),R}),r.foot=[0,1].map(()=>{let R=new de(.075,14,10).scale(.85*l,.72,1.7).translate(0,.045,.05),A=R.attributes.position;for(let N=0;N<A.count;N++)A.getY(N)<0&&A.setY(N,0);R.computeVertexNormals();let P=n(R,i(e.shoe));return this.body.add(P),P});let M=r.club=new Le;this.body.add(M),this.shaft=n(new Ge(.009,.007,1,6).translate(0,-.5,0),i("#e8eef8"),1),M.add(this.shaft),M.add(n(new Ge(.016,.013,.26,8).translate(0,.02,0),i("#2b2440"),1)),this.heads={driver:n(new de(.075,14,10).scale(.85,.62,1.15).translate(0,.02,.055),i("#ff4f6d",{spec:1})),iron:n(new Si(.022,.075,.105).translate(0,.02,.05),i("#dfe8f5",{spec:1})),wedge:n(new Si(.026,.092,.11).rotateZ(-.6).translate(0,.025,.05),i("#ffe08a",{spec:1})),putter:n(new Si(.03,.035,.15).translate(0,0,.05),i("#9ff0ff",{spec:1}))};for(let R in this.heads)M.add(this.heads[R]);this.clubLen=.95,this.setClub("driver"),this.shU={uG:{value:me(0,0,0)},uN:{value:me(0,1,0)}},this.shadow=[],this.root.updateMatrixWorld(!0);let x=new fe({transparent:!0,depthWrite:!1,stencilWrite:!0,stencilRef:1,stencilFunc:Vc,stencilZPass:Gc,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{...Ht,...this.shU,uC:{value:new $t("#2a2358")}},vertexShader:"uniform vec3 uSun,uG,uN; void main(){ vec4 w=modelMatrix*vec4(position,1.); float d=dot(w.xyz-uG,uN)/max(.12,dot(uSun,uN)); w.xyz-=uSun*d; w.y+=.02; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,.4); }"}),w=[];this.root.traverse(R=>{R.isMesh&&R.userData.ink&&w.push(R)});for(let R of w){let A=new qt(R.geometry,x);A.frustumCulled=!1,A.renderOrder=1,R.add(A)}this.mood="",this.setMood("calm"),this.pose={swing:0,putt:0,react:null,rt:0},this.t=Math.random()*9,this.sw=0,this.blinkT=2,this.reactW=0,this.idle=1,this.update(.016)}seg(t,e,i){let n=new Ir(1,1,5,12),r=n.attributes.position;for(let l=0;l<r.count;l++){let c=r.getY(l),h=c>0,u=h?e:t,f=h?.5:-.5;r.setXYZ(l,r.getX(l)*u,f+(c-f)*1e-4+(h?.5:0)*0,r.getZ(l)*u)}n.dispose();let a=new Ge(e,t,1,12,1),o=pn(a,i,1.7,.028,"#2b1a33");return o.userData.caps=[t,e].map(l=>{let c=pn(new de(l,12,9),i,1.7,.028,"#2b1a33");return this.body.add(c),c}),this.body.add(o),o}link(t,e,i){t.position.copy(e).add(i).multiplyScalar(.5),pi.copy(i).sub(e);let n=pi.length()||1e-4;t.quaternion.setFromUnitVectors(aa,pi.divideScalar(n)),t.scale.set(1,n,1),t.userData.caps[0].position.copy(e),t.userData.caps[1].position.copy(i)}ik(t,e,i,n,r,a){pi.copy(e).sub(t);let o=pi.length(),l=(i+n)*.999;o>l&&(e.copy(t).addScaledVector(pi,l/o),o=l,pi.copy(e).sub(t)),pi.divideScalar(o||1);let c=st((i*i-n*n+o*o)/(2*o),-i,i),h=Math.sqrt(Math.max(0,i*i-c*c));return Rh.copy(r).addScaledVector(pi,-r.dot(pi)).normalize(),a.copy(t).addScaledVector(pi,c).addScaledVector(Rh,h)}setClub(t){this.club=t;for(let i in this.heads)this.heads[i].visible=i===t;this.clubLen={driver:1.08,iron:.95,wedge:.88,putter:.84}[t];let e=this.clubLen;this.shaft.scale.y=e;for(let i in this.heads)this.heads[i].position.y=-e}setMood(t){t!==this.mood&&(this.mood=t,xd(this.fc.getContext("2d"),this.L,t,!1),this.ft.needsUpdate=!0)}place(t,e,i,n,r){this.root.position.set(t,e,i),this.root.rotation.y=Math.PI/2-n,this.shU.uG.value.set(t,e,i),this.shU.uN.value.copy(r||aa)}react(t){this.pose.react=t,this.pose.rt=0}update(t){this.t+=t;let e=this.t,i=this.parts,n=this.pose,r=this.club==="putter";if(n.rt+=t,(this.blinkT-=t)<0){let It=this.blinkT>-.12;xd(this.fc.getContext("2d"),this.L,this.mood,It),this.ft.needsUpdate=!0,It||(this.blinkT=2+Math.random()*3)}this.reactW=tr(this.reactW,n.react?1:0,7,t);let a=this.reactW,o=n.react||this.lastR;this.lastR=o;let l=n.swing,c=Math.max(0,-l),h=Math.max(0,l),u=Math.sin(e*2)*.008,f=n.idle!==!1&&l===0?Math.sin(e*1.4)*.5:0,d=r?.5:.36-h*.36,p=r?l*.12:l<0?-c*1.45:h*1.6,v=r?0:l<0?-c*.6:h*1.45,m=r?0:l<0?-c*.05:h*.13,g=o==="cheer"?a*Math.max(0,Math.sin(n.rt*7))*.16:0,y=o==="sad"?a:0,E=o==="shiver"?a*Math.sin(e*50)*.008:0,_=Y(1,0,a),T=me(m*_+E,.9-(r?.03:.045)*_-c*.02-y*.07+g+u*.5,(-.09-(r?.05:0))*_*(1-h)),M=Y(d,y*.42-(o==="cheer"?.08:0),a);i.hips.position.copy(T),i.hips.rotation.set(.12*_,v*_,0);let x=me(T.x*.6-(r?0:c*.02)*_,T.y+.44*Math.cos(M)+u,T.z+.44*Math.sin(M));i.chest.position.copy(x),i.chest.rotation.set(0,0,0),i.chest.rotateX(M*.95),i.chest.rotateY(p*_),h>0&&i.chest.rotateZ(h*.1*_);let w=i.chest.quaternion,R=me(0,.17,0).applyQuaternion(w).add(x),A=me(0,.255,Y(.05,.02,a)).applyAxisAngle(qx,M*.7).add(me(0,.17,0).applyQuaternion(w)).add(x);i.head.position.copy(A),this.link(i.neck,R,A.clone().lerp(R,.3));let P=Zt(.35,.9,h);i.head.rotation.set(0,0,0,"YXZ"),i.head.rotation.y=Y(Y(c*-.12,1.45,P)+f*.25*(r?1.2:1),o==="cheer"?.5:.25,a),i.head.rotation.x=Y(Y(.52,-.08,P),y*.6-(o==="cheer"?.15:0)+.05,a);let N=me(0,x.y+.08,x.z),L=this.reach(),F=me(0,.05-N.y,L-N.z).normalize(),H=r?.58:.6,$=r?l*.4:l<0?-Xn(c)*2.45:h*2.7,G=r?0:l<0?-Zt(.1,1,c)*1.55:Zt(.12,1,h)*1.75,j=r?0:(l<0?c:h)*.16,W=me(0,F.y,F.z*(1-j*1.6)).normalize(),tt=It=>me(Math.sin(It),0,0).addScaledVector(W,Math.cos(It)),dt=N.clone().addScaledVector(tt($),H*(1-.12*(l<0?c:h))),bt=tt($+G);dt.z+=.05*c,dt.y-=.03*c,(l===0||Math.abs(l)<.02)&&(dt.x+=f*.004);let jt=me(f*.02*(r?.3:1),.02,L).sub(dt),J=1-Zt(0,.28,Math.abs(l));bt.lerp(jt.normalize(),J*(r?.4:1)).normalize();let at=me(-.24,x.y-.42,.12),_t=me(.25,x.y-.42,.12),Pt=me(-.25,-1,.15).normalize();o==="cheer"?(_t.set(.26,x.y+.52+Math.sin(n.rt*14)*.05,.14),at.set(-.34,x.y-.1,.25),Pt.set(-.4,1,.1).normalize()):o==="sad"?(_t.set(.16,x.y-.5,.2),at.set(-.18,x.y-.5,.2)):o==="think"?(_t.set(.05,x.y+.12,.25),at.set(-.22,x.y-.36,.16)):o==="shiver"?(_t.set(-.13,x.y-.05,.2),at.set(.13,x.y-.12,.21),Pt.set(.2,-1,.1).normalize()):o==="point"?_t.set(.62,x.y+.12,.2):o==="shoulder"?(at.set(-.24,x.y-.02,.2),Pt.set(-.18,.62,-.78).normalize(),_t.set(.27,T.y+.09,.09)):o==="callout"?(at.set(-.2,x.y+.05,.5),Pt.set(.06,.1,1).normalize(),_t.set(.27,T.y+.09,.09)):o==="fist"&&(_t.set(.2,x.y+.17,.34),at.set(-.42,x.y-.24,.16),Pt.set(-.06,-1,.06).normalize());let mt=dt.clone().addScaledVector(bt,.05).lerp(at,a),Gt=dt.clone().addScaledVector(bt,-.045).lerp(_t,a);for(let It=0;It<2;It++){let At=It?1:-1,Xt=this.L.fem?.175:this.L.big?.238:.205,oe=me(At*Xt,.07,0).applyQuaternion(w).add(x),Ot=It?Gt:mt,_e=me(At*.55,-.8,-.35-a*.3).applyAxisAngle(aa,p*_*.6),ie=this.ik(oe,Ot,.31,.31,_e,vd).clone();this.link(i.ua[It],oe,ie),this.link(i.sl[It],oe,oe.clone().lerp(ie,.55)),this.link(i.fa[It],ie,Ot),i.hand[It].position.copy(Ot),i.wb&&this.link(i.wb[It],Ot.clone().lerp(ie,.16),Ot.clone().lerp(ie,.34));let Ue=me(At*.09,-.04,0).applyAxisAngle(aa,v*_*.8).add(T),Me=this.club==="driver"?.23:r?.15:.19,ke=me(At*Y(Me,.13,a),.07+g*(o==="cheer"?1:0),0),be=0,ti=At*.25;!It&&!r&&(be=Zt(.25,1,h)*_,ke.y+=be*.12,ke.x+=be*.05,ke.z+=be*.03,ti=Y(-.25,1.3,be));let ei=this.ik(Ue,ke,.42,.42,me(At*.18+(It?0:be),0,1),vd).clone();this.link(i.th[It],Ue,ei),this.link(i.sh[It],ei,ke),i.kn[It].position.copy(ei),i.foot[It].position.set(ke.x,ke.y-.07-be*.03,ke.z),i.foot[It].rotation.set(be*.95,ti,0,"YXZ")}if(i.club.position.copy(dt).lerp(at,a).addScaledVector(bt,-.08*_),pi.copy(bt).lerp(Pt,a).normalize(),i.club.quaternion.setFromUnitVectors(Rh.set(0,-1,0),pi),r||(yd.setFromAxisAngle(pi,-$*0),i.club.quaternion.premultiply(yd)),this.headLocal=i.club.position.clone().addScaledVector(pi,this.clubLen),this.tail){let It=Ht.uWind.value,At=Math.min(1,It.length()/12),Xt=this.root.rotation.y,oe=It.x*Math.cos(Xt)-It.y*Math.sin(Xt),Ot=It.x*Math.sin(Xt)+It.y*Math.cos(Xt);this.tailSeg.forEach((_e,ie)=>{_e.rotation.x=(ie?.05:.6)-Ot*.018+Math.sin(e*(2.2+At*5)-ie*.7)*(.05+At*.1)-i.head.rotation.x*(ie?0:.7),_e.rotation.z=oe*.03+Math.sin(e*1.9-ie*.6)*.06})}if(this.band){let It=Ht.uWind.value,At=Math.min(1,It.length()/12),Xt=this.root.rotation.y,oe=It.x*Math.cos(Xt)-It.y*Math.sin(Xt),Ot=It.x*Math.sin(Xt)+It.y*Math.cos(Xt);for(let _e of this.bandSeg){let{s:ie,i:Ue}=_e.userData;_e.rotation.x=(Ue?.06:.55-i.head.rotation.x*.7)-Ot*.02+Math.sin(e*(2.6+At*6)-Ue*.9+ie)*(.07+At*.14),_e.rotation.z=(Ue?0:ie*.28)+oe*.03+Math.sin(e*2.1-Ue*.7+ie)*.06}}}ballZ(){return this.reach()*this.size}reach(){return{driver:.86,iron:.72,wedge:.64,putter:.42}[this.club]}clubHeadWorld(t){return t.copy(this.headLocal).applyMatrix4(this.root.matrixWorld)}};var Il=900,$x={dot:0,petal:1,star:2,ring:3,puff:4,shard:5,glint:6,hero:7},Ll=class{constructor(t){let e=this.g=new Xs;e.setAttribute("position",new zt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(Il*4),this.b=new Float32Array(Il*4),this.c=new Float32Array(Il*4);for(let[i,n]of[["pa","a"],["pb","b"],["pc","c"]])e.setAttribute(i,new Fn(this[n],4).setUsage(Xc));this.m=new qt(e,new fe({transparent:!0,depthWrite:!1,uniforms:{...Ht},vertexShader:`${ci} attribute vec4 pa,pb,pc;varying vec2 q;varying vec4 vc;varying float vs; void main(){ q=position.xy;vc=pc;vs=pb.y; float c=cos(pb.x),s=sin(pb.x); vec4 v=viewMatrix*vec4(pa.xyz,1.); vec2 o=vec2(c*q.x-s*q.y,s*q.x+c*q.y)*pa.w; if(vs>.5&&vs<1.5)o*=vec2(1.,.35+.65*abs(cos(pb.x*1.7))); v.xy+=o; gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec2 q;varying vec4 vc;varying float vs; void main(){ float r=length(q),a=1.; vec3 c=vc.rgb;
        if(vs<.5){ a=step(r,1.); c=mix(c,c*.7,step(.72,r)); } else if(vs<1.5){ float w=.55*(1.-q.y*q.y)*(q.y>0.?1.:1.1); a=step(abs(q.x),w)*step(.12,length(q-vec2(0.,1.))); c=mix(c,vec3(1.),smoothstep(.2,-.8,q.y)*.4); }
        else if(vs<2.5){ float n=atan(q.y,q.x); a=step(r,.35+.65*pow(abs(cos(n*2.)),6.)); } else if(vs<3.5){ a=smoothstep(.09,.05,abs(r-.88)); } else if(vs<4.5){ a=step(r,1.); c=mix(c,c*.82,step(.25,q.x*.5-q.y*.6)); } else if(vs<5.5){ a=step(abs(q.x),.28*(1.-abs(q.y))); }
        else if(vs<6.5){ float s=.085/(abs(q.x)*abs(q.y)*26.+.085)*(1.-r); a=max(step(.36,s),(1.-smoothstep(.1,1.,r))*.3); c=mix(c,vec3(1.),step(.52,s)); } // four-point glint with a soft glow
        else { float m=abs(mod(atan(q.x,q.y)+.62832,1.256637)-.62832),R=.2939/(.2939*cos(m)+.5955*sin(m)),w=fwidth(r)+.01; a=1.-smoothstep(R-w,R,r); c=mix(c,min(c*1.15+.22,vec3(1.)),step(q.x*.7,q.y-.02)); c=mix(vec3(.114,.07,.2),c,1.-smoothstep(R*.74-w,R*.74,r)); } // inked five-point star, lit from one side
        a*=vc.a; if(a<.02)discard; gl_FragColor=vec4(c,a); }`})),this.m.frustumCulled=!1,this.m.renderOrder=8,t.add(this.m),this.p=[],this.k=new $t,this.amb={},this.ambient(t,"petal",420,"vec3 box=vec3(46.,20.,46.); vec3 v=vec3(uOff.x,-uTime*1.1,uOff.y); vec3 p=mod(sd.xyz*box+v*(.8+sd.w*.4)+vec3(sin(uTime*1.3+sd.w*40.)*.9,0.,cos(uTime+sd.w*60.)*.9)-cc,box)-box*.5; float an=uTime*(1.+sd.w*2.)+sd.x*30.; vec2 o=position.xy*vec2(.62,1.)*mix(.07,.13,sd.w); o=vec2(cos(an)*o.x-sin(an)*o.y,sin(an)*o.x+cos(an)*o.y)*vec2(1.,.35+.65*abs(sin(an*.8))); vec4 e=viewMatrix*vec4(p+cc,1.); e.xy+=o; al=smoothstep(2.4,4.5,-e.z)*(1.-smoothstep(17.,23.,length(p)));","float w=.62*(1.-q.y*q.y); if(abs(q.x)>w||length(q-vec2(0.,1.))<.2)discard; c=mix(uC,uC2,step(.0,q.x+q.y*.3)); a=1.;"),this.ambient(t,"rain",1100,"vec3 box=vec3(34.,22.,34.); vec3 v=vec3(uOff.x*.8,-uTime*30.,uOff.y*.8); vec3 p=mod(sd.xyz*box+v-cc,box)-box*.5; vec3 d=normalize(vec3(uWind.x*.8,-30.,uWind.y*.8)); vec4 e=viewMatrix*vec4(p+cc+d*position.y*.75,1.); e.x+=position.x*.012; al=smoothstep(2.,5.,-e.z)*step(sd.w,uRain);","c=uC; a=.5;"),this.ambient(t,"wind",46,"vec3 box=vec3(60.,18.,60.); float sp=length(uWind); vec3 d=vec3(uWind.x,0.,uWind.y)/max(sp,.01); vec3 v=vec3(uOff.x,0.,uOff.y)*1.8; vec3 p=mod(sd.xyz*box+v*(.8+.5*sd.w)-cc,box)-box*.5; float t=position.y*.5+.5; vec3 u=vec3(-d.z,0.,d.x); float L=clamp(sp*.55,1.,8.); vec3 w=p+cc+d*position.y*L; w.y+=sin(t*5.+uTime*2.+sd.x*9.)*.35+position.x*.035; w+=u*sin(t*4.+sd.y*20.)*.3; vec4 e=viewMatrix*vec4(w,1.); al=smoothstep(3.,8.,-e.z)*sin(t*3.1416)*smoothstep(3.5,10.,sp)*(1.-smoothstep(20.,29.,length(p)))*(.35+.65*sd.w);","c=uC; a=.8;",14)}ambient(t,e,i,n,r,a=1){let o=new ai(2,2,1,a),l=new Xs;l.index=o.index,l.setAttribute("position",o.attributes.position);let c=new Float32Array(i*4);for(let f=0;f<c.length;f++)c[f]=Math.random();l.setAttribute("sd",new Fn(c,4)),l.instanceCount=i;let h={...Ht,cc:{value:new D},uOff:{value:new vt},uC:{value:ae("#fff")},uC2:{value:ae("#fff")}},u=new qt(l,new fe({transparent:!0,depthWrite:!1,side:pe,uniforms:h,vertexShader:`${ci} attribute vec4 sd;uniform vec3 cc;uniform vec2 uOff;varying vec2 q;varying float al; void main(){ q=position.xy; ${n} gl_Position=projectionMatrix*e; }`,fragmentShader:`uniform vec3 uC,uC2;varying vec2 q;varying float al; void main(){ if(al<.02)discard; vec3 c=uC; float a=1.; ${r} gl_FragColor=vec4(c,a*al); }`}));u.frustumCulled=!1,u.renderOrder=7,t.add(u),this.amb[e]={m:u,u:h,n:i}}theme(t){let e=this.amb.petal,i={sakura:["#ffc4dc","#ff9cc6",420],cliff:["#e9f5d0","#b9d98a",90],neon:["#ff8bea","#5ff4ff",260]}[t];e.u.uC.value.set(i[0]),e.u.uC2.value.set(i[1]),e.m.geometry.instanceCount=i[2]}add(t){this.p.length>=Il&&this.p.shift(),this.p.push(Object.assign({x:0,y:0,z:0,vx:0,vy:0,vz:0,g:-9,drag:.5,size:.1,grow:0,rot:Math.random()*De,spin:0,life:1,t:0,color:"#fff",shape:"dot",fade:.4},t))}burst(t,e){for(let i=0;i<t;i++)this.add(e(i,i/t))}sand(t,e,i,n=1){this.burst(Math.round(34*n),()=>{let r=Math.random()*De,a=Math.random()*3.2*n;return{x:t,y:e+.1,z:i,vx:Math.cos(r)*a,vz:Math.sin(r)*a,vy:2.5+Math.random()*5.5*n,size:.05+Math.random()*.13,color:Math.random()<.5?"#ffe9b0":"#e2bd77",life:.7+Math.random()*.6,shape:"dot"}}),this.burst(8,()=>{let r=Math.random()*De;return{x:t,y:e+.3,z:i,vx:Math.cos(r)*1.8,vz:Math.sin(r)*1.8,vy:.9,g:0,drag:2,size:.35,grow:1.4,color:"#fff2cf",life:.8,shape:"puff",fade:1}})}splash(t,e,i){this.burst(46,()=>{let n=Math.random()*De,r=.6+Math.random()*2.6;return{x:t,y:e,z:i,vx:Math.cos(n)*r,vz:Math.sin(n)*r,vy:4+Math.random()*7,size:.06+Math.random()*.15,color:["#fff","#bff0ff","#6fd3f7"][Math.random()*3|0],life:1.2,shape:"dot"}});for(let n=0;n<3;n++)this.add({x:t,y:e+.2,z:i,g:0,size:.3,grow:3+n*1.6,color:"#fff",life:.7+n*.2,shape:"ring",fade:1})}dust(t,e,i,n=1,r=["#ffffff","#c9f29a","#8fdc5e"]){this.burst(Math.round(12*n),()=>{let a=Math.random()*De,o=Math.random()*2.4*n;return{x:t,y:e+.05,z:i,vx:Math.cos(a)*o,vz:Math.sin(a)*o,vy:1+Math.random()*3*n,size:.05+Math.random()*.09,color:r[Math.random()*r.length|0],life:.6,shape:Math.random()<.5?"shard":"dot",spin:8}})}impact(t,e,i,n="#fff",r=1){this.add({x:t,y:e,z:i,g:0,size:.2,grow:5*r,color:n,life:.32,shape:"ring",fade:1}),this.add({x:t,y:e,z:i,g:0,size:.5*r,grow:1.5,color:"#fff",life:.14,shape:"star",fade:.5,spin:3}),this.burst(Math.round(18*r),()=>{let a=Math.random()*De,o=Math.random()*1.4,l=4+Math.random()*7*r;return{x:t,y:e,z:i,vx:Math.cos(a)*Math.cos(o)*l,vy:Math.sin(o)*l,vz:Math.sin(a)*Math.cos(o)*l,g:-4,drag:2.4,size:.05+Math.random()*.08,color:Math.random()<.5?n:"#fff",life:.5,shape:"star"}})}petals(t,e,i,n=40,r=["#ffc4dc","#ff9cc6","#fff"],a=1){this.burst(n,()=>{let o=Math.random()*De,l=1+Math.random()*4;return{x:t,y:e+Math.random()*2,z:i,vx:Math.cos(o)*l,vz:Math.sin(o)*l,vy:2+Math.random()*5,g:-3,drag:1.2,size:(.1+Math.random()*.1)*a,color:r[Math.random()*r.length|0],life:2+Math.random(),shape:"petal",spin:4*(Math.random()-.5)}})}confetti(t,e,i){this.petals(t,e,i,70,["#ffe14f","#ff7fb2","#5cc6ee","#fff","#8fdc5e"]);for(let n=0;n<14;n++){let r=Math.random()*De;this.add({x:t,y:e,z:i,vx:Math.cos(r)*3,vz:Math.sin(r)*3,vy:6+Math.random()*4,g:-7,size:.22,color:"#ffe14f",life:1.4,shape:"star",spin:6})}}jackpot(t,e,i,n,r){let a=.75+n*.13,o=[r,"#ffd83d","#ffffff","#ff7fb2","#5ff4ff"],l=Math.random;this.burst(8+n*9,(c,h)=>{let u=h*De*2.4,f=.7+l()*1.5;return{x:t,y:e,z:i,vx:Math.cos(u)*f,vz:Math.sin(u)*f,vy:(3.4+l()*3)*a,g:-7.5,drag:.5,size:.075+l()*.075+n*.008,color:o[c%(n?5:2)],life:1+l()*.6,shape:"hero",spin:(l()-.5)*8,fade:.18}}),this.burst(6+n*8,()=>{let c=l()*De,h=.4+l()*2.6;return{x:t,y:e+.1,z:i,vx:Math.cos(c)*h,vz:Math.sin(c)*h,vy:(2+l()*4.4)*a,g:-3.2,drag:1.5,size:.1+l()*.13,color:l()<.5?r:"#fff3b0",life:.7+l()*.7,shape:"glint",fade:.5}}),n&&this.petals(t,e,i,10+n*12,["#ffc4dc","#ff9cc6","#fff",r],.6)}update(t,e,i){for(let a in this.amb){let o=this.amb[a];o.u.cc.value.copy(e.position),o.u.uOff.value.x+=i.x*t*(a==="rain"?1.2:.8),o.u.uOff.value.y+=i.z*t*(a==="rain"?1.2:.8)}this.amb.rain.m.visible=Ht.uRain.value>.02;let n=0,r=this.p;for(let a=r.length-1;a>=0;a--){let o=r[a];o.t+=t,o.t>=o.life&&(r[a]=r[r.length-1],r.pop())}for(let a of r){let o=Math.exp(-a.drag*t);a.vx*=o,a.vz*=o,a.vy=a.vy*o+a.g*t,a.x+=(a.vx+(a.shape==="petal"?i.x*.3:0))*t,a.y+=a.vy*t,a.z+=(a.vz+(a.shape==="petal"?i.z*.3:0))*t,a.size+=a.grow*t,a.rot+=a.spin*t;let l=this.k.set(a.color),c=n*4,h=(a.life-a.t)/a.life;this.a[c]=a.x,this.a[c+1]=a.y,this.a[c+2]=a.z,this.a[c+3]=a.size,this.b[c]=a.rot,this.b[c+1]=$x[a.shape],this.c[c]=l.r,this.c[c+1]=l.g,this.c[c+2]=l.b,this.c[c+3]=Math.min(1,h/a.fade),n++}this.g.instanceCount=n;for(let a of["pa","pb","pc"])this.g.attributes[a].needsUpdate=!0}};var Xx=0,Yx={calm:1,focus:.7,happy:0,shock:1.18,angry:.68,sad:.72,smug:.58,broken:-1,power:.85},Ph=(s,t,e,i,n,r)=>{let a=Yx[i]??1,o="";for(let l of[-1,1]){let c=100+l*27,h=112;if(a===0)o+=`<path d="M${c-15} ${h+5}Q${c} ${h-15} ${c+15} ${h+5}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round"/>`;else if(a<0)o+=`<g fill="none" stroke="${e}" stroke-width="4"><path d="M${c} ${h}m-12 0a12 12 0 1 0 12-12a8 8 0 1 0 6 14a4 4 0 1 0-6-4"/></g>`;else{let u=19*a,f="e"+ ++Xx;o+=`<clipPath id="${f}"><path d="M${c-15} ${h+1}Q${c-14} ${h-u} ${c+l*2} ${h-u}Q${c+15} ${h-u} ${c+15} ${h+1}Q${c+12} ${h+u*.95} ${c} ${h+u*.95}Q${c-12} ${h+u*.95} ${c-15} ${h+1}Z"/></clipPath><g clip-path="url(#${f})"><rect x="${c-18}" y="${h-26}" width="36" height="52" fill="#fff"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${i==="shock"?7.5:11.5}" ry="${i==="shock"?10:16.5}" fill="${s}"/><path d="M${c-14} ${h+4}h28v16h-28z" fill="${t}" opacity=".75" clip-path="url(#${f})"/><ellipse cx="${c-l*1.5}" cy="${h+1}" rx="${r?2.6:i==="shock"?3:5}" ry="${i==="shock"?4:r?12:8.5}" fill="${e}"/><rect x="${c-18}" y="${h-26}" width="36" height="${26-u+7}" fill="${e}" opacity=".28"/><circle cx="${c-5}" cy="${h-6}" r="4.6" fill="#fff"/><circle cx="${c+5}" cy="${h+8}" r="2.4" fill="#fff"/>${n?`<ellipse cx="${c}" cy="${h}" rx="16" ry="18" fill="${n}" opacity=".35"/>`:""}</g><path d="M${c-l*-17} ${h-u*.35}Q${c+l*9} ${h-u*1.2} ${c} ${h-u-1}Q${c-l*12} ${h-u} ${c-l*15.5} ${h-1}" fill="none" stroke="${e}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${c+l*15} ${h-u*.4}l${l*7} -5" stroke="${e}" stroke-width="3.6" stroke-linecap="round"/><path d="M${c-6} ${h+u*.95+1}h12" stroke="${e}" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>`}}return o},Ih=(s,t,e=4.6)=>{let i={calm:[0,0],focus:[6,-2],happy:[-3,-4],shock:[-6,-7],angry:[10,-3],sad:[-8,2],smug:[4,-5],broken:[-9,0],power:[9,-3]}[t]||[0,0],n="";for(let r of[-1,1]){let a=100+r*27,o=85+i[1],l=t==="smug"&&r>0?-6:0;n+=`<path d="M${a-r*13} ${o+i[0]+l}Q${a} ${o-4+l} ${a+r*16} ${o-i[0]*.5+l}" fill="none" stroke="${s}" stroke-width="${e}" stroke-linecap="round"/>`}return n},Lh=(s,t,e)=>({calm:`<path d="M91 145Q100 151 109 145" fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`,focus:`<path d="M92 147L108 146" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`,happy:`<path d="M84 140Q100 146 116 140Q113 163 100 163Q87 163 84 140Z" fill="#b8324b" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M91 157Q100 151 109 157Q105 163 100 163Q95 163 91 157Z" fill="#ff8d98"/>${e?'<path d="M89 142l4 8 4-7z" fill="#fff"/>':""}`,shock:`<ellipse cx="100" cy="150" rx="8" ry="11" fill="#8f2440" stroke="${s}" stroke-width="3"/>`,angry:`<path d="M86 142Q100 138 114 142L112 153Q100 149 88 153Z" fill="#fff" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M87 147.500Q100 143.500 113 147.500M95 141v10M105 141v10" stroke="${s}" stroke-width="1.600" fill="none"/>`,sad:`<path d="M90 151Q95 144 100 148Q105 152 110 146" fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`,smug:`<path d="M88 144Q102 153 115 140" fill="none" stroke="${s}" stroke-width="3.200" stroke-linecap="round"/>${e?'<path d="M107 146l3 7 4-9z" fill="#fff" stroke="'+s+'" stroke-width="1"/>':""}`,broken:`<path d="M84 150Q88 143 92 150T100 150T108 150T116 149" fill="none" stroke="${s}" stroke-width="3" stroke-linecap="round"/>`,power:`<path d="M83 139Q100 145 117 138Q114 160 101 160Q87 160 83 139Z" fill="#8f1f45" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M88 142l4 7 4-6zM106 143l4 6 3-7z" fill="#fff"/>`})[t]||"",Md="M57 88Q55 128 72 149Q88 168 100 172Q112 168 128 149Q145 128 143 88Q140 52 100 50Q60 52 57 88Z",Dh=s=>s==="angry"?'<g transform="translate(146 62)" stroke="#e5263f" stroke-width="4.500" fill="none" stroke-linecap="round"><path d="M-9-3Q-2-2-3-10M3-10Q2-2 9-3M9 4Q2 3 3 11M-3 11Q-2 3-9 4"/></g>':s==="sad"||s==="broken"||s==="shock"?`<path d="M149 72Q159 88 149 93Q139 88 149 72Z" fill="#8fdcff" stroke="#fff" stroke-width="2"/>${s!=="shock"?'<g stroke="#4a3f7a" stroke-width="3" opacity=".45"><path d="M72 58v20M82 55v24M118 55v24M128 58v20"/></g>':""}`:s==="happy"?'<g fill="#ffe14f" stroke="#fff" stroke-width="1.500"><path d="M160 58l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g>':"";function Zx(s,t){let e="#33203a",i=t.hair,n=t.hair2,r=t.fem?`<path d="M52 70Q20 60 18 108Q14 150 40 188Q30 140 50 118Z" fill="${n}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M50 76Q30 74 29 112Q28 140 38 160" stroke="${i}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M46 60Q40 120 60 158L140 158Q160 120 154 60Z" fill="${n}" stroke="${e}" stroke-width="3.500"/>`:`<path d="M50 120L30 116L44 96L24 78L46 72L34 44L62 48L66 22L90 38L108 14L120 38L146 24L144 50L170 48L156 72L176 84L156 98L168 120L148 120Z" fill="${n}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/>`,a=t.fem?`<path d="M56 104Q50 64 74 52L66 84Q84 74 90 54Q92 74 84 90Q108 78 112 54Q118 72 114 88Q130 78 130 58Q150 70 145 106Q158 84 150 58Q138 30 100 30Q62 30 50 58Q43 84 56 104Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q48 128 54 152Q62 140 63 118Z M144 100Q153 128 147 152Q139 140 138 118Z" fill="${i}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q80 40 100 40" stroke="#fff" stroke-width="5" opacity=".55" fill="none" stroke-linecap="round"/>`:`<path d="M54 108L50 70L62 50L72 92L84 56L92 98L102 56L116 92L122 54L136 88L140 56L150 74L146 108Q164 84 154 56Q138 30 100 30Q62 30 46 56Q38 84 54 108Z" fill="${i}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M62 48Q80 38 104 39" stroke="#8fa5ff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,o=`<path d="M45 62Q48 40 100 38Q152 40 155 62Q100 48 45 62Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 66Q100 34 160 66Q146 74 100 62Q54 74 40 66Z" fill="${t.cap}" stroke="${e}" stroke-width="3.500" stroke-linejoin="round"/><circle cx="100" cy="50" r="6" fill="${t.trim}" stroke="${e}" stroke-width="2"/>`;return`<path d="M24 214Q30 178 78 172L100 188L122 172Q170 178 176 214Z" fill="${t.top}" stroke="${e}" stroke-width="3.500"/><path d="M86 158h28v18q-14 14-28 0z" fill="${t.skin}" stroke="${e}" stroke-width="3"/><path d="M87 164q13 12 26 0v6q-13 10-26 0z" fill="#e9a994" opacity=".7"/><path d="M76 172L100 196L124 172L134 178L104 212H96L66 178Z" fill="${t.trim}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>`.replace(/^/,r)+`<path d="${Md}" fill="${t.skin}" stroke="${e}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="#e9a994" opacity=".45"/>${s==="shock"||s==="broken"?'<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>':""}<g fill="#ff8a93" opacity="${s==="happy"||s==="angry"?.6:.32}"><ellipse cx="67" cy="136" rx="9" ry="5"/><ellipse cx="133" cy="136" rx="9" ry="5"/></g><path d="M100 127l-3 7h4" fill="none" stroke="#c97f70" stroke-width="2.400" stroke-linecap="round"/>${Ph(t.eye,t.eye2,e,s)}${Lh(e,s)}${a}${o}${Ih(n,s)}${Dh(s)}`}var Jx="M57 88Q55 128 65 151Q82 171 100 174Q118 171 135 151Q145 128 143 88Q140 52 100 50Q60 52 57 88Z";function Kx(s,t){let e="#33203a",i=`stroke="${e}" stroke-width="3.500" stroke-linejoin="round"`;return`<path d="M52 66L22 74L8 92L26 92L18 112L40 100L56 82Z" fill="${t.cap}" ${i}/><path d="M50 106L46 86L34 68L49 62L38 36L61 43L62 14L84 29L99 5L113 26L136 9L137 35L161 28L152 55L167 65L154 86L150 106Z" fill="${t.hair2}" ${i}/>
    <path d="M4 214Q10 174 74 166L100 188L126 166Q190 174 196 214Z" fill="${t.top}" ${i}/><path d="M4 214Q10 174 74 166L80 172Q54 184 50 214Z M196 214Q190 174 126 166L120 172Q146 184 150 214Z" fill="${t.yoke}" ${i}/>
    <path d="M78 154h44v22q-22 16-44 0z" fill="${t.skin}" stroke="${e}" stroke-width="3"/><path d="M79 163q21 15 42 0v7q-21 13-42 0z" fill="${t.sh}" opacity=".75"/><path d="M70 168L100 198L130 168L140 176L106 214H94L60 176Z" fill="${t.trim}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>
    <g fill="${t.skin}" stroke="${e}" stroke-width="3"><ellipse cx="55" cy="115" rx="9" ry="13"/><ellipse cx="145" cy="115" rx="9" ry="13"/></g>
    <path d="${Jx}" fill="${t.skin}" stroke="${e}" stroke-width="3.500"/><path d="M59 90Q100 68 141 90L142 72Q100 48 58 72Z" fill="${t.sh}" opacity=".5"/>${s==="shock"||s==="broken"?'<path d="M59 84Q100 66 141 84L139 104Q100 92 61 104Z" fill="#8d8be0" opacity=".35"/>':""}
    <g fill="#ff6f6a" opacity="${s==="happy"||s==="angry"?.55:.28}"><ellipse cx="67" cy="137" rx="9" ry="5"/><ellipse cx="133" cy="137" rx="9" ry="5"/></g><path d="M100 126l-4 9h6" fill="none" stroke="#a85f4a" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M52 78L52 116L60 108L64 80Z M148 78L148 116L140 108L136 80Z" fill="${t.hair2}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>${Ph(t.eye,t.eye2,e,s)}${Lh(e,s)}
    <g transform="translate(131 139) rotate(-20)"><rect x="-13" y="-5" width="26" height="10" rx="4" fill="#fff3d0" stroke="${e}" stroke-width="2.200"/><path d="M-4-4v8M4-4v8" stroke="${e}" stroke-width="1.300" opacity=".6"/></g>
    <path d="M49 72L45 46L63 51L66 23L86 38L103 12L113 35L135 20L134 43L156 42L151 72Q100 50 49 72Z" fill="${t.hair}" ${i}/><path d="M72 48L74 36M96 40L102 26M120 44L128 32" stroke="#fff" stroke-width="4.500" opacity=".4" fill="none" stroke-linecap="round"/>
    <path d="M48 61Q100 41 152 61L153 78Q100 57 47 78Z" fill="${t.cap}" ${i}/><circle cx="100" cy="59" r="6.500" fill="${t.top}"/><path d="M116 44Q110 66 122 82Q124 66 134 54Z" fill="${t.hair}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>${Ih(t.hair2,s,7.5)}${Dh(s)}`}function Qx(s,t){let e={sakura:{ink:"#3a1f3f",hair:"#7be08a",hair2:"#3aa86a",skin:"#fff0ea",e:"#ff4f93",e2:"#ffb0d0",a:"#ff8fbf",a2:"#ffd3e4",robe:"#ffffff",orn:"petal"},storm:{ink:"#1b2140",hair:"#8fd3ff",hair2:"#3f78c9",skin:"#eef3ff",e:"#f3b52a",e2:"#ffe99a",a:"#ffd34d",a2:"#fff3b8",robe:"#2f4c86",orn:"bolt"},neon:{ink:"#14083a",hair:"#c06bff",hair2:"#5a2ad0",skin:"#f3e4ff",e:"#22e6f0",e2:"#c4ffff",a:"#ff4fd8",a2:"#5ff4ff",robe:"#1d1160",orn:"neon"}}[t],i=e.ink,n=s==="power",r=(f,d,p,v,m)=>{let g="";for(let y=0;y<5;y++)g+=`<g transform="translate(${f} ${d}) rotate(${y*72}) scale(${p})"><path d="M0 0Q-9-8-5-17L0-13L5-17Q9-8 0 0Z" fill="${v}" stroke="${i}" stroke-width="${2/p}"/></g>`;return g+`<circle cx="${f}" cy="${d}" r="${3.4*p}" fill="${m}"/>`},a=e.orn==="bolt"?`<path d="M62 46L44 6L58 20L62 2L78 40Z M138 46L156 6L142 20L138 2L122 40Z" fill="${e.a}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/>`:e.orn==="neon"?`<path d="M56 58L36 8L84 38Z M144 58L164 8L116 38Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 46L47 22L72 38Z M143 46L153 22L128 38Z" fill="${e.a}"/>`:`<path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="${i}" stroke-width="10" stroke-linecap="round"/><path d="M66 44Q52 30 54 8M54 24Q42 20 38 8M134 44Q148 30 146 8M146 24Q158 20 162 8" fill="none" stroke="#b98252" stroke-width="5" stroke-linecap="round"/>`,o=`<path d="M54 56Q14 74 20 134Q4 168 24 204L62 196Q50 150 62 120Z M146 56Q186 74 180 134Q196 168 176 204L138 196Q150 150 138 120Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 84Q26 124 34 160M160 84Q174 124 166 160" stroke="${e.hair}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/><path d="M48 60Q44 130 62 164L138 164Q156 130 152 60Z" fill="${e.hair2}" stroke="${i}" stroke-width="3.500"/>`,l=`<path d="M56 112Q42 76 60 50Q76 28 100 28Q124 28 140 50Q158 76 144 112Q142 84 128 66Q124 92 108 100Q114 80 110 62Q100 92 74 100Q84 82 80 64Q60 82 56 112Z" fill="${e.hair}" stroke="${i}" stroke-width="3.500" stroke-linejoin="round"/><path d="M57 100Q44 140 56 176Q66 150 63 116Z M143 100Q156 140 144 176Q134 150 137 116Z" fill="${e.hair}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="M66 50Q82 36 104 37" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/>`,c=e.orn==="petal"?r(56,56,1,e.a,"#ffe14f")+r(74,40,.6,e.a2,"#ffe14f"):e.orn==="bolt"?`<path d="M100 26l-9 15h8l-5 14 16-19h-9l6-10z" fill="${e.a}" stroke="${i}" stroke-width="2.500" stroke-linejoin="round"/>`:`<path d="M44 78h112l-6 12h-100z" fill="${e.a2}" opacity=".28"/><circle cx="50" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/><circle cx="150" cy="104" r="10" fill="${e.robe}" stroke="${e.a}" stroke-width="4"/>`,h=`<g fill="${e.a}"><path d="M100 72l4 7-4 7-4-7z"/><path d="M66 128l10 4-10 3zM134 128l-10 4 10 3z" opacity=".8"/></g>`;return`${n?`<g fill="${e.a}" opacity=".55"><path d="M100-6L118 40L150 4L146 50L196 34L168 72L208 100L168 112L190 160L150 140H50L10 160L32 112L-8 100L32 72L4 34L54 50L50 4L82 40Z"/></g>`:""}${o}${a}<path d="M18 214Q30 180 76 170L100 186L124 170Q170 180 182 214Z" fill="${e.robe}" stroke="${i}" stroke-width="3.500"/><path d="M86 156h28v18q-14 14-28 0z" fill="${e.skin}" stroke="${i}" stroke-width="3"/><path d="M74 170L100 206L126 170L136 176L106 214H94L64 176Z" fill="${e.a}" stroke="${i}" stroke-width="3" stroke-linejoin="round"/><path d="${Md}" fill="${e.skin}" stroke="${i}" stroke-width="3.500"/><path d="M60 92Q82 78 100 80T140 92L142 76Q100 48 58 76Z" fill="${e.hair2}" opacity=".22"/>${h}<path d="M100 127l-3 7h4" fill="none" stroke="${i}" opacity=".5" stroke-width="2.200" stroke-linecap="round"/>${Ph(e.e,e.e2,i,s,n?e.a2:"",!0)}${Lh(i,s,!0)}${l}${c}${Ih(e.hair2,s)}${Dh(s)}`}var _d={hana:{skin:"#ffe3d2",hair:"#ff9455",hair2:"#d9532c",top:"#fff",trim:"#ff5f92",cap:"#ff5f92",eye:"#1fa878",eye2:"#a6f5c8",fem:1},ren:{skin:"#ffe0cb",hair:"#46589a",hair2:"#232c57",top:"#24c0c4",trim:"#fff",cap:"#fff",eye:"#d8862a",eye2:"#ffe08a",fem:0},daichi:{skin:"#f3bf98",sh:"#cf8464",hair:"#7a4a35",hair2:"#432630",top:"#e23b35",yoke:"#3b3257",trim:"#ffc83d",cap:"#fff",eye:"#2f7fe0",eye2:"#a8dcff",big:1}},Ch={};function Qe(s,t="calm",e="sakura"){let i=s+t+e;if(Ch[i])return Ch[i];let n=s==="spirit"?Qx(t,e):(_d[s].big?Kx:Zx)(t,_d[s]);return Ch[i]=`<svg viewBox="0 0 200 210" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${n}</svg>`}var Kn=["hana","daichi"],Ne={hana:{name:"Hana Kazemori",short:"Hana",tag:"Light feet, loud heart",drive:"SPIRIT DRIVE",col:"#ff4f8b",bio:"Hana Kazemori plays three holes."},daichi:{name:"Daichi Homura",short:"Daichi",tag:"Big swing, good manners",drive:"QUAKE DRIVE",col:"#f0622a",talks:1,bio:"Daichi Homura plays three holes. A groundskeeper's son, he greets the turf before he hits it."}},ye={spirit:{greet:{sakura:["Welcome. Mind the grass. It minds you."],storm:["The sea is hungry today."],neon:["New shrine, same old grudge."]},gale:["Lean on this!","The wind changed its mind.","Breathe in. My turn."],bunker:["Bloom, little desert!","Sand. You looked thirsty.","I grew you a gift."],warp:["Was it always that steep?","The green is a wave. Ride it.","Oops. I shrugged."],growth:["Trees grow fast when I am cross.","Too open. Let me decorate."],tempest:["Rain! Beautiful rain!","Drown your nerve!"],good:["Hmph. Lucky blade of grass.","You read me well.","Do not get comfortable."],bad:["I felt that. It was delicious.","The course remembers.","Down you go."],countered:["You pushed BACK?","Rude!"],lose:["Fine. Take your little flag."],win:["The turf always wins."]},ren:{think:["Let me read this one...","Wind, slope, nerve.","Quiet. I am listening to the grass."],driver:["Full send.","Down the middle."],iron:["Smooth and high.","Pin hunting."],wedge:["Soft hands.","Drop and stop."],putter:["Straight in the heart.","Just roll it."],replan:["Hm! Change of plan.","Saw that. New line.","Not falling for it."],gale:["The flag just flipped!","What is with this wind?!"],bunker:["That was NOT there before!","Did the ground just open?!"],warp:["Is the green... moving?!","Hey! HEY!"],growth:["Trees?! Since when?!","It is growing at me!"],tempest:["Now it rains. Of course.","My grip is slipping..."],good:["Clean!","That is the one.","Felt perfect."],bad:["No no no...","Ugh. Come on.","This place hates me."],low:["Breathe. Just breathe...","Is the course laughing?"],cup:["LET'S GO!","Read it ALL the way!"],par:["Par. I will take it."],over:["We never speak of this."],broke:["I... need to sit down."]},hana:{perfect:["Nailed it!"],good:["Yes! Go go go!"],bad:["Eek!","Sorry, ball!"],spirit:["With everything I have!"],counter:["Not today!"],cup:["In the hole!","Did you SEE that?!"],par:["Steady does it!","Par feels good!"],over:["Still counts!","Next one. Promise."],calls:{perfect:"PERFECT!",pure:"PURE!",good:"NICE SHOT!",roll:"GOOD ROLL"},hole:{under:s=>`"${s}" Shibahime is sulking.`,par:()=>"An honest fight with the ground.",over:s=>`Shibahime: "${s}"`},round:{under:"You played against the golf course, and the golf course blinked.",even:"The Course respects you. Slightly.",over:"The Course would love a rematch."}},daichi:{greet:{sakura:["Good morning, turf! Pardon my spikes."],storm:["Big wind! Good. I brought big shoulders."],neon:["Even the grass glows! Beautiful!"]},perfect:["HA! Right in the bones!","Dad would frame that one.","Felt that in my boots!"],good:["Go on, big fella!","That will do nicely!","Fly, you little rock!"],bad:["Sorry, grass! My fault!","Oof. All elbow.","I will fix that divot!"],gale:["Whoa! Hold on to your hats!","That breeze has muscles!"],bunker:["Hey! I just raked there!","Who ordered a beach?!"],warp:["The floor is moving! Politely stop!","Greens should sit STILL!"],growth:["I am NOT mowing that!","That tree was not on the map!"],tempest:["Good for the roots. Bad for me!","Rain? I work in rain!"],spirit:["Stand back! Heavy lifting!","Shake the ground, not the hands!"],counter:["I do not budge!","Heels in. Not today!"],cup:["BOOM! STRAIGHT TO THE CUP!","FEEL THE EARTH ROAR!"],par:["Par! Solid as bedrock!","HA! Held my ground!"],over:["The hole moved. I saw it.","I will mow in apology."],land:["Lovely spot. Thank you, turf!","See? We can be friends!"],miss:["Fair play, Course. Fair play.","Okay. Deep breath. Bigger smile."],calls:{perfect:"ROCK SOLID!",pure:"TRUE ROLL!",good:"BIG HIT!",roll:"STEADY ROLL"},hole:{under:s=>`"${s}" Daichi bows to the green anyway.`,par:()=>"Daichi and the ground shake on it.",over:s=>`Shibahime: "${s}" Daichi laughs and fixes a divot.`},round:{under:"Daichi beat the golf course, then thanked every hole by name.",even:"The Course offers a nod. Daichi offers to mow.",over:"Daichi is already asking the Course for a rematch."}}},Ae=s=>s[Math.floor(Math.random()*s.length)];var Li=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild},Pn=(s,t="")=>`<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${t}>${s}</svg>`,oa={gale:Pn('<path d="M5 17h24a6 6 0 1 0-6-7M5 26h33a6.500 6.500 0 1 1-6 9M5 35h15a5 5 0 1 1-5 6"/>'),bunker:Pn('<path d="M4 34q7-15 20-15t20 15q-6 9-20 9T4 34z" fill="#fff3"/><path d="M24 14V3M13 16L8 7M35 16l5-9M15 32h.1M24 35h.1M32 31h.1"/>'),warp:Pn('<path d="M3 32Q13 14 24 27t21-7"/><path d="M3 41q10-16 21-5t21-6" opacity=".6"/><path d="M28 24V4l11 5-11 5" fill="#fff"/>'),growth:Pn('<path d="M24 45V25"/><path d="M24 26c-13 2-17-8-9-12C13 4 25 1 27 9c9-4 15 7 8 12-1 5-7 6-11 5z" fill="#fff4"/><path d="M24 36l9-6M24 40l-8-5"/>'),tempest:Pn('<path d="M12 25a8 8 0 1 1 3-15 11 11 0 0 1 21 3 7 7 0 0 1 0 12z" fill="#fff3"/><path d="M25 22l-6 10h9l-6 12M10 33l-3 7M38 33l-3 7"/>'),driver:Pn('<path d="M34 4L20 31" stroke="#1d1233"/><path d="M8 32q7-8 14-1l4 5q0 8-10 8T7 39z" fill="#ff4f6d" stroke="#1d1233"/>'),iron:Pn('<path d="M34 4L20 33" stroke="#1d1233"/><path d="M8 36l13-5 3 11-14 2z" fill="#c9d6ea" stroke="#1d1233"/>'),wedge:Pn('<path d="M34 4L21 31" stroke="#1d1233"/><path d="M8 31l14-2 1 14q-11 3-15-12z" fill="#ffd83d" stroke="#1d1233"/>'),putter:Pn('<path d="M30 4L25 36" stroke="#1d1233"/><path d="M8 35h20v8H8z" fill="#22b8ee" stroke="#1d1233"/>'),snd:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#ff4f8b"/><path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" fill="none" stroke="#1d1233" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#cfc4dc"/><path d="M16 9l6 6M22 9l-6 6"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="#1d1233"><rect x="5" y="4" width="5" height="16" rx="1.500"/><rect x="14" y="4" width="5" height="16" rx="1.500"/></svg>'},Dl=class{constructor(t,e){this.root=t,this.on=e,this.saying={},this.hero=Kn[0],this.hud=Li(`<div id="hud" class="off">
      <div class="plate card"><div class="num bang"></div><div class="tx"><b></b><span></span></div></div><canvas id="mini" aria-label="Hole map"></canvas>
      <div class="foe card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="sys"><button data-a="mute" aria-label="Toggle sound"></button><button data-a="pause" aria-label="Pause">${oa.pause}</button></div>
      <div class="wind"><svg viewBox="-30 -30 60 60"><circle r="26" fill="#fff2" stroke="#fff6" stroke-width="2"/><g class="w"><path d="M0-22L11-2H4.500V19H-4.500V-2H-11Z" fill="#fff" stroke="#1d1233" stroke-width="2.500" stroke-linejoin="round"/></g></svg><b></b> <span>m/s</span></div><div class="lie"></div>
      <div class="me card"><div class="pt"></div><div class="wrap"><div class="nm"><span class="n"></span><span class="x"></span></div><div class="bar en"><i class="gh"></i><i></i></div></div><div class="say"></div></div>
      <div class="gp"><div class="ret" aria-hidden="true"><b></b><small></small><i></i></div><div class="clubs">${wl.map(r=>`<button data-club="${r}">${oa[r]}<span>${Pi[r].name}</span><small>${Pi[r].carry?Yi(Pi[r].carry)+"y":"green"}</small></button>`).join("")}</div>
        <div class="gauge"><div class="trk"><div class="fill"></div>${sr.map(r=>`<i class="tk" style="left:${mn(r)}%"></i>`).join("")}<i class="zone"></i><i class="zone p"></i>${sr.map(r=>`<span class="tl" style="left:${mn(r)}%"></span>`).join("")}</div><i class="mk"></i><i class="lk"></i><i class="cur"></i><div class="tg"><b></b><small></small></div></div>
        <button class="nud l" data-n="-1" aria-label="Aim left">\u25C0</button><button class="nud r" data-n="1" aria-label="Aim right">\u25B6</button><button class="view" data-a="view">Scout</button>
        <div class="spin" aria-label="Spin"><span>SPIN</span><i style="left:50%;top:50%"></i></div><button class="sup bang" data-a="spirit">SPIRIT DRIVE</button><button class="swing bang">SWING<small></small></button></div>
      <div class="cp"><div class="phase"><span></span><div class="tb"><i></i></div></div><div class="powers">${Sl.map(r=>`<button class="p-${r}" data-p="${r}" aria-label="${Je[r].name}"><i class="cdw"></i><span class="c"></span><span class="k">${Je[r].key}</span>${oa[r]}<span>${Je[r].name}</span></button>`).join("")}</div>
        <div class="dial"><span>FLOW</span><svg viewBox="-50 -50 100 100"><circle r="41" fill="#ffffff14" stroke="#fff5" stroke-width="2" stroke-dasharray="3 6"/><g class="d"><path d="M0-38L17-9H7V30H-7V-9H-17Z" fill="#ffd83d" stroke="#1d1233" stroke-width="3" stroke-linejoin="round"/></g></svg></div></div>
      <button class="counter bang hide">COUNTER!<i></i></button></div>`),this.fx=Li('<div id="fx"></div>'),t.append(this.hud,this.fx),this.q=r=>this.hud.querySelector(r),this.e={num:this.q(".num"),pname:this.q(".plate b"),psub:this.q(".plate span"),wind:this.q(".wind"),wArrow:this.q(".wind .w"),wNum:this.q(".wind b"),lie:this.q(".lie"),gp:this.q(".gp"),cp:this.q(".cp"),swing:this.q(".swing"),cur:this.q(".cur"),lk:this.q(".lk"),fill:this.q(".fill"),zone:this.q(".zone"),zoneP:this.q(".zone.p"),tg:this.q(".tg"),tgB:this.q(".tg b"),tgS:this.q(".tg small"),mk:this.q(".mk"),tl:[...this.hud.querySelectorAll(".tl")],ret:this.q(".ret"),retB:this.q(".ret b"),retS:this.q(".ret small"),counter:this.q(".counter"),sup:this.q(".sup"),view:this.q(".view"),spinDot:this.q(".spin i"),dial:this.q(".dial .d"),phase:this.q(".phase"),phaseT:this.q(".phase span"),phaseB:this.q(".phase .tb i"),mini:this.q("#mini")};let i=(r,a)=>r.addEventListener("pointerdown",o=>{o.preventDefault(),o.stopPropagation(),a(o)});i(this.e.swing,()=>e.swing()),i(this.q(".gauge"),()=>e.swing()),i(this.e.counter,()=>e.counter());for(let r of this.hud.querySelectorAll("[data-club]"))i(r,()=>e.club(r.dataset.club));for(let r of this.hud.querySelectorAll("[data-p]"))i(r,()=>e.power(r.dataset.p));for(let r of this.hud.querySelectorAll("[data-n]")){i(r,()=>e.nudge(+r.dataset.n));for(let a of["pointerup","pointerleave","pointercancel"])r.addEventListener(a,()=>e.nudge(0))}for(let r of this.hud.querySelectorAll("[data-a]"))r.addEventListener("click",()=>e[r.dataset.a]());this.hud.addEventListener("click",r=>{if(r.detail!==0)return;let a=r.target.closest("button");a&&(a.dataset.club?e.club(a.dataset.club):a.dataset.p?e.power(a.dataset.p):a===this.e.swing?e.swing():a===this.e.counter&&e.counter())});let n=(r,a)=>{let o=!1;r.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),o=!0,r.setPointerCapture(l.pointerId),a(l,r.getBoundingClientRect())}),r.addEventListener("pointermove",l=>o&&a(l,r.getBoundingClientRect()));for(let l of["pointerup","pointercancel"])r.addEventListener(l,()=>o=!1)};n(this.q(".spin"),(r,a)=>{let o=(r.clientX-a.left)/a.width*2-1,l=(r.clientY-a.top)/a.height*2-1,c=Math.hypot(o,l);c>.75&&(o*=.75/c,l*=.75/c),c<.16&&(o=l=0),e.spin(o/.75,l/.75)}),n(this.q(".dial"),(r,a)=>e.dial(Math.atan2(r.clientX-a.left-a.width/2,-(r.clientY-a.top-a.height/2)))),n(this.e.mini,(r,a)=>e.mini((r.clientX-a.left)/a.width,(r.clientY-a.top)/a.height,r.type==="pointerdown")),this.sound(!1)}sound(t){this.q("[data-a=mute]").innerHTML=t?oa.mute:oa.snd}mode(t){this.modeName=t,this.hud.classList.toggle("course",t==="course"),this.e.gp.classList.toggle("hide",t!=="golfer"),this.e.cp.classList.toggle("hide",t!=="course"),this.q(".foe .bar").classList.toggle("en",t==="golfer")}busy(t){t!==this._b&&(this._b=t,this.hud.classList.toggle("busy",t))}show(t){this.hud.classList.toggle("off",!t)}hole(t,e){this.e.num.textContent=t+1,this.e.pname.textContent=e.name}sub(t){t!==this._sub&&(this.e.psub.innerHTML=this._sub=t)}wind(t,e,i){this.e.wArrow.setAttribute("transform",`rotate(${(e*57.3).toFixed(1)}) scale(${(.72+Math.min(.4,t/28)).toFixed(2)})`);let n=t.toFixed(1);n!==this._w&&(this.e.wNum.textContent=this._w=n),this.e.wind.classList.toggle("hot",i)}lie(t){t!==this._l&&(this.e.lie.textContent=this._l=t)}who(t,e,i){let n=this.q(`.${t} .n`),r=this.q(`.${t} .x`);e!=null&&(n.textContent=e),i!=null&&r.textContent!==i&&(r.textContent=i)}face(t,e,i,n){let r=e+i+n;if(this._f||(this._f={}),this._f[t]===r)return;this._f[t]=r;let a=this.q(`.${t} .pt`);a.className=`pt ${e} ${e==="spirit"?n:""}`,a.innerHTML=Qe(e,i,n),a.offsetWidth,a.classList.add(i==="shock"||i==="angry"?"shk":"pop")}bar(t,e){let i=this.q(`.${t} .bar`);for(let n of i.children)n.style.transform=`scaleX(${st(e)})`;i.classList.contains("en")||(i.classList.toggle("low",e<.3),i.classList.toggle("mid",e>=.3&&e<.6))}say(t,e,i=2.4){let n=this.q(`.${t} .say`);n.textContent=e,n.classList.add("on"),clearTimeout(this.saying[t]),this.saying[t]=setTimeout(()=>n.classList.remove("on"),i*1e3)}club(t,e){for(let i of this.hud.querySelectorAll("[data-club]"))i.classList.toggle("on",i.dataset.club===t)}gauge(t){let e=this.e,i=l=>(mn(l)*1).toFixed(2)+"%",n=mn(t.target),r=(l,c)=>{l._t!==c&&(l.textContent=l._t=c)};e.fill.style.transform=`scaleX(${1-mn(t.lock??(t.phase?t.p:t.target))/100})`,e.cur.style.left=i(t.p),e.cur.style.display=t.phase?"":"none",e.lk.style.display=t.lock!=null?"":"none",t.lock!=null&&(e.lk.style.left=i(t.lock)),e.zone.style.left=i(-t.zone),e.zone.style.width=mn(t.zone)-mn(-t.zone)+"%",e.zoneP.style.left=i(-t.zone*.36),e.zoneP.style.width=mn(t.zone*.36)-mn(-t.zone*.36)+"%",e.mk.style.left=i(t.target),e.tg.style.setProperty("--x",i(t.target)),r(e.tgB,`TARGET: ${t.dist}`),r(e.tgS,`/ ${t.max} max`),e.tl.forEach((l,c)=>{r(l,t.ticks[c]||""),l.classList.toggle("dim",Math.abs(mn(sr[c])-n)<5)});let a=["SWING","POWER","STRIKE"][t.phase],o=["tap to start","tap to lock","tap on pink"][t.phase];a!==this._sw&&(this._sw=a,e.swing.firstChild.textContent=a,e.swing.lastChild.textContent=o,e.swing.classList.toggle("go",t.phase>0))}reticle(t,e,i){let n=this.e.ret,r=!!t&&t.x>-20&&t.x<innerWidth+20&&t.y>0&&t.y<innerHeight;n.classList.toggle("hide",!r),r&&(n.style.transform=`translate(${t.x.toFixed(1)}px,${t.y.toFixed(1)}px)`,n._t!==e&&(this.e.retB.textContent=n._t=e),n._n!==i&&(this.e.retS.textContent=n._n=i))}scouting(t){t!==this._sc&&(this._sc=t,this.e.view.textContent=t?"Back":"Scout",this.e.view.classList.toggle("on",t),this.hud.classList.toggle("scouting",t))}spin(t,e){this.e.spinDot.style.left=50+t*34+"%",this.e.spinDot.style.top=50+e*34+"%"}spirit(t,e){this.e.sup.classList.toggle("hide",!t),this.e.sup.classList.toggle("on",e);let i=Ne[this.hero].drive;this.e.sup.textContent=e?`${i.split(" ")[0]}: ON`:i}counter(t){this.e.counter.classList.toggle("hide",!t)}powers(t,e){for(let i of this.hud.querySelectorAll("[data-p]")){let n=i.dataset.p,r=t.cds[n]/Je[n].cd,a=e.ok(n);i.querySelector(".cdw").style.transform=`scaleY(${r.toFixed(3)})`;let o="\u25C6"+t.cost(n,e.rush),l=i.querySelector(".c");l.textContent!==o&&(l.textContent=o),i.classList.toggle("no",!a),i.classList.toggle("hot",a&&e.now)}}dial(t){this.e.dial.setAttribute("transform",`rotate(${(t*57.3).toFixed(1)})`)}phase(t,e,i){t!==this._ph&&(this.e.phaseT.textContent=this._ph=t),this.e.phaseB.style.transform=`scaleX(${st(e)})`,this.e.phase.classList.toggle("now",!!i)}put(t,e){return this.fx.append(t),setTimeout(()=>t.remove(),e),t}call(t,e={}){for(let r of this.fx.querySelectorAll(".call"))r.remove();let i=e.d||1.3,n=Li(`<div class="call ${t.length>11?"l":""} ${e.low?"low":""}" style="--c:${e.c||"#fff"};--d:${i}s"></div>`);if(n.textContent=t,e.sub){let r=document.createElement("small");r.textContent=e.sub,n.append(r)}this.put(n,i*1e3)}kana(t,e,i,n="#fff"){let r=Li(`<div class="kana" style="left:${e}%;top:${i}%;--c:${n}"></div>`);r.textContent=t,this.put(r,1e3)}flash(t){let e=Li('<div class="flash"></div>');t&&(e.style.background=t),this.put(e,300)}cut(t){let e=t.d||1.35,i=Li(`<div class="cut ${t.right?"r":""} ${t.low?"low":""}" style="--bg:${t.bg};--d:${e}s"><div class="who">${Qe(t.who,t.mood||"power",t.form)}</div><div class="t"></div></div>`),n=i.querySelector(".t");if(n.textContent=t.text,t.sub){let r=document.createElement("small");r.textContent=t.sub,n.append(r)}this.put(i,e*1e3)}hype(t,e){for(let c of this.fx.querySelectorAll(".call,.kana,.toast,.hype,.cut,.pop-in"))c.remove();let i=t.hype,n=30,r=(c,h)=>Array.from({length:n*2},(u,f)=>{let d=f/(n*2)*6.2832,p=f%2?h:c*(.86+.14*Math.sin(f*7.3));return`${(100+Math.cos(d)*p*100).toFixed(1)},${(50+Math.sin(d)*p*50).toFixed(1)}`}).join(" "),a=Li(`<div class="hype h${i}" role="status" style="--c:${t.c};--d:${e}s;--n:${Math.max(6,t.text.length)}">${i?`<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="2.5" cy="2.5" r="1.15" fill="#fff"/></pattern></defs><polygon points="${r(1,.76)}" fill="#1d1233"/><polygon points="${r(.93,.7)}" fill="var(--c)"/><polygon points="${r(.93,.7)}" fill="url(#ht)" opacity=".38"/></svg>`:""}<div class="tt bang"></div><small></small></div>`),o=a.querySelector(".tt");a.dataset.t=t.text,o.setAttribute("aria-label",t.text);let l=0;for(let c of t.text.split(" ")){let h=document.createElement("span");h.setAttribute("aria-hidden","true");for(let u of c){let f=document.createElement("i");f.textContent=u,f.style.setProperty("--i",l++),h.append(f)}o.append(h)}return a.querySelector("small").textContent=t.sub,this.put(a,e*1e3)}pop(t,e){let i=Li(`<div class="pop-in" style="--bg:${t.bg};--d:${e}s"><div class="who">${Qe(t.who,t.mood)}</div><p></p></div>`);return i.querySelector("p").textContent=t.text,this.put(i,e*1e3)}toast(t){for(let i of this.fx.querySelectorAll(".toast"))i.remove();let e=Li('<div class="toast"></div>');e.textContent=t,this.put(e,1500)}pts(t,e,i,n="#fff"){let r=Li(`<div class="pts" style="left:${e}px;top:${i}px;color:${n}"></div>`);r.textContent=t,this.put(r,1200)}crack(){let t="";for(let e=0;e<16;e++){let i=e/16*6.28+Math.random()*.3,n=50,r=50,a="M50 50";for(let o=1;o<6;o++)n=50+Math.cos(i+(Math.random()-.5)*.35)*o*14,r=50+Math.sin(i+(Math.random()-.5)*.35)*o*14,a+=`L${n} ${r}`;t+=`<path d="${a}"/>`}this.put(Li(`<svg class="crack" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#fff" stroke-width=".7">${t}</svg>`),1800)}holeIntro(t,e){let i=Li(`<div class="holein"><div class="j">${e.jp}</div><span class="par bang">HOLE ${t+1} \xB7 PAR ${e.par} \xB7 ${Yi(Math.hypot(...e.pin))}Y</span><div class="bang">${e.name}</div><p>${e.intro}</p></div>`);return this.put(i,3200)}screen(t,e=""){this.closeScreen(),this.scr=Li(`<div class="scr ${e}">${t}</div>`),this.root.append(this.scr);let i=this.scr.querySelector("[data-go]");return i&&i.focus({preventScroll:!0}),this.scr}closeScreen(){this.scr&&this.scr.remove(),this.scr=null}bind(t){for(let e of this.scr.querySelectorAll("[data-go]"))e.addEventListener("click",()=>t[e.dataset.go]&&t[e.dataset.go](e))}title(t){let e=t.best;this.screen(`<div class="logo">Fairway<span>Spirits</span><q>You're playing against the golf course, not the other player. So pick a side.</q></div><div><div class="pick" role="radiogroup" aria-label="Choose your golfer"><div class="ph bang">Choose your golfer</div>${Kn.map(n=>`<button class="hero" role="radio" data-go="hero" data-h="${n}"><span class="pt ${n}">${Qe(n,"happy")}</span><span class="tx"><b class="bang">${Ne[n].short}</b><small>${Ne[n].tag}</small></span><i class="ck" aria-hidden="true">\u2713</i></button>`).join("")}</div><div class="modes">
      <button class="mode g" data-go="golfer"><span class="ar"></span><h2>Play as<br>the Golfer</h2><p>Three holes. One very alive course.${e.golfer!=null?` Best ${Nl(e.golfer)}`:""}</p></button>
      <button class="mode c" data-go="course"><span class="ar">${Qe("spirit","smug","sakura")}</span><h2>Play as<br>the Course</h2><p>Bend wind, sand and green. Break the golfer.${e.course!=null?` Best ${e.course}/3 holes`:""}</p></button></div>
      <div class="tbar" style="margin-top:16px"><div class="seg" role="group" aria-label="Difficulty">${["Gentle","Rival","Kami"].map((n,r)=>`<button data-go="diff" data-d="${r}" class="${t.diff===r?"on":""}">${n}</button>`).join("")}</div><button class="btn" data-go="how">How to play</button><button class="btn" data-go="op">Opening</button><button class="btn" data-go="snd">${t.muted?"Sound: off":"Sound: on"}</button></div></div>`,"title");let i=[...this.scr.querySelectorAll(".hero")];this.scr.querySelector(".pick").addEventListener("keydown",n=>{let r={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[n.key],a=i.indexOf(document.activeElement);if(!r||a<0)return;n.preventDefault();let o=i[(a+r+i.length)%i.length];o.focus(),o.click()}),this.pick(this.hero),this.scr.querySelector(".mode.g").focus({preventScroll:!0})}pick(t){if(this.hero=t,!(!this.scr||!this.scr.querySelector(".pick"))){for(let e of this.scr.querySelectorAll(".hero")){let i=e.dataset.h===t;e.classList.toggle("on",i),e.setAttribute("aria-checked",i),e.tabIndex=i?0:-1}this.scr.querySelector(".mode.g .ar").innerHTML=Qe(t,"happy")}}how(t,e,i){let n=`<p>${Ne[this.hero].bio} The Course is awake, it has energy to spend, and it does not want you to score.</p><h3>Swing in three taps</h3><ul><li><b>SWING</b> starts the gauge. Tap again to lock <b>power</b>, then a third time as the marker falls back onto the <b>pink strip</b>. Early hooks left, late slices right.</li><li>The glowing yellow marker on the gauge is the power that reaches your <b>target</b>. Lock power right on it. It starts at your caddie's pick.</li><li>Chips and putts sweep slower, so take your time. The dotted arc ignores wind on Rival and Kami, so read the wind arrow.</li><li>Rough, sand and rain shrink the strike zone.</li></ul><h3>Pick your spot</h3><ul><li>Open <b>Scout</b>, then drag or tap the course to move your target: left, right, shorter or longer. It stays put when you go back to swing.</li><li>Without Scout, drag sideways (or \u25C0 \u25B6) to aim, and up or down to change the distance.</li></ul><h3>Shape it</h3><ul><li>Drag the red dot on the ball for spin: low bites, high runs, sides curve.</li><li>On the green, drifting streaks show which way it falls. Red streaks are steep.</li></ul><h3>Fight back</h3><ul><li>When the Course strikes mid-flight, hit <b>COUNTER!</b> in time to blunt it.</li><li>Good shots fill your Spirit bar. Full bar unlocks <b>${Ne[this.hero].drive}</b>: more distance, wider strike zone, and the wind barely touches it.</li></ul><h3>Keys</h3><div class="keys"><kbd>Space</kbd><span>Swing / Counter</span><kbd>\u2190 \u2192</kbd><span>Aim (Shift for fine)</span><kbd>\u2191 \u2193</kbd><span>Target distance</span><kbd>1 - 4</kbd><span>Clubs</span><kbd>W A S D</kbd><span>Spin (Q resets)</span><kbd>E</kbd><span>${Ne[this.hero].drive.toLowerCase().replace(/\b./g,a=>a.toUpperCase())}</span><kbd>V</kbd><span>Scout and move the target</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>`;this.screen(`<div class="sheet"><h2>How to play</h2><div class="seg"><button data-go="tg" class="${t==="golfer"?"on":""}">As the Golfer</button><button data-go="tc" class="${t==="course"?"on":""}">As the Course</button></div><div style="margin-top:14px">${t==="golfer"?n:'<p>You are Shibahime, the turf itself. Ren Aokaze is here to beat par. Take each hole by pushing Ren <b>over par</b> or emptying the <b>composure</b> bar. Par is a halve.</p><h3>Your powers cost Spirit</h3><ul><li><b>Gale Shift</b>: throw the wind along your Flow arrow.</li><li><b>Bunker Bloom</b>: raise sand at your reticle. Cast on the same bunker to expand it.</li><li><b>Green Warp</b>: tilt the green along your Flow arrow. Works when the ball is near or on the green.</li><li><b>Overgrowth</b>: sprout trees and deep rough at your reticle.</li><li><b>Tempest</b>: rain kills roll and drains composure.</li></ul><h3>Timing is everything</h3><ul><li>While Ren lines up you see the intended arc. Cast early and Ren may <b>re-plan</b>.</li><li>Cast during the backswing (<b>STRIKE NOW!</b>) for a shakier swing and extra composure damage.</li><li>You can still cast while the ball flies, but sand and trees cost 40% more.</li></ul><h3>Controls</h3><p>Tap the course or the map to move your reticle. Turn the Flow dial to choose direction. Leave both alone and they pick a nasty spot for you.</p><div class="keys" style="margin-top:8px"><kbd>1 - 5</kbd><span>Powers</span><kbd>A D</kbd><span>Turn Flow</span><kbd>Click</kbd><span>Move reticle</span><kbd>V</kbd><span>Switch camera</span><kbd>M / Esc</kbd><span>Mute / Pause</span></div>'}</div><div class="row"><button class="btn pri" data-go="ok">${i||"Got it"}</button></div></div>`,"modal"),this.bind({tg:()=>this.how("golfer",e,i),tc:()=>this.how("course",e,i),ok:e})}card(t,e,i,n){let r="",a=0,o=0;return t.forEach((l,c)=>{let h=e[c];h&&(a+=l.par,o+=h.strokes);let u=h?h.strokes-l.par:0;r+=`<tr class="${c===n?"cur":""}"><td>${c+1}. ${l.name}</td><td>${l.par}</td><td>${h?h.strokes+(h.over?"+":""):"\xB7"}</td><td>${h?i==="golfer"?`<span class="tag ${u<0?"w":u>0?"l":"h"}">${Nh(h.strokes,l.par)}</span>`:`<span class="tag ${h.win>0?"w":h.win<0?"l":"h"}">${h.win>0?h.broke?"BROKEN":"COURSE":h.win<0?"REN":"HALVED"}</span>`:"\xB7"}</td></tr>`}),`<table><thead><tr><th>Hole</th><th>Par</th><th>${i==="golfer"?Ne[this.hero].short:"Ren"}</th><th>Result</th></tr></thead><tbody>${r}<tr class="tot"><td>Total</td><td>${a}</td><td>${o}</td><td>${i==="golfer"?Nl(o-a):`You ${e.filter(l=>l&&l.win>0).length} : ${e.filter(l=>l&&l.win<0).length} Ren`}</td></tr></tbody></table>`}result(t){this.screen(`<div class="sheet"><div class="res"><div class="pt ${t.who} ${t.who==="spirit"?t.form:""}">${Qe(t.who,t.mood,t.form)}</div><div><div class="big">${t.head}</div><p>${t.quote}</p></div></div>${t.card}<div class="stats">${(t.stats||[]).map(e=>`<span>${e}</span>`).join("")}</div><div class="row">${t.btns.map(([e,i,n])=>`<button class="btn ${n?"pri":""}" data-go="${e}">${i}</button>`).join("")}</div></div>`,"modal")}pause(t){this.screen(`<div class="sheet">${t.hero?`<div class="pz"><div class="pt ${t.hero}">${Qe(t.hero,"calm")}</div><h2>Paused</h2><p>Playing as <b>${Ne[t.hero].name}</b></p></div>`:"<h2>Paused</h2>"}${t.card}<div class="row" style="justify-content:flex-start"><button class="btn pri" data-go="resume">Resume</button><button class="btn" data-go="how">How to play</button><button class="btn" data-go="music">Music: ${t.music?"on":"off"}</button><button class="btn" data-go="hole">Restart hole</button><button class="btn" data-go="restart">Restart round</button><button class="btn" data-go="title">Quit to title</button></div></div>`,"modal")}mapBase(t){let e=t.T,i=Al[t.hole.id],n=this.e.mini,r=1;n.width=e.nx*r,n.height=e.nz*r;let a=n.getContext("2d"),o=a.createImageData(e.nx,e.nz),l=p=>[1,3,5].map(v=>parseInt(p.slice(v,v+2),16)),c=l(i.rough[0]),h=l(i.fair[0]),u=l(i.green[0]),f=l(i.sand[0]),d=l(i.water[1]);for(let p=0;p<e.nx*e.nz;p++){let v=c,m=1,g=Math.min(e.fair[p],e.green[p])>t.hole.ob;e.h[p]<e.level?v=d:e.sand[p]<0?v=f:e.green[p]<0?v=u:e.fair[p]<0?v=h:m=.9+Zt(0,1,(e.h[p]-e.h[Math.max(0,p-1)])*1.5+.5)*.2,g&&(m*=.62),o.data.set([v[0]*m,v[1]*m,v[2]*m,255],p*4)}a.putImageData(o,0,0),a.fillStyle=i.neon?"#c43fd0":t.hole.id==="cliff"?"#2d7a5c":"#f391bb";for(let p of t.trees)a.beginPath(),a.arc((p.x-e.x0)/Wt,(p.z-e.z0)/Wt,1.5,0,7),a.fill();this.base=document.createElement("canvas"),this.base.width=n.width,this.base.height=n.height,this.base.getContext("2d").drawImage(n,0,0)}map(t,e){let i=t.T,n=this.e.mini,r=n.getContext("2d"),a=f=>(f-i.x0)/Wt,o=f=>(f-i.z0)/Wt;if(!this.base)return;r.drawImage(this.base,0,0);for(let f of t.bunkers)r.fillStyle="#ffd978",r.strokeStyle="#1d1233",r.lineWidth=1,r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Wt),0,7),r.fill(),r.stroke();for(let f of t.patches)r.fillStyle="#ff6fb0",r.strokeStyle="#1d1233",r.beginPath(),r.arc(a(f.x),o(f.z),Math.max(2.5,f.r*f.grow/Wt),0,7),r.fill(),r.stroke();((f,d,p,v)=>{if(!(!f||f.length<6)){r.strokeStyle=d,r.lineWidth=p,r.setLineDash(v||[]),r.beginPath();for(let m=0;m<f.length;m+=9)r.lineTo(a(f[m]),o(f[m+2]));r.stroke(),r.setLineDash([])}})(e.path,"#fff",2.4,[5,4]);let c=(f,d,p)=>{r.fillStyle=p,r.strokeStyle="#1d1233",r.lineWidth=2,r.beginPath(),r.arc(a(f.x),o(f.z),d,0,7),r.fill(),r.stroke()};r.strokeStyle="#1d1233",r.lineWidth=2,r.fillStyle="#ff3d64";let h=a(i.pin.x),u=o(i.pin.z);r.beginPath(),r.moveTo(h,u),r.lineTo(h,u-15),r.lineTo(h+11,u-10.5),r.lineTo(h,u-6),r.fill(),r.stroke(),e.land&&c(e.land,3.6,"#ffd83d"),e.ret&&(r.strokeStyle="#fff",r.lineWidth=2.6,r.beginPath(),r.arc(a(e.ret.x),o(e.ret.z),7,0,7),r.moveTo(a(e.ret.x)-11,o(e.ret.z)),r.lineTo(a(e.ret.x)+11,o(e.ret.z)),r.moveTo(a(e.ret.x),o(e.ret.z)-11),r.lineTo(a(e.ret.x),o(e.ret.z)+11),r.stroke()),c(e.ball,4,"#fff")}},mn=s=>st((s+.14)/1.28)*100,Nl=s=>s===0?"E":s>0?"+"+s:""+s,Nh=(s,t)=>s===1?"HOLE IN ONE":{"-3":"ALBATROSS","-2":"EAGLE","-1":"BIRDIE",0:"PAR",1:"BOGEY",2:"DOUBLE"}[s-t]||(s<t?"CONDOR":"+"+(s-t));var Ji=s=>440*Math.pow(2,(s-69)/12),Uh=class{constructor(t){let e=this.c=t.ctx,i=this.out=e.createGain();this.nb=t.nb,this.rev=t.rev,i.gain.value=t.music?.6:0,i.connect(t.master);let n=new Float32Array(1024);for(let c=0;c<1024;c++)n[c]=Math.tanh((c/511.5-1)*14);this.amps=[-.75,.75].map(c=>{let h=e.createBiquadFilter(),u=e.createWaveShaper(),f=e.createBiquadFilter(),d=e.createBiquadFilter(),p=e.createGain();if(h.type="highpass",h.frequency.value=110,u.curve=n,u.oversample="2x",f.type="peaking",f.frequency.value=900,f.Q.value=.7,f.gain.value=4,d.type="lowpass",d.frequency.value=3900,d.Q.value=.9,p.gain.value=.115,h.connect(u),u.connect(f),f.connect(d),d.connect(p),e.createStereoPanner){let v=e.createStereoPanner();v.pan.value=c,p.connect(v),v.connect(i)}else p.connect(i);return h});let r=this.leadIn=e.createGain(),a=e.createDelay(1),o=e.createGain(),l=e.createGain();a.delayTime.value=.375*.75,o.gain.value=.3,l.gain.value=.26,r.connect(i),r.connect(a),a.connect(o),o.connect(a),a.connect(l),l.connect(i),r.connect(this.rev),this.choirIn=e.createGain();for(let[c,h,u]of[[760,7,1],[1180,8,.7],[2850,9,.35]]){let f=e.createBiquadFilter(),d=e.createGain();f.type="bandpass",f.frequency.value=c,f.Q.value=h,d.gain.value=u,this.choirIn.connect(f),f.connect(d),d.connect(i),d.connect(this.rev)}}env(t,e,i,n=.004,r=0){let a=this.c.createGain();return a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(i,t+n),r&&a.gain.setValueAtTime(i,t+Math.max(n,e*r)),a.gain.exponentialRampToValueAtTime(1e-4,t+e),a}osc(t,e,i,n,r,a=0){let o=this.c.createOscillator();return o.type=t,o.frequency.setValueAtTime(e,i),r&&o.frequency.exponentialRampToValueAtTime(r,i+n),o.detune.value=a,o.start(i),o.stop(i+n+.03),o}hiss(t,e,i,n,r,a,o,l,c){let h=this.c.createBufferSource(),u=this.c.createBiquadFilter(),f=this.env(t,e,a,o);h.buffer=this.nb,h.loop=!0,u.type=n,u.Q.value=r,u.frequency.setValueAtTime(i,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),h.connect(u),u.connect(f),f.connect(this.out),c&&f.connect(this.rev),h.start(t,Math.random()),h.stop(t+e+.03)}hit(t,e,i){t.connect(e),e.connect(this.out),i&&e.connect(this.rev)}kick(t,e=1){this.hit(this.osc("sine",170,t,.2,46),this.env(t,.22,.62*e)),this.hiss(t,.02,3200,"bandpass",.7,.22*e)}snare(t,e=1){this.hit(this.osc("triangle",235,t,.12,165),this.env(t,.13,.36*e)),this.hiss(t,.19,2300,"bandpass",.5,.5*e,.002,1500,1),this.hiss(t,.09,6500,"highpass",.5,.16*e)}hat(t,e=1,i){this.hiss(t,i?.2:.04,8200,"highpass",.6,.085*e)}crash(t,e=1){this.hiss(t,1.7,7e3,"highpass",.4,.2*e,.002,4200,1),this.hiss(t,.5,4200,"bandpass",.8,.12*e)}taiko(t,e=1,i=74){this.hit(this.osc("sine",i*2,t,.5,i*.72),this.env(t,.55,.62*e),1),this.hiss(t,.09,420,"lowpass",.8,.7*e,.002,150,1)}boom(t,e=1){this.hit(this.osc("sine",96,t,1.5,27),this.env(t,1.6,.7*e)),this.hiss(t,1.3,900,"lowpass",.6,.5*e,.003,90,1)}bass(t,e,i,n=1){let r=this.c.createBiquadFilter(),a=this.env(t,i,.3*n,.005,.75);r.type="lowpass",r.Q.value=2,r.frequency.setValueAtTime(1500,t),r.frequency.exponentialRampToValueAtTime(420,t+.16),this.osc("sawtooth",Ji(e),t,i).connect(r),this.osc("square",Ji(e-12),t,i).connect(r),r.connect(a),a.connect(this.out)}gtr(t,e,i,n,r=1){this.amps.forEach((a,o)=>{let l=this.env(t,n?.12:i,.26*r,.003,n?0:.8);for(let c of[e,e+7,e+12])this.osc("sawtooth",Ji(c),t+o*.007,n?.12:i,0,o?7:-6).connect(l);if(n){let c=this.c.createBiquadFilter();c.type="lowpass",c.frequency.value=620,l.connect(c),c.connect(a)}else l.connect(a)})}lead(t,e,i,n=1,r){let a=this.env(t,i+.05,.1*n,.012,.82),o=this.c.createBiquadFilter(),l=this.c.createOscillator(),c=this.c.createGain();o.type="lowpass",o.frequency.setValueAtTime(6200,t),o.frequency.linearRampToValueAtTime(3600,t+i),l.frequency.value=5.8,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i>.3?16:0,t+Math.min(i,.4)),l.connect(c),l.start(t),l.stop(t+i+.1);for(let[h,u,f]of[["sawtooth",-9,0],["sawtooth",9,0],["square",0,-12]]){let d=this.osc(h,Ji(e+f),t,i+.05,0,u);c.connect(d.detune),r&&(d.frequency.setValueAtTime(Ji(r+f),t),d.frequency.exponentialRampToValueAtTime(Ji(e+f),t+.07)),d.connect(o)}o.connect(a),a.connect(this.leadIn)}strings(t,e,i,n=1,r=.06){let a=this.c.createBiquadFilter(),o=this.env(t,i+.12,.034*n,r,.85);a.type="lowpass",a.frequency.value=3400;for(let l of e)for(let c of[-8,8])this.osc("sawtooth",Ji(l),t,i+.12,0,c).connect(a);a.connect(o),o.connect(this.out),o.connect(this.rev)}choir(t,e,i,n=1){let r=this.env(t,i+.2,.1*n,.12,.8);for(let a of e)for(let o of[-13,4,15])this.osc("sawtooth",Ji(a),t,i+.2,0,o).connect(r);r.connect(this.choirIn)}koto(t,e,i=1){let n=this.c.createBiquadFilter(),r=this.env(t,1.1,.3*i,.002);n.type="lowpass",n.Q.value=3,n.frequency.setValueAtTime(5200,t),n.frequency.exponentialRampToValueAtTime(500,t+.35),this.osc("sawtooth",Ji(e),t,1.1).connect(n),this.osc("triangle",Ji(e+12),t,.6,0,4).connect(n),n.connect(r),r.connect(this.out),r.connect(this.rev),this.hiss(t,.015,3600,"bandpass",1.5,.2*i)}piano(t,e,i,n=1){[1,2,3,4.02].forEach((r,a)=>this.hit(this.osc(a?"sine":"triangle",Ji(e)*r,t,i/(1+a*.6)),this.env(t,i/(1+a*.6),.24*n/(1+a*1.7),.003),1))}riser(t,e,i=1){let n=this.c.createBufferSource(),r=this.c.createBiquadFilter(),a=this.c.createGain();n.buffer=this.nb,n.loop=!0,r.type="bandpass",r.Q.value=1.1,r.frequency.setValueAtTime(400,t),r.frequency.exponentialRampToValueAtTime(8500,t+e),a.gain.setValueAtTime(5e-4,t),a.gain.exponentialRampToValueAtTime(.34*i,t+e),a.gain.linearRampToValueAtTime(0,t+e+.015),n.connect(r),r.connect(a),a.connect(this.out),n.start(t),n.stop(t+e+.05)}},bd={6:[[0,.5,76],[.5,1,81,79],[1.5,.5,79],[2,.5,76],[2.5,.5,74],[3,1,76]],7:[[0,.5,74],[.5,1,79,77],[1.5,.5,76],[2,.5,74],[2.5,.5,72],[3,1,74]],8:[[0,.5,72],[.5,1,77,76],[1.5,.5,76],[2,.5,72],[2.5,.5,69],[3,.5,72],[3.5,.5,74]],9:[[0,1.5,74],[1.5,.5,76],[2,1,79],[3,1,83,81]],10:[[0,.5,81],[.5,.5,77],[1,.5,74],[1.5,1,81,79],[2.5,.5,79],[3,1,77]],11:[[0,.5,79],[.5,.5,76],[1,.5,71],[1.5,1,79,77],[2.5,.5,81],[3,1,83]],13:[[2,.5,80],[2.5,.5,83],[3,.5,86],[3.5,.5,88]],14:[[0,1,84,81],[1,.5,83],[1.5,1,81],[2.5,.5,79],[3,1,81]],15:[[0,1,83],[1,.5,81],[1.5,1,79],[2.5,.5,74],[3,1,79]],16:[[0,1,79],[1,.5,83],[1.5,1,88,86],[2.5,.5,86],[3,1,83]],17:[[0,1.5,84],[1.5,.5,83],[2,.5,81],[2.5,.5,79],[3,.9,81]],20:[[0,1,84,81],[1,.5,83],[1.5,.5,81],[2,.5,83],[2.5,1,86],[3.5,.5,88]],21:[[0,1.5,88],[1.5,.5,86],[2,1,84],[3,.5,83],[3.5,.5,84]],22:[[0,.5,81],[.5,.5,84],[1,1,89,88],[2,1,86],[3,.5,83],[3.5,.5,86]],23:[[0,4,88,86]]},Ul=[57,64,69,72],la=[53,60,65,69],lr=[55,62,67,71],Sd=[52,59,64,67],jx=[50,57,62,65],tv=[48,60,64,67],ev=[57,61,64,69,73,76],wd={4:[[4,45,Ul]],5:[[2,41,la],[2,43,lr]],6:[[4,45,Ul]],7:[[4,43,lr]],8:[[4,41,la]],9:[[4,43,lr]],10:[[4,38,jx]],11:[[4,40,Sd]],14:[[4,41,la]],15:[[4,43,lr]],16:[[4,40,Sd]],17:[[4,45,Ul]],20:[[2,41,la],[2,43,lr]],21:[[2,45,Ul],[2,48,tv]],22:[[2,41,la],[2,43,lr]]};function iv(s){let t=[],e=(i,n,r)=>t.push([i*1.5+n*.375,r]);[[0,0,69],[0,1,76],[0,1.5,77],[0,2.5,72],[0,3,71],[0,3.5,69],[1,0,65],[1,1,72],[1,1.5,76],[1,2,77],[1,3,76],[1,3.5,72],[2,0,74],[2,.5,77],[2,1,81],[2,2,83],[2,2.5,81],[2,3,77]].forEach(([i,n,r],a)=>e(i,n,o=>{s.koto(o,r,.8),a%6===0&&s.koto(o,r-12,.7)})),e(0,0,i=>{s.strings(i,[45,57,64],1.5*2,.9,.9),s.taiko(i,.7)}),e(1,0,i=>s.taiko(i,.7)),e(2,0,i=>{s.strings(i,[50,57,65],1.5,1.1,.5),s.taiko(i,.9),s.boom(i,.4)}),e(2,2,i=>s.taiko(i,.9)),e(2,3,i=>s.taiko(i,.6,96)),e(3,0,i=>{s.boom(i,.9),s.choir(i,[52,59,64,68],.375*3.2,1.1),s.riser(i,.375*3.5,.9)});for(let i=0;i<14;i++)e(3,i/4,n=>s.taiko(n,.3+i/14*.65,i%4?96:74));for(let i in wd){let n=+i,r=n>=14,a=r,o=0;for(let[l,c,h]of wd[i]){let u=o;if(r||n===5)e(n,u,f=>{s.gtr(f,c,l*.375*.98),s.strings(f,h.map(d=>d+12),l*.375,1)});else{e(n,u,f=>s.strings(f,h,l*.375,.7));for(let f=0;f<l*2;f++)e(n,u+f/2,d=>s.gtr(d,c,.375*.9,f!==0&&f!==3&&f!==6,f%2?.85:1))}for(let f=0;f<l*2;f++)e(n,u+f/2,d=>s.bass(d,c-(c>43?12:0)+(r&&f%4===3?12:0),.375*.46));o+=l}for(let l of a?[0,.5,1.5,2,2.5,3.5]:[0,1.5,2,2.5])e(n,l,c=>s.kick(c));for(let l of[1,3])e(n,l,c=>s.snare(c));for(let l=0;l<8;l++)e(n,l/2,c=>s.hat(c,l%2?.8:1.1,r&&!(l%2)));(r||n%2===0)&&e(n,0,l=>s.crash(l,r?.9:.7)),n>19&&e(n,2,l=>s.crash(l,.7))}e(4,0,i=>{s.boom(i),s.crash(i,1.2)}),e(5,0,i=>{s.boom(i,.9),s.crash(i,1.2)});for(let i of[2.5,3,3.5])e(5,i,n=>s.snare(n,.8));for(let i of[0,.75,1.5,2,2.75,3.5])e(8,i,n=>s.taiko(n,.8)),e(9,i,n=>s.taiko(n,.8));for(let i=0;i<4;i++)e(11,3+i/4,n=>s.snare(n,.5+i*.15));e(12,0,i=>{s.boom(i,1.1),s.crash(i),s.gtr(i,41,1.5*.96),s.bass(i,29,1.5*.9,1.1),s.choir(i,[53,60,65,72],1.5,1.5)}),e(13,0,i=>{s.boom(i,.9),s.gtr(i,40,1.5*.96),s.bass(i,28,1.5*.9,1.1),s.choir(i,[52,59,68,76],1.5,1.6),s.riser(i,1.5*.98)});for(let i of[12,13])e(i,0,n=>s.taiko(n)),e(i,.75,n=>s.taiko(n,.7)),e(i,1.5,n=>s.taiko(n,.8)),e(i,3,n=>s.taiko(n,.8));e(12,2,i=>s.snare(i,1.2));for(let i=0;i<12;i++)e(13,1+i/4,n=>s.snare(n,.25+i*.075));for(let i of[2,2.5,3,3.25,3.5,3.75])e(17,i,n=>s.snare(n,.7));e(18,0,i=>{s.boom(i,.8),s.crash(i,.7),s.strings(i,[53,60,67,69],1.5*1.5,.8,.4)});for(let[i,n,r]of[[18,0,72],[18,1,76],[18,2,79],[18,3,76],[19,0,79],[19,1,81],[19,2,84]])e(i,n,a=>s.piano(a,r,1.6,.9));e(18,0,i=>s.piano(i,53,2.6)),e(19,0,i=>s.piano(i,55,2.2));for(let[i,n]of[[18,1],[18,3],[19,1]])e(i,n,r=>s.kick(r,.75)),e(i,n+.4,r=>s.kick(r,.5));e(19,1,i=>s.riser(i,.375*2.2,.5)),e(20,0,i=>{s.boom(i),s.crash(i,1.2)});for(let i of[20,21,22])e(i,0,n=>s.choir(n,i===21?[57,64,72]:[53,60,69],1.5,.8));for(let i of[3,3.25,3.5,3.75])e(22,i,n=>s.snare(n,.95));e(23,0,i=>{s.boom(i,1.2),s.crash(i,1.3),s.kick(i),s.gtr(i,45,1.5*1.35),s.bass(i,33,1.5*1.3),s.strings(i,ev,1.5*1.35,1.3),s.choir(i,[57,64,69,73],1.5*1.25,1.1)});for(let i=0;i<8;i++)e(23,i/4,n=>s.taiko(n,.7-i*.07));[81,85,88,93,97,100].forEach((i,n)=>e(23,.5+n/4,r=>s.koto(r,i,.55)));for(let i in bd)for(let[n,r,a,o]of bd[i])e(+i,n,l=>s.lead(l,a,r*.375*.96,+i>=14?1.15:1,o));return t.sort((i,n)=>i[0]-n[0])}var kl=class{constructor(t,e=iv){this.b=new Uh(t),this.c=t.ctx,this.E=e(this.b),this.i=0,this.t0=this.c.currentTime+.12}get time(){return this.c.currentTime-this.t0}tick(){let t=this.time;for(;this.i<this.E.length&&this.E[this.i][0]<t+.35;){let[e,i]=this.E[this.i++];e>t-.06&&i(this.t0+Math.max(e,t))}}stop(t=.3){let e=this.b.out.gain,i=this.c.currentTime;this.i=this.E.length,e.cancelScheduledValues(i),e.setTargetAtTime(0,i,t/3),setTimeout(()=>this.b.out.disconnect(),t*1e3+400)}};var xi=s=>440*Math.pow(2,(s-69)/12),kh=class{constructor(){this.muted=!1,this.music=!0;try{this.muted=localStorage.getItem("fs-mute")==="1",this.music=localStorage.getItem("fs-music")!=="0"}catch{}this.theme="title",this.step=0}unlock(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=5,this.master.connect(i),i.connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.music?.32:0,this.mus.connect(this.master);let n=e.sampleRate*2,r=this.nb=e.createBuffer(1,n,e.sampleRate),a=r.getChannelData(0);for(let h=0;h<n;h++)a[h]=Math.random()*2-1;let o=e.createBuffer(2,e.sampleRate*1.6,e.sampleRate);for(let h=0;h<2;h++){let u=o.getChannelData(h);for(let f=0;f<u.length;f++)u[f]=(Math.random()*2-1)*Math.pow(1-f/u.length,3)}this.rev=e.createConvolver(),this.rev.buffer=o;let l=e.createGain();l.gain.value=.35,this.rev.connect(l),l.connect(this.master);let c=(h,u,f)=>{let d=e.createBufferSource();d.buffer=r,d.loop=!0;let p=e.createBiquadFilter();p.type=f,p.frequency.value=h,p.Q.value=u;let v=e.createGain();return v.gain.value=0,d.connect(p),p.connect(v),v.connect(this.sfx),d.start(),{g:v,fl:p}};this.windBed=c(420,1.6,"bandpass"),this.rainBed=c(2600,.4,"highpass"),this.next=e.currentTime+.1,e.state!=="running"&&e.resume().catch(()=>{})}setMute(t){this.muted=t;try{localStorage.setItem("fs-mute",t?"1":"0")}catch{}this.ctx&&this.master.gain.setTargetAtTime(t?0:.8,this.ctx.currentTime,.03)}setMusic(t){this.music=t,this.ctx&&this.mus.gain.cancelScheduledValues(this.ctx.currentTime);try{localStorage.setItem("fs-music",t?"1":"0")}catch{}this.ctx&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.1)}weather(t,e){if(!this.ctx)return;let i=this.ctx.currentTime;this.windBed.g.gain.setTargetAtTime(st((t-2)/14,0,.5)*.35,i,.3),this.windBed.fl.frequency.setTargetAtTime(300+t*45,i,.4),this.rainBed.g.gain.setTargetAtTime(e*.07,i,.4)}tone(t,e,i={}){let n=this.ctx;if(!n)return;let r=n.currentTime+(i.at||0),a=n.createOscillator(),o=n.createGain();a.type=i.type||"sine",a.frequency.setValueAtTime(t,r),i.to&&a.frequency.exponentialRampToValueAtTime(i.to,r+e),o.gain.setValueAtTime(1e-4,r),o.gain.linearRampToValueAtTime(i.v??.3,r+(i.a??.004)),o.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(o),o.connect(i.bus||this.sfx),i.rev&&o.connect(this.rev),a.start(r),a.stop(r+e+.02)}noise(t,e={}){let i=this.ctx;if(!i)return;let n=i.currentTime+(e.at||0),r=i.createBufferSource();r.buffer=this.nb,r.loop=!0;let a=i.createBiquadFilter();a.type=e.type||"bandpass",a.Q.value=e.q??1,a.frequency.setValueAtTime(e.f||1e3,n),e.to&&a.frequency.exponentialRampToValueAtTime(e.to,n+t);let o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(e.v??.3,n+(e.a??.003)),o.gain.exponentialRampToValueAtTime(1e-4,n+t),r.connect(a),a.connect(o),o.connect(e.bus||this.sfx),e.rev&&o.connect(this.rev),r.start(n,Math.random()),r.stop(n+t+.02)}brass(t,e,i={}){let n=this.ctx;if(!n)return;let r=n.currentTime+(i.at||0),a=n.createGain(),o=n.createBiquadFilter(),l=i.v??.12,c=i.cut??2600;o.type="lowpass",o.Q.value=1.2,o.frequency.setValueAtTime(c*.25,r),o.frequency.linearRampToValueAtTime(c,r+.05),o.frequency.exponentialRampToValueAtTime(c*.4,r+e),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(l,r+.02),a.gain.setValueAtTime(l*.85,r+e*.55),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.sfx),i.rev&&a.connect(this.rev);for(let h of[-7,7]){let u=n.createOscillator();u.type="sawtooth",u.detune.value=h,u.frequency.setValueAtTime(xi(t),r),i.bend&&u.frequency.linearRampToValueAtTime(xi(t+i.bend),r+e),u.connect(o),u.start(r),u.stop(r+e+.02)}}duck(t){if(!this.ctx||!this.music)return;let e=this.ctx.currentTime,i=this.mus.gain;i.cancelScheduledValues(e),i.setTargetAtTime(.07,e,.05),i.setTargetAtTime(.32,e+t,.35)}fanfare(t){if(!this.ctx)return;let e=(...c)=>this.brass(...c),i=(...c)=>this.tone(...c),n=(...c)=>this.noise(...c),r=(c,h,u,f)=>c.forEach((d,p)=>{i(xi(d),.5,{type:"triangle",v:f,at:h+p*u,rev:1}),i(xi(d+12),.22,{v:f*.4,at:h+p*u,rev:1})}),a=(c,h,u,f)=>c.forEach(d=>e(d,u,{at:h,v:f,rev:1})),o=(c,h)=>{i(130,.32,{to:48,v:h,at:c}),n(.05,{f:1800,v:h*.4,at:c})},l=(c,h)=>n(1.1,{f:6200,to:3800,q:.4,v:h,at:c,type:"highpass"});if(this.duck([.9,1,1.7,2.1,3][t]),t===0){e(62,.17,{v:.09,cut:1300}),e(61,.17,{v:.09,cut:1200,at:.2}),e(60,.5,{v:.1,cut:1100,at:.4,bend:-1.6}),i(320,.16,{type:"triangle",to:640,v:.12,at:.98});return}if(t===1){a([67,71],0,.14,.06),a([67,72,76],.16,.6,.06),r([84,88,91],.18,.07,.12);return}o(0,.4),[67,67,67].forEach((c,h)=>a([c,c+5],h*.1,.1,.07)),a([72,76,79],.32,t>2?.42:.85,.075),o(.32,.5),l(.32,.05+t*.02),r([84,88,91,96],.36,.06,.12),t>2&&(a([74,77,81],.74,.2,.075),a([76,79,84],.96,t>3?.5:1,.085),o(.96,.5),r([88,91,96,100,103],1,.055,.12)),t>3&&(a([77,81,84],1.46,.22,.08),a([79,83,86],1.7,.22,.08),a([72,79,84,88],1.94,1.3,.085),e(48,1.3,{at:1.94,v:.12}),o(1.94,.6),o(2.12,.35),l(1.94,.14),r([84,88,91,96,100,103,108],1.98,.06,.12))}play(t,e=1){if(!this.ctx)return;let i=(...a)=>this.tone(...a),n=(...a)=>this.noise(...a),r=.95+Math.random()*.1;switch(t){case"hit":n(.05,{f:3800*r,q:.8,v:.8*e}),i(1650*r,.09,{type:"triangle",to:700,v:.5*e}),i(210,.14,{to:70,v:.6*e}),n(.35,{f:2400,to:500,v:.12*e,at:.03,rev:1});break;case"spirit":i(120,.7,{type:"sawtooth",to:40,v:.4}),n(.9,{f:600,to:5200,v:.35,rev:1});for(let a of[64,71,76,83])i(xi(a),.9,{type:"triangle",v:.14,rev:1});break;case"putt":i(950*r,.06,{type:"triangle",to:520,v:.45}),n(.03,{f:2600,v:.3});break;case"whoosh":n(.32,{f:500,to:2600,q:1.4,v:.4,a:.12});break;case"gale":n(1.5,{f:240,to:1500,q:2.2,v:.6,a:.45,rev:1}),n(1.1,{f:900,to:400,q:3,v:.25,a:.5,at:.3});break;case"bounce":i(230*r,.09,{to:110,v:.35*e}),n(.05,{f:900,v:.2*e});break;case"sand":n(.28,{f:1500,to:420,q:.6,v:.6}),i(110,.18,{to:45,v:.5});break;case"splash":n(.55,{f:1800,to:380,q:.6,v:.65,rev:1});for(let a=0;a<6;a++)i(500+Math.random()*900,.09,{to:1500,v:.1,at:.12+a*.07});break;case"tree":for(let a=0;a<4;a++)n(.09,{f:2400+Math.random()*2200,v:.3,at:a*.045});i(320,.07,{type:"square",to:150,v:.12});break;case"pin":i(1900,.5,{type:"triangle",v:.3,rev:1}),i(2850,.35,{v:.15,rev:1});break;case"cup":[0,.085,.155,.21,.255,.29].forEach((a,o)=>{let l=1-o*.14,c=(o%2?1720:2080)*r;i(c,.09,{type:"triangle",v:.24*l,at:a}),i(c*1.52,.05,{type:"square",v:.045*l,at:a}),n(.02,{f:3400,q:1.6,v:.34*l,at:a}),i(520-o*30,.05,{type:"triangle",v:.16*l,at:a})}),i(190,.2,{to:88,v:.5,at:.33}),e>1&&i(96,.5,{to:34,v:.16*e});break;case"lip":i(1300,.09,{type:"triangle",v:.3}),i(880,.14,{type:"triangle",v:.25,at:.08});break;case"tick":i(1100,.035,{type:"square",v:.07});break;case"tap":i(720,.06,{type:"triangle",to:1050,v:.2});break;case"lock":i(880,.08,{type:"square",v:.13}),i(1320,.1,{type:"square",v:.1,at:.04});break;case"perfect":[76,83,88].forEach((a,o)=>i(xi(a),.4,{type:"triangle",v:.2,at:o*.05,rev:1}));break;case"power":[60,64,67,72,76,79,84].forEach((a,o)=>i(xi(a),.45,{type:"sawtooth",v:.055,at:o*.035,rev:1})),i(70,.6,{type:"sawtooth",to:280,v:.2});break;case"bloom":i(55,.9,{type:"sawtooth",to:95,v:.4}),n(.9,{f:180,to:700,q:.8,v:.5,a:.25});break;case"grow":for(let a=0;a<8;a++)i(180+a*75,.16,{type:"triangle",to:260+a*110,v:.13,at:a*.055});n(.7,{f:2600,to:4200,v:.16,a:.3});break;case"warp":i(150,1.1,{to:420,v:.35,a:.2}),i(156,1.1,{to:400,v:.3,a:.2,type:"triangle"});break;case"thunder":n(.12,{f:3200,q:.5,v:.8}),n(1.8,{f:260,to:60,q:.6,v:.9,a:.04,rev:1,type:"lowpass"});break;case"cheer":n(1.9,{f:1150,to:1500,q:.7,v:.32*e,a:.35,rev:1});for(let a=0;a<14;a++)i(420+Math.random()*520,.35,{type:"sawtooth",to:600+Math.random()*400,v:.018*e,at:.1+Math.random()*.8,rev:1});for(let a=0;a<22;a++)n(.03,{f:1500+Math.random()*900,v:.13*e,at:.2+Math.random()*1.6});break;case"gasp":n(.75,{f:700,to:1700,q:1.6,v:.32,a:.3,rev:1});for(let a=0;a<6;a++)i(330+a*35,.7,{type:"sawtooth",to:240+a*22,v:.02,a:.15,at:.2});break;case"win":[67,72,76,79,84].forEach((a,o)=>{i(xi(a),.55,{type:"square",v:.07,at:o*.1,rev:1}),i(xi(a-12),.55,{type:"triangle",v:.16,at:o*.1})});break;case"lose":[67,63,60,55].forEach((a,o)=>i(xi(a),.6,{type:"triangle",v:.2,at:o*.17,rev:1}));break;case"break":n(.5,{f:5200,to:1500,q:.8,v:.55,rev:1});for(let a=0;a<9;a++)i(1800+Math.random()*2600,.25,{type:"triangle",v:.1,at:Math.random()*.25,rev:1});i(90,.8,{to:32,v:.6});break;case"deny":i(200,.12,{type:"square",v:.1}),i(150,.16,{type:"square",v:.1,at:.09});break}}opening(t){return this.endOpening(.05),this.ctx&&(this.song=new kl(this,t)),this.song}endOpening(t){this.song&&(this.song.stop(t),this.song=null,this.next=this.ctx.currentTime+(t||0)+.1,this.step=0)}tick(){if(this.song)return this.song.tick();let t=this.ctx;if(!t||!this.music||this.muted||t.state!=="running"){t&&(this.next=Math.max(this.next||0,t.currentTime+.05));return}let e={title:[92,[57,60,62,64,67,69,72,74,76],[45,41,48,43],"triangle"],sakura:[100,[62,64,67,69,71,74,76,79,81],[50,47,43,45],"triangle"],cliff:[112,[57,58,62,64,65,69,70,74,76],[45,46,41,38],"triangle"],neon:[122,[57,60,62,63,67,69,72,75,79],[45,45,41,43],"square"]}[this.theme],[i,n,r,a]=e,o=60/i/2;for(;this.next<t.currentTime+.25;){let l=Math.max(0,this.next-t.currentTime),c=this.step++,h=Math.floor(c/8)%4,u=c%8,f=this.mus,d=v=>{let m=Math.sin(v*127.1+this.theme.length*31)*43758.5;return m-Math.floor(m)},p=Math.floor(c/32)%4*32+c%16;if(d(p)<(u%2?.34:.66)){let v=n[Math.floor(d(p+77)*n.length)];this.tone(xi(v),.7,{type:a,v:a==="square"?.09:.26,at:l,bus:f,rev:1}),a==="triangle"&&this.tone(xi(v+12),.25,{v:.08,at:l,bus:f})}if((u===0||u===5||this.theme==="neon"&&u%2===0)&&this.tone(xi(r[h]),.42,{type:this.theme==="neon"?"sawtooth":"triangle",v:this.theme==="neon"?.14:.32,at:l,bus:f}),this.theme!=="title"&&((u===0||u===4&&this.theme==="neon")&&this.tone(120,.14,{to:45,v:.42,at:l,bus:f}),u===4&&this.noise(.09,{f:1900,v:.18,at:l,bus:f}),u%2&&this.noise(.03,{f:7e3,v:.07,at:l,bus:f,type:"highpass"})),u===0)for(let v of[0,7,12,15+(this.theme==="sakura"?1:0)])this.tone(xi(r[h]+12+v),o*8,{v:.05,a:.3,at:l,bus:f,rev:1});this.next+=o}}},K=new kh;var bs=(s=0,t=0,e=0)=>new D(s,t,e);var Fh=s=>{let t=document.createElement("template");return t.innerHTML=s.trim(),t.content.firstElementChild},nv="#1d1233",sv='"OpKanji","Hiragino Sans","Noto Sans CJK JP",sans-serif',rv={"Gale Shift":"\u7A81\u98A8","Bunker Bloom":"\u7802\u6F20",Tempest:"\u66B4\u98A8\u96E8","Green Warp":"\u5927\u50BE\u659C",Overgrowth:"\u6A39\u6D77"},Ms={hana:{first:"Hana",last:"Kazemori",tag:"Light feet, loud heart",kanji:"\u98A8",jp:"\u98A8\u68EE",mode:0,bg:["#ff4f8b","#ff7fb2","#ffe14f"],pose:"shoulder",mood:"calm"},daichi:{first:"Daichi",last:"Homura",tag:"Big swing, good manners",kanji:"\u7114",jp:"\u7114\u5927\u5730",mode:1,bg:["#ff8a1e","#ffc83d","#e23b35"],pose:"fist",mood:"focus"},spirit:{first:"Shibahime",last:"The Course itself",tag:"You are standing on her",kanji:"\u9B42",jp:"\u829D\u59EB",mode:3,bg:["#12331f","#1f7a4a","#7be08a"]}};function av(){let s=new fe({depthTest:!1,depthWrite:!1,uniforms:{uT:{value:0},uAsp:{value:1},uMode:{value:0},uA:{value:ae("#fff")},uB:{value:ae("#fff")},uC:{value:ae("#fff")},uI:{value:ae(nv)},uTex:{value:null},uTp:{value:new re(0,0,1,0)}},vertexShader:"varying vec2 q; void main(){ q=position.xy; gl_Position=vec4(position.xy,1.,1.); }",fragmentShader:`uniform float uT,uAsp,uMode;uniform vec3 uA,uB,uC,uI;uniform sampler2D uTex;uniform vec4 uTp;varying vec2 q;
      float h(float n){return fract(sin(n*127.1)*43758.5);}
      float st(float e,float x){float f=fwidth(x)*.75+1e-5;return smoothstep(e-f,e+f,x);}
      void main(){ vec2 p=q*vec2(uAsp,1.); vec3 c; float a,r;
      if(uMode<.5){ float v=(p.y+.3*sin(p.x*1.4-uT*3.)+.1*sin(p.x*3.7+uT*4.)-p.x*.3)*2.6-uT*.8,f=fract(v); c=mix(uA,uB,step(.5,fract(v*.5))); c=mix(c,vec3(1.),st(.1,f)*(1.-st(.16,f))); c=mix(uI,c,st(.03,f)); }
      else if(uMode<1.5){ vec2 o=p-vec2(0.,-1.25); a=atan(o.x,o.y); r=length(o); c=mix(uA,uB,st(.25,abs(fract(a*3.2+uT*.1)-.5))); for(int i=0;i<2;i++){ float R=fract(uT*.9+float(i)*.5)*3.6,z=(abs(fract(a*5.+float(i)*.5)-.5)-.25)*.45,w=.1*(1.3-R*.25); c=mix(c,uI,1.-st(w+.035,abs(r-R-z))); c=mix(c,uC,1.-st(w,abs(r-R-z))); } }
      else if(uMode<2.5){ float d=(p.y+p.x*.42)*5.5,w=floor(d),f=fract(p.x*.16+uT*(.8+1.7*h(w))+h(w+9.)); c=mix(uA,uB,step(.5,h(w*3.1))); c=mix(c,uC,step(f,.34*h(w+4.))*step(.35,h(w+2.))); c=mix(uI,c,st(.05,fract(d))); }
      else if(uMode<3.5){ p.y+=.1; a=atan(p.y,p.x); r=length(p); float k=fract((r+.07*sin(a*9.+uT*5.)+.05*sin(a*16.-uT*7.))*1.5-uT*1.3); c=mix(uA,uB,step(.52,k)); c=mix(c,uC,step(.9,k)); p.y-=.1; }
      else { a=atan(p.y,p.x)*14.; r=length(p*vec2(.72,1.)); float i=floor(a),n=h(i+floor(uT*8.)*31.); c=mix(uA,uI,step((.42+.75*n)+abs(fract(a)-.5)*1.9,r)); }
      if(uMode<3.5){ vec2 g=mat2(.88,-.47,.47,.88)*p*17.; c=mix(c,c*vec3(.72,.62,.82),step(length(fract(g)-.5),.52*smoothstep(.35,-1.1,p.y))); }
      vec2 t=(p-uTp.xy)/uTp.z+.5; if(uTp.w>0.&&min(t.x,t.y)>0.&&max(t.x,t.y)<1.){ vec4 k=texture2D(uTex,t); c=mix(c,mix(uI,vec3(1.),k.r),k.a*uTp.w); }
      gl_FragColor=vec4(c,1.); }`}),t=new qt(new ai(2,2),s);return t.frustumCulled=!1,t.renderOrder=-20,t.visible=!1,t}function ov(){let s=new fe({transparent:!0,depthWrite:!1,uniforms:{uT:{value:0},uP:{value:0},uA:{value:ae("#fff")},uB:{value:ae("#fff")}},vertexShader:"varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float uT,uP;uniform vec3 uA,uB;varying vec2 q;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
      void main(){ float t=floor(uT*12.)/12.; vec2 p=vec2((q.x-.5)*2.,q.y); float x=p.x+(n(vec2(p.x*2.,p.y*3.-t*6.))-.5)*.3*p.y;
      float s=abs(fract(x*3.1+floor(t*4.)*.37)-.5)*2., s2=abs(fract(x*5.3-t*.9)-.5)*2., top=(.98-x*x*1.15)*(.52+.3*s*s+.18*s2)*uP, d=min(top-p.y,(.74*uP-abs(x)+.18*p.y)*.8)/.34; d*=smoothstep(0.,.04,p.y);
      if(d<.02)discard; vec3 c=d<.2?uB:d<.6?uA:mix(uA,vec3(1.),.75); gl_FragColor=vec4(c,d<.2?.95:d<.6?.85:.55); }`}),t=new qt(new ai(1,1).translate(0,.5,0),s);return t.visible=!1,t.renderOrder=-5,t}var lv=s=>Cn(512,512,t=>{t.font=`900 400px ${sv}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=46,t.strokeStyle="#000",t.strokeText(s,256,270),t.fillStyle="#fff",t.fillText(s,256,270)}),cv=s=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(Cn(1024,1075,(n,r,a)=>n.drawImage(i,0,0,r,a))),i.onerror=e,i.src="data:image/svg+xml,"+encodeURIComponent(s.replace("<svg ",'<svg width="1024" height="1075" '))}),Td=(s="")=>{let t=0,e=i=>`<span>${[...i].map(n=>`<i style="--i:${t++}">${n}</i>`).join("")}</span>`;return`<div class="op-logo ${s}" role="img" aria-label="Fairway Spirits"><div class="bang">${e("FAIRWAY")}${e("SPIRITS")}</div>${s?'<p class="bang"><em>Play as the golfer</em> <em>or play as the course</em></p>':""}</div>`},Oh=(s,t,e,i="")=>`<div class="op-face ${i} pt ${s} ${s==="spirit"?e:""}">${Qe(s,t,e)}</div>`,Ol=class{constructor(t,e,i=uv){this.show=i,this.end_=i.bars*4*i.beat,this.G=t,this.done=e,this.t=0,this.on=!1,this.sets={},this.live=[],this.cues=[],this.c={p:bs(),l:bs(0,0,-1),f:45,r:0},this.punch=0,this.calm=t.soft(),this.root=Fh('<div id="op"><i class="op-light"></i><div class="op-stage"></div><i class="op-bar"></i><i class="op-bar b"></i><button class="btn op-skip" data-op="skip">Skip</button></div>'),this.stage=this.root.querySelector(".op-stage"),this.root.style.setProperty("--bt",i.beat+"s"),this.root.querySelector("[data-op=skip]").addEventListener("click",()=>this.end()),this.key=n=>{["Escape","Enter"," "].includes(n.key)&&!n.repeat&&this.on&&this.t>.4&&(n.preventDefault(),this.end())},addEventListener("keydown",this.key)}gate(){let t=this.g=Fh('<div class="op-gate"><b class="k" aria-hidden="true">\u958B\u5E55</b><div class="sun" aria-hidden="true"></div><div class="bang ti">Fairway <span>Spirits</span></div><button class="btn pri bang" data-op="play">Tap to start</button><button class="lk" data-op="menu">Skip the opening</button></div>');this.G.ui.root.append(t),t.querySelector("[data-op=play]").addEventListener("click",()=>{K.unlock(),K.play("power"),t.classList.add("go"),this.play()}),t.querySelector("[data-op=menu]").addEventListener("click",()=>{K.unlock(),this.end()}),t.querySelector("[data-op=play]").focus({preventScroll:!0}),this.load()}load(){return this.loading||(this.loading=this.build().catch(t=>{console.error(t),this.broken=!0}))}async build(){let t=this.G,e=t.scene,i=()=>new Promise(r=>setTimeout(r,40));(t.hi!==0||!t.HS)&&t.loadHole(0),this.sets.sakura={W:t.W,HS:t.HS};try{await document.fonts.load("900 40px OpKanji","\u98A8\u7114\u5D50\u9B42\u7A81\u30B4")}catch{}for(let r of[1,2]){if(await i(),this.dead)return;let a=new vs(Oi[r]),o=new or(a);o.group.visible=!1,e.add(o.group),this.sets[Oi[r].id]={W:a,HS:o}}if(await i(),this.dead)return;this.bd=av(),e.add(this.bd),this.glyphs={};for(let r in Ms)this.glyphs[r]=lv(Ms[r].kanji);this.fire=ov(),e.add(this.fire),this.bolt=new Rn(40,{color:"#ffffff",color2:"#8fd0ff",w:9,order:6}),e.add(this.bolt.mesh);let n={};for(let r of["sakura","storm","neon"])n[r]=await cv(Qe("spirit","power",r));if(this.pics=n,this.dead)return this.scrap();this.giant=new qt(new ai(1,1.05).translate(0,.525,0),new fe({transparent:!0,depthWrite:!1,uniforms:{uTex:{value:n.sakura},uTint:{value:ae("#fff")},uMix:{value:.3},uA:{value:0},uTime:Ht.uTime},vertexShader:"varying vec2 q; void main(){ q=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D uTex;uniform vec3 uTint;uniform float uMix,uA,uTime;varying vec2 q; void main(){ vec2 p=q+vec2(sin(q.y*22.+uTime*3.)*.004*(1.2-q.y),0.); vec4 t=texture2D(uTex,p); float a=t.a*uA*smoothstep(.0,.3,q.y); if(a<.01)discard; gl_FragColor=vec4(mix(t.rgb,uTint,uMix*(1.15-q.y*.6)),a); }"})),this.giant.visible=!1,this.giant.renderOrder=-5,e.add(this.giant),this.shades=[],this.skins=[];for(let r in t.golfers)t.golfers[r].root.traverse(a=>{let o=a.material&&a.material.uniforms;o&&o.uG&&this.shades.push(a),o&&o.uHit&&this.skins.push(o.uHit)});for(let r of["neon","cliff","sakura"]){if(await i(),this.dead)return this.scrap();this.use(r);let a=this.H(0,0);for(let o in t.golfers)this.stand(o,0,0,0);this.giant.visible=this.bolt.mesh.visible=this.fire.visible=!0,this.look([0,a+2,9],[0,a+1,-40],60),t.P.impact(0,a,0),this.draw(),this.card("hana"),this.draw()}this.strikeSet()}async play(){if(this.G.ui.root.append(this.root),await this.load(),!this.dead){if(this.broken)return this.end();if(this.g){let t=this.g;this.g=null,t.classList.add("off"),setTimeout(()=>t.remove(),500)}K.weather(0,0),this.song=K.opening(this.show.score),this.on=!0,this.t=0,this.n=0,this.shots=this.show.shots.map(([t,e,i,n])=>({t:(t*4+e)*this.show.beat,set:i,f:n})),this.root.classList.add("on"),this.advance(0)}}end(){this.dead||(this.dead=!0,this.on=!1,removeEventListener("keydown",this.key),K.endOpening(.4),this.root.remove(),this.g&&this.g.remove(),this.sets.sakura&&this.bd&&this.scrap(),this.done())}scrap(){let t=this.G;this.giant&&(this.strikeSet(),this.use("sakura")),t.scene.remove(this.bd,this.fire,this.bolt.mesh,...this.giant?[this.giant]:[]);for(let n of[this.bd,this.fire,this.bolt.mesh,this.giant])n&&(n.geometry.dispose(),n.material.dispose());for(let n of[this.glyphs,this.pics])for(let r in n)n[r].dispose();for(let n of["cliff","neon"])this.sets[n]&&this.sets[n].HS.dispose();let{W:e,HS:i}=this.sets.sakura;for(let n of e.bunkers)n.target=0,n.grow=.001;e.update(.05),e.wind={...e.baseWind},e.rain=0,i.syncTerrain(),i.tu.uBurst.value.w=0,i.glow.visible=!1,i.glowT=null,ia(i.th),t.P.theme("sakura"),t.P.p=[],t.trail.set([]),t.lineGoal=t.lineK=0,t.trauma=0,t.r.domElement.className=""}use(t){for(let r in this.sets)this.sets[r].HS.group.visible=r===t;let{W:e,HS:i}=this.sets[t],n=this.G;(n.W!==e||Ht.uFogN.value!==i.th.fogNear)&&(n.W=e,n.HS=i,ia(i.th),n.P.theme(t),n.P.p=[]),this.id=t,e.wind={...e.baseWind},e.gust=null,e.rain=e.hole.rainy||0}strikeSet(){let t=this.G;for(let e in t.golfers){let i=t.golfers[e];i.root.visible=!1,i.pose.swing=0,i.react(null),i.reactW=0}for(let e of this.skins)e.value=0;for(let e of this.shades)e.visible=!0;this.bd.visible=this.giant.visible=this.bolt.mesh.visible=this.fire.visible=!1,this.power=null,this.held=0,t.trail.set([]),this.tr=[],t.ballMesh.visible=t.ballSh.visible=!1,this.ball=null,t.lineGoal=0,t.lineInk=0,this.tint(""),this.wind=null,this.rain=null,this.dry=this.nopole=!1,this.beat=1,Ht.uFlash.value=0,this.flashT=0}H(t,e){let i=this.G.W.T;return Math.max(i.height(t,e),i.level)}look(t,e,i=45,n=0){let r=this.c;r.p.set(...t),r.l.set(...e),r.f=i,r.r=n}get tall(){return this.G.tall}cue(t,e){this.cues.push([this.T0+t,e])}put(t,e){let i=Fh(t);return this.stage.append(i),this.live.push([Math.min(this.t+e,this.T1)-.001,i]),i}flash(t="#fff",e){this.calm||this.put(`<i class="op-flash" style="background:${t};--o:${e?.45:.9}"></i>`,.4)}cap(t,e){this.put(`<p class="op-cap" style="--d:${e}s">${t}</p>`,e)}kana(t,e,i,n){this.put(`<b class="op-kana" style="left:${e}%;top:${i}%;--c:${n}">${t}</b>`,.9)}tint(t){this.G.r.domElement.className=t}shake(t){this.calm||(this.G.trauma=Math.max(this.G.trauma,t))}stand(t,e,i,n,r={}){let a=this.G.golfers[t],o={x:0,z:0};return this.G.W.T.grad(e,i,o),a.setClub(r.club||"driver"),a.setMood(r.mood||"calm"),a.react(r.react||null),a.reactW=r.react?1:0,a.pose.swing=r.swing||0,a.place(e,this.H(e,i),i,Math.PI/2-n,bs(-o.x,1,-o.z).normalize()),a.blinkT=1.6,a.root.visible=!0,a}address(t,e,i,n={}){let r=this.stand(t,e,i,0,n),a=r.ballZ();return r.place(e-a,this.H(e-a,i),i,0,bs(0,1,0)),this.spot(e,this.H(e,i),i),r}spot(t,e,i){this.ball={x:t,y:e,z:i}}swing(t,e,i,n=.7){let r=e-i;t.pose.swing=r<-.15?-Xn(st((r+.15+n)/(n*.75))):r<0?-(1-((r+.15)/.15)**2):Ye(st(r/.45))}strike(t,e,i,n=1){let r=this.G,a=this.H(t,e)+.06;r.P.impact(t,a,e,i,n),r.P.dust(t,a,e,1.4),K.play("hit",.8),this.shake(.55),r.lineK=1}shockwave(t,e,i,n){let r=this.G.HS.tu;r.uBurst.value.set(t,e,Ht.uTime.value,i),r.uBurstC.value.set(n)}bloom(t,e){let i=this.H(t,e);this.G.W.bloom(t,e,7),this.G.P.sand(t,i,e,3),this.G.P.sand(t+2,i,e+1,2.2),K.play("bloom")}lightning(t,e,i=130){let n=[],r=this.H(t,e),a=0,o=0;for(let l=0;l<=18;l++){let c=l/18;n.push(t+a,Y(i,r,c),e+o),a=(a+(Math.random()-.5)*16)*(1-c*.4),o=(o+(Math.random()-.5)*6)*(1-c*.4)}this.bolt.set(n),this.flashT=this.calm?.1:.34,K.play("thunder")}card(t,e={}){let i=Ms[t],n=this.bd.material.uniforms,r=this.tall;this.G.HS.group.visible=!1,this.bd.visible=!0;for(let c of this.shades)c.visible=!1;let[a,o,l]=e.bg||i.bg;n.uMode.value=e.mode??i.mode,n.uA.value.set(a),n.uB.value.set(o),n.uC.value.set(l),n.uTex.value=this.glyphs[t],n.uTp.value.set(...e.kanji===!1?[0,0,1,0]:r?[.02,.42,1.1,.95]:[(e.right?1:-1)*-(e.kx??.62),.14,1.75,.95])}uncard(){this.G.HS.group.visible=!0,this.bd.visible=!1;for(let t of this.shades)t.visible=!0;for(let t of this.skins)t.value=0}impact(t,e=.11){if(this.calm)return;let i=this.t-this.T0;this.card("hana",{mode:4,bg:["#fff","#fff","#fff"],kanji:!1}),this.cue(i+.06,()=>{this.card("hana",{mode:4,bg:[t,t,t],kanji:!1});for(let n of this.skins)n.value=1}),this.cue(i+e+.06,()=>this.uncard())}name(t,e,i){let n=Ms[t];this.put(`<div class="op-name ${e?"r":""} ${t}" style="--c:${n.bg[0]};--d:${i}s"><small>${n.tag}</small><b class="bang">${n.first}</b><b class="bang s">${n.last}</b><i>${n.jp}</i></div>`,i)}callMove(t,e,i=.375*2,n=rv[t]){this.brush(n,e,"#a6f57c",i),this.put(`<div class="op-name mv ${e?"r":""}" style="--d:${i}s"><small>The Course plays</small><b class="bang">${t}!</b></div>`,i)}aura(t,e,i,n,r){let a=this.fire.material.uniforms;a.uA.value.set(e),a.uB.value.set(i),this.power={g:t,t0:n,t1:r},this.fire.visible=!0}eyes(t,e,i,n){let r=Ms[t];K.play("lock"),this.put(`<div class="op-cut ${n?"low":""}" style="--c:${r.bg[0]};--e:${r.bg[1]};--d:${e}s"><i></i>${Qe(t,"angry")}</div>`,e),i&&this.cap(i,e)}brush(t,e,i,n=.375*2){this.put(`<b class="op-brush ${e?"l":""}" style="--c:${i};--d:${n}s" aria-hidden="true">${[...t].map((r,a)=>`<i style="--i:${a}">${r}</i>`).join("")}</b>`,n)}shout(t,e,i,n){this.put(`<div class="op-name mv ${n?"r":""}" style="--d:${.375*2}s;color:${i}"><b class="bang">${t}!!</b></div>`,.375*2),this.brush(e,n,i)}sfx(t,e,i,n){n.forEach(([r,a,o=1],l)=>this.cue(l*.09,()=>this.put(`<b class="op-sfx" style="left:${r}%;top:${a}%;--z:${o};--c:${e}" aria-hidden="true">${t}</b>`,i-l*.09)))}wipe(t){this.calm||this.put(`<div class="op-wipe" style="--c:${t}"><i></i><i></i><i></i></div>`,.34)}portrait3d(t,e,i={}){let n=Ms[t],r=this.H(0,0),a=e?1:-1,o=this.tall;this.card(t,{right:!e,kx:.16});let l=this.stand(t,0,0,i.yaw??-a*.3,{react:n.pose,mood:n.mood});this.name(t,!e,i.d||1.5),this.beat=1.6;let c=l.size;return(h,u)=>{let f=Ye(st(u/.28)),d=Y(9,3.7,f)-u*.28,p=o?0:-a*d*.27;this.look([p*.55+a*.5*(1-f),r+Y(.2,.62,f),d*(o?1.15:1)],[p,r+(o?.72:1.03)*c,0],40,a*(.07-u*.03))}}update(t){if(!this.on)return;let e=this.t,i=this.song,n=e+t;if(i&&K.ctx.state==="running"&&!this.G.manual){let a=i.time;n=Math.abs(a-e)>.12?a:n+(a-n)*.12}this.t=Math.max(e,n);let r=this.t-e;if(this.t>=this.end_)return this.end();this.advance(r)}advance(t){let e=this.shots,i=this.t,n=null;for(;this.n<e.length&&e[this.n].t<=i+1e-6;)n=e[this.n++];this.live=this.live.filter(([a,o])=>a>i?!0:(o.remove(),!1)),n&&(this.cues=[],this.strikeSet(),this.use(n.set||this.id),this.T0=n.t,this.T1=this.n<e.length?e[this.n].t:this.end_,this.move=n.f.call(this,this.G)||(()=>{}));let r=this.cues.filter(a=>a[0]<=i);this.cues=this.cues.filter(a=>a[0]>i);for(let a of r)a[1]();this.shoot(i-this.T0,t)}shoot(t,e){let i=this.G,n=i.W;if(i.trauma=Math.max(0,i.trauma-e*1.5),n.update(e),this.wind&&(n.wind={...this.wind}),this.rain!=null&&(n.rain=this.rain),this.move(st(t/(this.T1-this.T0)),t,e),this.held+=e,this.held>=1/12||t<=e){for(let a in i.golfers)i.golfers[a].root.visible&&i.golfers[a].update(t<=e?e:this.held);this.held=0}this.burn(t),this.flashT>0?(this.flashT-=e,this.bolt.mesh.visible=this.flashT>0,Ht.uFlash.value=this.calm?0:Math.max(0,this.flashT)*.9):(this.bolt.mesh.visible=!1,Ht.uFlash.value=0);let r=this.ball;i.ballMesh.visible=!!r,r&&r.fly&&(this.tr.push(r.x,r.y,r.z),this.tr.length>270&&this.tr.splice(0,3),i.trail.set(this.tr)),i.P.update(e,i.cam,n.wind),this.dry&&(i.P.amb.rain.m.visible=!1)}burn(t){let e=this.power,i=this.fire;if(!e)return;let n=e.g.root.position,r=this.c.p,a=e.g.size||1,o=t<e.t1?.35+.75*Zt(e.t0,e.t1,t):1.25*Math.exp(-(t-e.t1)*2.2),l=n.x-r.x,c=n.z-r.z,h=Math.hypot(l,c)||1;i.visible=o>.12&&!this.bd.visible,i.material.uniforms.uP.value=o,i.material.uniforms.uT.value=this.t,i.position.set(n.x+l/h*.7,n.y-.15,n.z+c/h*.7),i.scale.set(3.3*a,3.1*a,1),i.rotation.set(0,Math.atan2(-l,-c),0)}draw(){let t=this.G,e=t.cam,i=this.c,n=t.trauma**2,r=this.t*30,a=this.on&&!this.calm?.035*this.beat*Math.exp(-(this.t/this.show.beat%1)*5)*(this.t>this.show.beat*16?1:0):0;e.position.copy(i.p),this.bd.visible||(e.position.y=Math.max(e.position.y,this.H(i.p.x,i.p.z)+.12));let o=Math.tan(i.f*Math.PI/360)*(1-a)*(this.tall?1.42:1);e.fov=Math.atan(o)*360/Math.PI,e.up.set(0,1,0),e.lookAt(i.l),e.rotateZ(i.r+.06*n*Math.sin(r*1.1)),e.rotateX(.02*n*Math.sin(r*2.3)),e.rotateY(.02*n*Math.sin(r*1.7)),e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),Ht.uPx.value=2*o/t.H2;let l=this.ball;if(l){let c=e.position.distanceTo(l),h=l.r||Math.max(.06,c*Ht.uPx.value*6);t.ballMesh.scale.setScalar(h),t.ballMesh.position.set(l.x,l.y+h*.95,l.z)}this.bd.material.uniforms.uT.value=this.t,this.bd.material.uniforms.uAsp.value=t.W2/t.H2,t.HS.beacon.material.uniforms.uA.value=0,t.HS.pole.scale.setScalar(1),t.HS.pole.visible=!this.nopole,t.HS.update(this.t+100,e),t.r.render(t.scene,e),t.speedLines()}render(){this.on&&this.draw()}},Fl=(s,t,e,i,n,r,a)=>{let o=s.giant,l=o.material.uniforms;return o.visible=!0,o.position.set(t,s.H(t,e)-i*.2,e),o.scale.setScalar(i),o.rotation.set(0,0,0),l.uTex.value=s.pics[n],l.uTint.value.set(r),l.uMix.value=a,l.uA.value=0,(c,h=0)=>{l.uA.value=c,o.position.y=s.H(t,e)-i*.2+h,o.lookAt(s.c.p.x,o.position.y,s.c.p.z)}},hv=[[0,0,"sakura",function(){return this.root.classList.add("wide"),this.cue(.35,()=>this.cap("They say you never play the other golfer.",2.6)),this.beat=0,s=>{let t=Y(-44,-84,Xn(s*.94+.03));this.look([Math.sin(s*2.4)*1.1,this.H(0,t)+Y(1.1,2.6,s),t],[0,this.H(0,-120)+Y(4.5,9,s),-190],Y(44,56,s),.02*Math.sin(s*5))}}],[2,0,"sakura",function(){this.address("hana",0,0,{mood:"focus"}),this.ball.r=.055,this.ball.z=-.1;let s=this.H(0,0);return this.cue(.1,()=>this.cap("You play the course.",1.35)),t=>this.look([Y(.95,.72,t),s+.2,Y(.95,.62,t)],[-.12,s+.17,-.05],34,.05)}],[3,0,"sakura",function(s){this.card("spirit",{kanji:!1}),this.put(`<div class="op-eyes">${Qe("spirit","power","sakura")}</div>`,.375*2),this.cue(.18,()=>this.cap("And the course is awake.",.62)),K.play("thunder"),this.shake(.5),s.lineGoal=0}],[3,2,"sakura",function(s){let t=this.address("hana",0,0,{mood:"angry"}),e=this.H(0,0);return this.wind={x:9,z:-4},this.aura(t,"#ff7fb2","#ff2f78",0,.375*2),s.lineGoal=.7,this.cue(.375*1.3,()=>K.play("whoosh")),(i,n)=>{this.swing(t,n,.375*2,.62),this.look([Y(1.9,1.35,i),e+Y(.5,.3,i),Y(-1.7,-1.2,i)],[-.72,e+1.12,0],44,Y(.04,.16,i))}}],[4,0,"sakura",function(s){let t=this.address("hana",0,0,{mood:"angry"}),e=this.H(0,0);return this.root.classList.remove("wide"),this.impact("#ff4f8b",.13),this.strike(0,0,"#ff4f8b",1.8),K.play("spirit"),this.cue(.2,()=>{this.flash(),this.kana("\u30AB\u30AD\u30FC\u30F3",62,14,"#ffd83d")}),s.trail.mat.uniforms.uCol2.value.set("#ff4f8b"),s.trail.mat.uniforms.uW.value=14,s.lineGoal=.75,this.ball.fly=1,(i,n)=>{this.swing(t,n*.75,0);let r=Math.max(0,n-.13),a=r*5.5+qf(st((r-.35)/1))*70;Object.assign(this.ball,{x:-a*.02,y:e+.05+a*.16,z:-a}),this.look([.95,e+.32,-2.9-r*.35],[Y(-.5,-.25,i),e+1.05+Zt(.4,1.1,r)*.5,0],52,-.1+i*.06)}}],[5,0,"sakura",function(s){this.put(Td(),1.5),this.flash("#fff",1),this.shake(.8),K.play("hit"),s.trail.mat.uniforms.uW.value=12,s.lineGoal=.45;let t=i=>bs(Y(0,9,i),this.H(0,-100)+9+70*i*(1.35-i),-70-170*i),e=this.ball={fly:1};return i=>{let n=i*.9,r=t(n),a=t(n+.12);Object.assign(e,{x:r.x,y:r.y,z:r.z}),this.look([r.x-1.5,r.y-1.6,r.z+11],[a.x,a.y+3,a.z-6],60,Y(-.22,.12,i))}}],[6,0,"sakura",function(){return this.flash("#ff4f8b",1),K.play("whoosh"),this.portrait3d("hana",!0,{d:.375*2})}],[6,2,"sakura",function(){return K.play("whoosh"),this.portrait3d("daichi",!1,{d:.375*2})}],[7,0,"sakura",function(s){let t=this.H(0,0),e=this.tall,i=e?.7:1.2;this.stand("hana",-i,0,Math.PI-.15,{react:"stand"}),this.stand("daichi",i,.1,Math.PI+.15,{react:"stand"});let n=Fl(this,0,-400,330,"sakura","#2a6a4a",.1);return this.wind={x:10,z:8},K.play("grow"),this.shake(.4),this.sfx("\u30B4\u30B4\u30B4","#a6f57c",1.5,e?[[4,12,.8],[76,30,.8],[6,44,.6]]:[[7,12],[84,20,1.1],[18,38,.6]]),this.cue(.1,()=>this.cap("This is who you are up against.",1.3)),(r,a)=>{this.look([0,t+.7,Y(4.2,7.4,Ye(r))],[0,t+Y(1.3,2.4,r),-4],50,Y(.05,-.03,r)),n(Zt(0,.35,r)*.96,Y(-150,0,Ye(st(a/.9))))}}],[8,0,"sakura",function(s){let t=this.address("hana",0,0,{mood:"focus"}),e=this.H(0,0),i=.375;return t.pose.swing=-.6,this.wipe("#ff4f8b"),this.eyes("hana",.375*.95),this.aura(t,"#ff7fb2","#ff2f78",0,i),this.cue(i,()=>{this.impact("#ff4f8b",.08),this.strike(0,0,"#ff7fb2",1.6),t.setMood("happy"),this.cue(i+.14,()=>this.kana("\u30AB\u30AD\u30FC\u30F3",8,10,"#ffd83d")),this.ball=null}),(n,r)=>{this.swing(t,r,i,.3),this.look([Y(1.6,1.9,n),e+.4,Y(-2.2,-2.6,n)],[-.6,e+1.05,0],48,Y(.14,.02,n))}}],[8,2,"sakura",function(s){let t=this.ball={fly:1,r:.3},e=.4,i=n=>{let r=Math.max(0,n-e);return bs(-6+r*r*95,this.H(-6,-150)+20+16*n-12*n*n,-90-105*n)};return this.callMove("Gale Shift",!0),this.wind={x:4,z:0},s.lineGoal=.45,s.trail.mat.uniforms.uCol2.value.set("#ff4f8b"),s.trail.mat.uniforms.uW.value=13,this.cue(.27,()=>{K.play("gale"),this.wind={x:26,z:0},this.shake(.7);let n=i(.5);s.P.burst(150,()=>({x:n.x-14+Math.random()*14,y:n.y-5+Math.random()*11,z:n.z-22+Math.random()*24,vx:30+Math.random()*16,vy:Math.random()*4-2,g:0,drag:.1,size:.12+Math.random()*.16,life:.9,shape:"petal",color:["#fff","#ffc4dc","#ff9cc6","#c9f29a"][Math.random()*4|0],spin:9}))}),n=>{let r=i(n);Object.assign(t,{x:r.x,y:r.y,z:r.z}),this.look([-6+(r.x+6)*.6,r.y+2.6,r.z+10],[-6+(r.x+6)*.9,r.y-2.6,r.z-14],60,Y(0,-.3,Zt(.35,.8,n)))}}],[9,0,"sakura",function(s){let i=this.H(9,-236),n=.375*1.6,r=this.ball={fly:1,r:.2};return s.trail.mat.uniforms.uW.value=13,this.cue(.02,()=>{this.bloom(9,-236),this.shake(.7)}),this.cue(.12,()=>this.callMove("Bunker Bloom",!1,1.5-.12)),this.cue(n,()=>{s.P.sand(9,this.H(9,-236),-236,3.2),s.P.dust(9,this.H(9,-236),-236,2),K.play("sand"),this.sfx("\u30BA\u30C9\u30F3","#ffe9a8",1.5-n,[[this.tall?62:8,10,1]]),this.shake(.6),r.fly=0}),(a,o,l)=>{s.W.update(l*1.6);let c=st(o/n),h=1-c;Object.assign(r,{x:9-h*7,y:this.H(9,-236)+h*15,z:-236+h*5}),this.look([9+1.9,i+Y(1.2,2.6,a),-236+Y(11.5,9.4,a)],[9-h*2.5,i+Y(2.6,-.7,c),-236],56,Y(-.08,.1,a))}}],[10,0,"cliff",function(s){let t=this.address("daichi",0,0,{mood:"angry",club:"iron"}),e=this.H(0,0),i=.375;return t.pose.swing=-.6,this.wipe("#ff8a1e"),this.eyes("daichi",.375*.95),this.aura(t,"#ffb52e","#f0431e",0,i),this.rain=.6,this.wind={x:12,z:6},this.flash("#22b8ee",1),s.lineGoal=.4,this.cue(i,()=>{this.impact("#ff8a1e",.08),this.strike(0,0,"#ff8a1e",2),this.shockwave(0,0,8,"#ffc83d"),K.play("bloom"),this.cue(i+.14,()=>this.kana("\u30C9\u30C9\u30F3",8,10,"#ffd83d")),this.ball=null}),(n,r)=>{this.swing(t,r,i,.3),this.look([Y(1.6,2,n),e+.4,Y(-2.3,-2.8,n)],[-.65,e+1.1,0],50,Y(-.16,-.04,n))}}],[10,2,"cliff",function(s){this.rain=1,this.wind={x:12,z:6};let t=this.ball={fly:1},e=i=>bs(Y(0,9,i),24+58*i*(1-i)-i*9,-18-132*i);return s.trail.mat.uniforms.uCol2.value.set("#5ff4ff"),s.trail.mat.uniforms.uW.value=13,s.lineGoal=.5,this.cue(.12,()=>this.lightning(38,-170)),this.callMove("Tempest",!0),this.cue(.42,()=>{this.lightning(-30,-150),this.shake(.5)}),i=>{let n=Y(.08,.72,i),r=e(n);Object.assign(t,{x:r.x,y:r.y,z:r.z}),this.look([r.x-5,r.y+1.5,r.z+9],[r.x+1.5,r.y-2,r.z-12],62,Y(.35,-.2,i))}}],[11,0,"cliff",function(s){let t=s.W.T.pin,e=this.H(t.x,t.z),i=this.ball={r:.13},n=.375*1.5;return this.rain=.5,s.W.tilt={x:0,z:0},this.cue(n-.25,()=>{s.W.warp(-1,.15,.3,9),K.play("warp"),this.shake(.8),this.callMove("Green Warp",!1,1.5-n+.25);for(let r=0;r<3;r++)s.P.add({x:t.x,y:e+.4,z:t.z,g:0,size:.5+r,grow:7,life:.8+r*.2,shape:"ring",color:"#9bffb8",fade:1})}),(r,a,o)=>{s.W.update(o*1.5);let l=a<n?Y(5,.45,Ye(a/n)):.45+((a-n)/.94)**2*6,c=t.x-l,h=t.z+.2+(a<n?0:(l-.45)*-.15);Object.assign(i,{x:c,y:this.H(c,h),z:h}),this.look([t.x-1.2,e+Y(1.5,2.3,r),t.z+(this.tall?9:6.6)],[t.x-1.5,e+1.05,t.z],50,Y(.02,-.12,Zt(.3,.9,r)))}}],[12,0,"neon",function(s){let t=s.W.T,e=r=>t.fairCurve.reduce((a,o)=>Math.abs(o[1]-r)<Math.abs(a[1]-r)?o:a)[0],i=e(150),n=Fl(this,6,-430,210,"neon","#ff4fd8",.1);return K.play("bloom"),s.lineGoal=.35,this.beat=2,this.wipe("#ff4fd8"),this.sfx("\u30B4\u30B4\u30B4","#ff8bea",1.5,this.tall?[[4,10,.8],[76,24,.8],[6,48,.6]]:[[7,10],[84,16,1.1],[17,42,.6]]),(r,a,o)=>{let l=Y(150,262,r*r*.35+r*.65);i+=(e(l+14)-i)*Math.min(1,o*5);let c=this.H(i,-l)+3.4;this.look([i,c,-l],[Y(i,6,.6),c+Y(9,26,r),-l-80],68,Math.sin(r*6)*.05),n(Zt(0,.35,r)*.96,Y(-120,0,Ye(r)))}}],[13,0,"neon",function(){let s=["sakura","storm","neon"],t=[["#12331f","#1f7a4a","#7be08a"],["#1b2140","#3f5fa8","#ffd34d"],["#1d0a4a","#7a1fc0","#ff4fd8"]],e=this.put('<div class="op-big"></div>',1.5);this.name("spirit",!1,1.5),s.forEach((i,n)=>this.cue(n*.375*1.25,()=>{this.card("spirit",{bg:t[n],right:!0,kx:.8}),e.innerHTML=`<div>${Qe("spirit","power",i)}</div>`,n&&this.shake(.4),K.play(["grow","thunder","spirit"][n])})),this.beat=0}],[14,0,"neon",function(){this.card("spirit",{mode:4,bg:["#ffd83d","#fff","#fff"],kanji:!1}),this.beat=0,this.shake(.8),K.play("power"),this.put(`<div class="op-vs"><div class="a">${Oh("daichi","angry")}${Oh("hana","angry")}</div><div class="b">${Oh("spirit","power","sakura")}</div><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M60 -2L46 34L58 38L42 66L54 70L40 102"/><path d="M60 -2L46 34L58 38L42 66L54 70L40 102"/></svg><b class="bang">VS</b></div>`,.375*2)}],[14,2,"neon",function(s){let i=this.H(-14,-206);this.stand("hana",-14,-206,.3,{react:"shiver",mood:"shock"});for(let[n,r]of[[-7,-3],[7,-4],[0,-9]])s.W.overgrow(-14+n,-206+r,5,{x:-14,z:-206});return K.play("grow"),this.cue(.375*1.25,()=>this.eyes("hana",.375*.75,"Not today!")),this.callMove("Overgrowth",!0,.375*1.2),s.P.petals(-14,i+2,-210,70,["#ff8bea","#5ff4ff","#fff"],1.4),(n,r,a)=>{s.W.update(a*1.4),this.look([-14+Y(1.6,-.6,n),i+.5,-206+Y(4.2,6.6,n)],[-14,i+Y(1.3,2.6,n),-206],58,Y(-.12,.06,n))}}],[15,0,"neon",function(s){let i=this.address("hana",-14,-206,{mood:"angry",club:"iron"}),n=this.H(-14,-206),r=.3;return i.pose.swing=-1,s.lineGoal=.6,this.aura(i,"#ff8bea","#b01cff",0,r),this.cue(r,()=>{this.impact("#ff4fd8",.09),this.strike(-14,-206,"#ff4fd8",2),s.P.petals(-14-.6,n+.4,-206+2.6,60,["#ff8bea","#5ff4ff","#fff"],1.6),K.play("spirit"),this.cue(r+.02,()=>this.shout("Spirit Drive","\u9B42\u6483","#ff9cc6",!0)),this.ball=null}),(a,o)=>{this.swing(i,o,r,.3),this.look([-14+1.5-a*.2,n+.35,-206-2.2-a*.4],[-14-.6,n+1.05,-206],50,Y(-.18,-.02,a))}}],[15,2,"neon",function(s){let t=s.W.T,e=n=>{let r=t.fairCurve.findIndex(l=>l[1]>n),a=t.fairCurve[Math.max(0,r-1)],o=t.fairCurve[Math.max(0,r)];return Y(a[0],o[0],st((n-a[1])/(o[1]-a[1]||1)))},i=this.ball={fly:1,r:.15};return s.trail.mat.uniforms.uCol2.value.set("#ff4fd8"),s.trail.mat.uniforms.uW.value=15,s.lineGoal=.6,K.play("whoosh"),this.cue(.375*1.25,()=>this.eyes("daichi",.375*.75,"I do not budge!")),n=>{let r=Y(238,392,n),a=e(r)+Math.sin(n*9)*1.4,o=this.H(e(r),-r)+3.4+Math.sin(n*7)*1;Object.assign(i,{x:a,y:o,z:-r});let l=r+5;this.look([e(l)+1.3,this.H(e(l),-l)+2.9,-l],[a,o+.5,-r],64,Y(.25,-.25,n))}}],[16,0,"sakura",function(s){for(let o of s.W.bunkers)o.target=o.grow=0;let n=s.W.bloom(26,-212,7);n.grow=.97,s.W.update(.05),s.HS.syncTerrain();let r=this.address("daichi",26,-212,{mood:"angry",club:"wedge"}),a=this.H(26,-212);return r.pose.swing=-1,this.aura(r,"#ffb52e","#f0431e",0,.36),s.lineGoal=.5,this.cue(.36,()=>{this.impact("#ff8a1e",.07),this.strike(26,-212,"#ffc83d",1.6),this.shout("Quake Drive","\u9707\u6483","#ffc83d",!0);for(let[o,l]of[[0,0],[.5,-.6],[-.4,-.9]])s.P.sand(26+o,a,-212+l,3.4);this.shake(1),K.play("sand"),this.ball={x:26,y:a,z:-212,fly:1,r:.09}}),(o,l)=>{this.swing(r,l,.36,.3);let c=l-.36;c>0&&this.ball&&Object.assign(this.ball,{x:26+c*4,y:a+c*13,z:-212-c*15}),this.look([26+2.3,a+.75,-212-3.1-o*.5],[26-.35,a+Y(1,1.3,o),-212],52,Y(.16,-.04,o))}}],[16,2,"sakura",function(s){let i=this.H(6,-190);return this.stand("hana",6-.7,-190,1.2,{react:"fist",mood:"focus"}),this.stand("daichi",6+.7,-190+.3,1.35,{react:"fist",mood:"angry"}),this.wind={x:-24,z:3},K.play("gale"),s.lineGoal=.3,s.P.burst(130,()=>({x:12+Math.random()*16,y:i+Math.random()*4.5,z:-190+Math.random()*8-4,vx:-26-Math.random()*14,vy:Math.random()*3-1.5,g:0,drag:.1,size:.09+Math.random()*.1,life:1.1,shape:"petal",color:["#fff","#ffc4dc","#ff9cc6","#c9f29a"][Math.random()*4|0],spin:9})),n=>this.look([6+Y(2.6,1.6,n),i+.6,-190+(this.tall?6:4.2)],[6+.1,i+1.15,-190],44,Y(-.1,-.2,n))}],[17,0,"sakura",function(s){this.card("spirit",{bg:Ms.spirit.bg,kanji:!1}),this.put(`<div class="op-big mid"><div>${Qe("spirit","smug","sakura")}</div></div>`,.375*2),this.cue(.08,()=>this.cap("Or be the course.",.66)),K.play("power"),this.shake(.4)}],[17,2,"sakura",function(s){let i=this.H(6,-190);this.stand("ren",6,-190,.1,{react:"shiver",mood:"shock"});for(let n of s.W.bunkers)n.target=n.grow=0;return s.W.update(.05),[[-6.5,1],[6.5,0],[0,-8]].forEach(([n,r],a)=>this.cue(.02+a*.16,()=>{this.bloom(6+n,-190+r),this.shake(.6)})),s.lineGoal=.4,this.sfx("\u30AE\u30E3\u30A1\u30C3","#8fe0ff",.375*2,[[this.tall?60:66,10,.8]]),(n,r,a)=>{s.W.update(a*2),this.look([6+Y(1,-.8,n),i+Y(1.2,3.1,Ye(n)),-190+Y(3,this.tall?7.5:6.4,Ye(n))],[6,i+Y(1.2,.45,n),-190],54,Y(-.12,.08,n))}}],[18,0,"sakura",function(s){this.root.classList.add("wide"),this.tint("op-hush"),this.beat=0,this.nopole=!0;let t=s.W.T.pin,e=this.H(t.x,t.z),i=3.1,n=1.5*2;this.cue(.15,()=>this.cap("One ball. One cup.",1.3)),this.cue(1.6,()=>this.cap("One very angry lawn.",1.25)),this.stand("hana",t.x-1.5,t.z+5.2,Math.PI-.25,{react:"shiver",mood:"shock"}),this.stand("daichi",t.x+.2,t.z+5.6,Math.PI,{react:"fist",mood:"focus"}),this.cue(.02,()=>K.play("putt"));let r=Fl(this,t.x-62,t.z+330,260,"sakura","#31425a",.3);return(a,o)=>{r(.8*Zt(0,.3,a));let l=1-(1-st(o/(n-.05)))**2.1,c=i*(1-l*.965);this.ball={x:t.x+.25*c*(1-l),y:this.H(t.x,t.z+c)+0,z:t.z+c,r:.07};let h=Xn(a);this.look([t.x+Y(1.1,.62,h),e+Y(.36,.3,h),t.z-Y(1.5,.72,h)],[t.x-.12,e+Y(.62,.12,h),t.z+Y(1.6,.25,h)],Y(50,42,h),.05)}}],[20,0,"sakura",function(s){this.root.classList.remove("wide"),this.nopole=!0;let t=s.W.T.pin,e=this.H(t.x,t.z),i=this.tall?.85:1.3,n=this.stand("daichi",t.x+i,t.z+1.9,Math.PI+.2,{react:"cheer",mood:"happy"});return this.stand("hana",t.x-i,t.z+1.7,Math.PI-.3,{react:"cheer",mood:"happy"}),n.pose.rt=.2,this.wipe("#ffd83d"),this.shake(.7),K.play("cup",1),K.play("cheer",.9),s.HS.burst(4,"#ffd83d"),s.P.jackpot(t.x,e+.12,t.z,3,"#ffd83d"),this.cue(.375*2,()=>{s.P.jackpot(t.x,e+.12,t.z,1,"#ff7fb2"),s.P.confetti(t.x,e+1,t.z+1)}),s.lineK=1,s.lineGoal=.35,r=>{let a=Y(-.35,.4,Ye(r)),o=Y(2,this.tall?3.4:2.9,Ye(r));this.look([t.x+Math.sin(a)*o,e+Y(.25,.7,r),t.z-Math.cos(a)*o],[t.x,e+1.15,t.z+1],54,Y(.1,-.05,r))}}],...["hana","daichi","spirit"].map((s,t)=>[21,t,"sakura",function(){if(K.play("whoosh"),this.shake(.35),s==="spirit"){this.card(s,{right:!0,kx:.95}),this.put(`<div class="op-big"><div>${Qe("spirit","smug","sakura")}</div></div>`,.375*2);return}let e=this.H(0,0),i=t%2?1:-1;this.card(s,{right:i<0});let n=this.stand(s,0,0,i*.25,{react:["callout","shoulder"][t],mood:"happy"}),r=n.size;return(a,o)=>this.look([i*.5,e+1.2,2.5-o*.5],[i*(this.tall?0:.35),e+1.36*r,0],38,-i*.12)}]),[22,0,"sakura",function(s){let t=this.H(0,0),e=this.tall,i=e?.78:1.45;this.stand("hana",-i,0,Math.PI-.2,{react:"stand"}),this.stand("daichi",i,.1,Math.PI+.2,{react:"stand"});let n=Fl(this,0,-400,330,"sakura","#3a2f7a",.14);return this.wind={x:9,z:9},this.dry=!0,this.rain=.62,K.play("gale"),this.cue(1.5*.98,()=>{this.flash(),this.shake(1),this.put(Td("fin"),1.5*3),this.lightning(-120,-330,260),K.play("spirit"),K.play("cheer",.5),s.P.petals(0,t+1,-3,90)}),(r,a)=>{let o=Ye(st(a/1.5)),l=st((a-1.5)/(1.5*2));this.look([Y(1.6,0,o),t+Y(1.7,.6,o),Y(2.4,e?5.4:4.3,o)+l*.5],[0,t+Y(1.4,e?1.7:1.9,o)+l*.08,-4],Y(50,46,o),Y(.12,0,o)),n(Zt(.05,.75,a/1.5)*.94,Y(-95,0,Ye(st(a/(1.5*1.1))))+l*6)}}]],uv={shots:hv,beat:.375,bars:25};var se=(s=0,t=0,e=0)=>new D(s,t,e),gn={get:(s,t)=>{try{return JSON.parse(localStorage.getItem(s))??t}catch{return t}},set:(s,t)=>{try{localStorage.setItem(s,JSON.stringify(t))}catch{}}},fv={sakura:"sakura",cliff:"storm",neon:"neon"},Ed={gale:"#22b8ee",bunker:"#f0a02a",warp:"#19b573",growth:"#f0468a",tempest:"#6a4be8"},ca={gale:"\u30D3\u30E5\u30AA\u30AA",bunker:"\u30BA\u30BA\u30BA",warp:"\u30B0\u30CB\u30E3",growth:"\u30CB\u30E7\u30AD",tempest:"\u30B6\u30A2\u30A2",hit:"\u30AB\u30AD\u30FC\u30F3",splash:"\u30C9\u30DC\u30F3",sand:"\u30DC\u30B9\u30C3",tree:"\u30AC\u30B5\u30C3"},Ss=[{name:"Gentle",skill:.72,regen:4.4,ready:6.2,replan:.3,cEnergy:25,cRegen:1.5,cPow:.7,cRate:.45,gauge:.82,wind:.7},{name:"Rival",skill:1,regen:3.5,ready:5.2,replan:.6,cEnergy:45,cRegen:2.5,cPow:.95,cRate:.75,gauge:1,wind:1},{name:"Kami",skill:1.28,regen:3,ready:4.2,replan:.9,cEnergy:65,cRegen:3.4,cPow:1.15,cRate:1,gauge:1.18,wind:1.15}],zl=class{constructor(t,e,i){let n=this.r=new gl({canvas:t,antialias:!0,stencil:!0,powerPreference:"high-performance"});n.outputColorSpace=as,n.setClearColor("#1d1233"),this.lines=e,this.lctx=e.getContext("2d"),this.scene=new wr,this.cam=new ui(50,1,.12,2400),this.pr=Math.min(window.devicePixelRatio||1,2),this.fps=60,this.ui=new Dl(i,this.handlers()),this.P=new Ll(this.scene);let r=pn(new de(1,16,12),Ke({color:"#ffffff",rim:0,shade:"#c6c8ee"}),1.6,.5,"#1d1233");this.ballMesh=r,this.scene.add(r),this.ballSh=new qt(new On(1,18).rotateX(-Math.PI/2),new mi({color:"#150c2e",transparent:!0,opacity:.52,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3})),this.ballSh.renderOrder=2,this.scene.add(this.ballSh),this.trail=new Rn(90,{color:"#ffffff",color2:"#5ff4ff",w:8,fade:1,alpha:1,order:6,ink:"#1d1233"}),this.arc=new Rn(260,{color:"#ffffff",color2:"#1d1233",w:4.2,dash:26,alpha:.95,order:5}),this.flow=new Rn(24,{color:"#ffd83d",color2:"#1d1233",w:6,dash:4,order:6}),this.scene.add(this.trail.mesh,this.arc.mesh,this.flow.mesh),this.golfers={};for(let o of[...Kn,"ren"]){let l=this.golfers[o]=new Pl(o);l.root.visible=!1,this.scene.add(l.root)}this.waits=[],this.t=0,this.scale=1,this.stop=0,this.trauma=0,this.shT=0,this.lineK=0,this.lineInk=0,this.hc=null,this.cupT=null,this.lineGoal=0,this.acc=0,this.speed=1,this.keys={},this.cp=se(0,5,10),this.cl=se(),this.fov=50,this.camK=4,this.rig=null,this.diff=gn.get("fs-diff",1),this.best=gn.get("fs-best",{});let a=gn.get("fs-golfer","");this.hero=this.ui.hero=Kn.includes(a)?a:Kn[0],this.state="boot",this.ball=dn(),this.spinV={x:0,y:0},this.g={phase:0,p:0,lock:null,zone:.05,target:1,dist:"",max:"",ticks:[]},this.input(t),addEventListener("resize",()=>this.resize()),window.visualViewport&&visualViewport.addEventListener("resize",()=>this.resize()),this.resize(),document.addEventListener("visibilitychange",()=>{document.hidden&&this.playing&&!this.paused&&this.pause(),K.ctx&&(document.hidden?K.ctx.suspend():K.unlock())})}start(){gn.get("fs-op",0)||this.soft()?this.toTitle():this.toOpening(!0);let t=performance.now(),e=i=>{requestAnimationFrame(e);let n=(i-t)/1e3;if(t=i,!this.manual){this.adapt(n);for(let r=0;r<this.speed;r++)this.update(Math.min(n,.05));this.render()}};requestAnimationFrame(e)}resize(){let t=innerWidth,e=innerHeight;this.W2&&(t!==this.W2||e!==this.H2)&&this.letGo(),this.W2=t,this.H2=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.lines.width=t,this.lines.height=e}adapt(t){if(!(t>1.5||document.hidden)&&(this.fps=Y(this.fps,1/Math.max(t,.001),.03),this.adT=(this.adT||0)+t,this.adT>3)){this.adT=0;let e=Math.min(1,window.devicePixelRatio||1)*.7;this.fps<42&&this.pr>e&&(this.pr=Math.max(e,this.pr*.82),this.resize())}}wait(t){return new Promise(e=>this.waits.push({t,ok:e}))}until(t){return new Promise(e=>this.waits.push({f:t,ok:e}))}frame(){return this.wait(0)}tickWaits(t){let e=this.waits;this.waits=[];for(let i of e)i.f?i.f()?i.ok():this.waits.push(i):(i.t-=t)<=0?i.ok():this.waits.push(i)}cancel(){this.hc=null,this.lineInk=0,this.waits=[],this.scale=1,this.stop=0,this.lineGoal=0,this.g.phase=0,this.phase="",this.ui.counter(!1),this.ui.fx.replaceChildren(),this.counterCb=null,this.token={}}handlers(){let t=()=>this.playing&&!this.paused;return{swing:()=>t()&&this.tapSwing(),counter:()=>t()&&this.tapCounter(),club:e=>t()&&this.setClub(e),power:e=>t()&&this.playerCast(e),nudge:e=>{this.nud=e,e&&K.play("tick")},mute:()=>{K.unlock(),K.setMute(!K.muted),this.ui.sound(K.muted)},pause:()=>this.playing&&this.pause(),view:()=>t()&&this.toggleView(),spirit:()=>t()&&this.toggleSpirit(),spin:(e,i)=>{!t()||this.phase!=="aim"||(this.spinV={x:e,y:i},this.ui.spin(e,i),this.dirty=!0)},dial:e=>{if(!t()||this.mode!=="course")return;let i=e+this.camYaw();this.flowDir={x:Math.sin(i),z:-Math.cos(i)},this.flowSet=!0},mini:(e,i,n)=>{if(t())if(this.mode==="course"){let r=this.W.T;this.setReticle(r.x0+e*(r.nx-1)*1.5,r.z0+i*(r.nz-1)*1.5)}else n&&this.toggleView()}}}input(t){let e=null,i=8,n=()=>K.unlock();for(let c of["pointerdown","pointerup","keydown"])addEventListener(c,n,!0);let r=()=>this.playing&&!this.paused&&this.mode==="golfer"&&this.phase==="aim"&&!this.g.phase,a=(c,h)=>{this.aim+=c*(this.club==="putter"?.0011:.0019)*(e.touch?1.25:1),e.dy+=h,e.far?this.moreRange(-h/(this.H2*.7)):Math.abs(e.dy)>22&&(e.far=!0),this.dirty=!0},o=(c,h)=>{let u=c-e.x,f=h-e.y;e.x=c,e.y=h,!(e.dead||!r())&&(this.view?(this.drag=e,this.dragSpot()):a(u,f))};this.letGo=()=>{e&&(e.dead=!0),this.drag=null},t.addEventListener("pointerdown",c=>{if(c.button>0)return;let h=this.playing&&!this.paused&&this.g.phase;if(h&&this.tapSwing(),e&&e.id!==c.pointerId&&t.hasPointerCapture(e.id))return;let u=c.clientX,f=c.clientY;e={id:c.pointerId,touch:c.pointerType==="touch",x:u,y:f,x0:u,y0:f,m:0,dy:0,t0:c.timeStamp,log:[{t:c.timeStamp,x:u,y:f}],dead:!!h||this.mode==="golfer"&&!r(),ox:0,oy:0},this.drag=null;try{t.setPointerCapture(c.pointerId)}catch{}if(!r()||!this.view)return;this.holdCam();let d=this.landP&&this.toScreen(this.landP),p=d?St(d.x-u,d.y-f):1e9;p<64&&(e.ox=d.x-u,e.oy=d.y-f,e.grab=p<24)}),t.addEventListener("pointermove",c=>{if(!e||e.id!==c.pointerId)return;let h=c.clientX,u=c.clientY;for(e.m=Math.max(e.m,St(h-e.x0,u-e.y0)),e.log.push({t:c.timeStamp,x:h,y:u});e.log.length>2&&e.log[1].t<c.timeStamp-90;)e.log.shift();e.m>i&&o(h,u)});let l=(c,h)=>{if(!e||e.id!==c.pointerId)return;let u=e,f=u.m>i;if(f&&u.touch){let d=u.log,p=d.findLast(g=>g.t<=c.timeStamp-90)||d[0],v=d[d.length-1],m=St(v.x-p.x,v.y-p.y);m>0&&m<6&&o(p.x,p.y)}if(e=null,this.drag=null,!u.dead){if(r())f?this.reframe():h&&!u.grab&&(this.view||c.timeStamp-u.t0<450)&&this.tapSpot(c.clientX,c.clientY);else if(h&&!f&&this.playing&&!this.paused&&this.mode==="course"){let d=this.pickGround(c.clientX,c.clientY);d&&this.setReticle(d.x,d.z)}}};t.addEventListener("pointerup",c=>l(c,!0));for(let c of["pointercancel","lostpointercapture"])t.addEventListener(c,h=>l(h,!1));t.addEventListener("touchmove",c=>{c.cancelable&&c.preventDefault()},{passive:!1});for(let c of["gesturestart","contextmenu","dblclick"])document.addEventListener(c,h=>h.preventDefault());addEventListener("keyup",c=>{this.keys[c.key.toLowerCase()]=!1}),addEventListener("blur",()=>{this.keys={},this.letGo()}),addEventListener("keydown",c=>{let h=c.key.toLowerCase();if(!(c.metaKey||c.ctrlKey)){if(h==="m")return this.handlers().mute();if(this.playing){if(h==="escape"||h==="p"){this.paused?this.canResume&&this.resume():this.pause();return}if(!this.paused){if(this.keys[h]=!0,h==="v")return this.toggleView();if(this.mode==="golfer"){if(h===" "||h==="enter"){if(c.preventDefault(),c.repeat)return;this.counterCb?this.tapCounter():this.tapSwing()}else if(h>="1"&&h<="4")this.setClub(wl[+h-1]);else if(h==="e")this.toggleSpirit();else if("wasdq".includes(h)&&this.phase==="aim"){let u=this.spinV;h==="q"?u.x=u.y=0:(u.x=st(u.x+(h==="d")*.25-(h==="a")*.25,-1,1),u.y=st(u.y+(h==="s")*.25-(h==="w")*.25,-1,1)),this.ui.spin(u.x,u.y),this.dirty=!0}}else h>="1"&&h<="5"&&!c.repeat&&this.playerCast(Sl[+h-1]);h.startsWith("arrow")&&c.preventDefault()}}}})}pickGround(t,e,i){let n=this.W.T,r=this.cam.position,a=se(t/this.W2*2-1,1-e/this.H2*2,.5).unproject(this.cam).sub(r).normalize(),o=c=>Math.max(n.height(r.x+a.x*c,r.z+a.z*c),n.level);for(let c=1;c<700;c+=st((r.y+a.y*c-o(c))*.5,.25,12))if(r.y+a.y*c<=o(c)+.05)return{x:r.x+a.x*c,z:r.z+a.z*c};if(!i)return null;let l=St(a.x,a.z)||1;return{x:r.x+a.x/l*700,z:r.z+a.z/l*700}}toScreen(t){let e=se(t.x,t.y,t.z).project(this.cam);return e.z>1?null:{x:(e.x*.5+.5)*this.W2,y:(.5-e.y*.5)*this.H2}}setSpot(t){let e=this.ball,i=t.x-e.x,n=t.z-e.z;St(i,n)<.15||(this.spot={x:t.x,z:t.z},this.aim=Math.atan2(i,-n)+(this.drift||0),this.dirty=!0)}dragSpot(){let t=this.drag,e=this.pickGround(t.x+t.ox,t.y+t.oy,!0),i=t.last;i&&St(e.x-i.x,e.z-i.z)<.01||(t.last=e,this.setSpot(e))}tapSpot(t,e){let i=this.pickGround(t,e);if(!i)return;let n=this.ball,r=St(i.x-n.x,i.z-n.z);!this.view&&this.reach&&r<this.reach.max*({driver:.25,iron:.25}[this.club]||0)||(this.setSpot(i),K.play("tick"))}moreRange(t){let e=this.reach;e&&(this.want=st((this.want??this.landD)+t*e.max,e.min,e.max),this.dirty=!0)}zone(){return this.tall?{l:.12,r:.88,t:.28,b:.62}:{l:.14,r:.84,t:.24,b:this.H2<540?.6:.68}}focus(){let t=this.landP,e=this.ball;if(!t)return;this.hold=!1;let i=St(t.x-e.x,t.z-e.z);this.sc={x:t.x,z:t.z,a:i>.1?{x:(t.x-e.x)/i,z:(t.z-e.z)/i}:{x:Math.sin(this.aim),z:-Math.cos(this.aim)},D:i}}comfy(){let t=this.toScreen(this.landP),e=this.zone();return!!t&&t.x>e.l*this.W2&&t.x<e.r*this.W2&&t.y>e.t*this.H2&&t.y<e.b*this.H2}reframe(){this.view&&!this.dirty&&!this.comfy()&&this.focus()}holdCam(){this.sc&&this.cp.distanceTo(this.rigScout().p)<.35*this.cp.distanceTo(this.cl)&&(this.hold=!0)}dragTick(t){let e=this.drag,i=this.sc;if(!e||!i||!this.view||this.g.phase)return;let n=this.zone(),r=(e.x+e.ox)/this.W2,a=(e.y+e.oy)/this.H2,o=(u,f,d)=>u<f?-st((f-u)/.12):u>d?st((u-d)/.12):0,l=o(r,n.l,n.r),c=-o(a,n.t,n.b),h=st(i.D*.6,5,70)*t;if(l||c){let u=i.x+(i.a.x*c-i.a.z*l)*h,f=i.z+(i.a.z*c+i.a.x*l)*h,d=this.ball,p=St(u-d.x,f-d.z),v=St(i.x-d.x,i.z-d.z);(p<this.reach.max+4||p<v)&&(this.hold=!1,i.x=u,i.z=f)}this.dragSpot()}setReticle(t,e){let i=this.W.hole.bounds;this.ret={x:st(t,i.x0+5,i.x1-5),z:st(e,-i.d1+5,-i.d0-5)},this.retSet=!0,K.play("tick")}camYaw(){return Math.atan2(this._look.x,-this._look.z)}loadHole(t){this.HS&&this.HS.dispose(),this.hi=t;let e=Oi[t],i=Ss[this.diff],n=this.W=new vs({...e,wind:{angle:e.wind.angle+(Math.random()-.5)*.9,speed:e.wind.speed*i.wind}});this.HS=new or(n),this.scene.add(this.HS.group),this.P.theme(e.id),this.P.p=[],this.form=fv[e.id],this.ball=Sh(n),this.trail.set([]),this.arc.set([]),this.flow.set([]),this.tr=[],this.ui.mapBase(n),this.r.compile(this.scene,this.cam)}toOpening(t,e){if(this.op)return;this.cancel(),this.playing=!1,this.paused=!1,this.mode=null,this.state="opening",this.rig=null,this.ui.show(!1),this.ui.closeScreen(),this.ui.hud.inert=!0;let i=this.op=new Ol(this,()=>{gn.set("fs-op",1),this.op=null,this.ui.hud.inert=!1,this.toTitle()},e);t?i.gate():i.play()}toTitle(){this.cancel(),this.playing=!1,this.paused=!1,this.mode=null,this.state="title",K.theme="title",this.ui.show(!1),(!this.HS||this.hi!==0||this.W.bunkers.length||this.W.patches.length)&&this.loadHole(0),this.ball=Sh(this.W),this.showHero(),this.titleT=0;let t=!0;this.aim=0,this.rig=i=>{this.titleT+=i;let n=Math.sin(this.titleT*.09)*.35+.35,r=this.W2<this.H2,a=r?7.2:5.6,o=this.W.T.height(0,0),l={p:se(Math.sin(n)*a+(r?0:-.6),o+1.5,Math.cos(n)*a),l:se(r?-.6:-2.9,o+(r?.1:.15),-1.5),f:r?50:40,k:t?99:2};return t=!1,l};let e={diff:this.diff,best:this.best,get muted(){return K.muted}};this.ui.title(e),this.ui.bind({golfer:()=>this.begin("golfer"),course:()=>this.begin("course"),how:()=>{this.ui.how("golfer",()=>this.toTitle())},op:()=>{K.unlock(),this.toOpening()},hero:i=>this.pickHero(i.dataset.h),diff:i=>{this.diff=+i.dataset.d,gn.set("fs-diff",this.diff),K.play("tap"),this.toTitleUI(e)},snd:()=>{K.setMute(!K.muted),this.ui.sound(K.muted),this.toTitleUI(e)}})}toTitleUI(){this.toTitle()}showHero(){for(let e in this.golfers)this.golfers[e].root.visible=e===this.hero;let t=this.golfers[this.hero];return t.setClub("driver"),t.pose.swing=0,t.react(null),t.setMood("happy"),this.placeGolfer(t,0),t}pickHero(t){if(!Kn.includes(t)||this.state!=="title"||(K.unlock(),K.play("tap"),this.ui.pick(t),t===this.hero))return;this.hero=t,gn.set("fs-golfer",t);let e=this.showHero();e.react("cheer"),this.wait(1.1).then(()=>e.react(null))}talk(t,e=2){let i=ye[this.hero][t];this.mode==="golfer"&&Ne[this.hero].talks&&i&&this.ui.say("me",Ae(i),e)}begin(t){K.unlock(),K.play("power");let e=()=>{this.ui.closeScreen(),this.run(t,0)};this.cancel(),this.mode=t;let i=gn.get("fs-seen",{});i[t]?e():(i[t]=1,gn.set("fs-seen",i),this.ui.how(t,e,"Tee off"))}async run(t,e,i){this.cancel();let n=this.token;this.mode=t,this.playing=!0,this.paused=!1,this.state="play",i||(this.rec=[]),this.stat=this.stat&&i?this.stat:{best:0,perfect:0,counters:0,casts:0,timed:0,penal:0},this.me=this.golfers[t==="golfer"?this.hero:"ren"];for(let r in this.golfers)this.golfers[r].root.visible=this.golfers[r]===this.me;this.ui.mode(t),this.ui.closeScreen();for(let r=e;r<Oi.length;r++){if(await this.playHole(r),n!==this.token)return;let a=await this.holeResult(r);if(n!==this.token)return;a==="again"&&r--}this.finalResult()}pause(){this.letGo(),this.paused=!0,this.canResume=!0,this.keys={},this.nud=0;let t=()=>{this.ui.pause({card:this.ui.card(Oi,this.rec,this.mode,this.hi),music:K.music,hero:this.mode==="golfer"&&this.hero}),this.ui.bind({resume:()=>this.resume(),how:()=>{this.canResume=!1,this.ui.how(this.mode,()=>{this.canResume=!0,t()},"Back")},music:()=>{K.setMusic(!K.music),t()},hole:()=>{this.rec.length=this.hi,this.run(this.mode,this.hi,!0)},restart:()=>this.run(this.mode,0),title:()=>this.toTitle()})};t()}resume(){this.paused=!1,this.ui.closeScreen()}placeGolfer(t,e){let i=this.ball,n=this.W.T,r=t.ballZ(),a=i.x-Math.cos(e)*r,o=i.z-Math.sin(e)*r,l={x:0,z:0};n.grad(a,o,l),t.place(a,n.height(a,o),o,e,se(-l.x,1,-l.z).normalize())}async playHole(t){this.ui.show(!1),this.ui.flash("#1d1233"),await this.frame(),this.loadHole(t);let e=this.W.hole,i=this.W,n=Ss[this.diff];K.theme=e.id,this.strokes=0,this.over=null,this.hc=null,this.cupT=null,this.lineInk=0,this.phase="intro",this.aim=0,this.spinV={x:0,y:0},this.lastJ=null,this.view=0,this.sp=new ta(this.mode==="golfer"?{start:n.cEnergy,regen:n.cRegen}:{start:60,regen:n.regen}),this.mode==="golfer"?(this.spirit=t===0?20:st(this.spirit,0,100),this.spOn=!1):this.comp=100,this.me.setClub(t===1?"iron":"driver"),this.me.pose.swing=0,this.me.react(null),this.placeGolfer(this.me,0),this.ui.hole(t,e),this.names(),this.moods("calm","smug"),this.refreshHud();let r=i.T.fairCurve,a=[[e.pin[0],e.pin[1]+26],[e.pin[0],e.pin[1]],...[...r].reverse().filter((u,f)=>f%14===0),[0,40],[0,-7]].map(([u,f])=>se(u,0,-f));e.id==="cliff"&&a.splice(2,a.length-3,se(26,0,-100),se(20,0,-50));let o=new zn(a,!1,"centripetal"),l=0,c=!0,h=4.3;for(this.rig=u=>{l=Math.min(1,l+u/h);let f=Xn(l),d=o.getPointAt(f),p=Math.max(i.T.height(d.x,d.z),i.T.level),v=Y(15,3,Zt(.55,1,f))+(e.id==="cliff"?Math.sin(f*3.14)*16:0),m={p:se(d.x+13*(1-f),p+v,d.z+7*Zt(.8,1,f)),l:se(Y(e.pin[0],0,Zt(.72,1,f)),Y(i.T.height(i.T.pin.x,i.T.pin.z)+2,i.T.teeH+1,Zt(.72,1,f)),Y(-e.pin[1],-40,Zt(.72,1,f))),f:52,k:c?99:5};return c=!1,m},this.ui.holeIntro(t,e),K.play("whoosh"),await this.wait(.3),this.skip=!1,await this.until(()=>l>=1),this.ui.show(!0),this.ui.say(this.mode==="golfer"?"foe":"me",Ae(ye.spirit.greet[this.form]),3),this.mode==="golfer"&&Ne[this.hero].talks&&this.ui.say("me",Ae(ye[this.hero].greet[this.form]),3);this.over==null;)await(this.mode==="golfer"?this.golferTurn():this.renTurn());this.ui.show(!1)}names(){this.mode==="golfer"?(this.ui.who("foe","Shibahime","the Course"),this.ui.who("me",Ne[this.hero].short,"Spirit")):(this.ui.who("foe","Ren Aokaze","Composure"),this.ui.who("me","Shibahime","Spirit"))}moods(t,e){t&&(this.gm=t,this.me.setMood({smug:"calm",broken:"sad",power:"happy"}[t]||t)),e&&(this.sm=e);let i=this.mode==="golfer";this.ui.face("foe",i?"spirit":"ren",i?this.sm:this.gm,this.form),this.ui.face("me",i?this.hero:"spirit",i?this.gm:this.sm,this.form)}refreshHud(){let t=this.W,e=t.hole,i=Zi(t,this.ball);this.ui.sub(`Par ${e.par} \xB7 <em>Shot ${this.strokes+(this.phase==="fly"?0:1)}</em> \xB7 ${this.club==="putter"?ir(i)+" ft":Yi(i)+" yd"}`);let n=t.wind,r=St(n.x,n.z);if(this.ui.wind(r,Math.atan2(n.x,-n.z)-this.camYaw(),!!t.gust),this.ui.lie(zi[t.surface(this.ball.x,this.ball.z)].label),this.mode==="golfer")this.ui.bar("foe",this.sp.energy/100),this.ui.bar("me",this.spirit/100),this.ui.spirit((this.spirit>=100||this.spOn)&&this.phase==="aim"&&this.club!=="putter",this.spOn),this.ui.gauge(this.g),this.ui.busy(this.phase!=="aim"),this.ui.scouting(!!this.view),this.ui.reticle(this.phase==="aim"&&this.landP&&this.toScreen(this.landP),this.g.dist,this.g.target>=.995?"max":"");else{this.ui.bar("foe",this.comp/100),this.ui.bar("me",this.sp.energy/100),this.ui.who("me",null,`\u25C6 ${Math.floor(this.sp.energy)}`),this.ui.powers(this.sp,{rush:this.phase==="fly",now:this.phase==="swing",ok:o=>this.canCast(o)}),!this.flowSet&&this.plan&&(this.flowDir=Tl(t,this.ball,this.plan));let a=this.flowDir||{x:1,z:0};this.ui.dial(Math.atan2(a.x,-a.z)-this.camYaw()),this.ui.phase(this.phT||"",this.phV??0,this.phase==="swing")}(this.mapN=(this.mapN||0)+1)%4===0&&this.ui.map(t,{ball:this.ball,path:this.phase==="fly"?null:this.path,land:this.phase==="fly"?null:this.landP,ret:this.mode==="course"?this.ret:null})}async think(t){let e=id(t||this.W,this.ball,1),i;for(;;){let n=performance.now();do if(i=e.next(),i.done)return i.value;while(performance.now()-n<7);await this.frame()}}calmWorld(){let t=Object.create(this.W);return t.wind={x:0,z:0},t}async golferTurn(){let t=this.W,e=Ss[this.diff],i=this.ball;this.phase="prep",i.mode="rest",this.spOn=!1,this.cast1=0,this.me.react(null),this.me.pose.swing=0,this.trail.set([]);let n=this.diff===0?t:this.calmWorld(),r=await this.think(n);this.plan=r,this.aim=r.shot.aim,this.caddie=r,this.spinV={x:0,y:0},this.ui.spin(0,0),this.want=null,this.spot=null,this.drag=null,this.drift=0,this.setClub(r.shot.club,!0),this.view=0,this.g={...this.g,phase:0,p:0,lock:null},this.placeGolfer(this.me,this.aim),this.moods("focus","calm"),this.rig=this.rigAddress(!0),this.phase="aim",this.dirty=!0;let a=this.club==="putter",o=Zi(t,i);this.strokes===this.W.hole.par-1?this.ui.toast("This one for par"):this.strokes===this.W.hole.par-2&&o<25&&this.ui.toast("Birdie chance");let l=this.token,c=!1;this.swung=null;let h=(async()=>{await this.wait(1.6+Math.random()),!(c||l!==this.token)&&await this.courseCast("aim")})();await this.until(()=>this.swung),c=!0;let u=this.swung;this.phase="swing",this.arc.set([]),this.HS.noDecal(0),this.view=0;let f=zi[t.surface(i.x,i.z)],d=this.spOn,p=st(u.err,-1,1),v=Math.abs(p),m=1+t.rain*.35;d&&(this.spirit=0,this.moods("power","shock"),this.ui.cut({who:this.hero,mood:"power",text:Ne[this.hero].drive+"!",sub:Ae(ye[this.hero].spirit),bg:Ne[this.hero].col,d:1.4}),K.play("spirit"),this.lineGoal=.8,await this.wait(1.15),this.lineGoal=0);let g={club:this.club,power:u.power,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,curve:0};a||this.club==="putter"?g.aim-=p*.05:(g.aim-=p*.075*f.disp**.5*m,g.curve=-p*.42,g.power*=1-v*v*.16,d&&(g.boost=1.13,g.windK=.3));let y=v<.12,E=v<.34;y&&this.stat.perfect++,await this.strike(g,{perfect:y,good:E,spirit:d,err:p}),y?this.gain(18):E&&this.gain(8);let _=(async()=>{let T=this.club==="putter";await this.wait(T?.45:1.3),!(this.phase!=="fly"||l!==this.token)&&await this.courseCast("fly")})();await this.fly(),l===this.token&&await this.after(null)}gain(t){let e=this.spirit;this.spirit=st(this.spirit+t,0,100),e<100&&this.spirit>=100&&(this.ui.toast(`Spirit full: ${Ne[this.hero].drive} ready`),K.play("power"))}setClub(t,e){if(!e&&this.phase!=="aim"||this.g.phase||this.mode!=="golfer")return;this.club=t,this.me.setClub(t),this.placeGolfer(this.me,this.aim),this.ui.club(t),this.ui.e.gp.classList.toggle("putt",t==="putter"),e||K.play("tap");let i=Zi(this.W,this.ball);this.range=_h(i),t==="putter"&&(this.spOn=!1),this.dirty=!0,this.refit=!0}toggleSpirit(){if(!(this.phase!=="aim"||this.g.phase||this.club==="putter")){if(this.spOn)this.spOn=!1;else if(this.spirit>=100)this.spOn=!0;else return K.play("deny");K.play("perfect"),this.dirty=!0,this.refit=!0}}toggleView(){this.mode==="golfer"&&(this.phase!=="aim"||this.g.phase)||(this.view=this.view?0:1,this.hold=!1,this.letGo(),K.play("tap"),this.view&&this.mode==="golfer"&&(this.dirty&&(this.dirty=!1,this.preview()),this.focus(),this.hinted||(this.hinted=!0,this.ui.toast("Drag or tap to move your target"))))}shotNow(t){return{club:this.club,power:t,aim:this.aim,range:this.range,spinX:this.spinV.x,spinY:this.spinV.y,boost:this.spOn?1.13:1,windK:this.spOn?.3:1}}preview(){let t=this.diff===0?this.W:this.calmWorld(),e=sd(t),i=this.ball,n=this.club==="putter";if(this.spot){let l=rd(e,i,this.shotNow(this.tp||.5),this.spot);this.aim=l.aim,this.tp=l.power,this.reach=l.range,this.want=l.land.d,this.spot=null}else if(this.want!=null)this.reach=ea(e,i,this.shotNow(1)),(this.refit||!(Math.abs(rr(e,i,this.shotNow(this.tp)).d-this.want)<.004*this.want+.02))&&(this.tp=bh(e,i,this.shotNow(1),this.want,this.reach));else{let l=Zi(t,i),c=this.caddie.end,h=Math.min(St(c.x-i.x,c.z-i.z),l+3);if(this.refit||!this.tp){let u=1e9,f=d=>{let p=Zn(t,i,this.shotNow(d)),v=St(p.b.x-i.x,p.b.z-i.z),m=Math.abs(v-h)+(p.result==="water"||p.result==="ob"?40:0)+(p.result==="cup"?-5:0);m<u&&(u=m,this.tp=d)};this.caddie.shot.club===this.club&&!this.spOn&&f(st(this.caddie.shot.power,.05,1));for(let d=.08;d<=1.001;d+=.046)f(d)}this.reach=ea(e,i,this.shotNow(1))}this.refit=!1;let r=[];Zn(t,i,this.shotNow(this.tp),r),this.path=r;let a=this.landP=rr(e,i,this.shotNow(this.tp));this.landD=a.d,this.drift=a.d>.5?st(Qr(this.aim-a.a),-.5,.5):0,this.setArc(r),this.HS.decal(0,a.x,a.z,n?.55:st(a.d*.022,1.6,4),"#fff04a",1,0);let o=this.g;o.target=this.tp,o.dist=vh(a.d,n),o.max=vh(this.reach.max,n),o.ticks=this.reach.ticks.map(l=>n?ir(l)+"'":Yi(l)+"y"),this.view&&!this.drag&&this.reframe()}setArc(t){let e=0;for(let i=3;i<t.length;i+=3)e+=St(t[i]-t[i-3],t[i+2]-t[i-1]);this.arc.mat.uniforms.uDash.value=st(e/(e<40?.7:7),3,40),this.arc.set(dv(t))}tapSwing(){if(this.mode!=="golfer"||this.phase!=="aim")return;let t=this.g;if(t.phase===0)this.letGo(),this.dirty&&(this.dirty=!1,this.preview()),t.phase=1,t.p=0,t.lock=null,this.view=0,K.play("lock"),this.placeGolfer(this.me,this.aim);else if(t.phase===1){if(t.p<.03)return;this.lockPower(t.p),K.play("lock")}else t.phase===2&&cd(t.p,t.lock,t.zone,t.since)&&this.finishSwing(t.p)}lockPower(t){let e=this.g;e.p=e.lock=t,e.phase=2,e.since=0,Object.assign(e,ld(t,e.speed))}finishSwing(t){let e=this.g,i=e.zone;this.swung={power:e.lock,err:st(t/(i*2.9),-1,1)},e.phase=0}gaugeTick(t){let e=this.g;if(this.phase!=="aim")return;let i=zi[this.W.surface(this.ball.x,this.ball.z)],n=ad(this.club,e.target,this.landD||0);if(e.speed=Ss[this.diff].gauge*od(n),e.zone=.05/Math.sqrt(i.disp)*(1-this.W.rain*.22)*(this.spOn?1.6:1)*(1+n*.35),!!e.phase){if(e.phase===1)e.p+=t*e.speed*(.7+e.p*.42),e.p>=1.12&&this.lockPower(1.12);else{e.since+=t;let r=e.since-e.hold;r>0&&(e.p-=t*e.v*Y(1,st(.25+r*4),n)),e.p<=-.135&&this.finishSwing(-.14)}this.me.pose.swing=-st(e.lock??e.p,0,1)}}async courseCast(t){let e=this.W,i=Ss[this.diff],n=this.sp,r=this.ball,a=this.club==="putter",o=this.token;if(Math.random()>i.cRate)return;let l=[];if(t==="aim"?a?l.push("tempest"):l.push("gale","bunker","growth","tempest"):a||Zi(e,r)<26?l.push("warp","warp"):l.push("gale","gale","bunker"),t==="fly"&&a&&St(r.vx,r.vz)<.5)return;let c=l.filter(v=>n.can(v,!1)&&!(v==="tempest"&&e.rain>.6));if(!c.length)return;let h=Ae(c),u=this.when==="aim"?this.landP:this.landP||r,f=Tl(e,r,{shot:{aim:this.aim},end:this.landP||r});if(h==="gale"&&Math.random()<.3){let v=this.aim+Math.PI;f={x:Math.sin(v),z:-Math.cos(v)}}n.spend(h,!1),this.moods(null,"power"),this.ui.say("foe",Ae(ye.spirit[h]),2.4);let d=i.cPow;if(t==="fly"){this.scale=.55;let v=await this.counterWindow(.95);if(this.scale=1,o!==this.token||this.phase!=="fly"&&!v)return;if(v){if(d*=.3,this.stat.counters++,this.gain(14),this.ui.call("COUNTER!",{c:"#5ff4ff",d:.9,sub:Ae(ye[this.hero].counter)}),K.play("perfect"),this.moods("happy","shock"),this.ui.say("foe",Ae(ye.spirit.countered)),h==="bunker"){this.trauma=.3;return}}else this.moods("shock","smug");if(this.phase!=="fly")return}else{if(this.HS.decal(1,u.x,u.z,6,Ed[h],h==="bunker"||h==="growth"?1:0,1),await this.wait(.8),this.HS.noDecal(1),o!==this.token||this.phase!=="aim"&&(h==="bunker"||h==="growth"))return;this.moods("shock","smug")}let p=El(e,h,{target:u,dir:f,avoid:r,power:d});p.ok&&(this.castFx(h,p),this.talk(h)),this.dirty=!0,t==="aim"&&(await this.wait(1.4),o===this.token&&this.phase==="aim"&&this.moods("focus","calm"))}counterWindow(t){return new Promise(e=>{this.counterT=0,this.ui.counter(!0);let i=this.token,n=!1,r=a=>{n||(n=!0,this.counterCb=null,this.ui.counter(!1),e(a))};this.counterCb=()=>r(!0),K.play("lock"),this.wait(t*this.scale).then(()=>i===this.token&&r(!1))})}tapCounter(){this.counterCb&&this.counterCb()}castFx(t,e){let i=Ed[t];if(this.ui.call(Je[t].name.toUpperCase()+"!",{c:"#fff",d:1.1,low:this.mode==="course"}),this.ui.kana(ca[t],8+Math.random()*14,30+Math.random()*14,i),this.trauma=Math.min(1,this.trauma+.42),t==="gale"){K.play("gale");let n=this.W.gust;for(let r=0;r<40;r++){let a=this.cam.position;this.P.add({x:a.x+(Math.random()-.5)*30,y:a.y+Math.random()*6-3,z:a.z+(Math.random()-.5)*30,vx:n.x*1.6,vz:n.z*1.6,vy:Math.random()*2-1,g:0,drag:.2,size:.12,life:1.6,shape:"petal",color:["#fff","#ffc4dc","#c9f29a"][r%3],spin:7})}}if(t==="bunker"&&(K.play("bloom"),this.P.sand(e.x,this.W.T.height(e.x,e.z),e.z,2.2)),t==="growth"&&(K.play("grow"),this.P.petals(e.x,this.W.T.height(e.x,e.z)+2,e.z,60)),t==="warp"){K.play("warp");let n=this.W.T.pin;for(let r=0;r<3;r++)this.P.add({x:n.x,y:this.W.T.height(n.x,n.z)+.6,z:n.z,g:0,size:.5+r,grow:7,life:.8+r*.2,shape:"ring",color:"#9bffb8",fade:1})}t==="tempest"&&(K.play("thunder"),this.bolt=1)}canCast(t){return this.castLock||!["read","ready","swing","fly"].includes(this.phase)||t==="warp"&&!this.warpOk()||t==="tempest"&&this.W.rainT>0?!1:this.sp.can(t,this.phase==="fly")}warpOk(){return Zi(this.W,this.ball)<32||this.plan&&this.plan.shot.club==="putter"}playerCast(t){if(this.mode!=="course")return;let e=this.W;if(!this.canCast(t))return K.play("deny"),this.sp.cds[t]>0?this.ui.toast(`${Je[t].name} recharging: ${Math.ceil(this.sp.cds[t])}s`):t==="warp"&&!this.warpOk()?this.ui.toast("Green Warp needs the ball near the green"):this.sp.energy<this.sp.cost(t,this.phase==="fly")?this.ui.toast("Not enough Spirit"):void 0;let i=this.ret||this.ball,n=this.flowDir||{x:1,z:0},r=El(e,t,{target:i,dir:n,avoid:this.ball});if(!r.ok)return K.play("deny"),this.ui.toast("Nothing can grow there");let a=this.phase==="swing",o=this.phase==="fly";this.sp.spend(t,o),this.stat.casts++,this.castFx(t,r),a&&(this.rattle+=.75,this.stat.timed++,this.ui.toast("Perfect timing! Composure damage up"),K.play("perfect")),this.hurt(hd[t]*(a?ud:o?.6:1)),this.moods("shock","power"),this.ui.say("foe",Ae(ye.ren[t]),2),this.ui.say("me",Ae(ye.spirit[t]),1.8),(this.phase==="ready"||this.phase==="read")&&(this.me.react("shiver"),this.wait(.8).then(()=>{this.phase==="ready"&&(this.me.react(null),this.moods("focus","smug"))}))}hurt(t){let e=this.comp;this.comp=st(this.comp-t,0,100);let i=this.ui.q(".foe").getBoundingClientRect();Math.abs(t)>=1&&this.ui.pts(`${t>0?"-":"+"}${Math.abs(Math.round(t))}`,i.right-62,i.top+2,t>0?"#ff6b86":"#5ff0b0"),e>=35&&this.comp<35&&this.comp>0&&this.ui.say("foe",Ae(ye.ren.low),2.4)}async renTurn(){let t=this.W,e=Ss[this.diff],i=this.ball,n=t.hole,r=this.token;if(i.mode="rest",this.strokes>=n.par){this.over=1,this.ui.call("OVER PAR!",{c:"#ffd83d",d:1.7,sub:"The hole is yours"}),K.play("win"),K.play("cheer",.6),this.moods("sad","happy"),this.me.react("sad"),await this.wait(1.8);return}this.phase="read",this.rattle=0,this.flowSet=!1,this.retSet=!1,this.plan=null,this.path=null,this.view=0,this.me.pose.swing=0,this.me.react("think"),this.trail.set([]),this.placeGolfer(this.me,Math.atan2(t.T.pin.x-i.x,-(t.T.pin.z-i.z))),this.moods("calm","smug"),this.rig=this.rigRen(!0),this.phT="Ren reads the shot",this.phV=1,this.ui.say("foe",Ae(ye.ren.think),1.8);let a=this.t;this.ret={x:t.T.pin.x,z:t.T.pin.z};let o=await this.think();if(r!==this.token)return;await this.until(()=>this.t-a>1.3);let l=(_,T)=>{this.plan=o=_,this.club=_.shot.club,this.aim=_.shot.aim,this.path=_.path,this.landP=_.shot.club==="putter"?_.end:_.land,this.setArc(_.path),this.retSet||(this.ret=_.shot.club==="putter"?{x:_.end.x,z:_.end.z}:{x:(_.land.x+_.end.x)/2,z:(_.land.z+_.end.z)/2}),this.me.setClub(_.shot.club),this.placeGolfer(this.me,_.shot.aim),this.ui.who("foe",null,Pi[_.shot.club].name),T&&this.me.react("point")};l(o,!0),this.phase="ready",this.view=o.shot.club==="putter"?0:1,this.moods("focus"),this.ui.say("foe",Ae(ye.ren[o.shot.club]),1.8),K.play("tap");let c=e.ready*(o.shot.club==="putter"?.75:1),h=c,u=t.version,f=0,d=-1,p=this.t;for(;h>0;){await this.frame();let _=this.t-p;if(p=this.t,h-=_,this.phV=h/c,this.phT=`Ren takes aim: ${Pi[o.shot.club].name}`,c-h>.7&&this.me.pose.react==="point"&&this.me.react(null),this.comp<=0)break;if(t.version!==u&&(u=t.version,f<(this.diff>1?2:1)&&h>.5&&Math.random()<e.replan*(.4+this.comp/100*.6)&&(d=1.15)),d>0&&(d-=_)<=0){d=-1,f++;let T=await this.think();if(r!==this.token)return;l(T),u=t.version,h=Math.max(h,2.1),p=this.t,this.ui.say("foe",Ae(ye.ren.replan),2)}}if(this.comp<=0)return this.breakdown();this.me.react(null),this.phase="swing",this.view=0,this.phT="STRIKE NOW!",this.arc.mat.uniforms.uA.value=.55;let v=o.shot.club==="putter",m=v?1.25:1.45,g=this.t;for(this.rig=this.rigSwing(),this.lineGoal=.35,K.play("whoosh");this.t-g<m;){await this.frame();let _=(this.t-g)/m;this.phV=1-_,this.me.pose.swing=-Ye(st(_*1.25))*(v?st(o.shot.power+.25,.3,1):st(o.shot.power+.15))}if(this.lineGoal=0,this.arc.mat.uniforms.uA.value=.95,this.comp<=0)return this.breakdown();let y=Mh(t,i,o,this.comp,this.rattle,e.skill),E=this.comp>88&&o.shot.club==="driver"&&this.rattle===0&&y.quality>.8;E&&(this.ui.cut({who:"ren",mood:"power",text:"AZURE DRIVE!",sub:"Unrattled and dangerous",bg:"#1794d8",right:!0,d:1.3}),K.play("spirit"),await this.wait(1.1)),await this.strike(y,{perfect:y.quality>.85,good:y.quality>.5,spirit:E,err:0,ai:!0}),r===this.token&&(this.phT="Ball in play: last chance",await this.fly(),r===this.token&&await this.after(o))}async breakdown(){this.phase="over",this.stat.broke=1,this.moods("broken","happy"),this.me.pose.swing=0,this.me.react("sad"),this.rig=this.rigFace(),this.arc.set([]),this.ui.crack(),K.play("break"),this.trauma=.9,await this.wait(.35),this.ui.cut({who:"ren",mood:"broken",text:"COMPOSURE BREAK!",sub:Ae(ye.ren.broke),bg:"#7a4dff",d:2}),K.play("win"),await this.wait(2.3),this.over=2}async strike(t,e){let i=e.ai?"#ff4f8b":Ne[this.hero].col,n=e.ai?null:ye[this.hero].calls,r=this.me,a=t.club==="putter",o=r.pose.swing,l=this.ball;this.shotFrom={x:l.x,y:l.y,z:l.z},a||K.play("whoosh");let c=0,h=a?.3:.15,u=this.t;for(;c<h;){await this.frame(),c+=this.t-u,u=this.t;let d=st(c/h);r.pose.swing=o*(1-d*d)}r.pose.swing=0,r.update(0),nr(l,this.W,t),this.strokes++,this.arc.set([]),this.HS.noDecal(0),this.HS.noDecal(1),this.tr=[],this.phase="fly",this.acc=0,this.shot=t,this.fin=a?st(t.power+.25,.3,1):st(t.power+.12,.35,1),this.finT=0,this.trail.mat.uniforms.uCol2.value.set(e.spirit?i:e.perfect?"#ffd83d":"#5ff4ff"),this.trail.mat.uniforms.uW.value=e.spirit?13:8;let f=l.y+.05;if(a)K.play("putt"),this.P.dust(l.x,f,l.z,.4);else{let d=t.power*(e.spirit?1.4:1);K.play("hit",.6+.4*d),e.spirit&&K.play("spirit"),this.P.impact(l.x,f,l.z,e.spirit?i:"#ffd83d",.6+d*.6),this.P.dust(l.x,f,l.z,1.2),this.hitStop(e.spirit?.16:e.perfect?.11:.06),this.trauma=Math.min(1,.25+d*.4),this.ui.flash(),this.ui.kana(ca.hit,60+Math.random()*14,26,"#ffd83d"),this.lineK=1,this.lineGoal=t.power>.8?.5:.15}e.ai?e.spirit||e.good&&!a?this.ui.call(e.perfect?"CLEAN HIT!":"SOLID!",{c:"#9fe8ff",d:.95}):a||this.ui.call("SHAKY!",{c:"#ff8fb0",d:.95}):e.perfect?(this.ui.call(a?n.pure:e.spirit?Ne[this.hero].drive+"!":n.perfect,{c:"#ffd83d",d:1.05}),K.play("perfect")):e.good?this.ui.call(a?n.roll:n.good,{d:1}):this.ui.call(e.err>0?"HOOK!":"SLICE!",{c:"#ff8fb0",d:1}),!e.ai&&!a&&this.talk(e.perfect?"perfect":e.good?"good":"bad",1.6),this.rig=a?this.rigPutt():this.rigFlight()}hitStop(t){this.stop=Math.max(this.stop,t)}async fly(){await this.until(()=>this.ball.mode==="done"),this.lineGoal=0,this.scale=1}ballEvent(t,e){let i=this.ball,n=i.y;if(t==="bounce")e.surf==="sand"?(K.play("sand"),this.P.sand(i.x,n,i.z,1.2),this.ui.kana(ca.sand,58,36,"#ffd978"),this.trauma=Math.min(1,this.trauma+.35)):e.imp>1.2&&(K.play("bounce",st(e.imp/14,.2,1)),this.P.dust(i.x,n,i.z,st(e.imp/14,.3,1.4))),e.first&&(this.lineGoal=0);else if(t==="splash")K.play("splash"),K.play("gasp"),this.P.splash(i.x,this.W.T.level,i.z),this.HS.ripple(i.x,i.z),this.ui.kana(ca.splash,58,34,"#8fe3ff"),this.trauma=.5;else if(t==="tree"){K.play("tree");let r=this.form==="neon";this.P.petals(i.x,n,i.z,30,this.form==="storm"?["#5fae72","#8fd08f"]:r?["#ff8bea","#5ff4ff"]:void 0),this.ui.kana(ca.tree,60,34,"#ff9cc6"),this.trauma=Math.min(1,this.trauma+.3)}else t==="pin"?(K.play("pin"),this.P.impact(i.x,n,i.z,"#ffd83d",.7),this.ui.call("PIN SEEKER!",{c:"#ffd83d",d:1}),this.hitStop(.08)):t==="lip"?(K.play("lip"),K.play("gasp"),this.ui.call("LIP OUT!",{c:"#ff8fb0",d:1})):t==="cup"&&this.holeOut()}holeOut(){let t=this.ball,e=this.shotFrom,i=this.hc=dd({strokes:this.strokes,par:this.W.hole.par,club:this.shot.club,metres:St(t.x-e.x,t.z-e.z),course:this.mode==="course"}),n=i.hype,r=this.soft();this.counterCb&&(this.counterCb=null,this.ui.counter(!1)),this.cupT=0,this.tr=[],this.ui.show(!1),this.rig=this.rigCup(n),this.standBy(),K.play("cup",n),!r&&(this.hitStop([.12,.18,.26,.34,.44][n]),this.trauma=.12+n*.07,n&&(this.lineInk=1,this.lineK=.45+n*.14,this.lineGoal=this.lineK))}soft(){return!!window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches}standBy(){let t=this.W.T.pin,e=this.shotFrom,i=this.W.T,n=St(e.x-t.x,e.z-t.z),r=n>.3?{x:(e.x-t.x)/n,z:(e.z-t.z)/n}:{x:-Math.sin(this.aim),z:Math.cos(this.aim)};this.cupA=r;let a=st(n,1.7,2.3),o=this.tall?.3:0,l=t.x+r.x*a-r.z*o,c=t.z+r.z*a+r.x*o,h={x:0,z:0};i.grad(l,c,h),this.me.place(l,i.height(l,c),c,Math.atan2(-r.z,-r.x),se(-h.x,1,-h.z).normalize())}async celebrate(){let t=this.hc,e=t.hype,i=t.over,n=this.mode==="course",r=n?"ren":this.hero,a=this.W.T.pin,o=this.W.T.height(a.x,a.z),l=this.soft(),c=[2,2.2,2.8,3.2,4][e],h=ye[r];this.me.pose.swing=0,await this.wait(.05),this.over=n?i>0?1:i<0?-1:0:3,this.lineInk=0,this.me.react(i>0&&e<2?"sad":"cheer"),this.moods(i<=0||e>1?"happy":"sad",n?i<0?"angry":i>0?"happy":"calm":i<0?"shock":"smug"),this.HS.burst(e,t.c),this.P.jackpot(a.x,o+.12,a.z,e,t.c),e&&!l&&(this.ui.flash(),this.lineK=1,this.lineGoal=.2+e*.13,this.trauma=.25+e*.1),this.ui.hype(t,c),K.fanfare(e),e?K.play("cheer",.4+e*.17):K.play("gasp"),await this.wait(e?.6:.45),this.lineGoal=e>2?.3:0,e>1?this.ui.cut({who:r,mood:e>2?"power":"happy",text:Ae(h.cup),sub:Ne[r]?.short||"Ren",bg:Ne[r]?.col||"#1794d8",right:n,low:1,d:c-.7}):this.ui.pop({who:r,mood:i>0?"sad":"happy",text:Ae(i>0?h.over:h.par),bg:Ne[r]?.col||"#1794d8"},c-.5),e>2&&(await this.wait(.55),this.P.jackpot(a.x,o+.12,a.z,e-2,"#fff3b0"),e>3&&(await this.wait(.8),this.HS.burst(2,t.c),this.P.jackpot(a.x,o+.12,a.z,3,t.c))),await this.wait(c-.5-(e>2?.55:0)-(e>3?.8:0)),this.lineGoal=0}async after(t){let e=this.W,i=this.ball,n=e.hole,r=this.mode==="course",a=this.shotFrom,o=this.shot.club,l=fd(e,a,i,o,t);this.phase="after";let c=St(i.x-a.x,i.z-a.z),h=Zi(e,i);if(o==="driver"&&(this.stat.best=Math.max(this.stat.best,c)),r&&(this.hurt(-l.d),this.phT=""),l.tag==="cup")return this.celebrate();let u=l.tag==="water"||l.tag==="ob",f=l.d>0,d={water:["SPLASH!","#8fe3ff","+1 penalty"],ob:["OUT OF BOUNDS","#ff8fb0","+1 penalty"],sand:["BUNKERED!","#ffd978"],jungle:["SWALLOWED!","#ff9cc6"],tree:["TIMBER!","#ff9cc6"],pin:["PINPOINT!","#ffd83d",ir(h)+" ft to the pin"],green:["ON THE GREEN!","#9bffb8"],fairway:[`${Yi(c)} YARDS!`,"#fff","Fairway"],rough:["IN THE ROUGH","#c9f29a"],short:["SHORT...","#fff"],missputt:["MISSED!","#ff8fb0",ir(h)+" ft left"],lipout:["SO CLOSE!","#ff8fb0"]}[l.tag];if(this.ui.call(d[0],{c:d[1],sub:d[2],d:1.5}),this.moods(f?"happy":u?"shock":"sad",f?r?"angry":"calm":"happy"),this.me.react(f?"cheer":"sad"),f?K.play("cheer",.55):u||K.play("gasp"),r?f?this.ui.say("foe",Ae(ye.ren.good)):(this.ui.say("foe",Ae(ye.ren.bad)),this.ui.say("me",Ae(ye.spirit.bad))):(this.ui.say("foe",Ae(f?ye.spirit.good:ye.spirit.bad)),this.talk(f?"land":"miss"),this.gain({pin:22,green:14,fairway:10}[l.tag]||4)),await this.wait(1.7),u?(this.strokes++,this.stat.penal++,this.ball=dn(a.x,e.T.height(a.x,a.z),a.z)):this.ball=dn(i.x,e.T.height(i.x,i.z),i.z),r&&this.comp<=0)return this.breakdown();!r&&this.strokes>=n.par+4&&(this.over=4,this.ui.call("PICK UP",{c:"#ff8fb0",d:1.5,sub:"The Course keeps this one"}),K.play("lose"),await this.wait(1.6))}async holeResult(t){let e=Oi[t],i=this.mode==="course",n=this.strokes+(this.over===1&&this.ball.result!=="cup"?1:0),r=n-e.par,a=this.over===2,o=this.rec[t]={strokes:n,broke:a,over:this.over===1&&this.ball.result!=="cup",win:i?a||this.over===1?1:r<0?-1:0:0},l,c,h,u;if(i)l=o.win>0?"Course wins!":o.win<0?"Ren wins":"Halved",c=o.win<0?"ren":"spirit",h=o.win<0?"happy":o.win>0?"power":"calm",u=o.win>0?a?"Ren sat down in the grass and refused to get up.":`"${Ae(ye.spirit.win)}"`:o.win<0?'Ren tips the visor. "Nice try, grass."':"Par. Nobody bends today.";else{l=Nh(n,e.par).replace(/^DOUBLE$/,"DOUBLE BOGEY"),c=this.hero,h=r<0?"happy":r===0?"calm":"sad";let d=ye[this.hero].hole;u=r<0?d.under(Ae(ye.spirit.lose)):r===0?d.par():d.over(Ae(ye.spirit.win)),this.over===4&&(o.strokes=e.par+4)}this.paused=!0,this.canResume=!1;let f=t===Oi.length-1;return new Promise(d=>{let p=v=>{this.paused=!1,this.ui.closeScreen(),K.play("tap"),d(v)};this.ui.result({who:c,mood:h,form:this.form,head:l,quote:u,card:this.ui.card(Oi,this.rec,this.mode,t),btns:[["again","Replay hole"],["next",f?"Final results":"Next hole",1]]}),this.ui.bind({next:()=>p("next"),again:()=>{this.rec.length=t,p("again")}})})}finalResult(){let t=this.mode==="course",e=this.rec,i=this.stat;this.playing=!1,this.state="final";let n,r,a,o,l,c=[];if(t){let h=e.filter(f=>f.win>0).length,u=e.filter(f=>f.win<0).length;l=h===3?"S":h===2?"A":h>u?"B":h===u?"C":"D",n=h>u?"The Course prevails!":h===u?"All square":"Ren conquers you",r=h>=u?"spirit":"ren",a=h>u?"power":h===u?"calm":"happy",o=h>u?"Every blade of grass is laughing.":h===u?"The turf nods. Ren nods back.":"A pin flag, a grin, and a long walk home for the grass.",(this.best.course==null||h>this.best.course)&&(this.best.course=h,c.push("New best!")),c.push(`Powers cast: ${i.casts}`,`Perfect timings: ${i.timed}`,`Breakdowns: ${e.filter(f=>f.broke).length}`)}else{let h=e.reduce((f,d,p)=>f+d.strokes-Oi[p].par,0);l=h<=-3?"S":h<=-1?"A":h<=1?"B":h<=4?"C":"D",n=`Round: ${Nl(h)}`,r=this.hero,a=h<0?"happy":h<=1?"calm":"sad";let u=ye[this.hero].round;o=h<0?u.under:h<=1?u.even:u.over,(this.best.golfer==null||h<this.best.golfer)&&(this.best.golfer=h,c.push("New best!")),c.push(`Longest drive: ${Yi(i.best)}y`,`Perfect strikes: ${i.perfect}`,`Counters: ${i.counters}`,`Penalties: ${i.penal}`)}gn.set("fs-best",this.best),K.play(l<"C"||l==="S"?"win":"lose"),(l<"C"||l==="S")&&K.play("cheer"),this.me.react(r==="spirit"?"sad":"cheer"),this.rig=this.rigFace(),this.ui.result({who:r,mood:a,form:this.form,head:n,quote:o,stats:[`Rank ${l}`,`${Ss[this.diff].name}`,...c],card:this.ui.card(Oi,e,this.mode,-1),btns:[["title","Title"],["swap",t?"Play as Golfer":"Play as Course"],["again","Play again",1]]}),this.ui.bind({title:()=>this.toTitle(),again:()=>this.begin(this.mode),swap:()=>this.begin(t?"golfer":"course")})}get tall(){return this.W2<this.H2*.8}safe(t,e=.9){let i=this.W.T;return t.y=Math.max(t.y,Math.max(i.height(t.x,t.z),i.level)+e),t}clearOf(t,e,i,n){for(let r=i;r>2.4;r-=.7){let a=t.x-e.x*r,o=t.z-e.z*r,l=this.W.treesNear(a,o),c=!0;if(l)for(let h of l)St(a-h.x,o-h.z)<h.R*.95&&t.y+n>h.y+h.cy-h.ch-.6&&(c=!1);if(c)return r}return 2.4}scout(t,e,i){let n=St(i.x-t.x,i.z-t.z),r=st(n*.42,9,this.tall?62:50),a=st(n*.24,5,36),o=Math.max(this.W.T.height(i.x,i.z),this.W.T.level);return{p:this.safe(se(i.x-e.x*r,o+a,i.z-e.z*r),4),l:se(i.x+e.x*6,o-(this.tall?4:1),i.z+e.z*6),f:this.tall?62:50,k:3.6}}rigScout(){let{x:t,z:e,a:i,D:n}=this.sc,r=this.club==="putter",a=r?st(n*.8,3.6,13):this.tall?st(n*.42,10,66):st(n*.36,9,56),o=a*(r?.85:.8),l=Math.max(this.W.T.height(t,e),this.W.T.level),c=this.tall?.1:.05;return{p:this.safe(se(t-i.x*a,l+o,e-i.z*a),r?2:4),l:se(t,l-a*c,e),f:this.tall?60:48,k:4.5}}rigAddress(t){return()=>{let e=this.ball,i={x:Math.sin(this.aim),z:-Math.cos(this.aim)},n=this.club==="putter",r=t?99:9;if(t=!1,this.view&&this.sc)return this.hold?{p:this.cp,l:this.cl,f:this.fov,k:1}:this.rigScout();let a=this.tall,o=n?a?4.6:3.5:a?6.4:5.2,l=n?a?2.3:1.75:a?2.7:2.15,c=this.clearOf(e,i,o,l),h=-i.z,u=i.x,f=n?.35:a?.1:.75,d=Zi(this.W,e),p=n?Math.min(d*.55,6):22;return{p:this.safe(se(e.x-i.x*c+h*f,e.y+l,e.z-i.z*c+u*f)),l:se(e.x+i.x*p+h*f*.3,n?e.y+(a?-.3:.05):Math.max(e.y-.9,Y(e.y,this.W.T.height(e.x+i.x*p,e.z+i.z*p),.35))+(a?.1:.9),e.z+i.z*p+u*f*.3),f:a?62:50,k:r}}}rigRen(t){let e=0;return i=>{e+=i;let n=t?99:4;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=this.club==="putter"&&this.phase!=="read";if(this.view&&this.plan)return this.scout(r,a,this.landP);if(this.phase==="read"){let d=Math.atan2(this.W.T.pin.x-r.x,-(this.W.T.pin.z-r.z));a.x=Math.sin(d),a.z=-Math.cos(d)}let l=-a.z,c=a.x,h=this.tall,u=this.clearOf(r,a,o?h?5.2:4.4:h?7:6,2.5),f=1.1+Math.sin(e*.3)*.4;return{p:this.safe(se(r.x-a.x*u+l*f,r.y+(o?2.7:2.6),r.z-a.z*u+c*f)),l:se(r.x+a.x*(o?3.4:12),r.y+(o?.1:.8),r.z+a.z*(o?3.4:12)),f:h?62:50,k:n}}}rigSwing(){let t=!0,e=0;return i=>{e+=i;let n=t?99:5;t=!1;let r=this.ball,a={x:Math.sin(this.aim),z:-Math.cos(this.aim)},o=-a.z,l=a.x,c=3.3-e*.45,h=this.tall;return this.view?this.scout(r,a,this.landP):{p:this.safe(se(r.x+o*c*.72+a.x*c*.8,r.y+.75,r.z+l*c*.72+a.z*c*.8),.4),l:se(r.x-o*.55,r.y+(h?1.75:1.3),r.z-l*.55),f:h?60:46,k:n}}}rigFlight(){let t={...this.shotFrom},e={x:Math.sin(this.shot.aim),z:-Math.cos(this.shot.aim)},i=0,n=this.mode==="course";return r=>{i+=r;let a=this.ball,o=St(a.vx,a.vz);if(o>4&&(e.x=tr(e.x,a.vx/o,1.6,r),e.z=tr(e.z,a.vz/o,1.6,r)),i<.42&&!n)return{p:this.safe(se(t.x-e.x*5.4-e.z*.7,t.y+1.7,t.z-e.z*5.4+e.x*.7)),l:se(a.x,a.y,a.z),f:58,k:12};let l=a.mode!=="air",c=l?6:11,h=l?2.8:st(4-a.vy*.12,1.5,7),u={p:this.safe(se(a.x-e.x*c,a.y+h,a.z-e.z*c),1.4),l:se(a.x+e.x*(l?1:7),a.y-(l?0:.8),a.z+e.z*(l?1:7)),f:this.tall?64:56,k:n?99:5.5};return n=!1,u}}rigPutt(){let t={x:Math.sin(this.aim),z:-Math.cos(this.aim)},e=this.mode==="course";return()=>{let i=this.ball,n=this.W.T.pin,r=Zi(this.W,i),a=Zt(3.5,.6,r),o=e?99:3.2;e=!1;let l={p:this.safe(se(i.x-t.x*Y(3.4,2.1,a)-t.z*1.25,i.y+Y(1.9,1.15,a),i.z-t.z*Y(3.4,2.1,a)+t.x*1.25),.6),l:se(Y(i.x,n.x,.45),i.y,Y(i.z,n.z,.45)),f:this.tall?60:50,k:o};return r<1&&St(i.vx,i.vz)<2.2&&this.phase==="fly"?this.scale=.5:this.counterCb||(this.scale=1),l}}rigCup(t){let e=0,i=[.2,.26,.34,.42,.52][t];return n=>{e+=n;let r=this.W.T.pin,a=this.W.T.height(r.x,r.z),o=this.cupA,l=this.tall,c=st(e/i),h=(f,d,p)=>{let v=Math.cos(p),m=Math.sin(p);return this.safe(se(r.x-(o.x*v-o.z*m)*f,a+d,r.z-(o.x*m+o.z*v)*f),.35)};if(c<1)return{p:h(Y(1.9,1.35,Ye(c)),Y(1.15,.8,Ye(c)),.5),l:se(r.x,a+.02,r.z),f:l?52:40,k:99};let u=e-i;return{p:h((l?4.3:3.7)+u*.12,(l?1.75:1.35)+u*.05,.5+u*.05),l:se(r.x+o.x*.5,a+(l?1.3:.98),r.z+o.z*.5),f:l?58:50,k:7}}}rigFace(){let t=0,e=!0;return i=>{t+=i;let n=this.me.root.position,r=Math.PI-(this.aim||0)-1.9+t*.12,a=this.tall?3.6:2.9,o=e?99:3;return e=!1,{p:this.safe(se(n.x+Math.sin(r)*a,n.y+1.3,n.z+Math.cos(r)*a),.5),l:se(n.x,n.y+1.05,n.z),f:48,k:o}}}update(t){if(K.tick(),this.op)return this.op.update(t);if(this.paused||!this.W){this.idleDt=t;return}let e=t;this.stop>0?(this.stop-=t,e=t*.04):e=t*this.scale,this.t+=e;let i=this.W,n=this.ball;if(this.phase==="aim"){let r=(this.nud||0)+(this.keys.arrowright?1:0)-(this.keys.arrowleft?1:0);r&&!this.g.phase&&this.mode==="golfer"&&(this.aim+=r*e*(this.club==="putter"?.1:.24)*(this.keys.shift?.3:1),this.dirty=!0);let a=(this.keys.arrowup?1:0)-(this.keys.arrowdown?1:0);a&&!this.g.phase&&this.mode==="golfer"&&this.moreRange(a*e*(this.keys.shift?.07:.24)),this.dragTick(t)}if(this.mode==="course"&&this.playing){let r=(this.keys.d||this.keys.arrowright?1:0)-(this.keys.a||this.keys.arrowleft?1:0);if(r&&this.flowDir){let a=Math.atan2(this.flowDir.x,-this.flowDir.z)+r*e*2.6;this.flowDir={x:Math.sin(a),z:-Math.cos(a)},this.flowSet=!0}}if(this.gaugeTick(e),this.tickWaits(e),this.cupT!=null&&(this.cupT+=e),this.phase==="fly"&&n.mode!=="done"){this.acc+=e;let r=0;for(;this.acc>=$e&&n.mode!=="done"&&r++<24;)this.acc-=$e,_s(n,i,(a,o)=>this.ballEvent(a,o)),(r%2===0||n.mode==="done")&&this.tr.push(n.x,n.y+.05,n.z);this.tr.length>270&&this.tr.splice(0,this.tr.length-270),this.trail.set(this.tr),this.finT+=e}if(this.phase==="fly"){let r=st(this.finT/(this.shot.club==="putter"?.5:.42));this.me.pose.swing=this.fin*Ye(r),this.finT>1.7&&this.me.pose.react==null&&this.shot.club!=="putter"&&(this.me.pose.swing=this.fin)}if(this.playing&&this.phase&&this.phase!=="intro"){let r=i.wind.x;i.update(e),(this.mode==="golfer"?this.phase==="aim"||this.phase==="fly":["read","ready","swing","fly","after"].includes(this.phase))&&this.sp.update(this.mode==="golfer"&&this.phase==="aim"&&this.g.phase?0:e),this.mode==="course"&&i.rainT>0&&this.phase!=="over"&&(this.comp=st(this.comp-.35*e,0,100)),n.mode!=="roll"&&n.mode!=="air"&&n.result!=="water"&&(n.y=n.result==="cup"?i.T.height(n.x,n.z)-.12:i.T.height(n.x,n.z))}else i.update(e*1e-4);if(this.mode==="golfer"&&this.phase==="aim"){i.version!==this.wv&&(this.wv=i.version,(this.diff===0||i.bunkers.length+i.patches.length)&&(this.dirty=!0));let r=i.bunkers.some(a=>a.grow<1)||i.tilt.x!==this._tx;this._tx=i.tilt.x,(this.dirty||r)&&!this.g.phase&&(this.dirty=!1,this.preview(),this.placeGolfer(this.me,this.aim))}if(this.mode==="course"&&this.playing)if(["ready","swing"].includes(this.phase)&&this.landP?this.HS.decal(0,this.landP.x,this.landP.z,this.club==="putter"?.55:4,"#ffffff",.95,0):this.HS.noDecal(0),this.ret&&["read","ready","swing","fly"].includes(this.phase)){let o=this.club==="putter"?1.3:6;if(this.HS.decal(1,this.ret.x,this.ret.z,o,"#ff4fd8",1,1),this.flowDir){let l=[],c=o*2.2;for(let h=0;h<=14;h++){let u=h/14,f=this.ret.x+this.flowDir.x*c*(.35+u),d=this.ret.z+this.flowDir.z*c*(.35+u);l.push(f,i.T.height(f,d)+.25+Math.sin(u*3.14)*c*.08,d)}this.flow.set(l)}}else this.HS.noDecal(1),this.flow.set([]);this.HS.tu.uGrid.value=tr(this.HS.tu.uGrid.value,this.playing&&!this.hc&&(this.club==="putter"&&this.phase!=="after"||this.mode==="course"&&this.warpOk())?1:0,5,e);for(let r in this.golfers)(this.golfers[r].root.visible||this.golfers[r]===this.me)&&this.golfers[r].update(e);this.bolt>0?(this.bolt-=e*1.6,Ht.uFlash.value=this.bolt>.75||this.bolt>.35&&this.bolt<.5?.8*this.bolt:0):(Ht.uFlash.value=0,i.rainT>0&&Math.random()<e*.16&&(this.bolt=.8,K.play("thunder"))),K.weather(St(i.wind.x,i.wind.z),i.rain),this.P.update(e,this.cam,i.wind),this.phase==="fly"&&n.mode==="air"&&Math.random()<e*40&&this.P.add({x:n.x,y:n.y,z:n.z,g:-1,size:.06,grow:.1,life:.5,shape:"star",color:this.trail.mat.uniforms.uCol2.value.getHex(),spin:5}),this.camera(t),this.playing&&this.phase&&this.refreshHud()}camera(t){if(!this.rig)return;let e=this.rig(t),i=1-Math.exp(-e.k*t);e.k>=99?(this.cp.copy(e.p),this.cl.copy(e.l),this.fov=e.f):(this.cp.lerp(e.p,i),this.cl.lerp(e.l,Math.min(1,i*1.25)),this.fov=Y(this.fov,e.f,i)),this.playing&&this.safe(this.cp,.35),this.trauma=Math.max(0,this.trauma-t*1.5),this.shT+=t*30;let n=this.trauma**2,r=this.cam;r.position.copy(this.cp),r.fov=this.fov,r.up.set(0,1,0),r.lookAt(this.cl),this._look=(this._look||se()).copy(this.cl).sub(this.cp).normalize(),r.rotateZ(.05*n*Math.sin(this.shT*1.1)),r.rotateX(.018*n*Math.sin(this.shT*2.3)),r.rotateY(.018*n*Math.sin(this.shT*1.7));let a=this.playing?(this.tall?.105:this.H2<540?.05:.045)*this.H2:0;a?r.setViewOffset(this.W2,this.H2,0,a,this.W2,this.H2):r.clearViewOffset(),r.updateProjectionMatrix(),r.updateMatrixWorld()}render(){if(this.op)return this.op.render();if(!this.HS)return;let t=this.ball,e=this.cam;Ht.uPx.value=2*Math.tan(e.fov*Math.PI/360)/this.H2;let i=St(e.position.x-t.x,e.position.y-t.y,e.position.z-t.z),n=Math.max(.055,i*Ht.uPx.value*(this.phase==="fly"?5.2:3.6));this.ballMesh.scale.setScalar(n),this.ballMesh.position.set(t.x,t.y+n*.95,t.z);let r=t.mode==="done"&&t.result==="cup";if(r){let h=this.cupT,u=Math.max(0,1-h*3.5)*.09,f=.075;this.ballMesh.scale.setScalar(f),this.ballMesh.position.set(t.x+Math.cos(h*34)*u,this.W.T.height(t.x,t.z)+f*.9-h*.5,t.z+Math.sin(h*34)*u)}this.ballMesh.visible=!(t.mode==="done"&&(t.result==="water"||r&&this.cupT>.34));let a=this.W.T.height(t.x,t.z),o=t.y-a;this.ballSh.visible=this.ballMesh.visible&&!r&&a>this.W.T.level-.1,this.ballSh.position.set(t.x,a+.03,t.z),this.ballSh.scale.setScalar(n*(1.15+Math.min(o,30)*.03));let l=St(e.position.x-this.W.T.pin.x,e.position.z-this.W.T.pin.z);this.HS.beacon.material.uniforms.uA.value=this.playing?Zt(10,40,l):0;let c=st(l*.02,.66,3.2);if(this.me&&this.playing){let h=this.me.root.position;this.me.root.visible=St(h.x-e.position.x,h.z-e.position.z)>1.75}this.HS.pole.scale.set(c,c,c),this.HS.pole.visible=!(this.ball.result==="cup"&&this.ball.mode==="done"),this.HS.update(this.paused?this.pt=(this.pt||this.t)+.016:this.pt=this.t,e),this.r.render(this.scene,e),this.speedLines()}speedLines(){let t=this.lctx,e=this.lines.width,i=this.lines.height;if(this.lineK=Y(this.lineK,this.paused?0:this.lineGoal,.12),this.lineK<.02){this._ld&&t.clearRect(0,0,e,i),this._ld=0;return}this._ld=1,t.clearRect(0,0,e,i);let n=this.lineInk||this.hc&&this.phase==="after"?this.toScreen({...this.W.T.pin,y:this.W.T.height(this.W.T.pin.x,this.W.T.pin.z)}):null,r=n?n.x:e/2,a=n?n.y:i*.45,o=St(e,i)*.6,l=this.lineInk,c=Math.round((l?84:54)*Math.min(1,this.lineK*1.3));t.fillStyle=l?"#1d1233":"#fff",t.globalAlpha=Math.min(l?.95:.85,this.lineK*1.1),t.beginPath();for(let h=0;h<c;h++){let u=Math.random()*6.283,f=o*((l?.44:.62)+Math.random()*.3),d=.004+Math.random()*.012;t.moveTo(r+Math.cos(u)*f,a+Math.sin(u)*f),t.lineTo(r+Math.cos(u-d)*o*1.4,a+Math.sin(u-d)*o*1.4),t.lineTo(r+Math.cos(u+d)*o*1.4,a+Math.sin(u+d)*o*1.4)}t.fill(),t.globalAlpha=1}},dv=s=>{let t=new Array(s.length);for(let e=0;e<s.length;e+=3)t[e]=s[e],t[e+1]=s[e+1]+.12,t[e+2]=s[e+2];return t};var Ad=document.getElementById("ui"),ws=document.createElement("div");ws.id="load";ws.className="scr";ws.textContent="Waking the course...";Ad.append(ws);var pv=()=>{try{let s=new zl(document.getElementById("gl"),document.getElementById("lines"),Ad);window.__game=s,window.__audio=K,s.ui.sound(K.muted),s.start(),ws.classList.add("off"),setTimeout(()=>ws.remove(),500)}catch(s){ws.textContent="This game needs WebGL 2. Try a current browser.",console.error(s)}};requestAnimationFrame(()=>setTimeout(pv,30));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
