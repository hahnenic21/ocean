(()=>{var yu=0,Il=1,Mu=2;var Ll=1,Co=2,Gn=3,ni=0,en=1,be=2,ci=0,Vi=1,li=2,Dl=3,Ul=4,Ro=5,Vn=100,bu=101,Su=102,wu=103,Tu=104,Eu=200,aa=201,Au=202,Cu=203,to=204,eo=205,Ru=206,Pu=207,Iu=208,Lu=209,Du=210,Uu=211,Nu=212,Fu=213,Ou=214,Po=0,Io=1,Lo=2,Hi=3,Do=4,Uo=5,No=6,Fo=7,Nl=0,Bu=1,zu=2,Un=0,ku=1,Vu=2,Hu=3,Gu=4,Wu=5,Xu=6,qu=7;var Fl=300,Ki=301,ji=302,Oo=303,Bo=304,oa=306,Ei=1e3,kn=1001,no=1002,rn=1003,Yu=1004;var ca=1005;var an=1006,zo=1007;var ln=1008;var vn=1009,Ol=1010,Bl=1011,$s=1012,ko=1013,Wn=1014,Nn=1015,hi=1016,Vo=1017,Ho=1018,Zs=1020,zl=35902,kl=35899,Vl=1021,Hl=1022,Cn=1023,Fs=1026,Js=1027,Ks=1028,Go=1029,Gl=1030,Wo=1031;var Xo=1033,la=33776,ha=33777,ua=33778,da=33779,qo=35840,Yo=35841,$o=35842,Zo=35843,Jo=36196,Ko=37492,jo=37496,Qo=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,cc=37817,lc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,vc=36284,xc=36285,_c=36286;var Nr=2300,io=2301,ja=2302,Ml=2400,bl=2401,Sl=2402;var $u=3200,Zu=3201;var Wl=0,Ju=1,ui="",Ue="srgb",Gi="srgb-linear",Fr="linear",de="srgb";var ki=7680;var wl=519,Ku=512,ju=513,Qu=514,Xl=515,td=516,ed=517,nd=518,id=519,Tl=35044;var ql="300 es",Ln=2e3,Or=2001;var ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Ir=Math.PI/180,Wi=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function Yl(i,t){return(i%t+t)%t}function pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mf(i,t,e){return i!==t?(e-i)/(t-i):0}function Lr(i,t,e){return(1-e)*i+e*t}function gf(i,t,e,n){return Lr(i,t,1-Math.exp(-e*n))}function vf(i,t=1){return t-Math.abs(Yl(i,t*2)-t)}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function yf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mf(i,t){return i+Math.random()*(t-i)}function bf(i){return i*(.5-Math.random())}function Sf(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wf(i){return i*Ir}function Tf(i){return i*Wi}function Ef(i){return(i&i-1)===0&&i!==0}function Af(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Us(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $l={DEG2RAD:Ir,RAD2DEG:Wi,generateUUID:js,clamp:ee,euclideanModulo:Yl,mapLinear:pf,inverseLerp:mf,lerp:Lr,damp:gf,pingpong:vf,smoothstep:xf,smootherstep:_f,randInt:yf,randFloat:Mf,randFloatSpread:bf,seededRandom:Sf,degToRad:wf,radToDeg:Tf,isPowerOfTwo:Ef,ceilPowerOfTwo:Af,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Rf,normalize:Qe,denormalize:Us},xt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},me=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==g){let m=1-o,p=c*f+l*u+h*g+d*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),w=Math.atan2(R,p*b);m=Math.sin(m*w)/R,o=Math.sin(o*w)/R}let y=o*b;if(c=c*m+f*y,l=l*m+u*y,h=h*m+g*y,d=d*m+v*y,m===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-o*u,t[e+2]=l*g+h*u+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zc.copy(this).projectOnVector(t),this.sub(Zc)}reflect(t){return this.sub(Zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new O,Zh=new me,$t=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],M=s[4],y=s[7],R=s[2],w=s[5],T=s[8];return r[0]=a*v+o*b+c*R,r[3]=a*m+o*M+c*w,r[6]=a*p+o*y+c*T,r[1]=l*v+h*b+d*R,r[4]=l*m+h*M+d*w,r[7]=l*p+h*y+d*T,r[2]=f*v+u*b+g*R,r[5]=f*m+u*M+g*w,r[8]=f*p+u*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Jc.makeScale(t,e)),this}rotate(t){return this.premultiply(Jc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new $t;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Os("canvas");return i.style.display="block",i}var Jh={};function Bs(i){i in Jh||(Jh[i]=!0,console.warn(i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:t,whitePoint:n,transfer:Fr,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),i}var ae=Pf();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ys===void 0&&(ys=Os("canvas")),ys.width=t.width,ys.height=t.height;let s=ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ys}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},If=0,zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Kc(s[a].image)):r.push(Kc(s[a]))}else r=Kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,jc=new O,qe=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=an,a=ln,o=Cn,c=vn,l=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=js(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Fl;qe.DEFAULT_ANISOTROPY=1;var ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(u+1)/2,R=(p+1)/2,w=(h+f)/4,T=(d+v)/4,A=(g+m)/4;return M>y&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=T/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=A/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Br=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ks=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Ia.subVectors(this.max,wr),Ms.subVectors(t.a,wr),bs.subVectors(t.b,wr),Ss.subVectors(t.c,wr),_i.subVectors(bs,Ms),yi.subVectors(Ss,bs),Fi.subVectors(Ms,Ss);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Fi.z,Fi.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Fi.z,0,-Fi.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Fi.y,Fi.x,0];return!Qc(e,Ms,bs,Ss,Ia)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,Ms,bs,Ss,Ia))?!1:(La.crossVectors(_i,yi),e=[La.x,La.y,La.z],Qc(e,Ms,bs,Ss,Ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new O,new O,new O,new O,new O,new O,new O,new O],Rn=new O,Pa=new Hn,Ms=new O,bs=new O,Ss=new O,_i=new O,yi=new O,Fi=new O,wr=new O,Ia=new O,La=new O,Oi=new O;function Qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),l=e.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Df=new Hn,Tr=new O,tl=new O,si=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Df.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(tl)),this.expandByPoint(Tr.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kn=new O,el=new O,Da=new O,Mi=new O,nl=new O,Ua=new O,il=new O,zr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){el.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(el);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Da),o=Mi.dot(this.direction),c=-Mi.dot(Da),l=Mi.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(el).addScaledVector(Da,f),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){nl.subVectors(e,t),Ua.subVectors(n,t),il.crossVectors(nl,Ua);let a=this.direction.dot(il),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mi.subVectors(this.origin,t);let c=o*this.direction.dot(Ua.crossVectors(Mi,Ua));if(c<0)return null;let l=o*this.direction.dot(nl.cross(Mi));if(l<0||c+l>a)return null;let h=-o*Mi.dot(il);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uf,t,Nf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),bi.crossVectors(n,pn),bi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),bi.crossVectors(n,pn)),bi.normalize(),Na.crossVectors(pn,bi),s[0]=bi.x,s[4]=Na.x,s[8]=pn.x,s[1]=bi.y,s[5]=Na.y,s[9]=pn.y,s[2]=bi.z,s[6]=Na.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],M=n[7],y=n[11],R=n[15],w=s[0],T=s[4],A=s[8],_=s[12],x=s[1],P=s[5],C=s[9],L=s[13],N=s[2],U=s[6],B=s[10],H=s[14],z=s[3],X=s[7],Z=s[11],Q=s[15];return r[0]=a*w+o*x+c*N+l*z,r[4]=a*T+o*P+c*U+l*X,r[8]=a*A+o*C+c*B+l*Z,r[12]=a*_+o*L+c*H+l*Q,r[1]=h*w+d*x+f*N+u*z,r[5]=h*T+d*P+f*U+u*X,r[9]=h*A+d*C+f*B+u*Z,r[13]=h*_+d*L+f*H+u*Q,r[2]=g*w+v*x+m*N+p*z,r[6]=g*T+v*P+m*U+p*X,r[10]=g*A+v*C+m*B+p*Z,r[14]=g*_+v*L+m*H+p*Q,r[3]=b*w+M*x+y*N+R*z,r[7]=b*T+M*P+y*U+R*X,r[11]=b*A+M*C+y*B+R*Z,r[15]=b*_+M*L+y*H+R*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+v*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=d*m*l-v*f*l+v*c*u-o*m*u-d*c*p+o*f*p,M=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,y=h*v*l-g*d*l+g*o*u-a*v*u-h*o*p+a*d*p,R=g*d*c-h*v*c-g*o*f+a*v*f+h*o*m-a*d*m,w=e*b+n*M+s*y+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=b*T,t[1]=(v*f*r-d*m*r-v*s*u+n*m*u+d*s*p-n*f*p)*T,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*T,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*T,t[4]=M*T,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*T,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*T,t[8]=y*T,t[9]=(g*d*r-h*v*r-g*n*u+e*v*u+h*n*p-e*d*p)*T,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*T,t[12]=R*T,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*T,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*T,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,b=c*l,M=c*h,y=c*d,R=n.x,w=n.y,T=n.z;return s[0]=(1-(v+p))*R,s[1]=(u+y)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+M)*T,s[9]=(m-b)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let l=1/r,h=1/a,d=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Ln)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new O,Pn=new Vt,Uf=new O(0,0,0),Nf=new O(1,1,1),bi=new O,Na=new O,pn=new O,Qh=new Vt,tu=new me,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ff=0,eu=new O,Ts=new me,jn=new Vt,Fa=new O,Er=new O,Of=new O,Bf=new me,nu=new O(1,0,0),iu=new O(0,1,0),su=new O(0,0,1),ru={type:"added"},zf={type:"removed"},Es={type:"childadded",child:null},sl={type:"childremoved",child:null},Fe=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ve,n=new me,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new $t}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Er,Fa,this.up):jn.lookAt(Fa,Er,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(jn),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zf),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new O(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new O,Qn=new O,rl=new O,ti=new O,As=new O,Cs=new O,au=new O,al=new O,ol=new O,cl=new O,ll=new ue,hl=new ue,ul=new ue,Ti=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Qn.subVectors(n,e),rl.subVectors(t,e);let a=In.dot(In),o=In.dot(Qn),c=In.dot(rl),l=Qn.dot(Qn),h=Qn.dot(rl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ll.setScalar(0),hl.setScalar(0),ul.setScalar(0),ll.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ll,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Qn.subVectors(t,e),In.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),In.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;As.subVectors(s,n),Cs.subVectors(r,n),al.subVectors(t,n);let c=As.dot(al),l=Cs.dot(al);if(c<=0&&l<=0)return e.copy(n);ol.subVectors(t,s);let h=As.dot(ol),d=Cs.dot(ol);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(As,a);cl.subVectors(t,r);let u=As.dot(cl),g=Cs.dot(cl);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return au.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(au,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(As,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Yl(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dl(a,r,t+1/3),this.g=dl(a,r,t),this.b=dl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ae.workingToColorSpace(Xe.copy(this),t),Math.round(ee(Xe.r*255,0,255))*65536+Math.round(ee(Xe.g*255,0,255))*256+Math.round(ee(Xe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ue){ae.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Oa);let n=Lr(Si.h,Oa.h,e),s=Lr(Si.s,Oa.s,e),r=Lr(Si.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Pt;Pt.NAMES=ad;var kf=0,ri=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=js(),this.name="",this.type="Material",this.blending=Vi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=eo,this.blendEquation=Vn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==Vn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ai=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new O,Ba=new xt,Vf=0,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Us(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tl&&(t.usage=this.usage),t}};var Vr=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hf=0,wn=new Vt,fl=new Fe,Rs=new O,mn=new Hn,Ar=new Hn,ke=new O,xe=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?Hr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(mn.min,Ar.min),mn.expandByPoint(ke),ke.addVectors(mn.max,Ar.max),mn.expandByPoint(ke)):(mn.expandByPoint(Ar.min),mn.expandByPoint(Ar.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ke.fromBufferAttribute(o,l),c&&(Rs.fromBufferAttribute(t,l),ke.add(Rs)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let A=0;A<n.count;A++)o[A]=new O,c[A]=new O;let l=new O,h=new O,d=new O,f=new xt,u=new xt,g=new xt,v=new O,m=new O;function p(A,_,x){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,A),u.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(P),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),o[A].add(v),o[_].add(v),o[x].add(v),c[A].add(m),c[_].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,_=b.length;A<_;++A){let x=b[A],P=x.start,C=x.count;for(let L=P,N=P+C;L<N;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new O,y=new O,R=new O,w=new O;function T(A){R.fromBufferAttribute(s,A),w.copy(R);let _=o[A];M.copy(_),M.sub(R.multiplyScalar(R.dot(_))).normalize(),y.crossVectors(w,_);let P=y.dot(c[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,_=b.length;A<_;++A){let x=b[A],P=x.start,C=x.count;for(let L=P,N=P+C;L<N;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new Se(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ou=new Vt,Bi=new zr,za=new si,cu=new O,ka=new O,Va=new O,Ha=new O,pl=new O,Ga=new O,lu=new O,Wa=new O,Ut=class extends Fe{constructor(t=new xe,e=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(pl.fromBufferAttribute(d,t),a?Ga.addScaledVector(pl,h):Ga.addScaledVector(pl.sub(e),h))}e.add(Ga)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(za.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(za,cu)===null||Bi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(ou.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(ou),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=b,R=M;y<R;y+=3){let w=o.getX(y),T=o.getX(y+1),A=o.getX(y+2);s=Xa(this,p,t,n,l,h,d,w,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=Xa(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=b,R=M;y<R;y+=3){let w=y,T=y+1,A=y+2;s=Xa(this,p,t,n,l,h,d,w,T,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let b=m,M=m+1,y=m+2;s=Xa(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gf(i,t,e,n,s,r,a,o){let c;if(t.side===en?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ni,o),c===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wa);return l<e.near||l>e.far?null:{distance:l,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ka),i.getVertexPosition(c,Va),i.getVertexPosition(l,Ha);let h=Gf(i,t,e,n,ka,Va,Ha,lu);if(h){let d=new O;Ti.getBarycoord(lu,ka,Va,Ha,d),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,c,l,d,new xt)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,c,l,d,new xt)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,c,l,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new O,materialIndex:0};Ti.getNormal(ka,Va,Ha,f.normal),h.face=f,h.barycoord=d}return h}var En=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function g(v,m,p,b,M,y,R,w,T,A,_){let x=y/T,P=R/A,C=y/2,L=R/2,N=w/2,U=T+1,B=A+1,H=0,z=0,X=new O;for(let Z=0;Z<B;Z++){let Q=Z*P-L;for(let at=0;at<U;at++){let yt=at*x-C;X[v]=yt*b,X[m]=Q*M,X[p]=N,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),d.push(at/T),d.push(1-Z/A),H+=1}}for(let Z=0;Z<A;Z++)for(let Q=0;Q<T;Q++){let at=f+Q+U*Z,yt=f+Q+U*(Z+1),qt=f+(Q+1)+U*(Z+1),ft=f+(Q+1)+U*Z;c.push(at,yt,ft),c.push(yt,qt,ft),z+=6}o.addGroup(u,z,_),u+=z,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var od={clone:Qi,merge:Ye},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new O,hu=new xt,uu=new xt,Ne=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,Vs=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(Ps,Is,t,e);s.layers=this.layers,this.add(s);let r=new Ne(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new Ne(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new Ne(Ps,Is,t,e);o.layers=this.layers,this.add(o);let c=new Ne(Ps,Is,t,e);c.layers=this.layers,this.add(c);let l=new Ne(Ps,Is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wr=class extends qe{constructor(t=[],e=Ki,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ci});r.uniforms.tEquirect.value=e;let a=new Ut(s,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=an),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},He=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yf={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Gs=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ws=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=rn,h=rn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Vt,du=new Vt,qa=[],fu=new Hn,$f=new Vt,Cr=new Ut,Rr=new si,on=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$f)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),fu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Rr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Rr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),t.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),du.multiplyMatrices(n,Ls),Cr.matrixWorld=du,Cr.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let c=qa[a];c.instanceId=r,c.object=this,e.push(c)}qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Ks,Nn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ml=new O,Zf=new O,Jf=new $t,zn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Zf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new si,Kf=new xt(.5,.5),Ya=new O,Xs=class{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],M=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-a,u-h,p-g,R-b).normalize(),s[1].setComponents(l+a,u+h,p+g,R+b).normalize(),s[2].setComponents(l+o,u+d,p+v,R+M).normalize(),s[3].setComponents(l-o,u-d,p-v,R-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,u-f,p-m,R-y).normalize();else if(s[4].setComponents(l-c,u-f,p-m,R-y).normalize(),e===Ln)s[5].setComponents(l+c,u+f,p+m,R+y).normalize();else if(e===Or)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=Kf.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ya.x=s.normal.x>0?t.max.x:t.min.x,Ya.y=s.normal.y>0?t.max.y:t.min.y,Ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ao=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Vt,El=new zr,$a=new si,Za=new O,qi=class extends Fe{constructor(t=new xe,e=new ao){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;pu.copy(s).invert(),El.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let m=l.getX(g);Za.fromBufferAttribute(d,m),mu(Za,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)Za.fromBufferAttribute(d,g),mu(Za,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(i,t,e,n,s,r,a){let o=El.distanceSqToPoint(i);if(o<e){let c=new O;El.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends qe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yi=class extends qe{constructor(t,e,n=Wn,s,r,a,o=rn,c=rn,l,h=Fs,d=1){if(h!==Fs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yr=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Dn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],m=n/2,p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function b(){let y=new O,R=new O,w=0,T=(e-t)/n;for(let A=0;A<=r;A++){let _=[],x=A/r,P=x*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,N=L*c+o,U=Math.sin(N),B=Math.cos(N);R.x=P*U,R.y=-x*n+m,R.z=P*B,d.push(R.x,R.y,R.z),y.set(U,T,B).normalize(),f.push(y.x,y.y,y.z),u.push(L,1-x),_.push(g++)}v.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let x=v[_][A],P=v[_+1][A],C=v[_+1][A+1],L=v[_][A+1];(t>0||_!==0)&&(h.push(x,P,L),w+=3),(e>0||_!==r-1)&&(h.push(P,C,L),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){let R=g,w=new xt,T=new O,A=0,_=y===!0?t:e,x=y===!0?1:-1;for(let C=1;C<=s;C++)d.push(0,m*x,0),f.push(0,x,0),u.push(.5,.5),g++;let P=g;for(let C=0;C<=s;C++){let N=C/s*c+o,U=Math.cos(N),B=Math.sin(N);T.x=_*B,T.y=m*x,T.z=_*U,d.push(T.x,T.y,T.z),f.push(0,x,0),w.x=U*.5+.5,w.y=B*.5*x+.5,u.push(w.x,w.y),g++}for(let C=0;C<s;C++){let L=R+C,N=P+C;y===!0?h.push(N,N+1,L):h.push(N+1,N,L),A+=3}l.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new O,y=new O,R=new O;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],y),u(e[w+2],R),c(M,y,R,b)}function c(b,M,y,R){let w=R+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let _=b.clone().lerp(y,A/w),x=M.clone().lerp(y,A/w),P=w-A;for(let C=0;C<=P;C++)C===0&&A===w?T[A][C]=_:T[A][C]=_.clone().lerp(x,C/P)}for(let A=0;A<w;A++)for(let _=0;_<2*(w-A)-1;_++){let x=Math.floor(_/2);_%2===0?(f(T[A][x+1]),f(T[A+1][x]),f(T[A][x])):(f(T[A][x+1]),f(T[A+1][x+1]),f(T[A+1][x]))}}function l(b){let M=new O;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new O;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=m(b)/2/Math.PI+.5,R=p(b)/Math.PI+.5;a.push(y,1-R)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],y=a[b+2],R=a[b+4],w=Math.max(M,y,R),T=Math.min(M,y,R);w>.9&&T<.1&&(M<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),R<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let b=new O,M=new O,y=new O,R=new O,w=new xt,T=new xt,A=new xt;for(let _=0,x=0;_<r.length;_+=9,x+=6){b.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),w.set(a[x+0],a[x+1]),T.set(a[x+2],a[x+3]),A.set(a[x+4],a[x+5]),R.copy(b).add(M).add(y).divideScalar(3);let P=m(R);v(w,x+0,b,P),v(T,x+2,M,P),v(A,x+4,y,P)}}function v(b,M,y,R){R<0&&b.x===1&&(a[M]=b.x-1),y.x===0&&y.z===0&&(a[M]=R/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new Vt;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends An{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new xt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},co=class extends Zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Kl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ja=new O,gl=new Kl,vl=new Kl,xl=new Kl,qs=class extends An{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ja.subVectors(s[0],s[1]).add(s[0]),l=Ja);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),gl.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,v,m),vl.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,v,m),xl.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),vl.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),xl.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(gl.calc(c),vl.calc(c),xl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function jf(i,t){let e=1-i;return e*e*t}function Qf(i,t){return 2*(1-i)*i*t}function tp(i,t){return i*i*t}function Dr(i,t,e,n){return jf(i,t)+Qf(i,e)+tp(i,n)}function ep(i,t){let e=1-i;return e*e*e*t}function np(i,t){let e=1-i;return 3*e*e*i*t}function ip(i,t){return 3*(1-i)*i*i*t}function sp(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return ep(i,t)+np(i,e)+ip(i,n)+sp(i,s)}var lo=class extends An{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends An{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uo=class extends An{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends An{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends An{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends An{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(gu(o,c.x,l.x,h.x,d.x),gu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},rp=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:qs,CubicBezierCurve:lo,CubicBezierCurve3:ho,EllipseCurve:Zr,LineCurve:uo,LineCurve3:fo,QuadraticBezierCurve:po,QuadraticBezierCurve3:Jr,SplineCurve:mo});var Kr=class i extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var tn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let M=0;M<l;M++){let y=M*d-r;g.push(y,-b,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let M=b+l*p,y=b+l*(p+1),R=b+1+l*(p+1),w=b+1+l*p;u.push(M,y,w),u.push(y,R,w)}this.setIndex(u),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ae=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new O,f=new O,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let w=R/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],y=h[p][b],R=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&u.push(M,y,w),(p!==n-1||c<Math.PI)&&u.push(y,R,w)}this.setIndex(u),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new O,d=new O,f=new O;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,b=(s+1)*u+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var jr=class i extends xe{constructor(t=new Jr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new xt,h=new O,d=[],f=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],R=a.binormals[M];for(let w=0;w<=s;w++){let T=w/s*Math.PI*2,A=Math.sin(T),_=-Math.cos(T);c.x=_*y.x+A*R.x,c.y=_*y.y+A*R.y,c.z=_*y.z+A*R.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let R=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),T=(s+1)*M+y,A=(s+1)*(M-1)+y;g.push(R,w,A),g.push(w,T,A)}}function b(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cn=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wl,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ai=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var go=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vo=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ka(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=t,o=2*e-n;break;case Sl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bl:a=t,c=2*n-e;break;case Sl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+b*a[l+R]+M*a[c+R]+y*a[d+R];return r}},_o=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},yo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ka(e,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ka(t.times,Array),values:Ka(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case ja:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ap(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=io;var Ci=class extends gn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Nr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};Mo.prototype.ValueTypeName="color";var bo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="number";var So=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)me.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qr=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends gn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Nr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends gn{constructor(t,e,n,s){super(t,e,n,s)}};wo.prototype.ValueTypeName="vector";var Qa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},To=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cd=new To,Ys=class{constructor(t){this.manager=t!==void 0?t:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,Eo=class extends Ys{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Qa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ds.get(a);d===void 0&&(d=[],Ds.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Os("img");function c(){h(),e&&e(this);let d=Ds.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Qa.remove(`image:${t}`);let f=Ds.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var ta=class extends Ys{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new Eo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Zi=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_l=new Vt,vu=new O,xu=new O,na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=class extends na{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Wi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ia=class extends Zi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Al}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},_u=new Vt,Pr=new O,yl=new O,Cl=class extends na{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),yl.copy(n.position),yl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(yl),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),_u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_u,n.coordinateSystem,n.reversedDepth)}},sa=class extends Zi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ji=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rl=class extends na{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ao=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var jl="\\[\\]\\.:\\/",op=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",cp="[^"+jl.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",Ql),hp=/(WCOD+)?/.source.replace("WCOD",cp),up=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),fp=new RegExp("^"+lp+hp+up+dp+"$"),pp=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(op,"")}static parseTrackName(t){let e=fp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=Pl;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ux=new Float32Array(1);function th(i,t,e,n){let s=mp(n);switch(e){case Vl:return i*t;case Ks:return i*t/s.components*s.byteLength;case Go:return i*t/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Wo:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Xo:return i*t*4/s.components*s.byteLength;case la:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case qo:case $o:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mp(i){switch(i){case vn:case Ol:return{byteLength:1,components:1};case $s:case Bl:case hi:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case Wn:case ko:case Nn:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_p=`#ifdef USE_ALPHAHASH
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
#endif`,yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ep=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Lp=`#ifdef USE_BUMPMAP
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
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Hp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,hm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,vm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,ng=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,$g=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:xp,alphahash_pars_fragment:_p,alphamap_fragment:yp,alphamap_pars_fragment:Mp,alphatest_fragment:bp,alphatest_pars_fragment:Sp,aomap_fragment:wp,aomap_pars_fragment:Tp,batching_pars_vertex:Ep,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Vp,cube_uv_reflection_fragment:Hp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:vm,lights_fragment_maps:xm,lights_fragment_end:_m,logdepthbuf_fragment:ym,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Sm,map_fragment:wm,map_pars_fragment:Tm,map_particle_fragment:Em,map_particle_pars_fragment:Am,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Rm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Nm,normal_fragment_maps:Fm,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:zm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:$m,dithering_fragment:Zm,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Qm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:cg,tonemapping_fragment:lg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:dg,uv_pars_fragment:fg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:vg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:bg,depth_vert:Sg,depth_frag:wg,distanceRGBA_vert:Tg,distanceRGBA_frag:Eg,equirect_vert:Ag,equirect_frag:Cg,linedashed_vert:Rg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:$g,sprite_vert:Zg,sprite_frag:Jg},dt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xn={basic:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ye([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ye([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ye([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ye([dt.points,dt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ye([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ye([dt.common,dt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ye([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ye([dt.sprite,dt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ye([dt.common,dt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ye([dt.lights,dt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Xn.physical={uniforms:Ye([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var yc={r:0,b:0,g:0},ts=new Ve,Kg=new Vt;function jg(i,t,e,n,s,r,a){let o=new Pt(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,R=g(M);R===null?p(o,c):R&&R.isColor&&(p(R,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===oa)?(h===void 0&&(h=new Ut(new En(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Qi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(y.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(ts)),h.material.toneMapped=ae.getTransfer(R.colorSpace)!==de,(d!==R||f!==R.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,f=R.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ut(new tn(2,2),new Ee({name:"BackgroundMaterial",uniforms:Qi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ae.getTransfer(R.colorSpace)!==de,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||f!==R.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=R,f=R.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(yc,Jl(i)),n.buffers.color.setClear(yc.r,yc.g,yc.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m,dispose:b}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(x,P,C,L,N){let U=!1,B=d(L,C,P);r!==B&&(r=B,l(r.object)),U=u(x,L,C,N),U&&g(x,L,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(x,P,C,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,P,C){let L=C.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let U=N[P.id];U===void 0&&(U={},N[P.id]=U);let B=U[L];return B===void 0&&(B=f(c()),U[L]=B),B}function f(x){let P=[],C=[],L=[];for(let N=0;N<e;N++)P[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:L,object:x,attributes:{},index:null}}function u(x,P,C,L){let N=r.attributes,U=P.attributes,B=0,H=C.getAttributes();for(let z in H)if(H[z].location>=0){let Z=N[z],Q=U[z];if(Q===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Z===void 0||Z.attribute!==Q||Q&&Z.data!==Q.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function g(x,P,C,L){let N={},U=P.attributes,B=0,H=C.getAttributes();for(let z in H)if(H[z].location>=0){let Z=U[z];Z===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));let Q={};Q.attribute=Z,Z&&Z.data&&(Q.data=Z.data),N[z]=Q,B++}r.attributes=N,r.attributesNum=B,r.index=L}function v(){let x=r.newAttributes;for(let P=0,C=x.length;P<C;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){let C=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;C[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),N[x]!==P&&(i.vertexAttribDivisor(x,P),N[x]=P)}function b(){let x=r.newAttributes,P=r.enabledAttributes;for(let C=0,L=P.length;C<L;C++)P[C]!==x[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function M(x,P,C,L,N,U,B){B===!0?i.vertexAttribIPointer(x,P,C,N,U):i.vertexAttribPointer(x,P,C,L,N,U)}function y(x,P,C,L){v();let N=L.attributes,U=C.getAttributes(),B=P.defaultAttributeValues;for(let H in U){let z=U[H];if(z.location>=0){let X=N[H];if(X===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),X!==void 0){let Z=X.normalized,Q=X.itemSize,at=t.get(X);if(at===void 0)continue;let yt=at.buffer,qt=at.type,ft=at.bytesPerElement,q=qt===i.INT||qt===i.UNSIGNED_INT||X.gpuType===ko;if(X.isInterleavedBufferAttribute){let j=X.data,ht=j.stride,It=X.offset;if(j.isInstancedInterleavedBuffer){for(let lt=0;lt<z.locationSize;lt++)p(z.location+lt,j.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<z.locationSize;lt++)m(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let lt=0;lt<z.locationSize;lt++)M(z.location+lt,Q/z.locationSize,qt,Z,ht*ft,(It+Q/z.locationSize*lt)*ft,q)}else{if(X.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,X.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let j=0;j<z.locationSize;j++)M(z.location+j,Q/z.locationSize,qt,Z,Q*ft,Q/z.locationSize*j*ft,q)}}else if(B!==void 0){let Z=B[H];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(z.location,Z);break;case 3:i.vertexAttrib3fv(z.location,Z);break;case 4:i.vertexAttrib4fv(z.location,Z);break;default:i.vertexAttrib1fv(z.location,Z)}}}}b()}function R(){A();for(let x in n){let P=n[x];for(let C in P){let L=P[C];for(let N in L)h(L[N].object),delete L[N];delete P[C]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;let P=n[x.id];for(let C in P){let L=P[C];for(let N in L)h(L[N].object),delete L[N];delete P[C]}delete n[x.id]}function T(x){for(let P in n){let C=n[P];if(C[x.id]===void 0)continue;let L=C[x.id];for(let N in L)h(L[N].object),delete L[N];delete C[x.id]}}function A(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function t0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function e0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let A=T===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Nn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:R,maxSamples:w}}function n0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new zn,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,y=p.clippingState||null;c.value=y,y=h(g,f,M,u);for(let R=0;R!==M;++R)y[R]=e[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=u;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function i0(i){let t=new WeakMap;function e(a,o){return o===Oo?a.mapping=Ki:o===Bo&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oo||o===Bo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xi(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var tr=4,ld=[.125,.215,.35,.446,.526,.582],is=20,eh=new Ji,hd=new Pt,nh=null,ih=0,sh=0,rh=!1,ns=(1+Math.sqrt(5))/2,Qs=1/ns,ud=[new O(-ns,Qs,0),new O(ns,Qs,0),new O(-Qs,0,ns),new O(Qs,0,ns),new O(0,ns,-Qs),new O(0,ns,Qs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],s0=new O,nr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=s0}=r;nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nh,ih,sh),this._renderer.xr.enabled=rh,t.scissorTest=!1,Mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===ji?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nh=this._renderer.getRenderTarget(),ih=this._renderer.getActiveCubeFace(),sh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:hi,format:Cn,colorSpace:Gi,depthBuffer:!1},s=dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,eh)}_sceneToCubeUV(t,e,n,s,r){let c=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(hd),d.toneMapping=Un,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new ai({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Ut(new En,v),p=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(hd),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let R=this._cubeSize;Mc(s,y*R,M>2?R:0,R,R),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ki||t.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Mc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,eh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ud[(s-r-1)%ud.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ut(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*is-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let p=[],b=0;for(let T=0;T<is;++T){let A=T/v,_=Math.exp(-A*A/2);p.push(_),T===0?b+=_:T<m&&(b+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],R=3*y*(s>M-tr?s-M+tr:0),w=4*(this._cubeSize-y);Mc(e,R,w,3*y,2*y),c.setRenderTarget(e),c.render(d,eh)}};function r0(i){let t=[],e=[],n=[],s=i,r=i-tr+1+ld.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-tr?c=ld[a-i+tr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*u),M=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let w=0;w<u;w++){let T=w%3*2/3-1,A=w>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];b.set(_,v*g*w),M.set(f,m*g*w);let x=[w,w,w,w,w,w];y.set(x,p*g*w)}let R=new xe;R.setAttribute("position",new Se(b,v)),R.setAttribute("uv",new Se(M,m)),R.setAttribute("faceIndex",new Se(y,p)),t.push(R),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dd(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a0(i,t,e){let n=new Float32Array(is),s=new O(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function fd(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function pd(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function mh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oo||c===Bo,h=c===Ki||c===ji;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new nr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new nr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function c0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l0(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){let f=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let b=u.array;v=u.version;for(let M=0,y=b.length;M<y;M+=3){let R=b[M+0],w=b[M+1],T=b[M+2];f.push(R,w,w,T,T,R)}}else if(g!==void 0){let b=g.array;v=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let R=M+0,w=M+1,T=M+2;f.push(R,w,w,T,T,R)}}else return;let m=new(Zl(f)?Hr:Vr)(f,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function h0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=u[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function u0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let _=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*R*4*d),T=new Br(w,y,R,d);T.type=Nn,T.needsUpdate=!0;let A=M*4;for(let x=0;x<d;x++){let P=m[x],C=p[x],L=b[x],N=y*R*4*x;for(let U=0;U<P.count;U++){let B=U*A;u===!0&&(s.fromBufferAttribute(P,U),w[N+B+0]=s.x,w[N+B+1]=s.y,w[N+B+2]=s.z,w[N+B+3]=0),g===!0&&(s.fromBufferAttribute(C,U),w[N+B+4]=s.x,w[N+B+5]=s.y,w[N+B+6]=s.z,w[N+B+7]=0),v===!0&&(s.fromBufferAttribute(L,U),w[N+B+8]=s.x,w[N+B+9]=s.y,w[N+B+10]=s.z,w[N+B+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new xt(y,R)},n.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Dd=new qe,md=new Yi(1,1),Ud=new Br,Nd=new ks,Fd=new Wr,gd=[],vd=[],xd=new Float32Array(16),_d=new Float32Array(9),yd=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wc(i,t){let e=vd[t];e===void 0&&(e=new Int32Array(t),vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function x0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),Be(e,n)}}function _0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),Be(e,n)}}function y0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),Be(e,n)}}function M0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function T0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function R0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(md.compareFunction=Xl,r=md):r=Dd,e.setTexture2D(t||r,s)}function P0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nd,s)}function I0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Fd,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ud,s)}function D0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return v0;case 35674:return x0;case 35675:return _0;case 35676:return y0;case 5124:case 35670:return M0;case 35667:case 35671:return b0;case 35668:case 35672:return S0;case 35669:case 35673:return w0;case 5125:return T0;case 36294:return E0;case 36295:return A0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return I0;case 36289:case 36303:case 36311:case 36292:return L0}}function U0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function F0(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function O0(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function B0(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z0(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function k0(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function G0(i,t){i.uniform3iv(this.addr,t)}function W0(i,t){i.uniform4iv(this.addr,t)}function X0(i,t){i.uniform1uiv(this.addr,t)}function q0(i,t){i.uniform2uiv(this.addr,t)}function Y0(i,t){i.uniform3uiv(this.addr,t)}function $0(i,t){i.uniform4uiv(this.addr,t)}function Z0(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dd,r[a])}function J0(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nd,r[a])}function K0(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Fd,r[a])}function j0(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ud,r[a])}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return F0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return k0;case 5124:case 35670:return V0;case 35667:case 35671:return H0;case 35668:case 35672:return G0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return Y0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return j0}}var oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D0(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q0(e.type)}},lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Md(i,t){i.seq.push(t),i.map[t.id]=t}function tv(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Md(e,l===void 0?new oh(o,i,t):new ch(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new lh(o),Md(e,d)),e=d}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tv(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ev=37297,nv=0;function iv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sd=new $t;function sv(i){ae._getMatrix(Sd,ae.workingColorSpace,i);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Fr:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iv(i.getShaderSource(t),o)}else return r}function rv(i,t){let e=sv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function av(i,t){let e;switch(t){case ku:e="Linear";break;case Vu:e="Reinhard";break;case Hu:e="Cineon";break;case Gu:e="ACESFilmic";break;case Xu:e="AgX";break;case qu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new O;function ov(){ae.getLuminanceCoefficients(bc);let i=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function lv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fa(i){return i!==""}function Td(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(uv,fv)}var dv=new Map;function fv(i,t){let e=te[t];if(e===void 0){let n=dv.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hh(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(pv,mv)}function mv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Co?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function vv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ji&&(t="ENVMAP_MODE_REFRACTION"),t}function _v(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bu:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function yv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=gv(e),l=vv(e),h=xv(e),d=_v(e),f=yv(e),u=cv(e),g=lv(r),v=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(m=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?te.tonemapping_pars_fragment:"",e.toneMapping!==Un?av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,rv("linearToOutputTexel",e.outputColorSpace),ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=hh(a),a=Td(a,e),a=Ed(a,e),o=hh(o),o=Td(o,e),o=Ed(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+a,y=b+p+o,R=bd(s,s.VERTEX_SHADER,M),w=bd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(P){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(w)||"",U=C.trim(),B=L.trim(),H=N.trim(),z=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{let Z=wd(s,R,"vertex"),Q=wd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Z+`
`+Q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||H==="")&&(X=!1);X&&(P.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(R),s.deleteShader(w),A=new er(s,v),_=hv(s,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,ev)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var bv=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dh(t),e.set(t,n)),n}},dh=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Sv(i,t,e,n,s,r,a){let o=new kr,c=new uh,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,P,C,L){let N=C.fog,U=L.geometry,B=_.isMeshStandardMaterial?C.environment:null,H=(_.isMeshStandardMaterial?e:t).get(_.envMap||B),z=H&&H.mapping===oa?H.image.height:null,X=g[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Q=Z!==void 0?Z.length:0,at=0;U.morphAttributes.position!==void 0&&(at=1),U.morphAttributes.normal!==void 0&&(at=2),U.morphAttributes.color!==void 0&&(at=3);let yt,qt,ft,q;if(X){let he=Xn[X];yt=he.vertexShader,qt=he.fragmentShader}else yt=_.vertexShader,qt=_.fragmentShader,c.update(_),ft=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let j=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,Bt=!!_.map,ie=!!_.matcap,D=!!H,re=!!_.aoMap,zt=!!_.lightMap,Nt=!!_.bumpMap,bt=!!_.normalMap,Qt=!!_.displacementMap,Mt=!!_.emissiveMap,Ht=!!_.metalnessMap,Ie=!!_.roughnessMap,_e=_.anisotropy>0,I=_.clearcoat>0,S=_.dispersion>0,W=_.iridescence>0,K=_.sheen>0,nt=_.transmission>0,J=_e&&!!_.anisotropyMap,Ct=I&&!!_.clearcoatMap,ct=I&&!!_.clearcoatNormalMap,Tt=I&&!!_.clearcoatRoughnessMap,Rt=W&&!!_.iridescenceMap,st=W&&!!_.iridescenceThicknessMap,vt=K&&!!_.sheenColorMap,Gt=K&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,pt=!!_.specularColorMap,jt=!!_.specularIntensityMap,k=nt&&!!_.transmissionMap,ot=nt&&!!_.thicknessMap,ut=!!_.gradientMap,wt=!!_.alphaMap,it=_.alphaTest>0,tt=!!_.alphaHash,At=!!_.extensions,Jt=Un;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Jt=i.toneMapping);let ve={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:yt,fragmentShader:qt,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Gi,alphaToCoverage:!!_.alphaToCoverage,map:Bt,matcap:ie,envMap:D,envMapMode:D&&H.mapping,envMapCubeUVHeight:z,aoMap:re,lightMap:zt,bumpMap:Nt,normalMap:bt,displacementMap:f&&Qt,emissiveMap:Mt,normalMapObjectSpace:bt&&_.normalMapType===Ju,normalMapTangentSpace:bt&&_.normalMapType===Wl,metalnessMap:Ht,roughnessMap:Ie,anisotropy:_e,anisotropyMap:J,clearcoat:I,clearcoatMap:Ct,clearcoatNormalMap:ct,clearcoatRoughnessMap:Tt,dispersion:S,iridescence:W,iridescenceMap:Rt,iridescenceThicknessMap:st,sheen:K,sheenColorMap:vt,sheenRoughnessMap:Gt,specularMap:Lt,specularColorMap:pt,specularIntensityMap:jt,transmission:nt,transmissionMap:k,thicknessMap:ot,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:it,alphaHash:tt,combine:_.combine,mapUv:Bt&&v(_.map.channel),aoMapUv:re&&v(_.aoMap.channel),lightMapUv:zt&&v(_.lightMap.channel),bumpMapUv:Nt&&v(_.bumpMap.channel),normalMapUv:bt&&v(_.normalMap.channel),displacementMapUv:Qt&&v(_.displacementMap.channel),emissiveMapUv:Mt&&v(_.emissiveMap.channel),metalnessMapUv:Ht&&v(_.metalnessMap.channel),roughnessMapUv:Ie&&v(_.roughnessMap.channel),anisotropyMapUv:J&&v(_.anisotropyMap.channel),clearcoatMapUv:Ct&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:ct&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&v(_.sheenRoughnessMap.channel),specularMapUv:Lt&&v(_.specularMap.channel),specularColorMapUv:pt&&v(_.specularColorMap.channel),specularIntensityMapUv:jt&&v(_.specularIntensityMap.channel),transmissionMapUv:k&&v(_.transmissionMap.channel),thicknessMapUv:ot&&v(_.thicknessMap.channel),alphaMapUv:wt&&v(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||_e),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Bt||wt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Bt&&_.map.isVideoTexture===!0&&ae.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&ae.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===be,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:At&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&_.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)x.push(P),x.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(b(x,_),M(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function M(_,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let x=g[_.type],P;if(x){let C=Xn[x];P=od.clone(C.uniforms)}else P=_.uniforms;return P}function R(_,x){let P;for(let C=0,L=h.length;C<L;C++){let N=h[C];if(N.cacheKey===x){P=N,++P.usedTimes;break}}return P===void 0&&(P=new Mv(i,x,_,r),h.push(P)),P}function w(_){if(--_.usedTimes===0){let x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:A}}function wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Tv),n.length>1&&n.sort(f||Rd),s.length>1&&s.sort(f||Rd)}function h(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ev(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pd,i.set(n,[a])):s>=r.length?(a=new Pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Pt};break;case"SpotLight":e={position:new O,direction:new O,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rv=0;function Pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iv(i){let t=new Av,e=Cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Vt,a=new Vt;function o(l){let h=0,d=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,b=0,M=0,y=0,R=0,w=0,T=0;l.sort(Pv);for(let _=0,x=l.length;_<x;_++){let P=l[_],C=P.color,L=P.intensity,N=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=C.r*L,d+=C.g*L,f+=C.b*L;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],L);T++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=U,n.directionalShadowMatrix[u]=P.shadow.matrix,b++}n.directional[u]=B,u++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(C).multiplyScalar(L),B.distance=N,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;let H=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,H.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=H.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=U,y++}v++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(C).multiplyScalar(L),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let H=P.shadow,z=e.get(P);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(L),B.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==y||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=u,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=y,A.numSpotMaps=R,A.numLightProbes=T,n.version=Rv++)}function c(l,h){let d=0,f=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Id(i){let t=new Iv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Lv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Id(i),t.set(s,[o])):r>=a.length?(o=new Id(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Nv(i,t,e){let n=new Xs,s=new xt,r=new xt,a=new ue,o=new go({depthPacking:Zu}),c=new vo,l={},h=e.maxTextureSize,d={[ni]:en,[en]:ni,[be]:be},f=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Dv,fragmentShader:Uv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ll;let p=this.type;this.render=function(w,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ci),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==Gn&&this.type===Gn,N=p===Gn&&this.type!==Gn;for(let U=0,B=w.length;U<B;U++){let H=w[U],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let X=z.getFrameExtents();if(s.multiply(X),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,z.mapSize.y=r.y)),z.map===null||L===!0||N===!0){let Q=this.type!==Gn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new Tn(s.x,s.y,Q),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let Z=z.getViewportCount();for(let Q=0;Q<Z;Q++){let at=z.getViewport(Q);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),C.viewport(a),z.updateMatrices(H,Q),n=z.getFrustum(),y(T,A,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===Gn&&b(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(_,x,P)};function b(w,T){let A=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,u,v,null)}function M(w,T,A,_){let x=null,P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)x=P;else if(x=A.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=x.uuid,L=T.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let U=N[L];U===void 0&&(U=x.clone(),N[L]=U,T.addEventListener("dispose",R)),x=U}if(x.visible=T.visible,x.wireframe=T.wireframe,_===Gn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:d[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let C=i.properties.get(x);C.light=A}return x}function y(w,T,A,_,x){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Gn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let L=t.update(w),N=w.material;if(Array.isArray(N)){let U=L.groups;for(let B=0,H=U.length;B<H;B++){let z=U[B],X=N[z.materialIndex];if(X&&X.visible){let Z=M(w,X,_,x);w.onBeforeShadow(i,w,T,A,L,Z,z),i.renderBufferDirect(A,null,L,Z,w,z),w.onAfterShadow(i,w,T,A,L,Z,z)}}}else if(N.visible){let U=M(w,N,_,x);w.onBeforeShadow(i,w,T,A,L,U,null),i.renderBufferDirect(A,null,L,U,w,null),w.onAfterShadow(i,w,T,A,L,U,null)}}let C=w.children;for(let L=0,N=C.length;L<N;L++)y(C[L],T,A,_,x)}function R(w){w.target.removeEventListener("dispose",R);for(let A in l){let _=l[A],x=w.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}var Fv={[Po]:Io,[Lo]:No,[Do]:Fo,[Hi]:Uo,[Io]:Po,[No]:Lo,[Fo]:Do,[Uo]:Hi};function Ov(i,t){function e(){let k=!1,ot=new ue,ut=null,wt=new ue(0,0,0,0);return{setMask:function(it){ut!==it&&!k&&(i.colorMask(it,it,it,it),ut=it)},setLocked:function(it){k=it},setClear:function(it,tt,At,Jt,ve){ve===!0&&(it*=Jt,tt*=Jt,At*=Jt),ot.set(it,tt,At,Jt),wt.equals(ot)===!1&&(i.clearColor(it,tt,At,Jt),wt.copy(ot))},reset:function(){k=!1,ut=null,wt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,ut=null,wt=null,it=null;return{setReversed:function(tt){if(ot!==tt){let At=t.get("EXT_clip_control");tt?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;let Jt=it;it=null,this.setClear(Jt)}},getReversed:function(){return ot},setTest:function(tt){tt?j(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(tt){ut!==tt&&!k&&(i.depthMask(tt),ut=tt)},setFunc:function(tt){if(ot&&(tt=Fv[tt]),wt!==tt){switch(tt){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=tt}},setLocked:function(tt){k=tt},setClear:function(tt){it!==tt&&(ot&&(tt=1-tt),i.clearDepth(tt),it=tt)},reset:function(){k=!1,ut=null,wt=null,it=null,ot=!1}}}function s(){let k=!1,ot=null,ut=null,wt=null,it=null,tt=null,At=null,Jt=null,ve=null;return{setTest:function(he){k||(he?j(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(he){ot!==he&&!k&&(i.stencilMask(he),ot=he)},setFunc:function(he,Zn,Bn){(ut!==he||wt!==Zn||it!==Bn)&&(i.stencilFunc(he,Zn,Bn),ut=he,wt=Zn,it=Bn)},setOp:function(he,Zn,Bn){(tt!==he||At!==Zn||Jt!==Bn)&&(i.stencilOp(he,Zn,Bn),tt=he,At=Zn,Jt=Bn)},setLocked:function(he){k=he},setClear:function(he){ve!==he&&(i.clearStencil(he),ve=he)},reset:function(){k=!1,ot=null,ut=null,wt=null,it=null,tt=null,At=null,Jt=null,ve=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,b=null,M=null,y=null,R=null,w=null,T=new Pt(0,0,0),A=0,_=!1,x=null,P=null,C=null,L=null,N=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=H>=2);let X=null,Z={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),yt=new ue().fromArray(Q),qt=new ue().fromArray(at);function ft(k,ot,ut,wt){let it=new Uint8Array(4),tt=i.createTexture();i.bindTexture(k,tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ut;At++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D(ot+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return tt}let q={};q[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(Hi),Nt(!1),bt(Il),j(i.CULL_FACE),re(ci);function j(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ht(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function It(k,ot){return d[k]!==ot?(i.bindFramebuffer(k,ot),d[k]=ot,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function lt(k,ot){let ut=u,wt=!1;if(k){ut=f.get(ot),ut===void 0&&(ut=[],f.set(ot,ut));let it=k.textures;if(ut.length!==it.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,At=it.length;tt<At;tt++)ut[tt]=i.COLOR_ATTACHMENT0+tt;ut.length=it.length,wt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ut)}function Bt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ie={[Vn]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};ie[wu]=i.MIN,ie[Tu]=i.MAX;let D={[Eu]:i.ZERO,[aa]:i.ONE,[Au]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function re(k,ot,ut,wt,it,tt,At,Jt,ve,he){if(k===ci){v===!0&&(ht(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),k!==Ro){if(k!==m||he!==_){if((p!==Vn||y!==Vn)&&(i.blendEquation(i.FUNC_ADD),p=Vn,y=Vn),he)switch(k){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case li:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,M=null,R=null,w=null,T.set(0,0,0),A=0,m=k,_=he}return}it=it||ot,tt=tt||ut,At=At||wt,(ot!==p||it!==y)&&(i.blendEquationSeparate(ie[ot],ie[it]),p=ot,y=it),(ut!==b||wt!==M||tt!==R||At!==w)&&(i.blendFuncSeparate(D[ut],D[wt],D[tt],D[At]),b=ut,M=wt,R=tt,w=At),(Jt.equals(T)===!1||ve!==A)&&(i.blendColor(Jt.r,Jt.g,Jt.b,ve),T.copy(Jt),A=ve),m=k,_=!1}function zt(k,ot){k.side===be?ht(i.CULL_FACE):j(i.CULL_FACE);let ut=k.side===en;ot&&(ut=!ut),Nt(ut),k.blending===Vi&&k.transparent===!1?re(ci):re(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let wt=k.stencilWrite;o.setTest(wt),wt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(k){x!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),x=k)}function bt(k){k!==yu?(j(i.CULL_FACE),k!==P&&(k===Il?i.cullFace(i.BACK):k===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=k}function Qt(k){k!==C&&(B&&i.lineWidth(k),C=k)}function Mt(k,ot,ut){k?(j(i.POLYGON_OFFSET_FILL),(L!==ot||N!==ut)&&(i.polygonOffset(ot,ut),L=ot,N=ut)):ht(i.POLYGON_OFFSET_FILL)}function Ht(k){k?j(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Ie(k){k===void 0&&(k=i.TEXTURE0+U-1),X!==k&&(i.activeTexture(k),X=k)}function _e(k,ot,ut){ut===void 0&&(X===null?ut=i.TEXTURE0+U-1:ut=X);let wt=Z[ut];wt===void 0&&(wt={type:void 0,texture:void 0},Z[ut]=wt),(wt.type!==k||wt.texture!==ot)&&(X!==ut&&(i.activeTexture(ut),X=ut),i.bindTexture(k,ot||q[k]),wt.type=k,wt.texture=ot)}function I(){let k=Z[X];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(k){yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Gt(k){qt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),qt.copy(k))}function Lt(k,ot){let ut=l.get(ot);ut===void 0&&(ut=new WeakMap,l.set(ot,ut));let wt=ut.get(k);wt===void 0&&(wt=i.getUniformBlockIndex(ot,k.name),ut.set(k,wt))}function pt(k,ot){let wt=l.get(ot).get(k);c.get(ot)!==wt&&(i.uniformBlockBinding(ot,wt,k.__bindingPointIndex),c.set(ot,wt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},X=null,Z={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,b=null,M=null,y=null,R=null,w=null,T=new Pt(0,0,0),A=0,_=!1,x=null,P=null,C=null,L=null,N=null,yt.set(0,0,i.canvas.width,i.canvas.height),qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ht,bindFramebuffer:It,drawBuffers:lt,useProgram:Bt,setBlending:re,setMaterial:zt,setFlipSided:Nt,setCullFace:bt,setLineWidth:Qt,setPolygonOffset:Mt,setScissorTest:Ht,activeTexture:Ie,bindTexture:_e,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:W,texImage2D:Rt,texImage3D:st,updateUBOMapping:Lt,uniformBlockBinding:pt,texStorage2D:ct,texStorage3D:Tt,texSubImage2D:K,texSubImage3D:nt,compressedTexSubImage2D:J,compressedTexSubImage3D:Ct,scissor:vt,viewport:Gt,reset:jt}}function Bv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return u?new OffscreenCanvas(I,S):Os("canvas")}function v(I,S,W){let K=1,nt=_e(I);if((nt.width>W||nt.height>W)&&(K=W/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(K*nt.width),Ct=Math.floor(K*nt.height);d===void 0&&(d=g(J,Ct));let ct=S?g(J,Ct):d;return ct.width=J,ct.height=Ct,ct.getContext("2d").drawImage(I,0,0,J,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Ct+")."),ct}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,W,K,nt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=S;if(S===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),S===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Ct=nt?Fr:ae.getTransfer(K);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Ct===de?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function y(I,S){let W;return I?S===null||S===Wn||S===Zs?W=i.DEPTH24_STENCIL8:S===Nn?W=i.DEPTH32F_STENCIL8:S===$s&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===Zs?W=i.DEPTH_COMPONENT24:S===Nn?W=i.DEPTH_COMPONENT32F:S===$s&&(W=i.DEPTH_COMPONENT16),W}function R(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==an?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function w(I){let S=I.target;S.removeEventListener("dispose",w),A(S),S.isVideoTexture&&h.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),x(S)}function A(I){let S=n.get(I);if(S.__webglInit===void 0)return;let W=I.source,K=f.get(W);if(K){let nt=K[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&_(I),Object.keys(K).length===0&&f.delete(W)}n.remove(I)}function _(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let W=I.source,K=f.get(W);delete K[S.__cacheKey],a.memory.textures--}function x(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let nt=0;nt<S.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=I.textures;for(let K=0,nt=W.length;K<nt;K++){let J=n.get(W[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(W[K])}n.remove(I)}let P=0;function C(){P=0}function L(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function N(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function U(I,S){let W=n.get(I);if(I.isVideoTexture&&Ht(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,I,S);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function B(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){q(W,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function H(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){q(W,I,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function z(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){j(W,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let X={[Ei]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},Z={[rn]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[ca]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},Q={[Ku]:i.NEVER,[id]:i.ALWAYS,[ju]:i.LESS,[Xl]:i.LEQUAL,[Qu]:i.EQUAL,[nd]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function at(I,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===an||S.magFilter===zo||S.magFilter===ca||S.magFilter===ln||S.minFilter===an||S.minFilter===zo||S.minFilter===ca||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,X[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,X[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,X[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Z[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Z[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==ca&&S.minFilter!==ln||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function yt(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",w));let K=S.source,nt=f.get(K);nt===void 0&&(nt={},f.set(K,nt));let J=N(S);if(J!==I.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),nt[J].usedTimes++;let Ct=nt[I.__cacheKey];Ct!==void 0&&(nt[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&_(S)),I.__cacheKey=J,I.__webglTexture=nt[J].texture}return W}function qt(I,S,W){return Math.floor(Math.floor(I/W)/S)}function ft(I,S,W,K){let J=I.updateRanges;if(J.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,K,S.data);else{J.sort((st,vt)=>st.start-vt.start);let Ct=0;for(let st=1;st<J.length;st++){let vt=J[Ct],Gt=J[st],Lt=vt.start+vt.count,pt=qt(Gt.start,S.width,4),jt=qt(vt.start,S.width,4);Gt.start<=Lt+1&&pt===jt&&qt(Gt.start+Gt.count-1,S.width,4)===pt?vt.count=Math.max(vt.count,Gt.start+Gt.count-vt.start):(++Ct,J[Ct]=Gt)}J.length=Ct+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let st=0,vt=J.length;st<vt;st++){let Gt=J[st],Lt=Math.floor(Gt.start/4),pt=Math.ceil(Gt.count/4),jt=Lt%S.width,k=Math.floor(Lt/S.width),ot=pt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,jt,k,ot,ut,W,K,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function q(I,S,W){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let nt=yt(I,S),J=S.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+W);let Ct=n.get(J);if(J.version!==Ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);let ct=ae.getPrimaries(ae.workingColorSpace),Tt=S.colorSpace===ui?null:ae.getPrimaries(S.colorSpace),Rt=S.colorSpace===ui||ct===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let st=v(S.image,!1,s.maxTextureSize);st=Ie(S,st);let vt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),Lt=M(S.internalFormat,vt,Gt,S.colorSpace,S.isVideoTexture);at(K,S);let pt,jt=S.mipmaps,k=S.isVideoTexture!==!0,ot=Ct.__version===void 0||nt===!0,ut=J.dataReady,wt=R(S,st);if(S.isDepthTexture)Lt=y(S.format===Js,S.type),ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,Lt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Lt,st.width,st.height,0,vt,Gt,null));else if(S.isDataTexture)if(jt.length>0){k&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,Lt,jt[0].width,jt[0].height);for(let it=0,tt=jt.length;it<tt;it++)pt=jt[it],k?ut&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,vt,Gt,pt.data):e.texImage2D(i.TEXTURE_2D,it,Lt,pt.width,pt.height,0,vt,Gt,pt.data);S.generateMipmaps=!1}else k?(ot&&e.texStorage2D(i.TEXTURE_2D,wt,Lt,st.width,st.height),ut&&ft(S,st,vt,Gt)):e.texImage2D(i.TEXTURE_2D,0,Lt,st.width,st.height,0,vt,Gt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Lt,jt[0].width,jt[0].height,st.depth);for(let it=0,tt=jt.length;it<tt;it++)if(pt=jt[it],S.format!==Cn)if(vt!==null)if(k){if(ut)if(S.layerUpdates.size>0){let At=th(pt.width,pt.height,S.format,S.type);for(let Jt of S.layerUpdates){let ve=pt.data.subarray(Jt*At/pt.data.BYTES_PER_ELEMENT,(Jt+1)*At/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,Jt,pt.width,pt.height,1,vt,ve)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,st.depth,vt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Lt,pt.width,pt.height,st.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,pt.width,pt.height,st.depth,vt,Gt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Lt,pt.width,pt.height,st.depth,0,vt,Gt,pt.data)}else{k&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,Lt,jt[0].width,jt[0].height);for(let it=0,tt=jt.length;it<tt;it++)pt=jt[it],S.format!==Cn?vt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,vt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Lt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ut&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,pt.width,pt.height,vt,Gt,pt.data):e.texImage2D(i.TEXTURE_2D,it,Lt,pt.width,pt.height,0,vt,Gt,pt.data)}else if(S.isDataArrayTexture)if(k){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Lt,st.width,st.height,st.depth),ut)if(S.layerUpdates.size>0){let it=th(st.width,st.height,S.format,S.type);for(let tt of S.layerUpdates){let At=st.data.subarray(tt*it/st.data.BYTES_PER_ELEMENT,(tt+1)*it/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,vt,Gt,At)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Gt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,st.width,st.height,st.depth,0,vt,Gt,st.data);else if(S.isData3DTexture)k?(ot&&e.texStorage3D(i.TEXTURE_3D,wt,Lt,st.width,st.height,st.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Gt,st.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,st.width,st.height,st.depth,0,vt,Gt,st.data);else if(S.isFramebufferTexture){if(ot)if(k)e.texStorage2D(i.TEXTURE_2D,wt,Lt,st.width,st.height);else{let it=st.width,tt=st.height;for(let At=0;At<wt;At++)e.texImage2D(i.TEXTURE_2D,At,Lt,it,tt,0,vt,Gt,null),it>>=1,tt>>=1}}else if(jt.length>0){if(k&&ot){let it=_e(jt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Lt,it.width,it.height)}for(let it=0,tt=jt.length;it<tt;it++)pt=jt[it],k?ut&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,vt,Gt,pt):e.texImage2D(i.TEXTURE_2D,it,Lt,vt,Gt,pt);S.generateMipmaps=!1}else if(k){if(ot){let it=_e(st);e.texStorage2D(i.TEXTURE_2D,wt,Lt,it.width,it.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Gt,st)}else e.texImage2D(i.TEXTURE_2D,0,Lt,vt,Gt,st);m(S)&&p(K),Ct.__version=J.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function j(I,S,W){if(S.image.length!==6)return;let K=yt(I,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let J=n.get(nt);if(nt.version!==J.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let Ct=ae.getPrimaries(ae.workingColorSpace),ct=S.colorSpace===ui?null:ae.getPrimaries(S.colorSpace),Tt=S.colorSpace===ui||Ct===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Rt&&!st?vt[tt]=v(S.image[tt],!0,s.maxCubemapSize):vt[tt]=st?S.image[tt].image:S.image[tt],vt[tt]=Ie(S,vt[tt]);let Gt=vt[0],Lt=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),jt=M(S.internalFormat,Lt,pt,S.colorSpace),k=S.isVideoTexture!==!0,ot=J.__version===void 0||K===!0,ut=nt.dataReady,wt=R(S,Gt);at(i.TEXTURE_CUBE_MAP,S);let it;if(Rt){k&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,Gt.width,Gt.height);for(let tt=0;tt<6;tt++){it=vt[tt].mipmaps;for(let At=0;At<it.length;At++){let Jt=it[At];S.format!==Cn?Lt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,Jt.width,Jt.height,Lt,Jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,jt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,0,0,Jt.width,Jt.height,Lt,pt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At,jt,Jt.width,Jt.height,0,Lt,pt,Jt.data)}}}else{if(it=S.mipmaps,k&&ot){it.length>0&&wt++;let tt=_e(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Lt,pt,vt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,vt[tt].width,vt[tt].height,0,Lt,pt,vt[tt].data);for(let At=0;At<it.length;At++){let ve=it[At].image[tt].image;k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,ve.width,ve.height,Lt,pt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,jt,ve.width,ve.height,0,Lt,pt,ve.data)}}else{k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,pt,vt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,jt,Lt,pt,vt[tt]);for(let At=0;At<it.length;At++){let Jt=it[At];k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,0,0,Lt,pt,Jt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At+1,jt,Lt,pt,Jt.image[tt])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=nt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ht(I,S,W,K,nt,J){let Ct=r.convert(W.format,W.colorSpace),ct=r.convert(W.type),Tt=M(W.internalFormat,Ct,ct,W.colorSpace),Rt=n.get(S),st=n.get(W);if(st.__renderTarget=S,!Rt.__hasExternalTextures){let vt=Math.max(1,S.width>>J),Gt=Math.max(1,S.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,Tt,vt,Gt,S.depth,0,Ct,ct,null):e.texImage2D(nt,J,Tt,vt,Gt,0,Ct,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,st.__webglTexture,0,Qt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let K=S.depthTexture,nt=K&&K.isDepthTexture?K.type:null,J=y(S.stencilBuffer,nt),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=Qt(S);Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,J,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,I)}else{let K=S.textures;for(let nt=0;nt<K.length;nt++){let J=K[nt],Ct=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),Tt=M(J.internalFormat,Ct,ct,J.colorSpace),Rt=Qt(S);W&&Mt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,Tt,S.width,S.height):Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,Tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let nt=K.__webglTexture,J=Qt(S);if(S.depthTexture.format===Fs)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Js)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Bt(I){let S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=K}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?lt(S.__webglFramebuffer[0],I):lt(S.__webglFramebuffer,I)}else if(W){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),It(S.__webglDepthbuffer[K],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,S,W){let K=n.get(I);S!==void 0&&ht(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Bt(I)}function D(I){let S=I.texture,W=n.get(I),K=n.get(S);I.addEventListener("dispose",T);let nt=I.textures,J=I.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),J){W.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ct]=[];for(let Tt=0;Tt<S.mipmaps.length;Tt++)W.__webglFramebuffer[ct][Tt]=i.createFramebuffer()}else W.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)W.__webglFramebuffer[ct]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ct=0,Tt=nt.length;ct<Tt;ct++){let Rt=n.get(nt[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Mt(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let Tt=nt[ct];W.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ct]);let Rt=r.convert(Tt.format,Tt.colorSpace),st=r.convert(Tt.type),vt=M(Tt.internalFormat,Rt,st,Tt.colorSpace,I.isXRRenderTarget===!0),Gt=Qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,vt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,W.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),It(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),at(i.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ht(W.__webglFramebuffer[ct][Tt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Tt);else ht(W.__webglFramebuffer[ct],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ct=0,Tt=nt.length;ct<Tt;ct++){let Rt=nt[ct],st=n.get(Rt),vt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),at(vt,Rt),ht(W.__webglFramebuffer,I,Rt,i.COLOR_ATTACHMENT0+ct,vt,0),m(Rt)&&p(vt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ct=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,K.__webglTexture),at(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let Tt=0;Tt<S.mipmaps.length;Tt++)ht(W.__webglFramebuffer[Tt],I,S,i.COLOR_ATTACHMENT0,ct,Tt);else ht(W.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}I.depthBuffer&&Bt(I)}function re(I){let S=I.textures;for(let W=0,K=S.length;W<K;W++){let nt=S[W];if(m(nt)){let J=b(I),Ct=n.get(nt).__webglTexture;e.bindTexture(J,Ct),p(J),e.unbindTexture()}}}let zt=[],Nt=[];function bt(I){if(I.samples>0){if(Mt(I)===!1){let S=I.textures,W=I.width,K=I.height,nt=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(I),ct=S.length>1;if(ct)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);let Tt=I.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let st=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,W,K,0,0,W,K,nt,i.NEAREST),c===!0&&(zt.length=0,Nt.length=0,zt.push(i.COLOR_ATTACHMENT0+Rt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(J),Nt.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let st=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ht(I){let S=a.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ie(I,S){let W=I.colorSpace,K=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Gi&&W!==ui&&(ae.getTransfer(W)===de?(K!==Cn||nt!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function _e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=ie,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Mt}function zv(i,t){function e(n,s=ui){let r,a=ae.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===Cn)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Ks)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===Gl)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===la||n===ha||n===ua||n===da)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qo||n===Yo||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===Ko||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===Ko)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===vc||n===xc||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:kv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new fh,p={},b=e.getContextAttributes(),M=null,y=null,R=[],w=[],T=new xt,A=null,_=new Ne;_.viewport=new ue;let x=new Ne;x.viewport=new ue;let P=[_,x],C=new Ao,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=R[q];return j===void 0&&(j=new Hs,R[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=R[q];return j===void 0&&(j=new Hs,R[q]=j),j.getGripSpace()},this.getHand=function(q){let j=R[q];return j===void 0&&(j=new Hs,R[q]=j),j.getHandSpace()};function U(q){let j=w.indexOf(q.inputSource);if(j===-1)return;let ht=R[j];ht!==void 0&&(ht.update(q.inputSource,q.frame,l||a),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let q=0;q<R.length;q++){let j=w[q];j!==null&&(w[q]=null,R[q].disconnect(j))}L=null,N=null,m.reset();for(let q in p)delete p[q];t.setRenderTarget(M),u=null,f=null,d=null,s=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,It=null,lt=null;b.depth&&(lt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=b.stencil?Js:Fs,It=b.stencil?Zs:Wn);let Bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Tn(f.textureWidth,f.textureHeight,{format:Cn,type:vn,depthTexture:new Yi(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Tn(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(q){for(let j=0;j<q.removed.length;j++){let ht=q.removed[j],It=w.indexOf(ht);It>=0&&(w[It]=null,R[It].disconnect(ht))}for(let j=0;j<q.added.length;j++){let ht=q.added[j],It=w.indexOf(ht);if(It===-1){for(let Bt=0;Bt<R.length;Bt++)if(Bt>=w.length){w.push(ht),It=Bt;break}else if(w[Bt]===null){w[Bt]=ht,It=Bt;break}if(It===-1)break}let lt=R[It];lt&&lt.connect(ht)}}let z=new O,X=new O;function Z(q,j,ht){z.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(ht.matrixWorld);let It=z.distanceTo(X),lt=j.projectionMatrix.elements,Bt=ht.projectionMatrix.elements,ie=lt[14]/(lt[10]-1),D=lt[14]/(lt[10]+1),re=(lt[9]+1)/lt[5],zt=(lt[9]-1)/lt[5],Nt=(lt[8]-1)/lt[0],bt=(Bt[8]+1)/Bt[0],Qt=ie*Nt,Mt=ie*bt,Ht=It/(-Nt+bt),Ie=Ht*-Nt;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ(Ht),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),lt[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let _e=ie+Ht,I=D+Ht,S=Qt-Ie,W=Mt+(It-Ie),K=re*D/I*_e,nt=zt*D/I*_e;q.projectionMatrix.makePerspective(S,W,K,nt,_e,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function Q(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,ht=q.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),C.near=x.near=_.near=j,C.far=x.far=_.far=ht,(L!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=q.layers.mask|6,_.layers.mask=C.layers.mask&3,x.layers.mask=C.layers.mask&5;let It=q.parent,lt=C.cameras;Q(C,It);for(let Bt=0;Bt<lt.length;Bt++)Q(lt[Bt],It);lt.length===2?Z(C,_,x):C.projectionMatrix.copy(_.projectionMatrix),at(q,C,It)};function at(q,j,ht){ht===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wi*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(q){return p[q]};let yt=null;function qt(q,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let It=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let D=0;D<ht.length;D++){let re=ht[D],zt=null;if(u!==null)zt=u.getViewport(re);else{let bt=d.getViewSubImage(f,re);zt=bt.viewport,D===0&&(t.setRenderTargetTextures(y,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(y))}let Nt=P[D];Nt===void 0&&(Nt=new Ne,Nt.layers.enable(D),Nt.viewport=new ue,P[D]=Nt),Nt.matrix.fromArray(re.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(re.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(zt.x,zt.y,zt.width,zt.height),D===0&&(C.matrix.copy(Nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(Nt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let D=d.getDepthInformation(ht[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<ht.length;D++){let re=ht[D].camera;if(re){let zt=p[re];zt||(zt=new Yr,p[re]=zt);let Nt=d.getCameraImage(re);zt.sourceTexture=Nt}}}}for(let ht=0;ht<R.length;ht++){let It=w[ht],lt=R[ht];It!==null&&lt!==void 0&&lt.update(It,j,l||a)}yt&&yt(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let ft=new Ld;ft.setAnimationLoop(qt),this.setAnimationLoop=function(q){yt=q},this.dispose=function(){}}},es=new Ve,Hv=new Vt;function Gv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),m.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(es)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function l(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(b,R);let w=t.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),R=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],y=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,T=y.length;w<T;w++){let A=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,x=A.length;_<x;_++){let P=A[_];if(u(P,w,_,R)===!0){let C=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],N=0;for(let U=0;U<L.length;U++){let B=L[U],H=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,C+N,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,M,y,R){let w=b.value,T=M+"_"+y;if(R[T]===void 0)return typeof w=="number"||typeof w=="boolean"?R[T]=w:R[T]=w.clone(),!0;{let A=R[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return R[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(b){let M=b.uniforms,y=0,R=16;for(let T=0,A=M.length;T<A;T++){let _=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,P=_.length;x<P;x++){let C=_[x],L=Array.isArray(C.value)?C.value:[C.value];for(let N=0,U=L.length;N<U;N++){let B=L[N],H=v(B),z=y%R,X=z%H.boundary,Z=z+X;y+=X,Z!==0&&R-Z<H.storage&&(y+=R-Z),C.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=H.storage}}}let w=y%R;return w>0&&(y+=R-w),b.__size=y,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Sc=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=Ue;let w=0,T=0,A=null,_=-1,x=null,P=new ue,C=new ue,L=null,N=new Pt(0),U=0,B=e.width,H=e.height,z=1,X=null,Z=null,Q=new ue(0,0,B,H),at=new ue(0,0,B,H),yt=!1,qt=new Xs,ft=!1,q=!1,j=new Vt,ht=new O,It=new ue,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function ie(){return A===null?z:1}let D=n;function re(E,V){return e.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",it,!1),D===null){let V="webgl2";if(D=re(V,E),D===null)throw re(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let zt,Nt,bt,Qt,Mt,Ht,Ie,_e,I,S,W,K,nt,J,Ct,ct,Tt,Rt,st,vt,Gt,Lt,pt,jt;function k(){zt=new c0(D),zt.init(),Lt=new zv(D,zt),Nt=new e0(D,zt,t,Lt),bt=new Ov(D,zt),Nt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Qt=new u0(D),Mt=new wv,Ht=new Bv(D,zt,bt,Mt,Nt,Lt,Qt),Ie=new i0(y),_e=new o0(y),I=new vp(D),pt=new Qg(D,I),S=new l0(D,I,Qt,pt),W=new f0(D,S,I,Qt),st=new d0(D,Nt,Ht),ct=new n0(Mt),K=new Sv(y,Ie,_e,zt,Nt,pt,ct),nt=new Gv(y,Mt),J=new Ev,Ct=new Lv(zt),Rt=new jg(y,Ie,_e,bt,W,u,c),Tt=new Nv(y,W,Nt),jt=new Wv(D,Qt,Nt,bt),vt=new t0(D,zt,Qt),Gt=new h0(D,zt,Qt),Qt.programs=K.programs,y.capabilities=Nt,y.extensions=zt,y.properties=Mt,y.renderLists=J,y.shadowMap=Tt,y.state=bt,y.info=Qt}k();let ot=new ph(y,D);this.xr=ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=zt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=zt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(B,H,!1))},this.getSize=function(E){return E.set(B,H)},this.setSize=function(E,V,Y=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,H=V,e.width=Math.floor(E*z),e.height=Math.floor(V*z),Y===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(B*z,H*z).floor()},this.setDrawingBufferSize=function(E,V,Y){B=E,H=V,z=Y,e.width=Math.floor(E*Y),e.height=Math.floor(V*Y),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Q)},this.setViewport=function(E,V,Y,$){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,V,Y,$),bt.viewport(P.copy(Q).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(at)},this.setScissor=function(E,V,Y,$){E.isVector4?at.set(E.x,E.y,E.z,E.w):at.set(E,V,Y,$),bt.scissor(C.copy(at).multiplyScalar(z).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){bt.setScissorTest(yt=E)},this.setOpaqueSort=function(E){X=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Y=!0){let $=0;if(E){let G=!1;if(A!==null){let rt=A.texture.format;G=rt===Xo||rt===Wo||rt===Go}if(G){let rt=A.texture.type,mt=rt===vn||rt===Wn||rt===$s||rt===Zs||rt===Vo||rt===Ho,Et=Rt.getClearColor(),St=Rt.getClearAlpha(),kt=Et.r,Xt=Et.g,Dt=Et.b;mt?(g[0]=kt,g[1]=Xt,g[2]=Dt,g[3]=St,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=kt,v[1]=Xt,v[2]=Dt,v[3]=St,D.clearBufferiv(D.COLOR,0,v))}else $|=D.COLOR_BUFFER_BIT}V&&($|=D.DEPTH_BUFFER_BIT),Y&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Rt.dispose(),J.dispose(),Ct.dispose(),Mt.dispose(),Ie.dispose(),_e.dispose(),W.dispose(),pt.dispose(),jt.dispose(),K.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Bn),ot.removeEventListener("sessionend",Hh),Ui.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=Qt.autoReset,V=Tt.enabled,Y=Tt.autoUpdate,$=Tt.needsUpdate,G=Tt.type;k(),Qt.autoReset=E,Tt.enabled=V,Tt.autoUpdate=Y,Tt.needsUpdate=$,Tt.type=G}function it(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){let V=E.target;V.removeEventListener("dispose",tt),At(V)}function At(E){Jt(E),Mt.remove(E)}function Jt(E){let V=Mt.get(E).programs;V!==void 0&&(V.forEach(function(Y){K.releaseProgram(Y)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Y,$,G,rt){V===null&&(V=lt);let mt=G.isMesh&&G.matrixWorld.determinant()<0,Et=cf(E,V,Y,$,G);bt.setMaterial($,mt);let St=Y.index,kt=1;if($.wireframe===!0){if(St=S.getWireframeAttribute(Y),St===void 0)return;kt=2}let Xt=Y.drawRange,Dt=Y.attributes.position,se=Xt.start*kt,pe=(Xt.start+Xt.count)*kt;rt!==null&&(se=Math.max(se,rt.start*kt),pe=Math.min(pe,(rt.start+rt.count)*kt)),St!==null?(se=Math.max(se,0),pe=Math.min(pe,St.count)):Dt!=null&&(se=Math.max(se,0),pe=Math.min(pe,Dt.count));let Re=pe-se;if(Re<0||Re===1/0)return;pt.setup(G,$,Et,Y,St);let ye,ge=vt;if(St!==null&&(ye=I.get(St),ge=Gt,ge.setIndex(ye)),G.isMesh)$.wireframe===!0?(bt.setLineWidth($.wireframeLinewidth*ie()),ge.setMode(D.LINES)):ge.setMode(D.TRIANGLES);else if(G.isLine){let Ft=$.linewidth;Ft===void 0&&(Ft=1),bt.setLineWidth(Ft*ie()),G.isLineSegments?ge.setMode(D.LINES):G.isLineLoop?ge.setMode(D.LINE_LOOP):ge.setMode(D.LINE_STRIP)}else G.isPoints?ge.setMode(D.POINTS):G.isSprite&&ge.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ft=G._multiDrawStarts,we=G._multiDrawCounts,ce=G._multiDrawCount,dn=St?I.get(St).bytesPerElement:1,_s=Mt.get($).currentProgram.getUniforms();for(let fn=0;fn<ce;fn++)_s.setValue(D,"_gl_DrawID",fn),ge.render(Ft[fn]/dn,we[fn])}else if(G.isInstancedMesh)ge.renderInstances(se,Re,G.count);else if(Y.isInstancedBufferGeometry){let Ft=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,we=Math.min(Y.instanceCount,Ft);ge.renderInstances(se,Re,we)}else ge.render(se,Re)};function ve(E,V,Y){E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Ra(E,V,Y),E.side=ni,E.needsUpdate=!0,Ra(E,V,Y),E.side=be):Ra(E,V,Y)}this.compile=function(E,V,Y=null){Y===null&&(Y=E),p=Ct.get(Y),p.init(V),M.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==Y&&E.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let rt=G.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let Et=rt[mt];ve(Et,Y,G),$.add(Et)}else ve(rt,Y,G),$.add(rt)}),p=M.pop(),$},this.compileAsync=function(E,V,Y=null){let $=this.compile(E,V,Y);return new Promise(G=>{function rt(){if($.forEach(function(mt){Mt.get(mt).currentProgram.isReady()&&$.delete(mt)}),$.size===0){G(E);return}setTimeout(rt,10)}zt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let he=null;function Zn(E){he&&he(E)}function Bn(){Ui.stop()}function Hh(){Ui.start()}let Ui=new Ld;Ui.setAnimationLoop(Zn),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(E){he=E,ot.setAnimationLoop(E),E===null?Ui.stop():Ui.start()},ot.addEventListener("sessionstart",Bn),ot.addEventListener("sessionend",Hh),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,V,A),p=Ct.get(E,M.length),p.init(V),M.push(p),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),qt.setFromProjectionMatrix(j,Ln,V.reversedDepth),q=this.localClippingEnabled,ft=ct.init(this.clippingPlanes,q),m=J.get(E,b.length),m.init(),b.push(m),ot.enabled===!0&&ot.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Yc(rt,V,-1/0,y.sortObjects)}Yc(E,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,Z),Bt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Bt&&Rt.addToRenderList(m,E),this.info.render.frame++,ft===!0&&ct.beginShadows();let Y=p.state.shadowsArray;Tt.render(Y,E,V),ft===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let rt=V.cameras;if(G.length>0)for(let mt=0,Et=rt.length;mt<Et;mt++){let St=rt[mt];Wh($,G,E,St)}Bt&&Rt.render(E);for(let mt=0,Et=rt.length;mt<Et;mt++){let St=rt[mt];Gh(m,E,St,St.viewport)}}else G.length>0&&Wh($,G,E,V),Bt&&Rt.render(E),Gh(m,E,V);A!==null&&T===0&&(Ht.updateMultisampleRenderTarget(A),Ht.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,V),pt.resetDefaultState(),_=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],ft===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Yc(E,V,Y,$){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||qt.intersectsSprite(E)){$&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let mt=W.update(E),Et=E.material;Et.visible&&m.push(E,mt,Et,Y,It.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||qt.intersectsObject(E))){let mt=W.update(E),Et=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(Et)){let St=mt.groups;for(let kt=0,Xt=St.length;kt<Xt;kt++){let Dt=St[kt],se=Et[Dt.materialIndex];se&&se.visible&&m.push(E,mt,se,Y,It.z,Dt)}}else Et.visible&&m.push(E,mt,Et,Y,It.z,null)}}let rt=E.children;for(let mt=0,Et=rt.length;mt<Et;mt++)Yc(rt[mt],V,Y,$)}function Gh(E,V,Y,$){let G=E.opaque,rt=E.transmissive,mt=E.transparent;p.setupLightsView(Y),ft===!0&&ct.setGlobalState(y.clippingPlanes,Y),$&&bt.viewport(P.copy($)),G.length>0&&Ca(G,V,Y),rt.length>0&&Ca(rt,V,Y),mt.length>0&&Ca(mt,V,Y),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Wh(E,V,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Tn(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?hi:vn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let rt=p.state.transmissionRenderTarget[$.id],mt=$.viewport||P;rt.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);let Et=y.getRenderTarget(),St=y.getActiveCubeFace(),kt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(N),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&Rt.render(Y);let Xt=y.toneMapping;y.toneMapping=Un;let Dt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ft===!0&&ct.setGlobalState(y.clippingPlanes,$),Ca(E,Y,$),Ht.updateMultisampleRenderTarget(rt),Ht.updateRenderTargetMipmap(rt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let pe=0,Re=V.length;pe<Re;pe++){let ye=V[pe],ge=ye.object,Ft=ye.geometry,we=ye.material,ce=ye.group;if(we.side===be&&ge.layers.test($.layers)){let dn=we.side;we.side=en,we.needsUpdate=!0,Xh(ge,Y,$,Ft,we,ce),we.side=dn,we.needsUpdate=!0,se=!0}}se===!0&&(Ht.updateMultisampleRenderTarget(rt),Ht.updateRenderTargetMipmap(rt))}y.setRenderTarget(Et,St,kt),y.setClearColor(N,U),Dt!==void 0&&($.viewport=Dt),y.toneMapping=Xt}function Ca(E,V,Y){let $=V.isScene===!0?V.overrideMaterial:null;for(let G=0,rt=E.length;G<rt;G++){let mt=E[G],Et=mt.object,St=mt.geometry,kt=mt.group,Xt=mt.material;Xt.allowOverride===!0&&$!==null&&(Xt=$),Et.layers.test(Y.layers)&&Xh(Et,V,Y,St,Xt,kt)}}function Xh(E,V,Y,$,G,rt){E.onBeforeRender(y,V,Y,$,G,rt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,V,Y,$,E,rt),G.transparent===!0&&G.side===be&&G.forceSinglePass===!1?(G.side=en,G.needsUpdate=!0,y.renderBufferDirect(Y,V,$,G,E,rt),G.side=ni,G.needsUpdate=!0,y.renderBufferDirect(Y,V,$,G,E,rt),G.side=be):y.renderBufferDirect(Y,V,$,G,E,rt),E.onAfterRender(y,V,Y,$,G,rt)}function Ra(E,V,Y){V.isScene!==!0&&(V=lt);let $=Mt.get(E),G=p.state.lights,rt=p.state.shadowsArray,mt=G.state.version,Et=K.getParameters(E,G.state,rt,V,Y),St=K.getProgramCacheKey(Et),kt=$.programs;$.environment=E.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(E.isMeshStandardMaterial?_e:Ie).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",tt),kt=new Map,$.programs=kt);let Xt=kt.get(St);if(Xt!==void 0){if($.currentProgram===Xt&&$.lightsStateVersion===mt)return Yh(E,Et),Xt}else Et.uniforms=K.getUniforms(E),E.onBeforeCompile(Et,y),Xt=K.acquireProgram(Et,St),kt.set(St,Xt),$.uniforms=Et.uniforms;let Dt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=ct.uniform),Yh(E,Et),$.needsLights=hf(E),$.lightsStateVersion=mt,$.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.directionalShadowMap.value=G.state.directionalShadowMap,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotShadowMap.value=G.state.spotShadowMap,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMap.value=G.state.pointShadowMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Xt,$.uniformsList=null,Xt}function qh(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=er.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Yh(E,V){let Y=Mt.get(E);Y.outputColorSpace=V.outputColorSpace,Y.batching=V.batching,Y.batchingColor=V.batchingColor,Y.instancing=V.instancing,Y.instancingColor=V.instancingColor,Y.instancingMorph=V.instancingMorph,Y.skinning=V.skinning,Y.morphTargets=V.morphTargets,Y.morphNormals=V.morphNormals,Y.morphColors=V.morphColors,Y.morphTargetsCount=V.morphTargetsCount,Y.numClippingPlanes=V.numClippingPlanes,Y.numIntersection=V.numClipIntersection,Y.vertexAlphas=V.vertexAlphas,Y.vertexTangents=V.vertexTangents,Y.toneMapping=V.toneMapping}function cf(E,V,Y,$,G){V.isScene!==!0&&(V=lt),Ht.resetTextureUnits();let rt=V.fog,mt=$.isMeshStandardMaterial?V.environment:null,Et=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gi,St=($.isMeshStandardMaterial?_e:Ie).get($.envMap||mt),kt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Dt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,pe=!!Y.morphAttributes.color,Re=Un;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=y.toneMapping);let ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ge=ye!==void 0?ye.length:0,Ft=Mt.get($),we=p.state.lights;if(ft===!0&&(q===!0||E!==x)){let je=E===x&&$.id===_;ct.setState($,E,je)}let ce=!1;$.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==we.state.version||Ft.outputColorSpace!==Et||G.isBatchedMesh&&Ft.batching===!1||!G.isBatchedMesh&&Ft.batching===!0||G.isBatchedMesh&&Ft.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ft.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ft.instancing===!1||!G.isInstancedMesh&&Ft.instancing===!0||G.isSkinnedMesh&&Ft.skinning===!1||!G.isSkinnedMesh&&Ft.skinning===!0||G.isInstancedMesh&&Ft.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ft.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ft.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ft.instancingMorph===!1&&G.morphTexture!==null||Ft.envMap!==St||$.fog===!0&&Ft.fog!==rt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ct.numPlanes||Ft.numIntersection!==ct.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==Xt||Ft.morphTargets!==Dt||Ft.morphNormals!==se||Ft.morphColors!==pe||Ft.toneMapping!==Re||Ft.morphTargetsCount!==ge)&&(ce=!0):(ce=!0,Ft.__version=$.version);let dn=Ft.currentProgram;ce===!0&&(dn=Ra($,V,G));let _s=!1,fn=!1,Sr=!1,Te=dn.getUniforms(),bn=Ft.uniforms;if(bt.useProgram(dn.program)&&(_s=!0,fn=!0,Sr=!0),$.id!==_&&(_=$.id,fn=!0),_s||x!==E){bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(D,"projectionMatrix",E.projectionMatrix),Te.setValue(D,"viewMatrix",E.matrixWorldInverse);let sn=Te.map.cameraPosition;sn!==void 0&&sn.setValue(D,ht.setFromMatrixPosition(E.matrixWorld)),Nt.logarithmicDepthBuffer&&Te.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Te.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,fn=!0,Sr=!0)}if(G.isSkinnedMesh){Te.setOptional(D,G,"bindMatrix"),Te.setOptional(D,G,"bindMatrixInverse");let je=G.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Te.setValue(D,"boneTexture",je.boneTexture,Ht))}G.isBatchedMesh&&(Te.setOptional(D,G,"batchingTexture"),Te.setValue(D,"batchingTexture",G._matricesTexture,Ht),Te.setOptional(D,G,"batchingIdTexture"),Te.setValue(D,"batchingIdTexture",G._indirectTexture,Ht),Te.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Te.setValue(D,"batchingColorTexture",G._colorsTexture,Ht));let Sn=Y.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&st.update(G,Y,dn),(fn||Ft.receiveShadow!==G.receiveShadow)&&(Ft.receiveShadow=G.receiveShadow,Te.setValue(D,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(bn.envMap.value=St,bn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(bn.envMapIntensity.value=V.environmentIntensity),fn&&(Te.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&lf(bn,Sr),rt&&$.fog===!0&&nt.refreshFogUniforms(bn,rt),nt.refreshMaterialUniforms(bn,$,z,H,p.state.transmissionRenderTarget[E.id]),er.upload(D,qh(Ft),bn,Ht)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(er.upload(D,qh(Ft),bn,Ht),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Te.setValue(D,"center",G.center),Te.setValue(D,"modelViewMatrix",G.modelViewMatrix),Te.setValue(D,"normalMatrix",G.normalMatrix),Te.setValue(D,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let je=$.uniformsGroups;for(let sn=0,$c=je.length;sn<$c;sn++){let Ni=je[sn];jt.update(Ni,dn),jt.bind(Ni,dn)}}return dn}function lf(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function hf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,V,Y){let $=Mt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Mt.get(E.texture).__webglTexture=V,Mt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let Y=Mt.get(E);Y.__webglFramebuffer=V,Y.__useDefaultFramebuffer=V===void 0};let uf=D.createFramebuffer();this.setRenderTarget=function(E,V=0,Y=0){A=E,w=V,T=Y;let $=!0,G=null,rt=!1,mt=!1;if(E){let St=Mt.get(E);if(St.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(St.__webglFramebuffer===void 0)Ht.setupRenderTarget(E);else if(St.__hasExternalTextures)Ht.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(St.__boundDepthTexture!==Dt){if(Dt!==null&&Mt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(E)}}let kt=E.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(mt=!0);let Xt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?G=Xt[V][Y]:G=Xt[V],rt=!0):E.samples>0&&Ht.useMultisampledRTT(E)===!1?G=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?G=Xt[Y]:G=Xt,P.copy(E.viewport),C.copy(E.scissor),L=E.scissorTest}else P.copy(Q).multiplyScalar(z).floor(),C.copy(at).multiplyScalar(z).floor(),L=yt;if(Y!==0&&(G=uf),bt.bindFramebuffer(D.FRAMEBUFFER,G)&&$&&bt.drawBuffers(E,G),bt.viewport(P),bt.scissor(C),bt.setScissorTest(L),rt){let St=Mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,St.__webglTexture,Y)}else if(mt){let St=V;for(let kt=0;kt<E.textures.length;kt++){let Xt=Mt.get(E.textures[kt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+kt,Xt.__webglTexture,Y,St)}}else if(E!==null&&Y!==0){let St=Mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,Y)}_=-1},this.readRenderTargetPixels=function(E,V,Y,$,G,rt,mt,Et=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St){bt.bindFramebuffer(D.FRAMEBUFFER,St);try{let kt=E.textures[Et],Xt=kt.format,Dt=kt.type;if(!Nt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-$&&Y>=0&&Y<=E.height-G&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(V,Y,$,G,Lt.convert(Xt),Lt.convert(Dt),rt))}finally{let kt=A!==null?Mt.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,V,Y,$,G,rt,mt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(St=St[mt]),St)if(V>=0&&V<=E.width-$&&Y>=0&&Y<=E.height-G){bt.bindFramebuffer(D.FRAMEBUFFER,St);let kt=E.textures[Et],Xt=kt.format,Dt=kt.type;if(!Nt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,rt.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Et),D.readPixels(V,Y,$,G,Lt.convert(Xt),Lt.convert(Dt),0);let pe=A!==null?Mt.get(A).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,pe);let Re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rd(D,Re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,rt),D.deleteBuffer(se),D.deleteSync(Re),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Y=0){let $=Math.pow(2,-Y),G=Math.floor(E.image.width*$),rt=Math.floor(E.image.height*$),mt=V!==null?V.x:0,Et=V!==null?V.y:0;Ht.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,mt,Et,G,rt),bt.unbindTexture()};let df=D.createFramebuffer(),ff=D.createFramebuffer();this.copyTextureToTexture=function(E,V,Y=null,$=null,G=0,rt=null){rt===null&&(G!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=G,G=0):rt=0);let mt,Et,St,kt,Xt,Dt,se,pe,Re,ye=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(Y!==null)mt=Y.max.x-Y.min.x,Et=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,kt=Y.min.x,Xt=Y.min.y,Dt=Y.isBox3?Y.min.z:0;else{let Sn=Math.pow(2,-G);mt=Math.floor(ye.width*Sn),Et=Math.floor(ye.height*Sn),E.isDataArrayTexture?St=ye.depth:E.isData3DTexture?St=Math.floor(ye.depth*Sn):St=1,kt=0,Xt=0,Dt=0}$!==null?(se=$.x,pe=$.y,Re=$.z):(se=0,pe=0,Re=0);let ge=Lt.convert(V.format),Ft=Lt.convert(V.type),we;V.isData3DTexture?(Ht.setTexture3D(V,0),we=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ht.setTexture2DArray(V,0),we=D.TEXTURE_2D_ARRAY):(Ht.setTexture2D(V,0),we=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let ce=D.getParameter(D.UNPACK_ROW_LENGTH),dn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),_s=D.getParameter(D.UNPACK_SKIP_PIXELS),fn=D.getParameter(D.UNPACK_SKIP_ROWS),Sr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);let Te=E.isDataArrayTexture||E.isData3DTexture,bn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Sn=Mt.get(E),je=Mt.get(V),sn=Mt.get(Sn.__renderTarget),$c=Mt.get(je.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,$c.__webglFramebuffer);for(let Ni=0;Ni<St;Ni++)Te&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,G,Dt+Ni),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.get(V).__webglTexture,rt,Re+Ni)),D.blitFramebuffer(kt,Xt,mt,Et,se,pe,mt,Et,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Mt.has(E)){let Sn=Mt.get(E),je=Mt.get(V);bt.bindFramebuffer(D.READ_FRAMEBUFFER,df),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ff);for(let sn=0;sn<St;sn++)Te?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,G,Dt+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,G),bn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,rt,Re+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,rt),G!==0?D.blitFramebuffer(kt,Xt,mt,Et,se,pe,mt,Et,D.COLOR_BUFFER_BIT,D.NEAREST):bn?D.copyTexSubImage3D(we,rt,se,pe,Re+sn,kt,Xt,mt,Et):D.copyTexSubImage2D(we,rt,se,pe,kt,Xt,mt,Et);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(we,rt,se,pe,Re,mt,Et,St,ge,Ft,ye.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(we,rt,se,pe,Re,mt,Et,St,ge,ye.data):D.texSubImage3D(we,rt,se,pe,Re,mt,Et,St,ge,Ft,ye):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,rt,se,pe,mt,Et,ge,Ft,ye.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,rt,se,pe,ye.width,ye.height,ge,ye.data):D.texSubImage2D(D.TEXTURE_2D,rt,se,pe,mt,Et,ge,Ft,ye);D.pixelStorei(D.UNPACK_ROW_LENGTH,ce),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,dn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,_s),D.pixelStorei(D.UNPACK_SKIP_ROWS,fn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Sr),rt===0&&V.generateMipmaps&&D.generateMipmap(we),bt.unbindTexture()},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&Ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ht.setTextureCube(E,0):E.isData3DTexture?Ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ht.setTexture2DArray(E,0):Ht.setTexture2D(E,0),bt.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,bt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Xv=new Ji(-1,1,1,-1,0,1),gh=class extends xe{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},qv=new gh,Tc=class{constructor(t){this._mesh=new Ut(qv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Ec={x0:-34,x1:34,y0:0,y1:53,z0:-23,z1:30,W:49.7,sand:5},O1=[[-16,94,4,11,5,10],[-11,94,8,7,3.6,7],[-20,98,1,7,6,7],[-17,104,0,6,6,6],[-23,101,3,7,2.6,6],[-15,110,-1,6,6,6],[-21,114,0,7,2.6,6],[-13,116.5,0,7,3.6,7],[-3,116,0,8,1.9,6.5],[6,115.6,0,7,1.7,6],[11.5,116,0,4.4,1.8,5],[16,94,9,9.5,5,7],[25,95,3,8,5,8],[28,96,0,6,5,6],[21,100,1,7,5,6],[24,104,-1,5.4,4.6,5],[22.5,107.5,-1,3.6,3,3.6]].map(i=>[i[0],i[1]-88,i[2],i[3],i[4],i[5]]);var pa=[-20,9.3,3],sr=[16.6,6.6,11.5];var Fn=Ec.W,rr=new O(0,112,3),oe={uT:{value:0},uSpotM:{value:new Vt},uCau:{value:null},uSdf:{value:null},uLampC:{value:new Pt},uLampP:{value:rr},uFluo:{value:0},uFogC:{value:new Pt},uAbs:{value:new O(.0085,.0042,.003)},uSct:{value:.011},uEnvC:{value:null},uRoom:{value:null},uRoomB:{value:1},uCap:{value:0},uPlayer:{value:new O(0,-99,0)},uAgi:{value:1}},_h={ultra:{pr:2,msaa:4,shadow:4096,refl:.6,vol:28,dof:1,cau:640,grid:200,dens:1,bloom:6},hoch:{pr:1.5,msaa:4,shadow:2048,refl:.5,vol:20,dof:1,cau:512,grid:160,dens:1,bloom:6},mittel:{pr:1.25,msaa:4,shadow:2048,refl:0,vol:12,dof:0,cau:384,grid:120,dens:.7,bloom:5},tief:{pr:1,msaa:0,shadow:1024,refl:0,vol:7,dof:0,cau:256,grid:84,dens:.45,bloom:4}},vh="vec3 wav(vec2 p,float t){ p+=.7*sin(p.yx*.21+t*vec2(.6,.47)); vec3 r=vec3(0.); float a=.4,l=15.; for(int i=0;i<8;i++){ float k=6.2832/l; vec2 d=vec2(cos(a),sin(a)); float ph=dot(d,p)*k-t*sqrt(981.*k)*.42+a*3.; float s=.05; r.xy+=d*s*cos(ph); r.z+=s/k*sin(ph); a+=2.39996; l*=.74; } return r; }",xh=`uniform float uT,uFluo,uSct,uCap; uniform mat4 uSpotM; uniform sampler2D uCau; uniform highp sampler3D uSdf; uniform vec3 uLampC,uLampP,uFogC,uAbs,uPlayer;
float sd(vec3 p){ vec3 q=(p-vec3(-35.,0.,-24.))/vec3(70.,52.,55.); return (texture(uSdf,clamp(q,.001,.999)).r*255.-128.)*.1; }
vec3 lampAt(vec3 p,float lod){ vec4 c=uSpotM*vec4(p,1.); vec3 k=textureLod(uCau,c.xy/c.w,lod).rgb; float d=distance(p,uLampP); return uLampC*k*(11025./(d*d)); }
vec3 water(vec3 c,vec3 p){ vec3 v=p-cameraPosition; float d=length(v); vec3 dir=v/max(d,1e-3); float up=clamp(mix(p.y,cameraPosition.y,.5)/${Fn.toFixed(1)},0.,1.); vec3 f=uFogC*(.28+.9*up*up)*(1.+.7*max(dir.y,0.)); return c*exp(-uAbs*d)+f*(1.-exp(-uSct*d)); }`,qn=`float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Yv=0;function Ce(i,t={}){let e=t.key||"w"+Yv++,n={...t.uni||{}};return n.uFl={value:t.fluo||0},n.uTr={value:t.trans||0},i.userData.un=n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,oe,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT; uniform vec3 uPlayer; ${t.vpars||""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vnrm||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert||""}`).replace("#include <project_vertex>",`#include <project_vertex>
 vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
#endif
 vW=(modelMatrix*wq).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uFl,uTr; ${xh} ${t.pars||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.nrm||""}`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
 { vec3 wn=inverseTransformDirection(normal,viewMatrix); float ao=${t.ao||"clamp(1.-.5*max(0.,1.-sd(vW+wn*1.2)/1.2)-.32*max(0.,1.-sd(vW+wn*3.5)/3.5)-.2*max(0.,1.-sd(vW+wn*7.)/7.),.12,1.)"};
  reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao;
  if(uTr>0.||uFl>0.){ vec3 la=lampAt(vW,2.5)*mix(.35,1.,ao); vec3 vd=normalize(vW-cameraPosition); float bk=.35+.9*pow(clamp(dot(vd,normalize(uLampP-vW)),0.,1.),2.)+.25*(1.-abs(dot(vd,wn)));
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*la*uTr*bk*.13; totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*uFl*uFluo*(.2+.8*ao)*(.35+.65*smoothstep(-.6,.9,wn.y))*(.8+.4*(1.-abs(dot(vd,wn)))); } }`).replace("#include <fog_fragment>","gl_FragColor.rgb=water(gl_FragColor.rgb,vW);")},i.customProgramCacheKey=()=>e,i}var Od=`float fres(float ci,float n){ float s2=n*n*(1.-ci*ci); if(s2>=1.) return 1.; float ct=sqrt(1.-s2); float a=(n*ci-ct)/(n*ci+ct),b=(ci-n*ct)/(ci+n*ct); return .5*(a*a+b*b); }
uniform sampler2D uRoom; uniform samplerCube uEnvC; uniform float uRoomB;
vec3 room(vec3 d,float lod){ vec2 uv=vec2(fract(atan(d.x,d.z)/6.28318+.32),.5+asin(clamp(d.y,-1.,1.))/3.14159); vec3 c=textureLod(uRoom,uv,lod).rgb; return c*c*(1.+2.5*smoothstep(.8,1.,c.g))*uRoomB; }
vec3 boxEnv(vec3 p,vec3 r,float lod){ vec3 a=(vec3(34.,${Fn},30.)-p)/r,b=(vec3(-34.,4.,-23.)-p)/r,m=max(a,b); float t=min(min(m.x,m.y),m.z); vec3 h=p+r*t-vec3(0.,27.,8.); return textureLod(uEnvC,vec3(-h.x,h.yz),lod).rgb; }`,Ac=class{constructor(t,e){let n=this.R=new Sc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});n.toneMapping=Un,n.shadowMap.enabled=!0,n.shadowMap.type=Co,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,this.scene=new Gs,this.cam=new Ne(60,1,.12,260),this.scene.background=new Pt(0);let s=this.lamp=new ia("#fff",1,0,32*Math.PI/180,.25,2);s.position.copy(rr),s.target.position.set(0,0,3.01),s.castShadow=!0,s.shadow.camera.near=58,s.shadow.camera.far=116,s.shadow.bias=-6e-4,s.shadow.normalBias=.09,s.shadow.radius=2.2,this.hemi=new ea("#7fb4ff","#6b5a48",1),this.front=new ra("#ffe9cf",.4),this.front.position.set(8,34,60),this.scene.add(s,s.target,this.hemi,this.front),this.fsq=new Tc,this.scale=1,this.hour=12,this.exposure=1,this.fisheye=0,this.focus=12,this.hit=0,this.dofK=1,this.buildSurface(),this.buildPost(),this.setTier(e)}shader(t,e,n={}){return new Ee({vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,...n})}rt(t,e,n={}){return new Tn(Math.max(1,t|0),Math.max(1,e|0),{type:hi,depthBuffer:!1,...n})}setTier(t){let e=this.q=_h[t];this.tier=t;let n=this.lamp;n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map?.dispose(),n.shadow.map=null,this.cauRaw?.dispose(),this.cauRaw=this.rt(e.cau,e.cau),this.cauRT?.dispose(),this.cauRT=this.rt(e.cau,e.cau,{generateMipmaps:!0,minFilter:ln}),n.map=this.cauRT.texture,oe.uCau.value=this.cauRT.texture,this.cauMesh?.geometry.dispose();let s=e.grid,r=new tn(1.16,1.16,s,s);r.translate(.5,.5,0),this.cauMesh||=new Ut(r,this.cauMat),this.cauMesh.geometry=r,this.cauMesh.frustumCulled=!1,this.cauScene||=new Gs().add(this.cauMesh),this.cam.layers.mask=t==="tief"?5:3,this.scene.traverse(a=>{a.userData.full&&(a.count=Math.round(a.userData.full*e.dens))}),this.resize()}resize(){let t=innerWidth,e=innerHeight,n=this.q;this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let s=Math.min(devicePixelRatio||1,n.pr)*this.scale;this.R.setPixelRatio(1),this.R.setSize(t*s|0,e*s|0,!1);let r=this.w=t*s|0,a=this.h=e*s|0;for(let o of["main","half","half2","refl","ldr"])this[o]?.dispose();this.mips?.forEach(o=>o.dispose()),this.main=this.rt(r,a,{samples:n.msaa,depthBuffer:!0,depthTexture:new Yi(r,a,Wn)}),this.half=this.rt(r/2,a/2),this.half2=this.rt(r/2,a/2),this.refl=n.refl?this.rt(r*n.refl,a*n.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:ln}):null,this.mips=[];for(let o=1;o<=n.bloom;o++)this.mips.push(this.rt(r>>o,a>>o));this.surfM.uniforms.uRefl.value=this.refl?.texture||null,this.surfM.uniforms.uHasR.value=this.refl?1:0}setScale(t){t=Math.max(.5,Math.min(1,t)),Math.abs(t-this.scale)>.04&&(this.scale=t,this.resize())}buildSurface(){this.cauMat=new Ee({uniforms:{uT:oe.uT,uAgi:oe.uAgi,uO:{value:new xt},uX:{value:new xt},uY:{value:new xt},uN:{value:512},uK:{value:7}},blending:Ro,blendSrc:aa,blendDst:aa,blendEquation:Vn,depthTest:!1,depthWrite:!1,side:be,vertexShader:`uniform float uT,uAgi,uK; uniform vec2 uO,uX,uY; varying vec2 vO; ${vh} void main(){ vec2 uv=position.xy, p=uO+uX*uv.x+uY*uv.y; vec3 w=wav(p,uT); vec2 o=-w.xy*uK*uAgi; float det=uX.x*uY.y-uX.y*uY.x; vec2 n=uv+vec2(o.x*uY.y-o.y*uY.x,uX.x*o.y-uX.y*o.x)/det; vO=uv; gl_Position=vec4(n*2.-1.,0.,1.); }`,fragmentShader:"uniform float uN; varying vec2 vO; uniform vec3 uCh; void main(){ vec2 a=dFdx(vO),b=dFdy(vO); float k=abs(a.x*b.y-a.y*b.x)*uN*uN; gl_FragColor=vec4(uCh*min(k,5.),1.); }"}),this.cauMat.uniforms.uCh={value:new O},this.surfM=new Ee({side:be,uniforms:{...oe,uRefl:{value:null},uHasR:{value:0},uTM:{value:new Vt},uLedC:{value:new Pt}},vertexShader:`varying vec3 vW; varying vec4 vR; uniform float uT; uniform mat4 uTM; ${vh} void main(){ vec3 p=position; p.y+=wav(p.xz,uT).z*.6; vW=p; vR=uTM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vW; varying vec4 vR; uniform sampler2D uRefl; uniform float uHasR,uAgi; uniform vec3 uLedC; ${xh} ${Od} ${vh}
      void main(){ vec3 w=wav(vW.xz,uT); vec2 g=w.xy*uAgi*1.1; vec3 n=normalize(vec3(g.x,-1.,g.y)); vec3 v=normalize(vW-cameraPosition); float ci=clamp(-dot(v,n),0.,1.); float F=fres(ci,1.34); vec3 r=reflect(v,n); r.y=min(r.y,-.02);
       vec3 R=uHasR>.5?textureLod(uRefl,vR.xy/vR.w+g*vec2(.16,.16),1.).rgb:boxEnv(vW,normalize(r),0.); vec3 Tr=vec3(0.); vec3 t=refract(v,n,1.34);
       if(F<1.){ vec3 h=vW+t*((63.-vW.y)/max(t.y,.02)); vec2 q=h.xz-vec2(0.,3.); float box=smoothstep(9.2,8.8,max(abs(q.x),abs(q.y))); vec2 c=fract(q/2.35+.5)-.5; float inn=smoothstep(6.4,6.1,max(abs(q.x),abs(q.y))); float led=smoothstep(.34,.16,length(c))*inn; Tr=room(t,2.)*.35; Tr=mix(Tr,vec3(.012)+uLedC*(led*14.+inn*1.3),box); Tr+=uLedC*.5*exp(-length(q)*.09); }
       vec3 c=mix(Tr,R*.94,F)+uLedC*.02*pow(max(w.z*2.,0.),2.); gl_FragColor=vec4(water(c,vW),1.); }`});let t=new tn(68,53,90,70);t.rotateX(Math.PI/2),t.translate(0,Fn,3.5),this.surf=new Ut(t,this.surfM),this.surf.frustumCulled=!1,this.scene.add(this.surf),this.glassM=new Ee({side:be,uniforms:{...oe},vertexShader:"varying vec3 vW,vN; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec3 vW,vN; ${xh} ${Od} ${qn} void main(){ vec3 n=normalize(vN),v=normalize(vW-cameraPosition); if(dot(n,v)>0.) n=-n; float ci=clamp(-dot(v,n),0.,1.); float F=uCap>.5?0.:fres(ci,1.34); vec3 R=uCap>.5?vec3(0.):boxEnv(vW,reflect(v,n)+1e-4,0.); vec3 t=refract(v,n,1.34); vec3 Tr=F<1.?room(normalize(t),1.2):vec3(0.);
       float e=min(min(34.-abs(vW.x)+step(33.5,abs(vW.x))*9.,abs(vW.z-3.5)<26.4?26.5-abs(vW.z-3.5)+step(26.,vW.z-3.5)*9.:9.),9.); float film=vn(vW*.35)*vn(vW*1.3+4.); float low=smoothstep(12.,4.,vW.y); vec3 la=lampAt(vW,3.); vec3 dirt=vec3(.32,.36,.2)*la*(.012+film*.05*low+.02*smoothstep(${(Fn-1.2).toFixed(1)},${Fn},vW.y)); float spk=step(.9965,h31(floor(vW*3.1)))*smoothstep(.45,.1,length(fract(vW*3.1)-.5)); dirt+=vec3(.5,.42,.45)*la*spk*.12;
       vec3 c=mix(Tr,R*.93,F)+dirt; c=mix(vec3(.004),c,smoothstep(.1,.5,e)); gl_FragColor=vec4(water(c,vW),1.); }`});let e=(n,s,r,a,o,c)=>{let l=new Ut(new tn(n,s),this.glassM);return l.position.set(r,a,o),l.rotation.y=c,this.scene.add(l),l};this.glass=[e(68,50,0,25,30,Math.PI),e(53,50,-34,25,3.5,Math.PI/2),e(53,50,34,25,3.5,-Math.PI/2)],this.cube=new Xi(512,{type:hi,generateMipmaps:!0,minFilter:ln}),this.cubeCam=new Vs(.5,200,this.cube),this.cubeCam.position.set(0,27,8),this.cubeCam.children.forEach(n=>n.layers.enable(1)),this.cubeCam.layers.enable(1),this.scene.add(this.cubeCam),this.black=new Xi(4),oe.uEnvC.value=this.black.texture,this.vcam=new Ne}buildPost(){this.cblM=this.shader("uniform sampler2D tI; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){ float k=exp(-float(i*i+j*j)*.42); c+=textureLod(tI,vUv+vec2(i,j)*uPx,0.).rgb*k; w+=k; } c/=w; float l=dot(c,vec3(.33)); c=mix(vec3(l),c,.7); c=mix(vec3(.8),c,.78); gl_FragColor=vec4(c*2.6/(1.6+c),1.); }",{tI:{value:null},uPx:{value:new xt}});let t="uniform sampler2D tD; uniform mat4 uPI; uniform vec2 uNF; varying vec2 vUv; float lin(vec2 uv){ float z=textureLod(tD,uv,0.).r*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); } vec3 vp(vec2 uv){ float d=lin(uv); vec4 p=uPI*vec4(uv*2.-1.,0.,1.); return vec3(p.xy/p.w/(-p.z/p.w)*d,-d); }",e=()=>({tD:{value:null},uPI:{value:new Vt},uNF:{value:new xt}});this.volM=this.shader(`#include <packing>
      ${t} uniform mat4 uCW,uSpotM; uniform sampler2D uCau,tS; uniform vec3 uLampC,uLampP,uCP; uniform float uFr,uSt; uniform vec2 uRes;
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ vec3 P=vp(vUv); float nz=ign(gl_FragCoord.xy+uFr*5.588); vec3 N=normalize(cross(dFdx(P),dFdy(P))); float d=-P.z,R=min(2.6,d*.22),occ=0.; float px=R/d*.9; for(int i=0;i<10;i++){ float a=float(i)*2.4+nz*6.283,r=sqrt((float(i)+nz)/10.); vec2 o=vec2(cos(a),sin(a)*uRes.x/uRes.y)*r*px; vec3 q=vp(vUv+o)-P; float l=length(q); occ+=max(0.,dot(q,N)/(l+.05)-.12)*smoothstep(R*1.6,R*.3,l); } float ao=clamp(1.-occ*.2,0.,1.);
       vec3 wd=(uCW*vec4(P,1.)).xyz-uCP; float L=length(wd); vec3 dir=wd/L; float mx=min(L,85.),st=mx/uSt; vec3 s=vec3(0.); float mu=dot(dir,vec3(0.,1.,0.)); float ph=.52+.9*pow(max(mu,0.),3.)+.35*pow(max(-mu,0.),2.); float x=st*nz; for(float i=0.;i<uSt;i++){ vec3 p=uCP+dir*x; vec4 c=uSpotM*vec4(p,1.); c.xyz/=c.w; float sh=step(c.z-.0008,unpackRGBAToDepth(textureLod(tS,c.xy,0.))); vec3 k=textureLod(uCau,c.xy,1.6).rgb; float dl=distance(p,uLampP); if(p.y<${Fn}) s+=k*k*sh*exp(-x*.012)*(11025./(dl*dl)); x+=st; } gl_FragColor=vec4(s*st*uLampC*ph*vec3(.5,.8,1.),ao); }`,{...e(),uCW:{value:null},uSpotM:oe.uSpotM,uCau:oe.uCau,tS:{value:null},uLampC:oe.uLampC,uLampP:oe.uLampP,uCP:{value:new O},uFr:{value:0},uSt:{value:16},uRes:{value:new xt}}),this.blurM=this.shader(`${t} uniform sampler2D tI; uniform vec2 uPx; void main(){ float d=lin(vUv); vec4 s=vec4(0.); float w=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){ vec2 u=vUv+vec2(i,j)*uPx; float k=exp(-abs(lin(u)-d)*2./(1.+d*.1)); s+=textureLod(tI,u,0.)*k; w+=k; } gl_FragColor=s/max(w,1e-3); }`,{...e(),tI:{value:null},uPx:{value:new xt}}),this.dnM=this.shader("uniform sampler2D tI; uniform vec2 uPx; uniform float uF; varying vec2 vUv; vec3 s(float x,float y){ return min(textureLod(tI,vUv+vec2(x,y)*uPx,0.).rgb,vec3(24.)); } void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(0.,-2.)+s(-2.,0.)+s(2.,0.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; if(uF>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(l-1.05,0.)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tI:{value:null},uPx:{value:new xt},uF:{value:0}}),this.upM=this.shader("uniform sampler2D tI; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=textureLod(tI,vUv+vec2(i,j)*uPx,0.).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(c/16.*.82,1.); }",{tI:{value:null},uPx:{value:new xt}},{blending:li,transparent:!0}),this.finM=this.shader(`${t} uniform sampler2D tI,tH,tB; uniform float uExp,uFish,uFoc,uDof,uFr,uHit,uAsp,uVol,uSat; uniform vec2 uPx;
      float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uFr)*43758.5453); }
      vec3 tone(vec3 x){ x*=uExp; float l=dot(x,vec3(.25,.6,.15)); x=mix(vec3(l),x,uSat); vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return clamp(c,0.,1.); }
      void main(){ vec2 c=vUv-.5; vec2 a=vec2(uAsp,1.); float r2=dot(c*a,c*a); vec2 uv=uFish>.001?.5+c*(1.+uFish*r2)/(1.+uFish*(uAsp*uAsp*.25+.25)):vUv; vec2 ca=c*r2*(.0035+uFish*.02);
       vec3 h; float d=lin(uv); if(uDof>0.){ float co=clamp(abs(1./d-1./uFoc)*uDof,0.,1.)*step(.8,d); float R=co*7.; vec3 s=textureLod(tI,uv,0.).rgb; float w=1.; float j=rnd(uv)*6.28; for(int i=1;i<22;i++){ float t=float(i)*2.39996+j,q=sqrt(float(i)/22.); vec2 u=uv+vec2(cos(t),sin(t))*q*R*uPx; float dd=lin(u); float cc=clamp(abs(1./dd-1./uFoc)*uDof,0.,1.)*7.; float k=dd>d-.6||cc>q*R?1.:0.; k*=step(.01,co); vec3 z=min(textureLod(tI,u,0.).rgb,vec3(12.)); s+=z*k; w+=k; } h=s/w; if(R<1.){ h=mix(vec3(textureLod(tI,uv+ca,0.).r,textureLod(tI,uv,0.).g,textureLod(tI,uv-ca,0.).b),h,R); } } else h=vec3(textureLod(tI,uv+ca,0.).r,textureLod(tI,uv,0.).g,textureLod(tI,uv-ca,0.).b);
       vec4 v=texture2D(tH,uv); h=h*mix(1.,v.a,.85)+v.rgb*uVol; h+=texture2D(tB,uv).rgb*.16; vec3 o=tone(h); o=pow(o,vec3(1./2.2)); o=mix(o,o*o*(3.-2.*o),.34); o*=1.-.5*pow(length(c*vec2(1.05,1.15)),2.6)*2.2; o=mix(o,vec3(.55,.05,.04)*(.4+o),uHit*smoothstep(.2,.8,length(c))); o+=(rnd(vUv)-.5)*.018; gl_FragColor=vec4(o,1.); }`,{...e(),tI:{value:null},tH:{value:null},tB:{value:null},uExp:{value:1},uFish:{value:0},uFoc:{value:10},uDof:{value:0},uFr:{value:0},uHit:{value:0},uAsp:{value:1},uVol:{value:5e-4},uSat:{value:1.12},uPx:{value:new xt}})}blit(t,e){this.fsq.material=t,this.R.setRenderTarget(e),this.fsq.render(this.R)}caustics(){let t=this.lamp,e=this.cauMat.uniforms,n=this.R;if(t.updateMatrixWorld(),t.target.updateMatrixWorld(),t.shadow.updateMatrices(t),oe.uSpotM.value.copy(t.shadow.matrix),!this.aff){let a=t.shadow.matrix.clone().invert(),o=(d,f)=>{let u=new O(d,f,.2).applyMatrix4(a),g=u.sub(rr),v=(Fn-rr.y)/g.y;return new xt(rr.x+g.x*v,rr.z+g.z*v)},c=o(0,0),l=o(1,0),h=o(0,1);e.uO.value.copy(c),e.uX.value.copy(l.sub(c)),e.uY.value.copy(h.sub(c)),this.aff=1}e.uN.value=this.q.cau,n.setRenderTarget(this.cauRaw),n.setClearColor(0,1),n.autoClear=!1,n.clear();let s=this.tier==="tief"?[[1,1,1,9]]:[[1,0,0,8.86],[0,1,0,9],[0,0,1,9.16]];for(let a of s)e.uCh.value.set(a[0],a[1],a[2]),e.uK.value=a[3],n.render(this.cauScene,this.cam);n.autoClear=!0;let r=this.cblM.uniforms;r.tI.value=this.cauRaw.texture,r.uPx.value.set(1/this.q.cau,1/this.q.cau),this.blit(this.cblM,this.cauRT)}capture(){let t=this.R;this.caustics(),t.shadowMap.needsUpdate=!0,oe.uCap.value=1,oe.uEnvC.value=this.black.texture,this.surf.visible=!1;let e=this.scene.environment;this.cubeCam.update(t,this.scene),this.surf.visible=!0,oe.uCap.value=0,oe.uEnvC.value=this.cube.texture,this.pm||=new nr(t);let n=this.pm.fromCubemap(this.cube.texture);this.scene.environment=n.texture,this.env?.dispose(),this.env=n,t.setRenderTarget(null)}render(t){let{R:e,scene:n,cam:s,q:r}=this;if(e.info.reset(),s.updateMatrixWorld(),this.caustics(),e.shadowMap.needsUpdate=!1,this.refl){let l=this.vcam,h=new O;s.getWorldDirection(h),s.position.y+(h.y+Math.tan(s.fov*.0087)*1.2)*60>Fn&&(l.position.set(s.position.x,2*Fn-s.position.y,s.position.z),l.up.set(0,1,0).applyQuaternion(s.quaternion),l.up.y*=-1,l.lookAt(l.position.x+h.x,l.position.y-h.y,l.position.z+h.z),l.projectionMatrix.copy(s.projectionMatrix),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),l.layers.mask=5,this.surfM.uniforms.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.surf.visible=!1,e.setRenderTarget(this.refl),e.clear(),e.render(n,l),this.surf.visible=!0)}this.surfM.uniforms.uLedC.value.copy(oe.uLampC.value).multiplyScalar(.32),e.shadowMap.needsUpdate=t%2===0||!this.lamp.shadow.map,e.setRenderTarget(this.main),e.clear(),e.render(n,s);let a=l=>{let h=l.uniforms;return h.tD.value=this.main.depthTexture,h.uPI.value.copy(s.projectionMatrixInverse),h.uNF.value.set(s.near,s.far),h},o=a(this.volM);o.uCW.value=s.matrixWorld,o.tS.value=this.lamp.shadow.map.texture,o.uCP.value.copy(s.position),o.uFr.value=t%8,o.uSt.value=r.vol,o.uRes.value.set(this.half.width,this.half.height),this.blit(this.volM,this.half),o=a(this.blurM),o.tI.value=this.half.texture,o.uPx.value.set(1/this.half.width,1/this.half.height),this.blit(this.blurM,this.half2);let c=this.main;this.mips.forEach((l,h)=>{let d=this.dnM.uniforms;d.tI.value=c.texture,d.uPx.value.set(1/c.width,1/c.height),d.uF.value=h?0:1,this.blit(this.dnM,l),c=l}),e.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let h=this.mips[l],d=this.upM.uniforms;d.tI.value=h.texture,d.uPx.value.set(1/h.width,1/h.height),this.blit(this.upM,this.mips[l-1])}e.autoClear=!0,o=a(this.finM),o.tI.value=this.main.texture,o.tH.value=this.half2.texture,o.tB.value=this.mips[0].texture,o.uExp.value=this.exposure,o.uFish.value=this.fisheye,o.uFoc.value=this.focus,o.uDof.value=r.dof?this.dofK:0,o.uFr.value=t%97,o.uHit.value=this.hit,o.uAsp.value=s.aspect,o.uPx.value.set(this.h/900/this.w,this.h/900/this.h),this.blit(this.finM,null)}setHour(t){this.hour=t;let e=$v,n=0;for(;n<e.length-2&&e[n+1].h<=t;)n++;let s=e[n],r=e[n+1],a=$l.smoothstep(t,s.h,r.h),o=(d,f)=>d+(f-d)*a,c=d=>new Pt().setRGB(o(s[d][0],r[d][0]),o(s[d][1],r[d][1]),o(s[d][2],r[d][2])),l=o(s.E,r.E),h=c("lc");this.lamp.color.copy(h),this.lamp.intensity=l*11025,oe.uLampC.value.copy(h).multiplyScalar(l),this.hemi.color.copy(c("hs")),this.hemi.groundColor.copy(c("hg")),this.hemi.intensity=o(s.hi,r.hi),this.front.intensity=o(s.rb,r.rb)*.55,oe.uRoomB.value=o(s.rb,r.rb),oe.uFluo.value=o(s.fl,r.fl),oe.uFogC.value.copy(c("fc")),this.exposure=o(s.ex,r.ex),this.scene.environmentIntensity=1}},$v=[{h:0,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.012,fl:.1,fc:[.004,.012,.035],ex:1.5},{h:8.8,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.05,fl:.1,fc:[.004,.012,.035],ex:1.5},{h:10,lc:[.3,.5,1.25],E:5,hs:[.2,.36,.9],hg:[.16,.16,.26],hi:1.1,rb:.5,fl:.55,fc:[.016,.05,.13],ex:.85},{h:12,lc:[.86,.97,1.16],E:8.4,hs:[.45,.66,1],hg:[.5,.44,.36],hi:1.5,rb:.75,fl:.12,fc:[.028,.125,.21],ex:.68},{h:17,lc:[.9,.96,1.08],E:8.4,hs:[.48,.66,1],hg:[.5,.43,.35],hi:1.5,rb:.6,fl:.12,fc:[.034,.125,.2],ex:.68},{h:19.5,lc:[.2,.33,1.3],E:5,hs:[.12,.22,.85],hg:[.12,.11,.3],hi:1,rb:.16,fl:1.15,fc:[.012,.032,.13],ex:.85},{h:20.6,lc:[.16,.24,1.3],E:3.6,hs:[.1,.16,.8],hg:[.09,.08,.28],hi:.8,rb:.08,fl:1.35,fc:[.01,.022,.11],ex:1.15},{h:22,lc:[.35,.5,1],E:.6,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.02,fl:.14,fc:[.004,.012,.035],ex:1.6},{h:24,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.012,fl:.1,fc:[.004,.012,.035],ex:1.5}];var F=(i=0,t=0,e=0)=>new O(i,t,e),Mh=11,Wt=()=>(Mh=Mh*16807%2147483647)/2147483647,et=(i,t)=>i+(t-i)*Wt(),Bd=i=>Mh=i,Zt=(i,t,e)=>i<t?t:i>e?e:i,Ot=(i,t,e)=>i+(t-i)*e,gt=(i,t,e)=>{let n=Zt((e-i)/(t-i),0,1);return n*n*(3-2*n)},bh=i=>i[Math.floor(Math.random()*i.length)],ar=70,yh=52,Zv=55,rs=null,zd=i=>rs=i;function Le(i,t,e){let n=Zt(i+34.5,0,ar-1.001),s=Zt(t-.5,0,yh-1.001),r=Zt(e+23.5,0,Zv-1.001),a=n|0,o=s|0,c=r|0;n-=a,s-=o,r-=c;let l=a+ar*(o+yh*c),h=ar*yh,d=u=>{let g=rs[l+u]+(rs[l+u+1]-rs[l+u])*n,v=rs[l+u+ar]+(rs[l+u+ar+1]-rs[l+u+ar])*n;return g+(v-g)*s},f=d(0);return(f+(d(h)-f)*r)*.1}function as(i,t,e,n){n.set(Le(i+.7,t,e)-Le(i-.7,t,e),Le(i,t+.7,e)-Le(i,t-.7,e),Le(i,t,e+.7)-Le(i,t,e-.7));let r=n.length();return r>1e-5?n.multiplyScalar(1/r):n.set(0,1,0)}var hn=(i,t)=>5+Math.sin(i*.21+t*.09)*.35+Math.cos(t*.27-i*.05)*.35+Math.sin(i*.62+Math.sin(t*.3)*1.6)*.1+1.5*gt(5,-1,Le(i,6.5,t))*gt(-2,1,Le(i,6.5,t)+1.5);function Pi(i,t,e){return Math.min(Le(i,t,e),t-hn(i,e),34-Math.abs(i),30-e,e+23)}function Ze(i,t,e,n=5){let s=t+n;for(let r=0;r<60;r++){let a=Le(i,s,e);if(a<.06||(s-=Math.max(.08,a*.7),s<4))break}return F(i,s,e)}var cr=[],Cc=F(),or=F();function lr(i,t,e){let n=null;for(let l=0;l<3;l++){let h=Le(i.x,i.y,i.z);if(h<t&&(as(i.x,i.y,i.z,Cc),i.addScaledVector(Cc,t-h),n=n||"fels",e)){let d=e.dot(Cc);d<0&&e.addScaledVector(Cc,-d)}}let s=hn(i.x,i.z)+t;i.y<s&&(i.y=s,e&&e.y<0&&(e.y=0),n=n||"sand");let r=34-t,a=30-t,o=-23+t,c=Ec.W-t*.8;Math.abs(i.x)>r&&(i.x=Math.sign(i.x)*r,e&&(e.x=0),n="glas"),i.z>a&&(i.z=a,e&&(e.z=0),n="glas"),i.z<o&&(i.z=o,e&&(e.z=0)),i.y>c&&(i.y=c,e&&e.y>0&&(e.y=0));for(let l of cr){or.subVectors(i,l.p);let h=or.length(),d=l.r+t*.7;if(h<d)if(l.soft)n=l,e&&e.multiplyScalar(.985);else{if(or.multiplyScalar(1/(h||1)),i.addScaledVector(or,d-h),e){let f=e.dot(or);f<0&&e.addScaledVector(or,-f)}n=l}}return n}function di(i,t,e=.3){let n=t.clone().sub(i),s=n.length();if(s<1e-4)return 1;n.multiplyScalar(1/s);let r=0;for(let a=0;a<60&&r<s;a++){let o=i.x+n.x*r,c=i.y+n.y*r,l=i.z+n.z*r,h=Math.min(Le(o,c,l),c-4.6)-e;if(h<.05)return r/s;r+=Math.max(.25,h*.85)}return 1}var os=[{p:F(-29.5,41,-13),d:F(.86,-.16,.48).normalize(),ph:0},{p:F(29.5,41,-13),d:F(-.86,-.2,.46).normalize(),ph:Math.PI}],Sh=(i,t)=>.55+.45*Math.sin(t*.75+i.ph),G1=F(0,47.5,-22);function Ii(i,t,e){e.set(Math.sin(i.z*.16+t*.31)*1.1+Math.sin(i.y*.2+t*.2),Math.sin(i.x*.17+t*.27)*.7,Math.cos(i.x*.13-t*.23)*1.1);for(let r of os){let a=Sh(r,t),o=i.x-r.p.x,c=i.y-r.p.y,l=i.z-r.p.z,h=o*r.d.x+c*r.d.y+l*r.d.z,d=o*o+c*c+l*l;if(h>0){let f=2.6+h*.2,u=Math.max(0,d-h*h),g=44*a/(1+h/9)*Math.exp(-u/(f*f));e.x+=r.d.x*g,e.y+=r.d.y*g,e.z+=r.d.z*g}if(d<150){let f=Math.sqrt(d)+.01,u=h<1.2?190*a/(d+6)*gt(12,8,f):0;e.x-=o/f*u,e.y-=c/f*u,e.z-=l/f*u}}let n=gt(9,2,49.7-i.y)*gt(12,3,i.z+22)*gt(20,15,Math.abs(i.x));n>0&&(e.z-=n*9,e.y+=n*2);let s=Le(i.x,i.y,i.z);return s<2.5&&e.multiplyScalar(Zt(s/2.5,.12,1)),e}var wh=(i,t)=>os.find(e=>{let n=i.x-e.p.x,s=i.y-e.p.y,r=i.z-e.p.z;return n*n+s*s+r*r<9.5&&n*e.d.x+s*e.d.y+r*e.d.z<1.4}),$e=34,xn=23,Pc=26,Rc=i=>[i%$e*2-33,(i/$e|0)%xn*2+5,(i/($e*xn)|0)*2-21.5],Yn=null,Jv=i=>Zt(Math.round((i.x+33)/2),0,$e-1)+$e*(Zt(Math.round((i.y-5)/2),0,xn-1)+xn*Zt(Math.round((i.z+21.5)/2),0,Pc-1));function Ic(i,t){if(!Yn){Yn=new Float32Array($e*xn*Pc);for(let b=0;b<Yn.length;b++){let M=Rc(b),y=Pi(M[0],M[1],M[2]);for(let R of cr)R.soft||(y=Math.min(y,Math.hypot(M[0]-R.p.x,M[1]-R.p.y,M[2]-R.p.z)-R.r));Yn[b]=y}}let e=b=>{let M=Jv(b);if(Yn[M]>1.3)return M;let y=M,R=1e9,w=M%$e,T=(M/$e|0)%xn,A=M/($e*xn)|0;for(let _=-3;_<4;_++)for(let x=-3;x<4;x++)for(let P=-3;P<4;P++){let C=w+_,L=T+x,N=A+P;if(C<0||L<0||N<0||C>=$e||L>=xn||N>=Pc)continue;let U=C+$e*(L+xn*N),B=_*_+x*x+P*P;Yn[U]>1.3&&B<R&&(R=B,y=U)}return y},n=e(i),s=e(t),r=new Float32Array(Yn.length).fill(1e9),a=new Int32Array(Yn.length).fill(-1),o=Rc(s),c=b=>{let M=Rc(b);return Math.hypot(M[0]-o[0],M[1]-o[1],M[2]-o[2])},l=[[c(n),n]];r[n]=0;let h=0,d=()=>{let b=l[0],M=l.pop();if(l.length){let y=0;for(;;){let R=y*2+1;if(R>=l.length||(R+1<l.length&&l[R+1][0]<l[R][0]&&R++,l[R][0]>=M[0]))break;l[y]=l[R],y=R}l[y]=M}return b},f=b=>{let M=l.length;for(l.push(b);M;){let y=M-1>>1;if(l[y][0]<=b[0])break;l[M]=l[y],M=y}l[M]=b};for(;l.length&&h++<2e4;){let[,b]=d();if(b===s)break;let M=b%$e,y=(b/$e|0)%xn,R=b/($e*xn)|0;for(let w=-1;w<2;w++)for(let T=-1;T<2;T++)for(let A=-1;A<2;A++){if(!w&&!T&&!A)continue;let _=M+w,x=y+T,P=R+A;if(_<0||x<0||P<0||_>=$e||x>=xn||P>=Pc)continue;let C=_+$e*(x+xn*P);if(Yn[C]<1.25&&C!==s)continue;let L=Math.hypot(w,T,A)*2+Math.max(0,2.6-Yn[C])*1.2,N=r[b]+L;N<r[C]&&(r[C]=N,a[C]=b,f([N+c(C),C]))}}let u=[t.clone()],g=a[s];for(;g>=0&&g!==n;)u.push(F(...Rc(g))),g=a[g];u.reverse();let v=[],m=i,p=0;for(;p<u.length;){let b=p;for(;b+1<u.length&&di(m,u[b+1],1.2)>=1;)b++;v.push(u[b]),m=u[b],p=b+1}return v.ok=a[s]>=0||n===s,v}var Th=async(i,t)=>{let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);let n=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return t?.(),n},ma=(i,t,e={})=>new Promise((n,s)=>new ta().load(i,r=>{Object.assign(r,{wrapS:Ei,wrapT:Ei,anisotropy:8},e),t?.(),n(r)},void 0,s));function kd(i){let t=new Uint32Array(i,0,2),[e,n]=t,s=8,r=new Int32Array(i,s,n);s+=n*4;let a=new Uint16Array(i,s,e*3);s+=e*6;let o=new Int8Array(i,s,e*3);s+=e*3;let c=new Uint8Array(i,s,e);s+=e;let l=new Uint8Array(i,s,e),h=new Uint32Array(n),d=0;for(let m=0;m<n;m++)h[m]=d+=r[m];let f=new Float32Array(e*3),u=[-34,0,-14];for(let m=0;m<3;m++){let p=0;for(let b=0;b<e;b++)p=p+a[m*e+b]&65535,f[b*3+m]=p/65535*70+u[m]}let g=new Uint8Array(e*2);for(let m=0;m<e;m++)g[m*2]=c[m],g[m*2+1]=l[m];let v=new xe;return v.setAttribute("position",new Se(f,3)),v.setAttribute("normal",new Se(o,3,!0)),v.setAttribute("aA",new Se(g,2,!0)),v.setIndex(new Se(h,1)),v}async function Vd(i){let e=0,n=()=>i(++e/8),s="assets/",[r,a,o,c,l,h,d,f]=await Promise.all([Th(s+"reef.bin.gz",n),Th(s+"reef_lo.bin.gz",n),Th(s+"sdf.bin.gz",n),ma(s+"rock_c.webp",n,{colorSpace:Ue}),ma(s+"rock_n.webp",n),ma(s+"sand_c.webp",n,{colorSpace:Ue}),ma(s+"sand_n.webp",n),ma(s+"room.webp",n,{wrapT:kn})]),u=new Int8Array(o);zd(u);let g=new Uint8Array(u.length);for(let m=0;m<u.length;m++)g[m]=u[m]+128;let v=new ks(g,70,52,55);return v.format=Ks,v.type=vn,v.minFilter=v.magFilter=an,v.unpackAlignment=1,v.needsUpdate=!0,oe.uSdf.value=v,oe.uRoom.value=f,{reef:kd(r),lo:kd(a),rc:c,rn:l,sc:h,sn:d}}var un=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(t,e,n){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(n[0],n[1],n[2]),this.p.length/3-1}tube(t,e,n,s=8,r=!0){let a=t.length,o=F(.3,.2,.93),c=this.p.length/3,l=F(),h=F(),d=F(),f=F(),u=F();for(let g=0;g<a;g++){l.subVectors(t[Math.min(a-1,g+1)],t[Math.max(0,g-1)]).normalize(),h.crossVectors(o,l),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize(),d.crossVectors(l,h),o.copy(h).cross(l).negate();let v=e(g/(a-1)),m=n(g/(a-1));for(let p=0;p<s;p++){let b=p/s*6.2832;u.copy(h).multiplyScalar(Math.cos(b)).addScaledVector(d,Math.sin(b)),this.v(f.copy(t[g]).addScaledVector(u,v),u,m)}}for(let g=0;g<a-1;g++)for(let v=0;v<s;v++){let m=c+g*s+v,p=c+g*s+(v+1)%s;this.i.push(m,p,m+s,p,p+s,m+s)}if(r){let g=e(1),v=n(1),m=c+(a-1)*s,p=this.v(f.copy(t[a-1]).addScaledVector(l,g*.85),l,v);for(let b=0;b<s;b++)this.i.push(m+b,m+(b+1)%s,p)}}add(t,e,n){let s=this.p.length/3,r=t.attributes.position,a=t.attributes.normal,o=F(),c=new $t().getNormalMatrix(e);for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l);let h=typeof n=="function"?n(o):n,d=o.clone().applyMatrix4(e);o.fromBufferAttribute(a,l).applyMatrix3(c).normalize(),this.v(d,o,h)}if(t.index)for(let l=0;l<t.index.count;l++)this.i.push(s+t.index.getX(l));else for(let l=0;l<r.count;l++)this.i.push(s+l)}geo(){let t=new xe;return t.setAttribute("position",new Kt(this.p,3)),t.setAttribute("normal",new Kt(this.n,3)),t.setAttribute("color",new Kt(this.c,3)),t.setIndex(this.i),t}};var ne=i=>{let t=new Pt(i);return[t.r,t.g,t.b]},ze=(i,t,e)=>[Ot(i[0],t[0],e),Ot(i[1],t[1],e),Ot(i[2],t[2],e)],fi=(i,t=new me,e=F(1,1,1))=>new Vt().compose(i,t,e),ga=F(0,1,0),hr=i=>new me().setFromUnitVectors(ga,i),cs=(i,t)=>`{ vec3 q=vW*${i.toFixed(1)}; float e=.35; float a=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-a; normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*${t.toFixed(2)}); }`,$n=i=>new cn({roughness:.55,...i});function Hd(i,t){let e=i.scene,n=()=>i.q.dens,s=w=>{let T=Array.from({length:w},(A,_)=>_);for(let A=w-1;A>0;A--){let _=Wt()*(A+1)|0;[T[A],T[_]]=[T[_],T[A]]}return T};Bd(21);let r={corals:{},glow:{},spots:[]},o=Ce($n({roughness:.82,color:"#ffffff"}),{key:"rock",uni:{tC:{value:t.rc},tN:{value:t.rn}},vpars:"attribute vec2 aA; varying vec2 vA; varying vec3 vN0;",vert:"vA=aA; vN0=normalize(normal);",pars:`varying vec2 vA; varying vec3 vN0; uniform sampler2D tC,tN; ${qn}`,color:`vec3 tw=pow(abs(vN0),vec3(4.)); tw/=tw.x+tw.y+tw.z; vec2 ux=vW.zy*.062,uy=vW.xz*.062,uz=vW.xy*.062; vec3 al=texture2D(tC,ux).rgb*tw.x+texture2D(tC,uy).rgb*tw.y+texture2D(tC,uz).rgb*tw.z; vec3 nh=texture2D(tN,ux).rgb*tw.x+texture2D(tN,uy).rgb*tw.y+texture2D(tN,uz).rgb*tw.z; float ht=nh.b; float big=vn(vW*.16)*.6+vn(vW*.45+7.)*.4, md=vn(vW*1.1+3.)*.6+vn(vW*2.6)*.4;
     float cor=smoothstep(.43,.6,big+md*.28-.1+(ht-.5)*.35); float cor2=smoothstep(.56,.66,vn(vW*.33+31.)+md*.2-.06+(ht-.5)*.3); float alg=smoothstep(.6,.8,vn(vW*.22+53.)+md*.25)*smoothstep(.1,.7,vN0.y);
     vec3 base=al*al*vec3(1.02,.88,.76)*1.05; vec3 pu=mix(vec3(.25,.085,.17),vec3(.47,.21,.33),md)*(.55+al*.9); vec3 pk=mix(vec3(.62,.16,.26),vec3(.8,.38,.42),ht)*(.6+al*.7); vec3 gr=vec3(.16,.2,.055)*(.5+al); vec3 k=mix(base*mix(vec3(1.),vec3(.82,.66,.46),vn(vW*.7+11.)),pu,cor*.82); k=mix(k,pk,cor2*.62); k=mix(k,gr,alg*.55); k*=mix(.55,1.15,smoothstep(.1,.75,vA.y))*mix(.8,1.12,ht); diffuseColor.rgb=k;`,rough:"roughnessFactor=mix(.92,.62,cor2)*mix(1.05,.85,ht);",nrm:"{ vec3 a=texture2D(tN,ux).rgb*2.-1.,b=texture2D(tN,uy).rgb*2.-1.,c=texture2D(tN,uz).rgb*2.-1.; vec3 dn=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z; vec3 q=vW*3.2; float e=.3,z=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-z; vec3 wn=normalize(vN0+dn*1.25-g*.55); normal=normalize((viewMatrix*vec4(wn,0.)).xyz)*(gl_FrontFacing?1.:1.); }",ao:"mix(.1,1.,vA.x)*mix(.55,1.,smoothstep(0.,.7,vA.y))"}),c=new Ut(t.reef,o),l=new Ut(t.lo,o);c.receiveShadow=!0,c.castShadow=l.castShadow=l.receiveShadow=!0,c.layers.set(1),l.layers.set(2),e.add(c,l),r.hi=c,r.lo=l;let h=(()=>{let T=new Float32Array(262144),A=new Uint8ClampedArray(512*512*4),_=[[244,236,220],[232,218,196],[250,247,240],[214,190,162],[196,160,140],[236,226,214],[170,150,138],[226,176,160]];for(let P=0;P<512*512;P++)A[P*4]=150,A[P*4+1]=134,A[P*4+2]=116,A[P*4+3]=255;for(let P=0;P<9500;P++){let C=1.6+Math.pow(Wt(),2.4)*7,L=Wt()*512,N=Wt()*512,U=Wt()*.5+C*.06,B=.6+Wt()*.4,H=Wt()*3.14,z=_[Math.min(7,Math.pow(Wt(),1.5)*8|0)],X=Math.cos(H),Z=Math.sin(H),Q=.82+Wt()*.3;for(let at=-C-1|0;at<=C+1;at++)for(let yt=-C-1|0;yt<=C+1;yt++){let qt=(yt*X+at*Z)/C,ft=(-yt*Z+at*X)/(C*B),q=qt*qt+ft*ft;if(q>1)continue;let j=(N+at+512|0)%512*512+(L+yt+512|0)%512,ht=U+Math.sqrt(1-q)*C*.16;if(ht<T[j])continue;T[j]=ht;let It=Q*(.62+.38*Math.sqrt(1-q));A[j*4]=z[0]*It,A[j*4+1]=z[1]*It,A[j*4+2]=z[2]*It}}let x=new Uint8ClampedArray(512*512*4);for(let P=0;P<512;P++)for(let C=0;C<512;C++){let L=P*512+C,N=T[P*512+(C+1)%512]-T[P*512+(C+512-1)%512],U=T[(P+1)%512*512+C]-T[(P+512-1)%512*512+C];x[L*4]=128-N*90,x[L*4+1]=128-U*90,x[L*4+2]=255,x[L*4+3]=255}return[A,x].map((P,C)=>{let L=new Ws(new Uint8Array(P.buffer),512,512);return L.wrapS=L.wrapT=Ei,L.generateMipmaps=!0,L.minFilter=ln,L.magFilter=an,L.anisotropy=8,C||(L.colorSpace=Ue),L.needsUpdate=!0,L})})();{let w=new tn(68,53,150,118);w.rotateX(-Math.PI/2),w.translate(0,0,3.5);let T=w.attributes.position;for(let x=0;x<T.count;x++)T.setY(x,hn(T.getX(x),T.getZ(x)));w.computeVertexNormals();let A=Ce($n({roughness:.92}),{key:"sand",uni:{tC:{value:t.sc},tN:{value:t.sn},tG:{value:h[0]},tH:{value:h[1]}},pars:`uniform sampler2D tC,tN,tG,tH; ${qn}`,color:"vec2 su=vW.xz*.07, gu=vW.xz*.15, g2=(mat2(.8,.6,-.6,.8)*vW.xz)*.31; float mb=vn(vec3(vW.xz*.16,1.)); vec3 gc=mix(texture2D(tG,gu).rgb,texture2D(tG,g2).rgb,.45); float lo=dot(texture2D(tC,su).rgb,vec3(.33)); vec3 sc=gc*vec3(1.02,.97,.88)*mix(.72,1.18,smoothstep(.42,.86,lo)); sc=mix(sc,sc*vec3(.66,.58,.40),smoothstep(.55,.9,vn(vec3(vW.xz*.17,9.))*.7+mb*.3)*.7); sc*=mix(.6,1.,smoothstep(-.4,1.6,sd(vW+vec3(0.,.8,0.)))); diffuseColor.rgb=sc;",nrm:"{ vec3 a=texture2D(tN,su).rgb*2.-1.; vec2 b=texture2D(tH,gu).rg*2.-1.+(texture2D(tH,g2).rg*2.-1.)*.7; vec3 gn=normalize(cross(dFdy(vW),dFdx(vW))); if(gn.y<0.) gn=-gn; vec3 wn=normalize(vec3(a.x*.8+b.x*.9+gn.x*1.2,1.,-a.y*.8+b.y*.9+gn.z*1.2)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }"}),_=new Ut(w,A);_.receiveShadow=!0,e.add(_)}{let C=function(){return Wt()<.3?[.45,.16,.3]:Wt()<.5?[.5,.42,.34]:[.85,.8,.72]},w=new un,T=new Ae(1,9,7),A=T.attributes.position;for(let L=0;L<A.count;L++){let N=1+Math.sin(A.getX(L)*4+A.getY(L)*5)*.16+Math.sin(A.getZ(L)*7+A.getX(L)*6)*.1;A.setXYZ(L,A.getX(L)*N,A.getY(L)*N,A.getZ(L)*N)}T.computeVertexNormals();let _=520,x=new on(T,Ce($n({roughness:.9}),{key:"rub",pars:qn,color:"diffuseColor.rgb*=.62+.6*vn(vW*7.);",nrm:cs(9,.8)}),_),P=new Pt;for(let L=0;L<_;L++){let N,U,B=0;do N=et(-33,33),U=et(-22,29),B++;while(B<8&&Le(N,6,U)>et(1,14));let H=Math.pow(Wt(),3)*.42+.1;x.setMatrixAt(L,fi(F(N,hn(N,U)+H*.15,U),new me().setFromEuler(new Ve(Wt()*6,Wt()*6,Wt()*6)),F(H*et(.7,1.9),H*et(.5,.9),H))),x.setColorAt(L,P.setRGB(...ze([.72,.66,.58],C(),Wt()*.7)))}x.castShadow=!0,x.receiveShadow=!0,e.add(x)}let d=(w,T,A,_,x={})=>{let P=x.free?F(T,hn(T,_),_):Ze(T,A,_),C=as(P.x,P.y,P.z,F());return x.free&&C.set(0,1,0),r.corals[w]={id:w,p:P.clone(),n:C,m:[],r:x.r||3,name:x.name||w},x.r&&cr.push({p:P.clone().addScaledVector(C,x.h||x.r*.6),r:x.r,kind:w,soft:!!x.soft}),P},f=(w,T,A,_=!0)=>{let x=new Ut(T,A);return x.castShadow=_,x.receiveShadow=!0,e.add(x),r.corals[w].m.push(A),x},u=(w,T={},A={})=>Ce($n({vertexColors:!0,side:be,roughness:.5,...T}),{key:w,fluo:.9,trans:.5,pars:qn,nrm:cs(5,.5),...A}),g="{ vec4 o=instanceMatrix*vec4(0.,0.,0.,1.); float h=position.y; vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); float ph=o.x*.35+o.z*.27; vec3 w=vec3(sin(uT*1.15+ph)*.30+sin(uT*2.6+ph*2.7+o.y)*.10+.10*sin(uT*.42),0.,cos(uT*.95+ph*1.3)*.24+cos(uT*2.2+ph*2.1)*.08)*uSw; vec3 tipw=(instanceMatrix*vec4(0.,.75,0.,1.)).xyz; vec3 aw=tipw-uPlayer; float al=length(aw); w+=aw/max(al,.1)*uLen*.55*smoothstep(3.6,.8,al); w*=uLen*.55; vec3 lw=transpose(mat3(instanceMatrix))*w/(sc*sc); transformed+=lw*h*h; transformed.y-=dot(lw.xz,lw.xz)*.12*h*h; }",v=(w,T)=>{let A=new un;for(let _=0;_<7;_++){let x=_/7*6.283,P=F(Math.cos(x),0,Math.sin(x));A.tube([F(0,0,0),P.clone().multiplyScalar(.3).setY(.55),P.clone().multiplyScalar(.72).setY(1)],C=>.1*(1-C*.45),C=>ze(w,T,C),3,!1)}return A.geo()};function m(w,T,A,_,x,P,C){let L=d(w,T,A,_,{r:C.R||2.4,h:C.R||2.4,name:C.name}),N=new un,U=ne(x),B=ne(P),H=new Dn(.55,1,1,5,1,!0);H.translate(0,.5,0);let z=C.cor??1,X=0,Z=[],Q=(q,j,ht,It,lt)=>{let Bt=[q.clone()],ie=6,D=q.clone(),re=j.clone();for(let Qt=1;Qt<=ie;Qt++)re.add(F(et(-.17,.17),C.up*.085,et(-.16,.16))).normalize(),D.addScaledVector(re,ht/ie),Bt.push(D.clone());let zt=lt===0,Nt=Qt=>ze(U,B,zt?Math.pow(Qt,2.2):Qt*.12);N.tube(Bt,Qt=>It*Ot(1,zt?.62:.82,Qt),Nt,9,!0);let bt=.2/z;for(let Qt=0;Qt<ht;Qt+=bt){let Mt=Qt/ht*ie,Ht=Math.min(ie-1,Mt|0),Ie=Bt[Ht].clone().lerp(Bt[Ht+1],Mt-Ht),_e=Bt[Ht+1].clone().sub(Bt[Ht]).normalize(),I=F(1,0,.3).cross(_e).normalize(),S=_e.clone().cross(I),W=Math.max(3,Math.round(It*10));for(let K=0;K<W;K++){let nt=X++*2.39996+Wt()*.4,J=I.clone().multiplyScalar(Math.cos(nt)).addScaledVector(S,Math.sin(nt)),Ct=It*Ot(1,zt?.62:.82,Qt/ht),ct=J.clone().addScaledVector(_e,.9).normalize(),Tt=C.ch*et(.7,1.3),Rt=Nt(Qt/ht);N.add(H,fi(Ie.clone().addScaledVector(J,Ct*.9),hr(ct),F(C.cw,Tt,C.cw)),st=>ze(Rt,B,st.y>.6?.75:.15)),Wt()<.92&&Z.push([Ie.clone().addScaledVector(J,Ct*.9).addScaledVector(ct,Tt*.85),ct])}}if(lt){let Qt=C.kids||2;for(let Mt=0;Mt<Qt;Mt++)Q(D,re.clone().add(F(et(-1,1)*C.sp,et(0,.3),et(-1,1)*C.sp)).normalize(),ht*et(.6,.85),It*.82,lt-1);for(let Mt=0;Mt<(C.side||0);Mt++){let Ht=2+(Wt()*3|0);Q(Bt[Ht],re.clone().add(F(et(-1,1)*1.3,.2,et(-1,1)*1.3)).normalize(),ht*.55,It*.7,0)}}};for(let q=0;q<C.n;q++){let j=q/C.n*6.283+Wt()*.5;Q(L.clone().add(F(Math.cos(j)*.5*C.w,-.3,Math.sin(j)*.5*C.w)),F(Math.cos(j)*C.w,C.up+Wt()*.5,Math.sin(j)*C.w).normalize(),C.L,C.r,C.k)}let at=new Ae(1,20,10);N.add(at,fi(L.clone().add(F(0,-.25,0)),hr(r.corals[w].n),F(.9*C.w+.35,.55,.9*C.w+.35)),ze(U,[.1,.07,.08],.55)),f(w,N.geo(),u("acro",{},{nrm:cs(9,.6),fluo:C.fl||.7,trans:.3}));let yt=Z.length,qt=s(yt),ft=new on(v(ze(U,B,.5),ze(B,[1,1,1],.35)),Ce($n({vertexColors:!0,roughness:.4,side:be}),{key:"tent",fluo:.8,trans:1,vpars:"uniform float uSw,uLen;",vert:g,uni:{uSw:{value:.5},uLen:{value:.16}}}),yt);for(let q=0;q<yt;q++){let j=Z[q],ht=(C.pl||.1)*et(.7,1.35);ft.setMatrixAt(qt[q],fi(j[0],hr(j[1]),F(ht,ht,ht)))}ft.computeBoundingSphere(),ft.userData.full=yt,ft.count=Math.round(yt*n()),ft.receiveShadow=!0,e.add(ft),r.corals[w].m.push(ft.material)}m("k-sps-orange",-22.5,27.5,6,"#b3541c","#ffc46b",{n:5,L:1.7,r:.34,k:1,w:.8,up:.8,sp:.8,ch:.14,cw:.085,R:2,name:"Orange Acropora"}),m("k-stylo",-13.5,31.5,0,"#4a3fc0","#b9a5ff",{n:8,L:1.9,r:.42,k:2,w:1.15,up:.55,sp:.95,ch:.08,cw:.08,cor:.95,R:3.4,name:"Violette Stylophora"}),m("k-acro-gruen",-4.6,30,2,"#2f8f2a","#c9ff7a",{n:6,L:2.1,r:.33,k:2,w:.8,up:.9,sp:.85,ch:.2,cw:.085,side:1,R:2.8,name:"Gr\xFCne Acropora"}),m("k-rot",.6,29.4,2,"#c22f2a","#ff9c7c",{n:7,L:1.3,r:.32,k:1,w:.95,up:.55,sp:.9,ch:.12,cw:.08,R:1.9,name:"Rote Stylophora"}),m("k-busch",7.6,29,0,"#7d5a9e","#dcbcf5",{n:8,L:2.1,r:.24,k:2,w:.7,up:.8,sp:.7,ch:.12,cw:.07,cor:.7,R:3,name:"Fliederbusch"}),m("k-acro-klein",12.6,29.4,1,"#3f9f28","#e4ff8a",{n:7,L:1.5,r:.25,k:2,w:.9,up:.8,sp:.9,ch:.15,cw:.08,side:1,R:1.9,name:"Kleine gr\xFCne Acropora"}),m("k-violett",20,20.8,1,"#7a2c86","#f08bff",{n:7,L:1.6,r:.25,k:2,w:.85,up:.8,sp:.9,ch:.16,cw:.075,R:2.4,name:"Violette Acropora"});function p(w,T,A,_,x){let P=d(w,T,A,_,{r:x.R,h:x.R*.45,soft:!0,name:x.name}),L=r.corals[w].n.clone().lerp(ga,.6).normalize(),N=hr(L),U=new un,B=ne(x.c0),H=ne(x.c1),z=ne(x.ct),X=[];for(let lt=0;lt<=8;lt++)X.push(F(0,lt/8,0));let Z=x.th/x.len;U.tube(X,lt=>Z*Ot(1.15,.72,lt),lt=>ze(B,H,lt),7,!0);let Q=new Ae(1,9,7);if(x.kind==="hammer"){let lt=x.tip/x.len,Bt=[];for(let ie=0;ie<=12;ie++){let D=Math.sin((ie/12-.5)*Math.PI),re=D*1.15;Bt.push(F(Math.sin(re)*lt*1.7,1+lt*(.9*Math.cos(re)-.6),0))}U.tube(Bt,ie=>{let D=Math.abs(Math.sin((ie-.5)*Math.PI));return lt*(.5+.2*D*D)*Math.sqrt(Math.max(.004,1-Math.pow(D,5)))},ie=>ze(H,z,.62+.38*Math.abs(ie-.5)*2),10,!0)}else if(x.kind==="torch")U.add(Q,fi(F(0,1.01,0),void 0,F(1,1,1).multiplyScalar(x.tip/x.len)),z);else{U.add(Q,fi(F(0,1,0),void 0,F(1,.55,1).multiplyScalar(x.tip/x.len*.55)),z);for(let lt=0;lt<14;lt++){let Bt=lt/14*6.283,ie=x.tip/x.len;U.tube([0,.5,1].map(D=>F(Math.cos(Bt)*ie*(.35+D*1.15),1+ie*.55*Math.sin(D*2.2),Math.sin(Bt)*ie*(.35+D*1.15))),D=>ie*Ot(.17,.1,D),D=>ze(H,z,D*.9),4,!0)}}let at=x.n,yt=s(at),qt=Ce($n({vertexColors:!0,roughness:.32,side:be}),{key:"tent2",fluo:x.fl||.62,trans:1.05,pars:qn,color:"{ float n1=vn(vW*8.),n2=vn(vW*21.+4.); diffuseColor.rgb*=.66+.38*n1+.3*n2; }",nrm:cs(12,.35),vpars:"uniform float uSw,uLen;",vert:g,uni:{uSw:{value:x.sw||1},uLen:{value:x.len}}}),ft=new on(U.geo(),qt,at),q=F(),j=new Pt;for(let lt=0;lt<at;lt++){let Bt=(lt+.5)/at,ie=Math.acos(1-(x.dome||1.15)*Bt),D=lt*2.39996;q.set(Math.sin(ie)*Math.cos(D),Math.cos(ie),Math.sin(ie)*Math.sin(D)).applyQuaternion(N);let re=P.clone().addScaledVector(L,x.base*.1).add(q.clone().multiplyScalar(x.base*et(.75,1))),zt=x.len*et(.72,1.2),Nt=q.clone().addScaledVector(ga,.35).add(F(et(-.2,.2),et(-.1,.2),et(-.2,.2))).normalize();ft.setMatrixAt(yt[lt],fi(re,hr(Nt).multiply(new me().setFromAxisAngle(ga,Wt()*6.28)),F(zt,zt,zt)));let bt=et(.78,1.15);ft.setColorAt(yt[lt],j.setRGB(bt,bt*et(.95,1.05),bt))}ft.castShadow=!0,ft.receiveShadow=!0,ft.computeBoundingSphere(),ft.boundingSphere.radius+=1.5,ft.userData.full=at,ft.count=Math.round(at*n()),e.add(ft),r.corals[w].m.push(qt);let ht=new un,It=new Ae(1,22,14);ht.add(It,fi(P.clone(),N,F(x.base*.95,x.base*.8,x.base*.95)),ze(B,[.12,.1,.09],.45)),f(w,ht.geo(),u("skel",{roughness:.85},{fluo:.1,trans:.2})),r.corals[w].h=x.base+x.len}p("k-hammer-oben",-24.5,30,3,{kind:"hammer",n:320,base:2.6,len:2.6,th:.17,tip:.22,c0:"#1d5a52",c1:"#2f9a86",ct:"#a8ffd9",R:4.4,name:"Hammerkoralle oben"}),p("k-hammer",-12.5,10.5,12,{kind:"hammer",n:420,base:2.9,len:2.8,th:.17,tip:.23,c0:"#4a2c3e",c1:"#7a4f63",ct:"#8dff4f",R:4.8,name:"Grosse Hammerkoralle"}),p("k-gonio",-26,16.5,4.5,{kind:"gonio",n:170,base:3.3,len:2.5,th:.13,tip:.44,c0:"#2b6a50",c1:"#3f9b78",ct:"#a9ffca",R:4.8,sw:.8,dome:1.3,name:"Goniopora"}),p("k-tentakel",30,13,4,{kind:"torch",n:130,base:1.7,len:3.2,th:.17,tip:.27,c0:"#1f6b34",c1:"#38b45a",ct:"#eaffb0",R:3.4,sw:1.3,name:"Fackelkoralle"}),p("k-kugel",24.5,19,4,{kind:"torch",n:70,base:1.1,len:.8,th:.16,tip:.24,c0:"#3a7a48",c1:"#6fc383",ct:"#e2ffd8",R:1.7,sw:.5,name:"Kugelkoralle"}),p("k-braun",22.5,12.5,8.5,{kind:"gonio",n:60,base:1.6,len:1.6,th:.11,tip:.36,c0:"#5b4a30",c1:"#8b7448",ct:"#ffe2a0",R:2.4,sw:.8,name:"Goldene Goniopora"});function b(w,T,A,_,x){let P=new un,C=[];for(let H=0;H<=T;H++)for(let z=0;z<=A;z++){let X=H/T,Z=z/A*6.2832;C.push([_(X,Z),x(X,Z)])}let L=(H,z)=>H*(A+1)+z,N=C.map(()=>F()),U=F(),B=F();for(let H=0;H<T;H++)for(let z=0;z<A;z++){let X=L(H,z),Z=L(H,z+1),Q=L(H+1,z),at=L(H+1,z+1);for(let[yt,qt,ft]of[[X,Z,Q],[Z,at,Q]])U.subVectors(C[qt][0],C[yt][0]),B.subVectors(C[ft][0],C[yt][0]),U.cross(B),N[yt].add(U),N[qt].add(U),N[ft].add(U),P.i.push(yt,qt,ft)}for(let H=0;H<=T;H++)N[L(H,0)].add(N[L(H,A)]),N[L(H,A)].copy(N[L(H,0)]);return C.forEach(([H,z],X)=>P.v(H,N[X].normalize(),z)),P.geo()}let M=(w,T,A,_,x,P,C,L,N,U,B=0)=>{let H=d(w,T,A,_,{r:x*.55,h:.8,name:U}),z=ne(P),X=ne(C);for(let Z=0;Z<N;Z++){let Q=x*(1-Z*.27),at=et(0,6),yt=b(Q,26,110,(ft,q)=>{let j=1+.1*Math.sin(q*2+at)+.06*Math.sin(q*5+at*2)+.022*Math.sin(q*13+at)+.01*Math.sin(q*29);return F(Math.cos(q)*ft*Q*j,ft*ft*Q*.17+Math.sin(q*5+at)*ft*ft*ft*.34+Math.sin(q*11+ft*3+at)*ft*ft*ft*.16+Math.sin(ft*26+Math.sin(q*4)*1.5)*.035*ft,Math.sin(q)*ft*Q*j)},(ft,q)=>ze(ze(z,[z[0]*.6,z[1]*.6,z[2]*.6],.5+.5*Math.sin(ft*30+q*2)),X,gt(.9,1,ft))),qt=f(w,yt,u("plate",{roughness:.6},{fluo:.85,trans:.45,nrm:cs(7,1.1)}));qt.position.copy(H).add(F(et(-.8,.8)*Z,B-.35+Z*.85,et(-.8,.8)*Z)),qt.rotation.set(L,Z*2,L*.3)}};M("k-monti",-10,30.6,6,5.4,"#d9541a","#ffd28a",.1,3,"Montipora"),M("k-blatt",12.5,11.5,13,4.8,"#2f9e35","#d6ff7c",.2,2,"Gr\xFCne Plattenkoralle",1.25);{let A=function(_){return[[ne("#1f7a2e"),ne("#9dff5a")],[ne("#1d3f9c"),ne("#63b7ff")],[ne("#8a2a1c"),ne("#ff9a52")]][_%5<3?0:_%5-2]},w=d("k-scheiben",21.5,8,14,{r:1.6,h:.3,soft:!0,name:"Scheibenanemonen"}),T=0;for(let _=0;_<40&&T<15;_++){let x=21.5+et(-3.6,3.6),P=13.4+et(-3,3),C=Ze(x,9,P);if(Math.abs(C.y-w.y)>3)continue;let L=as(C.x,C.y,C.z,F()),N=et(.6,1.15),U=A(T),B=et(0,6);T++;let H=b(N,18,88,(X,Z)=>F(Math.cos(Z)*X*N,.32*N*(1-X*X)*.6+.1*N*Math.sin(Z*6+B)*X*X+(X<.12?.1:0),Math.sin(Z)*X*N),(X,Z)=>ze(U[0],U[1],Zt(.28+.42*Math.sin(Z*22)*gt(.1,.5,X)+gt(.2,.08,X)*.7+gt(.86,1,X)*.6,0,1))),z=f("k-scheiben",H,u("disc",{roughness:.35},{fluo:.8,trans:.35,nrm:cs(6,.7)}),!1);z.position.copy(C).addScaledVector(L,.32),z.quaternion.copy(hr(L.lerp(ga,.3).normalize()))}}{let A=d("k-lps",-27,5,21,{free:!0,r:2.6,h:0,name:"Acanthophyllia"}),_=ne("#a9350f"),x=ne("#1c6f6c"),P=ne("#e8a24a"),C=U=>.5*Math.sin(U*5+1.3)+.32*Math.sin(U*9+Math.sin(U*2)*2)+.22*Math.sin(U*14+2.1),L=b(4,56,220,(U,B)=>{let H=C(B),z=Math.pow(Math.max(0,Math.sin(gt(.1,1.04,U)*3.1416)),.55),X=U*30+2.2*Math.sin(B*6+1)+1.3*Math.sin(B*13),Z=(.085*Math.sin(X)*(.6+.4*Math.sin(B*27+U*14))+.05*Math.sin(B*52+X*.5))*z*gt(.12,.4,U);return F(Math.cos(B)*U*(3.9+.75*H*U),.12+.78*z*(1+.5*H*U)+Z+.24*gt(.16,.02,U)-gt(.93,1,U)*.35,Math.sin(B)*U*(3.5+.7*H*U))},(U,B)=>{let H=U*30+2.2*Math.sin(B*6+1)+1.3*Math.sin(B*13),z=.5+.5*Math.sin(H),X=.5+.5*Math.sin(B*9+U*8+Math.sin(B*5)*2);return ze(ze(ze(P,_,gt(.05,.3,U)),ze(_,[.35,.05,.12],.6),X*gt(.3,.6,U)*.8),x,gt(.5,.95,U+X*.22)*(.45+.55*z))});f("k-lps",L,u("lps",{roughness:.4},{fluo:.95,trans:.95,nrm:cs(4,.5)})).position.copy(A).add(F(0,.25,0))}{let w=new un,T=[ne("#b98a68"),ne("#cfc0a4"),ne("#8d5a62")];for(let _=0;_<46;_++){let x=et(-27,27),P=et(-8,10),C=Ze(x,et(8,34),P,0);if(Le(C.x,C.y,C.z)>.4||C.y<6)continue;let L=as(C.x,C.y,C.z,F()),N=T[_%3],U=2+Wt()*4|0;for(let B=0;B<U;B++){let H=C.clone().add(F(et(-.45,.45),0,et(-.45,.45))),z=et(.25,.7);H.y=Ze(H.x,H.y,H.z,1).y,w.tube([H.clone().addScaledVector(L,-.2),H.clone().addScaledVector(L,z*.5),H.clone().addScaledVector(L,z).add(F(et(-.1,.1),.1,0))],X=>Ot(.07,.1,X),X=>ze([N[0]*.4,N[1]*.4,N[2]*.4],N,X),8,!1)}}let A=new Ut(w.geo(),u("spg",{roughness:.8},{fluo:.15,trans:.6}));A.castShadow=A.receiveShadow=!0,e.add(A)}let y=Ce($n({color:"#121416",roughness:.42}),{key:"blk"}),R=Ce($n({color:"#5d666b",roughness:.4}),{key:"blk"});{let w=new Ut(new tn(68,53),Ce($n({color:"#0b0d11",roughness:.45}),{key:"back",pars:qn,color:"{ vec3 bq=vW*.21+vec3(vn(vW*.6),vn(vW*.6+9.),0.)*.8; float f=smoothstep(.5,.85,vn(bq)*.65+vn(bq*3.7)*.35)*.34; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.07,.17),f*.75); diffuseColor.rgb+=vec3(.02,.03,.01)*vn(vW*.2+6.); }",ao:"1."}));w.position.set(0,26.5,-22.9),e.add(w);let T=Ce($n({color:"#0a0b0c",roughness:.5}),{key:"blk"});for(let[A,_]of[[-33.8,29.8],[33.8,29.8],[-33.8,-22.7],[33.8,-22.7]]){let x=new Ut(new En(.55,53,.55),T);x.position.set(A,26,_),x.rotation.y=.785,e.add(x)}}{let w=new He,T=(x,P,C,L,N,U,B=y)=>{let H=new Ut(new En(x,P,C),B);H.position.set(L,N,U),H.castShadow=H.receiveShadow=!0,w.add(H)};T(35,2.2,1.4,0,45,-22),T(35,1,1.2,0,51.6,-22);let A=new on(new En(.42,5.6,.7),y,34);for(let x=0;x<34;x++)A.setMatrixAt(x,fi(F(-16.8+x*1.018,48.6,-21.9)));w.add(A);let _=new Ut(new Dn(.9,1.5,3,18),y);_.position.set(-9,46.8,-19.6),_.rotation.x=1.2,w.add(_),e.add(w)}r.rotors=[];for(let w of os){let T=new He;T.position.copy(w.p),T.quaternion.setFromUnitVectors(F(0,0,1),w.d);let A=(N,U,B,H,z=y,X=40,Z=!1)=>{let Q=new Ut(new Dn(N,U,B,X,1,Z),z);return Q.rotation.x=Math.PI/2,Q.position.z=H,Q.castShadow=!0,T.add(Q),Q};A(2.5,2.9,2.6,-1.4),A(2.1,2.1,.7,-3,R);for(let N=0;N<6;N++){let U=new Ut(new oi(1+N*.42,.1,7,44),y);U.position.z=1.9-N*N*.035,T.add(U)}for(let N=0;N<20;N++){let U=new Ut(new En(.13,3.1,.5),y),B=N/20*6.283;U.position.set(Math.cos(B)*3,Math.sin(B)*3,.6),U.rotation.z=B,U.scale.y=.18,T.add(U);let H=new Ut(new En(.12,2.4,.2),y);H.position.set(Math.cos(B)*1.9,Math.sin(B)*1.9,1.75),H.rotation.z=B-1.57,T.add(H)}A(3.1,3.1,.5,.1,y,44,!0);let _=new He;for(let N=0;N<5;N++){let U=new Ut(new tn(1.1,2.1),R);U.position.y=1.15;let B=new He;U.rotation.y=.7,B.add(U),B.rotation.z=N*1.2566,_.add(B)}_.position.z=.7,T.add(_),r.rotors.push(_),e.add(T);let x=Math.sign(w.p.x),P=[w.p.clone().addScaledVector(w.d,-3),F(x*32.6,43,-15),F(x*33.3,48,-19),F(x*33,54,-21)],C=new Ut(new jr(new qs(P),24,.32,8),y);e.add(C);let L=new Ut(new Dn(2,2,1.4,28),y);L.rotation.z=1.57,L.position.set(x*33.3,w.p.y,w.p.z),e.add(L),cr.push({p:w.p.clone().addScaledVector(w.d,-.6),r:2.4,kind:"pumpe"})}{let w=Math.round(1500*n()),T=new xe,A=new Float32Array(w*3),_=new Float32Array(w);for(let C=0;C<w;C++)A[C*3]=Wt()*44,A[C*3+1]=Wt()*44,A[C*3+2]=Wt()*44,_[C]=Wt();T.setAttribute("position",new Se(A,3)),T.setAttribute("aS",new Se(_,1));let x=new Ee({transparent:!0,depthWrite:!1,blending:li,uniforms:{...oe,uH:{value:900}},vertexShader:"attribute float aS; uniform float uT,uH; varying float vA; varying vec3 vW; void main(){ vec3 q=position+vec3(uT*1.3+sin(uT*.3+aS*9.)*2.,-uT*.35*aS+sin(uT*.5+aS*20.),uT*.6+cos(uT*.27+aS*14.)*2.); q=mod(q-cameraPosition,44.)-22.+cameraPosition; vW=q; vec4 v=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=clamp(uH*(.035+.05*aS*aS)/d,1.,14.); vA=smoothstep(22.,14.,length(q-cameraPosition))*smoothstep(.6,2.5,d)*clamp(uH*(.035+.05*aS*aS)/d,0.,1.); if(abs(q.x)>33.5||q.z>29.5||q.z<-22.5||q.y>49.||q.y<5.) vA=0.; }",fragmentShader:"varying float vA; varying vec3 vW; uniform mat4 uSpotM; uniform sampler2D uCau; uniform vec3 uLampC,uLampP; void main(){ float r=length(gl_PointCoord-.5); if(r>.5||vA<=0.) discard; vec4 c=uSpotM*vec4(vW,1.); vec3 k=textureLod(uCau,c.xy/c.w,1.).rgb; gl_FragColor=vec4(uLampC*(.2+k)*.05*vA*smoothstep(.5,.05,r),1.); }"}),P=new qi(T,x);P.frustumCulled=!1,e.add(P),r.snow=P}return r}var va=i=>t=>{let e=0;for(;e<i.length-2&&i[e+1][0]<=t;)e++;let n=i[Math.max(0,e-1)],s=i[e],r=i[e+1],a=i[Math.min(i.length-1,e+2)],o=Zt((t-s[0])/(r[0]-s[0]),0,1),c=r[0]-s[0],l=e?(r[1]-n[1])/(r[0]-n[0])*c:(r[1]-s[1])*1.6,h=(a[1]-s[1])/(a[0]-s[0])*c,d=o*o,f=d*o;return(2*f-3*d+1)*s[1]+(f-2*d+o)*l+(3*d-2*f)*r[1]+(f-d)*h},pi=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Dc=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ot(Ot(pi(e,n),pi(e+1,n),a),Ot(pi(e,n+1),pi(e+1,n+1),a),o)},dr=(i,t)=>Dc(i,t)*.55+Dc(i*2.1+3,t*2.1)*.3+Dc(i*4.3,t*4.3+7)*.15,fe=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],fr=[.012,.012,.016],Kv=[.93,.94,.95],ls=-.3,hs=.5,Eh=(i,t,e,n,s=.006)=>{let r=Math.abs(i-e)-n;return[gt(s,-s,r),gt(.024,.012,r)*(1-gt(s,-s,r))]},Gd=i=>({skin:(t,e,n,s)=>{let r=fe(i.a,i.b,gt(.1,1,-e)*.75+.1*dr(t*30,e*9));r=fe(r,[r[0]*.62,r[1]*.4,r[2]*.4],gt(.55,1,e)*.75),r=fe(r,[.95,.42,.12],gt(.1,0,t)*.3);let a=[Eh(t,e,.262+.035*e*e-.02*e,.036+.012*e*e),Eh(t,e,.565-.075*Math.exp(-e*e*5),.052+.02*Math.exp(-e*e*6)),Eh(t,e,.945,.03)];for(let[o,c]of a)r=fe(r,fr,c*i.edge),r=fe(r,fe(Kv,[.72,.82,.95],gt(.3,1,Math.abs(e))*.6),o);return r},fin:(t,e,n)=>{let s=fe(i.a,i.b,.35+.3*n),r=n,a=gt(.76,.83,r);return s=fe(s,fr,a*(t===3?.92:.97)),s},iris:["#e8622a","#3a1206"],scale:.78,sc:.8}),xa={clownA:{name:"Die Chefin",art:"Clownfisch, gross",L:6.4,r:1.15,v:11.5,turn:5,ab:"Drohgeb\xE4rde",abText:"Rempelt alles in der N\xE4he weg. Die Hammerkorallen sch\xFCtzen dich.",stats:[3,3,5],cd:7,top:[[0,0],[.04,.055],[.14,.118],[.3,.178],[.48,.196],[.66,.165],[.84,.1],[1,.066]],bot:[[0,-.022],[.04,-.058],[.14,-.118],[.3,-.172],[.48,-.19],[.66,-.16],[.84,-.094],[1,-.062]],wid:[[0,.014],[.05,.05],[.18,.084],[.36,.094],[.6,.072],[.85,.034],[1,.017]],eye:[.105,.028,.031],fins:{d:[.25,.93,.1,.125,.42],a:[.6,.93,.115,0,.4],t:[.2,.16,"rund"],p:[.36,-.03,.17],v:[.34,.15]},...Gd({a:[.83,.135,.004],b:[.94,.27,.02],edge:1})},clownB:{name:"Der Kleine",art:"Clownfisch, klein",L:4.9,r:.9,v:12.5,turn:6.5,ab:"Zittertanz",abText:"Bes\xE4nftigt Angreifer f\xFCr einige Sekunden. Passt durch jeden Spalt.",stats:[4,2,3],cd:9,top:[[0,0],[.04,.055],[.14,.115],[.3,.168],[.48,.182],[.66,.155],[.84,.096],[1,.064]],bot:[[0,-.022],[.04,-.058],[.14,-.112],[.3,-.16],[.48,-.176],[.66,-.15],[.84,-.09],[1,-.06]],wid:[[0,.014],[.05,.05],[.18,.08],[.36,.088],[.6,.068],[.85,.032],[1,.017]],eye:[.11,.028,.035],fins:{d:[.25,.93,.1,.13,.42],a:[.6,.93,.12,0,.4],t:[.21,.165,"rund"],p:[.36,-.03,.18],v:[.34,.16]},...Gd({a:[.9,.19,.008],b:[.98,.36,.045],edge:.85})},tang:{name:"Der Doktor",art:"Doktorfisch",L:7.6,r:1.35,v:13.5,turn:4.2,ab:"Skalpell",abText:"Schwanzhieb: bet\xE4ubt Angreifer. Der schnellste Fisch im Becken.",stats:[5,4,3],cd:6,top:[[0,0],[.03,.035],[.12,.115],[.28,.2],[.48,.226],[.7,.185],[.88,.09],[1,.04]],bot:[[0,-.028],[.03,-.052],[.12,-.115],[.28,-.19],[.48,-.215],[.7,-.175],[.88,-.082],[1,-.038]],wid:[[0,.012],[.05,.036],[.18,.068],[.4,.078],[.65,.056],[.88,.024],[1,.013]],eye:[.135,.052,.025],fins:{d:[.24,.97,.085,.095,.5],a:[.42,.97,.08,.085,.5],t:[.2,.2,"gabel"],p:[.33,-.02,.16],v:[.33,.1]},iris:["#20242c","#0a0a0c"],scale:.42,sc:.35,skin:(i,t)=>{let e=fe([.012,.075,.62],[.02,.16,.86],.5+.5*dr(i*14,t*5)-t*.25);e=fe(e,[.05,.28,.9],gt(-.3,-1,t)*.4);let n=Math.hypot((i-.66)/.235,(t-.2)/.5),s=gt(.42,.52,t+.06*Math.sin(i*9))*gt(.17,.24,i);s=Math.max(s,gt(.2,.13,Math.abs(n-1))),s=Math.max(s,gt(.93,.97,i)*0);let r=gt(.79,.985,i)-Math.abs(t)*.55;return e=fe(e,fr,s),e=fe(e,[.98,.72,.02],gt(.2,.3,r)),e},fin:(i,t,e)=>i===2?(()=>{let n=[.99,.73,.02],s=Math.abs(t-.5)*2;return n=fe(n,fr,gt(.72,.82,s)),n})():i===3?fe([.02,.13,.72],[.62,.6,.1],gt(.72,.95,e)*.8):fe(fe([.02,.14,.8],fr,gt(.2,.5,e)*.3),fr,gt(.78,.86,e))},blenny:{name:"Der Blenny",art:"Schleimfisch",L:7.2,r:.95,v:10,turn:6,ab:"Tarnung",abText:"Klammert sich fest und wird unsichtbar. Grast Algen doppelt so schnell.",stats:[2,5,4],cd:8,top:[[0,.02],[.02,.075],[.07,.108],[.18,.106],[.4,.092],[.7,.066],[1,.042]],bot:[[0,-.03],[.03,-.055],[.1,-.082],[.25,-.092],[.45,-.082],[.7,-.056],[1,-.036]],wid:[[0,.034],[.04,.062],[.12,.074],[.3,.07],[.6,.046],[1,.016]],eye:[.072,.078,.03],fins:{d:[.16,.97,.1,.085,.42],a:[.42,.97,.052,.052,.5],t:[.17,.1,"rund"],p:[.22,-.04,.17],v:[.16,.11]},iris:["#d9a24a","#5a2c10"],scale:.3,sc:.1,cirri:1,skin:(i,t)=>{let e=dr(i*9,t*2.4),n=.5+.5*Math.sin(i*46+dr(i*8,t*3)*5),s=fe([.2,.13,.075],[.44,.31,.18],e);s=fe(s,[.1,.062,.04],n*gt(-.7,.3,t)*.72),s=fe(s,[.66,.55,.4],gt(-.35,-1,t)*.7);let r=i*44,a=t*6+20,o=Math.floor(r),c=Math.floor(a),l=pi(o,c),h=.25+.5*pi(o+9,c),d=.25+.5*pi(o,c+9),f=Math.hypot(r-o-h,a-c-d);return s=fe(s,l>.75?[.5,.68,.78]:[.62,.3,.1],l>.5?gt(.1+.12*pi(o+3,c+5),.04,f)*.75:0),s},fin:(i,t,e)=>{let n=fe([.34,.24,.14],[.6,.46,.28],dr(t*12,e*4));return n=fe(n,[.12,.07,.05],gt(.55,.75,dr(t*26,e*5))),fe(n,[.8,.5,.22],gt(.9,1,e)*.7)}}},us=512,Je=1024;function Lc(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=s.createImageData(i,t);return e(r.data),s.putImageData(r,0,0),n}var ur=i=>255*Math.pow(Zt(i,0,1),1/2.2),Ah={};function jv(i){if(Ah[i])return Ah[i];let t=xa[i],e=va(t.top),n=va(t.bot),s=0;for(let g=0;g<=50;g++)s=Math.max(s,e(g/50),-n(g/50));s*=1.02;let[r,a,o]=t.eye,c=new Float32Array(Je*us),l=Lc(Je,us,g=>{for(let v=0;v<us;v++)for(let m=0;m<Je;m++){let p=m/Je,b=(1-v/us)*2*s-s,M=e(p),y=n(p),R=(b-(M+y)/2)/((M-y)/2+1e-4),w=t.skin(p,Zt(R,-1.2,1.2)),T=74/t.scale*1,A=p*T*.8/.5*.62,_=b/.8*T,x=Math.floor(_),P=A+(x&1)*.5,C=P-Math.floor(P)-.5,L=_-x,N=Math.hypot(C*1.05,(L-.5)*.9),U=gt(.12,.3,p)*gt(.62,.3,N);c[v*Je+m]=U*.5;let B=1-.16*gt(.32,.5,N)*gt(.12,.3,p);w=w.map(qt=>qt*B*(.94+.12*pi(m,v)));let H=p-(.225+t.fins.p[0]*.16)+R*R*.05,z=gt(.009,.001,Math.abs(H))*gt(.75,.5,Math.abs(R));w=fe(w,[w[0]*.3,w[1]*.25,w[2]*.25],z*.75),c[v*Je+m]-=z*.9,c[v*Je+m]+=.25*gt(.06,0,H)*gt(-.08,0,H);let X=b-(n(0)+e(0))/2+p*.28+.004,Z=gt(.0048,.0018,Math.abs(X))*gt(t.cirri?.062:.046,.034,p);w=fe(w,[.03,.01,.01],Z*.85),c[v*Je+m]-=Z*.8;let Q=Math.hypot((p-r)*.8,b-a)/o;w=fe(w,[w[0]*.35,w[1]*.3,w[2]*.3],gt(1.35,1.05,Q)*.7);let at=Math.abs(R-.32+p*.3);c[v*Je+m]+=gt(.03,0,at)*.15*gt(.25,.35,p);let yt=(v*Je+m)*4;g[yt]=ur(w[0]),g[yt+1]=ur(w[1]),g[yt+2]=ur(w[2]),g[yt+3]=255}}),h=Lc(Je,us,g=>{for(let v=0;v<us;v++)for(let m=0;m<Je;m++){let p=v*Je+m,b=c[p+(m<Je-1?1:0)]-c[p-(m?1:0)],M=c[p+(v<us-1?Je:0)]-c[p-(v?Je:0)];g[p*4]=128-b*420,g[p*4+1]=128+M*420,g[p*4+2]=235,g[p*4+3]=255}}),d=Lc(2048,512,g=>{for(let v=0;v<4;v++)for(let m=0;m<512;m++)for(let p=0;p<512;p++){let b=p/511,M=1-m/511,y=[15,13,13,12][v],R=t.fin(v,b,M),w=b*y+Math.sin(M*3)*.1,T=Math.abs(w-Math.floor(w)-.5),A=gt(.5,.3,T),_=.5+.5*Math.sin(M*90);R=R.map(L=>L*(1.12-.45*gt(.16,.02,T)*(.6+.4*_))*(.8+.25*A));let x=.978+.012*Math.sin(w*6.283+1.57),P=Ot(1,v===2?.8:.66,gt(.1,1,M))+.3*gt(.16,.02,T)+(t.fin===void 0?0:gt(.76,.84,M)*.25),C=(m*2048+v*512+p)*4;g[C]=ur(R[0]),g[C+1]=ur(R[1]),g[C+2]=ur(R[2]),g[C+3]=P*255}}),f=Lc(256,256,g=>{let v=b=>{let M=new Pt(b).convertLinearToSRGB();return[parseInt(b.slice(1,3),16),parseInt(b.slice(3,5),16),parseInt(b.slice(5,7),16)]},m=v(t.iris[0]),p=v(t.iris[1]);for(let b=0;b<256;b++)for(let M=0;M<256;M++){let y=(M-127.5)/127.5,R=(b-127.5)/127.5,w=Math.hypot(y,R),T=Math.atan2(R,y),A=fe(m,p,gt(.45,.95,w)*.8+.35*Dc(T*9,w*6));A=fe(A,[250,205,120],gt(.045,0,Math.abs(w-.5))*.8),A=fe(A,[3,3,6],gt(.485,.455,w));let _=(b*256+M)*4;g[_]=A[0],g[_+1]=A[1],g[_+2]=A[2],g[_+3]=255}}),u=(g,v=!0)=>{let m=new qr(g);return v&&(m.colorSpace=Ue),m.anisotropy=8,m};return Ah[i]={map:u(l),nrm:u(h,!1),fin:u(d),eye:u(f),ym:s,geo:Qv(t,s)}}function Qv(i,t){let e=va(i.top),n=va(i.bot),s=va(i.wid),r=64,a=40,o=[],c=[],l=[],h=(L,N)=>{let U=e(L),B=n(L),H=Math.sin(N),z=Math.cos(N),X=(U+B)/2+(U-B)/2*H;return[Ot(hs,ls,L),X,s(L)*Math.sign(z)*Math.pow(Math.abs(z),.88)*(1+.06*H*(H<0?-1:0))]};for(let L=0;L<=r;L++){let N=Math.pow(L/r,1.35);for(let U=0;U<a;U++){let B=h(N,U/a*6.2832);o.push(...B),c.push(N,(B[1]+t)/(2*t))}}for(let L=0;L<r;L++)for(let N=0;N<a;N++){let U=L*a+N,B=L*a+(N+1)%a,H=U+a,z=B+a;l.push(U,B,H,B,z,H)}o.push(hs+.004,(e(0)+n(0))/2,0),c.push(0,(o[o.length-2]+t)/(2*t));for(let L=0;L<a;L++)l.push(o.length/3-1,(L+1)%a,L);let d=new xe;d.setAttribute("position",new Kt(o,3)),d.setAttribute("uv",new Kt(c,2)),d.setIndex(l),d.computeVertexNormals();{let L=d.attributes.normal,N=d.attributes.position;if(L.getZ(10*a)*N.getZ(10*a)<0){for(let U=0;U<L.array.length;U++)L.array[U]*=-1;for(let U=0;U<l.length;U+=3)[l[U],l[U+1]]=[l[U+1],l[U]];d.setIndex(l)}}let f=[],u=[],g=[],v=[],m=[],p=(L,N,U,B,H=0,z=1)=>{let X=f.length/3;for(let Z=0;Z<=N;Z++)for(let Q=0;Q<=U;Q++){let at=Z/N,yt=Q/U,qt=B(at,yt);f.push(...qt),u.push((L+.008+at*.984)/4,yt),g.push(yt*z),v.push(H)}for(let Z=0;Z<N;Z++)for(let Q=0;Q<U;Q++){let at=X+Z*(U+1)+Q,yt=at+U+1;m.push(at,yt,at+1,yt,yt+1,at+1)}},b=i.fins,M=(L,[N,U,B,H,z],X,Z)=>p(L,44,6,(Q,at)=>{let yt=Ot(N,U,Q),qt=H?Q<z?B*Math.pow(Math.sin(gt(0,1,Zt(Q/z*.62+.03,0,1))*Math.PI*.5+Q/z*1.05*.9),.7):Ot(B*.62,H,gt(z,z+.28,Q))*Math.pow(Zt((1.04-Q)/.34,0,1),.45):B*Math.pow(Math.sin(Zt(Q*.9+.12,0,1)*Math.PI),.55),ft=X(yt);return[Ot(hs,ls,yt)-at*qt*(.45+.6*Q),ft-Z*.008+Z*at*qt,Math.sin(Q*14)*.003*at]});M(0,b.d,e,1),M(1,b.a,n,-1);{let[L,N,U]=b.t,B=(e(1)+n(1))/2,H=(e(1)-n(1))/2;p(2,26,9,(z,X)=>{let Z=(z-.5)*2,Q=U==="gabel"?.72+.28*Math.pow(Math.abs(Z),1.6):Math.sqrt(1-Z*Z*.42),at=B+Z*Ot(H*.95,N,Math.pow(X,.72));return[ls+.035-X*(L+.023)*Q,at,0]},0,1.1)}for(let L of[1,-1]){let[N,U,B]=b.p,H=s(N)*.96;p(3,12,7,(Z,Q)=>{let at=(Z-.5)*1.75,yt=B*Q*(1.03-.42*Math.pow(Math.abs(at),2.3));return[Ot(hs,ls,N)-Math.cos(at)*yt*.8-.003,U-Math.sin(at)*yt*.95-yt*.12,L*(H+yt*.5)]},L,1);let[z,X]=b.v;p(3,7,5,(Z,Q)=>{let at=Ot(.15,1.15,Z);return[Ot(hs,ls,z)-Math.cos(at)*X*Q-Z*.02,n(z)+.012-Math.sin(at)*X*Q,L*(s(z)*.35+Q*X*.22)]},0,.5)}if(i.cirri)for(let L of[1,-1])p(3,3,4,(N,U)=>[Ot(hs,ls,i.eye[0])-.004+(N-.5)*.009*(1.3-U)-U*U*.012,i.eye[1]+i.eye[2]*.85+U*.045,L*(.045+U*.014)],0,.6);let y=new xe;y.setAttribute("position",new Kt(f,3)),y.setAttribute("uv",new Kt(u,2)),y.setAttribute("aK",new Kt(g,1)),y.setAttribute("aS",new Kt(v,1)),y.setIndex(m),y.computeVertexNormals();let[R,w,T]=i.eye,A=[],_=[],x=[],P=[];for(let L of[1,-1]){let N=0;for(let X=0;X<40;X++){let Z=X/40*1.5708,Q=h(R,Z);if(Q[1]>=w){N=Math.abs(Q[2]);break}}let U=new Ae(T,28,18),B=U.attributes.position,H=A.length/3,z=i.cirri?.25:.06;for(let X=0;X<B.count;X++){let Z=B.getX(X),Q=B.getY(X),at=B.getZ(X);x.push(.5+Z/T*.5*L,.5+Q/T*.5),_.push(Z/T,Q/T,at/T),at*=.62,A.push(Ot(hs,ls,R)+Z+at*L*.22,w+Q+Math.abs(at)*0,L*N*.93+at)}for(let X=0;X<U.index.count;X++)P.push(H+U.index.getX(X))}let C=new xe;return C.setAttribute("position",new Kt(A,3)),C.setAttribute("normal",new Kt(_,3)),C.setAttribute("uv",new Kt(x,2)),C.setIndex(P),{body:d,fin:y,eye:C}}var Wd="uniform float uPh,uAmp,uBend,uPec,uMo; float swim(float q){ return uAmp*(.012*(1.-q)+.105*q*q)*sin(uPh-q*5.2)+uBend*q*q*.3; }",Ch="{ float q=.5-position.x; transformed.z+=swim(q); transformed.x-=abs(uBend)*q*q*.05; }",tx="{ float q=.5-position.x; float ds=(swim(q+.02)-swim(q-.02))/.04; objectNormal.x+=ds*objectNormal.z; }",ds=class{constructor(t,e){let n=this.S=xa[e],s=jv(e);this.id=e,this.L=n.L,this.r=n.r;let r=this.un={uPh:{value:Math.random()*9},uAmp:{value:.4},uBend:{value:0},uPec:{value:0},uMo:{value:0},uCam:{value:0}},a=this.g=new He;a.scale.setScalar(n.L);let o={vpars:Wd,uni:r,vnrm:tx},c="uniform float uCam;",l="if(uCam>.01){ float n=fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9,78.2)))*43758.5); if(n<uCam*.72) discard; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.14,.22),uCam*.7); }";this.body=new Ut(s.geo.body,Ce(new Ai({map:s.map,normalMap:s.nrm,normalScale:new xt(.55*(n.sc||1),.55*(n.sc||1)),roughness:.4,clearcoat:.55,clearcoatRoughness:.22,iridescence:.22,iridescenceIOR:1.35,specularIntensity:.8}),{key:"fbody",...o,pars:c,color:l,fluo:.1,trans:.1,vert:Ch+"transformed.y-=uMo*.045*smoothstep(.41,.5,position.x)*smoothstep(-.005,-.03,position.y+(.5-position.x)*.3); transformed.y+=uMo*.02*smoothstep(.45,.5,position.x)*smoothstep(-.012,.004,position.y+(.5-position.x)*.3);"})),this.fins=new Ut(s.geo.fin,Ce(new cn({map:s.fin,side:be,roughness:.45,alphaToCoverage:!0}),{key:"ffin",...o,vpars:Wd+"attribute float aK,aS;",pars:c,color:l,fluo:.12,trans:.75,vert:Ch+"transformed.z+=aS*aK*(.035+sin(uPec)*.075)+(1.-abs(aS))*aK*sin(uPh*.8+position.x*17.)*.012; transformed.y+=abs(aS)*aK*cos(uPec)*.035; transformed.x+=abs(aS)*aK*sin(uPec)*.03;"})),this.eyes=new Ut(s.geo.eye,Ce(new Ai({map:s.eye,roughness:.25,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}),{key:"feye",...o,pars:c,color:l,vert:Ch,trans:.12}));for(let h of[this.body,this.fins,this.eyes])h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,a.add(h);t.add(a),this.p=F(0,25,15),this.v=F(),this.q=new me,this.dir=F(1,0,0),this.roll=0,this.yr=0,this.mouth=0,this.pf=Math.random()*6,this.st=0,this.cam=0,this.stun=0}face(t,e,n=this.S.turn){let s=Math.atan2(this.dir.z,this.dir.x),a=Math.atan2(t.z,t.x)-s;a=Math.atan2(Math.sin(a),Math.cos(a));let o=Zt(a*n,-n*1.4,n*1.4)*e,c=Math.asin(Zt(this.dir.y,-1,1)),l=Math.asin(Zt(t.y,-.97,.97)),h=c+(l-c)*(1-Math.exp(-n*e)),d=s+(Math.abs(o)>Math.abs(a)?a:o);this.dir.set(Math.cos(d)*Math.cos(h),Math.sin(h),Math.sin(d)*Math.cos(h)),this.yr=Ot(this.yr,o/e,1-Math.exp(-e*7))}pose(t){let e=this.v.length(),n=this.un,s=Zt(this.v.dot(this.dir)/this.S.v,-.4,2.4);this.fr=Ot(this.fr||4,4.5+Math.abs(s)*9,1-Math.exp(-t*5)),n.uPh.value+=this.fr*t*(6/this.L+.25)*(this.stun>0?.2:1),n.uAmp.value=Ot(n.uAmp.value,this.stun>0?.15:.28+Zt(Math.abs(s),0,1.6)*.6,1-Math.exp(-t*6)),n.uBend.value=Ot(n.uBend.value,Zt(-this.yr*.24,-.9,.9),1-Math.exp(-t*8)),this.pf+=t*(e<3?7:3.5+s*2),n.uPec.value=e>this.S.v*1.15?Ot(n.uPec.value,-1.4,.15):Math.sin(this.pf),this.mouth=Math.max(0,this.mouth-t*4.5),n.uMo.value=Math.max(this.mouth,.16+.12*Math.sin(this.pf*.55)),n.uCam.value=Ot(n.uCam.value,this.cam,1-Math.exp(-t*6)),this.stun=Math.max(0,this.stun-t);let r=this.dir,a=F().crossVectors(r,F(0,1,0)).normalize(),o=F().crossVectors(a,r);this.q.setFromRotationMatrix(new Vt().makeBasis(r,o,a)),this.roll=Ot(this.roll,this.stun>0?1.1:Zt(-this.yr*.09,-.45,.45),1-Math.exp(-t*5)),this.q.multiply(new me().setFromAxisAngle(F(1,0,0),-this.roll)),this.g.quaternion.copy(this.q),this.g.position.copy(this.p),this.g.position.y+=Math.sin(n.uPh.value*.35)*.05*this.L*.1}nose(t=.5){return this.p.clone().addScaledVector(this.dir,this.L*t)}set visible(t){this.g.visible=t}get visible(){return this.g.visible}};var ex=F(0,1,0),_a=new Vt,Di=new me,Uc=F(),nx=new Pt,mi=(i,t,e)=>Math.min(Le(i,t,e),t-hn(i,e)),_n=(i,t=F())=>{t.set(mi(i.x+.6,i.y,i.z)-mi(i.x-.6,i.y,i.z),mi(i.x,i.y+.6,i.z)-mi(i.x,i.y-.6,i.z),mi(i.x,i.y,i.z+.6)-mi(i.x,i.y,i.z-.6));let n=t.length();return n>1e-5?t.multiplyScalar(1/n):t.set(0,1,0)},yn=(i,t=0)=>{for(let e=0;e<4;e++){let n=mi(i.x,i.y,i.z);i.addScaledVector(_n(i),t-n)}return i},Li=(i="crit",t={},e={})=>Ce(new cn({vertexColors:!0,roughness:.35,side:be,...t}),{key:i,fluo:.15,trans:.25,...e}),Nc=class{constructor(t,e){let n=new Dn(.88,1,1,7,1);n.translate(0,.5,0),this.m=new on(n,Ce(new cn({roughness:.35}),{key:"limb",trans:.3,fluo:.1}),e),this.m.castShadow=!0,this.m.frustumCulled=!1,this.i=0,t.add(this.m),this.d=F()}begin(){this.i=0}seg(t,e,n,s){let r=this.d.subVectors(e,t),a=r.length()||1e-4;Di.setFromUnitVectors(ex,r.multiplyScalar(1/a)),this.m.setMatrixAt(this.i,_a.compose(t,Di,Uc.set(n,a*1.04,n))),this.m.setColorAt(this.i++,nx.setRGB(...s))}end(){this.m.count=this.i,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},pr=class{constructor(t,e){this.p=yn(t.clone(),e),this.h=e,this.up=_n(this.p),this.dir=F(1,0,0),this.sp=0}frame(){let t=this.up,e=this.dir.addScaledVector(t,-this.dir.dot(t)).normalize(),n=F().crossVectors(e,t);return this.zz=n,_a.makeBasis(e,t,n)}move(t,e,n){let s=e?F().subVectors(e,this.p):null,r=0;return s&&(r=s.length(),s.addScaledVector(this.up,-s.dot(this.up)),s.lengthSq()>.01&&(s.normalize(),this.dir.lerp(s,1-Math.exp(-t*4)).normalize())),this.sp=Ot(this.sp,s&&r>.6?n:0,1-Math.exp(-t*6)),this.p.addScaledVector(this.dir,this.sp*t),this.p.x=Zt(this.p.x,-31,31),this.p.z=Zt(this.p.z,-20,27),yn(this.p,this.h),this.up.lerp(_n(this.p),1-Math.exp(-t*7)).normalize(),r}},ix={hisp:{a:ne("#f4f1ea"),b:ne("#c0171a"),leg:ne("#f3e9e4"),ant:ne("#ffffff")},clean:{a:ne("#d9a03a"),b:ne("#c4121a"),leg:ne("#e9b85a"),ant:ne("#ffffff"),stripe:1},pistol:{a:ne("#b8742f"),b:ne("#5b2f16"),leg:ne("#c98b4a"),ant:ne("#d9a868")}},mr=class extends pr{constructor(t,e,n,s){super(n,s*.2),this.s=s,this.kind=e;let r=this.pal=ix[e],a=new un,o=[],c=34;for(let u=0;u<=c;u++){let g=u/c;o.push(F(.42-g*.98,.02+.1*Math.sin(g*2.6)-.2*Math.pow(Math.max(0,g-.55)/.45,1.7),0))}let l=u=>r.stripe?r.a:u<.06||u>.2&&u<.33||u>.47&&u<.6||u>.74&&u<.86||u>.95?r.b:r.a;if(a.tube(o,u=>u<.08?.02+u*.55:u<.42?.066+.03*Math.sin((u-.08)/.34*3.14):Ot(.074,.03,(u-.42)/.58)*(1+.1*Math.abs(Math.sin(u*44))),l,14),r.stripe){let u=a.p.length/3;for(let g=0;g<u;g++){let v=a.p[g*3+1]-(.02+.1*Math.sin((.42-a.p[g*3])/.98*2.6)),m=Math.abs(a.p[g*3+2]),p=v>.03?m<.016?ne("#ffffff"):r.b:r.a;a.c.splice(g*3,3,...p)}}let h=new Ae(1,10,6),d=(u,g,v=new Ve)=>new Vt().compose(u,new me().setFromEuler(v),g);for(let u=-2;u<=2;u++)a.add(h,d(F(-.6,-.15,u*.032),F(.075,.012,.03),new Ve(0,u*.3,.5)),u%2?r.b:r.a);a.tube([F(.4,.05,0),F(.52,.1,0)],u=>.014*(1-u*.8),()=>r.b,5);for(let u of[1,-1])a.tube([F(.36,.06,u*.02),F(.41,.095,u*.06)],()=>.011,()=>r.a,5),a.add(h,d(F(.415,.1,u*.065),F(.022,.022,.022)),[.01,.01,.012]);this.g=new He;let f=new Ut(a.geo(),Li());f.castShadow=f.receiveShadow=!0,this.g.add(f),this.g.scale.setScalar(s),t.add(this.g),this.l=new Nc(t,130),this.feet=[];for(let u=0;u<8;u++)this.feet.push({p:null,from:F(),to:F(),t:1});this.claw=0,this.open=0,this.t=Wt()*9,this.big=e==="pistol",this.hide=0}local(t,e,n){return F(t,e,n).multiplyScalar(this.s).applyMatrix4(this.mat)}ik(t,e,n,s,r){let a=F().subVectors(e,t),o=Zt(a.length(),.01,n+s-.01),c=(n*n-s*s+o*o)/(2*o),l=Math.sqrt(Math.max(0,n*n-c*c));a.normalize();let h=r.clone().addScaledVector(a,-r.dot(a)).normalize();return t.clone().addScaledVector(a,c).addScaledVector(h,l)}pose(t,e){this.t+=t;let n=this.s,s=this.t,r=this.pal,a=this.frame();this.g.quaternion.setFromRotationMatrix(a),this.g.position.copy(this.p).addScaledVector(this.up,Math.sin(s*1.7)*.02*n),this.mat=new Vt().compose(this.g.position,this.g.quaternion,F(1,1,1));let o=this.l,c=this.zz;o.begin();for(let f=0;f<8;f++){let u=f%2?1:-1,g=f>>1,v=this.feet[f],m=this.local(.3-g*.15+this.sp*.012,-.1,u*(.34+(g%3===1?.06:0)));yn(m,0),v.p||(v.p=m.clone());let p=v.p.distanceTo(m);v.t>=1&&p>.16*n&&this.feet[f^1].t>=1&&(v.from.copy(v.p),v.to.copy(m).addScaledVector(this.dir,.1*n*Math.min(1,this.sp)),v.t=0),p>n&&v.p.copy(m),v.t<1&&(v.t=Math.min(1,v.t+t*(6+this.sp)),v.p.lerpVectors(v.from,v.to,v.t).addScaledVector(this.up,Math.sin(v.t*3.14)*.08*n));let b=this.local(.2-g*.09,-.02,u*.06),M=this.ik(b,v.p,.26*n,.3*n,this.up.clone().addScaledVector(c,u*.5)),y=M.clone().lerp(v.p,.5),R=this.kind==="clean"?.6:1;o.seg(b,M,.014*n*R,r.leg),o.seg(M,y,.011*n*R,r.b),o.seg(y,v.p,.008*n,r.leg)}let l=this.kind==="clean"?.55:1,h=e&&this.claw>.02?F().subVectors(e,this.p).normalize():this.dir;for(let f of[1,-1]){let u=this.big&&f>0?1.9:1,g=this.local(.32,-.02,f*.06),v=Math.sin(s*1.3+f)*.03,m=this.local(.62*l+v,.05+v,f*(.3-.05*u)),p=g.clone().addScaledVector(h,.82*n).addScaledVector(c,f*.08*n),b=this.local(.45,.5,f*.3),M=this.claw,y=M<.5?m.clone().lerp(b,M*2):b.clone().lerp(p,(M-.5)*2),R=this.ik(g,y,.4*n*Math.max(l,.7),.46*n*Math.max(l,.7),c.clone().multiplyScalar(f).addScaledVector(this.up,.5)),w=.021*n*(u>1?1.4:1);o.seg(g,R,w*.8,r.leg),o.seg(R,R.clone().lerp(y,.5),w,r.b),o.seg(R.clone().lerp(y,.5),y,w*1.15,r.a);let T=F().subVectors(y,R).normalize().lerp(h,.4).normalize(),A=.2*n*u*(l<1?.4:1),_=y.clone().addScaledVector(T,A),x=.18+.12*Math.sin(s*2+f)+this.open*.5,P=F().crossVectors(T,this.up).normalize();o.seg(y,y.clone().addScaledVector(T,A*.5),w*2*(u>1?1.7:1),r.b),o.seg(_,y.clone().addScaledVector(T,A*.4),w*1.7*(u>1?1.8:1),r.a);for(let C of[1,-1])o.seg(_.clone().addScaledVector(T,-A*.1),_.clone().addScaledVector(T,A*.72).addScaledVector(P,C*x*A),w*.95*(u>1?1.5:1),C>0?r.b:r.a)}let d=this.kind==="hisp"?1.7:this.kind==="clean"?1.5:.5;for(let f=0;f<6;f++){let u=f%2?1:-1,g=f>>1,v=this.local(.42,.04,u*.02),m=this.dir.clone().multiplyScalar([.9,.35,-.5][g]).addScaledVector(c,u*[.45,.85,.7][g]).addScaledVector(this.up,[.35,.55,.6][g]).normalize(),p=7;for(let b=0;b<p;b++){let M=b/p,y=v.clone().addScaledVector(m,d*n/p).addScaledVector(this.up,-(M*M)*.05*n+Math.sin(s*1.4+f*1.7+M*3)*.03*n*M).addScaledVector(c,Math.cos(s*1.1+f*2.1+M*2.4)*.04*n*M);o.seg(v,y,.0055*n*(1-M*.75)+.004,r.ant),v=y}}o.end()}set visible(t){this.g.visible=t,this.l.m.visible=t}};function Xd(i){let t=new un,e=110,n=16,s=i.turns||3.4,r=i.k||.19,a=ne(i.a),o=ne(i.b),c=(h,d)=>{let f=h*s*6.2832,u=Math.exp(r*(f-s*6.2832)),g=u*.52,v=u*.55+g*Math.cos(d),m=-u*(i.h||1.5)+g*Math.sin(d)*1.1;return F(v*Math.cos(f),m+(i.h||1.5)*.8,v*Math.sin(f))},l=.001;for(let h=0;h<=e;h++)for(let d=0;d<=n;d++){let f=h/e,u=d/n*6.2832,g=c(f,u),v=c(f,u+l).sub(g).cross(c(f+l,u).sub(g)).normalize(),m=i.pat==="streif"?gt(-.1,.3,Math.sin(u*4+.4)):i.pat==="fleck"?gt(.2,.5,Math.sin(f*90)*Math.sin(u*3+f*30)):.25+.2*Math.sin(f*160);t.v(g,v,[Ot(a[0],o[0],m),Ot(a[1],o[1],m),Ot(a[2],o[2],m)])}for(let h=0;h<e;h++)for(let d=0;d<n;d++){let f=h*(n+1)+d,u=f+n+1;t.i.push(f,u,f+1,u,u+1,f+1)}return t.geo()}var Rh=(i,t,e)=>{let n=new Ut(Xd(t),Li());return n.scale.setScalar(e),n.castShadow=n.receiveShadow=!0,i.add(n),n},gr=class extends pr{constructor(t,e,n,s){super(e,n*.55),this.s=n,this.sh=Rh(t,s,n*.8),this.l=new Nc(t,40),this.feet=Array.from({length:6},()=>({p:null,from:F(),to:F(),t:1})),this.t=Wt()*9,this.hide=0,this.home=e.clone(),this.tg=null,this.scene=t}setShell(t){this.scene.remove(this.sh),this.sh=t,t.scale.setScalar(this.s*.92)}wander(t,e=.7){(!this.tg||this.move(t,this.tg,this.hide>0?0:e)<1||Wt()<.001)&&(this.tg=yn(this.home.clone().add(F(et(-7,7),et(-1,2),et(-6,6))),this.h)),this.hide=Math.max(0,this.hide-t)}pose(t){this.t+=t;let e=this.s,n=this.frame(),s=this.zz,r=ne("#c23a1c"),a=ne("#f0a060");this.sh.position.copy(this.p).addScaledVector(this.dir,-.25*e).addScaledVector(this.up,.12*e),this.sh.quaternion.setFromRotationMatrix(n).multiply(new me().setFromEuler(new Ve(.5,2.2,1.05+Math.sin(this.t*3)*.03*Math.min(1,this.sp))));let o=this.l,c=(h,d,f)=>this.p.clone().addScaledVector(this.dir,h*e).addScaledVector(this.up,d*e).addScaledVector(s,f*e),l=this.hide>0?.25:1;o.begin(),o.seg(c(-.05,-.12,0),c(.42*l,-.12,0),.2*e,r);for(let h=0;h<6;h++){let d=h%2?1:-1,f=h>>1,u=this.feet[h],g=yn(c((.75-f*.3)*l,-.4,d*(.62+.1*f)*l),0);(!u.p||this.hide>0)&&(u.p=g.clone()),u.t>=1&&u.p.distanceTo(g)>.26*e&&this.feet[h^1].t>=1&&(u.from.copy(u.p),u.to.copy(g),u.t=0),u.t<1&&(u.t=Math.min(1,u.t+t*6),u.p.lerpVectors(u.from,u.to,u.t).addScaledVector(this.up,Math.sin(u.t*3.14)*.15*e));let v=c(.3*l-f*.08,-.15,d*.1),m=v.clone().lerp(u.p,.5).addScaledVector(this.up,.28*e*l);o.seg(v,m,.07*e,r),o.seg(m,u.p,.05*e,a)}for(let h of[1,-1]){let d=c(.35*l,0,h*.07),f=c(.55*l,.24*l,h*.13);o.seg(d,f,.025*e,a),o.seg(f,f.clone().addScaledVector(this.up,.07*e),.045*e,[.01,.01,.01]);let u=c(.62*l,-.15,h*.22),g=c(.86*l,-.12+.05*Math.sin(this.t*2+h),h*.12);o.seg(c(.3*l,-.15,h*.1),u,.08*e,r),o.seg(u,g,.11*e,r);let v=c(.5*l,.05,h*.05);for(let m=0;m<3;m++){let p=v.clone().addScaledVector(this.dir,.22*e*l).addScaledVector(s,h*.1*e).addScaledVector(this.up,.08*e*Math.sin(this.t*3+m+h));o.seg(v,p,.012*e,a),v=p}}o.end()}},Fc=class extends pr{constructor(t,e,n,s){super(e,n*.12),this.s=n,this.g=new He;let r=new Ut(Xd(s),Li());r.scale.setScalar(n*.75),r.position.y=n*.3,r.rotation.set(.35,1.2,.3),r.castShadow=!0;let a=new Ut(new Ae(1,16,10),Ce(new cn({color:"#8d7a5e",roughness:.3}),{key:"foot",trans:.5}));a.scale.set(n*.8,n*.14,n*.42),a.position.x=n*.12,this.g.add(r,a),t.add(this.g),this.home=e.clone(),this.tg=null}update(t){(!this.tg||this.move(t,this.tg,.28)<1)&&(this.tg=yn(this.home.clone().add(F(et(-8,8),et(-3,5),et(-6,6))),this.h)),this.g.quaternion.setFromRotationMatrix(this.frame()),this.g.position.copy(this.p)}},Oc=class extends pr{constructor(t,e){super(e,.22);let n=new un,s=2.6;{let u=ne("#b3150c"),g=ne("#f0a27a"),v=new Ae(1,8,6);for(let m=0;m<5;m++){let p=m/5*6.2832+.1*Math.sin(m*3),b=s*(m===2?.82:1),M=T=>{let A=p+.16*Math.sin(m*2+T*2.4)*T;return F(Math.cos(A)*b*T,0,Math.sin(A)*b*T)},y=T=>Ot(.62,.2,Math.pow(T,.8)),R=[];for(let T=0;T<=16;T++)R.push(M(T/16));let w=n.p.length/3;n.tube(R,y,()=>u,16);for(let T=w;T<n.p.length/3;T++)n.p[T*3+1]*=.62;for(let T=1;T<15;T++)for(let A of[-1,0,1]){let _=T/15,x=M(_),P=y(_),C=A*.8,L=.055+.03*(1-_);n.add(v,new Vt().compose(F(x.x-Math.sin(p)*Math.sin(C)*P,Math.cos(C)*P*.62,x.z+Math.cos(p)*Math.sin(C)*P),new me,F(L,L*.7,L)),g)}}n.add(new Ae(1,20,12),new Vt().makeScale(.74,.44,.74),u)}let r=0,a=0,o=(u,g)=>{let v=Math.pow(Math.abs(Math.cos(g*2.5)),1.5),m=Ot(.3,1,v),p=.42*(1-Math.pow(u,2.2))*(.45+.55*v)+.035*Math.sin(u*60)*Math.sin(g*50)*(1-u);return F(Math.cos(g)*u*s*m,p,Math.sin(g)*u*s*m)},c=[];for(let u=0;u<=r;u++)for(let g=0;g<=a;g++)c.push(o(u/r,g/a*6.2832));let l=c.map(()=>F()),h=(u,g)=>u*(a+1)+g,d=F(),f=F();for(let u=0;u<r;u++)for(let g=0;g<a;g++)for(let[v,m,p]of[[h(u,g),h(u,g+1),h(u+1,g)],[h(u,g+1),h(u+1,g+1),h(u+1,g)]])d.subVectors(c[m],c[v]).cross(f.subVectors(c[p],c[v])),l[v].add(d),l[m].add(d),l[p].add(d),n.i.push(v,m,p);this.g=new Ut(n.geo(),Li("star",{roughness:.7},{pars:qn,fluo:.3})),this.g.castShadow=this.g.receiveShadow=!0,t.add(this.g),this.home=e.clone(),this.tg=null}update(t){(!this.tg||this.move(t,this.tg,.12)<1)&&(this.tg=yn(this.home.clone().add(F(et(-6,6),et(-1,6),et(-5,5))),this.h)),this.g.quaternion.setFromRotationMatrix(this.frame()),this.g.position.copy(this.p)}},fs=class{constructor(t,e,n){let s=new un,r;if(e==="cope"){let a=(o,c)=>.93+.07*Math.cos(o*c*6.283);s.tube(Array.from({length:23},(o,c)=>F(.42-c/22*.62,0,0)),o=>(.015+.165*Math.pow(Math.sin(Math.pow(Math.min(1,o*.97+.03),.62)*3.05),.8))*a(o,5),o=>o<.16?[.95,.5,.32]:o>.42&&o<.66?[.95,.62,.34]:[.72,.84,.8],14),s.tube(Array.from({length:11},(o,c)=>F(-.18-c/10*.3,0,0)),o=>.05*(1-o*.45)*a(o,4),()=>[.68,.82,.8],10);for(let o of[1,-1]){s.tube(Array.from({length:9},(c,l)=>{let h=l/8;return F(.36-h*h*.5,.03+.08*Math.sin(h*3),o*(.05+h*.8))}),c=>.016*(1-c*.7),()=>[.95,.78,.62],5);for(let c of[0,1])s.tube([F(-.46,0,o*.02),F(-.62,.02,o*(.05+c*.05)),F(-.78,.01-c*.03,o*(.07+c*.12))],l=>.009*(1-l*.6),()=>[.9,.85,.8],4);for(let c=0;c<4;c++)s.tube([F(.18-c*.09,-.1,o*.06),F(.12-c*.09,-.2,o*.13),F(.02-c*.09,-.24,o*.14)],l=>.014*(1-l*.6),()=>[.8,.85,.8],4);s.add(new Ae(.085,10,8),new Vt().compose(F(-.2,-.05,o*.13),new me,F(1.35,.9,.8)),[.95,.42,.2])}s.add(new Ae(.03,8,6),new Vt().makeTranslation(.34,.06,0),[.75,.02,.02]),r=Li("cope",{roughness:.2},{fluo:.5,trans:1.5}),r.emissive=new Pt("#4f8f86"),r.emissiveIntensity=.1}else if(e==="arte"){s.tube([0,.2,.4,.6,.8,1].map(a=>F(Math.cos(a*2.4)*.45,Math.sin(a*2.4)*.45-.25,0)),a=>.15*Math.sin((a*.85+.12)*3.1),a=>[.85,.26+a*.1,.1],8);for(let a=0;a<6;a++){let o=a/6*2.2+.1;s.tube([F(Math.cos(o)*.4,Math.sin(o)*.4-.25,0),F(Math.cos(o)*.18,Math.sin(o)*.18-.3,.1)],()=>.025,()=>[.9,.5,.25],4)}r=Li("arte",{},{trans:1.2})}else e==="ei"?(s.add(new Ae(1,10,8),new Vt().makeScale(.2,.42,.2),a=>a.y>.5?[.5,.35,.3]:[.95,.3,.06]),s.add(new Ae(1,7,6),new Vt().compose(F(.1,.28,.1),new me,F(.06,.06,.06)),[.02,.02,.05]),s.add(new Ae(1,7,6),new Vt().compose(F(-.06,.28,.14),new me,F(.06,.06,.06)),[.02,.02,.05]),r=Li("ei",{roughness:.15},{trans:1.4})):(s.add(new Kr(.42,1),new Vt().makeScale(1,.8,1),[.34,.15,.06]),r=Li("pell",{roughness:.8}));this.m=new on(s.geo(),r,n),this.m.frustumCulled=!1,this.m.castShadow=e!=="cope",t.add(this.m),this.kind=e,this.items=[],this.n=n,this.draw()}add(t,e={}){let n={p:t.clone(),v:F(),s:et(.8,1.2),a:et(0,6),b:et(0,6),w:et(-1,1),t:0,cd:0,...e};return this.items.length<this.n&&this.items.push(n),n}draw(){let t=new Ve;this.items.forEach((e,n)=>{e.q?Di.copy(e.q):Di.setFromEuler(t.set(e.a,e.b,e.a*.7)),this.m.setMatrixAt(n,_a.compose(e.p,Di,Uc.setScalar(e.s)))}),this.m.count=this.items.length,this.m.instanceMatrix.needsUpdate=!0}clear(){this.items.length=0,this.draw()}},sx=()=>new Ee({transparent:!0,depthWrite:!1,uniforms:{...oe},vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; uniform samplerCube uEnvC; uniform vec3 uLampC; void main(){ vec3 v=normalize(vW-cameraPosition),n=normalize(vN); float f=1.-abs(dot(v,n)); vec3 r=reflect(v,n); vec3 e=textureLod(uEnvC,vec3(-r.x,r.yz),1.).rgb; float hi=pow(max(dot(r,vec3(0.,1.,0.)),0.),30.); gl_FragColor=vec4(e*1.2+uLampC*(hi*.35+pow(f,3.)*.045),clamp(.1+pow(f,2.2)*.85+hi,0.,1.)); }"}),Bc=class{constructor(t,e=420){this.m=new on(new Ae(1,12,9),sx(),e),this.m.frustumCulled=!1,this.n=e,this.i=[],t.add(this.m),this.rings=[]}emit(t,e=1,n=1,s=.12){for(let r=0;r<e&&this.i.length<this.n-150;r++)this.i.push({p:t.clone().add(F(et(-1,1)*n,et(-1,1)*n,et(-1,1)*n)),v:F(et(-1,1)*n*3,et(0,3),et(-1,1)*n*3),r:s*et(.4,1.3),a:Wt()*6,l:0})}update(t,e){let n=F();for(let r=this.i.length-1;r>=0;r--){let a=this.i[r];a.l+=t,Ii(a.p,e,n),a.v.lerp(F(n.x*.8+Math.sin(a.l*9+a.a)*1.6,11+a.r*22,n.z*.8+Math.cos(a.l*8+a.a)*1.6),1-Math.exp(-t*5)),a.p.addScaledVector(a.v,t),(a.p.y>49.4||a.l>9||Le(a.p.x,a.p.y,a.p.z)<-.4)&&this.i.splice(r,1)}let s=0;Di.identity();for(let r of this.i)this.m.setMatrixAt(s++,_a.compose(r.p,Di,Uc.setScalar(r.r)));for(let r of this.rings)for(let a=0;a<26&&s<this.n;a++){let o=a/26*6.283+e*.8,c=r.r*(1+.05*Math.sin(o*3+e*4))*(r.k||1);this.m.setMatrixAt(s++,_a.compose(r.p.clone().addScaledVector(r.a,Math.cos(o)*c).addScaledVector(r.b,Math.sin(o)*c),Di,Uc.setScalar((r.big||.17)*(1+.4*Math.sin(a*5.1+e*3)))))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0}},zc=class{constructor(t,e=500){this.n=e,this.P=new Float32Array(e*3).fill(-99),this.C=new Float32Array(e*4),this.D=Array.from({length:e},()=>({l:0,v:F()})),this.k=0;let n=new xe;n.setAttribute("position",new Se(this.P,3)),n.setAttribute("aC",new Se(this.C,4)),this.m=new qi(n,new Ee({transparent:!0,depthWrite:!1,uniforms:{uH:{value:800}},vertexShader:"attribute vec4 aC; uniform float uH; varying vec4 vC; void main(){ vC=aC; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(uH*(.1+.3*(1.-aC.a))/-v.z,1.,54.); }",fragmentShader:"varying vec4 vC; void main(){ float r=length(gl_PointCoord-.5); if(vC.a<=0.||r>.5) discard; gl_FragColor=vec4(vC.rgb,vC.a*vC.a*smoothstep(.5,.0,r)*.42); }"})),this.m.frustumCulled=!1,t.add(this.m)}burst(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=this.k=(this.k+1)%this.n,c=this.D[o];c.l=c.m=r*et(.5,1.2),c.v.set(et(-1,1),et(-.6,1),et(-1,1)).multiplyScalar(s),this.P.set([t.x,t.y,t.z],o*3),this.C.set([...n,1],o*4)}}update(t){for(let e=0;e<this.n;e++){let n=this.D[e];if(n.l<=0){this.C[e*4+3]=0;continue}n.l-=t,n.v.multiplyScalar(Math.exp(-t*2.6)),this.P[e*3]+=n.v.x*t,this.P[e*3+1]+=n.v.y*t,this.P[e*3+2]+=n.v.z*t,this.C[e*4+3]=Math.max(0,n.l/n.m)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.aC.needsUpdate=!0}};var gi=(i,t,e)=>i.distanceToSquared(t)<e*e,qd=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},vr=(i,t,e)=>i<=t?3:i<=e?2:1,rx=(i,t,e=()=>1)=>{let n=null,s=1e9;for(let r of i){if(!e(r))continue;let a=r.p.distanceToSquared(t);a<s&&(s=a,n=r)}return n},Ph=[[9,20,20,2.7],[22,21,16,2.7],[29,24.5,1,2.6],[29,13.4,-11.5,2.6],[20,11.2,-2.8,2.2],[8,13,-7,2.5],[-5,17,-13,2.5],[-17.5,11,-15,2.4],[-19.6,9.6,-5,2.2],[-21,9.4,14,2.3],[-29,24,16,2.6],[-16,37.5,5,2.7],[4,36,-5,2.7],[23,32,5,2.7],[4,21.5,1,2.4],[-2,24,21,2.7]],ax={id:"fruehstueck",name:"Fr\xFChst\xFCck im Gegenstrom",hour:10.4,at:[2,36,15],brief:"Mit dem ersten Licht treiben Ruderfusskrebse durchs Becken, direkt auf den \xDCberlauf zu. Schnapp dir 14, bevor sie weg sind.",tip:"Sie sp\xFCren Druckwellen und springen davon. Schleich dich langsam an oder stoss blitzschnell zu.",start(i,t){t.n=0,t.lost=0,t.sp=0,t.tot=0,i.aggro=!1},dodge(i,t,e){return!1},eat(i,t){t.n++,t.n>=14&&i.win(vr(t.lost,5,11),t.lost>1?`${t.lost} sind entwischt.`:t.lost?"Nur einer ist entwischt.":"Keiner ist entwischt.")},update(i,t,e){if(t.sp-=e,t.sp<=0&&t.tot<36&&i.cope.items.length<11){t.sp=1.5;let s=Math.random()<.5?-1:1,r=F(s*et(8,27),et(28,45),et(8,24));for(let a=0;a<3;a++){let o=r.clone().add(F(et(-3,3),et(-2,2),et(-3,3)));Pi(o.x,o.y,o.z)>.6&&(i.cope.add(o,{s:et(.95,1.3)}),t.tot++)}}for(let s=i.cope.items.length-1;s>=0;s--){let r=i.cope.items[s],a=r.p.distanceTo(i.P.p),o=i.P.v.length();a<5&&o>6.5&&r.cd<=0&&!i.P.lunge&&Wt()<e*5&&(r.cd=1.1,r.v.copy(r.p).sub(i.P.p).normalize().multiplyScalar(26).add(F(et(-8,8),et(-8,8),et(-8,8))),i.audio.play("click")),(r.p.z<-18.5&&r.p.y>38||r.t>26)&&(i.cope.items.splice(s,1),t.lost++)}i.ui.objective({title:"Fr\xFChst\xFCck",text:"Ruderfusskrebse fangen",n:t.n,of:14,sub:`${t.lost} entwischt, h\xF6chstens 20`});let n=rx(i.cope.items,i.P.p);i.marks=n?[{p:n.p,small:1}]:[],t.lost>20&&i.fail("Zu viele sind im \xDCberlauf verschwunden.")}},kc={streif:{a:"#8e2f1e",b:"#f0d9bd",pat:"streif",txt:"gestreift"},dunkel:{a:"#1d1b20",b:"#57505c",txt:"dunkel"},fleck:{a:"#a8937a",b:"#f4ecdc",pat:"fleck",txt:"gefleckt"}},ox={id:"umzug",name:"Der Einsiedler zieht um",hour:11.4,at:[6,9,21.5],brief:"",tip:"Zubeissen hebt eine Schale auf, nochmals zubeissen l\xE4sst sie fallen. Beladen bist du langsam und kannst nicht sprinten.",prep(i){let t=qd(["streif","dunkel","fleck"]),e=[1.15,1.7,2.3],n=t[0],s=Math.random()*3|0,r=[0,1,2].filter(o=>o!==s);this.plan={list:[{k:n,s},{k:n,s:r[0]},{k:n,s:r[1]},{k:t[1],s},{k:t[2],s}],tP:n,tS:s};let a=["die kleinste ihrer Art","weder die kleinste noch die gr\xF6sste ihrer Art","die gr\xF6sste ihrer Art"][s];this.brief=`Dem Einsiedler ist sein Haus zu eng. F\xFCnf leere Schalen liegen im Becken. Er will nur eine: ${kc[n].txt} soll sie sein, und ${a}. Bring sie ihm.`,this.sz=e},start(i,t){this.plan||this.prep(i),t.wrong=0,t.h=i.hermits[0],t.h.p.set(6,6,22),yn(t.h.p,t.h.h),t.h.tg=null;let e=qd([[28,7,15],[-30,7,-9],[2,7,-17],[28,7,-15],[-31,7,26],[-12,7,-16]]);this.plan.list.forEach((n,s)=>{let r=Ze(...e[s]),a=Rh(i.gfx.scene,kc[n.k],this.sz[n.s]);a.position.copy(r).y+=this.sz[n.s]*.3,a.rotation.set(.4,Wt()*6,1.1),i.shells.push({m:a,s:this.sz[n.s],good:s===0,v:F(),k:n.k})}),Object.assign(i.hisp,{home:F(4,6,-12),leash:26,sense:9.5,spd:5.4})},picked(i,t){t.p||(t.p=1,i.ui.toast("Vergleiche die Schalen, bevor du eine schleppst.",3.5))},update(i,t,e){let n=t.h;n.move(e,null,0);let s=i.P.carry;i.ui.objective({title:"Umzug",text:`${kc[this.plan.tP].txt[0].toUpperCase()+kc[this.plan.tP].txt.slice(1)}, ${["die kleinste","die mittlere","die gr\xF6sste"][this.plan.tS]}`,sub:s?"Zum Einsiedler tragen":t.wrong?`${t.wrong} falsche Schale${t.wrong>1?"n":""}`:"F\xFCnf Schalen liegen im Becken"}),i.marks=s?[{p:n.p,label:"Einsiedler"}]:[];for(let r of i.shells)if((r===s||r.v.length()<5)&&gi(r.m.position,n.p,4)){if(r===s&&(i.P.carry=null),r.good){i.shells.splice(i.shells.indexOf(r),1),n.setShell(r.m),i.puff.burst(n.p,30,[.9,.8,.6],4,1),i.win(3-t.wrong-(i.mt>150?1:0),t.wrong?t.wrong>1?`${t.wrong} Schalen passten nicht.`:"Eine Schale passte nicht.":"Gleich die richtige gefunden."),this.plan=null;return}r.rej||(r.rej=1,t.wrong++,n.hide=2,r.v.set(et(-1,1),.7,1).multiplyScalar(14),i.audio.play("fail"),i.ui.warn(r.k!==this.plan.tP?"Falsches Muster":r.s<this.sz[this.plan.tS]?"Zu klein":"Zu gross",2),t.wrong>2&&i.fail("Der Einsiedler hat genug von deinem Geschmack."))}else r.rej&&!gi(r.m.position,n.p,7)&&(r.rej=0)}},cx={id:"putz",name:"Termin an der Putzstation",hour:12.4,at:[4.5,35,9],brief:"Die Putzgarnele nimmt dir Parasiten ab, aber nur, wenn du im Lichtkreis stillh\xE4ltst. Die Pumpen schieben, und jemand dr\xE4ngelt.",tip:"Gegensteuern statt sprinten. Kommt ein Dr\xE4ngler, beiss ihn weg oder weich kurz aus.",start(i,t){t.k=0,t.b=5,t.c=i.clean.p.clone().add(F(0,3.4,2)),t.p=t.c.clone();let e=new Ut(new oi(2.1,.045,8,64),new ai({color:new Pt(.6,2.2,1.8),transparent:!0}));i.gfx.scene.add(e),i.extra.push(e),t.m=e,i.aggro=!1;let n=t.N=i.npcs.find(s=>s.id===(i.id==="tang"?"clownA":"tang"));n.brain=(s,r)=>{if(t.b>0){s.go(F(12,38,-4),s.f.S.v*.8,r);return}if(s.raid=1,i.hidden||i.P.appease>0){t.b=4.5,s.raid=0;return}let a=s.go(i.P.p,s.f.S.v*1.35,r);s.f.mouth=.4,a<s.f.L*.36+i.P.r+.4?(i.hurt(1,s.f.p,"Weggedr\xE4ngelt"),t.k=Math.max(0,t.k-12),t.b=9,s.raid=0):t.b<-4&&(t.b=7,s.raid=0)}},bitNpc(i,t,e){e===t.N&&(t.b=6.5,e.raid=0)},update(i,t,e){t.b-=e,t.b<0&&t.b>-e*1.5&&(i.audio.play("warn"),i.ui.warn("Dr\xE4ngler!",1.2));let n=i.t;t.p.set(t.c.x+Math.sin(n*.7)*3.4,t.c.y+Math.sin(n*1.1)*1.3,t.c.z+Math.cos(n*.53)*2.2),t.m.position.copy(t.p),t.m.lookAt(i.gfx.cam.position),Math.sin(n*1.5)>.2&&(i.P.v.x+=Math.sin(n*.6)*e*26,i.P.v.y+=Math.cos(n*.9)*e*9);let s=i.P.p.distanceTo(t.p),r=s<2.1;t.k=Zt(t.k+e*(r?4.1:-4),0,100),i.clean.open=r?1:0,r&&Wt()<e*5&&i.puff.burst(i.P.p,1,[1,1,.9],1.5,.6),i.marks=[{p:t.p,label:r?"":"Hier stillhalten"}],t.m.material.color.setRGB(r?.6:2.2,r?2.4:1,r?1.6:.4),i.ui.objective({title:"Putzstation",text:r?"Stillhalten":"Zur\xFCck in den Lichtkreis",bar:t.k/100,sub:`${Math.round(i.mt)} s`}),t.k>=100&&i.win(vr(i.mt,34,52),`Sauber in ${Math.round(i.mt)} Sekunden.`)}},lx={id:"fuetterung",name:"F\xFCtterung!",hour:13.5,at:[0,42,12],brief:"Von oben regnet es Artemia, danach sinken Pellets. Drei andere haben denselben Hunger. Friss mehr als jeder von ihnen.",tip:"Pellets z\xE4hlen doppelt, sinken aber sofort. Im Sprint verlierst du Kraft, jeder Bissen gibt etwas zur\xFCck.",start(i,t){t.sc={me:0},t.w=0,t.t=0,t.fed=0,i.aggro=!1;for(let e of i.npcs){t.sc[e.id]=0;let n=({blenny:.72,tang:.84}[i.id]||1)*{clownA:1.06,clownB:.5,tang:1.08,blenny:.92}[e.id];e.brain=(s,r)=>{if(s.ec=(s.ec||0)-r,!s.it||s.it.gone||(s.rt=(s.rt||0)-r)<0){s.rt=.8;let o=null,c=1e9;for(let l of[i.arte,i.pell])for(let h of l.items){let d=h.p.distanceTo(s.f.p)+(i.npcs.some(f=>f!==s&&f.it===h)?9:0);d<c&&(c=d,o=h,o.S=l)}s.it=o}if(!s.it){s.go(F(et(-12,12),40,10),s.f.S.v*.4,r);return}let a=s.it.S.items.indexOf(s.it);if(a<0){s.it=null;return}s.go(s.it.p,s.f.S.v*.9*n,r),s.ec<=0&&gi(s.f.nose(.4),s.it.p,1+s.f.L*.13)&&(s.it.S.items.splice(a,1),s.f.mouth=1.2,s.ec=1.25/n,t.sc[s.id]+=s.it.S===i.pell?2:1,s.it=null)}}},eat(i,t,e){t.sc.me+=i.pell.items.includes(e)||e.pel?2:1},update(i,t,e){if(t.t-=e,t.t<=0&&t.w<6){t.w++,t.t=6.5;let r=et(-20,20),a=et(3,21),o=t.w%2===0;for(let c=0;c<(o?9:17);c++)(o?i.pell:i.arte).add(F(r+et(-5,5),et(46,49),a+et(-4,4)),{s:o?et(.8,1.1):et(.75,1.15),pel:o});i.audio.play("drop"),i.bub.emit(F(r,48,a),14,2)}for(let r of[i.arte,i.pell])for(let a=r.items.length-1;a>=0;a--)r.items[a].t>30&&r.items.splice(a,1);let n=i.npcs.map(r=>[r.f.S.name,t.sc[r.id]]).sort((r,a)=>a[1]-r[1]),s=i.arte.items.length+i.pell.items.length;if(i.marks=s<6?[...i.arte.items,...i.pell.items].slice(0,3).map(r=>({p:r.p,small:1})):[],i.ui.objective({title:"F\xFCtterung",text:`Du ${t.sc.me}`,sub:n.map(r=>`${r[0].replace(/^D(ie|er) /,"")} ${r[1]}`).join("  \xB7  ")}),t.w>=6&&s===0){let r=t.sc.me-n[0][1];r>0?i.win(r>=12?3:r>=5?2:1,`${t.sc.me} gegen ${n[0][1]}.`):i.fail(`${n[0][0]} hat ${n[0][1]} erwischt, du ${t.sc.me}.`)}}},hx={id:"rennen",name:"Str\xF6mungsrodeo",hour:15.2,at:[0,22,23],brief:"Sechzehn Blasenringe f\xFChren durch beide Tunnel, unter der Br\xFCcke hindurch und in den Strahl der Pumpen. Jeder Ring schenkt dir Zeit.",tip:"Im Pumpenstrahl bist du doppelt so schnell. Bleib nur von der R\xFCckseite der Pumpen weg.",start(i,t){t.i=0,t.left=14,i.aggro=!1,t.R=Ph.map((e,n)=>{let s=F(e[0],e[1],e[2]),r=F(...(Ph[n-1]||this.at).slice(0,3)),a=F(...(Ph[n+1]||e).slice(0,3)),o=a.sub(r).normalize(),c=F().crossVectors(o,F(0,1,.01)).normalize();return{p:s,r:e[3],a:c,b:F().crossVectors(o,c),d:o,k:1}}),i.hisp.calm=1,t.last=i.P.p.clone()},update(i,t,e){t.left-=e,i.ui.timer(t.left);let n=t.R[t.i];if(i.bub.rings=t.R.slice(t.i,t.i+3),i.bub.rings.forEach((s,r)=>{s.big=r?.13:.27}),i.ring=n,i.marks=[{p:n.p,label:`${t.i+1}`}],i.ui.objective({title:"Str\xF6mungsrodeo",text:"Durch die Ringe",n:t.i,of:t.R.length}),gi(i.P.p,n.p,n.r+.35)&&(t.i++,t.left=Math.min(16,t.left+3.1),i.audio.play("ring",t.i),i.bub.emit(n.p,16,1.6,.15),i.P.sta=Math.min(100,i.P.sta+14),i.P.v.addScaledVector(i.P.dir,7),t.i>=t.R.length)){i.ring=null,i.hisp.calm=0,i.ui.timer(null),i.win(vr(i.mt,36,46),`Im Ziel nach ${i.mt.toFixed(1)} Sekunden.`);return}t.left<=0&&(i.hisp.calm=0,i.fail(`Zeit abgelaufen bei Ring ${t.i+1}.`))}},ux=[-17.5,14,11.5],dx={id:"gelege",name:"Die Gelegewache",hour:17,at:[-14,17.5,21],brief:"Neben der Hammerkoralle klebt euer Gelege. 75 Sekunden lang musst du ihm Frischwasser zuf\xE4cheln und Eierdiebe verjagen.",tip:"Ganz nah bei den Eiern f\xE4chelst du von selbst. Diebe vertreibst du mit einem Biss oder deiner F\xE4higkeit.",start(i,t){t.o=80,t.T=75,t.n=5;let e=t.c=Ze(...ux),n=_n(e),s=0;for(let a=0;a<90&&s<36;a++){let o=Ze(e.x+et(-1.7,1.7),e.y+1,e.z+et(-1.7,1.7),1.5);if(!gi(o,e,2.2))continue;let c=i.eggs.add(o,{s:et(.8,1)});c.q=new me().setFromUnitVectors(F(0,1,0),_n(o).add(F(et(-.2,.2),.3,et(-.2,.2))).normalize()),s++}t.c.addScaledVector(n,1),t.max=s,i.eggs.draw(),i.aggro=!1;for(let a of i.npcs)a.mate=a.id.startsWith("clown");t.wave=0,i.npcs.filter(a=>!a.mate).forEach((a,o)=>{a.wt=5+o*5,a.brain=(c,l)=>{if(c.wt-=l,c.wt>0){c.raid=0,c.go(c.id==="tang"?F(14,36,6):F(10,16,17),c.f.S.v*.6,l);return}c.raid||(c.raid=1,i.audio.play("warn"),i.ui.warn(c.f.S.name+" will Eier",1.6)),c.go(t.c,c.f.S.v*(1.05+t.wave*.06),l)<c.f.L*.5+1.2&&(c.ec=(c.ec||0)-l,c.ec<=0&&(c.ec=.75,c.f.mouth=1.2,i.eggs.items.pop(),i.eggs.draw(),i.audio.play("eat"),i.puff.burst(t.c,6,[1,.5,.2],2,.6)))}}),i.hisp.calm=1},bitNpc(i,t,e){e.raid=0,t.wave++,e.wt=Math.max(1.5,6-t.wave*.5)+Wt()*2.5},update(i,t,e){t.T-=e;let n=i.P.p.distanceTo(t.c),s=n<3.6;t.o=Zt(t.o+e*(s?10:-9),0,100),s&&(i.P.pf+=e*9,Wt()<e*5&&i.puff.burst(t.c,1,[.6,.8,1],2,.5)),t.o<=0&&(t.oc=(t.oc||0)+e)>.8&&(t.oc=0,i.eggs.items.pop(),i.eggs.draw());let r=i.eggs.items.length;i.marks=[{p:t.c,label:s?"":"Gelege"},...i.npcs.filter(o=>o.raid).map(o=>({p:o.f.p,bad:1,label:"Dieb"}))],i.ui.objective({title:"Gelegewache",text:`${r} Eier`,bar:t.o/100,sub:t.o<35?"Sauerstoff knapp, n\xE4her heran":"Sauerstoff"}),i.ui.timer(t.T);let a=()=>{i.hisp.calm=0;for(let o of i.npcs)o.mate=!1,o.raid=0;i.ui.timer(null)};r<t.max*.4?(a(),i.fail("Zu viele Eier verloren.")):t.T<=0&&(a(),i.win(r>=t.max*.9?3:r>=t.max*.7?2:1,`${r} von ${t.max} Eiern gerettet.`))}},fx=[[-28,24,3],[-14,30,-4],[3,30,-3],[13,30,2],[29,9,10],[18,12,12],[24,20,-2],[-20,14,10],[-10,9,14],[22,16,5]],px={id:"algen",name:"Rasen m\xE4hen",hour:17,at:[17,24,14],brief:"Zehn Algenpolster \xFCberwuchern den Fels. Friss sie ab, bevor sie den Korallen das Licht nehmen. Die anderen dulden dich dabei nicht in ihrem Revier.",tip:"Mehrmals zubeissen, bis das Polster weg ist. Deine F\xE4higkeit verschafft dir Ruhe vor den Revierbesitzern.",start(i,t){t.T=i.id==="blenny"?66:78,t.A=fx.map(e=>{let n=Ze(...e),s=_n(n),r=new on(mx,i.tuftM||=vx(),190),a=new Vt,o=new me;for(let c=0;c<190;c++){let l=c*2.4,h=Math.sqrt(c/190)*2.3,d=n.clone().add(F(Math.cos(l)*h,0,Math.sin(l)*h));yn(d,-.05);let f=et(.8,1.9)*(1.2-h*.3);a.compose(d,o.setFromUnitVectors(F(0,1,0),_n(d).add(F(et(-.4,.4),.2,et(-.4,.4))).normalize()),F(1,f,1)),r.setMatrixAt(c,a)}return r.castShadow=!0,r.frustumCulled=!1,i.gfx.scene.add(r),i.extra.push(r),{p:n.addScaledVector(s,.5),k:1,g:r,r:1.3}});for(let e of i.npcs)e.ag0=e.ag,e.ag=!0,e.r0=e.r,e.r=Math.max(e.r,11),e.text=e.text||"Der Kleine hat dich gezwickt."},targets:(i,t)=>t.A.filter(e=>e.k>0),bitten(i,t,e){e.k-=i.id==="blenny"?.34:.2,e.g.count=Math.max(0,Math.round(190*e.k)),i.puff.burst(e.p,9,[.2,.45,.1],2.4,.7),i.audio.play("eat"),e.k<=.02&&(e.k=0,i.audio.play("ring",4))},update(i,t,e){t.T-=e;let n=t.A.filter(r=>r.k>0);i.ui.timer(t.T),i.ui.objective({title:"Rasen m\xE4hen",text:"Algenpolster abfressen",n:10-n.length,of:10}),i.marks=n.map(r=>({p:r.p,small:1}));let s=()=>{for(let r of i.npcs)r.ag=r.ag0,r.r=r.r0;i.ui.timer(null)};n.length?t.T<=0&&(s(),i.fail(`${n.length} Polster stehen noch.`)):(s(),i.win(t.T>24?3:t.T>9?2:1,`${Math.round(t.T)} Sekunden \xFCbrig.`))}},mx=(()=>{let i=new tn(.13,1,1,4);i.translate(0,.5,0);let t=i.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)*(1.1-t.getY(e)));return i})(),gx,vx=()=>gx||=Ce(new cn({color:"#4f8a1e",side:be,roughness:.5}),{key:"tuft",trans:1.2,fluo:.2,vert:"{ vec4 o=instanceMatrix*vec4(0.,0.,0.,1.); float h=position.y*position.y; transformed.x+=sin(uT*1.8+o.x*2.+o.z)*.3*h; transformed.z+=cos(uT*1.5+o.z*2.)*.3*h; }"}),Yd=["k-hammer","k-monti","k-acro-gruen","k-busch","k-violett","k-blatt","k-gonio"],xx={id:"code",name:"Der Korallencode",hour:19.8,at:[0,27,25],brief:"Im Blaulicht beginnen die Korallen zu leuchten, eine nach der anderen. Merk dir die Reihenfolge und stups sie genau so an. Drei Runden, jede l\xE4nger.",tip:"Anstupsen heisst zubeissen. Jede Koralle hat ihren eigenen Ton. Bleib beim Zuschauen vorne in der Mitte, dann siehst du alle.",start(i,t){t.r=0,t.err=0,i.aggro=!1,i.hisp.calm=1,t.cs=Yd.map(e=>{let n=i.reef.corals[e];return{id:e,p:n.p.clone().addScaledVector(F(0,1,0),2.4),r:2.6}}),t.seq=[],this.round(i,t)},targets:(i,t)=>t.ph==="go"?t.cs:[],bitten(i,t,e){let n=t.cs.indexOf(e);if(t.fl=.5,t.fi=n,i.audio.play("note",n),n===t.seq[t.i]){if(t.i++,i.puff.burst(e.p,22,[.8,2,1.4],5,.9),t.i>=t.seq.length){if(t.r++,t.r>=3)return i.win(vr(t.err,0,1),t.err?`${t.err} Fehler.`:"Ohne Fehler.");i.audio.play("ring",6),this.round(i,t),t.t=-2.4}}else{if(t.err++,i.audio.play("fail"),t.err>3)return i.fail("Vier Fehler sind zu viele.");i.ui.warn("Falsche Koralle, schau nochmals",2),this.round(i,t),t.t=-2}},round(i,t){let e=3+t.r;if(t.seq.length!==e)for(t.seq=[];t.seq.length<e;){let n=Math.random()*Yd.length|0;n!==t.seq[t.seq.length-1]&&t.seq.push(n)}t.ph="show",t.t=-1.6,t.i=0,t.at=-1},update(i,t,e){t.t+=e;let n=.14,s=-1;if(t.ph==="show"){let r=Math.floor(t.t/.95);r>=0&&r<t.seq.length?(t.t%.95<.68&&(s=t.seq[r]),r!==t.at&&(t.at=r,i.audio.play("note",t.seq[r]),i.puff.burst(t.cs[t.seq[r]].p,18,[1.6,1.9,2.4],5,.9))):r>=t.seq.length&&(t.ph="go",i.ui.toast("Jetzt du",1.4),t.lock=-1),i.marks=s>=0?[{p:t.cs[s].p,flash:1}]:[]}else i.marks=[],t.cs.forEach((r,a)=>{i.P.p.distanceTo(r.p)<5&&(s=a)}),(t.fl=(t.fl||0)-e)>0&&(s=t.fi);t.cs.forEach((r,a)=>{let o=i.reef.corals[r.id],c=Ot(o.gl,a===s?t.ph==="show"||t.fl>0?4.6:.8:n,1-Math.exp(-e*10));i.glow(r.id,c)}),i.ui.objective({title:`Korallencode, Runde ${Math.min(3,t.r+1)} von 3`,text:t.ph==="show"?"Zuschauen und merken":"Reihenfolge anstupsen",n:t.ph==="show"?void 0:t.i,of:t.seq.length,sub:`${t.err} Fehler, h\xF6chstens 3`})}},_x={id:"nacht",name:"Der J\xE4ger der Nacht",hour:21.6,at:[8,20,21],brief:"Licht aus. Der Hispidus geht auf die Jagd, und er ist schneller als am Tag. Allein kommst du nicht gegen ihn an. Aber unten rechts in der H\xF6hle wohnt ein Knallkrebs mit einer sehr lauten Schere.",tip:"Lock den Hispidus dreimal vor die H\xF6hle des Knallkrebses. Danach ab in deine Schlafh\xF6hle im linken Turm.",start(i,t){t.h=0,t.ph="lure",t.f=F(sr[0],hn(sr[0],19),18.6),t.ch=0,i.aggro=!1;let e=i.hisp;e.p.set(-4,7,20),yn(e.p,e.h),Object.assign(e,{home:F(0,7,12),leash:60,sense:16,spd:6.4,wt:.52,st:"idle",calm:0}),i.pis.dir.set(0,0,1);for(let s of i.npcs){let r={clownA:F(-11,14.5,13.5),clownB:F(-14,15,13.5),tang:F(-24,20,-6),blenny:F(25,22,3)}[s.id];s.brain=(a,o)=>{a.go(r,a.f.S.v*.4,o)<1.6&&a.f.v.multiplyScalar(.8)}}let n=new sa("#ff9a4a",0,16,1.6);n.position.copy(t.f).y+=3,i.gfx.scene.add(n),i.extra.push(n),t.l=n},update(i,t,e){let n=i.hisp,s=i.pis;if(t.ph==="lure"){i.marks=[{p:t.f.clone().setY(t.f.y+2),label:"Knallkrebs"},{p:n.p,bad:1,label:"Hispidus"}];let r=gi(n.p,t.f,4.4)&&n.st!=="stun";if(s.cd<=0&&r){if(t.ch+=e,s.claw=Math.min(.5,t.ch*.8),t.ch>.75){t.ch=0,s.claw=1,s.cd=7,t.h++,i.audio.play("snap"),i.shake=1,t.l.intensity=900,i.bub.emit(t.f,40,1.4,.13),i.puff.burst(t.f,40,[2,1.7,1.2],9,.8),n.st="stun",n.tt=4.5,n.claw=0,n.home=F(et(-20,-2),7,et(4,18)),n.spd+=.75,n.wt=Math.max(.4,n.wt-.05);let a=F().subVectors(n.p,s.p).normalize();n.p.addScaledVector(a,4),gi(i.P.p,t.f,3.2)&&i.hurt(1,t.f,"Zu nah an der Druckwelle"),t.h>=3?(t.ph="home",n.calm=1,n.st="idle",n.home=F(24,7,-17),n.leash=3,n.tg=null,n.spd=5,i.ui.toast("Er zieht ab. Schwimm heim in die Schlafh\xF6hle.",4)):i.ui.toast(t.h===1?"Treffer. Noch zweimal.":"Treffer. Noch einmal.",2.4)}}else t.ch=Math.max(0,t.ch-e);t.l.intensity=Ot(t.l.intensity,s.cd<=0?14:0,1-Math.exp(-e*5)),i.ui.objective({title:"J\xE4ger der Nacht",text:"Hispidus vor den Knallkrebs locken",n:t.h,of:3,sub:s.cd>0?`Schere l\xE4dt, ${Math.ceil(s.cd)} s`:"Knallkrebs ist bereit"})}else{t.l.intensity*=.95;let r=F(...pa);i.marks=[{p:r,label:"Schlafh\xF6hle"}],i.ui.objective({title:"Feierabend",text:"Heim in die Schlafh\xF6hle"}),gi(i.P.p,r,3)&&(n.calm=0,i.win(vr(i.hits,1,3),i.hits?`${i.hits} Treffer eingesteckt.`:"Kein einziger Kratzer."))}}},yx=()=>new Ee({transparent:!0,depthWrite:!1,side:be,blending:li,uniforms:{c:{value:new Pt},uT:oe.uT},vertexShader:"varying float vL; varying vec3 vN,vV; void main(){ vL=position.x/15.; vec4 v=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=normalize(v.xyz); gl_Position=projectionMatrix*v; }",fragmentShader:"uniform vec3 c; uniform float uT; varying float vL; varying vec3 vN,vV; void main(){ float e=pow(abs(dot(normalize(vN),normalize(vV))),1.4); float w=.75+.25*sin(vL*34.-uT*5.); gl_FragColor=vec4(c*e*w*smoothstep(1.,.15,vL)*smoothstep(0.,.06,vL)*.34,1.); }"}),Mx=[[23,20,-3],[10,30,4],[-6,30,-3],[-20,30,-4],[29,13,-4],[19,9,12]],bx={id:"versteck",name:"Das Versteckspiel",hour:17,at:[27,25,8],brief:"Der Doktor und die Chefin patrouillieren, und du sollst \xFCberhaupt nicht hier sein. Grase sechs Felspl\xE4tze ab, ohne in ihre Blickkegel zu geraten.",tip:"Setz dich auf den Fels und r\xFChr dich nicht: Ein stiller Blenny ist unsichtbar. Deine Tarnung hilft auch beim Schwimmen.",start(i,t){t.i=0,t.k=0,t.see=0,t.n=0,i.aggro=!1,i.hisp.calm=1,t.P=Mx.map(n=>{let s=Ze(...n);return s.addScaledVector(_n(s),.9)});let e={tang:[[-8,36,12],[14,37,9],[29,27,8],[10,21,21],[-12,23,21]],clownA:[[22,11,24],[4,11,21],[-6,19,22],[9,35,14],[28,20,17]]};t.G=i.npcs.filter(n=>e[n.id]);for(let n of t.G){n.pw=e[n.id].map(r=>F(...r)),n.pi=0;let s=new Ut(new $r(6.2,15,36,1,!0).translate(0,-7.5,0).rotateZ(Math.PI/2),yx());i.gfx.scene.add(s),i.extra.push(s),n.cone=s,n.f.p.copy(n.pw[2]),n.brain=(r,a)=>{if(r.hunt>0){r.hunt-=a;let o=r.go(i.P.p,r.f.S.v*1.75,a);r.f.mouth=.5,o<r.f.L*.38+i.P.r+.5&&(i.hurt(1,r.f.p,"Erwischt"),r.hunt=0);return}r.go(r.pw[r.pi],r.f.S.v*(.6+t.i*.05),a)<2.4&&(r.pi=(r.pi+1)%r.pw.length)}}},update(i,t,e){let n=0;for(let a of t.G){let o=a.f.nose(.4),c=F().subVectors(i.P.p,o),l=c.length(),h=l<15.5&&c.dot(a.f.dir)/l>.915&&di(o,i.P.p,.1)>=.96;a.cone.position.copy(o),a.cone.quaternion.copy(a.f.g.quaternion);let d=h&&!i.hidden&&!(a.hunt>0);d&&(n=Math.max(n,1.5-l/20)),a.cone.material.uniforms.c.value.setRGB(d||a.hunt>0?2.4:.5,d||a.hunt>0?.4:1.3,d?.2:1.5),d&&(t.by=a)}if(t.see=Zt(t.see+e*(n?1.5*n:-.8),0,1),t.see>=1&&(t.see=0,t.n++,t.by.hunt=2.2,i.audio.play("warn"),i.ui.warn("Entdeckt",1.4),t.n>4)){i.fail("F\xFCnfmal entdeckt. Unauff\xE4llig geht anders.");return}let s=t.P[t.i],r=gi(i.P.p,s,2.7);if(r&&i.still&&(t.k+=e/2.2,Wt()<e*7&&(i.P.mouth=1,i.puff.burst(i.P.nose(.45),2,[.2,.45,.1],1.6,.5))),t.k>=1&&(t.k=0,t.i++,i.audio.play("ring",t.i*2),t.i>=t.P.length)){i.win(vr(t.n,0,2),t.n?t.n+"-mal entdeckt.":"Niemand hat etwas bemerkt.");return}i.marks=[{p:s,label:r?"":"Felsplatz"},...t.G.filter(a=>a.hunt>0).map(a=>({p:a.f.p,bad:1}))],i.ui.objective({title:"Versteckspiel",text:t.see>.05?"Du wirst gesehen":r?"Stillhalten und grasen":"Zum n\xE4chsten Felsplatz",n:t.i,of:t.P.length,bar:t.see>.05?t.see:t.k,sub:t.n+"-mal entdeckt, h\xF6chstens 4"})}},ya=[ax,ox,cx,lx,hx,{hour:17,pick:i=>i.startsWith("clown")?dx:i==="blenny"?bx:px},xx,_x];var vi=F(),Ma=F(0,1,0),Ge=(i,t,e)=>i.distanceToSquared(t)<e*e,Ih=class{constructor(t,e,n){this.G=t,this.f=new ds(t.gfx.scene,e),this.id=e,this.home=n.home,this.r=n.r,this.ag=n.ag,this.text=n.text,this.f.p.copy(n.home),this.st="wander",this.t=0,this.cd=4,this.tg=null,this.brain=null,this.pth=null,this.heat=0}set(t,e=0){this.st=t,this.t=e,this.pth=null,this.tg=null}flee(t,e=6){this.st!=="flee"&&this.G.audio.play("dash"),this.set("flee",e),this.src=t.clone(),this.cd=9,this.heat=0}stun(t){this.set("stun",t),this.f.stun=t,this.cd=8}go(t,e,n){let s=this.f,r=t;this.pt=(this.pt||0)-n,this.pt<=0&&(this.pt=.45+Wt()*.2,di(s.p,t,s.r*.8)<1?(!this.pth||!this.pth.length||!Ge(this.pthT,t,4))&&(this.pth=Ic(s.p,t),this.pthT=t.clone()):this.pth=null),this.pth&&this.pth.length&&(Ge(s.p,this.pth[0],1.8)&&this.pth.shift(),this.pth.length&&(r=this.pth[0]));let a=F().subVectors(r,s.p),o=a.length();a.multiplyScalar(1/(o||1));let c=Le(s.p.x,s.p.y,s.p.z),l=s.r+1.6;c<l&&a.addScaledVector(as(s.p.x,s.p.y,s.p.z,F()),(1-c/l)*1.3).normalize();for(let d of this.G.all)d!==s&&Ge(d.p,s.p,s.r+d.r+.4)&&this.st==="wander"&&a.addScaledVector(F().subVectors(s.p,d.p).normalize(),.7).normalize();let h=Math.min(1,o/1.2);return s.v.lerp(a.clone().multiplyScalar(e*h),1-Math.exp(-n*4)),s.face(a,n,s.S.turn*(e>s.S.v?1.5:.8)),F().subVectors(t,s.p).length()}update(t){let e=this.G,n=this.f,s=e.P;this.cd=Math.max(0,this.cd-t),this.t-=t;let r=this.st==="warn"||this.st==="charge";if(this.st==="stun")n.v.multiplyScalar(Math.exp(-t*2)),this.t<=0&&(this.set("flee",3),this.src=s.p.clone());else if(this.st==="flee"){if(!this.tg||Ge(this.tg,n.p,3)){let a=null,o=-1;for(let c=0;c<14;c++){let l=e.freePoint(),h=l.distanceTo(this.src)-l.distanceTo(n.p)*.4;h>o&&(o=h,a=l)}this.tg=a}this.go(this.tg,n.S.v*1.7,t),this.t<=0&&this.set("wander")}else if(this.brain)this.brain(this,t);else if(this.st==="warn")n.v.multiplyScalar(Math.exp(-t*5)),n.face(F().subVectors(s.p,n.p).normalize(),t,9),n.un.uAmp.value=1.2,e.canAttack(this)?this.t<=0&&(this.set("charge",2.6),e.audio.play("dash")):this.set("wander");else if(this.st==="charge"){let a=this.go(s.p,n.S.v*1.62,t);n.mouth=.5,s.appease>0||e.hidden?this.set("wander"):a<n.L*.38+s.r+.5?(n.mouth=1,e.hurt(1,n.p,this.text),this.set("back",1.6),this.cd=7):this.t<=0&&(this.set("back",1),this.cd=5)}else this.st==="back"?(this.go(this.home,n.S.v*.8,t),this.t<=0&&this.set("wander")):(!this.tg||Ge(this.tg,n.p,1.6)||this.t<-9?this.wait>0&&this.tg?(this.wait-=t,n.v.multiplyScalar(Math.exp(-t*3))):(this.wait=et(.3,n.id==="blenny"?7:2),this.t=0,this.tg=n.id==="blenny"&&Wt()<.8?e.perch(this.home,this.r):e.freePoint(this.home,this.r)):this.go(this.tg,n.S.v*.42,t),e.aggro&&this.ag&&this.cd<=0&&e.canAttack(this)&&Ge(s.p,this.home,this.r)&&Ge(s.p,n.p,15)&&!e.npcs.some(a=>a!==this&&(a.st==="warn"||a.st==="charge"))?(this.heat+=t,this.heat>.9&&(this.heat=0,this.set("warn",1.05),e.audio.play("warn"),e.ui.warn(n.S.name+" droht dir",1.4))):this.heat=Math.max(0,this.heat-t));Ii(n.p,e.t,vi),n.p.addScaledVector(n.v,t).addScaledVector(vi,t*.22),lr(n.p,n.r*.85,n.v),n.pose(t)}},Vc=class{constructor(t,e,n,s){Object.assign(this,{gfx:t,reef:e,ui:n,audio:s}),this.t=0,this.hour=this.hourT=9.9,this.mode="title";let r=t.scene;this.in={f:0,s:0,u:0,yaw:0,pitch:0,bite:0,ab:0,dash:0,cam:0},this.yaw=-1.6,this.pitch=0,this.camd=1,this.fe=!1,this.inv=0,this.marks=[],this.bub=new Bc(r),this.puff=new zc(r),this.arte=new fs(r,"arte",90),this.pell=new fs(r,"pell",60),this.cope=new fs(r,"cope",60),this.eggs=new fs(r,"ei",60),this.hisp=new mr(r,"hisp",F(4,6,-11),4.6),Object.assign(this.hisp,{home:F(4,6,-11),leash:11,spd:4.6,sense:7,st:"idle",tt:0,cd:0}),this.pis=new mr(r,"pistol",F(sr[0],5.6,13.6),3),this.pis.dir.set(-.1,0,1),this.pis.cd=0,this.clean=new mr(r,"clean",Ze(5,30,4.5),2.9),this.clean.dir.set(-.3,0,1).normalize();let a=[{a:"#5b4a3a",b:"#c9b79a",pat:"fleck"},{a:"#3b4038",b:"#7d8a6c",h:1.2},{a:"#7a5a48",b:"#e0cdb4",pat:"streif",h:1.1}];this.snails=[[-28,25,2],[26,12,8],[-6,28,5],[14,6,20],[-14,24,3]].map((o,c)=>new Fc(r,Ze(o[0],o[1],o[2]),et(1.3,1.9),a[c%3])),this.star=new Oc(r,F(-4,6,16)),this.hermits=[new gr(r,F(6,6,22),1.5,{a:"#6b5a48",b:"#a8977c"}),new gr(r,F(-8,6,20),1.1,{a:"#7a3f2a",b:"#e6c7a2",pat:"streif"}),new gr(r,F(26,6,20),1,{a:"#2f2a2a",b:"#6d5f55",pat:"fleck"})],this.shells=[],this.pearls=Tx.map((o,c)=>{let l=Ze(...o,2),h=new Ut(Sx,wx);return h.position.copy(l).addScaledVector(_n(l),.45),h.castShadow=!0,r.add(h),{m:h,i:c,got:!1}}),this.halo=new Ut(new oi(2.6,.05,8,60),new ai({color:new Pt(3,1.5,.5),transparent:!0,opacity:.8})),this.halo.visible=!1,r.add(this.halo),this.npcs=[],this.all=[],this.P=null,this.save=JSON.parse(localStorage.revier||"null")||{best:{},pearls:[],ends:{}},this.pearls.forEach(o=>{o.got=this.save.pearls.includes(o.i),o.m.visible=!o.got})}store(){try{localStorage.revier=JSON.stringify(this.save)}catch{}}freePoint(t,e=30){for(let n=0;n<40;n++){let s=t?F(t.x+et(-e,e),t.y+et(-e,e)*.7,t.z+et(-e,e)):F(et(-30,30),et(9,45),et(-17,26));if(Math.abs(s.x)<31&&s.y>8&&s.y<45&&s.z<27&&s.z>-19&&Pi(s.x,s.y,s.z)>2.4)return s}return F(0,26,20)}perch(t,e){for(let n=0;n<20;n++){let s=Ze(t.x+et(-e,e),t.y+et(0,5),t.z+et(-e,e));if(s.y>7&&Math.abs(s.y-t.y)<e)return s.addScaledVector(_n(s),1)}return this.freePoint(t,e)}spawn(t){for(let s of this.npcs)this.gfx.scene.remove(s.f.g);this.P&&this.gfx.scene.remove(this.P.g),this.id=t;let e=this.P=new ds(this.gfx.scene,t);this.nacre(),e.p.set(-6,27,22),e.dir.set(1,0,-.2).normalize(),Object.assign(e,{hp:5,sta:100,ab:0,appease:0,camo:0,dashT:0,bcd:0,carry:null,lunge:null,boost:0});let n={clownA:{home:F(-11,16,17),r:8,ag:!t.startsWith("clown"),text:"Die Chefin verteidigt ihre Hammerkoralle."},clownB:{home:F(-14,17,18),r:7,ag:!1,text:""},tang:{home:F(1,35,5),r:10,ag:!0,text:"Der Doktor hat dich mit dem Schwanz erwischt."},blenny:{home:F(20,17,10),r:6.5,ag:!0,text:"Der Blenny hat dich gezwickt."}};this.npcs=Object.keys(n).filter(s=>s!==t).map(s=>new Ih(this,s,n[s])),this.all=[e,...this.npcs.map(s=>s.f)],this.aggro=!0}nacre(){if(this.save.pearls.length<this.pearls.length||!this.P)return;let t=this.P.body.material;t.iridescence=1,t.iridescenceIOR=1.9,t.iridescenceThicknessRange=[180,520],t.roughness=.2,t.clearcoat=1,t.metalness=.25}start(t,e=0){this.spawn(t),this.cleanup(),this.idx=e,this.stars=this.save.run?.id===t&&e?this.save.run.stars:[],this.time=e&&this.save.run?.time||0,this.mode="play",this.yaw=-.15,this.pitch=-.05,this.hour=this.hourT=e?ya[e-1].hour+.3:9.6,this.intro=1,this.free(),e||this.ui.toast("Licht an. Such den orangen Ring.",5)}get list(){return ya.map(t=>t.pick?t.pick(this.id):t)}cleanup(){this.ms=null,this.mi=null,this.ring=null,this.aggro=!0,this.bub.rings=[];for(let t of[this.arte,this.pell,this.cope,this.eggs])t.clear();for(let t of this.shells)this.gfx.scene.remove(t.m),t.m.geometry.dispose();this.shells=[];for(let t of this.npcs)t.brain=null,t.mate=!1,t.raid=0,t.ag0!==void 0&&(t.ag=t.ag0,t.r=t.r0,delete t.ag0),t.st!=="wander"&&t.set("wander"),t.cd=5;Object.assign(this.hisp,{home:F(4,6,-11),leash:11,spd:4.6,sense:7,st:"idle",hits:0,calm:0,wt:.6,tg:null}),this.P&&(this.P.carry=null),this.marks=[],this.ui.objective(null),this.ui.timer(null),this.extra&&this.extra.forEach(t=>{this.gfx.scene.remove(t),t.isInstancedMesh?t.dispose():t.geometry?.dispose()}),this.extra=[];for(let t of Object.values(this.reef.corals))this.glow(t.id,1)}glow(t,e){let n=this.reef.corals[t];n.gl=e;for(let s of n.m)s.userData.f0??=s.userData.un.uFl.value,s.userData.un.uFl.value=s.userData.f0*e}free(){this.cleanup(),this.mode="play";let t=this.list;if(this.idx>=t.length)return this.finish();let e=this.next=t[this.idx];this.hourT=Math.max(this.hourT,e.hour-.4),this.marks=[{p:F(...e.at),label:"Start",main:1}],this.ui.objective({title:"N\xE4chster Auftrag",text:e.name,sub:`${this.idx+1} von ${t.length}`})}open(){this.next.prep?.(this),this.mode="card",this.audio.play("ui"),this.ui.brief(this.next,this.idx+1,()=>this.begin())}begin(){this.cleanup(),this.mode="play";let t=this.mi=this.next;this.hourT=t.hour,this.P.hp=5,this.mt=0,this.hits=0,this.ms={},t.start(this,this.ms)}fail(t){if(!this.mi)return;this.audio.play("fail");let e=this.mi;this.mode="card",this.ui.failed(e,t,()=>{this.next=e,this.begin(),this.P.p.set(...e.at),lr(this.P.p,this.P.r),this.P.v.set(0,0,0)},()=>this.free())}win(t,e){let n=this.mi;if(!n)return;t=Zt(Math.round(t),1,3),this.audio.play("win"),this.stars[this.idx]=t,this.idx++,this.save.run={id:this.id,idx:this.idx,stars:this.stars,time:this.time};let s=this.id+":"+n.id;this.save.best[s]=Math.max(this.save.best[s]||0,t),this.store(),this.mode="card",this.bub.emit(this.P.p,40,1.4,.16),this.ui.won(n,t,e,()=>this.free())}finish(){this.mode="end",this.hourT=24,this.save.run=null;let t=this.stars.reduce((n,s)=>n+s,0),e=this.save.ends[this.id]||{stars:0,time:1e9};this.save.ends[this.id]={stars:Math.max(e.stars,t),time:Math.min(e.time,this.time)},this.store(),this.ui.end(t,this.list.length*3,this.time,this.pearls.filter(n=>n.got).length,this.pearls.length)}get hidden(){let t=this.P;return t.camo>0||this.mi?.id==="versteck"&&this.still||this.id.startsWith("clown")&&this.nest&&t.v.length()<9}canAttack(){return this.P.appease<=0&&!this.hidden&&this.inv<=0&&this.mode==="play"}hurt(t,e,n){let s=this.P;if(this.inv>0||this.mode!=="play"||s.dashI>0)return!1;s.hp-=t,this.hits++,this.inv=1.7,this.gfx.hit=1,this.shake=1,this.audio.play("hurt");let r=F().subVectors(s.p,e).normalize();return s.v.addScaledVector(r,26),this.bub.emit(s.p,8,.7),s.carry&&this.dropShell(),n&&this.ui.warn(n,2),this.regen=0,s.hp<=0&&this.ko(),!0}ko(){let t=this.mi;this.mode="ko",this.P.stun=3,this.kt=2.6,this.koM=t,this.ui.fade(!0)}wake(){let t=this.P;t.p.set(...pa),t.v.set(0,0,0),t.dir.set(0,0,1),this.yaw=1.57,this.pitch=0,t.hp=5,t.sta=100,t.stun=0,this.inv=3,this.free(),this.ui.fade(!1),this.ui.toast(this.koM?"Benommen in der H\xF6hle aufgewacht. Der Auftrag beginnt von vorn.":"Benommen in der H\xF6hle aufgewacht.",4.5)}dropShell(){let t=this.P.carry;t&&(this.P.carry=null,t.v=F(0,-2,0),this.audio.play("drop"))}aim(t){let e=this.P,n=e.nose(.42),s=null,r=1e9,a=(o,c,l=0)=>{let h=F().subVectors(o,n),d=Math.max(0,h.length()-l);if(d>t)return;let f=h.normalize().dot(this.look);if(d>1.2&&f<.55)return;let u=d*(2-f);u<r&&(r=u,s={p:o,o:c,l:d})};for(let o of[this.arte,this.pell,this.cope])for(let c of o.items)a(c.p,{food:o,it:c});for(let o of this.npcs)o.st!=="flee"&&a(o.f.p,{npc:o},o.f.r+.6);for(let o of this.shells)o!==e.carry&&a(o.m.position,{shell:o},.8);if(this.mi?.targets)for(let o of this.mi.targets(this,this.ms))a(o.p,{ms:o},o.r||.5);return a(this.hisp.p,{hisp:1},1.4),s}bite(){let t=this.P;if(t.bcd>0||t.stun>0)return;if(t.bcd=.3,t.mouth=1.25,this.audio.play("bite"),t.carry){this.dropShell();return}let e=this.aim(3+t.L*.17+(this.touch?1.2:0));if(!e){t.v.addScaledVector(t.dir,5);return}t.lunge={a:e,t:.24}}chomp(t){let e=this.P,n=t.o;if(n.food){let s=n.food.items.indexOf(n.it);if(s<0||this.mi?.dodge&&this.mi.dodge(this,this.ms,n.it))return;n.food.items.splice(s,1),this.audio.play("eat"),this.puff.burst(n.it.p,5,[.9,.7,.5],1.4,.5),e.sta=Math.min(100,e.sta+6),this.mi?.eat?.(this,this.ms,n.it)}else if(n.npc){let s=n.npc;if(s.mate)return;s.st==="warn"||s.st==="charge"||s.raid||s.brain?(s.flee(e.p,s.raid?7:5),this.audio.play("click"),this.bub.emit(s.f.p,6,.6),this.mi?.bitNpc?.(this,this.ms,s)):this.canAttack()&&s.ag&&(s.set("warn",.6),this.ui.warn("Das war keine gute Idee",1.5))}else n.shell?e.carry||(e.carry=n.shell,this.audio.play("eat"),this.mi?.picked?.(this,this.ms,n.shell)):n.ms?this.mi.bitten?.(this,this.ms,n.ms):n.hisp&&(this.audio.play("click"),e.v.addScaledVector(F().subVectors(e.p,this.hisp.p).normalize(),20))}ability(){let t=this.P;if(t.ab>0||t.stun>0||this.mode!=="play")return;t.ab=t.S.cd,this.audio.play("ability");let e=this.id;if(e==="clownA"){this.bub.emit(t.p,34,1.6,.14),this.shake=.4;for(let n of this.npcs)Ge(n.f.p,t.p,9)&&!n.mate&&(n.f.v.addScaledVector(F().subVectors(n.f.p,t.p).normalize(),30),n.flee(t.p,6),this.mi?.bitNpc?.(this,this.ms,n));Ge(this.hisp.p,t.p,9)&&this.stunHisp(1.6)}else if(e==="clownB"){t.appease=5.5,this.stunHisp(Ge(this.hisp.p,t.p,12)?2.2:0);for(let n of this.npcs)(n.st==="warn"||n.st==="charge")&&n.set("wander");for(let n of this.npcs)n.raid&&Ge(n.f.p,t.p,8)&&(n.flee(t.p,5),this.mi?.bitNpc?.(this,this.ms,n))}else if(e==="tang"){t.boost=1.8,t.yr=14,t.v.addScaledVector(t.dir,24),this.bub.emit(t.p,14,1.2);for(let n of this.npcs)Ge(n.f.p,t.p,6.5)&&(n.stun(3.2),this.mi?.bitNpc?.(this,this.ms,n));Ge(this.hisp.p,t.p,7)&&this.stunHisp(2.4)}else{t.camo=6;for(let n of this.npcs)(n.st==="warn"||n.st==="charge")&&n.set("wander");this.hisp.st==="hunt"&&(this.hisp.st="idle")}}stunHisp(t){t>0&&(this.hisp.st="stun",this.hisp.tt=t,this.hisp.claw=0)}player(t){let e=this.P,n=this.in,s=e.S;this.yaw+=n.yaw,this.pitch=Zt(this.pitch+n.pitch,-1.35,1.35),n.yaw=n.pitch=0;let r=Math.cos(this.pitch),a=this.look=F(Math.cos(this.yaw)*r,Math.sin(this.pitch),Math.sin(this.yaw)*r),o=F().crossVectors(a,Ma).normalize();this.mode!=="play"&&(n.bite=n.ab=n.dash=0);for(let u of["ab","appease","camo","dashT","bcd","boost","dashI"])e[u]=Math.max(0,(e[u]||0)-t);n.bite&&this.bite(),n.ab&&this.ability(),n.bite=n.ab=0;let c=a.clone().multiplyScalar(n.f).addScaledVector(o,n.s*.8).addScaledVector(Ma,n.u*.8),l=Math.min(1,c.length());l>.01&&c.normalize();let h=s.v*(e.carry?.62:1)*(e.boost>0?1.6:1);n.f<0&&(h*=.6),(e.stun>0||this.mode!=="play")&&(h=0),n.dash&&(n.dash=0,e.sta>=26&&e.dashT<=0&&!e.carry&&this.mode==="play"?(e.sta-=26,e.dashT=.42,e.dashI=.22,e.v.addScaledVector(l>.1?c:a,s.v*2.6),this.audio.play("dash"),this.bub.emit(e.nose(-.4),5,.4,.09),this.noise=1):e.sta<26&&this.ui.lowSta()),this.noise=Math.max(0,(this.noise||0)-t*.9),e.sta=Math.min(100,e.sta+t*(l<.1?17:11));let d=e.camo>0||this.id==="blenny"&&l<.05&&Pi(e.p.x,e.p.y,e.p.z)<e.r+.6;if(e.lunge){let u=e.lunge;u.t-=t;let g=F().subVectors(u.a.p,e.nose(.42)),v=g.length();if(e.v.lerp(g.multiplyScalar(1/(v||1)).multiplyScalar(Zt(v*14,6,44)),1-Math.exp(-t*22)),e.face(g,t,14),v<1.15+(u.a.o.npc?u.a.o.npc.f.r:u.a.o.ms?.r||0)||u.t<=0){let m=F().subVectors(u.a.p,e.nose(.42)).length(),p=u.a.o.npc?u.a.o.npc.f.r+1:u.a.o.hisp?2:u.a.o.ms?.r||(u.a.o.shell?.8:0);m<1.7+e.L*.08+p&&this.chomp(u.a),e.lunge=null}}else if(e.v.lerp(c.clone().multiplyScalar(h*l),1-Math.exp(-t*(e.dashT>0?1.6:3.6))),l>.08&&e.stun<=0)e.face(n.f<-.1?a:c.clone().lerp(a,.35).normalize(),t);else if(e.stun<=0){let u=a.clone();u.y*=.5,e.face(u.normalize(),t,s.turn*.55)}Ii(e.p,this.t,vi),this.flowNow=vi.length(),this.still=d&&e.v.length()<2.5,d?e.v.multiplyScalar(Math.exp(-t*7)):e.p.addScaledVector(vi,t*(this.id==="blenny"?.5:.62)),e.carry&&(e.v.y-=t*9),e.p.addScaledVector(e.v,t);let f=lr(e.p,e.r,e.v);if(this.nest=f&&f.soft&&f.kind.includes("hammer")||Object.values(this.reef.corals).some(u=>u.name.includes("ammer")&&Ge(u.p,e.p,5.4)),f&&f.soft&&!this.id.startsWith("clown")&&this.mi?.id!=="code"&&(this.st0=(this.st0||0)+t)>1.3&&(this.st0=0,this.hurt(1,f.p,"Die Koralle nesselt. Nur Clownfische d\xFCrfen hinein.")),(!f||!f.soft)&&(this.st0=0),wh(e.p,this.t)&&this.mode==="play"){let u=wh(e.p,this.t);this.hurt(1,u.p.clone().addScaledVector(u.d,-1),"Von der Str\xF6mungspumpe angesaugt")&&(e.p.copy(u.p).addScaledVector(u.d,4.5),e.v.copy(u.d).multiplyScalar(48))}{let u=e.p.y-hn(e.p.x,e.p.z);u<e.r+1.6&&e.v.length()>e.S.v*.8&&Wt()<t*22&&this.puff.burst(F(e.p.x,e.p.y-u+.15,e.p.z).addScaledVector(e.dir,-e.L*.3),2,[.62,.57,.48],1.6,1.3)}if(e.cam=e.camo>0?1:0,this.inv=Math.max(0,this.inv-t),this.regen=(this.regen||0)+t,this.regen>14&&e.hp<5&&(e.hp++,this.regen=4),e.pose(t),oe.uPlayer.value.copy(e.p),e.carry){let u=e.carry;u.m.position.copy(e.nose(.5)).y-=.5+u.s*.35,u.m.rotation.y+=t*.6}for(let u of this.pearls)if(!u.got&&Ge(u.m.position,e.p,2.3)){u.got=!0,u.m.visible=!1,this.save.pearls.push(u.i),this.store(),this.audio.play("pearl"),this.puff.burst(u.m.position,24,[1.6,1.5,1.8],4,1.1);let g=this.pearls.filter(v=>v.got).length;g===this.pearls.length?(this.nacre(),this.audio.play("win"),this.ui.toast("Alle Perlen gefunden. Deine Schuppen schimmern jetzt wie Perlmutt.",5)):this.ui.toast(`Perle ${g} von ${this.pearls.length}`,2.5),!this.next&&!this.mi&&this.ui.objective({title:"Freies Schwimmen",text:`Perlen ${g}/${this.pearls.length}`})}}hispUpdate(t){let e=this.hisp,n=this.P;e.tt-=t;let s=F().subVectors(n.p,e.p),r=s.length(),a=!this.hidden&&n.appease<=0&&this.mode==="play"&&this.inv<=0&&!e.calm,o=e.claw;if(e.st==="stun")e.claw=Math.max(0,e.claw-t*3),e.move(t,null,0),e.tt<=0&&(e.st="idle");else if(e.st==="wind")e.move(t,n.p,.6),e.claw=Math.min(.5,e.claw+t*.95/(e.wt||.6)*.5),e.open=1,e.tt<=0&&(e.st="strike",e.tt=.16,this.audio.play("click"));else if(e.st==="strike"){if(e.claw=Math.min(1,e.claw+t*5),e.open=Ot(e.open,0,.4),e.tt<=0){let c=e.s*1.12;r<c&&!this.hidden&&this.hurt(1,e.p,"Der Hispidus hat dich gepackt"),this.audio.play("click"),e.st="rec",e.tt=1.25}}else if(e.st==="rec")e.claw=Math.max(0,e.claw-t*1.6),e.move(t,null,0),e.tt<=0&&(e.st="hunt");else{e.claw=Math.max(0,e.claw-t*2);let c=e.sense*(1+(this.noise||0)*.8),l=n.p.distanceTo(e.home)<e.leash;e.st==="idle"?((!e.tg||e.move(t,e.tg,1.5)<1.2)&&(e.tg=yn(e.home.clone().add(F(et(-1,1)*e.leash*.55,et(-2,3),et(-1,1)*e.leash*.55)),e.h)),a&&r<c&&l&&(e.st="hunt",this.audio.play("warn"))):!a||!l||r>c*2.2?(e.st="idle",e.tg=null):(e.move(t,e.goal||n.p,e.spd),r<e.s*1.08&&(e.st="wind",e.tt=e.wt||.6,this.ui.warn("Ausweichen!",.55)))}(e.st==="hunt"||e.st==="wind")&&e.sp>1&&Wt()<t*4.5&&this.audio.play("step",Zt(1-r/26,.05,1)),e.pose(t,n.p)}step(t){this.t+=t;let e=this.P;if(oe.uT.value=this.t,this.hour+=Zt(this.hourT-this.hour,-t*.22,t*.22),this.mode==="play"&&!this.mi&&(this.hourT+=t*.002),!e){this.life(t);return}if(this.mode!=="pause"){this.time=(this.time||0)+(this.mode==="play"?t:0),this.mode==="ko"&&(this.kt-=t,this.kt<=0&&this.wake()),this.player(t);for(let n of this.npcs)n.update(t);this.hispUpdate(t),this.life(t),this.mode==="play"&&(this.mi?(this.mt+=t,this.mi.update(this,this.ms,t)):this.next&&Ge(e.p,F(...this.next.at),3.4)&&this.open());for(let n of this.shells)if(n!==e.carry){n.v||=F(),n.v.y-=t*10,n.v.multiplyScalar(Math.exp(-t*2)),n.m.position.addScaledVector(n.v,t);let s=mi(n.m.position.x,n.m.position.y,n.m.position.z)-n.s*.3;s<0&&(n.m.position.addScaledVector(_n(n.m.position),-s),n.v.multiplyScalar(.4))}}}life(t){for(let[n,s]of this.hermits.entries())this.mi?.id==="umzug"&&n===0||s.wander(t),s.pose(t);this.snails.forEach(n=>n.update(t)),this.star.update(t),this.clean.move(t,null,0),this.clean.pose(t),this.pis.cd=Math.max(0,this.pis.cd-t),this.pis.move(t,null,0),this.pis.claw=Math.max(0,this.pis.claw-t*2),this.pis.pose(t),this.P||(this.hisp.move(t,null,0),this.hisp.pose(t));for(let n of[this.arte,this.pell,this.cope]){for(let s=n.items.length-1;s>=0;s--){let r=n.items[s];r.t+=t,r.cd-=t,Ii(r.p,this.t,vi);let a=n.kind==="pell"?.5:.75,o=F(vi.x*a,vi.y*a-(n.kind==="pell"?4.5:n.kind==="arte"?1.3:0),vi.z*a);n.kind==="cope"&&o.set(o.x*.5+Math.sin(r.t*2+r.a)*.8,o.y*.4+Math.cos(r.t*1.7+r.b)*.8,o.z*.5-1.1),r.v.lerp(o,1-Math.exp(-t*(n.kind==="cope"?2.6:2))),r.p.addScaledVector(r.v,t),lr(r.p,.25,r.v),r.a+=r.w*t*1.4,r.b+=r.w*t}n.draw()}if(Wt()<t*2.2&&this.bub.emit(F(-9+et(-1,1),46,-18),2,.5,.1),Wt()<t*.8){let n=bh(os);this.bub.emit(n.p.clone().addScaledVector(n.d,3),2,.4,.06)}this.bub.update(t,this.t),this.puff.update(t),os.forEach((n,s)=>this.reef.rotors[s].rotation.z+=t*30*Sh(n,this.t));let e=this.ring;this.halo.visible=!!((this.marks[0]?.main||e)&&this.mode==="play"),this.halo.visible&&e?(this.halo.position.copy(e.p),this.halo.quaternion.setFromUnitVectors(F(0,0,1),e.d),this.halo.scale.setScalar(e.r/2.6)):this.halo.visible&&(this.halo.rotation.set(0,0,0),this.halo.position.copy(this.marks[0].p),this.halo.rotation.y=this.t*.7,this.halo.scale.setScalar(1+.06*Math.sin(this.t*3)))}camera(t){let e=this.gfx.cam,n=this.P;if(this.gfx.setHour(Zt(this.hour,0,24)),n){if(this.adp=(this.adp||0)-t,this.adp<=0){this.adp=.2;let v=0;for(let[m,p]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])v+=di(n.p,F(n.p.x+m,n.p.y+22,n.p.z+p),.1)>=1?1:0;this.adT=1+.75*(1-v/5)+(this.hour>20.8?.2:0)}this.ad=Ot(this.ad||1,this.adT||1,1-Math.exp(-t*1.4)),this.gfx.exposure*=this.mode==="title"?1:this.ad}if(this.gfx.hit=Math.max(0,this.gfx.hit-t*1.6),this.shake=Math.max(0,(this.shake||0)-t*2.5),this.mode==="title"){let v=this.t*.06,m=this.show;if(m){let p=innerWidth>innerHeight*1.15,b=p?-2.3:0,M=p?0:-3.6,y=p?19:11.5,R=p?28.6:29.2;m.p.set(3,23,y),m.v.set(5,0,0),m.yr=0;let w=Math.sin(this.t*.25)*.5-.1;m.dir.set(Math.cos(w),.04*Math.sin(this.t*.7),Math.sin(w)).normalize(),e.position.set(3+b*1.05,23.4+M*.5,R),e.lookAt(3+b*1.05,23+M,0),e.fov=50,e.updateProjectionMatrix(),this.gfx.focus=R-y,this.gfx.fisheye=0}else e.position.set(Math.sin(v)*20,26+Math.sin(v*1.7)*6,25),e.lookAt(0,22,0);return}if(!n)return;let s=this.look||n.dir,r=n.v.length();this.fk=Ot(this.fk||0,this.fe?1:0,1-Math.exp(-t*7));let a=(5.6+n.L*1.05)*(innerHeight>innerWidth?1.25:1),o=n.p.clone().addScaledVector(Ma,n.L*.16),c=o.clone().addScaledVector(s,-a).addScaledVector(Ma,2.5);c.x=Zt(c.x,-33.2,33.2),c.z=Zt(c.z,-21.5,29.2),c.y=Zt(c.y,5.9,Fn-.8);let l=di(o,c,.55);this.camd=Ot(this.camd,l,1-Math.exp(-t*(l<this.camd?18:3)));let h=o.clone().lerp(c,Math.max(.12,this.camd));h.y<hn(h.x,h.z)+.7&&(h.y=hn(h.x,h.z)+.7),this.cs||=h.clone(),this.cs.lerp(h,1-Math.exp(-t*14)),Ge(this.cs,h,20)||this.cs.copy(h);let d=n.nose(.46).addScaledVector(n.dir,.35).addScaledVector(Ma,n.L*.05);e.position.lerpVectors(this.cs,d,gt(.15,1,this.fk));let f=o.clone().addScaledVector(s,7).lerp(e.position.clone().addScaledVector(s,10),this.fk);e.up.set(0,1,0),e.lookAt(f);let u=this.shake*.25;u>0&&e.position.add(F(Math.sin(this.t*61)*u,Math.cos(this.t*53)*u,0)),e.rotateZ(Zt(-n.yr*.012,-.08,.08));let g=Ot(58+Zt(r-n.S.v,0,20)*.5,96,this.fk)+(innerHeight>innerWidth?12:0);if(e.fov=Ot(e.fov,g,1-Math.exp(-t*6)),e.updateProjectionMatrix(),this.gfx.fisheye=this.fk*.42,this.intro>0){this.intro=Math.max(0,this.intro-t/3.4);let v=gt(0,1,this.intro),m=F(n.p.x+9*v,24+7*v,28.6);e.position.lerp(m,v),e.lookAt(f.lerp(F(0,18,0),v*.8))}n.visible=this.fk<.6&&(this.camd>.22||e.position.distanceTo(n.p)>n.L*.75),this.gfx.focus=Ot(e.position.distanceTo(n.p),14,this.fk),this.gfx.dofK=Ot(2.2,.7,this.fk)}hud(){let t=this.P;return{hp:t.hp,sta:t.sta,ab:1-t.ab/t.S.cd,hour:this.hour,hidden:this.hidden,flow:this.flowNow||0,danger:Math.max(this.hisp.st==="hunt"||this.hisp.st==="wind"?.8:0,this.npcs.some(e=>e.st==="charge")?.6:0)}}},Sx=new Ae(.42,24,16),wx=Ce(new Ai({color:"#f3ece6",roughness:.18,clearcoat:1,iridescence:1,iridescenceIOR:1.6}),{key:"perle",trans:.5,fluo:.3}),Tx=[[-19.5,9,-4],[22,11,-2.5],[31,7,-14],[-31,7,-17],[0,30,-4],[-30,6,26],[24,21,-3],[6,7,-18],[-22,28,-4],[31,6,25],[-25,15,-3],[13,26,0]];var ba=class{constructor(){this.on=localStorage.revierTon!=="0",this.danger=0,this.hour=10}start(){if(this.x){this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t,n=(m,p)=>{let b=e.createGain();return b.gain.value=m,b.connect(p),b},s=e.createDynamicsCompressor();s.connect(e.destination),this.out=n(this.on?.9:0,s);let r=e.sampleRate*3.2|0,a=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m++){let p=a.getChannelData(m),b=0;for(let M=0;M<r;M++){let y=M/r;b+=(Math.random()*2-1-b)*(.5-.42*y),p[M]=b*Math.pow(1-y,2.6)}}let o=e.createConvolver();o.buffer=a,o.connect(this.out),this.rev=n(.55,o),this.mus=n(.55,this.out),this.mus.connect(this.rev),this.fx=n(.7,this.out),this.fx.connect(n(.35,this.rev));let c=this.nb=e.createBuffer(1,e.sampleRate*4,e.sampleRate),l=c.getChannelData(0),h=0;for(let m=0;m<l.length;m++)h=(h+(Math.random()*2-1)*.03)/1.015,l[m]=h*3.2;let d=e.createBufferSource();d.buffer=c,d.loop=!0;let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=320,this.wet=f,d.connect(f),this.wg=n(.08,this.out),f.connect(this.wg),d.start();let u=e.createOscillator();u.frequency.value=50;let g=e.createOscillator();g.frequency.value=100,g.type="triangle";let v=this.hum=n(.02,this.out);u.connect(v),g.connect(v),u.start(),g.start(),this.next=e.currentTime+.4,this.bar=0}toggle(){return this.on=!this.on,localStorage.revierTon=this.on?"1":"0",this.out&&this.out.gain.setTargetAtTime(this.on?.9:0,this.x.currentTime,.1),this.on}tone(t,e={}){let n=this.x;if(!n)return;let s=e.at||n.currentTime,r=n.createOscillator(),a=n.createGain();r.type=e.type||"sine",r.frequency.setValueAtTime(t,s),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,s+(e.d||.3)),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(e.v??.2,s+(e.a||.005)),a.gain.exponentialRampToValueAtTime(4e-4,s+(e.d||.3)),r.connect(a),a.connect(e.bus||this.fx),r.start(s),r.stop(s+(e.d||.3)+.05)}noise(t={}){let e=this.x;if(!e)return;let n=e.currentTime,s=e.createBufferSource(),r=e.createBiquadFilter(),a=e.createGain();s.buffer=this.nb,r.type=t.type||"bandpass",r.Q.value=t.q||1,r.frequency.setValueAtTime(t.f||800,n),t.to&&r.frequency.exponentialRampToValueAtTime(t.to,n+t.d),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(t.v||.5,n+(t.a||.01)),a.gain.exponentialRampToValueAtTime(5e-4,n+t.d),s.connect(r),r.connect(a),a.connect(this.fx),s.start(n,Math.random()*3),s.stop(n+t.d+.05)}pluck(t,e,n=.12){this.tone(t,{at:e,v:n,d:2.2,bus:this.mus}),this.tone(t*2.01,{at:e,v:n*.35,d:.7,bus:this.mus}),this.tone(t*4.07,{at:e,v:n*.1,d:.18,bus:this.mus})}play(t,e){switch(t){case"bite":this.noise({f:1500,to:500,d:.07,v:.9}),this.tone(210,{to:90,d:.07,v:.22});break;case"eat":this.tone(340+Math.random()*60,{to:620,d:.09,v:.18}),this.noise({f:2200,d:.05,v:.5});break;case"dash":this.noise({f:250,to:1100,d:.32,v:1.3,q:.7});break;case"hurt":this.tone(150,{to:46,d:.35,v:.55,type:"triangle"}),this.noise({f:300,to:90,d:.3,v:1.4});break;case"snap":this.noise({f:3800,to:900,d:.06,v:3.4,q:.5}),this.tone(1300,{to:70,d:.14,v:.7});break;case"click":this.noise({f:3e3,d:.025,v:1.1,q:4});break;case"step":this.noise({f:2400+Math.random()*900,d:.018,v:.7*e,q:5});break;case"ring":this.tone(520+(e||0)*38,{d:.5,v:.16}),this.tone(780+(e||0)*57,{d:.7,v:.1});break;case"note":{let n=[262,311,392,466,587,698,784][e%7];this.tone(n,{d:1.4,v:.28}),this.tone(n*2,{d:.8,v:.1});break}case"win":[523,659,784,1047].forEach((n,s)=>this.pluckFx(n,s*.11));break;case"fail":[330,294,220].forEach((n,s)=>this.pluckFx(n,s*.16));break;case"pearl":[988,1319,1760].forEach((n,s)=>this.pluckFx(n,s*.07));break;case"warn":this.tone(196,{d:.16,v:.22,type:"triangle"}),this.tone(185,{at:this.x&&this.x.currentTime+.12,d:.2,v:.22,type:"triangle"});break;case"ability":this.tone(180,{to:720,d:.35,v:.2}),this.noise({f:400,to:2400,d:.4,v:.7});break;case"drop":this.tone(130,{to:80,d:.12,v:.3});break;case"ui":this.tone(660,{d:.06,v:.06})}}pluckFx(t,e){if(!this.x)return;let n=this.x.currentTime+e;this.tone(t,{at:n,d:.9,v:.17}),this.tone(t*2,{at:n,d:.3,v:.05})}update(t,e){let n=this.x;if(!n)return;let s=n.currentTime;if(this.hum.gain.setTargetAtTime(.008+e.pump*.05,s,.2),this.wg.gain.setTargetAtTime(.075+e.speed*.0045,s,.2),this.wet.frequency.setTargetAtTime(260+e.speed*22,s,.15),Math.random()<t*.7&&this.tone(500+Math.random()*900,{to:1500+Math.random()*900,d:.05+Math.random()*.06,v:.018}),s>this.next-.15){let r=Math.max(s,this.next),a=e.hour,o=a>20.7||a<9,c=a>18.6&&!o,l=o?98:c?110:130.8,h=o?[0,3,5,7,10]:c?[0,3,7,10,14]:[0,2,4,7,9],d=o?[0,-4,-2,0]:c?[0,5,-4,3]:[0,-3,5,7],f=e.danger>.3?3.4:5.2,u=l*Math.pow(2,d[this.bar%4]/12);for(let[v,m]of[[1,.13],[1.5,.07],[2,.05],[o||c?2.378:2.52,.045]])for(let p of[-.6,.7]){let b=n.createOscillator(),M=n.createGain(),y=n.createBiquadFilter();b.type="triangle",b.frequency.value=u*v,b.detune.value=p*7,y.type="lowpass",y.frequency.value=o?420:720,M.gain.setValueAtTime(0,r),M.gain.linearRampToValueAtTime(m,r+f*.4),M.gain.linearRampToValueAtTime(0,r+f*1.35),b.connect(y),y.connect(M),M.connect(this.mus),b.start(r),b.stop(r+f*1.4)}let g=2+Math.random()*4|0;for(let v=0;v<g;v++)this.pluck(l*2*Math.pow(2,(h[Math.random()*h.length|0]+(Math.random()<.35?12:0))/12),r+Math.floor(Math.random()*12)/12*f,.05+Math.random()*.05);if(e.danger>.3)for(let v=0;v<4;v++)this.tone(55,{at:r+v*f/4,to:40,d:.35,v:.32*e.danger});this.next=r+f,this.bar++}}};var Yt=i=>document.getElementById(i),qc=new URLSearchParams(location.search),ef=qc.has("test"),vs=matchMedia("(pointer:coarse)").matches||qc.has("touch");vs&&document.body.classList.add("touch");var Ex='<svg viewBox="0 0 24 24"><path d="M12 1.8l3 6.7 7.3.8-5.4 4.9 1.5 7.2L12 17.7l-6.4 3.7 1.5-7.2L1.7 9.3 9 8.5z"/></svg>',Ax='<svg viewBox="0 0 26 22"><path d="M1.5 11C6 3 14 3 18 9l6-5v14l-6-5c-4 6-12 6-16.5-2z"/></svg>',$d=i=>`<div class="st" aria-label="${i} von 3 Sternen">${[1,2,3].map(t=>`<span class="${t<=i?"on":""}">${Ex}</span>`).join("")}</div>`,_t,le,On,yr=localStorage.revierFisch||"clownA",ps=null,Mr=qc.get("t")||localStorage.revierGrafik||"auto",_r=(i,t)=>{Yt("card").innerHTML=`<div class="card">${i}<div class="btns">${t.map((e,n)=>`<button class="b ${n?"g":""}" data-i="${n}">${e[0]}</button>`).join("")}</div></div>`,Yt("card").hidden=!1,ps=t,document.exitPointerLock?.(),Yt("card").querySelector(".b").focus({preventScroll:!0})},Cx=()=>{Yt("card").hidden=!0,ps=null},br=i=>{let t=ps?.[i];t&&(On.play("ui"),t[2]||Cx(),t[1](),_t.mode==="play"&&zh())};Yt("card").onclick=i=>{let t=i.target.closest("[data-i]");t&&br(+t.dataset.i);let e=i.target.closest("[data-q]");e&&(Rx(e.dataset.q),e.parentNode.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r===e)));let n=i.target.closest("[data-s]");n&&(ms=+n.dataset.s,localStorage.revierMaus=ms,n.parentNode.querySelectorAll("button").forEach(r=>r.setAttribute("aria-pressed",r===n)));let s=i.target.closest("[data-ton]");s&&(s.textContent=On.toggle()?"An":"Aus")};var zh=()=>{if(!vs&&!ef)try{Yt("c").requestPointerLock()?.catch?.(()=>{})}catch{}},Zd,Jd="",xi={objective(i){let t=i?`<div class="t">${i.title}</div><div class="x">${i.text}${i.n!==void 0?` <span class="n">${i.n}/${i.of}</span>`:""}</div>${i.bar!==void 0?`<div class="bar"><i style="width:${(i.bar*100).toFixed(0)}%"></i></div>`:""}${i.sub?`<div class="s">${i.sub}</div>`:""}`:"";t!==Jd&&(Yt("obj").innerHTML=Jd=t)},timer(i){Yt("tim").hidden=i===null,i!==null&&(Yt("tim").textContent=Math.max(0,i).toFixed(i<10?1:0),Yt("tim").classList.toggle("lo",i<5))},toast(i,t=3,e){let n=Yt("msg");n.textContent=i,n.className="sh on"+(e?" w":""),clearTimeout(Zd),Zd=setTimeout(()=>n.classList.remove("on"),t*1e3)},warn(i,t){xi.toast(i,t,1)},lowSta(){Yt("sta").classList.add("low"),setTimeout(()=>Yt("sta").classList.remove("low"),350)},brief(i,t,e){_r(`<div class="k">Auftrag ${t} von 8</div><h2>${i.name}</h2><p>${i.brief}</p><p class="tip">${i.tip}</p>${t===1?nf():""}`,[["Los",e],["Noch umsehen",()=>{_t.mode="play",_t.P.p.addScaledVector(_t.look,-5),_t.P.v.copy(_t.look).multiplyScalar(-14)}]])},won(i,t,e,n){xi.timer(null),_r(`<div class="k">Geschafft</div><h2>${i.name}</h2>${$d(t)}<p>${e}</p>`,[["Weiter",n]])},failed(i,t,e,n){xi.timer(null),_r(`<div class="k">Noch nicht</div><h2>${i.name}</h2><p>${t}</p><p class="tip">${i.tip}</p>`,[["Nochmals",e],["Sp\xE4ter",()=>{_t.next=i,n(),_t.P.p.set(-6,27,22)}]])},end(i,t,e,n,s){_r(`<div class="k">Licht aus</div><h2>Ein ganzer Tag im Riff</h2>${$d(Math.max(1,Math.round(i/t*3)))}<p>${i} von ${t} Sternen in ${Math.floor(e/60)} Minuten ${Math.round(e%60)} Sekunden. ${n} von ${s} Perlen gefunden.</p><p class="tip">Jeder Fisch erlebt den Tag anders.</p>`,[["Anderen Fisch w\xE4hlen",()=>kh()],["Frei weiterschwimmen",()=>{_t.mode="play",_t.idx=0,_t.next=null,_t.marks=[],_t.hourT=13,_t.hour=10,xi.objective({title:"Freies Schwimmen",text:`Perlen ${n}/${s}`})}]])},fade(i){Yt("fade").classList.toggle("on",i)}},nf=()=>vs?'<div class="keys"><b>Links ziehen</b><span>Schwimmen</span><b>Rechts ziehen</b><span>Umsehen</span></div>':'<div class="keys"><b>Maus</b><span>Richtung</span><b>W A S D</b><span>Schwimmen</span><b>Leertaste / C</b><span>Auf / Ab</span><b>Linksklick oder E</b><span>Zubeissen</span><b>Shift</b><span>Sprint</span><b>Rechtsklick oder Q</b><span>F\xE4higkeit</span><b>V / F</b><span>Fischaugen-Sicht / Foto</span></div>';function Aa(){_t.mode==="play"&&(_t.mode="pause",_r(`<h2>Pause</h2>${nf()}<div class="row"><span>Grafik</span><div class="seg">${["auto","ultra","hoch","mittel","tief"].map(i=>`<button data-q="${i}" aria-pressed="${Mr===i}">${i[0].toUpperCase()+i.slice(1)}</button>`).join("")}</div></div><div class="row"><span>${vs?"Umsehen":"Maus"}</span><div class="seg">${[["Langsam",.6],["Normal",1],["Schnell",1.6]].map(([i,t])=>`<button data-s="${t}" aria-pressed="${ms===t}">${i}</button>`).join("")}</div></div><div class="row"><span>Ton</span><div class="seg"><button data-ton aria-pressed="true">${On.on?"An":"Aus"}</button></div></div>`,[["Weiter",()=>{_t.mode="play"}],["Zum Titel",()=>kh()]]))}function Rx(i){Mr=i,localStorage.revierGrafik=i,le.scale=1,le.setTier(i==="auto"?sf():i),Gc=Sa=wa=0,xr=null,Bh=!1}var sf=()=>vs?"mittel":"hoch";function kh(){xi.fade(!1),_t.P&&(_t.cleanup(),_t.P.visible=!1),_t.mode="title",_t.hour=_t.hourT=15,Yt("hud").hidden=!0,Yt("title").hidden=!1,rf();let i=Yt("fs");i.innerHTML=Object.entries(xa).map(([e,n])=>{let s=_t.save.ends[e];return`<button data-f="${e}" aria-pressed="${e===yr}"><b>${n.name}</b><em>${s?`${s.stars}/24 Sterne`:n.art}</em><p><strong>${n.ab}.</strong> ${n.abText}</p></button>`}).join("");let t=_t.save.run;Yt("tb").innerHTML=`<button class="b" id="go">Abtauchen</button>${t?`<button class="b g" id="co">Weiter bei Auftrag ${t.idx+1}</button>`:""}`,Yt("go").onclick=()=>Fh(yr,0),t&&(Yt("co").onclick=()=>Fh(t.id,t.idx))}Yt("fs").onclick=i=>{let t=i.target.closest("[data-f]");t&&(yr=t.dataset.f,localStorage.revierFisch=yr,On.play("ui"),Yt("fs").querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",e===t)),rf())};var Ta={};function rf(){for(let t in Ta)Ta[t].visible=!1;let i=Ta[yr]||=new ds(le.scene,yr);i.visible=!0,_t.show=i,_t.P&&(_t.P.visible=!1),_t.npcs.forEach(t=>t.f.visible=!1)}function Fh(i,t){On.start();for(let e in Ta)Ta[e].visible=!1;Yt("title").hidden=!0,Yt("hud").hidden=!1,Yt("ab").querySelector("b").textContent=xa[i].ab,_t.cs=null,_t.start(i,t),zh()}var ms=+(localStorage.revierMaus||1),Pe={},Ke=()=>_t.in,Ea={KeyW:"f",ArrowUp:"f",KeyS:"b",KeyA:"l",KeyD:"r",Space:"u",KeyC:"d",ControlLeft:"d"};addEventListener("keydown",i=>{if(!(!_t||i.repeat&&!Ea[i.code])){if(ps){i.code==="KeyE"&&br(0),i.code==="Escape"&&_t.mode==="pause"&&br(0);return}Ea[i.code]&&(Pe[Ea[i.code]]=1,i.preventDefault()),i.code==="ArrowLeft"&&(Pe.tl=1),i.code==="ArrowRight"&&(Pe.tr=1),i.code==="ArrowDown"&&(Pe.b=1),_t.mode==="play"&&(i.code==="KeyE"&&(Ke().bite=1),i.code==="KeyQ"&&(Ke().ab=1),i.code.startsWith("Shift")&&(Ke().dash=1),i.code==="KeyV"&&(_t.fe=!_t.fe),(i.code==="KeyP"||i.code==="Escape")&&Aa(),i.code==="KeyF"&&(Vh=1),i.code==="KeyM"&&xi.toast(On.toggle()?"Ton an":"Ton aus",1))}});addEventListener("keyup",i=>{Ea[i.code]&&(Pe[Ea[i.code]]=0),i.code==="ArrowLeft"&&(Pe.tl=0),i.code==="ArrowRight"&&(Pe.tr=0),i.code==="ArrowDown"&&(Pe.b=0)});addEventListener("blur",()=>{for(let i in Pe)Pe[i]=0});var gs=Yt("c"),Mn=null,nn=null,Wc=()=>document.pointerLockElement===gs,Kd=!1;document.addEventListener("pointerlockchange",()=>{Kd&&!Wc()&&_t.mode==="play"&&!ps&&Aa(),Kd=Wc()});document.addEventListener("mousemove",i=>{Wc()&&_t.mode==="play"&&(Ke().yaw+=i.movementX*.0023*ms,Ke().pitch-=i.movementY*.0021*ms)});gs.addEventListener("contextmenu",i=>i.preventDefault());gs.addEventListener("pointerdown",i=>{if(!(!_t||_t.mode!=="play")){if(i.pointerType==="mouse"){if(Wc()){i.button===0&&(Ke().bite=1),i.button===2&&(Ke().ab=1);return}if(zh(),i.button===2){Ke().ab=1;return}Mn={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),m:0},gs.setPointerCapture(i.pointerId);return}i.clientX<innerWidth*.42&&!nn?nn={id:i.pointerId,x:i.clientX,y:i.clientY}:Mn||(Mn={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),m:0})}});gs.addEventListener("pointermove",i=>{if(nn?.id===i.pointerId){let t=(i.clientX-nn.x)/52,e=(i.clientY-nn.y)/52,n=Math.max(1,Math.hypot(t,e));nn.jx=t/n,nn.jy=e/n,Yt("joy").firstChild.style.transform=`translate(${nn.jx*38}px,${nn.jy*38}px)`}else if(Mn?.id===i.pointerId){let t=i.pointerType==="mouse"?.0045:.0072,e=i.clientX-Mn.x,n=i.clientY-Mn.y;Mn.m+=Math.abs(e)+Math.abs(n),Ke().yaw+=e*t*ms,Ke().pitch-=n*t*.8*ms,Mn.x=i.clientX,Mn.y=i.clientY}});var af=i=>{nn?.id===i.pointerId&&(nn=null,Yt("joy").firstChild.style.transform=""),Mn?.id===i.pointerId&&(Mn.m<9&&performance.now()-Mn.t<260&&(Ke().bite=1),Mn=null)};gs.addEventListener("pointerup",af);gs.addEventListener("pointercancel",af);var xs=(i,t,e)=>{let n=Yt(i);if(n.addEventListener("pointerdown",s=>{s.preventDefault(),t()}),e)for(let s of["pointerup","pointercancel","pointerleave"])n.addEventListener(s,e)};xs("t-b",()=>Ke().bite=1);xs("t-d",()=>Ke().dash=1);xs("t-a",()=>Ke().ab=1);xs("t-c",()=>_t.fe=!_t.fe);xs("t-p",Aa);xs("t-u",()=>Pe.u=1,()=>Pe.u=0);xs("t-n",()=>Pe.d=1,()=>Pe.d=0);var Vh=0,jd=[];function Px(i){let t=navigator.getGamepads?.().find?.(a=>a&&a.connected&&a.mapping==="standard");if(!t)return;let e=Ke(),n=a=>Math.abs(a)<.14?0:a,s=a=>t.buttons[a]?.pressed,r=a=>s(a)&&!jd[a];ps?(r(0)&&br(0),r(1)&&ps.length>1&&br(1)):_t.mode==="title"?r(0)&&Yt("go")?.click():(e.f+=-n(t.axes[1]),e.s+=n(t.axes[0]),e.yaw+=n(t.axes[2])*i*2.6,e.pitch-=n(t.axes[3])*i*2,e.u+=(s(5)?1:0)-(s(4)?1:0),(r(0)||r(7))&&(e.bite=1),(r(1)||r(6))&&(e.dash=1),r(2)&&(e.ab=1),r(3)&&(_t.fe=!_t.fe),r(9)&&Aa()),jd=t.buttons.map(a=>a.pressed)}function Ix(){Vh=0,Yt("c").toBlob(i=>{if(!i)return;let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=`revier-${Date.now()}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),xi.toast("Foto gespeichert",1.5)})}function Lx(i){let t=Ke();t.f=(Pe.f?1:0)-(Pe.b?1:0),t.s=(Pe.r?1:0)-(Pe.l?1:0),t.u=(Pe.u?1:0)-(Pe.d?1:0),Pe.tl&&(t.yaw-=i*2),Pe.tr&&(t.yaw+=i*2),nn?.jx!==void 0&&(t.f=-nn.jy,t.s=nn.jx*.45,t.yaw+=nn.jx*i*1.7),Px(i)}var Lh=[];function Dx(){let i=_t.mode==="play"?_t.marks:[];for(;Lh.length<i.length;){let t=document.createElement("div");t.innerHTML='<i></i><span class="sh"></span>',Yt("mks").append(t),Lh.push(t)}Lh.forEach((t,e)=>{let n=i[e];if(t.hidden=!n,!n)return;let s=n.p.clone().project(le.cam),r=innerWidth,a=innerHeight,o=s.z>1,c=s.x*(o?-1:1),l=s.y*(o?-1:1),h=o||Math.abs(c)>.94||Math.abs(l)>.9;if(h&&n.small){t.hidden=!0;return}if(h){let v=Math.max(Math.abs(c)/.86,Math.abs(l)/.6)||1;c/=v,l/=v}t.className=`mk${h?" off":""}${n.small?" small":""}${n.bad?" bad":""}${n.flash?" flash":""}`;let d=(c+1)/2*r,f=(1-l)/2*a;t.style.transform=`translate(${d.toFixed(1)}px,${f.toFixed(1)}px) translate(-50%,-50%)`,t.firstChild.style.transform=h?`rotate(${Math.atan2(-l*a,c*r)*57.3+225}deg)`:"";let u=_t.P?n.p.distanceTo(_t.P.p):0,g=n.label?`${n.label}${n.small?"":` ${u.toFixed(0)} cm`}`:"";t.lastChild.textContent!==g&&(t.lastChild.textContent=g)})}var Qd=-1;function of(){if(!_t.P||Yt("hud").hidden)return;let i=_t.hud();Qd!==i.hp&&(Qd=i.hp,Yt("hp").innerHTML=[0,1,2,3,4].map(n=>`<span class="${n<i.hp?"on":""}">${Ax}</span>`).join("")),Yt("sta").firstChild.style.width=i.sta.toFixed(0)+"%",Yt("abr").style.setProperty("--k",i.ab.toFixed(3)),Yt("t-a").style.setProperty("--k",i.ab.toFixed(3)),Yt("hid").hidden=!i.hidden;let t=Math.floor(i.hour)%24,e=Math.floor(i.hour%1*6)*10;Yt("clk").firstChild.textContent=`${t}:${String(e).padStart(2,"0")}`,Yt("clk").lastChild.textContent=`${_t.pearls.filter(n=>n.got).length}/${_t.pearls.length} Perlen`,Dx()}var Xc=0,Oh=0,Dh=0,Hc=0,Gc=0,Sa=0,wa=0,xr=null,Bh=!1,tf=-99,Uh=["tief","mittel","hoch","ultra"];function Nh(i){let t=(i-Xc)/1e3,e=Math.min(.05,t||.016);if(Xc=i,Lx(e),e>.03?(_t.step(e/2),_t.step(e/2)):_t.step(e),_t.camera(e),_t.show?.visible&&_t.show.pose(e),Math.abs(le.hour-tf)>1.3&&(tf=le.hour,le.capture()),le.render(Oh++),Vh&&Ix(),of(),On.update(e,{hour:_t.hour,pump:Math.min(1,(_t.flowNow||0)/30),speed:_t.P&&_t.mode==="play"?_t.P.v.length():2,danger:_t.P?_t.hud().danger:0}),t<.25&&(Dh+=t,Hc++),Hc>=80){let n=Dh/Hc*1e3;Dh=Hc=0,Oh>160&&!Bh&&(Sa&&(n>Sa*.94?wa++:wa=0),wa>=3&&xr?(Bh=!0,le.scale=xr[1],le.setTier(xr[0])):n>23?(xr=wa&&xr||[le.tier,le.scale],Sa=n,le.scale>.72?le.setScale(le.scale-.14):Mr==="auto"&&Uh.indexOf(le.tier)>0?(le.scale=.9,le.setTier(Uh[Uh.indexOf(le.tier)-1]),Gc++):le.setScale(le.scale-.1)):(Sa=0,n<17.2&&!Gc&&Mr==="auto"&&le.scale>=1&&!vs&&le.tier==="hoch"&&n<9&&(le.setTier("ultra"),Gc=1)))}}(async()=>{On=new ba,le=new Ac(Yt("c"),qc.get("t")||(_h[Mr]?Mr:sf()));let i=await Vd(e=>{Yt("load").querySelector("i").style.width=e*85+"%"});await new Promise(e=>setTimeout(e,30));let t=Hd(le,i);if(_t=new Vc(le,t,xi,On),_t.touch=vs,kh(),le.setHour(15),addEventListener("resize",()=>le.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(Aa(),On.x?.suspend()):On.x?.resume()}),ef){window.RevierAudio=ba,Object.assign(window,{G:_t,gfx:le,V:F,path:Ic,trace:di,solid:Pi,MISSIONS:ya,play:Fh,frame:Nh,hud:of,ui:xi,run:br,card:_r,$:Yt,fr:()=>Oh++,ready:1}),Yt("load").className="off";return}Xc=performance.now(),Nh(Xc+16),Yt("load").className="off",le.R.setAnimationLoop(Nh)})().catch(i=>{console.error(i);let t=/WebGL|context/i.test(String(i));Yt("load").innerHTML=`<div><b>Revier</b><p>${t?"Dein Browser stellt keine 3D-Grafik bereit. Aktiviere die Hardwarebeschleunigung oder nimm einen anderen Browser.":"Das Becken liess sich nicht laden. Lade die Seite neu."}</p></div>`,window.fail=String(i.stack)});})();
