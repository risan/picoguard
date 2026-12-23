(()=>{var Pn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};function qd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){let i=ks("canvas");return i.style.display="block",i}function Dr(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=af(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=af(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in kh||(kh[t]=!0,Kt(...i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function jc(i,t){return(i%t+t)%t}function Jd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Er(i,t,e){return(1-e)*i+e*t}function $d(i,t,e,n){return Er(i,t,1-Math.exp(-e*n))}function Qd(i,t=1){return t-Math.abs(jc(i,t*2)-t)}function jd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function tp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function np(i,t){return i+Math.random()*(t-i)}function ip(i){return i*(.5-Math.random())}function sp(i){i!==void 0&&(Vh=i);let t=Vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rp(i){return i*Ar}function ap(i){return i*Gs}function op(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function lp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ma(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*h,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function eh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function hp(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}function Kl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function sc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function jh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Ba(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Mr.x=r*Ps.x-s*Ps.y,Mr.y=s*Ps.x+r*Ps.y):Mr.copy(Ps),i.copy(t),i.x+=Mr.x,i.y+=Mr.y,i.applyMatrix4(hf)}function Ep(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bi,o),l===null)return null;Ja.copy(o),Ja.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function Ka(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ga),i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",c,Wa);let h=Ep(i,t,e,n,Ga,Ha,Wa,ou);if(h){let u=new I;qs.getBarycoord(ou,Ga,Ha,Wa,u),s&&(i.getVertexAttribute("uv",o,Xa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",c,Ya),h.uv=new et().addScaledVector(Xa,u.x).addScaledVector(qa,u.y).addScaledVector(Ya,u.z)),r&&(i.getVertexAttribute("uv1",o,Xa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",c,Ya),h.uv1=new et().addScaledVector(Xa,u.x).addScaledVector(qa,u.y).addScaledVector(Ya,u.z)),a&&(i.getVertexAttribute("normal",o,su),i.getVertexAttribute("normal",l,ru),i.getVertexAttribute("normal",c,au),h.normal=new I().addScaledVector(su,u.x).addScaledVector(ru,u.y).addScaledVector(au,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};qs.getNormal(Ga,Ha,Wa,f.normal),h.face=f,h.barycoord=u}return h}function fu(i,t,e,n,s,r,a){let o=vc.distanceSqToPoint(i);if(o<e){let l=new I;vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function nh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function mu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Pp(i,t){let e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Lp(i,t){return i*i*t}function Rr(i,t,e,n){return Pp(i,t)+Ip(i,e)+Lp(i,n)}function Dp(i,t){let e=1-i;return e*e*e*t}function Np(i,t){let e=1-i;return 3*e*e*i*t}function Up(i,t){return 3*(1-i)*i*i*t}function Fp(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return Dp(i,t)+Np(i,e)+Up(i,n)+Fp(i,s)}function Op(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Qr(r,a,e,o,l,c,0),a}function uf(i,t,e,n,s){let r;if(s===jp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=gu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gu(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(ta(r),r=r.next),r}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||ke(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?zp(i,n,s,r):Bp(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=kp(ts(i),t),Qr(i,t,e,n,s,r,2)):a===2&&Vp(i,t,e,n,s,r):Qr(ts(i),t,e,n,s,r,1);break}}}function Bp(i){let t=i.prev,e=i,n=i.next;if(ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&wr(s,o,r,l,a,c,m.x,m.y)&&ke(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function zp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ke(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),p=Mc(d,m,t,e,n),y=Mc(v,g,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=p&&b&&b.z<=y;){if(A.x>=d&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&wr(o,h,l,u,c,f,A.x,A.y)&&ke(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&wr(o,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=d&&A.x<=v&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&wr(o,h,l,u,c,f,A.x,A.y)&&ke(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&wr(o,h,l,u,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!tr(n,s)&&df(n,e,e.next,s)&&jr(n,s)&&jr(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function Vp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kp(a,o)){let l=pf(a,o);a=ts(a,a.next),l=ts(l,l.next),Qr(a,t,e,n,s,r,0),Qr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=uf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jp(c))}s.sort(Hp);for(let r=0;r<s.length;r++)e=Wp(s[r],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wp(i,t){let e=Xp(i,t);if(!e)return t;let n=pf(e,i);return ts(n,n.next),ts(e,e.next)}function Xp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(tr(i,e))return e;do{if(tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);jr(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qp(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qp(i,t){return ke(i.prev,i,t.prev)<0&&ke(t.next,i,i.next)<0}function Yp(i,t,e,n){let s=i;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Zp(s)}function Zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ff(i,t,e,n,s,r,a,o)}function Kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(jr(i,t)&&jr(t,i)&&Qp(i,t)&&(ke(i.prev,i,t.prev)||ke(i,t.prev,t))||tr(i,t)&&ke(i.prev,i,i.next)>0&&ke(t.prev,t,t.next)>0)}function ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tr(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){let s=no(ke(i,t,e)),r=no(ke(i,t,n)),a=no(ke(e,n,i)),o=no(ke(e,n,t));return!!(s!==r&&a!==o||s===0&&eo(i,e,t)||r===0&&eo(i,n,t)||a===0&&eo(e,i,n)||o===0&&eo(e,t,n))}function eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function no(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jr(i,t){return ke(i.prev,i,i.next)<0?ke(i,t,i.next)>=0&&ke(i,i.prev,t)>=0:ke(i,t,i.prev)<0||ke(i,i.next,t)<0}function Qp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){let e=Sc(i.i,i.x,i.y),n=Sc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=Sc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function e0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function n0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vu(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=fs(i[e]);for(let s in n)t[s]=n[s]}return t}function vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function i0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}function Ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function a0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function o0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=a0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Su(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Ru(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],t,e,!0)}}function ah(i,t,e,n){let s=g0(n);switch(e){case qc:return i*t;case Ko:return i*t/s.components*s.byteLength;case $o:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case Yc:return i*t*3/s.components*s.byteLength;case Gn:return i*t*4/s.components*s.byteLength;case jo:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case al:case fa:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tl:case wl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(i){switch(i){case yn:case Gc:return{byteLength:1,components:1};case cr:case Hc:case Vn:return{byteLength:2,components:1};case Zo:case Jo:return{byteLength:2,components:4};case En:case Yo:case Rn:return{byteLength:4,components:1};case Wc:case Xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Cu,Cc,Pu,as,Iu,rr,Bi,xn,vn,Mi,ar,Pc,Ic,Lc,or,os,Lu,Du,Nu,Uu,Wo,ls,Fu,Ou,cs,lr,Bu,zu,ku,Vu,Gu,Hu,Wu,Xu,qu,ho,Os,uo,Bs,fo,po,mo,go,Xo,Yu,Zu,ni,Dc,Nc,Uc,Fc,Oc,Bc,zc,kc,Si,zi,aa,oa,xo,Jn,_o,Ve,qo,Vc,mn,Ju,hs,yn,Gc,Hc,cr,Yo,En,Rn,Vn,Zo,Jo,us,Wc,Xc,qc,Yc,Gn,Qn,ii,Ko,$o,ki,Qo,jo,la,ca,ha,ua,tl,el,nl,il,sl,rl,al,ol,ll,fa,cl,hl,ul,fl,dl,pl,ml,gl,xl,_l,vl,yl,Ml,Sl,bl,Tl,wl,Al,El,Rl,da,Cl,Pr,vo,oo,mc,gc,xc,_c,Ku,pa,$u,bi,He,Ir,Lr,Ee,lo,Qu,ju,tf,ef,Zc,nf,sf,Jc,Kc,$c,Qc,Ln,zs,Yd,kh,Vs,lf,jn,sn,Vh,Ar,Gs,ga,et,gn,I,Hl,Gh,jt,Wl,Hh,Wh,_e,xs,yo,up,Hs,fp,ql,on,Le,Mo,ln,Nr,So,Se,_s,Un,dp,pp,Ci,Ra,Sn,Xh,qh,cn,Ws,mp,Yh,vs,oi,Ca,gr,gp,xp,Zh,Jh,Kh,$h,_p,ys,Yl,Zl,Jl,Ye,fi,vp,Xs,cf,Fn,Zi,Bt,rn,Ur,pi,On,li,$l,ci,Ms,Ss,Qh,Ql,jl,tc,ec,nc,ic,qs,ti,hi,Bn,Pa,bs,Ts,ws,Pi,Ii,Ji,xr,Ia,La,Ki,yp,qe,Da,Mp,pn,Fr,Or,ce,Sp,_r,rc,mi,bp,In,ac,As,bn,vr,Yn,Na,Ua,De,bo,dn,Br,oc,Tp,wp,Tn,Ap,zn,Ys,Es,yr,Rs,Cs,Ps,Mr,hf,Fa,Sr,Oa,tu,lc,eu,zr,ui,cc,za,ka,Zs,tn,nu,$i,Va,iu,Ga,Ha,Wa,su,ru,au,Xa,qa,Ya,hc,Za,ou,Ja,we,kr,Vr,Is,lu,$a,cu,Rp,br,Tr,gi,Qi,Cp,Qa,Di,hu,To,Js,uu,vc,ja,to,Gr,Hr,Wr,kn,Xr,qr,ei,Ks,$s,Yr,wn,Qs,wo,du,pu,uc,fc,dc,js,Zr,Ao,Jr,Eo,Kr,Ro,ji,yc,Co,$r,Ce,bc,$n,xi,t0,es,_n,Ni,_i,ea,mf,s0,r0,hn,Po,er,vi,Io,Lo,Ui,Do,No,Uo,Fo,An,Fi,Oo,Bo,zo,na,Oi,ko,co,Vo,xf,nr,Ds,Go,ns,ir,is,pc,bu,Tu,ia,so,ro,Zn,ss,Li,wu,Au,an,Tc,rs,sa,wc,yi,Ns,Us,sr,Ho,sh,l0,rh,c0,h0,u0,f0,d0,p0,m0,ao,Ac,Ue,ay,Eu,ra,Rc,oh=Pn(()=>{Cu=0,Cc=1,Pu=2,as=1,Iu=2,rr=3,Bi=0,xn=1,vn=2,Mi=0,ar=1,Pc=2,Ic=3,Lc=4,or=5,os=100,Lu=101,Du=102,Nu=103,Uu=104,Wo=200,ls=201,Fu=202,Ou=203,cs=204,lr=205,Bu=206,zu=207,ku=208,Vu=209,Gu=210,Hu=211,Wu=212,Xu=213,qu=214,ho=0,Os=1,uo=2,Bs=3,fo=4,po=5,mo=6,go=7,Xo=0,Yu=1,Zu=2,ni=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,Bc=6,zc=7,kc=300,Si=301,zi=302,aa=303,oa=304,xo=1e3,Jn=1001,_o=1002,Ve=1003,qo=1004,Vc=1005,mn=1006,Ju=1007,hs=1008,yn=1009,Gc=1010,Hc=1011,cr=1012,Yo=1013,En=1014,Rn=1015,Vn=1016,Zo=1017,Jo=1018,us=1020,Wc=35902,Xc=35899,qc=1021,Yc=1022,Gn=1023,Qn=1026,ii=1027,Ko=1028,$o=1029,ki=1030,Qo=1031,jo=1033,la=33776,ca=33777,ha=33778,ua=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37488,ll=37489,fa=37490,cl=37491,hl=37808,ul=37809,fl=37810,dl=37811,pl=37812,ml=37813,gl=37814,xl=37815,_l=37816,vl=37817,yl=37818,Ml=37819,Sl=37820,bl=37821,Tl=36492,wl=36494,Al=36495,El=36283,Rl=36284,da=36285,Cl=36286,Pr=2300,vo=2301,oo=2302,mc=2303,gc=2400,xc=2401,_c=2402,Ku=3200,pa=0,$u=1,bi="",He="srgb",Ir="srgb-linear",Lr="linear",Ee="srgb",lo=7680,Qu=519,ju=512,tf=513,ef=514,Zc=515,nf=516,sf=517,Jc=518,Kc=519,$c=35044,Qc="300 es",Ln=2e3,zs=2001;Yd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yd.Float16Array=Float16Array);kh={},Vs=null;lf={[ho]:ho,[uo]:mo,[fo]:fo,[Bs]:po,[Os]:Os,[mo]:uo,[go]:go,[po]:Bs},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,Ar=Math.PI/180,Gs=180/Math.PI;ga={DEG2RAD:Ar,RAD2DEG:Gs,generateUUID:Ti,clamp:ue,euclideanModulo:jc,mapLinear:Jd,inverseLerp:Kd,lerp:Er,damp:$d,pingpong:Qd,smoothstep:jd,smootherstep:tp,randInt:ep,randFloat:np,randFloatSpread:ip,seededRandom:sp,degToRad:rp,radToDeg:ap,isPowerOfTwo:op,ceilPowerOfTwo:lp,floorPowerOfTwo:ma,setQuaternionFromProperEuler:cp,normalize:eh,denormalize:th},et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==m){let g=l*f+c*d+h*m+u*v;g<0&&(f=-f,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){let y=Math.acos(g),A=Math.sin(y);p=Math.sin(p*y)/A,o=Math.sin(o*y)/A,l=l*p+f*o,c=c*p+d*o,h=h*p+m*o,u=u*p+v*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+m*o,u=u*p+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new I,Gh=new gn,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],y=s[1],A=s[4],b=s[7],T=s[2],_=s[5],x=s[8];return r[0]=a*v+o*y+l*T,r[3]=a*g+o*A+l*_,r[6]=a*p+o*b+l*x,r[1]=c*v+h*y+u*T,r[4]=c*g+h*A+u*_,r[7]=c*p+h*b+u*x,r[2]=f*v+d*y+m*T,r[5]=f*g+d*A+m*_,r[8]=f*p+d*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new jt,Hh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e=hp();yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=ks("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};fp=0,ql=new I,on=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Jn,s=Jn,r=mn,a=hs,o=Gn,l=yn,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ti(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xo:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case _o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xo:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case _o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=kc;on.DEFAULT_ANISOTROPY=1;Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(d+1)/2,T=(p+1)/2,_=(h+f)/4,x=(u+v)/4,w=(m+g)/4;return A>b&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=x/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mo=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},So=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,pp)}lookAt(t,e,n){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ci.crossVectors(n,Sn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ci.crossVectors(n,Sn)),Ci.normalize(),Ra.crossVectors(Sn,Ci),s[0]=Ci.x,s[4]=Ra.x,s[8]=Sn.x,s[1]=Ci.y,s[5]=Ra.y,s[9]=Sn.y,s[2]=Ci.z,s[6]=Ra.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],A=n[7],b=n[11],T=n[15],_=s[0],x=s[4],w=s[8],U=s[12],C=s[1],O=s[5],B=s[9],D=s[13],z=s[2],H=s[6],Z=s[10],L=s[14],Q=s[3],X=s[7],tt=s[11],pt=s[15];return r[0]=a*_+o*C+l*z+c*Q,r[4]=a*x+o*O+l*H+c*X,r[8]=a*w+o*B+l*Z+c*tt,r[12]=a*U+o*D+l*L+c*pt,r[1]=h*_+u*C+f*z+d*Q,r[5]=h*x+u*O+f*H+d*X,r[9]=h*w+u*B+f*Z+d*tt,r[13]=h*U+u*D+f*L+d*pt,r[2]=m*_+v*C+g*z+p*Q,r[6]=m*x+v*O+g*H+p*X,r[10]=m*w+v*B+g*Z+p*tt,r[14]=m*U+v*D+g*L+p*pt,r[3]=y*_+A*C+b*z+T*Q,r[7]=y*x+A*O+b*H+T*X,r[11]=y*w+A*B+b*Z+T*tt,r[15]=y*U+A*D+b*L+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],g=t[11],p=t[15],y=l*d-c*f,A=o*d-c*u,b=o*f-l*u,T=a*d-c*h,_=a*f-l*h,x=a*u-o*h;return e*(v*y-g*A+p*b)-n*(m*y-g*T+p*_)+s*(m*A-v*T+p*x)-r*(m*b-v*_+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=e*o-n*a,A=e*l-s*a,b=e*c-r*a,T=n*l-s*o,_=n*c-r*o,x=s*c-r*l,w=h*v-u*m,U=h*g-f*m,C=h*p-d*m,O=u*g-f*v,B=u*p-d*v,D=f*p-d*g,z=y*D-A*B+b*O+T*C-_*U+x*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/z;return t[0]=(o*D-l*B+c*O)*H,t[1]=(s*B-n*D-r*O)*H,t[2]=(v*x-g*_+p*T)*H,t[3]=(f*_-u*x-d*T)*H,t[4]=(l*C-a*D-c*U)*H,t[5]=(e*D-s*C+r*U)*H,t[6]=(g*b-m*x-p*A)*H,t[7]=(h*x-f*b+d*A)*H,t[8]=(a*B-o*C+c*w)*H,t[9]=(n*C-e*B-r*w)*H,t[10]=(m*_-v*b+p*y)*H,t[11]=(u*b-h*_-d*y)*H,t[12]=(o*U-a*O-l*w)*H,t[13]=(e*O-n*U+s*w)*H,t[14]=(v*A-m*T-g*y)*H,t[15]=(h*T-u*A+f*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,g=a*u,p=o*u,y=l*c,A=l*h,b=l*u,T=n.x,_=n.y,x=n.z;return s[0]=(1-(v+p))*T,s[1]=(d+b)*T,s[2]=(m-A)*T,s[3]=0,s[4]=(d-b)*_,s[5]=(1-(f+p))*_,s[6]=(g+y)*_,s[7]=0,s[8]=(m+A)*x,s[9]=(g-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Ln)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Ln)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new I,Un=new Se,dp=new I(0,0,0),pp=new I(1,1,1),Ci=new I,Ra=new I,Sn=new I,Xh=new Se,qh=new gn,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,Yh=new I,vs=new gn,oi=new Se,Ca=new I,gr=new I,gp=new I,xp=new gn,Zh=new I(1,0,0),Jh=new I(0,1,0),Kh=new I(0,0,1),$h={type:"added"},_p={type:"removed"},ys={type:"childadded",child:null},Yl={type:"childremoved",child:null},Zl=!0,Jl=!0,Ye=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new cn,n=new gn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(gr,Ca,this.up):oi.lookAt(Ca,gr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(oi),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),ys.child=t,this.dispatchEvent(ys),ys.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};Ye.DEFAULT_UP=new I(0,1,0);fi=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=jc(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return _e.workingToColorSpace(rn.copy(this),t),Math.round(ue(rn.r*255,0,255))*65536+Math.round(ue(rn.g*255,0,255))*256+Math.round(ue(rn.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=He){_e.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Zi),Fn.s===0&&(Fn.h=Zi.h),Zi.s===0&&(Zi.h=Fn.h);let n=Er(Fn.h,Zi.h,e),s=Er(Fn.s,Zi.s,e),r=Er(Fn.l,Zi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Bt;Bt.NAMES=cf;Ur=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pi=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new I,li=new I,$l=new I,ci=new I,Ms=new I,Ss=new I,Qh=new I,Ql=new I,jl=new I,tc=new I,ec=new Le,nc=new Le,ic=new Le,qs=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),li.subVectors(n,e),$l.subVectors(t,e);let a=On.dot(On),o=On.dot(li),l=On.dot($l),c=li.dot(li),h=li.dot($l),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,n),ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),li.subVectors(t,e),On.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),li.subVectors(this.a,this.b),On.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),Ss.subVectors(r,n),Ql.subVectors(t,n);let l=Ms.dot(Ql),c=Ss.dot(Ql);if(l<=0&&c<=0)return e.copy(n);jl.subVectors(t,s);let h=Ms.dot(jl),u=Ss.dot(jl);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ms,a);tc.subVectors(t,r);let d=Ms.dot(tc),m=Ss.dot(tc);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ss,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Qh.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Qh,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xr),Ia.subVectors(this.max,xr),bs.subVectors(t.a,xr),Ts.subVectors(t.b,xr),ws.subVectors(t.c,xr),!sc(yp,bs,Ts,ws,Ia)))return!1;Pi.subVectors(Ts,bs),Ii.subVectors(ws,Ts),Ji.subVectors(bs,ws);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return sc(e,bs,Ts,ws,Ia)?(La.crossVectors(Pi,Ii),e=[La.x,La.y,La.z],sc(e,bs,Ts,ws,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new I,new I,new I,new I,new I,new I,new I,new I],Bn=new I,Pa=new ti,bs=new I,Ts=new I,ws=new I,Pi=new I,Ii=new I,Ji=new I,xr=new I,Ia=new I,La=new I,Ki=new I,yp=[1,0,0,0,1,0,0,0,1];qe=new I,Da=new et,Mp=0,pn=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Da.fromBufferAttribute(this,e),Da.applyMatrix3(t),this.setXY(e,Da.x,Da.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.array)}},Fr=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Or=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ce=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sp=new ti,_r=new I,rc=new I,mi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(rc)),this.expandByPoint(_r.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bp=0,In=new Se,ac=new Ye,As=new I,bn=new ti,vr=new ti,Yn=new I,Na=new I,Ua=new I,De=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return ac.lookAt(t),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,bn.min),Ua.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Na.addVectors(bn.min,vr.min),Ua.addVectors(bn.max,vr.max),bn.expandByPoint(Na),bn.expandByPoint(Ua)):(bn.expandByPoint(vr.min),bn.expandByPoint(vr.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Yn.fromBufferAttribute(o,c),l&&(As.fromBufferAttribute(t,c),Yn.add(As)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new I,l[U]=new I;let h=new I,u=new I,f=new I,d=new et,m=new et,v=new et,g=new I,p=new I;function y(U,C,O){c[U]=c[C]=c[O]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,O),d.fromBufferAttribute(r,U),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,O),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(B),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),o[U].add(g),o[C].add(g),o[O].add(g),l[U].add(p),l[C].add(p),l[O].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,C=A.length;U<C;++U){let O=A[U],B=O.start,D=O.count;for(let z=B,H=Math.min(t.count,B+D);z<H;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new I,T=new I,_=new I,x=new I;function w(U){_.fromBufferAttribute(s,U),x.copy(_);let C=o[U];b.copy(C),b.sub(_.multiplyScalar(_.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),T.crossVectors(x,C);let B=T.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,B)}for(let U=0,C=n.count;U<C;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new pn(f,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};dn=new I,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.data.array)}},oc=new I,Tp=new I,wp=new jt,Tn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oc.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wp.getNormalMatrix(t),s=this.coplanarPoint(oc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ap=0,zn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ar,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cs,this.blendDst=lr,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr=new I,Rs=new I,Cs=new I,Ps=new et,Mr=new et,hf=new Se,Fa=new I,Sr=new I,Oa=new I,tu=new et,lc=new et,eu=new et,zr=class extends Ye{constructor(t=new Ys){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new De;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bo(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Br(n,3,0,!1)),Es.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Es,this.material=t,this.center=new et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ba(Fa.set(-.5,-.5,0),Cs,a,Rs,s,r),Ba(Sr.set(.5,-.5,0),Cs,a,Rs,s,r),Ba(Oa.set(.5,.5,0),Cs,a,Rs,s,r),tu.set(0,0),lc.set(1,0),eu.set(1,1);let o=t.ray.intersectTriangle(Fa,Sr,Oa,!1,yr);if(o===null&&(Ba(Sr.set(-.5,.5,0),Cs,a,Rs,s,r),lc.set(0,1),o=t.ray.intersectTriangle(Fa,Oa,Sr,!1,yr),o===null))return;let l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:qs.getInterpolation(yr,Fa,Sr,Oa,tu,lc,eu,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};ui=new I,cc=new I,za=new I,ka=new I,Zs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cc.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),ka.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(za),o=ka.dot(this.direction),l=-ka.dot(za),c=ka.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cc).addScaledVector(za,f),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,g=e.z-a.z,p=n.x-a.x,y=n.y-a.y,A=n.z-a.z,b=Math.abs(l),T=Math.abs(c),_=Math.abs(h),x,w,U,C,O,B,D,z,H,Z,L,Q;if(b>=T&&b>=_?(U=l,B=u,H=m,Q=p,l>=0?(x=c,w=h,C=f,O=d,D=v,z=g,Z=y,L=A):(x=h,w=c,C=d,O=f,D=g,z=v,Z=A,L=y)):T>=_?(U=c,B=f,H=v,Q=y,c>=0?(x=h,w=l,C=d,O=u,D=g,z=m,Z=A,L=p):(x=l,w=h,C=u,O=d,D=m,z=g,Z=p,L=A)):(U=h,B=d,H=g,Q=A,h>=0?(x=l,w=c,C=u,O=f,D=m,z=v,Z=p,L=y):(x=c,w=l,C=f,O=u,D=v,z=m,Z=y,L=p)),U===0)return null;let X=x/U,tt=w/U,pt=1/U,Ct=C-X*B,Xt=O-tt*B,Y=D-X*H,bt=z-tt*H,Pt=Z-X*Q,Ot=L-tt*Q,Mt=Pt*bt-Ot*Y,zt=Ct*Ot-Xt*Pt,Re=Y*Xt-bt*Ct;if(s){if(Mt<0||zt<0||Re<0)return null}else if((Mt<0||zt<0||Re<0)&&(Mt>0||zt>0||Re>0))return null;let Gt=Mt+zt+Re;if(Gt===0)return null;let le=pt*(Mt*B+zt*H+Re*Q);return(Gt>0?le<0:le>0)?null:this.at(le/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new Se,$i=new Zs,Va=new mi,iu=new I,Ga=new I,Ha=new I,Wa=new I,su=new I,ru=new I,au=new I,Xa=new et,qa=new et,Ya=new et,hc=new Le,Za=new Le,ou=new I,Ja=new I,we=class extends Ye{constructor(t=new De,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Za.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(hc.fromBufferAttribute(a[c],e),o?Za.addScaledVector(hc,u):Za.addScaledVector(hc.sub(n),u))}n.add(Za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Va.containsPoint($i.origin)===!1&&($i.intersectSphere(Va,iu)===null||$i.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,T=A;b<T;b+=3){let _=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);s=Ka(this,p,t,n,c,h,u,_,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=Ka(this,a,t,n,c,h,u,y,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=y,T=A;b<T;b+=3){let _=b,x=b+1,w=b+2;s=Ka(this,p,t,n,c,h,u,_,x,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let y=g,A=g+1,b=g+2;s=Ka(this,a,t,n,c,h,u,y,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};kr=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ve,h=Ve,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vr=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Is=new Se,lu=new Se,$a=[],cu=new ti,Rp=new Se,br=new we,Tr=new mi,gi=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),cu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Tr.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),lu.multiplyMatrices(n,Is),br.matrixWorld=lu,br.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Ko,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new mi,Cp=new et(.5,.5),Qa=new I,Di=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],A=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-m,T-y).normalize(),s[1].setComponents(c+a,d+h,p+m,T+y).normalize(),s[2].setComponents(c+o,d+u,p+v,T+A).normalize(),s[3].setComponents(c-o,d-u,p-v,T-A).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,d-f,p-g,T-b).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-b).normalize(),e===Ln)s[5].setComponents(c+l,d+f,p+g,T+b).normalize();else if(e===zs)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=Cp.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new Se,To=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Js=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new Se,vc=new Zs,ja=new mi,to=new I,Gr=class extends Ye{constructor(t=new De,e=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;uu.copy(s).invert(),vc.copy(t.ray).applyMatrix4(uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=c.getX(m);to.fromBufferAttribute(u,g),fu(to,g,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,v=d;m<v;m++)to.fromBufferAttribute(u,m),fu(to,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Hr=class extends on{constructor(t=[],e=Si,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class extends on{constructor(t,e,n=En,s,r,a,o=Ve,l=Ve,c,h=Qn,u=1){if(h!==Qn&&h!==ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends kn{constructor(t,e=En,n=Si,s,r,a=Ve,o=Ve,l,c=Qn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ei=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function m(v,g,p,y,A,b,T,_,x,w,U){let C=b/x,O=T/w,B=b/2,D=T/2,z=_/2,H=x+1,Z=w+1,L=0,Q=0,X=new I;for(let tt=0;tt<Z;tt++){let pt=tt*O-D;for(let Ct=0;Ct<H;Ct++){let Xt=Ct*C-B;X[v]=Xt*y,X[g]=pt*A,X[p]=z,c.push(X.x,X.y,X.z),X[v]=0,X[g]=0,X[p]=_>0?1:-1,h.push(X.x,X.y,X.z),u.push(Ct/x),u.push(1-tt/w),L+=1}}for(let tt=0;tt<w;tt++)for(let pt=0;pt<x;pt++){let Ct=f+pt+H*tt,Xt=f+pt+H*(tt+1),Y=f+(pt+1)+H*(tt+1),bt=f+(pt+1)+H*tt;l.push(Ct,Xt,bt),l.push(Xt,Y,bt),Q+=6}o.addGroup(d,Q,U),d+=Q,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ks=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function y(){let b=new I,T=new I,_=0,x=(e-t)/n;for(let w=0;w<=r;w++){let U=[],C=w/r,O=C*(e-t)+t;for(let B=0;B<=s;B++){let D=B/s,z=D*l+o,H=Math.sin(z),Z=Math.cos(z);T.x=O*H,T.y=-C*n+g,T.z=O*Z,u.push(T.x,T.y,T.z),b.set(H,x,Z).normalize(),f.push(b.x,b.y,b.z),d.push(D,1-C),U.push(m++)}v.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let C=v[U][w],O=v[U+1][w],B=v[U+1][w+1],D=v[U][w+1];(t>0||U!==0)&&(h.push(C,O,D),_+=3),(e>0||U!==r-1)&&(h.push(O,B,D),_+=3)}c.addGroup(p,_,0),p+=_}function A(b){let T=m,_=new et,x=new I,w=0,U=b===!0?t:e,C=b===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),m++;let O=m;for(let B=0;B<=s;B++){let z=B/s*l+o,H=Math.cos(z),Z=Math.sin(z);x.x=U*Z,x.y=g*C,x.z=U*H,u.push(x.x,x.y,x.z),f.push(0,C,0),_.x=H*.5+.5,_.y=Z*.5*C+.5,d.push(_.x,_.y),m++}for(let B=0;B<s;B++){let D=T+B,z=O+B;b===!0?h.push(z,z+1,D):h.push(z+1,z,D),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yr=class i extends $s{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new et:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Se;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wo=class extends Qs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};du=new I,pu=new I,uc=new nh,fc=new nh,dc=new nh,js=class extends wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),uc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,g),fc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,g),dc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),fc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),dc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(uc.calc(l),fc.calc(l),dc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Zr=class extends wn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,s.x,r.x,a.x,o.x),Cr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends wn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(t,s.x,r.x,a.x,o.x),Cr(t,s.y,r.y,a.y,o.y),Cr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jr=class extends wn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends wn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends wn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends wn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rr(t,s.x,r.x,a.x),Rr(t,s.y,r.y,a.y),Rr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ji=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(mu(o,l.x,c.x,h.x,u.x),mu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:js,CubicBezierCurve:Zr,CubicBezierCurve3:Ao,EllipseCurve:Qs,LineCurve:Jr,LineCurve3:Eo,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Ro,SplineCurve:ji}),Co=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$r=class extends Co{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Jr(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zr(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ji(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Qs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ce=class extends $r{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $r().fromJSON(s))}return this}};bc=class{static triangulate(t,e,n=2){return Op(t,e,n)}},$n=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xu(t),_u(n,t);let a=t.length;e.forEach(xu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_u(n,e[l]);let o=bc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};xi=class i extends De{constructor(t=new Ce([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:t0,A,b=!1,T,_,x,w;if(p){A=p.getSpacedPoints(h),b=!0,f=!1;let j=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,j),_=new I,x=new I,w=new I}f||(g=0,d=0,m=0,v=0);let U=o.extractPoints(c),C=U.shape,O=U.holes;!$n.isClockWise(C)&&(C=C.reverse());for(let j=0,dt=O.length;j<dt;j++){let nt=O[j];$n.isClockWise(nt)&&(O[j]=nt.reverse())}function D(j){let nt=10000000000000001e-36,wt=j[0];for(let ct=1;ct<=j.length;ct++){let Yt=ct%j.length,Ft=j[Yt],re=Ft.x-wt.x,ie=Ft.y-wt.y,ye=re*re+ie*ie,N=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(wt.x),Math.abs(wt.y)),Be=nt*N*N;if(ye<=Be){j.splice(Yt,1),ct--;continue}wt=Ft}}D(C),O.forEach(D);let z=O.length,H=C;for(let j=0;j<z;j++){let dt=O[j];C=C.concat(dt)}function Z(j,dt,nt){return dt||qt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(dt,nt)}let L=C.length;function Q(j,dt,nt){let wt,ct,Yt,Ft=j.x-dt.x,re=j.y-dt.y,ie=nt.x-j.x,ye=nt.y-j.y,N=Ft*Ft+re*re,Be=Ft*ye-re*ie;if(Math.abs(Be)>Number.EPSILON){let he=Math.sqrt(N),ne=Math.sqrt(ie*ie+ye*ye),ot=dt.x-re/he,Oe=dt.y+Ft/he,Ht=nt.x-ye/ne,Wt=nt.y+ie/ne,E=((Ht-ot)*ye-(Wt-Oe)*ie)/(Ft*ye-re*ie);wt=ot+Ft*E-j.x,ct=Oe+re*E-j.y;let M=wt*wt+ct*ct;if(M<=2)return new et(wt,ct);Yt=Math.sqrt(M/2)}else{let he=!1;Ft>Number.EPSILON?ie>Number.EPSILON&&(he=!0):Ft<-Number.EPSILON?ie<-Number.EPSILON&&(he=!0):Math.sign(re)===Math.sign(ye)&&(he=!0),he?(wt=-re,ct=Ft,Yt=Math.sqrt(N)):(wt=Ft,ct=re,Yt=Math.sqrt(N/2))}return new et(wt/Yt,ct/Yt)}let X=[];for(let j=0,dt=H.length,nt=dt-1,wt=j+1;j<dt;j++,nt++,wt++)nt===dt&&(nt=0),wt===dt&&(wt=0),X[j]=Q(H[j],H[nt],H[wt]);let tt=[],pt,Ct=X.concat();for(let j=0,dt=z;j<dt;j++){let nt=O[j];pt=[];for(let wt=0,ct=nt.length,Yt=ct-1,Ft=wt+1;wt<ct;wt++,Yt++,Ft++)Yt===ct&&(Yt=0),Ft===ct&&(Ft=0),pt[wt]=Q(nt[wt],nt[Yt],nt[Ft]);tt.push(pt),Ct=Ct.concat(pt)}let Xt;if(g===0)Xt=$n.triangulateShape(H,O);else{let j=[],dt=[];for(let nt=0;nt<g;nt++){let wt=nt/g,ct=d*Math.cos(wt*Math.PI/2),Yt=m*Math.sin(wt*Math.PI/2)+v;for(let Ft=0,re=H.length;Ft<re;Ft++){let ie=Z(H[Ft],X[Ft],Yt);zt(ie.x,ie.y,-ct),wt===0&&j.push(ie)}for(let Ft=0,re=z;Ft<re;Ft++){let ie=O[Ft];pt=tt[Ft];let ye=[];for(let N=0,Be=ie.length;N<Be;N++){let he=Z(ie[N],pt[N],Yt);zt(he.x,he.y,-ct),wt===0&&ye.push(he)}wt===0&&dt.push(ye)}}Xt=$n.triangulateShape(j,dt)}let Y=Xt.length,bt=m+v;for(let j=0;j<L;j++){let dt=f?Z(C[j],Ct[j],bt):C[j];b?(x.copy(T.normals[0]).multiplyScalar(dt.x),_.copy(T.binormals[0]).multiplyScalar(dt.y),w.copy(A[0]).add(x).add(_),zt(w.x,w.y,w.z)):zt(dt.x,dt.y,0)}for(let j=1;j<=h;j++)for(let dt=0;dt<L;dt++){let nt=f?Z(C[dt],Ct[dt],bt):C[dt];b?(x.copy(T.normals[j]).multiplyScalar(nt.x),_.copy(T.binormals[j]).multiplyScalar(nt.y),w.copy(A[j]).add(x).add(_),zt(w.x,w.y,w.z)):zt(nt.x,nt.y,u/h*j)}for(let j=g-1;j>=0;j--){let dt=j/g,nt=d*Math.cos(dt*Math.PI/2),wt=m*Math.sin(dt*Math.PI/2)+v;for(let ct=0,Yt=H.length;ct<Yt;ct++){let Ft=Z(H[ct],X[ct],wt);zt(Ft.x,Ft.y,u+nt)}for(let ct=0,Yt=O.length;ct<Yt;ct++){let Ft=O[ct];pt=tt[ct];for(let re=0,ie=Ft.length;re<ie;re++){let ye=Z(Ft[re],pt[re],wt);b?zt(ye.x,ye.y+A[h-1].y,A[h-1].x+nt):zt(ye.x,ye.y,u+nt)}}}Pt(),Ot();function Pt(){let j=s.length/3;if(f){let dt=0,nt=L*dt;for(let wt=0;wt<Y;wt++){let ct=Xt[wt];Re(ct[2]+nt,ct[1]+nt,ct[0]+nt)}dt=h+g*2,nt=L*dt;for(let wt=0;wt<Y;wt++){let ct=Xt[wt];Re(ct[0]+nt,ct[1]+nt,ct[2]+nt)}}else{for(let dt=0;dt<Y;dt++){let nt=Xt[dt];Re(nt[2],nt[1],nt[0])}for(let dt=0;dt<Y;dt++){let nt=Xt[dt];Re(nt[0]+L*h,nt[1]+L*h,nt[2]+L*h)}}n.addGroup(j,s.length/3-j,0)}function Ot(){let j=s.length/3,dt=0;Mt(H,dt),dt+=H.length;for(let nt=0,wt=O.length;nt<wt;nt++){let ct=O[nt];Mt(ct,dt),dt+=ct.length}n.addGroup(j,s.length/3-j,1)}function Mt(j,dt){let nt=j.length;for(;--nt>=0;){let wt=nt,ct=nt-1;ct<0&&(ct=j.length-1);for(let Yt=0,Ft=h+g*2;Yt<Ft;Yt++){let re=L*Yt,ie=L*(Yt+1),ye=dt+wt+re,N=dt+ct+re,Be=dt+ct+ie,he=dt+wt+ie;Gt(ye,N,Be,he)}}}function zt(j,dt,nt){l.push(j),l.push(dt),l.push(nt)}function Re(j,dt,nt){le(j),le(dt),le(nt);let wt=s.length/3,ct=y.generateTopUV(n,s,wt-3,wt-2,wt-1);de(ct[0]),de(ct[1]),de(ct[2])}function Gt(j,dt,nt,wt){le(j),le(dt),le(wt),le(dt),le(nt),le(wt);let ct=s.length/3,Yt=y.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);de(Yt[0]),de(Yt[1]),de(Yt[3]),de(Yt[1]),de(Yt[2]),de(Yt[3])}function le(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function de(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return e0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yc[s.type]().fromJSON(s)),new i(n,t.options)}},t0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(f,1-m),new et(v,1-p)]:[new et(o,1-l),new et(h,1-u),new et(d,1-m),new et(g,1-p)]}};es=class i extends De{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,f=new et,d=new I,m=new I,v=new I,g=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let y=0;y<=e;y++){let A=n+y*h*s,b=Math.sin(A),T=Math.cos(A);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*b,u.y=t[_].y,u.z=t[_].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=_/(t.length-1),o.push(f.x,f.y);let x=l[3*_+0]*b,w=l[3*_+1],U=l[3*_+0]*T;c.push(x,w,U)}}for(let y=0;y<e;y++)for(let A=0;A<t.length-1;A++){let b=A+y*t.length,T=b,_=b+t.length,x=b+t.length+1,w=b+1;r.push(T,_,w),r.push(x,w,_)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},_n=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let y=p*f-a;for(let A=0;A<c;A++){let b=A*u-r;m.push(b,-y,0),v.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let A=y+c*p,b=y+c*(p+1),T=y+1+c*(p+1),_=y+1+c*p;d.push(A,b,_),d.push(b,T,_)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ni=class i extends De{constructor(t=new Ce([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;$n.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let y=m[g];$n.isClockWise(y)===!0&&(m[g]=y.reverse())}let v=$n.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let y=m[g];d=d.concat(y)}for(let g=0,p=d.length;g<p;g++){let y=d[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,p=v.length;g<p;g++){let y=v[g],A=y[0]+u,b=y[1]+u,T=y[2]+u;n.push(A,b,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return n0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};_i=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let y=[],A=p/n,b=a+A*o,T=t*Math.cos(b),_=Math.sqrt(t*t-T*T),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let U=w/e,C=s+U*r;u.x=-_*Math.cos(C),u.y=T,u.z=_*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(U+x,1-A),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let A=h[p][y+1],b=h[p][y],T=h[p+1][y],_=h[p+1][y+1];(p!==0||a>0)&&d.push(A,b,_),(p!==n-1||l<Math.PI)&&d.push(b,T,_)}this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(v,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ea=class i extends De{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new I,d=new I,m=new I;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let p=0;p<=s;p++){let y=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let p=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,A=(s+1)*(v-1)+g,b=(s+1)*v+g;l.push(p,y,b),l.push(y,A,b)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};mf={clone:fs,merge:un},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},er=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vi=class extends zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pa,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Io=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gc,endingEnd:gc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xc:r=t,o=2*e-n;break;case _c:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xc:a=t,l=2*n-e;break;case _c:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,A=(-1-d)*g+(1.5+d)*v+.5*m,b=d*g-d*v;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[c+T]+A*a[l+T]+b*a[u+T];return r}},No=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Uo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],g=a[l+m],p=d*f+m*2,y=u[p],A=u[p+1],b=t*f+m*2,T=h[b],_=h[b+1],x=o0(n,e,y,T,s);r[m]=gf(x,v,A,_,g)}return r}};An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case oo:e=this.InterpolantFactoryMethodSmooth;break;case mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=vo;Fi=class extends An{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;Oo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";Bo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";zo=class extends Ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;Oi=class extends An{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Pr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;ko=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="vector";co={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Su(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Su(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};Vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Vo,nr=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ds=new WeakMap,Go=class extends nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=co.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ds.get(a);u===void 0&&(u=[],Ds.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=ks("img");function l(){h(),e&&e(this);let u=Ds.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ds.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),co.remove(`image:${t}`);let f=Ds.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ds.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),co.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},ns=class extends nr{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},is=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pc=new Se,bu=new I,Tu=new I,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},so=new I,ro=new gn,Zn=new I,ss=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(so,ro,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(so,ro,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ro,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new I,wu=new et,Au=new et,an=class extends ss{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Au),e.subVectors(Au,wu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tc=class extends ia{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},rs=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sa=class extends ss{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends ia{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yi=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ns=-90,Us=1,sr=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new an(Ns,Us,t,e);r.layers=this.layers,this.add(r);let a=new an(Ns,Us,t,e);a.layers=this.layers,this.add(a);let o=new an(Ns,Us,t,e);o.layers=this.layers,this.add(o);let l=new an(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new an(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ho=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},sh="\\[\\]\\.:\\/",l0=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",c0="[^"+sh.replace("\\.","")+"]",h0=/((?:WC+[\/:])*)/.source.replace("WC",rh),u0=/(WCOD+)?/.source.replace("WCOD",c0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),p0=new RegExp("^"+h0+u0+f0+d0+"$"),m0=["material","materials","bones","map"],ao=["__proto__","constructor","prototype"],Ac=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l0,"")}static parseTrackName(t){let e=p0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);m0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ao.includes(n)||ao.includes(e.objectIndex)||ao.includes(s)||ao.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Ac;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ay=new Float32Array(1),Eu=new Se,ra=class{constructor(t,e,n=0,s=1/0){this.ray=new Zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(Ru),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,n,e);return n.sort(Ru),n}};Rc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Nl(i,t,e){return new va(i,{minFilter:hs,generateMipmaps:t,type:Vn,colorSpace:Ir,depthBuffer:e})}function ur(i,t,e){return new hn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:xn,blending:Mi,depthTest:!1,depthWrite:!1})}function _f(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vf(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function tx(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function nx(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let x=_.mapping;(x===Si||x===zi||x===aa||x===oa)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(T):_=t.get(_)}return _}function g(T){let _=T.background,x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==_||x.version!==_.pmremVersion||x.blurriness!==w){let U=_.image;if(!(U&&(_.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;m===null&&(m=new hh(i)),x.renderTarget=m.fromTexture(_,w,x.renderTarget),x.texture!==_&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),_.addEventListener("dispose",x.onTextureDispose),x.texture=_),x.version=_.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(T){let _=!1,x=v(T);x===null?A(a,o):x&&x.isColor&&(A(x,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,_){let x=v(_);x&&x.isCubeTexture?(c===void 0&&(c=new we(new ei(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:fs(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ee,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new we(new _n(2,2),new hn({name:"BackgroundMaterial",uniforms:fs(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function A(T,_){T.getRGB(Il,ih(i)),e.buffers.color.setClear(Il.r,Il.g,Il.b,_,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,A(a,o)},render:p,addToRenderList:y,dispose:b}}function ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(O,B,D,z,H){let Z=!1,L=u(O,z,D,B);r!==L&&(r=L,c(r.object)),Z=d(O,z,D,H),Z&&m(O,z,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(O,B,D,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,B,D,z){let H=z.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let L=O.isInstancedMesh===!0?O.id:0,Q=Z[L];Q===void 0&&(Q={},Z[L]=Q);let X=Q[D.id];X===void 0&&(X={},Q[D.id]=X);let tt=X[H];return tt===void 0&&(tt=f(l()),X[H]=tt),tt}function f(O){let B=[],D=[],z=[];for(let H=0;H<e;H++)B[H]=0,D[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:z,object:O,attributes:{},index:null}}function d(O,B,D,z){let H=r.attributes,Z=B.attributes,L=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=H[X],Ct=Z[X];if(Ct===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Ct=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Ct=O.instanceColor)),pt===void 0||pt.attribute!==Ct||Ct&&pt.data!==Ct.data)return!0;L++}return r.attributesNum!==L||r.index!==z}function m(O,B,D,z){let H={},Z=B.attributes,L=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=Z[X];pt===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(pt=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(pt=O.instanceColor));let Ct={};Ct.attribute=pt,pt&&pt.data&&(Ct.data=pt.data),H[X]=Ct,L++}r.attributes=H,r.attributesNum=L,r.index=z}function v(){let O=r.newAttributes;for(let B=0,D=O.length;B<D;B++)O[B]=0}function g(O){p(O,0)}function p(O,B){let D=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;D[O]=1,z[O]===0&&(i.enableVertexAttribArray(O),z[O]=1),H[O]!==B&&(i.vertexAttribDivisor(O,B),H[O]=B)}function y(){let O=r.newAttributes,B=r.enabledAttributes;for(let D=0,z=B.length;D<z;D++)B[D]!==O[D]&&(i.disableVertexAttribArray(D),B[D]=0)}function A(O,B,D,z,H,Z,L){L===!0?i.vertexAttribIPointer(O,B,D,H,Z):i.vertexAttribPointer(O,B,D,z,H,Z)}function b(O,B,D,z){v();let H=z.attributes,Z=D.getAttributes(),L=B.defaultAttributeValues;for(let Q in Z){let X=Z[Q];if(X.location>=0){let tt=H[Q];if(tt===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),tt!==void 0){let pt=tt.normalized,Ct=tt.itemSize,Xt=t.get(tt);if(Xt===void 0)continue;let Y=Xt.buffer,bt=Xt.type,Pt=Xt.bytesPerElement,Ot=bt===i.INT||bt===i.UNSIGNED_INT||tt.gpuType===Yo;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,zt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Re=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let Gt=0;Gt<X.locationSize;Gt++)p(X.location+Gt,Mt.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Gt=0;Gt<X.locationSize;Gt++)g(X.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Gt=0;Gt<X.locationSize;Gt++)A(X.location+Gt,Ct/X.locationSize,bt,pt,zt*Pt,(Re+Ct/X.locationSize*Gt)*Pt,Ot)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<X.locationSize;Mt++)p(X.location+Mt,tt.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<X.locationSize;Mt++)g(X.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Mt=0;Mt<X.locationSize;Mt++)A(X.location+Mt,Ct/X.locationSize,bt,pt,Ct*Pt,Ct/X.locationSize*Mt*Pt,Ot)}}else if(L!==void 0){let pt=L[Q];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(X.location,pt);break;case 3:i.vertexAttrib3fv(X.location,pt);break;case 4:i.vertexAttrib4fv(X.location,pt);break;default:i.vertexAttrib1fv(X.location,pt)}}}}y()}function T(){U();for(let O in n){let B=n[O];for(let D in B){let z=B[D];for(let H in z){let Z=z[H];for(let L in Z)h(Z[L].object),delete Z[L];delete z[H]}}delete n[O]}}function _(O){if(n[O.id]===void 0)return;let B=n[O.id];for(let D in B){let z=B[D];for(let H in z){let Z=z[H];for(let L in Z)h(Z[L].object),delete Z[L];delete z[H]}}delete n[O.id]}function x(O){for(let B in n){let D=n[B];for(let z in D){let H=D[z];if(H[O.id]===void 0)continue;let Z=H[O.id];for(let L in Z)h(Z[L].object),delete Z[L];delete H[O.id]}}}function w(O){for(let B in n){let D=n[B],z=O.isInstancedMesh===!0?O.id:0,H=D[z];if(H!==void 0){for(let Z in H){let L=H[Z];for(let Q in L)h(L[Q].object),delete L[Q];delete H[Z]}delete D[z],Object.keys(D).length===0&&delete n[B]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function sx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Rn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:b,maxSamples:T,samples:_}}function ax(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,A=y*4,b=p.clippingState||null;l.value=b,b=h(m,f,A,d);for(let T=0;T!==A;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,m!==!0||g===null){let p=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,b=d;A!==v;++A,b+=4)a.copy(u[A]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function fx(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function dx(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function px(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===aa||d===oa)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new va(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===aa||d===oa,v=d===Si||d===zi;if(m||v){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ul(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===aa?f.mapping=Si:d===oa&&(f.mapping=zi),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,A=g.count>=65535?Or:Fr,b=new A(Math.ceil(y/3)*6,1),T=b.array;if(v!==null){let x=v.array;p=v.version;for(let w=0,U=0;w<y;w+=3){let C=x[w+0],O=x[w+1],B=x[w+2];T[U++]=C,T[U++]=O,T[U++]=O,T[U++]=B,T[U++]=B,T[U++]=C}}else{p=g.version;for(let x=0,w=0;x<y;x+=3){let U=x+0,C=x+1,O=x+2;T[w++]=U,T[w++]=C,T[w++]=C,T[w++]=O,T[w++]=O,T[w++]=U}}b.version=p;let _=r.get(m);_&&t.remove(_),r.set(m,b)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function _x(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function vx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;d===!0&&(A=1),m===!0&&(A=2),v===!0&&(A=3);let b=o.attributes.position.count*A,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*T*4*u),x=new Nr(_,b,T,u);x.type=Rn,x.needsUpdate=!0;let w=A*4;for(let C=0;C<u;C++){let O=g[C],B=p[C],D=y[C],z=b*T*4*C;for(let H=0;H<O.count;H++){let Z=H*w;d===!0&&(s.fromBufferAttribute(O,H),_[z+Z+0]=s.x,_[z+Z+1]=s.y,_[z+Z+2]=s.z,_[z+Z+3]=0),m===!0&&(s.fromBufferAttribute(B,H),_[z+Z+4]=s.x,_[z+Z+5]=s.y,_[z+Z+6]=s.z,_[z+Z+7]=0),v===!0&&(s.fromBufferAttribute(D,H),_[z+Z+8]=s.x,_[z+Z+9]=s.y,_[z+Z+10]=s.z,_[z+Z+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new et(b,T)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function bx(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new De;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,u),d=new sa(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,A=[],b=!1,T=performance.now();this.setSize=function(_,x){a.setSize(_,x),o!==null&&o.setSize(_,x),l!==null&&l.setSize(_,x);for(let w=0;w<A.length;w++){let U=A[w];U.setSize&&U.setSize(_,x)}},this.setEffects=function(_){A=_,b=A.length>0&&A[0].isRenderPass===!0;let x=a.width,w=a.height;A.length>0&&o===null&&(o=new ln(x,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(x,w,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new kn(x,w),r===!0&&(c.format=ii,c.type=us)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<A.length;C++){let O=A[C];O.setSize&&O.setSize(x,w),U&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(_,x){if(g||_.toneMapping===ni&&A.length===0)return!1;if(y=x,x!==null){let w=x.width,U=x.height;(a.width!==w||a.height!==U)&&this.setSize(w,U)}return b===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=ni,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=p,g=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let U=a,C=o;for(let O=0;O<A.length;O++){let B=A[O];B.enabled!==!1&&(B.render(_,C,U,w),B.needsSwap!==!1&&(U=C,C=C===o?l:o))}if(m!==_.outputColorSpace||v!==_.toneMapping){m=_.outputColorSpace,v=_.toneMapping,u.defines={},_e.getTransfer(m)===Ee&&(u.defines.SRGB_TRANSFER="");let O=Sx[v];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=U.texture,_.setRenderTarget(y),_.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ke(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ke(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ke(e,t)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),Ke(e,n)}}function Cx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Ke(e,n)}}function Px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),Ke(e,n)}}function Ix(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ke(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ke(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ke(e,t)}}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ke(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ke(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ke(e,t)}}function Bl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bl(Wf):r=Hf,e.setTexture2D(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yf,s)}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bl(Xf):r=Zf,e.setTextureCube(t||r,s)}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qf,s)}function Hx(i){switch(i){case 5126:return Tx;case 35664:return wx;case 35665:return Ax;case 35666:return Ex;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(i,t){i.uniform1fv(this.addr,t)}function Xx(i,t){let e=fr(t,this.size,2);i.uniform2fv(this.addr,e)}function qx(i,t){let e=fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yx(i,t){let e=fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zx(i,t){let e=fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Jx(i,t){let e=fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kx(i,t){let e=fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $x(i,t){i.uniform1iv(this.addr,t)}function Qx(i,t){i.uniform2iv(this.addr,t)}function jx(i,t){i.uniform3iv(this.addr,t)}function t_(i,t){i.uniform4iv(this.addr,t)}function e_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function i_(i,t){i.uniform3uiv(this.addr,t)}function s_(i,t){i.uniform4uiv(this.addr,t)}function r_(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bl(Wf):a=Hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yf,r[a])}function o_(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bl(Xf):a=Zf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qf,r[a])}function c_(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Zx;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return Qx;case 35668:case 35672:return jx;case 35669:case 35673:return t_;case 5125:return e_;case 36294:return n_;case 36295:return i_;case 36296:return s_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return l_}}function Ef(i,t){i.seq.push(t),i.map[t.id]=t}function h_(i,t,e){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),a=lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ef(e,c===void 0?new uh(o,i,t):new fh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new dh(o),Ef(e,u)),e=u}}}function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function d_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function p_(i){_e._getMatrix(Cf,_e.workingColorSpace,i);let t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d_(i.getShaderSource(t),o)}else return r}function m_(i,t){let e=p_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function x_(i,t){let e=g_[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function __(){_e.getLuminanceCoefficients(Ll);let i=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function y_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _a(i){return i!==""}function If(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ph(i){return i.replace(S_,b_)}function b_(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ph(e)}function Df(i){return i.replace(T_,w_)}function w_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function E_(i){return A_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function C_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function I_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function L_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=E_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=C_(e),u=I_(e),f=v_(e),d=y_(r),m=s.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(v=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?se.tonemapping_pars_fragment:"",e.toneMapping!==ni?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,m_("linearToOutputTexel",e.outputColorSpace),__(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),a=ph(a),a=If(a,e),a=Lf(a,e),o=ph(o),o=If(o,e),o=Lf(o,e),a=Df(a),o=Df(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+a,A=p+g+o,b=Rf(s,s.VERTEX_SHADER,y),T=Rf(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,T),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function _(C){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(T)||"",z=O.trim(),H=B.trim(),Z=D.trim(),L=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,T);else{let X=Pf(s,b,"vertex"),tt=Pf(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+X+`
`+tt)}else z!==""?Kt("WebGLProgram: Program Info Log:",z):(H===""||Z==="")&&(Q=!1);Q&&(C.diagnostics={runnable:L,programLog:z,vertexShader:{log:H,prefix:v},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(b),s.deleteShader(T),x=new hr(s,m),w=M_(s,m)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,u_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}function N_(i){return i===ki||i===fa||i===da}function U_(i,t,e,n,s,r){let a=new Ws,o=new mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,U,C,O,B){let D=C.fog,z=O.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||H,Z),Q=f[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Kt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pt=tt!==void 0?tt.length:0,Ct=0;z.morphAttributes.position!==void 0&&(Ct=1),z.morphAttributes.normal!==void 0&&(Ct=2),z.morphAttributes.color!==void 0&&(Ct=3);let Xt,Y,bt,Pt;if(Q){let Tt=ri[Q];Xt=Tt.vertexShader,Y=Tt.fragmentShader}else{Xt=x.vertexShader,Y=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,Tt,Jt),bt=Tt.id,Pt=Jt.id}let Ot=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,Re=O.isBatchedMesh===!0,Gt=!!x.map,le=!!x.matcap,de=!!L,j=de&&L.isPMREMTexture===!0,dt=!!x.aoMap,nt=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,ct=!!x.normalMap,Yt=!!x.displacementMap,Ft=!!x.emissiveMap,re=!!x.metalnessMap,ie=!!x.roughnessMap,ye=x.anisotropy>0,N=x.clearcoat>0,Be=x.diffuseRoughness>0,he=x.dispersion>0,ne=x.retroreflectivity>0,ot=x.iridescence>0,Oe=x.sheen>0,Ht=x.transmission>0,Wt=ye&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,M=N&&!!x.clearcoatNormalMap,k=N&&!!x.clearcoatRoughnessMap,rt=Be&&!!x.diffuseRoughnessMap,$=ot&&!!x.iridescenceMap,ft=ot&&!!x.iridescenceThicknessMap,mt=Oe&&!!x.sheenColorMap,K=Oe&&!!x.sheenRoughnessMap,J=!!x.specularMap,ut=!!x.specularColorMap,Et=!!x.specularIntensityMap,P=Ht&&!!x.transmissionMap,q=Ht&&!!x.thicknessMap,it=!!x.gradientMap,at=!!x.alphaMap,gt=x.alphaTest>0,xt=!!x.alphaHash,kt=!!x.extensions,st=ni;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(st=i.toneMapping);let Zt=j?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Nt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:Y,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:Pt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Re,batchingColor:Re&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:le,envMap:de,envMapMode:de&&L.mapping,envMapPMREM:j,envMapMaxLod:j?Zt.length-1:null,envMapSize:j?Zt[0].width:null,aoMap:dt,lightMap:nt,bumpMap:wt,normalMap:ct,displacementMap:Yt,emissiveMap:Ft,normalMapObjectSpace:ct&&x.normalMapType===$u,normalMapTangentSpace:ct&&x.normalMapType===pa,packedNormalMap:ct&&x.normalMapType===pa&&N_(x.normalMap.format),metalnessMap:re,roughnessMap:ie,anisotropy:ye,anisotropyMap:Wt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Be,diffuseRoughnessMap:rt,dispersion:he,retroreflection:ne,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:ft,sheen:Oe,sheenColorMap:mt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ut,specularIntensityMap:Et,transmission:Ht,transmissionMap:P,thicknessMap:q,gradientMap:it,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:xt,combine:x.combine,mapUv:Gt&&d(x.map.channel),aoMapUv:dt&&d(x.aoMap.channel),lightMapUv:nt&&d(x.lightMap.channel),bumpMapUv:wt&&d(x.bumpMap.channel),normalMapUv:ct&&d(x.normalMap.channel),displacementMapUv:Yt&&d(x.displacementMap.channel),emissiveMapUv:Ft&&d(x.emissiveMap.channel),metalnessMapUv:re&&d(x.metalnessMap.channel),roughnessMapUv:ie&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ut&&d(x.specularColorMap.channel),specularIntensityMapUv:Et&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ct||ye),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Gt||at),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&ct===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(w,x),p(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=f[x.type],U;if(w){let C=ri[w];U=mf.clone(C.uniforms)}else U=x.uniforms;return U}function A(x,w){let U=h.get(w);return U!==void 0?++U.usedTimes:(U=new L_(i,w,x,s),c.push(U),h.set(w,U)),U}function b(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function _(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:_}}function F_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ff(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,g,p){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=m,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=g,y.group=p),t++,y}function l(f,d,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let A=o(f,d,m,v,g,p);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(f,d,m,v,g,p){let y=o(f,d,m,v,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||O_),n.length>1&&n.sort(d||Uf),s.length>1&&s.sort(d||Uf)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function B_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ff,i.set(n,[a])):s>=r.length?(a=new Ff,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Bt};break;case"SpotLight":e={position:new I,direction:new I,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function G_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H_(i){let t=new z_,e=k_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Se,a=new Se;function o(c){let h=0,u=0,f=0,d=0,m=0,v=0,g=0,p=0,y=0,A=0,b=0,T=0,_=0,x=0,w=0,U=0;c.sort(G_);for(let O=0,B=c.length;O<B;O++){let D=c[O],z=D.color,H=D.intensity,Z=D.distance,L=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ki?L=D.shadow.map.texture:L=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*H,u+=z.g*H,f+=z.b*H;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=L;let pt=X.getViewportCount();for(let Ct=0;Ct<pt;Ct++)n.sunShadowMatrix[v+Ct]=X.getMatrix(Ct),n.sunShadowCascade[v+Ct]=X._cascadeData[Ct];v+=pt,m++}n.sun[d]=Q,d++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=Q,g++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(z).multiplyScalar(H),Q.distance=Z,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[y]=Q;let X=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[y]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=L,x++}y++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(z).multiplyScalar(H),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=Q,A++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[p]=tt,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=D.shadow.matrix,_++}n.point[p]=Q,p++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(H),Q.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[b]=Q,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==T||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=A,n.point.length=p,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,C.sunLength=d,C.directionalLength=g,C.pointLength=p,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=T,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=w,n.version=V_++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,g=0,p=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let b=c[y];if(b.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),u++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(b.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new H_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function W_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function J_(i,t,e){let n=new Di,s=new et,r=new et,a=new Le,o=new Io,l=new Lo,c={},h=e.maxTextureSize,u={[Bi]:xn,[xn]:Bi,[vn]:vn},f=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new De;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let p=this.type;this.render=function(_,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Iu&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Mi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=p!==this.type;D&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(H=>H.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,H=_.length;z<H;z++){let Z=_[z],L=Z.shadow;if(L===void 0){Kt("WebGLShadowMap:",Z,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Q=L.getFrameExtents();s.multiply(Q),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,L.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=X,L.map===null||D===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===rr){if(Z.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ln(s.x,s.y,{format:ki,type:Vn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),L.map.texture.name=Z.name+".shadowMap",L.map.depthTexture=new kn(s.x,s.y,Rn),L.map.depthTexture.name=Z.name+".shadowMapDepth",L.map.depthTexture.format=Qn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ve,L.map.depthTexture.magFilter=Ve}else Z.isPointLight?(L.map=new va(s.x),L.map.depthTexture=new Xr(s.x,En)):(L.map=new ln(s.x,s.y),L.map.depthTexture=new kn(s.x,s.y,En)),L.map.depthTexture.name=Z.name+".shadowMap",L.map.depthTexture.format=Qn,this.type===as?(L.map.depthTexture.compareFunction=X?Jc:Zc,L.map.depthTexture.minFilter=mn,L.map.depthTexture.magFilter=mn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Ve,L.map.depthTexture.magFilter=Ve);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let tt=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();Z.isPointLight!==!0&&L.updateMatrices(Z,w);let pt=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:w.layers;for(let Ct=0;Ct<tt;Ct++){let Xt=L.getCamera(Ct);if(Z.isPointLight){let Y=L.camera,bt=L.matrix,Pt=Z.distance||Y.far;Pt!==Y.far&&(Y.far=Pt,Y.updateProjectionMatrix()),xa.setFromMatrixPosition(Z.matrixWorld),Y.position.copy(xa),ch.copy(Y.position),ch.add(Y_[Ct]),Y.up.copy(Z_[Ct]),Y.lookAt(ch),Y.updateMatrixWorld(),bt.makeTranslation(-xa.x,-xa.y,-xa.z),Bf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Bf,Y.coordinateSystem,Y.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(L.map),i.clear());let Y=L.getViewport(Ct);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}n=L.getFrustum(Ct),b(x,w,Xt,Z,pt,this.type)}L.isPointLightShadow!==!0&&this.type===rr&&y(L,w),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(U,C,O)};function y(_,x){let w=t.update(v);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null?_.mapPass=new ln(s.x,s.y,{format:ki,type:Vn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),f.uniforms.shadow_pass.value=_.map.depthTexture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function A(_,x,w,U){let C=null,O=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(O!==void 0)C=O;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,D=x.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let H=z[D];H===void 0&&(H=C.clone(),z[D]=H,x.addEventListener("dispose",T)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,U===rr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=w}return C}function b(_,x,w,U,C,O){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&O===rr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let z=t.update(_),H=_.material;if(Array.isArray(H)){let Z=z.groups;for(let L=0,Q=Z.length;L<Q;L++){let X=Z[L],tt=H[X.materialIndex];if(tt&&tt.visible){let pt=A(_,tt,U,O);_.onBeforeShadow(i,_,x,w,z,pt,X),i.renderBufferDirect(w,null,z,pt,_,X),_.onAfterShadow(i,_,x,w,z,pt,X)}}}else if(H.visible){let Z=A(_,H,U,O);_.onBeforeShadow(i,_,x,w,z,Z,null),i.renderBufferDirect(w,null,z,Z,_,null),_.onAfterShadow(i,_,x,w,z,Z,null)}}let D=_.children;for(let z=0,H=D.length;z<H;z++)b(D[z],x,w,U,C,O)}function T(_){_.target.removeEventListener("dispose",T);for(let w in c){let U=c[w],C=_.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function K_(i,t){function e(){let P=!1,q=new Le,it=null,at=new Le(0,0,0,0);return{setMask:function(gt){it!==gt&&!P&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){P=gt},setClear:function(gt,xt,kt,st,Zt){Zt===!0&&(gt*=st,xt*=st,kt*=st),q.set(gt,xt,kt,st),at.equals(q)===!1&&(i.clearColor(gt,xt,kt,st),at.copy(q))},reset:function(){P=!1,it=null,at.set(-1,0,0,0)}}}function n(){let P=!1,q=!1,it=null,at=null,gt=null;return{setReversed:function(xt){if(q!==xt){let kt=t.get("EXT_clip_control");xt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=xt;let st=gt;gt=null,this.setClear(st)}},getReversed:function(){return q},setTest:function(xt){xt?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!P&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(q&&(xt=lf[xt]),at!==xt){switch(xt){case ho:i.depthFunc(i.NEVER);break;case Os:i.depthFunc(i.ALWAYS);break;case uo:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=xt}},setLocked:function(xt){P=xt},setClear:function(xt){gt!==xt&&(gt=xt,q&&(xt=1-xt),i.clearDepth(xt))},reset:function(){P=!1,it=null,at=null,gt=null,q=!1}}}function s(){let P=!1,q=null,it=null,at=null,gt=null,xt=null,kt=null,st=null,Zt=null;return{setTest:function(Nt){P||(Nt?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(Nt){q!==Nt&&!P&&(i.stencilMask(Nt),q=Nt)},setFunc:function(Nt,Tt,Jt){(it!==Nt||at!==Tt||gt!==Jt)&&(i.stencilFunc(Nt,Tt,Jt),it=Nt,at=Tt,gt=Jt)},setOp:function(Nt,Tt,Jt){(xt!==Nt||kt!==Tt||st!==Jt)&&(i.stencilOp(Nt,Tt,Jt),xt=Nt,kt=Tt,st=Jt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Zt!==Nt&&(i.clearStencil(Nt),Zt=Nt)},reset:function(){P=!1,q=null,it=null,at=null,gt=null,xt=null,kt=null,st=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,g=!1,p=null,y=null,A=null,b=null,T=null,_=null,x=null,w=new Bt(0,0,0),U=0,C=!1,O=null,B=null,D=null,z=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),L=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),L=Q>=2);let tt=null,pt={},Ct=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),Y=new Le().fromArray(Ct),bt=new Le().fromArray(Xt);function Pt(P,q,it,at){let gt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(P,xt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<it;kt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(q+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return xt}let Ot={};Ot[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Bs),ct(!1),Yt(Cc),Mt(i.CULL_FACE),nt(Mi);function Mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function zt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Re(P,q){return P===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===q&&f[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),f[i.DRAW_FRAMEBUFFER]=q,f[i.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(i.bindFramebuffer(P,q),f[P]=q,!0)}function Gt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),f[P]||null}function le(P,q){let it=m,at=!1;if(P){it=d.get(q),it===void 0&&(it=[],d.set(q,it));let gt=P.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,kt=gt.length;xt<kt;xt++)it[xt]=i.COLOR_ATTACHMENT0+xt;it.length=gt.length,at=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,at=!0);at&&i.drawBuffers(it)}function de(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let j={[os]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};j[Nu]=i.MIN,j[Uu]=i.MAX;let dt={[Wo]:i.ZERO,[ls]:i.ONE,[Fu]:i.SRC_COLOR,[cs]:i.SRC_ALPHA,[Gu]:i.SRC_ALPHA_SATURATE,[ku]:i.DST_COLOR,[Bu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[lr]:i.ONE_MINUS_SRC_ALPHA,[Vu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Wu]:i.ONE_MINUS_CONSTANT_COLOR,[Xu]:i.CONSTANT_ALPHA,[qu]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(P,q,it,at,gt,xt,kt,st,Zt,Nt){if(P===Mi){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),P!==or){if(P!==p||Nt!==C){if((y!==os||T!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,T=os),Nt)switch(P){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",P);break}else switch(P){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",P);break}A=null,b=null,_=null,x=null,w.set(0,0,0),U=0,p=P,C=Nt}return}gt=gt||q,xt=xt||it,kt=kt||at,(q!==y||gt!==T)&&(i.blendEquationSeparate(j[q],j[gt]),y=q,T=gt),(it!==A||at!==b||xt!==_||kt!==x)&&(i.blendFuncSeparate(dt[it],dt[at],dt[xt],dt[kt]),A=it,b=at,_=xt,x=kt),(st.equals(w)===!1||Zt!==U)&&(i.blendColor(st.r,st.g,st.b,Zt),w.copy(st),U=Zt),p=P,C=!1}function wt(P,q){P.side===vn?zt(i.CULL_FACE):Mt(i.CULL_FACE);let it=P.side===xn;q&&(it=!it),ct(it),P.blending===ar&&P.transparent===!1?nt(Mi):nt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let at=P.stencilWrite;o.setTest(at),at&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),re(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function Yt(P){P!==Cu?(Mt(i.CULL_FACE),P!==B&&(P===Cc?i.cullFace(i.BACK):P===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),B=P}function Ft(P){P!==D&&(L&&i.lineWidth(P),D=P)}function re(P,q,it){P?(Mt(i.POLYGON_OFFSET_FILL),(z!==q||H!==it)&&(z=q,H=it,a.getReversed()&&(q=-q,it=-it),i.polygonOffset(q,it))):zt(i.POLYGON_OFFSET_FILL)}function ie(P){P?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function ye(P){P===void 0&&(P=i.TEXTURE0+Z-1),tt!==P&&(i.activeTexture(P),tt=P)}function N(P,q,it){it===void 0&&(tt===null?it=i.TEXTURE0+Z-1:it=tt);let at=pt[it];at===void 0&&(at={type:void 0,texture:void 0},pt[it]=at),(at.type!==P||at.texture!==q)&&(tt!==it&&(i.activeTexture(it),tt=it),i.bindTexture(P,q||Ot[P]),at.type=P,at.texture=q)}function Be(){let P=pt[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function ot(){try{i.texSubImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function E(){try{i.texStorage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function M(){try{i.texStorage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function k(){try{i.texImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function rt(){try{i.texImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function $(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function ft(P,q){u[P]!==q&&(i.pixelStorei(P,q),u[P]=q)}function mt(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function K(P){bt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),bt.copy(P))}function J(P,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let at=it.get(P);at===void 0&&(at=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,at,at),it.set(P,at))}function ut(P,q,it){let gt=c.get(q).get(P);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},f={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,y=null,A=null,b=null,T=null,_=null,x=null,w=new Bt(0,0,0),U=0,C=!1,O=null,B=null,D=null,z=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:zt,bindFramebuffer:Re,getBoundFramebuffer:Gt,drawBuffers:le,useProgram:de,setBlending:nt,setMaterial:wt,setFlipSided:ct,setCullFace:Yt,setLineWidth:Ft,setPolygonOffset:re,setScissorTest:ie,activeTexture:ye,bindTexture:N,unbindTexture:Be,compressedTexImage2D:he,compressedTexImage3D:ne,texImage2D:k,texImage3D:rt,pixelStorei:ft,getParameter:$,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:E,texStorage3D:M,texSubImage2D:ot,texSubImage3D:Oe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Wt,scissor:mt,viewport:K,reset:Et}}function $_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(E=>m.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,M){return g?new OffscreenCanvas(E,M):ks("canvas")}function y(E,M,k){let rt=1,$=Wt(E);if(($.width>k||$.height>k)&&(rt=k/Math.max($.width,$.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ft=Math.floor(rt*$.width),mt=Math.floor(rt*$.height);f===void 0&&(f=p(ft,mt));let K=M?p(ft,mt):f;return K.width=ft,K.height=mt,K.getContext("2d").drawImage(E,0,0,ft,mt),Kt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ft+"x"+mt+")."),K}else return"data"in E&&Kt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function A(E){return E.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(E,M,k,rt,$,ft=!1){if(E!==null){if(i[E]!==void 0)return i[E];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let mt;rt&&(mt=t.get("EXT_texture_norm16"),mt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(k===i.FLOAT&&(K=i.R32F),k===i.HALF_FLOAT&&(K=i.R16F),k===i.UNSIGNED_BYTE&&(K=i.R8),k===i.UNSIGNED_SHORT&&mt&&(K=mt.R16_EXT),k===i.SHORT&&mt&&(K=mt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.R8UI),k===i.UNSIGNED_SHORT&&(K=i.R16UI),k===i.UNSIGNED_INT&&(K=i.R32UI),k===i.BYTE&&(K=i.R8I),k===i.SHORT&&(K=i.R16I),k===i.INT&&(K=i.R32I)),M===i.RG&&(k===i.FLOAT&&(K=i.RG32F),k===i.HALF_FLOAT&&(K=i.RG16F),k===i.UNSIGNED_BYTE&&(K=i.RG8),k===i.UNSIGNED_SHORT&&mt&&(K=mt.RG16_EXT),k===i.SHORT&&mt&&(K=mt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RG8UI),k===i.UNSIGNED_SHORT&&(K=i.RG16UI),k===i.UNSIGNED_INT&&(K=i.RG32UI),k===i.BYTE&&(K=i.RG8I),k===i.SHORT&&(K=i.RG16I),k===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGB8UI),k===i.UNSIGNED_SHORT&&(K=i.RGB16UI),k===i.UNSIGNED_INT&&(K=i.RGB32UI),k===i.BYTE&&(K=i.RGB8I),k===i.SHORT&&(K=i.RGB16I),k===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),k===i.UNSIGNED_INT&&(K=i.RGBA32UI),k===i.BYTE&&(K=i.RGBA8I),k===i.SHORT&&(K=i.RGBA16I),k===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&mt&&(K=mt.RGB16_EXT),k===i.SHORT&&mt&&(K=mt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let J=ft?Lr:_e.getTransfer($);k===i.FLOAT&&(K=i.RGBA32F),k===i.HALF_FLOAT&&(K=i.RGBA16F),k===i.UNSIGNED_BYTE&&(K=J===Ee?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&mt&&(K=mt.RGBA16_EXT),k===i.SHORT&&mt&&(K=mt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(E,M){let k;return E?M===null||M===En||M===us?k=i.DEPTH24_STENCIL8:M===Rn?k=i.DEPTH32F_STENCIL8:M===cr&&(k=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===En||M===us?k=i.DEPTH_COMPONENT24:M===Rn?k=i.DEPTH_COMPONENT32F:M===cr&&(k=i.DEPTH_COMPONENT16),k}function w(E,M){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ve&&E.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function U(E){let M=new WeakRef(E);n.get(E).__ref=M,m.add(M),v.register(E,M,M)}function C(E){let M=n.get(E).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function O(E){D(E.target)}function B(E){z(E.target)}function D(E){E.removeEventListener("dispose",O),C(E),Z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",B),C(E),Q(E)}function H(){for(let E of m){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):D(M))}m.clear(),u.clear()}function Z(E){let M=n.get(E);if(M.__webglInit===void 0)return;let k=E.source,rt=d.get(k);if(rt){let $=rt[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&L(E),Object.keys(rt).length===0&&d.delete(k)}n.remove(E)}function L(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let k=E.source,rt=d.get(k);delete rt[M.__cacheKey],a.memory.textures--}function Q(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E&&D(k),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ft=0;ft<M.__webglFramebuffer[$].length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[$][ft]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=E.textures;for(let $=0,ft=rt.length;$<ft;$++){let mt=n.get(rt[$]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(rt[$])}n.remove(E)}let X=0;function tt(){X=0}function pt(){return X}function Ct(E){X=E}function Xt(){let E=X;return E>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function Y(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function bt(E,M){let k=n.get(E);if(E.isVideoTexture&&Oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let rt=E.image;if(rt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(k,E,M);return}}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function Pt(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){nt(k,E,M);return}else E.isExternalTexture&&(k.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Ot(E,M){let k=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){nt(k,E,M);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function Mt(E,M){let k=n.get(E);if(E.version>0&&k.__version!==E.version){wt(k,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}let zt={[xo]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Re={[Ve]:i.NEAREST,[qo]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ju]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Gt={[ju]:i.NEVER,[Kc]:i.ALWAYS,[tf]:i.LESS,[Zc]:i.LEQUAL,[ef]:i.EQUAL,[Jc]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function le(E,M){let k=M.magFilter,rt=M.minFilter;if(M.type===Rn&&M.format!==Qn&&M.format!==ii&&t.has("OES_texture_float_linear")===!1&&((k!==Ve||rt!==Ve&&rt!==qo)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ve,rt=rt!==Ve&&rt!==mn&&M.mipmaps.length>0?qo:Ve),i.texParameteri(E,i.TEXTURE_WRAP_S,zt[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,zt[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,zt[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Re[k]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Re[rt]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==Vc&&M.minFilter!==hs||M.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function de(E,M){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",O),U(M));let rt=M.source,$=d.get(rt);$===void 0&&($={},d.set(rt,$));let ft=Y(M);if(ft!==E.__cacheKey){$[ft]===void 0&&($[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),$[ft].usedTimes++;let mt=$[E.__cacheKey];mt!==void 0&&($[E.__cacheKey].usedTimes--,mt.usedTimes===0&&L(M)),E.__cacheKey=ft,E.__webglTexture=$[ft].texture}return k}function j(E,M,k){return Math.floor(Math.floor(E/k)/M)}function dt(E,M,k,rt){let ft=E.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,rt,M.data);else{ft.sort((Et,P)=>Et.start-P.start);let mt=0;for(let Et=1;Et<ft.length;Et++){let P=ft[mt],q=ft[Et],it=P.start+P.count,at=j(q.start,M.width,4),gt=j(P.start,M.width,4);q.start<=it+1&&at===gt&&j(q.start+q.count-1,M.width,4)===at?P.count=Math.max(P.count,q.start+q.count-P.start):(++mt,ft[mt]=q)}ft.length=mt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Et=0,P=ft.length;Et<P;Et++){let q=ft[Et],it=Math.floor(q.start/4),at=Math.ceil(q.count/4),gt=it%M.width,xt=Math.floor(it/M.width),kt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(i.TEXTURE_2D,0,gt,xt,kt,st,k,rt,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function nt(E,M,k){let rt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=i.TEXTURE_3D);let $=de(E,M),ft=M.source;e.bindTexture(rt,E.__webglTexture,i.TEXTURE0+k);let mt=n.get(ft);if(ft.version!==mt.__version||$===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let st=_e.getPrimaries(_e.workingColorSpace),Zt=M.colorSpace===bi?null:_e.getPrimaries(M.colorSpace),Nt=M.colorSpace===bi||st===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=y(M.image,!1,s.maxTextureSize);J=Ht(M,J);let ut=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),P=_(M.internalFormat,ut,Et,M.normalized,M.colorSpace,M.isVideoTexture);le(rt,M);let q,it=M.mipmaps,at=M.isVideoTexture!==!0,gt=mt.__version===void 0||$===!0,xt=ft.dataReady,kt=w(M,J);if(M.isDepthTexture)P=x(M.format===ii,M.type),gt&&(at?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ut,Et,null));else if(M.isDataTexture)if(it.length>0){at&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,P,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,Et,q.data):e.texImage2D(i.TEXTURE_2D,st,P,q.width,q.height,0,ut,Et,q.data);M.generateMipmaps=!1}else at?(gt&&e.texStorage2D(i.TEXTURE_2D,kt,P,J.width,J.height),xt&&dt(M,J,ut,Et)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ut,Et,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){at&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,P,it[0].width,it[0].height,J.depth);for(let st=0,Zt=it.length;st<Zt;st++)if(q=it[st],M.format!==Gn)if(ut!==null)if(at){if(xt)if(M.layerUpdates.size>0){let Nt=ah(q.width,q.height,M.format,M.type);for(let Tt of M.layerUpdates){let Jt=q.data.subarray(Tt*Nt/q.data.BYTES_PER_ELEMENT,(Tt+1)*Nt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Tt,q.width,q.height,1,ut,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ut,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,P,q.width,q.height,J.depth,0,q.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,q.width,q.height,J.depth,ut,Et,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,P,q.width,q.height,J.depth,0,ut,Et,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{at&&gt&&e.texStorage2D(i.TEXTURE_2D,kt,P,it[0].width,it[0].height);for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],M.format!==Gn?ut!==null?at?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,q.data):e.compressedTexImage2D(i.TEXTURE_2D,st,P,q.width,q.height,0,q.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,q.width,q.height,ut,Et,q.data):e.texImage2D(i.TEXTURE_2D,st,P,q.width,q.height,0,ut,Et,q.data)}else if(M.isDataArrayTexture)if(at){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,P,J.width,J.height,J.depth),xt)if(M.layerUpdates.size>0){let st=ah(J.width,J.height,M.format,M.type);for(let Zt of M.layerUpdates){let Nt=J.data.subarray(Zt*st/J.data.BYTES_PER_ELEMENT,(Zt+1)*st/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,J.width,J.height,1,ut,Et,Nt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ut,Et,J.data);else if(M.isData3DTexture)at?(gt&&e.texStorage3D(i.TEXTURE_3D,kt,P,J.width,J.height,J.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ut,Et,J.data);else if(M.isFramebufferTexture){if(gt)if(at)e.texStorage2D(i.TEXTURE_2D,kt,P,J.width,J.height);else{let st=J.width,Zt=J.height;for(let Nt=0;Nt<kt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,st,Zt,0,ut,Et,null),st>>=1,Zt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let st=i.canvas;if(st.getAttribute("content")!=="drawable"&&st.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==st){st.appendChild(J),u.add(M),st.onpaint=Jt=>{let ze=Jt.changedElements;for(let Mn of u)ze.includes(Mn.image)&&(Mn.needsUpdate=!0)},st.requestPaint();return}let Zt;try{Zt=st.getElementImageDefaultSize(J)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;st.requestPaint();return}let Nt=Math.ceil(Zt.width),Tt=Math.ceil(Zt.height);if(Nt===0||Tt===0)return;(gt||E.__width!==Nt||E.__height!==Tt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,Tt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Nt,E.__height=Tt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Nt,height:Tt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&gt){let st=Wt(it[0]);e.texStorage2D(i.TEXTURE_2D,kt,P,st.width,st.height)}for(let st=0,Zt=it.length;st<Zt;st++)q=it[st],at?xt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,Et,q):e.texImage2D(i.TEXTURE_2D,st,P,ut,Et,q);M.generateMipmaps=!1}else if(at){if(gt){let st=Wt(J);e.texStorage2D(i.TEXTURE_2D,kt,P,st.width,st.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,P,ut,Et,J);A(M)&&M.mipmapsAutoUpdate===!0&&b(rt),mt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function wt(E,M,k){if(M.image.length!==6)return;let rt=de(E,M),$=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let ft=n.get($);if($.version!==ft.__version||rt===!0){e.activeTexture(i.TEXTURE0+k);let mt=_e.getPrimaries(_e.workingColorSpace),K=M.colorSpace===bi?null:_e.getPrimaries(M.colorSpace),J=M.colorSpace===bi||mt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=M.isCompressedTexture||M.image[0].isCompressedTexture,Et=M.image[0]&&M.image[0].isDataTexture,P=[];for(let Tt=0;Tt<6;Tt++)!ut&&!Et?P[Tt]=y(M.image[Tt],!0,s.maxCubemapSize):P[Tt]=Et?M.image[Tt].image:M.image[Tt],P[Tt]=Ht(M,P[Tt]);let q=P[0],it=r.convert(M.format,M.colorSpace),at=r.convert(M.type),gt=_(M.internalFormat,it,at,M.normalized,M.colorSpace),xt=M.isVideoTexture!==!0,kt=ft.__version===void 0||rt===!0,st=$.dataReady,Zt=w(M,q);le(i.TEXTURE_CUBE_MAP,M);let Nt;if(M.isDepthTexture){if(gt=x(M.format===ii,M.type),kt)if(xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,q.width,q.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,q.width,q.height,0,it,at,null)}else if(ut){xt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,q.width,q.height);for(let Tt=0;Tt<6;Tt++){Nt=P[Tt].mipmaps;for(let Jt=0;Jt<Nt.length;Jt++){let ze=Nt[Jt];M.format!==Gn?it!==null?xt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt,0,0,ze.width,ze.height,it,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt,gt,ze.width,ze.height,0,ze.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt,0,0,ze.width,ze.height,it,at,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt,gt,ze.width,ze.height,0,it,at,ze.data)}}}else{if(Nt=M.mipmaps,xt&&kt){Nt.length>0&&Zt++;let Tt=Wt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,gt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Et){xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,P[Tt].width,P[Tt].height,it,at,P[Tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,P[Tt].width,P[Tt].height,0,it,at,P[Tt].data);for(let Jt=0;Jt<Nt.length;Jt++){let Mn=Nt[Jt].image[Tt].image;xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt+1,0,0,Mn.width,Mn.height,it,at,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt+1,gt,Mn.width,Mn.height,0,it,at,Mn.data)}}else{xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,it,at,P[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,gt,it,at,P[Tt]);for(let Jt=0;Jt<Nt.length;Jt++){let ze=Nt[Jt];xt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt+1,0,0,it,at,ze.image[Tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Jt+1,gt,it,at,ze.image[Tt])}}}A(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ft.__version=$.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ct(E,M,k,rt,$,ft){let mt=r.convert(k.format,k.colorSpace),K=r.convert(k.type),J=_(k.internalFormat,mt,K,k.normalized,k.colorSpace),ut=n.get(M),Et=n.get(k);if(Et.__renderTarget=M,!ut.__hasExternalTextures){let P=Math.max(1,M.width>>ft),q=Math.max(1,M.height>>ft);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ft,J,P,q,M.depth,0,mt,K,null):e.texImage2D($,ft,J,P,q,0,mt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,$,Et.__webglTexture,0,ne(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,$,Et.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(E,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let rt=M.depthTexture,$=rt&&rt.isDepthTexture?rt.type:null,ft=x(M.stencilBuffer,$),mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(M),ft,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(M),ft,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ft,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,E)}else{let rt=M.textures;for(let $=0;$<rt.length;$++){let ft=rt[$],mt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),J=_(ft.internalFormat,mt,K,ft.normalized,ft.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(M),J,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(E,M,k){let rt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(M.depthTexture);$.__renderTarget=M;let ft=rt?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||ft.width!==M.width||ft.height!==M.height)&&(ft.width=M.width,ft.height=M.height,M.depthTexture.needsUpdate=!0),rt?Mt(M.depthTexture,0):bt(M.depthTexture,0);let mt=$.__webglTexture,K=ne(M),J=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ut=M.depthTexture.format===ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qn)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,mt,0);else if(M.depthTexture.format===ii)ot(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,mt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(E){let M=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",$)};rt.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=rt}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let rt=0;rt<6;rt++)Ft(M.__webglFramebuffer[rt],E,rt);else E.texture.mipmaps.length>0?Ft(M.__webglFramebuffer[0],E,0):Ft(M.__webglFramebuffer,E,0);else if(k){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=i.createRenderbuffer(),Yt(M.__webglDepthbuffer[rt],E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ft)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Yt(M.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,M,k){let rt=n.get(E);M!==void 0&&ct(rt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&re(E)}function ye(E){let M=E.texture,k=n.get(E),rt=n.get(M);E.addEventListener("dispose",B),U(E);let $=E.textures,ft=E.isWebGLCubeRenderTarget===!0,mt=$.length>1;if(mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=M.version,a.memory.textures++),ft){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[K][J]=i.createFramebuffer()}else k.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(mt)for(let K=0,J=$.length;K<J;K++){let ut=n.get($[K]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ot(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let J=$[K];k.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let ut=r.convert(J.format,J.colorSpace),Et=r.convert(J.type),P=_(J.internalFormat,ut,Et,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=ne(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,P,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,k.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(k.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),le(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ct(k.__webglFramebuffer[K][J],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ct(k.__webglFramebuffer[K],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let K=0,J=$.length;K<J;K++){let ut=$[K],Et=n.get(ut),P=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(P=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Et.__webglTexture),le(P,ut),ct(k.__webglFramebuffer,E,ut,i.COLOR_ATTACHMENT0+K,P,0),A(ut)&&b(P)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),le(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ct(k.__webglFramebuffer[J],E,M,i.COLOR_ATTACHMENT0,K,J);else ct(k.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,K,0);A(M)?b(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&re(E)}function N(E){let M=E.textures;for(let k=0,rt=M.length;k<rt;k++){let $=M[k];if(A($)&&$.mipmapsAutoUpdate===!0){let ft=T(E),mt=n.get($).__webglTexture;e.bindTexture(ft,mt),b(ft),e.unbindTexture()}}}let Be=[];function he(E){if(E.samples>0){if(ot(E)===!1){let M=E.textures,k=E.width,rt=E.height,$=i.COLOR_BUFFER_BIT,ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(E),K=M.length>1;if(K)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let Et=n.get(M[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,k,rt,0,0,k,rt,$,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Be.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let Et=n.get(M[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ne(E){return Math.min(s.maxSamples,E.samples)}function ot(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Ht(E,M){let k=E.colorSpace,rt=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==Ir&&k!==bi&&(_e.getTransfer(k)===Ee?(rt!==Gn||$!==yn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",k)),M}function Wt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=Ct,this.setTexture2D=bt,this.setTexture2DArray=Pt,this.setTexture3D=Ot,this.setTextureCube=Mt,this.rebindTextures=ie,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ot,this.dispose=H}function Q_(i,t){function e(n,s=bi){let r,a=_e.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Yo)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===qc)return i.ALPHA;if(n===Yc)return i.RGB;if(n===Gn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ii)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===$o)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===jo)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al||n===ol||n===ll||n===fa||n===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fa)return r.COMPRESSED_RG11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tl||n===wl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Rl||n===da||n===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function nv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ih(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,y,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===xn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===xn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,b=y.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,t,e,n){let s={},r={};function a(y,A){let b=A.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,A){let b=s[y.id];b===void 0&&(m(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let T=A.program;n.updateUBOMapping(y,T);let _=t.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let A=i.createBuffer(),b=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],b=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,x=b.length;_<x;_++){let w=b[_];if(Array.isArray(w))for(let U=0,C=w.length;U<C;U++)h(w[U],_,U,T);else h(w,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,b,T){if(f(y,A,b,T)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let U=0;U<x.length;U++){let C=x[U],O=v(C,!0);u(C,y.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function u(y,A,b){typeof y=="number"||typeof y=="boolean"?A[b]=y:y.isMatrix3?(A[b]=y.elements[0],A[b+1]=y.elements[1],A[b+2]=y.elements[2],A[b+3]=0,A[b+4]=y.elements[3],A[b+5]=y.elements[4],A[b+6]=y.elements[5],A[b+7]=0,A[b+8]=y.elements[6],A[b+9]=y.elements[7],A[b+10]=y.elements[8],A[b+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-b),b):y.toArray(A,b)}function f(y,A,b,T){let _=y.value,x=A+"_"+b;if(Array.isArray(_)){T[x]===void 0&&(T[x]=[]);let w=T[x],U=!1;for(let C=0;C<_.length;C++)d(_[C],w,C)===!0&&(U=!0);return U}return d(_,T,x)}function d(y,A,b){if(A[b]===void 0)return typeof y=="number"||typeof y=="boolean"?A[b]=y:ArrayBuffer.isView(y)?A[b]=y.slice():A[b]=y.clone(),!0;{let T=A[b];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function m(y){let A=y.uniforms,b=0,T=16;for(let x=0,w=A.length;x<w;x++){let U=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,O=U.length;C<O;C++){let B=U[C],D=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(A[x])||Array.isArray(B.value),H=b;for(let L=0,Q=D.length;L<Q;L++){let X=D[L],tt=v(X,z),pt=b%T,Ct=pt%tt.boundary,Xt=pt+Ct;b+=Ct,Xt!==0&&T-Xt<tt.storage&&(b+=T-Xt),L===0&&(H=b),b+=tt.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((b-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let _=b%T;return _>0&&(b+=T-_),y.__size=b,y.__cache={},this}function v(y,A){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let A=y.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}function rv(){return si===null&&(si=new kr(sv,16,16,ki,Vn),si.name="DFG_LUT",si.minFilter=mn,si.magFilter=mn,si.wrapS=Jn,si.wrapT=Jn,si.generateMipmaps=!1,si.needsUpdate=!0),si}var v0,y0,M0,S0,b0,T0,w0,A0,E0,R0,C0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,V0,G0,H0,W0,X0,q0,Y0,Z0,J0,K0,$0,Q0,j0,tm,em,nm,im,sm,rm,am,om,lm,cm,hm,um,fm,dm,pm,mm,gm,xm,_m,vm,ym,Mm,Sm,bm,Tm,wm,Am,Em,Rm,Cm,Pm,Im,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,km,Vm,Gm,Hm,Wm,Xm,qm,Ym,Zm,Jm,Km,$m,Qm,jm,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,Tg,wg,Ag,Eg,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Vg,Gg,Hg,Wg,Xg,qg,Yg,Zg,Jg,Kg,$g,se,va,Dl,Qg,yf,jg,hh,At,ri,Il,ex,kf,Mf,ox,lx,Vf,Gf,cx,hx,ux,Ul,Sx,Hf,Wf,Xf,qf,Yf,Zf,Sf,bf,Tf,wf,Af,uh,fh,dh,lh,hr,u_,f_,Cf,g_,Ll,S_,T_,A_,R_,P_,D_,mh,gh,V_,X_,q_,Y_,Z_,Bf,xa,ch,j_,tv,xh,_h,ev,Jf,sv,si,Fl,wi=Pn(()=>{oh();oh();v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ANISOTROPY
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ym=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$m=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform float backgroundBlurriness;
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
}`,Sg=`varying vec3 vWorldDirection;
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
}`,Tg=`#include <common>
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
}`,Ag=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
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
}`,Pg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,Jg=`uniform vec3 color;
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
}`,Kg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:b0,alphatest_pars_fragment:T0,aomap_fragment:w0,aomap_pars_fragment:A0,batching_pars_vertex:E0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:I0,iridescence_fragment:L0,bumpmap_pars_fragment:D0,clipping_planes_fragment:N0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:B0,color_pars_fragment:z0,color_pars_vertex:k0,color_vertex:V0,common:G0,defaultnormal_vertex:H0,displacementmap_pars_vertex:W0,displacementmap_vertex:X0,emissivemap_fragment:q0,emissivemap_pars_fragment:Y0,colorspace_fragment:Z0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:$0,envmap_pars_fragment:Q0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:fm,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:_m,lights_fragment_end:vm,lightprobes_pars_fragment:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:Sm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:Tm,map_fragment:wm,map_pars_fragment:Am,map_particle_fragment:Em,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Im,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:zm,normal_vertex:km,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:Ym,premultiplied_alpha_fragment:Zm,project_vertex:Jm,dithering_fragment:Km,dithering_pars_fragment:$m,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:xg,background_vert:_g,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:Mg,cube_vert:Sg,cube_frag:bg,depth_vert:Tg,depth_frag:wg,distance_vert:Ag,distance_frag:Eg,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Ig,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:kg,meshphong_frag:Vg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:Jg,sprite_vert:Kg,sprite_frag:$g},va=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Mi});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=mn),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new we(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Si||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Qg=256,yf=256,jg=512,hh=class{constructor(t){this._cubeMapGenerator=new Dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ma(6/r),16),Qg),o=Math.min(2*a,yf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nl(a,!1,!1),n.texture.minFilter=mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tx());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Si||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ma(s),yf),jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ri={basic:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:un([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:un([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:un([At.points,At.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:un([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:un([At.common,At.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:un([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:un([At.sprite,At.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:un([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:un([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ri.physical={uniforms:un([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};Il={r:0,b:0,g:0},ex=new Se,kf=new jt;kf.set(-1,0,0,0,1,0,0,0,1);Mf=256,ox=3,lx=20,Vf=256,Gf=16,cx=3,hx=new I,ux=new Bt,Ul=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=hx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ux));let g=new sr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mf,ma(t))}_fromTexture(t,e){t.mapping===Si||t.mapping===zi?this._setSize(t.image.length===0?Mf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),n=Math.log2(t)-ox;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=dx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Sx={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};Hf=new on,Wf=new kn(1,1),Xf=new Xr(1),qf=new Nr,Yf=new So,Zf=new Hr,Sf=[],bf=[],Tf=new Float32Array(16),wf=new Float32Array(9),Af=new Float32Array(4);uh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hx(e.type)}},fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=c_(e.type)}},dh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};u_=37297,f_=0;Cf=new jt;g_={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};Ll=new I;S_=/^[ \t]*#include +<([\w\d./]+)>/gm;T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;A_={[as]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};R_={[zi]:"ENVMAP_MODE_REFRACTION"};P_={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[Yu]:"ENVMAP_BLENDING_MIX",[Zu]:"ENVMAP_BLENDING_ADD"};D_=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gh(t),e.set(t,n)),n}},gh=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};V_=0;X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`,Y_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Z_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Bf=new Se,xa=new I,ch=new I;j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:j_,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",g=new xh,p={},y=e.getContextAttributes(),A=null,b=null,T=[],_=[],x=new et,w=null,U=null,C=new an;C.viewport=new Le;let O=new an;O.viewport=new Le;let B=[C,O],D=new Ho,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let bt=T[Y];return bt===void 0&&(bt=new Xs,T[Y]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Y){let bt=T[Y];return bt===void 0&&(bt=new Xs,T[Y]=bt),bt.getGripSpace()},this.getHand=function(Y){let bt=T[Y];return bt===void 0&&(bt=new Xs,T[Y]=bt),bt.getHandSpace()};function Z(Y){let bt=_.indexOf(Y.inputSource);if(bt===-1)return;let Pt=T[bt];Pt!==void 0&&(Pt.update(Y.inputSource,Y.frame,c||a),Pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<T.length;Y++){let bt=_[Y];bt!==null&&(_[Y]=null,T[Y].disconnect(bt))}z=null,H=null,g.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(A),d=null,f=null,u=null,s=null,b=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Ot=null,Mt=null;y.depth&&(Mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?ii:Qn,Ot=y.stencil?us:En);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new ln(f.textureWidth,f.textureHeight,{format:Gn,type:yn,depthTexture:new kn(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ln(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Y){for(let bt=0;bt<Y.removed.length;bt++){let Pt=Y.removed[bt],Ot=_.indexOf(Pt);Ot>=0&&(_[Ot]=null,T[Ot].disconnect(Pt))}for(let bt=0;bt<Y.added.length;bt++){let Pt=Y.added[bt],Ot=_.indexOf(Pt);if(Ot===-1){for(let zt=0;zt<T.length;zt++)if(zt>=_.length){_.push(Pt),Ot=zt;break}else if(_[zt]===null){_[zt]=Pt,Ot=zt;break}if(Ot===-1)break}let Mt=T[Ot];Mt&&Mt.connect(Pt)}}function X(Y,bt){bt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(bt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let bt=Y.near,Pt=Y.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),D.near=O.near=C.near=bt,D.far=O.far=C.far=Pt,(z!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,H=D.far),D.layers.mask=Y.layers.mask|6,C.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let Ot=Y.parent,Mt=D.cameras;X(D,Ot);for(let zt=0;zt<Mt.length;zt++)X(Mt[zt],Ot);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,D,Ot)};function tt(Y,bt,Pt){Pt===null?Y.matrix.copy(bt.matrixWorld):(Y.matrix.copy(Pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(bt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(bt.projectionMatrix),Y.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let pt=null;function Ct(Y,bt){if(h=bt.getViewerPose(c||a),m=bt,h!==null){let Pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Ot=!1;Pt.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let Gt=0;Gt<Pt.length;Gt++){let le=Pt[Gt],de=null;if(d!==null)de=d.getViewport(le);else{let dt=u.getViewSubImage(f,le);de=dt.viewport,Gt===0&&(t.setRenderTargetTextures(b,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(b))}let j=B[Gt];j===void 0&&(j=new an,j.layers.enable(Gt),j.viewport=new Le,B[Gt]=j),j.matrix.fromArray(le.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(le.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(de.x,de.y,de.width,de.height),Gt===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(j)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Gt=u.getDepthInformation(Pt[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Gt=0;Gt<Pt.length;Gt++){let le=Pt[Gt].camera;if(le){let de=p[le];de||(de=new qr,p[le]=de);let j=u.getCameraImage(le);de.sourceTexture=j}}}}for(let Pt=0;Pt<T.length;Pt++){let Ot=_[Pt],Mt=T[Pt];Ot!==null&&Mt!==void 0&&Mt.update(Ot,bt,c||a)}pt&&pt(Y,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),m=null}let Xt=new zf;Xt.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}},ev=new Se,Jf=new jt;Jf.set(-1,0,0,0,1,0,0,0,1);sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;Fl=class{constructor(t={}){let{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,g=new Set([jo,Qo,$o]),p=new Set([yn,En,cr,us,Zo,Jo]),y=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,x=[],w=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,O=!1,B=null,D=null,z=null,H=null;this._outputColorSpace=He;let Z=0,L=0,Q=null,X=-1,tt=null,pt=new Le,Ct=new Le,Xt=null,Y=new Bt(0),bt=0,Pt=e.width,Ot=e.height,Mt=1,zt=null,Re=null,Gt=new Le(0,0,Pt,Ot),le=new Le(0,0,Pt,Ot),de=!1,j=new Di,dt=new To,nt=!1,wt=!1,ct=new Se,Yt=new I,Ft=new Le,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ye(){return Q===null?Mt:1}let N=n;function Be(S,F){return e.getContext(S,F)}let he,ne,ot,Oe,Ht,Wt,E,M,k,rt,$,ft,mt,K,J,ut,Et,P,q,it,at,gt,xt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),N===null){let F="webgl2";if(N=Be(F,S),N===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(S){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),qt("WebGLRenderer: "+S.message),S}function kt(){he=new gx(N),he.init(),at=new Q_(N,he),ne=new rx(N,he,t,at),ot=new K_(N,he),ne.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),D=N.createFramebuffer(),z=N.createFramebuffer(),H=N.createFramebuffer(),Oe=new vx(N),Ht=new F_,Wt=new $_(N,he,ot,Ht,ne,at,Oe),E=new mx(C),M=new _0(N),gt=new ix(N,M),k=new xx(N,M,Oe,gt),rt=new Mx(N,k,M,gt,Oe),P=new yx(N,ne,Wt),J=new ax(Ht),$=new U_(C,E,he,ne,gt,J),ft=new nv(C,Ht),mt=new B_,K=new W_(he),Et=new nx(C,E,ot,rt,m,l),ut=new J_(C,rt,ne),xt=new iv(N,Oe,ne,ot),q=new sx(N,he,Oe),it=new _x(N,he,Oe),Oe.programs=$.programs,C.capabilities=ne,C.extensions=he,C.properties=Ht,C.renderLists=mt,C.shadowMap=ut,C.state=ot,C.info=Oe}v!==yn&&(U=new bx(v,e.width,e.height,o,s,r));let st=new _h(C,N);this.xr=st,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=he.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=he.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(S){S===void 0||S===Mt||(Mt=S,this.setSize(Pt,Ot,!1))},this.getSize=function(S){return S.set(Pt,Ot)},this.setSize=function(S,F,W=!0){if(st.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=S,Ot=F,e.width=Math.floor(S*Mt),e.height=Math.floor(F*Mt),W===!0&&(e.style.width=S+"px",e.style.height=F+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(Pt*Mt,Ot*Mt).floor()},this.setDrawingBufferSize=function(S,F,W){Pt=S,Ot=F,Mt=W,e.width=Math.floor(S*W),e.height=Math.floor(F*W),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===yn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(pt)},this.getViewport=function(S){return S.copy(Gt)},this.setViewport=function(S,F,W,V){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,F,W,V),ot.viewport(pt.copy(Gt).multiplyScalar(ye()).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,F,W,V){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,F,W,V),ot.scissor(Ct.copy(le).multiplyScalar(ye()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(S){ot.setScissorTest(de=S)},this.setOpaqueSort=function(S){zt=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,W=!0){let V=0;if(S){let G=!1;if(Q!==null){let vt=Q.texture.format;G=g.has(vt)}if(G){let vt=Q.texture.type,Lt=p.has(vt),yt=Et.getClearColor(),Rt=Et.getClearAlpha(),Vt=yt.r,Qt=yt.g,xe=yt.b;Lt?(y[0]=Vt,y[1]=Qt,y[2]=xe,y[3]=Rt,N.clearBufferuiv(N.COLOR,0,y)):(A[0]=Vt,A[1]=Qt,A[2]=xe,A[3]=Rt,N.clearBufferiv(N.COLOR,0,A))}else V|=N.COLOR_BUFFER_BIT}F&&(V|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&N.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),U!==null&&U.dispose(),Et.dispose(),mt.dispose(),K.dispose(),Wt.dispose(),Ht.dispose(),E.dispose(),rt.dispose(),k.dispose(),gt.dispose(),xt.dispose(),$.dispose(),st.dispose(),st.removeEventListener("sessionstart",St),st.removeEventListener("sessionend",ht),It.stop()};function Zt(S){S.preventDefault(),Dr("WebGLRenderer: Context Lost."),O=!0}function Nt(){Dr("WebGLRenderer: Context Restored."),O=!1;let S=Oe.autoReset,F=ut.enabled,W=ut.autoUpdate,V=ut.needsUpdate,G=ut.type;kt(),Oe.autoReset=S,ut.enabled=F,ut.autoUpdate=W,ut.needsUpdate=V,ut.type=G}function Tt(S){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Jt(S){let F=S.target;F.removeEventListener("dispose",Jt),ze(F)}function ze(S){Mn(S),Ht.remove(S)}function Mn(S){let F=Ht.get(S).programs;F!==void 0&&(F.forEach(function(W){$.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,V,G,vt){F===null&&(F=re);let Lt=G.isMesh&&G.matrixWorld.determinantAffine()<0,yt=Hd(S,F,W,V,G);ot.setMaterial(V,Lt);let Rt=W.index,Vt=1;if(V.wireframe===!0){if(Rt=k.getWireframeAttribute(W),Rt===void 0)return;Vt=2}let Qt=W.drawRange,xe=W.attributes.position,Ut=Qt.start*Vt,me=(Qt.start+Qt.count)*Vt;vt!==null&&(Ut=Math.max(Ut,vt.start*Vt),me=Math.min(me,(vt.start+vt.count)*Vt)),Rt!==null?(Ut=Math.max(Ut,0),me=Math.min(me,Rt.count)):xe!=null&&(Ut=Math.max(Ut,0),me=Math.min(me,xe.count));let Ge=me-Ut;if(Ge<0||Ge===1/0)return;gt.setup(G,V,yt,W,Rt);let Ie,Pe=q;if(Rt!==null&&(Ie=M.get(Rt),Pe=it,Pe.setIndex(Ie)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*ye()),Pe.setMode(N.LINES)):Pe.setMode(N.TRIANGLES);else if(G.isLine){let en=V.linewidth;en===void 0&&(en=1),ot.setLineWidth(en*ye()),G.isLineSegments?Pe.setMode(N.LINES):G.isLineLoop?Pe.setMode(N.LINE_LOOP):Pe.setMode(N.LINE_STRIP)}else G.isPoints?Pe.setMode(N.POINTS):G.isSprite&&Pe.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Pe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let en=G._multiDrawStarts,Dt=G._multiDrawCounts,fn=G._multiDrawCount,Ae=Rt?M.get(Rt).bytesPerElement:1,qi=Ht.get(V).currentProgram.getUniforms();for(let nn=0;nn<fn;nn++)qi.setValue(N,"_gl_DrawID",nn),Pe.render(en[nn]/Ae,Dt[nn])}else if(G.isInstancedMesh)Pe.renderInstances(Ut,Ge,G.count);else if(W.isInstancedBufferGeometry){let en=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Dt=Math.min(W.instanceCount,en);Pe.renderInstances(Ut,Ge,Dt)}else Pe.render(Ut,Ge)};function R(S,F,W,V){B!==null&&S.isNodeMaterial&&B.setObject(V,S),nt===!0&&J.setState(S,W,!1),S.transparent===!0&&S.side===vn&&S.forceSinglePass===!1?(S.side=xn,S.needsUpdate=!0,mr(S,F,V),S.side=Bi,S.needsUpdate=!0,mr(S,F,V),S.side=vn):mr(S,F,V)}this.compile=function(S,F,W=null){W===null&&(W=S),B!==null&&B.renderStart(S,F,W),_=K.get(W),_.init(F),w.push(_),W.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights(),B!==null&&B.updateLights(_.state.lightsArray),wt=this.localClippingEnabled,nt=J.init(this.clippingPlanes,wt),nt===!0&&J.setGlobalState(this.clippingPlanes,F),B!==null&&ut.render(_.state.shadowsArray,W,F);let V=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let vt=G.material;if(vt)if(Array.isArray(vt))for(let Lt=0;Lt<vt.length;Lt++){let yt=vt[Lt];R(yt,W,F,G),V.add(yt)}else R(vt,W,F,G),V.add(vt)}),_=w.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(S,F,W=null){let V=this.compile(S,F,W);return new Promise(G=>{function vt(){if(V.forEach(function(Lt){let Rt=Ht.get(Lt).currentProgram;(Rt===void 0||Rt.isReady())&&V.delete(Lt)}),V.size===0){G(S);return}setTimeout(vt,10)}he.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let lt=null;function _t(S){lt&&lt(S)}function St(){It.stop()}function ht(){It.start()}let It=new zf;It.setAnimationLoop(_t),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(S){lt=S,st.setAnimationLoop(S),S===null?It.stop():It.start()},st.addEventListener("sessionstart",St),st.addEventListener("sessionend",ht),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(S,F);let W=st.enabled===!0&&st.isPresenting===!0,V=U!==null&&(Q===null||W)&&U.begin(C,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(F),F=st.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,F,Q),_=K.get(S,w.length),_.init(F),_.state.textureUnits=Wt.getTextureUnits(),w.push(_),ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?dt.setFromArrayCamera(F):j.setFromProjectionMatrix(ct,Ln,F.reversedDepth),wt=this.localClippingEnabled,nt=J.init(this.clippingPlanes,wt),T=mt.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Lt=C.xr.getDepthSensingMesh();Lt!==null&&te(Lt,F,-1/0,C.sortObjects)}te(S,F,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(_.state.lightsArray),C.sortObjects===!0&&T.sort(zt,Re),ie=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,ie&&Et.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),nt===!0&&J.beginShadows();let G=_.state.shadowsArray;if(ut.render(G,S,F),nt===!0&&J.endShadows(),(V&&U.hasRenderPass())===!1){let Lt=T.opaque,yt=T.transmissive;if(_.setupLights(),F.isArrayCamera){let Rt=F.cameras;if(yt.length>0)for(let Vt=0,Qt=Rt.length;Vt<Qt;Vt++){let xe=Rt[Vt];ge(Lt,yt,S,xe)}ie&&Et.render(S);for(let Vt=0,Qt=Rt.length;Vt<Qt;Vt++){let xe=Rt[Vt];Me(T,S,xe,xe.viewport)}}else yt.length>0&&ge(Lt,yt,S,F),ie&&Et.render(S),Me(T,S,F)}Q!==null&&L===0&&(Wt.updateMultisampleRenderTarget(Q),Wt.updateRenderTargetMipmap(Q)),V&&U.end(C),S.isScene===!0&&S.onAfterRender(C,S,F),gt.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(_=w[w.length-1],Wt.setTextureUnits(_.state.textureUnits),nt===!0&&J.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function te(S,F,W,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)_.pushLight(S),S.castShadow&&_.pushShadow(S);else if(S.isSprite){let Lt=F.isArrayCamera?dt:j;if(!S.frustumCulled||S.intersectsFrustum(Lt)){V&&Ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ct);let yt=rt.update(S),Rt=S.material;Rt.visible&&T.push(S,yt,Rt,W,Ft.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let Lt=F.isArrayCamera?dt:j;if(!S.frustumCulled||S.intersectsFrustum(Lt)){let yt=rt.update(S),Rt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ft.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ft.copy(yt.boundingSphere.center)),Ft.applyMatrix4(S.matrixWorld).applyMatrix4(ct)),Array.isArray(Rt)){let Vt=yt.groups;for(let Qt=0,xe=Vt.length;Qt<xe;Qt++){let Ut=Vt[Qt],me=Rt[Ut.materialIndex];me&&me.visible&&T.push(S,yt,me,W,Ft.z,Ut,F)}}else Rt.visible&&T.push(S,yt,Rt,W,Ft.z,null,F)}}}let vt=S.children;for(let Lt=0,yt=vt.length;Lt<yt;Lt++)te(vt[Lt],F,W,V)}function Me(S,F,W,V){let{opaque:G,transmissive:vt,transparent:Lt}=S;_.setupLightsView(W),nt===!0&&J.setGlobalState(C.clippingPlanes,W),V&&ot.viewport(pt.copy(V)),G.length>0&&$t(G,F,W),vt.length>0&&$t(vt,F,W),Lt.length>0&&$t(Lt,F,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ge(S,F,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Ut=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:Ut?Vn:yn,minFilter:hs,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let vt=_.state.transmissionRenderTarget[V.id],Lt=V.viewport||pt;vt.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Rt=C.getActiveCubeFace(),Vt=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor(Y),bt=C.getClearAlpha(),bt<1&&C.setClearColor(16777215,.5),C.clear(),ie&&Et.render(W);let Qt=C.toneMapping;C.toneMapping=ni;let xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),nt===!0&&J.setGlobalState(C.clippingPlanes,V),$t(S,W,V),Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let me=0,Ge=F.length;me<Ge;me++){let Ie=F[me],{object:Pe,geometry:en,material:Dt,group:fn}=Ie;if(Dt.side===vn&&Pe.layers.test(V.layers)){let Ae=Dt.side;Dt.side=xn,Dt.needsUpdate=!0,Xe(Pe,W,V,en,Dt,fn),Dt.side=Ae,Dt.needsUpdate=!0,Ut=!0}}Ut===!0&&(Wt.updateMultisampleRenderTarget(vt),Wt.updateRenderTargetMipmap(vt))}C.setRenderTarget(yt,Rt,Vt),C.setClearColor(Y,bt),xe!==void 0&&(V.viewport=xe),C.toneMapping=Qt}function $t(S,F,W){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,vt=S.length;G<vt;G++){let Lt=S[G],{object:yt,geometry:Rt,group:Vt}=Lt,Qt=Lt.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),yt.layers.test(W.layers)&&Xe(yt,F,W,Rt,Qt,Vt)}}function Xe(S,F,W,V,G,vt){B!==null&&G.isNodeMaterial&&B.setObject(S,G),S.onBeforeRender(C,F,W,V,G,vt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(C,F,W,V,S,vt),G.transparent===!0&&G.side===vn&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,C.renderBufferDirect(W,F,V,G,S,vt),G.side=Bi,G.needsUpdate=!0,C.renderBufferDirect(W,F,V,G,S,vt),G.side=vn):C.renderBufferDirect(W,F,V,G,S,vt),S.onAfterRender(C,F,W,V,G,vt)}function Xn(S){let F=0;for(let W of S)W.texture!==null&&F++;return F}function mr(S,F,W){F.isScene!==!0&&(F=re);let V=Ht.get(S),G=_.state.lights,vt=_.state.shadowsArray,Lt=G.state.version,yt=$.getParameters(S,G.state,vt,F,W,_.state.lightProbeGridArray),Rt=$.getProgramCacheKey(yt),Vt=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Qt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=E.get(S.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",Jt),Vt=new Map,V.programs=Vt,V.programVariants=new Map);let xe=Vt.get(Rt);if(xe!==void 0){if(V.currentProgram===xe&&V.lightsStateVersion===Lt)return Oh(S,yt),xe}else yt.uniforms=$.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,W,yt),S.onBeforeCompile(yt,C),xe=$.acquireProgram(yt,Rt),Vt.set(Rt,xe),V.uniforms=yt.uniforms;let Ut=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ut.clippingPlanes=J.uniform),Oh(S,yt),V.needsLights=Xd(S),V.lightsStateVersion=Lt,V.needsLights&&(Ut.ambientLightColor.value=G.state.ambient,Ut.sunLights.value=G.state.sun,Ut.sunLightShadows.value=G.state.sunShadow,Ut.directionalLights.value=G.state.directional,Ut.directionalLightShadows.value=G.state.directionalShadow,Ut.spotLights.value=G.state.spot,Ut.spotLightShadows.value=G.state.spotShadow,Ut.rectAreaLights.value=G.state.rectArea,Ut.ltc_1.value=G.state.rectAreaLTC1,Ut.ltc_2.value=G.state.rectAreaLTC2,Ut.pointLights.value=G.state.point,Ut.pointLightShadows.value=G.state.pointShadow,Ut.hemisphereLights.value=G.state.hemi,Ut.sunShadowMatrix.value=G.state.sunShadowMatrix,Ut.sunShadowCascade.value=G.state.sunShadowCascade,Ut.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ut.spotLightMatrix.value=G.state.spotLightMatrix,Ut.spotLightMap.value=G.state.spotLightMap,Ut.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Xn(_.state.lightProbeGridArray),V.currentProgram=xe,V.uniformsList=null,xe}function Gd(S,F,W,V,G){let vt=Ht.get(S),Lt=vt.currentProgram.id+","+V+","+G,yt=vt.programVariants.get(Lt);return yt===void 0?(yt=mr(S,F,W),vt.programVariants.set(Lt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=V,vt.toneMapping=G),yt}function Fh(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=hr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Oh(S,F){let W=Ht.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Hd(S,F,W,V,G){F.isScene!==!0&&(F=re),Wt.resetTextureUnits();let vt=F.fog,Lt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,yt=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:_e.workingColorSpace,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Vt=E.get(V.envMap||Lt,Rt),Qt=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,xe=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ut=!!W.morphAttributes.position,me=!!W.morphAttributes.normal,Ge=!!W.morphAttributes.color,Ie=ni;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ie=C.toneMapping);let Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,en=Pe!==void 0?Pe.length:0,Dt=Ht.get(V),fn=_.state.lights;if(nt===!0&&(wt===!0||S!==tt)){let Ne=S===tt&&V.id===X;J.setState(V,S,Ne)}let Ae=!1,qi=!1;V.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==fn.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Vt||V.fog===!0&&Dt.fog!==vt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==Qt||Dt.vertexTangents!==xe||Dt.morphTargets!==Ut||Dt.morphNormals!==me||Dt.morphColors!==Ge||Dt.morphTargetsCount!==en||Dt.numLightProbeGrids!==Xn(_.state.lightProbeGridArray)?Ae=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Ie)&&(qi=!0):(Ae=!0,Dt.__version=V.version);let nn=Dt.currentProgram;(Ae===!0||qi===!0)&&(nn=qi===!0?Gd(V,F,G,yt,Ie):mr(V,F,G),B&&V.isNodeMaterial&&B.onUpdateProgram(V,nn,Dt));let Ea=!1,Ri=!1,Yi=!1,Te=nn.getUniforms(),$e=Dt.uniforms;if(ot.useProgram(nn.program)&&(Ea=!0,Ri=!0,Yi=!0),V.id!==X&&(X=V.id,Ri=!0),Ea||tt!==S){ot.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Te.setValue(N,"projectionMatrix",S.projectionMatrix),Te.setValue(N,"viewMatrix",S.matrixWorldInverse);let Ze=Te.map.cameraPosition;Ze!==void 0&&Ze.setValue(N,Yt.setFromMatrixPosition(S.matrixWorld)),ne.logarithmicDepthBuffer&&Te.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,Ri=!0,Yi=!0)}if(Dt.needsLights&&(fn.state.sunShadowMap.length>0&&Te.setValue(N,"sunShadowMap",fn.state.sunShadowMap,Wt),fn.state.directionalShadowMap.length>0&&Te.setValue(N,"directionalShadowMap",fn.state.directionalShadowMap,Wt),fn.state.spotShadowMap.length>0&&Te.setValue(N,"spotShadowMap",fn.state.spotShadowMap,Wt),fn.state.pointShadowMap.length>0&&Te.setValue(N,"pointShadowMap",fn.state.pointShadowMap,Wt)),G.isSkinnedMesh){Te.setOptional(N,G,"bindMatrix"),Te.setOptional(N,G,"bindMatrixInverse");let Ne=G.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Te.setValue(N,"boneTexture",Ne.boneTexture,Wt))}G.isBatchedMesh&&(Te.setOptional(N,G,"batchingTexture"),Te.setValue(N,"batchingTexture",G._matricesTexture,Wt),Te.setOptional(N,G,"batchingIdTexture"),Te.setValue(N,"batchingIdTexture",G._indirectTexture,Wt),Te.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Te.setValue(N,"batchingColorTexture",G._colorsTexture,Wt));let Nn=W.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&P.update(G,W,nn),(Ri||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,Te.setValue(N,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&($e.envMapIntensity.value=F.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=rv()),Ri){if(Te.setValue(N,"toneMappingExposure",C.toneMappingExposure),Dt.needsLights&&Wd($e,Yi),vt&&V.fog===!0&&ft.refreshFogUniforms($e,vt),ft.refreshMaterialUniforms($e,V,Mt,Ot,_.state.transmissionRenderTarget[S.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ne=b,Ze=0;for(let qn of _.state.lightProbeGridArray)qn.texture!==null&&(Ne.textures[Ze]=qn.texture,Ne.min[Ze]=qn.boundingBox.min,Ne.max[Ze]=qn.boundingBox.max,Ne.resolution[Ze]=qn.resolution,Ne.intensity[Ze]=qn.intensity,Ze++);for(let qn in Ne)Ne[qn].length=Ze;$e.probesSH.value=Ne.textures,$e.probesMin.value=Ne.min,$e.probesMax.value=Ne.max,$e.probesResolution.value=Ne.resolution,$e.probesIntensity.value=Ne.intensity}hr.upload(N,Fh(Dt),$e,Wt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(hr.upload(N,Fh(Dt),$e,Wt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(N,"center",G.center),Te.setValue(N,"modelViewMatrix",G.modelViewMatrix),Te.setValue(N,"normalMatrix",G.normalMatrix),Te.setValue(N,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let Ne=V.uniformsGroups;for(let Ze=0,qn=Ne.length;Ze<qn;Ze++){let zh=Ne[Ze];xt.update(zh,nn),xt.bind(zh,nn)}}return nn}function Wd(S,F){S.ambientLightColor.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Xd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,F,W){let V=Ht.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ht.get(S.texture).__webglTexture=F,Ht.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let W=Ht.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,W=0){Q=S,Z=F,L=W;let V=null,G=!1,vt=!1;if(S){let yt=Ht.get(S);if(yt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),pt.copy(S.viewport),Ct.copy(S.scissor),Xt=S.scissorTest,ot.viewport(pt),ot.scissor(Ct),ot.setScissorTest(Xt),X=-1;return}else if(yt.__webglFramebuffer===void 0)Wt.setupRenderTarget(S);else if(yt.__hasExternalTextures)Wt.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qt=S.depthTexture;if(yt.__boundDepthTexture!==Qt){if(Qt!==null&&Ht.has(Qt)&&(S.width!==Qt.image.width||S.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(vt=!0);let Vt=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?V=Vt[F][W]:V=Vt[F],G=!0):S.samples>0&&Wt.useMultisampledRTT(S)===!1?V=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(Vt)?V=Vt[W]:V=Vt,pt.copy(S.viewport),Ct.copy(S.scissor),Xt=S.scissorTest}else pt.copy(Gt).multiplyScalar(Mt).round(),Ct.copy(le).multiplyScalar(Mt).round(),Xt=de;if(W!==0&&(V=D),ot.bindFramebuffer(N.FRAMEBUFFER,V)&&ot.drawBuffers(S,V),ot.viewport(pt),ot.scissor(Ct),ot.setScissorTest(Xt),G){let yt=Ht.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,W)}else if(vt){let yt=F;for(let Rt=0;Rt<S.textures.length;Rt++){let Vt=Ht.get(S.textures[Rt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Rt,Vt.__webglTexture,W,yt)}}else if(S!==null&&W!==0){let yt=Ht.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,W)}X=-1};function Bh(S){let F=Ht.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=ne.textureFormatReadable(S.format),F.__typeReadable=ne.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,W,V,G,vt,Lt,yt=0){if(!(S&&S.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Vt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);try{let Qt=S.textures[yt],xe=Qt.format,Ut=Qt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let me=Bh(Qt);if(me.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&W>=0&&W<=S.height-G&&N.readPixels(F,W,V,G,at.convert(xe),at.convert(Ut),vt)}finally{ot.bindFramebuffer(N.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(S,F,W,V,G,vt,Lt,yt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Lt!==void 0&&(Rt=Rt[Lt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(F>=0&&F<=S.width-V&&W>=0&&W<=S.height-G){let Vt=ot.getBoundFramebuffer(N.READ_FRAMEBUFFER);ot.bindFramebuffer(N.READ_FRAMEBUFFER,Rt);let Qt=S.textures[yt],xe=Qt.format,Ut=Qt.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let me=Bh(Qt);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(F,W,V,G,at.convert(xe),at.convert(Ut),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(N.READ_FRAMEBUFFER,Vt);let Ie=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await of(N,Ie,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ge),N.deleteSync(Ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,W=0){let V=Math.pow(2,-W),G=Math.floor(S.image.width*V),vt=Math.floor(S.image.height*V),Lt=F!==null?F.x:0,yt=F!==null?F.y:0;Wt.setTexture2D(S,0),ot.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Lt,yt,G,vt),ot.unbindTexture()},this.copyTextureToTexture=function(S,F,W=null,V=null,G=0,vt=0){let Lt,yt,Rt,Vt,Qt,xe,Ut,me,Ge,Ie=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(W!==null)Lt=W.max.x-W.min.x,yt=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Vt=W.min.x,Qt=W.min.y,xe=W.isBox3?W.min.z:0;else{let Te=Math.pow(2,-G);Lt=Math.floor(S.width*Te),yt=Math.floor(S.height*Te),S.isDataArrayTexture?Rt=Ie.depth:S.isData3DTexture?Rt=Math.floor(Ie.depth*Te):Rt=1,Vt=0,Qt=0,xe=0}V!==null?(Ut=V.x,me=V.y,Ge=V.z):(Ut=0,me=0,Ge=0);let Pe=at.convert(F.format),en=at.convert(F.type),Dt;F.isData3DTexture?(Wt.setTexture3D(F,0),Dt=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Wt.setTexture2DArray(F,0),Dt=N.TEXTURE_2D_ARRAY):(Wt.setTexture2D(F,0),Dt=N.TEXTURE_2D),ot.activeTexture(N.TEXTURE0),ot.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);let fn=ot.getParameter(N.UNPACK_ROW_LENGTH),Ae=ot.getParameter(N.UNPACK_IMAGE_HEIGHT),qi=ot.getParameter(N.UNPACK_SKIP_PIXELS),nn=ot.getParameter(N.UNPACK_SKIP_ROWS),Ea=ot.getParameter(N.UNPACK_SKIP_IMAGES);ot.pixelStorei(N.UNPACK_ROW_LENGTH,Ie.width),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ie.height),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,Vt),ot.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,xe);let Ri=S.isDataArrayTexture||S.isData3DTexture,Yi=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let Te=Ht.get(S),$e=Ht.get(F),Nn=Ht.get(Te.__renderTarget),Ne=Ht.get($e.__renderTarget);ot.bindFramebuffer(N.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ze=0;Ze<Rt;Ze++)Ri&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(S).__webglTexture,G,xe+Ze),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,vt,Ge+Ze)),N.blitFramebuffer(Vt,Qt,Vt+Lt,Qt+yt,Ut,me,Ut+Lt,me+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Ht.has(S)){let Te=Ht.get(S),$e=Ht.get(F);ot.bindFramebuffer(N.READ_FRAMEBUFFER,z),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let Nn=0;Nn<Rt;Nn++)Ri?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.__webglTexture,G,xe+Nn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Te.__webglTexture,G),Yi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,vt,Ge+Nn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$e.__webglTexture,vt),G!==0?N.blitFramebuffer(Vt,Qt,Vt+Lt,Qt+yt,Ut,me,Ut+Lt,me+yt,N.COLOR_BUFFER_BIT,N.NEAREST):Yi?N.copyTexSubImage3D(Dt,vt,Ut,me,Ge+Nn,Vt,Qt,Lt,yt):N.copyTexSubImage2D(Dt,vt,Ut,me,Vt,Qt,Lt,yt);ot.bindFramebuffer(N.READ_FRAMEBUFFER,null),ot.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Yi?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Dt,vt,Ut,me,Ge,Lt,yt,Rt,Pe,en,Ie.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,vt,Ut,me,Ge,Ie.width,Ie.height,Rt,Pe,Ie.data):N.texSubImage3D(Dt,vt,Ut,me,Ge,Lt,yt,Rt,Pe,en,Ie):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,Ut,me,Lt,yt,Pe,en,Ie.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Ut,me,Ie.width,Ie.height,Pe,Ie.data):N.texSubImage2D(N.TEXTURE_2D,vt,Ut,me,Lt,yt,Pe,en,Ie);ot.pixelStorei(N.UNPACK_ROW_LENGTH,fn),ot.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae),ot.pixelStorei(N.UNPACK_SKIP_PIXELS,qi),ot.pixelStorei(N.UNPACK_SKIP_ROWS,nn),ot.pixelStorei(N.UNPACK_SKIP_IMAGES,Ea),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(Dt),ot.unbindTexture()},this.initRenderTarget=function(S){Ht.get(S).__webglFramebuffer===void 0&&Wt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Wt.setTextureCube(S,0):S.isData3DTexture?Wt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Wt.setTexture2DArray(S,0):Wt.setTexture2D(S,0),ot.unbindTexture()},this.resetState=function(){Z=0,L=0,Q=null,ot.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}});function Dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ya.copy(t),ya[n]=0,ya.normalize();let c=.5*a/(a+o),h=1-ya.angleTo(i)/l;return Math.sign(ya[e])===1?h*c:o/(a+o)+c+c*(1-h)}var ya,zl,Kf=Pn(()=>{wi();ya=new I;zl=class i extends ei{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new I,g=.5/a;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[y+0]=Dn(v,c,"z","y",r,n),d[y+1]=1-Dn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[y+0]=1-Dn(v,c,"z","y",r,n),d[y+1]=1-Dn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[y+0]=1-Dn(v,c,"x","z",r,t),d[y+1]=Dn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[y+0]=1-Dn(v,c,"x","z",r,t),d[y+1]=1-Dn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[y+0]=1-Dn(v,c,"x","y",r,t),d[y+1]=1-Dn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[y+0]=Dn(v,c,"x","y",r,t),d[y+1]=1-Dn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function $f(i,t=!1){return i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${t?"":"attribute vec2 feel;"}
varying vec3 spotAt;
varying vec2 vFeel;`).replace("#include <begin_vertex>",`#include <begin_vertex>
spotAt = position;
vFeel = ${t?"vec2(0.0)":"feel"};`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${av}`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vFeel.y > 0.0) {
          float spots = cloudy(spotAt * 9.0) * 0.5 + cloudy(spotAt * 34.0) * 0.3 + cloudy(spotAt * 90.0) * 0.2;
          diffuseColor.rgb *= 1.0 + (spots - 0.5) * vFeel.y;
        }`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.78, 0.24, vFeel.x);").replace("#include <opaque_fragment>",`
        float edge = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0);
        vec3 mirror = reflect(-geometryViewDir, normal);
        float studio = smoothstep(0.35, 0.80, mirror.y) * (0.55 + 0.45 * smoothstep(-0.5, 0.5, mirror.x));
        outgoingLight += diffuseColor.rgb * edge * vec3(0.42, 0.40, 0.50);
        outgoingLight += vec3(1.0, 0.98, 0.94) * studio * vFeel.x * 0.42;
        #include <opaque_fragment>`)},i}function pe(i,t=0,e=0,n=0){let s=new fi;return s.position.set(t,e,n),i?.add(s),s}function Ma(i,t,e){let n=2*Math.acos(1-Math.min(1,.25/(Math.abs(i)*200)));return Math.min(e,Math.max(t,Math.ceil(Math.PI/n)*2))}function Qf(i){if(i.index)return i;let{position:t,normal:e}=i.attributes,n=new Map,[s,r,a]=[[],[],[]];for(let l=0;l<t.count;l++){let c=[t.getX(l),t.getY(l),t.getZ(l)],h=[e.getX(l),e.getY(l),e.getZ(l)],u=[...c,...h].map(f=>Math.round(f*1e5)).join();n.has(u)||(n.set(u,n.size),s.push(...c),r.push(...h)),a.push(n.get(u))}let o=new De;return o.setAttribute("position",new ce(s,3)),o.setAttribute("normal",new ce(r,3)),o.setIndex(a),o}function Sa(i,t){return vh.has(i)||vh.set(i,Qf(t())),vh.get(i)}function fe(){let i=[],t=[.25,0];function e(r,a,o=0,l=0,c=0,h=0,u=0,f=0,d=1,m=1,v=1){let g=new Se().compose(new I(o,l,c),new gn().setFromEuler(new cn(h,u,f)),new I(d,m,v));return i.push({shape:Qf(r),color:new Bt(a),feel:t,place:g}),s}function n(){let r=i.reduce((g,{shape:p})=>g+p.attributes.position.count,0),[a,o,l,c]=[3,3,3,2].map(g=>new Float32Array(r*g)),h=new(r>65535?Uint32Array:Uint16Array)(i.reduce((g,{shape:p})=>g+p.index.count,0)),u=new I,f=new jt,d=0,m=0;for(let{shape:g,color:p,feel:y,place:A}of i){let{position:b,normal:T}=g.attributes;f.getNormalMatrix(A),g.index.array.forEach(_=>{h[m++]=d+_});for(let _=0;_<b.count;_++,d++)u.fromBufferAttribute(b,_).applyMatrix4(A).toArray(a,d*3),u.fromBufferAttribute(T,_).applyNormalMatrix(f).toArray(o,d*3),p.toArray(l,d*3),c.set(y,d*2)}let v=new De().setIndex(new pn(h,1));return Object.entries({position:[a,3],normal:[o,3],color:[l,3],feel:[c,2]}).forEach(([g,[p,y]])=>v.setAttribute(g,new pn(p,y))),v}let s={add:e,feel(r,a=0){return t=[r,a],s},box(r,a,o,l,c,...h){let u=l<=.022?1:l<=.08?2:3;return e(Sa(`box ${[r,a,o,l]}`,()=>l?new zl(r,a,o,u,l):new ei(r,a,o)),c,...h)},ball(r,a,o,l,c,h,u,f=0,d=0,m=0){let v=Ma(Math.max(r,a,o),10,28);return e(Sa(`ball ${v}`,()=>new _i(1,v,Math.round(v*18/28))),l,c,h,u,f,d,m,r,a,o)},rod:(r,a,o,l,...c)=>e(Sa(`rod ${[r,a,o]}`,()=>new $s(r,a,o,Ma(Math.max(r,a),8,26))),l,...c),cone:(r,a,o,l,...c)=>e(Sa(`cone ${[r,a,o]}`,()=>new Yr(r,a,o)),l,...c),ring(r,a,o,l,...c){let h=Math.min(44,Math.ceil(Ma(r+a,12,88)*o/Math.PI/2));return e(Sa(`ring ${[r,a,o]}`,()=>new ea(r,a,Ma(a,6,10),h,o)),l,...c)},spin:(r,a,...o)=>e(new es(r.map(([l,c])=>new et(l,c)),Ma(Math.max(...r.map(([l])=>l)),12,40)),a,...o),cut:(r,a,o,...l)=>e(new xi(r,{depth:a,bevelEnabled:!1,curveSegments:20}),o,...l),done(r,a=""){let o=new we(n(),ov);return o.castShadow=o.receiveShadow=!0,o.name=a,r?.add(o),o}};return s}function Qe(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),i,t);let s=new Wr(n);return s.colorSpace=He,s.anisotropy=8,s}function Hn(i,t,e,n,{bright:s=!1,x:r=0,y:a=0,z:o=0,cutout:l=!1,ry:c=0,rx:h=0}={}){let u={map:n,alphaTest:l?.5:0},f=new we(new _n(t,e),s?new tn(u):$f(new er(u),!0));return f.position.set(r,a,o),f.rotation.set(h,c,0),f.receiveShadow=!s,i?.add(f),f}function ai(i,t=.46){let e=new Ce;for(let n=0;n<10;n++){let s=n%2?i*t:i,r=n*Math.PI/5;e[n?"lineTo":"moveTo"](Math.sin(r)*s,Math.cos(r)*s)}return e}var av,ov,vh,Vi,ba=Pn(()=>{wi();Kf();av=`
varying vec3 spotAt;
varying vec2 vFeel;

float speck(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
}

float cloudy(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(speck(i), speck(i + vec3(1, 0, 0)), f.x), mix(speck(i + vec3(0, 1, 0)), speck(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(speck(i + vec3(0, 0, 1)), speck(i + vec3(1, 0, 1)), f.x), mix(speck(i + vec3(0, 1, 1)), speck(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}`;ov=$f(new er({vertexColors:!0}));vh=new Map;Vi="Dela, sans-serif"});function hv(){let i=pe(),t=fe();t.rod(.04,.046,.62,Cn,0,-.3,0).rod(.058,.058,.24,"#3b7fd9",0,-.08,0).ball(.066,.05,.066,"#2c5fb0",0,.05,0),t.rod(.2,.2,.24,Cn,0,-.7,0,ae/2);for(let e of[-1,1]){for(let n=0;n<4;n++)t.rod(n%2?.195:.24,n%2?.24:.195,.058,n%2?"#ff4a5c":Wi,0,-.7,e*(.145+n*.056),ae/2);t.rod(.235,.235,.06,"#ffe07a",0,-.7,e*.38,ae/2),t.cut(ai(.14),.02,Wi,0,-.7,e>0?.405:-.425)}for(let e of[-1,1])t.cut(ai(.11),.012,"#fff",e*.2,-.7,0,0,e*ae/2,0);return t.done(i),i}function fv(){let i=pe(),t=e=>new Ce().moveTo(-.3*e,.3*e).quadraticCurveTo(0,.38*e,.3*e,.3*e).lineTo(.3*e,-.02*e).quadraticCurveTo(.27*e,-.3*e,0,-.44*e).quadraticCurveTo(-.27*e,-.3*e,-.3*e,-.02*e).lineTo(-.3*e,.3*e);return fe().cut(t(1.12),.06,Cn,0,0,0).cut(t(.96),.03,"#3f74d6",0,0,.05).cut(ai(.17),.024,"#fff6e4",0,-.01,.078).done(i),i}function td(){let i=pe(),t=pe(i),e={root:i,body:t,legs:[]};for(let T of[-1,1]){let _=pe(t,T*.185,.68,0),x=fe().rod(.165,.14,.3,ps,0,-.13,0).ball(.15,.11,.16,Ai,0,-.3,.03).rod(.135,.16,.26,Gi,0,-.44,0).ring(.15,.016,ae*2,ps,0,-.54,0,ae/2);x.ball(.17,.105,.27,Gi,0,-.58,.07).box(.35,.03,.18,.01,ps,0,-.54,.12,.25).box(.31,.04,.46,.018,"#4a5270",0,-.66,.07),x.done(_),e.legs.push(_)}let n=e.torso=pe(t,0,.6,0),s=fe().spin([[0,-.07],[.44,-.07],[.44,.06],[0,.06]],yh).spin([[.4,.05],[.48,0],[.5,.02],[.425,.25],[.39,.42],[.4,.6],[.33,.74],[.19,.8],[0,.8]],Wi);s.spin([[.488,-.018],[.508,.006],[.498,.062],[.484,.062]],Cn);for(let T=0;T<26;T++){let _=T*ae/13;s.ball(.03,.034,.03,T%2?"#8793b0":"#56607e",Math.sin(_)*.44,-.075,Math.cos(_)*.44)}s.rod(.432,.438,.075,uv,0,.255,0).box(.11,.1,.04,.012,Cn,.02,.255,.428).box(.15,.15,.1,.03,"#a8693d",-.31,.19,.33,0,-.7,0),s.cut(ai(.17),.034,Cn,0,.52,.375,-.06).ring(.25,.07,ae*2,yh,0,.77,0,ae/2).ring(.27,.024,ae*2,"#8793b0",0,.735,0,ae/2),s.done(n),e.arms=[-1,1].map(T=>{let _=pe(n,T*.43,.63,0);fe().ball(.205,.175,.2,Gi,T*.02,.04,0).ball(.215,.08,.21,Ai,T*.03,-.035,0).ring(.196,.018,ae*2,ps,T*.03,-.07,0,ae/2).ball(.03,.03,.03,Cn,T*.08,.08,.165).done(_);let x=pe(_),w=fe().rod(.12,.11,.26,yh,0,-.15,0).ball(.125,.09,.13,Ai,0,-.26,0).rod(.105,.14,.18,Gi,0,-.37,0).ring(.14,.016,ae*2,ps,0,-.445,0,ae/2);return w.ball(.12,.115,.12,Gi,0,-.52,0).ball(.05,.07,.05,Ai,T*-.09,-.5,.07),w.done(x),{spread:_,arm:x}}),e.hammer=hv(),e.hammer.position.set(0,-.52,0),e.hammer.scale.setScalar(1.12),e.shield=pe(null,0,-.46,0);let r=fv();r.position.set(0,.08,.17),e.shield.add(r);let a=e.head=pe(n,0,.84,0);a.scale.setScalar(1.1);let o=pe(a,0,.36,0),l=cv(.5,.44,.46),c=fe().ball(.5,.44,.46,lv,0,0,0).ball(.046,.036,.04,"#ffb08e",0,-.08,l(0,-.08));for(let T of[-1,1])c.ball(.08,.046,.022,"#ff9aa0",T*.29,-.13,l(.29,-.13)-.004,0,T*.65,0);c.done(o).receiveShadow=!1;let h=e.looks={},u=(T,_)=>{let x=fe();_(x),h[T]=x.done(o),h[T].castShadow=!1};u("open",T=>[-1,1].forEach(_=>{T.ball(.066,.1,.034,Fe,_*.17,-.01,l(.17,-.01)).ball(.025,.032,.016,"#fff",_*.17-.02,.032,l(.17,.03)+.028).ball(.012,.014,.012,"#fff",_*.17+.024,-.046,l(.17,-.046)+.03),T.box(.13,.032,.03,.01,"#7a3f2c",_*.18,.138,l(.18,.138)+.014,0,0,_*-.14)})),u("shut",T=>[-1,1].forEach(_=>T.ring(.066,.017,ae,Fe,_*.17,-.02,l(.17,0)+.012,0,_*.3,0))),u("smile",T=>T.ring(.072,.015,ae*.8,"#8c2a3c",0,-.145,l(0,-.19)+.012,.3,0,ae*1.1)),u("shout",T=>T.ball(.092,.084,.03,"#7a1630",0,-.215,l(0,-.215)).ball(.054,.036,.02,"#ff7a86",0,-.252,l(0,-.252)+.02));let f=e.hat=pe(a,0,.38,0),d=fe().add(Ei(ae,0,.34),Gi,0,0,0,0,0,0,.61,.6,.59).add(Ei(ae-.88,.33,.8,ae),Gi,0,0,0,0,0,0,.61,.6,.59);d.add(Ei(ae,.325,.365),Ai,0,0,0,0,0,0,.628,.61,.608).add(Ei(ae-.86,.77,.81,ae),Ai,0,0,0,0,0,0,.64,.612,.62);for(let T of[-1,1]){d.add(Ei(.06,.34,.8,T*-.88),Ai,0,0,0,0,0,0,.632,.612,.612),d.rod(.11,.11,.06,Cn,T*.61,.01,.03,0,0,ae/2).rod(.055,.055,.08,"#c98a1c",T*.615,.01,.03,0,0,ae/2);for(let _=0;_<3;_++)d.ball(.022,.022,.022,Cn,T*(.51-_*.01),-.2-_*.09,.33-_*.03)}d.ring(.605,.036,ae*.68,Ai,0,.01,0,0,ae/2,0,1,1,1).rod(.05,.08,.09,Cn,0,.62,-.06).done(f);let m=fe(),v=T=>({x:T*.13,y:.64+Math.sin(T*2.5)*.44,z:-.06-T*T*.8});for(let T=0;T<22;T++){let _=T/21,{x,y:w,z:U}=v(_),C=.055+Math.sin(Math.min(1,_*1.2)*ae)*.11;m.ball(C,.12,C,T<5?"#e8304f":"#ff4a68",x,w,U,-_*2.2);for(let O of[-1,1])m.ball(.15*(1.1-_*.6),.042,.062,O>0?"#ff7c90":"#f23b5a",x+O*C*.95,w-.03,U,-_*2.2,0,O*-.6)}e.plume=m.done(pe(f));let g=e.visor=pe(f,0,.01,.03),p=fe().add(Ei(1.18,.3,.69),Ai,0,0,0,0,0,0,.665,.64,.65).add(Ei(.9,.42,.465),Fe,0,0,0,0,0,0,.672,.647,.657).add(Ei(1.18,.67,.7),ps,0,0,0,0,0,0,.675,.648,.66).add(Ei(1.18,.295,.325),ps,0,0,0,0,0,0,.675,.648,.66);for(let T of[-1,1]){for(let _=0;_<6;_++){let x=T*(.22+_%3*.17),w=(.54+Math.floor(_/3)*.07)*ae;p.ball(.022,.022,.022,Fe,Math.sin(x)*Math.sin(w)*.665,Math.cos(w)*.64,Math.cos(x)*Math.sin(w)*.652)}p.box(.05,.1,.3,.01,Gi,T*.625,0,.12)}p.done(g);let y=new gn,A=new gn,b=new cn;return e.pose=(T,_,x)=>{e.root.rotation.y=T.turn,e.body.position.y=T.bob,e.body.scale.set(1-T.squash*.6,1+T.squash,1-T.squash*.6),e.torso.rotation.x=T.lean,e.head.rotation.x=-T.lean*.6,e.head.rotation.y=-T.turn*.28,e.hat.rotation.z=Math.sin(x*.06-.8)*.012-T.swing*.03,e.visor.rotation.x=-T.visor*1.05,e.plume.rotation.x=Math.sin(x*.05)*.03-T.lean*.3+T.bob,e.plume.rotation.z=Math.sin(x*.041)*.05,e.legs[0].rotation.x=-T.swing,e.legs[1].rotation.x=T.swing;let w=_<0?1:-1,[U,C]=w>0?[e.arms[1],e.arms[0]]:e.arms;U.arm.rotation.x=-T.right,C.arm.rotation.x=-T.left,U.spread.rotation.z=w*T.wideR,C.spread.rotation.z=-w*T.wideL,e.hammer.parent!==U.arm&&(U.arm.add(e.hammer),C.arm.add(e.shield)),e.shield.rotation.x=T.left*.85,e.shield.rotation.y=-w*.25,y.setFromEuler(b.set(0,0,w*T.wideR)).multiply(A.setFromEuler(b.set(-T.right,0,0))).invert(),e.hammer.quaternion.copy(y.multiply(A.setFromEuler(b.set(0,0,-w*T.tilt))).multiply(A.setFromEuler(b.set(-T.right-T.held,0,0))))},e}function pv(i,t,e,n,{angry:s=!1,size:r=.095}={}){for(let a of[-1,1])s?(i.ball(r,r*1.05,.05,"#fff",a*n,t,e).ball(r*.46,r*.56,.03,Fe,a*n*.86,t-.01,e+.04),i.box(r*2.2,.042,.04,.01,Fe,a*n,t+r*.95,e+.04,0,0,a*.42)):(i.ball(r*.52,r*.8,.03,Fe,a*n,t,e).ball(.016,.02,.012,"#fff",a*n-.012,t+.028,e+.026),i.ball(r*.62,r*.34,.014,"#ff9aa8",a*(n+.11),t-.11,e))}function gv(i){let t=pe(),e=pe(t,0,.2,0);e.name="body";let n=fe(),s=fe(),r={panels:[]},a=mv[i](n,r,s);a.single||pv(s,a.y,a.z,a.apart,a),n.done(e),s.done(e,"open"),r.panels.forEach(([o,l,c,h,u,f])=>Hn(e,o,l,c,{x:h,y:u,z:f}));for(let o of[-1,1]){let l=pe(t,o*.17,.25,0);l.name=o<0?"left":"right",fe().rod(.042,.042,.2,Fe,0,-.09,0).ball(.095,.062,.135,Fe,0,-.19,.04).done(l);let c=pe(e,o*.36,.42,-.12);c.name=o<0?"wingLeft":"wingRight";let h=fe();for(let u=0;u<4;u++)h.ball(.24-u*.03,.07,.03,u%2?"#e3f1ff":"#fff",o*(.2-u*.02),.11-u*.085,0,0,0,o*(.55-u*.26));h.done(c)}return t}function ed(i){let t=(Hi[i]||=gv(i)).clone(),e=n=>t.getObjectByName(n);return{root:t,body:e("body"),left:e("left"),right:e("right"),wings:[e("wingLeft"),e("wingRight")]}}function nd(i){let t=`flat-${i}`;if(!Hi[t]){let e=Hi[t]=pe(),n=fe().ball(.7,.055,.42,Mh[i],0,.05,0);for(let s=0;s<9;s++){let r=s*2.4;n.ball(.2,.045,.15,Mh[i],Math.sin(r)*.62,.045,Math.cos(r)*.37)}for(let s of[-1,1]){n.ball(.15,.16,.11,"#fff",s*.17,.2,.06);for(let r of[-1,1])n.box(.17,.04,.03,.008,Fe,s*.17,.21,.172,0,0,r*ae/4)}n.ball(.09,.022,.05,"#ff7a9a",.04,.1,.33).done(e)}return Hi[t].clone()}function id(i){let t=pe();if(!Hi.ghost){let s=new ji([[.41,0],[.365,.11],[.34,.26],[.335,.42],[.312,.57],[.245,.71],[.13,.8],[0,.828]].map(([o,l])=>new et(o,l))),r=new es(s.getPoints(40).map(({x:o,y:l})=>new et(Math.max(0,o),l)),100),a=fe();for(let o of[-1,1])a.ball(.045,.075,.02,Fe,o*.12,.54,.315).ball(.016,.02,.01,"#fff",o*.12-.012,.57,.334);a.ball(.045,.055,.02,Fe,0,.39,.34),Hi.ghost={smoke:r,face:a.done().geometry}}let e=new we(Hi.ghost.smoke,new hn({vertexShader:xv,fragmentShader:_v,transparent:!0,depthWrite:!1,uniforms:{time:{value:0},opacity:{value:1},color:{value:new Bt(Mh[i])}}})),n=new we(Hi.ghost.face,new tn({vertexColors:!0,transparent:!0,depthWrite:!1}));return e.renderOrder=jf++,n.renderOrder=jf++,t.add(e,n),t.children.forEach(s=>s.layers.set(1)),{root:t,show(s,r){e.material.uniforms.time.value=s,e.material.uniforms.opacity.value=r,n.material.opacity=Math.min(1,r*1.1)},free(){e.material.dispose(),n.material.dispose()}}}function sd(){let i=fe().ball(.15,.13,.15,"#fff3ee",0,0,0).ball(.09,.08,.09,"#ffe1dc",.1,.05,.04),t=fe().cut(ai(.13),.05,"#ffd84f",0,0,-.025),e={puff:i.done(),star:t.done()};return[["pop0","PIKO!","#ffe07a",Wi],["pop1","SQUEAK!","#ffe07a","#b3208a"],["pop2","NOPE!","#ffd0da",Wi]].forEach(([n,...s])=>{e[n]=new zr(new Ys({map:vv(...s),alphaTest:.5})),e[n].scale.set(1.7,1.06,1),e[n].layers.set(1)}),e}var ae,lv,Wi,Cn,Fe,cv,Gi,Ai,ps,yh,uv,Ei,Sh,dv,mv,Hi,Mh,xv,_v,jf,vv,rd=Pn(()=>{wi();ba();ae=Math.PI,lv="#ffd2b0",Wi="#dc2640",Cn="#ffc93f",Fe="#2a0f2b",cv=(i,t,e)=>(n,s)=>e*Math.sqrt(Math.max(0,1-(n/i)**2-(s/t)**2));Gi="#b4c2da",Ai="#dde7f6",ps="#7f8eb2",yh="#66718f",uv="#8a5532",Ei=(i,t,e,n=0)=>new _i(1,28,14,ae/2+n-i,i*2,t*ae,(e-t)*ae);Sh={wind:{tilt:.1,right:2.75,held:.9,left:.9,lean:-.18,squash:-.04},hit:{tilt:0,right:1.3,held:-.42,left:-.3,lean:.42,wideR:.05,visor:0}},dv=(i,t,e,n=128,s=60)=>Qe(n,s,r=>{r.fillStyle=e,r.fillRect(0,0,n,s),r.fillStyle=t,r.font=`${s*.7}px ${Vi}`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,n/2,s*.54,n*.9)});mv={ad(i,t){i.box(.8,.64,.5,.07,Wi,0,.34,0).box(.83,.08,.53,.03,"#a8152f",0,.06,0);for(let e=0;e<9;e++)i.cone(.095,.26+e%2*.07,5,e%2?"#ffe07a":Cn,-.34+e*.085,.74,e%2?.12:-.08,0,0,(4-e)*.07);return i.box(.74,.06,.46,.02,"#ffe9a8",0,.65,0),t.panels.push([.62,.25,dv("WIN!",Wi,"#fff6e4"),0,.22,.256]),{y:.48,z:.25,apart:.17,angry:!0}},spy(i,t,e){i.spin([[0,0],[.4,0],[.41,.04],[.33,.3],[.26,.43],[0,.44]],"#b57a43").box(.03,.4,.03,0,"#7d4d24",0,.2,.35,-.3),i.spin([[.345,.19],[.372,.19],[.358,.25],[.334,.25]],"#7d4d24").box(.11,.09,.03,.01,Cn,.05,.22,.368);for(let s of[-1,1])i.box(.2,.18,.04,.01,"#cf9258",s*.15,.44,.22,-.5,s*.4,s*.5).ball(.026,.026,.02,Fe,s*.1,.11,.395).ball(.026,.026,.02,Fe,s*.09,.31,.31);return i.ball(.29,.28,.28,"#fffaf2",0,.62,0),e.ball(.16,.16,.06,"#3b8fe0",0,.62,.25).ball(.085,.085,.04,Fe,0,.62,.292).ball(.034,.034,.02,"#fff",-.05,.67,.32),i.rod(.43,.45,.045,"#6b3f1e",0,.8,0,.08).spin([[0,.26],[.2,.25],[.25,.18],[.27,0]],"#8a5529",0,.81,0,.08).rod(.274,.28,.07,Wi,0,.86,.004,.08),{y:.62,z:.3,single:!0}},germ(i,t,e){i.ball(.37,.36,.33,"#7a50c4",0,.42,0);let n=new I;for(let s=0;s<40;s++){let r=1-(s+.5)/20,a=s*2.4,o=Math.sqrt(1-r*r);n.set(Math.cos(a)*o,r,Math.sin(a)*o),n.z<.55&&i.ball(.125,.125,.11,["#7a50c4","#8a5fd6","#6d45b4"][s%3],n.x*.37,.42+n.y*.36,n.z*.32)}return i.ball(.075,.06,.02,"#5a3699",.24,.64,.25,0,.6).ball(.055,.055,.02,"#5a3699",-.26,.26,.25,0,-.6).ball(.045,.04,.02,"#5a3699",.27,.25,.245,0,.6),i.ball(.175,.1,.03,"#3a0d22",0,.27,.316).box(.35,.06,.05,0,"#7a50c4",0,.352,.32).cone(.04,.095,4,"#fff",-.095,.29,.345,ae).cone(.04,.095,4,"#fff",.095,.29,.345,ae),{y:.51,z:.325,apart:.135,angry:!0,size:.105}},page(i){return i.box(.84,.68,.24,.07,"#f7fcff",0,.36,0).box(.846,.16,.25,.06,"#4fa8ee",0,.64,0).box(.38,.07,.02,.01,"#fff",.13,.64,.122),["#ff6b76",Cn,"#7ddb7a"].forEach((t,e)=>i.ball(.027,.027,.014,t,-.33+e*.08,.64,.124)),i.box(.56,.034,.012,0,"#cfe6f7",0,.11,.12).box(.36,.034,.012,0,"#cfe6f7",-.1,.05,.12).ring(.06,.015,ae,Fe,0,.3,.124,0,0,ae),{y:.39,z:.118,apart:.17}},globe(i){return i.ball(.4,.4,.39,"#4aa9f0",0,.42,0),[[-.24,.62,.22,.15,.09],[-.31,.3,.15,.09,.13],[.26,.66,.16,.14,.08],[.33,.26,.14,.09,.1],[.02,.8,.02,.17,.05],[.05,.06,.1,.13,.05]].forEach(([t,e,n,s,r])=>{let a=new I(t,e-.42,n).normalize();i.ball(s,r,.06,"#6fd07c",a.x*.372,.42+a.y*.372,a.z*.362,-Math.asin(a.y),Math.atan2(a.x,a.z),0)}),i.ring(.07,.016,ae,Fe,0,.35,.392,0,0,ae),{y:.44,z:.378,apart:.14}},mask(i,t,e){i.box(.98,.7,.2,.06,Fe,0,.37,0).box(.9,.62,.2,.04,"#fffdf8",0,.37,.01);for(let n of[-1,1])i.ring(.128,.034,ae*2,Fe,n*.2,.5,.14).ball(.15,.058,.05,Fe,n*.12,.235,.16,0,0,n*-.22).cone(.046,.13,5,Fe,n*.275,.285,.155,0,0,n*-1),e.ball(.11,.11,.03,"#fff",n*.2,.5,.125).ball(.05,.054,.026,Fe,n*.2,.495,.152);return i.box(.12,.036,.036,0,Fe,0,.52,.15).ball(.085,.115,.1,"#f2a07c",0,.365,.16),t.panels.push([.8,.11,Qe(256,36,(n,s,r)=>{n.fillStyle="#fffdf8",n.fillRect(0,0,s,r),n.fillStyle=Fe,n.font='24px "DM Mono", monospace',n.textAlign="center",n.fillText("news.example",s/2,26,s)}),0,.11,.116]),{single:!0}}},Hi={};Mh={ad:"#dc2640",spy:"#b57a43",germ:"#7a50c4",mask:"#efe6ee"};xv=`
uniform float time;
varying vec3 side;
varying float low;

void main() {
  vec3 at = position;
  low = clamp(1.0 - at.y / 0.8, 0.0, 1.0);
  float wave = sin(atan(position.x, position.z) * 5.0 + time * 0.07);
  float hem = low * low * low;
  at.xz *= 1.0 + wave * 0.10 * hem;
  at.y -= (0.5 + 0.5 * wave) * 0.17 * hem;
  at.x += sin(at.y * 4.0 - time * 0.12) * 0.07 * low;
  side = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
}`,_v=`
uniform vec3 color;
uniform float opacity;
varying vec3 side;
varying float low;

void main() {
  float rim = 1.0 - abs(normalize(side).z);
  gl_FragColor = vec4(mix(vec3(1.0), color, 0.10 + 0.55 * smoothstep(0.45, 1.0, rim)) * 0.5, opacity * (0.74 + 0.24 * rim) * (1.0 - 0.50 * low * low));
}`,jf=1;vv=(i,t,e)=>Qe(256,160,(n,s,r)=>{n.translate(s/2,r/2),n.beginPath();for(let a=0;a<28;a++){let o=a%2?.74:1;n.lineTo(Math.cos(a*ae/14)*s*.48*o,Math.sin(a*ae/14)*r*.47*o)}n.closePath(),n.fillStyle=t,n.strokeStyle=Fe,n.lineWidth=7,n.lineJoin="round",n.stroke(),n.fill(),n.rotate(-.08),n.font=`46px ${Vi}`,n.textAlign="center",n.textBaseline="middle",n.lineWidth=9,n.strokeStyle="#fff",n.strokeText(i,0,4,s*.68),n.fillStyle=e,n.fillText(i,0,4,s*.68)})});var Xi,ad=Pn(()=>{Xi=Uint8Array.fromBase64("tBUAAEwmAAAqBAAArwAAAAAAhwAAAJH/IQAAAFj/rf8AAGX/YP8AAL7/ZP8AAEEAqv8AAKAAIQAAAKUAhwAAAG8ApQBGAAAAfgBIAJz/JABOAGf/u/9VAHT/dP9aAMP/eP9bADoAuP9XAJAAIwBPAJUAfgBJAGMAnADmAP7/dwDoAKr/KwDuAHv/0//2AIn/lf/8AMr/mf/9ADAA0f/5AHgAKwDxAH4AdgDqAFEAoQDUAQAAgADZAbj/QADhAZD/9P/oAZv/vv/tAdP/w//qASoA8f/jAWgAPwDbAW4AfwDWAUYArQDJAggAjADNAsj/UwDSAqL/DgDXAqz/3P/ZAt7/4v/WAi4ADADRAmYAUgDMAm4AjADJAkcAtgC8AxAAlQDBA9X/YQDFA6//IADIA7n/8P/IA+n/9f/FAzQAHgDBA2gAYQC9A3MAlAC8A0oAuQCwBBsAmgCyBOP/aAC0BL3/KQC0BMj//P+zBPb/AQCwBD0AKACuBG8AZwCtBHoAlwCuBFEAsQDxBSYAkADzBfL/YgD0Bcz/KADxBdn//P/uBQIAAQDrBUYAJgDpBXQAYgDrBYAAjQDuBVgAnQA0BzkAfQA0BwgAUgAyB+T/GwAuB/D/8P8pBxYA9v8nB1cAGQAoB4EAUQAsB48AegAwB2gAeQB4CD8AWgB1CBEAMgBxCO////9rCPv/1f9lCB4A3f9lCFsA/f9oCIMAMgBuCJEAWAB0CGwAPgAKCkEAJAAGChUA//8ACvf/zv/6CQAAqv/2CSIAsP/4CVoAzP/8CYEA/f8DCosAIQAHCmoADQBJCzQA9v9ECwsA0/89C+7/pv84C/n/g/81CxgAiP84C0wAo/8+C28A0f9FC3kA8v9IC1oA1f/YDBkAwP/TDPP/n//ODNr/d//LDOT/WP/LDP//W//PDC4Adf/UDEwAnf/YDFcAvP/ZDDsAuf9gDvD/qf9cDs7/i/9aDrn/aP9bDsD/TP9dDtj/T/9iDgEAZf9lDh0Aif9mDiYApv9kDg8AvP/tD7//sP/qD6L/lv/qD5D/d//sD5X/YP/wD6r/Yv/0D87/df/2D+b/lP/1D+7/rf/xD9r/3f97EZH/0/96EXn/vf97EWr/pP9/EW//kf+EEX//kf+HEZ3/o/+HEbD/vP+EEbf/0P9/Eaf/GQAKE2z/EwAKE1n/AgANE07/7/8RE1H/4P8UE13/4P8VE3X/7v8UE4P/AQAQE4n/EAANE33/ZACbFGf/YQCcFFv/VgCfFFT/SQCiFFX/PwCjFF7/PgCjFG7/SAChFHf/VACeFHv/XwCcFHP/tQCBFoH/tACCFn3/sACDFnr/rACDFnv/qQCEFn7/qQCDFoP/rACDFob/sACCFof/swCBFoX/iQC0BRwAVADyBf3/HwDNBSkATwCiBU0A9gDWB5cBxwD5B3YBnADlB6ABxQDFB8EBgAGTCrIDWwGxCpkDNQGbCrUDWAF9Cs8DcAHtDPkFVAEADeMFNgHtDPUFUQHYDA0GVAFtDp0HcwCXBiIATABeBv7/IgBbBjkASACRBloAU/9fCFL/K/82CDH/Bf84CGL/KP9eCID/uP3SCij+l/2vCg/+ev2wCjb+lf3PClD+GPzbDCv9Avy/DBv98Pu4DDr9A/zUDE/9lfoJDqT8YwBwBzMANwCeBwkAEgCpB0AANwB/B2QAnAGPCQABdgGyCd4AVQG4CQwBdgGaCS4BjgM8DNUBcQNaDL0BVwNiDOEBcANFDP4BaAWNDskCVQWmDrkCPQWqDtICTgWPDucCmQYhEL4DWgAvCEMAJwBPCBwA//8iCDkAKgALCF8AkP9mCroBZ/9xCpABQ/9TCqwBZv9HCtQBYP47Dc0DQP5FDawDI/4nDb4DQf4cDd8D4vzKD3wFy/zOD2EFtfy3D24Fy/yxD4oFQ/vaETQHRQDdCD8AFAC/CBwA6//gCD4AEwD/CF8A/f/oCr7+0//LCqL+sP/eCsX+0//5CuD+iP+KDcH8aP91Dav8Sf+HDcL8Z/+fDdr8cv+0D6n6Wf+jD5r6Qf+0D6n6Wf/HD7r6hP/5EBb5KACXCTsA+v++CRcA1v+wCUYA+/+QCWEA1QDeC3YBrwD6C1oBjwDwC4ABrwDXC5sBPwL/DjIDIgIXDx8DBwITDz0DIgL6DlQDagOxEf4EVAPEEfAEPgO+EQUFUgOpERYFGwTHE4kGBgBkCjcA5v84ChUAzP8qCkIA5P9MCmQAKf5tDL//Df5MDKH/9v0+DMj/Df5bDOb/mvv2Dvj+iPvYDuH+cfvODgD/gfvrDhj/Ovn6EMr9L/niELv9G/nbENH9Jfn0EOL9jvcuEqj89f+6Cj8A0//DChAAs//pCjIA1f/iClgAegEEDTP/WQEJDQ3/QAEmDSn/XQEkDUz/OwP5D7j9IQP9D5z9DQMWEK/9JgMUEM79SAVWEk/8NAVaEjn8JQVuEkf8OAVsEmD8BgdJFHL72/+jCzUAuP+sCwoAmP+HCygAuv+EC0oA3v6HDWMBvf6NDUEBo/5wDVgBwP5qDXcBq/0WEDIDjf0dEBsDef0GECsDkf38D0QDoPzkEToFifzqESoFevzXETMFj/zMEUUF6PtGEw8Hvf+PDBkAnf9wDAAAfv92DCIAm/+VDDwA8v7eDr/+1f7GDqn+uf7NDsb+0v7kDtz+Df4CEuD89f3wEcz83f37EeH88v0MEvT8YP2sFIr6T/2cFH76PP2jFI76TP20FJv6f/zSFvL4r//wDA8AkP8TDff/dv8ODRgAkP/vDC4AuAAjD0EBnQA9Dy0BhQA7D00BnQAjD2EBbgLxEf8CWgIIEvECRAIEEggDVgLsERcDlQMXFPIEhgMoFOcEcwMiFPYEgQMQFAIFZASaFXAGov/RDf//h/+6Dd//c/+nDQAAhf+5DRwAGf6jDwMAAf6TD+f/7/2BDwIAA/6PDx0A/PvlEYgA6/vWEXMA3/vDEYYA7vvQEZ8A3vmlE+AA0/mYE88AyvmJE94A1PmVE/EAJvi0FOIAn/9+Du//gP92DtL/Z/+RDub/g/+gDv7/NgATEPn+HAAOEN/+BgAiEPH+HAAnEAv/3ABSErP9xwBMEqD9tABdEq39yABjEsL92AFOFHr8ygFNFGn8vAFaFHL8ygFcFIX8sALTFbH7ov8/D9P/hf9XD7r/b/9HD9b/hv80D+X/8f8QESgB2f8jERcBw/8XES0B2P8GETwBvwBUExMDqwBmEwoDmwBfExwDqwBNEygD7QFFFegE3wFTFeIE0QFOFe8E3QE+FfcEsgKtFnkGqv9NELD/k/80EKH/gP86ELj/lv9SEMf/6/7wEZf+1v7fEYj+w/7mEZ3+1v73Eav+LP4wFAz9Gv4hFAL9C/4mFBP9Gf41FB79Nv0YFnH7Kv0MFmr7Hv0PFnf7Kf0cFn/7HPysF1f6tP/BEKL/o//XEIz/k//iEKT/pP/PELf/LQF1Esb/GwGFErT/EAGQEsr/HgGCEtv/KgPqFJL/GgP0FIX/EgP/FJX/IAP3FKX/KwUVF1j/IQUfF07/GQUnF1r/IgUdF2f/jgatGFn/y/+bEZD/uf+aEXv/p/+IEYz/t/+JEaD///4UEwgA7/4RE/T/3/4EEwIA7v4GExYAmf0dFZQAjv0XFYIAgv0LFY4AjP0QFZ8APvzMFtgANfzIFssALPy+FtMANPzCFuEASfvaFxQB4v8VEoT/0P8NEnP/v/8gEnz/0P8pEpD/gwCEE3T+cwB+E2L+ZACNE2z+cgCSE3z+cQFzFev8YgFtFd/8VgF5Feb8YwGBFfP88AEgFwf75QEaFwD73AEjFwX75gEqFw77RAJvGIX5CADxEmr/+P8CE1v/6v/+Em//9//xEnr/xQBNFAAAtwBaFPX/qwBZFAYAtwBOFBAAxgEnFsMAugExFrwAsQEyFsgAuwEoFtIA3wLPF4YB1wLXF4EBzwLXF4oB1wLOF5EBwgNJGXoCIQCBE2n/EgB7E1v/BQBzE2n/EQB5E3f/cv89FVr/Zf83FUz/WP8zFVn/Y/85FWf/gP53F+r+dv5xF97+bP5uF+n+dP5zF/T+hf1vGbD+ff1rGaj+dv1oGbD+fP1sGbn+svzmGs7+UwByFGf/SQB5FFn/PwCEFGf/SwB7FHL/NgHnFSr/KgHsFR//IgHyFSr/LAHuFTX/VwLUF+b+TgLYF93+SALeF+b+UALbF+/+dgOHGSj+bwOJGSH+agOPGSf+cQONGS/+WQThGrD9agDhFGr/XwDoFF//UgDiFGv/XQDcFHT/aQA/Fvf/XgBDFu3/VQA+Fvb/XwA6Fv//IwAmGOQAGgAoGNsAEwAkGOMAGgAiGOsADgD7GcMBBwD+Gb4BAAD7GcMBBwD4GckBGwCNG4oCmgDYFXb/jQDRFWz/ggDTFXj/jQDZFYL/OwDWF43+MgDSF4X+KwDVF43+MgDYF5T+JQC2Gcb9HgCzGcD9FwC2Gcb9HgC5Gcz9JgB7G8z8IAB4G8b8GQB7G8v8IAB+G9H8VgDsHAj8xQB+B2oBtACjB04BtACfB4sBKANCCXEBFwNRCWMBGgNRCYIBiAQqCzwB/gC0CEIC7ACxCBkC7ACLCEQCuf4PCkQDq/4OCjADqP79CUcDc/2ZCykEOgHiCQ0DMQH6CS8DMQHGCSkDRgMZCssDOwMiCtsDRQMKCtwDKgVPC6UEbAHYCvEDVAHaCtIDVQG7CvcD6/+UDCQF3f+UDBUF2v+HDCkFnP6PD2gGZgGgC7sEUgG7C7AEUgGoC9cE1wPeDZEFzAPtDYwFzwPmDaEFHQayDyYGYwEFDRQGTwEPDQAGTwHvDBUGcwAnDj0HaQAqDjEHZQAeDkAHvf8xEG0IXAF+DY0GUQGUDZoGUQF0DaMGbwLtDUMHZAL1DUcHagLnDVAHQQMwDxYIYgERDjwHUAEhDjYHUQECDjgH2ABLDvsIzgBSDvcIzQBEDvsIpABED7sKbf8SCHv/Sf8eCF3/Sv/6B4z/jv5GCjABe/5JCiABe/42CjcBrP3JC6kCrf4qCfL+j/4jCdX+j/5FCf/+yf+dC/78t/+ZC/D8tv+pCwb9ZAA+DhD7+/1HCnf+4P1bCmD+4P0tCm7+xfz7CiIAufwDCxMAtfzsCh8AVvs1DJ0BaP0WCwf+TP0HC/P9TP0nCxT+wf0oDS/8sf0jDST8sf0xDTb8Qv6lD2/64fzMC7b9yvzEC579yvy5C8X99vqLDmj+6/qFDlv+6vqADnH+A/l8EJD+/vvhDCf96fvRDBz96fvlDDr9C/urDvX7APugDvH7//qrDgD83fnJD/f6ZftoDe/8V/tYDeH8V/tdDQH9vPlAD7/8svk5D7j8tPk6D8j8KfhrEf38BPu6DcX89vqoDcD89vq4Ddj8pfnqDvb7nvngDvP7nfnpDgD8aPj8Dw77gwGLCQ0BaAGGCewAaAGtCREBsgLXCtb/oALUCsH/ngLpCtr/pQOwDHz+CgJOCj8B6wFgCioB6wE1CkgBVAEHDC8DQwENDCIDQQH8CzYD9gDTDhMFLgPQC7wBFQPSC6ABFQPmC8kBkgUQD0YAhgUVDzcAhgUfD0wAFgd+EID/3AO3DAkCwQPNDAYCwQOjDAUCeAMJDXIEagMTDWsEaQP/DHQEnALDDs0GsgS+DX8CpATDDWUCpATXDYYCgAY/D9MBdwZDD8YBdQZLD9cBDwjQEc4AewW4Dt8CZgXIDtYCZwWrDukCfwW9Dy4EcwXCDygEcwW2DzQEaAVcEX8F5AUyDzID1AU3Dx8D1AVADz0DRwcNEcICPwcSEbkCPgcVEcgCpQiiEnoCZQbPD4sDVAbcD4UDVAbKD5gD+QZFEdoE8AZMEdcE8QZDEeIESgfiEikGmf8MCnsBev8nCnABev8DCpcBdgE+DTUEZQFNDTAEZgE9DUYEhwPjEG4G7/62C5oC3f6WC5EC3f6uC7sCNfxYDf0BKvxHDfkBLvxQDQ8CjfphDuUBiv6fDF4Dcv64DFADc/6kDHcDowDkDzMFlQDvDywFlADkD0AFSQLIEy8H9v3cDSoE4v3HDRsE4v3TDUIECfwMEHQD//v/D20D//sFEIEDF/p5ET4DaP3GDtEEUv3XDsQEUv3EDuMEp/4SEgoHm/4aEgQHmv4PEhMHVf9iFV0JpvwPELMFlPwLEJ8FlPwAEL0FN/scEm8GLvsZEmUGLvsUEnUGtPkeFMYGBvziEGYG9PvrEFsG9PvcEHIGPvyyEroHNPy4ErUHNPyvEsEHWvwSFAIJZvu+ERsHXPu7EQoHXPutER8HJ/ryEtMHH/ryEssHH/rrEtYHFvkKFboI4v+5CtH+2P+VCuL+2P/ECvb+af01C979Xv0lC+b9Yf08C/L9Avt4DMr8uv+wCyT+rf+7CwL+rf/TCyj+nwKcDVX9lgKgDUP9kQKqDVn9cAX5Ebz8jP8PDRP9eP/1DBz9eP8bDS39bf3wDUD7Y/3hDUX7ZP31DU/7Qfv5DpP5dP8FDkf8YP8FDi/8YP8bDk/8JwEcEKL6GgEbEJf6HAEoEKb6bQICErf4bP/pDm77W//SDmv7W//pDoX7//0mEJf69f0bEJX69/0lEKT6pvyYEev5aP9zD+X6V/9zD9D6WP+GD+z60QDtEOr5yADvEN/5yAD4EOz5AAIREsn4ev9HEPL5af85EO35af9QEP/5H//+ENj4Ff/3ENf4Ff8DEd34ov5nEdn3hv+nEH35dv+cEHX5d/+yEIL51/8PEp73zv8MEpj3zf8UEqL3BwDzE3P20AATDKoBwgD+C40BwgAtDJQBfwOyDH8AfQOqDG0AdAO/DHQABQbhDnD/TAEoDS4COQEjDRECOQEKDTQCt/79DsEDq/77DrIDrf7sDsMDUPxxEE0F5AFTDtwCzwFdDsQC0AFmDuwCyATYEWwCvgTgEWACvQTjEXQCqgdbFAQChgLFD7YDcALND6MDcAK2D8EDpAHkEVwFlwHmEVMFmAHaEWEF9ABaEx4H7wK3EFwE5gLMEFAE5gLFEHEEXQWAEm0EUgWJEmgEVgWIEngEoQfxFQMEWQOqEfsESAOyEesESQOZEf4EJQJYE+4GGwJbE+UGGgJRE/AGlgHZFDoIuAOkEq0FrAO1Eq4FrAOfEr4FWgXQEygHUgXZEyoHUwXPEzIHPQdOFWoICwSAE1YG/QOLE08G/QN1E1kGpgNkFB4IngNoFBkInQNdFB8IVgN0FcoJEP5rDM///f1yDLD//f1MDMn/lvyTDScBivyYDRgBhfyIDSgBXPt0EJ8Cj/3qDJr/c/3UDJf/c/3/DJT/6P1BDan82f02DaP82P1LDa38Zf6QDwH6/fuCDiD/5/uCDgr/5/tvDiv/X/q3ETQBUfq5ESkBUvquEToB6vjJFDwDQ/srD9H+LPsdD8b+LPs4D93+/frZEAD98PrREPv88PrdEAn9hPpIEzP78flUEC7+4vlLEBv+4vlCEDr+iffkEiz/f/fgEiP/gffaEjL/Iva4FCYABvkVEaf99fgHEZ/99fgaEbT9T/gdE6f7RfgWE6T7RfghE677qPeCFLb5dviJEUf9a/h8ETv9a/h9EVP9u/byEkX9tfbqEj/9tfbrEk39lPXQEyL9//fjEe788vfXEej88vfjEfv84vaqE9T72/akE9D72/aqE9v7B/a6Fa/6MwG8DFX/FgGmDEv/FwHKDGX/yQATDkT9uQAIDj/9uAAdDkr9rgDiDkX7EwIeDp7+/gE1DpD+/wEmDrb++wNpEKv/8AN1EKT/7gNrELj/pgWvEhMB8wKYD/H93QKJD+P93QKsD+/9mgNWECD8jANOEBf8igNhECL85QP/ER36kQNqEG39ggN+EGH9ggN1EIL9sAWnEr39pgWwErf9qAWuEsj9CQeBFMH9gASDEdD8bQR4EcT8bQSLEd38VwRDFJf6TAQ/FJH6TARJFJ76UwS6Fpr4GAUsEmf8DwU3ElX8EAU+EnH89AaUE0n87gaaE0D86wacE0/8kQimFiX8LgZVE977HwZUE9L7HwZfE+f7+QadFZj68QacFZL68QajFZz6rAdBFz35yQb6E5X7wQb+E4b7wQYIFJr7IgjeFDD7HgjiFCf7HQjoFDL7ywg9FQv7xwhBFQL7xwhGFQ374/43DSgB2/5XDTIB2/4zDUgB5wDaDesB3ADoDfAB4ADXDf0BnwJxD8QCi/4XDr0Bev7/DbEBev4PDtYByPv3EMwAu/vsEMYAvvvxENkA/PhcFJoA8f1aD7AC2/1sD6YC3P1WD8ICpv5EEVMEmv5MEU4Emf4/EVsEFP/oEhEGWf2NELUDS/2EEKEDS/17EL8DCfuKEi4EA/uDEiQEAfuAEjQEt/h1FEYEGP38EDwEBf0GETAEBf33EEoE6v07FBcG4P1DFBIG3/06FB8G1/5YFtUHo/zMESMFl/zNEREFl/y5ESIFWfu9EggGUvu/Ev8FUPu1EgkGLPp9FOQGYvxUEtMFUvxeEswFUvxNEtwFsPxoFNUHp/xtFNEHp/xkFNoHtPz4FQ8JAPwgE+UG9/srE94G9/sWE9wGzPpQEwcIyfpWEwAIxfpLEwMILfoFFNEI7f7HDtP+2P7BDrz+2P64DuP+zfxDEnD/wvw9EmX/wvw5Enj/xvqfFG8ApP68D0H+j/6vDy/+j/7RDzv+/P/qEJX78f/jEIv77//0EJb7ZgEqEy/5UP7oEJH9Qv7aEHz9Qv7VEJ79//pYE9z9+fpPE9L9+PpME+P9/vfJFDX++/0bEsf86P0VErf86f0mEtL8wP4iFcf6tf4fFb/6tf4oFcz67f6HF834oP2JE4z7k/14E4P7k/2BE537hvtUFeP6gftKFd/6gPtQFez6pflyFu35Xf2dFJb6Tf2VFIv6Tf2lFJ76sv2UFgr5qv2RFgT5qv2ZFg75F/6dFzP4+vymFdH57/yZFcz57/ykFd75zvsFFw75xvv+Fgv5x/sEFxf5gPq+GH34oPyTFh/5lPyKFh35lPyaFiX5K/xBF5n3I/w6F5n3I/xGF5331PuxFyf2rQAtD1cBnwAtDzwBnwBHD1gBEAOWEDMACAOYECUACAOkEDMATgXfEfr+XAFMEPkBRwFTEOkBRwE7EAACoQAYEuoDlQAdEuIDlQAQEu4D1P9DFM0FKAKhEdoCHwKQEckCHwKwEcgCvgQfEs0BvgQZEsIBtwQnEsQBHgdpFMEAmgJaEloDiAJhEkwDiAJMEmED2QHtEwcFzwHwE/8E0AHlEwkF2gAfFXsGCQMpEycEBQM2ExUEBQM9Ey4E1ATlE84DzgTqE8UDzwTuE9MDmQbeFaADnwM0FAsFkAM+FAQFkAMvFBUF9gNKFgMH7gNPFv8G7gNGFggH5gO+F+wI2AOeFG4F0AOrFHYF0AOXFHsFngUZFbEGmAUgFbQGmgUUFbgG/AYHFhwIOgRAFRYGLgRKFRQGLgQ6FR0GdAQKFlMHbAQPFk8HbAQGFlcHdwRXF34IPP5gD///Jf5yD/r/Jf5TDwsAxP5wEc0Ct/53EccCuP5qEdUCfv49FZcFdv0+ECUAYf0rECMAYv1JEDEA3vyZEQD+0vyTEfz90/ygEQf+sfwmFLr7gvxDEWwAcPxQEWEAcPwyEWgA1vu3EfcBy/u+EfIBy/uvEfcBXPteEpID2/vxEYcAy/vhEYUAy/v4EZUA0PoyEwr/x/oqEwj/yPo1ExP/1vkBFZT9+PqqEroA7/qzEqoA7/qaErIAOvk1E9UBNfk4E8sBM/ktE9ABs/dWFPoCtfm1E9sAqfmpE9gAqfm5E+cApfggFTX/nvgZFTT/nvgiFTz/UfceFuX9M/kLFOUAKvkMFNcAKvn/E+YAmfd3Fc0Blfd2FcUBkvdwFc8BmfYHF1ACnfhvFN8AlvhkFNkAlvhqFOoAifctFZEAhfckFY0AhPcpFZkAjPaeFQgAEwDzDwf/BwDbDwv/BwD3Dx7/Of67EML9Mf6vEMT9MP6+EM79dPxtEWP8bgD8EHD+YAAJEWD+YAALEX3+HgKyEkn+FwK4EkH+FgK5ElH+xQOGFHT+vgAHEt39rAD7Edb9rAAQEuf9TQAdFLz7QwAYFLf7RAAgFMP7GQC0F4f57QCHEon94wCYEoH94wCPEpn9DwKDE/j9CAKLE/T9BwKGEwH+BAPCFKr+iAG8E9P8egGzE8v8egHCE938QwFmFXT7OwFiFW/7OwFqFXn77gD5Fhr6wwEuFIn8uQE3FH78uQE4FJP8TAPUFS38RgPYFSf8RwPbFTP8ugRiF8f7UAIlFQv8RQIfFQP8RQIpFRL8UQKeFuP6SQKaFt36SQKiFuf6cQK+F9b5iAKBFdv7gQKFFdD7gQKLFd770ANwFo37zAN0FoT7zAN4FpD7GQX6Fl373P/3ECYB0//0EA8B0/8NESEBFwLHEVIAFALHEUYAEALTEVAAQAQ4E5//IAC4EbYBDwC9EaYBDwCoEboBKP/1EugCH//2Et0CHv/rEuoCCf5pFMgDcQCcEn0CaQCuEnQCaQCmEo0CIgKJE7ICHQKSE60CHQKPE7sCzwODFPwCygCAEzoDvACBEysDvQBzE0ADr//PFCAEqP/OFBgEqP/GFCMEqf69FQAFbgGBFDEEZAGPFCwEZAGFFD8EDgMdFtwEBwMkFtkECQMgFuUEpwTiF1YF9gFjFQgF6wFpFf8E6wFaFQwFawGIFjcGYwGLFjAGYwGCFjkGFwHCF2QHOgLXFYgFNALjFYsFNALVFZQFVgN3FhoGUAN/FhsGVAN3FiQGfATWF3QGpQKKFlEGnAKRFlAGmwKDFlMG1ALwFl4HzAL2FlwHzQLrFmMHFAPvF18I5f7mEan+2/7fEZf+2/7TEbD+Wvw/FI3/Uvw9FIT/Ufw4FJH/DPokGfoAqP6WEiT+mv6VEhb+mv6jEiz+HADJFRv8EgDHFRT8EgDPFR/8CgHoGML5Q/7QE1P9N/7NE0X9N/7HE1z9KfwCFx/+I/z+Fhj+I/z8FiT++vlyGcz+C/5eFOb8/f1VFN/8/f1qFOf8ff5NFbb6df5HFbP6df5TFbf6h/7sFYn4m/01FTz8mP06FS38mP0oFTT8TfxmFYn8TPxpFYD8SfxeFYX8DPsIFrj8EP1IFk/7Bf0/Fkz7Bv1OFlT73fxnF5T51fxjF5D51fxsF5j53vzlGBD4svzVFu36q/zMFur6q/zUFvb6m/sOGAf6lfsIGAT6lPsPGA76ovq2GQj5MvyWF2X6K/yOF2X6K/yYF2z6SvtOGEr5RPtGGEz5Q/tRGFL5cPqVGDX4FQFsEsT/BAFfEsD/BQF2Esz//ADdE3/98wDZE3r98wDjE4P9SQEgFkj7sQErE7z/ogE1E7X/ogEeE77/hgE3FLcBfgE9FLMBfQEzFLsBuwE+Fp4D7gKrFJv/4QKpFJD/4QK1FKL/swMMF8P9qwMKF739qwMSF8f9fARbGQj8gQNVFYb/dQNgFYf/dQNMFY3/HQRTFqYBFARYFqQBFgRPFqwB7QS0GIcDWAQ8Fnf/UAQ4Fmv/UARIFnP/mAUJF0X+kwUGFz3+kAUPF0X+fgbaGAn9CAX3Flz//QT+Flb//QT2FmT/JgZzGaAAHwZ6GZwAHwZ0GacAOQc1G/UBtwW3F1r/rwW6F1L/sAW+F2D/Kwe0Ger+JQe4GeL+JAe6Ge/+Kgj6Gsj+OAZGGFb/MQZOGFb/MQZDGF3/+QboGC8A8gbvGC8A9AbmGDcA2gf4Ge4A9P4VEwgA5f4fEwEA5f4MEw4A6f4yFF0B4f42FFgB4f4tFGEBqP5wFZoClf6fEygAif6SEykAif6nEzEAtP12FGP+rP1vFGP+rP16FGn+wfzcFb381v21FHYAyv3AFHIAyv2vFH4AA/7NFeoB/P3RFeYB/P3IFe4B9f12F0wDYP1aFZYAWf1MFZUAWf1YFaMAxvuEFtT/wPt9FtL/wfuEFtz/c/pTGNj+pfxDFsEAmvxIFrsAmvw9FscAo/ziFywCm/zmFycCm/zeFzECbvwAGf0CGvzvFt4AFfzoFtYAFfznFuUA9vrpF98A8PrkF9kA7/rjF+UA6PlYGRIB0ftDF/QAyvtEF+wAyvs8F/YAMPtNGNwBKftOGNUBKftHGN8BifrFGakCkPuPFwABjPuGF/0AjPuMFwgBa/pSGK4AZvpKGKsAZvpQGLYAb/ksGT8AXwBNE5X+VgBAE53+VgBVE6L+HP++E8j9Ff+4E8v9Gf/CE9H92P34FB396QBrFLH94wB6FLH94wBtFMD9sgJRFR3+rQJaFRz+sAJTFSb+eQTOFmz+GAHWFGn9DwHJFGX9EAHSFHb9d/86Fnv8cf8zFnf8cP86FoL8mv6AF7v7cAGbFcj8bQGTFb38bQGkFb38tQLIFVL8tALCFUr8sALOFUv86QOKFs37sQFfFuH7qAFYFt77qAFlFuf7PgGZF3v6NgGUF3j6NwGbF4L6gwDHGVP53wH0Fjn71wH0FjD71wH8Fjv74AIOGFD62QINGEj62gIVGFL64gMEGZX5GQK/F1H6EQK6F036EQLFF1P6ZAJuGD75XAJpGDr5XAJzGEH5bgIKGTX4PAI7GMH5NQI5GLv5NQJCGMP5xAIXGdX4vQIUGc/4vQIdGdj4GwMXGtH3mwAZFPL/lQANFOn/lQAhFOX/PwI8FO7+PgI1FOf+OQJBFOj+sQOaFZr9OQEzFWEALwE4FVgALwEqFWMAkQBgFrsBigBiFrUBiQBaFr4Bs/8bGOUCmQHhFa0AkgHiFaEAkgHsFa4ArwLaFgIAqgLbFvn/qALhFgQA4QOxGKj/+AF9FuwA7gGDFucA7gF1Fu0AwAEFF/0BuAEKF/kBuAH/Fv8BfQGGFwIDfQJUF0sBfgJMF1EBfAJMF0QBlgOVFwIBmwOOFwcBmAOOF/sArQSQGMEA0QLBF4EByQLGF3wByQK7F4IBegKaGPsCcgKeGPcCcgKUGP4CVwJFGeUDKgNMGNcBJANSGNMBIwNMGN4BFgStGXwCDwSzGXkCEASvGYQCFQUgG9wCwAM7GXECuAM+GWwCuAM4GXcCAATvGp4D+AP0GpoD+APsGqQDbwQYHKwEjP/rFF3/gf/uFFT/gf/kFGT/6v7bF1YB4v7eF1EB4/7XF1sB5f41Gm0DK//TFTj/If/LFTz/If/cFTv/kf7xFQH+if7rFQP+i/72FQf+/f27Ft78xf7IFgz/u/7LFgX/vP7BFhD/N/5SGHoAMP5VGHMAMP5MGH0ATf3AGb0BSv7ZF9v+Qv7RF9v+Qv7eF+H+av0mGTj9Yf0hGTb9ZP0oGT/9GfxKHOf7zf3XGML+xv3VGLv+xv3QGMb+hPy4Gqz/ffy4GqX/ffyxGrD/Mfs6HIMAj/1UGbD+iP1NGa/+iP1WGbf+4/wfGrT93PwZGrL93PwiGrv9TvxVG8n8Nf34Gbr+NP3xGbT+Nf3xGcH+Y/w5Guj+XfwzGuP+YfwzGu/+lPsWGzz/z/y8Gsf+yfy0Gsf+yfy+Gs/+zPuOG//9xvuGG/79xvuPGwf+6/qKHA/9BwGlFTf//gCfFTP//gCsFTn/BAHeFlf9/ADZFlP9/ADiFlz9vwB+GZT7oQGmFg7/mQGuFgz/mQGlFhb/tQIoGPj/rgIuGPX/sAIoGAEA4gNmGr8AEAJlF/X+CAJfF/P+CAJqF/r+0QEHGOb9yQEAGOX9yQELGOr9rQFXGNL8awL7F9H+ZwIEGNL+ZwL7F9r+3wOTGKT/2wObGKX/2gORGK3/LwVXGYoAAwPdGHT++wLZGG/++wLjGHf+IgOxGWb9GgOsGWL9GgO1GWr9HgOqGl/8iAOkGR3+ggOpGRj+ggOnGST+iQTvGk/+gwT1Gkr+gwTzGlb+hgUlHGz+7AM3Gu795gM1Gub95gM/Gu39lgTUGjz9kATRGjT9jgTaGj39FwUYHHn8MwSfGsX9MASmGr79MASnGsv9OQVCG7b9MgVHG7D9NAVIG7z9DQaqHHf9YwApFvD/XQAvFuj/XQAvFvb/5AG5FxIA3wG/FwsA3QG+FxgAPwNxGVQASQD/FlQAQwD+FkwAQwD4FlcAy/5lGDYBxf5kGC4Bxv5dGDgBg/1dGR8CLQDCF7QAJwDHF64AJwDFF7sAxAHvGUMBvgH1GT4BvQHxGUoBLgO7G+MBGwBxGAcBFwBtGP8AFwBpGAoBgv6bGWwBfP6ZGWQBfP6UGXABkP20GtwBFQAPGVEBDwAYGVEBDwAPGVoBKQHNGRMCJAHWGRICJAHNGRsCKQJgGrkCDgANGs4BBgATGsoBBgAGGs0BtP9iGpsCrv9mGpQCrP9dGpsCNv9JGz0DFgCvGhwCDwC1GhkCDwCtGiICqADcGyQDoQDjGyEDoADaGyoDLQHaHDQEHwBYG3ACFwBeG24CFwBSG3ICEgClGyYDCgCqGyIDCgCfGygD6P8KHMoDRwB4F7v+QwBzF7P+QwBwF8D+X/6wGOD+W/6rGNj+Wf6pGOT+efywGpn+LgCeGDv+KACeGDP+KACnGDz+bgHfGVH9aAHfGUn9ZgHlGVP9oQIBHMP8JwBCGfj9IgA9GfL9IgA8Gf79F/9iGg3+Ev9dGgb+Ef9dGhP+Cf60G8r9IwDyGaf9HQDuGaH9HQD6Gab90wBvGtr8zgBsGtL8ywB2Gtn8hwFvGyv8JQDrGhr9HgDkGhn9HgDuGiD9Lf/7G+b7Jv/0G+X7Jv/9G+77bv43Han6KwCgG7n8JACbG7T8JACmG7v8aAAxHNn7YQAtHNP7YQA3HNv7wwD7HA77NADtG4n8MADoG5H8MAD0G4/8NP8DHN77Lf//G+P7Mv8KHOT7Qf7fHCf7VwDDHB78TwC/HBn8TwDKHB/8sQBHHVv7qgBEHVT7qQBNHV37CgFIHpL6AAABAAoAAAAKAAkAAgALAAEAAQALAAoAAwAMAAIAAgAMAAsABAANAAMAAwANAAwABQAOAAQABAAOAA0ABgAPAAUABQAPAA4ABwAQAAYABgAQAA8ACAARAAcABwARABAAAAAJAAgACAAJABEACQAKABMACQATABIACwAUAAoACgAUABMADAAVAAsACwAVABQADQAWAAwADAAWABUADgAXAA0ADQAXABYADwAYAA4ADgAYABcAEAAZAA8ADwAZABgAEQAaABAAEAAaABkACQASABEAEQASABoAEgATABwAEgAcABsAFAAdABMAEwAdABwAFQAeABQAFAAeAB0AFgAfABUAFQAfAB4AFwAgABYAFgAgAB8AGAAhABcAFwAhACAAGQAiABgAGAAiACEAGgAjABkAGQAjACIAEgAbABoAGgAbACMAGwAcACUAGwAlACQAHQAmABwAHAAmACUAHgAnAB0AHQAnACYAHwAoAB4AHgAoACcAIAApAB8AHwApACgAIQAqACAAIAAqACkAIgArACEAIQArACoAIwAsACIAIgAsACsAGwAkACMAIwAkACwAJAAlAC4AJAAuAC0AJgAvACUAJQAvAC4AJwAwACYAJgAwAC8AKAAxACcAJwAxADAAKQAyACgAKAAyADEAKgAzACkAKQAzADIAKwA0ACoAKgA0ADMALAA1ACsAKwA1ADQAJAAtACwALAAtADUALQAuADcALQA3ADYALwA4AC4ALgA4ADcAMAA5AC8ALwA5ADgAMQA6ADAAMAA6ADkAMgA7ADEAMQA7ADoAMwA8ADIAMgA8ADsANAA9ADMAMwA9ADwANQA+ADQANAA+AD0ALQA2ADUANQA2AD4ANgA3AEAANgBAAD8AOABBADcANwBBAEAAOQBCADgAOABCAEEAOgBDADkAOQBDAEIAOwBEADoAOgBEAEMAPABFADsAOwBFAEQAPQBGADwAPABGAEUAPgBHAD0APQBHAEYANgA/AD4APgA/AEcAPwBAAEkAPwBJAEgAQQBKAEAAQABKAEkAQgBLAEEAQQBLAEoAQwBMAEIAQgBMAEsARABNAEMAQwBNAEwARQBOAEQARABOAE0ARgBPAEUARQBPAE4ARwBQAEYARgBQAE8APwBIAEcARwBIAFAASABJAFIASABSAFEASgBTAEkASQBTAFIASwBUAEoASgBUAFMATABVAEsASwBVAFQATQBWAEwATABWAFUATgBXAE0ATQBXAFYATwBYAE4ATgBYAFcAUABZAE8ATwBZAFgASABRAFAAUABRAFkAUQBSAFsAUQBbAFoAUwBcAFIAUgBcAFsAVABdAFMAUwBdAFwAVQBeAFQAVABeAF0AVgBfAFUAVQBfAF4AVwBgAFYAVgBgAF8AWABhAFcAVwBhAGAAWQBiAFgAWABiAGEAUQBaAFkAWQBaAGIAWgBbAGQAWgBkAGMAXABlAFsAWwBlAGQAXQBmAFwAXABmAGUAXgBnAF0AXQBnAGYAXwBoAF4AXgBoAGcAYABpAF8AXwBpAGgAYQBqAGAAYABqAGkAYgBrAGEAYQBrAGoAWgBjAGIAYgBjAGsAYwBkAG0AYwBtAGwAZQBuAGQAZABuAG0AZgBvAGUAZQBvAG4AZwBwAGYAZgBwAG8AaABxAGcAZwBxAHAAaQByAGgAaAByAHEAagBzAGkAaQBzAHIAawB0AGoAagB0AHMAYwBsAGsAawBsAHQAbABtAHYAbAB2AHUAbgB3AG0AbQB3AHYAbwB4AG4AbgB4AHcAcAB5AG8AbwB5AHgAcQB6AHAAcAB6AHkAcgB7AHEAcQB7AHoAcwB8AHIAcgB8AHsAdAB9AHMAcwB9AHwAbAB1AHQAdAB1AH0AdQB2AH8AdQB/AH4AdwCAAHYAdgCAAH8AeACBAHcAdwCBAIAAeQCCAHgAeACCAIEAegCDAHkAeQCDAIIAewCEAHoAegCEAIMAfACFAHsAewCFAIQAfQCGAHwAfACGAIUAdQB+AH0AfQB+AIYAfgB/AIgAfgCIAIcAgACJAH8AfwCJAIgAgQCKAIAAgACKAIkAggCLAIEAgQCLAIoAgwCMAIIAggCMAIsAhACNAIMAgwCNAIwAhQCOAIQAhACOAI0AhgCPAIUAhQCPAI4AfgCHAIYAhgCHAI8AhwCIAJEAhwCRAJAAiQCSAIgAiACSAJEAigCTAIkAiQCTAJIAiwCUAIoAigCUAJMAjACVAIsAiwCVAJQAjQCWAIwAjACWAJUAjgCXAI0AjQCXAJYAjwCYAI4AjgCYAJcAhwCQAI8AjwCQAJgAkACRAJoAkACaAJkAkgCbAJEAkQCbAJoAkwCcAJIAkgCcAJsAlACdAJMAkwCdAJwAlQCeAJQAlACeAJ0AlgCfAJUAlQCfAJ4AlwCgAJYAlgCgAJ8AmAChAJcAlwChAKAAkACZAJgAmACZAKEAmQCaAKMAmQCjAKIAmwCkAJoAmgCkAKMAnAClAJsAmwClAKQAnQCmAJwAnACmAKUAngCnAJ0AnQCnAKYAnwCoAJ4AngCoAKcAoACpAJ8AnwCpAKgAoQCqAKAAoACqAKkAmQCiAKEAoQCiAKoAqwCsALAAqwCwAK8ArACtALEArACxALAArQCuALIArQCyALEArgCrAK8ArgCvALIArwCwALQArwC0ALMAsACxALUAsAC1ALQAsQCyALYAsQC2ALUAsgCvALMAsgCzALYAswC0ALgAswC4ALcAtAC1ALkAtAC5ALgAtQC2ALoAtQC6ALkAtgCzALcAtgC3ALoAtwC4ALsAtwC7ALsAuAC5ALsAuAC7ALsAuQC6ALsAuQC7ALsAugC3ALsAugC7ALsAvAC9AMEAvADBAMAAvQC+AMIAvQDCAMEAvgC/AMMAvgDDAMIAvwC8AMAAvwDAAMMAwADBAMUAwADFAMQAwQDCAMYAwQDGAMUAwgDDAMcAwgDHAMYAwwDAAMQAwwDEAMcAxADFAMkAxADJAMgAxQDGAMoAxQDKAMkAxgDHAMsAxgDLAMoAxwDEAMgAxwDIAMsAyADJAMwAyADMAMwAyQDKAMwAyQDMAMwAygDLAMwAygDMAMwAywDIAMwAywDMAMwAzQDOANIAzQDSANEAzgDPANMAzgDTANIAzwDQANQAzwDUANMA0ADNANEA0ADRANQA0QDSANYA0QDWANUA0gDTANcA0gDXANYA0wDUANgA0wDYANcA1ADRANUA1ADVANgA1QDWANoA1QDaANkA1gDXANsA1gDbANoA1wDYANwA1wDcANsA2ADVANkA2ADZANwA2QDaAN0A2QDdAN0A2gDbAN0A2gDdAN0A2wDcAN0A2wDdAN0A3ADZAN0A3ADdAN0A3gDfAOMA3gDjAOIA3wDgAOQA3wDkAOMA4ADhAOUA4ADlAOQA4QDeAOIA4QDiAOUA4gDjAOcA4gDnAOYA4wDkAOgA4wDoAOcA5ADlAOkA5ADpAOgA5QDiAOYA5QDmAOkA5gDnAOsA5gDrAOoA5wDoAOwA5wDsAOsA6ADpAO0A6ADtAOwA6QDmAOoA6QDqAO0A6gDrAO4A6gDuAO4A6wDsAO4A6wDuAO4A7ADtAO4A7ADuAO4A7QDqAO4A7QDuAO4A7wDwAPQA7wD0APMA8ADxAPUA8AD1APQA8QDyAPYA8QD2APUA8gDvAPMA8gDzAPYA8wD0APgA8wD4APcA9AD1APkA9AD5APgA9QD2APoA9QD6APkA9gDzAPcA9gD3APoA9wD4APwA9wD8APsA+AD5AP0A+AD9APwA+QD6AP4A+QD+AP0A+gD3APsA+gD7AP4A+wD8AP8A+wD/AP8A/AD9AP8A/AD/AP8A/QD+AP8A/QD/AP8A/gD7AP8A/gD/AP8AAAEBAQUBAAEFAQQBAQECAQYBAQEGAQUBAgEDAQcBAgEHAQYBAwEAAQQBAwEEAQcBBAEFAQkBBAEJAQgBBQEGAQoBBQEKAQkBBgEHAQsBBgELAQoBBwEEAQgBBwEIAQsBCAEJAQ0BCAENAQwBCQEKAQ4BCQEOAQ0BCgELAQ8BCgEPAQ4BCwEIAQwBCwEMAQ8BDAENARABDAEQARABDQEOARABDQEQARABDgEPARABDgEQARABDwEMARABDwEQARABEQESARYBEQEWARUBEgETARcBEgEXARYBEwEUARgBEwEYARcBFAERARUBFAEVARgBFQEWARoBFQEaARkBFgEXARsBFgEbARoBFwEYARwBFwEcARsBGAEVARkBGAEZARwBGQEaAR4BGQEeAR0BGgEbAR8BGgEfAR4BGwEcASABGwEgAR8BHAEZAR0BHAEdASABHQEeASEBHQEhASEBHgEfASEBHgEhASEBHwEgASEBHwEhASEBIAEdASEBIAEhASEBIgEjAScBIgEnASYBIwEkASgBIwEoAScBJAElASkBJAEpASgBJQEiASYBJQEmASkBJgEnASsBJgErASoBJwEoASwBJwEsASsBKAEpAS0BKAEtASwBKQEmASoBKQEqAS0BKgErAS8BKgEvAS4BKwEsATABKwEwAS8BLAEtATEBLAExATABLQEqAS4BLQEuATEBLgEvATIBLgEyATIBLwEwATIBLwEyATIBMAExATIBMAEyATIBMQEuATIBMQEyATIBMwE0ATgBMwE4ATcBNAE1ATkBNAE5ATgBNQE2AToBNQE6ATkBNgEzATcBNgE3AToBNwE4ATwBNwE8ATsBOAE5AT0BOAE9ATwBOQE6AT4BOQE+AT0BOgE3ATsBOgE7AT4BOwE8AUABOwFAAT8BPAE9AUEBPAFBAUABPQE+AUIBPQFCAUEBPgE7AT8BPgE/AUIBPwFAAUMBPwFDAUMBQAFBAUMBQAFDAUMBQQFCAUMBQQFDAUMBQgE/AUMBQgFDAUMBRAFFAUkBRAFJAUgBRQFGAUoBRQFKAUkBRgFHAUsBRgFLAUoBRwFEAUgBRwFIAUsBSAFJAU0BSAFNAUwBSQFKAU4BSQFOAU0BSgFLAU8BSgFPAU4BSwFIAUwBSwFMAU8BTAFNAVEBTAFRAVABTQFOAVIBTQFSAVEBTgFPAVMBTgFTAVIBTwFMAVABTwFQAVMBUAFRAVQBUAFUAVQBUQFSAVQBUQFUAVQBUgFTAVQBUgFUAVQBUwFQAVQBUwFUAVQBVQFWAVoBVQFaAVkBVgFXAVsBVgFbAVoBVwFYAVwBVwFcAVsBWAFVAVkBWAFZAVwBWQFaAV4BWQFeAV0BWgFbAV8BWgFfAV4BWwFcAWABWwFgAV8BXAFZAV0BXAFdAWABXQFeAWIBXQFiAWEBXgFfAWMBXgFjAWIBXwFgAWQBXwFkAWMBYAFdAWEBYAFhAWQBYQFiAWUBYQFlAWUBYgFjAWUBYgFlAWUBYwFkAWUBYwFlAWUBZAFhAWUBZAFlAWUBZgFnAWsBZgFrAWoBZwFoAWwBZwFsAWsBaAFpAW0BaAFtAWwBaQFmAWoBaQFqAW0BagFrAW8BagFvAW4BawFsAXABawFwAW8BbAFtAXEBbAFxAXABbQFqAW4BbQFuAXEBbgFvAXMBbgFzAXIBbwFwAXQBbwF0AXMBcAFxAXUBcAF1AXQBcQFuAXIBcQFyAXUBcgFzAXYBcgF2AXYBcwF0AXYBcwF2AXYBdAF1AXYBdAF2AXYBdQFyAXYBdQF2AXYBdwF4AXwBdwF8AXsBeAF5AX0BeAF9AXwBeQF6AX4BeQF+AX0BegF3AXsBegF7AX4BewF8AYABewGAAX8BfAF9AYEBfAGBAYABfQF+AYIBfQGCAYEBfgF7AX8BfgF/AYIBfwGAAYQBfwGEAYMBgAGBAYUBgAGFAYQBgQGCAYYBgQGGAYUBggF/AYMBggGDAYYBgwGEAYcBgwGHAYcBhAGFAYcBhAGHAYcBhQGGAYcBhQGHAYcBhgGDAYcBhgGHAYcBiAGJAY0BiAGNAYwBiQGKAY4BiQGOAY0BigGLAY8BigGPAY4BiwGIAYwBiwGMAY8BjAGNAZEBjAGRAZABjQGOAZIBjQGSAZEBjgGPAZMBjgGTAZIBjwGMAZABjwGQAZMBkAGRAZUBkAGVAZQBkQGSAZYBkQGWAZUBkgGTAZcBkgGXAZYBkwGQAZQBkwGUAZcBlAGVAZgBlAGYAZgBlQGWAZgBlQGYAZgBlgGXAZgBlgGYAZgBlwGUAZgBlwGYAZgBmQGaAZ4BmQGeAZ0BmgGbAZ8BmgGfAZ4BmwGcAaABmwGgAZ8BnAGZAZ0BnAGdAaABnQGeAaIBnQGiAaEBngGfAaMBngGjAaIBnwGgAaQBnwGkAaMBoAGdAaEBoAGhAaQBoQGiAaYBoQGmAaUBogGjAacBogGnAaYBowGkAagBowGoAacBpAGhAaUBpAGlAagBpQGmAakBpQGpAakBpgGnAakBpgGpAakBpwGoAakBpwGpAakBqAGlAakBqAGpAakBqgGrAa8BqgGvAa4BqwGsAbABqwGwAa8BrAGtAbEBrAGxAbABrQGqAa4BrQGuAbEBrgGvAbMBrgGzAbIBrwGwAbQBrwG0AbMBsAGxAbUBsAG1AbQBsQGuAbIBsQGyAbUBsgGzAbcBsgG3AbYBswG0AbgBswG4AbcBtAG1AbkBtAG5AbgBtQGyAbYBtQG2AbkBtgG3AboBtgG6AboBtwG4AboBtwG6AboBuAG5AboBuAG6AboBuQG2AboBuQG6AboBuwG8AcABuwHAAb8BvAG9AcEBvAHBAcABvQG+AcIBvQHCAcEBvgG7Ab8BvgG/AcIBvwHAAcQBvwHEAcMBwAHBAcUBwAHFAcQBwQHCAcYBwQHGAcUBwgG/AcMBwgHDAcYBwwHEAcgBwwHIAccBxAHFAckBxAHJAcgBxQHGAcoBxQHKAckBxgHDAccBxgHHAcoBxwHIAcsBxwHLAcsByAHJAcsByAHLAcsByQHKAcsByQHLAcsBygHHAcsBygHLAcsBzAHNAdEBzAHRAdABzQHOAdIBzQHSAdEBzgHPAdMBzgHTAdIBzwHMAdABzwHQAdMB0AHRAdUB0AHVAdQB0QHSAdYB0QHWAdUB0gHTAdcB0gHXAdYB0wHQAdQB0wHUAdcB1AHVAdkB1AHZAdgB1QHWAdoB1QHaAdkB1gHXAdsB1gHbAdoB1wHUAdgB1wHYAdsB2AHZAdwB2AHcAdwB2QHaAdwB2QHcAdwB2gHbAdwB2gHcAdwB2wHYAdwB2wHcAdwB3QHeAeIB3QHiAeEB3gHfAeMB3gHjAeIB3wHgAeQB3wHkAeMB4AHdAeEB4AHhAeQB4QHiAeYB4QHmAeUB4gHjAecB4gHnAeYB4wHkAegB4wHoAecB5AHhAeUB5AHlAegB5QHmAeoB5QHqAekB5gHnAesB5gHrAeoB5wHoAewB5wHsAesB6AHlAekB6AHpAewB6QHqAe0B6QHtAe0B6gHrAe0B6gHtAe0B6wHsAe0B6wHtAe0B7AHpAe0B7AHtAe0B7gHvAfMB7gHzAfIB7wHwAfQB7wH0AfMB8AHxAfUB8AH1AfQB8QHuAfIB8QHyAfUB8gHzAfcB8gH3AfYB8wH0AfgB8wH4AfcB9AH1AfkB9AH5AfgB9QHyAfYB9QH2AfkB9gH3AfsB9gH7AfoB9wH4AfwB9wH8AfsB+AH5Af0B+AH9AfwB+QH2AfoB+QH6Af0B+gH7Af4B+gH+Af4B+wH8Af4B+wH+Af4B/AH9Af4B/AH+Af4B/QH6Af4B/QH+Af4B/wEAAgQC/wEEAgMCAAIBAgUCAAIFAgQCAQICAgYCAQIGAgUCAgL/AQMCAgIDAgYCAwIEAggCAwIIAgcCBAIFAgkCBAIJAggCBQIGAgoCBQIKAgkCBgIDAgcCBgIHAgoCBwIIAgwCBwIMAgsCCAIJAg0CCAINAgwCCQIKAg4CCQIOAg0CCgIHAgsCCgILAg4CCwIMAg8CCwIPAg8CDAINAg8CDAIPAg8CDQIOAg8CDQIPAg8CDgILAg8CDgIPAg8CEAIRAhUCEAIVAhQCEQISAhYCEQIWAhUCEgITAhcCEgIXAhYCEwIQAhQCEwIUAhcCFAIVAhkCFAIZAhgCFQIWAhoCFQIaAhkCFgIXAhsCFgIbAhoCFwIUAhgCFwIYAhsCGAIZAh0CGAIdAhwCGQIaAh4CGQIeAh0CGgIbAh8CGgIfAh4CGwIYAhwCGwIcAh8CHAIdAiACHAIgAiACHQIeAiACHQIgAiACHgIfAiACHgIgAiACHwIcAiACHwIgAiACIQIiAiYCIQImAiUCIgIjAicCIgInAiYCIwIkAigCIwIoAicCJAIhAiUCJAIlAigCJQImAioCJQIqAikCJgInAisCJgIrAioCJwIoAiwCJwIsAisCKAIlAikCKAIpAiwCKQIqAi4CKQIuAi0CKgIrAi8CKgIvAi4CKwIsAjACKwIwAi8CLAIpAi0CLAItAjACLQIuAjECLQIxAjECLgIvAjECLgIxAjECLwIwAjECLwIxAjECMAItAjECMAIxAjECMgIzAjYCMgI2AjUCMwI0AjcCMwI3AjYCNAIyAjUCNAI1AjcCNQI2AjgCNQI4AjgCNgI3AjgCNgI4AjgCNwI1AjgCNwI4AjgCOQI6Aj0COQI9AjwCOgI7Aj4COgI+Aj0COwI5AjwCOwI8Aj4CPAI9Aj8CPAI/Aj8CPQI+Aj8CPQI/Aj8CPgI8Aj8CPgI/Aj8CQAJBAkQCQAJEAkMCQQJCAkUCQQJFAkQCQgJAAkMCQgJDAkUCQwJEAkYCQwJGAkYCRAJFAkYCRAJGAkYCRQJDAkYCRQJGAkYCRwJIAksCRwJLAkoCSAJJAkwCSAJMAksCSQJHAkoCSQJKAkwCSgJLAk0CSgJNAk0CSwJMAk0CSwJNAk0CTAJKAk0CTAJNAk0CTgJPAlICTgJSAlECTwJQAlMCTwJTAlICUAJOAlECUAJRAlMCUQJSAlQCUQJUAlQCUgJTAlQCUgJUAlQCUwJRAlQCUwJUAlQCVQJWAlkCVQJZAlgCVgJXAloCVgJaAlkCVwJVAlgCVwJYAloCWAJZAlsCWAJbAlsCWQJaAlsCWQJbAlsCWgJYAlsCWgJbAlsCXAJdAmACXAJgAl8CXQJeAmECXQJhAmACXgJcAl8CXgJfAmECXwJgAmICXwJiAmICYAJhAmICYAJiAmICYQJfAmICYQJiAmICYwJkAmcCYwJnAmYCZAJlAmgCZAJoAmcCZQJjAmYCZQJmAmgCZgJnAmkCZgJpAmkCZwJoAmkCZwJpAmkCaAJmAmkCaAJpAmkCagJrAm4CagJuAm0CawJsAm8CawJvAm4CbAJqAm0CbAJtAm8CbQJuAnACbQJwAnACbgJvAnACbgJwAnACbwJtAnACbwJwAnACcQJyAnUCcQJ1AnQCcgJzAnYCcgJ2AnUCcwJxAnQCcwJ0AnYCdAJ1AncCdAJ3AncCdQJ2AncCdQJ3AncCdgJ0AncCdgJ3AncCeAJ5AnwCeAJ8AnsCeQJ6An0CeQJ9AnwCegJ4AnsCegJ7An0CewJ8An4CewJ+An4CfAJ9An4CfAJ+An4CfQJ7An4CfQJ+An4CfwKAAoMCfwKDAoICgAKBAoQCgAKEAoMCgQJ/AoICgQKCAoQCggKDAoUCggKFAoUCgwKEAoUCgwKFAoUChAKCAoUChAKFAoUChgKHAooChgKKAokChwKIAosChwKLAooCiAKGAokCiAKJAosCiQKKAowCiQKMAowCigKLAowCigKMAowCiwKJAowCiwKMAowCjQKOApECjQKRApACjgKPApICjgKSApECjwKNApACjwKQApICkAKRApMCkAKTApMCkQKSApMCkQKTApMCkgKQApMCkgKTApMClAKVApgClAKYApcClQKWApkClQKZApgClgKUApcClgKXApkClwKYApoClwKaApoCmAKZApoCmAKaApoCmQKXApoCmQKaApoCmwKcAp8CmwKfAp4CnAKdAqACnAKgAp8CnQKbAp4CnQKeAqACngKfAqECngKhAqECnwKgAqECnwKhAqECoAKeAqECoAKhAqECogKjAqYCogKmAqUCowKkAqcCowKnAqYCpAKiAqUCpAKlAqcCpQKmAqgCpQKoAqgCpgKnAqgCpgKoAqgCpwKlAqgCpwKoAqgCqQKqAq0CqQKtAqwCqgKrAq4CqgKuAq0CqwKpAqwCqwKsAq4CrAKtAq8CrAKvAq8CrQKuAq8CrQKvAq8CrgKsAq8CrgKvAq8CsAKxArQCsAK0ArMCsQKyArUCsQK1ArQCsgKwArMCsgKzArUCswK0ArYCswK2ArYCtAK1ArYCtAK2ArYCtQKzArYCtQK2ArYCtwK4ArsCtwK7AroCuAK5ArwCuAK8ArsCuQK3AroCuQK6ArwCugK7Ar0CugK9Ar0CuwK8Ar0CuwK9Ar0CvAK6Ar0CvAK9Ar0CvgK/AsICvgLCAsECvwLAAsMCvwLDAsICwAK+AsECwALBAsMCwQLCAsQCwQLEAsQCwgLDAsQCwgLEAsQCwwLBAsQCwwLEAsQCxQLGAskCxQLJAsgCxgLHAsoCxgLKAskCxwLFAsgCxwLIAsoCyALJAssCyALLAssCyQLKAssCyQLLAssCygLIAssCygLLAssCzALNAtACzALQAs8CzQLOAtECzQLRAtACzgLMAs8CzgLPAtECzwLQAtICzwLSAtIC0ALRAtIC0ALSAtIC0QLPAtIC0QLSAtIC0wLUAtcC0wLXAtYC1ALVAtgC1ALYAtcC1QLTAtYC1QLWAtgC1gLXAtkC1gLZAtkC1wLYAtkC1wLZAtkC2ALWAtkC2ALZAtkC2gLbAt4C2gLeAt0C2wLcAt8C2wLfAt4C3ALaAt0C3ALdAt8C3QLeAuAC3QLgAuAC3gLfAuAC3gLgAuAC3wLdAuAC3wLgAuAC4QLiAuUC4QLlAuQC4gLjAuYC4gLmAuUC4wLhAuQC4wLkAuYC5ALlAucC5ALnAucC5QLmAucC5QLnAucC5gLkAucC5gLnAucC6ALpAuwC6ALsAusC6QLqAu0C6QLtAuwC6gLoAusC6gLrAu0C6wLsAu4C6wLuAu4C7ALtAu4C7ALuAu4C7QLrAu4C7QLuAu4C7wLwAvMC7wLzAvIC8ALxAvQC8AL0AvMC8QLvAvIC8QLyAvQC8gLzAvUC8gL1AvUC8wL0AvUC8wL1AvUC9ALyAvUC9AL1AvUC9gL3AvoC9gL6AvkC9wL4AvsC9wL7AvoC+AL2AvkC+AL5AvsC+QL6AvwC+QL8AvwC+gL7AvwC+gL8AvwC+wL5AvwC+wL8AvwC/QL+AgED/QIBAwAD/gL/AgID/gICAwED/wL9AgAD/wIAAwIDAAMBAwMDAAMDAwMDAQMCAwMDAQMDAwMDAgMAAwMDAgMDAwMDBAMFAwgDBAMIAwcDBQMGAwkDBQMJAwgDBgMEAwcDBgMHAwkDBwMIAwoDBwMKAwoDCAMJAwoDCAMKAwoDCQMHAwoDCQMKAwoDCwMMAw8DCwMPAw4DDAMNAxADDAMQAw8DDQMLAw4DDQMOAxADDgMPAxEDDgMRAxEDDwMQAxEDDwMRAxEDEAMOAxEDEAMRAxEDEgMTAxYDEgMWAxUDEwMUAxcDEwMXAxYDFAMSAxUDFAMVAxcDFQMWAxgDFQMYAxgDFgMXAxgDFgMYAxgDFwMVAxgDFwMYAxgDGQMaAx0DGQMdAxwDGgMbAx4DGgMeAx0DGwMZAxwDGwMcAx4DHAMdAx8DHAMfAx8DHQMeAx8DHQMfAx8DHgMcAx8DHgMfAx8DIAMhAyQDIAMkAyMDIQMiAyUDIQMlAyQDIgMgAyMDIgMjAyUDIwMkAyYDIwMmAyYDJAMlAyYDJAMmAyYDJQMjAyYDJQMmAyYDJwMoAysDJwMrAyoDKAMpAywDKAMsAysDKQMnAyoDKQMqAywDKgMrAy0DKgMtAy0DKwMsAy0DKwMtAy0DLAMqAy0DLAMtAy0DLgMvAzIDLgMyAzEDLwMwAzMDLwMzAzIDMAMuAzEDMAMxAzMDMQMyAzQDMQM0AzQDMgMzAzQDMgM0AzQDMwMxAzQDMwM0AzQDNQM2AzkDNQM5AzgDNgM3AzoDNgM6AzkDNwM1AzgDNwM4AzoDOAM5AzsDOAM7AzsDOQM6AzsDOQM7AzsDOgM4AzsDOgM7AzsDPAM9A0ADPANAAz8DPQM+A0EDPQNBA0ADPgM8Az8DPgM/A0EDPwNAA0IDPwNCA0IDQANBA0IDQANCA0IDQQM/A0IDQQNCA0IDQwNEA0cDQwNHA0YDRANFA0gDRANIA0cDRQNDA0YDRQNGA0gDRgNHA0kDRgNJA0kDRwNIA0kDRwNJA0kDSANGA0kDSANJA0kDSgNLA04DSgNOA00DSwNMA08DSwNPA04DTANKA00DTANNA08DTQNOA1ADTQNQA1ADTgNPA1ADTgNQA1ADTwNNA1ADTwNQA1ADUQNSA1UDUQNVA1QDUgNTA1YDUgNWA1UDUwNRA1QDUwNUA1YDVANVA1cDVANXA1cDVQNWA1cDVQNXA1cDVgNUA1cDVgNXA1cDWANZA1wDWANcA1sDWQNaA10DWQNdA1wDWgNYA1sDWgNbA10DWwNcA14DWwNeA14DXANdA14DXANeA14DXQNbA14DXQNeA14DXwNgA2MDXwNjA2IDYANhA2QDYANkA2MDYQNfA2IDYQNiA2QDYgNjA2UDYgNlA2UDYwNkA2UDYwNlA2UDZANiA2UDZANlA2UDZgNnA2oDZgNqA2kDZwNoA2sDZwNrA2oDaANmA2kDaANpA2sDaQNqA2wDaQNsA2wDagNrA2wDagNsA2wDawNpA2wDawNsA2wDbQNuA3EDbQNxA3ADbgNvA3IDbgNyA3EDbwNtA3ADbwNwA3IDcANxA3MDcANzA3MDcQNyA3MDcQNzA3MDcgNwA3MDcgNzA3MDdAN1A3gDdAN4A3cDdQN2A3kDdQN5A3gDdgN0A3cDdgN3A3kDdwN4A3oDdwN6A3oDeAN5A3oDeAN6A3oDeQN3A3oDeQN6A3oDewN8A38DewN/A34DfAN9A4ADfAOAA38DfQN7A34DfQN+A4ADfgN/A4EDfgOBA4EDfwOAA4EDfwOBA4EDgAN+A4EDgAOBA4EDggODA4YDggOGA4UDgwOEA4cDgwOHA4YDhAOCA4UDhAOFA4cDhQOGA4gDhQOIA4gDhgOHA4gDhgOIA4gDhwOFA4gDhwOIA4gDiQOKA40DiQONA4wDigOLA44DigOOA40DiwOJA4wDiwOMA44DjAONA48DjAOPA48DjQOOA48DjQOPA48DjgOMA48DjgOPA48DkAORA5QDkAOUA5MDkQOSA5UDkQOVA5QDkgOQA5MDkgOTA5UDkwOUA5YDkwOWA5YDlAOVA5YDlAOWA5YDlQOTA5YDlQOWA5YDlwOYA5sDlwObA5oDmAOZA5wDmAOcA5sDmQOXA5oDmQOaA5wDmgObA50DmgOdA50DmwOcA50DmwOdA50DnAOaA50DnAOdA50DngOfA6IDngOiA6EDnwOgA6MDnwOjA6IDoAOeA6EDoAOhA6MDoQOiA6QDoQOkA6QDogOjA6QDogOkA6QDowOhA6QDowOkA6QDpQOmA6kDpQOpA6gDpgOnA6oDpgOqA6kDpwOlA6gDpwOoA6oDqAOpA6sDqAOrA6sDqQOqA6sDqQOrA6sDqgOoA6sDqgOrA6sDrAOtA7ADrAOwA68DrQOuA7EDrQOxA7ADrgOsA68DrgOvA7EDrwOwA7IDrwOyA7IDsAOxA7IDsAOyA7IDsQOvA7IDsQOyA7IDswO0A7cDswO3A7YDtAO1A7gDtAO4A7cDtQOzA7YDtQO2A7gDtgO3A7kDtgO5A7kDtwO4A7kDtwO5A7kDuAO2A7kDuAO5A7kDugO7A74DugO+A70DuwO8A78DuwO/A74DvAO6A70DvAO9A78DvQO+A8ADvQPAA8ADvgO/A8ADvgPAA8ADvwO9A8ADvwPAA8ADwQPCA8UDwQPFA8QDwgPDA8YDwgPGA8UDwwPBA8QDwwPEA8YDxAPFA8cDxAPHA8cDxQPGA8cDxQPHA8cDxgPEA8cDxgPHA8cDyAPJA8wDyAPMA8sDyQPKA80DyQPNA8wDygPIA8sDygPLA80DywPMA84DywPOA84DzAPNA84DzAPOA84DzQPLA84DzQPOA84DzwPQA9MDzwPTA9ID0APRA9QD0APUA9MD0QPPA9ID0QPSA9QD0gPTA9UD0gPVA9UD0wPUA9UD0wPVA9UD1APSA9UD1APVA9UD1gPXA9oD1gPaA9kD1wPYA9sD1wPbA9oD2APWA9kD2APZA9sD2QPaA9wD2QPcA9wD2gPbA9wD2gPcA9wD2wPZA9wD2wPcA9wD3QPeA+ED3QPhA+AD3gPfA+ID3gPiA+ED3wPdA+AD3wPgA+ID4APhA+MD4APjA+MD4QPiA+MD4QPjA+MD4gPgA+MD4gPjA+MD5APlA+gD5APoA+cD5QPmA+kD5QPpA+gD5gPkA+cD5gPnA+kD5wPoA+oD5wPqA+oD6APpA+oD6APqA+oD6QPnA+oD6QPqA+oD6wPsA+8D6wPvA+4D7APtA/AD7APwA+8D7QPrA+4D7QPuA/AD7gPvA/ID7gPyA/ED7wPwA/MD7wPzA/ID8APuA/ED8APxA/MD9AP1A/gD9AP4A/cD9QP2A/kD9QP5A/gD9gP0A/cD9gP3A/kD9wP4A/oD9wP6A/oD+AP5A/oD+AP6A/oD+QP3A/oD+QP6A/oD+wP8A/8D+wP/A/4D/AP9AwAE/AMABP8D/QP7A/4D/QP+AwAE/gP/AwEE/gMBBAEE/wMABAEE/wMBBAEEAAT+AwEEAAQBBAEEAgQDBAYEAgQGBAUEAwQEBAcEAwQHBAYEBAQCBAUEBAQFBAcEBQQGBAgEBQQIBAgEBgQHBAgEBgQIBAgEBwQFBAgEBwQIBAgECQQKBA0ECQQNBAwECgQLBA4ECgQOBA0ECwQJBAwECwQMBA4EDAQNBA8EDAQPBA8EDQQOBA8EDQQPBA8EDgQMBA8EDgQPBA8EEAQRBBQEEAQUBBMEEQQSBBUEEQQVBBQEEgQQBBMEEgQTBBUEEwQUBBYEEwQWBBYEFAQVBBYEFAQWBBYEFQQTBBYEFQQWBBYEFwQYBBsEFwQbBBoEGAQZBBwEGAQcBBsEGQQXBBoEGQQaBBwEGgQbBB0EGgQdBB0EGwQcBB0EGwQdBB0EHAQaBB0EHAQdBB0EHgQfBCIEHgQiBCEEHwQgBCMEHwQjBCIEIAQeBCEEIAQhBCMEIQQiBCQEIQQkBCQEIgQjBCQEIgQkBCQEIwQhBCQEIwQkBCQEJQQmBCkEJQQpBCgEJgQnBCoEJgQqBCkEJwQlBCgEJwQoBCoEKAQpBCsEKAQrBCsEKQQqBCsEKQQrBCsEKgQoBCsEKgQrBCsELAQtBDAELAQwBC8ELQQuBDEELQQxBDAELgQsBC8ELgQvBDEELwQwBDIELwQyBDIEMAQxBDIEMAQyBDIEMQQvBDIEMQQyBDIEMwQ0BDcEMwQ3BDYENAQ1BDgENAQ4BDcENQQzBDYENQQ2BDgENgQ3BDkENgQ5BDkENwQ4BDkENwQ5BDkEOAQ2BDkEOAQ5BDkEOgQ7BD4EOgQ+BD0EOwQ8BD8EOwQ/BD4EPAQ6BD0EPAQ9BD8EPQQ+BEAEPQRABEAEPgQ/BEAEPgRABEAEPwQ9BEAEPwRABEAEQQRCBEUEQQRFBEQEQgRDBEYEQgRGBEUEQwRBBEQEQwREBEYERARFBEcERARHBEcERQRGBEcERQRHBEcERgREBEcERgRHBEcESARJBEwESARMBEsESQRKBE0ESQRNBEwESgRIBEsESgRLBE0ESwRMBE4ESwROBE4ETARNBE4ETAROBE4ETQRLBE4ETQROBE4ETwRQBFMETwRTBFIEUARRBFQEUARUBFMEUQRPBFIEUQRSBFQEUgRTBFUEUgRVBFUEUwRUBFUEUwRVBFUEVARSBFUEVARVBFUEVgRXBFoEVgRaBFkEVwRYBFsEVwRbBFoEWARWBFkEWARZBFsEWQRaBFwEWQRcBFwEWgRbBFwEWgRcBFwEWwRZBFwEWwRcBFwEXQReBGEEXQRhBGAEXgRfBGIEXgRiBGEEXwRdBGAEXwRgBGIEYARhBGMEYARjBGMEYQRiBGMEYQRjBGMEYgRgBGMEYgRjBGMEZARlBGgEZARoBGcEZQRmBGkEZQRpBGgEZgRkBGcEZgRnBGkEZwRoBGoEZwRqBGoEaARpBGoEaARqBGoEaQRnBGoEaQRqBGoEawRsBG8EawRvBG4EbARtBHAEbARwBG8EbQRrBG4EbQRuBHAEbgRvBHEEbgRxBHEEbwRwBHEEbwRxBHEEcARuBHEEcARxBHEEcgRzBHYEcgR2BHUEcwR0BHcEcwR3BHYEdARyBHUEdAR1BHcEdQR2BHgEdQR4BHgEdgR3BHgEdgR4BHgEdwR1BHgEdwR4BHgEeQR6BH0EeQR9BHwEegR7BH4EegR+BH0EewR5BHwEewR8BH4EfAR9BH8EfAR/BH8EfQR+BH8EfQR/BH8EfgR8BH8EfgR/BH8EgASBBIQEgASEBIMEgQSCBIUEgQSFBIQEggSABIMEggSDBIUEgwSEBIYEgwSGBIYEhASFBIYEhASGBIYEhQSDBIYEhQSGBIYEhwSIBIsEhwSLBIoEiASJBIwEiASMBIsEiQSHBIoEiQSKBIwEigSLBI0EigSNBI0EiwSMBI0EiwSNBI0EjASKBI0EjASNBI0EjgSPBJIEjgSSBJEEjwSQBJMEjwSTBJIEkASOBJEEkASRBJMEkQSSBJQEkQSUBJQEkgSTBJQEkgSUBJQEkwSRBJQEkwSUBJQElQSWBJkElQSZBJgElgSXBJoElgSaBJkElwSVBJgElwSYBJoEmASZBJsEmASbBJsEmQSaBJsEmQSbBJsEmgSYBJsEmgSbBJsEnASdBKAEnASgBJ8EnQSeBKEEnQShBKAEngScBJ8EngSfBKEEnwSgBKIEnwSiBKIEoAShBKIEoASiBKIEoQSfBKIEoQSiBKIEowSkBKcEowSnBKYEpASlBKgEpASoBKcEpQSjBKYEpQSmBKgEpgSnBKkEpgSpBKkEpwSoBKkEpwSpBKkEqASmBKkEqASpBKkEqgSrBK4EqgSuBK0EqwSsBK8EqwSvBK4ErASqBK0ErAStBK8ErQSuBLAErQSwBLAErgSvBLAErgSwBLAErwStBLAErwSwBLAEsQSyBLUEsQS1BLQEsgSzBLYEsgS2BLUEswSxBLQEswS0BLYEtAS1BLcEtAS3BLcEtQS2BLcEtQS3BLcEtgS0BLcEtgS3BLcEuAS5BLwEuAS8BLsEuQS6BL0EuQS9BLwEugS4BLsEugS7BL0EuwS8BL4EuwS+BL4EvAS9BL4EvAS+BL4EvQS7BL4EvQS+BL4EvwTABMMEvwTDBMIEwATBBMQEwATEBMMEwQS/BMIEwQTCBMQEwgTDBMUEwgTFBMUEwwTEBMUEwwTFBMUExATCBMUExATFBMUExgTHBMoExgTKBMkExwTIBMsExwTLBMoEyATGBMkEyATJBMsEyQTKBMwEyQTMBMwEygTLBMwEygTMBMwEywTJBMwEywTMBMwEzQTOBNEEzQTRBNAEzgTPBNIEzgTSBNEEzwTNBNAEzwTQBNIE0ATRBNME0ATTBNME0QTSBNME0QTTBNME0gTQBNME0gTTBNME1ATVBNgE1ATYBNcE1QTWBNkE1QTZBNgE1gTUBNcE1gTXBNkE1wTYBNoE1wTaBNoE2ATZBNoE2ATaBNoE2QTXBNoE2QTaBNoE2wTcBN8E2wTfBN4E3ATdBOAE3ATgBN8E3QTbBN4E3QTeBOAE3gTfBOEE3gThBOEE3wTgBOEE3wThBOEE4ATeBOEE4AThBOEE4gTjBOYE4gTmBOUE4wTkBOcE4wTnBOYE5ATiBOUE5ATlBOcE5QTmBOgE5QToBOgE5gTnBOgE5gToBOgE5wTlBOgE5wToBOgE6QTqBO0E6QTtBOwE6gTrBO4E6gTuBO0E6wTpBOwE6wTsBO4E7ATtBO8E7ATvBO8E7QTuBO8E7QTvBO8E7gTsBO8E7gTvBO8E8ATxBPQE8AT0BPME8QTyBPUE8QT1BPQE8gTwBPME8gTzBPUE8wT0BPYE8wT2BPYE9AT1BPYE9AT2BPYE9QTzBPYE9QT2BPYE9wT4BPsE9wT7BPoE+AT5BPwE+AT8BPsE+QT3BPoE+QT6BPwE+gT7BP0E+gT9BP0E+wT8BP0E+wT9BP0E/AT6BP0E/AT9BP0E/gT/BAIF/gQCBQEF/wQABQMF/wQDBQIFAAX+BAEFAAUBBQMFAQUCBQQFAQUEBQQFAgUDBQQFAgUEBQQFAwUBBQQFAwUEBQQFBQUGBQkFBQUJBQgFBgUHBQoFBgUKBQkFBwUFBQgFBwUIBQoFCAUJBQsFCAULBQsFCQUKBQsFCQULBQsFCgUIBQsFCgULBQsFDAUNBRAFDAUQBQ8FDQUOBREFDQURBRAFDgUMBQ8FDgUPBREFDwUQBRIFDwUSBRIFEAURBRIFEAUSBRIFEQUPBRIFEQUSBRIFEwUUBRcFEwUXBRYFFAUVBRgFFAUYBRcFFQUTBRYFFQUWBRgFFgUXBRkFFgUZBRkFFwUYBRkFFwUZBRkFGAUWBRkFGAUZBRkFGgUbBR4FGgUeBR0FGwUcBR8FGwUfBR4FHAUaBR0FHAUdBR8FHQUeBSAFHQUgBSAFHgUfBSAFHgUgBSAFHwUdBSAFHwUgBSAFIQUiBSUFIQUlBSQFIgUjBSYFIgUmBSUFIwUhBSQFIwUkBSYFJAUlBScFJAUnBScFJQUmBScFJQUnBScFJgUkBScFJgUnBScFKAUpBSwFKAUsBSsFKQUqBS0FKQUtBSwFKgUoBSsFKgUrBS0FKwUsBS4FKwUuBS4FLAUtBS4FLAUuBS4FLQUrBS4FLQUuBS4FLwUwBTMFLwUzBTIFMAUxBTQFMAU0BTMFMQUvBTIFMQUyBTQFMgUzBTUFMgU1BTUFMwU0BTUFMwU1BTUFNAUyBTUFNAU1BTUFNgU3BToFNgU6BTkFNwU4BTsFNwU7BToFOAU2BTkFOAU5BTsFOQU6BTwFOQU8BTwFOgU7BTwFOgU8BTwFOwU5BTwFOwU8BTwFPQU+BUEFPQVBBUAFPgU/BUIFPgVCBUEFPwU9BUAFPwVABUIFQAVBBUMFQAVDBUMFQQVCBUMFQQVDBUMFQgVABUMFQgVDBUMFRAVFBUgFRAVIBUcFRQVGBUkFRQVJBUgFRgVEBUcFRgVHBUkFRwVIBUoFRwVKBUoFSAVJBUoFSAVKBUoFSQVHBUoFSQVKBUoFSwVMBU8FSwVPBU4FTAVNBVAFTAVQBU8FTQVLBU4FTQVOBVAFTgVPBVEFTgVRBVEFTwVQBVEFTwVRBVEFUAVOBVEFUAVRBVEFUgVTBVYFUgVWBVUFUwVUBVcFUwVXBVYFVAVSBVUFVAVVBVcFVQVWBVgFVQVYBVgFVgVXBVgFVgVYBVgFVwVVBVgFVwVYBVgFWQVaBV0FWQVdBVwFWgVbBV4FWgVeBV0FWwVZBVwFWwVcBV4FXAVdBV8FXAVfBV8FXQVeBV8FXQVfBV8FXgVcBV8FXgVfBV8FYAVhBWQFYAVkBWMFYQViBWUFYQVlBWQFYgVgBWMFYgVjBWUFYwVkBWYFYwVmBWYFZAVlBWYFZAVmBWYFZQVjBWYFZQVmBWYFZwVoBWsFZwVrBWoFaAVpBWwFaAVsBWsFaQVnBWoFaQVqBWwFagVrBW0FagVtBW0FawVsBW0FawVtBW0FbAVqBW0FbAVtBW0FbgVvBXIFbgVyBXEFbwVwBXMFbwVzBXIFcAVuBXEFcAVxBXMFcQVyBXQFcQV0BXQFcgVzBXQFcgV0BXQFcwVxBXQFcwV0BXQFdQV2BXkFdQV5BXgFdgV3BXoFdgV6BXkFdwV1BXgFdwV4BXoFeAV5BXsFeAV7BXsFeQV6BXsFeQV7BXsFegV4BXsFegV7BXsFfAV9BYAFfAWABX8FfQV+BYEFfQWBBYAFfgV8BX8FfgV/BYEFfwWABYIFfwWCBYIFgAWBBYIFgAWCBYIFgQV/BYIFgQWCBYIFgwWEBYcFgwWHBYYFhAWFBYgFhAWIBYcFhQWDBYYFhQWGBYgFhgWHBYkFhgWJBYkFhwWIBYkFhwWJBYkFiAWGBYkFiAWJBYkFigWLBY4FigWOBY0FiwWMBY8FiwWPBY4FjAWKBY0FjAWNBY8FjQWOBZAFjQWQBZAFjgWPBZAFjgWQBZAFjwWNBZAFjwWQBZAFkQWSBZUFkQWVBZQFkgWTBZYFkgWWBZUFkwWRBZQFkwWUBZYFlAWVBZcFlAWXBZcFlQWWBZcFlQWXBZcFlgWUBZcFlgWXBZcFmAWZBZwFmAWcBZsFmQWaBZ0FmQWdBZwFmgWYBZsFmgWbBZ0FmwWcBZ4FmwWeBZ4FnAWdBZ4FnAWeBZ4FnQWbBZ4FnQWeBZ4FnwWgBaMFnwWjBaIFoAWhBaQFoAWkBaMFoQWfBaIFoQWiBaQFogWjBaUFogWlBaUFowWkBaUFowWlBaUFpAWiBaUFpAWlBaUFpgWnBaoFpgWqBakFpwWoBasFpwWrBaoFqAWmBakFqAWpBasFqQWqBawFqQWsBawFqgWrBawFqgWsBawFqwWpBawFqwWsBawFrQWuBbEFrQWxBbAFrgWvBbIFrgWyBbEFrwWtBbAFrwWwBbIFsAWxBbMFsAWzBbMFsQWyBbMFsQWzBbMFsgWwBbMFsgWzBbMFtAW1BbgFtAW4BbcFtQW2BbkFtQW5BbgFtgW0BbcFtgW3BbkFtwW4BboFtwW6BboFuAW5BboFuAW6BboFuQW3BboFuQW6BboFuwW8Bb8FuwW/Bb4FvAW9BcAFvAXABb8FvQW7Bb4FvQW+BcAFvgW/BcEFvgXBBcEFvwXABcEFvwXBBcEFwAW+BcEFwAXBBcEFwgXDBcYFwgXGBcUFwwXEBccFwwXHBcYFxAXCBcUFxAXFBccFxQXGBcgFxQXIBcgFxgXHBcgFxgXIBcgFxwXFBcgFxwXIBcgFyQXKBc0FyQXNBcwFygXLBc4FygXOBc0FywXJBcwFywXMBc4FzAXNBc8FzAXPBc8FzQXOBc8FzQXPBc8FzgXMBc8FzgXPBc8F0AXRBdQF0AXUBdMF0QXSBdUF0QXVBdQF0gXQBdMF0gXTBdUF0wXUBdYF0wXWBdYF1AXVBdYF1AXWBdYF1QXTBdYF1QXWBdYF1wXYBdsF1wXbBdoF2AXZBdwF2AXcBdsF2QXXBdoF2QXaBdwF2gXbBd0F2gXdBd0F2wXcBd0F2wXdBd0F3AXaBd0F3AXdBd0F3gXfBeIF3gXiBeEF3wXgBeMF3wXjBeIF4AXeBeEF4AXhBeMF4QXiBeQF4QXkBeQF4gXjBeQF4gXkBeQF4wXhBeQF4wXkBeQF5QXmBekF5QXpBegF5gXnBeoF5gXqBekF5wXlBegF5wXoBeoF6AXpBesF6AXrBesF6QXqBesF6QXrBesF6gXoBesF6gXrBesF7AXtBfAF7AXwBe8F7QXuBfEF7QXxBfAF7gXsBe8F7gXvBfEF7wXwBfIF7wXyBfIF8AXxBfIF8AXyBfIF8QXvBfIF8QXyBfIF8wX0BfcF8wX3BfYF9AX1BfgF9AX4BfcF9QXzBfYF9QX2BfgF9gX3BfkF9gX5BfkF9wX4BfkF9wX5BfkF+AX2BfkF+AX5BfkF+gX7Bf4F+gX+Bf0F+wX8Bf8F+wX/Bf4F/AX6Bf0F/AX9Bf8F/QX+BQAG/QUABgAG/gX/BQAG/gUABgAG/wX9BQAG/wUABgAGAQYCBgUGAQYFBgQGAgYDBgYGAgYGBgUGAwYBBgQGAwYEBgYGBAYFBgcGBAYHBgcGBQYGBgcGBQYHBgcGBgYEBgcGBgYHBgcGCAYJBgwGCAYMBgsGCQYKBg0GCQYNBgwGCgYIBgsGCgYLBg0GCwYMBg4GCwYOBg4GDAYNBg4GDAYOBg4GDQYLBg4GDQYOBg4GDwYQBhMGDwYTBhIGEAYRBhQGEAYUBhMGEQYPBhIGEQYSBhQGEgYTBhUGEgYVBhUGEwYUBhUGEwYVBhUGFAYSBhUGFAYVBhUGFgYXBhoGFgYaBhkGFwYYBhsGFwYbBhoGGAYWBhkGGAYZBhsGGQYaBhwGGQYcBhwGGgYbBhwGGgYcBhwGGwYZBhwGGwYcBhwGHQYeBiEGHQYhBiAGHgYfBiIGHgYiBiEGHwYdBiAGHwYgBiIGIAYhBiMGIAYjBiMGIQYiBiMGIQYjBiMGIgYgBiMGIgYjBiMGJAYlBigGJAYoBicGJQYmBikGJQYpBigGJgYkBicGJgYnBikGJwYoBioGJwYqBioGKAYpBioGKAYqBioGKQYnBioGKQYqBioGKwYsBi8GKwYvBi4GLAYtBjAGLAYwBi8GLQYrBi4GLQYuBjAGLgYvBjEGLgYxBjEGLwYwBjEGLwYxBjEGMAYuBjEGMAYxBjEGMgYzBjYGMgY2BjUGMwY0BjcGMwY3BjYGNAYyBjUGNAY1BjcGNQY2BjgGNQY4BjgGNgY3BjgGNgY4BjgGNwY1BjgGNwY4BjgGOQY6Bj0GOQY9BjwGOgY7Bj4GOgY+Bj0GOwY5BjwGOwY8Bj4GPAY9Bj8GPAY/Bj8GPQY+Bj8GPQY/Bj8GPgY8Bj8GPgY/Bj8GQAZBBkQGQAZEBkMGQQZCBkUGQQZFBkQGQgZABkMGQgZDBkUGQwZEBkYGQwZGBkYGRAZFBkYGRAZGBkYGRQZDBkYGRQZGBkYGRwZIBksGRwZLBkoGSAZJBkwGSAZMBksGSQZHBkoGSQZKBkwGSgZLBk0GSgZNBk0GSwZMBk0GSwZNBk0GTAZKBk0GTAZNBk0GTgZPBlIGTgZSBlEGTwZQBlMGTwZTBlIGUAZOBlEGUAZRBlMGUQZSBlQGUQZUBlQGUgZTBlQGUgZUBlQGUwZRBlQGUwZUBlQGVQZWBlkGVQZZBlgGVgZXBloGVgZaBlkGVwZVBlgGVwZYBloGWAZZBlsGWAZbBlsGWQZaBlsGWQZbBlsGWgZYBlsGWgZbBlsGXAZdBmAGXAZgBl8GXQZeBmEGXQZhBmAGXgZcBl8GXgZfBmEGXwZgBmIGXwZiBmIGYAZhBmIGYAZiBmIGYQZfBmIGYQZiBmIGYwZkBmcGYwZnBmYGZAZlBmgGZAZoBmcGZQZjBmYGZQZmBmgGZgZnBmkGZgZpBmkGZwZoBmkGZwZpBmkGaAZmBmkGaAZpBmkGagZrBm4GagZuBm0GawZsBm8GawZvBm4GbAZqBm0GbAZtBm8GbQZuBnAGbQZwBnAGbgZvBnAGbgZwBnAGbwZtBnAGbwZwBnAGcQZyBnUGcQZ1BnQGcgZzBnYGcgZ2BnUGcwZxBnQGcwZ0BnYGdAZ1BncGdAZ3BncGdQZ2BncGdQZ3BncGdgZ0BncGdgZ3BncGeAZ5BnwGeAZ8BnsGeQZ6Bn0GeQZ9BnwGegZ4BnsGegZ7Bn0GewZ8Bn4GewZ+Bn4GfAZ9Bn4GfAZ+Bn4GfQZ7Bn4GfQZ+Bn4GfwaABoMGfwaDBoIGgAaBBoQGgAaEBoMGgQZ/BoIGgQaCBoQGggaDBoUGggaFBoUGgwaEBoUGgwaFBoUGhAaCBoUGhAaFBoUGhgaHBooGhgaKBokGhwaIBosGhwaLBooGiAaGBokGiAaJBosGiQaKBowGiQaMBowGigaLBowGigaMBowGiwaJBowGiwaMBowGjQaOBpEGjQaRBpAGjgaPBpIGjgaSBpEGjwaNBpAGjwaQBpIGkAaRBpMGkAaTBpMGkQaSBpMGkQaTBpMGkgaQBpMGkgaTBpMGlAaVBpgGlAaYBpcGlQaWBpkGlQaZBpgGlgaUBpcGlgaXBpkGlwaYBpoGlwaaBpoGmAaZBpoGmAaaBpoGmQaXBpoGmQaaBpoGmwacBp8GmwafBp4GnAadBqAGnAagBp8GnQabBp4GnQaeBqAGngafBqEGngahBqEGnwagBqEGnwahBqEGoAaeBqEGoAahBqEGogajBqYGogamBqUGowakBqcGowanBqYGpAaiBqUGpAalBqcGpQamBqgGpQaoBqgGpganBqgGpgaoBqgGpwalBqgGpwaoBqgGqQaqBq0GqQatBqwGqgarBq4GqgauBq0GqwapBqwGqwasBq4GrAatBq8GrAavBq8GrQauBq8GrQavBq8GrgasBq8GrgavBq8GsAaxBrQGsAa0BrMGsQayBrUGsQa1BrQGsgawBrMGsgazBrUGswa0BrYGswa2BrYGtAa1BrYGtAa2BrYGtQazBrYGtQa2BrYGtwa4BrsGtwa7BroGuAa5BrwGuAa8BrsGuQa3BroGuQa6BrwGuga7Br0Guga9Br0Guwa8Br0Guwa9Br0GvAa6Br0GvAa9Br0Gvga/BsIGvgbCBsEGvwbABsMGvwbDBsIGwAa+BsEGwAbBBsMGwQbCBsQGwQbEBsQGwgbDBsQGwgbEBsQGwwbBBsQGwwbEBsQGxQbGBskGxQbJBsgGxgbHBsoGxgbKBskGxwbFBsgGxwbIBsoGyAbJBssGyAbLBssGyQbKBssGyQbLBssGygbIBssGygbLBssGzAbNBtAGzAbQBs8GzQbOBtEGzQbRBtAGzgbMBs8GzgbPBtEGzwbQBtIGzwbSBtIG0AbRBtIG0AbSBtIG0QbPBtIG0QbSBtIG0wbUBtcG0wbXBtYG1AbVBtgG1AbYBtcG1QbTBtYG1QbWBtgG1gbXBtkG1gbZBtkG1wbYBtkG1wbZBtkG2AbWBtkG2AbZBtkG2gbbBt4G2gbeBt0G2wbcBt8G2wbfBt4G3AbaBt0G3AbdBt8G3QbeBuAG3QbgBuAG3gbfBuAG3gbgBuAG3wbdBuAG3wbgBuAG4QbiBuUG4QblBuQG4gbjBuYG4gbmBuUG4wbhBuQG4wbkBuYG5AblBucG5AbnBucG5QbmBucG5QbnBucG5gbkBucG5gbnBucG6AbpBuwG6AbsBusG6QbqBu0G6QbtBuwG6gboBusG6gbrBu0G6wbsBu4G6wbuBu4G7AbtBu4G7AbuBu4G7QbrBu4G7QbuBu4G7wbwBvMG7wbzBvIG8AbxBvQG8Ab0BvMG8QbvBvIG8QbyBvQG8gbzBvUG8gb1BvUG8wb0BvUG8wb1BvUG9AbyBvUG9Ab1BvUG9gb3BvoG9gb6BvkG9wb4BvsG9wb7BvoG+Ab2BvkG+Ab5BvsG+Qb6BvwG+Qb8BvwG+gb7BvwG+gb8BvwG+wb5BvwG+wb8BvwG/Qb+BgEH/QYBBwAH/gb/BgIH/gYCBwEH/wb9BgAH/wYABwIHAAcBBwMHAAcDBwMHAQcCBwMHAQcDBwMHAgcABwMHAgcDBwMHBAcFBwgHBAcIBwcHBQcGBwkHBQcJBwgHBgcEBwcHBgcHBwkHBwcIBwoHBwcKBwoHCAcJBwoHCAcKBwoHCQcHBwoHCQcKBwoHCwcMBw8HCwcPBw4HDAcNBxAHDAcQBw8HDQcLBw4HDQcOBxAHDgcPBxEHDgcRBxEHDwcQBxEHDwcRBxEHEAcOBxEHEAcRBxEHEgcTBxYHEgcWBxUHEwcUBxcHEwcXBxYHFAcSBxUHFAcVBxcHFQcWBxgHFQcYBxgHFgcXBxgHFgcYBxgHFwcVBxgHFwcYBxgHGQcaBx0HGQcdBxwHGgcbBx4HGgceBx0HGwcZBxwHGwccBx4HHAcdBx8HHAcfBx8HHQceBx8HHQcfBx8HHgccBx8HHgcfBx8HIAchByQHIAckByMHIQciByUHIQclByQHIgcgByMHIgcjByUHIwckByYHIwcmByYHJAclByYHJAcmByYHJQcjByYHJQcmByYHJwcoBysHJwcrByoHKAcpBywHKAcsBysHKQcnByoHKQcqBywHKgcrBy0HKgctBy0HKwcsBy0HKwctBy0HLAcqBy0HLActBy0HLgcvBzIHLgcyBzEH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7PxRAWEVyfxTAZMV/fxCAm8YgvlAANoSdf/i/ycTRf/e/9sSwP/eARsWzwCwAUIWugCxAScW/ADFA0oZjAIAAAEABwAAAAcABgABAAIACAABAAgABwACAAMACQACAAkACAADAAQACgADAAoACQAEAAUACwAEAAsACgAFAAAABgAFAAYACwAGAAcADQAGAA0ADAAHAAgADgAHAA4ADQAIAAkADwAIAA8ADgAJAAoAEAAJABAADwAKAAsAEQAKABEAEAALAAYADAALAAwAEQAMAA0AEwAMABMAEgANAA4AFAANABQAEwAOAA8AFQAOABUAFAAPABAAFgAPABYAFQAQABEAFwAQABcAFgARAAwAEgARABIAFwASABMAGQASABkAGAATABQAGgATABoAGQAUABUAGwAUABsAGgAVABYAHAAVABwAGwAWABcAHQAWAB0AHAAXABIAGAAXABgAHQAYABkAHwAYAB8AHgAZABoAIAAZACAAHwAaABsAIQAaACEAIAAbABwAIgAbACIAIQAcAB0AIwAcACMAIgAdABgAHgAdAB4AIwAeAB8AJQAeACUAJAAfACAAJgAfACYAJQAgACEAJwAgACcAJgAhACIAKAAhACgAJwAiACMAKQAiACkAKAAjAB4AJAAjACQAKQAkACUAKwAkACsAKgAlACYALAAlACwAKwAmACcALQAmAC0ALAAnACgALgAnAC4ALQAoACkALwAoAC8ALgApACQAKgApACoALwAwADEANAAwADQAMwAxADIANQAxADUANAAyADAAMwAyADMANQAzADQANgAzADYANgA0ADUANgA0ADYANgA1ADMANgA1ADYANgA3ADgAOwA3ADsAOgA4ADkAPAA4ADwAOwA5ADcAOgA5ADoAPAA6ADsAPQA6AD0APQA7ADwAPQA7AD0APQA8ADoAPQA8AD0APQA+AD8AQgA+AEIAQQA/AEAAQwA/AEMAQgBAAD4AQQBAAEEAQwBBAEIARABBAEQARABCAEMARABCAEQARABDAEEARABDAEQARABFAEYASQBFAEkASABGAEcASgBGAEoASQBHAEUASABHAEgASgBIAEkASwBIAEsASwBJAEoASwBJAEsASwBKAEgASwBKAEsASwBMAE0AUABMAFAATwBNAE4AUQBNAFEAUABOAEwATwBOAE8AUQBPAFAAUgBPAFIAUgBQAFEAUgBQAFIAUgBRAE8AUgBRAFIAUgBTAFQAVwBTAFcAVgBUAFUAWABUAFgAVwBVAFMAVgBVAFYAWABWAFcAWQBWAFkAWQBXAFgAWQBXAFkAWQBYAFYAWQBYAFkAWQBaAFsAXgBaAF4AXQBbAFwAXwBbAF8AXgBcAFoAXQBcAF0AXwBdAF4AYABdAGAAYABeAF8AYABeAGAAYABfAF0AYABfAGAAYABhAGIAZQBhAGUAZABiAGMAZgBiAGYAZQBjAGEAZABjAGQAZgBkAGUAaABkAGgAZwBlAGYAaQBlAGkAaABmAGQAZwBmAGcAaQBqAGsAbgBqAG4AbQBrAGwAbwBrAG8AbgBsAGoAbQBsAG0AbwBtAG4AcABtAHAAcABuAG8AcABuAHAAcABvAG0AcABvAHAAcABxAHIAdQBxAHUAdAByAHMAdgByAHYAdQBzAHEAdABzAHQAdgB0AHUAdwB0AHcAdwB1AHYAdwB1AHcAdwB2AHQAdwB2AHcAdwB4AHkAfAB4AHwAewB5AHoAfQB5AH0AfAB6AHgAewB6AHsAfQB7AHwAfgB7AH4AfgB8AH0AfgB8AH4AfgB9AHsAfgB9AH4AfgB/AIAAgwB/AIMAggCAAIEAhACAAIQAgwCBAH8AggCBAIIAhACCAIMAhQCCAIUAhQCDAIQAhQCDAIUAhQCEAIIAhQCEAIUAhQCGAIcAigCGAIoAiQCHAIgAiwCHAIsAigCIAIYAiQCIAIkAiwCJAIoAjACJAIwAjACKAIsAjACKAIwAjACLAIkAjACLAIwAjACNAI4AkQCNAJEAkACOAI8AkgCOAJIAkQCPAI0AkACPAJAAkgCQAJEAkwCQAJMAkwCRAJIAkwCRAJMAkwCSAJAAkwCSAJMAkwCUAJUAmACUAJgAlwCVAJYAmQCVAJkAmACWAJQAlwCWAJcAmQCXAJgAmgCXAJoAmgCYAJkAmgCYAJoAmgCZAJcAmgCZAJoAmgCbAJwAnwCbAJ8AngCcAJ0AoACcAKAAnwCdAJsAngCdAJ4AoACeAJ8AoQCeAKEAoQCfAKAAoQCfAKEAoQCgAJ4AoQCgAKEAoQCiAKMApgCiAKYApQCjAKQApwCjAKcApgCkAKIApQCkAKUApwClAKYAqAClAKgAqACmAKcAqACmAKgAqACnAKUAqACnAKgAqACpAKoArQCpAK0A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FgAVAA0ADgAXAA0AFwAWAA4ADwAYAA4AGAAXAA8AEAAZAA8AGQAYABAAEQAaABAAGgAZABEACQASABEAEgAaABIAEwAcABIAHAAbABMAFAAdABMAHQAcABQAFQAeABQAHgAdABUAFgAfABUAHwAeABYAFwAgABYAIAAfABcAGAAhABcAIQAgABgAGQAiABgAIgAhABkAGgAjABkAIwAiABoAEgAbABoAGwAjABsAHAAlABsAJQAkABwAHQAmABwAJgAlAB0AHgAnAB0AJwAmAB4AHwAoAB4AKAAnAB8AIAApAB8AKQAoACAAIQAqACAAKgApACEAIgArACEAKwAqACIAIwAsACIALAArACMAGwAkACMAJAAsACQAJQAuACQALgAtACUAJgAvACUALwAuACYAJwAwACYAMAAvACcAKAAxACcAMQAwACgAKQAyACgAMgAxACkAKgAzACkAMwAyACoAKwA0ACoANAAzACsALAA1ACsANQA0ACwAJAAtACwALQA1AC0ALgA3AC0ANwA2AC4ALwA4AC4AOAA3AC8AMAA5AC8AOQA4ADAAMQA6ADAAOgA5ADEAMgA7ADEAOwA6ADIAMwA8ADIAPAA7ADMANAA9ADMAPQA8ADQANQA+ADQAPgA9ADUALQA2ADUANgA+ADYANwBAADYAQAA/ADcAOABBADcAQQBAADgAOQBCADgAQgBBADkAOgBDADkAQwBCADoAOwBEADoARABDADsAPABFADsARQBEADwAPQBGADwARgBFAD0APgBHAD0ARwBGAD4ANgA/AD4APwBHAD8AQABJAD8ASQBIAEAAQQBKAEAASgBJAEEAQgBLAEEASwBKAEIAQwBMAEIATABLAEMARABNAEMATQBMAEQARQBOAEQATgBNAEUARgBPAEUATwBOAEYARwBQAEYAUABPAEcAPwBIAEcASABQAEgASQBSAEgAUgBRAEkASgBTAEkAUwBSAEoASwBUAEoAVABTAEsATABVAEsAVQBUAEwATQBWAEwAVgBVAE0ATgBXAE0AVwBWAE4ATwBYAE4AWABXAE8AUABZAE8AWQBYAFAASABRAFAAUQBZAFEAUgBbAFEAWwBaAFIAUwBcAFIAXABbAFMAVABdAFMAXQBcAFQAVQBeAFQAXgBdAFUAVgBfAFUAXwBeAFYAVwBgAFYAYABfAFcAWABhAFcAYQBgAFgAWQBiAFgAYgBhAFkAUQBaAFkAWgBiAFoAWwBkAFoAZABjAFsAXABlAFsAZQBkAFwAXQBmAFwAZgBlAF0AXgBnAF0AZwBmAF4AXwBoAF4AaABnAF8AYABpAF8AaQBoAGAAYQBqAGAAagBpAGEAYgBrAGEAawBqAGIAWgBjAGIAYwBrAGMAZABtAGMAbQBsAGQAZQBuAGQAbgBtAGUAZgBvAGUAbwBuAGYAZwBwAGYAcABvAGcAaABxAGcAcQBwAGgAaQByAGgAcgBxAGkAagBzAGkAcwByAGoAawB0AGoAdABzAGsAYwBsAGsAbAB0AGwAbQB2AGwAdgB1AG0AbgB3AG0AdwB2AG4AbwB4AG4AeAB3AG8AcAB5AG8AeQB4AHAAcQB6AHAAegB5AHEAcgB7AHEAewB6AHIAcwB8AHIAfAB7AHMAdAB9AHMAfQB8AHQAbAB1AHQAdQB9AHUAdgB/AHUAfwB+AHYAdwCAAHYAgAB/AHcAeACBAHcAgQCAAHgAeQCCAHgAggCBAHkAegCDAHkAgwCCAHoAewCEAHoAhACDAHsAfACFAHsAhQCEAHwAfQCGAHwAhgCFAH0AdQB+AH0AfgCGAH4AfwCIAH4AiACHAH8AgACJAH8AiQCIAIAAgQCKAIAAigCJAIEAggCLAIEAiwCKAIIAgwCMAIIAjACLAIMAhACNAIMAjQCMAIQAhQCOAIQAjgCNAIUAhgCPAIUAjwCOAIYAfgCHAIYAhwCPAIcAiACRAIcAkQCQAIgAiQCSAIgAkgCRAIkAigCTAIkAkwCSAIoAiwCUAIoAlACTAIsAjACVAIsAlQCUAIwAjQCWAIwAlgCVAI0AjgCXAI0AlwCWAI4AjwCYAI4AmACXAI8AhwCQAI8AkACYAJAAkQCaAJAAmgCZAJEAkgCbAJEAmwCaAJIAkwCcAJIAnACbAJMAlACdAJMAnQCcAJQAlQCeAJQAngCdAJUAlgCfAJUAnwCeAJYAlwCgAJYAoACfAJcAmAChAJcAoQCgAJgAkACZAJgAmQChAKMAmQCaAJkAowCiAKQAmgCbAJoApACjAKUAmwCcAJsApQCkAKYAnACdAJwApgClAKcAnQCeAJ0ApwCmAKgAngCfAJ4AqACnAKkAnwCgAJ8AqQCoAKoAoAChAKAAqgCpAKIAoQCZAKEAogCqAKsArACwAKsAsACvAK0AsQCsAKwAsQCwAK4AsgCtAK0AsgCxAKsArwCuAK4ArwCyAK8AsAC0AK8AtACzALAAsQC1ALAAtQC0ALEAsgC2ALEAtgC1ALIArwCzALIAswC2ALMAtAC4ALMAuAC3ALQAtQC5ALQAuQC4ALUAtgC6ALUAugC5ALYAswC3ALYAtwC6ALcAuAC7ALcAuwC7ALgAuQC7ALgAuwC7ALkAugC7ALkAuwC7ALoAtwC7ALoAuwC7ALwAvQDBALwAwQDAAL0AvgDCAL0AwgDBAL4AvwDDAL4AwwDCAL8AvADAAL8AwADDAMAAwQDFAMAAxQDEAMEAwgDGAMEAxgDFAMIAwwDHAMIAxwDGAMMAwADEAMMAxADHAMQAxQDJAMQAyQDIAMUAxgDKAMUAygDJAMYAxwDLAMYAywDKAMcAxADIAMcAyADLAMgAyQDMAMgAzADMAMkAygDMAMkAzADMAMoAywDMAMoAzADMAMsAyADMAMsAzADMAM0AzgDSAM0A0gDRAM4AzwDTAM4A0wDSAM8A0ADUAM8A1ADTANAAzQDRANAA0QDUANEA0gDWANEA1gDVANIA0wDXANIA1wDWANMA1ADYANMA2ADXANQA0QDVANQA1QDYANUA1gDaANUA2gDZANYA1wDbANYA2wDaANcA2ADcANcA3ADbANgA1QDZANgA2QDcANkA2gDdANkA3QDdANoA2wDdANoA3QDdANsA3ADdANsA3QDdANwA2QDdANwA3QDdAN4A3wDjAN4A4wDiAN8A4ADkAN8A5ADjAOAA4QDlAOAA5QDkAOEA3gDiAOEA4gDlAOIA4wDnAOIA5wDmAOMA5ADoAOMA6ADnAOQA5QDpAOQA6QDoAOUA4gDmAOUA5gDpAOYA5wDrAOYA6wDqAOcA6ADsAOcA7ADrAOgA6QDtAOgA7QDsAOkA5gDqAOkA6gDtAOoA6wDuAOoA7gDuAOsA7ADuAOsA7gDuAOwA7QDuAOwA7gDuAO0A6gDuAO0A7gDuAO8A8AD0AO8A9ADzAPAA8QD1APAA9QD0APEA8gD2APEA9gD1APIA7wDzAPIA8wD2APMA9AD4APMA+AD3APQA9QD5APQA+QD4APUA9gD6APUA+gD5APYA8wD3APYA9wD6APcA+AD8APcA/AD7APgA+QD9APgA/QD8APkA+gD+APkA/gD9APoA9wD7APoA+wD+APsA/AD/APsA/wD/APwA/QD/APwA/wD/AP0A/gD/AP0A/wD/AP4A+wD/AP4A/wD/AAABAQEFAQABBQEEAQEBAgEGAQEBBgEFAQIBAwEHAQIBBwEGAQMBAAEEAQMBBAEHAQQBBQEJAQQBCQEIAQUBBgEKAQUBCgEJAQYBBwELAQYBCwEKAQcBBAEIAQcBCAELAQgBCQENAQgBDQEMAQkBCgEOAQkBDgENAQoBCwEPAQoBDwEOAQsBCAEMAQsBDAEPAQwBDQEQAQwBEAEQAQ0BDgEQAQ0BEAEQAQ4BDwEQAQ4BEAEQAQ8BDAEQAQ8BEAEQAREBEgEWAREBFgEVARIBEwEXARIBFwEWARMBFAEYARMBGAEXARQBEQEVARQBFQEYARUBFgEaARUBGgEZARYBFwEbARYBGwEaARcBGAEcARcBHAEbARgBFQEZARgBGQEcARkBGgEeARkBHgEdARoBGwEfARoBHwEeARsBHAEgARsBIAEfARwBGQEdARwBHQEgAR0BHgEhAR0BIQEhAR4BHwEhAR4BIQEhAR8BIAEhAR8BIQEhASABHQEhASABIQEhASIBIwEnASIBJwEmASMBJAEoASMBKAEnASQBJQEpASQBKQEoASUBIgEmASUBJgEpASYBJwErASYBKwEqAScBKAEsAScBLAErASgBKQEtASgBLQEsASkBJgEqASkBKgEtASoBKwEvASoBLwEuASsBLAEwASsBMAEvASwBLQExASwBMQEwAS0BKgEuAS0BLgExAS4BLwEyAS4BMgEyAS8BMAEyAS8BMgEyATABMQEyATABMgEyATEBLgEyATEBMgEyATMBNAE4ATMBOAE3ATQBNQE5ATQBOQE4ATUBNgE6ATUBOgE5ATYBMwE3ATYBNwE6ATcBOAE8ATcBPAE7ATgBOQE9ATgBPQE8ATkBOgE+ATkBPgE9AToBNwE7AToBOwE+ATsBPAFAATsBQAE/ATwBPQFBATwBQQFAAT0BPgFCAT0BQgFBAT4BOwE/AT4BPwFCAT8BQAFDAT8BQwFDAUABQQFDAUABQwFDAUEBQgFDAUEBQwFDAUIBPwFDAUIBQwFDAUQBRQFJAUQBSQFIAUUBRgFKAUUBSgFJAUYBRwFLAUYBSwFKAUcBRAFIAUcBSAFLAUgBSQFNAUgBTQFMAUkBSgFOAUkBTgFNAUoBSwFPAUoBTwFOAUsBSAFMAUsBTAFPAUwBTQFRAUwBUQFQAU0BTgFSAU0BUgFRAU4BTwFTAU4BUwFSAU8BTAFQAU8BUAFTAVABUQFUAVABVAFUAVEBUgFUAVEBVAFUAVIBUwFUAVIBVAFUAVMBUAFUAVMBVAFUAVUBVgFaAVUBWgFZAVYBVwFbAVYBWwFaAVcBWAFcAVcBXAFbAVgBVQFZAVgBWQFcAVkBWgFeAVkBXgFdAVoBWwFfAVoBXwFeAVsBXAFgAVsBYAFfAVwBWQFdAVwBXQFgAV0BXgFiAV0BYgFhAV4BXwFjAV4BYwFiAV8BYAFkAV8BZAFjAWABXQFhAWABYQFkAWEBYgFlAWEBZQFlAWIBYwFlAWIBZQFlAWMBZAFlAWMBZQFlAWQBYQFlAWQBZQFlAWYBZwFrAWYBawFqAWcBaAFsAWcBbAFrAWgBaQFtAWgBbQFsAWkBZgFqAWkBagFtAWoBawFvAWoBbwFuAWsBbAFwAWsBcAFvAWwBbQFxAWwBcQFwAW0BagFuAW0BbgFxAW4BbwFzAW4BcwFyAW8BcAF0AW8BdAFzAXABcQF1AXABdQF0AXEBbgFyAXEBcgF1AXIBcwF2AXIBdgF2AXMBdAF2AXMBdgF2AXQBdQF2AXQBdgF2AXUBcgF2AXUBdgF2AXcBeAF8AXcBfAF7AXgBeQF9AXgBfQF8AXkBegF+AXkBfgF9AXoBdwF7AXoBewF+AXsBfAGAAXsBgAF/AXwBfQGBAXwBgQGAAX0BfgGCAX0BggGBAX4BewF/AX4BfwGCAX8BgAGEAX8BhAGDAYABgQGFAYABhQGEAYEBggGGAYEBhgGFAYIBfwGDAYIBgwGGAYMBhAGHAYMBhwGHAYQBhQGHAYQBhwGHAYUBhgGHAYUBhwGHAYYBgwGHAYYBhwGHAYgBiQGNAYgBjQGMAYkBigGOAYkBjgGNAYoBiwGPAYoBjwGOAYsBiAGMAYsBjAGPAYwBjQGRAYwBkQGQAY0BjgGSAY0BkgGRAY4BjwGTAY4BkwGSAY8BjAGQAY8BkAGTAZABkQGVAZABlQGUAZEBkgGWAZEBlgGVAZIBkwGXAZIBlwGWAZMBkAGUAZMBlAGXAZQBlQGYAZQBmAGYAZUBlgGYAZUBmAGYAZYBlwGYAZYBmAGYAZcBlAGYAZcBmAGYAZkBmgGeAZkBngGdAZoBmwGfAZoBnwGeAZsBnAGgAZsBoAGfAZwBmQGdAZwBnQGgAZ0BngGiAZ0BogGhAZ4BnwGjAZ4BowGiAZ8BoAGkAZ8BpAGjAaABnQGhAaABoQGkAaEBogGmAaEBpgGlAaIBowGnAaIBpwGmAaMBpAGoAaMBqAGnAaQBoQGlAaQBpQGoAaUBpgGpAaUBqQGpAaYBpwGpAaYBqQGpAacBqAGpAacBqQGpAagBpQGpAagBqQGpAaoBqwGvAaoBrwGuAasBrAGwAasBsAGvAawBrQGxAawBsQGwAa0BqgGuAa0BrgGxAa4BrwGzAa4BswGyAa8BsAG0Aa8BtAGzAbABsQG1AbABtQG0AbEBrgGyAbEBsgG1AbIBswG3AbIBtwG2AbMBtAG4AbMBuAG3AbQBtQG5AbQBuQG4AbUBsgG2AbUBtgG5AbYBtwG6AbYBugG6AbcBuAG6AbcBugG6AbgBuQG6AbgBugG6AbkBtgG6AbkBugG6AbsBvAHAAbsBwAG/AbwBvQHBAbwBwQHAAb0BvgHCAb0BwgHBAb4BuwG/Ab4BvwHCAb8BwAHEAb8BxAHDAcABwQHFAcABxQHEAcEBwgHGAcEBxgHFAcIBvwHDAcIBwwHGAcMBxAHIAcMByAHHAcQBxQHJAcQByQHIAcUBxgHKAcUBygHJAcYBwwHHAcYBxwHKAccByAHLAccBywHLAcgByQHLAcgBywHLAckBygHLAckBywHLAcoBxwHLAcoBywHLAcwBzQHRAcwB0QHQAc0BzgHSAc0B0gHRAc4BzwHTAc4B0wHSAc8BzAHQAc8B0AHTAdAB0QHVAdAB1QHUAdEB0gHWAdEB1gHVAdIB0wHXAdIB1wHWAdMB0AHUAdMB1AHXAdQB1QHZAdQB2QHYAdUB1gHaAdUB2gHZAdYB1wHbAdYB2wHaAdcB1AHYAdcB2AHbAdgB2QHcAdgB3AHcAdkB2gHcAdkB3AHcAdoB2wHcAdoB3AHcAdsB2AHcAdsB3AHcAd0B3gHiAd0B4gHhAd4B3wHjAd4B4wHiAd8B4AHkAd8B5AHjAeAB3QHhAeAB4QHkAeEB4gHmAeEB5gHlAeIB4wHnAeIB5wHmAeMB5AHoAeMB6AHnAeQB4QHlAeQB5QHoAeUB5gHqAeUB6gHpAeYB5wHrAeYB6wHqAecB6AHsAecB7AHrAegB5QHpAegB6QHsAekB6gHtAekB7QHtAeoB6wHtAeoB7QHtAesB7AHtAesB7QHtAewB6QHtAewB7QHtAe4B7wHzAe4B8wHyAe8B8AH0Ae8B9AHzAfAB8QH1AfAB9QH0AfEB7gHyAfEB8gH1AfIB8wH3AfIB9wH2AfMB9AH4AfMB+AH3AfQB9QH5AfQB+QH4AfUB8gH2AfUB9gH5AfYB9wH7AfYB+wH6AfcB+AH8AfcB/AH7AfgB+QH9AfgB/QH8AfkB9gH6AfkB+gH9AfoB+wH+AfoB/gH+AfsB/AH+AfsB/gH+AfwB/QH+AfwB/gH+Af0B+gH+Af0B/gH+Af8BAAIEAv8BBAIDAgACAQIFAgACBQIEAgECAgIGAgECBgIFAgIC/wEDAgICAwIGAgMCBAIIAgMCCAIHAgQCBQIJAgQCCQIIAgUCBgIKAgUCCgIJAgYCAwIHAgYCBwIKAgcCCAIMAgcCDAILAggCCQINAggCDQIMAgkCCgIOAgkCDgINAgoCBwILAgoCCwIOAgsCDAIPAgsCDwIPAgwCDQIPAgwCDwIPAg0CDgIPAg0CDwIPAg4CCwIPAg4CDwIPAhACEQIVAhACFQIUAhECEgIWAhECFgIVAhICEwIXAhICFwIWAhMCEAIUAhMCFAIXAhQCFQIZAhQCGQIYAhUCFgIaAhUCGgIZAhYCFwIbAhYCGwIaAhcCFAIYAhcCGAIbAhgCGQIdAhgCHQIcAhkCGgIeAhkCHgIdAhoCGwIfAhoCHwIeAhsCGAIcAhsCHAIfAhwCHQIgAhwCIAIgAh0CHgIgAh0CIAIgAh4CHwIgAh4CIAIgAh8CHAIgAh8CIAIgAiECIgImAiECJgIlAiICIwInAiICJwImAiMCJAIoAiMCKAInAiQCIQIlAiQCJQIoAiUCJgIqAiUCKgIpAiYCJwIrAiYCKwIqAicCKAIsAicCLAIrAigCJQIpAigCKQIsAikCKgIuAikCLgItAioCKwIvAioCLwIuAisCLAIwAisCMAIvAiwCKQItAiwCLQIwAi0CLgIxAi0CMQIxAi4CLwIxAi4CMQIxAi8CMAIxAi8CMQIxAjACLQIxAjACMQIxAjICMwI2AjICNgI1AjMCNAI3AjMCNwI2AjQCMgI1AjQCNQI3AjUCNgI4AjUCOAI4AjYCNwI4AjYCOAI4AjcCNQI4AjcCOAI4AjkCOgI9AjkCPQI8AjoCOwI+AjoCPgI9AjsCOQI8AjsCPAI+AjwCPQI/AjwCPwI/Aj0CPgI/Aj0CPwI/Aj4CPAI/Aj4CPwI/AkACQQJEAkACRAJDAkECQgJFAkECRQJEAkICQAJDAkICQwJFAkMCRAJGAkMCRgJGAkQCRQJGAkQCRgJGAkUCQwJGAkUCRgJGAkcCSAJLAkcCSwJKAkgCSQJMAkgCTAJLAkkCRwJKAkkCSgJMAkoCSwJNAkoCTQJNAksCTAJNAksCTQJNAkwCSgJNAkwCTQJNAk4CTwJSAk4CUgJRAk8CUAJTAk8CUwJSAlACTgJRAlACUQJTAlECUgJUAlECVAJUAlICUwJUAlICVAJUAlMCUQJUAlMCVAJUAlUCVgJZAlUCWQJYAlYCVwJaAlYCWgJZAlcCVQJYAlcCWAJaAlgCWQJbAlgCWwJbAlkCWgJbAlkCWwJbAloCWAJbAloCWwJbAlwCXQJgAlwCYAJfAl0CXgJhAl0CYQJgAl4CXAJfAl4CXwJhAl8CYAJiAl8CYgJiAmACYQJiAmACYgJiAmECXwJiAmECYgJiAmMCZAJnAmMCZwJmAmQCZQJoAmQCaAJnAmUCYwJmAmUCZgJoAmYCZwJpAmYCaQJpAmcCaAJpAmcCaQJpAmgCZgJpAmgCaQJpAmoCawJuAmoCbgJtAmsCbAJvAmsCbwJuAmwCagJtAmwCbQJvAm0CbgJwAm0CcAJwAm4CbwJwAm4CcAJwAm8CbQJwAm8CcAJwAnECcgJ1AnECdQJ0AnICcwJ2AnICdgJ1AnMCcQJ0AnMCdAJ2AnQCdQJ3AnQCdwJ3AnUCdgJ3AnUCdwJ3AnYCdAJ3AnYCdwJ3AngCeQJ8AngCfAJ7AnkCegJ9AnkCfQJ8AnoCeAJ7AnoCewJ9AnsCfAJ+AnsCfgJ+AnwCfQJ+AnwCfgJ+An0CewJ+An0CfgJ+An8CgAKDAn8CgwKCAoACgQKEAoAChAKDAoECfwKCAoECggKEAoICgwKFAoIChQKFAoMChAKFAoMChQKFAoQCggKFAoQChQKFAoYChwKKAoYCigKJAocCiAKLAocCiwKKAogChgKJAogCiQKLAokCigKMAokCjAKMAooCiwKMAooCjAKMAosCiQKMAosCjAKMAo0CjgKRAo0CkQKQAo4CjwKSAo4CkgKRAo8CjQKQAo8CkAKSApACkQKTApACkwKTApECkgKTApECkwKTApICkAKTApICkwKTApQClQKYApQCmAKXApUClgKZApUCmQKYApYClAKXApYClwKZApcCmAKaApcCmgKaApgCmQKaApgCmgKaApkClwKaApkCmgKaApsCnAKfApsCnwKeApwCnQKgApwCoAKfAp0CmwKeAp0CngKgAp4CnwKhAp4CoQKhAp8CoAKhAp8CoQKhAqACngKhAqACoQKhAqICowKmAqICpgKlAqMCpAKnAqMCpwKmAqQCogKlAqQCpQKnAqUCpgKoAqUCqAKoAqYCpwKoAqYCqAKoAqcCpQKoAqcCqAKoAqkCqgKtAqkCrQKsAqoCqwKuAqoCrgKtAqsCqQKsAqsCrAKuAqwCrQKvAqwCrwKvAq0CrgKvAq0CrwKvAq4CrAKvAq4CrwKvArACsQK0ArACtAKzArECsgK1ArECtQK0ArICsAKzArICswK1ArMCtAK2ArMCtgK2ArQCtQK2ArQCtgK2ArUCswK2ArUCtgK2ArcCuAK7ArcCuwK6ArgCuQK8ArgCvAK7ArkCtwK6ArkCugK8AroCuwK9AroCvQK9ArsCvAK9ArsCvQK9ArwCugK9ArwCvQK9Ar4CvwLCAr4CwgLBAr8CwALDAr8CwwLCAsACvgLBAsACwQLDAsECwgLEAsECxALEAsICwwLEAsICxALEAsMCwQLEAsMCxALEAsUCxgLJAsUCyQLIAsYCxwLKAsYCygLJAscCxQLIAscCyALKAsgCyQLLAsgCywLLAskCygLLAskCywLLAsoCyALLAsoCywLLAswCzQLQAswC0ALPAs0CzgLRAs0C0QLQAs4CzALPAs4CzwLRAs8C0ALSAs8C0gLSAtAC0QLSAtAC0gLSAtECzwLSAtEC0gLSAtMC1ALXAtMC1wLWAtQC1QLYAtQC2ALXAtUC0wLWAtUC1gLYAtYC1wLZAtYC2QLZAtcC2ALZAtcC2QLZAtgC1gLZAtgC2QLZAtoC2wLeAtoC3gLdAtsC3ALfAtsC3wLeAtwC2gLdAtwC3QLfAt0C3gLgAt0C4ALgAt4C3wLgAt4C4ALgAt8C3QLgAt8C4ALgAuEC4gLlAuEC5QLkAuIC4wLmAuIC5gLlAuMC4QLkAuMC5ALmAuQC5QLnAuQC5wLnAuUC5gLnAuUC5wLnAuYC5ALnAuYC5wLnAugC6QLsAugC7ALrAukC6gLtAukC7QLsAuoC6ALrAuoC6wLtAusC7ALuAusC7gLuAuwC7QLuAuwC7gLuAu0C6wLuAu0C7gLuAu8C8ALzAu8C8wLyAvAC8QL0AvAC9ALzAvEC7wLyAvEC8gL0AvIC8wL1AvIC9QL1AvMC9AL1AvMC9QL1AvQC8gL1AvQC9QL1AvYC9wL6AvYC+gL5AvcC+AL7AvcC+wL6AvgC9gL5AvgC+QL7AvkC+gL8AvkC/AL8AvoC+wL8AvoC/AL8AvsC+QL8AvsC/AL8Av0C/gIBA/0CAQMAA/4C/wICA/4CAgMBA/8C/QIAA/8CAAMCAwADAQMDAwADAwMDAwEDAgMDAwEDAwMDAwIDAAMDAwIDAwMDAwQDBQMIAwQDCAMHAwUDBgMJAwUDCQMIAwYDBAMHAwYDBwMJAwcDCAMKAwcDCgMKAwgDCQMKAwgDCgMKAwkDBwMKAwkDCgMKAwsDDAMPAwsDDwMOAwwDDQMQAwwDEAMPAw0DCwMOAw0DDgMQAw4DDwMRAw4DEQMRAw8DEAMRAw8DEQMRAxADDgMRAxADEQMRAxIDEwMWAxIDFgMVAxMDFAMXAxMDFwMWAxQDEgMVAxQDFQMXAxUDFgMYAxUDGAMYAxYDFwMYAxYDGAMYAxcDFQMYAxcDGAMYAxkDGgMdAxkDHQMcAxoDGwMeAxoDHgMdAxsDGQMcAxsDHAMeAxwDHQMfAxwDHwMfAx0DHgMfAx0DHwMfAx4DHAMfAx4DHwMfAyADIQMkAyADJAMjAyEDIgMlAyEDJQMkAyIDIAMjAyIDIwMlAyMDJAMmAyMDJgMmAyQDJQMmAyQDJgMmAyUDIwMmAyUDJgMmAycDKAMrAycDKwMqAygDKQMsAygDLAMrAykDJwMqAykDKgMsAyoDKwMtAyoDLQMtAysDLAMtAysDLQMtAywDKgMtAywDLQMtAy4DLwMyAy4DMgMxAy8DMAMzAy8DMwMyAzADLgMxAzADMQMzAzEDMgM0AzEDNAM0AzIDMwM0AzIDNAM0AzMDMQM0AzMDNAM0AzUDNgM5AzUDOQM4AzYDNwM6AzYDOgM5AzcDNQM4AzcDOAM6AzgDOQM7AzgDOwM7AzkDOgM7AzkDOwM7AzoDOAM7AzoDOwM7AzwDPQNAAzwDQAM/Az0DPgNBAz0DQQNAAz4DPAM/Az4DPwNBAz8DQANCAz8DQgNCA0ADQQNCA0ADQgNCA0EDPwNCA0EDQgNCA0MDRANHA0MDRwNGA0QDRQNIA0QDSANHA0UDQwNGA0UDRgNIA0YDRwNJA0YDSQNJA0cDSANJA0cDSQNJA0gDRgNJA0gDSQNJA0oDSwNOA0oDTgNNA0sDTANPA0sDTwNOA0wDSgNNA0wDTQNPA00DTgNQA00DUANQA04DTwNQA04DUANQA08DTQNQA08DUANQA1EDUgNVA1EDVQNUA1IDUwNWA1IDVgNVA1MDUQNUA1MDVANWA1QDVQNXA1QDVwNXA1UDVgNXA1UDVwNXA1YDVANXA1YDVwNXA1gDWQNcA1gDXANbA1kDWgNdA1kDXQNcA1oDWANbA1oDWwNdA1sDXANeA1sDXgNeA1wDXQNeA1wDXgNeA10DWwNeA10DXgNeA18DYANjA18DYwNiA2ADYQNkA2ADZANjA2EDXwNiA2EDYgNkA2IDYwNlA2IDZQNlA2MDZANlA2MDZQNlA2QDYgNlA2QDZQNlA2YDZwNqA2YDagNpA2cDaANrA2cDawNqA2gDZgNpA2gDaQNrA2kDagNsA2kDbANsA2oDawNsA2oDbANsA2sDaQNsA2sDbANsA20DbgNxA20DcQNwA24DbwNyA24DcgNxA28DbQNwA28DcANyA3ADcQNzA3ADcwNzA3EDcgNzA3EDcwNzA3IDcANzA3IDcwNzA3QDdQN4A3QDeAN3A3UDdgN5A3UDeQN4A3YDdAN3A3YDdwN5A3cDeAN6A3cDegN6A3gDeQN6A3gDegN6A3kDdwN6A3kDegN6A3sDfAN/A3sDfwN+A3wDfQOAA3wDgAN/A30DewN+A30DfgOAA34DfwOBA34DgQOBA38DgAOBA38DgQOBA4ADfgOBA4ADgQOBA4IDgwOGA4IDhgOFA4MDhAOHA4MDhwOGA4QDggOFA4QDhQOHA4UDhgOIA4UDiAOIA4YDhwOIA4YDiAOIA4cDhQOIA4cDiAOIA4kDigONA4kDjQOMA4oDiwOOA4oDjgONA4sDiQOMA4sDjAOOA4wDjQOPA4wDjwOPA40DjgOPA40DjwOPA44DjAOPA44DjwOPA5ADkQOUA5ADlAOTA5EDkgOVA5EDlQOUA5IDkAOTA5IDkwOVA5MDlAOWA5MDlgOWA5QDlQOWA5QDlgOWA5UDkwOWA5UDlgOWA5cDmAObA5cDmwOaA5gDmQOcA5gDnAObA5kDlwOaA5kDmgOcA5oDmwOdA5oDnQOdA5sDnAOdA5sDnQOdA5wDmgOdA5wDnQOdA54DnwOiA54DogOhA58DoAOjA58DowOiA6ADngOhA6ADoQOjA6EDogOkA6EDpAOkA6IDowOkA6IDpAOkA6MDoQOkA6MDpAOkA6UDpgOpA6UDqQOoA6YDpwOqA6YDqgOpA6cDpQOoA6cDqAOqA6gDqQOrA6gDqwOrA6kDqgOrA6kDqwOrA6oDqAOrA6oDqwOrA6wDrQOwA6wDsAOvA60DrgOxA60DsQOwA64DrAOvA64DrwOxA68DsAOyA68DsgOyA7ADsQOyA7ADsgOyA7EDrwOyA7EDsgOyA7MDtAO3A7MDtwO2A7QDtQO4A7QDuAO3A7UDswO2A7UDtgO4A7YDtwO5A7YDuQO5A7cDuAO5A7cDuQO5A7gDtgO5A7gDuQO5A7oDuwO+A7oDvgO9A7sDvAO/A7sDvwO+A7wDugO9A7wDvQO/A70DvgPAA70DwAPAA74DvwPAA74DwAPAA78DvQPAA78DwAPAA8EDwgPFA8EDxQPEA8IDwwPGA8IDxgPFA8MDwQPEA8MDxAPGA8QDxQPHA8QDxwPHA8UDxgPHA8UDxwPHA8YDxAPHA8YDxwPHA8gDyQPMA8gDzAPLA8kDygPNA8kDzQPMA8oDyAPLA8oDywPNA8sDzAPOA8sDzgPOA8wDzQPOA8wDzgPOA80DywPOA80DzgPOA88D0APTA88D0wPSA9AD0QPUA9AD1APTA9EDzwPSA9ED0gPUA9ID0wPVA9ID1QPVA9MD1APVA9MD1QPVA9QD0gPVA9QD1QPVA9YD1wPaA9YD2gPZA9cD2APbA9cD2wPaA9gD1gPZA9gD2QPbA9kD2gPcA9kD3APcA9oD2wPcA9oD3APcA9sD2QPcA9sD3APcA90D3gPhA90D4QPgA94D3wPiA94D4gPhA98D3QPgA98D4APiA+AD4QPjA+AD4wPjA+ED4gPjA+ED4wPjA+ID4APjA+ID4wPjA+QD5QPoA+QD6APnA+UD5gPpA+UD6QPoA+YD5APnA+YD5wPpA+cD6APqA+cD6gPqA+gD6QPqA+gD6gPqA+kD5wPqA+kD6gPqA+sD7APvA+sD7wPuA+wD7QPwA+wD8APvA+0D6wPuA+0D7gPwA+4D7wPxA+4D8QPxA+8D8APxA+8D8QPxA/AD7gPxA/AD8QPxA/ID8wP2A/ID9gP1A/MD9AP3A/MD9wP2A/QD8gP1A/QD9QP3A/UD9gP4A/UD+AP4A/YD9wP4A/YD+AP4A/cD9QP4A/cD+AP4A/kD+gP9A/kD/QP8A/oD+wP+A/oD/gP9A/sD+QP8A/sD/AP+A/wD/QP/A/wD/wP/A/0D/gP/A/0D/wP/A/4D/AP/A/4D/wP/AwAEAQQEBAAEBAQDBAEEAgQFBAEEBQQEBAIEAAQDBAIEAwQFBAMEBAQGBAMEBgQGBAQEBQQGBAQEBgQGBAUEAwQGBAUEBgQGBAcECAQLBAcECwQKBAgECQQMBAgEDAQLBAkEBwQKBAkECgQMBAoECwQNBAoEDQQNBAsEDAQNBAsEDQQNBAwECgQNBAwEDQQNBA4EDwQSBA4EEgQRBA8EEAQTBA8EEwQSBBAEDgQRBBAEEQQTBBEEEgQUBBEEFAQUBBIEEwQUBBIEFAQUBBMEEQQUBBMEFAQUBBUEFgQZBBUEGQQYBBYEFwQaBBYEGgQZBBcEFQQYBBcEGAQaBBgEGQQbBBgEGwQbBBkEGgQbBBkEGwQbBBoEGAQbBBoEGwQbBBwEHQQgBBwEIAQfBB0EHgQhBB0EIQQgBB4EHAQfBB4EHwQhBB8EIAQiBB8EIgQiBCAEIQQiBCAEIgQiBCEEHwQiBCEEIgQiBCMEJAQnBCMEJwQmBCQEJQQoBCQEKAQnBCUEIwQmBCUEJgQoBCYEJwQpBCYEKQQpBCcEKAQpBCcEKQQpBCgEJgQpBCgEKQQpBCoEKwQuBCoELgQtBCsELAQvBCsELwQuBCwEKgQtBCwELQQvBC0ELgQwBC0EMAQwBC4ELwQwBC4EMAQwBC8ELQQwBC8EMAQwBDEEMgQ1BDEENQQ0BDIEMwQ2BDIENgQ1BDMEMQQ0BDMENAQ2BDQENQQ3BDQENwQ3BDUENgQ3BDUENwQ3BDYENAQ3BDYENwQ3BDgEOQQ8BDgEPAQ7BDkEOgQ9BDkEPQQ8BDoEOAQ7BDoEOwQ9BDsEPAQ+BDsEPgQ+BDwEPQQ+BDwEPgQ+BD0EOwQ+BD0EPgQ+BD8EQARDBD8EQwRCBEAEQQREBEAERARDBEEEPwRCBEEEQgREBEIEQwRFBEIERQRFBEMERARFBEMERQRFBEQEQgRFBEQERQRFBEYERwRKBEYESgRJBEcESARLBEcESwRKBEgERgRJBEgESQRLBEkESgRMBEkETARMBEoESwRMBEoETARMBEsESQRMBEsETARMBE0ETgRRBE0EUQRQBE4ETwRSBE4EUgRRBE8ETQRQBE8EUARSBFAEUQRTBFAEUwRTBFEEUgRTBFEEUwRTBFIEUARTBFIEUwRTBFQEVQRYBFQEWARXBFUEVgRZBFUEWQRYBFYEVARXBFYEVwRZBFcEWARaBFcEWgRaBFgEWQRaBFgEWgRaBFkEVwRaBFkEWgRaBFsEXARfBFsEXwReBFwEXQRgBFwEYARfBF0EWwReBF0EXgRgBF4EXwRhBF4EYQRhBF8EYARhBF8EYQRhBGAEXgRhBGAEYQRhBGIEYwRmBGIEZgRlBGMEZARnBGMEZwRmBGQEYgRlBGQEZQRnBGUEZgRoBGUEaARoBGYEZwRoBGYEaARoBGcEZQRoBGcEaARoBGkEagRtBGkEbQRsBGoEawRuBGoEbgRtBGsEaQRsBGsEbARuBGwEbQRvBGwEbwRvBG0EbgRvBG0EbwRvBG4EbARvBG4EbwRvBHAEcQR0BHAEdARzBHEEcgR1BHEEdQR0BHIEcARzBHIEcwR1BHMEdAR2BHMEdgR2BHQEdQR2BHQEdgR2BHUEcwR2BHUEdgR2BHcEeAR7BHcEewR6BHgEeQR8BHgEfAR7BHkEdwR6BHkEegR8BHoEewR9BHoEfQR9BHsEfAR9BHsEfQR9BHwEegR9BHwEfQR9BH4EfwSCBH4EggSBBH8EgASDBH8EgwSCBIAEfgSBBIAEgQSDBIEEggSEBIEEhASEBIIEgwSEBIIEhASEBIMEgQSEBIMEhASEBIUEhgSJBIUEiQSIBIYEhwSKBIYEigSJBIcEhQSIBIcEiASKBIgEiQSLBIgEiwSLBIkEigSLBIkEiwSLBIoEiASLBIoEiwSLBIwEjQSQBIwEkASPBI0EjgSRBI0EkQSQBI4EjASPBI4EjwSRBI8EkASSBI8EkgSSBJAEkQSSBJAEkgSSBJEEjwSSBJEEkgSSBJMElASXBJMElwSWBJQElQSYBJQEmASXBJUEkwSWBJUElgSYBJYElwSZBJYEmQSZBJcEmASZBJcEmQSZBJgElgSZBJgEmQSZBJoEmwSeBJoEngSdBJsEnASfBJsEnwSeBJwEmgSdBJwEnQSfBJ0EngSgBJ0EoASgBJ4EnwSgBJ4EoASgBJ8EnQSgBJ8EoASgBKEEogSlBKEEpQSkBKIEowSmBKIEpgSlBKMEoQSkBKMEpASmBKQEpQSnBKQEpwSnBKUEpgSnBKUEpwSnBKYEpASnBKYEpwSnBKgEqQSsBKgErASrBKkEqgStBKkErQSsBKoEqASrBKoEqwStBKsErASuBKsErgSuBKwErQSuBKwErgSuBK0EqwSuBK0ErgSuBK8EsASzBK8EswSyBLAEsQS0BLAEtASzBLEErwSyBLEEsgS0BLIEswS1BLIEtQS1BLMEtAS1BLMEtQS1BLQEsgS1BLQEtQS1BLYEtwS6BLYEugS5BLcEuAS7BLcEuwS6BLgEtgS5BLgEuQS7BLkEugS8BLkEvAS8BLoEuwS8BLoEvAS8BLsEuQS8BLsEvAS8BL0EvgTBBL0EwQTABL4EvwTCBL4EwgTBBL8EvQTABL8EwATCBMAEwQTDBMAEwwTDBMEEwgTDBMEEwwTDBMIEwATDBMIEwwTDBMQExQTIBMQEyATHBMUExgTJBMUEyQTIBMYExATHBMYExwTJBMcEyATKBMcEygTKBMgEyQTKBMgEygTKBMkExwTKBMkEygTKBMsEzATPBMsEzwTOBMwEzQTQBMwE0ATPBM0EywTOBM0EzgTQBM4EzwTRBM4E0QTRBM8E0ATRBM8E0QTRBNAEzgTRBNAE0QTRBNIE0wTWBNIE1gTVBNME1ATXBNME1wTWBNQE0gTVBNQE1QTXBNUE1gTYBNUE2ATYBNYE1wTYBNYE2ATYBNcE1QTYBNcE2ATYBNkE2gTdBNkE3QTcBNoE2wTeBNoE3gTdBNsE2QTcBNsE3ATeBNwE3QTfBNwE3wTfBN0E3gTfBN0E3wTfBN4E3ATfBN4E3wTfBOAE4QTkBOAE5ATjBOEE4gTlBOEE5QTkBOIE4ATjBOIE4wTlBOME5ATmBOME5gTmBOQE5QTmBOQE5gTmBOUE4wTmBOUE5gTmBOcE6ATrBOcE6wTqBOgE6QTsBOgE7ATrBOkE5wTqBOkE6gTsBOoE6wTtBOoE7QTtBOsE7ATtBOsE7QTtBOwE6gTtBOwE7QTtBO4E7wTyBO4E8gTxBO8E8ATzBO8E8wTyBPAE7gTxBPAE8QTzBPEE8gT0BPEE9AT0BPIE8wT0BPIE9AT0BPME8QT0BPME9AT0BPUE9gT5BPUE+QT4BPYE9wT6BPYE+gT5BPcE9QT4BPcE+AT6BPgE+QT7BPgE+wT7BPkE+gT7BPkE+wT7BPoE+AT7BPoE+wT7BPwE/QQABfwEAAX/BP0E/gQBBf0EAQUABf4E/AT/BP4E/wQBBf8EAAUCBf8EAgUCBQAFAQUCBQAFAgUCBQEF/wQCBQEFAgUCBQMFBAUHBQMFBwUGBQQFBQUIBQQFCAUHBQUFAwUGBQUFBgUIBQYFBwUJBQYFCQUJBQcFCAUJBQcFCQUJBQgFBgUJBQgFCQUJBQoFCwUOBQoFDgUNBQsFDAUPBQsFDwUOBQwFCgUNBQwFDQUPBQ0FDgUQBQ0FEAUQBQ4FDwUQBQ4FEAUQBQ8FDQUQBQ8FEAUQBREFEgUVBREFFQUUBRIFEwUWBRIFFgUVBRMFEQUUBRMFFAUWBRQFFQUXBRQFFwUXBRUFFgUXBRUFFwUXBRYFFAUXBRYFFwUXBRgFGQUcBRgFHAUbBRkFGgUdBRkFHQUcBRoFGAUbBRoFGwUdBRsFHAUeBRsFHgUeBRwFHQUeBRwFHgUeBR0FGwUeBR0FHgUeBR8FIAUjBR8FIwUiBSAFIQUkBSAFJAUjBSEFHwUiBSEFIgUkBSIFIwUlBSIFJQUlBSMFJAUlBSMFJQUlBSQFIgUlBSQFJQUlBSYFJwUqBSYFKgUpBScFKAUrBScFKwUqBSgFJgUpBSgFKQUrBSkFKgUsBSkFLAUsBSoFKwUsBSoFLAUsBSsFKQUsBSsFLAUsBS0FLgUxBS0FMQUwBS4FLwUyBS4FMgUxBS8FLQUwBS8FMAUyBTAFMQUzBTAFMwUzBTEFMgUzBTEFMwUzBTIFMAUzBTIFMwUzBTQFNQU4BTQFOAU3BTUFNgU5BTUFOQU4BTYFNAU3BTYFNwU5BTcFOAU6BTcFOgU6BTgFOQU6BTgFOgU6BTkFNwU6BTkFOgU6BTsFPAU/BTsFPwU+BTwFPQVABTwFQAU/BT0FOwU+BT0FPgVABT4FPwVBBT4FQQVBBT8FQAVBBT8FQQVBBUAFPgVBBUAFQQVBBUIFQwVGBUIFRgVFBUMFRAVHBUMFRwVGBUQFQgVFBUQFRQVHBUUFRgVIBUUFSAVIBUYFRwVIBUYFSAVIBUcFRQVIBUcFSAVIBUkFSgVNBUkFTQVMBUoFSwVOBUoFTgVNBUsFSQVMBUsFTAVOBUwFTQVPBUwFTwVPBU0FTgVPBU0FTwVPBU4FTAVPBU4FTwVPBVAFUQVUBVAFVAVTBVEFUgVVBVEFVQVUBVIFUAVTBVIFUwVVBVMFVAVWBVMFVgVWBVQFVQVWBVQFVgVWBVUFUwVWBVUFVgVWBVcFWAVbBVcFWwVaBVgFWQVcBVgFXAVbBVkFVwVaBVkFWgVcBVoFWwVdBVoFXQVdBVsFXAVdBVsFXQVdBVwFWgVdBVwFXQVdBV4FXwViBV4FYgVhBV8FYAVjBV8FYwViBWAFXgVhBWAFYQVjBWEFYgVkBWEFZAVkBWIFYwVkBWIFZAVkBWMFYQVkBWMFZAVkBWUFZgVpBWUFaQVoBWYFZwVqBWYFagVpBWcFZQVoBWcFaAVqBWgFaQVrBWgFawVrBWkFagVrBWkFawVrBWoFaAVrBWoFawVrBWwFbQVwBWwFcAVvBW0FbgVxBW0FcQVwBW4FbAVvBW4FbwVxBW8FcAVyBW8FcgVyBXAFcQVyBXAFcgVyBXEFbwVyBXEFcgVyBXMFdAV3BXMFdwV2BXQFdQV4BXQFeAV3BXUFcwV2BXUFdgV4BXYFdwV5BXYFeQV5BXcFeAV5BXcFeQV5BXgFdgV5BXgFeQV5BXoFewV+BXoFfgV9BXsFfAV/BXsFfwV+BXwFegV9BXwFfQV/BX0FfgWABX0FgAWABX4FfwWABX4FgAWABX8FfQWABX8FgAWABYEFggWFBYEFhQWEBYIFgwWGBYIFhgWFBYMFgQWEBYMFhAWGBYQFhQWHBYQFhwWHBYUFhgWHBYUFhwWHBYYFhAWHBYYFhwWHBYgFiQWMBYgFjAWLBYkFigWNBYkFjQWMBYoFiAWLBYoFiwWNBYsFjAWOBYsFjgWOBYwFjQWOBYwFjgWOBY0FiwWOBY0FjgWOBY8FkAWTBY8FkwWSBZAFkQWUBZAFlAWTBZEFjwWSBZEFkgWUBZIFkwWVBZIFlQWVBZMFlAWVBZMFlQWVBZQFkgWVBZQFlQWVBZYFlwWaBZYFmgWZBZcFmAWbBZcFmwWaBZgFlgWZBZgFmQWbBZkFmgWcBZkFnAWcBZoFmwWcBZoFnAWcBZsFmQWcBZsFnAWcBZ0FngWhBZ0FoQWgBZ4FnwWiBZ4FogWhBZ8FnQWgBZ8FoAWiBaAFoQWjBaAFowWjBaEFogWjBaEFowWjBaIFoAWjBaIFowWjBaQFpQWoBaQFqAWnBaUFpgWpBaUFqQWoBaYFpAWnBaYFpwWpBacFqAWqBacFqgWqBagFqQWqBagFqgWqBakFpwWqBakFqgWqBasFrAWvBasFrwWuBawFrQWwBawFsAWvBa0FqwWuBa0FrgWwBa4FrwWxBa4FsQWxBa8FsAWxBa8FsQWxBbAFrgWxBbAFsQWxBbIFswW2BbIFtgW1BbMFtAW3BbMFtwW2BbQFsgW1BbQFtQW3BbUFtgW4BbUFuAW4BbYFtwW4BbYFuAW4BbcFtQW4BbcFuAW4BbkFugW9BbkFvQW8BboFuwW+BboFvgW9BbsFuQW8BbsFvAW+BbwFvQW/BbwFvwW/Bb0FvgW/Bb0FvwW/Bb4FvAW/Bb4FvwW/BcAFwQXEBcAFxAXDBcEFwgXFBcEFxQXEBcIFwAXDBcIFwwXFBcMFxAXGBcMFxgXGBcQFxQXGBcQFxgXGBcUFwwXGBcUFxgXGBccFyAXLBccFywXKBcgFyQXMBcgFzAXLBckFxwXKBckFygXMBcoFywXNBcoFzQXNBcsFzAXNBcsFzQXNBcwFygXNBcwFzQXNBc4FzwXSBc4F0gXRBc8F0AXTBc8F0wXSBdAFzgXRBdAF0QXTBdEF0gXUBdEF1AXUBdIF0wXUBdIF1AXUBdMF0QXUBdMF1AXUBdUF1gXZBdUF2QXYBdYF1wXaBdYF2gXZBdcF1QXYBdcF2AXaBdgF2QXbBdgF2wXbBdkF2gXbBdkF2wXbBdoF2AXbBdoF2wXbBdwF3QXgBdwF4AXfBd0F3gXhBd0F4QXgBd4F3AXfBd4F3wXhBd8F4AXiBd8F4gXiBeAF4QXiBeAF4gXiBeEF3wXiBeEF4gXiBeMF5AXnBeMF5wXmBeQF5QXoBeQF6AXnBeUF4wXmBeUF5gXoBeYF5wXpBeYF6QXpBecF6AXpBecF6QXpBegF5gXpBegF6QXpBeoF6wXuBeoF7gXtBesF7AXvBesF7wXuBewF6gXtBewF7QXvBe0F7gXwBe0F8AXwBe4F7wXwBe4F8AXwBe8F7QXwBe8F8AXwBfEF8gX1BfEF9QX0BfIF8wX2BfIF9gX1BfMF8QX0BfMF9AX2BfQF9QX3BfQF9wX3BfUF9gX3BfUF9wX3BfYF9AX3BfYF9wX3BfgF+QX8BfgF/AX7BfkF+gX9BfkF/QX8BfoF+AX7BfoF+wX9BfsF/AX+BfsF/gX+BfwF/QX+BfwF/gX+Bf0F+wX+Bf0F/gX+Bf8FAAYDBv8FAwYCBgAGAQYEBgAGBAYDBgEG/wUCBgEGAgYEBgIGAwYFBgIGBQYFBgMGBAYFBgMGBQYFBgQGAgYFBgQGBQYFBgYGBwYKBgYGCgYJBgcGCAYLBgcGCwYKBggGBgYJBggGCQYLBgkGCgYMBgkGDAYMBgoGCwYMBgoGDAYMBgsGCQYMBgsGDAYMBg0GDgYRBg0GEQYQBg4GDwYSBg4GEgYRBg8GDQYQBg8GEAYSBhAGEQYTBhAGEwYTBhEGEgYTBhEGEwYTBhIGEAYTBhIGEwYTBhQGFQYYBhQGGAYXBhUGFgYZBhUGGQYYBhYGFAYXBhYGFwYZBhcGGAYaBhcGGgYaBhgGGQYaBhgGGgYaBhkGFwYaBhkGGgYaBhsGHAYfBhsGHwYeBhwGHQYgBhwGIAYfBh0GGwYeBh0GHgYgBh4GHwYhBh4GIQYhBh8GIAYhBh8GIQYhBiAGHgYhBiAGIQYhBiIGIwYmBiIGJgYlBiMGJAYnBiMGJwYmBiQGIgYlBiQGJQYnBiUGJgYoBiUGKAYoBiYGJwYoBiYGKAYoBicGJQYoBicGKAYoBikGKgYtBikGLQYsBioGKwYuBioGLgYtBisGKQYsBisGLAYuBiwGLQYvBiwGLwYvBi0GLgYvBi0GLwYvBi4GLAYvBi4GLwYvBjAGMQY0BjAGNAYzBjEGMgY1BjEGNQY0BjIGMAYzBjIGMwY1BjMGNAY2BjMGNgY2BjQGNQY2BjQGNgY2BjUGMwY2BjUGNgY2BjcGOAY7BjcGOwY6BjgGOQY8BjgGPAY7BjkGNwY6BjkGOgY8BjoGOwY9BjoGPQY9BjsGPAY9BjsGPQY9BjwGOgY9BjwGPQY9Bj4GPwZCBj4GQgZBBj8GQAZDBj8GQwZCBkAGPgZBBkAGQQZDBkEGQgZEBkEGRAZEBkIGQwZEBkIGRAZEBkMGQQZEBkMGRAZEBkUGRgZJBkUGSQZIBkYGRwZKBkYGSgZJBkcGRQZIBkcGSAZKBkgGSQZLBkgGSwZLBkkGSgZLBkkGSwZLBkoGSAZLBkoGSwZLBkwGTQZQBkwGUAZPBk0GTgZRBk0GUQZQBk4GTAZPBk4GTwZRBk8GUAZSBk8GUgZSBlAGUQZSBlAGUgZSBlEGTwZSBlEGUgZSBlMGVAZXBlMGVwZWBlQGVQZYBlQGWAZXBlUGUwZWBlUGVgZYBlYGVwZZBlYGWQZZBlcGWAZZBlcGWQZZBlgGVgZZBlgGWQZZBloGWwZeBloGXgZdBlsGXAZfBlsGXwZeBlwGWgZdBlwGXQZfBl0GXgZgBl0GYAZgBl4GXwZgBl4GYAZgBl8GXQZgBl8GYAZgBmEGYgZlBmEGZQZkBmIGYwZmBmIGZgZlBmMGYQZkBmMGZAZmBmQGZQZnBmQGZwZnBmUGZgZnBmUGZwZnBmYGZAZnBmYGZwZnBmgGaQZsBmgGbAZrBmkGagZtBmkGbQZsBmoGaAZrBmoGawZtBmsGbAZuBmsGbgZuBmwGbQZuBmwGbgZuBm0GawZuBm0GbgZuBm8GcAZzBm8GcwZyBnAGcQZ0BnAGdAZzBnEGbwZyBnEGcgZ0BnIGcwZ1BnIGdQZ1BnMGdAZ1BnMGdQZ1BnQGcgZ1BnQGdQZ1BnYGdwZ6BnYGegZ5BncGeAZ7BncGewZ6BngGdgZ5BngGeQZ7BnkGegZ8BnkGfAZ8BnoGewZ8BnoGfAZ8BnsGeQZ8BnsGfAZ8Bn0GfgaBBn0GgQaABn4GfwaCBn4GggaBBn8GfQaABn8GgAaCBoAGgQaDBoAGgwaDBoEGggaDBoEGgwaDBoIGgAaDBoIGgwaDBoQGhQaIBoQGiAaHBoUGhgaJBoUGiQaIBoYGhAaHBoYGhwaJBocGiAaKBocGigaKBogGiQaKBogGigaKBokGhwaKBokGigaKBosGjAaPBosGjwaOBowGjQaQBowGkAaPBo0GiwaOBo0GjgaQBo4GjwaRBo4GkQaRBo8GkAaRBo8GkQaRBpAGjgaRBpAGkQaRBpIGkwaWBpIGlgaVBpMGlAaXBpMGlwaWBpQGkgaVBpQGlQaXBpUGlgaYBpUGmAaYBpYGlwaYBpYGmAaYBpcGlQaYBpcGmAaYBpkGmgadBpkGnQacBpoGmwaeBpoGngadBpsGmQacBpsGnAaeBpwGnQafBpwGnwafBp0GngafBp0GnwafBp4GnAafBp4GnwafBqAGoQakBqAGpAajBqEGogalBqEGpQakBqIGoAajBqIGowalBqMGpAamBqMGpgamBqQGpQamBqQGpgamBqUGowamBqUGpgamBqcGqAarBqcGqwaqBqgGqQasBqgGrAarBqkGpwaqBqkGqgasBqoGqwatBqoGrQatBqsGrAatBqsGrQatBqwGqgatBqwGrQatBq4GrwayBq4GsgaxBq8GsAazBq8GswayBrAGrgaxBrAGsQazBrEGsga0BrEGtAa0BrIGswa0BrIGtAa0BrMGsQa0BrMGtAa0BrUGtga5BrUGuQa4BrYGtwa6BrYGuga5BrcGtQa4BrcGuAa6BrgGuQa7BrgGuwa7BrkGuga7BrkGuwa7BroGuAa7BroGuwa7BrwGvQbABrwGwAa/Br0GvgbBBr0GwQbABr4GvAa/Br4GvwbBBr8GwAbCBr8GwgbCBsAGwQbCBsAGwgbCBsEGvwbCBsEGwgbCBsMGxAbHBsMGxwbGBsQGxQbIBsQGyAbHBsUGwwbGBsUGxgbIBsYGxwbJBsYGyQbJBscGyAbJBscGyQbJBsgGxgbJBsgGyQbJBsoGywbOBsoGzgbNBssGzAbPBssGzwbOBswGygbNBswGzQbPBs0GzgbQBs0G0AbQBs4GzwbQBs4G0AbQBs8GzQbQBs8G0AbQBtEG0gbVBtEG1QbUBtIG0wbWBtIG1gbVBtMG0QbUBtMG1AbWBtQG1QbXBtQG1wbXBtUG1gbXBtUG1wbXBtYG1AbXBtYG1wbXBtgG2QbcBtgG3AbbBtkG2gbdBtkG3QbcBtoG2AbbBtoG2wbdBtsG3AbeBtsG3gbeBtwG3QbeBtwG3gbeBt0G2wbeBt0G3gbeBt8G4AbjBt8G4wbiBuAG4QbkBuAG5AbjBuEG3wbiBuEG4gbkBuIG4wblBuIG5QblBuMG5AblBuMG5QblBuQG4gblBuQG5QblBuYG5wbqBuYG6gbpBucG6AbrBucG6wbqBugG5gbpBugG6QbrBukG6gbsBukG7AbsBuoG6wbsBuoG7AbsBusG6QbsBusG7AbsBu0G7gbxBu0G8QbwBu4G7wbyBu4G8gbxBu8G7QbwBu8G8AbyBvAG8QbzBvAG8wbzBvEG8gbzBvEG8wbzBvIG8AbzBvIG8wbzBvQG9Qb4BvQG+Ab3BvUG9gb5BvUG+Qb4BvYG9Ab3BvYG9wb5BvcG+Ab6BvcG+gb6BvgG+Qb6BvgG+gb6BvkG9wb6BvkG+gb6BvsG/Ab/BvsG/wb+BvwG/QYAB/wGAAf/Bv0G+wb+Bv0G/gYAB/4G/wYBB/4GAQcBB/8GAAcBB/8GAQcBBwAH/gYBBwAHAQcBBwIHAwcGBwIHBgcFBwMHBAcHBwMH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VU5CVlV0U01TWUFHOUgwPU1HKzs7Q1xAQTc5VWNXRm1PklgwOUhBSUBqaXdtemlSQDs0U0FEQEhRV1E/Ti5ETURkTm1oc0dnWnWJalpeb11WU4yMa5OhXVQ/dllPUVxPPlZPRVpdXFN4kj9ITUVRVWFIcmN2g0BQRFl2hUt4WcFpzDs5PSlARFFTal5cbWpTRm8/l3NPT2Vof1s9T2pgg1U9YGJtY0EyQzdLc2ZjZXinRDtBN0hDalVTSks7VT9pRFpeYG9kgnheUWZ1VXOASEZeREZNbmuAjaegbVppdGxjT2BYWpjAUUNGZ0gsPz1rlTdTSmBmaUxLU1yITnJkc15nh8Cq51OFaGdTVGlfWU5cWlFISFZUW1FTfHRRO0NGYGZaY5JrjatxZnBXgYFWaEeDhXdcdnRnZYt6bWVdXUxKTzdCP0ZGVUhRZjAuJjo0UUNKSE1wNF8wdIBxQnttX6OKRFdnYndfRlBbSk9Ma2JKc1puT0xmMlUuU0ZST1NBMz9EO2uFTz0yUU5aRm2Ba2qUUWJcSFGNZmdfjXdkSWJVjJJVbZBzk29Lf3N/goVneqhgsrhkiIuGUaOMk5x4lZ1gwUg7NU1IpTYnQTtaQz8+T4KKMERBeWFya1Z8bYuaU3+Bco6ZWnRtkX6CkHqOf6R3YmM/ckFAUTI7MmNXUW1nXYFicaGBpGm9g5lym5OcnpOUs4l7i522eJWXgamPZWhhRD5LYVNug3Rfr2pLaD9veXO6e7LWZ3atcqmokpiokb+OmHKitoyUjdV8yK1OYUZHN1w+KEE4PU83YkxETmlPWTtJRVhGWE+Rg8k6QklgfpZTN2ZiYnJna4KQ5tlYQEVKSjlza3BZY20wNTQyRU83SjsyN00/TzdOUWRTVW96WmddRHtnpJqNYnB8k3lPYEpKYGtdRFVGPUE7TzdYWVE9SDtBQm81OzpTNFk3R0JGTn1DZGNteIw0XERZcXVQVkJLYHRMSVFXQWplSmFKmYZjYG2Pk6lhYlt0g32luqvPqpJ6loiyrtBdf8OYPW09RUCFdE18ZHqnb1xYV7hZkGKcY3e1blWFXHh5Z3SGTnpnep+OfrSlaUp0VXSMPjg0R0FERSxGSEJRQzlbPzlRRjY7T1BTO09KTmmFT1lRWHRziWN6g5FRUVVoXWREOENBSl9pRFdVdaJOQ2BRdlxBRFFQWWZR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HgAfACUAHgAlACQAHwAgACYAHwAmACUAIAAhACcAIAAnACYAIQAiACgAIQAoACcAIgAjACkAIgApACgAIwAeACQAIwAkACkAJAAlACsAJAArACoAJQAmACwAJQAsACsAJgAnAC0AJgAtACwAJwAoAC4AJwAuAC0AKAApAC8AKAAvAC4AKQAkACoAKQAqAC8AMAAxADQAMAA0ADMAMQAyADUAMQA1ADQAMgAwADMAMgAzADUAMwA0ADYAMwA2ADYANAA1ADYANAA2ADYANQAzADYANQA2ADYANwA4ADsANwA7ADoAOAA5ADwAOAA8ADsAOQA3ADoAOQA6ADwAOgA7AD0AOgA9AD0AOwA8AD0AOwA9AD0APAA6AD0APAA9AD0APgA/AEIAPgBCAEEAPwBAAEMAPwBDAEIAQAA+AEEAQABBAEMAQQBCAEQAQQBEAEQAQgBDAEQAQgBEAEQAQwBBAEQAQwBEAEQARQBGAEkARQBJAEgARgBHAEoARgBKAEkARwBFAEgARwBIAEoASABJAEsASABLAEsASQBKAEsASQBLAEsASgBIAEsASgBLAEsATABNAFAATABQAE8ATQBOAFEATQBRAFAATgBMAE8ATgBPAFEATwBQAFIATwBSAFIAUABRAFIAUABSAFIAUQBPAFIAUQBSAFIAUwBUAFcAUwBXAFYAVABVAFgAVABYAFcAVQBTAFYAVQBWAFgAVgBXAFoAVgBaAFkAVwBYAFsAVwBbAFoAWABWAFkAWABZAFsAXABdAGAAXABgAF8AXQBeAGEAXQBhAGAAXgBcAF8AXgBfAGEAXwBgAGIAXwBiAGIAYABhAGIAYABiAGIAYQBfAGIAYQBiAGIAYwBkAGcAYwBnAGYAZABlAGgAZABoAGcAZQBjAGYAZQBmAGgAZgBnAGkAZgBpAGkAZwBoAGkAZwBpAGkAaABmAGkAaABpAGkAagBrAG4AagBuAG0AawBsAG8AawBvAG4AbABqAG0AbABtAG8AbQBuAHAAbQBwAHAAbgBvAHAAbgBwAHAAbwBtAHAAbwBwAHAAcQByAHUAcQB1AHQAcgBzAHYAcgB2AHUAcwBxAHQAcwB0AHYAdAB1AHgAdAB4AHcAdQB2AHkAdQB5AHgAdgB0AHcAdgB3AHkAegB7AH4AegB+AH0AewB8AH8AewB/AH4AfAB6AH0AfAB9AH8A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8f8tANkAxv9nALkAdgBHAIMAMf+G/+//Uf9t/xUAsv/h/zz/0ABfALr/Pv+0/wsAQwBcAED/y//c/xL/M//9/7b/7v8xAMcAdwCbAHYA6QCCABsAJP9RAC0Au//z/9sAeP9UAFf/mQCQALD/iQCD/5H/4P9f/6YAzgDU/10AwADl/0//nv9Z/1//NP8VAG8AxwAaAB8AkwBm/0sAMwBqAJsACgEHANj/2QAqAN7/Jv/i/+n/7P93/7wAbwCd/8oANP8LAJn/rwCb/2v/ff9KAKcAkgDQ/13/owAnAFr/cgBi/17/NgBv/2r/2AD0/3v/7/+RAL0AIwChAGT/uwB+ALv/PQDs/xf/IwCbABv/af/O/7MA3wDW/w4AWACcALMANf+d//f/9P+nAB7/jQBn/04AGwBLAMkAZwALACj/QwCi/9YALf8TADkASf9fAOH/F//s//r/U/+MAAwAOwBj/1P/Yf+A/1kAyv8tAEv/PwALAOcAr/+cAMgAcgDK/yv/VQCd/0f/YgCqADL/2wBaAIP/NQCVADX/g/+O/5EAMf/0//r/DQFNAPz/rwAeAJcAJv8sAEUADgAJABn/rAC2/0IAMQC5/z7/Xv/J/yD/2f8bAAP/RP+U/0AAHf/I/9T/TQB+AKsAYAB0AJYA3/+y/9UA+gB2/wQAtgDK/3n/ywDm/zUArACxAN7/cQCCAIX/N/9QAG//1wCV//b/sABYAHH/wf+FAJcAkQCP/2UA2QAcAPj/h/+S/5sAzwBHAD0ARgBPAFD/WwDQ/zP/Vf/e/6f/av8rAHgAiv9SAGz/3QDB/xEAOwDE/z7/0v9c//AAzADP/1cAS/8OAGX/sf+YAGf/Jv9hAEsA2gC1/xgAlQCuAHgAXP/J/3D/F/99/xYAl/99AKQAwQBz/x8AnAD0/0j/mQCP/37/ef/h/88AbgB4/4H/af/GAFIAaf+x/6oAaQDp/+EAIwDt/+kA9v+1/xn/WP8FAHX/ywDu/xIAUQB6ACX/IQCW/zz/WwBC/33/nwB//43/Hv+UADsAdwC0AHX/BwHG/87/swByAJX/iv9RAIIAoP95/2P/7/+BAKkANADI//UALwCQAKUA1wAsALX/G/8DAFwAVf9KAH//Cf/r/wwAlQBU/xgAUP9dAN3/yf+HAFP/1/9+AMsAaf9o/54AxP+K/50AogAtADcAHQDP/xwBV/9CAJL/t/8fAMsApf8ZALwA4wB7/8v/qgALANcAkAABAFn/Tv/A/1MA3v+x/yv/ugClACkAZv9gAGb/Sf+YAF3/JgAnACz/l/+d/8IAR/9OAJr/wgArAIL/L/8MAMn/Dv+1/ygA1gAZABcAJv8/AP3/VP9QANf/2QCc//r/pACVACgACwCDAM4ASv/q/yT/0AB6/+n/m/9sAC3/iP9bAKj/PP+IALf/3ACm/xEAqf+UAHP/uQBdAEoAdQCzADMAmv8gAOAASgATANQA2QDp/0wASwAuAAz/WP9EAJkAUABfANAA8f/D/z//0wAZALH/dP9cAGL/5P+R/xT/TP8PAGQAhwBw/6f/6v+N/8IAgf92AOUAo/+u/6AA7P8DANwAW/9uAHcAZQBt/3H/0f+4/2b/tP+c/yL/BAFNAEsAFP8ZABwAL//x/2UASQB+/54AggC9/44AjwBu/5//QP83AH4ANACE/zn/lP+G/7wAlQB+/+r/Rf94/6f/TP/h/0kAhQAzALsAlwCv/54AKf9RAIj/zgAAALT/1AB4AJ3/KwCcAGv/fgAGABL/zgBLAHgAfv9DAGP/VwAUANwAWP9YAGn/5f+F/+MAIwCl/8gAlf+V/zv/LgBqAMcA/P7a//j/swADAHz/FQAxADv/aP+wAGz/QP9gAMD/g//q/7kAgP9TAOQAU/8tAFYA6P9+ALsAPP9gALL/4/8iANMAoQBrAJv/wAD4/6cAav+CACYAigCj/9oA5/9m/7QAef+E/2//nQBDAI4AZv/r/13/h/+l/1j//P+S/1P/ZQA6ACD/nv8TAL0AvgCvACEA1gA2APP/HADv/+EAzf+u/9AA8QDe/7v/Rf8CAIX/Uv+6/6X/PQCU/0D/ff9oAIEAPv///2L/vgBWAFMASwCjAHT/Mf/d/5X/ff8zANYAU/9n/zUAmADC/54ALf9BAJMAcgDE/z3/3AAtAJH/xABeAKT/0ACk/6v/Uf+b/7D/2/90/0D/jv+I/48A6/9zAK8Agf+d/3n/DAHo/zMAigCY/40Awf9VAFr/S/9DAJkAcABNAMsALQAzAA//df8SAJ0AUf+K/4b/zQCBAAwAkwDR/zT/Kf93/1UAQP9JAK3/HwBIAL4AjP/S/7wAzP+dALMAZQDY/6IA7v9wAFf/8f99AOcA7AD9/8T/mwCM/3sAt/+D/z3/nQCx/3oAUF9ggVxOUFUvSkhAYVdhUFF0h1s6SFBaV1VWc3KBZGdcdrJnRVdmX2RmoVBZUG5HYpNjdD9HWmh5TadYc0N1XmpuSlRthblCUHVSXnVoe4VxXk9LVY65ZHdYZNVaTjFEPWp0XJduc9Vccl5iZlBeWoBCam52fWGPT5ODcIdnVFI9Tl5yKzlSVWmOSWpMcmlYWG1/WHEzW1xGd1haZI+kbVpynFBeXoB7gJCHxm+VnK6u1ju3K2RFRZBMh3d5qo+dgIygjW1GRzdueWd9j9J+o6OYmoWonmtFXJGBw3N7zu2Du6KhqbSkicBNPS1EPUx1WEFiYpJJalxxfpH/R1J/Y3k6WFI9RlZce3KJtm2KWFJ3XkRIWGNESDtAY05Wb3k6Y4FJa1BIcFKUebtsks7mh5fn2ERMk4GJuWbMbW56lIeViLHIdV6bOksxSko/RU1CXFJ0Y2KYkVpzTEpqS4FKWkhZcUdtRHRnkp1qllt4fGOiUkydLUi3iHGki3W0iolFR15KoPrHWE1enMFow66PbLWWcqKJqkxWgn2AYJ5c1GFrWs+MAQIAAgIAAQEBAwIAAgICAwMDAgIBAwMCAgICAwMBAAMCAgADAAEBAgACAAECAwABAwEBAQMCAAADAgMBAAMAAAAAAwMCAgIAAAMBAQECAAEDAwMDAQAAAQMBAAIAAAEAAAECAQICAwIDAwIAAAEAAgECAAAAAwMCAQICAwEAAgADAQIAAAEBAQEAAgMBAgMDAAAAAAABAQMDAgIAAQIDAwMAAAABAAADAwAAAgMBAgACAwAAAQIDAgAAAgIBAQECAAICAQABAAABAgIDAgECAwIBAwABAgIDAAECAAABAAMAAgEAAgMAAwMAAAICAAMBAwMBAAECAgEBAgIDAQEDAAEDAQMCAgICAAMCAQEDAQAAAwMBAAECAgMCAwEDAQMCAgIBAAIDAAABAgACAwECAgMDAwAAAAEDAgIAAgECAQAAAgEBAwIAAwICAgABAgIDAgMCAQMDAwMCAwEBAAMAAAMCAgIDAgIDAwMBAwEBAgEAAwMDAwMBAQMBAwMDAwMBAQECAQMAAgMBAwIAAAECAgMDAwECAwIDAwMDAgMCAQMDAgIB")});function Mv(){let i=[];for(let t=0;t<Xi.length;){let[e,n,s]=new Int32Array(Xi.buffer,Xi.byteOffset+t,3);t+=12;let r=o=>{let l=new Int16Array(Xi.buffer,Xi.byteOffset+t,o);return t+=o*2,l},a={wood:r(e),index:r(n),foot:r(s*3),tip:r(s*3),side:r(s*3)};a.light=Xi.subarray(t,t+s),a.picture=Xi.subarray(t+s,t+s*2),t=Math.ceil((t+s*2)/4)*4,a.high=a.foot.reduce((o,l,c)=>c%3===1?Math.max(o,l):o,0),i.push(a)}return i}function cd({wood:i,index:t,high:e}){let n=new De;n.setAttribute("position",new ce(Float32Array.from(i,a=>a/e),3)),n.setIndex([...t]),n.computeVertexNormals();let{position:s,normal:r}=n.attributes;for(let a=0;a<s.array.length;a++)s.array[a]+=r.array[a]*.0045;return n}function hd({foot:i,tip:t,side:e,picture:n,light:s,high:r},a=1,o=1){let l=Math.floor(s.length/a),[c,h,u,f,d]=[[],[],[],[],[]],m=(y,A)=>new I().fromArray(y,A*a*3).divideScalar(r),v=new I,g=[];for(let y=0;y<l;y++)v.addScaledVector(m(i,y),1/l);for(let y=0;y<l;y++){let A=m(i,y),b=m(t,y).multiplyScalar(o),T=m(e,y).multiplyScalar(o),_=b.clone().cross(T).setLength(T.length()*.8);g.push({at:A,light:s[y*a]/255}),[T,_].forEach((x,w)=>{let U=(n[y*a]+w)%ld,C=c.length/3;for(let[O,B]of[[-1,0],[1,0],[1,1],[-1,1]]){let D=A.clone().addScaledVector(x,O).addScaledVector(b,B);c.push(...D),h.push(...D.clone().sub(v).normalize().add(new I(0,.65,0)).normalize()),u.push((U+.5+O*.498)/ld,B),f.push(...A)}d.push(C,C+1,C+2,C,C+2,C+3)})}let p=new De;return Object.entries({position:[c,3],normal:[h,3],uv:[u,2],root:[f,3]}).forEach(([y,[A,b]])=>p.setAttribute(y,new ce(A,b))),p.setIndex(d),{shape:p,twigs:g,middle:v}}function ud(i,t){let e=new vi({map:i,vertexColors:!0,side:vn,alphaTest:.4,alphaToCoverage:!0,blending:or,blendSrc:cs,blendDst:lr,blendSrcAlpha:ls,blendDstAlpha:lr});return e.onBeforeCompile=n=>{pd(n,t?"many":"one"),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        // Small copies of the picture lose some of their leaves. This gives them back.
        vec2 dots = vMapUv * vec2(textureSize(map, 0));
        diffuseColor.a *= 1.0 + 0.125 * log2(max(max(dot(dFdx(dots), dFdx(dots)), dot(dFdy(dots), dFdy(dots))), 1.0));`).replace("#include <normal_fragment_begin>",`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.62, 0.35) * 0.30;`)},e}function fd(i,t,e,n){let s=[],r=new Bt,a=new Bt;return i.forEach(({at:o,light:l},c)=>{let h=Math.sin(o.x*11+n)+Math.sin(o.y*13+n*2)+Math.sin(o.z*12+n*3),u=Math.min(4.99,Math.max(0,e+h*.6+(Sv(c,n)-.5)*1.6-(o.y-t.y)*2.6));r.set(Ta[Math.floor(u)]).lerp(a.set(Ta[Math.floor(u)+1]),u%1).multiplyScalar(.48+.72*l);for(let f=0;f<8;f++)s.push(r.r,r.g,r.b)}),new ce(s,3)}function md(i,t,e){let[n,s,r,a]=Mv(),o=new ns().load("/leaves.webp");o.colorSpace=He,o.flipY=!1,o.anisotropy=8;let l=new vi({color:od});l.onBeforeCompile=m=>pd(m);let c=ud(o,!1),h=[n,r].map(m=>({trunk:cd(m),crown:hd(m)}));t.forEach(([m,v,g,p],y)=>{let{trunk:A,crown:b}=h[y%2],T=new De;Object.entries(b.shape.attributes).forEach(([_,x])=>T.setAttribute(_,x)),T.setIndex(b.shape.index),T.setAttribute("color",fd(b.twigs,b.middle,p,y+1)),[new we(A,l),new we(T,c)].forEach((_,x)=>{_.position.set(m,-.05,v),_.scale.setScalar(g),_.rotation.y=y*2.1,_.castShadow=!x,_.receiveShadow=!0,i.add(_)})});let u=ud(o,!0),f=new Ye,d=new Bt;return[s,a].forEach((m,v)=>{let g=e.filter((_,x)=>x%2===v),{shape:p,twigs:y,middle:A}=hd(m,3,1.55);p.setAttribute("color",fd(y,A,.2,v));let b=new gi(p,u,g.length),T=new gi(cd(m),new vi({color:od}),g.length);g.forEach(([_,x,w,U,C],O)=>{f.position.set(_,x,w),f.rotation.y=O*1.7,f.scale.setScalar(U),f.updateMatrix(),b.setMatrixAt(O,f.matrix),T.setMatrixAt(O,f.matrix),b.setColorAt(O,d.setRGB(1,1-C*.15,1-C*.12))}),b.frustumCulled=T.frustumCulled=!1,i.add(b,T)}),m=>{dd.value=m}}function bh(i){let t=[[0,1],[.14,.68],[.34,.76],[.3,.42],[.56,.56],[.64,.4],[.94,.42],[.72,.14],[.82,.02],[.42,-.26],[.46,-.4],[.04,-.34],[.03,-.8]];return new Ni(new Ce([...t,...t.slice(1).reverse().map(([e,n])=>[-e,n])].map(([e,n])=>new et(e*i,n*i))))}var Ta,od,ld,dd,pd,Sv,gd=Pn(()=>{wi();ad();Ta=["#ffc93a","#ffab2e","#f98a24","#ef6420","#dc3f1e","#b92a1f"],od="#6d4530",ld=4,dd={value:0};pd=(i,t)=>{i.uniforms.wind=dd,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float wind;
${t?"attribute vec3 root;":""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 hangs = ${t?"root":"position"};
      vec4 stands = modelMatrix * ${t==="many"?"instanceMatrix *":""} vec4(0.0, 0.0, 0.0, 1.0);
      float gust = 0.6 + 0.4 * sin(wind * 0.009 - stands.x * 0.22);
      transformed.x += (sin(wind * 0.026 - stands.x * 0.5) + 0.5) * gust * hangs.y * hangs.y * 0.020;
      ${t?`float own = wind * 0.085 + dot(hangs, vec3(23.0, 31.0, 17.0)) + stands.x;
      transformed += vec3(sin(own), 0.6 * sin(own * 1.3 + 1.0), cos(own * 0.9)) * 0.0045 * (0.4 + gust) * uv.y;`:""}`)};Sv=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.545;return e-Math.floor(e)}});function ve(i,t,e,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(t,e,n,s,r),i.fill()}function oe(i,t,e,n,s,r=n){i.fillStyle=s,i.beginPath(),i.ellipse(t,e,n,r,0,0,dr*2),i.fill()}function wh(i,t,...e){let n=i.createLinearGradient(0,0,0,t);return e.forEach((s,r)=>n.addColorStop(r/(e.length-1),s)),n}function _d(i,t,e,n,s,r,a){i.fillStyle=a,i.beginPath(),i.moveTo(0,e+200);for(let o=0;o<=t+10;o+=10){let l=(o+r)/s;i.lineTo(o,e-(Math.sin(l)*.5+Math.sin(l*2.3+1)*.3+.5)*n)}i.lineTo(t,e+200),i.fill()}function bv(i,t,e,n){i.fillStyle=wh(i,e*.8,"#1a1145","#6b2a86","#ff7c5c","#ffc27a"),i.fillRect(0,0,t,e),oe(i,430,176,58,"#ffe6a3"),_d(i,t,236,90,120,n*.3,"#7b2f78"),_d(i,t,262,62,74,n*.9,"#4b1c5c"),i.fillStyle="#241033",i.fillRect(0,262,t,100),i.fillStyle="#ffd98a";for(let r=0;r<9;r++)i.fillRect(t-(n*7+r*84)%756,296,44,5);let s=262+Math.sin(n*.5)*1.5;ve(i,196,s,150,32,12,"#ff4f5e"),ve(i,226,s-26,84,36,16,"#ff4f5e"),ve(i,234,s-19,32,21,6,"#bfe9ff"),ve(i,272,s-19,30,21,6,"#bfe9ff"),oe(i,342,s+13,6,"#fff3b0"),i.fillStyle="#fff3b033",i.beginPath(),i.moveTo(346,s+12),i.lineTo(500,s-4),i.lineTo(500,s+52),i.fill();for(let r of[226,314])oe(i,r,s+32,15,"#120a1e"),oe(i,r,s+32,7,"#cfc6dc");i.fillStyle="#05030a",i.fillRect(0,0,t,36),i.fillRect(0,e-36,t,36),i.fillStyle="#fff",i.font="600 20px Figtree, sans-serif",i.textAlign="center",i.fillText(n%240<120?"Are we there yet?":"Five more minutes.",t/2,e-50)}function Tv(i,t,e,n){i.fillStyle="#17131f",i.fillRect(0,0,t,e),ve(i,18,13,36,25,8,"#ff2f45"),i.fillStyle="#fff",i.beginPath(),i.moveTo(31,19),i.lineTo(43,25.5),i.lineTo(31,32),i.fill(),ve(i,170,12,280,27,13,"#2f2939"),oe(i,610,25,13,"#7dd3a8"),i.save(),i.beginPath(),i.roundRect(18,52,414,234,10),i.clip(),i.fillStyle="#ffcf5c",i.fillRect(18,52,414,234);for(let a=0;a<12;a++)i.fillStyle="#ffdc85",i.beginPath(),i.moveTo(225,180),i.arc(225,180,320,n*.012+a*dr/6,n*.012+a*dr/6+dr/12),i.fill();let r=Math.abs(Math.sin(n*.22))*9;ve(i,176,170+r*.4,98,100,40,"#5a4a78"),oe(i,225,146+r,50,"#6d5b90",43);for(let a of[-1,1])i.fillStyle="#6d5b90",i.beginPath(),i.moveTo(225+a*48,134+r),i.lineTo(225+a*42,84+r),i.lineTo(225+a*10,108+r),i.fill(),oe(i,225+a*20,142+r,9,"#fff"),oe(i,225+a*20+2,144+r,5,Wn),i.strokeStyle="#8a5532",i.lineWidth=7,i.lineCap="round",i.beginPath(),i.moveTo(225+a*46,206),i.lineTo(225+a*92,226-(Math.sin(n*.44+a)*.5+.5)*58),i.stroke(),ve(i,225+a*92-44,228,88,62,8,a<0?"#e8404f":"#3f8ff0"),oe(i,225+a*92,229,44,"#fff6e4",11);oe(i,225,158+r,5,"#ff9ab0",4),i.restore(),i.fillStyle="#ffffff44",i.fillRect(28,274,394,5),i.fillStyle="#ff2f45",i.fillRect(28,274,394*(n%420/420),5),oe(i,28+394*(n%420/420),276.5,7,"#ff2f45"),i.fillStyle="#fff",i.font="700 20px Figtree, sans-serif",i.textAlign="left",i.fillText("Cat learns the drums, day 12",18,314),i.fillStyle="#a79fb5",i.font="500 15px Figtree, sans-serif",i.fillText("2.1M views",18,338),["#4fb0ee","#ff7a59","#6fcf8a","#b57bee"].forEach((a,o)=>{let l=52+o*76;ve(i,450,l,108,64,7,a),oe(i,504+Math.sin(o*2)*20,l+36,17,"#ffffff77"),ve(i,568,l+6,56,8,4,"#e9e4f2"),ve(i,568,l+22,42,7,3,"#7e758e")})}function wv(i,t,e,n){for(let r=0;r<9;r++)i.fillStyle=r%2?"#4fae57":"#58ba60",i.fillRect(r*80-40,0,80,e);i.strokeStyle="#ffffffb0",i.lineWidth=4,i.strokeRect(24,30,t-48,e-54),i.beginPath(),i.moveTo(t/2,30),i.lineTo(t/2,e-24),i.moveTo(t/2+52,e/2),i.arc(t/2,e/2,52,0,dr*2),i.stroke(),i.strokeRect(24,110,80,140),i.strokeRect(t-104,110,80,140);let s={x:xd(n*.031,90,550),y:xd(n*.047+1,80,300)};for(let r=0;r<12;r++){let a={x:100+r*173%460,y:72+r*97%230},o=a.x+(s.x-a.x)*.22+Math.sin(n*.05+r)*16,l=a.y+(s.y-a.y)*.22+Math.cos(n*.06+r*2)*12,c=r%2?"#ff4a5c":"#2f6fe0";oe(i,o+4,l+15,11,"#0004",5),ve(i,o-9,l-3,18,18,6,c),oe(i,o,l-9,8,r%3?"#ffd2b0":"#a86b45")}oe(i,s.x+2,s.y+8,7,"#0004",4),oe(i,s.x,s.y-Math.abs(Math.sin(n*.12))*12,7,"#fff"),ve(i,34,14,222,34,8,"#1d1230ee"),i.fillStyle="#fff",i.font=`19px ${Vi}`,i.textAlign="left",i.fillText("PICO 2 : 0 ADS",46,38),ve(i,262,14,66,34,8,"#ffd45e"),i.fillStyle=Wn,i.fillText(`${70+Math.floor(n/30)%20}'`,276,38)}function Av(i,t,e,n){i.fillStyle=wh(i,e,"#0c1a4a","#2b2f86","#6a46b8"),i.fillRect(0,0,t,e);for(let a=0;a<70;a++){let o=1+a%3;oe(i,t-(n*o*1.3+a*97)%(t+20),a*53%e,.8+o*.5,a%5?"#fff":"#ffe07a")}let s=t+160-n*.9%(t+360);oe(i,s,250,78,"#ff9a5c"),oe(i,s-18,228,20,"#ffb884"),oe(i,s+30,274,14,"#e67f45"),i.strokeStyle="#ffe2b0",i.lineWidth=9,i.beginPath(),i.ellipse(s,250,122,26,-.3,0,dr*2),i.stroke();let r=150+Math.sin(n*.05)*26;i.save(),i.translate(270,r),i.rotate(Math.sin(n*.05+1.3)*.12),i.fillStyle=n%8<4?"#ffd45e":"#ff8a3c",i.beginPath(),i.moveTo(-86,-18),i.lineTo(-150-n%8*4,0),i.lineTo(-86,18),i.fill(),i.fillStyle="#ff4a5c",i.beginPath(),i.moveTo(-90,-48),i.lineTo(-30,-20),i.lineTo(-30,20),i.lineTo(-90,48),i.fill(),oe(i,0,0,92,"#f6f3ff",36),i.fillStyle="#ff4a5c",i.beginPath(),i.ellipse(0,0,92,36,0,-.82,.82),i.fill(),oe(i,10,-4,24,"#3f4a8c"),oe(i,10,-4,19,"#9fe0ff"),oe(i,10,0,12,"#ffd2b0"),oe(i,6,-2,2,Wn),oe(i,14,-2,2,Wn),i.restore()}function bd(){let i=Qe(640,360,()=>{}),t=i.image.getContext("2d"),e=-9;return{texture:i,show(n){if(n-e<3)return;e=n;let s=Math.floor(n/yd)%vd.length,r=n%yd;vd[s](t,640,360,n),r<18&&(t.fillStyle=`rgba(8, 5, 16, ${1-r/18})`,t.fillRect(0,0,640,360)),i.needsUpdate=!0}}}function kl(i,t,e,n,s,r,a){i.save(),i.beginPath(),i.roundRect(t,e,n,s,8),i.clip(),i.fillStyle=r,i.fillRect(t,e,n,s),oe(i,t+n*.76,e+s*.3,s*.13,"#fff3b0"),i.fillStyle=a,i.beginPath(),i.moveTo(t,e+s),[[0,.7],[.2,.42],[.36,.66],[.56,.34],[.8,.7],[1,.5],[1,1]].forEach(([o,l])=>i.lineTo(t+n*o,e+s*l)),i.fill(),i.restore()}function Md(i,t,e,n,s){i.strokeStyle="#d9b9c6",i.lineWidth=3,i.setLineDash([9,7]),i.strokeRect(t,e,n,s),i.setLineDash([]),i.fillStyle="#a8527a",i.font='500 17px "DM Mono", monospace',i.textAlign="center",i.fillText("0.0.0.0",t+n/2,e+s/2+6),i.textAlign="left"}function Td(){let i=Qe(640,380,()=>{}),t=i.image.getContext("2d"),e=Pv.map(([s,r])=>({name:s,sheet:Qe(640,1040,(a,o,l)=>{a.fillStyle="#fdfaf6",a.fillRect(0,0,o,l),r(a)}).image})),n=-9;return{texture:i,show(s){if(s-n<3)return;n=s;let r=s+200,{name:a,sheet:o}=e[Math.floor(r/640)%e.length],l=r%640,c=Math.floor(l/110),h=Math.min(1,l%110/34),u=Math.min(700,(Math.max(0,c-1)+(c?h*h*(3-2*h):0))*150);t.drawImage(o,0,u,640,340,0,40,640,340),t.fillStyle="#e2d9ea",t.fillRect(0,0,640,40),["#ff6b76","#ffc93f","#6fd07c"].forEach((m,v)=>oe(t,22+v*22,20,7,m)),ve(t,104,7,410,26,13,"#fff"),t.fillStyle=Wn,t.font='500 16px "DM Mono", monospace',t.textAlign="left",t.fillText(a.slice(0,Math.floor(l/2)),120,26),ve(t,628,48,7,324,4,"#0001"),ve(t,628,48+u/700*220,7,104,4,"#b8abc6");let f=420+Math.sin(r*.013)*120,d=220+Math.sin(r*.019)*70;t.fillStyle="#1d1230",t.strokeStyle="#fff",t.lineWidth=3,t.beginPath(),[[0,0],[0,25],[6,19],[11,29],[16,27],[11,17],[19,17]].forEach(([m,v])=>t.lineTo(f+m,d+v)),t.closePath(),t.stroke(),t.fill(),i.needsUpdate=!0}}}function Iv(i,t){i.fillStyle="#fffafc",i.fillRect(0,0,t,1e3),wd.forEach(([e,n,s],r)=>{let a=10+r*196;oe(i,24,a+14,12,e),ve(i,44,a+5,66,8,4,"#3a2a50"),ve(i,44,a+18,40,6,3,"#c9bcd4"),i.save(),i.beginPath(),i.roundRect(10,a+36,t-20,118,12),i.clip();let o=i.createLinearGradient(0,a+36,0,a+154);o.addColorStop(0,e),o.addColorStop(1,n),i.fillStyle=o,i.fillRect(10,a+36,t-20,118),oe(i,50+r*22,a+72,15,"#fff6d8"),oe(i,50,a+176,78,s,50),oe(i,140,a+184,74,s,66),i.restore(),Th(i,22,a+168,.9,r%2?"#c9bcd4":"#ff3f62"),ve(i,40,a+164,70,7,3,"#c9bcd4")})}function Th(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.moveTo(t,e+8*n),i.bezierCurveTo(t-14*n,e-2*n,t-6*n,e-11*n,t,e-4*n),i.bezierCurveTo(t+6*n,e-11*n,t+14*n,e-2*n,t,e+8*n),i.fill()}function Sd(i,t,e,n,s){let[r,a,o]=wd[(n*2+1)%5];if(i.fillStyle=wh(i,e,o,r,a),i.fillRect(0,0,t,e),n%2){let c=Math.abs(Math.sin(s*.07));oe(i,t/2,262,40-c*16,"#0003",9-c*3),oe(i,t/2,226-c*112,32+(1-c)*3,"#ffd45e",32-(1-c)*5),oe(i,t/2-10,216-c*112,4,Wn),oe(i,t/2+10,216-c*112,4,Wn)}else{let c=t/2+Math.sin(s*.03)*34,h=180+Math.sin(s*.05)*18,u=Math.cos(s*.03)>0?1:-1;i.fillStyle="#ff8a3c",i.beginPath(),i.moveTo(c-u*24,h),i.lineTo(c-u*56,h-20+Math.sin(s*.2)*6),i.lineTo(c-u*56,h+20+Math.sin(s*.2)*6),i.fill(),oe(i,c,h,34,"#ffab4a",24),oe(i,c+u*16,h-5,5,Wn);for(let f=0;f<6;f++)oe(i,20+f*29,e-(s*(.7+f*.13)+f*70)%e,3+f%3,"#fff8")}Th(i,t-20,210,1.1,"#fff"),oe(i,t-20,246,9,"#fff"),ve(i,t-29,266,18,13,5,"#fff"),ve(i,14,e-46,84,8,4,"#fff"),ve(i,14,e-32,116,6,3,"#fffa"),ve(i,0,e-5,t*(s%330/330),5,0,"#ff3f62");let l=s%110;l<60&&(i.globalAlpha=1-l/60,Th(i,t-20+Math.sin(l*.15)*7,196-l*1.4,1.2,"#ff3f62"),i.globalAlpha=1)}function Ad(i=2){let[t,e]=[180,380],n=Qe(t*1.5,e*1.5,()=>{}),s=n.image.getContext("2d"),r=Qe(t*1.5,1500,l=>{l.scale(1.5,1.5),Iv(l,t)}).image,a=l=>l*l*(3-2*l),o=-9;return{texture:n,show(l){if(l-o<i&&l>=o)return;o=l,s.setTransform(1.5,0,0,1.5,0,0);let c=l%1650;if(c<660){let h=Math.floor(c/110),u=Math.min(620,(Math.max(0,h-1)+(h?a(Math.min(1,c%110/30)):0))*124);s.drawImage(r,0,u*1.5,t*1.5,340*1.5,0,40,t,340),s.fillStyle="#fff",s.fillRect(0,0,t,40),ve(s,12,340,t-24,30,15,"#1d1230ee"),["#ff5c7c","#fff","#fff","#fff"].forEach((f,d)=>oe(s,36+d*36,355,6,f))}else{let h=c-660,u=Math.floor(h/330),f=a(Math.min(1,h%330/26));Sd(s,t,e,u,h%330),f<1&&u&&(s.drawImage(n.image,0,0,t*1.5,e*1.5,0,(1-f)*e,t,e),s.save(),s.beginPath(),s.rect(0,0,t,(1-f)*e),s.clip(),s.translate(0,-f*e),Sd(s,t,e,u-1,329),s.restore())}ve(s,60,12,60,18,9,"#0a0712"),n.needsUpdate=!0}}}var dr,Wn,xd,vd,yd,ms,gs,Ev,Rv,Cv,Pv,wd,Ed=Pn(()=>{ba();dr=Math.PI,Wn="#1d1230",xd=(i,t,e)=>t+(Math.sin(i)*.5+.5)*(e-t);vd=[bv,Tv,wv,Av],yd=460;ms=(i,t,e,n,s,r="#cfc8da",a=17)=>{for(let o=0;o<s;o++)ve(i,t,e+o*a,n*(o%4===3?.62:.92+o*7%5*.02),8,4,r)},gs=(i,t,e,n,s,r=Wn)=>{i.fillStyle=r,i.font=`${s}px ${Vi}`,i.fillText(t,e,n)};Ev=i=>{gs(i,"THE DAILY NEWS",26,52,34),i.fillStyle=Wn,i.fillRect(26,66,588,3),kl(i,26,84,400,190,"#7cc4f5","#4f9a62"),Md(i,446,86,166,186),gs(i,"Hedgehog wins race",26,312,25),ms(i,26,328,400,8),ms(i,446,292,168,10),kl(i,26,484,284,150,"#ffc98a","#b5603c"),kl(i,330,484,284,150,"#bfa3f0","#5b4596"),gs(i,"Soup is back",26,666,22),gs(i,"Rain, then sun",330,666,22),ms(i,26,682,284,9),ms(i,330,682,284,9),Md(i,26,850,588,80),ms(i,26,952,588,10)},Rv=i=>{ve(i,0,0,640,74,0,"#2f8f83"),gs(i,"tiny chairs",26,48,31,"#fff"),ve(i,520,22,94,30,15,"#ffd45e"),["#ff7a6b","#4fa8ee","#ffc93f","#8a6fd6","#5fb98a","#ff9a4a","#e4577a","#3f74d6","#c98648"].forEach((t,e)=>{let n=26+e%3*200,s=98+Math.floor(e/3)*290;ve(i,n,s,184,180,12,"#f2ecf6"),ve(i,n+58,s+34,68,66,12,t),ve(i,n+48,s+92,88,20,8,t),ve(i,n+54,s+112,9,42,3,"#7d4d24"),ve(i,n+121,s+112,9,42,3,"#7d4d24"),ms(i,n,s+194,170,2),ve(i,n,s+232,66,24,12,Wn)})},Cv=i=>{i.fillStyle="#eef7ea",i.fillRect(0,0,640,1040),kl(i,0,0,640,210,"#a8dcf5","#5fa85c"),gs(i,"How to grow a lemon",26,254,32,"#24502f");for(let t=0;t<4;t++){let e=286+t*184;oe(i,66,e+58,40,"#cfe8c4"),oe(i,66,e+58,11+t*6,"#ffd93f",9+t*5),ve(i,62,e+26-t*4,8,20,4,"#4f9a62"),gs(i,`Step ${t+1}`,130,e+26,23,"#24502f"),ms(i,130,e+44,470,6,"#b9d3b4")}},Pv=[["the-daily.example",Ev],["tiny-chairs.example",Rv],["lemon-garden.example",Cv]];wd=[["#ff9a4a","#ffd45e","#c93a5c"],["#4aa9f0","#c5ecff","#2f8456"],["#7a5cff","#ff9ac0","#3a1a6b"],["#2fb8a8","#fff1b8","#1c6b72"],["#ff5c7c","#ffc9a0","#7a2350"]]});function Ld(i,t,e,n,s){return Qe(t,e,r=>{r.fillStyle=n,r.fillRect(0,0,t,e),r.fillStyle=s,r.font=`${e*.78}px ${Vi}`,r.textAlign="center",r.textBaseline="middle",r.fillText(i,t/2,e*.53,t*.94)})}function Pd(i,{from:t,to:e,eave:n,ridge:s,wide:r=.2,rows:a=8,seed:o=0}){let l=Math.atan2(s.y-n.y,n.z-s.z),c=Math.hypot(s.y-n.y,n.z-s.z)/a,h=r*.52,u=new Ce().moveTo(h,0).absarc(0,0,h,0,ee,!1).lineTo(-h+.026,0).absarc(0,0,h-.026,ee,0,!0).lineTo(h,0),f=Math.round((e-t)/r),d=new xi(u,{depth:c*1.18,bevelEnabled:!1,curveSegments:7});for(let m=0;m<a;m++){let v=(m+.96)/a;for(let g=0;g<f;g++){let p=g*31+m*7+o,y=t+(g+.5)*(e-t)/f,A=be(p)<.045?"#8f8a4e":Aa[Math.floor(be(p,2)*Aa.length)];i.add(d,A,y,n.y+(s.y-n.y)*v+.034+be(p,3)*.01,n.z+(s.z-n.z)*v,l-.07,(be(p,4)-.5)*.05,0)}}}function Nv(i,t,e,n,s){let r=Math.round((e-t)/.34),a=new Ce().moveTo(.15,0).absarc(0,0,.15,0,ee,!1).lineTo(-.118,0).absarc(0,0,.118,ee,0,!0).lineTo(.15,0),o=new xi(a,{depth:.4,bevelEnabled:!1,curveSegments:8});for(let l=0;l<r;l++){let c=t+l*(e-t)/r;i.add(o,Aa[Math.floor(be(l,9)*Aa.length)],c,n+l%2*.012,s,0,ee/2,0)}}function Uv(){let i=pe(),{width:t,back:e,front:n,high:s,door:r}=Vl,a=n-e,o=(n+e)/2,l=fe();for(let p=0;p<11;p++)for(let y=0;y<5;y++){let A=Math.max(0,y*1.5-p%3*.5),b=Math.min(t,(y+1)*1.5-p%3*.5);b>A&&l.box(b-A-.012,.06,a/11-.012,0,["#d99a5f","#cf8d52","#e0a56b","#c98648"][(y*3+p*2)%4],(A+b)/2,-.026,e+(p+.5)*a/11)}l.box(t,.04,a,0,"#8f5730",t/2,-.06,o),l.box(t,s,.12,0,"#ffdf9e",t/2,s/2,e-.06).box(.12,s,a,0,"#f9d189",-.06,s/2,o);for(let p=0;p<21;p++)l.box(.11,s-.8,.01,0,"#ffd284",.15+p*.302,s/2+.4,e+.006);for(let p=0;p<12;p++)l.box(.01,s-.8,.11,0,"#f3c678",.006,s/2+.4,e+.2+p*.31);l.box(t,.76,.03,0,Dv,t/2,.38,e+.015).box(t,.06,.07,.01,"#fffaf0",t/2,.78,e+.03).box(t,.12,.06,0,"#fffaf0",t/2,.06,e+.03),l.box(.03,.76,a,0,"#f7e6cb",.015,.38,o).box(.07,.06,a,.01,"#fffaf0",.03,.78,o).box(.06,.12,a,0,"#fffaf0",.03,.06,o);for(let p=0;p<9;p++)l.box(.5,.44,.014,.006,"#fffaf0",.42+p*.69,.42,e+.036);l.feel(.05,.55).box(.26,s+.1,.16,.02,je,-.08,s/2,n+.01).box(t+.56,.2,.2,.02,je,t/2,s+.05,n).box(t+.5,.12,a,.01,Rd,t/2,s+.08,o),l.box(t+.4,.18,.24,.01,Rd,t/2,-.062,n+.01);for(let p=0;p<13;p++)l.box(.13,.13,.3,.016,p%2?je:"#6b3f24",-.06+p*.54,s+.2,n+.06);l.box(.12,.86,.12,.02,je,.27,s-.33,n-.01,0,0,-.8).box(.12,.86,.12,.02,je,t-.27,s-.33,n-.01,0,0,.8).feel(.15),l.box(.2,s,r[0]-e,0,"#f1dcb8",t+.08,s/2,(r[0]+e)/2).box(.2,s-1.95,r[1]-r[0],0,"#f1dcb8",t+.08,(s+1.95)/2,(r[0]+r[1])/2),l.box(.2,s,n-r[1],0,"#f1dcb8",t+.08,s/2,(n+r[1])/2),l.feel(.05,.55).box(.34,.17,r[1]-r[0]+.36,.02,je,t+.08,2.02,(r[0]+r[1])/2).box(.34,1.95,.15,.02,je,t+.08,.97,r[0]).box(.34,1.95,.15,.02,je,t+.08,.97,r[1]).box(.36,s+.06,.18,.02,je,t+.08,s/2,n-.06),l.feel(0,.7).box(.85,.04,1.5,.01,"#8a5a3a",t+.72,.02,(r[0]+r[1])/2).box(.69,.044,1.3,.01,"#b98454",t+.72,.021,(r[0]+r[1])/2);let c={y:s+1.08,z:o-.2},h={y:s+.15,z:n+.19},u=Math.atan2(c.y-h.y,h.z-c.z),f=Math.hypot(c.y-h.y,h.z-c.z);l.feel(0,.4);for(let p of[1,-1])l.box(t+.8,.08,f,0,"#6e2d1c",t/2+.04,(c.y+h.y)/2-.03,c.z+p*(h.z-c.z)/2,p*u);let d=new Ce([[h.z-.35,0],[c.z,c.y-h.y-.13],[2*c.z-h.z+.35,0]].map(([p,y])=>new et(-p,y)));l.cut(d,.12,"#f1dcb8",t+.04,s+.13,0,0,ee/2,0).feel(.05,.55).box(.06,.9,.12,.01,je,t+.19,s+.56,c.z).box(.06,.11,1.8,.01,je,t+.19,s+.42,c.z);for(let p of[1,-1])l.box(.12,.18,f+.06,.02,je,t+.44,(c.y+h.y)/2-.02,c.z+p*(h.z-c.z)/2,p*u);l.feel(.1,.48),Pd(l,{from:-.36,to:t+.44,eave:h,ridge:c}),Nv(l,-.38,t+.42,c.y+.01,c.z);let m=fe().feel(0,.4).box(2.3,.05,.8,0,"#6e2d1c",0,-.03,0,.42).feel(.1,.48);Pd(m,{from:-1.15,to:1.15,eave:{y:-.17,z:.42},ridge:{y:.18,z:-.4},rows:3,seed:90}),m.feel(.05,.55),[-.9,.9].forEach(p=>m.box(.09,.09,.62,.014,je,p,-.24,-.06,-.5));let v=pe(i,t+.56,2.31,-.27);v.rotation.y=ee/2,m.done(v),l.feel(.15),Fv(l,e),l.done(i),Hn(i,r[0]-e-.06,s,Cd(200,512,[[.08,0,.08,1],[.92,0,.92,1],[0,.34,1,.34],[.1,.96,.9,.38]]),{x:t+.184,y:s/2,z:(r[0]+e)/2-.02,ry:ee/2}),Hn(i,r[1]-r[0],s-2.03,Cd(384,200,[[0,.9,1,.9],[.5,0,.5,1]]),{x:t+.184,y:(s+2.03)/2,z:(r[0]+r[1])/2,ry:ee/2});let g=pe(i,t+.2,0,r[0]+.02);return g.rotation.y=.3,fe().box(.92,1.88,.08,.02,wa,.48,.96,0).box(.66,.56,.02,.01,"#a8152f",.48,.48,.042).box(.66,.62,.02,.01,"#fffaf0",.48,1.4,.042).box(.58,.54,.024,0,"#a9d9fb",.48,1.4,.044).box(.03,.54,.03,0,"#fffaf0",.48,1.4,.05).box(.58,.03,.03,0,"#fffaf0",.48,1.4,.05).ball(.05,.05,.05,We,.85,.9,.08).done(g),{root:i,...kv(i,e)}}function Fv(i,t){i.box(.06,1.16,1.16,.01,"#fffaf0",.03,1.7,-.8).box(.04,1.02,1.02,0,"#9ad4fb",.055,1.7,-.8).box(.05,1.02,.04,0,"#fffaf0",.07,1.7,-.8).box(.05,.04,1.02,0,"#fffaf0",.07,1.7,-.8),i.box(.16,.06,1.3,.01,"#fffaf0",.08,1.1,-.8).rod(.022,.022,1.7,We,.15,2.38,-.8,ee/2);for(let r of[-1,1])for(let a=0;a<4;a++)i.rod(.046,.062,1.3,a%2?"#e4577a":"#d8446a",.15,1.71,-.8+r*(.52+a*.07));i.feel(.35).box(.64,.82,.05,.014,"#7a4526",3.43,1.9,t+.03).box(.59,.77,.06,.008,"#c98648",3.43,1.9,t+.03).box(.54,.72,.066,0,"#fffaf0",3.43,1.9,t+.03).feel(.15),i.box(2.75,.34,.48,.03,"#8a5532",1.78,.43,t+.27).box(2.79,.04,.52,.01,"#b9794a",1.78,.61,t+.27);for(let r=0;r<38;r++)i.box(.034,.27,.02,0,"#a5683d",.49+r*.07,.43,t+.515);i.box(1.3,.08,.12,.03,"#2b2733",1.78,.67,t+.38).box(.09,.34,.26,.02,"#fbf8ff",3,.8,t+.28).box(.03,.35,.27,0,"#2b2733",3,.8,t+.285),["#e4577a","#4a7bd0","#ffc93f"].forEach((r,a)=>i.box(.3-a*.03,.055,.22,.008,r,.62,.66+a*.056,t+.27,0,a*.2,0)),i.feel(0,.5).rod(1.28,1.28,.024,"#f08fae",2.15,.018,-.55,0,0,0,1.35,1,.76).rod(1.12,1.12,.026,"#fff0e4",2.15,.02,-.55,0,0,0,1.35,1,.76).rod(.94,.94,.028,"#7ea8e8",2.15,.022,-.55,0,0,0,1.35,1,.76).rod(.7,.7,.03,"#fff0e4",2.15,.024,-.55,0,0,0,1.35,1,.76);for(let r=0;r<90;r++){let a=r*ee/45;i.box(.07,.014,.016,0,"#fbd3de",2.15+Math.cos(a)*1.76,.014,-.55+Math.sin(a)*.99,0,-a,0)}i.feel(.15),i.box(2.42,.09,1,.03,"#d9a066",4.68,.82,t+.52).box(2.36,.03,.94,0,"#b97a42",4.68,.765,t+.515).box(1.3,.42,.03,.01,"#f1dcc0",4.68,.54,t+.2);for(let r of[3.78,5.58]){i.box(.56,.72,.86,.024,"#fffaf0",r,.39,t+.51).box(.5,.06,.8,0,"#5b3a5e",r,.03,t+.51);for(let a of[.64,.43,.2])i.box(.48,a<.3?.24:.18,.024,.012,"#ffe7c6",r,a,t+.945).box(.15,.03,.03,.01,We,r,a+.02,t+.968)}i.box(1.42,.012,.56,.004,"#5a4a9c",4.64,.871,t+.72),i.feel(.5).box(.48,.94,.7,.03,"#2b2140",5.58,1.34,t+.43).box(.4,.86,.012,0,"#0d0a16",5.58,1.34,t+.784).feel(.15),i.box(.84,.034,.27,.012,"#17131f",4.53,.893,t+.8,.06);for(let r=0;r<3;r++)for(let a=0;a<11;a++)i.box(.058,.022,.06,0,a===10&&r===2?wa:"#2f2a3b",4.175+a*.071,.918-r*.005,t+.724+r*.076);i.ball(.062,.036,.096,"#17131f",5.11,.894,t+.8).box(.012,.01,.03,0,wa,5.11,.928,t+.77),i.feel(.7).rod(.155,.11,.02,"#fffaf0",3.69,.88,t+.36).spin([[0,0],[.072,0],[.09,.018],[.099,.18],[.09,.18],[.081,.03],[0,.03]],"#e8574f",3.69,.89,t+.36).ring(.054,.015,ee*1.2,"#e8574f",3.597,.986,t+.384,0,.4,ee*.4),i.rod(.09,.09,.008,"#5a2f1a",3.69,1.044,t+.36).rod(.056,.056,.01,"#c98f5c",3.69,1.045,t+.36).feel(.15),i.box(1.35,.05,.26,.01,"#c98648",4.7,2.18,t+.14),["#4a7bd0","#e4577a","#ffc93f","#5fb98a","#8b5fc7","#fff6e8","#e4577a"].forEach((r,a)=>i.box(.07,.26+a%3*.04,.19,.006,r,4.16+a*.08,2.335+a%3*.02,t+.15,0,0,a===6?-.2:0)),i.rod(.085,.065,.13,"#fff6e8",5.14,2.27,t+.15);for(let r=0;r<7;r++)i.ball(.04,.13,.03,r%2?"#5fb98a":"#4aa176",5.14+Math.sin(r*2.4)*.08,2.41+r%3*.03,t+.15+Math.cos(r*2.4)*.05,0,0,-Math.sin(r*2.4)*.6);i.feel(.6).rod(.012,.012,.2,Lv,3.48,2.96,-.3).rod(.05,.07,.08,"#c98a1c",3.48,2.85,-.3).spin([[.32,-.09],[.33,-.11],[.352,-.11],[.345,-.08],[.165,.15],[.06,.18],[.05,.16],[.15,.13],[.32,-.09]],"#ffc93f",3.48,2.68,-.3).feel(0).ball(.08,.08,.08,"#fff6cf",3.48,2.6,-.3).feel(.15);let[e,n]=[.56,t+1.15];i.feel(.5).spin([[0,0],[.19,0],[.25,.06],[.3,.32],[.325,.33],[.325,.39],[.285,.39],[.27,.33],[0,.33]],"#3f8f9c",e,.21,n).feel(0,.6).rod(.27,.27,.02,"#4a2c1c",e,.54,n);for(let r=0;r<14;r++){let a=r*ee/7;i.feel(.5).ball(.03,.044,.014,r%2?"#ffd45e":"#fff6e4",e+Math.sin(a)*.282,.4,n+Math.cos(a)*.282,0,a)}i.feel(.05,.5).ring(.25,.022,ee*2,je,e,.19,n,ee/2);for(let r=0;r<4;r++){let a=ee/4+r*ee/2;i.rod(.022,.018,.24,je,e+Math.sin(a)*.23,.11,n+Math.cos(a)*.23)}let s=new Ce().moveTo(0,0).bezierCurveTo(.2,.06,.23,.34,0,.62).bezierCurveTo(-.23,.34,-.2,.06,0,0);for(let r=0;r<15;r++){let a=r*2.4,o=.25+r/15*.85,l=.62+(1-r/15)*.42,c={x:e+Math.sin(a)*o*.22,z:n+Math.cos(a)*o*.22};i.feel(.35,.25).add(new xi(s,{depth:.012,bevelEnabled:!1,curveSegments:10}),["#3f9a62","#57b574","#2f8456","#6cc487"][r%4],c.x,l,c.z,o*.7*Math.cos(a),a*.5,-Math.sin(a)*o*.9),i.rod(.01,.013,l-.46,"#4aa176",(e+c.x)/2,(l+.52)/2,(n+c.z)/2,Math.cos(a)*.2,0,-Math.sin(a)*.2)}i.feel(.15)}function Eh(i,t=0,e=0,n=0){let s=pe(i,t,e,n);fe().box(2.46,1.39,.05,.016,"#14111d",0,0,0).box(1.6,.8,.07,.01,"#2b2733",0,0,-.04).done(s);let r=bd();return Hn(s,2.42,1.35,r.texture,{bright:!0,z:.027}),{tv:s,channel:r}}function Rh(i,t=0,e=0,n=0){let s=pe(i,t,e,n);fe().feel(.45).box(.56,.036,.32,.014,"#17131f",0,.018,.02).box(.19,.29,.07,.016,"#211c2c",0,.16,-.04).box(1.4,.84,.05,.016,"#14111d",0,.63,0).box(.7,.4,.06,.01,"#17131f",0,.6,-.03).done(s);let r=Td();return Hn(s,1.35,.795,r.texture,{bright:!0,y:.63,z:.027}),{computer:s,pages:r}}function Ch(i,t=0,e=0,n=0,s=2){let r=pe(i,t,e,n);fe().box(.3,.56,.034,.016,"#2b2140",0,0,0).done(r);let a=Ad(s);return Hn(r,.27,.528,a.texture,{bright:!0,z:.019}),{phone:r,app:a}}function kv(i,t){Hn(i,.5,.68,Ov(),{x:3.43,y:1.9,z:t+.066});let{tv:e,channel:n}=Eh(i,1.78,1.53,t+.11),s=new we(new _n(3.5,2.3),new tn({transparent:!0,depthWrite:!1,map:Qe(128,96,(u,f,d)=>{let m=u.createRadialGradient(f/2,d/2,26,f/2,d/2,62);m.addColorStop(0,"#c45cff"),m.addColorStop(.55,"#ff6bb488"),m.addColorStop(1,"#ff6bb400"),u.fillStyle=m,u.fillRect(0,0,f,d)})}));s.position.z=-.08,s.layers.set(1),e.add(s);let{pages:r}=Rh(i,4.59,.865,t+.34),a=Qe(128,128,u=>{u.translate(64,64);let f=u.createConicGradient(0,0,0);[[0,1],[.18,.42],[.333,1],[.513,.42],[.666,1],[.846,.42],[1,1]].forEach(([m,v])=>f.addColorStop(m,`rgb(${255*v}, ${255*v}, ${255*v})`)),u.fillStyle=f,u.beginPath(),u.arc(0,0,64,0,ee*2),u.fill();let d=u.createRadialGradient(0,0,14,0,0,64);[[0,"#0006"],[.45,"#0000"],[.8,"#fff0"],[.9,"#fff"],[1,"#fff"]].forEach(([m,v])=>d.addColorStop(m,v)),u.fillStyle=d,u.fill()}),o=[0,1,2].map(u=>{let f=pe(i,5.58,1.62-u*.28,t+.796),d=new tn({map:a}),m=new we(new Ks(.122,40),d),v=new we(new Ks(.036,24),new tn({color:"#0a0712"}));v.position.z=.02;let g=new we(new _n(.56,.56),zv());return g.position.z=.012,g.layers.set(1),f.add(m,v,g),{blades:m,light:d,shine:g}}),l=[0,1,2].map(u=>{let f=new we(new _n(.085,.22),new tn({transparent:!0,depthWrite:!1,map:Qe(48,96,(d,m,v)=>{d.filter="blur(4px)",d.strokeStyle="#fff",d.lineWidth=9,d.beginPath(),d.moveTo(m/2,v-12),d.bezierCurveTo(6,v*.65,m-6,v*.4,m/2,12),d.stroke()})}));return f.layers.set(1),i.add(f),{wisp:f,x:3.655+u*.035}}),{phone:c,app:h}=Ch(i,3.76,.89,t+.76,9);return c.rotation.set(-ee/2,0,.42),{show(u){n.show(u),r.show(u-1),h.show(u),o.forEach(({blades:f,light:d,shine:m},v)=>{f.rotation.z=-u*.09-v,d.color.setHSL((u*7e-4+v*.16)%1,1,.58),m.material.color.copy(d.color).multiplyScalar(.75)}),l.forEach(({wisp:f,x:d},m)=>{let v=(u*.006+m/3)%1;f.position.set(d+Math.sin(v*5+m)*.025,1.13+v*.26,t+.42),f.scale.set(.7+v*.8,.7+v*.6,1),f.material.opacity=Math.sin(v*ee)*.6})}}}function Gv(i,t){let{x:e,y:n,z:s}=new cn(t,i,0,"YXZ").reorder("XYZ");return[e,n,s]}function Hv(){let i=pe(),t=fe().feel(0,.62),e=(o,l,c,h)=>t.box(.25,.28,.22,.02,pr[h%4],o,l,c);t.box(2.3,2.5,1.3,0,Id,0,1.25,0);for(let o=0;o<10;o++)for(let l=0;l<7;l++){let c=-1.14+(l+.5)*.326+(o%2?.08:-.08);t.box(.306,.226,.08,.02,pr[(l*3+o*5)%4],Math.max(-1,Math.min(1,c)),.13+o*.25,.645)}t.box(2.5,.16,1.5,.02,"#d9cfdb",0,2.56,0);for(let o=0;o<6;o++)e(-1.05+o*.42,2.77,.64,o),e(-1.05+o*.42,2.77,-.64,o+2);for(let o of[-1,1]){let l=o*1.48;t.rod(.56,.6,3.05,Id,l,1.525,.15);for(let h=0;h<12;h++)for(let u=0;u<7;u++){let f=-1.35+u*.45+h%2*.225;t.box(.262,.226,.07,.018,pr[(u*3+h*5+o+1)%4],l+Math.sin(f)*.59,.13+h*.25,.15+Math.cos(f)*.59,0,f,0)}t.rod(.74,.62,.18,"#d9cfdb",l,3.12,.15);for(let h=0;h<9;h++){let u=-1.57+h*.3925;t.box(.19,.24,.11,.016,pr[h%4],l+Math.sin(u)*.68,3.32,.15+Math.cos(u)*.68,0,u,0)}t.cone(.62,.84,32,"#2a4f99",l,3.69,.15).feel(.25,.35);for(let h=0;h<9;h++){let u=h/9,f=.64*(1-u)+.012,d=Math.max(7,Math.round(f*ee*2/.125));for(let m=0;m<d;m++){let v=(m+h%2/2)*ee*2/d;t.box(Math.min(.122,f*ee*2/d*.96),.17,.026,.008,Vv[Math.floor(be(m+h*40,o+3)*4)],l+Math.sin(v)*f,3.3+u*.86,.15+Math.cos(v)*f,...Gv(v,-.56))}}t.feel(.5).ring(.625,.034,ee*2,We,l,3.27,.15,ee/2).rod(.022,.022,.5,"#8a5532",l,4.32,.15).ball(.048,.048,.048,We,l,4.58,.15),t.feel(.1,.3).box(.2,.5,.06,.02,"#8d7d96",l,2.25,.75).box(.11,.4,.08,0,"#ffd86b",l,2.25,.756).box(.11,.03,.09,0,"#8d7d96",l,2.25,.756);let c=new Ce().moveTo(-.15,0).lineTo(.15,0).lineTo(.15,-.86).lineTo(0,-.72).lineTo(-.15,-.86);t.feel(0,.3).cut(c,.03,wa,o*.83,2.26,.69).rod(.024,.024,.4,We,o*.83,2.27,.71,0,0,ee/2).cut(ai(.095),.02,We,o*.83,1.9,.72)}let n=new Ce().moveTo(.48,0).lineTo(.48,.9).absarc(0,.9,.48,0,ee,!1).lineTo(-.48,0);t.feel(0,.6).cut(n,.06,"#6b3f1e",0,0,.66);for(let o=0;o<9;o++){let l=ee*(o+.5)/9;t.box(.2,.15,.11,.02,pr[(o*2+2)%4],Math.cos(l)*.57,.9+Math.sin(l)*.57,.71,0,0,l)}for(let o of[-1,1])for(let l=0;l<4;l++)t.box(.17,.21,.11,.02,pr[(l*2+1)%4],o*.57,.11+l*.22,.71);for(let o=0;o<6;o++)t.box(.012,1.29-Math.abs(o-2.5)*.07,.02,0,"#4a2a14",-.375+o*.15,.62,.724);t.feel(.55).box(.92,.07,.03,0,"#4a5270",0,.3,.73).box(.92,.07,.03,0,"#4a5270",0,.9,.73),[-.36,-.12,.12,.36].forEach(o=>t.ball(.028,.028,.028,We,o,.3,.75).ball(.028,.028,.028,We,o,.9,.75));let s=o=>new Ce().moveTo(-.3*o,.3*o).quadraticCurveTo(0,.38*o,.3*o,.3*o).lineTo(.3*o,-.02*o).quadraticCurveTo(.27*o,-.3*o,0,-.44*o).quadraticCurveTo(-.27*o,-.3*o,-.3*o,-.02*o);t.cut(s(1),.06,We,0,2.08,.69).cut(s(.84),.03,"#3f74d6",0,2.08,.74).cut(ai(.15),.024,"#fff6e4",0,2.07,.766),t.feel(0,.62).box(1.5,.07,.5,.02,"#d9cfdb",0,.03,.9).done(i);let r=new Ce().moveTo(0,.16).lineTo(.6,.1).lineTo(.44,0).lineTo(.6,-.1).lineTo(0,-.16),a=[-1,1].map(o=>{let l=pe(i,o*1.48+.02,4.4,.15);return fe().cut(r,.03,"#ff4a68",0,0,0).done(l),l});return{root:i,flags:a}}function Nd(i,t,e){let n=i.map(([r,a],o)=>{let[l,c]=i[(o+1)%i.length];return{x:r,y:a,nextX:l,nextY:c,long:Math.hypot(l-r,c-a)}}),s=n.reduce((r,{long:a})=>r+a,0);return Array.from({length:t},(r,a)=>{let o=a/t*s,l=n.find(({long:h})=>o<h?!0:(o-=h,!1)),c=o/l.long;return[l.x+(l.nextX-l.x)*c,l.y+(l.nextY-l.y)*c,e]})}function Ah(i,t,e){let n=new gi(new _i(e,10,8),new tn,t.length),s=new De;s.setAttribute("position",new ce(t.flatMap(([u,f,d])=>[u,f,d+.08]),3)),s.setAttribute("color",new ce(new Float32Array(t.length*3),3));let r=new Gr(s,new Js({...Dd,sizeAttenuation:!1,vertexColors:!0}));r.layers.set(1);let a=new Se;t.forEach((u,f)=>n.setMatrixAt(f,a.makeTranslation(...u))),i.add(n,r);let[o,l,c]=[new Bt("#7a3f3a"),new Bt("#fff6c4"),new Bt];return{show:(u,f)=>{let d=u/(f?5:9);for(let m=0;m<t.length;m++){let v=((d-m)%4+4)%4,g=Math.max(0,1-v/2.2);n.setColorAt(m,c.lerpColors(o,l,g)),s.attributes.color.setXYZ(m,g,g*.62,g*.18)}n.instanceColor.needsUpdate=!0,s.attributes.color.needsUpdate=!0},fit(u){r.material.size=e*2.9*u}}}function qv(i){let t=Xv.load(i);return t.colorSpace=He,t}function Yv(){let i=pe(),{half:t,base:e}=Ph,n=t+.44,s=.56,r=new Ce().moveTo(n,0).lineTo(n,e).absarc(0,e,n,0,ee,!1).lineTo(-n,0).lineTo(-t,0).lineTo(-t,e).absarc(0,e,t,ee,0,!0).lineTo(t,0),a=new Ce().moveTo(n,e).lineTo(n-.14,3.04).lineTo(-n+.14,3.04).lineTo(-n,e).absarc(0,e,t+.2,ee,0,!0),o=fe().feel(.3).cut(r,s,"#3d1a5b",0,0,-s/2).cut(a,.3,"#6a3a92",0,0,-.2);[-1,1].forEach(_=>o.cut(ai(.13),.03,We,_*(n-.2),2.56,.1)),o.ring(n,.05,ee,We,0,e,s/2).ring(t,.05,ee,We,0,e,s/2);for(let _ of[-1,1])o.box(.1,e,.1,.01,We,_*n,e/2,s/2).box(.1,e,.1,.01,We,_*t,e/2,s/2),o.box(.66,.24,s+.24,.03,"#ff5c78",_*(t+n)/2,.12,0).box(.6,.08,s+.18,.02,We,_*(t+n)/2,.27,0);o.done(i);let l=pe(i,0,3.04,.3);fe().box(2.98,.7,.16,.06,We,0,0,0).box(2.86,.58,.18,.04,"#2c1146",0,0,.004).done(l),Hn(l,2.42,.43,Ld("INTERNET",560,100,"#2c1146","#fffbe0"),{z:.1,bright:!0});let c=fe().feel(.5).cut(new Ce().absarc(0,.3,.42,0,ee),.12,We,0,0,-.06).cut(new Ce().absarc(0,.3,.35,0,ee),.03,"#2c1146",0,0,.06).ball(.044,.044,.03,"#8fe0ff",0,.38,.1);[.12,.205].forEach(_=>c.ring(_,.026,ee*.56,"#8fe0ff",0,.38,.1,0,0,ee*.22)),c.done(l),fe().feel(.4).box(t*2,.07,.15,.02,We,0,.02,.2).box(t*2,.05,.17,.01,"#2c1146",0,-.01,.2).done(i);let h={value:0},[u,f,d]=["/cloud-1.webp","/cloud-2.webp","/cloud-3.webp"].map(qv),m=new Ce().moveTo(t,0).lineTo(t,e).absarc(0,e,t,0,ee,!1).lineTo(-t,0),v=new we(new Ni(m,40),new hn({depthFunc:Os,fragmentShader:Wv,uniforms:{time:h,one:{value:u},two:{value:f},three:{value:d}},vertexShader:"varying vec3 spot, middle; varying float size; void main() { spot = (modelMatrix * vec4(position, 1.0)).xyz; middle = modelMatrix[3].xyz; size = length(modelMatrix[1].xyz); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }"}));v.position.z=.13,v.renderOrder=-1,i.add(v);let g=new we(new _n(1.45,1.044),new tn({map:f,color:"#ffd2b0",transparent:!0,depthWrite:!1,fog:!1}));i.add(g);let p=(t+n)/2,y=[];for(let _=0;_<6;_++)y.push([-p,.46+_*.19,s/2+.03]);for(let _=0;_<=20;_++){let x=ee-_*ee/20;y.push([Math.cos(x)*p,e+.06+Math.sin(x)*p,s/2+.03])}for(let _=0;_<6;_++)y.push([p,1.41-_*.19,s/2+.03]);let[A,b]=[1.41,.27],T=[Ah(i,y,.062),Ah(l,Nd([[-A,b],[A,b],[A,-b],[-A,-b]],42,.11),.055)];return{root:i,board:l,fit:_=>T.forEach(x=>x.fit(_)),show(_,x,w){T.forEach(U=>U.show(_,x)),h.value=_,g.scale.set(1+w*2,1-w*2,1),g.position.set(.08+Math.sin(_*.006)*.16,1.8+Math.sin(_*.02)*.04,-1.25)}}}function Zv(){let i=pe();fe().feel(.05,.55).rod(.06,.08,1.3,"#8a5532",0,.65,0).rod(.2,.24,.08,"#6b3f1e",0,.04,0).done(i);let t=pe(i,0,1.34,.08);t.rotation.z=.2;let e=o=>[[-.98,.25],[.42,.25],[.42,.5],[1.02,0],[.42,-.5],[.42,-.25],[-.98,-.25]].map(([l,c])=>new et(l*o,c*o));fe().cut(new Ce(e(1.12)),.12,We,0,0,-.06).cut(new Ce(e(1)),.04,"#2c1146",0,0,.05).done(t),Hn(t,1.26,.3,Ld("THIS WAY",420,100,"#2c1146","#fffbe0"),{x:-.29,z:.094,bright:!0});let n=Ah(t,Nd(e(1.06).map(({x:o,y:l})=>[o,l]),28,.1),.046),s=[0,1,2].map(o=>{let l=new Ce([[0,.13],[.09,.13],[.19,0],[.09,-.13],[0,-.13],[.1,0]].map(([h,u])=>new et(h,u))),c=new we(new Ni(l),new tn);return c.position.set(.4+o*.15,0,.096),t.add(c),c}),[r,a]=[new Bt("#7a4a86"),new Bt("#ffd84f")];return{root:i,fit:n.fit,show(o,l){n.show(o,l),s.forEach((c,h)=>c.material.color.copy(Math.floor(o/14)%4===h?a:r))}}}function Jv(){let i=pe(),t=fe().feel(0,.5);t.box(70,.3,34,0,"#93c163",0,-.21,-15.3).box(70,2,.12,0,"#7a5236",0,-1.08,1.68).box(70,.07,.16,.01,"#a9d072",0,-.05,1.7);for(let c=0;c<74;c++)for(let h=0;h<3;h++)t.box(.655-be(c,h)*.03,.06,.815,.02,["#e9d9c4","#dfcbb3","#f2e5d3","#d6c1a8"][Math.floor(be(c,h+4)*4)],-26+c*.69+h%2*.34,-.044+be(c,h+8)*.008,-1.05+h*.86);for(let c=0;c<260;c++){let h=-20+be(c,1)*40,u=(h>.3?-2.15:-2.75)-be(c,2)*4;if(c%7)for(let f=0;f<3;f++)t.cone(.028,.18+be(c,f+3)*.13,4,["#7bb04e","#a5cf6b","#8abb58"][f],h+f*.05-.05,.05,u,.2,0,(f-1)*-.3);else t.rod(.012,.012,.18,"#6da14a",h,.03,u).ball(.07,.05,.07,c%2?"#fff":"#ffd45e",h,.15,u).ball(.03,.04,.03,c%2?We:"#e8622c",h,.17,u)}for(let c=0;c<240;c++){let h=-16+be(c,12)*32,u=h>.3&&c%4===0;t.add(bh(.05+be(c,11)*.03),Ta[c%6],h,.014+be(c,15)*.01,u?be(c,13)*2.6-1.15:-2.75-be(c,13)*3.4,-ee/2+(be(c,14)-.5)*.5,0,c)}t.feel(.05,.45);for(let c=0;c<90;c++)t.box(.12,.64,.04,.01,"#fff8ec",-20+c*.45,.26,-4.3).cone(.085,.11,4,"#fff8ec",-20+c*.45,.63,-4.3,0,ee/4,0,1,1,.4);t.box(42,.07,.03,0,"#efe2cf",0,.16,-4.33).box(42,.07,.03,0,"#efe2cf",0,.43,-4.33);let e=[[-1.3,-5.2,3.7,1.5],[2.3,-5.8,4.3,3],[6.5,-6.2,4.5,.8],[11,-5,3.7,2.4],[-12,-5.4,4.2,2.6],[15.5,-6,4.3,1.2],[-17,-5,3.7,3],[-6.5,-6.5,4.2,1.8]];t.feel(0,.5),[[-19,-17,9,1.9,"#8fbf5f"],[-6,-18,8,2.3,"#84b657"],[4,-17,7,1.7,"#96c766"],[14,-18,9,2.4,"#88ba5a"],[27,-17,9,1.9,"#8fbf5f"],[-14,-23,10,3.3,"#76a955"],[1,-24,9,3.7,"#7bae58"],[10,-24,8,2.9,"#72a453"],[22,-24,11,3.5,"#76a955"]].forEach(([c,h,u,f,d])=>t.ball(u,f,5,d,c,-.6,h));let n=[];for(let c=0;c<70;c++){let h=-26+be(c,21)*54,u=.28+be(c,22)*.3;n.push([h,.05+be(c,24)*.5,-12-be(c,25)*1.5,u*3.4,be(c,23)*4])}for(let c=0;c<16;c++){let h=-23+c*3.1+be(c,31)*1.2,u=.9+be(c,32)*.5;t.box(1.1,u,.9,0,c%2?"#f6e3c2":"#efd7b4",h,u/2+.3,-11.5).cone(1,.8,4,Aa[c%7],h,u+.69,-11.5,0,ee/4,0,1,1,.9).box(.09,u,.02,0,je,h-.3,u/2+.3,-11.04).box(.09,u,.02,0,je,h+.3,u/2+.3,-11.04).box(.24,.28,.03,0,"#ffe08a",h,u*.6+.3,-11.04)}t.done(i);let s=md(i,e,n),r=26,a=new gi(bh(.09),new vi({side:vn}),r),o=new Ye,l=new Bt;i.add(a);for(let c=0;c<r;c++)a.setColorAt(c,l.set(Ta[c%6]));return{root:i,show(c){s(c);for(let h=0;h<r;h++){let u=(c*(.0011+be(h,41)*8e-4)+be(h,42))%1;o.position.set(-11+be(h,43)*23+Math.sin(u*9+h)*.45+u*1.2,3.2*(1-u),h%2?-2.8-be(h,44)*2.5:-1.3+be(h,44)*2.3),o.position.x=h%2?o.position.x:Math.abs(o.position.x)+.6,o.rotation.set(u*14+h,u*9,h),o.updateMatrix(),a.setMatrixAt(h,o.matrix)}a.instanceMatrix.needsUpdate=!0}}}function Ud(i){let t={outside:Jv(),house:Uv(),castle:Hv(),internet:Yv(),arrow:Zv(),post:pe()};return fe().rod(.05,.05,.8,"#fff6ee",0,.4,0).box(.34,.26,.48,.06,"#4a7bd0",0,.9,0).box(.02,.2,.06,0,wa,.18,1.02,-.1).done(t.post),t.outside.root.traverse(n=>{n.renderOrder=-2}),i.add(t.outside.root,t.house.root,t.castle.root,t.internet.root,t.arrow.root,t.post),t}var ee,wa,We,Lv,Dv,be,je,Rd,Cd,Aa,Vl,Ov,Bv,Dd,zv,pr,Id,Vv,Ph,Ih,Wv,Xv,Lh=Pn(()=>{wi();ba();gd();Ed();ee=Math.PI,wa="#dc2640",We="#ffc93f",Lv="#2a0f2b",Dv="#fff3df";be=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},je="#7a4a2b",Rd="#5f3620",Cd=(i,t,e)=>Qe(i,t,n=>{n.fillStyle="#f6e3c2",n.fillRect(0,0,i,t);for(let s=0;s<260;s++)n.fillStyle=s%2?"#fff3dc55":"#d9bd9244",n.beginPath(),n.ellipse(be(s,1)*i,be(s,2)*t,6+be(s,3)*20,3+be(s,4)*8,0,0,7),n.fill();n.lineCap="square",e.forEach(([s,r,a,o])=>[["#4a2816",36],[je,28],["#8f5a35",8]].forEach(([l,c])=>{n.strokeStyle=l,n.lineWidth=c,n.beginPath(),n.moveTo(s*i,r*t),n.lineTo(a*i,o*t),n.stroke()}))}),Aa=["#c8643e","#b5512f","#d97c50","#a5452b","#cd6d44","#e39464","#bd5a35"];Vl={width:6.35,back:-2.5,front:.98,high:3.05,door:[-1.25,.72]};Ov=()=>Qe(300,420,(i,t,e)=>{let n=l=>be(l,77),s=(l,c,...h)=>{let u=i.createLinearGradient(0,l,0,c);return h.forEach((f,d)=>u.addColorStop(d/(h.length-1),f)),u},r=(l,c)=>{i.fillStyle=l,i.beginPath(),c.forEach(([h,u])=>i.lineTo(h,u)),i.fill()},a=(l,c,h,u,f)=>{let d=[[0,e],[0,c]];for(let m=0;m<=t;m+=u/2){let v=Math.round(m/u*2)%2;d.push([m,c-(v?h*(.65+n(f+m)*.5):h*n(f+m)*.22)])}r(l,[...d,[t,c],[t,e]])};i.fillStyle=s(0,250,"#1f5f8b","#58a9b8","#f7d9a8","#f8b27c"),i.fillRect(0,0,t,e),i.fillStyle="#fff4d6",i.beginPath(),i.arc(206,92,30,0,ee*2),i.fill(),a("#7fa9b8",236,104,104,3),a("#4c7f98",252,72,84,40),a("#2f5f7c",268,44,62,90),i.fillStyle="#1d3f58",i.beginPath(),i.ellipse(104,292,120,52,0,0,ee*2),i.fill();let o="#16293f";r(o,[[70,250],[70,196],[140,196],[140,250]]),[[58,26,156],[92,28,128],[128,24,166]].forEach(([l,c,h])=>{r(o,[[l,250],[l,h],[l+c,h],[l+c,250]]),r("#d9483b",[[l-5,h+1],[l+c/2,h-c*1.25],[l+c+5,h+1]]),i.fillStyle="#ffd166",i.fillRect(l+c/2-3,h+14,6,12)}),i.fillStyle=s(284,e,"#f3b184","#3f8ba3","#1c4c6b"),i.fillRect(0,284,t,e),i.fillStyle="#fff0cf";for(let l=0;l<9;l++){let c=58-l*4+n(l)*22;i.globalAlpha=.75-l*.06,i.fillRect(206-c/2,296+l*11,c,3.5)}i.globalAlpha=1;for(let l=0;l<13;l++){let c=l*27-8+n(l+20)*14,h=(l<5||l>8?92:44)+n(l+50)*42;for(let u=0;u<4;u++){let f=e-h+u*h*.2;r(l%2?"#0f2b3a":"#14384a",[[c-9-u*5,f+h*.34],[c,f],[c+9+u*5,f+h*.34]])}}}),Bv=Qe(64,64,i=>{let t=i.createRadialGradient(32,32,2,32,32,32);t.addColorStop(0,"#fffc"),t.addColorStop(.4,"#fff5"),t.addColorStop(1,"#fff0"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Dd={transparent:!0,depthWrite:!1,map:Bv,blending:or,blendSrc:cs,blendDst:ls,blendSrcAlpha:Wo,blendDstAlpha:ls},zv=()=>new tn(Dd);pr=["#cfc3d2","#c2b4c8","#d9cfdb","#b8a9bf"],Id="#a898ae",Vv=["#3f74d6","#3667c4","#4d84e6","#2f5cb4"];Ph={z:-1.95,half:1.12,base:1.42},Ih=new js([[0,0,.5],[-.04,.48,.02],[.18,.24,-.48],[.52,.62,-.85],[-.42,1.2,-1.1],[.18,1.64,-1.28],[.12,1.78,-1.38]].map(i=>new I(...i))),Wv=`
varying vec3 spot;
varying vec3 middle;
varying float size;
uniform sampler2D one, two, three;
uniform float time;

// "wide" tells how small the picture is drawn. Two clouds next to each other cannot tell that by themselves.
vec4 cloud(sampler2D sheet, vec2 own, vec2 step, float wide) {
  return own.x > 0.0 && own.x < 1.0 && own.y > 0.0 && own.y < 1.0 ? textureGrad(sheet, own, vec2(step.x / wide, 0.0), vec2(0.0, step.y / wide / 0.49)) : vec4(0.0);
}

float some(float i) {
  return fract(sin(i * 91.7) * 4375.5);
}

void main() {
  vec3 look = spot - cameraPosition;
  vec3 far = (cameraPosition - middle + look * ((middle.z - 5.0 - cameraPosition.z) / look.z)) / size;
  vec2 at = vec2(far.x / 3.0, (far.y + 1.75) / 4.4);
  vec2 step = fwidth(at);
  float line = 0.56;
  vec3 seen = mix(vec3(1.0, 0.70, 0.28), vec3(1.0, 0.33, 0.12), smoothstep(line, 0.70, at.y));
  seen = mix(seen, vec3(0.86, 0.17, 0.27), smoothstep(0.66, 0.84, at.y));
  seen = mix(seen, vec3(0.36, 0.09, 0.42), smoothstep(0.80, 1.04, at.y));
  // Below the line of the horizon it becomes deep and cool.
  vec3 deep = mix(vec3(1.0, 0.62, 0.28), vec3(0.66, 0.20, 0.36), smoothstep(line, 0.30, at.y));
  deep = mix(deep, vec3(0.20, 0.10, 0.40), smoothstep(0.32, 0.0, at.y));
  seen = mix(deep, seen, smoothstep(line - 0.02, line + 0.02, at.y));

  // High clouds that pass slowly.
  for (int i = 0; i < 2; i++) {
    float k = float(i);
    float wide = 0.34 + k * 0.16;
    float x = mod(k * 0.9 + time * (0.00028 + k * 0.00020), 1.0 + wide * 2.0) - wide - 0.5;
    vec4 layer = i == 0 ? cloud(three, vec2((at.x - x) / wide + 0.5, (at.y - 0.90) / (wide * 0.49) + 0.5), step, wide) : cloud(one, vec2((at.x - x) / wide + 0.5, (at.y - 0.73) / (wide * 0.49) + 0.5), step, wide);
    seen = mix(seen, mix(vec3(0.62, 0.16, 0.36), vec3(1.0, 0.68, 0.46), smoothstep(0.45, 1.0, layer.r)), layer.a * 0.92);
  }

  // The clouds below: every row starts small at the horizon, and is large when it passes under the door.
  float move = time * 0.00055;

  for (int i = 9; i >= 0; i--) {
    float part = (float(i) + 1.0 - fract(move * 10.0)) / 10.0;
    float row = float(i) + floor(move * 10.0) + 1.0;
    float near = (1.0 - part) * (1.0 - part);
    float wide = 0.10 + near * 1.05;
    float gap = wide * 0.74;
    float x = at.x + some(row) * gap * 7.0;
    float cell = floor(x / gap);
    float y = line - 0.012 - near * 0.66;
    vec4 layer = vec4(0.0);

    // A cloud is wider than its place, so the next one can cover a part of it.
    for (int k = -1; k <= 1; k++) {
      float own = cell + float(k);
      float luck = some(own + row * 17.0);
      vec2 where = vec2((x - (own + 0.5 + (luck - 0.5) * 0.3) * gap) / (wide * (0.85 + luck * 0.4)) + 0.5, (at.y - y - (luck - 0.5) * 0.10 * wide) / (wide * 0.49) + 0.5);
      vec4 next = luck < 0.34 ? cloud(one, where, step, wide) : luck < 0.67 ? cloud(two, where, step, wide) : cloud(three, where, step, wide);
      layer = mix(layer, vec4(next.rgb, 1.0), next.a);
    }

    vec3 light = mix(vec3(0.42, 0.10, 0.36), vec3(1.0, 0.62, 0.38), smoothstep(0.50, 1.0, layer.r));
    // Far clouds have the color of the air.
    light = mix(vec3(1.0, 0.58, 0.26), light, smoothstep(0.0, 0.25, near));
    seen = mix(seen, light, layer.a * smoothstep(0.0, 0.05, near) * (1.0 - smoothstep(0.80, 1.0, near)));
  }

  // See view.js: half of the light is stored.
  gl_FragColor = vec4(seen * 0.5, 1.0);
  // Everything that flies out there is in front of the sky.
  gl_FragDepth = 1.0;
}`,Xv=new ns});function Gl(i){let t=new Fl({canvas:i,alpha:!0,antialias:!1,depth:!1});t.debug.checkShaderErrors=!1,t.shadowMap.enabled=!0,t.shadowMap.type=as,t.shadowMap.autoUpdate=!1,t.setClearColor(0,0);let e=new ln(1,1,{samples:4,colorSpace:He,depthTexture:new kn(1,1,En)}),n=new ln(1,1,{depthBuffer:!1}),s=new an(20,1,6,48),r=new ss,a=new et,o=new et,l={value:1},c={value:1},h=(g,p)=>{let y=new pi,A=new we(new _n(2,2),new hn({vertexShader:Kv,fragmentShader:g,uniforms:p,depthTest:!1,depthWrite:!1,blending:Mi}));return A.frustumCulled=!1,y.add(A),y},u={depth:{value:e.depthTexture},back:{value:s.projectionMatrixInverse},size:{value:o}},f=h($v,{...u,reach:l}),d=h(Qv,{...u,color:{value:e.texture},shade:{value:n.texture},shaded:c}),m=42e5,v=0;return{camera:s,resize(g,p,y,A=Math.min(devicePixelRatio,2)){let b=Math.min(A,Math.sqrt(m/g/p)),T=v>1?Math.max(Math.min(1,b),b*.6):b;return t.setPixelRatio(T),t.setSize(g,p,!1),t.getDrawingBufferSize(a),o.copy(a).multiplyScalar(.5).ceil(),e.setSize(a.x,a.y),n.setSize(o.x,o.y),l.value=.42*y*T/2*17,T},ease(){return v++,c.value=0,v>1&&(e.samples=2,e.dispose()),v<2},draw(g){s.layers.enable(1),t.shadowMap.needsUpdate=!0,t.setRenderTarget(e),t.render(g,s),c.value&&(t.setRenderTarget(n),t.render(f,r)),t.setRenderTarget(null),t.render(d,r)}}}function Od({camera:i},t,e,n,s){i.fov=ga.radToDeg(2*Math.atan(e/(2*n*Nh))),i.aspect=t/e,i.position.set(0,Math.sin(Dh)*Nh,Math.cos(Dh)*Nh),i.rotation.set(-Dh,0,0),i.setViewOffset(t,e,0,s-e/2,t,e)}function Bd(i=2048,t=3){let e=new yi("#fff0d4",2.3);e.position.set(5,9,11),e.castShadow=!0,e.shadow.mapSize.set(i,i),Object.assign(e.shadow.camera,{left:-t*.7,right:t*.7,top:t,bottom:-1,near:2,far:24}),e.shadow.normalBias=.02,e.shadow.radius=3;let n=new yi("#9fcfff",.9);return n.position.set(-6,5,-6),[new is("#f4f6ff","#e0b8a8",1.6),e,n]}var Kv,Fd,$v,Qv,Dh,Nh,Uh=Pn(()=>{wi();se.fog_fragment+=`
gl_FragColor.rgb *= 0.5;`;se.lights_fragment_begin=se.lights_fragment_begin.replace("RE_Direct( directLight","if ( directLight.visible ) RE_Direct( directLight");Kv="varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Fd=`
uniform sampler2D depth;
uniform mat4 back;

// Where a dot of the picture is, seen from the camera.
vec3 spot(vec2 at) {
  vec4 own = back * vec4(vec3(at, texture2D(depth, at).x) * 2.0 - 1.0, 1.0);
  return own.xyz / own.w;
}`,$v=`
varying vec2 at;
uniform vec2 size;
uniform float reach;
${Fd}

void main() {
  vec3 own = spot(at);

  if (own.z < -40.0) {
    gl_FragColor = vec4(1.0);
    return;
  }

  vec3 side = normalize(cross(dFdx(own), dFdy(own)));
  vec2 cell = mod(floor(at * size), 4.0);
  float turn = fract((cell.x + cell.y * 4.0) * 0.381966) * 6.2832;
  float closed = 0.0;

  for (int i = 0; i < 12; i++) {
    float far = (float(i) + 0.5) / 12.0;
    float way = turn + float(i) * 2.399963;
    vec2 move = vec2(cos(way), sin(way)) * sqrt(far) * reach / -own.z / size;
    vec3 gap = spot(at + move) - own;
    float long2 = dot(gap, gap);
    closed += max(0.0, dot(gap, side) - 0.012) / (long2 + 0.010) * max(0.0, 1.0 - long2 / 0.36);
  }

  gl_FragColor = vec4(vec3(max(0.0, 1.0 - closed * 0.032)), 1.0);
}`,Qv=`
varying vec2 at;
uniform sampler2D color, shade;
uniform vec2 size;
uniform float shaded;
${Fd}

void main() {
  vec4 base = texture2D(color, at);
  base.rgb *= 2.0;
  vec3 lit = base.a > 0.0 ? base.rgb / base.a : base.rgb;

  if (shaded > 0.5 && base.a > 0.0) {
    float own = spot(at).z;
    float sum = 0.0;
    float weight = 0.0001;

    for (int x = 0; x < 4; x++) {
      for (int y = 0; y < 4; y++) {
        vec2 near = at + (vec2(float(x), float(y)) - 1.5) / size;
        float same = max(0.001, 1.0 - abs(spot(near).z - own) * 6.0);
        sum += texture2D(shade, near).x * same;
        weight += same;
      }
    }

    // The shade is a warm purple, not gray.
    lit *= mix(vec3(0.34, 0.17, 0.30), vec3(1.0), sum / weight);
  }

  float gray = dot(lit, vec3(0.3, 0.59, 0.11));
  lit = max(vec3(0.0), mix(vec3(gray), lit, 1.12));
  // Very bright parts keep their color.
  lit = min(lit, vec3(0.8)) + (1.0 - exp(-max(lit - 0.8, vec3(0.0)) * 3.0)) * 0.2;
  vec3 seen = mix(lit * 12.92, 1.055 * pow(max(lit, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, lit));
  float alpha = clamp(base.a, 0.0, 1.0);
  // Light without a surface behind it is added to the page.
  gl_FragColor = alpha > 0.0 ? vec4(seen * alpha, alpha) : vec4(clamp(base.rgb * 0.8, 0.0, 1.0), 0.0);
}`;Dh=.235,Nh=17});function iy({make:i},t){let e=pe(),n=i(e);return{root:e,screen:n,pose(s){e.rotation.set(Math.sin(s*.017+t)*.05,ty+Math.sin(s*.021+t*1.7)*.21,0),e.position.y=Math.sin(s*.034+t*2)*.012}}}function zd(){let i=document.getElementById("calls"),[t,e]=ey,n=2,s=document.createElement("canvas"),r=null,a=[];function o(){r=Gl(s),r.resize(t,e,60,n),a=Object.entries(ny).map(([p,y],A)=>{let b=iy(y,A),T=new pi;T.add(...Bd(512),b.root);let _=i.querySelector(`[data-device="${p}"] .who img`),x=document.createElement("canvas");return x.width=t*n,x.height=e*n,x.setAttribute("role","img"),x.setAttribute("aria-label",_.alt),{...b,...y,world:T,picture:_,canvas:x,pen:x.getContext("2d")}})}let l=document.documentElement.classList,c=!1,h=0,u=0,f=0;function d({root:p,screen:y,pose:A,dots:b,world:T,picture:_,canvas:x,pen:w}){A(u),y.show(u),Od(r,t,e,b,8),r.draw(T),w.clearRect(0,0,x.width,x.height),w.drawImage(s,0,0),_.isConnected&&_.replaceWith(x)}let m=0;function v(p){u+=Math.min(6,Math.max(0,p-f)*.06),f=p,d(a[m++%a.length]),h=requestAnimationFrame(v)}function g(){let p=c&&!document.hidden&&!l.contains("halt");p&&!h?(r||o(),f=performance.now(),h=requestAnimationFrame(v)):!p&&h&&(cancelAnimationFrame(h),h=0)}new IntersectionObserver(([p])=>{c=p.isIntersecting,g()}).observe(i),new MutationObserver(g).observe(document.documentElement,{attributeFilter:["class"]}),document.addEventListener("visibilitychange",g)}var jv,ty,ey,ny,kd=Pn(()=>{wi();ba();Lh();Uh();jv=Math.PI,ty=-.34,ey=[132,88],ny={tv:{dots:43,still:1500,make(i){let{channel:t}=Eh(i,0,.93);return fe().feel(.3).box(1.1,.05,.42,.02,"#2b2733",0,.025,0).box(.16,.26,.07,.01,"#2b2733",0,.15,-.03).done(i),t}},pc:{dots:56,still:300,make(i){let{pages:t}=Rh(i,-.34,0,0),e=fe().feel(.5).box(.38,.86,.6,.03,"#2b2140",.66,.43,-.05).box(.31,.78,.012,0,"#0d0a16",.66,.43,.254);return["#ff5fb0","#8f7bff","#3fd0ff"].forEach((n,s)=>e.ring(.092,.02,jv*2,n,.66,.68-s*.25,.266).ball(.07,.07,.01,n,.66,.68-s*.25,.262).ball(.028,.028,.02,"#0a0712",.66,.68-s*.25,.27)),e.done(i),t}},phone:{dots:128,still:60,make(i){let{phone:t,app:e}=Ch(i,0,.29);return t.rotation.x=-.06,e}}}});var sy={};var Vd=Pn(()=>{wi();rd();kd();Lh();Uh();(()=>{let i=R=>document.getElementById(R),t=i("scene"),e=i("game"),n=i("names"),s=40,r=17,a=.235,o={good:-.78,bad:.18},l={tv:{x:71,y:-58,z:-2.25,speed:1},pc:{x:184,y:-56,z:-1.95,speed:.7},phone:{x:150,y:-38,z:-1.74,speed:.35}},c=170,h={pc:["wikipedia.org","github.com","bbc.co.uk","weather.gov"],tv:["netflix.com","disneyplus.com","bbc.co.uk"],phone:["spotify.com","signal.org","openstreetmap.org"]},u={pc:{ad:["doubleclick.net","criteo.com","taboola.com","outbrain.com","adnxs.com"],spy:["hotjar.com","scorecardresearch.com","chartbeat.net","crazyegg.com"],mask:["stats.news.example","img.shop.example"],germ:["free-prize.example","update-now.example"]},tv:{ad:["samsungads.com","smartclip.net"],spy:["samsungacr.com","alphonso.tv"],mask:["metrics.tv.example"]},phone:{ad:["applovin.com","unityads.unity3d.com","vungle.com","adcolony.com"],spy:["app-measurement.com"],mask:["data.game.example"],germ:["free-coins.example","you-won.example"]}},f=["Halt! Who goes there?","Move along.","The helmet is regulation size.","I weigh 16 MB.","It only squeaks.","That tickles."],d=R=>R[Math.floor(Math.random()*R.length)],m=(R,lt)=>R+Math.random()*(lt-R),v=(R,lt,_t)=>Math.min(_t,Math.max(lt,R)),g=.16,p=46,y,A=[],b=[],T=[],_=0,x=50,w=0,U=-99,C=0,O=[],B=[],D=null,z=0,H=0,Z={out:0,in:0},L={x:0,y:0,vy:0,dir:-1,mode:"guard",at:0,stride:0,greet:0},Q=()=>_<w;function X(){let R=t.clientWidth,lt=R<=760,_t=lt?1.08:Math.min(2,R/640),St=t.clientHeight+c,ht=Math.ceil(R/_t),It=Math.round((St-48)/_t),te=parseFloat(getComputedStyle(t.parentElement.querySelector(".pitch")).paddingLeft)/_t,Me=lt?-88:Math.round(Math.max(34,te));y={width:R,w:ht,scale:_t,small:lt,floor:It,room:Me,tall:St,door:Me+Vl.width*s,gate:Math.round(ht-(lt?62:Math.max(92,te+62)))},e.style.width=`${R}px`,e.style.height=`${y.tall}px`,e.style.top=n.style.top=`${-c}px`,y.post=Math.round((y.door+y.gate)/2)-(lt?16:66),L.x=y.post,Ht()}function tt(R,lt,_t,St){let ht=document.createElement("span"),{x:It,y:te,z:Me,speed:ge}=l[R];ht.className="name",ht.textContent=_t,n.append(ht);let $t=ed(lt);nt.add($t.root),A.push({device:R,name:_t,kind:lt,mine:St,bad:lt!=="page"&&lt!=="globe",bubble:ht,model:$t,half:ht.offsetWidth/2,x:y.room+It,y:te,z:Me,vx:ge,vy:-1.8,turn:.4,size:.08,mode:"jump",pace:m(.85,1.5),step:m(0,6),since:_}),b.push({kind:"star",z:Me+.3,x:y.room+It,y:te-6,vx:0,vy:-.5,until:_+16})}function pt(R,lt=.62,_t=!1){if(Math.random()>lt){tt(R,d(["page","globe"]),d(h[R]),_t);return}B=B.length?B:["ad","germ","spy","mask"];let St=B.find(ht=>u[R][ht]);B=[...B.filter(ht=>ht!==St),St],tt(R,St,d(u[R][St]),_t)}function Ct(R){let lt=y.room+l[R].x+l[R].speed*40;return A.every(_t=>!["walk","jump"].includes(_t.mode)||Math.abs(_t.x-lt)>(y.small?60:72))}function Xt(R,lt){R.mode=lt,R.since=_}function Y(R,lt,_t,St=o.bad){for(let ht=0;ht<_t;ht++)b.push({kind:"puff",x:R,z:St+m(-.3,.3),y:lt-3,vx:m(-1.3,1.3),vy:m(-.7,-.1),until:_+m(12,24)})}function bt(R){Xt(R,"flat"),R.y=0,R.vx=0,R.vy=0,R.bubble.classList.add("no"),R.half=R.bubble.offsetWidth/2,nt.remove(R.model.root),R.flat=nd(R.kind),nt.add(R.flat),Mt("out",R)}function Pt(R){Xt(R,"ghost"),R.ghost=id(R.kind),R.way=m(-.25,.45),R.mine&&window.sound("ghost",.4),nt.add(R.ghost.root),R.bubble.className="name gone",R.bubble.textContent="0.0.0.0",R.half=R.bubble.offsetWidth/2}function Ot(R){R.bubble.remove(),nt.remove(R.model.root),R.flat&&nt.remove(R.flat),R.ghost&&(nt.remove(R.ghost.root),R.ghost.free()),A=A.filter(lt=>lt!==R)}function Mt(R,{device:lt,kind:_t,name:St}){Z[R]++;let ht=i(`n-${R}`);ht.textContent=String(Z[R]).padStart(4,"0"),ht.parentElement.classList.remove("up"),requestAnimationFrame(()=>ht.parentElement.classList.add("up")),dispatchEvent(new CustomEvent("pico",{detail:{device:lt,kind:_t,name:St}}))}let zt=150,Re=150;function Gt(R){let lt=_-R.since;if(["walk","jump"].includes(R.mode)&&(R.z+=((R.bad?o.bad:o.good)-R.z)*(R.mode==="jump"?.05:.03)),R===D?.one)R.vx=v((D.x-R.x)*.3,-9,9),R.vy=v((D.y+18-R.y)*.3,-9,9),R.x+=R.vx,R.y=Math.min(0,R.y+R.vy);else if(R.mode==="jump")R.vy+=g,R.x+=R.vx,R.y+=R.vy,R.size=Math.max(R.size,v(.08+lt/36,0,1)),R.y>=0&&(R.y=0,R.size=1,Y(R.x,0,2,R.z),Xt(R,"walk"));else if(R.mode==="walk"){let _t=A.some(te=>te!==R&&te.mode==="walk"&&te.x>R.x&&te.x-R.x<(R.half+te.half)/y.scale+5),St=Q()?R.pace:_t?.25:.62,ht=R.bad?y.gate-62:9999,It=L.target===R&&L.mode==="wind";R.x+=R.x<ht&&!It?St*(y.small?.8:1):0,R.step+=St*.22,!R.bad&&R.x>y.gate?(Xt(R,"fly"),R.from=Yt.worldToLocal(new I(ne(R.x),0,R.z)).sub(Ih.getPoint(0)),Y(R.x,0,4,R.z)):!R.bad&&!R.passed&&R.x>L.x-34&&(R.passed=!0,R.bubble.classList.add("ok"),R.half=R.bubble.offsetWidth/2,L.greet=L.mode==="guard"?_+50:0)}else if(R.mode==="fly"){let _t=Math.min(1,lt/zt),St=Yt.localToWorld(Ih.getPoint(_t*_t*(1.6-.6*_t)).addScaledVector(R.from,Math.max(0,1-_t*5)));R.x=St.x*s+y.w/2,R.y=-St.y*s,R.z=St.z,R.size=1-.74*_t,_t>=1&&(Mt("in",R),U=_,Y(R.x,R.y-4,3,R.z+.2),Ot(R))}else R.mode==="flat"&&lt>26?Pt(R):R.mode==="ghost"&&(R.x+=Math.sin(lt*.055)*.5+R.way,R.y-=.3+Math.min(lt,70)*.014,lt>Re&&Ot(R))}function le(R,lt){let _t=R-L.x;return Math.abs(_t)<lt+.5?(L.x=R,!0):(L.dir=Math.sign(_t),L.x+=L.dir*lt,L.stride+=lt*.16,L.busy=_,!1)}function de(R){L.mode=R,L.at=_}function j(){let R=_-L.at,lt=Q()||P,_t=A.filter(St=>St.bad&&St.mode==="walk"&&St!==D?.one&&St.x>y.door+(y.small?16:30));if(L.vy+=.3,L.y=Math.min(0,L.y+L.vy),L.mode==="guard"){let St=_t.reduce((ht,It)=>!ht||It.x>ht.x?It:ht,null);if(St){let ht=L.x>=St.x?1:-1,It=Math.abs(Math.abs(L.x-St.x)-p)<13,te=St.x>y.gate-90;(It||le(Math.max(y.door+24,St.x+ht*(p+(lt?8:5))),lt?3:te?2:1.3))&&(L.dir=St.x<L.x?-1:1,It&&(L.target=St,de("wind")))}else le(y.post,1)&&(L.dir=-1)}else if(L.mode==="wind"&&R>(lt?7:17)){de("hit");let St=L.x+L.dir*p,ht=A.filter(It=>It.bad&&["walk","jump"].includes(It.mode)&&It.y>-30&&Math.abs(It.x-St)<(lt?30:22));if(ht.forEach(bt),ht.some(It=>It.mine)&&(window.sound("hammer",.45),window.sound("squash",.4)),Y(St,0,ht.length?6:3),ht.length){b.push({kind:d(["pop0","pop0","pop1","pop2"]),z:1,x:St+L.dir*26,y:-112,vx:0,vy:-.15,until:_+34});for(let It=0;It<5;It++)b.push({kind:"star",z:o.bad+.2,x:St,y:-14,vx:m(-1.6,1.6),vy:m(-2.4,-1),fall:!0,until:_+34})}}else L.mode==="hit"&&R>(lt?9:22)&&de("guard")}function dt(){for(_++;T.length&&T[0].at<=_;){let{device:R,share:lt}=T.shift();A.length<(y.small?16:34)&&pt(R,lt,!0)}if(!P&&_>=x){let R=["tv","pc","phone"][C%3];Q()||Ct(R)?(pt(R),C++,x=_+(Q()?m(40,80):m(85,135))):x=_+8}[...A].forEach(Gt),j(),b=b.filter(R=>R.until>_||nt.remove(R.model)===null),E(),b.forEach(R=>{R.x+=R.vx,R.y+=R.vy,R.vy+=R.fall?.14:0}),P&&!T.length&&!A.length&&!b.length&&L.mode==="guard"&&L.x===y.post&&_>z&&(P=!1,w=0,Jt())}let nt=new pi;nt.fog=new Ur("#cdeafc",23,62);let wt=Gl(e),ct=Ud(nt),Yt=ct.internet.root,Ft=sd(),re=td();nt.add(re.root),nt.add(new is("#eaf4ff","#d9b48f",1.5));let ie=new yi("#fff0d4",2.3);ie.position.set(7,13,12),ie.castShadow=!0,Object.assign(ie.shadow.camera,{top:9,bottom:-9,near:4,far:40}),ie.shadow.normalBias=.04,ie.shadow.radius=3,nt.add(ie);let ye=new yi("#9fcfff",.7);ye.position.set(-9,6,-8),nt.add(ye);let N=new rs("#ffbe70",9,6.5,1.6),Be=new rs("#c45cff",5,3.6,1.6),he=new rs("#ffb84f",4,3.6,1.7);nt.add(N,Be,he);let ne=R=>(R-y.w/2)/s,ot={x:0,y:0,toX:0,toY:0};function Oe(R){let{shadow:lt}=ie,_t=Math.min(15,Math.ceil(R+4));lt.camera.right!==_t&&(Object.assign(lt.camera,{left:-_t,right:_t}),lt.camera.updateProjectionMatrix(),lt.mapSize.set(Math.round(2048*_t/15),2048),lt.dispose(),lt.map=null)}function Ht(){let{width:R,tall:lt,scale:_t,room:St,small:ht,door:It}=y,{camera:te}=wt;te.fov=ga.radToDeg(2*Math.atan(lt/(2*_t*s*r))),te.aspect=R/lt;let Me=wt.resize(R,lt,_t*s)*_t*s;Oe(R/_t/s/2),ct.house.root.position.x=ne(St),N.position.set(ne(St)+3.5,2.05,-.4),Be.position.set(ne(St)+1.78,1.5,-1.7),Yt.scale.setScalar(ht?.8:1),Yt.position.set(ne(y.gate),0,Ph.z),Yt.rotation.y=-Math.atan2(ne(y.gate),r)*.8,Yt.updateMatrixWorld(),he.position.set(ne(y.gate)-1.4,1.3,.5),ct.arrow.root.position.set(ne(y.gate)-(ht?1.75:2.5),0,-1.5),ct.arrow.root.scale.setScalar(ht?.7:1),ct.internet.fit(Me*(ht?.8:1)),ct.arrow.fit(Me*(ht?.7:1));let ge=(y.gate-It)/s-1.5,$t=(e.getBoundingClientRect().bottom-48-t.parentElement.querySelector(".pitch").getBoundingClientRect().bottom)/_t/s;ct.castle.root.scale.setScalar(v(Math.min(ge/4.9,($t-.8)/4.05),.62,1.2)),ct.castle.root.position.set(ne(It)+ge/2+.15,0,-2.85),ct.castle.root.rotation.y=-.08,ct.post.position.set(ne(St)+Vl.width+1.05,0,-1.95)}let Wt={right:.8,held:2.1,left:.5,wideR:.2,wideL:.2,lean:0,turn:0,swing:0,bob:0,tilt:0,squash:0,visor:1};function E(){let R=_-L.at,lt=L.busy>=_-1,_t=L.stride*Math.PI/4,St=Q()?.55:.28,ht={right:.75,held:2.35,left:.62,wideR:.62,wideL:.3,lean:0,turn:L.dir*.42,swing:0,bob:Math.sin(_*.06)*.012,tilt:.42,squash:Math.sin(_*.06)*.008,visor:1},It=_%190<7?"shut":"open",te="smile";lt&&(ht.swing=Math.sin(_t)*.72,ht.bob=Math.abs(Math.cos(_t))*.07,ht.left=.6-Math.sin(_t)*.3,ht.lean=.08,ht.turn=L.dir*1.05),L.mode==="wind"?(Object.assign(ht,Sh.wind,{turn:L.dir*1.05}),te="shout"):L.mode==="hit"?(Object.assign(ht,Sh.hit,{turn:L.dir*1.22,squash:R<5?-.07:0}),It="shut",te="shout"):L.greet>_&&Object.assign(ht,{left:1.7,wideL:.6,visor:1.25}),L.y<0&&(Object.assign(ht,{left:2.3,wideL:.7,squash:.08,visor:.35}),It="shut",te="shout");let Me=L.mode==="hit"?.62:St;Object.keys(Wt).forEach(ge=>{Wt[ge]+=(ht[ge]-Wt[ge])*(["right","held","lean"].includes(ge)?Me:ge==="visor"?ht.visor?.12:.6:St)}),Wt.swing=ht.swing,Object.entries(re.looks).forEach(([ge,$t])=>{$t.visible=ge===It||ge===te})}function M(){re.root.position.set(ne(L.x),-L.y/s,-.15),re.pose(Wt,L.dir,_)}function k(R,lt){let _t=Math.exp(-lt*.12)*Math.cos(lt*.7),St=R.mode==="ghost"?v(1-lt/26,0,1):1;R.flat.position.set(ne(R.x0??R.x),0,o.bad),R.flat.scale.set(Math.max(.001,St*(1+_t*.35)),Math.max(.001,St*(1-_t*.6)),Math.max(.001,St*(1+_t*.35))),R.flat.visible=St>0}function rt(R){let{model:lt,mode:_t}=R,St=_-R.since;if(_t==="flat"){R.x0=R.x,k(R,St);return}if(_t==="ghost"){k(R,St);let $t=v(St/22,.05,1)+St*.0016,{root:Xe}=R.ghost;Xe.position.set(ne(R.x),-R.y/s+.1,.35).lerp(wt.camera.position,.2);let Xn=Math.max(0,1-(_-(R.boo??-99))/40);Xe.scale.set($t,$t*(1+Math.sin(St*.11)*.05),$t).multiplyScalar(.8*(1+Math.sin(Xn*Math.PI)*.35)),Xe.rotation.set(0,Math.sin(St*.04)*.35,Math.sin(St*.055+1.5)*-.14),R.ghost.show(St,v(St/10,0,1)*v((Re-St)/80,0,1)*.95);return}let{root:ht,body:It}=lt,te=_t==="walk",Me=_t==="fly";ht.position.set(ne(R.x),-R.y/s,R.z),R.turn+=((te?.8:Me?St<24?2.7:.25+Math.sin(St*.08)*.7:.25)-R.turn)*.12,ht.rotation.set(0,R.turn,Me?Math.sin(St*.08)*.18:0);let ge=_t==="jump"?1+v(-R.vy*.05,-.12,.16):1;ht.scale.set(1+(1-ge)*.42,ge,1+(1-ge)*.42).multiplyScalar(R.size),It.position.y=.2+(te?Math.abs(Math.sin(R.step))*.07:0),It.rotation.z=te?Math.sin(R.step)*.07:0,lt.left.rotation.x=te?Math.sin(R.step)*.85:Me?.5:0,lt.right.rotation.x=te?-Math.sin(R.step)*.85:Me?.3:0,lt.wings.forEach(($t,Xe)=>{let Xn=Xe?1:-1;$t.visible=Me,$t.scale.setScalar(v(St/14,.05,1)),$t.rotation.set(0,0,Xn*Math.sin(St*.55)*.6)})}let $=new I;function ft(R,lt,_t){return $.set(R,lt,_t).project(wt.camera),{x:($.x+1)/2*y.width,y:(1-$.y)/2*y.tall}}function mt(R){let lt=Math.abs(R.x-L.x)<34&&R.mode==="walk",_t=_-R.since,St=R.mode==="ghost",ht=St?1.12:R.mode==="flat"?1.7:1.18*R.size,It=ft(ne(R.x),-R.y/s+ht,St?.35:R.z),te=v(It.x-R.half,4,y.width-R.half*2-4),Me=St?v(_t/10,0,1)*v((Re-_t)/60,0,1):R.mode==="fly"?v(1-(_t-26)/20,0,1):lt||R.size<.4?0:1,ge=`translate(${Math.round(te)}px, ${Math.round(It.y-32)}px)`,$t=`${Math.round(It.x-te)}px`;(R.look!==ge||R.shown!==Me)&&(Object.assign(R.bubble.style,{transform:ge,opacity:Me}),Object.assign(R,{look:ge,shown:Me})),R.tip!==$t&&(R.bubble.style.setProperty("--tip",$t),R.tip=$t)}function K(){let{camera:R}=wt,{width:lt,tall:_t,scale:St,floor:ht}=y;ot.x+=(ot.toX-ot.x)*.06,ot.y+=(ot.toY-ot.y)*.06;let It=a+ot.y*.07,te=ot.x*.085;R.position.set(Math.sin(te)*Math.cos(It)*r,Math.sin(It)*r,Math.cos(te)*Math.cos(It)*r),R.lookAt(0,0,0),R.setViewOffset(lt,_t,0,_t/2-ht*St,lt,_t),R.updateMatrixWorld()}function J(){K(),M(),A.forEach(rt),A.forEach(mt);for(let $t of b){$t.model||($t.model=Ft[$t.kind].clone(),$t.born=_,nt.add($t.model));let Xe=$t.kind.startsWith("pop"),Xn=Xe?.75*Math.min(1,.4+(_-$t.born)*.15):Math.min(1,($t.until-_)/10);$t.model.position.set(ne($t.x),-$t.y/s,$t.z),Xe&&$t.model.position.lerp(wt.camera.position,.25),$t.model.scale.set(Xn*(Xe?1.7:1),Xn*(Xe?1.06:1),Xn),$t.model.rotation.set(0,0,$t.kind==="star"?_*.1:0)}let{house:R,internet:lt,arrow:_t,castle:St,outside:ht}=ct,It=A.some($t=>$t.mode==="fly"),te=_-U,Me=Math.exp(-te*.06)*Math.sin(te*.35)*.06;R.show(_),lt.show(_,It,Me),lt.board.position.y=3.04+Me,_t.show(_,It),St.flags.forEach(($t,Xe)=>{$t.rotation.y=Math.sin(_*.05+Xe)*.35}),ht.show(_),wt.draw(nt);let ge=i("says");if(ge.classList.toggle("on",_<z),_<z){let $t=ft(ne(L.x),3.2-L.y/s,0);ge.style.transform=`translate(${v($t.x-H/2,6,y.width-H-6)}px, ${$t.y-44}px)`}}let ut=matchMedia("(prefers-reduced-motion: reduce)"),Et=ut.matches,P=!1,q=!1,it=!0,at=0,gt=0,xt=0,kt=1e3/60;function st(R){let lt=R-gt;xt=Math.min(xt+(Math.abs(lt-kt)<2?kt:lt),kt*3),gt=R;let _t=_;for(;at&&xt>=kt;)xt-=kt,dt();_!==_t&&J(),Tt(R),at&&(at=requestAnimationFrame(st))}let Zt={start:0,frames:0},Nt=!0;function Tt(R){if(R-Zt.start>2500){let lt=Zt.start&&R-Zt.start<4e3;lt&&Zt.frames<100&&Nt?(Nt=wt.ease(),X()):lt&&Zt.frames<30&&!P&&!q&&(Et=!0,Jt()),Zt.start=R,Zt.frames=0}Zt.frames++}function Jt(){let R=!Et||P,lt=R&&it&&!document.hidden;lt&&!at?(gt=performance.now(),at=requestAnimationFrame(st)):!lt&&at&&(cancelAnimationFrame(at),at=0),document.documentElement.classList.toggle("halt",Et),i("rest").classList.toggle("off",!R);let _t=R?"Pause the animation":"Play the animation";i("rest").setAttribute("aria-label",_t),i("rest").title=_t}function ze(R){i("says").textContent=R,H=i("says").offsetWidth,z=_+150}function Mn(){document.querySelectorAll("[data-wave]").forEach(ht=>ht.addEventListener("click",()=>{P=Et,w=_+480;let It=y.small?9:18;T.push(...Array.from({length:It},(te,Me)=>({at:_+Me*9,device:ht.dataset.wave,share:.86}))),Jt(),t.scrollIntoView({block:"nearest"})})),i("rest").addEventListener("click",()=>{Et=!Et||P,q=!0,P=!1,Jt()}),i("poke").addEventListener("click",()=>{P=Et,L.vy=-4,L.y=-.1,ze(d(f)),window.sound("voice"),Jt()});let R=new ra,lt=new Tn(new I(0,0,1),0),_t=ht=>{let It=e.getBoundingClientRect(),te=new et((ht.clientX-It.left)/It.width*2-1,1-(ht.clientY-It.top)/It.height*2);R.setFromCamera(te,wt.camera);let Me=R.ray.intersectPlane(lt,new I);return{x:Me.x*s+y.w/2,y:-Me.y*s}};addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!ut.matches&&(ot.toX=ht.clientX/innerWidth*2-1,ot.toY=ht.clientY/innerHeight*2-1)}),t.addEventListener("pointerdown",ht=>{let It=_t(ht),te=$t=>[...A].reverse().find(Xe=>$t.includes(Xe.mode)&&Math.abs(Xe.x-It.x)<20&&It.y<Xe.y+2&&It.y>Xe.y-46),Me=te(["ghost"]),ge=Me?null:te(["walk","jump"]);ge&&(ge.mine=!0,window.sound("voice",1,ge.kind)),Me?(Me.boo=_,window.sound("ghost")):ge&&ht.pointerType==="mouse"?(ht.preventDefault(),D={one:ge,id:ht.pointerId,...It}):ge?(ge.vy=-3.5,Xt(ge,"jump")):Math.abs(It.x-L.x)<22&&It.y>-115&&i("poke").click()});let St=ht=>{if(D&&(ht.type==="blur"||D.id===ht.pointerId)){let{one:It}=D;D=null,Xt(It,"jump")}};addEventListener("pointermove",ht=>{D?.id===ht.pointerId&&Object.assign(D,_t(ht))}),["pointerup","pointercancel","blur"].forEach(ht=>addEventListener(ht,St)),new IntersectionObserver(([ht])=>{it=ht.isIntersecting,Jt()}).observe(t),document.addEventListener("visibilitychange",Jt),ut.addEventListener("change",()=>{Et||=ut.matches,P=!1,Jt()}),addEventListener("resize",()=>{y.width!==t.clientWidth&&([...A].forEach(Ot),de("guard")),X(),J()})}Promise.all(["Dela","DM Mono"].map(R=>document.fonts.load(`40px "${R}"`))).then(()=>{document.documentElement.classList.add("playable"),X(),ze("I'm Pico. I'm on duty."),Mn(),zd(),E(),J(),Jt()})})()});Promise.all(["Dela","DM Mono"].map(i=>document.fonts.load(`40px "${i}"`))).then(()=>Promise.resolve().then(()=>(Vd(),sy)));})();
