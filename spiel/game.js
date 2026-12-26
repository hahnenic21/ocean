(()=>{var pu=0,El=1,mu=2;var Al=1,bo=2,Gn=3,ei=0,tn=1,be=2,oi=0,zi=1,Zi=2,Cl=3,Rl=4,So=5,kn=100,gu=101,vu=102,xu=103,_u=104,yu=200,na=201,Mu=202,bu=203,$a=204,Za=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Cu=211,Ru=212,Pu=213,Iu=214,wo=0,To=1,Eo=2,ki=3,Ao=4,Co=5,Ro=6,Po=7,Pl=0,Lu=1,Du=2,Dn=0,Uu=1,Nu=2,Fu=3,Ou=4,Bu=5,zu=6,ku=7;var Il=300,Ji=301,Ki=302,Io=303,Lo=304,ia=306,Si=1e3,zn=1001,Ja=1002,rn=1003,Vu=1004;var sa=1005;var an=1006,Do=1007;var ln=1008;var gn=1009,Ll=1010,Dl=1011,Xs=1012,Uo=1013,Wn=1014,Un=1015,ci=1016,No=1017,Fo=1018,qs=1020,Ul=35902,Nl=35899,Fl=1021,Ol=1022,An=1023,Ds=1026,Ys=1027,$s=1028,Oo=1029,Bl=1030,Bo=1031;var zo=1033,ra=33776,aa=33777,oa=33778,ca=33779,ko=35840,Vo=35841,Ho=35842,Go=35843,Wo=36196,Xo=37492,qo=37496,Yo=37808,$o=37809,Zo=37810,Jo=37811,Ko=37812,jo=37813,Qo=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,oc=36492,cc=36494,lc=36495,hc=36283,uc=36284,dc=36285,fc=36286;var Lr=2300,Ka=2301,qa=2302,gl=2400,vl=2401,xl=2402;var Hu=3200,Gu=3201;var zl=0,Wu=1,li="",De="srgb",Vi="srgb-linear",Dr="linear",ue="srgb";var Bi=7680;var _l=519,Xu=512,qu=513,Yu=514,kl=515,$u=516,Zu=517,Ju=518,Ku=519,yl=35044;var Vl="300 es",Ln=2e3,Ur=2001;var ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Cr=Math.PI/180,Hi=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Hl(i,t){return(i%t+t)%t}function lf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function hf(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function uf(i,t,e,n){return Rr(i,t,1-Math.exp(-e*n))}function df(i,t=1){return t-Math.abs(Hl(i,t*2)-t)}function ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function mf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function gf(i,t){return i+Math.random()*(t-i)}function vf(i){return i*(.5-Math.random())}function xf(i){i!==void 0&&(Hh=i);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _f(i){return i*Cr}function yf(i){return i*Hi}function Mf(i){return(i&i-1)===0&&i!==0}function bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Is(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gl={DEG2RAD:Cr,RAD2DEG:Hi,generateUUID:Zs,clamp:te,euclideanModulo:Hl,mapLinear:lf,inverseLerp:hf,lerp:Rr,damp:uf,pingpong:df,smoothstep:ff,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:vf,seededRandom:xf,degToRad:_f,radToDeg:yf,isPowerOfTwo:Mf,ceilPowerOfTwo:bf,floorPowerOfTwo:Sf,setQuaternionFromProperEuler:wf,normalize:je,denormalize:Is},vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==g){let m=1-o,p=c*f+l*u+h*g+d*v,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),w=Math.atan2(T,p*b);m=Math.sin(m*w)/T,o=Math.sin(o*w)/T}let y=o*b;if(c=c*m+f*y,l=l*m+u*y,h=h*m+g*y,d=d*m+v*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=T,l*=T,h*=T,d*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*u-l*f,t[e+1]=c*g+h*f+l*d-o*u,t[e+2]=l*g+h*u+o*f-c*d,t[e+3]=h*g-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wc=new F,Gh=new ve,$t=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],g=n[8],v=s[0],m=s[3],p=s[6],b=s[1],M=s[4],y=s[7],T=s[2],w=s[5],C=s[8];return r[0]=a*v+o*b+c*T,r[3]=a*m+o*M+c*w,r[6]=a*p+o*y+c*C,r[1]=l*v+h*b+d*T,r[4]=l*m+h*M+d*w,r[7]=l*p+h*y+d*C,r[2]=f*v+u*b+g*T,r[5]=f*m+u*M+g*w,r[8]=f*p+u*y+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new $t;function Wl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Us("canvas");return i.style.display="block",i}var Wh={};function Ns(i){i in Wh||(Wh[i]=!0,console.warn(i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let i={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ns("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vi]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),i}var ie=Tf();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Us("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Us("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ef=0,Fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Af=0,Yc=new F,qe=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=an,a=ln,o=An,c=gn,l=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Zs(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Il;qe.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(u+1)/2,T=(p+1)/2,w=(h+f)/4,C=(d+v)/4,R=(g+m)/4;return M>y&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=C/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=R/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(f-h)/b,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Os=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Mr),Ta.subVectors(this.max,Mr),xs.subVectors(t.a,Mr),_s.subVectors(t.b,Mr),ys.subVectors(t.c,Mr),gi.subVectors(_s,xs),vi.subVectors(ys,_s),Ui.subVectors(xs,ys);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ui.z,Ui.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ui.z,0,-Ui.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ui.y,Ui.x,0];return!$c(e,xs,_s,ys,Ta)||(e=[1,0,0,0,1,0,0,0,1],!$c(e,xs,_s,ys,Ta))?!1:(Ea.crossVectors(gi,vi),e=[Ea.x,Ea.y,Ea.z],$c(e,xs,_s,ys,Ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,wa=new Vn,xs=new F,_s=new F,ys=new F,gi=new F,vi=new F,Ui=new F,Mr=new F,Ta=new F,Ea=new F,Ni=new F;function $c(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);let o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Cf=new Vn,br=new F,Zc=new F,ii=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(Zc)),this.expandByPoint(br.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jn=new F,Jc=new F,Aa=new F,xi=new F,Kc=new F,Ca=new F,jc=new F,Fr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Aa),o=xi.dot(this.direction),c=-xi.dot(Aa),l=xi.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jc).addScaledVector(Aa,f),u}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){Kc.subVectors(e,t),Ca.subVectors(n,t),jc.crossVectors(Kc,Ca);let a=this.direction.dot(jc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);let c=o*this.direction.dot(Ca.crossVectors(xi,Ca));if(c<0)return null;let l=o*this.direction.dot(Kc.cross(xi));if(l<0||c+l>a)return null;let h=-o*xi.dot(jc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xt=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,u=c*d,g=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=c*h,e[4]=g*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,u=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Pf)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),_i.crossVectors(n,fn),_i.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),_i.crossVectors(n,fn)),_i.normalize(),Ra.crossVectors(fn,_i),s[0]=_i.x,s[4]=Ra.x,s[8]=fn.x,s[1]=_i.y,s[5]=Ra.y,s[9]=fn.y,s[2]=_i.z,s[6]=Ra.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],g=n[2],v=n[6],m=n[10],p=n[14],b=n[3],M=n[7],y=n[11],T=n[15],w=s[0],C=s[4],R=s[8],x=s[12],_=s[1],A=s[5],I=s[9],L=s[13],D=s[2],O=s[6],N=s[10],W=s[14],z=s[3],$=s[7],K=s[11],et=s[15];return r[0]=a*w+o*_+c*D+l*z,r[4]=a*C+o*A+c*O+l*$,r[8]=a*R+o*I+c*N+l*K,r[12]=a*x+o*L+c*W+l*et,r[1]=h*w+d*_+f*D+u*z,r[5]=h*C+d*A+f*O+u*$,r[9]=h*R+d*I+f*N+u*K,r[13]=h*x+d*L+f*W+u*et,r[2]=g*w+v*_+m*D+p*z,r[6]=g*C+v*A+m*O+p*$,r[10]=g*R+v*I+m*N+p*K,r[14]=g*x+v*L+m*W+p*et,r[3]=b*w+M*_+y*D+T*z,r[7]=b*C+M*A+y*O+T*$,r[11]=b*R+M*I+y*N+T*K,r[15]=b*x+M*L+y*W+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+v*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=d*m*l-v*f*l+v*c*u-o*m*u-d*c*p+o*f*p,M=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,y=h*v*l-g*d*l+g*o*u-a*v*u-h*o*p+a*d*p,T=g*d*c-h*v*c-g*o*f+a*v*f+h*o*m-a*d*m,w=e*b+n*M+s*y+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=b*C,t[1]=(v*f*r-d*m*r-v*s*u+n*m*u+d*s*p-n*f*p)*C,t[2]=(o*m*r-v*c*r+v*s*l-n*m*l-o*s*p+n*c*p)*C,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*C,t[4]=M*C,t[5]=(h*m*r-g*f*r+g*s*u-e*m*u-h*s*p+e*f*p)*C,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*C,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*C,t[8]=y*C,t[9]=(g*d*r-h*v*r-g*n*u+e*v*u+h*n*p-e*d*p)*C,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*C,t[12]=T*C,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*C,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*m-e*o*m)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,b=c*l,M=c*h,y=c*d,T=n.x,w=n.y,C=n.z;return s[0]=(1-(v+p))*T,s[1]=(u+y)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(u-y)*w,s[5]=(1-(f+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+M)*C,s[9]=(m-b)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),a=Ms.set(s[4],s[5],s[6]).length(),o=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);let l=1/r,h=1/a,d=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Ln)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Ln)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new F,Pn=new Xt,Rf=new F(0,0,0),Pf=new F(1,1,1),_i=new F,Ra=new F,fn=new F,Yh=new Xt,$h=new ve,Ve=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,Zh=new F,bs=new ve,Kn=new Xt,Pa=new F,Sr=new F,Lf=new F,Df=new ve,Jh=new F(1,0,0),Kh=new F(0,1,0),jh=new F(0,0,1),Qh={type:"added"},Uf={type:"removed"},Ss={type:"childadded",child:null},Qc={type:"childremoved",child:null},Ne=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ve,n=new ve,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new $t}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Jh,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(jh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jh,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Sr,Pa,this.up):Kn.lookAt(Pa,Sr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(Kn),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qh),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,Lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new F(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new F,jn=new F,tl=new F,Qn=new F,ws=new F,Ts=new F,tu=new F,el=new F,nl=new F,il=new F,sl=new he,rl=new he,al=new he,bi=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),jn.subVectors(n,e),tl.subVectors(t,e);let a=In.dot(In),o=In.dot(jn),c=In.dot(tl),l=jn.dot(jn),h=jn.dot(tl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),jn.subVectors(t,e),In.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),In.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Ts.subVectors(r,n),el.subVectors(t,n);let c=ws.dot(el),l=Ts.dot(el);if(c<=0&&l<=0)return e.copy(n);nl.subVectors(t,s);let h=ws.dot(nl),d=Ts.dot(nl);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ws,a);il.subVectors(t,r);let u=ws.dot(il),g=Ts.dot(il);if(g>=0&&u<=g)return e.copy(r);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ts,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return tu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(tu,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ws,a).addScaledVector(Ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Hl(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=td[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ie.workingToColorSpace(Xe.copy(this),t),Math.round(te(Xe.r*255,0,255))*65536+Math.round(te(Xe.g*255,0,255))*256+Math.round(te(Xe.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=De){ie.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Ia);let n=Rr(yi.h,Ia.h,e),s=Rr(yi.s,Ia.s,e),r=Rr(yi.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new It;It.NAMES=td;var Nf=0,si=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=zi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Za,this.blendEquation=kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Za&&(n.blendDst=this.blendDst),this.blendEquation!==kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ri=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new F,La=new vt,Ff=0,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Is(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Is(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Is(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Is(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Is(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yl&&(t.usage=this.usage),t}};var Br=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Of=0,Sn=new Xt,cl=new Ne,Es=new F,pn=new Vn,wr=new Vn,ke=new F,xe=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wr.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(pn.min,wr.min),pn.expandByPoint(ke),ke.addVectors(pn.max,wr.max),pn.expandByPoint(ke)):(pn.expandByPoint(wr.min),pn.expandByPoint(wr.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ke.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(t,l),ke.add(Es)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new F,c[R]=new F;let l=new F,h=new F,d=new F,f=new vt,u=new vt,g=new vt,v=new F,m=new F;function p(R,x,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,_),f.fromBufferAttribute(r,R),u.fromBufferAttribute(r,x),g.fromBufferAttribute(r,_),h.sub(l),d.sub(l),u.sub(f),g.sub(f);let A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(A),m.copy(d).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),o[R].add(v),o[x].add(v),o[_].add(v),c[R].add(m),c[x].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,x=b.length;R<x;++R){let _=b[R],A=_.start,I=_.count;for(let L=A,D=A+I;L<D;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new F,y=new F,T=new F,w=new F;function C(R){T.fromBufferAttribute(s,R),w.copy(T);let x=o[R];M.copy(x),M.sub(T.multiplyScalar(T.dot(x))).normalize(),y.crossVectors(w,x);let A=y.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,x=b.length;R<x;++R){let _=b[R],A=_.start,I=_.count;for(let L=A,D=A+I;L<D;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,c=new F,l=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new Me(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eu=new Xt,Fi=new Fr,Da=new ii,nu=new F,Ua=new F,Na=new F,Fa=new F,ll=new F,Oa=new F,iu=new F,Ba=new F,Ft=class extends Ne{constructor(t=new xe,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ll.fromBufferAttribute(d,t),a?Oa.addScaledVector(ll,h):Oa.addScaledVector(ll.sub(e),h))}e.add(Oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Da.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Da,nu)===null||Fi.origin.distanceToSquared(nu)>(t.far-t.near)**2))&&(eu.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(eu),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=b,T=M;y<T;y+=3){let w=o.getX(y),C=o.getX(y+1),R=o.getX(y+2);s=za(this,p,t,n,l,h,d,w,C,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let b=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=za(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],b=Math.max(m.start,u.start),M=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=b,T=M;y<T;y+=3){let w=y,C=y+1,R=y+2;s=za(this,p,t,n,l,h,d,w,C,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let b=m,M=m+1,y=m+2;s=za(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bf(i,t,e,n,s,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ei,o),c===null)return null;Ba.copy(o),Ba.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ba);return l<e.near||l>e.far?null:{distance:l,point:Ba.clone(),object:i}}function za(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ua),i.getVertexPosition(c,Na),i.getVertexPosition(l,Fa);let h=Bf(i,t,e,n,Ua,Na,Fa,iu);if(h){let d=new F;bi.getBarycoord(iu,Ua,Na,Fa,d),s&&(h.uv=bi.getInterpolatedAttribute(s,o,c,l,d,new vt)),r&&(h.uv1=bi.getInterpolatedAttribute(r,o,c,l,d,new vt)),a&&(h.normal=bi.getInterpolatedAttribute(a,o,c,l,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new F,materialIndex:0};bi.getNormal(Ua,Na,Fa,f.normal),h.face=f,h.barycoord=d}return h}var Tn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(d,2));function g(v,m,p,b,M,y,T,w,C,R,x){let _=y/C,A=T/R,I=y/2,L=T/2,D=w/2,O=C+1,N=R+1,W=0,z=0,$=new F;for(let K=0;K<N;K++){let et=K*A-L;for(let ct=0;ct<O;ct++){let ht=ct*_-I;$[v]=ht*b,$[m]=et*M,$[p]=D,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(ct/C),d.push(1-K/R),W+=1}}for(let K=0;K<R;K++)for(let et=0;et<C;et++){let ct=f+et+O*K,ht=f+et+O*(K+1),bt=f+(et+1)+O*(K+1),Ot=f+(et+1)+O*K;c.push(ct,ht,Ot),c.push(ht,bt,Ot),z+=6}o.addGroup(u,z,x),u+=z,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ji(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var ed={clone:ji,merge:Ye},kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},kr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new F,su=new vt,ru=new vt,Ue=class extends kr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,su,ru),e.subVectors(ru,su)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,Bs=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Ue(As,Cs,t,e);r.layers=this.layers,this.add(r);let a=new Ue(As,Cs,t,e);a.layers=this.layers,this.add(a);let o=new Ue(As,Cs,t,e);o.layers=this.layers,this.add(o);let c=new Ue(As,Cs,t,e);c.layers=this.layers,this.add(c);let l=new Ue(As,Cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vr=class extends qe{constructor(t=[],e=Ji,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gi=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:oi});r.uniforms.tEquirect.value=e;let a=new Ft(s,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=an),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},He=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hf={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ks=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Vs=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=rn,h=rn,d,f){super(null,a,o,c,l,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Xt,au=new Xt,ka=[],ou=new Vn,Gf=new Xt,Tr=new Ft,Er=new ii,on=class extends Ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ou.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),Er.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),au.multiplyMatrices(n,Rs),Tr.matrixWorld=au,Tr.raycast(t,ka);for(let a=0,o=ka.length;a<o;a++){let c=ka[a];c.instanceId=r,c.object=this,e.push(c)}ka.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,$s,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hl=new F,Wf=new F,Xf=new $t,Bn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hl.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new ii,qf=new vt(.5,.5),Va=new F,Hs=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],b=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,u-h,p-g,T-b).normalize(),s[1].setComponents(l+a,u+h,p+g,T+b).normalize(),s[2].setComponents(l+o,u+d,p+v,T+M).normalize(),s[3].setComponents(l-o,u-d,p-v,T-M).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,u-f,p-m,T-y).normalize();else if(s[4].setComponents(l-c,u-f,p-m,T-y).normalize(),e===Ln)s[5].setComponents(l+c,u+f,p+m,T+y).normalize();else if(e===Ur)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);let e=qf.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Va.x=s.normal.x>0?t.max.x:t.min.x,Va.y=s.normal.y>0?t.max.y:t.min.y,Va.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var to=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cu=new Xt,Ml=new Fr,Ha=new ii,Ga=new F,Wi=class extends Ne{constructor(t=new xe,e=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,t.ray.intersectsSphere(Ha)===!1)return;cu.copy(s).invert(),Ml.copy(t.ray).applyMatrix4(cu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let m=l.getX(g);Ga.fromBufferAttribute(d,m),lu(Ga,m,c,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)Ga.fromBufferAttribute(d,g),lu(Ga,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lu(i,t,e,n,s,r,a){let o=Ml.distanceSqToPoint(i);if(o<e){let c=new F;Ml.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends qe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends qe{constructor(t,e,n=Wn,s,r,a,o=rn,c=rn,l,h=Ds,d=1){if(h!==Ds&&h!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wr=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Hn=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],m=n/2,p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function b(){let y=new F,T=new F,w=0,C=(e-t)/n;for(let R=0;R<=r;R++){let x=[],_=R/r,A=_*(e-t)+t;for(let I=0;I<=s;I++){let L=I/s,D=L*c+o,O=Math.sin(D),N=Math.cos(D);T.x=A*O,T.y=-_*n+m,T.z=A*N,d.push(T.x,T.y,T.z),y.set(O,C,N).normalize(),f.push(y.x,y.y,y.z),u.push(L,1-_),x.push(g++)}v.push(x)}for(let R=0;R<s;R++)for(let x=0;x<r;x++){let _=v[x][R],A=v[x+1][R],I=v[x+1][R+1],L=v[x][R+1];(t>0||x!==0)&&(h.push(_,A,L),w+=3),(e>0||x!==r-1)&&(h.push(A,I,L),w+=3)}l.addGroup(p,w,0),p+=w}function M(y){let T=g,w=new vt,C=new F,R=0,x=y===!0?t:e,_=y===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*_,0),f.push(0,_,0),u.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let D=I/s*c+o,O=Math.cos(D),N=Math.sin(D);C.x=x*N,C.y=m*_,C.z=x*O,d.push(C.x,C.y,C.z),f.push(0,_,0),w.x=O*.5+.5,w.y=N*.5*_+.5,u.push(w.x,w.y),g++}for(let I=0;I<s;I++){let L=T+I,D=A+I;y===!0?h.push(D,D+1,L):h.push(D+1,D,L),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var eo=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new F,y=new F,T=new F;for(let w=0;w<e.length;w+=3)u(e[w+0],M),u(e[w+1],y),u(e[w+2],T),c(M,y,T,b)}function c(b,M,y,T){let w=T+1,C=[];for(let R=0;R<=w;R++){C[R]=[];let x=b.clone().lerp(y,R/w),_=M.clone().lerp(y,R/w),A=w-R;for(let I=0;I<=A;I++)I===0&&R===w?C[R][I]=x:C[R][I]=x.clone().lerp(_,I/A)}for(let R=0;R<w;R++)for(let x=0;x<2*(w-R)-1;x++){let _=Math.floor(x/2);x%2===0?(f(C[R][_+1]),f(C[R+1][_]),f(C[R][_])):(f(C[R][_+1]),f(C[R+1][_+1]),f(C[R+1][_]))}}function l(b){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new F;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(y,1-T)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],y=a[b+2],T=a[b+4],w=Math.max(M,y,T),C=Math.min(M,y,T);w>.9&&C<.1&&(M<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let b=new F,M=new F,y=new F,T=new F,w=new vt,C=new vt,R=new vt;for(let x=0,_=0;x<r.length;x+=9,_+=6){b.set(r[x+0],r[x+1],r[x+2]),M.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),w.set(a[_+0],a[_+1]),C.set(a[_+2],a[_+3]),R.set(a[_+4],a[_+5]),T.copy(b).add(M).add(y).divideScalar(3);let A=m(T);v(w,_+0,b,A),v(C,_+2,M,A),v(R,_+4,y,A)}}function v(b,M,y,T){T<0&&b.x===1&&(a[M]=b.x-1),y.x===0&&y.z===0&&(a[M]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new vt:new F);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,c=new Xt;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(te(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(te(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},no=class extends Xr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Wa=new F,ul=new ql,dl=new ql,fl=new ql,Gs=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Wa.subVectors(s[0],s[1]).add(s[0]),l=Wa);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Wa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ul.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,v,m),dl.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,v,m),fl.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ul.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),dl.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),fl.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(ul.calc(c),dl.calc(c),fl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Yf(i,t){let e=1-i;return e*e*t}function $f(i,t){return 2*(1-i)*i*t}function Zf(i,t){return i*i*t}function Pr(i,t,e,n){return Yf(i,t)+$f(i,e)+Zf(i,n)}function Jf(i,t){let e=1-i;return e*e*e*t}function Kf(i,t){let e=1-i;return 3*e*e*i*t}function jf(i,t){return 3*(1-i)*i*i*t}function Qf(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return Jf(i,t)+Kf(i,e)+jf(i,n)+Qf(i,s)}var io=class extends En{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends En{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,s.x,r.x,a.x,o.x),Ir(t,s.y,r.y,a.y,o.y),Ir(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ro=class extends En{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends En{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oo=class extends En{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,s.x,r.x,a.x),Pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends En{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,s.x,r.x,a.x),Pr(t,s.y,r.y,a.y),Pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(hu(o,c.x,l.x,h.x,d.x),hu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},tp=Object.freeze({__proto__:null,ArcCurve:no,CatmullRomCurve3:Gs,CubicBezierCurve:io,CubicBezierCurve3:so,EllipseCurve:Xr,LineCurve:ro,LineCurve3:ao,QuadraticBezierCurve:oo,QuadraticBezierCurve3:qr,SplineCurve:co});var Yr=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qe=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let b=p*f-a;for(let M=0;M<l;M++){let y=M*d-r;g.push(y,-b,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let M=b+l*p,y=b+l*(p+1),T=b+1+l*(p+1),w=b+1+l*p;u.push(M,y,w),u.push(y,T,w)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fe=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new F,f=new F,u=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let w=T/e;d.x=-t*Math.cos(s+w*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+w*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(w+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],y=h[p][b],T=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&u.push(M,y,w),(p!==n-1||c<Math.PI)&&u.push(y,T,w)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ai=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new F,d=new F,f=new F;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){let v=g/s*r,m=u/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){let v=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,b=(s+1)*u+g;a.push(v,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $r=class i extends xe{constructor(t=new qr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,c=new F,l=new vt,h=new F,d=[],f=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Jt(d,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(u,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let y=a.normals[M],T=a.binormals[M];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,R=Math.sin(C),x=-Math.cos(C);c.x=x*y.x+R*T.x,c.y=x*y.y+R*T.y,c.z=x*y.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),w=(s+1)*M+(y-1),C=(s+1)*M+y,R=(s+1)*(M-1)+y;g.push(T,w,R),g.push(w,C,R)}}function b(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)l.x=M/e,l.y=y/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cn=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wi=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var lo=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ho=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xa(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},uo=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gl,endingEnd:gl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vl:r=t,o=2*e-n;break;case xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vl:a=t,c=2*n-e;break;case xl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,b=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,M=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+b*a[l+T]+M*a[c+T]+y*a[d+T];return r}},fo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},po=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xa(e,this.TimeBufferType),this.values=Xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xa(t.times,Array),values:Xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ep(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ka;var Ti=class extends mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Lr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="number";var vo=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ve.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zr=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends mn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Lr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="vector";var Ya={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_o=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nd=new _o,Ws=class{constructor(t){this.manager=t!==void 0?t:nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=new WeakMap,yo=class extends Ws{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ya.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ps.get(a);d===void 0&&(d=[],Ps.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Us("img");function c(){h(),e&&e(this);let d=Ps.get(this)||[];for(let f=0;f<d.length;f++){let u=d[f];u.onLoad&&u.onLoad(this)}Ps.delete(this),r.manager.itemEnd(t)}function l(d){h(),s&&s(d),Ya.remove(`image:${t}`);let f=Ps.get(this)||[];for(let u=0;u<f.length;u++){let g=f[u];g.onError&&g.onError(d)}Ps.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ya.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}};var Jr=class extends Ws{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new yo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Yi=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Kr=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pl=new Xt,uu=new F,du=new F,jr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(uu),du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(du),e.updateMatrixWorld(),pl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=class extends jr{constructor(){super(new Ue(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Hi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Qr=class extends Yi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},fu=new Xt,Ar=new F,ml=new F,Sl=class extends jr{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ar),ml.copy(n.position),ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ml),n.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,n.coordinateSystem,n.reversedDepth)}},ta=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$i=class extends kr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wl=class extends jr{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mo=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Yl="\\[\\]\\.:\\/",np=new RegExp("["+Yl+"]","g"),$l="[^"+Yl+"]",ip="[^"+Yl.replace("\\.","")+"]",sp=/((?:WC+[\/:])*)/.source.replace("WC",$l),rp=/(WCOD+)?/.source.replace("WCOD",ip),ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),cp=new RegExp("^"+sp+rp+ap+op+"$"),lp=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(np,"")}static parseTrackName(t){let e=cp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Tl;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);function Zl(i,t,e,n){let s=hp(n);switch(e){case Fl:return i*t;case $s:return i*t/s.components*s.byteLength;case Oo:return i*t/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Bo:return i*t*2/s.components*s.byteLength;case Ol:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case zo:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Go:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hp(i){switch(i){case gn:case Ll:return{byteLength:1,components:1};case Xs:case Dl:case ci:return{byteLength:2,components:1};case No:case Fo:return{byteLength:2,components:4};case Wn:case Uo:case Un:return{byteLength:4,components:1};case Ul:case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ed(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],v=d[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,dm=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:fp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:vp,alphatest_pars_fragment:xp,aomap_fragment:_p,aomap_pars_fragment:yp,batching_pars_vertex:Mp,batching_vertex:bp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Tp,iridescence_fragment:Ep,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Np,common:Fp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:zp,displacementmap_vertex:kp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Hp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:rm,envmap_vertex:Zp,fog_vertex:Jp,fog_pars_vertex:Kp,fog_fragment:jp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:xm,map_fragment:_m,map_pars_fragment:ym,map_particle_fragment:Mm,map_particle_pars_fragment:bm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Cm,morphtarget_vertex:Rm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:km,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:dg,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:vg,depth_vert:xg,depth_frag:_g,distanceRGBA_vert:yg,distanceRGBA_frag:Mg,equirect_vert:bg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:kg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:Xg},ft={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xn={basic:{uniforms:Ye([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Ye([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Ye([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Ye([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Ye([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new It(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Ye([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Ye([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Ye([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Ye([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Ye([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Ye([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:Ye([ft.common,ft.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:Ye([ft.lights,ft.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Xn.physical={uniforms:Ye([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var pc={r:0,b:0,g:0},Qi=new Ve,qg=new Xt;function Yg(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function v(M){let y=!1,T=g(M);T===null?p(o,c):T&&T.isColor&&(p(T,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===ia)?(h===void 0&&(h=new Ft(new Tn(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:ji(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Qi)),h.material.toneMapped=ie.getTransfer(T.colorSpace)!==ue,(d!==T||f!==T.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=T,f=T.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ft(new Qe(2,2),new Pe({name:"BackgroundMaterial",uniforms:ji(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,y){M.getRGB(pc,Xl(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:m,dispose:b}}function $g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(_,A,I,L,D){let O=!1,N=d(L,I,A);r!==N&&(r=N,l(r.object)),O=u(_,L,I,D),O&&g(_,L,I,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(_,A,I,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,A,I){let L=I.wireframe===!0,D=n[_.id];D===void 0&&(D={},n[_.id]=D);let O=D[A.id];O===void 0&&(O={},D[A.id]=O);let N=O[L];return N===void 0&&(N=f(c()),O[L]=N),N}function f(_){let A=[],I=[],L=[];for(let D=0;D<e;D++)A[D]=0,I[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:L,object:_,attributes:{},index:null}}function u(_,A,I,L){let D=r.attributes,O=A.attributes,N=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let K=D[z],et=O[z];if(et===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),K===void 0||K.attribute!==et||et&&K.data!==et.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(_,A,I,L){let D={},O=A.attributes,N=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let K=O[z];K===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(K=_.instanceColor));let et={};et.attribute=K,K&&K.data&&(et.data=K.data),D[z]=et,N++}r.attributes=D,r.attributesNum=N,r.index=L}function v(){let _=r.newAttributes;for(let A=0,I=_.length;A<I;A++)_[A]=0}function m(_){p(_,0)}function p(_,A){let I=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;I[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),D[_]!==A&&(i.vertexAttribDivisor(_,A),D[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let I=0,L=A.length;I<L;I++)A[I]!==_[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function M(_,A,I,L,D,O,N){N===!0?i.vertexAttribIPointer(_,A,I,D,O):i.vertexAttribPointer(_,A,I,L,D,O)}function y(_,A,I,L){v();let D=L.attributes,O=I.getAttributes(),N=A.defaultAttributeValues;for(let W in O){let z=O[W];if(z.location>=0){let $=D[W];if($===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){let K=$.normalized,et=$.itemSize,ct=t.get($);if(ct===void 0)continue;let ht=ct.buffer,bt=ct.type,Ot=ct.bytesPerElement,Y=bt===i.INT||bt===i.UNSIGNED_INT||$.gpuType===Uo;if($.isInterleavedBufferAttribute){let j=$.data,it=j.stride,Et=$.offset;if(j.isInstancedInterleavedBuffer){for(let dt=0;dt<z.locationSize;dt++)p(z.location+dt,j.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let dt=0;dt<z.locationSize;dt++)M(z.location+dt,et/z.locationSize,bt,K,it*Ot,(Et+et/z.locationSize*dt)*Ot,Y)}else{if($.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,$.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let j=0;j<z.locationSize;j++)M(z.location+j,et/z.locationSize,bt,K,et*Ot,et/z.locationSize*j*Ot,Y)}}else if(N!==void 0){let K=N[W];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(z.location,K);break;case 3:i.vertexAttrib3fv(z.location,K);break;case 4:i.vertexAttrib4fv(z.location,K);break;default:i.vertexAttrib1fv(z.location,K)}}}}b()}function T(){R();for(let _ in n){let A=n[_];for(let I in A){let L=A[I];for(let D in L)h(L[D].object),delete L[D];delete A[I]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let A=n[_.id];for(let I in A){let L=A[I];for(let D in L)h(L[D].object),delete L[D];delete A[I]}delete n[_.id]}function C(_){for(let A in n){let I=n[A];if(I[_.id]===void 0)continue;let L=I[_.id];for(let D in L)h(L[D].object),delete L[D];delete I[_.id]}}function R(){x(),a=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Zg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let g=0;g<d;g++)u+=h[g];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==An&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Un&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,y=p.clippingState||null;c.value=y,y=h(g,f,M,u);for(let T=0;T!==M;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=u+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,y=u;M!==v;++M,y+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function jg(i){let t=new WeakMap;function e(a,o){return o===Io?a.mapping=Ji:o===Lo&&(a.mapping=Ki),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Io||o===Lo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Gi(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ks=4,id=[.125,.215,.35,.446,.526,.582],ns=20,Jl=new $i,sd=new It,Kl=null,jl=0,Ql=0,th=!1,es=(1+Math.sqrt(5))/2,Js=1/es,rd=[new F(-es,Js,0),new F(es,Js,0),new F(-Js,0,es),new F(Js,0,es),new F(0,es,-Js),new F(0,es,Js),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Qg=new F,Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qg}=r;Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Kl,jl,Ql),this._renderer.xr.enabled=th,t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Ql=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ci,format:An,colorSpace:Vi,depthBuffer:!1},s=ad(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t0(r)),this._blurMaterial=e0(r,t,e)}return s}_compileMaterial(t){let e=new Ft(this._lodPlanes[0],t);this._renderer.compile(e,Jl)}_sceneToCubeUV(t,e,n,s,r){let c=new Ue(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(sd),d.toneMapping=Dn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new ri({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new Ft(new Tn,v),p=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(sd),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):y===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let T=this._cubeSize;mc(s,y*T,M>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ji||t.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;mc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Jl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rd[(s-r-1)%rd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ft(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ns-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],b=0;for(let C=0;C<ns;++C){let R=C/v,x=Math.exp(-R*R/2);p.push(x),C===0?b+=x:C<m&&(b+=2*x)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let y=this._sizeLods[s],T=3*y*(s>M-Ks?s-M+Ks:0),w=4*(this._cubeSize-y);mc(e,T,w,3*y,2*y),c.setRenderTarget(e),c.render(d,Jl)}};function t0(i){let t=[],e=[],n=[],s=i,r=i-Ks+1+id.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ks?c=id[a-i+Ks-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*u),M=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let w=0;w<u;w++){let C=w%3*2/3-1,R=w>2?0:-1,x=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(x,v*g*w),M.set(f,m*g*w);let _=[w,w,w,w,w,w];y.set(_,p*g*w)}let T=new xe;T.setAttribute("position",new Me(b,v)),T.setAttribute("uv",new Me(M,m)),T.setAttribute("faceIndex",new Me(y,p)),t.push(T),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ad(i,t,e){let n=new wn(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e0(i,t,e){let n=new Float32Array(ns),s=new F(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function od(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function cd(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function hh(){return`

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
	`}function n0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Io||c===Lo,h=c===Ji||c===Ki;if(l||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Qs(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Qs(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function i0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s0(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){let f=[],u=d.index,g=d.attributes.position,v=0;if(u!==null){let b=u.array;v=u.version;for(let M=0,y=b.length;M<y;M+=3){let T=b[M+0],w=b[M+1],C=b[M+2];f.push(T,w,w,C,C,T)}}else if(g!==void 0){let b=g.array;v=g.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let T=M+0,w=M+1,C=M+2;f.push(T,w,w,C,C,T)}}else return;let m=new(Wl(f)?zr:Br)(f,1);m.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function r0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function h(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=u[b]*v[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function a0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o0(i,t,e){let n=new WeakMap,s=new he;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*d),C=new Nr(w,y,T,d);C.type=Un,C.needsUpdate=!0;let R=M*4;for(let _=0;_<d;_++){let A=m[_],I=p[_],L=b[_],D=y*T*4*_;for(let O=0;O<A.count;O++){let N=O*R;u===!0&&(s.fromBufferAttribute(A,O),w[D+N+0]=s.x,w[D+N+1]=s.y,w[D+N+2]=s.z,w[D+N+3]=0),g===!0&&(s.fromBufferAttribute(I,O),w[D+N+4]=s.x,w[D+N+5]=s.y,w[D+N+6]=s.z,w[D+N+7]=0),v===!0&&(s.fromBufferAttribute(L,O),w[D+N+8]=s.x,w[D+N+9]=s.y,w[D+N+10]=s.z,w[D+N+11]=L.itemSize===4?s.w:1)}}f={count:d,texture:C,size:new vt(y,T)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function c0(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ad=new qe,ld=new Xi(1,1),Cd=new Nr,Rd=new Os,Pd=new Vr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function l0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),Be(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),Be(e,n)}}function m0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),Be(e,n)}}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ld.compareFunction=kl,r=ld):r=Ad,e.setTexture2D(t||r,s)}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pd,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function C0(i){switch(i){case 5126:return l0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return _0;case 5125:return y0;case 36294:return M0;case 36295:return b0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return w0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return A0}}function R0(i,t){i.uniform1fv(this.addr,t)}function P0(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function I0(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function L0(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function D0(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U0(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N0(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function O0(i,t){i.uniform2iv(this.addr,t)}function B0(i,t){i.uniform3iv(this.addr,t)}function z0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function V0(i,t){i.uniform2uiv(this.addr,t)}function H0(i,t){i.uniform3uiv(this.addr,t)}function G0(i,t){i.uniform4uiv(this.addr,t)}function W0(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ad,r[a])}function X0(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function q0(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Pd,r[a])}function Y0(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Be(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function $0(i){switch(i){case 5126:return R0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return V0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}var nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C0(e.type)}},ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$0(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){md(e,l===void 0?new nh(o,i,t):new ih(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new sh(o),md(e,d)),e=d}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Z0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function gd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J0=37297,K0=0;function j0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vd=new $t;function Q0(i){ie._getMatrix(vd,ie.workingColorSpace,i);let t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j0(i.getShaderSource(t),o)}else return r}function tv(i,t){let e=Q0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ev(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case zu:e="AgX";break;case ku:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new F;function nv(){ie.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function sv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function la(i){return i!==""}function _d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(av,cv)}var ov=new Map;function cv(i,t){let e=Qt[t];if(e===void 0){let n=ov.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(lv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function uv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ji:case Ki:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ki&&(t="ENVMAP_MODE_REFRACTION"),t}function pv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pl:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function mv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function gv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=uv(e),l=dv(e),h=fv(e),d=pv(e),f=mv(e),u=iv(e),g=sv(r),v=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(la).join(`
`),p.length>0&&(p+=`
`)):(m=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?ev("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),nv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=rh(a),a=_d(a,e),a=yd(a,e),o=rh(o),o=_d(o,e),o=yd(o,e),a=Md(a),o=Md(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+a,y=b+p+o,T=gd(s,s.VERTEX_SHADER,M),w=gd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,T),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(w)||"",O=I.trim(),N=L.trim(),W=D.trim(),z=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,w);else{let K=xd(s,T,"vertex"),et=xd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+K+`
`+et)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||W==="")&&($=!1);$&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new js(s,v),x=rv(s,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,J0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}var vv=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oh(t),e.set(t,n)),n}},oh=class{constructor(t){this.id=vv++,this.code=t,this.usedTimes=0}};function xv(i,t,e,n,s,r,a){let o=new Or,c=new ah,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,_,A,I,L){let D=I.fog,O=L.geometry,N=x.isMeshStandardMaterial?I.environment:null,W=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),z=W&&W.mapping===ia?W.image.height:null,$=g[x.type];x.precision!==null&&(u=s.getMaxPrecision(x.precision),u!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,et=K!==void 0?K.length:0,ct=0;O.morphAttributes.position!==void 0&&(ct=1),O.morphAttributes.normal!==void 0&&(ct=2),O.morphAttributes.color!==void 0&&(ct=3);let ht,bt,Ot,Y;if($){let oe=Xn[$];ht=oe.vertexShader,bt=oe.fragmentShader}else ht=x.vertexShader,bt=x.fragmentShader,c.update(x),Ot=c.getVertexShaderID(x),Y=c.getFragmentShaderID(x);let j=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),Et=L.isInstancedMesh===!0,dt=L.isBatchedMesh===!0,Ut=!!x.map,me=!!x.matcap,U=!!W,le=!!x.aoMap,kt=!!x.lightMap,St=!!x.bumpMap,yt=!!x.normalMap,se=!!x.displacementMap,Tt=!!x.emissiveMap,Yt=!!x.metalnessMap,Re=!!x.roughnessMap,Se=x.anisotropy>0,P=x.clearcoat>0,S=x.dispersion>0,G=x.iridescence>0,J=x.sheen>0,nt=x.transmission>0,Z=Se&&!!x.anisotropyMap,Pt=P&&!!x.clearcoatMap,lt=P&&!!x.clearcoatNormalMap,Ct=P&&!!x.clearcoatRoughnessMap,Lt=G&&!!x.iridescenceMap,at=G&&!!x.iridescenceThicknessMap,gt=J&&!!x.sheenColorMap,Vt=J&&!!x.sheenRoughnessMap,Dt=!!x.specularMap,pt=!!x.specularColorMap,jt=!!x.specularIntensityMap,k=nt&&!!x.transmissionMap,ot=nt&&!!x.thicknessMap,ut=!!x.gradientMap,wt=!!x.alphaMap,st=x.alphaTest>0,Q=!!x.alphaHash,Rt=!!x.extensions,Zt=Dn;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let ge={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:bt,defines:x.defines,customVertexShaderID:Ot,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:dt,batchingColor:dt&&L._colorsTexture!==null,instancing:Et,instancingColor:Et&&L.instanceColor!==null,instancingMorph:Et&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Vi,alphaToCoverage:!!x.alphaToCoverage,map:Ut,matcap:me,envMap:U,envMapMode:U&&W.mapping,envMapCubeUVHeight:z,aoMap:le,lightMap:kt,bumpMap:St,normalMap:yt,displacementMap:f&&se,emissiveMap:Tt,normalMapObjectSpace:yt&&x.normalMapType===Wu,normalMapTangentSpace:yt&&x.normalMapType===zl,metalnessMap:Yt,roughnessMap:Re,anisotropy:Se,anisotropyMap:Z,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:lt,clearcoatRoughnessMap:Ct,dispersion:S,iridescence:G,iridescenceMap:Lt,iridescenceThicknessMap:at,sheen:J,sheenColorMap:gt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:pt,specularIntensityMap:jt,transmission:nt,transmissionMap:k,thicknessMap:ot,gradientMap:ut,opaque:x.transparent===!1&&x.blending===zi&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:Q,combine:x.combine,mapUv:Ut&&v(x.map.channel),aoMapUv:le&&v(x.aoMap.channel),lightMapUv:kt&&v(x.lightMap.channel),bumpMapUv:St&&v(x.bumpMap.channel),normalMapUv:yt&&v(x.normalMap.channel),displacementMapUv:se&&v(x.displacementMap.channel),emissiveMapUv:Tt&&v(x.emissiveMap.channel),metalnessMapUv:Yt&&v(x.metalnessMap.channel),roughnessMapUv:Re&&v(x.roughnessMap.channel),anisotropyMapUv:Z&&v(x.anisotropyMap.channel),clearcoatMapUv:Pt&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&v(x.sheenRoughnessMap.channel),specularMapUv:Dt&&v(x.specularMap.channel),specularColorMapUv:pt&&v(x.specularColorMap.channel),specularIntensityMapUv:jt&&v(x.specularIntensityMap.channel),transmissionMapUv:k&&v(x.transmissionMap.channel),thicknessMapUv:ot&&v(x.thicknessMap.channel),alphaMapUv:wt&&v(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||Se),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ut||wt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:it,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:ct,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ut&&x.map.isVideoTexture===!0&&ie.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&ie.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===be,flipSided:x.side===tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Rt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&x.extensions.multiDraw===!0||dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)_.push(A),_.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(b(_,x),M(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function b(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function M(x,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),x.push(o.mask)}function y(x){let _=g[x.type],A;if(_){let I=Xn[_];A=ed.clone(I.uniforms)}else A=x.uniforms;return A}function T(x,_){let A;for(let I=0,L=h.length;I<L;I++){let D=h[I];if(D.cacheKey===_){A=D,++A.usedTimes;break}}return A===void 0&&(A=new gv(i,_,x,r),h.push(A)),A}function w(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function C(x){c.remove(x)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:R}}function _v(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,g,v,m){let p=a(d,f,u,g,v,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||yv),n.length>1&&n.sort(f||Sd),s.length>1&&s.sort(f||Sd)}function h(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Mv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new wd,i.set(n,[a])):s>=r.length?(a=new wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new It};break;case"SpotLight":e={position:new F,direction:new F,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wv=0;function Tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ev(i){let t=new bv,e=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new Xt,a=new Xt;function o(l){let h=0,d=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let u=0,g=0,v=0,m=0,p=0,b=0,M=0,y=0,T=0,w=0,C=0;l.sort(Tv);for(let x=0,_=l.length;x<_;x++){let A=l[x],I=A.color,L=A.intensity,D=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=I.r*L,d+=I.g*L,f+=I.b*L;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],L);C++}else if(A.isDirectionalLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,z=e.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=A.shadow.matrix,b++}n.directional[u]=N,u++}else if(A.isSpotLight){let N=t.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(I).multiplyScalar(L),N.distance=D,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[v]=N;let W=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,W.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[v]=W.matrix,A.castShadow){let z=e.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=O,y++}v++}else if(A.isRectAreaLight){let N=t.get(A);N.color.copy(I).multiplyScalar(L),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=N,m++}else if(A.isPointLight){let N=t.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let W=A.shadow,z=e.get(A);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=N,g++}else if(A.isHemisphereLight){let N=t.get(A);N.skyColor.copy(A.color).multiplyScalar(L),N.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==u||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,R.directionalLength=u,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=C,n.version=wv++)}function c(l,h){let d=0,f=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(M.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function Td(i){let t=new Ev(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Av(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Td(i),t.set(s,[o])):r>=a.length?(o=new Td(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Pv(i,t,e){let n=new Hs,s=new vt,r=new vt,a=new he,o=new lo({depthPacking:Gu}),c=new ho,l={},h=e.maxTextureSize,d={[ei]:tn,[tn]:ei,[be]:be},f=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Cv,fragmentShader:Rv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let p=this.type;this.render=function(w,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(oi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let L=p!==Gn&&this.type===Gn,D=p===Gn&&this.type!==Gn;for(let O=0,N=w.length;O<N;O++){let W=w[O],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();if(s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||L===!0||D===!0){let et=this.type!==Gn?{minFilter:rn,magFilter:rn}:{};z.map!==null&&z.map.dispose(),z.map=new wn(s.x,s.y,et),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let K=z.getViewportCount();for(let et=0;et<K;et++){let ct=z.getViewport(et);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),I.viewport(a),z.updateMatrices(W,et),n=z.getFrustum(),y(C,R,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Gn&&b(z,R),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,A)};function b(w,C){let R=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,R,u,v,null)}function M(w,C,R,x){let _=null,A=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)_=A;else if(_=R.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let I=_.uuid,L=C.uuid,D=l[I];D===void 0&&(D={},l[I]=D);let O=D[L];O===void 0&&(O=_.clone(),D[L]=O,C.addEventListener("dispose",T)),_=O}if(_.visible=C.visible,_.wireframe=C.wireframe,x===Gn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:d[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=i.properties.get(_);I.light=R}return _}function y(w,C,R,x,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Gn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let L=t.update(w),D=w.material;if(Array.isArray(D)){let O=L.groups;for(let N=0,W=O.length;N<W;N++){let z=O[N],$=D[z.materialIndex];if($&&$.visible){let K=M(w,$,x,_);w.onBeforeShadow(i,w,C,R,L,K,z),i.renderBufferDirect(R,null,L,K,w,z),w.onAfterShadow(i,w,C,R,L,K,z)}}}else if(D.visible){let O=M(w,D,x,_);w.onBeforeShadow(i,w,C,R,L,O,null),i.renderBufferDirect(R,null,L,O,w,null),w.onAfterShadow(i,w,C,R,L,O,null)}}let I=w.children;for(let L=0,D=I.length;L<D;L++)y(I[L],C,R,x,_)}function T(w){w.target.removeEventListener("dispose",T);for(let R in l){let x=l[R],_=w.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var Iv={[wo]:To,[Eo]:Ro,[Ao]:Po,[ki]:Co,[To]:wo,[Ro]:Eo,[Po]:Ao,[Co]:ki};function Lv(i,t){function e(){let k=!1,ot=new he,ut=null,wt=new he(0,0,0,0);return{setMask:function(st){ut!==st&&!k&&(i.colorMask(st,st,st,st),ut=st)},setLocked:function(st){k=st},setClear:function(st,Q,Rt,Zt,ge){ge===!0&&(st*=Zt,Q*=Zt,Rt*=Zt),ot.set(st,Q,Rt,Zt),wt.equals(ot)===!1&&(i.clearColor(st,Q,Rt,Zt),wt.copy(ot))},reset:function(){k=!1,ut=null,wt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,ut=null,wt=null,st=null;return{setReversed:function(Q){if(ot!==Q){let Rt=t.get("EXT_clip_control");Q?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ot=Q;let Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return ot},setTest:function(Q){Q?j(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!k&&(i.depthMask(Q),ut=Q)},setFunc:function(Q){if(ot&&(Q=Iv[Q]),wt!==Q){switch(Q){case wo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Q}},setLocked:function(Q){k=Q},setClear:function(Q){st!==Q&&(ot&&(Q=1-Q),i.clearDepth(Q),st=Q)},reset:function(){k=!1,ut=null,wt=null,st=null,ot=!1}}}function s(){let k=!1,ot=null,ut=null,wt=null,st=null,Q=null,Rt=null,Zt=null,ge=null;return{setTest:function(oe){k||(oe?j(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(oe){ot!==oe&&!k&&(i.stencilMask(oe),ot=oe)},setFunc:function(oe,$n,On){(ut!==oe||wt!==$n||st!==On)&&(i.stencilFunc(oe,$n,On),ut=oe,wt=$n,st=On)},setOp:function(oe,$n,On){(Q!==oe||Rt!==$n||Zt!==On)&&(i.stencilOp(oe,$n,On),Q=oe,Rt=$n,Zt=On)},setLocked:function(oe){k=oe},setClear:function(oe){ge!==oe&&(i.clearStencil(oe),ge=oe)},reset:function(){k=!1,ot=null,ut=null,wt=null,st=null,Q=null,Rt=null,Zt=null,ge=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,b=null,M=null,y=null,T=null,w=null,C=new It(0,0,0),R=0,x=!1,_=null,A=null,I=null,L=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=W>=2);let $=null,K={},et=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),ht=new he().fromArray(et),bt=new he().fromArray(ct);function Ot(k,ot,ut,wt){let st=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<ut;Rt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,st):i.texImage2D(ot+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,st);return Q}let Y={};Y[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(ki),St(!1),yt(El),j(i.CULL_FACE),le(oi);function j(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function it(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Et(k,ot){return d[k]!==ot?(i.bindFramebuffer(k,ot),d[k]=ot,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function dt(k,ot){let ut=u,wt=!1;if(k){ut=f.get(ot),ut===void 0&&(ut=[],f.set(ot,ut));let st=k.textures;if(ut.length!==st.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Rt=st.length;Q<Rt;Q++)ut[Q]=i.COLOR_ATTACHMENT0+Q;ut.length=st.length,wt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ut)}function Ut(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let me={[kn]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};me[xu]=i.MIN,me[_u]=i.MAX;let U={[yu]:i.ZERO,[na]:i.ONE,[Mu]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[Za]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function le(k,ot,ut,wt,st,Q,Rt,Zt,ge,oe){if(k===oi){v===!0&&(it(i.BLEND),v=!1);return}if(v===!1&&(j(i.BLEND),v=!0),k!==So){if(k!==m||oe!==x){if((p!==kn||y!==kn)&&(i.blendEquation(i.FUNC_ADD),p=kn,y=kn),oe)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,M=null,T=null,w=null,C.set(0,0,0),R=0,m=k,x=oe}return}st=st||ot,Q=Q||ut,Rt=Rt||wt,(ot!==p||st!==y)&&(i.blendEquationSeparate(me[ot],me[st]),p=ot,y=st),(ut!==b||wt!==M||Q!==T||Rt!==w)&&(i.blendFuncSeparate(U[ut],U[wt],U[Q],U[Rt]),b=ut,M=wt,T=Q,w=Rt),(Zt.equals(C)===!1||ge!==R)&&(i.blendColor(Zt.r,Zt.g,Zt.b,ge),C.copy(Zt),R=ge),m=k,x=!1}function kt(k,ot){k.side===be?it(i.CULL_FACE):j(i.CULL_FACE);let ut=k.side===tn;ot&&(ut=!ut),St(ut),k.blending===zi&&k.transparent===!1?le(oi):le(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let wt=k.stencilWrite;o.setTest(wt),wt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Tt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function yt(k){k!==pu?(j(i.CULL_FACE),k!==A&&(k===El?i.cullFace(i.BACK):k===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),A=k}function se(k){k!==I&&(N&&i.lineWidth(k),I=k)}function Tt(k,ot,ut){k?(j(i.POLYGON_OFFSET_FILL),(L!==ot||D!==ut)&&(i.polygonOffset(ot,ut),L=ot,D=ut)):it(i.POLYGON_OFFSET_FILL)}function Yt(k){k?j(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Re(k){k===void 0&&(k=i.TEXTURE0+O-1),$!==k&&(i.activeTexture(k),$=k)}function Se(k,ot,ut){ut===void 0&&($===null?ut=i.TEXTURE0+O-1:ut=$);let wt=K[ut];wt===void 0&&(wt={type:void 0,texture:void 0},K[ut]=wt),(wt.type!==k||wt.texture!==ot)&&($!==ut&&(i.activeTexture(ut),$=ut),i.bindTexture(k,ot||Y[k]),wt.type=k,wt.texture=ot)}function P(){let k=K[$];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(k){ht.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ht.copy(k))}function Vt(k){bt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),bt.copy(k))}function Dt(k,ot){let ut=l.get(ot);ut===void 0&&(ut=new WeakMap,l.set(ot,ut));let wt=ut.get(k);wt===void 0&&(wt=i.getUniformBlockIndex(ot,k.name),ut.set(k,wt))}function pt(k,ot){let wt=l.get(ot).get(k);c.get(ot)!==wt&&(i.uniformBlockBinding(ot,wt,k.__bindingPointIndex),c.set(ot,wt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,K={},d={},f=new WeakMap,u=[],g=null,v=!1,m=null,p=null,b=null,M=null,y=null,T=null,w=null,C=new It(0,0,0),R=0,x=!1,_=null,A=null,I=null,L=null,D=null,ht.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:it,bindFramebuffer:Et,drawBuffers:dt,useProgram:Ut,setBlending:le,setMaterial:kt,setFlipSided:St,setCullFace:yt,setLineWidth:se,setPolygonOffset:Tt,setScissorTest:Yt,activeTexture:Re,bindTexture:Se,unbindTexture:P,compressedTexImage2D:S,compressedTexImage3D:G,texImage2D:Lt,texImage3D:at,updateUBOMapping:Dt,uniformBlockBinding:pt,texStorage2D:lt,texStorage3D:Ct,texSubImage2D:J,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pt,scissor:gt,viewport:Vt,reset:jt}}function Dv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return u?new OffscreenCanvas(P,S):Us("canvas")}function v(P,S,G){let J=1,nt=Se(P);if((nt.width>G||nt.height>G)&&(J=G/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor(J*nt.width),Pt=Math.floor(J*nt.height);d===void 0&&(d=g(Z,Pt));let lt=S?g(Z,Pt):d;return lt.width=Z,lt.height=Pt,lt.getContext("2d").drawImage(P,0,0,Z,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+Pt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,G,J,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),S===i.RGBA){let Pt=nt?Dr:ie.getTransfer(J);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Pt===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(P,S){let G;return P?S===null||S===Wn||S===qs?G=i.DEPTH24_STENCIL8:S===Un?G=i.DEPTH32F_STENCIL8:S===Xs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===qs?G=i.DEPTH_COMPONENT24:S===Un?G=i.DEPTH_COMPONENT32F:S===Xs&&(G=i.DEPTH_COMPONENT16),G}function T(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==an?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function w(P){let S=P.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function C(P){let S=P.target;S.removeEventListener("dispose",C),_(S)}function R(P){let S=n.get(P);if(S.__webglInit===void 0)return;let G=P.source,J=f.get(G);if(J){let nt=J[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&x(P),Object.keys(J).length===0&&f.delete(G)}n.remove(P)}function x(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let G=P.source,J=f.get(G);delete J[S.__cacheKey],a.memory.textures--}function _(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let nt=0;nt<S.__webglFramebuffer[J].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[J][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=P.textures;for(let J=0,nt=G.length;J<nt;J++){let Z=n.get(G[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(P)}let A=0;function I(){A=0}function L(){let P=A;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),A+=1,P}function D(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function O(P,S){let G=n.get(P);if(P.isVideoTexture&&Yt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,S);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function N(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Y(G,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function W(P,S){let G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){Y(G,P,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(P,S){let G=n.get(P);if(P.version>0&&G.__version!==P.version){j(G,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let $={[Si]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ja]:i.MIRRORED_REPEAT},K={[rn]:i.NEAREST,[Vu]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[ln]:i.LINEAR_MIPMAP_LINEAR},et={[Xu]:i.NEVER,[Ku]:i.ALWAYS,[qu]:i.LESS,[kl]:i.LEQUAL,[Yu]:i.EQUAL,[Ju]:i.GEQUAL,[$u]:i.GREATER,[Zu]:i.NOTEQUAL};function ct(P,S){if(S.type===Un&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===an||S.magFilter===Do||S.magFilter===sa||S.magFilter===ln||S.minFilter===an||S.minFilter===Do||S.minFilter===sa||S.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,$[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,K[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==sa&&S.minFilter!==ln||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",w));let J=S.source,nt=f.get(J);nt===void 0&&(nt={},f.set(J,nt));let Z=D(S);if(Z!==P.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[Z].usedTimes++;let Pt=nt[P.__cacheKey];Pt!==void 0&&(nt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&x(S)),P.__cacheKey=Z,P.__webglTexture=nt[Z].texture}return G}function bt(P,S,G){return Math.floor(Math.floor(P/G)/S)}function Ot(P,S,G,J){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,G,J,S.data);else{Z.sort((at,gt)=>at.start-gt.start);let Pt=0;for(let at=1;at<Z.length;at++){let gt=Z[Pt],Vt=Z[at],Dt=gt.start+gt.count,pt=bt(Vt.start,S.width,4),jt=bt(gt.start,S.width,4);Vt.start<=Dt+1&&pt===jt&&bt(Vt.start+Vt.count-1,S.width,4)===pt?gt.count=Math.max(gt.count,Vt.start+Vt.count-gt.start):(++Pt,Z[Pt]=Vt)}Z.length=Pt+1;let lt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Lt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let at=0,gt=Z.length;at<gt;at++){let Vt=Z[at],Dt=Math.floor(Vt.start/4),pt=Math.ceil(Vt.count/4),jt=Dt%S.width,k=Math.floor(Dt/S.width),ot=pt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,jt,k,ot,ut,G,J,S.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function Y(P,S,G){let J=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(J=i.TEXTURE_3D);let nt=ht(P,S),Z=S.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+G);let Pt=n.get(Z);if(Z.version!==Pt.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);let lt=ie.getPrimaries(ie.workingColorSpace),Ct=S.colorSpace===li?null:ie.getPrimaries(S.colorSpace),Lt=S.colorSpace===li||lt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let at=v(S.image,!1,s.maxTextureSize);at=Re(S,at);let gt=r.convert(S.format,S.colorSpace),Vt=r.convert(S.type),Dt=M(S.internalFormat,gt,Vt,S.colorSpace,S.isVideoTexture);ct(J,S);let pt,jt=S.mipmaps,k=S.isVideoTexture!==!0,ot=Pt.__version===void 0||nt===!0,ut=Z.dataReady,wt=T(S,at);if(S.isDepthTexture)Dt=y(S.format===Ys,S.type),ot&&(k?e.texStorage2D(i.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,gt,Vt,null));else if(S.isDataTexture)if(jt.length>0){k&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,jt[0].width,jt[0].height);for(let st=0,Q=jt.length;st<Q;st++)pt=jt[st],k?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Vt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Dt,pt.width,pt.height,0,gt,Vt,pt.data);S.generateMipmaps=!1}else k?(ot&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height),ut&&Ot(S,at,gt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,gt,Vt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){k&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,jt[0].width,jt[0].height,at.depth);for(let st=0,Q=jt.length;st<Q;st++)if(pt=jt[st],S.format!==An)if(gt!==null)if(k){if(ut)if(S.layerUpdates.size>0){let Rt=Zl(pt.width,pt.height,S.format,S.type);for(let Zt of S.layerUpdates){let ge=pt.data.subarray(Zt*Rt/pt.data.BYTES_PER_ELEMENT,(Zt+1)*Rt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Zt,pt.width,pt.height,1,gt,ge)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,Dt,pt.width,pt.height,at.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,pt.width,pt.height,at.depth,gt,Vt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,Dt,pt.width,pt.height,at.depth,0,gt,Vt,pt.data)}else{k&&ot&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,jt[0].width,jt[0].height);for(let st=0,Q=jt.length;st<Q;st++)pt=jt[st],S.format!==An?gt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,st,Dt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,pt.width,pt.height,gt,Vt,pt.data):e.texImage2D(i.TEXTURE_2D,st,Dt,pt.width,pt.height,0,gt,Vt,pt.data)}else if(S.isDataArrayTexture)if(k){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,at.width,at.height,at.depth),ut)if(S.layerUpdates.size>0){let st=Zl(at.width,at.height,S.format,S.type);for(let Q of S.layerUpdates){let Rt=at.data.subarray(Q*st/at.data.BYTES_PER_ELEMENT,(Q+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,gt,Vt,Rt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,gt,Vt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,gt,Vt,at.data);else if(S.isData3DTexture)k?(ot&&e.texStorage3D(i.TEXTURE_3D,wt,Dt,at.width,at.height,at.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,gt,Vt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,gt,Vt,at.data);else if(S.isFramebufferTexture){if(ot)if(k)e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height);else{let st=at.width,Q=at.height;for(let Rt=0;Rt<wt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,Dt,st,Q,0,gt,Vt,null),st>>=1,Q>>=1}}else if(jt.length>0){if(k&&ot){let st=Se(jt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Dt,st.width,st.height)}for(let st=0,Q=jt.length;st<Q;st++)pt=jt[st],k?ut&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,gt,Vt,pt):e.texImage2D(i.TEXTURE_2D,st,Dt,gt,Vt,pt);S.generateMipmaps=!1}else if(k){if(ot){let st=Se(at);e.texStorage2D(i.TEXTURE_2D,wt,Dt,st.width,st.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Vt,at)}else e.texImage2D(i.TEXTURE_2D,0,Dt,gt,Vt,at);m(S)&&p(J),Pt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function j(P,S,G){if(S.image.length!==6)return;let J=ht(P,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);let Z=n.get(nt);if(nt.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let Pt=ie.getPrimaries(ie.workingColorSpace),lt=S.colorSpace===li?null:ie.getPrimaries(S.colorSpace),Ct=S.colorSpace===li||Pt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Lt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!Lt&&!at?gt[Q]=v(S.image[Q],!0,s.maxCubemapSize):gt[Q]=at?S.image[Q].image:S.image[Q],gt[Q]=Re(S,gt[Q]);let Vt=gt[0],Dt=r.convert(S.format,S.colorSpace),pt=r.convert(S.type),jt=M(S.internalFormat,Dt,pt,S.colorSpace),k=S.isVideoTexture!==!0,ot=Z.__version===void 0||J===!0,ut=nt.dataReady,wt=T(S,Vt);ct(i.TEXTURE_CUBE_MAP,S);let st;if(Lt){k&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,Vt.width,Vt.height);for(let Q=0;Q<6;Q++){st=gt[Q].mipmaps;for(let Rt=0;Rt<st.length;Rt++){let Zt=st[Rt];S.format!==An?Dt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,0,0,Zt.width,Zt.height,Dt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,0,0,Zt.width,Zt.height,Dt,pt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt,jt,Zt.width,Zt.height,0,Dt,pt,Zt.data)}}}else{if(st=S.mipmaps,k&&ot){st.length>0&&wt++;let Q=Se(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Dt,pt,gt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,gt[Q].width,gt[Q].height,0,Dt,pt,gt[Q].data);for(let Rt=0;Rt<st.length;Rt++){let ge=st[Rt].image[Q].image;k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,0,0,ge.width,ge.height,Dt,pt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,jt,ge.width,ge.height,0,Dt,pt,ge.data)}}else{k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,pt,gt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,jt,Dt,pt,gt[Q]);for(let Rt=0;Rt<st.length;Rt++){let Zt=st[Rt];k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,0,0,Dt,pt,Zt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Rt+1,jt,Dt,pt,Zt.image[Q])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),Z.__version=nt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function it(P,S,G,J,nt,Z){let Pt=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),Ct=M(G.internalFormat,Pt,lt,G.colorSpace),Lt=n.get(S),at=n.get(G);if(at.__renderTarget=S,!Lt.__hasExternalTextures){let gt=Math.max(1,S.width>>Z),Vt=Math.max(1,S.height>>Z);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Ct,gt,Vt,S.depth,0,Pt,lt,null):e.texImage2D(nt,Z,Ct,gt,Vt,0,Pt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,nt,at.__webglTexture,0,se(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,nt,at.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let J=S.depthTexture,nt=J&&J.isDepthTexture?J.type:null,Z=y(S.stencilBuffer,nt),Pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=se(S);Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{let J=S.textures;for(let nt=0;nt<J.length;nt++){let Z=J[nt],Pt=r.convert(Z.format,Z.colorSpace),lt=r.convert(Z.type),Ct=M(Z.internalFormat,Pt,lt,Z.colorSpace),Lt=se(S);G&&Tt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,Ct,S.width,S.height):Tt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(S.depthTexture);J.__renderTarget=S,(!J.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let nt=J.__webglTexture,Z=se(S);if(S.depthTexture.format===Ds)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===Ys)Tt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ut(P){let S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),J){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=J}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=P.texture.mipmaps;J&&J.length>0?dt(S.__webglFramebuffer[0],P):dt(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[J]),S.__webglDepthbuffer[J]===void 0)S.__webglDepthbuffer[J]=i.createRenderbuffer(),Et(S.__webglDepthbuffer[J],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Et(S.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,S,G){let J=n.get(P);S!==void 0&&it(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ut(P)}function U(P){let S=P.texture,G=n.get(P),J=n.get(S);P.addEventListener("dispose",C);let nt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Pt=nt.length>1;if(Pt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=S.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)G.__webglFramebuffer[lt][Ct]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let lt=0,Ct=nt.length;lt<Ct;lt++){let Lt=n.get(nt[lt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Tt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){let Ct=nt[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let Lt=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),gt=M(Ct.internalFormat,Lt,at,Ct.colorSpace,P.isXRRenderTarget===!0),Vt=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,gt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),ct(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)it(G.__webglFramebuffer[lt][Ct],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ct);else it(G.__webglFramebuffer[lt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let lt=0,Ct=nt.length;lt<Ct;lt++){let Lt=nt[lt],at=n.get(Lt),gt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,at.__webglTexture),ct(gt,Lt),it(G.__webglFramebuffer,P,Lt,i.COLOR_ATTACHMENT0+lt,gt,0),m(Lt)&&p(gt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),ct(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)it(G.__webglFramebuffer[Ct],P,S,i.COLOR_ATTACHMENT0,lt,Ct);else it(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,lt,0);m(S)&&p(lt),e.unbindTexture()}P.depthBuffer&&Ut(P)}function le(P){let S=P.textures;for(let G=0,J=S.length;G<J;G++){let nt=S[G];if(m(nt)){let Z=b(P),Pt=n.get(nt).__webglTexture;e.bindTexture(Z,Pt),p(Z),e.unbindTexture()}}}let kt=[],St=[];function yt(P){if(P.samples>0){if(Tt(P)===!1){let S=P.textures,G=P.width,J=P.height,nt=i.COLOR_BUFFER_BIT,Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),lt=S.length>1;if(lt)for(let Lt=0;Lt<S.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Ct=P.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Lt=0;Lt<S.length;Lt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);let at=n.get(S[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,nt,i.NEAREST),c===!0&&(kt.length=0,St.length=0,kt.push(i.COLOR_ATTACHMENT0+Lt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Z),St.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,St)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Lt=0;Lt<S.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Lt]);let at=n.get(S[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function Tt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Re(P,S){let G=P.colorSpace,J=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Vi&&G!==li&&(ie.getTransfer(G)===ue?(J!==An||nt!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Se(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=me,this.setupRenderTarget=U,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Tt}function Uv(i,t){function e(n,s=li){let r,a=ie.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ll)return i.BYTE;if(n===Dl)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Uo)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Fl)return i.ALPHA;if(n===Ol)return i.RGB;if(n===An)return i.RGBA;if(n===Ds)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===$s)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Bl)return i.RG;if(n===Bo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===ca)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===jo||n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===cc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:Nv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ft(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new ch,p={},b=e.getContextAttributes(),M=null,y=null,T=[],w=[],C=new vt,R=null,x=new Ue;x.viewport=new he;let _=new Ue;_.viewport=new he;let A=[x,_],I=new Mo,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=T[Y];return j===void 0&&(j=new zs,T[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=T[Y];return j===void 0&&(j=new zs,T[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=T[Y];return j===void 0&&(j=new zs,T[Y]=j),j.getHandSpace()};function O(Y){let j=w.indexOf(Y.inputSource);if(j===-1)return;let it=T[j];it!==void 0&&(it.update(Y.inputSource,Y.frame,l||a),it.dispatchEvent({type:Y.type,data:Y.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<T.length;Y++){let j=w[Y];j!==null&&(w[Y]=null,T[Y].disconnect(j))}L=null,D=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(M),u=null,f=null,d=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Et=null,dt=null;b.depth&&(dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=b.stencil?Ys:Ds,Et=b.stencil?qs:Wn);let Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new wn(f.textureWidth,f.textureHeight,{format:An,type:gn,depthTexture:new Xi(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new wn(u.framebufferWidth,u.framebufferHeight,{format:An,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Y){for(let j=0;j<Y.removed.length;j++){let it=Y.removed[j],Et=w.indexOf(it);Et>=0&&(w[Et]=null,T[Et].disconnect(it))}for(let j=0;j<Y.added.length;j++){let it=Y.added[j],Et=w.indexOf(it);if(Et===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=w.length){w.push(it),Et=Ut;break}else if(w[Ut]===null){w[Ut]=it,Et=Ut;break}if(Et===-1)break}let dt=T[Et];dt&&dt.connect(it)}}let z=new F,$=new F;function K(Y,j,it){z.setFromMatrixPosition(j.matrixWorld),$.setFromMatrixPosition(it.matrixWorld);let Et=z.distanceTo($),dt=j.projectionMatrix.elements,Ut=it.projectionMatrix.elements,me=dt[14]/(dt[10]-1),U=dt[14]/(dt[10]+1),le=(dt[9]+1)/dt[5],kt=(dt[9]-1)/dt[5],St=(dt[8]-1)/dt[0],yt=(Ut[8]+1)/Ut[0],se=me*St,Tt=me*yt,Yt=Et/(-St+yt),Re=Yt*-St;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Re),Y.translateZ(Yt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),dt[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Se=me+Yt,P=U+Yt,S=se-Re,G=Tt+(Et-Re),J=le*U/P*Se,nt=kt*U/P*Se;Y.projectionMatrix.makePerspective(S,G,J,nt,Se,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,it=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(it=m.depthFar)),I.near=_.near=x.near=j,I.far=_.far=x.far=it,(L!==I.near||D!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,D=I.far),I.layers.mask=Y.layers.mask|6,x.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let Et=Y.parent,dt=I.cameras;et(I,Et);for(let Ut=0;Ut<dt.length;Ut++)et(dt[Ut],Et);dt.length===2?K(I,x,_):I.projectionMatrix.copy(x.projectionMatrix),ct(Y,I,Et)};function ct(Y,j,it){it===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(it.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let ht=null;function bt(Y,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let it=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Et=!1;it.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let U=0;U<it.length;U++){let le=it[U],kt=null;if(u!==null)kt=u.getViewport(le);else{let yt=d.getViewSubImage(f,le);kt=yt.viewport,U===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let St=A[U];St===void 0&&(St=new Ue,St.layers.enable(U),St.viewport=new he,A[U]=St),St.matrix.fromArray(le.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(le.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(kt.x,kt.y,kt.width,kt.height),U===0&&(I.matrix.copy(St.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push(St)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let U=d.getDepthInformation(it[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let U=0;U<it.length;U++){let le=it[U].camera;if(le){let kt=p[le];kt||(kt=new Wr,p[le]=kt);let St=d.getCameraImage(le);kt.sourceTexture=St}}}}for(let it=0;it<T.length;it++){let Et=w[it],dt=T[it];Et!==null&&dt!==void 0&&dt.update(Et,j,l||a)}ht&&ht(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ot=new Ed;Ot.setAnimationLoop(bt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},ts=new Ve,Ov=new Xt;function Bv(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(m.envMap.value=M,ts.copy(y),ts.x*=-1,ts.y*=-1,ts.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(ts)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function l(b,M){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(b,T);let w=t.render.frame;r[b.id]!==w&&(f(b),r[b.id]=w)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),T=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=s[b.id],y=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=y.length;w<C;w++){let R=Array.isArray(y[w])?y[w]:[y[w]];for(let x=0,_=R.length;x<_;x++){let A=R[x];if(u(A,w,x,T)===!0){let I=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],D=0;for(let O=0;O<L.length;O++){let N=L[O],W=v(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+D,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,M,y,T){let w=b.value,C=M+"_"+y;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{let R=T[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function g(b){let M=b.uniforms,y=0,T=16;for(let C=0,R=M.length;C<R;C++){let x=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,A=x.length;_<A;_++){let I=x[_],L=Array.isArray(I.value)?I.value:[I.value];for(let D=0,O=L.length;D<O;D++){let N=L[D],W=v(N),z=y%T,$=z%W.boundary,K=z+$;y+=$,K!==0&&T-K<W.storage&&(y+=T-K),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=W.storage}}}let w=y%T;return w>0&&(y+=T-w),b.__size=y,b.__cache={},this}function v(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vc=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=De;let w=0,C=0,R=null,x=-1,_=null,A=new he,I=new he,L=null,D=new It(0),O=0,N=e.width,W=e.height,z=1,$=null,K=null,et=new he(0,0,N,W),ct=new he(0,0,N,W),ht=!1,bt=new Hs,Ot=!1,Y=!1,j=new Xt,it=new F,Et=new he,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function me(){return R===null?z:1}let U=n;function le(E,V){return e.getContext(E,V)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){let V="webgl2";if(U=le(V,E),U===null)throw le(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,St,yt,se,Tt,Yt,Re,Se,P,S,G,J,nt,Z,Pt,lt,Ct,Lt,at,gt,Vt,Dt,pt,jt;function k(){kt=new i0(U),kt.init(),Dt=new Uv(U,kt),St=new Jg(U,kt,t,Dt),yt=new Lv(U,kt),St.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),se=new a0(U),Tt=new _v,Yt=new Dv(U,kt,yt,Tt,St,Dt,se),Re=new jg(y),Se=new n0(y),P=new dp(U),pt=new $g(U,P),S=new s0(U,P,se,pt),G=new c0(U,S,P,se),at=new o0(U,St,Yt),lt=new Kg(Tt),J=new xv(y,Re,Se,kt,St,pt,lt),nt=new Bv(y,Tt),Z=new Mv,Pt=new Av(kt),Lt=new Yg(y,Re,Se,yt,G,u,c),Ct=new Pv(y,G,St),jt=new zv(U,se,St,yt),gt=new Zg(U,kt,se),Vt=new r0(U,kt,se),se.programs=J.programs,y.capabilities=St,y.extensions=kt,y.properties=Tt,y.renderLists=Z,y.shadowMap=Ct,y.state=yt,y.info=se}k();let ot=new lh(y,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(N,W,!1))},this.getSize=function(E){return E.set(N,W)},this.setSize=function(E,V,X=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,W=V,e.width=Math.floor(E*z),e.height=Math.floor(V*z),X===!0&&(e.style.width=E+"px",e.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(N*z,W*z).floor()},this.setDrawingBufferSize=function(E,V,X){N=E,W=V,z=X,e.width=Math.floor(E*X),e.height=Math.floor(V*X),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(et)},this.setViewport=function(E,V,X,q){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,V,X,q),yt.viewport(A.copy(et).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,V,X,q){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,V,X,q),yt.scissor(I.copy(ct).multiplyScalar(z).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){yt.setScissorTest(ht=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,X=!0){let q=0;if(E){let H=!1;if(R!==null){let rt=R.texture.format;H=rt===zo||rt===Bo||rt===Oo}if(H){let rt=R.texture.type,mt=rt===gn||rt===Wn||rt===Xs||rt===qs||rt===No||rt===Fo,At=Lt.getClearColor(),Mt=Lt.getClearAlpha(),zt=At.r,Gt=At.g,Nt=At.b;mt?(g[0]=zt,g[1]=Gt,g[2]=Nt,g[3]=Mt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=zt,v[1]=Gt,v[2]=Nt,v[3]=Mt,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}V&&(q|=U.DEPTH_BUFFER_BIT),X&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Lt.dispose(),Z.dispose(),Pt.dispose(),Tt.dispose(),Re.dispose(),Se.dispose(),G.dispose(),pt.dispose(),jt.dispose(),J.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",On),ot.removeEventListener("sessionend",Fh),Li.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=se.autoReset,V=Ct.enabled,X=Ct.autoUpdate,q=Ct.needsUpdate,H=Ct.type;k(),se.autoReset=E,Ct.enabled=V,Ct.autoUpdate=X,Ct.needsUpdate=q,Ct.type=H}function st(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){let V=E.target;V.removeEventListener("dispose",Q),Rt(V)}function Rt(E){Zt(E),Tt.remove(E)}function Zt(E){let V=Tt.get(E).programs;V!==void 0&&(V.forEach(function(X){J.releaseProgram(X)}),E.isShaderMaterial&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,X,q,H,rt){V===null&&(V=dt);let mt=H.isMesh&&H.matrixWorld.determinant()<0,At=nf(E,V,X,q,H);yt.setMaterial(q,mt);let Mt=X.index,zt=1;if(q.wireframe===!0){if(Mt=S.getWireframeAttribute(X),Mt===void 0)return;zt=2}let Gt=X.drawRange,Nt=X.attributes.position,ne=Gt.start*zt,de=(Gt.start+Gt.count)*zt;rt!==null&&(ne=Math.max(ne,rt.start*zt),de=Math.min(de,(rt.start+rt.count)*zt)),Mt!==null?(ne=Math.max(ne,0),de=Math.min(de,Mt.count)):Nt!=null&&(ne=Math.max(ne,0),de=Math.min(de,Nt.count));let Ae=de-ne;if(Ae<0||Ae===1/0)return;pt.setup(H,q,At,X,Mt);let _e,fe=gt;if(Mt!==null&&(_e=P.get(Mt),fe=Vt,fe.setIndex(_e)),H.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*me()),fe.setMode(U.LINES)):fe.setMode(U.TRIANGLES);else if(H.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),yt.setLineWidth(Bt*me()),H.isLineSegments?fe.setMode(U.LINES):H.isLineLoop?fe.setMode(U.LINE_LOOP):fe.setMode(U.LINE_STRIP)}else H.isPoints?fe.setMode(U.POINTS):H.isSprite&&fe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ns("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))fe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Bt=H._multiDrawStarts,we=H._multiDrawCounts,re=H._multiDrawCount,un=Mt?P.get(Mt).bytesPerElement:1,gs=Tt.get(q).currentProgram.getUniforms();for(let dn=0;dn<re;dn++)gs.setValue(U,"_gl_DrawID",dn),fe.render(Bt[dn]/un,we[dn])}else if(H.isInstancedMesh)fe.renderInstances(ne,Ae,H.count);else if(X.isInstancedBufferGeometry){let Bt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,Bt);fe.renderInstances(ne,Ae,we)}else fe.render(ne,Ae)};function ge(E,V,X){E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Sa(E,V,X),E.side=ei,E.needsUpdate=!0,Sa(E,V,X),E.side=be):Sa(E,V,X)}this.compile=function(E,V,X=null){X===null&&(X=E),p=Pt.get(X),p.init(V),M.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let q=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let rt=H.material;if(rt)if(Array.isArray(rt))for(let mt=0;mt<rt.length;mt++){let At=rt[mt];ge(At,X,H),q.add(At)}else ge(rt,X,H),q.add(rt)}),p=M.pop(),q},this.compileAsync=function(E,V,X=null){let q=this.compile(E,V,X);return new Promise(H=>{function rt(){if(q.forEach(function(mt){Tt.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){H(E);return}setTimeout(rt,10)}kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let oe=null;function $n(E){oe&&oe(E)}function On(){Li.stop()}function Fh(){Li.start()}let Li=new Ed;Li.setAnimationLoop($n),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){oe=E,ot.setAnimationLoop(E),E===null?Li.stop():Li.start()},ot.addEventListener("sessionstart",On),ot.addEventListener("sessionend",Fh),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(V),V=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,V,R),p=Pt.get(E,M.length),p.init(V),M.push(p),j.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),bt.setFromProjectionMatrix(j,Ln,V.reversedDepth),Y=this.localClippingEnabled,Ot=lt.init(this.clippingPlanes,Y),m=Z.get(E,b.length),m.init(),b.push(m),ot.enabled===!0&&ot.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Hc(rt,V,-1/0,y.sortObjects)}Hc(E,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,K),Ut=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ut&&Lt.addToRenderList(m,E),this.info.render.frame++,Ot===!0&&lt.beginShadows();let X=p.state.shadowsArray;Ct.render(X,E,V),Ot===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,H=m.transmissive;if(p.setupLights(),V.isArrayCamera){let rt=V.cameras;if(H.length>0)for(let mt=0,At=rt.length;mt<At;mt++){let Mt=rt[mt];Bh(q,H,E,Mt)}Ut&&Lt.render(E);for(let mt=0,At=rt.length;mt<At;mt++){let Mt=rt[mt];Oh(m,E,Mt,Mt.viewport)}}else H.length>0&&Bh(q,H,E,V),Ut&&Lt.render(E),Oh(m,E,V);R!==null&&C===0&&(Yt.updateMultisampleRenderTarget(R),Yt.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,V),pt.resetDefaultState(),x=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],Ot===!0&&lt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Hc(E,V,X,q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||bt.intersectsSprite(E)){q&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let mt=G.update(E),At=E.material;At.visible&&m.push(E,mt,At,X,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||bt.intersectsObject(E))){let mt=G.update(E),At=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Et.copy(mt.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(At)){let Mt=mt.groups;for(let zt=0,Gt=Mt.length;zt<Gt;zt++){let Nt=Mt[zt],ne=At[Nt.materialIndex];ne&&ne.visible&&m.push(E,mt,ne,X,Et.z,Nt)}}else At.visible&&m.push(E,mt,At,X,Et.z,null)}}let rt=E.children;for(let mt=0,At=rt.length;mt<At;mt++)Hc(rt[mt],V,X,q)}function Oh(E,V,X,q){let H=E.opaque,rt=E.transmissive,mt=E.transparent;p.setupLightsView(X),Ot===!0&&lt.setGlobalState(y.clippingPlanes,X),q&&yt.viewport(A.copy(q)),H.length>0&&ba(H,V,X),rt.length>0&&ba(rt,V,X),mt.length>0&&ba(mt,V,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Bh(E,V,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new wn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?ci:gn,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let rt=p.state.transmissionRenderTarget[q.id],mt=q.viewport||A;rt.setSize(mt.z*y.transmissionResolutionScale,mt.w*y.transmissionResolutionScale);let At=y.getRenderTarget(),Mt=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(D),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ut&&Lt.render(X);let Gt=y.toneMapping;y.toneMapping=Dn;let Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ot===!0&&lt.setGlobalState(y.clippingPlanes,q),ba(E,X,q),Yt.updateMultisampleRenderTarget(rt),Yt.updateRenderTargetMipmap(rt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,Ae=V.length;de<Ae;de++){let _e=V[de],fe=_e.object,Bt=_e.geometry,we=_e.material,re=_e.group;if(we.side===be&&fe.layers.test(q.layers)){let un=we.side;we.side=tn,we.needsUpdate=!0,zh(fe,X,q,Bt,we,re),we.side=un,we.needsUpdate=!0,ne=!0}}ne===!0&&(Yt.updateMultisampleRenderTarget(rt),Yt.updateRenderTargetMipmap(rt))}y.setRenderTarget(At,Mt,zt),y.setClearColor(D,O),Nt!==void 0&&(q.viewport=Nt),y.toneMapping=Gt}function ba(E,V,X){let q=V.isScene===!0?V.overrideMaterial:null;for(let H=0,rt=E.length;H<rt;H++){let mt=E[H],At=mt.object,Mt=mt.geometry,zt=mt.group,Gt=mt.material;Gt.allowOverride===!0&&q!==null&&(Gt=q),At.layers.test(X.layers)&&zh(At,V,X,Mt,Gt,zt)}}function zh(E,V,X,q,H,rt){E.onBeforeRender(y,V,X,q,H,rt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(y,V,X,q,E,rt),H.transparent===!0&&H.side===be&&H.forceSinglePass===!1?(H.side=tn,H.needsUpdate=!0,y.renderBufferDirect(X,V,q,H,E,rt),H.side=ei,H.needsUpdate=!0,y.renderBufferDirect(X,V,q,H,E,rt),H.side=be):y.renderBufferDirect(X,V,q,H,E,rt),E.onAfterRender(y,V,X,q,H,rt)}function Sa(E,V,X){V.isScene!==!0&&(V=dt);let q=Tt.get(E),H=p.state.lights,rt=p.state.shadowsArray,mt=H.state.version,At=J.getParameters(E,H.state,rt,V,X),Mt=J.getProgramCacheKey(At),zt=q.programs;q.environment=E.isMeshStandardMaterial?V.environment:null,q.fog=V.fog,q.envMap=(E.isMeshStandardMaterial?Se:Re).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",Q),zt=new Map,q.programs=zt);let Gt=zt.get(Mt);if(Gt!==void 0){if(q.currentProgram===Gt&&q.lightsStateVersion===mt)return Vh(E,At),Gt}else At.uniforms=J.getUniforms(E),E.onBeforeCompile(At,y),Gt=J.acquireProgram(At,Mt),zt.set(Mt,Gt),q.uniforms=At.uniforms;let Nt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=lt.uniform),Vh(E,At),q.needsLights=rf(E),q.lightsStateVersion=mt,q.needsLights&&(Nt.ambientLightColor.value=H.state.ambient,Nt.lightProbe.value=H.state.probe,Nt.directionalLights.value=H.state.directional,Nt.directionalLightShadows.value=H.state.directionalShadow,Nt.spotLights.value=H.state.spot,Nt.spotLightShadows.value=H.state.spotShadow,Nt.rectAreaLights.value=H.state.rectArea,Nt.ltc_1.value=H.state.rectAreaLTC1,Nt.ltc_2.value=H.state.rectAreaLTC2,Nt.pointLights.value=H.state.point,Nt.pointLightShadows.value=H.state.pointShadow,Nt.hemisphereLights.value=H.state.hemi,Nt.directionalShadowMap.value=H.state.directionalShadowMap,Nt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Nt.spotShadowMap.value=H.state.spotShadowMap,Nt.spotLightMatrix.value=H.state.spotLightMatrix,Nt.spotLightMap.value=H.state.spotLightMap,Nt.pointShadowMap.value=H.state.pointShadowMap,Nt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=Gt,q.uniformsList=null,Gt}function kh(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=js.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Vh(E,V){let X=Tt.get(E);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function nf(E,V,X,q,H){V.isScene!==!0&&(V=dt),Yt.resetTextureUnits();let rt=V.fog,mt=q.isMeshStandardMaterial?V.environment:null,At=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vi,Mt=(q.isMeshStandardMaterial?Se:Re).get(q.envMap||mt),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Gt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Nt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,de=!!X.morphAttributes.color,Ae=Dn;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,fe=_e!==void 0?_e.length:0,Bt=Tt.get(q),we=p.state.lights;if(Ot===!0&&(Y===!0||E!==_)){let Ke=E===_&&q.id===x;lt.setState(q,E,Ke)}let re=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==we.state.version||Bt.outputColorSpace!==At||H.isBatchedMesh&&Bt.batching===!1||!H.isBatchedMesh&&Bt.batching===!0||H.isBatchedMesh&&Bt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Bt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Bt.instancing===!1||!H.isInstancedMesh&&Bt.instancing===!0||H.isSkinnedMesh&&Bt.skinning===!1||!H.isSkinnedMesh&&Bt.skinning===!0||H.isInstancedMesh&&Bt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Bt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Bt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Bt.instancingMorph===!1&&H.morphTexture!==null||Bt.envMap!==Mt||q.fog===!0&&Bt.fog!==rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==lt.numPlanes||Bt.numIntersection!==lt.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Gt||Bt.morphTargets!==Nt||Bt.morphNormals!==ne||Bt.morphColors!==de||Bt.toneMapping!==Ae||Bt.morphTargetsCount!==fe)&&(re=!0):(re=!0,Bt.__version=q.version);let un=Bt.currentProgram;re===!0&&(un=Sa(q,V,H));let gs=!1,dn=!1,yr=!1,Te=un.getUniforms(),Mn=Bt.uniforms;if(yt.useProgram(un.program)&&(gs=!0,dn=!0,yr=!0),q.id!==x&&(x=q.id,dn=!0),gs||_!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(U,"projectionMatrix",E.projectionMatrix),Te.setValue(U,"viewMatrix",E.matrixWorldInverse);let sn=Te.map.cameraPosition;sn!==void 0&&sn.setValue(U,it.setFromMatrixPosition(E.matrixWorld)),St.logarithmicDepthBuffer&&Te.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),_!==E&&(_=E,dn=!0,yr=!0)}if(H.isSkinnedMesh){Te.setOptional(U,H,"bindMatrix"),Te.setOptional(U,H,"bindMatrixInverse");let Ke=H.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Te.setValue(U,"boneTexture",Ke.boneTexture,Yt))}H.isBatchedMesh&&(Te.setOptional(U,H,"batchingTexture"),Te.setValue(U,"batchingTexture",H._matricesTexture,Yt),Te.setOptional(U,H,"batchingIdTexture"),Te.setValue(U,"batchingIdTexture",H._indirectTexture,Yt),Te.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Te.setValue(U,"batchingColorTexture",H._colorsTexture,Yt));let bn=X.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&at.update(H,X,un),(dn||Bt.receiveShadow!==H.receiveShadow)&&(Bt.receiveShadow=H.receiveShadow,Te.setValue(U,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Mn.envMap.value=Mt,Mn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&V.environment!==null&&(Mn.envMapIntensity.value=V.environmentIntensity),dn&&(Te.setValue(U,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&sf(Mn,yr),rt&&q.fog===!0&&nt.refreshFogUniforms(Mn,rt),nt.refreshMaterialUniforms(Mn,q,z,W,p.state.transmissionRenderTarget[E.id]),js.upload(U,kh(Bt),Mn,Yt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(js.upload(U,kh(Bt),Mn,Yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(U,"center",H.center),Te.setValue(U,"modelViewMatrix",H.modelViewMatrix),Te.setValue(U,"normalMatrix",H.normalMatrix),Te.setValue(U,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ke=q.uniformsGroups;for(let sn=0,Gc=Ke.length;sn<Gc;sn++){let Di=Ke[sn];jt.update(Di,un),jt.bind(Di,un)}}return un}function sf(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function rf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,V,X){let q=Tt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Tt.get(E.texture).__webglTexture=V,Tt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let X=Tt.get(E);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let af=U.createFramebuffer();this.setRenderTarget=function(E,V=0,X=0){R=E,w=V,C=X;let q=!0,H=null,rt=!1,mt=!1;if(E){let Mt=Tt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Mt.__webglFramebuffer===void 0)Yt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Yt.rebindTextures(E,Tt.get(E.texture).__webglTexture,Tt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Nt=E.depthTexture;if(Mt.__boundDepthTexture!==Nt){if(Nt!==null&&Tt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(mt=!0);let Gt=Tt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[V])?H=Gt[V][X]:H=Gt[V],rt=!0):E.samples>0&&Yt.useMultisampledRTT(E)===!1?H=Tt.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?H=Gt[X]:H=Gt,A.copy(E.viewport),I.copy(E.scissor),L=E.scissorTest}else A.copy(et).multiplyScalar(z).floor(),I.copy(ct).multiplyScalar(z).floor(),L=ht;if(X!==0&&(H=af),yt.bindFramebuffer(U.FRAMEBUFFER,H)&&q&&yt.drawBuffers(E,H),yt.viewport(A),yt.scissor(I),yt.setScissorTest(L),rt){let Mt=Tt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Mt.__webglTexture,X)}else if(mt){let Mt=V;for(let zt=0;zt<E.textures.length;zt++){let Gt=Tt.get(E.textures[zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+zt,Gt.__webglTexture,X,Mt)}}else if(E!==null&&X!==0){let Mt=Tt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mt.__webglTexture,X)}x=-1},this.readRenderTargetPixels=function(E,V,X,q,H,rt,mt,At=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt){yt.bindFramebuffer(U.FRAMEBUFFER,Mt);try{let zt=E.textures[At],Gt=zt.format,Nt=zt.type;if(!St.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-q&&X>=0&&X<=E.height-H&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(V,X,q,H,Dt.convert(Gt),Dt.convert(Nt),rt))}finally{let zt=R!==null?Tt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,V,X,q,H,rt,mt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Tt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(Mt=Mt[mt]),Mt)if(V>=0&&V<=E.width-q&&X>=0&&X<=E.height-H){yt.bindFramebuffer(U.FRAMEBUFFER,Mt);let zt=E.textures[At],Gt=zt.format,Nt=zt.type;if(!St.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+At),U.readPixels(V,X,q,H,Dt.convert(Gt),Dt.convert(Nt),0);let de=R!==null?Tt.get(R).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,de);let Ae=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qu(U,Ae,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ne),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(ne),U.deleteSync(Ae),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,X=0){let q=Math.pow(2,-X),H=Math.floor(E.image.width*q),rt=Math.floor(E.image.height*q),mt=V!==null?V.x:0,At=V!==null?V.y:0;Yt.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,mt,At,H,rt),yt.unbindTexture()};let of=U.createFramebuffer(),cf=U.createFramebuffer();this.copyTextureToTexture=function(E,V,X=null,q=null,H=0,rt=null){rt===null&&(H!==0?(Ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=H,H=0):rt=0);let mt,At,Mt,zt,Gt,Nt,ne,de,Ae,_e=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(X!==null)mt=X.max.x-X.min.x,At=X.max.y-X.min.y,Mt=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Gt=X.min.y,Nt=X.isBox3?X.min.z:0;else{let bn=Math.pow(2,-H);mt=Math.floor(_e.width*bn),At=Math.floor(_e.height*bn),E.isDataArrayTexture?Mt=_e.depth:E.isData3DTexture?Mt=Math.floor(_e.depth*bn):Mt=1,zt=0,Gt=0,Nt=0}q!==null?(ne=q.x,de=q.y,Ae=q.z):(ne=0,de=0,Ae=0);let fe=Dt.convert(V.format),Bt=Dt.convert(V.type),we;V.isData3DTexture?(Yt.setTexture3D(V,0),we=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Yt.setTexture2DArray(V,0),we=U.TEXTURE_2D_ARRAY):(Yt.setTexture2D(V,0),we=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let re=U.getParameter(U.UNPACK_ROW_LENGTH),un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gs=U.getParameter(U.UNPACK_SKIP_PIXELS),dn=U.getParameter(U.UNPACK_SKIP_ROWS),yr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_e.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_e.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Nt);let Te=E.isDataArrayTexture||E.isData3DTexture,Mn=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let bn=Tt.get(E),Ke=Tt.get(V),sn=Tt.get(bn.__renderTarget),Gc=Tt.get(Ke.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let Di=0;Di<Mt;Di++)Te&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(E).__webglTexture,H,Nt+Di),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(V).__webglTexture,rt,Ae+Di)),U.blitFramebuffer(zt,Gt,mt,At,ne,de,mt,At,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Tt.has(E)){let bn=Tt.get(E),Ke=Tt.get(V);yt.bindFramebuffer(U.READ_FRAMEBUFFER,of),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,cf);for(let sn=0;sn<Mt;sn++)Te?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bn.__webglTexture,H,Nt+sn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bn.__webglTexture,H),Mn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ke.__webglTexture,rt,Ae+sn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ke.__webglTexture,rt),H!==0?U.blitFramebuffer(zt,Gt,mt,At,ne,de,mt,At,U.COLOR_BUFFER_BIT,U.NEAREST):Mn?U.copyTexSubImage3D(we,rt,ne,de,Ae+sn,zt,Gt,mt,At):U.copyTexSubImage2D(we,rt,ne,de,zt,Gt,mt,At);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(we,rt,ne,de,Ae,mt,At,Mt,fe,Bt,_e.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(we,rt,ne,de,Ae,mt,At,Mt,fe,_e.data):U.texSubImage3D(we,rt,ne,de,Ae,mt,At,Mt,fe,Bt,_e):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,rt,ne,de,mt,At,fe,Bt,_e.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,rt,ne,de,_e.width,_e.height,fe,_e.data):U.texSubImage2D(U.TEXTURE_2D,rt,ne,de,mt,At,fe,Bt,_e);U.pixelStorei(U.UNPACK_ROW_LENGTH,re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gs),U.pixelStorei(U.UNPACK_SKIP_ROWS,dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,yr),rt===0&&V.generateMipmaps&&U.generateMipmap(we),yt.unbindTexture()},this.initRenderTarget=function(E){Tt.get(E).__webglFramebuffer===void 0&&Yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Yt.setTextureCube(E,0):E.isData3DTexture?Yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Yt.setTexture2DArray(E,0):Yt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var kv=new $i(-1,1,1,-1,0,1),uh=class extends xe{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},Vv=new uh,_c=class{constructor(t){this._mesh=new Ft(Vv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var yc={x0:-34,x1:34,y0:0,y1:53,z0:-23,z1:30,W:49.7,sand:5},R1=[[-16,94,4,11,5,10],[-11,94,8,7,3.6,7],[-20,98,1,7,6,7],[-17,104,0,6,6,6],[-23,101,3,7,2.6,6],[-15,110,-1,6,6,6],[-21,114,0,7,2.6,6],[-13,116.5,0,7,3.6,7],[-3,116,0,8,1.9,6.5],[6,115.6,0,7,1.7,6],[11.5,116,0,4.4,1.8,5],[16,94,9,9.5,5,7],[25,95,3,8,5,8],[28,96,0,6,5,6],[21,100,1,7,5,6],[24,104,-1,5.4,4.6,5],[22.5,107.5,-1,3.6,3,3.6]].map(i=>[i[0],i[1]-88,i[2],i[3],i[4],i[5]]);var ha=[-20,9.3,3],er=[16.6,6.6,11.5];var Nn=yc.W,nr=new F(0,112,3),ae={uT:{value:0},uSpotM:{value:new Xt},uCau:{value:null},uSdf:{value:null},uLampC:{value:new It},uLampP:{value:nr},uFluo:{value:0},uFogC:{value:new It},uAbs:{value:new F(.0085,.0042,.003)},uSct:{value:.011},uEnvC:{value:null},uRoom:{value:null},uRoomB:{value:1},uCap:{value:0},uPlayer:{value:new F(0,-99,0)},uAgi:{value:1}},ph={ultra:{pr:2,msaa:4,shadow:4096,refl:.6,vol:28,dof:1,cau:640,grid:200,dens:1,bloom:6},hoch:{pr:1.5,msaa:4,shadow:2048,refl:.5,vol:20,dof:1,cau:512,grid:160,dens:1,bloom:6},mittel:{pr:1.25,msaa:4,shadow:2048,refl:0,vol:12,dof:0,cau:384,grid:120,dens:.7,bloom:5},tief:{pr:1,msaa:0,shadow:1024,refl:0,vol:7,dof:0,cau:256,grid:84,dens:.45,bloom:4}},dh="vec3 wav(vec2 p,float t){ p+=.7*sin(p.yx*.21+t*vec2(.6,.47)); vec3 r=vec3(0.); float a=.4,l=15.; for(int i=0;i<8;i++){ float k=6.2832/l; vec2 d=vec2(cos(a),sin(a)); float ph=dot(d,p)*k-t*sqrt(981.*k)*.42+a*3.; float s=.05; r.xy+=d*s*cos(ph); r.z+=s/k*sin(ph); a+=2.39996; l*=.74; } return r; }",fh=`uniform float uT,uFluo,uSct,uCap; uniform mat4 uSpotM; uniform sampler2D uCau; uniform highp sampler3D uSdf; uniform vec3 uLampC,uLampP,uFogC,uAbs,uPlayer;
float sd(vec3 p){ vec3 q=(p-vec3(-35.,0.,-24.))/vec3(70.,52.,55.); return (texture(uSdf,clamp(q,.001,.999)).r*255.-128.)*.1; }
vec3 lampAt(vec3 p,float lod){ vec4 c=uSpotM*vec4(p,1.); vec3 k=textureLod(uCau,c.xy/c.w,lod).rgb; float d=distance(p,uLampP); return uLampC*k*(11025./(d*d)); }
vec3 water(vec3 c,vec3 p){ vec3 v=p-cameraPosition; float d=length(v); vec3 dir=v/max(d,1e-3); float up=clamp(mix(p.y,cameraPosition.y,.5)/${Nn.toFixed(1)},0.,1.); vec3 f=uFogC*(.28+.9*up*up)*(1.+.7*max(dir.y,0.)); return c*exp(-uAbs*d)+f*(1.-exp(-uSct*d)); }`,hi=`float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`,Hv=0;function Ee(i,t={}){let e=t.key||"w"+Hv++,n={...t.uni||{}};return n.uFl={value:t.fluo||0},n.uTr={value:t.trans||0},i.userData.un=n,i.onBeforeCompile=s=>{Object.assign(s.uniforms,ae,n),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uT; uniform vec3 uPlayer; ${t.vpars||""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t.vnrm||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${t.vert||""}`).replace("#include <project_vertex>",`#include <project_vertex>
 vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
#endif
 vW=(modelMatrix*wq).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; uniform float uFl,uTr; ${fh} ${t.pars||""}`).replace("#include <color_fragment>",`#include <color_fragment>
${t.color||""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${t.rough||""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t.nrm||""}`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
 { vec3 wn=inverseTransformDirection(normal,viewMatrix); float ao=${t.ao||"clamp(1.-.5*max(0.,1.-sd(vW+wn*1.2)/1.2)-.32*max(0.,1.-sd(vW+wn*3.5)/3.5)-.2*max(0.,1.-sd(vW+wn*7.)/7.),.12,1.)"};
  reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao;
  if(uTr>0.||uFl>0.){ vec3 la=lampAt(vW,2.5)*mix(.35,1.,ao); vec3 vd=normalize(vW-cameraPosition); float bk=.35+.9*pow(clamp(dot(vd,normalize(uLampP-vW)),0.,1.),2.)+.25*(1.-abs(dot(vd,wn)));
   reflectedLight.indirectDiffuse+=diffuseColor.rgb*la*uTr*bk*.13; totalEmissiveRadiance+=diffuseColor.rgb*diffuseColor.rgb*uFl*uFluo*(.2+.8*ao)*(.35+.65*smoothstep(-.6,.9,wn.y))*(.8+.4*(1.-abs(dot(vd,wn)))); } }`).replace("#include <fog_fragment>","gl_FragColor.rgb=water(gl_FragColor.rgb,vW);")},i.customProgramCacheKey=()=>e,i}var Id=`float fres(float ci,float n){ float s2=n*n*(1.-ci*ci); if(s2>=1.) return 1.; float ct=sqrt(1.-s2); float a=(n*ci-ct)/(n*ci+ct),b=(ci-n*ct)/(ci+n*ct); return .5*(a*a+b*b); }
uniform sampler2D uRoom; uniform samplerCube uEnvC; uniform float uRoomB;
vec3 room(vec3 d,float lod){ vec2 uv=vec2(fract(atan(d.x,d.z)/6.28318+.32),.5+asin(clamp(d.y,-1.,1.))/3.14159); vec3 c=textureLod(uRoom,uv,lod).rgb; return c*c*(1.+2.5*smoothstep(.8,1.,c.g))*uRoomB; }
vec3 boxEnv(vec3 p,vec3 r,float lod){ vec3 a=(vec3(34.,${Nn},30.)-p)/r,b=(vec3(-34.,4.,-23.)-p)/r,m=max(a,b); float t=min(min(m.x,m.y),m.z); vec3 h=p+r*t-vec3(0.,27.,8.); return textureLod(uEnvC,vec3(-h.x,h.yz),lod).rgb; }`,Mc=class{constructor(t,e){let n=this.R=new vc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});n.toneMapping=Dn,n.shadowMap.enabled=!0,n.shadowMap.type=bo,n.shadowMap.autoUpdate=!1,n.info.autoReset=!1,this.scene=new ks,this.cam=new Ue(60,1,.12,260),this.scene.background=new It(0);let s=this.lamp=new Qr("#fff",1,0,32*Math.PI/180,.25,2);s.position.copy(nr),s.target.position.set(0,0,3.01),s.castShadow=!0,s.shadow.camera.near=58,s.shadow.camera.far=116,s.shadow.bias=-6e-4,s.shadow.normalBias=.09,s.shadow.radius=2.2,this.hemi=new Kr("#7fb4ff","#6b5a48",1),this.front=new ea("#ffe9cf",.4),this.front.position.set(8,34,60),this.scene.add(s,s.target,this.hemi,this.front),this.fsq=new _c,this.scale=1,this.hour=12,this.exposure=1,this.fisheye=0,this.focus=12,this.hit=0,this.dofK=1,this.buildSurface(),this.buildPost(),this.setTier(e)}shader(t,e,n={}){return new Pe({vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,...n})}rt(t,e,n={}){return new wn(Math.max(1,t|0),Math.max(1,e|0),{type:ci,depthBuffer:!1,...n})}setTier(t){let e=this.q=ph[t];this.tier=t;let n=this.lamp;n.shadow.mapSize.set(e.shadow,e.shadow),n.shadow.map?.dispose(),n.shadow.map=null,this.cauRaw?.dispose(),this.cauRaw=this.rt(e.cau,e.cau),this.cauRT?.dispose(),this.cauRT=this.rt(e.cau,e.cau,{generateMipmaps:!0,minFilter:ln}),n.map=this.cauRT.texture,ae.uCau.value=this.cauRT.texture,this.cauMesh?.geometry.dispose();let s=e.grid,r=new Qe(1.16,1.16,s,s);r.translate(.5,.5,0),this.cauMesh||=new Ft(r,this.cauMat),this.cauMesh.geometry=r,this.cauMesh.frustumCulled=!1,this.cauScene||=new ks().add(this.cauMesh),this.cam.layers.mask=t==="tief"?5:3,this.scene.traverse(a=>{a.material?.userData?.un&&(a.material.needsUpdate=!0)}),this.resize()}resize(){let t=innerWidth,e=innerHeight,n=this.q;this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let s=Math.min(devicePixelRatio||1,n.pr)*this.scale;this.R.setPixelRatio(1),this.R.setSize(t*s|0,e*s|0,!1);let r=this.w=t*s|0,a=this.h=e*s|0;for(let o of["main","half","half2","refl","ldr"])this[o]?.dispose();this.mips?.forEach(o=>o.dispose()),this.main=this.rt(r,a,{samples:n.msaa,depthBuffer:!0,depthTexture:new Xi(r,a,Wn)}),this.half=this.rt(r/2,a/2),this.half2=this.rt(r/2,a/2),this.refl=n.refl?this.rt(r*n.refl,a*n.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:ln}):null,this.mips=[];for(let o=1;o<=n.bloom;o++)this.mips.push(this.rt(r>>o,a>>o));this.surfM.uniforms.uRefl.value=this.refl?.texture||null,this.surfM.uniforms.uHasR.value=this.refl?1:0}setScale(t){t=Math.max(.5,Math.min(1,t)),Math.abs(t-this.scale)>.04&&(this.scale=t,this.resize())}buildSurface(){this.cauMat=new Pe({uniforms:{uT:ae.uT,uAgi:ae.uAgi,uO:{value:new vt},uX:{value:new vt},uY:{value:new vt},uN:{value:512},uK:{value:7}},blending:So,blendSrc:na,blendDst:na,blendEquation:kn,depthTest:!1,depthWrite:!1,side:be,vertexShader:`uniform float uT,uAgi,uK; uniform vec2 uO,uX,uY; varying vec2 vO; ${dh} void main(){ vec2 uv=position.xy, p=uO+uX*uv.x+uY*uv.y; vec3 w=wav(p,uT); vec2 o=-w.xy*uK*uAgi; float det=uX.x*uY.y-uX.y*uY.x; vec2 n=uv+vec2(o.x*uY.y-o.y*uY.x,uX.x*o.y-uX.y*o.x)/det; vO=uv; gl_Position=vec4(n*2.-1.,0.,1.); }`,fragmentShader:"uniform float uN; varying vec2 vO; uniform vec3 uCh; void main(){ vec2 a=dFdx(vO),b=dFdy(vO); float k=abs(a.x*b.y-a.y*b.x)*uN*uN; gl_FragColor=vec4(uCh*min(k,5.),1.); }"}),this.cauMat.uniforms.uCh={value:new F},this.surfM=new Pe({side:be,uniforms:{...ae,uRefl:{value:null},uHasR:{value:0},uTM:{value:new Xt},uLedC:{value:new It}},vertexShader:`varying vec3 vW; varying vec4 vR; uniform float uT; uniform mat4 uTM; ${dh} void main(){ vec3 p=position; p.y+=wav(p.xz,uT).z*.6; vW=p; vR=uTM*vec4(p,1.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vW; varying vec4 vR; uniform sampler2D uRefl; uniform float uHasR,uAgi; uniform vec3 uLedC; ${fh} ${Id} ${dh}
      void main(){ vec3 w=wav(vW.xz,uT); vec2 g=w.xy*uAgi*1.1; vec3 n=normalize(vec3(g.x,-1.,g.y)); vec3 v=normalize(vW-cameraPosition); float ci=clamp(-dot(v,n),0.,1.); float F=fres(ci,1.34); vec3 r=reflect(v,n); r.y=min(r.y,-.02);
       vec3 R=uHasR>.5?textureLod(uRefl,vR.xy/vR.w+g*vec2(.16,.16),1.).rgb:boxEnv(vW,normalize(r),0.); vec3 Tr=vec3(0.); vec3 t=refract(v,n,1.34);
       if(F<1.){ vec3 h=vW+t*((63.-vW.y)/max(t.y,.02)); vec2 q=h.xz-vec2(0.,3.); float box=smoothstep(9.2,8.8,max(abs(q.x),abs(q.y))); vec2 c=fract(q/2.35+.5)-.5; float inn=smoothstep(6.4,6.1,max(abs(q.x),abs(q.y))); float led=smoothstep(.34,.16,length(c))*inn; Tr=room(t,2.)*.35; Tr=mix(Tr,vec3(.012)+uLedC*(led*14.+inn*1.3),box); Tr+=uLedC*.5*exp(-length(q)*.09); }
       vec3 c=mix(Tr,R*.94,F)+uLedC*.02*pow(max(w.z*2.,0.),2.); gl_FragColor=vec4(water(c,vW),1.); }`});let t=new Qe(68,53,90,70);t.rotateX(Math.PI/2),t.translate(0,Nn,3.5),this.surf=new Ft(t,this.surfM),this.surf.frustumCulled=!1,this.scene.add(this.surf),this.glassM=new Pe({side:be,uniforms:{...ae},vertexShader:"varying vec3 vW,vN; void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",fragmentShader:`varying vec3 vW,vN; ${fh} ${Id} ${hi} void main(){ vec3 n=normalize(vN),v=normalize(vW-cameraPosition); if(dot(n,v)>0.) n=-n; float ci=clamp(-dot(v,n),0.,1.); float F=uCap>.5?0.:fres(ci,1.34); vec3 R=uCap>.5?vec3(0.):boxEnv(vW,reflect(v,n)+1e-4,0.); vec3 t=refract(v,n,1.34); vec3 Tr=F<1.?room(normalize(t),1.2):vec3(0.);
       float e=min(min(34.-abs(vW.x)+step(33.5,abs(vW.x))*9.,abs(vW.z-3.5)<26.4?26.5-abs(vW.z-3.5)+step(26.,vW.z-3.5)*9.:9.),9.); float film=vn(vW*.35)*vn(vW*1.3+4.); float low=smoothstep(12.,4.,vW.y); vec3 la=lampAt(vW,3.); vec3 dirt=vec3(.32,.36,.2)*la*(.012+film*.05*low+.02*smoothstep(${(Nn-1.2).toFixed(1)},${Nn},vW.y)); float spk=step(.9965,h31(floor(vW*3.1)))*smoothstep(.45,.1,length(fract(vW*3.1)-.5)); dirt+=vec3(.5,.42,.45)*la*spk*.12;
       vec3 c=mix(Tr,R*.93,F)+dirt; c=mix(vec3(.004),c,smoothstep(.1,.5,e)); gl_FragColor=vec4(water(c,vW),1.); }`});let e=(n,s,r,a,o,c)=>{let l=new Ft(new Qe(n,s),this.glassM);return l.position.set(r,a,o),l.rotation.y=c,this.scene.add(l),l};this.glass=[e(68,50,0,25,30,Math.PI),e(53,50,-34,25,3.5,Math.PI/2),e(53,50,34,25,3.5,-Math.PI/2)],this.cube=new Gi(384,{type:ci,generateMipmaps:!0,minFilter:ln}),this.cubeCam=new Bs(.5,200,this.cube),this.cubeCam.position.set(0,27,8),this.cubeCam.children.forEach(n=>n.layers.enable(1)),this.cubeCam.layers.enable(1),this.scene.add(this.cubeCam),this.black=new Gi(4),ae.uEnvC.value=this.black.texture,this.vcam=new Ue}buildPost(){this.cblM=this.shader("uniform sampler2D tI; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){ float k=exp(-float(i*i+j*j)*.42); c+=texture2D(tI,vUv+vec2(i,j)*uPx).rgb*k; w+=k; } c/=w; float l=dot(c,vec3(.33)); c=mix(vec3(l),c,.7); c=mix(vec3(.8),c,.78); gl_FragColor=vec4(c*2.6/(1.6+c),1.); }",{tI:{value:null},uPx:{value:new vt}});let t="uniform sampler2D tD; uniform mat4 uPI; uniform vec2 uNF; varying vec2 vUv; float lin(vec2 uv){ float z=texture2D(tD,uv).r*2.-1.; return 2.*uNF.x*uNF.y/(uNF.y+uNF.x-z*(uNF.y-uNF.x)); } vec3 vp(vec2 uv){ float d=lin(uv); vec4 p=uPI*vec4(uv*2.-1.,0.,1.); return vec3(p.xy/p.w/(-p.z/p.w)*d,-d); }",e=()=>({tD:{value:null},uPI:{value:new Xt},uNF:{value:new vt}});this.volM=this.shader(`#include <packing>
      ${t} uniform mat4 uCW,uSpotM; uniform sampler2D uCau,tS; uniform vec3 uLampC,uLampP,uCP; uniform float uFr,uSt; uniform vec2 uRes;
      float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
      void main(){ vec3 P=vp(vUv); float nz=ign(gl_FragCoord.xy+uFr*5.588); vec3 N=normalize(cross(dFdx(P),dFdy(P))); float d=-P.z,R=min(2.6,d*.22),occ=0.; float px=R/d*.9; for(int i=0;i<10;i++){ float a=float(i)*2.4+nz*6.283,r=sqrt((float(i)+nz)/10.); vec2 o=vec2(cos(a),sin(a)*uRes.x/uRes.y)*r*px; vec3 q=vp(vUv+o)-P; float l=length(q); occ+=max(0.,dot(q,N)/(l+.05)-.12)*smoothstep(R*1.6,R*.3,l); } float ao=clamp(1.-occ*.2,0.,1.);
       vec3 wd=(uCW*vec4(P,1.)).xyz-uCP; float L=length(wd); vec3 dir=wd/L; float mx=min(L,85.),st=mx/uSt; vec3 s=vec3(0.); float mu=dot(dir,vec3(0.,1.,0.)); float ph=.35+.9*pow(max(mu,0.),3.)+.35*pow(max(-mu,0.),2.); float x=st*nz; for(float i=0.;i<uSt;i++){ vec3 p=uCP+dir*x; vec4 c=uSpotM*vec4(p,1.); c.xyz/=c.w; float sh=step(c.z-.0008,unpackRGBAToDepth(texture2D(tS,c.xy))); vec3 k=textureLod(uCau,c.xy,1.6).rgb; float dl=distance(p,uLampP); if(p.y<${Nn}) s+=k*k*sh*exp(-x*.012)*(11025./(dl*dl)); x+=st; } gl_FragColor=vec4(s*st*uLampC*ph*vec3(.5,.8,1.),ao); }`,{...e(),uCW:{value:null},uSpotM:ae.uSpotM,uCau:ae.uCau,tS:{value:null},uLampC:ae.uLampC,uLampP:ae.uLampP,uCP:{value:new F},uFr:{value:0},uSt:{value:16},uRes:{value:new vt}}),this.blurM=this.shader(`${t} uniform sampler2D tI; uniform vec2 uPx; void main(){ float d=lin(vUv); vec4 s=vec4(0.); float w=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){ vec2 u=vUv+vec2(i,j)*uPx; float k=exp(-abs(lin(u)-d)*2./(1.+d*.1)); s+=texture2D(tI,u)*k; w+=k; } gl_FragColor=s/max(w,1e-3); }`,{...e(),tI:{value:null},uPx:{value:new vt}}),this.dnM=this.shader("uniform sampler2D tI; uniform vec2 uPx; uniform float uF; varying vec2 vUv; vec3 s(float x,float y){ return min(texture2D(tI,vUv+vec2(x,y)*uPx).rgb,vec3(24.)); } void main(){ vec3 c=s(0.,0.)*.125+(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125+(s(0.,-2.)+s(-2.,0.)+s(2.,0.)+s(0.,2.))*.0625+(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125; if(uF>.5){ float l=max(c.r,max(c.g,c.b)); c*=max(l-1.05,0.)/max(l,1e-3); } gl_FragColor=vec4(c,1.); }",{tI:{value:null},uPx:{value:new vt},uF:{value:0}}),this.upM=this.shader("uniform sampler2D tI; uniform vec2 uPx; varying vec2 vUv; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++) c+=texture2D(tI,vUv+vec2(i,j)*uPx).rgb*float((2-abs(i))*(2-abs(j))); gl_FragColor=vec4(c/16.*.82,1.); }",{tI:{value:null},uPx:{value:new vt}},{blending:Zi,transparent:!0}),this.finM=this.shader(`${t} uniform sampler2D tI,tH,tB; uniform float uExp,uFish,uFoc,uDof,uFr,uHit,uAsp,uVol,uSat; uniform vec2 uPx;
      float rnd(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uFr)*43758.5453); }
      vec3 tone(vec3 x){ x*=uExp; float l=dot(x,vec3(.25,.6,.15)); x=mix(vec3(l),x,uSat); vec3 c=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return clamp(c,0.,1.); }
      void main(){ vec2 c=vUv-.5; vec2 a=vec2(uAsp,1.); float r2=dot(c*a,c*a); vec2 uv=uFish>.001?.5+c*(1.+uFish*(r2-.55))*(1./(1.+uFish*.12)):vUv; vec2 ca=c*r2*(.0035+uFish*.02);
       vec3 h; float d=lin(uv); if(uDof>0.){ float co=clamp(abs(1./d-1./uFoc)*uDof,0.,1.)*step(.8,d); float R=co*7.; vec3 s=texture2D(tI,uv).rgb; float w=1.; float j=rnd(uv)*6.28; for(int i=1;i<22;i++){ float t=float(i)*2.39996+j,q=sqrt(float(i)/22.); vec2 u=uv+vec2(cos(t),sin(t))*q*R*uPx; float dd=lin(u); float cc=clamp(abs(1./dd-1./uFoc)*uDof,0.,1.)*7.; float k=dd>d-.6||cc>q*R?1.:0.; k*=step(.01,co); vec3 z=min(texture2D(tI,u).rgb,vec3(12.)); s+=z*k; w+=k; } h=s/w; if(R<1.){ h=mix(vec3(texture2D(tI,uv+ca).r,texture2D(tI,uv).g,texture2D(tI,uv-ca).b),h,R); } } else h=vec3(texture2D(tI,uv+ca).r,texture2D(tI,uv).g,texture2D(tI,uv-ca).b);
       vec4 v=texture2D(tH,uv); h=h*mix(1.,v.a,.85)+v.rgb*uVol; h+=texture2D(tB,uv).rgb*.16; vec3 o=tone(h); o=pow(o,vec3(1./2.2)); o=mix(o,o*o*(3.-2.*o),.22); o*=1.-.5*pow(length(c*vec2(1.05,1.15)),2.6)*2.2; o=mix(o,vec3(.55,.05,.04)*(.4+o),uHit*smoothstep(.2,.8,length(c))); o+=(rnd(vUv)-.5)*.018; gl_FragColor=vec4(o,1.); }`,{...e(),tI:{value:null},tH:{value:null},tB:{value:null},uExp:{value:1},uFish:{value:0},uFoc:{value:10},uDof:{value:0},uFr:{value:0},uHit:{value:0},uAsp:{value:1},uVol:{value:62e-5},uSat:{value:1.12},uPx:{value:new vt}})}blit(t,e){this.fsq.material=t,this.R.setRenderTarget(e),this.fsq.render(this.R)}caustics(){let t=this.lamp,e=this.cauMat.uniforms,n=this.R;if(t.updateMatrixWorld(),t.target.updateMatrixWorld(),t.shadow.updateMatrices(t),ae.uSpotM.value.copy(t.shadow.matrix),!this.aff){let a=t.shadow.matrix.clone().invert(),o=(d,f)=>{let u=new F(d,f,.2).applyMatrix4(a),g=u.sub(nr),v=(Nn-nr.y)/g.y;return new vt(nr.x+g.x*v,nr.z+g.z*v)},c=o(0,0),l=o(1,0),h=o(0,1);e.uO.value.copy(c),e.uX.value.copy(l.sub(c)),e.uY.value.copy(h.sub(c)),this.aff=1}e.uN.value=this.q.cau,n.setRenderTarget(this.cauRaw),n.setClearColor(0,1),n.autoClear=!1,n.clear();let s=this.tier==="tief"?[[1,1,1,9]]:[[1,0,0,8.86],[0,1,0,9],[0,0,1,9.16]];for(let a of s)e.uCh.value.set(a[0],a[1],a[2]),e.uK.value=a[3],n.render(this.cauScene,this.cam);n.autoClear=!0;let r=this.cblM.uniforms;r.tI.value=this.cauRaw.texture,r.uPx.value.set(1/this.q.cau,1/this.q.cau),this.blit(this.cblM,this.cauRT)}capture(){let t=this.R;this.caustics(),t.shadowMap.needsUpdate=!0,ae.uCap.value=1,ae.uEnvC.value=this.black.texture,this.surf.visible=!1;let e=this.scene.environment;this.cubeCam.update(t,this.scene),this.surf.visible=!0,ae.uCap.value=0,ae.uEnvC.value=this.cube.texture,this.pm||=new Qs(t);let n=this.pm.fromCubemap(this.cube.texture);this.scene.environment=n.texture,this.env?.dispose(),this.env=n,t.setRenderTarget(null)}render(t){let{R:e,scene:n,cam:s,q:r}=this;if(e.info.reset(),s.updateMatrixWorld(),this.caustics(),e.shadowMap.needsUpdate=!1,this.refl){let l=this.vcam,h=new F;s.getWorldDirection(h),s.position.y+(h.y+Math.tan(s.fov*.0087)*1.2)*60>Nn&&(l.position.set(s.position.x,2*Nn-s.position.y,s.position.z),l.up.set(0,1,0).applyQuaternion(s.quaternion),l.up.y*=-1,l.lookAt(l.position.x+h.x,l.position.y-h.y,l.position.z+h.z),l.projectionMatrix.copy(s.projectionMatrix),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),l.layers.mask=5,this.surfM.uniforms.uTM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.surf.visible=!1,e.setRenderTarget(this.refl),e.clear(),e.render(n,l),this.surf.visible=!0)}this.surfM.uniforms.uLedC.value.copy(ae.uLampC.value).multiplyScalar(.32),e.shadowMap.needsUpdate=t%2===0||!this.lamp.shadow.map,e.setRenderTarget(this.main),e.clear(),e.render(n,s);let a=l=>{let h=l.uniforms;return h.tD.value=this.main.depthTexture,h.uPI.value.copy(s.projectionMatrixInverse),h.uNF.value.set(s.near,s.far),h},o=a(this.volM);o.uCW.value=s.matrixWorld,o.tS.value=this.lamp.shadow.map.texture,o.uCP.value.copy(s.position),o.uFr.value=t%8,o.uSt.value=r.vol,o.uRes.value.set(this.half.width,this.half.height),this.blit(this.volM,this.half),o=a(this.blurM),o.tI.value=this.half.texture,o.uPx.value.set(1/this.half.width,1/this.half.height),this.blit(this.blurM,this.half2);let c=this.main;this.mips.forEach((l,h)=>{let d=this.dnM.uniforms;d.tI.value=c.texture,d.uPx.value.set(1/c.width,1/c.height),d.uF.value=h?0:1,this.blit(this.dnM,l),c=l}),e.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let h=this.mips[l],d=this.upM.uniforms;d.tI.value=h.texture,d.uPx.value.set(1/h.width,1/h.height),this.blit(this.upM,this.mips[l-1])}e.autoClear=!0,o=a(this.finM),o.tI.value=this.main.texture,o.tH.value=this.half2.texture,o.tB.value=this.mips[0].texture,o.uExp.value=this.exposure,o.uFish.value=this.fisheye,o.uFoc.value=this.focus,o.uDof.value=r.dof?this.dofK:0,o.uFr.value=t%97,o.uHit.value=this.hit,o.uAsp.value=s.aspect,o.uPx.value.set(this.h/900/this.w,this.h/900/this.h),this.blit(this.finM,null)}setHour(t){this.hour=t;let e=Gv,n=0;for(;n<e.length-2&&e[n+1].h<=t;)n++;let s=e[n],r=e[n+1],a=Gl.smoothstep(t,s.h,r.h),o=(d,f)=>d+(f-d)*a,c=d=>new It().setRGB(o(s[d][0],r[d][0]),o(s[d][1],r[d][1]),o(s[d][2],r[d][2])),l=o(s.E,r.E),h=c("lc");this.lamp.color.copy(h),this.lamp.intensity=l*11025,ae.uLampC.value.copy(h).multiplyScalar(l),this.hemi.color.copy(c("hs")),this.hemi.groundColor.copy(c("hg")),this.hemi.intensity=o(s.hi,r.hi),this.front.intensity=o(s.rb,r.rb)*.55,ae.uRoomB.value=o(s.rb,r.rb),ae.uFluo.value=o(s.fl,r.fl),ae.uFogC.value.copy(c("fc")),this.exposure=o(s.ex,r.ex),this.scene.environmentIntensity=1}},Gv=[{h:0,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.012,fl:.1,fc:[.004,.012,.035],ex:1.5},{h:8.8,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.05,fl:.1,fc:[.004,.012,.035],ex:1.5},{h:10,lc:[.3,.5,1.25],E:5,hs:[.2,.36,.9],hg:[.16,.16,.26],hi:1.1,rb:.5,fl:.55,fc:[.016,.05,.13],ex:.85},{h:12,lc:[.86,.97,1.16],E:8.4,hs:[.45,.66,1],hg:[.5,.44,.36],hi:1.5,rb:.75,fl:.12,fc:[.028,.125,.21],ex:.68},{h:17,lc:[.9,.96,1.08],E:8.4,hs:[.48,.66,1],hg:[.5,.43,.35],hi:1.5,rb:.6,fl:.12,fc:[.034,.125,.2],ex:.68},{h:19.5,lc:[.2,.33,1.3],E:5,hs:[.12,.22,.85],hg:[.12,.11,.3],hi:1,rb:.16,fl:1.15,fc:[.012,.032,.13],ex:.85},{h:20.6,lc:[.16,.24,1.3],E:3.6,hs:[.1,.16,.8],hg:[.09,.08,.28],hi:.8,rb:.08,fl:1.35,fc:[.01,.022,.11],ex:1.15},{h:22,lc:[.35,.5,1],E:.6,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.02,fl:.14,fc:[.004,.012,.035],ex:1.6},{h:24,lc:[.35,.5,1],E:.55,hs:[.1,.2,.5],hg:[.04,.06,.12],hi:.5,rb:.012,fl:.1,fc:[.004,.012,.035],ex:1.5}];var B=(i=0,t=0,e=0)=>new F(i,t,e),gh=11,qt=()=>(gh=gh*16807%2147483647)/2147483647,tt=(i,t)=>i+(t-i)*qt(),Ld=i=>gh=i,Kt=(i,t,e)=>i<t?t:i>e?e:i,Ht=(i,t,e)=>i+(t-i)*e,xt=(i,t,e)=>{let n=Kt((e-i)/(t-i),0,1);return n*n*(3-2*n)},vh=i=>i[Math.floor(Math.random()*i.length)],ir=70,mh=52,Wv=55,ss=null,Dd=i=>ss=i;function Ie(i,t,e){let n=Kt(i+34.5,0,ir-1.001),s=Kt(t-.5,0,mh-1.001),r=Kt(e+23.5,0,Wv-1.001),a=n|0,o=s|0,c=r|0;n-=a,s-=o,r-=c;let l=a+ir*(o+mh*c),h=ir*mh,d=u=>{let g=ss[l+u]+(ss[l+u+1]-ss[l+u])*n,v=ss[l+u+ir]+(ss[l+u+ir+1]-ss[l+u+ir])*n;return g+(v-g)*s},f=d(0);return(f+(d(h)-f)*r)*.1}function rs(i,t,e,n){n.set(Ie(i+.7,t,e)-Ie(i-.7,t,e),Ie(i,t+.7,e)-Ie(i,t-.7,e),Ie(i,t,e+.7)-Ie(i,t,e-.7));let r=n.length();return r>1e-5?n.multiplyScalar(1/r):n.set(0,1,0)}var xn=(i,t)=>5+Math.sin(i*.21+t*.09)*.35+Math.cos(t*.27-i*.05)*.35+Math.sin(i*.62+Math.sin(t*.3)*1.6)*.1+1.5*xt(5,-1,Ie(i,6.5,t))*xt(-2,1,Ie(i,6.5,t)+1.5);function Ai(i,t,e){return Math.min(Ie(i,t,e),t-xn(i,e),34-Math.abs(i),30-e,e+23)}function en(i,t,e,n=5){let s=t+n;for(let r=0;r<60;r++){let a=Ie(i,s,e);if(a<.06||(s-=Math.max(.08,a*.7),s<4))break}return B(i,s,e)}var rr=[],bc=B(),sr=B();function ar(i,t,e){let n=null;for(let l=0;l<3;l++){let h=Ie(i.x,i.y,i.z);if(h<t&&(rs(i.x,i.y,i.z,bc),i.addScaledVector(bc,t-h),n=n||"fels",e)){let d=e.dot(bc);d<0&&e.addScaledVector(bc,-d)}}let s=xn(i.x,i.z)+t;i.y<s&&(i.y=s,e&&e.y<0&&(e.y=0),n=n||"sand");let r=34-t,a=30-t,o=-23+t,c=yc.W-t*.8;Math.abs(i.x)>r&&(i.x=Math.sign(i.x)*r,e&&(e.x=0),n="glas"),i.z>a&&(i.z=a,e&&(e.z=0),n="glas"),i.z<o&&(i.z=o,e&&(e.z=0)),i.y>c&&(i.y=c,e&&e.y>0&&(e.y=0));for(let l of rr){sr.subVectors(i,l.p);let h=sr.length(),d=l.r+t*.7;if(h<d)if(l.soft)n=l,e&&e.multiplyScalar(.985);else{if(sr.multiplyScalar(1/(h||1)),i.addScaledVector(sr,d-h),e){let f=e.dot(sr);f<0&&e.addScaledVector(sr,-f)}n=l}}return n}function as(i,t,e=.3){let n=t.clone().sub(i),s=n.length();if(s<1e-4)return 1;n.multiplyScalar(1/s);let r=0;for(let a=0;a<60&&r<s;a++){let o=i.x+n.x*r,c=i.y+n.y*r,l=i.z+n.z*r,h=Math.min(Ie(o,c,l),c-4.6)-e;if(h<.05)return r/s;r+=Math.max(.25,h*.85)}return 1}var os=[{p:B(-29.5,41,-13),d:B(.86,-.16,.48).normalize(),ph:0},{p:B(29.5,41,-13),d:B(-.86,-.2,.46).normalize(),ph:Math.PI}],xh=(i,t)=>.55+.45*Math.sin(t*.75+i.ph),N1=B(0,47.5,-22);function Ci(i,t,e){e.set(Math.sin(i.z*.16+t*.31)*1.1+Math.sin(i.y*.2+t*.2),Math.sin(i.x*.17+t*.27)*.7,Math.cos(i.x*.13-t*.23)*1.1);for(let r of os){let a=xh(r,t),o=i.x-r.p.x,c=i.y-r.p.y,l=i.z-r.p.z,h=o*r.d.x+c*r.d.y+l*r.d.z,d=o*o+c*c+l*l;if(h>0){let f=2.6+h*.2,u=Math.max(0,d-h*h),g=44*a/(1+h/9)*Math.exp(-u/(f*f));e.x+=r.d.x*g,e.y+=r.d.y*g,e.z+=r.d.z*g}if(d<150){let f=Math.sqrt(d)+.01,u=h<1.2?190*a/(d+6)*xt(12,8,f):0;e.x-=o/f*u,e.y-=c/f*u,e.z-=l/f*u}}let n=xt(9,2,49.7-i.y)*xt(12,3,i.z+22)*xt(20,15,Math.abs(i.x));n>0&&(e.z-=n*9,e.y+=n*2);let s=Ie(i.x,i.y,i.z);return s<2.5&&e.multiplyScalar(Kt(s/2.5,.12,1)),e}var _h=(i,t)=>os.find(e=>{let n=i.x-e.p.x,s=i.y-e.p.y,r=i.z-e.p.z;return n*n+s*s+r*r<9.5&&n*e.d.x+s*e.d.y+r*e.d.z<1.4}),$e=34,vn=23,wc=26,Sc=i=>[i%$e*2-33,(i/$e|0)%vn*2+5,(i/($e*vn)|0)*2-21.5],qn=null,Xv=i=>Kt(Math.round((i.x+33)/2),0,$e-1)+$e*(Kt(Math.round((i.y-5)/2),0,vn-1)+vn*Kt(Math.round((i.z+21.5)/2),0,wc-1));function Tc(i,t){if(!qn){qn=new Float32Array($e*vn*wc);for(let b=0;b<qn.length;b++){let M=Sc(b),y=Ai(M[0],M[1],M[2]);for(let T of rr)T.soft||(y=Math.min(y,Math.hypot(M[0]-T.p.x,M[1]-T.p.y,M[2]-T.p.z)-T.r));qn[b]=y}}let e=b=>{let M=Xv(b);if(qn[M]>1.3)return M;let y=M,T=1e9,w=M%$e,C=(M/$e|0)%vn,R=M/($e*vn)|0;for(let x=-3;x<4;x++)for(let _=-3;_<4;_++)for(let A=-3;A<4;A++){let I=w+x,L=C+_,D=R+A;if(I<0||L<0||D<0||I>=$e||L>=vn||D>=wc)continue;let O=I+$e*(L+vn*D),N=x*x+_*_+A*A;qn[O]>1.3&&N<T&&(T=N,y=O)}return y},n=e(i),s=e(t),r=new Float32Array(qn.length).fill(1e9),a=new Int32Array(qn.length).fill(-1),o=Sc(s),c=b=>{let M=Sc(b);return Math.hypot(M[0]-o[0],M[1]-o[1],M[2]-o[2])},l=[[c(n),n]];r[n]=0;let h=0,d=()=>{let b=l[0],M=l.pop();if(l.length){let y=0;for(;;){let T=y*2+1;if(T>=l.length||(T+1<l.length&&l[T+1][0]<l[T][0]&&T++,l[T][0]>=M[0]))break;l[y]=l[T],y=T}l[y]=M}return b},f=b=>{let M=l.length;for(l.push(b);M;){let y=M-1>>1;if(l[y][0]<=b[0])break;l[M]=l[y],M=y}l[M]=b};for(;l.length&&h++<2e4;){let[,b]=d();if(b===s)break;let M=b%$e,y=(b/$e|0)%vn,T=b/($e*vn)|0;for(let w=-1;w<2;w++)for(let C=-1;C<2;C++)for(let R=-1;R<2;R++){if(!w&&!C&&!R)continue;let x=M+w,_=y+C,A=T+R;if(x<0||_<0||A<0||x>=$e||_>=vn||A>=wc)continue;let I=x+$e*(_+vn*A);if(qn[I]<1.25&&I!==s)continue;let L=Math.hypot(w,C,R)*2+Math.max(0,2.6-qn[I])*1.2,D=r[b]+L;D<r[I]&&(r[I]=D,a[I]=b,f([D+c(I),I]))}}let u=[t.clone()],g=a[s];for(;g>=0&&g!==n;)u.push(B(...Sc(g))),g=a[g];u.reverse();let v=[],m=i,p=0;for(;p<u.length;){let b=p;for(;b+1<u.length&&as(m,u[b+1],1.2)>=1;)b++;v.push(u[b]),m=u[b],p=b+1}return v.ok=a[s]>=0||n===s,v}var yh=async(i,t)=>{let e=await fetch(i);if(!e.ok)throw new Error(i+" "+e.status);let n=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return t?.(),n},ua=(i,t,e={})=>new Promise((n,s)=>new Jr().load(i,r=>{Object.assign(r,{wrapS:Si,wrapT:Si,anisotropy:8},e),t?.(),n(r)},void 0,s));function Ud(i){let t=new Uint32Array(i,0,2),[e,n]=t,s=8,r=new Int32Array(i,s,n);s+=n*4;let a=new Uint16Array(i,s,e*3);s+=e*6;let o=new Int8Array(i,s,e*3);s+=e*3;let c=new Uint8Array(i,s,e);s+=e;let l=new Uint8Array(i,s,e),h=new Uint32Array(n),d=0;for(let m=0;m<n;m++)h[m]=d+=r[m];let f=new Float32Array(e*3),u=[-34,0,-14];for(let m=0;m<3;m++){let p=0;for(let b=0;b<e;b++)p=p+a[m*e+b]&65535,f[b*3+m]=p/65535*70+u[m]}let g=new Uint8Array(e*2);for(let m=0;m<e;m++)g[m*2]=c[m],g[m*2+1]=l[m];let v=new xe;return v.setAttribute("position",new Me(f,3)),v.setAttribute("normal",new Me(o,3,!0)),v.setAttribute("aA",new Me(g,2,!0)),v.setIndex(new Me(h,1)),v}async function Nd(i){let e=0,n=()=>i(++e/8),s="assets/",[r,a,o,c,l,h,d,f]=await Promise.all([yh(s+"reef.bin.gz",n),yh(s+"reef_lo.bin.gz",n),yh(s+"sdf.bin.gz",n),ua(s+"rock_c.webp",n,{colorSpace:De}),ua(s+"rock_n.webp",n),ua(s+"sand_c.webp",n,{colorSpace:De}),ua(s+"sand_n.webp",n),ua(s+"room.webp",n,{wrapT:zn})]),u=new Int8Array(o);Dd(u);let g=new Uint8Array(u.length);for(let m=0;m<u.length;m++)g[m]=u[m]+128;let v=new Os(g,70,52,55);return v.format=$s,v.type=gn,v.minFilter=v.magFilter=an,v.unpackAlignment=1,v.needsUpdate=!0,ae.uSdf.value=v,ae.uRoom.value=f,{reef:Ud(r),lo:Ud(a),rc:c,rn:l,sc:h,sn:d}}var hn=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}v(t,e,n){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.c.push(n[0],n[1],n[2]),this.p.length/3-1}tube(t,e,n,s=8,r=!0){let a=t.length,o=B(.3,.2,.93),c=this.p.length/3,l=B(),h=B(),d=B(),f=B(),u=B();for(let g=0;g<a;g++){l.subVectors(t[Math.min(a-1,g+1)],t[Math.max(0,g-1)]).normalize(),h.crossVectors(o,l),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize(),d.crossVectors(l,h),o.copy(h).cross(l).negate();let v=e(g/(a-1)),m=n(g/(a-1));for(let p=0;p<s;p++){let b=p/s*6.2832;u.copy(h).multiplyScalar(Math.cos(b)).addScaledVector(d,Math.sin(b)),this.v(f.copy(t[g]).addScaledVector(u,v),u,m)}}for(let g=0;g<a-1;g++)for(let v=0;v<s;v++){let m=c+g*s+v,p=c+g*s+(v+1)%s;this.i.push(m,p,m+s,p,p+s,m+s)}if(r){let g=e(1),v=n(1),m=c+(a-1)*s,p=this.v(f.copy(t[a-1]).addScaledVector(l,g*.85),l,v);for(let b=0;b<s;b++)this.i.push(m+b,m+(b+1)%s,p)}}add(t,e,n){let s=this.p.length/3,r=t.attributes.position,a=t.attributes.normal,o=B(),c=new $t().getNormalMatrix(e);for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l);let h=typeof n=="function"?n(o):n,d=o.clone().applyMatrix4(e);o.fromBufferAttribute(a,l).applyMatrix3(c).normalize(),this.v(d,o,h)}if(t.index)for(let l=0;l<t.index.count;l++)this.i.push(s+t.index.getX(l));else for(let l=0;l<r.count;l++)this.i.push(s+l)}geo(){let t=new xe;return t.setAttribute("position",new Jt(this.p,3)),t.setAttribute("normal",new Jt(this.n,3)),t.setAttribute("color",new Jt(this.c,3)),t.setIndex(this.i),t}};var ee=i=>{let t=new It(i);return[t.r,t.g,t.b]},ze=(i,t,e)=>[Ht(i[0],t[0],e),Ht(i[1],t[1],e),Ht(i[2],t[2],e)],ui=(i,t=new ve,e=B(1,1,1))=>new Xt().compose(i,t,e),da=B(0,1,0),or=i=>new ve().setFromUnitVectors(da,i),cr=(i,t)=>`{ vec3 q=vW*${i.toFixed(1)}; float e=.35; float a=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-a; normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*${t.toFixed(2)}); }`,Yn=i=>new cn({roughness:.55,...i});function Fd(i,t){let e=i.scene,n=()=>i.q.dens;Ld(21);let s={corals:{},glow:{},spots:[]},a=Ee(Yn({roughness:.82,color:"#ffffff"}),{key:"rock",uni:{tC:{value:t.rc},tN:{value:t.rn}},vpars:"attribute vec2 aA; varying vec2 vA; varying vec3 vN0;",vert:"vA=aA; vN0=normalize(normal);",pars:`varying vec2 vA; varying vec3 vN0; uniform sampler2D tC,tN; ${hi}`,color:`vec3 tw=pow(abs(vN0),vec3(4.)); tw/=tw.x+tw.y+tw.z; vec2 ux=vW.zy*.062,uy=vW.xz*.062,uz=vW.xy*.062; vec3 al=texture2D(tC,ux).rgb*tw.x+texture2D(tC,uy).rgb*tw.y+texture2D(tC,uz).rgb*tw.z; vec3 nh=texture2D(tN,ux).rgb*tw.x+texture2D(tN,uy).rgb*tw.y+texture2D(tN,uz).rgb*tw.z; float ht=nh.b; float big=vn(vW*.16)*.6+vn(vW*.45+7.)*.4, md=vn(vW*1.1+3.)*.6+vn(vW*2.6)*.4;
     float cor=smoothstep(.43,.6,big+md*.28-.1+(ht-.5)*.35); float cor2=smoothstep(.56,.66,vn(vW*.33+31.)+md*.2-.06+(ht-.5)*.3); float alg=smoothstep(.6,.8,vn(vW*.22+53.)+md*.25)*smoothstep(.1,.7,vN0.y);
     vec3 base=al*al*vec3(1.02,.88,.76)*1.05; vec3 pu=mix(vec3(.25,.085,.17),vec3(.47,.21,.33),md)*(.55+al*.9); vec3 pk=mix(vec3(.62,.16,.26),vec3(.8,.38,.42),ht)*(.6+al*.7); vec3 gr=vec3(.16,.2,.055)*(.5+al); vec3 k=mix(base*mix(vec3(1.),vec3(.82,.66,.46),vn(vW*.7+11.)),pu,cor*.82); k=mix(k,pk,cor2*.62); k=mix(k,gr,alg*.55); k*=mix(.55,1.15,smoothstep(.1,.75,vA.y))*mix(.8,1.12,ht); diffuseColor.rgb=k;`,rough:"roughnessFactor=mix(.92,.62,cor2)*mix(1.05,.85,ht);",nrm:"{ vec3 a=texture2D(tN,ux).rgb*2.-1.,b=texture2D(tN,uy).rgb*2.-1.,c=texture2D(tN,uz).rgb*2.-1.; vec3 dn=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z; vec3 q=vW*3.2; float e=.3,z=vn(q); vec3 g=vec3(vn(q+vec3(e,0,0)),vn(q+vec3(0,e,0)),vn(q+vec3(0,0,e)))-z; vec3 wn=normalize(vN0+dn*1.25-g*.55); normal=normalize((viewMatrix*vec4(wn,0.)).xyz)*(gl_FrontFacing?1.:1.); }",ao:"mix(.1,1.,vA.x)*mix(.55,1.,smoothstep(0.,.7,vA.y))"}),o=new Ft(t.reef,a),c=new Ft(t.lo,a);o.receiveShadow=!0,o.castShadow=c.castShadow=c.receiveShadow=!0,o.layers.set(1),c.layers.set(2),e.add(o,c),s.hi=o,s.lo=c;let l=(()=>{let w=new Float32Array(262144),C=new Uint8ClampedArray(512*512*4),R=[[244,236,220],[232,218,196],[250,247,240],[214,190,162],[196,160,140],[236,226,214],[170,150,138],[226,176,160]];for(let _=0;_<512*512;_++)C[_*4]=150,C[_*4+1]=134,C[_*4+2]=116,C[_*4+3]=255;for(let _=0;_<9500;_++){let A=1.6+Math.pow(qt(),2.4)*7,I=qt()*512,L=qt()*512,D=qt()*.5+A*.06,O=.6+qt()*.4,N=qt()*3.14,W=R[Math.min(7,Math.pow(qt(),1.5)*8|0)],z=Math.cos(N),$=Math.sin(N),K=.82+qt()*.3;for(let et=-A-1|0;et<=A+1;et++)for(let ct=-A-1|0;ct<=A+1;ct++){let ht=(ct*z+et*$)/A,bt=(-ct*$+et*z)/(A*O),Ot=ht*ht+bt*bt;if(Ot>1)continue;let Y=(L+et+512|0)%512*512+(I+ct+512|0)%512,j=D+Math.sqrt(1-Ot)*A*.16;if(j<w[Y])continue;w[Y]=j;let it=K*(.62+.38*Math.sqrt(1-Ot));C[Y*4]=W[0]*it,C[Y*4+1]=W[1]*it,C[Y*4+2]=W[2]*it}}let x=new Uint8ClampedArray(512*512*4);for(let _=0;_<512;_++)for(let A=0;A<512;A++){let I=_*512+A,L=w[_*512+(A+1)%512]-w[_*512+(A+512-1)%512],D=w[(_+1)%512*512+A]-w[(_+512-1)%512*512+A];x[I*4]=128-L*90,x[I*4+1]=128-D*90,x[I*4+2]=255,x[I*4+3]=255}return[C,x].map((_,A)=>{let I=new Vs(new Uint8Array(_.buffer),512,512);return I.wrapS=I.wrapT=Si,I.generateMipmaps=!0,I.minFilter=ln,I.magFilter=an,I.anisotropy=8,A||(I.colorSpace=De),I.needsUpdate=!0,I})})();{let T=new Qe(68,53,150,118);T.rotateX(-Math.PI/2),T.translate(0,0,3.5);let w=T.attributes.position;for(let x=0;x<w.count;x++)w.setY(x,xn(w.getX(x),w.getZ(x)));T.computeVertexNormals();let C=Ee(Yn({roughness:.92}),{key:"sand",uni:{tC:{value:t.sc},tN:{value:t.sn},tG:{value:l[0]},tH:{value:l[1]}},pars:`uniform sampler2D tC,tN,tG,tH; ${hi}`,color:"vec2 su=vW.xz*.07, gu=vW.xz*.15, g2=(mat2(.8,.6,-.6,.8)*vW.xz)*.31; float mb=vn(vec3(vW.xz*.16,1.)); vec3 gc=mix(texture2D(tG,gu).rgb,texture2D(tG,g2).rgb,.45); float lo=dot(texture2D(tC,su).rgb,vec3(.33)); vec3 sc=gc*vec3(1.02,.97,.88)*mix(.72,1.18,smoothstep(.42,.86,lo)); sc=mix(sc,sc*vec3(.66,.58,.40),smoothstep(.55,.9,vn(vec3(vW.xz*.17,9.))*.7+mb*.3)*.7); sc*=mix(.6,1.,smoothstep(-.4,1.6,sd(vW+vec3(0.,.8,0.)))); diffuseColor.rgb=sc;",nrm:"{ vec3 a=texture2D(tN,su).rgb*2.-1.; vec2 b=texture2D(tH,gu).rg*2.-1.+(texture2D(tH,g2).rg*2.-1.)*.7; vec3 gn=normalize(cross(dFdy(vW),dFdx(vW))); if(gn.y<0.) gn=-gn; vec3 wn=normalize(vec3(a.x*.8+b.x*.9+gn.x*1.2,1.,-a.y*.8+b.y*.9+gn.z*1.2)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }"}),R=new Ft(T,C);R.receiveShadow=!0,e.add(R)}{let A=function(){return qt()<.3?[.45,.16,.3]:qt()<.5?[.5,.42,.34]:[.85,.8,.72]},T=new hn,w=new Fe(1,9,7),C=w.attributes.position;for(let I=0;I<C.count;I++){let L=1+Math.sin(C.getX(I)*4+C.getY(I)*5)*.16+Math.sin(C.getZ(I)*7+C.getX(I)*6)*.1;C.setXYZ(I,C.getX(I)*L,C.getY(I)*L,C.getZ(I)*L)}w.computeVertexNormals();let R=520,x=new on(w,Ee(Yn({roughness:.9}),{key:"rub",pars:hi,color:"diffuseColor.rgb*=.62+.6*vn(vW*7.);",nrm:cr(9,.8)}),R),_=new It;for(let I=0;I<R;I++){let L,D,O=0;do L=tt(-33,33),D=tt(-22,29),O++;while(O<8&&Ie(L,6,D)>tt(1,14));let N=Math.pow(qt(),3)*.42+.1;x.setMatrixAt(I,ui(B(L,xn(L,D)+N*.15,D),new ve().setFromEuler(new Ve(qt()*6,qt()*6,qt()*6)),B(N*tt(.7,1.9),N*tt(.5,.9),N))),x.setColorAt(I,_.setRGB(...ze([.72,.66,.58],A(),qt()*.7)))}x.castShadow=!0,x.receiveShadow=!0,e.add(x)}let h=(T,w,C,R,x={})=>{let _=x.free?B(w,xn(w,R),R):en(w,C,R),A=rs(_.x,_.y,_.z,B());return x.free&&A.set(0,1,0),s.corals[T]={id:T,p:_.clone(),n:A,m:[],r:x.r||3,name:x.name||T},x.r&&rr.push({p:_.clone().addScaledVector(A,x.h||x.r*.6),r:x.r,kind:T,soft:!!x.soft}),_},d=(T,w,C,R=!0)=>{let x=new Ft(w,C);return x.castShadow=R,x.receiveShadow=!0,e.add(x),s.corals[T].m.push(C),x},f=(T,w={},C={})=>Ee(Yn({vertexColors:!0,side:be,roughness:.5,...w}),{key:T,fluo:.9,trans:.5,pars:hi,nrm:cr(5,.5),...C}),u="{ vec4 o=instanceMatrix*vec4(0.,0.,0.,1.); float h=position.y; vec3 sc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz)); float ph=o.x*.35+o.z*.27; vec3 w=vec3(sin(uT*1.15+ph)*.30+sin(uT*2.6+ph*2.7+o.y)*.10+.10*sin(uT*.42),0.,cos(uT*.95+ph*1.3)*.24+cos(uT*2.2+ph*2.1)*.08)*uSw; vec3 tipw=(instanceMatrix*vec4(0.,.75,0.,1.)).xyz; vec3 aw=tipw-uPlayer; float al=length(aw); w+=aw/max(al,.1)*uLen*.55*smoothstep(3.6,.8,al); w*=uLen*.55; vec3 lw=transpose(mat3(instanceMatrix))*w/(sc*sc); transformed+=lw*h*h; transformed.y-=dot(lw.xz,lw.xz)*.12*h*h; }",g=(T,w)=>{let C=new hn;for(let R=0;R<7;R++){let x=R/7*6.283,_=B(Math.cos(x),0,Math.sin(x));C.tube([B(0,0,0),_.clone().multiplyScalar(.3).setY(.55),_.clone().multiplyScalar(.72).setY(1)],A=>.1*(1-A*.45),A=>ze(T,w,A),3,!1)}return C.geo()};function v(T,w,C,R,x,_,A){let I=h(T,w,C,R,{r:A.R||2.4,h:A.R||2.4,name:A.name}),L=new hn,D=ee(x),O=ee(_),N=new Hn(.55,1,1,5,1,!0);N.translate(0,.5,0);let W=A.cor??1,z=0,$=[],K=(bt,Ot,Y,j,it)=>{let Et=[bt.clone()],dt=6,Ut=bt.clone(),me=Ot.clone();for(let St=1;St<=dt;St++)me.add(B(tt(-.16,.16),A.up*.22,tt(-.16,.16))).normalize(),Ut.addScaledVector(me,Y/dt),Et.push(Ut.clone());let U=it===0,le=St=>ze(D,O,U?Math.pow(St,2.2):St*.12);L.tube(Et,St=>j*Ht(1,U?.62:.82,St),le,9,!0);let kt=.2/W;for(let St=0;St<Y;St+=kt){let yt=St/Y*dt,se=Math.min(dt-1,yt|0),Tt=Et[se].clone().lerp(Et[se+1],yt-se),Yt=Et[se+1].clone().sub(Et[se]).normalize(),Re=B(1,0,.3).cross(Yt).normalize(),Se=Yt.clone().cross(Re),P=Math.max(3,Math.round(j*10));for(let S=0;S<P;S++){let G=z++*2.39996+qt()*.4,J=Re.clone().multiplyScalar(Math.cos(G)).addScaledVector(Se,Math.sin(G)),nt=j*Ht(1,U?.62:.82,St/Y),Z=J.clone().addScaledVector(Yt,.9).normalize(),Pt=A.ch*tt(.7,1.3),lt=le(St/Y);L.add(N,ui(Tt.clone().addScaledVector(J,nt*.9),or(Z),B(A.cw,Pt,A.cw)),Ct=>ze(lt,O,Ct.y>.6?.75:.15)),qt()<.8&&$.push([Tt.clone().addScaledVector(J,nt*.9).addScaledVector(Z,Pt*.85),Z])}}if(it){let St=A.kids||2;for(let yt=0;yt<St;yt++)K(Ut,me.clone().add(B(tt(-1,1)*A.sp,tt(0,.3),tt(-1,1)*A.sp)).normalize(),Y*tt(.6,.85),j*.82,it-1);for(let yt=0;yt<(A.side||0);yt++){let se=2+(qt()*3|0);K(Et[se],me.clone().add(B(tt(-1,1)*1.3,.2,tt(-1,1)*1.3)).normalize(),Y*.55,j*.7,0)}}};for(let bt=0;bt<A.n;bt++){let Ot=bt/A.n*6.283+qt()*.5;K(I.clone().add(B(Math.cos(Ot)*.5*A.w,-.3,Math.sin(Ot)*.5*A.w)),B(Math.cos(Ot)*A.w,A.up+qt()*.5,Math.sin(Ot)*A.w).normalize(),A.L,A.r,A.k)}let et=new Fe(1,20,10);L.add(et,ui(I.clone().add(B(0,-.25,0)),or(s.corals[T].n),B(.9*A.w+.35,.55,.9*A.w+.35)),ze(D,[.1,.07,.08],.55)),d(T,L.geo(),f("acro",{},{nrm:cr(9,.6),fluo:A.fl||.7,trans:.3}));let ct=Math.round($.length*n()),ht=new on(g(ze(D,O,.5),ze(O,[1,1,1],.35)),Ee(Yn({vertexColors:!0,roughness:.4,side:be}),{key:"tent",fluo:.8,trans:1,vpars:"uniform float uSw,uLen;",vert:u,uni:{uSw:{value:.5},uLen:{value:.16}}}),ct);for(let bt=0;bt<ct;bt++){let Ot=$[bt],Y=(A.pl||.15)*tt(.7,1.3);ht.setMatrixAt(bt,ui(Ot[0],or(Ot[1]),B(Y,Y,Y)))}ht.receiveShadow=!0,e.add(ht),s.corals[T].m.push(ht.material)}v("k-sps-orange",-22.5,27.5,6,"#b3541c","#ffc46b",{n:5,L:1.7,r:.34,k:1,w:.8,up:.8,sp:.8,ch:.14,cw:.085,R:2,name:"Orange Acropora"}),v("k-stylo",-13.5,31.5,0,"#4a3fc0","#b9a5ff",{n:7,L:2,r:.52,k:2,w:1.1,up:.6,sp:.8,ch:.09,cw:.1,cor:.8,R:3.4,name:"Violette Stylophora"}),v("k-acro-gruen",-4.6,30,2,"#2f8f2a","#c9ff7a",{n:5,L:2.3,r:.46,k:1,w:.55,up:1.1,sp:.6,ch:.2,cw:.1,side:2,R:2.6,name:"Gr\xFCne Acropora"}),v("k-rot",.6,29.4,2,"#c22f2a","#ff9c7c",{n:7,L:1.3,r:.32,k:1,w:.95,up:.55,sp:.9,ch:.12,cw:.08,R:1.9,name:"Rote Stylophora"}),v("k-busch",7.6,29,0,"#7d5a9e","#dcbcf5",{n:8,L:2.1,r:.24,k:2,w:.7,up:.8,sp:.7,ch:.12,cw:.07,cor:.7,R:3,name:"Fliederbusch"}),v("k-acro-klein",12.6,29.4,1,"#3f9f28","#e4ff8a",{n:6,L:1.5,r:.3,k:1,w:.8,up:.8,sp:.7,ch:.15,cw:.08,side:1,R:1.9,name:"Kleine gr\xFCne Acropora"}),v("k-violett",20,20.8,1,"#7a2c86","#f08bff",{n:7,L:1.8,r:.3,k:1,w:.7,up:.8,sp:.7,ch:.16,cw:.085,side:1,R:2.3,name:"Violette Acropora"});function m(T,w,C,R,x){let _=h(T,w,C,R,{r:x.R,h:x.R*.45,soft:!0,name:x.name}),I=s.corals[T].n.clone().lerp(da,.6).normalize(),L=or(I),D=new hn,O=ee(x.c0),N=ee(x.c1),W=ee(x.ct),z=[];for(let it=0;it<=8;it++)z.push(B(0,it/8,0));let $=x.th/x.len;D.tube(z,it=>$*Ht(1.15,.72,it),it=>ze(O,N,it),7,!0);let K=new Fe(1,9,7);if(x.kind==="hammer"){let it=x.tip/x.len,Et=[];for(let dt=0;dt<=9;dt++){let Ut=Math.sin((dt/9-.5)*Math.PI),me=Ut*1.15;Et.push(B(Math.sin(me)*it*1.7,1+it*(.9*Math.cos(me)-.6),0))}D.tube(Et,dt=>{let Ut=Math.abs(Math.sin((dt-.5)*Math.PI));return it*(.5+.2*Ut*Ut)*Math.sqrt(Math.max(.004,1-Math.pow(Ut,5)))},dt=>ze(N,W,.62+.38*Math.abs(dt-.5)*2),8,!0)}else if(x.kind==="torch")D.add(K,ui(B(0,1.01,0),void 0,B(1,1,1).multiplyScalar(x.tip/x.len)),W);else{D.add(K,ui(B(0,1,0),void 0,B(1,.55,1).multiplyScalar(x.tip/x.len*.55)),W);for(let it=0;it<14;it++){let Et=it/14*6.283,dt=x.tip/x.len;D.tube([0,.5,1].map(Ut=>B(Math.cos(Et)*dt*(.35+Ut*1.15),1+dt*.55*Math.sin(Ut*2.2),Math.sin(Et)*dt*(.35+Ut*1.15))),Ut=>dt*Ht(.17,.1,Ut),Ut=>ze(N,W,Ut*.9),4,!0)}}let et=Math.round(x.n*n()),ct=Ee(Yn({vertexColors:!0,roughness:.32,side:be}),{key:"tent",fluo:x.fl||.62,trans:1.05,vpars:"uniform float uSw,uLen;",vert:u,uni:{uSw:{value:x.sw||1},uLen:{value:x.len}}}),ht=new on(D.geo(),ct,et),bt=B(),Ot=new It;for(let it=0;it<et;it++){let Et=(it+.5)/et,dt=Math.acos(1-(x.dome||1.15)*Et),Ut=it*2.39996;bt.set(Math.sin(dt)*Math.cos(Ut),Math.cos(dt),Math.sin(dt)*Math.sin(Ut)).applyQuaternion(L);let me=_.clone().addScaledVector(I,x.base*.1).add(bt.clone().multiplyScalar(x.base*tt(.75,1))),U=x.len*tt(.72,1.2),le=bt.clone().addScaledVector(da,.35).add(B(tt(-.2,.2),tt(-.1,.2),tt(-.2,.2))).normalize();ht.setMatrixAt(it,ui(me,or(le).multiply(new ve().setFromAxisAngle(da,qt()*6.28)),B(U,U,U)));let kt=tt(.78,1.15);ht.setColorAt(it,Ot.setRGB(kt,kt*tt(.95,1.05),kt))}ht.castShadow=!0,ht.receiveShadow=!0,ht.computeBoundingSphere(),ht.boundingSphere.radius+=1.5,e.add(ht),s.corals[T].m.push(ct);let Y=new hn,j=new Fe(1,22,14);Y.add(j,ui(_.clone(),L,B(x.base*.95,x.base*.8,x.base*.95)),ze(O,[.12,.1,.09],.45)),d(T,Y.geo(),f("skel",{roughness:.85},{fluo:.1,trans:.2})),s.corals[T].h=x.base+x.len}m("k-hammer-oben",-24.5,30,3,{kind:"hammer",n:320,base:2.6,len:2.6,th:.17,tip:.22,c0:"#1d5a52",c1:"#2f9a86",ct:"#a8ffd9",R:4.4,name:"Hammerkoralle oben"}),m("k-hammer",-12.5,10.5,12,{kind:"hammer",n:420,base:2.9,len:2.8,th:.17,tip:.23,c0:"#4a2c3e",c1:"#7a4f63",ct:"#8dff4f",R:4.8,name:"Grosse Hammerkoralle"}),m("k-gonio",-26,16.5,4.5,{kind:"gonio",n:170,base:3.3,len:2.5,th:.13,tip:.44,c0:"#2b6a50",c1:"#3f9b78",ct:"#a9ffca",R:4.8,sw:.8,dome:1.3,name:"Goniopora"}),m("k-tentakel",30,13,4,{kind:"torch",n:130,base:1.7,len:3.2,th:.17,tip:.27,c0:"#1f6b34",c1:"#38b45a",ct:"#eaffb0",R:3.4,sw:1.3,name:"Fackelkoralle"}),m("k-kugel",24.5,19,4,{kind:"torch",n:70,base:1.1,len:.8,th:.16,tip:.24,c0:"#3a7a48",c1:"#6fc383",ct:"#e2ffd8",R:1.7,sw:.5,name:"Kugelkoralle"}),m("k-braun",22.5,12.5,8.5,{kind:"gonio",n:60,base:1.6,len:1.6,th:.11,tip:.36,c0:"#5b4a30",c1:"#8b7448",ct:"#ffe2a0",R:2.4,sw:.8,name:"Goldene Goniopora"});function p(T,w,C,R,x){let _=new hn,A=[];for(let N=0;N<=w;N++)for(let W=0;W<=C;W++){let z=N/w,$=W/C*6.2832;A.push([R(z,$),x(z,$)])}let I=(N,W)=>N*(C+1)+W,L=A.map(()=>B()),D=B(),O=B();for(let N=0;N<w;N++)for(let W=0;W<C;W++){let z=I(N,W),$=I(N,W+1),K=I(N+1,W),et=I(N+1,W+1);for(let[ct,ht,bt]of[[z,$,K],[$,et,K]])D.subVectors(A[ht][0],A[ct][0]),O.subVectors(A[bt][0],A[ct][0]),D.cross(O),L[ct].add(D),L[ht].add(D),L[bt].add(D),_.i.push(ct,ht,bt)}for(let N=0;N<=w;N++)L[I(N,0)].add(L[I(N,C)]),L[I(N,C)].copy(L[I(N,0)]);return A.forEach(([N,W],z)=>_.v(N,L[z].normalize(),W)),_.geo()}let b=(T,w,C,R,x,_,A,I,L,D)=>{let O=h(T,w,C,R,{r:x*.55,h:.8,name:D}),N=ee(_),W=ee(A);for(let z=0;z<L;z++){let $=x*(1-z*.27),K=tt(0,6),et=p($,26,110,(ht,bt)=>{let Ot=1+.16*Math.sin(bt*3+K)+.07*Math.sin(bt*7+K*2)+.03*Math.sin(bt*17);return B(Math.cos(bt)*ht*$*Ot,ht*ht*$*.2+Math.sin(bt*6+K)*ht*ht*.42+Math.sin(bt*13+ht*4)*ht*ht*.14,Math.sin(bt)*ht*$*Ot)},(ht,bt)=>ze(ze(N,[N[0]*.6,N[1]*.6,N[2]*.6],.5+.5*Math.sin(ht*30+bt*2)),W,xt(.86,1,ht))),ct=d(T,et,f("plate",{roughness:.6},{fluo:.85,trans:.45,nrm:cr(7,1.1)}));ct.position.copy(O).add(B(tt(-.8,.8)*z,-.35+z*.85,tt(-.8,.8)*z)),ct.rotation.set(I,z*2,I*.3)}};b("k-monti",-10,30.6,6,5.4,"#d9541a","#ffd28a",.1,3,"Montipora"),b("k-blatt",12.5,11.5,13,4.8,"#2f9e35","#d6ff7c",.22,2,"Gr\xFCne Plattenkoralle");{let C=function(R){return[[ee("#1f7a2e"),ee("#9dff5a")],[ee("#1d3f9c"),ee("#63b7ff")],[ee("#8a2a1c"),ee("#ff9a52")]][R%5<3?0:R%5-2]},T=h("k-scheiben",21.5,8,14,{r:1.6,h:.3,soft:!0,name:"Scheibenanemonen"}),w=0;for(let R=0;R<40&&w<15;R++){let x=21.5+tt(-3.6,3.6),_=13.4+tt(-3,3),A=en(x,9,_);if(Math.abs(A.y-T.y)>3)continue;let I=rs(A.x,A.y,A.z,B()),L=tt(.6,1.15),D=C(w),O=tt(0,6);w++;let N=p(L,12,44,(z,$)=>B(Math.cos($)*z*L,.32*L*(1-z*z)*.6+.1*L*Math.sin($*6+O)*z*z+(z<.12?.1:0),Math.sin($)*z*L),(z,$)=>ze(D[0],D[1],Kt(.28+.42*Math.sin($*22)*xt(.1,.5,z)+xt(.2,.08,z)*.7+xt(.86,1,z)*.6,0,1))),W=d("k-scheiben",N,f("disc",{roughness:.35},{fluo:.8,trans:.35,nrm:cr(6,.7)}),!1);W.position.copy(A).addScaledVector(I,.32),W.quaternion.copy(or(I.lerp(da,.3).normalize()))}}{let C=h("k-lps",-27,5,21,{free:!0,r:2.6,h:0,name:"Acanthophyllia"}),R=ee("#c8501c"),x=ee("#1f8f8a"),_=ee("#ffcf7a"),A=D=>.5*Math.sin(D*5+1.3)+.32*Math.sin(D*9+Math.sin(D*2)*2)+.22*Math.sin(D*14+2.1),I=p(4,56,220,(D,O)=>{let N=A(O),W=Math.pow(Math.sin(xt(.16,1.02,D)*3.1416),.8),z=.1*Math.sin(O*41+D*6)*Math.sin(D*23+Math.sin(O*7))*W;return B(Math.cos(O)*D*(3.9+.75*N*D),.15+1.15*W*(1+.38*N)+z+.42*xt(.17,.02,D)-xt(.93,1,D)*.35,Math.sin(O)*D*(3.5+.7*N*D))},(D,O)=>{let N=.5+.5*Math.sin(O*41+D*6),W=.5+.5*Math.sin(O*11+D*9+Math.sin(O*5)*2);return ze(ze(ze(_,R,xt(.05,.3,D)),ze(R,[.35,.05,.12],.6),W*xt(.3,.6,D)*.8),x,xt(.58,.92,D+W*.14)*(.8+.2*N))});d("k-lps",I,f("lps",{roughness:.4},{fluo:.95,trans:.95,nrm:cr(4,.5)})).position.copy(C).add(B(0,.25,0))}{let T=new hn,w=[ee("#e8792c"),ee("#e6c93c"),ee("#b7d5e8")];for(let R=0;R<46;R++){let x=tt(-27,27),_=tt(-8,10),A=en(x,tt(8,34),_,0);if(Ie(A.x,A.y,A.z)>.4||A.y<6)continue;let I=rs(A.x,A.y,A.z,B()),L=w[R%3],D=2+qt()*4|0;for(let O=0;O<D;O++){let N=A.clone().add(B(tt(-.7,.7),0,tt(-.7,.7))),W=tt(.4,1.1);N.y=en(N.x,N.y,N.z,1).y,T.tube([N.clone().addScaledVector(I,-.2),N.clone().addScaledVector(I,W*.5),N.clone().addScaledVector(I,W).add(B(tt(-.1,.1),.1,0))],z=>Ht(.2,.26,z),z=>ze([L[0]*.4,L[1]*.4,L[2]*.4],L,z),8,!1)}}let C=new Ft(T.geo(),f("spg",{roughness:.8},{fluo:.15,trans:.6}));C.castShadow=C.receiveShadow=!0,e.add(C)}let M=Ee(Yn({color:"#121416",roughness:.42}),{key:"blk"}),y=Ee(Yn({color:"#5d666b",roughness:.4}),{key:"blk"});{let T=new Ft(new Qe(68,53),Ee(Yn({color:"#0b0d11",roughness:.45}),{key:"back",pars:hi,color:"{ float f=smoothstep(.45,.95,vn(vW*.23)*.6+vn(vW*.9)*.4)*vn(vW*3.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.07,.17),f*.75); diffuseColor.rgb+=vec3(.02,.03,.01)*vn(vW*.2+6.); }",ao:"1."}));T.position.set(0,26.5,-22.9),e.add(T);let w=Ee(Yn({color:"#0a0b0c",roughness:.5}),{key:"blk"});for(let[C,R]of[[-33.8,29.8],[33.8,29.8],[-33.8,-22.7],[33.8,-22.7]]){let x=new Ft(new Tn(.55,53,.55),w);x.position.set(C,26,R),x.rotation.y=.785,e.add(x)}}{let T=new He,w=(x,_,A,I,L,D,O=M)=>{let N=new Ft(new Tn(x,_,A),O);N.position.set(I,L,D),N.castShadow=N.receiveShadow=!0,T.add(N)};w(35,2.2,1.4,0,45,-22),w(35,1,1.2,0,51.6,-22);let C=new on(new Tn(.42,5.6,.7),M,34);for(let x=0;x<34;x++)C.setMatrixAt(x,ui(B(-16.8+x*1.018,48.6,-21.9)));T.add(C);let R=new Ft(new Hn(.9,1.5,3,18),M);R.position.set(-9,46.8,-19.6),R.rotation.x=1.2,T.add(R),e.add(T)}s.rotors=[];for(let T of os){let w=new He;w.position.copy(T.p),w.quaternion.setFromUnitVectors(B(0,0,1),T.d);let C=(L,D,O,N,W=M,z=40,$=!1)=>{let K=new Ft(new Hn(L,D,O,z,1,$),W);return K.rotation.x=Math.PI/2,K.position.z=N,K.castShadow=!0,w.add(K),K};C(2.5,2.9,2.6,-1.4),C(2.1,2.1,.7,-3,y);for(let L=0;L<6;L++){let D=new Ft(new ai(1+L*.42,.1,7,44),M);D.position.z=1.9-L*L*.035,w.add(D)}for(let L=0;L<20;L++){let D=new Ft(new Tn(.13,3.1,.5),M),O=L/20*6.283;D.position.set(Math.cos(O)*3,Math.sin(O)*3,.6),D.rotation.z=O,D.scale.y=.18,w.add(D);let N=new Ft(new Tn(.12,2.4,.2),M);N.position.set(Math.cos(O)*1.9,Math.sin(O)*1.9,1.75),N.rotation.z=O-1.57,w.add(N)}C(3.1,3.1,.5,.1,M,44,!0);let R=new He;for(let L=0;L<5;L++){let D=new Ft(new Qe(1.1,2.1),y);D.position.y=1.15;let O=new He;D.rotation.y=.7,O.add(D),O.rotation.z=L*1.2566,R.add(O)}R.position.z=.7,w.add(R),s.rotors.push(R),e.add(w);let x=Math.sign(T.p.x),_=[T.p.clone().addScaledVector(T.d,-3),B(x*32.6,43,-15),B(x*33.3,48,-19),B(x*33,54,-21)],A=new Ft(new $r(new Gs(_),24,.32,8),M);e.add(A);let I=new Ft(new Hn(2,2,1.4,28),M);I.rotation.z=1.57,I.position.set(x*33.3,T.p.y,T.p.z),e.add(I),rr.push({p:T.p.clone().addScaledVector(T.d,-.6),r:2.4,kind:"pumpe"})}{let T=Math.round(1500*n()),w=new xe,C=new Float32Array(T*3),R=new Float32Array(T);for(let A=0;A<T;A++)C[A*3]=qt()*44,C[A*3+1]=qt()*44,C[A*3+2]=qt()*44,R[A]=qt();w.setAttribute("position",new Me(C,3)),w.setAttribute("aS",new Me(R,1));let x=new Pe({transparent:!0,depthWrite:!1,blending:Zi,uniforms:{...ae,uH:{value:900}},vertexShader:"attribute float aS; uniform float uT,uH; varying float vA; varying vec3 vW; void main(){ vec3 q=position+vec3(uT*1.3+sin(uT*.3+aS*9.)*2.,-uT*.35*aS+sin(uT*.5+aS*20.),uT*.6+cos(uT*.27+aS*14.)*2.); q=mod(q-cameraPosition,44.)-22.+cameraPosition; vW=q; vec4 v=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=clamp(uH*(.035+.05*aS*aS)/d,1.,14.); vA=smoothstep(22.,14.,length(q-cameraPosition))*smoothstep(.6,2.5,d)*clamp(uH*(.035+.05*aS*aS)/d,0.,1.); if(abs(q.x)>33.5||q.z>29.5||q.z<-22.5||q.y>49.||q.y<5.) vA=0.; }",fragmentShader:"varying float vA; varying vec3 vW; uniform mat4 uSpotM; uniform sampler2D uCau; uniform vec3 uLampC,uLampP; void main(){ float r=length(gl_PointCoord-.5); if(r>.5||vA<=0.) discard; vec4 c=uSpotM*vec4(vW,1.); vec3 k=textureLod(uCau,c.xy/c.w,1.).rgb; gl_FragColor=vec4(uLampC*(.2+k)*.05*vA*smoothstep(.5,.05,r),1.); }"}),_=new Wi(w,x);_.frustumCulled=!1,e.add(_),s.snow=_}return s}var fa=i=>t=>{let e=0;for(;e<i.length-2&&i[e+1][0]<=t;)e++;let n=i[Math.max(0,e-1)],s=i[e],r=i[e+1],a=i[Math.min(i.length-1,e+2)],o=Kt((t-s[0])/(r[0]-s[0]),0,1),c=r[0]-s[0],l=e?(r[1]-n[1])/(r[0]-n[0])*c:(r[1]-s[1])*1.6,h=(a[1]-s[1])/(a[0]-s[0])*c,d=o*o,f=d*o;return(2*f-3*d+1)*s[1]+(f-2*d+o)*l+(3*d-2*f)*r[1]+(f-d)*h},di=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ac=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return Ht(Ht(di(e,n),di(e+1,n),a),Ht(di(e,n+1),di(e+1,n+1),a),o)},hr=(i,t)=>Ac(i,t)*.55+Ac(i*2.1+3,t*2.1)*.3+Ac(i*4.3,t*4.3+7)*.15,ce=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],ur=[.012,.012,.016],Od=[.93,.94,.95],cs=-.3,ls=.5,Mh=(i,t,e,n,s=.006)=>{let r=Math.abs(i-e)-n;return[xt(s,-s,r),xt(.024,.012,r)*(1-xt(s,-s,r))]},Bd=i=>({skin:(t,e,n,s)=>{let r=ce(i.a,i.b,xt(.1,1,-e)*.75+.1*hr(t*30,e*9));r=ce(r,[r[0]*.62,r[1]*.4,r[2]*.4],xt(.55,1,e)*.75),r=ce(r,[.95,.42,.12],xt(.1,0,t)*.3);let a=[Mh(t,e,.262+.035*e*e-.02*e,.036+.012*e*e),Mh(t,e,.565-.075*Math.exp(-e*e*5),.052+.02*Math.exp(-e*e*6)),Mh(t,e,.945,.03)];for(let[o,c]of a)r=ce(r,ur,c*i.edge),r=ce(r,ce(Od,[.72,.82,.95],xt(.3,1,Math.abs(e))*.6),o);return r},fin:(t,e,n)=>{let s=ce(i.a,i.b,.35+.3*n),r=n,a=xt(.76,.83,r);return t===0&&(s=ce(s,Od,xt(.035,.02,Math.abs(e-.4+n*.05))*xt(.5,.35,n))),s=ce(s,ur,a*(t===3?.92:.97)),s},iris:["#e8622a","#3a1206"],scale:.78,sc:.8}),pa={clownA:{name:"Die Chefin",art:"Clownfisch, gross",L:6.4,r:1.15,v:11.5,turn:5,ab:"Drohgeb\xE4rde",abText:"Rempelt alles in der N\xE4he weg. Die Hammerkorallen sch\xFCtzen dich.",stats:[3,3,5],cd:7,top:[[0,0],[.04,.055],[.14,.118],[.3,.178],[.48,.196],[.66,.165],[.84,.1],[1,.066]],bot:[[0,-.022],[.04,-.058],[.14,-.118],[.3,-.172],[.48,-.19],[.66,-.16],[.84,-.094],[1,-.062]],wid:[[0,.014],[.05,.05],[.18,.084],[.36,.094],[.6,.072],[.85,.034],[1,.017]],eye:[.105,.028,.031],fins:{d:[.25,.93,.1,.125,.42],a:[.6,.93,.115,0,.4],t:[.2,.16,"rund"],p:[.36,-.03,.17],v:[.34,.15]},...Bd({a:[.83,.135,.004],b:[.94,.27,.02],edge:1})},clownB:{name:"Der Kleine",art:"Clownfisch, klein",L:4.9,r:.9,v:12.5,turn:6.5,ab:"Zittertanz",abText:"Bes\xE4nftigt Angreifer f\xFCr einige Sekunden. Passt durch jeden Spalt.",stats:[4,2,3],cd:9,top:[[0,0],[.04,.055],[.14,.115],[.3,.168],[.48,.182],[.66,.155],[.84,.096],[1,.064]],bot:[[0,-.022],[.04,-.058],[.14,-.112],[.3,-.16],[.48,-.176],[.66,-.15],[.84,-.09],[1,-.06]],wid:[[0,.014],[.05,.05],[.18,.08],[.36,.088],[.6,.068],[.85,.032],[1,.017]],eye:[.11,.028,.035],fins:{d:[.25,.93,.1,.13,.42],a:[.6,.93,.12,0,.4],t:[.21,.165,"rund"],p:[.36,-.03,.18],v:[.34,.16]},...Bd({a:[.9,.19,.008],b:[.98,.36,.045],edge:.85})},tang:{name:"Der Doktor",art:"Doktorfisch",L:7.6,r:1.35,v:13.5,turn:4.2,ab:"Skalpell",abText:"Schwanzhieb: bet\xE4ubt Angreifer. Der schnellste Fisch im Becken.",stats:[5,4,3],cd:6,top:[[0,0],[.03,.035],[.12,.115],[.28,.2],[.48,.226],[.7,.185],[.88,.09],[1,.04]],bot:[[0,-.028],[.03,-.052],[.12,-.115],[.28,-.19],[.48,-.215],[.7,-.175],[.88,-.082],[1,-.038]],wid:[[0,.012],[.05,.036],[.18,.068],[.4,.078],[.65,.056],[.88,.024],[1,.013]],eye:[.135,.052,.025],fins:{d:[.24,.97,.085,.095,.5],a:[.42,.97,.08,.085,.5],t:[.2,.2,"gabel"],p:[.33,-.02,.16],v:[.33,.1]},iris:["#20242c","#0a0a0c"],scale:.42,sc:.35,skin:(i,t)=>{let e=ce([.012,.075,.62],[.02,.16,.86],.5+.5*hr(i*14,t*5)-t*.25);e=ce(e,[.05,.28,.9],xt(-.3,-1,t)*.4);let n=Math.hypot((i-.66)/.235,(t-.2)/.5),s=xt(.42,.52,t+.06*Math.sin(i*9))*xt(.17,.24,i);s=Math.max(s,xt(.2,.13,Math.abs(n-1))),s=Math.max(s,xt(.93,.97,i)*0);let r=xt(.79,.985,i)-Math.abs(t)*.55;return e=ce(e,ur,s),e=ce(e,[.98,.72,.02],xt(.2,.3,r)),e},fin:(i,t,e)=>i===2?(()=>{let n=[.99,.73,.02],s=Math.abs(t-.5)*2;return n=ce(n,ur,xt(.72,.82,s)),n})():i===3?ce([.02,.13,.72],[.62,.6,.1],xt(.72,.95,e)*.8):ce(ce([.02,.14,.8],ur,xt(.2,.5,e)*.3),ur,xt(.78,.86,e))},blenny:{name:"Der Blenny",art:"Schleimfisch",L:7.2,r:.95,v:10,turn:6,ab:"Tarnung",abText:"Klammert sich fest und wird unsichtbar. Grast Algen doppelt so schnell.",stats:[2,5,4],cd:8,top:[[0,.02],[.02,.075],[.07,.108],[.18,.106],[.4,.092],[.7,.066],[1,.042]],bot:[[0,-.03],[.03,-.055],[.1,-.082],[.25,-.092],[.45,-.082],[.7,-.056],[1,-.036]],wid:[[0,.034],[.04,.062],[.12,.074],[.3,.07],[.6,.046],[1,.016]],eye:[.072,.078,.03],fins:{d:[.16,.97,.1,.085,.42],a:[.42,.97,.052,.052,.5],t:[.17,.1,"rund"],p:[.22,-.04,.17],v:[.16,.11]},iris:["#d9a24a","#5a2c10"],scale:.5,cirri:1,skin:(i,t)=>{let e=hr(i*9,t*2.4),n=.5+.5*Math.sin(i*46+hr(i*8,t*3)*5),s=ce([.2,.13,.075],[.44,.31,.18],e);s=ce(s,[.1,.062,.04],n*xt(-.7,.3,t)*.72),s=ce(s,[.66,.55,.4],xt(-.35,-1,t)*.7);let r=i*44,a=t*6+20,o=Math.floor(r),c=Math.floor(a),l=di(o,c),h=.25+.5*di(o+9,c),d=.25+.5*di(o,c+9),f=Math.hypot(r-o-h,a-c-d);return s=ce(s,l>.75?[.5,.68,.78]:[.62,.3,.1],l>.5?xt(.1+.12*di(o+3,c+5),.04,f)*.75:0),s},fin:(i,t,e)=>{let n=ce([.34,.24,.14],[.6,.46,.28],hr(t*12,e*4));return n=ce(n,[.12,.07,.05],xt(.55,.75,hr(t*26,e*5))),ce(n,[.8,.5,.22],xt(.9,1,e)*.7)}}},hs=512,Ze=1024;function Ec(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d"),r=s.createImageData(i,t);return e(r.data),s.putImageData(r,0,0),n}var lr=i=>255*Math.pow(Kt(i,0,1),1/2.2),bh={};function qv(i){if(bh[i])return bh[i];let t=pa[i],e=fa(t.top),n=fa(t.bot),s=0;for(let g=0;g<=50;g++)s=Math.max(s,e(g/50),-n(g/50));s*=1.02;let[r,a,o]=t.eye,c=new Float32Array(Ze*hs),l=Ec(Ze,hs,g=>{for(let v=0;v<hs;v++)for(let m=0;m<Ze;m++){let p=m/Ze,b=(1-v/hs)*2*s-s,M=e(p),y=n(p),T=(b-(M+y)/2)/((M-y)/2+1e-4),w=t.skin(p,Kt(T,-1.2,1.2)),C=74/t.scale*1,R=p*C*.8/.5*.62,x=b/.8*C,_=Math.floor(x),A=R+(_&1)*.5,I=A-Math.floor(A)-.5,L=x-_,D=Math.hypot(I*1.05,(L-.5)*.9),O=xt(.12,.3,p)*xt(.62,.3,D);c[v*Ze+m]=O*.5;let N=1-.16*xt(.32,.5,D)*xt(.12,.3,p);w=w.map(bt=>bt*N*(.94+.12*di(m,v)));let W=p-(.225+t.fins.p[0]*.16)+T*T*.05,z=xt(.009,.001,Math.abs(W))*xt(.75,.5,Math.abs(T));w=ce(w,[w[0]*.3,w[1]*.25,w[2]*.25],z*.75),c[v*Ze+m]-=z*.9,c[v*Ze+m]+=.25*xt(.06,0,W)*xt(-.08,0,W);let $=b-(n(0)+e(0))/2+p*.28+.004,K=xt(.0048,.0018,Math.abs($))*xt(.062,.052,p);w=ce(w,[.03,.01,.01],K*.9),c[v*Ze+m]-=K*.8;let et=Math.hypot((p-r)*.8,b-a)/o;w=ce(w,[w[0]*.35,w[1]*.3,w[2]*.3],xt(1.35,1.05,et)*.7);let ct=Math.abs(T-.32+p*.3);c[v*Ze+m]+=xt(.03,0,ct)*.15*xt(.25,.35,p);let ht=(v*Ze+m)*4;g[ht]=lr(w[0]),g[ht+1]=lr(w[1]),g[ht+2]=lr(w[2]),g[ht+3]=255}}),h=Ec(Ze,hs,g=>{for(let v=0;v<hs;v++)for(let m=0;m<Ze;m++){let p=v*Ze+m,b=c[p+(m<Ze-1?1:0)]-c[p-(m?1:0)],M=c[p+(v<hs-1?Ze:0)]-c[p-(v?Ze:0)];g[p*4]=128-b*420,g[p*4+1]=128+M*420,g[p*4+2]=235,g[p*4+3]=255}}),d=Ec(2048,512,g=>{for(let v=0;v<4;v++)for(let m=0;m<512;m++)for(let p=0;p<512;p++){let b=p/511,M=1-m/511,y=[15,13,13,12][v],T=t.fin(v,b,M),w=b*y+Math.sin(M*3)*.1,C=Math.abs(w-Math.floor(w)-.5),R=xt(.5,.3,C),x=.5+.5*Math.sin(M*90);T=T.map(L=>L*(1.12-.45*xt(.16,.02,C)*(.6+.4*x))*(.8+.25*R));let _=.978+.012*Math.sin(w*6.283+1.57),A=1,I=(m*2048+v*512+p)*4;g[I]=lr(T[0]),g[I+1]=lr(T[1]),g[I+2]=lr(T[2]),g[I+3]=A*255}}),f=Ec(256,256,g=>{let v=b=>{let M=new It(b).convertLinearToSRGB();return[parseInt(b.slice(1,3),16),parseInt(b.slice(3,5),16),parseInt(b.slice(5,7),16)]},m=v(t.iris[0]),p=v(t.iris[1]);for(let b=0;b<256;b++)for(let M=0;M<256;M++){let y=(M-127.5)/127.5,T=(b-127.5)/127.5,w=Math.hypot(y,T),C=Math.atan2(T,y),R=ce(m,p,xt(.45,.95,w)*.8+.35*Ac(C*9,w*6));R=ce(R,[250,205,120],xt(.045,0,Math.abs(w-.5))*.8),R=ce(R,[3,3,6],xt(.485,.455,w));let x=(b*256+M)*4;g[x]=R[0],g[x+1]=R[1],g[x+2]=R[2],g[x+3]=255}}),u=(g,v=!0)=>{let m=new Gr(g);return v&&(m.colorSpace=De),m.anisotropy=8,m};return bh[i]={map:u(l),nrm:u(h,!1),fin:u(d),eye:u(f),ym:s,geo:Yv(t,s)}}function Yv(i,t){let e=fa(i.top),n=fa(i.bot),s=fa(i.wid),r=64,a=40,o=[],c=[],l=[],h=(L,D)=>{let O=e(L),N=n(L),W=Math.sin(D),z=Math.cos(D),$=(O+N)/2+(O-N)/2*W;return[Ht(ls,cs,L),$,s(L)*Math.sign(z)*Math.pow(Math.abs(z),.88)*(1+.06*W*(W<0?-1:0))]};for(let L=0;L<=r;L++){let D=Math.pow(L/r,1.35);for(let O=0;O<a;O++){let N=h(D,O/a*6.2832);o.push(...N),c.push(D,(N[1]+t)/(2*t))}}for(let L=0;L<r;L++)for(let D=0;D<a;D++){let O=L*a+D,N=L*a+(D+1)%a,W=O+a,z=N+a;l.push(O,N,W,N,z,W)}o.push(ls+.004,(e(0)+n(0))/2,0),c.push(0,(o[o.length-2]+t)/(2*t));for(let L=0;L<a;L++)l.push(o.length/3-1,(L+1)%a,L);let d=new xe;d.setAttribute("position",new Jt(o,3)),d.setAttribute("uv",new Jt(c,2)),d.setIndex(l),d.computeVertexNormals();{let L=d.attributes.normal,D=d.attributes.position;if(L.getZ(10*a)*D.getZ(10*a)<0){for(let O=0;O<L.array.length;O++)L.array[O]*=-1;for(let O=0;O<l.length;O+=3)[l[O],l[O+1]]=[l[O+1],l[O]];d.setIndex(l)}}let f=[],u=[],g=[],v=[],m=[],p=(L,D,O,N,W=0,z=1)=>{let $=f.length/3;for(let K=0;K<=D;K++)for(let et=0;et<=O;et++){let ct=K/D,ht=et/O,bt=N(ct,ht);f.push(...bt),u.push((L+.008+ct*.984)/4,ht),g.push(ht*z),v.push(W)}for(let K=0;K<D;K++)for(let et=0;et<O;et++){let ct=$+K*(O+1)+et,ht=ct+O+1;m.push(ct,ht,ct+1,ht,ht+1,ct+1)}},b=i.fins,M=(L,[D,O,N,W,z],$,K)=>p(L,44,6,(et,ct)=>{let ht=Ht(D,O,et),bt=W?et<z?N*Math.pow(Math.sin(xt(0,1,Kt(et/z*.62+.03,0,1))*Math.PI*.5+et/z*1.05*.9),.7):Ht(N*.62,W,xt(z,z+.28,et))*Math.pow(Kt((1.04-et)/.34,0,1),.45):N*Math.pow(Math.sin(Kt(et*.9+.12,0,1)*Math.PI),.55),Ot=$(ht);return[Ht(ls,cs,ht)-ct*bt*(.45+.6*et),Ot-K*.008+K*ct*bt,Math.sin(et*14)*.003*ct]});M(0,b.d,e,1),M(1,b.a,n,-1);{let[L,D,O]=b.t,N=(e(1)+n(1))/2,W=(e(1)-n(1))/2;p(2,26,9,(z,$)=>{let K=(z-.5)*2,et=O==="gabel"?.72+.28*Math.pow(Math.abs(K),1.6):Math.sqrt(1-K*K*.42),ct=N+K*Ht(W*.95,D,Math.pow($,.72));return[cs+.012-$*L*et,ct,0]},0,1.1)}for(let L of[1,-1]){let[D,O,N]=b.p,W=s(D)*.96;p(3,12,7,(K,et)=>{let ct=(K-.5)*1.75,ht=N*et*(1-.18*ct*ct);return[Ht(ls,cs,D)-Math.cos(ct)*ht*.8-.003,O-Math.sin(ct)*ht*.95-ht*.12,L*(W+ht*.5)]},L,1);let[z,$]=b.v;p(3,7,5,(K,et)=>{let ct=Ht(.15,1.15,K);return[Ht(ls,cs,z)-Math.cos(ct)*$*et-K*.02,n(z)+.012-Math.sin(ct)*$*et,L*(s(z)*.35+et*$*.22)]},0,.5)}if(i.cirri)for(let L of[1,-1])p(3,3,4,(D,O)=>[Ht(ls,cs,i.eye[0])-.004+(D-.5)*.009*(1.3-O)-O*O*.012,i.eye[1]+i.eye[2]*.85+O*.045,L*(.045+O*.014)],0,.6);let y=new xe;y.setAttribute("position",new Jt(f,3)),y.setAttribute("uv",new Jt(u,2)),y.setAttribute("aK",new Jt(g,1)),y.setAttribute("aS",new Jt(v,1)),y.setIndex(m),y.computeVertexNormals();let[T,w,C]=i.eye,R=[],x=[],_=[],A=[];for(let L of[1,-1]){let D=0;for(let $=0;$<40;$++){let K=$/40*1.5708,et=h(T,K);if(et[1]>=w){D=Math.abs(et[2]);break}}let O=new Fe(C,28,18),N=O.attributes.position,W=R.length/3,z=i.cirri?.25:.06;for(let $=0;$<N.count;$++){let K=N.getX($),et=N.getY($),ct=N.getZ($);_.push(.5+K/C*.5*L,.5+et/C*.5),x.push(K/C,et/C,ct/C),ct*=.62,R.push(Ht(ls,cs,T)+K+ct*L*.22,w+et+Math.abs(ct)*0,L*D*.93+ct)}for(let $=0;$<O.index.count;$++)A.push(W+O.index.getX($))}let I=new xe;return I.setAttribute("position",new Jt(R,3)),I.setAttribute("normal",new Jt(x,3)),I.setAttribute("uv",new Jt(_,2)),I.setIndex(A),{body:d,fin:y,eye:I}}var zd="uniform float uPh,uAmp,uBend,uPec,uMo; float swim(float q){ return uAmp*(.012*(1.-q)+.105*q*q)*sin(uPh-q*5.2)+uBend*q*q*.3; }",Sh="{ float q=.5-position.x; transformed.z+=swim(q); transformed.x-=abs(uBend)*q*q*.05; }",$v="{ float q=.5-position.x; float ds=(swim(q+.02)-swim(q-.02))/.04; objectNormal.x+=ds*objectNormal.z; }",us=class{constructor(t,e){let n=this.S=pa[e],s=qv(e);this.id=e,this.L=n.L,this.r=n.r;let r=this.un={uPh:{value:Math.random()*9},uAmp:{value:.4},uBend:{value:0},uPec:{value:0},uMo:{value:0},uCam:{value:0}},a=this.g=new He;a.scale.setScalar(n.L);let o={vpars:zd,uni:r,vnrm:$v},c="uniform float uCam;",l="if(uCam>.01){ float n=fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9,78.2)))*43758.5); if(n<uCam*.72) discard; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.14,.22),uCam*.7); }";this.body=new Ft(s.geo.body,Ee(new wi({map:s.map,normalMap:s.nrm,normalScale:new vt(.55*(n.sc||1),.55*(n.sc||1)),roughness:.4,clearcoat:.55,clearcoatRoughness:.22,iridescence:.22,iridescenceIOR:1.35,specularIntensity:.8}),{key:"fbody",...o,pars:c,color:l,fluo:.1,trans:.1,vert:Sh+"transformed.y-=uMo*.045*smoothstep(.41,.5,position.x)*smoothstep(-.005,-.03,position.y+(.5-position.x)*.3); transformed.y+=uMo*.02*smoothstep(.45,.5,position.x)*smoothstep(-.012,.004,position.y+(.5-position.x)*.3);"})),this.fins=new Ft(s.geo.fin,Ee(new cn({map:s.fin,side:be,roughness:.45,transparent:!1}),{key:"ffin",...o,vpars:zd+"attribute float aK,aS;",pars:c,color:l,fluo:.12,trans:.75,vert:Sh+"transformed.z+=aS*aK*(.035+sin(uPec)*.075)+(1.-abs(aS))*aK*sin(uPh*.8+position.x*17.)*.012; transformed.y+=abs(aS)*aK*cos(uPec)*.035; transformed.x+=abs(aS)*aK*sin(uPec)*.03;"})),this.eyes=new Ft(s.geo.eye,Ee(new wi({map:s.eye,roughness:.25,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6}),{key:"feye",...o,pars:c,color:l,vert:Sh,trans:.12}));for(let h of[this.body,this.fins,this.eyes])h.castShadow=h.receiveShadow=!0,h.frustumCulled=!1,a.add(h);t.add(a),this.p=B(0,25,15),this.v=B(),this.q=new ve,this.dir=B(1,0,0),this.roll=0,this.yr=0,this.mouth=0,this.pf=Math.random()*6,this.st=0,this.cam=0,this.stun=0}face(t,e,n=this.S.turn){let s=Math.atan2(this.dir.z,this.dir.x),a=Math.atan2(t.z,t.x)-s;a=Math.atan2(Math.sin(a),Math.cos(a));let o=Kt(a*n,-n*1.4,n*1.4)*e,c=Math.asin(Kt(this.dir.y,-1,1)),l=Math.asin(Kt(t.y,-.97,.97)),h=c+(l-c)*(1-Math.exp(-n*e)),d=s+(Math.abs(o)>Math.abs(a)?a:o);this.dir.set(Math.cos(d)*Math.cos(h),Math.sin(h),Math.sin(d)*Math.cos(h)),this.yr=Ht(this.yr,o/e,1-Math.exp(-e*7))}pose(t){let e=this.v.length(),n=this.un,s=Kt(this.v.dot(this.dir)/this.S.v,-.4,2.4);this.fr=Ht(this.fr||4,4.5+Math.abs(s)*9,1-Math.exp(-t*5)),n.uPh.value+=this.fr*t*(6/this.L+.25)*(this.stun>0?.2:1),n.uAmp.value=Ht(n.uAmp.value,this.stun>0?.15:.28+Kt(Math.abs(s),0,1.6)*.6,1-Math.exp(-t*6)),n.uBend.value=Ht(n.uBend.value,Kt(-this.yr*.24,-.9,.9),1-Math.exp(-t*8)),this.pf+=t*(e<3?7:3.5+s*2),n.uPec.value=e>this.S.v*1.15?Ht(n.uPec.value,-1.4,.15):Math.sin(this.pf),this.mouth=Math.max(0,this.mouth-t*4.5),n.uMo.value=Math.max(this.mouth,.16+.12*Math.sin(this.pf*.55)),n.uCam.value=Ht(n.uCam.value,this.cam,1-Math.exp(-t*6)),this.stun=Math.max(0,this.stun-t);let r=this.dir,a=B().crossVectors(r,B(0,1,0)).normalize(),o=B().crossVectors(a,r);this.q.setFromRotationMatrix(new Xt().makeBasis(r,o,a)),this.roll=Ht(this.roll,this.stun>0?1.1:Kt(-this.yr*.09,-.45,.45),1-Math.exp(-t*5)),this.q.multiply(new ve().setFromAxisAngle(B(1,0,0),-this.roll)),this.g.quaternion.copy(this.q),this.g.position.copy(this.p),this.g.position.y+=Math.sin(n.uPh.value*.35)*.05*this.L*.1}nose(t=.5){return this.p.clone().addScaledVector(this.dir,this.L*t)}set visible(t){this.g.visible=t}get visible(){return this.g.visible}};var Zv=B(0,1,0),ma=new Xt,Pi=new ve,Cc=B(),Jv=new It,fi=(i,t,e)=>Math.min(Ie(i,t,e),t-xn(i,e)),Cn=(i,t=B())=>{t.set(fi(i.x+.6,i.y,i.z)-fi(i.x-.6,i.y,i.z),fi(i.x,i.y+.6,i.z)-fi(i.x,i.y-.6,i.z),fi(i.x,i.y,i.z+.6)-fi(i.x,i.y,i.z-.6));let n=t.length();return n>1e-5?t.multiplyScalar(1/n):t.set(0,1,0)},_n=(i,t=0)=>{for(let e=0;e<4;e++){let n=fi(i.x,i.y,i.z);i.addScaledVector(Cn(i),t-n)}return i},Ri=(i="crit",t={},e={})=>Ee(new cn({vertexColors:!0,roughness:.35,side:be,...t}),{key:i,fluo:.15,trans:.25,...e}),Rc=class{constructor(t,e){let n=new Hn(.88,1,1,7,1);n.translate(0,.5,0),this.m=new on(n,Ee(new cn({roughness:.35}),{key:"limb",trans:.3,fluo:.1}),e),this.m.castShadow=!0,this.m.frustumCulled=!1,this.i=0,t.add(this.m),this.d=B()}begin(){this.i=0}seg(t,e,n,s){let r=this.d.subVectors(e,t),a=r.length()||1e-4;Pi.setFromUnitVectors(Zv,r.multiplyScalar(1/a)),this.m.setMatrixAt(this.i,ma.compose(t,Pi,Cc.set(n,a*1.04,n))),this.m.setColorAt(this.i++,Jv.setRGB(...s))}end(){this.m.count=this.i,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}},dr=class{constructor(t,e){this.p=_n(t.clone(),e),this.h=e,this.up=Cn(this.p),this.dir=B(1,0,0),this.sp=0}frame(){let t=this.up,e=this.dir.addScaledVector(t,-this.dir.dot(t)).normalize(),n=B().crossVectors(e,t);return this.zz=n,ma.makeBasis(e,t,n)}move(t,e,n){let s=e?B().subVectors(e,this.p):null,r=0;return s&&(r=s.length(),s.addScaledVector(this.up,-s.dot(this.up)),s.lengthSq()>.01&&(s.normalize(),this.dir.lerp(s,1-Math.exp(-t*4)).normalize())),this.sp=Ht(this.sp,s&&r>.6?n:0,1-Math.exp(-t*6)),this.p.addScaledVector(this.dir,this.sp*t),this.p.x=Kt(this.p.x,-31,31),this.p.z=Kt(this.p.z,-20,27),_n(this.p,this.h),this.up.lerp(Cn(this.p),1-Math.exp(-t*7)).normalize(),r}},Kv={hisp:{a:ee("#f4f1ea"),b:ee("#c0171a"),leg:ee("#f3e9e4"),ant:ee("#ffffff")},clean:{a:ee("#d9a03a"),b:ee("#c4121a"),leg:ee("#e9b85a"),ant:ee("#ffffff"),stripe:1},pistol:{a:ee("#b8742f"),b:ee("#5b2f16"),leg:ee("#c98b4a"),ant:ee("#d9a868")}},fr=class extends dr{constructor(t,e,n,s){super(n,s*.2),this.s=s,this.kind=e;let r=this.pal=Kv[e],a=new hn,o=[],c=34;for(let u=0;u<=c;u++){let g=u/c;o.push(B(.42-g*.98,.02+.1*Math.sin(g*2.6)-.2*Math.pow(Math.max(0,g-.55)/.45,1.7),0))}let l=u=>r.stripe?r.a:u<.06||u>.2&&u<.33||u>.47&&u<.6||u>.74&&u<.86||u>.95?r.b:r.a;if(a.tube(o,u=>u<.08?.02+u*.55:u<.42?.066+.03*Math.sin((u-.08)/.34*3.14):Ht(.074,.03,(u-.42)/.58)*(1+.1*Math.abs(Math.sin(u*44))),l,14),r.stripe){let u=a.p.length/3;for(let g=0;g<u;g++){let v=a.p[g*3+1]-(.02+.1*Math.sin((.42-a.p[g*3])/.98*2.6)),m=Math.abs(a.p[g*3+2]),p=v>.03?m<.016?ee("#ffffff"):r.b:r.a;a.c.splice(g*3,3,...p)}}let h=new Fe(1,10,6),d=(u,g,v=new Ve)=>new Xt().compose(u,new ve().setFromEuler(v),g);for(let u=-2;u<=2;u++)a.add(h,d(B(-.6,-.15,u*.032),B(.075,.012,.03),new Ve(0,u*.3,.5)),u%2?r.b:r.a);a.tube([B(.4,.05,0),B(.52,.1,0)],u=>.014*(1-u*.8),()=>r.b,5);for(let u of[1,-1])a.tube([B(.36,.06,u*.02),B(.41,.095,u*.06)],()=>.011,()=>r.a,5),a.add(h,d(B(.415,.1,u*.065),B(.022,.022,.022)),[.01,.01,.012]);this.g=new He;let f=new Ft(a.geo(),Ri());f.castShadow=f.receiveShadow=!0,this.g.add(f),this.g.scale.setScalar(s),t.add(this.g),this.l=new Rc(t,130),this.feet=[];for(let u=0;u<8;u++)this.feet.push({p:null,from:B(),to:B(),t:1});this.claw=0,this.open=0,this.t=qt()*9,this.big=e==="pistol",this.hide=0}local(t,e,n){return B(t,e,n).multiplyScalar(this.s).applyMatrix4(this.mat)}ik(t,e,n,s,r){let a=B().subVectors(e,t),o=Kt(a.length(),.01,n+s-.01),c=(n*n-s*s+o*o)/(2*o),l=Math.sqrt(Math.max(0,n*n-c*c));a.normalize();let h=r.clone().addScaledVector(a,-r.dot(a)).normalize();return t.clone().addScaledVector(a,c).addScaledVector(h,l)}pose(t,e){this.t+=t;let n=this.s,s=this.t,r=this.pal,a=this.frame();this.g.quaternion.setFromRotationMatrix(a),this.g.position.copy(this.p).addScaledVector(this.up,Math.sin(s*1.7)*.02*n),this.mat=new Xt().compose(this.g.position,this.g.quaternion,B(1,1,1));let o=this.l,c=this.zz;o.begin();for(let f=0;f<8;f++){let u=f%2?1:-1,g=f>>1,v=this.feet[f],m=this.local(.3-g*.15+this.sp*.012,-.1,u*(.34+(g%3===1?.06:0)));_n(m,0),v.p||(v.p=m.clone());let p=v.p.distanceTo(m);v.t>=1&&p>.16*n&&this.feet[f^1].t>=1&&(v.from.copy(v.p),v.to.copy(m).addScaledVector(this.dir,.1*n*Math.min(1,this.sp)),v.t=0),p>n&&v.p.copy(m),v.t<1&&(v.t=Math.min(1,v.t+t*(6+this.sp)),v.p.lerpVectors(v.from,v.to,v.t).addScaledVector(this.up,Math.sin(v.t*3.14)*.08*n));let b=this.local(.2-g*.09,-.02,u*.06),M=this.ik(b,v.p,.26*n,.3*n,this.up.clone().addScaledVector(c,u*.5)),y=M.clone().lerp(v.p,.5);o.seg(b,M,.014*n,r.leg),o.seg(M,y,.011*n,r.b),o.seg(y,v.p,.008*n,r.leg)}let l=this.kind==="clean"?.55:1,h=e&&this.claw>.02?B().subVectors(e,this.p).normalize():this.dir;for(let f of[1,-1]){let u=this.big&&f>0?1.9:1,g=this.local(.32,-.02,f*.06),v=Math.sin(s*1.3+f)*.03,m=this.local(.62*l+v,.05+v,f*(.3-.05*u)),p=g.clone().addScaledVector(h,.82*n).addScaledVector(c,f*.08*n),b=this.local(.45,.5,f*.3),M=this.claw,y=M<.5?m.clone().lerp(b,M*2):b.clone().lerp(p,(M-.5)*2),T=this.ik(g,y,.4*n*Math.max(l,.7),.46*n*Math.max(l,.7),c.clone().multiplyScalar(f).addScaledVector(this.up,.5)),w=.021*n*(u>1?1.4:1);o.seg(g,T,w*.8,r.leg),o.seg(T,T.clone().lerp(y,.5),w,r.b),o.seg(T.clone().lerp(y,.5),y,w*1.15,r.a);let C=B().subVectors(y,T).normalize().lerp(h,.4).normalize(),R=.2*n*u*(l<1?.4:1),x=y.clone().addScaledVector(C,R),_=.18+.12*Math.sin(s*2+f)+this.open*.5,A=B().crossVectors(C,this.up).normalize();o.seg(y,y.clone().addScaledVector(C,R*.5),w*2*(u>1?1.7:1),r.b),o.seg(x,y.clone().addScaledVector(C,R*.4),w*1.7*(u>1?1.8:1),r.a);for(let I of[1,-1])o.seg(x.clone().addScaledVector(C,-R*.1),x.clone().addScaledVector(C,R*.72).addScaledVector(A,I*_*R),w*.95*(u>1?1.5:1),I>0?r.b:r.a)}let d=this.kind==="hisp"?1.7:this.kind==="clean"?1.5:.5;for(let f=0;f<6;f++){let u=f%2?1:-1,g=f>>1,v=this.local(.42,.04,u*.02),m=this.dir.clone().multiplyScalar([.9,.35,-.5][g]).addScaledVector(c,u*[.45,.85,.7][g]).addScaledVector(this.up,[.35,.55,.6][g]).normalize(),p=7;for(let b=0;b<p;b++){let M=b/p,y=v.clone().addScaledVector(m,d*n/p).addScaledVector(this.up,-(M*M)*.05*n+Math.sin(s*1.4+f*1.7+M*3)*.03*n*M).addScaledVector(c,Math.cos(s*1.1+f*2.1+M*2.4)*.04*n*M);o.seg(v,y,.0055*n*(1-M*.7)+.008,r.ant),v=y}}o.end()}set visible(t){this.g.visible=t,this.l.m.visible=t}};function kd(i){let t=new hn,e=110,n=16,s=i.turns||3.4,r=i.k||.19,a=ee(i.a),o=ee(i.b),c=(h,d)=>{let f=h*s*6.2832,u=Math.exp(r*(f-s*6.2832)),g=u*.52,v=u*.55+g*Math.cos(d),m=-u*(i.h||1.5)+g*Math.sin(d)*1.1;return B(v*Math.cos(f),m+(i.h||1.5)*.8,v*Math.sin(f))},l=.001;for(let h=0;h<=e;h++)for(let d=0;d<=n;d++){let f=h/e,u=d/n*6.2832,g=c(f,u),v=c(f,u+l).sub(g).cross(c(f+l,u).sub(g)).normalize(),m=i.pat==="streif"?xt(-.1,.3,Math.sin(u*4+.4)):i.pat==="fleck"?xt(.2,.5,Math.sin(f*90)*Math.sin(u*3+f*30)):.25+.2*Math.sin(f*160);t.v(g,v,[Ht(a[0],o[0],m),Ht(a[1],o[1],m),Ht(a[2],o[2],m)])}for(let h=0;h<e;h++)for(let d=0;d<n;d++){let f=h*(n+1)+d,u=f+n+1;t.i.push(f,u,f+1,u,u+1,f+1)}return t.geo()}var wh=(i,t,e)=>{let n=new Ft(kd(t),Ri());return n.scale.setScalar(e),n.castShadow=n.receiveShadow=!0,i.add(n),n},pr=class extends dr{constructor(t,e,n,s){super(e,n*.55),this.s=n,this.sh=wh(t,s,n*.8),this.l=new Rc(t,40),this.feet=Array.from({length:6},()=>({p:null,from:B(),to:B(),t:1})),this.t=qt()*9,this.hide=0,this.home=e.clone(),this.tg=null,this.scene=t}setShell(t){this.scene.remove(this.sh),this.sh=t,t.scale.setScalar(this.s*.92)}wander(t,e=.7){(!this.tg||this.move(t,this.tg,this.hide>0?0:e)<1||qt()<.001)&&(this.tg=_n(this.home.clone().add(B(tt(-7,7),tt(-1,2),tt(-6,6))),this.h)),this.hide=Math.max(0,this.hide-t)}pose(t){this.t+=t;let e=this.s,n=this.frame(),s=this.zz,r=ee("#c23a1c"),a=ee("#f0a060");this.sh.position.copy(this.p).addScaledVector(this.dir,-.25*e).addScaledVector(this.up,.12*e),this.sh.quaternion.setFromRotationMatrix(n).multiply(new ve().setFromEuler(new Ve(.5,2.2,1.05+Math.sin(this.t*3)*.03*Math.min(1,this.sp))));let o=this.l,c=(h,d,f)=>this.p.clone().addScaledVector(this.dir,h*e).addScaledVector(this.up,d*e).addScaledVector(s,f*e),l=this.hide>0?.25:1;o.begin(),o.seg(c(-.05,-.12,0),c(.42*l,-.12,0),.2*e,r);for(let h=0;h<6;h++){let d=h%2?1:-1,f=h>>1,u=this.feet[h],g=_n(c((.75-f*.3)*l,-.4,d*(.62+.1*f)*l),0);(!u.p||this.hide>0)&&(u.p=g.clone()),u.t>=1&&u.p.distanceTo(g)>.26*e&&this.feet[h^1].t>=1&&(u.from.copy(u.p),u.to.copy(g),u.t=0),u.t<1&&(u.t=Math.min(1,u.t+t*6),u.p.lerpVectors(u.from,u.to,u.t).addScaledVector(this.up,Math.sin(u.t*3.14)*.15*e));let v=c(.3*l-f*.08,-.15,d*.1),m=v.clone().lerp(u.p,.5).addScaledVector(this.up,.28*e*l);o.seg(v,m,.07*e,r),o.seg(m,u.p,.05*e,a)}for(let h of[1,-1]){let d=c(.35*l,0,h*.07),f=c(.55*l,.24*l,h*.13);o.seg(d,f,.025*e,a),o.seg(f,f.clone().addScaledVector(this.up,.07*e),.045*e,[.01,.01,.01]);let u=c(.62*l,-.15,h*.22),g=c(.86*l,-.12+.05*Math.sin(this.t*2+h),h*.12);o.seg(c(.3*l,-.15,h*.1),u,.08*e,r),o.seg(u,g,.11*e,r);let v=c(.5*l,.05,h*.05);for(let m=0;m<3;m++){let p=v.clone().addScaledVector(this.dir,.22*e*l).addScaledVector(s,h*.1*e).addScaledVector(this.up,.08*e*Math.sin(this.t*3+m+h));o.seg(v,p,.012*e,a),v=p}}o.end()}},Pc=class extends dr{constructor(t,e,n,s){super(e,n*.12),this.s=n,this.g=new He;let r=new Ft(kd(s),Ri());r.scale.setScalar(n*.75),r.position.y=n*.3,r.rotation.set(.35,1.2,.3),r.castShadow=!0;let a=new Ft(new Fe(1,16,10),Ee(new cn({color:"#8d7a5e",roughness:.3}),{key:"foot",trans:.5}));a.scale.set(n*.8,n*.14,n*.42),a.position.x=n*.12,this.g.add(r,a),t.add(this.g),this.home=e.clone(),this.tg=null}update(t){(!this.tg||this.move(t,this.tg,.28)<1)&&(this.tg=_n(this.home.clone().add(B(tt(-8,8),tt(-3,5),tt(-6,6))),this.h)),this.g.quaternion.setFromRotationMatrix(this.frame()),this.g.position.copy(this.p)}},Ic=class extends dr{constructor(t,e){super(e,.22);let n=new hn,s=2.6,r=26,a=150,o=(u,g)=>{let v=Math.pow(Math.abs(Math.cos(g*2.5)),1.5),m=Ht(.3,1,v),p=.42*(1-Math.pow(u,2.2))*(.45+.55*v)+.035*Math.sin(u*60)*Math.sin(g*50)*(1-u);return B(Math.cos(g)*u*s*m,p,Math.sin(g)*u*s*m)},c=[];for(let u=0;u<=r;u++)for(let g=0;g<=a;g++)c.push(o(u/r,g/a*6.2832));let l=c.map(()=>B()),h=(u,g)=>u*(a+1)+g,d=B(),f=B();for(let u=0;u<r;u++)for(let g=0;g<a;g++)for(let[v,m,p]of[[h(u,g),h(u,g+1),h(u+1,g)],[h(u,g+1),h(u+1,g+1),h(u+1,g)]])d.subVectors(c[m],c[v]).cross(f.subVectors(c[p],c[v])),l[v].add(d),l[m].add(d),l[p].add(d),n.i.push(v,m,p);c.forEach((u,g)=>{let v=.75+.4*qt();n.v(u,l[g].normalize(),[.62*v,.055*v,.02*v])}),this.g=new Ft(n.geo(),Ri("star",{roughness:.7},{pars:hi,fluo:.3})),this.g.castShadow=this.g.receiveShadow=!0,t.add(this.g),this.home=e.clone(),this.tg=null}update(t){(!this.tg||this.move(t,this.tg,.12)<1)&&(this.tg=_n(this.home.clone().add(B(tt(-6,6),tt(-1,6),tt(-5,5))),this.h)),this.g.quaternion.setFromRotationMatrix(this.frame()),this.g.position.copy(this.p)}},ds=class{constructor(t,e,n){let s=new hn,r;if(e==="cope"){s.tube([0,.25,.5,.75,1].map(a=>B(.5-a,0,0)),a=>.04+.2*Math.sin(Math.pow(1-a,.7)*3),a=>[.75,.9-a*.2,.7],8);for(let a of[1,-1])s.tube([B(.4,0,0),B(.3,.08,a*.4),B(-.1,.1,a*.75)],()=>.025,()=>[.9,1,.9],4);r=Ri("cope",{},{fluo:1,trans:1.4}),r.emissive=new It("#5fb8a0"),r.emissiveIntensity=.35}else if(e==="arte"){s.tube([0,.2,.4,.6,.8,1].map(a=>B(Math.cos(a*2.4)*.45,Math.sin(a*2.4)*.45-.25,0)),a=>.15*Math.sin((a*.85+.12)*3.1),a=>[.85,.26+a*.1,.1],8);for(let a=0;a<6;a++){let o=a/6*2.2+.1;s.tube([B(Math.cos(o)*.4,Math.sin(o)*.4-.25,0),B(Math.cos(o)*.18,Math.sin(o)*.18-.3,.1)],()=>.025,()=>[.9,.5,.25],4)}r=Ri("arte",{},{trans:1.2})}else e==="ei"?(s.add(new Fe(1,10,8),new Xt().makeScale(.2,.42,.2),a=>a.y>.5?[.5,.35,.3]:[.95,.3,.06]),s.add(new Fe(1,7,6),new Xt().compose(B(.1,.28,.1),new ve,B(.06,.06,.06)),[.02,.02,.05]),s.add(new Fe(1,7,6),new Xt().compose(B(-.06,.28,.14),new ve,B(.06,.06,.06)),[.02,.02,.05]),r=Ri("ei",{roughness:.15},{trans:1.4})):(s.add(new Yr(.42,1),new Xt().makeScale(1,.8,1),[.34,.15,.06]),r=Ri("pell",{roughness:.8}));this.m=new on(s.geo(),r,n),this.m.frustumCulled=!1,this.m.castShadow=e!=="cope",t.add(this.m),this.kind=e,this.items=[],this.n=n,this.draw()}add(t,e={}){let n={p:t.clone(),v:B(),s:tt(.8,1.2),a:tt(0,6),b:tt(0,6),w:tt(-1,1),t:0,cd:0,...e};return this.items.length<this.n&&this.items.push(n),n}draw(){let t=new Ve;this.items.forEach((e,n)=>{e.q?Pi.copy(e.q):Pi.setFromEuler(t.set(e.a,e.b,e.a*.7)),this.m.setMatrixAt(n,ma.compose(e.p,Pi,Cc.setScalar(e.s)))}),this.m.count=this.items.length,this.m.instanceMatrix.needsUpdate=!0}clear(){this.items.length=0,this.draw()}},jv=()=>new Pe({transparent:!0,depthWrite:!1,uniforms:{...ae},vertexShader:"varying vec3 vN,vW; void main(){ vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(instanceMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vN,vW; uniform samplerCube uEnvC; uniform vec3 uLampC; void main(){ vec3 v=normalize(vW-cameraPosition),n=normalize(vN); float f=1.-abs(dot(v,n)); vec3 r=reflect(v,n); vec3 e=textureLod(uEnvC,vec3(-r.x,r.yz),1.).rgb; float hi=pow(max(dot(r,vec3(0.,1.,0.)),0.),30.); gl_FragColor=vec4(e*1.2+uLampC*(hi*.35+pow(f,3.)*.045),clamp(.1+pow(f,2.2)*.85+hi,0.,1.)); }"}),Lc=class{constructor(t,e=420){this.m=new on(new Fe(1,12,9),jv(),e),this.m.frustumCulled=!1,this.n=e,this.i=[],t.add(this.m),this.rings=[]}emit(t,e=1,n=1,s=.12){for(let r=0;r<e&&this.i.length<this.n-150;r++)this.i.push({p:t.clone().add(B(tt(-1,1)*n,tt(-1,1)*n,tt(-1,1)*n)),v:B(tt(-1,1)*n*3,tt(0,3),tt(-1,1)*n*3),r:s*tt(.4,1.3),a:qt()*6,l:0})}update(t,e){let n=B();for(let r=this.i.length-1;r>=0;r--){let a=this.i[r];a.l+=t,Ci(a.p,e,n),a.v.lerp(B(n.x*.8+Math.sin(a.l*9+a.a)*1.6,11+a.r*22,n.z*.8+Math.cos(a.l*8+a.a)*1.6),1-Math.exp(-t*5)),a.p.addScaledVector(a.v,t),(a.p.y>49.4||a.l>9||Ie(a.p.x,a.p.y,a.p.z)<-.4)&&this.i.splice(r,1)}let s=0;Pi.identity();for(let r of this.i)this.m.setMatrixAt(s++,ma.compose(r.p,Pi,Cc.setScalar(r.r)));for(let r of this.rings)for(let a=0;a<26&&s<this.n;a++){let o=a/26*6.283+e*.8,c=r.r*(1+.05*Math.sin(o*3+e*4))*(r.k||1);this.m.setMatrixAt(s++,ma.compose(r.p.clone().addScaledVector(r.a,Math.cos(o)*c).addScaledVector(r.b,Math.sin(o)*c),Pi,Cc.setScalar((r.big||.17)*(1+.4*Math.sin(a*5.1+e*3)))))}this.m.count=s,this.m.instanceMatrix.needsUpdate=!0}},Dc=class{constructor(t,e=500){this.n=e,this.P=new Float32Array(e*3).fill(-99),this.C=new Float32Array(e*4),this.D=Array.from({length:e},()=>({l:0,v:B()})),this.k=0;let n=new xe;n.setAttribute("position",new Me(this.P,3)),n.setAttribute("aC",new Me(this.C,4)),this.m=new Wi(n,new Pe({transparent:!0,depthWrite:!1,uniforms:{uH:{value:800}},vertexShader:"attribute vec4 aC; uniform float uH; varying vec4 vC; void main(){ vC=aC; vec4 v=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*v; gl_PointSize=clamp(uH*(.16+.5*(1.-aC.a))/-v.z,1.,90.); }",fragmentShader:"varying vec4 vC; void main(){ float r=length(gl_PointCoord-.5); if(vC.a<=0.||r>.5) discard; gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(.5,.1,r)*.6); }"})),this.m.frustumCulled=!1,t.add(this.m)}burst(t,e,n,s=3,r=1){for(let a=0;a<e;a++){let o=this.k=(this.k+1)%this.n,c=this.D[o];c.l=c.m=r*tt(.5,1.2),c.v.set(tt(-1,1),tt(-.6,1),tt(-1,1)).multiplyScalar(s),this.P.set([t.x,t.y,t.z],o*3),this.C.set([...n,1],o*4)}}update(t){for(let e=0;e<this.n;e++){let n=this.D[e];if(n.l<=0){this.C[e*4+3]=0;continue}n.l-=t,n.v.multiplyScalar(Math.exp(-t*2.6)),this.P[e*3]+=n.v.x*t,this.P[e*3+1]+=n.v.y*t,this.P[e*3+2]+=n.v.z*t,this.C[e*4+3]=Math.max(0,n.l/n.m)}this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.aC.needsUpdate=!0}};var Ii=(i,t,e)=>i.distanceToSquared(t)<e*e,Vd=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},ga=(i,t,e)=>i<=t?3:i<=e?2:1,Qv=(i,t,e=()=>1)=>{let n=null,s=1e9;for(let r of i){if(!e(r))continue;let a=r.p.distanceToSquared(t);a<s&&(s=a,n=r)}return n},Th=[[9,20,20,2.7],[22,21,16,2.7],[31,11.3,0,2.3],[20,11.2,-2.6,2.1],[8,13,-7,2.5],[-5,17,-13,2.5],[-17.5,11,-15,2.4],[-19.6,9.6,-5,2.2],[-21,9.4,14,2.3],[-29,24,16,2.6],[-16,37.5,5,2.7],[4,36,-5,2.7],[23,32,5,2.7],[4,21.5,1,2.4],[-2,24,21,2.7]],tx={id:"fruehstueck",name:"Fr\xFChst\xFCck im Gegenstrom",hour:10.4,at:[2,36,15],brief:"Mit dem ersten Licht treiben Ruderfusskrebse durchs Becken, direkt auf den \xDCberlauf zu. Schnapp dir 14, bevor sie weg sind.",tip:"Sie sp\xFCren Druckwellen und springen davon. Schleich dich langsam an oder stoss blitzschnell zu.",start(i,t){t.n=0,t.lost=0,t.sp=0,t.tot=0,i.aggro=!1},dodge(i,t,e){return!1},eat(i,t){t.n++,t.n>=14&&i.win(ga(t.lost,5,11),`${t.lost} sind entwischt.`)},update(i,t,e){if(t.sp-=e,t.sp<=0&&t.tot<36&&i.cope.items.length<11){t.sp=1.5;let s=Math.random()<.5?-1:1,r=B(s*tt(8,27),tt(28,45),tt(8,24));for(let a=0;a<3;a++){let o=r.clone().add(B(tt(-3,3),tt(-2,2),tt(-3,3)));Ai(o.x,o.y,o.z)>.6&&(i.cope.add(o,{s:tt(.75,1.05)}),t.tot++)}}for(let s=i.cope.items.length-1;s>=0;s--){let r=i.cope.items[s],a=r.p.distanceTo(i.P.p),o=i.P.v.length();a<5&&o>6.5&&r.cd<=0&&!i.P.lunge&&qt()<e*5&&(r.cd=1.1,r.v.copy(r.p).sub(i.P.p).normalize().multiplyScalar(26).add(B(tt(-8,8),tt(-8,8),tt(-8,8))),i.audio.play("click")),(r.p.z<-18.5&&r.p.y>38||r.t>26)&&(i.cope.items.splice(s,1),t.lost++)}i.ui.objective({title:"Fr\xFChst\xFCck",text:"Ruderfusskrebse fangen",n:t.n,of:14,sub:`${t.lost} entwischt, h\xF6chstens 20`});let n=Qv(i.cope.items,i.P.p);i.marks=n?[{p:n.p,small:1}]:[],t.lost>20&&i.fail("Zu viele sind im \xDCberlauf verschwunden.")}},Uc={streif:{a:"#8e2f1e",b:"#f0d9bd",pat:"streif",txt:"gestreift"},dunkel:{a:"#1d1b20",b:"#57505c",txt:"dunkel"},fleck:{a:"#a8937a",b:"#f4ecdc",pat:"fleck",txt:"gefleckt"}},ex={id:"umzug",name:"Der Einsiedler zieht um",hour:11.4,at:[6,9,21.5],brief:"",tip:"Zubeissen hebt eine Schale auf, nochmals zubeissen l\xE4sst sie fallen. Beladen bist du langsam und kannst nicht sprinten.",prep(i){let t=Vd(["streif","dunkel","fleck"]),e=[1.15,1.7,2.3],n=t[0],s=Math.random()*3|0,r=[0,1,2].filter(o=>o!==s);this.plan={list:[{k:n,s},{k:n,s:r[0]},{k:n,s:r[1]},{k:t[1],s},{k:t[2],s}],tP:n,tS:s};let a=["die kleinste ihrer Art","weder die kleinste noch die gr\xF6sste ihrer Art","die gr\xF6sste ihrer Art"][s];this.brief=`Dem Einsiedler ist sein Haus zu eng. F\xFCnf leere Schalen liegen im Becken. Er will nur eine: ${Uc[n].txt} soll sie sein, und ${a}. Bring sie ihm.`,this.sz=e},start(i,t){this.plan||this.prep(i),t.wrong=0,t.h=i.hermits[0],t.h.p.set(6,6,22),_n(t.h.p,t.h.h),t.h.tg=null;let e=Vd([[28,7,15],[-30,7,-9],[2,7,-17],[28,7,-15],[-31,7,26],[-12,7,-16]]);this.plan.list.forEach((n,s)=>{let r=en(...e[s]),a=wh(i.gfx.scene,Uc[n.k],this.sz[n.s]);a.position.copy(r).y+=this.sz[n.s]*.3,a.rotation.set(.4,qt()*6,1.1),i.shells.push({m:a,s:this.sz[n.s],good:s===0,v:B(),k:n.k})}),Object.assign(i.hisp,{home:B(4,6,-12),leash:26,sense:9.5,spd:5.4})},picked(i,t){t.p||(t.p=1,i.ui.toast("Vergleiche die Schalen, bevor du eine schleppst.",3.5))},update(i,t,e){let n=t.h;n.move(e,null,0);let s=i.P.carry;i.ui.objective({title:"Umzug",text:`${Uc[this.plan.tP].txt[0].toUpperCase()+Uc[this.plan.tP].txt.slice(1)}, ${["die kleinste","die mittlere","die gr\xF6sste"][this.plan.tS]}`,sub:s?"Zum Einsiedler tragen":t.wrong?`${t.wrong} falsche Schale${t.wrong>1?"n":""}`:"F\xFCnf Schalen liegen im Becken"}),i.marks=s?[{p:n.p,label:"Einsiedler"}]:[];for(let r of i.shells)if((r===s||r.v.length()<5)&&Ii(r.m.position,n.p,4)){if(r===s&&(i.P.carry=null),r.good){i.shells.splice(i.shells.indexOf(r),1),n.setShell(r.m),i.puff.burst(n.p,30,[.9,.8,.6],4,1),i.win(3-t.wrong-(i.mt>150?1:0),t.wrong?`${t.wrong} Schalen passten nicht.`:"Gleich die richtige gefunden."),this.plan=null;return}r.rej||(r.rej=1,t.wrong++,n.hide=2,r.v.set(tt(-1,1),.7,1).multiplyScalar(14),i.audio.play("fail"),i.ui.warn(r.k!==this.plan.tP?"Falsches Muster":r.s<this.sz[this.plan.tS]?"Zu klein":"Zu gross",2),t.wrong>2&&i.fail("Der Einsiedler hat genug von deinem Geschmack."))}else r.rej&&!Ii(r.m.position,n.p,7)&&(r.rej=0)}},nx={id:"putz",name:"Termin an der Putzstation",hour:12.4,at:[4.5,35,9],brief:"Die Putzgarnele nimmt dir Parasiten ab, aber nur, wenn du im Lichtkreis stillh\xE4ltst. Die Pumpen schieben, und jemand dr\xE4ngelt.",tip:"Gegensteuern statt sprinten. Kommt ein Dr\xE4ngler, beiss ihn weg oder weich kurz aus.",start(i,t){t.k=0,t.b=5,t.c=i.clean.p.clone().add(B(0,3.4,2)),t.p=t.c.clone();let e=new Ft(new ai(2.1,.045,8,64),new ri({color:new It(.6,2.2,1.8),transparent:!0}));i.gfx.scene.add(e),i.extra.push(e),t.m=e,i.aggro=!1;let n=t.N=i.npcs.find(s=>s.id===(i.id==="tang"?"clownA":"tang"));n.brain=(s,r)=>{if(t.b>0){s.go(B(12,38,-4),s.f.S.v*.8,r);return}if(s.raid=1,i.hidden||i.P.appease>0){t.b=4.5,s.raid=0;return}let a=s.go(i.P.p,s.f.S.v*1.35,r);s.f.mouth=.4,a<s.f.L*.36+i.P.r+.4?(i.hurt(1,s.f.p,"Weggedr\xE4ngelt"),t.k=Math.max(0,t.k-12),t.b=9,s.raid=0):t.b<-4&&(t.b=7,s.raid=0)}},bitNpc(i,t,e){e===t.N&&(t.b=6.5,e.raid=0)},update(i,t,e){t.b-=e,t.b<0&&t.b>-e*1.5&&(i.audio.play("warn"),i.ui.warn("Dr\xE4ngler!",1.2));let n=i.t;t.p.set(t.c.x+Math.sin(n*.7)*3.4,t.c.y+Math.sin(n*1.1)*1.3,t.c.z+Math.cos(n*.53)*2.2),t.m.position.copy(t.p),t.m.lookAt(i.gfx.cam.position),Math.sin(n*1.5)>.2&&(i.P.v.x+=Math.sin(n*.6)*e*26,i.P.v.y+=Math.cos(n*.9)*e*9);let s=i.P.p.distanceTo(t.p),r=s<2.1;t.k=Kt(t.k+e*(r?4.1:-4),0,100),i.clean.open=r?1:0,r&&qt()<e*5&&i.puff.burst(i.P.p,1,[1,1,.9],1.5,.6),i.marks=[{p:t.p,label:r?"":"Hier stillhalten"}],t.m.material.color.setRGB(r?.6:2.2,r?2.4:1,r?1.6:.4),i.ui.objective({title:"Putzstation",text:r?"Stillhalten":"Zur\xFCck in den Lichtkreis",bar:t.k/100,sub:`${Math.round(i.mt)} s`}),t.k>=100&&i.win(ga(i.mt,34,52),`Sauber in ${Math.round(i.mt)} Sekunden.`)}},ix={id:"fuetterung",name:"F\xFCtterung!",hour:13.5,at:[0,42,12],brief:"Von oben regnet es Artemia, danach sinken Pellets. Drei andere haben denselben Hunger. Friss mehr als jeder von ihnen.",tip:"Pellets z\xE4hlen doppelt, sinken aber sofort. Im Sprint verlierst du Kraft, jeder Bissen gibt etwas zur\xFCck.",start(i,t){t.sc={me:0},t.w=0,t.t=0,t.fed=0,i.aggro=!1;for(let e of i.npcs){t.sc[e.id]=0;let n={clownA:1.06,clownB:.7,tang:1.04,blenny:.92}[e.id];e.brain=(s,r)=>{if(s.ec=(s.ec||0)-r,!s.it||s.it.gone||(s.rt=(s.rt||0)-r)<0){s.rt=.8;let o=null,c=1e9;for(let l of[i.arte,i.pell])for(let h of l.items){let d=h.p.distanceTo(s.f.p)+(i.npcs.some(f=>f!==s&&f.it===h)?9:0);d<c&&(c=d,o=h,o.S=l)}s.it=o}if(!s.it){s.go(B(tt(-12,12),40,10),s.f.S.v*.4,r);return}let a=s.it.S.items.indexOf(s.it);if(a<0){s.it=null;return}s.go(s.it.p,s.f.S.v*.9*n,r),s.ec<=0&&Ii(s.f.nose(.4),s.it.p,1.5)&&(s.it.S.items.splice(a,1),s.f.mouth=1.2,s.ec=1.25/n,t.sc[s.id]+=s.it.S===i.pell?2:1,s.it=null)}}},eat(i,t,e){t.sc.me+=i.pell.items.includes(e)||e.pel?2:1},update(i,t,e){if(t.t-=e,t.t<=0&&t.w<6){t.w++,t.t=6.5;let r=tt(-20,20),a=tt(3,21),o=t.w%2===0;for(let c=0;c<(o?9:17);c++)(o?i.pell:i.arte).add(B(r+tt(-5,5),tt(46,49),a+tt(-4,4)),{s:o?tt(.8,1.1):tt(.75,1.15),pel:o});i.audio.play("drop"),i.bub.emit(B(r,48,a),14,2)}for(let r of[i.arte,i.pell])for(let a=r.items.length-1;a>=0;a--)r.items[a].t>30&&r.items.splice(a,1);let n=i.npcs.map(r=>[r.f.S.name,t.sc[r.id]]).sort((r,a)=>a[1]-r[1]),s=i.arte.items.length+i.pell.items.length;if(i.marks=s<6?[...i.arte.items,...i.pell.items].slice(0,3).map(r=>({p:r.p,small:1})):[],i.ui.objective({title:"F\xFCtterung",text:`Du ${t.sc.me}`,sub:n.map(r=>`${r[0].replace(/^D(ie|er) /,"")} ${r[1]}`).join("  \xB7  ")}),t.w>=6&&s===0){let r=t.sc.me-n[0][1];r>0?i.win(r>=12?3:r>=5?2:1,`${t.sc.me} gegen ${n[0][1]}.`):i.fail(`${n[0][0]} hat ${n[0][1]} erwischt, du ${t.sc.me}.`)}}},sx={id:"rennen",name:"Str\xF6mungsrodeo",hour:15.2,at:[0,22,23],brief:"F\xFCnfzehn Blasenringe f\xFChren durch beide Tunnel, unter der Br\xFCcke hindurch und in den Strahl der Pumpen. Jeder Ring schenkt dir Zeit.",tip:"Im Pumpenstrahl bist du doppelt so schnell. Bleib nur von der R\xFCckseite der Pumpen weg.",start(i,t){t.i=0,t.left=13,i.aggro=!1,t.R=Th.map((e,n)=>{let s=B(e[0],e[1],e[2]),r=B(...(Th[n-1]||this.at).slice(0,3)),a=B(...(Th[n+1]||e).slice(0,3)),o=a.sub(r).normalize(),c=B().crossVectors(o,B(0,1,.01)).normalize();return{p:s,r:e[3],a:c,b:B().crossVectors(o,c),d:o,k:1}}),i.hisp.calm=1,t.last=i.P.p.clone()},update(i,t,e){t.left-=e,i.ui.timer(t.left);let n=t.R[t.i];if(i.bub.rings=t.R.slice(t.i,t.i+3),i.bub.rings.forEach((s,r)=>{s.big=r?.1:.2}),i.marks=[{p:n.p,label:`${t.i+1}`}],i.ui.objective({title:"Str\xF6mungsrodeo",text:"Durch die Ringe",n:t.i,of:t.R.length}),Ii(i.P.p,n.p,n.r+.35)&&(t.i++,t.left=Math.min(16,t.left+3.1),i.audio.play("ring",t.i),i.bub.emit(n.p,16,1.6,.15),i.P.sta=Math.min(100,i.P.sta+14),i.P.v.addScaledVector(i.P.dir,7),t.i>=t.R.length)){i.hisp.calm=0,i.ui.timer(null),i.win(ga(i.mt,34,43),`Im Ziel nach ${i.mt.toFixed(1)} Sekunden.`);return}t.left<=0&&(i.hisp.calm=0,i.fail(`Zeit abgelaufen bei Ring ${t.i+1}.`))}},rx=[-17.5,14,11.5],ax={id:"gelege",name:"Die Gelegewache",hour:17,at:[-14,17.5,21],brief:"Neben der Hammerkoralle klebt euer Gelege. 75 Sekunden lang musst du ihm Frischwasser zuf\xE4cheln und Eierdiebe verjagen.",tip:"Ganz nah bei den Eiern f\xE4chelst du von selbst. Diebe vertreibst du mit einem Biss oder deiner F\xE4higkeit.",start(i,t){t.o=80,t.T=75,t.n=5;let e=t.c=en(...rx),n=Cn(e),s=0;for(let a=0;a<90&&s<36;a++){let o=en(e.x+tt(-1.7,1.7),e.y+1,e.z+tt(-1.7,1.7),1.5);if(!Ii(o,e,2.2))continue;let c=i.eggs.add(o,{s:tt(.8,1)});c.q=new ve().setFromUnitVectors(B(0,1,0),Cn(o).add(B(tt(-.2,.2),.3,tt(-.2,.2))).normalize()),s++}t.c.addScaledVector(n,1),t.max=s,i.eggs.draw(),i.aggro=!1;for(let a of i.npcs)a.mate=a.id.startsWith("clown");t.wave=0,i.npcs.filter(a=>!a.mate).forEach((a,o)=>{a.wt=5+o*5,a.brain=(c,l)=>{if(c.wt-=l,c.wt>0){c.raid=0,c.go(c.id==="tang"?B(14,36,6):B(10,16,17),c.f.S.v*.6,l);return}c.raid||(c.raid=1,i.audio.play("warn"),i.ui.warn(c.f.S.name+" will Eier",1.6)),c.go(t.c,c.f.S.v*(1.05+t.wave*.06),l)<c.f.L*.5+1.2&&(c.ec=(c.ec||0)-l,c.ec<=0&&(c.ec=.75,c.f.mouth=1.2,i.eggs.items.pop(),i.eggs.draw(),i.audio.play("eat"),i.puff.burst(t.c,6,[1,.5,.2],2,.6)))}}),i.hisp.calm=1},bitNpc(i,t,e){e.raid=0,t.wave++,e.wt=Math.max(1.5,6-t.wave*.5)+qt()*2.5},update(i,t,e){t.T-=e;let n=i.P.p.distanceTo(t.c),s=n<3.6;t.o=Kt(t.o+e*(s?10:-9),0,100),s&&(i.P.pf+=e*9,qt()<e*5&&i.puff.burst(t.c,1,[.6,.8,1],2,.5)),t.o<=0&&(t.oc=(t.oc||0)+e)>.8&&(t.oc=0,i.eggs.items.pop(),i.eggs.draw());let r=i.eggs.items.length;i.marks=[{p:t.c,label:s?"":"Gelege"},...i.npcs.filter(o=>o.raid).map(o=>({p:o.f.p,bad:1,label:"Dieb"}))],i.ui.objective({title:"Gelegewache",text:`${r} Eier`,bar:t.o/100,sub:t.o<35?"Sauerstoff knapp, n\xE4her heran":"Sauerstoff"}),i.ui.timer(t.T);let a=()=>{i.hisp.calm=0;for(let o of i.npcs)o.mate=!1,o.raid=0;i.ui.timer(null)};r<t.max*.4?(a(),i.fail("Zu viele Eier verloren.")):t.T<=0&&(a(),i.win(r>=t.max*.9?3:r>=t.max*.7?2:1,`${r} von ${t.max} Eiern gerettet.`))}},ox=[[-28,24,3],[-14,30,-4],[3,30,-3],[13,30,2],[28,12,1],[18,12,12],[24,20,-2],[-20,14,10],[-10,9,14],[22,16,5]],cx={id:"algen",name:"Rasen m\xE4hen",hour:17,at:[17,24,14],brief:"Zehn Algenpolster \xFCberwuchern den Fels. Friss sie ab, bevor sie den Korallen das Licht nehmen. Die anderen dulden dich dabei nicht in ihrem Revier.",tip:"Mehrmals zubeissen, bis das Polster weg ist. Deine F\xE4higkeit verschafft dir Ruhe vor den Revierbesitzern.",start(i,t){t.T=i.id==="blenny"?66:78,t.A=ox.map(e=>{let n=en(...e),s=Cn(n),r=new on(lx,i.tuftM||=ux(),90),a=new Xt,o=new ve;for(let c=0;c<90;c++){let l=c*2.4,h=Math.sqrt(c/90)*1.7,d=n.clone().add(B(Math.cos(l)*h,0,Math.sin(l)*h));_n(d,-.05);let f=tt(.7,1.5)*(1.2-h*.4);a.compose(d,o.setFromUnitVectors(B(0,1,0),Cn(d).add(B(tt(-.4,.4),.2,tt(-.4,.4))).normalize()),B(1,f,1)),r.setMatrixAt(c,a)}return r.castShadow=!0,r.frustumCulled=!1,i.gfx.scene.add(r),i.extra.push(r),{p:n.addScaledVector(s,.5),k:1,g:r,r:1.3}});for(let e of i.npcs)e.ag0=e.ag,e.ag=!0,e.r0=e.r,e.r=Math.max(e.r,11),e.text=e.text||"Der Kleine hat dich gezwickt."},targets:(i,t)=>t.A.filter(e=>e.k>0),bitten(i,t,e){e.k-=i.id==="blenny"?.34:.2,e.g.count=Math.max(0,Math.round(90*e.k)),i.puff.burst(e.p,9,[.2,.45,.1],2.4,.7),i.audio.play("eat"),e.k<=.02&&(e.k=0,i.audio.play("ring",4))},update(i,t,e){t.T-=e;let n=t.A.filter(r=>r.k>0);i.ui.timer(t.T),i.ui.objective({title:"Rasen m\xE4hen",text:"Algenpolster abfressen",n:10-n.length,of:10}),i.marks=n.map(r=>({p:r.p,small:1}));let s=()=>{for(let r of i.npcs)r.ag=r.ag0,r.r=r.r0;i.ui.timer(null)};n.length?t.T<=0&&(s(),i.fail(`${n.length} Polster stehen noch.`)):(s(),i.win(t.T>24?3:t.T>9?2:1,`${Math.round(t.T)} Sekunden \xFCbrig.`))}},lx=(()=>{let i=new Qe(.13,1,1,4);i.translate(0,.5,0);let t=i.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)*(1.1-t.getY(e)));return i})(),hx,ux=()=>hx||=Ee(new cn({color:"#4f8a1e",side:be,roughness:.5}),{key:"tuft",trans:1.2,fluo:.2,vert:"{ vec4 o=instanceMatrix*vec4(0.,0.,0.,1.); float h=position.y*position.y; transformed.x+=sin(uT*1.8+o.x*2.+o.z)*.3*h; transformed.z+=cos(uT*1.5+o.z*2.)*.3*h; }"}),Hd=["k-hammer","k-monti","k-acro-gruen","k-busch","k-violett","k-blatt","k-gonio"],dx={id:"code",name:"Der Korallencode",hour:19.8,at:[0,27,25],brief:"Im Blaulicht beginnen die Korallen zu leuchten, eine nach der anderen. Merk dir die Reihenfolge und stups sie genau so an. Drei Runden, jede l\xE4nger.",tip:"Anstupsen heisst zubeissen. Jede Koralle hat ihren eigenen Ton. Bleib beim Zuschauen vorne in der Mitte, dann siehst du alle.",start(i,t){t.r=0,t.err=0,i.aggro=!1,i.hisp.calm=1,t.cs=Hd.map(e=>{let n=i.reef.corals[e];return{id:e,p:n.p.clone().addScaledVector(B(0,1,0),2.4),r:2.6}}),t.seq=[],this.round(i,t)},targets:(i,t)=>t.ph==="go"?t.cs:[],bitten(i,t,e){let n=t.cs.indexOf(e);if(t.fl=.5,t.fi=n,i.audio.play("note",n),n===t.seq[t.i]){if(t.i++,i.puff.burst(e.p,22,[.8,2,1.4],5,.9),t.i>=t.seq.length){if(t.r++,t.r>=3)return i.win(ga(t.err,0,1),t.err?`${t.err} Fehler.`:"Ohne Fehler.");i.audio.play("ring",6),this.round(i,t),t.t=-2.4}}else{if(t.err++,i.audio.play("fail"),t.err>3)return i.fail("Vier Fehler sind zu viele.");i.ui.warn("Falsche Koralle, schau nochmals",2),this.round(i,t),t.t=-2}},round(i,t){let e=3+t.r;if(t.seq.length!==e)for(t.seq=[];t.seq.length<e;){let n=Math.random()*Hd.length|0;n!==t.seq[t.seq.length-1]&&t.seq.push(n)}t.ph="show",t.t=-1.6,t.i=0,t.at=-1},update(i,t,e){t.t+=e;let n=.14,s=-1;if(t.ph==="show"){let r=Math.floor(t.t/.95);r>=0&&r<t.seq.length?(t.t%.95<.68&&(s=t.seq[r]),r!==t.at&&(t.at=r,i.audio.play("note",t.seq[r]),i.puff.burst(t.cs[t.seq[r]].p,18,[1.6,1.9,2.4],5,.9))):r>=t.seq.length&&(t.ph="go",i.ui.toast("Jetzt du",1.4),t.lock=-1),i.marks=s>=0?[{p:t.cs[s].p,flash:1}]:[]}else i.marks=[],t.cs.forEach((r,a)=>{i.P.p.distanceTo(r.p)<5&&(s=a)}),(t.fl=(t.fl||0)-e)>0&&(s=t.fi);t.cs.forEach((r,a)=>{let o=i.reef.corals[r.id],c=Ht(o.gl,a===s?t.ph==="show"||t.fl>0?4.6:.8:n,1-Math.exp(-e*10));i.glow(r.id,c)}),i.ui.objective({title:`Korallencode, Runde ${Math.min(3,t.r+1)} von 3`,text:t.ph==="show"?"Zuschauen und merken":"Reihenfolge anstupsen",n:t.ph==="show"?void 0:t.i,of:t.seq.length,sub:`${t.err} Fehler, h\xF6chstens 3`})}},fx={id:"nacht",name:"Der J\xE4ger der Nacht",hour:21.6,at:[8,20,21],brief:"Licht aus. Der Hispidus geht auf die Jagd, und er ist schneller als am Tag. Allein kommst du nicht gegen ihn an. Aber unten rechts in der H\xF6hle wohnt ein Knallkrebs mit einer sehr lauten Schere.",tip:"Lock den Hispidus dreimal vor die H\xF6hle des Knallkrebses. Danach ab in deine Schlafh\xF6hle im linken Turm.",start(i,t){t.h=0,t.ph="lure",t.f=B(er[0],xn(er[0],19),18.6),t.ch=0,i.aggro=!1;let e=i.hisp;e.p.set(-4,7,20),_n(e.p,e.h),Object.assign(e,{home:B(0,7,12),leash:60,sense:16,spd:6.4,wt:.52,st:"idle",calm:0}),i.pis.dir.set(0,0,1);for(let s of i.npcs){let r={clownA:B(-11,14.5,13.5),clownB:B(-14,15,13.5),tang:B(-24,20,-6),blenny:B(25,22,3)}[s.id];s.brain=(a,o)=>{a.go(r,a.f.S.v*.4,o)<1.6&&a.f.v.multiplyScalar(.8)}}let n=new ta("#ff9a4a",0,16,1.6);n.position.copy(t.f).y+=3,i.gfx.scene.add(n),i.extra.push(n),t.l=n},update(i,t,e){let n=i.hisp,s=i.pis;if(t.ph==="lure"){i.marks=[{p:t.f.clone().setY(t.f.y+2),label:"Knallkrebs"},{p:n.p,bad:1,label:"Hispidus"}];let r=Ii(n.p,t.f,4.4)&&n.st!=="stun";if(s.cd<=0&&r){if(t.ch+=e,s.claw=Math.min(.5,t.ch*.8),t.ch>.75){t.ch=0,s.claw=1,s.cd=7,t.h++,i.audio.play("snap"),i.shake=1,t.l.intensity=900,i.bub.emit(t.f,40,1.4,.13),i.puff.burst(t.f,40,[2,1.7,1.2],9,.8),n.st="stun",n.tt=4.5,n.claw=0,n.home=B(tt(-20,-2),7,tt(4,18)),n.spd+=.75,n.wt=Math.max(.4,n.wt-.05);let a=B().subVectors(n.p,s.p).normalize();n.p.addScaledVector(a,4),Ii(i.P.p,t.f,3.2)&&i.hurt(1,t.f,"Zu nah an der Druckwelle"),t.h>=3?(t.ph="home",n.calm=1,n.st="idle",n.home=B(24,7,-17),n.leash=3,n.tg=null,n.spd=5,i.ui.toast("Er zieht ab. Schwimm heim in die Schlafh\xF6hle.",4)):i.ui.toast(t.h===1?"Treffer. Noch zweimal.":"Treffer. Noch einmal.",2.4)}}else t.ch=Math.max(0,t.ch-e);t.l.intensity=Ht(t.l.intensity,s.cd<=0?14:0,1-Math.exp(-e*5)),i.ui.objective({title:"J\xE4ger der Nacht",text:"Hispidus vor den Knallkrebs locken",n:t.h,of:3,sub:s.cd>0?`Schere l\xE4dt, ${Math.ceil(s.cd)} s`:"Knallkrebs ist bereit"})}else{t.l.intensity*=.95;let r=B(...ha);i.marks=[{p:r,label:"Schlafh\xF6hle"}],i.ui.objective({title:"Feierabend",text:"Heim in die Schlafh\xF6hle"}),Ii(i.P.p,r,3)&&(n.calm=0,i.win(ga(i.hits,1,3),i.hits?`${i.hits} Treffer eingesteckt.`:"Kein einziger Kratzer."))}}},va=[tx,ex,nx,ix,sx,{hour:17,pick:i=>i.startsWith("clown")?ax:cx},dx,fx];var pi=B(),xa=B(0,1,0),Ge=(i,t,e)=>i.distanceToSquared(t)<e*e,Eh=class{constructor(t,e,n){this.G=t,this.f=new us(t.gfx.scene,e),this.id=e,this.home=n.home,this.r=n.r,this.ag=n.ag,this.text=n.text,this.f.p.copy(n.home),this.st="wander",this.t=0,this.cd=4,this.tg=null,this.brain=null,this.pth=null,this.heat=0}set(t,e=0){this.st=t,this.t=e,this.pth=null,this.tg=null}flee(t,e=6){this.st!=="flee"&&this.G.audio.play("dash"),this.set("flee",e),this.src=t.clone(),this.cd=9,this.heat=0}stun(t){this.set("stun",t),this.f.stun=t,this.cd=8}go(t,e,n){let s=this.f,r=t;this.pt=(this.pt||0)-n,this.pt<=0&&(this.pt=.45+qt()*.2,as(s.p,t,s.r*.8)<1?(!this.pth||!this.pth.length||!Ge(this.pthT,t,4))&&(this.pth=Tc(s.p,t),this.pthT=t.clone()):this.pth=null),this.pth&&this.pth.length&&(Ge(s.p,this.pth[0],1.8)&&this.pth.shift(),this.pth.length&&(r=this.pth[0]));let a=B().subVectors(r,s.p),o=a.length();a.multiplyScalar(1/(o||1));let c=Ie(s.p.x,s.p.y,s.p.z),l=s.r+1.6;c<l&&a.addScaledVector(rs(s.p.x,s.p.y,s.p.z,B()),(1-c/l)*1.3).normalize();for(let d of this.G.all)d!==s&&Ge(d.p,s.p,s.r+d.r+.4)&&this.st==="wander"&&a.addScaledVector(B().subVectors(s.p,d.p).normalize(),.7).normalize();let h=Math.min(1,o/1.2);return s.v.lerp(a.clone().multiplyScalar(e*h),1-Math.exp(-n*4)),s.face(a,n,s.S.turn*(e>s.S.v?1.5:.8)),B().subVectors(t,s.p).length()}update(t){let e=this.G,n=this.f,s=e.P;this.cd=Math.max(0,this.cd-t),this.t-=t;let r=this.st==="warn"||this.st==="charge";if(this.st==="stun")n.v.multiplyScalar(Math.exp(-t*2)),this.t<=0&&(this.set("flee",3),this.src=s.p.clone());else if(this.st==="flee"){if(!this.tg||Ge(this.tg,n.p,3)){let a=null,o=-1;for(let c=0;c<14;c++){let l=e.freePoint(),h=l.distanceTo(this.src)-l.distanceTo(n.p)*.4;h>o&&(o=h,a=l)}this.tg=a}this.go(this.tg,n.S.v*1.7,t),this.t<=0&&this.set("wander")}else if(this.brain)this.brain(this,t);else if(this.st==="warn")n.v.multiplyScalar(Math.exp(-t*5)),n.face(B().subVectors(s.p,n.p).normalize(),t,9),n.un.uAmp.value=1.2,e.canAttack(this)?this.t<=0&&(this.set("charge",2.6),e.audio.play("dash")):this.set("wander");else if(this.st==="charge"){let a=this.go(s.p,n.S.v*1.62,t);n.mouth=.5,s.appease>0||e.hidden?this.set("wander"):a<n.L*.38+s.r+.5?(n.mouth=1,e.hurt(1,n.p,this.text),this.set("back",1.6),this.cd=7):this.t<=0&&(this.set("back",1),this.cd=5)}else this.st==="back"?(this.go(this.home,n.S.v*.8,t),this.t<=0&&this.set("wander")):(!this.tg||Ge(this.tg,n.p,1.6)||this.t<-9?this.wait>0&&this.tg?(this.wait-=t,n.v.multiplyScalar(Math.exp(-t*3))):(this.wait=tt(.3,n.id==="blenny"?7:2),this.t=0,this.tg=n.id==="blenny"&&qt()<.8?e.perch(this.home,this.r):e.freePoint(this.home,this.r)):this.go(this.tg,n.S.v*.42,t),e.aggro&&this.ag&&this.cd<=0&&e.canAttack(this)&&Ge(s.p,this.home,this.r)&&Ge(s.p,n.p,15)&&!e.npcs.some(a=>a!==this&&(a.st==="warn"||a.st==="charge"))?(this.heat+=t,this.heat>.9&&(this.heat=0,this.set("warn",1.05),e.audio.play("warn"),e.ui.warn(n.S.name+" droht dir",1.4))):this.heat=Math.max(0,this.heat-t));Ci(n.p,e.t,pi),n.p.addScaledVector(n.v,t).addScaledVector(pi,t*.22),ar(n.p,n.r*.85,n.v),n.pose(t)}},Nc=class{constructor(t,e,n,s){Object.assign(this,{gfx:t,reef:e,ui:n,audio:s}),this.t=0,this.hour=this.hourT=9.9,this.mode="title";let r=t.scene;this.in={f:0,s:0,u:0,yaw:0,pitch:0,bite:0,ab:0,dash:0,cam:0},this.yaw=-1.6,this.pitch=0,this.camd=1,this.fe=!1,this.inv=0,this.marks=[],this.bub=new Lc(r),this.puff=new Dc(r),this.arte=new ds(r,"arte",90),this.pell=new ds(r,"pell",60),this.cope=new ds(r,"cope",60),this.eggs=new ds(r,"ei",60),this.hisp=new fr(r,"hisp",B(4,6,-11),4.6),Object.assign(this.hisp,{home:B(4,6,-11),leash:11,spd:4.6,sense:7,st:"idle",tt:0,cd:0}),this.pis=new fr(r,"pistol",B(er[0],5.6,13.6),3),this.pis.dir.set(-.1,0,1),this.pis.cd=0,this.clean=new fr(r,"clean",en(5,30,4.5),2.9),this.clean.dir.set(-.3,0,1).normalize();let a=[{a:"#5b4a3a",b:"#c9b79a",pat:"fleck"},{a:"#3b4038",b:"#7d8a6c",h:1.2},{a:"#7a5a48",b:"#e0cdb4",pat:"streif",h:1.1}];this.snails=[[-28,25,2],[26,12,8],[-6,28,5],[14,6,20],[-14,24,3]].map((o,c)=>new Pc(r,en(o[0],o[1],o[2]),tt(1.3,1.9),a[c%3])),this.star=new Ic(r,B(-4,6,16)),this.hermits=[new pr(r,B(6,6,22),1.5,{a:"#6b5a48",b:"#a8977c"}),new pr(r,B(-8,6,20),1.1,{a:"#7a3f2a",b:"#e6c7a2",pat:"streif"}),new pr(r,B(26,6,20),1,{a:"#2f2a2a",b:"#6d5f55",pat:"fleck"})],this.shells=[],this.pearls=gx.map((o,c)=>{let l=en(...o,2),h=new Ft(px,mx);return h.position.copy(l).addScaledVector(Cn(l),.45),h.castShadow=!0,r.add(h),{m:h,i:c,got:!1}}),this.halo=new Ft(new ai(2.6,.05,8,60),new ri({color:new It(3,1.5,.5),transparent:!0,opacity:.8})),this.halo.visible=!1,r.add(this.halo),this.npcs=[],this.all=[],this.P=null,this.save=JSON.parse(localStorage.revier||"null")||{best:{},pearls:[],ends:{}},this.pearls.forEach(o=>{o.got=this.save.pearls.includes(o.i),o.m.visible=!o.got})}store(){try{localStorage.revier=JSON.stringify(this.save)}catch{}}freePoint(t,e=30){for(let n=0;n<40;n++){let s=t?B(t.x+tt(-e,e),t.y+tt(-e,e)*.7,t.z+tt(-e,e)):B(tt(-30,30),tt(9,45),tt(-17,26));if(Math.abs(s.x)<31&&s.y>8&&s.y<45&&s.z<27&&s.z>-19&&Ai(s.x,s.y,s.z)>2.4)return s}return B(0,26,20)}perch(t,e){for(let n=0;n<20;n++){let s=en(t.x+tt(-e,e),t.y+tt(0,5),t.z+tt(-e,e));if(s.y>7&&Math.abs(s.y-t.y)<e)return s.addScaledVector(Cn(s),1)}return this.freePoint(t,e)}spawn(t){for(let s of this.npcs)this.gfx.scene.remove(s.f.g);this.P&&this.gfx.scene.remove(this.P.g),this.id=t;let e=this.P=new us(this.gfx.scene,t);e.p.set(-6,27,22),e.dir.set(1,0,-.2).normalize(),Object.assign(e,{hp:5,sta:100,ab:0,appease:0,camo:0,dashT:0,bcd:0,carry:null,lunge:null,boost:0});let n={clownA:{home:B(-11,16,17),r:8,ag:!t.startsWith("clown"),text:"Die Chefin verteidigt ihre Hammerkoralle."},clownB:{home:B(-14,17,18),r:7,ag:!1,text:""},tang:{home:B(1,35,5),r:10,ag:!0,text:"Der Doktor hat dich mit dem Schwanz erwischt."},blenny:{home:B(20,17,10),r:6.5,ag:!0,text:"Der Blenny hat dich gezwickt."}};this.npcs=Object.keys(n).filter(s=>s!==t).map(s=>new Eh(this,s,n[s])),this.all=[e,...this.npcs.map(s=>s.f)],this.aggro=!0}start(t,e=0){this.spawn(t),this.cleanup(),this.idx=e,this.stars=this.save.run?.id===t&&e?this.save.run.stars:[],this.time=e&&this.save.run?.time||0,this.mode="play",this.yaw=-.15,this.pitch=-.05,this.hour=this.hourT=e?va[e-1].hour+.3:9.6,this.intro=1,this.free(),e||this.ui.toast("Licht an. Such den orangen Ring.",5)}get list(){return va.map(t=>t.pick?t.pick(this.id):t)}cleanup(){this.ms=null,this.mi=null,this.aggro=!0,this.bub.rings=[];for(let t of[this.arte,this.pell,this.cope,this.eggs])t.clear();for(let t of this.shells)this.gfx.scene.remove(t.m);this.shells=[];for(let t of this.npcs)t.brain=null,t.mate=!1,t.raid=0,t.ag0!==void 0&&(t.ag=t.ag0,t.r=t.r0,delete t.ag0),t.st!=="wander"&&t.set("wander"),t.cd=5;Object.assign(this.hisp,{home:B(4,6,-11),leash:11,spd:4.6,sense:7,st:"idle",hits:0,calm:0,wt:.6,tg:null}),this.P&&(this.P.carry=null),this.marks=[],this.ui.objective(null),this.ui.timer(null),this.extra&&this.extra.forEach(t=>this.gfx.scene.remove(t)),this.extra=[];for(let t of Object.values(this.reef.corals))this.glow(t.id,1)}glow(t,e){let n=this.reef.corals[t];n.gl=e;for(let s of n.m)s.userData.f0??=s.userData.un.uFl.value,s.userData.un.uFl.value=s.userData.f0*e}free(){this.cleanup(),this.mode="play";let t=this.list;if(this.idx>=t.length)return this.finish();let e=this.next=t[this.idx];this.hourT=Math.max(this.hourT,e.hour-.4),this.marks=[{p:B(...e.at),label:e.name,main:1}],this.ui.objective({title:"N\xE4chster Auftrag",text:e.name,sub:`${this.idx+1} von ${t.length}`})}open(){this.next.prep?.(this),this.mode="card",this.audio.play("ui"),this.ui.brief(this.next,this.idx+1,()=>this.begin())}begin(){this.cleanup(),this.mode="play";let t=this.mi=this.next;this.hourT=t.hour,this.P.hp=5,this.mt=0,this.hits=0,this.ms={},t.start(this,this.ms)}fail(t){if(!this.mi)return;this.audio.play("fail");let e=this.mi;this.mode="card",this.ui.failed(e,t,()=>{this.next=e,this.begin(),this.P.p.set(...e.at),ar(this.P.p,this.P.r),this.P.v.set(0,0,0)},()=>this.free())}win(t,e){let n=this.mi;if(!n)return;t=Kt(Math.round(t),1,3),this.audio.play("win"),this.stars[this.idx]=t,this.idx++,this.save.run={id:this.id,idx:this.idx,stars:this.stars,time:this.time};let s=this.id+":"+n.id;this.save.best[s]=Math.max(this.save.best[s]||0,t),this.store(),this.mode="card",this.bub.emit(this.P.p,40,1.4,.16),this.ui.won(n,t,e,()=>this.free())}finish(){this.mode="end",this.hourT=24,this.save.run=null;let t=this.stars.reduce((n,s)=>n+s,0),e=this.save.ends[this.id]||{stars:0,time:1e9};this.save.ends[this.id]={stars:Math.max(e.stars,t),time:Math.min(e.time,this.time)},this.store(),this.ui.end(t,this.list.length*3,this.time,this.pearls.filter(n=>n.got).length,this.pearls.length)}get hidden(){let t=this.P;return t.camo>0||this.id.startsWith("clown")&&this.nest&&t.v.length()<9}canAttack(){return this.P.appease<=0&&!this.hidden&&this.inv<=0&&this.mode==="play"}hurt(t,e,n){let s=this.P;if(this.inv>0||this.mode!=="play"||s.dashI>0)return!1;s.hp-=t,this.hits++,this.inv=1.7,this.gfx.hit=1,this.shake=1,this.audio.play("hurt");let r=B().subVectors(s.p,e).normalize();return s.v.addScaledVector(r,26),this.bub.emit(s.p,8,.7),s.carry&&this.dropShell(),n&&this.ui.warn(n,2),this.regen=0,s.hp<=0&&this.ko(),!0}ko(){let t=this.mi;this.mode="ko",this.P.stun=3,this.kt=2.6,this.koM=t,this.ui.fade(!0)}wake(){let t=this.P;t.p.set(...ha),t.v.set(0,0,0),t.dir.set(0,0,1),this.yaw=1.57,this.pitch=0,t.hp=5,t.sta=100,t.stun=0,this.inv=3,this.free(),this.ui.fade(!1),this.ui.toast(this.koM?"Benommen in der H\xF6hle aufgewacht. Der Auftrag beginnt von vorn.":"Benommen in der H\xF6hle aufgewacht.",4.5)}dropShell(){let t=this.P.carry;t&&(this.P.carry=null,t.v=B(0,-2,0),this.audio.play("drop"))}aim(t){let e=this.P,n=e.nose(.42),s=null,r=1e9,a=(o,c,l=0)=>{let h=B().subVectors(o,n),d=Math.max(0,h.length()-l);if(d>t)return;let f=h.normalize().dot(this.look);if(d>1.2&&f<.55)return;let u=d*(2-f);u<r&&(r=u,s={p:o,o:c,l:d})};for(let o of[this.arte,this.pell,this.cope])for(let c of o.items)a(c.p,{food:o,it:c});for(let o of this.npcs)o.st!=="flee"&&a(o.f.p,{npc:o},o.f.r+.6);for(let o of this.shells)o!==e.carry&&a(o.m.position,{shell:o},.8);if(this.mi?.targets)for(let o of this.mi.targets(this,this.ms))a(o.p,{ms:o},o.r||.5);return a(this.hisp.p,{hisp:1},1.4),s}bite(){let t=this.P;if(t.bcd>0||t.stun>0)return;if(t.bcd=.3,t.mouth=1.25,this.audio.play("bite"),t.carry){this.dropShell();return}let e=this.aim(3.6+(this.touch?1.2:0));if(!e){t.v.addScaledVector(t.dir,5);return}t.lunge={a:e,t:.16}}chomp(t){let e=this.P,n=t.o;if(n.food){let s=n.food.items.indexOf(n.it);if(s<0||this.mi?.dodge&&this.mi.dodge(this,this.ms,n.it))return;n.food.items.splice(s,1),this.audio.play("eat"),this.puff.burst(n.it.p,5,[.9,.7,.5],1.4,.5),e.sta=Math.min(100,e.sta+6),this.mi?.eat?.(this,this.ms,n.it)}else if(n.npc){let s=n.npc;if(s.mate)return;s.st==="warn"||s.st==="charge"||s.raid||s.brain?(s.flee(e.p,s.raid?7:5),this.audio.play("click"),this.bub.emit(s.f.p,6,.6),this.mi?.bitNpc?.(this,this.ms,s)):this.canAttack()&&s.ag&&(s.set("warn",.6),this.ui.warn("Das war keine gute Idee",1.5))}else n.shell?e.carry||(e.carry=n.shell,this.audio.play("eat"),this.mi?.picked?.(this,this.ms,n.shell)):n.ms?this.mi.bitten?.(this,this.ms,n.ms):n.hisp&&(this.audio.play("click"),e.v.addScaledVector(B().subVectors(e.p,this.hisp.p).normalize(),20))}ability(){let t=this.P;if(t.ab>0||t.stun>0||this.mode!=="play")return;t.ab=t.S.cd,this.audio.play("ability");let e=this.id;if(e==="clownA"){this.bub.emit(t.p,34,1.6,.14),this.shake=.4;for(let n of this.npcs)Ge(n.f.p,t.p,9)&&!n.mate&&(n.f.v.addScaledVector(B().subVectors(n.f.p,t.p).normalize(),30),n.flee(t.p,6),this.mi?.bitNpc?.(this,this.ms,n));Ge(this.hisp.p,t.p,9)&&this.stunHisp(1.6)}else if(e==="clownB"){t.appease=5.5,this.stunHisp(Ge(this.hisp.p,t.p,12)?2.2:0);for(let n of this.npcs)(n.st==="warn"||n.st==="charge")&&n.set("wander");for(let n of this.npcs)n.raid&&Ge(n.f.p,t.p,8)&&(n.flee(t.p,5),this.mi?.bitNpc?.(this,this.ms,n))}else if(e==="tang"){t.boost=1.8,t.yr=14,t.v.addScaledVector(t.dir,24),this.bub.emit(t.p,14,1.2);for(let n of this.npcs)Ge(n.f.p,t.p,6.5)&&(n.stun(3.2),this.mi?.bitNpc?.(this,this.ms,n));Ge(this.hisp.p,t.p,7)&&this.stunHisp(2.4)}else{t.camo=6;for(let n of this.npcs)(n.st==="warn"||n.st==="charge")&&n.set("wander");this.hisp.st==="hunt"&&(this.hisp.st="idle")}}stunHisp(t){t>0&&(this.hisp.st="stun",this.hisp.tt=t,this.hisp.claw=0)}player(t){let e=this.P,n=this.in,s=e.S;this.yaw+=n.yaw,this.pitch=Kt(this.pitch+n.pitch,-1.35,1.35),n.yaw=n.pitch=0;let r=Math.cos(this.pitch),a=this.look=B(Math.cos(this.yaw)*r,Math.sin(this.pitch),Math.sin(this.yaw)*r),o=B().crossVectors(a,xa).normalize();this.mode!=="play"&&(n.bite=n.ab=n.dash=0);for(let u of["ab","appease","camo","dashT","bcd","boost","dashI"])e[u]=Math.max(0,(e[u]||0)-t);n.bite&&this.bite(),n.ab&&this.ability(),n.bite=n.ab=0;let c=a.clone().multiplyScalar(n.f).addScaledVector(o,n.s*.8).addScaledVector(xa,n.u*.8),l=Math.min(1,c.length());l>.01&&c.normalize();let h=s.v*(e.carry?.62:1)*(e.boost>0?1.6:1);n.f<0&&(h*=.6),(e.stun>0||this.mode!=="play")&&(h=0),n.dash&&(n.dash=0,e.sta>=26&&e.dashT<=0&&!e.carry&&this.mode==="play"?(e.sta-=26,e.dashT=.42,e.dashI=.22,e.v.addScaledVector(l>.1?c:a,s.v*2.6),this.audio.play("dash"),this.bub.emit(e.nose(-.4),5,.4,.09),this.noise=1):e.sta<26&&this.ui.lowSta()),this.noise=Math.max(0,(this.noise||0)-t*.9),e.sta=Math.min(100,e.sta+t*(l<.1?17:11));let d=e.camo>0||this.id==="blenny"&&l<.05&&Ai(e.p.x,e.p.y,e.p.z)<e.r+.6;if(e.lunge){let u=e.lunge;u.t-=t;let g=B().subVectors(u.a.p,e.nose(.42)),v=g.length();if(e.v.lerp(g.multiplyScalar(1/(v||1)).multiplyScalar(Kt(v*14,6,44)),1-Math.exp(-t*22)),e.face(g,t,14),v<1.15+(u.a.o.npc?u.a.o.npc.f.r:u.a.o.ms?.r||0)||u.t<=0){let m=B().subVectors(u.a.p,e.nose(.42)).length(),p=u.a.o.npc?u.a.o.npc.f.r+1:u.a.o.hisp?2:u.a.o.ms?.r||(u.a.o.shell?.8:0);m<1.7+p&&this.chomp(u.a),e.lunge=null}}else if(e.v.lerp(c.clone().multiplyScalar(h*l),1-Math.exp(-t*(e.dashT>0?1.6:3.6))),l>.08&&e.stun<=0)e.face(n.f<-.1?a:c.clone().lerp(a,.35).normalize(),t);else if(e.stun<=0){let u=a.clone();u.y*=.5,e.face(u.normalize(),t,s.turn*.55)}Ci(e.p,this.t,pi),this.flowNow=pi.length(),d?e.v.multiplyScalar(Math.exp(-t*7)):e.p.addScaledVector(pi,t*(this.id==="blenny"?.5:.62)),e.carry&&(e.v.y-=t*9),e.p.addScaledVector(e.v,t);let f=ar(e.p,e.r,e.v);if(this.nest=f&&f.soft&&f.kind.includes("hammer")||Object.values(this.reef.corals).some(u=>u.name.includes("ammer")&&Ge(u.p,e.p,5.4)),f&&f.soft&&!this.id.startsWith("clown")&&this.mi?.id!=="code"&&(this.st0=(this.st0||0)+t)>1.3&&(this.st0=0,this.hurt(1,f.p,"Die Koralle nesselt. Nur Clownfische d\xFCrfen hinein.")),(!f||!f.soft)&&(this.st0=0),_h(e.p,this.t)&&this.mode==="play"){let u=_h(e.p,this.t);this.hurt(1,u.p.clone().addScaledVector(u.d,-1),"Von der Str\xF6mungspumpe angesaugt")&&(e.p.copy(u.p).addScaledVector(u.d,4.5),e.v.copy(u.d).multiplyScalar(48))}if(e.cam=e.camo>0?1:0,this.inv=Math.max(0,this.inv-t),this.regen=(this.regen||0)+t,this.regen>14&&e.hp<5&&(e.hp++,this.regen=4),e.pose(t),ae.uPlayer.value.copy(e.p),e.carry){let u=e.carry;u.m.position.copy(e.nose(.5)).y-=.5+u.s*.35,u.m.rotation.y+=t*.6}for(let u of this.pearls)if(!u.got&&Ge(u.m.position,e.p,2.3)){u.got=!0,u.m.visible=!1,this.save.pearls.push(u.i),this.store(),this.audio.play("pearl"),this.puff.burst(u.m.position,24,[1.6,1.5,1.8],4,1.1);let g=this.pearls.filter(v=>v.got).length;this.ui.toast(`Perle ${g} von ${this.pearls.length}`,2.5)}}hispUpdate(t){let e=this.hisp,n=this.P;e.tt-=t;let s=B().subVectors(n.p,e.p),r=s.length(),a=!this.hidden&&n.appease<=0&&this.mode==="play"&&this.inv<=0&&!e.calm,o=e.claw;if(e.st==="stun")e.claw=Math.max(0,e.claw-t*3),e.move(t,null,0),e.tt<=0&&(e.st="idle");else if(e.st==="wind")e.move(t,n.p,.6),e.claw=Math.min(.5,e.claw+t*.95/(e.wt||.6)*.5),e.open=1,e.tt<=0&&(e.st="strike",e.tt=.16,this.audio.play("click"));else if(e.st==="strike"){if(e.claw=Math.min(1,e.claw+t*5),e.open=Ht(e.open,0,.4),e.tt<=0){let c=e.s*1.12;r<c&&!this.hidden&&this.hurt(1,e.p,"Der Hispidus hat dich gepackt"),this.audio.play("click"),e.st="rec",e.tt=1.25}}else if(e.st==="rec")e.claw=Math.max(0,e.claw-t*1.6),e.move(t,null,0),e.tt<=0&&(e.st="hunt");else{e.claw=Math.max(0,e.claw-t*2);let c=e.sense*(1+(this.noise||0)*.8),l=n.p.distanceTo(e.home)<e.leash;e.st==="idle"?((!e.tg||e.move(t,e.tg,1.5)<1.2)&&(e.tg=_n(e.home.clone().add(B(tt(-1,1)*e.leash*.55,tt(-2,3),tt(-1,1)*e.leash*.55)),e.h)),a&&r<c&&l&&(e.st="hunt",this.audio.play("warn"))):!a||!l||r>c*2.2?(e.st="idle",e.tg=null):(e.move(t,e.goal||n.p,e.spd),r<e.s*1.08&&(e.st="wind",e.tt=e.wt||.6))}e.pose(t,n.p)}step(t){this.t+=t;let e=this.P;if(ae.uT.value=this.t,this.hour+=Kt(this.hourT-this.hour,-t*.22,t*.22),this.mode==="play"&&!this.mi&&(this.hourT+=t*.002),!e){this.life(t);return}if(this.mode!=="pause"){this.time=(this.time||0)+(this.mode==="play"?t:0),this.mode==="ko"&&(this.kt-=t,this.kt<=0&&this.wake()),this.player(t);for(let n of this.npcs)n.update(t);this.hispUpdate(t),this.life(t),this.mode==="play"&&(this.mi?(this.mt+=t,this.mi.update(this,this.ms,t)):this.next&&Ge(e.p,B(...this.next.at),3.4)&&this.open());for(let n of this.shells)if(n!==e.carry){n.v||=B(),n.v.y-=t*10,n.v.multiplyScalar(Math.exp(-t*2)),n.m.position.addScaledVector(n.v,t);let s=fi(n.m.position.x,n.m.position.y,n.m.position.z)-n.s*.3;s<0&&(n.m.position.addScaledVector(Cn(n.m.position),-s),n.v.multiplyScalar(.4))}}}life(t){for(let[e,n]of this.hermits.entries())this.mi?.id==="umzug"&&e===0||n.wander(t),n.pose(t);this.snails.forEach(e=>e.update(t)),this.star.update(t),this.clean.move(t,null,0),this.clean.pose(t),this.pis.cd=Math.max(0,this.pis.cd-t),this.pis.move(t,null,0),this.pis.claw=Math.max(0,this.pis.claw-t*2),this.pis.pose(t),this.P||(this.hisp.move(t,null,0),this.hisp.pose(t));for(let e of[this.arte,this.pell,this.cope]){for(let n=e.items.length-1;n>=0;n--){let s=e.items[n];s.t+=t,s.cd-=t,Ci(s.p,this.t,pi);let r=e.kind==="pell"?.5:.75,a=B(pi.x*r,pi.y*r-(e.kind==="pell"?4.5:e.kind==="arte"?1.3:0),pi.z*r);e.kind==="cope"&&a.set(a.x*.5+Math.sin(s.t*2+s.a)*.8,a.y*.4+Math.cos(s.t*1.7+s.b)*.8,a.z*.5-1.1),s.v.lerp(a,1-Math.exp(-t*(e.kind==="cope"?2.6:2))),s.p.addScaledVector(s.v,t),ar(s.p,.25,s.v),s.a+=s.w*t*1.4,s.b+=s.w*t}e.draw()}if(qt()<t*2.2&&this.bub.emit(B(-9+tt(-1,1),46,-18),2,.5,.1),qt()<t*.8){let e=vh(os);this.bub.emit(e.p.clone().addScaledVector(e.d,3),2,.4,.06)}this.bub.update(t,this.t),this.puff.update(t),os.forEach((e,n)=>this.reef.rotors[n].rotation.z+=t*30*xh(e,this.t)),this.halo.visible=!!(this.marks[0]?.main&&this.mode==="play"),this.halo.visible&&(this.halo.position.copy(this.marks[0].p),this.halo.rotation.y=this.t*.7,this.halo.scale.setScalar(1+.06*Math.sin(this.t*3)))}camera(t){let e=this.gfx.cam,n=this.P;if(this.gfx.setHour(Kt(this.hour,0,24)),this.gfx.hit=Math.max(0,this.gfx.hit-t*1.6),this.shake=Math.max(0,(this.shake||0)-t*2.5),this.mode==="title"){let v=this.t*.06,m=this.show;if(m){let p=innerWidth>800?-2.3:0,b=innerWidth>800?0:-2.2;m.p.set(3,23,19),m.v.set(5,0,0),m.yr=0;let M=Math.sin(this.t*.25)*.5-.1;m.dir.set(Math.cos(M),.04*Math.sin(this.t*.7),Math.sin(M)).normalize(),e.position.set(3+p*1.05,23.4+b*.5,19+9.6),e.lookAt(3+p*1.05,23+b,0),e.fov=50,e.updateProjectionMatrix(),this.gfx.focus=9.4,this.gfx.fisheye=0}else e.position.set(Math.sin(v)*20,26+Math.sin(v*1.7)*6,25),e.lookAt(0,22,0);return}if(!n)return;let s=this.look||n.dir,r=n.v.length();this.fk=Ht(this.fk||0,this.fe?1:0,1-Math.exp(-t*7));let a=(5.6+n.L*1.05)*(innerHeight>innerWidth?1.25:1),o=n.p.clone().addScaledVector(xa,n.L*.16),c=o.clone().addScaledVector(s,-a).addScaledVector(xa,2.5);c.x=Kt(c.x,-33.2,33.2),c.z=Kt(c.z,-21.5,29.2),c.y=Kt(c.y,5.9,Nn-.8);let l=as(o,c,.55);this.camd=Ht(this.camd,l,1-Math.exp(-t*(l<this.camd?18:3)));let h=o.clone().lerp(c,Math.max(.12,this.camd));h.y<xn(h.x,h.z)+.7&&(h.y=xn(h.x,h.z)+.7),this.cs||=h.clone(),this.cs.lerp(h,1-Math.exp(-t*14)),Ge(this.cs,h,20)||this.cs.copy(h);let d=n.nose(.46).addScaledVector(n.dir,.35).addScaledVector(xa,n.L*.05);e.position.lerpVectors(this.cs,d,xt(.15,1,this.fk));let f=o.clone().addScaledVector(s,7).lerp(e.position.clone().addScaledVector(s,10),this.fk);e.up.set(0,1,0),e.lookAt(f);let u=this.shake*.25;u>0&&e.position.add(B(Math.sin(this.t*61)*u,Math.cos(this.t*53)*u,0)),e.rotateZ(Kt(-n.yr*.012,-.08,.08));let g=Ht(58+Kt(r-n.S.v,0,20)*.5,96,this.fk)+(innerHeight>innerWidth?12:0);if(e.fov=Ht(e.fov,g,1-Math.exp(-t*6)),e.updateProjectionMatrix(),this.gfx.fisheye=this.fk*.42,this.intro>0){this.intro=Math.max(0,this.intro-t/3.4);let v=xt(0,1,this.intro),m=B(n.p.x+9*v,24+7*v,28.6);e.position.lerp(m,v),e.lookAt(f.lerp(B(0,18,0),v*.8))}n.visible=this.fk<.6&&(this.camd>.22||e.position.distanceTo(n.p)>n.L*.75),this.gfx.focus=Ht(e.position.distanceTo(n.p),14,this.fk),this.gfx.dofK=Ht(2.2,.7,this.fk)}hud(){let t=this.P;return{hp:t.hp,sta:t.sta,ab:1-t.ab/t.S.cd,hour:this.hour,hidden:this.hidden,flow:this.flowNow||0,danger:Math.max(this.hisp.st==="hunt"||this.hisp.st==="wind"?.8:0,this.npcs.some(e=>e.st==="charge")?.6:0)}}},px=new Fe(.42,24,16),mx=Ee(new wi({color:"#f3ece6",roughness:.18,clearcoat:1,iridescence:1,iridescenceIOR:1.6}),{key:"perle",trans:.5,fluo:.3}),gx=[[-19.5,9,-4],[22,11,-2.5],[31,7,-14],[-31,7,-17],[0,30,-4],[-30,6,26],[24,21,-3],[6,7,-18],[-22,28,-4],[31,6,25],[-25,15,-3],[13,26,0]];var Fc=class{constructor(){this.on=localStorage.revierTon!=="0",this.danger=0,this.hour=10}start(){if(this.x){this.x.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.x=new t,n=(m,p)=>{let b=e.createGain();return b.gain.value=m,b.connect(p),b},s=e.createDynamicsCompressor();s.connect(e.destination),this.out=n(this.on?.9:0,s);let r=e.sampleRate*3.2|0,a=e.createBuffer(2,r,e.sampleRate);for(let m=0;m<2;m++){let p=a.getChannelData(m),b=0;for(let M=0;M<r;M++){let y=M/r;b+=(Math.random()*2-1-b)*(.5-.42*y),p[M]=b*Math.pow(1-y,2.6)}}let o=e.createConvolver();o.buffer=a,o.connect(this.out),this.rev=n(.55,o),this.mus=n(.34,this.out),this.mus.connect(this.rev),this.fx=n(.7,this.out),this.fx.connect(n(.35,this.rev));let c=this.nb=e.createBuffer(1,e.sampleRate*4,e.sampleRate),l=c.getChannelData(0),h=0;for(let m=0;m<l.length;m++)h=(h+(Math.random()*2-1)*.03)/1.015,l[m]=h*3.2;let d=e.createBufferSource();d.buffer=c,d.loop=!0;let f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=320,this.wet=f,d.connect(f),this.wg=n(.5,this.out),f.connect(this.wg),d.start();let u=e.createOscillator();u.frequency.value=50;let g=e.createOscillator();g.frequency.value=100,g.type="triangle";let v=this.hum=n(.02,this.out);u.connect(v),g.connect(v),u.start(),g.start(),this.next=e.currentTime+.4,this.bar=0}toggle(){return this.on=!this.on,localStorage.revierTon=this.on?"1":"0",this.out&&this.out.gain.setTargetAtTime(this.on?.9:0,this.x.currentTime,.1),this.on}tone(t,e={}){let n=this.x;if(!n)return;let s=e.at||n.currentTime,r=n.createOscillator(),a=n.createGain();r.type=e.type||"sine",r.frequency.setValueAtTime(t,s),e.to&&r.frequency.exponentialRampToValueAtTime(e.to,s+(e.d||.3)),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(e.v??.2,s+(e.a||.005)),a.gain.exponentialRampToValueAtTime(4e-4,s+(e.d||.3)),r.connect(a),a.connect(e.bus||this.fx),r.start(s),r.stop(s+(e.d||.3)+.05)}noise(t={}){let e=this.x;if(!e)return;let n=e.currentTime,s=e.createBufferSource(),r=e.createBiquadFilter(),a=e.createGain();s.buffer=this.nb,r.type=t.type||"bandpass",r.Q.value=t.q||1,r.frequency.setValueAtTime(t.f||800,n),t.to&&r.frequency.exponentialRampToValueAtTime(t.to,n+t.d),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(t.v||.5,n+(t.a||.01)),a.gain.exponentialRampToValueAtTime(5e-4,n+t.d),s.connect(r),r.connect(a),a.connect(this.fx),s.start(n,Math.random()*3),s.stop(n+t.d+.05)}pluck(t,e,n=.12){this.tone(t,{at:e,v:n,d:2.2,bus:this.mus}),this.tone(t*2.01,{at:e,v:n*.35,d:.7,bus:this.mus}),this.tone(t*4.07,{at:e,v:n*.1,d:.18,bus:this.mus})}play(t,e){switch(t){case"bite":this.noise({f:1500,to:500,d:.07,v:.9}),this.tone(210,{to:90,d:.07,v:.22});break;case"eat":this.tone(340+Math.random()*60,{to:620,d:.09,v:.18}),this.noise({f:2200,d:.05,v:.5});break;case"dash":this.noise({f:250,to:1100,d:.32,v:1.3,q:.7});break;case"hurt":this.tone(150,{to:46,d:.35,v:.55,type:"triangle"}),this.noise({f:300,to:90,d:.3,v:1.4});break;case"snap":this.noise({f:3800,to:900,d:.06,v:3.4,q:.5}),this.tone(1300,{to:70,d:.14,v:.7});break;case"click":this.noise({f:3e3,d:.025,v:1.1,q:4});break;case"ring":this.tone(520+(e||0)*38,{d:.5,v:.16}),this.tone(780+(e||0)*57,{d:.7,v:.1});break;case"note":{let n=[262,311,392,466,587,698,784][e%7];this.tone(n,{d:1.4,v:.28}),this.tone(n*2,{d:.8,v:.1});break}case"win":[523,659,784,1047].forEach((n,s)=>this.pluckFx(n,s*.11));break;case"fail":[330,294,220].forEach((n,s)=>this.pluckFx(n,s*.16));break;case"pearl":[988,1319,1760].forEach((n,s)=>this.pluckFx(n,s*.07));break;case"warn":this.tone(196,{d:.16,v:.22,type:"triangle"}),this.tone(185,{at:this.x&&this.x.currentTime+.12,d:.2,v:.22,type:"triangle"});break;case"ability":this.tone(180,{to:720,d:.35,v:.2}),this.noise({f:400,to:2400,d:.4,v:.7});break;case"drop":this.tone(130,{to:80,d:.12,v:.3});break;case"ui":this.tone(660,{d:.06,v:.06})}}pluckFx(t,e){if(!this.x)return;let n=this.x.currentTime+e;this.tone(t,{at:n,d:.9,v:.17}),this.tone(t*2,{at:n,d:.3,v:.05})}update(t,e){let n=this.x;if(!n)return;let s=n.currentTime;if(this.hum.gain.setTargetAtTime(.008+e.pump*.05,s,.2),this.wg.gain.setTargetAtTime(.32+e.speed*.012,s,.2),this.wet.frequency.setTargetAtTime(260+e.speed*22,s,.15),Math.random()<t*.7&&this.tone(500+Math.random()*900,{to:1500+Math.random()*900,d:.05+Math.random()*.06,v:.018}),s>this.next-.15){let r=Math.max(s,this.next),a=e.hour,o=a>20.7||a<9,c=a>18.6&&!o,l=o?98:c?110:130.8,h=o?[0,3,5,7,10]:c?[0,3,7,10,14]:[0,2,4,7,9],d=o?[0,-4,-2,0]:c?[0,5,-4,3]:[0,-3,5,7],f=e.danger>.3?3.4:5.2,u=l*Math.pow(2,d[this.bar%4]/12);for(let[v,m]of[[1,.13],[1.5,.07],[2,.05],[o||c?2.378:2.52,.045]])for(let p of[-.6,.7]){let b=n.createOscillator(),M=n.createGain(),y=n.createBiquadFilter();b.type="triangle",b.frequency.value=u*v,b.detune.value=p*7,y.type="lowpass",y.frequency.value=o?420:720,M.gain.setValueAtTime(0,r),M.gain.linearRampToValueAtTime(m,r+f*.4),M.gain.linearRampToValueAtTime(0,r+f*1.35),b.connect(y),y.connect(M),M.connect(this.mus),b.start(r),b.stop(r+f*1.4)}let g=2+Math.random()*4|0;for(let v=0;v<g;v++)this.pluck(l*2*Math.pow(2,(h[Math.random()*h.length|0]+(Math.random()<.35?12:0))/12),r+Math.floor(Math.random()*12)/12*f,.05+Math.random()*.05);if(e.danger>.3)for(let v=0;v<4;v++)this.tone(55,{at:r+v*f/4,to:40,d:.35,v:.32*e.danger});this.next=r+f,this.bar++}}};var Wt=i=>document.getElementById(i),Vc=new URLSearchParams(location.search),Jd=Vc.has("test"),_r=matchMedia("(pointer:coarse)").matches||Vc.has("touch");_r&&document.body.classList.add("touch");var vx='<svg viewBox="0 0 24 24"><path d="M12 1.8l3 6.7 7.3.8-5.4 4.9 1.5 7.2L12 17.7l-6.4 3.7 1.5-7.2L1.7 9.3 9 8.5z"/></svg>',xx='<svg viewBox="0 0 26 22"><path d="M1.5 11C6 3 14 3 18 9l6-5v14l-6-5c-4 6-12 6-16.5-2z"/></svg>',Gd=i=>`<div class="st" aria-label="${i} von 3 Sternen">${[1,2,3].map(t=>`<span class="${t<=i?"on":""}">${vx}</span>`).join("")}</div>`,_t,pe,Fn,gr=localStorage.revierFisch||"clownA",fs=null,vr=Vc.get("t")||localStorage.revierGrafik||"auto",mr=(i,t)=>{Wt("card").innerHTML=`<div class="card">${i}<div class="btns">${t.map((e,n)=>`<button class="b ${n?"g":""}" data-i="${n}">${e[0]}</button>`).join("")}</div></div>`,Wt("card").hidden=!1,fs=t,document.exitPointerLock?.(),Wt("card").querySelector(".b").focus({preventScroll:!0})},_x=()=>{Wt("card").hidden=!0,fs=null},xr=i=>{let t=fs?.[i];t&&(Fn.play("ui"),t[2]||_x(),t[1](),_t.mode==="play"&&Dh())};Wt("card").onclick=i=>{let t=i.target.closest("[data-i]");t&&xr(+t.dataset.i);let e=i.target.closest("[data-q]");e&&(yx(e.dataset.q),e.parentNode.querySelectorAll("button").forEach(s=>s.setAttribute("aria-pressed",s===e)));let n=i.target.closest("[data-ton]");n&&(n.textContent=Fn.toggle()?"An":"Aus")};var Dh=()=>{if(!_r&&!Jd)try{Wt("c").requestPointerLock()?.catch?.(()=>{})}catch{}},Wd,Xd="",mi={objective(i){let t=i?`<div class="t">${i.title}</div><div class="x">${i.text}${i.n!==void 0?` <span class="n">${i.n}/${i.of}</span>`:""}</div>${i.bar!==void 0?`<div class="bar"><i style="width:${(i.bar*100).toFixed(0)}%"></i></div>`:""}${i.sub?`<div class="s">${i.sub}</div>`:""}`:"";t!==Xd&&(Wt("obj").innerHTML=Xd=t)},timer(i){Wt("tim").hidden=i===null,i!==null&&(Wt("tim").textContent=Math.max(0,i).toFixed(i<10?1:0),Wt("tim").classList.toggle("lo",i<5))},toast(i,t=3,e){let n=Wt("msg");n.textContent=i,n.className="sh on"+(e?" w":""),clearTimeout(Wd),Wd=setTimeout(()=>n.classList.remove("on"),t*1e3)},warn(i,t){mi.toast(i,t,1)},lowSta(){Wt("sta").classList.add("low"),setTimeout(()=>Wt("sta").classList.remove("low"),350)},brief(i,t,e){mr(`<div class="k">Auftrag ${t} von 8</div><h2>${i.name}</h2><p>${i.brief}</p><p class="tip">${i.tip}</p>${t===1?Kd():""}`,[["Los",e],["Noch umsehen",()=>{_t.mode="play",_t.P.p.addScaledVector(_t.look,-5),_t.P.v.copy(_t.look).multiplyScalar(-14)}]])},won(i,t,e,n){mi.timer(null),mr(`<div class="k">Geschafft</div><h2>${i.name}</h2>${Gd(t)}<p>${e}</p>`,[["Weiter",n]])},failed(i,t,e,n){mi.timer(null),mr(`<div class="k">Noch nicht</div><h2>${i.name}</h2><p>${t}</p><p class="tip">${i.tip}</p>`,[["Nochmals",e],["Sp\xE4ter",()=>{_t.next=i,n(),_t.P.p.set(-6,27,22)}]])},end(i,t,e,n,s){mr(`<div class="k">Licht aus</div><h2>Ein ganzer Tag im Riff</h2>${Gd(Math.max(1,Math.round(i/t*3)))}<p>${i} von ${t} Sternen in ${Math.floor(e/60)} Minuten ${Math.round(e%60)} Sekunden. ${n} von ${s} Perlen gefunden.</p><p class="tip">Jeder Fisch erlebt den Tag anders.</p>`,[["Anderen Fisch w\xE4hlen",()=>Uh()],["Frei weiterschwimmen",()=>{_t.mode="play",_t.idx=0,_t.next=null,_t.marks=[],_t.hourT=13,_t.hour=10,mi.objective({title:"Freies Schwimmen",text:`Perlen ${n}/${s}`})}]])},fade(i){Wt("fade").classList.toggle("on",i)}},Kd=()=>_r?'<div class="keys"><b>Links ziehen</b><span>Schwimmen</span><b>Rechts ziehen</b><span>Umsehen</span></div>':'<div class="keys"><b>Maus</b><span>Richtung</span><b>W A S D</b><span>Schwimmen</span><b>Leertaste / C</b><span>Auf / Ab</span><b>Linksklick oder E</b><span>Zubeissen</span><b>Shift</b><span>Sprint</span><b>Rechtsklick oder Q</b><span>F\xE4higkeit</span><b>V / F</b><span>Fischaugen-Sicht / Foto</span></div>';function Ma(){_t.mode==="play"&&(_t.mode="pause",mr(`<h2>Pause</h2>${Kd()}<div class="row"><span>Grafik</span><div class="seg">${["auto","ultra","hoch","mittel","tief"].map(i=>`<button data-q="${i}" aria-pressed="${vr===i}">${i[0].toUpperCase()+i.slice(1)}</button>`).join("")}</div></div><div class="row"><span>Ton</span><div class="seg"><button data-ton aria-pressed="true">${Fn.on?"An":"Aus"}</button></div></div>`,[["Weiter",()=>{_t.mode="play"}],["Zum Titel",()=>Uh()]]))}function yx(i){vr=i,localStorage.revierGrafik=i,pe.scale=1,pe.setTier(i==="auto"?jd():i),Bc=0}var jd=()=>_r?"mittel":"hoch";function Uh(){mi.fade(!1),_t.P&&(_t.cleanup(),_t.P.visible=!1),_t.mode="title",_t.hour=_t.hourT=15,Wt("hud").hidden=!0,Wt("title").hidden=!1,Qd();let i=Wt("fs");i.innerHTML=Object.entries(pa).map(([e,n])=>{let s=_t.save.ends[e];return`<button data-f="${e}" aria-pressed="${e===gr}"><b>${n.name}</b><em>${s?`${s.stars}/24 Sterne`:n.art}</em><p><strong>${n.ab}.</strong> ${n.abText}</p></button>`}).join("");let t=_t.save.run;Wt("tb").innerHTML=`<button class="b" id="go">Abtauchen</button>${t?`<button class="b g" id="co">Weiter bei Auftrag ${t.idx+1}</button>`:""}`,Wt("go").onclick=()=>Ih(gr,0),t&&(Wt("co").onclick=()=>Ih(t.id,t.idx))}Wt("fs").onclick=i=>{let t=i.target.closest("[data-f]");t&&(gr=t.dataset.f,localStorage.revierFisch=gr,Fn.play("ui"),Wt("fs").querySelectorAll("button").forEach(e=>e.setAttribute("aria-pressed",e===t)),Qd())};var _a={};function Qd(){for(let t in _a)_a[t].visible=!1;let i=_a[gr]||=new us(pe.scene,gr);i.visible=!0,_t.show=i,_t.P&&(_t.P.visible=!1),_t.npcs.forEach(t=>t.f.visible=!1)}function Ih(i,t){Fn.start();for(let e in _a)_a[e].visible=!1;Wt("title").hidden=!0,Wt("hud").hidden=!1,Wt("ab").querySelector("b").textContent=pa[i].ab,_t.cs=null,_t.start(i,t),Dh()}var Ce={},Je=()=>_t.in,ya={KeyW:"f",ArrowUp:"f",KeyS:"b",KeyA:"l",KeyD:"r",Space:"u",KeyC:"d",ControlLeft:"d"};addEventListener("keydown",i=>{if(!(!_t||i.repeat&&!ya[i.code])){if(fs){i.code==="KeyE"&&xr(0),i.code==="Escape"&&_t.mode==="pause"&&xr(0);return}ya[i.code]&&(Ce[ya[i.code]]=1,i.preventDefault()),i.code==="ArrowLeft"&&(Ce.tl=1),i.code==="ArrowRight"&&(Ce.tr=1),i.code==="ArrowDown"&&(Ce.b=1),_t.mode==="play"&&(i.code==="KeyE"&&(Je().bite=1),i.code==="KeyQ"&&(Je().ab=1),i.code.startsWith("Shift")&&(Je().dash=1),i.code==="KeyV"&&(_t.fe=!_t.fe),(i.code==="KeyP"||i.code==="Escape")&&Ma(),i.code==="KeyF"&&(Nh=1),i.code==="KeyM"&&mi.toast(Fn.toggle()?"Ton an":"Ton aus",1))}});addEventListener("keyup",i=>{ya[i.code]&&(Ce[ya[i.code]]=0),i.code==="ArrowLeft"&&(Ce.tl=0),i.code==="ArrowRight"&&(Ce.tr=0),i.code==="ArrowDown"&&(Ce.b=0)});addEventListener("blur",()=>{for(let i in Ce)Ce[i]=0});var ps=Wt("c"),yn=null,nn=null,zc=()=>document.pointerLockElement===ps,qd=!1;document.addEventListener("pointerlockchange",()=>{qd&&!zc()&&_t.mode==="play"&&!fs&&Ma(),qd=zc()});document.addEventListener("mousemove",i=>{zc()&&_t.mode==="play"&&(Je().yaw+=i.movementX*.0023,Je().pitch-=i.movementY*.0021)});ps.addEventListener("contextmenu",i=>i.preventDefault());ps.addEventListener("pointerdown",i=>{if(!(!_t||_t.mode!=="play")){if(i.pointerType==="mouse"){if(zc()){i.button===0&&(Je().bite=1),i.button===2&&(Je().ab=1);return}if(Dh(),i.button===2){Je().ab=1;return}yn={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),m:0},ps.setPointerCapture(i.pointerId);return}i.clientX<innerWidth*.42&&!nn?nn={id:i.pointerId,x:i.clientX,y:i.clientY}:yn||(yn={id:i.pointerId,x:i.clientX,y:i.clientY,t:performance.now(),m:0})}});ps.addEventListener("pointermove",i=>{if(nn?.id===i.pointerId){let t=(i.clientX-nn.x)/52,e=(i.clientY-nn.y)/52,n=Math.max(1,Math.hypot(t,e));nn.jx=t/n,nn.jy=e/n,Wt("joy").firstChild.style.transform=`translate(${nn.jx*38}px,${nn.jy*38}px)`}else if(yn?.id===i.pointerId){let t=i.pointerType==="mouse"?.0045:.0072,e=i.clientX-yn.x,n=i.clientY-yn.y;yn.m+=Math.abs(e)+Math.abs(n),Je().yaw+=e*t,Je().pitch-=n*t*.8,yn.x=i.clientX,yn.y=i.clientY}});var tf=i=>{nn?.id===i.pointerId&&(nn=null,Wt("joy").firstChild.style.transform=""),yn?.id===i.pointerId&&(yn.m<9&&performance.now()-yn.t<260&&(Je().bite=1),yn=null)};ps.addEventListener("pointerup",tf);ps.addEventListener("pointercancel",tf);var ms=(i,t,e)=>{let n=Wt(i);if(n.addEventListener("pointerdown",s=>{s.preventDefault(),t()}),e)for(let s of["pointerup","pointercancel","pointerleave"])n.addEventListener(s,e)};ms("t-b",()=>Je().bite=1);ms("t-d",()=>Je().dash=1);ms("t-a",()=>Je().ab=1);ms("t-c",()=>_t.fe=!_t.fe);ms("t-p",Ma);ms("t-u",()=>Ce.u=1,()=>Ce.u=0);ms("t-n",()=>Ce.d=1,()=>Ce.d=0);var Nh=0,Yd=[];function Mx(i){let t=navigator.getGamepads?.().find?.(a=>a&&a.connected&&a.mapping==="standard");if(!t)return;let e=Je(),n=a=>Math.abs(a)<.14?0:a,s=a=>t.buttons[a]?.pressed,r=a=>s(a)&&!Yd[a];fs?(r(0)&&xr(0),r(1)&&fs.length>1&&xr(1)):_t.mode==="title"?r(0)&&Wt("go")?.click():(e.f+=-n(t.axes[1]),e.s+=n(t.axes[0]),e.yaw+=n(t.axes[2])*i*2.6,e.pitch-=n(t.axes[3])*i*2,e.u+=(s(5)?1:0)-(s(4)?1:0),(r(0)||r(7))&&(e.bite=1),(r(1)||r(6))&&(e.dash=1),r(2)&&(e.ab=1),r(3)&&(_t.fe=!_t.fe),r(9)&&Ma()),Yd=t.buttons.map(a=>a.pressed)}function bx(){Nh=0,Wt("c").toBlob(i=>{if(!i)return;let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=`revier-${Date.now()}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3),mi.toast("Foto gespeichert",1.5)})}function Sx(i){let t=Je();t.f=(Ce.f?1:0)-(Ce.b?1:0),t.s=(Ce.r?1:0)-(Ce.l?1:0),t.u=(Ce.u?1:0)-(Ce.d?1:0),Ce.tl&&(t.yaw-=i*2),Ce.tr&&(t.yaw+=i*2),nn?.jx!==void 0&&(t.f=-nn.jy,t.s=nn.jx*.45,t.yaw+=nn.jx*i*1.7),Mx(i)}var Ah=[];function wx(){let i=_t.mode==="play"?_t.marks:[];for(;Ah.length<i.length;){let t=document.createElement("div");t.innerHTML='<i></i><span class="sh"></span>',Wt("mks").append(t),Ah.push(t)}Ah.forEach((t,e)=>{let n=i[e];if(t.hidden=!n,!n)return;let s=n.p.clone().project(pe.cam),r=innerWidth,a=innerHeight,o=s.z>1,c=s.x*(o?-1:1),l=s.y*(o?-1:1),h=o||Math.abs(c)>.94||Math.abs(l)>.9;if(h&&n.small){t.hidden=!0;return}if(h){let v=Math.max(Math.abs(c)/.86,Math.abs(l)/.6)||1;c/=v,l/=v}t.className=`mk${h?" off":""}${n.small?" small":""}${n.bad?" bad":""}${n.flash?" flash":""}`;let d=(c+1)/2*r,f=(1-l)/2*a;t.style.transform=`translate(${d.toFixed(1)}px,${f.toFixed(1)}px) translate(-50%,-50%)`,t.firstChild.style.transform=h?`rotate(${Math.atan2(-l*a,c*r)*57.3+225}deg)`:"";let u=_t.P?n.p.distanceTo(_t.P.p):0,g=n.label?`${n.label}${n.small?"":` ${u.toFixed(0)} cm`}`:"";t.lastChild.textContent!==g&&(t.lastChild.textContent=g)})}var $d=-1;function ef(){if(!_t.P||Wt("hud").hidden)return;let i=_t.hud();$d!==i.hp&&($d=i.hp,Wt("hp").innerHTML=[0,1,2,3,4].map(n=>`<span class="${n<i.hp?"on":""}">${xx}</span>`).join("")),Wt("sta").firstChild.style.width=i.sta.toFixed(0)+"%",Wt("abr").style.setProperty("--k",i.ab.toFixed(3)),Wt("t-a").style.setProperty("--k",i.ab.toFixed(3)),Wt("hid").hidden=!i.hidden;let t=Math.floor(i.hour)%24,e=Math.floor(i.hour%1*6)*10;Wt("clk").firstChild.textContent=`${t}:${String(e).padStart(2,"0")}`,Wt("clk").lastChild.textContent=`${_t.pearls.filter(n=>n.got).length}/${_t.pearls.length} Perlen`,wx()}var kc=0,Lh=0,Ch=0,Oc=0,Bc=0,Zd=-99,Rh=["tief","mittel","hoch","ultra"];function Ph(i){let t=(i-kc)/1e3,e=Math.min(.05,t||.016);if(kc=i,Sx(e),e>.03?(_t.step(e/2),_t.step(e/2)):_t.step(e),_t.camera(e),_t.show?.visible&&_t.show.pose(e),Math.abs(pe.hour-Zd)>1.3&&(Zd=pe.hour,pe.capture()),pe.render(Lh++),Nh&&bx(),ef(),Fn.update(e,{hour:_t.hour,pump:Math.min(1,(_t.flowNow||0)/30),speed:_t.P&&_t.mode==="play"?_t.P.v.length():2,danger:_t.P?_t.hud().danger:0}),t<.25&&(Ch+=t,Oc++),Oc>=80){let n=Ch/Oc*1e3;Ch=Oc=0,Lh>160&&(n>23?pe.scale>.72?pe.setScale(pe.scale-.14):vr==="auto"&&Rh.indexOf(pe.tier)>0?(pe.scale=.9,pe.setTier(Rh[Rh.indexOf(pe.tier)-1]),Bc++):pe.setScale(pe.scale-.1):n<17.2&&!Bc&&vr==="auto"&&pe.scale>=1&&!_r&&pe.tier==="hoch"&&n<9&&(pe.setTier("ultra"),Bc=1))}}(async()=>{Fn=new Fc,pe=new Mc(Wt("c"),Vc.get("t")||(ph[vr]?vr:jd()));let i=await Nd(e=>{Wt("load").querySelector("i").style.width=e*85+"%"});await new Promise(e=>setTimeout(e,30));let t=Fd(pe,i);if(_t=new Nc(pe,t,mi,Fn),_t.touch=_r,Uh(),pe.setHour(15),addEventListener("resize",()=>pe.resize()),document.addEventListener("visibilitychange",()=>{document.hidden?(Ma(),Fn.x?.suspend()):Fn.x?.resume()}),Jd){Object.assign(window,{G:_t,gfx:pe,V:B,path:Tc,trace:as,solid:Ai,MISSIONS:va,play:Ih,frame:Ph,hud:ef,ui:mi,run:xr,card:mr,$:Wt,fr:()=>Lh++,ready:1}),Wt("load").className="off";return}kc=performance.now(),Ph(kc+16),Wt("load").className="off",pe.R.setAnimationLoop(Ph)})().catch(i=>{console.error(i);let t=/WebGL|context/i.test(String(i));Wt("load").innerHTML=`<div><b>Revier</b><p>${t?"Dein Browser stellt keine 3D-Grafik bereit. Aktiviere die Hardwarebeschleunigung oder nimm einen anderen Browser.":"Das Becken liess sich nicht laden. Lade die Seite neu."}</p></div>`,window.fail=String(i.stack)});})();
