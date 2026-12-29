(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();function X1(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var Lh={exports:{}},ct={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function W1(){if(k_)return ct;k_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),d=Symbol.for("react.context"),p=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,E={};function O(D,K,pe){this.props=D,this.context=K,this.refs=E,this.updater=pe||U}O.prototype.isReactComponent={},O.prototype.setState=function(D,K){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,K,"setState")},O.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function F(){}F.prototype=O.prototype;function C(D,K,pe){this.props=D,this.context=K,this.refs=E,this.updater=pe||U}var I=C.prototype=new F;I.constructor=C,y(I,O.prototype),I.isPureReactComponent=!0;var L=Array.isArray;function _(){}var T={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function P(D,K,pe){var ye=pe.ref;return{$$typeof:o,type:D,key:K,ref:ye!==void 0?ye:null,props:pe}}function Z(D,K){return P(D.type,K,D.props)}function W(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function V(D){var K={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(pe){return K[pe]})}var j=/\/+/g;function ee(D,K){return typeof D=="object"&&D!==null&&D.key!=null?V(""+D.key):K.toString(36)}function X(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(_,_):(D.status="pending",D.then(function(K){D.status==="pending"&&(D.status="fulfilled",D.value=K)},function(K){D.status==="pending"&&(D.status="rejected",D.reason=K)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function k(D,K,pe,ye,ve){var Le=typeof D;(Le==="undefined"||Le==="boolean")&&(D=null);var $e=!1;if(D===null)$e=!0;else switch(Le){case"bigint":case"string":case"number":$e=!0;break;case"object":switch(D.$$typeof){case o:case t:$e=!0;break;case g:return $e=D._init,k($e(D._payload),K,pe,ye,ve)}}if($e)return ve=ve(D),$e=ye===""?"."+ee(D,0):ye,L(ve)?(pe="",$e!=null&&(pe=$e.replace(j,"$&/")+"/"),k(ve,K,pe,"",function(mt){return mt})):ve!=null&&(W(ve)&&(ve=Z(ve,pe+(ve.key==null||D&&D.key===ve.key?"":(""+ve.key).replace(j,"$&/")+"/")+$e)),K.push(ve)),1;$e=0;var Me=ye===""?".":ye+":";if(L(D))for(var we=0;we<D.length;we++)ye=D[we],Le=Me+ee(ye,we),$e+=k(ye,K,pe,Le,ve);else if(we=b(D),typeof we=="function")for(D=we.call(D),we=0;!(ye=D.next()).done;)ye=ye.value,Le=Me+ee(ye,we++),$e+=k(ye,K,pe,Le,ve);else if(Le==="object"){if(typeof D.then=="function")return k(X(D),K,pe,ye,ve);throw K=String(D),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return $e}function ne(D,K,pe){if(D==null)return D;var ye=[],ve=0;return k(D,ye,"","",function(Le){return K.call(pe,Le,ve++)}),ye}function ie(D){if(D._status===-1){var K=D._result,pe=K();pe.then(function(ye){(D._status===0||D._status===-1)&&(D._status=1,D._result=ye,pe.status===void 0&&(pe.status="fulfilled",pe.value=ye))},function(ye){(D._status===0||D._status===-1)&&(D._status=2,D._result=ye,pe.status===void 0&&(pe.status="rejected",pe.reason=ye))}),D._status===-1&&(D._status=0,D._result=pe)}if(D._status===1)return D._result.default;throw D._result}var de=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Ae(D){var K=T.T,pe={};pe.types=K!==null?K.types:null,T.T=pe;try{var ye=D(),ve=T.S;ve!==null&&ve(pe,ye),typeof ye=="object"&&ye!==null&&typeof ye.then=="function"&&ye.then(_,de)}catch(Le){de(Le)}finally{K!==null&&pe.types!==null&&(K.types=pe.types),T.T=K}}function Pe(D){var K=T.T;if(K!==null){var pe=K.types;pe===null?K.types=[D]:pe.indexOf(D)===-1&&pe.push(D)}else Ae(Pe.bind(null,D))}var Ge={map:ne,forEach:function(D,K,pe){ne(D,function(){K.apply(this,arguments)},pe)},count:function(D){var K=0;return ne(D,function(){K++}),K},toArray:function(D){return ne(D,function(K){return K})||[]},only:function(D){if(!W(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return ct.Activity=v,ct.Children=Ge,ct.Component=O,ct.Fragment=i,ct.Profiler=l,ct.PureComponent=C,ct.StrictMode=r,ct.Suspense=h,ct.ViewTransition=S,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,ct.__COMPILER_RUNTIME={__proto__:null,c:function(D){return T.H.useMemoCache(D)}},ct.addTransitionType=Pe,ct.cache=function(D){return function(){return D.apply(null,arguments)}},ct.cacheSignal=function(){return null},ct.cloneElement=function(D,K,pe){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ye=y({},D.props),ve=D.key;if(K!=null)for(Le in K.key!==void 0&&(ve=""+K.key),K)!G.call(K,Le)||Le==="key"||Le==="__self"||Le==="__source"||Le==="ref"&&K.ref===void 0||(ye[Le]=K[Le]);var Le=arguments.length-2;if(Le===1)ye.children=pe;else if(1<Le){for(var $e=Array(Le),Me=0;Me<Le;Me++)$e[Me]=arguments[Me+2];ye.children=$e}return P(D.type,ve,ye)},ct.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:c,_context:D},D},ct.createElement=function(D,K,pe){var ye,ve={},Le=null;if(K!=null)for(ye in K.key!==void 0&&(Le=""+K.key),K)G.call(K,ye)&&ye!=="key"&&ye!=="__self"&&ye!=="__source"&&(ve[ye]=K[ye]);var $e=arguments.length-2;if($e===1)ve.children=pe;else if(1<$e){for(var Me=Array($e),we=0;we<$e;we++)Me[we]=arguments[we+2];ve.children=Me}if(D&&D.defaultProps)for(ye in $e=D.defaultProps,$e)ve[ye]===void 0&&(ve[ye]=$e[ye]);return P(D,Le,ve)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(D){return{$$typeof:p,render:D}},ct.isValidElement=W,ct.lazy=function(D){return{$$typeof:g,_payload:{_status:-1,_result:D},_init:ie}},ct.memo=function(D,K){return{$$typeof:m,type:D,compare:K===void 0?null:K}},ct.startTransition=Ae,ct.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},ct.use=function(D){return T.H.use(D)},ct.useActionState=function(D,K,pe){return T.H.useActionState(D,K,pe)},ct.useCallback=function(D,K){return T.H.useCallback(D,K)},ct.useContext=function(D){return T.H.useContext(D)},ct.useDebugValue=function(){},ct.useDeferredValue=function(D,K){return T.H.useDeferredValue(D,K)},ct.useEffect=function(D,K){return T.H.useEffect(D,K)},ct.useEffectEvent=function(D){return T.H.useEffectEvent(D)},ct.useId=function(){return T.H.useId()},ct.useImperativeHandle=function(D,K,pe){return T.H.useImperativeHandle(D,K,pe)},ct.useInsertionEffect=function(D,K){return T.H.useInsertionEffect(D,K)},ct.useLayoutEffect=function(D,K){return T.H.useLayoutEffect(D,K)},ct.useMemo=function(D,K){return T.H.useMemo(D,K)},ct.useOptimistic=function(D,K){return T.H.useOptimistic(D,K)},ct.useReducer=function(D,K,pe){return T.H.useReducer(D,K,pe)},ct.useRef=function(D){return T.H.useRef(D)},ct.useState=function(D){return T.H.useState(D)},ct.useSyncExternalStore=function(D,K,pe){return T.H.useSyncExternalStore(D,K,pe)},ct.useTransition=function(){return T.H.useTransition()},ct.version="19.3.1",ct}var X_;function mm(){return X_||(X_=1,Lh.exports=W1()),Lh.exports}var rt=mm();const N=X1(rt);var qn=Uint8Array,xi=Uint16Array,gm=Int32Array,vm=new qn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_m=new qn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),W_=new qn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mx=function(o,t){for(var i=new xi(31),r=0;r<31;++r)i[r]=t+=1<<o[r-1];for(var l=new gm(i[30]),r=1;r<30;++r)for(var c=i[r];c<i[r+1];++c)l[c]=c-i[r]<<5|r;return{b:i,r:l}},gx=mx(vm,2),q1=gx.b,vp=gx.r;q1[28]=258,vp[258]=28;var Y1=mx(_m,0),q_=Y1.r,_p=new xi(32768);for(var rn=0;rn<32768;++rn){var Sr=(rn&43690)>>1|(rn&21845)<<1;Sr=(Sr&52428)>>2|(Sr&13107)<<2,Sr=(Sr&61680)>>4|(Sr&3855)<<4,_p[rn]=((Sr&65280)>>8|(Sr&255)<<8)>>1}var Il=(function(o,t,i){for(var r=o.length,l=0,c=new xi(t);l<r;++l)o[l]&&++c[o[l]-1];var d=new xi(t);for(l=1;l<t;++l)d[l]=d[l-1]+c[l-1]<<1;var p;if(i){p=new xi(1<<t);var h=15-t;for(l=0;l<r;++l)if(o[l])for(var m=l<<4|o[l],g=t-o[l],v=d[o[l]-1]++<<g,S=v|(1<<g)-1;v<=S;++v)p[_p[v]>>h]=m}else for(p=new xi(r),l=0;l<r;++l)o[l]&&(p[l]=_p[d[o[l]-1]++]>>15-o[l]);return p}),ss=new qn(288);for(var rn=0;rn<144;++rn)ss[rn]=8;for(var rn=144;rn<256;++rn)ss[rn]=9;for(var rn=256;rn<280;++rn)ss[rn]=7;for(var rn=280;rn<288;++rn)ss[rn]=8;var Zc=new qn(32);for(var rn=0;rn<32;++rn)Zc[rn]=5;var Z1=Il(ss,9,0),K1=Il(Zc,5,0),vx=function(o){return(o+7)/8|0},_x=function(o,t,i){return(i==null||i>o.length)&&(i=o.length),new qn(o.subarray(t,i))},Q1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],yo=function(o,t,i){var r=new Error(t||Q1[o]);if(r.code=o,Error.captureStackTrace&&Error.captureStackTrace(r,yo),!i)throw r;return r},Da=function(o,t,i){i<<=t&7;var r=t/8|0;o[r]|=i,o[r+1]|=i>>8},bl=function(o,t,i){i<<=t&7;var r=t/8|0;o[r]|=i,o[r+1]|=i>>8,o[r+2]|=i>>16},Oh=function(o,t){for(var i=[],r=0;r<o.length;++r)o[r]&&i.push({s:r,f:o[r]});var l=i.length,c=i.slice();if(l<=1){var d=l&&i[0].s,p=new qn(d+1);return p[d]=1,{t:p,l:1}}i.sort(function(L,_){return L.f-_.f}),i.push({s:-1,f:25001});var h=i[0],m=i[1],g=0,v=1,S=2;for(i[0]={s:-1,f:h.f+m.f,l:h,r:m};v!=l-1;)h=i[i[g].f<i[S].f?g++:S++],m=i[g!=v&&i[g].f<i[S].f?g++:S++],i[v++]={s:-1,f:h.f+m.f,l:h,r:m};for(var M=c[0].s,r=1;r<l;++r)c[r].s>M&&(M=c[r].s);var b=new xi(M+1),U=Sp(i[v-1],b,0);if(U>t){var r=0,y=0,E=U-t,O=1<<E;for(c.sort(function(_,T){return b[T.s]-b[_.s]||_.f-T.f});r<l;++r){var F=c[r].s;if(b[F]>t)y+=O-(1<<U-b[F]),b[F]=t;else break}for(y>>=E;y>0;){var C=c[r].s;b[C]<t?y-=1<<t-b[C]++-1:++r}for(;r>=0&&y;--r){var I=c[r].s;b[I]==t&&(--b[I],++y)}U=t}return{t:new qn(b),l:U}},Sp=function(o,t,i){return o.s==-1?Math.max(Sp(o.l,t,i+1),Sp(o.r,t,i+1)):t[o.s]=i},Y_=function(o){for(var t=o.length;t&&!o[--t];);for(var i=new xi(++t),r=0,l=o[0],c=1,d=function(h){i[r++]=h},p=1;p<=t;++p)if(o[p]==l&&p!=t)++c;else{if(!l&&c>2){for(;c>138;c-=138)d(32754);c>2&&(d(c>10?c-11<<5|28690:c-3<<5|12305),c=0)}else if(c>3){for(d(l),--c;c>6;c-=6)d(8304);c>2&&(d(c-3<<5|8208),c=0)}for(;c--;)d(l);c=1,l=o[p]}return{c:i.subarray(0,r),n:t}},Tl=function(o,t){for(var i=0,r=0;r<t.length;++r)i+=o[r]*t[r];return i},Sx=function(o,t,i){var r=i.length,l=vx(t+2);o[l]=r,o[l+1]=r>>8,o[l+2]=o[l]^255,o[l+3]=o[l+1]^255;for(var c=0;c<r;++c)o[l+c+4]=i[c];return(l+4+r)*8},Z_=function(o,t,i,r,l,c,d,p,h,m,g){Da(t,g++,i),++l[256];for(var v=Oh(l,15),S=v.t,M=v.l,b=Oh(c,15),U=b.t,y=b.l,E=Y_(S),O=E.c,F=E.n,C=Y_(U),I=C.c,L=C.n,_=new xi(19),T=0;T<O.length;++T)++_[O[T]&31];for(var T=0;T<I.length;++T)++_[I[T]&31];for(var G=Oh(_,7),P=G.t,Z=G.l,W=19;W>4&&!P[W_[W-1]];--W);var V=m+5<<3,j=Tl(l,ss)+Tl(c,Zc)+d,ee=Tl(l,S)+Tl(c,U)+d+14+3*W+Tl(_,P)+2*_[16]+3*_[17]+7*_[18];if(h>=0&&V<=j&&V<=ee)return Sx(t,g,o.subarray(h,h+m));var X,k,ne,ie;if(Da(t,g,1+(ee<j)),g+=2,ee<j){X=Il(S,M,0),k=S,ne=Il(U,y,0),ie=U;var de=Il(P,Z,0);Da(t,g,F-257),Da(t,g+5,L-1),Da(t,g+10,W-4),g+=14;for(var T=0;T<W;++T)Da(t,g+3*T,P[W_[T]]);g+=3*W;for(var Ae=[O,I],Pe=0;Pe<2;++Pe)for(var Ge=Ae[Pe],T=0;T<Ge.length;++T){var D=Ge[T]&31;Da(t,g,de[D]),g+=P[D],D>15&&(Da(t,g,Ge[T]>>5&127),g+=Ge[T]>>12)}}else X=Z1,k=ss,ne=K1,ie=Zc;for(var T=0;T<p;++T){var K=r[T];if(K>255){var D=K>>18&31;bl(t,g,X[D+257]),g+=k[D+257],D>7&&(Da(t,g,K>>23&31),g+=vm[D]);var pe=K&31;bl(t,g,ne[pe]),g+=ie[pe],pe>3&&(bl(t,g,K>>5&8191),g+=_m[pe])}else bl(t,g,X[K]),g+=k[K]}return bl(t,g,X[256]),g+k[256]},J1=new gm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),j1=new qn(0),$1=function(o,t,i,r,l,c){var d=c.z==null?o.length:c.z,p=new qn(r+d+5*(1+Math.ceil(d/7e3))+l),h=p.subarray(r,p.length-l),m=c.l,g=(c.r||0)&7,v=c.w||0;if(t){g&&(h[0]=c.r>>3);for(var S=J1[t-1],M=S>>13,b=S&8191,U=(1<<i)-1,y=c.p||new xi(32768),E=c.h||new xi(U+1),O=Math.ceil(i/3),F=2*O,C=function(Ft){return(o[Ft]^o[Ft+1]<<O^o[Ft+2]<<F)&U},I=new gm(25e3),L=new xi(288),_=new xi(32),T=0,G=0,P=c.i||0,Z=0,W=v;P+2<d;++P){var V=C(P),j=P&32767,ee=E[V];if(y[j]=ee,E[V]=j,v<=P){var X=d-P;if((T>7e3||Z>24576)&&(X>423||!m)){g=Z_(o,h,0,I,L,_,G,Z,W,P-W,g),Z=T=G=0,W=P;for(var k=0;k<286;++k)L[k]=0;for(var k=0;k<30;++k)_[k]=0}var ne=2,ie=0,de=b,Ae=j-ee&32767;if(X>2&&V==C(P-Ae))for(var Pe=Math.min(M,X)-1,Ge=Math.min(32767,P),D=Math.min(258,X);Ae<=Ge&&--de&&j!=ee;){if(o[P+ne]==o[P+ne-Ae]){for(var K=0;K<D&&o[P+K]==o[P+K-Ae];++K);if(K>ne){if(ne=K,ie=Ae,K>Pe)break;for(var pe=Math.min(Ae,K-2),ye=0,k=0;k<pe;++k){var ve=P-Ae+k&32767,Le=y[ve],$e=ve-Le&32767;$e>ye&&(ye=$e,ee=ve)}}}j=ee,ee=y[j],Ae+=j-ee&32767}if(ie){I[Z++]=268435456|vp[ne]<<18|q_[ie];var Me=vp[ne]&31,we=q_[ie]&31;G+=vm[Me]+_m[we],++L[257+Me],++_[we],v=P+ne,++T}else I[Z++]=o[P],++L[o[P]]}}for(P=Math.max(P,v);P<d;++P)I[Z++]=o[P],++L[o[P]];g=Z_(o,h,m,I,L,_,G,Z,W,P-W,g),m||(c.r=g&7|h[g/8|0]<<3,g-=7,c.h=E,c.p=y,c.i=P)}else{for(var mt=Math.max(d,v+m),P=v;P<mt;P+=65535){var ut=P+65535;ut>=d&&(h[g/8|0]=m,ut=d),g=Sx(h,g+1,o.subarray(P,ut))}c.i=d}return _x(p,0,r+vx(g)+l)},eb=(function(){for(var o=new Int32Array(256),t=0;t<256;++t){for(var i=t,r=9;--r;)i=(i&1&&-306674912)^i>>>1;o[t]=i}return o})(),tb=function(){var o=-1;return{p:function(t){for(var i=o,r=0;r<t.length;++r)i=eb[i&255^t[r]]^i>>>8;o=i},d:function(){return~o}}},nb=function(o,t,i,r,l){if(!l&&(l={l:1},t.dictionary)){var c=t.dictionary.subarray(-32768),d=new qn(c.length+o.length);d.set(c),d.set(o,c.length),o=d,l.w=c.length}return $1(o,t.level==null?6:t.level,t.mem==null?l.l?Math.ceil(Math.max(8,Math.min(13,Math.log(o.length)))*1.5):20:12+t.mem,i,r,l)},Sm=function(o,t){var i={};for(var r in o)i[r]=o[r];for(var r in t)i[r]=t[r];return i},bn=function(o,t,i){for(;i;++t)o[t]=i,i>>>=8},Tr=function(o,t,i){for(;i;++t)i-=o[t]=i%256,i/=256};function ib(o,t){return nb(o,t||{},0,0)}var xx=function(o,t,i,r){for(var l in o){var c=o[l],d=t+l,p=r;Array.isArray(c)&&(p=Sm(r,c[1]),c=c[0]),ArrayBuffer.isView(c)?i[d]=[c,p]:(i[d+="/"]=[new qn(0),p],xx(c,d,i,r))}},K_=typeof TextEncoder<"u"&&new TextEncoder,ab=typeof TextDecoder<"u"&&new TextDecoder,rb=0;try{ab.decode(j1,{stream:!0}),rb=1}catch{}function xp(o,t){var i;if(K_)return K_.encode(o);for(var r=o.length,l=new qn(o.length+(o.length>>1)),c=0,d=function(m){l[c++]=m},i=0;i<r;++i){if(c+5>l.length){var p=new qn(c+8+(r-i<<1));p.set(l),l=p}var h=o.charCodeAt(i);h<128||t?d(h):h<2048?(d(192|h>>6),d(128|h&63)):h>55295&&h<57344?(h=65536+((h&1023)<<10)|o.charCodeAt(++i)&1023,d(240|h>>18),d(128|h>>12&63),d(128|h>>6&63),d(128|h&63)):(d(224|h>>12),d(128|h>>6&63),d(128|h&63))}return _x(l,0,c)}var yx=function(o){var t=0;if(o)for(var i in o){var r=o[i].length;t+=r+4}return t>65535&&yo(9),t},yp=function(o,t,i){return Math.max(o,t,i)>4294967295?i<0?20:28:0},Q_=function(o,t,i,r,l,c,d,p){var h=r.length,m=p&&p.length,g=i.extra,v=i.size;g&&g[1]&&yo(9),bn(o,t,d>=0?33639248:67324752),t+=4,d>=0&&(o[t++]=20,o[t++]=i.os),o[t]=20,t+=2,o[t++]=i.flag<<1|(c<0&&8),o[t++]=l&&8,o[t++]=i.compression,o[t++]=i.compression>>8;var S=new Date(i.mtime==null?Date.now():i.mtime),M=S.getFullYear()-1980;if((M<0||M>119)&&yo(10),bn(o,t,M<<25|S.getMonth()+1<<21|S.getDate()<<16|S.getHours()<<11|S.getMinutes()<<5|S.getSeconds()>>1),t+=4,c>=0){var b=yp(v,c,d);if(b){var U=new qn(b-4);g=Sm(g||{},{1:U}),Tr(U,0,v),Tr(U,8,c),d>=0&&(Tr(U,16,d),d=4294967295),v=c=4294967295}bn(o,t,i.crc),bn(o,t+4,c),bn(o,t+8,v)}bn(o,t+12,h),bn(o,t+14,yx(g)),t+=16,d>=0&&(bn(o,t,m),bn(o,t+6,i.attrs),bn(o,t+10,d),t+=14),o.set(r,t),t+=h;for(var y in g){var E=g[y],O=E.length;bn(o,t,+y),bn(o,t+2,O),o.set(E,t+4),t+=4+O}return m&&(o.set(p,t),t+=m),t},sb=function(o,t){return o>65535||t>4294967295?98:22},ob=function(o,t,i,r,l,c){(r>65535||c>4294967295)&&(bn(o,t,101075792),o[t+4]=44,o[t+12]=o[t+14]=45,Tr(o,t+24,r),Tr(o,t+32,r),Tr(o,t+40,l),Tr(o,t+48,c),bn(o,t+56,117853008),Tr(o,t+64,t+i),o[t+72]=1,r=65535,l=c=4294967295,t+=76),bn(o,t,101010256),bn(o,t+8,r),bn(o,t+10,r),bn(o,t+12,l),bn(o,t+16,c)};function lb(o,t){t||(t={});var i=Object.create(null),r=[];xx(o,"",i,t);var l=0,c=0;for(var d in i){var p=i[d],h=p[0],m=p[1],g=m.level==0?0:8,v=xp(d),S=v.length,M=m.comment,b=M&&xp(M),U=b?b.length:0,y=yx(m.extra);S>65535&&yo(11),U>65535&&yo(15);var E=g?ib(h,m):h,O=E.length,F=tb();F.p(h),r.push(Sm(m,{size:h.length,crc:F.d(),c:E,f:v,m:b,u:S!=d.length||b&&M.length!=U,o:l,compression:g}));var C=30+S+y+yp(h.length,O,-1)+O;c+=C+46+S+y+yp(h.length,O,l)+U,l+=C}for(var I=new qn(c+sb(r.length,l)),L=l,_=c-l,T=0;T<r.length;++T){var v=r[T];I.set(v.c,Q_(I,v.o,v,v.f,v.u,v.c.length,-1)),l=Q_(I,l,v,v.f,v.u,v.c.length,v.o,v.m)}return ob(I,l,0,r.length,_,L),I}function J_(o,t){const i=[["Completed (local)","Subject","Task","Minutes"],...o.map(S=>[new Date(S.at).toLocaleString(),S.subject||"General",S.task,S.min])],r=S=>String(S).replace(/[\x00-\x1f]/g," ").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),l={},c=(S,M)=>l[S]=xp(M),d="http://schemas.openxmlformats.org/",p=d+"officeDocument/2006/relationships",h=d+"spreadsheetml/2006/main",m=(S,M)=>'<Relationships xmlns="'+d+'package/2006/relationships"><Relationship Id="rId1" Type="'+p+"/"+S+'" Target="'+M+'"/></Relationships>';c("[Content_Types].xml",'<Types xmlns="'+d+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'),c("_rels/.rels",m("officeDocument","xl/workbook.xml")),c("xl/_rels/workbook.xml.rels",m("worksheet","worksheets/sheet1.xml")),c("xl/workbook.xml",'<workbook xmlns="'+h+'" xmlns:r="'+p+'"><sheets><sheet name="Focus sessions" sheetId="1" r:id="rId1"/></sheets></workbook>'),c("xl/worksheets/sheet1.xml",'<worksheet xmlns="'+h+'"><cols><col min="1" max="3" width="32" customWidth="1"/></cols><sheetData>'+i.map(S=>"<row>"+S.map(M=>typeof M=="number"?"<c><v>"+M+"</v></c>":'<c t="inlineStr"><is><t>'+r(M)+"</t></is></c>").join("")+"</row>").join("")+"</sheetData></worksheet>");const g="\uFEFF"+i.map(S=>S.map(M=>'"'+(/^\s*[=+@-]/.test(M)?"'":"")+String(M).replaceAll('"','""')+'"').join(",")).join(`\r
`),v=document.createElement("a");v.href=URL.createObjectURL(new Blob([t?lb(l):g])),v.download="FocusFlow-sessions."+(t?"xlsx":"csv"),v.click(),setTimeout(()=>URL.revokeObjectURL(v.href),3e4)}function ub({s:o,now:t}){const i=new Date(t);i.setHours(0,0,0,0),i.setDate(i.getDate()-(i.getDay()+6)%7);const r=new Date(i);r.setDate(r.getDate()-7);let l=0,c=0;const d=new Map;for(const p of o.log)if(p.at>=+i){l+=p.min;const h=p.subject||"General";d.set(h,(d.get(h)||0)+p.min)}else p.at>=+r&&(c+=p.min);return N.createElement("div",{className:"week"},N.createElement("b",null,"This week · ",l," / ",o.weekly||600," min"),N.createElement("progress",{max:o.weekly||600,value:l}),N.createElement("p",null,"Last week · ",c," min"),[...d].sort((p,h)=>h[1]-p[1]).map(([p,h])=>N.createElement("div",{key:p,className:"break-words"},p," · ",h," min",N.createElement("progress",{max:l,value:h}))),N.createElement("b",null,"Export all sessions"),N.createElement("div",{className:"tools"},N.createElement("button",{onClick:()=>J_(o.log,!1)},"CSV"),N.createElement("button",{onClick:()=>J_(o.log,!0)},"Excel")))}function cb({s:o,patch:t}){return N.createElement(N.Fragment,null,N.createElement("label",null,"Your name",N.createElement("input",{name:"person",maxLength:"32",defaultValue:o.person||""})),N.createElement("label",null,"Subject",N.createElement("input",{name:"subject",maxLength:"45",defaultValue:o.subject||"",placeholder:"General"})),N.createElement("label",null,"Weekly goal (min)",N.createElement("input",{name:"weekly",type:"number",min:"1",max:"10080",required:!0,defaultValue:o.weekly||600})),N.createElement("label",null,"Sessions before long break",N.createElement("input",{name:"cycle",type:"number",min:"1",max:"12",required:!0,defaultValue:o.cycle||4})),N.createElement("label",null,"Automatically start next interval",N.createElement("input",{name:"auto",type:"checkbox",defaultChecked:o.auto})),N.createElement("div",{className:"tools"},N.createElement("button",{type:"button",onClick:()=>t({dark:!o.dark})},o.dark?"Light":"Dark"," mode"),["Orange","Ocean","Violet"].map((i,r)=>N.createElement("button",{key:i,type:"button","aria-pressed":(o.accent||0)===r,onClick:()=>t({accent:r})},i)),N.createElement("label",null,"Choose wallpaper",N.createElement("input",{hidden:!0,type:"file",accept:"image/png,image/webp,image/jpeg",onChange:async i=>{let r=i.target.files[0];if(r)try{let l=await createImageBitmap(r);const c=document.createElement("canvas"),d=Math.min(1,1440/Math.max(l.width,l.height));c.width=l.width*d,c.height=l.height*d,c.getContext("2d").drawImage(l,0,0,c.width,c.height),l.close(),t({wall:c.toDataURL("image/jpeg",.82),landscape:!1})}catch{alert("Choose a readable PNG, JPEG or WebP image.")}}})),o.wall&&N.createElement("button",{type:"button",onClick:()=>t({wall:""})},"Remove wallpaper")))}var Ph={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function fb(){if(j_)return Bn;j_=1;var o=mm();function t(g){var v="https://react.dev/errors/"+g;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)v+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+g+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function p(g,v,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:g,containerInfo:v,implementation:S}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,v){if(g==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(g){return{$$typeof:c,_reason:g}},Bn.createPortal=function(g,v){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return p(g,v,null,S)},Bn.flushSync=function(g){var v=h.T,S=r.p;try{if(h.T=null,r.p=2,g)return g()}finally{h.T=v,r.p=S,r.d.f()}},Bn.preconnect=function(g,v){typeof g=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,r.d.C(g,v))},Bn.prefetchDNS=function(g){typeof g=="string"&&r.d.D(g)},Bn.preinit=function(g,v){if(typeof g=="string"&&v&&typeof v.as=="string"){var S=v.as,M=m(S,v.crossOrigin),b=typeof v.integrity=="string"?v.integrity:void 0,U=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;S==="style"?r.d.S(g,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:U}):S==="script"&&r.d.X(g,{crossOrigin:M,integrity:b,fetchPriority:U,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Bn.preinitModule=function(g,v){if(typeof g=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var S=m(v.as,v.crossOrigin);r.d.M(g,{crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&r.d.M(g)},Bn.preload=function(g,v){if(typeof g=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var S=v.as,M=m(S,v.crossOrigin);r.d.L(g,S,{crossOrigin:M,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Bn.preloadModule=function(g,v){if(typeof g=="string")if(v){var S=m(v.as,v.crossOrigin);r.d.m(g,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:S,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else r.d.m(g)},Bn.requestFormReset=function(g){r.d.r(g)},Bn.unstable_batchedUpdates=function(g,v){return g(v)},Bn.useFormState=function(g,v,S){return h.H.useFormState(g,v,S)},Bn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var $_;function Mx(){if($_)return Ph.exports;$_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Ph.exports=fb(),Ph.exports}var db=Mx();const hb=o=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(o)?o:(o.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function pb(o,t,i=[]){if(t==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:hb(o),size:24,node:t,...i.length>0?{aliases:i}:{}}}const mb=o=>{let t="",i=!1;for(const r of o){if(r==="-"||r==="_"||r<=" "){i=t.length>0;continue}t.length===0?t+=r.toLowerCase():t+=i?r.toUpperCase():r,i=!1}return t},gb=o=>{const t=mb(o);return t.charAt(0).toUpperCase()+t.slice(1)},Mp=(...o)=>{const t=new Set;for(const i of o)if(typeof i=="string")for(const r of i.split(/\s+/))r&&t.add(r);return[...t].join(" ")},no={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ih(o){return o!=null}function vb(o,t={}){var S,M;const i=t.attributeNames??{},r=b=>i[b]??b,l=o.size??o.width??no.width,c=o.size??o.height??no.height,d=((S=o.aliases)==null?void 0:S.filter(b=>typeof b=="string"&&b.trim()!=="").map(b=>`lucide-${b}`))??[],p=[...o.name?[`lucide-${o.name}`]:[],...d],h=((M=t.className)==null?void 0:M.split(" ").filter(Boolean))??[],m=t.includeDefaultClasses===!1?Mp(...h):Mp("lucide",...p,...h);let g=t.strokeWidth??no["stroke-width"];if(t.absoluteStrokeWidth){const b=Number(g)*Number(o.size??o.width??no.width)/Number(t.size??t.width??no.width);Number.isFinite(b)&&(g=b)}return["svg",{...Object.entries(no).reduce((b,[U,y])=>(b[r(U)]=y,b),{}),..."color"in t&&t.color&&{[r("stroke")]:t.color},..."size"in t&&Ih(t.size)&&{[r("width")]:t.size,[r("height")]:t.size},..."width"in t&&Ih(t.width)&&{[r("width")]:t.width},..."height"in t&&Ih(t.height)&&{[r("height")]:t.height},[r("stroke-width")]:g,...m&&{[r("class")]:m},[r("viewBox")]:`0 0 ${l} ${c}`,...t.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in t&&t.attributes},o.node.map(b=>{const[U,y,E]=b,O=t.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...y}:y;return E?[U,O,E]:[U,O]})]}function _b(o,t={}){return vb(o,{...t,attributeNames:{...t.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const Sb=o=>{if(o==null||typeof o!="object")return!1;for(const t in o)if(Object.prototype.hasOwnProperty.call(o,t)&&(t.startsWith("aria-")||t==="role"||t==="title")&&o[t]!=null)return!0;return!1},xb=rt.createContext({}),yb=()=>rt.useContext(xb),Mb=rt.forwardRef(({color:o,size:t,width:i,height:r,strokeWidth:l,absoluteStrokeWidth:c,nonScalingStroke:d,className:p="",children:h,iconNode:m=[],icon:g={node:m,aliases:[],size:24},...v},S)=>{const{size:M=24,strokeWidth:b=2,absoluteStrokeWidth:U=!1,nonScalingStroke:y=!1,color:E="currentColor",className:O=""}=yb()??{},F=Sb(v),[C,I,L=[]]=_b(g,{color:o??E,width:i??t??M,height:r??t??M,strokeWidth:l??b,absoluteStrokeWidth:c??U,nonScalingStroke:d??y,className:Mp(O,p),hasA11yProp:F,attributes:v});return rt.createElement(C,{ref:S,...I},[...L.map(([_,T])=>rt.createElement(_,T)),...Array.isArray(h)?h:[h]])});function Ot(o,t=[],i=[]){const r=typeof o=="string"?pb(o,t,i):o,l=rt.forwardRef(({className:c,...d},p)=>rt.createElement(Mb,{ref:p,icon:r,className:c,...d}));return r.name&&(l.displayName=gb(r.name)),l}const Ex={name:"award",size:24,node:[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]};Ex.node;const Eb=Ot(Ex),bx={name:"bell-off",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742",key:"178tsu"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05",key:"1hqiys"}]]};bx.node;const Tx=Ot(bx),Ax={name:"bell",size:24,node:[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]};Ax.node;const Rx=Ot(Ax),wx={name:"calendar-days",size:24,node:[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]]};wx.node;const Ep=Ot(wx),Cx={name:"chart-no-axes-column",size:24,node:[["path",{d:"M5 21v-6",key:"1hz6c0"}],["path",{d:"M12 21V3",key:"1lcnhd"}],["path",{d:"M19 21V9",key:"unv183"}]],aliases:["bar-chart-2"]};Cx.node;const Dx=Ot(Cx),Nx={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Nx.node;const sf=Ot(Nx),Ux={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Ux.node;const bb=Ot(Ux),Lx={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Lx.node;const bp=Ot(Lx),Ox={name:"clock-3",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]]};Ox.node;const eS=Ot(Ox),Px={name:"cloud-rain",size:24,node:[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"M16 14v6",key:"1j4efv"}],["path",{d:"M8 14v6",key:"17c4r9"}],["path",{d:"M12 16v6",key:"c8a4gj"}]]};Px.node;const Tb=Ot(Px),Ix={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};Ix.node;const Ab=Ot(Ix),zx={name:"flame",size:24,node:[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]]};zx.node;const Rb=Ot(zx),Fx={name:"folder-plus",size:24,node:[["path",{d:"M12 10v6",key:"1bos4e"}],["path",{d:"M9 13h6",key:"1uhe8q"}],["path",{d:"M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",key:"1kt360"}]]};Fx.node;const wb=Ot(Fx),Bx={name:"graduation-cap",size:24,node:[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]};Bx.node;const tS=Ot(Bx),Hx={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};Hx.node;const nS=Ot(Hx),Gx={name:"list-checks",size:24,node:[["path",{d:"M13 5h8",key:"a7qcls"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}]]};Gx.node;const Vx=Ot(Gx),kx={name:"maximize",size:24,node:[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]};kx.node;const Cb=Ot(kx),Xx={name:"mountain",size:24,node:[["path",{d:"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z",key:"3a79ad"}]]};Xx.node;const Db=Ot(Xx),Wx={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};Wx.node;const qx=Ot(Wx),Yx={name:"picture-in-picture-2",size:24,node:[["path",{d:"M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4",key:"daa4of"}],["rect",{width:"10",height:"7",x:"12",y:"13",rx:"2",key:"1nb8gs"}]]};Yx.node;const Nb=Ot(Yx),Zx={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Zx.node;const Kx=Ot(Zx),Qx={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Qx.node;const Bc=Ot(Qx),Jx={name:"repeat-1",size:24,node:[["path",{d:"m17 2 4 4-4 4",key:"nntrym"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14",key:"84bu3i"}],["path",{d:"m7 22-4-4 4-4",key:"1wqhfi"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3",key:"1rx37r"}],["path",{d:"M11 10h1v4",key:"70cz1p"}]]};Jx.node;const Ub=Ot(Jx),jx={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};jx.node;const $x=Ot(jx),ey={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};ey.node;const ty=Ot(ey),ny={name:"shuffle",size:24,node:[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]};ny.node;const Lb=Ot(ny),iy={name:"skip-back",size:24,node:[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]]};iy.node;const Ob=Ot(iy),ay={name:"skip-forward",size:24,node:[["path",{d:"M21 4v16",key:"7j8fe9"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"zs4d6"}]]};ay.node;const ry=Ot(ay),sy={name:"target",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]]};sy.node;const Pb=Ot(sy),oy={name:"timer",size:24,node:[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]};oy.node;const ly=Ot(oy),uy={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};uy.node;const cy=Ot(uy),fy={name:"trees",size:24,node:[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0",key:"wtc0yj"}],["path",{d:"M7 16v6",key:"1a82de"}],["path",{d:"M13 19v3",key:"13sx9i"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5",key:"1sj9kv"}]]};fy.node;const Ib=Ot(fy),dy={name:"waves-horizontal",size:24,node:[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0",key:"8ddzzs"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0",key:"1wj4st"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0",key:"69x50u"}]],aliases:["waves"]};dy.node;const hy=Ot(dy),py={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};py.node;const zb=Ot(py),Fb=N.memo(function(){let t=61;const i=()=>(t=t*16807%2147483647)/2147483647;return N.createElement("svg",{className:"art",viewBox:"0 0 900 340",preserveAspectRatio:"xMaxYMid slice","aria-hidden":"true"},N.createElement("defs",null,N.createElement("linearGradient",{id:"sunset",x2:"0",y2:"1"},N.createElement("stop",{stopColor:"#c6d9f0"}),N.createElement("stop",{offset:".48",stopColor:"#ffddbb"}),N.createElement("stop",{offset:".82",stopColor:"#ffa26c"})),N.createElement("linearGradient",{id:"veil"},N.createElement("stop",{stopColor:"#edf3fa"}),N.createElement("stop",{offset:".35",stopColor:"#edf3fa",stopOpacity:".95"}),N.createElement("stop",{offset:".68",stopColor:"#edf3fa",stopOpacity:"0"})),N.createElement("radialGradient",{id:"halo"},N.createElement("stop",{stopColor:"#fff9c2"}),N.createElement("stop",{offset:"1",stopColor:"#ffb672",stopOpacity:"0"})),N.createElement("path",{id:"pine",d:"M0 0L-6 20 -3 19 -10 35 -6 33 -14 50 -8 48 -18 66 18 66 8 48 14 50 6 33 10 35 3 19 6 20Z"})),N.createElement("rect",{width:"900",height:"340",fill:"url(#sunset)"}),N.createElement("circle",{cx:"678",cy:"147",r:"174",fill:"url(#halo)"}),N.createElement("circle",{cx:"678",cy:"147",r:"52",fill:"#fffae0"}),[0,1,2,3].map(r=>N.createElement("path",{key:r,d:"M0 9 Q20 1 42 5 Q63 -7 90 4 Q117 4 128 9Z",fill:"#fff8ee",opacity:".6",transform:"translate("+[475,743,560,825][r]+" "+[96,77,119,108][r]+")"})),["#efad91","#d38e83","#996f80","#59577a","#303e60","#192d47"].map((r,l)=>{let c="M0 380",d=[],p=0;for(let h=0;h<=904;h+=4){p=.82*p+(i()-.5)*6;const m=198+32*l-Math.abs(h-671)*(.26+l*.035)+Math.sin(h*.024+l*3)*17+Math.sin(h*.056+l)*6+p;if(c+="L"+h+" "+m.toFixed(1),l>=3&&h>370){const g=(.06+i()**3*.82)*(l-2)*(.13+Math.abs(h-670)/400);d.push(N.createElement("use",{key:h,href:"#pine",transform:"translate("+h+" "+(m-g*65+4)+") scale("+g+")"}))}}return N.createElement("g",{fill:r,key:l},N.createElement("path",{d:c+"V380Z"}),d)}),[0,1,2,3,4].map(r=>N.createElement("path",{key:r,d:"M-10 -4Q-4 -4 0 1 Q4 -5 11 -6",fill:"none",stroke:"#594c5d",strokeWidth:"1.6",transform:"translate("+[542,570,595,582,614][r]+" "+[70,56,72,85,63][r]+") scale("+(r%2?.85:.55)+")"})),N.createElement("rect",{width:"900",height:"340",fill:"url(#veil)"}))});function Bb({s:o,patch:t,open:i,now:r,today:l,select:c,labels:d,preset:p,remaining:h,time:m,toggle:g,msg:v,offline:S,chimeToggle:M}){const b=new Date(r),U=new Date(r-b.getTimezoneOffset()*6e4).toISOString().slice(0,10),y=o.tasks||[],E=(o.plan||[]).filter(C=>C.exam&&C.date>=U).sort((C,I)=>C.date.localeCompare(I.date)),O=(o.plan||[]).filter(C=>!C.exam&&C.date===U).sort((C,I)=>C.time.localeCompare(I.time)),F=Math.min(100,Math.round(100*l.length/o.goal));return N.createElement(N.Fragment,null,N.createElement("div",{className:"top"},N.createElement("h1",null,N.createElement(hy,null),"FocusFlow"),[[ly,"Focus"],[Vx,"Tasks"],[Ep,"Study hub"],[Dx,"Dashboard"]].map(([C,I],L)=>N.createElement("button",{key:I,onClick:()=>L?i(I):document.querySelector(".launch").focus()},N.createElement(C,null),I)),N.createElement("div",{className:"spacer"}),N.createElement("button",{"aria-label":"Toggle chime",title:"Toggle chime",onClick:M},o.sound?N.createElement(Rx,null):N.createElement(Tx,null)),N.createElement("button",{"aria-label":"Settings",title:"Settings",onClick:()=>i("Settings")},N.createElement(ty,null))),N.createElement("div",{className:"heading"},N.createElement("h2",null,o.person?"Welcome, "+o.person:"Focus workspace"),N.createElement("input",{className:"subject",list:"subjects","aria-label":"Subject",placeholder:"Subject · General",maxLength:45,value:o.subject||"",onChange:C=>t({subject:C.target.value})}),N.createElement("datalist",{id:"subjects"},[...new Set(o.log.map(C=>C.subject).filter(Boolean))].map(C=>N.createElement("option",{key:C},C))),N.createElement("span",null,N.createElement(Ep,null),b.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}))),N.createElement("div",{className:"hero "+(o.landscape?"live":"")},!o.landscape&&(o.wall?N.createElement("img",{className:"art",src:o.wall,alt:""}):N.createElement(Fb,null)),N.createElement("div",{className:"segment"},d.map((C,I)=>N.createElement("button",{key:C,"aria-pressed":o.mode===I,onClick:()=>{o.mode!==I&&(!o.end||confirm("Reset and switch mode?"))&&c(I)}},C))),N.createElement("div",{className:"digits",role:"timer"},m),N.createElement("div",{className:"lengths"},[5,15,25,45].map(C=>N.createElement("button",{key:C,"aria-pressed":o.times[o.mode]===C,onClick:()=>p(C)},C," min"))),N.createElement("div",{className:"actions"},N.createElement("button",{className:"launch",onClick:g},o.end?N.createElement(qx,null):N.createElement(Kx,null),o.end?"Pause":h<o.times[o.mode]*60?"Resume":o.mode?"Start break":"Start focus"),N.createElement("button",{"aria-label":"Reset",title:"Reset",onClick:()=>c(o.mode)},N.createElement($x,null)),N.createElement("button",{"aria-label":"Skip",title:"Skip interval",onClick:()=>c(o.mode?0:1)},N.createElement(ry,null))),N.createElement("div",{className:"status",role:"status"},S?"Storage unavailable":v||o.task||(o.end?"Ends at "+new Date(o.end).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"Space to start or pause")),N.createElement("button",{className:"scenic",onClick:()=>i("Scenes")},N.createElement(Db,null),"Scenes")),N.createElement("div",{className:"card daily"},N.createElement("h3",null,"Daily progress",N.createElement("button",{"aria-label":"View dashboard",onClick:()=>i("Dashboard")},N.createElement(bp,null))),N.createElement("div",{className:"dailyBody"},N.createElement("div",{className:"ring",style:{background:"conic-gradient(var(--tint,#ff872e) "+F+"%,#e5ebf4 0)"}},N.createElement("b",null,F,"%")),N.createElement("div",null,N.createElement("b",null,l.length," / ",o.goal),N.createElement("small",null,"Sessions"))),N.createElement("div",{className:"metrics"},N.createElement("span",null,N.createElement(eS,null),"Focused today"),N.createElement("b",null,l.reduce((C,I)=>C+I.min,0)," min")),N.createElement("div",{className:"metrics"},N.createElement("span",null,N.createElement(Pb,null),"Tasks done"),N.createElement("b",null,y.filter(C=>C.done).length," / ",y.length))),N.createElement("div",{className:"card work"},N.createElement("h3",null,"My tasks",N.createElement("button",{onClick:()=>i("Tasks")},"Manage ",N.createElement(bp,null))),N.createElement("form",{onSubmit:C=>{C.preventDefault();let I=C.target.topic.value.trim();if(!I)return;const L=Date.now();t({tasks:[{name:I,id:L,done:!1},...y],task:I,taskId:L}),C.target.reset()}},N.createElement("input",{name:"topic",placeholder:"What do you want to work on?",required:!0,maxLength:75}),N.createElement("button",{"aria-label":"Add task"},N.createElement(Bc,null),"Add task")),N.createElement("div",{className:"scroll"},y.length?y.map(C=>N.createElement("div",{key:C.id},N.createElement("button",{className:"box","aria-label":C.done?"Reopen":"Complete",onClick:()=>t({tasks:y.map(I=>I===C?{...C,done:!C.done}:I),...C.id===o.taskId?{taskId:null,task:""}:{}})},C.done&&N.createElement(sf,null)),N.createElement("button",{className:"truncate",disabled:C.done,style:{color:C.id===o.taskId?"#c95400":""},onClick:()=>t({task:C.name,taskId:C.id})},C.name))):N.createElement("p",null,"Add your first task to link it to a focus session."))),N.createElement("div",{className:"card agenda"},N.createElement("h3",null,"Schedule",N.createElement("button",{onClick:()=>i("Study hub")},N.createElement(Bc,null),"Plan")),N.createElement("div",{className:"scroll"},O.length?O.map(C=>N.createElement("div",{key:C.id},N.createElement(eS,null),C.time,N.createElement("button",{className:"truncate",disabled:C.done,onClick:()=>t({task:C.name,taskId:null})},C.name))):N.createElement("p",null,"No study sessions planned for today.")),N.createElement("h3",null,"Upcoming exams",N.createElement("button",{"aria-label":"Add exam",onClick:()=>i("Exams")},N.createElement(Bc,null))),N.createElement("div",{className:"scroll"},E.length?E.map(C=>N.createElement("div",{key:C.id},N.createElement(tS,null),N.createElement("strong",{className:"truncate"},C.name),N.createElement("small",null,C.date===U?"Today":(Date.parse(C.date)-Date.parse(U))/864e5+"d left"))):N.createElement("button",{onClick:()=>i("Exams")},N.createElement(tS,null),"Schedule an exam"))))}function my(o,t,i){let r=document.createElement("a");r.href=URL.createObjectURL(new Blob([o],{type:i})),r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e4)}function Hb(o,t,i,r){let l=`0.16 0.22 0.32 rg
`;function c(m,g,v,S){l+="BT /F "+v+" Tf "+m+" "+g+" Td ("+S+`) Tj ET
`}c(40,785,23,"FocusFlow   /   "+o),c(40,747,15,i+" minutes    |    "+r+(r===1?" session    |    ":" sessions    |    ")+t.filter(m=>m.sum).length+(t.filter(m=>m.sum).length===1?" active day":" active days")),c(40,709,12,"Day                 Sessions        Minutes"),t.forEach((m,g)=>{let v=685-g*20;c(40,v,11,g+1),c(135,v,11,m.n),c(224,v,11,m.sum),l+="q 1 .5 .13 rg 270 "+v+" "+270*m.sum/Math.max(1,...t.map(S=>S.sum))+` 8 re f Q
`});let d=`%PDF-1.4
`,p=[];["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Count 1 /Kids [3 0 R] >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Length "+l.length+` >>
stream
`+l+"endstream"].forEach((m,g)=>{p.push(d.length),d+=g+1+` 0 obj
`+m+`
endobj
`});let h=d.length;d+=`xref
0 6
0000000000 65535 f 
`+p.map(m=>String(m).padStart(10,"0")+` 00000 n 
`).join("")+`trailer
<< /Size 6 /Root 1 0 R >>
startxref
`+h+`
%%EOF`,my(d,"FocusFlow-"+o+".pdf","application/pdf")}function Gb({s:o}){const[t,i]=rt.useState(0),[r,l]=rt.useState(null),c=new Date,d=v=>new Date(c.getFullYear(),c.getMonth()+t,v),p=d(1).toLocaleString("en-US",{month:"long",year:"numeric"}),h=Array.from({length:d(32).getDate()===1?31:new Date(c.getFullYear(),c.getMonth()+t+1,0).getDate()},()=>({sum:0,n:0}));let m=0,g=0;for(const v of o.log){let S=new Date(v.at);S>=d(1)&&S<d(h.length+1)&&(h[S.getDate()-1].sum+=v.min,h[S.getDate()-1].n++,m+=v.min,g++)}return N.createElement("div",{className:"month"},N.createElement("div",{className:"flex justify-between items-center"},N.createElement("button",{"aria-label":"Previous month",onClick:()=>{i(t-1),l(null)}},N.createElement(bb,null)),N.createElement("b",null,p),N.createElement("button",{disabled:!t,"aria-label":"Next month",onClick:()=>{i(t+1),l(null)}},N.createElement(bp,null))),N.createElement("p",null,m," min · ",g," ",g===1?"session":"sessions"," ·"," ",h.filter(v=>v.n).length," active"," ",h.filter(v=>v.n).length===1?"day":"days"),N.createElement("div",{className:"heat"},"MTWTFSS".split("").map((v,S)=>N.createElement("small",{key:S},v)),h.map((v,S)=>N.createElement("button",{key:S,onClick:()=>l(S),"aria-pressed":r===S,title:v.sum+" minutes",style:{gridColumn:S?void 0:(d(1).getDay()+6)%7+1,background:v.sum?"rgba(255,133,34,"+Math.min(1,.2+v.sum/150)+")":""}},S+1))),N.createElement("p",null,r===null?"Select a day to see minutes and sessions.":d(r+1).toDateString()+" · "+h[r].sum+" min · "+h[r].n+" sessions"),N.createElement("button",{className:"start w-full",onClick:()=>Hb(p,h,m,g)},N.createElement(Ab,{size:17}),"Download monthly PDF"))}function Vb({s:o,patch:t,set:i}){const[r,l]=rt.useState("");async function c(d){if(d)try{if(d.size>5e6)throw Error();let{version:p,data:h}=JSON.parse(await d.text());const m=(g,v)=>Number.isInteger(g)&&g>0&&g<=v;if(p!==4||!Array.isArray(h.times)||h.times.length!==3||!h.times.every(g=>m(g,120))||!m(h.goal,50)||!Array.isArray(h.log)||!h.log.every(g=>m(g.at,864e13)&&m(g.min,120)&&typeof g.task=="string"&&(g.subject==null||typeof g.subject=="string"))||![0,1,2].includes(h.theme??0)||!Array.isArray(h.tasks)||!Array.isArray(h.plan)||![...h.tasks,...h.plan].every(g=>typeof g.name=="string"&&Number.isSafeInteger(g.id)&&typeof g.done=="boolean")||!h.plan.every(g=>typeof g.date=="string"&&typeof g.time=="string"&&typeof g.exam=="boolean"))throw Error();if(!confirm("Replace current study data with this backup and reset the timer?"))return;i({times:h.times,restored:Date.now(),person:typeof h.person=="string"?h.person.slice(0,32):"",subject:typeof h.subject=="string"?h.subject.slice(0,45):"",weekly:m(h.weekly,10080)?h.weekly:600,cycle:m(h.cycle,12)?h.cycle:4,auto:h.auto===!0,dark:h.dark===!0,accent:[1,2].includes(h.accent)?h.accent:0,wall:typeof h.wall=="string"&&h.wall.startsWith("data:image/jpeg;base64,")?h.wall:"",log:h.log,goal:h.goal,landscape:h.landscape===!0,motion:h.motion!==!1,count:h.log.length,tasks:h.tasks,plan:h.plan,theme:h.theme??0,sound:h.sound!==!1,mode:0,task:"",left:h.times[0]*60,end:0}),l("Restored. Timer reset.")}catch{l("Choose a valid FocusFlow JSON backup under 5 MB.")}}return N.createElement("div",{className:"tools"},N.createElement("button",{onClick:async()=>{var d;try{if((d=window.chrome)!=null&&d.webview){t({notify:!o.notify});return}if(o.notify){t({notify:!1});return}await Notification.requestPermission()==="granted"?t({notify:!0}):l("Allow notifications in browser settings.")}catch{l("Desktop alerts are unavailable here.")}}},"Desktop alerts · ",o.notify?"On":"Off"),N.createElement("button",{onClick:()=>my(JSON.stringify({version:4,data:{tasks:[],plan:[],...o}}),"FocusFlow-backup.json","application/json")},"Save backup"),N.createElement("label",null,"Restore backup",N.createElement("input",{type:"file",accept:".json",hidden:!0,onChange:d=>{c(d.target.files[0]),d.target.value=""}})),N.createElement("p",{role:"status"},r))}const Kc=o=>{const t=new Date(o);return[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-")},Qc=o=>Date.parse(o+"T00:00:00Z")/864e5;function kb({s:o,now:t}){const i=[...new Set(o.log.map(d=>Qc(Kc(d.at))))].sort((d,p)=>p-d);let r=0,l=0,c=0;return i.forEach((d,p)=>{r=i[p-1]===d+1?r+1:1,l=Math.max(l,r),r===p+1&&i[0]>=Qc(Kc(t))-1&&(c=r)}),N.createElement("div",{className:"week"},N.createElement("b",{className:"flex items-center gap-2"},N.createElement(Rb,{color:"#ffc392"}),c," day streak · Best ",l),[[o.log.length>0,"First focus"],[l>=3,"Three days in a row"],[o.log.reduce((d,p)=>d+p.min,0)>=300,"Five hours focused"],[l>=7,"Seven days in a row"]].map(([d,p])=>N.createElement("p",{key:p,className:"flex gap-2 items-center mt-3 text-sm",style:{color:d?"#ffdbb8":"#c4bcd5"}},N.createElement(Eb,{size:17}),p," · ",d?"Earned":"Locked")))}function Xb({s:o,patch:t,open:i,now:r,first:l=0}){const[c,d]=rt.useState(l),[p,h]=rt.useState(Kc(r)),m=o.plan||[],g=Kc(r);function v(S){t({plan:m.map(M=>M===S?{...M,done:!M.done}:M)})}return N.createElement("div",{className:"extra study"},N.createElement("div",{className:"flex gap-1"},["Planner","Exams","Scenes"].map((S,M)=>N.createElement("button",{key:S,"aria-pressed":c===M,onClick:()=>d(M)},S))),c===2?N.createElement("div",null,["Moonlit lake","Coral dunes","Glacier peaks"].map((S,M)=>N.createElement("button",{className:"sceneChoice theme"+M,key:S,"aria-pressed":(o.theme||0)===M,onClick:()=>{t({theme:M,landscape:!0}),i("")}},S,o.theme===M&&" ✓"))):N.createElement(N.Fragment,null,N.createElement("form",{key:c,onSubmit:S=>{S.preventDefault();const M=new FormData(S.currentTarget),b=M.get("name").trim();b&&(t({plan:[...m,{name:b,id:Date.now(),date:c?M.get("date"):p,time:M.get("time")||"",exam:!!c,done:!1}]}),S.currentTarget.reset())}},c===0&&N.createElement("label",null,"Study date",N.createElement("input",{type:"date",required:!0,value:p,onChange:S=>h(S.target.value)})),N.createElement("input",{required:!0,name:"name",maxLength:70,placeholder:c?"Exam name":"Study topic"}),c?N.createElement("label",null,"Exam date",N.createElement("input",{name:"date",type:"date",min:g,required:!0})):N.createElement("label",null,"Start time",N.createElement("input",{type:"time",name:"time",required:!0})),N.createElement("button",{className:"w-full"},"+ ",c?"Add exam":"Plan session")),m.filter(S=>c?S.exam:!S.exam&&S.date===p).sort((S,M)=>(S.date+S.time).localeCompare(M.date+M.time)).map(S=>{const M=Qc(S.date)-Qc(g);return N.createElement("div",{key:S.id,className:"flex gap-2 items-center border-t border-white/20 py-3"},!c&&N.createElement("button",{"aria-label":"Mark session","aria-pressed":S.done,onClick:()=>v(S)},N.createElement(sf,{size:15})),N.createElement("div",{className:"min-w-0 flex-1 break-words"},N.createElement("b",{style:{textDecoration:S.done?"line-through":""}},S.name),N.createElement("small",{className:"block"},c?S.date+" · "+(M>0?M+" days left":M===0?"Today":"Past"):S.time)),!c&&!S.done&&N.createElement("button",{onClick:()=>{t({task:S.name,taskId:null}),i("")}},"Use"),N.createElement("button",{"aria-label":"Remove entry",onClick:()=>t({plan:m.filter(b=>b!==S)})},N.createElement(cy,{size:15})))})))}function Wb({s:o,patch:t,open:i}){const r=o.tasks||[],[l,c]=rt.useState(o.taskId?"":o.task);function d(p,h){t({tasks:r.map(m=>m.id===p.id?{...m,...h}:m),...p.id===o.taskId&&h.done?{taskId:null,task:""}:{}})}return N.createElement("div",{className:"extra"},N.createElement("form",{className:"flex gap-2",onSubmit:p=>{if(p.preventDefault(),!l.trim())return;const h={name:l.trim(),id:Date.now(),done:!1};t({tasks:[h,...r],taskId:h.id,task:h.name}),c("")}},N.createElement("input",{autoFocus:!0,required:!0,maxLength:75,placeholder:"Add a study task",value:l,onChange:p=>c(p.target.value)}),N.createElement("button",{"aria-label":"Add task"},N.createElement(Bc,null))),N.createElement("p",null,r.filter(p=>!p.done).length," open · Select a task to focus on it."),r.map(p=>N.createElement("div",{className:"flex gap-2 my-2",key:p.id},N.createElement("button",{"aria-label":p.done?"Reopen":"Complete","aria-pressed":p.done,onClick:()=>d(p,{done:!p.done})},p.done?N.createElement(sf,{size:16}):N.createElement("span",{className:"block w-4 h-4 rounded-full border"})),N.createElement("button",{disabled:p.done,"aria-pressed":o.taskId===p.id,className:"flex-1 min-w-0 text-left break-words disabled:line-through",onClick:()=>{t({task:p.name,taskId:p.id}),i("")}},p.name,N.createElement("small",{className:"block"},o.log.filter(h=>h.id===p.id).length," sessions")),N.createElement("button",{"aria-label":"Delete task",onClick:()=>t({tasks:r.filter(h=>h!==p),...p.id===o.taskId?{taskId:null,task:""}:{}})},N.createElement(cy,{size:16})))))}function qb({s:o,now:t}){const i=Array.from({length:7},(l,c)=>{let d=new Date(t);d.setDate(d.getDate()-6+c);let p=o.log.filter(h=>new Date(h.at).toDateString()===d.toDateString());return{date:d.toLocaleDateString("en",{weekday:"short"}),minutes:p.reduce((h,m)=>m.min+h,0)}}),r=Math.max(1,...i.map(l=>l.minutes));return N.createElement("div",{className:"week"},N.createElement("b",null,"Last 7 days · ",i.reduce((l,c)=>l+c.minutes,0)," min"),N.createElement("div",{className:"flex items-end mt-4"},i.map(l=>N.createElement("div",{key:l.date,className:"flex-1 text-center text-xs"},l.minutes,N.createElement("div",{style:{height:4+68*l.minutes/r}}),l.date))))}function Yb(o,t){const i=new AudioContext,r=i.createGain(),l=i.createBiquadFilter(),c=i.createBufferSource();r.gain.value=t*.32;const d=i.createBuffer(1,i.sampleRate*8,i.sampleRate),p=d.getChannelData(0);for(let g=0;g<p.length;g++)p[g]=Math.random()*2-1;c.buffer=d,c.loop=!0,l.type="lowpass",l.frequency.value=[3300,570,1100][o],c.connect(l).connect(r).connect(i.destination);const h=i.createOscillator(),m=i.createGain();return h.frequency.value=[.19,.105,.073][o],m.gain.value=[280,470,760][o],h.connect(m).connect(l.frequency),h.start(),c.start(),i.resume(),{c:i,gain:r}}function Zb({show:o}){const t=rt.useRef(),[i,r]=rt.useState(-1),[l,c]=rt.useState(.3);return rt.useEffect(()=>()=>{var d;(d=t.current)==null||d.c.close()},[]),o?N.createElement("div",{className:"extra"},N.createElement("p",null,"Mix a background sound with Stillwater or listen on its own."),["Rain","Ocean","Forest wind"].map((d,p)=>{const h=[Tb,hy,Ib][p];return N.createElement("button",{key:p,className:"flex items-center gap-3 w-full my-2","aria-pressed":i===p,onClick:()=>{var m;(m=t.current)==null||m.c.close(),t.current=null,i===p?r(-1):(t.current=Yb(p,l),r(p))}},N.createElement(h,{size:18}),d,i===p&&N.createElement("span",{className:"ml-auto"},"Playing · Stop"))}),N.createElement("p",null,"Ambient volume · ",Math.round(l*100),"%"),N.createElement("input",{type:"range","aria-label":"Ambient volume",min:"0",max:"1",step:".01",value:l,onChange:d=>{let p=+d.target.value;c(p),t.current&&(t.current.gain.gain.value=p*.32)}})):null}function Kb({time:o,task:t,mode:i,running:r,toggle:l,say:c}){const d=rt.useRef(),p=rt.useRef();p.current=l;function h(){const g=d.current;!g||g.closed||(g.document.querySelector("b").textContent=o,g.document.querySelector("p").textContent=t||i,g.document.querySelector("button").textContent=r?"Pause":"Start")}rt.useEffect(h,[o,t,i,r]),rt.useEffect(()=>()=>{var g;return(g=d.current)==null?void 0:g.close()},[]);async function m(){var v;if((v=window.chrome)!=null&&v.webview&&location.hostname==="focusflow.example"){document.body.classList.toggle("mini"),window.chrome.webview.postMessage("mini");return}if(d.current&&!d.current.closed){d.current.focus();return}let g;try{g=await window.documentPictureInPicture.requestWindow({width:310,height:215})}catch{g=window.open("","_blank","popup,width=310,height=215")}if(!g){c("Allow pop-ups to open the mini timer.");return}d.current=g,g.document.title="FocusFlow",g.document.body.innerHTML="<style>body{background:linear-gradient(120deg,#403057,#171631);color:white;text-align:center;font:15px system-ui}p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}b{font-size:54px;display:block}button{background:#ffe3c8;border:none;border-radius:28px;padding:10px 32px;margin:12px;cursor:pointer}</style><p></p><b></b><button></button>",g.document.querySelector("button").onclick=()=>p.current(),h()}return N.createElement(N.Fragment,null,N.createElement("button",{className:"round",title:"Mini timer","aria-label":"Mini timer",onClick:m},N.createElement(Nb,{size:19})),N.createElement("button",{className:"round",title:"Fullscreen","aria-label":"Fullscreen",onClick:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{c("Fullscreen unavailable in this browser.")}}},N.createElement(Cb,{size:18})))}var zh={exports:{}},Al={},Fh={exports:{}},Bh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iS;function Qb(){return iS||(iS=1,(function(o){function t(X,k){var ne=X.length;X.push(k);e:for(;0<ne;){var ie=ne-1>>>1,de=X[ie];if(0<l(de,k))X[ie]=k,X[ne]=de,ne=ie;else break e}}function i(X){return X.length===0?null:X[0]}function r(X){if(X.length===0)return null;var k=X[0],ne=X.pop();if(ne!==k){X[0]=ne;e:for(var ie=0,de=X.length,Ae=de>>>1;ie<Ae;){var Pe=2*(ie+1)-1,Ge=X[Pe],D=Pe+1,K=X[D];if(0>l(Ge,ne))D<de&&0>l(K,Ge)?(X[ie]=K,X[D]=ne,ie=D):(X[ie]=Ge,X[Pe]=ne,ie=Pe);else if(D<de&&0>l(K,ne))X[ie]=K,X[D]=ne,ie=D;else break e}}return k}function l(X,k){var ne=X.sortIndex-k.sortIndex;return ne!==0?ne:X.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var d=Date,p=d.now();o.unstable_now=function(){return d.now()-p}}var h=[],m=[],g=1,v=null,S=3,M=!1,b=!1,U=!1,y=!1,E=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,F=typeof setImmediate<"u"?setImmediate:null;function C(X){for(var k=i(m);k!==null;){if(k.callback===null)r(m);else if(k.startTime<=X)r(m),k.sortIndex=k.expirationTime,t(h,k);else break;k=i(m)}}function I(X){if(U=!1,C(X),!b)if(i(h)!==null)b=!0,L||(L=!0,W());else{var k=i(m);k!==null&&ee(I,k.startTime-X)}}var L=!1,_=-1,T=5,G=-1;function P(){return y?!0:!(o.unstable_now()-G<T)}function Z(){if(y=!1,L){var X=o.unstable_now();G=X;var k=!0;try{e:{b=!1,U&&(U=!1,O(_),_=-1),M=!0;var ne=S;try{t:{for(C(X),v=i(h);v!==null&&!(v.expirationTime>X&&P());){var ie=v.callback;if(typeof ie=="function"){v.callback=null,S=v.priorityLevel;var de=ie(v.expirationTime<=X);if(X=o.unstable_now(),typeof de=="function"){v.callback=de,C(X),k=!0;break t}v===i(h)&&r(h),C(X)}else r(h);v=i(h)}if(v!==null)k=!0;else{var Ae=i(m);Ae!==null&&ee(I,Ae.startTime-X),k=!1}}break e}finally{v=null,S=ne,M=!1}k=void 0}}finally{k?W():L=!1}}}var W;if(typeof F=="function")W=function(){F(Z)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,j=V.port2;V.port1.onmessage=Z,W=function(){j.postMessage(null)}}else W=function(){E(Z,0)};function ee(X,k){_=E(function(){X(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(X){switch(S){case 1:case 2:case 3:var k=3;break;default:k=S}var ne=S;S=k;try{return X()}finally{S=ne}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(X,k){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var ne=S;S=X;try{return k()}finally{S=ne}},o.unstable_scheduleCallback=function(X,k,ne){var ie=o.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?ie+ne:ie):ne=ie,X){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=ne+de,X={id:g++,callback:k,priorityLevel:X,startTime:ne,expirationTime:de,sortIndex:-1},ne>ie?(X.sortIndex=ne,t(m,X),i(h)===null&&X===i(m)&&(U?(O(_),_=-1):U=!0,ee(I,ne-ie))):(X.sortIndex=de,t(h,X),b||M||(b=!0,L||(L=!0,W()))),X},o.unstable_shouldYield=P,o.unstable_wrapCallback=function(X){var k=S;return function(){var ne=S;S=k;try{return X.apply(this,arguments)}finally{S=ne}}}})(Bh)),Bh}var aS;function Jb(){return aS||(aS=1,Fh.exports=Qb()),Fh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rS;function jb(){if(rS)return Al;rS=1;var o=Jb(),t=mm(),i=Mx();function r(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(c(e)!==e)throw Error(r(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(r(188));return n!==e?null:e}for(var a=e,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return h(u),e;if(f===s)return h(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var x=!1,A=u.child;A;){if(A===a){x=!0,a=u,s=f;break}if(A===s){x=!0,s=u,a=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===a){x=!0,a=f,s=u;break}if(A===s){x=!0,s=f,a=u;break}A=A.sibling}if(!x)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?e:n}function g(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=g(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,s,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,s,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,s,u,f))return!0;e=e.sibling}return!1}function S(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function b(e){var n=[null,null],a=S(e);return a===null||U(n,e,a.child,{foundSelf:!1}),n}function U(e,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&U(e,n,a.child,s))return!0;a=a.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(r(559))}}var E=null,O=null;function F(e,n,a){return e===a?!0:e===n?(E=e,!0):!1}function C(e,n,a){return e===a?(O=e,!1):e===n?(O!==null&&(E=e),!0):!1}function I(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function L(e,n,a){for(var s=0,u=e;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)e=a(e),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var _=Object.assign,T=Symbol.for("react.element"),G=Symbol.for("react.transitional.element"),P=Symbol.for("react.portal"),Z=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),ee=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Ae=Symbol.for("react.activity"),Pe=Symbol.for("react.legacy_hidden"),Ge=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),pe=Symbol.iterator;function ye(e){return e===null||typeof e!="object"?null:(e=pe&&e[pe]||e["@@iterator"],typeof e=="function"?e:null)}var ve=Symbol.for("react.client.reference");function Le(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ve?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Z:return"Fragment";case V:return"Profiler";case W:return"StrictMode";case k:return"Suspense";case ne:return"SuspenseList";case Ae:return"Activity";case D:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case P:return"Portal";case ee:return e.displayName||"Context";case j:return(e._context.displayName||"Context")+".Consumer";case X:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ie:return n=e.displayName||null,n!==null?n:Le(e.type)||"Memo";case de:n=e._payload,e=e._init;try{return Le(e(n))}catch{}}return null}var $e=Array.isArray,Me=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mt={pending:!1,data:null,method:null,action:null},ut=[],Ft=-1;function bt(e){return{current:e}}function Bt(e){0>Ft||(e.current=ut[Ft],ut[Ft]=null,Ft--)}function at(e,n){Ft++,ut[Ft]=e.current,e.current=n}var fn=bt(null),on=bt(null),dn=bt(null),Nn=bt(null);function Un(e,n){switch(at(dn,n),at(on,e),at(fn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?jv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=jv(n),e=$v(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Bt(fn),at(fn,e)}function Q(){Bt(fn),Bt(on),Bt(dn)}function Hn(e){var n=e.memoizedState;n!==null&&($s._currentValue=n.memoizedState,at(Nn,e)),n=fn.current;var a=$v(n,e.type);n!==a&&(at(on,e),at(fn,a))}function Vt(e){on.current===e&&(Bt(fn),Bt(on)),Nn.current===e&&(Bt(Nn),$s._currentValue=mt)}var Zt,Oe;function Kt(e){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Oe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+e+Oe}var it=!1;function ot(e,n){if(!e||it)return"";it=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var xe=function(){throw Error()};if(Object.defineProperty(xe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(xe,[])}catch(He){var J=He}Reflect.construct(e,[],xe)}else{try{xe.call()}catch(He){J=He}xe=!1;try{var oe=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),xe=!0,new e}finally{xe&&(oe!==void 0?Object.defineProperty(e.prototype,"props",oe):delete e.prototype.props)}}}else{try{throw Error()}catch(He){J=He}(xe=e())&&typeof xe.catch=="function"&&xe.catch(function(){})}}catch(He){if(He&&J&&typeof He.stack=="string")return[He.stack,J.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var B=x.split(`
`),te=A.split(`
`);for(u=s=0;s<B.length&&!B[s].includes("DetermineComponentFrameRoot");)s++;for(;u<te.length&&!te[u].includes("DetermineComponentFrameRoot");)u++;if(s===B.length||u===te.length)for(s=B.length-1,u=te.length-1;1<=s&&0<=u&&B[s]!==te[u];)u--;for(;1<=s&&0<=u;s--,u--)if(B[s]!==te[u]){if(s!==1||u!==1)do if(s--,u--,0>u||B[s]!==te[u]){var ce=`
`+B[s].replace(" at new "," at ");return e.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",e.displayName)),ce}while(1<=s&&0<=u);break}}}finally{it=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Kt(a):""}function z(e,n){switch(e.tag){case 26:case 27:case 5:return Kt(e.type);case 16:return Kt("Lazy");case 13:return e.child!==n&&n!==null?Kt("Suspense Fallback"):Kt("Suspense");case 19:return Kt("SuspenseList");case 0:case 15:return ot(e.type,!1);case 11:return ot(e.type.render,!1);case 1:return ot(e.type,!0);case 31:return Kt("Activity");case 30:return Kt("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=z(e,a),a=e,e=e.return;while(e);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var re=Object.prototype.hasOwnProperty,be=o.unstable_scheduleCallback,Se=o.unstable_cancelCallback,De=o.unstable_shouldYield,Ie=o.unstable_requestPaint,he=o.unstable_now,ge=o.unstable_getCurrentPriorityLevel,Ne=o.unstable_ImmediatePriority,Ye=o.unstable_UserBlockingPriority,H=o.unstable_NormalPriority,me=o.unstable_LowPriority,Te=o.unstable_IdlePriority,Re=o.log,Fe=o.unstable_setDisableYieldValue,ze=null,Qe=null;function Ee(e){if(typeof Re=="function"&&Fe(e),Qe&&typeof Qe.setStrictMode=="function")try{Qe.setStrictMode(ze,e)}catch{}}var tt=Math.clz32?Math.clz32:gt,Je=Math.log,ke=Math.LN2;function gt(e){return e>>>=0,e===0?32:31-(Je(e)/ke|0)|0}var nn=256,Gn=262144,Ur=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ds(e,n,a){var s=e.pendingLanes;if(s===0)return 0;var u=0,f=e.suspendedLanes,x=e.pingedLanes;e=e.warmLanes;var A=s&134217727;return A!==0?(s=A&~f,s!==0?u=Oi(s):(x&=A,x!==0?u=Oi(x):a||(a=A&~e,a!==0&&(u=Oi(a))))):(A=s&~f,A!==0?u=Oi(A):x!==0?u=Oi(x):a||(a=s&~e,a!==0&&(u=Oi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Xa(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function No(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var s=31-tt(a),u=1<<s;n|=e[s],a&=~u}return n}function ma(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hs(){var e=Ur;return Ur<<=1,(Ur&62914560)===0&&(Ur=4194304),e}function ps(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Wa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ms(e,n,a,s,u,f){var x=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var A=e.entanglements,B=e.expirationTimes,te=e.hiddenUpdates;for(a=x&~a;0<a;){var ce=31-tt(a),xe=1<<ce;A[ce]=0,B[ce]=-1;var J=te[ce];if(J!==null)for(te[ce]=null,ce=0;ce<J.length;ce++){var oe=J[ce];oe!==null&&(oe.lane&=-536870913)}a&=~xe}s!==0&&Uo(e,s,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(x&~n))}function Uo(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var s=31-tt(n);e.entangledLanes|=n,e.entanglements[s]=e.entanglements[s]|1073741824|a&261930}function Lo(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var s=31-tt(a),u=1<<s;u&n|e[s]&n&&(e[s]|=n),a&=~u}}function qa(e,n){var a=n&-n;return a=(a&42)!==0?1:Oo(a),(a&(e.suspendedLanes|n))!==0?0:a}function Oo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Po(){var e=we.p;return e!==0?e:(e=window.event,e===void 0?32:I_(e.type))}function Xl(e,n){var a=we.p;try{return we.p=e,n()}finally{we.p=a}}var Pi=Math.random().toString(36).slice(2),Mn="__reactFiber$"+Pi,Ln="__reactProps$"+Pi,w="__reactContainer$"+Pi,Y="__reactEvents$"+Pi,fe="__reactListeners$"+Pi,se="__reactHandles$"+Pi,le="__reactResources$"+Pi,Ce="__reactMarker$"+Pi,We="__reactLoad$"+Pi;function Ue(e){delete e[Mn],delete e[Ln],delete e[fe],delete e[se]}function Be(e){var n;if(n=e[Mn])return n;for(var a=e.parentNode;a;){if(n=a[w]||a[Mn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=g_(e);e!==null;){if(a=e[Mn])return a;e=g_(e)}return n}e=a,a=e.parentNode}return null}function je(e){if(e=e[Mn]||e[w]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function nt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(r(33))}function ht(e){var n=e[le];return n||(n=e[le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ve(e){e[Ce]=!0}function St(e){e[We]=void 0}var an=new Set,kt={};function Dt(e,n){ln(e,n),ln(e+"Capture",n)}function ln(e,n){for(kt[e]=n,e=0;e<n.length;e++)an.add(n[e])}var Ze=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},Ut={};function ga(e){return re.call(Ut,e)?!0:re.call(Rn,e)?!1:Ze.test(e)?Ut[e]=!0:(Rn[e]=!0,!1)}var lt=!1;function Lr(){var e=lt;return lt=!1,e}function oi(e,n,a){if(ga(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Mi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pt(e,n,a,s){if(s===null)e.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,s)}}function Pt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function jn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Jt(e,n,a){var s=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(e,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function un(e){if(!e._valueTracker){var n=jn(e)?"checked":"value";e._valueTracker=Jt(e,n,""+e[n])}}function li(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return e&&(s=jn(e)?e.checked?"true":"false":e.value),e=s,e!==a?(n.setValue(e),!0):!1}var Wl=/[\n"\\]/g;function Ei(e){return e.replace(Wl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function cf(e,n,a,s,u,f,x,A){e.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?e.type=x:e.removeAttribute("type"),n!=null?x==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Pt(n)):e.value!==""+Pt(n)&&(e.value=""+Pt(n)):x!=="submit"&&x!=="reset"||e.removeAttribute("value"),n!=null?x==="number"&&e.value==n?ff(e,Pt(e.value)):ff(e,Pt(n)):a!=null?ff(e,Pt(a)):s!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?e.name=""+Pt(A):e.removeAttribute("name")}function Gm(e,n,a,s,u,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){un(e);return}a=a!=null?""+Pt(a):"",n=n!=null?""+Pt(n):a,A||n===e.value||(e.value=n),e.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,e.checked=A?e.checked:!!s,e.defaultChecked=!!s,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(e.name=x),un(e)}function ff(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function vs(e,n,a,s){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&s&&(e[a].defaultSelected=!0)}else{for(a=""+Pt(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,s&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Vm(e,n,a){if(n!=null&&(n=""+Pt(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Pt(a):""}function km(e,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if($e(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Pt(n),e.defaultValue=a,s=e.textContent,s===a&&s!==""&&s!==null&&(e.value=s),un(e)}function _s(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var dM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xm(e,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":s?e.setProperty(n,a):typeof a!="number"||a===0||dM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Wm(e,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(e=e.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?e.setProperty(s,""):s==="float"?e.cssFloat="":e[s]="",lt=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(Xm(e,u,s),lt=!0)}else for(var f in n)n.hasOwnProperty(f)&&Xm(e,f,n[f])}function df(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),pM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(e){return pM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ji(){}var hf=null;function pf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ss=null,xs=null;function qm(e){var n=je(e);if(n&&(e=n.stateNode)){var a=e[Ln]||null;e:switch(e=n.stateNode,n.type){case"input":if(cf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==e&&s.form===e.form){var u=s[Ln]||null;if(!u)throw Error(r(90));cf(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===e.form&&li(s)}break e;case"textarea":Vm(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&vs(e,!!a.multiple,n,!1)}}}var mf=!1;function Ym(e,n,a){if(mf)return e(n,a);mf=!0;try{var s=e(n);return s}finally{if(mf=!1,(Ss!==null||xs!==null)&&(qu(),Ss&&(n=Ss,e=xs,xs=Ss=null,qm(n),e)))for(n=0;n<e.length;n++)qm(e[n])}}function Io(e,n){var a=e.stateNode;if(a===null)return null;var s=a[Ln]||null;if(s===null)return null;a=s[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(e=e.type,s=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!s;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gf=!1;if(va)try{var zo={};Object.defineProperty(zo,"passive",{get:function(){gf=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{gf=!1}var Ya=null,vf=null,Yl=null;function Zm(){if(Yl)return Yl;var e,n=vf,a=n.length,s,u="value"in Ya?Ya.value:Ya.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var x=a-e;for(s=1;s<=x&&n[a-s]===u[f-s];s++);return Yl=u.slice(e,1<s?1-s:void 0)}function Zl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Kl(){return!0}function Km(){return!1}function Yn(e){function n(a,s,u,f,x){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in e)e.hasOwnProperty(A)&&(a=e[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Kl:Km,this.isPropagationStopped=Km,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ql=Yn(Za),Fo=_({},Za,{view:0,detail:0}),mM=Yn(Fo),_f,Sf,Bo,Jl=_({},Fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Bo&&(Bo&&e.type==="mousemove"?(_f=e.screenX-Bo.screenX,Sf=e.screenY-Bo.screenY):Sf=_f=0,Bo=e),_f)},movementY:function(e){return"movementY"in e?e.movementY:Sf}}),Qm=Yn(Jl),gM=_({},Jl,{dataTransfer:0}),vM=Yn(gM),_M=_({},Fo,{relatedTarget:0}),xf=Yn(_M),SM=_({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),xM=Yn(SM),yM=_({},Za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),MM=Yn(yM),EM=_({},Za,{data:0}),Jm=Yn(EM),bM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},AM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function RM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=AM[e])?!!n[e]:!1}function yf(){return RM}var wM=_({},Fo,{key:function(e){if(e.key){var n=bM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Zl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?TM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yf,charCode:function(e){return e.type==="keypress"?Zl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Zl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),CM=Yn(wM),DM=_({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jm=Yn(DM),NM=_({},Za,{submitter:0}),UM=Yn(NM),LM=_({},Fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yf}),OM=Yn(LM),PM=_({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),IM=Yn(PM),zM=_({},Jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),FM=Yn(zM),BM=_({},Za,{newState:0,oldState:0,source:0}),HM=Yn(BM),GM=[9,13,27,32],Mf=va&&"CompositionEvent"in window,Ho=null;va&&"documentMode"in document&&(Ho=document.documentMode);var VM=va&&"TextEvent"in window&&!Ho,$m=va&&(!Mf||Ho&&8<Ho&&11>=Ho),e0=" ",t0=!1;function n0(e,n){switch(e){case"keyup":return GM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function i0(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ys=!1;function kM(e,n){switch(e){case"compositionend":return i0(n);case"keypress":return n.which!==32?null:(t0=!0,e0);case"textInput":return e=n.data,e===e0&&t0?null:e;default:return null}}function XM(e,n){if(ys)return e==="compositionend"||!Mf&&n0(e,n)?(e=Zm(),Yl=vf=Ya=null,ys=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return $m&&n.locale!=="ko"?null:n.data;default:return null}}var WM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function a0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!WM[e.type]:n==="textarea"}function r0(e,n,a,s){Ss?xs?xs.push(s):xs=[s]:Ss=s,n=ju(n,"onChange"),0<n.length&&(a=new Ql("onChange","change",null,a,s),e.push({event:a,listeners:n}))}var Go=null,Vo=null;function qM(e){qv(e,0)}function jl(e){var n=nt(e);if(li(n))return e}function s0(e,n){if(e==="change")return n}var o0=!1;if(va){var Ef;if(va){var bf="oninput"in document;if(!bf){var l0=document.createElement("div");l0.setAttribute("oninput","return;"),bf=typeof l0.oninput=="function"}Ef=bf}else Ef=!1;o0=Ef&&(!document.documentMode||9<document.documentMode)}function u0(){Go&&(Go.detachEvent("onpropertychange",c0),Vo=Go=null)}function c0(e){if(e.propertyName==="value"&&jl(Vo)){var n=[];r0(n,Vo,e,pf(e)),Ym(qM,n)}}function YM(e,n,a){e==="focusin"?(u0(),Go=n,Vo=a,Go.attachEvent("onpropertychange",c0)):e==="focusout"&&u0()}function ZM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return jl(Vo)}function KM(e,n){if(e==="click")return jl(n)}function QM(e,n){if(e==="input"||e==="change")return jl(n)}function JM(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ui=typeof Object.is=="function"?Object.is:JM;function ko(e,n){if(ui(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!re.call(n,u)||!ui(e[u],n[u]))return!1}return!0}function Tf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function f0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function d0(e,n){var a=f0(e);e=0;for(var s;a;){if(a.nodeType===3){if(s=e+a.textContent.length,e<=n&&s>=n)return{node:a,offset:n-e};e=s}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=f0(a)}}function h0(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?h0(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function p0(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Tf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Tf(e.document)}return n}function Af(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var jM=va&&"documentMode"in document&&11>=document.documentMode,Ms=null,Rf=null,Xo=null,wf=!1;function m0(e,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wf||Ms==null||Ms!==Tf(s)||(s=Ms,"selectionStart"in s&&Af(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Xo&&ko(Xo,s)||(Xo=s,s=ju(Rf,"onSelect"),0<s.length&&(n=new Ql("onSelect","select",null,n,a),e.push({event:n,listeners:s}),n.target=Ms)))}function Or(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Es={animationend:Or("Animation","AnimationEnd"),animationiteration:Or("Animation","AnimationIteration"),animationstart:Or("Animation","AnimationStart"),transitionrun:Or("Transition","TransitionRun"),transitionstart:Or("Transition","TransitionStart"),transitioncancel:Or("Transition","TransitionCancel"),transitionend:Or("Transition","TransitionEnd")},Cf={},g0={};va&&(g0=document.createElement("div").style,"AnimationEvent"in window||(delete Es.animationend.animation,delete Es.animationiteration.animation,delete Es.animationstart.animation),"TransitionEvent"in window||delete Es.transitionend.transition);function Pr(e){if(Cf[e])return Cf[e];if(!Es[e])return e;var n=Es[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in g0)return Cf[e]=n[a];return e}var v0=Pr("animationend"),_0=Pr("animationiteration"),S0=Pr("animationstart"),$M=Pr("transitionrun"),eE=Pr("transitionstart"),tE=Pr("transitioncancel"),x0=Pr("transitionend"),y0=new Map,Df="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Df.push("scrollEnd");function Ii(e,n){y0.set(e,n),Dt(n,[e])}var nE=0;function _a(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=nE++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function M0(e){if(e==null||typeof e=="string")return e;var n=null,a=ks;if(a!==null)for(var s=0;s<a.length;s++){var u=e[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Sa(e,n){return e=M0(e),n=M0(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var $l=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bi=[],bs=0,Nf=0;function eu(){for(var e=bs,n=Nf=bs=0;n<e;){var a=bi[n];bi[n++]=null;var s=bi[n];bi[n++]=null;var u=bi[n];bi[n++]=null;var f=bi[n];if(bi[n++]=null,s!==null&&u!==null){var x=s.pending;x===null?u.next=u:(u.next=x.next,x.next=u),s.pending=u}f!==0&&E0(a,u,f)}}function tu(e,n,a,s){bi[bs++]=e,bi[bs++]=n,bi[bs++]=a,bi[bs++]=s,Nf|=s,e.lanes|=s,e=e.alternate,e!==null&&(e.lanes|=s)}function Uf(e,n,a,s){return tu(e,n,a,s),nu(e)}function Ir(e,n){return tu(e,null,null,n),nu(e)}function E0(e,n,a){e.lanes|=a;var s=e.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-tt(a),e=f.hiddenUpdates,s=e[u],s===null?e[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function nu(e){if(50<dl)throw dl=0,Wu=null,Error(r(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ts={};function iE(e,n,a,s){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(e,n,a,s){return new iE(e,n,a,s)}function Lf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function xa(e,n){var a=e.alternate;return a===null?(a=$n(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function b0(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function iu(e,n,a,s,u,f){var x=0;if(s=e,typeof s=="function")Lf(s)&&(x=1);else if(typeof s=="string")x=N1(e,a,fn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(s){case Ae:return e=$n(31,a,n,u),e.elementType=Ae,e.lanes=f,e;case Z:return zr(a.children,u,f,n);case W:x=8,u|=24;break;case V:return e=$n(12,a,n,u|2),e.elementType=V,e.lanes=f,e;case k:return e=$n(13,a,n,u),e.elementType=k,e.lanes=f,e;case ne:return e=$n(19,a,n,u),e.elementType=ne,e.lanes=f,e;case Pe:case D:return e=u|32,e=$n(30,a,n,e),e.elementType=D,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ee:x=10;break e;case j:x=9;break e;case X:x=11;break e;case ie:x=14;break e;case de:x=16,s=null;break e}x=29,a=Error(r(130,e===null?"null":typeof e,"")),s=null}return n=$n(x,a,n,u),n.elementType=e,n.type=s,n.lanes=f,n}function zr(e,n,a,s){return e=$n(7,e,s,n),e.lanes=a,e}function Of(e,n,a){return e=$n(6,e,null,n),e.lanes=a,e}function T0(e){var n=$n(18,null,null,0);return n.stateNode=e,n}function Pf(e,n,a){return n=$n(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var A0=new WeakMap;function Ti(e,n){if(typeof e=="object"&&e!==null){var a=A0.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},A0.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var As=[],Rs=0,au=null,Wo=0,Ai=[],Ri=0,Ka=null,ji=1,$i="";function ya(e,n){As[Rs++]=Wo,As[Rs++]=au,au=e,Wo=n}function R0(e,n,a){Ai[Ri++]=ji,Ai[Ri++]=$i,Ai[Ri++]=Ka,Ka=e;var s=ji;e=$i;var u=32-tt(s)-1;s&=~(1<<u),a+=1;var f=32-tt(n)+u;if(30<f){var x=u-u%5;f=(s&(1<<x)-1).toString(32),s>>=x,u-=x,ji=1<<32-tt(n)+u|a<<u|s,$i=f+e}else ji=1<<f|a<<u|s,$i=e}function ru(e){e.return!==null&&(ya(e,1),R0(e,1,0))}function If(e){for(;e===au;)au=As[--Rs],As[Rs]=null,Wo=As[--Rs],As[Rs]=null;for(;e===Ka;)Ka=Ai[--Ri],Ai[Ri]=null,$i=Ai[--Ri],Ai[Ri]=null,ji=Ai[--Ri],Ai[Ri]=null}function w0(e,n){Ai[Ri++]=ji,Ai[Ri++]=$i,Ai[Ri++]=Ka,ji=n.id,$i=n.overflow,Ka=e}var wn=null,en=null,yt=!1,Qa=null,wi=!1,zf=Error(r(519));function Ja(e){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qo(Ti(n,e)),zf}function C0(e){var n=e.stateNode,a=e.type,s=e.memoizedProps;switch(n[Mn]=e,n[Ln]=s,a){case"dialog":At("cancel",n),At("close",n);break;case"iframe":case"object":case"embed":At("load",n);break;case"video":case"audio":for(a=0;a<pl.length;a++)At(pl[a],n);break;case"source":At("error",n);break;case"img":case"image":case"link":At("error",n),At("load",n);break;case"details":At("toggle",n);break;case"input":At("invalid",n),Gm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":At("invalid",n);break;case"textarea":At("invalid",n),km(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||Qv(n.textContent,a)?(s.popover!=null&&(At("beforetoggle",n),At("toggle",n)),s.onScroll!=null&&At("scroll",n),s.onScrollEnd!=null&&At("scrollend",n),s.onClick!=null&&(n.onclick=Ji),n=!0):n=!1,n||Ja(e,!0)}function su(e){for(wn=e.return;wn;)switch(wn.tag){case 5:case 31:case 13:wi=!1;return;case 27:case 3:wi=!0;return;default:wn=wn.return}}function ws(e){if(e!==wn)return!1;if(!yt)return su(e),yt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||hh(e.type,e.memoizedProps)),a=!a),a&&en&&Ja(e),su(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));en=m_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(317));en=m_(e)}else n===27?(n=en,hr(e.type)?(e=Mh,Mh=null,en=e):en=n):en=wn?Di(e.stateNode.nextSibling):null;return!0}function Fr(){en=wn=null,yt=!1}function Ff(){var e=Qa;return e!==null&&(ni===null?ni=e:ni.push.apply(ni,e),Qa=null),e}function qo(e){Qa===null?Qa=[e]:Qa.push(e)}var Bf=bt(null),Br=null,Ma=null;function ja(e,n,a){at(Bf,n._currentValue),n._currentValue=a}function Ea(e){e._currentValue=Bf.current,Bt(Bf)}function ou(e,n,a){for(;e!==null;){var s=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),e===a)break;e=e.return}}function Hf(e,n,a,s){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var x=u.child;f=f.firstContext;e:for(;f!==null;){var A=f;f=u;for(var B=0;B<n.length;B++)if(A.context===n[B]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),ou(f.return,a,e),s||(x=null);break e}f=A.next}}else if(u.tag===18){if(x=u.return,x===null)throw Error(r(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),ou(x,a,e),x=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,x=u.alternate,x!==null&&(x.lanes|=a),ou(u.return,a,e),x=u.child,x=x!==null?x.sibling:null):x=u.child;if(x!==null)x.return=u;else for(x=u;x!==null;){if(x===e){x=null;break}if(u=x.sibling,u!==null){u.return=x.return,x=u;break}x=x.return}u=x}}function Hr(e,n,a,s){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var x=u.alternate;if(x===null)throw Error(r(387));if(x=x.memoizedProps,x!==null){var A=u.type;ui(u.pendingProps.value,x.value)||(e!==null?e.push(A):e=[A])}}else if(u===Nn.current){if(x=u.alternate,x===null)throw Error(r(387));x.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push($s):e=[$s])}u=u.return}return e!==null&&Hf(n,e,a,s),n.flags|=262144,e!==null}function lu(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Gr(e){Br=e,Ma=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function On(e){return D0(Br,e)}function uu(e,n){return Br===null&&Gr(e),D0(e,n)}function D0(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ma===null){if(e===null)throw Error(r(308));Ma=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ma=Ma.next=n;return a}var aE=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,s){e.push(s)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},rE=o.unstable_scheduleCallback,sE=o.unstable_NormalPriority,vn={$$typeof:ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gf(){return{controller:new aE,data:new Map,refCount:0}}function Yo(e){e.refCount--,e.refCount===0&&rE(sE,function(){e.controller.abort()})}function N0(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var s=n[e];a.indexOf(s)===-1&&a.push(s)}}}var Zo=null;function oE(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ko=null,Vf=0,Vr=0,Cs=null;function lE(e,n){if(Ko===null){var a=Ko=[];Vf=0,Vr=ah(),Cs={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Vf++,n.then(U0,U0),n}function U0(){if(--Vf===0&&(Zo=null,Ko!==null)){Cs!==null&&(Cs.status="fulfilled");var e=Ko;Ko=null,Vr=0,Cs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function uE(e,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var L0=Me.S;Me.S=function(e,n){if(Tv=he(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&lE(e,n),Zo!==null)for(var a=Ys;a!==null;)N0(a,Zo),a=a.next;if(a=e.types,a!==null){for(var s=Ys;s!==null;)N0(s,a),s=s.next;if(Vr!==0){s=Zo,s===null&&(s=Zo=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}L0!==null&&L0(e,n)};var kr=bt(null);function kf(){var e=kr.current;return e!==null?e:jt.pooledCache}function cu(e,n){n===null?at(kr,kr.current):at(kr,n.pool)}function O0(){var e=kf();return e===null?null:{parent:vn._currentValue,pool:e}}var Ds=Error(r(460)),Xf=Error(r(474)),fu=Error(r(542)),du={then:function(){}};function P0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function I0(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Ji,Ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,F0(e),e===void 0&&!("reason"in n)?Error(r(600)):e;default:if(typeof n.status=="string")n.then(Ji,Ji);else{if(e=jt,e!==null&&100<e.shellSuspendCounter)throw Error(r(482));e=n,e.status="pending",e.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,F0(e),e}throw Wr=n,Ds}}function Xr(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Wr=a,Ds):a}}var Wr=null;function z0(){if(Wr===null)throw Error(r(459));var e=Wr;return Wr=null,e}function F0(e){if(e===Ds||e===fu)throw Error(r(483))}var Ns=null,Qo=0;function hu(e){var n=Qo;return Qo+=1,Ns===null&&(Ns=[]),I0(Ns,e,n)}function $a(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function pu(e,n){throw n.$$typeof===T?Error(r(525)):(e=Object.prototype.toString.call(n),Error(r(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function B0(e){function n($,q){if(e){var ae=$.deletions;ae===null?($.deletions=[q],$.flags|=16):ae.push(q)}}function a($,q){if(!e)return null;for(;q!==null;)n($,q),q=q.sibling;return null}function s($){for(var q=new Map;$!==null;)$.key===null?q.set($.index,$):q.set($.key,$),$=$.sibling;return q}function u($,q){return $=xa($,q),$.index=0,$.sibling=null,$}function f($,q,ae){return $.index=ae,e?(ae=$.alternate,ae!==null?(ae=ae.index,ae<q?($.flags|=2,q):ae):($.flags|=134217730,q)):($.flags|=1048576,q)}function x($){return e&&$.alternate===null&&($.flags|=134217730),$}function A($,q,ae,_e){return q===null||q.tag!==6?(q=Of(ae,$.mode,_e),q.return=$,q):(q=u(q,ae),q.return=$,q)}function B($,q,ae,_e){var qe=ae.type;return qe===Z?($=ce($,q,ae.props.children,_e,ae.key),$a($,ae),$):q!==null&&(q.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===de&&Xr(qe)===q.type)?(q=u(q,ae.props),$a(q,ae),q.return=$,q):(q=iu(ae.type,ae.key,ae.props,null,$.mode,_e),$a(q,ae),q.return=$,q)}function te($,q,ae,_e){return q===null||q.tag!==4||q.stateNode.containerInfo!==ae.containerInfo||q.stateNode.implementation!==ae.implementation?(q=Pf(ae,$.mode,_e),q.return=$,q):(q=u(q,ae.children||[]),q.return=$,q)}function ce($,q,ae,_e,qe){return q===null||q.tag!==7?(q=zr(ae,$.mode,_e,qe),q.return=$,q):(q=u(q,ae),q.return=$,q)}function xe($,q,ae){if(typeof q=="string"&&q!==""||typeof q=="number"||typeof q=="bigint")return q=Of(""+q,$.mode,ae),q.return=$,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case G:return ae=iu(q.type,q.key,q.props,null,$.mode,ae),$a(ae,q),ae.return=$,ae;case P:return q=Pf(q,$.mode,ae),q.return=$,q;case de:return q=Xr(q),xe($,q,ae)}if($e(q)||ye(q))return q=zr(q,$.mode,ae,null),q.return=$,q;if(typeof q.then=="function")return xe($,hu(q),ae);if(q.$$typeof===ee)return xe($,uu($,q),ae);pu($,q)}return null}function J($,q,ae,_e){var qe=q!==null?q.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return qe!==null?null:A($,q,""+ae,_e);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case G:return ae.key===qe?B($,q,ae,_e):null;case P:return ae.key===qe?te($,q,ae,_e):null;case de:return ae=Xr(ae),J($,q,ae,_e)}if($e(ae)||ye(ae))return qe!==null?null:ce($,q,ae,_e,null);if(typeof ae.then=="function")return J($,q,hu(ae),_e);if(ae.$$typeof===ee)return J($,q,uu($,ae),_e);pu($,ae)}return null}function oe($,q,ae,_e,qe){if(typeof _e=="string"&&_e!==""||typeof _e=="number"||typeof _e=="bigint")return $=$.get(ae)||null,A(q,$,""+_e,qe);if(typeof _e=="object"&&_e!==null){switch(_e.$$typeof){case G:return $=$.get(_e.key===null?ae:_e.key)||null,B(q,$,_e,qe);case P:return $=$.get(_e.key===null?ae:_e.key)||null,te(q,$,_e,qe);case de:return _e=Xr(_e),oe($,q,ae,_e,qe)}if($e(_e)||ye(_e))return $=$.get(ae)||null,ce(q,$,_e,qe,null);if(typeof _e.then=="function")return oe($,q,ae,hu(_e),qe);if(_e.$$typeof===ee)return oe($,q,ae,uu(q,_e),qe);pu(q,_e)}return null}function He($,q,ae,_e){for(var qe=null,wt=null,et=q,st=q=0,xn=null;et!==null&&st<ae.length;st++){et.index>st?(xn=et,et=null):xn=et.sibling;var Lt=J($,et,ae[st],_e);if(Lt===null){et===null&&(et=xn);break}e&&et&&Lt.alternate===null&&n($,et),q=f(Lt,q,st),wt===null?qe=Lt:wt.sibling=Lt,wt=Lt,et=xn}if(st===ae.length)return a($,et),yt&&ya($,st),qe;if(et===null){for(;st<ae.length;st++)et=xe($,ae[st],_e),et!==null&&(q=f(et,q,st),wt===null?qe=et:wt.sibling=et,wt=et);return yt&&ya($,st),qe}for(et=s(et);st<ae.length;st++)xn=oe(et,$,st,ae[st],_e),xn!==null&&(e&&(Lt=xn.alternate,Lt!==null&&et.delete(Lt.key===null?st:Lt.key)),q=f(xn,q,st),wt===null?qe=xn:wt.sibling=xn,wt=xn);return e&&et.forEach(function(_r){return n($,_r)}),yt&&ya($,st),qe}function Ke($,q,ae,_e){if(ae==null)throw Error(r(151));for(var qe=null,wt=null,et=q,st=q=0,xn=null,Lt=ae.next();et!==null&&!Lt.done;st++,Lt=ae.next()){et.index>st?(xn=et,et=null):xn=et.sibling;var _r=J($,et,Lt.value,_e);if(_r===null){et===null&&(et=xn);break}e&&et&&_r.alternate===null&&n($,et),q=f(_r,q,st),wt===null?qe=_r:wt.sibling=_r,wt=_r,et=xn}if(Lt.done)return a($,et),yt&&ya($,st),qe;if(et===null){for(;!Lt.done;st++,Lt=ae.next())Lt=xe($,Lt.value,_e),Lt!==null&&(q=f(Lt,q,st),wt===null?qe=Lt:wt.sibling=Lt,wt=Lt);return yt&&ya($,st),qe}for(et=s(et);!Lt.done;st++,Lt=ae.next())Lt=oe(et,$,st,Lt.value,_e),Lt!==null&&(e&&(xn=Lt.alternate,xn!==null&&et.delete(xn.key===null?st:xn.key)),q=f(Lt,q,st),wt===null?qe=Lt:wt.sibling=Lt,wt=Lt);return e&&et.forEach(function(k1){return n($,k1)}),yt&&ya($,st),qe}function _t($,q,ae,_e){if(typeof ae=="object"&&ae!==null&&ae.type===Z&&ae.key===null&&ae.props.ref===void 0&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case G:e:{for(var qe=ae.key;q!==null;){if(q.key===qe){if(qe=ae.type,qe===Z){if(q.tag===7){a($,q.sibling),_e=u(q,ae.props.children),$a(_e,ae),_e.return=$,$=_e;break e}}else if(q.elementType===qe||typeof qe=="object"&&qe!==null&&qe.$$typeof===de&&Xr(qe)===q.type){a($,q.sibling),_e=u(q,ae.props),$a(_e,ae),_e.return=$,$=_e;break e}a($,q);break}else n($,q);q=q.sibling}ae.type===Z?(_e=zr(ae.props.children,$.mode,_e,ae.key),$a(_e,ae),_e.return=$,$=_e):(_e=iu(ae.type,ae.key,ae.props,null,$.mode,_e),$a(_e,ae),_e.return=$,$=_e)}return x($);case P:e:{for(qe=ae.key;q!==null;){if(q.key===qe)if(q.tag===4&&q.stateNode.containerInfo===ae.containerInfo&&q.stateNode.implementation===ae.implementation){a($,q.sibling),_e=u(q,ae.children||[]),_e.return=$,$=_e;break e}else{a($,q);break}else n($,q);q=q.sibling}_e=Pf(ae,$.mode,_e),_e.return=$,$=_e}return x($);case de:return ae=Xr(ae),_t($,q,ae,_e)}if($e(ae))return He($,q,ae,_e);if(ye(ae)){if(qe=ye(ae),typeof qe!="function")throw Error(r(150));return ae=qe.call(ae),Ke($,q,ae,_e)}if(typeof ae.then=="function")return _t($,q,hu(ae),_e);if(ae.$$typeof===ee)return _t($,q,uu($,ae),_e);pu($,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint"?(ae=""+ae,q!==null&&q.tag===6?(a($,q.sibling),_e=u(q,ae),_e.return=$,$=_e):(a($,q),_e=Of(ae,$.mode,_e),_e.return=$,$=_e),x($)):a($,q)}return function($,q,ae,_e){try{Qo=0;var qe=_t($,q,ae,_e);return Ns=null,qe}catch(et){if(et===Ds||et===fu)throw et;var wt=$n(29,et,null,$.mode);return wt.lanes=_e,wt.return=$,wt}finally{}}}var qr=B0(!0),H0=B0(!1),er=!1;function Wf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function qf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function tr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function nr(e,n,a){var s=e.updateQueue;if(s===null)return null;if(s=s.shared,(It&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=nu(e),E0(e,null,a),n}return tu(e,s,n,a),nu(e)}function Jo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Lo(e,a)}}function Yf(e,n){var a=e.updateQueue,s=e.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Zf=!1;function jo(){if(Zf){var e=Cs;if(e!==null)throw e}}function $o(e,n,a,s){Zf=!1;var u=e.updateQueue;er=!1;var f=u.firstBaseUpdate,x=u.lastBaseUpdate,A=u.shared.pending;if(A!==null){u.shared.pending=null;var B=A,te=B.next;B.next=null,x===null?f=te:x.next=te,x=B;var ce=e.alternate;ce!==null&&(ce=ce.updateQueue,A=ce.lastBaseUpdate,A!==x&&(A===null?ce.firstBaseUpdate=te:A.next=te,ce.lastBaseUpdate=B))}if(f!==null){var xe=u.baseState;x=0,ce=te=B=null,A=f;do{var J=A.lane&-536870913,oe=J!==A.lane;if(oe?(Rt&J)===J:(s&J)===J){J!==0&&J===Vr&&(Zf=!0),ce!==null&&(ce=ce.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});e:{var He=e,Ke=A;J=n;var _t=a;switch(Ke.tag){case 1:if(He=Ke.payload,typeof He=="function"){xe=He.call(_t,xe,J);break e}xe=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ke.payload,J=typeof He=="function"?He.call(_t,xe,J):He,J==null)break e;xe=_({},xe,J);break e;case 2:er=!0}}J=A.callback,J!==null&&(e.flags|=64,oe&&(e.flags|=8192),oe=u.callbacks,oe===null?u.callbacks=[J]:oe.push(J))}else oe={lane:J,tag:A.tag,payload:A.payload,callback:A.callback,next:null},ce===null?(te=ce=oe,B=xe):ce=ce.next=oe,x|=J;if(A=A.next,A===null){if(A=u.shared.pending,A===null)break;oe=A,A=oe.next,oe.next=null,u.lastBaseUpdate=oe,u.shared.pending=null}}while(!0);ce===null&&(B=xe),u.baseState=B,u.firstBaseUpdate=te,u.lastBaseUpdate=ce,f===null&&(u.shared.lanes=0),ur|=x,e.lanes=x,e.memoizedState=xe}}function G0(e,n){if(typeof e!="function")throw Error(r(191,e));e.call(n)}function V0(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)G0(a[e],n)}var ir=bt(null),mu=bt(0);function k0(e,n){e=wa,at(mu,e),at(ir,n),wa=e|n.baseLanes}function Kf(){at(mu,wa),at(ir,ir.current)}function Qf(){wa=mu.current,Bt(ir),Bt(mu)}var Pn=bt(null),Vn=null;function ar(e){var n=e.alternate;at(In,In.current&1),at(Pn,e),Vn===null&&(n===null||ir.current!==null||n.memoizedState!==null)&&(Vn=e)}function Jf(e){at(In,In.current),at(Pn,e),Vn===null&&(Vn=e)}function X0(e){e.tag===22?(at(In,In.current),at(Pn,e),Vn===null&&(Vn=e)):rr()}function rr(){at(In,In.current),at(Pn,Pn.current)}function ci(e){Bt(Pn),Vn===e&&(Vn=null),Bt(In)}var In=bt(0);function el(e,n){at(Pn,Pn.current),at(In,n)}function jf(e){Bt(In),Bt(Pn),Vn===e&&(Vn=null)}function gu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||xh(a)||yh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,vt=null,Qt=null,_n=null,vu=!1,Us=!1,Yr=!1,_u=0,tl=0,Ls=null,cE=0;function hn(){throw Error(r(321))}function $f(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!ui(e[a],n[a]))return!1;return!0}function ed(e,n,a,s,u,f){return ba=f,vt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Me.H=e===null||e.memoizedState===null?Rg:wg,Yr=!1,f=a(s,u),Yr=!1,Us&&(f=q0(n,a,s,u)),W0(e),f}function W0(e){Me.H=Tu;var n=Qt!==null&&Qt.next!==null;if(ba=0,_n=Qt=vt=null,vu=!1,tl=0,Ls=null,n)throw Error(r(300));e===null||Sn||(e=e.dependencies,e!==null&&lu(e)&&(Sn=!0))}function q0(e,n,a,s){vt=e;var u=0;do{if(Us&&(Ls=null),tl=0,Us=!1,25<=u)throw Error(r(301));if(u+=1,_n=Qt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Me.H=_E,f=n(a,s)}while(Us);return f}function fE(){var e=Me.H,n=e.useState()[0];return n=typeof n.then=="function"?nl(n):n,e=e.useState()[0],(Qt!==null?Qt.memoizedState:null)!==e&&(vt.flags|=1024),n}function td(){var e=_u!==0;return _u=0,e}function nd(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function id(e){if(vu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}vu=!1}ba=0,_n=Qt=vt=null,Us=!1,tl=_u=0,Ls=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return _n===null?vt.memoizedState=_n=e:_n=_n.next=e,_n}function gn(){if(Qt===null){var e=vt.alternate;e=e!==null?e.memoizedState:null}else e=Qt.next;var n=_n===null?vt.memoizedState:_n.next;if(n!==null)_n=n,Qt=e;else{if(e===null)throw vt.alternate===null?Error(r(467)):Error(r(310));Qt=e,e={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},_n===null?vt.memoizedState=_n=e:_n=_n.next=e}return _n}function Su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nl(e){var n=tl;return tl+=1,Ls===null&&(Ls=[]),e=I0(Ls,e,n),n=vt,(_n===null?n.memoizedState:_n.next)===null&&(n=n.alternate,Me.H=n===null||n.memoizedState===null?Rg:wg),e}function xu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return nl(e);if(e.$$typeof===K)return;if(e.$$typeof===ee)return On(e)}throw Error(r(438,String(e)))}function ad(e){var n=null,a=vt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=vt.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Su(),vt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),s=0;s<e;s++)a[s]=Ge;return n.index++,a}function Ta(e,n){return typeof n=="function"?n(e):n}function yu(e){var n=gn();return rd(n,Qt,e)}function rd(e,n,a){var s=e.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=e.baseQueue,f=s.pending;if(f!==null){if(u!==null){var x=u.next;u.next=f.next,f.next=x}n.baseQueue=u=f,s.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var A=x=null,B=null,te=n,ce=!1;do{var xe=te.lane&-536870913;if(xe!==te.lane?(Rt&xe)===xe:(ba&xe)===xe){var J=te.revertLane;if(J===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null}),xe===Vr&&(ce=!0);else if((ba&J)===J){te=te.next,J===Vr&&(ce=!0);continue}else xe={lane:0,revertLane:te.revertLane,gesture:null,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},B===null?(A=B=xe,x=f):B=B.next=xe,vt.lanes|=J,ur|=J;xe=te.action,Yr&&a(f,xe),f=te.hasEagerState?te.eagerState:a(f,xe)}else J={lane:xe,revertLane:te.revertLane,gesture:te.gesture,action:te.action,hasEagerState:te.hasEagerState,eagerState:te.eagerState,next:null},B===null?(A=B=J,x=f):B=B.next=J,vt.lanes|=xe,ur|=xe;te=te.next}while(te!==null&&te!==n);if(B===null?x=f:B.next=A,!ui(f,e.memoizedState)&&(Sn=!0,ce&&(a=Cs,a!==null)))throw a;e.memoizedState=f,e.baseState=x,e.baseQueue=B,s.lastRenderedState=f}return u===null&&(s.lanes=0),[e.memoizedState,s.dispatch]}function sd(e){var n=gn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=e;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var x=u=u.next;do f=e(f,x.action),x=x.next;while(x!==u);ui(f,n.memoizedState)||(Sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function Y0(e,n,a){var s=vt,u=gn(),f=yt;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var x=!ui((Qt||u).memoizedState,a);if(x&&(u.memoizedState=a,Sn=!0),u=u.queue,ud(Q0.bind(null,s,u,e),[e]),e=u.getSnapshot!==n||x||_n!==null&&(_n.memoizedState.tag&1)!==0,Os(e?9:8,{destroy:void 0},K0.bind(null,s,u,a,n),null),e){if(s.flags|=2048,jt===null)throw Error(r(349));f||(ba&127)!==0||Z0(s,n,a)}return a}function Z0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=vt.updateQueue,n===null?(n=Su(),vt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function K0(e,n,a,s){n.value=a,n.getSnapshot=s,J0(n)&&j0(e)}function Q0(e,n,a){return a(function(){J0(n)&&j0(e)})}function J0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!ui(e,a)}catch{return!0}}function j0(e){var n=Ir(e,2);n!==null&&ii(n,e,2)}function od(e){var n=Zn();if(typeof e=="function"){var a=e;if(e=a(),Yr){Ee(!0);try{a()}finally{Ee(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:e},n}function $0(e,n,a,s){return e.baseState=a,rd(e,Qt,typeof s=="function"?s:Ta)}function dE(e,n,a,s,u){if(bu(e))throw Error(r(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};Me.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,eg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function eg(e,n){var a=n.action,s=n.payload,u=e.state;if(n.isTransition){var f=Me.T,x={};x.types=f!==null?f.types:null,Me.T=x;try{var A=a(u,s),B=Me.S;B!==null&&B(x,A),tg(e,n,A)}catch(te){ld(e,n,te)}finally{f!==null&&x.types!==null&&(f.types=x.types),Me.T=f}}else try{f=a(u,s),tg(e,n,f)}catch(te){ld(e,n,te)}}function tg(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){ng(e,n,s)},function(s){return ld(e,n,s)}):ng(e,n,a)}function ng(e,n,a){n.status="fulfilled",n.value=a,ig(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,eg(e,a)))}function ld(e,n,a){var s=e.pending;if(e.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,ig(n),n=n.next;while(n!==s)}e.action=null}function ig(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function ag(e,n){return n}function rg(e,n){if(yt){var a=jt.formState;if(a!==null){e:{var s=vt;if(yt){if(en){t:{for(var u=en,f=wi;u.nodeType!==8;){if(!f){u=null;break t}if(u=Di(u.nextSibling),u===null){u=null;break t}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){en=Di(u.nextSibling),s=u.data==="F!";break e}}Ja(s)}s=!1}s&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ag,lastRenderedState:n},a.queue=s,a=bg.bind(null,vt,s),s.dispatch=a,s=od(!1),f=pd.bind(null,vt,!1,s.queue),s=Zn(),u={state:n,dispatch:null,action:e,pending:null},s.queue=u,a=dE.bind(null,vt,u,f,a),u.dispatch=a,s.memoizedState=e,[n,a,!1]}function sg(e){var n=gn();return og(n,Qt,e)}function og(e,n,a){if(n=rd(e,n,ag)[0],e=yu(Ta)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=nl(n)}catch(x){throw x===Ds?fu:x}else s=n;n=gn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(vt.flags|=2048,Os(9,{destroy:void 0},hE.bind(null,u,a),null)),[s,f,e]}function hE(e,n){e.action=n}function lg(e){var n=gn(),a=Qt;if(a!==null)return og(n,a,e);gn(),n=n.memoizedState,a=gn();var s=a.queue.dispatch;return a.memoizedState=e,[n,s,!1]}function Os(e,n,a,s){return e={tag:e,create:a,deps:s,inst:n,next:null},n=vt.updateQueue,n===null&&(n=Su(),vt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(s=a.next,a.next=e,e.next=s,n.lastEffect=e),e}function ug(){return gn().memoizedState}function Mu(e,n,a,s){var u=Zn();vt.flags|=e,u.memoizedState=Os(1|n,{destroy:void 0},a,s===void 0?null:s)}function Eu(e,n,a,s){var u=gn();s=s===void 0?null:s;var f=u.memoizedState.inst;Qt!==null&&s!==null&&$f(s,Qt.memoizedState.deps)?u.memoizedState=Os(n,f,a,s):(vt.flags|=e,u.memoizedState=Os(1|n,f,a,s))}function cg(e,n){Mu(8390656,8,e,n)}function ud(e,n){Eu(2048,8,e,n)}function pE(e){vt.flags|=4;var n=vt.updateQueue;if(n===null)n=Su(),vt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function fg(e){var n=gn().memoizedState;return pE({ref:n,nextImpl:e}),function(){if((It&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function dg(e,n){return Eu(4,2,e,n)}function hg(e,n){return Eu(4,4,e,n)}function pg(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function mg(e,n,a){a=a!=null?a.concat([e]):null,Eu(4,4,pg.bind(null,n,e),a)}function cd(){}function gg(e,n){var a=gn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&$f(n,s[1])?s[0]:(a.memoizedState=[e,n],e)}function vg(e,n){var a=gn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&$f(n,s[1]))return s[0];if(s=e(),Yr){Ee(!0);try{e()}finally{Ee(!1)}}return a.memoizedState=[s,n],s}function fd(e,n,a){return a===void 0||(ba&1073741824)!==0&&(Rt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Rv(),vt.lanes|=e,ur|=e,a)}function _g(e,n,a,s){return ui(a,n)?a:ir.current!==null?(e=fd(e,a,s),ui(e,n)||(Sn=!0),e):(ba&106)===0||(ba&1073741824)!==0&&(Rt&261930)===0?(Sn=!0,e.memoizedState=a):(e=Rv(),vt.lanes|=e,ur|=e,n)}function Sg(e,n,a,s,u){var f=we.p;we.p=f!==0&&8>f?f:8;var x=Me.T,A={};A.types=x!==null?x.types:null,Me.T=A,pd(e,!1,n,a);try{var B=u(),te=Me.S;if(te!==null&&te(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ce=uE(B,s);il(e,n,ce,pi(e))}else il(e,n,s,pi(e))}catch(xe){il(e,n,{then:function(){},status:"rejected",reason:xe},pi())}finally{we.p=f,x!==null&&A.types!==null&&(x.types=A.types),Me.T=x}}function mE(){}function dd(e,n,a,s){if(e.tag!==5)throw Error(r(476));var u=xg(e).queue;Sg(e,u,n,mt,a===null?mE:function(){return yg(e),a(s)})}function xg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:mt,baseState:mt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:mt},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ta,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function yg(e){var n=xg(e);n.next===null&&(n=e.alternate.memoizedState),il(e,n.next.queue,{},pi())}function hd(){return On($s)}function Mg(){return gn().memoizedState}function Eg(){return gn().memoizedState}function gE(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=pi();e=tr(a);var s=nr(n,e,a);s!==null&&(ii(s,n,a),Jo(s,n,a)),n={cache:Gf()},e.payload=n;return}n=n.return}}function vE(e,n,a){var s=pi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bu(e)?Tg(n,a):(a=Uf(e,n,a,s),a!==null&&(ii(a,e,s),Ag(a,n,s)))}function bg(e,n,a){var s=pi();il(e,n,a,s)}function il(e,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(bu(e))Tg(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,a);if(u.hasEagerState=!0,u.eagerState=A,ui(A,x))return tu(e,n,u,0),jt===null&&eu(),!1}catch{}finally{}if(a=Uf(e,n,u,s),a!==null)return ii(a,e,s),Ag(a,n,s),!0}return!1}function pd(e,n,a,s){if(s={lane:2,revertLane:ah(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},bu(e)){if(n)throw Error(r(479))}else n=Uf(e,a,s,2),n!==null&&ii(n,e,2)}function bu(e){var n=e.alternate;return e===vt||n!==null&&n===vt}function Tg(e,n){Us=vu=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Ag(e,n,a){if((a&4194048)!==0){var s=n.lanes;s&=e.pendingLanes,a|=s,n.lanes=a,Lo(e,a)}}var Tu={readContext:On,use:xu,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Rg={readContext:On,use:xu,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:On,useEffect:cg,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,Mu(4194308,4,pg.bind(null,n,e),a)},useLayoutEffect:function(e,n){return Mu(4194308,4,e,n)},useInsertionEffect:function(e,n){Mu(4,2,e,n)},useMemo:function(e,n){var a=Zn();n=n===void 0?null:n;var s=e();if(Yr){Ee(!0);try{e()}finally{Ee(!1)}}return a.memoizedState=[s,n],s},useReducer:function(e,n,a){var s=Zn();if(a!==void 0){var u=a(n);if(Yr){Ee(!0);try{a(n)}finally{Ee(!1)}}}else u=n;return s.memoizedState=s.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},s.queue=e,e=e.dispatch=vE.bind(null,vt,e),[s.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=od(e);var n=e.queue,a=bg.bind(null,vt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:cd,useDeferredValue:function(e,n){var a=Zn();return fd(a,e,n)},useTransition:function(){var e=od(!1);return e=Sg.bind(null,vt,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var s=vt,u=Zn();if(yt){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),jt===null)throw Error(r(349));(Rt&127)!==0||Z0(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,cg(Q0.bind(null,s,f,e),[e]),s.flags|=2048,Os(9,{destroy:void 0},K0.bind(null,s,f,a,n),null),a},useId:function(){var e=Zn(),n=jt.identifierPrefix;if(yt){var a=$i,s=ji;a=(s&~(1<<32-tt(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=_u++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=cE++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:hd,useFormState:rg,useActionState:rg,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=pd.bind(null,vt,!0,a),a.dispatch=n,[e,n]},useMemoCache:ad,useCacheRefresh:function(){return Zn().memoizedState=gE.bind(null,vt)},useEffectEvent:function(e){var n=Zn(),a={impl:e};return n.memoizedState=a,function(){if((It&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},wg={readContext:On,use:xu,useCallback:gg,useContext:On,useEffect:ud,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:vg,useReducer:yu,useRef:ug,useState:function(){return yu(Ta)},useDebugValue:cd,useDeferredValue:function(e,n){var a=gn();return _g(a,Qt.memoizedState,e,n)},useTransition:function(){var e=yu(Ta)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:nl(e),n]},useSyncExternalStore:Y0,useId:Mg,useHostTransitionStatus:hd,useFormState:sg,useActionState:sg,useOptimistic:function(e,n){var a=gn();return $0(a,Qt,e,n)},useMemoCache:ad,useCacheRefresh:Eg,useEffectEvent:fg},_E={readContext:On,use:xu,useCallback:gg,useContext:On,useEffect:ud,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:hg,useMemo:vg,useReducer:sd,useRef:ug,useState:function(){return sd(Ta)},useDebugValue:cd,useDeferredValue:function(e,n){var a=gn();return Qt===null?fd(a,e,n):_g(a,Qt.memoizedState,e,n)},useTransition:function(){var e=sd(Ta)[0],n=gn().memoizedState;return[typeof e=="boolean"?e:nl(e),n]},useSyncExternalStore:Y0,useId:Mg,useHostTransitionStatus:hd,useFormState:lg,useActionState:lg,useOptimistic:function(e,n){var a=gn();return Qt!==null?$0(a,Qt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:ad,useCacheRefresh:Eg,useEffectEvent:fg};function md(e,n,a,s){n=e.memoizedState,a=a(s,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var gd={enqueueSetState:function(e,n,a){e=e._reactInternals;var s=pi(),u=tr(s);u.payload=n,a!=null&&(u.callback=a),n=nr(e,u,s),n!==null&&(ii(n,e,s),Jo(n,e,s))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var s=pi(),u=tr(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=nr(e,u,s),n!==null&&(ii(n,e,s),Jo(n,e,s))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=pi(),s=tr(a);s.tag=2,n!=null&&(s.callback=n),n=nr(e,s,a),n!==null&&(ii(n,e,a),Jo(n,e,a))}};function Cg(e,n,a,s,u,f,x){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(s,f,x):n.prototype&&n.prototype.isPureReactComponent?!ko(a,s)||!ko(u,f):!0}function Dg(e,n,a,s){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==e&&gd.enqueueReplaceState(n,n.state,null)}function Zr(e,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Ng(e){$l(e)}function Ug(e){console.error(e)}function Lg(e){$l(e)}function Au(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Og(e,n,a){try{var s=e.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function vd(e,n,a){return a=tr(a),a.tag=3,a.payload={element:null},a.callback=function(){Au(e,n)},a}function Pg(e){return e=tr(e),e.tag=3,e}function Ig(e,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;e.payload=function(){return u(f)},e.callback=function(){Og(n,a,s)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(e.callback=function(){Og(n,a,s),typeof u!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})})}function SE(e,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Hr(n,a,u,!0),a=Pn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?Yu():a.alternate===null&&pn===0&&(pn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===du?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),th(e,s,u)),!1;case 22:return a.flags|=65536,s===du?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),th(e,s,u)),!1}throw Error(r(435,a.tag))}return th(e,s,u),Yu(),!1}if(yt)return n=Pn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==zf&&(e=Error(r(422),{cause:s}),qo(Ti(e,a)))):(s!==zf&&(n=Error(r(423),{cause:s}),qo(Ti(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,s=Ti(s,a),u=vd(e.stateNode,s,u),Yf(e,u),pn!==4&&(pn=2)),!1;var f=Error(r(520),{cause:s});if(f=Ti(f,a),fl===null?fl=[f]:fl.push(f),pn!==4&&(pn=2),n===null)return!0;s=Ti(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=vd(a.stateNode,s,e),Yf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(cr===null||!cr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Pg(u),Ig(u,e,a,s),Yf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _d=Error(r(461)),Sn=!1;function En(e,n,a,s){n.child=e===null?H0(n,null,a,s):qr(n,e.child,a,s)}function zg(e,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var x={};for(var A in s)A!=="ref"&&(x[A]=s[A])}else x=s;return Gr(n),s=ed(e,n,a,x,f,u),A=td(),e!==null&&!Sn?(nd(e,n,u),Aa(e,n,u)):(yt&&A&&ru(n),n.flags|=1,En(e,n,s,u),n.child)}function Fg(e,n,a,s,u){if(e===null){var f=a.type;return typeof f=="function"&&!Lf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Bg(e,n,f,s,u)):(e=iu(a.type,null,s,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Ad(e,u)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:ko,a(x,s)&&e.ref===n.ref)return Aa(e,n,u)}return n.flags|=1,e=xa(f,s),e.ref=n.ref,e.return=n,n.child=e}function Bg(e,n,a,s,u){if(e!==null){var f=e.memoizedProps;if(ko(f,s)&&e.ref===n.ref)if(Sn=!1,n.pendingProps=s=f,Ad(e,u))(e.flags&131072)!==0&&(Sn=!0);else return n.lanes=e.lanes,Aa(e,n,u)}return Sd(e,n,a,s,u)}function Hg(e,n,a,s){var u=s.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(s=n.child=e.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return Gg(e,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&cu(n,f!==null?f.cachePool:null),f!==null?k0(n,f):Kf(),X0(n);else return s=n.lanes=536870912,Gg(e,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(cu(n,f.cachePool),k0(n,f),rr(),n.memoizedState=null):(e!==null&&cu(n,null),Kf(),rr());return En(e,n,u,a),n.child}function al(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Gg(e,n,a,s,u){var f=kf();return f=f===null?null:{parent:vn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&cu(n,null),Kf(),X0(n),e!==null&&Hr(e,n,s,!0),n.childLanes=u,null}function Ru(e,n){return n=wu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Vg(e,n,a){return qr(n,e.child,null,a),e=Ru(n,n.pendingProps),e.flags|=2,ci(n),n.memoizedState=null,e}function xE(e,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(yt){if(s.mode==="hidden")return e=Ru(n,s),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},al(null,e);if(Jf(n),(e=en)?(e=p_(e,wi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=T0(e),a.return=n,n.child=a,wn=n,en=null)):e=null,e===null)throw Ja(n);return n.lanes=536870912,null}return Ru(n,s)}var f=e.memoizedState;if(f!==null){var x=f.dehydrated;if(Jf(n),u)if(n.flags&256)n.flags&=-257,n=Vg(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(r(558));else if(Sn||Hr(e,n,a,!1),u=(a&e.childLanes)!==0,Sn||u){if(ir.current===null){if(s=jt,s!==null&&(x=qa(s,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Ir(e,x),ii(s,e,x),_d;Yu()}n=Vg(e,n,a)}else e=f.treeContext,en=Di(x.nextSibling),wn=n,yt=!0,Qa=null,wi=!1,e!==null&&w0(n,e),n=Ru(n,s),n.flags|=134221824;return n}return e=xa(e.child,{mode:s.mode,children:s.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ps(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Sd(e,n,a,s,u){return Gr(n),a=ed(e,n,a,s,void 0,u),s=td(),e!==null&&!Sn?(nd(e,n,u),Aa(e,n,u)):(yt&&s&&ru(n),n.flags|=1,En(e,n,a,u),n.child)}function kg(e,n,a,s,u,f){return Gr(n),n.updateQueue=null,a=q0(n,s,a,u),W0(e),s=td(),e!==null&&!Sn?(nd(e,n,f),Aa(e,n,f)):(yt&&s&&ru(n),n.flags|=1,En(e,n,a,f),n.child)}function Xg(e,n,a,s,u){if(Gr(n),n.stateNode===null){var f=Ts,x=a.contextType;typeof x=="object"&&x!==null&&(f=On(x)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=gd,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Wf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?On(x):Ts,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(md(n,a,x,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&gd.enqueueReplaceState(f,f.state,null),$o(n,s,f,u),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(e===null){f=n.stateNode;var A=n.memoizedProps,B=Zr(a,A);f.props=B;var te=f.context,ce=a.contextType;x=Ts,typeof ce=="object"&&ce!==null&&(x=On(ce));var xe=a.getDerivedStateFromProps;ce=typeof xe=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,ce||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||te!==x)&&Dg(n,f,s,x),er=!1;var J=n.memoizedState;f.state=J,$o(n,s,f,u),jo(),te=n.memoizedState,A||J!==te||er?(typeof xe=="function"&&(md(n,a,xe,s),te=n.memoizedState),(B=er||Cg(n,a,B,s,J,te,x))?(ce||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=te),f.props=s,f.state=te,f.context=x,s=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,qf(e,n),x=n.memoizedProps,ce=Zr(a,x),f.props=ce,xe=n.pendingProps,J=f.context,te=a.contextType,B=Ts,typeof te=="object"&&te!==null&&(B=On(te)),A=a.getDerivedStateFromProps,(te=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==xe||J!==B)&&Dg(n,f,s,B),er=!1,J=n.memoizedState,f.state=J,$o(n,s,f,u),jo();var oe=n.memoizedState;x!==xe||J!==oe||er||e!==null&&e.dependencies!==null&&lu(e.dependencies)?(typeof A=="function"&&(md(n,a,A,s),oe=n.memoizedState),(ce=er||Cg(n,a,ce,s,J,oe,B)||e!==null&&e.dependencies!==null&&lu(e.dependencies))?(te||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,oe,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,oe,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=oe),f.props=s,f.state=oe,f.context=B,s=ce):(typeof f.componentDidUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&J===e.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ps(e,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&s?(n.child=qr(n,e.child,null,u),n.child=qr(n,null,a,u)):En(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Aa(e,n,u),e}function Wg(e,n,a,s){return Fr(),n.flags|=256,En(e,n,a,s),n.child}var xd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yd(e){return{baseLanes:e,cachePool:O0()}}function Md(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=hi),e}function qg(e,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),x&&(u=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,e===null){if(yt){if(u?ar(n):rr(),(e=en)?(e=p_(e,wi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ka!==null?{id:ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=T0(e),a.return=n,n.child=a,wn=n,en=null)):e=null,e===null)throw Ja(n);return yh(e)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(rr(),u=n.mode,f=wu({mode:"hidden",children:f},u),s=zr(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=yd(a),s.childLanes=Md(e,x,a),n.memoizedState=xd,al(null,s)):(ar(n),Ed(n,f))}var A=e.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return yE(e,n,f,x,s,B,A,a)}return u?(rr(),u=s.fallback,f=n.mode,A=e.child,B=A.sibling,s=xa(A,{mode:"hidden",children:s.children}),s.subtreeFlags=A.subtreeFlags&1206910976,B!==null?u=xa(B,u):(u=zr(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,al(null,s),s=n.child,u=e.child.memoizedState,u===null?u=yd(a):(f=u.cachePool,f!==null?(A=vn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=O0(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=Md(e,x,a),n.memoizedState=xd,al(e.child,s)):(ar(n),a=e.child,e=a.sibling,a=xa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,e!==null&&(x=n.deletions,x===null?(n.deletions=[e],n.flags|=16):x.push(e)),n.child=a,n.memoizedState=null,a)}function Ed(e,n){return n=wu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function wu(e,n){return e=$n(22,e,null,n),e.lanes=0,e}function Cu(e,n,a){return qr(n,e.child,null,a),e=Ed(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function yE(e,n,a,s,u,f,x,A){if(a)return n.flags&256?(ar(n),n.flags&=-257,Cu(e,n,A)):n.memoizedState!==null?(rr(),n.child=e.child,n.flags|=128,null):(rr(),f=u.fallback,x=n.mode,u=wu({mode:"visible",children:u.children},x),f=zr(f,x,A,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,qr(n,e.child,null,A),u=n.child,u.memoizedState=yd(A),u.childLanes=Md(e,s,A),n.memoizedState=xd,al(null,u));if(ar(n),yh(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var B=s.dgst;return s=B,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,qo({value:u,source:null,stack:null})),Cu(e,n,A)}if(Sn||Hr(e,n,A,!1),s=(A&e.childLanes)!==0,Sn||s){if(ir.current!==null)return Cu(e,n,A);if(s=jt,s!==null&&(u=qa(s,A),u!==0&&u!==x.retryLane))throw x.retryLane=u,Ir(e,u),ii(s,e,u),_d;return xh(f)||Yu(),Cu(e,n,A)}return xh(f)?(n.flags|=192,n.child=e.child,null):(e=x.treeContext,en=Di(f.nextSibling),wn=n,yt=!0,Qa=null,wi=!1,e!==null&&w0(n,e),n=Ed(n,u.children),n.flags|=134221824,n)}function Yg(e,n,a){e.lanes|=n;var s=e.alternate;s!==null&&(s.lanes|=n),ou(e.return,n,a)}function Zg(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&gu(a)===null&&(n=e),e=e.sibling}return n}function Du(e,n,a,s,u,f){var x=e.memoizedState;x===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=s,x.tail=a,x.tailMode=u,x.treeForkCount=f)}function bd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Td(e,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var x=In.current;if(n.flags&128)return el(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,el(n,x),u==="backwards"&&e!==null?(bd(e),En(e,n,s,a),bd(e)):En(e,n,s,a),s=yt?Wo:0,!A&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yg(e,a,n);else if(e.tag===19)Yg(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=Zg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,bd(n)),Du(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&gu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Du(n,!0,a,null,f,s);break;case"together":Du(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Zg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Du(n,!1,u,a,f,s)}return n.child}function Kg(e,n,a){var s=n.pendingProps;return ja(n,n.type,s.value),En(e,n,s.children,a),n.child}function Aa(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ur|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Hr(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(r(153));if(n.child!==null){for(e=n.child,a=xa(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=xa(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Ad(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&lu(e)))}function ME(e,n,a){switch(n.tag){case 3:Un(n,n.stateNode.containerInfo),ja(n,vn,e.memoizedState.cache),Fr();break;case 27:case 5:Hn(n);break;case 4:Un(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Jf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return ar(n),n.flags|=128,null;s=Hr(e,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?qg(e,n,a):(ar(n),e=Aa(e,n,a),e!==null?e.sibling:null)}ar(n);break;case 19:if(n.flags&128)return Td(e,n,a);if(u=(e.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Hr(e,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return Td(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),el(n,In.current),s)break;return null;case 22:return n.lanes=0,Hg(e,n,a,n.pendingProps);case 24:ja(n,vn,e.memoizedState.cache)}return Aa(e,n,a)}function Qg(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Sn=!0;else{if(!Ad(e,a)&&(n.flags&128)===0)return Sn=!1,ME(e,n,a);Sn=(e.flags&131072)!==0}else Sn=!1,yt&&(n.flags&1048576)!==0&&R0(n,Wo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var s=n.pendingProps;if(e=Xr(n.elementType),n.type=e,typeof e=="function")Lf(e)?(s=Zr(e,s),n.tag=1,n=Xg(null,n,e,s,a)):(n.tag=0,n=Sd(null,n,e,s,a));else{if(e!=null){var u=e.$$typeof;if(u===X){n.tag=11,n=zg(null,n,e,s,a);break e}else if(u===ie){n.tag=14,n=Fg(null,n,e,s,a);break e}else if(u===ee){n.tag=10,n.type=e,n=Kg(null,n,a);break e}}throw n=Le(e)||e,Error(r(306,n,""))}}return n;case 0:return Sd(e,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Zr(s,n.pendingProps),Xg(e,n,s,u,a);case 3:e:{if(Un(n,n.stateNode.containerInfo),e===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,qf(e,n),$o(n,s,null,a);var x=n.memoizedState;if(s=x.cache,ja(n,vn,s),s!==f.cache&&Hf(n,[vn],a,!0),jo(),s=x.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Wg(e,n,s,a);break e}else if(s!==u){u=Ti(Error(r(424)),n),qo(u),n=Wg(e,n,s,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Di(e.firstChild),wn=n,yt=!0,Qa=null,wi=!0,a=H0(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Fr(),s===u){n=Aa(e,n,a);break e}En(e,n,s,a)}n=n.child}return n;case 26:return Ps(e,n),e===null?(a=y_(n.type,null,n.pendingProps,null))?n.memoizedState=a:yt||(n.stateNode=e_(n.type,n.pendingProps,dn.current,n)):n.memoizedState=y_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Hn(n),e===null&&yt&&(s=n.stateNode=v_(n.type,n.pendingProps,dn.current),wn=n,wi=!0,u=en,hr(n.type)?(Mh=u,en=Di(s.firstChild)):en=u),En(e,n,n.pendingProps.children,a),Ps(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&yt&&((u=s=en)&&(s=g1(s,n.type,n.pendingProps,wi),s!==null?(n.stateNode=s,wn=n,en=Di(s.firstChild),wi=!1,u=!0):u=!1),u||Ja(n)),Hn(n),u=n.type,f=n.pendingProps,x=e!==null?e.memoizedProps:null,s=f.children,hh(u,f)?s=null:x!==null&&hh(u,x)&&(n.flags|=32),n.memoizedState!==null&&(u=ed(e,n,fE,null,null,a),$s._currentValue=u),Ps(e,n),En(e,n,s,a),n.child;case 6:return e===null&&yt&&((e=a=en)&&(a=v1(a,n.pendingProps,wi),a!==null?(n.stateNode=a,wn=n,en=null,e=!0):e=!1),e||Ja(n)),null;case 13:return qg(e,n,a);case 4:return Un(n,n.stateNode.containerInfo),s=n.pendingProps,e===null?n.child=qr(n,null,s,a):En(e,n,s,a),n.child;case 11:return zg(e,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ps(e,n),En(e,n,s,a),n.child;case 8:return En(e,n,n.pendingProps.children,a),n.child;case 12:return En(e,n,n.pendingProps.children,a),n.child;case 10:return Kg(e,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,Gr(n),u=On(u),s=s(u),n.flags|=1,En(e,n,s,a),n.child;case 14:return Fg(e,n,n.type,n.pendingProps,a);case 15:return Bg(e,n,n.type,n.pendingProps,a);case 19:return Td(e,n,a);case 31:return xE(e,n,a);case 22:return Hg(e,n,a,n.pendingProps);case 24:return Gr(n),s=On(vn),e===null?(u=kf(),u===null&&(u=jt,f=Gf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Wf(n),ja(n,vn,u)):((e.lanes&a)!==0&&(qf(e,n),$o(n,null,null,a),jo()),u=e.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),ja(n,vn,s)):(s=f.cache,ja(n,vn,s),s!==u.cache&&Hf(n,[vn],a,!0))),En(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=e===null?18882560:18874368:yt&&ru(n),e!==null&&e.memoizedProps.name!==s.name?n.flags|=4194816:Ps(e,n),En(e,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ra(e){e.flags|=4}function Rd(e,n,a,s,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?T_(n,s):T_(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(Nv())e.flags|=8192;else throw Wr=du,Xf}else e.flags&=-16777217}function Jg(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!A_(n))if(Nv())e.flags|=8192;else throw Wr=du,Xf}function Nu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?hs():536870912,e.lanes|=n,Hs|=n)}function rl(e,n){if(!yt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:s.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,s=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=s,e.childLanes=a,n}function EE(e,n,a){var s=n.pendingProps;switch(If(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,s=null,e!==null&&(s=e.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),Ea(vn),Q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ws(n)?Ra(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ff())),tn(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ra(n),f!==null?(tn(n),Jg(n,f)):(tn(n),Rd(n,u,null,s,a))):f?f!==e.memoizedState?(Ra(n),tn(n),Jg(n,f)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==s&&Ra(n),tn(n),Rd(n,u,e,s,a)),null;case 27:if(Vt(n),a=dn.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ra(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return tn(n),n.subtreeFlags&=-33554433,null}e=fn.current,ws(n)?C0(n):(e=v_(u,s,a),n.stateNode=e,Ra(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(Vt(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==s&&Ra(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return tn(n),n.subtreeFlags&=-33554433,null}if(f=fn.current,ws(n))C0(n);else{var x=gl(dn.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?x.createElement("select",{is:s.is}):x.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?x.createElement(u,{is:s.is}):x.createElement(u)}}f[Mn]=n,f[Ln]=s;e:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break e;for(;x.sibling===null;){if(x.return===null||x.return===n)break e;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;e:switch(Fn(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break e;case"img":s=!0;break e;default:s=!1}s&&Ra(n)}}return tn(n),n.subtreeFlags&=-33554433,Rd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==s&&Ra(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(e=dn.current,ws(n)){if(e=n.stateNode,a=n.memoizedProps,s=null,u=wn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}e[Mn]=n,e=!!(e.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||Qv(e.nodeValue,a)),e||Ja(n,!0)}else e=gl(e).createTextNode(s),e[Mn]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(s=ws(n),a!==null){if(e===null){if(!s)throw Error(r(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(r(557));e[Mn]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=Ff(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(ci(n),n):(ci(n),null);if((n.flags&128)!==0)throw Error(r(558))}return tn(n),null;case 13:if(s=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=ws(n),s!==null&&s.dehydrated!==null){if(e===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Mn]=n}else Fr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),u=!1}else u=Ff(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ci(n),n):(ci(n),null)}return ci(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,e=e!==null&&e.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Nu(n,n.updateQueue),tn(n),null);case 4:return Q(),e===null&&lh(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return Ea(n.type),tn(n),null;case 19:if(jf(n),s=n.memoizedState,s===null)return tn(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)rl(s,!1);else{if(pn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=gu(e),f!==null){for(n.flags|=128,rl(s,!1),e=f.updateQueue,n.updateQueue=e,Nu(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)b0(a,e),a=a.sibling;return el(n,In.current&1|2),yt&&ya(n,s.treeForkCount),n.child}e=e.sibling}s.tail!==null&&he()>ku&&(n.flags|=128,u=!0,rl(s,!1),n.lanes=4194304)}else{if(!u)if(e=gu(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Nu(n,e),rl(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!yt)return tn(n),null}else 2*he()-s.renderingStartTime>ku&&a!==536870912&&(n.flags|=128,u=!0,rl(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(e=s.last,e!==null?e.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){e=s.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return s.rendering=e,s.tail=e.sibling,s.renderingStartTime=he(),e.sibling=null,f=In.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||yt?el(n,f):(a=f,at(Pn,n),at(In,a),Vn===null&&(Vn=n)),yt&&ya(n,s.treeForkCount),e}return tn(n),null;case 22:case 23:return ci(n),Qf(),s=n.memoizedState!==null,e!==null?e.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Nu(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),e!==null&&Bt(kr),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ea(vn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(r(156,n.tag))}function bE(e,n){switch(If(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ea(vn),Q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Vt(n),null;case 31:if(n.memoizedState!==null){if(ci(n),n.alternate===null)throw Error(r(340));Fr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ci(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Fr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return jf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Q(),null;case 10:return Ea(n.type),null;case 22:case 23:return ci(n),Qf(),e!==null&&Bt(kr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ea(vn),null;case 25:return null;default:return null}}function jg(e,n){switch(If(n),n.tag){case 3:Ea(vn),Q();break;case 26:case 27:case 5:Vt(n);break;case 4:Q();break;case 31:n.memoizedState!==null&&ci(n);break;case 13:ci(n);break;case 19:jf(n);break;case 10:Ea(n.type);break;case 22:case 23:ci(n),Qf(),e!==null&&Bt(kr);break;case 24:Ea(vn)}}function sl(e,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&e)===e){s=void 0;var f=a.create,x=a.inst;s=f(),x.destroy=s}a=a.next}while(a!==u)}}catch(A){Wt(n,n.return,A)}}function sr(e,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&e)===e){var x=s.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,u=n;var B=a,te=A;try{te()}catch(ce){Wt(u,B,ce)}}}s=s.next}while(s!==f)}}catch(ce){Wt(n,n.return,ce)}}function $g(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{V0(n,a)}catch(s){Wt(e,e.return,s)}}}function ev(e,n,a){a.props=Zr(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(s){Wt(e,n,s)}}function ea(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var s=e.stateNode;break;case 30:var u=e.stateNode,f=_a(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=o_(f)),s=u.ref;break;case 7:if(e.stateNode===null){var x=new mi(e);v(e.child,!1,p1,x,void 0,void 0),e.stateNode=x}s=e.stateNode;break;default:s=e.stateNode}typeof a=="function"?e.refCleanup=a(s):a.current=s}}catch(A){Wt(e,n,A)}}function zn(e,n){var a=e.ref,s=e.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){Wt(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Wt(e,n,u)}else a.current=null}function Uu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)h_(e.stateNode,n[a])}function tv(e){for(var n=e.return;n!==null&&(Cd(n)&&h_(e.stateNode,n.stateNode),!wd(n));)n=n.return}function ol(e){for(var n=e.return;n!==null&&(Cd(n)&&m1(e.stateNode,n.stateNode),!wd(n));)n=n.return}function wd(e){return e.tag===5||e.tag===3||e.tag===27}function Cd(e){return e&&e.tag===7&&e.stateNode!==null}function Dd(e){var n=e.type,a=e.memoizedProps,s=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break e;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){Wt(e,e.return,u)}}function Nd(e,n,a){try{var s=e.stateNode;QE(s,e.type,a,n),s[Ln]=n}catch(u){Wt(e,e.return,u)}}function nv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hr(e.type)||e.tag===4}function Ud(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||nv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ld(e,n,a,s){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ji)),Uu(e,s),lt=!0;else if(u!==4&&(u===27&&(Uu(e,s),s=null,hr(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Ld(e,n,a,s),e=e.sibling;e!==null;)Ld(e,n,a,s),e=e.sibling}function Lu(e,n,a,s){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Uu(e,s),lt=!0;else if(u!==4&&(u===27&&(Uu(e,s),s=null,hr(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Lu(e,n,a,s),e=e.sibling;e!==null;)Lu(e,n,a,s),e=e.sibling}function iv(e){var n=e.stateNode,a=e.memoizedProps;try{for(var s=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Fn(n,s,a),n[Mn]=e,n[Ln]=a}catch(f){Wt(e,e.return,f)}}var Ou=!1,fi=null;function av(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ou=!0)}var ta=null;function rv(){var e=ta;return ta=null,e}var ei=0;function Is(e,n,a,s,u){return ei=0,sv(e.child,n,a,s,u)}function sv(e,n,a,s,u){for(var f=!1;e!==null;){if(e.tag===5){var x=e.stateNode;if(s!==null){var A=gh(x);s.push(A),A.view&&(f=!0)}else f||gh(x).view&&(f=!0);Ou=!0,r_(x,ei===0?n:n+"_"+ei,a),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||sv(e.child,n,a,s,u)&&(f=!0));e=e.sibling}return f}function na(e,n){for(;e!==null;)e.tag===5?s_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||na(e.child,n)),e=e.sibling}function Pu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Pu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Is(e,a,n,null,!1)||na(e.child,!1))}e=e.sibling}}function Od(e,n){if(e.tag===30){var a=e.stateNode,s=e.memoizedProps,u=_a(s,a),f=Sa(s.default,a.paired?s.share:s.enter);f!=="none"?Is(e,u,f,null,!1)?(Pu(e),a.paired||n||Xs(e,s.onEnter)):na(e.child,!1):Pu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Od(e,n),e=e.sibling;else Pu(e)}function Pd(e){if(fi!==null&&fi.size!==0){var n=fi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=Sa(a.default,a.share);if(f!=="none"&&(Is(e,s,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Xs(e,a.onShare)):na(e.child,!1)),n.delete(s),n.size===0)break}}}Pd(e)}e=e.sibling}}}function Id(e){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode),s=fi!==null?fi.get(a):void 0,u=Sa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Is(e,a,u,null,!1)?s!==void 0?(u=e.stateNode,s.paired=u,u.paired=s,fi.delete(a),Xs(e,n.onShare)):Xs(e,n.onExit):na(e.child,!1)),fi!==null&&Pd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Id(e),e=e.sibling;else fi!==null&&Pd(e)}function ov(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=_a(n,e.stateNode);n=Sa(n.default,n.update),e.flags&=-5,n!=="none"&&Is(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ov(e);e=e.sibling}}function zd(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,na(e.child,!1))}zd(e)}e=e.sibling}}function Iu(e){if(e.tag===30)e.stateNode.paired=null,na(e.child,!1),zd(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Iu(e),e=e.sibling;else zd(e)}function lv(e){for(e=e.child;e!==null;)e.tag===30?na(e.child,!1):(e.subtreeFlags&33554432)!==0&&lv(e),e=e.sibling}function Fd(e,n,a,s,u,f,x){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ei<f.length){var te=f[ei],ce=gh(B);(te.view||ce.view)&&(A=!0);var xe;if(xe=(e.flags&4)===0)if(ce.clip)xe=!0;else{xe=te.rect;var J=ce.rect;xe=xe.y!==J.y||xe.x!==J.x||xe.height!==J.height||xe.width!==J.width}xe&&(e.flags|=4),ce.abs?ce=!te.abs:(te=te.rect,ce=ce.rect,ce=te.height!==ce.height||te.width!==ce.width),ce&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&r_(B,ei===0?a:a+"_"+ei,u),A&&(e.flags&4)!==0||(ta===null&&(ta=[]),ta.push(B,ei===0?s:s+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?e.flags|=n.flags&32:Fd(e,n.child,a,s,u,f,x)&&(A=!0));n=n.sibling}return A}function uv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,s=e.stateNode,u=_a(a,s),f=Sa(a.default,a.update),x;x=e.memoizedState,e.memoizedState=null,s=e;var A=e.child;ei=0,u=Fd(s,A,u,u,f,x,!1),(e.flags&4)!==0&&u&&Xs(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&uv(e);e=e.sibling}}var Cn=!1,Ht=!1,ia=!1,Bd=!1,cv=typeof WeakSet=="function"?WeakSet:Set,Dn=null,aa=!1,ll=!1,zu=!1,Hd=!1;function TE(e,n,a){if(e=e.containerInfo,fh=eo,e=p0(e),Af(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else e:{s=(s=e.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,x=u.focusNode;u=u.focusOffset;try{s.nodeType,x.nodeType}catch{s=null;break e}var A=0,B=-1,te=-1,ce=0,xe=0,J=e,oe=null;t:for(;;){for(var He;J!==s||f!==0&&J.nodeType!==3||(B=A+f),J!==x||u!==0&&J.nodeType!==3||(te=A+u),J.nodeType===3&&(A+=J.nodeValue.length),(He=J.firstChild)!==null;)oe=J,J=He;for(;;){if(J===e)break t;if(oe===s&&++ce===f&&(B=A),oe===x&&++xe===u&&(te=A),(He=J.nextSibling)!==null)break;J=oe,oe=J.parentNode}J=He}s=B===-1||te===-1?null:{start:B,end:te}}else s=null}s=s||{start:0,end:0}}else s=null;for(dh={focusedElem:e,selectionRange:s},eo=!1,a=(a&335544064)===a,Dn=n,n=a?9270:1024;Dn!==null;){if(e=Dn,a&&(s=e.deletions,s!==null))for(f=0;f<s.length;f++)a&&Id(s[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&av(e),Fu(a);else{if(e.tag===22){if(s=e.alternate,e.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Id(s),Fu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&av(e),Fu(a);continue}}s=e.child,(e.subtreeFlags&n)!==0&&s!==null?(s.return=e,Dn=s):(a&&ov(e),Fu(a))}}fi=null}function Fu(e){for(;Dn!==null;){var n=Dn,a=e,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var x=Zr(n.type,u);a=f.getSnapshotBeforeUpdate(x,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){Wt(n,n.return,A)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Sh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Sh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=_a(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=Sa(u.default,u.update),u!=="none"&&Is(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Dn=s;break}Dn=n.return}}function fv(e,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ra(e,a),s&4&&sl(5,a);break;case 1:if(ra(e,a),s&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(x){Wt(a,a.return,x)}else{var u=Zr(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(x){Wt(a,a.return,x)}}s&64&&$g(a),s&512&&ea(a,a.return);break;case 3:if(ra(e,a),s&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{V0(e,n)}catch(x){Wt(a,a.return,x)}}break;case 27:n===null&&s&4&&iv(a);case 26:case 5:ra(e,a),n===null&&s&4&&Dd(a),s&512&&ea(a,a.return);break;case 12:ra(e,a);break;case 31:ra(e,a),s&4&&mv(e,a);break;case 13:ra(e,a),s&4&&gv(e,a),s&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=zE.bind(null,a),_1(e,a))));break;case 22:if(s=a.memoizedState!==null||Cn,!s){var f=n!==null&&n.memoizedState!==null||Ht;n=Cn,u=Ht,Cn=s,(Ht=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Bi(e,a,s)):ra(e,a),Cn=n,Ht=u}break;case 30:ra(e,a),s&512&&ea(a,a.return);break;case 7:s&512&&ea(a,a.return);default:ra(e,a)}}function Gd(e,n){for(e=e.child;e!==null;)dv(e,n),e=e.sibling}function dv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Wt(e,e.return,B)}Vd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,lt=!0}catch(B){Wt(e,e.return,B)}break;case 18:try{var A=e.stateNode;n?a_(A,!0):a_(e.stateNode,!1)}catch(B){Wt(e,e.return,B)}break;case 22:case 23:e.memoizedState===null&&Gd(e,n);break;default:Gd(e,n)}}function Vd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,s=n;switch(a.tag){case 4:dv(a,s);break e;case 22:a.memoizedState===null&&Vd(a,s);break e;default:Vd(a,s)}}e=e.sibling}}function hv(e){var n=e.alternate;n!==null&&(e.alternate=null,hv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ue(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sn=null,ti=!1;function zi(e,n,a){for(a=a.child;a!==null;)pv(e,n,a),a=a.sibling}function pv(e,n,a){if(Qe&&typeof Qe.onCommitFiberUnmount=="function")try{Qe.onCommitFiberUnmount(ze,a)}catch{}switch(a.tag){case 26:Ht||zn(a,n),zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ht&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ht||zn(a,n),ol(a);var s=sn,u=ti;hr(a.type)&&(sn=a.stateNode,ti=!1),zi(e,n,a),__(a.stateNode,a.type,a.memoizedProps),sn=s,ti=u;break;case 5:Ht||zn(a,n),ol(a);case 6:if(a.tag===6&&ol(a),s=sn,u=ti,sn=null,zi(e,n,a),sn=s,ti=u,sn!==null)if(ti)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),lt=!0}catch(f){Wt(a,n,f)}else try{sn.removeChild(a.stateNode),lt=!0}catch(f){Wt(a,n,f)}break;case 18:sn!==null&&(ti?(e=sn,i_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),to(e)):i_(sn,a.stateNode));break;case 4:s=sn,u=ti,sn=a.stateNode.containerInfo,ti=!0,zi(e,n,a),sn=s,ti=u;break;case 0:case 11:case 14:case 15:sr(2,a,n),Ht||sr(4,a,n),zi(e,n,a);break;case 1:Ht||(zn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&ev(a,n,s)),zi(e,n,a);break;case 21:zi(e,n,a);break;case 22:Ht=(s=Ht)||a.memoizedState!==null,zi(e,n,a),Ht=s;break;case 30:zn(a,n),zi(e,n,a);break;case 7:Ht||zn(a,n),zi(e,n,a);break;default:zi(e,n,a)}}function mv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{to(e)}catch(a){Wt(n,n.return,a)}}}function gv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{to(e)}catch(a){Wt(n,n.return,a)}}function AE(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new cv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new cv),n;default:throw Error(r(435,e.tag))}}function Bu(e,n){var a=AE(e);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=FE.bind(null,e,s);s.then(u,u)}})}function Kn(e,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],x=e,A=n,B=A;e:for(;B!==null;){switch(B.tag){case 27:if(hr(B.type)){sn=B.stateNode,ti=!1;break e}break;case 5:sn=B.stateNode,ti=!1;break e;case 3:case 4:sn=B.stateNode.containerInfo,ti=!0;break e}B=B.return}if(sn===null)throw Error(r(160));pv(x,A,f),sn=null,ti=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)vv(n,e,a),n=n.sibling}var Fi=null;function vv(e,n,a){var s=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=e.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var x=s[f];x.ref.impl=x.nextImpl}Kn(n,e,a),Qn(e),u&4&&(sr(3,e,e.return),sl(3,e),sr(5,e,e.return));break;case 1:Kn(n,e,a),Qn(e),u&512&&(Ht||s===null||zn(s,s.return)),u&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Fi,Kn(n,e,a),Qn(e),u&512&&(Ht||s===null||zn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=e.memoizedState,s===null)if(a===null)if(e.stateNode===null)if(Cn)e.stateNode=e_(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;t:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ce]||s[Mn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),Fn(s,n,a),s[Mn]=e,Ve(s),n=s;break e;case"link":if(f=b_("link","href",u).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break t}}s=u.createElement(n),Fn(s,n,a),u.head.appendChild(s);break;case"meta":if(f=b_("meta","content",u).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(s=f[x],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break t}}s=u.createElement(n),Fn(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Mn]=e,Ve(s),n=s}e.stateNode=n}else Cn||Ah(f,e.type,e.stateNode);else e.stateNode=E_(f,a,e.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||Ht||n.parentNode.removeChild(n)):u.count--,a===null?Cn||Ah(f,e.type,e.stateNode):E_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Nd(e,e.memoizedProps,s.memoizedProps);break;case 27:Kn(n,e,a),Qn(e),u&512&&(Ht||s===null||zn(s,s.return)),s!==null&&u&4&&Nd(e,e.memoizedProps,s.memoizedProps);break;case 5:if(f=ia,ia=!1,Kn(n,e,a),ia=f,Qn(e),u&512&&(Ht||s===null||zn(s,s.return)),e.flags&32){n=e.stateNode;try{_s(n,""),lt=!0}catch(ce){Wt(e,e.return,ce)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,Nd(e,n,s!==null?s.memoizedProps:n)),u&1024&&(Bd=!0);break;case 6:if(Kn(n,e,a),Qn(e),u&4){if(e.stateNode===null)throw Error(r(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,lt=!0}catch(ce){Wt(e,e.return,ce)}}break;case 3:if(lt=!1,ec=null,f=Fi,Fi=vl(n.containerInfo),Kn(n,e,a),Fi=f,Qn(e),u&4&&s!==null&&s.memoizedState.isDehydrated)try{to(n.containerInfo)}catch(ce){Wt(e,e.return,ce)}Bd&&(Bd=!1,_v(e)),lt=!1;break;case 4:u=ia,ia=Cn,s=Lr(),f=Fi,Fi=vl(e.stateNode.containerInfo),Kn(n,e,a),Qn(e),Fi=f,lt&&ll&&(zu=!0),lt=s,ia=u;break;case 12:Kn(n,e,a),Qn(e);break;case 31:Kn(n,e,a),Qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Bu(e,n)));break;case 13:Kn(n,e,a),Qn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Vu=he()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Bu(e,n)));break;case 22:f=e.memoizedState!==null,x=s!==null&&s.memoizedState!==null;var A=Cn,B=Ht,te=ia;Cn=A||f,ia=te||f,Ht=B||x,Kn(n,e,a),Ht=B,ia=te,Cn=A,Qn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||x||Cn||Ht||(n=x||Ht,a=Cn,s=Ht,Cn=f||Cn,Ht=n,or(e,2),Cn=a,Ht=s),!f&&ia||Gd(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Bu(e,a))));break;case 19:Kn(n,e,a),Qn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Bu(e,n)));break;case 30:u&512&&(Ht||s===null||zn(s,s.return)),u=Lr(),f=ll,x=(a&335544064)===a,A=e.memoizedProps,ll=x&&Sa(A.default,A.update)!=="none",Kn(n,e,a),Qn(e),x&&s!==null&&lt&&(e.flags|=4),ll=f,lt=u;break;case 21:break;case 7:u&512&&(Ht||s===null||zn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=e);default:Kn(n,e,a),Qn(e)}}function Qn(e){var n=e.flags;if(n&2){try{for(var a,s=e.return;s!==null;){if(nv(s)){a=s;break}s=s.return}s=null;for(var u=e.return;u!==null;){if(Cd(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(wd(u))break;u=u.return}var x=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var A=a.stateNode,B=Ud(e);Lu(e,B,A,x);break;case 5:var te=a.stateNode;a.flags&32&&(_s(te,""),a.flags&=-33);var ce=Ud(e);Lu(e,ce,te,x);break;case 3:case 4:var xe=a.stateNode.containerInfo,J=Ud(e);Ld(e,J,xe,x);break;default:throw Error(r(161))}}catch(oe){Wt(e,e.return,oe)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function _v(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;_v(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,eo=!0,n.reset(),eo=!1),e=e.sibling}}function zs(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Sv(n,e),n=n.sibling;else uv(n)}function Sv(e,n){var a=e.alternate;if(a===null)Od(e,!1);else switch(e.tag){case 3:if(Hd=aa=!1,rv(),zs(n,e),!aa&&!zu){if(e=ta,e!==null)for(var s=0;s<e.length;s+=3){a=e[s];var u=e[s+1];s_(a,e[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Hd=!0}ta=null;break;case 5:zs(n,e);break;case 4:s=aa,aa=!1,zs(n,e),aa&&(zu=!0),aa=s;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Od(e,!1):zs(n,e));break;case 30:s=aa,u=rv(),aa=!1,zs(n,e),aa&&(e.flags|=4);var f=e.memoizedProps,x=e.stateNode;n=_a(f,x),x=_a(a.memoizedProps,x);var A=Sa(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ei=0,n=Fd(e,a,n,x,A,f,!0),ei!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Xs(e,e.memoizedProps.onUpdate),ta=u):u!==null&&(u.push.apply(u,ta),ta=u),aa=(e.flags&32)!==0?!0:s;break;default:zs(n,e)}}function ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)fv(e,n.alternate,n),n=n.sibling}function or(e,n){for(e=e.child;e!==null;){var a=e,s=n;switch(a.tag){case 0:case 11:case 14:case 15:sr(4,a,a.return),or(a,s);break;case 1:zn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&ev(a,a.return,u),or(a,s);break;case 27:(s&2)!==0&&__(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||ol(a),or(a,s);break;case 6:ol(a);break;case 26:zn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ht||u.parentNode.removeChild(u),or(a,s);break;case 22:a.memoizedState===null&&or(a,s);break;case 30:zn(a,a.return),or(a,s);break;case 7:zn(a,a.return);default:or(a,s)}e=e.sibling}}function Bi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=e,f=n,x=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Bi(u,f,a),sl(4,f);break;case 1:if(Bi(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ce){Wt(s,s.return,ce)}if(s=f,u=s.updateQueue,u!==null){var B=s.stateNode;try{var te=u.shared.hiddenCallbacks;if(te!==null)for(u.shared.hiddenCallbacks=null,u=0;u<te.length;u++)G0(te[u],B)}catch(ce){Wt(s,s.return,ce)}}A&&x&64&&$g(f),ea(f,f.return);break;case 27:(a&2)!==0&&iv(f);case 5:f.tag!==5&&f.tag!==27||tv(f),Bi(u,f,a),A&&s===null&&x&4&&Dd(f),ea(f,f.return);break;case 6:tv(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Cn||Ah(vl(B.ownerDocument),f.type,B),Bi(u,f,a),A&&s===null&&x&4&&Dd(f),ea(f,f.return);break;case 12:Bi(u,f,a);break;case 31:Bi(u,f,a),A&&x&4&&mv(u,f);break;case 13:Bi(u,f,a),A&&x&4&&gv(u,f);break;case 22:f.memoizedState===null&&Bi(u,f,a),ea(f,f.return);break;case 30:Bi(u,f,a),ea(f,f.return);break;case 7:ea(f,f.return);default:Bi(u,f,a)}n=n.sibling}}function kd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Yo(a))}function Xd(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Yo(e))}function Ci(e,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)xv(e,n,a,s),n=n.sibling;else u&&lv(n)}function xv(e,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Iu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ci(e,n,a,s),f&2048&&sl(9,n);break;case 1:Ci(e,n,a,s);break;case 3:Ci(e,n,a,s),u&&Hd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Yo(f)));break;case 12:if(f&2048){Ci(e,n,a,s),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,B=x.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(te){Wt(n,n.return,te)}}else Ci(e,n,a,s);break;case 31:Ci(e,n,a,s);break;case 13:Ci(e,n,a,s);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(u&&A!==null&&A.memoizedState===null&&Iu(A),x._visibility&2?Ci(e,n,a,s):ul(e,n)):(u&&A!==null&&A.memoizedState!==null&&Iu(n),x._visibility&2?Ci(e,n,a,s):(x._visibility|=2,Fs(e,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&kd(A,n);break;case 24:Ci(e,n,a,s),f&2048&&Xd(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(na(f.child,!0),na(n.child,!0))),Ci(e,n,a,s);break;default:Ci(e,n,a,s)}}function Fs(e,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,x=n,A=a,B=s,te=x.flags;switch(x.tag){case 0:case 11:case 15:Fs(f,x,A,B,u),sl(8,x);break;case 23:break;case 22:var ce=x.stateNode;x.memoizedState!==null?ce._visibility&2?Fs(f,x,A,B,u):ul(f,x):(ce._visibility|=2,Fs(f,x,A,B,u)),u&&te&2048&&kd(x.alternate,x);break;case 24:Fs(f,x,A,B,u),u&&te&2048&&Xd(x.alternate,x);break;default:Fs(f,x,A,B,u)}n=n.sibling}}function ul(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,s=n,u=s.flags;switch(s.tag){case 22:ul(a,s),u&2048&&kd(s.alternate,s);break;case 24:ul(a,s),u&2048&&Xd(s.alternate,s);break;default:ul(a,s)}n=n.sibling}}var Kr=8192;function Qr(e,n,a){if(e.subtreeFlags&Kr)for(e=e.child;e!==null;)yv(e,n,a),e=e.sibling}function yv(e,n,a){switch(e.tag){case 26:Qr(e,n,a),e.flags&Kr&&(e.memoizedState!==null?U1(a,Fi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&w_(a,e)));break;case 5:Qr(e,n,a),e.flags&Kr&&(e=e.stateNode,(n&335544128)===n&&w_(a,e));break;case 3:case 4:var s=Fi;Fi=vl(e.stateNode.containerInfo),Qr(e,n,a),Fi=s;break;case 22:e.memoizedState===null&&(s=e.alternate,s!==null&&s.memoizedState!==null?(s=Kr,Kr=16777216,Qr(e,n,a),Kr=s):Qr(e,n,a));break;case 30:if((e.flags&Kr)!==0&&(s=e.memoizedProps.name,s!=null&&s!=="auto")){var u=e.stateNode;u.paired=null,fi===null&&(fi=new Map),fi.set(s,u)}Qr(e,n,a);break;default:Qr(e,n,a)}}function Mv(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function cl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Dn=s,bv(s,e)}Mv(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ev(e),e=e.sibling}function Ev(e){switch(e.tag){case 0:case 11:case 15:cl(e),e.flags&2048&&sr(9,e,e.return);break;case 3:cl(e);break;case 12:cl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Hu(e)):cl(e);break;default:cl(e)}}function Hu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Dn=s,bv(s,e)}Mv(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:sr(8,n,n.return),Hu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Hu(n));break;default:Hu(n)}e=e.sibling}}function bv(e,n){for(;Dn!==null;){var a=Dn;switch(a.tag){case 0:case 11:case 15:sr(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Yo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Dn=s;else e:for(a=e;Dn!==null;){s=Dn;var u=s.sibling,f=s.return;if(hv(s),s===a){Dn=null;break e}if(u!==null){u.return=f,Dn=u;break e}Dn=f}}}var RE={getCacheForType:function(e){var n=On(vn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return On(vn).controller.signal}},wE=typeof WeakMap=="function"?WeakMap:Map,It=0,jt=null,Tt=null,Rt=0,Xt=0,di=null,lr=!1,Bs=!1,Wd=!1,wa=0,pn=0,ur=0,Jr=0,Gu=0,hi=0,Hs=0,fl=null,ni=null,qd=!1,Vu=0,Tv=0,ku=1/0,Xu=null,cr=null,cn=0,Hi=null,jr=null,sa=0,Yd=0,Zd=null,Av=null,Gs=null,Vs=null,ks=null,dl=0,Wu=null;function pi(){return(It&2)!==0&&Rt!==0?Rt&-Rt:Me.T!==null?ah():Po()}function Rv(){if(hi===0)if((Rt&536870912)===0||yt){var e=Gn;Gn<<=1,(Gn&3932160)===0&&(Gn=262144),hi=e}else hi=536870912;return e=Pn.current,e!==null&&(e.flags|=32),hi}function Xs(e,n){if(n!=null){var a=e.stateNode,s=a.ref;s===null&&(s=a.ref=o_(_a(e.memoizedProps,a))),Vs===null&&(Vs=[]),Vs.push(n.bind(null,s))}}function ii(e,n,a){(e===jt&&(Xt===2||Xt===9)||e.cancelPendingCommit!==null)&&(Ws(e,0),fr(e,Rt,hi,!1)),Wa(e,a),((It&2)===0||e!==jt)&&(e===jt&&((It&2)===0&&(Jr|=a),pn===4&&fr(e,Rt,hi,!1)),oa(e))}function wv(e,n,a){if((It&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Xa(e,n),u=s?NE(e,n):Qd(e,n,!0),f=s;do{if(u===0){Bs&&!s&&fr(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!CE(a)){u=Qd(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var x=0;else x=e.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;e:{var A=e;u=fl;var B=A.current.memoizedState.isDehydrated;if(B&&(Ws(A,x).flags|=256),x=Qd(A,x,!1),x!==2&&x!==6){if(Wd&&!B){A.errorRecoveryDisabledLanes|=f,Jr|=f,u=4;break e}f=ni,ni=u,f!==null&&(ni===null?ni=f:ni.push.apply(ni,f))}u=x}if(f=!1,u!==2)continue}}if(u===1){Ws(e,0),fr(e,n,0,!0);break}e:{switch(s=e,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fr(s,n,hi,!lr);break e;case 2:ni=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Vu+300-he(),10<u)){if(fr(s,n,hi,!lr),ds(s,0,!0)!==0)break e;sa=n,s.timeoutHandle=mh(Cv.bind(null,s,a,ni,Xu,qd,n,hi,Jr,Hs,lr,f,"Throttled",-0,0),u);break e}Cv(s,a,ni,Xu,qd,n,hi,Jr,Hs,lr,f,null,-0,0)}}break}while(!0);oa(e)}function Cv(e,n,a,s,u,f,x,A,B,te,ce,xe,J,oe){e.timeoutHandle=-1;var He=n.subtreeFlags,Ke=(f&335544064)===f;if(xe=null,(Ke||He&8192||(He&16785408)===16785408)&&(xe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},fi=null,yv(n,f,xe),Ke&&(He=xe,Ke=e.containerInfo,Ke=(Ke.nodeType===9?Ke:Ke.ownerDocument).__reactViewTransition,Ke!=null&&(He.count++,He.waitingForViewTransition=!0,He=xl.bind(He),Ke.finished.then(He,He))),He=(f&62914560)===f?Vu-he():(f&4194048)===f?Tv-he():0,He=L1(xe,He),He!==null)){sa=f,e.cancelPendingCommit=He(zv.bind(null,e,n,f,a,s,u,x,A,B,te,ce,xe,null,J,oe)),fr(e,f,x,!te);return}zv(e,n,f,a,s,u,x,A,B,te,ce,xe)}function CE(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ui(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fr(e,n,a,s){n=No(e,n),n&=~Gu,n&=~Jr,e.suspendedLanes|=n,e.pingedLanes&=~n,s&&(e.warmLanes|=n),s=e.expirationTimes;for(var u=n;0<u;){var f=31-tt(u),x=1<<f;s[f]=-1,u&=~x}a!==0&&Uo(e,a,n)}function qu(){return(It&6)===0?(hl(0),!1):!0}function Kd(){if(Tt!==null){if(Xt===0)var e=Tt.return;else e=Tt,Ma=Br=null,id(e),Ns=null,Qo=0,e=Tt;for(;e!==null;)jg(e.alternate,e),e=e.return;Tt=null}}function Ws(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,$E(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),sa=0,Kd(),jt=e,Tt=a=xa(e.current,null),Rt=n,Xt=0,di=null,lr=!1,Bs=Xa(e,n),Wd=!1,Hs=hi=Gu=Jr=ur=pn=0,ni=fl=null,qd=!1,wa=No(e,n),eu(),a}function Dv(e,n){vt=null,Me.H=Tu,n===Ds||n===fu?(n=z0(),Xt=3):n===Xf?(n=z0(),Xt=4):Xt=n===_d?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Tt===null&&(pn=1,Au(e,Ti(n,e.current)))}function Nv(){var e=Pn.current;return e===null?!0:(Rt&4194048)===Rt?Vn===null:(Rt&62914560)===Rt||(Rt&536870912)!==0?e===Vn:!1}function Uv(){var e=Me.H;return Me.H=Tu,e===null?Tu:e}function Lv(){var e=Me.A;return Me.A=RE,e}function Yu(){pn=4,lr||(Rt&4194048)!==Rt&&Pn.current!==null||(Bs=!0),(ur&134217727)===0&&(Jr&134217727)===0||jt===null||fr(jt,Rt,hi,!1)}function Qd(e,n,a){var s=It;It|=2;var u=Uv(),f=Lv();(jt!==e||Rt!==n)&&(Xu=null,Ws(e,n)),n=!1;var x=pn;e:do try{if(Xt!==0&&Tt!==null){var A=Tt,B=di;switch(Xt){case 8:Kd(),x=6;break e;case 3:case 2:case 9:case 6:Pn.current===null&&(n=!0);var te=Xt;if(Xt=0,di=null,qs(e,A,B,te),a&&Bs){x=0;break e}break;default:te=Xt,Xt=0,di=null,qs(e,A,B,te)}}DE(),x=pn;break}catch(ce){Dv(e,ce)}while(!0);return n&&e.shellSuspendCounter++,Ma=Br=null,It=s,Me.H=u,Me.A=f,Tt===null&&(jt=null,Rt=0,eu()),x}function DE(){for(;Tt!==null;)Ov(Tt)}function NE(e,n){var a=It;It|=2;var s=Uv(),u=Lv();jt!==e||Rt!==n?(Xu=null,ku=he()+500,Ws(e,n)):Bs=Xa(e,n);e:do try{if(Xt!==0&&Tt!==null){n=Tt;var f=di;t:switch(Xt){case 1:Xt=0,di=null,qs(e,n,f,1);break;case 2:case 9:if(P0(f)){Xt=0,di=null,Pv(n);break}n=function(){Xt!==2&&Xt!==9||jt!==e||(Xt=7),oa(e)},f.then(n,n);break e;case 3:Xt=7;break e;case 4:Xt=5;break e;case 7:P0(f)?(Xt=0,di=null,Pv(n)):(Xt=0,di=null,qs(e,n,f,7));break;case 5:var x=null;switch(Tt.tag){case 26:x=Tt.memoizedState;case 5:case 27:var A=Tt;if(x?A_(x):A.stateNode.complete){Xt=0,di=null;var B=A.sibling;if(B!==null)Tt=B;else{var te=A.return;te!==null?(Tt=te,Zu(te)):Tt=null}break t}}Xt=0,di=null,qs(e,n,f,5);break;case 6:Xt=0,di=null,qs(e,n,f,6);break;case 8:Kd(),pn=6;break e;default:throw Error(r(462))}}UE();break}catch(ce){Dv(e,ce)}while(!0);return Ma=Br=null,Me.H=s,Me.A=u,It=a,Tt!==null?0:(jt=null,Rt=0,eu(),pn)}function UE(){for(;Tt!==null&&!De();)Ov(Tt)}function Ov(e){var n=Qg(e.alternate,e,wa);e.memoizedProps=e.pendingProps,n===null?Zu(e):Tt=n}function Pv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=kg(a,n,n.pendingProps,n.type,void 0,Rt);break;case 11:n=kg(a,n,n.pendingProps,n.type.render,n.ref,Rt);break;case 5:id(n);var s=n;s===wn&&(yt?(su(s),s.tag===5&&s.stateNode!=null&&(en=s.stateNode)):(su(s),yt=!0));default:jg(a,n),n=Tt=b0(n,wa),n=Qg(a,n,wa)}e.memoizedProps=e.pendingProps,n===null?Zu(e):Tt=n}function qs(e,n,a,s){Ma=Br=null,id(n),Ns=null,Qo=0;var u=n.return;try{if(SE(e,u,n,a,Rt)){pn=1,Au(e,Ti(a,e.current)),Tt=null;return}}catch(f){if(u!==null)throw Tt=u,f;pn=1,Au(e,Ti(a,e.current)),Tt=null;return}n.flags&32768?(yt||s===1?e=!0:Bs||(Rt&536870912)!==0?e=!1:(lr=e=!0,(s===2||s===9||s===3||s===6)&&(s=Pn.current,s!==null&&s.tag===13&&(s.flags|=16384))),Iv(n,e)):Zu(n)}function Zu(e){var n=e;do{if((n.flags&32768)!==0){Iv(n,lr);return}e=n.return;var a=EE(n.alternate,n,wa);if(a!==null){Tt=a;return}if(n=n.sibling,n!==null){Tt=n;return}Tt=n=e}while(n!==null);pn===0&&(pn=5)}function Iv(e,n){do{var a=bE(e.alternate,e);if(a!==null){a.flags&=32767,Tt=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){Tt=e;return}Tt=e=a}while(e!==null);pn=6,Tt=null}function zv(e,n,a,s,u,f,x,A,B,te,ce,xe){e.cancelPendingCommit=null;do Ku();while(cn!==0);if((It&6)!==0)throw Error(r(327));if(n!==null){if(n===e.current)throw Error(r(177));e===jt&&(Tt=jt=null,Rt=0),jr=n,Hi=e,sa=a,Zd=u,Av=s,LE(e,n,a,x,A,B,xe)}}function LE(e,n,a,s,u,f,x){var A=n.lanes|n.childLanes;if(Yd=A,A|=Nf,ms(e,a,A,s,u,f),Vs=null,(a&335544064)===a?(ks=oE(e),s=10262):(ks=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(e.callbackNode=null,e.callbackPriority=0,BE(H,function(){return eh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ou=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Me.T,Me.T=null,u=we.p,we.p=2,f=It,It|=4;try{TE(e,n,a)}finally{It=f,we.p=u,Me.T=s}}cn=1,Ou?Gs=r1(x,e.containerInfo,ks,Jd,jd,PE,$d,eh,OE):(Jd(),jd(),$d())}function OE(e){if(cn!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function PE(){cn===3&&(cn=0,Sv(jr,Hi),cn=4)}function Jd(){if(cn===1){cn=0;var e=Hi,n=jr,a=sa,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Me.T,Me.T=null;var u=we.p;we.p=2;var f=It;It|=4;try{ll=zu=!1,vv(n,e,a),a=dh;var x=p0(e.containerInfo),A=a.focusedElem,B=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&h0(A.ownerDocument.documentElement,A)){if(B!==null&&Af(A)){var te=B.start,ce=B.end;if(ce===void 0&&(ce=te),"selectionStart"in A)A.selectionStart=te,A.selectionEnd=Math.min(ce,A.value.length);else{var xe=A.ownerDocument||document,J=xe&&xe.defaultView||window;if(J.getSelection){var oe=J.getSelection(),He=A.textContent.length,Ke=Math.min(B.start,He),_t=B.end===void 0?Ke:Math.min(B.end,He);!oe.extend&&Ke>_t&&(x=_t,_t=Ke,Ke=x);var $=d0(A,Ke),q=d0(A,_t);if($&&q&&(oe.rangeCount!==1||oe.anchorNode!==$.node||oe.anchorOffset!==$.offset||oe.focusNode!==q.node||oe.focusOffset!==q.offset)){var ae=xe.createRange();ae.setStart($.node,$.offset),oe.removeAllRanges(),Ke>_t?(oe.addRange(ae),oe.extend(q.node,q.offset)):(ae.setEnd(q.node,q.offset),oe.addRange(ae))}}}}for(xe=[],oe=A;oe=oe.parentNode;)oe.nodeType===1&&xe.push({element:oe,left:oe.scrollLeft,top:oe.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<xe.length;A++){var _e=xe[A];_e.element.scrollLeft=_e.left,_e.element.scrollTop=_e.top}}eo=!!fh,dh=fh=null}finally{It=f,we.p=u,Me.T=s}}e.current=n,cn=2}}function jd(){if(cn===2){cn=0;var e=Hi,n=jr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Me.T,Me.T=null;var s=we.p;we.p=2;var u=It;It|=4;try{fv(e,n.alternate,n)}finally{It=u,we.p=s,Me.T=a}}cn=3}}function $d(){if(cn===4||cn===3){cn=0;var e=Gs;Gs=null,Ie();var n=Hi,a=jr,s=sa,u=Av,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?cn=5:(cn=0,jr=Hi=null,Fv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(cr=null),gs(s),a=a.stateNode,Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(ze,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Me.T,f=we.p,we.p=2,Me.T=null;try{for(var x=n.onRecoverableError,A=0;A<u.length;A++){var B=u[A];x(B.value,{componentStack:B.stack})}}finally{Me.T=a,we.p=f}}if(u=Vs,x=ks,ks=null,u!==null&&(Vs=null,x===null&&(x=[]),e!==null))for(B=0;B<u.length;B++)a=(0,u[B])(x),a!==void 0&&e.finished.finally(a);(sa&3)!==0&&Ku(),oa(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Wu?dl++:(dl=0,Wu=n):(dl=0,Wu=null),hl(0)}}function Fv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Yo(n)))}function Ku(){return Gs!==null&&(Gs.skipTransition(),Gs=null),Jd(),jd(),$d(),eh()}function eh(){if(cn!==5)return!1;var e=Hi,n=Yd;Yd=0;var a=gs(sa),s=Me.T,u=we.p;try{we.p=32>a?32:a,Me.T=null,a=Zd,Zd=null;var f=Hi,x=sa;if(cn=0,jr=Hi=null,sa=0,(It&6)!==0)throw Error(r(331));var A=It;if(It|=4,Ev(f.current),xv(f,f.current,x,a),It=A,hl(0,!1),Qe&&typeof Qe.onPostCommitFiberRoot=="function")try{Qe.onPostCommitFiberRoot(ze,f)}catch{}return!0}finally{we.p=u,Me.T=s,Fv(e,n)}}function Bv(e,n,a){n=Ti(a,n),n=vd(e.stateNode,n,2),e=nr(e,n,2),e!==null&&(Wa(e,2),oa(e))}function Wt(e,n,a){if(e.tag===3)Bv(e,e,a);else for(;n!==null;){if(n.tag===3){Bv(n,e,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(cr===null||!cr.has(s))){e=Ti(a,e),a=Pg(2),s=nr(n,a,2),s!==null&&(Ig(a,s,n,e),Wa(s,2),oa(s));break}}n=n.return}}function th(e,n,a){var s=e.pingCache;if(s===null){s=e.pingCache=new wE;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Wd=!0,u.add(a),e=IE.bind(null,e,n,a),n.then(e,e))}function IE(e,n,a){var s=e.pingCache;s!==null&&s.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,jt===e&&(Rt&a)===a&&((pn===4||pn===3&&(Rt&62914560)===Rt&&300>he()-Vu)&&(It&2)===0?Ws(e,0):Gu|=a,Hs===Rt&&(Hs=0)),oa(e)}function Hv(e,n){n===0&&(n=hs()),e=Ir(e,n),e!==null&&(Wa(e,n),oa(e))}function zE(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Hv(e,a)}function FE(e,n){var a=0;switch(e.tag){case 31:case 13:var s=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=e.stateNode;break;case 22:s=e.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),Hv(e,a)}function BE(e,n){return be(e,n)}var Ys=null,Zs=null,nh=!1,Qu=!1,ih=!1,dr=0;function oa(e){e!==Zs&&e.next===null&&(Zs===null?Ys=Zs=e:Zs=Zs.next=e),Qu=!0,nh||(nh=!0,GE())}function hl(e,n){if(!ih&&Qu){ih=!0;do for(var a=!1,s=Ys;s!==null;){if(e!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var x=s.suspendedLanes,A=s.pingedLanes;f=(1<<31-tt(42|e)+1)-1,f&=u&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Xv(s,f))}else f=Rt,f=ds(s,s===jt?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Xa(s,f)||(a=!0,Xv(s,f));s=s.next}while(a);ih=!1}}function HE(){Gv()}function Gv(){Qu=nh=!1;var e=0;dr!==0&&jE()&&(e=dr);for(var n=he(),a=null,s=Ys;s!==null;){var u=s.next,f=Vv(s,n);f===0?(s.next=null,a===null?Ys=u:a.next=u,u===null&&(Zs=a)):(a=s,(e!==0||(f&3)!==0)&&(Qu=!0)),s=u}cn!==0&&cn!==5||hl(e),dr!==0&&(dr=0)}function Vv(e,n){for(var a=e.suspendedLanes,s=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var x=31-tt(f),A=1<<x,B=u[x];B===-1?((A&a)===0||(A&s)!==0)&&(u[x]=ma(A,n)):B<=n&&(e.expiredLanes|=A),f&=~A}if(n=jt,a=Rt,a=ds(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s=e.callbackNode,a===0||e===n&&(Xt===2||Xt===9)||e.cancelPendingCommit!==null)return s!==null&&s!==null&&Se(s),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Xa(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(s!==null&&Se(s),gs(a)){case 2:case 8:a=Ye;break;case 32:a=H;break;case 268435456:a=Te;break;default:a=H}return s=kv.bind(null,e),a=be(a,s),e.callbackPriority=n,e.callbackNode=a,n}return s!==null&&s!==null&&Se(s),e.callbackPriority=2,e.callbackNode=null,2}function kv(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ku()&&e.callbackNode!==a)return null;var s=Rt;return s=ds(e,e===jt?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),s===0?null:(wv(e,s,n),Vv(e,he()),e.callbackNode!=null&&e.callbackNode===a?kv.bind(null,e):null)}function Xv(e,n){if(Ku())return null;wv(e,n,!0)}function GE(){e1(function(){(It&6)!==0?be(Ne,HE):Gv()})}function ah(){if(dr===0){var e=Vr;e===0&&(e=nn,nn<<=1,(nn&261888)===0&&(nn=256)),dr=e}return dr}function Wv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ql(e)}function VE(e,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=Wv((u[Ln]||null).action),x=s.submitter;x&&(n=(n=x[Ln]||null)?Wv(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new Ql("action","action",null,s,u);e.push({event:A,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(dr!==0){var B=new FormData(u,x);dd(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(A.preventDefault(),B=new FormData(u,x),dd(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var rh=0;rh<Df.length;rh++){var sh=Df[rh],kE=sh.toLowerCase(),XE=sh[0].toUpperCase()+sh.slice(1);Ii(kE,"on"+XE)}Ii(v0,"onAnimationEnd"),Ii(_0,"onAnimationIteration"),Ii(S0,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii($M,"onTransitionRun"),Ii(eE,"onTransitionStart"),Ii(tE,"onTransitionCancel"),Ii(x0,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),Dt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(pl));function qv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var s=e[a],u=s.event;s=s.listeners;e:{var f=void 0;if(n)for(var x=s.length-1;0<=x;x--){var A=s[x],B=A.instance,te=A.currentTarget;if(A=A.listener,B!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=te;try{f(u)}catch(ce){$l(ce)}u.currentTarget=null,f=B}else for(x=0;x<s.length;x++){if(A=s[x],B=A.instance,te=A.currentTarget,A=A.listener,B!==f&&u.isPropagationStopped())break e;f=A,u.currentTarget=te;try{f(u)}catch(ce){$l(ce)}u.currentTarget=null,f=B}}}}function At(e,n){var a=n[Y];a===void 0&&(a=n[Y]=new Set);var s=e+"__bubble";a.has(s)||(Yv(n,e,2,!1),a.add(s))}function oh(e,n,a){var s=0;n&&(s|=4),Yv(a,e,s,n)}var Ju="_reactListening"+Math.random().toString(36).slice(2);function lh(e){if(!e[Ju]){e[Ju]=!0,an.forEach(function(a){a!=="selectionchange"&&(WE.has(a)||oh(a,!1,e),oh(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ju]||(n[Ju]=!0,oh("selectionchange",!1,n))}}function Yv(e,n,a,s){switch(I_(n)){case 2:var u=z1;break;case 8:u=F1;break;default:u=wh}a=u.bind(null,n,a,e),u=void 0,!gf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function uh(e,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)e:for(;;){if(s===null)return;var x=s.tag;if(x===3||x===4){var A=s.stateNode.containerInfo;if(A===u)break;if(x===4)for(x=s.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===u)return;x=x.return}for(;A!==null;){if(x=Be(A),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){s=f=x;continue e}A=A.parentNode}}s=s.return}Ym(function(){var te=f,ce=pf(a),xe=[];e:{var J=y0.get(e);if(J!==void 0){var oe=Ql,He=e;switch(e){case"keypress":if(Zl(a)===0)break e;case"keydown":case"keyup":oe=CM;break;case"focusin":He="focus",oe=xf;break;case"focusout":He="blur",oe=xf;break;case"beforeblur":case"afterblur":oe=xf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":oe=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":oe=vM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":oe=OM;break;case v0:case _0:case S0:oe=xM;break;case x0:oe=IM;break;case"scroll":case"scrollend":oe=mM;break;case"wheel":oe=FM;break;case"copy":case"cut":case"paste":oe=MM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":oe=jm;break;case"submit":oe=UM;break;case"toggle":case"beforetoggle":oe=HM}var Ke=(n&4)!==0,_t=!Ke&&(e==="scroll"||e==="scrollend"),$=Ke?J!==null?J+"Capture":null:J;Ke=[];for(var q=te,ae;q!==null;){var _e=q;if(ae=_e.stateNode,_e=_e.tag,_e!==5&&_e!==26&&_e!==27||ae===null||$===null||(_e=Io(q,$),_e!=null&&Ke.push(ml(q,_e,ae))),_t)break;q=q.return}0<Ke.length&&(J=new oe(J,He,null,a,ce),xe.push({event:J,listeners:Ke}))}}if((n&7)===0){e:{if(oe=e==="mouseover"||e==="pointerover",J=e==="mouseout"||e==="pointerout",oe&&a!==hf&&(He=a.relatedTarget||a.fromElement)&&(Be(He)||He[w]))break e;(J||oe)&&(He=ce.window===ce?ce:(oe=ce.ownerDocument)?oe.defaultView||oe.parentWindow:window,J?(oe=a.relatedTarget||a.toElement,J=te,oe=oe?Be(oe):null,oe!==null&&(_t=c(oe),Ke=oe.tag,oe!==_t||Ke!==5&&Ke!==27&&Ke!==6)&&(oe=null)):(J=null,oe=te),J!==oe&&(Ke=Qm,_e="onMouseLeave",$="onMouseEnter",q="mouse",(e==="pointerout"||e==="pointerover")&&(Ke=jm,_e="onPointerLeave",$="onPointerEnter",q="pointer"),_t=J==null?He:nt(J),ae=oe==null?He:nt(oe),He=new Ke(_e,q+"leave",J,a,ce),He.target=_t,He.relatedTarget=ae,_e=null,Be(ce)===te&&(Ke=new Ke($,q+"enter",oe,a,ce),Ke.target=ae,Ke.relatedTarget=_t,_e=Ke),_t=_e,Ke=J&&oe?L(J,oe,qE):null,J!==null&&Zv(xe,He,J,Ke,!1),oe!==null&&_t!==null&&Zv(xe,_t,oe,Ke,!0)))}e:{if(J=te?nt(te):window,oe=J.nodeName&&J.nodeName.toLowerCase(),oe==="select"||oe==="input"&&J.type==="file")var qe=s0;else if(a0(J))if(o0)qe=QM;else{qe=ZM;var wt=YM}else oe=J.nodeName,!oe||oe.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?te&&df(te.elementType)&&(qe=s0):qe=KM;if(qe&&(qe=qe(e,te))){r0(xe,qe,a,ce);break e}wt&&wt(e,J,te)}switch(wt=te?nt(te):window,e){case"focusin":(a0(wt)||wt.contentEditable==="true")&&(Ms=wt,Rf=te,Xo=null);break;case"focusout":Xo=Rf=Ms=null;break;case"mousedown":wf=!0;break;case"contextmenu":case"mouseup":case"dragend":wf=!1,m0(xe,a,ce);break;case"selectionchange":if(jM)break;case"keydown":case"keyup":m0(xe,a,ce)}var et;if(Mf)e:{switch(e){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else ys?n0(e,a)&&(st="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(st="onCompositionStart");st&&($m&&a.locale!=="ko"&&(ys||st!=="onCompositionStart"?st==="onCompositionEnd"&&ys&&(et=Zm()):(Ya=ce,vf="value"in Ya?Ya.value:Ya.textContent,ys=!0)),wt=ju(te,st),0<wt.length&&(st=new Jm(st,e,null,a,ce),xe.push({event:st,listeners:wt}),et?st.data=et:(et=i0(a),et!==null&&(st.data=et)))),(et=VM?kM(e,a):XM(e,a))&&(st=ju(te,"onBeforeInput"),0<st.length&&(wt=new Jm("onBeforeInput","beforeinput",null,a,ce),xe.push({event:wt,listeners:st}),wt.data=et)),VE(xe,e,te,a,ce)}qv(xe,n)})}function ml(e,n,a){return{instance:e,listener:n,currentTarget:a}}function ju(e,n){for(var a=n+"Capture",s=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Io(e,a),u!=null&&s.unshift(ml(e,u,f)),u=Io(e,n),u!=null&&s.push(ml(e,u,f))),e.tag===3)return s;e=e.return}return[]}function qE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zv(e,n,a,s,u){for(var f=n._reactName,x=[];a!==null&&a!==s;){var A=a,B=A.alternate,te=A.stateNode;if(A=A.tag,B!==null&&B===s)break;A!==5&&A!==26&&A!==27||te===null||(B=te,u?(te=Io(a,f),te!=null&&x.unshift(ml(a,te,B))):u||(te=Io(a,f),te!=null&&x.push(ml(a,te,B)))),a=a.return}x.length!==0&&e.push({event:n,listeners:x})}var YE=/\r\n?/g,ZE=/\u0000|\uFFFD/g;function Kv(e){return(typeof e=="string"?e:""+e).replace(YE,`
`).replace(ZE,"")}function Qv(e,n){return n=Kv(n),Kv(e)===n}function qt(e,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||_s(e,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&_s(e,""+s);else return;break;case"className":Mi(e,"class",s);break;case"tabIndex":Mi(e,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Mi(e,a,s);break;case"style":Wm(e,s,f);return;case"data":if(n!=="object"){Mi(e,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=ql(s),e.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&qt(e,n,"name",u.name,u,null),qt(e,n,"formEncType",u.formEncType,u,null),qt(e,n,"formMethod",u.formMethod,u,null),qt(e,n,"formTarget",u.formTarget,u,null)):(qt(e,n,"encType",u.encType,u,null),qt(e,n,"method",u.method,u,null),qt(e,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){e.removeAttribute(a);break}s=ql(s),e.setAttribute(a,s);break;case"onClick":s!=null&&(e.onclick=Ji);return;case"onScroll":s!=null&&At("scroll",e);return;case"onScrollEnd":s!=null&&At("scrollend",e);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":e.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){e.removeAttribute("xlink:href");break}a=ql(s),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":s===!0?e.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?e.setAttribute(a,s):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?e.setAttribute(a,s):e.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?e.removeAttribute(a):e.setAttribute(a,s);break;case"popover":At("beforetoggle",e),At("toggle",e),oi(e,"popover",s);break;case"xlinkActuate":pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":pt(e,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":pt(e,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":pt(e,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":pt(e,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":oi(e,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=hM.get(a)||a,oi(e,a,s);else return}lt=!0}function ch(e,n,a,s,u,f){switch(a){case"style":Wm(e,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof s=="string")_s(e,s);else if(typeof s=="number"||typeof s=="bigint")_s(e,""+s);else return;break;case"onScroll":s!=null&&At("scroll",e);return;case"onScrollEnd":s!=null&&At("scrollend",e);return;case"onClick":s!=null&&(e.onclick=Ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!kt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[Ln]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,s,u);break e}lt=!0,a in e?e[a]=s:s===!0?e.setAttribute(a,""):oi(e,a,s)}return}lt=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":At("error",e),At("load",e);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qt(e,n,f,x,a,null)}}u&&qt(e,n,"srcSet",a.srcSet,a,null),s&&qt(e,n,"src",a.src,a,null);return;case"input":At("invalid",e);var A=f=x=u=null,B=null,te=null;for(s in a)if(a.hasOwnProperty(s)){var ce=a[s];if(ce!=null)switch(s){case"name":u=ce;break;case"type":x=ce;break;case"checked":B=ce;break;case"defaultChecked":te=ce;break;case"value":f=ce;break;case"defaultValue":A=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(r(137,n));break;default:qt(e,n,s,ce,a,null)}}Gm(e,f,A,B,te,x,u,!1);return;case"select":At("invalid",e),s=x=f=null;for(u in a)if(a.hasOwnProperty(u)&&(A=a[u],A!=null))switch(u){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":s=A;default:qt(e,n,u,A,a,null)}n=f,a=x,e.multiple=!!s,n!=null?vs(e,!!s,n,!1):a!=null&&vs(e,!!s,a,!0);return;case"textarea":At("invalid",e),f=u=s=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":s=A;break;case"defaultValue":u=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(r(91));break;default:qt(e,n,x,A,a,null)}km(e,s,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(s=a[B],s!=null))switch(B){case"selected":e.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:qt(e,n,B,s,a,null)}return;case"dialog":At("beforetoggle",e),At("toggle",e),At("cancel",e),At("close",e);break;case"iframe":case"object":At("load",e);break;case"video":case"audio":for(s=0;s<pl.length;s++)At(pl[s],e);break;case"image":At("error",e),At("load",e);break;case"details":At("toggle",e);break;case"embed":case"source":case"link":At("error",e),At("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(te in a)if(a.hasOwnProperty(te)&&(s=a[te],s!=null))switch(te){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qt(e,n,te,s,a,null)}return;default:if(df(n)){for(ce in a)a.hasOwnProperty(ce)&&(s=a[ce],s!==void 0&&ch(e,n,ce,s,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(s=a[A],s!=null&&qt(e,n,A,s,a,null))}var KE={};function QE(e,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,x=null,A=null,B=null,te=null,ce=null;for(oe in a){var xe=a[oe];if(a.hasOwnProperty(oe)&&xe!=null)switch(oe){case"checked":break;case"value":break;case"defaultValue":B=xe;default:s.hasOwnProperty(oe)||qt(e,n,oe,null,s,xe)}}for(var J in s){var oe=s[J];if(xe=a[J],s.hasOwnProperty(J)&&(oe!=null||xe!=null))switch(J){case"type":oe!==xe&&(lt=!0),f=oe;break;case"name":oe!==xe&&(lt=!0),u=oe;break;case"checked":oe!==xe&&(lt=!0),te=oe;break;case"defaultChecked":oe!==xe&&(lt=!0),ce=oe;break;case"value":oe!==xe&&(lt=!0),x=oe;break;case"defaultValue":oe!==xe&&(lt=!0),A=oe;break;case"children":case"dangerouslySetInnerHTML":if(oe!=null)throw Error(r(137,n));break;default:oe!==xe&&qt(e,n,J,oe,s,xe)}}cf(e,x,A,B,te,ce,f,u);return;case"select":oe=x=A=J=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":oe=B;default:s.hasOwnProperty(f)||qt(e,n,f,null,s,B)}for(u in s)if(f=s[u],B=a[u],s.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(lt=!0),J=f;break;case"defaultValue":f!==B&&(lt=!0),A=f;break;case"multiple":f!==B&&(lt=!0),x=f;default:f!==B&&qt(e,n,u,f,s,B)}n=A,a=x,s=oe,J!=null?vs(e,!!a,J,!1):!!s!=!!a&&(n!=null?vs(e,!!a,n,!0):vs(e,!!a,a?[]:"",!1));return;case"textarea":oe=J=null;for(A in a)if(u=a[A],a.hasOwnProperty(A)&&u!=null&&!s.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:qt(e,n,A,null,s,u)}for(x in s)if(u=s[x],f=a[x],s.hasOwnProperty(x)&&(u!=null||f!=null))switch(x){case"value":u!==f&&(lt=!0),J=u;break;case"defaultValue":u!==f&&(lt=!0),oe=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&qt(e,n,x,u,s,f)}Vm(e,J,oe);return;case"option":for(var He in a)if(J=a[He],a.hasOwnProperty(He)&&J!=null&&!s.hasOwnProperty(He))switch(He){case"selected":e.selected=!1;break;default:qt(e,n,He,null,s,J)}for(B in s)if(J=s[B],oe=a[B],s.hasOwnProperty(B)&&J!==oe&&(J!=null||oe!=null))switch(B){case"selected":J!==oe&&(lt=!0),e.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:qt(e,n,B,J,s,oe)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ke in a)J=a[Ke],a.hasOwnProperty(Ke)&&J!=null&&!s.hasOwnProperty(Ke)&&qt(e,n,Ke,null,s,J);for(te in s)if(J=s[te],oe=a[te],s.hasOwnProperty(te)&&J!==oe&&(J!=null||oe!=null))switch(te){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(r(137,n));break;default:qt(e,n,te,J,s,oe)}return;default:if(df(n)){for(var _t in a)J=a[_t],a.hasOwnProperty(_t)&&J!==void 0&&!s.hasOwnProperty(_t)&&ch(e,n,_t,void 0,s,J);for(ce in s)J=s[ce],oe=a[ce],!s.hasOwnProperty(ce)||J===oe||J===void 0&&oe===void 0||ch(e,n,ce,J,s,oe);return}}for(var $ in a)J=a[$],a.hasOwnProperty($)&&J!=null&&!s.hasOwnProperty($)&&qt(e,n,$,null,s,J);for(xe in s)J=s[xe],oe=a[xe],!s.hasOwnProperty(xe)||J===oe||J==null&&oe==null||qt(e,n,xe,J,s,oe)}function Jv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function JE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,x=u.initiatorType,A=u.duration;if(f&&A&&Jv(x)){for(x=0,A=u.responseEnd,s+=1;s<a.length;s++){var B=a[s],te=B.startTime;if(te>A)break;var ce=B.transferSize,xe=B.initiatorType;ce&&Jv(xe)&&(B=B.responseEnd,x+=ce*(B<A?1:(A-te)/(B-te)))}if(--s,n+=8*(f+x)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var fh=null,dh=null;function gl(e){return e.nodeType===9?e:e.ownerDocument}function jv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $v(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function e_(e,n,a,s){return a=gl(a).createElement(e),a[Mn]=s,a[Ln]=n,Fn(a,e,n),Ve(a),a}function hh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var ph=null;function jE(){var e=window.event;return e&&e.type==="popstate"?e===ph?!1:(ph=e,!0):(ph=null,!1)}var mh=typeof setTimeout=="function"?setTimeout:void 0,$E=typeof clearTimeout=="function"?clearTimeout:void 0,t_=typeof Promise=="function"?Promise:void 0,n_=typeof requestAnimationFrame=="function"?requestAnimationFrame:mh,e1=typeof queueMicrotask=="function"?queueMicrotask:typeof t_<"u"?function(e){return t_.resolve(null).then(e).catch(t1)}:mh;function t1(e){setTimeout(function(){throw e})}function hr(e){return e==="head"}function i_(e,n){var a=n,s=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){e.removeChild(u),to(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Eh(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Eh(a);for(var f=a.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[Ce]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Eh(e.ownerDocument.body);a=u}while(a);to(n)}function a_(e,n){var a=e;e=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=s}while(a)}function r_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function s_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function n1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function gh(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return n1(n,a,e)}function i1(e){return e.documentElement.clientHeight}function a1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function r1(e,n,a,s,u,f,x,A,B){var te=n.nodeType===9?n:n.ownerDocument;try{var ce=te.startViewTransition({update:function(){var J=te.defaultView,oe=J.navigation&&J.navigation.transition,He=te.fonts.status;s();var Ke=[];if(He==="loaded"&&(i1(te),te.fonts.status==="loading"&&Ke.push(te.fonts.ready)),He=Ke.length,e!==null)for(var _t=e.suspenseyImages,$=0,q=0;q<_t.length;q++){var ae=_t[q];if(!ae.complete){var _e=ae.getBoundingClientRect();if(0<_e.bottom&&0<_e.right&&_e.top<J.innerHeight&&_e.left<J.innerWidth){if($+=R_(ae),$>tc){Ke.length=He;break}ae=new Promise(a1.bind(ae)),Ke.push(ae)}}}if(0<Ke.length)return J=Promise.race([Promise.all(Ke),new Promise(function(qe){return setTimeout(qe,500)})]).then(u,u),(oe?Promise.allSettled([oe.finished,J]):J).then(f,f);if(u(),oe)return oe.finished.then(f,f);f()},types:a});te.__reactViewTransition=ce;var xe=[];return ce.ready.then(function(){for(var J=te.documentElement.getAnimations({subtree:!0}),oe=0;oe<J.length;oe++){var He=J[oe],Ke=He.effect,_t=Ke.pseudoElement;if(_t!=null&&_t.startsWith("::view-transition")){xe.push(He),He=Ke.getKeyframes();for(var $=_t=void 0,q=!0,ae=0;ae<He.length;ae++){var _e=He[ae],qe=_e.width;if(_t===void 0)_t=qe;else if(_t!==qe){q=!1;break}if(qe=_e.height,$===void 0)$=qe;else if($!==qe){q=!1;break}delete _e.width,delete _e.height,_e.transform==="none"&&delete _e.transform}q&&_t!==void 0&&$!==void 0&&(Ke.setKeyframes(He),q=getComputedStyle(Ke.target,Ke.pseudoElement),q.width!==_t||q.height!==$)&&(q=He[0],q.width=_t,q.height=$,q=He[He.length-1],q.width=_t,q.height=$,Ke.setKeyframes(He))}}x()},function(J){te.__reactViewTransition===ce&&(te.__reactViewTransition=null);try{if(typeof J=="object"&&J!==null)switch(J.name){case"InvalidStateError":(J.message==="View transition was skipped because document visibility state is hidden."||J.message==="Skipping view transition because document visibility state has become hidden."||J.message==="Skipping view transition because viewport size changed."||J.message==="Transition was aborted because of invalid state")&&(J=null)}J!==null&&B(J)}finally{s(),u(),x()}}),ce.finished.finally(function(){for(var J=0;J<xe.length;J++)xe[J].cancel();te.__reactViewTransition===ce&&(te.__reactViewTransition=null),A()}),ce}catch{return s(),u(),x(),null}}function $r(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}$r.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:_({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},$r.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&s.push(a[u])}return s},$r.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function o_(e){return{name:e,group:new $r("group",e),imagePair:new $r("image-pair",e),old:new $r("old",e),new:new $r("new",e)}}function mi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}mi.prototype.addEventListener=function(e,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(u_(f,e,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(B){x.removeEventListener(e,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),s!==null&&(u=x.removeEventListener.bind(x,e,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=Ks(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:u}),v(this._fragmentFiber.child,!1,s1,e,A,s)}this._eventListeners=f}};function s1(e,n,a,s){return y(e).addEventListener(n,a,s),!1}mi.prototype.removeEventListener=function(e,n,a){var s=this._eventListeners;if(s!==null&&(n=u_(s,e,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=Ks(u.optionsOrUseCapture),v(this._fragmentFiber.child,!1,o1,e,a,u),s.splice(n,1),f!==null&&f()}};function o1(e,n,a,s){return y(e).removeEventListener(n,a,s),!1}function Ks(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function l_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function u_(e,n,a,s){if(e.length===0)return-1;s=l_(s);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&l_(f.optionsOrUseCapture)===s)return u}return-1}mi.prototype.dispatchEvent=function(e){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,Ks(f.optionsOrUseCapture))}if(n.appendChild(s),e=s.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,Ks(f.optionsOrUseCapture));return n.removeChild(s),e}return n.dispatchEvent(e)},mi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,c_,e,void 0,void 0)};function c_(e,n){return e.tag===6?!1:(e=y(e),S1(e,n))}mi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,vh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!c_(n[a],e);a--);};function vh(e,n){return n.push(e),!1}mi.prototype.blur=function(){var e=S(this._fragmentFiber);e!==null&&(e=y(e),e=gl(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,l1,e,void 0,void 0))};function l1(e,n){return e.tag===6?!1:(e=y(e),e===n||e.contains(n)?(n.blur(),!0):!1)}mi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,u1,e,void 0,void 0)};function u1(e,n){return e.tag===6||(e=y(e),n.observe(e)),!1}mi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,c1,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var s=Gi[a];s.fragmentInstance===this&&s.observer===e?e.unobserve(s.instance):Gi[n++]=s}Gi.length=n}};function c1(e,n){return e.tag===6||(e=y(e),n.unobserve(e)),!1}var Gi=[],_h=!1;function f1(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),_h||(_h=!0,x1(function(){_h=!1;var s=Gi;Gi=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}mi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,d1,e,void 0,void 0),e};function d1(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=y(e),n.push.apply(n,e.getClientRects());return!1}mi.prototype.getRootNode=function(e){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(e)},mi.prototype.compareDocumentPosition=function(e){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,vh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=y(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),u=y(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(e),A=u.compareDocumentPosition(e),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=s&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===e||f&&u===e||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||h1(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function h1(e,n,a,s,u){var f=Be(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;e:{for(f=n,n=S(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,I),n===null?n=!1:(v(n,!0,F,f,a),f=E,E=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=L(s,f,I),n===null?n=!1:(v(n,!0,C,f,s),f=E,O=E=null,n=f!==null)),n):!1}function f_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}mi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(r(566));var n=[];v(this._fragmentFiber.child,!1,vh,n,void 0,void 0);var a=e!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=a?s[1]||s[0]||S(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){e=y(s),f_(e,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(e);return}s.scrollIntoView(e)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=y(u),f_(u,a)):y(u).scrollIntoView(e),s+=a?-1:1}};function p1(e,n){return e=y(e),d_(e,n),!1}function d_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function h_(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];e.addEventListener(u.type,u.attachedListener,Ks(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,A=0;A<Gi.length;A++){var B=Gi[A];(B.fragmentInstance!==n||B.observer!==f||B.instance!==e)&&(Gi[x++]=B)}Gi.length=x,f.observe(e)}),d_(e,n))}function m1(e,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];e.removeEventListener(u.type,u.attachedListener,Ks(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?f1(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Sh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Sh(a),Ue(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function g1(e,n,a,s){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(s){if(!e[Ce])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Di(e.nextSibling),e===null)break}return null}function v1(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Di(e.nextSibling),e===null))return null;return e}function p_(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Di(e.nextSibling),e===null))return null;return e}function xh(e){return e.data==="$?"||e.data==="$~"}function yh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function _1(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),e._reactRetry=s}}function Di(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Mh=null;function m_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Di(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function g_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function S1(e,n){function a(){s=!0}if(e.ownerDocument.activeElement===e)return!0;var s=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return s}function x1(e){n_(function(){n_(function(n){return e(n)})})}function v_(e,n,a){switch(n=gl(a),e){case"html":if(e=n.documentElement,!e)throw Error(r(452));return e;case"head":if(e=n.head,!e)throw Error(r(453));return e;case"body":if(e=n.body,!e)throw Error(r(454));return e;default:throw Error(r(451))}}function __(e,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&qt(e,n,s,null,KE,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ji&&(e.onclick=null),Ue(e)}function Eh(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ue(e)}var Ni=new Map,S_=new Set;function vl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ca=we.d;we.d={f:y1,r:M1,D:E1,C:b1,L:T1,m:A1,X:w1,S:R1,M:C1};function y1(){var e=Ca.f(),n=qu();return e||n}function M1(e){var n=je(e);n!==null&&n.tag===5&&n.type==="form"?yg(n):Ca.r(e)}var Qs=typeof document>"u"?null:document;function x_(e,n,a){var s=Qs;if(s&&typeof n=="string"&&n){var u=Ei(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),S_.has(u)||(S_.add(u),e={rel:e,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),Fn(n,"link",e),Ve(n),s.head.appendChild(n)))}}function E1(e){Ca.D(e),x_("dns-prefetch",e,null)}function b1(e,n){Ca.C(e,n),x_("preconnect",e,n)}function T1(e,n,a){Ca.L(e,n,a);var s=Qs;if(s&&e&&n){var u='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+Ei(a.imageSizes)+'"]')):u+='[href="'+Ei(e)+'"]';var f=u;switch(n){case"style":f=Js(e);break;case"script":f=js(e)}if(!(Ni.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Ni.set(f,e),s.querySelector(u)!==null||n==="style"&&s.querySelector(_l(f))||n==="script"&&s.querySelector(Sl(f))))){var x=s.createElement("link");Fn(x,"link",e),n==="style"&&(x[We]=!0,x.onload=x.onerror=function(){St(x)}),Ve(x),s.head.appendChild(x)}}}function A1(e,n){Ca.m(e,n);var a=Qs;if(a&&e){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+Ei(s)+'"][href="'+Ei(e)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=js(e)}if(!Ni.has(f)&&(e=_({rel:"modulepreload",href:e},n),Ni.set(f,e),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Sl(f)))return}s=a.createElement("link"),Fn(s,"link",e),Ve(s),a.head.appendChild(s)}}}function R1(e,n,a){Ca.S(e,n,a);var s=Qs;if(s&&e){var u=ht(s).hoistableStyles,f=Js(e);n=n||"default";var x=u.get(f);if(!x){var A={loading:0,preload:null};if(x=s.querySelector(_l(f)))A.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Ni.get(f))&&bh(e,a);var B=x=s.createElement("link");Ve(B),Fn(B,"link",e),B._p=new Promise(function(te,ce){B.onload=te,B.onerror=ce}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,$u(x,n,s)}x={type:"stylesheet",instance:x,count:1,state:A},u.set(f,x)}}}function w1(e,n){Ca.X(e,n);var a=Qs;if(a&&e){var s=ht(a).hoistableScripts,u=js(e),f=s.get(u);f||(f=a.querySelector(Sl(u)),f||(e=_({src:e,async:!0},n),(n=Ni.get(u))&&Th(e,n),f=a.createElement("script"),Ve(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function C1(e,n){Ca.M(e,n);var a=Qs;if(a&&e){var s=ht(a).hoistableScripts,u=js(e),f=s.get(u);f||(f=a.querySelector(Sl(u)),f||(e=_({src:e,async:!0,type:"module"},n),(n=Ni.get(u))&&Th(e,n),f=a.createElement("script"),Ve(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function y_(e,n,a,s){var u=(u=dn.current)?vl(u):null;if(!u)throw Error(r(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Js(a.href),n=ht(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Js(a.href);var f=ht(u).hoistableStyles,x=f.get(e);if(x||(u=u.ownerDocument||u,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,x),(f=u.querySelector(_l(e)))?f._p||(x.instance=f,x.state.loading=5):(f=Ni.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ni.set(e,f)),D1(u,e,f,x.state))),n&&s===null)throw Error(r(528,""));return x}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=js(a),n=ht(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,e))}}function Js(e){return'href="'+Ei(e)+'"'}function _l(e){return'link[rel="stylesheet"]['+e+"]"}function M_(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function D1(e,n,a,s){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[We]!==!0){s.loading=1;return}}else n=e.createElement("link"),n[We]=!0,n.onload=n.onerror=St.bind(null,n),Fn(n,"link",a),Ve(n),e.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function js(e){return'[src="'+Ei(e)+'"]'}function Sl(e){return"script[async]"+e}function E_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=e.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(s)return n.instance=s,Ve(s),s;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(e.ownerDocument||e).createElement("style"),Ve(s),Fn(s,"style",u),$u(s,a.precedence,e),n.instance=s;case"stylesheet":u=Js(a.href);var f=e.querySelector(_l(u));if(f)return n.state.loading|=4,n.instance=f,Ve(f),f;s=M_(a),(u=Ni.get(u))&&bh(s,u),f=(e.ownerDocument||e).createElement("link"),Ve(f);var x=f;return x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),Fn(f,"link",s),n.state.loading|=4,$u(f,a.precedence,e),n.instance=f;case"script":return f=js(a.src),(u=e.querySelector(Sl(f)))?(n.instance=u,Ve(u),u):(s=a,(u=Ni.get(f))&&(s=_({},a),Th(s,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ve(u),Fn(u,"link",s),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,$u(s,a.precedence,e));return n.instance}function $u(e,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,x=0;x<s.length;x++){var A=s[x];if(A.dataset.precedence===n)f=A;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function bh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Th(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ec=null;function b_(e,n,a){if(ec===null){var s=new Map,u=ec=new Map;u.set(a,s)}else u=ec,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(e))return s;for(s.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[Ce]||f[Mn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=e+x;var A=s.get(x);A?A.push(f):s.set(x,[f])}}return s}function Ah(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function N1(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function T_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function A_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function R_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function w_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=R_(n),e.suspenseyImages.push(n)),e=O1.bind(e),n.decode().then(e,e))}function U1(e,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Js(s.href),f=n.querySelector(_l(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=xl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Ve(f);return}f=n.ownerDocument||n,s=M_(s),(u=Ni.get(u))&&bh(s,u),f=f.createElement("link"),Ve(f);var x=f;x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),Fn(f,"link",s),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=xl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var tc=0;function L1(e,n){return e.stylesheets&&e.count===0&&ic(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var s=setTimeout(function(){if(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&tc===0&&(tc=62500*JE());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ic(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>tc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function C_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ic(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function xl(){this.count--,C_(this)}function O1(){this.imgCount--,C_(this)}var nc=null;function ic(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,nc=new Map,n.forEach(P1,e),nc=null,xl.call(e))}function P1(e,n){if(!(n.state.loading&4)){var a=nc.get(e);if(a)var s=a.get(null);else{a=new Map,nc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var x=u[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),s=x)}s&&a.set(null,s)}u=n.instance,x=u.getAttribute("data-precedence"),f=a.get(x)||s,f===s&&a.set(null,u),a.set(x,u),this.count++,s=xl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var $s={$$typeof:ee,Provider:null,Consumer:null,_currentValue:mt,_currentValue2:mt,_threadCount:0};function I1(e,n,a,s,u,f,x,A,B){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ps(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ps(0),this.hiddenUpdates=ps(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function D_(e,n,a,s,u,f,x,A,B,te,ce,xe){return e=new I1(e,n,a,x,B,te,ce,xe,A),n=1,f===!0&&(n|=24),f=$n(3,null,null,n),e.current=f,f.stateNode=e,n=Gf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Wf(f),e}function N_(e){return e?(e=Ts,e):Ts}function U_(e,n,a,s,u,f){u=N_(u),s.context===null?s.context=u:s.pendingContext=u,s=tr(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=nr(e,s,n),a!==null&&(ii(a,e,n),Jo(a,e,n))}function L_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Rh(e,n){L_(e,n),(e=e.alternate)&&L_(e,n)}function O_(e){if(e.tag===13||e.tag===31){var n=Ir(e,67108864);n!==null&&ii(n,e,67108864),Rh(e,67108864)}}function P_(e){if(e.tag===13||e.tag===31){var n=pi();n=Oo(n);var a=Ir(e,n);a!==null&&ii(a,e,n),Rh(e,n)}}var eo=!0;function z1(e,n,a,s){var u=Me.T;Me.T=null;var f=we.p;try{we.p=2,wh(e,n,a,s)}finally{we.p=f,Me.T=u}}function F1(e,n,a,s){var u=Me.T;Me.T=null;var f=we.p;try{we.p=8,wh(e,n,a,s)}finally{we.p=f,Me.T=u}}function wh(e,n,a,s){if(eo){var u=Ch(s);if(u===null)uh(e,n,s,ac,a),z_(e,s);else if(H1(u,e,n,a,s))s.stopPropagation();else if(z_(e,s),n&4&&-1<B1.indexOf(e)){for(;u!==null;){var f=je(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Oi(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var B=1<<31-tt(x);A.entanglements[1]|=B,x&=~B}oa(f),(It&6)===0&&(ku=he()+500,hl(0))}}break;case 31:case 13:A=Ir(f,2),A!==null&&ii(A,f,2),qu(),Rh(f,2)}if(f=Ch(s),f===null&&uh(e,n,s,ac,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else uh(e,n,s,null,a)}}function Ch(e){return e=pf(e),Dh(e)}var ac=null;function Dh(e){if(ac=null,e=Be(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=p(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ac=e,null}function I_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ge()){case Ne:return 2;case Ye:return 8;case H:case me:return 32;case Te:return 268435456;default:return 32}default:return 32}}var Nh=!1,pr=null,mr=null,gr=null,yl=new Map,Ml=new Map,vr=[],B1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function z_(e,n){switch(e){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":yl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ml.delete(n.pointerId)}}function El(e,n,a,s,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=je(n),n!==null&&O_(n)),e):(e.eventSystemFlags|=s,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function H1(e,n,a,s,u){switch(n){case"focusin":return pr=El(pr,e,n,a,s,u),!0;case"dragenter":return mr=El(mr,e,n,a,s,u),!0;case"mouseover":return gr=El(gr,e,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return yl.set(f,El(yl.get(f)||null,e,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,Ml.set(f,El(Ml.get(f)||null,e,n,a,s,u)),!0}return!1}function F_(e){var n=Be(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Xl(e.priority,function(){P_(a)});return}}else if(n===31){if(n=p(a),n!==null){e.blockedOn=n,Xl(e.priority,function(){P_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function rc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Ch(e.nativeEvent);if(a===null){a=e.nativeEvent;var s=new a.constructor(a.type,a);hf=s,a.target.dispatchEvent(s),hf=null}else return n=je(a),n!==null&&O_(n),e.blockedOn=a,!1;n.shift()}return!0}function B_(e,n,a){rc(e)&&a.delete(n)}function G1(){Nh=!1,pr!==null&&rc(pr)&&(pr=null),mr!==null&&rc(mr)&&(mr=null),gr!==null&&rc(gr)&&(gr=null),yl.forEach(B_),Ml.forEach(B_)}function sc(e,n){e.blockedOn===n&&(e.blockedOn=null,Nh||(Nh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,G1)))}var oc=null;function H_(e){oc!==e&&(oc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){oc===e&&(oc=null);for(var n=0;n<e.length;n+=3){var a=e[n],s=e[n+1],u=e[n+2];if(typeof s!="function"){if(Dh(s||a)===null)continue;break}var f=je(a);f!==null&&(e.splice(n,3),n-=3,dd(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function to(e){function n(B){return sc(B,e)}pr!==null&&sc(pr,e),mr!==null&&sc(mr,e),gr!==null&&sc(gr,e),yl.forEach(n),Ml.forEach(n);for(var a=0;a<vr.length;a++){var s=vr[a];s.blockedOn===e&&(s.blockedOn=null)}for(;0<vr.length&&(a=vr[0],a.blockedOn===null);)F_(a),a.blockedOn===null&&vr.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],x=u[Ln]||null;if(typeof f=="function")x||H_(a);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(u=f,x=f[Ln]||null)A=x.formAction;else if(Dh(u)!==null)continue}else A=x.action;typeof A=="function"?a[s+1]=A:(a.splice(s,3),s-=3),H_(a)}}}function G_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return u=x})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Uh(e){this._internalRoot=e}lc.prototype.render=Uh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=pi();U_(a,s,e,n,null,null)},lc.prototype.unmount=Uh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;U_(e.current,2,null,e,null,null),qu(),n[w]=null}};function lc(e){this._internalRoot=e}lc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Po();e={blockedOn:null,target:e,priority:n};for(var a=0;a<vr.length&&n!==0&&n<vr[a].priority;a++);vr.splice(a,0,e),a===0&&F_(e)}};var V_=t.version;if(V_!=="19.3.1")throw Error(r(527,V_,"19.3.1"));we.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(r(188)):(e=Object.keys(e).join(","),Error(r(268,e)));return e=m(n),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var V1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{ze=uc.inject(V1),Qe=uc}catch{}}return Al.createRoot=function(e,n){if(!l(e))throw Error(r(299));var a=!1,s="",u=Ng,f=Ug,x=Lg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=D_(e,1,!1,null,null,a,s,null,u,f,x,G_),e[w]=n.current,lh(e),new Uh(n)},Al.hydrateRoot=function(e,n,a){if(!l(e))throw Error(r(299));var s=!1,u="",f=Ng,x=Ug,A=Lg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=D_(e,1,!0,n,a??null,s,u,B,f,x,A,G_),n.context=N_(null),a=n.current,s=pi(),s=Oo(s),u=tr(s),u.callback=null,nr(a,u,s),a=s,n.current.lanes=a,Wa(n,a),oa(n),e[w]=n.current,lh(e),new lc(n)},Al.version="19.3.1",Al}var sS;function $b(){if(sS)return zh.exports;sS=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),zh.exports=jb(),zh.exports}var eT=$b();const oS=""+new URL("study-hT4F99we.mp3",import.meta.url).href;function tT(){const o=rt.useRef(),t=rt.useRef(),i=rt.useRef(),r=rt.useRef([]),[l,c]=rt.useState([{name:"Stillwater",url:oS}]),[d,p]=rt.useState(0),[h,m]=rt.useState(!1),[g,v]=rt.useState(!1),[S,M]=rt.useState(!1),[b,U]=rt.useState("");rt.useEffect(()=>(o.current.src=oS,o.current.volume=.36,()=>{var F;r.current.forEach(C=>URL.revokeObjectURL(C)),(F=i.current)==null||F.ctx.close()}),[]);function y(){let F=o.current;try{if(!i.current){const C=new AudioContext,I=C.createAnalyser();I.fftSize=256,C.createMediaElementSource(F).connect(I).connect(C.destination),i.current={ctx:C,an:I}}i.current.ctx.resume()}catch{}U(""),F.play().catch(C=>{C.name!=="AbortError"&&U("Cannot play file")})}function E(F){const C=o.current;p(F),C.src=l[F].url,y()}function O(F){E((d+(g&&F>0&&l.length>1?1+Math.floor(Math.random()*(l.length-1)):F)+l.length)%l.length)}return rt.useEffect(()=>{let F;const C=new Uint8Array(128),I=t.current.getContext("2d");function L(){var _;I.clearRect(0,0,240,38),(_=i.current)==null||_.an.getByteFrequencyData(C),I.fillStyle="#f88b36";for(let T=0;T<60;T++){const G=h?3+C[T]*.13:3;I.fillRect(T*4,19-G/2,2,G)}h&&(F=requestAnimationFrame(L))}return L(),()=>cancelAnimationFrame(F)},[h]),N.createElement("div",{className:"player"},N.createElement("audio",{ref:o,loop:S||l.length===1,onPlay:()=>m(!0),onPause:()=>m(!1),onEnded:()=>O(1)}),N.createElement("button",{"aria-label":"Previous track",disabled:l.length===1,onClick:()=>O(-1)},N.createElement(Ob,null)),N.createElement("button",{className:"musicPlay","aria-label":h?"Pause music":"Play music",onClick:()=>h?o.current.pause():y()},h?N.createElement(qx,null):N.createElement(Kx,null)),N.createElement("button",{"aria-label":"Next track",disabled:l.length===1,onClick:()=>O(1)},N.createElement(ry,null)),N.createElement("select",{"aria-label":"Playlist",value:d,onChange:F=>E(+F.target.value)},l.map((F,C)=>N.createElement("option",{key:C,value:C},F.name))),N.createElement("button",{"aria-label":"Shuffle",title:"Shuffle","aria-pressed":g,onClick:()=>v(!g)},N.createElement(Lb,null)),N.createElement("button",{"aria-label":"Repeat track",title:"Repeat track","aria-pressed":S,onClick:()=>M(!S)},N.createElement(Ub,null)),N.createElement("canvas",{width:"240",height:"38",ref:t}),N.createElement("label",{title:"Add local audio files",className:"cursor-pointer"},N.createElement(wb,null),N.createElement("input",{type:"file",multiple:!0,accept:"audio/*",hidden:!0,"aria-label":"Add music",onChange:F=>{const C=Array.from(F.target.files,I=>({name:I.name,url:URL.createObjectURL(I)}));r.current.push(...C.map(I=>I.url)),c(I=>[...I,...C]),F.target.value=""}})),N.createElement("input",{type:"range","aria-label":"Music volume",min:"0",max:"1",step:".01",defaultValue:".36",onChange:F=>o.current.volume=+F.target.value}),b)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xm="188",nT=0,lS=1,iT=2,Hc=1,aT=2,Ol=3,os=0,ri=1,za=2,So=0,zl=1,uS=2,cS=3,fS=4,rT=5,_o=100,sT=101,oT=102,lT=103,uT=104,cT=200,fT=201,dT=202,hT=203,gy=204,vy=205,pT=206,mT=207,gT=208,vT=209,_T=210,ST=211,xT=212,yT=213,MT=214,Tp=0,Ap=1,Rp=2,Fl=3,wp=4,Cp=5,Dp=6,Np=7,ym=0,ET=1,bT=2,Ga=0,_y=1,Sy=2,xy=3,yy=4,My=5,Ey=6,by=7,Ty=300,Cr=301,ls=302,Gc=303,Vc=304,Up=1e3,Ba=1001,Lp=1002,mn=1003,Hh=1004,dS=1005,ai=1006,TT=1007,Mo=1008,Si=1009,Ay=1010,Ry=1011,Bl=1012,Mm=1013,ha=1014,Li=1015,Ki=1016,Em=1017,bm=1018,Eo=1020,wy=35902,Cy=35899,Dy=1021,Ny=1022,da=1023,ka=1026,Fa=1027,Tm=1028,Am=1029,us=1030,Rm=1031,wm=1033,kc=33776,Xc=33777,Wc=33778,qc=33779,Op=35840,Pp=35841,Ip=35842,zp=35843,Fp=36196,Bp=37492,Hp=37496,Gp=37488,Vp=37489,Jc=37490,kp=37491,Xp=37808,Wp=37809,qp=37810,Yp=37811,Zp=37812,Kp=37813,Qp=37814,Jp=37815,jp=37816,$p=37817,em=37818,tm=37819,nm=37820,im=37821,am=36492,rm=36494,sm=36495,om=36283,lm=36284,jc=36285,um=36286,AT=3200,cm=0,RT=1,Ar="",_i="srgb",$c="srgb-linear",ef="linear",Yt="srgb",Gh=7680,wT=519,CT=512,DT=513,NT=514,Uy=515,UT=516,LT=517,Ly=518,Oy=519,OT=35044,hS="300 es",Yi=2e3,Hl=2001;function PT(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function tf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function IT(){const o=tf("canvas");return o.style.display="block",o}const pS={};function mS(...o){const t="THREE."+o.shift();console.log(t,...o)}function Py(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function dt(...o){o=Py(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function zt(...o){o=Py(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Ha(...o){const t=o.join(" ");t in pS||(pS[t]=!0,dt(...o))}function zT(o,t,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}const FT={[Tp]:Tp,[Rp]:Dp,[wp]:wp,[Fl]:Cp,[Ap]:Ap,[Dp]:Rp,[Np]:Np,[Cp]:Fl};class cs{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[t]===void 0&&(r[t]=[]),r[t].indexOf(i)===-1&&r[t].push(i)}hasEventListener(t,i){const r=this._listeners;return r===void 0?!1:r[t]!==void 0&&r[t].indexOf(i)!==-1}removeEventListener(t,i){const r=this._listeners;if(r===void 0)return;const l=r[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const r=i[t.type];if(r!==void 0){t.target=this;const l=r.slice(0);for(let c=0,d=l.length;c<d;c++)l[c].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=Math.PI/180,fm=180/Math.PI;function Vl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[r&255]+kn[r>>8&255]+kn[r>>16&255]+kn[r>>24&255]).toLowerCase()}function Ct(o,t,i){return Math.max(t,Math.min(i,o))}function BT(o,t){return(o%t+t)%t}function kh(o,t,i){return(1-i)*o+i*t}function dm(o){return Math.pow(2,Math.floor(Math.log2(o)))}function Cm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function HT(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=Cm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function GT(o,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return o;const i=Cm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const zm=class zm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,r=this.y,l=t.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-t.x,d=this.y-t.y;return this.x=c*r-d*l+t.x,this.y=c*l+d*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zm.prototype.isVector2=!0;let Et=zm;class Ao{constructor(t=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=r,this._w=l}static slerpFlat(t,i,r,l,c,d,p){let h=r[l+0],m=r[l+1],g=r[l+2],v=r[l+3],S=c[d+0],M=c[d+1],b=c[d+2],U=c[d+3];if(v!==U||h!==S||m!==M||g!==b){let y=h*S+m*M+g*b+v*U;y<0&&(S=-S,M=-M,b=-b,U=-U,y=-y);let E=1-p;if(y<.9995){const O=Math.acos(y),F=Math.sin(O);E=Math.sin(E*O)/F,p=Math.sin(p*O)/F,h=h*E+S*p,m=m*E+M*p,g=g*E+b*p,v=v*E+U*p}else{h=h*E+S*p,m=m*E+M*p,g=g*E+b*p,v=v*E+U*p;const O=1/Math.sqrt(h*h+m*m+g*g+v*v);h*=O,m*=O,g*=O,v*=O}}t[i]=h,t[i+1]=m,t[i+2]=g,t[i+3]=v}static multiplyQuaternionsFlat(t,i,r,l,c,d){const p=r[l],h=r[l+1],m=r[l+2],g=r[l+3],v=c[d],S=c[d+1],M=c[d+2],b=c[d+3];return t[i]=p*b+g*v+h*M-m*S,t[i+1]=h*b+g*S+m*v-p*M,t[i+2]=m*b+g*M+p*S-h*v,t[i+3]=g*b-p*v-h*S-m*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,r,l){return this._x=t,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const r=t._x,l=t._y,c=t._z,d=t._order,p=Math.cos,h=Math.sin,m=p(r/2),g=p(l/2),v=p(c/2),S=h(r/2),M=h(l/2),b=h(c/2);switch(d){case"XYZ":this._x=S*g*v+m*M*b,this._y=m*M*v-S*g*b,this._z=m*g*b+S*M*v,this._w=m*g*v-S*M*b;break;case"YXZ":this._x=S*g*v+m*M*b,this._y=m*M*v-S*g*b,this._z=m*g*b-S*M*v,this._w=m*g*v+S*M*b;break;case"ZXY":this._x=S*g*v-m*M*b,this._y=m*M*v+S*g*b,this._z=m*g*b+S*M*v,this._w=m*g*v-S*M*b;break;case"ZYX":this._x=S*g*v-m*M*b,this._y=m*M*v+S*g*b,this._z=m*g*b-S*M*v,this._w=m*g*v+S*M*b;break;case"YZX":this._x=S*g*v+m*M*b,this._y=m*M*v+S*g*b,this._z=m*g*b-S*M*v,this._w=m*g*v-S*M*b;break;case"XZY":this._x=S*g*v-m*M*b,this._y=m*M*v-S*g*b,this._z=m*g*b+S*M*v,this._w=m*g*v+S*M*b;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const r=i/2,l=Math.sin(r);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,r=i[0],l=i[4],c=i[8],d=i[1],p=i[5],h=i[9],m=i[2],g=i[6],v=i[10],S=r+p+v;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(g-h)*M,this._y=(c-m)*M,this._z=(d-l)*M}else if(r>p&&r>v){const M=2*Math.sqrt(1+r-p-v);this._w=(g-h)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(c+m)/M}else if(p>v){const M=2*Math.sqrt(1+p-r-v);this._w=(c-m)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(h+g)/M}else{const M=2*Math.sqrt(1+v-r-p);this._w=(d-l)/M,this._x=(c+m)/M,this._y=(h+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let r=t.dot(i)+1;return r<1e-8?(r=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=r):(this._x=0,this._y=-t.z,this._z=t.y,this._w=r)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=r),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ct(this.dot(t),-1,1)))}rotateTowards(t,i){const r=this.angleTo(t);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const r=t._x,l=t._y,c=t._z,d=t._w,p=i._x,h=i._y,m=i._z,g=i._w;return this._x=r*g+d*p+l*m-c*h,this._y=l*g+d*h+c*p-r*m,this._z=c*g+d*m+r*h-l*p,this._w=d*g-r*p-l*h-c*m,this._onChangeCallback(),this}slerp(t,i){let r=t._x,l=t._y,c=t._z,d=t._w,p=this.dot(t);p<0&&(r=-r,l=-l,c=-c,d=-d,p=-p);let h=1-i;if(p<.9995){const m=Math.acos(p),g=Math.sin(m);h=Math.sin(h*m)/g,i=Math.sin(i*m)/g,this._x=this._x*h+r*i,this._y=this._y*h+l*i,this._z=this._z*h+c*i,this._w=this._w*h+d*i,this._onChangeCallback()}else this._x=this._x*h+r*i,this._y=this._y*h+l*i,this._z=this._z*h+c*i,this._w=this._w*h+d*i,this.normalize();return this}slerpQuaternions(t,i,r){return this.copy(t).slerp(i,r)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Fm=class Fm{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(gS.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(gS.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=t.elements,d=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*d,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*d,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*d,this}applyQuaternion(t){const i=this.x,r=this.y,l=this.z,c=t.x,d=t.y,p=t.z,h=t.w,m=2*(d*l-p*r),g=2*(p*i-c*l),v=2*(c*r-d*i);return this.x=i+h*m+d*v-p*g,this.y=r+h*g+p*m-c*v,this.z=l+h*v+c*g-d*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,r=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const r=t.x,l=t.y,c=t.z,d=i.x,p=i.y,h=i.z;return this.x=l*h-c*p,this.y=c*d-r*h,this.z=r*p-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(t)/i;return Math.acos(Ct(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,r=this.y-t.y,l=this.z-t.z;return i*i+r*r+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){const l=Math.sin(i)*t;return this.x=l*Math.sin(r),this.y=Math.cos(i)*t,this.z=l*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fm.prototype.isVector3=!0;let ue=Fm;const Xh=new ue,gS=new Ao,Bm=class Bm{constructor(t,i,r,l,c,d,p,h,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,p,h,m)}set(t,i,r,l,c,d,p,h,m){const g=this.elements;return g[0]=t,g[1]=l,g[2]=p,g[3]=i,g[4]=c,g[5]=h,g[6]=r,g[7]=d,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],p=r[3],h=r[6],m=r[1],g=r[4],v=r[7],S=r[2],M=r[5],b=r[8],U=l[0],y=l[3],E=l[6],O=l[1],F=l[4],C=l[7],I=l[2],L=l[5],_=l[8];return c[0]=d*U+p*O+h*I,c[3]=d*y+p*F+h*L,c[6]=d*E+p*C+h*_,c[1]=m*U+g*O+v*I,c[4]=m*y+g*F+v*L,c[7]=m*E+g*C+v*_,c[2]=S*U+M*O+b*I,c[5]=S*y+M*F+b*L,c[8]=S*E+M*C+b*_,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],h=t[6],m=t[7],g=t[8];return i*d*g-i*p*m-r*c*g+r*p*h+l*c*m-l*d*h}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],h=t[6],m=t[7],g=t[8],v=g*d-p*m,S=p*h-g*c,M=m*c-d*h,b=i*v+r*S+l*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const U=1/b;return t[0]=v*U,t[1]=(l*m-g*r)*U,t[2]=(p*r-l*d)*U,t[3]=S*U,t[4]=(g*i-l*h)*U,t[5]=(l*c-p*i)*U,t[6]=M*U,t[7]=(r*h-m*i)*U,t[8]=(d*i-r*c)*U,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,l,c,d,p){const h=Math.cos(c),m=Math.sin(c);return this.set(r*h,r*m,-r*(h*d+m*p)+d+t,-l*m,l*h,-l*(-m*d+h*p)+p+i,0,0,1),this}scale(t,i){return Ha("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(t,i)),this}rotate(t){return Ha("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-t)),this}translate(t,i){return Ha("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Bm.prototype.isMatrix3=!0;let ft=Bm;const Wh=new ft,vS=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_S=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VT(){const o={enabled:!0,workingColorSpace:$c,spaces:{},convert:function(l,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===Yt&&(l.r=Va(l.r),l.g=Va(l.g),l.b=Va(l.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Yt&&(l.r=xo(l.r),l.g=xo(l.g),l.b=xo(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ar?ef:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[$c]:{primaries:t,whitePoint:r,transfer:ef,toXYZ:vS,fromXYZ:_S,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:t,whitePoint:r,transfer:Yt,toXYZ:vS,fromXYZ:_S,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),o}const Nt=VT();function Va(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function xo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let io;class kT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let r;if(t instanceof HTMLCanvasElement)r=t;else{io===void 0&&(io=tf("canvas")),io.width=t.width,io.height=t.height;const l=io.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),r=io}return r.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=tf("canvas");i.width=t.width,i.height=t.height;const r=i.getContext("2d");r.drawImage(t,0,0,t.width,t.height);const l=r.getImageData(0,0,t.width,t.height),c=l.data;for(let d=0;d<c.length;d++)c[d]=Va(c[d]/255)*255;return r.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Va(i[r]/255)*255):i[r]=Va(i[r]);return{data:i,width:t.width,height:t.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let XT=0;class Dm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=Vl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let d=0,p=l.length;d<p;d++)l[d].isDataTexture?c.push(qh(l[d].image)):c.push(qh(l[d]))}else c=qh(l);r.url=c}return i||(t.images[this.uuid]=r),r}}function qh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?kT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let WT=0;const Yh=new ue;class Wn extends cs{constructor(t=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,r=Ba,l=Ba,c=ai,d=Mo,p=da,h=Si,m=Wn.DEFAULT_ANISOTROPY,g=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=Vl(),this.name="",this.source=new Dm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=d,this.anisotropy=m,this.format=p,this.internalFormat=null,this.type=h,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yh).x}get height(){return this.source.getSize(Yh).y}get depth(){return this.source.getSize(Yh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const r=t[i];if(r===void 0){dt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){dt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&r&&l.isVector2&&r.isVector2||l&&r&&l.isVector3&&r.isVector3||l&&r&&l.isMatrix3&&r.isMatrix3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ty)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Up:t.x=t.x-Math.floor(t.x);break;case Ba:t.x=t.x<0?0:1;break;case Lp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Up:t.y=t.y-Math.floor(t.y);break;case Ba:t.y=t.y<0?0:1;break;case Lp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Ty;Wn.DEFAULT_ANISOTROPY=1;const Hm=class Hm{constructor(t=0,i=0,r=0,l=1){this.x=t,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,l){return this.x=t,this.y=i,this.z=r,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,r=this.y,l=this.z,c=this.w,d=t.elements;return this.x=d[0]*i+d[4]*r+d[8]*l+d[12]*c,this.y=d[1]*i+d[5]*r+d[9]*l+d[13]*c,this.z=d[2]*i+d[6]*r+d[10]*l+d[14]*c,this.w=d[3]*i+d[7]*r+d[11]*l+d[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const i=Ct(t.w,-1,1);this.w=2*Math.acos(i);const r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,l,c;const h=t.elements,m=h[0],g=h[4],v=h[8],S=h[1],M=h[5],b=h[9],U=h[2],y=h[6],E=h[10];if(Math.abs(g-S)<.01&&Math.abs(v-U)<.01&&Math.abs(b-y)<.01){if(Math.abs(g+S)<.1&&Math.abs(v+U)<.1&&Math.abs(b+y)<.1&&Math.abs(m+M+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const F=(m+1)/2,C=(M+1)/2,I=(E+1)/2,L=(g+S)/4,_=(v+U)/4,T=(b+y)/4;return F>C&&F>I?F<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(F),l=L/r,c=_/r):C>I?C<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),r=L/l,c=T/l):I<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),r=_/c,l=T/c),this.set(r,l,c,i),this}let O=Math.sqrt((y-b)*(y-b)+(v-U)*(v-U)+(S-g)*(S-g));return Math.abs(O)<.001&&(O=1),this.x=(y-b)/O,this.y=(v-U)/O,this.z=(S-g)/O,this.w=Math.acos((m+M+E-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ct(this.x,t.x,i.x),this.y=Ct(this.y,t.y,i.y),this.z=Ct(this.z,t.z,i.z),this.w=Ct(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ct(this.x,t,i),this.y=Ct(this.y,t,i),this.z=Ct(this.z,t,i),this.w=Ct(this.w,t,i),this}clampLength(t,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Ct(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hm.prototype.isVector4=!0;let $t=Hm;class qT extends cs{constructor(t=1,i=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=r.depth,this.scissor=new $t(0,0,t,i),this.scissorTest=!1,this.viewport=new $t(0,0,t,i),this.textures=[];const l=r.count;for(let c=0;c<l;c++)this.textures[c]=new Wn({width:t,height:i,depth:r.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,r=1){if(this.width!==t||this.height!==i||this.depth!==r){this.width=t,this.height=i,this.depth=r;for(let c=0,d=this.textures.length;c<d;c++){const p=this.textures[c],h=p.images?p.images[0]:p.image;h.width=t,h.height=i,h.depth=r,p.isData3DTexture!==!0&&(p.isArrayTexture=h.depth>1)}const l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=t,l.image.height=i,l.image.depth=r),this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Dm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends qT{constructor(t=1,i=1,r={}){super(t,i,r),this.isWebGLRenderTarget=!0}}class Iy extends Wn{constructor(t=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class YT extends Wn{constructor(t=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:r,depth:l},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const rf=class rf{constructor(t,i,r,l,c,d,p,h,m,g,v,S,M,b,U,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,l,c,d,p,h,m,g,v,S,M,b,U,y)}set(t,i,r,l,c,d,p,h,m,g,v,S,M,b,U,y){const E=this.elements;return E[0]=t,E[4]=i,E[8]=r,E[12]=l,E[1]=c,E[5]=d,E[9]=p,E[13]=h,E[2]=m,E[6]=g,E[10]=v,E[14]=S,E[3]=M,E[7]=b,E[11]=U,E[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rf().fromArray(this.elements)}copy(t){const i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){const i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,r=t.elements,l=1/ao.setFromMatrixColumn(t,0).length(),c=1/ao.setFromMatrixColumn(t,1).length(),d=1/ao.setFromMatrixColumn(t,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,r=t.x,l=t.y,c=t.z,d=Math.cos(r),p=Math.sin(r),h=Math.cos(l),m=Math.sin(l),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const S=d*g,M=d*v,b=p*g,U=p*v;i[0]=h*g,i[4]=-h*v,i[8]=m,i[1]=M+b*m,i[5]=S-U*m,i[9]=-p*h,i[2]=U-S*m,i[6]=b+M*m,i[10]=d*h}else if(t.order==="YXZ"){const S=h*g,M=h*v,b=m*g,U=m*v;i[0]=S+U*p,i[4]=b*p-M,i[8]=d*m,i[1]=d*v,i[5]=d*g,i[9]=-p,i[2]=M*p-b,i[6]=U+S*p,i[10]=d*h}else if(t.order==="ZXY"){const S=h*g,M=h*v,b=m*g,U=m*v;i[0]=S-U*p,i[4]=-d*v,i[8]=b+M*p,i[1]=M+b*p,i[5]=d*g,i[9]=U-S*p,i[2]=-d*m,i[6]=p,i[10]=d*h}else if(t.order==="ZYX"){const S=d*g,M=d*v,b=p*g,U=p*v;i[0]=h*g,i[4]=b*m-M,i[8]=S*m+U,i[1]=h*v,i[5]=U*m+S,i[9]=M*m-b,i[2]=-m,i[6]=p*h,i[10]=d*h}else if(t.order==="YZX"){const S=d*h,M=d*m,b=p*h,U=p*m;i[0]=h*g,i[4]=U-S*v,i[8]=b*v+M,i[1]=v,i[5]=d*g,i[9]=-p*g,i[2]=-m*g,i[6]=M*v+b,i[10]=S-U*v}else if(t.order==="XZY"){const S=d*h,M=d*m,b=p*h,U=p*m;i[0]=h*g,i[4]=-v,i[8]=m*g,i[1]=S*v+U,i[5]=d*g,i[9]=M*v-b,i[2]=b*v-M,i[6]=p*g,i[10]=U*v+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ZT,t,KT)}lookAt(t,i,r){const l=this.elements;return gi.subVectors(t,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),xr.crossVectors(r,gi),xr.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),xr.crossVectors(r,gi)),xr.normalize(),cc.crossVectors(gi,xr),l[0]=xr.x,l[4]=cc.x,l[8]=gi.x,l[1]=xr.y,l[5]=cc.y,l[9]=gi.y,l[2]=xr.z,l[6]=cc.z,l[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const r=t.elements,l=i.elements,c=this.elements,d=r[0],p=r[4],h=r[8],m=r[12],g=r[1],v=r[5],S=r[9],M=r[13],b=r[2],U=r[6],y=r[10],E=r[14],O=r[3],F=r[7],C=r[11],I=r[15],L=l[0],_=l[4],T=l[8],G=l[12],P=l[1],Z=l[5],W=l[9],V=l[13],j=l[2],ee=l[6],X=l[10],k=l[14],ne=l[3],ie=l[7],de=l[11],Ae=l[15];return c[0]=d*L+p*P+h*j+m*ne,c[4]=d*_+p*Z+h*ee+m*ie,c[8]=d*T+p*W+h*X+m*de,c[12]=d*G+p*V+h*k+m*Ae,c[1]=g*L+v*P+S*j+M*ne,c[5]=g*_+v*Z+S*ee+M*ie,c[9]=g*T+v*W+S*X+M*de,c[13]=g*G+v*V+S*k+M*Ae,c[2]=b*L+U*P+y*j+E*ne,c[6]=b*_+U*Z+y*ee+E*ie,c[10]=b*T+U*W+y*X+E*de,c[14]=b*G+U*V+y*k+E*Ae,c[3]=O*L+F*P+C*j+I*ne,c[7]=O*_+F*Z+C*ee+I*ie,c[11]=O*T+F*W+C*X+I*de,c[15]=O*G+F*V+C*k+I*Ae,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[12],d=t[1],p=t[5],h=t[9],m=t[13],g=t[2],v=t[6],S=t[10],M=t[14],b=t[3],U=t[7],y=t[11],E=t[15],O=h*M-m*S,F=p*M-m*v,C=p*S-h*v,I=d*M-m*g,L=d*S-h*g,_=d*v-p*g;return i*(U*O-y*F+E*C)-r*(b*O-y*I+E*L)+l*(b*F-U*I+E*_)-c*(b*C-U*L+y*_)}determinantAffine(){const t=this.elements,i=t[0],r=t[4],l=t[8],c=t[1],d=t[5],p=t[9],h=t[2],m=t[6],g=t[10];return i*(d*g-p*m)-r*(c*g-p*h)+l*(c*m-d*h)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=r),this}invert(){const t=this.elements,i=t[0],r=t[1],l=t[2],c=t[3],d=t[4],p=t[5],h=t[6],m=t[7],g=t[8],v=t[9],S=t[10],M=t[11],b=t[12],U=t[13],y=t[14],E=t[15],O=i*p-r*d,F=i*h-l*d,C=i*m-c*d,I=r*h-l*p,L=r*m-c*p,_=l*m-c*h,T=g*U-v*b,G=g*y-S*b,P=g*E-M*b,Z=v*y-S*U,W=v*E-M*U,V=S*E-M*y,j=O*V-F*W+C*Z+I*P-L*G+_*T;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/j;return t[0]=(p*V-h*W+m*Z)*ee,t[1]=(l*W-r*V-c*Z)*ee,t[2]=(U*_-y*L+E*I)*ee,t[3]=(S*L-v*_-M*I)*ee,t[4]=(h*P-d*V-m*G)*ee,t[5]=(i*V-l*P+c*G)*ee,t[6]=(y*C-b*_-E*F)*ee,t[7]=(g*_-S*C+M*F)*ee,t[8]=(d*W-p*P+m*T)*ee,t[9]=(r*P-i*W-c*T)*ee,t[10]=(b*L-U*C+E*O)*ee,t[11]=(v*C-g*L-M*O)*ee,t[12]=(p*G-d*Z-h*T)*ee,t[13]=(i*Z-r*G+l*T)*ee,t[14]=(U*F-b*I-y*O)*ee,t[15]=(g*I-v*F+S*O)*ee,this}scale(t){const i=this.elements,r=t.x,l=t.y,c=t.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,d=t.x,p=t.y,h=t.z,m=c*d,g=c*p;return this.set(m*d+r,m*p-l*h,m*h+l*p,0,m*p+l*h,g*p+r,g*h-l*d,0,m*h-l*p,g*h+l*d,c*h*h+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,l,c,d){return this.set(1,r,c,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,r){const l=this.elements,c=i._x,d=i._y,p=i._z,h=i._w,m=c+c,g=d+d,v=p+p,S=c*m,M=c*g,b=c*v,U=d*g,y=d*v,E=p*v,O=h*m,F=h*g,C=h*v,I=r.x,L=r.y,_=r.z;return l[0]=(1-(U+E))*I,l[1]=(M+C)*I,l[2]=(b-F)*I,l[3]=0,l[4]=(M-C)*L,l[5]=(1-(S+E))*L,l[6]=(y+O)*L,l[7]=0,l[8]=(b+F)*_,l[9]=(y-O)*_,l[10]=(1-(S+U))*_,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,r){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return r.set(1,1,1),i.identity(),this;let d=ao.set(l[0],l[1],l[2]).length();const p=ao.set(l[4],l[5],l[6]).length(),h=ao.set(l[8],l[9],l[10]).length();c<0&&(d=-d),Vi.copy(this);const m=1/d,g=1/p,v=1/h;return Vi.elements[0]*=m,Vi.elements[1]*=m,Vi.elements[2]*=m,Vi.elements[4]*=g,Vi.elements[5]*=g,Vi.elements[6]*=g,Vi.elements[8]*=v,Vi.elements[9]*=v,Vi.elements[10]*=v,i.setFromRotationMatrix(Vi),r.x=d,r.y=p,r.z=h,this}makePerspective(t,i,r,l,c,d,p=Yi,h=!1){const m=this.elements,g=2*c/(i-t),v=2*c/(r-l),S=(i+t)/(i-t),M=(r+l)/(r-l);let b,U;if(h)b=c/(d-c),U=d*c/(d-c);else if(p===Yi)b=-(d+c)/(d-c),U=-2*d*c/(d-c);else if(p===Hl)b=-d/(d-c),U=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return m[0]=g,m[4]=0,m[8]=S,m[12]=0,m[1]=0,m[5]=v,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=U,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,r,l,c,d,p=Yi,h=!1){const m=this.elements,g=2/(i-t),v=2/(r-l),S=-(i+t)/(i-t),M=-(r+l)/(r-l);let b,U;if(h)b=1/(d-c),U=d/(d-c);else if(p===Yi)b=-2/(d-c),U=-(d+c)/(d-c);else if(p===Hl)b=-1/(d-c),U=-c/(d-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return m[0]=g,m[4]=0,m[8]=0,m[12]=S,m[1]=0,m[5]=v,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=U,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,r=t.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){const r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};rf.prototype.isMatrix4=!0;let Gt=rf;const ao=new ue,Vi=new Gt,ZT=new ue(0,0,0),KT=new ue(1,1,1),xr=new ue,cc=new ue,gi=new ue,SS=new Gt,xS=new Ao;class Dr{constructor(t=0,i=0,r=0,l=Dr.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,l=this._order){return this._x=t,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){const l=t.elements,c=l[0],d=l[4],p=l[8],h=l[1],m=l[5],g=l[9],v=l[2],S=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(p,M),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(h,c));break;case"ZYX":this._y=Math.asin(-Ct(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(h,c)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(p,M));break;case"XZY":this._z=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(p,c)):(this._x=Math.atan2(-g,M),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return SS.makeRotationFromQuaternion(t),this.setFromRotationMatrix(SS,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return xS.setFromEuler(this),this.setFromQuaternion(xS,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dr.DEFAULT_ORDER="XYZ";class zy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let QT=0;const yS=new ue,ro=new Ao,Na=new Gt,fc=new ue,Rl=new ue,JT=new ue,jT=new Ao,MS=new ue(1,0,0),ES=new ue(0,1,0),bS=new ue(0,0,1),TS={type:"added"},$T={type:"removed"},so={type:"childadded",child:null},Zh={type:"childremoved",child:null};let Kh=!0,Qh=!0;class si extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QT++}),this.uuid=Vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=si.DEFAULT_UP.clone();const t=new ue,i=new Dr,r=new Ao,l=new ue(1,1,1);function c(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ft}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Kh,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new zy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ro.setFromAxisAngle(t,i),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,i){return ro.setFromAxisAngle(t,i),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(MS,t)}rotateY(t){return this.rotateOnAxis(ES,t)}rotateZ(t){return this.rotateOnAxis(bS,t)}translateOnAxis(t,i){return yS.copy(t).applyQuaternion(this.quaternion),this.position.add(yS.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(MS,t)}translateY(t){return this.translateOnAxis(ES,t)}translateZ(t){return this.translateOnAxis(bS,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Na.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?fc.copy(t):fc.set(t,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Na.lookAt(Rl,fc,this.up):Na.lookAt(fc,Rl,this.up),this.quaternion.setFromRotationMatrix(Na),l&&(Na.extractRotation(l.matrixWorld),ro.setFromRotationMatrix(Na),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(TS),so.child=t,this.dispatchEvent(so),so.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent($T),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Na.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Na.multiply(t.parent.matrixWorld)),t.applyMatrix4(Na),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(TS),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const d=this.children[r].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,t,JT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,jT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,r=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*r-c[8]*l,c[13]+=r-c[1]*i-c[5]*r-c[9]*l,c[14]+=l-c[2]*i-c[6]*r-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){const c=this.children;for(let d=0,p=c.length;d<p;d++)c[d].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){const i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(p,h){return p[h.uuid]===void 0&&(p[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){const h=p.shapes;if(Array.isArray(h))for(let m=0,g=h.length;m<g;m++){const v=h[m];c(t.shapes,v)}else c(t.shapes,h)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const p=[];for(let h=0,m=this.material.length;h<m;h++)p.push(c(t.materials,this.material[h]));l.material=p}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){const h=this.animations[p];l.animations.push(c(t.animations,h))}}if(i){const p=d(t.geometries),h=d(t.materials),m=d(t.textures),g=d(t.images),v=d(t.shapes),S=d(t.skeletons),M=d(t.animations),b=d(t.nodes);p.length>0&&(r.geometries=p),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),S.length>0&&(r.skeletons=S),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=l,r;function d(p){const h=[];for(const m in p){const g=p[m];delete g.metadata,h.push(g)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){const l=t.children[r];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ha('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ha('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ha('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ha('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}}si.DEFAULT_UP=new ue(0,1,0);class dc extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eA={type:"move"};class Jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const r of t.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,r){let l=null,c=null,d=null;const p=this._targetRay,h=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){d=!0;for(const U of t.hand.values()){const y=i.getJointPose(U,r),E=this._getHandJoint(m,U);y!==null&&(E.matrix.fromArray(y.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=y.radius),E.visible=y!==null}const g=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],S=g.position.distanceTo(v.position),M=.02,b=.005;m.inputState.pinching&&S>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&S<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,r),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));p!==null&&(l=i.getPose(t.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(eA)))}return p!==null&&(p.visible=l!==null),h!==null&&(h.visible=c!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const r=new dc;r.matrixAutoUpdate=!1,r.visible=!1,t.joints[i.jointName]=r,t.add(r)}return t.joints[i.jointName]}}const Fy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},es={h:0,s:0,l:0};function jh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Mt{constructor(t,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,r)}set(t,i,r){if(i===void 0&&r===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,r);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=_i){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Nt.colorSpaceToWorking(this,i),this}setRGB(t,i,r,l=Nt.workingColorSpace){return this.r=t,this.g=i,this.b=r,Nt.colorSpaceToWorking(this,l),this}setHSL(t,i,r,l=Nt.workingColorSpace){if(t=BT(t,1),i=Ct(i,0,1),r=Ct(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,d=2*r-c;this.r=jh(d,c,t+1/3),this.g=jh(d,c,t),this.b=jh(d,c,t-1/3)}return Nt.colorSpaceToWorking(this,l),this}setStyle(t,i=_i){function r(c){c!==void 0&&parseFloat(c)<1&&dt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const d=l[1],p=l[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:dt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(c,16),i);dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=_i){const r=Fy[t.toLowerCase()];return r!==void 0?this.setHex(r,i):dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Va(t.r),this.g=Va(t.g),this.b=Va(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_i){return Nt.workingToColorSpace(Xn.copy(this),t),Math.round(Ct(Xn.r*255,0,255))*65536+Math.round(Ct(Xn.g*255,0,255))*256+Math.round(Ct(Xn.b*255,0,255))}getHexString(t=_i){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Nt.workingColorSpace){Nt.workingToColorSpace(Xn.copy(this),i);const r=Xn.r,l=Xn.g,c=Xn.b,d=Math.max(r,l,c),p=Math.min(r,l,c);let h,m;const g=(p+d)/2;if(p===d)h=0,m=0;else{const v=d-p;switch(m=g<=.5?v/(d+p):v/(2-d-p),d){case r:h=(l-c)/v+(l<c?6:0);break;case l:h=(c-r)/v+2;break;case c:h=(r-l)/v+4;break}h/=6}return t.h=h,t.s=m,t.l=g,t}getRGB(t,i=Nt.workingColorSpace){return Nt.workingToColorSpace(Xn.copy(this),i),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=_i){Nt.workingToColorSpace(Xn.copy(this),t);const i=Xn.r,r=Xn.g,l=Xn.b;return t!==_i?`color(${t} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(t,i,r){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+i,ki.l+r)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,r){return this.r=t.r+(i.r-t.r)*r,this.g=t.g+(i.g-t.g)*r,this.b=t.b+(i.b-t.b)*r,this}lerpHSL(t,i){this.getHSL(ki),t.getHSL(es),ki.s===0&&(ki.h=es.h),es.s===0&&(es.h=ki.h);const r=kh(ki.h,es.h,i),l=kh(ki.s,es.s,i),c=kh(ki.l,es.l,i);return this.setHSL(r,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,r=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xn=new Mt;Mt.NAMES=Fy;class Nm{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=i}clone(){return new Nm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let tA=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dr,this.environmentIntensity=1,this.environmentRotation=new Dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}};const Xi=new ue,Ua=new ue,$h=new ue,La=new ue,oo=new ue,lo=new ue,AS=new ue,ep=new ue,tp=new ue,np=new ue,ip=new $t,ap=new $t,rp=new $t;class Rr{constructor(t=new ue,i=new ue,r=new ue){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,l){l.subVectors(r,i),Xi.subVectors(t,i),l.cross(Xi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,r,l,c){Xi.subVectors(l,i),Ua.subVectors(r,i),$h.subVectors(t,i);const d=Xi.dot(Xi),p=Xi.dot(Ua),h=Xi.dot($h),m=Ua.dot(Ua),g=Ua.dot($h),v=d*m-p*p;if(v===0)return c.set(0,0,0),null;const S=1/v,M=(m*h-p*g)*S,b=(d*g-p*h)*S;return c.set(1-M-b,b,M)}static containsPoint(t,i,r,l){return this.getBarycoord(t,i,r,l,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(t,i,r,l,c,d,p,h){return this.getBarycoord(t,i,r,l,La)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(c,La.x),h.addScaledVector(d,La.y),h.addScaledVector(p,La.z),h)}static getInterpolatedAttribute(t,i,r,l,c,d){return ip.setScalar(0),ap.setScalar(0),rp.setScalar(0),ip.fromBufferAttribute(t,i),ap.fromBufferAttribute(t,r),rp.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(ip,c.x),d.addScaledVector(ap,c.y),d.addScaledVector(rp,c.z),d}static isFrontFacing(t,i,r,l){return Xi.subVectors(r,i),Ua.subVectors(t,i),Xi.cross(Ua).dot(l)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,l){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,r,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),Xi.cross(Ua).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Rr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,l,c){return Rr.getInterpolation(t,this.a,this.b,this.c,i,r,l,c)}containsPoint(t){return Rr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const r=this.a,l=this.b,c=this.c;let d,p;oo.subVectors(l,r),lo.subVectors(c,r),ep.subVectors(t,r);const h=oo.dot(ep),m=lo.dot(ep);if(h<=0&&m<=0)return i.copy(r);tp.subVectors(t,l);const g=oo.dot(tp),v=lo.dot(tp);if(g>=0&&v<=g)return i.copy(l);const S=h*v-g*m;if(S<=0&&h>=0&&g<=0&&h-g>0)return d=h/(h-g),i.copy(r).addScaledVector(oo,d);np.subVectors(t,c);const M=oo.dot(np),b=lo.dot(np);if(b>=0&&M<=b)return i.copy(c);const U=M*m-h*b;if(U<=0&&m>=0&&b<=0)return p=m/(m-b),i.copy(r).addScaledVector(lo,p);const y=g*b-M*v;if(y<=0&&v-g>=0&&M-b>=0)return AS.subVectors(c,l),p=(v-g)/(v-g+(M-b)),i.copy(l).addScaledVector(AS,p);const E=1/(y+U+S);return d=U*E,p=S*E,i.copy(r).addScaledVector(oo,d).addScaledVector(lo,p)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class fs{constructor(t=new ue(1/0,1/0,1/0),i=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i+=3)this.expandByPoint(Wi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,r=t.count;i<r;i++)this.expandByPoint(Wi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,r=t.length;i<r;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const r=Wi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(r),this.max.copy(t).add(r),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const r=t.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,p=c.count;d<p;d++)t.isMesh===!0?t.getVertexPosition(d,Wi):Wi.fromBufferAttribute(c,d),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hc.copy(t.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),hc.copy(r.boundingBox)),hc.applyMatrix4(t.matrixWorld),this.union(hc)}const l=t.children;for(let c=0,d=l.length;c<d;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let i,r;return t.normal.x>0?(i=t.normal.x*this.min.x,r=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,r=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,r+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,r+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,r+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,r+=t.normal.z*this.min.z),i<=-t.constant&&r>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wl),pc.subVectors(this.max,wl),uo.subVectors(t.a,wl),co.subVectors(t.b,wl),fo.subVectors(t.c,wl),!sp(nA,uo,co,fo,pc)))return!1;yr.subVectors(co,uo),Mr.subVectors(fo,co),ts.subVectors(uo,fo);let i=[0,-yr.z,yr.y,0,-Mr.z,Mr.y,0,-ts.z,ts.y,yr.z,0,-yr.x,Mr.z,0,-Mr.x,ts.z,0,-ts.x,-yr.y,yr.x,0,-Mr.y,Mr.x,0,-ts.y,ts.x,0];return sp(i,uo,co,fo,pc)?(mc.crossVectors(yr,Mr),i=[mc.x,mc.y,mc.z],sp(i,uo,co,fo,pc)):!1}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Oa=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Wi=new ue,hc=new fs,uo=new ue,co=new ue,fo=new ue,yr=new ue,Mr=new ue,ts=new ue,wl=new ue,pc=new ue,mc=new ue,ns=new ue,nA=[1,0,0,0,1,0,0,0,1];function sp(o,t,i,r,l){for(let c=0,d=o.length-3;c<=d;c+=3){ns.fromArray(o,c);const p=l.x*Math.abs(ns.x)+l.y*Math.abs(ns.y)+l.z*Math.abs(ns.z),h=t.dot(ns),m=i.dot(ns),g=r.dot(ns);if(Math.max(-Math.max(h,m,g),Math.min(h,m,g))>p)return!1}return!0}const yn=new ue,gc=new Et;let iA=0;class wr extends cs{constructor(t,i,r=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iA++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=r,this.usage=OT,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?Cm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,r){t*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[r+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)gc.fromBufferAttribute(this,i),gc.applyMatrix3(t),this.setXY(i,gc.x,gc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix3(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyMatrix4(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.applyNormalMatrix(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)yn.fromBufferAttribute(this,i),yn.transformDirection(t),this.setXYZ(i,yn.x,yn.y,yn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let r=this.array[t*this.itemSize+i];return this.normalized&&(r=this._denormalize(r)),r}setComponent(t,i,r){return this.normalized&&(r=this._normalize(r)),this.array[t*this.itemSize+i]=r,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,r){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=i,this.array[t+1]=r,this}setXYZ(t,i,r,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this}setXYZW(t,i,r,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),r=this._normalize(r),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=r,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):HT(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):GT(t,this.array)}}class By extends wr{constructor(t,i,r){super(new Uint16Array(t),i,r)}}class Hy extends wr{constructor(t,i,r){super(new Uint32Array(t),i,r)}}class yi extends wr{constructor(t,i,r){super(new Float32Array(t),i,r)}}const aA=new fs,Cl=new ue,op=new ue;class Ro{constructor(t=new ue,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const r=this.center;i!==void 0?r.copy(i):aA.setFromPoints(t).getCenter(r);let l=0;for(let c=0,d=t.length;c<d;c++)l=Math.max(l,r.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const r=this.center.distanceToSquared(t);return i.copy(t),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cl.subVectors(t,this.center);const i=Cl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(Cl,l/r),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(op.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cl.copy(t.center).add(op)),this.expandByPoint(Cl.copy(t.center).sub(op))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let rA=0;const Ui=new Gt,lp=new si,ho=new ue,vi=new fs,Dl=new fs,la=new ue,vc=new ue,_c=new ue;class pa extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=Vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(PT(t)?Hy:By)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ft().getNormalMatrix(t);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,i,r){return Ui.makeTranslation(t,i,r),this.applyMatrix4(Ui),this}scale(t,i,r){return Ui.makeScale(t,i,r),this.applyMatrix4(Ui),this}lookAt(t){return lp.lookAt(t),lp.updateMatrix(),this.applyMatrix4(lp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new yi(r,3))}else{const r=Math.min(t.length,i.count);for(let l=0;l<r;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];vi.setFromBufferAttribute(c),this.morphTargetsRelative?(vc.addVectors(this.boundingBox.min,vi.min),_c.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(vc),this.boundingBox.expandByPoint(_c)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ro);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(t){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),i)for(let c=0,d=i.length;c<d;c++){const p=i[c];Dl.setFromBufferAttribute(p),this.morphTargetsRelative?(vc.addVectors(vi.min,Dl.min),_c.addVectors(vi.max,Dl.max),vi.expandByPoint(vc),vi.expandByPoint(_c)):(vi.expandByPoint(Dl.min),vi.expandByPoint(Dl.max))}vi.getCenter(r);let l=0;for(let c=0,d=t.count;c<d;c++)la.fromBufferAttribute(t,c),l=Math.max(l,r.distanceToSquared(la));if(i)for(let c=0,d=i.length;c<d;c++){const p=i[c],h=this.morphTargetsRelative;for(let m=0,g=p.count;m<g;m++)la.fromBufferAttribute(p,m),h&&(ho.fromBufferAttribute(t,m),la.add(ho)),l=Math.max(l,r.distanceToSquared(la))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==r.count)&&(d=new wr(new Float32Array(4*r.count),4),this.setAttribute("tangent",d));const p=[],h=[],m=new Uint8Array(r.count);for(let G=0;G<r.count;G++)p[G]=new ue,h[G]=new ue;const g=new ue,v=new ue,S=new ue,M=new Et,b=new Et,U=new Et,y=new ue,E=new ue;function O(G,P,Z){m[G]=m[P]=m[Z]=1,g.fromBufferAttribute(r,G),v.fromBufferAttribute(r,P),S.fromBufferAttribute(r,Z),M.fromBufferAttribute(c,G),b.fromBufferAttribute(c,P),U.fromBufferAttribute(c,Z),v.sub(g),S.sub(g),b.sub(M),U.sub(M);const W=1/(b.x*U.y-U.x*b.y);isFinite(W)&&(y.copy(v).multiplyScalar(U.y).addScaledVector(S,-b.y).multiplyScalar(W),E.copy(S).multiplyScalar(b.x).addScaledVector(v,-U.x).multiplyScalar(W),p[G].add(y),p[P].add(y),p[Z].add(y),h[G].add(E),h[P].add(E),h[Z].add(E))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let G=0,P=F.length;G<P;++G){const Z=F[G],W=Z.start,V=Z.count;for(let j=W,ee=Math.min(t.count,W+V);j<ee;j+=3)O(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const C=new ue,I=new ue,L=new ue,_=new ue;function T(G){L.fromBufferAttribute(l,G),_.copy(L);const P=p[G];C.copy(P),C.sub(L.multiplyScalar(L.dot(P))).normalize(),C.lengthSq()===0&&(Math.abs(_.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(_,C).normalize()),I.crossVectors(_,P);const W=I.dot(h[G])<0?-1:1;d.setXYZW(G,C.x,C.y,C.z,W)}for(let G=0,P=r.count;G<P;++G)m[G]&&T(G);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new wr(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let S=0,M=r.count;S<M;S++)r.setXYZ(S,0,0,0);const l=new ue,c=new ue,d=new ue,p=new ue,h=new ue,m=new ue,g=new ue,v=new ue;if(t)for(let S=0,M=t.count;S<M;S+=3){const b=t.getX(S+0),U=t.getX(S+1),y=t.getX(S+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,U),d.fromBufferAttribute(i,y),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),p.fromBufferAttribute(r,b),h.fromBufferAttribute(r,U),m.fromBufferAttribute(r,y),p.add(g),h.add(g),m.add(g),r.setXYZ(b,p.x,p.y,p.z),r.setXYZ(U,h.x,h.y,h.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=i.count;S<M;S+=3)l.fromBufferAttribute(i,S+0),c.fromBufferAttribute(i,S+1),d.fromBufferAttribute(i,S+2),g.subVectors(d,c),v.subVectors(l,c),g.cross(v),r.setXYZ(S+0,g.x,g.y,g.z),r.setXYZ(S+1,g.x,g.y,g.z),r.setXYZ(S+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)la.fromBufferAttribute(t,i),la.normalize(),t.setXYZ(i,la.x,la.y,la.z)}toNonIndexed(){function t(p,h){const m=p.array,g=p.itemSize,v=p.normalized,S=new m.constructor(h.length*g);let M=0,b=0;for(let U=0,y=h.length;U<y;U++){p.isInterleavedBufferAttribute?M=h[U]*p.data.stride+p.offset:M=h[U]*g;for(let E=0;E<g;E++)S[b++]=m[M++]}return new wr(S,g,v)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new pa,r=this.index.array,l=this.attributes;for(const p in l){const h=l[p],m=t(h,r);i.setAttribute(p,m)}const c=this.morphAttributes;for(const p in c){const h=[],m=c[p];for(let g=0,v=m.length;g<v;g++){const S=m[g],M=t(S,r);h.push(M)}i.morphAttributes[p]=h}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let p=0,h=d.length;p<h;p++){const m=d[p];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(t[m]=h[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const h in r){const m=r[h];t.data.attributes[h]=m.toJSON(t.data)}const l={};let c=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],g=[];for(let v=0,S=m.length;v<S;v++){const M=m[v];g.push(M.toJSON(t.data))}g.length>0&&(l[h]=g,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const p=this.boundingSphere;return p!==null&&(t.data.boundingSphere=p.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone());const l=t.attributes;for(const m in l){const g=l[m];this.setAttribute(m,g.clone(i))}const c=t.morphAttributes;for(const m in c){const g=[],v=c[m];for(let S=0,M=v.length;S<M;S++)g.push(v[S].clone(i));this.morphAttributes[m]=g}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let m=0,g=d.length;m<g;m++){const v=d[m];this.addGroup(v.start,v.count,v.materialIndex)}const p=t.boundingBox;p!==null&&(this.boundingBox=p.clone());const h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const up=new ue,sA=new ue,oA=new ft;class Ia{constructor(t=new ue(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,r,l){return this.normal.set(t,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,r){const l=up.subVectors(r,i).cross(sA.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,r=!0){const l=t.delta(up),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/c;return r===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),r=this.distanceToPoint(t.end);return i<0&&r>0||r<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const r=i||oA.getNormalMatrix(t),l=this.coplanarPoint(up).applyMatrix4(t),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let lA=0;class wo extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lA++}),this.uuid=Vl(),this.name="",this.type="Material",this.blending=zl,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gy,this.blendDst=vy,this.blendEquation=_o,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gh,this.stencilZFail=Gh,this.stencilZPass=Gh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const r=t[i];if(r===void 0){dt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){dt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector2&&r&&r.isVector2||l&&l.isEuler&&r&&r.isEuler||l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(t).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(t).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(t).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(t).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(t).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const d=[];for(const p in c){const h=c[p];delete h.metadata,d.push(h)}return d}if(i){const c=l(t.textures),d=l(t.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(r=>new Ia().fromJSON(r))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Et().fromArray(r)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Pa=new ue,cp=new ue,Sc=new ue,xc=new ue;class Gy{constructor(t=new ue,i=new ue(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Pa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(t))}distanceSqToSegment(t,i,r,l){cp.copy(t).add(i).multiplyScalar(.5),Sc.copy(i).sub(t).normalize(),xc.copy(this.origin).sub(cp);const c=t.distanceTo(i)*.5,d=-this.direction.dot(Sc),p=xc.dot(this.direction),h=-xc.dot(Sc),m=xc.lengthSq(),g=Math.abs(1-d*d);let v,S,M,b;if(g>0)if(v=d*h-p,S=d*p-h,b=c*g,v>=0)if(S>=-b)if(S<=b){const U=1/g;v*=U,S*=U,M=v*(v+d*S+2*p)+S*(d*v+S+2*h)+m}else S=c,v=Math.max(0,-(d*S+p)),M=-v*v+S*(S+2*h)+m;else S=-c,v=Math.max(0,-(d*S+p)),M=-v*v+S*(S+2*h)+m;else S<=-b?(v=Math.max(0,-(-d*c+p)),S=v>0?-c:Math.min(Math.max(-c,-h),c),M=-v*v+S*(S+2*h)+m):S<=b?(v=0,S=Math.min(Math.max(-c,-h),c),M=S*(S+2*h)+m):(v=Math.max(0,-(d*c+p)),S=v>0?c:Math.min(Math.max(-c,-h),c),M=-v*v+S*(S+2*h)+m);else S=d>0?-c:c,v=Math.max(0,-(d*S+p)),M=-v*v+S*(S+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(cp).addScaledVector(Sc,S),M}intersectSphere(t,i){if(t.radius<0)return null;Pa.subVectors(t.center,this.origin);const r=Pa.dot(this.direction),l=Pa.dot(Pa)-r*r,c=t.radius*t.radius;if(l>c)return null;const d=Math.sqrt(c-l),p=r-d,h=r+d;return h<0?null:p<0?this.at(h,i):this.at(p,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(t.normal)+t.constant)/i;return r>=0?r:null}intersectPlane(t,i){const r=this.distanceToPlane(t);return r===null?null:this.at(r,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let r,l,c,d,p,h;const m=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,S=this.origin;return m>=0?(r=(t.min.x-S.x)*m,l=(t.max.x-S.x)*m):(r=(t.max.x-S.x)*m,l=(t.min.x-S.x)*m),g>=0?(c=(t.min.y-S.y)*g,d=(t.max.y-S.y)*g):(c=(t.max.y-S.y)*g,d=(t.min.y-S.y)*g),r>d||c>l||((c>r||isNaN(r))&&(r=c),(d<l||isNaN(l))&&(l=d),v>=0?(p=(t.min.z-S.z)*v,h=(t.max.z-S.z)*v):(p=(t.max.z-S.z)*v,h=(t.min.z-S.z)*v),r>h||p>l)||((p>r||r!==r)&&(r=p),(h<l||l!==l)&&(l=h),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(t){return this.intersectBox(t,Pa)!==null}intersectTriangle(t,i,r,l,c){const d=this.origin,p=this.direction,h=p.x,m=p.y,g=p.z,v=t.x-d.x,S=t.y-d.y,M=t.z-d.z,b=i.x-d.x,U=i.y-d.y,y=i.z-d.z,E=r.x-d.x,O=r.y-d.y,F=r.z-d.z,C=Math.abs(h),I=Math.abs(m),L=Math.abs(g);let _,T,G,P,Z,W,V,j,ee,X,k,ne;if(C>=I&&C>=L?(G=h,W=v,ee=b,ne=E,h>=0?(_=m,T=g,P=S,Z=M,V=U,j=y,X=O,k=F):(_=g,T=m,P=M,Z=S,V=y,j=U,X=F,k=O)):I>=L?(G=m,W=S,ee=U,ne=O,m>=0?(_=g,T=h,P=M,Z=v,V=y,j=b,X=F,k=E):(_=h,T=g,P=v,Z=M,V=b,j=y,X=E,k=F)):(G=g,W=M,ee=y,ne=F,g>=0?(_=h,T=m,P=v,Z=S,V=b,j=U,X=E,k=O):(_=m,T=h,P=S,Z=v,V=U,j=b,X=O,k=E)),G===0)return null;const ie=_/G,de=T/G,Ae=1/G,Pe=P-ie*W,Ge=Z-de*W,D=V-ie*ee,K=j-de*ee,pe=X-ie*ne,ye=k-de*ne,ve=pe*K-ye*D,Le=Pe*ye-Ge*pe,$e=D*Ge-K*Pe;if(l){if(ve<0||Le<0||$e<0)return null}else if((ve<0||Le<0||$e<0)&&(ve>0||Le>0||$e>0))return null;const Me=ve+Le+$e;if(Me===0)return null;const we=Ae*(ve*W+Le*ee+$e*ne);return(Me>0?we<0:we>0)?null:this.at(we/Me,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vy extends wo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dr,this.combine=ym,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const RS=new Gt,is=new Gy,yc=new Ro,wS=new ue,Mc=new ue,Ec=new ue,bc=new ue,CS=new ue,DS=new ue,NS=new ue,Tc=new Et,Ac=new Et,Rc=new Et,fp=new $t,wc=new $t,US=new ue,Cc=new ue;class Qi extends si{constructor(t=new pa,i=new Vy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}getVertexPosition(t,i){return this.getVertexAttribute("position",t,i)}getVertexAttribute(t,i,r){const l=this.geometry,c=l.attributes[t],d=l.morphAttributes[t],p=l.morphTargetsRelative;r.fromBufferAttribute(c,i);const h=this.morphTargetInfluences;if(d&&h){wc.setScalar(0);for(let m=0,g=d.length;m<g;m++){const v=h[m];v!==0&&(fp.fromBufferAttribute(d[m],i),p?wc.addScaledVector(fp,v):wc.addScaledVector(fp.sub(r),v))}r.add(wc)}return r}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yc.copy(r.boundingSphere),yc.applyMatrix4(c),is.copy(t.ray).recast(t.near),!(yc.containsPoint(is.origin)===!1&&(is.intersectSphere(yc,wS)===null||is.origin.distanceToSquared(wS)>(t.far-t.near)**2))&&(RS.copy(c).invert(),is.copy(t.ray).applyMatrix4(RS),!(r.boundingBox!==null&&is.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(t,i,is)))}_computeIntersections(t,i,r){let l;const c=this.geometry,d=this.material,p=c.index,h=c.attributes.position,m=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,S=c.groups,M=c.drawRange;if(p!==null)if(Array.isArray(d))for(let b=0,U=S.length;b<U;b++){const y=S[b],E=d[y.materialIndex],O=Math.max(y.start,M.start),F=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let C=O,I=F;C<I;C+=3){const L=p.getX(C),_=p.getX(C+1),T=p.getX(C+2);l=Dc(this,E,t,r,m,g,v,L,_,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),U=Math.min(p.count,M.start+M.count);for(let y=b,E=U;y<E;y+=3){const O=p.getX(y),F=p.getX(y+1),C=p.getX(y+2);l=Dc(this,d,t,r,m,g,v,O,F,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(h!==void 0)if(Array.isArray(d))for(let b=0,U=S.length;b<U;b++){const y=S[b],E=d[y.materialIndex],O=Math.max(y.start,M.start),F=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let C=O,I=F;C<I;C+=3){const L=C,_=C+1,T=C+2;l=Dc(this,E,t,r,m,g,v,L,_,T),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const b=Math.max(0,M.start),U=Math.min(h.count,M.start+M.count);for(let y=b,E=U;y<E;y+=3){const O=y,F=y+1,C=y+2;l=Dc(this,d,t,r,m,g,v,O,F,C),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function uA(o,t,i,r,l,c,d,p){let h;if(t.side===ri?h=r.intersectTriangle(d,c,l,!0,p):h=r.intersectTriangle(l,c,d,t.side===os,p),h===null)return null;Cc.copy(p),Cc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Cc);return m<i.near||m>i.far?null:{distance:m,point:Cc.clone(),object:o}}function Dc(o,t,i,r,l,c,d,p,h,m){o.getVertexAttribute("position",p,Mc),o.getVertexAttribute("position",h,Ec),o.getVertexAttribute("position",m,bc);const g=uA(o,t,i,r,Mc,Ec,bc,US);if(g){const v=new ue;Rr.getBarycoord(US,Mc,Ec,bc,v),l&&(o.getVertexAttribute("uv",p,Tc),o.getVertexAttribute("uv",h,Ac),o.getVertexAttribute("uv",m,Rc),g.uv=new Et().addScaledVector(Tc,v.x).addScaledVector(Ac,v.y).addScaledVector(Rc,v.z)),c&&(o.getVertexAttribute("uv1",p,Tc),o.getVertexAttribute("uv1",h,Ac),o.getVertexAttribute("uv1",m,Rc),g.uv1=new Et().addScaledVector(Tc,v.x).addScaledVector(Ac,v.y).addScaledVector(Rc,v.z)),d&&(o.getVertexAttribute("normal",p,CS),o.getVertexAttribute("normal",h,DS),o.getVertexAttribute("normal",m,NS),g.normal=new ue().addScaledVector(CS,v.x).addScaledVector(DS,v.y).addScaledVector(NS,v.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const S={a:p,b:h,c:m,normal:new ue,materialIndex:0};Rr.getNormal(Mc,Ec,bc,S.normal),g.face=S,g.barycoord=v}return g}class ky extends Wn{constructor(t=null,i=1,r=1,l,c,d,p,h,m=mn,g=mn,v,S){super(null,d,p,h,m,g,l,c,v,S),this.isDataTexture=!0,this.image={data:t,width:i,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class LS extends wr{constructor(t,i,r,l=1){super(t,i,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const po=new Gt,OS=new Gt,Nc=[],PS=new fs,cA=new Gt,Nl=new Qi,Ul=new Ro;class fA extends Qi{constructor(t,i,r){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new LS(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<r;l++)this.setMatrixAt(l,cA)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,po),PS.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(PS)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ro),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<i;r++)this.getMatrixAt(r,po),Ul.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(Ul)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const r=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=r.length+1,d=t*c+1;for(let p=0;p<r.length;p++)r[p]=l[d+p]}raycast(t,i){const r=this.matrixWorld,l=this.count;if(Nl.geometry=this.geometry,Nl.material=this.material,Nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(r),t.ray.intersectsSphere(Ul)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,po),OS.multiplyMatrices(r,po),Nl.matrixWorld=OS,Nl.raycast(t,Nc);for(let d=0,p=Nc.length;d<p;d++){const h=Nc[d];h.instanceId=c,h.object=this,i.push(h)}Nc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new LS(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const r=i.morphTargetInfluences,l=r.length+1;this.morphTexture===null&&(this.morphTexture=new ky(new Float32Array(l*this.count),l,this.count,Tm,Li));const c=this.morphTexture.source.data.data;let d=0;for(let m=0;m<r.length;m++)d+=r[m];const p=this.geometry.morphTargetsRelative?1:1-d,h=l*t;return c[h]=p,c.set(r,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const as=new Ro,dA=new Et(.5,.5),Uc=new ue;class Gl{constructor(t=new Ia,i=new Ia,r=new Ia,l=new Ia,c=new Ia,d=new Ia){this.planes=[t,i,r,l,c,d]}set(t,i,r,l,c,d){const p=this.planes;return p[0].copy(t),p[1].copy(i),p[2].copy(r),p[3].copy(l),p[4].copy(c),p[5].copy(d),this}copy(t){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(t.planes[r]);return this}setFromProjectionMatrix(t,i=Yi,r=!1){const l=this.planes,c=t.elements,d=c[0],p=c[1],h=c[2],m=c[3],g=c[4],v=c[5],S=c[6],M=c[7],b=c[8],U=c[9],y=c[10],E=c[11],O=c[12],F=c[13],C=c[14],I=c[15];if(l[0].setComponents(m-d,M-g,E-b,I-O).normalize(),l[1].setComponents(m+d,M+g,E+b,I+O).normalize(),l[2].setComponents(m+p,M+v,E+U,I+F).normalize(),l[3].setComponents(m-p,M-v,E-U,I-F).normalize(),r)l[4].setComponents(h,S,y,C).normalize(),l[5].setComponents(m-h,M-S,E-y,I-C).normalize();else if(l[4].setComponents(m-h,M-S,E-y,I-C).normalize(),i===Yi)l[5].setComponents(m+h,M+S,E+y,I+C).normalize();else if(i===Hl)l[5].setComponents(h,S,y,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);const i=dA.distanceTo(t.center);return as.radius=.7071067811865476+i,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){const i=this.planes,r=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Uc.x=l.normal.x>0?t.max.x:t.min.x,Uc.y=l.normal.y>0?t.max.y:t.min.y,Uc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const IS=new Gt;class Um{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,r=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];IS.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),r[l]===void 0&&(r[l]=new Gl),r[l].setFromProjectionMatrix(IS,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,r=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Gl),i[l].copy(r[l]);return this._count=t._count,this}clone(){return new Um().copy(this)}}class Xy extends wo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zS=new Gt,hm=new Gy,Lc=new Ro,Oc=new ue;class hA extends si{constructor(t=new pa,i=new Xy){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const r=this.geometry,l=this.matrixWorld,c=t.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Lc.copy(r.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=c,t.ray.intersectsSphere(Lc)===!1)return;zS.copy(l).invert(),hm.copy(t.ray).applyMatrix4(zS);const p=c/l.getMaxScaleOnAxis(),h=p*p,m=r.index,v=r.attributes.position;if(m!==null){const S=Math.max(0,d.start),M=Math.min(m.count,d.start+d.count);for(let b=S,U=M;b<U;b++){const y=m.getX(b);Oc.fromBufferAttribute(v,y),FS(Oc,y,h,l,t,i,this)}}else{const S=Math.max(0,d.start),M=Math.min(v.count,d.start+d.count);for(let b=S,U=M;b<U;b++)Oc.fromBufferAttribute(v,b),FS(Oc,b,h,l,t,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=l.length;c<d;c++){const p=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=c}}}}}function FS(o,t,i,r,l,c,d){const p=hm.distanceSqToPoint(o);if(p<i){const h=new ue;hm.closestPointToPoint(o,h),h.applyMatrix4(r);const m=l.ray.origin.distanceTo(h);if(m<l.near||m>l.far)return;c.push({distance:m,distanceToRay:Math.sqrt(p),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:d})}}class Wy extends Wn{constructor(t=[],i=Cr,r,l,c,d,p,h,m,g){super(t,i,r,l,c,d,p,h,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pA extends Wn{constructor(t,i,r,l,c,d,p,h,m){super(t,i,r,l,c,d,p,h,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bo extends Wn{constructor(t,i,r=ha,l,c,d,p=mn,h=mn,m,g=ka,v=1){if(g!==ka&&g!==Fa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const S={width:t,height:i,depth:v};super(S,l,c,d,p,h,g,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class qy extends bo{constructor(t,i=ha,r=Cr,l,c,d=mn,p=mn,h,m=ka){const g={width:t,height:t,depth:1},v=[g,g,g,g,g,g];super(t,t,i,r,l,c,d,p,h,m),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Yy extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kl extends pa{constructor(t=1,i=1,r=1,l=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:d};const p=this;l=Math.floor(l),c=Math.floor(c),d=Math.floor(d);const h=[],m=[],g=[],v=[];let S=0,M=0;b("z","y","x",-1,-1,r,i,t,d,c,0),b("z","y","x",1,-1,r,i,-t,d,c,1),b("x","z","y",1,1,t,r,i,l,d,2),b("x","z","y",1,-1,t,r,-i,l,d,3),b("x","y","z",1,-1,t,i,r,l,c,4),b("x","y","z",-1,-1,t,i,-r,l,c,5),this.setIndex(h),this.setAttribute("position",new yi(m,3)),this.setAttribute("normal",new yi(g,3)),this.setAttribute("uv",new yi(v,2));function b(U,y,E,O,F,C,I,L,_,T,G){const P=C/_,Z=I/T,W=C/2,V=I/2,j=L/2,ee=_+1,X=T+1;let k=0,ne=0;const ie=new ue;for(let de=0;de<X;de++){const Ae=de*Z-V;for(let Pe=0;Pe<ee;Pe++){const Ge=Pe*P-W;ie[U]=Ge*O,ie[y]=Ae*F,ie[E]=j,m.push(ie.x,ie.y,ie.z),ie[U]=0,ie[y]=0,ie[E]=L>0?1:-1,g.push(ie.x,ie.y,ie.z),v.push(Pe/_),v.push(1-de/T),k+=1}}for(let de=0;de<T;de++)for(let Ae=0;Ae<_;Ae++){const Pe=S+Ae+ee*de,Ge=S+Ae+ee*(de+1),D=S+(Ae+1)+ee*(de+1),K=S+(Ae+1)+ee*de;h.push(Pe,Ge,K),h.push(Ge,D,K),ne+=6}p.addGroup(M,ne,G),M+=ne,S+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Lm extends pa{constructor(t=1,i=1,r=1,l=32,c=1,d=!1,p=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:l,heightSegments:c,openEnded:d,thetaStart:p,thetaLength:h};const m=this;l=Math.floor(l),c=Math.floor(c);const g=[],v=[],S=[],M=[];let b=0;const U=[],y=r/2;let E=0;O(),d===!1&&(t>0&&F(!0),i>0&&F(!1)),this.setIndex(g),this.setAttribute("position",new yi(v,3)),this.setAttribute("normal",new yi(S,3)),this.setAttribute("uv",new yi(M,2));function O(){const C=new ue,I=new ue;let L=0;const _=(i-t)/r;for(let T=0;T<=c;T++){const G=[],P=T/c,Z=P*(i-t)+t;for(let W=0;W<=l;W++){const V=W/l,j=V*h+p,ee=Math.sin(j),X=Math.cos(j);I.x=Z*ee,I.y=-P*r+y,I.z=Z*X,v.push(I.x,I.y,I.z),C.set(ee,_,X).normalize(),S.push(C.x,C.y,C.z),M.push(V,1-P),G.push(b++)}U.push(G)}for(let T=0;T<l;T++)for(let G=0;G<c;G++){const P=U[G][T],Z=U[G+1][T],W=U[G+1][T+1],V=U[G][T+1];(t>0||G!==0)&&(g.push(P,Z,V),L+=3),(i>0||G!==c-1)&&(g.push(Z,W,V),L+=3)}m.addGroup(E,L,0),E+=L}function F(C){const I=b,L=new Et,_=new ue;let T=0;const G=C===!0?t:i,P=C===!0?1:-1;for(let W=1;W<=l;W++)v.push(0,y*P,0),S.push(0,P,0),M.push(.5,.5),b++;const Z=b;for(let W=0;W<=l;W++){const j=W/l*h+p,ee=Math.cos(j),X=Math.sin(j);_.x=G*X,_.y=y*P,_.z=G*ee,v.push(_.x,_.y,_.z),S.push(0,P,0),L.x=ee*.5+.5,L.y=X*.5*P+.5,M.push(L.x,L.y),b++}for(let W=0;W<l;W++){const V=I+W,j=Z+W;C===!0?g.push(j,j+1,V):g.push(j+1,j,V),T+=3}m.addGroup(E,T,C===!0?1:2),E+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Om extends Lm{constructor(t=1,i=1,r=32,l=1,c=!1,d=0,p=Math.PI*2){super(0,t,i,r,l,c,d,p),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:p}}static fromJSON(t){return new Om(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rs extends pa{constructor(t=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:l};const c=t/2,d=i/2,p=Math.floor(r),h=Math.floor(l),m=p+1,g=h+1,v=t/p,S=i/h,M=[],b=[],U=[],y=[];for(let E=0;E<g;E++){const O=E*S-d;for(let F=0;F<m;F++){const C=F*v-c;b.push(C,-O,0),U.push(0,0,1),y.push(F/p),y.push(1-E/h)}}for(let E=0;E<h;E++)for(let O=0;O<p;O++){const F=O+m*E,C=O+m*(E+1),I=O+1+m*(E+1),L=O+1+m*E;M.push(F,C,L),M.push(C,I,L)}this.setIndex(M),this.setAttribute("position",new yi(b,3)),this.setAttribute("normal",new yi(U,3)),this.setAttribute("uv",new yi(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rs(t.width,t.height,t.widthSegments,t.heightSegments)}}function To(o){const t={};for(const i in o){t[i]={};for(const r in o[i]){const l=o[i][r];if(BS(l))l.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=l.clone();else if(Array.isArray(l))if(BS(l[0])){const c=[];for(let d=0,p=l.length;d<p;d++)c[d]=l[d].clone();t[i][r]=c}else t[i][r]=l.slice();else t[i][r]=l}}return t}function Jn(o){const t={};for(let i=0;i<o.length;i++){const r=To(o[i]);for(const l in r)t[l]=r[l]}return t}function BS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function mA(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function Zy(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Nt.workingColorSpace}const Ky={clone:To,merge:Jn};var gA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Nr extends wo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gA,this.fragmentShader=vA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=To(t.uniforms),this.uniformsGroups=mA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const r in t.uniforms){const l=t.uniforms[r];switch(this.uniforms[r]={},l.type){case"t":this.uniforms[r].value=i[l.value]||null;break;case"c":this.uniforms[r].value=new Mt().setHex(l.value);break;case"v2":this.uniforms[r].value=new Et().fromArray(l.value);break;case"v3":this.uniforms[r].value=new ue().fromArray(l.value);break;case"v4":this.uniforms[r].value=new $t().fromArray(l.value);break;case"m3":this.uniforms[r].value=new ft().fromArray(l.value);break;case"m4":this.uniforms[r].value=new Gt().fromArray(l.value);break;default:this.uniforms[r].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)this.extensions[r]=t.extensions[r];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class _A extends Nr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class HS extends wo{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cm,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dr,this.combine=ym,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class SA extends wo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xA extends wo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Qy extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class yA extends Qy{constructor(t,i,r){super(t,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const dp=new Gt,GS=new ue,VS=new ue;class MA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;GS.setFromMatrixPosition(t.matrixWorld),i.position.copy(GS),VS.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(VS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,r,l){dp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),r.setFromProjectionMatrix(dp,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,d=l?l.z/c.x:1,p=l?l.w/c.y:1,h=l?l.x/c.x:0,m=l?l.y/c.y:0;t.coordinateSystem===Hl||t.reversedDepth?i.set(.5*d,0,0,.5*d+h,0,.5*p,0,.5*p+m,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+h,0,.5*p,0,.5*p+m,0,0,.5,.5,0,0,0,1),i.multiply(dp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pc=new ue,Ic=new Ao,ua=new ue;class Jy extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pc,Ic,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,ua.set(1,1,1)).invert()}updateWorldMatrix(t,i,r=!1){const l=super.updateWorldMatrix(t,i,r);return this.matrixWorld.decompose(Pc,Ic,ua),ua.x===1&&ua.y===1&&ua.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pc,Ic,ua.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}}const Er=new ue,kS=new Et,XS=new Et;class qi extends Jy{constructor(t=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=fm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fm*2*Math.atan(Math.tan(Vh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,r){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-t/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Er.x,Er.y).multiplyScalar(-t/Er.z)}getViewSize(t,i){return this.getViewBounds(t,kS,XS),i.subVectors(XS,kS)}setViewOffset(t,i,r,l,c,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Vh*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const h=d.fullWidth,m=d.fullHeight;c+=d.offsetX*l/h,i-=d.offsetY*r/m,l*=d.width/h,r*=d.height/m}const p=this.filmOffset;p!==0&&(c+=t*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class jy extends Jy{constructor(t=-1,i=1,r=1,l=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,r,l,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-t,d=r+t,p=l+i,h=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,d=c+m*this.view.width,p-=g*this.view.offsetY,h=p-g*this.view.height}this.projectionMatrix.makeOrthographic(c,d,p,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class EA extends MA{constructor(){super(new jy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class bA extends Qy{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new EA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}const mo=-90,go=1;class Pm extends si{constructor(t,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new qi(mo,go,t,i);l.layers=this.layers,this.add(l);const c=new qi(mo,go,t,i);c.layers=this.layers,this.add(c);const d=new qi(mo,go,t,i);d.layers=this.layers,this.add(d);const p=new qi(mo,go,t,i);p.layers=this.layers,this.add(p);const h=new qi(mo,go,t,i);h.layers=this.layers,this.add(h);const m=new qi(mo,go,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[r,l,c,d,p,h]=i;for(const m of i)this.remove(m);if(t===Yi)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Hl)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,d,p,h,m,g]=this.children,v=t.getRenderTarget(),S=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;const U=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(r,0,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(r,1,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(r,2,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(r,3,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(r,4,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),r.texture.mipmapsAutoUpdate=U,t.setRenderTarget(r,5,l),y&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),t.setRenderTarget(v,S,M),t.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class TA extends qi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function WS(o,t,i,r){const l=AA(r);switch(i){case Dy:return o*t;case Tm:return o*t/l.components*l.byteLength;case Am:return o*t/l.components*l.byteLength;case us:return o*t*2/l.components*l.byteLength;case Rm:return o*t*2/l.components*l.byteLength;case Ny:return o*t*3/l.components*l.byteLength;case da:return o*t*4/l.components*l.byteLength;case wm:return o*t*4/l.components*l.byteLength;case kc:case Xc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Wc:case qc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Pp:case zp:return Math.max(o,16)*Math.max(t,8)/4;case Op:case Ip:return Math.max(o,8)*Math.max(t,8)/2;case Fp:case Bp:case Gp:case Vp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Hp:case Jc:case kp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Xp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Wp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case qp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Zp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case Kp:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case Qp:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case Jp:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case jp:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case $p:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case em:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case tm:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case nm:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case im:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case am:case rm:case sm:return Math.ceil(o/4)*Math.ceil(t/4)*16;case om:case lm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case jc:case um:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function AA(o){switch(o){case Si:case Ay:return{byteLength:1,components:1};case Bl:case Ry:case Ki:return{byteLength:2,components:1};case Em:case bm:return{byteLength:2,components:4};case ha:case Mm:case Li:return{byteLength:4,components:1};case wy:case Cy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xm}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $y(){let o=null,t=!1,i=null,r=null;function l(c,d){r=o.requestAnimationFrame(l),i(c,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(r=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function RA(o){const t=new WeakMap;function i(h,m){const g=h.array,v=h.usage,S=g.byteLength,M=o.createBuffer();o.bindBuffer(m,M),o.bufferData(m,g,v),h.onUploadCallback();let b;if(g instanceof Float32Array)b=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)b=o.HALF_FLOAT;else if(g instanceof Uint16Array)b=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)b=o.SHORT;else if(g instanceof Uint32Array)b=o.UNSIGNED_INT;else if(g instanceof Int32Array)b=o.INT;else if(g instanceof Int8Array)b=o.BYTE;else if(g instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:b,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:S}}function r(h,m,g){const v=m.array,S=m.updateRanges;if(o.bindBuffer(g,h),S.length===0)o.bufferSubData(g,0,v);else{S.sort(l);let M=0;for(let b=1;b<S.length;b++){const U=S[M],y=S[b];y.start<=U.start+U.count+1?U.count=Math.max(U.count,y.start+y.count-U.start):(++M,S[M]=y)}S.length=M+1;for(let b=0,U=S.length;b<U;b++){const y=S[b];o.bufferSubData(g,y.start*v.BYTES_PER_ELEMENT,v,y.start,y.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(h,m){return h.start-m.start}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function d(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(o.deleteBuffer(m.buffer),t.delete(h))}function p(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=t.get(h);(!v||v.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=t.get(h);if(g===void 0)t.set(h,i(h,m));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,m),g.version=h.version}}return{get:c,remove:d,update:p}}var wA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CA=`#ifdef USE_ALPHAHASH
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
#endif`,DA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,NA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,UA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,LA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,OA=`#ifdef USE_AOMAP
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
#endif`,PA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,IA=`#ifdef USE_BATCHING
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
#endif`,zA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,FA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,GA=`#ifdef USE_IRIDESCENCE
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
#endif`,VA=`#ifdef USE_BUMPMAP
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
#endif`,kA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,XA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,WA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,YA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ZA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,KA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,QA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,JA=`#define PI 3.141592653589793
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
} // validated`,jA=`vec3 transformedNormal = objectNormal;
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
#endif`,$A=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i3="gl_FragColor = linearToOutputTexel( gl_FragColor );",a3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r3=`#ifdef USE_ENVMAP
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
#endif`,s3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o3=`#ifdef USE_ENVMAP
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
#endif`,l3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u3=`#ifdef USE_ENVMAP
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
#endif`,c3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p3=`#ifdef USE_GRADIENTMAP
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
}`,m3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S3=`#ifdef USE_ANISOTROPY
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
#endif`,x3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b3=`PhysicalMaterial material;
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
#endif`,T3=`uniform sampler2D dfgLUT;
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
}`,A3=`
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
#endif`,R3=`#if defined( RE_IndirectDiffuse )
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
#endif`,w3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z3=`#if defined( USE_POINTS_UV )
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
#endif`,F3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G3=`#if defined( USE_MORPHCOLORS )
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
#endif`,V3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k3=`#ifdef USE_MORPHTARGETS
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
#endif`,X3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q3=`#ifdef USE_NORMALMAP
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
#endif`,J3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,aR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dR=`float getShadowMask() {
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
}`,hR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pR=`#ifdef USE_SKINNING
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
#endif`,mR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gR=`#ifdef USE_SKINNING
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
#endif`,vR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_R=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yR=`#ifdef USE_TRANSMISSION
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
#endif`,MR=`#ifdef USE_TRANSMISSION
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
#endif`,ER=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wR=`uniform sampler2D t2D;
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
}`,CR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DR=`uniform float backgroundBlurriness;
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
}`,NR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LR=`#include <common>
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
}`,OR=`#if DEPTH_PACKING == 3200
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
}`,PR=`#define DISTANCE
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
}`,IR=`#define DISTANCE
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
}`,zR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BR=`uniform float scale;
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
}`,HR=`uniform vec3 diffuse;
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
}`,GR=`#include <common>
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
}`,VR=`uniform vec3 diffuse;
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
}`,kR=`#define LAMBERT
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
}`,XR=`#define LAMBERT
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
}`,WR=`#define MATCAP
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
}`,qR=`#define MATCAP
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
}`,YR=`#define NORMAL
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
}`,ZR=`#define NORMAL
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
}`,KR=`#define PHONG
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
}`,QR=`#define PHONG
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
}`,JR=`#define STANDARD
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
}`,jR=`#define STANDARD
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
}`,$R=`#define TOON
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
}`,e2=`#define TOON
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
}`,t2=`uniform float size;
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#include <common>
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
}`,a2=`uniform vec3 color;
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
}`,r2=`uniform float rotation;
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
}`,s2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:wA,alphahash_pars_fragment:CA,alphamap_fragment:DA,alphamap_pars_fragment:NA,alphatest_fragment:UA,alphatest_pars_fragment:LA,aomap_fragment:OA,aomap_pars_fragment:PA,batching_pars_vertex:IA,batching_vertex:zA,begin_vertex:FA,beginnormal_vertex:BA,bsdfs:HA,iridescence_fragment:GA,bumpmap_pars_fragment:VA,clipping_planes_fragment:kA,clipping_planes_pars_fragment:XA,clipping_planes_pars_vertex:WA,clipping_planes_vertex:qA,color_fragment:YA,color_pars_fragment:ZA,color_pars_vertex:KA,color_vertex:QA,common:JA,defaultnormal_vertex:jA,displacementmap_pars_vertex:$A,displacementmap_vertex:e3,emissivemap_fragment:t3,emissivemap_pars_fragment:n3,colorspace_fragment:i3,colorspace_pars_fragment:a3,envmap_fragment:r3,envmap_common_pars_fragment:s3,envmap_pars_fragment:o3,envmap_pars_vertex:l3,envmap_physical_pars_fragment:S3,envmap_vertex:u3,fog_vertex:c3,fog_pars_vertex:f3,fog_fragment:d3,fog_pars_fragment:h3,gradientmap_pars_fragment:p3,lightmap_pars_fragment:m3,lights_lambert_fragment:g3,lights_lambert_pars_fragment:v3,lights_pars_begin:_3,lights_toon_fragment:x3,lights_toon_pars_fragment:y3,lights_phong_fragment:M3,lights_phong_pars_fragment:E3,lights_physical_fragment:b3,lights_physical_pars_fragment:T3,lights_fragment_begin:A3,lights_fragment_maps:R3,lights_fragment_end:w3,lightprobes_pars_fragment:C3,logdepthbuf_fragment:D3,logdepthbuf_pars_fragment:N3,logdepthbuf_pars_vertex:U3,logdepthbuf_vertex:L3,map_fragment:O3,map_pars_fragment:P3,map_particle_fragment:I3,map_particle_pars_fragment:z3,metalnessmap_fragment:F3,metalnessmap_pars_fragment:B3,morphinstance_vertex:H3,morphcolor_vertex:G3,morphnormal_vertex:V3,morphtarget_pars_vertex:k3,morphtarget_vertex:X3,normal_fragment_begin:W3,normal_fragment_maps:q3,normal_pars_fragment:Y3,normal_pars_vertex:Z3,normal_vertex:K3,normalmap_pars_fragment:Q3,clearcoat_normal_fragment_begin:J3,clearcoat_normal_fragment_maps:j3,clearcoat_pars_fragment:$3,iridescence_pars_fragment:eR,opaque_fragment:tR,packing:nR,premultiplied_alpha_fragment:iR,project_vertex:aR,dithering_fragment:rR,dithering_pars_fragment:sR,roughnessmap_fragment:oR,roughnessmap_pars_fragment:lR,shadowmap_pars_fragment:uR,shadowmap_pars_vertex:cR,shadowmap_vertex:fR,shadowmask_pars_fragment:dR,skinbase_vertex:hR,skinning_pars_vertex:pR,skinning_vertex:mR,skinnormal_vertex:gR,specularmap_fragment:vR,specularmap_pars_fragment:_R,tonemapping_fragment:SR,tonemapping_pars_fragment:xR,transmission_fragment:yR,transmission_pars_fragment:MR,uv_pars_fragment:ER,uv_pars_vertex:bR,uv_vertex:TR,worldpos_vertex:AR,background_vert:RR,background_frag:wR,backgroundCube_vert:CR,backgroundCube_frag:DR,cube_vert:NR,cube_frag:UR,depth_vert:LR,depth_frag:OR,distance_vert:PR,distance_frag:IR,equirect_vert:zR,equirect_frag:FR,linedashed_vert:BR,linedashed_frag:HR,meshbasic_vert:GR,meshbasic_frag:VR,meshlambert_vert:kR,meshlambert_frag:XR,meshmatcap_vert:WR,meshmatcap_frag:qR,meshnormal_vert:YR,meshnormal_frag:ZR,meshphong_vert:KR,meshphong_frag:QR,meshphysical_vert:JR,meshphysical_frag:jR,meshtoon_vert:$R,meshtoon_frag:e2,points_vert:t2,points_frag:n2,shadow_vert:i2,shadow_frag:a2,sprite_vert:r2,sprite_frag:s2};class Im extends Zi{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const r={width:t,height:t,depth:1},l=[r,r,r,r,r,r];this.texture=new Wy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new kl(5,5,5),c=new Nr({name:"CubemapFromEquirect",uniforms:To(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ri,blending:So});c.uniforms.tEquirect.value=i;const d=new Qi(l,c),p=i.minFilter;return i.minFilter===Mo&&(i.minFilter=ai),new Pm(1,10,this).update(t,d),i.minFilter=p,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,r=!0,l=!0){const c=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,r,l);t.setRenderTarget(c)}}class eM{constructor(t,i){this._renderer=t,this._name=i,this._cubeCamera=new Pm(1,10,null),this._boxMesh=new Qi(new kl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,i){let r;return t.mapping===Cr||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=YS(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qS(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=t,this.render(i,0,r),i}render(t,i,r){const l=this._boxMesh,c=this._cubeCamera;l.material=r,c.renderTarget=t,c.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=YS(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qS(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function nf(o,t,i){return new Im(o,{minFilter:Mo,generateMipmaps:t,type:Ki,colorSpace:$c,depthBuffer:i})}function Co(o,t,i){return new Nr({name:o,uniforms:t,vertexShader:xt.cube_vert,fragmentShader:i,side:ri,blending:So,depthTest:!1,depthWrite:!1})}function qS(o){return Co(o+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function YS(o){return Co(o+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const o2=256,ZS=256,l2=512;class u2{constructor(t){this._cubeMapGenerator=new eM(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,i,r=null){const l=i*9-1,c=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(dm(6/c),16),o2),p=Math.min(2*d,ZS),h=2/p,m=2/d,g=Math.max(Math.sqrt(Math.max(c*c-m*m/3-h*h/6,0)),.25*m);r!==null&&r.width!==d&&(r.dispose(),r=null),r===null&&(r=nf(d,!1,!1),r.texture.minFilter=ai);const v=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c2());const S=this._blurMaterial.uniforms;return S.envMap.value=v.texture,S.falloff.value=-.5/(g*g),S.level.value=Math.log2(v.width/p),S.sourceSize.value=p,S.radius.value=d>16?Math.ceil(4*g/h):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const i=t.image,l=t.mapping===Cr||t.mapping===ls?i[0].width||i[0].image.width:i.width/8,c=Math.min(Math.max(dm(l),ZS),l2);return this._sourceTarget!==null&&this._sourceTarget.width!==c&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nf(c,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function c2(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Xe={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},fa={basic:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Jn([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Jn([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Jn([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Mt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Jn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Jn([Xe.points,Xe.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Jn([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Jn([Xe.common,Xe.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Jn([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Jn([Xe.sprite,Xe.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Jn([Xe.common,Xe.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Jn([Xe.lights,Xe.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};fa.physical={uniforms:Jn([fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const zc={r:0,b:0,g:0},f2=new Gt,tM=new ft;tM.set(-1,0,0,0,1,0,0,0,1);function d2(o,t,i,r,l,c){const d=new Mt(0);let p=l===!0?0:1,h,m,g=null,v=0,S=null,M=new WeakMap,b=null;function U(I){let L=I.isScene===!0?I.background:null;if(L&&L.isTexture){const _=L.mapping;(_===Cr||_===ls||_===Gc||_===Vc)&&I.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=y(I):L=t.get(L)}return L}function y(I){const L=I.background;let _=M.get(I);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},M.set(I,_));const T=I.backgroundBlurriness;if(_.texture!==L||_.version!==L.pmremVersion||_.blurriness!==T){const G=L.image;if(!(G&&(L.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;b===null&&(b=new u2(o)),_.renderTarget=b.fromTexture(L,T,_.renderTarget),_.texture!==L&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),L.addEventListener("dispose",_.onTextureDispose),_.texture=L),_.version=L.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function E(I){let L=!1;const _=U(I);_===null?F(d,p):_&&_.isColor&&(F(_,1),L=!0);const T=o.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,c):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||L)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function O(I,L){const _=U(L);_&&_.isCubeTexture?(m===void 0&&(m=new Qi(new kl(1,1,1),new Nr({name:"BackgroundCubeMaterial",uniforms:To(fa.backgroundCube.uniforms),vertexShader:fa.backgroundCube.vertexShader,fragmentShader:fa.backgroundCube.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(T,G,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(m)),m.material.uniforms.envMap.value=_,m.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(L.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(tM),m.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Yt,(g!==_||v!==_.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=_,v=_.version,S=o.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Qi(new rs(2,2),new Nr({name:"BackgroundMaterial",uniforms:To(fa.background.uniforms),vertexShader:fa.background.vertexShader,fragmentShader:fa.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Nt.getTransfer(_.colorSpace)!==Yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(g!==_||v!==_.version||S!==o.toneMapping)&&(h.material.needsUpdate=!0,g=_,v=_.version,S=o.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function F(I,L){I.getRGB(zc,Zy(o)),i.buffers.color.setClear(zc.r,zc.g,zc.b,L,c)}function C(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),M=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return d},setClearColor:function(I,L=1){d.set(I),p=L,F(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,F(d,p)},render:E,addToRenderList:O,dispose:C}}function h2(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=S(null);let c=l,d=!1;function p(Z,W,V,j,ee){let X=!1;const k=v(Z,j,V,W);c!==k&&(c=k,m(c.object)),X=M(Z,j,V,ee),X&&b(Z,j,V,ee),ee!==null&&t.update(ee,o.ELEMENT_ARRAY_BUFFER),(X||d)&&(d=!1,C(Z,W,V,j),ee!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(ee).buffer))}function h(){return o.createVertexArray()}function m(Z){return o.bindVertexArray(Z)}function g(Z){return o.deleteVertexArray(Z)}function v(Z,W,V,j){const ee=j.wireframe===!0;let X=r[W.id];X===void 0&&(X={},r[W.id]=X);const k=Z.isInstancedMesh===!0?Z.id:0;let ne=X[k];ne===void 0&&(ne={},X[k]=ne);let ie=ne[V.id];ie===void 0&&(ie={},ne[V.id]=ie);let de=ie[ee];return de===void 0&&(de=S(h()),ie[ee]=de),de}function S(Z){const W=[],V=[],j=[];for(let ee=0;ee<i;ee++)W[ee]=0,V[ee]=0,j[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:V,attributeDivisors:j,object:Z,attributes:{},index:null}}function M(Z,W,V,j){const ee=c.attributes,X=W.attributes;let k=0;const ne=V.getAttributes();for(const ie in ne)if(ne[ie].location>=0){const Ae=ee[ie];let Pe=X[ie];if(Pe===void 0&&(ie==="instanceMatrix"&&Z.instanceMatrix&&(Pe=Z.instanceMatrix),ie==="instanceColor"&&Z.instanceColor&&(Pe=Z.instanceColor)),Ae===void 0||Ae.attribute!==Pe||Pe&&Ae.data!==Pe.data)return!0;k++}return c.attributesNum!==k||c.index!==j}function b(Z,W,V,j){const ee={},X=W.attributes;let k=0;const ne=V.getAttributes();for(const ie in ne)if(ne[ie].location>=0){let Ae=X[ie];Ae===void 0&&(ie==="instanceMatrix"&&Z.instanceMatrix&&(Ae=Z.instanceMatrix),ie==="instanceColor"&&Z.instanceColor&&(Ae=Z.instanceColor));const Pe={};Pe.attribute=Ae,Ae&&Ae.data&&(Pe.data=Ae.data),ee[ie]=Pe,k++}c.attributes=ee,c.attributesNum=k,c.index=j}function U(){const Z=c.newAttributes;for(let W=0,V=Z.length;W<V;W++)Z[W]=0}function y(Z){E(Z,0)}function E(Z,W){const V=c.newAttributes,j=c.enabledAttributes,ee=c.attributeDivisors;V[Z]=1,j[Z]===0&&(o.enableVertexAttribArray(Z),j[Z]=1),ee[Z]!==W&&(o.vertexAttribDivisor(Z,W),ee[Z]=W)}function O(){const Z=c.newAttributes,W=c.enabledAttributes;for(let V=0,j=W.length;V<j;V++)W[V]!==Z[V]&&(o.disableVertexAttribArray(V),W[V]=0)}function F(Z,W,V,j,ee,X,k){k===!0?o.vertexAttribIPointer(Z,W,V,ee,X):o.vertexAttribPointer(Z,W,V,j,ee,X)}function C(Z,W,V,j){U();const ee=j.attributes,X=V.getAttributes(),k=W.defaultAttributeValues;for(const ne in X){const ie=X[ne];if(ie.location>=0){let de=ee[ne];if(de===void 0&&(ne==="instanceMatrix"&&Z.instanceMatrix&&(de=Z.instanceMatrix),ne==="instanceColor"&&Z.instanceColor&&(de=Z.instanceColor)),de!==void 0){const Ae=de.normalized,Pe=de.itemSize,Ge=t.get(de);if(Ge===void 0)continue;const D=Ge.buffer,K=Ge.type,pe=Ge.bytesPerElement,ye=K===o.INT||K===o.UNSIGNED_INT||de.gpuType===Mm;if(de.isInterleavedBufferAttribute){const ve=de.data,Le=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,$e=de.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Me=0;Me<ie.locationSize;Me++)E(ie.location+Me,ve.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Me=0;Me<ie.locationSize;Me++)y(ie.location+Me);o.bindBuffer(o.ARRAY_BUFFER,D);for(let Me=0;Me<ie.locationSize;Me++)F(ie.location+Me,Pe/ie.locationSize,K,Ae,Le*pe,($e+Pe/ie.locationSize*Me)*pe,ye)}else{if(de.isInstancedBufferAttribute){for(let ve=0;ve<ie.locationSize;ve++)E(ie.location+ve,de.meshPerAttribute);Z.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ve=0;ve<ie.locationSize;ve++)y(ie.location+ve);o.bindBuffer(o.ARRAY_BUFFER,D);for(let ve=0;ve<ie.locationSize;ve++)F(ie.location+ve,Pe/ie.locationSize,K,Ae,Pe*pe,Pe/ie.locationSize*ve*pe,ye)}}else if(k!==void 0){const Ae=k[ne];if(Ae!==void 0)switch(Ae.length){case 2:o.vertexAttrib2fv(ie.location,Ae);break;case 3:o.vertexAttrib3fv(ie.location,Ae);break;case 4:o.vertexAttrib4fv(ie.location,Ae);break;default:o.vertexAttrib1fv(ie.location,Ae)}}}}O()}function I(){G();for(const Z in r){const W=r[Z];for(const V in W){const j=W[V];for(const ee in j){const X=j[ee];for(const k in X)g(X[k].object),delete X[k];delete j[ee]}}delete r[Z]}}function L(Z){if(r[Z.id]===void 0)return;const W=r[Z.id];for(const V in W){const j=W[V];for(const ee in j){const X=j[ee];for(const k in X)g(X[k].object),delete X[k];delete j[ee]}}delete r[Z.id]}function _(Z){for(const W in r){const V=r[W];for(const j in V){const ee=V[j];if(ee[Z.id]===void 0)continue;const X=ee[Z.id];for(const k in X)g(X[k].object),delete X[k];delete ee[Z.id]}}}function T(Z){for(const W in r){const V=r[W],j=Z.isInstancedMesh===!0?Z.id:0,ee=V[j];if(ee!==void 0){for(const X in ee){const k=ee[X];for(const ne in k)g(k[ne].object),delete k[ne];delete ee[X]}delete V[j],Object.keys(V).length===0&&delete r[W]}}}function G(){P(),d=!0,c!==l&&(c=l,m(c.object))}function P(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:G,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:U,enableAttribute:y,disableUnusedAttributes:O}}function p2(o,t,i){let r;function l(h){r=h}function c(h,m){o.drawArrays(r,h,m),i.update(m,r,1)}function d(h,m,g){g!==0&&(o.drawArraysInstanced(r,h,m,g),i.update(m,r,g))}function p(h,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,m,0,g);let S=0;for(let M=0;M<g;M++)S+=m[M];i.update(S,r,1)}this.setMode=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=p}function m2(o,t,i,r){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(_){return!(_!==da&&r.convert(_)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(_){const T=_===Ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Si&&_!==Li&&!T&&r.convert(_)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const g=h(m);g!==m&&(dt("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),U=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),F=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=o.getParameter(o.MAX_SAMPLES),L=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:h,textureFormatReadable:d,textureTypeReadable:p,precision:m,logarithmicDepthBuffer:S,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:b,maxTextureSize:U,maxCubemapSize:y,maxAttributes:E,maxVertexUniforms:O,maxVaryings:F,maxFragmentUniforms:C,maxSamples:I,samples:L}}function g2(o){const t=this;let i=null,r=0,l=!1,c=!1;const d=new Ia,p=new ft,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,S){const M=v.length!==0||S||r!==0||l;return l=S,r=v.length,M},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,S){i=g(v,S,0)},this.setState=function(v,S,M){const b=v.clippingPlanes,U=v.clipIntersection,y=v.clipShadows,E=o.get(v);if(!l||b===null||b.length===0||c&&!y)c?g(null):m();else{const O=c?0:r,F=O*4;let C=E.clippingState||null;h.value=C,C=g(b,S,F,M);for(let I=0;I!==F;++I)C[I]=i[I];E.clippingState=C,this.numIntersection=U?this.numPlanes:0,this.numPlanes+=O}};function m(){h.value!==i&&(h.value=i,h.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function g(v,S,M,b){const U=v!==null?v.length:0;let y=null;if(U!==0){if(y=h.value,b!==!0||y===null){const E=M+U*4,O=S.matrixWorldInverse;p.getNormalMatrix(O),(y===null||y.length<E)&&(y=new Float32Array(E));for(let F=0,C=M;F!==U;++F,C+=4)d.copy(v[F]).applyMatrix4(O,p),d.normal.toArray(y,C),y[C+3]=d.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=U,t.numIntersection=0,y}}const KS=256,v2=3,_2=20,nM=256,iM=16,S2=3,x2=new ue,y2=new Mt;class af{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eM(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,l=100,c={}){const{size:d=256,position:p=x2}=c,h=this._renderer;this._setSize(d);const m=this._allocateTarget(),g=this._getSourceTarget(!0);i>0&&(g.texture.mipmapsAutoUpdate=!1);const v=h.autoClear,S=h.autoClearColor,M=h.autoClearDepth,b=h.autoClearStencil,U=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,U===null&&(t.background=h.getClearColor(y2));const y=new Pm(r,l,g);return y.position.copy(p),y.update(h,t),h.autoClear=v,h.autoClearColor=S,h.autoClearDepth=M,h.autoClearStencil=b,t.background=U,i>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(KS,dm(t))}_fromTexture(t,i){t.mapping===Cr||t.mapping===ls?this._setSize(t.image.length===0?KS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const t=this._cubeSize,i=nf(t,!1,!1),r=Math.log2(t)-v2;for(let l=0;l<=r;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=nf(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M2(),this._integrationMaterial=E2());const i=this._cubeSize,r=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/iM);for(let d=0;d<=r;d++){const p=af.lodToRoughness(d,r);if(d>r-S2)c.roughness.value=p,this._cubeMapGenerator.render(t,d,this._integrationMaterial);else{const h=p>0?Math.log2(i)+.5*Math.log2(6/(nM*Math.pow(p,4)))+.5:0;l.roughness.value=p,l.lodBias.value=h,this._cubeMapGenerator.render(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=b2());const r=this._blurMaterial,l=r.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._cubeMapGenerator.render(t,0,r),l.envMap.value=t.texture,this._cubeMapGenerator.render(c,0,r)}}function M2(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nM}u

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
	`)}function E2(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iM}},`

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
	`)}function b2(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_2}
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
	`)}function T2(o){let t=new WeakMap,i=new WeakMap,r=null;function l(S,M=!1){return S==null?null:M?d(S):c(S)}function c(S){if(S&&S.isTexture){const M=S.mapping;if(M===Gc||M===Vc)if(t.has(S)){const b=t.get(S).texture;return p(b,S.mapping)}else{const b=S.image;if(b&&b.height>0){const U=new Im(b.height);return U.fromEquirectangularTexture(o,S),t.set(S,U),S.addEventListener("dispose",m),p(U.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const M=S.mapping,b=M===Gc||M===Vc,U=M===Cr||M===ls;if(b||U){let y=i.get(S);const E=y!==void 0?y.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==E)return r===null&&(r=new af(o)),y=b?r.fromEquirectangular(S,y):r.fromCubemap(S,y),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),y.texture;if(y!==void 0)return y.texture;{const O=S.image;return b&&O&&O.height>0||U&&O&&h(O)?(r===null&&(r=new af(o)),y=b?r.fromEquirectangular(S):r.fromCubemap(S),y.texture.pmremVersion=S.pmremVersion,i.set(S,y),S.addEventListener("dispose",g),y.texture):null}}}return S}function p(S,M){return M===Gc?S.mapping=Cr:M===Vc&&(S.mapping=ls),S}function h(S){let M=0;const b=6;for(let U=0;U<b;U++)S[U]!==void 0&&M++;return M===b}function m(S){const M=S.target;M.removeEventListener("dispose",m);const b=t.get(M);b!==void 0&&(t.delete(M),b.dispose())}function g(S){const M=S.target;M.removeEventListener("dispose",g);const b=i.get(M);b!==void 0&&(i.delete(M),b.dispose())}function v(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:l,dispose:v}}function A2(o){const t={};function i(r){if(t[r]!==void 0)return t[r];const l=o.getExtension(r);return t[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ha("WebGLRenderer: "+r+" extension not supported."),l}}}function R2(o,t,i,r){const l={},c=new WeakMap,d=new FinalizationRegistry(b=>delete l[b]);function p(b){h(b.target)}function h(b){b.index!==null&&t.remove(b.index);for(const y in b.attributes)t.remove(b.attributes[y]);b.removeEventListener("dispose",p),delete l[b.id],d.unregister(b);const U=c.get(b);U&&(t.remove(U),c.delete(b)),r.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,i.memory.geometries--}function m(b,U){return l[U.id]!==void 0||(U.addEventListener("dispose",p),l[U.id]=new WeakRef(U),d.register(U,U.id,U),i.memory.geometries++),U}function g(b){const U=b.attributes;for(const y in U)t.update(U[y],o.ARRAY_BUFFER)}function v(b){const U=b.index,y=b.attributes.position;let E=0;if(y===void 0)return;const O=U!==null?U.count:y.count-1,F=y.count>=65535?Hy:By,C=new F(Math.ceil(O/3)*6,1),I=C.array;if(U!==null){const _=U.array;E=U.version;for(let T=0,G=0;T<O;T+=3){const P=_[T+0],Z=_[T+1],W=_[T+2];I[G++]=P,I[G++]=Z,I[G++]=Z,I[G++]=W,I[G++]=W,I[G++]=P}}else{E=y.version;for(let _=0,T=0;_<O;_+=3){const G=_+0,P=_+1,Z=_+2;I[T++]=G,I[T++]=P,I[T++]=P,I[T++]=Z,I[T++]=Z,I[T++]=G}}C.version=E;const L=c.get(b);L&&t.remove(L),c.set(b,C)}function S(b){const U=c.get(b);if(U){const y=b.index;y!==null&&U.version<y.version&&v(b)}else v(b);return c.get(b)}function M(){for(const b in l){const U=l[b].deref();U!==void 0&&h(U)}}return{get:m,update:g,getWireframeAttribute:S,dispose:M}}function w2(o,t,i){let r;function l(v){r=v}let c,d;function p(v){c=v.type,d=v.bytesPerElement}function h(v,S){o.drawElements(r,S,c,v*d),i.update(S,r,1)}function m(v,S,M){M!==0&&(o.drawElementsInstanced(r,S,c,v*d,M),i.update(S,r,M))}function g(v,S,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,v,0,M);let U=0;for(let y=0;y<M;y++)U+=S[y];i.update(U,r,1)}this.setMode=l,this.setIndex=p,this.render=h,this.renderInstances=m,this.renderMultiDraw=g}function C2(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,p){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=p*(c/3);break;case o.LINES:i.lines+=p*(c/2);break;case o.LINE_STRIP:i.lines+=p*(c-1);break;case o.LINE_LOOP:i.lines+=p*c;break;case o.POINTS:i.points+=p*c;break;default:zt("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:r}}function D2(o,t,i){const r=new WeakMap,l=new $t;function c(d,p,h){const m=d.morphTargetInfluences,g=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,v=g!==void 0?g.length:0;let S=r.get(p);if(S===void 0||S.count!==v){let G=function(){_.dispose(),r.delete(p),p.removeEventListener("dispose",G)};S!==void 0&&S.texture.dispose();const M=p.morphAttributes.position!==void 0,b=p.morphAttributes.normal!==void 0,U=p.morphAttributes.color!==void 0,y=p.morphAttributes.position||[],E=p.morphAttributes.normal||[],O=p.morphAttributes.color||[];let F=0;M===!0&&(F=1),b===!0&&(F=2),U===!0&&(F=3);let C=p.attributes.position.count*F,I=1;C>t.maxTextureSize&&(I=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const L=new Float32Array(C*I*4*v),_=new Iy(L,C,I,v);_.type=Li,_.needsUpdate=!0;const T=F*4;for(let P=0;P<v;P++){const Z=y[P],W=E[P],V=O[P],j=C*I*4*P;for(let ee=0;ee<Z.count;ee++){const X=ee*T;M===!0&&(l.fromBufferAttribute(Z,ee),L[j+X+0]=l.x,L[j+X+1]=l.y,L[j+X+2]=l.z,L[j+X+3]=0),b===!0&&(l.fromBufferAttribute(W,ee),L[j+X+4]=l.x,L[j+X+5]=l.y,L[j+X+6]=l.z,L[j+X+7]=0),U===!0&&(l.fromBufferAttribute(V,ee),L[j+X+8]=l.x,L[j+X+9]=l.y,L[j+X+10]=l.z,L[j+X+11]=V.itemSize===4?l.w:1)}}S={count:v,texture:_,size:new Et(C,I)},r.set(p,S),p.addEventListener("dispose",G)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)h.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let M=0;for(let U=0;U<m.length;U++)M+=m[U];const b=p.morphTargetsRelative?1:1-M;h.getUniforms().setValue(o,"morphTargetBaseInfluence",b),h.getUniforms().setValue(o,"morphTargetInfluences",m)}h.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),h.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:c}}function N2(o,t,i,r,l){let c=new WeakMap;function d(m){const g=l.render.frame,v=m.geometry,S=t.get(m,v);if(c.get(S)!==g&&(t.update(S),c.set(S,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),c.get(m)!==g&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,g))),m.isSkinnedMesh){const M=m.skeleton;c.get(M)!==g&&(M.update(),c.set(M,g))}return S}function p(){c=new WeakMap}function h(m){const g=m.target;g.removeEventListener("dispose",h),r.releaseStatesOfObject(g),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:d,dispose:p}}const U2={[_y]:"LINEAR_TONE_MAPPING",[Sy]:"REINHARD_TONE_MAPPING",[xy]:"CINEON_TONE_MAPPING",[yy]:"ACES_FILMIC_TONE_MAPPING",[Ey]:"AGX_TONE_MAPPING",[by]:"NEUTRAL_TONE_MAPPING",[My]:"CUSTOM_TONE_MAPPING"};function L2(o,t,i,r,l,c){const d=new Zi(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let p=null,h=null,m=null;const g=new pa;g.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new yi([0,2,0,0,2,0],2));const v=new _A({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new Qi(g,v),M=new jy(-1,1,1,-1,0,1);let b=null,U=null,y=!1,E,O=null,F=[],C=!1,I=performance.now();this.setSize=function(L,_){d.setSize(L,_),p!==null&&p.setSize(L,_),h!==null&&h.setSize(L,_);for(let T=0;T<F.length;T++){const G=F[T];G.setSize&&G.setSize(L,_)}},this.setEffects=function(L){F=L,C=F.length>0&&F[0].isRenderPass===!0;const _=d.width,T=d.height;F.length>0&&p===null&&(p=new Zi(_,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),h=new Zi(_,T,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));const G=l===!0&&F.some(P=>P.needsDepthTexture===!0);G!==(d.depthTexture!==null)&&(G===!0&&m===null&&(m=new bo(_,T),c===!0&&(m.format=Fa,m.type=Eo)),d.dispose(),d.depthTexture=G?m:null,d.resolveDepthBuffer=G,d.storeMultisampledDepthBuffer=G);for(let P=0;P<F.length;P++){const Z=F[P];Z.setSize&&Z.setSize(_,T),G&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(m)}},this.begin=function(L,_){if(y||L.toneMapping===Ga&&F.length===0)return!1;if(O=_,_!==null){const T=_.width,G=_.height;(d.width!==T||d.height!==G)&&this.setSize(T,G)}return C===!1&&L.setRenderTarget(d),E=L.toneMapping,L.toneMapping=Ga,!0},this.hasRenderPass=function(){return C},this.end=function(L){L.toneMapping=E,y=!0;const _=performance.now(),T=(_-I)/1e3;I=_;let G=d,P=p;for(let Z=0;Z<F.length;Z++){const W=F[Z];W.enabled!==!1&&(W.render(L,P,G,T),W.needsSwap!==!1&&(G=P,P=P===p?h:p))}if(b!==L.outputColorSpace||U!==L.toneMapping){b=L.outputColorSpace,U=L.toneMapping,v.defines={},Nt.getTransfer(b)===Yt&&(v.defines.SRGB_TRANSFER="");const Z=U2[U];Z&&(v.defines[Z]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=G.texture,L.setRenderTarget(O),L.render(S,M),O=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){d.dispose(),p!==null&&p.dispose(),h!==null&&h.dispose(),m!==null&&m.dispose(),g.dispose(),v.dispose()}}const aM=new Wn,rM=new bo(1,1),sM=new qy(1),oM=new Iy,lM=new YT,uM=new Wy,QS=[],JS=[],jS=new Float32Array(16),$S=new Float32Array(9),ex=new Float32Array(4);function Do(o,t,i){const r=o[0];if(r<=0||r>0)return o;const l=t*i;let c=QS[l];if(c===void 0&&(c=new Float32Array(l),QS[l]=c),t!==0){r.toArray(c,0);for(let d=1,p=0;d!==t;++d)p+=i,o[d].toArray(c,p)}return c}function Tn(o,t){if(o.length!==t.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==t[i])return!1;return!0}function An(o,t){for(let i=0,r=t.length;i<r;i++)o[i]=t[i]}function of(o,t){let i=JS[t];i===void 0&&(i=new Int32Array(t),JS[t]=i);for(let r=0;r!==t;++r)i[r]=o.allocateTextureUnit();return i}function O2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function P2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2fv(this.addr,t),An(i,t)}}function I2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Tn(i,t))return;o.uniform3fv(this.addr,t),An(i,t)}}function z2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4fv(this.addr,t),An(i,t)}}function F2(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Tn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,r))return;ex.set(r),o.uniformMatrix2fv(this.addr,!1,ex),An(i,r)}}function B2(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Tn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,r))return;$S.set(r),o.uniformMatrix3fv(this.addr,!1,$S),An(i,r)}}function H2(o,t){const i=this.cache,r=t.elements;if(r===void 0){if(Tn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),An(i,t)}else{if(Tn(i,r))return;jS.set(r),o.uniformMatrix4fv(this.addr,!1,jS),An(i,r)}}function G2(o,t){const i=this.cache;t=Number(t),i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function V2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2iv(this.addr,t),An(i,t)}}function k2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3iv(this.addr,t),An(i,t)}}function X2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4iv(this.addr,t),An(i,t)}}function W2(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function q2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Tn(i,t))return;o.uniform2uiv(this.addr,t),An(i,t)}}function Y2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Tn(i,t))return;o.uniform3uiv(this.addr,t),An(i,t)}}function Z2(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Tn(i,t))return;o.uniform4uiv(this.addr,t),An(i,t)}}function lf(o){return o.version===0&&(o.compareFunction=Oy,o.needsUpdate=!0),o}function K2(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=lf(rM):c=aM,i.setTexture2D(t||c,l)}function Q2(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(t||lM,l)}function J2(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=lf(sM):c=uM,i.setTextureCube(t||c,l)}function j2(o,t,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(t||oM,l)}function $2(o){switch(o){case 5126:return O2;case 35664:return P2;case 35665:return I2;case 35666:return z2;case 35674:return F2;case 35675:return B2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return k2;case 35669:case 35673:return X2;case 5125:return W2;case 36294:return q2;case 36295:return Y2;case 36296:return Z2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return j2}}function ew(o,t){o.uniform1fv(this.addr,t)}function tw(o,t){const i=Do(t,this.size,2);o.uniform2fv(this.addr,i)}function nw(o,t){const i=Do(t,this.size,3);o.uniform3fv(this.addr,i)}function iw(o,t){const i=Do(t,this.size,4);o.uniform4fv(this.addr,i)}function aw(o,t){const i=Do(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function rw(o,t){const i=Do(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function sw(o,t){const i=Do(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ow(o,t){o.uniform1iv(this.addr,t)}function lw(o,t){o.uniform2iv(this.addr,t)}function uw(o,t){o.uniform3iv(this.addr,t)}function cw(o,t){o.uniform4iv(this.addr,t)}function fw(o,t){o.uniform1uiv(this.addr,t)}function dw(o,t){o.uniform2uiv(this.addr,t)}function hw(o,t){o.uniform3uiv(this.addr,t)}function pw(o,t){o.uniform4uiv(this.addr,t)}function mw(o,t,i){const r=this.cache,l=t.length,c=of(i,l);Tn(r,c)||(o.uniform1iv(this.addr,c),An(r,c));let d;this.type===o.SAMPLER_2D_SHADOW?d=lf(rM):d=aM;for(let p=0;p!==l;++p)i.setTexture2D(t[p]||d,c[p])}function gw(o,t,i){const r=this.cache,l=t.length,c=of(i,l);Tn(r,c)||(o.uniform1iv(this.addr,c),An(r,c));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||lM,c[d])}function vw(o,t,i){const r=this.cache,l=t.length,c=of(i,l);Tn(r,c)||(o.uniform1iv(this.addr,c),An(r,c));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=lf(sM):d=uM;for(let p=0;p!==l;++p)i.setTextureCube(t[p]||d,c[p])}function _w(o,t,i){const r=this.cache,l=t.length,c=of(i,l);Tn(r,c)||(o.uniform1iv(this.addr,c),An(r,c));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||oM,c[d])}function Sw(o){switch(o){case 5126:return ew;case 35664:return tw;case 35665:return nw;case 35666:return iw;case 35674:return aw;case 35675:return rw;case 35676:return sw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return uw;case 35669:case 35673:return cw;case 5125:return fw;case 36294:return dw;case 36295:return hw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return vw;case 36289:case 36303:case 36311:case 36292:return _w}}class xw{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$2(i.type)}}class yw{constructor(t,i,r){this.id=t,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Sw(i.type)}}class Mw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,r){const l=this.seq;for(let c=0,d=l.length;c!==d;++c){const p=l[c];p.setValue(t,i[p.id],r)}}}const hp=/(\w+)(\])?(\[|\.)?/g;function tx(o,t){o.seq.push(t),o.map[t.id]=t}function Ew(o,t,i){const r=o.name,l=r.length;for(hp.lastIndex=0;;){const c=hp.exec(r),d=hp.lastIndex;let p=c[1];const h=c[2]==="]",m=c[3];if(h&&(p=p|0),m===void 0||m==="["&&d+2===l){tx(i,m===void 0?new xw(p,o,t):new yw(p,o,t));break}else{let v=i.map[p];v===void 0&&(v=new Mw(p),tx(i,v)),i=v}}}class Yc{constructor(t,i){this.seq=[],this.map={};const r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<r;++d){const p=t.getActiveUniform(i,d),h=t.getUniformLocation(i,p.name);Ew(p,h,this)}const l=[],c=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):c.push(d);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(t,r,l)}setOptional(t,i,r){const l=i[r];l!==void 0&&this.setValue(t,r,l)}static upload(t,i,r,l){for(let c=0,d=i.length;c!==d;++c){const p=i[c],h=r[p.id];h.needsUpdate!==!1&&p.setValue(t,h.value,l)}}static seqWithValue(t,i){const r=[];for(let l=0,c=t.length;l!==c;++l){const d=t[l];d.id in i&&r.push(d)}return r}}function nx(o,t,i){const r=o.createShader(t);return o.shaderSource(r,i),o.compileShader(r),r}const bw=37297;let Tw=0;function Aw(o,t){const i=o.split(`
`),r=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let d=l;d<c;d++){const p=d+1;r.push(`${p===t?">":" "} ${p}: ${i[d]}`)}return r.join(`
`)}const ix=new ft;function Rw(o){Nt._getMatrix(ix,Nt.workingColorSpace,o);const t=`mat3( ${ix.elements.map(i=>i.toFixed(4))} )`;switch(Nt.getTransfer(o)){case ef:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function ax(o,t,i){const r=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(r&&c==="")return"";const d=/ERROR: 0:(\d+)/.exec(c);if(d){const p=parseInt(d[1]);return i.toUpperCase()+`

`+c+`

`+Aw(o.getShaderSource(t),p)}else return c}function ww(o,t){const i=Rw(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cw={[_y]:"Linear",[Sy]:"Reinhard",[xy]:"Cineon",[yy]:"ACESFilmic",[Ey]:"AgX",[by]:"Neutral",[My]:"Custom"};function Dw(o,t){const i=Cw[t];return i===void 0?(dt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fc=new ue;function Nw(){Nt.getLuminanceCoefficients(Fc);const o=Fc.x.toFixed(4),t=Fc.y.toFixed(4),i=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pl).join(`
`)}function Lw(o){const t=[];for(const i in o){const r=o[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Ow(o,t){const i={},r=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(t,l),d=c.name;let p=1;c.type===o.FLOAT_MAT2&&(p=2),c.type===o.FLOAT_MAT3&&(p=3),c.type===o.FLOAT_MAT4&&(p=4),i[d]={type:c.type,location:o.getAttribLocation(t,d),locationSize:p}}return i}function Pl(o){return o!==""}function rx(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sx(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function pm(o){return o.replace(Pw,Iw)}function Iw(o,t){const i=xt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pm(i)}const zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ox(o){return o.replace(zw,Fw)}function Fw(o,t,i,r){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function lx(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Bw={[Hc]:"SHADOWMAP_TYPE_PCF",[Ol]:"SHADOWMAP_TYPE_VSM"};function Hw(o){return Bw[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Gw={[ls]:"ENVMAP_MODE_REFRACTION"};function Vw(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":Gw[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kw={[ym]:"ENVMAP_BLENDING_MULTIPLY",[ET]:"ENVMAP_BLENDING_MIX",[bT]:"ENVMAP_BLENDING_ADD"};function Xw(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":kw[o.combine]||"ENVMAP_BLENDING_NONE"}function Ww(o,t,i,r){const l=o.getContext(),c=i.defines;let d=i.vertexShader,p=i.fragmentShader;const h=Hw(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Vw(i),v=Xw(i),S=Uw(i),M=Lw(c),b=l.createProgram();let U,y,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(U=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Pl).join(`
`),U.length>0&&(U+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Pl).join(`
`),y.length>0&&(y+=`
`)):(U=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pl).join(`
`),y=[lx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?xt.tonemapping_pars_fragment:"",i.toneMapping!==Ga?Dw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,ww("linearToOutputTexel",i.outputColorSpace),Nw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Pl).join(`
`)),d=pm(d),d=rx(d,i),d=sx(d,i),p=pm(p),p=rx(p,i),p=sx(p,i),d=ox(d),p=ox(p),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,U=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+U,y=["#define varying in",i.glslVersion===hS?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===hS?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=E+U+d,F=E+y+p,C=nx(l,l.VERTEX_SHADER,O),I=nx(l,l.FRAGMENT_SHADER,F);l.attachShader(b,C),l.attachShader(b,I),i.index0AttributeName!==void 0?l.bindAttribLocation(b,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(b,0,"position"),l.linkProgram(b);function L(P){if(o.debug.checkShaderErrors){const Z=l.getProgramInfoLog(b)||"",W=l.getShaderInfoLog(C)||"",V=l.getShaderInfoLog(I)||"",j=Z.trim(),ee=W.trim(),X=V.trim();let k=!0,ne=!0;if(l.getProgramParameter(b,l.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,b,C,I);else{const ie=ax(l,C,"vertex"),de=ax(l,I,"fragment");zt("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(b,l.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+j+`
`+ie+`
`+de)}else j!==""?dt("WebGLProgram: Program Info Log:",j):(ee===""||X==="")&&(ne=!1);ne&&(P.diagnostics={runnable:k,programLog:j,vertexShader:{log:ee,prefix:U},fragmentShader:{log:X,prefix:y}})}l.deleteShader(C),l.deleteShader(I),_=new Yc(l,b),T=Ow(l,b)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(b,bw)),G},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Tw++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=C,this.fragmentShader=I,this}let qw=0;class Yw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,r){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(r)===!1&&(l.add(r),r.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let r=i.get(t);return r===void 0&&(r=new Set,i.set(t,r)),r}_getShaderStage(t){const i=this.shaderCache;let r=i.get(t);return r===void 0&&(r=new Zw(t),i.set(t,r)),r}}class Zw{constructor(t){this.id=qw++,this.code=t,this.usedTimes=0}}function Kw(o){return o===us||o===Jc||o===jc}function Qw(o,t,i,r,l,c){const d=new zy,p=new Yw,h=new Set,m=[],g=new Map,v=r.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return h.add(_),_===0?"uv":`uv${_}`}function b(_,T,G,P,Z,W){const V=P.fog,j=Z.geometry,ee=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=t.get(_.envMap||ee,X),ne=S[_.type];let ie=r.precision;_.precision!==null&&(ie=r.getMaxPrecision(_.precision),ie!==_.precision&&dt("WebGLProgram.getParameters:",_.precision,"not supported, using",ie,"instead."));const de=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ae=de!==void 0?de.length:0;let Pe=0;j.morphAttributes.position!==void 0&&(Pe=1),j.morphAttributes.normal!==void 0&&(Pe=2),j.morphAttributes.color!==void 0&&(Pe=3);let Ge,D,K,pe;if(ne){const ke=fa[ne];Ge=ke.vertexShader,D=ke.fragmentShader}else{Ge=_.vertexShader,D=_.fragmentShader;const ke=p.getVertexShaderStage(_),gt=p.getFragmentShaderStage(_);p.update(_,ke,gt),K=ke.id,pe=gt.id}const ye=o.getRenderTarget(),ve=o.state.buffers.depth.getReversed(),Le=Z.isInstancedMesh===!0,$e=Z.isBatchedMesh===!0,Me=!!_.map,we=!!_.matcap,mt=!!k,ut=mt&&k.isPMREMTexture===!0,Ft=!!_.aoMap,bt=!!_.lightMap,Bt=!!_.bumpMap&&_.wireframe===!1,at=!!_.normalMap,fn=!!_.displacementMap,on=!!_.emissiveMap,dn=!!_.metalnessMap,Nn=!!_.roughnessMap,Un=_.anisotropy>0,Q=_.clearcoat>0,Hn=_.diffuseRoughness>0,Vt=_.dispersion>0,Zt=_.retroreflectivity>0,Oe=_.iridescence>0,Kt=_.sheen>0,it=_.transmission>0,ot=Un&&!!_.anisotropyMap,z=Q&&!!_.clearcoatMap,R=Q&&!!_.clearcoatNormalMap,re=Q&&!!_.clearcoatRoughnessMap,be=Hn&&!!_.diffuseRoughnessMap,Se=Oe&&!!_.iridescenceMap,De=Oe&&!!_.iridescenceThicknessMap,Ie=Kt&&!!_.sheenColorMap,he=Kt&&!!_.sheenRoughnessMap,ge=!!_.specularMap,Ne=!!_.specularColorMap,Ye=!!_.specularIntensityMap,H=it&&!!_.transmissionMap,me=it&&!!_.thicknessMap,Te=!!_.gradientMap,Re=!!_.alphaMap,Fe=_.alphaTest>0,ze=!!_.alphaHash,Qe=!!_.extensions;let Ee=Ga;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ee=o.toneMapping);const tt=ut?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Je={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Ge,fragmentShader:D,defines:_.defines,customVertexShaderID:K,customFragmentShaderID:pe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:ie,batching:$e,batchingColor:$e&&Z._colorsTexture!==null,instancing:Le,instancingColor:Le&&Z.instanceColor!==null,instancingMorph:Le&&Z.morphTexture!==null,outputColorSpace:ye===null?o.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:we,envMap:mt,envMapMode:mt&&k.mapping,envMapPMREM:ut,envMapMaxLod:ut?tt.length-1:null,envMapSize:ut?tt[0].width:null,aoMap:Ft,lightMap:bt,bumpMap:Bt,normalMap:at,displacementMap:fn,emissiveMap:on,normalMapObjectSpace:at&&_.normalMapType===RT,normalMapTangentSpace:at&&_.normalMapType===cm,packedNormalMap:at&&_.normalMapType===cm&&Kw(_.normalMap.format),metalnessMap:dn,roughnessMap:Nn,anisotropy:Un,anisotropyMap:ot,clearcoat:Q,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:re,diffuseRoughness:Hn,diffuseRoughnessMap:be,dispersion:Vt,retroreflection:Zt,iridescence:Oe,iridescenceMap:Se,iridescenceThicknessMap:De,sheen:Kt,sheenColorMap:Ie,sheenRoughnessMap:he,specularMap:ge,specularColorMap:Ne,specularIntensityMap:Ye,transmission:it,transmissionMap:H,thicknessMap:me,gradientMap:Te,opaque:_.transparent===!1&&_.blending===zl&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:ze,combine:_.combine,mapUv:Me&&M(_.map.channel),aoMapUv:Ft&&M(_.aoMap.channel),lightMapUv:bt&&M(_.lightMap.channel),bumpMapUv:Bt&&M(_.bumpMap.channel),normalMapUv:at&&M(_.normalMap.channel),displacementMapUv:fn&&M(_.displacementMap.channel),emissiveMapUv:on&&M(_.emissiveMap.channel),metalnessMapUv:dn&&M(_.metalnessMap.channel),roughnessMapUv:Nn&&M(_.roughnessMap.channel),anisotropyMapUv:ot&&M(_.anisotropyMap.channel),clearcoatMapUv:z&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:R&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&M(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&M(_.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:De&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&M(_.sheenRoughnessMap.channel),specularMapUv:ge&&M(_.specularMap.channel),specularColorMapUv:Ne&&M(_.specularColorMap.channel),specularIntensityMapUv:Ye&&M(_.specularIntensityMap.channel),transmissionMapUv:H&&M(_.transmissionMap.channel),thicknessMapUv:me&&M(_.thicknessMap.channel),alphaMapUv:Re&&M(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(at||Un),vertexNormals:!!j.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!j.attributes.uv&&(Me||Re),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||j.attributes.normal===void 0&&at===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ve,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Pe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(ke=>ke.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:_.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&Nt.getTransfer(_.map.colorSpace)===Yt,decodeVideoTextureEmissive:on&&_.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(_.emissiveMap.colorSpace)===Yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===za,flipSided:_.side===ri,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Je.vertexUv1s=h.has(1),Je.vertexUv2s=h.has(2),Je.vertexUv3s=h.has(3),h.clear(),Je}function U(_){const T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(const G in _.defines)T.push(G),T.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(y(T,_),E(T,_)),T.push(_.customProgramCacheKey),T.join()}function y(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function E(_,T){d.disableAll(),T.instancing&&d.enable(0),T.instancingColor&&d.enable(1),T.instancingMorph&&d.enable(2),T.matcap&&d.enable(3),T.envMap&&d.enable(4),T.normalMapObjectSpace&&d.enable(5),T.normalMapTangentSpace&&d.enable(6),T.clearcoat&&d.enable(7),T.iridescence&&d.enable(8),T.alphaTest&&d.enable(9),T.vertexColors&&d.enable(10),T.vertexAlphas&&d.enable(11),T.vertexUv1s&&d.enable(12),T.vertexUv2s&&d.enable(13),T.vertexUv3s&&d.enable(14),T.vertexTangents&&d.enable(15),T.anisotropy&&d.enable(16),T.alphaHash&&d.enable(17),T.batching&&d.enable(18),T.dispersion&&d.enable(19),T.retroreflection&&d.enable(24),T.diffuseRoughness&&d.enable(25),T.batchingColor&&d.enable(20),T.gradientMap&&d.enable(21),T.packedNormalMap&&d.enable(22),T.vertexNormals&&d.enable(23),_.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reversedDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),T.numLightProbeGrids>0&&d.enable(22),T.hasPositionAttribute&&d.enable(23),_.push(d.mask)}function O(_){const T=S[_.type];let G;if(T){const P=fa[T];G=Ky.clone(P.uniforms)}else G=_.uniforms;return G}function F(_,T){let G=g.get(T);return G!==void 0?++G.usedTimes:(G=new Ww(o,T,_,l),m.push(G),g.set(T,G)),G}function C(_){if(--_.usedTimes===0){const T=m.indexOf(_);m[T]=m[m.length-1],m.pop(),g.delete(_.cacheKey),_.destroy()}}function I(_){p.remove(_)}function L(){p.dispose()}return{getParameters:b,getProgramCacheKey:U,getUniforms:O,acquireProgram:F,releaseProgram:C,releaseShaderCache:I,programs:m,dispose:L}}function Jw(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let p=o.get(d);return p===void 0&&(p={},o.set(d,p)),p}function r(d){o.delete(d)}function l(d,p,h){o.get(d)[p]=h}function c(){o=new WeakMap}return{has:t,get:i,remove:r,update:l,dispose:c}}function jw(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function ux(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function cx(){const o=[];let t=0;const i=[],r=[],l=[];function c(){t=0,i.length=0,r.length=0,l.length=0}function d(S){let M=0;return S.isInstancedMesh&&(M+=2),S.isSkinnedMesh&&(M+=1),M}function p(S,M,b,U,y,E){let O=o[t];return O===void 0?(O={id:S.id,object:S,geometry:M,material:b,materialVariant:d(S),groupOrder:U,renderOrder:S.renderOrder,z:y,group:E},o[t]=O):(O.id=S.id,O.object=S,O.geometry=M,O.material=b,O.materialVariant=d(S),O.groupOrder=U,O.renderOrder=S.renderOrder,O.z=y,O.group=E),t++,O}function h(S,M,b,U,y,E,O){O.reversedDepth===!0&&(y=-y);const F=p(S,M,b,U,y,E);b.transmission>0?r.push(F):b.transparent===!0?l.push(F):i.push(F)}function m(S,M,b,U,y,E){const O=p(S,M,b,U,y,E);b.transmission>0?r.unshift(O):b.transparent===!0?l.unshift(O):i.unshift(O)}function g(S,M){i.length>1&&i.sort(S||jw),r.length>1&&r.sort(M||ux),l.length>1&&l.sort(M||ux)}function v(){for(let S=t,M=o.length;S<M;S++){const b=o[S];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:h,unshift:m,finish:v,sort:g}}function $w(){let o=new WeakMap;function t(r,l){const c=o.get(r);let d;return c===void 0?(d=new cx,o.set(r,[d])):l>=c.length?(d=new cx,c.push(d)):d=c[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function eC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ue,color:new Mt};break;case"SpotLight":i={position:new ue,direction:new ue,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ue,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ue,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":i={color:new Mt,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return o[t.id]=i,i}}}function tC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let nC=0;function iC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function aC(o){const t=new eC,i=tC(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new ue,c=new Gt,d=new Gt;function p(m){let g=0,v=0,S=0,M=0,b=0,U=0,y=0,E=0,O=0,F=0,C=0,I=0,L=0,_=0,T=0,G=0;m.sort(iC);for(let Z=0,W=m.length;Z<W;Z++){const V=m[Z],j=V.color,ee=V.intensity,X=V.distance;let k=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===us?k=V.shadow.map.texture:k=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=j.r*ee,v+=j.g*ee,S+=j.b*ee;else if(V.isSunLight){const ne=t.get(V);if(ne.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ie=V.shadow,de=i.get(V);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),r.sunShadow[b]=de,r.sunShadowMap[b]=k;const Ae=ie.getViewportCount();for(let Pe=0;Pe<Ae;Pe++)r.sunShadowMatrix[U+Pe]=ie.getMatrix(Pe),r.sunShadowCascade[U+Pe]=ie._cascadeData[Pe];U+=Ae,b++}r.sun[M]=ne,M++}else if(V.isDirectionalLight){const ne=t.get(V);if(ne.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const ie=V.shadow,de=i.get(V);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,r.directionalShadow[y]=de,r.directionalShadowMap[y]=k,r.directionalShadowMatrix[y]=V.shadow.matrix,I++}r.directional[y]=ne,y++}else if(V.isSpotLight){const ne=t.get(V);ne.position.setFromMatrixPosition(V.matrixWorld),ne.color.copy(j).multiplyScalar(ee),ne.distance=X,ne.coneCos=Math.cos(V.angle),ne.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ne.decay=V.decay,r.spot[O]=ne;const ie=V.shadow;if(V.map&&(r.spotLightMap[T]=V.map,T++,ie.updateMatrices(V),V.castShadow&&G++),r.spotLightMatrix[O]=ie.matrix,V.castShadow){const de=i.get(V);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,r.spotShadow[O]=de,r.spotShadowMap[O]=k,_++}O++}else if(V.isRectAreaLight){const ne=t.get(V);ne.color.copy(j).multiplyScalar(ee),ne.halfWidth.set(V.width*.5,0,0),ne.halfHeight.set(0,V.height*.5,0),r.rectArea[F]=ne,F++}else if(V.isPointLight){const ne=t.get(V);if(ne.color.copy(V.color).multiplyScalar(V.intensity),ne.distance=V.distance,ne.decay=V.decay,V.castShadow){const ie=V.shadow,de=i.get(V);de.shadowIntensity=ie.intensity,de.shadowBias=ie.bias,de.shadowNormalBias=ie.normalBias,de.shadowRadius=ie.radius,de.shadowMapSize=ie.mapSize,de.shadowCameraNear=ie.camera.near,de.shadowCameraFar=ie.camera.far,r.pointShadow[E]=de,r.pointShadowMap[E]=k,r.pointShadowMatrix[E]=V.shadow.matrix,L++}r.point[E]=ne,E++}else if(V.isHemisphereLight){const ne=t.get(V);ne.skyColor.copy(V.color).multiplyScalar(ee),ne.groundColor.copy(V.groundColor).multiplyScalar(ee),r.hemi[C]=ne,C++}}F>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xe.LTC_FLOAT_1,r.rectAreaLTC2=Xe.LTC_FLOAT_2):(r.rectAreaLTC1=Xe.LTC_HALF_1,r.rectAreaLTC2=Xe.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=S;const P=r.hash;(P.sunLength!==M||P.directionalLength!==y||P.pointLength!==E||P.spotLength!==O||P.rectAreaLength!==F||P.hemiLength!==C||P.numSunShadows!==b||P.numDirectionalShadows!==I||P.numPointShadows!==L||P.numSpotShadows!==_||P.numSpotMaps!==T)&&(r.sun.length=M,r.directional.length=y,r.spot.length=O,r.rectArea.length=F,r.point.length=E,r.hemi.length=C,r.sunShadow.length=b,r.sunShadowMap.length=b,r.sunShadowMatrix.length=U,r.sunShadowCascade.length=U,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.directionalShadowMatrix.length=I,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=_,r.spotShadowMap.length=_,r.spotLightMatrix.length=_+T-G,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=G,P.sunLength=M,P.directionalLength=y,P.pointLength=E,P.spotLength=O,P.rectAreaLength=F,P.hemiLength=C,P.numSunShadows=b,P.numDirectionalShadows=I,P.numPointShadows=L,P.numSpotShadows=_,P.numSpotMaps=T,r.version=nC++)}function h(m,g){let v=0,S=0,M=0,b=0,U=0,y=0;const E=g.matrixWorldInverse;for(let O=0,F=m.length;O<F;O++){const C=m[O];if(C.isSunLight){const I=r.sun[v];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),v++}else if(C.isDirectionalLight){const I=r.directional[S];I.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(E),S++}else if(C.isSpotLight){const I=r.spot[b];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),I.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(l),I.direction.transformDirection(E),b++}else if(C.isRectAreaLight){const I=r.rectArea[U];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),d.identity(),c.copy(C.matrixWorld),c.premultiply(E),d.extractRotation(c),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(d),I.halfHeight.applyMatrix4(d),U++}else if(C.isPointLight){const I=r.point[M];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(E),M++}else if(C.isHemisphereLight){const I=r.hemi[y];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(E),y++}}}return{setup:p,setupView:h,state:r}}function fx(o){const t=new aC(o),i=[],r=[],l=[];function c(v){g.camera=v,i.length=0,r.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function p(v){r.push(v)}function h(){t.setup(i),l.sort((v,S)=>v.priority-S.priority||v.id-S.id)}function m(v){t.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:g,setupLights:h,setupLightsView:m,pushLight:d,pushShadow:p}}function rC(o){let t=new WeakMap;function i(l,c=0){const d=t.get(l);let p;return d===void 0?(p=new fx(o),t.set(l,[p])):c>=d.length?(p=new fx(o),d.push(p)):p=d[c],p}function r(){t=new WeakMap}return{get:i,dispose:r}}const sC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oC=`uniform sampler2D shadow_pass;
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
}`,lC=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],uC=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],dx=new Gt,Ll=new ue,pp=new ue;function cC(o,t,i){let r=new Gl;const l=new Et,c=new Et,d=new $t,p=new SA,h=new xA,m={},g=i.maxTextureSize,v={[os]:ri,[ri]:os,[za]:za},S=new Nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:sC,fragmentShader:oC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const b=new pa;b.setAttribute("position",new wr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const U=new Qi(b,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let E=this.type;this.render=function(L,_,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||L.length===0)return;this.type===aT&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hc);const G=o.getRenderTarget(),P=o.getActiveCubeFace(),Z=o.getActiveMipmapLevel(),W=o.state;W.setBlending(So),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=E!==this.type;V&&_.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(ee=>ee.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,ee=L.length;j<ee;j++){const X=L[j],k=X.shadow;if(k===void 0){dt("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ne=k.getFrameExtents();l.multiply(ne),c.copy(k.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(c.x=Math.floor(g/ne.x),l.x=c.x*ne.x,k.mapSize.x=c.x),l.y>g&&(c.y=Math.floor(g/ne.y),l.y=c.y*ne.y,k.mapSize.y=c.y));const ie=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ie,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ol){if(X.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Zi(l.x,l.y,{format:us,type:Ki,minFilter:ai,magFilter:ai,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new bo(l.x,l.y,Li),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=ka,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn}else X.isPointLight?(k.map=new Im(l.x),k.map.depthTexture=new qy(l.x,ha)):(k.map=new Zi(l.x,l.y),k.map.depthTexture=new bo(l.x,l.y,ha)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=ka,this.type===Hc?(k.map.depthTexture.compareFunction=ie?Ly:Uy,k.map.depthTexture.minFilter=ai,k.map.depthTexture.magFilter=ai):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==l.x||k.map.height!==l.y)&&k.map.setSize(l.x,l.y);const de=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,T);const Ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let Pe=0;Pe<de;Pe++){const Ge=k.getCamera(Pe);if(X.isPointLight){const D=k.camera,K=k.matrix,pe=X.distance||D.far;pe!==D.far&&(D.far=pe,D.updateProjectionMatrix()),Ll.setFromMatrixPosition(X.matrixWorld),D.position.copy(Ll),pp.copy(D.position),pp.add(lC[Pe]),D.up.copy(uC[Pe]),D.lookAt(pp),D.updateMatrixWorld(),K.makeTranslation(-Ll.x,-Ll.y,-Ll.z),dx.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dx,D.coordinateSystem,D.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Pe),o.clear();else{Pe===0&&(o.setRenderTarget(k.map),o.clear());const D=k.getViewport(Pe);d.set(c.x*D.x,c.y*D.y,c.x*D.z,c.y*D.w),W.viewport(d)}r=k.getFrustum(Pe),C(_,T,Ge,X,Ae,this.type)}k.isPointLightShadow!==!0&&this.type===Ol&&O(k,T),k.needsUpdate=!1}E=this.type,y.needsUpdate=!1,o.setRenderTarget(G,P,Z)};function O(L,_){const T=t.update(U);S.defines.VSM_SAMPLES!==L.blurSamples&&(S.defines.VSM_SAMPLES=L.blurSamples,M.defines.VSM_SAMPLES=L.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),L.mapPass===null?L.mapPass=new Zi(l.x,l.y,{format:us,type:Ki}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),S.uniforms.shadow_pass.value=L.map.depthTexture,S.uniforms.resolution.value.set(L.map.width,L.map.height),S.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(_,null,T,S,U,null),M.uniforms.shadow_pass.value=L.mapPass.texture,M.uniforms.resolution.value.set(L.map.width,L.map.height),M.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(_,null,T,M,U,null)}function F(L,_,T,G){let P=null;const Z=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(Z!==void 0)P=Z;else if(P=T.isPointLight===!0?h:p,o.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const W=P.uuid,V=_.uuid;let j=m[W];j===void 0&&(j={},m[W]=j);let ee=j[V];ee===void 0&&(ee=P.clone(),j[V]=ee,_.addEventListener("dispose",I)),P=ee}if(P.visible=_.visible,P.wireframe=_.wireframe,G===Ol?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:v[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const W=o.properties.get(P);W.light=T}return P}function C(L,_,T,G,P,Z){if(L.visible===!1)return;if(L.layers.test(P)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Z===Ol)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);const j=t.update(L),ee=L.material;if(Array.isArray(ee)){const X=j.groups;for(let k=0,ne=X.length;k<ne;k++){const ie=X[k],de=ee[ie.materialIndex];if(de&&de.visible){const Ae=F(L,de,G,Z);L.onBeforeShadow(o,L,_,T,j,Ae,ie),o.renderBufferDirect(T,null,j,Ae,L,ie),L.onAfterShadow(o,L,_,T,j,Ae,ie)}}}else if(ee.visible){const X=F(L,ee,G,Z);L.onBeforeShadow(o,L,_,T,j,X,null),o.renderBufferDirect(T,null,j,X,L,null),L.onAfterShadow(o,L,_,T,j,X,null)}}const V=L.children;for(let j=0,ee=V.length;j<ee;j++)C(V[j],_,T,G,P,Z)}function I(L){L.target.removeEventListener("dispose",I);for(const T in m){const G=m[T],P=L.target.uuid;P in G&&(G[P].dispose(),delete G[P])}}}function fC(o,t){function i(){let H=!1;const me=new $t;let Te=null;const Re=new $t(0,0,0,0);return{setMask:function(Fe){Te!==Fe&&!H&&(o.colorMask(Fe,Fe,Fe,Fe),Te=Fe)},setLocked:function(Fe){H=Fe},setClear:function(Fe,ze,Qe,Ee,tt){tt===!0&&(Fe*=Ee,ze*=Ee,Qe*=Ee),me.set(Fe,ze,Qe,Ee),Re.equals(me)===!1&&(o.clearColor(Fe,ze,Qe,Ee),Re.copy(me))},reset:function(){H=!1,Te=null,Re.set(-1,0,0,0)}}}function r(){let H=!1,me=!1,Te=null,Re=null,Fe=null;return{setReversed:function(ze){if(me!==ze){const Qe=t.get("EXT_clip_control");ze?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),me=ze;const Ee=Fe;Fe=null,this.setClear(Ee)}},getReversed:function(){return me},setTest:function(ze){ze?ve(o.DEPTH_TEST):Le(o.DEPTH_TEST)},setMask:function(ze){Te!==ze&&!H&&(o.depthMask(ze),Te=ze)},setFunc:function(ze){if(me&&(ze=FT[ze]),Re!==ze){switch(ze){case Tp:o.depthFunc(o.NEVER);break;case Ap:o.depthFunc(o.ALWAYS);break;case Rp:o.depthFunc(o.LESS);break;case Fl:o.depthFunc(o.LEQUAL);break;case wp:o.depthFunc(o.EQUAL);break;case Cp:o.depthFunc(o.GEQUAL);break;case Dp:o.depthFunc(o.GREATER);break;case Np:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Re=ze}},setLocked:function(ze){H=ze},setClear:function(ze){Fe!==ze&&(Fe=ze,me&&(ze=1-ze),o.clearDepth(ze))},reset:function(){H=!1,Te=null,Re=null,Fe=null,me=!1}}}function l(){let H=!1,me=null,Te=null,Re=null,Fe=null,ze=null,Qe=null,Ee=null,tt=null;return{setTest:function(Je){H||(Je?ve(o.STENCIL_TEST):Le(o.STENCIL_TEST))},setMask:function(Je){me!==Je&&!H&&(o.stencilMask(Je),me=Je)},setFunc:function(Je,ke,gt){(Te!==Je||Re!==ke||Fe!==gt)&&(o.stencilFunc(Je,ke,gt),Te=Je,Re=ke,Fe=gt)},setOp:function(Je,ke,gt){(ze!==Je||Qe!==ke||Ee!==gt)&&(o.stencilOp(Je,ke,gt),ze=Je,Qe=ke,Ee=gt)},setLocked:function(Je){H=Je},setClear:function(Je){tt!==Je&&(o.clearStencil(Je),tt=Je)},reset:function(){H=!1,me=null,Te=null,Re=null,Fe=null,ze=null,Qe=null,Ee=null,tt=null}}}const c=new i,d=new r,p=new l;let h={};const m=new WeakMap;let g={},v={},S={},M=new WeakMap,b=[],U=null,y=!1,E=null,O=null,F=null,C=null,I=null,L=null,_=null,T=new Mt(0,0,0),G=0,P=!1,Z=null,W=null,V=null,j=null,ee=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ne=0;const ie=o.getParameter(o.VERSION);ie.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(ie)[1]),k=ne>=1):ie.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),k=ne>=2);let de=null,Ae={};const Pe=o.getParameter(o.SCISSOR_BOX),Ge=o.getParameter(o.VIEWPORT),D=new $t().fromArray(Pe),K=new $t().fromArray(Ge);function pe(H,me,Te,Re){const Fe=new Uint8Array(4),ze=o.createTexture();o.bindTexture(H,ze),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Qe=0;Qe<Te;Qe++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(me,0,o.RGBA,1,1,Re,0,o.RGBA,o.UNSIGNED_BYTE,Fe):o.texImage2D(me+Qe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Fe);return ze}const ye={};ye[o.TEXTURE_2D]=pe(o.TEXTURE_2D,o.TEXTURE_2D,1),ye[o.TEXTURE_CUBE_MAP]=pe(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[o.TEXTURE_2D_ARRAY]=pe(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ye[o.TEXTURE_3D]=pe(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),p.setClear(0),ve(o.DEPTH_TEST),d.setFunc(Fl),at(!1),fn(lS),ve(o.CULL_FACE),bt(So);function ve(H){g[H]!==!0&&(o.enable(H),g[H]=!0)}function Le(H){g[H]!==!1&&(o.disable(H),g[H]=!1)}function $e(H,me){return H===o.FRAMEBUFFER?S[o.DRAW_FRAMEBUFFER]===me&&S[o.READ_FRAMEBUFFER]===me?!1:(o.bindFramebuffer(o.FRAMEBUFFER,me),S[o.DRAW_FRAMEBUFFER]=me,S[o.READ_FRAMEBUFFER]=me,!0):S[H]===me?!1:(o.bindFramebuffer(H,me),S[H]=me,!0)}function Me(H){return H===o.FRAMEBUFFER&&(H=o.DRAW_FRAMEBUFFER),S[H]||null}function we(H,me){let Te=b,Re=!1;if(H){Te=M.get(me),Te===void 0&&(Te=[],M.set(me,Te));const Fe=H.textures;if(Te.length!==Fe.length||Te[0]!==o.COLOR_ATTACHMENT0){for(let ze=0,Qe=Fe.length;ze<Qe;ze++)Te[ze]=o.COLOR_ATTACHMENT0+ze;Te.length=Fe.length,Re=!0}}else Te[0]!==o.BACK&&(Te[0]=o.BACK,Re=!0);Re&&o.drawBuffers(Te)}function mt(H){return U!==H?(o.useProgram(H),U=H,!0):!1}const ut={[_o]:o.FUNC_ADD,[sT]:o.FUNC_SUBTRACT,[oT]:o.FUNC_REVERSE_SUBTRACT};ut[lT]=o.MIN,ut[uT]=o.MAX;const Ft={[cT]:o.ZERO,[fT]:o.ONE,[dT]:o.SRC_COLOR,[gy]:o.SRC_ALPHA,[_T]:o.SRC_ALPHA_SATURATE,[gT]:o.DST_COLOR,[pT]:o.DST_ALPHA,[hT]:o.ONE_MINUS_SRC_COLOR,[vy]:o.ONE_MINUS_SRC_ALPHA,[vT]:o.ONE_MINUS_DST_COLOR,[mT]:o.ONE_MINUS_DST_ALPHA,[ST]:o.CONSTANT_COLOR,[xT]:o.ONE_MINUS_CONSTANT_COLOR,[yT]:o.CONSTANT_ALPHA,[MT]:o.ONE_MINUS_CONSTANT_ALPHA};function bt(H,me,Te,Re,Fe,ze,Qe,Ee,tt,Je){if(H===So){y===!0&&(Le(o.BLEND),y=!1);return}if(y===!1&&(ve(o.BLEND),y=!0),H!==rT){if(H!==E||Je!==P){if((O!==_o||I!==_o)&&(o.blendEquation(o.FUNC_ADD),O=_o,I=_o),Je)switch(H){case zl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case uS:o.blendFunc(o.ONE,o.ONE);break;case cS:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case fS:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:zt("WebGLState: Invalid blending: ",H);break}else switch(H){case zl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case uS:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case cS:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fS:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",H);break}F=null,C=null,L=null,_=null,T.set(0,0,0),G=0,E=H,P=Je}return}Fe=Fe||me,ze=ze||Te,Qe=Qe||Re,(me!==O||Fe!==I)&&(o.blendEquationSeparate(ut[me],ut[Fe]),O=me,I=Fe),(Te!==F||Re!==C||ze!==L||Qe!==_)&&(o.blendFuncSeparate(Ft[Te],Ft[Re],Ft[ze],Ft[Qe]),F=Te,C=Re,L=ze,_=Qe),(Ee.equals(T)===!1||tt!==G)&&(o.blendColor(Ee.r,Ee.g,Ee.b,tt),T.copy(Ee),G=tt),E=H,P=!1}function Bt(H,me){H.side===za?Le(o.CULL_FACE):ve(o.CULL_FACE);let Te=H.side===ri;me&&(Te=!Te),at(Te),H.blending===zl&&H.transparent===!1?bt(So):bt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),c.setMask(H.colorWrite);const Re=H.stencilWrite;p.setTest(Re),Re&&(p.setMask(H.stencilWriteMask),p.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),p.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),dn(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ve(o.SAMPLE_ALPHA_TO_COVERAGE):Le(o.SAMPLE_ALPHA_TO_COVERAGE)}function at(H){Z!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),Z=H)}function fn(H){H!==nT?(ve(o.CULL_FACE),H!==W&&(H===lS?o.cullFace(o.BACK):H===iT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Le(o.CULL_FACE),W=H}function on(H){H!==V&&(k&&o.lineWidth(H),V=H)}function dn(H,me,Te){H?(ve(o.POLYGON_OFFSET_FILL),(j!==me||ee!==Te)&&(j=me,ee=Te,d.getReversed()&&(me=-me,Te=-Te),o.polygonOffset(me,Te))):Le(o.POLYGON_OFFSET_FILL)}function Nn(H){H?ve(o.SCISSOR_TEST):Le(o.SCISSOR_TEST)}function Un(H){H===void 0&&(H=o.TEXTURE0+X-1),de!==H&&(o.activeTexture(H),de=H)}function Q(H,me,Te){Te===void 0&&(de===null?Te=o.TEXTURE0+X-1:Te=de);let Re=Ae[Te];Re===void 0&&(Re={type:void 0,texture:void 0},Ae[Te]=Re),(Re.type!==H||Re.texture!==me)&&(de!==Te&&(o.activeTexture(Te),de=Te),o.bindTexture(H,me||ye[H]),Re.type=H,Re.texture=me)}function Hn(){const H=Ae[de];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Vt(){try{o.compressedTexImage2D(...arguments)}catch(H){zt("WebGLState:",H)}}function Zt(){try{o.compressedTexImage3D(...arguments)}catch(H){zt("WebGLState:",H)}}function Oe(){try{o.texSubImage2D(...arguments)}catch(H){zt("WebGLState:",H)}}function Kt(){try{o.texSubImage3D(...arguments)}catch(H){zt("WebGLState:",H)}}function it(){try{o.compressedTexSubImage2D(...arguments)}catch(H){zt("WebGLState:",H)}}function ot(){try{o.compressedTexSubImage3D(...arguments)}catch(H){zt("WebGLState:",H)}}function z(){try{o.texStorage2D(...arguments)}catch(H){zt("WebGLState:",H)}}function R(){try{o.texStorage3D(...arguments)}catch(H){zt("WebGLState:",H)}}function re(){try{o.texImage2D(...arguments)}catch(H){zt("WebGLState:",H)}}function be(){try{o.texImage3D(...arguments)}catch(H){zt("WebGLState:",H)}}function Se(H){return v[H]!==void 0?v[H]:o.getParameter(H)}function De(H,me){v[H]!==me&&(o.pixelStorei(H,me),v[H]=me)}function Ie(H){D.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),D.copy(H))}function he(H){K.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ge(H,me){let Te=m.get(me);Te===void 0&&(Te=new WeakMap,m.set(me,Te));let Re=Te.get(H);Re===void 0&&(Re=o.getUniformBlockIndex(me,H.name),o.uniformBlockBinding(me,Re,Re),Te.set(H,Re))}function Ne(H,me,Te){const Fe=m.get(me).get(H);h[Fe]!==Te&&(o.bindBufferBase(o.UNIFORM_BUFFER,Fe,Te),h[Fe]=Te)}function Ye(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),g={},v={},de=null,Ae={},S={},h={},M=new WeakMap,b=[],U=null,y=!1,E=null,O=null,F=null,C=null,I=null,L=null,_=null,T=new Mt(0,0,0),G=0,P=!1,Z=null,W=null,V=null,j=null,ee=null,D.set(0,0,o.canvas.width,o.canvas.height),K.set(0,0,o.canvas.width,o.canvas.height),c.reset(),d.reset(),p.reset()}return{buffers:{color:c,depth:d,stencil:p},enable:ve,disable:Le,bindFramebuffer:$e,getBoundFramebuffer:Me,drawBuffers:we,useProgram:mt,setBlending:bt,setMaterial:Bt,setFlipSided:at,setCullFace:fn,setLineWidth:on,setPolygonOffset:dn,setScissorTest:Nn,activeTexture:Un,bindTexture:Q,unbindTexture:Hn,compressedTexImage2D:Vt,compressedTexImage3D:Zt,texImage2D:re,texImage3D:be,pixelStorei:De,getParameter:Se,updateUBOMapping:ge,uniformBlockBinding:Ne,texStorage2D:z,texStorage3D:R,texSubImage2D:Oe,texSubImage3D:Kt,compressedTexSubImage2D:it,compressedTexSubImage3D:ot,scissor:Ie,viewport:he,reset:Ye}}function dC(o,t,i,r,l,c,d){const p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Et,g=new WeakMap,v=new Set;let S;const M=new WeakMap,b=new Set,U=new FinalizationRegistry(z=>b.delete(z));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(z,R){return y?new OffscreenCanvas(z,R):tf("canvas")}function O(z,R,re){let be=1;const Se=ot(z);if((Se.width>re||Se.height>re)&&(be=re/Math.max(Se.width,Se.height)),be<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){const De=Math.floor(be*Se.width),Ie=Math.floor(be*Se.height);S===void 0&&(S=E(De,Ie));const he=R?E(De,Ie):S;return he.width=De,he.height=Ie,he.getContext("2d").drawImage(z,0,0,De,Ie),dt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+De+"x"+Ie+")."),he}else return"data"in z&&dt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),z;return z}function F(z){return z.type===Li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function C(z){o.generateMipmap(z)}function I(z){return z.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?o.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(z,R,re,be,Se,De=!1){if(z!==null){if(o[z]!==void 0)return o[z];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ie;be&&(Ie=t.get("EXT_texture_norm16"),Ie||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=R;if(R===o.RED&&(re===o.FLOAT&&(he=o.R32F),re===o.HALF_FLOAT&&(he=o.R16F),re===o.UNSIGNED_BYTE&&(he=o.R8),re===o.UNSIGNED_SHORT&&Ie&&(he=Ie.R16_EXT),re===o.SHORT&&Ie&&(he=Ie.R16_SNORM_EXT)),R===o.RED_INTEGER&&(re===o.UNSIGNED_BYTE&&(he=o.R8UI),re===o.UNSIGNED_SHORT&&(he=o.R16UI),re===o.UNSIGNED_INT&&(he=o.R32UI),re===o.BYTE&&(he=o.R8I),re===o.SHORT&&(he=o.R16I),re===o.INT&&(he=o.R32I)),R===o.RG&&(re===o.FLOAT&&(he=o.RG32F),re===o.HALF_FLOAT&&(he=o.RG16F),re===o.UNSIGNED_BYTE&&(he=o.RG8),re===o.UNSIGNED_SHORT&&Ie&&(he=Ie.RG16_EXT),re===o.SHORT&&Ie&&(he=Ie.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(re===o.UNSIGNED_BYTE&&(he=o.RG8UI),re===o.UNSIGNED_SHORT&&(he=o.RG16UI),re===o.UNSIGNED_INT&&(he=o.RG32UI),re===o.BYTE&&(he=o.RG8I),re===o.SHORT&&(he=o.RG16I),re===o.INT&&(he=o.RG32I)),R===o.RGB_INTEGER&&(re===o.UNSIGNED_BYTE&&(he=o.RGB8UI),re===o.UNSIGNED_SHORT&&(he=o.RGB16UI),re===o.UNSIGNED_INT&&(he=o.RGB32UI),re===o.BYTE&&(he=o.RGB8I),re===o.SHORT&&(he=o.RGB16I),re===o.INT&&(he=o.RGB32I)),R===o.RGBA_INTEGER&&(re===o.UNSIGNED_BYTE&&(he=o.RGBA8UI),re===o.UNSIGNED_SHORT&&(he=o.RGBA16UI),re===o.UNSIGNED_INT&&(he=o.RGBA32UI),re===o.BYTE&&(he=o.RGBA8I),re===o.SHORT&&(he=o.RGBA16I),re===o.INT&&(he=o.RGBA32I)),R===o.RGB&&(re===o.UNSIGNED_SHORT&&Ie&&(he=Ie.RGB16_EXT),re===o.SHORT&&Ie&&(he=Ie.RGB16_SNORM_EXT),re===o.UNSIGNED_INT_5_9_9_9_REV&&(he=o.RGB9_E5),re===o.UNSIGNED_INT_10F_11F_11F_REV&&(he=o.R11F_G11F_B10F)),R===o.RGBA){const ge=De?ef:Nt.getTransfer(Se);re===o.FLOAT&&(he=o.RGBA32F),re===o.HALF_FLOAT&&(he=o.RGBA16F),re===o.UNSIGNED_BYTE&&(he=ge===Yt?o.SRGB8_ALPHA8:o.RGBA8),re===o.UNSIGNED_SHORT&&Ie&&(he=Ie.RGBA16_EXT),re===o.SHORT&&Ie&&(he=Ie.RGBA16_SNORM_EXT),re===o.UNSIGNED_SHORT_4_4_4_4&&(he=o.RGBA4),re===o.UNSIGNED_SHORT_5_5_5_1&&(he=o.RGB5_A1)}return(he===o.R16F||he===o.R32F||he===o.RG16F||he===o.RG32F||he===o.RGBA16F||he===o.RGBA32F)&&t.get("EXT_color_buffer_float"),he}function _(z,R){let re;return z?R===null||R===ha||R===Eo?re=o.DEPTH24_STENCIL8:R===Li?re=o.DEPTH32F_STENCIL8:R===Bl&&(re=o.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ha||R===Eo?re=o.DEPTH_COMPONENT24:R===Li?re=o.DEPTH_COMPONENT32F:R===Bl&&(re=o.DEPTH_COMPONENT16),re}function T(z,R){return F(z)===!0||z.isFramebufferTexture&&z.minFilter!==mn&&z.minFilter!==ai?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function G(z){const R=new WeakRef(z);r.get(z).__ref=R,b.add(R),U.register(z,R,R)}function P(z){const R=r.get(z).__ref;R!==void 0&&(b.delete(R),U.unregister(R))}function Z(z){V(z.target)}function W(z){j(z.target)}function V(z){z.removeEventListener("dispose",Z),P(z),X(z),z.isVideoTexture&&g.delete(z),z.isHTMLTexture&&v.delete(z)}function j(z){z.removeEventListener("dispose",W),P(z),ne(z)}function ee(){for(const z of b){const R=z.deref();R!==void 0&&(R.isRenderTarget===!0?j(R):V(R))}b.clear(),v.clear()}function X(z){const R=r.get(z);if(R.__webglInit===void 0)return;const re=z.source,be=M.get(re);if(be){const Se=be[R.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&k(z),Object.keys(be).length===0&&M.delete(re)}r.remove(z)}function k(z){const R=r.get(z);o.deleteTexture(R.__webglTexture);const re=z.source,be=M.get(re);delete be[R.__cacheKey],d.memory.textures--}function ne(z){const R=r.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();const re=z.depthTexture;if(re&&re.renderTarget===z&&V(re),z.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(R.__webglFramebuffer[Se]))for(let De=0;De<R.__webglFramebuffer[Se].length;De++)o.deleteFramebuffer(R.__webglFramebuffer[Se][De]);else o.deleteFramebuffer(R.__webglFramebuffer[Se]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[Se])}else{if(Array.isArray(R.__webglFramebuffer))for(let Se=0;Se<R.__webglFramebuffer.length;Se++)o.deleteFramebuffer(R.__webglFramebuffer[Se]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Se=0;Se<R.__webglColorRenderbuffer.length;Se++)R.__webglColorRenderbuffer[Se]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[Se]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const be=z.textures;for(let Se=0,De=be.length;Se<De;Se++){const Ie=r.get(be[Se]);Ie.__webglTexture&&(o.deleteTexture(Ie.__webglTexture),d.memory.textures--),r.remove(be[Se])}r.remove(z)}let ie=0;function de(){ie=0}function Ae(){return ie}function Pe(z){ie=z}function Ge(){const z=ie;return z>=l.maxTextures&&dt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+l.maxTextures),ie+=1,z}function D(z){const R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function K(z,R){const re=r.get(z);if(z.isVideoTexture&&Kt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&re.__version!==z.version){const be=z.image;if(be===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(re,z,R);return}}else z.isExternalTexture&&(re.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,re.__webglTexture,o.TEXTURE0+R)}function pe(z,R){const re=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&re.__version!==z.version){bt(re,z,R);return}else z.isExternalTexture&&(re.__webglTexture=z.sourceTexture?z.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,re.__webglTexture,o.TEXTURE0+R)}function ye(z,R){const re=r.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&re.__version!==z.version){bt(re,z,R);return}i.bindTexture(o.TEXTURE_3D,re.__webglTexture,o.TEXTURE0+R)}function ve(z,R){const re=r.get(z);if(z.version>0&&re.__version!==z.version){Bt(re,z,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,re.__webglTexture,o.TEXTURE0+R)}const Le={[Up]:o.REPEAT,[Ba]:o.CLAMP_TO_EDGE,[Lp]:o.MIRRORED_REPEAT},$e={[mn]:o.NEAREST,[Hh]:o.NEAREST_MIPMAP_NEAREST,[dS]:o.NEAREST_MIPMAP_LINEAR,[ai]:o.LINEAR,[TT]:o.LINEAR_MIPMAP_NEAREST,[Mo]:o.LINEAR_MIPMAP_LINEAR},Me={[CT]:o.NEVER,[Oy]:o.ALWAYS,[DT]:o.LESS,[Uy]:o.LEQUAL,[NT]:o.EQUAL,[Ly]:o.GEQUAL,[UT]:o.GREATER,[LT]:o.NOTEQUAL};function we(z,R){let re=R.magFilter,be=R.minFilter;if(R.type===Li&&R.format!==ka&&R.format!==Fa&&t.has("OES_texture_float_linear")===!1&&((re!==mn||be!==mn&&be!==Hh)&&Ha("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),re=mn,be=be!==mn&&be!==ai&&R.mipmaps.length>0?Hh:mn),o.texParameteri(z,o.TEXTURE_WRAP_S,Le[R.wrapS]),o.texParameteri(z,o.TEXTURE_WRAP_T,Le[R.wrapT]),(z===o.TEXTURE_3D||z===o.TEXTURE_2D_ARRAY)&&o.texParameteri(z,o.TEXTURE_WRAP_R,Le[R.wrapR]),o.texParameteri(z,o.TEXTURE_MAG_FILTER,$e[re]),o.texParameteri(z,o.TEXTURE_MIN_FILTER,$e[be]),R.compareFunction&&(o.texParameteri(z,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(z,o.TEXTURE_COMPARE_FUNC,Me[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===mn||R.minFilter!==dS&&R.minFilter!==Mo||R.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const Se=t.get("EXT_texture_filter_anisotropic");o.texParameterf(z,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function mt(z,R){let re=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",Z),G(R));const be=R.source;let Se=M.get(be);Se===void 0&&(Se={},M.set(be,Se));const De=D(R);if(De!==z.__cacheKey){Se[De]===void 0&&(Se[De]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,re=!0),Se[De].usedTimes++;const Ie=Se[z.__cacheKey];Ie!==void 0&&(Se[z.__cacheKey].usedTimes--,Ie.usedTimes===0&&k(R)),z.__cacheKey=De,z.__webglTexture=Se[De].texture}return re}function ut(z,R,re){return Math.floor(Math.floor(z/re)/R)}function Ft(z,R,re,be){const De=z.updateRanges;if(De.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,re,be,R.data);else{De.sort((Ye,H)=>Ye.start-H.start);let Ie=0;for(let Ye=1;Ye<De.length;Ye++){const H=De[Ie],me=De[Ye],Te=H.start+H.count,Re=ut(me.start,R.width,4),Fe=ut(H.start,R.width,4);me.start<=Te+1&&Re===Fe&&ut(me.start+me.count-1,R.width,4)===Re?H.count=Math.max(H.count,me.start+me.count-H.start):(++Ie,De[Ie]=me)}De.length=Ie+1;const he=i.getParameter(o.UNPACK_ROW_LENGTH),ge=i.getParameter(o.UNPACK_SKIP_PIXELS),Ne=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let Ye=0,H=De.length;Ye<H;Ye++){const me=De[Ye],Te=Math.floor(me.start/4),Re=Math.ceil(me.count/4),Fe=Te%R.width,ze=Math.floor(Te/R.width),Qe=Re,Ee=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(o.UNPACK_SKIP_ROWS,ze),i.texSubImage2D(o.TEXTURE_2D,0,Fe,ze,Qe,Ee,re,be,R.data)}z.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,he),i.pixelStorei(o.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ne)}}function bt(z,R,re){let be=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(be=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(be=o.TEXTURE_3D);const Se=mt(z,R),De=R.source;i.bindTexture(be,z.__webglTexture,o.TEXTURE0+re);const Ie=r.get(De);if(De.version!==Ie.__version||Se===!0){if(i.activeTexture(o.TEXTURE0+re),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const Ee=Nt.getPrimaries(Nt.workingColorSpace),tt=R.colorSpace===Ar?null:Nt.getPrimaries(R.colorSpace),Je=R.colorSpace===Ar||Ee===tt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let ge=O(R.image,!1,l.maxTextureSize);ge=it(R,ge);const Ne=c.convert(R.format,R.colorSpace),Ye=c.convert(R.type);let H=L(R.internalFormat,Ne,Ye,R.normalized,R.colorSpace,R.isVideoTexture);we(be,R);let me;const Te=R.mipmaps,Re=R.isVideoTexture!==!0,Fe=Ie.__version===void 0||Se===!0,ze=De.dataReady,Qe=T(R,ge);if(R.isDepthTexture)H=_(R.format===Fa,R.type),Fe&&(Re?i.texStorage2D(o.TEXTURE_2D,1,H,ge.width,ge.height):i.texImage2D(o.TEXTURE_2D,0,H,ge.width,ge.height,0,Ne,Ye,null));else if(R.isDataTexture)if(Te.length>0){Re&&Fe&&i.texStorage2D(o.TEXTURE_2D,Qe,H,Te[0].width,Te[0].height);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)me=Te[Ee],Re?ze&&i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,Ye,me.data):i.texImage2D(o.TEXTURE_2D,Ee,H,me.width,me.height,0,Ne,Ye,me.data);R.generateMipmaps=!1}else Re?(Fe&&i.texStorage2D(o.TEXTURE_2D,Qe,H,ge.width,ge.height),ze&&Ft(R,ge,Ne,Ye)):i.texImage2D(o.TEXTURE_2D,0,H,ge.width,ge.height,0,Ne,Ye,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Re&&Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Qe,H,Te[0].width,Te[0].height,ge.depth);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)if(me=Te[Ee],R.format!==da)if(Ne!==null)if(Re){if(ze)if(R.layerUpdates.size>0){const Je=WS(me.width,me.height,R.format,R.type);for(const ke of R.layerUpdates){const gt=me.data.subarray(ke*Je/me.data.BYTES_PER_ELEMENT,(ke+1)*Je/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,ke,me.width,me.height,1,Ne,gt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,ge.depth,Ne,me.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,H,me.width,me.height,ge.depth,0,me.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?ze&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,me.width,me.height,ge.depth,Ne,Ye,me.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Ee,H,me.width,me.height,ge.depth,0,Ne,Ye,me.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Re&&Fe&&i.texStorage2D(o.TEXTURE_2D,Qe,H,Te[0].width,Te[0].height);for(let Ee=0,tt=Te.length;Ee<tt;Ee++)me=Te[Ee],R.format!==da?Ne!==null?Re?ze&&i.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,me.data):i.compressedTexImage2D(o.TEXTURE_2D,Ee,H,me.width,me.height,0,me.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?ze&&i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,me.width,me.height,Ne,Ye,me.data):i.texImage2D(o.TEXTURE_2D,Ee,H,me.width,me.height,0,Ne,Ye,me.data)}else if(R.isDataArrayTexture)if(Re){if(Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Qe,H,ge.width,ge.height,ge.depth),ze)if(R.layerUpdates.size>0){const Ee=WS(ge.width,ge.height,R.format,R.type);for(const tt of R.layerUpdates){const Je=ge.data.subarray(tt*Ee/ge.data.BYTES_PER_ELEMENT,(tt+1)*Ee/ge.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,tt,ge.width,ge.height,1,Ne,Ye,Je)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ne,Ye,ge.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,H,ge.width,ge.height,ge.depth,0,Ne,Ye,ge.data);else if(R.isData3DTexture)Re?(Fe&&i.texStorage3D(o.TEXTURE_3D,Qe,H,ge.width,ge.height,ge.depth),ze&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ne,Ye,ge.data)):i.texImage3D(o.TEXTURE_3D,0,H,ge.width,ge.height,ge.depth,0,Ne,Ye,ge.data);else if(R.isFramebufferTexture){if(Fe)if(Re)i.texStorage2D(o.TEXTURE_2D,Qe,H,ge.width,ge.height);else{let Ee=ge.width,tt=ge.height;for(let Je=0;Je<Qe;Je++)i.texImage2D(o.TEXTURE_2D,Je,H,Ee,tt,0,Ne,Ye,null),Ee>>=1,tt>>=1}}else if(R.isHTMLTexture){if(typeof o.texElementSubImage2D=="function"){const Ee=o.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==Ee){Ee.appendChild(ge),v.add(R),Ee.onpaint=gt=>{const nn=gt.changedElements;for(const Gn of v)nn.includes(Gn.image)&&(Gn.needsUpdate=!0)},Ee.requestPaint();return}let tt;try{tt=Ee.getElementImageDefaultSize(ge)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;Ee.requestPaint();return}const Je=Math.ceil(tt.width),ke=Math.ceil(tt.height);if(Je===0||ke===0)return;(Fe||z.__width!==Je||z.__height!==ke)&&(i.texImage2D(o.TEXTURE_2D,0,o.RGBA8,Je,ke,0,o.RGBA,o.UNSIGNED_BYTE,null),z.__width=Je,z.__height=ke),o.texElementSubImage2D(o.TEXTURE_2D,0,0,0,ge,{width:Je,height:ke}),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Te.length>0){if(Re&&Fe){const Ee=ot(Te[0]);i.texStorage2D(o.TEXTURE_2D,Qe,H,Ee.width,Ee.height)}for(let Ee=0,tt=Te.length;Ee<tt;Ee++)me=Te[Ee],Re?ze&&i.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne,Ye,me):i.texImage2D(o.TEXTURE_2D,Ee,H,Ne,Ye,me);R.generateMipmaps=!1}else if(Re){if(Fe){const Ee=ot(ge);i.texStorage2D(o.TEXTURE_2D,Qe,H,Ee.width,Ee.height)}ze&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ne,Ye,ge)}else i.texImage2D(o.TEXTURE_2D,0,H,Ne,Ye,ge);F(R)&&R.mipmapsAutoUpdate===!0&&C(be),Ie.__version=De.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Bt(z,R,re){if(R.image.length!==6)return;const be=mt(z,R),Se=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,z.__webglTexture,o.TEXTURE0+re);const De=r.get(Se);if(Se.version!==De.__version||be===!0){i.activeTexture(o.TEXTURE0+re);const Ie=Nt.getPrimaries(Nt.workingColorSpace),he=R.colorSpace===Ar?null:Nt.getPrimaries(R.colorSpace),ge=R.colorSpace===Ar||Ie===he?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ne=R.isCompressedTexture||R.image[0].isCompressedTexture,Ye=R.image[0]&&R.image[0].isDataTexture,H=[];for(let ke=0;ke<6;ke++)!Ne&&!Ye?H[ke]=O(R.image[ke],!0,l.maxCubemapSize):H[ke]=Ye?R.image[ke].image:R.image[ke],H[ke]=it(R,H[ke]);const me=H[0],Te=c.convert(R.format,R.colorSpace),Re=c.convert(R.type);let Fe=L(R.internalFormat,Te,Re,R.normalized,R.colorSpace);const ze=R.isVideoTexture!==!0,Qe=De.__version===void 0||be===!0,Ee=Se.dataReady;let tt=T(R,me);we(o.TEXTURE_CUBE_MAP,R);let Je;if(R.isDepthTexture){if(Fe=_(R.format===Fa,R.type),Qe)if(ze)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Fe,me.width,me.height);else for(let ke=0;ke<6;ke++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,me.width,me.height,0,Te,Re,null)}else if(Ne){ze&&Qe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,tt,Fe,me.width,me.height);for(let ke=0;ke<6;ke++){Je=H[ke].mipmaps;for(let gt=0;gt<Je.length;gt++){const nn=Je[gt];R.format!==da?Te!==null?ze?Ee&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt,0,0,nn.width,nn.height,Te,nn.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt,Fe,nn.width,nn.height,0,nn.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?Ee&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt,0,0,nn.width,nn.height,Te,Re,nn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt,Fe,nn.width,nn.height,0,Te,Re,nn.data)}}}else{if(Je=R.mipmaps,ze&&Qe){Je.length>0&&tt++;const ke=ot(H[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,tt,Fe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ye){ze?Ee&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,H[ke].width,H[ke].height,Te,Re,H[ke].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,H[ke].width,H[ke].height,0,Te,Re,H[ke].data);for(let gt=0;gt<Je.length;gt++){const Gn=Je[gt].image[ke].image;ze?Ee&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt+1,0,0,Gn.width,Gn.height,Te,Re,Gn.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt+1,Fe,Gn.width,Gn.height,0,Te,Re,Gn.data)}}else{ze?Ee&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Te,Re,H[ke]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,Te,Re,H[ke]);for(let gt=0;gt<Je.length;gt++){const nn=Je[gt];ze?Ee&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt+1,0,0,Te,Re,nn.image[ke]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ke,gt+1,Fe,Te,Re,nn.image[ke])}}}F(R)&&R.mipmapsAutoUpdate===!0&&C(o.TEXTURE_CUBE_MAP),De.__version=Se.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function at(z,R,re,be,Se,De){const Ie=c.convert(re.format,re.colorSpace),he=c.convert(re.type),ge=L(re.internalFormat,Ie,he,re.normalized,re.colorSpace),Ne=r.get(R),Ye=r.get(re);if(Ye.__renderTarget=R,!Ne.__hasExternalTextures){const H=Math.max(1,R.width>>De),me=Math.max(1,R.height>>De);Se===o.TEXTURE_3D||Se===o.TEXTURE_2D_ARRAY?i.texImage3D(Se,De,ge,H,me,R.depth,0,Ie,he,null):i.texImage2D(Se,De,ge,H,me,0,Ie,he,null)}i.bindFramebuffer(o.FRAMEBUFFER,z),Oe(R)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,be,Se,Ye.__webglTexture,0,Zt(R)):(Se===o.TEXTURE_2D||Se>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,be,Se,Ye.__webglTexture,De),i.bindFramebuffer(o.FRAMEBUFFER,null)}function fn(z,R,re){if(o.bindRenderbuffer(o.RENDERBUFFER,z),R.depthBuffer){const be=R.depthTexture,Se=be&&be.isDepthTexture?be.type:null,De=_(R.stencilBuffer,Se),Ie=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Oe(R)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt(R),De,R.width,R.height):re?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt(R),De,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,De,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ie,o.RENDERBUFFER,z)}else{const be=R.textures;for(let Se=0;Se<be.length;Se++){const De=be[Se],Ie=c.convert(De.format,De.colorSpace),he=c.convert(De.type),ge=L(De.internalFormat,Ie,he,De.normalized,De.colorSpace);Oe(R)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Zt(R),ge,R.width,R.height):re?o.renderbufferStorageMultisample(o.RENDERBUFFER,Zt(R),ge,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,ge,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function on(z,R,re){const be=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Se=r.get(R.depthTexture);Se.__renderTarget=R;const De=be?R.depthTexture.image[0]:R.depthTexture.image;(!Se.__webglTexture||De.width!==R.width||De.height!==R.height)&&(De.width=R.width,De.height=R.height,R.depthTexture.needsUpdate=!0),be?ve(R.depthTexture,0):K(R.depthTexture,0);const Ie=Se.__webglTexture,he=Zt(R),ge=be?o.TEXTURE_CUBE_MAP_POSITIVE_X+re:o.TEXTURE_2D,Ne=R.depthTexture.format===Fa?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===ka)Oe(R)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,ge,Ie,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,ge,Ie,0);else if(R.depthTexture.format===Fa)Oe(R)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,ge,Ie,0,he):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,ge,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(z){const R=r.get(z),re=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){const be=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),be){const Se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,be.removeEventListener("dispose",Se)};be.addEventListener("dispose",Se),R.__depthDisposeCallback=Se}R.__boundDepthTexture=be}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(re)for(let be=0;be<6;be++)on(R.__webglFramebuffer[be],z,be);else z.texture.mipmaps.length>0?on(R.__webglFramebuffer[0],z,0):on(R.__webglFramebuffer,z,0);else if(re){R.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[be]),R.__webglDepthbuffer[be]===void 0)R.__webglDepthbuffer[be]=o.createRenderbuffer(),fn(R.__webglDepthbuffer[be],z,!1);else{const Se=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer[be];o.bindRenderbuffer(o.RENDERBUFFER,De),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,De)}}else if(z.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),fn(R.__webglDepthbuffer,z,!1);else{const Se=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,De),o.framebufferRenderbuffer(o.FRAMEBUFFER,Se,o.RENDERBUFFER,De)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nn(z,R,re){const be=r.get(z);R!==void 0&&at(be.__webglFramebuffer,z,z.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),re!==void 0&&dn(z)}function Un(z){const R=z.texture,re=r.get(z),be=r.get(R);z.addEventListener("dispose",W),G(z);const Se=z.textures,De=z.isWebGLCubeRenderTarget===!0,Ie=Se.length>1;if(Ie||(be.__webglTexture===void 0&&(be.__webglTexture=o.createTexture()),be.__version=R.version,d.memory.textures++),De){re.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps.length>0){re.__webglFramebuffer[he]=[];for(let ge=0;ge<R.mipmaps.length;ge++)re.__webglFramebuffer[he][ge]=o.createFramebuffer()}else re.__webglFramebuffer[he]=o.createFramebuffer()}else{if(R.mipmaps.length>0){re.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)re.__webglFramebuffer[he]=o.createFramebuffer()}else re.__webglFramebuffer=o.createFramebuffer();if(Ie)for(let he=0,ge=Se.length;he<ge;he++){const Ne=r.get(Se[he]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=o.createTexture(),d.memory.textures++)}if(z.samples>0&&Oe(z)===!1){re.__webglMultisampledFramebuffer=o.createFramebuffer(),re.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let he=0;he<Se.length;he++){const ge=Se[he];re.__webglColorRenderbuffer[he]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,re.__webglColorRenderbuffer[he]);const Ne=c.convert(ge.format,ge.colorSpace),Ye=c.convert(ge.type),H=L(ge.internalFormat,Ne,Ye,ge.normalized,ge.colorSpace,z.isXRRenderTarget===!0),me=Zt(z);o.renderbufferStorageMultisample(o.RENDERBUFFER,me,H,z.width,z.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+he,o.RENDERBUFFER,re.__webglColorRenderbuffer[he])}o.bindRenderbuffer(o.RENDERBUFFER,null),z.depthBuffer&&(re.__webglDepthRenderbuffer=o.createRenderbuffer(),fn(re.__webglDepthRenderbuffer,z,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(De){i.bindTexture(o.TEXTURE_CUBE_MAP,be.__webglTexture),we(o.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)at(re.__webglFramebuffer[he][ge],z,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else at(re.__webglFramebuffer[he],z,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);F(R)?C(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(Ie){for(let he=0,ge=Se.length;he<ge;he++){const Ne=Se[he],Ye=r.get(Ne);let H=o.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(H=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(H,Ye.__webglTexture),we(H,Ne),at(re.__webglFramebuffer,z,Ne,o.COLOR_ATTACHMENT0+he,H,0),F(Ne)&&C(H)}i.unbindTexture()}else{let he=o.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(he=z.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(he,be.__webglTexture),we(he,R),R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)at(re.__webglFramebuffer[ge],z,R,o.COLOR_ATTACHMENT0,he,ge);else at(re.__webglFramebuffer,z,R,o.COLOR_ATTACHMENT0,he,0);F(R)?C(he):R.mipmaps.length>0&&o.texParameteri(he,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}z.depthBuffer&&dn(z)}function Q(z){const R=z.textures;for(let re=0,be=R.length;re<be;re++){const Se=R[re];if(F(Se)&&Se.mipmapsAutoUpdate===!0){const De=I(z),Ie=r.get(Se).__webglTexture;i.bindTexture(De,Ie),C(De),i.unbindTexture()}}}const Hn=[];function Vt(z){if(z.samples>0){if(Oe(z)===!1){const R=z.textures,re=z.width,be=z.height;let Se=o.COLOR_BUFFER_BIT;const De=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ie=r.get(z),he=R.length>1;if(he)for(let Ne=0;Ne<R.length;Ne++)i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ne=0;Ne<R.length;Ne++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Se|=o.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Se|=o.STENCIL_BUFFER_BIT)),he){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const Ye=r.get(R[Ne]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ye,0)}o.blitFramebuffer(0,0,re,be,0,0,re,be,Se,o.NEAREST),h===!0&&(Hn.length=0,Hn.push(o.COLOR_ATTACHMENT0+Ne),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Hn.push(De),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Hn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),he)for(let Ne=0;Ne<R.length;Ne++){i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const Ye=r.get(R[Ne]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,Ye,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){const R=z.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Zt(z){return Math.min(l.maxSamples,z.samples)}function Oe(z){const R=r.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Kt(z){const R=d.render.frame;g.get(z)!==R&&(g.set(z,R),z.update())}function it(z,R){const re=z.colorSpace,be=z.format,Se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||re!==$c&&re!==Ar&&(Nt.getTransfer(re)===Yt?(be!==da||Se!==Si)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",re)),R}function ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(m.width=z.naturalWidth||z.width,m.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(m.width=z.displayWidth,m.height=z.displayHeight):(m.width=z.width,m.height=z.height),m}this.allocateTextureUnit=Ge,this.resetTextureUnits=de,this.getTextureUnits=Ae,this.setTextureUnits=Pe,this.setTexture2D=K,this.setTexture2DArray=pe,this.setTexture3D=ye,this.setTextureCube=ve,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Oe,this.dispose=ee}function hC(o,t){function i(r,l=Ar){let c;const d=Nt.getTransfer(l);if(r===Si)return o.UNSIGNED_BYTE;if(r===Em)return o.UNSIGNED_SHORT_4_4_4_4;if(r===bm)return o.UNSIGNED_SHORT_5_5_5_1;if(r===wy)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Cy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ay)return o.BYTE;if(r===Ry)return o.SHORT;if(r===Bl)return o.UNSIGNED_SHORT;if(r===Mm)return o.INT;if(r===ha)return o.UNSIGNED_INT;if(r===Li)return o.FLOAT;if(r===Ki)return o.HALF_FLOAT;if(r===Dy)return o.ALPHA;if(r===Ny)return o.RGB;if(r===da)return o.RGBA;if(r===ka)return o.DEPTH_COMPONENT;if(r===Fa)return o.DEPTH_STENCIL;if(r===Tm)return o.RED;if(r===Am)return o.RED_INTEGER;if(r===us)return o.RG;if(r===Rm)return o.RG_INTEGER;if(r===wm)return o.RGBA_INTEGER;if(r===kc||r===Xc||r===Wc||r===qc)if(d===Yt)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===kc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===kc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===qc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Op||r===Pp||r===Ip||r===zp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Op)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ip)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Fp||r===Bp||r===Hp||r===Gp||r===Vp||r===Jc||r===kp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Fp||r===Bp)return d===Yt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Hp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(r===Gp)return c.COMPRESSED_R11_EAC;if(r===Vp)return c.COMPRESSED_SIGNED_R11_EAC;if(r===Jc)return c.COMPRESSED_RG11_EAC;if(r===kp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Xp||r===Wp||r===qp||r===Yp||r===Zp||r===Kp||r===Qp||r===Jp||r===jp||r===$p||r===em||r===tm||r===nm||r===im)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Xp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Zp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Kp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===jp)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===$p)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===em)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===tm)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nm)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===im)return d===Yt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===am||r===rm||r===sm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(r===am)return d===Yt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===rm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===sm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===om||r===lm||r===jc||r===um)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(r===om)return c.COMPRESSED_RED_RGTC1_EXT;if(r===lm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jc)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===um)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Eo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const pC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mC=`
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

}`;class gC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const r=new Yy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,r=new Nr({vertexShader:pC,fragmentShader:mC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Qi(new rs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vC extends cs{constructor(t,i){super();const r=this;let l=null,c=1,d=null,p="local-floor",h=1,m=null,g=null,v=null,S=null,M=null,b=null;const U=typeof XRWebGLBinding<"u",y=new gC,E={},O=i.getContextAttributes();let F=null,C=null;const I=[],L=[],_=new Et;let T=null,G=null;const P=new qi;P.viewport=new $t;const Z=new qi;Z.viewport=new $t;const W=[P,Z],V=new TA;let j=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=I[D];return K===void 0&&(K=new Jh,I[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=I[D];return K===void 0&&(K=new Jh,I[D]=K),K.getGripSpace()},this.getHand=function(D){let K=I[D];return K===void 0&&(K=new Jh,I[D]=K),K.getHandSpace()};function X(D){const K=L.indexOf(D.inputSource);if(K===-1)return;const pe=I[K];pe!==void 0&&(pe.update(D.inputSource,D.frame,m||d),pe.dispatchEvent({type:D.type,data:D.inputSource}))}function k(){l.removeEventListener("select",X),l.removeEventListener("selectstart",X),l.removeEventListener("selectend",X),l.removeEventListener("squeeze",X),l.removeEventListener("squeezestart",X),l.removeEventListener("squeezeend",X),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",ne);for(let D=0;D<I.length;D++){const K=L[D];K!==null&&(L[D]=null,I[D].disconnect(K))}j=null,ee=null,y.reset();for(const D in E)delete E[D];if(t.setRenderTarget(F),M=null,S=null,v=null,l=null,C=null,Ge.stop(),r.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),G!==null){const D=G.camera;D.fov=G.fov,D.zoom=G.zoom,D.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){c=D,r.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){p=D,r.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(D){m=D},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return v===null&&U&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(D){if(l=D,l!==null){if(F=t.getRenderTarget(),l.addEventListener("select",X),l.addEventListener("selectstart",X),l.addEventListener("selectend",X),l.addEventListener("squeeze",X),l.addEventListener("squeezestart",X),l.addEventListener("squeezeend",X),l.addEventListener("end",k),l.addEventListener("inputsourceschange",ne),O.xrCompatible!==!0&&await i.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),U&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ye=null,ve=null;O.depth&&(ve=O.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pe=O.stencil?Fa:ka,ye=O.stencil?Eo:ha);const Le={colorFormat:i.RGBA8,depthFormat:ve,scaleFactor:c};v=this.getBinding(),S=v.createProjectionLayer(Le),l.updateRenderState({layers:[S]}),t.setPixelRatio(1),t.setSize(S.textureWidth,S.textureHeight,!1),C=new Zi(S.textureWidth,S.textureHeight,{format:da,type:Si,depthTexture:new bo(S.textureWidth,S.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:O.stencil,colorSpace:t.outputColorSpace,samples:O.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const pe={antialias:O.antialias,alpha:!0,depth:O.depth,stencil:O.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(l,i,pe),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new Zi(M.framebufferWidth,M.framebufferHeight,{format:da,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:O.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),m=null,d=await l.requestReferenceSpace(p),Ge.setContext(l),Ge.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ne(D){for(let K=0;K<D.removed.length;K++){const pe=D.removed[K],ye=L.indexOf(pe);ye>=0&&(L[ye]=null,I[ye].disconnect(pe))}for(let K=0;K<D.added.length;K++){const pe=D.added[K];let ye=L.indexOf(pe);if(ye===-1){for(let Le=0;Le<I.length;Le++)if(Le>=L.length){L.push(pe),ye=Le;break}else if(L[Le]===null){L[Le]=pe,ye=Le;break}if(ye===-1)break}const ve=I[ye];ve&&ve.connect(pe)}}function ie(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(l===null)return;let K=D.near,pe=D.far;y.texture!==null&&(y.depthNear>0&&(K=y.depthNear),y.depthFar>0&&(pe=y.depthFar)),V.near=Z.near=P.near=K,V.far=Z.far=P.far=pe,(j!==V.near||ee!==V.far)&&(l.updateRenderState({depthNear:V.near,depthFar:V.far}),j=V.near,ee=V.far),V.layers.mask=D.layers.mask|6,P.layers.mask=V.layers.mask&-5,Z.layers.mask=V.layers.mask&-3;const ye=D.parent,ve=V.cameras;ie(V,ye);for(let Le=0;Le<ve.length;Le++)ie(ve[Le],ye);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),G===null&&D.isPerspectiveCamera&&(G={camera:D,fov:D.fov,zoom:D.zoom}),de(D,V,ye)};function de(D,K,pe){pe===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(pe.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=fm*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(S===null&&M===null))return h},this.setFoveation=function(D){h=D,S!==null&&(S.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(V)},this.getCameraTexture=function(D){return E[D]};let Ae=null;function Pe(D,K){if(g=K.getViewerPose(m||d),b=K,g!==null){const pe=g.views;M!==null&&(t.setRenderTargetFramebuffer(C,M.framebuffer),t.setRenderTarget(C));let ye=!1;pe.length!==V.cameras.length&&(V.cameras.length=0,ye=!0);for(let Me=0;Me<pe.length;Me++){const we=pe[Me];let mt=null;if(M!==null)mt=M.getViewport(we);else{const Ft=v.getViewSubImage(S,we);mt=Ft.viewport,Me===0&&(t.setRenderTargetTextures(C,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(C))}let ut=W[Me];ut===void 0&&(ut=new qi,ut.layers.enable(Me),ut.viewport=new $t,W[Me]=ut),ut.matrix.fromArray(we.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(we.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(mt.x,mt.y,mt.width,mt.height),Me===0&&(V.matrix.copy(ut.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),ye===!0&&V.cameras.push(ut)}const ve=l.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&U){v=r.getBinding();const Me=v.getDepthInformation(pe[0]);Me&&Me.isValid&&Me.texture&&y.init(Me,l.renderState)}if(ve&&ve.includes("camera-access")&&U){t.state.unbindTexture(),v=r.getBinding();for(let Me=0;Me<pe.length;Me++){const we=pe[Me].camera;if(we){let mt=E[we];mt||(mt=new Yy,E[we]=mt);const ut=v.getCameraImage(we);mt.sourceTexture=ut}}}}for(let pe=0;pe<I.length;pe++){const ye=L[pe],ve=I[pe];ye!==null&&ve!==void 0&&ve.update(ye,K,m||d)}Ae&&Ae(D,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),b=null}const Ge=new $y;Ge.setAnimationLoop(Pe),this.setAnimationLoop=function(D){Ae=D},this.dispose=function(){}}}const _C=new Gt,cM=new ft;cM.set(-1,0,0,0,1,0,0,0,1);function SC(o,t){function i(y,E){y.matrixAutoUpdate===!0&&y.updateMatrix(),E.value.copy(y.matrix)}function r(y,E){E.color.getRGB(y.fogColor.value,Zy(o)),E.isFog?(y.fogNear.value=E.near,y.fogFar.value=E.far):E.isFogExp2&&(y.fogDensity.value=E.density)}function l(y,E,O,F,C){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?c(y,E):E.isMeshLambertMaterial?(c(y,E),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(c(y,E),v(y,E)):E.isMeshPhongMaterial?(c(y,E),g(y,E),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(c(y,E),S(y,E),E.isMeshPhysicalMaterial&&M(y,E,C)):E.isMeshMatcapMaterial?(c(y,E),b(y,E)):E.isMeshDepthMaterial?c(y,E):E.isMeshDistanceMaterial?(c(y,E),U(y,E)):E.isMeshNormalMaterial?c(y,E):E.isLineBasicMaterial?(d(y,E),E.isLineDashedMaterial&&p(y,E)):E.isPointsMaterial?h(y,E,O,F):E.isSpriteMaterial?m(y,E):E.isShadowMaterial?(y.color.value.copy(E.color),y.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function c(y,E){y.opacity.value=E.opacity,E.color&&y.diffuse.value.copy(E.color),E.emissive&&y.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(y.map.value=E.map,i(E.map,y.mapTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.bumpMap&&(y.bumpMap.value=E.bumpMap,i(E.bumpMap,y.bumpMapTransform),y.bumpScale.value=E.bumpScale,E.side===ri&&(y.bumpScale.value*=-1)),E.normalMap&&(y.normalMap.value=E.normalMap,i(E.normalMap,y.normalMapTransform),y.normalScale.value.copy(E.normalScale),E.side===ri&&y.normalScale.value.negate()),E.displacementMap&&(y.displacementMap.value=E.displacementMap,i(E.displacementMap,y.displacementMapTransform),y.displacementScale.value=E.displacementScale,y.displacementBias.value=E.displacementBias),E.emissiveMap&&(y.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,y.emissiveMapTransform)),E.specularMap&&(y.specularMap.value=E.specularMap,i(E.specularMap,y.specularMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest);const O=t.get(E),F=O.envMap,C=O.envMapRotation;F&&(y.envMap.value=F,y.envMapRotation.value.setFromMatrix4(_C.makeRotationFromEuler(C)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(cM),y.reflectivity.value=E.reflectivity,y.ior.value=E.ior,y.refractionRatio.value=E.refractionRatio),E.lightMap&&(y.lightMap.value=E.lightMap,y.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,y.lightMapTransform)),E.aoMap&&(y.aoMap.value=E.aoMap,y.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,y.aoMapTransform))}function d(y,E){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,E.map&&(y.map.value=E.map,i(E.map,y.mapTransform))}function p(y,E){y.dashSize.value=E.dashSize,y.totalSize.value=E.dashSize+E.gapSize,y.scale.value=E.scale}function h(y,E,O,F){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,y.size.value=E.size*O,y.scale.value=F*.5,E.map&&(y.map.value=E.map,i(E.map,y.uvTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest)}function m(y,E){y.diffuse.value.copy(E.color),y.opacity.value=E.opacity,y.rotation.value=E.rotation,E.map&&(y.map.value=E.map,i(E.map,y.mapTransform)),E.alphaMap&&(y.alphaMap.value=E.alphaMap,i(E.alphaMap,y.alphaMapTransform)),E.alphaTest>0&&(y.alphaTest.value=E.alphaTest)}function g(y,E){y.specular.value.copy(E.specular),y.shininess.value=Math.max(E.shininess,1e-4)}function v(y,E){E.gradientMap&&(y.gradientMap.value=E.gradientMap)}function S(y,E){y.metalness.value=E.metalness,E.metalnessMap&&(y.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,y.metalnessMapTransform)),y.roughness.value=E.roughness,E.roughnessMap&&(y.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,y.roughnessMapTransform)),E.envMap&&(y.envMapIntensity.value=E.envMapIntensity)}function M(y,E,O){y.ior.value=E.ior,E.diffuseRoughness>0&&(y.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),E.sheen>0&&(y.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),y.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(y.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,y.sheenColorMapTransform)),E.sheenRoughnessMap&&(y.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,y.sheenRoughnessMapTransform))),E.clearcoat>0&&(y.clearcoat.value=E.clearcoat,y.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(y.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,y.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(y.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===ri&&y.clearcoatNormalScale.value.negate())),E.dispersion>0&&(y.dispersion.value=E.dispersion),E.retroreflectivity>0&&(y.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(y.iridescence.value=E.iridescence,y.iridescenceIOR.value=E.iridescenceIOR,y.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(y.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,y.iridescenceMapTransform)),E.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),E.transmission>0&&(y.transmission.value=E.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),E.transmissionMap&&(y.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,y.transmissionMapTransform)),y.thickness.value=E.thickness,E.thicknessMap&&(y.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=E.attenuationDistance,y.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(y.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(y.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=E.specularIntensity,y.specularColor.value.copy(E.specularColor),E.specularColorMap&&(y.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,y.specularColorMapTransform)),E.specularIntensityMap&&(y.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,E){E.matcap&&(y.matcap.value=E.matcap)}function U(y,E){const O=t.get(E).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function xC(o,t,i,r){let l={},c={};function d(O,F){const C=F.program;r.uniformBlockBinding(O,C,l[O.id])}function p(O,F){let C=l[O.id];C===void 0&&(b(O),C=h(O),l[O.id]=C,O.addEventListener("dispose",y));const I=F.program;r.updateUBOMapping(O,I);const L=t.render.frame;c[O.id]!==L&&(m(O),c[O.id]=L)}function h(O){const F=o.createBuffer(),C=O.__size,I=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,F),o.bufferData(o.UNIFORM_BUFFER,C,I),o.bindBuffer(o.UNIFORM_BUFFER,null),F}function m(O){const F=l[O.id],C=O.uniforms,I=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,F);for(let L=0,_=C.length;L<_;L++){const T=C[L];if(Array.isArray(T))for(let G=0,P=T.length;G<P;G++)g(T[G],L,G,I);else g(T,L,0,I)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function g(O,F,C,I){if(S(O,F,C,I)===!0){const L=O.__offset,_=O.value;if(Array.isArray(_)){let T=0;for(let G=0;G<_.length;G++){const P=_[G],Z=U(P,!0);v(P,O.__data,T),T+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else v(_,O.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,L,O.__data)}}function v(O,F,C){typeof O=="number"||typeof O=="boolean"?F[C]=O:O.isMatrix3?(F[C]=O.elements[0],F[C+1]=O.elements[1],F[C+2]=O.elements[2],F[C+3]=0,F[C+4]=O.elements[3],F[C+5]=O.elements[4],F[C+6]=O.elements[5],F[C+7]=0,F[C+8]=O.elements[6],F[C+9]=O.elements[7],F[C+10]=O.elements[8],F[C+11]=0):ArrayBuffer.isView(O)?F.set(O.subarray(0,F.length-C),C):O.toArray(F,C)}function S(O,F,C,I){const L=O.value,_=F+"_"+C;if(Array.isArray(L)){I[_]===void 0&&(I[_]=[]);const T=I[_];let G=!1;for(let P=0;P<L.length;P++)M(L[P],T,P)===!0&&(G=!0);return G}return M(L,I,_)}function M(O,F,C){if(F[C]===void 0)return typeof O=="number"||typeof O=="boolean"?F[C]=O:ArrayBuffer.isView(O)?F[C]=O.slice():F[C]=O.clone(),!0;{const I=F[C];if(typeof O=="number"||typeof O=="boolean"){if(I!==O)return F[C]=O,!0}else{if(ArrayBuffer.isView(O))return!0;if(I.equals(O)===!1)return I.copy(O),!0}}return!1}function b(O){const F=O.uniforms;let C=0;const I=16;for(let _=0,T=F.length;_<T;_++){const G=Array.isArray(F[_])?F[_]:[F[_]];for(let P=0,Z=G.length;P<Z;P++){const W=G[P],V=Array.isArray(W.value)?W.value:[W.value],j=Array.isArray(F[_])||Array.isArray(W.value);let ee=C;for(let k=0,ne=V.length;k<ne;k++){const ie=V[k],de=U(ie,j),Ae=C%I,Pe=Ae%de.boundary,Ge=Ae+Pe;C+=Pe,Ge!==0&&I-Ge<de.storage&&(C+=I-Ge),k===0&&(ee=C),C+=de.storage}const X=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new X((C-ee)/Float32Array.BYTES_PER_ELEMENT),W.__offset=ee}}const L=C%I;return L>0&&(C+=I-L),O.__size=C,O.__cache={},this}function U(O,F){const C={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(C.boundary=4,C.storage=4):O.isVector2?(C.boundary=8,C.storage=8):O.isVector3||O.isColor?(C.boundary=16,C.storage=12):O.isVector4?(C.boundary=16,C.storage=16):O.isMatrix3?(C.boundary=16,C.storage=48):O.isMatrix4?(C.boundary=16,C.storage=64):O.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(O)?(C.boundary=16,C.storage=O.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",O),F===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function y(O){const F=O.target;F.removeEventListener("dispose",y),o.deleteBuffer(l[F.id]),delete l[F.id],delete c[F.id]}function E(){for(const O in l)o.deleteBuffer(l[O]);l={},c={}}return{bind:d,update:p,dispose:E}}const yC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ca=null;function MC(){return ca===null&&(ca=new ky(yC,16,16,us,Ki),ca.name="DFG_LUT",ca.minFilter=ai,ca.magFilter=ai,ca.wrapS=Ba,ca.wrapT=Ba,ca.generateMipmaps=!1,ca.needsUpdate=!0),ca}class EC{constructor(t={}){const{canvas:i=IT(),context:r=null,depth:l=!0,stencil:c=!1,alpha:d=!1,antialias:p=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:S=!1,outputBufferType:M=Si}=t;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const U=M,y=new Set([wm,Rm,Am]),E=new Set([Si,ha,Bl,Eo,Em,bm]),O=new Uint32Array(4),F=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let I=null,L=null;const _=[],T=[];let G=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ga,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let Z=!1,W=null,V=null,j=null,ee=null;this._outputColorSpace=_i;let X=0,k=0,ne=null,ie=-1,de=null;const Ae=new $t,Pe=new $t;let Ge=null;const D=new Mt(0);let K=0,pe=i.width,ye=i.height,ve=1,Le=null,$e=null;const Me=new $t(0,0,pe,ye),we=new $t(0,0,pe,ye);let mt=!1;const ut=new Gl,Ft=new Um;let bt=!1,Bt=!1;const at=new Gt,fn=new ue,on=new $t,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function Un(){return ne===null?ve:1}let Q=r;function Hn(w,Y){return i.getContext(w,Y)}let Vt,Zt,Oe,Kt,it,ot,z,R,re,be,Se,De,Ie,he,ge,Ne,Ye,H,me,Te,Re,Fe,ze;try{const w={alpha:!0,depth:l,stencil:c,antialias:p,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${xm}`),i.addEventListener("webglcontextlost",tt,!1),i.addEventListener("webglcontextrestored",Je,!1),i.addEventListener("webglcontextcreationerror",ke,!1),Q===null){const Y="webgl2";if(Q=Hn(Y,w),Q===null)throw Hn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw i.removeEventListener("webglcontextlost",tt,!1),i.removeEventListener("webglcontextrestored",Je,!1),i.removeEventListener("webglcontextcreationerror",ke,!1),zt("WebGLRenderer: "+w.message),w}function Qe(){Vt=new A2(Q),Vt.init(),Re=new hC(Q,Vt),Zt=new m2(Q,Vt,t,Re),Oe=new fC(Q,Vt),Zt.reversedDepthBuffer&&S&&Oe.buffers.depth.setReversed(!0),V=Q.createFramebuffer(),j=Q.createFramebuffer(),ee=Q.createFramebuffer(),Kt=new C2(Q),it=new Jw,ot=new dC(Q,Vt,Oe,it,Zt,Re,Kt),z=new T2(P),R=new RA(Q),Fe=new h2(Q,R),re=new R2(Q,R,Kt,Fe),be=new N2(Q,re,R,Fe,Kt),H=new D2(Q,Zt,ot),ge=new g2(it),Se=new Qw(P,z,Vt,Zt,Fe,ge),De=new SC(P,it),Ie=new $w,he=new rC(Vt),Ye=new d2(P,z,Oe,be,b,h),Ne=new cC(P,be,Zt),ze=new xC(Q,Kt,Zt,Oe),me=new p2(Q,Vt,Kt),Te=new w2(Q,Vt,Kt),Kt.programs=Se.programs,P.capabilities=Zt,P.extensions=Vt,P.properties=it,P.renderLists=Ie,P.shadowMap=Ne,P.state=Oe,P.info=Kt}U!==Si&&(G=new L2(U,i.width,i.height,p,l,c));const Ee=new vC(P,Q);this.xr=Ee,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(w){w===void 0||w===ve||(ve=w,this.setSize(pe,ye,!1))},this.getSize=function(w){return w.set(pe,ye)},this.setSize=function(w,Y,fe=!0){if(Ee.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=w,ye=Y,i.width=Math.floor(w*ve),i.height=Math.floor(Y*ve),fe===!0&&(i.style.width=w+"px",i.style.height=Y+"px"),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,w,Y)},this.getDrawingBufferSize=function(w){return w.set(pe*ve,ye*ve).floor()},this.setDrawingBufferSize=function(w,Y,fe){pe=w,ye=Y,ve=fe,i.width=Math.floor(w*fe),i.height=Math.floor(Y*fe),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,w,Y)},this.setEffects=function(w){if(U===Si){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let Y=0;Y<w.length;Y++)if(w[Y].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Ae)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,Y,fe,se){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,Y,fe,se),Oe.viewport(Ae.copy(Me).multiplyScalar(Un()).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,Y,fe,se){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,Y,fe,se),Oe.scissor(Pe.copy(we).multiplyScalar(Un()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(w){Oe.setScissorTest(mt=w)},this.setOpaqueSort=function(w){Le=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(w=!0,Y=!0,fe=!0){let se=0;if(w){let le=!1;if(ne!==null){const Ce=ne.texture.format;le=y.has(Ce)}if(le){const Ce=ne.texture.type,We=E.has(Ce),Ue=Ye.getClearColor(),Be=Ye.getClearAlpha(),je=Ue.r,nt=Ue.g,ht=Ue.b;We?(O[0]=je,O[1]=nt,O[2]=ht,O[3]=Be,Q.clearBufferuiv(Q.COLOR,0,O)):(F[0]=je,F[1]=nt,F[2]=ht,F[3]=Be,Q.clearBufferiv(Q.COLOR,0,F))}else se|=Q.COLOR_BUFFER_BIT}Y&&(se|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(se|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&Q.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),W=w},this.dispose=function(){i.removeEventListener("webglcontextlost",tt,!1),i.removeEventListener("webglcontextrestored",Je,!1),i.removeEventListener("webglcontextcreationerror",ke,!1),G!==null&&G.dispose(),Ye.dispose(),Ie.dispose(),he.dispose(),ot.dispose(),it.dispose(),z.dispose(),be.dispose(),re.dispose(),Fe.dispose(),ze.dispose(),Se.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Xa),Ee.removeEventListener("sessionend",No),ma.stop()};function tt(w){w.preventDefault(),mS("WebGLRenderer: Context Lost."),Z=!0}function Je(){mS("WebGLRenderer: Context Restored."),Z=!1;const w=Kt.autoReset,Y=Ne.enabled,fe=Ne.autoUpdate,se=Ne.needsUpdate,le=Ne.type;Qe(),Kt.autoReset=w,Ne.enabled=Y,Ne.autoUpdate=fe,Ne.needsUpdate=se,Ne.type=le}function ke(w){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){const Y=w.target;Y.removeEventListener("dispose",gt),nn(Y)}function nn(w){Gn(w),it.remove(w)}function Gn(w){const Y=it.get(w).programs;Y!==void 0&&(Y.forEach(function(fe){Se.releaseProgram(fe)}),(w.isShaderMaterial||w.isNodeMaterial)&&Se.releaseShaderCache(w))}this.renderBufferDirect=function(w,Y,fe,se,le,Ce){Y===null&&(Y=dn);const We=le.isMesh&&le.matrixWorld.determinantAffine()<0,Ue=Xl(w,Y,fe,se,le);Oe.setMaterial(se,We);let Be=fe.index,je=1;if(se.wireframe===!0){if(Be=re.getWireframeAttribute(fe),Be===void 0)return;je=2}const nt=fe.drawRange,ht=fe.attributes.position;let Ve=nt.start*je,St=(nt.start+nt.count)*je;Ce!==null&&(Ve=Math.max(Ve,Ce.start*je),St=Math.min(St,(Ce.start+Ce.count)*je)),Be!==null?(Ve=Math.max(Ve,0),St=Math.min(St,Be.count)):ht!=null&&(Ve=Math.max(Ve,0),St=Math.min(St,ht.count));const an=St-Ve;if(an<0||an===1/0)return;Fe.setup(le,se,Ue,fe,Be);let kt,Dt=me;if(Be!==null&&(kt=R.get(Be),Dt=Te,Dt.setIndex(kt)),le.isMesh)se.wireframe===!0?(Oe.setLineWidth(se.wireframeLinewidth*Un()),Dt.setMode(Q.LINES)):Dt.setMode(Q.TRIANGLES);else if(le.isLine){let ln=se.linewidth;ln===void 0&&(ln=1),Oe.setLineWidth(ln*Un()),le.isLineSegments?Dt.setMode(Q.LINES):le.isLineLoop?Dt.setMode(Q.LINE_LOOP):Dt.setMode(Q.LINE_STRIP)}else le.isPoints?Dt.setMode(Q.POINTS):le.isSprite&&Dt.setMode(Q.TRIANGLES);if(le.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const ln=le._multiDrawStarts,Ze=le._multiDrawCounts,Rn=le._multiDrawCount,Ut=Be?R.get(Be).bytesPerElement:1,ga=it.get(se).currentProgram.getUniforms();for(let lt=0;lt<Rn;lt++)ga.setValue(Q,"_gl_DrawID",lt),Dt.render(ln[lt]/Ut,Ze[lt])}else if(le.isInstancedMesh)Dt.renderInstances(Ve,an,le.count);else if(fe.isInstancedBufferGeometry){const ln=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ze=Math.min(fe.instanceCount,ln);Dt.renderInstances(Ve,an,Ze)}else Dt.render(Ve,an)};function Ur(w,Y,fe,se){W!==null&&w.isNodeMaterial&&W.setObject(se,w),bt===!0&&ge.setState(w,fe,!1),w.transparent===!0&&w.side===za&&w.forceSinglePass===!1?(w.side=ri,w.needsUpdate=!0,qa(w,Y,se),w.side=os,w.needsUpdate=!0,qa(w,Y,se),w.side=za):qa(w,Y,se)}this.compile=function(w,Y,fe=null){fe===null&&(fe=w),W!==null&&W.renderStart(w,Y,fe),L=he.get(fe),L.init(Y),T.push(L),fe.traverseVisible(function(le){le.isLight&&le.layers.test(Y.layers)&&(L.pushLight(le),le.castShadow&&L.pushShadow(le))}),w!==fe&&w.traverseVisible(function(le){le.isLight&&le.layers.test(Y.layers)&&(L.pushLight(le),le.castShadow&&L.pushShadow(le))}),L.setupLights(),W!==null&&W.updateLights(L.state.lightsArray),Bt=this.localClippingEnabled,bt=ge.init(this.clippingPlanes,Bt),bt===!0&&ge.setGlobalState(this.clippingPlanes,Y),W!==null&&Ne.render(L.state.shadowsArray,fe,Y);const se=new Set;return w.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ce=le.material;if(Ce)if(Array.isArray(Ce))for(let We=0;We<Ce.length;We++){const Ue=Ce[We];Ur(Ue,fe,Y,le),se.add(Ue)}else Ur(Ce,fe,Y,le),se.add(Ce)}),L=T.pop(),W!==null&&W.renderEnd(),se},this.compileAsync=function(w,Y,fe=null){const se=this.compile(w,Y,fe);return new Promise(le=>{function Ce(){if(se.forEach(function(We){const Be=it.get(We).currentProgram;(Be===void 0||Be.isReady())&&se.delete(We)}),se.size===0){le(w);return}setTimeout(Ce,10)}Vt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Oi=null;function ds(w){Oi&&Oi(w)}function Xa(){ma.stop()}function No(){ma.start()}const ma=new $y;ma.setAnimationLoop(ds),typeof self<"u"&&ma.setContext(self),this.setAnimationLoop=function(w){Oi=w,Ee.setAnimationLoop(w),w===null?ma.stop():ma.start()},Ee.addEventListener("sessionstart",Xa),Ee.addEventListener("sessionend",No),this.render=function(w,Y){if(Y!==void 0&&Y.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;W!==null&&W.renderStart(w,Y);const fe=Ee.enabled===!0&&Ee.isPresenting===!0,se=G!==null&&(ne===null||fe)&&G.begin(P,ne);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(Y),Y=Ee.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,Y,ne),L=he.get(w,T.length),L.init(Y),L.state.textureUnits=ot.getTextureUnits(),T.push(L),at.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Ft.setFromArrayCamera(Y):ut.setFromProjectionMatrix(at,Yi,Y.reversedDepth),Bt=this.localClippingEnabled,bt=ge.init(this.clippingPlanes,Bt),I=Ie.get(w,_.length),I.init(),_.push(I),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const We=P.xr.getDepthSensingMesh();We!==null&&hs(We,Y,-1/0,P.sortObjects)}hs(w,Y,0,P.sortObjects),I.finish(),W!==null&&W.updateLights(L.state.lightsArray),P.sortObjects===!0&&I.sort(Le,$e),Nn=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Nn&&Ye.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ge.beginShadows();const le=L.state.shadowsArray;if(Ne.render(le,w,Y),bt===!0&&ge.endShadows(),(se&&G.hasRenderPass())===!1){const We=I.opaque,Ue=I.transmissive;if(L.setupLights(),Y.isArrayCamera){const Be=Y.cameras;if(Ue.length>0)for(let je=0,nt=Be.length;je<nt;je++){const ht=Be[je];Wa(We,Ue,w,ht)}Nn&&Ye.render(w);for(let je=0,nt=Be.length;je<nt;je++){const ht=Be[je];ps(I,w,ht,ht.viewport)}}else Ue.length>0&&Wa(We,Ue,w,Y),Nn&&Ye.render(w),ps(I,w,Y)}ne!==null&&k===0&&(ot.updateMultisampleRenderTarget(ne),ot.updateRenderTargetMipmap(ne)),se&&G.end(P),w.isScene===!0&&w.onAfterRender(P,w,Y),Fe.resetDefaultState(),ie=-1,de=null,T.pop(),T.length>0?(L=T[T.length-1],ot.setTextureUnits(L.state.textureUnits),bt===!0&&ge.setGlobalState(P.clippingPlanes,L.state.camera)):L=null,_.pop(),_.length>0?I=_[_.length-1]:I=null,W!==null&&W.renderEnd()};function hs(w,Y,fe,se){if(w.visible===!1)return;if(w.layers.test(Y.layers)){if(w.isGroup)fe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Y);else if(w.isLight)L.pushLight(w),w.castShadow&&L.pushShadow(w);else if(w.isSprite){const We=Y.isArrayCamera?Ft:ut;if(!w.frustumCulled||w.intersectsFrustum(We)){se&&on.setFromMatrixPosition(w.matrixWorld).applyMatrix4(at);const Ue=be.update(w),Be=w.material;Be.visible&&I.push(w,Ue,Be,fe,on.z,null,Y)}}else if(w.isMesh||w.isLine||w.isPoints){const We=Y.isArrayCamera?Ft:ut;if(!w.frustumCulled||w.intersectsFrustum(We)){const Ue=be.update(w),Be=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),on.copy(w.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),on.copy(Ue.boundingSphere.center)),on.applyMatrix4(w.matrixWorld).applyMatrix4(at)),Array.isArray(Be)){const je=Ue.groups;for(let nt=0,ht=je.length;nt<ht;nt++){const Ve=je[nt],St=Be[Ve.materialIndex];St&&St.visible&&I.push(w,Ue,St,fe,on.z,Ve,Y)}}else Be.visible&&I.push(w,Ue,Be,fe,on.z,null,Y)}}}const Ce=w.children;for(let We=0,Ue=Ce.length;We<Ue;We++)hs(Ce[We],Y,fe,se)}function ps(w,Y,fe,se){const{opaque:le,transmissive:Ce,transparent:We}=w;L.setupLightsView(fe),bt===!0&&ge.setGlobalState(P.clippingPlanes,fe),se&&Oe.viewport(Ae.copy(se)),le.length>0&&ms(le,Y,fe),Ce.length>0&&ms(Ce,Y,fe),We.length>0&&ms(We,Y,fe),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function Wa(w,Y,fe,se){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[se.id]===void 0){const Ve=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[se.id]=new Zi(1,1,{generateMipmaps:!0,type:Ve?Ki:Si,minFilter:Mo,samples:Math.max(4,Zt.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}const Ce=L.state.transmissionRenderTarget[se.id],We=se.viewport||Ae;Ce.setSize(We.z*P.transmissionResolutionScale,We.w*P.transmissionResolutionScale);const Ue=P.getRenderTarget(),Be=P.getActiveCubeFace(),je=P.getActiveMipmapLevel();P.setRenderTarget(Ce),P.getClearColor(D),K=P.getClearAlpha(),K<1&&P.setClearColor(16777215,.5),P.clear(),Nn&&Ye.render(fe);const nt=P.toneMapping;P.toneMapping=Ga;const ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),L.setupLightsView(se),bt===!0&&ge.setGlobalState(P.clippingPlanes,se),ms(w,fe,se),ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let St=0,an=Y.length;St<an;St++){const kt=Y[St],{object:Dt,geometry:ln,material:Ze,group:Rn}=kt;if(Ze.side===za&&Dt.layers.test(se.layers)){const Ut=Ze.side;Ze.side=ri,Ze.needsUpdate=!0,Uo(Dt,fe,se,ln,Ze,Rn),Ze.side=Ut,Ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(ot.updateMultisampleRenderTarget(Ce),ot.updateRenderTargetMipmap(Ce))}P.setRenderTarget(Ue,Be,je),P.setClearColor(D,K),ht!==void 0&&(se.viewport=ht),P.toneMapping=nt}function ms(w,Y,fe){const se=Y.isScene===!0?Y.overrideMaterial:null;for(let le=0,Ce=w.length;le<Ce;le++){const We=w[le],{object:Ue,geometry:Be,group:je}=We;let nt=We.material;nt.allowOverride===!0&&se!==null&&(nt=se),Ue.layers.test(fe.layers)&&Uo(Ue,Y,fe,Be,nt,je)}}function Uo(w,Y,fe,se,le,Ce){W!==null&&le.isNodeMaterial&&W.setObject(w,le),w.onBeforeRender(P,Y,fe,se,le,Ce),w.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),le.onBeforeRender(P,Y,fe,se,w,Ce),le.transparent===!0&&le.side===za&&le.forceSinglePass===!1?(le.side=ri,le.needsUpdate=!0,P.renderBufferDirect(fe,Y,se,le,w,Ce),le.side=os,le.needsUpdate=!0,P.renderBufferDirect(fe,Y,se,le,w,Ce),le.side=za):P.renderBufferDirect(fe,Y,se,le,w,Ce),w.onAfterRender(P,Y,fe,se,le,Ce)}function Lo(w){let Y=0;for(const fe of w)fe.texture!==null&&Y++;return Y}function qa(w,Y,fe){Y.isScene!==!0&&(Y=dn);const se=it.get(w),le=L.state.lights,Ce=L.state.shadowsArray,We=le.state.version,Ue=Se.getParameters(w,le.state,Ce,Y,fe,L.state.lightProbeGridArray),Be=Se.getProgramCacheKey(Ue);let je=se.programs;se.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?Y.environment:null,se.fog=Y.fog;const nt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;se.envMap=z.get(w.envMap||se.environment,nt),se.envMapRotation=se.environment!==null&&w.envMap===null?Y.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",gt),je=new Map,se.programs=je,se.programVariants=new Map);let ht=je.get(Be);if(ht!==void 0){if(se.currentProgram===ht&&se.lightsStateVersion===We)return Po(w,Ue),ht}else Ue.uniforms=Se.getUniforms(w),W!==null&&w.isNodeMaterial&&W.build(w,fe,Ue),w.onBeforeCompile(Ue,P),ht=Se.acquireProgram(Ue,Be),je.set(Be,ht),se.uniforms=Ue.uniforms;const Ve=se.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ve.clippingPlanes=ge.uniform),Po(w,Ue),se.needsLights=Mn(w),se.lightsStateVersion=We,se.needsLights&&(Ve.ambientLightColor.value=le.state.ambient,Ve.sunLights.value=le.state.sun,Ve.sunLightShadows.value=le.state.sunShadow,Ve.directionalLights.value=le.state.directional,Ve.directionalLightShadows.value=le.state.directionalShadow,Ve.spotLights.value=le.state.spot,Ve.spotLightShadows.value=le.state.spotShadow,Ve.rectAreaLights.value=le.state.rectArea,Ve.ltc_1.value=le.state.rectAreaLTC1,Ve.ltc_2.value=le.state.rectAreaLTC2,Ve.pointLights.value=le.state.point,Ve.pointLightShadows.value=le.state.pointShadow,Ve.hemisphereLights.value=le.state.hemi,Ve.sunShadowMatrix.value=le.state.sunShadowMatrix,Ve.sunShadowCascade.value=le.state.sunShadowCascade,Ve.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ve.spotLightMatrix.value=le.state.spotLightMatrix,Ve.spotLightMap.value=le.state.spotLightMap,Ve.pointShadowMatrix.value=le.state.pointShadowMatrix),se.numLightProbeGrids=Lo(L.state.lightProbeGridArray),se.currentProgram=ht,se.uniformsList=null,ht}function Oo(w,Y,fe,se,le){const Ce=it.get(w),We=Ce.currentProgram.id+","+se+","+le;let Ue=Ce.programVariants.get(We);return Ue===void 0?(Ue=qa(w,Y,fe),Ce.programVariants.set(We,Ue)):(Ce.currentProgram=Ue,Ce.uniformsList=null,Ce.outputColorSpace=se,Ce.toneMapping=le),Ue}function gs(w){if(w.uniformsList===null){const Y=w.currentProgram.getUniforms();w.uniformsList=Yc.seqWithValue(Y.seq,w.uniforms)}return w.uniformsList}function Po(w,Y){const fe=it.get(w);fe.outputColorSpace=Y.outputColorSpace,fe.batching=Y.batching,fe.batchingColor=Y.batchingColor,fe.instancing=Y.instancing,fe.instancingColor=Y.instancingColor,fe.instancingMorph=Y.instancingMorph,fe.skinning=Y.skinning,fe.morphTargets=Y.morphTargets,fe.morphNormals=Y.morphNormals,fe.morphColors=Y.morphColors,fe.morphTargetsCount=Y.morphTargetsCount,fe.numClippingPlanes=Y.numClippingPlanes,fe.numIntersection=Y.numClipIntersection,fe.vertexAlphas=Y.vertexAlphas,fe.vertexTangents=Y.vertexTangents,fe.toneMapping=Y.toneMapping}function Xl(w,Y,fe,se,le){Y.isScene!==!0&&(Y=dn),ot.resetTextureUnits();const Ce=Y.fog,We=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?Y.environment:null,Ue=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Nt.workingColorSpace,Be=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,je=z.get(se.envMap||We,Be),nt=se.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ht=!!fe.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ve=!!fe.morphAttributes.position,St=!!fe.morphAttributes.normal,an=!!fe.morphAttributes.color;let kt=Ga;se.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(kt=P.toneMapping);const Dt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,ln=Dt!==void 0?Dt.length:0,Ze=it.get(se),Rn=L.state.lights;if(bt===!0&&(Bt===!0||w!==de)){const Jt=w===de&&se.id===ie;ge.setState(se,w,Jt)}let Ut=!1,ga=!1;se.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==Rn.state.version||le.isBatchedMesh&&Ze.batching===!1||!le.isBatchedMesh&&Ze.batching===!0||le.isBatchedMesh&&Ze.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Ze.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Ze.instancing===!1||!le.isInstancedMesh&&Ze.instancing===!0||le.isSkinnedMesh&&Ze.skinning===!1||!le.isSkinnedMesh&&Ze.skinning===!0||le.isInstancedMesh&&Ze.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ze.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ze.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ze.instancingMorph===!1&&le.morphTexture!==null||Ze.envMap!==je||se.fog===!0&&Ze.fog!==Ce||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==nt||Ze.vertexTangents!==ht||Ze.morphTargets!==Ve||Ze.morphNormals!==St||Ze.morphColors!==an||Ze.morphTargetsCount!==ln||Ze.numLightProbeGrids!==Lo(L.state.lightProbeGridArray)?Ut=!0:(Ze.outputColorSpace!==Ue||Ze.toneMapping!==kt)&&(ga=!0):(Ut=!0,Ze.__version=se.version);let lt=Ze.currentProgram;(Ut===!0||ga===!0)&&(lt=ga===!0?Oo(se,Y,le,Ue,kt):qa(se,Y,le),W&&se.isNodeMaterial&&W.onUpdateProgram(se,lt,Ze));let Lr=!1,oi=!1,Mi=!1;const pt=lt.getUniforms(),Pt=Ze.uniforms;if(Oe.useProgram(lt.program)&&(Lr=!0,oi=!0,Mi=!0),se.id!==ie&&(ie=se.id,oi=!0),Lr||de!==w){Oe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(Q,"projectionMatrix",w.projectionMatrix),pt.setValue(Q,"viewMatrix",w.matrixWorldInverse);const un=pt.map.cameraPosition;un!==void 0&&un.setValue(Q,fn.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&pt.setValue(Q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&pt.setValue(Q,"isOrthographic",w.isOrthographicCamera===!0),de!==w&&(de=w,oi=!0,Mi=!0)}if(Ze.needsLights&&(Rn.state.sunShadowMap.length>0&&pt.setValue(Q,"sunShadowMap",Rn.state.sunShadowMap,ot),Rn.state.directionalShadowMap.length>0&&pt.setValue(Q,"directionalShadowMap",Rn.state.directionalShadowMap,ot),Rn.state.spotShadowMap.length>0&&pt.setValue(Q,"spotShadowMap",Rn.state.spotShadowMap,ot),Rn.state.pointShadowMap.length>0&&pt.setValue(Q,"pointShadowMap",Rn.state.pointShadowMap,ot)),le.isSkinnedMesh){pt.setOptional(Q,le,"bindMatrix"),pt.setOptional(Q,le,"bindMatrixInverse");const Jt=le.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),pt.setValue(Q,"boneTexture",Jt.boneTexture,ot))}le.isBatchedMesh&&(pt.setOptional(Q,le,"batchingTexture"),pt.setValue(Q,"batchingTexture",le._matricesTexture,ot),pt.setOptional(Q,le,"batchingIdTexture"),pt.setValue(Q,"batchingIdTexture",le._indirectTexture,ot),pt.setOptional(Q,le,"batchingColorTexture"),le._colorsTexture!==null&&pt.setValue(Q,"batchingColorTexture",le._colorsTexture,ot));const jn=fe.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&H.update(le,fe,lt),(oi||Ze.receiveShadow!==le.receiveShadow)&&(Ze.receiveShadow=le.receiveShadow,pt.setValue(Q,"receiveShadow",le.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&Y.environment!==null&&(Pt.envMapIntensity.value=Y.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=MC()),oi){if(pt.setValue(Q,"toneMappingExposure",P.toneMappingExposure),Ze.needsLights&&Pi(Pt,Mi),Ce&&se.fog===!0&&De.refreshFogUniforms(Pt,Ce),De.refreshMaterialUniforms(Pt,se,ve,ye,L.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){const Jt=C;let un=0;for(const li of L.state.lightProbeGridArray)li.texture!==null&&(Jt.textures[un]=li.texture,Jt.min[un]=li.boundingBox.min,Jt.max[un]=li.boundingBox.max,Jt.resolution[un]=li.resolution,Jt.intensity[un]=li.intensity,un++);for(const li in Jt)Jt[li].length=un;Pt.probesSH.value=Jt.textures,Pt.probesMin.value=Jt.min,Pt.probesMax.value=Jt.max,Pt.probesResolution.value=Jt.resolution,Pt.probesIntensity.value=Jt.intensity}Yc.upload(Q,gs(Ze),Pt,ot)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Yc.upload(Q,gs(Ze),Pt,ot),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&pt.setValue(Q,"center",le.center),pt.setValue(Q,"modelViewMatrix",le.modelViewMatrix),pt.setValue(Q,"normalMatrix",le.normalMatrix),pt.setValue(Q,"modelMatrix",le.matrixWorld),se.uniformsGroups!==void 0){const Jt=se.uniformsGroups;for(let un=0,li=Jt.length;un<li;un++){const Wl=Jt[un];ze.update(Wl,lt),ze.bind(Wl,lt)}}return lt}function Pi(w,Y){w.ambientLightColor.needsUpdate=Y,w.sunLights.needsUpdate=Y,w.sunLightShadows.needsUpdate=Y,w.directionalLights.needsUpdate=Y,w.directionalLightShadows.needsUpdate=Y,w.pointLights.needsUpdate=Y,w.pointLightShadows.needsUpdate=Y,w.spotLights.needsUpdate=Y,w.spotLightShadows.needsUpdate=Y,w.rectAreaLights.needsUpdate=Y,w.hemisphereLights.needsUpdate=Y}function Mn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(w,Y,fe){const se=it.get(w);se.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=Y,it.get(w.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:fe,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,Y){const fe=it.get(w);fe.__webglFramebuffer=Y,fe.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(w,Y=0,fe=0){ne=w,X=Y,k=fe;let se=null,le=!1,Ce=!1;if(w){const Ue=it.get(w);if(Ue.__useDefaultFramebuffer!==void 0){Oe.bindFramebuffer(Q.FRAMEBUFFER,Ue.__webglFramebuffer),Ae.copy(w.viewport),Pe.copy(w.scissor),Ge=w.scissorTest,Oe.viewport(Ae),Oe.scissor(Pe),Oe.setScissorTest(Ge),ie=-1;return}else if(Ue.__webglFramebuffer===void 0)ot.setupRenderTarget(w);else if(Ue.__hasExternalTextures)ot.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const nt=w.depthTexture;if(Ue.__boundDepthTexture!==nt){if(nt!==null&&it.has(nt)&&(w.width!==nt.image.width||w.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(w)}}const Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ce=!0);const je=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?se=je[Y][fe]:se=je[Y],le=!0):w.samples>0&&ot.useMultisampledRTT(w)===!1?se=it.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?se=je[fe]:se=je,Ae.copy(w.viewport),Pe.copy(w.scissor),Ge=w.scissorTest}else Ae.copy(Me).multiplyScalar(ve).round(),Pe.copy(we).multiplyScalar(ve).round(),Ge=mt;if(fe!==0&&(se=V),Oe.bindFramebuffer(Q.FRAMEBUFFER,se)&&Oe.drawBuffers(w,se),Oe.viewport(Ae),Oe.scissor(Pe),Oe.setScissorTest(Ge),le){const Ue=it.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,fe)}else if(Ce){const Ue=Y;for(let Be=0;Be<w.textures.length;Be++){const je=it.get(w.textures[Be]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Be,je.__webglTexture,fe,Ue)}}else if(w!==null&&fe!==0){const Ue=it.get(w.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ue.__webglTexture,fe)}ie=-1};function Ln(w){const Y=it.get(w);return(Y.__readFormat!==w.format||Y.__readType!==w.type)&&(Y.__readFormat=w.format,Y.__readType=w.type,Y.__formatReadable=Zt.textureFormatReadable(w.format),Y.__typeReadable=Zt.textureTypeReadable(w.type)),Y}this.readRenderTargetPixels=function(w,Y,fe,se,le,Ce,We,Ue=0){if(!(w&&w.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be){const je=Oe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);try{const nt=w.textures[Ue],ht=nt.format,Ve=nt.type;w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const St=Ln(nt);if(St.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=w.width-se&&fe>=0&&fe<=w.height-le&&Q.readPixels(Y,fe,se,le,Re.convert(ht),Re.convert(Ve),Ce)}finally{Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,Y,fe,se,le,Ce,We,Ue=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be)if(Y>=0&&Y<=w.width-se&&fe>=0&&fe<=w.height-le){const je=Oe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);const nt=w.textures[Ue],ht=nt.format,Ve=nt.type;w.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const St=Ln(nt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const an=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,an),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ce.byteLength,Q.STREAM_READ),Q.readPixels(Y,fe,se,le,Re.convert(ht),Re.convert(Ve),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,je);const kt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await zT(Q,kt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,an),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ce),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(an),Q.deleteSync(kt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,Y=null,fe=0){const se=Math.pow(2,-fe),le=Math.floor(w.image.width*se),Ce=Math.floor(w.image.height*se),We=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;ot.setTexture2D(w,0),Oe.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,fe,0,0,We,Ue,le,Ce),Oe.unbindTexture()},this.copyTextureToTexture=function(w,Y,fe=null,se=null,le=0,Ce=0){let We,Ue,Be,je,nt,ht,Ve,St,an;const kt=w.isCompressedTexture?w.mipmaps[Ce]:w.image;if(fe!==null)We=fe.max.x-fe.min.x,Ue=fe.max.y-fe.min.y,Be=fe.isBox3?fe.max.z-fe.min.z:1,je=fe.min.x,nt=fe.min.y,ht=fe.isBox3?fe.min.z:0;else{const pt=Math.pow(2,-le);We=Math.floor(w.width*pt),Ue=Math.floor(w.height*pt),w.isDataArrayTexture?Be=kt.depth:w.isData3DTexture?Be=Math.floor(kt.depth*pt):Be=1,je=0,nt=0,ht=0}se!==null?(Ve=se.x,St=se.y,an=se.z):(Ve=0,St=0,an=0);const Dt=Re.convert(Y.format),ln=Re.convert(Y.type);let Ze;Y.isData3DTexture?(ot.setTexture3D(Y,0),Ze=Q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ot.setTexture2DArray(Y,0),Ze=Q.TEXTURE_2D_ARRAY):(ot.setTexture2D(Y,0),Ze=Q.TEXTURE_2D),Oe.activeTexture(Q.TEXTURE0),Oe.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Oe.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Oe.pixelStorei(Q.UNPACK_ALIGNMENT,Y.unpackAlignment);const Rn=Oe.getParameter(Q.UNPACK_ROW_LENGTH),Ut=Oe.getParameter(Q.UNPACK_IMAGE_HEIGHT),ga=Oe.getParameter(Q.UNPACK_SKIP_PIXELS),lt=Oe.getParameter(Q.UNPACK_SKIP_ROWS),Lr=Oe.getParameter(Q.UNPACK_SKIP_IMAGES);Oe.pixelStorei(Q.UNPACK_ROW_LENGTH,kt.width),Oe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,kt.height),Oe.pixelStorei(Q.UNPACK_SKIP_PIXELS,je),Oe.pixelStorei(Q.UNPACK_SKIP_ROWS,nt),Oe.pixelStorei(Q.UNPACK_SKIP_IMAGES,ht);const oi=w.isDataArrayTexture||w.isData3DTexture,Mi=Y.isDataArrayTexture||Y.isData3DTexture;if(w.isDepthTexture){const pt=it.get(w),Pt=it.get(Y),jn=it.get(pt.__renderTarget),Jt=it.get(Pt.__renderTarget);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,jn.__webglFramebuffer),Oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let un=0;un<Be;un++)oi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,it.get(w).__webglTexture,le,ht+un),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,it.get(Y).__webglTexture,Ce,an+un)),Q.blitFramebuffer(je,nt,je+We,nt+Ue,Ve,St,Ve+We,St+Ue,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(le!==0||w.isRenderTargetTexture||it.has(w)){const pt=it.get(w),Pt=it.get(Y);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,j),Oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,ee);for(let jn=0;jn<Be;jn++)oi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,pt.__webglTexture,le,ht+jn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,pt.__webglTexture,le),Mi?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Pt.__webglTexture,Ce,an+jn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Pt.__webglTexture,Ce),le!==0?Q.blitFramebuffer(je,nt,je+We,nt+Ue,Ve,St,Ve+We,St+Ue,Q.COLOR_BUFFER_BIT,Q.NEAREST):Mi?Q.copyTexSubImage3D(Ze,Ce,Ve,St,an+jn,je,nt,We,Ue):Q.copyTexSubImage2D(Ze,Ce,Ve,St,je,nt,We,Ue);Oe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Mi?w.isDataTexture||w.isData3DTexture?Q.texSubImage3D(Ze,Ce,Ve,St,an,We,Ue,Be,Dt,ln,kt.data):Y.isCompressedArrayTexture?Q.compressedTexSubImage3D(Ze,Ce,Ve,St,an,kt.width,kt.height,Be,Dt,kt.data):Q.texSubImage3D(Ze,Ce,Ve,St,an,We,Ue,Be,Dt,ln,kt):w.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ce,Ve,St,We,Ue,Dt,ln,kt.data):w.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ce,Ve,St,kt.width,kt.height,Dt,kt.data):Q.texSubImage2D(Q.TEXTURE_2D,Ce,Ve,St,We,Ue,Dt,ln,kt);Oe.pixelStorei(Q.UNPACK_ROW_LENGTH,Rn),Oe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ut),Oe.pixelStorei(Q.UNPACK_SKIP_PIXELS,ga),Oe.pixelStorei(Q.UNPACK_SKIP_ROWS,lt),Oe.pixelStorei(Q.UNPACK_SKIP_IMAGES,Lr),Ce===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Q.generateMipmap(Ze),Oe.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ot.setTextureCube(w,0):w.isData3DTexture?ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ot.setTexture2DArray(w,0):ot.setTexture2D(w,0),Oe.unbindTexture()},this.resetState=function(){X=0,k=0,ne=null,Oe.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(t),i.unpackColorSpace=Nt._getUnpackColorSpace()}}class uf extends Qi{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const r=this,l=i.color!==void 0?new Mt(i.color):new Mt(8355711),c=i.textureWidth||512,d=i.textureHeight||512,p=i.clipBias||0,h=i.shader||uf.ReflectorShader,m=i.multisample!==void 0?i.multisample:4,g=new Ia,v=new ue,S=new ue,M=new ue,b=new Gt,U=new ue(0,0,-1),y=new $t,E=new ue,O=new ue,F=new $t,C=new Gt,I=new Zi(c,d,{samples:m,type:Ki}),L=new Nr({name:h.name!==void 0?h.name:"unspecified",uniforms:Ky.clone(h.uniforms),fragmentShader:h.fragmentShader,vertexShader:h.vertexShader});L.uniforms.tDiffuse.value=I.texture,L.uniforms.color.value=l,L.uniforms.textureMatrix.value=C,this.material=L,this.onBeforeRender=function(_,T,G){const P=this.getReflectionCamera(G);if(S.setFromMatrixPosition(r.matrixWorld),M.setFromMatrixPosition(G.matrixWorld),b.extractRotation(r.matrixWorld),v.set(0,0,1),v.applyMatrix4(b),E.subVectors(S,M),E.dot(v)>0===!0&&this.forceUpdate===!1)return;E.reflect(v).negate(),E.add(S),b.extractRotation(G.matrixWorld),U.set(0,0,-1),U.applyMatrix4(b),U.add(M),O.subVectors(S,U),O.reflect(v).negate(),O.add(S),P.position.copy(E),P.up.set(0,1,0),P.up.applyMatrix4(b),P.up.reflect(v),P.lookAt(O),P.far=G.far,P.updateMatrixWorld(),P.projectionMatrix.copy(G.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,C.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),C.multiply(P.projectionMatrix),C.multiply(P.matrixWorldInverse),C.multiply(r.matrixWorld),g.setFromNormalAndCoplanarPoint(v,S),g.applyMatrix4(P.matrixWorldInverse),y.set(g.normal.x,g.normal.y,g.normal.z,g.constant);const W=P.projectionMatrix;P.isOrthographicCamera?(F.x=(Math.sign(y.x)+W.elements[8])/W.elements[0],F.y=(Math.sign(y.y)+W.elements[9])/W.elements[5],F.z=-G.far,F.w=1):(F.x=(Math.sign(y.x)+W.elements[8])/W.elements[0],F.y=(Math.sign(y.y)+W.elements[9])/W.elements[5],F.z=-1,F.w=(1+W.elements[10])/W.elements[14]),y.multiplyScalar(2/y.dot(F)),W.elements[2]=y.x,W.elements[6]=y.y,P.isOrthographicCamera?(W.elements[10]=y.z-p,W.elements[14]=y.w-1):(W.elements[10]=y.z+1-p,W.elements[14]=y.w),r.visible=!1;const V=_.getRenderTarget(),j=_.xr.enabled,ee=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(I),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(T,P),_.xr.enabled=j,_.shadowMap.autoUpdate=ee,_.setRenderTarget(V);const X=G.viewport;X!==void 0&&_.state.viewport(X),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return I},this.dispose=()=>{super.dispose(),I.dispose(),r.material.dispose()},this.getReflectionCamera=function(_){let T=this._reflectionCameras.get(_);return T===void 0&&(T=_.clone(),this._reflectionCameras.set(_,T)),T}}}uf.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function bC(){let o=74;const t=()=>(o=o*16807%2147483647)/2147483647,i=["#bb6b88","#915783","#684777","#493769","#30294f","#1b1936"];return N.createElement("svg",{"aria-hidden":"true",className:"absolute inset-0 h-full w-full",viewBox:"0 0 1500 900",preserveAspectRatio:"none"},Array.from({length:145},(r,l)=>N.createElement("circle",{key:l,cx:t()*1500,cy:t()*460,r:t()*1.35,fill:"white",opacity:t()*.72})),N.createElement("defs",null,N.createElement("path",{id:"fir",d:"M0 0L-7 22L-3 21L-12 40L-6 37L-17 59L-9 56L-22 80L22 80L9 56L17 59L6 37L12 40L3 21L7 22Z"})),i.map((r,l)=>{let c="M0 920",d=[],p=0;for(let h=0;h<=1500;h+=3){p=p*.91+t()*7-3.5;const m=Math.abs(h-750)/750,g=562+l*55-(208-l*11)*m+Math.sin(h*.012+l*3)*37+Math.cos(h*.026+l)*14+p;if(c+=" L"+h+" "+Math.round(g),l>=3){let v=(.08+t()**3*.76)*(l-2)*(.17+m**3);d.push(N.createElement("use",{key:h,href:"#fir",transform:"translate("+h+" "+(g+8-v*80)+") scale("+v+")"}))}}return N.createElement("g",{key:l,fill:r},N.createElement("path",{d:c+"V930Z"}),d)}))}const TC=N.memo(bC);function AC({motion:o,theme:t}){const i=rt.useRef(),[r,l]=rt.useState(!1),c=rt.useRef(o);return c.current=o,rt.useEffect(()=>{let d;try{d=new EC({antialias:!0,alpha:!1})}catch{l(!0);return}const p=i.current,h=new tA,m=new qi(54,1,.1,450);p.appendChild(d.domElement);let g=17;const v=()=>(g=g*16807%2147483647)/2147483647;function S(Ge,D,K,pe,ye){const ve=new Qi(Ge,D);return ve.position.set(K,pe,ye),h.add(ve),ve}const M=document.createElement("canvas");M.width=4096,M.height=1536;const b=M.getContext("2d"),U=b.createLinearGradient(0,0,0,1230);[["#0c1138","#25235c","#5c4181","#c97599","#ffba85"],["#34183e","#8a3657","#ed7856","#ffad66","#fff5aa"],["#030f27","#063964","#1886a0","#72c5d0","#d4effa"]][t].forEach((Ge,D)=>U.addColorStop(D/4,Ge)),b.fillStyle=U,b.fillRect(0,0,4096,1536);for(let Ge=0;Ge<2500;Ge++)b.fillStyle="rgba(255,255,255,"+v()*.8+")",b.beginPath(),b.arc(v()*4096,v()*950,v()*1.65,0,7),b.fill();const y=b.createRadialGradient(2730,573,60,2730,573,430);y.addColorStop(0,"#ffc4a999"),y.addColorStop(1,"#fcaaff00"),b.fillStyle=y,b.fillRect(0,0,4096,1536),b.fillStyle="#fff2d9",b.beginPath(),b.arc(2730,573,67,0,7),b.fill();const E=new pA(M);E.colorSpace=_i,S(new rs(420,157.5),new Vy({map:E,fog:!1}),0,44,-124),h.fog=new Nm([13927069,16429687,9491425][t],.011),h.add(new yA(16768255,6443137,1.6));const O=new bA(16759958,2.2);O.position.set(6,4,-3),h.add(O);const F=new Om(1,1,7),C=new fA(F,new HS({flatShading:!0}),5500);let I=0;function L(Ge,D,K,pe){for(let ye=0;ye<3;ye++){const ve=pe*(.21-.042*ye);C.setMatrixAt(I++,new Gt().makeScale(ve,pe*.65,ve).setPosition(Ge,D+pe*(.28+.23*ye),K))}}(t===1?[11885625,11355180,10239787,7614515,4792626,3217452]:t===2?[15399679,10410751,5146538,2839926,865621,398636]:[6441089,4798311,3155794,2104642,1119538,856362]).forEach((Ge,D)=>{const K=[-83,-61,-43,-27,-14,0][D],pe=18-K,ye=new rs(pe*3,pe*.36,120,12);ye.rotateX(-Math.PI/2);const ve=ye.attributes.position;for(let Le=0;Le<ve.count;Le++){let $e=ve.getX(Le),Me=ve.getZ(Le),we=$e/pe,mt=.065+Math.abs(we)*.28+.044*Math.sin(we*19+D*4)+.025*Math.sin(we*38+D)+v()*.038;t===1&&(mt=.12+Math.abs(we)*.13+.085*Math.sin(we*9+D*1.8)),t===2&&(mt+=Math.abs(Math.sin(we*18+D))*.13),D>1&&(mt=Math.min(mt,(Math.abs(we)-(.1+D*.091))*.87+.035*Math.sin(we*16)));const ut=pe*(mt-Math.abs(Me/pe)*1.83)-.25;if(ve.setY(Le,ut),t!==1&&D>=2&&ut>-.3&&Math.abs(we)<1.27&&v()<.62&&I<5496){const Ft=I;L($e,ut-.45,K+Me,(.045+v()**3*.18)*pe*(D-1)/4+.5);for(let bt=Ft;bt<I;bt++)C.setColorAt(bt,new Mt(Ge).multiplyScalar(.54+v()*.27))}}ye.computeVertexNormals(),S(ye,new HS({color:Ge,flatShading:!0}),0,0,K)}),C.count=I,h.add(C);const T=new uf(new rs(350,300),{textureWidth:1024,textureHeight:512,color:[9210030,14648928,6666196][t]});T.rotation.x=-Math.PI/2,h.add(T);const G=T.material;G.uniforms.clock={value:0},G.fragmentShader=`uniform float clock;
`+G.fragmentShader.replace("texture2DProj( tDiffuse, vUv )","texture2D( tDiffuse, vUv.xy/vUv.w + vec2(0.,.003*sin(vUv.y*175.+clock)+.002*sin(vUv.x*8.+vUv.y*91.-clock*1.5)) )");const P=new pa,Z=[];for(let Ge=0;Ge<160;Ge++)Z.push(v()*46-23,v()*9,v()*22-12);P.setAttribute("position",new yi(Z,3));const W=new hA(P,new Xy({size:.066,color:16768929,transparent:!0,opacity:.82}));h.add(W);let V,j=-100,ee=0,X=!0,k=0,ne=0;function ie(){let Ge=p.clientWidth,D=p.clientHeight;m.aspect=Ge/D,m.updateProjectionMatrix(),d.setPixelRatio(Math.min(1.5,devicePixelRatio)),d.setSize(Ge,D),X=!0}function de(Ge){k=(Ge.clientX/innerWidth-.5)*1.6}const Ae=new ResizeObserver(ie);Ae.observe(p),ie();function Pe(Ge){V=requestAnimationFrame(Pe),!(!X&&(!c.current||Ge-j<40))&&(ee+=Math.min(.07,(Ge-j)/1e3),j=Ge,X=!1,ne+=(k-ne)*.035,m.position.set(ne+Math.sin(ee*.23)*.85,4.2+Math.sin(ee*.34)*.24,18+Math.sin(ee*.18)*.62),m.lookAt(0,8,-42),W.rotation.y=ee*.033,W.position.y=Math.sin(ee*.6)*.55,G.uniforms.clock.value=ee,d.render(h,m))}return Pe(0),window.addEventListener("pointermove",de),()=>{Ae.disconnect(),cancelAnimationFrame(V),window.removeEventListener("pointermove",de),h.traverse(Ge=>{var D,K;(D=Ge.geometry)==null||D.dispose(),(K=Ge.material)==null||K.dispose()}),T.dispose(),C.dispose(),E.dispose(),d.dispose(),d.domElement.remove()}},[]),r?N.createElement("div",{className:"absolute inset-0",style:{filter:["none","hue-rotate(62deg)","hue-rotate(-70deg)"][t]}},N.createElement(TC,null)):N.createElement("div",{className:"absolute inset-0",ref:i})}const RC=N.memo(AC),vo=["Focus","Short break","Long break"],fM="focusflow-v1",hx=o=>new Date(o).toDateString(),px={times:[25,5,15],mode:0,left:1500,end:0,task:"",count:0,sound:!0,log:[],goal:4};function wC(){try{return JSON.parse(localStorage.getItem(fM))||px}catch{return px}}let br;function mp(){try{br??(br=new AudioContext),br.resume()}catch{}}function gp(){if(!br)return;const o=br.createOscillator(),t=br.createGain();o.frequency.value=660,t.gain.value=.14,t.gain.exponentialRampToValueAtTime(1e-4,br.currentTime+1.6),o.connect(t).connect(br.destination),o.start(),o.stop(br.currentTime+1.6)}function CC(){const[o]=rt.useState(()=>{const _=document.createElement("div");return _.style.display="contents",_}),[t,i]=rt.useState(()=>innerWidth>=720);rt.useEffect(()=>{const _=()=>i(innerWidth>=720);return addEventListener("resize",_),()=>removeEventListener("resize",_)},[]);const[r,l]=rt.useState(wC),[c,d]=rt.useState(Date.now),[p,h]=rt.useState(""),[m,g]=rt.useState(""),[v,S]=rt.useState(!1),M=r.end?Math.max(0,Math.ceil((r.end-c)/1e3)):r.left,b=[Math.floor(M/60),M%60].map(_=>String(_).padStart(2,"0")).join(":");N.useLayoutEffect(()=>{document.getElementById(t?"dockPlayer":"smallPlayer").appendChild(o)},[t]);const U=r.log.filter(_=>hx(_.at)===hx(c)),y=_=>l(T=>({...T,..._}));function E(_,T={}){y({mode:_,end:0,left:r.times[_]*60,...T}),g("")}function O(){r.sound&&mp();const _=Date.now();d(_),g(""),r.end?r.end>_&&y({end:0,left:Math.ceil((r.end-_)/1e3)}):y({end:_+r.left*1e3})}rt.useEffect(()=>{try{localStorage.setItem(fM,JSON.stringify(r)),S(!1)}catch{S(!0)}},[r]),rt.useEffect(()=>{const _=setInterval(()=>d(Date.now()),300);return()=>clearInterval(_)},[]),rt.useEffect(()=>{var _,T,G,P;if(document.title=b+" · "+vo[r.mode]+" | FocusFlow",r.end&&M===0){const Z=r.count+1,W=Z%(r.cycle||4)?1:2,V=Date.now();d(V);const j=ee=>r.auto?V+r.times[ee]*6e4:0;if(r.notify&&((T=(_=window.chrome)==null?void 0:_.webview)==null||T.postMessage(r.mode?"breakDone":"focusDone")),r.mode===0?E(W,{end:j(W),count:Z,log:[{at:r.end,min:r.times[0],task:r.task,subject:((G=r.subject)==null?void 0:G.trim())||"General",id:r.taskId},...r.log]}):E(0,{end:j(0)}),g(r.auto?r.mode?"Focus started.":"Break started.":r.mode?"Break complete. Ready to focus?":"Session complete. Take a break."),r.sound&&gp(),r.notify&&!((P=window.chrome)!=null&&P.webview))try{new Notification("FocusFlow",{body:r.mode?"Break finished":"Focus complete. Time for a break."})}catch{}}},[M,r.end,r.mode]),rt.useEffect(()=>{function _(T){T.key==="Escape"&&h(""),T.code==="Space"&&!p&&T.target===document.body&&(T.preventDefault(),O())}return window.addEventListener("keydown",_),()=>window.removeEventListener("keydown",_)});function F(_,T,G){return N.createElement("button",{type:"button","aria-label":T,title:T,onClick:G,className:"round"},N.createElement(_,{size:20}))}rt.useEffect(()=>{var G;const _=(G=window.chrome)==null?void 0:G.webview;if(!_)return;const T=P=>{P.data==="toggle"&&O(),P.data==="reset"&&E(r.mode),P.data==="compact"&&document.body.classList.toggle("mini")};return _.addEventListener("message",T),()=>_.removeEventListener("message",T)});const C=M/Math.max(3600,r.times[r.mode]*60),I=2*Math.PI*C;function L(_){if(r.end&&!confirm("Stop the current timer and change duration?"))return;const T=[...r.times];T[r.mode]=_,y({times:T,left:_*60,end:0}),g("")}return N.createElement("main",{className:r.dark?"night":"","data-tone":r.accent||0},r.landscape&&N.createElement(RC,{key:r.theme||0,theme:r.theme||0,motion:r.motion??!0}),N.createElement("div",{className:"layout"},t?N.createElement(Bb,{s:r,patch:y,open:h,now:c,today:U,select:E,labels:vo,preset:L,remaining:M,time:b,toggle:O,msg:m,offline:v,chimeToggle:()=>{mp(),r.sound||gp(),y({sound:!r.sound})}}):N.createElement("article",null,N.createElement("header",null,N.createElement("h1",null,"Timer"),N.createElement("div",{className:"flex gap-3"},F($x,"Reset",()=>E(r.mode)),F(ty,"Settings",()=>h("Settings")))),N.createElement("div",{className:"dial"},N.createElement("svg",{viewBox:"0 0 260 260"},Array.from({length:60},(_,T)=>N.createElement("line",{key:T,transform:"rotate("+6*T+" 130 130)",x1:"130",x2:"130",y1:"46",y2:T%5?51:55,stroke:T%5?"#8598b0":"#31425b",strokeWidth:T%5?1.7:2.4,strokeLinecap:"round"})),N.createElement("circle",{cx:"130",cy:"130",r:"100",stroke:"#ff8c32",strokeWidth:"11",strokeLinecap:"round",transform:"rotate(-90 130 130)",fill:"none",pathLength:"1",strokeDasharray:Math.min(1,C)+" 1"}),N.createElement("g",{transform:"translate("+(130+100*Math.sin(I))+" "+(130-100*Math.cos(I))+")",style:{filter:"drop-shadow(2px 4px 4px #8296ae88)"}},N.createElement("circle",{r:"13",fill:"#e9eff7"}),N.createElement("circle",{r:"5",fill:"#ff892a"})),[[130,68,"00"],[193,134,"15"],[130,198,"30"],[67,134,"45"]].map(([_,T,G])=>N.createElement("text",{key:G,x:_,y:T,textAnchor:"middle",fill:"#7387a4",fontSize:"11"},G))),N.createElement("div",{className:"read"},N.createElement("b",{role:"timer",style:{fontSize:b.length>5?"11cqw":void 0}},b),N.createElement("small",null,"minutes"))),N.createElement("div",{className:"mode"},N.createElement("select",{"aria-label":"Timer mode",value:r.mode,onChange:_=>{(!r.end||confirm("Reset and switch mode?"))&&E(+_.target.value)}},vo.map((_,T)=>N.createElement("option",{key:_,value:T},_))),N.createElement("span",null,r.end?"Ends at ":M===r.times[r.mode]*60?"Until ":"Paused",r.end||M===r.times[r.mode]*60?new Date(r.end||c+M*1e3).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",hour12:!1}):"")),N.createElement("div",{className:"presets"},[5,15,25,45].map(_=>N.createElement("button",{key:_,"aria-pressed":r.times[r.mode]===_,onClick:()=>L(_)},_,N.createElement("small",null,"min")))),N.createElement("div",{className:"sound"},N.createElement("button",{onClick:()=>h("Audio")},N.createElement("b",null,"Soft chime"),N.createElement("small",null,r.sound?"Sound when time is up":"Timer sound off")),F(r.sound?Rx:Tx,"Toggle chime",()=>{mp(),r.sound||gp(),y({sound:!r.sound})})),N.createElement("button",{className:"start w-full",onClick:O},r.end?"Pause":M<r.times[r.mode]*60?"Resume":"Start"),(v||m||r.task)&&N.createElement("p",{className:"notice",role:"status"},v?"Storage unavailable":m||r.task),N.createElement("nav",null,[[Vx,"Tasks"],[Dx,"Dashboard"],[ly,"Timer"],[Ep,"Study hub"],[nS,"Audio"]].map(([_,T])=>N.createElement("button",{title:T,"aria-label":T,"aria-pressed":(p||"Timer")===T,key:T,onClick:()=>h(T==="Timer"?"":T)},N.createElement(_,{size:23}))))),N.createElement("footer",{className:"desktop"},N.createElement("div",{id:"dockPlayer",style:{display:"contents"}}),db.createPortal(N.createElement(tT,null),o),N.createElement("button",{onClick:()=>h("Audio")},N.createElement(nS,{size:19}),"Ambient sounds"))),N.createElement("div",{style:{display:p?"contents":"none"}},N.createElement("dialog",{"data-panel":p,ref:_=>{_&&(p&&!_.open&&_.showModal(),!p&&_.open&&_.close())},onCancel:()=>h("")},N.createElement("div",{className:"flex justify-between items-center mb-5"},N.createElement("h2",{className:"text-2xl font-bold"},p),F(zb,"Close",()=>h(""))),N.createElement("div",{hidden:p!=="Audio"},N.createElement("div",{id:"smallPlayer",style:{display:"contents"}}),N.createElement(Zb,{show:p==="Audio"})),!p||p==="Audio"?null:p==="Study hub"||p==="Scenes"||p==="Exams"?N.createElement(Xb,{first:p==="Scenes"?2:p==="Exams"?1:0,s:r,patch:y,open:h,now:c}):p==="Tasks"?N.createElement(N.Fragment,null,N.createElement("input",{placeholder:"Current task",maxLength:75,value:r.task,onChange:_=>y({task:_.target.value,taskId:null})}),N.createElement(Wb,{s:r,patch:y,open:h})):p==="Settings"?N.createElement(N.Fragment,null,N.createElement("div",{className:"tools"},N.createElement(Kb,{time:b,task:r.task,running:!!r.end,mode:vo[r.mode],toggle:O,say:g}),N.createElement("button",{onClick:()=>{E(r.mode?0:1),h("")}},"Skip interval"),N.createElement("button",{onClick:()=>y({landscape:!r.landscape})},"3D backdrop · ",r.landscape?"On":"Off"),N.createElement("button",{onClick:()=>y({motion:!(r.motion??!0)})},"Motion · ",r.motion??!0?"On":"Off")),N.createElement(Vb,{s:r,patch:y,set:l}),N.createElement("form",{key:r.times.join()+":"+r.restored,onSubmit:_=>{_.preventDefault();let T=new FormData(_.target),G=vo.map(P=>Number(T.get(P)));if(G[r.mode]!==r.times[r.mode]){if(r.end&&!confirm("Reset the current timer to the new length?"))return;y({end:0,left:G[r.mode]*60})}y({times:G,person:T.get("person").trim(),subject:T.get("subject").trim(),cycle:+T.get("cycle"),weekly:+T.get("weekly"),auto:T.has("auto"),goal:Number(T.get("goal"))}),h("")}},N.createElement(cb,{s:r,patch:y}),[...vo,"goal"].map((_,T)=>N.createElement("label",{key:_,className:"flex justify-between items-center my-3"},T===3?"Daily goal":_+" (min)",N.createElement("input",{type:"number",required:!0,min:"1",max:T===3?50:120,name:_,defaultValue:T===3?r.goal:r.times[T]}))),N.createElement("p",{className:"text-sm my-5"},"The cycle length determines when a long break is due. Changing the current duration resets its timer."),N.createElement("button",{className:"start w-full"},N.createElement(sf,{size:18}),"Save settings"))):N.createElement(N.Fragment,null,N.createElement("div",{className:"reportgrid"},N.createElement(Gb,{s:r}),N.createElement("div",null,N.createElement("h3",{className:"text-xl font-bold"},"Today · ",U.reduce((_,T)=>_+T.min,0)," minutes focused"),N.createElement("p",{className:"mb-4"},U.length," of ",r.goal," sessions completed"),N.createElement(ub,{s:r,now:c}),N.createElement(qb,{s:r,now:c}),N.createElement(kb,{s:r,now:c}),U.map(_=>N.createElement("div",{key:_.at,className:"border-t border-white/20 py-3 break-words"},_.subject||"General"," · ",_.task||"Focus"," · ",_.min," ","min ",N.createElement("small",null,new Date(_.at).toLocaleTimeString()))),!U.length&&N.createElement("p",null,"Finish a focus session to see it here.")))))))}eT.createRoot(document.getElementById("root")).render(N.createElement(CC,null));
