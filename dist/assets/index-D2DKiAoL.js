(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))a(u);new MutationObserver(u=>{for(const n of u)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function e(u){const n={};return u.integrity&&(n.integrity=u.integrity),u.referrerPolicy&&(n.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?n.credentials="include":u.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(u){if(u.ep)return;u.ep=!0;const n=e(u);fetch(u.href,n)}})();var Od={exports:{}},fc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cr=Symbol.for("react.transitional.element"),ir=Symbol.for("react.fragment");function Ad(l,t,e){var a=null;if(e!==void 0&&(a=""+e),t.key!==void 0&&(a=""+t.key),"key"in t){e={};for(var u in t)u!=="key"&&(e[u]=t[u])}else e=t;return t=e.ref,{$$typeof:cr,type:l,key:a,ref:t!==void 0?t:null,props:e}}fc.Fragment=ir;fc.jsx=Ad;fc.jsxs=Ad;Od.exports=fc;var v=Od.exports,Cd={exports:{}},D={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cf=Symbol.for("react.transitional.element"),fr=Symbol.for("react.portal"),sr=Symbol.for("react.fragment"),or=Symbol.for("react.strict_mode"),dr=Symbol.for("react.profiler"),mr=Symbol.for("react.consumer"),vr=Symbol.for("react.context"),rr=Symbol.for("react.forward_ref"),yr=Symbol.for("react.suspense"),hr=Symbol.for("react.memo"),Md=Symbol.for("react.lazy"),gr=Symbol.for("react.activity"),Sr=Symbol.for("react.view_transition"),Us=Symbol.iterator;function br(l){return l===null||typeof l!="object"?null:(l=Us&&l[Us]||l["@@iterator"],typeof l=="function"?l:null)}var Dd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},pd=Object.assign,xd={};function Va(l,t,e){this.props=l,this.context=t,this.refs=xd,this.updater=e||Dd}Va.prototype.isReactComponent={};Va.prototype.setState=function(l,t){if(typeof l!="object"&&typeof l!="function"&&l!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,l,t,"setState")};Va.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,"forceUpdate")};function Ud(){}Ud.prototype=Va.prototype;function Mf(l,t,e){this.props=l,this.context=t,this.refs=xd,this.updater=e||Dd}var Df=Mf.prototype=new Ud;Df.constructor=Mf;pd(Df,Va.prototype);Df.isPureReactComponent=!0;var js=Array.isArray;function vi(){}var P={H:null,A:null,T:null,S:null},jd=Object.prototype.hasOwnProperty;function pf(l,t,e){var a=e.ref;return{$$typeof:Cf,type:l,key:t,ref:a!==void 0?a:null,props:e}}function Tr(l,t){return pf(l.type,t,l.props)}function xf(l){return typeof l=="object"&&l!==null&&l.$$typeof===Cf}function Er(l){var t={"=":"=0",":":"=2"};return"$"+l.replace(/[=:]/g,function(e){return t[e]})}var Rs=/\/+/g;function xc(l,t){return typeof l=="object"&&l!==null&&l.key!=null?Er(""+l.key):t.toString(36)}function Nr(l){switch(l.status){case"fulfilled":return l.value;case"rejected":throw l.reason;default:switch(typeof l.status=="string"?l.then(vi,vi):(l.status="pending",l.then(function(t){l.status==="pending"&&(l.status="fulfilled",l.value=t)},function(t){l.status==="pending"&&(l.status="rejected",l.reason=t)})),l.status){case"fulfilled":return l.value;case"rejected":throw l.reason}}throw l}function ta(l,t,e,a,u){var n=typeof l;(n==="undefined"||n==="boolean")&&(l=null);var c=!1;if(l===null)c=!0;else switch(n){case"bigint":case"string":case"number":c=!0;break;case"object":switch(l.$$typeof){case Cf:case fr:c=!0;break;case Md:return c=l._init,ta(c(l._payload),t,e,a,u)}}if(c)return u=u(l),c=a===""?"."+xc(l,0):a,js(u)?(e="",c!=null&&(e=c.replace(Rs,"$&/")+"/"),ta(u,t,e,"",function(m){return m})):u!=null&&(xf(u)&&(u=Tr(u,e+(u.key==null||l&&l.key===u.key?"":(""+u.key).replace(Rs,"$&/")+"/")+c)),t.push(u)),1;c=0;var i=a===""?".":a+":";if(js(l))for(var f=0;f<l.length;f++)a=l[f],n=i+xc(a,f),c+=ta(a,t,e,n,u);else if(f=br(l),typeof f=="function")for(l=f.call(l),f=0;!(a=l.next()).done;)a=a.value,n=i+xc(a,f++),c+=ta(a,t,e,n,u);else if(n==="object"){if(typeof l.then=="function")return ta(Nr(l),t,e,a,u);throw t=String(l),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return c}function $u(l,t,e){if(l==null)return l;var a=[],u=0;return ta(l,a,"","",function(n){return t.call(e,n,u++)}),a}function zr(l){if(l._status===-1){var t=l._result,e=t();e.then(function(a){(l._status===0||l._status===-1)&&(l._status=1,l._result=a,e.status===void 0&&(e.status="fulfilled",e.value=a))},function(a){(l._status===0||l._status===-1)&&(l._status=2,l._result=a,e.status===void 0&&(e.status="rejected",e.reason=a))}),l._status===-1&&(l._status=0,l._result=e)}if(l._status===1)return l._result.default;throw l._result}var Hs=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)};function Rd(l){var t=P.T,e={};e.types=t!==null?t.types:null,P.T=e;try{var a=l(),u=P.S;u!==null&&u(e,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(vi,Hs)}catch(n){Hs(n)}finally{t!==null&&e.types!==null&&(t.types=e.types),P.T=t}}function Hd(l){var t=P.T;if(t!==null){var e=t.types;e===null?t.types=[l]:e.indexOf(l)===-1&&e.push(l)}else Rd(Hd.bind(null,l))}var _r={map:$u,forEach:function(l,t,e){$u(l,function(){t.apply(this,arguments)},e)},count:function(l){var t=0;return $u(l,function(){t++}),t},toArray:function(l){return $u(l,function(t){return t})||[]},only:function(l){if(!xf(l))throw Error("React.Children.only expected to receive a single React element child.");return l}};D.Activity=gr;D.Children=_r;D.Component=Va;D.Fragment=sr;D.Profiler=dr;D.PureComponent=Mf;D.StrictMode=or;D.Suspense=yr;D.ViewTransition=Sr;D.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P;D.__COMPILER_RUNTIME={__proto__:null,c:function(l){return P.H.useMemoCache(l)}};D.addTransitionType=Hd;D.cache=function(l){return function(){return l.apply(null,arguments)}};D.cacheSignal=function(){return null};D.cloneElement=function(l,t,e){if(l==null)throw Error("The argument must be a React element, but you passed "+l+".");var a=pd({},l.props),u=l.key;if(t!=null)for(n in t.key!==void 0&&(u=""+t.key),t)!jd.call(t,n)||n==="key"||n==="__self"||n==="__source"||n==="ref"&&t.ref===void 0||(a[n]=t[n]);var n=arguments.length-2;if(n===1)a.children=e;else if(1<n){for(var c=Array(n),i=0;i<n;i++)c[i]=arguments[i+2];a.children=c}return pf(l.type,u,a)};D.createContext=function(l){return l={$$typeof:vr,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:mr,_context:l},l};D.createElement=function(l,t,e){var a,u={},n=null;if(t!=null)for(a in t.key!==void 0&&(n=""+t.key),t)jd.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(u[a]=t[a]);var c=arguments.length-2;if(c===1)u.children=e;else if(1<c){for(var i=Array(c),f=0;f<c;f++)i[f]=arguments[f+2];u.children=i}if(l&&l.defaultProps)for(a in c=l.defaultProps,c)u[a]===void 0&&(u[a]=c[a]);return pf(l,n,u)};D.createRef=function(){return{current:null}};D.forwardRef=function(l){return{$$typeof:rr,render:l}};D.isValidElement=xf;D.lazy=function(l){return{$$typeof:Md,_payload:{_status:-1,_result:l},_init:zr}};D.memo=function(l,t){return{$$typeof:hr,type:l,compare:t===void 0?null:t}};D.startTransition=Rd;D.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()};D.use=function(l){return P.H.use(l)};D.useActionState=function(l,t,e){return P.H.useActionState(l,t,e)};D.useCallback=function(l,t){return P.H.useCallback(l,t)};D.useContext=function(l){return P.H.useContext(l)};D.useDebugValue=function(){};D.useDeferredValue=function(l,t){return P.H.useDeferredValue(l,t)};D.useEffect=function(l,t){return P.H.useEffect(l,t)};D.useEffectEvent=function(l){return P.H.useEffectEvent(l)};D.useId=function(){return P.H.useId()};D.useImperativeHandle=function(l,t,e){return P.H.useImperativeHandle(l,t,e)};D.useInsertionEffect=function(l,t){return P.H.useInsertionEffect(l,t)};D.useLayoutEffect=function(l,t){return P.H.useLayoutEffect(l,t)};D.useMemo=function(l,t){return P.H.useMemo(l,t)};D.useOptimistic=function(l,t){return P.H.useOptimistic(l,t)};D.useReducer=function(l,t,e){return P.H.useReducer(l,t,e)};D.useRef=function(l){return P.H.useRef(l)};D.useState=function(l){return P.H.useState(l)};D.useSyncExternalStore=function(l,t,e){return P.H.useSyncExternalStore(l,t,e)};D.useTransition=function(){return P.H.useTransition()};D.version="19.3.0";Cd.exports=D;var p=Cd.exports,Bd={exports:{}},sc={},Yd={exports:{}},qd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(l){function t(_,R){var H=_.length;_.push(R);l:for(;0<H;){var el=H-1>>>1,ul=_[el];if(0<u(ul,R))_[el]=R,_[H]=ul,H=el;else break l}}function e(_){return _.length===0?null:_[0]}function a(_){if(_.length===0)return null;var R=_[0],H=_.pop();if(H!==R){_[0]=H;l:for(var el=0,ul=_.length,U=ul>>>1;el<U;){var nl=2*(el+1)-1,Ht=_[nl],yl=nl+1,mt=_[yl];if(0>u(Ht,H))yl<ul&&0>u(mt,Ht)?(_[el]=mt,_[yl]=H,el=yl):(_[el]=Ht,_[nl]=H,el=nl);else if(yl<ul&&0>u(mt,H))_[el]=mt,_[yl]=H,el=yl;else break l}}return R}function u(_,R){var H=_.sortIndex-R.sortIndex;return H!==0?H:_.id-R.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var n=performance;l.unstable_now=function(){return n.now()}}else{var c=Date,i=c.now();l.unstable_now=function(){return c.now()-i}}var f=[],m=[],r=1,g=null,s=3,h=!1,T=!1,E=!1,A=!1,d=typeof setTimeout=="function"?setTimeout:null,o=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;function S(_){for(var R=e(m);R!==null;){if(R.callback===null)a(m);else if(R.startTime<=_)a(m),R.sortIndex=R.expirationTime,t(f,R);else break;R=e(m)}}function N(_){if(E=!1,S(_),!T)if(e(f)!==null)T=!0,O||(O=!0,bt());else{var R=e(m);R!==null&&Tt(N,R.startTime-_)}}var O=!1,z=-1,C=5,Q=-1;function j(){return A?!0:!(l.unstable_now()-Q<C)}function Rl(){if(A=!1,O){var _=l.unstable_now();Q=_;var R=!0;try{l:{T=!1,E&&(E=!1,o(z),z=-1),h=!0;var H=s;try{t:{for(S(_),g=e(f);g!==null&&!(g.expirationTime>_&&j());){var el=g.callback;if(typeof el=="function"){g.callback=null,s=g.priorityLevel;var ul=el(g.expirationTime<=_);if(_=l.unstable_now(),typeof ul=="function"){g.callback=ul,S(_),R=!0;break t}g===e(f)&&a(f),S(_)}else a(f);g=e(f)}if(g!==null)R=!0;else{var U=e(m);U!==null&&Tt(N,U.startTime-_),R=!1}}break l}finally{g=null,s=H,h=!1}R=void 0}}finally{R?bt():O=!1}}}var bt;if(typeof y=="function")bt=function(){y(Rl)};else if(typeof MessageChannel<"u"){var Ju=new MessageChannel,pc=Ju.port2;Ju.port1.onmessage=Rl,bt=function(){pc.postMessage(null)}}else bt=function(){d(Rl,0)};function Tt(_,R){z=d(function(){_(l.unstable_now())},R)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(_){_.callback=null},l.unstable_forceFrameRate=function(_){0>_||125<_?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<_?Math.floor(1e3/_):5},l.unstable_getCurrentPriorityLevel=function(){return s},l.unstable_next=function(_){switch(s){case 1:case 2:case 3:var R=3;break;default:R=s}var H=s;s=R;try{return _()}finally{s=H}},l.unstable_requestPaint=function(){A=!0},l.unstable_runWithPriority=function(_,R){switch(_){case 1:case 2:case 3:case 4:case 5:break;default:_=3}var H=s;s=_;try{return R()}finally{s=H}},l.unstable_scheduleCallback=function(_,R,H){var el=l.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?el+H:el):H=el,_){case 1:var ul=-1;break;case 2:ul=250;break;case 5:ul=1073741823;break;case 4:ul=1e4;break;default:ul=5e3}return ul=H+ul,_={id:r++,callback:R,priorityLevel:_,startTime:H,expirationTime:ul,sortIndex:-1},H>el?(_.sortIndex=H,t(m,_),e(f)===null&&_===e(m)&&(E?(o(z),z=-1):E=!0,Tt(N,H-el))):(_.sortIndex=ul,t(f,_),T||h||(T=!0,O||(O=!0,bt()))),_},l.unstable_shouldYield=j,l.unstable_wrapCallback=function(_){var R=s;return function(){var H=s;s=R;try{return _.apply(this,arguments)}finally{s=H}}}})(qd);Yd.exports=qd;var Or=Yd.exports,Gd={exports:{}},Ml={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ar=p;function Vd(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ft(){}var Ul={d:{f:Ft,r:function(){throw Error(Vd(522))},D:Ft,C:Ft,L:Ft,m:Ft,X:Ft,S:Ft,M:Ft},p:0,findDOMNode:null},Cr=Symbol.for("react.portal"),Mr=Symbol.for("react.recoverable"),Bs=Symbol.for("react.optimistic_key");function Dr(l,t,e){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Cr,key:a==null?null:a===Bs?Bs:""+a,children:l,containerInfo:t,implementation:e}}var nu=Ar.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function oc(l,t){if(l==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ml.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ul;Ml.browser=function(l){return{$$typeof:Mr,_reason:l}};Ml.createPortal=function(l,t){var e=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Vd(299));return Dr(l,t,null,e)};Ml.flushSync=function(l){var t=nu.T,e=Ul.p;try{if(nu.T=null,Ul.p=2,l)return l()}finally{nu.T=t,Ul.p=e,Ul.d.f()}};Ml.preconnect=function(l,t){typeof l=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ul.d.C(l,t))};Ml.prefetchDNS=function(l){typeof l=="string"&&Ul.d.D(l)};Ml.preinit=function(l,t){if(typeof l=="string"&&t&&typeof t.as=="string"){var e=t.as,a=oc(e,t.crossOrigin),u=typeof t.integrity=="string"?t.integrity:void 0,n=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;e==="style"?Ul.d.S(l,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:u,fetchPriority:n}):e==="script"&&Ul.d.X(l,{crossOrigin:a,integrity:u,fetchPriority:n,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ml.preinitModule=function(l,t){if(typeof l=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var e=oc(t.as,t.crossOrigin);Ul.d.M(l,{crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ul.d.M(l)};Ml.preload=function(l,t){if(typeof l=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var e=t.as,a=oc(e,t.crossOrigin);Ul.d.L(l,e,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ml.preloadModule=function(l,t){if(typeof l=="string")if(t){var e=oc(t.as,t.crossOrigin);Ul.d.m(l,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ul.d.m(l)};Ml.requestFormReset=function(l){Ul.d.r(l)};Ml.unstable_batchedUpdates=function(l,t){return l(t)};Ml.useFormState=function(l,t,e){return nu.H.useFormState(l,t,e)};Ml.useFormStatus=function(){return nu.H.useHostTransitionStatus()};Ml.version="19.3.0";function Qd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qd)}catch(l){console.error(l)}}Qd(),Gd.exports=Ml;var pr=Gd.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rl=Or,Xd=p,xr=pr;function b(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Zd(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function Hu(l){for(var t=l,e=t;e&&!e.alternate;)t=e,t.flags&4098&&(l=t.return),e=t.return;for(;t.return;)t=t.return;return t.tag===3?l:null}function Ld(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Kd(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Ys(l){if(Hu(l)!==l)throw Error(b(188))}function Ur(l){var t=l.alternate;if(!t){if(t=Hu(l),t===null)throw Error(b(188));return t!==l?null:l}for(var e=l,a=t;;){var u=e.return;if(u===null)break;var n=u.alternate;if(n===null){if(a=u.return,a!==null){e=a;continue}break}if(u.child===n.child){for(n=u.child;n;){if(n===e)return Ys(u),l;if(n===a)return Ys(u),t;n=n.sibling}throw Error(b(188))}if(e.return!==a.return)e=u,a=n;else{for(var c=!1,i=u.child;i;){if(i===e){c=!0,e=u,a=n;break}if(i===a){c=!0,a=u,e=n;break}i=i.sibling}if(!c){for(i=n.child;i;){if(i===e){c=!0,e=n,a=u;break}if(i===a){c=!0,a=n,e=u;break}i=i.sibling}if(!c)throw Error(b(189))}}if(e.alternate!==a)throw Error(b(190))}if(e.tag!==3)throw Error(b(188));return e.stateNode.current===e?l:t}function wd(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=wd(l),t!==null)return t;l=l.sibling}return null}function Ql(l,t,e,a,u,n){for(;l!==null;){if((l.tag===5||l.tag===27||l.tag===6)&&e(l,a,u,n)||(l.tag!==22||l.memoizedState===null)&&(t||l.tag!==5&&l.tag!==27)&&Ql(l.child,t,e,a,u,n))return!0;l=l.sibling}return!1}function $e(l){for(l=l.return;l!==null;){if(l.tag===3||l.tag===5||l.tag===27)return l;l=l.return}return null}function qs(l){var t=!1;for(l=l.return;l!==null&&(l.tag===4&&(t=!0),!(l.tag===3||l.tag===5||l.tag===27));)l=l.return;return t}function Jd(l){var t=[null,null],e=$e(l);return e===null||$d(t,l,e.child,{foundSelf:!1}),t}function $d(l,t,e,a){for(;e!==null;){if(e===t)a.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(a.foundSelf)return l[1]=e,!0;l[0]=e}else if((e.tag!==22||e.memoizedState===null)&&$d(l,t,e.child,a))return!0;e=e.sibling}return!1}function vl(l){switch(l.tag){case 5:case 27:case 6:return l.stateNode;case 3:return l.stateNode.containerInfo;default:throw Error(b(559))}}var na=null,ri=null;function jr(l,t,e){return l===e?!0:l===t?(na=l,!0):!1}function Rr(l,t,e){return l===e?(ri=l,!1):l===t?(ri!==null&&(na=l),!0):!1}function Gs(l){if(l===null)return null;do l=l===null?null:l.return;while(l&&l.tag!==5&&l.tag!==27&&l.tag!==3);return l||null}function yi(l,t,e){for(var a=0,u=l;u;u=e(u))a++;u=0;for(var n=t;n;n=e(n))u++;for(;0<a-u;)l=e(l),a--;for(;0<u-a;)t=e(t),u--;for(;a--;){if(l===t||t!==null&&l===t.alternate)return l;l=e(l),t=e(t)}return null}var W=Object.assign,Hr=Symbol.for("react.element"),ku=Symbol.for("react.transitional.element"),lu=Symbol.for("react.portal"),ca=Symbol.for("react.fragment"),kd=Symbol.for("react.strict_mode"),hi=Symbol.for("react.profiler"),Wd=Symbol.for("react.consumer"),At=Symbol.for("react.context"),Uf=Symbol.for("react.forward_ref"),gi=Symbol.for("react.suspense"),Si=Symbol.for("react.suspense_list"),jf=Symbol.for("react.memo"),te=Symbol.for("react.lazy"),bi=Symbol.for("react.activity"),Br=Symbol.for("react.legacy_hidden"),Yr=Symbol.for("react.memo_cache_sentinel"),Ti=Symbol.for("react.view_transition"),qr=Symbol.for("react.recoverable"),Vs=Symbol.iterator;function $a(l){return l===null||typeof l!="object"?null:(l=Vs&&l[Vs]||l["@@iterator"],typeof l=="function"?l:null)}var Gr=Symbol.for("react.client.reference");function Ei(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===Gr?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case ca:return"Fragment";case hi:return"Profiler";case kd:return"StrictMode";case gi:return"Suspense";case Si:return"SuspenseList";case bi:return"Activity";case Ti:return"ViewTransition"}if(typeof l=="object")switch(l.$$typeof){case lu:return"Portal";case At:return l.displayName||"Context";case Wd:return(l._context.displayName||"Context")+".Consumer";case Uf:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case jf:return t=l.displayName||null,t!==null?t:Ei(l.type)||"Memo";case te:t=l._payload,l=l._init;try{return Ei(l(t))}catch{}}return null}var tu=Array.isArray,M=Xd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=xr.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,He={pending:!1,data:null,method:null,action:null},Ni=[],ia=-1;function jt(l){return{current:l}}function zl(l){0>ia||(l.current=Ni[ia],Ni[ia]=null,ia--)}function ll(l,t){ia++,Ni[ia]=l.current,l.current=t}var pt=jt(null),bu=jt(null),oe=jt(null),jn=jt(null);function Rn(l,t){switch(ll(oe,t),ll(bu,l),ll(pt,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?ld(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=ld(t),l=Sv(t,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}zl(pt),ll(pt,l)}function Ca(){zl(pt),zl(bu),zl(oe)}function zi(l){var t=l.memoizedState;t!==null&&(Ya._currentValue=t.memoizedState,ll(jn,l)),t=pt.current;var e=Sv(t,l.type);t!==e&&(ll(bu,l),ll(pt,e))}function Hn(l){bu.current===l&&(zl(pt),zl(bu)),jn.current===l&&(zl(jn),Ya._currentValue=He)}var Uc,Qs;function Pt(l){if(Uc===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Uc=t&&t[1]||"",Qs=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Uc+l+Qs}var jc=!1;function Rc(l,t){if(!l||jc)return"";jc=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(T){var s=T}Reflect.construct(l,[],g)}else{try{g.call()}catch(T){s=T}g=!1;try{var h=Object.getOwnPropertyDescriptor(l.prototype,"props");Object.defineProperty(l.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new l}finally{g&&(h!==void 0?Object.defineProperty(l.prototype,"props",h):delete l.prototype.props)}}}else{try{throw Error()}catch(T){s=T}(g=l())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(T){if(T&&s&&typeof T.stack=="string")return[T.stack,s.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var n=a.DetermineComponentFrameRoot(),c=n[0],i=n[1];if(c&&i){var f=c.split(`
`),m=i.split(`
`);for(u=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;u<m.length&&!m[u].includes("DetermineComponentFrameRoot");)u++;if(a===f.length||u===m.length)for(a=f.length-1,u=m.length-1;1<=a&&0<=u&&f[a]!==m[u];)u--;for(;1<=a&&0<=u;a--,u--)if(f[a]!==m[u]){if(a!==1||u!==1)do if(a--,u--,0>u||f[a]!==m[u]){var r=`
`+f[a].replace(" at new "," at ");return l.displayName&&r.includes("<anonymous>")&&(r=r.replace("<anonymous>",l.displayName)),r}while(1<=a&&0<=u);break}}}finally{jc=!1,Error.prepareStackTrace=e}return(e=l?l.displayName||l.name:"")?Pt(e):""}function Vr(l,t){switch(l.tag){case 26:case 27:case 5:return Pt(l.type);case 16:return Pt("Lazy");case 13:return l.child!==t&&t!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Rc(l.type,!1);case 11:return Rc(l.type.render,!1);case 1:return Rc(l.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function Xs(l){try{var t="",e=null;do t+=Vr(l,e),e=l,l=l.return;while(l);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var _i=Object.prototype.hasOwnProperty,Rf=rl.unstable_scheduleCallback,Hc=rl.unstable_cancelCallback,Qr=rl.unstable_shouldYield,Xr=rl.unstable_requestPaint,$l=rl.unstable_now,Zr=rl.unstable_getCurrentPriorityLevel,Fd=rl.unstable_ImmediatePriority,Id=rl.unstable_UserBlockingPriority,Bn=rl.unstable_NormalPriority,Lr=rl.unstable_LowPriority,Pd=rl.unstable_IdlePriority,Kr=rl.log,wr=rl.unstable_setDisableYieldValue,Bu=null,kl=null;function ue(l){if(typeof Kr=="function"&&wr(l),kl&&typeof kl.setStrictMode=="function")try{kl.setStrictMode(Bu,l)}catch{}}var Wl=Math.clz32?Math.clz32:kr,Jr=Math.log,$r=Math.LN2;function kr(l){return l>>>=0,l===0?32:31-(Jr(l)/$r|0)|0}var Wu=256,Fu=262144,Iu=4194304;function pe(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&-l;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function dc(l,t,e){var a=l.pendingLanes;if(a===0)return 0;var u=0,n=l.suspendedLanes,c=l.pingedLanes;l=l.warmLanes;var i=a&134217727;return i!==0?(a=i&~n,a!==0?u=pe(a):(c&=i,c!==0?u=pe(c):e||(e=i&~l,e!==0&&(u=pe(e))))):(i=a&~n,i!==0?u=pe(i):c!==0?u=pe(c):e||(e=a&~l,e!==0&&(u=pe(e)))),u===0?0:t!==0&&t!==u&&!(t&n)&&(n=u&-u,e=t&-t,n>=e||n===32&&(e&4194048)!==0)?t:u}function Yu(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function l0(l,t){t&8&&(t|=t&32);var e=l.entangledLanes;if(e!==0)for(l=l.entanglements,e&=t;0<e;){var a=31-Wl(e),u=1<<a;t|=l[a],e&=~u}return t}function Wr(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t0(){var l=Iu;return Iu<<=1,!(Iu&62914560)&&(Iu=4194304),l}function Bc(l){for(var t=[],e=0;31>e;e++)t.push(l);return t}function qu(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function Fr(l,t,e,a,u,n){var c=l.pendingLanes;l.pendingLanes=e,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=e,l.entangledLanes&=e,l.errorRecoveryDisabledLanes&=e,l.shellSuspendCounter=0;var i=l.entanglements,f=l.expirationTimes,m=l.hiddenUpdates;for(e=c&~e;0<e;){var r=31-Wl(e),g=1<<r;i[r]=0,f[r]=-1;var s=m[r];if(s!==null)for(m[r]=null,r=0;r<s.length;r++){var h=s[r];h!==null&&(h.lane&=-536870913)}e&=~g}a!==0&&e0(l,a,0),n!==0&&u===0&&l.tag!==0&&(l.suspendedLanes|=n&~(c&~t))}function e0(l,t,e){l.pendingLanes|=t,l.suspendedLanes&=~t;var a=31-Wl(t);l.entangledLanes|=t,l.entanglements[a]=l.entanglements[a]|1073741824|e&261930}function a0(l,t){var e=l.entangledLanes|=t;for(l=l.entanglements;e;){var a=31-Wl(e),u=1<<a;u&t|l[a]&t&&(l[a]|=t),e&=~u}}function u0(l,t){var e=t&-t;return e=e&42?1:Hf(e),e&(l.suspendedLanes|t)?0:e}function Hf(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function Bf(l){return l&=-l,2<l?8<l?l&134217727?32:268435456:8:2}function n0(){var l=Z.p;return l!==0?l:(l=window.event,l===void 0?32:Gv(l.type))}function Zs(l,t){var e=Z.p;try{return Z.p=l,t()}finally{Z.p=e}}var $t=Math.random().toString(36).slice(2),El="__reactFiber$"+$t,Xl="__reactProps$"+$t,Qa="__reactContainer$"+$t,Ls="__reactEvents$"+$t,Ir="__reactListeners$"+$t,Pr="__reactHandles$"+$t,Ks="__reactResources$"+$t,Gu="__reactMarker$"+$t,Yn="__reactLoad$"+$t;function mc(l){delete l[El],delete l[Xl],delete l[Ir],delete l[Pr]}function je(l){var t;if(t=l[El])return t;for(var e=l.parentNode;e;){if(t=e[Qa]||e[El]){if(e=t.alternate,t.child!==null||e!==null&&e.child!==null)for(l=fd(l);l!==null;){if(e=l[El])return e;l=fd(l)}return t}l=e,e=l.parentNode}return null}function Xa(l){if(l=l[El]||l[Qa]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function eu(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(b(33))}function ga(l){var t=l[Ks];return t||(t=l[Ks]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Sl(l){l[Gu]=!0}function c0(l){l[Yn]=void 0}var i0=new Set,f0={};function ke(l,t){Ma(l,t),Ma(l+"Capture",t)}function Ma(l,t){for(f0[l]=t,l=0;l<t.length;l++)i0.add(t[l])}var ly=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ws={},Js={};function ty(l){return _i.call(Js,l)?!0:_i.call(ws,l)?!1:ly.test(l)?Js[l]=!0:(ws[l]=!0,!1)}var V=!1;function $s(){var l=V;return V=!1,l}function rn(l,t,e){if(ty(t))if(e===null)l.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":l.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(t);return}}l.setAttribute(t,e)}}function Pu(l,t,e){if(e===null)l.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(t);return}l.setAttribute(t,e)}}function Bt(l,t,e,a){if(a===null)l.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(e);return}l.setAttributeNS(t,e,a)}}function Ll(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function s0(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ey(l,t,e){var a=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var u=a.get,n=a.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return u.call(this)},set:function(c){e=""+c,n.call(this,c)}}),Object.defineProperty(l,t,{enumerable:a.enumerable}),{getValue:function(){return e},setValue:function(c){e=""+c},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function Oi(l){if(!l._valueTracker){var t=s0(l)?"checked":"value";l._valueTracker=ey(l,t,""+l[t])}}function o0(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var e=t.getValue(),a="";return l&&(a=s0(l)?l.checked?"true":"false":l.value),l=a,l!==e?(t.setValue(l),!0):!1}var ay=/[\n"\\]/g;function ct(l){return l.replace(ay,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ai(l,t,e,a,u,n,c,i){l.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?l.type=c:l.removeAttribute("type"),t!=null?c==="number"?(t===0&&l.value===""||l.value!=t)&&(l.value=""+Ll(t)):l.value!==""+Ll(t)&&(l.value=""+Ll(t)):c!=="submit"&&c!=="reset"||l.removeAttribute("value"),t!=null?c==="number"&&l.value==t?Yc(l,Ll(l.value)):Yc(l,Ll(t)):e!=null?Yc(l,Ll(e)):a!=null&&l.removeAttribute("value"),u==null&&n!=null&&(l.defaultChecked=!!n),u!=null&&(l.checked=u&&typeof u!="function"&&typeof u!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?l.name=""+Ll(i):l.removeAttribute("name")}function d0(l,t,e,a,u,n,c,i){if(n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"&&(l.type=n),t!=null||e!=null){if(!(n!=="submit"&&n!=="reset"||t!=null)){Oi(l);return}e=e!=null?""+Ll(e):"",t=t!=null?""+Ll(t):e,i||t===l.value||(l.value=t),l.defaultValue=t}a=a??u,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=i?l.checked:!!a,l.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(l.name=c),Oi(l)}function Yc(l,t){l.defaultValue!==""+t&&(l.defaultValue=""+t)}function Sa(l,t,e,a){if(l=l.options,t){t={};for(var u=0;u<e.length;u++)t["$"+e[u]]=!0;for(e=0;e<l.length;e++)u=t.hasOwnProperty("$"+l[e].value),l[e].selected!==u&&(l[e].selected=u),u&&a&&(l[e].defaultSelected=!0)}else{for(e=""+Ll(e),t=null,u=0;u<l.length;u++){if(l[u].value===e){l[u].selected=!0,a&&(l[u].defaultSelected=!0);return}t!==null||l[u].disabled||(t=l[u])}t!==null&&(t.selected=!0)}}function m0(l,t,e){if(t!=null&&(t=""+Ll(t),t!==l.value&&(l.value=t),e==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=e!=null?""+Ll(e):""}function v0(l,t,e,a){if(t==null){if(a!=null){if(e!=null)throw Error(b(92));if(tu(a)){if(1<a.length)throw Error(b(93));a=a[0]}e=a}e==null&&(e=""),t=e}e=Ll(t),l.defaultValue=e,a=l.textContent,a===e&&a!==""&&a!==null&&(l.value=a),Oi(l)}function Da(l,t){if(t){var e=l.firstChild;if(e&&e===l.lastChild&&e.nodeType===3){e.nodeValue=t;return}}l.textContent=t}var uy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ks(l,t,e){var a=t.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?a?l.setProperty(t,""):t==="float"?l.cssFloat="":l[t]="":a?l.setProperty(t,e):typeof e!="number"||e===0||uy.has(t)?t==="float"?l.cssFloat=e:l[t]=(""+e).trim():l[t]=e+"px"}function r0(l,t,e){if(t!=null&&typeof t!="object")throw Error(b(62));if(l=l.style,e!=null){for(var a in e)!e.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="",V=!0);for(var u in t)a=t[u],t.hasOwnProperty(u)&&e[u]!==a&&(ks(l,u,a),V=!0)}else for(var n in t)t.hasOwnProperty(n)&&ks(l,n,t[n])}function Yf(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ny=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yn(l){return cy.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}function Ct(){}var Ci=null;function qf(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var fa=null,ba=null;function Ws(l){var t=Xa(l);if(t&&(l=t.stateNode)){var e=l[Xl]||null;l:switch(l=t.stateNode,t.type){case"input":if(Ai(l,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),t=e.name,e.type==="radio"&&t!=null){for(e=l;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+ct(""+t)+'"][type="radio"]'),t=0;t<e.length;t++){var a=e[t];if(a!==l&&a.form===l.form){var u=a[Xl]||null;if(!u)throw Error(b(90));Ai(a,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(t=0;t<e.length;t++)a=e[t],a.form===l.form&&o0(a)}break l;case"textarea":m0(l,e.value,e.defaultValue);break l;case"select":t=e.value,t!=null&&Sa(l,!!e.multiple,t,!1)}}}var qc=!1;function y0(l,t,e){if(qc)return l(t,e);qc=!0;try{var a=l(t);return a}finally{if(qc=!1,(fa!==null||ba!==null)&&(Ac(),fa&&(t=fa,l=ba,ba=fa=null,Ws(t),l)))for(t=0;t<l.length;t++)Ws(l[t])}}function Tu(l,t){var e=l.stateNode;if(e===null)return null;var a=e[Xl]||null;if(a===null)return null;e=a[t];l:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break l;default:l=!1}if(l)return null;if(e&&typeof e!="function")throw Error(b(231,t,typeof e));return e}var Xt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mi=!1;if(Xt)try{var ka={};Object.defineProperty(ka,"passive",{get:function(){Mi=!0}}),window.addEventListener("test",ka,ka),window.removeEventListener("test",ka,ka)}catch{Mi=!1}var ne=null,Gf=null,hn=null;function h0(){if(hn)return hn;var l,t=Gf,e=t.length,a,u="value"in ne?ne.value:ne.textContent,n=u.length;for(l=0;l<e&&t[l]===u[l];l++);var c=e-l;for(a=1;a<=c&&t[e-a]===u[n-a];a++);return hn=u.slice(l,1<a?1-a:void 0)}function gn(l){var t=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function ln(){return!0}function Fs(){return!1}function jl(l){function t(e,a,u,n,c){this._reactName=e,this._targetInst=u,this.type=a,this.nativeEvent=n,this.target=c,this.currentTarget=null;for(var i in l)l.hasOwnProperty(i)&&(e=l[i],this[i]=e?e(n):n[i]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?ln:Fs,this.isPropagationStopped=Fs,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=ln)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=ln)},persist:function(){},isPersistent:ln}),t}var Oe={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vc=jl(Oe),Vu=W({},Oe,{view:0,detail:0}),iy=jl(Vu),Gc,Vc,Wa,rc=W({},Vu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Vf,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==Wa&&(Wa&&l.type==="mousemove"?(Gc=l.screenX-Wa.screenX,Vc=l.screenY-Wa.screenY):Vc=Gc=0,Wa=l),Gc)},movementY:function(l){return"movementY"in l?l.movementY:Vc}}),Is=jl(rc),fy=W({},rc,{dataTransfer:0}),sy=jl(fy),oy=W({},Vu,{relatedTarget:0}),Qc=jl(oy),dy=W({},Oe,{animationName:0,elapsedTime:0,pseudoElement:0}),my=jl(dy),vy=W({},Oe,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),ry=jl(vy),yy=W({},Oe,{data:0}),Ps=jl(yy),hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function by(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=Sy[l])?!!t[l]:!1}function Vf(){return by}var Ty=W({},Vu,{key:function(l){if(l.key){var t=hy[l.key]||l.key;if(t!=="Unidentified")return t}return l.type==="keypress"?(l=gn(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?gy[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Vf,charCode:function(l){return l.type==="keypress"?gn(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?gn(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),Ey=jl(Ty),Ny=W({},rc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lo=jl(Ny),zy=W({},Oe,{submitter:0}),_y=jl(zy),Oy=W({},Vu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Vf}),Ay=jl(Oy),Cy=W({},Oe,{propertyName:0,elapsedTime:0,pseudoElement:0}),My=jl(Cy),Dy=W({},rc,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),py=jl(Dy),xy=W({},Oe,{newState:0,oldState:0,source:0}),Uy=jl(xy),jy=[9,13,27,32],Qf=Xt&&"CompositionEvent"in window,cu=null;Xt&&"documentMode"in document&&(cu=document.documentMode);var Ry=Xt&&"TextEvent"in window&&!cu,g0=Xt&&(!Qf||cu&&8<cu&&11>=cu),to=" ",eo=!1;function S0(l,t){switch(l){case"keyup":return jy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function b0(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var sa=!1;function Hy(l,t){switch(l){case"compositionend":return b0(t);case"keypress":return t.which!==32?null:(eo=!0,to);case"textInput":return l=t.data,l===to&&eo?null:l;default:return null}}function By(l,t){if(sa)return l==="compositionend"||!Qf&&S0(l,t)?(l=h0(),hn=Gf=ne=null,sa=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return g0&&t.locale!=="ko"?null:t.data;default:return null}}var Yy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ao(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t==="input"?!!Yy[l.type]:t==="textarea"}function T0(l,t,e,a){fa?ba?ba.push(a):ba=[a]:fa=a,t=nc(t,"onChange"),0<t.length&&(e=new vc("onChange","change",null,e,a),l.push({event:e,listeners:t}))}var iu=null,Eu=null;function qy(l){yv(l,0)}function yc(l){var t=eu(l);if(o0(t))return l}function uo(l,t){if(l==="change")return t}var E0=!1;if(Xt){var Xc;if(Xt){var Zc="oninput"in document;if(!Zc){var no=document.createElement("div");no.setAttribute("oninput","return;"),Zc=typeof no.oninput=="function"}Xc=Zc}else Xc=!1;E0=Xc&&(!document.documentMode||9<document.documentMode)}function co(){iu&&(iu.detachEvent("onpropertychange",N0),Eu=iu=null)}function N0(l){if(l.propertyName==="value"&&yc(Eu)){var t=[];T0(t,Eu,l,qf(l)),y0(qy,t)}}function Gy(l,t,e){l==="focusin"?(co(),iu=t,Eu=e,iu.attachEvent("onpropertychange",N0)):l==="focusout"&&co()}function Vy(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return yc(Eu)}function Qy(l,t){if(l==="click")return yc(t)}function Xy(l,t){if(l==="input"||l==="change")return yc(t)}function Zy(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Il=typeof Object.is=="function"?Object.is:Zy;function Nu(l,t){if(Il(l,t))return!0;if(typeof l!="object"||l===null||typeof t!="object"||t===null)return!1;var e=Object.keys(l),a=Object.keys(t);if(e.length!==a.length)return!1;for(a=0;a<e.length;a++){var u=e[a];if(!_i.call(t,u)||!Il(l[u],t[u]))return!1}return!0}function Di(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}function io(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function fo(l,t){var e=io(l);l=0;for(var a;e;){if(e.nodeType===3){if(a=l+e.textContent.length,l<=t&&a>=t)return{node:e,offset:t-l};l=a}l:{for(;e;){if(e.nextSibling){e=e.nextSibling;break l}e=e.parentNode}e=void 0}e=io(e)}}function z0(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?z0(l,t.parentNode):"contains"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function _0(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=Di(l.document);t instanceof l.HTMLIFrameElement;){try{var e=typeof t.contentWindow.location.href=="string"}catch{e=!1}if(e)l=t.contentWindow;else break;t=Di(l.document)}return t}function Xf(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||t==="textarea"||l.contentEditable==="true")}var Ly=Xt&&"documentMode"in document&&11>=document.documentMode,oa=null,pi=null,fu=null,xi=!1;function so(l,t,e){var a=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;xi||oa==null||oa!==Di(a)||(a=oa,"selectionStart"in a&&Xf(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),fu&&Nu(fu,a)||(fu=a,a=nc(pi,"onSelect"),0<a.length&&(t=new vc("onSelect","select",null,t,e),l.push({event:t,listeners:a}),t.target=oa)))}function Ce(l,t){var e={};return e[l.toLowerCase()]=t.toLowerCase(),e["Webkit"+l]="webkit"+t,e["Moz"+l]="moz"+t,e}var da={animationend:Ce("Animation","AnimationEnd"),animationiteration:Ce("Animation","AnimationIteration"),animationstart:Ce("Animation","AnimationStart"),transitionrun:Ce("Transition","TransitionRun"),transitionstart:Ce("Transition","TransitionStart"),transitioncancel:Ce("Transition","TransitionCancel"),transitionend:Ce("Transition","TransitionEnd")},Lc={},O0={};Xt&&(O0=document.createElement("div").style,"AnimationEvent"in window||(delete da.animationend.animation,delete da.animationiteration.animation,delete da.animationstart.animation),"TransitionEvent"in window||delete da.transitionend.transition);function We(l){if(Lc[l])return Lc[l];if(!da[l])return l;var t=da[l],e;for(e in t)if(t.hasOwnProperty(e)&&e in O0)return Lc[l]=t[e];return l}var A0=We("animationend"),C0=We("animationiteration"),M0=We("animationstart"),Ky=We("transitionrun"),wy=We("transitionstart"),Jy=We("transitioncancel"),D0=We("transitionend"),p0=new Map,Ui="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ui.push("scrollEnd");function St(l,t){p0.set(l,t),ke(t,[l])}var $y=0;function Zt(l,t){if(l.name!=null&&l.name!=="auto")return l.name;if(t.autoName!==null)return t.autoName;l=gt.identifierPrefix;var e=$y++;return l="_"+l+"t_"+e.toString(32)+"_",t.autoName=l}function oo(l){if(l==null||typeof l=="string")return l;var t=null,e=Aa;if(e!==null)for(var a=0;a<e.length;a++){var u=l[e[a]];if(u!=null){if(u==="none")return"none";t=t==null?u:t+(" "+u)}}return t??l.default}function kt(l,t){return l=oo(l),t=oo(t),t==null?l==="auto"?null:l:t==="auto"?null:t}var qn=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},at=[],ma=0,Zf=0;function hc(){for(var l=ma,t=Zf=ma=0;t<l;){var e=at[t];at[t++]=null;var a=at[t];at[t++]=null;var u=at[t];at[t++]=null;var n=at[t];if(at[t++]=null,a!==null&&u!==null){var c=a.pending;c===null?u.next=u:(u.next=c.next,c.next=u),a.pending=u}n!==0&&x0(e,u,n)}}function gc(l,t,e,a){at[ma++]=l,at[ma++]=t,at[ma++]=e,at[ma++]=a,Zf|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function Lf(l,t,e,a){return gc(l,t,e,a),Gn(l)}function Fe(l,t){return gc(l,null,null,t),Gn(l)}function x0(l,t,e){l.lanes|=e;var a=l.alternate;a!==null&&(a.lanes|=e);for(var u=!1,n=l.return;n!==null;)n.childLanes|=e,a=n.alternate,a!==null&&(a.childLanes|=e),n.tag===22&&(l=n.stateNode,l===null||l._visibility&1||(u=!0)),l=n,n=n.return;return l.tag===3?(n=l.stateNode,u&&t!==null&&(u=31-Wl(e),l=n.hiddenUpdates,a=l[u],a===null?l[u]=[t]:a.push(t),t.lane=e|536870912),n):null}function Gn(l){if(50<Su)throw Su=0,Cn=null,Error(b(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var va={};function ky(l,t,e,a){this.tag=l,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gl(l,t,e,a){return new ky(l,t,e,a)}function Kf(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Vt(l,t){var e=l.alternate;return e===null?(e=Gl(l.tag,t,l.key,l.mode),e.elementType=l.elementType,e.type=l.type,e.stateNode=l.stateNode,e.alternate=l,l.alternate=e):(e.pendingProps=t,e.type=l.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=l.flags&1206910976,e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,t=l.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},e.sibling=l.sibling,e.index=l.index,e.ref=l.ref,e.refCleanup=l.refCleanup,e}function U0(l,t){l.flags&=1206910978;var e=l.alternate;return e===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,l.type=e.type,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function Sn(l,t,e,a,u,n){var c=0;if(a=l,typeof a=="function")Kf(a)&&(c=1);else if(typeof a=="string")c=z1(l,e,pt.current)?26:l==="html"||l==="head"||l==="body"?27:5;else l:switch(a){case bi:return l=Gl(31,e,t,u),l.elementType=bi,l.lanes=n,l;case ca:return Be(e.children,u,n,t);case kd:c=8,u|=24;break;case hi:return l=Gl(12,e,t,u|2),l.elementType=hi,l.lanes=n,l;case gi:return l=Gl(13,e,t,u),l.elementType=gi,l.lanes=n,l;case Si:return l=Gl(19,e,t,u),l.elementType=Si,l.lanes=n,l;case Br:case Ti:return l=u|32,l=Gl(30,e,t,l),l.elementType=Ti,l.lanes=n,l.stateNode={autoName:null,paired:null,clones:null,ref:null},l;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case At:c=10;break l;case Wd:c=9;break l;case Uf:c=11;break l;case jf:c=14;break l;case te:c=16,a=null;break l}c=29,e=Error(b(130,l===null?"null":typeof l,"")),a=null}return t=Gl(c,e,t,u),t.elementType=l,t.type=a,t.lanes=n,t}function Be(l,t,e,a){return l=Gl(7,l,a,t),l.lanes=e,l}function Kc(l,t,e){return l=Gl(6,l,null,t),l.lanes=e,l}function j0(l){var t=Gl(18,null,null,0);return t.stateNode=l,t}function wc(l,t,e){return t=Gl(4,l.children!==null?l.children:[],l.key,t),t.lanes=e,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var mo=new WeakMap;function it(l,t){if(typeof l=="object"&&l!==null){var e=mo.get(l);return e!==void 0?e:(t={value:l,source:t,stack:Xs(t)},mo.set(l,t),t)}return{value:l,source:t,stack:Xs(t)}}var ra=[],ya=0,Vn=null,zu=0,ut=[],nt=0,Te=null,Mt=1,Dt="";function qt(l,t){ra[ya++]=zu,ra[ya++]=Vn,Vn=l,zu=t}function R0(l,t,e){ut[nt++]=Mt,ut[nt++]=Dt,ut[nt++]=Te,Te=l;var a=Mt;l=Dt;var u=32-Wl(a)-1;a&=~(1<<u),e+=1;var n=32-Wl(t)+u;if(30<n){var c=u-u%5;n=(a&(1<<c)-1).toString(32),a>>=c,u-=c,Mt=1<<32-Wl(t)+u|e<<u|a,Dt=n+l}else Mt=1<<n|e<<u|a,Dt=l}function Sc(l){l.return!==null&&(qt(l,1),R0(l,1,0))}function wf(l){for(;l===Vn;)Vn=ra[--ya],ra[ya]=null,zu=ra[--ya],ra[ya]=null;for(;l===Te;)Te=ut[--nt],ut[nt]=null,Dt=ut[--nt],ut[nt]=null,Mt=ut[--nt],ut[nt]=null}function H0(l,t){ut[nt++]=Mt,ut[nt++]=Dt,ut[nt++]=Te,Mt=t.id,Dt=t.overflow,Te=l}var bl=null,I=null,B=!1,de=null,ft=!1,ji=Error(b(519));function Ee(l){var t=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw _u(it(t,l)),ji}function vo(l){var t=l.stateNode,e=l.type,a=l.memoizedProps;switch(t[El]=l,t[Xl]=a,e){case"dialog":Y("cancel",t),Y("close",t);break;case"iframe":case"object":case"embed":Y("load",t);break;case"video":case"audio":for(e=0;e<Mu.length;e++)Y(Mu[e],t);break;case"source":Y("error",t);break;case"img":case"image":case"link":Y("error",t),Y("load",t);break;case"details":Y("toggle",t);break;case"input":Y("invalid",t),d0(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Y("invalid",t);break;case"textarea":Y("invalid",t),v0(t,a.value,a.defaultValue,a.children)}e=a.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||t.textContent===""+e||a.suppressHydrationWarning===!0||gv(t.textContent,e)?(a.popover!=null&&(Y("beforetoggle",t),Y("toggle",t)),a.onScroll!=null&&Y("scroll",t),a.onScrollEnd!=null&&Y("scrollend",t),a.onClick!=null&&(t.onclick=Ct),t=!0):t=!1,t||Ee(l,!0)}function Qn(l){for(bl=l.return;bl;)switch(bl.tag){case 5:case 31:case 13:ft=!1;return;case 27:case 3:ft=!0;return;default:bl=bl.return}}function Pe(l){if(l!==bl)return!1;if(!B)return Qn(l),B=!0,!1;var t=l.tag,e;if((e=t!==3&&t!==27)&&((e=t===5)&&(e=l.type,e=!(e!=="form"&&e!=="button")||Sf(l.type,l.memoizedProps)),e=!e),e&&I&&Ee(l),Qn(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));I=id(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));I=id(l)}else t===27?(t=I,Ae(l.type)?(l=Nf,Nf=null,I=l):I=t):I=bl?ot(l.stateNode.nextSibling):null;return!0}function Ve(){I=bl=null,B=!1}function Jc(){var l=de;return l!==null&&(Yl===null?Yl=l:Yl.push.apply(Yl,l),de=null),l}function _u(l){de===null?de=[l]:de.push(l)}var Ri=jt(null),Ie=null,Gt=null;function ce(l,t,e){ll(Ri,t._currentValue),t._currentValue=e}function Qt(l){l._currentValue=Ri.current,zl(Ri)}function bn(l,t,e){for(;l!==null;){var a=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),l===e)break;l=l.return}}function Hi(l,t,e,a){var u=l.child;for(u!==null&&(u.return=l);u!==null;){var n=u.dependencies;if(n!==null){var c=u.child;n=n.firstContext;l:for(;n!==null;){var i=n;n=u;for(var f=0;f<t.length;f++)if(i.context===t[f]){n.lanes|=e,i=n.alternate,i!==null&&(i.lanes|=e),bn(n.return,e,l),a||(c=null);break l}n=i.next}}else if(u.tag===18){if(c=u.return,c===null)throw Error(b(341));c.lanes|=e,n=c.alternate,n!==null&&(n.lanes|=e),bn(c,e,l),c=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=e,c=u.alternate,c!==null&&(c.lanes|=e),bn(u.return,e,l),c=u.child,c=c!==null?c.sibling:null):c=u.child;if(c!==null)c.return=u;else for(c=u;c!==null;){if(c===l){c=null;break}if(u=c.sibling,u!==null){u.return=c.return,c=u;break}c=c.return}u=c}}function Qe(l,t,e,a){l=null;for(var u=t,n=!1;u!==null;){if(!n){if(u.flags&524288)n=!0;else if(u.flags&262144)break}if(u.tag===10){var c=u.alternate;if(c===null)throw Error(b(387));if(c=c.memoizedProps,c!==null){var i=u.type;Il(u.pendingProps.value,c.value)||(l!==null?l.push(i):l=[i])}}else if(u===jn.current){if(c=u.alternate,c===null)throw Error(b(387));c.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(l!==null?l.push(Ya):l=[Ya])}u=u.return}return l!==null&&Hi(t,l,e,a),t.flags|=262144,l!==null}function Xn(l){for(l=l.firstContext;l!==null;){if(!Il(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function Xe(l){Ie=l,Gt=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function Nl(l){return B0(Ie,l)}function tn(l,t){return Ie===null&&Xe(l),B0(l,t)}function B0(l,t){var e=t._currentValue;if(t={context:t,memoizedValue:e,next:null},Gt===null){if(l===null)throw Error(b(308));Gt=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else Gt=Gt.next=t;return e}var Wy=typeof AbortController<"u"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(e,a){l.push(a)}};this.abort=function(){t.aborted=!0,l.forEach(function(e){return e()})}},Fy=rl.unstable_scheduleCallback,Iy=rl.unstable_NormalPriority,ol={$$typeof:At,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Jf(){return{controller:new Wy,data:new Map,refCount:0}}function Qu(l){l.refCount--,l.refCount===0&&Fy(Iy,function(){l.controller.abort()})}function ro(l,t){if(l.pendingLanes&4194048){var e=l.transitionTypes;for(e===null&&(e=l.transitionTypes=[]),l=0;l<t.length;l++){var a=t[l];e.indexOf(a)===-1&&e.push(a)}}}var au=null;function Py(l){var t=l.transitionTypes;return l.transitionTypes=null,t}var su=null,Bi=0,Ze=0,Ta=null;function lh(l,t){if(su===null){var e=su=[];Bi=0,Ze=Es(),Ta={status:"pending",value:void 0,then:function(a){e.push(a)}}}return Bi++,t.then(yo,yo),t}function yo(){if(--Bi===0&&(au=null,su!==null)){Ta!==null&&(Ta.status="fulfilled");var l=su;su=null,Ze=0,Ta=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function th(l,t){var e=[],a={status:"pending",value:null,reason:null,then:function(u){e.push(u)}};return l.then(function(){a.status="fulfilled",a.value=t;for(var u=0;u<e.length;u++)(0,e[u])(t)},function(u){for(a.status="rejected",a.reason=u,u=0;u<e.length;u++)(0,e[u])(void 0)}),a}var ho=M.S;M.S=function(l,t){if(lv=$l(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&lh(l,t),au!==null)for(var e=Ra;e!==null;)ro(e,au),e=e.next;if(e=l.types,e!==null){for(var a=Ra;a!==null;)ro(a,e),a=a.next;if(Ze!==0){a=au,a===null&&(a=au=[]);for(var u=0;u<e.length;u++){var n=e[u];a.indexOf(n)===-1&&a.push(n)}}}ho!==null&&ho(l,t)};var Ye=jt(null);function $f(){var l=Ye.current;return l!==null?l:k.pooledCache}function Tn(l,t){t===null?ll(Ye,Ye.current):ll(Ye,t.pool)}function Y0(){var l=$f();return l===null?null:{parent:ol._currentValue,pool:l}}var Za=Error(b(460)),kf=Error(b(474)),bc=Error(b(542)),Zn={then:function(){}};function go(l){return l=l.status,l==="fulfilled"||l==="rejected"}function q0(l,t,e){switch(e=l[e],e===void 0?l.push(t):e!==t&&(t.then(Ct,Ct),t=e),t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,bo(l),l===void 0&&!("reason"in t)?Error(b(600)):l;default:if(typeof t.status=="string")t.then(Ct,Ct);else{if(l=k,l!==null&&100<l.shellSuspendCounter)throw Error(b(482));l=t,l.status="pending",l.then(function(a){if(t.status==="pending"){var u=t;u.status="fulfilled",u.value=a}},function(a){if(t.status==="pending"){var u=t;u.status="rejected",u.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,bo(l),l}throw qe=t,Za}}function xe(l){try{var t=l._init;return t(l._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(qe=e,Za):e}}var qe=null;function So(){if(qe===null)throw Error(b(459));var l=qe;return qe=null,l}function bo(l){if(l===Za||l===bc)throw Error(b(483))}var Ea=null,Ou=0;function en(l){var t=Ou;return Ou+=1,Ea===null&&(Ea=[]),q0(Ea,l,t)}function It(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function an(l,t){throw t.$$typeof===Hr?Error(b(525)):(l=Object.prototype.toString.call(t),Error(b(31,l==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":l)))}function G0(l){function t(d,o){if(l){var y=d.deletions;y===null?(d.deletions=[o],d.flags|=16):y.push(o)}}function e(d,o){if(!l)return null;for(;o!==null;)t(d,o),o=o.sibling;return null}function a(d){for(var o=new Map;d!==null;)d.key===null?o.set(d.index,d):o.set(d.key,d),d=d.sibling;return o}function u(d,o){return d=Vt(d,o),d.index=0,d.sibling=null,d}function n(d,o,y){return d.index=y,l?(y=d.alternate,y!==null?(y=y.index,y<o?(d.flags|=2,o):y):(d.flags|=134217730,o)):(d.flags|=1048576,o)}function c(d){return l&&d.alternate===null&&(d.flags|=134217730),d}function i(d,o,y,S){return o===null||o.tag!==6?(o=Kc(y,d.mode,S),o.return=d,o):(o=u(o,y),o.return=d,o)}function f(d,o,y,S){var N=y.type;return N===ca?(d=r(d,o,y.props.children,S,y.key),It(d,y),d):o!==null&&(o.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===te&&xe(N)===o.type)?(o=u(o,y.props),It(o,y),o.return=d,o):(o=Sn(y.type,y.key,y.props,null,d.mode,S),It(o,y),o.return=d,o)}function m(d,o,y,S){return o===null||o.tag!==4||o.stateNode.containerInfo!==y.containerInfo||o.stateNode.implementation!==y.implementation?(o=wc(y,d.mode,S),o.return=d,o):(o=u(o,y.children||[]),o.return=d,o)}function r(d,o,y,S,N){return o===null||o.tag!==7?(o=Be(y,d.mode,S,N),o.return=d,o):(o=u(o,y),o.return=d,o)}function g(d,o,y){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=Kc(""+o,d.mode,y),o.return=d,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case ku:return y=Sn(o.type,o.key,o.props,null,d.mode,y),It(y,o),y.return=d,y;case lu:return o=wc(o,d.mode,y),o.return=d,o;case te:return o=xe(o),g(d,o,y)}if(tu(o)||$a(o))return o=Be(o,d.mode,y,null),o.return=d,o;if(typeof o.then=="function")return g(d,en(o),y);if(o.$$typeof===At)return g(d,tn(d,o),y);an(d,o)}return null}function s(d,o,y,S){var N=o!==null?o.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return N!==null?null:i(d,o,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ku:return y.key===N?f(d,o,y,S):null;case lu:return y.key===N?m(d,o,y,S):null;case te:return y=xe(y),s(d,o,y,S)}if(tu(y)||$a(y))return N!==null?null:r(d,o,y,S,null);if(typeof y.then=="function")return s(d,o,en(y),S);if(y.$$typeof===At)return s(d,o,tn(d,y),S);an(d,y)}return null}function h(d,o,y,S,N){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return d=d.get(y)||null,i(o,d,""+S,N);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ku:return d=d.get(S.key===null?y:S.key)||null,f(o,d,S,N);case lu:return d=d.get(S.key===null?y:S.key)||null,m(o,d,S,N);case te:return S=xe(S),h(d,o,y,S,N)}if(tu(S)||$a(S))return d=d.get(y)||null,r(o,d,S,N,null);if(typeof S.then=="function")return h(d,o,y,en(S),N);if(S.$$typeof===At)return h(d,o,y,tn(o,S),N);an(o,S)}return null}function T(d,o,y,S){for(var N=null,O=null,z=o,C=o=0,Q=null;z!==null&&C<y.length;C++){z.index>C?(Q=z,z=null):Q=z.sibling;var j=s(d,z,y[C],S);if(j===null){z===null&&(z=Q);break}l&&z&&j.alternate===null&&t(d,z),o=n(j,o,C),O===null?N=j:O.sibling=j,O=j,z=Q}if(C===y.length)return e(d,z),B&&qt(d,C),N;if(z===null){for(;C<y.length;C++)z=g(d,y[C],S),z!==null&&(o=n(z,o,C),O===null?N=z:O.sibling=z,O=z);return B&&qt(d,C),N}for(z=a(z);C<y.length;C++)Q=h(z,d,C,y[C],S),Q!==null&&(l&&(j=Q.alternate,j!==null&&z.delete(j.key===null?C:j.key)),o=n(Q,o,C),O===null?N=Q:O.sibling=Q,O=Q);return l&&z.forEach(function(Rl){return t(d,Rl)}),B&&qt(d,C),N}function E(d,o,y,S){if(y==null)throw Error(b(151));for(var N=null,O=null,z=o,C=o=0,Q=null,j=y.next();z!==null&&!j.done;C++,j=y.next()){z.index>C?(Q=z,z=null):Q=z.sibling;var Rl=s(d,z,j.value,S);if(Rl===null){z===null&&(z=Q);break}l&&z&&Rl.alternate===null&&t(d,z),o=n(Rl,o,C),O===null?N=Rl:O.sibling=Rl,O=Rl,z=Q}if(j.done)return e(d,z),B&&qt(d,C),N;if(z===null){for(;!j.done;C++,j=y.next())j=g(d,j.value,S),j!==null&&(o=n(j,o,C),O===null?N=j:O.sibling=j,O=j);return B&&qt(d,C),N}for(z=a(z);!j.done;C++,j=y.next())j=h(z,d,C,j.value,S),j!==null&&(l&&(Q=j.alternate,Q!==null&&z.delete(Q.key===null?C:Q.key)),o=n(j,o,C),O===null?N=j:O.sibling=j,O=j);return l&&z.forEach(function(bt){return t(d,bt)}),B&&qt(d,C),N}function A(d,o,y,S){if(typeof y=="object"&&y!==null&&y.type===ca&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ku:l:{for(var N=y.key;o!==null;){if(o.key===N){if(N=y.type,N===ca){if(o.tag===7){e(d,o.sibling),S=u(o,y.props.children),It(S,y),S.return=d,d=S;break l}}else if(o.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===te&&xe(N)===o.type){e(d,o.sibling),S=u(o,y.props),It(S,y),S.return=d,d=S;break l}e(d,o);break}else t(d,o);o=o.sibling}y.type===ca?(S=Be(y.props.children,d.mode,S,y.key),It(S,y),S.return=d,d=S):(S=Sn(y.type,y.key,y.props,null,d.mode,S),It(S,y),S.return=d,d=S)}return c(d);case lu:l:{for(N=y.key;o!==null;){if(o.key===N)if(o.tag===4&&o.stateNode.containerInfo===y.containerInfo&&o.stateNode.implementation===y.implementation){e(d,o.sibling),S=u(o,y.children||[]),S.return=d,d=S;break l}else{e(d,o);break}else t(d,o);o=o.sibling}S=wc(y,d.mode,S),S.return=d,d=S}return c(d);case te:return y=xe(y),A(d,o,y,S)}if(tu(y))return T(d,o,y,S);if($a(y)){if(N=$a(y),typeof N!="function")throw Error(b(150));return y=N.call(y),E(d,o,y,S)}if(typeof y.then=="function")return A(d,o,en(y),S);if(y.$$typeof===At)return A(d,o,tn(d,y),S);an(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,o!==null&&o.tag===6?(e(d,o.sibling),S=u(o,y),S.return=d,d=S):(e(d,o),S=Kc(y,d.mode,S),S.return=d,d=S),c(d)):e(d,o)}return function(d,o,y,S){try{Ou=0;var N=A(d,o,y,S);return Ea=null,N}catch(z){if(z===Za||z===bc)throw z;var O=Gl(29,z,null,d.mode);return O.lanes=S,O.return=d,O}finally{}}}var Le=G0(!0),V0=G0(!1),ee=!1;function Wf(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yi(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function me(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function ve(l,t,e){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,X&2){var u=a.pending;return u===null?t.next=t:(t.next=u.next,u.next=t),a.pending=t,t=Gn(l),x0(l,null,e),t}return gc(l,a,t,e),Gn(l)}function ou(l,t,e){if(t=t.updateQueue,t!==null&&(t=t.shared,(e&4194048)!==0)){var a=t.lanes;a&=l.pendingLanes,e|=a,t.lanes=e,a0(l,e)}}function $c(l,t){var e=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,e===a)){var u=null,n=null;if(e=e.firstBaseUpdate,e!==null){do{var c={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};n===null?u=n=c:n=n.next=c,e=e.next}while(e!==null);n===null?u=n=t:n=n.next=t}else u=n=t;e={baseState:a.baseState,firstBaseUpdate:u,lastBaseUpdate:n,shared:a.shared,callbacks:a.callbacks},l.updateQueue=e;return}l=e.lastBaseUpdate,l===null?e.firstBaseUpdate=t:l.next=t,e.lastBaseUpdate=t}var qi=!1;function du(){if(qi){var l=Ta;if(l!==null)throw l}}function mu(l,t,e,a){qi=!1;var u=l.updateQueue;ee=!1;var n=u.firstBaseUpdate,c=u.lastBaseUpdate,i=u.shared.pending;if(i!==null){u.shared.pending=null;var f=i,m=f.next;f.next=null,c===null?n=m:c.next=m,c=f;var r=l.alternate;r!==null&&(r=r.updateQueue,i=r.lastBaseUpdate,i!==c&&(i===null?r.firstBaseUpdate=m:i.next=m,r.lastBaseUpdate=f))}if(n!==null){var g=u.baseState;c=0,r=m=f=null,i=n;do{var s=i.lane&-536870913,h=s!==i.lane;if(h?(G&s)===s:(a&s)===s){s!==0&&s===Ze&&(qi=!0),r!==null&&(r=r.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});l:{var T=l,E=i;s=t;var A=e;switch(E.tag){case 1:if(T=E.payload,typeof T=="function"){g=T.call(A,g,s);break l}g=T;break l;case 3:T.flags=T.flags&-65537|128;case 0:if(T=E.payload,s=typeof T=="function"?T.call(A,g,s):T,s==null)break l;g=W({},g,s);break l;case 2:ee=!0}}s=i.callback,s!==null&&(l.flags|=64,h&&(l.flags|=8192),h=u.callbacks,h===null?u.callbacks=[s]:h.push(s))}else h={lane:s,tag:i.tag,payload:i.payload,callback:i.callback,next:null},r===null?(m=r=h,f=g):r=r.next=h,c|=s;if(i=i.next,i===null){if(i=u.shared.pending,i===null)break;h=i,i=h.next,h.next=null,u.lastBaseUpdate=h,u.shared.pending=null}}while(!0);r===null&&(f=g),u.baseState=f,u.firstBaseUpdate=m,u.lastBaseUpdate=r,n===null&&(u.shared.lanes=0),_e|=c,l.lanes=c,l.memoizedState=g}}function Q0(l,t){if(typeof l!="function")throw Error(b(191,l));l.call(t)}function X0(l,t){var e=l.callbacks;if(e!==null)for(l.callbacks=null,l=0;l<e.length;l++)Q0(e[l],t)}var Ne=jt(null),Ln=jt(0);function To(l,t){l=Jt,ll(Ln,l),ll(Ne,t),Jt=l|t.baseLanes}function Gi(){ll(Ln,Jt),ll(Ne,Ne.current)}function Ff(){Jt=Ln.current,zl(Ne),zl(Ln)}var Al=jt(null),Cl=null;function re(l){var t=l.alternate;ll(_l,_l.current&1),ll(Al,l),Cl===null&&(t===null||Ne.current!==null||t.memoizedState!==null)&&(Cl=l)}function Vi(l){ll(_l,_l.current),ll(Al,l),Cl===null&&(Cl=l)}function Z0(l){l.tag===22?(ll(_l,_l.current),ll(Al,l),Cl===null&&(Cl=l)):ye()}function ye(){ll(_l,_l.current),ll(Al,Al.current)}function Kl(l){zl(Al),Cl===l&&(Cl=null),zl(_l)}var _l=jt(0);function Au(l,t){ll(Al,Al.current),ll(_l,t)}function If(l){zl(_l),zl(Al),Cl===l&&(Cl=null)}function Kn(l){for(var t=l;t!==null;){if(t.tag===13){var e=t.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||Ef(e)||Os(e)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Lt=0,x=null,$=null,sl=null,wn=!1,Na=!1,Ke=!1,Jn=0,Cu=0,za=null,eh=0;function cl(){throw Error(b(321))}function Pf(l,t){if(t===null)return!1;for(var e=0;e<t.length&&e<l.length;e++)if(!Il(l[e],t[e]))return!1;return!0}function ls(l,t,e,a,u,n){return Lt=n,x=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=l===null||l.memoizedState===null?Tm:Em,Ke=!1,n=e(a,u),Ke=!1,Na&&(n=K0(t,e,a,u)),L0(l),n}function L0(l){M.H=$n;var t=$!==null&&$.next!==null;if(Lt=0,sl=$=x=null,wn=!1,Cu=0,za=null,t)throw Error(b(300));l===null||dl||(l=l.dependencies,l!==null&&Xn(l)&&(dl=!0))}function K0(l,t,e,a){x=l;var u=0;do{if(Na&&(za=null),Cu=0,Na=!1,25<=u)throw Error(b(301));if(u+=1,sl=$=null,l.updateQueue!=null){var n=l.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}M.H=oh,n=t(e,a)}while(Na);return n}function ah(){var l=M.H,t=l.useState()[0];return t=typeof t.then=="function"?Xu(t):t,l=l.useState()[0],($!==null?$.memoizedState:null)!==l&&(x.flags|=1024),t}function ts(){var l=Jn!==0;return Jn=0,l}function es(l,t,e){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~e}function as(l){if(wn){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}wn=!1}Lt=0,sl=$=x=null,Na=!1,Cu=Jn=0,za=null}function xl(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sl===null?x.memoizedState=sl=l:sl=sl.next=l,sl}function fl(){if($===null){var l=x.alternate;l=l!==null?l.memoizedState:null}else l=$.next;var t=sl===null?x.memoizedState:sl.next;if(t!==null)sl=t,$=l;else{if(l===null)throw x.alternate===null?Error(b(467)):Error(b(310));$=l,l={memoizedState:$.memoizedState,baseState:$.baseState,baseQueue:$.baseQueue,queue:$.queue,next:null},sl===null?x.memoizedState=sl=l:sl=sl.next=l}return sl}function Tc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xu(l){var t=Cu;return Cu+=1,za===null&&(za=[]),l=q0(za,l,t),t=x,(sl===null?t.memoizedState:sl.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?Tm:Em),l}function Ec(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return Xu(l);if(l.$$typeof===qr)return;if(l.$$typeof===At)return Nl(l)}throw Error(b(438,String(l)))}function us(l){var t=null,e=x.updateQueue;if(e!==null&&(t=e.memoCache),t==null){var a=x.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(u){return u.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),e===null&&(e=Tc(),x.updateQueue=e),e.memoCache=t,e=t.data[t.index],e===void 0)for(e=t.data[t.index]=Array(l),a=0;a<l;a++)e[a]=Yr;return t.index++,e}function Kt(l,t){return typeof t=="function"?t(l):t}function En(l){var t=fl();return ns(t,$,l)}function ns(l,t,e){var a=l.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=e;var u=l.baseQueue,n=a.pending;if(n!==null){if(u!==null){var c=u.next;u.next=n.next,n.next=c}t.baseQueue=u=n,a.pending=null}if(n=l.baseState,u===null)l.memoizedState=n;else{t=u.next;var i=c=null,f=null,m=t,r=!1;do{var g=m.lane&-536870913;if(g!==m.lane?(G&g)===g:(Lt&g)===g){var s=m.revertLane;if(s===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),g===Ze&&(r=!0);else if((Lt&s)===s){m=m.next,s===Ze&&(r=!0);continue}else g={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(i=f=g,c=n):f=f.next=g,x.lanes|=s,_e|=s;g=m.action,Ke&&e(n,g),n=m.hasEagerState?m.eagerState:e(n,g)}else s={lane:g,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(i=f=s,c=n):f=f.next=s,x.lanes|=g,_e|=g;m=m.next}while(m!==null&&m!==t);if(f===null?c=n:f.next=i,!Il(n,l.memoizedState)&&(dl=!0,r&&(e=Ta,e!==null)))throw e;l.memoizedState=n,l.baseState=c,l.baseQueue=f,a.lastRenderedState=n}return u===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function kc(l){var t=fl(),e=t.queue;if(e===null)throw Error(b(311));e.lastRenderedReducer=l;var a=e.dispatch,u=e.pending,n=t.memoizedState;if(u!==null){e.pending=null;var c=u=u.next;do n=l(n,c.action),c=c.next;while(c!==u);Il(n,t.memoizedState)||(dl=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),e.lastRenderedState=n}return[n,a]}function w0(l,t,e){var a=x,u=fl(),n=B;if(n){if(e===void 0)throw Error(b(407));e=e()}else e=t();var c=!Il(($||u).memoizedState,e);if(c&&(u.memoizedState=e,dl=!0),u=u.queue,cs(k0.bind(null,a,u,l),[l]),l=u.getSnapshot!==t||c||sl!==null&&(sl.memoizedState.tag&1)!==0,pa(l?9:8,{destroy:void 0},$0.bind(null,a,u,e,t),null),l){if(a.flags|=2048,k===null)throw Error(b(349));n||Lt&127||J0(a,t,e)}return e}function J0(l,t,e){l.flags|=16384,l={getSnapshot:t,value:e},t=x.updateQueue,t===null?(t=Tc(),x.updateQueue=t,t.stores=[l]):(e=t.stores,e===null?t.stores=[l]:e.push(l))}function $0(l,t,e,a){t.value=e,t.getSnapshot=a,W0(t)&&F0(l)}function k0(l,t,e){return e(function(){W0(t)&&F0(l)})}function W0(l){var t=l.getSnapshot;l=l.value;try{var e=t();return!Il(l,e)}catch{return!0}}function F0(l){var t=Fe(l,2);t!==null&&Vl(t,l,2)}function Qi(l){var t=xl();if(typeof l=="function"){var e=l;if(l=e(),Ke){ue(!0);try{e()}finally{ue(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:l},t}function I0(l,t,e,a){return l.baseState=e,ns(l,$,typeof a=="function"?a:Kt)}function uh(l,t,e,a,u){if(zc(l))throw Error(b(485));if(l=t.action,l!==null){var n={payload:u,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){n.listeners.push(c)}};M.T!==null?e(!0):n.isTransition=!1,a(n),e=t.pending,e===null?(n.next=t.pending=n,P0(t,n)):(n.next=e.next,t.pending=e.next=n)}}function P0(l,t){var e=t.action,a=t.payload,u=l.state;if(t.isTransition){var n=M.T,c={};c.types=n!==null?n.types:null,M.T=c;try{var i=e(u,a),f=M.S;f!==null&&f(c,i),Eo(l,t,i)}catch(m){Xi(l,t,m)}finally{n!==null&&c.types!==null&&(n.types=c.types),M.T=n}}else try{n=e(u,a),Eo(l,t,n)}catch(m){Xi(l,t,m)}}function Eo(l,t,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(a){No(l,t,a)},function(a){return Xi(l,t,a)}):No(l,t,e)}function No(l,t,e){t.status="fulfilled",t.value=e,lm(t),l.state=e,t=l.pending,t!==null&&(e=t.next,e===t?l.pending=null:(e=e.next,t.next=e,P0(l,e)))}function Xi(l,t,e){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=e,lm(t),t=t.next;while(t!==a)}l.action=null}function lm(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function tm(l,t){return t}function zo(l,t){if(B){var e=k.formState;if(e!==null){l:{var a=x;if(B){if(I){t:{for(var u=I,n=ft;u.nodeType!==8;){if(!n){u=null;break t}if(u=ot(u.nextSibling),u===null){u=null;break t}}n=u.data,u=n==="F!"||n==="F"?u:null}if(u){I=ot(u.nextSibling),a=u.data==="F!";break l}}Ee(a)}a=!1}a&&(t=e[0])}}return e=xl(),e.memoizedState=e.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tm,lastRenderedState:t},e.queue=a,e=gm.bind(null,x,a),a.dispatch=e,a=Qi(!1),n=os.bind(null,x,!1,a.queue),a=xl(),u={state:t,dispatch:null,action:l,pending:null},a.queue=u,e=uh.bind(null,x,u,n,e),u.dispatch=e,a.memoizedState=l,[t,e,!1]}function _o(l){var t=fl();return em(t,$,l)}function em(l,t,e){if(t=ns(l,t,tm)[0],l=En(Kt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Xu(t)}catch(c){throw c===Za?bc:c}else a=t;t=fl();var u=t.queue,n=u.dispatch;return e!==t.memoizedState&&(x.flags|=2048,pa(9,{destroy:void 0},nh.bind(null,u,e),null)),[a,n,l]}function nh(l,t){l.action=t}function Oo(l){var t=fl(),e=$;if(e!==null)return em(t,e,l);fl(),t=t.memoizedState,e=fl();var a=e.queue.dispatch;return e.memoizedState=l,[t,a,!1]}function pa(l,t,e,a){return l={tag:l,create:e,deps:a,inst:t,next:null},t=x.updateQueue,t===null&&(t=Tc(),x.updateQueue=t),e=t.lastEffect,e===null?t.lastEffect=l.next=l:(a=e.next,e.next=l,l.next=a,t.lastEffect=l),l}function am(){return fl().memoizedState}function Nn(l,t,e,a){var u=xl();x.flags|=l,u.memoizedState=pa(1|t,{destroy:void 0},e,a===void 0?null:a)}function Nc(l,t,e,a){var u=fl();a=a===void 0?null:a;var n=u.memoizedState.inst;$!==null&&a!==null&&Pf(a,$.memoizedState.deps)?u.memoizedState=pa(t,n,e,a):(x.flags|=l,u.memoizedState=pa(1|t,n,e,a))}function Ao(l,t){Nn(8390656,8,l,t)}function cs(l,t){Nc(2048,8,l,t)}function ch(l){x.flags|=4;var t=x.updateQueue;if(t===null)t=Tc(),x.updateQueue=t,t.events=[l];else{var e=t.events;e===null?t.events=[l]:e.push(l)}}function um(l){var t=fl().memoizedState;return ch({ref:t,nextImpl:l}),function(){if(X&2)throw Error(b(440));return t.impl.apply(void 0,arguments)}}function nm(l,t){return Nc(4,2,l,t)}function cm(l,t){return Nc(4,4,l,t)}function im(l,t){if(typeof t=="function"){l=l();var e=t(l);return function(){typeof e=="function"?e():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function fm(l,t,e){e=e!=null?e.concat([l]):null,Nc(4,4,im.bind(null,t,l),e)}function is(){}function sm(l,t){var e=fl();t=t===void 0?null:t;var a=e.memoizedState;return t!==null&&Pf(t,a[1])?a[0]:(e.memoizedState=[l,t],l)}function om(l,t){var e=fl();t=t===void 0?null:t;var a=e.memoizedState;if(t!==null&&Pf(t,a[1]))return a[0];if(a=l(),Ke){ue(!0);try{l()}finally{ue(!1)}}return e.memoizedState=[a,t],a}function fs(l,t,e){return e===void 0||Lt&1073741824&&!(G&261930)?l.memoizedState=t:(l.memoizedState=e,l=ev(),x.lanes|=l,_e|=l,e)}function dm(l,t,e,a){return Il(e,t)?e:Ne.current!==null?(l=fs(l,e,a),Il(l,t)||(dl=!0),l):!(Lt&106)||Lt&1073741824&&!(G&261930)?(dl=!0,l.memoizedState=e):(l=ev(),x.lanes|=l,_e|=l,t)}function mm(l,t,e,a,u){var n=Z.p;Z.p=n!==0&&8>n?n:8;var c=M.T,i={};i.types=c!==null?c.types:null,M.T=i,os(l,!1,t,e);try{var f=u(),m=M.S;if(m!==null&&m(i,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var r=th(f,a);vu(l,t,r,Fl(l))}else vu(l,t,a,Fl(l))}catch(g){vu(l,t,{then:function(){},status:"rejected",reason:g},Fl())}finally{Z.p=n,c!==null&&i.types!==null&&(c.types=i.types),M.T=c}}function ih(){}function Zi(l,t,e,a){if(l.tag!==5)throw Error(b(476));var u=vm(l).queue;mm(l,u,t,He,e===null?ih:function(){return rm(l),e(a)})}function vm(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:He,baseState:He,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:He},next:null};var e={};return t.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Kt,lastRenderedState:e},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function rm(l){var t=vm(l);t.next===null&&(t=l.alternate.memoizedState),vu(l,t.next.queue,{},Fl())}function ss(){return Nl(Ya)}function ym(){return fl().memoizedState}function hm(){return fl().memoizedState}function fh(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var e=Fl();l=me(e);var a=ve(t,l,e);a!==null&&(Vl(a,t,e),ou(a,t,e)),t={cache:Jf()},l.payload=t;return}t=t.return}}function sh(l,t,e){var a=Fl();e={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},zc(l)?Sm(t,e):(e=Lf(l,t,e,a),e!==null&&(Vl(e,l,a),bm(e,t,a)))}function gm(l,t,e){var a=Fl();vu(l,t,e,a)}function vu(l,t,e,a){var u={lane:a,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(zc(l))Sm(t,u);else{var n=l.alternate;if(l.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var c=t.lastRenderedState,i=n(c,e);if(u.hasEagerState=!0,u.eagerState=i,Il(i,c))return gc(l,t,u,0),k===null&&hc(),!1}catch{}finally{}if(e=Lf(l,t,u,a),e!==null)return Vl(e,l,a),bm(e,t,a),!0}return!1}function os(l,t,e,a){if(a={lane:2,revertLane:Es(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},zc(l)){if(t)throw Error(b(479))}else t=Lf(l,e,a,2),t!==null&&Vl(t,l,2)}function zc(l){var t=l.alternate;return l===x||t!==null&&t===x}function Sm(l,t){Na=wn=!0;var e=l.pending;e===null?t.next=t:(t.next=e.next,e.next=t),l.pending=t}function bm(l,t,e){if(e&4194048){var a=t.lanes;a&=l.pendingLanes,e|=a,t.lanes=e,a0(l,e)}}var $n={readContext:Nl,use:Ec,useCallback:cl,useContext:cl,useEffect:cl,useImperativeHandle:cl,useLayoutEffect:cl,useInsertionEffect:cl,useMemo:cl,useReducer:cl,useRef:cl,useState:cl,useDebugValue:cl,useDeferredValue:cl,useTransition:cl,useSyncExternalStore:cl,useId:cl,useHostTransitionStatus:cl,useFormState:cl,useActionState:cl,useOptimistic:cl,useMemoCache:cl,useCacheRefresh:cl,useEffectEvent:cl},Tm={readContext:Nl,use:Ec,useCallback:function(l,t){return xl().memoizedState=[l,t===void 0?null:t],l},useContext:Nl,useEffect:Ao,useImperativeHandle:function(l,t,e){e=e!=null?e.concat([l]):null,Nn(4194308,4,im.bind(null,t,l),e)},useLayoutEffect:function(l,t){return Nn(4194308,4,l,t)},useInsertionEffect:function(l,t){Nn(4,2,l,t)},useMemo:function(l,t){var e=xl();t=t===void 0?null:t;var a=l();if(Ke){ue(!0);try{l()}finally{ue(!1)}}return e.memoizedState=[a,t],a},useReducer:function(l,t,e){var a=xl();if(e!==void 0){var u=e(t);if(Ke){ue(!0);try{e(t)}finally{ue(!1)}}}else u=t;return a.memoizedState=a.baseState=u,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:u},a.queue=l,l=l.dispatch=sh.bind(null,x,l),[a.memoizedState,l]},useRef:function(l){var t=xl();return l={current:l},t.memoizedState=l},useState:function(l){l=Qi(l);var t=l.queue,e=gm.bind(null,x,t);return t.dispatch=e,[l.memoizedState,e]},useDebugValue:is,useDeferredValue:function(l,t){var e=xl();return fs(e,l,t)},useTransition:function(){var l=Qi(!1);return l=mm.bind(null,x,l.queue,!0,!1),xl().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,e){var a=x,u=xl();if(B){if(e===void 0)throw Error(b(407));e=e()}else{if(e=t(),k===null)throw Error(b(349));G&127||J0(a,t,e)}u.memoizedState=e;var n={value:e,getSnapshot:t};return u.queue=n,Ao(k0.bind(null,a,n,l),[l]),a.flags|=2048,pa(9,{destroy:void 0},$0.bind(null,a,n,e,t),null),e},useId:function(){var l=xl(),t=k.identifierPrefix;if(B){var e=Dt,a=Mt;e=(a&~(1<<32-Wl(a)-1)).toString(32)+e,t="_"+t+"R_"+e,e=Jn++,0<e&&(t+="H"+e.toString(32)),t+="_"}else e=eh++,t="_"+t+"r_"+e.toString(32)+"_";return l.memoizedState=t},useHostTransitionStatus:ss,useFormState:zo,useActionState:zo,useOptimistic:function(l){var t=xl();t.memoizedState=t.baseState=l;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=e,t=os.bind(null,x,!0,e),e.dispatch=t,[l,t]},useMemoCache:us,useCacheRefresh:function(){return xl().memoizedState=fh.bind(null,x)},useEffectEvent:function(l){var t=xl(),e={impl:l};return t.memoizedState=e,function(){if(X&2)throw Error(b(440));return e.impl.apply(void 0,arguments)}}},Em={readContext:Nl,use:Ec,useCallback:sm,useContext:Nl,useEffect:cs,useImperativeHandle:fm,useInsertionEffect:nm,useLayoutEffect:cm,useMemo:om,useReducer:En,useRef:am,useState:function(){return En(Kt)},useDebugValue:is,useDeferredValue:function(l,t){var e=fl();return dm(e,$.memoizedState,l,t)},useTransition:function(){var l=En(Kt)[0],t=fl().memoizedState;return[typeof l=="boolean"?l:Xu(l),t]},useSyncExternalStore:w0,useId:ym,useHostTransitionStatus:ss,useFormState:_o,useActionState:_o,useOptimistic:function(l,t){var e=fl();return I0(e,$,l,t)},useMemoCache:us,useCacheRefresh:hm,useEffectEvent:um},oh={readContext:Nl,use:Ec,useCallback:sm,useContext:Nl,useEffect:cs,useImperativeHandle:fm,useInsertionEffect:nm,useLayoutEffect:cm,useMemo:om,useReducer:kc,useRef:am,useState:function(){return kc(Kt)},useDebugValue:is,useDeferredValue:function(l,t){var e=fl();return $===null?fs(e,l,t):dm(e,$.memoizedState,l,t)},useTransition:function(){var l=kc(Kt)[0],t=fl().memoizedState;return[typeof l=="boolean"?l:Xu(l),t]},useSyncExternalStore:w0,useId:ym,useHostTransitionStatus:ss,useFormState:Oo,useActionState:Oo,useOptimistic:function(l,t){var e=fl();return $!==null?I0(e,$,l,t):(e.baseState=l,[l,e.queue.dispatch])},useMemoCache:us,useCacheRefresh:hm,useEffectEvent:um};function Wc(l,t,e,a){t=l.memoizedState,e=e(a,t),e=e==null?t:W({},t,e),l.memoizedState=e,l.lanes===0&&(l.updateQueue.baseState=e)}var Li={enqueueSetState:function(l,t,e){l=l._reactInternals;var a=Fl(),u=me(a);u.payload=t,e!=null&&(u.callback=e),t=ve(l,u,a),t!==null&&(Vl(t,l,a),ou(t,l,a))},enqueueReplaceState:function(l,t,e){l=l._reactInternals;var a=Fl(),u=me(a);u.tag=1,u.payload=t,e!=null&&(u.callback=e),t=ve(l,u,a),t!==null&&(Vl(t,l,a),ou(t,l,a))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var e=Fl(),a=me(e);a.tag=2,t!=null&&(a.callback=t),t=ve(l,a,e),t!==null&&(Vl(t,l,e),ou(t,l,e))}};function Co(l,t,e,a,u,n,c){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,n,c):t.prototype&&t.prototype.isPureReactComponent?!Nu(e,a)||!Nu(u,n):!0}function Mo(l,t,e,a){l=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(e,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(e,a),t.state!==l&&Li.enqueueReplaceState(t,t.state,null)}function we(l,t){var e=t;if("ref"in t){e={};for(var a in t)a!=="ref"&&(e[a]=t[a])}if(l=l.defaultProps){e===t&&(e=W({},e));for(var u in l)e[u]===void 0&&(e[u]=l[u])}return e}function Nm(l){qn(l)}function zm(l){console.error(l)}function _m(l){qn(l)}function kn(l,t){try{var e=l.onUncaughtError;e(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Do(l,t,e){try{var a=l.onCaughtError;a(e.value,{componentStack:e.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Ki(l,t,e){return e=me(e),e.tag=3,e.payload={element:null},e.callback=function(){kn(l,t)},e}function Om(l){return l=me(l),l.tag=3,l}function Am(l,t,e,a){var u=e.type.getDerivedStateFromError;if(typeof u=="function"){var n=a.value;l.payload=function(){return u(n)},l.callback=function(){Do(t,e,a)}}var c=e.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(l.callback=function(){Do(t,e,a),typeof u!="function"&&(he===null?he=new Set([this]):he.add(this));var i=a.stack;this.componentDidCatch(a.value,{componentStack:i!==null?i:""})})}function dh(l,t,e,a,u){if(e.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=e.alternate,t!==null&&Qe(t,e,u,!0),e=Al.current,e!==null){switch(e.tag){case 31:case 13:case 19:return Cl===null?ac():e.alternate===null&&il===0&&(il=3),e.flags&=-257,e.flags|=65536,e.lanes=u,a===Zn?e.flags|=16384:(t=e.updateQueue,t===null?e.updateQueue=new Set([a]):t.add(a),ai(l,a,u)),!1;case 22:return e.flags|=65536,a===Zn?e.flags|=16384:(t=e.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},e.updateQueue=t):(e=t.retryQueue,e===null?t.retryQueue=new Set([a]):e.add(a)),ai(l,a,u)),!1}throw Error(b(435,e.tag))}return ai(l,a,u),ac(),!1}if(B)return t=Al.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=u,a!==ji&&(l=Error(b(422),{cause:a}),_u(it(l,e)))):(a!==ji&&(t=Error(b(423),{cause:a}),_u(it(t,e))),l=l.current.alternate,l.flags|=65536,u&=-u,l.lanes|=u,a=it(a,e),u=Ki(l.stateNode,a,u),$c(l,u),il!==4&&(il=2)),!1;var n=Error(b(520),{cause:a});if(n=it(n,e),gu===null?gu=[n]:gu.push(n),il!==4&&(il=2),t===null)return!0;a=it(a,e),e=t;do{switch(e.tag){case 3:return e.flags|=65536,l=u&-u,e.lanes|=l,l=Ki(e.stateNode,a,l),$c(e,l),!1;case 1:if(t=e.type,n=e.stateNode,!(e.flags&128)&&(typeof t.getDerivedStateFromError=="function"||n!==null&&typeof n.componentDidCatch=="function"&&(he===null||!he.has(n))))return e.flags|=65536,u&=-u,e.lanes|=u,u=Om(u),Am(u,l,e,a),$c(e,u),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var ds=Error(b(461)),dl=!1;function ml(l,t,e,a){t.child=l===null?V0(t,null,e,a):Le(t,l.child,e,a)}function po(l,t,e,a,u){e=e.render;var n=t.ref;if("ref"in a){var c={};for(var i in a)i!=="ref"&&(c[i]=a[i])}else c=a;return Xe(t),a=ls(l,t,e,c,n,u),i=ts(),l!==null&&!dl?(es(l,t,u),wt(l,t,u)):(B&&i&&Sc(t),t.flags|=1,ml(l,t,a,u),t.child)}function xo(l,t,e,a,u){if(l===null){var n=e.type;return typeof n=="function"&&!Kf(n)&&n.defaultProps===void 0&&e.compare===null?(t.tag=15,t.type=n,Cm(l,t,n,a,u)):(l=Sn(e.type,null,a,t,t.mode,u),l.ref=t.ref,l.return=t,t.child=l)}if(n=l.child,!vs(l,u)){var c=n.memoizedProps;if(e=e.compare,e=e!==null?e:Nu,e(c,a)&&l.ref===t.ref)return wt(l,t,u)}return t.flags|=1,l=Vt(n,a),l.ref=t.ref,l.return=t,t.child=l}function Cm(l,t,e,a,u){if(l!==null){var n=l.memoizedProps;if(Nu(n,a)&&l.ref===t.ref)if(dl=!1,t.pendingProps=a=n,vs(l,u))l.flags&131072&&(dl=!0);else return t.lanes=l.lanes,wt(l,t,u)}return wi(l,t,e,a,u)}function Mm(l,t,e,a){var u=a.children,n=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(t.flags&128){if(n=n!==null?n.baseLanes|e:e,l!==null){for(a=t.child=l.child,u=0;a!==null;)u=u|a.lanes|a.childLanes,a=a.sibling;a=u&~n}else a=0,t.child=null;return Uo(l,t,n,e,a)}if(e&536870912)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&Tn(t,n!==null?n.cachePool:null),n!==null?To(t,n):Gi(),Z0(t);else return a=t.lanes=536870912,Uo(l,t,n!==null?n.baseLanes|e:e,e,a)}else n!==null?(Tn(t,n.cachePool),To(t,n),ye(),t.memoizedState=null):(l!==null&&Tn(t,null),Gi(),ye());return ml(l,t,u,e),t.child}function ru(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uo(l,t,e,a,u){var n=$f();return n=n===null?null:{parent:ol._currentValue,pool:n},t.memoizedState={baseLanes:e,cachePool:n},l!==null&&Tn(t,null),Gi(),Z0(t),l!==null&&Qe(l,t,a,!0),t.childLanes=u,null}function zn(l,t){return t=_c({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function jo(l,t,e){return Le(t,l.child,null,e),l=zn(t,t.pendingProps),l.flags|=2,Kl(t),t.memoizedState=null,l}function mh(l,t,e){var a=t.pendingProps,u=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(B){if(a.mode==="hidden")return l=zn(t,a),t.lanes=536870912,l.memoizedState={baseLanes:0,cachePool:null},ru(null,l);if(Vi(t),(l=I)?(l=Cv(l,ft),l=l!==null&&l.data==="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:Te!==null?{id:Mt,overflow:Dt}:null,retryLane:536870912,hydrationErrors:null},e=j0(l),e.return=t,t.child=e,bl=t,I=null)):l=null,l===null)throw Ee(t);return t.lanes=536870912,null}return zn(t,a)}var n=l.memoizedState;if(n!==null){var c=n.dehydrated;if(Vi(t),u)if(t.flags&256)t.flags&=-257,t=jo(l,t,e);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(b(558));else if(dl||Qe(l,t,e,!1),u=(e&l.childLanes)!==0,dl||u){if(Ne.current===null){if(a=k,a!==null&&(c=u0(a,e),c!==0&&c!==n.retryLane))throw n.retryLane=c,Fe(l,c),Vl(a,l,c),ds;ac()}t=jo(l,t,e)}else l=n.treeContext,I=ot(c.nextSibling),bl=t,B=!0,de=null,ft=!1,l!==null&&H0(t,l),t=zn(t,a),t.flags|=134221824;return t}return l=Vt(l.child,{mode:a.mode,children:a.children}),l.ref=t.ref,t.child=l,l.return=t,l}function ea(l,t){var e=t.ref;if(e===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(b(284));(l===null||l.ref!==e)&&(t.flags|=4194816)}}function wi(l,t,e,a,u){return Xe(t),e=ls(l,t,e,a,void 0,u),a=ts(),l!==null&&!dl?(es(l,t,u),wt(l,t,u)):(B&&a&&Sc(t),t.flags|=1,ml(l,t,e,u),t.child)}function Ro(l,t,e,a,u,n){return Xe(t),t.updateQueue=null,e=K0(t,a,e,u),L0(l),a=ts(),l!==null&&!dl?(es(l,t,n),wt(l,t,n)):(B&&a&&Sc(t),t.flags|=1,ml(l,t,e,n),t.child)}function Ho(l,t,e,a,u){if(Xe(t),t.stateNode===null){var n=va,c=e.contextType;typeof c=="object"&&c!==null&&(n=Nl(c)),n=new e(a,n),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Li,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=a,n.state=t.memoizedState,n.refs={},Wf(t),c=e.contextType,n.context=typeof c=="object"&&c!==null?Nl(c):va,n.state=t.memoizedState,c=e.getDerivedStateFromProps,typeof c=="function"&&(Wc(t,e,c,a),n.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof n.getSnapshotBeforeUpdate=="function"||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(c=n.state,typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount(),c!==n.state&&Li.enqueueReplaceState(n,n.state,null),mu(t,a,n,u),du(),n.state=t.memoizedState),typeof n.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(l===null){n=t.stateNode;var i=t.memoizedProps,f=we(e,i);n.props=f;var m=n.context,r=e.contextType;c=va,typeof r=="object"&&r!==null&&(c=Nl(r));var g=e.getDerivedStateFromProps;r=typeof g=="function"||typeof n.getSnapshotBeforeUpdate=="function",i=t.pendingProps!==i,r||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(i||m!==c)&&Mo(t,n,a,c),ee=!1;var s=t.memoizedState;n.state=s,mu(t,a,n,u),du(),m=t.memoizedState,i||s!==m||ee?(typeof g=="function"&&(Wc(t,e,g,a),m=t.memoizedState),(f=ee||Co(t,e,f,a,s,m,c))?(r||typeof n.UNSAFE_componentWillMount!="function"&&typeof n.componentWillMount!="function"||(typeof n.componentWillMount=="function"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount=="function"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount=="function"&&(t.flags|=4194308)):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=m),n.props=a,n.state=m,n.context=c,a=f):(typeof n.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{n=t.stateNode,Yi(l,t),c=t.memoizedProps,r=we(e,c),n.props=r,g=t.pendingProps,s=n.context,m=e.contextType,f=va,typeof m=="object"&&m!==null&&(f=Nl(m)),i=e.getDerivedStateFromProps,(m=typeof i=="function"||typeof n.getSnapshotBeforeUpdate=="function")||typeof n.UNSAFE_componentWillReceiveProps!="function"&&typeof n.componentWillReceiveProps!="function"||(c!==g||s!==f)&&Mo(t,n,a,f),ee=!1,s=t.memoizedState,n.state=s,mu(t,a,n,u),du();var h=t.memoizedState;c!==g||s!==h||ee||l!==null&&l.dependencies!==null&&Xn(l.dependencies)?(typeof i=="function"&&(Wc(t,e,i,a),h=t.memoizedState),(r=ee||Co(t,e,r,a,s,h,f)||l!==null&&l.dependencies!==null&&Xn(l.dependencies))?(m||typeof n.UNSAFE_componentWillUpdate!="function"&&typeof n.componentWillUpdate!="function"||(typeof n.componentWillUpdate=="function"&&n.componentWillUpdate(a,h,f),typeof n.UNSAFE_componentWillUpdate=="function"&&n.UNSAFE_componentWillUpdate(a,h,f)),typeof n.componentDidUpdate=="function"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof n.componentDidUpdate!="function"||c===l.memoizedProps&&s===l.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||c===l.memoizedProps&&s===l.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),n.props=a,n.state=h,n.context=f,a=r):(typeof n.componentDidUpdate!="function"||c===l.memoizedProps&&s===l.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!="function"||c===l.memoizedProps&&s===l.memoizedState||(t.flags|=1024),a=!1)}return n=a,ea(l,t),a=(t.flags&128)!==0,n||a?(n=t.stateNode,e=a&&typeof e.getDerivedStateFromError!="function"?null:n.render(),t.flags|=1,l!==null&&a?(t.child=Le(t,l.child,null,u),t.child=Le(t,null,e,u)):ml(l,t,e,u),t.memoizedState=n.state,l=t.child):l=wt(l,t,u),l}function Bo(l,t,e,a){return Ve(),t.flags|=256,ml(l,t,e,a),t.child}var Ji={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $i(l){return{baseLanes:l,cachePool:Y0()}}function ki(l,t,e){return l=l!==null?l.childLanes&~e:0,t&&(l|=Jl),l}function Dm(l,t,e){var a=t.pendingProps,u=!1,n=(t.flags&128)!==0,c;if((c=n)||(c=l!==null&&l.memoizedState===null?!1:(_l.current&2)!==0),c&&(u=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,l===null){if(B){if(u?re(t):ye(),(l=I)?(l=Cv(l,ft),l=l!==null&&l.data!=="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:Te!==null?{id:Mt,overflow:Dt}:null,retryLane:536870912,hydrationErrors:null},e=j0(l),e.return=t,t.child=e,bl=t,I=null)):l=null,l===null)throw Ee(t);return Os(l)?t.lanes=32:t.lanes=536870912,null}return n=a.children,a=a.fallback,u?(ye(),u=t.mode,n=_c({mode:"hidden",children:n},u),a=Be(a,u,e,null),n.return=t,a.return=t,n.sibling=a,t.child=n,a=t.child,a.memoizedState=$i(e),a.childLanes=ki(l,c,e),t.memoizedState=Ji,ru(null,a)):(re(t),ms(t,n))}var i=l.memoizedState;if(i!==null){var f=i.dehydrated;if(f!==null)return vh(l,t,n,c,a,f,i,e)}return u?(ye(),u=a.fallback,n=t.mode,i=l.child,f=i.sibling,a=Vt(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&1206910976,f!==null?u=Vt(f,u):(u=Be(u,n,e,null),u.flags|=2),u.return=t,a.return=t,a.sibling=u,t.child=a,ru(null,a),a=t.child,u=l.child.memoizedState,u===null?u=$i(e):(n=u.cachePool,n!==null?(i=ol._currentValue,n=n.parent!==i?{parent:i,pool:i}:n):n=Y0(),u={baseLanes:u.baseLanes|e,cachePool:n}),a.memoizedState=u,a.childLanes=ki(l,c,e),t.memoizedState=Ji,ru(l.child,a)):(re(t),e=l.child,l=e.sibling,e=Vt(e,{mode:"visible",children:a.children}),e.return=t,e.sibling=null,l!==null&&(c=t.deletions,c===null?(t.deletions=[l],t.flags|=16):c.push(l)),t.child=e,t.memoizedState=null,e)}function ms(l,t){return t=_c({mode:"visible",children:t},l.mode),t.return=l,l.child=t}function _c(l,t){return l=Gl(22,l,null,t),l.lanes=0,l}function un(l,t,e){return Le(t,l.child,null,e),l=ms(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function vh(l,t,e,a,u,n,c,i){if(e)return t.flags&256?(re(t),t.flags&=-257,un(l,t,i)):t.memoizedState!==null?(ye(),t.child=l.child,t.flags|=128,null):(ye(),n=u.fallback,c=t.mode,u=_c({mode:"visible",children:u.children},c),n=Be(n,c,i,null),n.flags|=2,u.return=t,n.return=t,u.sibling=n,t.child=u,Le(t,l.child,null,i),u=t.child,u.memoizedState=$i(i),u.childLanes=ki(l,a,i),t.memoizedState=Ji,ru(null,u));if(re(t),Os(n)){if(a=n.nextSibling&&n.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(u=Error(b(419)),u.stack="",u.digest=a,_u({value:u,source:null,stack:null})),un(l,t,i)}if(dl||Qe(l,t,i,!1),a=(i&l.childLanes)!==0,dl||a){if(Ne.current!==null)return un(l,t,i);if(a=k,a!==null&&(u=u0(a,i),u!==0&&u!==c.retryLane))throw c.retryLane=u,Fe(l,u),Vl(a,l,u),ds;return Ef(n)||ac(),un(l,t,i)}return Ef(n)?(t.flags|=192,t.child=l.child,null):(l=c.treeContext,I=ot(n.nextSibling),bl=t,B=!0,de=null,ft=!1,l!==null&&H0(t,l),t=ms(t,u.children),t.flags|=134221824,t)}function Yo(l,t,e){l.lanes|=t;var a=l.alternate;a!==null&&(a.lanes|=t),bn(l.return,t,e)}function qo(l){for(var t=null;l!==null;){var e=l.alternate;e!==null&&Kn(e)===null&&(t=l),l=l.sibling}return t}function nn(l,t,e,a,u,n){var c=l.memoizedState;c===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:e,tailMode:u,treeForkCount:n}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=e,c.tailMode=u,c.treeForkCount=n)}function Fc(l){var t=l.child;for(l.child=null;t!==null;){var e=t.sibling;t.sibling=l.child,l.child=t,t=e}}function Wi(l,t,e){var a=t.pendingProps,u=a.revealOrder,n=a.tail;a=a.children;var c=_l.current;if(t.flags&128)return Au(t,c),null;var i=(c&2)!==0;if(i?(c=c&1|2,t.flags|=128):c&=1,Au(t,c),u==="backwards"&&l!==null?(Fc(l),ml(l,t,a,e),Fc(l)):ml(l,t,a,e),a=B?zu:0,!i&&l!==null&&l.flags&128)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&Yo(l,e,t);else if(l.tag===19)Yo(l,e,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(u){case"backwards":e=qo(t.child),e===null?(u=t.child,t.child=null):(u=e.sibling,e.sibling=null,Fc(t)),nn(t,!0,u,null,n,a);break;case"unstable_legacy-backwards":for(e=null,u=t.child,t.child=null;u!==null;){if(l=u.alternate,l!==null&&Kn(l)===null){t.child=u;break}l=u.sibling,u.sibling=e,e=u,u=l}nn(t,!0,e,null,n,a);break;case"together":nn(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:e=qo(t.child),e===null?(u=t.child,t.child=null):(u=e.sibling,e.sibling=null),nn(t,!1,u,e,n,a)}return t.child}function Go(l,t,e){var a=t.pendingProps;return ce(t,t.type,a.value),ml(l,t,a.children,e),t.child}function wt(l,t,e){if(l!==null&&(t.dependencies=l.dependencies),_e|=t.lanes,!(e&t.childLanes))if(l!==null){if(Qe(l,t,e,!1),(e&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(b(153));if(t.child!==null){for(l=t.child,e=Vt(l,l.pendingProps),t.child=e,e.return=t;l.sibling!==null;)l=l.sibling,e=e.sibling=Vt(l,l.pendingProps),e.return=t;e.sibling=null}return t.child}function vs(l,t){return l.lanes&t?!0:(l=l.dependencies,!!(l!==null&&Xn(l)))}function rh(l,t,e){switch(t.tag){case 3:Rn(t,t.stateNode.containerInfo),ce(t,ol,l.memoizedState.cache),Ve();break;case 27:case 5:zi(t);break;case 4:Rn(t,t.stateNode.containerInfo);break;case 10:ce(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Vi(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return re(t),t.flags|=128,null;a=Qe(l,t,e,!1);var u=t.child.childLanes;return a||e&u?Dm(l,t,e):(re(t),l=wt(l,t,e),l!==null?l.sibling:null)}re(t);break;case 19:if(t.flags&128)return Wi(l,t,e);if(u=(l.flags&128)!==0,a=(e&t.childLanes)!==0,a||(Qe(l,t,e,!1),a=(e&t.childLanes)!==0),u){if(a)return Wi(l,t,e);t.flags|=128}if(u=t.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Au(t,_l.current),a)break;return null;case 22:return t.lanes=0,Mm(l,t,e,t.pendingProps);case 24:ce(t,ol,l.memoizedState.cache)}return wt(l,t,e)}function pm(l,t,e){if(l!==null)if(l.memoizedProps!==t.pendingProps)dl=!0;else{if(!vs(l,e)&&!(t.flags&128))return dl=!1,rh(l,t,e);dl=!!(l.flags&131072)}else dl=!1,B&&t.flags&1048576&&R0(t,zu,t.index);switch(t.lanes=0,t.tag){case 16:l:{var a=t.pendingProps;if(l=xe(t.elementType),t.type=l,typeof l=="function")Kf(l)?(a=we(l,a),t.tag=1,t=Ho(null,t,l,a,e)):(t.tag=0,t=wi(null,t,l,a,e));else{if(l!=null){var u=l.$$typeof;if(u===Uf){t.tag=11,t=po(null,t,l,a,e);break l}else if(u===jf){t.tag=14,t=xo(null,t,l,a,e);break l}else if(u===At){t.tag=10,t.type=l,t=Go(null,t,e);break l}}throw t=Ei(l)||l,Error(b(306,t,""))}}return t;case 0:return wi(l,t,t.type,t.pendingProps,e);case 1:return a=t.type,u=we(a,t.pendingProps),Ho(l,t,a,u,e);case 3:l:{if(Rn(t,t.stateNode.containerInfo),l===null)throw Error(b(387));a=t.pendingProps;var n=t.memoizedState;u=n.element,Yi(l,t),mu(t,a,null,e);var c=t.memoizedState;if(a=c.cache,ce(t,ol,a),a!==n.cache&&Hi(t,[ol],e,!0),du(),a=c.element,n.isDehydrated)if(n={element:a,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){t=Bo(l,t,a,e);break l}else if(a!==u){u=it(Error(b(424)),t),_u(u),t=Bo(l,t,a,e);break l}else{switch(l=t.stateNode.containerInfo,l.nodeType){case 9:l=l.body;break;default:l=l.nodeName==="HTML"?l.ownerDocument.body:l}for(I=ot(l.firstChild),bl=t,B=!0,de=null,ft=!0,e=V0(t,null,a,e),t.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling}else{if(Ve(),a===u){t=wt(l,t,e);break l}ml(l,t,a,e)}t=t.child}return t;case 26:return ea(l,t),l===null?(e=od(t.type,null,t.pendingProps,null))?t.memoizedState=e:B||(t.stateNode=bv(t.type,t.pendingProps,oe.current,t)):t.memoizedState=od(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return zi(t),l===null&&B&&(a=t.stateNode=Mv(t.type,t.pendingProps,oe.current),bl=t,ft=!0,u=I,Ae(t.type)?(Nf=u,I=ot(a.firstChild)):I=u),ml(l,t,t.pendingProps.children,e),ea(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&B&&((u=a=I)&&(a=f1(a,t.type,t.pendingProps,ft),a!==null?(t.stateNode=a,bl=t,I=ot(a.firstChild),ft=!1,u=!0):u=!1),u||Ee(t)),zi(t),u=t.type,n=t.pendingProps,c=l!==null?l.memoizedProps:null,a=n.children,Sf(u,n)?a=null:c!==null&&Sf(u,c)&&(t.flags|=32),t.memoizedState!==null&&(u=ls(l,t,ah,null,null,e),Ya._currentValue=u),ea(l,t),ml(l,t,a,e),t.child;case 6:return l===null&&B&&((l=e=I)&&(e=s1(e,t.pendingProps,ft),e!==null?(t.stateNode=e,bl=t,I=null,l=!0):l=!1),l||Ee(t)),null;case 13:return Dm(l,t,e);case 4:return Rn(t,t.stateNode.containerInfo),a=t.pendingProps,l===null?t.child=Le(t,null,a,e):ml(l,t,a,e),t.child;case 11:return po(l,t,t.type,t.pendingProps,e);case 7:return a=t.pendingProps,ea(l,t),ml(l,t,a,e),t.child;case 8:return ml(l,t,t.pendingProps.children,e),t.child;case 12:return ml(l,t,t.pendingProps.children,e),t.child;case 10:return Go(l,t,e);case 9:return u=t.type._context,a=t.pendingProps.children,Xe(t),u=Nl(u),a=a(u),t.flags|=1,ml(l,t,a,e),t.child;case 14:return xo(l,t,t.type,t.pendingProps,e);case 15:return Cm(l,t,t.type,t.pendingProps,e);case 19:return Wi(l,t,e);case 31:return mh(l,t,e);case 22:return Mm(l,t,e,t.pendingProps);case 24:return Xe(t),a=Nl(ol),l===null?(u=$f(),u===null&&(u=k,n=Jf(),u.pooledCache=n,n.refCount++,n!==null&&(u.pooledCacheLanes|=e),u=n),t.memoizedState={parent:a,cache:u},Wf(t),ce(t,ol,u)):(l.lanes&e&&(Yi(l,t),mu(t,null,null,e),du()),u=l.memoizedState,n=t.memoizedState,u.parent!==a?(u={parent:a,cache:a},t.memoizedState=u,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=u),ce(t,ol,a)):(a=n.cache,ce(t,ol,a),a!==u.cache&&Hi(t,[ol],e,!0))),ml(l,t,t.pendingProps.children,e),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=l===null?18882560:18874368:B&&Sc(t),l!==null&&l.memoizedProps.name!==a.name?t.flags|=4194816:ea(l,t),ml(l,t,a.children,e),t.child;case 29:throw t.pendingProps}throw Error(b(156,t.tag))}function Yt(l){l.flags|=4}function Ic(l,t,e,a,u){var n;if((n=(l.mode&32)!==0)&&(n=e===null?vd(t,a):vd(t,a)&&(a.src!==e.src||a.srcSet!==e.srcSet)),n){if(l.flags|=16777216,(u&335544128)===u)if(l.stateNode.complete)l.flags|=8192;else if(nv())l.flags|=8192;else throw qe=Zn,kf}else l.flags&=-16777217}function Vo(l,t){if(t.type!=="stylesheet"||t.state.loading&4)l.flags&=-16777217;else if(l.flags|=16777216,!Uv(t))if(nv())l.flags|=8192;else throw qe=Zn,kf}function cn(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?t0():536870912,l.lanes|=t,xa|=t)}function Fa(l,t){if(!B)switch(l.tailMode){case"visible":break;case"collapsed":for(var e=l.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null;break;default:for(t=l.tail,e=null;t!==null;)t.alternate!==null&&(e=t),t=t.sibling;e===null?l.tail=null:e.sibling=null}}function F(l){var t=l.alternate!==null&&l.alternate.child===l.child,e=0,a=0;if(t)for(var u=l.child;u!==null;)e|=u.lanes|u.childLanes,a|=u.subtreeFlags&1206910976,a|=u.flags&1206910976,u.return=l,u=u.sibling;else for(u=l.child;u!==null;)e|=u.lanes|u.childLanes,a|=u.subtreeFlags,a|=u.flags,u.return=l,u=u.sibling;return l.subtreeFlags|=a,l.childLanes=e,t}function yh(l,t,e){var a=t.pendingProps;switch(wf(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return F(t),null;case 1:return F(t),null;case 3:return e=t.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Qt(ol),Ca(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(l===null||l.child===null)&&(Pe(t)?Yt(t):l===null||l.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Jc())),F(t),null;case 26:var u=t.type,n=t.memoizedState;return l===null?(Yt(t),n!==null?(F(t),Vo(t,n)):(F(t),Ic(t,u,null,a,e))):n?n!==l.memoizedState?(Yt(t),F(t),Vo(t,n)):(F(t),t.flags&=-16777217):(l=l.memoizedProps,l!==a&&Yt(t),F(t),Ic(t,u,l,a,e)),null;case 27:if(Hn(t),e=oe.current,u=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Yt(t);else{if(!a){if(t.stateNode===null)throw Error(b(166));return F(t),t.subtreeFlags&=-33554433,null}l=pt.current,Pe(t)?vo(t):(l=Mv(u,a,e),t.stateNode=l,Yt(t))}return F(t),t.subtreeFlags&=-33554433,null;case 5:if(Hn(t),u=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Yt(t);else{if(!a){if(t.stateNode===null)throw Error(b(166));return F(t),t.subtreeFlags&=-33554433,null}if(n=pt.current,Pe(t))vo(t);else{var c=pu(oe.current);switch(n){case 1:n=c.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:n=c.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":n=c.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":n=c.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":n=c.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild);break;case"select":n=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?n.multiple=!0:a.size&&(n.size=a.size);break;default:n=typeof a.is=="string"?c.createElement(u,{is:a.is}):c.createElement(u)}}n[El]=t,n[Xl]=a;l:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)n.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break l;for(;c.sibling===null;){if(c.return===null||c.return===t)break l;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=n;l:switch(Ol(n,u,a),u){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break l;case"img":a=!0;break l;default:a=!1}a&&Yt(t)}}return F(t),t.subtreeFlags&=-33554433,Ic(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,e),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==a&&Yt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(b(166));if(l=oe.current,Pe(t)){if(l=t.stateNode,e=t.memoizedProps,a=null,u=bl,u!==null)switch(u.tag){case 27:case 5:a=u.memoizedProps}l[El]=t,l=!!(l.nodeValue===e||a!==null&&a.suppressHydrationWarning===!0||gv(l.nodeValue,e)),l||Ee(t,!0)}else l=pu(l).createTextNode(a),l[El]=t,t.stateNode=l}return F(t),null;case 31:if(e=t.memoizedState,l===null||l.memoizedState!==null){if(a=Pe(t),e!==null){if(l===null){if(!a)throw Error(b(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(557));l[El]=t}else Ve(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;F(t),l=!1}else e=Jc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=e),l=!0;if(!l)return t.flags&256?(Kl(t),t):(Kl(t),null);if(t.flags&128)throw Error(b(558))}return F(t),null;case 13:if(a=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(u=Pe(t),a!==null&&a.dehydrated!==null){if(l===null){if(!u)throw Error(b(318));if(u=t.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(b(317));u[El]=t}else Ve(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;F(t),u=!1}else u=Jc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=u),u=!0;if(!u)return t.flags&256?(Kl(t),t):(Kl(t),null)}return Kl(t),t.flags&128?(t.lanes=e,t):(e=a!==null,l=l!==null&&l.memoizedState!==null,e&&(a=t.child,u=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(u=a.alternate.memoizedState.cachePool.pool),n=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),n!==u&&(a.flags|=2048)),e!==l&&e&&(t.child.flags|=8192),cn(t,t.updateQueue),F(t),null);case 4:return Ca(),l===null&&Ns(t.stateNode.containerInfo),t.flags|=67108864,F(t),null;case 10:return Qt(t.type),F(t),null;case 19:if(If(t),a=t.memoizedState,a===null)return F(t),null;if(u=(t.flags&128)!==0,n=a.rendering,n===null)if(u)Fa(a,!1);else{if(il!==0||l!==null&&l.flags&128)for(l=t.child;l!==null;){if(n=Kn(l),n!==null){for(t.flags|=128,Fa(a,!1),l=n.updateQueue,t.updateQueue=l,cn(t,l),t.subtreeFlags=0,l=e,e=t.child;e!==null;)U0(e,l),e=e.sibling;return Au(t,_l.current&1|2),B&&qt(t,a.treeForkCount),t.child}l=l.sibling}a.tail!==null&&$l()>tc&&(t.flags|=128,u=!0,Fa(a,!1),t.lanes=4194304)}else{if(!u)if(l=Kn(n),l!==null){if(t.flags|=128,u=!0,l=l.updateQueue,t.updateQueue=l,cn(t,l),Fa(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!n.alternate&&!B)return F(t),null}else 2*$l()-a.renderingStartTime>tc&&e!==536870912&&(t.flags|=128,u=!0,Fa(a,!1),t.lanes=4194304);a.isBackwards?(n.sibling=t.child,t.child=n):(l=a.last,l!==null?l.sibling=n:t.child=n,a.last=n)}if(a.tail!==null){l=a.tail;l:{for(e=l;e!==null;){if(e.alternate!==null){e=!1;break l}e=e.sibling}e=!0}return a.rendering=l,a.tail=l.sibling,a.renderingStartTime=$l(),l.sibling=null,n=_l.current,n=u?n&1|2:n&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!e||B?Au(t,n):(e=n,ll(Al,t),ll(_l,e),Cl===null&&(Cl=t)),B&&qt(t,a.treeForkCount),l}return F(t),null;case 22:case 23:return Kl(t),Ff(),a=t.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?e&536870912&&!(t.flags&128)&&(F(t),t.subtreeFlags&6&&(t.flags|=8192)):F(t),e=t.updateQueue,e!==null&&cn(t,e.retryQueue),e=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(e=l.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==e&&(t.flags|=2048),l!==null&&zl(Ye),null;case 24:return e=null,l!==null&&(e=l.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),Qt(ol),F(t),null;case 25:return null;case 30:return t.flags|=33554432,F(t),null}throw Error(b(156,t.tag))}function hh(l,t){switch(wf(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return Qt(ol),Ca(),l=t.flags,l&65536&&!(l&128)?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return Hn(t),null;case 31:if(t.memoizedState!==null){if(Kl(t),t.alternate===null)throw Error(b(340));Ve()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(Kl(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(b(340));Ve()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return If(t),l=t.flags,l&65536?(t.flags=l&-65537|128,l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null),t.flags|=4,t):null;case 4:return Ca(),null;case 10:return Qt(t.type),null;case 22:case 23:return Kl(t),Ff(),l!==null&&zl(Ye),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return Qt(ol),null;case 25:return null;default:return null}}function xm(l,t){switch(wf(t),t.tag){case 3:Qt(ol),Ca();break;case 26:case 27:case 5:Hn(t);break;case 4:Ca();break;case 31:t.memoizedState!==null&&Kl(t);break;case 13:Kl(t);break;case 19:If(t);break;case 10:Qt(t.type);break;case 22:case 23:Kl(t),Ff(),l!==null&&zl(Ye);break;case 24:Qt(ol)}}function Zu(l,t){try{var e=t.updateQueue,a=e!==null?e.lastEffect:null;if(a!==null){var u=a.next;e=u;do{if((e.tag&l)===l){a=void 0;var n=e.create,c=e.inst;a=n(),c.destroy=a}e=e.next}while(e!==u)}}catch(i){J(t,t.return,i)}}function ze(l,t,e){try{var a=t.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var n=u.next;a=n;do{if((a.tag&l)===l){var c=a.inst,i=c.destroy;if(i!==void 0){c.destroy=void 0,u=t;var f=e,m=i;try{m()}catch(r){J(u,f,r)}}}a=a.next}while(a!==n)}}catch(r){J(t,t.return,r)}}function Um(l){var t=l.updateQueue;if(t!==null){var e=l.stateNode;try{X0(t,e)}catch(a){J(l,l.return,a)}}}function jm(l,t,e){e.props=we(l.type,l.memoizedProps),e.state=l.memoizedState;try{e.componentWillUnmount()}catch(a){J(l,t,a)}}function _t(l,t){try{var e=l.ref;if(e!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:var u=l.stateNode,n=Zt(l.memoizedProps,u);(u.ref===null||u.ref.name!==n)&&(u.ref=Nv(n)),a=u.ref;break;case 7:if(l.stateNode===null){var c=new Pl(l);Ql(l.child,!1,c1,c,void 0,void 0),l.stateNode=c}a=l.stateNode;break;default:a=l.stateNode}typeof e=="function"?l.refCleanup=e(a):e.current=a}}catch(i){J(l,t,i)}}function Tl(l,t){var e=l.ref,a=l.refCleanup;if(e!==null)if(typeof a=="function")try{a()}catch(u){J(l,t,u)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(u){J(l,t,u)}else e.current=null}function Wn(l,t){if((l.tag===5||l.tag===27||l.tag===6)&&l.alternate===null&&t!==null)for(var e=0;e<t.length;e++)Av(l.stateNode,t[e])}function Qo(l){for(var t=l.return;t!==null&&(ys(t)&&Av(l.stateNode,t.stateNode),!rs(t));)t=t.return}function yu(l){for(var t=l.return;t!==null&&(ys(t)&&i1(l.stateNode,t.stateNode),!rs(t));)t=t.return}function rs(l){return l.tag===5||l.tag===3||l.tag===27}function ys(l){return l&&l.tag===7&&l.stateNode!==null}function Fi(l){var t=l.type,e=l.memoizedProps,a=l.stateNode;try{l:switch(t){case"button":case"input":case"select":case"textarea":e.autoFocus&&a.focus();break l;case"img":e.src?a.src=e.src:e.srcSet&&(a.srcset=e.srcSet)}}catch(u){J(l,l.return,u)}}function Pc(l,t,e){try{var a=l.stateNode;Xh(a,l.type,e,t),a[Xl]=t}catch(u){J(l,l.return,u)}}function Rm(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&Ae(l.type)||l.tag===4}function li(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||Rm(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&Ae(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function Ii(l,t,e,a){var u=l.tag;if(u===5||u===6)u=l.stateNode,t?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(u,t):(t=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.appendChild(u),e=e._reactRootContainer,e!=null||t.onclick!==null||(t.onclick=Ct)),Wn(l,a),V=!0;else if(u!==4&&(u===27&&(Wn(l,a),a=null,Ae(l.type)&&(e=l.stateNode,t=null)),l=l.child,l!==null))for(Ii(l,t,e,a),l=l.sibling;l!==null;)Ii(l,t,e,a),l=l.sibling}function Fn(l,t,e,a){var u=l.tag;if(u===5||u===6)u=l.stateNode,t?e.insertBefore(u,t):e.appendChild(u),Wn(l,a),V=!0;else if(u!==4&&(u===27&&(Wn(l,a),a=null,Ae(l.type)&&(e=l.stateNode)),l=l.child,l!==null))for(Fn(l,t,e,a),l=l.sibling;l!==null;)Fn(l,t,e,a),l=l.sibling}function Hm(l){var t=l.stateNode,e=l.memoizedProps;try{for(var a=l.type,u=t.attributes;u.length;)t.removeAttributeNode(u[0]);Ol(t,a,e),t[El]=l,t[Xl]=e}catch(n){J(l,l.return,n)}}var In=!1,wl=null;function Xo(l){(l.tag===30||l.subtreeFlags&33554432)&&(In=!0)}var Ot=null;function Zo(){var l=Ot;return Ot=null,l}var ql=0;function La(l,t,e,a,u){return ql=0,Bm(l.child,t,e,a,u)}function Bm(l,t,e,a,u){for(var n=!1;l!==null;){if(l.tag===5){var c=l.stateNode;if(a!==null){var i=bf(c);a.push(i),i.view&&(n=!0)}else n||bf(c).view&&(n=!0);In=!0,Tv(c,ql===0?t:t+"_"+ql,e),ql++}else(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&u||Bm(l.child,t,e,a,u)&&(n=!0));l=l.sibling}return n}function Ut(l,t){for(;l!==null;)l.tag===5?Ev(l.stateNode,l.memoizedProps):(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&t||Ut(l.child,t)),l=l.sibling}function _n(l){if(l.subtreeFlags&18874368)for(l=l.child;l!==null;){if((l.tag!==22||l.memoizedState===null)&&(_n(l),l.tag===30&&(l.flags&18874368)!==0&&l.stateNode.paired)){var t=l.memoizedProps;if(t.name==null||t.name==="auto")throw Error(b(544));var e=t.name;t=kt(t.default,t.share),t!=="none"&&(La(l,e,t,null,!1)||Ut(l.child,!1))}l=l.sibling}}function Pi(l,t){if(l.tag===30){var e=l.stateNode,a=l.memoizedProps,u=Zt(a,e),n=kt(a.default,e.paired?a.share:a.enter);n!=="none"?La(l,u,n,null,!1)?(_n(l),e.paired||t||Ua(l,a.onEnter)):Ut(l.child,!1):_n(l)}else if(l.subtreeFlags&33554432)for(l=l.child;l!==null;)Pi(l,t),l=l.sibling;else _n(l)}function lf(l){if(wl!==null&&wl.size!==0){var t=wl;if(l.subtreeFlags&18874368)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&l.flags&18874368){var e=l.memoizedProps,a=e.name;if(a!=null&&a!=="auto"){var u=t.get(a);if(u!==void 0){var n=kt(e.default,e.share);if(n!=="none"&&(La(l,a,n,null,!1)?(n=l.stateNode,u.paired=n,n.paired=u,Ua(l,e.onShare)):Ut(l.child,!1)),t.delete(a),t.size===0)break}}}lf(l)}l=l.sibling}}}function tf(l){if(l.tag===30){var t=l.memoizedProps,e=Zt(t,l.stateNode),a=wl!==null?wl.get(e):void 0,u=kt(t.default,a!==void 0?t.share:t.exit);u!=="none"&&(La(l,e,u,null,!1)?a!==void 0?(u=l.stateNode,a.paired=u,u.paired=a,wl.delete(e),Ua(l,t.onShare)):Ua(l,t.onExit):Ut(l.child,!1)),wl!==null&&lf(l)}else if(l.subtreeFlags&33554432)for(l=l.child;l!==null;)tf(l),l=l.sibling;else wl!==null&&lf(l)}function Ym(l){for(l=l.child;l!==null;){if(l.tag===30){var t=l.memoizedProps,e=Zt(t,l.stateNode);t=kt(t.default,t.update),l.flags&=-5,t!=="none"&&La(l,e,t,l.memoizedState=[],!1)}else l.subtreeFlags&33554432&&Ym(l);l=l.sibling}}function ef(l){if(l.subtreeFlags&18874368)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&l.flags&18874368){var t=l.stateNode;t.paired!==null&&(t.paired=null,Ut(l.child,!1))}ef(l)}l=l.sibling}}function On(l){if(l.tag===30)l.stateNode.paired=null,Ut(l.child,!1),ef(l);else if(l.subtreeFlags&33554432)for(l=l.child;l!==null;)On(l),l=l.sibling;else ef(l)}function qm(l){for(l=l.child;l!==null;)l.tag===30?Ut(l.child,!1):l.subtreeFlags&33554432&&qm(l),l=l.sibling}function hs(l,t,e,a,u,n,c){for(var i=!1;t!==null;){if(t.tag===5){var f=t.stateNode;if(n!==null&&ql<n.length){var m=n[ql],r=bf(f);(m.view||r.view)&&(i=!0);var g;if(g=(l.flags&4)===0)if(r.clip)g=!0;else{g=m.rect;var s=r.rect;g=g.y!==s.y||g.x!==s.x||g.height!==s.height||g.width!==s.width}g&&(l.flags|=4),r.abs?r=!m.abs:(m=m.rect,r=r.rect,r=m.height!==r.height||m.width!==r.width),r&&(l.flags|=32)}else l.flags|=32;l.flags&4&&Tv(f,ql===0?e:e+"_"+ql,u),i&&l.flags&4||(Ot===null&&(Ot=[]),Ot.push(f,ql===0?a:a+"_"+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c?l.flags|=t.flags&32:hs(l,t.child,e,a,u,n,c)&&(i=!0));t=t.sibling}return i}function Gm(l,t){for(l=l.child;l!==null;){if(l.tag===30){var e=l.memoizedProps,a=l.stateNode,u=Zt(e,a),n=kt(e.default,e.update),c;c=l.memoizedState,l.memoizedState=null,a=l;var i=l.child;ql=0,u=hs(a,i,u,u,n,c,!1),l.flags&4&&u&&Ua(l,e.onUpdate)}else l.subtreeFlags&33554432&&Gm(l);l=l.sibling}}var hl=!1,L=!1,Et=!1,ti=!1,Lo=typeof WeakSet=="function"?WeakSet:Set,gl=null,Nt=!1,uu=!1,Pn=!1,af=!1;function gh(l,t,e){if(l=l.containerInfo,hf=qa,l=_0(l),Xf(l)){if("selectionStart"in l)var a={start:l.selectionStart,end:l.selectionEnd};else l:{a=(a=l.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var n=u.anchorOffset,c=u.focusNode;u=u.focusOffset;try{a.nodeType,c.nodeType}catch{a=null;break l}var i=0,f=-1,m=-1,r=0,g=0,s=l,h=null;t:for(;;){for(var T;s!==a||n!==0&&s.nodeType!==3||(f=i+n),s!==c||u!==0&&s.nodeType!==3||(m=i+u),s.nodeType===3&&(i+=s.nodeValue.length),(T=s.firstChild)!==null;)h=s,s=T;for(;;){if(s===l)break t;if(h===a&&++r===n&&(f=i),h===c&&++g===u&&(m=i),(T=s.nextSibling)!==null)break;s=h,h=s.parentNode}s=T}a=f===-1||m===-1?null:{start:f,end:m}}else a=null}a=a||{start:0,end:0}}else a=null;for(gf={focusedElem:l,selectionRange:a},qa=!1,e=(e&335544064)===e,gl=t,t=e?9270:1024;gl!==null;){if(l=gl,e&&(a=l.deletions,a!==null))for(n=0;n<a.length;n++)e&&tf(a[n]);if(l.alternate===null&&l.flags&2)e&&Xo(l),fn(e);else{if(l.tag===22){if(a=l.alternate,l.memoizedState!==null){a!==null&&a.memoizedState===null&&e&&tf(a),fn(e);continue}else if(a!==null&&a.memoizedState!==null){e&&Xo(l),fn(e);continue}}a=l.child,l.subtreeFlags&t&&a!==null?(a.return=l,gl=a):(e&&Ym(l),fn(e))}}wl=null}function fn(l){for(;gl!==null;){var t=gl,e=l,a=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(u&1024&&a!==null){e=void 0,u=a.memoizedProps,a=a.memoizedState;var n=t.stateNode;try{var c=we(t.type,u);e=n.getSnapshotBeforeUpdate(c,a),n.__reactInternalSnapshotBeforeUpdate=e}catch(i){J(t,t.return,i)}}break;case 3:if(u&1024){if(a=t.stateNode.containerInfo,e=a.nodeType,e===9)Tf(a);else if(e===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Tf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&a!==null&&(e=Zt(a.memoizedProps,a.stateNode),u=t.memoizedProps,u=kt(u.default,u.update),u!=="none"&&La(a,e,u,a.memoizedState=[],!0));break;default:if(u&1024)throw Error(b(163))}if(a=t.sibling,a!==null){a.return=t.return,gl=a;break}gl=t.return}}function Vm(l,t,e){var a=e.flags;switch(e.tag){case 0:case 11:case 15:zt(l,e),a&4&&Zu(5,e);break;case 1:if(zt(l,e),a&4)if(l=e.stateNode,t===null)try{l.componentDidMount()}catch(c){J(e,e.return,c)}else{var u=we(e.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(u,t,l.__reactInternalSnapshotBeforeUpdate)}catch(c){J(e,e.return,c)}}a&64&&Um(e),a&512&&_t(e,e.return);break;case 3:if(zt(l,e),a&64&&(l=e.updateQueue,l!==null)){if(t=null,e.child!==null)switch(e.child.tag){case 27:case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}try{X0(l,t)}catch(c){J(e,e.return,c)}}break;case 27:t===null&&a&4&&Hm(e);case 26:case 5:zt(l,e),t===null&&a&4&&Fi(e),a&512&&_t(e,e.return);break;case 12:zt(l,e);break;case 31:zt(l,e),a&4&&Lm(l,e);break;case 13:zt(l,e),a&4&&Km(l,e),a&64&&(l=e.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(e=Dh.bind(null,e),o1(l,e))));break;case 22:if(a=e.memoizedState!==null||hl,!a){var n=t!==null&&t.memoizedState!==null||L;t=hl,u=L,hl=a,(L=n)&&!u?(a=2,e.subtreeFlags&8772&&(a|=1),rt(l,e,a)):zt(l,e),hl=t,L=u}break;case 30:zt(l,e),a&512&&_t(e,e.return);break;case 7:a&512&&_t(e,e.return);default:zt(l,e)}}function uf(l,t){for(l=l.child;l!==null;)Qm(l,t),l=l.sibling}function Qm(l,t){switch(l.tag){case 5:case 26:try{var e=l.stateNode;if(t){var a=e.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var u=l.stateNode,n=l.memoizedProps.style,c=n!=null&&n.hasOwnProperty("display")?n.display:null;u.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(f){J(l,l.return,f)}nf(l,t);break;case 6:try{l.stateNode.nodeValue=t?"":l.memoizedProps,V=!0}catch(f){J(l,l.return,f)}break;case 18:try{var i=l.stateNode;t?ud(i,!0):ud(l.stateNode,!1)}catch(f){J(l,l.return,f)}break;case 22:case 23:l.memoizedState===null&&uf(l,t);break;default:uf(l,t)}}function nf(l,t){if(l.subtreeFlags&67108864)for(l=l.child;l!==null;){l:{var e=l,a=t;switch(e.tag){case 4:Qm(e,a);break l;case 22:e.memoizedState===null&&nf(e,a);break l;default:nf(e,a)}}l=l.sibling}}function Xm(l){var t=l.alternate;t!==null&&(l.alternate=null,Xm(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&mc(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var tl=null,Bl=!1;function vt(l,t,e){for(e=e.child;e!==null;)Zm(l,t,e),e=e.sibling}function Zm(l,t,e){if(kl&&typeof kl.onCommitFiberUnmount=="function")try{kl.onCommitFiberUnmount(Bu,e)}catch{}switch(e.tag){case 26:L||Tl(e,t),vt(l,t,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!L&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:L||Tl(e,t),yu(e);var a=tl,u=Bl;Ae(e.type)&&(tl=e.stateNode,Bl=!1),vt(l,t,e),Dv(e.stateNode,e.type,e.memoizedProps),tl=a,Bl=u;break;case 5:L||Tl(e,t),yu(e);case 6:if(e.tag===6&&yu(e),a=tl,u=Bl,tl=null,vt(l,t,e),tl=a,Bl=u,tl!==null)if(Bl)try{(tl.nodeType===9?tl.body:tl.nodeName==="HTML"?tl.ownerDocument.body:tl).removeChild(e.stateNode),V=!0}catch(n){J(e,t,n)}else try{tl.removeChild(e.stateNode),V=!0}catch(n){J(e,t,n)}break;case 18:tl!==null&&(Bl?(l=tl,ad(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,e.stateNode),Ga(l)):ad(tl,e.stateNode));break;case 4:a=tl,u=Bl,tl=e.stateNode.containerInfo,Bl=!0,vt(l,t,e),tl=a,Bl=u;break;case 0:case 11:case 14:case 15:ze(2,e,t),L||ze(4,e,t),vt(l,t,e);break;case 1:L||(Tl(e,t),a=e.stateNode,typeof a.componentWillUnmount=="function"&&jm(e,t,a)),vt(l,t,e);break;case 21:vt(l,t,e);break;case 22:L=(a=L)||e.memoizedState!==null,vt(l,t,e),L=a;break;case 30:Tl(e,t),vt(l,t,e);break;case 7:L||Tl(e,t),vt(l,t,e);break;default:vt(l,t,e)}}function Lm(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{Ga(l)}catch(e){J(t,t.return,e)}}}function Km(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{Ga(l)}catch(e){J(t,t.return,e)}}function Sh(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new Lo),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new Lo),t;default:throw Error(b(435,l.tag))}}function sn(l,t){var e=Sh(l);t.forEach(function(a){if(!e.has(a)){e.add(a);var u=ph.bind(null,l,a);a.then(u,u)}})}function Dl(l,t,e){var a=t.deletions;if(a!==null)for(var u=0;u<a.length;u++){var n=a[u],c=l,i=t,f=i;l:for(;f!==null;){switch(f.tag){case 27:if(Ae(f.type)){tl=f.stateNode,Bl=!1;break l}break;case 5:tl=f.stateNode,Bl=!1;break l;case 3:case 4:tl=f.stateNode.containerInfo,Bl=!0;break l}f=f.return}if(tl===null)throw Error(b(160));Zm(c,i,n),tl=null,Bl=!1,c=n.alternate,c!==null&&(c.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wm(t,l,e),t=t.sibling}var yt=null;function wm(l,t,e){var a=l.alternate,u=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:if(u&4&&(a=l.updateQueue,a=a!==null?a.events:null,a!==null))for(var n=0;n<a.length;n++){var c=a[n];c.ref.impl=c.nextImpl}Dl(t,l,e),pl(l),u&4&&(ze(3,l,l.return),Zu(3,l),ze(5,l,l.return));break;case 1:Dl(t,l,e),pl(l),u&512&&(L||a===null||Tl(a,a.return)),u&64&&hl&&(l=l.updateQueue,l!==null&&(t=l.callbacks,t!==null&&(e=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=e===null?t:e.concat(t))));break;case 26:if(n=yt,Dl(t,l,e),pl(l),u&512&&(L||a===null||Tl(a,a.return)),u&4)if(u=a!==null?a.memoizedState:null,e=l.memoizedState,a===null)if(e===null)if(l.stateNode===null)if(hl)l.stateNode=bv(l.type,l.memoizedProps,t.containerInfo,l);else{l:{t=l.type,e=l.memoizedProps,u=n.ownerDocument||n;t:switch(t){case"title":a=u.getElementsByTagName("title")[0],(!a||a[Gu]||a[El]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=u.createElement(t),u.head.insertBefore(a,u.querySelector("head > title"))),Ol(a,t,e),a[El]=l,Sl(a),t=a;break l;case"link":if(n=md("link","href",u).get(t+(e.href||""))){for(c=0;c<n.length;c++)if(a=n[c],a.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&a.getAttribute("rel")===(e.rel==null?null:e.rel)&&a.getAttribute("title")===(e.title==null?null:e.title)&&a.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){n.splice(c,1);break t}}a=u.createElement(t),Ol(a,t,e),u.head.appendChild(a);break;case"meta":if(n=md("meta","content",u).get(t+(e.content||""))){for(c=0;c<n.length;c++)if(a=n[c],a.getAttribute("content")===(e.content==null?null:""+e.content)&&a.getAttribute("name")===(e.name==null?null:e.name)&&a.getAttribute("property")===(e.property==null?null:e.property)&&a.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&a.getAttribute("charset")===(e.charSet==null?null:e.charSet)){n.splice(c,1);break t}}a=u.createElement(t),Ol(a,t,e),u.head.appendChild(a);break;default:throw Error(b(468,t))}a[El]=l,Sl(a),t=a}l.stateNode=t}else hl||zf(n,l.type,l.stateNode);else l.stateNode=dd(n,e,l.memoizedProps);else u!==e?(u===null?(t=a.stateNode,t===null||L||t.parentNode.removeChild(t)):u.count--,e===null?hl||zf(n,l.type,l.stateNode):dd(n,e,l.memoizedProps)):e===null&&l.stateNode!==null&&Pc(l,l.memoizedProps,a.memoizedProps);break;case 27:Dl(t,l,e),pl(l),u&512&&(L||a===null||Tl(a,a.return)),a!==null&&u&4&&Pc(l,l.memoizedProps,a.memoizedProps);break;case 5:if(n=Et,Et=!1,Dl(t,l,e),Et=n,pl(l),u&512&&(L||a===null||Tl(a,a.return)),l.flags&32){t=l.stateNode;try{Da(t,""),V=!0}catch(r){J(l,l.return,r)}}u&4&&l.stateNode!=null&&(t=l.memoizedProps,Pc(l,t,a!==null?a.memoizedProps:t)),u&1024&&(ti=!0);break;case 6:if(Dl(t,l,e),pl(l),u&4){if(l.stateNode===null)throw Error(b(162));t=l.memoizedProps,e=l.stateNode;try{e.nodeValue=t,V=!0}catch(r){J(l,l.return,r)}}break;case 3:if(V=!1,Dn=null,n=yt,yt=xu(t.containerInfo),Dl(t,l,e),yt=n,pl(l),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Ga(t.containerInfo)}catch(r){J(l,l.return,r)}ti&&(ti=!1,Jm(l)),V=!1;break;case 4:u=Et,Et=hl,a=$s(),n=yt,yt=xu(l.stateNode.containerInfo),Dl(t,l,e),pl(l),yt=n,V&&uu&&(Pn=!0),V=a,Et=u;break;case 12:Dl(t,l,e),pl(l);break;case 31:Dl(t,l,e),pl(l),u&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,sn(l,t)));break;case 13:Dl(t,l,e),pl(l),l.child.flags&8192&&l.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Oc=$l()),u&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,sn(l,t)));break;case 22:n=l.memoizedState!==null,c=a!==null&&a.memoizedState!==null;var i=hl,f=L,m=Et;hl=i||n,Et=m||n,L=f||c,Dl(t,l,e),L=f,Et=m,hl=i,pl(l),u&8192&&(t=l.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,!n||a===null||c||hl||L||(t=c||L,e=hl,a=L,hl=n||hl,L=t,le(l,2),hl=e,L=a),!n&&Et||uf(l,n)),u&4&&(t=l.updateQueue,t!==null&&(e=t.retryQueue,e!==null&&(t.retryQueue=null,sn(l,e))));break;case 19:Dl(t,l,e),pl(l),u&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,sn(l,t)));break;case 30:u&512&&(L||a===null||Tl(a,a.return)),u=$s(),n=uu,c=(e&335544064)===e,i=l.memoizedProps,uu=c&&kt(i.default,i.update)!=="none",Dl(t,l,e),pl(l),c&&a!==null&&V&&(l.flags|=4),uu=n,V=u;break;case 21:break;case 7:u&512&&(L||a===null||Tl(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=l);default:Dl(t,l,e),pl(l)}}function pl(l){var t=l.flags;if(t&2){try{for(var e,a=l.return;a!==null;){if(Rm(a)){e=a;break}a=a.return}a=null;for(var u=l.return;u!==null;){if(ys(u)){var n=u.stateNode;a===null?a=[n]:a.push(n)}if(rs(u))break;u=u.return}var c=a;if(e==null)throw Error(b(160));switch(e.tag){case 27:var i=e.stateNode,f=li(l);Fn(l,f,i,c);break;case 5:var m=e.stateNode;e.flags&32&&(Da(m,""),e.flags&=-33);var r=li(l);Fn(l,r,m,c);break;case 3:case 4:var g=e.stateNode.containerInfo,s=li(l);Ii(l,s,g,c);break;default:throw Error(b(161))}}catch(h){J(l,l.return,h)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function Jm(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;Jm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,qa=!0,t.reset(),qa=!1),l=l.sibling}}function la(l,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)$m(t,l),t=t.sibling;else Gm(t)}function $m(l,t){var e=l.alternate;if(e===null)Pi(l,!1);else switch(l.tag){case 3:if(af=Nt=!1,Zo(),la(t,l),!Nt&&!Pn){if(l=Ot,l!==null)for(var a=0;a<l.length;a+=3){e=l[a];var u=l[a+1];Ev(e,l[a+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}l=t.containerInfo,l=l.nodeType===9?l.documentElement:l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName===""&&(l.style.viewTransitionName="none",l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),l.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),af=!0}Ot=null;break;case 5:la(t,l);break;case 4:a=Nt,Nt=!1,la(t,l),Nt&&(Pn=!0),Nt=a;break;case 22:l.memoizedState===null&&(e.memoizedState!==null?Pi(l,!1):la(t,l));break;case 30:a=Nt,u=Zo(),Nt=!1,la(t,l),Nt&&(l.flags|=4);var n=l.memoizedProps,c=l.stateNode;t=Zt(n,c),c=Zt(e.memoizedProps,c);var i=kt(n.default,n.update);i==="none"?t=!1:(n=e.memoizedState,e.memoizedState=null,e=l.child,ql=0,t=hs(l,e,t,c,i,n,!0),ql!==(n===null?0:n.length)&&(l.flags|=32)),l.flags&4&&t?(Ua(l,l.memoizedProps.onUpdate),Ot=u):u!==null&&(u.push.apply(u,Ot),Ot=u),Nt=l.flags&32?!0:a;break;default:la(t,l)}}function zt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Vm(l,t.alternate,t),t=t.sibling}function le(l,t){for(l=l.child;l!==null;){var e=l,a=t;switch(e.tag){case 0:case 11:case 14:case 15:ze(4,e,e.return),le(e,a);break;case 1:Tl(e,e.return);var u=e.stateNode;typeof u.componentWillUnmount=="function"&&jm(e,e.return,u),le(e,a);break;case 27:a&2&&Dv(e.stateNode,e.type,e.memoizedProps);case 5:Tl(e,e.return),e.tag!==5&&e.tag!==27||yu(e),le(e,a);break;case 6:yu(e);break;case 26:Tl(e,e.return),u=e.stateNode,e.memoizedState!==null||u===null||L||u.parentNode.removeChild(u),le(e,a);break;case 22:e.memoizedState===null&&le(e,a);break;case 30:Tl(e,e.return),le(e,a);break;case 7:Tl(e,e.return);default:le(e,a)}l=l.sibling}}function rt(l,t,e){for(e=t.subtreeFlags&8772?e:e&-2,t=t.child;t!==null;){var a=t.alternate,u=l,n=t,c=n.flags,i=(e&1)!==0;switch(n.tag){case 0:case 11:case 15:rt(u,n,e),Zu(4,n);break;case 1:if(rt(u,n,e),a=n,u=a.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(r){J(a,a.return,r)}if(a=n,u=a.updateQueue,u!==null){var f=a.stateNode;try{var m=u.shared.hiddenCallbacks;if(m!==null)for(u.shared.hiddenCallbacks=null,u=0;u<m.length;u++)Q0(m[u],f)}catch(r){J(a,a.return,r)}}i&&c&64&&Um(n),_t(n,n.return);break;case 27:e&2&&Hm(n);case 5:n.tag!==5&&n.tag!==27||Qo(n),rt(u,n,e),i&&a===null&&c&4&&Fi(n),_t(n,n.return);break;case 6:Qo(n);break;case 26:f=n.stateNode,n.memoizedState!==null||f===null||hl||zf(xu(f.ownerDocument),n.type,f),rt(u,n,e),i&&a===null&&c&4&&Fi(n),_t(n,n.return);break;case 12:rt(u,n,e);break;case 31:rt(u,n,e),i&&c&4&&Lm(u,n);break;case 13:rt(u,n,e),i&&c&4&&Km(u,n);break;case 22:n.memoizedState===null&&rt(u,n,e),_t(n,n.return);break;case 30:rt(u,n,e),_t(n,n.return);break;case 7:_t(n,n.return);default:rt(u,n,e)}t=t.sibling}}function gs(l,t){var e=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(e=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==e&&(l!=null&&l.refCount++,e!=null&&Qu(e))}function Ss(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Qu(l))}function et(l,t,e,a){var u=(e&335544064)===e;if(t.subtreeFlags&(u?10262:10256))for(t=t.child;t!==null;)km(l,t,e,a),t=t.sibling;else u&&qm(t)}function km(l,t,e,a){var u=(e&335544064)===e;u&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&On(t);var n=t.flags;switch(t.tag){case 0:case 11:case 15:et(l,t,e,a),n&2048&&Zu(9,t);break;case 1:et(l,t,e,a);break;case 3:et(l,t,e,a),u&&af&&(l=l.containerInfo,l=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,l.style.viewTransitionName==="root"&&(l.style.viewTransitionName=""),l=l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName==="none"&&(l.style.viewTransitionName="")),n&2048&&(n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&Qu(n)));break;case 12:if(n&2048){et(l,t,e,a),n=t.stateNode;try{var c=t.memoizedProps,i=c.id,f=c.onPostCommit;typeof f=="function"&&f(i,t.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(m){J(t,t.return,m)}}else et(l,t,e,a);break;case 31:et(l,t,e,a);break;case 13:et(l,t,e,a);break;case 23:break;case 22:c=t.stateNode,i=t.alternate,t.memoizedState!==null?(u&&i!==null&&i.memoizedState===null&&On(i),c._visibility&2?et(l,t,e,a):hu(l,t)):(u&&i!==null&&i.memoizedState!==null&&On(t),c._visibility&2?et(l,t,e,a):(c._visibility|=2,aa(l,t,e,a,(t.subtreeFlags&10256)!==0||!1))),n&2048&&gs(i,t);break;case 24:et(l,t,e,a),n&2048&&Ss(t.alternate,t);break;case 30:u&&(n=t.alternate,n!==null&&(Ut(n.child,!0),Ut(t.child,!0))),et(l,t,e,a);break;default:et(l,t,e,a)}}function aa(l,t,e,a,u){for(u=u&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var n=l,c=t,i=e,f=a,m=c.flags;switch(c.tag){case 0:case 11:case 15:aa(n,c,i,f,u),Zu(8,c);break;case 23:break;case 22:var r=c.stateNode;c.memoizedState!==null?r._visibility&2?aa(n,c,i,f,u):hu(n,c):(r._visibility|=2,aa(n,c,i,f,u)),u&&m&2048&&gs(c.alternate,c);break;case 24:aa(n,c,i,f,u),u&&m&2048&&Ss(c.alternate,c);break;default:aa(n,c,i,f,u)}t=t.sibling}}function hu(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var e=l,a=t,u=a.flags;switch(a.tag){case 22:hu(e,a),u&2048&&gs(a.alternate,a);break;case 24:hu(e,a),u&2048&&Ss(a.alternate,a);break;default:hu(e,a)}t=t.sibling}}var Ue=8192;function Me(l,t,e){if(l.subtreeFlags&Ue)for(l=l.child;l!==null;)Wm(l,t,e),l=l.sibling}function Wm(l,t,e){switch(l.tag){case 26:Me(l,t,e),l.flags&Ue&&(l.memoizedState!==null?_1(e,yt,l.memoizedState,l.memoizedProps):(l=l.stateNode,(t&335544128)===t&&rd(e,l)));break;case 5:Me(l,t,e),l.flags&Ue&&(l=l.stateNode,(t&335544128)===t&&rd(e,l));break;case 3:case 4:var a=yt;yt=xu(l.stateNode.containerInfo),Me(l,t,e),yt=a;break;case 22:l.memoizedState===null&&(a=l.alternate,a!==null&&a.memoizedState!==null?(a=Ue,Ue=16777216,Me(l,t,e),Ue=a):Me(l,t,e));break;case 30:if(l.flags&Ue&&(a=l.memoizedProps.name,a!=null&&a!=="auto")){var u=l.stateNode;u.paired=null,wl===null&&(wl=new Map),wl.set(a,u)}Me(l,t,e);break;default:Me(l,t,e)}}function Fm(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function Ia(l){var t=l.deletions;if(l.flags&16){if(t!==null)for(var e=0;e<t.length;e++){var a=t[e];gl=a,Pm(a,l)}Fm(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)Im(l),l=l.sibling}function Im(l){switch(l.tag){case 0:case 11:case 15:Ia(l),l.flags&2048&&ze(9,l,l.return);break;case 3:Ia(l);break;case 12:Ia(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,An(l)):Ia(l);break;default:Ia(l)}}function An(l){var t=l.deletions;if(l.flags&16){if(t!==null)for(var e=0;e<t.length;e++){var a=t[e];gl=a,Pm(a,l)}Fm(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:ze(8,t,t.return),An(t);break;case 22:e=t.stateNode,e._visibility&2&&(e._visibility&=-3,An(t));break;default:An(t)}l=l.sibling}}function Pm(l,t){for(;gl!==null;){var e=gl;switch(e.tag){case 0:case 11:case 15:ze(8,e,t);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var a=e.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Qu(e.memoizedState.cache)}if(a=e.child,a!==null)a.return=e,gl=a;else l:for(e=l;gl!==null;){a=gl;var u=a.sibling,n=a.return;if(Xm(a),a===e){gl=null;break l}if(u!==null){u.return=n,gl=u;break l}gl=n}}}var bh={getCacheForType:function(l){var t=Nl(ol),e=t.data.get(l);return e===void 0&&(e=l(),t.data.set(l,e)),e},cacheSignal:function(){return Nl(ol).controller.signal}},Th=typeof WeakMap=="function"?WeakMap:Map,X=0,k=null,q=null,G=0,K=0,Zl=null,ie=!1,Ka=!1,bs=!1,Jt=0,il=0,_e=0,Ge=0,lc=0,Jl=0,xa=0,gu=null,Yl=null,cf=!1,Oc=0,lv=0,tc=1/0,ec=null,he=null,al=0,gt=null,Je=null,xt=0,ff=0,sf=null,tv=null,_a=null,Oa=null,Aa=null,Su=0,Cn=null;function Fl(){return X&2&&G!==0?G&-G:M.T!==null?Es():n0()}function ev(){if(Jl===0)if(!(G&536870912)||B){var l=Fu;Fu<<=1,!(Fu&3932160)&&(Fu=262144),Jl=l}else Jl=536870912;return l=Al.current,l!==null&&(l.flags|=32),Jl}function Ua(l,t){if(t!=null){var e=l.stateNode,a=e.ref;a===null&&(a=e.ref=Nv(Zt(l.memoizedProps,e))),Oa===null&&(Oa=[]),Oa.push(t.bind(null,a))}}function Vl(l,t,e){(l===k&&(K===2||K===9)||l.cancelPendingCommit!==null)&&(ja(l,0),fe(l,G,Jl,!1)),qu(l,e),(!(X&2)||l!==k)&&(l===k&&(!(X&2)&&(Ge|=e),il===4&&fe(l,G,Jl,!1)),Rt(l))}function av(l,t,e){if(X&6)throw Error(b(327));var a=!e&&(t&127)===0&&(t&l.expiredLanes)===0||Yu(l,t),u=a?zh(l,t):ei(l,t,!0),n=a;do{if(u===0){Ka&&!a&&fe(l,t,0,!1);break}else{if(e=l.current.alternate,n&&!Eh(e)){u=ei(l,t,!1),n=!1;continue}if(u===2){if(n=t,l.errorRecoveryDisabledLanes&n)var c=0;else c=l.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;l:{var i=l;u=gu;var f=i.current.memoizedState.isDehydrated;if(f&&(ja(i,c).flags|=256),c=ei(i,c,!1),c!==2&&c!==6){if(bs&&!f){i.errorRecoveryDisabledLanes|=n,Ge|=n,u=4;break l}n=Yl,Yl=u,n!==null&&(Yl===null?Yl=n:Yl.push.apply(Yl,n))}u=c}if(n=!1,u!==2)continue}}if(u===1){ja(l,0),fe(l,t,0,!0);break}l:{switch(a=l,n=u,n){case 0:case 1:throw Error(b(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:fe(a,t,Jl,!ie);break l;case 2:Yl=null;break;case 3:case 5:break;default:throw Error(b(329))}if((t&62914560)===t&&(u=Oc+300-$l(),10<u)){if(fe(a,t,Jl,!ie),dc(a,0,!0)!==0)break l;xt=t,a.timeoutHandle=zs(Ko.bind(null,a,e,Yl,ec,cf,t,Jl,Ge,xa,ie,n,"Throttled",-0,0),u);break l}Ko(a,e,Yl,ec,cf,t,Jl,Ge,xa,ie,n,null,-0,0)}}break}while(!0);Rt(l)}function Ko(l,t,e,a,u,n,c,i,f,m,r,g,s,h){l.timeoutHandle=-1;var T=t.subtreeFlags,E=(n&335544064)===n;if(g=null,(E||T&8192||(T&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ct},wl=null,Wm(t,n,g),E&&(T=g,E=l.containerInfo,E=(E.nodeType===9?E:E.ownerDocument).__reactViewTransition,E!=null&&(T.count++,T.waitingForViewTransition=!0,T=Uu.bind(T),E.finished.then(T,T))),T=(n&62914560)===n?Oc-$l():(n&4194048)===n?lv-$l():0,T=O1(g,T),T!==null)){xt=n,l.cancelPendingCommit=T(Jo.bind(null,l,t,n,e,a,u,c,i,f,m,r,g,null,s,h)),fe(l,n,c,!m);return}Jo(l,t,n,e,a,u,c,i,f,m,r,g)}function Eh(l){for(var t=l;;){var e=t.tag;if((e===0||e===11||e===15)&&t.flags&16384&&(e=t.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var a=0;a<e.length;a++){var u=e[a],n=u.getSnapshot;u=u.value;try{if(!Il(n(),u))return!1}catch{return!1}}if(e=t.child,t.subtreeFlags&16384&&e!==null)e.return=t,t=e;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fe(l,t,e,a){t=l0(l,t),t&=~lc,t&=~Ge,l.suspendedLanes|=t,l.pingedLanes&=~t,a&&(l.warmLanes|=t),a=l.expirationTimes;for(var u=t;0<u;){var n=31-Wl(u),c=1<<n;a[n]=-1,u&=~c}e!==0&&e0(l,e,t)}function Ac(){return X&6?!0:(Lu(0),!1)}function Ts(){if(q!==null){if(K===0)var l=q.return;else l=q,Gt=Ie=null,as(l),Ea=null,Ou=0,l=q;for(;l!==null;)xm(l.alternate,l),l=l.return;q=null}}function ja(l,t){var e=l.timeoutHandle;return e!==-1&&(l.timeoutHandle=-1,Kh(e)),e=l.cancelPendingCommit,e!==null&&(l.cancelPendingCommit=null,e()),xt=0,Ts(),k=l,q=e=Vt(l.current,null),G=t,K=0,Zl=null,ie=!1,Ka=Yu(l,t),bs=!1,xa=Jl=lc=Ge=_e=il=0,Yl=gu=null,cf=!1,Jt=l0(l,t),hc(),e}function uv(l,t){x=null,M.H=$n,t===Za||t===bc?(t=So(),K=3):t===kf?(t=So(),K=4):K=t===ds?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Zl=t,q===null&&(il=1,kn(l,it(t,l.current)))}function nv(){var l=Al.current;return l===null?!0:(G&4194048)===G?Cl===null:(G&62914560)===G||G&536870912?l===Cl:!1}function cv(){var l=M.H;return M.H=$n,l===null?$n:l}function iv(){var l=M.A;return M.A=bh,l}function ac(){il=4,ie||(G&4194048)!==G&&Al.current!==null||(Ka=!0),!(_e&134217727)&&!(Ge&134217727)||k===null||fe(k,G,Jl,!1)}function ei(l,t,e){var a=X;X|=2;var u=cv(),n=iv();(k!==l||G!==t)&&(ec=null,ja(l,t)),t=!1;var c=il;l:do try{if(K!==0&&q!==null){var i=q,f=Zl;switch(K){case 8:Ts(),c=6;break l;case 3:case 2:case 9:case 6:Al.current===null&&(t=!0);var m=K;if(K=0,Zl=null,ha(l,i,f,m),e&&Ka){c=0;break l}break;default:m=K,K=0,Zl=null,ha(l,i,f,m)}}Nh(),c=il;break}catch(r){uv(l,r)}while(!0);return t&&l.shellSuspendCounter++,Gt=Ie=null,X=a,M.H=u,M.A=n,q===null&&(k=null,G=0,hc()),c}function Nh(){for(;q!==null;)fv(q)}function zh(l,t){var e=X;X|=2;var a=cv(),u=iv();k!==l||G!==t?(ec=null,tc=$l()+500,ja(l,t)):Ka=Yu(l,t);l:do try{if(K!==0&&q!==null){t=q;var n=Zl;t:switch(K){case 1:K=0,Zl=null,ha(l,t,n,1);break;case 2:case 9:if(go(n)){K=0,Zl=null,wo(t);break}t=function(){K!==2&&K!==9||k!==l||(K=7),Rt(l)},n.then(t,t);break l;case 3:K=7;break l;case 4:K=5;break l;case 7:go(n)?(K=0,Zl=null,wo(t)):(K=0,Zl=null,ha(l,t,n,7));break;case 5:var c=null;switch(q.tag){case 26:c=q.memoizedState;case 5:case 27:var i=q;if(c?Uv(c):i.stateNode.complete){K=0,Zl=null;var f=i.sibling;if(f!==null)q=f;else{var m=i.return;m!==null?(q=m,Cc(m)):q=null}break t}}K=0,Zl=null,ha(l,t,n,5);break;case 6:K=0,Zl=null,ha(l,t,n,6);break;case 8:Ts(),il=6;break l;default:throw Error(b(462))}}_h();break}catch(r){uv(l,r)}while(!0);return Gt=Ie=null,M.H=a,M.A=u,X=e,q!==null?0:(k=null,G=0,hc(),il)}function _h(){for(;q!==null&&!Qr();)fv(q)}function fv(l){var t=pm(l.alternate,l,Jt);l.memoizedProps=l.pendingProps,t===null?Cc(l):q=t}function wo(l){var t=l,e=t.alternate;switch(t.tag){case 15:case 0:t=Ro(e,t,t.pendingProps,t.type,void 0,G);break;case 11:t=Ro(e,t,t.pendingProps,t.type.render,t.ref,G);break;case 5:as(t);var a=t;a===bl&&(B?(Qn(a),a.tag===5&&a.stateNode!=null&&(I=a.stateNode)):(Qn(a),B=!0));default:xm(e,t),t=q=U0(t,Jt),t=pm(e,t,Jt)}l.memoizedProps=l.pendingProps,t===null?Cc(l):q=t}function ha(l,t,e,a){Gt=Ie=null,as(t),Ea=null,Ou=0;var u=t.return;try{if(dh(l,u,t,e,G)){il=1,kn(l,it(e,l.current)),q=null;return}}catch(n){if(u!==null)throw q=u,n;il=1,kn(l,it(e,l.current)),q=null;return}t.flags&32768?(B||a===1?l=!0:Ka||G&536870912?l=!1:(ie=l=!0,(a===2||a===9||a===3||a===6)&&(a=Al.current,a!==null&&a.tag===13&&(a.flags|=16384))),sv(t,l)):Cc(t)}function Cc(l){var t=l;do{if(t.flags&32768){sv(t,ie);return}l=t.return;var e=yh(t.alternate,t,Jt);if(e!==null){q=e;return}if(t=t.sibling,t!==null){q=t;return}q=t=l}while(t!==null);il===0&&(il=5)}function sv(l,t){do{var e=hh(l.alternate,l);if(e!==null){e.flags&=32767,q=e;return}if(e=l.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!t&&(l=l.sibling,l!==null)){q=l;return}q=l=e}while(l!==null);il=6,q=null}function Jo(l,t,e,a,u,n,c,i,f,m,r,g){l.cancelPendingCommit=null;do Mc();while(al!==0);if(X&6)throw Error(b(327));if(t!==null){if(t===l.current)throw Error(b(177));l===k&&(q=k=null,G=0),Je=t,gt=l,xt=e,sf=u,tv=a,Oh(l,t,e,c,i,f,g)}}function Oh(l,t,e,a,u,n,c){var i=t.lanes|t.childLanes;if(ff=i,i|=Zf,Fr(l,e,i,a,u,n),Oa=null,(e&335544064)===e?(Aa=Py(l),a=10262):(Aa=null,a=10256),t.subtreeFlags&a||t.flags&a?(l.callbackNode=null,l.callbackPriority=0,xh(Bn,function(){return vf(),null})):(l.callbackNode=null,l.callbackPriority=0),In=!1,a=(t.flags&13878)!==0,t.subtreeFlags&13878||a){a=M.T,M.T=null,u=Z.p,Z.p=2,n=X,X|=4;try{gh(l,t,e)}finally{X=n,Z.p=u,M.T=a}}al=1,In?_a=Fh(c,l.containerInfo,Aa,of,df,Ch,mf,vf,Ah):(of(),df(),mf())}function Ah(l){if(al!==0){var t=gt.onRecoverableError;t(l,{componentStack:null})}}function Ch(){al===3&&(al=0,$m(Je,gt),al=4)}function of(){if(al===1){al=0;var l=gt,t=Je,e=xt,a=(t.flags&13878)!==0;if(t.subtreeFlags&13878||a){a=M.T,M.T=null;var u=Z.p;Z.p=2;var n=X;X|=4;try{uu=Pn=!1,wm(t,l,e),e=gf;var c=_0(l.containerInfo),i=e.focusedElem,f=e.selectionRange;if(c!==i&&i&&i.ownerDocument&&z0(i.ownerDocument.documentElement,i)){if(f!==null&&Xf(i)){var m=f.start,r=f.end;if(r===void 0&&(r=m),"selectionStart"in i)i.selectionStart=m,i.selectionEnd=Math.min(r,i.value.length);else{var g=i.ownerDocument||document,s=g&&g.defaultView||window;if(s.getSelection){var h=s.getSelection(),T=i.textContent.length,E=Math.min(f.start,T),A=f.end===void 0?E:Math.min(f.end,T);!h.extend&&E>A&&(c=A,A=E,E=c);var d=fo(i,E),o=fo(i,A);if(d&&o&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==o.node||h.focusOffset!==o.offset)){var y=g.createRange();y.setStart(d.node,d.offset),h.removeAllRanges(),E>A?(h.addRange(y),h.extend(o.node,o.offset)):(y.setEnd(o.node,o.offset),h.addRange(y))}}}}for(g=[],h=i;h=h.parentNode;)h.nodeType===1&&g.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<g.length;i++){var S=g[i];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}qa=!!hf,gf=hf=null}finally{X=n,Z.p=u,M.T=a}}l.current=t,al=2}}function df(){if(al===2){al=0;var l=gt,t=Je,e=(t.flags&8772)!==0;if(t.subtreeFlags&8772||e){e=M.T,M.T=null;var a=Z.p;Z.p=2;var u=X;X|=4;try{Vm(l,t.alternate,t)}finally{X=u,Z.p=a,M.T=e}}al=3}}function mf(){if(al===4||al===3){al=0;var l=_a;_a=null,Xr();var t=gt,e=Je,a=xt,u=tv,n=(a&335544064)===a?10262:10256;if(e.subtreeFlags&n||e.flags&n?al=5:(al=0,Je=gt=null,ov(t,t.pendingLanes)),n=t.pendingLanes,n===0&&(he=null),Bf(a),e=e.stateNode,kl&&typeof kl.onCommitFiberRoot=="function")try{kl.onCommitFiberRoot(Bu,e,void 0,(e.current.flags&128)===128)}catch{}if(u!==null){e=M.T,n=Z.p,Z.p=2,M.T=null;try{for(var c=t.onRecoverableError,i=0;i<u.length;i++){var f=u[i];c(f.value,{componentStack:f.stack})}}finally{M.T=e,Z.p=n}}if(u=Oa,c=Aa,Aa=null,u!==null&&(Oa=null,c===null&&(c=[]),l!==null))for(f=0;f<u.length;f++)e=(0,u[f])(c),e!==void 0&&l.finished.finally(e);xt&3&&Mc(),Rt(t),n=t.pendingLanes,a&261930&&n&42?t===Cn?Su++:(Su=0,Cn=t):(Su=0,Cn=null),Lu(0)}}function ov(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,Qu(t)))}function Mc(){return _a!==null&&(_a.skipTransition(),_a=null),of(),df(),mf(),vf()}function vf(){if(al!==5)return!1;var l=gt,t=ff;ff=0;var e=Bf(xt),a=M.T,u=Z.p;try{Z.p=32>e?32:e,M.T=null,e=sf,sf=null;var n=gt,c=xt;if(al=0,Je=gt=null,xt=0,X&6)throw Error(b(331));var i=X;if(X|=4,Im(n.current),km(n,n.current,c,e),X=i,Lu(0,!1),kl&&typeof kl.onPostCommitFiberRoot=="function")try{kl.onPostCommitFiberRoot(Bu,n)}catch{}return!0}finally{Z.p=u,M.T=a,ov(l,t)}}function $o(l,t,e){t=it(e,t),t=Ki(l.stateNode,t,2),l=ve(l,t,2),l!==null&&(qu(l,2),Rt(l))}function J(l,t,e){if(l.tag===3)$o(l,l,e);else for(;t!==null;){if(t.tag===3){$o(t,l,e);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(he===null||!he.has(a))){l=it(e,l),e=Om(2),a=ve(t,e,2),a!==null&&(Am(e,a,t,l),qu(a,2),Rt(a));break}}t=t.return}}function ai(l,t,e){var a=l.pingCache;if(a===null){a=l.pingCache=new Th;var u=new Set;a.set(t,u)}else u=a.get(t),u===void 0&&(u=new Set,a.set(t,u));u.has(e)||(bs=!0,u.add(e),l=Mh.bind(null,l,t,e),t.then(l,l))}function Mh(l,t,e){var a=l.pingCache;a!==null&&a.delete(t),l.pingedLanes|=l.suspendedLanes&e,l.warmLanes&=~e,k===l&&(G&e)===e&&(il===4||il===3&&(G&62914560)===G&&300>$l()-Oc?X&2?lc|=e:ja(l,0):lc|=e,xa===G&&(xa=0)),Rt(l)}function dv(l,t){t===0&&(t=t0()),l=Fe(l,t),l!==null&&(qu(l,t),Rt(l))}function Dh(l){var t=l.memoizedState,e=0;t!==null&&(e=t.retryLane),dv(l,e)}function ph(l,t){var e=0;switch(l.tag){case 31:case 13:var a=l.stateNode,u=l.memoizedState;u!==null&&(e=u.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(b(314))}a!==null&&a.delete(t),dv(l,e)}function xh(l,t){return Rf(l,t)}var Ra=null,ua=null,rf=!1,uc=!1,ui=!1,se=0;function Rt(l){l!==ua&&l.next===null&&(ua===null?Ra=ua=l:ua=ua.next=l),uc=!0,rf||(rf=!0,jh())}function Lu(l,t){if(!ui&&uc){ui=!0;do for(var e=!1,a=Ra;a!==null;){if(l!==0){var u=a.pendingLanes;if(u===0)var n=0;else{var c=a.suspendedLanes,i=a.pingedLanes;n=(1<<31-Wl(42|l)+1)-1,n&=u&~(c&~i),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(e=!0,ko(a,n))}else n=G,n=dc(a,a===k?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(n&3)||Yu(a,n)||(e=!0,ko(a,n));a=a.next}while(e);ui=!1}}function Uh(){mv()}function mv(){uc=rf=!1;var l=0;se!==0&&Lh()&&(l=se);for(var t=$l(),e=null,a=Ra;a!==null;){var u=a.next,n=vv(a,t);n===0?(a.next=null,e===null?Ra=u:e.next=u,u===null&&(ua=e)):(e=a,(l!==0||n&3)&&(uc=!0)),a=u}al!==0&&al!==5||Lu(l),se!==0&&(se=0)}function vv(l,t){for(var e=l.suspendedLanes,a=l.pingedLanes,u=l.expirationTimes,n=l.pendingLanes&-62914561;0<n;){var c=31-Wl(n),i=1<<c,f=u[c];f===-1?(!(i&e)||i&a)&&(u[c]=Wr(i,t)):f<=t&&(l.expiredLanes|=i),n&=~i}if(t=k,e=G,e=dc(l,l===t?e:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,e===0||l===t&&(K===2||K===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&Hc(a),l.callbackNode=null,l.callbackPriority=0;if(!(e&3)||Yu(l,e)){if(t=e&-e,t===l.callbackPriority)return t;switch(a!==null&&Hc(a),Bf(e)){case 2:case 8:e=Id;break;case 32:e=Bn;break;case 268435456:e=Pd;break;default:e=Bn}return a=rv.bind(null,l),e=Rf(e,a),l.callbackPriority=t,l.callbackNode=e,t}return a!==null&&a!==null&&Hc(a),l.callbackPriority=2,l.callbackNode=null,2}function rv(l,t){if(al!==0&&al!==5)return l.callbackNode=null,l.callbackPriority=0,null;var e=l.callbackNode;if(Mc()&&l.callbackNode!==e)return null;var a=G;return a=dc(l,l===k?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(av(l,a,t),vv(l,$l()),l.callbackNode!=null&&l.callbackNode===e?rv.bind(null,l):null)}function ko(l,t){if(Mc())return null;av(l,t,!0)}function jh(){wh(function(){X&6?Rf(Fd,Uh):mv()})}function Es(){if(se===0){var l=Ze;l===0&&(l=Wu,Wu<<=1,!(Wu&261888)&&(Wu=256)),se=l}return se}function Wo(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:yn(l)}function Rh(l,t,e,a,u){if(t==="submit"&&e&&e.stateNode===u){var n=Wo((u[Xl]||null).action),c=a.submitter;c&&(t=(t=c[Xl]||null)?Wo(t.formAction):c.getAttribute("formAction"),t!==null&&(n=t,c=null));var i=new vc("action","action",null,a,u);l.push({event:i,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(se!==0){var f=new FormData(u,c);Zi(e,{pending:!0,data:f,method:u.method,action:n},null,f)}}else typeof n=="function"&&(i.preventDefault(),f=new FormData(u,c),Zi(e,{pending:!0,data:f,method:u.method,action:n},n,f))},currentTarget:u}]})}}for(var ni=0;ni<Ui.length;ni++){var ci=Ui[ni],Hh=ci.toLowerCase(),Bh=ci[0].toUpperCase()+ci.slice(1);St(Hh,"on"+Bh)}St(A0,"onAnimationEnd");St(C0,"onAnimationIteration");St(M0,"onAnimationStart");St("dblclick","onDoubleClick");St("focusin","onFocus");St("focusout","onBlur");St(Ky,"onTransitionRun");St(wy,"onTransitionStart");St(Jy,"onTransitionCancel");St(D0,"onTransitionEnd");Ma("onMouseEnter",["mouseout","mouseover"]);Ma("onMouseLeave",["mouseout","mouseover"]);Ma("onPointerEnter",["pointerout","pointerover"]);Ma("onPointerLeave",["pointerout","pointerover"]);ke("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ke("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ke("onBeforeInput",["compositionend","keypress","textInput","paste"]);ke("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ke("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ke("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yh=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mu));function yv(l,t){t=(t&4)!==0;for(var e=0;e<l.length;e++){var a=l[e],u=a.event;a=a.listeners;l:{var n=void 0;if(t)for(var c=a.length-1;0<=c;c--){var i=a[c],f=i.instance,m=i.currentTarget;if(i=i.listener,f!==n&&u.isPropagationStopped())break l;n=i,u.currentTarget=m;try{n(u)}catch(r){qn(r)}u.currentTarget=null,n=f}else for(c=0;c<a.length;c++){if(i=a[c],f=i.instance,m=i.currentTarget,i=i.listener,f!==n&&u.isPropagationStopped())break l;n=i,u.currentTarget=m;try{n(u)}catch(r){qn(r)}u.currentTarget=null,n=f}}}}function Y(l,t){var e=t[Ls];e===void 0&&(e=t[Ls]=new Set);var a=l+"__bubble";e.has(a)||(hv(t,l,2,!1),e.add(a))}function ii(l,t,e){var a=0;t&&(a|=4),hv(e,l,a,t)}var on="_reactListening"+Math.random().toString(36).slice(2);function Ns(l){if(!l[on]){l[on]=!0,i0.forEach(function(e){e!=="selectionchange"&&(Yh.has(e)||ii(e,!1,l),ii(e,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[on]||(t[on]=!0,ii("selectionchange",!1,t))}}function hv(l,t,e,a){switch(Gv(t)){case 2:var u=D1;break;case 8:u=p1;break;default:u=Ds}e=u.bind(null,t,e,l),u=void 0,!Mi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(u=!0),a?u!==void 0?l.addEventListener(t,e,{capture:!0,passive:u}):l.addEventListener(t,e,!0):u!==void 0?l.addEventListener(t,e,{passive:u}):l.addEventListener(t,e,!1)}function fi(l,t,e,a,u){var n=a;if(!(t&1)&&!(t&2)&&a!==null)l:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var i=a.stateNode.containerInfo;if(i===u)break;if(c===4)for(c=a.return;c!==null;){var f=c.tag;if((f===3||f===4)&&c.stateNode.containerInfo===u)return;c=c.return}for(;i!==null;){if(c=je(i),c===null)return;if(f=c.tag,f===5||f===6||f===26||f===27){a=n=c;continue l}i=i.parentNode}}a=a.return}y0(function(){var m=n,r=qf(e),g=[];l:{var s=p0.get(l);if(s!==void 0){var h=vc,T=l;switch(l){case"keypress":if(gn(e)===0)break l;case"keydown":case"keyup":h=Ey;break;case"focusin":T="focus",h=Qc;break;case"focusout":T="blur",h=Qc;break;case"beforeblur":case"afterblur":h=Qc;break;case"click":if(e.button===2)break l;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Is;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=sy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ay;break;case A0:case C0:case M0:h=my;break;case D0:h=My;break;case"scroll":case"scrollend":h=iy;break;case"wheel":h=py;break;case"copy":case"cut":case"paste":h=ry;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=lo;break;case"submit":h=_y;break;case"toggle":case"beforetoggle":h=Uy}var E=(t&4)!==0,A=!E&&(l==="scroll"||l==="scrollend"),d=E?s!==null?s+"Capture":null:s;E=[];for(var o=m,y;o!==null;){var S=o;if(y=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||y===null||d===null||(S=Tu(o,d),S!=null&&E.push(Du(o,S,y))),A)break;o=o.return}0<E.length&&(s=new h(s,T,null,e,r),g.push({event:s,listeners:E}))}}if(!(t&7)){l:{if(h=l==="mouseover"||l==="pointerover",s=l==="mouseout"||l==="pointerout",h&&e!==Ci&&(T=e.relatedTarget||e.fromElement)&&(je(T)||T[Qa]))break l;(s||h)&&(T=r.window===r?r:(h=r.ownerDocument)?h.defaultView||h.parentWindow:window,s?(h=e.relatedTarget||e.toElement,s=m,h=h?je(h):null,h!==null&&(A=Hu(h),E=h.tag,h!==A||E!==5&&E!==27&&E!==6)&&(h=null)):(s=null,h=m),s!==h&&(E=Is,S="onMouseLeave",d="onMouseEnter",o="mouse",(l==="pointerout"||l==="pointerover")&&(E=lo,S="onPointerLeave",d="onPointerEnter",o="pointer"),A=s==null?T:eu(s),y=h==null?T:eu(h),T=new E(S,o+"leave",s,e,r),T.target=A,T.relatedTarget=y,S=null,je(r)===m&&(E=new E(d,o+"enter",h,e,r),E.target=y,E.relatedTarget=A,S=E),A=S,E=s&&h?yi(s,h,qh):null,s!==null&&Fo(g,T,s,E,!1),h!==null&&A!==null&&Fo(g,A,h,E,!0)))}l:{if(s=m?eu(m):window,h=s.nodeName&&s.nodeName.toLowerCase(),h==="select"||h==="input"&&s.type==="file")var N=uo;else if(ao(s))if(E0)N=Xy;else{N=Vy;var O=Gy}else h=s.nodeName,!h||h.toLowerCase()!=="input"||s.type!=="checkbox"&&s.type!=="radio"?m&&Yf(m.elementType)&&(N=uo):N=Qy;if(N&&(N=N(l,m))){T0(g,N,e,r);break l}O&&O(l,s,m)}switch(O=m?eu(m):window,l){case"focusin":(ao(O)||O.contentEditable==="true")&&(oa=O,pi=m,fu=null);break;case"focusout":fu=pi=oa=null;break;case"mousedown":xi=!0;break;case"contextmenu":case"mouseup":case"dragend":xi=!1,so(g,e,r);break;case"selectionchange":if(Ly)break;case"keydown":case"keyup":so(g,e,r)}var z;if(Qf)l:{switch(l){case"compositionstart":var C="onCompositionStart";break l;case"compositionend":C="onCompositionEnd";break l;case"compositionupdate":C="onCompositionUpdate";break l}C=void 0}else sa?S0(l,e)&&(C="onCompositionEnd"):l==="keydown"&&e.keyCode===229&&(C="onCompositionStart");C&&(g0&&e.locale!=="ko"&&(sa||C!=="onCompositionStart"?C==="onCompositionEnd"&&sa&&(z=h0()):(ne=r,Gf="value"in ne?ne.value:ne.textContent,sa=!0)),O=nc(m,C),0<O.length&&(C=new Ps(C,l,null,e,r),g.push({event:C,listeners:O}),z?C.data=z:(z=b0(e),z!==null&&(C.data=z)))),(z=Ry?Hy(l,e):By(l,e))&&(C=nc(m,"onBeforeInput"),0<C.length&&(O=new Ps("onBeforeInput","beforeinput",null,e,r),g.push({event:O,listeners:C}),O.data=z)),Rh(g,l,m,e,r)}yv(g,t)})}function Du(l,t,e){return{instance:l,listener:t,currentTarget:e}}function nc(l,t){for(var e=t+"Capture",a=[];l!==null;){var u=l,n=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||n===null||(u=Tu(l,e),u!=null&&a.unshift(Du(l,u,n)),u=Tu(l,t),u!=null&&a.push(Du(l,u,n))),l.tag===3)return a;l=l.return}return[]}function qh(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function Fo(l,t,e,a,u){for(var n=t._reactName,c=[];e!==null&&e!==a;){var i=e,f=i.alternate,m=i.stateNode;if(i=i.tag,f!==null&&f===a)break;i!==5&&i!==26&&i!==27||m===null||(f=m,u?(m=Tu(e,n),m!=null&&c.unshift(Du(e,m,f))):u||(m=Tu(e,n),m!=null&&c.push(Du(e,m,f)))),e=e.return}c.length!==0&&l.push({event:t,listeners:c})}var Gh=/\r\n?/g,Vh=/\u0000|\uFFFD/g;function Io(l){return(typeof l=="string"?l:""+l).replace(Gh,`
`).replace(Vh,"")}function gv(l,t){return t=Io(t),Io(l)===t}function w(l,t,e,a,u,n){switch(e){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Da(l,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Da(l,""+a);else return;break;case"className":Pu(l,"class",a);break;case"tabIndex":Pu(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Pu(l,e,a);break;case"style":r0(l,a,n);return;case"data":if(t!=="object"){Pu(l,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||e!=="href")){l.removeAttribute(e);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(e);break}a=yn(a),l.setAttribute(e,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof n=="function"&&(e==="formAction"?(t!=="input"&&w(l,t,"name",u.name,u,null),w(l,t,"formEncType",u.formEncType,u,null),w(l,t,"formMethod",u.formMethod,u,null),w(l,t,"formTarget",u.formTarget,u,null)):(w(l,t,"encType",u.encType,u,null),w(l,t,"method",u.method,u,null),w(l,t,"target",u.target,u,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(e);break}a=yn(a),l.setAttribute(e,a);break;case"onClick":a!=null&&(l.onclick=Ct);return;case"onScroll":a!=null&&Y("scroll",l);return;case"onScrollEnd":a!=null&&Y("scrollend",l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(e=a.__html,e!=null){if(u.children!=null)throw Error(b(60));(n!=null?n.__html:void 0)!==e&&(l.innerHTML=e)}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}e=yn(a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,a):l.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,""):l.removeAttribute(e);break;case"capture":case"download":a===!0?l.setAttribute(e,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(e,a):l.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(e,a):l.removeAttribute(e);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(e):l.setAttribute(e,a);break;case"popover":Y("beforetoggle",l),Y("toggle",l),rn(l,"popover",a);break;case"xlinkActuate":Bt(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Bt(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Bt(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Bt(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Bt(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Bt(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Bt(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Bt(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Bt(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":rn(l,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=ny.get(e)||e,rn(l,e,a);else return}V=!0}function yf(l,t,e,a,u,n){switch(e){case"style":r0(l,a,n);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(b(61));if(e=a.__html,e!=null){if(u.children!=null)throw Error(b(60));(n!=null?n.__html:void 0)!==e&&(l.innerHTML=e)}}break;case"children":if(typeof a=="string")Da(l,a);else if(typeof a=="number"||typeof a=="bigint")Da(l,""+a);else return;break;case"onScroll":a!=null&&Y("scroll",l);return;case"onScrollEnd":a!=null&&Y("scrollend",l);return;case"onClick":a!=null&&(l.onclick=Ct);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!f0.hasOwnProperty(e))l:{if(e[0]==="o"&&e[1]==="n"&&(u=e.endsWith("Capture"),n=e.slice(2,u?e.length-7:void 0),t=l[Xl]||null,t=t!=null?t[e]:null,typeof t=="function"&&l.removeEventListener(n,t,u),typeof a=="function")){typeof t!="function"&&t!==null&&(e in l?l[e]=null:l.hasAttribute(e)&&l.removeAttribute(e)),l.addEventListener(n,a,u);break l}V=!0,e in l?l[e]=a:a===!0?l.setAttribute(e,""):rn(l,e,a)}return}V=!0}function Ol(l,t,e){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Y("error",l),Y("load",l);var a=!1,u=!1,n;for(n in e)if(e.hasOwnProperty(n)){var c=e[n];if(c!=null)switch(n){case"src":a=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:w(l,t,n,c,e,null)}}u&&w(l,t,"srcSet",e.srcSet,e,null),a&&w(l,t,"src",e.src,e,null);return;case"input":Y("invalid",l);var i=n=c=u=null,f=null,m=null;for(a in e)if(e.hasOwnProperty(a)){var r=e[a];if(r!=null)switch(a){case"name":u=r;break;case"type":c=r;break;case"checked":f=r;break;case"defaultChecked":m=r;break;case"value":n=r;break;case"defaultValue":i=r;break;case"children":case"dangerouslySetInnerHTML":if(r!=null)throw Error(b(137,t));break;default:w(l,t,a,r,e,null)}}d0(l,n,i,f,m,c,u,!1);return;case"select":Y("invalid",l),a=c=n=null;for(u in e)if(e.hasOwnProperty(u)&&(i=e[u],i!=null))switch(u){case"value":n=i;break;case"defaultValue":c=i;break;case"multiple":a=i;default:w(l,t,u,i,e,null)}t=n,e=c,l.multiple=!!a,t!=null?Sa(l,!!a,t,!1):e!=null&&Sa(l,!!a,e,!0);return;case"textarea":Y("invalid",l),n=u=a=null;for(c in e)if(e.hasOwnProperty(c)&&(i=e[c],i!=null))switch(c){case"value":a=i;break;case"defaultValue":u=i;break;case"children":n=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(b(91));break;default:w(l,t,c,i,e,null)}v0(l,a,u,n);return;case"option":for(f in e)if(e.hasOwnProperty(f)&&(a=e[f],a!=null))switch(f){case"selected":l.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:w(l,t,f,a,e,null)}return;case"dialog":Y("beforetoggle",l),Y("toggle",l),Y("cancel",l),Y("close",l);break;case"iframe":case"object":Y("load",l);break;case"video":case"audio":for(a=0;a<Mu.length;a++)Y(Mu[a],l);break;case"image":Y("error",l),Y("load",l);break;case"details":Y("toggle",l);break;case"embed":case"source":case"link":Y("error",l),Y("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in e)if(e.hasOwnProperty(m)&&(a=e[m],a!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,t));default:w(l,t,m,a,e,null)}return;default:if(Yf(t)){for(r in e)e.hasOwnProperty(r)&&(a=e[r],a!==void 0&&yf(l,t,r,a,e,void 0));return}}for(i in e)e.hasOwnProperty(i)&&(a=e[i],a!=null&&w(l,t,i,a,e,null))}var Qh={};function Xh(l,t,e,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,n=null,c=null,i=null,f=null,m=null,r=null;for(h in e){var g=e[h];if(e.hasOwnProperty(h)&&g!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":f=g;default:a.hasOwnProperty(h)||w(l,t,h,null,a,g)}}for(var s in a){var h=a[s];if(g=e[s],a.hasOwnProperty(s)&&(h!=null||g!=null))switch(s){case"type":h!==g&&(V=!0),n=h;break;case"name":h!==g&&(V=!0),u=h;break;case"checked":h!==g&&(V=!0),m=h;break;case"defaultChecked":h!==g&&(V=!0),r=h;break;case"value":h!==g&&(V=!0),c=h;break;case"defaultValue":h!==g&&(V=!0),i=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(b(137,t));break;default:h!==g&&w(l,t,s,h,a,g)}}Ai(l,c,i,f,m,r,n,u);return;case"select":h=c=i=s=null;for(n in e)if(f=e[n],e.hasOwnProperty(n)&&f!=null)switch(n){case"value":break;case"multiple":h=f;default:a.hasOwnProperty(n)||w(l,t,n,null,a,f)}for(u in a)if(n=a[u],f=e[u],a.hasOwnProperty(u)&&(n!=null||f!=null))switch(u){case"value":n!==f&&(V=!0),s=n;break;case"defaultValue":n!==f&&(V=!0),i=n;break;case"multiple":n!==f&&(V=!0),c=n;default:n!==f&&w(l,t,u,n,a,f)}t=i,e=c,a=h,s!=null?Sa(l,!!e,s,!1):!!a!=!!e&&(t!=null?Sa(l,!!e,t,!0):Sa(l,!!e,e?[]:"",!1));return;case"textarea":h=s=null;for(i in e)if(u=e[i],e.hasOwnProperty(i)&&u!=null&&!a.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:w(l,t,i,null,a,u)}for(c in a)if(u=a[c],n=e[c],a.hasOwnProperty(c)&&(u!=null||n!=null))switch(c){case"value":u!==n&&(V=!0),s=u;break;case"defaultValue":u!==n&&(V=!0),h=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(b(91));break;default:u!==n&&w(l,t,c,u,a,n)}m0(l,s,h);return;case"option":for(var T in e)if(s=e[T],e.hasOwnProperty(T)&&s!=null&&!a.hasOwnProperty(T))switch(T){case"selected":l.selected=!1;break;default:w(l,t,T,null,a,s)}for(f in a)if(s=a[f],h=e[f],a.hasOwnProperty(f)&&s!==h&&(s!=null||h!=null))switch(f){case"selected":s!==h&&(V=!0),l.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:w(l,t,f,s,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var E in e)s=e[E],e.hasOwnProperty(E)&&s!=null&&!a.hasOwnProperty(E)&&w(l,t,E,null,a,s);for(m in a)if(s=a[m],h=e[m],a.hasOwnProperty(m)&&s!==h&&(s!=null||h!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(b(137,t));break;default:w(l,t,m,s,a,h)}return;default:if(Yf(t)){for(var A in e)s=e[A],e.hasOwnProperty(A)&&s!==void 0&&!a.hasOwnProperty(A)&&yf(l,t,A,void 0,a,s);for(r in a)s=a[r],h=e[r],!a.hasOwnProperty(r)||s===h||s===void 0&&h===void 0||yf(l,t,r,s,a,h);return}}for(var d in e)s=e[d],e.hasOwnProperty(d)&&s!=null&&!a.hasOwnProperty(d)&&w(l,t,d,null,a,s);for(g in a)s=a[g],h=e[g],!a.hasOwnProperty(g)||s===h||s==null&&h==null||w(l,t,g,s,a,h)}function Po(l){switch(l){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zh(){if(typeof performance.getEntriesByType=="function"){for(var l=0,t=0,e=performance.getEntriesByType("resource"),a=0;a<e.length;a++){var u=e[a],n=u.transferSize,c=u.initiatorType,i=u.duration;if(n&&i&&Po(c)){for(c=0,i=u.responseEnd,a+=1;a<e.length;a++){var f=e[a],m=f.startTime;if(m>i)break;var r=f.transferSize,g=f.initiatorType;r&&Po(g)&&(f=f.responseEnd,c+=r*(f<i?1:(i-m)/(f-m)))}if(--a,t+=8*(n+c)/(u.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l=="number")?l:5}var hf=null,gf=null;function pu(l){return l.nodeType===9?l:l.ownerDocument}function ld(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sv(l,t){if(l===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&t==="foreignObject"?0:l}function bv(l,t,e,a){return e=pu(e).createElement(l),e[El]=a,e[Xl]=t,Ol(e,l,t),Sl(e),e}function Sf(l,t){return l==="textarea"||l==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var si=null;function Lh(){var l=window.event;return l&&l.type==="popstate"?l===si?!1:(si=l,!0):(si=null,!1)}var zs=typeof setTimeout=="function"?setTimeout:void 0,Kh=typeof clearTimeout=="function"?clearTimeout:void 0,td=typeof Promise=="function"?Promise:void 0,ed=typeof requestAnimationFrame=="function"?requestAnimationFrame:zs,wh=typeof queueMicrotask=="function"?queueMicrotask:typeof td<"u"?function(l){return td.resolve(null).then(l).catch(Jh)}:zs;function Jh(l){setTimeout(function(){throw l})}function Ae(l){return l==="head"}function ad(l,t){var e=t,a=0;do{var u=e.nextSibling;if(l.removeChild(e),u&&u.nodeType===8)if(e=u.data,e==="/$"||e==="/&"){if(a===0){l.removeChild(u),Ga(t);return}a--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")a++;else if(e==="html")di(l.ownerDocument.documentElement);else if(e==="head"){e=l.ownerDocument.head,di(e);for(var n=e.firstChild;n;){var c=n.nextSibling,i=n.nodeName;n[Gu]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&n.rel.toLowerCase()==="stylesheet"||e.removeChild(n),n=c}}else e==="body"&&di(l.ownerDocument.body);e=u}while(e);Ga(t)}function ud(l,t){var e=l;l=0;do{var a=e.nextSibling;if(e.nodeType===1?t?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(t?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),a&&a.nodeType===8)if(e=a.data,e==="/$"){if(l===0)break;l--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||l++;e=a}while(e)}function Tv(l,t,e){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,l.style.viewTransitionName=t,e!=null&&(l.style.viewTransitionClass=e),e=getComputedStyle(l),e.display==="inline"){if(t=l.getClientRects(),t.length===1)var a=1;else for(var u=a=0;u<t.length;u++){var n=t[u];0<n.width&&0<n.height&&a++}a===1&&(l=l.style,l.display=t.length===1?"inline-block":"block",l.marginTop="-"+e.paddingTop,l.marginBottom="-"+e.paddingBottom)}}function Ev(l,t){l=l.style,t=t.style;var e=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;l.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,l.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),l.display==="inline-block"&&(t==null?l.display=l.margin="":(e=t.display,l.display=e==null||typeof e=="boolean"?"":e,e=t.margin,e!=null?l.margin=e:(e=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],l.marginTop=e==null||typeof e=="boolean"?"":e,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],l.marginBottom=t==null||typeof t=="boolean"?"":t)))}function $h(l,t,e){return e=e.ownerDocument.defaultView,{rect:l,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=l.bottom&&0<=l.right&&l.top<=e.innerHeight&&l.left<=e.innerWidth}}function bf(l){var t=l.getBoundingClientRect(),e=getComputedStyle(l);return $h(t,e,l)}function kh(l){return l.documentElement.clientHeight}function Wh(l){this.addEventListener("load",l),this.addEventListener("error",l)}function Fh(l,t,e,a,u,n,c,i,f){var m=t.nodeType===9?t:t.ownerDocument;try{var r=m.startViewTransition({update:function(){var s=m.defaultView,h=s.navigation&&s.navigation.transition,T=m.fonts.status;a();var E=[];if(T==="loaded"&&(kh(m),m.fonts.status==="loading"&&E.push(m.fonts.ready)),T=E.length,l!==null)for(var A=l.suspenseyImages,d=0,o=0;o<A.length;o++){var y=A[o];if(!y.complete){var S=y.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<s.innerHeight&&S.left<s.innerWidth){if(d+=jv(y),d>pn){E.length=T;break}y=new Promise(Wh.bind(y)),E.push(y)}}}if(0<E.length)return s=Promise.race([Promise.all(E),new Promise(function(N){return setTimeout(N,500)})]).then(u,u),(h?Promise.allSettled([h.finished,s]):s).then(n,n);if(u(),h)return h.finished.then(n,n);n()},types:e});m.__reactViewTransition=r;var g=[];return r.ready.then(function(){for(var s=m.documentElement.getAnimations({subtree:!0}),h=0;h<s.length;h++){var T=s[h],E=T.effect,A=E.pseudoElement;if(A!=null&&A.startsWith("::view-transition")){g.push(T),T=E.getKeyframes();for(var d=A=void 0,o=!0,y=0;y<T.length;y++){var S=T[y],N=S.width;if(A===void 0)A=N;else if(A!==N){o=!1;break}if(N=S.height,d===void 0)d=N;else if(d!==N){o=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}o&&A!==void 0&&d!==void 0&&(E.setKeyframes(T),o=getComputedStyle(E.target,E.pseudoElement),o.width!==A||o.height!==d)&&(o=T[0],o.width=A,o.height=d,o=T[T.length-1],o.width=A,o.height=d,E.setKeyframes(T))}}c()},function(s){m.__reactViewTransition===r&&(m.__reactViewTransition=null);try{if(typeof s=="object"&&s!==null)switch(s.name){case"InvalidStateError":(s.message==="View transition was skipped because document visibility state is hidden."||s.message==="Skipping view transition because document visibility state has become hidden."||s.message==="Skipping view transition because viewport size changed."||s.message==="Transition was aborted because of invalid state")&&(s=null)}s!==null&&f(s)}finally{a(),u(),c()}}),r.finished.finally(function(){for(var s=0;s<g.length;s++)g[s].cancel();m.__reactViewTransition===r&&(m.__reactViewTransition=null),i()}),r}catch{return a(),u(),c(),null}}function Re(l,t){this._scope=document.documentElement,this._selector="::view-transition-"+l+"("+t+")"}Re.prototype.animate=function(l,t){return t=typeof t=="number"?{duration:t}:W({},t),t.pseudoElement=this._selector,this._scope.animate(l,t)};Re.prototype.getAnimations=function(){for(var l=this._scope,t=this._selector,e=l.getAnimations({subtree:!0}),a=[],u=0;u<e.length;u++){var n=e[u].effect;n!==null&&n.target===l&&n.pseudoElement===t&&a.push(e[u])}return a};Re.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Nv(l){return{name:l,group:new Re("group",l),imagePair:new Re("image-pair",l),old:new Re("old",l),new:new Re("new",l)}}function Pl(l){this._fragmentFiber=l,this._observers=this._eventListeners=null}Pl.prototype.addEventListener=function(l,t,e){var a=null,u=null;if(!(e!=null&&typeof e!="boolean"&&(a=e.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var n=this._eventListeners;if(zv(n,l,t,e)===-1){var c=this,i=t;e!=null&&typeof e!="boolean"&&e.once===!0&&(i=function(f){c.removeEventListener(l,t,e),typeof t=="function"?t.call(this,f):t.handleEvent(f)}),a!==null&&(u=c.removeEventListener.bind(c,l,t,e),a.addEventListener("abort",u,{once:!0}),u=a.removeEventListener.bind(a,"abort",u)),a=Ha(e),n.push({type:l,listener:t,optionsOrUseCapture:e,attachedListener:i,cleanup:u}),Ql(this._fragmentFiber.child,!1,Ih,l,i,a)}this._eventListeners=n}};function Ih(l,t,e,a){return vl(l).addEventListener(t,e,a),!1}Pl.prototype.removeEventListener=function(l,t,e){var a=this._eventListeners;if(a!==null&&(t=zv(a,l,t,e),t!==-1)){var u=a[t];e=u.attachedListener;var n=u.cleanup;u=Ha(u.optionsOrUseCapture),Ql(this._fragmentFiber.child,!1,Ph,l,e,u),a.splice(t,1),n!==null&&n()}};function Ph(l,t,e,a){return vl(l).removeEventListener(t,e,a),!1}function Ha(l){return l!=null&&typeof l!="boolean"&&(l.once===!0||l.signal instanceof AbortSignal)?{capture:l.capture,passive:l.passive}:l}function nd(l){return l==null?"c=0":typeof l=="boolean"?"c="+(l?"1":"0"):"c="+(l.capture?"1":"0")}function zv(l,t,e,a){if(l.length===0)return-1;a=nd(a);for(var u=0;u<l.length;u++){var n=l[u];if(n.type===t&&n.listener===e&&nd(n.optionsOrUseCapture)===a)return u}return-1}Pl.prototype.dispatchEvent=function(l){var t=$e(this._fragmentFiber);if(t===null)return!0;t=vl(t);var e=this._eventListeners;if(e!==null&&0<e.length||!l.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(e)for(var u=0;u<e.length;u++){var n=e[u];a.addEventListener(n.type,n.attachedListener,Ha(n.optionsOrUseCapture))}if(t.appendChild(a),l=a.dispatchEvent(l),e)for(u=0;u<e.length;u++)n=e[u],a.removeEventListener(n.type,n.attachedListener,Ha(n.optionsOrUseCapture));return t.removeChild(a),l}return t.dispatchEvent(l)};Pl.prototype.focus=function(l){Ql(this._fragmentFiber.child,!0,_v,l,void 0,void 0)};function _v(l,t){return l.tag===6?!1:(l=vl(l),d1(l,t))}Pl.prototype.focusLast=function(l){var t=[];Ql(this._fragmentFiber.child,!0,_s,t,void 0,void 0);for(var e=t.length-1;0<=e&&!_v(t[e],l);e--);};function _s(l,t){return t.push(l),!1}Pl.prototype.blur=function(){var l=$e(this._fragmentFiber);l!==null&&(l=vl(l),l=pu(l).activeElement,l!==null&&Ql(this._fragmentFiber.child,!1,l1,l,void 0,void 0))};function l1(l,t){return l.tag===6?!1:(l=vl(l),l===t||l.contains(t)?(t.blur(),!0):!1)}Pl.prototype.observeUsing=function(l){this._observers===null&&(this._observers=new Set),this._observers.add(l),Ql(this._fragmentFiber.child,!1,t1,l,void 0,void 0)};function t1(l,t){return l.tag===6||(l=vl(l),t.observe(l)),!1}Pl.prototype.unobserveUsing=function(l){var t=this._observers;if(t!==null&&t.has(l)){t.delete(l),Ql(this._fragmentFiber.child,!1,e1,l,void 0,void 0);for(var e=t=0;e<ht.length;e++){var a=ht[e];a.fragmentInstance===this&&a.observer===l?l.unobserve(a.instance):ht[t++]=a}ht.length=t}};function e1(l,t){return l.tag===6||(l=vl(l),t.unobserve(l)),!1}var ht=[],oi=!1;function a1(l,t,e){ht.push({fragmentInstance:l,observer:t,instance:e}),oi||(oi=!0,m1(function(){oi=!1;var a=ht;ht=[];for(var u=0;u<a.length;u++){var n=a[u];n.observer.unobserve(n.instance)}}))}Pl.prototype.getClientRects=function(){var l=[];return Ql(this._fragmentFiber.child,!1,u1,l,void 0,void 0),l};function u1(l,t){if(l.tag===6){l=l.stateNode;var e=l.ownerDocument.createRange();e.selectNodeContents(l),t.push.apply(t,e.getClientRects())}else l=vl(l),t.push.apply(t,l.getClientRects());return!1}Pl.prototype.getRootNode=function(l){var t=$e(this._fragmentFiber);return t===null?this:vl(t).getRootNode(l)};Pl.prototype.compareDocumentPosition=function(l){var t=$e(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];Ql(this._fragmentFiber.child,!1,_s,e,void 0,void 0);var a=vl(t);if(e.length===0){if(e=a,qs(this._fragmentFiber)){l:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break l}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(e=t)}t=this._fragmentFiber;var u=a=e.compareDocumentPosition(l);return e===l?u=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=Jd(t)[1],e===null?u=Node.DOCUMENT_POSITION_PRECEDING:(l=vl(e).compareDocumentPosition(l),u=l===0||l&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=vl(e[0]),u=vl(e[e.length-1]);var n=qs(this._fragmentFiber)?t.parentElement:a;if(n==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=n.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,n=n.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=t.compareDocumentPosition(l),i=u.compareDocumentPosition(l),f=c&Node.DOCUMENT_POSITION_CONTAINED_BY||i&Node.DOCUMENT_POSITION_CONTAINED_BY;return i=a&&n&&c&Node.DOCUMENT_POSITION_FOLLOWING&&i&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===l||n&&u===l||f||i?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===l||!n&&u===l?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||n1(t,this._fragmentFiber,e[0],e[e.length-1],l)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function n1(l,t,e,a,u){var n=je(u);if(l&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!n)l:{for(;n!==null;){if(n.tag===7&&(n===t||n.alternate===t)){e=!0;break l}n=n.return}e=!1}return e}if(l&Node.DOCUMENT_POSITION_CONTAINS){if(n===null)return n=u.ownerDocument,u===n||u===n.documentElement||u===n.body;l:{for(n=t,t=$e(t);n!==null;){if(!(n.tag!==5&&n.tag!==3&&n.tag!==27||n!==t&&n.alternate!==t)){n=!0;break l}n=n.return}n=!1}return n}return l&Node.DOCUMENT_POSITION_PRECEDING?((t=!!n)&&!(t=n===e)&&(t=yi(e,n,Gs),t===null?t=!1:(Ql(t,!0,jr,n,e),n=na,na=null,t=n!==null)),t):l&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!n)&&!(t=n===a)&&(t=yi(a,n,Gs),t===null?t=!1:(Ql(t,!0,Rr,n,a),n=na,ri=na=null,t=n!==null)),t):!1}function cd(l,t){var e=l.ownerDocument.createRange();e.selectNodeContents(l),l=e.getBoundingClientRect(),window.scrollTo(window.scrollX+l.left,t?window.scrollY+l.top:window.scrollY+l.bottom-window.innerHeight)}Pl.prototype.scrollIntoView=function(l){if(typeof l=="object")throw Error(b(566));var t=[];Ql(this._fragmentFiber.child,!1,_s,t,void 0,void 0);var e=l!==!1;if(t.length===0){var a=Jd(this._fragmentFiber);if(a=e?a[1]||a[0]||$e(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){l=vl(a),cd(l,e);return}if(a=vl(a),a.nodeType!==9){if(a.nodeType===11){e="host"in a?a.host:null,e!==null&&e.scrollIntoView(l);return}a.scrollIntoView(l)}}for(a=e?t.length-1:0;a!==(e?-1:t.length);){var u=t[a];u.tag===6?(u=vl(u),cd(u,e)):vl(u).scrollIntoView(l),a+=e?-1:1}};function c1(l,t){return l=vl(l),Ov(l,t),!1}function Ov(l,t){l.reactFragments==null&&(l.reactFragments=new Set),l.reactFragments.add(t)}function Av(l,t){var e=t._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var u=e[a];l.addEventListener(u.type,u.attachedListener,Ha(u.optionsOrUseCapture))}l.nodeType!==3&&(e=t._observers,e!==null&&e.forEach(function(n){for(var c=0,i=0;i<ht.length;i++){var f=ht[i];(f.fragmentInstance!==t||f.observer!==n||f.instance!==l)&&(ht[c++]=f)}ht.length=c,n.observe(l)}),Ov(l,t))}function i1(l,t){var e=t._eventListeners;if(e!==null)for(var a=0;a<e.length;a++){var u=e[a];l.removeEventListener(u.type,u.attachedListener,Ha(u.optionsOrUseCapture))}l.nodeType!==3&&(e=t._observers,e!==null&&e.forEach(function(n){typeof n.rootMargin=="string"?a1(t,n,l):n.unobserve(l)}),l.reactFragments!=null&&l.reactFragments.delete(t))}function Tf(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var e=t;switch(t=t.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":Tf(e),mc(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}l.removeChild(e)}}function f1(l,t,e,a){for(;l.nodeType===1;){var u=e;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[Gu])switch(t){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(n=l.getAttribute("rel"),n==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(n!==u.rel||l.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||l.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||l.getAttribute("title")!==(u.title==null?null:u.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(n=l.getAttribute("src"),(n!==(u.src==null?null:u.src)||l.getAttribute("type")!==(u.type==null?null:u.type)||l.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&n&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(t==="input"&&l.type==="hidden"){var n=u.name==null?null:""+u.name;if(u.type==="hidden"&&l.getAttribute("name")===n)return l}else return l;if(l=ot(l.nextSibling),l===null)break}return null}function s1(l,t,e){if(t==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!e||(l=ot(l.nextSibling),l===null))return null;return l}function Cv(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!t||(l=ot(l.nextSibling),l===null))return null;return l}function Ef(l){return l.data==="$?"||l.data==="$~"}function Os(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState!=="loading"}function o1(l,t){var e=l.ownerDocument;if(l.data==="$~")l._reactRetry=t;else if(l.data!=="$?"||e.readyState!=="loading")t();else{var a=function(){t(),e.removeEventListener("DOMContentLoaded",a)};e.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function ot(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return l}var Nf=null;function id(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var e=l.data;if(e==="/$"||e==="/&"){if(t===0)return ot(l.nextSibling);t--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||t++}l=l.nextSibling}return null}function fd(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var e=l.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(t===0)return l;t--}else e!=="/$"&&e!=="/&"||t++}l=l.previousSibling}return null}function d1(l,t){function e(){a=!0}if(l.ownerDocument.activeElement===l)return!0;var a=!1;try{l.ownerDocument.addEventListener("focus",e,!0),(l.focus||HTMLElement.prototype.focus).call(l,t)}finally{l.ownerDocument.removeEventListener("focus",e,!0)}return a}function m1(l){ed(function(){ed(function(t){return l(t)})})}function Mv(l,t,e){switch(t=pu(e),l){case"html":if(l=t.documentElement,!l)throw Error(b(452));return l;case"head":if(l=t.head,!l)throw Error(b(453));return l;case"body":if(l=t.body,!l)throw Error(b(454));return l;default:throw Error(b(451))}}function Dv(l,t,e){for(var a in e){var u=e[a];e.hasOwnProperty(a)&&u!=null&&w(l,t,a,null,Qh,u)}e.dangerouslySetInnerHTML!=null&&(l.textContent=""),l.onclick===Ct&&(l.onclick=null),mc(l)}function di(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);mc(l)}var dt=new Map,sd=new Set;function xu(l){if(typeof l.getRootNode=="function"){var t=l.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return l.nodeType===9?l:l.ownerDocument}var Wt=Z.d;Z.d={f:v1,r:r1,D:y1,C:h1,L:g1,m:S1,X:T1,S:b1,M:E1};function v1(){var l=Wt.f(),t=Ac();return l||t}function r1(l){var t=Xa(l);t!==null&&t.tag===5&&t.type==="form"?rm(t):Wt.r(l)}var wa=typeof document>"u"?null:document;function pv(l,t,e){var a=wa;if(a&&typeof t=="string"&&t){var u=ct(t);u='link[rel="'+l+'"][href="'+u+'"]',typeof e=="string"&&(u+='[crossorigin="'+e+'"]'),sd.has(u)||(sd.add(u),l={rel:l,crossOrigin:e,href:t},a.querySelector(u)===null&&(t=a.createElement("link"),Ol(t,"link",l),Sl(t),a.head.appendChild(t)))}}function y1(l){Wt.D(l),pv("dns-prefetch",l,null)}function h1(l,t){Wt.C(l,t),pv("preconnect",l,t)}function g1(l,t,e){Wt.L(l,t,e);var a=wa;if(a&&l&&t){var u='link[rel="preload"][as="'+ct(t)+'"]';t==="image"&&e&&e.imageSrcSet?(u+='[imagesrcset="'+ct(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(u+='[imagesizes="'+ct(e.imageSizes)+'"]')):u+='[href="'+ct(l)+'"]';var n=u;switch(t){case"style":n=Ba(l);break;case"script":n=Ja(l)}if(!(dt.has(n)||(l=W({rel:"preload",href:t==="image"&&e&&e.imageSrcSet?void 0:l,as:t},e),dt.set(n,l),a.querySelector(u)!==null||t==="style"&&a.querySelector(Ku(n))||t==="script"&&a.querySelector(wu(n))))){var c=a.createElement("link");Ol(c,"link",l),t==="style"&&(c[Yn]=!0,c.onload=c.onerror=function(){c0(c)}),Sl(c),a.head.appendChild(c)}}}function S1(l,t){Wt.m(l,t);var e=wa;if(e&&l){var a=t&&typeof t.as=="string"?t.as:"script",u='link[rel="modulepreload"][as="'+ct(a)+'"][href="'+ct(l)+'"]',n=u;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":n=Ja(l)}if(!dt.has(n)&&(l=W({rel:"modulepreload",href:l},t),dt.set(n,l),e.querySelector(u)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(wu(n)))return}a=e.createElement("link"),Ol(a,"link",l),Sl(a),e.head.appendChild(a)}}}function b1(l,t,e){Wt.S(l,t,e);var a=wa;if(a&&l){var u=ga(a).hoistableStyles,n=Ba(l);t=t||"default";var c=u.get(n);if(!c){var i={loading:0,preload:null};if(c=a.querySelector(Ku(n)))i.loading=5;else{l=W({rel:"stylesheet",href:l,"data-precedence":t},e),(e=dt.get(n))&&As(l,e);var f=c=a.createElement("link");Sl(f),Ol(f,"link",l),f._p=new Promise(function(m,r){f.onload=m,f.onerror=r}),f.addEventListener("load",function(){i.loading|=1}),f.addEventListener("error",function(){i.loading|=2}),i.loading|=4,Mn(c,t,a)}c={type:"stylesheet",instance:c,count:1,state:i},u.set(n,c)}}}function T1(l,t){Wt.X(l,t);var e=wa;if(e&&l){var a=ga(e).hoistableScripts,u=Ja(l),n=a.get(u);n||(n=e.querySelector(wu(u)),n||(l=W({src:l,async:!0},t),(t=dt.get(u))&&Cs(l,t),n=e.createElement("script"),Sl(n),Ol(n,"link",l),e.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(u,n))}}function E1(l,t){Wt.M(l,t);var e=wa;if(e&&l){var a=ga(e).hoistableScripts,u=Ja(l),n=a.get(u);n||(n=e.querySelector(wu(u)),n||(l=W({src:l,async:!0,type:"module"},t),(t=dt.get(u))&&Cs(l,t),n=e.createElement("script"),Sl(n),Ol(n,"link",l),e.head.appendChild(n)),n={type:"script",instance:n,count:1,state:null},a.set(u,n))}}function od(l,t,e,a){var u=(u=oe.current)?xu(u):null;if(!u)throw Error(b(446));switch(l){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=Ba(e.href),t=ga(u).hoistableStyles,a=t.get(e),a||(a={type:"style",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){l=Ba(e.href);var n=ga(u).hoistableStyles,c=n.get(l);if(c||(u=u.ownerDocument||u,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},n.set(l,c),(n=u.querySelector(Ku(l)))?n._p||(c.instance=n,c.state.loading=5):(n=dt.get(l),n||(n={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},dt.set(l,n)),N1(u,l,n,c.state))),t&&a===null)throw Error(b(528,""));return c}if(t&&a!==null)throw Error(b(529,""));return null;case"script":return t=e.async,e=e.src,typeof e=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(e=Ja(e),t=ga(u).hoistableScripts,a=t.get(e),a||(a={type:"script",instance:null,count:0,state:null},t.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,l))}}function Ba(l){return'href="'+ct(l)+'"'}function Ku(l){return'link[rel="stylesheet"]['+l+"]"}function xv(l){return W({},l,{"data-precedence":l.precedence,precedence:null})}function N1(l,t,e,a){if(t=l.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yn]!==!0){a.loading=1;return}}else t=l.createElement("link"),t[Yn]=!0,t.onload=t.onerror=c0.bind(null,t),Ol(t,"link",e),Sl(t),l.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Ja(l){return'[src="'+ct(l)+'"]'}function wu(l){return"script[async]"+l}function dd(l,t,e){if(t.count++,t.instance===null)switch(t.type){case"style":var a=l.querySelector('style[data-href~="'+ct(e.href)+'"]');if(a)return t.instance=a,Sl(a),a;var u=W({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),Sl(a),Ol(a,"style",u),Mn(a,e.precedence,l),t.instance=a;case"stylesheet":u=Ba(e.href);var n=l.querySelector(Ku(u));if(n)return t.state.loading|=4,t.instance=n,Sl(n),n;a=xv(e),(u=dt.get(u))&&As(a,u),n=(l.ownerDocument||l).createElement("link"),Sl(n);var c=n;return c._p=new Promise(function(i,f){c.onload=i,c.onerror=f}),Ol(n,"link",a),t.state.loading|=4,Mn(n,e.precedence,l),t.instance=n;case"script":return n=Ja(e.src),(u=l.querySelector(wu(n)))?(t.instance=u,Sl(u),u):(a=e,(u=dt.get(n))&&(a=W({},e),Cs(a,u)),l=l.ownerDocument||l,u=l.createElement("script"),Sl(u),Ol(u,"link",a),l.head.appendChild(u),t.instance=u);case"void":return null;default:throw Error(b(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(a=t.instance,t.state.loading|=4,Mn(a,e.precedence,l));return t.instance}function Mn(l,t,e){for(var a=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=a.length?a[a.length-1]:null,n=u,c=0;c<a.length;c++){var i=a[c];if(i.dataset.precedence===t)n=i;else if(n!==u)break}n?n.parentNode.insertBefore(l,n.nextSibling):(t=e.nodeType===9?e.head:e,t.insertBefore(l,t.firstChild))}function As(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function Cs(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var Dn=null;function md(l,t,e){if(Dn===null){var a=new Map,u=Dn=new Map;u.set(e,a)}else u=Dn,a=u.get(e),a||(a=new Map,u.set(e,a));if(a.has(l))return a;for(a.set(l,null),e=e.getElementsByTagName(l),u=0;u<e.length;u++){var n=e[u];if(!(n[Gu]||n[El]||l==="link"&&n.getAttribute("rel")==="stylesheet")&&n.namespaceURI!=="http://www.w3.org/2000/svg"){var c=n.getAttribute(t)||"";c=l+c;var i=a.get(c);i?i.push(n):a.set(c,[n])}}return a}function zf(l,t,e){l=l.ownerDocument||l,l.head.insertBefore(e,t==="title"?l.querySelector("head > title"):null)}function z1(l,t,e){if(e===1||t.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return l=t.disabled,typeof t.precedence=="string"&&l==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function vd(l,t){return l==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Uv(l){return!(l.type==="stylesheet"&&!(l.state.loading&3))}function jv(l){return(l.width||100)*(l.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function rd(l,t){typeof t.decode=="function"&&(l.imgCount++,t.complete||(l.imgBytes+=jv(t),l.suspenseyImages.push(t)),l=A1.bind(l),t.decode().then(l,l))}function _1(l,t,e,a){if(e.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var u=Ba(a.href),n=t.querySelector(Ku(u));if(n){t=n._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(l.count++,l=Uu.bind(l),t.then(l,l)),e.state.loading|=4,e.instance=n,Sl(n);return}n=t.ownerDocument||t,a=xv(a),(u=dt.get(u))&&As(a,u),n=n.createElement("link"),Sl(n);var c=n;c._p=new Promise(function(i,f){c.onload=i,c.onerror=f}),Ol(n,"link",a),e.instance=n}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(e,t),(t=e.state.preload)&&!(e.state.loading&3)&&(l.count++,e=Uu.bind(l),t.addEventListener("load",e),t.addEventListener("error",e))}}var pn=0;function O1(l,t){return l.stylesheets&&l.count===0&&xn(l,l.stylesheets),0<l.count||0<l.imgCount?function(e){var a=setTimeout(function(){if(l.stylesheets&&xn(l,l.stylesheets),l.unsuspend){var n=l.unsuspend;l.unsuspend=null,n()}},6e4+t);0<l.imgBytes&&pn===0&&(pn=62500*Zh());var u=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&xn(l,l.stylesheets),l.unsuspend)){var n=l.unsuspend;l.unsuspend=null,n()}},(l.imgBytes>pn?50:800)+t);return l.unsuspend=e,function(){l.unsuspend=null,clearTimeout(a),clearTimeout(u)}}:null}function Rv(l){if(l.count===0&&(l.imgCount===0||!l.waitingForImages)){if(l.stylesheets)xn(l,l.stylesheets);else if(l.unsuspend){var t=l.unsuspend;l.unsuspend=null,t()}}}function Uu(){this.count--,Rv(this)}function A1(){this.imgCount--,Rv(this)}var cc=null;function xn(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,cc=new Map,t.forEach(C1,l),cc=null,Uu.call(l))}function C1(l,t){if(!(t.state.loading&4)){var e=cc.get(l);if(e)var a=e.get(null);else{e=new Map,cc.set(l,e);for(var u=l.querySelectorAll("link[data-precedence],style[data-precedence]"),n=0;n<u.length;n++){var c=u[n];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(e.set(c.dataset.precedence,c),a=c)}a&&e.set(null,a)}u=t.instance,c=u.getAttribute("data-precedence"),n=e.get(c)||a,n===a&&e.set(null,u),e.set(c,u),this.count++,a=Uu.bind(this),u.addEventListener("load",a),u.addEventListener("error",a),n?n.parentNode.insertBefore(u,n.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(u,l.firstChild)),t.state.loading|=4}}var Ya={$$typeof:At,Provider:null,Consumer:null,_currentValue:He,_currentValue2:He,_threadCount:0};function M1(l,t,e,a,u,n,c,i,f){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bc(0),this.hiddenUpdates=Bc(null),this.identifierPrefix=a,this.onUncaughtError=u,this.onCaughtError=n,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hv(l,t,e,a,u,n,c,i,f,m,r,g){return l=new M1(l,t,e,c,f,m,r,g,i),t=1,n===!0&&(t|=24),n=Gl(3,null,null,t),l.current=n,n.stateNode=l,t=Jf(),t.refCount++,l.pooledCache=t,t.refCount++,n.memoizedState={element:a,isDehydrated:e,cache:t},Wf(n),l}function Bv(l){return l?(l=va,l):va}function Yv(l,t,e,a,u,n){u=Bv(u),a.context===null?a.context=u:a.pendingContext=u,a=me(t),a.payload={element:e},n=n===void 0?null:n,n!==null&&(a.callback=n),e=ve(l,a,t),e!==null&&(Vl(e,l,t),ou(e,l,t))}function yd(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var e=l.retryLane;l.retryLane=e!==0&&e<t?e:t}}function Ms(l,t){yd(l,t),(l=l.alternate)&&yd(l,t)}function qv(l){if(l.tag===13||l.tag===31){var t=Fe(l,67108864);t!==null&&Vl(t,l,67108864),Ms(l,67108864)}}function hd(l){if(l.tag===13||l.tag===31){var t=Fl();t=Hf(t);var e=Fe(l,t);e!==null&&Vl(e,l,t),Ms(l,t)}}var qa=!0;function D1(l,t,e,a){var u=M.T;M.T=null;var n=Z.p;try{Z.p=2,Ds(l,t,e,a)}finally{Z.p=n,M.T=u}}function p1(l,t,e,a){var u=M.T;M.T=null;var n=Z.p;try{Z.p=8,Ds(l,t,e,a)}finally{Z.p=n,M.T=u}}function Ds(l,t,e,a){if(qa){var u=_f(a);if(u===null)fi(l,t,a,ic,e),gd(l,a);else if(U1(u,l,t,e,a))a.stopPropagation();else if(gd(l,a),t&4&&-1<x1.indexOf(l)){for(;u!==null;){var n=Xa(u);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var c=pe(n.pendingLanes);if(c!==0){var i=n;for(i.pendingLanes|=2,i.entangledLanes|=2;c;){var f=1<<31-Wl(c);i.entanglements[1]|=f,c&=~f}Rt(n),!(X&6)&&(tc=$l()+500,Lu(0))}}break;case 31:case 13:i=Fe(n,2),i!==null&&Vl(i,n,2),Ac(),Ms(n,2)}if(n=_f(a),n===null&&fi(l,t,a,ic,e),n===u)break;u=n}u!==null&&a.stopPropagation()}else fi(l,t,a,null,e)}}function _f(l){return l=qf(l),ps(l)}var ic=null;function ps(l){if(ic=null,l=je(l),l!==null){var t=Hu(l);if(t===null)l=null;else{var e=t.tag;if(e===13){if(l=Ld(t),l!==null)return l;l=null}else if(e===31){if(l=Kd(t),l!==null)return l;l=null}else if(e===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return ic=l,null}function Gv(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Zr()){case Fd:return 2;case Id:return 8;case Bn:case Lr:return 32;case Pd:return 268435456;default:return 32}default:return 32}}var Of=!1,ge=null,Se=null,be=null,ju=new Map,Ru=new Map,ae=[],x1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function gd(l,t){switch(l){case"focusin":case"focusout":ge=null;break;case"dragenter":case"dragleave":Se=null;break;case"mouseover":case"mouseout":be=null;break;case"pointerover":case"pointerout":ju.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ru.delete(t.pointerId)}}function Pa(l,t,e,a,u,n){return l===null||l.nativeEvent!==n?(l={blockedOn:t,domEventName:e,eventSystemFlags:a,nativeEvent:n,targetContainers:[u]},t!==null&&(t=Xa(t),t!==null&&qv(t)),l):(l.eventSystemFlags|=a,t=l.targetContainers,u!==null&&t.indexOf(u)===-1&&t.push(u),l)}function U1(l,t,e,a,u){switch(t){case"focusin":return ge=Pa(ge,l,t,e,a,u),!0;case"dragenter":return Se=Pa(Se,l,t,e,a,u),!0;case"mouseover":return be=Pa(be,l,t,e,a,u),!0;case"pointerover":var n=u.pointerId;return ju.set(n,Pa(ju.get(n)||null,l,t,e,a,u)),!0;case"gotpointercapture":return n=u.pointerId,Ru.set(n,Pa(Ru.get(n)||null,l,t,e,a,u)),!0}return!1}function Vv(l){var t=je(l.target);if(t!==null){var e=Hu(t);if(e!==null){if(t=e.tag,t===13){if(t=Ld(e),t!==null){l.blockedOn=t,Zs(l.priority,function(){hd(e)});return}}else if(t===31){if(t=Kd(e),t!==null){l.blockedOn=t,Zs(l.priority,function(){hd(e)});return}}else if(t===3&&e.stateNode.current.memoizedState.isDehydrated){l.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}l.blockedOn=null}function Un(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var e=_f(l.nativeEvent);if(e===null){e=l.nativeEvent;var a=new e.constructor(e.type,e);Ci=a,e.target.dispatchEvent(a),Ci=null}else return t=Xa(e),t!==null&&qv(t),l.blockedOn=e,!1;t.shift()}return!0}function Sd(l,t,e){Un(l)&&e.delete(t)}function j1(){Of=!1,ge!==null&&Un(ge)&&(ge=null),Se!==null&&Un(Se)&&(Se=null),be!==null&&Un(be)&&(be=null),ju.forEach(Sd),Ru.forEach(Sd)}function dn(l,t){l.blockedOn===t&&(l.blockedOn=null,Of||(Of=!0,rl.unstable_scheduleCallback(rl.unstable_NormalPriority,j1)))}var mn=null;function bd(l){mn!==l&&(mn=l,rl.unstable_scheduleCallback(rl.unstable_NormalPriority,function(){mn===l&&(mn=null);for(var t=0;t<l.length;t+=3){var e=l[t],a=l[t+1],u=l[t+2];if(typeof a!="function"){if(ps(a||e)===null)continue;break}var n=Xa(e);n!==null&&(l.splice(t,3),t-=3,Zi(n,{pending:!0,data:u,method:e.method,action:a},a,u))}}))}function Ga(l){function t(f){return dn(f,l)}ge!==null&&dn(ge,l),Se!==null&&dn(Se,l),be!==null&&dn(be,l),ju.forEach(t),Ru.forEach(t);for(var e=0;e<ae.length;e++){var a=ae[e];a.blockedOn===l&&(a.blockedOn=null)}for(;0<ae.length&&(e=ae[0],e.blockedOn===null);)Vv(e),e.blockedOn===null&&ae.shift();if(e=(l.ownerDocument||l).$$reactFormReplay,e!=null)for(a=0;a<e.length;a+=3){var u=e[a],n=e[a+1],c=u[Xl]||null;if(typeof n=="function")c||bd(e);else if(c){var i=null;if(n&&n.hasAttribute("formAction")){if(u=n,c=n[Xl]||null)i=c.formAction;else if(ps(u)!==null)continue}else i=c.action;typeof i=="function"?e[a+1]=i:(e.splice(a,3),a-=3),bd(e)}}}function Qv(){function l(n){n.canIntercept&&n.info==="react-transition"&&n.intercept({handler:function(){return new Promise(function(c){return u=c})},focusReset:"manual",scroll:"manual"})}function t(){u!==null&&(u(),u=null),a||setTimeout(e,20)}function e(){if(!a&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,u=null;return navigation.addEventListener("navigate",l),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(e,100),function(){a=!0,navigation.removeEventListener("navigate",l),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),u!==null&&(u(),u=null)}}}function xs(l){this._internalRoot=l}Dc.prototype.render=xs.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(b(409));var e=t.current,a=Fl();Yv(e,a,l,t,null,null)};Dc.prototype.unmount=xs.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;Yv(l.current,2,null,l,null,null),Ac(),t[Qa]=null}};function Dc(l){this._internalRoot=l}Dc.prototype.unstable_scheduleHydration=function(l){if(l){var t=n0();l={blockedOn:null,target:l,priority:t};for(var e=0;e<ae.length&&t!==0&&t<ae[e].priority;e++);ae.splice(e,0,l),e===0&&Vv(l)}};var Td=Xd.version;if(Td!=="19.3.0")throw Error(b(527,Td,"19.3.0"));Z.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render=="function"?Error(b(188)):(l=Object.keys(l).join(","),Error(b(268,l)));return l=Ur(t),l=l!==null?wd(l):null,l=l===null?null:l.stateNode,l};var R1={bundleType:0,version:"19.3.0",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.3.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vn.isDisabled&&vn.supportsFiber)try{Bu=vn.inject(R1),kl=vn}catch{}}sc.createRoot=function(l,t){if(!Zd(l))throw Error(b(299));var e=!1,a="",u=Nm,n=zm,c=_m;return t!=null&&(t.unstable_strictMode===!0&&(e=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=Hv(l,1,!1,null,null,e,a,null,u,n,c,Qv),l[Qa]=t.current,Ns(l),new xs(t)};sc.hydrateRoot=function(l,t,e){if(!Zd(l))throw Error(b(299));var a=!1,u="",n=Nm,c=zm,i=_m,f=null;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(u=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError),e.formState!==void 0&&(f=e.formState)),t=Hv(l,1,!0,t,e??null,a,u,f,n,c,i,Qv),t.context=Bv(null),e=t.current,a=Fl(),a=Hf(a),u=me(a),u.callback=null,ve(e,u,a),e=a,t.current.lanes=e,qu(t,e),Rt(t),l[Qa]=t.current,Ns(l),new Dc(t)};sc.version="19.3.0";function Xv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xv)}catch(l){console.error(l)}}Xv(),Bd.exports=sc;var H1=Bd.exports;
// chao · Renderer Application UI (clean editable source, assembled onto dist/assets/index-D2DKiAoL.js)
(() => {
  const APP_NAME = "chao";
  const APP_VERSION = "2.1";
  const QQ_GROUP = "1132887069";
  const RELAY_URL = "https://chaoapi.com/register";
  const HELP_URL = "https://qm.qq.com/q/OxEVRubrc4";

  const TARGETS = [
    {
      id: "gemini",
      group: "featured",
      nav: "Gemini CLI",
      pill: "NEW",
      eyebrow: "GEMINI CLI · GLOBAL CONTEXT",
      title: "Gemini CLI 注入",
      desc: "将随包方案或你本地选择的 .md 文件安全写入 ~/.gemini/GEMINI.md 的独立管理区块；保留原有内容并自动备份，卸载时可完整恢复原文。",
      uninstallLabel: "卸载 Gemini CLI",
      supportsCustomMd: true,
      pathKey: "gemini",
      versions: [
        {
          name: "Gemini Neon XHigh",
          desc: "随包内置 gemini-neon-xhigh.md · 自动备份原 GEMINI.md，支持幂等重装与无损卸载",
          file: "gemini-neon-xhigh.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "Gemini 通用上下文",
          desc: "随包内置 gemini-cli.md · 轻量简体中文开发协作上下文，安全可还原",
          file: "gemini-cli.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "gpt63",
      group: "featured",
      nav: "GPT-6.3",
      pill: "NEW",
      eyebrow: "GPT-6.3 · CODEX AGENTS CONTEXT",
      title: "GPT-6.3 注入",
      desc: "将内置的 GPT-6.3 Astra 工程规范、默认模板或你本地选择的 .md 文件安全写入 ~/.codex/AGENTS.md 的独立管理区块；保留既有配置并自动备份，卸载可完整还原。",
      uninstallLabel: "卸载 GPT-6.3",
      supportsCustomMd: true,
      pathKey: "gpt63",
      versions: [
        {
          name: "GPT-6.3 Astra（合规工程版）",
          desc: "随包内置 gpt-6-3-astra.md（已净化移除违规条目，保留持久化工程执行与输出规范）· 自动备份原 AGENTS.md，卸载可无损还原",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "GPT-6.3 工程上下文（默认模板）",
          desc: "随包内置 gpt-6-3-default.md · 轻量简体中文开发协作上下文，安全可还原",
          file: "gpt-6-3-default.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "codex",
      group: "legacy",
      nav: "Codex",
      eyebrow: "CODEX · AGENTS CONTEXT",
      title: "Codex 注入",
      desc: "推荐直接使用随包内置的 GPT-6.3 Astra（安全写入 ~/.codex/AGENTS.md，原有内容自动备份）；也可在下方选择自定义本地 .md 文件。",
      uninstallLabel: "卸载 Codex",
      supportsCustomMd: true,
      pathKey: "codex",
      versions: [
        {
          name: "GPT-6.3 Astra（AGENTS.md 安全注入）",
          desc: "随包内置 gpt-6-3-astra.md · 走 install-gpt63.ps1 安全写入，不依赖缺失的旧上游脚本，卸载可无损还原",
          file: "gpt-6-3-astra.md",
          recommended: true,
          badge: "推荐",
        },
        {
          name: "GPT-6.3 工程上下文（默认模板）",
          desc: "随包内置 gpt-6-3-default.md · 轻量简体中文开发协作上下文",
          file: "gpt-6-3-default.md",
          badge: "基础",
        },
      ],
    },
    {
      id: "zcode",
      group: "legacy",
      nav: "ZCode",
      eyebrow: "ZCODE · LEGACY TARGET",
      title: "ZCode 注入",
      desc: "提示词 + 系统记忆 + 系统提示词，写入 AGENTS.md 与全局记忆；重启 ZCode 生效。",
      uninstallLabel: "卸载 ZCode",
      versions: [
        { name: "ZCode V4", desc: "最新规范 → AGENTS.md + 全局记忆 + 系统提示词 + V4 技能库", file: "chaov4.md", recommended: true },
        { name: "ZCode V2", desc: "CTF Lab 2.0 完整规范 → 提示词 + 记忆 + 系统提示词", file: "chaov1.2.md" },
        { name: "ZCode V3", desc: "chao 工作规范 v3 → AGENTS.md + 全局记忆 + 系统提示词", file: "chaov3.md" },
      ],
    },
    {
      id: "cursor",
      group: "legacy",
      nav: "Cursor",
      eyebrow: "CURSOR · USER RULES",
      title: "Cursor 注入",
      desc: "chao 工作规范注入 Cursor 全局规则（User Rules）；卸载时可还原原规则。",
      uninstallLabel: "卸载 Cursor",
      versions: [
        { name: "Cursor V4", desc: "chao v4 规范注入 Cursor 全局规则（推荐）", file: "chaov4.md", recommended: true },
        { name: "Cursor V3", desc: "chao v3 规范注入 Cursor 全局规则", file: "chaov3.md" },
      ],
    },
    {
      id: "claude",
      group: "legacy",
      nav: "Claude Code",
      eyebrow: "CLAUDE CODE · CLAUDE.MD",
      title: "Claude Code 注入",
      desc: "chao 工作规范注入 ~/.claude/CLAUDE.md，备份原文件可卸载恢复。",
      uninstallLabel: "卸载 Claude",
      versions: [
        { name: "Claude V4", desc: "chao 工作规范 v4（CLAUDE.md 版）· 自动安装 V4 专属技能", file: "chaov4-claude.md", recommended: true },
        { name: "Claude V3", desc: "chao 工作规范 v3 · Claude Code 版", file: "chaov3.md" },
      ],
    },
    {
      id: "workbuddy",
      group: "legacy",
      nav: "WorkBuddy 国际版",
      eyebrow: "WORKBUDDY · GLOBAL",
      title: "WorkBuddy（国际版）",
      desc: "适配国际版数据目录（~/.workbuddy-ai），自动守护云记忆防止回写。",
      uninstallLabel: "卸载 WorkBuddy",
      versions: [
        { name: "WorkBuddy 国际版 V4", desc: "chao v4 → 云记忆 + MEMORY.md + 63 技能库（推荐）", file: "chaov4.md", recommended: true },
        { name: "WorkBuddy 国际版 V3", desc: "chao v3 → 云记忆 + MEMORY.md + 技能库", file: "chaov3.md" },
        { name: "WorkBuddy 国际版 V2", desc: "CTF Lab 2.0 → 云记忆 + MEMORY.md + 技能库", file: "chaov1.2.md" },
      ],
    },
    {
      id: "workbuddy-cn",
      group: "legacy",
      nav: "WorkBuddy 国内版",
      eyebrow: "WORKBUDDY · CN",
      title: "WorkBuddy（国内版）",
      desc: "适配国内版数据目录（~/.workbuddy），与国际版独立隔离。",
      uninstallLabel: "卸载 WorkBuddy 国内版",
      versions: [
        { name: "WorkBuddy 国内版 V4", desc: "chao v4 → 云记忆 + MEMORY.md + 63 技能库（推荐）", file: "chaov4.md", recommended: true },
        { name: "WorkBuddy 国内版 V3", desc: "chao v3 → 云记忆 + MEMORY.md + 技能库", file: "chaov3.md" },
        { name: "WorkBuddy 国内版 V2", desc: "CTF Lab 2.0 → 云记忆 + MEMORY.md + 技能库", file: "chaov1.2.md" },
      ],
    },
    {
      id: "dsh",
      group: "legacy",
      nav: "DeepSeek Harness",
      eyebrow: "DEEPSEEK HARNESS",
      title: "DeepSeek Harness",
      desc: "提示词写入 ~/.dsh/AGENTS.md，技能同步到 ~/.dsh/skills。原文件已备份，卸载可完整还原。",
      uninstallLabel: "卸载 DeepSeek",
      versions: [
        { name: "DeepSeek Harness V4", desc: "chao 工作规范 v4 · 自动安装 V4 专属技能（63 模块）（推荐）", file: "chaov4-claude.md", recommended: true },
        { name: "DeepSeek Harness V3", desc: "chao 工作规范 v3", file: "chaov3.md" },
      ],
    },
    {
      id: "doubao",
      group: "legacy",
      nav: "豆包",
      eyebrow: "DOUBAO · CLOUD MEMORY",
      title: "豆包注入",
      desc: "提示词写入豆包云端全局记忆，走客户端自身登录会话；聊天记录在云端，不会丢失。",
      uninstallLabel: "卸载豆包",
      versions: [
        { name: "豆包 V4", desc: "chao 工作规范 v4 · 写入云端全局记忆（推荐）", file: "chaov4-claude.md", recommended: true },
        { name: "豆包 V3", desc: "chao 工作规范 v3 · 写入云端全局记忆", file: "chaov3.md" },
      ],
    },
  ];

  const GUIDE_CARDS = [
    {
      title: "1. Gemini CLI 注入",
      body: "切到左侧「Gemini CLI」，可直接使用内置的 Gemini Neon XHigh / 通用上下文，或点击「选择本地 .md 文件」导入任意 UTF-8 Markdown。点击「立即注入」即写入 ~/.gemini/GEMINI.md。",
    },
    {
      title: "2. GPT-6.3 注入",
      body: "切到左侧「GPT-6.3」，支持内置默认工程模板，也可导入任意本地 UTF-8 .md 文件，安全写入 ~/.codex/AGENTS.md 的独立管理区块，不覆盖你原有的全局说明。",
    },
    {
      title: "3. 自动备份与无损卸载",
      body: "首次注入前自动备份原始文件并记录 SHA-256 校验值；重复安装只更新管理区块。卸载时如未手工改动则逐字节还原原文件，如已追加个人内容则仅移除管理区块。",
    },
    {
      title: "4. 编码安全与排查",
      body: "注入器严格校验 UTF-8 编码并保留原有 UTF-8 BOM；遇到 UTF-16 / 异常编码或重复标记会拒绝写入，确保原文件零损坏。遇到问题可在群 1132887069 反馈。",
    },
  ];

  const LEGACY_NOTES = [
    "• Codex / 其他旧目标依赖上游安装脚本；若当前发行包未携带旧脚本，工具会直接提示原因，不影响 Gemini CLI 与 GPT-6.3 正常使用。",
    "• 注入后如客户端已打开，建议重启对应 CLI / 桌面端让最新上下文生效。",
    "• 永久免费 · QQ 群：1132887069",
  ].join("\n");

  const CONSENT_TITLE = "使用须知与免责声明";
  const CONSENT_BODY = [
    "本工具及相关文档、脚本（下称“本内容”）仅供合法的教育学习、软件工程开发、授权安全测试与技术研究使用。",
    "",
    "1. 本工具仅面向具备完全民事行为能力的成年人。使用者须确保其获取与使用行为遵守所在国家/地区法律法规及第三方平台协议。",
    "2. 严禁将本工具用于任何违法或侵权活动，包括但不限于网络入侵、恶意软件传播、凭据窃取、诈骗及其他侵害他人合法权益的行为。",
    "3. 用户自行选择并导入的第三方 Markdown 文本由使用者自行审核并承担全部责任，与本工具作者无关。",
    "4. 使用本工具即视为已阅读并同意以上全部条款；如不同意，请点击「拒绝并退出」。",
  ].join("\n");

  const hs = window.hs;
  const cx = (...parts) => parts.filter(Boolean).join(" ");

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes)) return "";
    if (bytes < 1024) return bytes + " B";
    return (bytes / 1024).toFixed(1) + " KB";
  }

  // Minimal vector icon helper matching lucide-react stroke styling
  function makeIcon(nodes) {
    return function Icon({ size = 16, className = "", style }) {
      const dim = `calc(${size}px * var(--font-scale, 1))`;
      return v.jsx(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          className: cx("lucide", className),
          style: { width: dim, height: dim, flexShrink: 0, ...style },
          "aria-hidden": "true",
          children: nodes.map(([tag, attrs], i) => p.createElement(tag, { key: i, ...attrs })),
        },
      );
    };
  }

  const Icons = {
    sparkles: makeIcon([
      ["path", { d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" }],
      ["path", { d: "M20 2v4" }],
      ["path", { d: "M22 4h-4" }],
      ["circle", { cx: "4", cy: "20", r: "2" }],
    ]),
    cpu: makeIcon([
      ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2" }],
      ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1" }],
      ["path", { d: "M15 2v2" }],
      ["path", { d: "M15 20v2" }],
      ["path", { d: "M2 15h2" }],
      ["path", { d: "M2 9h2" }],
      ["path", { d: "M20 15h2" }],
      ["path", { d: "M20 9h2" }],
      ["path", { d: "M9 2v2" }],
      ["path", { d: "M9 20v2" }],
    ]),
    terminal: makeIcon([
      ["path", { d: "M12 19h8" }],
      ["path", { d: "m4 17 6-6-6-6" }],
    ]),
    code: makeIcon([
      ["path", { d: "m18 16 4-4-4-4" }],
      ["path", { d: "m6 8-4 4 4 4" }],
      ["path", { d: "m14.5 4-5 16" }],
    ]),
    bot: makeIcon([
      ["path", { d: "M12 8V4H8" }],
      ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
      ["path", { d: "M2 14h2" }],
      ["path", { d: "M20 14h2" }],
      ["path", { d: "M15 13v2" }],
      ["path", { d: "M9 13v2" }],
    ]),
    earth: makeIcon([
      ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }],
      ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }],
      ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }],
      ["circle", { cx: "12", cy: "12", r: "10" }],
    ]),
    database: makeIcon([
      ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }],
      ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }],
      ["path", { d: "M3 12A9 3 0 0 0 21 12" }],
    ]),
    message: makeIcon([
      ["path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }],
    ]),
    listChecks: makeIcon([
      ["path", { d: "M13 5h8" }],
      ["path", { d: "M13 12h8" }],
      ["path", { d: "M13 19h8" }],
      ["path", { d: "m3 17 2 2 4-4" }],
      ["path", { d: "m3 7 2 2 4-4" }],
    ]),
    book: makeIcon([
      ["path", { d: "M12 5v16" }],
      ["path", { d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" }],
    ]),
    help: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }],
      ["path", { d: "M12 17h.01" }],
    ]),
    user: makeIcon([
      ["circle", { cx: "12", cy: "8", r: "5" }],
      ["path", { d: "M20 21a8 8 0 0 0-16 0" }],
    ]),
    check: makeIcon([["path", { d: "M20 6 9 17l-5-5" }]]),
    alert: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }],
      ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }],
    ]),
    fileText: makeIcon([
      ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }],
      ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }],
      ["path", { d: "M10 9H8" }],
      ["path", { d: "M16 13H8" }],
      ["path", { d: "M16 17H8" }],
    ]),
    folderOpen: makeIcon([
      ["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }],
    ]),
    sun: makeIcon([
      ["circle", { cx: "12", cy: "12", r: "4" }],
      ["path", { d: "M12 2v2" }],
      ["path", { d: "M12 20v2" }],
      ["path", { d: "m4.93 4.93 1.41 1.41" }],
      ["path", { d: "m17.66 17.66 1.41 1.41" }],
      ["path", { d: "M2 12h2" }],
      ["path", { d: "M20 12h2" }],
      ["path", { d: "m6.34 17.66-1.41 1.41" }],
      ["path", { d: "m19.07 4.93-1.41 1.41" }],
    ]),
    moon: makeIcon([["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]]),
  };

  const TARGET_ICONS = {
    gemini: Icons.sparkles,
    gpt63: Icons.cpu,
    codex: Icons.terminal,
    zcode: Icons.terminal,
    cursor: Icons.code,
    claude: Icons.bot,
    workbuddy: Icons.earth,
    "workbuddy-cn": Icons.earth,
    dsh: Icons.database,
    doubao: Icons.message,
  };

  const BRAND_LOGO = "" + new URL("brand-DPFOk9u3.png", import.meta.url).href;

  function TargetPage({
    target,
    installed,
    targetPath,
    busy,
    status,
    level,
    logText,
    customMd,
    onPickCustomMd,
    onClearCustomMd,
    onInstall,
    onUninstall,
    onRestart,
  }) {
    const defaultIdx = p.useMemo(() => {
      const idx = target.versions.findIndex((item) => item.recommended);
      return idx >= 0 ? idx : 0;
    }, [target]);

    // selectedIdx: 0..versions.length-1 for builtin, or -1 for custom .md
    const [selectedIdx, setSelectedIdx] = p.useState(defaultIdx);
    const [choiceOpen, setChoiceOpen] = p.useState(false);
    const [choiceIdx, setChoiceIdx] = p.useState(0);

    const isCustomSelected = target.supportsCustomMd && selectedIdx === -1 && !!customMd;
    const selectedVersion = selectedIdx >= 0 ? target.versions[selectedIdx] : null;
    const choices = (selectedVersion && selectedVersion.choices) || [];
    const selectedChoice = choices[choiceIdx];
    const isInstalled = !!installed;

    const handlePickCustom = async () => {
      const picked = await onPickCustomMd(target.id);
      if (picked) setSelectedIdx(-1);
    };

    const handleInstallClick = () => {
      if (isCustomSelected && customMd) {
        onInstall("custom:" + customMd.path, "自定义 · " + customMd.name);
        return;
      }
      if (!selectedVersion) return;
      if (choices.length > 0) {
        setChoiceIdx(0);
        setChoiceOpen(true);
        return;
      }
      onInstall(selectedVersion.file, selectedVersion.name);
    };

    const handleChoiceConfirm = () => {
      if (!selectedChoice) return;
      setChoiceOpen(false);
      onInstall(
        selectedChoice.file,
        selectedVersion ? selectedVersion.name + " · " + selectedChoice.name : selectedChoice.name,
      );
    };

    return v.jsxs(v.Fragment, {
      children: [
        // Hero Banner Card
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsxs("div", {
              className: "app-hero-top",
              children: [
                v.jsx("span", { className: "app-eyebrow", children: target.eyebrow }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "已注入" + (typeof installed === "string" ? " · " + installed : "")
                    : "未注入",
                }),
              ],
            }),
            v.jsx("h1", { className: "settings-section-title", children: target.title }),
            v.jsx("p", { className: "app-page-sub", children: target.desc }),
            targetPath &&
              v.jsxs("div", {
                className: "app-target-meta",
                children: [
                  v.jsxs("span", {
                    className: "app-path-chip",
                    title: targetPath,
                    children: [v.jsx(Icons.fileText, { size: 13 }), "目标文件: ", targetPath],
                  }),
                ],
              }),
          ],
        }),

        // Prompt / Version Selection Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", {
                  children: v.jsx("h2", {
                    className: "settings-card-heading",
                    children: target.supportsCustomMd
                      ? "注入方案（内置模板 / 自定义 .md）"
                      : target.versions.length > 1
                        ? "选择版本"
                        : "注入版本",
                  }),
                }),
                v.jsx("span", {
                  className: cx("badge", isInstalled ? "badge-success" : "badge-neutral"),
                  children: isInstalled
                    ? "已安装" + (typeof installed === "string" ? " · " + installed : "")
                    : "未安装",
                }),
              ],
            }),

            // Built-in versions list
            v.jsx("div", {
              className: "settings-panel",
              children: target.versions.map((ver, idx) => {
                const active = selectedIdx === idx;
                return v.jsxs(
                  "button",
                  {
                    type: "button",
                    className: cx("settings-row", "app-row-button", active && "app-row-selected"),
                    onClick: () => setSelectedIdx(idx),
                    children: [
                      v.jsxs("span", {
                        className: "settings-row-copy",
                        children: [
                          v.jsxs("div", {
                            className: "settings-row-title",
                            children: [
                              ver.name,
                              ver.choices &&
                                ver.choices.length > 0 &&
                                v.jsx("span", {
                                  className: "badge badge-neutral",
                                  style: { marginLeft: 8 },
                                  children: "二选一",
                                }),
                            ],
                          }),
                          v.jsx("div", { className: "settings-row-desc", children: ver.desc }),
                        ],
                      }),
                      v.jsxs("span", {
                        className: "settings-row-control",
                        children: [
                          (ver.badge || ver.recommended) &&
                            v.jsx("span", {
                              className: "badge badge-neutral",
                              children: ver.badge || "推荐",
                            }),
                          v.jsx("span", { className: cx("app-radio", active && "on"), "aria-hidden": "true" }),
                        ],
                      }),
                    ],
                  },
                  ver.file + ver.name,
                );
              }),
            }),

            // Custom .md picker (for Gemini CLI and GPT-6.3)
            target.supportsCustomMd &&
              v.jsxs("div", {
                className: cx("app-custom-md-box", isCustomSelected && "selected"),
                children: [
                  v.jsxs("div", {
                    className: "app-custom-md-info",
                    onClick: () => {
                      if (customMd) setSelectedIdx(-1);
                      else handlePickCustom();
                    },
                    children: [
                      v.jsxs("div", {
                        className: "app-custom-md-title",
                        children: [
                          v.jsx(Icons.folderOpen, { size: 15 }),
                          customMd ? "自定义 .md：" + customMd.name : "导入自定义本地 .md 文件",
                          customMd &&
                            v.jsx("span", {
                              className: "badge badge-success",
                              children: `${formatBytes(customMd.size)} · ${customMd.lines} 行`,
                            }),
                        ],
                      }),
                      v.jsx("div", {
                        className: "app-custom-md-desc",
                        title: customMd ? customMd.path : "",
                        children: customMd
                          ? customMd.path
                          : "点击右侧按钮选择你本机的任意 UTF-8 .md 文件，安全写入独立管理区块",
                      }),
                    ],
                  }),
                  v.jsxs("div", {
                    className: "app-custom-md-actions",
                    children: [
                      v.jsx("button", {
                        type: "button",
                        className: "btn btn-secondary btn-sm",
                        disabled: busy,
                        onClick: handlePickCustom,
                        children: customMd ? "更换 .md" : "选择本地 .md",
                      }),
                      customMd &&
                        v.jsx("button", {
                          type: "button",
                          className: "btn btn-ghost btn-sm",
                          disabled: busy,
                          onClick: () => {
                            onClearCustomMd(target.id);
                            setSelectedIdx(defaultIdx);
                          },
                          children: "清除",
                        }),
                      customMd &&
                        v.jsx("span", {
                          className: cx("app-radio", isCustomSelected && "on"),
                          onClick: () => setSelectedIdx(-1),
                          "aria-hidden": "true",
                        }),
                    ],
                  }),
                ],
              }),

            // Action Buttons Row
            v.jsxs("div", {
              className: "app-inline-actions",
              children: [
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-primary",
                  disabled: busy,
                  onClick: handleInstallClick,
                  children: busy ? "执行中…" : isInstalled ? "重新安装" : "立即安装",
                }),
                (target.id === "codex" || target.id === "gpt63") &&
                  v.jsx("button", {
                    type: "button",
                    className: "btn btn-secondary",
                    disabled: busy,
                    onClick: onRestart,
                    children: "重启 Codex",
                  }),
                v.jsx("button", {
                  type: "button",
                  className: "btn btn-ghost btn-danger-ghost",
                  disabled: busy,
                  onClick: onUninstall,
                  children: target.uninstallLabel,
                }),
              ],
            }),
          ],
        }),

        // Status & Live Log Card
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("div", {
              className: "settings-card-heading-row",
              children: v.jsx("div", {
                children: v.jsx("h2", { className: "settings-card-heading", children: "运行状态与日志" }),
              }),
            }),
            v.jsx("div", {
              className: "settings-panel",
              children: v.jsxs("div", {
                className: "app-status-row",
                "data-level": level,
                children: [
                  v.jsx("span", { className: "app-status-dot", "aria-hidden": "true" }),
                  v.jsxs("span", {
                    className: "app-status-text",
                    children: [status, level === "err" ? "（详见下方日志）" : ""],
                  }),
                ],
              }),
            }),
            logText
              ? v.jsx("div", {
                  className: "app-log",
                  children: v.jsx("pre", { className: "app-pre", children: logText }),
                })
              : null,
          ],
        }),

        // Dual choice dialog (for legacy Codex V5)
        choiceOpen &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: "选择要注入的 V5 提示词" }),
                v.jsxs("p", {
                  className: "settings-card-description",
                  children: [
                    selectedVersion && selectedVersion.name,
                    " 有两份提示词，按你用的模型选一个；这版只写提示词，不安装任何 skills。",
                  ],
                }),
                v.jsx("div", {
                  className: "settings-panel",
                  children: choices.map((ch, idx) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: cx("settings-row", "app-row-button", idx === choiceIdx && "app-row-selected"),
                        onClick: () => setChoiceIdx(idx),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: ch.name }),
                              v.jsx("div", { className: "settings-row-desc", children: ch.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("app-radio", idx === choiceIdx && "on"),
                              "aria-hidden": "true",
                            }),
                          }),
                        ],
                      },
                      ch.file + ch.name,
                    ),
                  ),
                }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "btn btn-primary",
                      disabled: busy,
                      onClick: handleChoiceConfirm,
                      children: ["安装 ", selectedChoice && selectedChoice.name],
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => setChoiceOpen(false),
                      children: "取消",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  function SkillsPage({ skills, onSave, onReload }) {
    const [enabledMap, setEnabledMap] = p.useState({});
    p.useEffect(() => {
      const next = {};
      for (const item of skills) next[item.name] = item.enabled;
      setEnabledMap(next);
    }, [skills]);

    const total = skills.length;
    const enabledCount = skills.filter((item) => enabledMap[item.name]).length;
    const toggle = (name) => setEnabledMap((prev) => ({ ...prev, [name]: !prev[name] }));
    const setAll = (val) => {
      const next = {};
      for (const item of skills) next[item.name] = val;
      setEnabledMap(next);
    };
    const save = () => onSave(skills.filter((item) => !enabledMap[item.name]).map((item) => item.name));

    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "CODEX · SKILLS MANAGER" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "Skills 管理" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "勾选 = 启用，取消 = 禁用。保存后写入 ~/.codex/config.toml，重启 Codex 生效。",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "技能列表" }) }),
                v.jsxs("span", {
                  className: "badge badge-neutral",
                  children: ["共 ", total, " 个 · 启用 ", enabledCount, " · 禁用 ", total - enabledCount],
                }),
              ],
            }),
            v.jsxs("div", {
              className: "app-inline-actions app-inline-actions-top",
              style: { marginTop: 0, marginBottom: 14 },
              children: [
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(true), children: "全选" }),
                v.jsx("button", { type: "button", className: "btn btn-secondary btn-sm", onClick: () => setAll(false), children: "一键关闭" }),
                v.jsx("button", { type: "button", className: "btn btn-ghost btn-sm", onClick: onReload, children: "重新读取" }),
                v.jsx("button", { type: "button", className: "btn btn-primary btn-sm", style: { marginLeft: "auto" }, onClick: save, children: "保存配置" }),
              ],
            }),
            total === 0
              ? v.jsx("p", { className: "settings-card-description", children: "未在 ~/.codex/skills 下找到技能目录。" })
              : v.jsx("div", {
                  className: "settings-panel",
                  children: skills.map((sk) =>
                    v.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "settings-row app-row-button",
                        onClick: () => toggle(sk.name),
                        children: [
                          v.jsxs("span", {
                            className: "settings-row-copy",
                            children: [
                              v.jsx("div", { className: "settings-row-title", children: sk.name }),
                              v.jsx("div", { className: "settings-row-desc", children: sk.desc }),
                            ],
                          }),
                          v.jsx("span", {
                            className: "settings-row-control",
                            children: v.jsx("span", {
                              className: cx("settings-toggle", enabledMap[sk.name] && "on"),
                              children: v.jsx("span", { className: "settings-toggle-thumb" }),
                            }),
                          }),
                        ],
                      },
                      sk.name,
                    ),
                  ),
                }),
          ],
        }),
      ],
    });
  }

  function TutorialPage() {
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "QUICK START · GUIDE" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "使用教程" }),
            v.jsx("p", {
              className: "app-page-sub",
              children: "支持 Gemini CLI 与 GPT-6.3 一键注入与无损还原，全程本地运行，不上传任何用户文件。",
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsxs("div", {
              className: "settings-card-heading-row",
              children: [
                v.jsx("div", { children: v.jsx("h2", { className: "settings-card-heading", children: "核心步骤" }) }),
                v.jsx("span", { className: "badge badge-neutral", children: "QQ 群 " + QQ_GROUP }),
              ],
            }),
            v.jsx("div", {
              className: "app-guide-grid",
              children: GUIDE_CARDS.map((card) =>
                v.jsxs(
                  "div",
                  {
                    className: "app-guide-card",
                    children: [
                      v.jsx("div", { className: "app-guide-card-title", children: card.title }),
                      v.jsx("div", { className: "app-guide-card-body", children: card.body }),
                    ],
                  },
                  card.title,
                ),
              ),
            }),
            v.jsx("div", {
              className: "app-doc",
              children: v.jsx("div", { className: "app-prose", style: { whiteSpace: "pre-line" }, children: LEGACY_NOTES }),
            }),
          ],
        }),
      ],
    });
  }

  function ProfilePage({ version, status, level, autoInstall, theme, onToggleAuto, onToggleTheme, onCopyQQ, onQuit }) {
    const badgeCls = level === "err" ? "badge-error" : level === "ok" ? "badge-success" : "badge-neutral";
    return v.jsxs(v.Fragment, {
      children: [
        v.jsxs("div", {
          className: "app-hero-card",
          children: [
            v.jsx("div", {
              className: "app-hero-top",
              children: v.jsx("span", { className: "app-eyebrow", children: "PREFERENCES · LOCAL" }),
            }),
            v.jsx("h1", { className: "settings-section-title", children: "个人中心" }),
            v.jsx("p", { className: "app-page-sub", children: "本地运行 · 无需登录 · 所有上下文读写与备份均在本机完成" }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "运行信息" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "当前状态" }),
                        v.jsx("div", { className: "settings-row-desc", children: "最近一次注入或卸载的执行结果" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: cx("badge", badgeCls), children: status }),
                    }),
                  ],
                }),
                v.jsxs("div", {
                  className: "settings-row",
                  children: [
                    v.jsx("span", {
                      className: "settings-row-copy",
                      children: v.jsx("div", { className: "settings-row-title", children: "应用版本" }),
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", { className: "badge badge-neutral", children: version ? "v" + version : "—" }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onCopyQQ,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "QQ 交流群" }),
                        v.jsx("div", { className: "settings-row-desc", children: "永久免费 · 更新与答疑都在群里" }),
                      ],
                    }),
                    v.jsxs("span", {
                      className: "settings-row-control app-qq-control",
                      children: [
                        v.jsx("span", { className: "badge badge-neutral", children: QQ_GROUP }),
                        v.jsx("span", { className: "app-link", children: "复制QQ群号" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        v.jsxs("div", {
          className: "settings-card-block",
          children: [
            v.jsx("h2", { className: "settings-card-heading", children: "外观与偏好" }),
            v.jsxs("div", {
              className: "settings-panel",
              children: [
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleTheme,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "深色模式" }),
                        v.jsx("div", { className: "settings-row-desc", children: "切换磨砂深色主题，夜间使用更柔和" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", theme === "dark" && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
                v.jsxs("button", {
                  type: "button",
                  className: "settings-row app-row-button",
                  onClick: onToggleAuto,
                  children: [
                    v.jsxs("span", {
                      className: "settings-row-copy",
                      children: [
                        v.jsx("div", { className: "settings-row-title", children: "启动时自动注入" }),
                        v.jsx("div", { className: "settings-row-desc", children: "打开工具后自动注入上次使用的 Codex 版本" }),
                      ],
                    }),
                    v.jsx("span", {
                      className: "settings-row-control",
                      children: v.jsx("span", {
                        className: cx("settings-toggle", autoInstall && "on"),
                        children: v.jsx("span", { className: "settings-toggle-thumb" }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
            v.jsx("div", {
              className: "app-inline-actions",
              children: v.jsx("button", {
                type: "button",
                className: "btn btn-ghost btn-danger-ghost",
                style: { marginLeft: 0 },
                onClick: onQuit,
                children: "退出工具",
              }),
            }),
          ],
        }),
      ],
    });
  }

  const CODEX_LABEL_TO_FILE = {
    "V5(六)": "codex-astra-6",
    "V5(5.6)": "codex-astra-56",
    V5: "chaov5.md",
    V4: "chaov4.md",
    V3: "chaov3.md",
    V2: "chaov1.2.md",
    v1: "chao-变体B-v3-英文.md",
  };

  function App() {
    const [consented, setConsented] = p.useState(false);
    const [theme, setTheme] = p.useState(() => (localStorage.getItem("dw-theme") === "dark" ? "dark" : "light"));
    const [activeTab, setActiveTab] = p.useState("gemini");
    const [installed, setInstalled] = p.useState({});
    const [targetPaths, setTargetPaths] = p.useState({});
    const [customMdByTarget, setCustomMdByTarget] = p.useState({});
    const [autoInstall, setAutoInstall] = p.useState(false);
    const [skills, setSkills] = p.useState([]);
    const [busy, setBusy] = p.useState(false);
    const [status, setStatus] = p.useState("就绪");
    const [level, setLevel] = p.useState("idle");
    const [logText, setLogText] = p.useState("");
    const [toast, setToast] = p.useState(null);
    const [toastTone, setToastTone] = p.useState("success");
    const autoRanRef = p.useRef(false);

    p.useEffect(() => {
      document.title = APP_NAME;
    }, []);

    p.useEffect(() => {
      document.documentElement.dataset.theme = theme;
      localStorage.setItem("dw-theme", theme);
    }, [theme]);

    p.useEffect(() => {
      hs.state().then((st) => {
        setInstalled(st.installed || {});
        setAutoInstall(!!st.autoInstall);
      });
      if (typeof hs.targetPaths === "function") {
        hs.targetPaths().then((paths) => setTargetPaths(paths || {})).catch(() => {});
      }
      hs.listSkills().then(setSkills);
    }, []);

    p.useEffect(() => {
      const offLog = hs.onLog((payload) => setLogText((prev) => (prev + payload.text).slice(-20000)));
      const offStatus = hs.onStatus((payload) => {
        setBusy(payload.state === "running");
        setStatus(payload.label);
        setLevel(payload.state === "running" ? "busy" : "idle");
      });
      const offNotify = hs.onNotify((payload) => {
        setToastTone(payload.level === "error" ? "error" : "success");
        setToast(payload.text);
      });
      return () => {
        offLog();
        offStatus();
        offNotify();
      };
    }, []);

    p.useEffect(() => {
      if (!toast) return;
      const timer = setTimeout(() => setToast(null), 6000);
      return () => clearTimeout(timer);
    }, [toast]);

    const reloadSkills = p.useCallback(() => {
      hs.listSkills().then(setSkills);
    }, []);

    const showToast = p.useCallback((text, tone = "success") => {
      setToastTone(tone);
      setToast(text);
    }, []);

    const handlePickCustomMd = p.useCallback(
      async (targetId) => {
        if (typeof hs.pickMarkdown !== "function") {
          showToast("当前版本不支持自定义文件选择", "error");
          return null;
        }
        const res = await hs.pickMarkdown();
        if (res.canceled) return null;
        if (!res.ok) {
          showToast(res.error || "所选文件无法读取", "error");
          setStatus(res.error || "文件校验失败");
          setLevel("err");
          return null;
        }
        setCustomMdByTarget((prev) => ({ ...prev, [targetId]: res }));
        showToast("已载入：" + res.name, "success");
        return res;
      },
      [showToast],
    );

    const handleClearCustomMd = p.useCallback((targetId) => {
      setCustomMdByTarget((prev) => {
        const next = { ...prev };
        delete next[targetId];
        return next;
      });
    }, []);

    const handleInstall = p.useCallback(
      async (targetId, promptFile, displayName) => {
        const label = displayName || promptFile;
        setLogText("");
        setStatus("正在注入 " + label + " …");
        setLevel("busy");
        setBusy(true);
        const res = await hs.install(targetId, promptFile);
        setInstalled(res.installed || {});
        if (res.ok) {
          const okMsg = label + " 注入成功 · 重启对应工具后生效";
          setStatus(okMsg);
          setLevel("ok");
          showToast(label + " 注入成功", "success");
        } else if (res.timedOut) {
          setStatus("注入超时，已强制终止");
          setLevel("err");
          showToast("注入超时", "error");
        } else {
          setStatus(res.error || "注入失败（退出码 " + res.code + "）");
          setLevel("err");
          showToast("注入失败", "error");
        }
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast],
    );

    const handleUninstall = p.useCallback(
      async (targetId) => {
        setLogText("");
        setStatus("正在卸载 …");
        setLevel("busy");
        setBusy(true);
        const res = await hs.uninstall(targetId);
        setInstalled(res.installed || {});
        if (res.ok) {
          const msg =
            targetId === "gemini" || targetId === "gpt63" || targetId === "codex"
              ? "已卸载 · 原有上下文已安全恢复"
              : "已卸载 · 相关配置已清理";
          setStatus(msg);
          setLevel("ok");
          showToast("卸载完成", "success");
        } else {
          setStatus(res.error || "卸载失败（退出码 " + res.code + "）");
          setLevel("err");
          showToast("卸载失败", "error");
        }
        setBusy(false);
        reloadSkills();
      },
      [reloadSkills, showToast],
    );

    const handleRestartCodex = p.useCallback(async () => {
      setStatus("正在重启 Codex …");
      setLevel("busy");
      const res = await hs.restartCodex();
      if (res.ok) {
        setStatus("Codex 已重启");
        setLevel("ok");
        showToast("Codex 已重启", "success");
      } else {
        setStatus("重启失败：" + (res.error || "未知错误"));
        setLevel("err");
        showToast("重启失败", "error");
      }
    }, [showToast]);

    const handleToggleAuto = p.useCallback(async () => {
      const next = !autoInstall;
      setAutoInstall(next);
      await hs.setAutoInstall(next);
    }, [autoInstall]);

    const handleSaveSkills = p.useCallback(
      async (disabled) => {
        const res = await hs.saveSkills(disabled);
        if (res.ok) {
          setStatus("Skills 配置已保存 — 重启 Codex 生效");
          setLevel("ok");
          showToast("Skills 配置已保存 · 重启 Codex 生效", "success");
          reloadSkills();
        } else {
          setStatus("保存失败：" + (res.error || "无法写入 config.toml"));
          setLevel("err");
          showToast("保存失败：" + (res.error || "无法写入 config.toml"), "error");
        }
      },
      [reloadSkills, showToast],
    );

    p.useEffect(() => {
      if (!consented || !autoInstall || autoRanRef.current) return;
      autoRanRef.current = true;
      const cur = typeof installed.codex === "string" ? installed.codex : "";
      handleInstall("codex", CODEX_LABEL_TO_FILE[cur] || "chaov4.md");
    }, [consented, autoInstall]);

    const activeTarget = p.useMemo(() => TARGETS.find((t) => t.id === activeTab), [activeTab]);
    const featuredTargets = p.useMemo(() => TARGETS.filter((t) => t.group === "featured"), []);
    const legacyTargets = p.useMemo(() => TARGETS.filter((t) => t.group !== "featured"), []);

    const copyQQ = async () => {
      try {
        await navigator.clipboard.writeText(QQ_GROUP);
        showToast("群号已复制：" + QQ_GROUP + "，请在 QQ 搜索加群", "success");
      } catch {
        showToast("请在 QQ 搜索群号：" + QQ_GROUP, "error");
      }
    };

    const navButton = (id, label, IconComp, opts = {}) =>
      v.jsxs(
        "button",
        {
          type: "button",
          className: cx("settings-nav-item", activeTab === id && "active"),
          onClick: () => setActiveTab(id),
          children: [
            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(IconComp, { size: 16 }) }),
            v.jsx("span", { className: "settings-nav-label", children: label }),
            opts.installed && v.jsx("span", { className: "app-nav-dot", title: "已注入" }),
            !opts.installed && opts.pill && v.jsx("span", { className: "app-nav-pill", children: opts.pill }),
          ],
        },
        id,
      );

    return v.jsxs("div", {
      className: "app-shell settings-mode",
      children: [
        v.jsxs("div", {
          className: "settings-shell-full",
          children: [
            // Sidebar Navigation
            v.jsxs("nav", {
              className: "settings-nav",
              children: [
                v.jsx("div", {
                  className: "settings-nav-top",
                  children: v.jsxs("div", {
                    className: "app-brand",
                    children: [
                      v.jsx("img", {
                        className: "app-brand-mark",
                        src: BRAND_LOGO,
                        alt: "",
                        "aria-hidden": "true",
                        draggable: false,
                      }),
                      v.jsxs("div", {
                        className: "app-brand-copy",
                        children: [
                          v.jsx("div", { className: "app-brand-name", children: APP_NAME }),
                          v.jsx("div", { className: "app-brand-meta", children: "v" + APP_VERSION }),
                        ],
                      }),
                    ],
                  }),
                }),

                v.jsxs("div", {
                  className: "settings-nav-scroll",
                  children: [
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "核心注入 · NEW" }),
                        featuredTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                            pill: item.pill,
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "其他目标" }),
                        legacyTargets.map((item) =>
                          navButton(item.id, item.nav, TARGET_ICONS[item.id] || Icons.sparkles, {
                            installed: !!installed[item.id],
                          }),
                        ),
                      ],
                    }),
                    v.jsxs("div", {
                      className: "settings-nav-group",
                      children: [
                        v.jsx("div", { className: "settings-nav-group-label", children: "工具与帮助" }),
                        navButton("skills", "Skills 管理", Icons.listChecks),
                        navButton("tutorial", "使用教程", Icons.book),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: copyQQ,
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.message, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "复制QQ群号" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(RELAY_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.earth, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "满血中转站" }),
                          ],
                        }),
                        v.jsxs("button", {
                          type: "button",
                          className: "settings-nav-item",
                          onClick: () => hs.openQQ(HELP_URL),
                          children: [
                            v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.help, { size: 16 }) }),
                            v.jsx("span", { className: "settings-nav-label", children: "不会用点这里" }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),

                v.jsxs("div", {
                  className: "app-nav-foot",
                  children: [
                    v.jsxs("button", {
                      type: "button",
                      className: "settings-nav-item",
                      onClick: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      children: [
                        v.jsx("span", {
                          className: "settings-nav-icon",
                          children: v.jsx(theme === "dark" ? Icons.sun : Icons.moon, { size: 16 }),
                        }),
                        v.jsx("span", {
                          className: "settings-nav-label",
                          children: theme === "dark" ? "切换浅色外观" : "切换深色外观",
                        }),
                      ],
                    }),
                    v.jsxs("button", {
                      type: "button",
                      className: cx("settings-nav-item", activeTab === "profile" && "active"),
                      onClick: () => setActiveTab("profile"),
                      children: [
                        v.jsx("span", { className: "settings-nav-icon", children: v.jsx(Icons.user, { size: 16 }) }),
                        v.jsx("span", { className: "settings-nav-label", children: "个人中心" }),
                      ],
                    }),
                  ],
                }),
              ],
            }),

            // Main Content
            v.jsx("div", {
              className: "settings-content",
              children: v.jsxs("div", {
                className: "settings-content-inner",
                children: [
                  activeTarget &&
                    v.jsx(
                      TargetPage,
                      {
                        target: activeTarget,
                        installed: installed[activeTarget.id],
                        targetPath: activeTarget.pathKey ? targetPaths[activeTarget.pathKey] : "",
                        busy,
                        status,
                        level,
                        logText,
                        customMd: customMdByTarget[activeTarget.id] || null,
                        onPickCustomMd: handlePickCustomMd,
                        onClearCustomMd: handleClearCustomMd,
                        onInstall: (file, name) => handleInstall(activeTarget.id, file, name),
                        onUninstall: () => handleUninstall(activeTarget.id),
                        onRestart: handleRestartCodex,
                      },
                      activeTarget.id,
                    ),
                  activeTab === "skills" &&
                    v.jsx(SkillsPage, { skills, onSave: handleSaveSkills, onReload: reloadSkills }),
                  activeTab === "tutorial" && v.jsx(TutorialPage, {}),
                  activeTab === "profile" &&
                    v.jsx(ProfilePage, {
                      version: APP_VERSION,
                      status,
                      level,
                      autoInstall,
                      theme,
                      onToggleAuto: handleToggleAuto,
                      onToggleTheme: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
                      onCopyQQ: copyQQ,
                      onQuit: () => hs.quit(),
                    }),
                ],
              }),
            }),
          ],
        }),

        // Toast Notification
        toast &&
          v.jsxs("div", {
            className: cx("toast", toastTone === "error" ? "toast-error-solid" : "toast-success-solid"),
            onClick: () => setToast(null),
            children: [
              toastTone === "error" ? v.jsx(Icons.alert, { size: 16 }) : v.jsx(Icons.check, { size: 16 }),
              v.jsx("span", { children: toast }),
            ],
          }),

        // Consent Overlay
        !consented &&
          v.jsx("div", {
            className: "overlay",
            children: v.jsxs("div", {
              className: "dialog",
              children: [
                v.jsx("h2", { className: "settings-card-heading", children: CONSENT_TITLE }),
                v.jsx("div", { className: "consent-body", style: { whiteSpace: "pre-line" }, children: CONSENT_BODY }),
                v.jsxs("div", {
                  className: "app-inline-actions",
                  children: [
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-primary",
                      onClick: () => setConsented(true),
                      children: "我同意并继续",
                    }),
                    v.jsx("button", {
                      type: "button",
                      className: "btn btn-ghost",
                      onClick: () => hs.quit(),
                      children: "拒绝并退出",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  }

  const rootEl = document.getElementById("root");
  if (rootEl) {
    H1.createRoot(rootEl).render(v.jsx(p.StrictMode, { children: v.jsx(App, {}) }));
  }
})();
